"use client";

import Image from "next/image";
import { useMemo, useRef, useState } from "react";

type Product = {
  id: number;
  name: string;
  category: "Men" | "Women";
  price: string;
  priceValue: number;
  rating: number;
  color: string;
  badge: string;
  image: string;
  objectPosition?: string;
};
type SortOption = "featured" | "price-low-high" | "price-high-low" | "rating-high-low";

const products: Product[] = [
  {
    id: 1,
    name: "Classic Oxford Shirt",
    category: "Men",
    price: "$44",
    priceValue: 44,
    rating: 4.7,
    color: "from-slate-900 to-slate-700",
    badge: "Best Seller",
    image: "/images/men/ali-morshedlou-WMD64tMfc4k-unsplash.jpg",
    objectPosition: "center 20%",
  },
  {
    id: 2,
    name: "Slim Fit Chinos",
    category: "Men",
    price: "$52",
    priceValue: 52,
    rating: 4.5,
    color: "from-stone-800 to-stone-600",
    badge: "New Arrival",
    image: "/images/men/ana-nichita-BI91NrppE38-unsplash.jpg",
    objectPosition: "center 18%",
  },
  {
    id: 3,
    name: "Linen Summer Blazer",
    category: "Men",
    price: "$78",
    priceValue: 78,
    rating: 4.8,
    color: "from-zinc-900 to-zinc-700",
    badge: "Top Rated",
    image: "/images/men/jakob-owens-lkMJcGDZLVs-unsplash.jpg",
    objectPosition: "center 30%",
  },
  {
    id: 4,
    name: "Everyday Knit Dress",
    category: "Women",
    price: "$59",
    priceValue: 59,
    rating: 4.6,
    color: "from-rose-800 to-pink-600",
    badge: "Trending",
    image: "/images/women/jake-nackos-IF9TK5Uy-KI-unsplash.jpg",
    objectPosition: "center 24%",
  },
  {
    id: 5,
    name: "High-Waist Wide Pants",
    category: "Women",
    price: "$48",
    priceValue: 48,
    rating: 4.4,
    color: "from-violet-800 to-purple-600",
    badge: "Hot Pick",
    image: "/images/women/marie-michele-bouchard-3U9BCWHMhUw-unsplash.jpg",
    objectPosition: "center 22%",
  },
  {
    id: 6,
    name: "Soft Touch Cardigan",
    category: "Women",
    price: "$42",
    priceValue: 42,
    rating: 4.9,
    color: "from-fuchsia-800 to-rose-600",
    badge: "Customer Favorite",
    image: "/images/women/szvoreny-attila-Z_DjhwOUvTw-unsplash.jpg",
    objectPosition: "center 26%",
  },
];

type CartItems = Record<number, number>;

function ProductCard({
  product,
  quantity,
  onAddToCart,
}: {
  product: Product;
  quantity: number;
  onAddToCart: (productId: number) => void;
}) {
  const [imageSrc, setImageSrc] = useState(product.image);

  return (
    <article className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition-transform duration-300 hover:-translate-y-1 hover:border-white/30">
      <div className="relative mb-4 h-48 overflow-hidden rounded-xl bg-gradient-to-br shadow-lg sm:h-56">
        <Image
          src={imageSrc}
          alt={product.name}
          fill
          className="object-cover"
          style={{ objectPosition: product.objectPosition ?? "center" }}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          onError={() =>
            setImageSrc(product.category === "Men" ? "/file.svg" : "/globe.svg")
          }
        />
        <div className={`absolute inset-0 bg-gradient-to-t ${product.color} opacity-20`} />
      </div>
      <div className="mb-2 flex items-center justify-between">
        <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-white/90">
          {product.badge}
        </span>
        <span className="text-sm font-medium text-white/70">⭐ {product.rating}</span>
      </div>
      <h3 className="text-lg font-semibold text-white">{product.name}</h3>
      <div className="mt-3 flex items-center justify-between">
        <p className="text-xl font-bold text-emerald-300">{product.price}</p>
        <button
          onClick={() => onAddToCart(product.id)}
          className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition-colors hover:bg-emerald-300"
        >
          Add to Cart
        </button>
      </div>
      {quantity > 0 ? (
        <p className="mt-2 text-xs font-medium text-emerald-300">
          In cart: {quantity}
        </p>
      ) : null}
    </article>
  );
}

function ProductSection({
  title,
  subtitle,
  items,
  cartItems,
  onAddToCart,
  onViewAll,
  sectionRef,
  emptyMessage,
}: {
  title: string;
  subtitle: string;
  items: Product[];
  cartItems: CartItems;
  onAddToCart: (productId: number) => void;
  onViewAll: () => void;
  sectionRef: React.RefObject<HTMLElement | null>;
  emptyMessage: string;
}) {
  return (
    <section ref={sectionRef} className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold text-white sm:text-3xl">{title}</h2>
          <p className="mt-1 text-sm text-white/70 sm:text-base">{subtitle}</p>
        </div>
        <button
          onClick={onViewAll}
          className="rounded-full border border-white/20 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10"
        >
          View All
        </button>
      </div>
      {items.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              quantity={cartItems[product.id] ?? 0}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-white/20 bg-white/5 p-8 text-center text-sm text-white/70">
          {emptyMessage}
        </div>
      )}
    </section>
  );
}

