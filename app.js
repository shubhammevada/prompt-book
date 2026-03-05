// PromptBook – App Logic

document.addEventListener('DOMContentLoaded', () => {
    const data = window.PROMPTS;

    // State
    let activeCat = 'all';
    let activeModel = 'all';
    let searchQuery = '';

    // ─── DOM refs ───
    const grid = document.getElementById('promptGrid');
    const emptyState = document.getElementById('emptyState');
    const searchInput = document.getElementById('searchInput');
    const searchClear = document.getElementById('searchClear');
    const resultCount = document.getElementById('resultsCount');
    const toast = document.getElementById('toast');
    const overlay = document.getElementById('modalOverlay');
    const modalClose = document.getElementById('modalClose');
    const modalCopyBtn = document.getElementById('modalCopyBtn');
    const navbar = document.getElementById('navbar');

    // Tag labels & model labels
    const catLabels = {
        work: 'Work & Career', writing: 'Writing', business: 'Business', education: 'Education',
        health: 'Health & Wellness', finance: 'Finance', travel: 'Travel', creative: 'Creative',
        social: 'Social Media', personal: 'Personal Growth', tech: 'Tech & Coding', food: 'Food & Recipes'
    };
    const modelColors = {
        chatgpt: '#10b981', gemini: '#4285f4', grok: '#e7e7e7', claude: '#d97706'
    };
    const difficultyLabel = { beginner: 'Beginner', intermediate: 'Intermediate', advanced: 'Advanced' };
    const partLabels = { P: 'Purpose', A: 'Action', R: 'Result', T: 'Target', S: 'Style' };
    const partColors = {
        P: 'rgba(124,58,237,0.3)', A: 'rgba(6,182,212,0.25)',
        R: 'rgba(16,185,129,0.25)', T: 'rgba(245,158,11,0.25)', S: 'rgba(236,72,153,0.25)'
    };
    const partTextColors = {
        P: '#a78bfa', A: '#67e8f9', R: '#6ee7b7', T: '#fcd34d', S: '#f9a8d4'
    };

    // ─── NAVBAR scroll ───
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 60);
    });

    // ─── FILTER LOGIC ───
    function filter() {
        const q = searchQuery.toLowerCase();
        return data.filter(p => {
            const catMatch = activeCat === 'all' || p.cat === activeCat;
            const modelMatch = activeModel === 'all' || p.model.includes(activeModel);
            const textMatch = !q || p.title.toLowerCase().includes(q) ||
                p.text.toLowerCase().includes(q) ||
                catLabels[p.cat].toLowerCase().includes(q);
            return catMatch && modelMatch && textMatch;
        });
    }

    // ─── RENDER ───
    function render() {
        const filtered = filter();
        grid.innerHTML = '';

        if (filtered.length === 0) {
            emptyState.style.display = 'block';
            resultCount.textContent = '';
            return;
        }
        emptyState.style.display = 'none';
        resultCount.textContent = `Showing ${filtered.length} prompt${filtered.length !== 1 ? 's' : ''}`;

        filtered.forEach(p => {
            const card = document.createElement('div');
            card.className = 'prompt-card';
            card.dataset.id = p.id;

            const modelTagsHTML = p.model.map(m =>
                `<span class="card-model-tag" style="border-color:${modelColors[m]}22;color:${modelColors[m]}">${m.charAt(0).toUpperCase() + m.slice(1)}</span>`
            ).join('');

            card.innerHTML = `
        <div class="card-header">
          <div class="card-tags">
            <span class="card-cat-tag cat-${p.cat}">${catLabels[p.cat]}</span>
            ${modelTagsHTML}
          </div>
          <span class="card-difficulty difficulty-${p.difficulty}">${difficultyLabel[p.difficulty]}</span>
        </div>
        <h3 class="card-title">${p.title}</h3>
        <p class="card-preview">${p.text.replace(/\n/g, ' ').substring(0, 160)}…</p>
        <div class="card-footer">
          <span class="card-meta">PARTS framework ✓</span>
          <button class="copy-btn" data-id="${p.id}" id="copyBtn${p.id}">📋 Copy Prompt</button>
        </div>
      `;

            card.addEventListener('click', e => {
                if (!e.target.closest('.copy-btn')) openModal(p);
            });

            card.querySelector('.copy-btn').addEventListener('click', e => {
                e.stopPropagation();
                copyPrompt(p, card.querySelector('.copy-btn'));
            });

            grid.appendChild(card);
        });
    }

    // ─── COPY ───
    function copyPrompt(p, btn) {
        const fullText = buildFullPromptText(p);
        navigator.clipboard.writeText(fullText).then(() => {
            if (btn) {
                btn.textContent = '✅ Copied!';
                btn.classList.add('copied');
                setTimeout(() => {
                    btn.textContent = '📋 Copy Prompt';
                    btn.classList.remove('copied');
                }, 2200);
            }
            showToast();
        }).catch(() => {
            // Fallback
            const el = document.createElement('textarea');
            el.value = fullText;
            document.body.appendChild(el);
            el.select();
            document.execCommand('copy');
            document.body.removeChild(el);
            showToast();
        });
    }

    function buildFullPromptText(p) {
        return p.text;
    }

    function showToast() {
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2500);
    }

    // ─── MODAL ───
    let currentPrompt = null;

    function openModal(p) {
        currentPrompt = p;
        document.getElementById('modalTitle').textContent = p.title;

        // Tags
        const modelTagsHTML = p.model.map(m =>
            `<span class="card-model-tag" style="border-color:${modelColors[m]}44;color:${modelColors[m]};background:${modelColors[m]}15;">${m.charAt(0).toUpperCase() + m.slice(1)}</span>`
        ).join('');
        document.getElementById('modalTag').innerHTML =
            `<span class="card-cat-tag cat-${p.cat}">${catLabels[p.cat]}</span>${modelTagsHTML}
       <span class="card-difficulty difficulty-${p.difficulty}">${difficultyLabel[p.difficulty]}</span>`;

        // PARTS breakdown
        let partsHTML = '<h4>📐 PARTS Framework Breakdown</h4>';
        for (const [key, val] of Object.entries(p.parts)) {
            partsHTML += `
        <div class="parts-row">
          <span class="pr-tag" style="background:${partColors[key]};color:${partTextColors[key]}">${key}</span>
          <span class="pr-text"><span class="pr-label">${partLabels[key]}:</span> ${val}</span>
        </div>`;
        }
        document.getElementById('modalParts').innerHTML = partsHTML;

        // Prompt text
        document.getElementById('modalPromptText').textContent = p.text;

        // Meta
        document.getElementById('modalMeta').innerHTML =
            `<span class="meta-chip">📂 ${catLabels[p.cat]}</span>
       <span class="meta-chip">🎯 ${difficultyLabel[p.difficulty]}</span>
       <span class="meta-chip">✅ PARTS Certified</span>`;

        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        overlay.classList.remove('open');
        document.body.style.overflow = '';
        currentPrompt = null;
    }

    modalClose.addEventListener('click', closeModal);
    overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

    modalCopyBtn.addEventListener('click', () => {
        if (currentPrompt) {
            copyPrompt(currentPrompt, null);
            modalCopyBtn.textContent = '✅ Copied to Clipboard!';
            setTimeout(() => { modalCopyBtn.textContent = '📋 Copy Prompt'; }, 2500);
        }
    });

    // ─── SEARCH ───
    searchInput.addEventListener('input', () => {
        searchQuery = searchInput.value.trim();
        searchClear.classList.toggle('visible', searchQuery.length > 0);
        render();
    });

    searchClear.addEventListener('click', () => {
        searchInput.value = '';
        searchQuery = '';
        searchClear.classList.remove('visible');
        searchInput.focus();
        render();
    });

    // ─── CATEGORY FILTER ───
    document.getElementById('categoryFilter').addEventListener('click', e => {
        const btn = e.target.closest('.cat-btn');
        if (!btn) return;
        document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeCat = btn.dataset.cat;
        render();
    });

    // ─── MODEL FILTER ───
    document.querySelectorAll('.model-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.model-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            activeModel = btn.dataset.filterModel;
            render();
        });
    });

    // ─── SMOOTH SCROLL for nav links ───
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', e => {
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // ─── INIT ───
    render();
    document.getElementById('navBadge').textContent = `${data.length}+ Prompts`;
});
