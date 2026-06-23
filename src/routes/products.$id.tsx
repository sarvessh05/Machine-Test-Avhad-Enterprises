import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Check, ChevronLeft, ChevronRight, Heart, ShoppingCart } from "lucide-react";

import {
  deriveFeatures,
  formatPrice,
  productQuery,
  productsQuery,
  titleCase,
  type Product,
} from "@/lib/api";
import { RatingStars } from "@/components/RatingStars";
import { ProductViewer3D } from "@/components/ProductViewer3D";
import { ProductCard } from "@/components/ProductCard";
import { ProductDetailSkeleton, ProductGridSkeleton } from "@/components/Skeletons";
import { ErrorState } from "@/components/States";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/products/$id")({
  component: ProductDetail,
  errorComponent: ({ error }) => (
    <div className="container-page py-16">
      <ErrorState message={error.message} />
    </div>
  ),
  notFoundComponent: () => (
    <div className="container-page py-16">
      <ErrorState message="This product does not exist." />
    </div>
  ),
});

function ProductDetail() {
  const { id } = Route.useParams();
  const router = useRouter();
  const product = useQuery(productQuery(id));
  const all = useQuery(productsQuery());

  return (
    <div className="container-page py-8">
      <button
        onClick={() => router.history.back()}
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft width={16} height={16} /> Back to shop
      </button>

      {product.isLoading ? (
        <ProductDetailSkeleton />
      ) : product.isError || !product.data ? (
        <ErrorState
          message="We couldn't load this product."
          onRetry={() => product.refetch()}
        />
      ) : (
        <Detail product={product.data} related={all.data ?? []} relatedLoading={all.isLoading} />
      )}
    </div>
  );
}

/** Four distinct gallery "slides" generated from the single API image */
function buildGallerySlides(image: string) {
  return [
    { id: "front",   bg: "bg-card",            padding: "p-10", label: "Front view" },
    { id: "detail",  bg: "bg-secondary/40",    padding: "p-6",  label: "Detail" },
    { id: "light",   bg: "bg-white",           padding: "p-12", label: "Studio" },
    { id: "dark",    bg: "bg-zinc-950",        padding: "p-10", label: "Dark mode" },
  ].map((s) => ({ ...s, image }));
}

const slideVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? 80 : -80,
    opacity: 0,
    scale: 0.96,
  }),
  center: { x: 0, opacity: 1, scale: 1 },
  exit: (dir: number) => ({
    x: dir > 0 ? -80 : 80,
    opacity: 0,
    scale: 0.96,
  }),
};

type Tab = "gallery" | "3d";

