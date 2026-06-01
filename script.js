document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll Reveal Animation (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // 스킬 영역 도달 시 게이지바 애니메이션 작동
                if (entry.target.classList.contains('skills-section') || entry.target.querySelector('.apple-bar')) {
                    animateProgressBars();
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.08,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });

    // 2. Animate Progress Bars
    function animateProgressBars() {
        const progressBars = document.querySelectorAll('.apple-bar span');
        progressBars.forEach(bar => {
            const targetWidth = bar.style.width;
            bar.style.width = '0';
            setTimeout(() => {
                bar.style.width = targetWidth;
            }, 150);
        });
    }

    // Hero Section Load (즉시 로드 트리거)
    setTimeout(() => {
        const hero = document.getElementById('hero');
        if (hero) {
            hero.style.opacity = '1';
            hero.style.transform = 'translateY(0)';
        }
    }, 100);

    // 3. Contact Form Submission (Simulated)
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('name').value;
            const statusMessage = formStatus;

            statusMessage.innerHTML = '메시지를 전송 중입니다...';
            statusMessage.style.color = '#94a3b8'; // Slate secondary text

            setTimeout(() => {
                statusMessage.innerHTML = `감사합니다, ${name}님. 메시지가 성공적으로 임시 발송되었습니다.`;
                statusMessage.style.color = '#06b6d4'; // Cyber Cyan Primary
                
                contactForm.reset();

                setTimeout(() => {
                    statusMessage.innerHTML = '';
                }, 4000);
            }, 1200);
        });
    }
});
