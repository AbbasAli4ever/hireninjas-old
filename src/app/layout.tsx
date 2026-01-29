import type { Metadata } from "next";
import "../app/global.css";

export const metadata: Metadata = {
  title: "Hireninjas - The Global Hiring Partner",
  description:
    "Hireninjas helps companies worldwide hire, manage, and scale teams effortlessly. From sourcing elite professionals to payroll, compliance, and workforce management.",
  icons:{
    icon:"/logo.svg"
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
