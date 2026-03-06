// PromptBook – Marketplace App Logic
document.addEventListener('DOMContentLoaded', () => {
    const data = window.PROMPTS || [];

    // ── State ──
    let activeCat = 'all';
    let activeModel = 'all';
    let activeDiff = 'all';
    let searchQ = '';
    let sortMode = 'default';
    let isListView = false;

    // ── Category metadata ──
    const CAT = {
        work: { label: 'Work & Career', emoji: '💼' },
        writing: { label: 'Writing', emoji: '✍️' },
        business: { label: 'Business', emoji: '📈' },
        education: { label: 'Education', emoji: '🎓' },
        health: { label: 'Health & Wellness', emoji: '❤️' },
        finance: { label: 'Finance', emoji: '💰' },
        travel: { label: 'Travel', emoji: '✈️' },
        creative: { label: 'Creative', emoji: '🎨' },
        social: { label: 'Social Media', emoji: '📱' },
        personal: { label: 'Personal Growth', emoji: '🧠' },
        tech: { label: 'Tech & Coding', emoji: '💻' },
        food: { label: 'Food & Recipes', emoji: '🍳' },
        marketing: { label: 'Marketing', emoji: '📣' },
        seo: { label: 'SEO', emoji: '🔎' },
        ads: { label: 'Ads & Paid', emoji: '📊' },
        influencer: { label: 'Influencer', emoji: '⭐' },
        sales: { label: 'Sales & CRM', emoji: '🤝' },
        productivity: { label: 'Productivity', emoji: '⚡' },
    };

    // Thumbnail images (for categories that have them)
    const THUMB_IMG = {
        work: 'thumbs/work.png',
        creative: 'thumbs/creative.png',
        business: 'thumbs/business.png',
        health: 'thumbs/health.png',
        finance: 'thumbs/finance.png',
        travel: 'thumbs/travel.png',
    };

    const MODEL_COLOR = { chatgpt: '#10b981', gemini: '#4285f4', grok: '#e2e8f0', claude: '#d97706' };
    const PARTS_LABEL = { P: 'Purpose', A: 'Action', R: 'Result', T: 'Target', S: 'Style' };
    const PARTS_COLOR = { P: 'rgba(124,58,237,.35)', A: 'rgba(6,182,212,.25)', R: 'rgba(16,185,129,.25)', T: 'rgba(245,158,11,.25)', S: 'rgba(236,72,153,.25)' };
    const PARTS_TEXT = { P: '#a78bfa', A: '#67e8f9', R: '#6ee7b7', T: '#fcd34d', S: '#f9a8d4' };

    // ── DOM refs ──
    const grid = document.getElementById('promptGrid');
    const emptyState = document.getElementById('emptyState');
    const searchInput = document.getElementById('searchInput');
    const searchClear = document.getElementById('searchClear');
    const ctCount = document.getElementById('ctCount');
    const ctTitle = document.getElementById('ctTitle');
    const sortSelect = document.getElementById('sortSelect');
    const vtGrid = document.getElementById('vtGrid');
    const vtList = document.getElementById('vtList');
    const toast = document.getElementById('toast');
    const drawerOverlay = document.getElementById('drawerOverlay');
    const drawer = document.getElementById('drawer');
    const drawerClose = document.getElementById('drawerClose');
    const drawerCopyBtn = document.getElementById('drawerCopyBtn');
    const resetFilters = document.getElementById('resetFilters');
    const mobSidebarBtn = document.getElementById('mobSidebarBtn');
    const sidebar = document.getElementById('sidebar');
    const topbar = document.getElementById('topbar');

    // ── Populate sidebar counts ──
    function updateSidebarCounts(filtered) {
        const all = filter({ cat: 'all', model: activeModel, diff: activeDiff, q: searchQ });
        document.getElementById('sc-all').textContent = all.length;
        Object.keys(CAT).forEach(c => {
            const el = document.getElementById(`sc-${c}`);
            if (el) el.textContent = filter({ cat: c, model: activeModel, diff: activeDiff, q: searchQ }).length;
        });
    }

    // ── Filter ──
    function filter({ cat, model, diff, q } = {}) {
        const _c = cat ?? activeCat;
        const _m = model ?? activeModel;
        const _d = diff ?? activeDiff;
        const _q = (q ?? searchQ).toLowerCase();
        return data.filter(p => {
            const catOk = _c === 'all' || p.cat === _c;
            const modOk = _m === 'all' || p.model.includes(_m);
            const difOk = _d === 'all' || p.difficulty === _d;
            const qOk = !_q || p.title.toLowerCase().includes(_q)
                || (CAT[p.cat]?.label || '').toLowerCase().includes(_q)
                || p.text.toLowerCase().includes(_q);
            return catOk && modOk && difOk && qOk;
        });
    }

    function sorted(arr) {
        const a = [...arr];
        if (sortMode === 'az') a.sort((x, y) => x.title.localeCompare(y.title));
        if (sortMode === 'za') a.sort((x, y) => y.title.localeCompare(x.title));
        if (sortMode === 'beginner') a.sort((x, y) => {
            const o = { beginner: 0, intermediate: 1, advanced: 2 };
            return o[x.difficulty] - o[y.difficulty];
        });
        return a;
    }

    // ── Render grid ──
    function render() {
        const results = sorted(filter());
        updateSidebarCounts(results);

        const catLabel = activeCat === 'all' ? 'All Prompts' : (CAT[activeCat]?.label || activeCat);
        ctTitle.textContent = catLabel;
        ctCount.textContent = `${results.length} prompt${results.length !== 1 ? 's' : ''}`;
        document.getElementById('statTotal').textContent = data.length;
        document.getElementById('totalBadge').textContent = `${data.length} Free Prompts`;

        grid.innerHTML = '';
        if (results.length === 0) {
            emptyState.style.display = 'block';
            return;
        }
        emptyState.style.display = 'none';

        results.forEach(p => grid.appendChild(buildCard(p)));
    }

    function buildCard(p) {
        const card = document.createElement('div');
        card.className = 'prompt-card';
        card.dataset.id = p.id;

        // Thumbnail
        const thumb = document.createElement('div');
        thumb.className = 'card-thumb thumb-bg-' + p.cat;
        if (THUMB_IMG[p.cat]) {
            const img = document.createElement('img');
            img.src = THUMB_IMG[p.cat];
            img.alt = CAT[p.cat]?.label || p.cat;
            img.loading = 'lazy';
            img.onerror = () => { img.remove(); thumb.innerHTML = `<div class="card-thumb-emoji">${CAT[p.cat]?.emoji || '📋'}</div>`; };
            thumb.appendChild(img);
        } else {
            thumb.innerHTML = `<div class="card-thumb-emoji">${CAT[p.cat]?.emoji || '📋'}</div>`;
        }

        // Model dots
        const dotsHTML = p.model.map(m =>
            `<span class="cm-dot" style="background:${MODEL_COLOR[m]}" title="${m}"></span>`
        ).join('');

        // Card body
        const body = document.createElement('div');
        body.className = 'card-body';
        body.innerHTML = `
      <div class="card-meta-row">
        <span class="card-cat cat-${p.cat}">${CAT[p.cat]?.label || p.cat}</span>
        <span class="card-diff diff-${p.difficulty}">${p.difficulty}</span>
      </div>
      <div class="card-title">${p.title}</div>
      <div class="card-preview">${p.text.replace(/\n/g, ' ').substring(0, 120)}…</div>
      <div class="card-footer">
        <div class="card-models">${dotsHTML}</div>
        <button class="card-copy-btn" data-id="${p.id}" id="ccb-${p.id}">📋 Copy</button>
      </div>`;

        card.appendChild(thumb);
        card.appendChild(body);

        // Events
        card.addEventListener('click', e => {
            if (!e.target.closest('.card-copy-btn')) openDrawer(p);
        });
        body.querySelector('.card-copy-btn').addEventListener('click', e => {
            e.stopPropagation();
            const btn = e.currentTarget;
            copyText(p.text, () => {
                btn.textContent = '✅ Copied!';
                btn.classList.add('copied');
                setTimeout(() => { btn.textContent = '📋 Copy'; btn.classList.remove('copied'); }, 2500);
            });
        });

        return card;
    }

    // ── Drawer ──
    let currentPrompt = null;
    function openDrawer(p) {
        currentPrompt = p;

        // Tags
        const modTagsHTML = p.model.map(m =>
            `<span style="font-size:.72rem;font-weight:700;padding:4px 10px;border-radius:999px;background:${MODEL_COLOR[m]}22;color:${MODEL_COLOR[m]};border:1px solid ${MODEL_COLOR[m]}44">${m}</span>`
        ).join('');
        document.getElementById('drawerTags').innerHTML =
            `<span class="card-cat cat-${p.cat}">${CAT[p.cat]?.label}</span>
       ${modTagsHTML}
       <span class="card-diff diff-${p.difficulty}">${p.difficulty}</span>`;

        document.getElementById('drawerTitle').textContent = p.title;

        // PARTS
        let partsHTML = '<h4>📐 PARTS Breakdown</h4>';
        for (const [k, v] of Object.entries(p.parts)) {
            partsHTML += `
        <div class="dpm-row">
          <span class="dpm-tag" style="background:${PARTS_COLOR[k]};color:${PARTS_TEXT[k]}">${k}</span>
          <span><span class="dpm-label">${PARTS_LABEL[k]}:</span> <span class="dpm-val">${v}</span></span>
        </div>`;
        }
        document.getElementById('drawerParts').innerHTML = partsHTML;
        document.getElementById('drawerPromptBox').textContent = p.text;

        drawerCopyBtn.textContent = '📋 Copy Prompt';
        drawerCopyBtn.classList.remove('copied');

        drawerOverlay.classList.add('open');
        drawer.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
        drawerOverlay.classList.remove('open');
        drawer.classList.remove('open');
        document.body.style.overflow = '';
        currentPrompt = null;
    }

    drawerClose.addEventListener('click', closeDrawer);
    drawerOverlay.addEventListener('click', closeDrawer);
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDrawer(); });

    drawerCopyBtn.addEventListener('click', () => {
        if (!currentPrompt) return;
        copyText(currentPrompt.text, () => {
            drawerCopyBtn.textContent = '✅ Copied!';
            drawerCopyBtn.classList.add('copied');
            setTimeout(() => {
                drawerCopyBtn.textContent = '📋 Copy Prompt';
                drawerCopyBtn.classList.remove('copied');
            }, 2500);
        });
    });

    // ── Copy helper ──
    function copyText(text, cb) {
        const fn = () => { showToast(); if (cb) cb(); };
        if (navigator.clipboard) {
            navigator.clipboard.writeText(text).then(fn).catch(() => fallbackCopy(text, fn));
        } else {
            fallbackCopy(text, fn);
        }
    }
    function fallbackCopy(text, cb) {
        const el = document.createElement('textarea');
        el.value = text;
        el.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
        document.body.appendChild(el);
        el.select();
        try { document.execCommand('copy'); } catch (e) { }
        document.body.removeChild(el);
        if (cb) cb();
    }

    // ── Toast ──
    let toastTimer;
    function showToast() {
        toast.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
    }

    // ── Sidebar category buttons ──
    document.querySelectorAll('.sb-btn[data-cat]').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.sb-btn[data-cat]').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeCat = btn.dataset.cat;
            render();
            if (window.innerWidth <= 768) sidebar.classList.remove('mob-open');
        });
    });

    // ── Model filter ──
    document.querySelectorAll('.sb-btn[data-model]').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.sb-btn[data-model]').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeModel = btn.dataset.model;
            render();
        });
    });

    // ── Difficulty filter ──
    document.querySelectorAll('.sb-btn[data-diff]').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.sb-btn[data-diff]').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeDiff = btn.dataset.diff;
            render();
        });
    });

    // ── Search ──
    searchInput.addEventListener('input', () => {
        searchQ = searchInput.value.trim();
        searchClear.classList.toggle('show', searchQ.length > 0);
        render();
    });
    searchClear.addEventListener('click', () => {
        searchInput.value = '';
        searchQ = '';
        searchClear.classList.remove('show');
        searchInput.focus();
        render();
    });

    // ── Sort ──
    sortSelect.addEventListener('change', () => {
        sortMode = sortSelect.value;
        render();
    });

    // ── View toggle ──
    vtGrid.addEventListener('click', () => {
        isListView = false;
        grid.classList.remove('list-view');
        vtGrid.classList.add('active');
        vtList.classList.remove('active');
    });
    vtList.addEventListener('click', () => {
        isListView = true;
        grid.classList.add('list-view');
        vtList.classList.add('active');
        vtGrid.classList.remove('active');
    });

    // ── Reset filters ──
    resetFilters.addEventListener('click', () => {
        activeCat = 'all'; activeModel = 'all'; activeDiff = 'all'; searchQ = '';
        sortMode = 'default'; sortSelect.value = 'default';
        searchInput.value = ''; searchClear.classList.remove('show');
        document.querySelectorAll('.sb-btn[data-cat]').forEach((b, i) => b.classList.toggle('active', i === 0));
        document.querySelectorAll('.sb-btn[data-model]').forEach((b, i) => b.classList.toggle('active', i === 0));
        document.querySelectorAll('.sb-btn[data-diff]').forEach((b, i) => b.classList.toggle('active', i === 0));
        render();
    });


    // ── Generator Tab ──
    const GEN = window.PROMPT_GENERATOR;
    const genPanel = document.getElementById('genPanel');
    const genGrid = document.getElementById('genGrid');
    const genLoadMore = document.getElementById('genLoadMore');
    const genMoreBtn = document.getElementById('genMoreBtn');
    const genRunBtn = document.getElementById('genRunBtn');
    const genHint = document.getElementById('genHint');
    const genSidebar = document.getElementById('genSidebarSection');
    const genCombCount = document.getElementById('genCombCount');
    const contentToolbar = document.querySelector('.content-toolbar');
    const emptyStateEl = document.getElementById('emptyState');
    let inGeneratorMode = false;

    function populateSelect(id, arr) {
        const sel = document.getElementById(id);
        if (!sel || !GEN) return;
        arr.forEach(v => {
            const o = document.createElement('option');
            o.value = v;
            o.textContent = v.charAt(0).toUpperCase() + v.slice(1);
            sel.appendChild(o);
        });
    }
    if (GEN) {
        populateSelect('genIndustry', GEN.INDUSTRIES);
        populateSelect('genRole', GEN.ROLES);
        populateSelect('genGoal', GEN.GOALS);
        populateSelect('genChannel', GEN.CHANNELS);
        populateSelect('genPersona', GEN.PERSONAS);
        if (genCombCount) genCombCount.textContent = GEN.totalCombinations().toLocaleString();
    }

    const industryEmojis = {
        ecommerce: '🛒', SaaS: '💻', healthcare: '🏥', finance: '💰', education: '🎓',
        'real estate': '🏠', travel: '✈️', fitness: '💪', restaurant: '🍳', retail: '🛍️',
        technology: '⚙️', manufacturing: '🏭', logistics: '📦', agriculture: '🌾',
        gaming: '🎮', media: '📺', 'AI tools': '🤖', crypto: '₿', web3: '🔗'
    };

    function buildGenCard(p) {
        const emoji = industryEmojis[p.meta.industry] || '⚡';
        const card = document.createElement('div');
        card.className = 'gen-card';
        card.innerHTML = `
          <div class="gen-card-thumb">${emoji}</div>
          <div class="gen-card-body">
            <div><span class="gen-role-tag">${p.meta.role}</span></div>
            <div class="gen-card-title">${p.title}</div>
            <div class="gen-card-preview">${p.text.replace(/\n/g, ' ').substring(0, 120)}…</div>
            <div class="gen-card-footer">
              <button class="card-copy-btn" id="gcb-${p.id}">📋 Copy</button>
            </div>
          </div>`;
        card.querySelector('.card-copy-btn').addEventListener('click', e => {
            e.stopPropagation();
            const btn = e.currentTarget;
            copyText(p.text, () => {
                btn.textContent = '✅ Copied!';
                btn.classList.add('copied');
                setTimeout(() => { btn.textContent = '📋 Copy'; btn.classList.remove('copied'); }, 2500);
            });
        });
        card.addEventListener('click', e => { if (!e.target.closest('.card-copy-btn')) openDrawer(p); });
        return card;
    }

    function runGenerator(append) {
        if (!GEN) return;
        const industry = document.getElementById('genIndustry')?.value || '';
        const role = document.getElementById('genRole')?.value || '';
        const goal = document.getElementById('genGoal')?.value || '';
        const channel = document.getElementById('genChannel')?.value || '';
        const persona = document.getElementById('genPersona')?.value || '';
        const BATCH = 48; const results = []; const seen = new Set(); let attempts = 0;
        while (results.length < BATCH && attempts < BATCH * 8) {
            attempts++;
            const seed = Math.floor(Math.random() * 9999999);
            if (seen.has(seed)) continue; seen.add(seed);
            const p = GEN.generatePrompt(seed);
            const ok = (!industry || p.meta.industry === industry) &&
                (!role || p.meta.role === role) &&
                (!goal || p.meta.goal === goal) &&
                (!channel || p.meta.channel === channel) &&
                (!persona || p.meta.persona === persona);
            if (ok) results.push(p);
        }
        if (!append) genGrid.innerHTML = '';
        results.forEach(p => genGrid.appendChild(buildGenCard(p)));
        const filters = [industry, role, goal, channel, persona].filter(Boolean);
        if (genHint) genHint.textContent = `${genGrid.children.length} generated · ${filters.join(', ') || 'random mix'}`;
        if (genLoadMore) genLoadMore.style.display = 'block';
    }

    if (genRunBtn) genRunBtn.addEventListener('click', () => runGenerator(false));
    if (genMoreBtn) genMoreBtn.addEventListener('click', () => runGenerator(true));

    function switchToGenerator() {
        inGeneratorMode = true;
        if (genPanel) genPanel.style.display = 'block';
        if (genSidebar) genSidebar.style.display = 'block';
        if (promptGrid) promptGrid.style.display = 'none';
        if (contentToolbar) contentToolbar.style.display = 'none';
        if (emptyStateEl) emptyStateEl.style.display = 'none';
        document.querySelectorAll('#sidebar .sb-section:not(#genSidebarSection)').forEach(s => s.style.display = 'none');
        if (genGrid && genGrid.children.length === 0) runGenerator(false);
    }
    function switchToBrowse() {
        inGeneratorMode = false;
        if (genPanel) genPanel.style.display = 'none';
        if (genSidebar) genSidebar.style.display = 'none';
        if (promptGrid) promptGrid.style.display = '';
        if (contentToolbar) contentToolbar.style.display = '';
        document.querySelectorAll('#sidebar .sb-section:not(#genSidebarSection)').forEach(s => s.style.display = '');
    }

    // ── Navbar section switching ──
    document.querySelectorAll('.tnav').forEach(a => {
        a.addEventListener('click', e => {
            e.preventDefault();
            document.querySelectorAll('.tnav').forEach(x => x.classList.remove('active'));
            a.classList.add('active');
            if (a.dataset.section === 'generator') {
                switchToGenerator();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                switchToBrowse();
                const sec = document.getElementById(a.dataset.section);
                if (sec) sec.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Navbar scroll style
    window.addEventListener('scroll', () => {
        topbar.style.boxShadow = window.scrollY > 10 ? '0 2px 20px rgba(0,0,0,.5)' : '';
    });

    // ── Mobile sidebar toggle ──
    mobSidebarBtn.addEventListener('click', () => sidebar.classList.toggle('mob-open'));
    document.addEventListener('click', e => {
        if (!sidebar.contains(e.target) && !mobSidebarBtn.contains(e.target)) {
            sidebar.classList.remove('mob-open');
        }
    });

    // ── Init ──
    render();
});
