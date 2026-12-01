import type { Locale } from "./translations";

export const readingCopy = {
  tr: {
    copy: "Kopyala",
    copied: "Kopyalandı!",
    callouts: {
      tip: "AppSec İpucu",
      danger: "Kritik Risk",
      warning: "Dikkat",
      info: "Teknik Not",
    },
  },
  en: {
    copy: "Copy",
    copied: "Copied!",
    callouts: {
      tip: "AppSec Tip",
      danger: "Critical Risk",
      warning: "Warning",
      info: "Technical Note",
    },
  },
  de: {
    copy: "Kopieren",
    copied: "Kopiert!",
    callouts: {
      tip: "AppSec-Tipp",
      danger: "Kritisches Risiko",
      warning: "Achtung",
      info: "Technischer Hinweis",
    },
  },
} as const;

export const glossary = {
  rasp: {
    label: "RASP",
    tr: "Runtime Application Self-Protection; uygulamanın çalışma zamanında kendi bütünlüğünü ve ortamını izleyip saldırılara tepki vermesini sağlayan güvenlik yaklaşımıdır.",
    en: "Runtime Application Self-Protection monitors an application's integrity and environment at runtime so it can detect and respond to attacks.",
    de: "Runtime Application Self-Protection überwacht Integrität und Umgebung einer Anwendung zur Laufzeit, um Angriffe zu erkennen und abzuwehren.",
  },
  overlay: {
    label: "Overlay",
    tr: "Meşru bir uygulamanın üzerine sahte veya görünmez bir arayüz yerleştirerek kullanıcı girdilerini ele geçiren ekran bindirme tekniğidir.",
    en: "An interface-layering technique that places a fake or invisible screen over a legitimate app to capture user input.",
    de: "Eine Technik, die eine gefälschte oder unsichtbare Oberfläche über eine legitime App legt, um Eingaben abzufangen.",
  },
  accessibilityservice: {
    label: "AccessibilityService",
    tr: "Android'de erişilebilirlik için güçlü cihaz kontrolü sunan, kötüye kullanıldığında ekran okuma ve otomatik tıklama yapabilen servistir.",
    en: "An Android accessibility service with powerful device-control capabilities that malware can abuse for screen reading and automated taps.",
    de: "Ein Android-Bedienungshilfedienst mit weitreichender Gerätesteuerung, die für Bildschirmauslesen und automatische Eingaben missbraucht werden kann.",
  },
  "play-integrity-api": {
    label: "Play Integrity API",
    tr: "Uygulama ve cihaz bütünlüğü hakkında sunucu tarafında doğrulanabilen sinyaller sağlayan Google servisidir.",
    en: "A Google service that provides server-verifiable signals about application and device integrity.",
    de: "Ein Google-Dienst, der serverseitig prüfbare Signale zur App- und Geräteintegrität bereitstellt.",
  },
  tapjacking: {
    label: "Tapjacking",
    tr: "Kullanıcının dokunuşunu görünmez veya yanıltıcı bir katmanla istemediği bir işleme yönlendiren arayüz saldırısıdır.",
    en: "A UI attack that redirects a user's touch through an invisible or deceptive layer to an unintended action.",
    de: "Ein UI-Angriff, der eine Berührung über eine unsichtbare oder irreführende Schicht auf eine unbeabsichtigte Aktion lenkt.",
  },
  c2: {
    label: "C2",
    tr: "Saldırganların ele geçirilmiş cihazlara komut gönderdiği ve çalınan verileri topladığı komuta-kontrol altyapısıdır.",
    en: "Command-and-control infrastructure used to issue instructions to compromised devices and collect stolen data.",
    de: "Command-and-Control-Infrastruktur, über die kompromittierte Geräte gesteuert und gestohlene Daten gesammelt werden.",
  },
  sandbox: {
    label: "Sandbox",
    tr: "Şüpheli kodun gerçek sisteme zarar vermeden çalıştırılıp gözlemlendiği izole analiz ortamıdır.",
    en: "An isolated analysis environment where suspicious code can run and be observed without exposing the real system.",
    de: "Eine isolierte Analyseumgebung, in der verdächtiger Code ohne Gefährdung des realen Systems ausgeführt wird.",
  },
  obfuscation: {
    label: "Obfuscation",
    tr: "Kodun davranışını değiştirmeden analiz edilmesini ve anlaşılmasını zorlaştırma işlemidir.",
    en: "The process of making code harder to understand and analyze without changing its behavior.",
    de: "Das Erschweren von Verständnis und Analyse eines Codes, ohne dessen Verhalten zu verändern.",
  },
} as const satisfies Record<
  string,
  { label: string } & Record<Locale, string>
>;

export type GlossaryTermId = keyof typeof glossary;
