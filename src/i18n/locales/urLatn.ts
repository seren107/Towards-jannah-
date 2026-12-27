import type { TranslationDictionary } from '../types';

export const urLatn: TranslationDictionary = {
  meta: {
    siteTitle: 'Towards Jannah — Islami Taleemi Platform',
    skipToContent: 'Asal mazmoon par jayein',
  },
  nav: {
    home: 'Home',
    library: 'Islamic Library',
    about: 'Hamare Baare Mein',
    contact: 'Raabta',
    search: 'Talash',
    searchPlaceholder: 'Library categories, Quran sections, ya learning topics talash karein…',
    language: 'Zaban',
    switchToLight: 'Light theme lagayein',
    switchToDark: 'Dark theme lagayein',
    openMenu: 'Navigation menu kholein',
    closeMenu: 'Navigation menu band karein',
  },
  hero: {
    kicker: 'Towards Jannah',
    title: 'Sukoon ki taraf aik safar.',
    taglineDraft: 'Ilm, imaan aur samajh ka aik safar.',
    mission:
      'Islam seekhein. Quran explore karein. Allah se apna rishta mazboot karein.',
    primaryCta: 'Quran Explore Karein',
    secondaryCta: 'Islamic Library Dekhein',
    principles: [
      'Ulama se tasdeeq shuda hawala jaat',
      'Asal Arabi matn ke saath muta-addid zabanain',
      'Koi account zaroori nahi',
    ],
    imageAlt: '',
  },
  reminders: {
    sectionLabel: 'Rozana Yaad-dahani',
    sectionTitle: 'Tasdeeq shuda rozana mawad ke liye makhsoos jagah',
    sectionIntro:
      'Islami durustagi ke sakht usool ke tehat koi bhi aayat, hadees, dua ya transliteration khud se nahi likhi gayi hai. Har hissa tab tak khali rahega jab tak mustanad ulama aur Arabi ustad iski tasdeeq na kar dein.',
    emptyStatusLabel: 'Tasdeeq shuda mawad ka intezar',
    reviewNote: 'Mustanad aalim-e-deen aur Arabi ustad ki manzoori abhi baaqi hai.',
    viewWorkflowAction: 'Tasdeeq ka tariqa dekhein',
    arabicLabel: 'Asal Arabi matn ki jagah (RTL)',
    items: {
      quranVerse: {
        title: 'Rozana Quran Aayat',
        label: 'Quran',
        arabicSlotHeading: 'Asal Arabi matn yahan shamil hoga',
        arabicSlotNote: 'Tasdeeq shuda Arabi aayat yahan daayen se baayen (RTL) aayegi.',
        translationSlotNote: 'Manzoor shuda tarjuma aur tafseer tasdeeq ke baad shamil ki jayegi.',
        referenceSlotNote: 'Surah aur aayat ka hawala tasdeeq ka muntazir hai.',
      },
      hadith: {
        title: 'Rozana Sahih Hadees',
        label: 'Hadees',
        arabicSlotHeading: 'Asal Arabi matn yahan shamil hoga',
        arabicSlotNote: 'Tasdeeq shuda Arabi riwayat yahan daayen se baayen (RTL) aayegi.',
        translationSlotNote: 'Manzoor shuda tarjuma tasdeeq ka muntazir hai.',
        referenceSlotNote: 'Kitab aur hawala tasdeeq ke baad darj hoga.',
      },
      dua: {
        title: 'Rozana Dua',
        label: 'Dua',
        arabicSlotHeading: 'Asal Arabi matn yahan shamil hoga',
        arabicSlotNote: 'Tasdeeq shuda Arabi alfaaz aeraab ke saath yahan shamil honge.',
        translationSlotNote: 'Tasdeeq shuda talaffuz aur tarjuma baaqi hai.',
        referenceSlotNote: 'Mustanad hawala tasdeeq ka muntazir hai.',
      },
      sunnah: {
        title: 'Rozana Sunnah',
        label: 'Sunnah',
        arabicSlotHeading: 'Asal Arabi matn yahan shamil hoga',
        arabicSlotNote: 'Zaroorat ke mutabiq mutaalliqa Arabi matn yahan hoga.',
        translationSlotNote: 'Amali rehnumai ulama ki tasdeeq ke baad shamil hogi.',
        referenceSlotNote: 'Bunyaadi hawala tasdeeq ka muntazir hai.',
      },
    },
  },
  quran: {
    sectionLabel: 'Quran Explore Karein',
    sectionTitle: 'Quran mutala ke liye aik pur-sukoon gosha',
    intro:
      'Safai, aasani aur asal Arabi matn ke ahtiram ke saath tarteeb diya gaya. Aainda marahil mein har zaban mein tarjume aur tafseer ke saath asal Arabi matn hamesha dastiyab rahega.',
    arabicNote:
      'Jab tasdeeq shuda nuskhay shamil honge to asal Arabi matn har zaban ke saath barqarar rahega.',
    imageAlt:
      'Khidki ke paas narm dhoop mein lakdi ke rehal par khuli saada kitaab aur bahar zaitoon ke darakht',
    entries: {
      surahCollection: {
        title: 'Surahon ki Fehrist',
        description: 'Saaf Arabi display aur mutala-dost typography ke saath Surahon ki tarteeb.',
        status: 'Aainda marhale ke liye tayar',
      },
      translation: {
        title: 'Tarjuma',
        description: 'English, Roman Urdu, Urdu aur Hindi mein mustanad aur hawala-shuda tarajim.',
        status: 'Manzoor shuda zariyon ka intezar',
      },
      tafseer: {
        title: 'Tafseer',
        description: 'Ilmi manhaj ki manzoori ke baad aasan aur baa-hawala tashreeh.',
        status: 'Ulama ki tasdeeq ka muntazir',
      },
    },
  },
  library: {
    sectionLabel: 'Islamic Library',
    sectionTitle: 'Mutala ke terah bunyadi shobay',
    intro:
      'Towards Jannah library ka mansooba-band dhancha dekhein. Har card marhala 1 ka placeholder hai aur aainda marahil mein ismein tasdeeq shuda mawad shamil hoga.',
    filters: {
      all: 'Tamam Shobay',
      scriptureWorship: 'Kitaab o Ibaadat',
      historyStories: 'Tareekh o Waqiaat',
      guidanceStudy: 'Rehnumai o Taleem',
    },
    plannedLabel: 'Jald aa raha hai',
    categories: {
      quran: {
        title: 'Quran',
        description: 'Tilawat, tasdeeq shuda tarajim aur ibtidai mutala rehnumai.',
      },
      hadith: {
        title: 'Hadees',
        description: 'Mustanad riwayaat sahih darja-bandi aur hawalon ke saath.',
      },
      sunnah: {
        title: 'Sunnah',
        description: 'Rozmarra nabawi tareeqe qabil-e-aitmad hawalon ke saath.',
      },
      duasAdhkar: {
        title: 'Duain aur Azkar',
        description: 'Arabi matn aur ustad se tasdeeq shuda talaffuz ke saath.',
      },
      salahWorship: {
        title: 'Namaz aur Ibaadat',
        description: 'Rozana namaz aur bunyadi ibadaat ki qadam ba qadam rehnumai.',
      },
      seerah: {
        title: 'Seerat',
        description: 'Mustanad zariyon se seerat-un-nabi ka munazzam mutala.',
      },
      islamicHistory: {
        title: 'Islami Tareekh',
        description: 'Mukhtalif adwaar ka mutawazin aur baa-hawala jaiza.',
      },
      storiesProphets: {
        title: 'Anbiya ke Qissay',
        description: 'Khandanon aur naujawanon ke liye mustanad waqiaat.',
      },
      storiesSahaba: {
        title: 'Sahaba ke Qissay',
        description: 'Kirdar aur khidmat ko ujagar karne wale tasdeeq shuda halaat.',
      },
      ramadan: {
        title: 'Ramadan',
        description: 'Tayari ki rehnumai, mutala aur khandani mamoolat.',
      },
      jummah: {
        title: 'Jummah',
        description: 'Jummah ki rehnumai aur tasdeeq shuda aadaab.',
      },
      akhirah: {
        title: 'Aakhirah',
        description: 'Mustanad matn ki roshni mein aakhirat par ghor-o-fikr.',
      },
      learningCentre: {
        title: 'Learning Centre',
        description: 'Courses, sawal-jawab, quizzes aur download hone wale notes.',
      },
    },
  },
  learning: {
    sectionLabel: 'Learning Centre',
    sectionTitle: 'Naye seekhne walon ke liye munazzam raaste',
    intro:
      'Chahe aap bilkul ibtida se shuru kar rahe hon ya ghar mein mutala ka nizam banana chahte hon, aainda marahil mein bina shor aur bina laazmi account ke aasan courses shamil kiye jayenge.',
    imageAlt:
      'Sabz baagh ki khidki ke paas lakdi ki mez par safaid notebooks aur chai ka cup',
    plannedLabel: 'Mansooba-band hissa',
    items: {
      beginnerCourses: {
        title: 'Ibtidai Courses',
        description: 'Naye mutaaliin, naujawanon aur khandanon ke liye qadam ba qadam bunyad.',
      },
      islamicQa: {
        title: 'Islami Sawal o Jawab',
        description: 'Rozmarra sawalon ke saaf aur ulama se tasdeeq shuda jawab.',
      },
      quizzes: {
        title: 'Taleemi Quizzes',
        description: 'Apni samajh ko mazboot karne ke liye aasan aur pur-sukoon mashqain.',
      },
      resources: {
        title: 'Downloadable Taleemi Mawad',
        description: 'Ghar aur class ke liye saada print hone wale study guides aur worksheets.',
      },
    },
  },
  collections: {
    sectionLabel: 'Muntakhab Majmooay',
    sectionTitle: 'Aainda ishaat ke liye tayar khaas mauzuaat',
    intro:
      'Yeh khaas hisse tasdeeq mukammal hone par marboot mazameen, mausami rehnuma aur khandani mutala guides ko yakja karenge.',
    plannedLabel: 'Intezami placeholder',
    geometricImageAlt:
      'Pathar ki jaali daar khidki se aati hui dhoop aur ivory deewar par khoobsurat geometric saaye',
    natureImageAlt: 'Subah ki dhund mein zaitoon ke baagh aur pur-sukoon pahadi manzar',
    items: {
      foundations: {
        kicker: 'Majmooa 01',
        title: 'Bunyadi Mutala',
        description: 'Naye seekhne walon ke liye zaroori aur tasdeeq shuda bunyadi mauzuaat.',
      },
      seasonal: {
        kicker: 'Majmooa 02',
        title: 'Mausami Ibaadat Guides',
        description: 'Islami saal ke aham mauqon ke mutabiq rehnuma kitabein.',
      },
      family: {
        kicker: 'Majmooa 03',
        title: 'Khandani Taleemi Silsila',
        description: 'Walidain aur naujawanon ke mushtarka mutale ke liye tarteeb diya gaya.',
      },
    },
  },
  about: {
    sectionLabel: 'Towards Jannah ke Baare Mein',
    sectionTitle: 'Pur-sukoon mutala aur bharosemand ilm ke liye banaya gaya',
    lead:
      'Towards Jannah aik muta-addid zabanon wala Islami taleemi mansooba hai jis ka maqsad ishtiharat, shor aur laazmi account ke baghair ilm seekhne ka aik saaf mahaul dena hai.',
    body:
      'Marhala 1 ka har faisla aainda ki zimmedarana tausee ke liye bunyad rakhta hai: tasdeeq shuda mawad ka tadreeji izafa, har zaban mein asal Arabi matn ki hifazat, aur nai zabanon ki shamil karne ki salahiyat.',
    audienceHeading: 'Kin ke liye banaya gaya',
    audiences: ['Naye seekhne wale', 'Naujawan', 'Youth', 'Khandan'],
    governanceHeading: 'Ilmi Manhaj ki Haisiyat',
    governanceBody:
      'Hatmi ilmi tasdeeq ka tariqa-e-kaar abhi manzoori ka muntazir aur tabdeel karne ke qabil hai. Kisi bhi mazhabi mawad ki ishaat se pehle mustanad aalim-e-deen aur Arabi ustad ki tasdeeq zaroori hai.',
    governanceStatus: 'Ilmi manhaj: Manzoori baaqi (configurable)',
  },
  contact: {
    sectionLabel: 'Raabta',
    sectionTitle: 'Muraasilat aur tasdeeqi raabta',
    intro:
      'Paigham bhejne ka live nizam hifazati intizamaat ke saath aainda marhale mein chalu hoga. Is homepage par koi zaati maloomat jama nahi ki ja rahi.',
    statusNote: 'Placeholder — Marhala 1 mein live form faal nahi hai.',
    channels: {
      general: {
        title: 'Aam Raabta',
        detail: 'Platform ki behtari, accessibility aur zabanon ki tajweezain.',
      },
      scholarly: {
        title: 'Ilmi Tasdeeq',
        detail: 'Hawala jaat, ilmi manhaj aur mawad ki jaanch ke mutaalliq raabta.',
      },
      arabic: {
        title: 'Arabi Zaban ki Jaanch',
        detail: 'Arabi rasm-ul-khat aur talaffuz ke mayar ke mutaalliq mashwaray.',
      },
    },
  },
  footer: {
    tagline: 'Ilm, imaan aur samajh ka aik safar.',
    navigationHeading: 'Rahnumai',
    informationHeading: 'Maloomat',
    privacyPolicy: 'Privacy Policy',
    scholarlyStandards: 'Ilmi Tasdeeq ke Usool',
    copyright: '© 2026 Towards Jannah. Marhala 1 Bunyad.',
    phaseNotice: 'Taleemi mawad ki jaghain ilmi tasdeeq tak jaan-boojh kar khali rakhi gayi hain.',
  },
  searchModal: {
    title: 'Marhala 1 Directory Talash Karein',
    description: 'Sections, mansooba-band library categories, Quran aur learning hisse talash karein.',
    noResults: 'Aap ki talash se mutabiq koi nateeja nahi mila.',
    clearQuery: 'Talash saaf karein',
    resultsCount: 'nataij',
    groups: {
      quran: 'Quran Explore',
      library: 'Islamic Library',
      learning: 'Learning Centre',
      collections: 'Muntakhab Majmooay',
      reminders: 'Rozana Yaad-dahani',
    },
  },
  drawer: {
    close: 'Band karein',
    phaseLabel: 'Marhala 1 Placeholder',
    placeholderHeading: 'Yeh mawad abhi shaya nahi kiya gaya',
    scholarlyRequirementTitle: 'Ulama ki Tasdeeq Zaroori Hai',
    scholarlyRequirementBody:
      'Koi bhi farzi mazhabi matn, hukm ya hawala shamil nahi kiya jata. Ishaat se pehle mustanad aalim-e-deen ki manzoori laazmi hai.',
    arabicRequirementTitle: 'Arabi aur Talaffuz ki Jaanch',
    arabicRequirementBody:
      'Tamam asal Arabi matn, aeraab aur Roman talaffuz ki tasdeeq maahir Arabi ustad se karwai jayegi.',
    privacyTitle: 'Privacy Policy (Marhala 1 Placeholder)',
    privacyBody: [
      'Towards Jannah mein koi user registration ya profile zaroori nahi hai.',
      'Kisi qisam ke ishtiharat, tracking ya teesre fareeq ke analytics istemal nahi kiye jaate.',
      'Aap ki theme aur zaban ki pasand sirf aap ke browser ke local storage mein mehfooz rehti hai.',
      'Aainda kisi form ya ikhtiyari account se pehle mukammal qanooni policy shaya ki jayegi.',
    ],
    standardsTitle: 'Ilmi Tasdeeq ke Usool (Configurable)',
    standardsBody: [
      'Ilmi manhaj ki haisiyat: Manzoori baaqi.',
      'Koi bhi man-ghadat aayat, dua, transliteration, hadees, hawala ya fatwa qabil-e-qubool nahi.',
      'Har zaban ke saath asal Arabi matn barqarar rakha jayega.',
      'Kisi gumshuda tarjume ki jagah khud se mazhabi alfaaz nahi likhe jayenge.',
    ],
    plannedScopeLabel: 'Mansooba-band Hissa',
  },
  libraryPage: {
    kicker: 'Marhala 2 · Islamic Library',
    title: 'Islamic Library Explore Karein',
    intro:
      'Baarah bunyadi shobon aur un ke zaili hisson ki aik pur-sukoon aur munazzam fehrist. Har section aainda tasdeeq shuda mawad ke liye tayar hai — baghair kisi man-ghadat mazhabi matn ke.',
    openFullLibrary: 'Mukammal Islamic Library kholein',
    searchLabel: 'Library directory talash karein',
    searchPlaceholder: 'Categories, subcategories ya dastiyab unwan talash karein…',
    searchScopeNote:
      'Search abhi sirf 12 bunyadi categories aur un ki subcategories ko cover karta hai. Mazhabi mawad abhi shamil nahi kiya gaya.',
    suggestionsLabel: 'Aam talash',
    clearSearch: 'Talash saaf karein',
    resultsHeading: 'Talash ke nataij',
    noResultsTitle: 'Koi mutabiq category ya subcategory nahi mili',
    noResultsBody:
      'Aap ki talash se koi entry nahi mili. Yaad rahe ke Quran, Hadith, Tafseer aur Dua ka mawad abhi shamil nahi kiya gaya.',
    categoryGroupLabel: 'Bunyaadi Shobay',
    subcategoryGroupLabel: 'Zaili Shobay',
    contentGroupLabel: 'Tasdeeq shuda mawad',
    resultsCountLabel: 'nataij miley',
    subcategoriesCountSuffix: 'zaili shobay',
    singleSubcategorySuffix: 'zaili shoba',
    overviewOnlyLabel: 'Barah-e-raast shoba',
    filterTabs: {
      all: 'Tamam (12)',
      scripture: 'Quran, Tafseer aur Hadith',
      practice: 'Sunnah, Duain aur Ibaadat',
      history: 'Seerah, Anbiya aur Tareekh',
      collectionsStudy: 'Majmooay aur Taleem',
    },
    featuredHeading: 'Khaas Majmooay',
    featuredIntro:
      'Mausami aur bunyadi mutale ke aham shobon tak fori rasai.',
    recentHeading: 'Haal hi mein dekhe gaye',
    recentClear: 'History saaf karein',
    breadcrumbHome: 'Home',
    breadcrumbLibrary: 'Islamic Library',
    subcategoriesHeading: 'Is shobay ke zaili hissay',
    contentListHeading: 'Shaya shuda aur mansooba-band entries',
    contentEmptyTitle: 'Abhi koi tasdeeq shuda mawad shamil nahi',
    contentEmptyBody:
      'Marhala 2 mein yeh shoba jaan-boojh kar khali rakha gaya hai. Tasdeeq shuda mazhabi mawad aainda marahil mein manzoori ke baad shamil hoga.',
    contentEmptyNote:
      'Sirf "Verified" status wala mawad hi mustanad rehnumai ke taur par shaya hoga.',
    schemaHeading: 'Aainda mawad ke lazmi mayar',
    schemaFields: {
      arabic: 'Asal Arabi matn',
      source: 'Tasdeeq shuda hawala',
      translation: 'Tarjuma ki nisbat',
      transliteration: 'Talaffuz ki jaanch',
      scholarly: 'Ilmi tasdeeq status',
    },
    schemaValues: {
      reservedRtl: 'Asal Arabi RTL jagah (abhi shamil nahi)',
      awaitingCitation: 'Bunyaadi hawala tasdeeq ka muntazir',
      awaitingAttribution: 'Mutarjim / edition hawala baaqi',
      pendingTeacher: 'Maahir Arabi ustad ki jaanch baaqi',
      pendingScholar: 'Manzoori baaqi (ilmi manhaj abhi tay nahi)',
      notApplicable: 'Is section ke liye zaroori nahi',
    },
    statusLabels: {
      verified: 'Verified',
      under_review: 'Under Review',
      not_yet_added: 'Not Yet Added',
    },
    methodologyNotice:
      'Ilmi manhaj abhi confirmation ka muntazir hai. Kisi bhi madhhab ya manhaj ka khud se elaan nahi kiya gaya.',
    otherCategoriesHeading: 'Doosre shobay dekhein',
    backToLibrary: 'Islamic Library par wapas jayein',
    notFoundTitle: 'Yeh library section nahi mila',
    notFoundBody:
      'Matlooba category ya subcategory Marhala 2 ki library directory mein maujood nahi hai.',
    translationPendingNote: 'Is zaban ka tarjuma abhi dastiyab nahi — English dikhaya ja raha hai.',
    openCategoryAction: 'Category kholein',
    openSubcategoryAction: 'Section dekhein',
    publishedBadgeNote: '0 shaya shuda mazhabi entries',
  },
  quranSection: {
    kicker: 'Marhala 3 · Quran, Tarajim aur Tafseer',
    title: 'Quran-e-Kareem',
    intro:
      'Tamam 114 Surahon ki fehrist pur-sukoon mutala ke liye tayar ki gayi hai. Asal Arabi matn, mustanad tarajim aur baa-hawala Tafseer tasdeeq ke baad hi shamil ki jayegi.',
    openQuranHub: 'Quran Directory kholein',
    openTafseerHub: 'Tafseer section',
    openLearningHub: 'Quran Learning Centre',
    openBookmarksHub: 'Bookmarks aur Progress',
    subNav: {
      surahs: 'Tamam 114 Surahain',
      tafseer: 'Tafseer',
      learning: 'Learning Centre',
      bookmarks: 'Bookmarks aur Progress',
    },
    searchPlaceholder: 'Surah number, Arabi ya English naam, ya hawala (maslan 2:255) talash karein…',
    searchScopeNote:
      'Talash abhi 114 Surahon ke naam, numbers aur aayat hawalon ko cover karti hai. Mukammal matn search tasdeeq shuda mawad aane par chalu hogi.',
    clearSearch: 'Saaf karein',
    filterAll: 'Tamam (114)',
    filterMeccan: 'Makki',
    filterMedinan: 'Madani',
    filterPending: 'Tasdeeq baaqi',
    sortLabel: 'Tarteeb',
    sortByNumber: 'Surah number',
    sortByName: 'Surah naam',
    sortByVerses: 'Aayaat ki tadaad',
    versesLabel: 'aayaat',
    revelationPendingLabel: 'Tasdeeq baaqi',
    revelationMeccanLabel: 'Makki',
    revelationMedinanLabel: 'Madani',
    transliterationPendingLabel: 'Talaffuz ustad ki jaanch ka muntazir',
    metadataReviewNote:
      'Jin Surahon ki Makki/Madani taqseem mein ikhtilaf hai unhein confirmation ke liye pending rakha gaya hai.',
    totalSurahsLabel: 'Surahain darj',
    totalVersesLabel: 'Aayaat darj (Hafs)',
    verifiedTextCountLabel: 'Shaya shuda tasdeeq aayaat',
    continueReadingTitle: 'Mutala jaari rakhein (local progress)',
    continueReadingAction: 'Surah kholein',
    noSurahResults: 'Aap ki talash se koi Surah nahi mili.',
    surahNotFound: 'Matlooba Surah nahi mili.',
    backToSurahs: '114 Surahon ki fehrist par wapas',
    prevSurah: 'Pichli Surah',
    nextSurah: 'Agli Surah',
    arabicTextSizeLabel: 'Arabi size',
    translationTextSizeLabel: 'Tarjuma size',
    translationSelectorLabel: 'Tarjuma edition',
    translationAttributionHeading: 'Hawala aur Nisbat',
    translatorPendingLabel: 'Mutarjim, edition aur source tasdeeq ka muntazir',
    wordForWordNotice: 'Koi tarjuma lafz-ba-lafz nahi kaha jata jab tak source iski tasdeeq na kare.',
    arabicSlotHeading: 'Tasdeeq shuda Arabi matn ki jagah (RTL)',
    arabicSlotNote:
      'Mukammal aeraab ke saath Arabi matn sirf mustanad Mushaf se tasdeeq ke baad yahan shamil hoga.',
    translationSlotNote:
      'Tarjuma ki jagah — muntakhab zaban ke liye tasdeeq shuda nuskha baaqi hai.',
    tafseerSlotLabel: 'Tafseer hawala mustanad kitab aur aalim ka muntazir',
    bookmarkVerse: 'Bookmark',
    bookmarkedVerse: 'Bookmarked',
    markLastRead: 'Padha hua mark karein',
    markedLastRead: 'Aakhri mutala',
    copyRef: 'Hawala copy karein',
    copiedRef: 'Copy ho gaya',
    shareRef: 'Share',
    jumpToVerseLabel: 'Aayat par jayein',
    showingVersesRange: 'Aayaat',
    prevRange: 'Pichli aayaat',
    nextRange: 'Agli aayaat',
    audioHeading: 'Tilawat Audio',
    audioUnavailableTitle: 'Tasdeeq shuda audio abhi dastiyab nahi',
    audioUnavailableBody:
      'Koi naqal ya ghair-mustanad tilawat shamil nahi ki gayi. Mustanad audio sources aane par yahan suni ja sakegi.',
    audioReciterLabel: 'Qari',
    audioSourceLabel: 'Audio source',
    audioNotConnected: 'Audio source ka intezar',
    tafseerTitle: 'Quran Tafseer',
    tafseerIntro:
      'Do wazeh darjay jo asal Qurani matn aur ilmi tashreeh ko alag aur mehfooz rakhte hain.',
    tafseerBeginnerTab: 'Aasan Tafseer',
    tafseerDetailedTab: 'Tafseeli Tafseer',
    tafseerBeginnerPoints: [
      'Naye seekhne walon ke liye saada aur aasan tashreeh',
      'Bunyaadi mauzuaat aur mustanad pas-e-manzar',
      'Asal Arabi matn se wazeh alaidgi ke saath aham asbaq',
    ],
    tafseerDetailedPoints: [
      'Surah-war aur aayat-war ilmi tashreeh',
      'Tareekhi pas-e-manzar aur ulama ki behas',
      'Asal Tafseer kitaab aur musannif ka wazeh hawala',
    ],
    tafseerEmptyTitle: 'Abhi koi tasdeeq shuda Tafseer shamil nahi',
    tafseerEmptyBody:
      'Khud se likhi gayi Tafseer mamnoo hai. Mawad sirf mustanad makhaz ki tasdeeq ke baad shamil hoga.',
    workflowHeading: 'Chhah Marhala Ilmi Tasdeeq',
    learningTitle: 'Quran Learning Centre',
    learningIntro:
      'Quran ko adab aur aasani se seekhne ke liye bunyadi rasta. Tajweed aur qiraat rehnumai ustad ki tasdeeq ka muntazir hai.',
    teacherReviewNote: 'Maahir Qari / Arabi ustad ki jaanch zaroori',
    noTajweedNote: 'Ustad ki tasdeeq se pehle koi Tajweed ya talaffuz usool shaya nahi kiya gaya.',
    bookmarksTitle: 'Bookmarks aur Progress',
    bookmarksIntro:
      'Aap ki mehfooz aayaat aur mutala progress bina login ke isi browser mein mehfooz rehti hai.',
    localStorageNotice:
      'Progress aur bookmarks sirf aap ke browser mein mehfooz hain aur doosre devices par khud transfer nahi honge.',
    savedBookmarksHeading: 'Mehfooz Aayaat',
    noBookmarksTitle: 'Abhi koi bookmark nahi hai',
    noBookmarksBody:
      'Kisi bhi Surah mein aayat reference par Bookmark dabakar use yahan mehfooz karein.',
    progressHeading: 'Surah ke Hisab se Progress',
    noProgressBody: 'Abhi koi progress darj nahi. Kisi Surah mein “Padha hua mark karein” istemal karein.',
    removeBookmark: 'Hatayein',
    clearAllLocal: 'Tamam local bookmarks aur progress saaf karein',
    statusLabels: {
      verified: 'Verified',
      under_review: 'Under Review',
      not_yet_added: 'Not Yet Added',
      rejected: 'Rejected',
    },
    methodologyNotice:
      'Ilmi manhaj abhi tasdeeq ka muntazir hai. Kisi madhhab ya manhaj ka khud se elaan nahi kiya gaya.',
  },
};
