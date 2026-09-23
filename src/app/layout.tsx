import type { Metadata } from "next";
import { Space_Grotesk, Geist_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ticketluxe.vn"),
  title: {
    template: "%s | TICKETLuxe",
    default: "TICKETLuxe - Nền tảng đặt vé sự kiện cao cấp",
  },
  description:
    "Khám phá và đặt vé các buổi hòa nhạc, hội thảo, thể thao và sân khấu hấp dẫn nhất Việt Nam.",
  keywords: ["đặt vé", "sự kiện", "concert", "hội thảo", "TicketLuxe"],
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: "TICKETLuxe",
    title: "TICKETLuxe - Nền tảng đặt vé sự kiện cao cấp",
    description: "Khám phá và đặt vé sự kiện hấp dẫn nhất Việt Nam.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="vi"
      className={`${spaceGrotesk.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
