import type { SupportedLocale } from '@game-hub/contract';

export interface CategoryEditorialCopy {
  headline: string;
  summary: string;
  focusLabel: string;
  tip: string;
}

const CATEGORY_EDITORIAL: Record<
  SupportedLocale,
  Record<string, CategoryEditorialCopy>
> = {
  en: {
    puzzle: {
      headline: 'Spatial & Tactile Puzzle Games',
      summary:
        'Puzzle titles on Game Hub emphasize clean rulesets, deterministic solutions, and zero time-pressure clutter. Each puzzle pack is bundled offline so you can work through challenging boards at your own pace.',
      focusLabel: 'Pattern recognition, spatial planning, constraint solving',
      tip: 'Start by identifying forced moves or boundary constraints before testing deeper branches—every level is solvable by pure deduction without guessing.',
    },
    logic: {
      headline: 'Pure Logic & Deduction Challenges',
      summary:
        'Logic games test your ability to cross-examine clues, eliminate contradictions, and prove a single consistent truth. Ideal for players who enjoy structured reasoning, truth-tables, and methodical note-taking.',
      focusLabel: 'Deductive reasoning, hypothesis testing, elimination',
      tip: 'Use in-game notes or mental checkpoints to isolate one assumption at a time; if a hypothesis creates a contradiction, rule it out immediately.',
    },
    mystery: {
      headline: 'Interactive Mystery & Investigation Dossiers',
      summary:
        'Step into compact narrative cases where every witness statement, timeline detail, and alibi matters. Cross-reference testimonies against case rules to uncover inconsistencies and close the dossier.',
      focusLabel: 'Narrative deduction, clue synthesis, verdict accuracy',
      tip: 'Read every statement twice before committing to a verdict—small contradictions in timing or location often reveal the key liar.',
    },
    strategy: {
      headline: 'Turn-Based & Tactical Strategy Games',
      summary:
        'Strategy titles reward forward planning, resource efficiency, and anticipating how each move reshapes the board several turns ahead. Built for quick restarts and deep replayability.',
      focusLabel: 'Multi-step foresight, board control, risk management',
      tip: 'Evaluate how your next move affects your options two or three turns later rather than optimizing only for immediate points.',
    },
    memory: {
      headline: 'Memory, Sequence & Recall Trainers',
      summary:
        'Sharpen working memory and visual recall through progressive sequence challenges, echo patterns, and timed observation rounds designed for short daily sessions.',
      focusLabel: 'Working memory, visual recall, rhythm & focus',
      tip: 'Group elements into small chunks or rhythmic patterns rather than trying to memorize an entire board as isolated items.',
    },
    arcade: {
      headline: 'Crisp Arcade & Reflex Experiences',
      summary:
        'Fast-loading, responsive arcade sessions tuned for both keyboard and touch controls. Jump straight into action with instant restarts and local high-score tracking.',
      focusLabel: 'Reaction timing, precision input, score chasing',
      tip: 'Switch to fullscreen mode in the web player for distraction-free focus and responsive keyboard or touch input.',
    },
  },
  vi: {
    puzzle: {
      headline: 'Game Giải Đố Không Gian & Tư Duy',
      summary:
        'Các tựa game giải đố trên Game Hub tập trung vào luật chơi rõ ràng, lời giải logic và không gây áp lực thời gian. Toàn bộ màn chơi được đóng gói offline để bạn suy nghĩ theo nhịp độ riêng.',
      focusLabel: 'Nhận diện quy luật, tư duy không gian, giải quyết ràng buộc',
      tip: 'Hãy xác định các nước đi bắt buộc hoặc điều kiện biên trước khi thử các nhánh sâu hơn — mọi màn chơi đều có thể giải bằng suy luận thuần túy.',
    },
    logic: {
      headline: 'Thử Thách Logic & Suy Luận Thuần Túy',
      summary:
        'Game logic kiểm tra khả năng đối chiếu manh mối, loại trừ mâu thuẫn và tìm ra một sự thật nhất quán duy nhất. Phù hợp cho người yêu thích lập luận chặt chẽ.',
      focusLabel: 'Suy luận diễn dịch, kiểm chứng giả thuyết, loại trừ',
      tip: 'Tận dụng ghi chú trong game để kiểm tra từng giả thuyết một; nếu giả thuyết dẫn đến mâu thuẫn, hãy loại bỏ ngay.',
    },
    mystery: {
      headline: 'Hồ Sơ Trinh Thám & Điều Tra Tương Tác',
      summary:
        'Khám phá các vụ án ngắn gọn nơi từng lời khai nhân chứng, mốc thời gian và bằng chứng ngoại phạm đều quan trọng. Đối chiếu thông tin để vạch trần kẻ nói dối.',
      focusLabel: 'Suy luận cốt truyện, tổng hợp manh mối, phán quyết chính xác',
      tip: 'Đọc kỹ toàn bộ lời khai trước khi đưa ra phán quyết — những chi tiết nhỏ về thời gian hoặc vị trí thường là chìa khóa phá án.',
    },
    strategy: {
      headline: 'Game Chiến Thuật Theo Lượt & Tính Toán',
      summary:
        'Các tựa game chiến thuật đề cao khả năng tính trước nhiều bước, tối ưu tài nguyên và kiểm soát bàn cờ. Thiết kế gọn nhẹ để chơi lại nhanh chóng.',
      focusLabel: 'Tầm nhìn nhiều bước, kiểm soát thế trận, quản lý rủi ro',
      tip: 'Luôn đánh giá xem nước đi hiện tại mở ra hay thu hẹp lựa chọn của bạn sau 2–3 lượt tiếp theo.',
    },
    memory: {
      headline: 'Rèn Luyện Trí Nhớ & Chuỗi Tín Hiệu',
      summary:
        'Cải thiện trí nhớ ngắn hạn và khả năng quan sát qua các thử thách ghi nhớ chuỗi, lặp lại tín hiệu và nhận diện mẫu hình tăng dần độ khó.',
      focusLabel: 'Trí nhớ làm việc, quan sát thị giác, sự tập trung',
      tip: 'Hãy gom các phần tử thành từng cụm nhỏ hoặc nhịp điệu thay vì cố nhớ rời rạc từng vị trí.',
    },
    arcade: {
      headline: 'Trải Nghiệm Arcade Nhanh Nhạy & Trực Quan',
      summary:
        'Các màn chơi arcade tải tức thì, tối ưu cho cả bàn phím lẫn màn hình cảm ứng với khả năng chơi lại ngay lập tức và lưu điểm cao cục bộ.',
      focusLabel: 'Phản xạ, điều khiển chính xác, chinh phục điểm cao',
      tip: 'Bật chế độ toàn màn hình trong trình phát web để có không gian tập trung tối đa và thao tác mượt mà nhất.',
    },
  },
  ja: {
    puzzle: {
      headline: '空間認識＆思考型パズルゲーム',
      summary:
        'Game Hubのパズル作品は明確なルールと論理的な解法を重視しています。全ステージがオフライン対応で収録されているため、自分のペースでじっくり取り組めます。',
      focusLabel: 'パターン認識、空間把握、制約充足',
      tip: 'まずは確定手や盤面の端の条件から埋めましょう。すべてのステージは運に頼らず純粋な推論で解けます。',
    },
    logic: {
      headline: '純粋ロジック＆演繹推理チャレンジ',
      summary:
        '手がかりを照合し、矛盾を排除して唯一の正解を導き出すロジックゲーム集。論理的思考や仮説検証を楽しみたいプレイヤーに最適です。',
      focusLabel: '演繹的推論、仮説検証、消去法',
      tip: 'ゲーム内のメモ機能を活用し、仮説を1つずつ検証しましょう。矛盾が生じたら即座に除外するのがコツです。',
    },
    mystery: {
      headline: 'インタラクティブ推理＆捜査ファイル',
      summary:
        '証言やタイムライン、アリバイを精査して真相を突き止める推理ゲーム。複数の証言を突き合わせ、矛盾を見抜いて事件を解決しましょう。',
      focusLabel: '物語推理、手がかりの統合、正確な評決',
      tip: '評決を下す前にすべての証言をもう一度確認しましょう。時刻や場所のわずかな食い違いが決定的な手がかりになります。',
    },
    strategy: {
      headline: 'ターン制＆タクティカル戦略ゲーム',
      summary:
        '数手先を読む先見性とリソース管理が勝敗を分ける戦略ゲーム。何度でもリトライしやすく、奥深いリプレイ性を備えています。',
      focusLabel: '先読み、盤面制圧、リスク管理',
      tip: '目先の得点だけでなく、2〜3手後の選択肢がどう変化するかを意識して一手を選びましょう。',
    },
    memory: {
      headline: '記憶力＆パターン認識トレーニング',
      summary:
        '段階的に難易度が上がるシーケンス記憶や観察チャレンジで、ワーキングメモリと集中力を鍛える短時間セッション向けタイトルです。',
      focusLabel: 'ワーキングメモリ、視覚記憶、集中力',
      tip: '要素を1つずつ覚えるのではなく、小さなグループやリズムにまとめて記憶すると精度が上がります。',
    },
    arcade: {
      headline: '軽快なアーケード＆反射アクション',
      summary:
        'キーボードとタッチ操作の両方に最適化された即応型アーケードゲーム。待ち時間なしのリスタートとローカルハイスコア記録に対応しています。',
      focusLabel: '反射神経、精密操作、ハイスコア更新',
      tip: 'Webプレイヤーのフルスクリーンモードを使うと、周囲のノイズを遮断して快適にプレイできます。',
    },
  },
};

