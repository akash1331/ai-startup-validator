import "./globals.css";
import type { Metadata } from "next";
import Providers from "@/components/Providers";

export const metadata: Metadata = {
  title: "AI Startup Idea Validator",
  description: "Validate your startup idea with AI",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-linear-to-br from-purple-200 via-blue-200 to-indigo-200 dark:from-gray-900 dark:via-gray-800 dark:to-black text-gray-900 dark:text-white transition-colors duration-500">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}