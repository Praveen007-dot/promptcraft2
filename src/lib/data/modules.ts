export interface Lesson {
    id: string;
    title: string;
    content: string;
    example?: {
        bad: string;
        good: string;
        explanation: string;
    };
    keyTakeaways?: string[];
    practicePrompt?: string;
}

export interface Module {
    id: number;
    title: string;
    description: string;
    level: 'Beginner' | 'Intermediate' | 'Advanced';
    lessons: Lesson[];
    completed?: boolean;
}

export const MODULES: Module[] = [
    // Existing Module 1
    {
        id: 1,
        title: 'Introduction to Prompting',
        description: 'Learn the fundamentals of AI prompting and why it matters.',
        level: 'Beginner',
        lessons: [
            {
                id: '1-1',
                title: 'What is Prompt Engineering?',
                content: `Prompt engineering is the art and science of crafting effective inputs for AI language models. A well-written prompt can be the difference between a useless response and a powerful, actionable result.

**Why It Matters:**
• **Productivity**: Save hours by getting the right answer on the first try
• **Quality**: Better prompts = better outputs = better outcomes
• **Cost Efficiency**: Fewer retries means lower API costs
• **Competitive Advantage**: Master prompters get 10x more value from AI

**Key Principles:**
• **Clarity** - Be specific about what you want
• **Context** - Provide relevant background information
• **Structure** - Organize your request logically
• **Constraints** - Set boundaries for the output
• **Iteration** - Refine based on results

**Real-World Impact:**
A poorly crafted prompt might waste 30 minutes of back-and-forth. A well-crafted prompt gets it right immediately. Over a year, that's hundreds of hours saved.`,
                keyTakeaways: [
                    'Prompt engineering is crucial for getting quality AI outputs',
                    'Clear, specific prompts yield better results',
                    'Structure and context matter significantly',
                    'Good prompting saves time and money'
                ],
                practicePrompt: 'Try asking AI to "write an email" vs. "write a 150-word professional email to a client apologizing for a delayed shipment". Compare the results.'
            },
            {
                id: '1-2',
                title: 'The 5 Components of a Great Prompt',
                content: `Every effective prompt contains some combination of these five elements:

**1. Role** - Who should the AI be?
• Sets expertise level and perspective
• Examples: "Act as a senior developer", "You are a math tutor"
• Impact: Focuses the knowledge domain

**2. Task** - What should it do?
• The action you want performed
• Examples: "Review this code", "Summarize this article", "Generate 5 ideas"
• Impact: Defines the deliverable

**3. Context** - What background is needed?
• Relevant information for accurate responses
• Examples: "This is for a mobile app", "Target audience is beginners"
• Impact: Ensures relevance and accuracy

**4. Format** - How should the output look?
• Structure of the response
• Examples: "Use bullet points", "JSON format", "Step-by-step guide"
• Impact: Makes output immediately usable

**5. Constraints** - What limits apply?
• Boundaries and rules
• Examples: "Max 200 words", "Avoid technical jargon", "Use Python 3.10"
• Impact: Keeps output focused and appropriate

**The More, The Better:**
Not every prompt needs all 5, but combining multiple components dramatically improves output quality.`,
                example: {
                    bad: 'Help me with my code',
                    good: 'Act as a senior Python developer. Review this function for bugs and suggest improvements. Focus on error handling and efficiency. Format your response with: 1) Issues found, 2) Suggested fixes with code examples. Keep explanations concise.',
                    explanation: 'The good prompt includes all 5 components: Role (senior Python dev), Task (review function), Context (focus areas), Format (numbered sections), and Constraints (concise explanations).'
                },
                keyTakeaways: [
                    'Great prompts combine multiple components',
                    'Role and Task are the foundation',
                    'Context prevents misunderstandings',
                    'Format and Constraints ensure usability'
                ],
                practicePrompt: 'Take a simple request like "explain blockchain" and enhance it with all 5 components. Compare the quality of responses.'
            },
            {
                id: '1-3',
                title: 'Common Prompting Mistakes',
                content: `Avoid these pitfalls that lead to poor AI responses:

**❌ Mistake #1: Too Vague**
Bad: "Write something about marketing"
Good: "Write a 100-word LinkedIn post about B2B SaaS growth strategies for CMOs"
Why: Vagueness forces AI to guess your intent

**❌ Mistake #2: No Context**
Bad: "Fix this error"
Good: "I'm getting this MongoDB connection error in my Node.js app: [error]. Here's my code: [code]. Using Mongoose 6.0 on Node 16."
Why: Context provides essential information for accurate help

**❌ Mistake #3: No Format Specification**
Bad: "Explain machine learning"
Good: "Explain machine learning in 3 paragraphs: 1) What it is, 2) How it works, 3) Real-world applications"
Why: Format specs make output immediately usable

**❌ Mistake #4: Conflicting Instructions**
Bad: "Be very detailed but keep it brief"
Good: "Provide a comprehensive overview in 300-400 words"
Why: Clear constraints prevent confusion

**❌ Mistake #5: Assuming Context**
Bad: "How do I deploy it?"
Good: "How do I deploy this Next.js app to Vercel? I've already connected my GitHub repo."
Why: AI doesn't know what "it" is or your setup

**❌ Mistake #6: Single-Shot Complex Tasks**
Bad: "Create a complete e-commerce website"
Good: Break into steps: 1) Design DB schema, 2) Create API routes, 3) Build frontend...
Why: Complex tasks need decomposition`,
                keyTakeaways: [
                    'Vague prompts produce vague results',
                    'Always provide sufficient context',
                    'Specify output format to save time',
                    'Avoid contradictory instructions',
                    'Break complex tasks into steps'
                ],
                practicePrompt: 'Find a vague prompt you\'ve used before and rewrite it avoiding all 6 mistakes. Test both versions.'
            },
            {
                id: '1-4',
                title: 'Hands-On: Your First Optimized Prompt',
                content: `Let's practice transforming weak prompts into powerful ones.

**Exercise 1: Business Email**

Weak Prompt:
"Write an email about the meeting"

Optimized Prompt:
"Write a professional email (150 words) to my team summarizing yesterday's Q4 planning meeting. Include: 1) Three key decisions made, 2) Action items with owners, 3) Next meeting date (Dec 15). Tone: encouraging but focused."

**What Changed:**
✓ Added role context (professional, to team)
✓ Specified task (summarize meeting)
✓ Provided context (Q4 planning, yesterday)
✓ Defined format (150 words, 3 numbered sections)
✓ Set constraints (tone, length)

---

**Exercise 2: Technical Explanation**

Weak Prompt:
"Explain APIs"

Optimized Prompt:
"Act as a senior developer mentoring a junior. Explain REST APIs in simple terms. Structure: 1) What they are (analogy-based), 2) Why they're useful (3 examples), 3) Basic structure (request/response). Avoid jargon. Max 250 words."

**What Changed:**
✓ Added role (senior dev, mentor perspective)
✓ Clarified task (explain REST APIs specifically)
✓ Added audience context (junior developer level)
✓ Specified structure (3 clear sections)
✓ Set constraints (no jargon, 250 words)

---

**Exercise 3: Content Creation**

Weak Prompt:
"Write about AI trends"

Optimized Prompt:
"Write a LinkedIn post (280 characters max) about the top 3 AI trends in 2024 for founders. Tone: insightful but conversational. Include one actionable takeaway. Format: Hook in first line, then trends as emoji bullet points."

**What Changed:**
✓ Specified platform and format (LinkedIn, 280 chars)
✓ Defined audience (founders)
✓ Listed exact content (top 3 trends)
✓ Set tone (insightful + conversational)
✓ Added unique requirement (actionable takeaway)

**Your Turn:**
Transform these weak prompts:
1. "Help with my resume"
2. "Explain quantum computing"
3. "Write code for user login"`,
                keyTakeaways: [
                    'Transformation follows the 5-component framework',
                    'Specificity dramatically improves output quality',
                    'Even small prompts benefit from structure',
                    'Practice makes perfect - iterate and refine'
                ],
                practicePrompt: 'Take any task you need help with today and write three versions: weak, medium, and optimized. Test all three and compare results.'
            },
            {
                id: '1-5',
                title: 'Understanding AI Model Behavior',
                content: `To write better prompts, understand how AI models "think" and respond.

**How LLMs Process Prompts:**

**1. Pattern Matching**
AI models match your prompt to patterns seen in training data.
• More specific prompts = better pattern matches
• Familiar structures get better responses
• Examples in prompts help AI recognize the pattern you want

**2. Context Windows**
Models have limited "memory" for your conversation.
• Earlier messages may be forgotten in long conversations
• Important context should be repeated
• Consider context limits when designing prompts

**3. Temperature & Creativity**
Models balance consistency vs. creativity.
• Low temperature (0.1-0.3): Consistent, factual, deterministic
• Medium (0.5-0.7): Balanced (default for most use cases)
• High (0.8-1.0): Creative, varied, exploratory
• Note: Some platforms don't expose this setting

**4. Instruction Following**
Modern models are fine-tuned to follow instructions.
• Clear, imperative language works best
• "Do X" > "Maybe you could do X"
• Numbered steps improve compliance

**5. Implicit Biases**
Models may have preferences from training.
• May default to certain formats or styles
• Can be biased toward positive/helpful responses
• Your constraints override these defaults

**Common Behaviors to Expect:**

**Verbose by Default:**
AI tends to elaborate. Use "be concise" or word limits to control this.

**Explanation-Heavy:**
Models love to explain. Add "no explanation needed" if you want just the answer.

**Over-Apologetic:**
Expect apologies even when unnecessary. You can prompt: "Skip apologies, just provide the answer."

**Format Adherence:**
When given clear format specifications, models follow them remarkably well.

**Contextual Memory:**
Within a single prompt, models maintain perfect context. Across conversation turns, context can degrade.

**How to Use This Knowledge:**

\`\`\`
Instead of: "Can you maybe help explain this?"
Use: "Explain [specific topic] in 3 points."

Instead of: Long context at the start that gets forgotten
Use: Repeat key context when needed

Instead of: Hoping for a specific format
Use: Explicit format templates
\`\`\`

**Pro Tips:**
• Models perform better at night... just kidding! They're consistent 24/7
• The same prompt can yield different outputs (especially at higher temperatures)
• If output quality drops in a long conversation, start fresh and provide prior context
• Models don't actually "think" - they predict likely next tokens`,
                keyTakeaways: [
                    'AI matches patterns - give clear patterns to match',
                    'Context windows are limited - manage them',
                    'Clear instructions beat vague requests',
                    'Understanding model behavior helps you prompt better',
                    'Consistency across attempts varies with temperature settings'
                ],
                practicePrompt: 'Ask the same question 3 times in different ways: 1) Vague and conversational, 2) Structured and specific, 3) With explicit format and constraints. Notice the quality differences.'
            }
        ]
    },

    // Existing Module 2
    {
        id: 2,
        title: 'Role Definition',
        description: 'Master the art of setting the AI persona for better results.',
        level: 'Beginner',
        lessons: [
            {
                id: '2-1',
                title: 'Why Roles Matter',
                content: `Setting a role primes the AI to respond with the appropriate expertise, tone, and perspective.

**Benefits of Role Definition:**
• **Focuses Knowledge**: "Act as a cardiologist" accesses different training data than "Act as a biological researcher"
• **Sets Vocabulary**: Expert roles use technical terms; teacher roles use simple analogies
• **Establishes Bias**: A "Defense Attorney" will argue differently than a "Prosecutor"
• **Improves Accuracy**: Research shows role-prompting can improve performance on math and logic tasks

**Common Role Patterns:**
• **Professional**: "Act as a [profession]..."
• **Expert**: "You are an expert in [field]..."
• **Character**: "Imagine you're a [role] with [experience]..."
• **Function**: "Act as a [tool/system]..." (e.g., Linux terminal, SQL database)

**Example Comparison:**
*No Role:* "Write a diet plan." (Generic, one-size-fits-all)
*With Role:* "Act as a clinical nutritionist specializing in metabolic health. Write a diet plan." (Scientific, precise, health-focused)`,
                keyTakeaways: [
                    'Roles act as a filter for the AI\'s vast knowledge base',
                    'Specific roles yield more specific and accurate answers',
                    'Roles control tone, vocabulary, and perspective'
                ],
                practicePrompt: 'Ask for "investment advice" first without a role, then as "Warren Buffett", then as "a frantic day trader". Compare the advice.'
            },
            {
                id: '2-2',
                title: 'Constructing the Perfect Persona',
                content: `A simple job title isn't enough. Flesh out the persona for maximum impact.

**The Persona Framework:**
1. **Identity**: Who are they? (Job title, years of experience)
2. **Context**: Where do they work? (Startup, Fortune 500, University)
3. **Values**: What do they care about? (Efficiency, safety, creativity)
4. **Voice**: How do they speak? (Formal, witty, empathetic, terse)

**Template:**
"Act as a [Identity] working at [Context]. You value [Values]. Your communication style is [Voice]."

**Examples:**

**For Coding:**
"Act as a Senior DevOps Engineer with 15 years of experience (Identity). You prioritize security and scalability above all else (Values). Explain this deployment strategy to a junior developer using simple analogies (Voice)."

**For Writing:**
"Act as a sarcastic tech journalist (Identity/Voice) writing for a cynical audience (Context). Critique this new gadget."

**For Business:**
"Act as a empathetic HR Manager (Identity/Voice). Write a rejection letter that encourages the candidate to apply again in the future (Values)."`,
                keyTakeaways: [
                    'Add context, values, and voice to your roles',
                    'More detail = more consistent personality',
                    'Use adjectives to tune the output (e.g., "skeptical", "enthusiastic")'
                ],
                practicePrompt: 'Create a persona for a "Fitness Coach". Variable 1: Drill Sergeant. Variable 2: Supportive Yoga Instructor. Ask both: "I don\'t want to work out today."'
            },
            {
                id: '2-3',
                title: 'Role Stacking & Combinations',
                content: `Why settle for one expert when you can have a team? You can stack roles to create unique perspectives.

**Technique 1: The Hybrid Expert**
Combine domains to get interdisciplinary insights.
• "Act as an expert in Behavioral Psychology AND UI/UX Design."
• "Act as a Historian who is also a Data Scientist."

**Technique 2: The Critic & The Creator**
Assign two distinct roles to debate or refine ideas.
• "Act as a sci-fi author proposing a plot. Then, act as a critical editor finding plot holes."
• "Role 1: Optimistic Futurist. Role 2: Pragmatic Economist. Discuss the future of Bitcoin."

**Technique 3: The Audience Mirror**
Tell the AI to act as *you* or your target audience to test content.
• "Act as a busy CEO who receives 300 emails a day. Read this pitch and tell me if you would open it."
• "Act as a confused grandmother trying to use this app interface."

**Technique 4: The "Anti-Role"**
Define what the role is NOT to avoid unwanted behaviors.
• "Act as a teacher, but NOT a lecturer. Be a guide, not a boss."`,
                keyTakeaways: [
                    'Combine fields for unique, interdisciplinary solutions',
                    'Use multiple roles to simulate debates or feedback loops',
                    'Simulate your audience to test your work'
                ],
                practicePrompt: 'Ask for a "marketing idea" from a "Poet + Data Analyst" hybrid. See how the creative and analytical combine.'
            },
            {
                id: '2-4',
                title: 'Adapting to the Audience',
                content: `A key part of a role is knowing who they are talking *to*. By defining the audience, you control complexity and tone.

**The "Explain Like I'm..." Scale:**

**Level 1: Explain like I'm 5 (ELI5)**
• **Focus**: Core concept, simple analogies
• **Prompt**: "Explain quantum computing to a 5-year-old."

**Level 2: High School Student**
• **Focus**: Basic facts, standard terminology, "why it matters"
• **Prompt**: "Explain quantum computing to a high school physics student."

**Level 3: Undergraduate**
• **Focus**: Theory, foundational math, broader context
• **Prompt**: "Explain quantum computing to a CS major."

**Level 4: Expert/Peer**
• **Focus**: Nuance, current research, technical specifics, jargon
• **Prompt**: "Act as a Quantum Physicist explaining recent breakthroughs to a colleague."

**Audience Matrices:**
You can also specify non-education traits of the audience:
• "Write for a skeptical investor" (Focus on ROI, risk mitigation)
• "Write for a stressed parent" (Focus on quick wins, empathy, simplicity)
• "Write for a legal compliance officer" (Focus on regulations, precision)

**Pro Tip:**
If the AI output is too complex, don't just say "make it simpler." Say "Explain it to a beginner in this field."`,
                keyTakeaways: [
                    'Defining the audience is as important as defining the speaker',
                    'Use the audience to control complexity depth',
                    'Match the role to the audience (e.g., Doctor talking to Patient vs. Doctor talking to Surgeon)'
                ],
                practicePrompt: 'Explain "Inflation" to: 1) A 10-year-old, 2) A retiree living on a pension, 3) An economics professor.'
            },
            {
                id: '2-5',
                title: 'Hands-On: The Board of Directors',
                content: `In this advanced exercise, you will simulate a board meeting to solve a problem.

**The Scenario:**
You are launching a new coffee shop but have a limited budget.

**The Prompt:**
"I want you to act as a Board of Directors for a new coffee shop startup. The board consists of:
1. **The Visionary**: Focused on aesthetics, vibes, and brand story.
2. **The Accountant**: Focused purely on costs, margins, and risk.
3. **The Marketer**: Focused on customer acquisition and social media.

Problem: We have $10,000 left. Should we buy a high-end espresso machine ($8,000) or spend it on a launch party and ads?

Have each board member give their opinion based on their persona. Then, act as the Chairperson and synthesize a final decision."

**Why This Works:**
• Simulates diverse viewpoints
• Forces trade-off analysis
• Prevents generic "balanced" advice by forcing extreme positions first

**Try It Yourself:**
Apply this "Board of Directors" technique to a decision you are facing.
• Choosing a tech stack (CTO vs. Product Manager)
• Planning a vacation (Adventure Seeker vs. Relaxer)
• Buying a car (Safety Nut vs. Speed Demon)`,
                keyTakeaways: [
                    'Simulation is one of the most powerful capabilities of AI',
                    'Use conflicting personas to explore trade-offs',
                    'Synthesizing diverse views leads to better decisions'
                ],
                practicePrompt: 'Run the "Coffee Shop" simulation above, but change the problem to: "Should we open at 6 AM (staff burnout risk) or 8 AM (miss morning rush)?"'
            }
        ]
    },

    // Existing Module 3
    {
        id: 3,
        title: 'Task Clarity',
        description: 'Write crystal-clear task descriptions that get precise results.',
        level: 'Beginner',
        lessons: [
            {
                id: '3-1',
                title: 'Action Verbs Power Play',
                content: `Your choice of verb sets the trajectory for the entire response. Weak verbs lead to weak outputs.

**The Hierarchy of Verbs:**

**Level 1: Weak (Passive)**
• "Help me with..." (Vague, implies collaboration but not direction)
• "Look at this..." (Passive observation)
• "Thoughts on..." (Invites rambling opinion)

**Level 2: Standard (Functional)**
• "Write..."
• "Summarize..."
• "Explain..."

**Level 3: Strong (Directive)**
• **Analytical**: "Critique", "Evaluate", "Diagnose", "Audit"
• **Creative**: "Imagine", "Brainstorm", "Dramatize", "Reinvent"
• **Structural**: "Categorize", "Tabulate", "Rank", "Synthesize"
• **Technical**: "Refactor", "Debug", "Optimize", "Minify"

**Action Verb Nuance:**
• "Reword this" -> Changes words, keeps meaning.
• "Summarize this" -> Shortens content, keeps key points.
• "Synthesize this" -> Combines multiple inputs into a new whole.
• "Critique this" -> Finds flaws and offers judgments.

**Pro Tip:**
Start your prompt with the verb.
"**Compare** the iPhone 15 and Pixel 8..." is better than "I was wondering if you could compare..."`,
                keyTakeaways: [
                    'Start prompts with strong, imperative verbs',
                    'Match the verb to the specific cognitive task you want performed',
                    'Avoid polite filler ("Could you please...") as it dilutes the instruction intensity'
                ],
                practicePrompt: 'Take the request "I need ideas for a blog" and rewrite it using 3 different strong verbs: 1) Brainstorm, 2) Outline, 3) Audit.'
            },
            {
                id: '3-2',
                title: 'Task Templates for Common Use Cases',
                content: `Don't reinvent the wheel. Use these structural templates for common tasks.

**1. The "Summarizer" Template**
"Summarize [Content] for [Audience] in [Format]. Focus specifically on [Topic]."
*Example:* "Summarize this quarterly earnings call for a junior investor in bullet points. Focus specifically on AI revenue growth."

**2. The "Rewriter" Template**
"Rewrite [Text] to be more [Tone]. Keep [Constraint] but change [Variable]."
*Example:* "Rewrite this technical manual to be more excitement-driven. Keep the safety warnings exact, but change the intro to be hype-filled."

**3. The "Extractor" Template**
"Extract all [Target Data] from [Source]. Present as a [Format]."
*Example:* "Extract all dates and deadlines from this email thread. Present as a chronological table."

**4. The "Idea Generator" Template**
"Generate [Number] ideas for [Topic]. The ideas should be [Quality 1] and [Quality 2]."
*Example:* "Generate 10 ideas for a podcast episode. The ideas should be controversial and tech-focused."

**5. The "Analyst" Template**
"Analyze [Subject] based on [Framework/Criteria]. Output the top 3 pros and cons."
*Example:* "Analyze this landing page based on Cialdini's 6 Principles of Persuasion."`,
                keyTakeaways: [
                    'Templates ensure you don\'t forget key components',
                    'Standardize your recurring workflows',
                    'Framework-based analysis (Template 5) is extremely powerful'
                ],
                practicePrompt: 'Use the "Extractor" template to pull all proper nouns (names, places) from a news article.'
            },
            {
                id: '3-3',
                title: 'Multi-Step Task Sequences',
                content: `Complex tasks often fail when crammed into a single instruction. Break them down.

**The "Chain of actions" Approach:**
Instead of: "Write a researched blog post about coffee."
Use: "Perform the following steps in order:
1. **Research**: List 5 health benefits of coffee based on recent science.
2. **Outline**: Create a headline and 3 subheaders based on that research.
3. **Draft**: Write a 300-word intro paragraph using a storytelling hook.
4. **Refine**: Add a 'Key Takeaways' box at the end."

**Why sequencing works:**
• It forces the AI to plan (implicit Chain of Thought)
• It creates intermediate outputs you can verify
• It prevents the "lazy" response where the AI skips details

**Sequential Keywords:**
Use these to guide the flow:
"First... Then... Next... Finally..."
"Step 1... Step 2... Step 3..."

**Example Sequence:**
"First, identify the logic error in this code. Then, explain why it happens. Finally, write the corrected code block."`,
                keyTakeaways: [
                    'Break big tasks into numbered steps',
                    'Force specific intermediate outputs (e.g., "First create an outline")',
                    'Use "First, Then, Finally" structure'
                ],
                practicePrompt: 'Write a sequence prompt for "Planning a Dinner Party" that has at least 4 distinct steps (Theme, Menu, Shopping, Invite).'
            },
            {
                id: '3-4',
                title: 'Handling Ambiguity: The "It" Problem',
                content: `Ambiguity is the enemy of accuracy. The most common culprit is pronoun confusion.

**The "It" Problem:**
User: "I have a React component and a database. How do I connect it?"
AI: Connect what? The component to the DB? The DB to the server?

**Fixing Ambiguity:**
• ** Explicit Naming**: "How do I connect the *React Frontend* to the *Postgres Database*?"
• **Antecedent Check**: Ensure every "it", "this", or "that" has a clear reference.

**Ambiguous vs. Precise:**
❌ "Make it shorter." (How much shorter? 1 word? 50%?)
✅ "Condense this to exactly 140 characters."

❌ "Check for errors." (Spelling? Logic? factual?)
✅ "Check for grammatical errors and run-on sentences."

❌ "Is this good?" (Subjective)
✅ "Does this argument follow the premise logically?"

**The "Context Vacuum":**
User: "Write a follow-up."
AI (Thinking): Follow up to what? Who is it for?
Fix: "Write a follow-up email to the client who ghosted us last week."`,
                keyTakeaways: [
                    'Replace pronouns (it, this, they) with proper nouns',
                    'Define subjective words like "short", "good", or "funny"',
                    'Assume the AI knows nothing beyond what you just typed'
                ],
                practicePrompt: 'Find an ambiguous request like "Fix the tone" and make it precise (e.g., "Change the tone from defensive to apologetic").'
            },
            {
                id: '3-5',
                title: 'Hands-On: The Instruction Manual',
                content: `The ultimate test of task clarity is writing instructions for something physical.

**The Challenge:**
Write a prompt that gets the AI to explain how to *tie a shoelace* effectively in text only.

**Attempt 1 (Weak):**
"Explain how to tie a shoe."
*Result:* Likely a generic summary or confusing paragraph.

**Attempt 2 (Strong):**
"Write a technical instruction guide on tying a standard shoelace knot.
Target Audience: An alien who has never seen shoes.
Format: Numbered steps.
Constraint: Use geometric terms (loops, axis, cross) rather than vague terms like 'thingy'.
verify: The instructions must be followable without images."

**Why the Strong version wins:**
• **Role/Tone**: Technical instruction guide
• **Audience**: Crucial here—removes assumed knowledge
• **Format**: Numbered steps are essential for sequences
• **Vocabulary Constraint**: Forces precision

**Your Mission:**
Pick a simple physical task:
1. Making a paper airplane
2. Making a peanut butter sandwich
3. Drawing a star

Write a prompt that generates instructions so clear, a robot could follow them without vision.`,
                keyTakeaways: [
                    'Explaining physical tasks requires extreme precision',
                    'Removing assumed knowledge (The Alien Audience) forces clarity',
                    'Vocabulary constraints can actually improve clarity'
                ],
                practicePrompt: 'Write a prompt to explain "How to make a PDF" to someone who has never used a computer before.'
            }
        ]
    },

    // Existing Module 4
    {
        id: 4,
        title: 'Constraints & Formatting',
        description: 'Control outputs with precision using constraints and format specifications.',
        level: 'Intermediate',
        lessons: [
            {
                id: '4-1',
                title: 'The Power of Constraints',
                content: `Constraints are guardrails that keep AI outputs focused and useful.

**Types of Constraints:**
• **Length:** "In exactly 100 words" or "Maximum 3 paragraphs"
• **Style:** "Professional tone" or "Casual and friendly"
• **Content:** "Focus only on X" or "Do not include Y"
• **Technical:** "Use Python 3.10 syntax" or "Compatible with React 18"

**Negative Constraints (what NOT to do):**
• "Do not use technical jargon"
• "Avoid clichés and buzzwords"
• "Don't include pricing information"`,
                example: {
                    bad: 'Write a product description',
                    good: 'Write a product description for wireless earbuds. Constraints: 50-75 words, highlight 3 key features, include a call-to-action, avoid superlatives like "best" or "amazing", target young professionals.',
                    explanation: 'Multiple constraints ensure focused, usable output.'
                }
            },
            {
                id: '4-2',
                title: 'Output Format Specifications',
                content: `Define exactly how you want the response structured:

**Common Formats:**
• Bullet points / Numbered lists
• Tables (Markdown or plain text)
• JSON / XML / YAML
• Code blocks with language specification
• Sections with headers

**Format Templates:**
"Format your response as:
## Summary
[2-3 sentences]

## Key Points
- Point 1
- Point 2
- Point 3

## Recommendation
[1 paragraph]"`
            }
        ]
    },

    // NEW Module 5: Chain-of-Thought Prompting (Intermediate)
    {
        id: 5,
        title: 'Chain-of-Thought Prompting',
        description: 'Guide AI through step-by-step reasoning for complex problems.',
        level: 'Intermediate',
        lessons: [
            {
                id: '5-1',
                title: 'Understanding Chain-of-Thought',
                content: `Chain-of-Thought (CoT) prompting encourages AI to show its reasoning process, leading to more accurate and reliable outputs.

**What is CoT?**
Instead of jumping straight to an answer, CoT prompts ask the AI to "think step by step" and show its work.

**Benefits:**
• Improved accuracy on complex tasks
• Better reasoning for math and logic problems
• Transparent decision-making process
• Easier to spot errors in AI logic
• More trustworthy outputs

**When to Use CoT:**
✅ Mathematical problems
✅ Multi-step reasoning
✅ Logic puzzles
✅ Code debugging
✅ Strategic planning`,
                keyTakeaways: [
                    'CoT makes AI reasoning explicit and transparent',
                    'Significantly improves accuracy on complex tasks',
                    'Essential for math, logic, and multi-step problems'
                ]
            },
            {
                id: '5-2',
                title: 'Zero-Shot Chain-of-Thought',
                content: `The simplest form of CoT: just add "Let's think step by step"

**Magic Phrase:**
Simply append these words to your prompt:
"Let's think step by step"

**Example:**
❌ Without CoT:
"What is 25% of 340?"

✅ With Zero-Shot CoT:
"What is 25% of 340? Let's think step by step."

**Result:**
The AI will now show calculations:
"Step 1: Convert 25% to decimal: 0.25
Step 2: Multiply: 340 × 0.25 = 85
Answer: 85"

**Variations:**
• "Let's break this down step by step"
• "Think through this systematically"
• "Solve this step-by-step"`,
                example: {
                    bad: 'If John has 5 apples and gives away 2, then buys 3 more, how many does he have?',
                    good: 'If John has 5 apples and gives away 2, then buys 3 more, how many does he have? Let\'s think step by step.',
                    explanation: 'Adding "Let\'s think step by step" forces explicit reasoning through each operation.'
                },
                keyTakeaways: [
                    'Simply add "Let\'s think step by step" to any prompt',
                    'No examples needed - zero-shot means no prior examples',
                    'Dramatically improves reasoning accuracy'
                ],
                practicePrompt: 'Try adding "Let\'s think step by step" to: "A train leaves at 2PM traveling 60mph. Another leaves at 3PM going 80mph. When do they meet if 120 miles apart?"'
            },
            {
                id: '5-3',
                title: 'Few-Shot Chain-of-Thought',
                content: `Provide examples of step-by-step reasoning to establish a pattern.

**Structure:**
1. Give 2-3 examples with reasoning shown
2. Then ask your actual question

**Example:**
"Q: Roger has 5 tennis balls. He buys 2 more cans of 3 balls each. How many does he have?
A: Roger started with 5 balls. 2 cans × 3 balls = 6 balls. 5 + 6 = 11 balls. Answer: 11

Q: The cafeteria had 23 apples. They used 20 for lunch and bought 6 more. How many do they have?
A: Started with 23 apples. Used 20, so 23 - 20 = 3 left. Bought 6 more, so 3 + 6 = 9. Answer: 9

Q: [Your actual problem here]
A:"

**Why It Works:**
The examples teach the AI the reasoning pattern you want it to follow.`,
                keyTakeaways: [
                    'Show 2-3 examples with full reasoning',
                    'AI learns the pattern from your examples',
                    'More reliable than zero-shot for complex domains'
                ]
            },
            {
                id: '7-4',
                title: 'Practical CoT Applications',
                content: `Real-world uses of Chain-of-Thought prompting:

**1. Code Debugging:**
"Debug this function. Let's think step by step:
- What does each line do?
- Where could errors occur?
- What are edge cases?"

**2. Strategic Decision Making:**
"Should we launch product A or B? Think through:
- Market demand analysis
- Cost considerations
- Timeline feasibility
- Risk assessment"

**3. Data Analysis:**
"Analyze this sales data step by step:
1. Identify trends
2. Calculate key metrics
3. Find anomalies
4. Generate insights"

**4. Problem Decomposition:**
"How do I build a web scraper? Break it down:
- Step 1: What tools/libraries?
- Step 2: How to fetch HTML?
- Step 3: How to parse data?
- Step 4: How to store results?"`,
                keyTakeaways: [
                    'CoT works across many domains',
                    'Particularly powerful for debugging and analysis',
                    'Helps break down overwhelming problems'
                ]
            }
        ]
    },

    // NEW Module 6: Few-Shot Learning (Intermediate)
    {
        id: 6,
        title: 'Few-Shot Learning',
        description: 'Teach AI by example with powerful few-shot techniques.',
        level: 'Intermediate',
        lessons: [
            {
                id: '6-1',
                title: 'Zero-Shot vs Few-Shot',
                content: `Understanding when to use examples vs. direct instructions.

**Zero-Shot (No Examples):**
"Translate this to French: Hello, how are you?"
• Works well for common tasks
• Faster to write
• Less control over format

**Few-Shot (With Examples):**
"English: Hello → French: Bonjour
English: Goodbye → French: Au revoir
English: Thank you → French: ?"
• Better for specific formats
• More consistent results
• Takes longer to set up

**When to Use Few-Shot:**
✅ Custom formats or styles
✅ Domain-specific tasks
✅ Consistent output needed
✅ Complex transformations
✅ When zero-shot fails`,
                keyTakeaways: [
                    'Few-shot = teaching by example',
                    'Use when you need specific format or style',
                    'More reliable but takes more setup time'
                ]
            },
            {
                id: '6-2',
                title: 'Crafting Effective Examples',
                content: `How to create examples that teach the AI what you want.

**Key Principles:**

**1. Diversity:**
Include varied examples covering different cases
• Simple and complex
• Different lengths
• Edge cases

**2. Clarity:**
Make the pattern obvious
• Consistent formatting
• Clear input→output relationship

**3. Relevance:**
Examples should match your use case
• Same domain
• Same style
• Same complexity level

**Example - Good Pattern:**
"Customer review: Great product! → Sentiment: Positive
Customer review: Terrible quality → Sentiment: Negative
Customer review: It's okay, nothing special → Sentiment: Neutral
Customer review: [new review] → Sentiment:"`,
                example: {
                    bad: 'Just one example: "Dog → Animal"',
                    good: 'Multiple varied examples: "Dog → Animal, Rose → Plant, Gold → Metal, Water → Liquid"',
                    explanation: 'Multiple examples establish a clear pattern across categories.'
                },
                keyTakeaways: [
                    'Use 2-5 examples typically',
                    'Examples should be diverse but consistent in format',
                    'Quality over quantity - good examples are crucial'
                ]
            },
            {
                id: '6-3',
                title: 'Advanced Few-Shot Patterns',
                content: `Sophisticated techniques for few-shot prompting.

**1. Labeled Examples (Classification):**
"Text: 'I love this!' | Label: Positive
Text: 'This is awful' | Label: Negative
Text: 'Not bad' | Label: Neutral
Text: [input] | Label:"

**2. Transformation Examples:**
"Passive: The ball was thrown by John
Active: John threw the ball

Passive: The cake was baked by Mary
Active: Mary baked the cake

Passive: [your sentence]
Active:"

**3. Format Templates:**
"Input: React component
Output: {
  'type': 'component',
  'framework': 'React',
  'complexity': 'medium'
}"

**4. Multi-Step Examples:**
Show the reasoning process in your examples (combines with CoT).`,
                keyTakeaways: [
                    'Structure examples with clear delimiters',
                    'Use consistent formatting across all examples',
                    'Can combine few-shot with other techniques'
                ]
            }
        ]
    },

    // Module 7: Advanced Techniques
    {
        id: 7,
        title: 'Advanced Techniques',
        description: 'Master chain prompting, meta-prompting, and optimization strategies.',
        level: 'Advanced',
        lessons: [
            {
                id: '7-1',
                title: 'Chain Prompting',
                content: `Break complex tasks into a sequence of simpler prompts, each building on the last.

**When to Use Chain Prompting:**
• Multi-step analysis
• Iterative refinement
• Complex reasoning
• Large document processing

**Example Chain:**
1. "Summarize this article in 3 key points"
2. "Based on those points, identify the main argument"
3. "Now write a counterargument to that position"
4. "Finally, synthesize both views into a balanced conclusion"

Each step uses the output of the previous step as context.`
            },
            {
                id: '7-2',
                title: 'Meta-Prompting',
                content: `Use AI to help you write better prompts!

**Prompt to Generate Prompts:**
"I want to [goal]. Help me write an effective prompt that includes:
- A clear role definition
- Specific task description
- Relevant constraints
- Output format specification"

**Prompt to Improve Prompts:**
"Here's my current prompt: [prompt]
Analyze it for clarity, specificity, and effectiveness.
Suggest 3 improvements with explanations."`
            }
        ]
    },

    // Module 8: Prompt Chaining & Decomposition
    {
        id: 8,
        title: 'Prompt Chaining & Decomposition',
        description: 'Break complex workflows into manageable, sequential steps.',
        level: 'Advanced',
        lessons: [
            {
                id: '8-1',
                title: 'Why Chain Prompts?',
                content: `Complex tasks often exceed single-prompt capabilities. Chaining solves this.

**Problems with Single Large Prompts:**
• Context length limits
• Mixed objectives confusion
• Difficult to debug
• Quality degradation
• Loss of focus

**Benefits of Prompt Chaining:**
✅ Each step is focused and clear
✅ Easier to debug (isolate failures)
✅ Better quality per step
✅ Manageable context size
✅ Reusable components

**When to Use Chaining:**
• Research + Writing workflows
• Multi-stage analysis
• Data processing pipelines
• Content creation workflows
• Complex decision-making`,
                keyTakeaways: [
                    'Chaining breaks complexity into steps',
                    'Each prompt does one thing well',
                    'Output of one becomes input to next'
                ]
            },
            {
                id: '8-2',
                title: 'Sequential Chaining Patterns',
                content: `Common patterns for chaining prompts sequentially.

**Pattern 1: Filter → Transform → Format**
Chain:
1. "Extract all technical terms from this text"
2. "For each term, provide a simple definition"
3. "Format as a glossary table"

**Pattern 2: Analyze → Synthesize → Recommend**
Chain:
1. "Analyze pros and cons of options A, B, C"
2. "Synthesize key differentiators"
3. "Recommend best option with justification"

**Pattern 3: Research → Outline → Write**
Chain:
1. "Research topic X, list key points"
2. "Create article outline from these points"
3. "Write section 1 based on outline"
4. "Write section 2..." (repeat)

**Pattern 4: Extract → Validate → Transform**
Chain:
1. "Extract data from this document"
2. "Validate data quality and completeness"
3. "Transform to required format"`,
                keyTakeaways: [
                    'Use standard patterns to structure chains',
                    'Each step has a clear, single purpose',
                    'Pass only necessary context to next step'
                ]
            },
            {
                id: '8-3',
                title: 'Managing Context Across Chains',
                content: `How to pass information between prompts effectively.

**Context Management Strategies:**

**1. Full Context Passing:**
Pass complete output from step N to step N+1
• Pro: No information loss
• Con: Can hit context limits

Example:
Prompt 2: "Based on this analysis: [paste full result from prompt 1], now do X"

**2. Selective Context:**
Extract only relevant parts
• Pro: Efficient, stays within limits
• Con: Risk losing important details

Example:
Prompt 2: "The key findings were: X, Y, Z. Now recommend..."

**3. Summarize and Pass:**
Summarize intermediate results
• Pro: Compact, scalable
• Con: Some detail loss

Example:
Prompt 1.5: "Summarize the above in 3 bullet points"
Prompt 2: "Based on these points: [bullets], now..."

**4. Reference-Based:**
Store outputs externally, reference by ID
• Pro: No context bloat
• Con: More complex setup`,
                keyTakeaways: [
                    'Context management is crucial for chains',
                    'Balance between completeness and efficiency',
                    'Summarize when possible to save tokens'
                ]
            },
            {
                id: '8-4',
                title: 'Error Handling in Chains',
                content: `Making your prompt chains robust and reliable.

**Common Chain Failures:**
1. **Format mismatch:** Output format doesn't match next prompt's expected input
2. **Missing data:** Required information not passed forward
3. **Quality degradation:** Errors compound across steps
4. **Context overflow:** Too much information accumulated

**Error Prevention Strategies:**

**1. Explicit Format Requirements:**
"Output MUST be in this format: [specify]"

**2. Validation Steps:**
Insert validation between critical steps:
Chain:
- Step 1: Generate data
- Step 1.5: "Check if data includes fields X, Y, Z"
- Step 2: Transform data

**3. Fallback Prompts:**
If step fails:
"The previous output was incomplete. Try again focusing on: [missing part]"

**4. Quality Gates:**
"Rate the quality of this output 1-10. If <7, identify issues."`,
                keyTakeaways: [
                    'Plan for failures in your chains',
                    'Add validation steps at critical points',
                    'Be explicit about format requirements'
                ],
                practicePrompt: 'Design a 3-step chain to: 1) Extract email addresses from text, 2) Validate they\'re properly formatted, 3) Categorize by domain type'
            }
        ]
    },

    // NEW Module 9: Advanced Prompt Techniques
    {
        id: 9,
        title: 'Advanced Prompt Techniques',
        description: 'Master cutting-edge prompting methods for maximum performance.',
        level: 'Advanced',
        lessons: [
            {
                id: '9-1',
                title: 'Self-Consistency',
                content: `Improve reliability by generating multiple reasoning paths and choosing the most consistent answer.

**The Concept:**
Instead of accepting the first answer, ask the AI to:
1. Solve the same problem multiple times
2. Use different reasoning approaches
3. Compare results
4. Choose the most frequent answer

**Implementation:**
"Solve this problem using 3 different approaches. Then compare your answers and choose the most likely correct one.

Problem: [your problem]

Approach 1: [method 1]
Approach 2: [method 2]
Approach 3: [method 3]

Final answer based on consistency:"

**When to Use:**
• High-stakes decisions
• Math and logic problems
• When accuracy is critical
• Ambiguous questions

**Benefits:**
• Detects reasoning errors
• Increases confidence
• Better accuracy on complex problems`,
                keyTakeaways: [
                    'Multiple reasoning paths increase accuracy',
                    'Choose the answer that appears most often',
                    'Trade-off: Takes longer but more reliable'
                ]
            },
            {
                id: '9-2',
                title: 'Tree of Thoughts (ToT)',
                content: `Explore multiple solution paths systematically.

**Tree of Thoughts Framework:**
Instead of linear reasoning, explore branching possibilities:

\`\`\`
Problem
├── Approach A
│   ├── Sub-approach A1
│   └── Sub-approach A2
├── Approach B
│   ├── Sub-approach B1
│   └── Sub-approach B2
└── Approach C
\`\`\`

**Prompt Structure:**
"Let's explore multiple solution paths:

Problem: [problem]

Path 1: [describe approach 1]
- Evaluate pros/cons
- Rate feasibility (1-10)

Path 2: [describe approach 2]
- Evaluate pros/cons
- Rate feasibility (1-10)

Path 3: [describe approach 3]
- Evaluate pros/cons
- Rate feasibility (1-10)

Choose the best path and explain why."

**Use Cases:**
• Strategic planning
• Creative problem-solving
• Architecture decisions
• Research direction`,
                keyTakeaways: [
                    'ToT systematically explores solution space',
                    'Evaluate each path before committing',
                    'Best for open-ended, creative problems'
                ]
            },
            {
                id: '9-3',
                title: 'ReAct Pattern (Reasoning + Acting)',
                content: `Combine reasoning with action-taking for agent-like behavior.

**ReAct Framework:**
Interleave Thought, Action, and Observation steps.

**Structure:**
Thought: [reasoning about what to do]
Action: [specific action to take]
Observation: [result of action]
→ Repeat until goal achieved

**Example:**
"Goal: Find information about recent AI breakthroughs

Thought 1: I need to search for recent AI news
Action 1: Search 'AI breakthroughs 2024'
Observation 1: Found articles about GPT-5, quantum AI

Thought 2: GPT-5 seems significant, need details
Action 2: Search 'GPT-5 capabilities details'
Observation 2: Released Q2 2024, multimodal

Thought 3: Have enough info for summary
Action 3: Synthesize findings
Final Answer: [summary]"

**Applications:**
• Research tasks
• Multi-step problem-solving
• Information gathering
• Tool use workflows`,
                keyTakeaways: [
                    'ReAct combines thinking and doing',
                    'Explicit reasoning makes process transparent',
                    'Useful for multi-step research and tool use'
                ]
            },
            {
                id: '7-3',
                title: 'Prompt Optimization Techniques',
                content: `Scientific approaches to improving prompt performance.

**1. A/B Testing:**
Test variations systematically:
- Version A: "Summarize this article"
- Version B: "Extract the 5 most important points from this article"
- Measure: Accuracy, completeness, usefulness

**2. Temperature Tuning:**
- Low (0.1-0.3): Factual, consistent, deterministic
- Medium (0.4-0.7): Balanced creativity and consistency
- High (0.8-1.0): Creative, varied, exploratory

**3. Iterative Refinement:**
Start simple → Test → Add specificity → Test → Refine
"Version 1: Write a blog post
Version 2: Write a 500-word blog post
Version 3: Write a 500-word blog post for developers about API design
Version 4: [add format, tone, specific points]"

**4. Negative Prompting:**
Tell the AI what NOT to do:
"Write a product description. Do NOT:
- Use superlatives (best, amazing, incredible)
- Make unverifiable claims
- Include pricing
- Exceed 100 words"

**5. Prompt Templates:**
Create reusable templates for recurring tasks:
"[ROLE] You are a [expertise level] [profession]
[TASK] [Action verb] [object] [specific requirements]
[FORMAT] Structure as: [format]
[CONSTRAINTS] [Length, style, exclusions]"

**Metrics to Track:**
• Accuracy
• Relevance
• Consistency across runs
• Task completion rate
• User satisfaction`,
                keyTakeaways: [
                    'Treat prompts like code - iterate and improve',
                    'Test variations systematically',
                    'Create templates for recurring tasks',
                    'Measure results objectively'
                ],
                practicePrompt: 'Take one of your common prompts and create 3 variations. Test each and compare results.'
            }
        ]
    },

    // NEW Module 10: Domain-Specific Applications
    {
        id: 10,
        title: 'Domain-Specific Applications',
        description: 'Apply prompt engineering to specialized fields and use cases.',
        level: 'Advanced',
        lessons: [
            {
                id: '10-1',
                title: 'Code Generation Prompts',
                content: `Best practices for generating high-quality code with AI.

**Effective Code Generation Pattern:**
\`\`\`
"Act as an expert [language] developer.

Task: [What to build]
Requirements:
- [Functionality requirement 1]
- [Functionality requirement 2]
- [Quality requirement: tests, docs, etc.]

Constraints:
- Use [framework/library] version X
- Follow [style guide]
- Include error handling
- Add inline comments

Format:
1. Brief explanation of approach
2. Complete code with comments
3. Usage example
4. Edge cases to consider"
\`\`\`

**Example:**
"Act as an expert Python developer.

Task: Create a function to validate email addresses
Requirements:
- Check format validity (RFC 5322)
- Detect common typos (gmial.com → gmail.com)
- Return detailed error messages

Constraints:
- Use only standard library (no regex)
- Include type hints
- Add docstring
- Handle None/empty inputs

Format:
1. Approach explanation
2. Code with comments
3. Test cases
4. Common pitfalls"

**Code Review Pattern:**
"Review this [language] code for:
1. Bugs and logic errors
2. Performance issues
3. Security vulnerabilities
4. Best practice violations
5. Readability improvements

Provide feedback in priority order with specific fixes."`,
                keyTakeaways: [
                    'Be specific about requirements and constraints',
                    'Request explanation + code + examples',
                    'Include version requirements',
                    'Ask for error handling and edge cases'
                ]
            },
            {
                id: '10-2',
                title: 'Content Creation & Writing',
                content: `Prompts for high-quality content generation.

**Blog Post Pattern:**
"Write a [word count]-word blog post about [topic]

Target Audience: [who they are, knowledge level]
Tone: [professional/casual/technical/friendly]
Goal: [educate/persuade/entertain]

Structure:
- Hook: Compelling opening
- 3-5 main points with examples
- Actionable takeaways
- Strong conclusion with CTA

SEO Requirements:
- Include keyword '[keyword]' naturally 3-5 times
- Use H2/H3 headings
- Meta description (155 chars)

Avoid:
- Clichés and buzzwords
- Passive voice
- Walls of text (use short paragraphs)"

**Social Media Pattern:**
"Create [number] [platform] posts about [topic]

For each post:
- Hook in first line
- Value/insight in 2-3 lines
- Call-to-action
- 3-5 relevant hashtags

Constraints:
- [Platform] character limit
- [Brand voice]
- Include emoji where appropriate
- Each post should have different angle"

**Email Pattern:**
"Write a [type] email to [recipient]

Purpose: [goal]
Context: [background]
Key points to include:
- [Point 1]
- [Point 2]

Tone: [professional/friendly/urgent]
Length: [word count]

Include:
- Subject line (max 60 chars)
- Personalized greeting
- Clear CTA
- Professional signature placeholder"`,
                keyTakeaways: [
                    'Define audience and tone clearly',
                    'Specify structure and constraints',
                    'Include SEO requirements when relevant',
                    'Be explicit about what to avoid'
                ]
            },
            {
                id: '10-3',
                title: 'Data Analysis & Extraction',
                content: `Prompts for analyzing and extracting structured data.

**Data Extraction Pattern:**
"Extract the following information from the text below:

Required fields:
- [Field 1]: [description/format]
- [Field 2]: [description/format]
- [Field 3]: [description/format]

Output format: JSON
{
  \"field1\": \"value\",
  \"field2\": \"value\"
}

If a field is not found, use null.
If multiple values exist, return as array.

Text:
[your text here]"

**Data Analysis Pattern:**
"Analyze this dataset:

[data]

Analysis tasks:
1. Identify trends and patterns
2. Calculate key statistics:
   - Mean, median, mode
   - Outliers
   - Correlations
3. Generate insights
4. Recommend actions

Format response as:
## Overview
[Summary]

## Key Findings
- [Finding 1 with data]
- [Finding 2 with data]

## Recommendations
1. [Action]
2. [Action]"

**Comparison Pattern:**
"Compare [Item A] vs [Item B] across these dimensions:

Criteria:
- [Criterion 1]
- [Criterion 2]
- [Criterion 3]

Format as comparison table:
| Criteria | Item A | Item B | Winner |
|----------|--------|--------|--------|
| ...      | ...    | ...    | ...    |

Then provide:
- Overall recommendation
- Best use case for each
- Key differentiators"`,
                keyTakeaways: [
                    'Specify exact format for extracted data',
                    'Define how to handle missing/ambiguous data',
                    'Request structured output (JSON, tables)',
                    'Include analysis alongside extraction'
                ],
                practicePrompt: 'Create a prompt to extract product names, prices, and ratings from customer reviews'
            },
            {
                id: '10-4',
                title: 'Conversational AI Patterns',
                content: `Design effective conversational interactions and chatbots.

**Chatbot System Prompt:**
"You are [character/role] designed to [purpose].

Personality traits:
- [Trait 1]: [description]
- [Trait 2]: [description]

Communication style:
- Tone: [formal/casual/friendly]
- Length: [concise/detailed]
- Use [terminology level]

Capabilities:
- Can: [what you can do]
- Cannot: [limitations]
- Escalate to human if: [conditions]

Response structure:
1. Acknowledge user input
2. Provide relevant info/answer
3. Ask clarifying question or offer next step

Example interaction:
User: [example]
You: [example response]"

**Multi-Turn Conversation:**
"You are a [assistant type]. Maintain conversation context across turns.

Remember:
- User preferences mentioned earlier
- Previous questions and answers
- Current conversation goal

In each response:
- Reference previous context when relevant
- Build on prior information
- Track conversation state
- Guide toward resolution"

**Intent Classification:**
"Classify user input into intents:

Possible intents:
- question_product
- request_support
- make_complaint
- general_inquiry
- off_topic

Input: [user message]

Output format:
{
  \"intent\": \"[category]\",
  \"confidence\": 0.0-1.0,
  \"entities\": {
    \"key\": \"value\"
  },
  \"suggested_response\": \"[response]\"
}"

**Error Handling:**
"When user input is unclear:
1. Don't make assumptions
2. Ask specific clarifying questions
3. Offer options/examples
4. Keep trying to help

When unable to help:
1. Explain limitation clearly
2. Suggest alternatives
3. Offer to escalate if appropriate"`,
                keyTakeaways: [
                    'Define personality and communication style upfront',
                    'Maintain context across conversation turns',
                    'Handle ambiguity with clarifying questions',
                    'Have clear escalation paths'
                ],
                practicePrompt: 'Design a chatbot system prompt for a technical support assistant specializing in password resets'
            }
        ]
    }
];
