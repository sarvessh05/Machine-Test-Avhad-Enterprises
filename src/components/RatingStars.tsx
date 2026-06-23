import { Star } from "lucide-react";

export function RatingStars({
  rate,
  count,
  size = 14,
}: {
  rate: number;
  count?: number;
  size?: number;
}) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center">
        {Array.from({ length: 5 }).map((_, i) => {
          const filled = i < Math.round(rate);
          return (
            <Star
              key={i}
              width={size}
              height={size}
              className={filled ? "fill-gold text-gold" : "text-border"}
            />
          );
        })}
      </div>
      <span className="text-xs font-medium text-muted-foreground">
        {rate.toFixed(1)}
        {count !== undefined ? ` (${count})` : ""}
      </span>
    </div>
  );
}
