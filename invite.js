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

    const startMusic = () => {
        if (started || muted) return;
        started = true;
        music.volume = 0;
        const p = music.play();
        if (p && p.catch) p.catch(() => {});
        fadeTo(0.5, 1600);
    };

    soundBtn.addEventListener('click', () => {
        muted = !muted;
        soundBtn.setAttribute('aria-pressed', String(muted));
        soundBtn.setAttribute('aria-label', muted ? 'تشغيل الموسيقى' : 'كتم الموسيقى');
        if (muted) {
            fadeTo(0, 500);
            setTimeout(() => { if (muted) music.pause(); }, 520);
        } else {
            started = true;
            const p = music.play();
            if (p && p.catch) p.catch(() => {});
            fadeTo(0.5, 700);
        }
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
        requestAnimationFrame(() => { sizeAll(); setTimeout(sizeAll, 240); });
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

    /* ---------- countdown ---------- */
    const target = new Date(WHEN).getTime();
    const cdD = document.getElementById('cd-d');
    const cdH = document.getElementById('cd-h');
    const cdM = document.getElementById('cd-m');

    const tick = () => {
        const diff = target - Date.now();
        if (diff <= 0) {
            cdD.textContent = ar(0); cdH.textContent = ar(0); cdM.textContent = ar(0);
            return;
        }
        const mins = Math.floor(diff / 60000);
        cdD.textContent = ar(Math.floor(mins / 1440));
        cdH.textContent = ar(Math.floor((mins % 1440) / 60));
        cdM.textContent = ar(mins % 60);
    };
    tick();
    setInterval(tick, 30000);

    /* ---------- links ---------- */
    const gcal = document.getElementById('gcal');
    gcal.href =
        'https://calendar.google.com/calendar/render?action=TEMPLATE' +
        '&text=' + encodeURIComponent(TITLE) +
        '&dates=20270427T190000/20270427T230000' +
        '&ctz=' + encodeURIComponent('Africa/Cairo') +
        '&location=' + encodeURIComponent(PLACE) +
        '&details=' + encodeURIComponent(SHARE_TEXT + '\n' + PAGE_URL);

    document.getElementById('map').href =
        'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(PLACE);

    document.getElementById('sh-wa').href = 'https://wa.me/?text=' + encodeURIComponent(SHARE_TEXT + '\n' + PAGE_URL);
    document.getElementById('sh-fb').href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(PAGE_URL);
    document.getElementById('sh-tg').href =
        'https://t.me/share/url?url=' + encodeURIComponent(PAGE_URL) + '&text=' + encodeURIComponent(SHARE_TEXT);

    const copyText = (text, done, fail) => {
        const fallback = () => {
            const t = document.createElement('textarea');
            t.value = text;
            t.setAttribute('readonly', '');
            t.style.position = 'fixed';
            t.style.top = '-1000px';
            document.body.appendChild(t);
            t.select();
            let ok = false;
            try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
            document.body.removeChild(t);
            if (ok) done(); else if (fail) fail();
        };
        let settled = false;
        const finish = (fn) => { if (settled) return; settled = true; clearTimeout(guard); fn(); };
        const guard = setTimeout(() => finish(fallback), 1200);
        if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(() => finish(done), () => finish(fallback));
        } else {
            finish(fallback);
        }
    };

    const shareCopy = document.getElementById('sh-copy');
    shareCopy.addEventListener('click', () => {
        copyText(PAGE_URL, () => {
            shareCopy.querySelector('span').textContent = 'الرابط اتنسخ ✓';
            setTimeout(() => { shareCopy.querySelector('span').textContent = 'انسخ الرابط'; }, 2200);
        }, () => window.prompt('انسخ الرابط:', PAGE_URL));
    });

    /* ---------- scratch to reveal ---------- */
    const PHOTO = null; // { src: 'couple.jpg', alt: 'إيهاب وليلى' } لما تبعت صورة العروسين
    const TILES = [
        { text: 'حُضُورُكُمْ أَجْمَلُ هَدِيَّة' },
        { text: 'فَرْحَتُنَا تَكْتَمِلُ بِيكُمْ' },
        { text: 'عَلَى الْخَيْرِ وَالْبَرَكَة' },
        { ayah: 'هُنَّ لِبَاسٌ لَّكُمْ وَأَنتُمْ لِبَاسٌ لَّهُنَّ' },
        { text: 'يَا رَبِّ تَمِّمْ عَلَى خَيْر' },
        { text: 'بِالْحُبِّ نَبْدَأُ وَبِالدُّعَاءِ نَكْبُر' },
    ];

    const el = (tag, cls, html) => {
        const n = document.createElement(tag);
        if (cls) n.className = cls;
        if (html != null) n.innerHTML = html;
        return n;
    };

    const paintCover = (canvas) => {
        const ctx = canvas.getContext('2d');
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = canvas.width / dpr;
        const h = canvas.height / dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const g = ctx.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, '#771822');
        g.addColorStop(0.5, '#6e1a23');
        g.addColorStop(1, '#4e1318');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        ctx.strokeStyle = 'rgba(233, 201, 174, 0.45)';
        ctx.lineWidth = 1;
        ctx.strokeRect(5.5, 5.5, w - 11, h - 11);
        ctx.fillStyle = 'rgba(255, 246, 226, 0.2)';
        for (let i = 0; i < 24; i++) {
            ctx.beginPath();
            ctx.arc((((i * 37) % 100) / 100) * w, (((i * 61) % 100) / 100) * h, 1, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = 'rgba(253, 243, 224, 0.95)';
        ctx.font = '600 ' + Math.round(Math.min(w, h) * 0.16) + 'px Cairo, sans-serif';
        ctx.fillText('امسح', w / 2, h / 2 + Math.min(w, h) * 0.04);
        ctx.fillStyle = 'rgba(233, 201, 174, 0.8)';
        ctx.font = Math.round(Math.min(w, h) * 0.12) + 'px serif';
        ctx.fillText('✦', w / 2, h / 2 - Math.min(w, h) * 0.24);
    };

    const makeTile = (item) => {
        const tile = el('div', 'tile');
        const inner = el('div', 'tile-inner' + (item.ayah ? ' is-ayah' : ''));
        if (item.photo) {
            const img = el('img');
            img.src = item.photo.src;
            img.alt = item.photo.alt || '';
            inner.appendChild(img);
        } else if (item.ayah) {
            inner.textContent = '﴿' + item.ayah + '﴾';
        } else {
            inner.textContent = item.text;
        }
        tile.appendChild(inner);

        const canvas = el('canvas');
        canvas.setAttribute('aria-label', 'امسح المربع لتكشف الرسالة');
        tile.appendChild(canvas);

        let w = 0;
        let painting = false;
        let last = null;
        let opened = false;
        let checkedAt = 0;

        const size = () => {
            const r = tile.getBoundingClientRect();
            if (!r.width) return;
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            w = r.width;
            canvas.width = Math.round(r.width * dpr);
            canvas.height = Math.round(r.height * dpr);
            paintCover(canvas);
        };

        const open = () => {
            if (opened) return;
            opened = true;
            tile.classList.add('is-open');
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
            ctx.arc(x, y, Math.max(12, w * 0.15), 0, Math.PI * 2);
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
            const now = Date.now();
            if (now - checkedAt > 180) {
                checkedAt = now;
                if (ratio() > 0.55) open();
            }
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
            if (ratio() > 0.45) open();
        };
        canvas.addEventListener('pointerup', stop);
        canvas.addEventListener('pointercancel', stop);

        tile._open = open;
        tile._size = size;
        return tile;
    };

    const grid = document.getElementById('scratch');
    const tiles = TILES.map((item) => {
        const t = makeTile(item);
        grid.appendChild(t);
        return t;
    });

    const sizeAll = () => tiles.forEach((t) => t._size && t._size());
    requestAnimationFrame(() => requestAnimationFrame(sizeAll));
    window.addEventListener('resize', sizeAll);
    window.addEventListener('orientationchange', sizeAll);
    setTimeout(sizeAll, 400);

    document.getElementById('reveal-all').addEventListener('click', () => tiles.forEach((t) => t._open && t._open()));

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
})();
