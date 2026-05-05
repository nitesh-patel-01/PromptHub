// ===== PROMPTS DATABASE =====
const PROMPTS = [
  // BUSINESS
  { id:1, category:'business', title:'Viral Business Plan Generator', model:'ChatGPT', tag:'Business', text:'Act as a seasoned startup advisor. I want to launch [PRODUCT/SERVICE]. Create a comprehensive 10-section business plan including: executive summary, market analysis, competitive landscape, revenue model, go-to-market strategy, financial projections for 3 years, team structure, risk analysis, and funding requirements. Make it investor-ready with data-backed insights.', copies:12400 },
  { id:2, category:'business', title:'Cold Email That Gets Replies', model:'Claude', tag:'Business', text:'Write a cold email to [TARGET PERSON] at [COMPANY] about [YOUR OFFER]. The email must: be under 100 words, open with a pattern-interrupt hook, reference something specific about their company, make a clear value proposition, end with a low-friction CTA. No generic intros. No clichés. Make it sound human and slightly unconventional.', copies:9800 },
  { id:3, category:'business', title:'SWOT Analysis Pro', model:'ChatGPT', tag:'Business', text:'Conduct a thorough SWOT analysis for [COMPANY/PRODUCT]. For each quadrant (Strengths, Weaknesses, Opportunities, Threats), provide 5 specific, insightful points — not generic ones. Then add a "Strategic Crossover" section showing how strengths can exploit opportunities and how to mitigate threats using strengths.', copies:7200 },

  // CODING
  { id:4, category:'coding', title:'Code Review Expert', model:'Claude', tag:'Coding', text:'You are a senior software engineer with 15 years of experience. Review the following code: [PASTE CODE]. Provide feedback on: 1) Bugs and edge cases, 2) Performance bottlenecks, 3) Security vulnerabilities, 4) Code readability and maintainability, 5) Design pattern improvements. Format as a structured report with severity levels (critical/major/minor).', copies:18600 },
  { id:5, category:'coding', title:'SQL Query Optimizer', model:'ChatGPT', tag:'Coding', text:'Optimize this SQL query for maximum performance: [PASTE QUERY]. Analyze: indexing opportunities, query structure inefficiencies, JOIN optimizations, subquery vs CTE alternatives, and execution plan improvements. Provide the optimized query with comments explaining each change and the expected performance gain.', copies:11300 },
  { id:6, category:'coding', title:'API Documentation Writer', model:'Claude', tag:'Coding', text:'Generate complete API documentation for this endpoint: [PASTE CODE/ENDPOINT]. Include: description, authentication, request parameters (with types, required/optional, defaults), response schema, error codes with explanations, rate limits, and 3 real-world usage examples in curl, Python, and JavaScript. Follow OpenAPI 3.0 standards.', copies:8900 },

  // CREATIVE WRITING
  { id:7, category:'creative', title:'Viral Twitter/X Thread Writer', model:'ChatGPT', tag:'Creative', text:'Write a viral Twitter/X thread about [TOPIC]. Rules: Hook tweet must be shocking or counterintuitive (max 280 chars). Each tweet must end with a reason to read the next. Use pattern: story → insight → lesson → CTA. Include 10 tweets. Make it conversational, not corporate. Add strategic whitespace for mobile reading. End with a strong CTA tweet.', copies:24700 },
  { id:8, category:'creative', title:'Story World Builder', model:'Claude', tag:'Creative', text:'Create a detailed world for a story set in [GENRE/SETTING]. Build: geography and climate, political systems, magic/technology system with hard rules, social hierarchies, religions and mythologies, economy, history (with 3 major turning points), 5 unique cultural customs, and common phrases in the local dialect. Make it feel lived-in and internally consistent.', copies:15200 },
  { id:9, category:'creative', title:'Screenplay Scene Writer', model:'ChatGPT', tag:'Creative', text:'Write a [GENRE] screenplay scene where [CHARACTERS] are [SITUATION]. Use proper screenplay format (INT./EXT., action lines, dialogue). The scene should establish character voice through subtext — what\'s not said matters as much as what is. Include a clear turning point. Keep under 3 pages. Make each line of dialogue earn its place.', copies:6800 },

  // MARKETING
  { id:10, category:'marketing', title:'Product Launch Copy', model:'Claude', tag:'Marketing', text:'Write high-converting launch copy for [PRODUCT]. Create: 1) A punchy headline using the PAS formula, 2) Hero subheading, 3) Three core value props with proof points, 4) Social proof section, 5) FAQ addressing top 3 objections, 6) Urgency-driven CTA. Target audience: [AUDIENCE]. Desired action: [CTA]. Avoid hype — make it credible and specific.', copies:13500 },
  { id:11, category:'marketing', title:'SEO Blog Post Outline', model:'ChatGPT', tag:'Marketing', text:'Create an SEO-optimized outline for a blog post targeting the keyword "[KEYWORD]". Include: title tag (under 60 chars), meta description (under 155 chars), H1, H2s and H3s with semantic keywords naturally included, suggested word count per section, internal linking suggestions, featured snippet optimization for one section, and a FAQ section targeting People Also Ask results.', copies:19200 },
  { id:12, category:'marketing', title:'Instagram Caption Pack', model:'Gemini', tag:'Marketing', text:'Write 5 high-engagement Instagram captions for a post about [PRODUCT/TOPIC] for [BRAND VOICE: casual/luxury/bold]. Each caption should: open with a hook (no "excited to share"), include strategic line breaks for mobile, use 1 question to boost comments, end with a soft CTA. Vary the tone across the 5 options. Include 15 relevant hashtags grouped by size (large/medium/niche).', copies:21000 },

  // IMAGE GENERATION
  { id:13, category:'image', title:'Cinematic Portrait — Midjourney', model:'Midjourney', tag:'Image Gen', text:'[CHARACTER DESCRIPTION], cinematic portrait photography, golden hour lighting, shallow depth of field, 85mm lens, shot on ARRI Alexa, film grain, muted earth tones, emotional gaze, storytelling composition, photorealistic, ultra-detailed skin texture --ar 2:3 --v 6.1 --style raw --stylize 750', copies:32100 },
  { id:14, category:'image', title:'Futuristic City — DALL-E', model:'DALL-E 3', tag:'Image Gen', text:'A megacity in 2157 at dusk. Towering arcologies draped in vertical gardens, neon-lit aerial transit tubes weaving between glass spires, hovercars with soft blue exhaust trails, a violet-tinged sky, street-level markets bustling with diverse crowds, holographic storefronts. Cinematic wide angle, Blade Runner 2049 aesthetic, hyperdetailed, photorealistic.', copies:28400 },
  { id:15, category:'image', title:'Product Photography — AI Studio', model:'Midjourney', tag:'Image Gen', text:'[PRODUCT] product photography, floating on a [SURFACE], ultra clean white studio background, soft box lighting from upper left, subtle reflection below, macro detail shot, commercial photography style, f/8 aperture, 100mm lens, color-graded with slight warm tones, shadow gradient, professional retouching --ar 1:1 --v 6.1 --style raw', copies:17600 },

  // PRODUCTIVITY
  { id:16, category:'productivity', title:'Second Brain Setup', model:'Claude', tag:'Productivity', text:'Design a complete "second brain" personal knowledge management system for someone who works in [FIELD]. Include: folder/tag taxonomy, daily capture workflow (under 10 min/day), weekly review process, monthly synthesis ritual, tools stack recommendation, templates for meeting notes/project briefs/book summaries, and the criteria for what deserves to be saved vs discarded. Make it sustainable for busy people.', copies:14800 },
  { id:17, category:'productivity', title:'Weekly Planner Builder', model:'ChatGPT', tag:'Productivity', text:'Create a hyper-optimized weekly schedule for someone with these constraints: [YOUR CONSTRAINTS]. Goals this week: [GOALS]. Apply: time-blocking, energy level matching (deep work in peaks, admin in troughs), batching similar tasks, buffer time for the unexpected, and a shutdown ritual. Output as a day-by-day schedule with time slots and explanations for each structural decision.', copies:10900 },

  // EDUCATION
  { id:18, category:'education', title:'Feynman Technique Explainer', model:'Claude', tag:'Education', text:'Explain [COMPLEX CONCEPT] using the Feynman Technique: first explain it as if I\'m 12 years old using only everyday analogies and zero jargon. Then layer in complexity gradually across 3 levels. At each level, add one new term with a clear definition. End with the 3 most common misconceptions about this topic and why they\'re wrong. Make it stick.', copies:22300 },
  { id:19, category:'education', title:'Study Plan Generator', model:'ChatGPT', tag:'Education', text:'Create a 30-day study plan for learning [SUBJECT/SKILL] from scratch to intermediate level. I can dedicate [HOURS] per day. Structure it with: weekly themes, daily 25-min Pomodoro sessions with specific micro-goals, spaced repetition review days, practice projects after each module, resource list (free + paid), and measurable milestones to track progress.', copies:16700 },

  // SEO
  { id:20, category:'seo', title:'GEO Content Optimizer', model:'Claude', tag:'SEO & Content', text:'Rewrite this content to be optimized for Generative Engine Optimization (GEO) — making it more likely to be cited by AI search engines like Perplexity, SearchGPT, and Google SGE: [PASTE CONTENT]. Apply: direct answer formatting, clear entity definitions, claim-evidence structure, unique statistics or data points, FAQ integration, and authoritative sourcing language. Maintain the original meaning but restructure for AI retrieval.', copies:8400 },
  { id:21, category:'seo', title:'E-E-A-T Content Builder', model:'ChatGPT', tag:'SEO & Content', text:'Write a 1500-word article on "[TOPIC]" optimized for Google\'s E-E-A-T signals. Include: first-person expert experience anecdotes, specific data with citations, author expertise signals, unique insights not found in top 10 results, trust signals (methodology transparency, limitations acknowledgment), and natural E-A-T vocabulary. The content should feel like it\'s written by a genuine practitioner, not an AI.', copies:11200 },
];

