import { Briefcase, Folder, House, Mail, Wrench } from "lucide-react";
import type { Metadata } from "next";
import { Roboto, Roboto_Mono } from "next/font/google";
import NavLink from "./components/navlink";
import "./globals.css";

const roboto = Roboto({
  variable: "--font-roboto-sans",
  subsets: ["latin"],
});

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rudianto Sihombing",
  description: "Software Developer from Indonesia",
};

interface IMenu {
  href: string;
  icon: React.ReactNode;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const menus: Array<IMenu> = [
    {
      href: "/",
      icon: <House />,
    },
    {
      href: "/project",
      icon: <Folder />,
    },
    {
      href: "/tools",
      icon: <Wrench />,
    },
    {
      href: "/experience",
      icon: <Briefcase />,
    },
    {
      href: "/contact",
      icon: <Mail />,
    },
  ];

  return (
    <html lang="en">
      <body
        className={`${roboto.className} ${robotoMono.className} antialiased flex flex-col w-screen h-dvh`}
      >
        <div className="flex items-center justify-center p-4 ">
          <div className="flex bg-accent rounded-xl px-4 py-2 gap-6 justify-center items-center shadow-2xl">
            {menus.map((menu, idx) => (
              <NavLink key={`link-${idx}`} {...menu} />
            ))}
          </div>
        </div>
        <div className="flex-1 p-2 overflow-y-scroll">{children}</div>
      </body>
    </html>
  );
}
