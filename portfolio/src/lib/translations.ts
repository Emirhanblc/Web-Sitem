export type Locale = "tr" | "en" | "de";

export const translations = {
  tr: {
    nav: {
      home: "Anasayfa",
      projects: "Projeler",
      experience: "Deneyim",
      blog: "Blog",
      cta: "İletişime Geç",
    },
    hero: {
      badge: "OPEN TO WORK",
      heading1: "Kocaeli Üniversitesi'nde Bilgisayar Mühendisliği okuyorum;",
      heading2: "Siber Güvenlik ve Yapay Zeka",
      heading3: "odaklı sistemler geliştiriyorum.",
      description:
        "Ağ güvenliği, yapay zeka destekli anomali tespiti ve modern yazılım mühendisliği kesişiminde ölçeklenebilir çözümler inşa ediyorum.",
      ctaProjects: "Projeleri İnceleyin",
      ctaCV: "CV İndir",
      findMe: "Beni bul:",
    },
    projects: {
      eyebrow: "Seçme Çalışmalar",
      title: "Öne Çıkan Çalışmalar",
      subtitle: "Teori ve uygulamanın kesiştiği noktada geliştirdiğim projeler.",
      viewAll: "Tüm Projeleri Gör",
      problemLabel: "Problem Tanımı:",
      techLabel: "Teknoloji Seçimi:",
      liveDemo: "Canlı Demo",
      github: "GitHub",
      items: [
        {
          name: "Akıllı Tahminleme Motoru",
          description:
            "Finansal veri setleri üzerinde %84 doğrulukla çalışan, Python ve TensorFlow kullanılarak geliştirilmiş derin öğrenme modeli.",
          problem: "Yüksek hata oranlı finansal tahminler.",
          tech: "Büyük veri işleme hızı için Python ve Pandas.",
        },
        {
          name: "CampusConnect UX",
          description:
            "Üniversite öğrencileri için tasarlanmış, erişilebilirlik odaklı bir topluluk platformu prototipi.",
          problem: "Öğrenciler arası etkileşimin yetersizliği.",
          tech: "Figma ile interaktif prototipleme ve komponent mimarisi.",
        },
      ],
    },
    stack: {
      title: "Yetkinlikler & Teknik Uzmanlık",
      subtitle:
        "Akademik çalışmalarım ve projelerim boyunca edindiğim teknik ve sosyal becerilerim.",
      searchPlaceholder: "Yetkinliklerde Ara...",
      noResults: "Sonuç bulunamadı.",
      categories: [
        { label: "Programlama & Framework'ler" },
        { label: "Veri Bilimi & YZ" },
        { label: "Araçlar & Platformlar" },
        { label: "Soft Skills & Diğer" },
      ],
    },
    experience: {
      title: "Eğitim ve\nDeneyim Yolculuğu",
      items: [
        {
          period: "2020 — Günümüz",
          title: "Bilgisayar Mühendisliği Lisans",
          organization: "Kocaeli Üniversitesi",
          description:
            "Core computer science prensipleri, AI/ML algoritmaları ve scalable software architecture üzerine odaklanıyorum. Onur belgesi adayı.",
        },
        {
          period: "2024 — Günümüz",
          title: "Bağımsız YZ Araştırması & Geliştirme",
          organization: "Bireysel",
          description:
            "Denetimli öğrenme, doğal dil işleme ve keşifsel veri analizi alanlarında uygulamalı makine öğrenmesi araştırması yürütüyorum.",
        },
        {
          period: "Kısa Vadeli Hedef",
          title: "Makine Öğrenmesi Mühendisi Stajı",
          organization: "Aranıyor",
          description:
            "Üretime hazır ML sistemlerine katkıda bulunabileceğim, deneyimli mühendislerle çalışabileceğim bir staj veya junior pozisyon arıyorum.",
        },
        {
          period: "Uzun Vadeli Vizyon",
          title: "Kıdemli YZ / ML Mühendisi",
          organization: "Gelecek",
          description:
            "Problem tanımından model geliştirme, değerlendirme ve ölçekli dağıtıma kadar makine öğrenmesi ürünlerinin tüm yaşam döngüsüne sahip olan tam donanımlı bir YZ mühendisi olmayı hedefliyorum.",
        },
      ],
    },
    blog: {
      title: "Teknik Blog",
      viewAll: "Tüm Yazılar",
      readArticle: "Makaleyi Oku",
      posts: [
        {
          title: "Makine Öğrenmesinde 3 Zorluk: Model Adaleti & Önyargı",
          excerpt:
            "Modern YZ uygulamalarında algoritma adaletini sağlama ve önyargılı veri setlerini azaltmaya derinlemesine bir bakış...",
        },
        {
          title: "Next.js Veri Çekme: SSR, SSG ve ISR Karşılaştırması",
          excerpt:
            "Next.js ile oluşturulan modern web uygulamaları için doğru veri çekme stratejisini seçmeye yönelik pratik bir rehber...",
        },
      ],
    },
    contact: {
      title: "Doğrudan\nBağlantı Kur",
      subtitle:
        "Akademik projeler, iş fırsatları veya teknoloji tartışmaları için her zaman ulaşabilirsiniz. Geleceği birlikte inşa edelim.",
      namePlaceholder: "Adınızı giriniz",
      emailPlaceholder: "ornek@adres.com",
      messagePlaceholder: "Mesajınızı buraya yazın...",
      nameLabel: "Ad Soyad",
      emailLabel: "E-posta",
      messageLabel: "Mesajınız",
      submit: "Gönder",
    },
    footer: {
      description:
        "Akademik mükemmellik, mühendislik hassasiyeti ve modern web geliştirme araştırmaları için özel bir alan.",
      links: "Bağlantılar",
      contact: "İletişim",
      follow: "Takip Et",
      copyright: "Tüm hakları saklıdır.",
      privacy: "Gizlilik Politikası",
      terms: "Kullanım Koşulları",
    },
  },

  en: {
    nav: {
      home: "Home",
      projects: "Projects",
      experience: "Experience",
      blog: "Blog",
      cta: "Get In Touch",
    },
    hero: {
      badge: "OPEN TO WORK",
      heading1: "I study Computer Engineering at Kocaeli University;",
      heading2: "building systems focused on",
      heading3: "Cybersecurity and Artificial Intelligence.",
      description:
        "I build scalable solutions at the intersection of network security, AI-powered anomaly detection, and modern software engineering.",
      ctaProjects: "View Projects",
      ctaCV: "Download CV",
      findMe: "Find me on:",
    },
    projects: {
      eyebrow: "Selected Works",
      title: "Featured Projects",
      subtitle: "Projects developed at the intersection of theory and practice.",
      viewAll: "View All Projects",
      problemLabel: "Problem Statement:",
      techLabel: "Tech Choice:",
      liveDemo: "Live Demo",
      github: "GitHub",
      items: [
        {
          name: "Smart Prediction Engine",
          description:
            "A deep learning model built with Python and TensorFlow, achieving 84% accuracy on financial datasets.",
          problem: "High error rates in financial forecasting.",
          tech: "Python and Pandas for large-scale data processing speed.",
        },
        {
          name: "CampusConnect UX",
          description:
            "An accessibility-focused community platform prototype designed for university students.",
          problem: "Insufficient interaction between students.",
          tech: "Interactive prototyping and component architecture with Figma.",
        },
      ],
    },
    stack: {
      title: "Skills & Technical Expertise",
      subtitle:
        "Technical and soft skills acquired throughout my academic studies and projects.",
      searchPlaceholder: "Search skills...",
      noResults: "No results found.",
      categories: [
        { label: "Programming & Frameworks" },
        { label: "Data Science & AI" },
        { label: "Tools & Platforms" },
        { label: "Soft Skills & Others" },
      ],
    },
    experience: {
      title: "Education &\nExperience Journey",
      items: [
        {
          period: "2020 — Present",
          title: "B.Sc. Computer Engineering",
          organization: "Kocaeli University",
          description:
            "Focused on core computer science principles, AI/ML algorithms and scalable software architecture. Dean's list candidate.",
        },
        {
          period: "2024 — Present",
          title: "Independent AI Research & Development",
          organization: "Self-directed",
          description:
            "Conducting applied machine learning research in supervised learning, NLP and exploratory data analysis.",
        },
        {
          period: "Short-Term Goal",
          title: "Machine Learning Engineer Internship",
          organization: "Seeking",
          description:
            "Looking for an internship or junior position where I can contribute to production-ready ML systems and work alongside experienced engineers.",
        },
        {
          period: "Long-Term Vision",
          title: "Senior AI / ML Engineer",
          organization: "Future",
          description:
            "Aiming to become a fully-equipped AI engineer who owns the entire ML product lifecycle from problem definition to model deployment at scale.",
        },
      ],
    },
    blog: {
      title: "Technical Blog",
      viewAll: "All Posts",
      readArticle: "Read Article",
      posts: [
        {
          title: "3 Challenges in Machine Learning: Model Fairness & Bias",
          excerpt:
            "An in-depth look at ensuring fairness in algorithms and mitigating biased datasets in modern AI applications...",
        },
        {
          title: "Next.js Data Fetching: SSR vs. SSG vs. ISR Explained",
          excerpt:
            "A practical guide to choosing the right data fetching strategy for modern web applications built with Next.js...",
        },
      ],
    },
    contact: {
      title: "Let's Connect\nDirectly",
      subtitle:
        "Feel free to reach out for academic projects, job opportunities, or tech discussions. Let's build the future together.",
      namePlaceholder: "Enter your name",
      emailPlaceholder: "example@email.com",
      messagePlaceholder: "Write your message here...",
      nameLabel: "Full Name",
      emailLabel: "Email",
      messageLabel: "Message",
      submit: "Send",
    },
    footer: {
      description:
        "A dedicated space for academic excellence, engineering precision, and modern web development research.",
      links: "Links",
      contact: "Contact",
      follow: "Follow",
      copyright: "All rights reserved.",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
    },
  },

  de: {
    nav: {
      home: "Startseite",
      projects: "Projekte",
      experience: "Erfahrung",
      blog: "Blog",
      cta: "Kontakt",
    },
    hero: {
      badge: "OPEN TO WORK",
      heading1: "Ich studiere Informatik an der Universität Kocaeli;",
      heading2: "und entwickle Systeme mit Fokus auf",
      heading3: "Cybersicherheit und Künstliche Intelligenz.",
      description:
        "Ich entwickle skalierbare Lösungen an der Schnittstelle von Netzwerksicherheit, KI-gestützter Anomalieerkennung und moderner Softwareentwicklung.",
      ctaProjects: "Projekte ansehen",
      ctaCV: "Lebenslauf herunterladen",
      findMe: "Finde mich auf:",
    },
    projects: {
      eyebrow: "Ausgewählte Arbeiten",
      title: "Ausgewählte Projekte",
      subtitle: "Projekte, die an der Schnittstelle von Theorie und Praxis entwickelt wurden.",
      viewAll: "Alle Projekte",
      problemLabel: "Problembeschreibung:",
      techLabel: "Technologiewahl:",
      liveDemo: "Live Demo",
      github: "GitHub",
      items: [
        {
          name: "Intelligente Prognose-Engine",
          description:
            "Ein Deep-Learning-Modell mit Python und TensorFlow, das eine Genauigkeit von 84% bei Finanzdatensätzen erreicht.",
          problem: "Hohe Fehlerquoten bei Finanzprognosen.",
          tech: "Python und Pandas für schnelle Verarbeitung großer Datenmengen.",
        },
        {
          name: "CampusConnect UX",
          description:
            "Ein barrierefreiheitsorientierter Community-Plattform-Prototyp für Universitätsstudenten.",
          problem: "Unzureichende Interaktion zwischen Studenten.",
          tech: "Interaktives Prototyping und Komponentenarchitektur mit Figma.",
        },
      ],
    },
    stack: {
      title: "Fähigkeiten & Technisches Fachwissen",
      subtitle:
        "Technische und Soft Skills, die ich durch mein Studium und meine Projekte erworben habe.",
      searchPlaceholder: "Fähigkeiten suchen...",
      noResults: "Keine Ergebnisse gefunden.",
      categories: [
        { label: "Programmierung & Frameworks" },
        { label: "Datenwissenschaft & KI" },
        { label: "Tools & Plattformen" },
        { label: "Soft Skills & Sonstiges" },
      ],
    },
    experience: {
      title: "Bildung &\nErfahrungsweg",
      items: [
        {
          period: "2020 — Heute",
          title: "B.Sc. Informatik",
          organization: "Universität Kocaeli",
          description:
            "Fokus auf Grundlagen der Informatik, KI/ML-Algorithmen und skalierbare Softwarearchitektur. Kandidat für die Ehrenliste.",
        },
        {
          period: "2024 — Heute",
          title: "Unabhängige KI-Forschung & Entwicklung",
          organization: "Eigenständig",
          description:
            "Durchführung angewandter Machine-Learning-Forschung in überwachtem Lernen, NLP und explorativer Datenanalyse.",
        },
        {
          period: "Kurzfristiges Ziel",
          title: "Praktikum als ML-Ingenieur",
          organization: "Gesucht",
          description:
            "Suche nach einem Praktikum oder einer Junior-Stelle, um an produktionsreifen ML-Systemen mitzuarbeiten.",
        },
        {
          period: "Langfristige Vision",
          title: "Senior KI / ML Ingenieur",
          organization: "Zukunft",
          description:
            "Ziel ist es, ein vollausgerüsteter KI-Ingenieur zu werden, der den gesamten ML-Produktlebenszyklus verantwortet.",
        },
      ],
    },
    blog: {
      title: "Technischer Blog",
      viewAll: "Alle Beiträge",
      readArticle: "Artikel lesen",
      posts: [
        {
          title: "3 Herausforderungen im ML: Modellfairness & Vorurteile",
          excerpt:
            "Ein detaillierter Blick auf die Sicherstellung von Fairness in Algorithmen und die Abschwächung von verzerrten Datensätzen...",
        },
        {
          title: "Next.js Datenabruf: SSR vs. SSG vs. ISR erklärt",
          excerpt:
            "Ein praktischer Leitfaden zur Auswahl der richtigen Datenabrufstrategie für moderne Next.js-Webanwendungen...",
        },
      ],
    },
    contact: {
      title: "Direkt\nVernetzen",
      subtitle:
        "Kontaktieren Sie mich gerne für akademische Projekte, Stellenangebote oder technische Diskussionen. Lassen Sie uns die Zukunft gemeinsam gestalten.",
      namePlaceholder: "Ihren Namen eingeben",
      emailPlaceholder: "beispiel@email.de",
      messagePlaceholder: "Ihre Nachricht hier...",
      nameLabel: "Vollständiger Name",
      emailLabel: "E-Mail",
      messageLabel: "Nachricht",
      submit: "Senden",
    },
    footer: {
      description:
        "Ein dedizierter Bereich für akademische Exzellenz, ingenieurtechnische Präzision und moderne Webentwicklungsforschung.",
      links: "Links",
      contact: "Kontakt",
      follow: "Folgen",
      copyright: "Alle Rechte vorbehalten.",
      privacy: "Datenschutz",
      terms: "Nutzungsbedingungen",
    },
  },
} as const;

