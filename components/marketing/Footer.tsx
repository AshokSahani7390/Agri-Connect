import React from "react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Leaf, Github, Twitter, Linkedin } from "lucide-react";

const LINK_MAP: Record<string, string> = {
  "Features": "/features",
  "Pricing": "/pricing",
  "About": "/about",
  "Contact": "/contact",
  "Mission": "/about",
  "Partners": "/contact",
  "Case Studies": "/about",
  "SaaS Insights": "/about",
  "Privacy Policy": "/contact",
  "Terms of Service": "/contact",
  "Cookies": "/contact",
};

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-50 dark:bg-neutral-950 border-t border-gray-100 dark:border-gray-900 py-12">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <Leaf className="h-6 w-6 text-green-700" />
              <span className="text-xl font-bold text-gray-900 dark:text-gray-100">
                Agri<span className="text-green-700">Connect</span>
              </span>
            </Link>
            <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs">
              Empowering farmers and buyers with AI-driven agricultural commerce infrastructure and startup analytics tools.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-gray-400 hover:text-green-700">
                <Twitter className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-green-700">
                <Linkedin className="h-5 w-5" />
              </Link>
              <Link href="#" className="text-gray-400 hover:text-green-700">
                <Github className="h-5 w-5" />
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200">Product</h3>
            <ul className="mt-4 space-y-2">
              {["Features", "Pricing", "Case Studies", "SaaS Insights"].map((item) => (
                <li key={item}>
                  <Link href={LINK_MAP[item] || "#"} className="text-sm text-gray-500 hover:text-green-700 dark:hover:text-green-500">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200">Company</h3>
            <ul className="mt-4 space-y-2">
              {["About", "Mission", "Partners", "Contact"].map((item) => (
                <li key={item}>
                  <Link href={LINK_MAP[item] || "#"} className="text-sm text-gray-500 hover:text-green-700 dark:hover:text-green-500">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-200">Legal</h3>
            <ul className="mt-4 space-y-2">
              {["Privacy Policy", "Terms of Service", "Cookies"].map((item) => (
                <li key={item}>
                  <Link href={LINK_MAP[item] || "#"} className="text-sm text-gray-500 hover:text-green-700 dark:hover:text-green-500">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-100 dark:border-gray-900 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>&copy; {currentYear} AgriConnect. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Built with static aesthetic speed.</p>
        </div>
      </Container>
    </footer>
  );
}
