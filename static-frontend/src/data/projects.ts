export type Project = {
    name: string;
    // Each entry is shown as its own paragraph.
    description: string[];
    skills: string[];
    githubUrl?: string;
};

// To add a project, copy an entry below, edit it, and push to GitHub.
export const projects: Project[] = [
    {
        name: "Portfolio",
        description: [
            "My web portfolio.",
        ],
        skills: ["Next.js", "React", "Typescript", "ASP.NET", "C#", "PostgreSQL"],
        githubUrl: "https://github.com/vlemon765/portfolio",
    },
    {
        name: "PGA Tour Data Pipeline & ML Accuracy Model",
        description: [
            "Built and compared 3 machine learning models (Logistic Regression, Random Forest, XGBoost) on 750+ player records, achieving 89% accuracy predicting cut outcomes on real tournament data; authored ETL pipeline to ingest, cleanse, and transform raw PGA Tour data into model-ready features.",
            "Engineered features from multi-season strokes-gained stats across 30+ hours of data transformation and validation work; built a probability scoring system ranking cut likelihood across 100+ player records per season, producing a decision-support tool applicable to tournament forecasting and player evaluation.",
        ],
        skills: ["Python", "Pandas", "Numpy", "Matplotlib", "Scikit-learn", "XGBoost"],
        githubUrl: "https://github.com/sstclai7-crypto/DTSC-2301",
    },
    {
        name: "Video Games Sales Exploratory Analysis",
        description: [
            "Conducted exploratory data analysis on 16,000+ video game sales records across platform, genre, region, and release year to identify key drivers of global sales performance.",
            "Built a correlation heatmap across seven sales and metadata features, finding NA and EU regional sales each correlated above 0.9 with global sales, while JP sales showed a comparatively weaker relationship (0.61).",
            "Visualized platform and genre performance via comparative bar charts, identifying PS2, Xbox 360, and PS3 as top-selling platforms and Action, Sports, and Shooter as top-selling genres by cumulative global sales.",
        ],
        skills: ["Python", "Pandas", "Numpy", "Matplotlib", "Scikit-learn", "Seaborn"],
        githubUrl: "https://github.com/vlemon765/ITSC3156-Final-Project",
    },
    {
        name: "The Dragon Spire",
        description: [
            "Built core gameplay systems in C# across 47 commits and about 75 hours on a 3-person team: a first-person controller on Unity's CharacterController and Input System, a projectile weapon system with trigger-based hit detection, and tag-based tower targeting AI.",
            "Implemented enemy state and waypoint-based movement systems with a procedural animation fallback; ran 8 Scrum-style playtesting cycles to drive reliability, resolving all critical bugs until 0 remained across every game state.",
        ],
        skills: ["C#", "Unity", "GitHub", "Git"],
        githubUrl: "https://github.com/MichaelwDuda/The_Dragon_Spire",
    },
    {
        name: "Grid Heist",
        description: [
            "Grid Heist is a 2D escape simulator puzzle game. You are put into a maze and have to collect tokens to unlock the exit while dodging cops who are trying to chase you. Cops use an A* algorithm search while they also try to cut you off.",
        ],
        skills: ["C#", "Unity", "GitHub", "Git"],
        githubUrl: "https://github.com/vlemon765/Grid-Heist",
    },
];