export function getCategoryEditorial(
  category: string,
  locale: SupportedLocale
): CategoryEditorialCopy {
  const normalized = category.trim().toLowerCase();
  const table = CATEGORY_EDITORIAL[locale] ?? CATEGORY_EDITORIAL.en;
  if (table[normalized]) {
    return table[normalized];
  }

  if (locale === 'vi') {
    return {
      headline: `Bộ Sưu Tập Game ${category}`,
      summary: `Khám phá các tựa game thuộc chuyên mục ${category} trên Game Hub. Tất cả trò chơi đều hỗ trợ khởi chạy tức thì trên trình duyệt, lưu tiến trình cục bộ và không yêu cầu tạo tài khoản.`,
      focusLabel: 'Tư duy chiến lược, giải trí tập trung, chơi offline-first',
      tip: 'Nhấn vào từng thẻ game để xem hướng dẫn chi tiết, ngôn ngữ hỗ trợ và mẹo chơi trước khi bắt đầu.',
    };
  }
  if (locale === 'ja') {
    return {
      headline: `${category} ゲームコレクション`,
      summary: `Game Hubの「${category}」カテゴリに収録されたタイトル一覧です。アカウント登録不要でブラウザからすぐ起動でき、進行状況はお使いの端末にローカル保存されます。`,
      focusLabel: '集中プレイ、ローカル保存、オフライン対応設計',
      tip: '各ゲームの詳細ページで操作方法や対応言語、攻略のヒントを確認してからプレイを開始できます。',
    };
  }
  return {
    headline: `${category.charAt(0).toUpperCase()}${category.slice(1)} Games Collection`,
    summary: `Explore curated ${category} titles on Game Hub. Every game launches directly in your browser with zero sign-up required and saves your progress locally on your device.`,
    focusLabel: 'Focused gameplay, local saves, offline-first architecture',
    tip: 'Open any game detail card to review rules, supported languages, and input controls before launching.',
  };
}

