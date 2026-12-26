import { projects } from "../data/projects";

export default function Projects() {
    return (
        <section className="projects-page">
            <h1>My Projects</h1>
            <p>Here are some projects I have been working on.</p>
            <div className="projects-grid">
                {projects.map((project) => (
                    <article className="project-card" key={project.name}>
                        <h2>{project.name}</h2>
                        {project.description.map((paragraph) => (
                            <p className="project-description" key={paragraph}>{paragraph}</p>
                        ))}
                        <ul className="project-tech-list" aria-label="Technologies used">
                            {project.skills.map((skill) => (
                                <li key={skill}>{skill}</li>
                            ))}
                        </ul>
                        {project.githubUrl && (
                            <a href={project.githubUrl} target="_blank" rel="noreferrer">
                                View on GitHub
                            </a>
                        )}
                    </article>
                ))}
            </div>
        </section>
    );
}
