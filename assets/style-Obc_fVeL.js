var e=`    :root {
      --left-panel-width: 620px;
      --preview-anchor-offset: 76px;
      --app-shell-header-height: 52px;

      /* Foundations */
      --color-surface-page: #152027;
      --color-surface-panel-muted: #e7eef1;
      --color-surface-preview-hero: #f3f4f0;
      --color-surface-preview-card: #f3f7f8;
      --color-surface-preview-label: #e4eaed;
      --color-surface-preview-image-media: #e9eff0;
      --color-surface-preview-item-panel: #edf4f6;
      --color-surface-preview-list: #f1f6f8;
      --color-surface-preview-muted: #edf3f5;
      --color-surface-preview-opposed: #f8faf8;
      --color-surface-preview-info-label: var(--color-surface-editor-label-level-1);
      --color-surface-preview-result-label: var(--color-surface-editor-label-level-2);
      --color-surface-preview-quote: #f2f4f0;
      --color-surface-scenechange: #edf2f1;
      --color-surface-base: #f7fafb;
      --color-surface-editor: #f7fafb;
      --color-surface-scrollbar-track: var(--color-surface-editor);
      --color-surface-resize-handle: #f7f9f6;
      --color-surface-control: #ffffff;
      --color-surface-control-hover: #f0f4f6;
      --color-surface-control-selected: #e4eaed;
      --color-surface-danger-control: #fffafb;
      --color-surface-dropzone-active: #effcf9;
      --color-surface-command: #354858;
      --color-surface-command-end: var(--color-surface-command);
      --color-surface-navigation-hover: var(--color-surface-command);
      --color-surface-brand-action: #3d5c78;
      --color-surface-brand-action-hover: #385361;
      --color-surface-brand-selection: #385361;
      --color-surface-opposed-success: #285d58;
      --color-surface-opposed-failure: #714b56;
      --color-text-opposed-result: #087e85;
      --color-surface-ho-state-open: #087e96;
      --color-surface-ho-state-secret: #c84e70;
      --color-text-ho-stamp-open: #087e96;
      --color-text-ho-stamp-secret: #c84e70;
      --color-surface-brand-soft: #cfe3ec;
      --color-surface-brand-soft-alt: #eef4f7;
      --color-surface-warning-soft: #f7e4c7;
      --color-surface-warning-strong: #ffe8a8;
      --color-surface-alert-danger: #e8c9cf;
      --color-surface-alert-info: #c5d8e3;
      --color-surface-alert-success: #dbe8c9;
      --color-surface-rose-soft: #f0d0db;
      --color-surface-purple-soft: #ccc5d4;
      --color-surface-editor-label-level-1: #e1ebee;
      --color-surface-editor-label-level-2: #f3f7f8;
      --color-surface-editor-label-level-3: #f8fafb;
      --color-surface-editor-label-level-4: #fbfcfc;
      --color-surface-editor-label-section: #cedbe1;
      --color-border-editor-label-level-1: #b5c8ce;
      --color-border-editor-label-level-2: #d8e3e6;
      --color-border-editor-label-level-3: #e6edef;
      --color-border-editor-label-level-4: #eef2f3;
      --color-surface-accordion-depth-4: #c7d5db;

      /* Typography */
      --color-text-primary: #2d3c49;
      --color-text-muted: #687786;
      --color-text-secondary: var(--color-text-muted);
      --color-text-subtle: #668196;
      --color-text-placeholder: #7b8994;
      --color-text-warm-muted: #74818b;
      --color-text-brand: #515e6a;
      --color-text-brand-strong-alt: #3d5c78;
      --color-text-brand-muted: #385361;
      --color-text-scenechange: #40504f;
      --color-text-preview-label: #454d48;
      --color-text-on-command-surface: #f7f9f4;
      --color-text-on-brand-surface: #f7fafb;
      --color-text-on-accent-surface: #263744;
      --color-text-section-number: var(--color-text-on-brand-surface);
      --color-text-interactive: #263744;
      --color-text-editor: #28312e;
      --color-text-editor-muted: #65716b;
      --color-text-control-selected: #263744;
      --color-text-on-solid: #ffffff;
      --color-text-preview-handout-copy: #d8e5e9;
      --color-text-placeholder-editor: #afb5ae;
      --color-text-success: #486149;
      --color-text-warning: #9a6436;
      --color-text-danger: #b24040;
      --color-text-danger-alt: #9b2f3b;
      --color-text-skill-result-success: var(--color-secret-ho-tab-green);
      --color-text-skill-result-failure: var(--color-secret-ho-tab-pink);
      --color-text-skill-result-critical: var(--color-secret-ho-tab-amber);
      --color-text-skill-result-fumble: var(--color-secret-ho-tab-purple);
      --color-text-caution-strong: #9c6e22;
      --color-text-pink: #975c73;
      --color-text-purple: #6e4d87;

      /* Borders and accents */
      --color-border-default: #526679;
      --color-border-preview-card: #263744;
      --color-border-preview-card-strong: #354858;
      --color-border-info: #c5d8e3;
      --color-border-success: #dbe8c9;
      --color-border-danger-soft: #e8c9cf;
      --color-border-blue-muted: #7f9bb2;
      --color-border-green-muted: #7ea287;
      --color-border-amber-muted: #c8a468;
      --color-border-pink-muted: #b7869f;
      --color-border-empty: #d6d6d6;
      --color-border-shell: #9cadb7;
      --color-border-control: #9cadb7;
      --color-border-scenechange: #84959a;
      --color-border-control-muted: #adc0c9;
      --color-border-danger-control: #d9afb4;
      --color-accent-interactive: #39c5bb;
      --color-scrollbar-thumb: var(--color-accent-interactive);
      --color-scrollbar-thumb-hover: #63d9d0;
      --color-accent-interactive-soft: rgb(57 197 187 / 0.16);
      --color-accent-editor-label-level-1: #6d929e;
      --color-accent-editor-label-level-2: #a5bdc5;
      --color-accent-editor-label-level-3: #c4d3d7;
      --color-accent-editor-label-level-4: #dce5e7;
      --color-accent-editor-label-section: #476674;
      --color-focus-ring: #d68b48;
      --color-command-text: #f8faf5;
      --color-command-border: rgb(255 255 255 / 0.42);
      --color-command-danger-text: #ffe8ec;
      --color-command-danger-border: rgb(255 190 200 / 0.54);
      --color-command-danger-surface: rgb(157 61 78 / 0.28);
      --color-command-divider: rgb(255 255 255 / 0.24);
      --color-overlay-command-line-strong: rgb(255 255 255 / 0.32);
      --color-overlay-command-line: rgb(255 255 255 / 0.3);
      --color-overlay-command-text-muted: rgb(255 255 255 / 0.72);
      --color-overlay-command-surface: rgb(255 255 255 / 0.08);
      --color-overlay-command-surface-subtle: rgb(255 255 255 / 0.06);
      --color-overlay-command-control: rgb(255 255 255 / 0.32);
      --color-overlay-command-control-hover: rgb(255 255 255 / 0.42);
      --color-overlay-light-inset: rgb(255 255 255 / 0.42);
      --color-overlay-light-inset-strong: rgb(255 255 255 / 0.48);
      --color-overlay-danger-control-hover: rgb(255 255 255 / 0.78);
      --color-overlay-stamp-surface: rgb(31 45 50 / 0.2);
      --color-overlay-stamp-shadow: rgb(0 0 0 / 0.34);
      --color-grid-editor: rgb(120 147 162 / 0.08);
      --color-grid-active: rgb(57 197 187 / 0.1);
      --color-grid-preview: rgb(57 197 187 / 0.08);
      --color-shadow-menu: rgb(30 45 55 / 0.12);
      --shadow-resize-handle: 0 2px 5px rgb(38 55 68 / 0.12);
      --shadow-resize-handle-active: 0 0 0 3px var(--color-accent-interactive-soft), 0 3px 7px rgb(38 55 68 / 0.15);

      /* Editor typography scale */
      --font-size-editor-label: 0.69rem;
      --font-size-editor-child-heading: 0.88rem;
      --font-size-editor-section-heading: 0.88rem;
      --font-size-preview-display: 1.28rem;
      --font-size-preview-heading: 1rem;
      --font-size-preview-body: 0.85rem;
      --font-size-preview-label: 0.75rem;
      --font-size-micro: 0.57rem;
      --space-preview-item: 8px;
      --space-preview-label-content: 14px;
      --space-preview-section-inset: 14px;
      --space-preview-paragraph-break: 8px;
      --padding-preview-content: 12px 14px;

      /* Border tokens */
      --border-color-default: var(--color-border-default);
      --border-color-strong: var(--color-border-default);
      --border-color-empty: var(--color-border-empty);
      --border-color-brand: var(--color-text-brand);
      --border-color-brand-muted: var(--color-text-brand-muted);
      --border-color-transparent: transparent;

      --border-width-thin: 1px;
      --border-width-base: 2px;
      --border-width-strong: 3px;
      --border-width-heavy: 4px;
      --border-width-arrow: 6px;

      --radius-2xs: 4px;
      --radius-lg: 12px;
      --radius-2xl: 16px;
      --radius-3xl: 18px;
      --radius-pill: 999px;
      --radius-round: 50%;

      /* Decorative fills */
      --color-danger-active: #5f1717;
      --color-danger-command-hover-border: #e98193;
      --color-danger-command-hover-surface: #b94059;

      /* Content identity colors */
      --color-secret-ho-tab-blue: #5ec6df;
      --color-secret-ho-tab-pink: #f39ab9;
      --color-secret-ho-tab-green: #65d6aa;
      --color-secret-ho-tab-amber: #f0cb4d;
      --color-secret-ho-tab-purple: #b29ae8;
      --color-secret-ho-tab-text: #263744;
      --color-quote-cream-border: #6b8ca4;
      --color-quote-cream-surface: #dcebf2;
      --color-quote-cream-text: #3d5c78;
      --color-quote-rose-border: #a87583;
      --color-quote-rose-surface: #f4dfe4;
      --color-quote-rose-text: #875765;
      --color-quote-blue-border: #6f9794;
      --color-quote-blue-surface: #dceeea;
      --color-quote-blue-text: #466f6b;
      --color-quote-green-border: #ad9160;
      --color-quote-green-surface: #f4ead5;
      --color-quote-green-text: #826b42;
      --color-quote-gray-border: #85818f;
      --color-quote-gray-surface: #e5e2ea;
      --color-quote-gray-text: #615d6a;

      /* Overlay / alpha */
      --color-overlay-ink-soft: rgba(39, 45, 49, 0.301);
      --color-surface-tooltip: #61676c;
      --color-text-tooltip: #f7f9f4;

      /* Shadows */
      --shadow-outline-soft: 0 0 0 1px var(--color-overlay-ink-soft);
      --shadow-floating-md: 0 6px 16px var(--color-overlay-ink-soft);
      --shadow-tooltip: 0 6px 16px var(--color-overlay-ink-soft);
      --shadow-preview-hero: 5px 5px 0 rgb(45 52 48 / 0.05);

      /* Drag handles */
      --drag-handle-border-color: var(--color-text-on-command-surface);
      --drag-handle-background: transparent;
      --drag-handle-color: var(--color-text-on-command-surface);
      --drag-handle-section-border-color: var(--color-text-primary);
      --drag-handle-section-background: transparent;
      --drag-handle-section-color: var(--color-text-primary);

      /* Section add-child bar spacing */
      --add-child-row-margin-top: 15px;
      --add-child-row-margin-inline: -14px;
      --add-child-row-margin-bottom: -14px;
      --add-child-row-gap: 8px;
      --add-child-row-padding-y: 10px;
      --add-child-row-padding-x: 12px;
      --add-child-row-empty-children-margin-top: 3px;

    }

    /* Dark theme: layout and component rules remain shared with the light theme. */
    html[data-theme="dark"] {
      --color-surface-page: #11191e;
      --color-surface-panel-muted: #172329;
      --color-surface-preview-hero: #1a272c;
      --color-surface-preview-card: #1c292f;
      --color-surface-preview-label: #263a42;
      --color-surface-preview-image-media: #1c3035;
      --color-surface-preview-item-panel: #1f2d2e;
      --color-surface-preview-list: #1f2b2b;
      --color-surface-preview-muted: #202a2a;
      --color-surface-preview-opposed: #17252a;
      --color-surface-preview-quote: #466a79;
      --color-surface-scenechange: #1d2d2f;
      --color-surface-base: #182429;
      --color-surface-editor: #182429;
      --color-surface-resize-handle: #182429;
      --color-surface-control: #223138;
      --color-surface-control-hover: #2b3c44;
      --color-surface-control-selected: #314750;
      --color-surface-danger-control: #2c2228;
      --color-surface-dropzone-active: #173b38;
      --color-surface-command: #466a79;
      --color-surface-command-end: #466a79;
      --color-surface-navigation-hover: #29414b;
      --color-surface-brand-action: #2f6674;
      --color-surface-brand-action-hover: #295866;
      --color-surface-brand-selection: #2b5f6b;
      --color-surface-opposed-success: #214f49;
      --color-surface-opposed-failure: #633d4a;
      --color-text-opposed-result: #8ce6de;
      --color-surface-ho-state-open: #0b6f84;
      --color-surface-ho-state-secret: #a04568;
      --color-text-ho-stamp-open: #64c5d4;
      --color-text-ho-stamp-secret: #f39ab9;
      --color-surface-brand-soft: #24414a;
      --color-surface-brand-soft-alt: #20343d;
      --color-surface-warning-soft: #3d3220;
      --color-surface-warning-strong: #59461f;
      --color-surface-alert-danger: #4b3037;
      --color-surface-alert-info: #2d444d;
      --color-surface-alert-success: #304734;
      --color-surface-rose-soft: #3a2832;
      --color-surface-purple-soft: #302d3b;
      --color-surface-editor-label-level-1: #2c414a;
      --color-surface-editor-label-level-2: #263940;
      --color-surface-editor-label-level-3: #223238;
      --color-surface-editor-label-level-4: #1d2a30;
      --color-surface-editor-label-section: #304650;
      --color-surface-accordion-depth-4: #34505a;
      --color-border-editor-label-level-1: #52727f;
      --color-border-editor-label-level-2: #405b66;
      --color-border-editor-label-level-3: #334a53;
      --color-border-editor-label-level-4: #2b3c44;

      --color-text-primary: #e4eff2;
      --color-text-muted: #a6b8c1;
      --color-text-subtle: #96adba;
      --color-text-placeholder: #78919e;
      --color-text-warm-muted: #a5afb4;
      --color-text-brand: #b7c8d1;
      --color-text-brand-strong-alt: #a9cad8;
      --color-text-brand-muted: #8fb7c5;
      --color-text-scenechange: #c4d5d1;
      --color-text-preview-label: #d5e0dc;
      --color-text-on-command-surface: #e8f1ed;
      --color-text-on-brand-surface: #e8f1ed;
      --color-text-on-accent-surface: #101a20;
      --color-text-section-number: var(--color-text-on-accent-surface);
      --color-text-interactive: #d5e4e8;
      --color-text-editor: #e2eee9;
      --color-text-editor-muted: #b1c1bb;
      --color-text-control-selected: #edf5f7;
      --color-text-on-solid: #ffffff;
      --color-text-preview-handout-copy: #c6dbe1;
      --color-text-placeholder-editor: #80928b;
      --color-text-success: #9ecaa1;
      --color-text-warning: #e0b578;
      --color-text-danger: #f09a9f;
      --color-text-danger-alt: #f4aebb;
      --color-text-caution-strong: #e4bd73;
      --color-text-pink: #e7a9be;
      --color-text-purple: #c8a9e4;

      --color-border-default: #6e8794;
      --color-border-preview-card: #6f909c;
      --color-border-preview-card-strong: #87a7b2;
      --color-border-info: #476876;
      --color-border-success: #526f4c;
      --color-border-danger-soft: #754d5a;
      --color-border-blue-muted: #6e9aaf;
      --color-border-green-muted: #719e83;
      --color-border-amber-muted: #bf9860;
      --color-border-pink-muted: #bf859e;
      --color-border-empty: #53636b;
      --color-border-shell: #69818b;
      --color-border-control: #5b7580;
      --color-border-scenechange: #6c888a;
      --color-border-control-muted: #49636e;
      --color-border-danger-control: #8d5a69;
      --color-accent-interactive: #39c5bb;
      --color-scrollbar-thumb: var(--color-accent-interactive);
      --color-scrollbar-thumb-hover: #63d9d0;
      --color-accent-interactive-soft: rgb(57 197 187 / 0.24);
      --color-accent-editor-label-level-1: #74a8b6;
      --color-accent-editor-label-level-2: #77a2ad;
      --color-accent-editor-label-level-3: #6b8d96;
      --color-accent-editor-label-level-4: #5d7880;
      --color-accent-editor-label-section: #8dc2d0;
      --color-focus-ring: #f0b35e;
      --color-command-text: #e9f2ee;
      --color-command-border: rgb(220 240 240 / 0.42);
      --color-command-danger-text: #ffd5dc;
      --color-command-danger-border: rgb(255 170 186 / 0.56);
      --color-command-danger-surface: rgb(176 68 91 / 0.38);
      --color-command-divider: rgb(220 240 240 / 0.24);
      --color-overlay-command-line-strong: rgb(220 240 240 / 0.26);
      --color-overlay-command-line: rgb(220 240 240 / 0.22);
      --color-overlay-command-text-muted: rgb(230 242 240 / 0.72);
      --color-overlay-command-surface: rgb(220 240 240 / 0.09);
      --color-overlay-command-surface-subtle: rgb(220 240 240 / 0.07);
      --color-overlay-command-control: rgb(220 240 240 / 0.22);
      --color-overlay-command-control-hover: rgb(220 240 240 / 0.34);
      --color-overlay-light-inset: rgb(235 250 248 / 0.18);
      --color-overlay-light-inset-strong: rgb(235 250 248 / 0.24);
      --color-overlay-danger-control-hover: rgb(255 230 235 / 0.72);
      --color-overlay-stamp-surface: rgb(5 12 15 / 0.42);
      --color-overlay-stamp-shadow: rgb(0 0 0 / 0.48);
      --color-grid-editor: rgb(135 176 190 / 0.11);
      --color-grid-active: rgb(57 197 187 / 0.18);
      --color-grid-preview: rgb(57 197 187 / 0.14);
      --color-shadow-menu: rgb(0 0 0 / 0.34);
      --color-danger-active: #701f2f;
      --color-danger-command-hover-border: #f19aaa;
      --color-danger-command-hover-surface: #a83e59;

      --color-secret-ho-tab-blue: #5ec6df;
      --color-secret-ho-tab-pink: #f39ab9;
      --color-secret-ho-tab-green: #65d6aa;
      --color-secret-ho-tab-amber: #f0cb4d;
      --color-secret-ho-tab-purple: #b29ae8;
      --color-secret-ho-tab-text: #17252a;
      --color-quote-cream-border: #6ca7b8;
      --color-quote-cream-surface: #1d3740;
      --color-quote-cream-text: #c8e4eb;
      --color-quote-rose-border: #bd7e92;
      --color-quote-rose-surface: #3a2630;
      --color-quote-rose-text: #f0cbd4;
      --color-quote-blue-border: #71aaa3;
      --color-quote-blue-surface: #1d3735;
      --color-quote-blue-text: #c5e4dc;
      --color-quote-green-border: #c4a36c;
      --color-quote-green-surface: #3d3220;
      --color-quote-green-text: #f3ddb4;
      --color-quote-gray-border: #a4a0b0;
      --color-quote-gray-surface: #302e38;
      --color-quote-gray-text: #dcd9e5;

      --color-overlay-ink-soft: rgb(0 0 0 / 0.34);
      --color-surface-tooltip: #3a5863;
      --color-text-tooltip: #e8f1ed;
      --shadow-resize-handle: 0 2px 5px rgb(0 0 0 / 0.36);
      --shadow-resize-handle-active: 0 0 0 3px var(--color-accent-interactive-soft), 0 3px 7px rgb(0 0 0 / 0.42);
      --shadow-preview-hero: 5px 5px 0 rgb(0 0 0 / 0.2);
      --shadow-tooltip: 0 5px 13px rgb(0 0 0 / 0.2);
    }

    * {
      box-sizing: border-box;
    }

    html {
      scroll-behavior: smooth;
    }

    [hidden] {
      display: none !important;
    }

    .visually-hidden {
      position: absolute;
      width: 1px;
      height: 1px;
      padding: 0;
      margin: -1px;
      overflow: hidden;
      clip: rect(0, 0, 0, 0);
      white-space: nowrap;
      border: 0;
    }

    .app-status {
      position: fixed;
      top: 18px;
      left: 50%;
      z-index: 120;
      max-width: min(28rem, calc(100vw - 36px));
      padding: 9px 12px;
      border: var(--border-width-thin) solid var(--color-border-control);
      border-radius: 0;
      background: var(--color-surface-control);
      color: var(--color-text-primary);
      font-size: var(--font-size-editor-label);
      font-weight: 700;
      line-height: 1.45;
      box-shadow: var(--shadow-tooltip);
      opacity: 0;
      pointer-events: none;
      transform: translate(-50%, -8px);
      transition: opacity 160ms ease, transform 160ms ease;
    }

    .app-status.is-visible {
      opacity: 1;
      transform: translate(-50%, 0);
    }

    .app-status[data-tone="success"] {
      border-color: var(--color-accent-interactive);
      box-shadow: inset 3px 0 0 var(--color-accent-interactive), var(--shadow-tooltip);
    }

    .app-status[data-tone="error"] {
      border-color: var(--color-text-danger-alt);
      box-shadow: inset 3px 0 0 var(--color-text-danger-alt), var(--shadow-tooltip);
    }

    body {
      margin: 0;
      min-height: 100vh;
      background:
        radial-gradient(circle at 85% 15%, rgb(57 197 187 / 0.16), transparent 22rem),
        radial-gradient(circle at 8% 78%, rgb(217 198 89 / 0.12), transparent 22rem),
        var(--color-surface-page);
      color: var(--color-text-primary);
      font-family: "Noto Sans JP", "Hiragino Sans", "Yu Gothic UI", sans-serif;
    }

    ::selection {
      background: var(--color-surface-brand-soft);
      color: var(--color-text-brand);
    }

    /* App Shell / Split Layout */
    .app-shell-header {
      height: var(--app-shell-header-height);
      color: var(--color-text-primary);
      background: var(--color-surface-base);
    }

    .app-shell-mainbar {
      display: flex;
      align-items: center;
      gap: 24px;
      min-height: 52px;
      padding: 9px 18px;
      border-bottom: 1px solid var(--color-border-control);
      background: var(--color-surface-base);
    }

    .app-shell-brand {
      color: var(--color-text-primary);
      font-size: 0.94rem;
      font-weight: 800;
      letter-spacing: 0.12em;
      text-decoration: none;
    }

    .app-shell-location {
      flex: 0 0 auto;
      padding-left: 12px;
      border-left: 1px solid var(--color-border-control);
      color: var(--color-text-editor-muted);
      font-size: 0.69rem;
      font-weight: 800;
      letter-spacing: 0.06em;
      white-space: nowrap;
    }

    .app-shell-context {
      display: flex;
      align-items: baseline;
      gap: 10px;
      min-width: 0;
      color: var(--color-text-editor-muted);
    }

    .app-shell-context-kicker {
      color: var(--color-accent-interactive);
      font-family: "IBM Plex Mono", monospace;
      font-size: 0.62rem;
      font-weight: 600;
      letter-spacing: 0.12em;
    }

    .app-shell-context strong {
      overflow: hidden;
      font-size: 0.75rem;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .app-shell-save-status {
      color: var(--color-text-editor-muted);
      font-family: "IBM Plex Mono", monospace;
      font-size: 0.56rem;
      font-weight: 600;
      letter-spacing: 0.06em;
      padding-left: 10px;
      position: relative;
      top: -1px;
      white-space: nowrap;
    }

    .app-shell-save-status::before {
      background: currentColor;
      border-radius: 50%;
      content: "";
      height: 5px;
      left: 0;
      position: absolute;
      top: 50%;
      transform: translateY(-50%);
      width: 5px;
    }

    .app-shell-save-status[data-state="dirty"] {
      color: var(--color-text-warning);
    }

    .app-shell-save-status[data-state="saved"],
    .app-shell-save-status[data-state="loaded"] {
      color: var(--color-text-success);
    }

    .app-shell-actions {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-left: auto;
      white-space: nowrap;
    }

    .app-shell-document-actions {
      display: flex;
      align-items: center;
      gap: 6px;
      padding-right: 8px;
      border-right: 1px solid var(--color-border-control);
    }

    .app-shell-document-actions .toolbar-icon-button,
    .app-shell-theme-button {
      width: 34px;
      min-width: 34px;
      height: 34px;
      padding: 0;
      color: var(--color-text-editor-muted);
      border: 1px solid var(--color-border-control);
      border-radius: 0;
      background: var(--color-surface-control);
    }

    .app-shell-document-actions .toolbar-icon-button:is(:hover, :focus-visible),
    .app-shell-theme-button:is(:hover, :focus-visible) {
      color: var(--color-text-on-accent-surface);
      border-color: var(--color-accent-interactive);
      background: var(--color-accent-interactive);
    }

    .app-shell-link {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 34px;
      padding: 7px 12px;
      color: var(--color-text-primary);
      border: 1px solid var(--color-border-control);
      border-radius: 0;
      background: var(--color-surface-control);
      font: inherit;
      font-size: 0.69rem;
      font-weight: 800;
      letter-spacing: 0.06em;
      text-decoration: none;
    }

    .app-shell-link:not(:disabled):is(:hover, :focus-visible) {
      border-color: var(--color-accent-interactive);
      background: var(--color-surface-control-hover);
    }

    .app-shell-link:disabled {
      cursor: not-allowed;
      opacity: 0.48;
    }

    .editor-member-menu {
      position: fixed;
      inset: 50% auto auto 50%;
      width: min(560px, calc(100vw - 36px));
      max-height: calc(100dvh - 36px);
      margin: 0;
      padding: 0;
      overflow: auto;
      transform: translate(-50%, -50%);
      color: var(--color-text-primary);
      border: 1px solid var(--color-border-control);
      border-radius: 0;
      background: var(--color-surface-base);
      box-shadow: var(--shadow-floating-md);
    }

    .editor-member-menu::backdrop {
      background: rgb(15 27 31 / 0.18);
    }

    .editor-member-menu-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      min-height: 64px;
      padding: 12px 14px;
      border-bottom: 1px solid var(--color-border-control);
      background: var(--color-surface-panel-muted);
    }

    .editor-member-menu-head span {
      display: block;
      margin-bottom: 4px;
      color: var(--color-accent-interactive);
      font-family: "IBM Plex Mono", monospace;
      font-size: 0.62rem;
      font-weight: 600;
      letter-spacing: 0.1em;
    }

    .editor-member-menu-head strong {
      font-size: 0.88rem;
    }

    .editor-member-menu-close {
      display: inline-flex;
      width: 30px;
      height: 30px;
      align-items: center;
      justify-content: center;
      place-items: center;
      padding: 0;
      color: var(--color-text-editor-muted);
      border: 1px solid var(--color-border-control);
      border-radius: 0;
      background: var(--color-surface-control);
    }

    .editor-member-menu-close > span {
      font-size: 1.3rem;
      font-weight: 400;
      line-height: 1;
      transform: translate(1px, 2px);
    }

    .editor-member-menu-close:is(:hover, :focus-visible) {
      color: var(--color-text-on-solid);
      border-color: var(--color-accent-interactive);
      background: var(--color-accent-interactive);
    }

    .editor-member-menu-close:is(:hover, :focus-visible) > span {
      color: var(--color-text-on-solid);
    }

    .editor-member-menu-body {
      display: grid;
    }

    .editor-member-menu-section {
      padding: 16px;
      border-bottom: 1px solid var(--color-border-control);
    }

    .editor-member-menu-section > span {
      display: block;
      margin-bottom: 5px;
      color: var(--color-accent-interactive);
      font-family: "IBM Plex Mono", monospace;
      font-size: 0.62rem;
      font-weight: 600;
      letter-spacing: 0.1em;
    }

    .editor-member-menu-section h2 {
      margin: 0 0 12px;
      font-size: 0.88rem;
    }

    .editor-member-menu-form {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 8px;
    }

    .editor-member-menu-form input {
      min-width: 0;
      min-height: 36px;
      padding: 7px 9px;
      color: var(--color-text-primary);
      border: 1px solid var(--color-border-control);
      border-radius: 0;
      outline: 0;
      background: var(--color-surface-control);
      font: inherit;
      font-size: 0.78rem;
    }

    .editor-member-menu-form input:focus-visible {
      border-color: var(--color-accent-interactive);
      box-shadow: 0 0 0 2px var(--color-surface-brand-soft);
    }

    .editor-member-menu-form button,
    .editor-member-menu-logout {
      min-height: 36px;
      padding: 7px 10px;
      color: var(--color-text-primary);
      border: 1px solid var(--color-border-control);
      border-radius: 0;
      background: var(--color-surface-control);
      font: inherit;
      font-size: 0.72rem;
      font-weight: 700;
      text-align: left;
      cursor: pointer;
    }

    .editor-member-menu-form button:is(:hover, :focus-visible),
    .editor-member-menu-logout:is(:hover, :focus-visible) {
      color: var(--color-text-on-accent-surface);
      border-color: var(--color-accent-interactive);
      background: var(--color-accent-interactive);
    }

    .editor-member-menu-identity,
    .editor-member-menu-status {
      margin: 10px 0 0;
      color: var(--color-text-editor-muted);
      font-size: 0.69rem;
    }

    .editor-member-menu-status[data-state="error"] { color: var(--color-text-danger); }
    .editor-member-menu-status[data-state="success"] { color: var(--color-accent-interactive); }

    .editor-member-menu-identities {
      display: grid;
      gap: 6px;
    }

    .editor-member-menu-identities > p {
      margin: 0;
      color: var(--color-text-editor-muted);
      font-size: 0.72rem;
    }

    .editor-member-menu .service-identity-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      min-height: 34px;
      padding: 7px 9px;
      border: 1px solid var(--color-border-control);
      background: var(--color-surface-control);
      font-size: 0.72rem;
    }

    .editor-member-menu .service-identity-item--unlinked {
      color: var(--color-text-editor-muted);
    }

    .editor-member-menu-plan {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      gap: 10px;
      align-items: start;
      color: var(--color-text-editor-muted);
      font-size: 0.72rem;
      line-height: 1.6;
    }

    .editor-member-menu-plan strong {
      color: var(--color-accent-interactive);
      font-family: "IBM Plex Mono", monospace;
      font-size: 0.68rem;
      letter-spacing: 0.08em;
    }

    .editor-member-menu-plan p {
      margin: 0;
    }

    .editor-member-menu-section--plan-preview > p {
      margin: 0;
      color: var(--color-text-editor-muted);
      font-size: 0.72rem;
      line-height: 1.6;
    }

    .editor-member-menu-plan-preview {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
      margin-top: 10px;
    }

    .editor-member-menu-plan-preview button {
      min-height: 34px;
      border: 1px solid var(--color-border-control);
      border-radius: 0;
      color: var(--color-text-editor-muted);
      background: var(--color-surface-control);
      font: inherit;
      font-size: 0.72rem;
      font-weight: 700;
      cursor: pointer;
    }

    .editor-member-menu-plan-preview button:is(:hover, :focus-visible),
    .editor-member-menu-plan-preview button.is-active {
      color: var(--color-text-on-accent-surface);
      border-color: var(--color-accent-interactive);
      background: var(--color-accent-interactive);
    }

    .editor-member-menu-plan-preview-status {
      margin-top: 9px !important;
    }

    .editor-member-menu-section--danger > span,
    .editor-member-menu-section--danger h2 {
      color: var(--color-text-danger);
    }

    .editor-member-menu-section--danger > p {
      margin: 0 0 10px;
      color: var(--color-text-editor-muted);
      font-size: 0.72rem;
      line-height: 1.6;
    }

    .editor-member-menu-delete {
      min-height: 36px;
      padding: 7px 10px;
      color: var(--color-text-danger);
      border: 1px solid var(--color-text-danger);
      border-radius: 0;
      background: transparent;
      font: inherit;
      font-size: 0.72rem;
      font-weight: 700;
      opacity: 0.58;
    }

    .editor-member-menu-note {
      margin-top: 10px !important;
      margin-bottom: 0 !important;
    }

    .editor-member-menu-logout {
      color: var(--color-text-editor-muted);
    }

    .editor-member-menu-logout:disabled {
      cursor: wait;
      opacity: 0.55;
    }

    .app {
      display: grid;
      grid-template-columns: var(--left-panel-width) 20px minmax(0, 1fr);
      height: calc(100dvh - var(--app-shell-header-height));
      min-height: 0;
      gap: 0;
      /* padding: 14px; */
    }

    /* Keep the editor workspace aligned with the service-page outer frame. */
    @media (min-width: 801px) {
      body.accordion-editor-ui {
        padding: 14px;
      }

      body.accordion-editor-ui .app {
        height: calc(100dvh - var(--app-shell-header-height) - 28px);
      }
    }

    .resize-handle {
      position: sticky;
      top: 0;
      align-self: start;
      z-index: 2;
      width: 100%;
      height: 100%;
      cursor: col-resize;
      border: 0;
      background: var(--color-surface-resize-handle);
      user-select: none;
      touch-action: none;
    }

    .resize-handle::before {
      content: "";
      position: absolute;
      top: 50%;
      left: 50%;
      width: 1px;
      height: 100px;
      border-radius: var(--radius-pill);
      background: var(--color-border-shell);
      opacity: 0.9;
      transform: translate(-50%, -50%);
      transition: opacity 160ms ease;
    }

    .resize-handle::after {
      content: "";
      position: absolute;
      top: 50%;
      left: 50%;
      box-sizing: border-box;
      width: 12px;
      height: 80px;
      border: 1px solid var(--color-border-shell);
      border-radius: 7px;
      background: var(--color-surface-resize-handle);
      box-shadow: var(--shadow-resize-handle);
      transform: translate(-50%, -50%);
      transition: transform 160ms ease;
    }

    .resize-handle:hover::before,
    body.is-resizing .resize-handle::before {
      background: var(--color-accent-interactive);
      opacity: 1;
    }

    .resize-handle:hover::after,
    body.is-resizing .resize-handle::after {
      border-color: var(--color-accent-interactive);
      box-shadow: var(--shadow-resize-handle-active);
      transform: translate(-50%, -50%) scale(1.04);
    }

    .panel {
      overflow: visible;
      border: 0;
      border-radius: 0;
      background: var(--color-surface-editor);
      box-shadow: none;
      backdrop-filter: none;
    }

    .left {
      position: sticky;
      top: 0;
      align-self: start;
      height: 100%;
      min-height: 0;
      overflow: hidden;
      background: var(--color-surface-editor);
    }

    .editor-scroll-frame {
      height: 100%;
      min-height: 0;
      overflow-x: hidden;
      overflow-y: auto;
      scroll-behavior: smooth;
      overscroll-behavior: contain;
      scrollbar-gutter: stable;
      scrollbar-width: thin;
      background: var(--color-surface-editor);
      scrollbar-color: var(--color-scrollbar-thumb) var(--color-surface-scrollbar-track);
    }

    .editor-scroll-frame::-webkit-scrollbar {
      width: 12px;
    }

    .editor-scroll-frame::-webkit-scrollbar-track {
      background: var(--color-surface-scrollbar-track);
      border: 0;
      border-radius: 0;
    }

    .editor-scroll-frame::-webkit-scrollbar-thumb {
      background: var(--color-scrollbar-thumb);
      border: 3px solid var(--color-surface-scrollbar-track);
      border-radius: 0;
    }

    .editor-scroll-frame::-webkit-scrollbar-thumb:hover {
      background: var(--color-scrollbar-thumb-hover);
    }

    .right {
      padding: 0;
      position: sticky;
      top: 0;
      align-self: start;
      height: 100%;
      min-height: 0;
      overflow: hidden;
    }

    .preview-scroll-frame {
      height: 100%;
      min-height: 0;
      overflow-x: auto;
      overflow-y: auto;
      overscroll-behavior: contain;
      scrollbar-gutter: stable;
      scrollbar-width: thin;
      scrollbar-color: var(--color-scrollbar-thumb) var(--color-surface-scrollbar-track);
    }

    .workspace-heading-band {
      position: relative;
      margin: 0;
      padding: 8px 18px 8px 19px;
      color: var(--color-text-on-command-surface);
      background: linear-gradient(90deg, var(--color-surface-command) 0%, var(--color-surface-command) 72%, var(--color-surface-command-end) 100%);
    }

    /* .workspace-heading-band::before {
      position: absolute;
      top: 0;
      bottom: 0;
      left: 0;
      width: 4px;
      background: var(--color-accent-interactive);
      content: "";
    } */

    .preview-fixed-head {
      position: sticky;
      top: 0;
      z-index: 2;
      min-width: 708px;
    }

    .preview-fixed-head > .workspace-heading-content {
      margin-right: calc(148px + 18px);
    }

    .workspace-heading-content {
      display: flex;
      align-items: baseline;
      gap: 10px;
      min-width: 0;
    }

    .workspace-kicker {
      flex: 0 0 auto;
      margin: 0;
      color: var(--color-accent-interactive);
      font-family: "IBM Plex Mono", monospace;
      font-size: 0.68rem;
      font-weight: 600;
      letter-spacing: 0.12em;
    }

    .workspace-heading-copy {
      overflow: hidden;
      margin: 0;
      color: var(--color-overlay-command-text-muted);
      font-size: 0.68rem;
      font-weight: 500;
      letter-spacing: 0.04em;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .preview-outline-panel {
      position: absolute;
      top: 2px;
      right: 16px;
      width: 148px;
      display: grid;
      gap: 8px;
      align-content: start;
      justify-items: stretch;
      max-height: calc(100vh - 96px);
    }

    .preview-scroll-viewport {
      min-width: 708px;
      padding: 14px 14px calc(18px + var(--preview-anchor-offset)) 0;
    }

    .preview-scroll-frame::-webkit-scrollbar {
      width: 12px;
      height: 12px;
    }

    .preview-scroll-frame::-webkit-scrollbar-track {
      background: var(--color-surface-scrollbar-track);
      border: 0;
      border-radius: 0;
    }

    .preview-scroll-frame::-webkit-scrollbar-thumb {
      background: var(--color-scrollbar-thumb);
      border: 3px solid var(--color-surface-scrollbar-track);
      border-radius: 0;
    }

    .preview-scroll-frame::-webkit-scrollbar-thumb:hover {
      background: var(--color-scrollbar-thumb-hover);
    }

    /* プレビュー本文と右側アウトラインの2カラム構成 */
    .preview-shell {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 148px;
      gap: 18px;
      align-items: start;
      transition: grid-template-columns 200ms ease;
    }

    .right.outline-collapsed .preview-shell {
      grid-template-columns: minmax(0, 1fr) 0;
      gap: 0;
    }

    .right.outline-collapsed .preview-fixed-head > .workspace-heading-content {
      margin-right: calc(42px + 12px);
    }

    .preview-outline-spacer {
      min-width: 0;
    }

    #scenario-toc,
    [id^="child-"],
    [id^="section-"],
    [id^="subheading-"],
    [id^="subheading2-"],
    [id^="explore-index-"],
    [id^="explore-"],
    body.accordion-editor-ui [id^="ending-"] {
      scroll-margin-top: var(--preview-anchor-offset);
    }

    .button-role-outline-toggle {
      display: inline-flex;
      flex-direction: row-reverse;
      align-items: center;
      justify-content: flex-start;
      gap: 0.45rem;
      width: 148px;
      min-width: 148px;
      height: 2rem;
      min-height: 2rem;
      padding: 0 0.85rem 0 0.42rem;
      border: var(--border-width-thin) solid var(--color-overlay-light-inset-strong);
      border-radius: 0;
      background: var(--color-overlay-command-surface);
      color: var(--color-text-on-command-surface);
      font-size: 0.82rem;
      box-shadow: inset 3px 0 0 var(--color-accent-interactive);
      transform: translate(0, 0);
      overflow: visible;
      white-space: nowrap;
      will-change: width, box-shadow, padding, transform;
      transition:
        width 520ms cubic-bezier(0.2, 0.9, 0.25, 1),
        background-color 140ms ease,
        border-color 140ms ease,
        color 140ms ease,
        box-shadow 120ms ease,
        padding 520ms cubic-bezier(0.2, 0.9, 0.25, 1),
        transform 120ms ease;
      justify-self: end;
    }

    .button-role-outline-toggle .preview-outline-toggle-label {
      max-width: 7rem;
      opacity: 1;
      overflow: hidden;
      transform: translateX(0);
      will-change: max-width, opacity, transform;
      transition:
        max-width 520ms cubic-bezier(0.2, 0.9, 0.25, 1),
        opacity 280ms ease,
        transform 520ms cubic-bezier(0.2, 0.9, 0.25, 1);
    }

    .right.outline-collapsed .button-role-outline-toggle {
      width: 42px;
      min-width: 42px;
      padding: 0;
      gap: 0;
      justify-content: center;
      box-shadow: inset 3px 0 0 var(--color-accent-interactive);
    }

    .right.outline-collapsed .button-role-outline-toggle .preview-outline-toggle-label {
      max-width: 0;
      opacity: 0;
      transform: translateX(12px) scale(0.92);
    }

    .button-role-outline-toggle:hover .preview-outline-toggle-label,
    .button-role-outline-toggle:focus-visible .preview-outline-toggle-label {
      max-width: 7rem;
      opacity: 1;
      transform: translateX(0);
    }

    .button-role-outline-toggle:hover,
    .button-role-outline-toggle:focus-visible {
      color: var(--color-text-on-accent-surface);
      border-color: var(--color-accent-interactive);
      background: var(--color-accent-interactive);
      box-shadow: inset 3px 0 0 var(--color-surface-base);
    }

    /* 右カラムの目次アウトライン本体 */
    .preview-outline {
      width: 100%;
      display: grid;
      gap: 0;
      align-content: start;
      max-height: calc(100vh - 160px);
      overflow: auto;
      padding: 0;
      opacity: 1;
      transform: translateX(0);
      transition: opacity 180ms ease, transform 180ms ease;
    }

    .preview-outline:empty {
      display: none;
    }

    .right.outline-collapsed .preview-outline {
      opacity: 0;
      transform: translateX(14px);
      pointer-events: none;
      overflow: hidden;
    }

    .preview-outline-link {
      display: flex;
      align-items: center;
      min-height: 34px;
      padding: 8px 10px 8px 12px;
      border-left: 0;
      color: var(--color-text-interactive);
      background: transparent;
      text-decoration: none;
      font-size: var(--font-size-preview-label);
      line-height: 1.4;
      transition: color 140ms ease, background 140ms ease, box-shadow 140ms ease;
    }

    .preview-outline-link:hover,
    .preview-outline-link:focus-visible,
    .preview-outline-link[aria-current="true"],
    .preview-outline-link.is-active {
      color: var(--color-text-on-command-surface);
      background: var(--color-surface-navigation-hover);
      box-shadow: inset 3px 0 0 var(--color-accent-interactive);
    }

    .preview-outline-link.is-subheading {
      margin-left: 0.75rem;
      font-size: var(--font-size-preview-label);
    }

    .preview-outline-link.is-subheading2 {
      margin-left: 1.45rem;
      font-size: var(--font-size-preview-label);
      opacity: 0.92;
    }

    body.is-resizing {
      cursor: col-resize;
      user-select: none;
    }

    /* Typography / Basic Text */
    h1, h2, h3, h4 {
      margin: 0;
      line-height: 1.3;
    }

    h1 {
      font-size: 1.6rem;
      margin-bottom: 8px;
    }

    h2 {
      font-size: 1.08rem;
      margin-bottom: 12px;
    }

    h3 {
      font-size: 1rem;
      margin-bottom: 8px;
    }

    h4 {
      font-size: 0.95rem;
      margin-bottom: 4px;
    }

    p {
      margin: 0;
      line-height: 1.7;
    }

    /* A double Enter is a compact paragraph break, while one Enter stays a normal line break. */
    .rich-text-paragraph-break {
      display: block;
      height: var(--space-preview-paragraph-break);
      line-height: 0;
    }

    .lead {
      color: var(--color-text-muted);
      font-size: 0.95rem;
    }

    .muted {
      color: var(--color-text-muted);
      font-size: 0.92rem;
    }

    .editor-top-stack{
      display: grid;
      gap: 14px;
      margin-bottom: 14px;
    }

    /* 入力1項目ぶんの基本ラッパー */
    /* ラベル＋入力欄を1セットで扱う基本フォーム行 */
    .field {
      display: grid;
      gap: 6px;
      margin-bottom: 14px;
    }

    .layout-split-row {
      align-items: end;
      margin-bottom: 14px;
    }

    .layout-split-row > .field {
      margin-bottom: 0;
    }

    /* 横並び2カラム入力 */
    /* 横並びで短い入力欄を配置する補助行 */
    .meta-row {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px;
    }

    .field label {
      display: block;
      margin: 0;
      color: var(--color-text-editor-muted);
      font-size: 0.69rem;
      font-weight: 800;
      letter-spacing: 0.09em;
    }

    /* チェックボックス行 */
    /* チェックボックスと説明文を横並びにする行 */
    .checkbox-row {
      display: flex !important;
      align-items: center;
      column-gap: 8px;
      width: fit-content;
      line-height: 1;
      margin-bottom: 0 !important;
      cursor: pointer;
    }

    .checkbox-row input[type="checkbox"] {
      appearance: none;
      position: relative;
      box-sizing: border-box;
      flex: 0 0 18px;
      width: 18px;
      min-width: 18px;
      height: 18px;
      min-height: 18px;
      margin: 0;
      padding: 0;
      border: 1px solid var(--color-border-control);
      border-radius: 0;
      background: var(--color-surface-control);
      cursor: pointer;
      transition: background-color 140ms ease, border-color 140ms ease, transform 140ms ease;
    }

    .checkbox-row input[type="checkbox"]::before {
      content: none;
    }

    .checkbox-row input[type="checkbox"]:checked {
      border-color: var(--color-accent-interactive);
      background: var(--color-accent-interactive);
    }

    .checkbox-row input[type="checkbox"]:checked::after {
      content: "";
      position: absolute;
      top: 2px;
      left: 2px;
      width: 11px;
      height: 6px;
      border-bottom: var(--border-width-strong) solid var(--color-surface-control);
      border-left: var(--border-width-base) solid var(--color-surface-control);
      transform: rotate(-45deg);
    }

    .checkbox-row input[type="checkbox"]:focus-visible {
      outline: 0;
      border-color: var(--color-accent-interactive);
      box-shadow: inset 3px 0 0 var(--color-accent-interactive);
    }

    /* 箇条書き記号の見た目を切り替える選択肢群 */
    .list-style-options {
      display: flex;
      flex-wrap: nowrap;
      gap: .4rem;
      margin-top: .35rem;
      width: fit-content;
      max-width: 100%;
    }

    .list-style-option {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0;
      min-width: 0;
      width: 30px;
      min-width: 30px;
      height: 30px;
      padding: 0;
      border: var(--border-width-base) solid var(--border-color-brand-muted);
      border-radius: var(--radius-pill);
      background: transparent;
      color: var(--color-text-brand-muted);
      cursor: pointer;
      user-select: none;
      white-space: nowrap;
      margin-bottom: 0;
      aspect-ratio: 1 / 1;
      box-shadow: none;
      transition: background-color 180ms ease, border-color 180ms ease, color 180ms ease, box-shadow 180ms ease;
    }

    .list-style-option:hover {
      background: var(--color-surface-brand-selection);
      border-color: var(--border-color-brand-muted);
      color: var(--color-text-on-brand-surface);
    }

    .list-style-option:hover .list-style-option-icon {
      color: var(--color-text-on-brand-surface);
    }

    .list-style-option.is-checked:hover {
      background: var(--color-surface-brand-selection);
      border-color: var(--border-color-brand-muted);
      color: var(--color-text-on-brand-surface);
    }

    .list-style-option:focus-within {
      outline: 0;
      border-color: var(--border-color-brand);
      box-shadow: 0 0 0 3px var(--color-overlay-ink-soft);
    }

    .list-style-option.is-checked {
      border-color: var(--border-color-brand-muted);
      color: var(--color-text-on-brand-surface);
      background: var(--color-surface-brand-selection);
      box-shadow: var(--shadow-outline-soft) inset;
    }

    .list-style-option.is-checked .list-style-option-icon {
      color: var(--color-text-on-brand-surface);
    }

    .list-style-option input {
      position: absolute;
      opacity: 0;
      pointer-events: none;
      width: 1px;
      height: 1px;
    }

    .list-style-option-icon {
      width: 100%;
      height: 100%;
      min-width: 0;
      color: var(--color-text-brand-muted);
      text-align: center;
      line-height: 1;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .list-style-option-icon i {
      display: block;
      line-height: 1;
    }

    .list-style-option-circle i {
      font-size: .9rem;
    }

    .list-style-option-number {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 100%;
      font-weight: 800;
      font-size: .8rem;
      letter-spacing: 0;
    }

    /* Form Controls */
    input[type="text"],
    textarea,
    select {
      width: 100%;
      min-height: 35px;
      padding: 8px 9px;
      border: 1px solid var(--color-border-control);
      border-radius: 0;
      font: inherit;
      font-size: 0.86rem;
      color: var(--color-text-editor);
      background: var(--color-surface-control);
      box-shadow: none;
      transition: border-color 140ms ease, box-shadow 140ms ease, background-color 140ms ease;
    }

    input::placeholder,
    textarea::placeholder {
      color: var(--color-text-placeholder-editor);
      opacity: 1;
    }

    input[type="text"]:focus-visible,
    textarea:focus-visible,
    select:focus-visible {
      outline: 0;
      border-color: var(--color-accent-interactive);
      background: var(--color-surface-control);
      box-shadow: inset 3px 0 0 var(--color-accent-interactive);
    }

    textarea {
      min-height: 98px;
      resize: vertical;
      line-height: 1.8;
    }

    .rich-text-source {
      display: none !important;
    }

    .rich-text-editor {
      width: 100%;
      min-height: 98px;
      border: 1px solid var(--color-border-control);
      border-radius: 0;
      padding: 8px 9px;
      font: inherit;
      font-size: 0.86rem;
      line-height: 1.8;
      color: var(--color-text-editor);
      background: var(--color-surface-control);
      box-shadow: none;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
      word-break: break-word;
      overflow: auto;
      resize: vertical;
      cursor: text;
      outline: 0;
    }

    .rich-text-editor:focus {
      border-color: var(--color-accent-interactive);
      box-shadow: inset 3px 0 0 var(--color-accent-interactive);
    }

    .rich-text-editor:empty::before {
      content: attr(data-placeholder);
      color: var(--color-text-placeholder-editor);
      pointer-events: none;
    }

    .rich-text-editor strong {
      font-weight: 800;
    }

    .rich-text-editor em {
      font-style: italic;
    }

    /* 上部ツールバーと下部補助ツールバー */
    .toolbar,
    .section-toolbar,
    .mini-buttons {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .toolbar {
      align-items: center;
    }

    .mini-buttons:has(> button[data-action*="add"]) {
      width: 100%;
      justify-content: flex-end;
    }

    .button-size-toolbar-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      min-width: 32px;
      height: 32px;
      min-height: 32px;
      padding: 0;
      border-radius: 2px;
      aspect-ratio: 1 / 1;
    }

    .toolbar-end-group {
      display: flex;
      gap: 8px;
      margin-left: auto;
      flex: 0 0 auto;
      white-space: nowrap;
    }

    .add-child-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      margin: var(--add-child-row-margin-top) var(--add-child-row-margin-inline) var(--add-child-row-margin-bottom);
      gap: var(--add-child-row-gap);
      position: sticky;
      bottom: 0;
      z-index: 7;
      padding: var(--add-child-row-padding-y) var(--add-child-row-padding-x);
      min-height: 52px;
      border-top: 0;
      outline: 0;
      background: linear-gradient(90deg, var(--color-surface-command), var(--color-surface-command-end));
      box-shadow: inset 4px 0 0 var(--color-accent-interactive);
    }

    .add-child-row.is-sticky-active {
      z-index: 8;
    }

    .accordion-section.is-empty-children .add-child-row {
      margin-top: var(--add-child-row-empty-children-margin-top);
    }

    .accordion-section:not(.is-empty-children) .accordion-list[data-list-kind="children"] + .add-child-row {
      margin-top: 14px;
    }

    .accordion-section.is-opening > .accordion-body > .add-child-row {
      position: static;
      z-index: auto;
    }

    .add-child-row.is-sticky-reveal {
      opacity: 0;
      transform: translateY(18px);
      transition: none;
    }

    .add-child-row.is-sticky-reveal.is-sticky-reveal-visible {
      opacity: 1;
      transform: translateY(0);
      transition: opacity 220ms cubic-bezier(0.22, 1, 0.36, 1), transform 220ms cubic-bezier(0.22, 1, 0.36, 1);
    }

    .add-child-row.has-open-custom-select {
      z-index: 1200;
    }

    .add-child-main {
      display: flex;
      align-items: center;
      gap: 8px;
      flex: 1 1 auto;
      min-width: 0;
      flex-wrap: wrap;
    }

    .add-child-row button {
      white-space: nowrap;
    }

    .add-child-row .button-role-scroll {
      margin-left: auto;
    }

    /* Button Tooltips / Icon Buttons */

    .button-size-toolbar-icon i {
      line-height: 1;
      transform-origin: center;
      transition: transform 160ms cubic-bezier(0.2, 0.9, 0.25, 1);
    }

    .button-role-scroll i {
      line-height: 1;
    }

    /* 子コンテンツ種別などで使うカスタムセレクト */
    .custom-select {
      position: relative;
      min-width: 0;
    }

    .add-child-row .custom-select {
      min-width: min(220px, 100%);
      width: min(220px, 100%);
    }

    .add-child-row .custom-select summary {
      min-height: 32px;
      padding: 6px 34px 6px 11px;
      color: var(--color-command-text);
      border-color: var(--color-command-border);
      border-radius: 0;
      background: var(--color-overlay-command-surface-subtle);
      font-size: 0.77rem;
      font-weight: 800;
    }

    .add-child-row .custom-select[open] summary {
      border-bottom-left-radius: 0;
      border-bottom-right-radius: 0;
    }

    .add-child-row .custom-select-menu {
      border-radius: 0;
      box-shadow: none;
    }

    .add-child-row .custom-select-option {
      font-size: 0.77rem;
    }

    .add-child-row .custom-select[open] {
      z-index: 1201;
    }

    .custom-select summary {
      list-style: none;
      width: 100%;
      min-height: 36px;
      border: 1px solid var(--color-border-control);
      border-radius: 0;
      padding: 8px 36px 8px 9px;
      font: inherit;
      font-size: 0.86rem;
      color: var(--color-text-editor);
      background: var(--color-surface-control);
      cursor: pointer;
      position: relative;
      user-select: none;
    }

    .custom-select summary::-webkit-details-marker {
      display: none;
    }

    .custom-select summary::after {
      content: none;
    }

    .custom-select summary .custom-select-caret {
      position: absolute;
      right: 10px;
      top: 50%;
      transform: translateY(-50%);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      color: var(--color-text-editor-muted);
      font-size: 0.8rem;
      line-height: 1;
      opacity: 0.9;
    }

    .custom-select[open] summary {
      border-bottom-left-radius: 0;
      border-bottom-right-radius: 0;
    }

    .custom-select-menu {
      position: absolute;
      top: calc(100% + 6px);
      left: 0;
      right: 0;
      z-index: 30;
      padding: 4px;
      border: 1px solid var(--color-border-control);
      border-radius: 0;
      background: var(--color-surface-control);
      box-shadow: 0 10px 20px var(--color-shadow-menu);
      display: grid;
      gap: 2px;
      max-height: var(--custom-select-menu-max-height, 680px);
      overflow: auto;
    }

    .custom-select.open-up .custom-select-menu {
      top: auto;
      bottom: calc(100% + 6px);
    }

    .custom-select-option {
      width: 100%;
      border: 0;
      min-height: 36px;
      border-radius: 0;
      padding: 7px 9px;
      background: transparent;
      color: var(--color-text-editor);
      text-align: left;
      font: inherit;
      font-size: 0.86rem;
      font-weight: 500;
      cursor: pointer;
      box-shadow: none;
      transform: none;
      transition: background-color 140ms ease, color 140ms ease;
    }

    .custom-select-option:hover {
      transform: none;
      background: var(--color-surface-control-hover);
      box-shadow: none;
    }

    .custom-select-option:focus-visible {
      transform: none;
      background: var(--color-surface-control-hover);
      box-shadow: none;
    }

    .custom-select-option.is-selected {
      background: var(--color-surface-control-selected);
      color: var(--color-text-control-selected);
      font-weight: 700;
      box-shadow: inset 3px 0 0 var(--color-accent-interactive);
    }

    .custom-select-option:active {
      transform: none;
      box-shadow: none;
    }

    .custom-select-separator {
      height: 1px;
      margin: 4px 4px;
      background: var(--color-border-control-muted);
    }

    /* 注記・セクションメモの操作行 */
    /* 注記追加まわりの入力欄とボタンをまとめる行 */
    .notes-row,
    .result-card + .field {
      margin-top: 12px;
    }

    .notes-row--child-note {
      margin-top: 14px;
    }

    body.accordion-editor-ui .accordion-body > :has(+ .mini-buttons.notes-row) {
      margin-bottom: 0;
    }

    .notes-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
    }

    .notes-head label {
      margin: 0;
    }

    .icon-picker {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }

    .icon-picker-button {
      width: 28px;
      height: 28px;
      min-width: 28px;
      padding: 0;
      border: 1px solid var(--color-border-control);
      border-radius: 0;
      background: var(--color-surface-control);
      color: var(--color-text-editor-muted);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      aspect-ratio: 1 / 1;
      overflow: hidden;
      transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease;
    }

    .icon-picker-button i {
      line-height: 1;
    }

    .icon-picker-button:hover {
      transform: none;
      background: var(--color-surface-control-hover);
      border-color: var(--color-accent-interactive);
      color: var(--color-text-editor);
    }

    .icon-option {
      width: 28px;
      height: 28px;
      min-width: 28px;
      padding: 0;
      border: 1px solid var(--color-border-control);
      border-radius: 0;
      background: var(--color-surface-control);
      color: var(--color-text-editor-muted);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      aspect-ratio: 1 / 1;
      overflow: hidden;
      transition: background-color 140ms ease, border-color 140ms ease, color 140ms ease;
    }

    .icon-option i {
      line-height: 1;
    }

    .icon-option:hover {
      transform: none;
      background: var(--color-surface-control-hover);
      border-color: var(--color-accent-interactive);
      color: var(--color-text-editor);
    }

    .icon-option.is-selected {
      background: var(--color-surface-control-selected);
      border-color: var(--color-accent-interactive);
      color: var(--color-text-control-selected);
      box-shadow: inset 3px 0 0 var(--color-accent-interactive);
    }

    .icon-picker-button.is-selected {
      background: var(--color-surface-control-selected);
      border-color: var(--color-accent-interactive);
      color: var(--color-text-control-selected);
      box-shadow: inset 3px 0 0 var(--color-accent-interactive);
    }

    /* 話者一覧の管理パネル */
    .speaker-panel {
      margin: 0 14px;
      padding: 0;
    }

    .editor-support-heading,
    .editor-support-copy {
      color: var(--color-text-muted);
      font-size: var(--font-size-editor-label);
    }

    .editor-support-heading {
      margin: 0;
      font-weight: 700;
    }

    .editor-support-copy {
      margin: 0;
    }

    .editor-support-copy--ending {
      margin: 0 14px;
    }

    .speaker-list {
      display: grid;
      gap: 0;
      margin-top: 0;
    }

    .speaker-list.has-items {
      margin-top: 10px;
    }

    .speaker-item {
      display: grid;
      grid-template-columns: 4px minmax(0, 1fr) auto;
      gap: 8px;
      align-items: center;
      padding: 8px 0;
      border: 0;
      border-bottom: var(--border-width-thin) solid var(--color-border-control);
      border-radius: 0;
      background: transparent;
    }

    .speaker-chip {
      width: 4px;
      min-width: 4px;
      align-self: stretch;
      min-height: 32px;
      border-radius: 0;
      border: 0;
      background: var(--color-text-subtle);
    }

    .speaker-chip.tone-cream { background: var(--color-border-blue-muted); }
    .speaker-chip.tone-rose { background: var(--color-border-pink-muted); }
    .speaker-chip.tone-blue { background: var(--color-border-green-muted); }
    .speaker-chip.tone-green { background: var(--color-border-amber-muted) }
    .speaker-chip.tone-gray { background: var(--color-text-purple) }

    .speaker-item input {
      min-width: 0;
      min-height: 34px;
    }

    .speaker-select-row {
      display: block;
    }

    /* Buttons */
    button {
      border: 1px solid var(--border-color-transparent);
      border-radius: 2px;
      padding: 9px 18px;
      font: inherit;
      font-size: 0.95rem;
      font-weight: 700;
      cursor: pointer;
      box-shadow: none;
      transform: translate(0, 0);
      transition:
        background-color 140ms ease,
        color 140ms ease,
        border-color 140ms ease,
        transform 140ms ease;
    }

    button:hover,
    button:focus-visible {
      transform: translateY(-1px);
      box-shadow: none;
    }

    button:active {
      transform: translateY(0);
      box-shadow: none;
    }

    button:focus-visible {
      outline: 2px solid var(--color-focus-ring);
      outline-offset: 2px;
    }

    .button-tone-primary {
      color: var(--color-text-on-brand-surface);
      border-color: var(--color-surface-brand-action);
      background: var(--color-surface-brand-action);
    }

    .button-tone-primary:hover,
    .button-tone-primary:focus-visible {
      background: var(--color-surface-brand-action-hover);
      border-color: var(--color-surface-brand-action-hover);
      color: var(--color-text-on-brand-surface);
    }

    .button-tone-primary:active {
      background: var(--color-surface-brand-action-hover);
      border-color: var(--color-surface-brand-action-hover);
      color: var(--color-text-on-solid);
    }

    .button-tone-secondary:not(.button-role-outline-toggle) {
      background: var(--color-surface-base);
      color: var(--color-text-brand-muted);
      border-color: var(--color-border-control-muted);
    }

    .button-tone-secondary:not(.button-role-outline-toggle):hover,
    .button-tone-secondary:not(.button-role-outline-toggle):focus-visible {
      background: var(--color-surface-accordion-depth-4);
      border-color: var(--color-text-brand-strong-alt);
      color: var(--color-text-brand-muted);
    }

    .button-tone-secondary:not(.button-role-outline-toggle):active {
      background: var(--color-surface-accordion-depth-4);
      border-color: var(--color-text-brand-strong-alt);
      color: var(--color-text-brand-muted);
    }

    .button-tone-danger {
      color: var(--color-text-danger);
      border-color: var(--color-border-danger-control);
      background: var(--color-surface-danger-control);
    }

    .button-tone-danger:hover,
    .button-tone-danger:focus-visible {
      background: var(--color-text-danger-alt);
      border-color: var(--color-text-danger-alt);
      color: var(--color-text-on-solid);
    }

    .button-tone-danger:active {
      background: var(--color-danger-active);
      border-color: var(--color-danger-active);
      color: var(--color-text-on-solid);
    }

    .section-list {
      margin: 14px 0;
      display: grid;
      gap: 10px;
    }

    /* Editor Layout */
    /* ラベル帯で階層を示すため、各コンテナ自体は面を持たない。 */
    .accordion-section {
      border: 0;
      background: transparent;
      padding: 0;
      position: relative;
      z-index: 0;
      box-shadow: none;
    }

    .accordion-block,
    .accordion-panel {
      border-color: transparent;
      background: transparent;
      box-shadow: none;
    }

    .accordion-section:has(.custom-select[open]) {
      z-index: 1200;
    }

    .accordion-section:has(.custom-select[open].custom-select-over-toolbar) {
      z-index: 1301;
    }

    .section-insert {
      display: block;
      margin: 20px 14px 24px;
    }

    .button-role-section-insert {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      min-height: 42px;
      height: auto;
      gap: 9px;
      padding: 8px 14px;
      color: var(--color-text-editor-muted);
      border: var(--border-width-thin) solid var(--color-border-control);
      border-radius: 0;
      background: var(--color-surface-control);
      box-shadow: inset 3px 0 0 var(--color-accent-editor-label-level-3);
      font-size: var(--font-size-editor-child-heading);
      font-weight: 800;
      letter-spacing: 0.06em;
      line-height: normal;
    }

    .button-role-section-insert::before {
      color: var(--color-text-brand-strong-alt);
      content: "SECTION";
      font-size: var(--font-size-editor-label);
      font-weight: 900;
      letter-spacing: 0.12em;
    }

    .button-role-section-insert::after {
      width: 22px;
      height: 1px;
      background: var(--color-border-control);
      content: "";
    }

    .button-role-section-insert:hover,
    .button-role-section-insert:focus-visible {
      color: var(--color-text-editor);
      border-color: var(--color-surface-command-end);
      background: var(--color-surface-editor-label-level-3);
      box-shadow: inset 3px 0 0 var(--color-accent-interactive);
    }

    /* セクション見出しのヘッダー行 */
    /* 子コンテンツ群を縦に並べるコンテナ */
    /* ブロック右上の操作ボタン帯 */
    /* 各ブロックのタイトル行と操作ボタン領域 */
    .button-size-mini {
      min-height: 32px;
      padding: 6px 9px;
      border-radius: 0;
      font-size: 0.8rem;
    }

    /* 本文内の追加・選択操作は、共通の静かな補助ボタンとして扱う。 */
    body.accordion-editor-ui :is(
      .accordion-body .mini-buttons:not(.accordion-list-action-row) .button-tone-secondary.button-size-mini,
      .accordion-body .mini-button > .button-tone-secondary,
      .accordion-list-action-row > .button-tone-secondary,
      .skill-add-row > .button-tone-secondary,
      .character-status-add > .button-tone-secondary,
      .image-dropzone .button-tone-secondary.button-size-mini,
      #scenarioCoverPickButton
    ) {
      color: var(--color-text-editor-muted);
      border-color: var(--color-border-control);
      background: var(--color-surface-control);
      box-shadow: inset 3px 0 0 var(--color-accent-editor-label-level-3);
    }

    body.accordion-editor-ui :is(
      .accordion-body .mini-buttons:not(.accordion-list-action-row) .button-tone-secondary.button-size-mini,
      .accordion-body .mini-button > .button-tone-secondary,
      .accordion-list-action-row > .button-tone-secondary,
      .skill-add-row > .button-tone-secondary,
      .character-status-add > .button-tone-secondary,
      .image-dropzone .button-tone-secondary.button-size-mini,
      #scenarioCoverPickButton
    ):is(:hover, :focus-visible) {
      color: var(--color-text-editor);
      border-color: var(--color-surface-command-end);
      background: var(--color-surface-editor-label-level-3);
      box-shadow: inset 3px 0 0 var(--color-accent-interactive);
    }

    /* 画像削除は危険色を保ちつつ、本文内操作と同じ構造に揃える。 */
    body.accordion-editor-ui :is(
      .image-dropzone .button-tone-danger.button-size-mini,
      #scenarioCoverClearButton
    ) {
      box-shadow: inset 3px 0 0 var(--color-border-danger-control);
    }

    body.accordion-editor-ui :is(
      .image-dropzone .button-tone-danger.button-size-mini,
      #scenarioCoverClearButton
    ):is(:hover, :focus-visible) {
      box-shadow: inset 3px 0 0 var(--color-overlay-danger-control-hover);
    }

    body.accordion-editor-ui .notes-row > .button-size-mini {
      font-size: var(--font-size-editor-label);
    }

    #topToolbar .button-size-default,
    .add-child-row .add-child-button {
      min-height: 32px;
      padding: 6px 11px;
      font-size: 0.77rem;
      font-weight: 800;
      letter-spacing: 0.04em;
    }

    #topToolbar .button-size-toolbar-icon,
    .add-child-row .button-size-toolbar-icon,
    .add-child-row .button-role-scroll {
      width: 32px;
      min-width: 32px;
      height: 32px;
      min-height: 32px;
      padding: 0 8px;
      font-size: 0.77rem;
    }

    .add-child-row .button-role-scroll {
      padding: 0;
    }

    .mini-buttons.notes-row.section-memo-add{
      margin-bottom: 12px;
    }

    /* D&D開始用のつまみアイコン */
    .drag-handle {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 30px;
      height: 30px;
      padding: 0;
      border-radius: var(--radius-2xs);
      border: var(--border-width-base) solid var(--drag-handle-border-color);
      background: var(--drag-handle-background);
      color: var(--drag-handle-color);
      cursor: grab;
      user-select: none;
    }

    .drag-handle:active {
      cursor: grabbing;
    }

    .drag-handle--section {
      border: var(--border-width-base) solid var(--drag-handle-section-border-color);
      background: var(--drag-handle-section-background);
      color: var(--drag-handle-section-color);
    }

    /* クリップ回避のため body 直下に出すドラッグ用ツールチップ */
    .floating-ui-tooltip {
      position: fixed;
      left: 0;
      top: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      transform: translate(-50%, calc(-100% - 2px));
      opacity: 0;
      pointer-events: none;
      z-index: 9999;
      transition: opacity 140ms ease, transform 180ms cubic-bezier(0.2, 0.9, 0.25, 1);
    }

    .floating-ui-tooltip.is-visible {
      opacity: 1;
      transform: translate(-50%, calc(-100% - 8px));
    }

    .floating-ui-tooltip[data-placement="bottom"] {
      transform: translate(-50%, 2px);
    }

    .floating-ui-tooltip.is-visible[data-placement="bottom"] {
      transform: translate(-50%, 8px);
    }

    .floating-ui-tooltip-bubble {
      white-space: nowrap;
      padding: 0.38rem 0.7rem 0.4rem;
      border: 0;
      border-radius: var(--radius-lg);
      background: var(--color-surface-tooltip);
      color: var(--color-text-tooltip);
      font-size: 0.75rem;
      line-height: 1;
      font-weight: 500;
      box-shadow: var(--shadow-tooltip);
    }

    .floating-ui-tooltip-arrow {
      width: 0;
      height: 0;
      margin: 0 auto;
      border-left: var(--border-width-arrow) solid var(--border-color-transparent);
      border-right: var(--border-width-arrow) solid var(--border-color-transparent);
      border-top: var(--border-width-arrow) solid var(--color-surface-tooltip);
    }

    .floating-ui-tooltip[data-placement="bottom"] .floating-ui-tooltip-arrow {
      border-top: 0;
      border-bottom: var(--border-width-arrow) solid var(--color-surface-tooltip);
      margin: 0 auto 0;
      order: -1;
    }

    .drag-handle i {
      font-size: 16px;
      line-height: 1;
      pointer-events: none;
    }

    /* Drag & Drop */
    .accordion-section.is-dragging,
    .accordion-item.is-dragging {
      opacity: 0.42;
    }
    
    /* ドロップ位置を示す横棒インジケーター */
    .floating-drop-indicator {
      position: fixed;
      left: 0;
      top: 0;
      width: 0;
      height: 4px;
      border-radius: var(--radius-pill);
      background: var(--color-text-brand-strong-alt);
      box-shadow: 0 0 0 2px var(--color-surface-base), 0 6px 14px var(--color-text-brand);
      opacity: 0;
      pointer-events: none;
      z-index: 9998;
      transition: opacity 90ms ease;
    }

    .floating-drop-indicator.is-visible {
      opacity: 1;
    }

    /* ブロック見出しの左列 */
    /* 折りたたみ対象本文の先頭に置くラベル行 */
    .qa-grid,
    .character-grid {
      display: grid;
      gap: 8px;
    }

    .character-entry-list {
      display: grid;
      gap: 10px;
    }

    .character-entry-list > .character-entry-card {
      margin: 0;
    }

    .quote-grid {
      display: grid;
      gap: 8px;
    }

    .character-status-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(132px, 1fr));
      gap: 8px;
    }

    .status-inline-row input[type="text"] {
      min-width: 0;
      width: 100%;
      height: 32px;
      min-height: 32px;
      padding: 0;
      text-align: center;
      box-sizing: border-box;
    }

    .status-inline-row .mini-buttons {
      align-self: center;
    }

    .status-inline-row .mini-buttons .button-size-icon {
      min-width: 28px;
      width: 28px;
      height: 28px;
      min-height: 28px;
      padding: 0;
      box-sizing: border-box;
    }

.character-status-add {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 0.8fr);
  gap: 8px;
  align-items: end;
      margin: 0;
      padding: 10px 0;
      border: 0;
      border-top: 0;
      background: transparent;
    }

.character-status-add > .field {
      margin-bottom: 0;
    }

    .character-status-add > .field > select {
      height: 32px;
      min-height: 32px;
      padding: 6px 9px;
    }

.character-status-add > button {
  width: 100%;
  align-self: end;
  margin: 0;
}

    .character-attack-row > .field {
      margin-bottom: 0;
    }

    .character-attack-row + .field {
      margin-top: 14px;
    }

    .character-attack-row {
      display: grid;
      grid-template-columns: minmax(0, 1.4fr) minmax(0, 0.8fr);
      gap: 8px;
      margin: 0;
      padding: 0;
      border: 0;
      border-top: 0;
      background: transparent;
    }

    .secret-ho-meta-row {
      display: grid;
      grid-template-columns: minmax(120px, 0.7fr) minmax(0, 2.8fr);
      gap: 8px;
    }

    .trigger-meta-row {
      display: grid;
      grid-template-columns: minmax(120px, 0.7fr) minmax(0, 2.8fr);
      gap: 8px;
    }

    .sancheck-meta-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: 8px;
    }

    /* Media / Upload UI */
    /* 画像アップロード用のドロップエリア */
    .image-dropzone {
      position: relative;
      border: var(--border-width-thin) dashed var(--color-border-control);
      border-radius: 0;
      padding: 12px;
      background:
        linear-gradient(90deg, var(--color-grid-editor) 1px, transparent 1px),
        linear-gradient(var(--color-grid-editor) 1px, transparent 1px),
        var(--color-surface-editor);
      background-size: 12px 12px;
      display: grid;
      gap: 8px;
      box-shadow: none;
    }

    .image-dropzone > .mini-buttons {
      justify-content: flex-end;
    }

    .image-dropzone button[data-action$="image-pick"],
    .image-dropzone button[data-action$="image-clear"],
    #scenarioCoverPickButton,
    #scenarioCoverClearButton {
      font-size: var(--font-size-editor-label);
    }

    .image-dropzone.dragover {
      border-color: var(--color-accent-interactive);
      background:
        linear-gradient(90deg, var(--color-grid-active) 1px, transparent 1px),
        linear-gradient(var(--color-grid-active) 1px, transparent 1px),
        var(--color-surface-dropzone-active);
      background-size: 12px 12px;
      box-shadow: inset 3px 0 0 var(--color-accent-interactive);
      transition: border-color 140ms ease, background-color 140ms ease;
    }

    .image-dropzone--locked {
      border-style: solid;
      background: var(--color-surface-editor);
    }

    .image-access-lock {
      display: grid;
      gap: 4px;
      padding: 9px 10px;
      border: 1px solid var(--color-border-control);
      border-left: 3px solid var(--color-accent-interactive);
      background: var(--color-surface-control);
    }

    .image-access-lock span {
      color: var(--color-accent-interactive);
      font-family: "IBM Plex Mono", monospace;
      font-size: 0.61rem;
      font-weight: 800;
      letter-spacing: 0.1em;
      line-height: 1;
    }

    .image-access-lock p {
      margin: 0;
      color: var(--color-text-editor-muted);
      font-size: 0.72rem;
      line-height: 1.6;
    }

    .image-dropzone-preview {
      width: 100%;
      max-height: 180px;
      object-fit: cover;
      border-radius: 0;
      border: var(--border-width-thin) solid var(--color-border-control);
      display: block;
      box-shadow: none;
    }

    .image-dropzone[data-dropzone="child-image"] .image-dropzone-preview,
    .image-dropzone[data-dropzone="character-image"] .image-dropzone-preview,
    .image-dropzone[data-dropzone="prelude-npc-image"] .image-dropzone-preview {
      height: 180px;
      max-height: none;
    }

    .scenario-cover-dropzone .image-dropzone-preview {
      max-height: 180px;
    }

    .image-load-notice {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      margin: 0;
      padding: 10px 12px;
      background: var(--form-ticket, var(--color-surface-brand-soft));
      color: var(--form-ticket-ink, var(--color-text-brand));
      font-size: 0.75rem;
      line-height: 1.55;
    }

    .image-load-notice::before {
      content: "";
      flex: 0 0 14px;
      block-size: 14px;
      margin-block-start: 0.2em;
      background: currentColor;
      mask: url("./editor-triangle-exclamation.svg") center / contain no-repeat;
    }

    img[data-image-load-failed]:is(.image-dropzone-preview, .preview-character-media),
    :is(.preview-cover, .preview-image-card.download .preview-image-media, .preview-image-media.scene) > img[data-image-load-failed],
    :is(.preview-cover, .preview-image-media):has(> img[data-image-load-failed]) > :is(.preview-cover-classification, .preview-image-download) {
      display: none;
    }

    :is(.preview-cover, .preview-image-card.download .preview-image-media, .preview-image-media.scene):has(> img[data-image-load-failed]),
    .preview-image-card.download:has(img[data-image-load-failed]) {
      height: auto;
    }

    .preview-image-card.download:has(img[data-image-load-failed]) {
      &::before, &::after { display: none; }
      & .preview-image-ticket-shell {
        grid-template-columns: minmax(0, 1fr);
        mask: none;
      }
      & .preview-image-media { border: 0; }
    }

.skill-add-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 8px;
  align-items: center;
      margin: 0;
      padding: 10px 0;
      border: 0;
      border-top: 0;
      background: transparent;
    }

    .skill-add-row:has(+ .notes-row--child-note) {
      padding-bottom: 0;
    }

.skill-add-row > button {
  width: 100%;
  min-height: 32px;
      padding: 6px 9px;
      color: var(--color-text-editor-muted);
      border-color: var(--color-border-control);
      border-radius: 0;
      background: var(--color-surface-control);
  box-shadow: inset 3px 0 0 var(--color-accent-editor-label-level-3);
}

.skill-add-row > .inline-select {
  min-width: 0;
  width: 100%;
  flex: none;
  height: 32px;
  min-height: 32px;
  padding: 6px 9px;
}

    .skill-add-row > button:is(:hover, :focus-visible) {
      color: var(--color-text-editor);
      border-color: var(--color-surface-command);
      background: var(--color-surface-editor-label-level-3);
      box-shadow: inset 3px 0 0 var(--color-accent-interactive);
    }

    .inline-select {
      min-width: 180px;
      width: 100%;
      flex: 1 1 180px;
    }

    .result-card {
      margin: 0;
      position: relative;
      padding: 0;
      border: 0;
      background: transparent;
    }

    .result-card + .result-card {
      margin-top: 14px;
    }

    .result-card + .skill-add-row {
      margin-top: 0;
    }

    .result-card-head {
      display: flex;
      align-items: center;
      gap: 7px;
      min-height: 32px;
      margin-bottom: 0;
      min-width: 0;
      padding-right: 42px;
      color: var(--color-text-editor);
      border-top: var(--border-width-thin) solid var(--color-border-control);
      border-right: var(--border-width-thin) solid var(--color-border-control);
      background: var(--color-surface-editor-label-level-2);
    }

    .result-card-head::before {
      display: flex;
      align-items: center;
      justify-content: center;
      align-self: stretch;
      box-sizing: border-box;
      flex: 0 0 64px;
      width: 64px;
      padding: 0;
      color: var(--color-text-on-command-surface);
      background: var(--color-surface-command);
      font-size: var(--font-size-micro);
      font-weight: 900;
      letter-spacing: 0.09em;
    }

    [data-editor-skill-result="success"] .result-card-head::before,
    [data-editor-explore-detail-skill-result="success"] .result-card-head::before {
      content: "SUCCESS";
      color: var(--color-text-skill-result-success);
    }

    [data-editor-skill-result="failure"] .result-card-head::before,
    [data-editor-explore-detail-skill-result="failure"] .result-card-head::before {
      content: "FAILURE";
      color: var(--color-text-skill-result-failure);
    }

    [data-editor-skill-result="critical"] .result-card-head::before,
    [data-editor-explore-detail-skill-result="critical"] .result-card-head::before {
      content: "CRITICAL";
      color: var(--color-text-skill-result-critical);
    }

    [data-editor-skill-result="fumble"] .result-card-head::before,
    [data-editor-explore-detail-skill-result="fumble"] .result-card-head::before {
      content: "FUMBLE";
      color: var(--color-text-skill-result-fumble);
    }

    .result-card-head label {
      display: block;
      color: inherit;
      font-size: var(--font-size-editor-label);
      font-weight: 800;
      letter-spacing: 0.04em;
      margin: 0;
    }

    .result-card-actions {
      display: flex;
      position: absolute;
      top: 2px;
      right: 2px;
      margin-top: 0;
    }

    .result-card-actions .button-size-mini,
    .result-card-actions .button-size-icon {
      padding: 4px 9px;
      font-size: 0.78rem;
    }

    .result-card > textarea {
      width: 100%;
      min-width: 0;
      margin-top: 0;
      border-top: 0;
    }

    .field textarea.short {
      min-height: 98px;
    }

    .rich-text-editor.short,
    .field .rich-text-editor.short {
      min-height: 98px;
    }

    .field textarea.line {
      min-height: 98px;
    }

    .rich-text-editor.line,
    .field .rich-text-editor.line {
      min-height: 98px;
    }

    .field textarea.medium {
      min-height: 98px;
    }

    .rich-text-editor.medium,
    .field .rich-text-editor.medium {
      min-height: 98px;
    }

    .field textarea.tall {
      min-height: 98px;
    }

    .rich-text-editor.tall,
    .field .rich-text-editor.tall {
      min-height: 98px;
    }

    /* Preview Area */
    /* 右プレビュー全体の本文エリア */
    .preview-article {
      overflow: hidden;
      overflow-anchor: none;
      container-type: inline-size;
      counter-reset: preview-section;
      color: var(--color-text-primary);
      opacity: 1;
      transition: opacity 140ms ease-out;
    }

    /* Keep the themed preview surface visible until the first render has real content. */
    body.accordion-editor-ui[data-editor-ready="false"] .preview-scroll-viewport {
      background: var(--color-surface-preview-card);
    }

    body.accordion-editor-ui[data-editor-ready="false"] .preview-article {
      opacity: 0;
    }

    .preview-cover {
      position: relative;
      margin: 0;
      height: clamp(180px, 24vw, 300px);
      overflow: hidden;
      border-radius: 0;
      border-bottom: var(--border-width-base) solid var(--border-color-strong);
      background: var(--color-surface-preview-hero);
      /* filter: sepia(0.18); */
    }

    .preview-cover img {
      display: block;
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .preview-cover-classification {
      position: absolute;
      top: 16px;
      right: 16px;
      padding: 7px 10px;
      border: 2px solid var(--color-accent-interactive);
      box-shadow: inset 0 0 0 1px var(--color-accent-interactive);
      background: var(--color-overlay-stamp-surface);
      color: var(--color-accent-interactive);
      font-size: var(--font-size-preview-label);
      font-weight: 900;
      letter-spacing: 0.12em;
      line-height: 1;
      text-shadow: 0 1px 1px var(--color-overlay-stamp-shadow);
      transform: rotate(5deg);
      pointer-events: none;
    }

    .preview-cover-placeholder {
      position: relative;
      display: grid;
      place-items: center;
      isolation: isolate;
      background-color: var(--color-surface-preview-hero);
      background-image:
        linear-gradient(var(--color-grid-preview) 1px, transparent 1px),
        linear-gradient(90deg, var(--color-grid-preview) 1px, transparent 1px);
      background-size: 28px 28px;
    }

    .preview-cover-placeholder::before {
      content: "";
      position: absolute;
      inset: 14px;
      z-index: -1;
      border: 1px solid var(--color-border-control);
      pointer-events: none;
    }

    .preview-cover-placeholder-mark {
      display: grid;
      grid-template-columns: auto minmax(0, 1fr);
      align-items: center;
      gap: 10px;
      padding: 8px 12px;
      background: var(--color-surface-base);
      color: var(--color-text-primary);
      pointer-events: none;
    }

    .preview-cover-placeholder-mark i {
      color: var(--color-accent-interactive);
      font-size: 1.2rem;
    }

    .preview-cover-placeholder-mark div {
      display: grid;
      gap: 2px;
    }

    .preview-cover-placeholder-mark span {
      color: var(--color-text-brand-strong-alt);
      font-size: var(--font-size-micro);
      font-weight: 800;
      letter-spacing: 0.14em;
      line-height: 1.2;
    }

    .preview-cover-placeholder-mark strong {
      font-size: var(--font-size-preview-label);
      letter-spacing: 0.06em;
      line-height: 1.2;
    }

    .preview-article h1 {
      font-size: clamp(2rem, 4vw, 2.5rem);
      margin-bottom: 0.5rem;
      line-height: 1.25;
      color: var(--color-text-brand-muted);
    }

    .preview-section > h2 {
      display: flex;
      align-items: center;
      gap: 8px;
      margin: 0 14px;
      padding: 14px 0 6px;
      color: var(--color-text-primary);
      border: 0;
      border-radius: 0;
      background: transparent;
      font-size: var(--font-size-preview-display);
      font-weight: 800;
      letter-spacing: 0.02em;
    }

    .preview-section > h2::before {
      display: grid;
      width: 30px;
      height: 30px;
      flex: 0 0 30px;
      place-items: center;
      color: var(--color-text-on-command-surface);
      border: 0;
      border-radius: 0;
      background: var(--color-surface-command);
      content: counter(preview-section, decimal-leading-zero);
      font-size: var(--font-size-preview-label);
      font-weight: 800;
      letter-spacing: 0;
    }

    .preview-article h3:not(.preview-explore-heading) {
      font-size: var(--font-size-preview-heading);
    }

    .preview-subheading-heading {
      display: flex;
      align-items: center;
      min-height: 42px;
      margin: 0;
      padding: 9px 0 7px;
      border-radius: 0;
      color: var(--color-text-interactive);
      border: 0;
      border-bottom: var(--border-width-thin) solid var(--color-border-control);
      background: transparent;
      font-size: var(--font-size-preview-heading);
      font-weight: 800;
      letter-spacing: 0.04em;
      line-height: 1.4;
    }

    .preview-subheading2-heading {
      display: flex;
      align-items: center;
      gap: 8px;
      min-height: 30px;
      margin: 0;
      padding: 6px 0;
      border: 0;
      color: var(--color-text-muted);
      font-size: var(--font-size-preview-label);
      font-weight: 800;
      letter-spacing: 0.04em;
      line-height: 1.4;
      background: transparent;
    }

    .preview-subheading2-heading::before {
      flex: 0 0 14px;
      width: 14px;
      height: 2px;
      background: var(--color-text-brand-strong-alt);
      content: "";
    }

    .preview-explore-heading {
      display: inline-flex;
      align-items: center;
      min-height: 26px;
      margin: 0;
      padding: 5px 10px;
      border-radius: 0;
      color: var(--color-text-on-command-surface);
      border: 0;
      background: var(--color-surface-command-end);
      font-size: var(--font-size-preview-label);
      font-weight: 800;
      letter-spacing: 0.08em;
    }

    .preview-article p,
    .preview-article li {
      white-space: pre-wrap;
    }

    .preview-section {
      counter-increment: preview-section;
      display: grid;
      gap: 14px;
      padding: 0 0 14px;
      margin-top: 18px;
      border: var(--border-width-base) solid var(--color-border-preview-card);
      border-radius: 0;
      background: var(--color-surface-base);
      box-shadow: none;
    }

    .preview-section-note {
      margin: 0 calc(var(--space-preview-section-inset) + 1rem);
    }

    /* 「シナリオを始めるにあたって」のプレビュー */
    /* 「シナリオを始めるにあたって」折りたたみパネル */
    .preview-prelude {
      margin-top: 18px;
      padding: 0;
      border: var(--border-width-base) solid var(--color-border-preview-card);
      border-radius: 0;
      background: var(--color-surface-base);
      overflow: hidden;
    }

    .preview-prelude > summary {
      list-style: none;
      cursor: pointer;
    }

    .preview-prelude > summary::-webkit-details-marker {
      display: none;
    }

    .preview-prelude-body {
      display: grid;
      gap: 0;
      padding: 0 16px;
      background: var(--color-surface-base);
    }

    .preview-prelude-item {
      padding: 15px 0;
      border: 0;
      border-radius: 0;
      background: transparent;
      font-size: var(--font-size-preview-body);
      line-height: 1.85;
    }

    .preview-prelude-npc-list,
    .preview-prelude-ho-list {
      display: grid;
      gap: var(--space-preview-item);
      margin: 0;
    }

    .preview-prelude-ho-card {
      border: var(--border-width-thin) solid var(--color-border-preview-card);
      border-radius: 0;
      background: var(--color-surface-base);
      box-shadow: none;
      overflow: hidden;
    }

    .preview-prelude-ho-title {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 8px;
      margin: 0;
      color: var(--color-text-brand-strong-alt);
      border-bottom: var(--border-width-thin) solid var(--color-border-control);
      background: var(--color-surface-brand-soft-alt);
    }

    .preview-prelude-ho-title-text {
      min-width: 0;
      flex: 1 1 auto;
    }

    .preview-prelude-ho-body {
      padding: var(--padding-preview-content);
      color: var(--color-text-primary);
      font-size: var(--font-size-preview-body);
      line-height: 1.75;
    }

    .preview-prelude-ho-head {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: flex-end;
      gap: 8px 12px;
      margin-bottom: 8px;
    }

    .preview-prelude-ho-section + .preview-prelude-ho-section {
      margin-top: var(--space-preview-item);
    }

    .prelude-ho-meta-grid {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(180px, 220px);
      gap: 12px;
      align-items: end;
    }

    .preview-prelude-ho-section-label {
      margin-bottom: 4px;
      color: var(--color-text-muted);
      font-size: var(--font-size-preview-label);
      font-weight: 800;
    }

    .prelude-ho-title-wrap {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px 8px;
      min-width: 0;
    }

    .prelude-ho-title-wrap .accordion-title {
      flex: 0 1 auto;
    }

    .prelude-ho-state-badge {
      display: inline-flex;
      align-items: center;
      padding: 4px 12px;
      border: var(--border-width-base) solid var(--border-color-default);
      border-radius: var(--radius-pill);
      background: var(--color-surface-base);
      color: var(--color-text-muted);
      font-size: 0.84rem;
      font-weight: 700;
      line-height: 1.2;
    }

    .prelude-ho-state-badge.is-open {
      color: var(--color-text-brand-strong-alt);
      border-color: var(--color-text-brand-strong-alt);
    }

    .prelude-ho-state-badge.is-secret {
      color: var(--color-text-danger);
      border-color: var(--color-text-danger);
    }

    .preview-prelude-ho-badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      align-self: center;
      margin-top: 0;
      padding: 3px 7px;
      color: var(--color-text-ho-stamp-open);
      border: 1px solid currentColor;
      border-radius: 0;
      background: var(--color-surface-base);
      font-size: var(--font-size-preview-label);
      font-weight: 800;
      letter-spacing: 0.02em;
      line-height: 1.25;
      white-space: nowrap;
    }

    .preview-prelude-ho-badge svg {
      width: 11px;
      height: 11px;
      fill: none;
      stroke: currentColor;
      stroke-linecap: square;
      stroke-width: 1.7;
      flex: none;
    }

    .preview-prelude-ho-badge.is-secret {
      color: var(--color-text-ho-stamp-secret);
    }

    .preview-prelude-item-title {
      position: relative;
      display: flex;
      align-items: center;
      gap: 9px;
      min-height: 24px;
      margin: 0 0 10px;
      padding: 0;
      color: var(--color-text-interactive);
      border: 0;
      border-radius: 0;
      background: transparent;
      font-size: var(--font-size-preview-heading);
      font-weight: 800;
      letter-spacing: 0.06em;
      line-height: 1.4;
    }

    .preview-prelude-item-title::before {
      flex: 0 0 auto;
      width: 7px;
      height: 7px;
      background: var(--color-accent-interactive);
      content: "";
    }

    .preview-prelude-item-title::after {
      flex: 1 1 auto;
      height: 1px;
      background: var(--color-border-control);
      content: "";
    }

    .preview-prelude-link {
      color: var(--color-text-brand);
      text-decoration: underline;
      word-break: break-all;
    }

    /* 各子コンテンツを表示する共通プレビューカード */
    .preview-block {
      margin-top: 0;
      padding: 12px 18px;
      border: var(--border-width-base) solid var(--border-color-strong);
      border-radius: var(--radius-3xl);
      background: var(--color-surface-base);
      box-shadow: none;
    }

    .preview-block::before {
      content: none;
    }

    .preview-block-stack {
      margin-top: 0;
      display: grid;
      gap: 14px;
      padding: 0 var(--space-preview-section-inset);
      background: transparent;
      border: 0;
      border-radius: 0;
      box-shadow: none;
      overflow: visible;
    }

    .preview-section-children {
      display: grid;
      gap: 14px;
      margin: 0;
    }

    .preview-block-stack > .preview-block,
    .preview-block-stack > .preview-child-anchor > .preview-block {
      margin-top: 0;
      background: transparent;
      border: 0;
      border-radius: 0;
      padding: 0;
    }

    .preview-block > :not(.tag):not(.preview-child-note):not(.preview-scenechange):not(.preview-subheading-heading):not(.preview-subheading2-heading):not(.preview-handout) {
      margin-left: 1rem;
      margin-right: 1rem;
    }

    /* 通常の渡す情報は、ほかの子コンテンツ本文と同じ左右インセットにそろえる。 */
    .preview-block > .preview-handout {
      width: calc(100% - 2rem);
      margin-left: 1rem;
      margin-right: 1rem;
    }

    .preview-block {
      color: var(--color-text-primary);
      font-size: var(--font-size-preview-body);
      line-height: 1.9;
    }

    .preview-block > .tag {
      margin-bottom: 0;
    }

    .preview-block > .preview-child-content {
      display: grid;
      gap: var(--space-preview-item);
      margin: 0 1rem;
    }

    .preview-block > .tag + .preview-child-content,
    .preview-block > .tag + .preview-quote-content {
      padding-top: var(--space-preview-label-content);
    }

    .preview-block-image {
      container-type: inline-size;
    }

    .preview-child-note,
    .preview-memo,
    .preview-section-note {
      --preview-note-accent: var(--color-text-brand-strong-alt);
      position: relative;
      padding: 8px 11px 9px;
      color: var(--color-text-muted);
      border: var(--border-width-thin) solid var(--color-border-control);
      border-left: var(--border-width-strong) solid var(--preview-note-accent);
      border-radius: 0;
      background: var(--color-surface-base);
      box-shadow: none;
      font-size: var(--font-size-preview-label);
      line-height: 1.65;
    }

    .preview-child-note {
      --preview-note-label: "NOTE";
    }

    .preview-child-note,
    .preview-memo {
      margin: 0 1rem;
    }

    /* ハンドアウト本文は親の内側余白を基準に注記もそろえる。 */
    .preview-prelude-ho-body > .preview-child-note {
      margin-left: 0;
      margin-right: 0;
    }

    .preview-block > * + .preview-child-note,
    .preview-prelude-ho-body > * + .preview-child-note {
      margin-top: var(--space-preview-label-content);
    }

    .preview-memo,
    .preview-section-note {
      --preview-note-accent: var(--color-accent-interactive);
      --preview-note-label: "MEMO";
    }

    .preview-child-note::before,
    .preview-memo::before,
    .preview-section-note::before {
      display: block;
      margin-bottom: 3px;
      color: var(--preview-note-accent);
      content: var(--preview-note-label);
      font-size: var(--font-size-micro);
      font-weight: 900;
      letter-spacing: 0.12em;
      line-height: 1;
    }

    .preview-divider {
      display: block;
      width: 70%;
      min-width: 96px;
      height: 2px;
      margin: 0.9rem auto;
      background: var(--color-border-default);
      border-radius: var(--radius-pill);
      opacity: 1;
    }

    /* シナリオ情報テーブル */
    /* シナリオ情報の2列テーブル */
    .scenario-info-table {
      margin-top: 18px;
      padding: 0;
      border: var(--border-width-base) solid var(--color-border-preview-card);
      border-radius: 0;
      overflow: hidden;
      background: var(--color-surface-base);
    }

    .scenario-info-table > .preview-panel-heading--scenario {
      display: flex;
    }

    .scenario-info-row {
      display: grid;
      grid-template-columns: 168px minmax(0, 1fr);
    }

    .scenario-info-pair {
      display: grid;
      grid-template-columns: repeat(2, 168px minmax(0, 1fr));
    }

    .scenario-info-row + .scenario-info-row,
    .scenario-info-row + .scenario-info-pair,
    .scenario-info-pair + .scenario-info-row,
    .scenario-info-pair + .scenario-info-pair {
      border-top: var(--border-width-thin) solid var(--color-border-control);
    }

    .scenario-info-label,
    .scenario-info-value {
      padding: 10px 14px;
      white-space: pre-wrap;
    }

    .scenario-info-label {
      display: flex;
      align-items: center;
      color: var(--color-text-editor);
      border-right: var(--border-width-thin) solid var(--color-border-control);
      background: var(--color-surface-preview-info-label);
      font-size: var(--font-size-preview-label);
      font-weight: 800;
      letter-spacing: 0.08em;
    }

    .scenario-info-value {
      display: flex;
      align-items: center;
      color: var(--color-text-primary);
      background: var(--color-surface-base);
      font-size: var(--font-size-preview-body);
      line-height: 1.55;
    }

    .scenario-info-pair .scenario-info-label:nth-of-type(2) {
      border-left: var(--border-width-thin) solid var(--color-border-control);
    }

    .preview-panel-heading {
      position: relative;
      display: flex;
      align-items: center;
      min-height: 42px;
      margin: 0;
      padding: 10px 16px;
      color: var(--color-text-on-command-surface);
      border: 0;
      border-bottom: var(--border-width-thin) solid var(--color-surface-command);
      background: var(--color-surface-command);
      font-size: var(--font-size-preview-label);
      font-weight: 800;
      letter-spacing: 0.1em;
    }

    /* 目次ブロック */
    /* 本文内に出す目次ブロック */
    .preview-toc {
      margin-top: 18px;
      padding: 0;
      border: var(--border-width-base) solid var(--color-border-preview-card);
      border-radius: 0;
      background: var(--color-surface-base);
      overflow: hidden;
    }

    .preview-toc-title {
      margin: 0;
    }

    .preview-toc-list,
    .preview-explore-index-list {
      display: grid;
      gap: 0;
      margin: 14px;
    }

    .preview-toc > .preview-toc-list > .preview-toc-link,
    .preview-explore-index > .preview-explore-index-list > .preview-toc-link {
      position: relative;
      display: flex;
      align-items: center;
      min-height: 34px;
      margin: 0;
      padding: 7px 30px 7px 12px;
      border: 0;
      border-radius: 0;
      background: transparent;
      color: var(--color-text-interactive);
      text-decoration: none;
      font-size: var(--font-size-preview-label);
      font-weight: 700;
      letter-spacing: 0.04em;
      line-height: 1.45;
      transition: color 140ms ease, background 140ms ease, box-shadow 140ms ease;
    }

    .preview-toc > .preview-toc-list > .preview-toc-link::after,
    .preview-explore-index > .preview-explore-index-list > .preview-toc-link::after {
      position: absolute;
      right: 10px;
      color: var(--color-text-muted);
      content: "→";
      font-size: var(--font-size-preview-heading);
      font-weight: 500;
      opacity: 0.82;
      transition: color 140ms ease, transform 140ms ease;
    }

    .preview-toc > .preview-toc-list > .preview-toc-link.is-subheading {
      margin-left: 1rem;
      padding-left: 12px;
      font-size: var(--font-size-preview-label);
    }

    .preview-toc > .preview-toc-list > .preview-toc-link.is-subheading2 {
      margin-left: 1.8rem;
      padding-left: 12px;
      color: var(--color-text-interactive);
      font-size: var(--font-size-preview-label);
    }

    .preview-explore-index > .preview-explore-index-list > .preview-toc-link.is-subheading {
      padding-left: 24px;
      font-size: var(--font-size-preview-label);
    }

    .preview-toc > .preview-toc-list > .preview-toc-link:hover,
    .preview-toc > .preview-toc-list > .preview-toc-link:focus-visible,
    .preview-explore-index > .preview-explore-index-list > .preview-toc-link:hover,
    .preview-explore-index > .preview-explore-index-list > .preview-toc-link:focus-visible {
      color: var(--color-text-on-command-surface);
      background: var(--color-surface-navigation-hover);
      box-shadow: inset 3px 0 0 var(--color-accent-interactive);
    }

    .preview-toc > .preview-toc-list > .preview-toc-link:hover::after,
    .preview-toc > .preview-toc-list > .preview-toc-link:focus-visible::after,
    .preview-explore-index > .preview-explore-index-list > .preview-toc-link:hover::after,
    .preview-explore-index > .preview-explore-index-list > .preview-toc-link:focus-visible::after {
      color: var(--color-accent-interactive);
      transform: translateX(3px);
    }

    .preview-inline-link {
      color: var(--color-text-brand);
      text-decoration: underline;
      text-underline-offset: 0.16em;
      font-weight: 700;
    }

    .preview-ending-list {
      display: grid;
      gap: var(--space-preview-item);
      margin: 0;
    }

    .preview-ending-item {
      border: var(--border-width-thin) solid var(--color-border-preview-card);
      border-radius: 0;
      background: var(--color-surface-base);
      box-shadow: none;
      overflow: hidden;
    }

    .preview-ending-title {
      padding: 5px 14px;
      font-weight: 800;
      color: var(--color-text-preview-label);
      background: var(--color-surface-preview-label);
      border-bottom: var(--border-width-thin) solid var(--color-border-control);
      font-size: var(--font-size-preview-label);
      letter-spacing: 0.1em;
    }

    .preview-ending-item > .preview-ending-title:last-child {
      border-bottom: 0;
    }

    .preview-ending-body {
      padding: 12px 14px;
      background: var(--color-surface-base);
      white-space: pre-wrap;
    }

    .preview-backtoc {
      display: flex;
      justify-content: flex-end;
      margin-top: 12px;
      padding-top: 10px;
    }

    .preview-explore-item > .preview-backtoc {
      margin: var(--preview-explore-detail-gap) var(--preview-explore-inset) var(--preview-explore-inset);
      padding-top: 0;
    }

    .preview-backtoc .preview-toc-link {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      min-height: 34px;
      padding: 5px 9px;
      color: var(--color-text-brand-strong-alt);
      border: var(--border-width-thin) solid var(--color-text-brand-strong-alt);
      background: transparent;
      font-size: var(--font-size-preview-label);
      font-weight: 800;
      letter-spacing: 0.07em;
      line-height: 1.5;
      text-decoration: none;
    }

    .preview-backtoc .preview-toc-link::before {
      color: var(--color-accent-interactive);
      content: "\\f053";
      font-family: "Font Awesome 6 Free";
      font-size: 0.7rem;
      font-weight: 900;
      line-height: 1;
      transform: translateY(1px);
    }

    .preview-backtoc .preview-toc-link:hover,
    .preview-backtoc .preview-toc-link:focus-visible {
      color: var(--color-text-on-command-surface);
      border-color: var(--color-surface-command);
      background: var(--color-surface-command);
    }

    .preview-backtoc .preview-toc-link:hover::before,
    .preview-backtoc .preview-toc-link:focus-visible::before {
      color: var(--color-accent-interactive);
    }

    .tag {
      display: inline-block;
      padding: 0.2rem 0.6rem;
      border-radius: var(--radius-pill);
      font-size: var(--font-size-preview-label);
      font-weight: 700;
      margin: 0 0 1rem;
    }

    .tag:not(.tag-sancheck):not(.tag-sanheal):not(.tag-checkitem) {
      display: block;
      width: 100%;
      padding: 0.52rem 1rem;
      box-sizing: border-box;
      border: 0;
      border-radius: 0;
      font-size: var(--font-size-preview-label);
      font-weight: 800;
      line-height: 1.3;
      letter-spacing: 0.1em;
    }

    .tag:not(.tag-sancheck):not(.tag-sanheal):not(.tag-checkitem):not(.tag-truth) {
      color: var(--color-text-brand-muted);
      background: var(--color-surface-preview-label);
      border: 1px solid var(--color-text-brand-muted);
    }

    .tag.tag-truth {
      color: var(--color-text-on-brand-surface);
      background: var(--color-surface-brand-selection);
    }

    .tag-sancheck { background: var(--color-surface-alert-danger); color: var(--color-text-danger); }
    .tag-sanheal { background: var(--color-surface-alert-info); color: var(--color-text-brand-strong-alt); }
    .tag-checkitem.confirm { background: var(--color-surface-alert-success); color: var(--color-text-success); }
    .tag-checkitem.caution { background: var(--color-surface-warning-strong); color: var(--color-text-caution-strong); }
    .tag-checkitem.warning { background: var(--color-surface-alert-danger); color: var(--color-text-danger); }

    /* トリガー情報を色付き帯で見せるボックス */
    .preview-trigger {
      position: relative;
      display: inline-flex;
      align-items: center;
      max-width: 100%;
      min-height: 34px;
      padding: 4px 4px 4px 30px;
      border: var(--border-width-thin) solid currentColor;
      border-radius: var(--radius-2xs) var(--radius-pill) var(--radius-pill) var(--radius-2xs);
      font-size: var(--font-size-preview-label);
      font-weight: 800;
      letter-spacing: 0.04em;
      line-height: 1.4;
      white-space: pre-wrap;
      box-shadow: 1px 2px 0 var(--color-overlay-ink-soft), inset 0 1px 0 var(--color-overlay-light-inset);
    }

    .preview-trigger::before {
      content: "";
      position: absolute;
      left: 11px;
      top: 50%;
      width: 8px;
      height: 8px;
      transform: translateY(-50%);
      border-radius: var(--radius-round);
      background: var(--color-surface-base);
      box-shadow: 0 0 0 1px currentColor;
      box-sizing: border-box;
    }

    .preview-trigger-body {
      display: block;
      min-width: 0;
      padding: 3px 10px;
      border-radius: 0 var(--radius-pill) var(--radius-pill) 0;
      background: var(--color-surface-base);
      color: inherit;
      font-size: 1em;
      line-height: 1.4;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
    }

    .preview-trigger.purple {
      background: var(--color-surface-purple-soft);
      color: var(--color-text-purple);
    }

    .preview-trigger.orange {
      background: var(--color-surface-warning-soft);
      color: var(--color-text-warning);
    }

    .preview-trigger.pink {
      background: var(--color-surface-rose-soft);
      color: var(--color-text-pink);
    }

    /* 探索箇所の一覧リンクをまとめる索引ブロック */
    .preview-explore-index {
      padding: 0;
      border: var(--border-width-thin) solid var(--color-border-preview-card);
      border-radius: 0;
      background: var(--color-surface-base);
      box-shadow: none;
      overflow: hidden;
    }

    .preview-explore-index-title {
      position: relative;
      display: flex;
      align-items: center;
      min-height: 34px;
      margin: 0;
      padding: 5px 16px 5px 34px;
      color: var(--color-text-on-command-surface);
      background: var(--color-surface-command-end);
      font-size: var(--font-size-preview-label);
      font-weight: 800;
      letter-spacing: 0.1em;
    }

    .preview-explore-index-title::before {
      position: absolute;
      left: 16px;
      width: 8px;
      height: 8px;
      background: var(--color-accent-interactive);
      content: "";
      transform: rotate(45deg);
    }

    .preview-explore-index-list {
      display: grid;
      gap: 0;
      margin: 14px;
    }

    .preview-explore-list {
      display: grid;
      gap: var(--space-preview-item);
      margin: 0;
    }

    .preview-explore-item {
      --preview-explore-inset: 14px;
      --preview-explore-detail-gap: 14px;
      padding: 0;
      border-radius: 0;
      border: var(--border-width-thin) solid var(--color-border-default);
      background: var(--color-surface-preview-card);
      box-shadow: none;
      overflow: hidden;
    }

    .preview-explore-item > summary {
      list-style: none;
      cursor: pointer;
      padding: var(--preview-explore-inset);
      background: transparent;
    }

    .preview-explore-item[open] > summary {
      padding-bottom: 0;
    }

    .preview-explore-item > summary::-webkit-details-marker {
      display: none;
    }

    .preview-explore-detail-list {
      display: grid;
      gap: var(--preview-explore-detail-gap);
      padding: var(--preview-explore-detail-gap) var(--preview-explore-inset) 0;
      background: transparent;
      border-radius: 0;
      box-shadow: none;
    }

    .preview-explore-detail-text {
      margin: 0;
      padding: 0;
    }

    .preview-explore-mini {
      padding: 0;
      border-radius: 0;
      border: 0;
      background: transparent;
    }

    .preview-explore-mini > .tag {
      margin-bottom: 0;
      border: 0;
      border-radius: 0;
    }

    .preview-block > .preview-skill-content,
    .preview-explore-mini > .tag + .preview-explore-skill-content {
      display: grid;
      gap: var(--space-preview-label-content);
    }

    .preview-explore-mini > .tag + .preview-explore-skill-content {
      padding-top: var(--space-preview-label-content);
    }

    .fa-solid,
    .fa-regular {
      display: inline-block;
      line-height: 1;
    }

    .button-size-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 30px;
      min-width: 30px;
      height: 30px;
      padding: 0;
      border-radius: var(--radius-2xs);
      aspect-ratio: 1 / 1;
    }

    /* アイコン型の削除操作は、通常時は中立色で形状と基本配色を揃える。 */
    :where(body.accordion-editor-ui) :is(.button-role-inline-remove, .button-role-icon-remove) {
      color: var(--color-text-editor-muted);
      border-color: var(--color-border-control);
      border-radius: 0;
      background: var(--color-surface-control);
    }

    /* ゴミ箱は通常時だけ面をわずかに沈め、×との役割を静かに区別する。 */
    .button-role-icon-remove {
      background: color-mix(
        in srgb,
        var(--color-surface-control) 84%,
        var(--color-border-control)
      );
    }

    .button-role-icon-remove > .fa-trash { font-size: 0.82rem; }

    /* 本文中の削除は、ヘッダー操作より一段小さい×ボタンに揃える。 */
    body.accordion-editor-ui .button-role-inline-remove {
      width: 28px;
      min-width: 28px;
      height: 28px;
      min-height: 28px;
      padding: 0;
    }

    /* 引用・回想・読み上げ用の引用風ボックス */
    .preview-blockquote {
      margin: 0;
      padding: 0.9rem 1rem;
      border-color: var(--color-border-control);
      border-radius: 0;
      background: var(--color-surface-preview-quote);
      white-space: pre-wrap;
    }

    .preview-kp-info .preview-blockquote {
      margin: 0;
      padding: 12px 14px;
      color: var(--color-text-on-command-surface);
      border: 0;
      border-left: var(--border-width-strong) solid var(--color-accent-interactive);
      border-radius: 0;
      background: var(--color-surface-command);
      font-size: var(--font-size-preview-label);
      line-height: 1.75;
    }

    .preview-scenechange {
      display: inline-block;
      width: fit-content;
      max-width: 100%;
      margin: 0;
      padding: 5px 10px;
      color: var(--color-text-scenechange);
      border: var(--border-width-thin) solid var(--color-border-scenechange);
      border-left: var(--border-width-heavy) solid var(--color-text-brand-strong-alt);
      border-radius: 0;
      background: var(--color-surface-scenechange);
      white-space: pre-wrap;
      font-weight: 800;
      box-shadow: none;
      font-size: var(--font-size-preview-label);
      letter-spacing: 0.08em;
    }

    /* SAN値チェックの専用表示 */
    .preview-sancheck {
      margin-top: 0;
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-preview-item);
      align-items: center;
    }

    .preview-sancheck .tag {
      display: inline-flex;
      align-items: center;
      min-height: 0;
      padding: 0.18rem 0.6rem;
      box-sizing: border-box;
      border: var(--border-width-thin) solid currentColor;
      border-radius: var(--radius-pill);
      box-shadow: 1px 2px 0 var(--color-overlay-ink-soft), inset 0 1px 0 var(--color-overlay-light-inset-strong);
      font-size: var(--font-size-preview-label);
      font-weight: 800;
      line-height: 1.3;
      letter-spacing: 0.05em;
      margin-bottom: 0;
    }

    .preview-sancheck .tag-sancheck { color: var(--color-text-danger); background: var(--color-surface-alert-danger); }
    .preview-sancheck .tag-sanheal { color: var(--color-text-brand-strong-alt); background: var(--color-surface-alert-info); }
    .preview-sancheck .tag-checkitem.confirm { color: var(--color-text-success); background: var(--color-surface-alert-success); }
    .preview-sancheck .tag-checkitem.caution { color: var(--color-text-caution-strong); background: var(--color-surface-warning-strong); }
    .preview-sancheck .tag-checkitem.warning { color: var(--color-text-danger); background: var(--color-surface-alert-danger); }

    .preview-opposed {
      margin-top: 0;
      display: grid;
      gap: var(--space-preview-item);
      padding: 0;
      border: 0;
      border-radius: 0;
      background: transparent;
      box-shadow: none;
    }

    .preview-opposed-meta {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) minmax(132px, 0.66fr);
      gap: 0;
      align-items: stretch;
      border: var(--border-width-thin) solid var(--color-border-control);
      border-radius: 0;
      background: var(--color-surface-control);
      color: var(--color-text-interactive);
      font-size: var(--font-size-preview-label);
      box-shadow: none;
    }

    .preview-opposed-chip {
      display: grid;
      grid-template-columns: minmax(0, 1fr) 2.6rem;
      align-items: center;
      gap: 4px;
      height: 32px;
      padding: 2px 8px;
      border: 0;
      border-right: var(--border-width-thin) solid var(--color-border-control);
      border-radius: 0;
      background: var(--color-surface-control);
      color: var(--color-text-interactive);
      font-size: var(--font-size-preview-label);
      font-weight: 800;
      white-space: nowrap;
      box-shadow: none;
    }

    .preview-opposed-separator {
      display: none;
    }

    .preview-opposed-chip input {
      width: 100%;
      min-width: 0;
      height: 26px;
      min-height: 26px;
      padding: 2px 4px;
      border: var(--border-width-thin) solid var(--color-border-control);
      border-radius: 0;
      background: var(--color-surface-preview-opposed);
      color: var(--color-text-interactive);
      font: inherit;
      font-size: var(--font-size-preview-body);
      font-weight: 700;
      line-height: 1.2;
      text-align: center;
      cursor: text;
    }

    .preview-opposed-chip input:hover {
      border-color: var(--color-accent-interactive);
    }

    .preview-opposed-chip input:focus-visible {
      border-color: var(--color-accent-interactive);
      outline: 2px solid var(--color-accent-interactive);
      outline-offset: 2px;
    }

    .preview-opposed-result {
      display: grid;
      grid-template-columns: max-content max-content;
      align-items: center;
      justify-content: center;
      gap: 0;
      height: 26px;
      margin: 3px;
      padding: 2px 8px;
      border: 1px solid var(--color-text-opposed-result);
      border-radius: 0;
      background: transparent;
      color: var(--color-text-opposed-result);
      font-size: var(--font-size-preview-label);
      font-weight: 800;
      line-height: 1.2;
      box-shadow: none;
    }

    .preview-opposed-result strong {
      color: inherit;
      font-size: var(--font-size-preview-body);
      text-align: center;
    }

    .preview-opposed-result:has(strong:empty) {
      grid-template-columns: minmax(0, 1fr);
    }

    .preview-opposed-result:has(strong:empty) > span {
      justify-self: center;
      text-align: center;
    }

    .preview-opposed-result:has(strong:empty) > strong {
      display: none;
    }

    .preview-opposed-result.auto-success,
    .preview-opposed-result.success {
      border-color: var(--color-text-success);
      color: var(--color-text-success);
    }

    .preview-opposed-result.auto-fail,
    .preview-opposed-result.failure {
      border-color: var(--color-text-danger);
      color: var(--color-text-danger);
    }

    @container (max-width: 520px) {
      .preview-opposed-meta {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }

      .preview-opposed-result {
        grid-column: 1 / -1;
      }
    }

    /* 選択肢ブロック */
    /* 選択肢をカード状に並べるリスト */
    .preview-choice-list {
      margin: 0;
      display: grid;
      gap: var(--space-preview-item);
    }

    .preview-choice-item {
      border: var(--border-width-thin) solid var(--color-border-preview-card);
      border-radius: 0;
      background: var(--color-surface-base);
      box-shadow: none;
      overflow: hidden;
    }

    .preview-choice-trigger {
      display: flex;
      align-items: center;
      gap: 0.55rem;
      width: 100%;
      border: 0;
      border-radius: 0;
      background: var(--color-surface-preview-label);
      color: var(--color-text-preview-label);
      cursor: pointer;
      padding: 5px 14px;
      font-weight: 700;
      font-size: var(--font-size-preview-label);
      position: relative;
      text-align: left;
    }

    .preview-choice-trigger i {
      color: var(--color-text-brand-strong-alt);
      transition: transform 160ms ease;
    }

    .preview-choice-trigger:focus-visible {
      outline: 0;
      box-shadow: 0 0 0 3px var(--color-overlay-ink-soft);
    }

    .preview-choice-item.is-open .preview-choice-trigger i {
      transform: rotate(90deg);
    }

    .preview-choice-answer {
      display: none;
      padding: 12px 14px;
      border-top: var(--border-width-thin) solid var(--color-border-control);
      background: var(--color-surface-base);
      white-space: pre-wrap;
    }

    .preview-choice-item.is-open .preview-choice-answer {
      display: block;
    }

    /* 通常の箇条書き表示を整えるリスト */
    .preview-list-bullets {
      margin: 0;
      display: grid;
      gap: 4px;
    }

    .preview-list-item {
      display: grid;
      grid-template-columns: 1.2rem minmax(0, 1fr);
      column-gap: 0.4rem;
      align-items: baseline;
    }

    .preview-list-marker {
      width: 1.2rem;
      min-width: 1.2rem;
      display: inline-flex;
      align-items: baseline;
      justify-content: center;
      line-height: 1;
      text-align: center;
      color: var(--color-text-secondary);
    }

    .preview-list-marker i {
      line-height: 1;
    }

    .preview-list-check {
      color: currentColor;
      font-size: 0.82rem;
      transform: translateY(0.04rem);
    }

    .preview-list-circle {
      color: currentColor;
      font-size: 0.94rem;
      transform: translateY(0.03rem);
    }

    .preview-list-number {
      color: currentColor;
      font-size: 0.98rem;
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      transform: translateY(0.02rem);
    }

    .preview-list-text {
      white-space: pre-wrap;
      display: block;
    }

    /* 渡す情報ブロック */
    /* ハンドアウト風の情報カード */
    .preview-handout {
      display: block;
      margin: 0;
      width: 100%;
      box-sizing: border-box;
      border: var(--border-width-base) solid var(--color-border-preview-card-strong);
      border-radius: 0;
      background: var(--color-surface-base);
      padding: 0;
      text-align: left;
      color: var(--color-text-primary);
      cursor: pointer;
      box-shadow: none;
      transition: transform 180ms ease, border-color 180ms ease, box-shadow 180ms ease;
      position: relative;
    }

    .preview-handout-head {
      display: flex;
      flex-direction: column;
      gap: 0;
      color: var(--color-text-on-command-surface);
      border-radius: 0;
      background: var(--color-surface-command-end);
    }

    .preview-handout-row {
      display: grid;
      grid-template-columns: 1.4rem minmax(0, 1fr) auto;
      align-items: center;
      gap: 8px;
      width: 100%;
      min-height: 34px;
      padding: 5px 14px;
      box-sizing: border-box;
    }

    .preview-handout-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 1.4rem;
      min-width: 1.4rem;
      vertical-align: middle;
    }

    .preview-handout-title {
      font-size: var(--font-size-preview-label);
      font-weight: 800;
      display: inline-flex;
      align-items: center;
      line-height: 1;
      vertical-align: middle;
      transform: translateY(-1px);
    }

    .preview-handout-body {
      display: block;
      margin-top: 0;
      padding: var(--padding-preview-content);
      font-weight: 400;
      color: var(--color-text-primary);
      white-space: pre-wrap;
      border-top: var(--border-width-thin) solid var(--color-border-control);
      background: var(--color-surface-base);
      font-size: var(--font-size-preview-body);
      line-height: 1.75;
    }

    .preview-handout:hover {
      border-color: var(--color-text-brand-strong-alt);
      box-shadow: 0 5px 14px var(--color-overlay-ink-soft);
      transform: translateY(-1px);
    }

    .preview-handout:focus-visible {
      outline: 2px solid var(--color-text-brand-strong-alt);
      outline-offset: 3px;
    }

    .preview-handout:active {
      box-shadow: 0 2px 6px var(--color-overlay-ink-soft);
      transform: translateY(0);
    }

    .preview-handout-copy {
      justify-self: end;
      font-size: var(--font-size-preview-label);
      font-weight: 700;
      color: var(--color-text-preview-handout-copy);
      letter-spacing: 0.05em;
      white-space: nowrap;
    }

    /* 秘匿HOのファイル風表示 */
    /* 秘匿HOをフォルダ風に見せるカード */
    .preview-secret-ho {
      --preview-secret-ho-tab: var(--color-secret-ho-tab-blue);
      --preview-secret-ho-tab-text: var(--color-secret-ho-tab-text);
      position: relative;
      margin: 30px 0 0;
      width: 100%;
      box-sizing: border-box;
      padding: 0;
      border-radius: 0;
      text-align: left;
      cursor: pointer;
      border: 2px solid var(--color-border-control);
      background: var(--color-surface-base);
      color: var(--color-text-primary);
      box-shadow: none;
      overflow: visible;
      transition: transform 180ms ease, border-color 180ms ease, box-shadow 180ms ease;
    }

    .preview-secret-ho-tab {
      position: absolute;
      top: -31px;
      left: -2px;
      z-index: 1;
      display: inline-flex;
      align-items: center;
      max-width: calc(100% - 108px);
      min-height: 31px;
      padding: 6px 11px 5px;
      border: 1px solid var(--preview-secret-ho-tab);
      border-bottom: 0;
      border-radius: 5px 5px 0 0;
      background: var(--preview-secret-ho-tab);
      font-size: var(--font-size-preview-label);
      font-weight: 800;
      color: var(--preview-secret-ho-tab-text);
      letter-spacing: 0.06em;
      line-height: 1.3;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .preview-secret-ho.blue { --preview-secret-ho-tab: var(--color-secret-ho-tab-blue); }
    .preview-secret-ho.pink { --preview-secret-ho-tab: var(--color-secret-ho-tab-pink); }
    .preview-secret-ho.green { --preview-secret-ho-tab: var(--color-secret-ho-tab-green); }
    .preview-secret-ho.amber { --preview-secret-ho-tab: var(--color-secret-ho-tab-amber); }
    .preview-secret-ho.purple { --preview-secret-ho-tab: var(--color-secret-ho-tab-purple); }

    .preview-secret-ho:hover {
      border-color: var(--preview-secret-ho-tab);
      box-shadow: 0 5px 14px var(--color-overlay-ink-soft);
      transform: translateY(-1px);
    }

    .preview-secret-ho:focus-visible {
      outline: 2px solid var(--preview-secret-ho-tab);
      outline-offset: 3px;
    }

    .preview-secret-ho:active {
      box-shadow: 0 2px 6px var(--color-overlay-ink-soft);
      transform: translateY(0);
    }

    .preview-secret-ho-body {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: start;
      column-gap: 10px;
      min-height: 0;
      padding: 14px;
      color: var(--color-text-primary);
      border: 0;
      border-radius: 0;
      background: var(--color-surface-base);
      font-size: var(--font-size-preview-body);
      line-height: 1.75;
      text-align: left;
      white-space: pre-wrap;
    }

    .preview-secret-ho-content {
      display: block;
      min-width: 0;
      grid-column: 1;
      grid-row: 1;
    }

    .preview-secret-ho-copy {
      position: static;
      grid-column: 2;
      grid-row: 1;
      justify-self: end;
      font-size: var(--font-size-preview-label);
      font-weight: 700;
      color: var(--color-text-secondary);
      letter-spacing: 0.05em;
      opacity: 0.82;
    }

    .preview-qa-lines p + p {
      margin-top: 0.55rem;
    }

    /* 登場人物カード */
    /* 登場人物/NPC のプロフィール表示カード */
    .preview-character-card {
      margin-top: 0;
      border: var(--border-width-thin) solid var(--color-border-preview-card);
      border-radius: 0;
      background: var(--color-surface-preview-card);
      overflow: hidden;
      box-shadow: none;
    }

    .preview-character-media {
      width: 100%;
      height: auto;
      object-fit: cover;
      object-position: center top;
      display: block;
    }

    .preview-character-name {
      padding: 5px 14px;
      color: var(--color-text-preview-label);
      font-size: var(--font-size-preview-label);
      font-family: "Noto Sans JP", "Hiragino Sans", "Yu Gothic UI", sans-serif;
      font-weight: 800;
      letter-spacing: 0.1em;
      background: var(--color-surface-preview-label);
      border-bottom: var(--border-width-thin) solid var(--color-border-control);
    }

    :is(.preview-character-name, .preview-ending-title, .preview-choice-trigger, .preview-handout-row) {
      min-height: 34px;
      line-height: 1.4;
    }

    :is(.preview-character-name, .preview-ending-title) {
      display: flex;
      align-items: center;
    }

    .preview-character-body {
      padding: var(--padding-preview-content);
    }

    .preview-character-summary,
    .preview-character-details {
      min-width: 0;
    }

    /* Float the portrait so profile text can use the space beneath it. */
    .preview-character-card.has-image {
      display: block;
    }

    .preview-character-card.has-image .preview-character-media {
      float: right;
      width: clamp(110px, 41%, 182px);
      height: auto;
      aspect-ratio: 3 / 4;
      margin: 0 0 8px 8px;
      object-fit: cover;
    }

    .preview-character-card.has-image .preview-character-body {
      display: flow-root;
    }

    .preview-character-profile {
      margin-top: 10px;
      color: var(--color-text-muted);
      font-size: var(--font-size-preview-body);
      font-weight: 400;
      white-space: pre-wrap;
    }

    .preview-character-body p + p {
      margin-top: 0.45rem;
    }

    .preview-character-stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(82px, 1fr));
      gap: 5px;
      margin-top: 10px;
    }

    .preview-character-stat {
      display: flex;
      align-items: center;
      justify-content: space-between;
      min-height: 32px;
      padding: 5px 8px;
      color: var(--color-text-brand-muted);
      border: var(--border-width-thin) solid var(--color-border-control);
      border-radius: 0;
      background: var(--color-surface-preview-muted);
      font-size: var(--font-size-preview-label);
      font-weight: 800;
      line-height: 1.2;
    }

    .preview-character-stat.danger {
      color: var(--color-text-danger-alt);
      border-color: var(--color-text-danger-alt);
      background: var(--color-surface-base);
    }

    .preview-character-extra {
      display: grid;
      gap: 4px;
      margin-top: 10px;
    }

    .preview-character-extra-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      gap: 4px;
    }

    .preview-character-extra-row.is-pair {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .preview-character-extra-item {
      min-width: 0;
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: baseline;
      gap: 6px;
      padding: 6px 8px;
      border-radius: 0;
      border: var(--border-width-thin) solid var(--color-border-control);
      background: var(--color-surface-preview-list);
    }

    .preview-character-skill-name {
      color: var(--color-text-primary);
      font-size: var(--font-size-preview-label);
      font-weight: 800;
      white-space: nowrap;
    }

    /* アイテム表示 */
    /* アイテム情報を縦に並べる表示エリア */
    .preview-item-list {
      display: grid;
      gap: 0;
    }

    .preview-item-card {
      overflow: hidden;
      border: var(--border-width-thin) solid var(--border-color-default);
      border-radius: 0;
      background: var(--color-surface-preview-card);
      padding: 0;
      box-shadow: none;
    }

    .preview-item-title {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: var(--padding-preview-content);
      font-weight: 800;
      color: var(--color-text-primary);
      margin-bottom: 0;
      line-height: 1.35;
    }

    .preview-item-title-icon {
      flex: 0 0 auto;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 1rem;
      color: var(--color-text-primary);
      font-size: 0.82rem;
      transform: translateY(0.02rem);
    }

    .preview-item-title-text {
      min-width: 0;
      display: block;
    }

    .preview-item-text {
      color: var(--color-text-primary);
      background: var(--color-surface-preview-card);
      padding: 5px 14px;
      min-height: 34px;
      margin-bottom: 0;
      white-space: pre-wrap;
      font-size: var(--font-size-preview-body);
      line-height: 24px;
    }

    .preview-item-panels {
      display: grid;
      gap: 1px;
      border-top: 1px solid var(--color-border-info);
      background: var(--color-border-info);
    }

    .preview-item-meta {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 1px;
      color: var(--color-text-primary);
      background: var(--color-border-info);
    }

    .preview-item-meta-row,
    .preview-item-effect {
      display: grid;
      grid-template-columns: 58px minmax(0, 1fr);
      align-items: center;
      gap: 8px;
      min-height: 34px;
      padding: 5px 10px;
      color: var(--color-text-primary);
      border: 0;
      border-radius: 0;
      background: var(--color-surface-preview-item-panel);
    }

    .preview-item-meta-row span,
    .preview-item-effect span {
      color: var(--color-text-brand-strong-alt);
      font-size: var(--font-size-preview-label);
      font-weight: 800;
      letter-spacing: 0.1em;
      line-height: 1.5;
    }

    .preview-item-meta-row strong,
    .preview-item-effect > div {
      min-width: 0;
      color: var(--color-text-primary);
      font-size: var(--font-size-preview-body);
      font-weight: 500;
      white-space: pre-wrap;
      word-break: break-word;
      line-height: 1.55;
    }

    .preview-image-card {
      overflow: visible;
    }

    .preview-image-card.scene {
      overflow: hidden;
      border: var(--border-width-thin) solid var(--color-border-preview-card-strong);
      border-radius: 0;
      box-shadow: none;
    }

    .preview-image-card.download {
      --preview-image-ticket-media-height: 200px;
      position: relative;
      display: block;
      height: var(--preview-image-ticket-media-height);
      border: 0;
      border-radius: 0;
      overflow: hidden;
      background: transparent;
      box-shadow: none;
      filter: none;
      -webkit-mask: none;
      mask: none;
    }

    .preview-image-ticket-shell {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      height: 100%;
      overflow: hidden;
      border: var(--border-width-thin) solid var(--color-border-preview-card-strong);
      border-radius: 0;
      background: var(--color-surface-preview-card);
      -webkit-mask-image:
        linear-gradient(#000 0 0),
        radial-gradient(circle 9px at 50% 0, transparent 98%, #000 100%),
        radial-gradient(circle 9px at 50% 100%, transparent 98%, #000 100%);
      -webkit-mask-composite: source-in, source-in;
      mask-image:
        linear-gradient(#000 0 0),
        radial-gradient(circle 9px at 50% 0, transparent 98%, #000 100%),
        radial-gradient(circle 9px at 50% 100%, transparent 98%, #000 100%);
      mask-composite: intersect, intersect;
    }

    .preview-image-card.download::before,
    .preview-image-card.download::after {
      position: absolute;
      left: calc(50% - 9px);
      z-index: 2;
      box-sizing: border-box;
      width: 18px;
      height: 18px;
      border: var(--border-width-thin) solid var(--color-border-preview-card-strong);
      border-radius: 50%;
      pointer-events: none;
      content: "";
    }

    .preview-image-card.download::before {
      top: -9px;
    }

    .preview-image-card.download::after {
      bottom: -9px;
    }

    .preview-image-media {
      border-radius: 0;
      overflow: hidden;
    }

    .preview-image-media.scene {
      height: 200px;
    }

    .preview-image-media img {
      display: block;
      width: 100%;
      max-height: 360px;
      object-fit: contain;
    }

    .preview-image-media.scene img {
      height: 100%;
      max-height: none;
      object-fit: cover;
    }

    .preview-image-card.download .preview-image-media {
      position: relative;
      display: block;
      width: auto;
      margin: 0;
      height: 100%;
      border-right: 1px dashed var(--color-border-control);
      border-radius: 0;
      background: var(--color-surface-preview-image-media);
      overflow: hidden;
      clip-path: none;
    }

    .preview-image-card.download .preview-image-media img {
      width: 100%;
      height: 100%;
      max-height: none;
      object-fit: cover;
      background: transparent;
      display: block;
      border-radius: 0;
    }

    .preview-image-body {
      padding: var(--padding-preview-content) 0 0;
      display: grid;
      gap: 8px;
      color: var(--color-text-primary);
    }

    .preview-image-card.download .preview-image-body {
      display: grid;
      align-content: center;
      gap: 12px;
      margin-left: 0;
      padding: 18px;
      background: var(--color-surface-preview-card);
      clip-path: none;
    }

    .preview-image-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 14px;
    }

    .preview-image-card.download .preview-image-header {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      align-items: start;
      gap: 4px;
      color: var(--color-text-primary);
      border: 0;
      border-left: 0;
      border-radius: 0;
      background: transparent;
      padding-left: 0;
    }

    .preview-image-meta {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px 8px;
    }

    .preview-image-card.download .preview-image-meta {
      display: block;
    }

    .preview-image-eyebrow {
      width: fit-content;
      min-height: 0;
      padding: 0 0 3px;
      color: var(--color-accent-interactive);
      border-bottom: 3px solid var(--color-accent-interactive);
      box-shadow: none;
      font-size: var(--font-size-preview-label);
      font-weight: 800;
      letter-spacing: 0.1em;
      line-height: 1.4;
      text-transform: uppercase;
    }

    .preview-image-title {
      font-size: var(--font-size-preview-heading);
      color: var(--color-text-brand);
    }

    .preview-image-card.download .preview-image-title {
      display: block;
      min-height: 0;
      font-size: var(--font-size-preview-label);
      font-weight: 800;
      color: var(--color-text-primary);
      line-height: 1.4;
      letter-spacing: 0.03em;
    }

    .preview-image-description {
      margin: 0;
      padding: 10px 0 0;
      border: 0;
      border-top: 1px dashed var(--color-border-control);
      border-radius: 0;
      background: transparent;
      color: var(--color-text-muted);
      font-size: var(--font-size-preview-label);
      line-height: 1.6;
      white-space: pre-wrap;
    }

    .preview-image-download {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      position: absolute;
      left: 10px;
      bottom: 10px;
      z-index: 1;
      width: 32px;
      height: 32px;
      min-height: 32px;
      padding: 0;
      border-radius: 0;
      background: var(--color-surface-preview-card);
      color: var(--color-text-interactive);
      text-decoration: none;
      font-size: var(--font-size-preview-heading);
      font-weight: 800;
      border: var(--border-width-thin) solid var(--color-border-preview-card-strong);
      box-shadow: none;
      transform: translate(0, 0);
      transition:
        transform 180ms ease,
        background-color 180ms ease,
        box-shadow 180ms ease;
    }

    .preview-image-card.download .preview-image-download:hover {
      color: var(--color-text-on-command-surface);
      background: var(--color-surface-command-end);
      box-shadow: 0 3px 9px var(--color-overlay-ink-soft);
      transform: translateY(-1px);
    }

    .preview-image-card.download .preview-image-download:active {
      box-shadow: none;
      transform: translateY(0);
    }

    .preview-image-card.download .preview-image-download i {
      line-height: 1;
    }

    @container (max-width: 620px) {
      .preview-image-card.download {
        --preview-image-ticket-media-height: 150px;
        height: auto;
        overflow: hidden;
      }

      .preview-image-ticket-shell {
        grid-template-columns: 1fr;
        height: auto;
        -webkit-mask-image:
          linear-gradient(#000 0 0),
          radial-gradient(circle 9px at 0 var(--preview-image-ticket-media-height), transparent 98%, #000 100%),
          radial-gradient(circle 9px at 100% var(--preview-image-ticket-media-height), transparent 98%, #000 100%);
        -webkit-mask-composite: source-in, source-in;
        mask-image:
          linear-gradient(#000 0 0),
          radial-gradient(circle 9px at 0 var(--preview-image-ticket-media-height), transparent 98%, #000 100%),
          radial-gradient(circle 9px at 100% var(--preview-image-ticket-media-height), transparent 98%, #000 100%);
        mask-composite: intersect, intersect;
      }

      .preview-image-card.download::before,
      .preview-image-card.download::after {
        top: calc(var(--preview-image-ticket-media-height) - 9px);
        bottom: auto;
        display: block;
      }

      .preview-image-card.download::before {
        left: -9px;
      }

      .preview-image-card.download::after {
        right: -9px;
        left: auto;
      }

      .preview-image-card.download .preview-image-media {
        min-height: 0;
        height: var(--preview-image-ticket-media-height);
        border-right: 0;
        border-bottom: 1px dashed var(--color-border-control);
      }

      .preview-image-card.download .preview-image-media img {
        height: 100%;
      }

      .preview-image-card.download .preview-image-body {
        display: grid;
        align-content: start;
      }

      .preview-image-card.download .preview-image-header {
        display: grid;
        grid-template-columns: auto minmax(0, 1fr);
        align-items: center;
        column-gap: 8px;
        row-gap: 4px;
      }

      .preview-image-card.download .preview-image-eyebrow {
        white-space: nowrap;
      }

    }


    /* Q&A表示 */
    /* Q&A形式の質問と回答をまとめる行 */
    .preview-qa-lines {
      display: grid;
      gap: var(--space-preview-item);
    }

    .preview-qa-item {
      margin-top: 0;
      border: var(--border-width-thin) solid var(--color-border-preview-card);
      border-radius: 0;
      overflow: hidden;
      background: var(--color-surface-base);
      box-shadow: none;
    }

    .preview-qa-row {
      display: grid;
      grid-template-columns: 64px 1fr;
      gap: 0;
      min-height: 34px;
    }

    .preview-qa-row + .preview-qa-row {
      border-top: var(--border-width-thin) solid var(--color-border-control);
    }

    .preview-qa-mark {
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 5px;
      color: var(--color-accent-interactive);
      border-radius: 0;
      background: var(--color-surface-command);
      font-size: 0.75rem;
      font-weight: 900;
      letter-spacing: 0.09em;
    }

    .preview-qa-mark.q {
      color: var(--color-text-skill-result-failure);
    }

    .preview-qa-mark.a {
      color: var(--color-text-skill-result-success);
    }

    .preview-qa-text {
      padding: 5px 14px;
      background: var(--color-surface-base);
      line-height: 24px;
      white-space: pre-wrap;
    }

    /* セリフ・コメント表示 */
    .preview-chat-lines {
      display: grid;
      gap: var(--space-preview-label-content);
      margin-top: 0;
    }

    .preview-chat-item {
      --quote-tone-border: var(--color-secret-ho-tab-blue);
    }

    .preview-chat-item.tone-rose {
      --quote-tone-border: var(--color-secret-ho-tab-pink);
    }

    .preview-chat-item.tone-blue {
      --quote-tone-border: var(--color-secret-ho-tab-green);
    }

    .preview-chat-item.tone-green {
      --quote-tone-border: var(--color-secret-ho-tab-amber);
    }

    .preview-chat-item.tone-gray {
      --quote-tone-border: var(--color-secret-ho-tab-purple);
    }

    body:not(.pdf-layout-page) .preview-chat-item:has(.preview-chat-bubble) {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      align-items: start;
      min-width: 0;
    }

    body:not(.pdf-layout-page) .preview-chat-item.is-continuation {
      margin-top: -8px;
    }

    body:not(.pdf-layout-page) .preview-chat-item.is-speaker-change {
      margin-top: -4px;
    }

    body:not(.pdf-layout-page) .preview-chat-item.is-continuation .preview-chat-name {
      display: none;
    }

    body:not(.pdf-layout-page) .preview-chat-name {
      margin: 0 0 5px 4px;
      color: var(--color-text-muted);
      font-size: var(--font-size-preview-label);
      font-weight: 800;
      line-height: 1.4;
    }

    body:not(.pdf-layout-page) .preview-chat-item:has(.preview-chat-bubble) .preview-chat-name {
      width: fit-content;
      max-width: 100%;
      padding: 3px 8px;
      background: var(--quote-tone-border);
      color: var(--color-secret-ho-tab-text);
      overflow-wrap: anywhere;
    }

    body:not(.pdf-layout-page) .preview-chat-bubble {
      width: fit-content;
      max-width: min(100%, 42rem);
      padding: 9px 12px;
      border: 1px solid var(--quote-tone-border);
      border-radius: 4px 13px 13px 13px;
      background: transparent;
      color: var(--color-text-primary);
      white-space: pre-wrap;
      overflow-wrap: anywhere;
      font-size: var(--font-size-preview-body);
      line-height: 1.7;
    }

    body:not(.pdf-layout-page) .preview-chat-item:has(.preview-chat-comment) {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      color: var(--color-text-muted);
      text-align: center;
    }

    body:not(.pdf-layout-page) .preview-chat-item:has(.preview-chat-comment)::before,
    body:not(.pdf-layout-page) .preview-chat-item:has(.preview-chat-comment)::after {
      flex: 1 1 12px;
      height: 1px;
      background: var(--color-border-control-muted);
      content: "";
    }

    body:not(.pdf-layout-page) .preview-chat-item:has(.preview-chat-comment) .preview-chat-name {
      flex: 0 0 auto;
      margin: 0;
    }

    body:not(.pdf-layout-page) .preview-chat-comment {
      max-width: min(100%, 42rem);
      color: var(--color-text-muted);
      white-space: pre-wrap;
      overflow-wrap: anywhere;
      font-size: var(--font-size-preview-label);
      line-height: 1.6;
    }

    /* 技能の基本情報と結果一覧 */
    /* 技能値・判定結果まわりの基本情報ブロック */
    .preview-skill-base {
      margin: 0;
      color: var(--color-text-muted);
      font-size: var(--font-size-preview-body);
      font-weight: 400;
    }

    .preview-skill-grid {
      display: grid;
      gap: var(--space-preview-item);
      margin-top: 0;
    }

    .preview-skill-item {
      border: var(--border-width-thin) solid var(--color-border-preview-card);
      border-radius: 0;
      overflow: hidden;
      background: var(--color-surface-base);
      box-shadow: none;
    }

    .preview-skill-head {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: flex-start;
      min-height: 34px;
      padding: 5px 12px 5px 76px;
      color: var(--color-text-editor);
      border: 0;
      border-bottom: var(--border-width-thin) solid var(--color-border-control);
      border-radius: 0;
      background: var(--color-surface-preview-result-label);
      font-size: var(--font-size-preview-label);
      font-weight: 800;
      letter-spacing: 0.1em;
      text-align: left;
      white-space: nowrap;
    }

    .preview-skill-head::before {
      position: absolute;
      top: 0;
      bottom: 0;
      left: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 64px;
      color: var(--color-text-on-command-surface);
      background: var(--color-surface-command);
      content: "";
      font-size: var(--font-size-micro);
      font-weight: 900;
      letter-spacing: 0.09em;
    }

    .preview-skill-head.success::before { color: var(--color-text-skill-result-success); content: "SUCCESS"; }
    .preview-skill-head.failure::before { color: var(--color-text-skill-result-failure); content: "FAILURE"; }
    .preview-skill-head.critical::before { color: var(--color-text-skill-result-critical); content: "CRITICAL"; }
    .preview-skill-head.fumble::before { color: var(--color-text-skill-result-fumble); content: "FUMBLE"; }

    .preview-skill-head.success,
    .preview-skill-head.failure,
    .preview-skill-head.critical,
    .preview-skill-head.fumble {
      color: var(--color-text-editor);
    }

    .preview-skill-text {
      padding: var(--padding-preview-content);
      background: var(--color-surface-base);
      white-space: pre-wrap;
    }

    .preview-empty {
      border: var(--border-width-base) dashed var(--border-color-empty);
      border-radius: var(--radius-2xl);
      padding: 18px 18px;
      margin-top: 0;
      margin-bottom: 0;
      color: var(--color-text-muted);
      font-size: 0.92rem;
      background: var(--color-surface-base);
    }

    /* アコーディオン編集UI共通 */
    body.accordion-editor-ui .accordion-section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      padding: 5px 14px;
      color: var(--color-text-editor);
      background: var(--color-surface-editor-label-section);
      box-shadow: inset 4px 0 0 var(--color-accent-editor-label-section);
      transition: margin-bottom 180ms ease;
      border: 1px solid var(--color-accent-editor-label-section);
    }

    body.accordion-editor-ui .accordion-section-header .accordion-header-main {
      display: grid;
      gap: 2px;
      min-width: 0;
      min-height: 32px;
      align-content: center;
    }

    body.accordion-editor-ui .accordion-section-header .accordion-header-kind {
      color: var(--color-accent-editor-label-section);
      font-size: 0.57rem;
      font-weight: 900;
      letter-spacing: 0.12em;
      line-height: 1;
    }

    body.accordion-editor-ui .accordion-section-header .accordion-heading {
      color: inherit;
      font-weight: 800;
      font-size: var(--font-size-editor-section-heading);
      letter-spacing: 0.08em;
    }

    /* 固定パネルは通常セクションと同じ見出し面を使い、外枠だけを持たない。 */
    body.accordion-editor-ui .editor-top-stack > .accordion-section {
      margin: 0;
      padding: 0;
      border: 0;
      background: transparent;
      box-shadow: none;
    }

    body.accordion-editor-ui .editor-top-stack > .accordion-section > .accordion-body {
      border-top: 0;
      background: transparent;
    }

    body.accordion-editor-ui .editor-top-stack > .accordion-section > .accordion-body > .field:first-child,
    body.accordion-editor-ui .editor-top-stack > .accordion-section > .accordion-body > .meta-row:first-child {
      margin-top: var(--accordion-body-first-gap);
    }

    /* 動的大見出しだけはD&Dの操作領域を見出し左側に確保する。 */
    body.accordion-editor-ui #sectionList .accordion-section-header {
      --editor-drag-handle-left: 11px;
      position: relative;
      padding-left: 42px;
    }

    body.accordion-editor-ui #sectionList .accordion-section-header .drag-handle--section {
      position: absolute;
      z-index: 2;
      left: var(--editor-drag-handle-left);
      top: 50%;
      width: 22px;
      height: 22px;
      padding: 0;
      border: 0;
      border-radius: 0;
      background: transparent;
      color: var(--color-text-editor-muted);
      transform: translateY(-50%);
    }

    body.accordion-editor-ui #sectionList .accordion-section-header .drag-handle--section:hover {
      background: var(--color-overlay-command-control-hover);
      color: var(--color-text-editor);
    }

    body.accordion-editor-ui .accordion-section > .accordion-body {
      padding-left: 14px;
      padding-right: 14px;
      padding-bottom: 14px;
    }

    /* 固定パネル同士の間隔は editor-top-stack のgapだけで管理する。 */
    body.accordion-editor-ui :is(#scenarioInfoBody, #preludeBody) {
      padding-bottom: 0;
    }

    body.accordion-editor-ui #preludeBody > .console-prelude-fields {
      display: contents;
    }

    body.accordion-editor-ui .console-prelude-fields > .field:has(> #preludeBackground) {
      margin-block-start: 0.7rem;
    }

    body.accordion-editor-ui #scenarioInfoBody > .field:last-child {
      margin-bottom: 0;
    }

    body.accordion-editor-ui .collapsed-body {
      display: none;
    }

    body.accordion-editor-ui .accordion-body[data-accordion-motion] {
      min-block-size: 0;
      overflow: clip;
      overflow-clip-margin: 5px;
    }

    body.accordion-editor-ui .accordion-list {
      display: grid;
      gap: 10px;
      position: relative;
    }

    /* 探索箇所内の追加コンテンツは、本文要素と同じ余白リズムで並べる。 */
    body.accordion-editor-ui .accordion-list[data-list-kind="explore-detail"] {
      gap: 14px;
    }

    body.accordion-editor-ui :is(
      .accordion-list[data-list-kind="children"],
      .accordion-list[data-list-kind="qa"],
      .accordion-list[data-list-kind="quote"],
      .accordion-list[data-list-kind="choices"],
      .accordion-list[data-list-kind="ending"],
      .accordion-list[data-list-kind="explore"],
      .accordion-list[data-list-kind="character-entry"],
      .accordion-list[data-list-kind="character-panel"],
      .accordion-list[data-list-kind="prelude-npc-panel"],
      .accordion-list[data-list-kind="character-attack"],
      .accordion-list[data-list-kind="prelude-npc-attack"]
    ) {
      gap: 14px;
    }

    /* 注記の下余白は持たせず、次の子コンテンツまたは下部バーの間隔だけで管理する。 */
    body.accordion-editor-ui .accordion-list[data-list-kind="children"] > .accordion-item > .accordion-body > .field:has([data-editor-notes-field]) {
      margin-bottom: 0;
    }

    body.accordion-editor-ui .accordion-item {
      --accordion-label-bg: var(--color-surface-editor-label-level-1);
      --accordion-label-accent: var(--color-accent-editor-label-level-1);
      --accordion-label-border: var(--color-border-editor-label-level-1);
      --accordion-label-accent-width: 4px;
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      row-gap: 0;
      align-items: center;
      position: relative;
      padding: 0;
      border: 0;
      border-radius: 0;
    }

    body.accordion-editor-ui .accordion-item[data-depth="2"] {
      --accordion-label-bg: var(--color-surface-editor-label-level-2);
      --accordion-label-accent: var(--color-accent-editor-label-level-2);
      --accordion-label-border: var(--color-border-editor-label-level-2);
      --accordion-label-accent-width: 3px;
    }

    body.accordion-editor-ui .accordion-item[data-depth="3"] {
      --accordion-label-bg: var(--color-surface-editor-label-level-3);
      --accordion-label-accent: var(--color-accent-editor-label-level-3);
      --accordion-label-border: var(--color-border-editor-label-level-3);
      --accordion-label-accent-width: 3px;
    }

    body.accordion-editor-ui .accordion-item[data-depth="4"] {
      --accordion-label-bg: var(--color-surface-editor-label-level-4);
      --accordion-label-accent: var(--color-accent-editor-label-level-4);
      --accordion-label-border: var(--color-border-editor-label-level-4);
      --accordion-label-accent-width: 3px;
    }

    body.accordion-editor-ui {
      --accordion-body-first-gap: 10px;
    }

    body.accordion-editor-ui .accordion-item[data-variant="person-panel"] .status-inline-list .field {
      margin-bottom: 0;
    }

    /* アコーディオン見出しとラベルの余白整理 */

    .accordion-label-shell {
      display: grid;
      grid-column: 1 / -1;
      grid-row: 1;
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: center;
      position: relative;
      overflow: visible;
      background: var(--accordion-label-bg);
      color: var(--color-text-editor);
      border: 1px solid var(--accordion-label-accent);
      box-shadow: inset var(--accordion-label-accent-width) 0 0 var(--accordion-label-accent);
      padding: 0 14px;
    }

    body.accordion-editor-ui .accordion-list[data-list-kind="children"],
    body.accordion-editor-ui .accordion-list[data-list-kind="qa"],
    body.accordion-editor-ui .accordion-list[data-list-kind="quote"],
    body.accordion-editor-ui .accordion-list[data-list-kind="choices"],
    body.accordion-editor-ui .accordion-list[data-list-kind="ending"],
    body.accordion-editor-ui .accordion-list[data-list-role="entry-list"]:not(.accordion-prelude-entry-list),
    body.accordion-editor-ui .accordion-list[data-list-role="subcontent"],
    body.accordion-editor-ui .accordion-list[data-list-kind="character-attack"],
    body.accordion-editor-ui .accordion-list[data-list-kind="prelude-npc-attack"] {
      margin-left: -14px;
      margin-right: -14px;
    }

    body.accordion-editor-ui .accordion-list[data-list-kind="children"] > .accordion-item > .accordion-body,
    body.accordion-editor-ui .accordion-list[data-list-kind="qa"] > .accordion-item > .accordion-body,
    body.accordion-editor-ui .accordion-list[data-list-kind="quote"] > .accordion-item > .accordion-body,
    body.accordion-editor-ui .accordion-list[data-list-kind="choices"] > .accordion-item > .accordion-body,
    body.accordion-editor-ui .accordion-list[data-list-kind="ending"] > .accordion-item > .accordion-body,
    body.accordion-editor-ui .accordion-list[data-list-role="entry-list"]:not(.accordion-prelude-entry-list) > .accordion-item > .accordion-body,
    body.accordion-editor-ui .accordion-list[data-list-role="subcontent"] > .accordion-item > .accordion-body,
    body.accordion-editor-ui .accordion-list[data-list-kind="character-attack"] > .accordion-item > .accordion-body,
    body.accordion-editor-ui .accordion-list[data-list-kind="prelude-npc-attack"] > .accordion-item > .accordion-body {
      padding-left: 14px;
      padding-right: 14px;
    }

    body.accordion-editor-ui .accordion-prelude-entry-list {
      margin-left: -14px;
      margin-right: -14px;
    }

    body.accordion-editor-ui .accordion-prelude-entry-list:not(.accordion-prelude-entry-list--npc) > .accordion-item > .accordion-body {
      padding-left: 0;
      padding-right: 0;
    }

    /* Preludeエントリー本文は、種類を問わず同じ内側基準を使う。 */
    body.accordion-editor-ui .prelude-entry-content {
      padding-left: 14px;
      padding-right: 14px;
    }

    body.accordion-editor-ui .accordion-prelude-entry-list > .accordion-item > .accordion-body > .prelude-entry-content > :last-child {
      margin-bottom: 0;
    }

    body.accordion-editor-ui .accordion-prelude-entry-list > .accordion-item:last-child > .accordion-body:not(.collapsed-body) {
      padding-bottom: 14px;
    }

    /* PRELUDEの追加行は、エントリー末尾ではなく追加行自身の余白だけで間隔を管理する。 */
    body.accordion-editor-ui .accordion-prelude-panel--special > .accordion-body > .accordion-prelude-entry-list > .accordion-item:last-child > .accordion-body:not(.collapsed-body) {
      padding-bottom: 0;
    }

    body.accordion-editor-ui .accordion-list-action-row {
      grid-column: 1 / -1;
      display: block;
      padding-top: 10px;
      padding-bottom: 10px;
      padding-left: 14px;
      padding-right: 14px;
    }

    body.accordion-editor-ui .accordion-prelude-panel--special > .accordion-body > .accordion-list-action-row {
      padding-top: 14px;
      padding-bottom: 0;
      padding-left: 0;
      padding-right: 0;
    }

    body.accordion-editor-ui .accordion-list[data-list-kind="qa"] > .accordion-list-action-row,
    body.accordion-editor-ui .accordion-list[data-list-kind="quote"] > .accordion-list-action-row,
    body.accordion-editor-ui .accordion-list[data-list-kind="choices"] > .accordion-list-action-row,
    body.accordion-editor-ui .accordion-list[data-list-kind="ending"] > .accordion-list-action-row,
    body.accordion-editor-ui .accordion-list[data-list-kind="explore"] > .accordion-list-action-row,
    body.accordion-editor-ui .accordion-list[data-list-kind="character-entry"] > .accordion-list-action-row {
      padding-top: 0;
    }

    /* 所持技能追加は、展開済みの所持技能リストと同じ横幅を使う。 */
    body.accordion-editor-ui :is(
      [data-character-panel="attacks"],
      [data-prelude-npc-attacks-panel]
    ) > .accordion-body > .accordion-list-action-row {
      padding-left: 0;
      padding-right: 0;
      /* パネル間の14px gapだけで次の画像URLとの距離を管理する。 */
      padding-bottom: 0;
    }

    /* 直後の注記行との間隔は、注記側の margin だけで管理する。 */
    body.accordion-editor-ui .accordion-body > .accordion-list:has(+ .mini-buttons.notes-row) > .accordion-list-action-row:last-child {
      padding-bottom: 0;
    }

    body.accordion-editor-ui .accordion-list-action-row > button {
      display: block;
      width: 100%;
    }

    /* Accordion control area layout */
    body.accordion-editor-ui .accordion-controls {
      grid-column: 2;
      grid-row: 1;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      position: relative;
      z-index: 1;
      margin: 0;
      padding-top: 0;
      padding-bottom: 0;
      padding-left: 12px;
      padding-right: 0;
      border-bottom: 0;
      min-height: 40px;
      align-self: center;
    }

    body.accordion-editor-ui .accordion-title-row:has(> .drag-handle) {
      --editor-drag-handle-left: -3px;
      padding-left: 23px;
    }

    body.accordion-editor-ui .accordion-title-row > .drag-handle {
      position: absolute;
      z-index: 2;
      left: var(--editor-drag-handle-left);
      top: 50%;
      width: 22px;
      height: 22px;
      padding: 0;
      border: 0;
      border-radius: 0;
      background: transparent;
      color: var(--color-text-editor-muted);
      transform: translateY(-50%);
    }

    body.accordion-editor-ui .accordion-title-row > .drag-handle:hover {
      background: var(--color-overlay-command-control-hover);
      color: var(--color-text-editor);
    }

    /* 見出し操作はラベル帯と同化させず、共通の細い操作枠で識別する。 */
    body.accordion-editor-ui :is(
      .accordion-item > .accordion-label-shell .accordion-controls .mini-buttons,
      .accordion-prelude-panel--special > .accordion-label-shell .accordion-controls .mini-buttons,
      .editor-top-stack > .accordion-section > .accordion-header > .mini-buttons,
      #sectionList .accordion-section-header > .mini-buttons
    ) {
      gap: 4px;
    }

    body.accordion-editor-ui :is(
      .accordion-item > .accordion-label-shell .accordion-controls .button-size-icon:not(.button-tone-danger),
      .accordion-prelude-panel--special > .accordion-label-shell .accordion-controls .button-size-icon:not(.button-tone-danger),
      .editor-top-stack > .accordion-section > .accordion-header > .mini-buttons .button-size-icon:not(.button-tone-danger),
      #sectionList .accordion-section-header > .mini-buttons .button-size-icon:not(.button-tone-danger)
    ) {
      padding: 4px 7px;
      color: var(--color-text-editor-muted);
      border-color: var(--color-border-control);
      border-radius: 0;
      background: var(--color-overlay-command-control);
      box-shadow: none;
    }

    body.accordion-editor-ui :is(
      .accordion-item > .accordion-label-shell .accordion-controls .button-size-icon:not(.button-tone-danger),
      .accordion-prelude-panel--special > .accordion-label-shell .accordion-controls .button-size-icon:not(.button-tone-danger),
      .editor-top-stack > .accordion-section > .accordion-header > .mini-buttons .button-size-icon:not(.button-tone-danger),
      #sectionList .accordion-section-header > .mini-buttons .button-size-icon:not(.button-tone-danger)
    ):is(:hover, :focus-visible) {
      color: var(--color-text-editor);
      border-color: var(--color-border-control);
      background: var(--color-surface-control);
    }

    /* Accordion control area layout: collapsed state */
    body.accordion-editor-ui .accordion-item.is-collapsed > .accordion-controls {
      grid-area: controls;
      grid-column: 2;
      grid-row: 1;
    }

    body.accordion-editor-ui .accordion-title-row {
      grid-column: 1;
      grid-row: 1;
      display: flex;
      align-self: center;
      align-items: center;
      gap: 8px;
      position: relative;
      z-index: 1;
      padding-left: 0;
      padding-right: 12px;
      min-height: 40px;
    }

    body.accordion-editor-ui .accordion-item > .accordion-title {
      grid-column: 1;
      grid-row: 1;
      align-self: center;
      position: relative;
      z-index: 1;
      display: inline-flex;
      align-items: center;
      min-height: 40px;
      padding-left: 0.6rem;
      padding-right: calc(12px + 0.6rem);
      margin-top: 0;
      margin-bottom: 8px;
    }

    body.accordion-editor-ui .accordion-title-row .accordion-title {
      flex: 1 1 auto;
      margin-bottom: 0;
      font-size: var(--font-size-editor-child-heading);
      font-weight: 700;
    }

    body.accordion-editor-ui .accordion-title {
      background: transparent;
      border: 0;
      color: inherit;
      border-radius: 0;
    }

    body.accordion-editor-ui .accordion-item[data-depth="1"]:not([data-variant="person-panel"]):not([data-variant="person-skill-entry"]) > .accordion-label-shell .accordion-title-row::before {
      content: "CHILD CONTENT";
      color: var(--color-accent-editor-label-level-1);
      font-size: 0.57rem;
      font-weight: 900;
      letter-spacing: 0.12em;
      line-height: 1;
    }

    body.accordion-editor-ui :is(
      .accordion-item[data-depth="1"]:not([data-variant="person-panel"]):not([data-variant="person-skill-entry"]),
      .accordion-item[data-depth="2"]:not([data-variant="person-panel"]):not([data-variant="person-skill-entry"])
    ) > .accordion-label-shell .accordion-title-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      align-content: center;
      gap: 2px;
    }

    body.accordion-editor-ui :is(
      .accordion-item[data-depth="1"]:not([data-variant="person-panel"]):not([data-variant="person-skill-entry"]),
      .accordion-item[data-depth="2"]:not([data-variant="person-panel"]):not([data-variant="person-skill-entry"])
    ) > .accordion-label-shell .accordion-title-row:has(> .drag-handle) {
      padding-left: 30px;
    }

    body.accordion-editor-ui .accordion-item[data-depth="2"]:not([data-variant="person-panel"]):not([data-variant="person-skill-entry"]) > .accordion-label-shell .accordion-title-row::before {
      content: "ENTRY";
      color: var(--color-accent-editor-label-level-2);
      font-size: 0.57rem;
      font-weight: 900;
      letter-spacing: 0.12em;
      line-height: 1;
    }

    body.accordion-editor-ui .accordion-item[data-variant^="explore-detail-"] > .accordion-label-shell .accordion-title-row,
    body.accordion-editor-ui .accordion-item[data-variant^="explore-detail-"] > .accordion-label-shell .accordion-controls {
      display: flex;
      align-items: center;
      gap: 7px;
      min-height: 32px;
      padding-top: 0;
      padding-bottom: 0;
      color: var(--color-text-editor);
      font-size: 0.74rem;
    }

    body.accordion-editor-ui .accordion-item[data-variant^="explore-detail-"] > .accordion-label-shell .accordion-title-row {
      padding-right: 42px;
    }

    body.accordion-editor-ui .accordion-item[data-variant^="explore-detail-"] > .accordion-label-shell .accordion-controls {
      padding-right: 0;
    }

    body.accordion-editor-ui .accordion-item[data-variant^="explore-detail-"] > .accordion-label-shell .accordion-title {
      color: inherit;
      font-size: 0.74rem;
      letter-spacing: 0.02em;
    }

    body.accordion-editor-ui .accordion-item[data-variant^="explore-detail-"] > .accordion-label-shell .accordion-title-row::before {
      display: flex;
      align-items: center;
      justify-content: center;
      align-self: stretch;
      box-sizing: border-box;
      flex: 0 0 64px;
      width: 64px;
      padding: 0;
      color: var(--color-text-on-command-surface);
      background: var(--color-surface-command);
      font-size: 0.57rem;
      font-weight: 900;
      letter-spacing: 0.09em;
    }

    body.accordion-editor-ui .accordion-item[data-variant="explore-detail-text"] > .accordion-label-shell .accordion-title-row::before {
      content: "TEXT";
    }

    body.accordion-editor-ui .accordion-item[data-variant="explore-detail-skill"] > .accordion-label-shell .accordion-title-row::before {
      content: "SKILL";
    }

    body.accordion-editor-ui .accordion-item[data-variant="explore-detail-sancheck"] > .accordion-label-shell .accordion-title-row::before {
      content: "SAN";
    }

    body.accordion-editor-ui .accordion-item[data-variant="explore-detail-handout"] > .accordion-label-shell .accordion-title-row::before {
      content: "INFO";
    }

    body.accordion-editor-ui .accordion-item[data-variant="person-panel"] {
      margin: 0;
      border: 0;
      border-radius: 0;
      background: transparent;
      overflow: visible;
      box-shadow: none;
    }

    body.accordion-editor-ui .accordion-item[data-variant="person-panel"] > .accordion-label-shell {
      min-height: 32px;
      padding: 0 14px;
      color: var(--color-text-editor);
    }

    body.accordion-editor-ui .accordion-item[data-variant="person-panel"] > .accordion-label-shell .accordion-title-row,
    body.accordion-editor-ui .accordion-item[data-variant="person-panel"] > .accordion-label-shell .accordion-controls {
      display: flex;
      align-items: center;
      gap: 7px;
      min-height: 32px;
      padding-top: 0;
      padding-bottom: 0;
      color: inherit;
      font-size: 0.74rem;
    }

    body.accordion-editor-ui .accordion-item[data-variant="person-panel"] > .accordion-label-shell .accordion-title-row {
      padding-right: 42px;
    }

    body.accordion-editor-ui .accordion-item[data-variant="person-panel"] > .accordion-label-shell .accordion-title {
      color: inherit;
      font-size: 0.74rem;
      letter-spacing: 0.02em;
    }

    body.accordion-editor-ui .accordion-item[data-variant="person-panel"] > .accordion-label-shell .accordion-controls {
      padding-right: 0;
    }

    body.accordion-editor-ui .accordion-item[data-variant="person-panel"] > .accordion-label-shell .accordion-title-row::before {
      display: flex;
      align-items: center;
      justify-content: center;
      align-self: stretch;
      box-sizing: border-box;
      flex: 0 0 64px;
      width: 64px;
      padding: 0;
      color: var(--color-text-on-command-surface);
      background: var(--color-surface-command);
      font-size: 0.57rem;
      font-weight: 900;
      letter-spacing: 0.09em;
    }

    body.accordion-editor-ui [data-character-panel="stats"] > .accordion-label-shell .accordion-title-row::before,
    body.accordion-editor-ui [data-prelude-npc-stats-panel] > .accordion-label-shell .accordion-title-row::before {
      content: "STATUS";
    }

    body.accordion-editor-ui [data-character-panel="attacks"] > .accordion-label-shell .accordion-title-row::before,
    body.accordion-editor-ui [data-prelude-npc-attacks-panel] > .accordion-label-shell .accordion-title-row::before {
      content: "SKILL";
    }

    body.accordion-editor-ui [data-character-panel="image"] > .accordion-label-shell .accordion-title-row::before,
    body.accordion-editor-ui [data-prelude-npc-image-panel] > .accordion-label-shell .accordion-title-row::before {
      content: "IMAGE";
    }

    body.accordion-editor-ui .accordion-item[data-variant="person-skill-entry"] {
      border: 0;
      border-radius: 0;
      background: transparent;
      overflow: visible;
    }

    body.accordion-editor-ui .accordion-item[data-variant="person-skill-entry"] > .accordion-label-shell {
      min-height: 28px;
      padding: 0 14px;
      color: var(--color-text-editor);
    }

    body.accordion-editor-ui .accordion-item[data-variant="person-skill-entry"] > .accordion-label-shell .accordion-title-row,
    body.accordion-editor-ui .accordion-item[data-variant="person-skill-entry"] > .accordion-label-shell .accordion-controls {
      min-height: 28px;
    }

    body.accordion-editor-ui .accordion-item[data-variant="person-skill-entry"] > .accordion-label-shell .accordion-title {
      color: inherit;
      font-size: var(--font-size-editor-label);
      font-weight: 700;
      letter-spacing: 0.02em;
    }

    body.accordion-editor-ui .accordion-item[data-variant="person-panel"] > .accordion-body,
    body.accordion-editor-ui .accordion-item[data-variant="person-skill-entry"] > .accordion-body {
      padding-top: 10px;
      background: transparent;
    }

    body.accordion-editor-ui .accordion-item[data-variant="person-skill-entry"] > .accordion-body > .field {
      margin-bottom: 0;
    }

    body.accordion-editor-ui .accordion-item > .accordion-body {
      grid-column: 1 / -1;
    }

    body.accordion-editor-ui .accordion-list[data-list-kind="children"] > .accordion-item:not([data-variant="person-panel"]):not([data-variant="person-skill-entry"]) > .accordion-label-shell + .accordion-body:not(.collapsed-body) > :first-child,
    body.accordion-editor-ui .accordion-list[data-list-kind="qa"] > .accordion-item:not([data-variant="person-panel"]):not([data-variant="person-skill-entry"]) > .accordion-label-shell + .accordion-body:not(.collapsed-body) > :first-child,
    body.accordion-editor-ui .accordion-list[data-list-kind="quote"] > .accordion-item:not([data-variant="person-panel"]):not([data-variant="person-skill-entry"]) > .accordion-label-shell + .accordion-body:not(.collapsed-body) > :first-child,
    body.accordion-editor-ui .accordion-list[data-list-kind="choices"] > .accordion-item:not([data-variant="person-panel"]):not([data-variant="person-skill-entry"]) > .accordion-label-shell + .accordion-body:not(.collapsed-body) > :first-child,
    body.accordion-editor-ui .accordion-list[data-list-kind="ending"] > .accordion-item:not([data-variant="person-panel"]):not([data-variant="person-skill-entry"]) > .accordion-label-shell + .accordion-body:not(.collapsed-body) > :first-child,
    body.accordion-editor-ui .accordion-list[data-list-role="entry-list"]:not(.accordion-prelude-entry-list) > .accordion-item:not([data-variant="person-panel"]):not([data-variant="person-skill-entry"]) > .accordion-label-shell + .accordion-body:not(.collapsed-body) > :first-child,
    body.accordion-editor-ui .accordion-list[data-list-role="subcontent"] > .accordion-item:not([data-variant="person-panel"]):not([data-variant="person-skill-entry"]) > .accordion-label-shell + .accordion-body:not(.collapsed-body) > :first-child,
    body.accordion-editor-ui .accordion-list[data-list-kind="character-attack"] > .accordion-item:not([data-variant="person-panel"]):not([data-variant="person-skill-entry"]) > .accordion-label-shell + .accordion-body:not(.collapsed-body) > :first-child,
    body.accordion-editor-ui .accordion-list[data-list-kind="prelude-npc-attack"] > .accordion-item:not([data-variant="person-panel"]):not([data-variant="person-skill-entry"]) > .accordion-label-shell + .accordion-body:not(.collapsed-body) > :first-child,
    body.accordion-editor-ui .accordion-prelude-list > :first-child,
    body.accordion-editor-ui .accordion-prelude-entry > .accordion-label-shell + .accordion-body:not(.collapsed-body) > :first-child {
      margin-top: var(--accordion-body-first-gap);
    }

    body.accordion-editor-ui .accordion-item[data-editor-explore-detail-id] > .accordion-body > :last-child {
      margin-bottom: 0;
    }

    body.accordion-editor-ui .accordion-list[data-list-kind="qa"] > .accordion-item > .accordion-body > :last-child,
    body.accordion-editor-ui .accordion-list[data-list-kind="quote"] > .accordion-item > .accordion-body > :last-child,
    body.accordion-editor-ui .accordion-list[data-list-kind="choices"] > .accordion-item > .accordion-body > :last-child,
    body.accordion-editor-ui .accordion-list[data-list-kind="ending"] > .accordion-item > .accordion-body > :last-child {
      margin-bottom: 0;
    }

    .accordion-section-header + .accordion-body > :first-child {
      margin-top: var(--accordion-body-first-gap);
    }

    body.accordion-editor-ui .status-card {
      margin: 8px 0;
      padding: 0;
      overflow: visible;
      border: var(--border-width-base) solid var(--border-color-default);
      border-radius: var(--radius-lg);
      background: var(--color-surface-base);
    }

    body.accordion-editor-ui .status-card-title {
      font-weight: 800;
      color: var(--color-text-warm-muted);
      font-size: 0.98rem;
    }

    body.accordion-editor-ui .status-card .accordion-controls {
      margin: 0;
      padding-top: 12px;
      padding-bottom: 8px;
      padding-left: 12px;
      padding-right: 12px;
      border-bottom: var(--border-width-base) solid var(--border-color-default);
      align-items: center;
    }

    body.accordion-editor-ui .status-card .field label {
      display: none;
    }

    body.accordion-editor-ui .status-card input[type="text"] {
      border-radius: var(--radius-2xl);
      text-align: center;
      padding: 11px 12px;
      color: var(--color-text-warm-muted);
      background: var(--color-surface-base);
    }

    body.accordion-editor-ui .status-inline-list {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px 8px;
    }

    body.accordion-editor-ui .status-inline-row {
      display: grid;
      grid-template-columns: 42px 1px minmax(0, 1fr) 28px;
      gap: 6px;
      align-items: center;
      min-height: 32px;
      padding: 0;
      border: 0;
      border-radius: 0;
      background: transparent;
      color: var(--color-text-editor-muted);
    }

    body.accordion-editor-ui .status-inline-label {
      font-size: 0.72rem;
      font-weight: 800;
      color: var(--color-text-editor-muted);
      letter-spacing: 0.06em;
      line-height: 1.2;
      white-space: nowrap;
      text-align: right;
    }

    body.accordion-editor-ui .status-inline-separator {
      width: 1px;
      height: 16px;
      color: transparent;
      background: var(--color-accent-editor-label-level-2);
    }

    /* Prelude共通 */
    body.accordion-editor-ui .accordion-prelude-panel {
      display: block;
      margin: 10px -14px 0;
      padding: 0;
      border: 0;
      border-radius: 0;
      background: transparent;
      box-shadow: none;
    }

    /* PRELUDEパネル間は、追加行の余白ではなくパネル間隔だけでそろえる。 */
    body.accordion-editor-ui .accordion-prelude-panel + .accordion-prelude-panel {
      margin-top: 14px;
    }

    body.accordion-editor-ui .accordion-prelude-panel--special > .accordion-label-shell {
      --accordion-label-bg: var(--color-surface-editor-label-level-1);
      --accordion-label-accent: var(--color-accent-editor-label-level-1);
      --accordion-label-border: var(--color-border-editor-label-level-1);
      --accordion-label-accent-width: 4px;
      min-height: 40px;
      margin: 0;
      padding: 0 14px;
    }

    body.accordion-editor-ui .accordion-prelude-panel--special > .accordion-label-shell .accordion-title-row,
    body.accordion-editor-ui .accordion-prelude-panel--special > .accordion-label-shell .accordion-controls {
      min-height: 40px;
    }

    body.accordion-editor-ui .accordion-prelude-panel--special > .accordion-label-shell .accordion-title {
      color: inherit;
    }

    body.accordion-editor-ui .accordion-prelude-panel--special > .accordion-label-shell .accordion-title-row {
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      align-content: center;
      gap: 2px;
      padding-right: 12px;
    }

    body.accordion-editor-ui .accordion-item.accordion-prelude-panel.accordion-prelude-panel--special[data-depth="1"] > .accordion-label-shell .accordion-title-row::before {
      content: var(--prelude-panel-kind);
      color: var(--color-accent-editor-label-level-1);
      font-size: 0.57rem;
      font-weight: 900;
      letter-spacing: 0.12em;
      line-height: 1;
    }

    body.accordion-editor-ui .accordion-prelude-panel--npc { --prelude-panel-kind: "NPC"; }
    body.accordion-editor-ui .accordion-prelude-panel--ho { --prelude-panel-kind: "HANDOUT"; }
    body.accordion-editor-ui .accordion-prelude-panel--item { --prelude-panel-kind: "ITEM"; }

    body.accordion-editor-ui .accordion-prelude-panel--special > .accordion-body {
      padding: 0 14px;
      border-top: 0;
      background: transparent;
    }

    /* Preludeエントリーは、見出し・基本項目・内部パネルで同じ横方向の基準を使う。 */
    body.accordion-editor-ui .accordion-prelude-entry-list > .accordion-prelude-entry {
      padding: 0;
      overflow: visible;
      position: static;
    }

    /* Prelude個別例外 */

    body.accordion-editor-ui .prelude-item-empty {
      margin: 0;
      color: var(--color-text-muted);
    }

    .preview-article h1,
    .preview-article h2,
    .preview-article h3,
    .preview-subheading-heading,
    .preview-subheading2-heading {
      font-family: "Noto Sans JP", "Hiragino Sans", "Yu Gothic UI", sans-serif;
      letter-spacing: 0.02em;
    }

    .section-title {
      color: var(--color-text-primary);
      letter-spacing: 0.06em;
    }

    /* Sticky top toolbar */
    #topToolbar {
      position: sticky;
      top: 0;
      z-index: 1300;
      margin: 0 0 14px;
      gap: 7px;
      min-height: 58px;
      padding: 9px 12px 9px 16px;
      border: 0;
      border-radius: 0;
      outline: 0;
      background: linear-gradient(90deg, var(--color-surface-command), var(--color-surface-command-end));
      backdrop-filter: none;
      box-shadow: none;
    }

    #topToolbar::before {
      content: "";
      position: absolute;
      top: 0;
      bottom: 0;
      left: 0;
      width: 4px;
      background: var(--color-accent-interactive);
    }

    #topToolbar .button-tone-secondary {
      color: var(--color-command-text);
      border-color: var(--color-command-border);
      background: var(--color-overlay-command-surface-subtle);
    }

    #topToolbar .button-tone-secondary:hover,
    #topToolbar .button-tone-secondary:focus-visible {
      color: var(--color-text-on-accent-surface);
      border-color: var(--color-accent-interactive);
      background: var(--color-accent-interactive);
    }

    #topToolbar .button-tone-danger {
      color: var(--color-command-danger-text);
      border-color: var(--color-command-danger-border);
      background: var(--color-command-danger-surface);
    }

    #topToolbar .button-tone-danger:hover,
    #topToolbar .button-tone-danger:focus-visible {
      color: var(--color-text-on-solid);
      border-color: var(--color-danger-command-hover-border);
      background: var(--color-danger-command-hover-surface);
    }

    #topToolbar .toolbar-end-group {
      padding-left: 8px;
      border-left: 1px solid var(--color-command-divider);
    }

    .add-child-row .add-child-button,
    .add-child-row .button-role-scroll {
      color: var(--color-command-text);
      border-color: var(--color-command-border);
      background: var(--color-overlay-command-surface-subtle);
      box-shadow: none;
    }

    .add-child-row .add-child-button:hover,
    .add-child-row .add-child-button:focus-visible,
    .add-child-row .button-role-scroll:hover,
    .add-child-row .button-role-scroll:focus-visible {
      color: var(--color-text-on-accent-surface);
      border-color: var(--color-accent-interactive);
      background: var(--color-accent-interactive);
      box-shadow: none;
    }

    .preview-hero {
      position: relative;
      margin-bottom: 18px;
      padding: 0;
      border: var(--border-width-base) solid var(--color-border-preview-card-strong);
      overflow: hidden;
      background: var(--color-surface-base);
      border-radius: 0;
      box-shadow: var(--shadow-preview-hero);
    }

    .preview-hero.is-empty {
      box-shadow: none;
    }

    .preview-hero-body {
      padding: 14px 18px 17px;
      background: var(--color-surface-preview-hero);
    }

    .preview-hero-lead {
      color: var(--color-text-primary);
      line-height: 1.8;
    }

    .preview-hero-meta {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
      margin-top: 14px;
    }

    .preview-hero-chip {
      display: inline-flex;
      align-items: center;
      min-height: 2rem;
      padding: 0.32rem 0.8rem;
      border: 1px solid var(--color-border-control);
      border-radius: 0;
      background: var(--color-surface-control);
      color: var(--color-text-secondary);
      font-size: 0.82rem;
      font-weight: 800;
    }

    .preview-divider {
      width: min(72%, 320px);
      height: 4px;
      background: var(--color-border-default);
      border-radius: var(--radius-pill);
    }

    .preview-section > h2::after {
      content: none;
    }

    .preview-article h3,
    .preview-subheading-heading,
    .preview-subheading2-heading {
      font-family: "Noto Sans JP", "Hiragino Sans", "Yu Gothic UI", sans-serif;
      font-weight: 700;
    }

    .preview-article h1 {
      color: var(--color-text-primary);
      font-family: "Noto Sans JP", "Hiragino Sans", "Yu Gothic UI", sans-serif;
      font-weight: 500;
      letter-spacing: 0.1em;
    }

    .custom-select summary:focus-visible {
      border-color: var(--color-accent-interactive);
      box-shadow: inset 3px 0 0 var(--color-accent-interactive);
    }

    .preview-divider {
      height: 2px;
      background: repeating-linear-gradient(90deg, var(--color-text-primary) 0 14px, transparent 14px 22px);
    }

    /* Editor scroll stability */
    .app,
    .panel,
    .left,
    .editor-scroll-frame,
    .accordion-section,
    .accordion-item,
    .section-list,
    .meta-row,
    .add-child-row,
    .add-child-main,
    .toolbar,
    .toolbar-end-group,
    .mini-buttons,
    .field,
    .custom-select,
    .image-dropzone,
    .character-status-add,
    .character-grid,
    .qa-grid,
    .quote-grid {
      min-width: 0;
    }

    .editor-scroll-frame > * {
      max-width: 100%;
    }

    /* Toolbar layout stability */
    .toolbar-end-group,
    .add-child-row,
    .add-child-main {
      flex-wrap: wrap;
    }

    .toolbar > *,
    .mini-buttons > *,
    .toolbar-end-group > *,
    .add-child-row > *,
    .add-child-main > * {
      max-width: 100%;
    }

    .preview-character-skill-value:not(:empty)::before {
      content: "\\FF1A";
      margin-right: 0.1rem;
    }

    .preview-character-skill-main {
      flex: 1 1 auto;
      min-width: 0;
      max-width: 100%;
      display: block;
      color: var(--color-text-primary);
      font-family: "Noto Sans JP", "Yu Gothic UI", "Meiryo", sans-serif;
      font-size: var(--font-size-preview-label);
      font-weight: 800;
      line-height: 1.5;
      white-space: normal;
      overflow-wrap: anywhere;
      word-break: break-word;
    }

    .preview-character-skill-line {
      min-width: 0;
      flex-wrap: wrap;
      align-items: baseline;
      white-space: normal;
    }

    .preview-character-skill-name,
    .preview-character-skill-value,
    .preview-character-skill-note {
      min-width: 0;
      overflow-wrap: anywhere;
      word-break: break-word;
    }

    .preview-character-skill-name {
      flex: 1 1 auto;
      white-space: normal;
    }

    .preview-character-skill-value {
      flex: 0 0 auto;
      color: var(--color-text-muted);
      font-weight: 700;
      white-space: nowrap;
    }

    .preview-character-extra-item {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      align-items: baseline;
      gap: 6px;
    }

    .preview-character-skill-note {
      min-width: 0;
      max-width: 100%;
      margin-left: 0;
      color: var(--color-text-muted);
      font-size: var(--font-size-preview-label);
      font-weight: 500;
      line-height: 1.5;
      white-space: normal;
      overflow-wrap: anywhere;
      word-break: break-word;
      text-align: right;
    }

    .preview-character-skill-note::before {
      content: none;
    }

    .preview-character-extra-item.is-wrapped {
      grid-template-columns: minmax(0, 1fr);
      gap: 3px;
    }

    .preview-character-extra-item.is-wrapped .preview-character-skill-note {
      width: auto;
      text-align: left;
    }

    .preview-character-extra-item.is-wrapped .preview-character-skill-note::before {
      content: "\\88DC\\8DB3\\FF1A";
    }

    /* ========================================
       Responsive / Container Queries
    ======================================== */

    /* ===== Desktop / Narrow App Layout ===== */
    @media (max-width: 1080px) {
      .app {
        grid-template-columns: 1fr;
        height: auto;
        padding: 0;
      }

      .resize-handle {
        display: none;
      }

      .left {
        position: static;
        height: auto;
        overflow: visible;
      }

      .editor-scroll-frame {
        height: auto;
        overflow: visible;
        scrollbar-gutter: auto;
      }

      .right {
        padding: 18px 0;
        position: static;
        height: auto;
        min-height: 0;
        display: block;
        overflow: visible;
      }

      .preview-scroll-frame {
        height: auto;
        overflow: visible;
        scrollbar-gutter: auto;
      }

      .preview-fixed-head {
        position: relative;
        top: auto;
        min-width: 0;
      }

      .preview-fixed-head > .workspace-heading-content {
        margin-right: 0;
      }

      .preview-scroll-viewport {
        min-width: 0;
        padding: 0;
      }

      .preview-shell {
        grid-template-columns: 1fr;
        min-width: 0;
      }

      .preview-outline-spacer {
        display: none;
      }

      .preview-outline {
        display: none;
      }

      .preview-outline-panel {
        display: none;
      }

      .preview-article {
        padding: 18px;
      }

      .scenario-info-pair {
        grid-template-columns: 1fr;
      }

      .scenario-info-pair > .scenario-info-label,
      .scenario-info-pair > .scenario-info-value {
        border: 0;
      }

      .scenario-info-pair > :not(:last-child) {
        border-bottom: var(--border-width-thin) solid var(--color-border-control);
      }
    }

    /* ===== Tablet ===== */
    @media (max-width: 900px) {
      .status-inline-list {
        grid-template-columns: minmax(0, 1fr);
      }

      .prelude-ho-meta-grid {
        grid-template-columns: minmax(0, 1fr);
      }
    }

    /* ===== Mobile ===== */
    @media (max-width: 620px) {
      .app-shell-mainbar {
        gap: 8px;
        padding-inline: 12px;
      }

      .app-shell-location {
        padding-left: 8px;
      }

      .app-shell-context {
        display: none;
      }

      .app-shell-link {
        padding-inline: 8px;
      }

      .app-shell-actions {
        gap: 4px;
      }

      .app-shell-document-actions {
        gap: 3px;
        padding-right: 5px;
      }

      .app-shell-document-actions .toolbar-icon-button,
      .app-shell-theme-button {
        width: 30px;
        min-width: 30px;
        height: 30px;
      }

      .app-shell-actions .app-shell-link:last-child {
        display: none;
      }

    }

    @media (max-width: 480px) {
      .app-shell-mainbar {
        gap: 6px;
        padding-inline: 8px;
      }

      .app-shell-brand {
        font-size: 0.8rem;
        letter-spacing: 0.06em;
      }

      .app-shell-location {
        display: none;
      }

      .app-shell-actions .app-shell-link[href="home.html"] {
        display: none;
      }
    }

    @media (max-width: 760px) {
      #topToolbar .toolbar-end-group {
        order: 9;
      }

      #topToolbar,
      .preview-hero-body {
        padding-left: 14px;
        padding-right: 14px;
      }

      .preview-cover {
        height: 180px;
      }

      .preview-article h2 {
        font-size: 1.24rem;
      }
    }

    /* ===== Narrow Preview Panel ===== */
    @container (max-width: 720px) {
      .scenario-info-row,
      .scenario-info-pair {
        grid-template-columns: 1fr;
      }

      .scenario-info-row > .scenario-info-label,
      .scenario-info-row > .scenario-info-value,
      .scenario-info-pair > .scenario-info-label,
      .scenario-info-pair > .scenario-info-value {
        border: 0;
      }

      .scenario-info-row > :not(:last-child),
      .scenario-info-pair > :not(:last-child) {
        border-bottom: var(--border-width-thin) solid var(--color-border-control);
      }

      .preview-item-meta-row,
      .preview-item-effect {
        grid-template-columns: 1fr;
        gap: 6px;
      }

      .preview-character-extra-row.is-pair {
        grid-template-columns: 1fr;
      }

      .preview-character-skill-line {
        flex-direction: column;
        align-items: flex-start;
        gap: 4px;
        white-space: normal;
      }

      .preview-character-skill-value::before {
        content: "\\6210\\529F\\7387\\FF1A";
        margin-right: 0;
      }
    }
`;export{e as default};