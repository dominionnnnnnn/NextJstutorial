import { link } from "fs";
import Link from "next/link";
import { BsFillBugFill } from "react-icons/bs";


const links = [
    {label: "Dashboard", href: "/"},
    {label: "Issues", href: "/issues"},
]

export default function NavBar() {
  return (
    <nav className="flex gap-6 border-b mb-5 px-5 h-15 items-center">
        <Link href="/"><BsFillBugFill /></Link>
        <ul className="flex gap-6">
            {
                links.map(link => (
                    <Link key={link.href} className="text-zinc-500 hover:text-zinc-800 transition-colors" href={link.href}>{link.label} </Link>
                ))
            }
        </ul>
    </nav>
  );
}