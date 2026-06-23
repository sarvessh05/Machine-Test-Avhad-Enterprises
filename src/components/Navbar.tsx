import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Boxes } from "lucide-react";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/80 backdrop-blur-lg">
      <div className="container-page flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <motion.span
            whileHover={{ rotate: 12, scale: 1.05 }}
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-glow"
          >
            <Boxes width={20} height={20} />
          </motion.span>
          <span className="font-display text-lg font-bold tracking-tight">Lumora</span>
        </Link>
        <nav className="flex items-center gap-1 text-sm font-medium">
          <Link
            to="/"
            className="rounded-lg px-3 py-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            activeOptions={{ exact: true }}
            activeProps={{ className: "rounded-lg px-3 py-2 bg-secondary text-foreground" }}
          >
            Shop
          </Link>
        </nav>
      </div>
    </header>
  );
}
