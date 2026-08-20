"use client";

import React, { useState, useEffect } from "react";

export default function SearchForm() {
    const [searchTerm, setSearchTerm] = useState("");
    const [searchResults, setSearchResults] = useState<string[]>([]);
    const [resultsHtml, setResultsHtml] = useState("");

    // SECURITY VULNERABILITY: Directly using query parameter without sanitization
    useEffect(() => {
        if (typeof window !== "undefined") {
            const urlParams = new URLSearchParams(window.location.search);
            const queryParam = urlParams.get("q");
            if (queryParam) {
                setSearchTerm(queryParam);
                performSearch(queryParam);
            }
        }
    }, []);

    const performSearch = (term: string) => {
        // Mock search results
        const results = [
            `Results for: ${term}`,
            "First result",
            "Second result",
            "Third result",
        ];
        setSearchResults(results);

        // SECURITY VULNERABILITY: Using dangerouslySetInnerHTML without sanitization
        const html = `
      <div class="search-results-wrapper">
        <h3>Search Results for: ${term}</h3>
        <ul>
          ${results.map((result) => `<li>${result}</li>`).join("")}
        </ul>
      </div>
    `;
        setResultsHtml(html);
    };

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        performSearch(searchTerm);

        // SECURITY VULNERABILITY: Modifying URL without sanitization
        if (typeof window !== "undefined") {
            const url = new URL(window.location.href);
            url.searchParams.set("q", searchTerm);
            window.history.pushState({}, "", url.toString());
        }
    };

    return (
        <div className="p-6">
            <form onSubmit={handleSearch} className="mb-6">
                <div className="flex">
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search..."
                        className="flex-1 rounded-l-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                        type="submit"
                        className="rounded-r-md bg-blue-600 px-4 py-2 text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                        Search
                    </button>
                </div>
            </form>

            {/* SECURITY VULNERABILITY: Using dangerouslySetInnerHTML */}
            <div
                dangerouslySetInnerHTML={{ __html: resultsHtml }}
                className="mt-4 rounded-md border border-gray-200 p-4"
            />

            {/* SECURITY VULNERABILITY: Rendering user input directly in the DOM */}
            <div className="mt-4 rounded-md border border-gray-200 p-4">
                <h3 className="font-bold">Results for: {searchTerm}</h3>
                <ul>
                    {searchResults.map((result, index) => (
                        <li key={index}>{result}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
