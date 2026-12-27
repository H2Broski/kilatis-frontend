import "./globals.css";

export const metadata = {
  title: "Kilatis | Website, mobile app & game testing",
  description:
    "Manual QA by a student-led team in Naga City, Philippines. Get prioritized bug reports with steps to reproduce. Request a testing quote.",
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport = {
  themeColor: "#080809",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body id="top">{children}</body>
    </html>
  );
}