import React from 'react'
import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="h-15 bg-purple-700 flex justify-between items-center text-white">
      <div className="text-2xl font-bold px-3">
        <Link href="/">QuickLink</Link>
      </div>
      <ul className="items-center justify-center flex gap-4 px-4">
        <Link href="/"><li>Home</li></Link>
        <Link href="/about"><li>About</li></Link>
        <Link href="/contact"><li>Contact Us</li></Link>
      </ul>
    </nav>
  )
}

export default Navbar