export const EDITORIAL_MESSAGES = {
  en: {
    // Navigation & Footer
    'nav.home': 'Home',
    'nav.categories': 'Categories',
    'nav.guides': 'Guides & FAQ',
    'nav.about': 'About',
    'nav.menu': 'Menu',
    'lang.en': 'English',
    'lang.vi': 'Vietnamese',
    'lang.ja': 'Japanese',
    'footer.browseTitle': 'Browse Catalog',
    'footer.resourcesTitle': 'Guides & Info',
    'footer.legalTitle': 'Policies',
    'footer.guides': 'Player Guides & FAQ',
    'footer.tagline':
      'Independent browser gaming portal for original offline-first puzzle, logic, and strategy titles.',

    // HomePage Editorial Sections
    'home.guidesBtn': 'Player Guides & FAQ',
    'home.pillarsTitle': 'Built for Focused, Offline-First Play',
    'home.pillarsSubtitle':
      'Every game on Game Hub follows strict engineering and design standards so you can play anywhere without clutter.',
    'home.pillar1Title': 'Instant Browser Launch',
    'home.pillar1Body':
      'No installers, no mandatory accounts, and no waiting rooms. Open any title and start solving in seconds on desktop or mobile.',
    'home.pillar2Title': 'Offline-First Architecture',
    'home.pillar2Body':
      'Puzzle packs and core game logic are bundled directly with each release. Your progress is saved locally via browser storage.',
    'home.pillar3Title': 'Curated Original Titles',
    'home.pillar3Body':
      'Each game is reviewed for fair mechanics, clear rulesets, and multilingual support across English, Vietnamese, and Japanese.',
    'home.genresTitle': 'Explore by Genre',
    'home.genresSubtitle':
      'Browse specialized collections tailored to how you like to think and play.',
    'home.faqPreviewTitle': 'Quick Answers & Player Resources',
    'home.faqPreviewBody':
      'Want to know how local saves work, how to switch game languages, or which controls are supported? Check our Player Guides & FAQ.',

    // GamesListPage Editorial
    'catalog.guideNoteTitle': 'How to Pick Your Next Game',
    'catalog.guideNoteBody':
      'Use the category tabs above to narrow down by play style, or search by title, mechanic, and keyword. Every game card links to a dedicated detail page with full rules, orientation info, and supported languages.',
    'catalog.focusLabel': 'Core Focus',
    'catalog.tipLabel': 'Player Tip',

    // GameDetailPage Enhanced Sections
    'detail.specsHeading': '// Technical & Play Profile',
    'detail.specLanguages': 'Supported Languages',
    'detail.specStorage': 'Progress Saving',
    'detail.specStorageValue': 'Local Browser Storage (No Login)',
    'detail.specOffline': 'Offline-First Content',
    'detail.specOfflineYes': 'Bundled & Offline-Ready',
    'detail.specOfflineNo': 'Requires Connection',
    'detail.specControls': 'Input Controls',
    'detail.specControlsBoth': 'Touchscreen & Keyboard',
    'detail.specControlsTouch': 'Touchscreen / Pointer',
    'detail.specControlsKeyboard': 'Keyboard / Pointer',
    'detail.specRelease': 'Current Release',
    'detail.specUpdated': 'Last Updated',
    'detail.tagsHeading': 'Keywords & Mechanics',
    'detail.strategyHeading': '// Strategy & Controls Guide',
    'detail.strategyTipLabel': 'Genre Strategy Tip',
    'detail.controlsNote':
      'Use the in-player toolbar to toggle fullscreen mode, mute or unmute audio, pause your session, or reload cleanly without losing locally saved progress.',
    'detail.privacyNote':
      'Your scores and level progress stay on this device via browser storage. Clearing site data in your browser will reset local saves.',

    // PlayPage info strip
    'player.backToDetails': 'Game Guide & Details',
    'player.controlsHint': 'Tip: Use fullscreen for the best view. Progress saves locally.',

    // GuidesPage (/guides)
    'guides.docTitle': 'Player Guides & FAQ',
    'guides.docDesc':
      'Learn how Game Hub works, how offline-first local saves are stored, and strategies for puzzle, logic, and mystery games.',
    'guides.badge': 'Player Resource',
    'guides.title': 'Player Guides & Frequently Asked Questions',
    'guides.intro':
      'Everything you need to get the most out of Game Hub (hieutien.life)—from understanding our offline-first save system to mastering deduction, spatial puzzle, and strategy genres.',
    'guides.sec1Title': 'How Offline-First Browser Games Work',
    'guides.sec1P1':
      'Traditional web game portals stream assets continuously and often lock progress behind remote accounts. On Game Hub, each game bundles its core puzzles, rules, and content directly into its release package.',
    'guides.sec1P2':
      'When you launch a game, it runs inside an isolated web player shell. Your level completions, high scores, and preferences are stored directly on your device using standard browser storage (localStorage and IndexedDB), meaning zero sign-up friction and instant resume on your next visit.',
    'guides.sec2Title': 'Genre Playbooks & Solving Strategies',
    'guides.sec3Title': 'Frequently Asked Questions',
    'guides.q1': 'Do I need to create an account to play games on Game Hub?',
    'guides.a1':
      'No. Every public game on Game Hub is free to launch immediately without registration, passwords, or email verification.',
    'guides.q2': 'Where is my game progress saved?',
    'guides.a2':
      'Your progress is saved locally in your web browser on the device you are using. Keep in mind that clearing your browser cookies/site data or using Incognito/Private browsing mode will reset local progress when the session closes.',
    'guides.q3': 'How do I change the language of the hub or a game?',
    'guides.a3':
      'Use the language selector (EN / VI / JA) in the top-right header. Game Hub translates the interface and passes your preferred locale to compatible games when they launch.',
    'guides.q4': 'Can I play these games on mobile phones and tablets?',
    'guides.a4':
      'Yes. All games support touch input and adapt to portrait or landscape orientations. Several titles also link to companion native Android and iOS apps for full offline mobile play.',
    'guides.q5': 'Why does a game open inside a player frame with a toolbar?',
    'guides.a5':
      'The Game Hub player shell isolates each game for security and gives you unified controls to toggle fullscreen, mute audio, reload, or return to the catalog at any time.',
    'guides.q6': 'How can I report a bug or suggest a new feature?',
    'guides.a6':
      'Visit our Contact page to reach the platform team directly with the game title, your browser/device details, and a short description of the issue.',
  },
  vi: {
    // Navigation & Footer
    'nav.home': 'Trang chủ',
    'nav.categories': 'Thể loại',
    'nav.guides': 'Hướng dẫn & FAQ',
    'nav.about': 'Giới thiệu',
    'nav.menu': 'Menu',
    'lang.en': 'Tiếng Anh',
    'lang.vi': 'Tiếng Việt',
    'lang.ja': 'Tiếng Nhật',
    'footer.browseTitle': 'Danh mục Game',
    'footer.resourcesTitle': 'Hướng dẫn & Thông tin',
    'footer.legalTitle': 'Chính sách',
    'footer.guides': 'Hướng dẫn & Hỏi đáp',
    'footer.tagline':
      'Cổng game trình duyệt độc lập dành cho các tựa game giải đố, logic và chiến thuật offline-first.',

    // HomePage Editorial Sections
    'home.guidesBtn': 'Hướng dẫn & FAQ',
    'home.pillarsTitle': 'Thiết Kế Cho Trải Nghiệm Tập Trung & Offline-First',
    'home.pillarsSubtitle':
      'Mỗi trò chơi trên Game Hub đều tuân thủ tiêu chuẩn kỹ thuật nghiêm ngặt để bạn chơi mượt mà ở mọi nơi.',
    'home.pillar1Title': 'Khởi Chạy Tức Thì',
    'home.pillar1Body':
      'Không cần cài đặt, không bắt buộc đăng ký tài khoản. Mở bất kỳ tựa game nào và bắt đầu chơi ngay trên máy tính hoặc điện thoại.',
    'home.pillar2Title': 'Kiến Trúc Offline-First',
    'home.pillar2Body':
      'Bộ màn chơi và dữ liệu cốt lõi được đóng gói sẵn trong từng phiên bản. Tiến trình của bạn được lưu trực tiếp trên trình duyệt.',
    'home.pillar3Title': 'Nội Dung Chọn Lọc & Đa Ngôn Ngữ',
    'home.pillar3Body':
      'Mỗi trò chơi đều được kiểm duyệt về luật chơi công bằng, hướng dẫn rõ ràng và hỗ trợ tiếng Anh, tiếng Việt, tiếng Nhật.',
    'home.genresTitle': 'Khám Phá Theo Thể Loại',
    'home.genresSubtitle':
      'Chọn bộ sưu tập phù hợp với phong cách tư duy và giải trí của bạn.',
    'home.faqPreviewTitle': 'Giải Đáp Nhanh & Cẩm Nang Người Chơi',
    'home.faqPreviewBody':
      'Bạn muốn tìm hiểu cách lưu tiến trình cục bộ, đổi ngôn ngữ game hoặc cách điều khiển? Xem ngay trang Hướng dẫn & FAQ.',

    // GamesListPage Editorial
    'catalog.guideNoteTitle': 'Cách Chọn Tựa Game Phù Hợp',
    'catalog.guideNoteBody':
      'Sử dụng các thẻ thể loại phía trên để lọc theo phong cách chơi, hoặc tìm kiếm theo tên và từ khóa. Mỗi thẻ game đều dẫn tới trang chi tiết kèm hướng dẫn chơi và ngôn ngữ hỗ trợ.',
    'catalog.focusLabel': 'Trọng tâm',
    'catalog.tipLabel': 'Mẹo chơi',

    // GameDetailPage Enhanced Sections
    'detail.specsHeading': '// Thông Tin Kỹ Thuật & Trải Nghiệm',
    'detail.specLanguages': 'Ngôn ngữ hỗ trợ',
    'detail.specStorage': 'Lưu tiến trình',
    'detail.specStorageValue': 'Lưu cục bộ trên trình duyệt (Không cần đăng nhập)',
    'detail.specOffline': 'Dữ liệu Offline-First',
    'detail.specOfflineYes': 'Đóng gói sẵn, hỗ trợ offline',
    'detail.specOfflineNo': 'Cần kết nối mạng',
    'detail.specControls': 'Điều khiển',
    'detail.specControlsBoth': 'Cảm ứng & Bàn phím',
    'detail.specControlsTouch': 'Cảm ứng / Chuột',
    'detail.specControlsKeyboard': 'Bàn phím / Chuột',
    'detail.specRelease': 'Phiên bản hiện tại',
    'detail.specUpdated': 'Cập nhật gần nhất',
    'detail.tagsHeading': 'Từ khóa & Cơ chế',
    'detail.strategyHeading': '// Hướng Dẫn Điều Khiển & Chiến Thuật',
    'detail.strategyTipLabel': 'Mẹo theo thể loại',
    'detail.controlsNote':
      'Sử dụng thanh công cụ trong trình phát để bật toàn màn hình, tắt/bật âm thanh, tạm dừng hoặc tải lại game mà không làm mất dữ liệu đã lưu cục bộ.',
    'detail.privacyNote':
      'Điểm số và tiến trình màn chơi được lưu ngay trên thiết bị này. Việc xóa dữ liệu duyệt web sẽ đặt lại tiến trình cục bộ.',

    // PlayPage info strip
    'player.backToDetails': 'Chi tiết & Hướng dẫn',
    'player.controlsHint': 'Mẹo: Bật toàn màn hình để có trải nghiệm tốt nhất. Tiến trình tự động lưu cục bộ.',

    // GuidesPage (/guides)
    'guides.docTitle': 'Hướng dẫn & Hỏi đáp',
    'guides.docDesc':
      'Tìm hiểu cách hoạt động của Game Hub, cơ chế lưu cục bộ offline-first và mẹo chơi game giải đố, logic, trinh thám.',
    'guides.badge': 'Cẩm nang người chơi',
    'guides.title': 'Hướng Dẫn Chơi & Câu Hỏi Thường Gặp',
    'guides.intro':
      'Tất cả thông tin cần thiết để bạn trải nghiệm Game Hub (hieutien.life) trọn vẹn nhất — từ cơ chế lưu tiến trình offline-first đến chiến thuật cho từng thể loại game.',
    'guides.sec1Title': 'Cơ Chế Game Trình Duyệt Offline-First',
    'guides.sec1P1':
      'Nhiều cổng game truyền thống yêu cầu tải dữ liệu liên tục và bắt buộc đăng nhập tài khoản. Tại Game Hub, mỗi tựa game đóng gói sẵn bộ màn chơi, luật lệ và tài nguyên ngay trong gói phát hành.',
    'guides.sec1P2':
      'Khi bạn mở game, trò chơi chạy trong trình phát web an toàn. Kết quả, điểm cao và tùy chọn cá nhân được lưu trực tiếp trên thiết bị qua localStorage và IndexedDB, giúp bạn tiếp tục ngay lập tức ở lần truy cập sau.',
    'guides.sec2Title': 'Cẩm Nang Theo Từng Thể Loại',
    'guides.sec3Title': 'Câu Hỏi Thường Gặp (FAQ)',
    'guides.q1': 'Tôi có cần tạo tài khoản để chơi game trên Game Hub không?',
    'guides.a1':
      'Không. Mọi tựa game công khai trên Game Hub đều miễn phí và chơi ngay lập tức mà không cần đăng ký hay xác minh email.',
    'guides.q2': 'Tiến trình chơi game của tôi được lưu ở đâu?',
    'guides.a2':
      'Tiến trình được lưu cục bộ trong trình duyệt trên thiết bị bạn đang dùng. Lưu ý rằng nếu bạn xóa dữ liệu trang web hoặc chơi ở chế độ Ẩn danh, dữ liệu cục bộ sẽ bị đặt lại khi đóng phiên.',
    'guides.q3': 'Làm sao để đổi ngôn ngữ giao diện hoặc ngôn ngữ trong game?',
    'guides.a3':
      'Hãy dùng nút chọn ngôn ngữ (EN / VI / JA) ở góc trên bên phải. Game Hub sẽ chuyển đổi ngôn ngữ giao diện và truyền ngôn ngữ ưu tiên vào game khi khởi chạy.',
    'guides.q4': 'Tôi có thể chơi trên điện thoại và máy tính bảng không?',
    'guides.a4':
      'Có. Tất cả game đều hỗ trợ cảm ứng và tối ưu cho màn hình dọc hoặc ngang. Một số game còn có ứng dụng di động riêng trên Android và iOS.',
    'guides.q5': 'Tại sao game chạy trong khung trình phát có thanh công cụ?',
    'guides.a5':
      'Khung trình phát giúp cô lập game an toàn và cung cấp sẵn các nút toàn màn hình, tắt tiếng, tải lại hoặc quay về danh mục bất cứ lúc nào.',
    'guides.q6': 'Tôi có thể báo lỗi hoặc góp ý tính năng mới bằng cách nào?',
    'guides.a6':
      'Hãy truy cập trang Liên hệ để gửi email trực tiếp cho đội ngũ quản trị kèm tên game, trình duyệt bạn đang dùng và mô tả ngắn về vấn đề.',
  },
  ja: {
    // Navigation & Footer
    'nav.home': 'ホーム',
    'nav.categories': 'カテゴリ',
    'nav.guides': 'ガイド & FAQ',
    'nav.about': '概要',
    'nav.menu': 'メニュー',
    'lang.en': '英語',
    'lang.vi': 'ベトナム語',
    'lang.ja': '日本語',
    'footer.browseTitle': 'カタログを見る',
    'footer.resourcesTitle': 'ガイド・情報',
    'footer.legalTitle': '規約・ポリシー',
    'footer.guides': 'プレイガイド & FAQ',
    'footer.tagline':
      'オリジナルのオフライン対応パズル・ロジック・戦略ゲームをブラウザで楽しめるインディペンデントポータル。',

    // HomePage Editorial Sections
    'home.guidesBtn': 'プレイガイド & FAQ',
    'home.pillarsTitle': '集中できるオフライン対応設計',
    'home.pillarsSubtitle':
      'Game Hubのすべてのタイトルは、どこでも快適に遊べるよう厳格な設計基準で作られています。',
    'home.pillar1Title': 'ブラウザで即起動',
    'home.pillar1Body':
      'インストールもアカウント登録も不要。PCでもスマートフォンでも、開いて数秒でプレイを始められます。',
    'home.pillar2Title': 'オフラインファースト構造',
    'home.pillar2Body':
      'パズルデータやゲームロジックは各リリースに同梱されており、進行状況はブラウザのローカルストレージに保存されます。',
    'home.pillar3Title': '厳選されたオリジナル作品',
    'home.pillar3Body':
      '公正なルール設計と明快な操作性、英語・日本語・ベトナム語の多言語対応を備えています。',
    'home.genresTitle': 'ジャンルから探す',
    'home.genresSubtitle':
      'プレイスタイルや得意な思考法に合わせてコレクションを選べます。',
    'home.faqPreviewTitle': 'よくある質問とプレイガイド',
    'home.faqPreviewBody':
      'ローカル保存の仕組みや言語切り替え、操作方法について知りたい場合は、プレイガイド & FAQをご覧ください。',

    // GamesListPage Editorial
    'catalog.guideNoteTitle': 'ゲームの選び方',
    'catalog.guideNoteBody':
      '上のカテゴリタブでジャンルを絞り込むか、タイトル・キーワードで検索できます。各カードからルールや対応言語を確認できます。',
    'catalog.focusLabel': '主な要素',
    'catalog.tipLabel': '攻略のヒント',

    // GameDetailPage Enhanced Sections
    'detail.specsHeading': '// 技術・プレイ仕様',
    'detail.specLanguages': '対応言語',
    'detail.specStorage': 'セーブ方式',
    'detail.specStorageValue': 'ブラウザローカル保存（ログイン不要）',
    'detail.specOffline': 'オフライン対応',
    'detail.specOfflineYes': 'コンテンツ同梱・オフライン対応',
    'detail.specOfflineNo': '通信が必要',
    'detail.specControls': '入力方法',
    'detail.specControlsBoth': 'タッチ＆キーボード対応',
    'detail.specControlsTouch': 'タッチ / ポインター操作',
    'detail.specControlsKeyboard': 'キーボード / ポインター操作',
    'detail.specRelease': '現在のバージョン',
    'detail.specUpdated': '最終更新',
    'detail.tagsHeading': 'キーワード・メカニクス',
    'detail.strategyHeading': '// 操作・攻略ガイド',
    'detail.strategyTipLabel': 'ジャンル別ヒント',
    'detail.controlsNote':
      'プレイヤーのツールバーからフルスクリーン切替、消音、一時停止、再読み込みをいつでも行えます。ローカル保存データは消えません。',
    'detail.privacyNote':
      'スコアやクリア状況はこの端末のブラウザに保存されます。ブラウザのサイトデータを消去するとローカル記録もリセットされます。',

    // PlayPage info strip
    'player.backToDetails': 'ゲーム詳細・ガイド',
    'player.controlsHint': 'ヒント: フルスクリーン表示が快適です。進行状況はローカルに自動保存されます。',

    // GuidesPage (/guides)
    'guides.docTitle': 'プレイガイド & FAQ',
    'guides.docDesc':
      'Game Hubの仕組み、ローカルセーブの仕様、パズル・ロジック・推理ゲームの攻略ヒントをまとめています。',
    'guides.badge': 'プレイヤー向けガイド',
    'guides.title': 'プレイガイド & よくある質問',
    'guides.intro':
      'Game Hub (hieutien.life) を最大限に楽しむためのガイドです。オフラインファーストのセーブ方式から各ジャンルの攻略法まで解説します。',
    'guides.sec1Title': 'オフラインファースト・ブラウザゲームの仕組み',
    'guides.sec1P1':
      '一般的なWebゲームサイトでは常時通信やアカウント登録が求められますが、Game Hubでは各ゲームが問題データやルールをリリース内に同梱しています。',
    'guides.sec1P2':
      '起動したゲームは安全なWebプレイヤー上で動作し、スコアや設定は端末のlocalStorageおよびIndexedDBに保存されるため、次回もすぐに続きから遊べます。',
    'guides.sec2Title': 'ジャンル別プレイングガイド',
    'guides.sec3Title': 'よくある質問（FAQ）',
    'guides.q1': 'Game Hubで遊ぶのにアカウント作成は必要ですか？',
    'guides.a1':
      'いいえ。公開されているすべてのゲームは登録やログインなしで無料ですぐにプレイできます。',
    'guides.q2': 'ゲームの進行状況はどこに保存されますか？',
    'guides.a2':
      'お使いの端末のブラウザ内にローカル保存されます。シークレットモードでの利用やブラウザのサイトデータ消去を行うとリセットされますのでご注意ください。',
    'guides.q3': 'ハブやゲーム内の言語を切り替えるには？',
    'guides.a3':
      '画面右上の言語切替（EN / VI / JA）から変更できます。対応しているゲームには起動時に選択中の言語が引き継がれます。',
    'guides.q4': 'スマートフォンやタブレットでも遊べますか？',
    'guides.a4':
      'はい。すべてのゲームがタッチ操作と縦・横画面表示に対応しています。一部タイトルはAndroid / iOS向けネイティブアプリも案内しています。',
    'guides.q5': 'ツールバー付きのプレイヤー枠で開くのはなぜですか？',
    'guides.a5':
      'セキュリティのためにゲームを安全に分離しつつ、フルスクリーン・消音・リロード・詳細画面への復帰を統一された操作で行えるようにするためです。',
    'guides.q6': '不具合の報告や要望はどこから送れますか？',
    'guides.a6':
      'お問い合わせページ記載のメールアドレス宛に、ゲーム名・ご利用環境・症状を添えてご連絡ください。',
  },
} as const;
