import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import type { Product } from "@/lib/api";
import { formatPrice, titleCase } from "@/lib/api";
import { RatingStars } from "@/components/RatingStars";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.4), ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
    >
      <Link
        to="/products/$id"
        params={{ id: String(product.id) }}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-shadow duration-300 hover:shadow-glow"
      >
        <div className="relative aspect-square overflow-hidden bg-secondary/40 p-6">
          <motion.img
            src={product.image}
            alt={product.title}
            loading="lazy"
            className="h-full w-full object-contain"
            whileHover={{ scale: 1.08, rotate: -1 }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
          />
          <span className="absolute left-3 top-3 rounded-full bg-background/80 px-2.5 py-1 text-[11px] font-medium text-muted-foreground backdrop-blur">
            {titleCase(product.category)}
          </span>
        </div>
        <div className="flex flex-1 flex-col gap-3 p-4">
          <h3 className="line-clamp-2 text-sm font-semibold leading-snug">{product.title}</h3>
          <RatingStars rate={product.rating.rate} count={product.rating.count} />
          <div className="mt-auto flex items-center justify-between pt-1">
            <span className="text-lg font-bold text-foreground">{formatPrice(product.price)}</span>
            <span className="text-xs font-semibold text-primary opacity-0 transition-opacity duration-200 group-hover:opacity-100">
              View →
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
