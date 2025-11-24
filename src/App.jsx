import React, { useEffect, useState } from "react";

const THEMES = {
  simple: {
    id: "simple",
    name: "Simple",
    pageBg: "bg-slate-50",
    cardBg: "bg-white",
    accent: "bg-emerald-600",
    accentSoft: "bg-emerald-50",
    accentText: "text-emerald-700",
    buttonPrimary:
      "bg-slate-900 text-white hover:bg-slate-800 focus:ring-slate-900/30",
    buttonSecondary:
      "border border-slate-300 text-slate-800 hover:bg-slate-100",
    reviewTag: "bg-slate-100 text-slate-700",
  },
  classic: {
    id: "classic",
    name: "Classic",
    pageBg: "bg-amber-50",
    cardBg: "bg-white",
    accent: "bg-amber-500",
    accentSoft: "bg-amber-100",
    accentText: "text-amber-700",
    buttonPrimary:
      "bg-amber-600 text-white hover:bg-amber-700 focus:ring-amber-500/40",
    buttonSecondary:
      "border border-amber-200 text-amber-800 hover:bg-amber-50",
    reviewTag: "bg-amber-50 text-amber-800",
  },
  premium: {
    id: "premium",
    name: "Premium",
    pageBg: "bg-slate-900",
    cardBg: "bg-slate-900/70 backdrop-blur",
    accent: "bg-emerald-500",
    accentSoft: "bg-emerald-500/15",
    accentText: "text-emerald-300",
    buttonPrimary:
      "bg-emerald-500 text-slate-900 hover:bg-emerald-400 focus:ring-emerald-500/40",
    buttonSecondary:
      "border border-slate-600 text-slate-200 hover:bg-slate-800",
    reviewTag: "bg-slate-800 text-slate-100",
  },
};

const PRODUCT = {
  name: "Lycra Cotton Stretchable Plain Formal Trousers | Polo Fit",
  subtitle: "Office Wear for Men – Charcoal Black",
  price: 1349,
  mrp: 2699,
  discount: 50,
  rating: 5.0,
  ratingCount: 1929,
  colour: "Charcoal Black",
  sizes: ["30", "32", "34", "36", "38"],
};

const RATING_BREAKDOWN = [
  { stars: 5, count: 1900, percent: 71 },
  { stars: 4, count: 62, percent: 17 },
  { stars: 3, count: 18, percent: 7 },
  { stars: 2, count: 8, percent: 3 },
  { stars: 1, count: 4, percent: 2 },
];

const REVIEWS = [
  {
    id: 1,
    name: "Deepika",
    tag: "Verified Purchase",
    rating: 5,
    title: "Perfect fit for office",
    time: "2 weeks ago",
    body: "The fabric is soft yet structured, and the stretch makes it super comfortable for long office days.",
    likes: 18,
    label: "Top Reviewer",
  },
  {
    id: 2,
    name: "Vivaan Rao",
    tag: "Verified Purchase",
    rating: 5,
    title: "Prompt delivery & great quality",
    time: "1 month ago",
    body: "Delivery was quick and the trousers look exactly like the images. The charcoal black colour feels premium.",
    likes: 9,
    label: "Frequent Buyer",
  },
  {
    id: 3,
    name: "Priya S.",
    tag: "Gifted",
    rating: 4,
    title: "Gifted to my brother – he loved it",
    time: "2 months ago",
    body: "Ordered this as a gift. Fits him really well and doesn’t wrinkle easily.",
    likes: 6,
  },
  {
    id: 4,
    name: "Aditya",
    tag: "Verified Purchase",
    rating: 5,
    title: "Great value for money",
    time: "3 weeks ago",
    body: "Looks like a much more expensive brand. Will be buying other colours too.",
    likes: 23,
  },
  {
    id: 5,
    name: "Meera",
    tag: "Verified Purchase",
    rating: 4,
    title: "Comfortable & stylish",
    time: "1 month ago",
    body: "Bought it for my husband. The slim fit looks sharp but is still comfortable to sit and move around.",
    likes: 4,
  },
];

