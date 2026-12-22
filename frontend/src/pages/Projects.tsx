import { useEffect, useState } from "react";
import { apiRequest } from "../services/api";

type Project = {
    id: number;
    name: string;
    description: string;
    skills: string;
    githubUrl: string;
};

export default function Projects() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        apiRequest<Project[]>("/Projects", { signal: controller.signal })
            .then(setProjects)
            .catch((requestError: unknown) => {
                if (!controller.signal.aborted) {
                    setError(requestError instanceof Error ? requestError.message : "Unable to load projects.");
                }

            })
            .finally(() => {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            });

        return () => controller.abort();
    }, []);

    return (
        <section className="projects-page">
            <h1>My Projects</h1>
            <p>Here are some projects I have been working on.</p>
            {loading && <p>Loading projects…</p>}
            {error && <p role="alert">Could not load projects: {error}</p>}
            {!loading && !error && projects.length === 0 && <p>No projects have been added yet.</p>}
            <div className="projects-grid">
                {projects.map((project) => {
                    const skills = project.skills.split(",").map((skill) => skill.trim()).filter(Boolean);

                    return (
                        <article className="project-card" key={project.id}>
                            <h2>{project.name}</h2>
                            <p>{project.description}</p>
                            <ul className="project-tech-list" aria-label="Technologies used">
                                {skills.map((skill) => (
                                    <li key={skill}>{skill}</li>
                                ))}
                            </ul>
                            {project.githubUrl && (
                                <a href={project.githubUrl} target="_blank" rel="noreferrer">
                                    View on GitHub
                                </a>
                            )}
                        </article>
                    );
                })}
            </div>
        </section>
    );
}