"use strict";

const tanitTranslations = {
  en: {
    "TANIT OS — Aperçu":"TANIT OS — Preview",
    "TANIT OS — accueil":"TANIT OS — Home",
    "TANIT Files":"TANIT Files","TANIT Browser":"TANIT Browser",
    "Rechercher une application locale":"Search local applications",
    "Rechercher une application…":"Search applications…",
    "Session locale":"Local session","Aperçu local":"Local preview","Ouvrir les paramètres":"Open Settings",
    "Paramètres":"Settings","Tableau de bord":"Dashboard",
    "Afficher le calendrier, le système, la météo et les tâches":"Show calendar, system, weather and tasks",
    "Calendrier":"Calendar","DÉMO":"DEMO","Système":"System","SIMULATION":"SIMULATION",
    "Valeurs fictives — aucune mesure du matériel.":"Sample values — no hardware is being measured.",
    "Mémoire":"Memory","Disque":"Disk","Météo":"Weather","Tunis · exemple":"Tunis · sample",
    "Ciel dégagé":"Clear sky","Informations fictives, sans données météo connectées.":"Sample information; no weather service is connected.",
    "Tâches locales":"Local tasks","EXEMPLES":"SAMPLES",
    "Ajouter une tâche locale":"Add a local task","Ajouter une tâche…":"Add a task…","Ajouter":"Add",
    "Liste locale — enregistrée dans ce navigateur.":"Local list — saved in this browser.",
    "Tâche ajoutée.":"Task added.","Tâche supprimée.":"Task deleted.","La limite de tâches est atteinte.":"The task limit has been reached.","Supprimer":"Delete",
    "Finaliser le rapport":"Finish the report","Préparer la réunion":"Prepare the meeting","Appeler le client":"Call the client",
    "Liste de démonstration enregistrée dans ce navigateur.":"Demo list saved in this browser.",
    "Accueil":"Home","Fichiers":"Files","Navigateur — démonstration":"Browser — demo",
    "TANIT AI — concept":"TANIT AI — concept","Paramètres":"Settings","À propos":"About",
    "Mode nuit":"Night mode","Menu d’alimentation — démonstration":"Power menu — demo",
    "Redémarrer la maquette":"Restart the demo","Éteindre la maquette":"Shut down the demo",
    "Ces commandes ne redémarrent ni n’éteignent l’ordinateur.":"These controls do not restart or shut down the computer.",
    "La maquette est arrêtée. Votre ordinateur fonctionne toujours.":"The demo is off. Your computer is still running.",
    "Rallumer la maquette":"Reopen the demo","Fermer":"Close",
    "Votre espace":"Your space",
    "Interface de démonstration — aucune donnée personnelle n’est modifiée.":"Demo interface — no personal data is changed.",
    "Documents":"Documents","Images":"Images","Téléchargements":"Downloads","Disques":"Drives","USB":"USB",
    "La navigation réelle des fichiers sera ajoutée dans une étape dédiée.":"Real file browsing will be added in a later stage.",
    "PERSONNALISATION":"PERSONALIZATION","Paramètres du bureau":"Desktop settings",
    "Apparence":"Appearance","Choisir le thème du bureau":"Choose the desktop theme",
    "Basculer clair / sombre":"Switch light / dark","Langue de l’interface":"Interface language",
    "Choisissez FR, EN ou عربي dans la barre supérieure.":"Choose FR, EN or عربي in the top bar.",
    "Choisir la langue":"Choose language","Confidentialité":"Privacy",
    "Aucune connexion à un service externe dans cette maquette.":"This demo does not connect to external services.",
    "Local":"Local","État du projet":"Project status",
    "Prototype visuel — pas encore un système amorçable.":"Visual prototype — not yet a bootable system.",
    "Configuration Debian prête à évaluer — image non construite.":"Debian configuration ready for evaluation — image not built.",
    "Debian 13 + KDE · configuration non testée":"Debian 13 + KDE · configuration not tested","Authentification":"Authentication",
    "Comptes Linux natifs · non vérifiés":"Native Linux accounts · not verified",
    "Aperçu 0.2":"Preview 0.2","Aperçu 0.4.5":"Preview 0.4.5","ASSISTANT · CONCEPT":"ASSISTANT · CONCEPT",
    "Comment puis-je vous aider ?":"How can I help?",
    "Espace de démonstration — aucun modèle d’intelligence artificielle n’est connecté.":"Demo space — no AI model is connected.",
    "Bonjour ! Cette interface ne contacte aucun service d’IA. Les réponses envoyées ici sont des exemples locaux.":"Hello! This interface does not contact an AI service. Replies here are local examples.",
    "Écrire un message de test":"Write a test message","Écrire un message de test…":"Write a test message…",
    "Envoyer":"Send","UNE IDENTITÉ NUMÉRIQUE TUNISIENNE":"A TUNISIAN DIGITAL IDENTITY",
    "À propos de TANIT":"About TANIT","Une maquette de bureau inspirée par la Tunisie et pensée pour évoluer vers une distribution Linux.":"A desktop prototype inspired by Tunisia, designed to evolve toward a Linux distribution.",
    "Version":"Version","Base système":"System base","À étudier — aucun choix final":"To be evaluated — no final choice",
    "Fonctions système réelles":"Real system functions","Non intégrées dans cette maquette":"Not implemented in this prototype",
    "Cette page web ne démarre pas un ordinateur, ne gère pas ses fichiers ni ses périphériques, et ne réalise pas d’installation.":"This web page does not boot a computer, manage its files or devices, or install an operating system.",
    "EXPÉRIENCE WEB · CONCEPT":"WEB EXPERIENCE · CONCEPT",
    "Le monde, à portée de main.":"The world at your fingertips.",
    "Le navigateur intégré n’est pas connecté. Cette préversion n’ouvre aucun site Web.":"The built-in browser is not connected. This preview does not open websites.",
    "Navigation Web":"Web browsing","À développer":"To be developed",
    "Favoris et téléchargements":"Bookmarks and downloads",
    "Arrière-plan du bureau":"Desktop wallpaper",
    "Choisissez un fond pour cette maquette. Le choix est mémorisé dans ce navigateur.":"Choose a wallpaper for this demo. Your choice is saved in this browser.",
    "Restaurer le fond initial":"Restore the default wallpaper","Fond 01":"Wallpaper 01","Fond 02":"Wallpaper 02",
    "Fond 03":"Wallpaper 03","Fond 04":"Wallpaper 04","Fond 05":"Wallpaper 05","Fond 06":"Wallpaper 06",
    "Côte de Sidi Bou Saïd":"Sidi Bou Said coast","Médina de Tunis":"Tunis Medina","Dunes du Sahara":"Sahara dunes",
    "Oasis du Sud":"Southern oasis","Amphithéâtre d’El Jem":"El Jem Amphitheatre","Nuit tunisienne":"Tunisian night",
    "Aperçu 0.3":"Preview 0.3","0.3 · Prototype Web":"0.3 · Web prototype",
    "0.4.5 · Prototype Web":"0.4.5 · Web prototype",
    "Fond sans logo":"Wallpaper without logo","Choisir ":"Choose ",
    "Saisissez le nom d’une application.":"Enter an application name.",
    "Aucune application TANIT correspondante.":"No matching TANIT application.",
    "Mode jour":"Day mode"
  },
  ar: {
    "TANIT OS — Aperçu":"TANIT OS — معاينة",
    "TANIT OS — accueil":"TANIT OS — الرئيسية",
    "TANIT Files":"ملفات TANIT","TANIT Browser":"متصفح TANIT",
    "Rechercher une application locale":"ابحث عن تطبيق محلي",
    "Rechercher une application…":"ابحث عن تطبيق…",
    "Session locale":"جلسة محلية","Aperçu local":"معاينة محلية","Ouvrir les paramètres":"فتح الإعدادات",
    "Paramètres":"الإعدادات","Tableau de bord":"لوحة المعلومات",
    "Afficher le calendrier, le système, la météo et les tâches":"عرض التقويم والنظام والطقس والمهام",
    "Calendrier":"التقويم","DÉMO":"تجريبي","Système":"النظام","SIMULATION":"محاكاة",
    "Valeurs fictives — aucune mesure du matériel.":"قيم افتراضية — لا يجري قياس العتاد.",
    "Mémoire":"الذاكرة","Disque":"القرص","Météo":"الطقس","Tunis · exemple":"تونس · مثال",
    "Ciel dégagé":"سماء صافية","Informations fictives, sans données météo connectées.":"معلومات افتراضية، لا توجد خدمة طقس متصلة.",
    "Tâches locales":"المهام المحلية","EXEMPLES":"أمثلة",
    "Ajouter une tâche locale":"إضافة مهمة محلية","Ajouter une tâche…":"أضف مهمة…","Ajouter":"إضافة",
    "Liste locale — enregistrée dans ce navigateur.":"قائمة محلية — محفوظة في هذا المتصفح.",
    "Tâche ajoutée.":"تمت إضافة المهمة.","Tâche supprimée.":"تم حذف المهمة.","La limite de tâches est atteinte.":"تم بلوغ الحد الأقصى للمهام.","Supprimer":"حذف",
    "Finaliser le rapport":"إنهاء التقرير","Préparer la réunion":"التحضير للاجتماع","Appeler le client":"الاتصال بالعميل",
    "Liste de démonstration enregistrée dans ce navigateur.":"قائمة تجريبية محفوظة في هذا المتصفح.",
    "Accueil":"الرئيسية","Fichiers":"الملفات","Navigateur — démonstration":"المتصفح — تجريبي",
    "TANIT AI — concept":"TANIT AI — نموذج تجريبي","Paramètres":"الإعدادات","À propos":"حول",
    "Mode nuit":"الوضع الليلي","Menu d’alimentation — démonstration":"قائمة الطاقة — تجريبية",
    "Redémarrer la maquette":"إعادة تشغيل النموذج","Éteindre la maquette":"إيقاف النموذج",
    "Ces commandes ne redémarrent ni n’éteignent l’ordinateur.":"هذه الأوامر لا تعيد تشغيل الحاسوب ولا تطفئه.",
    "La maquette est arrêtée. Votre ordinateur fonctionne toujours.":"توقف النموذج التجريبي، لكن الحاسوب ما زال يعمل.",
    "Rallumer la maquette":"إعادة فتح النموذج","Fermer":"إغلاق",
    "Votre espace":"مساحتك",
    "Interface de démonstration — aucune donnée personnelle n’est modifiée.":"واجهة تجريبية — لا يتم تعديل أي بيانات شخصية.",
    "Documents":"المستندات","Images":"الصور","Téléchargements":"التنزيلات","Disques":"الأقراص","USB":"USB",
    "La navigation réelle des fichiers sera ajoutée dans une étape dédiée.":"ستضاف إمكانية تصفح الملفات الحقيقية في مرحلة لاحقة.",
    "PERSONNALISATION":"التخصيص","Paramètres du bureau":"إعدادات سطح المكتب",
    "Apparence":"المظهر","Choisir le thème du bureau":"اختر مظهر سطح المكتب",
    "Basculer clair / sombre":"التبديل بين الفاتح والداكن","Langue de l’interface":"لغة الواجهة",
    "Choisissez FR, EN ou عربي dans la barre supérieure.":"اختر FR أو EN أو عربي من الشريط العلوي.",
    "Choisir la langue":"اختيار اللغة","Confidentialité":"الخصوصية",
    "Aucune connexion à un service externe dans cette maquette.":"لا يتصل هذا النموذج بخدمات خارجية.",
    "Local":"محلي","État du projet":"حالة المشروع",
    "Prototype visuel — pas encore un système amorçable.":"نموذج مرئي — ليس نظامًا قابلًا للإقلاع بعد.",
    "Configuration Debian prête à évaluer — image non construite.":"إعداد Debian جاهز للتقييم — لم تُبنَ الصورة بعد.",
    "Debian 13 + KDE · configuration non testée":"Debian 13 وKDE · إعداد غير مختبر","Authentification":"المصادقة",
    "Comptes Linux natifs · non vérifiés":"حسابات Linux الأصلية · غير متحقق منها",
    "Aperçu 0.2":"معاينة 0.2","Aperçu 0.4.5":"معاينة 0.4.5","ASSISTANT · CONCEPT":"المساعد · نموذج تجريبي",
    "Comment puis-je vous aider ?":"كيف أستطيع مساعدتك؟",
    "Espace de démonstration — aucun modèle d’intelligence artificielle n’est connecté.":"مساحة تجريبية — لا يوجد نموذج ذكاء اصطناعي متصل.",
    "Bonjour ! Cette interface ne contacte aucun service d’IA. Les réponses envoyées ici sont des exemples locaux.":"مرحبًا! لا تتصل هذه الواجهة بأي خدمة ذكاء اصطناعي. الردود هنا أمثلة محلية.",
    "Écrire un message de test":"اكتب رسالة تجريبية","Écrire un message de test…":"اكتب رسالة تجريبية…",
    "Envoyer":"إرسال","UNE IDENTITÉ NUMÉRIQUE TUNISIENNE":"هوية رقمية تونسية",
    "À propos de TANIT":"حول TANIT","Une maquette de bureau inspirée par la Tunisie et pensée pour évoluer vers une distribution Linux.":"نموذج سطح مكتب مستوحى من تونس ومصمم ليتطور نحو توزيعة Linux.",
    "Version":"الإصدار","Base système":"قاعدة النظام","À étudier — aucun choix final":"قيد الدراسة — لم يُتخذ قرار نهائي",
    "Fonctions système réelles":"وظائف النظام الحقيقية","Non intégrées dans cette maquette":"غير مدمجة في هذا النموذج",
    "Cette page web ne démarre pas un ordinateur, ne gère pas ses fichiers ni ses périphériques, et ne réalise pas d’installation.":"صفحة الويب هذه لا تقلع الحاسوب ولا تدير ملفاته أو أجهزته ولا تثبّت نظامًا.",
    "EXPÉRIENCE WEB · CONCEPT":"تجربة الويب · نموذج تجريبي",
    "Le monde, à portée de main.":"العالم بين يديك.",
    "Le navigateur intégré n’est pas connecté. Cette préversion n’ouvre aucun site Web.":"المتصفح المدمج غير متصل. هذه المعاينة لا تفتح مواقع الويب.",
    "Navigation Web":"تصفح الويب","À développer":"قيد التطوير",
    "Favoris et téléchargements":"المفضلة والتنزيلات",
    "Arrière-plan du bureau":"خلفية سطح المكتب",
    "Choisissez un fond pour cette maquette. Le choix est mémorisé dans ce navigateur.":"اختر خلفية لهذا النموذج. سيُحفظ اختيارك في هذا المتصفح.",
    "Restaurer le fond initial":"استعادة الخلفية الافتراضية","Fond 01":"الخلفية 01","Fond 02":"الخلفية 02",
    "Fond 03":"الخلفية 03","Fond 04":"الخلفية 04","Fond 05":"الخلفية 05","Fond 06":"الخلفية 06",
    "Côte de Sidi Bou Saïd":"ساحل سيدي بوسعيد","Médina de Tunis":"مدينة تونس العتيقة","Dunes du Sahara":"كثبان الصحراء",
    "Oasis du Sud":"واحة الجنوب","Amphithéâtre d’El Jem":"مدرّج الجم","Nuit tunisienne":"ليلة تونسية",
    "Aperçu 0.3":"معاينة 0.3","0.3 · Prototype Web":"0.3 · نموذج ويب",
    "0.4.5 · Prototype Web":"0.4.5 · نموذج ويب",
    "Fond sans logo":"خلفية بلا شعار","Choisir ":"اختيار ",
    "Saisissez le nom d’une application.":"اكتب اسم تطبيق.",
    "Aucune application TANIT correspondante.":"لا يوجد تطبيق TANIT مطابق.",
    "Mode jour":"الوضع النهاري"
  }
};

