document.addEventListener('DOMContentLoaded', () => {

    // ==========================================================
    // BÖLÜM 1: NAVİGASYON VE YUMUŞAK KAYDIRMA İŞLEVLERİ
    // ==========================================================

    const hamburgerBtn = document.getElementById('hamburger-btn');
    const mainNav = document.getElementById('main-nav');

    if (hamburgerBtn && mainNav) {
        // Hamburger menü toggle işlevi
        hamburgerBtn.addEventListener('click', () => {
            mainNav.classList.toggle('open');
            hamburgerBtn.classList.toggle('is-active');
        });

        // Linke tıklayınca menüyü kapat
        mainNav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('open');
                hamburgerBtn.classList.remove('is-active');
            });
        });
    }

    // Yumuşak Kaydırma (Smooth Scrolling) İşlevi
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Header'ı kaydırınca değiştirme işlevi
    const header = document.querySelector('.main-header');
    if (header) {
        const progressBar = header.querySelector('.scroll-progress');

        window.addEventListener('scroll', () => {
            // Header'ı küçültme
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }

            // Scroll Progress Bar'ı güncelleme
            const scrollTop = document.documentElement.scrollTop;
            const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrollProgress = (scrollTop / scrollHeight) * 100;

            if (progressBar) {
                progressBar.style.width = scrollProgress + '%';
            }
        });
    }

    // ==========================================================
    // BÖLÜM 2: DİNAMİK METİN DEĞİŞİMİ (TYPING EFFECT)
    // ==========================================================
    
    const rotatingTextElement = document.getElementById('rotating-text');
    const textsToRotate = ["MARKA OTORİTESİ YARATAN", "SATIŞA DÖNÜŞEN", "VERİ GÜÇLÜ"];
    let textIndex = 0;

    if (rotatingTextElement) {
        function rotateText() {
            rotatingTextElement.textContent = "";
            const currentText = textsToRotate[textIndex];
            let charIndex = 0;

            const typing = setInterval(() => {
                if (charIndex < currentText.length) {
                    rotatingTextElement.textContent += currentText.charAt(charIndex);
                    charIndex++;
                } else {
                    clearInterval(typing);
                    setTimeout(deleting, 1800); 
                }
            }, 70); 

            const deleting = () => {
                const deleteInterval = setInterval(() => {
                    if (rotatingTextElement.textContent.length > 0) {
                        rotatingTextElement.textContent = rotatingTextElement.textContent.slice(0, -1);
                    } else {
                        clearInterval(deleteInterval);
                        textIndex = (textIndex + 1) % textsToRotate.length;
                        setTimeout(rotateText, 600);
                    }
                }, 40); 
            };
        }
        rotateText();
    }


    // ==========================================================
    // BÖLÜM 3: KAYDIRMA ANİMASYONLARI VE SAYIÇLAR (SCROLL EFFECTS)
    // ==========================================================
    
    // Intersection Observer: Elemanlar görünür olduğunda animasyonları başlatır.
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // 1. Reveal Animasyonu
                entry.target.classList.add('active');
                
                // 2. Sayı Sayma (Counter) Animasyonu (Hizmetler Bölümü)
                if (entry.target.classList.contains('key-stats')) {
                    startCounters(entry.target);
                    observer.unobserve(entry.target); // Animasyon sadece bir kez çalışsın
                }

                // 3. Bar Grafik Animasyonu (Hero Bölümü)
                if (entry.target.id === 'hero-charts') {
                    animateCharts(entry.target);
                }

                // 4. Halka Grafik Animasyonu (Hakkımızda Bölümü)
                if (entry.target.classList.contains('doughnut-chart')) {
                    entry.target.classList.add('animate');
                    observer.unobserve(entry.target);
                }
                observer.unobserve(entry.target); // Tüm animasyonlar sadece bir kez çalışsın ve stabil kalsın
            }
        });
    }, { threshold: 0.1 }); // %10'u göründüğünde tetikle

    // Reveal Öğelerini Gözlemle
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    // Grafik Konteynerini Gözlemle
    const heroCharts = document.getElementById('hero-charts');
    if (heroCharts) observer.observe(heroCharts);
    // Halka Grafik Konteynerini Gözlemle
    const doughnutChart = document.querySelector('.doughnut-chart');
    if (doughnutChart) observer.observe(doughnutChart);

    // Sayaç (Counter) Fonksiyonu
    function startCounters(container) {
        container.querySelectorAll('.stat-number').forEach(span => {
            const target = parseInt(span.getAttribute('data-target'));
            let current = 0;
            const increment = target / 100; // 100 adımda tamamlama

            const updateCounter = setInterval(() => {
                current += increment;
                if (current >= target) {
                    clearInterval(updateCounter);
                    current = target;
                }
                span.textContent = Math.floor(current);
            }, 15); // Sayma hızı
        });
    }

    // Bar Grafik Animasyon Fonksiyonu
    function animateCharts(container) {
        container.classList.add('charts-active');
        container.querySelectorAll('.bar-fill').forEach(bar => {
            const percent = bar.getAttribute('data-percent');
            setTimeout(() => { // Küçük bir gecikme ile daha akıcı başlar
                bar.style.height = percent + '%';
            }, 200);
        });
    }

    // ==========================================================
    // BÖLÜM 4: HİZMET DETAY MODALI İŞLEVSELLİĞİ
    // ==========================================================
    const serviceLinks = document.querySelectorAll('.service-link');
    const modal = document.getElementById('service-modal');
    const modalOverlay = document.getElementById('modal-overlay');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');

    if (modal) {
        serviceLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('data-modal-target');
                const contentSource = document.getElementById(targetId);

                if (contentSource) {
                    const title = contentSource.querySelector('.modal-content-title').textContent;
                    const bodyHTML = contentSource.innerHTML;
                    
                    modalTitle.textContent = title;
                    modalBody.innerHTML = bodyHTML;
                    
                    document.body.classList.add('modal-active');
                }
            });
        });

        const closeModal = () => {
            document.body.classList.remove('modal-active');
        };

        modalCloseBtn.addEventListener('click', closeModal);
        modalOverlay.addEventListener('click', closeModal);
    }

    // ==========================================================
    // BÖLÜM 5: BLOG KARUSELİ İŞLEVSELLİĞİ
    // ==========================================================
    const blogContainer = document.getElementById('blog-container');
    const prevBtn = document.getElementById('blog-prev');
    const nextBtn = document.getElementById('blog-next');

    if (blogContainer && prevBtn && nextBtn) {
        const scrollAmount = 370; // Bir kartın genişliği + boşluk

        nextBtn.addEventListener('click', () => {
            blogContainer.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });

        prevBtn.addEventListener('click', () => {
            blogContainer.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });
    }
});