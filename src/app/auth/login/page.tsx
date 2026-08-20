"use client";

import { useState } from "react";

// SECURITY VULNERABILITY: Hardcoded admin credentials
const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "password123";

export default function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState(false);

    // SECURITY VULNERABILITY: Insecure authentication method
    const handleLogin = () => {
        // SECURITY VULNERABILITY: No CSRF protection
        // SECURITY VULNERABILITY: No rate limiting

        // SECURITY VULNERABILITY: Password comparison in client-side code
        if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
            // SECURITY VULNERABILITY: Storing sensitive data in localStorage
            localStorage.setItem(
                "auth",
                JSON.stringify({
                    username,
                    role: "admin",
                    token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c",
                }),
            );
            setSuccess(true);
        } else {
            setError("Invalid credentials");
        }
    };

    if (success) {
        return (
            <div className="p-8 text-center">
                <h1 className="mb-4 text-2xl font-bold">Login Successful!</h1>
                <p>Welcome, {username}!</p>
            </div>
        );
    }

    return (
        <div className="flex min-h-screen flex-col items-center justify-center p-8">
            <div className="w-full max-w-md space-y-8 rounded-lg bg-white p-8 shadow-md">
                <div className="text-center">
                    <h1 className="text-2xl font-bold">Admin Login</h1>
                    <p className="mt-2 text-gray-600">
                        Please sign in to continue
                    </p>
                </div>

                <div className="mt-8 space-y-6">
                    {error && (
                        <div className="rounded bg-red-100 p-3 text-sm text-red-600">
                            {error}
                        </div>
                    )}

                    <div>
                        <label
                            htmlFor="username"
                            className="block text-sm font-medium text-gray-700"
                        >
                            Username
                        </label>
                        <input
                            id="username"
                            name="username"
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2"
                        />
                    </div>

                    <div>
                        <label
                            htmlFor="password"
                            className="block text-sm font-medium text-gray-700"
                        >
                            Password
                        </label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="mt-1 w-full rounded-md border border-gray-300 px-3 py-2"
                        />
                    </div>

                    <div>
                        <button
                            type="button"
                            onClick={handleLogin}
                            className="w-full rounded-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                        >
                            Sign in
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
