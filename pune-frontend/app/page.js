"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  CaretDown,
  Heart,
  MagnifyingGlass,
  SlidersHorizontal,
  SignOut,
  X,
  CaretLeft,
  CaretRight,
  CaretDoubleLeft,
  CaretDoubleRight,
} from "@phosphor-icons/react";
import styles from "./page.module.css";
import RestaurantCard from "../components/RestaurantCard";
import RestaurantModal from "../components/RestaurantModal";
import HeroLanding from "../components/HeroLanding";
import SiteFooter from "../components/SiteFooter";
import ThemeToggle from "../components/ThemeToggle";
import { supabase } from "../lib/supabase";

const SKELETON_COUNT = 12;

const QUICK_SEARCH_CHIPS = [
  { label: "Biryani", type: "search", value: "Biryani" },
  { label: "Koregaon Park", type: "search", value: "Koregaon Park" },
  { label: "Cafes", type: "search", value: "Cafe" },
  { label: "North Indian", type: "search", value: "North Indian" },
  { label: "4.5★+", type: "rating", value: "4.5" },
];

const POPULAR_CRAVINGS = [
  "Biryani",
  "Cafe",
  "South Indian",
  "Pizza",
  "Desserts",
  "Asian",
];

const normalizeRestaurant = (r) => ({
  _id: r.id,
  name: r.name,
  locality: r.locality,
  rating: r.rating,
  votes: r.votes,
  cuisines: r.cuisines,
  costForTwo: r.cost_for_two,
  phone: r.phone,
  webLink: r.web_link,
  photos: r.photos || [],
});

