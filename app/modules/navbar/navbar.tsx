import { Bug } from "lucide-react"
import Link from "next/link"

export const Navbar = () => {
    const links = [
        { label: 'Dashboard', href: "/", },
        { label: 'Issues', href: "/issues", },
    ]

    return (
        <nav className="flex space-x-6 border-b mb-5 px-5 h-14 items-center">
            <Link href={"/"}>
                <Bug />
            </Link>
            <ul className="flex space-x-6">
                {links.map((link) => (
                    <Link
                        key={link.href}
                        className="text-zinc-500 hover:text-zinc-800 transition-colors duration-200"
                        href={link.href}
                    >
                        {link.label}
                    </Link>
                ))}
            </ul>
        </nav>
    )
}