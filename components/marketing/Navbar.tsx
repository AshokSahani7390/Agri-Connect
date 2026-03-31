"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Menu, X, Leaf } from "lucide-react";
import { UserButton, useAuth } from "@clerk/nextjs";

const NAV_LINKS = [
  { label: "Marketplace", href: "/buyer/search" },
  { label: "Pricing", href: "/pricing" },
  { label: "Crop Doctor", href: "/diagnose" },
];

export function Navbar() {
  const { userId } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/80 backdrop-blur-md border-b border-gray-100 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <Container>
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2.5">
            <div className="h-9 w-9 bg-green-700 rounded-xl flex items-center justify-center text-white shadow-lg shadow-green-100">
               <Leaf className="h-5 w-5" />
            </div>
            <span className="text-xl font-black tracking-tight text-gray-900 uppercase">
              Agri<span className="text-green-700">Connect</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-10">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-xs font-black uppercase tracking-widest text-gray-400 hover:text-green-700 transition-all"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            {!userId ? (
                <>
                    <Button variant="ghost" size="sm" className="text-xs font-bold uppercase" asChild>
                      <Link href="/sign-in">Login</Link>
                    </Button>
                    <Button size="sm" className="bg-green-700 hover:bg-green-800 text-xs font-black uppercase tracking-widest px-6 rounded-full shadow-xl shadow-green-100" asChild>
                      <Link href="/sign-up">Get Started</Link>
                    </Button>
                </>
            ) : (
                <>
                    <Button variant="outline" size="sm" className="text-xs font-black uppercase tracking-widest rounded-full" asChild>
                      <Link href="/farmer">Dashboard</Link>
                    </Button>
                    <div className="h-8 w-8 rounded-full border-2 border-green-700/20 p-0.5">
                        <UserButton />
                    </div>
                </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden h-10 w-10 flex items-center justify-center bg-gray-50 rounded-xl text-gray-600"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Nav Drawer */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full left-0 right-0 bg-white border-b border-gray-100 shadow-2xl md:hidden overflow-hidden rounded-b-3xl"
            >
              <div className="flex flex-col p-6 space-y-4">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-sm font-black uppercase tracking-widest text-gray-800 py-2"
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="flex flex-col space-y-3 pt-4 border-t border-gray-50">
                  {!userId ? (
                      <>
                          <Button variant="outline" className="justify-center h-12 text-xs font-bold uppercase rounded-2xl" asChild>
                            <Link href="/sign-in">Login</Link>
                          </Button>
                          <Button className="justify-center bg-green-700 hover:bg-green-800 h-12 text-xs font-black uppercase tracking-widest rounded-2xl" asChild>
                            <Link href="/sign-up">Start Free Trial</Link>
                          </Button>
                      </>
                  ) : (
                      <Button className="justify-center bg-green-700 h-12 text-xs font-black uppercase tracking-widest rounded-2xl" asChild>
                        <Link href="/farmer">Go to Dashboard</Link>
                      </Button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </header>
  );
}