(() => {
  const select = document.getElementById("language-select");
  if (!select) return;
  const originals = new WeakMap();
  const originalAttributes = new WeakMap();
  const attributeNames = ["placeholder", "title", "aria-label", "aria-describedby"];

  function translate(value, language) {
    const dictionary = tanitTranslations[language] || {};
    let result = value;
    Object.entries(dictionary).sort((a, b) => b[0].length - a[0].length).forEach(([source, target]) => {
      result = result.split(source).join(target);
    });
    return result;
  }

  function excluded(element) {
    return Boolean(element && element.closest && element.closest("[data-no-translate]"));
  }

  function translateText(node, language) {
    if (excluded(node.parentElement)) return;
    if (!originals.has(node)) originals.set(node, node.nodeValue);
    node.nodeValue = translate(originals.get(node), language);
  }

  function translateAttributes(element, language) {
    if (excluded(element)) return;
    let saved = originalAttributes.get(element);
    if (!saved) {
      saved = {};
      originalAttributes.set(element, saved);
    }
    attributeNames.forEach(name => {
      if (!element.hasAttribute(name)) return;
      if (saved[name] === undefined) saved[name] = element.getAttribute(name);
      element.setAttribute(name, translate(saved[name], language));
    });
  }

  function translateTree(root, language) {
    if (!root) return;
    if (root.nodeType === Node.TEXT_NODE) {
      translateText(root, language);
      return;
    }
    if (root.nodeType === Node.ELEMENT_NODE && excluded(root)) return;
    if (root.nodeType === Node.ELEMENT_NODE) translateAttributes(root, language);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) translateText(walker.currentNode, language);
    if (root.querySelectorAll) root.querySelectorAll("*").forEach(element => translateAttributes(element, language));
  }

  window.tanitTranslate = value => translate(value, select.value);
  window.applyTanitLanguage = language => {
    if (!["fr", "en", "ar"].includes(language)) language = "fr";
    select.value = language;
    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    window.tanitLocale = language === "ar" ? "ar-TN" : language === "en" ? "en-US" : "fr-FR";
    document.title = translate("TANIT OS — Aperçu", language);
    translateTree(document.body, language);
    try { localStorage.setItem("tanit-language", language); } catch (_) {}
    if (typeof window.tick === "function") window.tick();
  };

  select.addEventListener("change", () => window.applyTanitLanguage(select.value));
  let saved = "fr";
  try { saved = localStorage.getItem("tanit-language") || "fr"; } catch (_) {}
  window.applyTanitLanguage(saved);

  const observer = new MutationObserver(records => {
    records.forEach(record => record.addedNodes.forEach(node => translateTree(node, select.value)));
  });
  observer.observe(document.body, { childList: true, subtree: true });
})();
