/**
 * Creative Spark Assessment - Questions Database
 * A comprehensive creative assessment based on world-class tools
 * like Ipsos Creative|Spark, Kahoot!, and CCL Benchmarks
 */

const creativeQuestions = [
    // Question 1: Visual Pattern Recognition (Visual Creativity)
    {
        id: 1,
        type: 'visual-choice',
        category: 'visual',
        question: 'Which pattern best completes this sequence?',
        image: 'data:image/svg+xml,' + encodeURIComponent(`
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 100">
                <rect fill="#f3f4f6" width="400" height="100"/>
                <circle cx="50" cy="50" r="20" fill="#667eea"/>
                <rect x="100" y="30" width="40" height="40" fill="#f093fb" rx="5"/>
                <polygon points="190,30 210,70 170,70" fill="#4facfe"/>
                <circle cx="250" cy="50" r="20" fill="#667eea"/>
                <rect x="290" y="30" width="40" height="40" fill="#f093fb" rx="5"/>
                <text x="360" y="55" font-size="24" fill="#9ca3af">?</text>
            </svg>
        `),
        answers: [
            { id: 'a', icon: '🔺', text: 'Triangle', color: 'color-3', score: { visual: 10, problem: 8 } },
            { id: 'b', icon: '⬛', text: 'Square', color: 'color-2', score: { visual: 4, problem: 3 } },
            { id: 'c', icon: '⭕', text: 'Circle', color: 'color-1', score: { visual: 6, problem: 5 } },
            { id: 'd', icon: '⬡', text: 'Hexagon', color: 'color-4', score: { visual: 8, problem: 7 } }
        ],
        correctAnswer: 'a'
    },

    // Question 2: Divergent Thinking (Ideation)
    {
        id: 2,
        type: 'multiple-choice',
        category: 'ideation',
        question: 'A paperclip is typically used to hold papers together. How many alternative uses can you think of?',
        answers: [
            { id: 'a', icon: '1️⃣', text: '1-3 uses', color: 'color-1', score: { ideation: 3, flex: 2 } },
            { id: 'b', icon: '5️⃣', text: '4-6 uses', color: 'color-2', score: { ideation: 5, flex: 4 } },
            { id: 'c', icon: '🔟', text: '7-10 uses', color: 'color-3', score: { ideation: 8, flex: 7 } },
            { id: 'd', icon: '♾️', text: 'More than 10 uses', color: 'color-4', score: { ideation: 10, flex: 9 } }
        ]
    },

    // Question 3: Visual Creativity (Color Association)
    {
        id: 3,
        type: 'visual-choice',
        category: 'visual',
        question: 'Which color combination best represents "Innovation"?',
        image: 'data:image/svg+xml,' + encodeURIComponent(`
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 100">
                <rect fill="#1a1a2e" width="400" height="100"/>
                <text x="200" y="55" font-size="36" fill="#ffffff" text-anchor="middle" font-family="Arial">💡 INNOVATION</text>
                <circle cx="50" cy="50" r="30" fill="url(#grad1)" opacity="0.5"/>
                <circle cx="350" cy="50" r="30" fill="url(#grad2)" opacity="0.5"/>
                <defs>
                    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style="stop-color:#667eea"/>
                        <stop offset="100%" style="stop-color:#764ba2"/>
                    </linearGradient>
                    <linearGradient id="grad2" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" style="stop-color:#f093fb"/>
                        <stop offset="100%" style="stop-color:#f5576c"/>
                    </linearGradient>
                </defs>
            </svg>
        `),
        answers: [
            { id: 'a', icon: '🔵', text: 'Blue & Purple', color: 'color-1', score: { visual: 7, innovation: 6 } },
            { id: 'b', icon: '🟡', text: 'Yellow & Orange', color: 'color-5', score: { visual: 9, innovation: 10 } },
            { id: 'c', icon: '🟢', text: 'Green & Teal', color: 'color-4', score: { visual: 6, innovation: 7 } },
            { id: 'd', icon: '🔴', text: 'Red & Pink', color: 'color-6', score: { visual: 8, innovation: 8 } }
        ]
    },

    // Question 4: Problem Solving
    {
        id: 4,
        type: 'multiple-choice',
        category: 'problem',
        question: 'You\'re given 9 dots arranged in a 3x3 grid. Connect all dots using only 4 straight lines without lifting your pen. What\'s the key insight?',
        image: 'data:image/svg+xml,' + encodeURIComponent(`
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
                <rect fill="#f3f4f6" width="200" height="200" rx="10"/>
                <circle cx="50" cy="50" r="8" fill="#667eea"/>
                <circle cx="100" cy="50" r="8" fill="#667eea"/>
                <circle cx="150" cy="50" r="8" fill="#667eea"/>
                <circle cx="50" cy="100" r="8" fill="#667eea"/>
                <circle cx="100" cy="100" r="8" fill="#667eea"/>
                <circle cx="150" cy="100" r="8" fill="#667eea"/>
                <circle cx="50" cy="150" r="8" fill="#667eea"/>
                <circle cx="100" cy="150" r="8" fill="#667eea"/>
                <circle cx="150" cy="150" r="8" fill="#667eea"/>
            </svg>
        `),
        answers: [
            { id: 'a', icon: '📦', text: 'Stay within the grid boundaries', color: 'color-1', score: { problem: 2, flex: 2 } },
            { id: 'b', icon: '🚀', text: 'Think outside the box - extend beyond the grid', color: 'color-4', score: { problem: 10, flex: 10 } },
            { id: 'c', icon: '🔄', text: 'Use curved lines instead', color: 'color-2', score: { problem: 4, flex: 5 } },
            { id: 'd', icon: '✏️', text: 'Use thicker lines to cover multiple dots', color: 'color-5', score: { problem: 3, flex: 4 } }
        ],
        correctAnswer: 'b'
    },

    // Question 5: Flexibility (Reframing)
    {
        id: 5,
        type: 'slider',
        category: 'flex',
        question: 'How comfortable are you with changing your approach when your first solution doesn\'t work?',
        min: 1,
        max: 10,
        minLabel: 'Very uncomfortable',
        maxLabel: 'Very comfortable',
        scoreMapping: { flex: 1, problem: 0.7 }
    },

    // Question 6: Abstract Thinking (Visual)
    {
        id: 6,
        type: 'image-choice',
        category: 'visual',
        question: 'Which abstract image best represents "Growth"?',
        answers: [
            {
                id: 'a',
                image: 'data:image/svg+xml,' + encodeURIComponent(`
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
                        <rect fill="#e8f5e9" width="100" height="100" rx="10"/>
                        <path d="M50 80 L50 30 M35 45 L50 30 L65 45" stroke="#4caf50" stroke-width="4" fill="none" stroke-linecap="round"/>
                    </svg>
                `),
                text: 'Upward Arrow',
                score: { visual: 6, ideation: 5 }
            },
            {
                id: 'b',
                image: 'data:image/svg+xml,' + encodeURIComponent(`
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
                        <rect fill="#e3f2fd" width="100" height="100" rx="10"/>
                        <path d="M20 70 Q40 30 60 50 T100 20" stroke="#2196f3" stroke-width="4" fill="none"/>
                    </svg>
                `),
                text: 'Wave Pattern',
                score: { visual: 8, ideation: 7 }
            },
            {
                id: 'c',
                image: 'data:image/svg+xml,' + encodeURIComponent(`
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
                        <rect fill="#fce4ec" width="100" height="100" rx="10"/>
                        <circle cx="50" cy="70" r="10" fill="#e91e63"/>
                        <circle cx="50" cy="50" r="15" fill="#e91e63" opacity="0.7"/>
                        <circle cx="50" cy="25" r="20" fill="#e91e63" opacity="0.4"/>
                    </svg>
                `),
                text: 'Expanding Circles',
                score: { visual: 10, ideation: 9 }
            },
            {
                id: 'd',
                image: 'data:image/svg+xml,' + encodeURIComponent(`
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
                        <rect fill="#fff3e0" width="100" height="100" rx="10"/>
                        <rect x="20" y="60" width="15" height="30" fill="#ff9800"/>
                        <rect x="42" y="40" width="15" height="50" fill="#ff9800"/>
                        <rect x="64" y="20" width="15" height="70" fill="#ff9800"/>
                    </svg>
                `),
                text: 'Rising Bars',
                score: { visual: 7, ideation: 6 }
            }
        ]
    },

    // Question 7: Innovation Mindset
    {
        id: 7,
        type: 'multiple-choice',
        category: 'innovation',
        question: 'When facing a challenge that seems impossible, what\'s your typical approach?',
        answers: [
            { id: 'a', icon: '🔍', text: 'Research how others solved similar problems', color: 'color-1', score: { innovation: 5, problem: 6 } },
            { id: 'b', icon: '🧪', text: 'Experiment with unconventional solutions', color: 'color-4', score: { innovation: 10, problem: 8 } },
            { id: 'c', icon: '👥', text: 'Collaborate with others to brainstorm', color: 'color-3', score: { innovation: 8, problem: 7 } },
            { id: 'd', icon: '📋', text: 'Break it down into smaller, manageable parts', color: 'color-2', score: { innovation: 6, problem: 9 } }
        ]
    },

    // Question 8: Creative Writing (Text Input)
    {
        id: 8,
        type: 'text-input',
        category: 'ideation',
        question: 'Complete this sentence in the most creative way possible: "The sunset painted the sky with colors that reminded me of..."',
        placeholder: 'Let your imagination flow...',
        maxLength: 300,
        scoreMapping: {
            baseScore: { ideation: 5, visual: 4 },
            lengthBonus: 0.02,
            creativityKeywords: ['unusual', 'dream', 'magic', 'transform', 'dance', 'whisper', 'melody', 'symphony', 'canvas', 'imagination']
        }
    },

    // Question 9: Visual Sequence (Pattern Completion)
    {
        id: 9,
        type: 'visual-choice',
        category: 'problem',
        question: 'What comes next in this creative sequence?',
        image: 'data:image/svg+xml,' + encodeURIComponent(`
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 100">
                <rect fill="#f8f9fa" width="400" height="100"/>
                <g transform="translate(30, 50)">
                    <rect x="-15" y="-15" width="30" height="30" fill="#667eea" transform="rotate(0)"/>
                </g>
                <g transform="translate(110, 50)">
                    <rect x="-15" y="-15" width="30" height="30" fill="#f093fb" transform="rotate(15)"/>
                </g>
                <g transform="translate(190, 50)">
                    <rect x="-15" y="-15" width="30" height="30" fill="#4facfe" transform="rotate(30)"/>
                </g>
                <g transform="translate(270, 50)">
                    <rect x="-15" y="-15" width="30" height="30" fill="#38ef7d" transform="rotate(45)"/>
                </g>
                <text x="350" y="55" font-size="24" fill="#9ca3af">?</text>
            </svg>
        `),
        answers: [
            { id: 'a', icon: '🔶', text: 'Diamond (60° rotation)', color: 'color-5', score: { visual: 10, problem: 10 } },
            { id: 'b', icon: '⬛', text: 'Square (0° rotation)', color: 'color-1', score: { visual: 3, problem: 2 } },
            { id: 'c', icon: '🔷', text: 'Diamond (45° rotation)', color: 'color-3', score: { visual: 6, problem: 5 } },
            { id: 'd', icon: '🟧', text: 'Square (90° rotation)', color: 'color-2', score: { visual: 4, problem: 4 } }
        ],
        correctAnswer: 'a'
    },

    // Question 10: Ideation Speed
    {
        id: 10,
        type: 'slider',
        category: 'ideation',
        question: 'Rate your ability to generate multiple ideas quickly when brainstorming:',
        min: 1,
        max: 10,
        minLabel: 'Slow & Methodical',
        maxLabel: 'Rapid & Fluent',
        scoreMapping: { ideation: 1, innovation: 0.6 }
    },

    // Question 11: Creative Problem Solving
    {
        id: 11,
        type: 'multiple-choice',
        category: 'problem',
        question: 'A client needs a logo, but they have contradicting requirements: "modern yet classic, bold yet subtle." How do you approach this?',
        answers: [
            { id: 'a', icon: '⚖️', text: 'Find a middle ground that slightly satisfies both', color: 'color-2', score: { problem: 5, flex: 4, innovation: 4 } },
            { id: 'b', icon: '🎨', text: 'Create multiple versions exploring different interpretations', color: 'color-4', score: { problem: 8, flex: 9, innovation: 8 } },
            { id: 'c', icon: '💬', text: 'Ask clarifying questions to understand the deeper need', color: 'color-3', score: { problem: 9, flex: 7, innovation: 7 } },
            { id: 'd', icon: '🔮', text: 'Embrace the paradox and create something that transforms between states', color: 'color-6', score: { problem: 10, flex: 10, innovation: 10 } }
        ]
    },

    // Question 12: Visual Perception
    {
        id: 12,
        type: 'image-choice',
        category: 'visual',
        question: 'Which composition demonstrates the best use of negative space?',
        answers: [
            {
                id: 'a',
                image: 'data:image/svg+xml,' + encodeURIComponent(`
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
                        <rect fill="#1a1a2e" width="100" height="100" rx="10"/>
                        <circle cx="30" cy="30" r="15" fill="#667eea"/>
                        <circle cx="70" cy="30" r="15" fill="#667eea"/>
                        <circle cx="30" cy="70" r="15" fill="#667eea"/>
                        <circle cx="70" cy="70" r="15" fill="#667eea"/>
                        <circle cx="50" cy="50" r="15" fill="#667eea"/>
                    </svg>
                `),
                text: 'Filled Grid',
                score: { visual: 3 }
            },
            {
                id: 'b',
                image: 'data:image/svg+xml,' + encodeURIComponent(`
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
                        <rect fill="#ffffff" width="100" height="100" rx="10"/>
                        <path d="M25 25 L75 25 L75 75 L25 75 Z M40 40 L40 60 L60 60 L60 40 Z" fill="#1a1a2e" fill-rule="evenodd"/>
                    </svg>
                `),
                text: 'Frame Focus',
                score: { visual: 10 }
            },
            {
                id: 'c',
                image: 'data:image/svg+xml,' + encodeURIComponent(`
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
                        <rect fill="#f5f5f5" width="100" height="100" rx="10"/>
                        <rect x="10" y="10" width="80" height="80" fill="#667eea" rx="5"/>
                    </svg>
                `),
                text: 'Solid Block',
                score: { visual: 2 }
            },
            {
                id: 'd',
                image: 'data:image/svg+xml,' + encodeURIComponent(`
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
                        <rect fill="#f8f9fa" width="100" height="100" rx="10"/>
                        <circle cx="70" cy="70" r="25" fill="#667eea"/>
                    </svg>
                `),
                text: 'Corner Element',
                score: { visual: 7 }
            }
        ]
    },

    // Question 13: Flexibility Assessment
    {
        id: 13,
        type: 'multiple-choice',
        category: 'flex',
        question: 'Your creative project just received negative feedback. What\'s your immediate reaction?',
        answers: [
            { id: 'a', icon: '😤', text: 'Defend your creative choices', color: 'color-2', score: { flex: 2, innovation: 3 } },
            { id: 'b', icon: '🤔', text: 'Reflect on the feedback before responding', color: 'color-3', score: { flex: 7, innovation: 6 } },
            { id: 'c', icon: '🔄', text: 'See it as an opportunity to improve', color: 'color-4', score: { flex: 10, innovation: 9 } },
            { id: 'd', icon: '📝', text: 'Ask for specific examples to understand better', color: 'color-1', score: { flex: 8, innovation: 7 } }
        ]
    },

    // Question 14: Innovation Thinking
    {
        id: 14,
        type: 'text-input',
        category: 'innovation',
        question: 'Describe an innovative way to use a common household item (like a spoon, book, or umbrella) for a completely different purpose:',
        placeholder: 'Think outside the box...',
        maxLength: 400,
        scoreMapping: {
            baseScore: { innovation: 5, ideation: 5 },
            lengthBonus: 0.015,
            creativityKeywords: ['transform', 'repurpose', 'innovate', 'create', 'design', 'build', 'convert', 'reinvent']
        }
    },

    // Question 15: Final Creative Vision
    {
        id: 15,
        type: 'slider',
        category: 'innovation',
        question: 'How would you rate your overall creative confidence?',
        min: 1,
        max: 10,
        minLabel: 'Still developing',
        maxLabel: 'Highly confident',
        scoreMapping: { innovation: 0.8, visual: 0.5, ideation: 0.7, problem: 0.6, flex: 0.7 }
    }
];

