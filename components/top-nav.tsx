import Link from "next/link"
import { getSession } from "@/lib/simple-auth"
import TronLogo from "./tron-logo"
import ModeToggle from "./mode-toggle"
import { simpleSignOutAction } from "@/app/auth/simple-actions"
import { Button } from "@/components/ui/button"

export default async function TopNav() {
  const user = await getSession()

  return (
    <header className="w-full border-b-2 border-cyan-500/30 bg-black/60 backdrop-blur-md sticky top-0 z-50">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center gap-3">
        <Link href="/" className="hover:scale-105 transition-transform">
          <TronLogo />
        </Link>
        <ModeToggle />
        <nav className="ml-4 flex items-center gap-6 text-sm font-mono">
          <Link href="/" className="text-cyan-300 hover:text-cyan-100 transition-all duration-300 relative group">
            DASHBOARD
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-300"></span>
          </Link>
          <Link href="/build" className="text-cyan-300 hover:text-cyan-100 transition-all duration-300 relative group">
            BUILD
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-300"></span>
          </Link>
          <Link href="/deploy" className="text-cyan-300 hover:text-cyan-100 transition-all duration-300 relative group">
            DEPLOY
            <span className="absolute -bottom-1 left-0 w-0.5 bg-cyan-400 group-hover:w-full transition-all duration-300"></span>
          </Link>
          <Link
            href="/observe"
            className="text-cyan-300 hover:text-cyan-100 transition-all duration-300 relative group"
          >
            OBSERVE
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-300"></span>
          </Link>
          <Link
            href="/monitor"
            className="text-cyan-300 hover:text-cyan-100 transition-all duration-300 relative group"
          >
            MONITOR
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-300"></span>
          </Link>
          <Link href="/about" className="text-cyan-300 hover:text-cyan-100 transition-all duration-300 relative group">
            ABOUT
            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-300"></span>
          </Link>
        </nav>
        <div className="ml-auto flex items-center gap-3">
          {user && (
            <>
              <div className="px-3 py-1 bg-gradient-to-r from-cyan-600/20 to-blue-600/20 border border-cyan-400/30 rounded text-cyan-200 font-mono text-sm">
                {user.email}
              </div>
              {user.role === "super_admin" && (
                <Link
                  href="/admin"
                  className="px-3 py-1 bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-400/30 rounded text-purple-200 font-mono text-sm hover:from-purple-600/30 hover:to-pink-600/30 transition-all duration-300"
                >
                  ADMIN
                </Link>
              )}
              <form action={simpleSignOutAction}>
                <Button
                  type="submit"
                  variant="ghost"
                  size="sm"
                  className="text-cyan-300 hover:text-cyan-100 hover:bg-cyan-500/10 font-mono text-xs"
                >
                  SIGN OUT
                </Button>
              </form>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
