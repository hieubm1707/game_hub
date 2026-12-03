import { Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, Gamepad2, HelpCircle, Layers, ShieldCheck } from 'lucide-react';
import { getCategoryEditorial } from '../../app/editorialMessages';
import { useI18n } from '../../app/I18nContext';
import { useCatalog } from '../../hooks/useCatalog';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';

const DEFAULT_GUIDE_GENRES = ['puzzle', 'logic', 'mystery', 'strategy', 'memory', 'arcade'];

export function GuidesPage() {
  const { locale, t } = useI18n();
  const { categories } = useCatalog();
  useDocumentTitle(t('guides.docTitle'), t('guides.docDesc'), {
    title: `${t('guides.docTitle')} — Game Hub`,
    description: t('guides.docDesc'),
    path: '/guides',
  });

  const genreIds =
    categories.length > 0 ? categories.map((c) => c.id) : DEFAULT_GUIDE_GENRES;

  const faqs = [
    { q: t('guides.q1'), a: t('guides.a1') },
    { q: t('guides.q2'), a: t('guides.a2') },
    { q: t('guides.q3'), a: t('guides.a3') },
    { q: t('guides.q4'), a: t('guides.a4') },
    { q: t('guides.q5'), a: t('guides.a5') },
    { q: t('guides.q6'), a: t('guides.a6') },
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link to="/" className="arcade-btn arcade-btn-sm arcade-btn-white px-3.5 py-1.5 text-xs">
          <ArrowLeft className="h-3.5 w-3.5 stroke-[2.5]" />
          {t('common.backToHome')}
        </Link>
        <Link to="/games" className="arcade-btn arcade-btn-sm arcade-btn-pink px-3.5 py-1.5 text-xs">
          <Gamepad2 className="h-3.5 w-3.5 stroke-[2.5]" />
          {t('common.browseGames')}
        </Link>
      </div>

      <article className="brutal-panel-lg p-4 sm:p-10 space-y-8">
        <header className="space-y-3">
          <span className="hub-badge inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs uppercase">
            <BookOpen className="h-3.5 w-3.5" />
            {t('guides.badge')}
          </span>
          <h1 className="text-2xl sm:text-4xl font-bold tracking-tight">{t('guides.title')}</h1>
          <p className="text-sm leading-relaxed hub-text-muted">{t('guides.intro')}</p>
        </header>

        {/* Section 1: Offline-First Architecture */}
        <section className="space-y-3 border-t-[length:var(--border-w)] hub-divider pt-6">
          <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 shrink-0 hub-text-highlight" />
            <span>{t('guides.sec1Title')}</span>
          </h2>
          <p className="text-sm leading-relaxed hub-text-muted">{t('guides.sec1P1')}</p>
          <p className="text-sm leading-relaxed hub-text-muted">{t('guides.sec1P2')}</p>
        </section>

        {/* Section 2: Genre Playbooks */}
        <section className="space-y-4 border-t-[length:var(--border-w)] hub-divider pt-6">
          <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
            <Layers className="h-5 w-5 shrink-0 hub-text-highlight" />
            <span>{t('guides.sec2Title')}</span>
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {genreIds.map((genreId) => {
              const editorial = getCategoryEditorial(genreId, locale);
              return (
                <div key={genreId} className="brutal-panel p-4 space-y-2.5 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-bold leading-snug">{editorial.headline}</h3>
                      <Link
                        to={`/categories/${encodeURIComponent(genreId)}`}
                        className="arcade-btn arcade-btn-sm arcade-btn-yellow shrink-0 px-2.5 py-1 text-[10px]"
                      >
                        {genreId}
                      </Link>
                    </div>
                    <p className="text-xs leading-relaxed hub-text-muted">{editorial.summary}</p>
                  </div>
                  <p className="border-t-[length:var(--border-w)] hub-divider pt-2 text-xs leading-relaxed">
                    <strong className="uppercase text-[10px] tracking-wider hub-text-highlight">
                      {t('catalog.tipLabel')}:{' '}
                    </strong>
                    <span className="hub-text-muted">{editorial.tip}</span>
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Section 3: FAQ */}
        <section className="space-y-4 border-t-[length:var(--border-w)] hub-divider pt-6">
          <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
            <HelpCircle className="h-5 w-5 shrink-0 hub-text-highlight" />
            <span>{t('guides.sec3Title')}</span>
          </h2>
          <div className="space-y-3">
            {faqs.map((item, idx) => (
              <div key={idx} className="brutal-panel p-4 space-y-1.5">
                <h3 className="text-sm font-bold">{item.q}</h3>
                <p className="text-xs sm:text-sm leading-relaxed hub-text-muted">{item.a}</p>
              </div>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
