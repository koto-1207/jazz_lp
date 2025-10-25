// DOM要素の取得
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const scrollTopBtn = document.getElementById('scrollTop');
const header = document.querySelector('.header');

// ハンバーガーメニューのトグル
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// ナビゲーションリンククリック時の処理
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);

        if (targetSection) {
            const headerHeight = header.offsetHeight;
            const targetPosition = targetSection.offsetTop - headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }

        // モバイルメニューを閉じる
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

/*
 * ===========================================
 * ▼ 修正点 1
 * 重複する 'scroll' イベントリスナーを削除しました。
 * パフォーマンス向上のため、下部にある throttle() を使ったリスナーに処理を一本化します。
 * ===========================================
 */
// window.addEventListener('scroll', () => { ... }); // ← このブロック全体を削除


// スクロールトップボタンのクリック処理
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// スクロールアニメーション関数
function animateOnScroll() {
    const elements = document.querySelectorAll('.fade-in');

    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150; // 少し早めに表示開始

        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('visible');
        }
    });
}

// フォーム送信処理
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const formData = new FormData(contactForm);
        const submitButton = contactForm.querySelector('.submit-button');
        const originalText = submitButton.innerHTML;

        // 送信中の状態
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 送信中...';
        submitButton.disabled = true;

        // 実際の送信処理（ここではシミュレーション）
        setTimeout(() => {
            // 成功メッセージ
            submitButton.innerHTML = '<i class="fas fa-check"></i> 送信完了';
            // ▼ デザイン統一のため、背景色は変更せずCSS定義のままにします
            // submitButton.style.background = '#28a745'; // ← 緑色への変更をコメントアウト

            // フォームリセット
            contactForm.reset();

            // 3秒後に元の状態に戻す
            setTimeout(() => {
                submitButton.innerHTML = originalText;
                // submitButton.style.background = ''; // ← 背景色変更を削除
                submitButton.disabled = false;
            }, 3000);
        }, 2000);
    });
}

// ページ読み込み時のアニメーション
document.addEventListener('DOMContentLoaded', () => {
    // ヒーローセクションの要素にアニメーションクラスを追加
    const heroElements = document.querySelectorAll('.hero-content > *');
    heroElements.forEach((element, index) => {
        element.style.animationDelay = `${index * 0.3}s`;
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';

        setTimeout(() => {
            element.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 200);
    });

    // 各セクションの要素にfade-inクラスを追加
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        const elements = section.querySelectorAll('.news-item, .feature-item, .timetable-item, .artist-card, .access-item, .contact-item, .about-description, .about-features, .about-image, .access-map, .contact-form');
        elements.forEach((element, index) => {
            element.classList.add('fade-in');
            element.style.animationDelay = `${index * 0.1}s`;
        });
    });

    /*
     * ===========================================
     * ▼ 修正点 2
     * シックなデザインにするため、CSSで非表示にした
     * パーティクルや音符の生成処理を停止します。
     * ===========================================
     */
    // createParticles();
    // createMusicElements();
    // addJazzDecorations();

    // 初期アニメーション実行
    animateOnScroll();
});

// パーティクル効果の作成
function createParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    for (let i = 0; i < 15; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 6 + 's';
        particle.style.animationDuration = (Math.random() * 4 + 4) + 's';
        hero.appendChild(particle);
    }
}

// 音楽的な装飾要素の追加
function createMusicElements() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    const musicSymbols = ['♪', '♫', '♬', '♩', '♭', '♯', '♮', '♯', '♭'];

    for (let i = 0; i < 12; i++) {
        const musicElement = document.createElement('div');
        musicElement.className = 'music-note';
        musicElement.textContent = musicSymbols[Math.floor(Math.random() * musicSymbols.length)];
        musicElement.style.left = Math.random() * 100 + '%';
        musicElement.style.top = Math.random() * 100 + '%';
        musicElement.style.animationDelay = Math.random() * 8 + 's';
        musicElement.style.animationDuration = (Math.random() * 6 + 4) + 's';
        hero.appendChild(musicElement);
    }
}

// セクションごとのジャズ装飾要素を追加
function addJazzDecorations() {
    const sections = document.querySelectorAll('.section');

    sections.forEach((section, index) => {
        // セクションの背景にジャズ装飾を追加
        for (let i = 0; i < 3; i++) {
            const jazzElement = document.createElement('div');
            jazzElement.className = 'jazz-decoration';
            jazzElement.textContent = ['♪', '♫', '♬', '♩', '♭', '♯'][Math.floor(Math.random() * 6)];
            jazzElement.style.left = Math.random() * 100 + '%';
            jazzElement.style.top = Math.random() * 100 + '%';
            jazzElement.style.animationDelay = Math.random() * 10 + 's';
            jazzElement.style.animationDuration = (Math.random() * 8 + 6) + 's';
            section.appendChild(jazzElement);
        }
    });
}