export type Translations = {
  nav: { readonly home: string; readonly projects: string; readonly experience: string; readonly blog: string; readonly cta: string };
  hero: { readonly badge: string; readonly heading1: string; readonly heading2: string; readonly heading3: string; readonly description: string; readonly ctaProjects: string; readonly ctaCV: string; readonly findMe: string };
  projects: { readonly eyebrow: string; readonly title: string; readonly subtitle: string; readonly viewAll: string; readonly problemLabel: string; readonly techLabel: string; readonly liveDemo: string; readonly github: string; readonly items: readonly { readonly name: string; readonly description: string; readonly problem: string; readonly tech: string }[] };
  stack: { readonly title: string; readonly subtitle: string; readonly searchPlaceholder: string; readonly noResults: string; readonly categories: readonly { readonly label: string }[] };
  experience: { readonly title: string; readonly items: readonly { readonly period: string; readonly title: string; readonly organization: string; readonly description: string }[] };
  blog: { readonly title: string; readonly viewAll: string; readonly readArticle: string; readonly posts: readonly { readonly title: string; readonly excerpt: string }[] };
  contact: { readonly title: string; readonly subtitle: string; readonly namePlaceholder: string; readonly emailPlaceholder: string; readonly messagePlaceholder: string; readonly nameLabel: string; readonly emailLabel: string; readonly messageLabel: string; readonly submit: string };
  footer: { readonly description: string; readonly links: string; readonly contact: string; readonly follow: string; readonly copyright: string; readonly privacy: string; readonly terms: string };
};