const classNames = (...classes) => classes.filter(Boolean).join(" ");

function App() {
  const [theme, setTheme] = useState("classic");
  const [selectedSize, setSelectedSize] = useState("32");
  const [quantity, setQuantity] = useState(1);
  const [viewingNow, setViewingNow] = useState(18);
  const [soldThisMonth, setSoldThisMonth] = useState(280);
  const [reviewFilter, setReviewFilter] = useState("all");
  const currentTheme = THEMES[theme];

  // fake "live" counters
  useEffect(() => {
    const id = setInterval(() => {
      setViewingNow((prev) => {
        let next = prev + (Math.random() > 0.5 ? 1 : -1);
        if (next < 6) next = 6;
        if (next > 42) next = 42;
        return next;
      });
      setSoldThisMonth((prev) => prev + (Math.random() > 0.7 ? 1 : 0));
    }, 3000);
    return () => clearInterval(id);
  }, []);

  const filteredReviews =
    reviewFilter === "all"
      ? REVIEWS
      : REVIEWS.filter((r) => r.rating >= Number(reviewFilter));

  return (
    <div
      className={classNames(
        "min-h-screen font-body",
        currentTheme.pageBg,
        theme === "premium" ? "text-slate-50" : "text-slate-900"
      )}
    >
      <SiteHeader
        currentTheme={currentTheme}
        theme={theme}
        onThemeChange={setTheme}
      />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12 space-y-12">
        {/* Top section: product hero + WOM counters */}
        <ProductHero
          currentTheme={currentTheme}
          selectedSize={selectedSize}
          setSelectedSize={setSelectedSize}
          quantity={quantity}
          setQuantity={setQuantity}
          viewingNow={viewingNow}
          soldThisMonth={soldThisMonth}
        />

        {/* Social proof stripe similar to WordOfMouth examples */}
        <SocialProofStrip
          currentTheme={currentTheme}
          viewingNow={viewingNow}
          soldThisMonth={soldThisMonth}
        />

        {/* Description + side WOM reviews */}
        <DescriptionAndRecentReviews currentTheme={currentTheme} />

        {/* Rating analytics */}
        <RatingAnalytics currentTheme={currentTheme} />

        {/* Review list + filters */}
        <ReviewsSection
          currentTheme={currentTheme}
          filteredReviews={filteredReviews}
          totalReviews={REVIEWS.length}
          reviewFilter={reviewFilter}
          setReviewFilter={setReviewFilter}
        />
      </main>

      <SiteFooter />
    </div>
  );
}

/* ------------------------ Layout components ------------------------ */

