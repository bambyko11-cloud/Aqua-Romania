import { jsx, jsxs } from "react/jsx-runtime";
import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faStar,
  faStarHalfStroke,
  faSearch,
  faChevronLeft,
  faChevronRight,
  faFilter,
  faInbox,
  faQuoteLeft,
  faTicket,
  faArrowUp
} from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";
import { ticketService } from "../../services/ticketService";
import { userDataService } from "../../utils/userDataService";
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.06 }
  }
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};
function StarRating({ value, max = 5 }) {
  const stars = [];
  for (let i = 1; i <= max; i++) {
    if (i <= Math.floor(value)) {
      stars.push(
        /* @__PURE__ */ jsx(FontAwesomeIcon, { icon: faStar, className: "w-4 h-4 text-amber-400" }, i)
      );
    } else if (i - 0.5 <= value) {
      stars.push(
        /* @__PURE__ */ jsx(FontAwesomeIcon, { icon: faStarHalfStroke, className: "w-4 h-4 text-amber-400" }, i)
      );
    } else {
      stars.push(
        /* @__PURE__ */ jsx(FontAwesomeIcon, { icon: faStar, className: "w-4 h-4 text-muted-foreground/20" }, i)
      );
    }
  }
  return /* @__PURE__ */ jsx("div", { className: "flex items-center gap-0.5", children: stars });
}
function RatingBar({ rating, count, total }) {
  const percentage = total > 0 ? count / total * 100 : 0;
  return /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
    /* @__PURE__ */ jsx("span", { className: "text-xs font-medium text-muted-foreground w-3 text-right", children: rating }),
    /* @__PURE__ */ jsx(FontAwesomeIcon, { icon: faStar, className: "w-3 h-3 text-amber-400" }),
    /* @__PURE__ */ jsx("div", { className: "flex-1 h-2 rounded-full bg-secondary/50 overflow-hidden", children: /* @__PURE__ */ jsx(
      motion.div,
      {
        initial: { width: 0 },
        animate: { width: `${percentage}%` },
        transition: { duration: 0.8, ease: "easeOut" },
        className: "h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-500"
      }
    ) }),
    /* @__PURE__ */ jsx("span", { className: "text-xs text-muted-foreground w-8 text-right", children: count })
  ] });
}
function ReviewsPage() {
  const [reviews, setReviews] = useState([]);
  const [stats, setStats] = useState({ totalReviews: 0, averageRating: 0, ratingDistribution: {} });
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [userDisplayData, setUserDisplayData] = useState({});
  const [filters, setFilters] = useState({
    rating: "all",
    type: "all",
    search: "",
    sortBy: "newest"
  });
  const fetchReviews = useCallback(async (page = 1) => {
    setLoading(true);
    try {
      const data = await ticketService.getReviews(filters, page);
      setReviews(data.reviews);
      setStats(data.stats);
      setPagination(data.pagination);
      const uniqueUsers = Array.from(/* @__PURE__ */ new Set([
        ...data.reviews.map((r) => r.userId),
        ...data.reviews.map((r) => r.claimedBy).filter(Boolean)
      ]));
      const userDataPromises = uniqueUsers.map(async (userId) => {
        const userData2 = await userDataService.getUserData(userId);
        return [userId, userData2];
      });
      const userData = await Promise.all(userDataPromises);
      setUserDisplayData(Object.fromEntries(
        userData.map(([userId, data2]) => [userId, { avatar: data2.avatar, displayName: data2.displayName }])
      ));
    } catch (error) {
      console.error("Error fetching reviews:", error);
    } finally {
      setLoading(false);
    }
  }, [filters]);
  useEffect(() => {
    fetchReviews(1);
  }, [fetchReviews]);
  const handlePageChange = (page) => {
    fetchReviews(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  if (loading && reviews.length === 0) {
    return /* @__PURE__ */ jsxs("div", { className: "space-y-6 px-4 lg:px-6", children: [
      /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4", children: [...Array(3)].map((_, i) => /* @__PURE__ */ jsxs("div", { className: "glass-card p-6 animate-pulse", children: [
        /* @__PURE__ */ jsx("div", { className: "h-4 w-24 bg-secondary/50 rounded-lg mb-4" }),
        /* @__PURE__ */ jsx("div", { className: "h-8 w-16 bg-secondary/50 rounded-lg" })
      ] }, i)) }),
      /* @__PURE__ */ jsxs("div", { className: "glass-card p-6 animate-pulse", children: [
        /* @__PURE__ */ jsx("div", { className: "h-4 w-32 bg-secondary/50 rounded-lg mb-4" }),
        /* @__PURE__ */ jsx("div", { className: "space-y-3", children: [...Array(5)].map((_, i) => /* @__PURE__ */ jsx("div", { className: "h-3 bg-secondary/30 rounded-full" }, i)) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "space-y-4", children: [...Array(3)].map((_, i) => /* @__PURE__ */ jsxs("div", { className: "glass-card p-6 animate-pulse", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 mb-4", children: [
          /* @__PURE__ */ jsx("div", { className: "w-10 h-10 rounded-xl bg-secondary/50" }),
          /* @__PURE__ */ jsx("div", { className: "h-4 w-32 bg-secondary/50 rounded-lg" })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "h-4 w-full bg-secondary/30 rounded-lg" })
      ] }, i)) })
    ] });
  }
  return /* @__PURE__ */ jsxs("div", { className: "space-y-6 px-4 lg:px-6", children: [
    /* @__PURE__ */ jsxs(
      motion.div,
      {
        variants: container,
        initial: "hidden",
        animate: "show",
        className: "grid grid-cols-1 sm:grid-cols-3 gap-4",
        children: [
          /* @__PURE__ */ jsxs(motion.div, { variants: item, className: "glass-card-hover p-5", children: [
            /* @__PURE__ */ jsx("div", { className: "flex items-start justify-between mb-4", children: /* @__PURE__ */ jsxs("div", { className: "relative p-3 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 shadow-[0_0_20px_-5px_rgba(245,158,11,0.5)] transition-transform duration-300 group-hover:scale-110", children: [
              /* @__PURE__ */ jsx(FontAwesomeIcon, { icon: faStar, className: "w-5 h-5 text-white" }),
              /* @__PURE__ */ jsx("div", { className: "absolute inset-0 rounded-xl bg-gradient-to-br from-white/20 to-transparent" })
            ] }) }),
            /* @__PURE__ */ jsx("p", { className: "text-3xl font-bold text-foreground tracking-tight font-mono", children: stats.averageRating.toFixed(1) }),
            /* @__PURE__ */ jsx("div", { className: "flex items-center gap-2 mt-1", children: /* @__PURE__ */ jsx(StarRating, { value: stats.averageRating }) }),
            /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Average Rating" })
          ] }),
          /* @__PURE__ */ jsxs(motion.div, { variants: item, className: "glass-card-hover p-5", children: [
            /* @__PURE__ */ jsx("div", { className: "flex items-start justify-between mb-4", children: /* @__PURE__ */ jsxs("div", { className: "relative p-3 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 shadow-[0_0_20px_-5px_rgba(139,92,246,0.5)] transition-transform duration-300 group-hover:scale-110", children: [
              /* @__PURE__ */ jsx(FontAwesomeIcon, { icon: faTicket, className: "w-5 h-5 text-white" }),
              /* @__PURE__ */ jsx("div", { className: "absolute inset-0 rounded-xl bg-gradient-to-br from-white/20 to-transparent" })
            ] }) }),
            /* @__PURE__ */ jsx("p", { className: "text-3xl font-bold text-foreground tracking-tight font-mono", children: stats.totalReviews }),
            /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Total Reviews" })
          ] }),
          /* @__PURE__ */ jsxs(motion.div, { variants: item, className: "glass-card-hover p-5", children: [
            /* @__PURE__ */ jsx("div", { className: "flex items-start justify-between mb-4", children: /* @__PURE__ */ jsxs("div", { className: "relative p-3 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 shadow-[0_0_20px_-5px_rgba(16,185,129,0.5)] transition-transform duration-300 group-hover:scale-110", children: [
              /* @__PURE__ */ jsx(FontAwesomeIcon, { icon: faArrowUp, className: "w-5 h-5 text-white" }),
              /* @__PURE__ */ jsx("div", { className: "absolute inset-0 rounded-xl bg-gradient-to-br from-white/20 to-transparent" })
            ] }) }),
            /* @__PURE__ */ jsx("p", { className: "text-3xl font-bold text-foreground tracking-tight font-mono", children: stats.totalReviews > 0 ? `${Math.round(((stats.ratingDistribution[4] || 0) + (stats.ratingDistribution[5] || 0)) / stats.totalReviews * 100)}%` : "0%" }),
            /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Satisfaction Rate" })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.2 },
        className: "glass-card p-5",
        children: [
          /* @__PURE__ */ jsx("h3", { className: "text-sm font-semibold text-foreground mb-4", children: "Rating Distribution" }),
          /* @__PURE__ */ jsx("div", { className: "space-y-2.5", children: [5, 4, 3, 2, 1].map((rating) => /* @__PURE__ */ jsx(
            RatingBar,
            {
              rating,
              count: stats.ratingDistribution[rating] || 0,
              total: stats.totalReviews
            },
            rating
          )) })
        ]
      }
    ),
    /* @__PURE__ */ jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.3 },
        className: "flex flex-col sm:flex-row items-stretch sm:items-center gap-3",
        children: [
          /* @__PURE__ */ jsxs("div", { className: "relative flex-1", children: [
            /* @__PURE__ */ jsx(FontAwesomeIcon, { icon: faSearch, className: "absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" }),
            /* @__PURE__ */ jsx(
              "input",
              {
                type: "text",
                placeholder: "Search by ticket ID...",
                value: filters.search,
                onChange: (e) => setFilters((prev) => ({ ...prev, search: e.target.value })),
                className: "w-full pl-10 pr-4 py-2.5 rounded-xl glass-input text-sm"
              }
            )
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsx(FontAwesomeIcon, { icon: faFilter, className: "absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" }),
              /* @__PURE__ */ jsxs(
                "select",
                {
                  value: filters.rating,
                  onChange: (e) => setFilters((prev) => ({ ...prev, rating: e.target.value })),
                  className: "pl-9 pr-4 py-2.5 rounded-xl glass-input text-sm appearance-none cursor-pointer",
                  children: [
                    /* @__PURE__ */ jsx("option", { value: "all", children: "All Ratings" }),
                    /* @__PURE__ */ jsx("option", { value: "5", children: "5 Stars" }),
                    /* @__PURE__ */ jsx("option", { value: "4", children: "4 Stars" }),
                    /* @__PURE__ */ jsx("option", { value: "3", children: "3 Stars" }),
                    /* @__PURE__ */ jsx("option", { value: "2", children: "2 Stars" }),
                    /* @__PURE__ */ jsx("option", { value: "1", children: "1 Star" })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxs(
              "select",
              {
                value: filters.sortBy,
                onChange: (e) => setFilters((prev) => ({ ...prev, sortBy: e.target.value })),
                className: "px-4 py-2.5 rounded-xl glass-input text-sm appearance-none cursor-pointer",
                children: [
                  /* @__PURE__ */ jsx("option", { value: "newest", children: "Newest First" }),
                  /* @__PURE__ */ jsx("option", { value: "oldest", children: "Oldest First" }),
                  /* @__PURE__ */ jsx("option", { value: "highest", children: "Highest Rated" }),
                  /* @__PURE__ */ jsx("option", { value: "lowest", children: "Lowest Rated" })
                ]
              }
            )
          ] })
        ]
      }
    ),
    reviews.length === 0 ? /* @__PURE__ */ jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        className: "flex flex-col items-center justify-center py-16 px-6",
        children: [
          /* @__PURE__ */ jsx("div", { className: "w-14 h-14 rounded-2xl glass-subtle flex items-center justify-center mb-4", children: /* @__PURE__ */ jsx(FontAwesomeIcon, { icon: faInbox, className: "w-6 h-6 text-muted-foreground" }) }),
          /* @__PURE__ */ jsx("p", { className: "text-sm font-medium text-foreground mb-1", children: "No reviews found" }),
          /* @__PURE__ */ jsx("p", { className: "text-xs text-muted-foreground", children: "Reviews will appear here when users rate their tickets" })
        ]
      }
    ) : /* @__PURE__ */ jsx(
      motion.div,
      {
        variants: container,
        initial: "hidden",
        animate: "show",
        className: "space-y-4",
        children: reviews.map((review) => {
          const userData = userDisplayData[review.userId] || userDataService.getDefaultUserData(review.userId);
          const staffData = review.claimedBy ? userDisplayData[review.claimedBy] || userDataService.getDefaultUserData(review.claimedBy) : null;
          return /* @__PURE__ */ jsxs(
            motion.div,
            {
              variants: item,
              className: "glass-card-hover p-5",
              children: [
                /* @__PURE__ */ jsxs("div", { className: "flex flex-col sm:flex-row sm:items-start justify-between gap-4", children: [
                  /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-3", children: [
                    /* @__PURE__ */ jsx(
                      "img",
                      {
                        src: userData.avatar,
                        alt: userData.displayName,
                        className: "w-10 h-10 rounded-xl ring-2 ring-border/30 object-cover shrink-0"
                      }
                    ),
                    /* @__PURE__ */ jsxs("div", { className: "min-w-0", children: [
                      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
                        /* @__PURE__ */ jsx("span", { className: "text-sm font-semibold text-foreground", children: userData.displayName }),
                        /* @__PURE__ */ jsxs(
                          Link,
                          {
                            to: `/tickets/${review.ticketId}/transcript`,
                            className: "text-xs font-mono text-primary hover:text-primary/80 transition-colors",
                            children: [
                              "#",
                              review.ticketId
                            ]
                          }
                        ),
                        /* @__PURE__ */ jsx("span", { className: "inline-flex items-center px-2 py-0.5 rounded-lg glass-subtle text-xs font-medium text-muted-foreground", children: review.typeName })
                      ] }),
                      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 mt-1", children: [
                        review.ratingValue !== null && /* @__PURE__ */ jsx(StarRating, { value: review.ratingValue }),
                        review.ratingValue !== null && /* @__PURE__ */ jsxs("span", { className: "text-xs font-medium text-muted-foreground", children: [
                          review.ratingValue,
                          "/5"
                        ] })
                      ] })
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 text-xs text-muted-foreground shrink-0", children: [
                    staffData && /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
                      /* @__PURE__ */ jsx(
                        "img",
                        {
                          src: staffData.avatar,
                          alt: staffData.displayName,
                          className: "w-5 h-5 rounded-md ring-1 ring-border/30 object-cover"
                        }
                      ),
                      /* @__PURE__ */ jsx("span", { children: staffData.displayName })
                    ] }),
                    /* @__PURE__ */ jsx("span", { className: "font-mono", children: review.closedAt })
                  ] })
                ] }),
                review.reviewQuestions.length > 0 && /* @__PURE__ */ jsx("div", { className: "mt-4 flex flex-wrap gap-2", children: review.reviewQuestions.map((q) => /* @__PURE__ */ jsxs(
                  "div",
                  {
                    className: "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass-subtle text-xs",
                    children: [
                      q.emoji && /* @__PURE__ */ jsx("span", { children: q.emoji }),
                      /* @__PURE__ */ jsxs("span", { className: "text-muted-foreground", children: [
                        q.label,
                        ":"
                      ] }),
                      /* @__PURE__ */ jsxs("span", { className: "font-medium text-foreground", children: [
                        q.value,
                        "/5"
                      ] })
                    ]
                  },
                  q.id
                )) }),
                review.feedback && /* @__PURE__ */ jsxs("div", { className: "mt-4 flex gap-3 p-3 rounded-xl glass-subtle", children: [
                  /* @__PURE__ */ jsx(FontAwesomeIcon, { icon: faQuoteLeft, className: "w-4 h-4 text-primary/40 shrink-0 mt-0.5" }),
                  /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: review.feedback })
                ] })
              ]
            },
            review.ticketId
          );
        })
      }
    ),
    pagination.pages > 1 && /* @__PURE__ */ jsxs(
      motion.div,
      {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        className: "flex items-center justify-between pt-2",
        children: [
          /* @__PURE__ */ jsxs("p", { className: "text-xs text-muted-foreground", children: [
            "Showing ",
            (pagination.page - 1) * 20 + 1,
            "-",
            Math.min(pagination.page * 20, pagination.total),
            " of ",
            pagination.total
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(
              "button",
              {
                onClick: () => handlePageChange(pagination.page - 1),
                disabled: pagination.page <= 1,
                className: "p-2 rounded-lg glass-button text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed",
                children: /* @__PURE__ */ jsx(FontAwesomeIcon, { icon: faChevronLeft, className: "w-3 h-3" })
              }
            ),
            Array.from({ length: Math.min(pagination.pages, 5) }, (_, i) => {
              let pageNum;
              if (pagination.pages <= 5) {
                pageNum = i + 1;
              } else if (pagination.page <= 3) {
                pageNum = i + 1;
              } else if (pagination.page >= pagination.pages - 2) {
                pageNum = pagination.pages - 4 + i;
              } else {
                pageNum = pagination.page - 2 + i;
              }
              return /* @__PURE__ */ jsx(
                "button",
                {
                  onClick: () => handlePageChange(pageNum),
                  className: `w-8 h-8 rounded-lg text-xs font-medium transition-all duration-200 ${pageNum === pagination.page ? "bg-primary/20 text-primary" : "glass-button text-muted-foreground hover:text-foreground"}`,
                  children: pageNum
                },
                pageNum
              );
            }),
            /* @__PURE__ */ jsx(
              "button",
              {
                onClick: () => handlePageChange(pagination.page + 1),
                disabled: pagination.page >= pagination.pages,
                className: "p-2 rounded-lg glass-button text-muted-foreground hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed",
                children: /* @__PURE__ */ jsx(FontAwesomeIcon, { icon: faChevronRight, className: "w-3 h-3" })
              }
            )
          ] })
        ]
      }
    )
  ] });
}
export {
  ReviewsPage as default
};
