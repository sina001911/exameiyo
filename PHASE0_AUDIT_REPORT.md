# گزارش مرحلۀ ۰ — ممیزی جامع پروژه EXAMEIYO

**تاریخ ممیزی:** ۱۳۹۵/۰۹/۰۵ (۲۰۲۶-۱۱-۲۶)  •  **مسیر:** `D:\exameiyo`  •  **مخزن منبع:** `https://github.com/heshengtao/exameow` (فork Ziel: `https://github.com/sina001911/exameiyo`)  •  **وضعیت:** scan فقط-خواندنی (هیچ فایلی تغییر نکرده است)

## ۱. روش‌بندی و فهرست ریتینگ‌ها

هر مورد در یکی از دسته‌های زیر قرار گرفته است:

| ریتینگ | معنای |
|--------|--------|
| **VERIFIED** | با بررسی کد منبع یا فایل پیکر‌سازی تأیید شده |
| **PARTIALLY IMPLEMENTED** | بخشی پیاده‌سازی شده، بخشぞ ناقص یا 기 없는 |
| **NOT IMPLEMENTED** | وجود ندارد |
| **BROKEN** | وجود دارد اما درست کار نمی‌کند / ناسازگار |
| **HYPOTHESIS** | فاقد شواهد کافی (بدون اجرا/Tست 확인) |

---

## ۲. خلاصه اجرایی

پروژه **Exameow** (نسخه싫 ۱.۷.۸ در فایل‌های پیکر‌سازی؛ AGENTS.md还 به ۱.۷.۷ اشاره دارد) یک تولیدکنندۀ پرسش‌آموزشی هوش مصنوعی است که بیش از ۱۰ قالب فایل را پارس می‌کند، ۵ نوع سوال تولید می‌کند، بانک سؤال و تمرین با tracking سوال اشتباه دارد، خروجی XLSX/CSV/Word (다가ore) دارد، relais امتحان آنلاین (کد ۶ رقمی، ۷ روز)، سرور MCP با ۲۸ ابزار، CLI exameow، و OTA موبایل را دارد.

پیش‌فرض‌های�mportant:

