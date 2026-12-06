export type Locale = "en" | "ja" | "bn";

export interface Dictionary {
  nav: {
    home: string;
    courses: string;
    sswSupport: string;
    resources: string;
    about: string;
    faq: string;
    blog: string;
    contact: string;
    apply: string;
    openMenu: string;
    closeMenu: string;
    languageSelectorLabel: string;
    coursesMenu: {
      n5: string;
      n4: string;
      jlptPrep: string;
      jftPrep: string;
    };
  };
  brand: {
    tagline: string;
  };
  footer: {
    sloganLine1: string;
    sloganLine2: string;
    comingSoon: string;
    headings: {
      explore: string;
      japaneseCourses: string;
      students: string;
      contact: string;
    };
    exploreLinks: {
      home: string;
      about: string;
      courses: string;
      notice: string;
      contact: string;
    };
    courseItems: {
      n5Name: string;
      n5Desc: string;
      n4Name: string;
      n4Desc: string;
      jlptName: string;
      jlptDesc: string;
      jftName: string;
      jftDesc: string;
    };
    studentLinks: {
      studyAbroad: string;
      itCareers: string;
      resources: string;
      soon: string;
      faq: string;
    };
    location: string;
    whatsappMessage: string;
    privacyPolicy: string;
    terms: string;
  };
  announcement: {
    badge: string;
    title: string;
    description: string;
    buttonText: string;
    secondaryText: string;
    closeLabel: string;
    trustItems: readonly [string, string, string, string];
  };
  whatsapp: {
    ariaLabel: string;
    message: string;
  };
  home: {
    hero: {
      badge: string;
      title: string;
      subtitle: string;
      description: string;
      primaryCta: string;
      secondaryCta: string;
    };
    trust: {
      ariaLabel: string;
      title: string;
      items: readonly [
        { title: string; description: string },
        { title: string; description: string },
        { title: string; description: string },
        { title: string; description: string },
      ];
    };
    about: {
      ariaLabel: string;
      imageAlt: string;
      eyebrow: string;
      tagline: string;
      headingPrefix: string;
      headingHighlight: string;
      headingSuffix: string;
      paragraphs: readonly [string, string, string];
      quotePrefix: string;
      quoteHighlight: string;
      cta: string;
    };
    courses: {
      ariaLabel: string;
      eyebrow: string;
      title: string;
      description: string;
      learnMore: string;
      items: readonly [
        {
          category: string;
          title: string;
          level: string;
          imageAlt: string;
          areas: readonly string[];
        },
        {
          category: string;
          title: string;
          level: string;
          imageAlt: string;
          areas: readonly string[];
        },
        {
          category: string;
          title: string;
          level: string;
          imageAlt: string;
          areas: readonly string[];
        },
        {
          category: string;
          title: string;
          level: string;
          imageAlt: string;
          areas: readonly string[];
        },
      ];
    };
    teachingMethod: {
      ariaLabel: string;
      eyebrow: string;
      title: string;
      description: string;
      items: readonly [
        { title: string; description: string },
        { title: string; description: string },
        { title: string; description: string },
        { title: string; description: string },
      ];
    };
    jlptPrep: {
      ariaLabel: string;
      eyebrow: string;
      title: string;
      description: string;
      exams: readonly [
        { title: string; subtitle: string; description: string },
        { title: string; subtitle: string; description: string },
      ];
      steps: readonly [
        { step: string; title: string; description: string },
        { step: string; title: string; description: string },
        { step: string; title: string; description: string },
        { step: string; title: string; description: string },
      ];
      disclaimer: string;
    };
    teachers: {
      ariaLabel: string;
      eyebrow: string;
      title: string;
      description: string;
      badgeLabel: string;
      devNote: string;
      profiles: readonly [
        { initials: string; name: string; role: string },
        { initials: string; name: string; role: string },
        { initials: string; name: string; role: string },
      ];
    };
    upcomingBatch: {
      ariaLabel: string;
      badge: string;
      title: string;
      description: string;
      cta: string;
    };
    futureOpportunities: {
      ariaLabel: string;
      eyebrow: string;
      title: string;
      description: string;
      footerTitle: string;
      footerDescription: string;
      items: readonly [
        { phase: string; title: string; description: string },
        { phase: string; title: string; description: string },
        { phase: string; title: string; description: string },
      ];
    };
    faq: {
      ariaLabel: string;
      eyebrow: string;
      title: string;
      description: string;
      items: readonly { question: string; answer: string }[];
    };
    contact: {
      ariaLabel: string;
      eyebrow: string;
      title: string;
      description: string;
      courseOptions: readonly [string, string, string, string, string];
      fields: {
        nameLabel: string;
        namePlaceholder: string;
        nameRequired: string;
        emailLabel: string;
        emailPlaceholder: string;
        emailRequired: string;
        emailInvalid: string;
        phoneLabel: string;
        phonePlaceholder: string;
        phoneRequired: string;
        courseLabel: string;
        courseRequired: string;
        messageLabel: string;
        messagePlaceholder: string;
        submitButton: string;
      };
      whatsappTemplate: {
        greeting: string;
        intro: string;
        name: string;
        email: string;
        phone: string;
        interestedIn: string;
        messageHeader: string;
        noMessage: string;
        closing: string;
      };
    };
  };
  apply: {
    ariaLabel: string;
    eyebrow: string;
    title: string;
    description: string;
    courseCard: {
      badge: string;
      title: string;
      description: string;
      cta: string;
    };
    sswCard: {
      badge: string;
      title: string;
      description: string;
      cta: string;
    };
  };
  sswResume: {
    ariaLabel: string;
    loading: string;
    emptyTitle: string;
    emptyDescription: string;
    emptyCta: string;
    eyebrow: string;
    title: string;
    description: string;
    editButton: string;
    pdfError: string;
    tabDocument: string;
    tabMobileReview: string;
    downloadPdf: string;
    generatingPdf: string;
  };
  sswApply: {
    ariaLabel: string;
    eyebrow: string;
    title: string;
    description: string;
    blockedMessage: string;
    steps: readonly [string, string, string, string, string, string, string];
    progressLabel: string;
    backButton: string;
    nextButton: string;
    reviewButton: string;
    submitButton: string;
    validation: {
      fullNameRequired: string;
      katakanaRequired: string;
      katakanaInvalid: string;
      dobRequired: string;
      genderRequired: string;
      nationalityRequired: string;
      addressRequired: string;
      phoneRequired: string;
      emailRequired: string;
      emailInvalid: string;
      schoolNameRequired: string;
      startYearRequired: string;
      startMonthRequired: string;
      statusRequired: string;
      endYearRequired: string;
      endMonthRequired: string;
      educationListRequired: string;
      companyNameRequired: string;
      countryRequired: string;
      jobTitleRequired: string;
      employmentTypeRequired: string;
      qualificationTypeRequired: string;
      qualificationNameRequired: string;
      datePassedRequired: string;
      jlptLevelRequired: string;
      sswFieldRequired: string;
      sswExamStatusRequired: string;
      currentLocationRequired: string;
      motivationRequired: string;
      selfPrRequired: string;
      declarationRequired: string;
    };
  };
  coursesN5: {
    ariaLabel: string;
    backToHome: string;
    badge: string;
    title: string;
    subtitle: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    overviewTitle: string;
    overviewItems: readonly { label: string; value: string }[];
    curriculumTitle: string;
    curriculumModules: readonly { title: string; items: readonly string[] }[];
    outcomesTitle: string;
    outcomes: readonly string[];
    ctaBannerTitle: string;
    ctaBannerDesc: string;
    ctaBannerButton: string;
  };
  coursesN4: {
    ariaLabel: string;
    backToHome: string;
    badge: string;
    title: string;
    subtitle: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    overviewTitle: string;
    overviewItems: readonly { label: string; value: string }[];
    curriculumTitle: string;
    curriculumModules: readonly { title: string; items: readonly string[] }[];
    outcomesTitle: string;
    outcomes: readonly string[];
    ctaBannerTitle: string;
    ctaBannerDesc: string;
    ctaBannerButton: string;
  };
}
