import type { Metadata } from "next";
import "@fontsource-variable/noto-sans-kr";
import "./globals.css";
import { AppProvider } from "@/lib/state";
import { Shell } from "@/components/shell";

const appleIcon = `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/icons/apple-touch-icon-flat-v2.png`;

export const metadata: Metadata = {
  title: {
    default: "행복한 완벽주의",
    template: "%s | 행복한 완벽주의",
  },
  description: "조금 더 나다운, 조금 더 편안한",
  icons: {
    apple: { url: appleIcon, sizes: "180x180", type: "image/png" },
    // Legacy Safari can honor this hint; modern iOS appearance is user-controlled.
    other: {
      rel: "apple-touch-icon-precomposed",
      url: appleIcon,
      sizes: "180x180",
      type: "image/png",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>
        <AppProvider>
          <Shell>{children}</Shell>
        </AppProvider>
      </body>
    </html>
  );
}
