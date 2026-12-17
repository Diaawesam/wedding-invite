/* Wedding invitation — behaviour. No build step, no dependencies. */
(() => {
    'use strict';

    const PAGE_URL = 'https://diaawesam.github.io/wedding-invite/';
    const PLACE = 'المعادي، القاهرة';
    const TITLE = 'حفل زفاف إيهاب وليلى';
    const SHARE_TEXT = 'دعوة فرح إيهاب وليلى — الثلاثاء ٢٧ أبريل ٢٠٢٧، الساعة ٧ مساءً، المعادي، القاهرة.';
    const WHEN = '2027-04-27T19:00:00+02:00';

    // رقم واتساب اللي هتستقبل عليه التهنئات — الصيغة الدولية بدون + وبدون مسافات (مثال: 201140330080).
    // سايبه فاضي لحد ما يتبعت؛ وهو فاضي، واتساب بيفتح والزائر يختار المحادثة بنفسه.
    const GUESTBOOK_PHONE = '';

    const AR = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
    const ar = (n) => String(n).replace(/[0-9]/g, (d) => AR[+d]);

    const el = (tag, cls, html) => {
        const n = document.createElement(tag);
        if (cls) n.className = cls;
        if (html != null) n.innerHTML = html;
        return n;
    };

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const calm = () => reduceMotion.matches;

    /* ---------- music ---------- */
    const music = document.getElementById('music');
    const soundBtn = document.getElementById('sound');
    let started = false;
    let muted = false;
    let fadeTimer = null;

    const fadeTo = (target, ms) => {
        if (fadeTimer) clearInterval(fadeTimer);
        const from = music.volume;
        const steps = Math.max(1, Math.round(ms / 60));
        let i = 0;
        fadeTimer = setInterval(() => {
            i++;
            music.volume = Math.min(1, Math.max(0, from + ((target - from) * i) / steps));
            if (i >= steps) { clearInterval(fadeTimer); fadeTimer = null; }
        }, 60);
    };

    const paintSound = () => {
        soundBtn.classList.toggle('is-muted', muted);
        soundBtn.classList.toggle('is-playing', started && !muted);
        soundBtn.setAttribute('aria-pressed', String(muted));
        soundBtn.setAttribute('aria-label', muted ? 'تشغيل الموسيقى' : 'كتم الموسيقى');
    };

    const play = (ms) => {
        const p = music.play();
        if (p && p.catch) p.catch(() => {});
        fadeTo(0.5, ms);
    };

    const startMusic = () => {
        if (started || muted) return;
        started = true;
        music.volume = 0;
        play(1600);
        paintSound();
    };

    soundBtn.addEventListener('click', () => {
        // first tap on the disc starts the track, later taps mute and unmute
        if (!started) {
            muted = false;
            started = true;
            music.volume = 0;
            play(900);
            paintSound();
            return;
        }
        muted = !muted;
        if (muted) {
            fadeTo(0, 500);
            setTimeout(() => { if (muted) music.pause(); }, 520);
        } else {
            play(700);
        }
        paintSound();
    });

    /* ---------- open / close ---------- */
    const openBtn = document.getElementById('open');
    const closeTop = document.getElementById('close-top');
    const closeBottom = document.getElementById('close-bottom');

    const open = () => {
        document.body.classList.add('is-open');
        startMusic();
        window.scrollTo({ top: 0, behavior: 'auto' });
        document.getElementById('verse').scrollIntoView({ block: 'start', behavior: 'smooth' });
        requestAnimationFrame(() => { sizeAll(); setTimeout(sizeAll, 260); });
    };

    const close = () => {
        document.body.classList.remove('is-open');
        if (started && !muted) {
            fadeTo(0, 700);
            setTimeout(() => { music.pause(); music.currentTime = 0; started = false; }, 760);
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
    };

    openBtn.addEventListener('click', open);
    closeTop.addEventListener('click', close);
    closeBottom.addEventListener('click', close);

    /* ---------- countdown, scratched away like the reference ---------- */
    const target = new Date(WHEN).getTime();
    const units = {
        d: document.getElementById('cd-d'),
        h: document.getElementById('cd-h'),
        m: document.getElementById('cd-m'),
        s: document.getElementById('cd-s'),
    };

    const tick = () => {
        const diff = Math.max(0, target - Date.now());
        const secs = Math.floor(diff / 1000);
        units.d.textContent = ar(Math.floor(secs / 86400));
        units.h.textContent = ar(Math.floor((secs % 86400) / 3600));
        units.m.textContent = ar(Math.floor((secs % 3600) / 60));
        units.s.textContent = ar(secs % 60);
    };
    tick();
    setInterval(tick, 1000);

    const paintCover = (canvas, label) => {
        const ctx = canvas.getContext('2d');
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = canvas.width / dpr;
        const h = canvas.height / dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);
        const g = ctx.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, '#771822');
        g.addColorStop(0.5, '#6e1a23');
        g.addColorStop(1, '#4e1318');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(233, 201, 174, 0.4)';
        ctx.lineWidth = 1;
        ctx.strokeRect(5.5, 5.5, w - 11, h - 11);
        ctx.fillStyle = 'rgba(255, 246, 226, 0.18)';
        for (let i = 0; i < 18; i++) {
            ctx.beginPath();
            ctx.arc((((i * 37) % 100) / 100) * w, (((i * 61) % 100) / 100) * h, 1, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = 'rgba(233, 201, 174, 0.95)';
        ctx.font = '600 ' + Math.max(10, Math.round(Math.min(w, h) * 0.24)) + 'px Cairo, sans-serif';
        ctx.fillText(label || 'امسح', w / 2, h / 2);
    };

    const covers = [];

    const makeCover = (canvas, label) => {
        const cell = canvas.parentElement;
        let w = 0;
        let painting = false;
        let last = null;
        let opened = false;

        const size = () => {
            const r = cell.getBoundingClientRect();
            if (!r.width) return;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            w = r.width;
            canvas.width = Math.round(r.width * dpr);
            canvas.height = Math.round(r.height * dpr);
            paintCover(canvas, label);
        };

        const reveal = () => {
            if (opened) return;
            opened = true;
            cell.classList.add('is-open');
            canvas.setAttribute('aria-hidden', 'true');
        };

        const ratio = () => {
            const ctx = canvas.getContext('2d');
            const step = Math.max(2, Math.round(Math.min(window.devicePixelRatio || 1, 2)));
            const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
            let clear = 0;
            let total = 0;
            for (let y = 0; y < canvas.height; y += step) {
                for (let x = 0; x < canvas.width; x += step) {
                    total++;
                    if (data[(y * canvas.width + x) * 4 + 3] < 40) clear++;
                }
            }
            return total ? clear / total : 0;
        };

        const dot = (x, y) => {
            const ctx = canvas.getContext('2d');
            ctx.globalCompositeOperation = 'destination-out';
            ctx.beginPath();
            ctx.arc(x, y, Math.max(11, w * 0.26), 0, Math.PI * 2);
            ctx.fill();
        };

        const move = (e) => {
            if (!painting) return;
            const r = canvas.getBoundingClientRect();
            const x = e.clientX - r.left;
            const y = e.clientY - r.top;
            if (last) {
                const dx = x - last[0];
                const dy = y - last[1];
                const steps = Math.max(1, Math.ceil(Math.hypot(dx, dy) / 6));
                for (let i = 1; i <= steps; i++) dot(last[0] + (dx * i) / steps, last[1] + (dy * i) / steps);
            }
            dot(x, y);
            last = [x, y];
            if (ratio() > 0.42) reveal();
        };

        canvas.addEventListener('pointerdown', (e) => {
            painting = true;
            last = null;
            try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
            move(e);
        });
        canvas.addEventListener('pointermove', move);
        const stop = () => {
            if (!painting) return;
            painting = false;
            last = null;
            if (ratio() > 0.3) reveal();
        };
        canvas.addEventListener('pointerup', stop);
        canvas.addEventListener('pointercancel', stop);
        canvas.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                reveal();
            }
        });
        canvas.addEventListener('click', () => {
            if (!opened && ratio() > 0.05) reveal();
        });

        const api = { size, reveal };
        covers.push(api);
        return api;
    };

    Array.prototype.forEach.call(document.querySelectorAll('.cd-cover'), (canvas) => {
        makeCover(canvas, canvas.getAttribute('data-label'));
    });

    const sizeAll = () => covers.forEach((c) => c.size());
    requestAnimationFrame(() => requestAnimationFrame(sizeAll));
    window.addEventListener('resize', sizeAll);
    window.addEventListener('orientationchange', sizeAll);
    setTimeout(sizeAll, 400);

    /* ---------- the month, with the day marked ---------- */
    const calGrid = document.getElementById('cal-grid');
    if (calGrid) {
        const WEEK = ['س', 'ح', 'ن', 'ث', 'ر', 'خ', 'ج'];
        WEEK.forEach((d) => calGrid.appendChild(el('span', 'cal-dow', d)));
        const first = new Date(2027, 3, 1).getDay(); // 0 = Sunday
        const offset = (first + 1) % 7; // Saturday-first grid
        for (let i = 0; i < offset; i++) calGrid.appendChild(el('span', 'cal-pad'));
        for (let day = 1; day <= 30; day++) {
            const cell = el('span', 'cal-day', ar(day));
            if (day === 27) {
                cell.className = 'cal-day is-wedding';
                cell.innerHTML = ar(day) + '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#heart" /></svg>';
                cell.setAttribute('aria-label', '٢٧ أبريل — يوم الفرح');
            }
            calGrid.appendChild(cell);
        }
    }

    /* ---------- links ---------- */
    const gcal = document.getElementById('gcal');
    if (gcal) {
        gcal.href =
            'https://calendar.google.com/calendar/render?action=TEMPLATE' +
            '&text=' + encodeURIComponent(TITLE) +
            '&dates=20270427T190000/20270427T230000' +
            '&ctz=' + encodeURIComponent('Africa/Cairo') +
            '&location=' + encodeURIComponent(PLACE) +
            '&details=' + encodeURIComponent(SHARE_TEXT + '\n' + PAGE_URL);
    }

    const mapLink = document.getElementById('map');
    if (mapLink) mapLink.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(PLACE);

    const wa = document.getElementById('sh-wa');
    if (wa) wa.href = 'https://wa.me/?text=' + encodeURIComponent(SHARE_TEXT + '\n' + PAGE_URL);
    const fb = document.getElementById('sh-fb');
    if (fb) fb.href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(PAGE_URL);
    const tg = document.getElementById('sh-tg');
    if (tg) tg.href = 'https://t.me/share/url?url=' + encodeURIComponent(PAGE_URL) + '&text=' + encodeURIComponent(SHARE_TEXT);

    /* ---------- share ---------- */
    const copyText = (text, done, fail) => {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(done).catch(fail);
            return;
        }
        fail();
    };

    const shareCopy = document.getElementById('sh-copy');
    if (shareCopy) {
        shareCopy.addEventListener('click', () => {
            copyText(PAGE_URL, () => {
                shareCopy.querySelector('span').textContent = 'الرابط اتنسخ ✓';
                setTimeout(() => { shareCopy.querySelector('span').textContent = 'انسخ الرابط'; }, 2200);
            }, () => window.prompt('انسخ الرابط:', PAGE_URL));
        });
    }

    /* ---------- guestbook ---------- */
    const gName = document.getElementById('g-name');
    const gMsg = document.getElementById('g-msg');
    const gNote = document.getElementById('g-note');

    const compose = () => {
        const n = gName.value.trim();
        const m = gMsg.value.trim();
        if (!m) return '';
        return (n ? 'تهنئة من ' + n + ':' : 'تهنئة:') + '\n' + m + '\n\n— من دعوة فرح إيهاب وليلى';
    };

    document.getElementById('g-send').addEventListener('click', () => {
        const text = compose();
        if (!text) {
            gNote.textContent = 'اكتب تهنئتك الأول';
            gMsg.focus();
            return;
        }
        const phone = GUESTBOOK_PHONE.replace(/[^0-9]/g, '');
        window.open('https://wa.me/' + phone + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
        gNote.textContent = 'لو واتساب مفتحش، اضغط «انسخ كلامي» وابعتها بنفسك';
    });

    document.getElementById('g-copy').addEventListener('click', () => {
        const text = compose();
        if (!text) {
            gNote.textContent = 'اكتب تهنئتك الأول';
            gMsg.focus();
            return;
        }
        copyText(text, () => { gNote.textContent = 'كلامك اتنسخ ✓'; }, () => {
            gMsg.focus();
            gMsg.select();
            gNote.textContent = 'الكلام متعلّم عليه — دوس نسخ';
        });
    });

    /* ---------- ambient motion: splash, hearts, auto scroll, reveal ---------- */
    const splash = document.getElementById('splash');
    const dropSplash = () => {
        if (!splash || splash.classList.contains('is-gone')) return;
        splash.classList.add('is-gone');
        setTimeout(() => { splash.style.display = 'none'; }, 950);
    };
    if (splash) {
        if (calm()) {
            splash.style.display = 'none';
        } else {
            setTimeout(dropSplash, 1600);
            splash.addEventListener('click', dropSplash);
        }
    }

    const cards = Array.prototype.slice.call(document.querySelectorAll('.card'));
    if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((en) => {
                if (!en.isIntersecting) return;
                en.target.classList.add('is-in');
                io.unobserve(en.target);
            });
        }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
        cards.forEach((c) => io.observe(c));
    } else {
        cards.forEach((c) => c.classList.add('is-in'));
    }

    const heartLayer = el('div', 'hearts');
    heartLayer.setAttribute('aria-hidden', 'true');
    document.body.appendChild(heartLayer);

    const heartSvg = () => {
        const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        s.setAttribute('viewBox', '0 0 24 24');
        s.setAttribute('aria-hidden', 'true');
        const u = document.createElementNS('http://www.w3.org/2000/svg', 'use');
        u.setAttribute('href', '#heart');
        s.appendChild(u);
        return s;
    };

    let heartTimer = null;

    const fallHeart = () => {
        if (heartLayer.childElementCount > 12) return;
        const h = el('span', 'heart-fall');
        const size = 9 + Math.random() * 11;
        h.style.width = size + 'px';
        h.style.height = size + 'px';
        h.style.left = Math.random() * 94 + '%';
        h.style.opacity = String(0.22 + Math.random() * 0.2);
        h.style.animationDuration = (9 + Math.random() * 6).toFixed(1) + 's';
        h.appendChild(heartSvg());
        heartLayer.appendChild(h);
        h.addEventListener('animationend', () => h.remove());
    };

    let clearTimer = null;

    /* keep falling hearts off the action buttons so nothing sits on top of a tap target */
    const clearButtons = () => {
        const kids = heartLayer.children;
        if (!kids.length) return;
        const btns = Array.prototype.slice.call(document.querySelectorAll('.btn'));
        const rects = btns.map((b) => b.getBoundingClientRect())
            .filter((r) => r.bottom > -40 && r.top < window.innerHeight + 40);
        Array.prototype.forEach.call(kids, (h) => {
            if (!rects.length) { h.classList.remove('is-clear'); return; }
            const r = h.getBoundingClientRect();
            const hit = rects.some((q) => r.right > q.left && r.left < q.right && r.bottom > q.top && r.top < q.bottom);
            h.classList.toggle('is-clear', hit);
        });
    };

    const heartsOn = () => {
        if (calm() || heartTimer) return;
        heartTimer = setInterval(fallHeart, 700);
        clearTimer = setInterval(clearButtons, 250);
        fallHeart();
    };

    const heartsOff = () => {
        if (clearTimer) { clearInterval(clearTimer); clearTimer = null; }
        if (heartTimer) { clearInterval(heartTimer); heartTimer = null; }
        heartLayer.textContent = '';
    };

    const flyHearts = (x, y) => {
        if (calm()) return;
        for (let i = 0; i < 3; i++) {
            const h = el('span', 'heart-fly');
            const size = 8 + Math.random() * 8;
            h.style.width = size + 'px';
            h.style.height = size + 'px';
            h.style.left = x + 'px';
            h.style.top = y + 'px';
            h.style.setProperty('--dx', (Math.random() * 60 - 30).toFixed(0) + 'px');
            h.style.setProperty('--dy', (-60 - Math.random() * 50).toFixed(0) + 'px');
            h.style.animationDelay = i * 70 + 'ms';
            h.appendChild(heartSvg());
            heartLayer.appendChild(h);
            h.addEventListener('animationend', () => h.remove());
        }
    };

    const SPEED = 28;
    let autoOn = false;
    let autoRaf = 0;
    let lastT = 0;
    let autoY = 0;
    let resumeT = 0;

    const maxY = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const autoStep = (t) => {
        if (!autoOn) return;
        if (!lastT) lastT = t;
        const dt = Math.min(0.1, (t - lastT) / 1000);
        lastT = t;
        // keep our own position: adding to window.scrollY each frame loses the
        // fraction on browsers that round the scroll offset, and the crawl stalls
        autoY += SPEED * dt;
        if (autoY >= maxY() - 1) {
            window.scrollTo(0, maxY());
            stopAuto(false);
            return;
        }
        window.scrollTo(0, autoY);
        autoRaf = requestAnimationFrame(autoStep);
    };

    const startAuto = () => {
        if (calm() || autoOn) return;
        if (!document.body.classList.contains('is-open')) return;
        if (window.scrollY >= maxY() - 2) return;
        autoOn = true;
        autoY = window.scrollY;
        lastT = 0;
        autoRaf = requestAnimationFrame(autoStep);
    };

    const stopAuto = (pause) => {
        autoOn = false;
        if (autoRaf) cancelAnimationFrame(autoRaf);
        autoRaf = 0;
        lastT = 0;
        if (pause) {
            clearTimeout(resumeT);
            resumeT = setTimeout(() => {
                if (document.body.classList.contains('is-open')) startAuto();
            }, 4200);
        }
    };

    ['touchstart', 'touchmove', 'wheel', 'keydown'].forEach((ev) => {
        window.addEventListener(ev, () => { if (autoOn) stopAuto(true); }, { passive: true });
    });

    openBtn.addEventListener('click', () => {
        heartsOn();
        setTimeout(startAuto, 1100);
    });

    const shutDown = () => { stopAuto(false); heartsOff(); };
    closeTop.addEventListener('click', shutDown);
    closeBottom.addEventListener('click', shutDown);

    window.addEventListener('pointerdown', (e) => {
        if (!document.body.classList.contains('is-open')) return;
        flyHearts(e.clientX, e.clientY);
    }, { passive: true });

    if (reduceMotion.addEventListener) {
        reduceMotion.addEventListener('change', () => {
            if (calm()) { stopAuto(false); heartsOff(); }
        });
    }
})();