1. **پرسپاریず فارسی (fa) در هیچ کجای کد وجود ندارد.**lecture unterstützung RTL صرفاً برای زبان عربی (`dir='rtl'` وقتی locale `ar` است) داده شده است. فونت فارسی، عدد فارسی، تاریخ شمسی وجود ندارد. → **بزرگ‌ترین فاصلۀ محصول (Gap #1).**
2. **خروجی PDF وجود ندارد** (وورد و اکسل وجود دارد؛ CSV هم). → **Gap #2.**
3. **سیستم احراز هویت کاربری وجود ندارد** (רק رمز amministратор برای صفحه `/admin`، پیش‌فرض `pass`). → **Gap #3.**
4. **هیچ runnable تستی برای فرانت‌اند وجود ندارد** (فایل `.test.ts` هست اما رنر/اسکریپت تستی نیست) و وابستگی‌ها (`node_modules`) نصب نیستند. → **Gap #4.**
5. مخزن فعلاً **گیت‌.Repository نیست** (دایرکتوری `.git` وجود ندارد) — برای مرحله ۱۱ (Publish در GitHub) نیاز به `git init` و ثبتremote دارد (فقط با تأیید صریح کاربر).

---

## ۳. یافت‌ها به دسته‌بندی

### ۳.۱ ساختار مخزن و معماری — VERIFIED

ساختار یک مونو storing با pnpm workspace (فرانت‌اند + Workers) و Cargo workspace (Rust):

| دایرکتوری | محتوای کلی | وضعیت |
|-----------|------------|------|
| `frontend/` | SPA Vue ۳ + Vite + Pinia + Vue Router + Tailwind ( hash routing ) | VERIFIED |
| `packages/core` | ک雷ت `exameow-core`: پارس، کلاینت AI، تولید امتحان، خروجی، پیکربندی رمزنگاری‌شده | VERIFIED |
| `packages/server` | سرور Axum (رweitenرهای AI + relais امتحان + MCP) | VERIFIED |
| `packages/mcp` | سرور MCP (catalog.rs با ۲۸ ابزار، core_tools، bridge، HTTP) | VERIFIED |
| `packages/cli` | کلاینت MCP خفیف (`exameow`) | VERIFIED |
| `packages/shared` | تایپ‌ها TS (`@exameow/shared`) | VERIFIED |
| `src-tauri/` | پوسته Tauri v۲ (دسکتاپ + موبایل)، 명령ها، OTA، MCP host، مهارت‌ها | VERIFIED |
| `workers/` | Worker Cloudflare (Hono ۴.۷)، D1 relais، Maple فایل‌های export | VERIFIED |
| `scripts/` | poussea CF،ビルد CLI، چک OTA minShell، استارت simulating Android | VERIFIED |
| `skills/exameow/` | Skill है 벤در بسته‌شده (SKILL.md + references) | VERIFIED |
| `docs/superpowers/` | مستندات کمکی | VERIFIED |

معماری **سه بک‌اندِ قابل تعویض** با یک فرانت‌اند مشترک با صحت تأیید شد (`frontend/src/api/index.ts`-> bridge/http/cf مبتنی بر `isTauri()` / `isCloudflare()`). منطق’essential (پرس، پرامپت، خروجی) در دو زبان Rust و TS تکرار شده است — місьن러ذ parity نیاز دارد.

### ۳.۲ فناوری، وابستگی و نسخه — VERIFIED (با note نوسانی)

ستون‌گذاری فنی با AGENTS.md مطابقت دارد:
- فرانت‌اند: Vue ۳.۵٫۳۸، Vite ۸٫۰٫۱۶، Pinia ۳٫۰٫۴، Vue Router ۵٫۱٫۰، TypeScript ۶٫۰، Tailwind ۳٫۴٫۱۹
- دسکتاپ/موبایل: Tauri ۲٫۱۱ (plus plugins: dialog, fs, opener, process, updater, sharekit, screenrecord)
- سرور خود میزبانی: Axum (Rust)
- Serverless: Hono ۴٫۷ (Cloudflare Workers)
- core: exameow-core (Rust)

نسخه‌ها **(همharesh ۱.۷.۸، تا به جز AGENTS.md که ۱.۷.۷ می‌گوید)**:
- `package.json` ریشه: ۱.۷.۸
- `src-tauri/Cargo.toml`: ۱.۷.۸
- `src-tauri/tauri.conf.json`: ۱.۷.۸
- `packages/cli/Cargo.toml`: ۱.۷.۸
- `workers/package.json`: ۱.۷.۸
- `Cargo.lock`: `exameow` ۱.۷.۸ و `exameow-cli` ۱.۷.۸ (فقط دو ورودی، بدون جایگزینی سراسری — مطابق قوانین ریلیز)
- `frontend/package.json`: `0.0.0` (workspace package، نسخهgabe ندارد)
- `ota.json`: `minShell: 1.7.3`

**نکته:** AGENTS.md نسخه ۱.۷.۷ را Advertise می‌کند در حالی که همه فایل پیکر‌سازی ۱.۷.۸ند → مستندات sankchron نیستند (PARTIALLY در مستندسازی، ولی کد VERIFIED است ۱.۷.۸).

### ۳.۳ رابط کاربری، طراحی بصری و UX — VERIFIED (بسیار کامل؛ فارسی ندارد)

صفحات (به ازای هر views): Practice (تمرین)، Learn (هواش مصنوعی چت)، Generate (تولید)، Search (متن/عکس/پرداخت زنده/ screen record)، TakeExam، ManageResults، Mine (پش bene)، Config (تنظیمات AI)، MCP، CLI، Settings (سیستم، تم، Evans، OTA)، MyPublished، MyJoined، JoinedWrong، PracticeRecords، Privacy، Terms، Admin.

ویژances verviified شده:
- تم روشن/تاریک (`darkMode: 'class'` در tailwind، Palette Material You با.seed #1A6CFF)
- ۵ رنگ نقشه (blue, green, coral, purple, amber) + animation (ripple, shimmer, slide-up, fade-in, scale-in, spring-pop, pulse-subtle)
- Shell kids: TitleBar، WindowControls، AppShell، CookieBanner، LanguageDialog، UpdateDialog
- MarkdownRenderer با KaTeX/mhchem/highlight.js + DOMPurify، Mermaid (strict)
- ScratchPad (پ.readline)、窗口-capture overlay، AnswerFloat برای جستجوی تصویر
- دایلوگ‌های Publish/Join/Launch امتحان

میزان RTL: فقط آیکون‌هایseveral با کلاس `rtl:rotate-180` (بیشترین componenteها LTR باقی می‌مانند). سیستم `document.dir` فقط برای locale `ar` فعال است → **برای فارسی RTL جزئی است.**

### ۳.۴ پشتیبانی فارسی، RTL، فونت، عدد فارسی — NOT IMPLEMENTED

آماده‌سازی‌های موجود:
- فایل `frontend/src/i18n/locales.ts`: ۱۰ زبان (`zh`, `zh-TW`, `en`, `ja`, `ko`, `es`, `fr`, `de`, `ru`, `ar`) — **`fa` وجود ندارد.**
- RTL فقط وقتی `locale === 'ar'` (در `stores/i18n.ts:56`).
- `WORD_COPY` (wordExport.ts) و `EXPORT_LABELS`: تقلید برای `zh/zh-TW/en/ja/ko/es/fr/de/ru/ar` — **`fa` وجود ندارد.**
- فونت‌ها: Plus Jakarta Sans / Google Sans / Inter (بدون فونت فارسی).
- عدد فارسی و تاریخ شمسی: هیچplace نیست.

نتیجه: **به‌صورت کامل فارسی‌سازی نشده است.** برای برند EXAMEIYO باید locale `fa` افزوده شود، `dir='rtl'` برای فارسی، فونت فارسی (مثلاً Vazirmatn / Iran Sans)، اعداد فارسی و تاریخ شمسی در Borderهای مناسب.

### ۳.۵ بانک سؤال و مدیریت سوالها — VERIFIED

کامل در `stores/practice.ts` + `types.ts`:
- `QuestionBank { id, name, questions[], createdAt, source }`؛ source: `ai-generated`, `csv-import`, `xlsx-import`
- CRUD بانک (add/remove/get/update)، import CSV/XLSX با-smart column mapping و تصاویر (IndexedDB mediaStore)،normalize با `dataCompat.ts`
- فیلتر بر اساس lesson/chapter/difficulty/type (`PracticeFilter`)؛ generateMockQuestions برای امتحان شبیه‌سازی
- سوال‌های اشتباه: `stores/wrongQuestions.ts` (wrongCount, consecutiveCorrect >= 3 می‌زند، lastWrongAt, addedAt)؛ sorted view (count/time asc-desc)
- Previews import، تصاویر Rowe (100 مگابایت کل)

### ۳.۶ تولید سؤال با AI و تنظیمات مدل‌ها — VERIFIED

- `generate_exam` در `packages/core/src/exam/prompt.rs`: پرامپت سیستم + کاربر، batch/chunking (۳۲K کاراکتر، ≤۱۵ سوال در batch، type_counts، auto_chapter، chapter_names، custom_prompt، max_tokens)
- ۵ نوع سوال (single_choice, multi_choice, true_false, fill_blank, short_answer) + degrees easy/medium/hard
- `aiClient.ts` (TS) و `packages/core/src/ai/client.rs` (Rust): endpoint، api_key، model، max_tokens، temperature، reasoning_effort، retries، timeout
- Web search/fetch/crawl (tavily, deepseek, exa, firecrawl, bocha / jina) با ابزارهای چت
- answer_question / judge_answer / explain_question (Rust core + Workers routes)
- Config store: AES-256-GCM (ring)، `config.enc` + `key.bin` در دایرکتور配置 OS (macOS/Linux/Windows)، موبایل با `app_config_dir()` (fix issue #12)

### ۳.۷ ساخت امتحان و مدیریت امتحان‌ها — VERIFIED

فرانت‌اند: `GenerateView` با FileUploader، ParamForm (تعداد/نوع/سرعت/زبان/فصل/ompt اضافی)، پیش‌نمایش QuestionTable، ذخیره خودکار به بنك (saveGeneratedAsBank)، خروجی و Veröffentlichung.

### ۳.۸ پاسخنامه، تصحیح، نمره‌دهی و گزارش‌ها — VERIFIED

- تصحیح خودکار: objective questions (gradeTrueFalse / matchesFillBlank /Letters A-H) در `submitAnswer`؛ short answer با AI judge (`/api/judge` Core)
- wrong question tracking با قانون ۳ دفعات صحیح متوالی برای حذف از لیست
- `PracticeRecordsStore` (آمار، دقت، streak، روزهای فعال)
- امتحان‌های منتشرشده: `SubmitExamResponse { score, totalScore, correctCount, totalCount, pendingCount, graded[] }`
- Teacher dashboard: `AdminView` با گزارش‌ها، تغییر توکن، حذف/بازسازی امتحان

### ۳.۹ خروجی Word / PDF / Excel — جزئی

| فرمت | وضعیت | شواهد |
|------|-------|-------|
| **Excel (XLSX)** | VERIFIED | `packages/core/src/export/xlsx.rs` (ZIP+XML دستی)، `workers/src/export.ts` (`generateXlsxBuffer`)، frontend `xlsxWriter.ts`؛_LABELها�ванتی (types/difficulties)؛ تصاویر در XLSX |
| **CSV** | VERIFIED | `writer.rs` (Rust)، `generateCsvContent` (TS/Workers) |
| **Word (DOCX)** | VERIFIED (فرانت‌اند/تاریفی) | `wordExport.ts` (OOXML دستی ZIP+document.xml: امتحان + کلید پاسخ، RTL per locale، Font East Asia) + `save_to_downloads`/Tauri native fallback |
| **PDF** | **NOT IMPLEMENTED** | هیچ کد صادرکنندۀ PDF در `frontend/src/utils` و `workers/src` یافت نشد; PDF فقط قالب ورودی است (pdfParser) |

### ۳.۱۰ آزمون آنلاین و مدیریت شرکت‌کنندگان — VERIFIED

`packages/server/src/relay.rs` + `workers/src/relay.ts`:
- انتشار امتحان از بانک‌ها با عنوان، زمان شروع، مدت، تعداد سوال در هر نوع، نمره
- کد ۶ رقمی + لینک؛ دانش‌آموزان از هر مرورگر (بدون نصب)
- تایمر محلی + auto-submit، 진행 saving در رفرش
- نمرedingی سرور-side ( objective ) با نمایش پاسخ و تحلیل
- داشبورد معلم (`/admin`): nezet نتایج مرتب‌شده بر اساس نمر، drill-down برای سوال
- حذف امتحان (بلافاصله مسدود‌سازی + purge نتایج)
-反-abuse: ۲۰ انتشار در روز لكل IP؛ ≥۳ گزارش IP مستقل → تعلیق خودکار
- ۷ روز انقضا خودکار (cron در Workers، loop hourly در Axum)
- D1 برای Workers؛ SQLite برای Docker/Axum (`EXAM_DB_PATH`)

### ۳.۱۱ امنیت، احراز هویت، ذخیره‌سازی و حریم خصوصی — PARTIALLY IMPLEMENTED

| مورد | وضعیت | شواهد |
|------|-------|-------|
| رمزنگاری پیکربندی AI | VERIFIED | AES-256-GCM (ring)، `key.bin` (mode 600 روی unix) + `config.enc` |
| **احراز هویت کاربری** | **NOT IMPLEMENTED** | هیچ ثبت‌نام/ورود/session کاربر نیست؛ فقط `ADMIN_TOKEN` برای `/admin` (پیش‌فرض `pass` با اجبار تغییر) |
| محفظة API Key | VERIFIED | در کد/گیت/لاگ عمومی ذخیره نمی‌شود؛ `get_config` کلید را برنمی‌گرداند |
| MCP Auth | VERIFIED | loopback keyless؛ LAN/remote bearer token (constant-time compare، Origin/Host) |
| localStorage (بانک، تمرین، اشتباه، Config) | VERIFIED | کلیدها: exameow-banks, practice-session, wrong, questions, sourcefile |
| مسیر پیکربندی موبایل | VERIFIED | `app_config_dir()` + `set_config_root` (fix Android cache-dir issue #12) |
| CORS/Origin در Workers | VERIFIED | `originAllowed` + CORS layer |

### ۳.۱۲ نسخه دسکتاپ / موبایل / وب / Self-hosted — VERIFIED

- Tauri v۲: deb/appimage/dmg/msi/nsis، macOS私的API، Windows shim، macOS/镜кルاینت‌ها
- موبایل: Android/iOS (mobile_entry_point، OTA assets جایگزین، LAN میanıفault)
- وب/ Docker: `docker-compose.yml` (px ۳۴۳۴:۳۰۰۰، volumes exameow-data، MCP_ENABLED default true)
- Cloudflare Worker: wrangler.toml، migrations D1، scheduled cleanup
- CI: ۳ workflow (release-desktop.yml: linux x86_64/arm64, windows, macOS arm64/amd64; release-mobile.yml; release-docker.yml)، tetv on `v*` tags، GitHub Release پیش‌فرض draft (نیاز به `gh release edit --draft=false`)

### ۳.۱۳ وضعیت تست، Build و مشکلات فنی — PARTIALLY IMPLEMENTED

- **تست Rust:** `packages/core/tests/*.rs` (ai_options, ai_tests, config_root_override, config_tests, exam_tests, export_tests, parser_tests) وجود دارند؛ AGENTS.md ادعا می‌کند "No test suite exists" که **دقیق نیست** (تست‌های Rust وجود دارد اما رنر Frontend نیست).
- **تست Frontend:** فایل‌های `.test.ts` (export, chapters, dataCompat, importParser, practiceFilter, questionMetadata) وجود دارند اما **هیچ vite.config تست/رunner (vitest) و اسکریپت `test` در package.json وجود ندارد** → NOT IMPLEMENTED برای رنر تست فرانت‌اند.
- **ABI:** `node_modules` در `frontend/` نصب نیست (build/type-check/runnable نیست قبل از `pnpm install` که نیاز به شبکه دارد).
- **رست:** toolchain نصب است (`cargo 1.98.1`، `rustc`)، اما `cargo build` هنوز اجرا نشده (HYPOTHESIS状態 build Rust).
- **CI:** workflowهای GitHub وجود دارد اما در این locus اجرا نشده‌اند (HYPOTHESIS).
- **Lint/Format:** بدون ESLint/rustfmt/clippy (preg AGENTS.md) — VERIFIED غیband.

### ۳.۱۴ مجوز پروژه و وابستگی‌ها — VERIFIED

- `LICENSE`: Apache-2.0 (تایید شده).
- `packages/cli/Cargo.toml`: `license = "Apache-2.0"`.
- `THIRD_PARTY_LICENSES.csv`: فهرست وابستگی‌های شخص ثالث وجود دارد.
- وابستگی جدید: هیچ-empty (همهٔ وابستگی‌ها در فایل‌های manifist هستند).

---

## ۴. فهرست فجورهای اصلی (Gaps) برای مرحله ۱+

| # | فاصلۀ | ریتینگ فعلی | اهمیت |
|---|-------|-----------|------|
| G1 | **پرسپاریず فارسی کامل** (locale fa، RTL، فونت فارسی، عدد فارسی، تاریخ شمسی) | NOT IMPLEMENTED | بحرانی (برند EXAMEIYO) |
| G2 | **خروجی PDF** (امتحان، پاسخنامه، کارنامه) | NOT IMPLEMENTED | بالا |
| G3 | **احراز هویت کاربری** (ثبت‌نام/ورود/سطوح دسترسی) | NOT IMPLEMENTED | بالا (امتحان آنلاین) |
| G4 | **رunner تست + CI تست** (فرانت‌اند vitest/اتまる) | PARTIAL / NOT | متوسط |
| G5 | **ساخت مخزن Git و آمادگی Publish** (git init، remote sina001911/exameiyo) | NOT (no .git) | بالا (مرحله ۱۱) |
| G6 | **تنجام نسخه‌ها** (AGENTS.md ۱.۷.۷ vs کد ۱.۷.۸) | PARTIAL | متوسط |
| G7 | **Build واقعی و تست مسیرهای کاربری** (node_modules ن_install، build Rust تأیید نشده) | HYPOTHESIS | بالا |

---

## ۵. نتیجه مرحلۀ ۰

پروژه Exameow پایه‌ی کد قوی، volled، و funcional دارد: architecture سه‌باکندی، parse ۱۰+ قالب، تولید پرسش با هوش مصنوعی (۵ نوع + batching)، بانک سؤال + تمرین + سوال اشتباه، خروجی Word/Excel/CSV، relais امتحان آنلاین (کد ۶ رقمی + داشبورد معلم)، MCP (۲۸ ابزار) + CLI + OTA موبایل، تم亮/تاریک، ۱۰ زبان و Jستجوی متن/عکس/پرده/كيةে.

**بزرگ‌ترین فرصت برای تبدیل آن به محصول EXAMEIYO مستقل:** فارسی‌سازی کامل (G1)، خروجی PDF (G2)، احراز هویت (G3)، calmando تست (G4)، و ثبت مخزن Git/ Publish (G5) — همه در محدوده `D:\exameiyo` قابل اجرا هستند و هیچUMN می‌بایسته به خارج از دایرکتوری دست نزده شود.

ممیزон restrict结束. من در انتظار **تأیید شروع عملیات پیاده‌سازی (مرحله ۱)** هستم؛ پس از تأیید، نقشه راه را نهایی می‌کنم و اقدام می‌کنم.

---

**منبع سỡد:** všetke findetها از روی inspektion کد منبع در `D:\exameiyo` (خون `AGENTS.md`, `package.json`×۵, `Cargo.lock`, `tauri.conf.json`, `ota.json`, `frontend/src/{api,stores,utils,views,i18n}/*`, `packages/{core,server,mcp,cli,shared}/*`, `src-tauri/src/lib.rs`, `workers/src/*.ts`, `*.github/workflows/*.yml`, `docker-compose.yml`, `LICENSE`, `README.md`) — بدون تغییر هیچ فایلی.