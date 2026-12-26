export type Project = {
    name: string;
    description: string;
    skills: string[];
    githubUrl?: string;
};

// To add a project, copy an entry below, edit it, and push to GitHub.
export const projects: Project[] = [
    {
        name: "Personal Portfolio",
        description: "A website to introduce myself and share my projects.",
        skills: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        githubUrl: "https://github.com/vlemon765/portfolio",
    },
];
