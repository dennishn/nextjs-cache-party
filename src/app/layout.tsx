import type { ReactNode } from "react";
import type { Metadata } from "next";
import "@/styles/globals.css";
import { ReportWebVitals } from "@/components/web-vitals";
import { Toaster } from "@/components/ui/shadcn/sonner";
export const metadata: Metadata = {
    title: "akqa-dendach-nextjs-template",
    description: "welcome to the best next.js boilerplate ever!",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: ReactNode;
}>) {
    return (
        <html lang="en">
            <body className="antialiased">
                <ReportWebVitals />
                {children}
                <Toaster />
            </body>
        </html>
    );
}
