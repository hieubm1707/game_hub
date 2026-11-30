import Ajv from 'ajv';
import addFormats from 'ajv-formats';
import manifestSchema from '../schemas/game-manifest.schema.json' with { type: 'json' };
import bridgeSchema from '../schemas/bridge-message.schema.json' with { type: 'json' };
import {
  SUPPORTED_LOCALE_CODES,
  type BridgeMessage,
  type CompactGameTranslations,
  type GameManifest,
  type GameTranslations,
  type LocalizedGameText,
} from './types.js';

const ajv = new Ajv({ allErrors: true, strict: false });
addFormats(ajv);

const validateManifestSchema = ajv.compile(manifestSchema);
const validateBridgeSchema = ajv.compile(bridgeSchema);

export interface ValidationResult<T> {
  valid: boolean;
  data?: T;
  errors: string[];
}

const FORBIDDEN_SECRET_PATTERNS = [
  /-----BEGIN (?:RSA )?PRIVATE KEY-----/i,
  /firebase-adminsdk/i,
  /AIza[0-9A-Za-z_-]{35}/,
  /ghp_[0-9A-Za-z]{36}/,
];

const LOCAL_ABSOLUTE_PATH_PATTERN = /^(?:\/Users\/|\/home\/|[A-Za-z]:\\|file:\/\/)/;

function matchesAllowedOrigin(parsed: URL, pattern: string): boolean {
  const trimmed = pattern.trim();
  if (!trimmed) return false;
  if (!trimmed.includes('*')) {
    return parsed.origin === trimmed;
  }
  // Only allow wildcard hostname patterns on HTTPS origins (e.g. https://*.vercel.app)
  if (!trimmed.startsWith('https://') || parsed.protocol !== 'https:' || parsed.port !== '') {
    return false;
  }
  const hostPattern = trimmed.slice('https://'.length);
  if (
    !hostPattern ||
    hostPattern.includes('/') ||
    hostPattern.includes('@') ||
    hostPattern.includes(':') ||
    !hostPattern.includes('.')
  ) {
    return false;
  }
  const escaped = hostPattern
    .replace(/[.+?^${}()|[\]\\]/g, '\\$&')
    .replace(/\*/g, '[a-z0-9-]+');
  const regex = new RegExp(`^${escaped}$`, 'i');
  return regex.test(parsed.hostname);
}

/** Validate a public asset path or URL (allows relative paths and safe HTTPS/localhost URLs). */
export function isSafePublicAssetPath(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (LOCAL_ABSOLUTE_PATH_PATTERN.test(trimmed)) return false;
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)) {
    return isSafeHttpUrl(trimmed);
  }
  return true;
}

