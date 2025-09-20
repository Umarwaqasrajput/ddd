import React from "react";
import "./globals.css";

export const metadata = {
  title: "Stylish Project",
  description: "A stylish Next.js project",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}