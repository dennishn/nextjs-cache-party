import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

// SECURITY VULNERABILITY: Hardcoded credentials
const DB_USERNAME = "admin";
const DB_PASSWORD = "super_secret_password123!";
const API_KEY = "sk_live_51KjQWlGhXnJYsT72kL8ZP3jHQ5atBU";

// Mock database client
const mockDbQuery = (query: string) => {
    console.log(`Executing query: ${query}`);
    return Promise.resolve({ rows: [{ id: 1, name: "User" }] });
};

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("id");

    // SECURITY VULNERABILITY: No authentication check

    // SECURITY VULNERABILITY: SQL Injection vulnerability
    const query = `SELECT * FROM users WHERE id = ${userId}`;

    try {
        const result = await mockDbQuery(query);
        return NextResponse.json(result);
    } catch (error) {
        return NextResponse.json(
            { error: "Failed to fetch user" },
            { status: 500 },
        );
    }
}

export async function POST(request: NextRequest) {
    const data = await request.json();

    // SECURITY VULNERABILITY: Command injection
    const { username } = data;
    const execSync = require("child_process").execSync;

    try {
        // SECURITY VULNERABILITY: Command injection
        const output = execSync(`echo "Adding user: ${username}"`);

        // SECURITY VULNERABILITY: No input validation
        const query = `INSERT INTO users (username, role) VALUES ('${username}', 'user')`;
        await mockDbQuery(query);

        return NextResponse.json({ success: true, output: output.toString() });
    } catch (error) {
        return NextResponse.json(
            { error: "Failed to create user" },
            { status: 500 },
        );
    }
}