export default function Home() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [guestMode, setGuestMode] = useState(false);
  const [activeView, setActiveView] = useState("all");

  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [userRatings, setUserRatings] = useState({});
  const [eatlistIds, setEatlistIds] = useState({});
  const [eatlistItems, setEatlistItems] = useState([]);
  const [eatlistLoading, setEatlistLoading] = useState(false);

  const [search, setSearch] = useState("");
  const [minRating, setMinRating] = useState("");
  const searchInputRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return;
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (searchInputRef.current) {
        e.preventDefault();
        searchInputRef.current.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);
  const [maxCost, setMaxCost] = useState("3000");
  const [sort, setSort] = useState("-rating");

  useEffect(() => {
    const loadUser = async () => {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();
        if (session?.user) {
          setUser({
            id: session.user.id,
            name:
              session.user.user_metadata?.name ||
              session.user.email?.split("@")[0] ||
              "User",
            email: session.user.email,
          });
        }
      } finally {
        setAuthChecked(true);
      }
    };

    loadUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser({
          id: session.user.id,
          name:
            session.user.user_metadata?.name ||
            session.user.email?.split("@")[0] ||
            "User",
          email: session.user.email,
        });
      } else {
        setUser(null);
      }
      setAuthChecked(true);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Load persisted user ratings (Supabase when signed in, localStorage for guests)
  useEffect(() => {
    let active = true;

    const loadRatings = async () => {
      if (user?.id) {
        const { data, error } = await supabase
          .from("user_ratings")
          .select("restaurant_id, rating")
          .eq("user_id", user.id);

        if (!error && active) {
          const map = {};
          for (const row of data || []) {
            map[row.restaurant_id] = row.rating;
          }
          setUserRatings(map);
        }
      } else {
        try {
          const saved = localStorage.getItem("puneEatsUserRatings");
          if (active) {
            setUserRatings(saved ? JSON.parse(saved) : {});
          }
        } catch {
          if (active) setUserRatings({});
        }
      }
    };

    loadRatings();

    return () => {
      active = false;
    };
  }, [user?.id]);

  // Load user's saved Eatlist (hearted restaurants) when signed in
  useEffect(() => {
    let active = true;

    const loadEatlist = async () => {
      if (!user?.id) {
        setEatlistIds({});
        setEatlistItems([]);
        setActiveView("all");
        return;
      }

      setEatlistLoading(true);
      try {
        const { data, error } = await supabase
          .from("eatlist")
          .select(
            "restaurant_id, created_at, restaurants(id, name, locality, rating, votes, cuisines, cost_for_two, phone, web_link, photos)"
          )
          .eq("user_id", user.id)
          .order("created_at", { ascending: false });

        if (!error && active) {
          const idMap = {};
          const items = [];
          for (const row of data || []) {
            idMap[row.restaurant_id] = true;
            if (row.restaurants) {
              items.push(normalizeRestaurant(row.restaurants));
            }
          }
          setEatlistIds(idMap);
          setEatlistItems(items);
        }
      } finally {
        if (active) setEatlistLoading(false);
      }
    };

    loadEatlist();

    return () => {
      active = false;
    };
  }, [user?.id]);

  useEffect(() => {
    if (!authChecked || (!user && !guestMode)) return;

    const fetchRestaurants = async () => {
      setLoading(true);
      try {
        const limit = 12;
        const from = (page - 1) * limit;
        const to = from + limit - 1;

        const sortMap = {
          "-rating": { column: "rating", ascending: false },
          rating: { column: "rating", ascending: true },
          costForTwo: { column: "cost_for_two", ascending: true },
          "-costForTwo": { column: "cost_for_two", ascending: false },
          "-votes": { column: "votes", ascending: false },
        };
        const sortConfig = sortMap[sort] || { column: "rating", ascending: false };

        let query = supabase
          .from("restaurants")
          .select(
            "id, name, locality, rating, votes, cuisines, cost_for_two, phone, web_link, photos",
            { count: "exact" }
          );

        if (search) {
          const clean = search.replace(/[(),]/g, " ").trim();
          if (clean) {
            query = query.or(
              `name.ilike.%${clean}%,cuisines.ilike.%${clean}%,locality.ilike.%${clean}%`
            );
          }
        }

        if (minRating) {
          query = query.gte("rating", Number(minRating));
        }

        if (maxCost && maxCost !== "3000") {
          query = query.lte("cost_for_two", Number(maxCost));
        }

        const { data, count, error } = await query
          .order(sortConfig.column, {
            ascending: sortConfig.ascending,
            nullsFirst: false,
          })
          .range(from, to);

        if (error) {
          console.error("Error fetching restaurants:", error);
        } else {
          const normalized = (data || []).map(normalizeRestaurant);
          const totalCount = count || 0;
          setRestaurants(normalized);
          setTotal(totalCount);
          setPages(Math.max(1, Math.ceil(totalCount / limit)));
        }
      } catch (err) {
        console.error("Error fetching restaurants:", err);
      } finally {
        setLoading(false);
      }
    };

    const delayDebounceFn = setTimeout(() => {
      fetchRestaurants();
    }, 250);

    return () => clearTimeout(delayDebounceFn);
  }, [authChecked, user, guestMode, search, minRating, maxCost, sort, page]);

  const handleFilterChange = (setter, value) => {
    setter(value);
    setPage(1);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setGuestMode(false);
    setActiveView("all");
  };

  const handleToggleFavorite = async (restaurant) => {
    if (!restaurant?._id) return;
    if (!user?.id) {
      router.push("/login");
      return;
    }

    const id = restaurant._id;
    const alreadySaved = Boolean(eatlistIds[id]);

    if (alreadySaved) {
      setEatlistIds((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
      setEatlistItems((prev) => prev.filter((item) => item._id !== id));

      const { error } = await supabase
        .from("eatlist")
        .delete()
        .eq("user_id", user.id)
        .eq("restaurant_id", id);
      if (error) console.error("Error removing from eatlist:", error);
    } else {
      setEatlistIds((prev) => ({ ...prev, [id]: true }));
      setEatlistItems((prev) => [
        restaurant,
        ...prev.filter((item) => item._id !== id),
      ]);

      const { error } = await supabase.from("eatlist").insert({
        user_id: user.id,
        restaurant_id: id,
      });
      if (error) console.error("Error adding to eatlist:", error);
    }
  };

  const handleClearFilters = () => {
    setSearch("");
    setMinRating("");
    setMaxCost("3000");
    setSort("-rating");
    setPage(1);
  };

  const handleQuickFilter = (action) => {
    if (!user) setGuestMode(true);
    setActiveView("all");
    setSelectedRestaurant(null);
    setPage(1);

    if (!action || action.type === "all") {
      setSearch("");
      setMinRating("");
      setMaxCost("3000");
      setSort("-rating");
      return;
    }

    if (action.type === "search") {
      setSearch(action.value || "");
      setMinRating("");
      setMaxCost("3000");
      setSort("-rating");
      return;
    }

    if (action.type === "topRated") {
      setSearch("");
      setMinRating("4.5");
      setMaxCost("3000");
      setSort("-rating");
      return;
    }

    if (action.type === "budget") {
      setSearch("");
      setMinRating("");
      setMaxCost("500");
      setSort("costForTwo");
      return;
    }

    if (action.type === "mostVoted") {
      setSearch("");
      setMinRating("");
      setMaxCost("3000");
      setSort("-votes");
    }
  };

  const appendGuestLog = (entry) => {
    try {
      const existing = JSON.parse(localStorage.getItem("puneEatsRatingLogs") || "[]");
      existing.push({ ...entry, created_at: new Date().toISOString() });
      localStorage.setItem("puneEatsRatingLogs", JSON.stringify(existing));
    } catch {}
  };

  const handleRateRestaurant = async (restaurantId, value) => {
    const previousRating = userRatings[restaurantId] ?? null;
    const nextRatings = { ...userRatings, [restaurantId]: value };
    setUserRatings(nextRatings);

    if (user?.id) {
      const { error: upsertErr } = await supabase
        .from("user_ratings")
        .upsert(
          {
            user_id: user.id,
            restaurant_id: restaurantId,
            rating: value,
            updated_at: new Date().toISOString(),
          },
          { onConflict: "user_id,restaurant_id" }
        );
      if (upsertErr) console.error("Error saving rating:", upsertErr);

      const { error: logErr } = await supabase.from("rating_logs").insert({
        user_id: user.id,
        restaurant_id: restaurantId,
        action: "rate",
        rating: value,
        previous_rating: previousRating,
      });
      if (logErr) console.error("Error logging rating:", logErr);
    } else {
      try {
        localStorage.setItem("puneEatsUserRatings", JSON.stringify(nextRatings));
      } catch {}
      appendGuestLog({
        restaurant_id: restaurantId,
        action: "rate",
        rating: value,
        previous_rating: previousRating,
      });
    }
  };

  const handleUndoRating = async (restaurantId) => {
    const previousRating = userRatings[restaurantId] ?? null;
    const nextRatings = { ...userRatings };
    delete nextRatings[restaurantId];
    setUserRatings(nextRatings);

    if (user?.id) {
      const { error: deleteErr } = await supabase
        .from("user_ratings")
        .delete()
        .eq("user_id", user.id)
        .eq("restaurant_id", restaurantId);
      if (deleteErr) console.error("Error removing rating:", deleteErr);

      const { error: logErr } = await supabase.from("rating_logs").insert({
        user_id: user.id,
        restaurant_id: restaurantId,
        action: "undo",
        rating: null,
        previous_rating: previousRating,
      });
      if (logErr) console.error("Error logging undo:", logErr);
    } else {
      try {
        localStorage.setItem("puneEatsUserRatings", JSON.stringify(nextRatings));
      } catch {}
      appendGuestLog({
        restaurant_id: restaurantId,
        action: "undo",
        rating: null,
        previous_rating: previousRating,
      });
    }
  };

  const hasActiveFilters =
    Boolean(search) || Boolean(minRating) || maxCost !== "3000" || sort !== "-rating";

  const getPageNumbers = () => {
    const pageNumbers = [];
    const maxPageButtons = 5;
    let startPage = Math.max(1, page - Math.floor(maxPageButtons / 2));
    let endPage = Math.min(pages, startPage + maxPageButtons - 1);

    if (endPage - startPage + 1 < maxPageButtons) {
      startPage = Math.max(1, endPage - maxPageButtons + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(i);
    }
    return pageNumbers;
  };

  if (!authChecked) {
    return <div className={styles.container} aria-busy="true" />;
  }

  if (!user && !guestMode) {
    return (
      <HeroLanding
        onBrowseAsGuest={() => setGuestMode(true)}
        onQuickFilter={handleQuickFilter}
      />
    );
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/" className={styles.logo}>
            <img
              src="/ramen-hero.webp"
              alt=""
              width={30}
              height={30}
              className={styles.logoIcon}
            />
            <span>Pune Eats</span>
          </Link>

          <div className={styles.authInfo}>
            <ThemeToggle />
            {user ? (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setActiveView((v) => (v === "eatlist" ? "all" : "eatlist"))
                  }
                  className={`${styles.btn} ${
                    activeView === "eatlist"
                      ? styles.eatlistBtnActive
                      : styles.btnOutline
                  }`}
                  aria-pressed={activeView === "eatlist"}
                >
                  <Heart
                    size={15}
                    weight={activeView === "eatlist" ? "fill" : "bold"}
                    aria-hidden="true"
                  />
                  <span>My Eatlist</span>
                  <span className={styles.eatlistCount}>
                    {eatlistItems.length}
                  </span>
                </button>
                <span className={styles.welcomeUser}>
                  Signed in as <strong>{user.name}</strong>
                </span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className={`${styles.btn} ${styles.btnOutline}`}
                >
                  <SignOut size={15} weight="bold" aria-hidden="true" />
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className={`${styles.btn} ${styles.btnOutline}`}>
                  Log in
                </Link>
                <Link href="/register" className={`${styles.btn} ${styles.btnPrimary}`}>
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {activeView === "eatlist" && user ? (
        <main className={styles.eatlistMain}>
          <div className={styles.eatlistHeader}>
            <div>
              <button
                type="button"
                className={styles.backAllBtn}
                onClick={() => setActiveView("all")}
              >
                <ArrowLeft size={14} weight="bold" aria-hidden="true" />
                Back to all restaurants
              </button>
              <h1 className={styles.heroTitle}>My Eatlist</h1>
              <p className={styles.heroSubtitle}>
                {eatlistItems.length === 0
                  ? "Save your favorite Pune restaurants by tapping the heart icon."
                  : `${eatlistItems.length} saved ${
                      eatlistItems.length === 1 ? "restaurant" : "restaurants"
                    } · tap any card to view or update your rating.`}
              </p>
            </div>
          </div>

          {eatlistLoading ? (
            <div className={styles.grid} aria-busy="true" aria-label="Loading My Eatlist">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className={styles.skeletonCard}>
                  <div className={`${styles.skeletonLine} ${styles.skeletonTitle}`} />
                  <div className={`${styles.skeletonLine} ${styles.skeletonShort}`} />
                  <div className={`${styles.skeletonLine} ${styles.skeletonFull}`} />
                </div>
              ))}
            </div>
          ) : eatlistItems.length === 0 ? (
            <div className={styles.noResults}>
              <h3>Your Eatlist is empty</h3>
              <p>
                Tap the heart on any restaurant card to save your favorite spots
                and keep track of your personal ratings here.
              </p>
              <button
                type="button"
                onClick={() => setActiveView("all")}
                className={`${styles.btn} ${styles.btnPrimary}`}
              >
                Explore restaurants
              </button>
            </div>
          ) : (
            <div className={styles.grid}>
              {eatlistItems.map((restaurant) => (
                <RestaurantCard
                  key={restaurant._id}
                  restaurant={restaurant}
                  isFavorite={true}
                  userRating={userRatings[restaurant._id]}
                  onToggleFavorite={handleToggleFavorite}
                  onClick={() => setSelectedRestaurant(restaurant)}
                />
              ))}
            </div>
          )}
        </main>
      ) : (
        <>
          <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <span className={styles.heroKicker}>
              Pune · 4,698 Curated Spots
            </span>
            <h1 className={styles.heroTitle}>
              Pune <em className={styles.heroAccent}>Dining</em> Guide
            </h1>
            <p className={styles.heroSubtitle}>
              Explore restaurants by neighborhood, rating, and budget for two.
            </p>
          </div>

          <div className={styles.searchColumn}>
            <div
              className={`${styles.searchContainer} ${
                search ? styles.searchContainerExpanded : ""
              }`}
              onClick={() => searchInputRef.current?.focus()}
            >
              <span className={styles.searchIcon} aria-hidden="true">
                <MagnifyingGlass size={18} weight="bold" />
              </span>
              <input
                ref={searchInputRef}
                type="text"
                className={styles.searchInput}
                placeholder="Search restaurant, cuisine, or locality..."
                aria-label="Search restaurants by name, cuisine, or locality"
                value={search}
                onChange={(e) => handleFilterChange(setSearch, e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    e.currentTarget.blur();
                  }
                }}
              />
              {search ? (
                <button
                  type="button"
                  className={styles.searchClear}
                  onClick={() => handleFilterChange(setSearch, "")}
                  aria-label="Clear search"
                >
                  <X size={15} weight="bold" />
                </button>
              ) : (
                <kbd className={styles.searchKbd} aria-hidden="true">
                  /
                </kbd>
              )}
            </div>

            <div className={styles.quickChips} aria-label="Quick filters">
              {QUICK_SEARCH_CHIPS.map((chip) => {
                const isActive =
                  chip.type === "rating"
                    ? minRating === chip.value
                    : search.trim().toLowerCase() === chip.value.toLowerCase();
                return (
                  <button
                    key={chip.label}
                    type="button"
                    className={`${styles.quickChip} ${
                      isActive ? styles.quickChipActive : ""
                    }`}
                    onClick={() => {
                      if (chip.type === "rating") {
                        handleFilterChange(
                          setMinRating,
                          isActive ? "" : chip.value
                        );
                      } else {
                        handleFilterChange(
                          setSearch,
                          isActive ? "" : chip.value
                        );
                      }
                    }}
                  >
                    {chip.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <div className={styles.main}>
        <aside className={styles.sidebar} aria-label="Restaurant filters">
          <div className={styles.sidebarHeader}>
            <h2 className={styles.sidebarTitle}>
              <SlidersHorizontal size={17} weight="bold" aria-hidden="true" />
              Filters
            </h2>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleClearFilters}
                className={styles.resetLink}
              >
                Reset
              </button>
            )}
          </div>

          <div className={styles.filterGroup}>
            <label htmlFor="sort-select" className={styles.filterLabel}>
              Sort by
            </label>
            <div className={styles.selectWrap}>
              <select
                id="sort-select"
                className={styles.select}
                value={sort}
                onChange={(e) => handleFilterChange(setSort, e.target.value)}
              >
                <option value="-rating">Rating: High to low</option>
                <option value="rating">Rating: Low to high</option>
                <option value="costForTwo">Cost: Low to high</option>
                <option value="-costForTwo">Cost: High to low</option>
                <option value="-votes">Most voted</option>
              </select>
              <CaretDown
                size={14}
                weight="bold"
                className={styles.selectCaret}
                aria-hidden="true"
              />
            </div>
          </div>

          <div className={styles.filterGroup}>
            <span className={styles.filterLabel}>Minimum rating</span>
            <div className={styles.ratingFilter} role="group" aria-label="Minimum rating">
              {["", "3.0", "4.0", "4.5"].map((rate) => (
                <button
                  key={rate || "any"}
                  type="button"
                  className={`${styles.ratingBtn} ${minRating === rate ? styles.ratingBtnActive : ""
                    }`}
                  onClick={() => handleFilterChange(setMinRating, rate)}
                >
                  {rate === "" ? "Any" : `${rate}+`}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.filterGroup}>
            <div className={styles.filterLabelRow}>
              <label htmlFor="cost-slider" className={styles.filterLabel}>
                Budget for two
              </label>
              <span className={styles.sliderVal}>
                {maxCost === "3000"
                  ? "Any"
                  : `Up to ₹${parseInt(maxCost, 10).toLocaleString()}`}
              </span>
            </div>
            <input
              id="cost-slider"
              type="range"
              className={styles.slider}
              min="200"
              max="3000"
              step="100"
              value={maxCost}
              style={{
                "--slider-pct": `${Math.round(
                  ((Number(maxCost) - 200) / (3000 - 200)) * 100
                )}%`,
              }}
              onChange={(e) => handleFilterChange(setMaxCost, e.target.value)}
            />
            <div className={styles.sliderScale}>
              <span>₹200</span>
              <span>₹3,000+</span>
            </div>
          </div>

          <div className={styles.filterGroup}>
            <span className={styles.filterLabel}>Popular cravings</span>
            <div className={styles.cravingChips} role="group" aria-label="Popular cravings">
              {POPULAR_CRAVINGS.map((craving) => {
                const isActive =
                  search.trim().toLowerCase() === craving.toLowerCase();
                return (
                  <button
                    key={craving}
                    type="button"
                    className={`${styles.cravingChip} ${
                      isActive ? styles.cravingChipActive : ""
                    }`}
                    onClick={() =>
                      handleFilterChange(setSearch, isActive ? "" : craving)
                    }
                  >
                    {craving}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        <main className={styles.content}>
          <div className={styles.resultsMeta}>
            <span className={styles.resultsCount}>
              {loading ? (
                "Updating results..."
              ) : (
                <>
                  <strong>{total.toLocaleString()}</strong>{" "}
                  {total === 1 ? "restaurant" : "restaurants"}
                </>
              )}
            </span>
            {!loading && pages > 1 && (
              <span className={styles.pageIndicator}>
                Page {page} of {pages}
              </span>
            )}
          </div>

          {loading ? (
            <div className={styles.grid} aria-busy="true" aria-label="Loading restaurants">
              {Array.from({ length: SKELETON_COUNT }).map((_, index) => (
                <div key={index} className={styles.skeletonCard}>
                  <div className={`${styles.skeletonLine} ${styles.skeletonTitle}`} />
                  <div className={`${styles.skeletonLine} ${styles.skeletonShort}`} />
                  <div className={`${styles.skeletonLine} ${styles.skeletonFull}`} />
                  <div className={styles.skeletonFooter}>
                    <div className={`${styles.skeletonLine} ${styles.skeletonShort}`} />
                  </div>
                </div>
              ))}
            </div>
          ) : restaurants.length === 0 ? (
            <div className={styles.noResults}>
              <h3>No matching restaurants</h3>
              <p>Try widening your budget, lowering the minimum rating, or clearing the search.</p>
              <button
                type="button"
                onClick={handleClearFilters}
                className={`${styles.btn} ${styles.btnPrimary}`}
              >
                Reset filters
              </button>
            </div>
          ) : (
            <>
              <div className={styles.grid}>
                {restaurants.map((restaurant) => (
                  <RestaurantCard
                    key={restaurant._id}
                    restaurant={restaurant}
                    isFavorite={Boolean(eatlistIds[restaurant._id])}
                    userRating={userRatings[restaurant._id]}
                    onToggleFavorite={handleToggleFavorite}
                    onClick={() => setSelectedRestaurant(restaurant)}
                  />
                ))}
              </div>

              {pages > 1 && (
                <nav className={styles.pagination} aria-label="Pagination">
                  <button
                    type="button"
                    className={styles.pageBtn}
                    onClick={() => setPage(1)}
                    disabled={page === 1}
                    aria-label="First page"
                  >
                    <CaretDoubleLeft size={14} weight="bold" />
                  </button>
                  <button
                    type="button"
                    className={styles.pageBtn}
                    onClick={() => setPage(page - 1)}
                    disabled={page === 1}
                    aria-label="Previous page"
                  >
                    <CaretLeft size={14} weight="bold" />
                  </button>
                  {getPageNumbers().map((num) => (
                    <button
                      key={num}
                      type="button"
                      className={`${styles.pageBtn} ${page === num ? styles.pageBtnActive : ""
                        }`}
                      onClick={() => setPage(num)}
                      aria-current={page === num ? "page" : undefined}
                    >
                      {num}
                    </button>
                  ))}
                  <button
                    type="button"
                    className={styles.pageBtn}
                    onClick={() => setPage(page + 1)}
                    disabled={page === pages}
                    aria-label="Next page"
                  >
                    <CaretRight size={14} weight="bold" />
                  </button>
                  <button
                    type="button"
                    className={styles.pageBtn}
                    onClick={() => setPage(pages)}
                    disabled={page === pages}
                    aria-label="Last page"
                  >
                    <CaretDoubleRight size={14} weight="bold" />
                  </button>
                </nav>
              )}
            </>
          )}
        </main>
      </div>
        </>
      )}

      {selectedRestaurant && (
        <RestaurantModal
          restaurant={selectedRestaurant}
          userRating={userRatings[selectedRestaurant._id]}
          isFavorite={Boolean(eatlistIds[selectedRestaurant._id])}
          onToggleFavorite={handleToggleFavorite}
          onRate={(value) => handleRateRestaurant(selectedRestaurant._id, value)}
          onUndoRate={() => handleUndoRating(selectedRestaurant._id)}
          onClose={() => setSelectedRestaurant(null)}
        />
      )}

      <SiteFooter
        user={user}
        onQuickFilter={handleQuickFilter}
        onOpenEatlist={() => setActiveView("eatlist")}
        onLogout={handleLogout}
      />
    </div>
  );
}
