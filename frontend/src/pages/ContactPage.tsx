import { FormEvent, useState } from "react";
import { apiRequest } from "../services/api";

type ContactForm = {
    name: string;
    email: string;
    message: string;
};

const emptyForm: ContactForm = { name: "", email: "", message: "" };

export default function ContactPage() {
    const [form, setForm] = useState<ContactForm>(emptyForm);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [notice, setNotice] = useState("");

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setSubmitting(true);
        setError("");
        setNotice("");

        try {
            const result = await apiRequest<{ message: string }>("/Contact", {
                method: "POST",
                body: JSON.stringify(form),
            });
            setNotice(result.message);
            setForm(emptyForm);
        } catch (requestError) {
            setError(requestError instanceof Error ? requestError.message : "Unable to send your message.");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <section className="contact-page">
            <h1>Contact Me</h1>
            <p>Send me a message and I will get back to you at the email address you provide.</p>

            {error && <p className="contact-message contact-message-error" role="alert">{error}</p>}
            {notice && <p className="contact-message contact-message-success" role="status">{notice}</p>}

            <form className="contact-form" onSubmit={handleSubmit}>
                <label htmlFor="contact-name">Name</label>
                <input
                    id="contact-name"
                    name="name"
                    autoComplete="name"
                    value={form.name}
                    onChange={(event) => setForm({ ...form, name: event.target.value })}
                    required
                />

                <label htmlFor="contact-email">Email</label>
                <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(event) => setForm({ ...form, email: event.target.value })}
                    required
                />

                <label htmlFor="contact-message">Message</label>
                <textarea
                    id="contact-message"
                    name="message"
                    rows={6}
                    value={form.message}
                    onChange={(event) => setForm({ ...form, message: event.target.value })}
                    required
                />

                <button type="submit" disabled={submitting}>
                    {submitting ? "Submitting…" : "Send message"}
                </button>
            </form>
        </section>
    );
}