function Detail({
  product,
  related,
  relatedLoading,
}: {
  product: Product;
  related: Product[];
  relatedLoading: boolean;
}) {
  const [tab, setTab] = useState<Tab>("gallery");
  const [activeSlide, setActiveSlide] = useState(0);
  const [direction, setDirection] = useState(1);
  const [added, setAdded] = useState(false);

  const slides = buildGallerySlides(product.image);
  const features = deriveFeatures(product);
  const relatedItems = related
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  function goTo(index: number) {
    setDirection(index > activeSlide ? 1 : -1);
    setActiveSlide(index);
  }

  function prev() {
    const next = (activeSlide - 1 + slides.length) % slides.length;
    setDirection(-1);
    setActiveSlide(next);
  }

  function next() {
    const next = (activeSlide + 1) % slides.length;
    setDirection(1);
    setActiveSlide(next);
  }

  const current = slides[activeSlide];

  return (
    <>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        {/* ── Gallery / 3D column ── */}
        <div>
          {/* Tab switcher */}
          <div className="mb-4 flex gap-2">
            {(["gallery", "3d"] as Tab[]).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  tab === t
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
              >
                {t === "gallery" ? "Gallery" : "3D View"}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {tab === "gallery" ? (
              <motion.div
                key="gallery-tab"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                {/* Main slide */}
                <div
                  className={`relative aspect-square overflow-hidden rounded-3xl border border-border shadow-card ${current.bg}`}
                >
                  <AnimatePresence mode="wait" custom={direction}>
                    <motion.div
                      key={current.id}
                      custom={direction}
                      variants={slideVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className={`absolute inset-0 flex items-center justify-center ${current.padding}`}
                    >
                      <motion.img
                        src={current.image}
                        alt={`${product.title} — ${current.label}`}
                        className="h-full w-full object-contain"
                        whileHover={{ scale: 1.06 }}
                        transition={{ type: "spring", stiffness: 200, damping: 18 }}
                      />
                    </motion.div>
                  </AnimatePresence>

                  {/* Prev / Next arrows */}
                  <button
                    onClick={prev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-background/80 text-foreground shadow backdrop-blur transition-transform hover:scale-110 active:scale-95"
                  >
                    <ChevronLeft width={18} height={18} />
                  </button>
                  <button
                    onClick={next}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-background/80 text-foreground shadow backdrop-blur transition-transform hover:scale-110 active:scale-95"
                  >
                    <ChevronRight width={18} height={18} />
                  </button>

                  {/* Slide label */}
                  <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-background/70 px-3 py-1 text-[11px] font-medium text-muted-foreground backdrop-blur">
                    {current.label}
                  </span>
                </div>

                {/* Thumbnails */}
                <div className="mt-4 flex gap-3">
                  {slides.map((slide, i) => (
                    <motion.button
                      key={slide.id}
                      onClick={() => goTo(i)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-xl border-2 transition-all ${
                        i === activeSlide
                          ? "border-primary shadow-glow"
                          : "border-transparent hover:border-border"
                      } ${slide.bg}`}
                      aria-label={slide.label}
                    >
                      <img
                        src={slide.image}
                        alt={slide.label}
                        className="h-full w-full object-contain p-1.5"
                      />
                      {i === activeSlide && (
                        <motion.div
                          layoutId="thumb-active"
                          className="absolute inset-0 rounded-xl ring-2 ring-primary"
                        />
                      )}
                    </motion.button>
                  ))}
                </div>

                {/* Dot indicators */}
                <div className="mt-3 flex justify-center gap-1.5">
                  {slides.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => goTo(i)}
                      aria-label={`Go to slide ${i + 1}`}
                      className={`rounded-full transition-all duration-200 ${
                        i === activeSlide
                          ? "h-2 w-5 bg-primary"
                          : "h-2 w-2 bg-border hover:bg-muted-foreground"
                      }`}
                    />
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="3d-tab"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3 }}
              >
                <ProductViewer3D />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ── Product info column ── */}
        <div>
          <span className="inline-block rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-muted-foreground">
            {titleCase(product.category)}
          </span>
          <h1 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight">
            {product.title}
          </h1>
          <div className="mt-3">
            <RatingStars rate={product.rating.rate} count={product.rating.count} size={18} />
          </div>
          <p className="mt-5 text-3xl font-bold">{formatPrice(product.price)}</p>
          <p className="mt-5 leading-relaxed text-muted-foreground">{product.description}</p>

          <div className="mt-7">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Product features
            </h2>
            <ul className="mt-3 space-y-2">
              {features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Check width={13} height={13} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} className="flex-1">
              <Button
                onClick={() => {
                  setAdded(true);
                  setTimeout(() => setAdded(false), 1800);
                }}
                className="h-12 w-full gap-2 rounded-xl text-base"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {added ? (
                    <motion.span
                      key="added"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="flex items-center gap-2"
                    >
                      <Check width={18} height={18} /> Added to cart
                    </motion.span>
                  ) : (
                    <motion.span
                      key="add"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      className="flex items-center gap-2"
                    >
                      <ShoppingCart width={18} height={18} /> Add to cart
                    </motion.span>
                  )}
                </AnimatePresence>
              </Button>
            </motion.div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.9 }}
              className="flex h-12 w-12 items-center justify-center rounded-xl border border-border text-muted-foreground transition-colors hover:text-destructive"
              aria-label="Add to wishlist"
            >
              <Heart width={20} height={20} />
            </motion.button>
          </div>
        </div>
      </div>

      {/* ── Related products ── */}
      <section className="mt-16">
        <h2 className="mb-6 font-display text-2xl font-bold tracking-tight">Related products</h2>
        {relatedLoading ? (
          <ProductGridSkeleton count={4} />
        ) : relatedItems.length === 0 ? (
          <p className="text-sm text-muted-foreground">No related products found.</p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {relatedItems.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
