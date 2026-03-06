// PromptBook – HubSpot x Mindstream 1000+ Prompts
// Source: 1000+ Marketing & Productivity Prompts from HubSpot x Mindstream
// Total: 1000 prompts across 18 categories

(function() {
const hubspotPrompts = [
  {
    "id": 201,
    "cat": "business",
    "title": "Marketing Strategy: Develop a comprehensive digital marketing plan for",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Develop a comprehensive digital marketing plan for  targeting <persona…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a comprehensive digital marketing plan for [Your Business] targeting [Your Target Audience], focusing on channels that best address their [Your Key Challenges] and highlight our [Your Unique Value Proposition]."
  },
  {
    "id": 202,
    "cat": "business",
    "title": "Marketing Strategy: Create a content marketing strategy for that",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Create a content marketing strategy for  that positions us as a though…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a content marketing strategy for [Your Business] that positions us as a thought leader in our industry, emphasising our [Your Unique Value Proposition] and providing solutions to [Your Target Audience]'s [Your Key Challenges]."
  },
  {
    "id": 203,
    "cat": "business",
    "title": "Marketing Strategy: Design a social media campaign for that",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Design a social media campaign for  that engages  by showcasi…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a social media campaign for [Your Business] that engages [Your Target Audience] by showcasing our [Your Unique Value Proposition] and addressing their [Your Key Challenges] through informative and entertaining content."
  },
  {
    "id": 204,
    "cat": "business",
    "title": "Marketing Strategy: Craft an email marketing campaign for that",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Craft an email marketing campaign for  that nurtures  through…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft an email marketing campaign for [Your Business] that nurtures [Your Target Audience] through the buyer's journey, highlighting our [Your Unique Value Proposition] and offering solutions to their [Your Key Challenges]."
  },
  {
    "id": 205,
    "cat": "business",
    "title": "Marketing Strategy: Develop a lead generation strategy for that",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Develop a lead generation strategy for  that attracts  by dem…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a lead generation strategy for [Your Business] that attracts [Your Target Audience] by demonstrating how our [Your Unique Value Proposition] can help overcome their [Your Key Challenges]."
  },
  {
    "id": 206,
    "cat": "business",
    "title": "Marketing Strategy: Create a brand messaging guide for that",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Create a brand messaging guide for  that consistently communicates our…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a brand messaging guide for [Your Business] that consistently communicates our [Your Unique Value Proposition] and resonates with [Your Target Audience]'s values and [Your Key Challenges]."
  },
  {
    "id": 207,
    "cat": "business",
    "title": "Marketing Strategy: Analyse 's competitors and identify opportunities to",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Analyse 's competitors and identify opportunities to differentiate our…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse [Your Business]'s competitors and identify opportunities to differentiate our [Your Unique Value Proposition] and better serve [Your Target Audience]'s needs and [Your Key Challenges]."
  },
  {
    "id": 208,
    "cat": "business",
    "title": "Marketing Strategy: Optimise 's website for search engines, focusing",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Optimise 's website for search engines, focusing on keywords relevant…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Optimise [Your Business]'s website for search engines, focusing on keywords relevant to [Your Target Audience]'s [Your Key Challenges] and showcasing our [Your Unique Value Proposition] through engaging content."
  },
  {
    "id": 209,
    "cat": "business",
    "title": "Marketing Strategy: Develop a customer retention strategy for that",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Develop a customer retention strategy for  that fosters loyalty among…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a customer retention strategy for [Your Business] that fosters loyalty among [Your Target Audience] by consistently delivering on our [Your Unique Value Proposition] and addressing their evolving [Your Key Challenges]."
  },
  {
    "id": 210,
    "cat": "business",
    "title": "Marketing Strategy: Create a referral marketing program for that",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Create a referral marketing program for  that incentivizes  t…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a referral marketing program for [Your Business] that incentivizes [Your Target Audience] to share our [Your Unique Value Proposition] with their network, helping us reach more potential customers facing similar [Your Key Challenges]."
  },
  {
    "id": 211,
    "cat": "business",
    "title": "Marketing Strategy: Design a product launch campaign for that",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Design a product launch campaign for  that generates excitement among…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a product launch campaign for [Your Business] that generates excitement among [Your Target Audience] by highlighting how our new offering's [Your Unique Value Proposition] solves their [Your Key Challenges]."
  },
  {
    "id": 212,
    "cat": "business",
    "title": "Marketing Strategy: Craft a thought leadership content series for",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Craft a thought leadership content series for  that addresses <persona…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a thought leadership content series for [Your Business] that addresses [Your Target Audience]'s [Your Key Challenges] and showcases our expertise and [Your Unique Value Proposition]."
  },
  {
    "id": 213,
    "cat": "business",
    "title": "Marketing Strategy: Develop a video marketing strategy for that",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Develop a video marketing strategy for  that engages  through…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a video marketing strategy for [Your Business] that engages [Your Target Audience] through compelling storytelling, demonstrating how our [Your Unique Value Proposition] can transform their [Your Key Challenges] into successes."
  },
  {
    "id": 214,
    "cat": "business",
    "title": "Marketing Strategy: Create an influencer marketing campaign for that",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Create an influencer marketing campaign for  that partners with indust…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create an influencer marketing campaign for [Your Business] that partners with industry leaders to promote our [Your Unique Value Proposition] and reach [Your Target Audience] who face similar [Your Key Challenges]."
  },
  {
    "id": 215,
    "cat": "business",
    "title": "Marketing Strategy: Analyse 's customer data to identify trends",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Analyse 's customer data to identify trends and insights that can info…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse [Your Business]'s customer data to identify trends and insights that can inform targeted marketing messages emphasising our [Your Unique Value Proposition] and addressing [Your Target Audience]'s specific [Your Key Challenges]."
  },
  {
    "id": 216,
    "cat": "business",
    "title": "Marketing Strategy: Develop a content repurposing strategy for that",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Develop a content repurposing strategy for  that maximises the reach a…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a content repurposing strategy for [Your Business] that maximises the reach and impact of our [Your Unique Value Proposition] and [Your Target Audience]-focused content across multiple channels."
  },
  {
    "id": 217,
    "cat": "business",
    "title": "Marketing Strategy: Create a lead nurturing email series for",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Create a lead nurturing email series for  that educates  on h…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a lead nurturing email series for [Your Business] that educates [Your Target Audience] on how our [Your Unique Value Proposition] can help them overcome their [Your Key Challenges] and achieve their goals."
  },
  {
    "id": 218,
    "cat": "business",
    "title": "Marketing Strategy: Design a webinar series for that showcases",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Design a webinar series for  that showcases our expertise and  wh…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a webinar series for [Your Business] that showcases our expertise and [Your Unique Value Proposition] while providing actionable insights for [Your Target Audience] to address their [Your Key Challenges]."
  },
  {
    "id": 219,
    "cat": "business",
    "title": "Marketing Strategy: Craft a case study featuring a success",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Craft a case study featuring a success story of how 's  helped a…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a case study featuring a success story of how [Your Business]'s [Your Unique Value Proposition] helped a customer similar to [Your Target Audience] overcome their [Your Key Challenges]."
  },
  {
    "id": 220,
    "cat": "business",
    "title": "Marketing Strategy: Develop a social media listening strategy for",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Develop a social media listening strategy for  to monitor conversation…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a social media listening strategy for [Your Business] to monitor conversations related to [Your Target Audience]'s [Your Key Challenges] and identify opportunities to showcase our [Your Unique Value Proposition]."
  },
  {
    "id": 221,
    "cat": "business",
    "title": "Marketing Strategy: Create a personalised account-based marketing campaign for",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Create a personalised account-based marketing campaign for  that targe…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a personalised account-based marketing campaign for [Your Business] that targets high-value [Your Target Audience] accounts with tailored messages highlighting our [Your Unique Value Proposition] and solutions to their specific [Your Key Challenges]."
  },
  {
    "id": 222,
    "cat": "business",
    "title": "Marketing Strategy: Design an interactive quiz for 's website",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Design an interactive quiz for 's website that helps  identif…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design an interactive quiz for [Your Business]'s website that helps [Your Target Audience] identify their key [Your Key Challenges] and recommends solutions based on our [Your Unique Value Proposition]."
  },
  {
    "id": 223,
    "cat": "business",
    "title": "Marketing Strategy: Develop a marketing automation workflow for that",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Develop a marketing automation workflow for  that guides  thr…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a marketing automation workflow for [Your Business] that guides [Your Target Audience] through the customer journey, delivering relevant content that addresses their [Your Key Challenges] and reinforces our [Your Unique Value Proposition]."
  },
  {
    "id": 224,
    "cat": "business",
    "title": "Marketing Strategy: Craft a series of thought-provoking blog posts",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Craft a series of thought-provoking blog posts for  that challenge con…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a series of thought-provoking blog posts for [Your Business] that challenge conventional wisdom in our industry and position our [Your Unique Value Proposition] as an innovative solution to [Your Target Audience]'s [Your Key Challenges]."
  },
  {
    "id": 225,
    "cat": "business",
    "title": "Marketing Strategy: Create a customer advocacy program for that",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Create a customer advocacy program for  that empowers satisfied custom…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a customer advocacy program for [Your Business] that empowers satisfied customers to share how our [Your Unique Value Proposition] helped them overcome their [Your Key Challenges], attracting more [Your Target Audience] leads."
  },
  {
    "id": 226,
    "cat": "business",
    "title": "Marketing Strategy: Develop a co-marketing partnership strategy for to",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Develop a co-marketing partnership strategy for  to collaborate with c…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a co-marketing partnership strategy for [Your Business] to collaborate with complementary brands that share our target [Your Target Audience], amplifying the reach of our [Your Unique Value Proposition] and solutions to their [Your Key Challenges]."
  },
  {
    "id": 227,
    "cat": "business",
    "title": "Marketing Strategy: Design an experiential marketing campaign for that",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Design an experiential marketing campaign for  that immerses…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design an experiential marketing campaign for [Your Business] that immerses [Your Target Audience] in our brand story and demonstrates how our [Your Unique Value Proposition] can transform their [Your Key Challenges] into opportunities."
  },
  {
    "id": 228,
    "cat": "business",
    "title": "Marketing Strategy: Craft a series of data-driven infographics for",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Craft a series of data-driven infographics for  that visually communic…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a series of data-driven infographics for [Your Business] that visually communicate industry trends, [Your Target Audience] insights, and the impact of our [Your Unique Value Proposition] on addressing their [Your Key Challenges]."
  },
  {
    "id": 229,
    "cat": "business",
    "title": "Marketing Strategy: Create a user-generated content campaign for that",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Create a user-generated content campaign for  that encourages <persona…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a user-generated content campaign for [Your Business] that encourages [Your Target Audience] to share how our [Your Unique Value Proposition] has helped them tackle their [Your Key Challenges], building social proof and trust."
  },
  {
    "id": 230,
    "cat": "business",
    "title": "Marketing Strategy: Develop a marketing budget and resource allocation",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Develop a marketing budget and resource allocation plan for  that prio…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a marketing budget and resource allocation plan for [Your Business] that prioritises initiatives that effectively communicate our [Your Unique Value Proposition] and address [Your Target Audience]'s most pressing [Your Key Challenges]."
  },
  {
    "id": 231,
    "cat": "business",
    "title": "Marketing Strategy: Design a customer feedback loop for that",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Design a customer feedback loop for  that gathers insights from <perso…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a customer feedback loop for [Your Business] that gathers insights from [Your Target Audience] on their evolving [Your Key Challenges] and preferences, informing future marketing strategies and [Your Unique Value Proposition] refinements."
  },
  {
    "id": 232,
    "cat": "business",
    "title": "Marketing Strategy: Craft a series of customer success stories",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Craft a series of customer success stories for  that showcase how our…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a series of customer success stories for [Your Business] that showcase how our [Your Unique Value Proposition] has helped [Your Target Audience] achieve their goals and overcome their [Your Key Challenges]."
  },
  {
    "id": 233,
    "cat": "business",
    "title": "Marketing Strategy: Create a content hub on 's website",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Create a content hub on 's website that provides a centralised resourc…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a content hub on [Your Business]'s website that provides a centralised resource for [Your Target Audience] to access valuable information, tools, and insights related to their [Your Key Challenges] and our [Your Unique Value Proposition]."
  },
  {
    "id": 234,
    "cat": "business",
    "title": "Marketing Strategy: Develop a marketing performance dashboard for that",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Develop a marketing performance dashboard for  that tracks key metrics…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a marketing performance dashboard for [Your Business] that tracks key metrics related to [Your Target Audience] engagement, [Your Unique Value Proposition] resonance, and the impact of our efforts on addressing their [Your Key Challenges]."
  },
  {
    "id": 235,
    "cat": "business",
    "title": "Marketing Strategy: Design a lead scoring system for that",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Design a lead scoring system for  that prioritises  prospects…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a lead scoring system for [Your Business] that prioritises [Your Target Audience] prospects based on their engagement with our [Your Unique Value Proposition]-focused content and the severity of their [Your Key Challenges]."
  },
  {
    "id": 236,
    "cat": "business",
    "title": "Marketing Strategy: Craft a series of email newsletters for",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Craft a series of email newsletters for  that curate industry news, tr…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a series of email newsletters for [Your Business] that curate industry news, trends, and insights relevant to [Your Target Audience]'s [Your Key Challenges], while highlighting our [Your Unique Value Proposition] and thought leadership."
  },
  {
    "id": 237,
    "cat": "business",
    "title": "Marketing Strategy: Create a social media employee advocacy program",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Create a social media employee advocacy program for  that empowers our…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a social media employee advocacy program for [Your Business] that empowers our team to share [Your Unique Value Proposition]-focused content and engage with [Your Target Audience] discussions about their [Your Key Challenges]."
  },
  {
    "id": 238,
    "cat": "business",
    "title": "Marketing Strategy: Develop a marketing technology stack for that",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Develop a marketing technology stack for  that streamlines the executi…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a marketing technology stack for [Your Business] that streamlines the execution and measurement of [Your Target Audience]-targeted campaigns that communicate our [Your Unique Value Proposition] and address their [Your Key Challenges]."
  },
  {
    "id": 239,
    "cat": "business",
    "title": "Marketing Strategy: Design a customer onboarding program for that",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Design a customer onboarding program for  that ensures a smooth transi…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a customer onboarding program for [Your Business] that ensures a smooth transition for [Your Target Audience] clients, reinforcing our [Your Unique Value Proposition] and setting them up for success in overcoming their [Your Key Challenges]."
  },
  {
    "id": 240,
    "cat": "business",
    "title": "Marketing Strategy: Craft a series of educational webinars for",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Craft a series of educational webinars for  that provide in-depth guid…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a series of educational webinars for [Your Business] that provide in-depth guidance on topics related to [Your Target Audience]'s [Your Key Challenges], showcasing our expertise and the value of our [Your Unique Value Proposition]."
  },
  {
    "id": 241,
    "cat": "business",
    "title": "Marketing Strategy: Create a marketing event strategy for that",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Create a marketing event strategy for  that includes -focused…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a marketing event strategy for [Your Business] that includes [Your Target Audience]-focused workshops, panels, and networking opportunities centred around their [Your Key Challenges] and our [Your Unique Value Proposition] solutions."
  },
  {
    "id": 242,
    "cat": "business",
    "title": "Marketing Strategy: Develop a customer loyalty program for that",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Develop a customer loyalty program for  that rewards  for the…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a customer loyalty program for [Your Business] that rewards [Your Target Audience] for their continued engagement and advocacy, reinforcing the value of our [Your Unique Value Proposition] in addressing their ongoing [Your Key Challenges]."
  },
  {
    "id": 243,
    "cat": "business",
    "title": "Marketing Strategy: Design a marketing attribution model for that",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Design a marketing attribution model for  that accurately measures the…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a marketing attribution model for [Your Business] that accurately measures the impact of our [Your Unique Value Proposition]-focused campaigns on [Your Target Audience] engagement, conversion, and retention."
  },
  {
    "id": 244,
    "cat": "business",
    "title": "Marketing Strategy: Craft a series of video tutorials for",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Craft a series of video tutorials for  that walk  through the…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a series of video tutorials for [Your Business] that walk [Your Target Audience] through the implementation of our [Your Unique Value Proposition] solutions to their specific [Your Key Challenges], providing clear, actionable guidance."
  },
  {
    "id": 245,
    "cat": "business",
    "title": "Marketing Strategy: Create a marketing experimentation framework for that",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Create a marketing experimentation framework for  that allows us to te…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a marketing experimentation framework for [Your Business] that allows us to test and optimise [Your Target Audience]-targeted messaging, offers, and experiences that highlight our [Your Unique Value Proposition] and address their [Your Key Challenges]."
  },
  {
    "id": 246,
    "cat": "business",
    "title": "Marketing Strategy: Develop a marketing training program for 's",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Develop a marketing training program for 's sales team that equips the…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a marketing training program for [Your Business]'s sales team that equips them with the knowledge and resources to effectively communicate our [Your Unique Value Proposition] and address [Your Target Audience]'s unique [Your Key Challenges]."
  },
  {
    "id": 247,
    "cat": "business",
    "title": "Marketing Strategy: Design a customer advisory board for that",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Design a customer advisory board for  that brings together a diverse g…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a customer advisory board for [Your Business] that brings together a diverse group of [Your Target Audience] leaders to provide insights and feedback on our [Your Unique Value Proposition], marketing strategies, and solutions to their evolving [Your Key Challenges]."
  },
  {
    "id": 248,
    "cat": "business",
    "title": "Marketing Strategy: Craft a series of thought leadership interviews",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Craft a series of thought leadership interviews for  that feature indu…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a series of thought leadership interviews for [Your Business] that feature industry experts and influencers discussing [Your Target Audience]'s most pressing [Your Key Challenges] and the role of our [Your Unique Value Proposition] in addressing them."
  },
  {
    "id": 249,
    "cat": "business",
    "title": "Marketing Strategy: Create a marketing chatbot for 's website",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Create a marketing chatbot for 's website that engages  in pe…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a marketing chatbot for [Your Business]'s website that engages [Your Target Audience] in personalised conversations, guiding them to relevant [Your Unique Value Proposition]-focused content and solutions based on their specific [Your Key Challenges]."
  },
  {
    "id": 250,
    "cat": "business",
    "title": "Marketing Strategy: Develop a marketing skills matrix for that",
    "source": "Marketing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on marketing strategy for [Your Business]",
      "A": "Develop a marketing skills matrix for  that identifies the key compete…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a marketing skills matrix for [Your Business] that identifies the key competencies required to effectively communicate our [Your Unique Value Proposition] and address [Your Target Audience]'s evolving [Your Key Challenges], informing future hiring and training initiatives."
  },
  {
    "id": 251,
    "cat": "business",
    "title": "Brand Strategy: As a brand strategist, develop a comprehensive",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "As a brand strategist, develop a comprehensive brand positioning statement for <…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "As a brand strategist, develop a comprehensive brand positioning statement for [Your Business] that highlights its [Your Unique Value Proposition] and resonates with [Your Target Audience]."
  },
  {
    "id": 252,
    "cat": "business",
    "title": "Brand Strategy: Analyse 's current brand identity and provide",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Analyse 's current brand identity and provide recommendations on how t…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse [Your Business]'s current brand identity and provide recommendations on how to better align it with [Your Target Audience]'s needs and preferences."
  },
  {
    "id": 253,
    "cat": "business",
    "title": "Brand Strategy: Identify the key brand attributes and values",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Identify the key brand attributes and values that  should emphasise in…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Identify the key brand attributes and values that [Your Business] should emphasise in its messaging to differentiate itself from competitors and appeal to [Your Target Audience]."
  },
  {
    "id": 254,
    "cat": "business",
    "title": "Brand Strategy: Craft a compelling brand story for that",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Craft a compelling brand story for  that showcases its  and conne…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a compelling brand story for [Your Business] that showcases its [Your Unique Value Proposition] and connects emotionally with [Your Target Audience]."
  },
  {
    "id": 255,
    "cat": "business",
    "title": "Brand Strategy: Evaluate 's current brand strategy and identify",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Evaluate 's current brand strategy and identify areas where it may be…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate [Your Business]'s current brand strategy and identify areas where it may be falling short in addressing [Your Key Challenges]. Provide specific recommendations for improvement."
  },
  {
    "id": 256,
    "cat": "business",
    "title": "Brand Strategy: Develop a brand voice and tone guide",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Develop a brand voice and tone guide for  that reflects its unique per…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a brand voice and tone guide for [Your Business] that reflects its unique personality and resonates with [Your Target Audience]."
  },
  {
    "id": 257,
    "cat": "business",
    "title": "Brand Strategy: Create a brand messaging framework for that",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Create a brand messaging framework for  that consistently communicates…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a brand messaging framework for [Your Business] that consistently communicates its [Your Unique Value Proposition] across all touchpoints and channels."
  },
  {
    "id": 258,
    "cat": "business",
    "title": "Brand Strategy: Conduct a competitive analysis to identify how",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Conduct a competitive analysis to identify how  can differentiate itse…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Conduct a competitive analysis to identify how [Your Business] can differentiate itself from rivals and better highlight its [Your Unique Value Proposition] to [Your Target Audience]."
  },
  {
    "id": 259,
    "cat": "business",
    "title": "Brand Strategy: Analyse 's customer journey and identify opportunities",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Analyse 's customer journey and identify opportunities for  t…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse [Your Target Audience]'s customer journey and identify opportunities for [Your Business] to create a more cohesive and compelling brand experience."
  },
  {
    "id": 260,
    "cat": "business",
    "title": "Brand Strategy: Develop a brand architecture strategy for that",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Develop a brand architecture strategy for  that clarifies its product/…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a brand architecture strategy for [Your Business] that clarifies its product/service offerings and makes it easier for [Your Target Audience] to navigate its brand."
  },
  {
    "id": 261,
    "cat": "business",
    "title": "Brand Strategy: Identify the core brand pillars that should",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Identify the core brand pillars that  should focus on to build a stron…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Identify the core brand pillars that [Your Business] should focus on to build a strong, recognizable brand identity that resonates with [Your Target Audience]."
  },
  {
    "id": 262,
    "cat": "business",
    "title": "Brand Strategy: Create a brand personality quiz for to",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Create a brand personality quiz for  to better understand how <persona…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a brand personality quiz for [Your Business] to better understand how [Your Target Audience] perceives its brand and identify areas for improvement."
  },
  {
    "id": 263,
    "cat": "business",
    "title": "Brand Strategy: Develop a brand loyalty program for that",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Develop a brand loyalty program for  that rewards  for their…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a brand loyalty program for [Your Business] that rewards [Your Target Audience] for their engagement and advocacy, strengthening their emotional connection to the brand."
  },
  {
    "id": 264,
    "cat": "business",
    "title": "Brand Strategy: Analyse 's brand equity and provide recommendations",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Analyse 's brand equity and provide recommendations on how to leverage…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse [Your Business]'s brand equity and provide recommendations on how to leverage its strengths to overcome [Your Key Challenges] and appeal to [Your Target Audience]."
  },
  {
    "id": 265,
    "cat": "business",
    "title": "Brand Strategy: Craft a brand manifesto for that articulates",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Craft a brand manifesto for  that articulates its purpose, values, and…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a brand manifesto for [Your Business] that articulates its purpose, values, and [Your Unique Value Proposition] in a way that inspires [Your Target Audience] to take action."
  },
  {
    "id": 266,
    "cat": "business",
    "title": "Brand Strategy: Identify potential brand partnerships or collaborations that",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Identify potential brand partnerships or collaborations that could help <busines…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Identify potential brand partnerships or collaborations that could help [Your Business] expand its reach and better serve [Your Target Audience]'s needs."
  },
  {
    "id": 267,
    "cat": "business",
    "title": "Brand Strategy: Develop a brand content strategy for that",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Develop a brand content strategy for  that showcases its  and exp…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a brand content strategy for [Your Business] that showcases its [Your Unique Value Proposition] and expertise while providing value to [Your Target Audience] at every stage of the customer journey."
  },
  {
    "id": 268,
    "cat": "business",
    "title": "Brand Strategy: Analyse 's brand perception among and identify",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Analyse 's brand perception among  and identify any gaps or m…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse [Your Business]'s brand perception among [Your Target Audience] and identify any gaps or misalignments that need to be addressed in its brand strategy."
  },
  {
    "id": 269,
    "cat": "business",
    "title": "Brand Strategy: Create a brand style guide for that",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Create a brand style guide for  that ensures consistency across all vi…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a brand style guide for [Your Business] that ensures consistency across all visual and verbal brand elements, reinforcing its [Your Unique Value Proposition] and appeal to [Your Target Audience]."
  },
  {
    "id": 270,
    "cat": "business",
    "title": "Brand Strategy: Evaluate 's current brand portfolio and provide",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Evaluate 's current brand portfolio and provide recommendations on how…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate [Your Business]'s current brand portfolio and provide recommendations on how to streamline or expand it to better serve [Your Target Audience]'s needs and preferences."
  },
  {
    "id": 271,
    "cat": "business",
    "title": "Brand Strategy: Develop a brand activation strategy for that",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Develop a brand activation strategy for  that brings its  to life…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a brand activation strategy for [Your Business] that brings its [Your Unique Value Proposition] to life through engaging experiences and interactions with [Your Target Audience]."
  },
  {
    "id": 272,
    "cat": "business",
    "title": "Brand Strategy: Identify the key brand metrics and KPIs",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Identify the key brand metrics and KPIs that  should track to measure…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Identify the key brand metrics and KPIs that [Your Business] should track to measure the success of its brand strategy in reaching and engaging [Your Target Audience]."
  },
  {
    "id": 273,
    "cat": "business",
    "title": "Brand Strategy: Craft a brand promise for that articulates",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Craft a brand promise for  that articulates the unique value it delive…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a brand promise for [Your Business] that articulates the unique value it delivers to [Your Target Audience] and sets it apart from competitors."
  },
  {
    "id": 274,
    "cat": "business",
    "title": "Brand Strategy: Analyse 's brand architecture and provide recommendations",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Analyse 's brand architecture and provide recommendations on how to be…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse [Your Business]'s brand architecture and provide recommendations on how to better structure its brand portfolio to clarify its offerings and appeal to [Your Target Audience]."
  },
  {
    "id": 275,
    "cat": "business",
    "title": "Brand Strategy: Develop a brand advocacy program for that",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Develop a brand advocacy program for  that empowers  to becom…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a brand advocacy program for [Your Business] that empowers [Your Target Audience] to become brand ambassadors and share their positive experiences with others."
  },
  {
    "id": 276,
    "cat": "business",
    "title": "Brand Strategy: Identify the key brand touchpoints for and",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Identify the key brand touchpoints for  and provide recommendations on…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Identify the key brand touchpoints for [Your Business] and provide recommendations on how to optimise each one to create a cohesive, compelling brand experience for [Your Target Audience]."
  },
  {
    "id": 277,
    "cat": "business",
    "title": "Brand Strategy: Create a brand voice questionnaire for to",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Create a brand voice questionnaire for  to better understand how <pers…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a brand voice questionnaire for [Your Business] to better understand how [Your Target Audience] perceives its brand personality and identify opportunities for refinement."
  },
  {
    "id": 278,
    "cat": "business",
    "title": "Brand Strategy: Develop a brand storytelling framework for that",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Develop a brand storytelling framework for  that showcases its  a…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a brand storytelling framework for [Your Business] that showcases its [Your Unique Value Proposition] and connects with [Your Target Audience] on an emotional level."
  },
  {
    "id": 279,
    "cat": "business",
    "title": "Brand Strategy: Analyse 's brand positioning relative to competitors",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Analyse 's brand positioning relative to competitors and identify oppo…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse [Your Business]'s brand positioning relative to competitors and identify opportunities to differentiate and better highlight its [Your Unique Value Proposition] to [Your Target Audience]."
  },
  {
    "id": 280,
    "cat": "business",
    "title": "Brand Strategy: Craft a brand tagline for that succinctly",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Craft a brand tagline for  that succinctly captures its  and reso…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a brand tagline for [Your Business] that succinctly captures its [Your Unique Value Proposition] and resonates with [Your Target Audience] in a memorable way."
  },
  {
    "id": 281,
    "cat": "business",
    "title": "Brand Strategy: Identify potential brand extension opportunities for that",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Identify potential brand extension opportunities for  that align with…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Identify potential brand extension opportunities for [Your Business] that align with its [Your Unique Value Proposition] and could better serve [Your Target Audience]'s evolving needs and preferences."
  },
  {
    "id": 282,
    "cat": "business",
    "title": "Brand Strategy: Develop a brand crisis management plan for",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Develop a brand crisis management plan for  to proactively address pot…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a brand crisis management plan for [Your Business] to proactively address potential [Your Key Challenges] and protect its reputation with [Your Target Audience]."
  },
  {
    "id": 283,
    "cat": "business",
    "title": "Brand Strategy: Create a brand personality spectrum for to",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Create a brand personality spectrum for  to identify where it falls on…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a brand personality spectrum for [Your Business] to identify where it falls on key dimensions and optimise its appeal to [Your Target Audience]."
  },
  {
    "id": 284,
    "cat": "business",
    "title": "Brand Strategy: Analyse 's brand sentiment among and provide",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Analyse 's brand sentiment among  and provide recommendations…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse [Your Business]'s brand sentiment among [Your Target Audience] and provide recommendations on how to address any negative perceptions or associations."
  },
  {
    "id": 285,
    "cat": "business",
    "title": "Brand Strategy: Develop a brand education program for 's",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Develop a brand education program for 's employees to ensure they cons…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a brand education program for [Your Business]'s employees to ensure they consistently deliver on its [Your Unique Value Proposition] and brand promise to [Your Target Audience]."
  },
  {
    "id": 286,
    "cat": "business",
    "title": "Brand Strategy: Identify the key brand archetypes that embodies",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Identify the key brand archetypes that  embodies and provide recommend…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Identify the key brand archetypes that [Your Business] embodies and provide recommendations on how to leverage them to connect with [Your Target Audience] on a deeper level."
  },
  {
    "id": 287,
    "cat": "business",
    "title": "Brand Strategy: Craft a brand vision statement for that",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Craft a brand vision statement for  that articulates its long-term asp…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a brand vision statement for [Your Business] that articulates its long-term aspirations and inspires [Your Target Audience] to join in its journey."
  },
  {
    "id": 288,
    "cat": "business",
    "title": "Brand Strategy: Analyse 's brand touchpoints across the customer",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Analyse 's brand touchpoints across the customer journey and identify…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse [Your Business]'s brand touchpoints across the customer journey and identify opportunities to create more personalised, relevant experiences for [Your Target Audience]."
  },
  {
    "id": 289,
    "cat": "business",
    "title": "Brand Strategy: Develop a brand community strategy for to",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Develop a brand community strategy for  to foster meaningful connectio…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a brand community strategy for [Your Business] to foster meaningful connections and loyalty among [Your Target Audience]."
  },
  {
    "id": 290,
    "cat": "business",
    "title": "Brand Strategy: Identify the key brand differentiators for and",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Identify the key brand differentiators for  and provide recommendation…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Identify the key brand differentiators for [Your Business] and provide recommendations on how to effectively communicate them to [Your Target Audience] through its messaging and positioning."
  },
  {
    "id": 291,
    "cat": "business",
    "title": "Brand Strategy: Create a brand essence wheel for to",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Create a brand essence wheel for  to identify the core attributes and…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a brand essence wheel for [Your Business] to identify the core attributes and values that define its brand and resonate with [Your Target Audience]."
  },
  {
    "id": 292,
    "cat": "business",
    "title": "Brand Strategy: Develop a brand naming strategy for 's",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Develop a brand naming strategy for 's products/services that aligns w…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a brand naming strategy for [Your Business]'s products/services that aligns with its [Your Unique Value Proposition] and appeals to [Your Target Audience]'s preferences and associations."
  },
  {
    "id": 293,
    "cat": "business",
    "title": "Brand Strategy: Analyse 's brand voice and provide recommendations",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Analyse 's brand voice and provide recommendations on how to make it m…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse [Your Business]'s brand voice and provide recommendations on how to make it more distinctive, authentic, and engaging for [Your Target Audience]."
  },
  {
    "id": 294,
    "cat": "business",
    "title": "Brand Strategy: Identify potential brand partnerships or sponsorships for",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Identify potential brand partnerships or sponsorships for  that could…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Identify potential brand partnerships or sponsorships for [Your Business] that could help it reach new audiences and reinforce its [Your Unique Value Proposition] with [Your Target Audience]."
  },
  {
    "id": 295,
    "cat": "business",
    "title": "Brand Strategy: Craft a brand elevator pitch for that",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Craft a brand elevator pitch for  that succinctly articulates its <USP…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a brand elevator pitch for [Your Business] that succinctly articulates its [Your Unique Value Proposition] and value proposition in a way that resonates with [Your Target Audience]."
  },
  {
    "id": 296,
    "cat": "business",
    "title": "Brand Strategy: Develop a brand ambassador program for that",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Develop a brand ambassador program for  that enlists  to shar…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a brand ambassador program for [Your Business] that enlists [Your Target Audience] to share their authentic experiences and advocate for the brand within their networks."
  },
  {
    "id": 297,
    "cat": "business",
    "title": "Brand Strategy: Analyse 's brand equity across different segments",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Analyse 's brand equity across different segments of  and pro…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse [Your Business]'s brand equity across different segments of [Your Target Audience] and provide recommendations on how to tailor its strategy to each group's unique needs and preferences."
  },
  {
    "id": 298,
    "cat": "business",
    "title": "Brand Strategy: Create a brand personality quiz for to",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Create a brand personality quiz for  to engage  and gather in…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a brand personality quiz for [Your Business] to engage [Your Target Audience] and gather insights into their perceptions and preferences."
  },
  {
    "id": 299,
    "cat": "business",
    "title": "Brand Strategy: Identify the key brand moments of truth",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Identify the key brand moments of truth for  and provide recommendatio…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Identify the key brand moments of truth for [Your Business] and provide recommendations on how to optimise each one to create a positive, memorable experience for [Your Target Audience]."
  },
  {
    "id": 300,
    "cat": "business",
    "title": "Brand Strategy: Develop a brand storytelling campaign for that",
    "source": "Brand Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand strategy for [Your Business]",
      "A": "Develop a brand storytelling campaign for  that showcases its  th…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a brand storytelling campaign for [Your Business] that showcases its [Your Unique Value Proposition] through the authentic, relatable experiences of [Your Target Audience]."
  },
  {
    "id": 301,
    "cat": "writing",
    "title": "Copywriting: Write a compelling headline for that grabs",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Write a compelling headline for  that grabs the attention of…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write a compelling headline for [Your Business] that grabs the attention of [Your Target Audience] by highlighting the key benefit of [Your Unique Value Proposition]. The headline should be no more than 15 words."
  },
  {
    "id": 302,
    "cat": "writing",
    "title": "Copywriting: Craft an engaging opening paragraph for 's",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Craft an engaging opening paragraph for 's landing page that addresses…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft an engaging opening paragraph for [Your Business]'s landing page that addresses the main challenge faced by [Your Target Audience] and hints at how [Your Unique Value Proposition] can help overcome it."
  },
  {
    "id": 303,
    "cat": "writing",
    "title": "Copywriting: Create a persuasive call-to-action (CTA) for that",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Create a persuasive call-to-action (CTA) for  that encourages <persona…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a persuasive call-to-action (CTA) for [Your Business] that encourages [Your Target Audience] to take the desired action. The CTA should emphasise the unique value proposition of [Your Unique Value Proposition]."
  },
  {
    "id": 304,
    "cat": "writing",
    "title": "Copywriting: Write a product description for that showcases",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Write a product description for  that showcases the features and benef…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write a product description for [Your Business] that showcases the features and benefits of [Your Unique Value Proposition] in a way that resonates with [Your Target Audience]. Use language that addresses their specific needs and challenges."
  },
  {
    "id": 305,
    "cat": "writing",
    "title": "Copywriting: Develop an email subject line for that",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Develop an email subject line for  that intrigues  and entice…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop an email subject line for [Your Business] that intrigues [Your Target Audience] and entices them to open the email. The subject line should be related to [Your Unique Value Proposition] and address a key challenge."
  },
  {
    "id": 306,
    "cat": "writing",
    "title": "Copywriting: Craft a social media post for that",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Craft a social media post for  that highlights the unique aspects of <…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a social media post for [Your Business] that highlights the unique aspects of [Your Unique Value Proposition] and encourages [Your Target Audience] to engage with the content. Use a conversational tone that aligns with the platform."
  },
  {
    "id": 307,
    "cat": "writing",
    "title": "Copywriting: Write a blog post introduction for that",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Write a blog post introduction for  that captures the attention of <pe…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write a blog post introduction for [Your Business] that captures the attention of [Your Target Audience] by addressing a common challenge they face. The introduction should lead into how [Your Unique Value Proposition] can help solve the problem."
  },
  {
    "id": 308,
    "cat": "writing",
    "title": "Copywriting: Create a tagline for that encapsulates the",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Create a tagline for  that encapsulates the essence of  in a memo…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a tagline for [Your Business] that encapsulates the essence of [Your Unique Value Proposition] in a memorable and concise manner. The tagline should resonate with [Your Target Audience] and differentiate the brand from competitors."
  },
  {
    "id": 309,
    "cat": "writing",
    "title": "Copywriting: Develop a customer testimonial for that showcases",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Develop a customer testimonial for  that showcases how  has helpe…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a customer testimonial for [Your Business] that showcases how [Your Unique Value Proposition] has helped [Your Target Audience] overcome a specific challenge. Use the customer's own words to add authenticity and credibility."
  },
  {
    "id": 310,
    "cat": "writing",
    "title": "Copywriting: Write a value proposition statement for that",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Write a value proposition statement for  that clearly communicates the…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write a value proposition statement for [Your Business] that clearly communicates the unique benefits of [Your Unique Value Proposition] to [Your Target Audience]. The statement should be concise and compelling."
  },
  {
    "id": 311,
    "cat": "writing",
    "title": "Copywriting: Craft a meta description for 's website",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Craft a meta description for 's website that incorporates  and en…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a meta description for [Your Business]'s website that incorporates [Your Unique Value Proposition] and entices [Your Target Audience] to click through from search engine results pages. Keep it within the 155-character limit."
  },
  {
    "id": 312,
    "cat": "writing",
    "title": "Copywriting: Create an About Us page introduction for",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Create an About Us page introduction for  that tells the brand's story…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create an About Us page introduction for [Your Business] that tells the brand's story in a way that resonates with [Your Target Audience]. Highlight how [Your Unique Value Proposition] sets the business apart and addresses customer needs."
  },
  {
    "id": 313,
    "cat": "writing",
    "title": "Copywriting: Write a product category description for 's",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Write a product category description for 's e-commerce site that helps…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write a product category description for [Your Business]'s e-commerce site that helps [Your Target Audience] understand the key benefits of [Your Unique Value Proposition] and how it relates to their needs. Use persuasive language and focus on the customer."
  },
  {
    "id": 314,
    "cat": "writing",
    "title": "Copywriting: Develop a series of bullet points for",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Develop a series of bullet points for 's sales page that highlight the…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a series of bullet points for [Your Business]'s sales page that highlight the unique features and advantages of [Your Unique Value Proposition]. Each bullet point should be concise and focused on a single benefit that matters to [Your Target Audience]."
  },
  {
    "id": 315,
    "cat": "writing",
    "title": "Copywriting: Craft an FAQ section for 's website",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Craft an FAQ section for 's website that addresses common questions an…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft an FAQ section for [Your Business]'s website that addresses common questions and concerns [Your Target Audience] may have about [Your Unique Value Proposition]. Use clear, concise language and provide helpful, informative answers."
  },
  {
    "id": 316,
    "cat": "writing",
    "title": "Copywriting: Write a press release headline for that",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Write a press release headline for  that announces a new product or se…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write a press release headline for [Your Business] that announces a new product or service related to [Your Unique Value Proposition]. The headline should grab the attention of [Your Target Audience] and communicate the key benefit."
  },
  {
    "id": 317,
    "cat": "writing",
    "title": "Copywriting: Create a series of social media ad",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Create a series of social media ad headlines for  that showcase differ…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a series of social media ad headlines for [Your Business] that showcase different aspects of [Your Unique Value Proposition] and appeal to [Your Target Audience]'s needs and interests. Each headline should be attention-grabbing and persuasive."
  },
  {
    "id": 318,
    "cat": "writing",
    "title": "Copywriting: Develop a product comparison table for that",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Develop a product comparison table for  that highlights how  stac…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a product comparison table for [Your Business] that highlights how [Your Unique Value Proposition] stacks up against competitors' offerings. Focus on the features and benefits that matter most to [Your Target Audience]."
  },
  {
    "id": 319,
    "cat": "writing",
    "title": "Copywriting: Write a case study excerpt for that",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Write a case study excerpt for  that demonstrates how  has helped…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write a case study excerpt for [Your Business] that demonstrates how [Your Unique Value Proposition] has helped a customer similar to [Your Target Audience] achieve a specific goal or overcome a challenge. Use concrete examples and data to support your claims."
  },
  {
    "id": 320,
    "cat": "writing",
    "title": "Copywriting: Craft a newsletter introduction for that engages",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Craft a newsletter introduction for  that engages  by sharing…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a newsletter introduction for [Your Business] that engages [Your Target Audience] by sharing valuable insights or tips related to [Your Unique Value Proposition]. The introduction should entice readers to continue reading the full newsletter."
  },
  {
    "id": 321,
    "cat": "writing",
    "title": "Copywriting: Create a video script introduction for that",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Create a video script introduction for  that captures the attention of…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a video script introduction for [Your Business] that captures the attention of [Your Target Audience] and highlights the key benefits of [Your Unique Value Proposition]. The introduction should be concise and engaging, encouraging viewers to watch the full video."
  },
  {
    "id": 322,
    "cat": "writing",
    "title": "Copywriting: Write a mission statement for that aligns",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Write a mission statement for  that aligns with the values and aspirat…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write a mission statement for [Your Business] that aligns with the values and aspirations of [Your Target Audience]. The mission statement should incorporate [Your Unique Value Proposition] and communicate the brand's purpose and commitment to its customers."
  },
  {
    "id": 323,
    "cat": "writing",
    "title": "Copywriting: Develop a series of Instagram captions for",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Develop a series of Instagram captions for  that showcase the lifestyl…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a series of Instagram captions for [Your Business] that showcase the lifestyle and emotions associated with [Your Unique Value Proposition]. Each caption should resonate with [Your Target Audience] and encourage engagement."
  },
  {
    "id": 324,
    "cat": "writing",
    "title": "Copywriting: Craft a Twitter thread for that tells",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Craft a Twitter thread for  that tells a compelling story related to <…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a Twitter thread for [Your Business] that tells a compelling story related to [Your Unique Value Proposition] and how it has impacted customers like [Your Target Audience]. Use a mix of text, images, and hashtags to make the thread engaging and shareable."
  },
  {
    "id": 325,
    "cat": "writing",
    "title": "Copywriting: Write a LinkedIn article introduction for that",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Write a LinkedIn article introduction for  that addresses a common cha…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write a LinkedIn article introduction for [Your Business] that addresses a common challenge faced by [Your Target Audience] and positions [Your Unique Value Proposition] as a potential solution. The introduction should be professional and thought-provoking."
  },
  {
    "id": 326,
    "cat": "writing",
    "title": "Copywriting: Create a series of Google Ads headlines",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Create a series of Google Ads headlines and descriptions for  that hig…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a series of Google Ads headlines and descriptions for [Your Business] that highlight the key benefits of [Your Unique Value Proposition] and appeal to [Your Target Audience]'s search intent. Use relevant keywords and compelling calls-to-action."
  },
  {
    "id": 327,
    "cat": "writing",
    "title": "Copywriting: Develop a product unboxing description for that",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Develop a product unboxing description for  that walks  throu…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a product unboxing description for [Your Business] that walks [Your Target Audience] through the experience of receiving and opening a package containing [Your Unique Value Proposition]. Use sensory language to create excitement and anticipation."
  },
  {
    "id": 328,
    "cat": "writing",
    "title": "Copywriting: Write a blog post conclusion for that",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Write a blog post conclusion for  that summarises the key takeaways re…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write a blog post conclusion for [Your Business] that summarises the key takeaways related to [Your Unique Value Proposition] and encourages [Your Target Audience] to take a specific action, such as making a purchase or signing up for a newsletter."
  },
  {
    "id": 329,
    "cat": "writing",
    "title": "Copywriting: Craft a series of Facebook ad headlines",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Craft a series of Facebook ad headlines and descriptions for  that sho…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a series of Facebook ad headlines and descriptions for [Your Business] that showcase the unique value proposition of [Your Unique Value Proposition] and appeal to [Your Target Audience]'s interests and pain points. Use eye-catching visuals and compelling copy."
  },
  {
    "id": 330,
    "cat": "writing",
    "title": "Copywriting: Create an email nurture sequence for that",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Create an email nurture sequence for  that guides  through th…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create an email nurture sequence for [Your Business] that guides [Your Target Audience] through the customer journey, highlighting the benefits of [Your Unique Value Proposition] at each stage. Use personalised language and focus on building trust and credibility."
  },
  {
    "id": 331,
    "cat": "writing",
    "title": "Copywriting: Write a landing page subheadline for that",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Write a landing page subheadline for  that supports the main headline…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write a landing page subheadline for [Your Business] that supports the main headline by providing additional context about [Your Unique Value Proposition] and how it addresses [Your Target Audience]'s needs. The subheadline should be clear and persuasive."
  },
  {
    "id": 332,
    "cat": "writing",
    "title": "Copywriting: Develop a series of Pinterest pin descriptions",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Develop a series of Pinterest pin descriptions for  that showcase the…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a series of Pinterest pin descriptions for [Your Business] that showcase the aesthetic and emotional appeal of [Your Unique Value Proposition]. Each description should include relevant keywords and hashtags to improve discoverability."
  },
  {
    "id": 333,
    "cat": "writing",
    "title": "Copywriting: Craft a YouTube video description for that",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Craft a YouTube video description for  that provides an overview of th…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a YouTube video description for [Your Business] that provides an overview of the content and highlights how [Your Unique Value Proposition] will be discussed. The description should include relevant keywords and a clear call-to-action."
  },
  {
    "id": 334,
    "cat": "writing",
    "title": "Copywriting: Write a series of Amazon product bullet",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Write a series of Amazon product bullet points for  that highlight the…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write a series of Amazon product bullet points for [Your Business] that highlight the key features and benefits of [Your Unique Value Proposition] in a concise and scannable format. Each bullet point should address a specific need or concern of [Your Target Audience]."
  },
  {
    "id": 335,
    "cat": "writing",
    "title": "Copywriting: Create a TikTok video script for that",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Create a TikTok video script for  that showcases  in a creative a…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a TikTok video script for [Your Business] that showcases [Your Unique Value Proposition] in a creative and engaging way. The script should use trending hashtags and challenges to appeal to [Your Target Audience]'s interests and encourage shares."
  },
  {
    "id": 336,
    "cat": "writing",
    "title": "Copywriting: Develop a series of SMS marketing messages",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Develop a series of SMS marketing messages for  that promote  and…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a series of SMS marketing messages for [Your Business] that promote [Your Unique Value Proposition] and encourage [Your Target Audience] to take a specific action, such as making a purchase or attending an event. Use personalised language and include clear calls-to-action."
  },
  {
    "id": 337,
    "cat": "writing",
    "title": "Copywriting: Write a Quora answer for that addresses",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Write a Quora answer for  that addresses a common question related to…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write a Quora answer for [Your Business] that addresses a common question related to [Your Unique Value Proposition] and provides valuable insights and advice to [Your Target Audience]. The answer should be informative and position the brand as a thought leader."
  },
  {
    "id": 338,
    "cat": "writing",
    "title": "Copywriting: Craft a series of Reddit post titles",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Craft a series of Reddit post titles for  that highlight interesting a…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a series of Reddit post titles for [Your Business] that highlight interesting aspects of [Your Unique Value Proposition] and encourage [Your Target Audience] to engage with the content. Each title should be attention-grabbing and relevant to the subreddit's theme."
  },
  {
    "id": 339,
    "cat": "writing",
    "title": "Copywriting: Create a series of podcast episode titles",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Create a series of podcast episode titles and descriptions for  that e…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a series of podcast episode titles and descriptions for [Your Business] that explore different facets of [Your Unique Value Proposition] and how they relate to [Your Target Audience]'s interests and challenges. Use compelling language and include guest speaker information."
  },
  {
    "id": 340,
    "cat": "writing",
    "title": "Copywriting: Write a Snapchat ad headline and description",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Write a Snapchat ad headline and description for  that showcases…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write a Snapchat ad headline and description for [Your Business] that showcases [Your Unique Value Proposition] in a fun and creative way. The ad should use eye-catching visuals and include a clear call-to-action that appeals to [Your Target Audience]."
  },
  {
    "id": 341,
    "cat": "writing",
    "title": "Copywriting: Develop a series of billboard headlines for",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Develop a series of billboard headlines for  that communicate the key…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a series of billboard headlines for [Your Business] that communicate the key benefits of [Your Unique Value Proposition] in a concise and memorable way. Each headline should be easy to read and understand at a glance."
  },
  {
    "id": 342,
    "cat": "writing",
    "title": "Copywriting: Craft a series of Instagram Stories for",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Craft a series of Instagram Stories for  that showcase  in action…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a series of Instagram Stories for [Your Business] that showcase [Your Unique Value Proposition] in action and provide value to [Your Target Audience]. Use a mix of visuals, text, and interactive elements to keep viewers engaged."
  },
  {
    "id": 343,
    "cat": "writing",
    "title": "Copywriting: Write a product packaging description for that",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Write a product packaging description for  that highlights the unique…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write a product packaging description for [Your Business] that highlights the unique features and benefits of [Your Unique Value Proposition]. The description should be concise, informative, and appeal to [Your Target Audience]'s needs and preferences."
  },
  {
    "id": 344,
    "cat": "writing",
    "title": "Copywriting: Create a series of LinkedIn sponsored content",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Create a series of LinkedIn sponsored content headlines and descriptions for <bu…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a series of LinkedIn sponsored content headlines and descriptions for [Your Business] that position [Your Unique Value Proposition] as a solution to common challenges faced by [Your Target Audience]. Use professional language and include relevant statistics and insights."
  },
  {
    "id": 345,
    "cat": "writing",
    "title": "Copywriting: Develop a series of Twitter polls for",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Develop a series of Twitter polls for  that engage  by asking…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a series of Twitter polls for [Your Business] that engage [Your Target Audience] by asking for their opinions and experiences related to [Your Unique Value Proposition]. Use the poll results to create follow-up content and foster community engagement."
  },
  {
    "id": 346,
    "cat": "writing",
    "title": "Copywriting: Write a series of Facebook post captions",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Write a series of Facebook post captions for  that tell a story relate…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write a series of Facebook post captions for [Your Business] that tell a story related to [Your Unique Value Proposition] and how it has impacted real customers. Use a mix of text, images, and videos to make the posts engaging and shareable."
  },
  {
    "id": 347,
    "cat": "writing",
    "title": "Copywriting: Craft a series of email subject lines",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Craft a series of email subject lines for  that tease the content of t…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a series of email subject lines for [Your Business] that tease the content of the email and highlight the value of [Your Unique Value Proposition] to [Your Target Audience]. Each subject line should be intriguing and encouraging."
  },
  {
    "id": 348,
    "cat": "writing",
    "title": "Copywriting: Create a series of YouTube video titles",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Create a series of YouTube video titles and thumbnails for  that showc…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a series of YouTube video titles and thumbnails for [Your Business] that showcase different aspects of [Your Unique Value Proposition] and appeal to [Your Target Audience]'s interests. Use eye-catching visuals and compelling language to encourage clicks."
  },
  {
    "id": 349,
    "cat": "writing",
    "title": "Copywriting: Develop a series of Google My Business",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Develop a series of Google My Business posts for  that promote  a…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a series of Google My Business posts for [Your Business] that promote [Your Unique Value Proposition] and encourage [Your Target Audience] to take a specific action, such as visiting the store or making a purchase. Use local keywords and include clear calls-to-action."
  },
  {
    "id": 350,
    "cat": "writing",
    "title": "Copywriting: Write a series of Pinterest board titles",
    "source": "Copywriting",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on copywriting for [Your Business]",
      "A": "Write a series of Pinterest board titles and descriptions for  that or…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write a series of Pinterest board titles and descriptions for [Your Business] that organise content related to [Your Unique Value Proposition] in a way that appeals to [Your Target Audience]'s interests and needs. Use relevant keywords and hashtags to improve discoverability."
  },
  {
    "id": 351,
    "cat": "social",
    "title": "Social Media Strategy: Develop a social media content strategy for",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Develop a social media content strategy for  that showcases  and…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a social media content strategy for [Your Business] that showcases [Your Unique Value Proposition] and appeals to [Your Target Audience], while addressing [Your Key Challenges] they face."
  },
  {
    "id": 352,
    "cat": "social",
    "title": "Social Media Strategy: Create a social media ad campaign for",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Create a social media ad campaign for  targeting , highlighti…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a social media ad campaign for [Your Business] targeting [Your Target Audience], highlighting how [Your Unique Value Proposition] solves [Your Key Challenges] they struggle with."
  },
  {
    "id": 353,
    "cat": "social",
    "title": "Social Media Strategy: Brainstorm viral social media post ideas for",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Brainstorm viral social media post ideas for  that will grab the atten…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Brainstorm viral social media post ideas for [Your Business] that will grab the attention of [Your Target Audience] by focusing on [Your Unique Value Proposition]."
  },
  {
    "id": 354,
    "cat": "social",
    "title": "Social Media Strategy: Outline a social media influencer marketing strategy",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Outline a social media influencer marketing strategy for  to reach <pe…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Outline a social media influencer marketing strategy for [Your Business] to reach [Your Target Audience] by partnering with influencers who align with [Your Unique Value Proposition]."
  },
  {
    "id": 355,
    "cat": "social",
    "title": "Social Media Strategy: Craft social media posts for educating about",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Craft social media posts for  educating  about  and how…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft social media posts for [Your Business] educating [Your Target Audience] about [Your Unique Value Proposition] and how it helps them overcome [Your Key Challenges]."
  },
  {
    "id": 356,
    "cat": "social",
    "title": "Social Media Strategy: Plan a social media contest for that",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Plan a social media contest for  that incentivizes  to engage…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Plan a social media contest for [Your Business] that incentivizes [Your Target Audience] to engage by offering prizes related to [Your Unique Value Proposition]."
  },
  {
    "id": 357,
    "cat": "social",
    "title": "Social Media Strategy: Develop a social media customer service strategy",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Develop a social media customer service strategy for  to address conce…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a social media customer service strategy for [Your Business] to address concerns of [Your Target Audience] and showcase commitment to solving [Your Key Challenges]."
  },
  {
    "id": 358,
    "cat": "social",
    "title": "Social Media Strategy: Create a series of social media testimonial",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Create a series of social media testimonial posts for  featuring <pers…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a series of social media testimonial posts for [Your Business] featuring [Your Target Audience] explaining how [Your Unique Value Proposition] helped them with [Your Key Challenges]."
  },
  {
    "id": 359,
    "cat": "social",
    "title": "Social Media Strategy: Write a social media post for announcing",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Write a social media post for  announcing a new product/service that b…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write a social media post for [Your Business] announcing a new product/service that builds upon [Your Unique Value Proposition] to better serve needs of [Your Target Audience]."
  },
  {
    "id": 360,
    "cat": "social",
    "title": "Social Media Strategy: Brainstorm ideas for a social media video",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Brainstorm ideas for a social media video series for  teaching <person…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Brainstorm ideas for a social media video series for [Your Business] teaching [Your Target Audience] how to use [Your Unique Value Proposition] to make their lives easier."
  },
  {
    "id": 361,
    "cat": "social",
    "title": "Social Media Strategy: Develop a LinkedIn content strategy for to",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Develop a LinkedIn content strategy for  to establish thought leadersh…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a LinkedIn content strategy for [Your Business] to establish thought leadership and credibility around [Your Unique Value Proposition] with [Your Target Audience]."
  },
  {
    "id": 362,
    "cat": "social",
    "title": "Social Media Strategy: Create Twitter posts for sharing quick tips",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Create Twitter posts for  sharing quick tips related to  that hel…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create Twitter posts for [Your Business] sharing quick tips related to [Your Unique Value Proposition] that help [Your Target Audience] tackle [Your Key Challenges] they face."
  },
  {
    "id": 363,
    "cat": "social",
    "title": "Social Media Strategy: Plan an Instagram Stories takeover for featuring",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Plan an Instagram Stories takeover for  featuring a day in the life of…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Plan an Instagram Stories takeover for [Your Business] featuring a day in the life of [Your Target Audience] and how [Your Unique Value Proposition] fits into their world."
  },
  {
    "id": 364,
    "cat": "social",
    "title": "Social Media Strategy: Outline a Facebook Group strategy for to",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Outline a Facebook Group strategy for  to build a community of <person…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Outline a Facebook Group strategy for [Your Business] to build a community of [Your Target Audience] around shared interest in [Your Unique Value Proposition]."
  },
  {
    "id": 365,
    "cat": "social",
    "title": "Social Media Strategy: Craft Pinterest Pins for showcasing in visually",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Craft Pinterest Pins for  showcasing  in visually appealing ways…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft Pinterest Pins for [Your Business] showcasing [Your Unique Value Proposition] in visually appealing ways that speak to desires and tastes of [Your Target Audience]."
  },
  {
    "id": 366,
    "cat": "social",
    "title": "Social Media Strategy: Develop a Quora marketing strategy for to",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Develop a Quora marketing strategy for  to answer questions from <pers…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a Quora marketing strategy for [Your Business] to answer questions from [Your Target Audience] related to [Your Unique Value Proposition] and establish authority."
  },
  {
    "id": 367,
    "cat": "social",
    "title": "Social Media Strategy: Create a Reddit marketing plan for to",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Create a Reddit marketing plan for  to authentically engage with <pers…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a Reddit marketing plan for [Your Business] to authentically engage with [Your Target Audience] in subreddits related to [Your Unique Value Proposition] and [Your Key Challenges]."
  },
  {
    "id": 368,
    "cat": "social",
    "title": "Social Media Strategy: Write a series of blog posts for",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Write a series of blog posts for  exploring different facets of…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write a series of blog posts for [Your Business] exploring different facets of [Your Unique Value Proposition] that [Your Target Audience] would find valuable and share on social media."
  },
  {
    "id": 369,
    "cat": "social",
    "title": "Social Media Strategy: Brainstorm Snapchat geofilter ideas for that incorporate",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Brainstorm Snapchat geofilter ideas for  that incorporate  and ap…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Brainstorm Snapchat geofilter ideas for [Your Business] that incorporate [Your Unique Value Proposition] and appeal to [Your Target Audience] in a playful way."
  },
  {
    "id": 370,
    "cat": "social",
    "title": "Social Media Strategy: Plan a YouTube tutorial series for walking",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Plan a YouTube tutorial series for  walking  through how to g…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Plan a YouTube tutorial series for [Your Business] walking [Your Target Audience] through how to get the most out of [Your Unique Value Proposition] to improve their life."
  },
  {
    "id": 371,
    "cat": "social",
    "title": "Social Media Strategy: Develop TikTok video ideas for that demonstrate",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Develop TikTok video ideas for  that demonstrate  in creative, en…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop TikTok video ideas for [Your Business] that demonstrate [Your Unique Value Proposition] in creative, engaging ways that resonate with [Your Target Audience]."
  },
  {
    "id": 372,
    "cat": "social",
    "title": "Social Media Strategy: Create a social media employee advocacy strategy",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Create a social media employee advocacy strategy for  empowering team…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a social media employee advocacy strategy for [Your Business] empowering team members to share [Your Unique Value Proposition] with their networks of [Your Target Audience]."
  },
  {
    "id": 373,
    "cat": "social",
    "title": "Social Media Strategy: Outline a social media takeover strategy for",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Outline a social media takeover strategy for  to partner with compleme…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Outline a social media takeover strategy for [Your Business] to partner with complementary brands that share [Your Target Audience] and believe in [Your Unique Value Proposition]."
  },
  {
    "id": 374,
    "cat": "social",
    "title": "Social Media Strategy: Craft Facebook Live topic ideas for to",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Craft Facebook Live topic ideas for  to engage  in real-time…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft Facebook Live topic ideas for [Your Business] to engage [Your Target Audience] in real-time conversation around [Your Unique Value Proposition] and [Your Key Challenges] they face."
  },
  {
    "id": 375,
    "cat": "social",
    "title": "Social Media Strategy: Plan a social media brand ambassador program",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Plan a social media brand ambassador program for  to have loyal custom…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Plan a social media brand ambassador program for [Your Business] to have loyal customers promote [Your Unique Value Proposition] to [Your Target Audience] in an authentic way."
  },
  {
    "id": 376,
    "cat": "social",
    "title": "Social Media Strategy: Develop a WeChat marketing strategy for to",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Develop a WeChat marketing strategy for  to connect with  and…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a WeChat marketing strategy for [Your Business] to connect with [Your Target Audience] and build awareness of [Your Unique Value Proposition] on the popular Chinese app."
  },
  {
    "id": 377,
    "cat": "social",
    "title": "Social Media Strategy: Create a WhatsApp content strategy for to",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Create a WhatsApp content strategy for  to deliver valuable informatio…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a WhatsApp content strategy for [Your Business] to deliver valuable information related to [Your Unique Value Proposition] that [Your Target Audience] will want to share with contacts."
  },
  {
    "id": 378,
    "cat": "social",
    "title": "Social Media Strategy: Write LinkedIn article topics for that dive",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Write LinkedIn article topics for  that dive deep into different aspec…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write LinkedIn article topics for [Your Business] that dive deep into different aspects of [Your Unique Value Proposition] that will establish credibility with [Your Target Audience]."
  },
  {
    "id": 379,
    "cat": "social",
    "title": "Social Media Strategy: Brainstorm Twitter chat ideas for to spark",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Brainstorm Twitter chat ideas for  to spark lively discussions with <p…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Brainstorm Twitter chat ideas for [Your Business] to spark lively discussions with [Your Target Audience] around [Your Unique Value Proposition] and [Your Key Challenges] they want to solve."
  },
  {
    "id": 380,
    "cat": "social",
    "title": "Social Media Strategy: Plan a Clubhouse marketing strategy for to",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Plan a Clubhouse marketing strategy for  to host rooms discussing <USP…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Plan a Clubhouse marketing strategy for [Your Business] to host rooms discussing [Your Unique Value Proposition] and how it relates to goals and interests of [Your Target Audience]."
  },
  {
    "id": 381,
    "cat": "social",
    "title": "Social Media Strategy: Develop a Tumblr content plan for to",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Develop a Tumblr content plan for  to create visual content showcasing…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a Tumblr content plan for [Your Business] to create visual content showcasing [Your Unique Value Proposition] in a way that resonates with [Your Target Audience] on the platform."
  },
  {
    "id": 382,
    "cat": "social",
    "title": "Social Media Strategy: Create a Medium content strategy for to",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Create a Medium content strategy for  to republish blog posts related…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a Medium content strategy for [Your Business] to republish blog posts related to [Your Unique Value Proposition] and reach new segments of [Your Target Audience]."
  },
  {
    "id": 383,
    "cat": "social",
    "title": "Social Media Strategy: Outline a Vimeo marketing strategy for to",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Outline a Vimeo marketing strategy for  to host videos that tell the s…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Outline a Vimeo marketing strategy for [Your Business] to host videos that tell the story of [Your Unique Value Proposition] and how it makes life better for [Your Target Audience]."
  },
  {
    "id": 384,
    "cat": "social",
    "title": "Social Media Strategy: Craft Flickr post ideas for to share",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Craft Flickr post ideas for  to share behind-the-scenes photos that gi…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft Flickr post ideas for [Your Business] to share behind-the-scenes photos that give [Your Target Audience] an inside look at [Your Unique Value Proposition] in action."
  },
  {
    "id": 385,
    "cat": "social",
    "title": "Social Media Strategy: Plan a Twitch streaming strategy for to",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Plan a Twitch streaming strategy for  to connect with  over s…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Plan a Twitch streaming strategy for [Your Business] to connect with [Your Target Audience] over shared passion related to [Your Unique Value Proposition] in an interactive way."
  },
  {
    "id": 386,
    "cat": "social",
    "title": "Social Media Strategy: Develop a SoundCloud marketing plan for to",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Develop a SoundCloud marketing plan for  to create audio content relat…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a SoundCloud marketing plan for [Your Business] to create audio content related to [Your Unique Value Proposition] that [Your Target Audience] can enjoy on the go."
  },
  {
    "id": 387,
    "cat": "social",
    "title": "Social Media Strategy: Create a Nextdoor content strategy for to",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Create a Nextdoor content strategy for  to engage local  arou…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a Nextdoor content strategy for [Your Business] to engage local [Your Target Audience] around how [Your Unique Value Proposition] benefits and supports the community."
  },
  {
    "id": 388,
    "cat": "social",
    "title": "Social Media Strategy: Write a series of Yelp posts for",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Write a series of Yelp posts for  encouraging happy customers to share…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write a series of Yelp posts for [Your Business] encouraging happy customers to share how [Your Unique Value Proposition] solved [Your Key Challenges] they faced."
  },
  {
    "id": 389,
    "cat": "social",
    "title": "Social Media Strategy: Brainstorm Foursquare post ideas for announcing events",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Brainstorm Foursquare post ideas for  announcing events and promotions…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Brainstorm Foursquare post ideas for [Your Business] announcing events and promotions related to [Your Unique Value Proposition] that will drive foot traffic from [Your Target Audience]."
  },
  {
    "id": 390,
    "cat": "social",
    "title": "Social Media Strategy: Plan a Goodreads marketing strategy for to",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Plan a Goodreads marketing strategy for  to connect with  ove…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Plan a Goodreads marketing strategy for [Your Business] to connect with [Your Target Audience] over shared interests and recommend books related to [Your Unique Value Proposition]."
  },
  {
    "id": 391,
    "cat": "social",
    "title": "Social Media Strategy: Develop a Meetup content plan for to",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Develop a Meetup content plan for  to organise or sponsor events that…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a Meetup content plan for [Your Business] to organise or sponsor events that bring [Your Target Audience] together around [Your Unique Value Proposition]."
  },
  {
    "id": 392,
    "cat": "social",
    "title": "Social Media Strategy: Create a Patreon marketing strategy for to",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Create a Patreon marketing strategy for  to give loyal  exclu…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a Patreon marketing strategy for [Your Business] to give loyal [Your Target Audience] exclusive content and perks related to [Your Unique Value Proposition]."
  },
  {
    "id": 393,
    "cat": "social",
    "title": "Social Media Strategy: Outline a Telegram content strategy for to",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Outline a Telegram content strategy for  to deliver timely updates and…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Outline a Telegram content strategy for [Your Business] to deliver timely updates and offers related to [Your Unique Value Proposition] to [Your Target Audience] on the private messaging app."
  },
  {
    "id": 394,
    "cat": "social",
    "title": "Social Media Strategy: Craft Anchor podcast episode ideas for sharing",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Craft Anchor podcast episode ideas for  sharing stories and advice aro…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft Anchor podcast episode ideas for [Your Business] sharing stories and advice around [Your Unique Value Proposition] that [Your Target Audience] will find valuable."
  },
  {
    "id": 395,
    "cat": "social",
    "title": "Social Media Strategy: Plan a Flipboard magazine strategy for curating",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Plan a Flipboard magazine strategy for  curating articles related to <…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Plan a Flipboard magazine strategy for [Your Business] curating articles related to [Your Unique Value Proposition] that [Your Target Audience] will want to read and flip through."
  },
  {
    "id": 396,
    "cat": "social",
    "title": "Social Media Strategy: Develop an IGTV series idea for taking",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Develop an IGTV series idea for  taking  behind the scenes of…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop an IGTV series idea for [Your Business] taking [Your Target Audience] behind the scenes of [Your Unique Value Proposition] in an authentic, unfiltered way."
  },
  {
    "id": 397,
    "cat": "social",
    "title": "Social Media Strategy: Create a Houzz marketing strategy for showcasing",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Create a Houzz marketing strategy for  showcasing how  can transf…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a Houzz marketing strategy for [Your Business] showcasing how [Your Unique Value Proposition] can transform spaces and lives of [Your Target Audience]."
  },
  {
    "id": 398,
    "cat": "social",
    "title": "Social Media Strategy: Write Tasty recipe posts for incorporating in",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Write Tasty recipe posts for  incorporating  in a fun, unexpected…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write Tasty recipe posts for [Your Business] incorporating [Your Unique Value Proposition] in a fun, unexpected way that will make [Your Target Audience] want to try it."
  },
  {
    "id": 399,
    "cat": "social",
    "title": "Social Media Strategy: Brainstorm Spotify playlist ideas for setting the",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Brainstorm Spotify playlist ideas for  setting the mood and tone for e…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Brainstorm Spotify playlist ideas for [Your Business] setting the mood and tone for enjoying [Your Unique Value Proposition] in a way [Your Target Audience] will appreciate."
  },
  {
    "id": 400,
    "cat": "social",
    "title": "Social Media Strategy: Plan a Giphy content strategy for to",
    "source": "Social Media Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on social media strategy for [Your Business]",
      "A": "Plan a Giphy content strategy for  to create fun, shareable GIFs relat…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Plan a Giphy content strategy for [Your Business] to create fun, shareable GIFs related to [Your Unique Value Proposition] that capture attention of [Your Target Audience]."
  },
  {
    "id": 401,
    "cat": "business",
    "title": "Brand Identity: Create a brand story for that highlights",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Create a brand story for  that highlights its  and resonates with…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a brand story for [Your Business] that highlights its [Your Unique Value Proposition] and resonates with [Your Target Audience]. Focus on how the brand overcomes [Your Key Challenges] to deliver unique value."
  },
  {
    "id": 402,
    "cat": "business",
    "title": "Brand Identity: Develop a brand voice and tone guide",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Develop a brand voice and tone guide for  that aligns with 's…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a brand voice and tone guide for [Your Business] that aligns with [Your Target Audience]'s preferences and effectively communicates [Your Unique Value Proposition]. Provide examples of how to address [Your Key Challenges] in brand messaging."
  },
  {
    "id": 403,
    "cat": "business",
    "title": "Brand Identity: Design a visual identity system for that",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Design a visual identity system for  that appeals to  and set…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a visual identity system for [Your Business] that appeals to [Your Target Audience] and sets it apart from competitors. Incorporate elements that highlight [Your Unique Value Proposition] and address [Your Key Challenges]."
  },
  {
    "id": 404,
    "cat": "business",
    "title": "Brand Identity: Craft a brand positioning statement for that",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Craft a brand positioning statement for  that clearly articulates its…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a brand positioning statement for [Your Business] that clearly articulates its [Your Unique Value Proposition] and how it solves [Your Key Challenges] for [Your Target Audience]."
  },
  {
    "id": 405,
    "cat": "business",
    "title": "Brand Identity: Identify the core values that define and",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Identify the core values that define  and guide its actions. Explain h…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Identify the core values that define [Your Business] and guide its actions. Explain how these values resonate with [Your Target Audience] and support [Your Unique Value Proposition] in overcoming [Your Key Challenges]."
  },
  {
    "id": 406,
    "cat": "business",
    "title": "Brand Identity: Develop a brand personality for that humanises",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Develop a brand personality for  that humanises the brand and connects…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a brand personality for [Your Business] that humanises the brand and connects emotionally with [Your Target Audience]. Highlight traits that reinforce [Your Unique Value Proposition] and address [Your Key Challenges]."
  },
  {
    "id": 407,
    "cat": "business",
    "title": "Brand Identity: Create a brand promise for that encapsulates",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Create a brand promise for  that encapsulates the unique value it deli…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a brand promise for [Your Business] that encapsulates the unique value it delivers to [Your Target Audience]. Focus on how this promise helps overcome [Your Key Challenges] and sets the brand apart."
  },
  {
    "id": 408,
    "cat": "business",
    "title": "Brand Identity: Design a customer experience strategy for that",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Design a customer experience strategy for  that delights  at…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a customer experience strategy for [Your Business] that delights [Your Target Audience] at every touchpoint. Emphasise how the experience reinforces [Your Unique Value Proposition] and addresses [Your Key Challenges]."
  },
  {
    "id": 409,
    "cat": "business",
    "title": "Brand Identity: Craft a brand manifesto for that inspires",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Craft a brand manifesto for  that inspires  and rallies them…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a brand manifesto for [Your Business] that inspires [Your Target Audience] and rallies them around the brand's mission. Highlight how the mission is fueled by [Your Unique Value Proposition] and helps overcome [Your Key Challenges]."
  },
  {
    "id": 410,
    "cat": "business",
    "title": "Brand Identity: Develop a brand architecture framework for that",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Develop a brand architecture framework for  that clarifies its offerin…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a brand architecture framework for [Your Business] that clarifies its offerings and makes it easy for [Your Target Audience] to navigate. Ensure the architecture supports [Your Unique Value Proposition] and addresses [Your Key Challenges]."
  },
  {
    "id": 411,
    "cat": "business",
    "title": "Brand Identity: Identify the archetype that best represents and",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Identify the archetype that best represents  and resonates with <perso…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Identify the archetype that best represents [Your Business] and resonates with [Your Target Audience]. Explain how this archetype reinforces [Your Unique Value Proposition] and helps address [Your Key Challenges]."
  },
  {
    "id": 412,
    "cat": "business",
    "title": "Brand Identity: Create a brand voice questionnaire for to",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Create a brand voice questionnaire for  to ensure consistent communica…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a brand voice questionnaire for [Your Business] to ensure consistent communication that appeals to [Your Target Audience]. Include questions that highlight [Your Unique Value Proposition] and address [Your Key Challenges]."
  },
  {
    "id": 413,
    "cat": "business",
    "title": "Brand Identity: Develop a brand messaging matrix for that",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Develop a brand messaging matrix for  that maps out key messages for <…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a brand messaging matrix for [Your Business] that maps out key messages for [Your Target Audience] across different touchpoints. Ensure messages reinforce [Your Unique Value Proposition] and address [Your Key Challenges]."
  },
  {
    "id": 414,
    "cat": "business",
    "title": "Brand Identity: Design a brand identity mood board for",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Design a brand identity mood board for  that captures the visual essen…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a brand identity mood board for [Your Business] that captures the visual essence of the brand and appeals to [Your Target Audience]. Include elements that highlight [Your Unique Value Proposition] and address [Your Key Challenges]."
  },
  {
    "id": 415,
    "cat": "business",
    "title": "Brand Identity: Craft a brand story arc for that",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Craft a brand story arc for  that takes  on an emotional jour…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a brand story arc for [Your Business] that takes [Your Target Audience] on an emotional journey. Highlight how the story showcases [Your Unique Value Proposition] and resolves [Your Key Challenges]."
  },
  {
    "id": 416,
    "cat": "business",
    "title": "Brand Identity: Create a brand personality quiz for to",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Create a brand personality quiz for  to engage  and gather in…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a brand personality quiz for [Your Business] to engage [Your Target Audience] and gather insights. Include questions that highlight [Your Unique Value Proposition] and address [Your Key Challenges]."
  },
  {
    "id": 417,
    "cat": "business",
    "title": "Brand Identity: Develop a set of brand voice principles",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Develop a set of brand voice principles for  that guide all communicat…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a set of brand voice principles for [Your Business] that guide all communication with [Your Target Audience]. Ensure the principles reinforce [Your Unique Value Proposition] and address [Your Key Challenges]."
  },
  {
    "id": 418,
    "cat": "business",
    "title": "Brand Identity: Design a brand identity style guide for",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Design a brand identity style guide for  that ensures consistency acro…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a brand identity style guide for [Your Business] that ensures consistency across all touchpoints. Include guidelines that highlight [Your Unique Value Proposition] and address [Your Key Challenges]."
  },
  {
    "id": 419,
    "cat": "business",
    "title": "Brand Identity: Craft a brand positioning map for that",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Craft a brand positioning map for  that visualises its unique place in…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a brand positioning map for [Your Business] that visualises its unique place in the market relative to competitors. Highlight how the positioning leverages [Your Unique Value Proposition] to address [Your Key Challenges]."
  },
  {
    "id": 420,
    "cat": "business",
    "title": "Brand Identity: Create a brand essence wheel for that",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Create a brand essence wheel for  that captures the core facets of the…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a brand essence wheel for [Your Business] that captures the core facets of the brand and how they resonate with [Your Target Audience]. Ensure the essence reinforces [Your Unique Value Proposition] and addresses [Your Key Challenges]."
  },
  {
    "id": 421,
    "cat": "business",
    "title": "Brand Identity: Develop a set of brand communication guidelines",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Develop a set of brand communication guidelines for  that ensure all m…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a set of brand communication guidelines for [Your Business] that ensure all messaging is on-brand and appeals to [Your Target Audience]. Include guidelines that highlight [Your Unique Value Proposition] and address [Your Key Challenges]."
  },
  {
    "id": 422,
    "cat": "business",
    "title": "Brand Identity: Design a brand identity system for that",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Design a brand identity system for  that is flexible enough to adapt t…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a brand identity system for [Your Business] that is flexible enough to adapt to different contexts while still being recognizable. Ensure the system supports [Your Unique Value Proposition] and addresses [Your Key Challenges]."
  },
  {
    "id": 423,
    "cat": "business",
    "title": "Brand Identity: Craft a brand voice and tone spectrum",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Craft a brand voice and tone spectrum for  that illustrates how the br…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a brand voice and tone spectrum for [Your Business] that illustrates how the brand should sound in different situations when communicating with [Your Target Audience]. Highlight how the voice reinforces [Your Unique Value Proposition] and addresses [Your Key Challenges]."
  },
  {
    "id": 424,
    "cat": "business",
    "title": "Brand Identity: Create a brand archetype quiz for to",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Create a brand archetype quiz for  to determine which archetype best r…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a brand archetype quiz for [Your Business] to determine which archetype best represents the brand and resonates with [Your Target Audience]. Include questions that highlight [Your Unique Value Proposition] and address [Your Key Challenges]."
  },
  {
    "id": 425,
    "cat": "business",
    "title": "Brand Identity: Develop a brand identity audit checklist for",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Develop a brand identity audit checklist for  to assess the strength a…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a brand identity audit checklist for [Your Business] to assess the strength and consistency of its current identity. Include criteria that evaluate how well the identity supports [Your Unique Value Proposition] and addresses [Your Key Challenges]."
  },
  {
    "id": 426,
    "cat": "business",
    "title": "Brand Identity: Design a brand identity inspiration board for",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Design a brand identity inspiration board for  that collects examples…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a brand identity inspiration board for [Your Business] that collects examples of brands that effectively appeal to [Your Target Audience]. Analyse how these brands highlight their USP and address challenges similar to [Your Business]."
  },
  {
    "id": 427,
    "cat": "business",
    "title": "Brand Identity: Craft a brand manifesto mad lib for",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Craft a brand manifesto mad lib for  that allows stakeholders to fill…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a brand manifesto mad lib for [Your Business] that allows stakeholders to fill in the blanks and create a rallying cry for the brand. Ensure the mad lib template includes prompts that highlight [Your Unique Value Proposition] and address [Your Key Challenges]."
  },
  {
    "id": 428,
    "cat": "business",
    "title": "Brand Identity: Create a brand personality spectrum for that",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Create a brand personality spectrum for  that maps out the different d…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a brand personality spectrum for [Your Business] that maps out the different dimensions of the brand's personality and how they should be dialled up or down when communicating with [Your Target Audience]. Ensure the personality supports [Your Unique Value Proposition] and addresses [Your Key Challenges]."
  },
  {
    "id": 429,
    "cat": "business",
    "title": "Brand Identity: Develop a brand voice and tone checklist",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Develop a brand voice and tone checklist for  to ensure all communicat…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a brand voice and tone checklist for [Your Business] to ensure all communication is on-brand and appeals to [Your Target Audience]. Include criteria that evaluate how well the communication highlights [Your Unique Value Proposition] and addresses [Your Key Challenges]."
  },
  {
    "id": 430,
    "cat": "business",
    "title": "Brand Identity: Design a brand identity mood board quiz",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Design a brand identity mood board quiz for  that helps stakeholders a…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a brand identity mood board quiz for [Your Business] that helps stakeholders align on the visual direction of the brand. Include options that highlight [Your Unique Value Proposition] and address [Your Key Challenges]."
  },
  {
    "id": 431,
    "cat": "business",
    "title": "Brand Identity: Craft a brand story template for that",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Craft a brand story template for  that provides a structure for tellin…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a brand story template for [Your Business] that provides a structure for telling compelling stories that resonate with [Your Target Audience]. Ensure the template includes prompts that highlight [Your Unique Value Proposition] and address [Your Key Challenges]."
  },
  {
    "id": 432,
    "cat": "business",
    "title": "Brand Identity: Create a brand voice and tone decision",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Create a brand voice and tone decision tree for  that helps content cr…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a brand voice and tone decision tree for [Your Business] that helps content creators determine the appropriate voice and tone for different situations when communicating with [Your Target Audience]. Ensure the decision tree takes into account [Your Unique Value Proposition] and [Your Key Challenges]."
  },
  {
    "id": 433,
    "cat": "business",
    "title": "Brand Identity: Develop a brand identity colour palette for",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Develop a brand identity colour palette for  that effectively communic…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a brand identity colour palette for [Your Business] that effectively communicates the brand's personality and appeals to [Your Target Audience]. Ensure the colour palette supports [Your Unique Value Proposition] and addresses [Your Key Challenges]."
  },
  {
    "id": 434,
    "cat": "business",
    "title": "Brand Identity: Design a brand identity typography system for",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Design a brand identity typography system for  that effectively commun…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a brand identity typography system for [Your Business] that effectively communicates the brand's personality and appeals to [Your Target Audience]. Ensure the typography system supports [Your Unique Value Proposition] and addresses [Your Key Challenges]."
  },
  {
    "id": 435,
    "cat": "business",
    "title": "Brand Identity: Craft a brand messaging framework for that",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Craft a brand messaging framework for  that outlines the key messages…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a brand messaging framework for [Your Business] that outlines the key messages to communicate to [Your Target Audience] across different touchpoints. Ensure the messages highlight [Your Unique Value Proposition] and address [Your Key Challenges]."
  },
  {
    "id": 436,
    "cat": "business",
    "title": "Brand Identity: Create a brand identity icon set for",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Create a brand identity icon set for  that effectively communicates th…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a brand identity icon set for [Your Business] that effectively communicates the brand's personality and appeals to [Your Target Audience]. Ensure the icon set supports [Your Unique Value Proposition] and addresses [Your Key Challenges]."
  },
  {
    "id": 437,
    "cat": "business",
    "title": "Brand Identity: Develop a brand voice and tone word",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Develop a brand voice and tone word bank for  that provides a go-to re…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a brand voice and tone word bank for [Your Business] that provides a go-to resource for on-brand language to use when communicating with [Your Target Audience]. Ensure the word bank includes language that highlights [Your Unique Value Proposition] and addresses [Your Key Challenges]."
  },
  {
    "id": 438,
    "cat": "business",
    "title": "Brand Identity: Design a brand identity photography style guide",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Design a brand identity photography style guide for  that outlines the…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a brand identity photography style guide for [Your Business] that outlines the types of images that effectively communicate the brand's personality and appeal to [Your Target Audience]. Ensure the photography style supports [Your Unique Value Proposition] and addresses [Your Key Challenges]."
  },
  {
    "id": 439,
    "cat": "business",
    "title": "Brand Identity: Craft a brand story arc template for",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Craft a brand story arc template for  that provides a structure for cr…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a brand story arc template for [Your Business] that provides a structure for creating compelling brand stories that take [Your Target Audience] on an emotional journey. Ensure the template includes prompts that highlight [Your Unique Value Proposition] and address [Your Key Challenges]."
  },
  {
    "id": 440,
    "cat": "business",
    "title": "Brand Identity: Create a brand identity illustration style guide",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Create a brand identity illustration style guide for  that outlines th…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a brand identity illustration style guide for [Your Business] that outlines the types of illustrations that effectively communicate the brand's personality and appeal to [Your Target Audience]. Ensure the illustration style supports [Your Unique Value Proposition] and addresses [Your Key Challenges]."
  },
  {
    "id": 441,
    "cat": "business",
    "title": "Brand Identity: Develop a brand messaging matrix template for",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Develop a brand messaging matrix template for  that helps map out key…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a brand messaging matrix template for [Your Business] that helps map out key messages for [Your Target Audience] across different touchpoints. Ensure the template includes prompts that highlight [Your Unique Value Proposition] and address [Your Key Challenges]."
  },
  {
    "id": 442,
    "cat": "business",
    "title": "Brand Identity: Design a brand identity animation style guide",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Design a brand identity animation style guide for  that outlines the t…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a brand identity animation style guide for [Your Business] that outlines the types of animations that effectively communicate the brand's personality and appeal to [Your Target Audience]. Ensure the animation style supports [Your Unique Value Proposition] and addresses [Your Key Challenges]."
  },
  {
    "id": 443,
    "cat": "business",
    "title": "Brand Identity: Craft a brand voice and tone quiz",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Craft a brand voice and tone quiz for  that helps content creators ass…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a brand voice and tone quiz for [Your Business] that helps content creators assess whether their communication is on-brand and appealing to [Your Target Audience]. Include questions that evaluate how well the communication highlights [Your Unique Value Proposition] and addresses [Your Key Challenges]."
  },
  {
    "id": 444,
    "cat": "business",
    "title": "Brand Identity: Create a brand identity sound design style",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Create a brand identity sound design style guide for  that outlines th…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a brand identity sound design style guide for [Your Business] that outlines the types of sounds and music that effectively communicate the brand's personality and appeal to [Your Target Audience]. Ensure the sound design style supports [Your Unique Value Proposition] and addresses [Your Key Challenges]."
  },
  {
    "id": 445,
    "cat": "business",
    "title": "Brand Identity: Develop a brand messaging hierarchy for that",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Develop a brand messaging hierarchy for  that prioritises the key mess…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a brand messaging hierarchy for [Your Business] that prioritises the key messages to communicate to [Your Target Audience] across different touchpoints. Ensure the hierarchy takes into account [Your Unique Value Proposition] and [Your Key Challenges]."
  },
  {
    "id": 446,
    "cat": "business",
    "title": "Brand Identity: Design a brand identity packaging style guide",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Design a brand identity packaging style guide for  that outlines the t…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a brand identity packaging style guide for [Your Business] that outlines the types of packaging that effectively communicate the brand's personality and appeal to [Your Target Audience]. Ensure the packaging style supports [Your Unique Value Proposition] and addresses [Your Key Challenges]."
  },
  {
    "id": 447,
    "cat": "business",
    "title": "Brand Identity: Craft a brand story template for that",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Craft a brand story template for  that provides a structure for creati…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a brand story template for [Your Business] that provides a structure for creating compelling brand stories that showcase how the brand delivers on its promise to [Your Target Audience]. Ensure the template includes prompts that highlight [Your Unique Value Proposition] and address [Your Key Challenges]."
  },
  {
    "id": 448,
    "cat": "business",
    "title": "Brand Identity: Create a brand identity environmental design style",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Create a brand identity environmental design style guide for  that out…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a brand identity environmental design style guide for [Your Business] that outlines how the brand should be expressed in physical spaces to appeal to [Your Target Audience]. Ensure the environmental design style supports [Your Unique Value Proposition] and addresses [Your Key Challenges]."
  },
  {
    "id": 449,
    "cat": "business",
    "title": "Brand Identity: Develop a brand messaging matrix for that",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Develop a brand messaging matrix for  that maps out the key messages t…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a brand messaging matrix for [Your Business] that maps out the key messages to communicate to different segments of [Your Target Audience] based on their unique needs and challenges. Ensure the messages highlight relevant aspects of [Your Unique Value Proposition] that address each segment's specific [Your Key Challenges]."
  },
  {
    "id": 450,
    "cat": "business",
    "title": "Brand Identity: Design a brand identity user experience style",
    "source": "Brand Identity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand identity for [Your Business]",
      "A": "Design a brand identity user experience style guide for  that outlines…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a brand identity user experience style guide for [Your Business] that outlines how the brand should be expressed across digital touchpoints to appeal to [Your Target Audience]. Ensure the user experience style supports [Your Unique Value Proposition] and addresses [Your Key Challenges] that [Your Target Audience] faces when interacting with the brand online."
  },
  {
    "id": 451,
    "cat": "business",
    "title": "Brand Analysis: Analyse how 's brand positioning compares to",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Analyse how 's brand positioning compares to its top 3 competitors in…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse how [Your Business]'s brand positioning compares to its top 3 competitors in terms of target audience, value proposition, and brand personality. What are the key differences and similarities? How can [Your Business] better differentiate itself based on its [Your Unique Value Proposition]?"
  },
  {
    "id": 452,
    "cat": "business",
    "title": "Brand Analysis: Evaluate 's brand voice and messaging across",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Evaluate 's brand voice and messaging across all touchpoints (website,…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate [Your Business]'s brand voice and messaging across all touchpoints (website, social media, advertising, etc). Is it consistent and aligned with the [Your Target Audience] of its target customer? Identify any gaps or inconsistencies and provide recommendations."
  },
  {
    "id": 453,
    "cat": "business",
    "title": "Brand Analysis: Conduct a SWOT analysis of 's brand",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Conduct a SWOT analysis of 's brand, taking into account its  and…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Conduct a SWOT analysis of [Your Business]'s brand, taking into account its [Your Unique Value Proposition] and [Your Key Challenges]. What are the main strengths, weaknesses, opportunities and threats? Use this to inform the brand strategy."
  },
  {
    "id": 454,
    "cat": "business",
    "title": "Brand Analysis: Assess customer perceptions and associations with 's",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Assess customer perceptions and associations with 's brand through sur…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Assess customer perceptions and associations with [Your Business]'s brand through surveys, interviews and social listening. How do these align or misalign with the intended [Your Target Audience] and positioning? Recommend ways to bridge any gaps."
  },
  {
    "id": 455,
    "cat": "business",
    "title": "Brand Analysis: Analyse 's brand architecture and portfolio. Is",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Analyse 's brand architecture and portfolio. Is it clear, cohesive and…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse [Your Business]'s brand architecture and portfolio. Is it clear, cohesive and intuitive for [Your Target Audience] to navigate? Does it effectively communicate the [Your Unique Value Proposition]? Suggest any changes to improve clarity and impact."
  },
  {
    "id": 456,
    "cat": "business",
    "title": "Brand Analysis: Benchmark 's brand awareness, consideration, and loyalty",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Benchmark 's brand awareness, consideration, and loyalty metrics again…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Benchmark [Your Business]'s brand awareness, consideration, and loyalty metrics against industry averages and top competitors. Identify the main drivers and barriers, and recommend tactics to improve these key brand health metrics for [Your Target Audience]."
  },
  {
    "id": 457,
    "cat": "business",
    "title": "Brand Analysis: Evaluate how well 's brand purpose, values",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Evaluate how well 's brand purpose, values and story resonate with <pe…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate how well [Your Business]'s brand purpose, values and story resonate with [Your Target Audience]. Is it authentic, differentiated and compelling? How can it be enhanced to better connect with audiences emotionally?"
  },
  {
    "id": 458,
    "cat": "business",
    "title": "Brand Analysis: Analyse the visual identity and design elements",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Analyse the visual identity and design elements of 's brand (logo, col…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse the visual identity and design elements of [Your Business]'s brand (logo, colour palette, imagery style, etc). Does it effectively express the brand [Your Target Audience], [Your Unique Value Proposition] and values? Is it distinctive and consistently applied?"
  },
  {
    "id": 459,
    "cat": "business",
    "title": "Brand Analysis: Assess the customer experience and journey for",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Assess the customer experience and journey for 's  across all…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Assess the customer experience and journey for [Your Business]'s [Your Target Audience] across all touchpoints. How well does it deliver on the brand promise and [Your Unique Value Proposition]? Identify pain points, moments of truth, and opportunities to exceed expectations."
  },
  {
    "id": 460,
    "cat": "business",
    "title": "Brand Analysis: Conduct a brand equity valuation for ",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Conduct a brand equity valuation for , considering financial metrics a…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Conduct a brand equity valuation for [Your Business], considering financial metrics as well as customer-based brand equity factors like awareness, associations, perceived quality and loyalty. Benchmark against competitors and identify key drivers of brand value for [Your Target Audience]."
  },
  {
    "id": 461,
    "cat": "business",
    "title": "Brand Analysis: Analyse 's brand partnerships, sponsorships and influencer",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Analyse 's brand partnerships, sponsorships and influencer relationshi…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse [Your Business]'s brand partnerships, sponsorships and influencer relationships. Are they well-aligned with the brand [Your Target Audience], values and [Your Unique Value Proposition]? Are they effectively reaching and engaging [Your Target Audience]? Recommend ways to optimise."
  },
  {
    "id": 462,
    "cat": "business",
    "title": "Brand Analysis: Evaluate 's brand content strategy and execution",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Evaluate 's brand content strategy and execution across owned, earned…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate [Your Business]'s brand content strategy and execution across owned, earned and paid channels. Is it valuable, relevant and distinctive for [Your Target Audience]? How well does it support the [Your Unique Value Proposition] and business objectives? Suggest optimization opportunities."
  },
  {
    "id": 463,
    "cat": "business",
    "title": "Brand Analysis: Assess 's brand crisis preparedness and response",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Assess 's brand crisis preparedness and response protocols. Are potent…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Assess [Your Business]'s brand crisis preparedness and response protocols. Are potential risks and [Your Key Challenges] identified and planned for? Is the crisis communication strategy aligned with the brand [Your Target Audience] and values? Recommend any improvements needed."
  },
  {
    "id": 464,
    "cat": "business",
    "title": "Brand Analysis: Analyse 's employer brand and employee experience",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Analyse 's employer brand and employee experience. How well does it al…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse [Your Business]'s employer brand and employee experience. How well does it align with and reinforce the external brand [Your Target Audience]? Does it help attract, engage and retain talent to deliver the [Your Unique Value Proposition]? Identify any gaps and opportunities."
  },
  {
    "id": 465,
    "cat": "business",
    "title": "Brand Analysis: Evaluate 's brand innovation pipeline and process",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Evaluate 's brand innovation pipeline and process. Is it customer-cent…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate [Your Business]'s brand innovation pipeline and process. Is it customer-centric and guided by insights about [Your Target Audience] needs and [Your Key Challenges]? Does it effectively leverage the brand [Your Unique Value Proposition] and assets? Recommend ways to strengthen innovation."
  },
  {
    "id": 466,
    "cat": "business",
    "title": "Brand Analysis: Assess 's brand performance across key markets",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Assess 's brand performance across key markets, segments and channels.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Assess [Your Business]'s brand performance across key markets, segments and channels. Where is the brand strongest and weakest for [Your Target Audience]? What factors drive or inhibit success? Use this to optimise targeting, positioning and execution by segment."
  },
  {
    "id": 467,
    "cat": "business",
    "title": "Brand Analysis: Analyse 's brand messaging hierarchy and architecture",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Analyse 's brand messaging hierarchy and architecture. Is it clear, co…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse [Your Business]'s brand messaging hierarchy and architecture. Is it clear, compelling and consistent across touchpoints? Does it effectively ladder up to the [Your Unique Value Proposition] and brand promise for [Your Target Audience]? Recommend ways to streamline and strengthen."
  },
  {
    "id": 468,
    "cat": "business",
    "title": "Brand Analysis: Evaluate 's brand voice and personality attributes",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Evaluate 's brand voice and personality attributes. Are they distincti…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate [Your Business]'s brand voice and personality attributes. Are they distinctive, authentic and resonant for [Your Target Audience]? How consistently are they executed across verbal and visual identity elements? Identify opportunities to refine and differentiate."
  },
  {
    "id": 469,
    "cat": "business",
    "title": "Brand Analysis: Assess 's brand governance model and processes",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Assess 's brand governance model and processes. Are roles, responsibil…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Assess [Your Business]'s brand governance model and processes. Are roles, responsibilities and guidelines for managing the brand clearly defined and followed? Does it allow for flexibility while ensuring consistency across [Your Target Audience] touchpoints? Recommend any changes needed."
  },
  {
    "id": 470,
    "cat": "business",
    "title": "Brand Analysis: Analyse 's brand metrics, dashboards and KPIs",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Analyse 's brand metrics, dashboards and KPIs. Do they effectively mea…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse [Your Business]'s brand metrics, dashboards and KPIs. Do they effectively measure brand health, performance and impact on business outcomes? Are insights actionable and regularly reviewed with stakeholders? Suggest any new metrics to track for [Your Target Audience] and [Your Unique Value Proposition]."
  },
  {
    "id": 471,
    "cat": "business",
    "title": "Brand Analysis: Evaluate 's brand portfolio strategy. Does it",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Evaluate 's brand portfolio strategy. Does it optimise coverage and sy…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate [Your Business]'s brand portfolio strategy. Does it optimise coverage and synergies while minimising overlaps and cannibalization for [Your Target Audience]? Is each brand positioned distinctively based on [Your Unique Value Proposition]? Recommend ways to rationalise and clarify the portfolio."
  },
  {
    "id": 472,
    "cat": "business",
    "title": "Brand Analysis: Assess 's brand architecture and naming conventions",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Assess 's brand architecture and naming conventions. Is it intuitive,…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Assess [Your Business]'s brand architecture and naming conventions. Is it intuitive, memorable and extensible for [Your Target Audience]? Does it reinforce the [Your Unique Value Proposition] and make the brand offering more navigable? Suggest any simplification or optimization opportunities."
  },
  {
    "id": 473,
    "cat": "business",
    "title": "Brand Analysis: Analyse 's brand messaging matrix by audience",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Analyse 's brand messaging matrix by audience, objective and touchpoin…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse [Your Business]'s brand messaging matrix by audience, objective and touchpoint. Is it targeted, insightful and resonant for each [Your Target Audience]? Does it consistently reinforce the [Your Unique Value Proposition] and desired action? Recommend ways to sharpen and differentiate messaging."
  },
  {
    "id": 474,
    "cat": "business",
    "title": "Brand Analysis: Evaluate 's brand activation and experiential marketing",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Evaluate 's brand activation and experiential marketing initiatives. A…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate [Your Business]'s brand activation and experiential marketing initiatives. Are they authentic, memorable and share worthy for [Your Target Audience]? How well do they immerse audiences in the brand world and [Your Unique Value Proposition]? Identify opportunities to innovate and amplify impact."
  },
  {
    "id": 475,
    "cat": "business",
    "title": "Brand Analysis: Assess 's brand co-creation and personalization strategies",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Assess 's brand co-creation and personalization strategies. Do they ef…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Assess [Your Business]'s brand co-creation and personalization strategies. Do they effectively engage [Your Target Audience] to collaborate on solutions to their [Your Key Challenges]? How well do they leverage data and technology to tailor experiences? Recommend ways to scale and improve co-creation."
  },
  {
    "id": 476,
    "cat": "business",
    "title": "Brand Analysis: Analyse 's brand community building efforts. Do",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Analyse 's brand community building efforts. Do they provide real valu…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse [Your Business]'s brand community building efforts. Do they provide real value and connection for [Your Target Audience] members? How well do they foster advocacy and co-creation around the [Your Unique Value Proposition]? Identify opportunities to strengthen the community experience."
  },
  {
    "id": 477,
    "cat": "business",
    "title": "Brand Analysis: Evaluate 's brand storytelling across touchpoints. Is",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Evaluate 's brand storytelling across touchpoints. Is it authentic, em…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate [Your Business]'s brand storytelling across touchpoints. Is it authentic, emotional and memorable for [Your Target Audience]? Does it bring the [Your Unique Value Proposition] and purpose to life in a distinctive way? Recommend ways to enhance the impact of brand stories."
  },
  {
    "id": 478,
    "cat": "business",
    "title": "Brand Analysis: Assess 's brand innovation process and pipeline",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Assess 's brand innovation process and pipeline. Is it guided by deep…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Assess [Your Business]'s brand innovation process and pipeline. Is it guided by deep [Your Target Audience] insights and focused on solving their [Your Key Challenges] in new ways? Does it stretch the brand while staying true to its [Your Unique Value Proposition]? Suggest ways to improve innovation outcomes."
  },
  {
    "id": 479,
    "cat": "business",
    "title": "Brand Analysis: Analyse 's brand social media strategy and",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Analyse 's brand social media strategy and execution. Is it tailored t…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse [Your Business]'s brand social media strategy and execution. Is it tailored to each channel and [Your Target Audience]? Does it balance brand-building and activation effectively? How well does it support the [Your Unique Value Proposition]? Recommend ways to optimise social media performance."
  },
  {
    "id": 480,
    "cat": "business",
    "title": "Brand Analysis: Evaluate 's brand content marketing strategy and",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Evaluate 's brand content marketing strategy and execution. Is it valu…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate [Your Business]'s brand content marketing strategy and execution. Is it valuable, relevant and distinctive for [Your Target Audience]? How well does it support the customer journey and reinforce the [Your Unique Value Proposition]? Identify opportunities to improve content effectiveness."
  },
  {
    "id": 481,
    "cat": "business",
    "title": "Brand Analysis: Assess 's brand influencer partnerships. Are they",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Assess 's brand influencer partnerships. Are they authentic and well-a…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Assess [Your Business]'s brand influencer partnerships. Are they authentic and well-aligned with the brand [Your Target Audience] and [Your Unique Value Proposition]? Do they effectively reach and engage [Your Target Audience] to drive action? Recommend ways to maximise influencer impact and ROI."
  },
  {
    "id": 482,
    "cat": "business",
    "title": "Brand Analysis: Analyse 's brand PR and earned media",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Analyse 's brand PR and earned media strategy. Does it effectively sha…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse [Your Business]'s brand PR and earned media strategy. Does it effectively shape brand perceptions and drive preference for [Your Target Audience]? Is it aligned with the [Your Unique Value Proposition] and key messages? Identify opportunities to strengthen the share of voice and sentiment."
  },
  {
    "id": 483,
    "cat": "business",
    "title": "Brand Analysis: Evaluate 's brand crisis management approach. Does",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Evaluate 's brand crisis management approach. Does it proactively iden…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate [Your Business]'s brand crisis management approach. Does it proactively identify and address potential [Your Key Challenges] and risks? Is the response strategy authentic to the brand [Your Target Audience] and values? Recommend ways to improve crisis preparedness and resilience."
  },
  {
    "id": 484,
    "cat": "business",
    "title": "Brand Analysis: Assess 's brand loyalty and advocacy drivers",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Assess 's brand loyalty and advocacy drivers for . What facto…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Assess [Your Business]'s brand loyalty and advocacy drivers for [Your Target Audience]. What factors most influence retention and recommendation? How well does the brand experience deliver on the [Your Unique Value Proposition]? Identify opportunities to increase loyalty and advocacy."
  },
  {
    "id": 485,
    "cat": "business",
    "title": "Brand Analysis: Analyse 's brand-led employee engagement and culture",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Analyse 's brand-led employee engagement and culture. Does it authenti…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse [Your Business]'s brand-led employee engagement and culture. Does it authentically reflect the external brand [Your Target Audience] and [Your Unique Value Proposition]? Does it inspire employees to be brand ambassadors? Recommend ways to strengthen alignment between the internal and external brand."
  },
  {
    "id": 486,
    "cat": "business",
    "title": "Brand Analysis: Evaluate 's brand partnerships and alliances. Do",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Evaluate 's brand partnerships and alliances. Do they enhance the <USP…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate [Your Business]'s brand partnerships and alliances. Do they enhance the [Your Unique Value Proposition] and provide value for [Your Target Audience]? Are they well-executed and compliant with brand guidelines? Identify opportunities to leverage partnerships for mutual growth."
  },
  {
    "id": 487,
    "cat": "business",
    "title": "Brand Analysis: Assess 's brand data and analytics capabilities",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Assess 's brand data and analytics capabilities. How well do they trac…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Assess [Your Business]'s brand data and analytics capabilities. How well do they track and optimise brand performance across touchpoints? Do they provide actionable insights to enhance [Your Target Audience] experiences and drive the [Your Unique Value Proposition]? Recommend ways to advance brand analytics maturity."
  },
  {
    "id": 488,
    "cat": "business",
    "title": "Brand Analysis: Analyse 's brand valuation and financial contribution",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Analyse 's brand valuation and financial contribution. What is the cur…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse [Your Business]'s brand valuation and financial contribution. What is the current and potential value of the brand as a business asset? How does it compare to competitors? Identify the key levers to grow brand value for [Your Business]."
  },
  {
    "id": 489,
    "cat": "business",
    "title": "Brand Analysis: Evaluate 's brand portfolio management approach. Does",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Evaluate 's brand portfolio management approach. Does it optimise bran…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate [Your Business]'s brand portfolio management approach. Does it optimise brand architecture and synergies? Is each brand positioned distinctively based on [Your Target Audience] needs and the [Your Unique Value Proposition]? Recommend ways to strengthen the portfolio strategy."
  },
  {
    "id": 490,
    "cat": "business",
    "title": "Brand Analysis: Assess 's brand stretch and extension opportunities",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Assess 's brand stretch and extension opportunities. Which adjacent ca…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Assess [Your Business]'s brand stretch and extension opportunities. Which adjacent categories and markets offer the best growth potential based on [Your Target Audience] needs and the [Your Unique Value Proposition]? Evaluate the risks and rewards of different brand stretch scenarios."
  },
  {
    "id": 491,
    "cat": "business",
    "title": "Brand Analysis: Analyse 's brand global vs. local strategy",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Analyse 's brand global vs. local strategy. Is there the right balance…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse [Your Business]'s brand global vs. local strategy. Is there the right balance of consistency and flexibility across markets? How well does the global positioning resonate with local [Your Target Audience] needs? Recommend ways to optimise the global-local brand approach."
  },
  {
    "id": 492,
    "cat": "business",
    "title": "Brand Analysis: Evaluate 's brand social responsibility and purpose",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Evaluate 's brand social responsibility and purpose initiatives. Are t…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate [Your Business]'s brand social responsibility and purpose initiatives. Are they authentic and impactful? Do they enhance brand trust and affinity for [Your Target Audience]? Identify ways to better integrate purpose into the brand [Your Unique Value Proposition] and experience."
  },
  {
    "id": 493,
    "cat": "business",
    "title": "Brand Analysis: Assess 's brand innovation culture and capabilities",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Assess 's brand innovation culture and capabilities. Is there a shared…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Assess [Your Business]'s brand innovation culture and capabilities. Is there a shared mindset of customer-centricity and experimentation? Are processes and resources aligned to support brand-building innovation? Recommend ways to embed innovation into the brand DNA."
  },
  {
    "id": 494,
    "cat": "business",
    "title": "Brand Analysis: Analyse 's brand trend-spotting and foresight practices",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Analyse 's brand trend-spotting and foresight practices. How well do t…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse [Your Business]'s brand trend-spotting and foresight practices. How well do they anticipate and interpret shifts in [Your Target Audience] needs, market dynamics, and cultural currents? Do insights shape brand strategy and [Your Unique Value Proposition]? Identify opportunities to sharpen brand foresight."
  },
  {
    "id": 495,
    "cat": "business",
    "title": "Brand Analysis: Evaluate 's brand creative process and output",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Evaluate 's brand creative process and output. Is it distinctive, emot…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate [Your Business]'s brand creative process and output. Is it distinctive, emotive, and effective in communicating the [Your Unique Value Proposition] to [Your Target Audience]? Does it balance freshness and consistency? Assess creative quality and recommend improvements."
  },
  {
    "id": 496,
    "cat": "business",
    "title": "Brand Analysis: Assess 's brand media planning and buying",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Assess 's brand media planning and buying approach. Is it data-driven…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Assess [Your Business]'s brand media planning and buying approach. Is it data-driven and optimised to reach [Your Target Audience] efficiently? Does it balance brand-building and performance effectively? Identify opportunities to enhance media impact and ROI."
  },
  {
    "id": 497,
    "cat": "business",
    "title": "Brand Analysis: Analyse 's brand e-commerce strategy and execution",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Analyse 's brand e-commerce strategy and execution. Is the online shop…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse [Your Business]'s brand e-commerce strategy and execution. Is the online shopping experience intuitive, engaging, and consistent with the [Your Unique Value Proposition] and [Your Target Audience] expectations? Evaluate the end-to-end customer journey and recommend enhancements."
  },
  {
    "id": 498,
    "cat": "business",
    "title": "Brand Analysis: Evaluate 's brand sales enablement materials and",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Evaluate 's brand sales enablement materials and initiatives. Do they…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate [Your Business]'s brand sales enablement materials and initiatives. Do they equip sales teams to be compelling brand storytellers? How well do they articulate the [Your Unique Value Proposition] and address [Your Target Audience] [Your Key Challenges]? Identify opportunities to improve sales enablement effectiveness."
  },
  {
    "id": 499,
    "cat": "business",
    "title": "Brand Analysis: Assess 's brand budget allocation and ROI",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Assess 's brand budget allocation and ROI. Are resources invested in t…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Assess [Your Business]'s brand budget allocation and ROI. Are resources invested in the right initiatives to drive brand health and business growth? How does ROI compare across touchpoints and activities? Recommend ways to optimise brand investments based on performance."
  },
  {
    "id": 500,
    "cat": "business",
    "title": "Brand Analysis: Analyse 's brand compliance and governance practices",
    "source": "Brand Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand analysis for [Your Business]",
      "A": "Analyse 's brand compliance and governance practices. Are standards an…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse [Your Business]'s brand compliance and governance practices. Are standards and guidelines comprehensive, clear, and well-socialised? Is there adequate training, tools, and monitoring to ensure consistent execution? Recommend ways to strengthen brand governance for [Your Target Audience] experiences."
  },
  {
    "id": 501,
    "cat": "business",
    "title": "Competitor Analysis: Identify the top 5 competitors for and",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Identify the top 5 competitors for  and analyse their market share, pr…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Identify the top 5 competitors for [Your Business] and analyse their market share, pricing strategies, and target audience."
  },
  {
    "id": 502,
    "cat": "business",
    "title": "Competitor Analysis: Compare the unique selling proposition (USP) of",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Compare the unique selling proposition (USP) of  with  against th…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Compare the unique selling proposition (USP) of [Your Business] with [Your Unique Value Proposition] against the USPs of its main competitors. Identify areas where [Your Business] has a competitive advantage and where it may be lacking."
  },
  {
    "id": 503,
    "cat": "business",
    "title": "Competitor Analysis: Analyse the marketing strategies employed by 's",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Analyse the marketing strategies employed by 's competitors, focusing…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse the marketing strategies employed by [Your Business]'s competitors, focusing on their content marketing, social media presence, and advertising campaigns. Identify best practices and areas for improvement for [Your Business]."
  },
  {
    "id": 504,
    "cat": "business",
    "title": "Competitor Analysis: Evaluate the customer service and support offered",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Evaluate the customer service and support offered by 's competitors. C…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate the customer service and support offered by [Your Business]'s competitors. Compare it to the experience provided by [Your Business] and identify opportunities to differentiate based on [Your Unique Value Proposition]."
  },
  {
    "id": 505,
    "cat": "business",
    "title": "Competitor Analysis: Conduct a SWOT analysis for and its",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Conduct a SWOT analysis for  and its top 3 competitors, considering th…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Conduct a SWOT analysis for [Your Business] and its top 3 competitors, considering their strengths, weaknesses, opportunities, and threats in the market."
  },
  {
    "id": 506,
    "cat": "business",
    "title": "Competitor Analysis: Analyse the online reviews and customer feedback",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Analyse the online reviews and customer feedback for 's competitors. I…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse the online reviews and customer feedback for [Your Business]'s competitors. Identify common praise and complaints and compare them to feedback received by [Your Business]."
  },
  {
    "id": 507,
    "cat": "business",
    "title": "Competitor Analysis: Research the target audience of 's competitors",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Research the target audience of 's competitors and create buyer person…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Research the target audience of [Your Business]'s competitors and create buyer personas. Compare these personas to [Your Target Audience] and identify any gaps or opportunities for [Your Business] to better serve its target market."
  },
  {
    "id": 508,
    "cat": "business",
    "title": "Competitor Analysis: Evaluate the website user experience and design",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Evaluate the website user experience and design of 's competitors. Ide…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate the website user experience and design of [Your Business]'s competitors. Identify best practices and areas where [Your Business] can improve its online presence to better showcase its [Your Unique Value Proposition]."
  },
  {
    "id": 509,
    "cat": "business",
    "title": "Competitor Analysis: Analyse the pricing strategies of 's competitors",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Analyse the pricing strategies of 's competitors and compare them to <…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse the pricing strategies of [Your Business]'s competitors and compare them to [Your Business]'s pricing. Identify opportunities for [Your Business] to adjust its pricing or bundle products/services to remain competitive."
  },
  {
    "id": 510,
    "cat": "business",
    "title": "Competitor Analysis: Research the partnerships and collaborations of 's",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Research the partnerships and collaborations of 's competitors. Identi…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Research the partnerships and collaborations of [Your Business]'s competitors. Identify potential partnership opportunities for [Your Business] that align with its [Your Unique Value Proposition] and target audience."
  },
  {
    "id": 511,
    "cat": "business",
    "title": "Competitor Analysis: Evaluate the content strategy of 's competitors",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Evaluate the content strategy of 's competitors, including their blog…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate the content strategy of [Your Business]'s competitors, including their blog posts, videos, podcasts, and other resources. Identify gaps in their content that [Your Business] can fill to attract and engage [Your Target Audience]."
  },
  {
    "id": 512,
    "cat": "business",
    "title": "Competitor Analysis: Analyse the social media presence and engagement",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Analyse the social media presence and engagement of 's competitors. Id…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse the social media presence and engagement of [Your Business]'s competitors. Identify the platforms they are most active on and the type of content that resonates with their audience. Compare this to [Your Business]'s social media strategy and identify areas for improvement."
  },
  {
    "id": 513,
    "cat": "business",
    "title": "Competitor Analysis: Research the email marketing campaigns of 's",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Research the email marketing campaigns of 's competitors. Analyse thei…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Research the email marketing campaigns of [Your Business]'s competitors. Analyse their frequency, content, and calls-to-action. Identify best practices that [Your Business] can adopt to better nurture and convert leads."
  },
  {
    "id": 514,
    "cat": "business",
    "title": "Competitor Analysis: Evaluate the mobile-friendliness and responsiveness of 's",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Evaluate the mobile-friendliness and responsiveness of 's competitors'…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate the mobile-friendliness and responsiveness of [Your Business]'s competitors' websites. Identify areas where [Your Business] can improve its mobile user experience to better serve [Your Target Audience]."
  },
  {
    "id": 515,
    "cat": "business",
    "title": "Competitor Analysis: Analyse the search engine optimization (SEO) strategies",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Analyse the search engine optimization (SEO) strategies of 's competit…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse the search engine optimization (SEO) strategies of [Your Business]'s competitors. Identify the keywords they are targeting and their backlink profiles. Compare this to [Your Business]'s SEO efforts and identify opportunities for improvement."
  },
  {
    "id": 516,
    "cat": "business",
    "title": "Competitor Analysis: Research the thought leadership and industry expertise",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Research the thought leadership and industry expertise demonstrated by <business…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Research the thought leadership and industry expertise demonstrated by [Your Business]'s competitors. Identify opportunities for [Your Business] to showcase its [Your Unique Value Proposition] and establish itself as a leader in the industry."
  },
  {
    "id": 517,
    "cat": "business",
    "title": "Competitor Analysis: Evaluate the customer loyalty programs offered by",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Evaluate the customer loyalty programs offered by 's competitors. Iden…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate the customer loyalty programs offered by [Your Business]'s competitors. Identify the incentives and rewards they provide and compare them to [Your Business]'s loyalty program. Identify areas for improvement to better retain [Your Target Audience]."
  },
  {
    "id": 518,
    "cat": "business",
    "title": "Competitor Analysis: Analyse the international presence and localization efforts",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Analyse the international presence and localization efforts of 's comp…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse the international presence and localization efforts of [Your Business]'s competitors. Identify opportunities for [Your Business] to expand its reach and better serve customers in different regions."
  },
  {
    "id": 519,
    "cat": "business",
    "title": "Competitor Analysis: Research the community involvement and corporate social",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Research the community involvement and corporate social responsibility initiativ…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Research the community involvement and corporate social responsibility initiatives of [Your Business]'s competitors. Identify opportunities for [Your Business] to differentiate itself and align with the values of [Your Target Audience]."
  },
  {
    "id": 520,
    "cat": "business",
    "title": "Competitor Analysis: Evaluate the customer onboarding and education process",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Evaluate the customer onboarding and education process provided by 's…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate the customer onboarding and education process provided by [Your Business]'s competitors. Identify best practices and areas where [Your Business] can improve to help [Your Target Audience] better understand and utilise its products/services."
  },
  {
    "id": 521,
    "cat": "business",
    "title": "Competitor Analysis: Analyse the sales process and tactics used",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Analyse the sales process and tactics used by 's competitors. Identify…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse the sales process and tactics used by [Your Business]'s competitors. Identify their key selling points and compare them to [Your Business]'s [Your Unique Value Proposition]. Identify opportunities to improve [Your Business]'s sales strategy."
  },
  {
    "id": 522,
    "cat": "business",
    "title": "Competitor Analysis: Research the customer retention strategies employed by",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Research the customer retention strategies employed by 's competitors.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Research the customer retention strategies employed by [Your Business]'s competitors. Identify the tactics they use to reduce churn and keep customers engaged. Compare this to [Your Business]'s retention efforts and identify areas for improvement."
  },
  {
    "id": 523,
    "cat": "business",
    "title": "Competitor Analysis: Evaluate the product packaging and branding of",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Evaluate the product packaging and branding of 's competitors. Identif…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate the product packaging and branding of [Your Business]'s competitors. Identify the key messages and visual elements they use to attract [Your Target Audience]. Compare this to [Your Business]'s branding and identify opportunities to better differentiate."
  },
  {
    "id": 524,
    "cat": "business",
    "title": "Competitor Analysis: Analyse the influencer marketing strategies used by",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Analyse the influencer marketing strategies used by 's competitors. Id…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse the influencer marketing strategies used by [Your Business]'s competitors. Identify the influencers they partner with and the type of content they create. Identify opportunities for [Your Business] to leverage influencer marketing to reach [Your Target Audience]."
  },
  {
    "id": 525,
    "cat": "business",
    "title": "Competitor Analysis: Research the customer feedback and product development",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Research the customer feedback and product development process of 's c…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Research the customer feedback and product development process of [Your Business]'s competitors. Identify how they gather and incorporate customer insights to improve their offerings. Compare this to [Your Business]'s process and identify areas for improvement."
  },
  {
    "id": 526,
    "cat": "business",
    "title": "Competitor Analysis: Evaluate the affiliate marketing programs offered by",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Evaluate the affiliate marketing programs offered by 's competitors. I…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate the affiliate marketing programs offered by [Your Business]'s competitors. Identify the commission structures and promotional materials they provide. Identify opportunities for [Your Business] to create or improve its affiliate program to better incentivize partners."
  },
  {
    "id": 527,
    "cat": "business",
    "title": "Competitor Analysis: Analyse the video marketing strategies employed by",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Analyse the video marketing strategies employed by 's competitors. Ide…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse the video marketing strategies employed by [Your Business]'s competitors. Identify the types of videos they create and the platforms they distribute them on. Compare this to [Your Business]'s video marketing efforts and identify areas for improvement."
  },
  {
    "id": 528,
    "cat": "business",
    "title": "Competitor Analysis: Research the employee recruitment and retention strategies",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Research the employee recruitment and retention strategies of 's compe…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Research the employee recruitment and retention strategies of [Your Business]'s competitors. Identify the benefits and perks they offer to attract top talent. Compare this to [Your Business]'s HR practices and identify opportunities to better compete for talent."
  },
  {
    "id": 529,
    "cat": "business",
    "title": "Competitor Analysis: Evaluate the customer support channels and response",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Evaluate the customer support channels and response times of 's compet…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate the customer support channels and response times of [Your Business]'s competitors. Identify the tools and processes they use to efficiently resolve customer issues. Compare this to [Your Business]'s customer support and identify areas for improvement."
  },
  {
    "id": 530,
    "cat": "business",
    "title": "Competitor Analysis: Analyse the event marketing strategies used by",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Analyse the event marketing strategies used by 's competitors. Identif…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse the event marketing strategies used by [Your Business]'s competitors. Identify the types of events they sponsor or host and the target audience they aim to reach. Identify opportunities for [Your Business] to leverage events to showcase its [Your Unique Value Proposition] and engage [Your Target Audience]."
  },
  {
    "id": 531,
    "cat": "business",
    "title": "Competitor Analysis: Research the sustainability and environmental initiatives of",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Research the sustainability and environmental initiatives of 's compet…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Research the sustainability and environmental initiatives of [Your Business]'s competitors. Identify how they communicate their commitment to sustainability and how it resonates with their target audience. Compare this to [Your Business]'s sustainability efforts and identify opportunities to better align with the values of [Your Target Audience]."
  },
  {
    "id": 532,
    "cat": "business",
    "title": "Competitor Analysis: Evaluate the user-generated content (UGC) strategies of",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Evaluate the user-generated content (UGC) strategies of 's competitors…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate the user-generated content (UGC) strategies of [Your Business]'s competitors. Identify how they encourage and showcase customer reviews, testimonials, and social media posts. Identify opportunities for [Your Business] to better leverage UGC to build trust and credibility with [Your Target Audience]."
  },
  {
    "id": 533,
    "cat": "business",
    "title": "Competitor Analysis: Analyse the referral marketing programs offered by",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Analyse the referral marketing programs offered by 's competitors. Ide…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse the referral marketing programs offered by [Your Business]'s competitors. Identify the incentives they provide for customer referrals and how they promote the program. Compare this to [Your Business]'s referral program and identify areas for improvement."
  },
  {
    "id": 534,
    "cat": "business",
    "title": "Competitor Analysis: Research the co-marketing partnerships and collaborations of",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Research the co-marketing partnerships and collaborations of 's compet…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Research the co-marketing partnerships and collaborations of [Your Business]'s competitors. Identify the brands they partner with and the type of content or promotions they create together. Identify potential co-marketing opportunities for [Your Business] that align with its [Your Unique Value Proposition] and target audience."
  },
  {
    "id": 535,
    "cat": "business",
    "title": "Competitor Analysis: Evaluate the customer education and onboarding process",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Evaluate the customer education and onboarding process of 's competito…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate the customer education and onboarding process of [Your Business]'s competitors. Identify the resources and support they provide to help customers get started with their products/services. Compare this to [Your Business]'s onboarding process and identify areas for improvement to better serve [Your Target Audience]."
  },
  {
    "id": 536,
    "cat": "business",
    "title": "Competitor Analysis: Analyse the social media advertising strategies of",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Analyse the social media advertising strategies of 's competitors. Ide…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse the social media advertising strategies of [Your Business]'s competitors. Identify the platforms they advertise on, the ad formats they use, and the messaging they employ. Compare this to [Your Business]'s social media advertising efforts and identify opportunities to better reach and engage [Your Target Audience]."
  },
  {
    "id": 537,
    "cat": "business",
    "title": "Competitor Analysis: Research the content repurposing strategies of 's",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Research the content repurposing strategies of 's competitors. Identif…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Research the content repurposing strategies of [Your Business]'s competitors. Identify how they repurpose and distribute their content across different channels to maximise its reach and impact. Identify opportunities for [Your Business] to better repurpose its content to reach [Your Target Audience]."
  },
  {
    "id": 538,
    "cat": "business",
    "title": "Competitor Analysis: Evaluate the customer loyalty and advocacy programs",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Evaluate the customer loyalty and advocacy programs of 's competitors.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate the customer loyalty and advocacy programs of [Your Business]'s competitors. Identify how they incentivize and recognize their most loyal customers. Compare this to [Your Business]'s loyalty and advocacy efforts and identify areas for improvement."
  },
  {
    "id": 539,
    "cat": "business",
    "title": "Competitor Analysis: Analyse the lead generation and nurturing strategies",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Analyse the lead generation and nurturing strategies of 's competitors…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse the lead generation and nurturing strategies of [Your Business]'s competitors. Identify the tactics they use to attract and qualify leads, and how they nurture them through the sales funnel. Compare this to [Your Business]'s lead generation and nurturing process and identify areas for improvement."
  },
  {
    "id": 540,
    "cat": "business",
    "title": "Competitor Analysis: Research the webinar and online event strategies",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Research the webinar and online event strategies of 's competitors. Id…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Research the webinar and online event strategies of [Your Business]'s competitors. Identify the topics they cover, the formats they use, and how they promote and follow up on their events. Identify opportunities for [Your Business] to leverage webinars and online events to showcase its [Your Unique Value Proposition] and engage [Your Target Audience]."
  },
  {
    "id": 541,
    "cat": "business",
    "title": "Competitor Analysis: Evaluate the customer feedback and review management",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Evaluate the customer feedback and review management process of 's com…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate the customer feedback and review management process of [Your Business]'s competitors. Identify how they respond to and leverage customer feedback to improve their products/services and reputation. Compare this to [Your Business]'s feedback management process and identify areas for improvement."
  },
  {
    "id": 542,
    "cat": "business",
    "title": "Competitor Analysis: Analyse the influencer marketing strategies of 's",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Analyse the influencer marketing strategies of 's competitors, focusin…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse the influencer marketing strategies of [Your Business]'s competitors, focusing on how they leverage micro-influencers and niche experts to reach [Your Target Audience]. Identify opportunities for [Your Business] to partner with relevant influencers to showcase its [Your Unique Value Proposition]."
  },
  {
    "id": 543,
    "cat": "business",
    "title": "Competitor Analysis: Research the account-based marketing (ABM) strategies of",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Research the account-based marketing (ABM) strategies of 's competitor…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Research the account-based marketing (ABM) strategies of [Your Business]'s competitors. Identify how they tailor their marketing and sales efforts to specific high-value accounts. Compare this to [Your Business]'s ABM efforts and identify areas for improvement."
  },
  {
    "id": 544,
    "cat": "business",
    "title": "Competitor Analysis: Evaluate the customer success and retention strategies",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Evaluate the customer success and retention strategies of 's competito…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate the customer success and retention strategies of [Your Business]'s competitors. Identify how they ensure customers achieve their desired outcomes and continue to derive value from their products/services. Compare this to [Your Business]'s customer success efforts and identify areas for improvement."
  },
  {
    "id": 545,
    "cat": "business",
    "title": "Competitor Analysis: Analyse the employee advocacy and thought leadership",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Analyse the employee advocacy and thought leadership strategies of 's…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse the employee advocacy and thought leadership strategies of [Your Business]'s competitors. Identify how they empower their employees to share their expertise and represent the brand on social media and other channels. Identify opportunities for [Your Business] to better leverage employee advocacy to reach [Your Target Audience]."
  },
  {
    "id": 546,
    "cat": "business",
    "title": "Competitor Analysis: Research the video testimonial and case study",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Research the video testimonial and case study strategies of 's competi…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Research the video testimonial and case study strategies of [Your Business]'s competitors. Identify how they showcase customer success stories and the impact of their products/services. Compare this to [Your Business]'s use of video testimonials and case studies and identify areas for improvement."
  },
  {
    "id": 547,
    "cat": "business",
    "title": "Competitor Analysis: Evaluate the interactive content and assessment strategies",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Evaluate the interactive content and assessment strategies of 's compe…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate the interactive content and assessment strategies of [Your Business]'s competitors. Identify how they use quizzes, calculators, and other interactive tools to engage and qualify leads. Identify opportunities for [Your Business] to leverage interactive content to better showcase its [Your Unique Value Proposition] and engage [Your Target Audience]."
  },
  {
    "id": 548,
    "cat": "business",
    "title": "Competitor Analysis: Analyse the chatbot and conversational marketing strategies",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Analyse the chatbot and conversational marketing strategies of 's comp…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse the chatbot and conversational marketing strategies of [Your Business]'s competitors. Identify how they use chatbots and messaging apps to engage with customers and prospects in real-time. Compare this to [Your Business]'s conversational marketing efforts and identify areas for improvement."
  },
  {
    "id": 549,
    "cat": "business",
    "title": "Competitor Analysis: Research the customer education and certification programs",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Research the customer education and certification programs offered by…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Research the customer education and certification programs offered by [Your Business]'s competitors. Identify how they help customers develop skills and expertise related to their products/services. Identify opportunities for [Your Business] to create or improve its customer education program to better serve [Your Target Audience]."
  },
  {
    "id": 550,
    "cat": "business",
    "title": "Competitor Analysis: Evaluate the social proof and trust-building strategies",
    "source": "Competitor Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on competitor analysis for [Your Business]",
      "A": "Evaluate the social proof and trust-building strategies of 's competit…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate the social proof and trust-building strategies of [Your Business]'s competitors. Identify how they showcase customer logos, awards, and other trust signals on their website and marketing materials. Compare this to [Your Business]'s use of social proof and identify areas for improvement to better establish credibility with [Your Target Audience]."
  },
  {
    "id": 551,
    "cat": "business",
    "title": "Market Analysis: Analyse the market size and growth potential",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Analyse the market size and growth potential for  targeting ,…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse the market size and growth potential for [Your Business] targeting [Your Target Audience], considering their [Your Key Challenges] and how [Your Unique Value Proposition] addresses them."
  },
  {
    "id": 552,
    "cat": "business",
    "title": "Market Analysis: Identify the key competitors in the market",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Identify the key competitors in the market for  and compare their offe…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Identify the key competitors in the market for [Your Business] and compare their offerings, pricing, and positioning to [Your Unique Value Proposition]. Determine how [Your Business] can differentiate itself to appeal to [Your Target Audience]."
  },
  {
    "id": 553,
    "cat": "business",
    "title": "Market Analysis: Examine the regulatory environment and potential legal",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Examine the regulatory environment and potential legal challenges that <business…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Examine the regulatory environment and potential legal challenges that [Your Business] may face when targeting [Your Target Audience] with [Your Unique Value Proposition], and suggest strategies to mitigate these risks."
  },
  {
    "id": 554,
    "cat": "business",
    "title": "Market Analysis: Evaluate the impact of technological advancements on",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Evaluate the impact of technological advancements on  and how they mig…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate the impact of technological advancements on [Your Business] and how they might affect [Your Target Audience]'s preferences and behaviours. Consider how [Your Unique Value Proposition] can leverage these advancements to address [Your Key Challenges]."
  },
  {
    "id": 555,
    "cat": "business",
    "title": "Market Analysis: Analyse the pricing strategies of competitors targeting",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Analyse the pricing strategies of competitors targeting  and determine…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse the pricing strategies of competitors targeting [Your Target Audience] and determine the optimal pricing for [Your Business]'s [Your Unique Value Proposition], taking into account [Your Key Challenges] and market trends."
  },
  {
    "id": 556,
    "cat": "business",
    "title": "Market Analysis: Identify potential partnership opportunities for that could",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Identify potential partnership opportunities for  that could enhance <…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Identify potential partnership opportunities for [Your Business] that could enhance [Your Unique Value Proposition] and better serve [Your Target Audience], addressing their [Your Key Challenges] more effectively."
  },
  {
    "id": 557,
    "cat": "business",
    "title": "Market Analysis: Assess the effectiveness of current marketing channels",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Assess the effectiveness of current marketing channels used by  to rea…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Assess the effectiveness of current marketing channels used by [Your Business] to reach [Your Target Audience] and promote [Your Unique Value Proposition]. Suggest improvements or new channels to better address [Your Key Challenges]."
  },
  {
    "id": 558,
    "cat": "business",
    "title": "Market Analysis: Examine the customer journey for when considering",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Examine the customer journey for  when considering products or services…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Examine the customer journey for [Your Target Audience] when considering products or services similar to [Your Business]'s [Your Unique Value Proposition]. Identify pain points and opportunities for [Your Business] to differentiate itself and address [Your Key Challenges]."
  },
  {
    "id": 559,
    "cat": "business",
    "title": "Market Analysis: Analyse the impact of economic factors, such",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Analyse the impact of economic factors, such as inflation or recession, on <pers…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse the impact of economic factors, such as inflation or recession, on [Your Target Audience]'s purchasing behaviour and how [Your Business] can adapt its [Your Unique Value Proposition] to remain relevant and address [Your Key Challenges]."
  },
  {
    "id": 560,
    "cat": "business",
    "title": "Market Analysis: Evaluate the potential for to expand its",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Evaluate the potential for  to expand its market reach by targeting ne…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate the potential for [Your Business] to expand its market reach by targeting new geographic regions or demographics with [Your Unique Value Proposition], considering the specific [Your Key Challenges] these new markets may present."
  },
  {
    "id": 561,
    "cat": "business",
    "title": "Market Analysis: Identify the most effective content marketing strategies",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Identify the most effective content marketing strategies for  to engag…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Identify the most effective content marketing strategies for [Your Business] to engage [Your Target Audience] and demonstrate how [Your Unique Value Proposition] addresses their [Your Key Challenges], based on their content consumption preferences."
  },
  {
    "id": 562,
    "cat": "business",
    "title": "Market Analysis: Analyse the social media presence of and",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Analyse the social media presence of  and its competitors targeting <p…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse the social media presence of [Your Business] and its competitors targeting [Your Target Audience]. Suggest ways to improve engagement and showcase [Your Unique Value Proposition] to better address [Your Key Challenges]."
  },
  {
    "id": 563,
    "cat": "business",
    "title": "Market Analysis: Examine the potential for to introduce new",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Examine the potential for  to introduce new products or services that…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Examine the potential for [Your Business] to introduce new products or services that complement [Your Unique Value Proposition] and better serve [Your Target Audience], based on their evolving needs and [Your Key Challenges]."
  },
  {
    "id": 564,
    "cat": "business",
    "title": "Market Analysis: Evaluate the effectiveness of 's current branding",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Evaluate the effectiveness of 's current branding and messaging in com…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate the effectiveness of [Your Business]'s current branding and messaging in communicating [Your Unique Value Proposition] to [Your Target Audience]. Suggest improvements to better resonate with their values and address their [Your Key Challenges]."
  },
  {
    "id": 565,
    "cat": "business",
    "title": "Market Analysis: Analyse the impact of seasonal trends or",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Analyse the impact of seasonal trends or events on 's purchasing behavi…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse the impact of seasonal trends or events on [Your Target Audience]'s purchasing behaviour and how [Your Business] can adapt its [Your Unique Value Proposition] to capitalise on these opportunities while addressing [Your Key Challenges]."
  },
  {
    "id": 566,
    "cat": "business",
    "title": "Market Analysis: Identify potential threats to 's market position",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Identify potential threats to 's market position, such as emerging com…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Identify potential threats to [Your Business]'s market position, such as emerging competitors or changing consumer preferences, and develop strategies to maintain the relevance of [Your Unique Value Proposition] in addressing [Your Target Audience]'s [Your Key Challenges]."
  },
  {
    "id": 567,
    "cat": "business",
    "title": "Market Analysis: Examine the role of influencer marketing in",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Examine the role of influencer marketing in reaching  and promoting <US…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Examine the role of influencer marketing in reaching [Your Target Audience] and promoting [Your Unique Value Proposition] for [Your Business]. Identify potential influencers who align with the brand's values and can help address [Your Key Challenges]."
  },
  {
    "id": 568,
    "cat": "business",
    "title": "Market Analysis: Analyse the effectiveness of 's customer service",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Analyse the effectiveness of 's customer service in supporting  a…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse the effectiveness of [Your Business]'s customer service in supporting [Your Unique Value Proposition] and addressing [Your Target Audience]'s [Your Key Challenges]. Identify areas for improvement to enhance customer satisfaction and loyalty."
  },
  {
    "id": 569,
    "cat": "business",
    "title": "Market Analysis: Evaluate the potential for to implement a",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Evaluate the potential for  to implement a subscription-based model or…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate the potential for [Your Business] to implement a subscription-based model or loyalty program that aligns with [Your Unique Value Proposition] and addresses [Your Target Audience]'s [Your Key Challenges], based on their purchasing habits and preferences."
  },
  {
    "id": 570,
    "cat": "business",
    "title": "Market Analysis: Examine the impact of cultural trends and",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Examine the impact of cultural trends and values on 's purchasing decis…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Examine the impact of cultural trends and values on [Your Target Audience]'s purchasing decisions and how [Your Business] can adapt its [Your Unique Value Proposition] to better resonate with these trends while addressing [Your Key Challenges]."
  },
  {
    "id": 571,
    "cat": "business",
    "title": "Market Analysis: Analyse the effectiveness of 's email marketing",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Analyse the effectiveness of 's email marketing campaigns in engaging…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse the effectiveness of [Your Business]'s email marketing campaigns in engaging [Your Target Audience] and promoting [Your Unique Value Proposition]. Suggest improvements to better address [Your Key Challenges] and increase conversion rates."
  },
  {
    "id": 572,
    "cat": "business",
    "title": "Market Analysis: Identify potential partnership opportunities with complem…",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Identify potential partnership opportunities with complementary businesses that…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Identify potential partnership opportunities with complementary businesses that share [Your Business]'s target [Your Target Audience]. Evaluate how these partnerships could enhance [Your Unique Value Proposition] and better address [Your Key Challenges]."
  },
  {
    "id": 573,
    "cat": "business",
    "title": "Market Analysis: Examine the role of user-generated content in",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Examine the role of user-generated content in influencing 's purchasing…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Examine the role of user-generated content in influencing [Your Target Audience]'s purchasing decisions and how [Your Business] can leverage this content to promote [Your Unique Value Proposition] and address [Your Key Challenges]."
  },
  {
    "id": 574,
    "cat": "business",
    "title": "Market Analysis: Analyse the impact of global economic trends",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Analyse the impact of global economic trends on 's target market and h…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse the impact of global economic trends on [Your Business]'s target market and how [Your Unique Value Proposition] can be adapted to remain relevant and address [Your Target Audience]'s changing [Your Key Challenges]."
  },
  {
    "id": 575,
    "cat": "business",
    "title": "Market Analysis: Evaluate the potential for to implement a",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Evaluate the potential for  to implement a referral program that incen…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate the potential for [Your Business] to implement a referral program that incentivizes [Your Target Audience] to promote [Your Unique Value Proposition] to their network, helping to address their [Your Key Challenges] and expand the customer base."
  },
  {
    "id": 576,
    "cat": "business",
    "title": "Market Analysis: Identify the most effective lead generation strategies",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Identify the most effective lead generation strategies for  to attract…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Identify the most effective lead generation strategies for [Your Business] to attract [Your Target Audience] and demonstrate how [Your Unique Value Proposition] addresses their [Your Key Challenges], based on their online behaviour and preferences."
  },
  {
    "id": 577,
    "cat": "business",
    "title": "Market Analysis: Analyse the impact of technological disruptions on",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Analyse the impact of technological disruptions on 's industry and how…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse the impact of technological disruptions on [Your Business]'s industry and how [Your Unique Value Proposition] can be leveraged to maintain a competitive advantage while addressing [Your Target Audience]'s evolving [Your Key Challenges]."
  },
  {
    "id": 578,
    "cat": "business",
    "title": "Market Analysis: Examine the role of corporate social responsibility",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Examine the role of corporate social responsibility in influencing 's p…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Examine the role of corporate social responsibility in influencing [Your Target Audience]'s purchasing decisions and how [Your Business] can align its [Your Unique Value Proposition] with social and environmental causes that resonate with their values."
  },
  {
    "id": 579,
    "cat": "business",
    "title": "Market Analysis: Evaluate the effectiveness of 's content marketing",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Evaluate the effectiveness of 's content marketing in educating <perso…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate the effectiveness of [Your Business]'s content marketing in educating [Your Target Audience] about industry trends and how [Your Unique Value Proposition] addresses their [Your Key Challenges]. Suggest improvements to better establish thought leadership."
  },
  {
    "id": 580,
    "cat": "business",
    "title": "Market Analysis: Identify potential opportunities for to collaborate with",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Identify potential opportunities for  to collaborate with non-profit o…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Identify potential opportunities for [Your Business] to collaborate with non-profit organisations or community groups that align with [Your Unique Value Proposition] and address [Your Target Audience]'s [Your Key Challenges], enhancing brand reputation and customer loyalty."
  },
  {
    "id": 581,
    "cat": "business",
    "title": "Market Analysis: Analyse the impact of geopolitical events on",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Analyse the impact of geopolitical events on 's target market and how…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse the impact of geopolitical events on [Your Business]'s target market and how [Your Unique Value Proposition] can be adapted to address [Your Target Audience]'s changing needs and [Your Key Challenges] in light of these events."
  },
  {
    "id": 582,
    "cat": "business",
    "title": "Market Analysis: Examine the role of experiential marketing in",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Examine the role of experiential marketing in engaging  and promoting <…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Examine the role of experiential marketing in engaging [Your Target Audience] and promoting [Your Unique Value Proposition] for [Your Business]. Identify potential event or activation ideas that align with the brand's values and address [Your Key Challenges]."
  },
  {
    "id": 583,
    "cat": "business",
    "title": "Market Analysis: Evaluate the potential for to implement a",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Evaluate the potential for  to implement a customer feedback loop that…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate the potential for [Your Business] to implement a customer feedback loop that gathers insights from [Your Target Audience] to continuously improve [Your Unique Value Proposition] and better address their evolving [Your Key Challenges]."
  },
  {
    "id": 584,
    "cat": "business",
    "title": "Market Analysis: Identify the most effective video marketing strategies",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Identify the most effective video marketing strategies for  to engage…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Identify the most effective video marketing strategies for [Your Business] to engage [Your Target Audience] and demonstrate how [Your Unique Value Proposition] addresses their [Your Key Challenges], based on their content consumption habits."
  },
  {
    "id": 585,
    "cat": "business",
    "title": "Market Analysis: Analyse the impact of demographic shifts on",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Analyse the impact of demographic shifts on 's target market and how <…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse the impact of demographic shifts on [Your Business]'s target market and how [Your Unique Value Proposition] can be adapted to better serve the needs and address the [Your Key Challenges] of emerging customer segments."
  },
  {
    "id": 586,
    "cat": "business",
    "title": "Market Analysis: Examine the role of thought leadership in",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Examine the role of thought leadership in establishing 's credibility…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Examine the role of thought leadership in establishing [Your Business]'s credibility and authority among [Your Target Audience]. Identify potential topics and formats that align with [Your Unique Value Proposition] and address their [Your Key Challenges]."
  },
  {
    "id": 587,
    "cat": "business",
    "title": "Market Analysis: Evaluate the effectiveness of 's current distribution",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Evaluate the effectiveness of 's current distribution channels in reac…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate the effectiveness of [Your Business]'s current distribution channels in reaching [Your Target Audience] and delivering [Your Unique Value Proposition]. Suggest improvements or new channels to better address [Your Key Challenges] and increase market penetration."
  },
  {
    "id": 588,
    "cat": "business",
    "title": "Market Analysis: Identify potential opportunities for to leverage user-gen…",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Identify potential opportunities for  to leverage user-generated conte…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Identify potential opportunities for [Your Business] to leverage user-generated content in its marketing efforts, showcasing how [Your Unique Value Proposition] addresses [Your Target Audience]'s [Your Key Challenges] and building social proof."
  },
  {
    "id": 589,
    "cat": "business",
    "title": "Market Analysis: Analyse the impact of regulatory changes on",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Analyse the impact of regulatory changes on 's industry and how…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse the impact of regulatory changes on [Your Business]'s industry and how [Your Unique Value Proposition] can be adapted to ensure compliance while still addressing [Your Target Audience]'s [Your Key Challenges] effectively."
  },
  {
    "id": 590,
    "cat": "business",
    "title": "Market Analysis: Examine the role of podcasting in engaging",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Examine the role of podcasting in engaging  and promoting  for <bu…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Examine the role of podcasting in engaging [Your Target Audience] and promoting [Your Unique Value Proposition] for [Your Business]. Identify potential topics and formats that align with the brand's values and address [Your Key Challenges]."
  },
  {
    "id": 591,
    "cat": "business",
    "title": "Market Analysis: Evaluate the potential for to implement a",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Evaluate the potential for  to implement a gamification strategy that…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate the potential for [Your Business] to implement a gamification strategy that incentivizes [Your Target Audience] to engage with [Your Unique Value Proposition] and share their experiences, helping to address their [Your Key Challenges] and increase brand loyalty."
  },
  {
    "id": 592,
    "cat": "business",
    "title": "Market Analysis: Identify the most effective account-based marketing strat…",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Identify the most effective account-based marketing strategies for  to…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Identify the most effective account-based marketing strategies for [Your Business] to target high-value [Your Target Audience] accounts and demonstrate how [Your Unique Value Proposition] addresses their specific [Your Key Challenges]."
  },
  {
    "id": 593,
    "cat": "business",
    "title": "Market Analysis: Analyse the impact of market consolidation on",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Analyse the impact of market consolidation on 's competitive landscape…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse the impact of market consolidation on [Your Business]'s competitive landscape and how [Your Unique Value Proposition] can be leveraged to maintain market share while addressing [Your Target Audience]'s evolving [Your Key Challenges]."
  },
  {
    "id": 594,
    "cat": "business",
    "title": "Market Analysis: Examine the role of employee advocacy in",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Examine the role of employee advocacy in promoting  and building trust amon…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Examine the role of employee advocacy in promoting [Your Unique Value Proposition] and building trust among [Your Target Audience]. Identify potential strategies to encourage and support employee advocacy efforts that address [Your Key Challenges]."
  },
  {
    "id": 595,
    "cat": "business",
    "title": "Market Analysis: Evaluate the effectiveness of 's current pricing",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Evaluate the effectiveness of 's current pricing strategy in conveying…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate the effectiveness of [Your Business]'s current pricing strategy in conveying the value of [Your Unique Value Proposition] to [Your Target Audience]. Suggest improvements or alternative pricing models that better address [Your Key Challenges] and align with market trends."
  },
  {
    "id": 596,
    "cat": "business",
    "title": "Market Analysis: Identify potential opportunities for to leverage augmented",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Identify potential opportunities for  to leverage augmented reality or…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Identify potential opportunities for [Your Business] to leverage augmented reality or virtual reality technologies to showcase [Your Unique Value Proposition] and engage [Your Target Audience], addressing their [Your Key Challenges] in innovative ways."
  },
  {
    "id": 597,
    "cat": "business",
    "title": "Market Analysis: Analyse the impact of sharing economy trends",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Analyse the impact of sharing economy trends on 's industry and how <U…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse the impact of sharing economy trends on [Your Business]'s industry and how [Your Unique Value Proposition] can be adapted to capitalise on these trends while addressing [Your Target Audience]'s changing needs and [Your Key Challenges]."
  },
  {
    "id": 598,
    "cat": "business",
    "title": "Market Analysis: Examine the role of cause marketing in",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Examine the role of cause marketing in aligning 's  with social o…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Examine the role of cause marketing in aligning [Your Business]'s [Your Unique Value Proposition] with social or environmental issues that resonate with [Your Target Audience]'s values. Identify potential cause partnerships that address [Your Key Challenges] and enhance brand reputation."
  },
  {
    "id": 599,
    "cat": "business",
    "title": "Market Analysis: Evaluate the potential for to implement a",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Evaluate the potential for  to implement a customer education program…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Evaluate the potential for [Your Business] to implement a customer education program that empowers [Your Target Audience] to better utilise [Your Unique Value Proposition] and address their [Your Key Challenges], fostering long-term brand loyalty."
  },
  {
    "id": 600,
    "cat": "business",
    "title": "Market Analysis: Identify the most effective affiliate marketing strategies",
    "source": "Market Analysis",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on market analysis for [Your Business]",
      "A": "Identify the most effective affiliate marketing strategies for  to exp…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Identify the most effective affiliate marketing strategies for [Your Business] to expand its reach and promote [Your Unique Value Proposition] to new audiences, leveraging the influence of partners who align with the brand's values and can help address [Your Target Audience]'s [Your Key Challenges]."
  },
  {
    "id": 601,
    "cat": "tech",
    "title": "SEO: Generate a list of 10 long-tail keywords",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Generate a list of 10 long-tail keywords related to  that are relevant…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of 10 long-tail keywords related to [Your Business] that are relevant to [Your Target Audience], considering their search intent and the [Your Key Challenges] they face."
  },
  {
    "id": 602,
    "cat": "tech",
    "title": "SEO: Create an SEO-optimised blog post outline for",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Create an SEO-optimised blog post outline for  targeting , fo…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create an SEO-optimised blog post outline for [Your Business] targeting [Your Target Audience], focusing on how [Your Unique Value Proposition] helps address their [Your Key Challenges]."
  },
  {
    "id": 603,
    "cat": "tech",
    "title": "SEO: Write a compelling meta description for 's",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Write a compelling meta description for 's homepage, highlighting <USP…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write a compelling meta description for [Your Business]'s homepage, highlighting [Your Unique Value Proposition] and targeting [Your Target Audience]'s interests and pain points."
  },
  {
    "id": 604,
    "cat": "tech",
    "title": "SEO: Suggest 5 topic clusters for 's content",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Suggest 5 topic clusters for 's content strategy that align with <pers…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest 5 topic clusters for [Your Business]'s content strategy that align with [Your Target Audience]'s needs and [Your Key Challenges], and showcase [Your Unique Value Proposition]."
  },
  {
    "id": 605,
    "cat": "tech",
    "title": "SEO: Identify 3 key areas on 's website",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Identify 3 key areas on 's website that can be optimised to better com…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Identify 3 key areas on [Your Business]'s website that can be optimised to better communicate [Your Unique Value Proposition] and appeal to [Your Target Audience]."
  },
  {
    "id": 606,
    "cat": "tech",
    "title": "SEO: Generate a list of 10 LSI keywords",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Generate a list of 10 LSI keywords related to 's core products/service…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of 10 LSI keywords related to [Your Business]'s core products/services that [Your Target Audience] might use when searching for solutions to their [Your Key Challenges]."
  },
  {
    "id": 607,
    "cat": "tech",
    "title": "SEO: Create a content calendar for with 5",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Create a content calendar for  with 5 blog post ideas that address <pe…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a content calendar for [Your Business] with 5 blog post ideas that address [Your Target Audience]'s [Your Key Challenges] and highlight [Your Unique Value Proposition]."
  },
  {
    "id": 608,
    "cat": "tech",
    "title": "SEO: Write an SEO-friendly headline and subheadings for",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Write an SEO-friendly headline and subheadings for a blog post about how <busine…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write an SEO-friendly headline and subheadings for a blog post about how [Your Business]'s [Your Unique Value Proposition] solves [Your Target Audience]'s specific [Your Key Challenges]."
  },
  {
    "id": 609,
    "cat": "tech",
    "title": "SEO: Identify 3 high-authority websites in 's niche",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Identify 3 high-authority websites in 's niche that  frequent…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Identify 3 high-authority websites in [Your Business]'s niche that [Your Target Audience] frequently visits, and suggest content ideas for guest posting opportunities."
  },
  {
    "id": 610,
    "cat": "tech",
    "title": "SEO: Analyse 's top 3 competitors and identify",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Analyse 's top 3 competitors and identify areas where  can be bet…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse [Your Business]'s top 3 competitors and identify areas where [Your Unique Value Proposition] can be better highlighted to attract [Your Target Audience]."
  },
  {
    "id": 611,
    "cat": "tech",
    "title": "SEO: Generate a list of 5 questions might",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Generate a list of 5 questions  might ask about 's products/s…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of 5 questions [Your Target Audience] might ask about [Your Business]'s products/services, and provide SEO-optimised answers that showcase [Your Unique Value Proposition]."
  },
  {
    "id": 612,
    "cat": "tech",
    "title": "SEO: Suggest 3 ways can optimise its website's",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Suggest 3 ways  can optimise its website's navigation to better guide…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest 3 ways [Your Business] can optimise its website's navigation to better guide [Your Target Audience] towards content that addresses their [Your Key Challenges]."
  },
  {
    "id": 613,
    "cat": "tech",
    "title": "SEO: Write a persuasive call-to-action for 's product/service",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Write a persuasive call-to-action for 's product/service page that app…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write a persuasive call-to-action for [Your Business]'s product/service page that appeals to [Your Target Audience]'s needs and highlights [Your Unique Value Proposition]."
  },
  {
    "id": 614,
    "cat": "tech",
    "title": "SEO: Create a list of 5 long-form content",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Create a list of 5 long-form content ideas for  that comprehensively a…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a list of 5 long-form content ideas for [Your Business] that comprehensively address [Your Target Audience]'s [Your Key Challenges] and showcase industry expertise."
  },
  {
    "id": 615,
    "cat": "tech",
    "title": "SEO: Identify 3 key metrics should track to",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Identify 3 key metrics  should track to measure the success of its SEO…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Identify 3 key metrics [Your Business] should track to measure the success of its SEO efforts in reaching [Your Target Audience] and communicating [Your Unique Value Proposition] effectively."
  },
  {
    "id": 616,
    "cat": "tech",
    "title": "SEO: Generate a list of 5 internal linking",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Generate a list of 5 internal linking opportunities within 's website…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of 5 internal linking opportunities within [Your Business]'s website to guide [Your Target Audience] towards content that highlights [Your Unique Value Proposition] and addresses their [Your Key Challenges]."
  },
  {
    "id": 617,
    "cat": "tech",
    "title": "SEO: Write an SEO-optimised introduction paragraph for a",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Write an SEO-optimised introduction paragraph for a service page on 's…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write an SEO-optimised introduction paragraph for a service page on [Your Business]'s website, targeting [Your Target Audience] and emphasising [Your Unique Value Proposition]."
  },
  {
    "id": 618,
    "cat": "tech",
    "title": "SEO: Suggest 3 ways can leverage user-generated content",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Suggest 3 ways  can leverage user-generated content from  to…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest 3 ways [Your Business] can leverage user-generated content from [Your Target Audience] to enhance its SEO efforts and build trust."
  },
  {
    "id": 619,
    "cat": "tech",
    "title": "SEO: Create a list of 5 industry-specific forums",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Create a list of 5 industry-specific forums or online communities where <persona…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a list of 5 industry-specific forums or online communities where [Your Target Audience] seeks advice, and suggest ways [Your Business] can participate to showcase its expertise and [Your Unique Value Proposition]."
  },
  {
    "id": 620,
    "cat": "tech",
    "title": "SEO: Analyse 's current content and identify 3",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Analyse 's current content and identify 3 opportunities to optimise fo…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse [Your Business]'s current content and identify 3 opportunities to optimise for featured snippets that address [Your Target Audience]'s [Your Key Challenges]."
  },
  {
    "id": 621,
    "cat": "tech",
    "title": "SEO: Write an SEO-friendly product description for one",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Write an SEO-friendly product description for one of 's key offerings,…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write an SEO-friendly product description for one of [Your Business]'s key offerings, highlighting features and benefits that appeal to [Your Target Audience] and set it apart from competitors [Your Unique Value Proposition]."
  },
  {
    "id": 622,
    "cat": "tech",
    "title": "SEO: Generate a list of 5 location-specific keywords",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Generate a list of 5 location-specific keywords  should target to attr…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of 5 location-specific keywords [Your Business] should target to attract [Your Target Audience] in its local market."
  },
  {
    "id": 623,
    "cat": "tech",
    "title": "SEO: Suggest 3 ways can leverage schema markup",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Suggest 3 ways  can leverage schema markup to enhance its search listi…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest 3 ways [Your Business] can leverage schema markup to enhance its search listings and better communicate [Your Unique Value Proposition] to [Your Target Audience]."
  },
  {
    "id": 624,
    "cat": "tech",
    "title": "SEO: Create a content brief for an infographic",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Create a content brief for an infographic that showcases how 's…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a content brief for an infographic that showcases how [Your Business]'s [Your Unique Value Proposition] addresses [Your Target Audience]'s [Your Key Challenges], including key talking points and data to include."
  },
  {
    "id": 625,
    "cat": "tech",
    "title": "SEO: Identify 3 key areas on 's website",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Identify 3 key areas on 's website where  might experience fr…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Identify 3 key areas on [Your Business]'s website where [Your Target Audience] might experience friction or confusion, and suggest SEO-friendly optimizations to improve user experience."
  },
  {
    "id": 626,
    "cat": "tech",
    "title": "SEO: Write an SEO-optimised FAQ section for 's",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Write an SEO-optimised FAQ section for 's website, addressing common q…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write an SEO-optimised FAQ section for [Your Business]'s website, addressing common questions [Your Target Audience] has about its products/services and highlighting [Your Unique Value Proposition]."
  },
  {
    "id": 627,
    "cat": "tech",
    "title": "SEO: Generate a list of 5 keyword-rich blog",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Generate a list of 5 keyword-rich blog post titles that target 's inter…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of 5 keyword-rich blog post titles that target [Your Target Audience]'s interests and pain points related to [Your Business]'s offerings."
  },
  {
    "id": 628,
    "cat": "tech",
    "title": "SEO: Suggest 3 ways can optimise its website's",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Suggest 3 ways  can optimise its website's images and videos to enhanc…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest 3 ways [Your Business] can optimise its website's images and videos to enhance SEO and better engage [Your Target Audience]."
  },
  {
    "id": 629,
    "cat": "tech",
    "title": "SEO: Create a list of 5 influencers or",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Create a list of 5 influencers or thought leaders in 's industry that…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a list of 5 influencers or thought leaders in [Your Business]'s industry that [Your Target Audience] follows, and suggest ways to collaborate for SEO benefits."
  },
  {
    "id": 630,
    "cat": "tech",
    "title": "SEO: Analyse 's current backlink profile and identify",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Analyse 's current backlink profile and identify 3 opportunities to ac…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse [Your Business]'s current backlink profile and identify 3 opportunities to acquire high-quality, relevant links from websites [Your Target Audience] trusts."
  },
  {
    "id": 631,
    "cat": "tech",
    "title": "SEO: Write an SEO-friendly comparison post that highlights",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Write an SEO-friendly comparison post that highlights how 's  mak…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write an SEO-friendly comparison post that highlights how [Your Business]'s [Your Unique Value Proposition] makes it a better choice for [Your Target Audience] compared to a key competitor."
  },
  {
    "id": 632,
    "cat": "tech",
    "title": "SEO: Generate a list of 5 long-tail keywords",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Generate a list of 5 long-tail keywords related to 's upcoming product…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of 5 long-tail keywords related to [Your Business]'s upcoming product launch that [Your Target Audience] might use to find information or reviews."
  },
  {
    "id": 633,
    "cat": "tech",
    "title": "SEO: Suggest 3 ways can optimise its YouTube",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Suggest 3 ways  can optimise its YouTube channel and video content to…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest 3 ways [Your Business] can optimise its YouTube channel and video content to rank higher for keywords relevant to [Your Target Audience]'s interests and [Your Key Challenges]."
  },
  {
    "id": 634,
    "cat": "tech",
    "title": "SEO: Create a content brief for a case",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Create a content brief for a case study that showcases how 's  he…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a content brief for a case study that showcases how [Your Business]'s [Your Unique Value Proposition] helped a customer similar to [Your Target Audience] overcome their [Your Key Challenges]."
  },
  {
    "id": 635,
    "cat": "tech",
    "title": "SEO: Identify 3 key areas on 's website",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Identify 3 key areas on 's website where  might benefit from…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Identify 3 key areas on [Your Business]'s website where [Your Target Audience] might benefit from more detailed, SEO-optimised content related to their [Your Key Challenges]."
  },
  {
    "id": 636,
    "cat": "tech",
    "title": "SEO: Write an SEO-friendly meta title and description",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Write an SEO-friendly meta title and description for a blog post that targets <p…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write an SEO-friendly meta title and description for a blog post that targets [Your Target Audience]'s questions and objections related to [Your Business]'s products/services."
  },
  {
    "id": 637,
    "cat": "tech",
    "title": "SEO: Generate a list of 5 semantic keywords",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Generate a list of 5 semantic keywords related to 's core offerings th…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of 5 semantic keywords related to [Your Business]'s core offerings that [Your Target Audience] might use in voice search queries."
  },
  {
    "id": 638,
    "cat": "tech",
    "title": "SEO: Suggest 3 ways can leverage user reviews",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Suggest 3 ways  can leverage user reviews and testimonials in its SEO…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest 3 ways [Your Business] can leverage user reviews and testimonials in its SEO strategy to build trust with [Your Target Audience] and showcase [Your Unique Value Proposition]."
  },
  {
    "id": 639,
    "cat": "tech",
    "title": "SEO: Create a list of 5 content upgrade",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Create a list of 5 content upgrade ideas that  can offer to…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a list of 5 content upgrade ideas that [Your Business] can offer to [Your Target Audience] to capture leads and nurture them with targeted, SEO-optimised content."
  },
  {
    "id": 640,
    "cat": "tech",
    "title": "SEO: Analyse 's current website structure and suggest",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Analyse 's current website structure and suggest 3 ways to optimise it…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse [Your Business]'s current website structure and suggest 3 ways to optimise its hierarchy and internal linking for better SEO and [Your Target Audience] engagement."
  },
  {
    "id": 641,
    "cat": "tech",
    "title": "SEO: Write an SEO-friendly product category description that",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Write an SEO-friendly product category description that appeals to 's n…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write an SEO-friendly product category description that appeals to [Your Target Audience]'s needs and highlights the unique features and benefits of [Your Business]'s offerings [Your Unique Value Proposition]."
  },
  {
    "id": 642,
    "cat": "tech",
    "title": "SEO: Generate a list of 5 LSI keywords",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Generate a list of 5 LSI keywords related to 's industry that <persona…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of 5 LSI keywords related to [Your Business]'s industry that [Your Target Audience] might use when researching solutions to their [Your Key Challenges]."
  },
  {
    "id": 643,
    "cat": "tech",
    "title": "SEO: Suggest 3 ways can leverage social media",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Suggest 3 ways  can leverage social media platforms to support its SEO…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest 3 ways [Your Business] can leverage social media platforms to support its SEO efforts and engage [Your Target Audience] with relevant, keyword-optimised content."
  },
  {
    "id": 644,
    "cat": "tech",
    "title": "SEO: Create a content brief for a whitepaper",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Create a content brief for a whitepaper or ebook that addresses 's <cha…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a content brief for a whitepaper or ebook that addresses [Your Target Audience]'s [Your Key Challenges] in-depth and showcases [Your Business]'s [Your Unique Value Proposition] and industry expertise."
  },
  {
    "id": 645,
    "cat": "tech",
    "title": "SEO: Identify 3 key areas on 's website",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Identify 3 key areas on 's website where  might benefit from…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Identify 3 key areas on [Your Business]'s website where [Your Target Audience] might benefit from more visually engaging, SEO-optimised content like infographics or videos."
  },
  {
    "id": 646,
    "cat": "tech",
    "title": "SEO: Write an SEO-friendly press release announcing a",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Write an SEO-friendly press release announcing a new product or service from <bu…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write an SEO-friendly press release announcing a new product or service from [Your Business] that targets [Your Target Audience]'s needs and highlights [Your Unique Value Proposition]."
  },
  {
    "id": 647,
    "cat": "tech",
    "title": "SEO: Generate a list of 5 keyword-rich blog",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Generate a list of 5 keyword-rich blog post tags and categories that…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of 5 keyword-rich blog post tags and categories that [Your Business] should use to organise its content for better SEO and [Your Target Audience] navigation."
  },
  {
    "id": 648,
    "cat": "tech",
    "title": "SEO: Suggest 3 ways can optimise its local",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Suggest 3 ways  can optimise its local SEO presence to attract <person…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest 3 ways [Your Business] can optimise its local SEO presence to attract [Your Target Audience] in its target market and showcase [Your Unique Value Proposition]."
  },
  {
    "id": 649,
    "cat": "tech",
    "title": "SEO: Create a list of 5 content repurposing",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Create a list of 5 content repurposing ideas that allow  to extend the…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a list of 5 content repurposing ideas that allow [Your Business] to extend the reach of its SEO-optimised content and engage [Your Target Audience] across multiple channels."
  },
  {
    "id": 650,
    "cat": "tech",
    "title": "SEO: Analyse 's current content performance and identify",
    "source": "SEO",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on seo for [Your Business]",
      "A": "Analyse 's current content performance and identify 3 opportunities to…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse [Your Business]'s current content performance and identify 3 opportunities to update and re-optimize existing posts for better SEO and [Your Target Audience] relevance."
  },
  {
    "id": 651,
    "cat": "business",
    "title": "Paid Search: Write ad copy for targeting , highlighting",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Write ad copy for  targeting , highlighting our  while a…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write ad copy for [Your Business] targeting [Your Target Audience], highlighting our [Your Unique Value Proposition] while addressing their key challenge of [challenge]."
  },
  {
    "id": 652,
    "cat": "business",
    "title": "Paid Search: Generate a list of negative keywords to",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Generate a list of negative keywords to exclude for 's paid search cam…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of negative keywords to exclude for [Your Business]'s paid search campaigns, considering our target [Your Target Audience] and their [challenge] we aim to solve."
  },
  {
    "id": 653,
    "cat": "business",
    "title": "Paid Search: Craft a compelling headline and description for",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Craft a compelling headline and description for 's paid search ad, emp…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a compelling headline and description for [Your Business]'s paid search ad, emphasising our [Your Unique Value Proposition] to attract [Your Target Audience]."
  },
  {
    "id": 654,
    "cat": "business",
    "title": "Paid Search: Suggest bid adjustments for 's paid search",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Suggest bid adjustments for 's paid search campaigns based on geograph…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest bid adjustments for [Your Business]'s paid search campaigns based on geographic locations where our target [Your Target Audience] is most concentrated."
  },
  {
    "id": 655,
    "cat": "business",
    "title": "Paid Search: Write ad copy variations for that address",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Write ad copy variations for  that address 's , in…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write ad copy variations for [Your Business] that address [Your Target Audience]'s [challenge], incorporating our [Your Unique Value Proposition] as the solution."
  },
  {
    "id": 656,
    "cat": "business",
    "title": "Paid Search: Generate a list of long-tail keywords for",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Generate a list of long-tail keywords for  to target in paid search, c…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of long-tail keywords for [Your Business] to target in paid search, considering our [Your Unique Value Proposition] and [Your Target Audience]'s search intent."
  },
  {
    "id": 657,
    "cat": "business",
    "title": "Paid Search: Craft ad extensions for 's paid search",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Craft ad extensions for 's paid search campaigns that highlight our <U…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft ad extensions for [Your Business]'s paid search campaigns that highlight our [Your Unique Value Proposition] and provide additional value to [Your Target Audience]."
  },
  {
    "id": 658,
    "cat": "business",
    "title": "Paid Search: Write a responsive search ad for that",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Write a responsive search ad for  that dynamically includes keywords r…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write a responsive search ad for [Your Business] that dynamically includes keywords relevant to [Your Target Audience]'s [challenge]."
  },
  {
    "id": 659,
    "cat": "business",
    "title": "Paid Search: Suggest ad scheduling adjustments for 's paid",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Suggest ad scheduling adjustments for 's paid search campaigns based o…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest ad scheduling adjustments for [Your Business]'s paid search campaigns based on when our target [Your Target Audience] is most likely to be searching."
  },
  {
    "id": 660,
    "cat": "business",
    "title": "Paid Search: Generate ad copy for that creates a",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Generate ad copy for  that creates a sense of urgency for  to…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate ad copy for [Your Business] that creates a sense of urgency for [Your Target Audience] to take action on our [Your Unique Value Proposition]."
  },
  {
    "id": 661,
    "cat": "business",
    "title": "Paid Search: Write a paid search ad for that",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Write a paid search ad for  that addresses a common objection <persona…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write a paid search ad for [Your Business] that addresses a common objection [Your Target Audience] may have, and positions our [Your Unique Value Proposition] as the solution."
  },
  {
    "id": 662,
    "cat": "business",
    "title": "Paid Search: Craft ad copy for that highlights a",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Craft ad copy for  that highlights a recent achievement or award, incr…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft ad copy for [Your Business] that highlights a recent achievement or award, increasing credibility for [Your Target Audience]."
  },
  {
    "id": 663,
    "cat": "business",
    "title": "Paid Search: Generate a list of competitor keywords for",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Generate a list of competitor keywords for  to target in paid search,…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of competitor keywords for [Your Business] to target in paid search, considering our [Your Unique Value Proposition] compared to theirs."
  },
  {
    "id": 664,
    "cat": "business",
    "title": "Paid Search: Write ad copy for that includes a",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Write ad copy for  that includes a strong call-to-action, encouraging…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write ad copy for [Your Business] that includes a strong call-to-action, encouraging [Your Target Audience] to take the next step."
  },
  {
    "id": 665,
    "cat": "business",
    "title": "Paid Search: Suggest landing page optimizations for 's paid",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Suggest landing page optimizations for 's paid search campaigns to bet…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest landing page optimizations for [Your Business]'s paid search campaigns to better address [Your Target Audience]'s [challenge] and showcase our [Your Unique Value Proposition]."
  },
  {
    "id": 666,
    "cat": "business",
    "title": "Paid Search: Craft ad copy for that uses emotional",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Craft ad copy for  that uses emotional triggers to connect with <perso…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft ad copy for [Your Business] that uses emotional triggers to connect with [Your Target Audience]'s pain points and position our [Your Unique Value Proposition] as the solution."
  },
  {
    "id": 667,
    "cat": "business",
    "title": "Paid Search: Generate a list of branded keywords for",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Generate a list of branded keywords for  to bid on in paid search, ens…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of branded keywords for [Your Business] to bid on in paid search, ensuring [Your Target Audience] finds us when searching for our brand."
  },
  {
    "id": 668,
    "cat": "business",
    "title": "Paid Search: Write ad copy variations for that test",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Write ad copy variations for  that test different value propositions r…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write ad copy variations for [Your Business] that test different value propositions related to our [Your Unique Value Proposition]."
  },
  {
    "id": 669,
    "cat": "business",
    "title": "Paid Search: Suggest ad rotation settings for 's paid",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Suggest ad rotation settings for 's paid search campaigns to optimise…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest ad rotation settings for [Your Business]'s paid search campaigns to optimise for clicks or conversions, based on our goals for [Your Target Audience]."
  },
  {
    "id": 670,
    "cat": "business",
    "title": "Paid Search: Craft ad copy for that leverages social",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Craft ad copy for  that leverages social proof, such as customer revie…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft ad copy for [Your Business] that leverages social proof, such as customer reviews or testimonials, to build trust with [Your Target Audience]."
  },
  {
    "id": 671,
    "cat": "business",
    "title": "Paid Search: Generate a list of questions might ask",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Generate a list of questions  might ask related to their , a…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of questions [Your Target Audience] might ask related to their [challenge], and write paid search ad copy for [Your Business] that directly addresses those questions."
  },
  {
    "id": 672,
    "cat": "business",
    "title": "Paid Search: Write an ad copy for that uses",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Write an ad copy for  that uses numbers or statistics to quantify the…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write an ad copy for [Your Business] that uses numbers or statistics to quantify the benefits of our [Your Unique Value Proposition] for [Your Target Audience]."
  },
  {
    "id": 673,
    "cat": "business",
    "title": "Paid Search: Suggest bid adjustments for 's paid search",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Suggest bid adjustments for 's paid search campaigns based on device t…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest bid adjustments for [Your Business]'s paid search campaigns based on device type, considering [Your Target Audience]'s preferred device for searching."
  },
  {
    "id": 674,
    "cat": "business",
    "title": "Paid Search: Craft ad copy variations for that test",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Craft ad copy variations for  that test different calls-to-action, enc…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft ad copy variations for [Your Business] that test different calls-to-action, encouraging [Your Target Audience] to engage with our brand."
  },
  {
    "id": 675,
    "cat": "business",
    "title": "Paid Search: Generate a list of in-market audiences for",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Generate a list of in-market audiences for  to target in paid search,…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of in-market audiences for [Your Business] to target in paid search, based on [Your Target Audience]'s interests and intent."
  },
  {
    "id": 676,
    "cat": "business",
    "title": "Paid Search: Write an ad copy for that addresses",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Write an ad copy for  that addresses 's stage in the buyer's…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write an ad copy for [Your Business] that addresses [Your Target Audience]'s stage in the buyer's journey, tailoring our message and [Your Unique Value Proposition] to their needs."
  },
  {
    "id": 677,
    "cat": "business",
    "title": "Paid Search: Suggest ad extension types for to use",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Suggest ad extension types for  to use in paid search, providing addit…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest ad extension types for [Your Business] to use in paid search, providing additional information and value to [Your Target Audience]."
  },
  {
    "id": 678,
    "cat": "business",
    "title": "Paid Search: Craft ad copy for that highlights a",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Craft ad copy for  that highlights a unique feature or benefit of our…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft ad copy for [Your Business] that highlights a unique feature or benefit of our product/service, setting us apart from competitors for [Your Target Audience]."
  },
  {
    "id": 679,
    "cat": "business",
    "title": "Paid Search: Generate a list of remarketing audiences for",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Generate a list of remarketing audiences for  to target in paid search…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of remarketing audiences for [Your Business] to target in paid search, based on [Your Target Audience]'s previous interactions with our brand."
  },
  {
    "id": 680,
    "cat": "business",
    "title": "Paid Search: Write ad copy variations for that test",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Write ad copy variations for  that test different tones and styles, su…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write ad copy variations for [Your Business] that test different tones and styles, such as informative, humorous, or emotional, to resonate with [Your Target Audience]."
  },
  {
    "id": 681,
    "cat": "business",
    "title": "Paid Search: Suggest bid adjustments for 's paid search",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Suggest bid adjustments for 's paid search campaigns based on the day…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest bid adjustments for [Your Business]'s paid search campaigns based on the day of the week, considering when [Your Target Audience] is most likely to convert."
  },
  {
    "id": 682,
    "cat": "business",
    "title": "Paid Search: Craft ad copy for that addresses a",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Craft ad copy for  that addresses a timely event or trend relevant to…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft ad copy for [Your Business] that addresses a timely event or trend relevant to [Your Target Audience], positioning our [Your Unique Value Proposition] as the solution."
  },
  {
    "id": 683,
    "cat": "business",
    "title": "Paid Search: Generate a list of similar audiences for",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Generate a list of similar audiences for  to target in paid search, ex…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of similar audiences for [Your Business] to target in paid search, expanding our reach to new prospects similar to [Your Target Audience]."
  },
  {
    "id": 684,
    "cat": "business",
    "title": "Paid Search: Write ad copy for that uses scarcity",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Write ad copy for  that uses scarcity tactics, such as limited-time of…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write ad copy for [Your Business] that uses scarcity tactics, such as limited-time offers or low stock alerts, to create urgency for [Your Target Audience]."
  },
  {
    "id": 685,
    "cat": "business",
    "title": "Paid Search: Suggest ad customizers for to use in",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Suggest ad customizers for  to use in paid search, dynamically updatin…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest ad customizers for [Your Business] to use in paid search, dynamically updating ad copy based on [Your Target Audience]'s search query or other factors."
  },
  {
    "id": 686,
    "cat": "business",
    "title": "Paid Search: Craft ad copy variations for that test",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Craft ad copy variations for  that test different display URLs, highli…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft ad copy variations for [Your Business] that test different display URLs, highlighting relevant pages or categories for [Your Target Audience]."
  },
  {
    "id": 687,
    "cat": "business",
    "title": "Paid Search: Generate a list of affinity audiences for",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Generate a list of affinity audiences for  to target in paid search, b…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of affinity audiences for [Your Business] to target in paid search, based on [Your Target Audience]'s interests and lifestyle."
  },
  {
    "id": 688,
    "cat": "business",
    "title": "Paid Search: Write an ad copy for that addresses",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Write an ad copy for  that addresses common myths or misconceptions re…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write an ad copy for [Your Business] that addresses common myths or misconceptions related to our industry, educating [Your Target Audience] and positioning our [Your Unique Value Proposition] as the truth."
  },
  {
    "id": 689,
    "cat": "business",
    "title": "Paid Search: Suggest bid adjustments for 's paid search",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Suggest bid adjustments for 's paid search campaigns based on the time…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest bid adjustments for [Your Business]'s paid search campaigns based on the time of day, considering when [Your Target Audience] is most active and engaged."
  },
  {
    "id": 690,
    "cat": "business",
    "title": "Paid Search: Craft ad copy for that uses storytelling",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Craft ad copy for  that uses storytelling techniques to connect with <…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft ad copy for [Your Business] that uses storytelling techniques to connect with [Your Target Audience] on an emotional level and showcase our [Your Unique Value Proposition]."
  },
  {
    "id": 691,
    "cat": "business",
    "title": "Paid Search: Generate a list of life events for",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Generate a list of life events for  to target in paid search, reaching…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of life events for [Your Business] to target in paid search, reaching [Your Target Audience] during major milestones or transitions."
  },
  {
    "id": 692,
    "cat": "business",
    "title": "Paid Search: Write ad copy variations for that test",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Write ad copy variations for  that test different ad formats, such as…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write ad copy variations for [Your Business] that test different ad formats, such as expanded text ads or responsive search ads, to optimise performance for [Your Target Audience]."
  },
  {
    "id": 693,
    "cat": "business",
    "title": "Paid Search: Suggest ad schedule bid adjustments for 's",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Suggest ad schedule bid adjustments for 's paid search campaigns, allo…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest ad schedule bid adjustments for [Your Business]'s paid search campaigns, allocating more budget to peak performance times for [Your Target Audience]."
  },
  {
    "id": 694,
    "cat": "business",
    "title": "Paid Search: Craft ad copy for that leverages fear",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Craft ad copy for  that leverages fear of missing out (FOMO), encourag…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft ad copy for [Your Business] that leverages fear of missing out (FOMO), encouraging [Your Target Audience] to act now to avoid losing out on our [Your Unique Value Proposition]."
  },
  {
    "id": 695,
    "cat": "business",
    "title": "Paid Search: Generate a list of custom intent audiences",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Generate a list of custom intent audiences for  to target in paid sear…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of custom intent audiences for [Your Business] to target in paid search, reaching [Your Target Audience] based on their recent search behaviour."
  },
  {
    "id": 696,
    "cat": "business",
    "title": "Paid Search: Write an ad copy for that addresses",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Write an ad copy for  that addresses 's common pain points, a…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write an ad copy for [Your Business] that addresses [Your Target Audience]'s common pain points, agitating the problem before presenting our [Your Unique Value Proposition] as the solution."
  },
  {
    "id": 697,
    "cat": "business",
    "title": "Paid Search: Suggest ad rotation settings for 's paid",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Suggest ad rotation settings for 's paid search campaigns, prioritisin…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest ad rotation settings for [Your Business]'s paid search campaigns, prioritising high-performing ads that resonate with [Your Target Audience]."
  },
  {
    "id": 698,
    "cat": "business",
    "title": "Paid Search: Craft ad copy variations for that test",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Craft ad copy variations for  that test different keyword insertion st…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft ad copy variations for [Your Business] that test different keyword insertion strategies, dynamically including [Your Target Audience]'s search query in the ad."
  },
  {
    "id": 699,
    "cat": "business",
    "title": "Paid Search: Generate a list of seasonal or holiday-related",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Generate a list of seasonal or holiday-related keywords for  to target…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of seasonal or holiday-related keywords for [Your Business] to target in paid search, capitalising on increased demand from [Your Target Audience] during these times."
  },
  {
    "id": 700,
    "cat": "business",
    "title": "Paid Search: Write ad copy for that uses inclusive",
    "source": "Paid Search",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on paid search for [Your Business]",
      "A": "Write ad copy for  that uses inclusive language and diverse representa…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write ad copy for [Your Business] that uses inclusive language and diverse representation, ensuring [Your Target Audience] feels welcomed and understood by our brand."
  },
  {
    "id": 701,
    "cat": "social",
    "title": "Google & Meta Ads: As an expert Google Ads specialist, create",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "As an expert Google Ads specialist, create 3 compelling responsive search ad hea…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "As an expert Google Ads specialist, create 3 compelling responsive search ad headlines for [Your Business] that highlight their [Your Unique Value Proposition] and address the key challenges of [Your Target Audience]."
  },
  {
    "id": 702,
    "cat": "social",
    "title": "Google & Meta Ads: Write a persuasive and concise Meta ad",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Write a persuasive and concise Meta ad description for  that speaks di…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write a persuasive and concise Meta ad description for [Your Business] that speaks directly to the needs and pain points of [Your Target Audience]."
  },
  {
    "id": 703,
    "cat": "social",
    "title": "Google & Meta Ads: Generate a list of 10 high-performing long-tail",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Generate a list of 10 high-performing long-tail keywords for  that ali…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of 10 high-performing long-tail keywords for [Your Business] that align with the search intent of [Your Target Audience] and emphasise their [Your Unique Value Proposition]."
  },
  {
    "id": 704,
    "cat": "social",
    "title": "Google & Meta Ads: Craft an engaging and visually appealing Meta",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Craft an engaging and visually appealing Meta carousel ad for  that sh…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft an engaging and visually appealing Meta carousel ad for [Your Business] that showcases their [Your Unique Value Proposition] and offers a solution to the primary challenges faced by [Your Target Audience]."
  },
  {
    "id": 705,
    "cat": "social",
    "title": "Google & Meta Ads: Develop a compelling value proposition for that",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Develop a compelling value proposition for  that sets them apart from…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a compelling value proposition for [Your Business] that sets them apart from competitors and resonates with the unique needs of [Your Target Audience]."
  },
  {
    "id": 706,
    "cat": "social",
    "title": "Google & Meta Ads: Create a Google Ads responsive display ad",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Create a Google Ads responsive display ad that combines eye-catching visuals and…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a Google Ads responsive display ad that combines eye-catching visuals and persuasive copy to promote the [Your Unique Value Proposition] of [Your Business] and capture the attention of [Your Target Audience]."
  },
  {
    "id": 707,
    "cat": "social",
    "title": "Google & Meta Ads: Write a script for a 30-second YouTube",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Write a script for a 30-second YouTube ad for  that addresses the chal…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write a script for a 30-second YouTube ad for [Your Business] that addresses the challenges of [Your Target Audience] and highlights how their [Your Unique Value Proposition] provides a solution."
  },
  {
    "id": 708,
    "cat": "social",
    "title": "Google & Meta Ads: Generate a list of 5 negative keywords",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Generate a list of 5 negative keywords for  to exclude from their Goog…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of 5 negative keywords for [Your Business] to exclude from their Google Ads campaigns, ensuring their ads reach the most relevant audience and avoid wasting budget on unqualified clicks."
  },
  {
    "id": 709,
    "cat": "social",
    "title": "Google & Meta Ads: Craft a persuasive Meta ad headline and",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Craft a persuasive Meta ad headline and description for  that leverage…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a persuasive Meta ad headline and description for [Your Business] that leverages social proof and showcases their [Your Unique Value Proposition] to build trust and credibility with [Your Target Audience]."
  },
  {
    "id": 710,
    "cat": "social",
    "title": "Google & Meta Ads: Develop a compelling offer or promotion for",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Develop a compelling offer or promotion for  that addresses the specif…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a compelling offer or promotion for [Your Business] that addresses the specific pain points of [Your Target Audience] and encourages them to take action."
  },
  {
    "id": 711,
    "cat": "social",
    "title": "Google & Meta Ads: Create a series of 3 Google responsive",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Create a series of 3 Google responsive search ads for  that target dif…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a series of 3 Google responsive search ads for [Your Business] that target different stages of the buyer's journey for [Your Target Audience], from awareness to consideration to decision."
  },
  {
    "id": 712,
    "cat": "social",
    "title": "Google & Meta Ads: Write a Meta ad that highlights the",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Write a Meta ad that highlights the unique features and benefits of  t…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write a Meta ad that highlights the unique features and benefits of [Your Business] that set them apart from competitors and appeal to the specific needs of [Your Target Audience]."
  },
  {
    "id": 713,
    "cat": "social",
    "title": "Google & Meta Ads: Generate a list of 5 high-performing Google",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Generate a list of 5 high-performing Google Ads extensions for  that p…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of 5 high-performing Google Ads extensions for [Your Business] that provide additional value and information to [Your Target Audience], improving click-through rates and conversions."
  },
  {
    "id": 714,
    "cat": "social",
    "title": "Google & Meta Ads: Craft a persuasive Meta ad headline and",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Craft a persuasive Meta ad headline and description for  that creates…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a persuasive Meta ad headline and description for [Your Business] that creates a sense of urgency and encourages [Your Target Audience] to take immediate action."
  },
  {
    "id": 715,
    "cat": "social",
    "title": "Google & Meta Ads: Develop a Google Ads remarketing strategy for",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Develop a Google Ads remarketing strategy for  that targets…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a Google Ads remarketing strategy for [Your Business] that targets [Your Target Audience] who have previously engaged with their website or ads, leveraging their [Your Unique Value Proposition] to bring them back and convert."
  },
  {
    "id": 716,
    "cat": "social",
    "title": "Google & Meta Ads: Write a compelling Meta ad description for",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Write a compelling Meta ad description for  that addresses the most co…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write a compelling Meta ad description for [Your Business] that addresses the most common objections or concerns of [Your Target Audience] and positions their [Your Unique Value Proposition] as the ideal solution."
  },
  {
    "id": 717,
    "cat": "social",
    "title": "Google & Meta Ads: Create a Google Ads display ad that",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Create a Google Ads display ad that showcases the success stories or testimonial…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a Google Ads display ad that showcases the success stories or testimonials of [Your Business]'s satisfied customers, building trust and credibility with [Your Target Audience]."
  },
  {
    "id": 718,
    "cat": "social",
    "title": "Google & Meta Ads: Generate a list of 5 high-performing ad",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Generate a list of 5 high-performing ad placements for  on the Google…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of 5 high-performing ad placements for [Your Business] on the Google Display Network that align with the interests and online behaviour of [Your Target Audience]."
  },
  {
    "id": 719,
    "cat": "social",
    "title": "Google & Meta Ads: Craft a persuasive Meta ad headline and",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Craft a persuasive Meta ad headline and description for  that highligh…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a persuasive Meta ad headline and description for [Your Business] that highlights a limited-time offer or exclusive deal, creating a fear of missing out (FOMO) for [Your Target Audience]."
  },
  {
    "id": 720,
    "cat": "social",
    "title": "Google & Meta Ads: Develop a Google Ads audience targeting strategy",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Develop a Google Ads audience targeting strategy for  that leverages t…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a Google Ads audience targeting strategy for [Your Business] that leverages the demographic, interest, and behavioural data of [Your Target Audience] to reach the most qualified prospects."
  },
  {
    "id": 721,
    "cat": "social",
    "title": "Google & Meta Ads: Write a Meta ad that showcases how",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Write a Meta ad that showcases how  has helped customers overcome the…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write a Meta ad that showcases how [Your Business] has helped customers overcome the same challenges faced by [Your Target Audience], using their [Your Unique Value Proposition] as the key differentiator."
  },
  {
    "id": 722,
    "cat": "social",
    "title": "Google & Meta Ads: Create a Google Ads responsive search ad",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Create a Google Ads responsive search ad that includes a clear and compelling ca…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a Google Ads responsive search ad that includes a clear and compelling call-to-action (CTA) for [Your Target Audience], encouraging them to take the next step with [Your Business]."
  },
  {
    "id": 723,
    "cat": "social",
    "title": "Google & Meta Ads: Generate a list of 5 high-performing ad",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Generate a list of 5 high-performing ad formats for  on Meta, such as…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of 5 high-performing ad formats for [Your Business] on Meta, such as carousel ads, video ads, or collection ads, that best showcase their [Your Unique Value Proposition] and engage [Your Target Audience]."
  },
  {
    "id": 724,
    "cat": "social",
    "title": "Google & Meta Ads: Craft a persuasive Meta ad headline and",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Craft a persuasive Meta ad headline and description for  that leverage…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a persuasive Meta ad headline and description for [Your Business] that leverages the power of scarcity and exclusivity to drive action from [Your Target Audience]."
  },
  {
    "id": 725,
    "cat": "social",
    "title": "Google & Meta Ads: Develop a Google Ads bidding strategy for",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Develop a Google Ads bidding strategy for  that optimises for their ke…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a Google Ads bidding strategy for [Your Business] that optimises for their key performance indicators (KPIs) and ensures they are reaching [Your Target Audience] at the right cost per acquisition (CPA)."
  },
  {
    "id": 726,
    "cat": "social",
    "title": "Google & Meta Ads: Write a Meta ad that highlights the",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Write a Meta ad that highlights the unique value proposition of  and h…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write a Meta ad that highlights the unique value proposition of [Your Business] and how it directly addresses the pain points and challenges of [Your Target Audience]."
  },
  {
    "id": 727,
    "cat": "social",
    "title": "Google & Meta Ads: Create a Google Ads responsive display ad",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Create a Google Ads responsive display ad that includes a strong emotional appea…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a Google Ads responsive display ad that includes a strong emotional appeal, connecting with [Your Target Audience] on a deeper level and showcasing how [Your Business] can improve their lives."
  },
  {
    "id": 728,
    "cat": "social",
    "title": "Google & Meta Ads: Generate a list of 5 high-performing ad",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Generate a list of 5 high-performing ad copy variations for  that emph…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of 5 high-performing ad copy variations for [Your Business] that emphasise different aspects of their [Your Unique Value Proposition] and resonate with the unique needs and preferences of [Your Target Audience]."
  },
  {
    "id": 729,
    "cat": "social",
    "title": "Google & Meta Ads: Craft a persuasive Meta ad headline and",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Craft a persuasive Meta ad headline and description for  that uses soc…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a persuasive Meta ad headline and description for [Your Business] that uses social proof, such as customer ratings or industry awards, to build trust and credibility with [Your Target Audience]."
  },
  {
    "id": 730,
    "cat": "social",
    "title": "Google & Meta Ads: Develop a Google Ads geo-targeting strategy for",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Develop a Google Ads geo-targeting strategy for  that reaches <persona…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a Google Ads geo-targeting strategy for [Your Business] that reaches [Your Target Audience] in specific locations where they are most likely to convert, based on factors such as demographics or local search trends."
  },
  {
    "id": 731,
    "cat": "social",
    "title": "Google & Meta Ads: Write a Meta ad that addresses the",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Write a Meta ad that addresses the most common questions or concerns of <persona…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write a Meta ad that addresses the most common questions or concerns of [Your Target Audience] about [Your Business]'s products or services, using their [Your Unique Value Proposition] to provide clear and compelling answers."
  },
  {
    "id": 732,
    "cat": "social",
    "title": "Google & Meta Ads: Create a Google Ads responsive search ad",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Create a Google Ads responsive search ad that includes a strong value propositio…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a Google Ads responsive search ad that includes a strong value proposition in the headline, highlighting how [Your Business] offers a superior solution to the challenges faced by [Your Target Audience]."
  },
  {
    "id": 733,
    "cat": "social",
    "title": "Google & Meta Ads: Generate a list of 5 high-performing ad",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Generate a list of 5 high-performing ad extensions for  on Meta, such…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of 5 high-performing ad extensions for [Your Business] on Meta, such as call-to-action buttons or instant experiences, that provide additional value and engagement opportunities for [Your Target Audience]."
  },
  {
    "id": 734,
    "cat": "social",
    "title": "Google & Meta Ads: Craft a persuasive Meta ad headline and",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Craft a persuasive Meta ad headline and description for  that leverage…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a persuasive Meta ad headline and description for [Your Business] that leverages the power of curiosity and intrigue to capture the attention of [Your Target Audience] and encourage them to learn more."
  },
  {
    "id": 735,
    "cat": "social",
    "title": "Google & Meta Ads: Develop a Google Ads remarketing strategy for",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Develop a Google Ads remarketing strategy for  that targets…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a Google Ads remarketing strategy for [Your Business] that targets [Your Target Audience] who have abandoned their shopping cart or shown high purchase intent, using their [Your Unique Value Proposition] to bring them back and convert."
  },
  {
    "id": 736,
    "cat": "social",
    "title": "Google & Meta Ads: Write a Meta ad that showcases the",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Write a Meta ad that showcases the unique brand personality and values of <busin…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write a Meta ad that showcases the unique brand personality and values of [Your Business], connecting with [Your Target Audience] on an emotional level and differentiating them from competitors."
  },
  {
    "id": 737,
    "cat": "social",
    "title": "Google & Meta Ads: Create a Google Ads display ad that",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Create a Google Ads display ad that includes a clear and compelling unique selli…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a Google Ads display ad that includes a clear and compelling unique selling proposition (USP) for [Your Business], highlighting how they solve the specific challenges faced by [Your Target Audience]."
  },
  {
    "id": 738,
    "cat": "social",
    "title": "Google & Meta Ads: Generate a list of 5 high-performing long-tail",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Generate a list of 5 high-performing long-tail keywords for  that alig…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of 5 high-performing long-tail keywords for [Your Business] that align with the specific pain points and search intent of [Your Target Audience], ensuring their ads reach the most qualified prospects."
  },
  {
    "id": 739,
    "cat": "social",
    "title": "Google & Meta Ads: Craft a persuasive Meta ad headline and",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Craft a persuasive Meta ad headline and description for  that leverage…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a persuasive Meta ad headline and description for [Your Business] that leverages the power of social proof and user-generated content (UGC) to build trust and credibility with [Your Target Audience]."
  },
  {
    "id": 740,
    "cat": "social",
    "title": "Google & Meta Ads: Develop a Google Ads audience targeting strategy",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Develop a Google Ads audience targeting strategy for  that leverages c…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a Google Ads audience targeting strategy for [Your Business] that leverages custom affinity audiences based on the interests, behaviours, and demographics of [Your Target Audience]."
  },
  {
    "id": 741,
    "cat": "social",
    "title": "Google & Meta Ads: Write a Meta ad that highlights a",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Write a Meta ad that highlights a success story or case study of how…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write a Meta ad that highlights a success story or case study of how [Your Business] has helped a customer similar to [Your Target Audience] overcome their challenges using their unique [Your Unique Value Proposition]."
  },
  {
    "id": 742,
    "cat": "social",
    "title": "Google & Meta Ads: Create a Google Ads responsive search ad",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Create a Google Ads responsive search ad that includes a clear and compelling ca…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a Google Ads responsive search ad that includes a clear and compelling call-to-value in the description, emphasising the specific benefits [Your Target Audience] will experience by choosing [Your Business]."
  },
  {
    "id": 743,
    "cat": "social",
    "title": "Google & Meta Ads: Generate a list of 5 high-performing ad",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Generate a list of 5 high-performing ad placements for  on Meta, such…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of 5 high-performing ad placements for [Your Business] on Meta, such as Instagram Stories or Facebook Marketplace, that align with the online behaviour and preferences of [Your Target Audience]."
  },
  {
    "id": 744,
    "cat": "social",
    "title": "Google & Meta Ads: Craft a persuasive Meta ad headline and",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Craft a persuasive Meta ad headline and description for  that uses sca…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a persuasive Meta ad headline and description for [Your Business] that uses scarcity and urgency tactics, such as limited-time offers or low stock alerts, to drive immediate action from [Your Target Audience]."
  },
  {
    "id": 745,
    "cat": "social",
    "title": "Google & Meta Ads: Develop a Google Ads bidding strategy for",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Develop a Google Ads bidding strategy for  that leverages automated bi…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a Google Ads bidding strategy for [Your Business] that leverages automated bidding techniques, such as Target CPA or Maximise Conversions, to optimise ad performance and reach [Your Target Audience] at the right cost."
  },
  {
    "id": 746,
    "cat": "social",
    "title": "Google & Meta Ads: Write a Meta ad that addresses the",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Write a Meta ad that addresses the most common barriers to purchase for <persona…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Write a Meta ad that addresses the most common barriers to purchase for [Your Target Audience] when considering [Your Business]'s products or services, using their [Your Unique Value Proposition] to overcome objections and build confidence."
  },
  {
    "id": 747,
    "cat": "social",
    "title": "Google & Meta Ads: Create a Google Ads responsive display ad",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Create a Google Ads responsive display ad that includes eye-catching visuals and…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a Google Ads responsive display ad that includes eye-catching visuals and compelling copy, showcasing the unique value proposition of [Your Business] and capturing the attention of [Your Target Audience]."
  },
  {
    "id": 748,
    "cat": "social",
    "title": "Google & Meta Ads: Generate a list of 5 high-performing negative",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Generate a list of 5 high-performing negative keywords for  to exclude…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of 5 high-performing negative keywords for [Your Business] to exclude from their Meta ad campaigns, ensuring their ads reach the most relevant audience and avoid wasting budget on unqualified impressions."
  },
  {
    "id": 749,
    "cat": "social",
    "title": "Google & Meta Ads: Craft a persuasive Meta ad headline and",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Craft a persuasive Meta ad headline and description for  that leverage…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a persuasive Meta ad headline and description for [Your Business] that leverages the power of storytelling to connect with [Your Target Audience] on an emotional level and showcase how their [Your Unique Value Proposition] can transform their lives."
  },
  {
    "id": 750,
    "cat": "social",
    "title": "Google & Meta Ads: Develop a Google Ads remarketing strategy for",
    "source": "Google & Meta Ads",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on google & meta ads for [Your Business]",
      "A": "Develop a Google Ads remarketing strategy for  that targets…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a Google Ads remarketing strategy for [Your Business] that targets [Your Target Audience] who have engaged with their content or website, using their [Your Unique Value Proposition] to nurture them through the sales funnel and drive conversions."
  },
  {
    "id": 751,
    "cat": "social",
    "title": "Influencer Strategy: Create an influencer marketing campaign plan for",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Create an influencer marketing campaign plan for  that targets <person…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create an influencer marketing campaign plan for [Your Business] that targets [Your Target Audience] and highlights our [Your Unique Value Proposition], while addressing the challenge of [challenge]."
  },
  {
    "id": 752,
    "cat": "social",
    "title": "Influencer Strategy: Develop a list of 10 micro-influencers in",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Develop a list of 10 micro-influencers in the  industry whose audience…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a list of 10 micro-influencers in the [Your Business] industry whose audience aligns with our [Your Target Audience] and can effectively communicate our [Your Unique Value Proposition]."
  },
  {
    "id": 753,
    "cat": "social",
    "title": "Influencer Strategy: Brainstorm 5 creative collaboration ideas between and",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Brainstorm 5 creative collaboration ideas between  and influencers tha…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Brainstorm 5 creative collaboration ideas between [Your Business] and influencers that will engage [Your Target Audience] and make our [Your Unique Value Proposition] stand out."
  },
  {
    "id": 754,
    "cat": "social",
    "title": "Influencer Strategy: Outline a step-by-step process for identifying and",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Outline a step-by-step process for identifying and vetting influencers for <busi…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Outline a step-by-step process for identifying and vetting influencers for [Your Business] who can authentically promote our [Your Unique Value Proposition] to [Your Target Audience]."
  },
  {
    "id": 755,
    "cat": "social",
    "title": "Influencer Strategy: Suggest 3 key performance indicators (KPIs) to",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Suggest 3 key performance indicators (KPIs) to measure the success of our influe…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest 3 key performance indicators (KPIs) to measure the success of our influencer marketing efforts for [Your Business], considering our [Your Unique Value Proposition] and the behaviours of [Your Target Audience]."
  },
  {
    "id": 756,
    "cat": "social",
    "title": "Influencer Strategy: Draft an outreach email template for potential",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Draft an outreach email template for potential influencer partners, emphasising…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Draft an outreach email template for potential influencer partners, emphasising how a collaboration with [Your Business] and its [Your Unique Value Proposition] would benefit their audience [Your Target Audience]."
  },
  {
    "id": 757,
    "cat": "social",
    "title": "Influencer Strategy: Create a content calendar for influencer partnerships",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Create a content calendar for influencer partnerships that aligns with <business…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a content calendar for influencer partnerships that aligns with [Your Business] marketing goals and [Your Target Audience] interests, while showcasing our [Your Unique Value Proposition]."
  },
  {
    "id": 758,
    "cat": "social",
    "title": "Influencer Strategy: Develop a budget proposal for an influencer",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Develop a budget proposal for an influencer marketing campaign for , a…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a budget proposal for an influencer marketing campaign for [Your Business], allocating resources to effectively reach [Your Target Audience] and highlight our [Your Unique Value Proposition], despite [challenge]."
  },
  {
    "id": 759,
    "cat": "social",
    "title": "Influencer Strategy: Identify 5 potential risks and challenges in",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Identify 5 potential risks and challenges in implementing an influencer strategy…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Identify 5 potential risks and challenges in implementing an influencer strategy for [Your Business], given our [Your Unique Value Proposition] and target [Your Target Audience], and suggest mitigation strategies."
  },
  {
    "id": 760,
    "cat": "social",
    "title": "Influencer Strategy: Propose 3 ways to foster long-term relationships",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Propose 3 ways to foster long-term relationships with influencers that go beyond…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Propose 3 ways to foster long-term relationships with influencers that go beyond one-off collaborations, strengthening [Your Business] brand affinity among [Your Target Audience]."
  },
  {
    "id": 761,
    "cat": "social",
    "title": "Influencer Strategy: Suggest 5 types of content (e.g., tutorials",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Suggest 5 types of content (e.g., tutorials, reviews, etc.) that influencers cou…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest 5 types of content (e.g., tutorials, reviews, etc.) that influencers could create to showcase [Your Business] [Your Unique Value Proposition] and engage [Your Target Audience]."
  },
  {
    "id": 762,
    "cat": "social",
    "title": "Influencer Strategy: Develop a plan for leveraging user-generated content",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Develop a plan for leveraging user-generated content (UGC) from influencer campa…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a plan for leveraging user-generated content (UGC) from influencer campaigns to further promote [Your Business] and its [Your Unique Value Proposition] to [Your Target Audience]."
  },
  {
    "id": 763,
    "cat": "social",
    "title": "Influencer Strategy: Identify 3 potential influencer marketing platforms or",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Identify 3 potential influencer marketing platforms or tools that could help <bu…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Identify 3 potential influencer marketing platforms or tools that could help [Your Business] streamline campaign management and overcome [challenge]."
  },
  {
    "id": 764,
    "cat": "social",
    "title": "Influencer Strategy: Brainstorm 5 ways to incentivize influencers to",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Brainstorm 5 ways to incentivize influencers to create high-quality, engaging co…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Brainstorm 5 ways to incentivize influencers to create high-quality, engaging content that effectively promotes [Your Business] [Your Unique Value Proposition] to [Your Target Audience]."
  },
  {
    "id": 765,
    "cat": "social",
    "title": "Influencer Strategy: Outline a strategy for using influencer marketing",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Outline a strategy for using influencer marketing to differentiate  fr…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Outline a strategy for using influencer marketing to differentiate [Your Business] from competitors and highlight our unique [Your Unique Value Proposition] to capture [Your Target Audience] attention."
  },
  {
    "id": 766,
    "cat": "social",
    "title": "Influencer Strategy: Propose 3 tactics for aligning influencer content",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Propose 3 tactics for aligning influencer content with  brand voice an…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Propose 3 tactics for aligning influencer content with [Your Business] brand voice and messaging, ensuring consistency in communicating our [Your Unique Value Proposition] to [Your Target Audience]."
  },
  {
    "id": 767,
    "cat": "social",
    "title": "Influencer Strategy: Develop a plan for monitoring and responding",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Develop a plan for monitoring and responding to audience engagement on influence…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a plan for monitoring and responding to audience engagement on influencer content related to [Your Business], fostering a positive brand image among [Your Target Audience]."
  },
  {
    "id": 768,
    "cat": "social",
    "title": "Influencer Strategy: Identify 5 key traits or qualities to",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Identify 5 key traits or qualities to look for when selecting influencers to rep…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Identify 5 key traits or qualities to look for when selecting influencers to represent [Your Business] and its [Your Unique Value Proposition], based on the preferences and behaviours of [Your Target Audience]."
  },
  {
    "id": 769,
    "cat": "social",
    "title": "Influencer Strategy: Suggest 3 ways to create a seamless",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Suggest 3 ways to create a seamless customer experience from influencer content…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest 3 ways to create a seamless customer experience from influencer content to [Your Business] owned channels, reducing friction for [Your Target Audience] to engage with our brand."
  },
  {
    "id": 770,
    "cat": "social",
    "title": "Influencer Strategy: Draft a brief for influencers outlining campaign",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Draft a brief for influencers outlining  campaign goals, , and ke…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Draft a brief for influencers outlining [Your Business] campaign goals, [Your Unique Value Proposition], and key messaging points to effectively communicate to [Your Target Audience]."
  },
  {
    "id": 771,
    "cat": "social",
    "title": "Influencer Strategy: Propose a strategy for using influencer marketing",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Propose a strategy for using influencer marketing to gather valuable insights an…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Propose a strategy for using influencer marketing to gather valuable insights and feedback from [Your Target Audience] about [Your Business] products or services."
  },
  {
    "id": 772,
    "cat": "social",
    "title": "Influencer Strategy: Identify 3 potential challenges in measuring the",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Identify 3 potential challenges in measuring the ROI of influencer marketing for…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Identify 3 potential challenges in measuring the ROI of influencer marketing for [Your Business] and suggest ways to attribute sales and conversions to influencer content."
  },
  {
    "id": 773,
    "cat": "social",
    "title": "Influencer Strategy: Brainstorm 5 creative ways to repurpose influencer-generated",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Brainstorm 5 creative ways to repurpose influencer-generated content across <bus…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Brainstorm 5 creative ways to repurpose influencer-generated content across [Your Business] owned media channels to maximise reach and engagement among [Your Target Audience]."
  },
  {
    "id": 774,
    "cat": "social",
    "title": "Influencer Strategy: Develop a plan for using influencer partnerships",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Develop a plan for using influencer partnerships to drive traffic to…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a plan for using influencer partnerships to drive traffic to [Your Business] website or landing pages, encouraging [Your Target Audience] to take desired actions."
  },
  {
    "id": 775,
    "cat": "social",
    "title": "Influencer Strategy: Suggest 3 tactics for leveraging influencer marketing",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Suggest 3 tactics for leveraging influencer marketing to boost  search…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest 3 tactics for leveraging influencer marketing to boost [Your Business] search engine rankings and organic visibility for keywords relevant to [personal] interests."
  },
  {
    "id": 776,
    "cat": "social",
    "title": "Influencer Strategy: Outline a strategy for using influencer collaborations",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Outline a strategy for using influencer collaborations to increase  so…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Outline a strategy for using influencer collaborations to increase [Your Business] social media following and engagement among [Your Target Audience]."
  },
  {
    "id": 777,
    "cat": "social",
    "title": "Influencer Strategy: Propose 5 ways to use influencer marketing",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Propose 5 ways to use influencer marketing to educate  about…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Propose 5 ways to use influencer marketing to educate [Your Target Audience] about [Your Business] [Your Unique Value Proposition] and unique value proposition."
  },
  {
    "id": 778,
    "cat": "social",
    "title": "Influencer Strategy: Identify 3 potential risks of partnering with",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Identify 3 potential risks of partnering with influencers who may not align with…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Identify 3 potential risks of partnering with influencers who may not align with [Your Business] values or brand image, and suggest ways to mitigate these risks."
  },
  {
    "id": 779,
    "cat": "social",
    "title": "Influencer Strategy: Brainstorm 5 ideas for using influencer marketing",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Brainstorm 5 ideas for using influencer marketing to drive user-generated conten…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Brainstorm 5 ideas for using influencer marketing to drive user-generated content (UGC) from [Your Target Audience], showcasing their experiences with [Your Business] products or services."
  },
  {
    "id": 780,
    "cat": "social",
    "title": "Influencer Strategy: Develop a plan for using influencer partnerships",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Develop a plan for using influencer partnerships to gather testimonials and case…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a plan for using influencer partnerships to gather testimonials and case studies from satisfied customers within [Your Target Audience] segment."
  },
  {
    "id": 781,
    "cat": "social",
    "title": "Influencer Strategy: Suggest 3 ways to leverage influencer marketing",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Suggest 3 ways to leverage influencer marketing to increase  email sub…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest 3 ways to leverage influencer marketing to increase [Your Business] email subscriber list, targeting [Your Target Audience] with relevant content and offers."
  },
  {
    "id": 782,
    "cat": "social",
    "title": "Influencer Strategy: Outline a strategy for using influencer collaborations",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Outline a strategy for using influencer collaborations to drive mobile app downl…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Outline a strategy for using influencer collaborations to drive mobile app downloads or engagement among [Your Target Audience], if relevant to [Your Business]."
  },
  {
    "id": 783,
    "cat": "social",
    "title": "Influencer Strategy: Propose 5 ideas for using influencer marketing",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Propose 5 ideas for using influencer marketing to promote  events, web…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Propose 5 ideas for using influencer marketing to promote [Your Business] events, webinars, or other brand experiences to [Your Target Audience]."
  },
  {
    "id": 784,
    "cat": "social",
    "title": "Influencer Strategy: Identify 3 key metrics to track for",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Identify 3 key metrics to track for measuring the success of influencer partners…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Identify 3 key metrics to track for measuring the success of influencer partnerships in driving [Your Business] brand awareness and consideration among [Your Target Audience]."
  },
  {
    "id": 785,
    "cat": "social",
    "title": "Influencer Strategy: Brainstorm 5 ways to use influencer marketing",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Brainstorm 5 ways to use influencer marketing to showcase  company cul…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Brainstorm 5 ways to use influencer marketing to showcase [Your Business] company culture and values, building trust and affinity with [Your Target Audience]."
  },
  {
    "id": 786,
    "cat": "social",
    "title": "Influencer Strategy: Develop a plan for leveraging influencer partnerships",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Develop a plan for leveraging influencer partnerships to gather market research…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a plan for leveraging influencer partnerships to gather market research and insights about [Your Target Audience] preferences, pain points, and behaviours."
  },
  {
    "id": 787,
    "cat": "social",
    "title": "Influencer Strategy: Suggest 3 tactics for using influencer marketing",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Suggest 3 tactics for using influencer marketing to drive sales and conversions…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest 3 tactics for using influencer marketing to drive sales and conversions for [Your Business] products or services among [Your Target Audience]."
  },
  {
    "id": 788,
    "cat": "social",
    "title": "Influencer Strategy: Outline a strategy for using influencer collaborations",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Outline a strategy for using influencer collaborations to promote  con…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Outline a strategy for using influencer collaborations to promote [Your Business] content marketing efforts, amplifying reach and engagement among [Your Target Audience]."
  },
  {
    "id": 789,
    "cat": "social",
    "title": "Influencer Strategy: Propose 5 ideas for using influencer marketing",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Propose 5 ideas for using influencer marketing to showcase  thought le…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Propose 5 ideas for using influencer marketing to showcase [Your Business] thought leadership and expertise within the industry, building credibility with [Your Target Audience]."
  },
  {
    "id": 790,
    "cat": "social",
    "title": "Influencer Strategy: Identify 3 potential challenges in scaling influencer",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Identify 3 potential challenges in scaling influencer marketing efforts for <bus…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Identify 3 potential challenges in scaling influencer marketing efforts for [Your Business] while maintaining authenticity and alignment with [Your Unique Value Proposition], and suggest solutions."
  },
  {
    "id": 791,
    "cat": "social",
    "title": "Influencer Strategy: Brainstorm 5 ways to use influencer partnerships",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Brainstorm 5 ways to use influencer partnerships to drive word-of-mouth marketin…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Brainstorm 5 ways to use influencer partnerships to drive word-of-mouth marketing and referrals for [Your Business] among [Your Target Audience] networks."
  },
  {
    "id": 792,
    "cat": "social",
    "title": "Influencer Strategy: Develop a plan for using influencer marketing",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Develop a plan for using influencer marketing to support  product laun…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a plan for using influencer marketing to support [Your Business] product launches or feature releases, generating buzz and excitement among [Your Target Audience]."
  },
  {
    "id": 793,
    "cat": "social",
    "title": "Influencer Strategy: Suggest 3 tactics for leveraging influencer collaborations",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Suggest 3 tactics for leveraging influencer collaborations to gather user feedba…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest 3 tactics for leveraging influencer collaborations to gather user feedback and insights for [Your Business] product development and improvement."
  },
  {
    "id": 794,
    "cat": "social",
    "title": "Influencer Strategy: Outline a strategy for using influencer marketing",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Outline a strategy for using influencer marketing to drive engagement and partic…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Outline a strategy for using influencer marketing to drive engagement and participation in [Your Business] social media contests or giveaways targeting [Your Target Audience]."
  },
  {
    "id": 795,
    "cat": "social",
    "title": "Influencer Strategy: Propose 5 ideas for using influencer partnerships",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Propose 5 ideas for using influencer partnerships to create exclusive, behind-th…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Propose 5 ideas for using influencer partnerships to create exclusive, behind-the-scenes content that gives [Your Target Audience] an inside look at [Your Business]."
  },
  {
    "id": 796,
    "cat": "social",
    "title": "Influencer Strategy: Identify 3 key considerations for developing influencer",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Identify 3 key considerations for developing influencer contracts and agreements…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Identify 3 key considerations for developing influencer contracts and agreements that protect [Your Business] interests and ensure successful collaborations."
  },
  {
    "id": 797,
    "cat": "social",
    "title": "Influencer Strategy: Brainstorm 5 ways to use influencer marketing",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Brainstorm 5 ways to use influencer marketing to drive  engagement and…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Brainstorm 5 ways to use influencer marketing to drive [Your Target Audience] engagement and participation in [Your Business] loyalty or rewards programs."
  },
  {
    "id": 798,
    "cat": "social",
    "title": "Influencer Strategy: Develop a plan for using influencer partnerships",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Develop a plan for using influencer partnerships to showcase  corporat…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a plan for using influencer partnerships to showcase [Your Business] corporate social responsibility (CSR) initiatives and build goodwill among [Your Target Audience]."
  },
  {
    "id": 799,
    "cat": "social",
    "title": "Influencer Strategy: Suggest 3 tactics for leveraging influencer marketing",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Suggest 3 tactics for leveraging influencer marketing to drive  attenda…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest 3 tactics for leveraging influencer marketing to drive [Your Target Audience] attendance and engagement at [Your Business] trade shows, conferences, or industry events."
  },
  {
    "id": 800,
    "cat": "social",
    "title": "Influencer Strategy: Outline a strategy for using influencer collaborations",
    "source": "Influencer Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "grok"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on influencer strategy for [Your Business]",
      "A": "Outline a strategy for using influencer collaborations to create co-branded cont…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Outline a strategy for using influencer collaborations to create co-branded content or products that appeal to [Your Target Audience] and align with [Your Business] [Your Unique Value Proposition]."
  },
  {
    "id": 801,
    "cat": "creative",
    "title": "Brand Visual Creation: Create a logo for that captures the",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Create a logo for  that captures the essence of  and communic…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a logo for [Your Business] that captures the essence of [Your Target Audience] and communicates [Your Unique Value Proposition] in a simple yet memorable design."
  },
  {
    "id": 802,
    "cat": "creative",
    "title": "Brand Visual Creation: Design a colour palette for that resonates",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Design a colour palette for  that resonates with , sets the r…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a colour palette for [Your Business] that resonates with [Your Target Audience], sets the right mood and tone, and helps address [Your Key Challenges] in standing out from competitors."
  },
  {
    "id": 803,
    "cat": "creative",
    "title": "Brand Visual Creation: Develop a typography system for that aligns",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Develop a typography system for  that aligns with , enhances…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a typography system for [Your Business] that aligns with [Your Target Audience], enhances readability across different media, and effectively communicates [Your Unique Value Proposition]."
  },
  {
    "id": 804,
    "cat": "creative",
    "title": "Brand Visual Creation: Create a series of illustrations for that",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Create a series of illustrations for  that engages , simplifi…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a series of illustrations for [Your Business] that engages [Your Target Audience], simplifies complex [Your Unique Value Proposition], and tackles [Your Key Challenges] in conveying brand messages."
  },
  {
    "id": 805,
    "cat": "creative",
    "title": "Brand Visual Creation: Design an icon set for that appeals",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Design an icon set for  that appeals to , complements the ove…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design an icon set for [Your Business] that appeals to [Your Target Audience], complements the overall brand identity, and helps overcome [Your Key Challenges] in user navigation."
  },
  {
    "id": 806,
    "cat": "creative",
    "title": "Brand Visual Creation: Produce a brand photography style guide for",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Produce a brand photography style guide for  that resonates with <pers…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Produce a brand photography style guide for [Your Business] that resonates with [Your Target Audience] and showcases [Your Unique Value Proposition] through compelling visual storytelling."
  },
  {
    "id": 807,
    "cat": "creative",
    "title": "Brand Visual Creation: Create a series of social media graphics",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Create a series of social media graphics for  that grabs the attention…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a series of social media graphics for [Your Business] that grabs the attention of [Your Target Audience] and effectively communicates [Your Unique Value Proposition] in a scroll-stopping format."
  },
  {
    "id": 808,
    "cat": "creative",
    "title": "Brand Visual Creation: Design a website layout for that provides",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Design a website layout for  that provides an intuitive user experienc…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a website layout for [Your Business] that provides an intuitive user experience for [Your Target Audience] and prominently features [Your Unique Value Proposition] on key pages."
  },
  {
    "id": 809,
    "cat": "creative",
    "title": "Brand Visual Creation: Develop a packaging design system for that",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Develop a packaging design system for  that appeals to , clea…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a packaging design system for [Your Business] that appeals to [Your Target Audience], clearly communicates [Your Unique Value Proposition], and addresses [Your Key Challenges] in product differentiation."
  },
  {
    "id": 810,
    "cat": "creative",
    "title": "Brand Visual Creation: Create a set of branded illustrations for",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Create a set of branded illustrations for  that engages  and…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a set of branded illustrations for [Your Business] that engages [Your Target Audience] and simplifies complex [Your Unique Value Proposition] in a visually appealing way."
  },
  {
    "id": 811,
    "cat": "creative",
    "title": "Brand Visual Creation: Design an email newsletter template for that",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Design an email newsletter template for  that resonates with…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design an email newsletter template for [Your Business] that resonates with [Your Target Audience], effectively showcases [Your Unique Value Proposition], and encourages click-throughs."
  },
  {
    "id": 812,
    "cat": "creative",
    "title": "Brand Visual Creation: Produce a series of infographics for that",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Produce a series of infographics for  that breaks down  in an eas…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Produce a series of infographics for [Your Business] that breaks down [Your Unique Value Proposition] in an easily digestible format for [Your Target Audience]."
  },
  {
    "id": 813,
    "cat": "creative",
    "title": "Brand Visual Creation: Create a set of custom icons for",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Create a set of custom icons for  that enhances the user experience fo…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a set of custom icons for [Your Business] that enhances the user experience for [Your Target Audience] and helps tackle [Your Key Challenges] in website navigation."
  },
  {
    "id": 814,
    "cat": "creative",
    "title": "Brand Visual Creation: Design a series of branded GIFs for",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Design a series of branded GIFs for  that captures the attention of <p…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a series of branded GIFs for [Your Business] that captures the attention of [Your Target Audience] and communicates [Your Unique Value Proposition] in an engaging, animated format."
  },
  {
    "id": 815,
    "cat": "creative",
    "title": "Brand Visual Creation: Develop a set of product mockups for",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Develop a set of product mockups for  that appeals to  and sh…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a set of product mockups for [Your Business] that appeals to [Your Target Audience] and showcases [Your Unique Value Proposition] in realistic, lifestyle settings."
  },
  {
    "id": 816,
    "cat": "creative",
    "title": "Brand Visual Creation: Create a brand mascot for that resonates",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Create a brand mascot for  that resonates with , embodies <US…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a brand mascot for [Your Business] that resonates with [Your Target Audience], embodies [Your Unique Value Proposition], and helps address [Your Key Challenges] in brand recognition."
  },
  {
    "id": 817,
    "cat": "creative",
    "title": "Brand Visual Creation: Design a set of branded stickers for",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Design a set of branded stickers for  that appeals to  and ef…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a set of branded stickers for [Your Business] that appeals to [Your Target Audience] and effectively communicates [Your Unique Value Proposition] in a compact, shareable format."
  },
  {
    "id": 818,
    "cat": "creative",
    "title": "Brand Visual Creation: Produce a series of branded videos for",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Produce a series of branded videos for  that engages , showca…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Produce a series of branded videos for [Your Business] that engages [Your Target Audience], showcases [Your Unique Value Proposition], and tackles [Your Key Challenges] in conveying complex brand messages."
  },
  {
    "id": 819,
    "cat": "creative",
    "title": "Brand Visual Creation: Create a set of branded wallpapers for",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Create a set of branded wallpapers for  that resonates with…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a set of branded wallpapers for [Your Business] that resonates with [Your Target Audience] and subtly reinforces [Your Unique Value Proposition] on their devices."
  },
  {
    "id": 820,
    "cat": "creative",
    "title": "Brand Visual Creation: Design a series of print ads for",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Design a series of print ads for  that grabs the attention of <persona…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a series of print ads for [Your Business] that grabs the attention of [Your Target Audience], effectively communicates [Your Unique Value Proposition], and stands out from competitors."
  },
  {
    "id": 821,
    "cat": "creative",
    "title": "Brand Visual Creation: Develop a set of branded social media",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Develop a set of branded social media templates for  that maintains co…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a set of branded social media templates for [Your Business] that maintains consistency, appeals to [Your Target Audience], and simplifies the content creation process."
  },
  {
    "id": 822,
    "cat": "creative",
    "title": "Brand Visual Creation: Create a series of branded illustrations for",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Create a series of branded illustrations for  that simplifies complex…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a series of branded illustrations for [Your Business] that simplifies complex [Your Unique Value Proposition] and engages [Your Target Audience] across different touchpoints."
  },
  {
    "id": 823,
    "cat": "creative",
    "title": "Brand Visual Creation: Design a set of branded presentation templates",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Design a set of branded presentation templates for  that resonates wit…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a set of branded presentation templates for [Your Business] that resonates with [Your Target Audience], effectively communicates [Your Unique Value Proposition], and enhances professionalism."
  },
  {
    "id": 824,
    "cat": "creative",
    "title": "Brand Visual Creation: Produce a series of branded motion graphics",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Produce a series of branded motion graphics for  that captures the att…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Produce a series of branded motion graphics for [Your Business] that captures the attention of [Your Target Audience] and showcases [Your Unique Value Proposition] in a dynamic, engaging way."
  },
  {
    "id": 825,
    "cat": "creative",
    "title": "Brand Visual Creation: Create a set of branded icons for",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Create a set of branded icons for  that enhances the user experience f…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a set of branded icons for [Your Business] that enhances the user experience for [Your Target Audience] and helps tackle [Your Key Challenges] in mobile app navigation."
  },
  {
    "id": 826,
    "cat": "creative",
    "title": "Brand Visual Creation: Design a series of branded t-shirt designs",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Design a series of branded t-shirt designs for  that appeals to <perso…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a series of branded t-shirt designs for [Your Business] that appeals to [Your Target Audience] and effectively communicates [Your Unique Value Proposition] in a wearable format."
  },
  {
    "id": 827,
    "cat": "creative",
    "title": "Brand Visual Creation: Develop a set of branded vehicle wraps",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Develop a set of branded vehicle wraps for  that grabs the attention o…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a set of branded vehicle wraps for [Your Business] that grabs the attention of [Your Target Audience] and prominently showcases [Your Unique Value Proposition] on the go."
  },
  {
    "id": 828,
    "cat": "creative",
    "title": "Brand Visual Creation: Create a series of branded billboards for",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Create a series of branded billboards for  that stands out to <persona…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a series of branded billboards for [Your Business] that stands out to [Your Target Audience], effectively communicates [Your Unique Value Proposition], and tackles [Your Key Challenges] in outdoor advertising."
  },
  {
    "id": 829,
    "cat": "creative",
    "title": "Brand Visual Creation: Design a set of branded packaging inserts",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Design a set of branded packaging inserts for  that engages ,…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a set of branded packaging inserts for [Your Business] that engages [Your Target Audience], provides additional value, and reinforces [Your Unique Value Proposition]."
  },
  {
    "id": 830,
    "cat": "creative",
    "title": "Brand Visual Creation: Produce a series of branded augmented reality",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Produce a series of branded augmented reality filters for  that entert…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Produce a series of branded augmented reality filters for [Your Business] that entertains [Your Target Audience] and creatively showcases [Your Unique Value Proposition]."
  },
  {
    "id": 831,
    "cat": "creative",
    "title": "Brand Visual Creation: Create a set of branded office stationery",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Create a set of branded office stationery for  that maintains consiste…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a set of branded office stationery for [Your Business] that maintains consistency, appeals to [Your Target Audience], and subtly reinforces [Your Unique Value Proposition] in everyday use."
  },
  {
    "id": 832,
    "cat": "creative",
    "title": "Brand Visual Creation: Design a series of branded trade show",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Design a series of branded trade show booth graphics for  that attract…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a series of branded trade show booth graphics for [Your Business] that attracts [Your Target Audience], effectively communicates [Your Unique Value Proposition], and stands out from competitors."
  },
  {
    "id": 833,
    "cat": "creative",
    "title": "Brand Visual Creation: Develop a set of branded product demonstration",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Develop a set of branded product demonstration videos for  that engage…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a set of branded product demonstration videos for [Your Business] that engages [Your Target Audience] and clearly showcases [Your Unique Value Proposition] in action."
  },
  {
    "id": 834,
    "cat": "creative",
    "title": "Brand Visual Creation: Create a series of branded social media",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Create a series of branded social media cover photos for  that makes a…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a series of branded social media cover photos for [Your Business] that makes a strong first impression on [Your Target Audience] and prominently features [Your Unique Value Proposition]."
  },
  {
    "id": 835,
    "cat": "creative",
    "title": "Brand Visual Creation: Design a set of branded employee uniforms",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Design a set of branded employee uniforms for  that appeals to <person…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a set of branded employee uniforms for [Your Business] that appeals to [Your Target Audience], maintains consistency, and subtly reinforces [Your Unique Value Proposition]."
  },
  {
    "id": 836,
    "cat": "creative",
    "title": "Brand Visual Creation: Produce a series of branded store signage",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Produce a series of branded store signage for  that grabs the attentio…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Produce a series of branded store signage for [Your Business] that grabs the attention of [Your Target Audience] and effectively communicates [Your Unique Value Proposition] at the point of sale."
  },
  {
    "id": 837,
    "cat": "creative",
    "title": "Brand Visual Creation: Create a set of branded product tags",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Create a set of branded product tags for  that engages , prov…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a set of branded product tags for [Your Business] that engages [Your Target Audience], provides essential information, and reinforces [Your Unique Value Proposition]."
  },
  {
    "id": 838,
    "cat": "creative",
    "title": "Brand Visual Creation: Design a series of branded social media",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Design a series of branded social media post templates for  that maint…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a series of branded social media post templates for [Your Business] that maintains consistency, appeals to [Your Target Audience], and simplifies the content creation process."
  },
  {
    "id": 839,
    "cat": "creative",
    "title": "Brand Visual Creation: Develop a set of branded gift card",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Develop a set of branded gift card designs for  that appeals to <perso…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a set of branded gift card designs for [Your Business] that appeals to [Your Target Audience] and effectively communicates [Your Unique Value Proposition] in a giftable format."
  },
  {
    "id": 840,
    "cat": "creative",
    "title": "Brand Visual Creation: Create a series of branded event invitations",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Create a series of branded event invitations for  that resonates with…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a series of branded event invitations for [Your Business] that resonates with [Your Target Audience], generates excitement, and subtly reinforces [Your Unique Value Proposition]."
  },
  {
    "id": 841,
    "cat": "creative",
    "title": "Brand Visual Creation: Design a set of branded product catalogues",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Design a set of branded product catalogues for  that engages…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a set of branded product catalogues for [Your Business] that engages [Your Target Audience], showcases [Your Unique Value Proposition], and tackles [Your Key Challenges] in product presentation."
  },
  {
    "id": 842,
    "cat": "creative",
    "title": "Brand Visual Creation: Produce a series of branded testimonial videos",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Produce a series of branded testimonial videos for  that builds trust…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Produce a series of branded testimonial videos for [Your Business] that builds trust with [Your Target Audience] and effectively communicates [Your Unique Value Proposition] through customer stories."
  },
  {
    "id": 843,
    "cat": "creative",
    "title": "Brand Visual Creation: Create a set of branded social media",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Create a set of branded social media post ideas for  that resonates wi…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a set of branded social media post ideas for [Your Business] that resonates with [Your Target Audience], sparks engagement, and reinforces [Your Unique Value Proposition]."
  },
  {
    "id": 844,
    "cat": "creative",
    "title": "Brand Visual Creation: Design a series of branded email signatures",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Design a series of branded email signatures for  that maintains consis…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a series of branded email signatures for [Your Business] that maintains consistency, appeals to [Your Target Audience], and subtly reinforces [Your Unique Value Proposition] in every correspondence."
  },
  {
    "id": 845,
    "cat": "creative",
    "title": "Brand Visual Creation: Develop a set of branded podcast cover",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Develop a set of branded podcast cover art for  that grabs the attenti…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a set of branded podcast cover art for [Your Business] that grabs the attention of [Your Target Audience] and effectively communicates [Your Unique Value Proposition] in a small format."
  },
  {
    "id": 846,
    "cat": "creative",
    "title": "Brand Visual Creation: Create a series of branded product comparison",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Create a series of branded product comparison charts for  that helps <…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a series of branded product comparison charts for [Your Business] that helps [Your Target Audience] understand [Your Unique Value Proposition] and tackles [Your Key Challenges] in decision-making."
  },
  {
    "id": 847,
    "cat": "creative",
    "title": "Brand Visual Creation: Design a set of branded social media",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Design a set of branded social media ads for  that stops  in…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a set of branded social media ads for [Your Business] that stops [Your Target Audience] in their tracks, effectively communicates [Your Unique Value Proposition], and drives click-throughs."
  },
  {
    "id": 848,
    "cat": "creative",
    "title": "Brand Visual Creation: Produce a series of branded how-to videos",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Produce a series of branded how-to videos for  that engages ,…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Produce a series of branded how-to videos for [Your Business] that engages [Your Target Audience], demonstrates [Your Unique Value Proposition], and tackles [Your Key Challenges] in product usage."
  },
  {
    "id": 849,
    "cat": "creative",
    "title": "Brand Visual Creation: Create a set of branded store window",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Create a set of branded store window displays for  that attracts <pers…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a set of branded store window displays for [Your Business] that attracts [Your Target Audience], effectively communicates [Your Unique Value Proposition], and entices them to enter."
  },
  {
    "id": 850,
    "cat": "creative",
    "title": "Brand Visual Creation: Design a series of branded product unboxing",
    "source": "Brand Visual Creation",
    "model": [
      "chatgpt",
      "claude",
      "gemini"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand visual creation for [Your Business]",
      "A": "Design a series of branded product unboxing experiences for  that deli…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a series of branded product unboxing experiences for [Your Business] that delights [Your Target Audience], reinforces [Your Unique Value Proposition], and encourages social media sharing."
  },
  {
    "id": 851,
    "cat": "business",
    "title": "Brand Pricing Strategy: As a targeting , what pricing strategy",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "As a  targeting , what pricing strategy should we use to high…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "As a [Your Business] targeting [Your Target Audience], what pricing strategy should we use to highlight our [Your Unique Value Proposition] while staying competitive in the market?"
  },
  {
    "id": 852,
    "cat": "business",
    "title": "Brand Pricing Strategy: How can we adjust our pricing model",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "How can we adjust our pricing model for  to better address the <challe…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How can we adjust our pricing model for [Your Business] to better address the [Your Key Challenges] faced by our target [Your Target Audience]?"
  },
  {
    "id": 853,
    "cat": "business",
    "title": "Brand Pricing Strategy: What is the optimal price point for",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "What is the optimal price point for our 's products/services that will…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What is the optimal price point for our [Your Business]'s products/services that will appeal to [Your Target Audience] while maintaining profitability?"
  },
  {
    "id": 854,
    "cat": "business",
    "title": "Brand Pricing Strategy: How can we use value-based pricing to",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "How can we use value-based pricing to emphasise the  of our  and…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How can we use value-based pricing to emphasise the [Your Unique Value Proposition] of our [Your Business] and attract [Your Target Audience]?"
  },
  {
    "id": 855,
    "cat": "business",
    "title": "Brand Pricing Strategy: What pricing tactics can our employ to",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "What pricing tactics can our  employ to overcome  and gain…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What pricing tactics can our [Your Business] employ to overcome [Your Key Challenges] and gain market share among [Your Target Audience]?"
  },
  {
    "id": 856,
    "cat": "business",
    "title": "Brand Pricing Strategy: How should we structure our pricing tiers",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "How should we structure our pricing tiers for  to cater to different s…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How should we structure our pricing tiers for [Your Business] to cater to different segments of [Your Target Audience]?"
  },
  {
    "id": 857,
    "cat": "business",
    "title": "Brand Pricing Strategy: What bundling strategies can we implement in",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "What bundling strategies can we implement in our  to provide more valu…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What bundling strategies can we implement in our [Your Business] to provide more value to [Your Target Audience] and increase revenue?"
  },
  {
    "id": 858,
    "cat": "business",
    "title": "Brand Pricing Strategy: How can we use psychological pricing techniques",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "How can we use psychological pricing techniques to make our 's offerin…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How can we use psychological pricing techniques to make our [Your Business]'s offerings more appealing to [Your Target Audience]?"
  },
  {
    "id": 859,
    "cat": "business",
    "title": "Brand Pricing Strategy: What pricing strategies should we use for",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "What pricing strategies should we use for our  to penetrate new market…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What pricing strategies should we use for our [Your Business] to penetrate new markets and reach [Your Target Audience]?"
  },
  {
    "id": 860,
    "cat": "business",
    "title": "Brand Pricing Strategy: How can we leverage dynamic pricing for",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "How can we leverage dynamic pricing for our  to optimise revenue and a…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How can we leverage dynamic pricing for our [Your Business] to optimise revenue and adapt to [Your Key Challenges] in the market?"
  },
  {
    "id": 861,
    "cat": "business",
    "title": "Brand Pricing Strategy: What price discrimination tactics can we employ",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "What price discrimination tactics can we employ in our  to maximise pr…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What price discrimination tactics can we employ in our [Your Business] to maximise profits from different segments of [Your Target Audience]?"
  },
  {
    "id": 862,
    "cat": "business",
    "title": "Brand Pricing Strategy: How should we price our 's products/services",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "How should we price our 's products/services relative to competitors t…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How should we price our [Your Business]'s products/services relative to competitors to highlight our [Your Unique Value Proposition]?"
  },
  {
    "id": 863,
    "cat": "business",
    "title": "Brand Pricing Strategy: What subscription pricing model would work best",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "What subscription pricing model would work best for our  to attract an…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What subscription pricing model would work best for our [Your Business] to attract and retain [Your Target Audience]?"
  },
  {
    "id": 864,
    "cat": "business",
    "title": "Brand Pricing Strategy: How can we use price skimming for",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "How can we use price skimming for our 's new products to capture value…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How can we use price skimming for our [Your Business]'s new products to capture value from early adopters among [Your Target Audience]?"
  },
  {
    "id": 865,
    "cat": "business",
    "title": "Brand Pricing Strategy: What penetration pricing strategy should we use",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "What penetration pricing strategy should we use for our  to quickly ga…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What penetration pricing strategy should we use for our [Your Business] to quickly gain market share among [Your Target Audience]?"
  },
  {
    "id": 866,
    "cat": "business",
    "title": "Brand Pricing Strategy: How can we implement a freemium pricing",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "How can we implement a freemium pricing model in our  to attract <pers…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How can we implement a freemium pricing model in our [Your Business] to attract [Your Target Audience] and convert them into paying customers?"
  },
  {
    "id": 867,
    "cat": "business",
    "title": "Brand Pricing Strategy: What price bundling techniques can we use",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "What price bundling techniques can we use in our  to increase perceive…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What price bundling techniques can we use in our [Your Business] to increase perceived value for [Your Target Audience]?"
  },
  {
    "id": 868,
    "cat": "business",
    "title": "Brand Pricing Strategy: How should we adjust our pricing strategy",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "How should we adjust our pricing strategy for  to mitigate the impact…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How should we adjust our pricing strategy for [Your Business] to mitigate the impact of [Your Key Challenges] on our bottom line?"
  },
  {
    "id": 869,
    "cat": "business",
    "title": "Brand Pricing Strategy: What value-based pricing metrics should we use",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "What value-based pricing metrics should we use for our  to quantify an…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What value-based pricing metrics should we use for our [Your Business] to quantify and communicate our [Your Unique Value Proposition] to [Your Target Audience]?"
  },
  {
    "id": 870,
    "cat": "business",
    "title": "Brand Pricing Strategy: How can we use price anchoring to",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "How can we use price anchoring to influence 's perception of our <busin…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How can we use price anchoring to influence [Your Target Audience]'s perception of our [Your Business]'s products/services?"
  },
  {
    "id": 871,
    "cat": "business",
    "title": "Brand Pricing Strategy: What price testing methods should we employ",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "What price testing methods should we employ for our  to optimise prici…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What price testing methods should we employ for our [Your Business] to optimise pricing and appeal to [Your Target Audience]?"
  },
  {
    "id": 872,
    "cat": "business",
    "title": "Brand Pricing Strategy: How can we use price segmentation for",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "How can we use price segmentation for our  to better target different…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How can we use price segmentation for our [Your Business] to better target different groups within [Your Target Audience]?"
  },
  {
    "id": 873,
    "cat": "business",
    "title": "Brand Pricing Strategy: What pricing strategies should we use for",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "What pricing strategies should we use for our  to maintain profitabili…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What pricing strategies should we use for our [Your Business] to maintain profitability during [Your Key Challenges]?"
  },
  {
    "id": 874,
    "cat": "business",
    "title": "Brand Pricing Strategy: How can we implement dynamic pricing for",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "How can we implement dynamic pricing for our 's e-commerce platform to…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How can we implement dynamic pricing for our [Your Business]'s e-commerce platform to optimise revenue from [Your Target Audience]?"
  },
  {
    "id": 875,
    "cat": "business",
    "title": "Brand Pricing Strategy: What price bundling strategies can we use",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "What price bundling strategies can we use for our  to encourage <perso…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What price bundling strategies can we use for our [Your Business] to encourage [Your Target Audience] to make larger purchases?"
  },
  {
    "id": 876,
    "cat": "business",
    "title": "Brand Pricing Strategy: How should we structure our loyalty program",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "How should we structure our loyalty program for  to reward  a…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How should we structure our loyalty program for [Your Business] to reward [Your Target Audience] and encourage repeat purchases?"
  },
  {
    "id": 877,
    "cat": "business",
    "title": "Brand Pricing Strategy: What psychological pricing tactics can we use",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "What psychological pricing tactics can we use for our  to make our pri…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What psychological pricing tactics can we use for our [Your Business] to make our prices more attractive to [Your Target Audience]?"
  },
  {
    "id": 878,
    "cat": "business",
    "title": "Brand Pricing Strategy: How can we use cost-plus pricing for",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "How can we use cost-plus pricing for our  to ensure profitability whil…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How can we use cost-plus pricing for our [Your Business] to ensure profitability while remaining competitive for [Your Target Audience]?"
  },
  {
    "id": 879,
    "cat": "business",
    "title": "Brand Pricing Strategy: What price discrimination strategies can we employ",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "What price discrimination strategies can we employ for our  to capture…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What price discrimination strategies can we employ for our [Your Business] to capture more value from different segments of [Your Target Audience]?"
  },
  {
    "id": 880,
    "cat": "business",
    "title": "Brand Pricing Strategy: How should we use value-based pricing to",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "How should we use value-based pricing to justify premium prices for our <busines…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How should we use value-based pricing to justify premium prices for our [Your Business]'s [Your Unique Value Proposition] to [Your Target Audience]?"
  },
  {
    "id": 881,
    "cat": "business",
    "title": "Brand Pricing Strategy: What pricing tactics can we use for",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "What pricing tactics can we use for our  to incentivize  to m…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What pricing tactics can we use for our [Your Business] to incentivize [Your Target Audience] to make impulse purchases?"
  },
  {
    "id": 882,
    "cat": "business",
    "title": "Brand Pricing Strategy: How can we adjust our subscription pricing",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "How can we adjust our subscription pricing model for  to reduce churn…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How can we adjust our subscription pricing model for [Your Business] to reduce churn and retain more [Your Target Audience]?"
  },
  {
    "id": 883,
    "cat": "business",
    "title": "Brand Pricing Strategy: What price skimming strategy should we use",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "What price skimming strategy should we use for our 's innovative produ…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What price skimming strategy should we use for our [Your Business]'s innovative products to maximise revenue from [Your Target Audience]?"
  },
  {
    "id": 884,
    "cat": "business",
    "title": "Brand Pricing Strategy: How can we use penetration pricing for",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "How can we use penetration pricing for our  to quickly capture market…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How can we use penetration pricing for our [Your Business] to quickly capture market share from competitors targeting [Your Target Audience]?"
  },
  {
    "id": 885,
    "cat": "business",
    "title": "Brand Pricing Strategy: What freemium pricing model would work best",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "What freemium pricing model would work best for our  to attract <perso…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What freemium pricing model would work best for our [Your Business] to attract [Your Target Audience] and convert them into loyal customers?"
  },
  {
    "id": 886,
    "cat": "business",
    "title": "Brand Pricing Strategy: How should we use price bundling to",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "How should we use price bundling to make our 's complementary products…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How should we use price bundling to make our [Your Business]'s complementary products more appealing to [Your Target Audience]?"
  },
  {
    "id": 887,
    "cat": "business",
    "title": "Brand Pricing Strategy: What dynamic pricing algorithms can we implement",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "What dynamic pricing algorithms can we implement for our  to optimise…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What dynamic pricing algorithms can we implement for our [Your Business] to optimise revenue and adapt to [Your Key Challenges]?"
  },
  {
    "id": 888,
    "cat": "business",
    "title": "Brand Pricing Strategy: How can we use value-based pricing to",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "How can we use value-based pricing to differentiate our  from competit…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How can we use value-based pricing to differentiate our [Your Business] from competitors and appeal to [Your Target Audience]'s preferences?"
  },
  {
    "id": 889,
    "cat": "business",
    "title": "Brand Pricing Strategy: What psychological pricing techniques can we employ",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "What psychological pricing techniques can we employ for our  to make o…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What psychological pricing techniques can we employ for our [Your Business] to make our prices seem more attractive to [Your Target Audience]?"
  },
  {
    "id": 890,
    "cat": "business",
    "title": "Brand Pricing Strategy: How should we structure our volume discounts",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "How should we structure our volume discounts for  to encourage <person…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How should we structure our volume discounts for [Your Business] to encourage [Your Target Audience] to make larger purchases?"
  },
  {
    "id": 891,
    "cat": "business",
    "title": "Brand Pricing Strategy: What price testing methods should we use",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "What price testing methods should we use for our  to find the optimal…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What price testing methods should we use for our [Your Business] to find the optimal price points for [Your Target Audience]?"
  },
  {
    "id": 892,
    "cat": "business",
    "title": "Brand Pricing Strategy: How can we use price segmentation for",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "How can we use price segmentation for our  to offer targeted prices to…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How can we use price segmentation for our [Your Business] to offer targeted prices to different subgroups of [Your Target Audience]?"
  },
  {
    "id": 893,
    "cat": "business",
    "title": "Brand Pricing Strategy: What pricing strategies should we implement for",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "What pricing strategies should we implement for our  to maintain profi…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What pricing strategies should we implement for our [Your Business] to maintain profitability during economic [Your Key Challenges]?"
  },
  {
    "id": 894,
    "cat": "business",
    "title": "Brand Pricing Strategy: How can we use dynamic pricing on",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "How can we use dynamic pricing on our 's website to optimise revenue f…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How can we use dynamic pricing on our [Your Business]'s website to optimise revenue from [Your Target Audience]'s online purchases?"
  },
  {
    "id": 895,
    "cat": "business",
    "title": "Brand Pricing Strategy: What price bundling tactics can we employ",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "What price bundling tactics can we employ for our  to increase the per…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What price bundling tactics can we employ for our [Your Business] to increase the perceived value of our offerings to [Your Target Audience]?"
  },
  {
    "id": 896,
    "cat": "business",
    "title": "Brand Pricing Strategy: How should we structure our loyalty program",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "How should we structure our loyalty program rewards for  to encourage…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How should we structure our loyalty program rewards for [Your Business] to encourage [Your Target Audience] to make more frequent purchases?"
  },
  {
    "id": 897,
    "cat": "business",
    "title": "Brand Pricing Strategy: What psychological pricing techniques can we use",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "What psychological pricing techniques can we use for our  to make our…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What psychological pricing techniques can we use for our [Your Business] to make our prices more memorable to [Your Target Audience]?"
  },
  {
    "id": 898,
    "cat": "business",
    "title": "Brand Pricing Strategy: How can we use cost-plus pricing for",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "How can we use cost-plus pricing for our 's products to ensure profita…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How can we use cost-plus pricing for our [Your Business]'s products to ensure profitability while staying competitive for [Your Target Audience]?"
  },
  {
    "id": 899,
    "cat": "business",
    "title": "Brand Pricing Strategy: What price discrimination tactics can we implement",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "What price discrimination tactics can we implement for our  to capture…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What price discrimination tactics can we implement for our [Your Business] to capture more value from price-insensitive segments of [Your Target Audience]?"
  },
  {
    "id": 900,
    "cat": "business",
    "title": "Brand Pricing Strategy: How should we communicate our 's value-based",
    "source": "Brand Pricing Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand pricing strategy for [Your Business]",
      "A": "How should we communicate our 's value-based pricing to  to j…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How should we communicate our [Your Business]'s value-based pricing to [Your Target Audience] to justify our premium prices and highlight our [Your Unique Value Proposition]?"
  },
  {
    "id": 901,
    "cat": "business",
    "title": "Brand Distribution Strategy: Create a distribution strategy for that targets",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Create a distribution strategy for  that targets  by leveragi…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a distribution strategy for [Your Business] that targets [Your Target Audience] by leveraging [Your Unique Value Proposition] to overcome [Your Key Challenges] and reach new customers in untapped markets."
  },
  {
    "id": 902,
    "cat": "business",
    "title": "Brand Distribution Strategy: Develop a multi-channel distribution plan for to",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Develop a multi-channel distribution plan for  to engage  acr…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a multi-channel distribution plan for [Your Business] to engage [Your Target Audience] across various touchpoints, highlighting [Your Unique Value Proposition] to address [Your Key Challenges] and drive sales."
  },
  {
    "id": 903,
    "cat": "business",
    "title": "Brand Distribution Strategy: Outline a selective distribution strategy for to",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Outline a selective distribution strategy for  to maintain brand exclu…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Outline a selective distribution strategy for [Your Business] to maintain brand exclusivity while targeting [Your Target Audience] and emphasising [Your Unique Value Proposition]."
  },
  {
    "id": 904,
    "cat": "business",
    "title": "Brand Distribution Strategy: Design an intensive distribution strategy for to",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Design an intensive distribution strategy for  to maximise product ava…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design an intensive distribution strategy for [Your Business] to maximise product availability and reach [Your Target Audience] effectively, despite [Your Key Challenges]."
  },
  {
    "id": 905,
    "cat": "business",
    "title": "Brand Distribution Strategy: Formulate a distribution strategy for that aligns",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Formulate a distribution strategy for  that aligns with the brand's va…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Formulate a distribution strategy for [Your Business] that aligns with the brand's values and mission, appealing to [Your Target Audience] and showcasing [Your Unique Value Proposition]."
  },
  {
    "id": 906,
    "cat": "business",
    "title": "Brand Distribution Strategy: Craft a distribution plan for that leverages",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Craft a distribution plan for  that leverages partnerships and collabo…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a distribution plan for [Your Business] that leverages partnerships and collaborations to expand reach, target [Your Target Audience], and overcome [Your Key Challenges]."
  },
  {
    "id": 907,
    "cat": "business",
    "title": "Brand Distribution Strategy: Develop a distribution strategy for that prioritises",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Develop a distribution strategy for  that prioritises sustainability a…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a distribution strategy for [Your Business] that prioritises sustainability and eco-friendliness to attract [Your Target Audience] and differentiate the brand based on [Your Unique Value Proposition]."
  },
  {
    "id": 908,
    "cat": "business",
    "title": "Brand Distribution Strategy: Create a distribution plan for that focuses",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Create a distribution plan for  that focuses on providing exceptional…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a distribution plan for [Your Business] that focuses on providing exceptional customer service to [Your Target Audience], addressing [Your Key Challenges] and reinforcing [Your Unique Value Proposition]."
  },
  {
    "id": 909,
    "cat": "business",
    "title": "Brand Distribution Strategy: Outline a distribution strategy for that incorporates",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Outline a distribution strategy for  that incorporates innovative tech…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Outline a distribution strategy for [Your Business] that incorporates innovative technology to streamline operations, target [Your Target Audience] more effectively, and highlight [Your Unique Value Proposition]."
  },
  {
    "id": 910,
    "cat": "business",
    "title": "Brand Distribution Strategy: Design a distribution plan for that leverages",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Design a distribution plan for  that leverages data analytics to optim…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a distribution plan for [Your Business] that leverages data analytics to optimise inventory management, cater to [Your Target Audience]'s needs, and overcome [Your Key Challenges]."
  },
  {
    "id": 911,
    "cat": "business",
    "title": "Brand Distribution Strategy: Formulate a distribution strategy for that prioritises",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Formulate a distribution strategy for  that prioritises speed and effi…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Formulate a distribution strategy for [Your Business] that prioritises speed and efficiency to meet [Your Target Audience]'s expectations and showcase [Your Unique Value Proposition]."
  },
  {
    "id": 912,
    "cat": "business",
    "title": "Brand Distribution Strategy: Develop a distribution plan for that emphasises",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Develop a distribution plan for  that emphasises personalization and c…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a distribution plan for [Your Business] that emphasises personalization and customization to appeal to [Your Target Audience] and differentiate the brand based on [Your Unique Value Proposition]."
  },
  {
    "id": 913,
    "cat": "business",
    "title": "Brand Distribution Strategy: Create a distribution strategy for that leverages",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Create a distribution strategy for  that leverages influencer partners…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a distribution strategy for [Your Business] that leverages influencer partnerships to reach [Your Target Audience] and overcome [Your Key Challenges] in a competitive market."
  },
  {
    "id": 914,
    "cat": "business",
    "title": "Brand Distribution Strategy: Outline a distribution plan for that focuses",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Outline a distribution plan for  that focuses on building strong relat…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Outline a distribution plan for [Your Business] that focuses on building strong relationships with retailers to expand reach and showcase [Your Unique Value Proposition] to [Your Target Audience]."
  },
  {
    "id": 915,
    "cat": "business",
    "title": "Brand Distribution Strategy: Design a distribution strategy for that incorporates",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Design a distribution strategy for  that incorporates pop-up shops and…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a distribution strategy for [Your Business] that incorporates pop-up shops and experiential marketing to engage [Your Target Audience] and highlight [Your Unique Value Proposition]."
  },
  {
    "id": 916,
    "cat": "business",
    "title": "Brand Distribution Strategy: Formulate a distribution plan for that leverages",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Formulate a distribution plan for  that leverages subscription-based m…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Formulate a distribution plan for [Your Business] that leverages subscription-based models to build customer loyalty among [Your Target Audience] and overcome [Your Key Challenges]."
  },
  {
    "id": 917,
    "cat": "business",
    "title": "Brand Distribution Strategy: Develop a distribution strategy for that prioritises",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Develop a distribution strategy for  that prioritises mobile commerce…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a distribution strategy for [Your Business] that prioritises mobile commerce to cater to [Your Target Audience]'s preferences and showcase [Your Unique Value Proposition]."
  },
  {
    "id": 918,
    "cat": "business",
    "title": "Brand Distribution Strategy: Create a distribution plan for that focuses",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Create a distribution plan for  that focuses on strategic partnerships…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a distribution plan for [Your Business] that focuses on strategic partnerships with complementary brands to reach [Your Target Audience] and address [Your Key Challenges]."
  },
  {
    "id": 919,
    "cat": "business",
    "title": "Brand Distribution Strategy: Outline a distribution strategy for that incorporates",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Outline a distribution strategy for  that incorporates gamification an…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Outline a distribution strategy for [Your Business] that incorporates gamification and interactive elements to engage [Your Target Audience] and reinforce [Your Unique Value Proposition]."
  },
  {
    "id": 920,
    "cat": "business",
    "title": "Brand Distribution Strategy: Design a distribution plan for that leverages",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Design a distribution plan for  that leverages user-generated content…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a distribution plan for [Your Business] that leverages user-generated content to build trust among [Your Target Audience] and overcome [Your Key Challenges]."
  },
  {
    "id": 921,
    "cat": "business",
    "title": "Brand Distribution Strategy: Formulate a distribution strategy for that prioritises",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Formulate a distribution strategy for  that prioritises social respons…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Formulate a distribution strategy for [Your Business] that prioritises social responsibility and giving back to the community, appealing to [Your Target Audience]'s values."
  },
  {
    "id": 922,
    "cat": "business",
    "title": "Brand Distribution Strategy: Develop a distribution plan for that focuses",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Develop a distribution plan for  that focuses on creating immersive br…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a distribution plan for [Your Business] that focuses on creating immersive brand experiences to engage [Your Target Audience] and showcase [Your Unique Value Proposition]."
  },
  {
    "id": 923,
    "cat": "business",
    "title": "Brand Distribution Strategy: Create a distribution strategy for that leverages",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Create a distribution strategy for  that leverages augmented reality a…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a distribution strategy for [Your Business] that leverages augmented reality and virtual reality to provide unique experiences for [Your Target Audience] and overcome [Your Key Challenges]."
  },
  {
    "id": 924,
    "cat": "business",
    "title": "Brand Distribution Strategy: Outline a distribution plan for that incorporates",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Outline a distribution plan for  that incorporates referral programs a…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Outline a distribution plan for [Your Business] that incorporates referral programs and customer loyalty rewards to attract [Your Target Audience] and reinforce [Your Unique Value Proposition]."
  },
  {
    "id": 925,
    "cat": "business",
    "title": "Brand Distribution Strategy: Design a distribution strategy for that prioritises",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Design a distribution strategy for  that prioritises collaborations wi…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a distribution strategy for [Your Business] that prioritises collaborations with micro-influencers to reach [Your Target Audience] and address [Your Key Challenges] authentically."
  },
  {
    "id": 926,
    "cat": "business",
    "title": "Brand Distribution Strategy: Formulate a distribution plan for that leverages",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Formulate a distribution plan for  that leverages geo-targeted marketi…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Formulate a distribution plan for [Your Business] that leverages geo-targeted marketing to reach [Your Target Audience] in specific locations and showcase [Your Unique Value Proposition]."
  },
  {
    "id": 927,
    "cat": "business",
    "title": "Brand Distribution Strategy: Develop a distribution strategy for that focuses",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Develop a distribution strategy for  that focuses on creating limited-…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a distribution strategy for [Your Business] that focuses on creating limited-edition products to generate buzz among [Your Target Audience] and overcome [Your Key Challenges]."
  },
  {
    "id": 928,
    "cat": "business",
    "title": "Brand Distribution Strategy: Create a distribution plan for that incorporates",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Create a distribution plan for  that incorporates mystery boxes or sub…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a distribution plan for [Your Business] that incorporates mystery boxes or subscription services to surprise and delight [Your Target Audience] while reinforcing [Your Unique Value Proposition]."
  },
  {
    "id": 929,
    "cat": "business",
    "title": "Brand Distribution Strategy: Outline a distribution strategy for that leverages",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Outline a distribution strategy for  that leverages user reviews and t…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Outline a distribution strategy for [Your Business] that leverages user reviews and testimonials to build credibility among [Your Target Audience] and address [Your Key Challenges]."
  },
  {
    "id": 930,
    "cat": "business",
    "title": "Brand Distribution Strategy: Design a distribution plan for that prioritises",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Design a distribution plan for  that prioritises collaborations with l…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a distribution plan for [Your Business] that prioritises collaborations with local businesses to reach [Your Target Audience] and showcase [Your Unique Value Proposition] within the community."
  },
  {
    "id": 931,
    "cat": "business",
    "title": "Brand Distribution Strategy: Formulate a distribution strategy for that incorporates",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Formulate a distribution strategy for  that incorporates interactive p…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Formulate a distribution strategy for [Your Business] that incorporates interactive product demonstrations to engage [Your Target Audience] and highlight [Your Unique Value Proposition]."
  },
  {
    "id": 932,
    "cat": "business",
    "title": "Brand Distribution Strategy: Develop a distribution plan for that focuses",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Develop a distribution plan for  that focuses on creating shareable co…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a distribution plan for [Your Business] that focuses on creating shareable content to encourage word-of-mouth marketing among [Your Target Audience] and overcome [Your Key Challenges]."
  },
  {
    "id": 933,
    "cat": "business",
    "title": "Brand Distribution Strategy: Create a distribution strategy for that leverages",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Create a distribution strategy for  that leverages influencer-hosted e…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a distribution strategy for [Your Business] that leverages influencer-hosted events to reach [Your Target Audience] and reinforce [Your Unique Value Proposition] through immersive experiences."
  },
  {
    "id": 934,
    "cat": "business",
    "title": "Brand Distribution Strategy: Outline a distribution plan for that incorporates",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Outline a distribution plan for  that incorporates charitable donation…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Outline a distribution plan for [Your Business] that incorporates charitable donations or causes marketing to appeal to [Your Target Audience]'s values and address [Your Key Challenges]."
  },
  {
    "id": 935,
    "cat": "business",
    "title": "Brand Distribution Strategy: Design a distribution strategy for that prioritises",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Design a distribution strategy for  that prioritises personalised prod…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a distribution strategy for [Your Business] that prioritises personalised product recommendations based on [Your Target Audience]'s preferences and past purchases."
  },
  {
    "id": 936,
    "cat": "business",
    "title": "Brand Distribution Strategy: Formulate a distribution plan for that leverages",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Formulate a distribution plan for  that leverages user-generated conte…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Formulate a distribution plan for [Your Business] that leverages user-generated content challenges to engage [Your Target Audience] and showcase [Your Unique Value Proposition] authentically."
  },
  {
    "id": 937,
    "cat": "business",
    "title": "Brand Distribution Strategy: Develop a distribution strategy for that focuses",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Develop a distribution strategy for  that focuses on creating educatio…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a distribution strategy for [Your Business] that focuses on creating educational content to inform [Your Target Audience] and position the brand as an industry expert."
  },
  {
    "id": 938,
    "cat": "business",
    "title": "Brand Distribution Strategy: Create a distribution plan for that incorporates",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Create a distribution plan for  that incorporates live streaming event…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a distribution plan for [Your Business] that incorporates live streaming events to engage [Your Target Audience] in real-time and highlight [Your Unique Value Proposition]."
  },
  {
    "id": 939,
    "cat": "business",
    "title": "Brand Distribution Strategy: Outline a distribution strategy for that leverages",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Outline a distribution strategy for  that leverages strategic partners…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Outline a distribution strategy for [Your Business] that leverages strategic partnerships with influencers to reach [Your Target Audience] and overcome [Your Key Challenges]."
  },
  {
    "id": 940,
    "cat": "business",
    "title": "Brand Distribution Strategy: Design a distribution plan for that prioritises",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Design a distribution plan for  that prioritises sustainability and ec…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a distribution plan for [Your Business] that prioritises sustainability and eco-friendly packaging to appeal to [Your Target Audience]'s values and differentiate the brand."
  },
  {
    "id": 941,
    "cat": "business",
    "title": "Brand Distribution Strategy: Formulate a distribution strategy for that incorporates",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Formulate a distribution strategy for  that incorporates augmented rea…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Formulate a distribution strategy for [Your Business] that incorporates augmented reality product visualisations to engage [Your Target Audience] and showcase [Your Unique Value Proposition]."
  },
  {
    "id": 942,
    "cat": "business",
    "title": "Brand Distribution Strategy: Develop a distribution plan for that focuses",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Develop a distribution plan for  that focuses on creating exclusive, m…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a distribution plan for [Your Business] that focuses on creating exclusive, members-only experiences for [Your Target Audience] to build loyalty and overcome [Your Key Challenges]."
  },
  {
    "id": 943,
    "cat": "business",
    "title": "Brand Distribution Strategy: Create a distribution strategy for that leverages",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Create a distribution strategy for  that leverages user-generated cont…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a distribution strategy for [Your Business] that leverages user-generated content contests to engage [Your Target Audience] and reinforce [Your Unique Value Proposition] through authentic content."
  },
  {
    "id": 944,
    "cat": "business",
    "title": "Brand Distribution Strategy: Outline a distribution plan for that incorporates",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Outline a distribution plan for  that incorporates strategic partnersh…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Outline a distribution plan for [Your Business] that incorporates strategic partnerships with complimentary service providers to offer [Your Target Audience] a comprehensive solution."
  },
  {
    "id": 945,
    "cat": "business",
    "title": "Brand Distribution Strategy: Design a distribution strategy for that prioritises",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Design a distribution strategy for  that prioritises personalised prod…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a distribution strategy for [Your Business] that prioritises personalised product bundles based on [Your Target Audience]'s needs and preferences."
  },
  {
    "id": 946,
    "cat": "business",
    "title": "Brand Distribution Strategy: Formulate a distribution plan for that leverages",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Formulate a distribution plan for  that leverages influencer-created c…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Formulate a distribution plan for [Your Business] that leverages influencer-created content to reach [Your Target Audience] and showcase [Your Unique Value Proposition] authentically."
  },
  {
    "id": 947,
    "cat": "business",
    "title": "Brand Distribution Strategy: Develop a distribution strategy for that focuses",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Develop a distribution strategy for  that focuses on creating immersiv…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a distribution strategy for [Your Business] that focuses on creating immersive, pop-up brand experiences in high-traffic locations to engage [Your Target Audience]."
  },
  {
    "id": 948,
    "cat": "business",
    "title": "Brand Distribution Strategy: Create a distribution plan for that incorporates",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Create a distribution plan for  that incorporates gamified loyalty pro…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a distribution plan for [Your Business] that incorporates gamified loyalty programs to incentivize repeat purchases among [Your Target Audience] and overcome [Your Key Challenges]."
  },
  {
    "id": 949,
    "cat": "business",
    "title": "Brand Distribution Strategy: Outline a distribution strategy for that leverages",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Outline a distribution strategy for  that leverages user-generated con…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Outline a distribution strategy for [Your Business] that leverages user-generated content challenges to showcase [Your Unique Value Proposition] and build a sense of community among [Your Target Audience]."
  },
  {
    "id": 950,
    "cat": "business",
    "title": "Brand Distribution Strategy: Design a distribution plan for that prioritises",
    "source": "Brand Distribution Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand distribution strategy for [Your Business]",
      "A": "Design a distribution plan for  that prioritises strategic partnership…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a distribution plan for [Your Business] that prioritises strategic partnerships with non-profit organisations to appeal to [Your Target Audience]'s values and address [Your Key Challenges] through cause marketing."
  },
  {
    "id": 951,
    "cat": "business",
    "title": "Brand Sales Strategy: Create a comprehensive brand sales strategy for",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Create a comprehensive brand sales strategy for  that targets <persona…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a comprehensive brand sales strategy for [Your Business] that targets [Your Target Audience], highlighting our [Your Unique Value Proposition] and addressing [Your Key Challenges] to effectively reach and convert potential customers."
  },
  {
    "id": 952,
    "cat": "business",
    "title": "Brand Sales Strategy: Develop a multi-channel sales approach for that",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Develop a multi-channel sales approach for  that leverages our  t…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a multi-channel sales approach for [Your Business] that leverages our [Your Unique Value Proposition] to engage [Your Target Audience] across various touchpoints, while mitigating [Your Key Challenges] to maximise conversions."
  },
  {
    "id": 953,
    "cat": "business",
    "title": "Brand Sales Strategy: Craft a compelling brand story for that",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Craft a compelling brand story for  that resonates with , emp…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a compelling brand story for [Your Business] that resonates with [Your Target Audience], emphasising our [Your Unique Value Proposition] to differentiate us from competitors and build strong customer relationships."
  },
  {
    "id": 954,
    "cat": "business",
    "title": "Brand Sales Strategy: Design a sales funnel for that guides",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Design a sales funnel for  that guides  through the buyer's j…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a sales funnel for [Your Business] that guides [Your Target Audience] through the buyer's journey, utilising our [Your Unique Value Proposition] to overcome [Your Key Challenges] and drive conversions at each stage."
  },
  {
    "id": 955,
    "cat": "business",
    "title": "Brand Sales Strategy: Formulate a value proposition for that clearly",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Formulate a value proposition for  that clearly communicates our…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Formulate a value proposition for [Your Business] that clearly communicates our [Your Unique Value Proposition] to [Your Target Audience], addressing their specific needs and [Your Key Challenges] to encourage sales."
  },
  {
    "id": 956,
    "cat": "business",
    "title": "Brand Sales Strategy: Create a content marketing strategy for that",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Create a content marketing strategy for  that educates and nurtures <p…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a content marketing strategy for [Your Business] that educates and nurtures [Your Target Audience], showcasing our [Your Unique Value Proposition] and providing solutions to their [Your Key Challenges] to build trust and drive sales."
  },
  {
    "id": 957,
    "cat": "business",
    "title": "Brand Sales Strategy: Develop a social media sales strategy for",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Develop a social media sales strategy for  that engages  on t…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a social media sales strategy for [Your Business] that engages [Your Target Audience] on their preferred platforms, leveraging our [Your Unique Value Proposition] to stand out and address their [Your Key Challenges]."
  },
  {
    "id": 958,
    "cat": "business",
    "title": "Brand Sales Strategy: Implement a referral marketing program for that",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Implement a referral marketing program for  that incentivizes <persona…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Implement a referral marketing program for [Your Business] that incentivizes [Your Target Audience] to share our [Your Unique Value Proposition] with their network, helping us overcome [Your Key Challenges] and expand our customer base."
  },
  {
    "id": 959,
    "cat": "business",
    "title": "Brand Sales Strategy: Design a product bundling strategy for that",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Design a product bundling strategy for  that combines our  with c…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a product bundling strategy for [Your Business] that combines our [Your Unique Value Proposition] with complementary offerings to provide added value to [Your Target Audience] and overcome [Your Key Challenges] in the sales process."
  },
  {
    "id": 960,
    "cat": "business",
    "title": "Brand Sales Strategy: Create a customer loyalty program for that",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Create a customer loyalty program for  that rewards  for thei…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a customer loyalty program for [Your Business] that rewards [Your Target Audience] for their continued support, reinforcing our [Your Unique Value Proposition] and mitigating [Your Key Challenges] to encourage repeat sales."
  },
  {
    "id": 961,
    "cat": "business",
    "title": "Brand Sales Strategy: Develop an email marketing campaign for that",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Develop an email marketing campaign for  that nurtures  with…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop an email marketing campaign for [Your Business] that nurtures [Your Target Audience] with personalised content, highlighting our [Your Unique Value Proposition] and addressing their specific [Your Key Challenges] to drive conversions."
  },
  {
    "id": 962,
    "cat": "business",
    "title": "Brand Sales Strategy: Craft a series of case studies for",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Craft a series of case studies for  that demonstrate how our  has…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a series of case studies for [Your Business] that demonstrate how our [Your Unique Value Proposition] has helped [Your Target Audience] overcome their [Your Key Challenges], building credibility and trust with potential customers."
  },
  {
    "id": 963,
    "cat": "business",
    "title": "Brand Sales Strategy: Implement a lead scoring system for that",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Implement a lead scoring system for  that prioritises  based…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Implement a lead scoring system for [Your Business] that prioritises [Your Target Audience] based on their engagement and fit with our [Your Unique Value Proposition], allowing us to focus on high-potential prospects and address their [Your Key Challenges]."
  },
  {
    "id": 964,
    "cat": "business",
    "title": "Brand Sales Strategy: Design a product demo strategy for that",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Design a product demo strategy for  that showcases our  to <perso…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a product demo strategy for [Your Business] that showcases our [Your Unique Value Proposition] to [Your Target Audience] in a compelling way, addressing their specific [Your Key Challenges] and encouraging them to make a purchase."
  },
  {
    "id": 965,
    "cat": "business",
    "title": "Brand Sales Strategy: Create a sales script for that effectively",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Create a sales script for  that effectively communicates our  to…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a sales script for [Your Business] that effectively communicates our [Your Unique Value Proposition] to [Your Target Audience], anticipating and addressing their [Your Key Challenges] to guide them towards a purchase decision."
  },
  {
    "id": 966,
    "cat": "business",
    "title": "Brand Sales Strategy: Develop a pricing strategy for that aligns",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Develop a pricing strategy for  that aligns with our  and provide…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a pricing strategy for [Your Business] that aligns with our [Your Unique Value Proposition] and provides value to [Your Target Audience], while considering their [Your Key Challenges] and willingness to pay."
  },
  {
    "id": 967,
    "cat": "business",
    "title": "Brand Sales Strategy: Implement a customer feedback loop for that",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Implement a customer feedback loop for  that gathers insights from <pe…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Implement a customer feedback loop for [Your Business] that gathers insights from [Your Target Audience] on how our [Your Unique Value Proposition] is addressing their [Your Key Challenges], allowing us to continuously improve our sales approach."
  },
  {
    "id": 968,
    "cat": "business",
    "title": "Brand Sales Strategy: Craft a series of educational webinars for",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Craft a series of educational webinars for  that showcase our  to…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a series of educational webinars for [Your Business] that showcase our [Your Unique Value Proposition] to [Your Target Audience], providing valuable insights and solutions to their [Your Key Challenges] to build trust and drive sales."
  },
  {
    "id": 969,
    "cat": "business",
    "title": "Brand Sales Strategy: Design a product trial strategy for that",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Design a product trial strategy for  that allows  to experien…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a product trial strategy for [Your Business] that allows [Your Target Audience] to experience our [Your Unique Value Proposition] firsthand, addressing their specific [Your Key Challenges] and encouraging them to convert to paying customers."
  },
  {
    "id": 970,
    "cat": "business",
    "title": "Brand Sales Strategy: Create a sales enablement program for that",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Create a sales enablement program for  that equips our team with the k…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a sales enablement program for [Your Business] that equips our team with the knowledge and resources to effectively communicate our [Your Unique Value Proposition] to [Your Target Audience] and address their [Your Key Challenges]."
  },
  {
    "id": 971,
    "cat": "business",
    "title": "Brand Sales Strategy: Develop a customer segmentation strategy for that",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Develop a customer segmentation strategy for  that groups  ba…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a customer segmentation strategy for [Your Business] that groups [Your Target Audience] based on their specific needs and [Your Key Challenges], allowing us to tailor our [Your Unique Value Proposition] and sales approach for maximum impact."
  },
  {
    "id": 972,
    "cat": "business",
    "title": "Brand Sales Strategy: Implement a lead nurturing campaign for that",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Implement a lead nurturing campaign for  that educates  on ho…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Implement a lead nurturing campaign for [Your Business] that educates [Your Target Audience] on how our [Your Unique Value Proposition] can solve their [Your Key Challenges], building trust and guiding them towards a purchase decision."
  },
  {
    "id": 973,
    "cat": "business",
    "title": "Brand Sales Strategy: Design a product launch strategy for that",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Design a product launch strategy for  that introduces our  to <pe…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a product launch strategy for [Your Business] that introduces our [Your Unique Value Proposition] to [Your Target Audience] in a compelling way, addressing their specific [Your Key Challenges] and generating excitement and demand."
  },
  {
    "id": 974,
    "cat": "business",
    "title": "Brand Sales Strategy: Create a sales contest for that motivates",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Create a sales contest for  that motivates our team to effectively com…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a sales contest for [Your Business] that motivates our team to effectively communicate our [Your Unique Value Proposition] to [Your Target Audience] and overcome their [Your Key Challenges] to drive conversions."
  },
  {
    "id": 975,
    "cat": "business",
    "title": "Brand Sales Strategy: Develop a customer testimonial campaign for that",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Develop a customer testimonial campaign for  that showcases how our <U…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a customer testimonial campaign for [Your Business] that showcases how our [Your Unique Value Proposition] has helped [Your Target Audience] overcome their [Your Key Challenges], building social proof and trust with potential customers."
  },
  {
    "id": 976,
    "cat": "business",
    "title": "Brand Sales Strategy: Craft a series of targeted ads for",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Craft a series of targeted ads for  that highlight our  to <perso…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a series of targeted ads for [Your Business] that highlight our [Your Unique Value Proposition] to [Your Target Audience] on the platforms they frequent most, addressing their specific [Your Key Challenges] and driving them to take action."
  },
  {
    "id": 977,
    "cat": "business",
    "title": "Brand Sales Strategy: Implement a cross-selling strategy for that recommends",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Implement a cross-selling strategy for  that recommends complementary…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Implement a cross-selling strategy for [Your Business] that recommends complementary products to [Your Target Audience] based on their purchase history and [Your Key Challenges], leveraging our [Your Unique Value Proposition] to drive additional sales."
  },
  {
    "id": 978,
    "cat": "business",
    "title": "Brand Sales Strategy: Design a product comparison guide for that",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Design a product comparison guide for  that showcases how our  st…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a product comparison guide for [Your Business] that showcases how our [Your Unique Value Proposition] stacks up against competitors, addressing [Your Target Audience]'s [Your Key Challenges] and highlighting our unique advantages."
  },
  {
    "id": 979,
    "cat": "business",
    "title": "Brand Sales Strategy: Create a sales cadence for that nurtures",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Create a sales cadence for  that nurtures  with a series of p…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a sales cadence for [Your Business] that nurtures [Your Target Audience] with a series of personalised touchpoints, reinforcing our [Your Unique Value Proposition] and addressing their evolving [Your Key Challenges] to guide them towards a purchase."
  },
  {
    "id": 980,
    "cat": "business",
    "title": "Brand Sales Strategy: Develop a customer onboarding program for that",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Develop a customer onboarding program for  that introduces  t…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a customer onboarding program for [Your Business] that introduces [Your Target Audience] to our [Your Unique Value Proposition] and ensures they are set up for success, mitigating any [Your Key Challenges] and encouraging long-term loyalty."
  },
  {
    "id": 981,
    "cat": "business",
    "title": "Brand Sales Strategy: Implement a win-back campaign for that re-engages",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Implement a win-back campaign for  that re-engages lapsed  by…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Implement a win-back campaign for [Your Business] that re-engages lapsed [Your Target Audience] by reminding them of our [Your Unique Value Proposition] and addressing any new [Your Key Challenges] they may be facing."
  },
  {
    "id": 982,
    "cat": "business",
    "title": "Brand Sales Strategy: Design a product upselling strategy for that",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Design a product upselling strategy for  that encourages  to…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a product upselling strategy for [Your Business] that encourages [Your Target Audience] to upgrade to higher-tier offerings based on their evolving needs and [Your Key Challenges], leveraging our [Your Unique Value Proposition] to drive additional revenue."
  },
  {
    "id": 983,
    "cat": "business",
    "title": "Brand Sales Strategy: Create a sales battlecard for that arms",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Create a sales battlecard for  that arms our team with key information…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a sales battlecard for [Your Business] that arms our team with key information about our [Your Unique Value Proposition], [Your Target Audience]'s [Your Key Challenges], and competitive insights to effectively navigate sales conversations."
  },
  {
    "id": 984,
    "cat": "business",
    "title": "Brand Sales Strategy: Develop a customer advocacy program for that",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Develop a customer advocacy program for  that empowers satisfied <pers…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a customer advocacy program for [Your Business] that empowers satisfied [Your Target Audience] to share their success stories and how our [Your Unique Value Proposition] helped them overcome [Your Key Challenges], driving referrals and brand awareness."
  },
  {
    "id": 985,
    "cat": "business",
    "title": "Brand Sales Strategy: Craft a series of thought leadership articles",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Craft a series of thought leadership articles for  that demonstrate ou…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Craft a series of thought leadership articles for [Your Business] that demonstrate our expertise and how our [Your Unique Value Proposition] is uniquely positioned to address [Your Target Audience]'s [Your Key Challenges], building credibility and trust."
  },
  {
    "id": 986,
    "cat": "business",
    "title": "Brand Sales Strategy: Implement a social selling strategy for that",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Implement a social selling strategy for  that leverages our team's net…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Implement a social selling strategy for [Your Business] that leverages our team's networks to identify and engage [Your Target Audience], showcasing our [Your Unique Value Proposition] and addressing their [Your Key Challenges] to drive conversions."
  },
  {
    "id": 987,
    "cat": "business",
    "title": "Brand Sales Strategy: Design a product configurator for that allows",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Design a product configurator for  that allows  to customise…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a product configurator for [Your Business] that allows [Your Target Audience] to customise our offerings based on their specific needs and [Your Key Challenges], highlighting our [Your Unique Value Proposition] and streamlining the sales process."
  },
  {
    "id": 988,
    "cat": "business",
    "title": "Brand Sales Strategy: Create a sales playbook for that outlines",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Create a sales playbook for  that outlines best practices and strategi…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a sales playbook for [Your Business] that outlines best practices and strategies for effectively communicating our [Your Unique Value Proposition] to [Your Target Audience] and overcoming their [Your Key Challenges] throughout the sales cycle."
  },
  {
    "id": 989,
    "cat": "business",
    "title": "Brand Sales Strategy: Develop a customer success program for that",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Develop a customer success program for  that proactively supports <per…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a customer success program for [Your Business] that proactively supports [Your Target Audience] in achieving their goals and overcoming [Your Key Challenges], reinforcing the value of our [Your Unique Value Proposition] and driving long-term loyalty."
  },
  {
    "id": 990,
    "cat": "business",
    "title": "Brand Sales Strategy: Implement a retargeting campaign for that re-engages",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Implement a retargeting campaign for  that re-engages  who ha…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Implement a retargeting campaign for [Your Business] that re-engages [Your Target Audience] who have shown interest in our [Your Unique Value Proposition] but haven't yet converted, addressing their specific [Your Key Challenges] and encouraging them to take action."
  },
  {
    "id": 991,
    "cat": "business",
    "title": "Brand Sales Strategy: Design a product sampling strategy for that",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Design a product sampling strategy for  that allows  to exper…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a product sampling strategy for [Your Business] that allows [Your Target Audience] to experience our [Your Unique Value Proposition] firsthand, addressing their specific [Your Key Challenges] and lowering barriers to purchase."
  },
  {
    "id": 992,
    "cat": "business",
    "title": "Brand Sales Strategy: Create a sales and marketing alignment plan",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Create a sales and marketing alignment plan for  that ensures both tea…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a sales and marketing alignment plan for [Your Business] that ensures both teams are effectively communicating our [Your Unique Value Proposition] to [Your Target Audience] and addressing their [Your Key Challenges] throughout the customer journey."
  },
  {
    "id": 993,
    "cat": "business",
    "title": "Brand Sales Strategy: Develop a customer education program for that",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Develop a customer education program for  that empowers  with…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a customer education program for [Your Business] that empowers [Your Target Audience] with the knowledge and skills to maximise the value of our [Your Unique Value Proposition], overcoming any [Your Key Challenges] and driving long-term success."
  },
  {
    "id": 994,
    "cat": "business",
    "title": "Brand Sales Strategy: Implement a predictive analytics model for that",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Implement a predictive analytics model for  that identifies high-poten…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Implement a predictive analytics model for [Your Business] that identifies high-potential [Your Target Audience] based on their behaviour and [Your Key Challenges], allowing us to proactively engage them with our [Your Unique Value Proposition]."
  },
  {
    "id": 995,
    "cat": "business",
    "title": "Brand Sales Strategy: Design a product recommendation engine for that",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Design a product recommendation engine for  that suggests relevant off…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a product recommendation engine for [Your Business] that suggests relevant offerings to [Your Target Audience] based on their purchase history, [Your Key Challenges], and engagement with our [Your Unique Value Proposition]."
  },
  {
    "id": 996,
    "cat": "business",
    "title": "Brand Sales Strategy: Create a sales territory plan for that",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Create a sales territory plan for  that optimises coverage and resourc…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a sales territory plan for [Your Business] that optimises coverage and resource allocation based on the distribution of [Your Target Audience] and their specific [Your Key Challenges], ensuring our [Your Unique Value Proposition] is effectively communicated in each market."
  },
  {
    "id": 997,
    "cat": "business",
    "title": "Brand Sales Strategy: Develop a customer feedback survey for that",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Develop a customer feedback survey for  that gathers insights from <pe…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Develop a customer feedback survey for [Your Business] that gathers insights from [Your Target Audience] on how well our [Your Unique Value Proposition] is addressing their [Your Key Challenges], allowing us to identify areas for improvement and optimization."
  },
  {
    "id": 998,
    "cat": "business",
    "title": "Brand Sales Strategy: Implement a lead scoring model for that",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Implement a lead scoring model for  that prioritises  based o…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Implement a lead scoring model for [Your Business] that prioritises [Your Target Audience] based on their engagement with our [Your Unique Value Proposition], [Your Key Challenges], and likelihood to convert, enabling our sales team to focus on the most promising opportunities."
  },
  {
    "id": 999,
    "cat": "business",
    "title": "Brand Sales Strategy: Design a product demo script for that",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Design a product demo script for  that effectively showcases our…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Design a product demo script for [Your Business] that effectively showcases our [Your Unique Value Proposition] to [Your Target Audience], addressing their specific [Your Key Challenges] and guiding them towards a purchase decision."
  },
  {
    "id": 1000,
    "cat": "business",
    "title": "Brand Sales Strategy: Create a sales coaching program for that",
    "source": "Brand Sales Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on brand sales strategy for [Your Business]",
      "A": "Create a sales coaching program for  that empowers our team with the s…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a sales coaching program for [Your Business] that empowers our team with the skills and knowledge to effectively communicate our [Your Unique Value Proposition] to [Your Target Audience], overcome objections, and address their unique [Your Key Challenges] throughout the sales process."
  },
  {
    "id": 1001,
    "cat": "business",
    "title": "CRM Strategy: What are the top 3 goals you",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "What are the top 3 goals you want to achieve with your CRM strategy for <your bu…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What are the top 3 goals you want to achieve with your CRM strategy for [your business]? How will these help you better serve [Your Target Audience] and highlight your [Your Unique Value Proposition]?"
  },
  {
    "id": 1002,
    "cat": "business",
    "title": "CRM Strategy: Describe the key characteristics, needs and pain",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "Describe the key characteristics, needs and pain points of  that your C…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Describe the key characteristics, needs and pain points of [Your Target Audience] that your CRM strategy for [your business] should address. How can you tailor your messaging and offerings to resonate with them?"
  },
  {
    "id": 1003,
    "cat": "business",
    "title": "CRM Strategy: What are the biggest you anticipate in",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "What are the biggest  you anticipate in implementing a CRM system fo…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What are the biggest [Your Key Challenges] you anticipate in implementing a CRM system for [your business]? How do you plan to overcome these to ensure a successful rollout and adoption?"
  },
  {
    "id": 1004,
    "cat": "business",
    "title": "CRM Strategy: How can you leverage your in your",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "How can you leverage your  in your CRM strategy to differentiate <your busi…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How can you leverage your [Your Unique Value Proposition] in your CRM strategy to differentiate [your business] from competitors and attract more customers that match [Your Target Audience]?"
  },
  {
    "id": 1005,
    "cat": "business",
    "title": "CRM Strategy: What specific features and capabilities do you",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "What specific features and capabilities do you need in a CRM system to effective…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What specific features and capabilities do you need in a CRM system to effectively manage relationships with [Your Target Audience] and deliver on your [Your Unique Value Proposition] for [your business]?"
  },
  {
    "id": 1006,
    "cat": "business",
    "title": "CRM Strategy: Outline the customer journey for when interacting",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "Outline the customer journey for  when interacting with…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Outline the customer journey for [Your Target Audience] when interacting with [your business]. What touchpoints and interactions should your CRM strategy prioritise to provide a seamless experience that highlights your [Your Unique Value Proposition]?"
  },
  {
    "id": 1007,
    "cat": "business",
    "title": "CRM Strategy: How will you measure the success and",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "How will you measure the success and ROI of your CRM strategy for <your business…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How will you measure the success and ROI of your CRM strategy for [your business]? Define 3-5 key metrics that tie to your goals for serving [Your Target Audience] and reinforcing your [Your Unique Value Proposition]."
  },
  {
    "id": 1008,
    "cat": "business",
    "title": "CRM Strategy: What data and insights do you need",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "What data and insights do you need to capture in your CRM system to deeply under…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What data and insights do you need to capture in your CRM system to deeply understand [Your Target Audience] and continuously improve how [your business] meets their needs and delivers your [Your Unique Value Proposition]?"
  },
  {
    "id": 1009,
    "cat": "business",
    "title": "CRM Strategy: How can your CRM strategy help proactively",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "How can your CRM strategy help  proactively identify and address…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How can your CRM strategy help [your business] proactively identify and address potential issues or concerns for [Your Target Audience] before they escalate into bigger [Your Key Challenges]?"
  },
  {
    "id": 1010,
    "cat": "business",
    "title": "CRM Strategy: What processes and workflows will you implement",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "What processes and workflows will you implement in your CRM system to streamline…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What processes and workflows will you implement in your CRM system to streamline and optimise how [your business] interacts with [Your Target Audience] across marketing, sales and service?"
  },
  {
    "id": 1011,
    "cat": "business",
    "title": "CRM Strategy: Describe your vision for how your CRM",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "Describe your vision for how your CRM strategy will transform  in…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Describe your vision for how your CRM strategy will transform [your business] in the next 1-3 years. How will it evolve your relationships with [Your Target Audience] and sharpen your [Your Unique Value Proposition]?"
  },
  {
    "id": 1012,
    "cat": "business",
    "title": "CRM Strategy: What are the most important things your",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "What are the most important things your CRM strategy must get right from the sta…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What are the most important things your CRM strategy must get right from the start to earn the trust and loyalty of [Your Target Audience] as you work to overcome [Your Key Challenges] and establish your [Your Unique Value Proposition]?"
  },
  {
    "id": 1013,
    "cat": "business",
    "title": "CRM Strategy: How will you ensure data quality and",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "How will you ensure data quality and integrity in your CRM system to provide <yo…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How will you ensure data quality and integrity in your CRM system to provide [your business] with an accurate, up-to-date view of [Your Target Audience] and track progress against your [Your Unique Value Proposition]?"
  },
  {
    "id": 1014,
    "cat": "business",
    "title": "CRM Strategy: What training and support will you provide",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "What training and support will you provide to get your team up to speed on your…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What training and support will you provide to get your team up to speed on your new CRM strategy and enable them to effectively communicate your [Your Unique Value Proposition] to [Your Target Audience]?"
  },
  {
    "id": 1015,
    "cat": "business",
    "title": "CRM Strategy: How can your CRM strategy enable to",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "How can your CRM strategy enable  to identify high-value opportun…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How can your CRM strategy enable [your business] to identify high-value opportunities to upsell or cross-sell additional offerings that complement your [Your Unique Value Proposition] and better serve [Your Target Audience]?"
  },
  {
    "id": 1016,
    "cat": "business",
    "title": "CRM Strategy: What integrations and connections will you set",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "What integrations and connections will you set up between your CRM system and ot…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What integrations and connections will you set up between your CRM system and other key tools to maximise efficiency and ensure [your business] has a 360 view of [Your Target Audience]?"
  },
  {
    "id": 1017,
    "cat": "business",
    "title": "CRM Strategy: How will you segment and prioritise different",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "How will you segment and prioritise different groups within  in your CR…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How will you segment and prioritise different groups within [Your Target Audience] in your CRM strategy? What criteria will you use to tailor engagement and highlight your [Your Unique Value Proposition]?"
  },
  {
    "id": 1018,
    "cat": "business",
    "title": "CRM Strategy: What self-service and automation capabilities can you",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "What self-service and automation capabilities can you implement in your CRM syst…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What self-service and automation capabilities can you implement in your CRM system to empower [Your Target Audience] and free up time for [your business] to focus on higher-impact activities?"
  },
  {
    "id": 1019,
    "cat": "business",
    "title": "CRM Strategy: How can your CRM strategy help break",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "How can your CRM strategy help break down silos between different functions and…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How can your CRM strategy help break down silos between different functions and unify [your business] around delivering an exceptional end-to-end experience to [Your Target Audience] that showcases your [Your Unique Value Proposition]?"
  },
  {
    "id": 1020,
    "cat": "business",
    "title": "CRM Strategy: What feedback loops and voice of customer",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "What feedback loops and voice of customer programs will you build into your CRM…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What feedback loops and voice of customer programs will you build into your CRM strategy to continuously gather input from [Your Target Audience] and innovate your products, services and [Your Unique Value Proposition]?"
  },
  {
    "id": 1021,
    "cat": "business",
    "title": "CRM Strategy: Outline your plan for rolling out your",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "Outline your plan for rolling out your CRM strategy in phases to gradually build…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Outline your plan for rolling out your CRM strategy in phases to gradually build capabilities and prove value to stakeholders while mitigating [Your Key Challenges] and risks for [your business]."
  },
  {
    "id": 1022,
    "cat": "business",
    "title": "CRM Strategy: How will you leverage data and insights",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "How will you leverage data and insights from your CRM system to personalise mark…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How will you leverage data and insights from your CRM system to personalise marketing, sales and service interactions with [Your Target Audience] and reinforce your [Your Unique Value Proposition] at scale?"
  },
  {
    "id": 1023,
    "cat": "business",
    "title": "CRM Strategy: What governance framework and processes will you",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "What governance framework and processes will you put in place to ensure proper u…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What governance framework and processes will you put in place to ensure proper use and management of [Your Target Audience] data in your CRM system and avoid potential [Your Key Challenges]?"
  },
  {
    "id": 1024,
    "cat": "business",
    "title": "CRM Strategy: How can your CRM strategy help identify",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "How can your CRM strategy help  identify and nurture relationship…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How can your CRM strategy help [your business] identify and nurture relationships with key influencers and decision makers within [Your Target Audience] to accelerate sales cycles and drive growth?"
  },
  {
    "id": 1025,
    "cat": "business",
    "title": "CRM Strategy: What metrics and dashboards will you set",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "What metrics and dashboards will you set up in your CRM system to track and repo…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What metrics and dashboards will you set up in your CRM system to track and report on the health of your business's relationship with [Your Target Audience] and progress in delivering your [Your Unique Value Proposition]?"
  },
  {
    "id": 1026,
    "cat": "business",
    "title": "CRM Strategy: How will you use your CRM strategy",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "How will you use your CRM strategy to standardise and optimise key processes lik…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How will you use your CRM strategy to standardise and optimise key processes like lead management, opportunity tracking, and customer service to better serve [Your Target Audience] and differentiate your [Your Unique Value Proposition]?"
  },
  {
    "id": 1027,
    "cat": "business",
    "title": "CRM Strategy: What alerts and notifications can you configure",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "What alerts and notifications can you configure in your CRM system to proactivel…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What alerts and notifications can you configure in your CRM system to proactively flag potential issues or opportunities with [Your Target Audience] for [your business] to act on?"
  },
  {
    "id": 1028,
    "cat": "business",
    "title": "CRM Strategy: How can you leverage AI and predictive",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "How can you leverage AI and predictive analytics in your CRM strategy to anticip…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How can you leverage AI and predictive analytics in your CRM strategy to anticipate the needs of [Your Target Audience], tailor engagement, and sharpen your [Your Unique Value Proposition]?"
  },
  {
    "id": 1029,
    "cat": "business",
    "title": "CRM Strategy: What best practices and processes will you",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "What best practices and processes will you implement to ensure ongoing data hygi…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What best practices and processes will you implement to ensure ongoing data hygiene in your CRM system so [your business] can depend on it as a trusted source of truth about [Your Target Audience]?"
  },
  {
    "id": 1030,
    "cat": "business",
    "title": "CRM Strategy: How will you structure your CRM system",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "How will you structure your CRM system to track and manage the complete lifecycl…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How will you structure your CRM system to track and manage the complete lifecycle of your relationship with [Your Target Audience], from initial awareness through to loyal advocacy for [your business] and [Your Unique Value Proposition]?"
  },
  {
    "id": 1031,
    "cat": "business",
    "title": "CRM Strategy: What change management plan will you execute",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "What change management plan will you execute to drive adoption and proper usage…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What change management plan will you execute to drive adoption and proper usage of your CRM strategy across the different teams in [your business] that interact with [Your Target Audience]?"
  },
  {
    "id": 1032,
    "cat": "business",
    "title": "CRM Strategy: How can you use your CRM strategy",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "How can you use your CRM strategy to identify and execute personalised nurture c…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How can you use your CRM strategy to identify and execute personalised nurture campaigns that progressively educate [Your Target Audience] about your [Your Unique Value Proposition] and guide them through the customer journey?"
  },
  {
    "id": 1033,
    "cat": "business",
    "title": "CRM Strategy: What scripts and templates will you build",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "What scripts and templates will you build into your CRM system to ensure your te…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What scripts and templates will you build into your CRM system to ensure your team delivers consistent, on-brand messaging to [Your Target Audience] that reinforces your [Your Unique Value Proposition] across different channels?"
  },
  {
    "id": 1034,
    "cat": "business",
    "title": "CRM Strategy: How will you leverage your CRM system",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "How will you leverage your CRM system to test and optimise different engagement…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How will you leverage your CRM system to test and optimise different engagement approaches with [Your Target Audience] and continuously refine your strategy based on what resonates and best highlights your [Your Unique Value Proposition]?"
  },
  {
    "id": 1035,
    "cat": "business",
    "title": "CRM Strategy: What data privacy and security measures will",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "What data privacy and security measures will you implement in your CRM system to…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What data privacy and security measures will you implement in your CRM system to safeguard information about [Your Target Audience] and mitigate potential [Your Key Challenges] or liabilities for [your business]?"
  },
  {
    "id": 1036,
    "cat": "business",
    "title": "CRM Strategy: How can you use your CRM strategy",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "How can you use your CRM strategy to create a unified view of  that com…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How can you use your CRM strategy to create a unified view of [Your Target Audience] that combines demographic, firmographic, behavioural and transactional data to surface actionable insights?"
  },
  {
    "id": 1037,
    "cat": "business",
    "title": "CRM Strategy: What processes will you put in place",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "What processes will you put in place to ensure your CRM system stays up-to-date…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What processes will you put in place to ensure your CRM system stays up-to-date as [Your Target Audience] information changes so [your business] can maintain an accurate understanding of your customers?"
  },
  {
    "id": 1038,
    "cat": "business",
    "title": "CRM Strategy: How will you leverage your CRM strategy",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "How will you leverage your CRM strategy to create compelling case studies and pr…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How will you leverage your CRM strategy to create compelling case studies and proof points that showcase your [Your Unique Value Proposition] and the value you've delivered to [Your Target Audience]?"
  },
  {
    "id": 1039,
    "cat": "business",
    "title": "CRM Strategy: What feedback and listening mechanisms will you",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "What feedback and listening mechanisms will you build into your CRM strategy to…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What feedback and listening mechanisms will you build into your CRM strategy to capture the voice of [Your Target Audience], rapidly address concerns, and strengthen relationships with [your business]?"
  },
  {
    "id": 1040,
    "cat": "business",
    "title": "CRM Strategy: How can you use your CRM system",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "How can you use your CRM system to identify and track key accounts that represen…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How can you use your CRM system to identify and track key accounts that represent significant growth potential for [your business] based on their fit with [Your Target Audience]?"
  },
  {
    "id": 1041,
    "cat": "business",
    "title": "CRM Strategy: What workflows and collaboration features will you",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "What workflows and collaboration features will you implement in your CRM system…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What workflows and collaboration features will you implement in your CRM system to ensure seamless handoffs between different functions as they work together to serve [Your Target Audience] and deliver your [Your Unique Value Proposition]?"
  },
  {
    "id": 1042,
    "cat": "business",
    "title": "CRM Strategy: How will you leverage data visualisation and",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "How will you leverage data visualisation and reporting capabilities in your CRM…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How will you leverage data visualisation and reporting capabilities in your CRM system to glean insights that help [your business] level up your understanding of [Your Target Audience] and identify new opportunities aligned to your [Your Unique Value Proposition]?"
  },
  {
    "id": 1043,
    "cat": "business",
    "title": "CRM Strategy: What processes will you implement to ensure",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "What processes will you implement to ensure learnings and best practices from yo…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What processes will you implement to ensure learnings and best practices from your top performers are captured in your CRM strategy and made available to the rest of your team as they engage [Your Target Audience]?"
  },
  {
    "id": 1044,
    "cat": "business",
    "title": "CRM Strategy: How can you use your CRM system",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "How can you use your CRM system to develop and track against SLAs for key touchp…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How can you use your CRM system to develop and track against SLAs for key touchpoints and interactions with [Your Target Audience] to ensure your team consistently delivers on your [Your Unique Value Proposition]?"
  },
  {
    "id": 1045,
    "cat": "business",
    "title": "CRM Strategy: What third-party data sources and appends can",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "What third-party data sources and appends can you integrate into your CRM system…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What third-party data sources and appends can you integrate into your CRM system to enrich your understanding of [Your Target Audience] and identify new opportunities to highlight your [Your Unique Value Proposition]?"
  },
  {
    "id": 1046,
    "cat": "business",
    "title": "CRM Strategy: How will you enable your sales team",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "How will you enable your sales team to leverage your CRM strategy to deliver ins…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How will you enable your sales team to leverage your CRM strategy to deliver insights and perspectives to [Your Target Audience] that challenge their thinking and position your [Your Unique Value Proposition] as uniquely valuable?"
  },
  {
    "id": 1047,
    "cat": "business",
    "title": "CRM Strategy: What enablement materials and sales collateral will",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "What enablement materials and sales collateral will you make available through y…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What enablement materials and sales collateral will you make available through your CRM system to arm your team to effectively communicate your [Your Unique Value Proposition] to [Your Target Audience] across different scenarios?"
  },
  {
    "id": 1048,
    "cat": "business",
    "title": "CRM Strategy: How can you use your CRM strategy",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "How can you use your CRM strategy to create a cross-functional \"voice of the cus…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How can you use your CRM strategy to create a cross-functional \"voice of the customer\" program that ensures the needs of [Your Target Audience] are proactively communicated and addressed across [your business]?"
  },
  {
    "id": 1049,
    "cat": "business",
    "title": "CRM Strategy: What \"next best action\" guidance and recommendations",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "What \"next best action\" guidance and recommendations can you surface through you…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "What \"next best action\" guidance and recommendations can you surface through your CRM system to optimise how your team engages [Your Target Audience] and reinforces your [Your Unique Value Proposition] in every interaction?"
  },
  {
    "id": 1050,
    "cat": "business",
    "title": "CRM Strategy: How will you socialise wins and success",
    "source": "CRM Strategy",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on crm strategy for [Your Business]",
      "A": "How will you socialise wins and success stories across  that demo…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "How will you socialise wins and success stories across [your business] that demonstrate the impact of your CRM strategy in enabling better understanding and service of [Your Target Audience] in a way that only your [Your Unique Value Proposition] makes possible?"
  },
  {
    "id": 1051,
    "cat": "work",
    "title": "Productivity: Summarise the key points from in a",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Summarise the key points from  in a concise bullet po…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Summarise the key points from [meeting notes or document] in a concise bullet point list."
  },
  {
    "id": 1052,
    "cat": "work",
    "title": "Productivity: Create a prioritised to-do list for my",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Create a prioritised to-do list for my  based on the following goa…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a prioritised to-do list for my [project name] based on the following goals: [list goals]"
  },
  {
    "id": 1053,
    "cat": "work",
    "title": "Productivity: Suggest 5 ways I can improve my",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Suggest 5 ways I can improve my time management skills to boost my productivity.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest 5 ways I can improve my time management skills to boost my productivity."
  },
  {
    "id": 1054,
    "cat": "work",
    "title": "Productivity: Help me break down this large task",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Help me break down this large task  into smaller, manageable subt…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Help me break down this large task [describe task] into smaller, manageable subtasks."
  },
  {
    "id": 1055,
    "cat": "work",
    "title": "Productivity: Generate a template for a that I",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Generate a template for a  that I can reuse to save time.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a template for a [type of document] that I can reuse to save time."
  },
  {
    "id": 1056,
    "cat": "work",
    "title": "Productivity: Provide a list of 10 productivity apps",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Provide a list of 10 productivity apps or tools relevant to my <industry or job…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Provide a list of 10 productivity apps or tools relevant to my [industry or job role]."
  },
  {
    "id": 1057,
    "cat": "work",
    "title": "Productivity: Offer tips for staying focused and avoiding",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Offer tips for staying focused and avoiding distractions while working on <speci…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Offer tips for staying focused and avoiding distractions while working on [specific task]."
  },
  {
    "id": 1058,
    "cat": "work",
    "title": "Productivity: Analyse my daily schedule and suggest areas",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Analyse my daily schedule and suggest areas where I can optimise my time usage.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Analyse my daily schedule and suggest areas where I can optimise my time usage."
  },
  {
    "id": 1059,
    "cat": "work",
    "title": "Productivity: Create a checklist of essential steps for",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Create a checklist of essential steps for completing <specific process or proced…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a checklist of essential steps for completing [specific process or procedure]."
  },
  {
    "id": 1060,
    "cat": "work",
    "title": "Productivity: Suggest strategies for effectively prioritising tasks when",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Suggest strategies for effectively prioritising tasks when everything seems urge…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest strategies for effectively prioritising tasks when everything seems urgent."
  },
  {
    "id": 1061,
    "cat": "work",
    "title": "Productivity: Help me set SMART goals for my",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Help me set SMART goals for my .…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Help me set SMART goals for my [project or personal development]."
  },
  {
    "id": 1062,
    "cat": "work",
    "title": "Productivity: Provide a template for a weekly status",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Provide a template for a weekly status report to keep my team informed of my pro…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Provide a template for a weekly status report to keep my team informed of my progress."
  },
  {
    "id": 1063,
    "cat": "work",
    "title": "Productivity: Offer advice on how to handle procrastination",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Offer advice on how to handle procrastination and stay motivated.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Offer advice on how to handle procrastination and stay motivated."
  },
  {
    "id": 1064,
    "cat": "work",
    "title": "Productivity: Generate a list of resources (books, articles",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Generate a list of resources (books, articles, videos) to learn more about <prod…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of resources (books, articles, videos) to learn more about [productivity topic]."
  },
  {
    "id": 1065,
    "cat": "work",
    "title": "Productivity: Suggest techniques for improving my concentration and",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Suggest techniques for improving my concentration and focus during work hours.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest techniques for improving my concentration and focus during work hours."
  },
  {
    "id": 1066,
    "cat": "work",
    "title": "Productivity: Create a schedule for tackling my backlog",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Create a schedule for tackling my backlog of  over the next <tim…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Create a schedule for tackling my backlog of [specific tasks] over the next [time frame]."
  },
  {
    "id": 1067,
    "cat": "work",
    "title": "Productivity: Provide tips for effective email management to",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Provide tips for effective email management to reduce time spent on emails.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Provide tips for effective email management to reduce time spent on emails."
  },
  {
    "id": 1068,
    "cat": "work",
    "title": "Productivity: Help me identify tasks that I can",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Help me identify tasks that I can delegate or automate to free up my time.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Help me identify tasks that I can delegate or automate to free up my time."
  },
  {
    "id": 1069,
    "cat": "work",
    "title": "Productivity: Offer strategies for saying \"no\" to non-essential",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Offer strategies for saying \"no\" to non-essential tasks or requests.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Offer strategies for saying \"no\" to non-essential tasks or requests."
  },
  {
    "id": 1070,
    "cat": "work",
    "title": "Productivity: Generate a template for meeting agendas to",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Generate a template for meeting agendas to ensure productive and efficient meeti…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a template for meeting agendas to ensure productive and efficient meetings."
  },
  {
    "id": 1071,
    "cat": "work",
    "title": "Productivity: Suggest ways to optimise my workspace for",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Suggest ways to optimise my workspace for increased productivity and focus.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest ways to optimise my workspace for increased productivity and focus."
  },
  {
    "id": 1072,
    "cat": "work",
    "title": "Productivity: Provide a list of quick, energising break",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Provide a list of quick, energising break ideas to maintain productivity through…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Provide a list of quick, energising break ideas to maintain productivity throughout the day."
  },
  {
    "id": 1073,
    "cat": "work",
    "title": "Productivity: Help me create a habit tracker to",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Help me create a habit tracker to monitor my progress on <specific habit or goal…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Help me create a habit tracker to monitor my progress on [specific habit or goal]."
  },
  {
    "id": 1074,
    "cat": "work",
    "title": "Productivity: Offer advice on overcoming writer's block or",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Offer advice on overcoming writer's block or creative slumps.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Offer advice on overcoming writer's block or creative slumps."
  },
  {
    "id": 1075,
    "cat": "work",
    "title": "Productivity: Generate a list of productivity quotes for",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Generate a list of productivity quotes for daily motivation and inspiration.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of productivity quotes for daily motivation and inspiration."
  },
  {
    "id": 1076,
    "cat": "work",
    "title": "Productivity: Suggest techniques for effective brainstorming and idea",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Suggest techniques for effective brainstorming and idea generation.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest techniques for effective brainstorming and idea generation."
  },
  {
    "id": 1077,
    "cat": "work",
    "title": "Productivity: Provide tips for maintaining work-life balance and",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Provide tips for maintaining work-life balance and avoiding burnout.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Provide tips for maintaining work-life balance and avoiding burnout."
  },
  {
    "id": 1078,
    "cat": "work",
    "title": "Productivity: Help me create a system for organising",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Help me create a system for organising and prioritising my .…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Help me create a system for organising and prioritising my [emails/files/notes]."
  },
  {
    "id": 1079,
    "cat": "work",
    "title": "Productivity: Offer strategies for effective decision-making to avoid",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Offer strategies for effective decision-making to avoid analysis paralysis.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Offer strategies for effective decision-making to avoid analysis paralysis."
  },
  {
    "id": 1080,
    "cat": "work",
    "title": "Productivity: Generate a template for a project proposal",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Generate a template for a project proposal to streamline the proposal process.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a template for a project proposal to streamline the proposal process."
  },
  {
    "id": 1081,
    "cat": "work",
    "title": "Productivity: Suggest ways to leverage technology to automate",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Suggest ways to leverage technology to automate repetitive tasks in my <industry…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest ways to leverage technology to automate repetitive tasks in my [industry or job role]."
  },
  {
    "id": 1082,
    "cat": "work",
    "title": "Productivity: Provide a list of productivity podcasts or",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Provide a list of productivity podcasts or blogs to follow for continuous learni…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Provide a list of productivity podcasts or blogs to follow for continuous learning."
  },
  {
    "id": 1083,
    "cat": "work",
    "title": "Productivity: Help me identify my peak productivity hours",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Help me identify my peak productivity hours and optimise my schedule accordingly…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Help me identify my peak productivity hours and optimise my schedule accordingly."
  },
  {
    "id": 1084,
    "cat": "work",
    "title": "Productivity: Offer advice on effective multitasking and context",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Offer advice on effective multitasking and context switching.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Offer advice on effective multitasking and context switching."
  },
  {
    "id": 1085,
    "cat": "work",
    "title": "Productivity: Generate a list of quick, healthy snack",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Generate a list of quick, healthy snack ideas to maintain energy levels througho…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of quick, healthy snack ideas to maintain energy levels throughout the day."
  },
  {
    "id": 1086,
    "cat": "work",
    "title": "Productivity: Suggest strategies for overcoming perfectionism and embra…",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Suggest strategies for overcoming perfectionism and embracing \"good enough.\"…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest strategies for overcoming perfectionism and embracing \"good enough.\""
  },
  {
    "id": 1087,
    "cat": "work",
    "title": "Productivity: Provide tips for effective note-taking during meetings",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Provide tips for effective note-taking during meetings or lectures.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Provide tips for effective note-taking during meetings or lectures."
  },
  {
    "id": 1088,
    "cat": "work",
    "title": "Productivity: Help me create a system for tracking",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Help me create a system for tracking and following up on important tasks and dea…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Help me create a system for tracking and following up on important tasks and deadlines."
  },
  {
    "id": 1089,
    "cat": "work",
    "title": "Productivity: Offer advice on how to handle interruptions",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Offer advice on how to handle interruptions and distractions in the workplace.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Offer advice on how to handle interruptions and distractions in the workplace."
  },
  {
    "id": 1090,
    "cat": "work",
    "title": "Productivity: Generate a template for a project timeline",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Generate a template for a project timeline to help me stay on track.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a template for a project timeline to help me stay on track."
  },
  {
    "id": 1091,
    "cat": "work",
    "title": "Productivity: Suggest techniques for improving my typing speed",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Suggest techniques for improving my typing speed and accuracy.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest techniques for improving my typing speed and accuracy."
  },
  {
    "id": 1092,
    "cat": "work",
    "title": "Productivity: Provide a list of productivity-boosting browser extensions",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Provide a list of productivity-boosting browser extensions for .…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Provide a list of productivity-boosting browser extensions for [my browser]."
  },
  {
    "id": 1093,
    "cat": "work",
    "title": "Productivity: Help me identify tasks that I can",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Help me identify tasks that I can batch together for improved efficiency.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Help me identify tasks that I can batch together for improved efficiency."
  },
  {
    "id": 1094,
    "cat": "work",
    "title": "Productivity: Offer strategies for effective collaboration and communic…",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Offer strategies for effective collaboration and communication with remote teams…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Offer strategies for effective collaboration and communication with remote teams."
  },
  {
    "id": 1095,
    "cat": "work",
    "title": "Productivity: Generate a list of desk exercises or",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Generate a list of desk exercises or stretches to maintain physical well-being w…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of desk exercises or stretches to maintain physical well-being while working."
  },
  {
    "id": 1096,
    "cat": "work",
    "title": "Productivity: Suggest ways to leverage AI and automation",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Suggest ways to leverage AI and automation for data entry and analysis tasks.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest ways to leverage AI and automation for data entry and analysis tasks."
  },
  {
    "id": 1097,
    "cat": "work",
    "title": "Productivity: Provide tips for effective task handover and",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Provide tips for effective task handover and knowledge transfer.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Provide tips for effective task handover and knowledge transfer."
  },
  {
    "id": 1098,
    "cat": "work",
    "title": "Productivity: Help me create a system for tracking",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Help me create a system for tracking and measuring my productivity over time.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Help me create a system for tracking and measuring my productivity over time."
  },
  {
    "id": 1099,
    "cat": "work",
    "title": "Productivity: Offer advice on how to handle stress",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Offer advice on how to handle stress and maintain mental well-being at work.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Offer advice on how to handle stress and maintain mental well-being at work."
  },
  {
    "id": 1100,
    "cat": "work",
    "title": "Productivity: Generate a template for a project post-mortem",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Generate a template for a project post-mortem to identify areas for improvement.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a template for a project post-mortem to identify areas for improvement."
  },
  {
    "id": 1101,
    "cat": "work",
    "title": "Productivity: Suggest techniques for active listening and effective",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Suggest techniques for active listening and effective communication in meetings.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest techniques for active listening and effective communication in meetings."
  },
  {
    "id": 1102,
    "cat": "work",
    "title": "Productivity: Provide a list of keyboard shortcuts for",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Provide a list of keyboard shortcuts for commonly used applications to save time…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Provide a list of keyboard shortcuts for commonly used applications to save time."
  },
  {
    "id": 1103,
    "cat": "work",
    "title": "Productivity: Help me identify tasks that I can",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Help me identify tasks that I can complete in short bursts of time (e.g., 5-10 m…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Help me identify tasks that I can complete in short bursts of time (e.g., 5-10 minutes)."
  },
  {
    "id": 1104,
    "cat": "work",
    "title": "Productivity: Offer strategies for effective problem-solving and decisi…",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Offer strategies for effective problem-solving and decision-making.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Offer strategies for effective problem-solving and decision-making."
  },
  {
    "id": 1105,
    "cat": "work",
    "title": "Productivity: Generate a list of team-building activities to",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Generate a list of team-building activities to boost morale and productivity.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of team-building activities to boost morale and productivity."
  },
  {
    "id": 1106,
    "cat": "work",
    "title": "Productivity: Suggest ways to leverage cloud storage and",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Suggest ways to leverage cloud storage and collaboration tools for improved effi…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest ways to leverage cloud storage and collaboration tools for improved efficiency."
  },
  {
    "id": 1107,
    "cat": "work",
    "title": "Productivity: Provide tips for effective presentation design and",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Provide tips for effective presentation design and delivery.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Provide tips for effective presentation design and delivery."
  },
  {
    "id": 1108,
    "cat": "work",
    "title": "Productivity: Help me create a system for tracking",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Help me create a system for tracking and managing my professional network.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Help me create a system for tracking and managing my professional network."
  },
  {
    "id": 1109,
    "cat": "work",
    "title": "Productivity: Offer advice on how to handle difficult",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Offer advice on how to handle difficult conversations or conflicts at work.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Offer advice on how to handle difficult conversations or conflicts at work."
  },
  {
    "id": 1110,
    "cat": "work",
    "title": "Productivity: Generate a template for a skills matrix",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Generate a template for a skills matrix to identify areas for personal and team…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a template for a skills matrix to identify areas for personal and team development."
  },
  {
    "id": 1111,
    "cat": "work",
    "title": "Productivity: Suggest techniques for speed reading and effective",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Suggest techniques for speed reading and effective information retention.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest techniques for speed reading and effective information retention."
  },
  {
    "id": 1112,
    "cat": "work",
    "title": "Productivity: Provide a list of productivity-boosting mobile apps",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Provide a list of productivity-boosting mobile apps for on-the-go work.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Provide a list of productivity-boosting mobile apps for on-the-go work."
  },
  {
    "id": 1113,
    "cat": "work",
    "title": "Productivity: Help me identify tasks that I can",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Help me identify tasks that I can outsource or delegate to virtual assistants.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Help me identify tasks that I can outsource or delegate to virtual assistants."
  },
  {
    "id": 1114,
    "cat": "work",
    "title": "Productivity: Offer strategies for effective goal setting and",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Offer strategies for effective goal setting and progress tracking.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Offer strategies for effective goal setting and progress tracking."
  },
  {
    "id": 1115,
    "cat": "work",
    "title": "Productivity: Generate a list of icebreaker questions for",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Generate a list of icebreaker questions for productive team meetings.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of icebreaker questions for productive team meetings."
  },
  {
    "id": 1116,
    "cat": "work",
    "title": "Productivity: Suggest ways to leverage data visualisation tools",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Suggest ways to leverage data visualisation tools for more effective communicati…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest ways to leverage data visualisation tools for more effective communication."
  },
  {
    "id": 1117,
    "cat": "work",
    "title": "Productivity: Provide tips for effective email writing and",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Provide tips for effective email writing and etiquette.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Provide tips for effective email writing and etiquette."
  },
  {
    "id": 1118,
    "cat": "work",
    "title": "Productivity: Help me create a system for managing",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Help me create a system for managing and prioritising my learning and developmen…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Help me create a system for managing and prioritising my learning and development."
  },
  {
    "id": 1119,
    "cat": "work",
    "title": "Productivity: Offer advice on how to handle imposter",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Offer advice on how to handle imposter syndrome and build self-confidence.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Offer advice on how to handle imposter syndrome and build self-confidence."
  },
  {
    "id": 1120,
    "cat": "work",
    "title": "Productivity: Generate a template for a project budget",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Generate a template for a project budget to help me manage resources effectively…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a template for a project budget to help me manage resources effectively."
  },
  {
    "id": 1121,
    "cat": "work",
    "title": "Productivity: Suggest techniques for effective brainstorming and mind",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Suggest techniques for effective brainstorming and mind mapping.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest techniques for effective brainstorming and mind mapping."
  },
  {
    "id": 1122,
    "cat": "work",
    "title": "Productivity: Provide a list of productivity-boosting music playlists",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Provide a list of productivity-boosting music playlists or white noise apps.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Provide a list of productivity-boosting music playlists or white noise apps."
  },
  {
    "id": 1123,
    "cat": "work",
    "title": "Productivity: Help me identify tasks that I can",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Help me identify tasks that I can streamline or eliminate altogether.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Help me identify tasks that I can streamline or eliminate altogether."
  },
  {
    "id": 1124,
    "cat": "work",
    "title": "Productivity: Offer strategies for effective networking and relationship",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Offer strategies for effective networking and relationship building.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Offer strategies for effective networking and relationship building."
  },
  {
    "id": 1125,
    "cat": "work",
    "title": "Productivity: Generate a list of ergonomic office equipment",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Generate a list of ergonomic office equipment to improve comfort and productivit…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of ergonomic office equipment to improve comfort and productivity."
  },
  {
    "id": 1126,
    "cat": "work",
    "title": "Productivity: Suggest ways to leverage project management tools",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Suggest ways to leverage project management tools for improved collaboration and…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest ways to leverage project management tools for improved collaboration and efficiency."
  },
  {
    "id": 1127,
    "cat": "work",
    "title": "Productivity: Provide tips for effective proofreading and editing",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Provide tips for effective proofreading and editing.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Provide tips for effective proofreading and editing."
  },
  {
    "id": 1128,
    "cat": "work",
    "title": "Productivity: Help me create a system for tracking",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Help me create a system for tracking and managing my finances and expenses.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Help me create a system for tracking and managing my finances and expenses."
  },
  {
    "id": 1129,
    "cat": "work",
    "title": "Productivity: Offer advice on how to handle criticism",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Offer advice on how to handle criticism and feedback constructively.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Offer advice on how to handle criticism and feedback constructively."
  },
  {
    "id": 1130,
    "cat": "work",
    "title": "Productivity: Generate a template for a project risk",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Generate a template for a project risk assessment to identify and mitigate poten…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a template for a project risk assessment to identify and mitigate potential issues."
  },
  {
    "id": 1131,
    "cat": "work",
    "title": "Productivity: Suggest techniques for effective public speaking and",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Suggest techniques for effective public speaking and presentation skills.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest techniques for effective public speaking and presentation skills."
  },
  {
    "id": 1132,
    "cat": "work",
    "title": "Productivity: Provide a list of productivity-boosting browser bookmarks",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Provide a list of productivity-boosting browser bookmarks and resources.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Provide a list of productivity-boosting browser bookmarks and resources."
  },
  {
    "id": 1133,
    "cat": "work",
    "title": "Productivity: Help me identify tasks that I can",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Help me identify tasks that I can complete offline to reduce screen time.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Help me identify tasks that I can complete offline to reduce screen time."
  },
  {
    "id": 1134,
    "cat": "work",
    "title": "Productivity: Offer strategies for effective time blocking and",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Offer strategies for effective time blocking and scheduling.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Offer strategies for effective time blocking and scheduling."
  },
  {
    "id": 1135,
    "cat": "work",
    "title": "Productivity: Generate a list of team recognition and",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Generate a list of team recognition and appreciation ideas to boost morale.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of team recognition and appreciation ideas to boost morale."
  },
  {
    "id": 1136,
    "cat": "work",
    "title": "Productivity: Suggest ways to leverage automation for social",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Suggest ways to leverage automation for social media and content marketing tasks…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest ways to leverage automation for social media and content marketing tasks."
  },
  {
    "id": 1137,
    "cat": "work",
    "title": "Productivity: Provide tips for effective meeting facilitation and",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Provide tips for effective meeting facilitation and time management.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Provide tips for effective meeting facilitation and time management."
  },
  {
    "id": 1138,
    "cat": "work",
    "title": "Productivity: Help me create a system for tracking",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Help me create a system for tracking and managing my physical and digital files.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Help me create a system for tracking and managing my physical and digital files."
  },
  {
    "id": 1139,
    "cat": "work",
    "title": "Productivity: Offer advice on how to handle change",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Offer advice on how to handle change and adapt to new work situations.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Offer advice on how to handle change and adapt to new work situations."
  },
  {
    "id": 1140,
    "cat": "work",
    "title": "Productivity: Generate a template for a project communication",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Generate a template for a project communication plan to keep stakeholders inform…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a template for a project communication plan to keep stakeholders informed."
  },
  {
    "id": 1141,
    "cat": "work",
    "title": "Productivity: Suggest techniques for effective decision-making under pr…",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Suggest techniques for effective decision-making under pressure.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest techniques for effective decision-making under pressure."
  },
  {
    "id": 1142,
    "cat": "work",
    "title": "Productivity: Provide a list of productivity-boosting office plants",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Provide a list of productivity-boosting office plants and decor ideas.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Provide a list of productivity-boosting office plants and decor ideas."
  },
  {
    "id": 1143,
    "cat": "work",
    "title": "Productivity: Help me identify tasks that I can",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Help me identify tasks that I can complete during my commute or waiting times.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Help me identify tasks that I can complete during my commute or waiting times."
  },
  {
    "id": 1144,
    "cat": "work",
    "title": "Productivity: Offer strategies for effective conflict resolution and",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Offer strategies for effective conflict resolution and negotiation.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Offer strategies for effective conflict resolution and negotiation."
  },
  {
    "id": 1145,
    "cat": "work",
    "title": "Productivity: Generate a list of team-building games and",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Generate a list of team-building games and activities for remote teams.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of team-building games and activities for remote teams."
  },
  {
    "id": 1146,
    "cat": "work",
    "title": "Productivity: Suggest ways to leverage AI for meeting",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Suggest ways to leverage AI for meeting scheduling and calendar management.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest ways to leverage AI for meeting scheduling and calendar management."
  },
  {
    "id": 1147,
    "cat": "work",
    "title": "Productivity: Provide tips for effective task prioritisation based",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Provide tips for effective task prioritisation based on urgency and importance.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Provide tips for effective task prioritisation based on urgency and importance."
  },
  {
    "id": 1148,
    "cat": "work",
    "title": "Productivity: Help me create a system for tracking",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Help me create a system for tracking and managing my personal and professional g…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Help me create a system for tracking and managing my personal and professional goals."
  },
  {
    "id": 1149,
    "cat": "work",
    "title": "Productivity: Offer advice on how to handle failure",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Offer advice on how to handle failure and learn from mistakes.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Offer advice on how to handle failure and learn from mistakes."
  },
  {
    "id": 1150,
    "cat": "work",
    "title": "Productivity: Generate a template for a project status",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Generate a template for a project status report to keep stakeholders updated.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a template for a project status report to keep stakeholders updated."
  },
  {
    "id": 1151,
    "cat": "work",
    "title": "Productivity: Suggest techniques for effective creative problem-solving…",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Suggest techniques for effective creative problem-solving and lateral thinking.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest techniques for effective creative problem-solving and lateral thinking."
  },
  {
    "id": 1152,
    "cat": "work",
    "title": "Productivity: Provide a list of productivity-boosting office layout",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Provide a list of productivity-boosting office layout and design ideas.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Provide a list of productivity-boosting office layout and design ideas."
  },
  {
    "id": 1153,
    "cat": "work",
    "title": "Productivity: Help me identify tasks that I can",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Help me identify tasks that I can complete in advance to avoid last-minute rushe…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Help me identify tasks that I can complete in advance to avoid last-minute rushes."
  },
  {
    "id": 1154,
    "cat": "work",
    "title": "Productivity: Offer strategies for effective stakeholder management and",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Offer strategies for effective stakeholder management and communication.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Offer strategies for effective stakeholder management and communication."
  },
  {
    "id": 1155,
    "cat": "work",
    "title": "Productivity: Generate a list of team energizer activities",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Generate a list of team energizer activities for boosting motivation and engagem…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of team energizer activities for boosting motivation and engagement."
  },
  {
    "id": 1156,
    "cat": "work",
    "title": "Productivity: Suggest ways to leverage AI for transcribing",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Suggest ways to leverage AI for transcribing meeting notes and action items.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest ways to leverage AI for transcribing meeting notes and action items."
  },
  {
    "id": 1157,
    "cat": "work",
    "title": "Productivity: Provide tips for effective task delegation and",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Provide tips for effective task delegation and empowerment of team members.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Provide tips for effective task delegation and empowerment of team members."
  },
  {
    "id": 1158,
    "cat": "work",
    "title": "Productivity: Help me create a system for tracking",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Help me create a system for tracking and managing my personal and professional c…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Help me create a system for tracking and managing my personal and professional contacts."
  },
  {
    "id": 1159,
    "cat": "work",
    "title": "Productivity: Offer advice on how to handle work-related",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Offer advice on how to handle work-related stress and anxiety.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Offer advice on how to handle work-related stress and anxiety."
  },
  {
    "id": 1160,
    "cat": "work",
    "title": "Productivity: Generate a template for a project charter",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Generate a template for a project charter to define project scope and objectives…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a template for a project charter to define project scope and objectives."
  },
  {
    "id": 1161,
    "cat": "work",
    "title": "Productivity: Suggest techniques for effective data analysis and",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Suggest techniques for effective data analysis and insights generation.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest techniques for effective data analysis and insights generation."
  },
  {
    "id": 1162,
    "cat": "work",
    "title": "Productivity: Provide a list of productivity-boosting office snack",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Provide a list of productivity-boosting office snack and beverage ideas.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Provide a list of productivity-boosting office snack and beverage ideas."
  },
  {
    "id": 1163,
    "cat": "work",
    "title": "Productivity: Help me identify tasks that I can",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Help me identify tasks that I can complete in parallel to save time.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Help me identify tasks that I can complete in parallel to save time."
  },
  {
    "id": 1164,
    "cat": "work",
    "title": "Productivity: Offer strategies for effective remote team management",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Offer strategies for effective remote team management and collaboration.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Offer strategies for effective remote team management and collaboration."
  },
  {
    "id": 1165,
    "cat": "work",
    "title": "Productivity: Generate a list of team problem-solving activities",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Generate a list of team problem-solving activities and workshops.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of team problem-solving activities and workshops."
  },
  {
    "id": 1166,
    "cat": "work",
    "title": "Productivity: Suggest ways to leverage AI for data",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Suggest ways to leverage AI for data entry and form filling tasks.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest ways to leverage AI for data entry and form filling tasks."
  },
  {
    "id": 1167,
    "cat": "work",
    "title": "Productivity: Provide tips for effective email filtering and",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Provide tips for effective email filtering and categorization.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Provide tips for effective email filtering and categorization."
  },
  {
    "id": 1168,
    "cat": "work",
    "title": "Productivity: Help me create a system for tracking",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Help me create a system for tracking and managing my personal and professional d…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Help me create a system for tracking and managing my personal and professional development."
  },
  {
    "id": 1169,
    "cat": "work",
    "title": "Productivity: Offer advice on how to handle work-life",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Offer advice on how to handle work-life conflicts and prioritise self-care.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Offer advice on how to handle work-life conflicts and prioritise self-care."
  },
  {
    "id": 1170,
    "cat": "work",
    "title": "Productivity: Generate a template for a project lessons",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Generate a template for a project lessons learned document to capture insights.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a template for a project lessons learned document to capture insights."
  },
  {
    "id": 1171,
    "cat": "work",
    "title": "Productivity: Suggest techniques for effective storytelling and persuasive",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Suggest techniques for effective storytelling and persuasive communication.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest techniques for effective storytelling and persuasive communication."
  },
  {
    "id": 1172,
    "cat": "work",
    "title": "Productivity: Provide a list of productivity-boosting office lighting",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Provide a list of productivity-boosting office lighting and sound ideas.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Provide a list of productivity-boosting office lighting and sound ideas."
  },
  {
    "id": 1173,
    "cat": "work",
    "title": "Productivity: Help me identify tasks that I can",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Help me identify tasks that I can complete using voice commands or dictation.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Help me identify tasks that I can complete using voice commands or dictation."
  },
  {
    "id": 1174,
    "cat": "work",
    "title": "Productivity: Offer strategies for effective cross-functional collabora…",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Offer strategies for effective cross-functional collaboration and alignment.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Offer strategies for effective cross-functional collaboration and alignment."
  },
  {
    "id": 1175,
    "cat": "work",
    "title": "Productivity: Generate a list of team recognition and",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Generate a list of team recognition and reward ideas for celebrating successes.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of team recognition and reward ideas for celebrating successes."
  },
  {
    "id": 1176,
    "cat": "work",
    "title": "Productivity: Suggest ways to leverage AI for document",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Suggest ways to leverage AI for document summarization and key insights extracti…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest ways to leverage AI for document summarization and key insights extraction."
  },
  {
    "id": 1177,
    "cat": "work",
    "title": "Productivity: Provide tips for effective task tracking and",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Provide tips for effective task tracking and progress monitoring.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Provide tips for effective task tracking and progress monitoring."
  },
  {
    "id": 1178,
    "cat": "work",
    "title": "Productivity: Help me create a system for tracking",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Help me create a system for tracking and managing my personal and professional a…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Help me create a system for tracking and managing my personal and professional achievements."
  },
  {
    "id": 1179,
    "cat": "work",
    "title": "Productivity: Offer advice on how to handle work-related",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Offer advice on how to handle work-related travel and remote work challenges.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Offer advice on how to handle work-related travel and remote work challenges."
  },
  {
    "id": 1180,
    "cat": "work",
    "title": "Productivity: Generate a template for a project stakeholder",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Generate a template for a project stakeholder analysis to identify key influence…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a template for a project stakeholder analysis to identify key influencers."
  },
  {
    "id": 1181,
    "cat": "work",
    "title": "Productivity: Suggest techniques for effective data visualisation and",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Suggest techniques for effective data visualisation and presentation.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest techniques for effective data visualisation and presentation."
  },
  {
    "id": 1182,
    "cat": "work",
    "title": "Productivity: Provide a list of productivity-boosting office temperature",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Provide a list of productivity-boosting office temperature and humidity ideas.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Provide a list of productivity-boosting office temperature and humidity ideas."
  },
  {
    "id": 1183,
    "cat": "work",
    "title": "Productivity: Help me identify tasks that I can",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Help me identify tasks that I can complete using keyboard shortcuts or macros.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Help me identify tasks that I can complete using keyboard shortcuts or macros."
  },
  {
    "id": 1184,
    "cat": "work",
    "title": "Productivity: Offer strategies for effective knowledge sharing and",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Offer strategies for effective knowledge sharing and documentation.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Offer strategies for effective knowledge sharing and documentation."
  },
  {
    "id": 1185,
    "cat": "work",
    "title": "Productivity: Generate a list of team wellness and",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Generate a list of team wellness and mindfulness activities for reducing stress.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of team wellness and mindfulness activities for reducing stress."
  },
  {
    "id": 1186,
    "cat": "work",
    "title": "Productivity: Suggest ways to leverage AI for meeting",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Suggest ways to leverage AI for meeting minutes generation and distribution.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest ways to leverage AI for meeting minutes generation and distribution."
  },
  {
    "id": 1187,
    "cat": "work",
    "title": "Productivity: Provide tips for effective task automation and",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Provide tips for effective task automation and workflow optimization.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Provide tips for effective task automation and workflow optimization."
  },
  {
    "id": 1188,
    "cat": "work",
    "title": "Productivity: Help me create a system for tracking",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Help me create a system for tracking and managing my personal and professional f…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Help me create a system for tracking and managing my personal and professional feedback."
  },
  {
    "id": 1189,
    "cat": "work",
    "title": "Productivity: Offer advice on how to handle work-related",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Offer advice on how to handle work-related conflicts and difficult personalities…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Offer advice on how to handle work-related conflicts and difficult personalities."
  },
  {
    "id": 1190,
    "cat": "work",
    "title": "Productivity: Generate a template for a project change",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Generate a template for a project change request form to manage scope changes.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a template for a project change request form to manage scope changes."
  },
  {
    "id": 1191,
    "cat": "work",
    "title": "Productivity: Suggest techniques for effective root cause analysis",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Suggest techniques for effective root cause analysis and problem-solving.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest techniques for effective root cause analysis and problem-solving."
  },
  {
    "id": 1192,
    "cat": "work",
    "title": "Productivity: Provide a list of productivity-boosting office ergonomic",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Provide a list of productivity-boosting office ergonomic and wellness ideas.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Provide a list of productivity-boosting office ergonomic and wellness ideas."
  },
  {
    "id": 1193,
    "cat": "work",
    "title": "Productivity: Help me identify tasks that I can",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Help me identify tasks that I can complete using templates or pre-built assets.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Help me identify tasks that I can complete using templates or pre-built assets."
  },
  {
    "id": 1194,
    "cat": "work",
    "title": "Productivity: Offer strategies for effective risk management and",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Offer strategies for effective risk management and contingency planning.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Offer strategies for effective risk management and contingency planning."
  },
  {
    "id": 1195,
    "cat": "work",
    "title": "Productivity: Generate a list of team skill-sharing and",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Generate a list of team skill-sharing and knowledge transfer activities.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a list of team skill-sharing and knowledge transfer activities."
  },
  {
    "id": 1196,
    "cat": "work",
    "title": "Productivity: Suggest ways to leverage AI for email",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Suggest ways to leverage AI for email categorization and prioritisation.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Suggest ways to leverage AI for email categorization and prioritisation."
  },
  {
    "id": 1197,
    "cat": "work",
    "title": "Productivity: Provide tips for effective task estimation and",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Provide tips for effective task estimation and capacity planning.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Provide tips for effective task estimation and capacity planning."
  },
  {
    "id": 1198,
    "cat": "work",
    "title": "Productivity: Help me create a system for tracking",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Help me create a system for tracking and managing my personal and professional n…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Help me create a system for tracking and managing my personal and professional networks."
  },
  {
    "id": 1199,
    "cat": "work",
    "title": "Productivity: Offer advice on how to handle work-related",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Offer advice on how to handle work-related setbacks and disappointments.…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Offer advice on how to handle work-related setbacks and disappointments."
  },
  {
    "id": 1200,
    "cat": "work",
    "title": "Productivity: Generate a template for a project success",
    "source": "Productivity",
    "model": [
      "chatgpt",
      "gemini",
      "claude"
    ],
    "difficulty": "intermediate",
    "parts": {
      "P": "Work on productivity for [Your Business]",
      "A": "Generate a template for a project success criteria and key performance indicator…",
      "R": "Actionable strategy and detailed recommendations",
      "T": "[Your Target Audience / Persona]",
      "S": "Professional, strategic, data-informed"
    },
    "text": "Generate a template for a project success criteria and key performance indicators."
  }
];

if (window.PROMPTS) {
  window.PROMPTS = window.PROMPTS.concat(hubspotPrompts);
}
})();