export function isSafeHttpUrl(url: string, allowedOrigins?: string[]): boolean {
  try {
    const parsed = new URL(url);
    const isHttps = parsed.protocol === 'https:';
    const isLocalHttp =
      parsed.protocol === 'http:' &&
      (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1');
    if (!isHttps && !isLocalHttp) return false;
    if (allowedOrigins && allowedOrigins.length > 0) {
      return allowedOrigins.some((origin) => matchesAllowedOrigin(parsed, origin));
    }
    return true;
  } catch {
    return false;
  }
}

export function validateManifest(
  input: unknown,
  options?: { allowedArtifactOrigins?: string[] }
): ValidationResult<GameManifest> {
  const errors: string[] = [];

  if (typeof input !== 'object' || input === null) {
    return { valid: false, errors: ['Manifest must be a JSON object'] };
  }

  const rawJson = JSON.stringify(input);
  for (const pattern of FORBIDDEN_SECRET_PATTERNS) {
    if (pattern.test(rawJson)) {
      errors.push('Manifest contains forbidden credential or secret pattern');
    }
  }

  const ok = validateManifestSchema(input);
  if (!ok && validateManifestSchema.errors) {
    for (const err of validateManifestSchema.errors) {
      errors.push(`${err.instancePath || '/'} ${err.message ?? 'invalid'}`.trim());
    }
  }

  const m = input as Partial<GameManifest>;

  if (m.features?.webAds !== false) {
    errors.push('features.webAds must be false (web advertising is prohibited)');
  }

  if (m.distribution?.allowWebPlay !== true) {
    errors.push('distribution.allowWebPlay must be true');
  }

  // Check for local absolute paths in public fields
  const publicPaths = [
    m.assets?.icon,
    m.assets?.thumbnail,
    ...(m.assets?.screenshots ?? []),
    m.web?.artifactUrl ?? '',
    m.mobile?.android?.storeUrl ?? '',
    m.mobile?.ios?.storeUrl ?? '',
  ].filter(Boolean) as string[];

  for (const p of publicPaths) {
    if (LOCAL_ABSOLUTE_PATH_PATTERN.test(p)) {
      errors.push(`Public field contains forbidden local absolute path: ${p}`);
    }
  }

  if (m.web?.artifactUrl) {
    if (!isSafeHttpUrl(m.web.artifactUrl, options?.allowedArtifactOrigins)) {
      errors.push(`web.artifactUrl is not an allowed safe URL: ${m.web.artifactUrl}`);
    }
  }

  if (m.mobile?.android?.storeUrl && !isSafeHttpUrl(m.mobile.android.storeUrl)) {
    errors.push(`mobile.android.storeUrl must be a valid https URL`);
  }

  if (m.mobile?.ios?.storeUrl && !isSafeHttpUrl(m.mobile.ios.storeUrl)) {
    errors.push(`mobile.ios.storeUrl must be a valid https URL`);
  }

  if (errors.length > 0) {
    return { valid: false, errors };
  }

  return { valid: true, data: input as unknown as GameManifest, errors: [] };
}

export function validateBridgeMessage(input: unknown): ValidationResult<BridgeMessage> {
  const ok = validateBridgeSchema(input);
  if (!ok) {
    const errors = (validateBridgeSchema.errors ?? []).map(
      (e) => `${e.instancePath || '/'} ${e.message ?? 'invalid'}`.trim()
    );
    return { valid: false, errors };
  }
  return { valid: true, data: input as unknown as BridgeMessage, errors: [] };
}

const ALL_TRANSLATION_FIELDS: readonly (keyof LocalizedGameText)[] = [
  'title',
  'shortDescription',
  'description',
  'howToPlay',
];

/** Strip unsupported locales and blank fields from game translations. */
export function sanitizeTranslations(
  translations?: GameTranslations,
  options?: {
    excludeLocales?: readonly string[];
    fields?: readonly (keyof LocalizedGameText)[];
  }
): GameTranslations | undefined {
  if (!translations) return undefined;
  const excluded = new Set(options?.excludeLocales ?? []);
  const fields = options?.fields ?? ALL_TRANSLATION_FIELDS;
  const sanitized: GameTranslations = {};
  for (const locale of SUPPORTED_LOCALE_CODES) {
    if (excluded.has(locale)) continue;
    const entry = translations[locale];
    if (!entry) continue;
    const picked: LocalizedGameText = {};
    for (const field of fields) {
      const value = entry[field]?.trim();
      if (value) picked[field] = value;
    }
    if (Object.keys(picked).length > 0) {
      sanitized[locale] = picked;
    }
  }
  return Object.keys(sanitized).length > 0 ? sanitized : undefined;
}

/** Project full game translations down to compact catalog fields (title & shortDescription). */
export function toCompactTranslations(
  translations?: GameTranslations
): CompactGameTranslations | undefined {
  return sanitizeTranslations(translations, {
    fields: ['title', 'shortDescription'],
  }) as CompactGameTranslations | undefined;
}

function normalizeLocaleCode(value: string): string {
  return value.trim().replace(/_/g, '-').toLowerCase();
}

/** Normalizes defaultLocale and supportedLocales, ensuring defaultLocale is non-empty and included. */
export function normalizeGameLocales(
  supportedLocales?: readonly string[],
  defaultLocale?: string
): { defaultLocale: string; supportedLocales: string[] } {
  const normalizedList: string[] = [];
  for (const raw of supportedLocales ?? []) {
    const clean = typeof raw === 'string' ? raw.trim() : '';
    if (!clean) continue;
    if (!normalizedList.some((item) => normalizeLocaleCode(item) === normalizeLocaleCode(clean))) {
      normalizedList.push(clean);
    }
  }
  const cleanDefault = defaultLocale?.trim() || normalizedList[0] || 'en';
  if (!normalizedList.some((item) => normalizeLocaleCode(item) === normalizeLocaleCode(cleanDefault))) {
    normalizedList.unshift(cleanDefault);
  }
  return {
    defaultLocale: cleanDefault,
    supportedLocales: normalizedList,
  };
}

/**
 * Resolves the requested Hub locale against a game's configured `supportedLocales`
 * and `defaultLocale`, returning the canonical locale string to pass on launch.
 */
export function resolveGameLocale(
  requestedLocale: string | undefined,
  gameLocales?: { defaultLocale?: string; supportedLocales?: readonly string[] }
): string {
  const { defaultLocale, supportedLocales } = normalizeGameLocales(
    gameLocales?.supportedLocales,
    gameLocales?.defaultLocale
  );
  const req = requestedLocale?.trim();
  if (!req) return defaultLocale;

  const normalizedReq = normalizeLocaleCode(req);
  const exact = supportedLocales.find((loc) => normalizeLocaleCode(loc) === normalizedReq);
  if (exact) return exact;

  const primaryReq = normalizedReq.split('-')[0];
  if (primaryReq) {
    const primaryMatch = supportedLocales.find(
      (loc) => normalizeLocaleCode(loc).split('-')[0] === primaryReq
    );
    if (primaryMatch) return primaryMatch;
  }
  return defaultLocale;
}

export function manifestToGameRecordDraft(manifest: GameManifest, nowIso = new Date().toISOString()) {
  const translations = sanitizeTranslations(manifest.metadata.translations);
  const { defaultLocale, supportedLocales } = normalizeGameLocales(
    manifest.metadata.supportedLocales,
    manifest.metadata.defaultLocale
  );
  return {
    id: manifest.id,
    slug: manifest.slug,
    title: manifest.metadata.title,
    shortDescription: manifest.metadata.shortDescription,
    description: manifest.metadata.description,
    howToPlay: manifest.metadata.howToPlay ?? '',
    defaultLocale,
    supportedLocales,
    ...(translations ? { translations } : {}),
    categories: manifest.metadata.categories,
    tags: manifest.metadata.tags ?? [],
    developer: manifest.metadata.developer ?? '',
    icon: manifest.assets.icon,
    thumbnail: manifest.assets.thumbnail,
    screenshots: manifest.assets.screenshots ?? [],
    featured: false,
    status: 'draft' as const,
    revision: 1,
    manifestVersion: manifest.schemaVersion,
    currentRelease: manifest.web.buildVersion,
    web: {
      enabled: manifest.web.enabled,
      artifactUrl: manifest.web.artifactUrl,
      buildVersion: manifest.web.buildVersion,
      orientation: manifest.web.orientation,
      aspectRatio: manifest.web.aspectRatio,
      fullscreen: manifest.web.fullscreen ?? true,
      backgroundColor: manifest.web.backgroundColor ?? null,
      supportsTouch: manifest.web.supportsTouch ?? true,
      supportsKeyboard: manifest.web.supportsKeyboard ?? false,
      hubBridgeEnabled: manifest.web.hubBridgeEnabled ?? true,
    },
    mobile: manifest.mobile,
    distribution: manifest.distribution,
    features: manifest.features,
    createdAt: nowIso,
    updatedAt: nowIso,
  };
}
