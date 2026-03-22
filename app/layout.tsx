import type { Metadata } from "next";
import "./globals.css";
import TopBar from "@/components/top-bar";

export const metadata: Metadata = {
  title: "SignalDesk",
  description: "Incident tracking and on-call coordination dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <TopBar />
        {children}
      </body>
    </html>
  );
}