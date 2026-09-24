export const projects = [
    {
        slug: "global-game-jam-2023",
        title: "Global Game Jam 2023",
        subtitle: "Cell Crawl",
        category: "Game Jam",
        year: 2023,

        description:
        "A 48-hour game jam project created around the theme 'Roots'.",

        image: "/assets/images/cell-crawl.jpg",

        technologies: [
        "Game development",
        "Game design",
        "Rapid prototyping",
        "Team collaboration"
        ],

        links: {
        play: "https://darrendv.itch.io/cell-crawl"
        },

        content: [
        {
            heading: "Project overview",
            paragraphs: [
            "In 2023, I joined the Global Game Jam with several friends. The challenge was to go from the initial design stage to a released game within 48 hours."
            ]
        },
        {
            heading: "Concept",
            paragraphs: [
            "The theme of the jam was 'Roots'. We interpreted this through the idea that all living organisms are made up of cells.",
            "Our game became a survival game about controlling a cell, mutating its abilities, and fighting viruses and bacteria."
            ]
        },
        {
            heading: "My contribution",
            paragraphs: [
            "I contributed to the design and development process, helping shape the game idea, mechanic, implementation, and final polish."
            ]
        }
        ]
    },

    {
        slug: "second-sun",
        title: "Second Sun",
        category: "Professional Experience",
        year: 2023,
        role: "Game Tester",
        organization: "Iceberg Interactive",

        description:
            "Testing and quality assurance work on Second Sun, with a focus on performance, game balance, usability, and bug reporting.",

        image: "/assets/images/second-sun.jpg",

        technologies: [
            "Unity",
            "Git",
            "Performance profiling",
            "Object pooling",
            "Level of detail optimization"
        ],

        responsibilities: [
            "Testing procedurally generated levels",
            "Analysing Unity profiler data",
            "Reporting and reproducing bugs",
            "Balancing loot distribution and progression",
            "Improving UI feedback and usability",
            "Helping configure Git workflows"
        ],

        content: [
            {
            heading: "My role",
            paragraphs: [
                "At Iceberg Interactive, I worked on Second Sun as a tester. I played through the game and provided feedback on performance, balance, and user experience."
            ]
            },
            {
            heading: "Performance testing",
            paragraphs: [
                "Because the game was made in Unity, I was able to analyse profiler data and suggest performance improvements.",
                "I helped introduce techniques such as object pooling and reducing level-of-detail settings."
            ]
            },
            {
            heading: "Game balance and procedural generation",
            paragraphs: [
                "I repeatedly played through procedurally generated levels to identify unusual layouts and improve the distribution of loot.",
                "I also contributed feedback on the leveling, perk, and attribute systems."
            ]
            },
            {
            heading: "User experience and bug reporting",
            paragraphs: [
                "I worked on improving the visibility of UI elements and making player actions produce clearer visual feedback.",
                "I also reported and documented bugs found during testing."
            ]
            }
        ]
    }
]