// Additional tests available for upsell
const additionalTests = [
    { id: 1, icon: '🧠', name: 'IQ Assessment', description: 'Measure cognitive abilities', price: '$4.99' },
    { id: 2, icon: '💼', name: 'Leadership Style', description: 'Discover your leadership approach', price: '$3.99' },
    { id: 3, icon: '❤️', name: 'Emotional Intelligence', description: 'Understand your EQ', price: '$3.99' },
    { id: 4, icon: '🎯', name: 'Career Aptitude', description: 'Find your ideal career path', price: '$4.99' },
    { id: 5, icon: '🤝', name: 'Communication Style', description: 'How you connect with others', price: '$2.99' },
    { id: 6, icon: '⚡', name: 'Stress Response', description: 'Your stress management profile', price: '$3.99' },
    { id: 7, icon: '🎭', name: 'Personality Deep Dive', description: 'Comprehensive personality analysis', price: '$5.99' },
    { id: 8, icon: '💪', name: 'Resilience Score', description: 'Measure mental toughness', price: '$3.99' },
    { id: 9, icon: '🔮', name: 'Decision Making', description: 'Your decision-making style', price: '$3.99' },
    { id: 10, icon: '🌟', name: 'Potential Index', description: 'Unlock hidden potential', price: '$4.99' },
    { id: 11, icon: '🎨', name: 'Design Thinking', description: 'Creative problem solving skills', price: '$4.99' },
    { id: 12, icon: '📊', name: 'Analytical Mind', description: 'Logical reasoning assessment', price: '$3.99' },
    { id: 13, icon: '🌍', name: 'Cultural Intelligence', description: 'Global mindset evaluation', price: '$3.99' },
    { id: 14, icon: '🚀', name: 'Entrepreneurial Spirit', description: 'Business mindset assessment', price: '$4.99' },
    { id: 15, icon: '🧘', name: 'Mindfulness Profile', description: 'Awareness and presence', price: '$2.99' },
    { id: 16, icon: '💡', name: 'Innovation Quotient', description: 'Measure innovative thinking', price: '$4.99' },
    { id: 17, icon: '🎓', name: 'Learning Style', description: 'Optimal learning methods', price: '$2.99' },
    { id: 18, icon: '⏰', name: 'Time Management', description: 'Productivity profile', price: '$2.99' },
    { id: 19, icon: '🤖', name: 'Tech Adaptability', description: 'Digital readiness score', price: '$3.99' },
    { id: 20, icon: '🌈', name: 'Work-Life Balance', description: 'Harmony assessment', price: '$2.99' }
];

// Export for use in app.js
window.creativeQuestions = creativeQuestions;
window.additionalTests = additionalTests;
