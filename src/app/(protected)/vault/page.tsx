'use client';

import { useState, useEffect } from 'react';
import { IconVault, IconArrowRight, IconCopy } from '@/components/ui/Icons';

interface Pattern {
    id: string;
    title: string;
    intent: string;
    template: string;
    example: string;
    tips: string[];
}

interface Category {
    id: string;
    name: string;
    description: string;
    icon: string;
    patterns: Pattern[];
}

const VAULT_CATEGORIES: Category[] = [
    {
        id: 'academic',
        name: 'Academic',
        description: 'Study, research, and learning prompts',
        icon: '📚',
        patterns: [
            {
                id: 'study-notes',
                title: 'Study Notes Generator',
                intent: 'Create comprehensive study notes from content',
                template: `Act as an expert educator in [SUBJECT].

Create study notes from the following content:
[CONTENT]

Format Requirements:
- Use clear headers and bullet points
- Highlight key terms in bold
- Include a summary section
- Add 3 review questions at the end

Keep the notes [LENGTH] and focus on [FOCUS AREAS].`,
                example: 'Act as an expert educator in Biology. Create study notes from Chapter 5: Cell Division. Use clear headers and bullet points. Highlight key terms. Keep notes under 500 words focusing on mitosis stages.',
                tips: ['Specify the subject area for domain expertise', 'Request specific formats that aid memorization', 'Include review questions for self-testing']
            },
            {
                id: 'essay-helper',
                title: 'Essay Structure Assistant',
                intent: 'Get help structuring and outlining essays',
                template: `Act as an academic writing tutor.

Help me structure an essay on: [TOPIC]
Essay type: [TYPE: argumentative/expository/comparative]
Required length: [WORD COUNT]
Key points I want to cover: [POINTS]

Please provide:
1. A thesis statement
2. Detailed outline with main arguments
3. Suggested evidence/examples for each point
4. Transition suggestions between sections`,
                example: 'Help me structure a 1500-word argumentative essay on renewable energy adoption. Key points: economic benefits, environmental impact, technological feasibility.',
                tips: ['Be clear about essay type', 'List your main ideas first', 'Ask for transition phrases to improve flow']
            },
            {
                id: 'research-help',
                title: 'Research Question Refiner',
                intent: 'Develop and refine research questions',
                template: `Act as a research methodology expert.

I'm researching: [BROAD TOPIC]
Field of study: [FIELD]
Level: [undergraduate/graduate/doctoral]

Help me:
1. Narrow down to 3 specific research questions
2. Identify potential gaps in existing research
3. Suggest methodological approaches
4. Highlight potential challenges`,
                example: 'I\'m researching social media\'s impact on mental health for my psychology master\'s thesis. Help me develop specific research questions.',
                tips: ['State your academic level for appropriate complexity', 'Mention any constraints or requirements', 'Ask for feasibility assessment']
            },
            {
                id: 'concept-explainer',
                title: 'Concept Breakdown',
                intent: 'Understand complex academic concepts',
                template: `Act as a patient tutor who specializes in [SUBJECT].

Explain [CONCEPT] to me as if I were [LEVEL: high school student/college freshman/graduate student].

Include:
- Simple definition
- Real-world analogy
- Key components/aspects
- Common misconceptions
- How it connects to [RELATED CONCEPT]

Use simple language and avoid jargon unless necessary.`,
                example: 'Explain quantum entanglement to me as if I were a high school student. Include a real-world analogy and common misconceptions.',
                tips: ['Specify your current understanding level', 'Ask for analogies from familiar domains', 'Request connections to concepts you already know']
            }
        ]
    },
    {
        id: 'creative',
        name: 'Creative Writing',
        description: 'Storytelling, poetry, and creative content',
        icon: '✨',
        patterns: [
            {
                id: 'story-starter',
                title: 'Story Starter',
                intent: 'Generate creative story openings and ideas',
                template: `Act as a creative writing coach.

Genre: [GENRE]
Setting: [TIME/PLACE]
Mood: [MOOD: dark/lighthearted/mysterious/etc]
Main character trait: [TRAIT]

Generate 3 unique story opening paragraphs (100 words each) that:
- Hook the reader immediately
- Establish the setting subtly
- Introduce tension or mystery
- Show (don't tell) the character's personality`,
                example: 'Genre: Science fiction. Setting: Mars colony, 2150. Mood: Tense. Character trait: Reluctant leader. Generate 3 story openings.',
                tips: ['Specify the mood you want', 'Give character details for personality to shine', 'Request multiple options to choose from']
            },
            {
                id: 'dialogue-writer',
                title: 'Dialogue Generator',
                intent: 'Create realistic character dialogue',
                template: `Act as a screenwriter specializing in natural dialogue.

Scene context: [SCENE DESCRIPTION]
Characters:
- Character A: [NAME, KEY TRAITS, SPEAKING STYLE]
- Character B: [NAME, KEY TRAITS, SPEAKING STYLE]

Their relationship: [RELATIONSHIP]
Emotional undertone: [EMOTION]
Subtext/hidden meaning: [WHAT THEY'RE NOT SAYING]

Write a [LENGTH] dialogue exchange that feels natural and reveals character through speech patterns.`,
                example: 'Scene: Two former best friends meet after 10 years. Character A: Sarah, confident, speaks in short sentences. Character B: Mike, nervous, rambles. Hidden tension: unresolved argument.',
                tips: ['Give each character distinct speech patterns', 'Include subtext for depth', 'Specify the emotional arc of the conversation']
            },
            {
                id: 'poetry-helper',
                title: 'Poetry Composer',
                intent: 'Create poetry with specific styles and themes',
                template: `Act as a poet skilled in various forms.

Create a [FORM: haiku/sonnet/free verse/limerick] about [THEME].

Style guidelines:
- Tone: [TONE]
- Imagery focus: [IMAGERY TYPE: nature/urban/abstract/etc]
- Emotion to evoke: [EMOTION]
- [Any specific constraints: rhyme scheme, syllable count, etc.]

If writing multiple, explore different angles of the theme.`,
                example: 'Create 3 haikus about the changing seasons with melancholic undertones, focusing on nature imagery in an urban setting.',
                tips: ['Specify the poetic form clearly', 'Describe the emotion you want to evoke', 'Request multiple variations']
            },
            {
                id: 'world-builder',
                title: 'World Building Assistant',
                intent: 'Develop fictional worlds and settings',
                template: `Act as a fantasy/sci-fi world-building consultant.

I'm creating a world with these core elements:
- Genre: [GENRE]
- Key concept: [UNIQUE ELEMENT]
- Technology level: [TECH LEVEL]
- Time period inspiration: [ERA]

Help me develop:
1. Social structure and governance
2. Economy and resources
3. Cultural practices and beliefs
4. Potential conflicts (internal and external)
5. 3 interesting details that make this world unique`,
                example: 'Help me build a world where music is the source of magic, medieval technology, inspired by West African cultures. Focus on how music-magic affects society.',
                tips: ['Start with one unique element and build from there', 'Ask for internal consistency checks', 'Request potential story hooks within the world']
            }
        ]
    },
    {
        id: 'professional',
        name: 'Professional',
        description: 'Business, communication, and work prompts',
        icon: '💼',
        patterns: [
            {
                id: 'email-composer',
                title: 'Professional Email Writer',
                intent: 'Draft polished business emails',
                template: `Act as a professional communications expert.

Write a [TYPE: inquiry/follow-up/proposal/complaint/thank-you] email.

Context:
- Sender: [YOUR ROLE]
- Recipient: [THEIR ROLE]
- Relationship: [formal/semi-formal/established]
- Purpose: [MAIN GOAL]
- Key points to include: [POINTS]

Tone: [professional/friendly/assertive/apologetic]
Length: [brief/moderate/detailed]

Include appropriate greeting and sign-off.`,
                example: 'Write a follow-up email from a project manager to a client about a delayed deliverable. Apologetic but confident tone, propose new timeline.',
                tips: ['Be specific about the relationship dynamics', 'State the desired outcome clearly', 'Specify if any topics should be avoided']
            },
            {
                id: 'meeting-notes',
                title: 'Meeting Notes Organizer',
                intent: 'Structure and summarize meeting content',
                template: `Act as an executive assistant skilled in documentation.

Organize these meeting notes:
[RAW NOTES]

Format as:
## Meeting Summary
[1-2 sentence overview]

## Key Decisions
- [Bullet points]

## Action Items
| Item | Owner | Deadline |
[Table format]

## Open Questions
- [Items needing follow-up]

## Next Steps
[Brief paragraph]`,
                example: 'Organize my raw notes from today\'s product planning meeting into structured meeting minutes with action items table.',
                tips: ['The more raw detail you provide, the better', 'Ask for action items with owners and deadlines', 'Request follow-up email draft if needed']
            },
            {
                id: 'presentation-outline',
                title: 'Presentation Builder',
                intent: 'Create presentation structure and talking points',
                template: `Act as a presentation coach and content strategist.

Create a presentation outline for:
Topic: [TOPIC]
Audience: [WHO]
Duration: [TIME]
Goal: [What should the audience think/feel/do after?]

Provide:
1. Slide-by-slide outline with titles
2. Key talking points for each slide (3-4 per slide)
3. Suggested visuals/data to include
4. Engaging opening hook
5. Strong closing/call-to-action`,
                example: 'Create a 15-minute presentation for executives about implementing AI in customer service. Goal: Get budget approval for pilot program.',
                tips: ['Define your audience and their priorities', 'State the specific outcome you want', 'Request time allocation per section']
            },
            {
                id: 'report-writer',
                title: 'Report Structure Generator',
                intent: 'Create professional report frameworks',
                template: `Act as a business analyst and report writer.

I need to write a [TYPE: status/analysis/proposal/review] report about [TOPIC].

Audience: [WHO WILL READ IT]
Their main concerns: [WHAT THEY CARE ABOUT]
Key data/findings: [BRIEF SUMMARY]

Create a report structure with:
1. Section headers with purpose
2. Key points for each section
3. Suggested data visualizations
4. Executive summary template
5. Recommendations section format`,
                example: 'Create a quarterly performance report structure for marketing team to present to C-suite. Focus on ROI and growth metrics.',
                tips: ['Consider what decisions will be made from this report', 'Ask for executive summary format', 'Request visualization suggestions for data']
            }
        ]
    },
    {
        id: 'technical',
        name: 'Technical',
        description: 'Code, documentation, and tech prompts',
        icon: '💻',
        patterns: [
            {
                id: 'code-review',
                title: 'Code Review Assistant',
                intent: 'Get thorough code reviews and improvements',
                template: `Act as a senior [LANGUAGE] developer with expertise in [FRAMEWORK/AREA].

Review this code for:
\`\`\`[LANGUAGE]
[CODE]
\`\`\`

Analyze for:
1. Bugs and potential issues
2. Performance optimizations
3. Security vulnerabilities
4. Code style and best practices
5. Readability and maintainability

For each issue:
- Severity: [Critical/Warning/Suggestion]
- Location: [Line or section]
- Problem: [What's wrong]
- Solution: [How to fix with code example]`,
                example: 'Review this Python Flask API endpoint for security vulnerabilities and performance issues. Focus on input validation and error handling.',
                tips: ['Specify the language and framework', 'Mention what aspects matter most', 'Ask for severity ratings to prioritize fixes']
            },
            {
                id: 'documentation',
                title: 'Documentation Generator',
                intent: 'Create clear technical documentation',
                template: `Act as a technical writer specializing in developer documentation.

Document this [CODE/API/SYSTEM]: 
[CONTENT TO DOCUMENT]

Create documentation including:
1. Overview and purpose
2. Prerequisites and setup
3. Usage examples with code
4. API reference (if applicable)
5. Common errors and solutions
6. Best practices

Target audience: [EXPERIENCE LEVEL]
Documentation style: [formal/casual/tutorial-style]`,
                example: 'Document this REST API with 5 endpoints for a junior developer audience. Include example requests/responses using curl.',
                tips: ['Specify the target developer experience level', 'Ask for practical examples', 'Request error handling documentation']
            },
            {
                id: 'debug-helper',
                title: 'Debug Assistant',
                intent: 'Get help debugging code issues',
                template: `Act as a debugging expert in [LANGUAGE/FRAMEWORK].

I'm encountering this issue:
**Error message:** [ERROR]
**Expected behavior:** [WHAT SHOULD HAPPEN]
**Actual behavior:** [WHAT HAPPENS]
**Code:**
\`\`\`[LANGUAGE]
[RELEVANT CODE]
\`\`\`
**What I've tried:** [ATTEMPTS]
**Environment:** [OS, VERSIONS, ETC]

Help me:
1. Understand why this is happening
2. Find the root cause
3. Provide a fix with explanation
4. Suggest how to prevent similar issues`,
                example: 'My React component re-renders infinitely. Expected: Render once with data. Actual: Continuous re-renders. Here\'s the code...',
                tips: ['Include the exact error message', 'Share what you\'ve already tried', 'Include environment details']
            },
            {
                id: 'architecture-design',
                title: 'Architecture Advisor',
                intent: 'Design system architecture and make technical decisions',
                template: `Act as a solutions architect with experience in [DOMAIN: web/mobile/data/cloud].

I'm designing a system for:
**Purpose:** [WHAT IT DOES]
**Scale:** [EXPECTED USERS/DATA VOLUME]
**Constraints:** [BUDGET, TEAM SIZE, TIMELINE]
**Current tech stack:** [TECHNOLOGIES]

Provide:
1. High-level architecture recommendation
2. Component breakdown with responsibilities
3. Technology suggestions with justifications
4. Scalability considerations
5. Potential bottlenecks and mitigations
6. Trade-offs to consider`,
                example: 'Design architecture for a real-time chat application expecting 10k concurrent users. Constraints: 2 developers, AWS preferred, 3-month timeline.',
                tips: ['Be honest about constraints', 'Mention your team\'s existing expertise', 'Ask about trade-offs explicitly']
            }
        ]
    },
    {
        id: 'personal',
        name: 'Personal Productivity',
        description: 'Planning, decision-making, and self-improvement',
        icon: '🎯',
        patterns: [
            {
                id: 'decision-helper',
                title: 'Decision Framework',
                intent: 'Make better decisions with structured analysis',
                template: `Act as a decision-making coach using structured frameworks.

I need to decide: [DECISION]

Context:
- Timeline: [WHEN DECISION NEEDED]
- Options I'm considering: [OPTIONS]
- Key factors: [WHAT MATTERS MOST]
- Constraints: [LIMITATIONS]

Help me:
1. List pros and cons for each option
2. Identify hidden factors I might be missing
3. Suggest a weighted scoring framework
4. Point out potential biases in my thinking
5. Recommend questions to ask before deciding`,
                example: 'Should I accept a job offer that pays 30% more but requires relocation? Current job has good work-life balance. Decision needed in 1 week.',
                tips: ['Be honest about what you value', 'Include emotional factors too', 'Ask for bias identification']
            },
            {
                id: 'goal-planner',
                title: 'Goal Planning System',
                intent: 'Break down goals into actionable plans',
                template: `Act as a productivity coach and goal-setting expert.

My goal: [GOAL]
Timeline: [DEADLINE]
Current situation: [WHERE I AM NOW]
Resources available: [TIME, MONEY, SUPPORT]
Potential obstacles: [CHALLENGES I ANTICIPATE]

Create:
1. SMART goal refinement
2. Milestones with dates
3. Weekly action items for the first month
4. Metrics to track progress
5. Accountability checkpoints
6. Contingency plans for common obstacles`,
                example: 'Goal: Learn Spanish to B2 level in 6 months. Currently A1. Can dedicate 1 hour daily. Challenge: Staying motivated.',
                tips: ['Be realistic about time available', 'Include potential obstacles upfront', 'Ask for accountability mechanisms']
            },
            {
                id: 'weekly-review',
                title: 'Weekly Review Guide',
                intent: 'Reflect on progress and plan ahead',
                template: `Act as a personal productivity assistant.

Guide me through a weekly review:

**Last Week's Goals:**
[WHAT I PLANNED]

**What I Actually Did:**
[WHAT HAPPENED]

**Wins:**
[ACCOMPLISHMENTS]

**Challenges:**
[DIFFICULTIES]

Help me:
1. Celebrate wins appropriately
2. Analyze why challenges occurred
3. Identify patterns (good and bad)
4. Adjust systems if needed
5. Set next week's priorities (max 3)
6. One thing to start/stop/continue`,
                example: 'Review my week: Planned to finish project proposal and exercise 4x. Actually finished 80% of proposal, exercised 2x. Felt scattered.',
                tips: ['Be honest about what didn\'t work', 'Look for patterns across weeks', 'Keep next week\'s priorities focused']
            },
            {
                id: 'learning-path',
                title: 'Learning Path Designer',
                intent: 'Create structured self-learning plans',
                template: `Act as a learning strategist and curriculum designer.

I want to learn: [SKILL/TOPIC]
Current level: [BEGINNER/SOME EXPERIENCE/INTERMEDIATE]
Learning style: [visual/reading/hands-on/etc]
Time available: [HOURS PER WEEK]
Goal: [WHY LEARNING THIS / WHAT YOU WANT TO ACHIEVE]
Timeline: [TARGET DATE]

Create:
1. Learning roadmap with phases
2. Recommended resources (free and paid options)
3. Practice projects for each phase
4. Checkpoints to assess progress
5. Common pitfalls to avoid
6. How to know when you've "made it"`,
                example: 'Learn web development to build a personal project. Beginner, prefer hands-on learning, 10 hours/week, 4-month timeline.',
                tips: ['Be honest about your learning style', 'Include your end goal/motivation', 'Ask for practice projects not just reading']
            }
        ]
    }
];

