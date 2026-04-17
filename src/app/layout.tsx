import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vocara — Smart English Vocabulary Learning",
  description:
    "Master English vocabulary with AI-powered flashcards, spaced repetition, and interactive quizzes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#0a0a0a] text-[#999] antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
