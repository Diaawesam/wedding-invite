/* Wedding invitation — additions on top of the lantern page.
   Everything here is inserted into the page React builds; app.js itself is untouched. */
(() => {
    'use strict';

    const PAGE_URL = 'https://diaawesam.github.io/wedding-invite/';
    const PLACE = 'المعادي، القاهرة';
    const TITLE = 'حفل زفاف إيهاب وليلى';
    // 2027-04-27 19:00 Africa/Cairo (EET, UTC+2 — Egypt's DST starts on the last Friday of April)
    const G_START = '20270427T190000';
    const G_END = '20270427T230000';
    const TZ = 'Africa/Cairo';

    // رقم واتساب اللي هتستقبل عليه التهنئات — الصيغة الدولية بدون + وبدون مسافات (مثال: 201140330080).
    // سايبه فاضي لحد ما يتبعت؛ وهو فاضي، واتساب بيفتح والزائر يختار المحادثة بنفسه.
    const GUESTBOOK_PHONE = '';

    const SHARE_TEXT = 'دعوة فرح إيهاب وليلى — الثلاثاء ٢٧ أبريل ٢٠٢٧، الساعة ٧ مساءً، المعادي، القاهرة.';

    const ICON = {
        calendar:
            '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.2" y="5" width="17.6" height="15.8" rx="3" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 3v4M16 3v4M3.4 10h17.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M12 13v5M9.6 15.4h4.8" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',
        gcal:
            '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.2" y="5" width="17.6" height="15.8" rx="3" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 3v4M16 3v4M3.4 10h17.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M8.5 15.2l2.4 2.4 4.6-4.8" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
        pin:
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s6.4-6.1 6.4-10.6A6.4 6.4 0 0 0 5.6 10.4C5.6 14.9 12 21 12 21z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="12" cy="10.3" r="2.3" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>',
        whatsapp:
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.4a8.5 8.5 0 0 0-7.2 12.9L3.6 20.4l4.2-1.1A8.5 8.5 0 1 0 12 3.4z" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M9.1 8.6c.3-.6.6-.5.9-.5.4 0 .5.1.7.5l.6 1.2c.1.2 0 .4-.1.6l-.4.5c-.1.2-.2.3 0 .6.4.6 1.5 1.6 2.2 1.9.3.1.4.1.6-.1l.5-.5c.2-.2.4-.2.6-.1l1.2.6c.2.1.3.2.3.5 0 .8-.5 1.6-1.3 1.8-.7.2-1.6.1-2.9-.5-1.9-.9-3.3-2.5-3.8-3.6-.5-1-.5-1.9-.2-2.6z" fill="currentColor"/></svg>',
        facebook:
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.6 21v-7.4h2.5l.4-2.9h-2.9V8.9c0-.8.2-1.4 1.5-1.4h1.5V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2h-2.5v2.9h2.5V21z" fill="currentColor"/></svg>',
        telegram:
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21.2 4.3 2.9 11.4c-.9.3-.9 1.4.1 1.6l4.4 1.3 1.6 5c.2.7 1 .8 1.4.3l2.4-2.6 4.4 3.2c.6.4 1.4.1 1.6-.7l2.8-13.4c.2-.9-.7-1.6-1.4-1.3zM9.4 13.9l8.1-5.3-6.6 6.3-.3 3z" fill="currentColor"/></svg>',
        link:
            '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.2 13.8a3.6 3.6 0 0 0 5.1 0l2.6-2.6a3.6 3.6 0 0 0-5.1-5.1l-1.3 1.3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M13.8 10.2a3.6 3.6 0 0 0-5.1 0l-2.6 2.6a3.6 3.6 0 0 0 5.1 5.1l1.3-1.3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    };

    const STAR =
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 15 9 22 12 15 15 12 22 9 15 2 12 9 9Z" fill="currentColor"/></svg>';

    function el(tag, cls, html) {
        const n = document.createElement(tag);
        if (cls) n.className = cls;
        if (html != null) n.innerHTML = html;
        return n;
    }

    function rule() {
        return el('span', 'inv-rule', '<span></span>' + STAR + '<span></span>');
    }

    function panel(cls) {
        const p = el('section', 'inv-panel ' + cls);
        return p;
    }

    function button(cls, icon, label, tag) {
        const b = el(tag || 'button', 'inv-btn ' + (cls || ''), icon + '<span>' + label + '</span>');
        if (!tag) b.type = 'button';
        return b;
    }

    function copyText(text, done, fail) {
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
    }

    function versePanel() {
        const p = panel('inv-verse');
        p.appendChild(rule());
        p.appendChild(el('p', 'inv-basmala', 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ'));
        p.appendChild(
            el(
                'p',
                'inv-ayah',
                '<span class="inv-quote">﴿</span>وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً<span class="inv-quote">﴾</span>'
            )
        );
        p.appendChild(el('p', 'inv-surah', 'من سورة الروم، الآية ٢١'));
        return p;
    }

    function actionsPanel() {
        const p = panel('inv-actions-panel');
        p.appendChild(el('p', 'inv-label', 'الموعد والمكان'));

        const ics = button('inv-btn--solid', ICON.calendar, 'أضف إلى التقويم', 'a');
        ics.href = 'event.ics';
        ics.setAttribute('download', 'wedding-ehab-laila.ics');
        ics.setAttribute('type', 'text/calendar');
        p.appendChild(ics);

        const gcal = button('', ICON.gcal, 'جوجل كالندر', 'a');
        gcal.href =
            'https://calendar.google.com/calendar/render?action=TEMPLATE' +
            '&text=' + encodeURIComponent(TITLE) +
            '&dates=' + G_START + '/' + G_END +
            '&ctz=' + encodeURIComponent(TZ) +
            '&location=' + encodeURIComponent(PLACE) +
            '&details=' + encodeURIComponent(SHARE_TEXT + '\n' + PAGE_URL);
        gcal.target = '_blank';
        gcal.rel = 'noopener';
        p.appendChild(gcal);

        p.appendChild(el('p', 'inv-place', 'المكان: <b>' + PLACE + '</b>'));

        const map = button('', ICON.pin, 'افتح المكان على الخريطة', 'a');
        map.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(PLACE);
        map.target = '_blank';
        map.rel = 'noopener';
        p.appendChild(map);

        return p;
    }

    function sharePanel() {
        const p = panel('inv-share-panel');
        p.appendChild(el('p', 'inv-label', 'شارك الدعوة'));
        const grid = el('div', 'inv-share-grid');

        const wa = button('', ICON.whatsapp, 'واتساب', 'a');
        wa.href = 'https://wa.me/?text=' + encodeURIComponent(SHARE_TEXT + '\n' + PAGE_URL);
        wa.target = '_blank';
        wa.rel = 'noopener';

        const fb = button('', ICON.facebook, 'فيسبوك', 'a');
        fb.href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(PAGE_URL);
        fb.target = '_blank';
        fb.rel = 'noopener';

        const tg = button('', ICON.telegram, 'تليجرام', 'a');
        tg.href =
            'https://t.me/share/url?url=' + encodeURIComponent(PAGE_URL) +
            '&text=' + encodeURIComponent(SHARE_TEXT);
        tg.target = '_blank';
        tg.rel = 'noopener';

        const copy = button('', ICON.link, 'انسخ الرابط');
        copy.addEventListener('click', () => {
            copyText(
                PAGE_URL,
                () => {
                    copy.querySelector('span').textContent = 'الرابط اتنسخ ✓';
                    setTimeout(() => { copy.querySelector('span').textContent = 'انسخ الرابط'; }, 2200);
                },
                () => window.prompt('انسخ الرابط:', PAGE_URL)
            );
        });

        [wa, fb, tg, copy].forEach((b) => grid.appendChild(b));
        p.appendChild(grid);
        return p;
    }

    // ست صورة العروسين هنا لو بعتها: { src: 'couple.jpg', alt: 'إيهاب وليلى' }
    const PHOTO = null;

    const TILES = [
        { text: 'حُضُورُكُمْ أَجْمَلُ هَدِيَّة' },
        { text: 'فَرْحَتُنَا تَكْتَمِلُ بِيكُمْ' },
        { text: 'عَلَى الْخَيْرِ وَالْبَرَكَة' },
        { ayah: 'هُنَّ لِبَاسٌ لَّكُمْ وَأَنتُمْ لِبَاسٌ لَّهُنَّ' },
        { text: 'يَا رَبِّ تَمِّمْ عَلَى خَيْر' },
        { text: 'بِالْحُبِّ نَبْدَأُ وَبِالدُّعَاءِ نَكْبُر' },
    ];

    function paintCover(canvas) {
        const ctx = canvas.getContext('2d');
        const w = canvas.width / (window.devicePixelRatio > 2 ? 2 : window.devicePixelRatio || 1);
        const dpr = window.devicePixelRatio > 2 ? 2 : window.devicePixelRatio || 1;
        const h = canvas.height / dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const g = ctx.createLinearGradient(0, 0, w, h);
        g.addColorStop(0, '#d7a558');
        g.addColorStop(0.45, '#c08b3e');
        g.addColorStop(1, '#9a6d28');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = 'rgba(255, 246, 226, 0.22)';
        for (let i = 0; i < 26; i++) {
            const x = ((i * 37) % 100) / 100 * w;
            const y = ((i * 61) % 100) / 100 * h;
            ctx.beginPath();
            ctx.arc(x, y, 1.1, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.fillStyle = 'rgba(255, 250, 240, 0.92)';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = '600 ' + Math.round(Math.min(w, h) * 0.17) + 'px Cairo, sans-serif';
        ctx.fillText('امسح', w / 2, h / 2 + Math.min(w, h) * 0.03);
        ctx.font = Math.round(Math.min(w, h) * 0.13) + 'px serif';
        ctx.fillStyle = 'rgba(255, 250, 240, 0.7)';
        ctx.fillText('✦', w / 2, h / 2 - Math.min(w, h) * 0.24);
    }

    function makeTile(item, index) {
        const tile = el('div', 'inv-tile');
        const inner = el('div', 'inv-tile-inner' + (item.ayah ? ' is-ayah' : ''));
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

        let dpr = 1;
        let w = 0;
        let h = 0;
        let painting = false;
        let last = null;
        let opened = false;
        let checkedAt = 0;

        const size = () => {
            const r = tile.getBoundingClientRect();
            if (!r.width) return false;
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            w = r.width;
            h = r.height;
            canvas.width = Math.round(w * dpr);
            canvas.height = Math.round(h * dpr);
            paintCover(canvas);
            return true;
        };

        const open = () => {
            if (opened) return;
            opened = true;
            tile.classList.add('is-open');
            canvas.style.pointerEvents = 'none';
        };

        const ratio = () => {
            const ctx = canvas.getContext('2d');
            const step = Math.max(2, Math.floor(dpr));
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
        requestAnimationFrame(() => requestAnimationFrame(size));
        return tile;
    }

    function scratchPanel() {
        const p = panel('inv-scratch-panel');
        p.appendChild(el('p', 'inv-scratch-head', 'امسح المربعات واكتشف'));
        p.appendChild(el('p', 'inv-scratch-sub', 'مرّر صباعك على كل مربع'));

        const grid = el('div', 'inv-grid');
        const tiles = TILES.map((item, i) => {
            const t = makeTile(item, i);
            grid.appendChild(t);
            return t;
        });
        p.appendChild(grid);

        const all = el('button', 'inv-reveal-all', 'اكشف الكل');
        all.type = 'button';
        all.addEventListener('click', () => tiles.forEach((t) => t._open && t._open()));
        p.appendChild(all);

        const resize = () => tiles.forEach((t) => t._size && t._size());
        window.addEventListener('resize', resize);
        window.addEventListener('orientationchange', resize);
        setTimeout(resize, 300);
        setTimeout(resize, 1200);
        return p;
    }


    function guestbookPanel() {
        const p = panel('inv-guest-panel');
        p.appendChild(rule());
        p.appendChild(el('p', 'inv-scratch-head', 'دفتر التهنئة'));
        p.appendChild(el('p', 'inv-scratch-sub', 'اكتب تهنئتك وتوصل على واتساب — من غير حساب ولا تسجيل'));

        const wrap = el('div', 'inv-guest');
        const name = el('input', 'inv-field');
        name.type = 'text';
        name.placeholder = 'اسمك (اختياري)';
        name.setAttribute('aria-label', 'اسمك');

        const msg = el('textarea', 'inv-field');
        msg.rows = 3;
        msg.placeholder = 'تهنئتك لإيهاب وليلى...';
        msg.setAttribute('aria-label', 'تهنئتك');

        const compose = () => {
            const n = name.value.trim();
            const m = msg.value.trim();
            if (!m) return '';
            return (n ? 'تهنئة من ' + n + ':' : 'تهنئة:') + '\n' + m + '\n\n— من دعوة فرح إيهاب وليلى';
        };

        const note = el('p', 'inv-note', '');

        const send = button('inv-btn--solid', ICON.whatsapp, 'ابعت على واتساب');
        send.addEventListener('click', () => {
            const text = compose();
            if (!text) {
                note.textContent = 'اكتب تهنئتك الأول';
                msg.focus();
                return;
            }
            const phone = GUESTBOOK_PHONE.replace(/[^0-9]/g, '');
            const url = 'https://wa.me/' + phone + '?text=' + encodeURIComponent(text);
            window.open(url, '_blank', 'noopener');
            note.textContent = 'لو واتساب مفتحش، اضغط «انسخ كلامي» وابعتها بنفسك';
        });

        const copy = button('', ICON.link, 'انسخ كلامي');
        copy.addEventListener('click', () => {
            const text = compose();
            if (!text) {
                note.textContent = 'اكتب تهنئتك الأول';
                msg.focus();
                return;
            }
            copyText(
                text,
                () => { note.textContent = 'كلامك اتنسخ ✓'; },
                () => { msg.focus(); msg.select(); note.textContent = 'الكلام متعلّم عليه — دوس نسخ'; }
            );
        });

        const row = el('div', 'inv-guest-row');
        row.appendChild(send);
        row.appendChild(copy);

        wrap.appendChild(name);
        wrap.appendChild(msg);
        wrap.appendChild(row);
        wrap.appendChild(note);
        p.appendChild(wrap);
        return p;
    }

    function mount() {
        const body = document.querySelector('.lan-body');
        if (!body) return;
        if (body.querySelector('.inv-verse')) return;

        const card = body.querySelector('.lan-card');
        const closeBtn = body.querySelector('.lan-close--bottom');

        body.insertBefore(versePanel(), body.firstChild);

        const extras = [actionsPanel(), sharePanel(), scratchPanel(), guestbookPanel()];
        extras.forEach((node) => body.insertBefore(node, closeBtn || null));

        if (!card) return;
    }

    const start = () => {
        const root = document.getElementById('root');
        if (!root) return;
        let queued = false;
        const check = () => {
            if (queued) return;
            queued = true;
            requestAnimationFrame(() => {
                queued = false;
                mount();
            });
        };
        new MutationObserver(check).observe(root, { childList: true, subtree: true });
        check();
        [500, 1200, 2100, 3200].forEach((t) => setTimeout(check, t));
    };

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
    else start();
})();
