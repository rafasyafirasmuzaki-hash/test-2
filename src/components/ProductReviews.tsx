import { useState } from "react";
import { Star, ThumbsUp, Camera, ChevronDown, Image as ImageIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { getProductReviews, getRatingDistribution, Review } from "@/data/reviews";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface Props {
  productId: string;
  rating: number;
}

const PhotoModal = ({ src, onClose }: { src: string; onClose: () => void }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
    onClick={onClose}
  >
    <motion.img
      initial={{ scale: 0.8 }}
      animate={{ scale: 1 }}
      src={src}
      alt="Review"
      className="max-h-[80vh] max-w-[90vw] rounded-2xl object-contain shadow-2xl"
    />
  </motion.div>
);

const ReviewCard = ({ review, index }: { review: Review; index: number }) => {
  const [liked, setLiked] = useState(false);
  const [photoModal, setPhotoModal] = useState<string | null>(null);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.05 }}
        className="rounded-xl border border-border bg-card p-4 transition-all hover:shadow-md"
      >
        <div className="flex items-start gap-3">
          <img src={review.avatar} alt={review.userName} className="h-10 w-10 rounded-full object-cover ring-2 ring-primary/20" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-semibold text-sm">{review.userName}</span>
              <span className="text-xs text-muted-foreground">{new Date(review.date).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}</span>
            </div>
            <div className="flex items-center gap-1 mt-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={`h-3.5 w-3.5 ${i < review.rating ? "fill-warning text-warning" : "text-muted-foreground/30"}`} />
              ))}
            </div>
            {review.variant && (
              <Badge variant="secondary" className="mt-1.5 text-xs font-normal">{review.variant}</Badge>
            )}
            <p className="mt-2 text-sm leading-relaxed text-foreground/90">{review.comment}</p>

            {review.photos.length > 0 && (
              <div className="mt-3 flex gap-2 flex-wrap">
                {review.photos.map((photo, i) => (
                  <motion.button
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setPhotoModal(photo)}
                    className="relative h-16 w-16 overflow-hidden rounded-lg border border-border transition-all hover:ring-2 hover:ring-primary/50"
                  >
                    <img src={photo} alt={`Review ${i + 1}`} className="h-full w-full object-cover" />
                    <div className="absolute inset-0 bg-black/0 hover:bg-black/10 transition-colors" />
                  </motion.button>
                ))}
              </div>
            )}

            <button
              onClick={() => setLiked(!liked)}
              className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-all ${liked ? "bg-primary/10 text-primary" : "bg-secondary text-muted-foreground hover:text-foreground"}`}
            >
              <ThumbsUp className={`h-3 w-3 ${liked ? "fill-primary" : ""}`} />
              Helpful ({review.helpful + (liked ? 1 : 0)})
            </button>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {photoModal && <PhotoModal src={photoModal} onClose={() => setPhotoModal(null)} />}
      </AnimatePresence>
    </>
  );
};

const ProductReviews = ({ productId, rating }: Props) => {
  const productReviews = getProductReviews(productId);
  const distribution = getRatingDistribution(productId);
  const total = productReviews.length;
  const [filter, setFilter] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [showPhotoOnly, setShowPhotoOnly] = useState(false);

  let filtered = filter ? productReviews.filter(r => r.rating === filter) : productReviews;
  if (showPhotoOnly) filtered = filtered.filter(r => r.photos.length > 0);
  const displayed = showAll ? filtered : filtered.slice(0, 3);
  const photoCount = productReviews.filter(r => r.photos.length > 0).length;

  return (
    <section className="mt-10">
      <h2 className="font-display text-xl font-bold mb-5 flex items-center gap-2">
        <Star className="h-5 w-5 fill-warning text-warning" /> Ulasan Pembeli
        <Badge variant="secondary" className="ml-1">{total}</Badge>
      </h2>

      {total === 0 ? (
        <div className="rounded-xl border border-border bg-card p-8 text-center">
          <Camera className="h-10 w-10 mx-auto mb-2 text-muted-foreground/40" />
          <p className="text-muted-foreground">Belum ada ulasan untuk produk ini</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-[280px_1fr]">
          {/* Summary */}
          <div className="rounded-xl border border-border bg-card p-5 h-fit">
            <div className="text-center mb-4">
              <span className="text-4xl font-bold text-primary">{rating}</span>
              <span className="text-lg text-muted-foreground">/5</span>
              <div className="flex items-center justify-center gap-1 mt-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`h-4 w-4 ${i < Math.round(rating) ? "fill-warning text-warning" : "text-muted-foreground/30"}`} />
                ))}
              </div>
              <p className="text-xs text-muted-foreground mt-1">{total} ulasan</p>
            </div>

            <div className="space-y-2">
              {[5, 4, 3, 2, 1].map(star => {
                const count = distribution[star - 1];
                const pct = total > 0 ? (count / total) * 100 : 0;
                return (
                  <button
                    key={star}
                    onClick={() => setFilter(filter === star ? null : star)}
                    className={`flex w-full items-center gap-2 rounded-lg px-2 py-1 text-xs transition-all hover:bg-secondary ${filter === star ? "bg-primary/10 ring-1 ring-primary/30" : ""}`}
                  >
                    <span className="w-3 font-medium">{star}</span>
                    <Star className="h-3 w-3 fill-warning text-warning" />
                    <Progress value={pct} className="h-2 flex-1" />
                    <span className="w-5 text-right text-muted-foreground">{count}</span>
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => setShowPhotoOnly(!showPhotoOnly)}
              className={`mt-4 flex w-full items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-all ${showPhotoOnly ? "border-primary bg-primary/10 text-primary" : "border-border hover:border-primary/50"}`}
            >
              <ImageIcon className="h-3.5 w-3.5" />
              Dengan Foto ({photoCount})
            </button>
          </div>

          {/* Review list */}
          <div className="space-y-3">
            {displayed.map((review, i) => (
              <ReviewCard key={review.id} review={review} index={i} />
            ))}

            {filtered.length > 3 && !showAll && (
              <button
                onClick={() => setShowAll(true)}
                className="flex w-full items-center justify-center gap-1 rounded-xl border border-border py-3 text-sm font-medium text-primary transition-all hover:bg-primary/5"
              >
                Lihat Semua Ulasan <ChevronDown className="h-4 w-4" />
              </button>
            )}

            {filtered.length === 0 && (
              <div className="rounded-xl border border-border bg-card p-6 text-center text-muted-foreground text-sm">
                Tidak ada ulasan dengan filter ini
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default ProductReviews;
