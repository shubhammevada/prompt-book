// PromptBook – AI Prompt Generator Engine
// Ported from user's Python script — same combinations, runs in browser
// 20 × 19 × 15 × 15 × 13 × 12 = 13,338,000 unique prompt combinations

(function () {

    const ROLES = [
        "marketing strategist", "SEO expert", "copywriter", "growth hacker",
        "product manager", "startup advisor", "brand consultant", "content strategist",
        "social media manager", "email marketing expert", "business analyst",
        "AI consultant", "UX designer", "sales strategist", "data analyst",
        "prompt engineer", "software architect", "AI researcher",
        "product marketer", "startup mentor"
    ];

    const INDUSTRIES = [
        "ecommerce", "SaaS", "healthcare", "finance", "education", "real estate",
        "travel", "fitness", "restaurant", "retail", "technology", "manufacturing",
        "logistics", "agriculture", "gaming", "media", "AI tools", "crypto", "web3"
    ];

    const GOALS = [
        "increase sales", "generate leads", "improve brand awareness", "reduce churn",
        "grow social media", "launch a new product", "optimize SEO traffic",
        "improve customer retention", "increase app downloads", "build community",
        "improve conversion rate", "create viral content", "build authority",
        "increase engagement", "improve productivity"
    ];

    const CHANNELS = [
        "SEO", "Instagram", "TikTok", "LinkedIn", "email marketing", "YouTube",
        "Google Ads", "content marketing", "affiliate marketing", "influencer marketing",
        "podcasts", "blogging", "AI automation", "WhatsApp marketing", "Reddit marketing"
    ];

    const PERSONAS = [
        "small business owners", "startup founders", "students", "developers",
        "marketers", "busy professionals", "freelancers", "local customers",
        "online shoppers", "enterprise clients", "creators", "YouTubers", "coaches"
    ];

    const CHALLENGES = [
        "limited budget", "low brand awareness", "high competition", "slow growth",
        "poor conversion rates", "low engagement", "declining traffic",
        "high acquisition costs", "lack of trust", "market saturation",
        "poor retention", "low productivity"
    ];

    // Deterministic pick based on seed index so same seed = same prompt
    function pick(arr, seed, offset) {
        return arr[Math.abs(seed * 31 + offset * 17) % arr.length];
    }

    function rand(arr) {
        return arr[Math.floor(Math.random() * arr.length)];
    }

    // Generate a single prompt object from a numeric seed
    function generatePrompt(seed, catOverride) {
        const role = pick(ROLES, seed, 1);
        const industry = pick(INDUSTRIES, seed, 2);
        const persona = pick(PERSONAS, seed, 3);
        const goal = pick(GOALS, seed, 4);
        const channel = pick(CHANNELS, seed, 5);
        const challenge = pick(CHALLENGES, seed, 6);

        const text = `Act as a ${role} and create a detailed, actionable strategy for a ${industry} business targeting ${persona} to ${goal} using ${channel}, while overcoming ${challenge}.

Your response should include:
1. A clear overview of the strategy
2. Step-by-step action plan (at least 5 specific steps)
3. Key metrics to track success
4. Tools and resources recommended
5. Common mistakes to avoid
6. A realistic timeline to see results

Be specific, practical, and tailor your advice to the ${industry} industry context.`;

        const catMap = {
            ecommerce: 'business', SaaS: 'tech', healthcare: 'health', finance: 'finance',
            education: 'education', 'real estate': 'business', travel: 'travel',
            fitness: 'health', restaurant: 'food', retail: 'business', technology: 'tech',
            manufacturing: 'business', logistics: 'business', agriculture: 'business',
            gaming: 'tech', media: 'social', 'AI tools': 'tech', crypto: 'finance', web3: 'tech'
        };

        const cat = catOverride || catMap[industry] || 'business';
        const goalTitleMap = {
            'increase sales': 'Boost Sales',
            'generate leads': 'Lead Generation',
            'improve brand awareness': 'Brand Awareness',
            'reduce churn': 'Reduce Churn',
            'grow social media': 'Social Growth',
            'launch a new product': 'Product Launch',
            'optimize SEO traffic': 'SEO Traffic',
            'improve customer retention': 'Customer Retention',
            'increase app downloads': 'App Downloads',
            'build community': 'Community Building',
            'improve conversion rate': 'Conversion Rate',
            'create viral content': 'Viral Content',
            'build authority': 'Authority Building',
            'increase engagement': 'Engagement',
            'improve productivity': 'Productivity'
        };

        return {
            id: 50000 + seed,
            cat,
            title: `${industry.charAt(0).toUpperCase() + industry.slice(1)}: ${goalTitleMap[goal] || goal} via ${channel}`,
            model: ['chatgpt', 'gemini', 'claude'],
            difficulty: 'intermediate',
            generated: true,
            meta: { role, industry, persona, goal, channel, challenge },
            parts: {
                P: `Help a ${industry} business ${goal}`,
                A: `Act as a ${role} and create a detailed strategy`,
                R: 'Actionable step-by-step plan with timeline and metrics',
                T: persona,
                S: 'Professional, tactical, industry-specific',
            },
            text
        };
    }

    // Generate a batch of random prompts
    function generateBatch(count, catFilter) {
        const results = [];
        const seen = new Set();
        let attempts = 0;
        while (results.length < count && attempts < count * 3) {
            attempts++;
            const seed = Math.floor(Math.random() * 9999999);
            if (seen.has(seed)) continue;
            seen.add(seed);
            const p = generatePrompt(seed);
            if (!catFilter || p.cat === catFilter) results.push(p);
        }
        return results;
    }

    // Expose generator to window
    window.PROMPT_GENERATOR = {
        ROLES, INDUSTRIES, GOALS, CHANNELS, PERSONAS, CHALLENGES,
        generatePrompt,
        generateBatch,
        // Generate a page of prompts for a given category
        generateForCategory(cat, count = 48) {
            return generateBatch(count, cat);
        },
        // Total combinations
        totalCombinations() {
            return ROLES.length * INDUSTRIES.length * GOALS.length *
                CHANNELS.length * PERSONAS.length * CHALLENGES.length;
        }
    };

})();