export default function Home() {
  const [cartItems, setCartItems] = useState<CartItems>({});
  const [offerEnabled, setOfferEnabled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const menSectionRef = useRef<HTMLElement | null>(null);
  const womenSectionRef = useRef<HTMLElement | null>(null);

  const cartCount = useMemo(
    () => Object.values(cartItems).reduce((sum, qty) => sum + qty, 0),
    [cartItems]
  );

  const cartTotal = useMemo(
    () =>
      products.reduce((total, product) => {
        const qty = cartItems[product.id] ?? 0;
        return total + qty * (offerEnabled ? product.priceValue * 0.9 : product.priceValue);
      }, 0),
    [cartItems, offerEnabled]
  );

  const addToCart = (productId: number) => {
    setCartItems((prev) => ({
      ...prev,
      [productId]: (prev[productId] ?? 0) + 1,
    }));
  };

  const clearCart = () => {
    setCartItems({});
  };

  const scrollToSection = (sectionRef: React.RefObject<HTMLElement | null>) => {
    sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const filteredAndSortedProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    const filtered = normalizedQuery
      ? products.filter(
          (product) =>
            product.name.toLowerCase().includes(normalizedQuery) ||
            product.badge.toLowerCase().includes(normalizedQuery)
        )
      : products;

    const sorted = [...filtered];
    if (sortBy === "price-low-high") {
      sorted.sort((a, b) => a.priceValue - b.priceValue);
    } else if (sortBy === "price-high-low") {
      sorted.sort((a, b) => b.priceValue - a.priceValue);
    } else if (sortBy === "rating-high-low") {
      sorted.sort((a, b) => b.rating - a.rating);
    }

    return sorted;
  }, [searchQuery, sortBy]);

  const visibleMenProducts = filteredAndSortedProducts.filter(
    (product) => product.category === "Men"
  );
  const visibleWomenProducts = filteredAndSortedProducts.filter(
    (product) => product.category === "Women"
  );

  return (
    <div className="min-h-screen bg-slate-950">
      <header className="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between rounded-full border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-sm sm:px-6">
          <h1 className="text-xl font-bold tracking-tight text-white">StyleCart</h1>
          <div className="hidden gap-6 text-sm text-white/80 sm:flex">
            <button onClick={() => scrollToSection(menSectionRef)} className="hover:text-white">
              Men
            </button>
            <button onClick={() => scrollToSection(womenSectionRef)} className="hover:text-white">
              Women
            </button>
            <button onClick={() => scrollToSection(womenSectionRef)} className="hover:text-white">
              New In
            </button>
            <button
              onClick={() => setOfferEnabled((prev) => !prev)}
              className="hover:text-white"
            >
              Sale
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => scrollToSection(menSectionRef)}
              className="rounded-full bg-emerald-400 px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-emerald-300"
            >
              Shop Now
            </button>
            <div className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white">
              Cart: {cartCount}
            </div>
            <button
              onClick={clearCart}
              className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white/90 hover:bg-white/10"
            >
              Clear Cart
            </button>
          </div>
        </nav>
      </header>

      <section className="mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 sm:pb-14 sm:pt-12 lg:px-8">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 p-6 shadow-2xl sm:p-10">
          <p className="mb-3 inline-block rounded-full bg-emerald-400/15 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-300">
            New Season Collection
          </p>
          <h2 className="max-w-2xl text-3xl font-bold leading-tight text-white sm:text-5xl">
            Discover premium men and women clothing crafted for everyday style.
          </h2>
          <p className="mt-4 max-w-xl text-sm text-white/75 sm:text-base">
            Explore fresh arrivals, timeless essentials, and trend-forward looks
            built for comfort and confidence.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button
              onClick={() => scrollToSection(menSectionRef)}
              className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-emerald-300"
            >
              Browse Products
            </button>
            <button
              onClick={() => setOfferEnabled((prev) => !prev)}
              className="rounded-full border border-white/25 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              {offerEnabled ? "Offers Applied" : "View Offers"}
            </button>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <input
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search products by name or tag..."
              className="w-full rounded-full border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-white/50 focus:border-emerald-300 focus:outline-none"
            />
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value as SortOption)}
              className="w-full rounded-full border border-white/20 bg-white/10 px-4 py-3 text-sm text-white focus:border-emerald-300 focus:outline-none"
            >
              <option className="text-slate-900" value="featured">
                Sort: Featured
              </option>
              <option className="text-slate-900" value="price-low-high">
                Price: Low to High
              </option>
              <option className="text-slate-900" value="price-high-low">
                Price: High to Low
              </option>
              <option className="text-slate-900" value="rating-high-low">
                Rating: High to Low
              </option>
            </select>
          </div>
        </div>
      </section>

      <ProductSection
        sectionRef={menSectionRef}
        title="Men's Collection"
        subtitle="Modern essentials for work, weekend, and everything in between."
        items={visibleMenProducts}
        cartItems={cartItems}
        onAddToCart={addToCart}
        onViewAll={() => scrollToSection(menSectionRef)}
        emptyMessage="No men's products match your search right now."
      />

      <ProductSection
        sectionRef={womenSectionRef}
        title="Women's Collection"
        subtitle="Elevated comfort and effortless silhouettes for every day."
        items={visibleWomenProducts}
        cartItems={cartItems}
        onAddToCart={addToCart}
        onViewAll={() => scrollToSection(womenSectionRef)}
        emptyMessage="No women's products match your search right now."
      />

      <footer className="mx-auto mt-6 max-w-6xl px-4 pb-10 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-white/10 bg-white/5 px-6 py-6 text-center text-sm text-white/70">
          <p>StyleCart - Dummy ecommerce storefront built with Next.js 15.</p>
          <p className="mt-1 text-emerald-300">
            Cart Total: ${cartTotal.toFixed(2)}
          </p>
          <p className="mt-1 text-xs text-white/60">
            {offerEnabled ? "Sale offer active: 10% off applied." : "Enable Sale/View Offers for 10% off."}
          </p>
        </div>
      </footer>
    </div>
  );
}
