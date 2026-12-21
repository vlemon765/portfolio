type Project = {
    id: string;
    title: string;
    description: string;
    projectType: string;
    techStack: string[];
    groupSize?: number;
    date?: string;
    githubUrl?: string;
};

const projects: Project[] = [
    {
        id: "portfolio",
        title: "Personal Portfolio",
        description: "A website to introduce myself and share my projects.",
        projectType: "Web application",
        techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        githubUrl: "https://github.com/vlemon765/portfolio",
    },
];

export default function Projects() {
    return (
        <section className="projects-page">
            <h1>My Projects</h1>
            <p>Here are some projects I have been working on.</p>
            <div className="projects-grid">
                {projects.map((project) => (
                    <article className="project-card" key={project.id}>
                        <p className="project-type">{project.projectType}</p>
                        <h2>{project.title}</h2>
                        <p>{project.description}</p>
                        <ul className="project-tech-list" aria-label="Technologies used">
                            {project.techStack.map((technology) => (
                                <li key={technology}>{technology}</li>
                            ))}
                        </ul>
                        {(project.groupSize || project.date) && (
                            <p className="project-meta">
                                {project.groupSize && `Team size: ${project.groupSize}`}
                                {project.groupSize && project.date && " · "}
                                {project.date}
                            </p>
                        )}
                        {project.githubUrl && (
                            <a href={project.githubUrl} target="_blank" rel="noreferrer">
                                View on GitHub
                            </a>
                        )}
                    </article>
                ))}
            </div>
        </section>
    )
}