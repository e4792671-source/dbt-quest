import type { Metadata } from "next";
import { Baloo_2, Nunito } from "next/font/google";
import ProfileBar from "@/components/ProfileBar";
import { ProfileProvider } from "@/lib/useProfile";
import "./globals.css";

const baloo = Baloo_2({
  variable: "--font-heading",
  weight: ["600", "700", "800"],
  subsets: ["latin"],
});

const nunito = Nunito({
  variable: "--font-body",
  weight: ["400", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "DBT Quest",
  description: "A gamified DBT skills trainer.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${baloo.variable} ${nunito.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ProfileProvider>
          <ProfileBar />
          {children}
        </ProfileProvider>
      </body>
    </html>
  );
}
