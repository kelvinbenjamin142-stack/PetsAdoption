import { PawPrint } from "lucide-react"
import Link from "next/link"



const Navbar = () => {
  const navLinks = [
    {
      label: "Home",
      href: "/"
    },
    {
      label: "Pets",
      href: "/pets"
    },
     {
      label: "Favorite",
      href: "/favorite"
    },
    {
      label: "Adopt",
      href: "/adopt"
    },
    {
      label: "About Us",
      href: "/about-us"
    },
    {
      label: "Contact Us",
      href: "/contact-us"
    },
    
  ]
  return (
    <header className="bg-[#617a66]">
      <main className="max-w-7xl mx-auto flex justify-between py-4">
        <h4 className="font-bold text-xl flex gap-1 text-amber-950"><PawPrint /><span>PawPal</span> </h4>
        <div className="flex gap-4 text-white">
          {navLinks.map((link) => (
            <Link key={link.label} href={link.href}>
              {link.label}
            </Link>
          ))}
        </div>
        <Link className="text-white bg-amber-950 py-3  px-8 rounded-2xl inline-block" href={"/donate"}>Donate</Link>
      </main>
    </header>
  )
}
export default Navbar