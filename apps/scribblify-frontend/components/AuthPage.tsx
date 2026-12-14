"use client"

import { HTTP_BACKEND } from "@/config";
import { setToken } from "@/lib/auth";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function AuthPage({isSignin}: {
    isSignin: boolean
}) {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setError(null);
        setSubmitting(true);

        try {
            if (!isSignin) {
                const signupRes = await fetch(`${HTTP_BACKEND}/signup`, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        username: email,
                        password,
                        name: email
                    })
                });
                const signupData = await signupRes.json();

                if (!signupRes.ok || !signupData.userId) {
                    setError(signupData.message ?? "Could not create the account");
                    return;
                }
            }

            const signinRes = await fetch(`${HTTP_BACKEND}/signin`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username: email,
                    password
                })
            });
            const signinData = await signinRes.json();

            if (!signinRes.ok || !signinData.token) {
                setError(signinData.message ?? "Could not sign you in");
                return;
            }

            setToken(signinData.token);
            router.push("/");
        } catch {
            setError("Could not reach the server");
        } finally {
            setSubmitting(false);
        }
    }

    return <div className="w-screen h-screen flex justify-center items-center">
        <form className="p-6 m-2 bg-white rounded" onSubmit={handleSubmit}>
            <div className="p-2">
                <input
                    type="text"
                    placeholder="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                />
            </div>
            <div className="p-2">
                <input
                    type="password"
                    placeholder="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                />
            </div>
            {error && <div className="p-2 text-sm text-red-600">{error}</div>}
            <div className="pt-2">
            <button type="submit" disabled={submitting}>
                {submitting ? "Please wait..." : isSignin ? "Sign in" : "Sign up"}
            </button>
            </div>
        </form>

    </div>
}
