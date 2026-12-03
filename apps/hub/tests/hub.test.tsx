import { describe, expect, it, beforeEach, vi } from 'vitest';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import type { GameRecord } from '@game-hub/contract';
import { RepositoryProvider } from '../src/app/RepositoryContext';
import { AuthProvider, type AdminProfile } from '../src/features/authentication/AuthContext';
import { AppRoutes } from '../src/routes/AppRoutes';
import { createInMemoryRepositories } from '../src/repositories/inMemoryRepositories';
import {
  dismissInstallPrompt,
  getConfiguredStoreUrls,
  shouldShowInstallPrompt,
} from '../src/services/installPromptPolicy';
import {
  DEFAULT_THEME,
  THEME_TTL_MS,
  THEMES,
  resolveOrCreateThemeInIndexedDB,
} from '../src/app/ThemeContext';
import { isLocalDevHostname, resolveAppCheckInitPlan } from '../src/firebase/client';

function makeFixtureGame(overrides: Partial<GameRecord> = {}): GameRecord {
  const now = '2026-01-01T00:00:00.000Z';
  return {
    id: 'iq-puzzle-fixture',
    slug: 'iq-puzzle-fixture',
    title: 'IQ Puzzle (Test Fixture)',
    shortDescription: 'Offline logic puzzle fixture.',
    description: 'Full offline logic puzzle fixture description.',
    categories: ['puzzle', 'brain'],
    tags: ['iq', 'offline'],
    developer: 'Fixture',
    icon: '/fixtures/iq-puzzle-icon.svg',
    thumbnail: '/fixtures/iq-puzzle-thumb.svg',
    screenshots: [],
    featured: true,
    status: 'published',
    revision: 1,
    manifestVersion: '2.0.0',
    currentRelease: '1.0.0',
    web: {
      enabled: true,
      artifactUrl: 'http://127.0.0.1:8090/iq-puzzle-fixture/releases/1.0.0/index.html',
      buildVersion: '1.0.0',
      orientation: 'portrait',
      aspectRatio: { width: 9, height: 16 },
      fullscreen: true,
      supportsTouch: true,
      supportsKeyboard: true,
      hubBridgeEnabled: true,
    },
    mobile: {
      android: {
        enabled: true,
        packageId: 'org.gamehub.fixture.iqpuzzle',
        storeUrl: 'https://play.google.com/store/apps/details?id=org.gamehub.fixture.iqpuzzle',
      },
      ios: { enabled: false, bundleId: null, storeUrl: null },
    },
    distribution: {
      installPromptEnabled: true,
      installPromptCooldownDays: 7,
      allowWebPlay: true,
    },
    features: {
      localStorage: true,
      firebaseContentSync: true,
      nativeAds: true,
      webAds: false,
      playerAuthentication: false,
      hubBridge: true,
    },
    createdAt: now,
    updatedAt: now,
    ...overrides,
  };
}

function renderApp(initialEntries: string[], games: GameRecord[], mockAdmin: AdminProfile | null = null) {
  const repos = createInMemoryRepositories({ games });
  return {
    repos,
    ...render(
      <MemoryRouter initialEntries={initialEntries}>
        <RepositoryProvider repositories={repos}>
          <AuthProvider mockAdmin={mockAdmin}>
            <AppRoutes />
          </AuthProvider>
        </RepositoryProvider>
      </MemoryRouter>
    ),
  };
}