// Render featured prompts on homepage
function renderFeaturedPrompts() {
  const container = document.getElementById('featuredPrompts');
  if (!container) return;
  const featured = PROMPTS.sort(() => 0.5 - Math.random()).slice(0, 6);
  container.innerHTML = featured.map(p => promptCard(p)).join('');
}

// Render all prompts on prompts page
function renderAllPrompts(filter = 'all', query = '') {
  const container = document.getElementById('allPrompts');
  if (!container) return;
  let filtered = PROMPTS;
  if (filter !== 'all') filtered = filtered.filter(p => p.category === filter);
  if (query) {
    const q = query.toLowerCase();
    filtered = filtered.filter(p =>
      p.title.toLowerCase().includes(q) ||
      p.text.toLowerCase().includes(q) ||
      p.tag.toLowerCase().includes(q)
    );
  }
  const countEl = document.getElementById('promptsCount');
  if (countEl) countEl.textContent = `Showing ${filtered.length} prompts`;
  container.innerHTML = filtered.length
    ? filtered.map(p => promptCard(p)).join('')
    : '<p style="color:var(--text-muted);padding:48px 0;text-align:center">No prompts found. Try a different search.</p>';
}

function promptCard(p) {
  return `
  <div class="prompt-card fade-in">
    <div class="prompt-meta">
      <span class="prompt-tag">${p.tag}</span>
      <span class="prompt-model">${p.model}</span>
    </div>
    <h3>${p.title}</h3>
    <div class="prompt-text">${escapeHtml(p.text)}</div>
    <div class="prompt-actions">
      <button class="copy-btn" onclick="copyPrompt(this, ${JSON.stringify(p.text).replace(/'/g,"\\'")})" data-id="${p.id}">
        📋 Copy Prompt
      </button>
      <span class="fire-count">🔥 ${formatNum(p.copies)}</span>
    </div>
  </div>`;
}

function escapeHtml(str) {
  return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function formatNum(n) {
  if (n >= 1000) return (n/1000).toFixed(1) + 'k';
  return n;
}
