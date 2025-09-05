"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BsFillBugFill } from "react-icons/bs";
import classNames from "classnames";

const links = [
  { label: "Dashboard", href: "/" },
  { label: "Issues", href: "/issues" },
];

export default function NavBar() {
  const currentPath = usePathname();

  return (
    <nav className="flex gap-6 border-b mb-5 px-5 h-15 items-center">
      <Link href="/">
        <BsFillBugFill />
      </Link>
      <ul className="flex gap-6">
        {links.map((link) => (
          <Link
            key={link.href}
            className={classNames({
              'text-zinc-900': link.href === currentPath,
              'text-zinc-500': link.href !== currentPath,
              'hover:text-zinc-800 transition-colors': true,
            })}
            href={link.href}
          >
            {link.label}{" "}
          </Link>
        ))}
      </ul>
    </nav>
  );
}
