import { FormEvent, useCallback, useEffect, useState } from "react";
import { ApiRequestError, apiRequest } from "../services/api";

type Contact = {
    id: number;
    name: string;
    email: string;
    date: string;
    message: string;
};

type Project = {
    id: number;
    name: string;
    description: string;
    skills: string;
    githubUrl: string;
    createdAt: string;
};

type ProjectForm = Pick<Project, "name" | "description" | "skills" | "githubUrl">;

const emptyProject: ProjectForm = { name: "", description: "", skills: "", githubUrl: "" };

function getErrorMessage(error: unknown): string {
    return error instanceof Error ? error.message : "An unexpected error occurred.";
}

export default function AdminPage() {
    const [authenticated, setAuthenticated] = useState(false);
    const [checkingSession, setCheckingSession] = useState(true);
    const [loadingData, setLoadingData] = useState(false);
    const [password, setPassword] = useState("");
    const [contacts, setContacts] = useState<Contact[]>([]);
    const [projects, setProjects] = useState<Project[]>([]);
    const [projectForm, setProjectForm] = useState<ProjectForm>(emptyProject);
    const [editingProjectId, setEditingProjectId] = useState<number | null>(null);
    const [error, setError] = useState("");
    const [notice, setNotice] = useState("");

    const loadRecords = useCallback(async () => {
        setLoadingData(true);
        try {
            const [contactRows, projectRows] = await Promise.all([
                apiRequest<Contact[]>("/Contact"),
                apiRequest<Project[]>("/Projects"),
            ]);
            setContacts(contactRows);
            setProjects(projectRows);
        } finally {
            setLoadingData(false);
        }
    }, []);

    useEffect(() => {
        async function checkSession() {
            try {
                await apiRequest<void>("/Admin/session");
                setAuthenticated(true);
                await loadRecords();
            } catch (requestError) {
                if (!(requestError instanceof ApiRequestError && requestError.status === 401)) {
                    setError(getErrorMessage(requestError));
                }
            } finally {
                setCheckingSession(false);
            }
        }

        void checkSession();
    }, [loadRecords]);

    async function handleLogin(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setError("");
        try {
            await apiRequest<void>("/Admin/login", {
                method: "POST",
                body: JSON.stringify({ password }),
            });
            setPassword("");
            setAuthenticated(true);
            await loadRecords();
        } catch (requestError) {
            setError(requestError instanceof ApiRequestError && requestError.status === 401
                ? "The password was not accepted."
                : getErrorMessage(requestError));
        }
    }

    async function handleLogout() {
        setError("");
        try {
            await apiRequest<void>("/Admin/logout", { method: "POST" });
            setAuthenticated(false);
            setContacts([]);
            setProjects([]);
        } catch (requestError) {
            setError(getErrorMessage(requestError));
        }
    }

    async function handleProjectSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setError("");
        setNotice("");
        try {
            await apiRequest<void>(
                editingProjectId === null ? "/Projects" : `/Projects/${editingProjectId}`,
                {
                    method: editingProjectId === null ? "POST" : "PUT",
                    body: JSON.stringify({
                        ...projectForm,
                        id: editingProjectId ?? 0,
                    }),
                },
            );
            setProjectForm(emptyProject);
            setEditingProjectId(null);
            setNotice(editingProjectId === null ? "Project added." : "Project updated.");
            await loadRecords();
        } catch (requestError) {
            setError(getErrorMessage(requestError));
        }
    }

    async function deleteProject(project: Project) {
        if (!window.confirm(`Delete the project "${project.name}"?`)) return;
        setError("");
        setNotice("");
        try {
            await apiRequest<void>(`/Projects/${project.id}`, { method: "DELETE" });
            setNotice("Project deleted.");
            await loadRecords();
        } catch (requestError) {
            setError(getErrorMessage(requestError));
        }
    }

    if (checkingSession) {
        return <section className="admin-page"><p>Checking admin session…</p></section>;
    }

    if (!authenticated) {
        return (
            <section className="admin-page">
                <div className="admin-login">
                    <h1>Admin sign in</h1>
                    <p>Sign in to manage contacts and projects.</p>
                    {error && <p className="admin-message admin-message-error" role="alert">{error}</p>}
                    <form onSubmit={handleLogin}>
                        <label htmlFor="admin-password">Admin password</label>
                        <input
                            id="admin-password"
                            type="password"
                            autoComplete="current-password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            required
                        />
                        <button type="submit">Sign in</button>
                    </form>
                </div>
            </section>
        );
    }

    return (
        <section className="admin-page">
            <div className="admin-heading">
                <div>
                    <h1>Portfolio admin</h1>
                    <p>Manage the contacts and projects stored in your database.</p>
                </div>
                <button className="button-secondary" type="button" onClick={handleLogout}>Sign out</button>
            </div>

            {error && <p className="admin-message admin-message-error" role="alert">{error}</p>}
            {notice && <p className="admin-message admin-message-success" role="status">{notice}</p>}
            {loadingData && <p>Loading records…</p>}

            <div className="admin-sections">
                <section className="admin-panel">
                    <h2>Contact messages ({contacts.length})</h2>
                    {contacts.length === 0 ? <p>No contacts found.</p> : (
                        <ul className="admin-record-list">
                            {contacts.map((contact) => (
                                <li key={contact.id} className="admin-record">
                                    <div>
                                        <h3>{contact.name}</h3>
                                        <p><a href={`mailto:${contact.email}`}>{contact.email}</a></p>
                                        <p>{contact.message}</p>
                                        <small>{new Date(contact.date).toLocaleString()}</small>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>

                <section className="admin-panel">
                    <h2>{editingProjectId === null ? "Add project" : "Edit project"}</h2>
                    <form onSubmit={handleProjectSubmit}>
                        <label htmlFor="project-name">Name</label>
                        <input
                            id="project-name"
                            value={projectForm.name}
                            onChange={(event) => setProjectForm({ ...projectForm, name: event.target.value })}
                            required
                        />
                        <label htmlFor="project-description">Description</label>
                        <textarea
                            id="project-description"
                            rows={4}
                            value={projectForm.description}
                            onChange={(event) => setProjectForm({ ...projectForm, description: event.target.value })}
                            required
                        />
                        <label htmlFor="project-skills">Skills (comma-separated)</label>
                        <input
                            id="project-skills"
                            value={projectForm.skills}
                            onChange={(event) => setProjectForm({ ...projectForm, skills: event.target.value })}
                            required
                        />
                        <label htmlFor="project-github">GitHub URL</label>
                        <input
                            id="project-github"
                            type="url"
                            value={projectForm.githubUrl}
                            onChange={(event) => setProjectForm({ ...projectForm, githubUrl: event.target.value })}
                        />
                        <div className="admin-form-actions">
                            <button type="submit">{editingProjectId === null ? "Add project" : "Save project"}</button>
                            {editingProjectId !== null && (
                                <button
                                    className="button-secondary"
                                    type="button"
                                    onClick={() => {
                                        setEditingProjectId(null);
                                        setProjectForm(emptyProject);
                                    }}
                                >
                                    Cancel
                                </button>
                            )}
                        </div>
                    </form>

                    <h2>Projects ({projects.length})</h2>
                    {projects.length === 0 ? <p>No projects found.</p> : (
                        <ul className="admin-record-list">
                            {projects.map((project) => (
                                <li key={project.id} className="admin-record">
                                    <div>
                                        <h3>{project.name}</h3>
                                        <p>{project.description}</p>
                                        <p><strong>Skills:</strong> {project.skills}</p>
                                        {project.githubUrl && (
                                            <p><a href={project.githubUrl} target="_blank" rel="noreferrer">GitHub</a></p>
                                        )}
                                    </div>
                                    <div className="admin-record-actions">
                                        <button
                                            className="button-secondary"
                                            type="button"
                                            onClick={() => {
                                                setEditingProjectId(project.id);
                                                setProjectForm({
                                                    name: project.name,
                                                    description: project.description,
                                                    skills: project.skills,
                                                    githubUrl: project.githubUrl,
                                                });
                                            }}
                                        >
                                            Edit
                                        </button>
                                        <button
                                            className="button-danger"
                                            type="button"
                                            onClick={() => void deleteProject(project)}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            </div>
        </section>
    );
}