// パフォーマンス最適化のためのthrottle関数
function throttle(func, limit) {
    let inThrottle;
    return function () {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// スクロールイベントをthrottleで最適化
window.addEventListener('scroll', throttle(() => {
    const scrollY = window.scrollY;

    /*
     * ===========================================
     * ▼ 修正点 3
     * ヘッダーの背景色をJSで変更する処理を削除します。
     * CSSで定義したダークな背景色 (var(--dark-color)) が
     * スクロールしても維持されるようになります。
     * ===========================================
     */
    // if (scrollY > 100) {
    //     header.style.background = 'rgba(255, 255, 255, 0.98)';
    //     header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
    // } else {
    //     header.style.background = 'rgba(255, 255, 255, 0.95)';
    //     header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    // }

    // スクロールトップボタンの表示/非表示
    if (scrollY > 500) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }

    // スクロールアニメーション
    animateOnScroll();
}, 16)); // 60fps

/*
 * ===========================================
 * ▼ 修正点 4
 * JSによるマウスホバーエフェクトを削除します。
 * CSSの :hover 疑似クラスによる定義に任せることで、
 * 競合を防ぎ、パフォーマンスを向上させます。
 * ===========================================
 */
// document.addEventListener('DOMContentLoaded', () => { ... }); // ← このブロック全体を削除


// キーボードナビゲーション対応
document.addEventListener('keydown', (e) => {
    // ESCキーでモバイルメニューを閉じる
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }

    // Tabキーでナビゲーション
    if (e.key === 'Tab') {
        const focusableElements = document.querySelectorAll('a, button, input, textarea, select');
        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey && document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
        }
    }
});

// ローディングアニメーション
window.addEventListener('load', () => {
    // ページ読み込み完了時の処理
    document.body.classList.add('loaded');

    // ヒーローセクションのアニメーション開始
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.opacity = '1';
        heroContent.style.transform = 'translateY(0)';
    }
});

// エラーハンドリング
window.addEventListener('error', (e) => {
    console.error('JavaScript Error:', e.error);
});

// リサイズ時の処理
window.addEventListener('resize', throttle(() => {
    // モバイルメニューが開いている場合は閉じる
    if (window.innerWidth > 768 && navMenu.classList.contains('active')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
}, 250));

// アクセシビリティ向上のための処理
document.addEventListener('DOMContentLoaded', () => {
    // フォーカス可能な要素にフォーカスリングを追加
    const focusableElements = document.querySelectorAll('a, button, input, textarea, select');

    focusableElements.forEach(element => {
        element.addEventListener('focus', () => {
            /*
             * ===========================================
             * ▼ 修正点 5
             * フォーカスリングの色を赤からゴールドに変更します。
             * ===========================================
             */
            element.style.outline = '2px solid #D4AF37'; // ゴールド
            element.style.outlineOffset = '2px';
        });

        element.addEventListener('blur', () => {
            element.style.outline = 'none';
        });
    });

    // スキップリンクの追加
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.textContent = 'メインコンテンツにスキップ';
    skipLink.className = 'skip-link';
    /*
     * ===========================================
     * ▼ 修正点 6
     * スキップリンクの配色を赤/白から
     * ゴールド/ダーク（サイトの基調色）に変更します。
     * ===========================================
     */
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 6px;
        background: #D4AF37; /* ゴールド */
        color: #1A1D24; /* ダーク（背景色） */
        padding: 8px;
        text-decoration: none;
        z-index: 10000;
        transition: top 0.3s;
        font-weight: 700;
    `;

    skipLink.addEventListener('focus', () => {
        skipLink.style.top = '6px';
    });

    skipLink.addEventListener('blur', () => {
        skipLink.style.top = '-40px';
    });

    document.body.insertBefore(skipLink, document.body.firstChild);
});

// パフォーマンス監視
if ('performance' in window) {
    window.addEventListener('load', () => {
        setTimeout(() => {
            const perfData = performance.getEntriesByType('navigation')[0];
            console.log('Page Load Time:', perfData.loadEventEnd - perfData.loadEventStart, 'ms');
        }, 0);
    });
}
