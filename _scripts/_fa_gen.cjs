/**
 * Generate complete fa (Persian) locale and insert into locales.ts.
 * Writes _scripts/_fa_gen.cjs then runs it.
 */
const fs = require('fs');

// ── Helpers ─────────────────────────────────────────────────────────────────
function q(s) { return `'${s.replace(/\\/g,'\\\\').replace(/'/g,"\\'")}'`; }

// ── Complete 627-key Persian translation map ────────────────────────────────
const FA = {
  // Branding & nav
  appName:'اکزیمو',appSubtitle:'تولید سوال آزمون با هوش مصنوعی',
  navConfig:'تنظیمات',navGenerate:'تولید',navPreview:'پیش‌نمایش',navPractice:'تمرین',navSearch:'جستجو',navMine:'حساب من',
  btnBack:'بازگشت',btnStart:'شروع',
  // Colors
  accentBlue:'آبی',accentGreen:'سبز',accentCoral:'مرجانی',accentPurple:'بنفش',accentAmber:'کهربایی',
  // Theme
  themeLight:'روشن',themeDark:'تاریک',themeSystem:'سیستم',
  // Admin
  adminTitle:'مدیریت',adminLogin:'ورود مدیر',adminTokenPlaceholder:'توکن مدیریت را وارد کنید',
  adminNewToken:'تغییر توکن',adminNewTokenConfirm:'تأیید توکن جدید',adminChangeToken:'ذخیره توکن جدید',
  adminDeleteConfirm:'حذف نهایی',adminForceChange:'اجبار تغییر',adminTokenMismatch:'توکن نادرست است',
  adminReportCount:'گزارش‌ها ({n})',adminNoReports:'هنوز گزارشی ثبت نشده',adminRestore:'بازیابی',
  // CLI
  cliTitle:'خط فرمان (exameow)',cliHint:'دستور exameow یک کلاینت سبک MCP است. تماس‌های محلی بدون توکن کار می‌کنند؛ پس از اتصال می‌توانید از هر ترمینالی استفاده کنید.',
  cliMount:'اتصال examineow به ترمینال',cliState:'وضعیت اتصال',cliCommand:'دستور',
  cliBundled:'CLI داخلی',cliConflict:'دستور با همین نام وجود دارد',
  cliManual:'نصب دستی',cliFullPath:'مسیر کامل CLI',cliCopy:'کپی',cliCopied:'کپی شد',cliBusy:'در حال پردازش…',
  cliStateMissing:'اتصال ندارید',cliStateInstalled:'نصب شده',cliStateConflict:'چند نسخه نصب شده',
  cliStateSystem:'نصب سیستمی',cliStateUnsupported:'سیستم عامل پشتیبانی نمی‌شود',
  cliHintAppImage:'لینک را در ~/bin قرار دهید یا به PATH اضافه کنید',
  cliHintDevBuild:'پس از بیلد، فایل exe را در مسیر مناسب قرار دهید',
  cliHintNeedsManual:'ابتدا اپ را باز کنید تا cli-path نوشته شود',
  // Config
  configTitle:'تنظیمات هوش مصنوعی',configSubtitle:'API و مدل مورد نظر خود را تنظیم کنید',
  configSectionEndpoint:'نشانی API',configSectionAuth:'احراز هویت',configSectionModel:'مدل',
  configAiProvider:'ارائه‌دهنده',configCustomApi:'API سفارشی',configCustomApiDesc:'اتصال به هر API سازگار با OpenAI',
  configCfFree:'Cloudflare رایگان',configCfFreeDesc:'استفاده از مدل‌های رایگان Cloudflare',
  configServerAi:'سرور خودمیزبان',configServerAiDesc:'استفاده از تنظیمات سرور Docker/Axum',
  configApiUrl:'آدرس API',configApiKey:'کلید API',configSelectModel:'انتخاب مدل',
  configEnterModel:'شناسه مدل را وارد کنید',configFetchModels:'دریافت لیست مدل‌ها',
  configMaxTokens:'حداکثر توکن',configMaxTokensHint:'محدوده خروجی (برخی مدل‌ها پشتیبانی نمی‌کنند)',
  configTokenParameter:'پارامتر توکن',configTemperature:'دما',configOmitTemperature:'عدم ارسال دما',
  configReasoningEffort:'تلاش استدلال',configReasoningDefault:'پیش‌فرض',
  configExtraPrompt:'دستور اضافی',configExtraPromptHint:'دستور ویژه اولویت بالا',
  configRetries:'تعداد تلاش مجدد',configRetryHint:'در صورت خطا چند بار امتحان کند',
  configTimeout:'زمان انتظار (ثانیه)',
  configGroupOutput:'خروجی',configGroupSampling:'نمونه‌برداری',configGroupReliability:'پایداری',configGroupPrompt:'دستور',
  configAdvancedAI:'تنظیمات پیشرفته AI',configAdvancedAIHint:'مدیریت max_tokens، temperature و سایر پارامترها',
  configSave:'ذخیره',configSaved:'ذخیره شد ✓',configReady:'آماده هستید!',configReadyCta:'حالا سوال تولید کنید',
  // Search config
  configSearchTitle:'جستجوی وب',configSearchDesc:'فعال‌سازی جستجوی اینترنتی برای پاسخ‌دهی دقیق‌تر',
  configSearchEnable:'فعال کردن جستجو',configSearchProvider:'ارائه‌دهنده',
  configSearchTavily:'Tavily',configSearchDeepseek:'DeepSeek',
  configSearchApiKey:'کلید API',configSearchMaxResults:'حداکثر نتایج',
  configSearchTavilyHint:'جستجوی Tavily',configSearchDeepseekHint:'جستجوی DeepSeek (رایگان)',
  configSearchKeyRequired:'کلید الزامی است',configSearchKeyHint:'برای برخی ارائه‌دهندگان ضروری',
  configSearchGetKey:'دریافت کلید',
  configFetchTitle:'استخراج صفحه',configFetchDesc:'صفحات وب را بخوانید',
  configFetchProvider:'ارائه‌دهنده',configFetchMaxChars:'حداکثر کاراکتر',
  configFetchCrawlLimit:'حداکثر صفحه پیمایش',configFetchKeyOptional:'کلید اختیاری (jina بدون کلید کار می‌کند)',
  configFetchModels:'مدل‌ها',
  configToolsTitle:'ابزارها',configToolsEnable:'فعال‌سازی ابزارها',
  configToolsHint:'ابزارهای جستجو و استخراج محتوا',configToolsMaxRounds:'حداکثر دور ابزار',
  // Cookie
  cookieBannerText:'این برنامه از localStorage برای ذخیره داده‌های محلی استفاده می‌کند. اطلاعات شخصی به سرور منتقل نمی‌شود.',
  cookieBannerLearnMore:'اطلاعات بیشتر',cookieBannerAccept:'می‌پذیرم',
  // Difficulty
  diffEasy:'آسان',diffMedium:'متوسط',diffHard:'سخت',
  // Generate
  genTitle:'تولید سوال',genSubtitle:'سوالات آزمون خود را بسازید',
  genSelectFile:'انتخاب فایل',genFileHint:'DOCX، PDF، PPTX، HTML، EPUB، ODT، CSV/XLSX، عکس و فایل متنی پشتیبانی می‌شوند',
  genFileSelected:'فایل انتخاب شد',genGenerateBtn:'تولید سوال',genGenerating:'در حال تولید…',genCancel:'لغو',
  genQuestionTypes:'انواع سوال',genQuestions:'تعداد سوالات',genDifficulty:'سطح دشواری',
  genLanguage:'زبان خروجی',genTopic:'موضوع',genTopicPlaceholder:'فیلتر موضوعی (اختیاری)...',
  genSubject:'موضوع',genSubjectPlaceholder:'مثلاً ریاضی، فیزیک...',genExtraPrompt:'دستور اضافی',
  genExtraPromptPlaceholder:'دستور ویژه (اختیاری)...',
  genAutoChapter:'برچسب‌گذاری فصل خودکار',genAutoChapterHint:'عنوان فصل‌ها را از متن استخراج و به سوالات اختصاص دهد',
  genProgressParsing:'در حال تحلیل فایل...',genProgressParsingPdfPage:'تحلیل صفحه PDF ({page})...',
  genProgressGeneratingBatch:'تولید دسته {current}/{total}...',genProgressComplete:'تکمیل شد',
  genProgressCancelled:'لغو شد',genRetrying:'تلاش مجدد دسته {current}/{total}...',
  genErrorNoText:'متنی از فایل استخراج نشد',genErrorReadFile:'خواندن فایل ناموفق بود',
  genErrorReason:'علت خطا',genErrorDetailsTitle:'جزئیات خطا',genErrorDetailsHint:'این موارد را در گزارش مشکل ارسال کنید',
  genCopyDetails:'کپی جزئیات',genDetailsCopied:'کپی شد',
  genAllFailedTitle:'تولید ناموفق',genAllFailedBody:'هیچ سوالی تولید نشد. لطفاً فایل یا متن منبع را بررسی کنید.',
  genShortfallTitle:'تولید ناقص',genShortfallBody:'تعداد مورد انتظار: {expected} | تولید شده: {got}',
  genTakePhoto:'عکس',
  // Join exam
  joinDialogTitle:'ورود به آزمون',joinCodeLabel:'کد آزمون',joinNameLabel:'نام شما',joinConfirm:'وارد شوید',
  joinedReenter:'دوباره وارد شوید',joinedNotSubmitted:'ارسال نشده',joinedViewResult:'مشاهده نتیجه',
  joinedViewWrong:'سوالات اشتباه',joinedWrongTitle:'سوالات اشتباه',joinedEmpty:'هنوز در آزمونی شرکت نکرده‌اید',
  joinedNoWrong:'سوال اشتباهی در آزمون‌های اخیر ندارید',
  langEn:'English',langZh:'فارسی',
  // Launch exam
  launchTitle:'ایجاد آزمون',launchExamSettings:'تنظیمات آزمون',launchSelectBanks:'بانک‌ها را انتخاب کنید',
  launchNoBanks:'هیچ بانکی انتخاب نشده',launchPoints:'امتیاز هر سوال',launchTotal:'کل امتیاز',
  launchTypeCounts:'تعداد هر نوع',launchExamDownloadWord:'دانلود Word',launchExamDownloadWordExact:'دانلود {n} فایل',
  launchErrorNoQuestions:'هیچ سوالی در بانک وجود ندارد',launchExamDefaultTitle:'آزمون_اکزیمو',
  // Learn
  learnTitle:'یادگیری',learnModeTitle:'یادگیری با هوش مصنوعی',learnModeDesc:'با هوش مصنوعی سوال بپرسید و یاد بگیرید',
  learnPlaceholderAsk:'سوال خود را بپرسید...',learnPlaceholderAnswer:'پاسخ خود را بنویسید...',
  learnAskAi:'پرسش از هوش مصنوعی',learnComposerHint:'سوال یا موضوع خود را بنویسید...',
  learnSend:'ارسال',learnStop:'توقف',learnThinking:'در حال فکر کردن...',
  learnSearching:'در حال جستجو…',learnRestart:'شروع دوباره',learnQuestionLabel:'سوال',learnDeepThinking:'تفکر عمیق',
  learnNeedLlmTitle:'نیاز به تنظیمات',learnNeedLlmDesc:'اتصال به API هوش مصنوعی الزامی است',
  learnNeedLlmCta:'تنظیم API',
  learnSearchTipTitle:'فعال‌سازی جستجو',learnSearchTipDesc:'جستجوی آنلاین می‌تواند پاسخ‌های دقیق‌تری بدهد',
  learnSearchTipDismiss:'رد',learnSearchTipCta:'می‌فهمم',learnSearchChip:'جستجوی AI',
  learnSearchFailed:'جستجو ناموفق بود',
  learnToolSearching:'جستجو...',learnToolSearched:'نتایج یافت شد',learnToolFetching:'در حال دریافت...',
  learnToolFetched:'صفحه دریافت شد',learnToolCrawling:'در حال پیمایش...',learnToolCrawled:'پیمایش شد',
  learnToolFailed:'خطا',learnToolFallback:'پاسخ پایه',learnWebSearch:'جستجوی وب',
  // Manage results
  manageTitle:'نتایج آزمون',manageLiveHint:'نتایج به‌روز هستند',manageNoResults:'هنوز پاسخی ثبت نشده',
  manageRefresh:'به‌روزرسانی',manageUnauthorized:'توکن نادرست',
  manageColName:'نام',manageColScore:'نمره',manageColCorrect:'صحیح',manageColDuration:'مدت',manageColTime:'زمان',
  // MCP
  mcpTitle:'MCP / دسترسی هوش مصنوعی',mcpEnable:'اجازه کنترل اکزیمو توسط هوش مصنوعی',
  mcpEnableHint:'هر کلاینت هوش مصنوعی می‌تواند بانک سؤال را بخواند، سوال تولید کند، تمرین کند و آزمون منتشر کند',
  mcpPort:'پورت',mcpLan:'اجازه دسترسی شبکه محلی',mcpLanHint:'دستگاه‌های دیگر روی شبکه می‌توانند متصل شوند. رمز را مخفی نگه دارید.',
  mcpToken:'رمز دسترسی',mcpShowToken:'نمایش',mcpHideToken:'مخفی',mcpCopy:'کپی',mcpCopied:'کپی شد',
  mcpRegenerate:'تولد مجدد',mcpEndpoint:'آدرس MCP',mcpClients:'کلاینت‌های متصل',mcpBridge:'نشست اپ',
  mcpConnected:'متصل',mcpDisconnected:'قطع',mcpCopyCommand:'کپی دستور اتصال',mcpSecurityHint:'رمز کنترل کامل می‌دهد — هرگز آن را به اشتراک نگذارید.',
  mcpInstallTitle:'دستور اتصال برای هوش مصنوعی',mcpInstallHint:'متن زیر را کپی و در هر کلاینت هوش مصنوعی بچسبانید تا به‌طور خودکار متصل شود.',
  mcpInstallPrompt:'به سرور MCP اکزیمو متصل شوید: از انتقال Streamable HTTP استفاده کنید، نام examineow و آدرس {endpoint}. {auth}\\nسپس tools/list را فراخوانی کنید.',
  mcpAuthNone:'این آدرس محلی است و نیازی به احراز هویت ندارد.',
  mcpAuthBearer:'هدر Authorization: Bearer {token} ارسال کنید.',
  mineMcpDesc:'دسترسی MCP و دستور نصب هوش مصنوعی',mineCliDesc:'اتصال دستورات examineow به ترمینال',
  // Media / misc
  mdCopied:'کپی شد',mdCopy:'کپی متن',mdDiagramFailed:'خطا در رسم نمودار',
  mediaCsvOmitted:'تصاویر در CSV حذف شدند',mediaExportMissing:'تصویر موجود نیست',
  mediaImportCount:'{n} تصویر',mediaImportDropped:'{n} تصویر حذف شد',mediaMissing:'تصویر گم شده',
  mediaPublishUnsupported:'انتشار تصویر در Cloudflare پشتیبانی نمی‌شود',
  // Mine
  mineTitle:'حساب من',mineSubtitle:'تنظیمات و ابزارهای پیشرفته',
  mineAIConfig:'تنظیمات AI',mineAIConfigDesc:'پیکربندی API و مدل هوش مصنوعی',
  minePublished:'آزمون‌های منتشرشده',minePublishedDesc:'آزمون‌هایی که منتشر کرده‌اید',
  mineJoined:'آزمون‌های شرکتی',mineJoinedDesc:'آزمون‌هایی که در آن‌ها شرکت کرده‌اید',
  mineRecords:'رکوردهای تمرینی',mineRecordsDesc:'آمار و عملکرد تمرین',
  mineSettings:'تنظیمات سیستم',mineSettingsDesc:'زبان، تم و بروزرسانی',
  // OTA
  otaBuiltin:'نسخه داخلی',otaCheckUpdate:'بررسی بروزرسانی',otaChecking:'در حال بررسی...',
  otaCurrentBundle:'نسخه فعلی',otaUpToDate:'بروز است',otaStaged:'آماده نصب',
  otaFailed:'خطا در دانلود',otaShellTooOld:'نسخه پوشش قدیمی است',
  // Practice
  practiceTitle:'تمرین',practiceSubtitle:'بانک سؤال خود را انتخاب کنید',
  practiceSelectBank:'بانک سؤال',practiceStartBtn:'شروع تمرین',practiceSelectModeTitle:'حالت تمرین را انتخاب کنید',
  practiceModeSequential:'ترتیبی',practiceModeSequentialDesc:'سوالات به ترتیب',
  practiceModeRandom:'تصادفی',practiceModeRandomDesc:'سوالات و گزینه‌ها مخلوط شوند',
  practiceModeMock:'امتحان شبیه‌ساز',practiceModeMockDesc:'آزمون زمان‌دار با تعداد ثابت',
  practiceModeExam:'امتحان',practiceModeFlashcard:'فلش‌کارت',
  practiceMockConfigTitle:'تنظیمات آزمون',practiceMockCounts:'تعداد هر نوع',practiceMockTypes:'انواع سوال',
  practiceMockGenerate:'تولید آزمون',practiceMockInvalidCount:'تعداد نامعتبر',
  practiceMockCountExceedsAvailable:'تعداد بیش از موجودی بانک',practiceMockConfigAdjusted:'تنظیمات تعدیل شد',
  practiceFilterTitle:'فیلتر',practiceFilterSubject:'مبحث',practiceFilterChapter:'فصل',
  practiceFilterDifficulty:'دشواری',practiceFilterTypes:'انواع',practiceFilterAll:'همه',
  practiceFilterEmpty:'فیلتر خالی شد',practiceFilterCount:'{n} سوال',practiceFilterUnmarked:'بدون برچسب',
  practiceAvailableQuestions:'سوالات موجود',practiceConfiguredQuestions:'تنظیم شده',
  practiceAddFile:'افزودن فایل',practiceChooseFile:'انتخاب فایل',practiceRemoveFile:'حذف',
  practiceFileHint:'فایل‌ها',practiceFileCount:'{n} فایل',practiceMultiFileHint:'چند فایل مجاز است',
  practiceImportBtn:'وارد کردن',practiceImportDialogTitle:'وارد کردن فایل',
  practiceImportCsv:'CSV',practiceImportExcel:'Excel',practiceImportSuccess:'وارد شد',
  practiceImportFail:'خطا در واردات',practiceImportParsing:'در حال تجزیه...',practiceImportPreview:'پیش‌نمایش',
  practiceImportConfirm:'تأیید واردات',practiceImportCount:'{n} سوال',
  practiceImportColStem:'متن سوال',practiceImportColType:'نوع',practiceImportColAnswer:'پاسخ',
  practiceImportColAnalysis:'تحلیل',practiceImportColSubject:'موضوع',practiceImportColChapter:'فصل',
  practiceMapTitle:'نگاشت ستون‌ها',practiceMapHint:'ستون هر بخش را مشخص کنید',
  practiceMapRequired:'الزامی',practiceMapNone:'نادیده',practiceMapApply:'اعمال',
  practiceMapSplitPreview:'پیش‌نمایش تقسیم',practiceMapCombinedColumn:'ستون ترکیبی',
  practiceMapFieldCombined:'ساخته',practiceMapFieldOptions:'گزینه‌ها',
  practiceMapDelimiter:'جداساز',practiceMapDelimiterAuto:'خودکار',practiceMapMultiColumn:'چند ستونه',
  practiceDownloadTemplate:'دانلود قالب',
  practiceExportBank:'خروجی',practiceExportWord:'Word',
  practiceDeleteBank:'حذف بانک',practiceDeleteConfirm:'اعلام حذف',
  practiceDoneCount:'{n} سوال حل شد',
  practiceProgress:'پیشرفت',practiceQuestionCount:'تعداد سوال',
  practiceQuestionUnit:'سوال',practiceQuestionUnitOnly:'فقط سوال',
  practiceAnsweredCount:'{n} پاسخ داده',
  practiceUnanswered:'پاسخ داده نشده',practiceUnansweredCount:'{n} پاسخ',practiceUnansweredShort:'پاسخ‌دهی نکرده',
  practiceCorrect:'صحیح',practiceIncorrect:'غلط',practiceAccuracy:'دقت',
  practiceClickToSubmit:'برای ارسال کلیک کنید',practiceConfirmAnswer:'تأیید پاسخ',
  practiceSubmitBtn:'ارسال',practiceSubmitConfirm:'ارسال؟',practiceSubmitConfirmMsg:'آیا مطمئن هستید؟',
  practiceSubmitAuto:'ارسال خودکار',practiceSubmitAutoHint:'پس از اتمام زمان',practiceSubmitting:'در حال ارسال...',
  practiceSubmitFailed:'ارسال ناموفق',
  practiceNextBtn:'بعدی',practicePrevBtn:'قبلی',
  practiceContinue:'ادامه',practiceContinuePractice:'ادامه تمرین',
  practiceScore:'نمره',practiceElapsed:'مدت',practiceMinutes:'دقیقه',practiceSeconds:'ثانیه',
  practiceResultTitle:'نتیجه تمرین',
  practiceRevealAnswer:'نمایش پاسخ',practiceRevealHint:'پاسخ نمایش داده شود',
  practiceAnswerSheet:'پاسخنامه',
  practiceReviewTitle:'مرور سوال',practiceReviewQuestion:'سوال',practiceReviewYourAnswer:'پاسخ شما',
  practiceReviewCorrectAnswer:'پاسخ صحیح',practiceReviewAnalysis:'تحلیل',practiceReviewEmptyAnalysis:'تحلیل وجود ندارد',
  practiceSaveAsBank:'ذخیره در بانک',practiceSavedAsBank:'ذخیره شد',
  practiceClear:'پاک کردن',practiceClearAll:'پاک کردن همه',
  practiceClearRecords:'پاک کردن رکوردها',practiceClearRecordsMsg:'تمام رکوردهای تمرین پاک می‌شود',
  practiceClearProgress:'پاک کردن پیشرفت',practiceClearProgressMsg:'پیشرفت این بانک پاک می‌شود',
  practiceEmptyTitle:'هیچ بانکی نیست',practiceEmptyHint:'ابتدا سوال تولید کنید یا فایل وارد کنید',
  practiceEnterBank:'بانک سؤال را وارد کنید',practiceBackToBanks:'بازگشت به بانک‌ها',
  practiceSourceAI:'تولید هوش مصنوعی',practiceSourceImport:'وارد شده',
  practiceAiJudge:'تصحیح هوشمند',practiceAiJudgeHint:'با هوش مصنوعی تصحیح شود',
  practiceAiJudging:'در حال تصحیح...',practiceAiExplain:'توضیح',
  practiceAiExplaining:'در حال توضیح...',practiceAiFeedback:'بازخورد',
  practiceAiRegenerate:'تولید مجدد',
  practiceSelfCheck:'خودارزیابی',practiceSelfCheckHint:'پاسخ صحیح یا غلط؟',
  practiceSelfCheckCorrect:'صحیح',practiceSelfCheckWrong:'غلط',
  practiceRegradeHint:'تصحیح مجدد دستی',
  practiceCorrectAdvancing:'در حال رفتن به بعدی…',
  practiceInputAnswer:'پاسخ خود را وارد کنید',practiceInputAnswerShort:'پاسخ کوتاه…',
  practiceUnchaptered:'بدون فصل',practiceChapterImportHint:'ستون فصل در CSV/XLSX تشخیص داده شد',
  practiceUnknownBank:'بانک ناشناخته',
  practiceQuestionGone:'سوال حذف شده است',
  presetNow:'همین حالا',presetIn1Hour:'۱ ساعت دیگر',presetTomorrow8:'فردا ۸ صبح',
  wrongModeTitle:'سوالات اشتباه',wrongModeDesc:'تمرکز بر سوالات اشتباه',
  wrongQuestionsBtn:'سوالات اشتباه',wrongQuestionsManage:'مدیریت',
  wrongCount:'تعداد اشتباه',wrongTimesCount:'{n} بار اشتباه',
  wrongNoWrong:'هیچ سوال اشتباهی وجود ندارد',
  wrongManagerTitle:'مدیریت سوالات اشتباه',wrongManagerEmpty:'لیست خالی',
  wrongAutoRemoved:'حذف خودکار بعد از ۳ پاسخ صحیح متوالی',wrongRemoved:'حذف شد',
  wrongSortTitle:'مرتب‌سازی',wrongSortCountDesc:'بیشترین اشتباه',wrongSortCountAsc:'کمترین اشتباه',
  wrongSortTimeDesc:'آخرین اشتباه',wrongSortTimeAsc:'اولین اشتباه',
  wrongClearBtn:'پاک کردن',wrongClearConfirm:'اعلام پاک‌سازی',wrongClearConfirmMsg:'تمام سوالات اشتباه پاک می‌شوند',
  // Preview
  previewTitle:'پیش‌نمایش',previewSubtitle:'سوالات تولید شده',previewSubtitleEmpty:'هنوز سوالی تولید نشده',
  previewQuestionCount:'{n} سوال',previewNewBatch:'دسته جدید',previewGotoGenerate:'به تولید بروید',
  previewExportShare:'اشتراک',previewExportCsv:'CSV',previewExportSaved:'ذخیره شد',
  previewEmptyTitle:'لیست خالی',previewEmptyText:'ابتدا سوال تولید کنید',
  // Privacy/Terms
  privacyTitle:'حریم خصوصی',termsTitle:'شرایط استفاده',
  // Publish exam
  pubDialogTitle:'انتشار آزمون',pubFieldTitle:'عنوان آزمون',pubFieldTitlePlaceholder:'عنوان آزمون را وارد کنید',
  pubFieldStart:'زمان شروع',pubFieldDuration:'مدت (دقیقه)',
  pubConfirm:'انتشار',pubPublish:'انتشار',pubPublishing:'در حال انتشار...',
  pubSuccessTitle:'آزمون منتشر شد',pubCodeLabel:'کد آزمون',pubExamLink:'لینک آزمون',pubJoin:'ورود',
  pubManageLinkLabel:'مدیریت نتایج',pubMyPublished:'آزمون‌های منتشرشده',
  pubCancel:'لغو',pubClose:'بستن',pubViewResults:'مشاهده نتایج',
  pubDeleteRecord:'حذف رکورد',pubDeleteConfirm:'اعلام حذف',
  pubErrorInvalid:'کد نامعتبر',pubRateLimited:'محدودیت انتشار روزانه',
  pubCopied:'کپی شد',pubCopy:'کپی',
  publishedEmpty:'هنوز آزمونی منتشر نکرده‌اید',
  // Records
  recordsTotal:'مجموع',recordsAccuracy:'دقت',recordsStreak:'راندمان',recordsActiveDays:'روزهای فعال',
  recordsTodayAccuracy:'دقت امروز',recordsTrend:'روند',recordsTrendCount:'تعداد سوالات',
  recordsTrendAccuracy:'دقت روند',recordsTypeDist:'توزیع انواع',
  recordsLess:'کاهش',recordsMore:'افزایش',recordsDayTooltip:'{date}: {count} سوال',
  // Report
  reportBtn:'گزارش',reportDialogTitle:'گزارش تخلف',reportReasonPlaceholder:'دلیل تخلف را شرح دهید...',
  reportSubmit:'ارسال گزارش',reportThanks:'از گزارش شما سپاسگزاریم',
  // Scratchpad
  scratchpadTitle:'تخته یادداشت',scratchpadOpen:'باز کردن تخته',scratchpadClose:'بستن',
  scratchpadPen:'قلم',scratchpadEraser:'پاک‌کن',scratchpadUndo:'بازگردانی',scratchpadClear:'پاک کردن',
  scratchpadHint:'برای یادداشت سریع استفاده کنید',
  // Search
  searchTitle:'جستجو',searchSubtitle:'بانک سؤال خود را جستجو کنید',
  searchInputPlaceholder:'سوال یا عبارت را تایپ کنید...',
  searchModeText:'جستجوی متنی',searchModeTextDesc:'جستجو بر اساس متن',
  searchModePhoto:'جستجوی تصویری',searchModePhotoDesc:'عکس یا اسکن سوال',
  searchModeCameraLive:'دوربین زنده',searchModeCameraLiveDesc:'نشان دادن به دوربین',
  searchModeScreenRecord:'ضبط صفحه',searchModeScreenRecordDesc:'نشان دادن به صفحه نمایش',
  searchAllBanks:'همه بانک‌ها',searchBankScope:'محدوده بانک',searchMatchScope:'محدوده تطابق',
  searchMatchStem:'متن سوال',searchMatchStemOptions:'شامل گزینه‌ها',
  searchExactMatches:'تطابق دقیق',searchFuzzyMatches:'تطابق تقریبی',
  searchSimilarity:'شباهت',searchResultCount:'{n} نتیجه',
  searchNoResults:'نتیجه‌ای یافت نشد',searchNoResultsHint:'عبارت دیگری جستجو کنید',
  searchNoBanks:'هیچ بانکی وجود ندارد',searchNotConfigured:'پیکربندی نشده',searchNotSupported:'پشتیبانی نمی‌شود',
  searchAskAI:'پرسش از AI',searchAiThinking:'در حال فکر کردن AI...',
  searchHideAnalysis:'مخفی کردن تحلیل',searchShowAnalysis:'نمایش تحلیل',
  searchGotoConfig:'رفتن به تنظیمات',searchRetry:'تلاش مجدد',searchComingSoon:'به‌زودی...',
  searchCancel:'لغو',
  searchPhotoTake:'عکس',searchPhotoUpload:'آپلود',searchPhotoDropHint:'عکس را رها کنید',
  searchPhotoEmpty:'عکسی نیست',searchPhotoLoadingModel:'در حال بارگذاری مدل OCR…',
  searchPhotoRecognizing:'در حال تشخیص...',searchPhotoReselect:'تغییر عکس',
  searchScreenRecordStart:'شروع',searchScreenRecordStop:'توقف',searchScreenRecordPause:'مکث',
  searchScreenRecordResume:'ادامه',searchScreenRecordPaused:'مکث',
  searchScreenRecordAdjust:'تنظیم قاب',searchScreenRecordAdjustHint:'قاب را تنظیم کنید',
  searchScreenRecordCollapse:'جمع',searchScreenRecordExit:'خروج',searchScreenRecordAnswer:'پاسخ',
  searchScreenRecordLoading:'در حال بارگذاری…',searchScreenRecordNoMatch:'تطابقی یافت نشد',
  searchScreenRecordNotSupported:'پشتیبانی نمی‌شود',
  searchScreenRecordOverlayPerm:'مجوز لایه',searchScreenRecordProjectionDenied:'پرتاب رد شد',
  searchScreenRecordScreenPerm:'مجوز ضبط صفحه',searchScreenRecordDesc:'ثبت صفحه',
  searchCameraLiveStart:'شروع',searchCameraLivePause:'مکث',searchCameraLiveResume:'ادامه',
  searchCameraLivePausedLabel:'مکث',searchCameraLiveExit:'خروج',
  searchCameraLiveOpenSettings:'تنظیمات',searchCameraLivePermissionDenied:'مجوز دوربین رد شد',
  searchCameraLiveNoMatch:'تطابقی نیست',searchCameraLiveStartFailed:'شروع ناموفق',
  searchTypeFilter:'فیلتر نوع',searchSettings:'تنظیمات',
  selectAll:'انتخاب همه',selectClear:'پاک کردن',selectSearch:'جستجو',
  selectSelected:'انتخاب شده',selectNoMatch:'تطابقی نیست',
  // Settings
  settingsTitle:'تنظیمات سیستم',settingsLanguage:'زبان',settingsTheme:'تم',
  settingsAccentColor:'رنگ تأکیدی',settingsCurrentVersion:'نسخه فعلی',settingsUpdate:'بروزرسانی',
  // Table headers
  tableNum:'#',tableQuestion:'سوال',tableType:'نوع',tableOptions:'گزینه‌ها',tableAnswer:'پاسخ',tableAnalysis:'تحلیل',
  // Type names
  typeSingle:'تستی',typeMulti:'چندگزینه‌ای',typeTrueFalse:'درست/نادرست',typeFillBlank:'جای خالی',typeShortAnswer:'تشریحی',
  // Take exam
  takeLoading:'در حال بارگذاری…',takeNotFound:'آزمون یافت نشد',takeNotStarted:'هنوز شروع نشده',
  takeEnded:'پایان یافته',takeReported:'گزارش شده',takeAlreadySubmitted:'قبلاً ارسال شده',
  takePendingReview:'در انتظار مرور',takePendingShort:'مرور',
  takeEnterName:'نام خود را وارد کنید',takeScore:'نمره',takeTimeLeft:'زمان باقیمانده',
  takeSubmit:'ارسال',takeSubmitConfirm:'ارسال نهایی؟',takeSubmitFailed:'ارسال ناموفق',
  takeSubmitting:'در حال ارسال…',takeCorrectAnswer:'پاسخ صحیح',takeYourAnswer:'پاسخ شما',
  takeUnanswered:'پاسخ نداده',takeBackHome:'بازگشت به خانه',
  practiceQuestions:'سوالات',practiceSettingsSummary:'خلاصه تنظیمات',practiceRetryBtn:'تلاش مجدد',practiceWrongPractice:'تمرین سوالات اشتباه',practiceCancel:'لغو',practiceRemoveWrong:'حذف از لیست اشتباه',practiceLangZh:'فارسی',practiceLangEn:'انگلیسی',selectSelectAll:'انتخاب همه',pubLaunch:'ایجاد آزمون',

  // Update dialog
  updateAvailableTitle:'بروزرسانی موجود',updateAvailableBody:'نسخه جدیدی در دسترس است',
  updateCheckBtn:'بررسی بروزرسانی',updateDownloading:'در حال دانلود…',
  updateReady:'آماده نصب',updateRestart:'راه‌اندازی مجدد',updateFailed:'خطا در بروزرسانی',
  updateLater:'بعداً',updateNow:'اکنون',updateUpToDate:'بروز است',
};

