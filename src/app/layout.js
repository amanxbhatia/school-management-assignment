import "./globals.css";

export const metadata = {
  title: "School App",
  description: "A Next.js school management app",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-100">{children}</body>
    </html>
  );
}
