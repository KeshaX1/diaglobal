// Home-only copy extends the existing language switcher before DOMContentLoaded.
HOME_TRANSLATIONS.tr.modern = {
    disciplines: 'İHRACAT / İTHALAT / LOJİSTİK / TEDARİK',
    eyebrow: 'DIA GLOBAL · DIŞ TİCARET',
    title: 'Yeni pazarlar.<br>Güçlü bağlantılar.',
    intro: 'İşinizi dünyaya bağlayan çözümler. İhracattan tedarike, dış ticaretin her adımında yanınızdayız.',
    explore: 'Çözümlerimizi keşfedin', aboutLink: 'Dia Global’i tanıyın',
    scroll: 'Daha fazlasını keşfedin',
    about: 'BİZ KİMİZ?', aboutTitle: 'Dünyayla ticaret,<br>güvenle büyüme.',
    aboutText: 'Her işin farklı bir hedefi, her pazarın kendine özgü dinamikleri var. Dia Global olarak ihtiyaçlarınızı anlıyor; doğru ürünü, doğru tedarikçiyi ve doğru lojistik çözümünü bir araya getiriyoruz.',
    aboutNote: 'İlk görüşmeden teslimata kadar, tüm süreci birlikte planlıyoruz.',
    approach: 'YAKLAŞIMIMIZ', approachTitle: 'Siz hedefe odaklanın.<br>Biz süreci yönetelim.',
    approachText: 'Tedarik, evrak, gümrük ve sevkiyat. Birbirine bağlı tüm adımları koordine ediyor, işinizin ilerlemesi için açık iletişim ve planlı operasyonla çalışıyoruz.',
    approachLink: 'Birlikte planlayalım',
    services: 'FAALİYET ALANLARIMIZ', servicesTitle: 'Ticaretin her adımında,<br>yanınızda.', allServices: 'Tüm hizmetler',
    export: 'İhracat çözümleri', exportText: 'Ürünlerinizi yeni pazarlara taşıyan ihracat süreçlerini birlikte planlayalım.',
    import: 'İthalat çözümleri', importText: 'İhtiyacınıza uygun ürünlerin yurt dışından teminini ve operasyonunu koordine edelim.',
    logistics: 'Gümrükleme & lojistik', logisticsText: 'Gümrükten teslimata, sevkiyatınızın tüm adımlarını bir arada yönetelim.',
    sourcing: 'Ürün & tedarik yönetimi', sourcingText: 'İşinize uygun kaynakları bulalım, satın alma sürecinizi birlikte şekillendirelim.',
    ctaLabel: 'BİRLİKTE İLERLEYELİM', ctaTitle: 'Bir sonraki pazarınız<br>bir görüşme uzağınızda.', ctaLink: 'İşinizi konuşalım'
};
HOME_TRANSLATIONS.en.modern = {
    disciplines: 'EXPORT / IMPORT / LOGISTICS / SOURCING',
    eyebrow: 'DIA GLOBAL · INTERNATIONAL TRADE',
    title: 'New markets.<br>Stronger connections.',
    intro: 'Solutions that connect your business to the world. From exports to sourcing, we’re with you at every step.',
    explore: 'Explore our solutions', aboutLink: 'Meet Dia Global', scroll: 'Discover more',
    about: 'WHO WE ARE', aboutTitle: 'Trade globally.<br>Grow with confidence.',
    aboutText: 'Every business has its own ambitions. Every market has its own dynamics. We understand your needs and bring together the right products, suppliers and logistics solutions.',
    aboutNote: 'From our first conversation to delivery, we plan every step with you.',
    approach: 'OUR APPROACH', approachTitle: 'Focus on your goals.<br>We’ll handle the details.',
    approachText: 'Sourcing, documentation, customs and shipping. We coordinate each connected step through clear communication and carefully planned operations.',
    approachLink: 'Let’s plan together', services: 'WHAT WE DO', servicesTitle: 'By your side.<br>At every step.', allServices: 'All services',
    export: 'Export solutions', exportText: 'Let’s plan the export operations that take your products into new markets.',
    import: 'Import solutions', importText: 'We coordinate international procurement and import operations around your needs.',
    logistics: 'Customs & logistics', logisticsText: 'From customs clearance to delivery, we bring every shipping step together.',
    sourcing: 'Products & sourcing', sourcingText: 'Find the right suppliers and shape a procurement process that works for your business.',
    ctaLabel: 'LET’S MOVE FORWARD', ctaTitle: 'Your next market.<br>One conversation away.', ctaLink: 'Let’s talk business'
};

