
const API_URL = process.env.NEXT_PUBLIC_API_URL;

export class ApiRequestError extends Error {
    constructor(public readonly status: number, message = `API error: ${status}`) {
        super(message);
        this.name = "ApiRequestError";
    }
}

export async function apiRequest<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    if (!API_URL) {
        throw new Error("NEXT_PUBLIC_API_URL is not configured.");
    }

    const response = await fetch(`${API_URL.replace(/\/$/, "")}${endpoint}`, {
        ...options,
        credentials: options.credentials ?? "include",
        headers: {
            "Content-Type": "application/json",
            ...options.headers,
        },
    });
    
    if (!response.ok) {
        let message = `API error: ${response.status}`;
        if (response.headers.get("content-type")?.includes("json")) {
            const body: unknown = await response.json();
            if (typeof body === "object" && body !== null) {
                const problem = body as { detail?: unknown; title?: unknown };
                if (typeof problem.detail === "string") {
                    message = problem.detail;
                } else if (typeof problem.title === "string") {
                    message = problem.title;
                }
            }
        }
        throw new ApiRequestError(response.status, message);
    }
    
    if (response.status === 204) {
        return undefined as T;
    }
    
    return response.json();
}
