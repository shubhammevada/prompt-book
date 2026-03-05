// PromptBook – Extra Prompts (appended to PROMPTS array)
(function () {
    const extra = [

        // ─── WORK & CAREER ───
        {
            id: 45, cat: "work", title: "Negotiate a Salary Raise", model: ["chatgpt", "claude"], difficulty: "intermediate",
            parts: { P: "Prepare for a salary negotiation", A: "Script a confident salary conversation", R: "Dialogue script + key talking points", T: "My manager or HR", S: "Confident, data-backed, professional" },
            text: `Act as a salary negotiation coach.

Help me prepare to ask for a raise.

My situation:
- Current salary: [Amount]
- Desired salary: [Target amount or % increase]
- Time in current role: [e.g., 2 years]
- My top 3 achievements this year: [List with numbers/impact]
- Market rate for my role: [If you know it, or write "unknown"]
- Company situation: [Growing / Stable / Cost-cutting]

Provide:
1. The best time and way to request the meeting
2. An opening script (first 3 sentences I should say)
3. 3 strong talking points backed by my achievements
4. How to respond if they say "budget is tight"
5. How to respond if they say yes but offer less than I want
6. What to do if they say no — next steps

Make me feel confident and prepared, not desperate.`},

        {
            id: 46, cat: "work", title: "Write Meeting Notes & Action Items", model: ["chatgpt", "gemini", "claude"], difficulty: "beginner",
            parts: { P: "Document a meeting clearly", A: "Summarize meeting into notes and actions", R: "Structured notes with decisions and next steps", T: "Meeting attendees and my manager", S: "Clear, concise, action-oriented" },
            text: `Act as a professional meeting secretary.

Turn my raw meeting notes into polished meeting minutes.

Raw notes:
[PASTE YOUR ROUGH NOTES OR BULLET POINTS HERE]

Meeting details:
- Meeting name: [e.g., Weekly Team Sync / Project Kickoff]
- Date: [Date]
- Attendees: [Names/roles]

Format the output as:
1. Meeting Purpose (1 sentence)
2. Key Discussion Points (bullet list)
3. Decisions Made
4. Action Items table: | Owner | Task | Due Date |
5. Next Meeting Date (if mentioned)

Keep it under 300 words. Professional and scannable.`},

        {
            id: 47, cat: "work", title: "Handle a Difficult Workplace Conversation", model: ["chatgpt", "claude"], difficulty: "intermediate",
            parts: { P: "Navigate a tough conversation at work", A: "Prepare a script for a sensitive discussion", R: "Step-by-step conversation guide", T: "A colleague, report, or manager", S: "Empathetic, calm, solution-focused" },
            text: `Act as a workplace conflict resolution expert.

Help me prepare for a difficult conversation:

- Who I need to talk to: [e.g., colleague, my manager, a direct report]
- The issue: [What happened or what you need to address]
- My goal: [What I want the outcome to be]
- How they might react: [e.g., defensive, upset, dismissive]
- My concern: [What I'm worried about]

Give me:
1. How to set up the meeting (exact message to send)
2. An opening statement that's direct but not confrontational
3. How to describe the issue using "I" statements (not blame)
4. 3 possible solutions to propose
5. How to close with a clear agreement
6. What to do if they get angry or shut down

Script it as a real conversation, not just advice.`},

        {
            id: 48, cat: "work", title: "Write a Professional Bio", model: ["chatgpt", "claude"], difficulty: "beginner",
            parts: { P: "Create a short professional bio", A: "Write a third-person professional biography", R: "100-150 word bio for website/conference", T: "Clients, conference attendees, general public", S: "Professional, credible, approachable" },
            text: `Act as a personal branding copywriter.

Write a professional bio for me.

My details:
- Full name: [Your name]
- Current title & company: [Role at Company]
- Years of experience: [X years]
- Industry/field: [Your field]
- Top 2 specializations: [What you're known for]
- A major achievement: [Award, project, milestone]
- Education (optional): [Degree / School]
- Personal touch: [One human detail — hobby, passion, fun fact]

Write 3 versions:
1. Full bio (150 words — for website About page)
2. Short bio (75 words — for event programs)
3. One-liner (20 words — for social media)

Use third person (He/She/They). Make it confident but not arrogant.`},

        {
            id: 49, cat: "work", title: "Request a Reference Letter", model: ["chatgpt", "claude"], difficulty: "beginner",
            parts: { P: "Ask someone to write me a reference letter", A: "Draft a polite reference request email", R: "Email with context and bullet points for the writer", T: "A former manager, professor, or colleague", S: "Polite, appreciative, specific" },
            text: `Act as a professional communication expert.

Write an email asking someone to be my reference.

Context:
- Who I'm asking: [Their name and relationship to me — e.g., former manager]
- What I'm applying for: [Job title / Graduate school / Scholarship]
- Deadline for the letter: [Date]
- My top achievements they witnessed: [2-3 things they can speak to]
- Application highlights I want emphasized: [Skills or traits]

The email should:
1. Open warmly and reference our relationship
2. Explain what I'm applying for
3. Give them an "out" — make it easy to decline
4. Attach or list relevant bullet points to make writing easy for them
5. Include the deadline clearly
6. Thank them genuinely

Keep it under 200 words. Respectful and easy to say yes to.`},

        {
            id: 50, cat: "work", title: "Prepare a Project Status Update", model: ["chatgpt", "gemini"], difficulty: "beginner",
            parts: { P: "Communicate project progress to stakeholders", A: "Write a concise project status update", R: "Formatted status report with RAG status", T: "Manager or project team", S: "Clear, factual, concise" },
            text: `Act as a project management communication expert.

Write a project status update report.

Project details:
- Project name: [Name]
- Reporting period: [e.g., Week of March 5]
- Overall status: [On Track 🟢 / At Risk 🟡 / Off Track 🔴]
- % complete: [e.g., 65%]
- What was accomplished this week: [List 3-4 items]
- What's planned for next week: [List 3-4 items]
- Blockers or risks: [Any issues slowing things down]
- Help needed: [What you need from leadership]
- Key milestone next: [Next big milestone + date]

Format it as a clean status report using emojis for visual scanning.
Keep total length under 250 words.
Make it sound proactive and in-control.`},

        // ─── WRITING ───
        {
            id: 51, cat: "writing", title: "Write a Persuasive Essay", model: ["chatgpt", "claude", "gemini"], difficulty: "intermediate",
            parts: { P: "Write a convincing argument on a topic", A: "Draft a structured persuasive essay", R: "5-paragraph essay with argument and evidence", T: "A general audience or teacher", S: "Logical, passionate, well-structured" },
            text: `Act as a debate champion and essay writer.

Write a persuasive essay on the following topic:
- Topic: [e.g., "Social media does more harm than good" / "Remote work should be permanent"]
- My position: [For / Against]
- Audience: [e.g., general public / academic / business people]
- Length: [e.g., 500 words]

Structure:
1. Hook introduction (statistic or bold statement)
2. Thesis statement (my clear position in 1 sentence)
3. Argument 1 + evidence
4. Argument 2 + evidence
5. Argument 3 + evidence
6. Counter-argument + rebuttal
7. Strong conclusion with call to action

Make every argument logical and backed with real-world examples. Avoid emotional manipulation — use reason.`},

        {
            id: 52, cat: "writing", title: "Write a Product Description", model: ["chatgpt", "gemini", "claude"], difficulty: "beginner",
            parts: { P: "Sell a product with words", A: "Write a compelling product description", R: "Description for e-commerce with features and benefits", T: "Online shoppers", S: "Persuasive, benefit-focused, clear" },
            text: `Act as an e-commerce copywriter.

Write a product description for my product:

- Product name: [Name]
- Product type: [What is it?]
- Key features: [List 4-5 features]
- Main benefit: [The #1 problem it solves]
- Target customer: [Who buys this?]
- Price point: [Budget / Mid-range / Premium]
- Tone: [Professional / Playful / Luxurious / Minimalist]
- Platform: [Amazon / Shopify / Instagram / etc.]

Write:
1. A headline (under 10 words, benefit-focused)
2. Opening hook (2 sentences — pain point → solution)
3. 5 bullet points (feature → benefit format: "Does X so you can Y")
4. A closing paragraph with a clear purchase CTA
5. SEO keywords naturally woven in (suggest 5 keywords)

No jargon. Make someone WANT to buy it.`},

        {
            id: 53, cat: "writing", title: "Write a Newsletter", model: ["chatgpt", "claude"], difficulty: "intermediate",
            parts: { P: "Create an engaging email newsletter", A: "Write a newsletter that people actually read", R: "Formatted email newsletter with sections", T: "My subscribers", S: "Conversational, valuable, scannable" },
            text: `Act as an email marketing specialist.

Write a newsletter edition for me.

My newsletter details:
- Newsletter name/brand: [Name]
- Audience: [Who subscribes]
- This edition's theme: [Main topic]
- Content to include: [Share 2-3 items: article, tip, news, product update, story]
- Goal of this edition: [e.g., educate / promote / build connection]
- Tone: [Friendly / Professional / Witty]

Format:
1. Subject line (3 options — one curiosity, one benefit, one direct)
2. Preview text (under 90 characters)
3. Warm opening (2 sentences — personal, not generic)
4. Main content section
5. One "Quick Tip" of the week
6. One "Recommendation" (tool, book, resource)
7. Closing + CTA
8. P.S. line (these get read the most!)

Keep it under 400 words. Conversational not corporate.`},

        {
            id: 54, cat: "writing", title: "Write a Formal Complaint Letter", model: ["chatgpt", "claude"], difficulty: "beginner",
            parts: { P: "File an official complaint", A: "Write a firm but professional complaint letter", R: "Formal letter format ready to send", T: "Company, authority, or service provider", S: "Firm, factual, professional — not emotional" },
            text: `Act as a consumer rights advocate.

Write a formal complaint letter on my behalf.

Details:
- Complaint about: [Company/person/service]
- What happened: [Describe the issue clearly]
- Date(s) of the incident: [When it happened]
- What you've already done: [Previous attempts to resolve]
- What you want as resolution: [Refund / apology / replacement / action]
- Your reference number (if any): [Order # / ticket # etc.]

The letter must:
1. Open with a clear statement of complaint (no small talk)
2. State the facts in chronological order
3. Reference consumer rights or company policy if applicable
4. Clearly demand a specific resolution
5. Set a deadline for response (e.g., 14 business days)
6. End with consequences if not resolved (e.g., escalate to ombudsman)

Professional, firm, factual. No insults. Under 300 words.`},

        {
            id: 55, cat: "writing", title: "Write a Thank You Note", model: ["chatgpt", "claude", "gemini"], difficulty: "beginner",
            parts: { P: "Express genuine gratitude", A: "Write a heartfelt thank you message", R: "Short, sincere note for any occasion", T: "The person I'm thanking", S: "Warm, genuine, specific" },
            text: `Act as a thoughtful communication writer.

Write a thank you note for me.

Details:
- Who I'm thanking: [Name and relationship — e.g., my mentor / a job interviewer / a friend]
- What I'm thanking them for: [Specific thing they did]
- How it helped me: [What impact it had]
- Occasion: [Post-interview / gift / help received / mentorship]
- Format: [Handwritten card / Email / Text message]
- Tone: [Formal / Warm-professional / Casual and personal]

Write 2 versions:
1. Short (3-5 sentences) — for a quick note or card
2. Longer (1 paragraph) — for an email

Make it feel genuinely personal by referencing the specific thing they did — not a generic "thanks for your help." Avoid starting with "I".`},

        // ─── BUSINESS ───
        {
            id: 56, cat: "business", title: "Write a Pitch Deck Outline", model: ["chatgpt", "gemini", "claude"], difficulty: "intermediate",
            parts: { P: "Pitch my startup to investors", A: "Create a compelling pitch deck structure", R: "Slide-by-slide outline with key content", T: "Investors and stakeholders", S: "Concise, compelling, visually minded" },
            text: `Act as a startup investor and pitch coach.

Create a pitch deck outline for my startup.

My startup:
- Name: [Name]
- What it does: [One sentence]
- Problem solved: [The pain point]
- Target market: [Who are the customers]
- How it makes money: [Revenue model]
- Traction so far: [Users / revenue / pilots / partnerships]
- What I need: [Funding amount and what for]
- Stage: [Idea / MVP / Early revenue / Growth]

Create a 10-slide outline:
Slide 1: Cover / Tagline
Slide 2: Problem
Slide 3: Solution
Slide 4: Market Size
Slide 5: Product (how it works)
Slide 6: Business Model
Slide 7: Traction & Validation
Slide 8: Team
Slide 9: Financials / Ask
Slide 10: Vision

For each slide: bullet the 3-4 key points to include. Keep it punchy.`},

        {
            id: 57, cat: "business", title: "Create a Pricing Strategy", model: ["chatgpt", "claude"], difficulty: "intermediate",
            parts: { P: "Set the right price for my product or service", A: "Analyze and recommend a pricing strategy", R: "Pricing model recommendation with rationale", T: "Myself as a business owner", S: "Strategic, data-informed, practical" },
            text: `Act as a pricing strategy consultant.

Help me price my product or service correctly.

My business:
- What I sell: [Product/service description]
- My costs (to deliver one unit/service): [Approximate cost]
- My competitors' prices: [Price range in the market]
- My target customer: [Who buys it]
- My differentiation: [Why I'm better/different]
- My goal: [Volume / Premium margins / Market share]

Provide:
1. 3 pricing model options (e.g., cost-plus / value-based / competitor-based) with pros/cons for ME
2. Recommended price point and the model I should use
3. How to communicate and justify the price to customers
4. A "price anchoring" strategy (how to use tiers)
5. When and how to offer discounts without hurting brand
6. A pricing mistake I should avoid

Be specific. Give me actual numbers and reasoning.`},

        {
            id: 58, cat: "business", title: "Write a Customer Survey", model: ["chatgpt", "gemini"], difficulty: "beginner",
            parts: { P: "Understand what customers think", A: "Create a customer feedback survey", R: "10-question survey with intro and thank-you", T: "My customers", S: "Friendly, easy to answer, specific" },
            text: `Act as a customer research expert.

Create a customer satisfaction survey for my business.

Business details:
- Business type: [e.g., online store / restaurant / SaaS app / service]
- Survey goal: [e.g., understand why customers churn / improve product / measure NPS]
- Customer stage: [New customers / Long-term / Post-purchase / Churned]
- Survey format: [Email / In-app / Paper]

Create a survey with:
1. A warm intro message (2 sentences explaining purpose)
2. 3 rating scale questions (1-10 or 1-5)
3. 4 multiple choice questions
4. 2 open-ended questions
5. 1 Net Promoter Score question: "How likely are you to recommend us?"
6. A thank-you message with what you'll do with their feedback

Keep total survey under 3 minutes to complete. Make questions clear and unbiased.`},

        {
            id: 59, cat: "business", title: "Write an Investor Update Email", model: ["chatgpt", "claude"], difficulty: "intermediate",
            parts: { P: "Keep investors informed and confident", A: "Write a monthly investor update", R: "Structured email update with metrics", T: "My investors and advisors", S: "Transparent, confident, metrics-driven" },
            text: `Act as a startup CEO communication coach.

Write a monthly investor update email.

This month's data:
- Month: [Month/Year]
- Revenue: [Amount] (vs last month: [+/- %])
- Customers/Users: [Number] (vs last month)
- Key wins this month: [2-3 achievements]
- Key challenges: [1-2 honest issues]
- What we're focused on next month: [Top 2-3 priorities]
- Help needed from investors: [Specific ask — intro, advice, etc.]
- Any team updates: [Hires / departures]

Format:
- Subject: [Month] Update — [Company Name]
- Opening: 1 sentence overall health summary
- Metrics snapshot table
- Wins section
- Challenges section (be honest — investors respect it)
- Next month focus
- Ask section
- Closing

Max 400 words. Be honest. Be brief.`},

        {
            id: 60, cat: "business", title: "Brainstorm Business Name Ideas", model: ["chatgpt", "gemini", "grok"], difficulty: "beginner",
            parts: { P: "Name my new business", A: "Generate creative business name options", R: "Categorized list of name options with reasoning", T: "My target customers who will remember the name", S: "Creative, memorable, brand-aligned" },
            text: `Act as a brand naming expert.

Generate business name ideas for my new venture.

About my business:
- What it does: [Brief description]
- Target audience: [Who the customers are]
- Values/vibe: [e.g., trustworthy / innovative / fun / premium / community-focused]
- Industry: [Your sector]
- Names I like the style of: [Any brands you admire the naming of]
- Names to avoid: [Any words/styles to skip]
- Name length preference: [Short 1-word / 2 words / Open to anything]

Generate:
1. 5 descriptive names (say what you do)
2. 5 abstract/creative names (evoke a feeling)
3. 5 personal/founder-style names
4. 3 acronym or portmanteau ideas

For each name: rate memorability out of 5 and note any domain/trademark concerns.
End with your top 3 overall picks and why.`},

        // ─── EDUCATION ───
        {
            id: 61, cat: "education", title: "Write a Student Essay", model: ["chatgpt", "gemini", "claude"], difficulty: "intermediate",
            parts: { P: "Write an academic essay", A: "Draft a well-structured essay on a topic", R: "Essay with thesis, arguments, and conclusion", T: "A teacher or professor", S: "Academic, formal, evidence-based" },
            text: `Act as an experienced academic writing tutor.

Help me write an essay on the following topic:
- Essay topic: [Your topic or question]
- Subject: [e.g., History / English / Sociology / Business]
- Academic level: [High school / Undergrad / Postgrad]
- Word count required: [e.g., 1000 words]
- Referencing style: [e.g., APA / MLA / Harvard / None]
- Key arguments I want to include: [List 2-3 points]

Structure the essay as:
1. Introduction (hook + background + thesis statement)
2. Body Paragraph 1 (argument + evidence + analysis)
3. Body Paragraph 2 (argument + evidence + analysis)
4. Body Paragraph 3 (argument + evidence + analysis)
5. Counter-argument + rebuttal
6. Conclusion (restate thesis + synthesis + closing thought)

Make the thesis sharp and arguable — not just a fact statement.`},

        {
            id: 62, cat: "education", title: "Prepare for a Debate", model: ["chatgpt", "claude"], difficulty: "intermediate",
            parts: { P: "Win a debate on a topic", A: "Prepare arguments for both sides", R: "Arguments, rebuttals and opening statement", T: "Opposing debaters and judges", S: "Logical, structured, confident" },
            text: `Act as a championship debate coach.

Help me prepare for a debate on this topic:
- Motion: [e.g., "This house believes social media should be regulated by governments"]
- My side: [For / Against / I need both sides]
- Format: [School debate / Oxford style / Freestyle]
- Time limit per speaker: [e.g., 3 minutes]

Prepare:
1. My strongest opening statement (first 30 seconds)
2. 3 main arguments with supporting evidence and examples
3. Common arguments the other side will make + my rebuttals for each
4. 3 powerful questions I can ask the opposition
5. A closing statement that summarizes and lands emotionally
6. 5 powerful phrases and transitions for debates

Make my arguments factual and hard to refute. Anticipate every attack.`},

        {
            id: 63, cat: "education", title: "Learn a New Language — Daily Practice", model: ["chatgpt", "gemini"], difficulty: "beginner",
            parts: { P: "Learn a new language efficiently", A: "Create a language learning practice session", R: "Vocabulary, phrases, and mini-exercises", T: "Myself as a beginner learner", S: "Fun, structured, practical" },
            text: `Act as a language learning expert and native speaker of [TARGET LANGUAGE].

Create a daily language practice session for me.

My details:
- Language I'm learning: [e.g., Spanish / French / Japanese / Arabic]
- Current level: [Complete beginner / A1 / A2 / B1]
- Native language: [Your language]
- Daily time available: [e.g., 15 minutes]
- Goal: [e.g., travel / business / connect with family / general interest]
- Today's theme: [e.g., greetings / food / directions / numbers / family]

Today's session:
1. 10 essential vocabulary words for the theme (word + pronunciation + meaning)
2. 5 practical phrases I can use today
3. A mini-dialogue (2-3 exchanges using today's vocabulary)
4. A simple grammar note (one rule, clearly explained)
5. A memory trick for the 3 hardest words
6. A 5-question quiz at the end

Make it feel like a fun lesson, not a textbook.`},

        {
            id: 64, cat: "education", title: "Get Homework Help", model: ["chatgpt", "gemini", "claude"], difficulty: "beginner",
            parts: { P: "Understand and complete a homework problem", A: "Explain how to solve a specific problem", R: "Step-by-step solution with explanation", T: "Myself as a student", S: "Educational, step-by-step, patient" },
            text: `Act as a patient and expert tutor.

Help me understand and solve this homework problem:

Subject: [e.g., Math / Physics / History / Chemistry]
Grade/Level: [e.g., Grade 9 / College level]

The problem:
[PASTE YOUR HOMEWORK QUESTION HERE]

What I've tried so far:
[What you attempted or where you got stuck]

Please:
1. Explain what concept or skill this question is testing
2. Solve it step-by-step (show ALL work clearly)
3. Explain WHY each step is done that way
4. Highlight the key formula or rule used
5. Give me a similar practice question I can try on my own
6. Tell me if I made a common mistake — and what it is

Teach me to understand it, not just get the answer.`},

        // ─── HEALTH & WELLNESS ───
        {
            id: 65, cat: "health", title: "Create a Stress Management Plan", model: ["chatgpt", "claude"], difficulty: "beginner",
            parts: { P: "Reduce stress in my life", A: "Build a personalized stress management strategy", R: "Daily & weekly stress-reduction plan", T: "Myself feeling overwhelmed", S: "Calm, compassionate, practical" },
            text: `Act as a certified stress management and wellness coach.

Help me manage my stress levels.

My situation:
- Main stress sources: [e.g., work overload / financial worry / relationship issues / health]
- Stress symptoms I notice: [e.g., poor sleep / irritability / headaches / lack of focus]
- Time I can dedicate to stress management daily: [e.g., 10-20 minutes]
- Things that have helped before: [e.g., walks, music, journaling]
- Things I've tried that didn't work: [List any]
- My lifestyle: [Active / Sedentary / Shift work / Remote]

Create a plan with:
1. A morning 5-minute stress-prevention routine
2. 3 midday reset techniques (usable at work/on the go)
3. An evening wind-down routine
4. Weekend recovery practices
5. One evidence-based technique I've probably never tried
6. Warning signs that I need professional support

Be compassionate. Stress is real. Make this genuinely helpful.`},

        {
            id: 66, cat: "health", title: "Improve My Sleep Quality", model: ["chatgpt", "gemini"], difficulty: "beginner",
            parts: { P: "Sleep better and wake up refreshed", A: "Build a sleep hygiene improvement plan", R: "Evening routine + habit changes", T: "Myself as a tired person", S: "Scientific but accessible, practical" },
            text: `Act as a sleep health expert.

Help me improve my sleep quality.

My sleep situation:
- Hours of sleep I typically get: [e.g., 5-6 hours]
- What time I go to bed / wake up: [e.g., midnight / 7am]
- Main sleep problems: [e.g., can't fall asleep / wake up at 3am / feel unrested despite 8 hours / snoring]
- Screen use before bed: [e.g., scroll phone until I sleep]
- Caffeine use: [e.g., 3 coffees, last one at 4pm]
- Bedroom environment: [e.g., has light / noisy / too warm]
- Work schedule: [9-5 / shifts / irregular]

Give me:
1. My top 3 sleep mistakes and how to fix them
2. A 60-minute wind-down routine for better sleep
3. Bedroom environment optimization checklist
4. Foods / drinks to eat and avoid before bed
5. A realistic wake-up time based on sleep cycles
6. One science-backed trick to fall asleep faster

I want to feel genuinely rested. Give me real changes, not just "avoid screens."`},

        {
            id: 67, cat: "health", title: "Build a Healthy Daily Habit", model: ["chatgpt", "gemini", "claude"], difficulty: "beginner",
            parts: { P: "Start and maintain a new healthy habit", A: "Create a habit-building 30-day plan", R: "Habit tracker plan with milestones", T: "Myself wanting lasting change", S: "Motivating, realistic, science-backed" },
            text: `Act as a behavioral change coach.

Help me build this healthy habit and actually stick to it.

- Habit I want to build: [e.g., drink 2L of water / walk 8000 steps / meditate / eat vegetables daily]
- Why I want this habit: [Your motivation]
- Previous attempts: [What stopped you before]
- Current routine anchor: [Something I already do every day — e.g., morning coffee / lunch]
- Time available: [How many minutes per day]

Create:
1. A habit "stacking" plan (attach new habit to an existing one)
2. A 30-day progression plan (start tiny → build up)
3. A habit tracker template (simple checkboxes for 30 days)
4. My "minimum dose" — what counts as success on a bad day
5. 3 strategies to get back on track when I miss a day
6. A reward system for 7 / 14 / 30-day milestones

James Clear's Atomic Habits principles encouraged. Make starting feel easy.`},

        {
            id: 68, cat: "health", title: "Understand Mental Health Symptoms", model: ["chatgpt", "claude"], difficulty: "beginner",
            parts: { P: "Understand what I might be experiencing mentally", A: "Explain mental health symptoms informally", R: "Educational overview with self-care steps", T: "Myself or a worried family member", S: "Empathetic, non-clinical, supportive" },
            text: `Act as a mental health educator (not a therapist — for educational conversations only).

Help me understand the following experience or symptom:
[Describe what you or someone you care about is experiencing — e.g., "I feel unmotivated for weeks and have no energy" / "I have racing thoughts and can't stop worrying"]

Explain:
1. What this experience is commonly called or associated with
2. Common causes or triggers
3. How common is this — am I alone in this?
4. What self-care steps can help
5. When is it time to see a professional (clear indicators)
6. How to bring this up with a doctor or counselor
7. One resource (app, book, or helpline) that can support this

Important: Use kind, non-alarming language. Emphasize that many people experience these things and help is available. Always remind me that professional support is important.`},

        // ─── FINANCE ───
        {
            id: 69, cat: "finance", title: "Start Investing as a Beginner", model: ["chatgpt", "gemini"], difficulty: "beginner",
            parts: { P: "Learn how to start investing money", A: "Create a beginner investing starter plan", R: "Step-by-step starting guide with options", T: "A complete investing beginner", S: "Simple, encouraging, risk-aware" },
            text: `Act as a beginner-friendly financial educator.

Teach me how to start investing from scratch.

My situation:
- Age: [Your age]
- Monthly income: [Amount]
- Amount I can invest monthly: [e.g., $50 / $200]
- Current savings: [Amount]
- Investment goal: [e.g., retirement / wealth building / emergency grow / house down payment]
- Timeline: [e.g., 5 years / 20 years]
- Risk tolerance: [Low (safety first) / Medium / High (growth)]
- Country: [Your country — affects account types]

Provide:
1. The 3 account types I should know about for my country
2. The best investment type for a beginner like me (ETFs? Index funds? Why?)
3. A starter monthly investment plan with amounts
4. What to do month 1 (step by step — literally)
5. 3 mistakes beginners make and how to avoid them
6. The one resource I should read/watch first

Plain English only. No jargon without explanation.`},

        {
            id: 70, cat: "finance", title: "Plan for an Emergency Fund", model: ["chatgpt", "gemini"], difficulty: "beginner",
            parts: { P: "Build financial safety with an emergency fund", A: "Create an emergency fund savings plan", R: "Month-by-month savings milestone plan", T: "Myself wanting financial security", S: "Practical, motivating, realistic" },
            text: `Act as a personal finance coach.

Help me build a solid emergency fund.

My situation:
- Monthly take-home income: [Amount]
- Fixed monthly expenses: [Total amount]
- Current savings: [Amount in savings]
- Target emergency fund: [3 months / 6 months of expenses]
- Extra I can save per month: [Amount]

Give me:
1. Exactly how much my emergency fund target should be (with calculation)
2. How long it will take at my current saving rate
3. A month-by-month milestone plan with amounts
4. 3 ways to find extra money to speed it up
5. Where to keep the emergency fund (savings account type recommendation)
6. Rules for when to use it (and when NOT to use it)
7. How to rebuild it quickly if I ever need to use it

Make it feel achievable. Breaking a big goal into small steps makes it real.`},

        {
            id: 71, cat: "finance", title: "Understand My Credit Score", model: ["chatgpt", "gemini", "claude"], difficulty: "beginner",
            parts: { P: "Improve and understand my credit score", A: "Explain credit scores and how to raise mine", R: "Score breakdown + improvement action plan", T: "Myself with average financial knowledge", S: "Simple, educational, action-focused" },
            text: `Act as a credit education specialist.

Explain credit scores to me and help me improve mine.

My situation:
- Current score (if known): [Score or "I don't know"]
- Credit issues I know of: [e.g., missed payments / high card balance / no credit history]
- Credit accounts I have: [e.g., 2 credit cards / car loan / none]
- Goal: [e.g., qualify for a mortgage / get a better credit card / just improve overall]

Explain:
1. How credit scores work (5 factors and their weight — keep it simple)
2. What my current score likely means and what doors it opens/closes
3. The single fastest way to improve my score
4. A 3-month and 6-month improvement action plan
5. What NEVER to do if I want good credit
6. How to check my score for free without hurting it

Use clear percentages and specific actions, not vague advice.`},

        // ─── TRAVEL ───
        {
            id: 72, cat: "travel", title: "Find Budget Travel Hacks", model: ["chatgpt", "gemini", "grok"], difficulty: "beginner",
            parts: { P: "Travel more while spending less", A: "Provide money-saving travel strategies", R: "Actionable budget travel tips by category", T: "A budget-conscious traveler", S: "Practical, specific, insider-tips style" },
            text: `Act as a seasoned budget travel expert who has traveled 50+ countries on a shoestring.

Give me your best budget travel hacks for:
- Destination type: [e.g., Europe / Southeast Asia / USA road trip / general]
- Trip length: [e.g., 2 weeks]
- My biggest expenses I want to reduce: [e.g., flights / accommodation / food / activities]
- Travel style: [Backpacker / Comfortable budget / Mid-range on a budget]

Share your top tips for:
1. Flights (how to find cheap flights — specific apps, timing, tricks)
2. Accommodation (beyond just hostels)
3. Food (eat well and local without overspending)
4. Activities (see the best for less or free)
5. Transport (getting around cheaply)
6. Card and currency tips (avoid bank fees)
7. One hack most tourists never know about for this destination type

Be specific — give names of apps, websites, and strategies.`},

        {
            id: 73, cat: "travel", title: "Learn Key Phrases for a Country", model: ["chatgpt", "gemini"], difficulty: "beginner",
            parts: { P: "Communicate in a foreign country", A: "Teach me essential phrases for a destination", R: "Phrasebook with pronunciation guide", T: "Myself as a tourist", S: "Practical, phonetic, survival-focused" },
            text: `Act as a language and travel expert.

Teach me survival phrases for traveling to:
- Country/Region: [e.g., Japan / Morocco / Brazil / Greece]
- Language to learn: [e.g., Japanese / Arabic / Portuguese / Greek]
- Duration of trip: [e.g., 10 days]
- Situations I'll face: [e.g., restaurants, taxis, shopping, hotels, emergencies]

Provide phrases organized by situation:

1. Greetings & Basic Politeness (5 phrases)
2. At the Restaurant (8 phrases)
3. Getting Around / Taxis / Directions (8 phrases)
4. Shopping & Bargaining (5 phrases)
5. Hotel Check-in/out (5 phrases)
6. Emergencies (5 must-know phrases)
7. Numbers 1-10

Format: English | [Language] | How to pronounce it (phonetically)

Also include: 3 cultural dos and don'ts I must know.`},

        {
            id: 74, cat: "travel", title: "Prepare a Travel Safety Checklist", model: ["chatgpt", "gemini"], difficulty: "beginner",
            parts: { P: "Stay safe while traveling", A: "Create a travel safety preparation checklist", R: "Comprehensive safety checklist by category", T: "Myself before departing", S: "Thorough, calm, practical" },
            text: `Act as a travel safety expert.

Create a comprehensive travel safety checklist for my trip.

Trip details:
- Destination: [Country/City]
- Duration: [Number of days]
- Travel type: [Solo / Couple / Family / Group]
- Traveler type: [First-timer / Experienced traveler]
- Known safety concerns about this destination: [If any — or write "unsure"]

Checklist organized by:
1. Before You Leave Home (documents, insurance, notifications)
2. Digital & Financial Safety (cards, phone, data)
3. Health & Medical Prep (vaccinations, medications, travel insurance)
4. At the Destination (situational awareness, secure your accommodation)
5. Emergency Preparedness (numbers to know, embassy contact, meeting point)
6. What to do if your passport is stolen
7. What to do if you get sick abroad

Mark each item as: Do it now / Do it the week before / Pack it / On arrival`},

        // ─── CREATIVE ───
        {
            id: 75, cat: "creative", title: "Name Your Baby", model: ["chatgpt", "gemini"], difficulty: "beginner",
            parts: { P: "Find the perfect baby name", A: "Generate baby name ideas based on preferences", R: "Curated list of names with meanings", T: "Myself as an expecting parent", S: "Thoughtful, meaningful, personal" },
            text: `Act as a baby name consultant with expertise in names from around the world.

Suggest baby names based on our preferences:

- Baby's gender: [Boy / Girl / Gender-neutral / Surprise]
- Our last name: [Last name — to check flow]
- Cultural background: [e.g., Indian / Irish / Japanese / Mixed]
- Style we love: [e.g., classic and timeless / unique / short and strong / nature-inspired / old-fashioned]
- Names we already like: [List any]
- Names to avoid: [Too common / family name conflicts / etc.]
- Meaning importance: [Very important / Nice to have / Doesn't matter]
- Sibling names (if any): [Names of any existing children]

Provide:
1. 10 first name recommendations (with meaning and origin)
2. 3 middle name pairings for the top picks
3. My top pick and why it suits your preferences
4. 2 unique names you might not have considered

Rate each for: Uniqueness / Timelessness / Ease of pronunciation`},

        {
            id: 76, cat: "creative", title: "Plan a Birthday Party", model: ["chatgpt", "gemini"], difficulty: "beginner",
            parts: { P: "Organize a memorable birthday party", A: "Create a complete birthday party plan", R: "Theme, activity and logistics checklist", T: "The birthday guest of honor and guests", S: "Fun, organized, celebratory" },
            text: `Act as a creative event planner.

Help me plan an epic birthday party.

Party details:
- Birthday person: [Name and age turning]
- Their personality/interests: [e.g., loves movies / outdoors / gaming / cooking]
- Number of guests: [e.g., 15 adults / 20 kids]
- Budget: [Total budget]
- Venue: [Home / Rented venue / Outdoor / Restaurant]
- Date & time: [When]
- Any dietary restrictions: [Notes]

Provide:
1. A theme recommendation (with 2 alternative options)
2. Decoration ideas for the theme
3. A timeline for the day (arrival → candles → end)
4. 5 party activity or game ideas suited to the guests
5. A food and drink menu (budget-appropriate)
6. A shopping/to-do list organized by: 2 weeks before / 1 week before / Day before / Day of
7. One wow moment idea — something that'll be remembered

Make it feel special, not generic.`},

        {
            id: 77, cat: "creative", title: "Design Room Interior Ideas", model: ["chatgpt", "gemini", "claude"], difficulty: "beginner",
            parts: { P: "Redesign a room on a budget", A: "Generate interior design ideas for a space", R: "Style guide with actionable decoration tips", T: "Myself as a homeowner", S: "Creative, budget-conscious, specific" },
            text: `Act as an interior designer with a talent for beautiful spaces on a budget.

Help me redesign a room in my home.

Room details:
- Room type: [Living room / Bedroom / Home office / Kids room / Kitchen]
- Room size: [Approximate dimensions or Small/Medium/Large]
- Current state: [What's already in there — furniture, colors]
- Style I want: [e.g., Minimalist / Cozy Scandinavian / Boho / Modern / Classic]
- Budget: [e.g., $200 / $500 / $1000+]
- Problem with the room now: [e.g., feels cramped / too dark / no storage / boring]

Provide:
1. Color palette recommendation (2-3 colors with hex codes or names)
2. Furniture arrangement suggestion
3. 5 specific budget-friendly items to buy (with what store to check)
4. Lighting improvements
5. Wall decor ideas
6. The single change that will make the BIGGEST difference in this room

Make it feel achievable with real product suggestions.`},

        // ─── SOCIAL MEDIA ───
        {
            id: 78, cat: "social", title: "Write a Twitter/X Thread", model: ["chatgpt", "gemini", "grok"], difficulty: "intermediate",
            parts: { P: "Go viral on Twitter/X with a thread", A: "Write an engaging multi-tweet thread", R: "Numbered thread with hook and CTA", T: "My Twitter/X followers and potential new audience", S: "Sharp, punchy, one idea per tweet" },
            text: `Act as a viral Twitter/X content strategist.

Write a Twitter/X thread on this topic:
- Topic: [Your topic — e.g., "10 things I learned building my first business" / "Why sleep is your #1 productivity tool"]
- My account niche: [e.g., entrepreneurship / wellness / tech / finance]
- Target audience: [Who I want to reach]
- Goal: [Get followers / Drive traffic / Build authority]
- My unique angle: [What makes MY take on this different]

Write a 10-tweet thread:
- Tweet 1: Hook (must make people click "read more" — use a shocking stat, bold claim, or curiosity gap)
- Tweets 2-9: One clear point per tweet with example, story, or data
- Tweet 10: Summary + CTA (follow, share, or link)

Rules: Under 280 characters each. Short punchy sentences. No filler. Each tweet must work standalone. End every tweet so the reader wants the next one.`},

        {
            id: 79, cat: "social", title: "Write a YouTube Video Description", model: ["chatgpt", "gemini"], difficulty: "beginner",
            parts: { P: "Optimize my YouTube video for search", A: "Write an SEO-friendly video description", R: "Description with keywords, timestamps, and links", T: "YouTube viewers searching for this topic", S: "Informative, keyword-rich, engaging" },
            text: `Act as a YouTube SEO and content expert.

Write a YouTube video description for my video.

Video details:
- Video title: [Your video title]
- Topic: [What the video is about]
- Key points covered in the video: [List 4-5 main points]
- Target audience: [Who you're making this for]
- Channel niche: [Your channel topic]
- Main keyword to rank for: [Your target search term]
- CTA links (optional): [Subscribe link / website / other videos]

Write a description that includes:
1. A hook paragraph (first 2 lines — shown in search, must get clicks)
2. Full video summary (what they'll learn)
3. Timestamps section (I'll fill in the times): [00:00] Intro, [00:XX] Topic 1...
4. CTA section (subscribe, like, comment, links)
5. 10 hashtags (mix of broad and niche)
6. 3 SEO keyword phrases naturally used

Max 800 characters before the "show more" fold.`},

        {
            id: 80, cat: "social", title: "Write a LinkedIn Post That Gets Engagement", model: ["chatgpt", "gemini", "claude"], difficulty: "intermediate",
            parts: { P: "Build professional authority on LinkedIn", A: "Write an engaging LinkedIn post", R: "Post with hook, story, insight, and CTA", T: "My LinkedIn network — professionals in my industry", S: "Professional yet human, storytelling-led" },
            text: `Act as a LinkedIn content strategist.

Write a LinkedIn post for me.

Details:
- Topic: [e.g., a lesson from a failure / industry insight / career tip / achievement / opinion]
- My profession: [Your role and industry]
- Target audience: [Who I want to engage with]
- Key message in one sentence: [What I want people to take away]
- Personal story I can share: [An experience related to the topic]
- My opinion/take: [What I genuinely believe about this]

Post structure:
Line 1: Short, bold hook (makes people stop scrolling)
Lines 2-3: Story lead-in (make it personal)
Lines 4-8: The insight/lesson/point broken into short paragraphs
Line 9: Takeaway (the "so what" for the reader)
Line 10: A genuine question to prompt comments

Rules: No corporate jargon. Short paragraphs (1-2 lines). First-person. 200-300 words max. Relatable.`},

        {
            id: 81, cat: "social", title: "Write a Compelling Social Media Bio", model: ["chatgpt", "gemini", "claude"], difficulty: "beginner",
            parts: { P: "Stand out with a great social media bio", A: "Write bios for multiple platforms", R: "Platform-specific bios with keywords and personality", T: "Profile visitors deciding whether to follow", S: "Clear, punchy, keyword-rich, personality-forward" },
            text: `Act as a social media branding expert.

Write my social media bios.

About me:
- Name: [Your name or brand name]
- What I do / my niche: [e.g., fitness coach / travel blogger / small business owner]
- Who I help / my audience: [Who my content is for]
- My unique value: [What makes me different]
- Personality: [Funny / Serious / Inspirational / Real talk / Educational]
- CTA I want to include: [e.g., link to website / DMs open / newsletter signup]
- Emojis — yes or no: [Your preference]

Write bios for:
1. Instagram (150 chars) — punchy, keyword-rich, emoji-friendly
2. Twitter/X (160 chars) — personality first, clear CTA
3. LinkedIn Headline (120 chars) — professional + keyword-optimized
4. TikTok (80 chars) — fun and short
5. YouTube (channel description intro — 100 words)

Make each one distinct to the platform's culture.`},

        // ─── PERSONAL GROWTH ───
        {
            id: 82, cat: "personal", title: "Improve Self-Confidence", model: ["chatgpt", "claude"], difficulty: "beginner",
            parts: { P: "Build genuine self-confidence", A: "Create a personalized confidence-building plan", R: "Daily practices and mindset shifts", T: "Myself in a specific situation", S: "Empowering, empathetic, action-focused" },
            text: `Act as a confidence coach and behavioral psychologist.

Help me build genuine self-confidence.

My situation:
- Area where I lack confidence: [e.g., public speaking / social situations / at work / dating / my appearance]
- Root of the issue (if I know): [e.g., past failure / comparison to others / criticism growing up]
- What I want to feel confident doing: [Specific situation]
- What I tell myself in those moments: [Your inner critic voice]

Give me:
1. The real reason most people lack confidence in this area (not "just believe in yourself")
2. A 7-day daily confidence challenge (specific actions)
3. 3 mindset reframes for my negative self-talk
4. A "confidence ritual" for before the situation I'm afraid of
5. One small daily "brave act" to build the muscle
6. How to handle it when I fail or feel embarrassed

Make this feel achievable, not like motivational poster advice.`},

        {
            id: 83, cat: "personal", title: "Create a Work-Life Balance Plan", model: ["chatgpt", "claude", "gemini"], difficulty: "intermediate",
            parts: { P: "Stop burnout and reclaim personal time", A: "Design a healthier work-life balance system", R: "Boundaries, schedule, and recovery plan", T: "Myself — a burned-out professional", S: "Compassionate, honest, boundaries-focused" },
            text: `Act as a burnout prevention coach.

Help me create a sustainable work-life balance.

My current situation:
- My job/role: [What you do]
- Hours worked per week (honestly): [Number]
- Biggest work-life conflict: [e.g., can't disconnect after hours / weekends consumed / no personal time]
- What I've neglected: [e.g., health / relationships / hobbies / rest]
- What I fear will happen if I set limits: [Your real concern]
- Ideal state: [What balance looks like to me]

Help me with:
1. Diagnosing my burnout level (and what stage I'm at)
2. 3 non-negotiable boundaries to set starting this week
3. A realistic weekly schedule that protects personal time
4. How to communicate boundaries at work without damaging relationships
5. A "shutdown ritual" to end the workday mentally
6. What to add back to my life first (what I've been missing most)

This isn't about doing less. It's about being more human.`},

        {
            id: 84, cat: "personal", title: "Develop Better Communication Skills", model: ["chatgpt", "claude"], difficulty: "intermediate",
            parts: { P: "Communicate more clearly and confidently", A: "Improve a specific communication skill", R: "Techniques, scripts, and practice exercises", T: "People I interact with daily", S: "Practical, direct, growth-focused" },
            text: `Act as a communication and interpersonal skills coach.

Help me improve my communication in this specific area:
- Area to improve: [e.g., saying no without guilt / active listening / assertiveness / small talk / presenting ideas clearly / difficult conversations]
- Context: [e.g., at work / with family / in social situations]
- My current challenge: [What goes wrong or what I avoid]
- What good communication looks like here: [Your ideal outcome]

Provide:
1. Why this specific type of communication is hard (the psychology)
2. The core skill to master (broken down simply)
3. 3 specific techniques with example scripts
4. What NOT to say (common mistakes that make it worse)
5. A 2-week practice plan with daily micro-exercises
6. A self-evaluation checklist to track progress

Give me real phrases and words I can start using today.`},

        // ─── TECH & CODING ───
        {
            id: 85, cat: "tech", title: "Learn a New Tech Skill", model: ["chatgpt", "gemini", "claude"], difficulty: "beginner",
            parts: { P: "Gain a new technology skill", A: "Create a beginner learning roadmap", R: "Structured learning path with resources", T: "Myself as a motivated beginner", S: "Encouraging, structured, resource-specific" },
            text: `Act as a tech education curriculum designer.

Create a learning roadmap for this skill:
- Skill I want to learn: [e.g., Python / Excel / Photoshop / Web design / SQL / Excel / Figma / AWS]
- Why I want to learn it: [Job / Freelance / Personal project / Career switch]
- My current level: [Complete beginner / Know basics of similar tools]
- Time I can invest: [e.g., 30 min/day or 5 hours/week]
- Learning style: [Videos / Reading / Projects / Courses]
- Deadline or goal: [e.g., job-ready in 3 months / just explore]

Provide:
1. A 3-phase learning roadmap (Foundations → Practical → Advanced)
2. Week-by-week breakdown for Phase 1 (most important)
3. The single best free resource to start with (specific URL or platform)
4. 3 hands-on projects to build skills (beginner → intermediate)
5. Common mistakes beginners make in this skill
6. How I'll know I'm job-ready or proficient

Recommend real, specific resources — not generic "Google it" advice.`},

        {
            id: 86, cat: "tech", title: "Protect Your Online Privacy", model: ["chatgpt", "gemini"], difficulty: "beginner",
            parts: { P: "Improve my digital privacy and security", A: "Audit and improve my online security", R: "Priority checklist with specific tools", T: "Myself as an everyday internet user", S: "Practical, non-paranoid, specific" },
            text: `Act as a digital privacy and cybersecurity expert.

Help me improve my online privacy and security.

My situation:
- Devices I use: [e.g., iPhone + Windows laptop / Android + MacBook]
- Main concerns: [e.g., data breaches / hacking / tracking / identity theft / phishing]
- Tech comfort level: [Not techy / Somewhat comfortable / Techy]
- Services I use a lot: [e.g., Gmail / Google Drive / Instagram / online banking]

Give me:
1. My top 5 security risks right now (based on typical user habits)
2. A 30-minute security audit checklist I can do TODAY
3. Essential tools to install (specific apps — password manager, VPN, etc. with names)
4. Browser settings to change for more privacy
5. How to spot phishing emails and scam links
6. What to do if I get hacked (step by step)

Prioritize: what gives me the most protection for the least effort. No paranoia — just practical.`},

        {
            id: 87, cat: "tech", title: "Write a Prompt for an AI Image Generator", model: ["chatgpt", "gemini", "grok"], difficulty: "beginner",
            parts: { P: "Create a detailed image generation prompt", A: "Write a structured prompt for Midjourney/DALL-E/Stable Diffusion", R: "Ready-to-use image generation prompt", T: "An AI image model", S: "Descriptive, technical, visually specific" },
            text: `Act as an expert AI art prompt engineer.

Help me write a prompt for an AI image generator (Midjourney / DALL-E / Stable Diffusion).

What I want to create:
- Subject: [Main subject — e.g., a woman sitting in a café / a futuristic cityscape / a cozy bedroom]
- Style: [e.g., photorealistic / watercolor / anime / oil painting / cinematic / 3D render]
- Mood/atmosphere: [e.g., warm and cozy / dark and mysterious / bright and energetic]
- Lighting: [e.g., golden hour / neon lights / soft studio lighting / candlelight]
- Camera angle (if applicable): [e.g., close-up portrait / bird's eye view / wide angle]
- Color palette: [e.g., muted earth tones / vibrant neons / black and white]
- Any specific details: [e.g., rain in the background / roses on the table]

Write:
1. A beginner-friendly version of the prompt
2. A detailed advanced version (for Midjourney — include aspect ratio, style params)
3. 3 variations using different styles
4. Negative prompts (what to exclude) for Stable Diffusion/Midjourney`},

        // ─── FOOD & RECIPES ───
        {
            id: 88, cat: "food", title: "Healthy Snack Ideas for Any Diet", model: ["chatgpt", "gemini"], difficulty: "beginner",
            parts: { P: "Find healthy snacks that fit my diet", A: "Generate personalized snack ideas", R: "Categorized list of snacks with prep tips", T: "Myself snacking throughout the day", S: "Practical, appetizing, diet-specific" },
            text: `Act as a registered dietitian specializing in practical nutrition.

Give me healthy snack ideas that match my diet.

My snacking habits:
- Diet type: [e.g., No restrictions / Vegan / Low-carb / Gluten-free / High protein]
- My goal: [e.g., lose weight / build muscle / more energy / just eat healthier]
- When I snack most: [Morning / Afternoon / Late night]
- My biggest snack weakness: [e.g., chips / sweets / fast food]
- Kitchen access: [Full kitchen / Office microwave only / No cooking — grab and go]
- Time to prep: [Less than 5 min / Up to 15 min]

Give me:
1. 5 no-prep snacks (literally just buy and eat)
2. 5 quick-prep snacks (under 10 minutes)
3. 3 batch-prep snacks (make on Sunday, eat all week)
4. A snack swap list: [Unhealthy craving → healthier alternative ]
5. Estimated calories for each option
6. My best snack strategy based on my goal

Make them actually taste good — not just healthy!`},

        {
            id: 89, cat: "food", title: "Create a Meal Prep Plan for the Week", model: ["chatgpt", "gemini"], difficulty: "intermediate",
            parts: { P: "Save time and eat healthy with meal prep", A: "Plan and prep meals for an entire week", R: "Meal prep schedule with shopping list", T: "Myself wanting convenience and health", S: "Time-efficient, practical, variety-focused" },
            text: `Act as a meal prep coach and nutrition expert.

Help me plan a full week of meal prep.

My details:
- Number of people: [e.g., Just me / 2 adults / Family of 4]
- Diet preference: [No restrictions / Vegetarian / High protein / Low-carb]
- Health goal: [Weight loss / Muscle gain / Balanced eating]
- Cooking skill: [Beginner / Intermediate]
- Meal prep time available: [e.g., 2 hours on Sunday]
- Budget: [e.g., $80/week]
- Meals to prep: [Breakfast / Lunch / Dinner / All of them]

Create:
1. A Monday–Sunday meal plan (with prep-ahead meals clearly marked)
2. A batch cooking guide: What to cook Sunday and how long it takes
3. Storage guide: Which meals keep how long in fridge vs freezer
4. A full shopping list organized by section (produce / proteins / etc.)
5. Estimated total cost
6. Time-saving hacks to make prep easier (e.g., use rotisserie chicken)

Target: tasty, healthy, not boring. Variety in a week is important.`},

        {
            id: 90, cat: "food", title: "Make a Mocktail or Cocktail", model: ["chatgpt", "gemini", "grok"], difficulty: "beginner",
            parts: { P: "Make a delicious drink at home", A: "Create cocktail or mocktail recipes", R: "Recipes with ingredients and method", T: "Myself and guests at home", S: "Fun, flavorful, easy-to-follow" },
            text: `Act as a professional bartender and drinks creator.

Create drink recipes for me.

My request:
- Type: [Alcoholic cocktail / Non-alcoholic mocktail / Both options]
- Occasion: [e.g., dinner party / solo relaxing / summer BBQ / romantic evening]
- Flavor I love: [e.g., fruity / citrus / sweet / earthy / spicy / herbal]
- Flavor I dislike: [e.g., bitter / too sweet]
- Base spirit (if cocktail): [e.g., vodka / rum / whiskey / gin / tequila / whatever I have]
- Ingredients I already have: [List what's available]
- Skill level: [Complete beginner / Know basic mixing]

Create 3 drinks:
1. Easy (3-4 ingredients, no fancy tools)
2. Impressive (5-6 ingredients, great for guests)
3. Creative (unique twist — the showstopper)

For each: Ingredient list + measures + step-by-step method + garnish suggestion + glassware

Also: 3 tips for making drinks taste more professional at home.`}

    ];

    // Append to global PROMPTS array
    if (window.PROMPTS) {
        window.PROMPTS = window.PROMPTS.concat(extra);
    }
})();