Object.assign(HOME_TRANSLATIONS.tr.modern, {
    title: 'Dünyaya açılan ticaret,<br>güvenle kurulan bağlantılar.',
    intro: 'İhracattan ithalata, tedarikten teslimata; işinizi yeni pazarlara taşıyan süreçleri birlikte yönetiyoruz.',
    slide2Title: 'Doğru kaynaklarla,<br>güçlü bir gelecek.',
    slide2Text: 'İşinizin ihtiyacına uygun ürün ve tedarikçileri bir araya getiriyor, satın almadan sevkiyata kadar yanınızda oluyoruz.',
    slide3Title: 'Mesafeleri aşıyor,<br>işinizi dünyaya bağlıyoruz.',
    slide3Text: 'Gümrükleme ve lojistik adımlarını koordineli bir süreçte buluşturuyor, ticaretin her aşamasında açık iletişimle ilerliyoruz.',
    about: 'HAKKIMIZDA', servicesTitle: 'Dış ticaretin her alanında yanınızdayız',
    banner: 'Üretimin gücünü<br>dünyayla buluşturuyoruz.', more: 'Daha fazlasını keşfedin',
    follow: 'Bizi takip edin', contactDetails: 'İletişim bilgileri ve e-bülten'
});
Object.assign(HOME_TRANSLATIONS.en.modern, {
    title: 'Global trade.<br>Connections built on trust.',
    intro: 'From imports and exports to sourcing and delivery, we manage the steps that take your business into new markets.',
    slide2Title: 'The right resources.<br>A stronger future.',
    slide2Text: 'We connect you with products and suppliers that fit your business, supporting every step from purchasing to shipping.',
    slide3Title: 'Across borders.<br>Connected to the world.',
    slide3Text: 'We bring customs and logistics together in a coordinated process, with clear communication at every stage.',
    about: 'ABOUT US', servicesTitle: 'By your side in every area of international trade',
    banner: 'Connecting the power of production<br>with the world.', more: 'Discover more',
    follow: 'Follow us', contactDetails: 'Contact details and newsletter'
});

document.addEventListener('DOMContentLoaded', () => {
    const hero = document.querySelector('.dg-hero');
    const slides = [...document.querySelectorAll('.dg-hero-image')];
    const dots = [...document.querySelectorAll('[data-slide]')];
    const title = document.querySelector('#dg-hero-title');
    const description = document.querySelector('#dg-hero-description');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let index = 0;
    let paused = reducedMotion.matches;
    let timer;
    const renderSlide = () => {
        const titleKey = ['title', 'slide2Title', 'slide3Title'][index];
        const textKey = ['intro', 'slide2Text', 'slide3Text'][index];
        title.dataset.i18n = `modern.${titleKey}`;
        description.dataset.i18n = `modern.${textKey}`;
        title.innerHTML = HOME_TRANSLATIONS[currentLanguage].modern[titleKey];
        description.textContent = HOME_TRANSLATIONS[currentLanguage].modern[textKey];
        slides.forEach((slide, i) => slide.classList.toggle('is-active', i === index));
        dots.forEach((dot, i) => {
            dot.classList.toggle('is-active', i === index);
            dot.setAttribute('aria-pressed', String(i === index));
        });
    };
    const schedule = () => {
        clearTimeout(timer);
        if (!paused && !document.hidden && !hero.matches(':hover') && !hero.contains(document.activeElement)) {
            timer = setTimeout(() => { index = (index + 1) % slides.length; renderSlide(); schedule(); }, 6500);
        }
    };
    dots.forEach((dot, i) => dot.addEventListener('click', () => { index = i; renderSlide(); schedule(); }));
    document.querySelector('.dg-slider-next').addEventListener('click', () => { index = (index + 1) % slides.length; renderSlide(); schedule(); });
    reducedMotion.addEventListener('change', event => { paused = event.matches; schedule(); });
    hero.addEventListener('mouseenter', schedule);
    hero.addEventListener('mouseleave', schedule);
    hero.addEventListener('focusin', schedule);
    hero.addEventListener('focusout', () => setTimeout(schedule, 0));
    document.addEventListener('visibilitychange', schedule);
    document.querySelectorAll('[data-lang-option]').forEach(button => {
        button.addEventListener('click', () => {
            saveLanguage(button.dataset.langOption);
            applyHomeLanguage(button.dataset.langOption);
            renderSlide();
        });
    });
    applyHomeLanguage(currentLanguage);
    renderSlide();
    schedule();
});
HOME_TRANSLATIONS.tr.modern.office = 'Merkez Ofis';
HOME_TRANSLATIONS.en.modern.office = 'Head Office';
Object.assign(HOME_TRANSLATIONS.tr.modern, {
    footerKicker: 'BİRLİKTE İLERLEYELİM',
    footerTitle: 'İşinizin bir sonraki adımını konuşalım.',
    footerIntro: 'Tedarikten teslimata, ihtiyacınıza uygun bir yol haritası oluşturalım.',
    footerCta: 'Bizimle iletişime geçin',
    footerBrand: 'İhracat, ithalat ve tedarik süreçlerinde dünyayla aranızdaki bağlantıyı kuruyoruz.',
    footerCompany: 'Dia Global', footerSolutions: 'Çözümlerimiz', footerContact: 'İletişim',
    footerAddress: 'Çayiçi Mah. Yılmaz Cad. No: 33B D: 7<br>Sapanca, Sakarya · Türkiye',
    footerNewsletter: 'Dia Global’den haber alın',
    footerCopyright: '© 2026 Dia Global. Tüm hakları saklıdır.', footerKvkk: 'KVKK Aydınlatma Metni'
});
Object.assign(HOME_TRANSLATIONS.en.modern, {
    footerKicker: 'LET’S MOVE FORWARD',
    footerTitle: 'Let’s talk about your next step.',
    footerIntro: 'From sourcing to delivery, let’s build a plan around your needs.',
    footerCta: 'Get in touch',
    footerBrand: 'Connecting your business to the world through exports, imports and sourcing.',
    footerCompany: 'Dia Global', footerSolutions: 'Our solutions', footerContact: 'Contact',
    footerAddress: 'Çayiçi Mah. Yılmaz Cad. No: 33B D: 7<br>Sapanca, Sakarya · Türkiye',
    footerNewsletter: 'Stay in touch with Dia Global',
    footerCopyright: '© 2026 Dia Global. All rights reserved.', footerKvkk: 'Personal Data Notice'
});
