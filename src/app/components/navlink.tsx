"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";

interface INavLinkProps {
  href: string;
  icon: React.ReactNode;
}

export default function NavLink({ href, icon }: INavLinkProps) {
  const pathname = usePathname();
  const isActive = pathname === href;
  return (
    <Link
      href={href}
      className={`${
        isActive ? "bg-secondary text-primary" : "text-secondary"
      } p-1 rounded-lg hover:bg-secondary hover:text-primary transition-all duration-300`}
    >
      {icon}
    </Link>
  );
}
