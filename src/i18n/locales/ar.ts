import type { TranslationDictionary } from '../types';
import { en } from './en';

/**
 * Arabic learning-content pack (UI chrome remains English via LanguageContext.uiT).
 * Neutral editorial wording only — no invented religious verses, Hadith, or rulings.
 */
export const ar: TranslationDictionary = {
  ...en,
  meta: {
    siteTitle: 'Towards Jannah — منصة تعليمية إسلامية',
    skipToContent: 'Skip to main content',
  },
  hero: {
    kicker: 'Towards Jannah',
    title: 'رحلة نحو السكينة والسلام.',
    taglineDraft: 'رحلة في العلم والإيمان والفهم.',
    mission: 'تعلّم الإسلام. استكشف القرآن الكريم. قوّي صلتك بالله.',
    primaryCta: 'Explore Quran',
    secondaryCta: 'Explore Islamic Library',
    principles: [
      'مصادر علمية موثوقة ومراجعة',
      'محتوى متعدد اللغات مع النص العربي الأصلي',
      'دخول مفتوح بدون الحاجة لتسجيل حساب',
    ],
    imageAlt: '',
  },
  reminders: {
    ...en.reminders,
    sectionLabel: 'تذكيرات يومية',
    sectionTitle: 'مساحات مخصصة للتأملات اليومية الموثقة',
    sectionIntro:
      'التزاماً بالدقة الشرعية، لا يتم توليد أي آيات أو أحاديث أو أدعية تلقائياً. تبقى كل مساحة فارغة حتى تُراجَع وتُعتمد من مختصين مؤهلين.',
    emptyStatusLabel: 'بانتظار المحتوى الموثق',
    reviewNote: 'قيد المراجعة من مختص شرعي ومعلم لغة عربية.',
    viewWorkflowAction: 'View review criteria',
    arabicLabel: 'النص العربي الأصلي (من اليمين إلى اليسار)',
  },
  quran: {
    ...en.quran,
    sectionLabel: 'القرآن الكريم',
    sectionTitle: 'اقرأ القرآن الكريم مع الترجمات الموثقة والتفسير',
    intro:
      'مساحة قراءة هادئة تضم جميع السور الـ 114 بالنص العثماني الكامل مع ترجمات معتمدة وتوضيحات قيد المراجعة العلمية.',
    arabicNote:
      'يُحفظ النص العربي الأصلي للقرآن الكريم دائماً بتشكيله الكامل وترتيب آياته الصحيح بغضّ النظر عن لغة التعلّم المختارة.',
    entries: {
      surahCollection: {
        title: 'مجموعة السور (114 سورة)',
        description: 'تصفح جميع السور بالترتيب العثماني مع النص العربي الكامل والتنقل السريع بين الآيات.',
        status: 'مستورد — قيد المراجعة',
      },
      translation: {
        title: 'الترجمات الموثقة',
        description: 'اختر ترجمة القرآن بشكل مستقل عن لغة التعلّم مع إسناد واضح لكل مترجم.',
        status: '4 طبعات متاحة',
      },
      tafseer: {
        title: 'التفسير والشرح',
        description: 'مساحة مخصصة للشروحات الموثقة للمبتدئين وللمستوى المتقدم بعد المراجعة العلمية.',
        status: 'لم يُضَف بعد',
      },
    },
  },
  library: {
    ...en.library,
    sectionLabel: 'المكتبة الإسلامية',
    sectionTitle: 'اكتشف المعرفة الإسلامية عبر أقسام منظّمة',
    intro:
      'تصفح الموضوعات الأساسية في القرآن والحديث والسنة والأدعية والعبادات والسيرة وقصص الأنبياء والتاريخ الإسلامي.',
    categories: {
      quran: {
        title: 'القرآن الكريم',
        description: 'فهرس السور، الترجمات المعتمدة، تعلّم القرآن، والتفسير.',
      },
      hadith: {
        title: 'الحديث النبوي',
        description: 'كتب الحديث المعتمدة، الموضوعات، ومبادئ التحقق والتصنيف.',
      },
      sunnah: {
        title: 'السنة النبوية',
        description: 'الآداب اليومية، الهدي النبوي في الحياة، ودليل السنة المنظّم.',
      },
      duasAdhkar: {
        title: 'الأدعية والأذكار',
        description: 'أدعية قرآنية ونبوية وأذكار الصباح والمساء والحالات المختلفة.',
      },
      salahWorship: {
        title: 'الصلاة والعبادات',
        description: 'أدلة منظّمة للوضوء والغسل والصلاة وأساسيات العبادة.',
      },
      seerah: {
        title: 'السيرة النبوية',
        description: 'دراسة منظّمة لسيرة النبي محمد ﷺ ومراحل الدعوة.',
      },
      islamicHistory: {
        title: 'التاريخ الإسلامي',
        description: 'محطات التاريخ الإسلامي والعلوم والحضارة بأسلوب تعليمي واضح.',
      },
      storiesProphets: {
        title: 'قصص الأنبياء',
        description: 'رحلات تعليمية تفاعلية مع المراجع القرآنية والدروس التربوية.',
      },
      storiesSahaba: {
        title: 'قصص الصحابة',
        description: 'سير الصحابة الكرام ودروسهم بمراجع موثوقة.',
      },
      ramadan: {
        title: 'رمضان',
        description: 'دليل رمضان ومرافق العبادات والليالي العشر الأواخر.',
      },
      jummah: {
        title: 'الجمعة',
        description: 'آداب يوم الجمعة والأذكار والمراجع الموثوقة.',
      },
      akhirah: {
        title: 'الآخرة',
        description: 'تأملات ودروس موثقة حول اليوم الآخر والاستعداد له.',
      },
      learningCentre: {
        title: 'مركز التعلّم',
        description: 'مسارات تعليمية للمبتدئين واختبارات ومصطلحات إسلامية.',
      },
    },
  },
  learning: {
    ...en.learning,
    sectionLabel: 'مركز التعلّم',
    sectionTitle: 'خطوات واضحة وهادئة للمبتدئين والعائلات',
    intro: 'دروس منظمة ومصطلحات موثقة وأنشطة تفاعلية تساعد على الفهم الهادئ والمستمر.',
  },
  collections: {
    ...en.collections,
    sectionLabel: 'مجموعات مختارة',
    sectionTitle: 'مسارات قراءة منظّمة حسب الموضوع',
    intro: 'انتقل مباشرة إلى مسارات التأسيس والعبادة والمواسم الإيمانية.',
  },
  about: {
    ...en.about,
    sectionLabel: 'عن Towards Jannah',
    sectionTitle: 'منصة تعليمية هادئة مبنية على الأمانة العلمية',
    lead: 'يهدف Towards Jannah إلى تقديم معرفة إسلامية موثوقة بلغة بسيطة وبيئة قراءة مريحة.',
    body: 'نحافظ على النص العربي الأصلي للقرآن الكريم، ونُميّز بين النصوص المعتمدة والمساحات التي تنتظر المراجعة العلمية، ولا نُنتج أحاديث أو تفاسير آلياً.',
    audienceHeading: 'لمن هذه المنصة؟',
    audiences: ['المبتدئون', 'الشباب واليافعون', 'الأسر', 'الباحثون عن مراجع موثوقة'],
    governanceHeading: 'معايير المراجعة العلمية',
    governanceBody: 'تخضع جميع المواد الدينية والترجمات والتفاسير للمراجعة قبل وسمها كمحتوى معتمد.',
    governanceStatus: 'بروتوكول المراجعة: نشط',
  },
  contact: {
    ...en.contact,
    sectionLabel: 'التواصل',
    sectionTitle: 'قنوات الملاحظات والمراجعة العلمية',
    intro: 'للاستفسارات العامة أو الملاحظات العلمية حول الترجمات والمراجع.',
  },
  libraryPage: {
    ...en.libraryPage,
    kicker: 'المكتبة الإسلامية',
    title: 'تصفح المعرفة الإسلامية المنظّمة',
    intro:
      'استكشف الفئات الرئيسية والفرعية مع إظهار واضح لحالة المراجعة العلمية وإسناد المصادر.',
  },
  quranSection: {
    ...en.quranSection,
    kicker: 'القرآن الكريم',
    title: 'القرآن الكريم (114 سورة)',
    intro:
      'اقرأ النص العربي العثماني الكامل مع إمكانية التبديل بين الترجمات الموثقة بشكل مستقل عن لغة التعلّم.',
  },
};