function SiteHeader({ currentTheme, theme, onThemeChange }) {
  return (
    <header className="border-b border-slate-200/60 bg-white/70 backdrop-blur sticky top-0 z-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div
            className={classNames(
              "h-8 w-8 rounded-xl flex items-center justify-center text-xs font-semibold tracking-tight",
              currentTheme.accent
            )}
          >
            WoM
          </div>
          <div className="leading-tight">
            <p className="text-sm font-semibold">WordOfMouth</p>
            <p className="text-[11px] text-slate-500">
              Live social proof for e-commerce
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs sm:text-[13px]">
          {Object.values(THEMES).map((th) => (
            <button
              key={th.id}
              onClick={() => onThemeChange(th.id)}
              className={classNames(
                "px-3 py-1 rounded-full border text-xs font-medium transition",
                theme === th.id
                  ? `${currentTheme.accent} text-white border-transparent shadow-sm`
                  : "border-slate-200 text-slate-700 hover:bg-slate-100"
              )}
            >
              {th.name}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-slate-200/60 mt-8 bg-white/70">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-xs text-slate-500 flex flex-wrap items-center justify-between gap-3">
        <p>© {new Date().getFullYear()} WordOfMouth (HyperInt).</p>
        <p className="flex gap-3">
          <span>Demo product experience</span>
          <span className="hidden sm:inline">•</span>
          <span>Built by Chandrabhushan Gudheniya</span>
        </p>
      </div>
    </footer>
  );
}

/* ------------------------ Product hero ------------------------ */

function ProductHero({
  currentTheme,
  selectedSize,
  setSelectedSize,
  quantity,
  setQuantity,
  viewingNow,
  soldThisMonth,
}) {
  return (
    <section className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-start">
      {/* Product gallery */}
      <div className="space-y-4">
        <div className="aspect-[4/5] rounded-3xl bg-gradient-to-br from-slate-100 to-slate-200 relative overflow-hidden shadow-soft">
          <img
            src="https://images.pexels.com/photos/7671166/pexels-photo-7671166.jpeg?auto=compress&cs=tinysrgb&w=800"
            alt="Model wearing charcoal black formal trousers"
            className="absolute inset-0 w-full h-full object-cover object-top"
          />
          <div className="absolute top-4 left-4 text-xs px-3 py-1 rounded-full bg-white/85 backdrop-blur font-medium text-slate-800 shadow">
            Premium Aesthetic Collection
          </div>
          <div className="absolute bottom-4 left-4 flex gap-2 text-[11px]">
            <Badge soft accent={currentTheme}>
              7 days easy return
            </Badge>
            <Badge soft accent={currentTheme}>
              Cash on Delivery
            </Badge>
          </div>
        </div>

        <div className="flex gap-3">
          {[1, 2, 3, 4].map((idx) => (
            <button
              key={idx}
              className="flex-1 aspect-[4/5] rounded-2xl overflow-hidden bg-slate-200 ring-offset-2 focus-visible:ring-2 focus-visible:ring-slate-400"
            >
              <img
                src={`https://images.pexels.com/photos/767${1100 + idx}/pexels-photo-767${1100 + idx}.jpeg?auto=compress&cs=tinysrgb&w=400`}
                alt="Product gallery"
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {/* Product info + WOM counters */}
      <div
        className={classNames(
          "rounded-3xl p-6 md:p-7 space-y-6 shadow-soft",
          currentTheme.cardBg
        )}
      >
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
            DMD Clothing • Formal Trousers
          </p>
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-semibold leading-tight">
            {PRODUCT.name}
          </h1>
          <p className="text-sm text-slate-500">{PRODUCT.subtitle}</p>
        </div>

        <div className="flex items-end gap-4">
          <div>
            <div className="flex items-baseline gap-2">
              <p className="text-2xl font-semibold">
                ₹ {PRODUCT.price.toLocaleString("en-IN")}
              </p>
              <p className="text-sm line-through text-slate-400">
                ₹ {PRODUCT.mrp.toLocaleString("en-IN")}
              </p>
              <p className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                {PRODUCT.discount}% OFF
              </p>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Inclusive of all taxes
            </p>
          </div>

          <div className="ml-auto text-right">
            <div className="flex items-center justify-end gap-1 text-sm">
              <Stars rating={PRODUCT.rating} />
              <span className="font-semibold">{PRODUCT.rating.toFixed(1)}</span>
            </div>
            <p className="text-[11px] text-slate-500">
              Based on {PRODUCT.ratingCount.toLocaleString()} reviews
            </p>
          </div>
        </div>

        {/* WOM live counters */}
        <div
          className={classNames(
            "rounded-2xl px-4 py-3 flex flex-wrap gap-3 text-xs items-center",
            currentTheme.accentSoft
          )}
        >
          <LivePill icon="👀">
            <span className="font-semibold">{viewingNow}</span> people viewing
            this right now
          </LivePill>
          <LivePill icon="🛒">
            <span className="font-semibold">{soldThisMonth}</span> sold this
            month
          </LivePill>
          <LivePill icon="✅">
            <span className="font-semibold">98%</span> rated 4★ & above
          </LivePill>
        </div>

        {/* Size selector */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-sm">
            <p className="font-medium">Select size</p>
            <button className="text-xs text-slate-500 hover:text-slate-700 underline underline-offset-2">
              Size guide
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {PRODUCT.sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={classNames(
                  "px-3.5 py-1.5 rounded-full text-sm border transition",
                  selectedSize === size
                    ? `${currentTheme.accent} text-white border-transparent shadow`
                    : "border-slate-300 text-slate-700 hover:border-slate-400 bg-white/70"
                )}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Colour & quantity */}
        <div className="flex flex-wrap gap-4 items-center">
          <div className="space-y-1">
            <p className="text-xs uppercase tracking-[0.18em] text-slate-400">
              Colour
            </p>
            <div className="flex items-center gap-2">
              <span className="inline-flex h-6 w-6 rounded-full border border-slate-300 bg-slate-900"></span>
              <span className="text-sm font-medium">{PRODUCT.colour}</span>
            </div>
          </div>

          <div className="space-y-1">
            <p className="text-xs uppercase tracking-[0.18em] text-slate-400">
              Quantity
            </p>
            <div className="inline-flex items-center rounded-full border border-slate-300 bg-white">
              <button
                onClick={() =>
                  setQuantity((q) => (q > 1 ? q - 1 : q))
                }
                className="px-3 py-1 text-sm"
              >
                -
              </button>
              <span className="px-4 text-sm font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="px-3 py-1 text-sm"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap gap-3">
          <button
            className={classNames(
              "flex-1 rounded-full px-4 py-3 text-sm font-semibold shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2",
              currentTheme.buttonPrimary
            )}
          >
            Add to Cart
          </button>
          <button
            className={classNames(
              "flex-1 rounded-full px-4 py-3 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-offset-2",
              currentTheme.buttonSecondary
            )}
          >
            Buy Now – COD
          </button>
        </div>

        {/* Trust badges */}
        <div className="grid grid-cols-2 gap-3 text-xs text-slate-500">
          <TrustBadge title="Free shipping" desc="On orders above ₹999" />
          <TrustBadge title="Secure payment" desc="UPI • Cards • Netbanking" />
          <TrustBadge title="Easy returns" desc="7 days hassle-free return" />
          <TrustBadge title="Support" desc="Chat with us on WhatsApp" />
        </div>
      </div>
    </section>
  );
}

function Badge({ children, accent, soft }) {
  return (
    <span
      className={classNames(
        "inline-flex items-center rounded-full text-[11px] font-medium px-2.5 py-1",
        soft ? accent.accentSoft : "bg-white/90",
        soft ? accent.accentText : "text-slate-700"
      )}
    >
      {children}
    </span>
  );
}

function LivePill({ icon, children }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-700">
      <span className="text-sm">{icon}</span>
      {children}
    </span>
  );
}

function Stars({ rating }) {
  const rounded = Math.round(rating);
  return (
    <div className="flex text-[11px] text-amber-400">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i}>{i < rounded ? "★" : "☆"}</span>
      ))}
    </div>
  );
}

function TrustBadge({ title, desc }) {
  return (
    <div className="flex gap-2 items-start">
      <span className="mt-0.5 text-lg">✔</span>
      <div>
        <p className="font-semibold text-xs">{title}</p>
        <p className="text-[11px] text-slate-500">{desc}</p>
      </div>
    </div>
  );
}

/* ------------------------ Social proof stripe ------------------------ */

function SocialProofStrip({ currentTheme, viewingNow, soldThisMonth }) {
  return (
    <section className="rounded-3xl bg-gradient-to-r from-slate-900 to-slate-800 text-slate-50 shadow-soft overflow-hidden">
      <div className="px-6 py-5 flex flex-col md:flex-row items-center gap-4">
        <div className="flex-1">
          <p className="text-[11px] uppercase tracking-[0.22em] text-emerald-300/90">
            Customer Love
          </p>
          <h2 className="text-lg sm:text-xl font-semibold">
            Real people, real reviews, live on your product page.
          </h2>
          <p className="text-xs text-slate-200/80 mt-1.5">
            WordOfMouth plugs into your storefront and automatically turns
            customer stories into high-converting social proof widgets.
          </p>
        </div>

        <div className="flex flex-wrap gap-3 justify-end text-xs">
          <SocialStat
            label="Average Rating"
            value="4.9"
            sub="based on 1.9K+ verified buyers"
          />
          <SocialStat
            label="Currently viewing"
            value={`${viewingNow}`}
            sub="right now on this page"
          />
          <SocialStat
            label="Orders this month"
            value={`${soldThisMonth}`}
            sub="with WordOfMouth nudges"
          />
        </div>
      </div>
    </section>
  );
}

function SocialStat({ label, value, sub }) {
  return (
    <div className="bg-slate-800/70 rounded-2xl px-4 py-3 min-w-[140px]">
      <p className="text-[11px] text-slate-300">{label}</p>
      <p className="text-lg font-semibold mt-0.5">{value}</p>
      <p className="text-[11px] text-slate-400 mt-0.5">{sub}</p>
    </div>
  );
}

/* ------------------------ Description + side reviews ------------------------ */

function DescriptionAndRecentReviews({ currentTheme }) {
  return (
    <section className="grid lg:grid-cols-[1.3fr_1fr] gap-8 lg:gap-10 items-start">
      <article
        className={classNames(
          "rounded-3xl p-6 md:p-7 shadow-soft space-y-4",
          currentTheme.cardBg
        )}
      >
        <h2 className="text-lg font-semibold">About this product</h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          Crafted in premium lycra-cotton blend, these formal trousers are
          designed for long office days, presentations, and after-work plans.
          The fabric has just the right amount of stretch for all-day comfort,
          while the tapered polo fit keeps the silhouette sharp and structured.
        </p>
        <p className="text-sm text-slate-600 leading-relaxed">
          Subtle charcoal black shade pairs effortlessly with crisp shirts,
          pastels, and blazers alike. Hidden elastic on the waistband ensures a
          secure yet flexible fit – ideal for commuting, meetings, and travel.
        </p>

        <div className="grid sm:grid-cols-2 gap-4 mt-3">
          <div>
            <h3 className="text-sm font-semibold mb-1.5">Key benefits</h3>
            <ul className="space-y-1.5 text-sm text-slate-600">
              <li>• Four-way stretch for unrestricted movement</li>
              <li>• Wrinkle-resistant, easy to maintain</li>
              <li>• Breathable fabric for Indian weather</li>
              <li>• Deep pockets to keep essentials secure</li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold mb-1.5">Ideal for</h3>
            <ul className="space-y-1.5 text-sm text-slate-600">
              <li>• Daily office wear & interviews</li>
              <li>• Formal meetings & events</li>
              <li>• Travel & long commutes</li>
              <li>• Smart-casual weekend outings</li>
            </ul>
          </div>
        </div>
      </article>

      {/* Recent reviews sidebar (WordOfMouth style) */}
      <aside
        className={classNames(
          "rounded-3xl p-6 md:p-7 shadow-soft space-y-4",
          currentTheme.cardBg
        )}
      >
        <div className="flex justify-between items-center">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-slate-400">
              Recent Reviews
            </p>
            <h3 className="text-sm font-semibold mt-1">
              What customers are saying right now
            </h3>
          </div>
          <button className="text-xs rounded-full border border-slate-200 px-3 py-1 hover:bg-slate-50">
            Write a review
          </button>
        </div>

        <div className="space-y-3">
          {REVIEWS.slice(0, 3).map((review) => (
            <div
              key={review.id}
              className="rounded-2xl border border-slate-100 px-3.5 py-3 bg-white/70"
            >
              <div className="flex justify-between items-center gap-2">
                <div>
                  <p className="text-sm font-semibold">{review.name}</p>
                  <p className="text-[11px] text-slate-500">
                    {review.tag} • {review.time}
                  </p>
                </div>
                <div className="text-right text-xs">
                  <Stars rating={review.rating} />
                  <p className="font-semibold mt-0.5">
                    {review.rating.toFixed(1)} ★
                  </p>
                </div>
              </div>
              <p className="text-xs font-medium mt-2">{review.title}</p>
              <p className="text-xs text-slate-600 line-clamp-3 mt-0.5">
                {review.body}
              </p>
              <button className="mt-2 text-[11px] text-emerald-600 font-medium">
                Read full review →
              </button>
            </div>
          ))}
        </div>
      </aside>
    </section>
  );
}

/* ------------------------ Rating analytics ------------------------ */

function RatingAnalytics({ currentTheme }) {
  return (
    <section
      className={classNames(
        "rounded-3xl p-6 md:p-7 shadow-soft space-y-6",
        currentTheme.cardBg
      )}
    >
      <div className="flex flex-wrap gap-6 items-center">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-slate-400">
            Detailed Analytics
          </p>
          <div className="flex items-center gap-3 mt-2">
            <p className="text-4xl font-semibold">4.9</p>
            <div className="space-y-0.5 text-xs">
              <Stars rating={4.9} />
              <p className="text-slate-500">Based on 1,929 reviews</p>
              <p className="text-slate-500">
                97% of buyers would recommend this product
              </p>
            </div>
          </div>
        </div>

        <div className="flex-1 grid sm:grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="space-y-1.5">
            {RATING_BREAKDOWN.map((row) => (
              <div key={row.stars} className="flex items-center gap-2">
                <span className="w-8">{row.stars}★</span>
                <div className="flex-1 rating-bar">
                  <div
                    className={classNames(
                      "rating-bar-fill",
                      currentTheme.accent
                    )}
                    style={{ width: `${row.percent}%` }}
                  />
                </div>
                <span className="w-10 text-right">{row.percent}%</span>
              </div>
            ))}
          </div>
          <div className="space-y-1 text-slate-600">
            <p>• Most mentioned: fit, comfort, fabric quality</p>
            <p>• Common theme: “all-day comfort at work”</p>
            <p>• Very few complaints about colour fading or shrinkage.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------ Reviews list & filters ------------------------ */

function ReviewsSection({
  currentTheme,
  filteredReviews,
  totalReviews,
  reviewFilter,
  setReviewFilter,
}) {
  return (
    <section className="space-y-4">
      <div className="flex flex-wrap gap-3 items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Customer reviews</h2>
          <p className="text-xs text-slate-500">
            Showing {filteredReviews.length} of {totalReviews} reviews
          </p>
        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          {[
            { id: "all", label: "Show all" },
            { id: "5", label: "Excellent (5★)" },
            { id: "4", label: "Great (4★+)" },
          ].map((filter) => (
            <button
              key={filter.id}
              onClick={() => setReviewFilter(filter.id)}
              className={classNames(
                "px-3 py-1 rounded-full border transition",
                reviewFilter === filter.id
                  ? `${currentTheme.accent} text-white border-transparent`
                  : "border-slate-200 text-slate-700 bg-white hover:bg-slate-50"
              )}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredReviews.map((review) => (
          <article
            key={review.id}
            className={classNames(
              "rounded-3xl border border-slate-100 px-4 py-4 flex flex-col justify-between bg-white/80",
              "hover:-translate-y-0.5 transition-transform"
            )}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-slate-200 flex items-center justify-center text-xs font-semibold">
                    {review.name[0]}
                  </div>
                  <div className="leading-tight">
                    <p className="text-sm font-semibold">{review.name}</p>
                    <p className="text-[11px] text-slate-500">
                      {review.time} • {review.tag}
                    </p>
                  </div>
                </div>
              </div>
              <div className="text-right text-xs">
                <Stars rating={review.rating} />
                <p className="font-semibold mt-0.5">
                  {review.rating.toFixed(1)} ★
                </p>
                {review.label && (
                  <span className="mt-1 inline-block rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600">
                    {review.label}
                  </span>
                )}
              </div>
            </div>

            <div className="mt-3 text-xs space-y-1.5">
              <p className="font-semibold">{review.title}</p>
              <p className="text-slate-600">{review.body}</p>
            </div>

            <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
              <button className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-2.5 py-1 hover:bg-slate-50">
                <span>👍</span>
                <span>Helpful</span>
                <span className="text-[10px]">({review.likes})</span>
              </button>
              <button className="underline underline-offset-2">
                Report review
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default App;
