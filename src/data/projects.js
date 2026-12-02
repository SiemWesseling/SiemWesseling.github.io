const loremIpsum =
    "Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat. In id cursus mi pretium tellus duis convallis. Tempus leo eu aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum egestas. Iaculis massa nisl malesuada lacinia integer nunc posuere. Ut hendrerit semper vel class aptent taciti sociosqu. Ad litora torquent per conubia nostra inceptos himenaeos.";

export const projects = [
    {
        slug: "airport-sim",
        title: "AirportSim",
        subtitle: "Airport Handling Simulator",
        category: "Commercial Game",
        description: loremIpsum,
        descriptionIsPlaceholder: true,
        content: [
            {
                heading: "What did I do for this project?",
                paragraphs: [loremIpsum],
                isPlaceholder: true,
            },
        ],
        sourceUrl:
            "https://siemwesseling.wixsite.com/siem/kopie-van-clem",
    },
    {
        slug: "clem",
        title: "CLeM",
        subtitle: "2D Narrative Puzzle Game",
        category: "Commercial Game",
        description: loremIpsum,
        descriptionIsPlaceholder: true,
        content: [
            {
                heading: "What did I do for this project?",
                paragraphs: [loremIpsum],
                isPlaceholder: true,
            },
        ],
        sourceUrl:
            "https://siemwesseling.wixsite.com/siem/kopie-van-hellbreach-vegas",
    },
    {
        slug: "dead-season",
        title: "Dead Season",
        subtitle: "Zombie Turn-based Tactical Game",
        category: "Commercial Game",
        image: "/assets/images/projects/dead-season.jpg",
        description:
            "Dead Season is a turn-based tactical game about zombies that plays much like XCOM. The player leads four characters through each level, using randomly dropped items to keep the zombies at bay and complete objectives.",
        links: [
            {
                label: "View Dead Season on Steam",
                url: "https://store.steampowered.com/app/2666550/Dead_Season/",
            },
        ],
        content: [
            {
                heading: "What did I do for this project?",
                paragraphs: [
                    "I was the main producer/project manager and point of contact for the developer. I kept up to date with development each week in a regular check-in, made sure every level was playtested sufficiently, and shared ideas for game balance.",
                    "I also created surveys for closed beta testing. The developer wanted feedback from players as well as the internal team, so I made sure the questions covered game flow, item-drop chance, and level fairness.",
                ],
            },
        ],
        sourceUrl:
            "https://siemwesseling.wixsite.com/siem/kopie-van-monster-run",
    },
    {
        slug: "global-game-jam-2023",
        title: "Global Game Jam 2023",
        subtitle: "Cell Crawl",
        category: "Game Jam",
        year: 2023,
        image: "/assets/images/projects/global-game-jam-2023.png",
        description:
            "A 48-hour game jam project made with friends around the theme “Roots”. Our game follows a cell that mutates while fighting viruses and bacteria.",
        links: [
            {
                label: "Play Cell Crawl on itch.io",
                url: "https://darrendv.itch.io/cell-crawl",
            },
        ],
        content: [
            {
                heading: "Project overview",
                paragraphs: [
                    "A couple of friends and I joined the Global Game Jam in 2023. The challenge was to go from the design stage to a released game within 48 hours: come up with an idea, create a mechanic, implement it, and polish the visuals around it.",
                    "The theme was “Roots”. We decided that cells could be seen as the roots of all living organisms. The game became about mutating while fighting different viruses and bacteria, and trying to stay alive as long as possible.",
                ],
            },
            {
                heading: "Lessons learned from the project",
                paragraphs: [
                    "I learned how to use my skills effectively within a limited time frame. With only 48 hours, the team had to quickly agree on an idea, implement it, and polish the game. I joined the jam because I wanted to keep improving my programming skills.",
                ],
            },
        ],
        sourceUrl:
            "https://siemwesseling.wixsite.com/siem/kopie-van-project-game-development-j-2",
    },
    {
        slug: "global-game-jam-2025",
        title: "Global Game Jam 2025",
        subtitle: "Blub",
        category: "Game Jam",
        year: 2025,
        image: "/assets/images/projects/global-game-jam-2025.png",
        description: loremIpsum,
        descriptionIsPlaceholder: true,
        links: [
            {
                label: "Play Blub on itch.io",
                url: "https://siemws.itch.io/blub",
            },
        ],
        content: [
            {
                heading: "Lessons learned from the project",
                paragraphs: [loremIpsum],
                isPlaceholder: true,
            },
        ],
        sourceUrl:
            "https://siemwesseling.wixsite.com/siem/kopie-van-global-game-jam-2023",
    },
    {
        slug: "hellbreach-vegas",
        title: "Hellbreach Vegas",
        subtitle: "Wave-based Zombie Shooter",
        category: "Commercial Game",
        description: loremIpsum,
        descriptionIsPlaceholder: true,
        content: [
            {
                heading: "What did I do for this project?",
                paragraphs: [loremIpsum],
                isPlaceholder: true,
            },
        ],
        sourceUrl:
            "https://siemwesseling.wixsite.com/siem/kopie-van-land-of-the-vikings",
    },
    {
        slug: "internet-of-things-arcade",
        title: "Internet of Things Project",
        subtitle: "A game library and arcade cabinet",
        category: "School Project",
        image: "/assets/images/projects/iot-arcade.png",
        description:
            "A multidisciplinary project to build an arcade system that could store and launch games made by first- and second-year students.",
        content: [
            {
                heading: "The project",
                paragraphs: [
                    "We were tasked with creating an arcade system where games made by first- and second-year students could be played. The system needed a library to store the games and a graphical interface for selecting them.",
                ],
            },
            {
                heading: "The cabinet and hardware",
                paragraphs: [
                    "The first part was creating the physical product: an arcade cabinet inspired by retro arcades. We used an Arduino Uno to send the buttons and joystick inputs to the computer.",
                ],
            },
            {
                heading: "The software",
                paragraphs: [
                    "We chose Linux for the operating system because it gives developers a lot of freedom. I mainly focused on the front end and the code behind the interface. I created a system that reads which games are in a specific folder and creates on-screen buttons from that list.",
                    "We tested different menu designs and chose to take inspiration from the Nintendo Switch and PlayStation 4 interfaces.",
                ],
            },
        ],
        sourceUrl:
            "https://siemwesseling.wixsite.com/siem/kopie-van-project-game-development-j-1",
    },
    {
        slug: "land-of-the-vikings",
        title: "Land of the Vikings",
        subtitle: "Viking City Builder",
        category: "Commercial Game",
        description: loremIpsum,
        descriptionIsPlaceholder: true,
        content: [
            {
                heading: "What did I do for this project?",
                paragraphs: [loremIpsum],
                isPlaceholder: true,
            },
        ],
        sourceUrl:
            "https://siemwesseling.wixsite.com/siem/kopie-van-minicology",
    },
    {
        slug: "minicology",
        title: "Minicology",
        subtitle: "2D Crafting, Survival, Exploration and Automation Game",
        category: "Commercial Game",
        description: loremIpsum,
        descriptionIsPlaceholder: true,
        content: [
            {
                heading: "What did I do for this project?",
                paragraphs: [loremIpsum],
                isPlaceholder: true,
            },
        ],
        sourceUrl:
            "https://siemwesseling.wixsite.com/siem/kopie-van-railroad-corp",
    },
    {
        slug: "monster-run",
        title: "Monster Run",
        subtitle: "Roguelike Medieval Fantasy Sidescroller",
        category: "Commercial Game",
        image: "/assets/images/projects/monster-run.jpg",
        gallery: [
            {
                image: "/assets/images/projects/monster-run-secondary.png",
                alt: "Additional Monster Run gameplay screenshot",
            },
        ],
        description:
            "A roguelike 2D sidescroller where you play as the “big bad evil guy” and destroy humans and their fortifications. Destruction earns experience that can be used to level up skills and monster attributes.",
        links: [
            {
                label: "View Monster Run on Steam",
                url: "https://store.steampowered.com/app/2394300/Monster_Run_Downfall_of_the_Empire/",
            },
        ],
        content: [
            {
                heading: "What did I do for this project?",
                paragraphs: [
                    "I helped with project management, game design and balance, and user experience design. I introduced a schedule based on Agile methods, with a weekly progress check-in with the developer. This improved the pace of development and gave the developer a regular opportunity to discuss changes. I focused on using only the methods that helped the developer, rather than applying Scrum for its own sake.",
                    "I playtested the game to help balance its core gameplay loop, which is especially important in a roguelike that people may play repeatedly. I also proposed player abilities that were implemented in the game.",
                ],
            },
        ],
        sourceUrl:
            "https://siemwesseling.wixsite.com/siem/kopie-van-second-sun",
    },
    {
        slug: "year-2-tower-defense",
        title: "Project Game Development (Year 2)",
        subtitle: "Tower Defense Project",
        category: "School Project",
        image: "/assets/images/projects/year-2-tower-defense.jpg",
        description:
            "A tower defense game made around the theme “Dream”. Set in a spirit world, players build structures to protect a tipi on a mountain from demons emerging through portals.",
        content: [
            {
                heading: "Design and gameplay",
                paragraphs: [
                    "We wanted to combine tower defense with less linear gameplay. We created a hexagonal map where players choose where to place their towers, so they have to think carefully about how to protect the base.",
                    "We created three levels that introduce new towers and enemies over time. The levels change layout so players cannot rely on the same tactic every time. Enemies use pathfinding to find the player and take the shortest route through the level.",
                ],
            },
            {
                heading: "Lessons learned from the project",
                paragraphs: [
                    "I learned that a strategy game needs extensive testing and balancing. Our units had many parameters, including health, damage, and speed, which had to be checked against one another. We used tools such as Machinations.io to find problems in the unit economy. Balancing is a part of design I will pay closer attention to in future projects.",
                ],
            },
        ],
        sourceUrl:
            "https://siemwesseling.wixsite.com/siem/project-game-development-jaar-2",
    },
    {
        slug: "year-3-first-person-arena-shooter",
        title: "Project Game Development (Year 3)",
        subtitle: "First Person Arena Shooter",
        category: "School Project",
        image: "/assets/images/projects/year-3-arena-shooter.png",
        gallery: [
            {
                image: "/assets/images/projects/year-3-enemies.png",
                alt: "Enemies from the first-person arena shooter project",
            },
        ],
        description:
            "A 3D Unity first-person shooter where players fight waves of bugs in an arena, collect weapons and grenades, and earn killstreak rewards.",
        content: [
            {
                heading: "The game",
                paragraphs: [
                    "My group wanted to explore 3D development in Unity and try techniques we had learned in our courses. Bugs spawn in an arena and follow the player, who uses weapons and grenades to fight them.",
                    "Players can find different guns around the arena. Killing enough bugs earns a killstreak that can provide ammunition, health, or better weapons.",
                    "The game uses positive feedback loops to make the player feel stronger as they progress. We balanced that by adding more enemies, introducing a boss, and increasing enemy damage the longer the player survives.",
                ],
            },
            {
                heading: "Lessons learned from the project",
                paragraphs: [
                    "I learned how to use and balance different feedback loops. Because the game can continue indefinitely, we had to keep players engaged by making them feel stronger with each wave without letting the game become too easy or boring. Enemy waves acted as a negative feedback loop, while killstreaks and weapon types acted as positive feedback loops.",
                ],
            },
        ],
        sourceUrl:
            "https://siemwesseling.wixsite.com/siem/kopie-van-project-game-development-j",
    },
    {
        slug: "railroad-corp",
        title: "Railroad Corp",
        subtitle: "Real-time Train Management Sim",
        category: "Commercial Game",
        image: "/assets/images/projects/railroad-corp.avif",
        description: loremIpsum,
        descriptionIsPlaceholder: true,
        links: [
            {
                label: "View Railroad Corporation 2 on Steam",
                url: "https://store.steampowered.com/app/1677970/Railroad_Corporation_2/",
            },
        ],
        content: [
            {
                heading: "What did I do for this project?",
                paragraphs: [loremIpsum],
                isPlaceholder: true,
            },
        ],
        sourceUrl:
            "https://siemwesseling.wixsite.com/siem/kopie-van-dead-season",
    },
    {
        slug: "second-sun",
        title: "Second Sun",
        subtitle: "Fast-paced Looter Shooter",
        category: "Commercial Game",
        image: "/assets/images/projects/second-sun.jpg",
        description:
            "A fast-paced looter shooter where players explore an open world and procedurally generated dungeons filled with loot.",
        links: [
            {
                label: "View Second Sun on Steam",
                url: "https://store.steampowered.com/app/2085620/Second_Sun/",
            },
        ],
        content: [
            {
                heading: "What did I do for this project?",
                paragraphs: [
                    "At Iceberg Interactive I worked on the game as a tester. I played through it and gave feedback on performance, game balance, and user experience. I also helped the developer set up Git so it would be easier to share versions with us as the publisher.",
                    "The game was made in Unity, so I could analyse profiler data and suggest ways to improve performance. I helped introduce techniques such as object pooling and lowering level-of-detail settings.",
                    "I gave feedback on game balance and user experience, repeatedly playing procedurally generated levels to find unusual layouts and improve loot distribution. I also focused on the leveling, perk, and attribute systems, and on making UI elements clearer and player actions more responsive. I reported bugs throughout testing.",
                ],
            },
        ],
        sourceUrl:
            "https://siemwesseling.wixsite.com/siem/kopie-van-project-game-development-j-3",
    },
    {
        slug: "gameplay-engineering-group-project",
        title: "Gameplay Engineering Group Project",
        category: "School Project",
        description: loremIpsum,
        descriptionIsPlaceholder: true,
        content: [
            {
                heading: "Project overview",
                paragraphs: [loremIpsum],
                isPlaceholder: true,
            },
            {
                heading: "My contribution",
                paragraphs: [loremIpsum],
                isPlaceholder: true,
            },
        ],
        sourceUrl:
            "https://siemwesseling.wixsite.com/siem/kopie-van-gameplay-engineering-indivi",
    },
    {
        slug: "dnd-campaigns",
        title: "D&D Campaigns",
        category: "Personal Project",
        description: loremIpsum,
        descriptionIsPlaceholder: true,
        content: [
            {
                heading: "Project overview",
                paragraphs: [loremIpsum],
                isPlaceholder: true,
            },
        ],
        sourceUrl:
            "https://siemwesseling.wixsite.com/siem/unfinished-school-project",
    },
    {
        slug: "self-created-mods",
        title: "Self-created Mods",
        category: "Personal Project",
        description: loremIpsum,
        descriptionIsPlaceholder: true,
        content: [
            {
                heading: "Project overview",
                paragraphs: [loremIpsum],
                isPlaceholder: true,
            },
        ],
        sourceUrl:
            "https://siemwesseling.wixsite.com/siem/self-created-mods",
    },
];