export default function VaultPage() {
    const [mounted, setMounted] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
    const [selectedPattern, setSelectedPattern] = useState<Pattern | null>(null);
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    if (!mounted) {
        return (
            <div className="p-8">
                <div className="animate-pulse space-y-4">
                    <div className="h-8 bg-[#1a1a2e] rounded w-1/4"></div>
                    <div className="h-4 bg-[#1a1a2e] rounded w-1/2"></div>
                    <div className="grid grid-cols-2 gap-4 mt-8">
                        {[1, 2, 3, 4, 5].map(i => (
                            <div key={i} className="h-32 bg-[#1a1a2e] rounded"></div>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    if (selectedPattern && selectedCategory) {
        return (
            <div className="p-8 max-w-4xl mx-auto">
                <button
                    onClick={() => setSelectedPattern(null)}
                    className="flex items-center gap-2 text-[#808090] hover:text-[#00ff88] mb-6 transition-colors"
                >
                    ← Back to {selectedCategory.name}
                </button>

                <div className="mb-8">
                    <span className="text-2xl mr-3">{selectedCategory.icon}</span>
                    <h1 className="text-3xl font-bold mt-2 mb-2">{selectedPattern.title}</h1>
                    <p className="text-[#808090]">{selectedPattern.intent}</p>
                </div>

                <div className="space-y-6">
                    <div className="bg-[#12121a] rounded-xl p-6 border border-[#2a2a40]">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-semibold text-[#00ff88]">Template</h2>
                            <button
                                onClick={() => copyToClipboard(selectedPattern.template)}
                                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#1a1a2e] text-[#808090] hover:text-[#00ff88] transition-colors"
                            >
                                <IconCopy size={16} />
                                {copied ? 'Copied!' : 'Copy'}
                            </button>
                        </div>
                        <pre className="whitespace-pre-wrap text-[#c0c0d0] text-sm font-mono bg-[#0c0c12] p-4 rounded-lg overflow-x-auto">
                            {selectedPattern.template}
                        </pre>
                    </div>

                    <div className="bg-[#1a1a2e]/50 rounded-xl p-6 border border-[#2a2a40]">
                        <h2 className="text-lg font-semibold mb-3 text-yellow-400">Example Usage</h2>
                        <p className="text-[#a0a0b0] text-sm">{selectedPattern.example}</p>
                    </div>

                    <div className="bg-[#12121a] rounded-xl p-6 border border-[#2a2a40]">
                        <h2 className="text-lg font-semibold mb-3 text-[#00ff88]">Tips for Best Results</h2>
                        <ul className="space-y-2">
                            {selectedPattern.tips.map((tip, index) => (
                                <li key={index} className="flex items-start gap-3 text-[#c0c0d0]">
                                    <span className="text-[#00ff88]">✓</span>
                                    {tip}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        );
    }

    if (selectedCategory) {
        return (
            <div className="p-8 max-w-4xl mx-auto">
                <button
                    onClick={() => setSelectedCategory(null)}
                    className="flex items-center gap-2 text-[#808090] hover:text-[#00ff88] mb-6 transition-colors"
                >
                    ← Back to Categories
                </button>

                <div className="mb-8">
                    <span className="text-4xl mb-4 block">{selectedCategory.icon}</span>
                    <h1 className="text-3xl font-bold mb-2">{selectedCategory.name}</h1>
                    <p className="text-[#808090]">{selectedCategory.description}</p>
                </div>

                <div className="space-y-3">
                    {selectedCategory.patterns.map((pattern) => (
                        <button
                            key={pattern.id}
                            onClick={() => setSelectedPattern(pattern)}
                            className="w-full text-left p-5 rounded-xl bg-[#12121a] border border-[#2a2a40] hover:border-[#00ff88]/50 transition-all group"
                        >
                            <div className="flex items-start justify-between">
                                <div>
                                    <h3 className="font-semibold mb-1 group-hover:text-[#00ff88] transition-colors">
                                        {pattern.title}
                                    </h3>
                                    <p className="text-sm text-[#808090]">{pattern.intent}</p>
                                </div>
                                <IconArrowRight size={16} className="text-[#606070] group-hover:text-[#00ff88] group-hover:translate-x-1 transition-all mt-1" />
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="p-8 max-w-4xl mx-auto">
            <div className="mb-8">
                <h1 className="text-3xl font-bold mb-2">Use-Case Vault</h1>
                <p className="text-[#808090]">
                    Ready-to-use prompt templates organized by intent. Copy, customize, and use.
                </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
                {VAULT_CATEGORIES.map((category) => (
                    <button
                        key={category.id}
                        onClick={() => setSelectedCategory(category)}
                        className="text-left p-6 rounded-xl bg-[#12121a] border border-[#2a2a40] hover:border-[#00ff88]/50 hover:shadow-[0_0_20px_rgba(0,255,136,0.1)] transition-all group"
                    >
                        <span className="text-4xl mb-4 block">{category.icon}</span>
                        <h3 className="text-xl font-semibold mb-2 group-hover:text-[#00ff88] transition-colors">
                            {category.name}
                        </h3>
                        <p className="text-sm text-[#808090] mb-3">{category.description}</p>
                        <p className="text-xs text-[#606070]">{category.patterns.length} templates</p>
                    </button>
                ))}
            </div>
        </div>
    );
}