describe('Game Hub Public & Admin Flows', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('renders public homepage without authentication and displays published games only', async () => {
    const published = makeFixtureGame();
    const draft = makeFixtureGame({
      id: 'secret-draft',
      slug: 'secret-draft',
      title: 'Secret Draft Game',
      status: 'draft',
    });

    renderApp(['/'], [published, draft], null);

    expect(await screen.findAllByText('IQ Puzzle (Test Fixture)')).not.toHaveLength(0);
    expect(screen.queryByText('Secret Draft Game')).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /admin/i })).not.toBeInTheDocument();
  });

  it('supports client-side search and dynamic game detail routes with configured store links', async () => {
    renderApp(['/games/iq-puzzle-fixture'], [makeFixtureGame()], null);
    expect(await screen.findByText('Play Now')).toBeInTheDocument();
    expect(screen.getByText('Get on Google Play')).toBeInTheDocument();
    expect(screen.queryByText('Get on App Store')).not.toBeInTheDocument();
  });

  it('switches UI and game metadata localization between EN, VI, and JA', async () => {
    const localizedGame = makeFixtureGame({
      howToPlay: 'Tap tiles to solve the logic puzzle.',
      translations: {
        en: {
          shortDescription: 'Offline logic puzzle fixture.',
          description: 'Full offline logic puzzle fixture description.',
          howToPlay: 'Tap tiles to solve the logic puzzle.',
        },
        vi: {
          shortDescription: 'Trò chơi giải đố logic offline.',
          description: 'Mô tả chi tiết trò chơi giải đố logic offline.',
          howToPlay: 'Chạm vào các ô để giải câu đố logic.',
        },
        ja: {
          shortDescription: 'オフライン対応ロジックパズル。',
          description: 'オフライン対応ロジックパズルの詳細説明。',
          howToPlay: 'タイルをタップしてパズルを解きます。',
        },
      },
    });

    renderApp(['/games/iq-puzzle-fixture'], [localizedGame], null);
    expect(await screen.findByText('Play Now')).toBeInTheDocument();
    expect(screen.getByText('Tap tiles to solve the logic puzzle.')).toBeInTheDocument();

    const langTrigger = screen.getByRole('button', { name: /select language/i });
    expect(langTrigger.querySelector('[data-flag="en"]')).not.toBeNull();
    fireEvent.click(langTrigger);
    const viOption = screen.getByRole('option', { name: /vietnamese/i });
    expect(viOption.querySelector('[data-flag="vi"]')).not.toBeNull();
    expect(screen.getByRole('option', { name: /japanese/i }).querySelector('[data-flag="ja"]')).not.toBeNull();
    fireEvent.click(viOption);
    expect(await screen.findByText('Chơi ngay')).toBeInTheDocument();
    expect(screen.getByText('Mô tả chi tiết trò chơi giải đố logic offline.')).toBeInTheDocument();
    expect(screen.getByText('Chạm vào các ô để giải câu đố logic.')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /chọn ngôn ngữ/i }));
    fireEvent.click(screen.getByRole('option', { name: /tiếng nhật/i }));
    expect(await screen.findByText('今すぐプレイ')).toBeInTheDocument();
    expect(screen.getByText('オフライン対応ロジックパズルの詳細説明。')).toBeInTheDocument();
    expect(screen.getByText('タイルをタップしてパズルを解きます。')).toBeInTheDocument();
  });

  it('rejects untrusted iframe artifact origins in GamePlayer', async () => {
    const evilGame = makeFixtureGame({
      web: {
        ...makeFixtureGame().web,
        artifactUrl: 'https://untrusted-evil.example/game/index.html',
      },
    });
    renderApp(['/play/iq-puzzle-fixture'], [evilGame], null);
    expect(
      await screen.findByText(/missing or not from a trusted origin/i)
    ).toBeInTheDocument();
  });

  it('toggles fullscreen minimize button, applies game backgroundColor, and auto-hides control bar after 3 seconds in fullscreen', async () => {
    const themedGame = makeFixtureGame({
      web: {
        ...makeFixtureGame().web,
        backgroundColor: '#1a2b3c',
      },
    });
    renderApp(['/play/iq-puzzle-fixture'], [themedGame], null);
    const fsBtn = await screen.findByRole('button', { name: 'Fullscreen' });
    const controlBar = screen.getByTestId('game-control-bar');
    const container = controlBar.parentElement as HTMLElement;

    let currentFsEl: Element | null = null;
    Object.defineProperty(document, 'fullscreenElement', {
      configurable: true,
      get: () => currentFsEl,
    });
    const requestFullscreen = vi.fn().mockImplementation(async () => {
      currentFsEl = container;
      document.dispatchEvent(new Event('fullscreenchange'));
    });
    const exitFullscreen = vi.fn().mockImplementation(async () => {
      currentFsEl = null;
      document.dispatchEvent(new Event('fullscreenchange'));
    });
    container.requestFullscreen = requestFullscreen;
    document.exitFullscreen = exitFullscreen;

    vi.useFakeTimers();
    try {
      fireEvent.click(fsBtn);
      expect(requestFullscreen).toHaveBeenCalledTimes(1);

      // Button switches to Exit fullscreen, backgroundColor is applied, and control bar is initially visible
      const exitFsBtn = screen.getByRole('button', { name: 'Exit fullscreen' });
      expect(container).toHaveStyle({ backgroundColor: 'rgb(26, 43, 60)' });
      expect(controlBar).toHaveAttribute('data-controls-visible', 'true');

      // After 3 seconds, control bar auto-hides
      act(() => {
        vi.advanceTimersByTime(3000);
      });
      expect(controlBar).toHaveAttribute('data-controls-visible', 'false');

      // Moving mouse on container does NOT auto-reveal the control bar
      fireEvent.mouseMove(container);
      expect(controlBar).toHaveAttribute('data-controls-visible', 'false');

      // Clicking the top-right action button explicitly opens the control bar
      const revealBtn = screen.getByRole('button', { name: 'Show controls' });
      fireEvent.click(revealBtn);
      expect(controlBar).toHaveAttribute('data-controls-visible', 'true');

      // Clicking Exit fullscreen restores normal mode
      fireEvent.click(exitFsBtn);
      expect(exitFullscreen).toHaveBeenCalledTimes(1);
      expect(screen.getByRole('button', { name: 'Fullscreen' })).toBeInTheDocument();
      expect(controlBar).toHaveAttribute('data-controls-visible', 'true');
    } finally {
      vi.useRealTimers();
    }
  });

  it('shows install prompt whenever store URLs are configured regardless of device and enforces local cooldown', () => {
    const game = makeFixtureGame();
    const noStoreGame = makeFixtureGame({
      mobile: {
        android: { enabled: false, packageId: null, storeUrl: null },
        ios: { enabled: false, bundleId: null, storeUrl: null },
      },
    });
    expect(shouldShowInstallPrompt(noStoreGame)).toBe(false);
    expect(shouldShowInstallPrompt(game)).toBe(true);

    dismissInstallPrompt(game.id, 1_000_000);
    expect(shouldShowInstallPrompt(game, 1_000_000 + 1000)).toBe(false);
    // Eligible again after 7 days
    expect(
      shouldShowInstallPrompt(game, 1_000_000 + 8 * 24 * 60 * 60 * 1000)
    ).toBe(true);
  });

  it('redirects unauthenticated visitors from /admin to /admin/login', async () => {
    renderApp(['/admin'], [makeFixtureGame()], null);
    expect(await screen.findByText('Game Hub Admin')).toBeInTheDocument();
    expect(screen.getByText(/Public registration is disabled/i)).toBeInTheDocument();
  });

  it('allows authorized admin to register a second game and publish it without Hub code changes', async () => {
    const owner: AdminProfile = {
      uid: 'owner-1',
      email: 'admin@gamehub.local',
      role: 'owner',
      enabled: true,
    };

    const { repos } = renderApp(['/admin/games'], [makeFixtureGame()], owner);
    expect(await screen.findByText('IQ Puzzle (Test Fixture)')).toBeInTheDocument();

    // Register second game dynamically via repository (equivalent to Admin form submit)
    await repos.adminGames.createGame(
      makeFixtureGame({
        id: 'memory-match-fixture',
        slug: 'memory-match-fixture',
        title: 'Memory Match (Test Fixture)',
        status: 'published',
      }),
      owner.uid
    );

    const catalogRes = await repos.catalog.getPublicCatalog();
    expect(catalogRes.catalog.games.map((g) => g.slug)).toContain('memory-match-fixture');

    // Unpublish first game via UI button
    const unpublishBtn = screen.getByRole('button', { name: 'Unpublish' });
    fireEvent.click(unpublishBtn);
    await waitFor(() => {
      expect(screen.getByText(/status to draft/i)).toBeInTheDocument();
    });
  });

  it('prevents stale translations.en from shadowing admin edits and projects compact translations cleanly', async () => {
    const owner: AdminProfile = {
      uid: 'owner-1',
      email: 'admin@gamehub.local',
      role: 'owner',
      enabled: true,
    };
    const gameWithEnTranslation = makeFixtureGame({
      translations: {
        en: {
          shortDescription: 'Stale EN summary from manifest.',
          description: 'Stale EN description from manifest.',
          howToPlay: 'Stale EN how to play.',
        },
        vi: {
          shortDescription: 'Mô tả VI',
          description: 'Chi tiết VI',
        },
      },
    });

    const { repos } = renderApp(
      ['/admin/games/iq-puzzle-fixture/edit'],
      [gameWithEnTranslation],
      owner
    );

    const shortDescInput = await screen.findByDisplayValue('Offline logic puzzle fixture.');
    fireEvent.change(shortDescInput, { target: { value: 'Updated EN summary by admin.' } });
    fireEvent.click(screen.getByRole('button', { name: 'Save Changes' }));

    await waitFor(async () => {
      const saved = await repos.adminGames.getGameById('iq-puzzle-fixture');
      expect(saved?.shortDescription).toBe('Updated EN summary by admin.');
      expect(saved?.translations?.en).toBeUndefined();
      expect(saved?.translations?.vi?.shortDescription).toBe('Mô tả VI');
    });

    const catalog = await repos.catalog.getPublicCatalog();
    expect(catalog.catalog.games[0]?.translations?.vi).toEqual({
      shortDescription: 'Mô tả VI',
    });

    // Re-open edit form and clear remaining VI fields to ensure translations are removed on update
    const updatedStored = await repos.adminGames.getGameById('iq-puzzle-fixture');
    const { repos: repos2 } = renderApp(
      ['/admin/games/iq-puzzle-fixture/edit'],
      updatedStored ? [updatedStored] : [],
      owner
    );
    const viShortInput = await screen.findByDisplayValue('Mô tả VI');
    fireEvent.change(viShortInput, { target: { value: '' } });
    fireEvent.change(screen.getByDisplayValue('Chi tiết VI'), { target: { value: '' } });
    fireEvent.click(screen.getAllByRole('button', { name: 'Save Changes' }).at(-1)!);

    await waitFor(async () => {
      const cleared = await repos2.adminGames.getGameById('iq-puzzle-fixture');
      expect(cleared?.translations).toBeUndefined();
    });
  });

  it('safely interpolates $ tokens in translated search headings and updates GamePlayer error on locale switch', async () => {
    renderApp(['/games?q=%24%26'], [makeFixtureGame()], null);
    expect(await screen.findByRole('heading', { name: 'Search: "$&"' })).toBeInTheDocument();

    const evilGame = makeFixtureGame({
      web: {
        ...makeFixtureGame().web,
        artifactUrl: 'https://untrusted-evil.example/game/index.html',
      },
    });
    renderApp(['/play/iq-puzzle-fixture'], [evilGame], null);
    expect(await screen.findByText(/missing or not from a trusted origin/i)).toBeInTheDocument();

    const langTriggers = screen.getAllByRole('button', { name: /select language/i });
    fireEvent.click(langTriggers[langTriggers.length - 1]!);
    fireEvent.click(screen.getByRole('option', { name: /vietnamese/i }));
    expect(
      await screen.findByText('Đường dẫn game bị thiếu hoặc không thuộc nguồn đáng tin cậy.')
    ).toBeInTheDocument();
  });

  it('does not duplicate Recently Updated cards when the strip does not overflow', async () => {
    const games = [
      makeFixtureGame({ id: 'g1', slug: 'g1', title: 'Alpha Puzzle' }),
      makeFixtureGame({ id: 'g2', slug: 'g2', title: 'Beta Puzzle' }),
    ];
    renderApp(['/'], games, null);
    expect(await screen.findAllByText('Alpha Puzzle')).not.toHaveLength(0);
    // Hero banner + ShowcaseCard + 1x Recently Updated (not duplicated for marquee)
    expect(screen.getAllByText('Alpha Puzzle')).toHaveLength(3);
    // ShowcaseCard + 1x Recently Updated
    expect(screen.getAllByText('Beta Puzzle')).toHaveLength(2);
  });

  it('rejects unsafe storeUrl schemes and invalid admin form URLs', async () => {
    const unsafeStoreGame = makeFixtureGame({
      mobile: {
        android: {
          enabled: true,
          packageId: 'org.evil',
          storeUrl: 'javascript:alert(1)',
        },
        ios: {
          enabled: true,
          bundleId: 'org.evil',
          storeUrl: 'https://apps.apple.com/app/id123',
        },
      },
    });
    expect(getConfiguredStoreUrls(unsafeStoreGame)).toEqual({
      android: null,
      ios: 'https://apps.apple.com/app/id123',
    });

    const owner: AdminProfile = {
      uid: 'owner-1',
      email: 'admin@gamehub.local',
      role: 'owner',
      enabled: true,
    };
    const { repos } = renderApp(['/admin/games/iq-puzzle-fixture/edit'], [makeFixtureGame()], owner);
    const artifactInput = await screen.findByPlaceholderText(
      'https://my-game.pages.dev/releases/1.0.0/index.html'
    );
    fireEvent.change(artifactInput, { target: { value: 'https://untrusted-evil.example/index.html' } });
    fireEvent.click(screen.getByRole('button', { name: 'Save Changes' }));

    expect(
      await screen.findByText('Web Artifact URL is not from an allowed safe origin.')
    ).toBeInTheDocument();
    const unchanged = await repos.adminGames.getGameById('iq-puzzle-fixture');
    expect(unchanged?.revision).toBe(1);
  });

  it('localizes about, contact, privacy, and terms pages and uses tigerstudio2523@gmail.com', async () => {
    renderApp(['/contact'], [], null);
    expect(await screen.findByRole('heading', { name: 'Contact Us' })).toBeInTheDocument();
    const emailLink = screen.getByRole('link', { name: 'tigerstudio2523@gmail.com' });
    expect(emailLink).toHaveAttribute('href', 'mailto:tigerstudio2523@gmail.com');
    expect(screen.queryByText('contact@hieutien.life')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /select language/i }));
    fireEvent.click(screen.getByRole('option', { name: /vietnamese/i }));
    expect(await screen.findByRole('heading', { name: 'Liên hệ với chúng tôi' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: 'Giới thiệu Game Hub' }));
    expect(await screen.findByRole('heading', { name: 'Giới thiệu về Game Hub' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: 'Quyền riêng tư' }));
    expect(await screen.findByRole('heading', { name: 'Chính sách quyền riêng tư' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('link', { name: 'Điều khoản sử dụng' }));
    expect(await screen.findByRole('heading', { name: 'Điều khoản sử dụng' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /chọn ngôn ngữ/i }));
    fireEvent.click(screen.getByRole('option', { name: /tiếng nhật/i }));
    expect(await screen.findByRole('heading', { name: '利用規約' })).toBeInTheDocument();
  });

  it('skips reCAPTCHA App Check on localhost dev unless a debug token is provided, and enforces reCAPTCHA in production', () => {
    expect(isLocalDevHostname('localhost')).toBe(true);
    expect(isLocalDevHostname('127.0.0.1')).toBe(true);
    expect(isLocalDevHostname('hieutien.life')).toBe(false);

    expect(
      resolveAppCheckInitPlan({
        isBrowser: true,
        usingEmulators: false,
        mode: 'development',
        isDev: true,
        hostname: 'localhost',
        siteKey: 'site-key-123',
      })
    ).toEqual({ mode: 'skip' });

    expect(
      resolveAppCheckInitPlan({
        isBrowser: true,
        usingEmulators: false,
        mode: 'development',
        isDev: true,
        hostname: 'localhost',
        siteKey: 'site-key-123',
        debugToken: 'true',
      })
    ).toEqual({ mode: 'debug', debugToken: true });

    expect(
      resolveAppCheckInitPlan({
        isBrowser: true,
        usingEmulators: false,
        mode: 'production',
        isDev: false,
        hostname: 'hieutien.life',
        siteKey: 'site-key-123',
        debugToken: 'true',
      })
    ).toEqual({ mode: 'recaptcha', provider: 'enterprise', siteKey: 'site-key-123' });
  });

  it('fills missing translations from manifest import in edit mode while preserving existing admin copy', async () => {
    const owner: AdminProfile = {
      uid: 'owner-1',
      email: 'admin@gamehub.local',
      role: 'owner',
      enabled: true,
    };
    const existingGame = makeFixtureGame({
      shortDescription: 'Admin customized EN summary.',
      translations: {
        vi: {
          shortDescription: 'Mô tả VI đã sửa bởi admin.',
        },
      },
    });
    const { repos } = renderApp(['/admin/games/iq-puzzle-fixture/edit'], [existingGame], owner);
    await screen.findByDisplayValue('Admin customized EN summary.');

    const manifestPayload = {
      schemaVersion: '2.0.0',
      id: 'iq-puzzle-fixture',
      slug: 'iq-puzzle-fixture',
      version: '1.0.0',
      metadata: {
        title: 'IQ Puzzle (From Manifest)',
        shortDescription: 'Manifest EN summary.',
        description: 'Manifest EN description.',
        howToPlay: 'Manifest EN how to play.',
        categories: ['puzzle'],
        tags: ['offline'],
        developer: 'Fixture',
        defaultLocale: 'en',
        supportedLocales: ['en', 'vi', 'ja'],
        translations: {
          en: {
            shortDescription: 'Manifest EN summary.',
            description: 'Manifest EN description.',
            howToPlay: 'Manifest EN how to play.',
          },
          vi: {
            shortDescription: 'Mô tả ngắn VI từ manifest.',
            description: 'Mô tả đầy đủ VI từ manifest.',
            howToPlay: 'Cách chơi VI từ manifest.',
          },
          ja: {
            shortDescription: 'マニフェストからのJA概要。',
            description: 'マニフェストからのJA詳細。',
            howToPlay: 'マニフェストからのJA遊び方。',
          },
        },
      },
      assets: {
        icon: '/fixtures/iq-puzzle-icon.svg',
        thumbnail: '/fixtures/iq-puzzle-thumb.svg',
        screenshots: [],
      },
      web: {
        enabled: true,
        artifactUrl: 'https://blindspot-roan.vercel.app/index.html',
        buildVersion: '1.0.0',
        entrypoint: 'index.html',
        buildStrategy: 'javascript',
        orientation: 'portrait',
        aspectRatio: { width: 9, height: 16 },
        fullscreen: true,
        backgroundColor: '#130A21',
        supportsTouch: true,
        supportsKeyboard: false,
        supportsOffline: false,
        hubBridgeEnabled: true,
      },
      mobile: {
        android: { enabled: false, packageId: null, storeUrl: null, appLink: null },
        ios: { enabled: false, bundleId: null, appStoreId: null, storeUrl: null, universalLink: null },
      },
      content: {
        source: 'bundled',
        provider: 'none',
        projectRef: null,
        remoteMetadataPath: null,
        bundledContentAsset: 'assets/content/default.json',
        bundledContentVersion: '1.0.0',
        offlineFirst: true,
        syncEnabled: false,
        syncIntervalHours: 24,
      },
      features: {
        localStorage: true,
        firebaseContentSync: false,
        nativeAds: false,
        webAds: false,
        playerAuthentication: false,
        hubBridge: true,
      },
      distribution: {
        installPromptEnabled: false,
        installPromptCooldownDays: 7,
        allowWebPlay: true,
      },
      integration: {
        platformPackageVersion: '1.0.0',
        bridgeProtocolVersion: '1.0.0',
      },
    };

    const fileInput = screen.getByLabelText('Import manifest JSON') as HTMLInputElement;
    const file = new File([JSON.stringify(manifestPayload)], 'blindspot.manifest.json', {
      type: 'application/json',
    });
    Object.defineProperty(file, 'text', {
      value: async () => JSON.stringify(manifestPayload),
    });

    fireEvent.change(fileInput, { target: { files: [file] } });

    expect(await screen.findByDisplayValue('マニフェストからのJA概要。')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Admin customized EN summary.')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Mô tả VI đã sửa bởi admin.')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Mô tả đầy đủ VI từ manifest.')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Cách chơi VI từ manifest.')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Save Changes' }));
    await waitFor(async () => {
      const saved = await repos.adminGames.getGameById('iq-puzzle-fixture');
      expect(saved?.translations?.ja?.shortDescription).toBe('マニフェストからのJA概要。');
      expect(saved?.translations?.vi?.shortDescription).toBe('Mô tả VI đã sửa bởi admin.');
      expect(saved?.translations?.vi?.description).toBe('Mô tả đầy đủ VI từ manifest.');
    });
  });

  it('keeps Y2K Cypher as the default theme without randomization, hides style switcher, and falls back safely on IndexedDB errors', async () => {
    expect(THEMES.map((t) => ({ id: t.id, shortName: t.shortName }))).toEqual([
      { id: 'y2k-retro', shortName: 'Y2K Cypher' },
      { id: 'cartoon-rpg', shortName: 'Cartoon RPG' },
      { id: 'neo-brutalist', shortName: 'Brutalist' },
    ]);
    expect(DEFAULT_THEME).toBe('y2k-retro');

    // Style switcher button is hidden and document defaults to Y2K Cypher
    renderApp(['/'], [makeFixtureGame()], null);
    expect(await screen.findAllByText('IQ Puzzle (Test Fixture)')).not.toHaveLength(0);
    expect(screen.queryByLabelText('Design style switcher')).not.toBeInTheDocument();
    expect(screen.queryByText(/STYLE:/i)).not.toBeInTheDocument();
    expect(document.documentElement.dataset.theme).toBe('y2k-retro');

    // Mock minimal in-memory IDBFactory to test deterministic Y2K Cypher default and error fallbacks
    const store = new Map<string, unknown>();
    const makeMockIdb = (opts?: { failOpen?: boolean; failWrite?: boolean }): IDBFactory =>
      ({
        open: () => {
          const req: Record<string, unknown> = {};
          queueMicrotask(() => {
            if (opts?.failOpen) {
              (req.onerror as (() => void) | undefined)?.();
              return;
            }
            const db = {
              objectStoreNames: { contains: () => true },
              createObjectStore: () => ({}),
              transaction: () => {
                const tx: Record<string, unknown> = {};
                const objectStore = () => ({
                  get: (key: string) => {
                    const getReq: Record<string, unknown> = {};
                    queueMicrotask(() => {
                      getReq.result = store.get(key);
                      (getReq.onsuccess as (() => void) | undefined)?.();
                    });
                    return getReq;
                  },
                  put: (val: unknown, key: string) => {
                    queueMicrotask(() => {
                      if (opts?.failWrite) {
                        (tx.onerror as (() => void) | undefined)?.();
                      } else {
                        store.set(key, val);
                        (tx.oncomplete as (() => void) | undefined)?.();
                      }
                    });
                  },
                });
                tx.objectStore = objectStore;
                return tx;
              },
            };
            req.result = db;
            (req.onsuccess as (() => void) | undefined)?.();
          });
          return req as unknown as IDBOpenDBRequest;
        },
      }) as unknown as IDBFactory;

    const idb = makeMockIdb();
    const baseTime = 1_000_000;

    // First visit: defaults directly to Y2K Cypher (y2k-retro) and persists it
    const first = await resolveOrCreateThemeInIndexedDB({
      idb,
      nowFn: () => baseTime,
    });
    expect(first).toBe('y2k-retro');
    expect(store.get('theme_id')).toEqual({ theme_id: 'y2k-retro', savedAt: baseTime });

    // If an explicit theme was saved within TTL, it is returned; after TTL expiry, resets to Y2K Cypher
    store.set('theme_id', { theme_id: 'cartoon-rpg', savedAt: baseTime });
    const withinTtl = await resolveOrCreateThemeInIndexedDB({
      idb,
      nowFn: () => baseTime + THEME_TTL_MS - 1000,
    });
    expect(withinTtl).toBe('cartoon-rpg');

    const expired = await resolveOrCreateThemeInIndexedDB({
      idb,
      nowFn: () => baseTime + THEME_TTL_MS,
    });
    expect(expired).toBe('y2k-retro');

    // IndexedDB open error or write error defaults to Y2K Cypher (y2k-retro)
    expect(
      await resolveOrCreateThemeInIndexedDB({
        idb: makeMockIdb({ failOpen: true }),
      })
    ).toBe('y2k-retro');

    store.clear();
    expect(
      await resolveOrCreateThemeInIndexedDB({
        idb: makeMockIdb({ failWrite: true }),
      })
    ).toBe('y2k-retro');
  });

  it('keeps English Open Graph and Twitter social share metadata synced on game detail navigation', async () => {
    const game = makeFixtureGame({
      slug: 'alibi',
      title: 'Alibi',
      shortDescription: 'Deduce the liar across 200 detective cases.',
      thumbnail: 'https://alibi-umber.vercel.app/thumb.png',
    });
    renderApp(['/games/alibi'], [game], null);
    await screen.findByRole('heading', { name: 'Alibi' });

    expect(document.querySelector('meta[property="og:title"]')?.getAttribute('content')).toBe(
      'Alibi — Game Hub'
    );
    expect(document.querySelector('meta[property="og:description"]')?.getAttribute('content')).toBe(
      'Deduce the liar across 200 detective cases.'
    );
    expect(document.querySelector('meta[property="og:image"]')?.getAttribute('content')).toBe(
      'https://alibi-umber.vercel.app/thumb.png'
    );
    expect(document.querySelector('meta[property="og:url"]')?.getAttribute('content')).toBe(
      'https://hieutien.life/games/alibi'
    );
    expect(document.querySelector('meta[name="twitter:title"]')?.getAttribute('content')).toBe(
      'Alibi — Game Hub'
    );
    expect(document.querySelector('meta[name="twitter:description"]')?.getAttribute('content')).toBe(
      'Deduce the liar across 200 detective cases.'
    );
  });

  it('renders shimmer skeletons while catalog is loading on HomePage and GamesListPage', async () => {
    const baseRepos = createInMemoryRepositories({ games: [makeFixtureGame()] });
    let resolveCatalog!: (value: Awaited<ReturnType<typeof baseRepos.catalog.getPublicCatalog>>) => void;
    const pendingCatalog = new Promise<Awaited<ReturnType<typeof baseRepos.catalog.getPublicCatalog>>>(
      (resolve) => {
        resolveCatalog = resolve;
      }
    );
    const pendingRepos = {
      ...baseRepos,
      catalog: {
        ...baseRepos.catalog,
        getPublicCatalog: () => pendingCatalog,
      },
    };

    const homeView = render(
      <MemoryRouter initialEntries={['/']}>
        <RepositoryProvider repositories={pendingRepos}>
          <AuthProvider mockAdmin={null}>
            <AppRoutes />
          </AuthProvider>
        </RepositoryProvider>
      </MemoryRouter>
    );
    expect(screen.getByTestId('home-showcase-shimmer')).toBeInTheDocument();
    expect(screen.queryByText('No matching published games found.')).not.toBeInTheDocument();
    homeView.unmount();

    render(
      <MemoryRouter initialEntries={['/games']}>
        <RepositoryProvider repositories={pendingRepos}>
          <AuthProvider mockAdmin={null}>
            <AppRoutes />
          </AuthProvider>
        </RepositoryProvider>
      </MemoryRouter>
    );
    expect(screen.getByTestId('games-grid-shimmer')).toBeInTheDocument();

    const actual = await baseRepos.catalog.getPublicCatalog();
    await act(async () => {
      resolveCatalog(actual);
    });
    expect(await screen.findByText('IQ Puzzle (Test Fixture)')).toBeInTheDocument();
    expect(screen.queryByTestId('games-grid-shimmer')).not.toBeInTheDocument();
  });

  it('toggles the mobile header search form and submits a catalog search', async () => {
    renderApp(['/about'], [makeFixtureGame()], null);
    await screen.findByRole('heading', { name: 'About Game Hub' });

    const toggle = screen.getByRole('button', { name: 'Search games' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');

    const inputs = screen.getAllByRole('searchbox', { name: 'Search games' });
    const mobileInput = inputs[inputs.length - 1]!;
    fireEvent.change(mobileInput, { target: { value: 'puzzle' } });
    fireEvent.submit(mobileInput.closest('form')!);

    expect(await screen.findByRole('heading', { name: 'Search: "puzzle"' })).toBeInTheDocument();
  });

  it('passes filtered launch locale once on GamePlayer load and ignores later Hub language changes', async () => {
    const postMessageSpy = vi.fn();
    const bilingualGame = makeFixtureGame({
      defaultLocale: 'en',
      supportedLocales: ['en', 'vi'],
      web: {
        ...makeFixtureGame().web,
        artifactUrl: 'http://127.0.0.1:8090/iq-puzzle-fixture/releases/1.0.0/index.html',
      },
    });

    // Start Hub in JA; game only supports EN and VI -> should resolve to defaultLocale ('en')
    window.localStorage.setItem('game_hub_locale', 'ja');
    const firstView = renderApp(['/play/iq-puzzle-fixture'], [bilingualGame], null);

    const iframe = (await screen.findByTitle('IQ Puzzle (Test Fixture)')) as HTMLIFrameElement;
    const initialSrc = iframe.getAttribute('src') ?? '';
    expect(new URL(initialSrc).searchParams.get('locale')).toBe('en');

    Object.defineProperty(iframe, 'contentWindow', {
      value: { postMessage: postMessageSpy },
      configurable: true,
    });
    fireEvent.load(iframe);

    expect(postMessageSpy).toHaveBeenCalledTimes(1);
    expect(postMessageSpy.mock.calls[0]?.[0]).toMatchObject({
      type: 'HUB_INIT',
      payload: { locale: 'en', embedded: true },
    });

    // Changing Hub language while playing must NOT reload iframe, show loading overlay, or send another HUB_INIT
    fireEvent.click(screen.getByRole('button', { name: /言語を選択/i }));
    fireEvent.click(screen.getByRole('option', { name: /ベトナム語/i }));

    expect(iframe.getAttribute('src')).toBe(initialSrc);
    expect(postMessageSpy).toHaveBeenCalledTimes(1);
    expect(screen.queryByText(/Đang tải|Loading/i)).not.toBeInTheDocument();

    // Launching again with VI active in Hub -> sends 'vi' since VI is in supportedLocales
    firstView.unmount();
    window.localStorage.setItem('game_hub_locale', 'vi');
    renderApp(['/play/iq-puzzle-fixture'], [bilingualGame], null);
    const viIframe = (await screen.findByTitle('IQ Puzzle (Test Fixture)')) as HTMLIFrameElement;
    expect(new URL(viIframe.getAttribute('src') ?? '').searchParams.get('locale')).toBe('vi');
  });

  it('renders Guides & FAQ page, unique category editorial content, enriched game detail specs, and noindex on PlayPage', async () => {
    const game = makeFixtureGame({
      tags: ['grid', 'deduction'],
    });

    // 1. Guides & FAQ page renders and localizes
    const guidesView = renderApp(['/guides'], [game], null);
    expect(
      await screen.findByRole('heading', { name: 'Player Guides & Frequently Asked Questions' })
    ).toBeInTheDocument();
    expect(document.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe('index, follow');

    fireEvent.click(screen.getByRole('button', { name: /select language/i }));
    fireEvent.click(screen.getByRole('option', { name: /vietnamese/i }));
    expect(
      await screen.findByRole('heading', { name: 'Hướng Dẫn Chơi & Câu Hỏi Thường Gặp' })
    ).toBeInTheDocument();
    guidesView.unmount();

    // 2. Category page renders unique editorial content
    window.localStorage.setItem('game_hub_locale', 'en');
    const categoryView = renderApp(['/categories/puzzle'], [game], null);
    expect(
      await screen.findByRole('heading', { name: 'Spatial & Tactile Puzzle Games' })
    ).toBeInTheDocument();
    categoryView.unmount();

    // 3. GameDetailPage renders Technical & Play Profile and Strategy Guide
    const detailView = renderApp(['/games/iq-puzzle-fixture'], [game], null);
    expect(await screen.findByText('// Technical & Play Profile')).toBeInTheDocument();
    expect(screen.getByText('// Strategy & Controls Guide')).toBeInTheDocument();
    expect(screen.getByText('#grid')).toBeInTheDocument();
    expect(document.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe('index, follow');
    detailView.unmount();

    // 4. PlayPage sets noindex, follow to prevent thin iframe indexing
    renderApp(['/play/iq-puzzle-fixture'], [game], null);
    await screen.findByTitle('IQ Puzzle (Test Fixture)');
    expect(document.querySelector('meta[name="robots"]')?.getAttribute('content')).toBe('noindex, follow');
  });

  it('shows only the two unselected languages in LanguageSwitcher dropdown localized to the active language', async () => {
    renderApp(['/'], [makeFixtureGame()], null);
    const trigger = await screen.findByRole('button', { name: /select language/i });
    fireEvent.click(trigger);

    const enOptions = screen.getAllByRole('option');
    expect(enOptions).toHaveLength(2);
    expect(screen.queryByRole('option', { name: /english/i })).not.toBeInTheDocument();
    expect(screen.getByRole('option', { name: /vietnamese/i })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: /japanese/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('option', { name: /vietnamese/i }));
    fireEvent.click(await screen.findByRole('button', { name: /chọn ngôn ngữ/i }));
    const viOptions = screen.getAllByRole('option');
    expect(viOptions).toHaveLength(2);
    expect(screen.getByRole('option', { name: /tiếng anh/i })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: /tiếng nhật/i })).toBeInTheDocument();
  });
});