console.log(`FA keys: ${Object.keys(FA).length}`);

// Verify no missing keys
const locContent = fs.readFileSync('frontend/src/i18n/locales.ts','utf8');
const enMatch = locContent.match(/^export const en: LocaleMessages = \{(.*?)^\}/ms);
const allKeys = [...new Set((enMatch[1]||'').match(/^\s+([a-zA-Z][a-zA-Z0-9_]+)\s*:/gm)||[])].map(s=>s.trim().replace(/:$/,''));
const missing = allKeys.filter(k => !(k in FA));
if (missing.length) {
  console.error('MISSING:', missing.length, missing.join(', '));
  process.exit(1);
}
console.log(`All ${allKeys.length} keys covered.`);

// Build fa block
const lines = ['export const fa: LocaleMessages = {'];
for (const k of allKeys) {
  lines.push(`  ${k}: ${q(FA[k])},`);
}
lines.push('}');
const faBlock = lines.join('\n');

// Insert BEFORE SUPPORTED_LOCALES
const slIdx = locContent.indexOf('\nexport const SUPPORTED_LOCALES');
if (slIdx === -1) { console.error('SUPPORTED_LOCALES not found'); process.exit(1); }
let out = locContent.slice(0, slIdx) + '\n\n' + faBlock + '\n' + locContent.slice(slIdx);
console.log('Inserted fa at', slIdx);

// Update Locale type
out = out.replace(
  "export type Locale = 'zh' | 'zh-TW' | 'en' | 'ja' | 'ko' | 'es' | 'fr' | 'de' | 'ru' | 'ar'",
  "export type Locale = 'zh' | 'zh-TW' | 'en' | 'ja' | 'ko' | 'es' | 'fr' | 'de' | 'ru' | 'ar' | 'fa'"
);
console.log('Updated Locale type');

// Add fa to SUPPORTED_LOCALES
out = out.replace(
  "{ code: 'ar', name: 'Arabic', nativeName: 'العربية' },",
  "{ code: 'ar', name: 'Arabic', nativeName: 'العربية' },\n  { code: 'fa', name: 'Persian', nativeName: 'فارسی' },"
);
console.log('Added fa to SUPPORTED_LOCALES');

fs.writeFileSync('frontend/src/i18n/locales.ts', out, 'utf8');
console.log('Wrote locales.ts:', out.length, 'chars');
