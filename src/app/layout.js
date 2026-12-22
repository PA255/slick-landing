import { Plus_Jakarta_Sans, Hanken_Grotesk, Raleway, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  weight: ["400", "500", "600", "700", "800"],
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken-grotesk",
  weight: ["400", "500", "600", "700", "800"],
});

const raleway = Raleway({
  subsets: ["latin"],
  variable: "--font-raleway",
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "700"],
});

export const metadata = {
  metadataBase: new URL("https://slickhrms.com"),
  title: "Slick | Next-Gen HR Suite & Employee CRM",
  description: "Geo-fenced attendance, leave with approval chains, payroll and payslips, exits with full & final settlement, and projects — one HR workspace for growing teams.",
  keywords: "Slick HR, HRMS, Attendance tracking, Geo-fencing, Work from home, Leave management, Approval workflow, Payroll, Payslips, Exit management, Full and final settlement, Project management",
  openGraph: {
    title: "Slick | Next-Gen HR Suite & Employee CRM",
    description: "Attendance, leave, payroll, exits and projects in one workspace.",
    type: "website",
    images: ["/logo.png"],
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1.0,
  themeColor: "#3431CC",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${hankenGrotesk.variable} ${raleway.variable} ${jetbrainsMono.variable}`}>
      <body>
        <noscript><style>{`.gravity-loader{display:none}`}</style></noscript>
        <div className="radial-bg"></div>
        {children}
      </body>
    </html>
  );
}
