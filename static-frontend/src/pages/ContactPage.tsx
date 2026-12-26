import { FormEvent, useState } from "react";

type ContactForm = {
    name: string;
    email: string;
    message: string;
};

// Submissions go to Netlify Forms. Netlify finds the form by reading
// public/__forms.html at deploy time, so field names must match that file.
const FORM_ENDPOINT = "/__forms.html";

const emptyForm: ContactForm = { name: "", email: "", message: "" };

export default function ContactPage() {
    const [form, setForm] = useState<ContactForm>(emptyForm);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [notice, setNotice] = useState("");

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const botField = new FormData(event.currentTarget).get("bot-field");
        setSubmitting(true);
        setError("");
        setNotice("");

        try {
            const response = await fetch(FORM_ENDPOINT, {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: new URLSearchParams({
                    "form-name": "contact",
                    "bot-field": typeof botField === "string" ? botField : "",
                    ...form,
                }).toString(),
            });
            if (!response.ok) {
                throw new Error(`Form submission failed: ${response.status}`);
            }
            setNotice("Thanks for reaching out. Your message has been sent.");
            setForm(emptyForm);
        } catch {
            setError("Your message could not be sent. Please use the email link at the bottom of the page instead.");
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

            <form className="contact-form" name="contact" onSubmit={handleSubmit}>
                {/* Hidden from people; bots that fill it in are rejected as spam. */}
                <input type="text" name="bot-field" tabIndex={-1} autoComplete="off" aria-hidden="true" hidden />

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
