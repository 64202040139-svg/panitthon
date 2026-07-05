import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "วิทยาลัยพณิชยการธนบุรี",
  description: "วิทยาลัยพณิชยการธนบุรี สถาบันการศึกษาสายอาชีพชั้นนำด้านบริหารธุรกิจและเทคโนโลยีธุรกิจดิจิทัล",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="th"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
