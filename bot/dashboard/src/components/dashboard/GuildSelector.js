import { jsx, jsxs } from "react/jsx-runtime";
import { useState, useRef, useEffect } from "react";
import { useGuild } from "../../contexts/GuildContext";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown, faCheck, faServer } from "@fortawesome/free-solid-svg-icons";
import { motion, AnimatePresence } from "framer-motion";
function GuildSelector({ collapsed = false }) {
  const { guilds, activeGuild, activeGuildId, loading, switchGuild } = useGuild();
  const [isOpen, setIsOpen] = useState(false);
  const [switching, setSwitching] = useState(false);
  const dropdownRef = useRef(null);
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  const handleSelect = async (guildId) => {
    if (guildId === activeGuildId || switching) return;
    setSwitching(true);
    try {
      await switchGuild(guildId);
      setIsOpen(false);
      window.location.reload();
    } catch (e) {
      console.error("[GuildSelector] Switch failed:", e);
    } finally {
      setSwitching(false);
    }
  };
  if (loading) {
    return /* @__PURE__ */ jsx("div", { className: "mx-2 mb-2", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-secondary/30 animate-pulse", children: [
      /* @__PURE__ */ jsx("div", { className: "w-7 h-7 rounded-lg bg-secondary/50" }),
      !collapsed && /* @__PURE__ */ jsx("div", { className: "h-3.5 w-24 bg-secondary/50 rounded-md" })
    ] }) });
  }
  if (guilds.length <= 1) return null;
  if (collapsed) {
    return /* @__PURE__ */ jsxs("div", { className: "relative mx-2 mb-2", ref: dropdownRef, children: [
      /* @__PURE__ */ jsx(
        "button",
        {
          onClick: () => setIsOpen(!isOpen),
          className: "w-full flex items-center justify-center p-2.5 rounded-xl bg-secondary/30 border border-border/30 hover:bg-secondary/50 transition-all duration-200",
          children: activeGuild?.icon ? /* @__PURE__ */ jsx("img", { src: activeGuild.icon, alt: "", className: "w-7 h-7 rounded-lg object-cover" }) : /* @__PURE__ */ jsx("div", { className: "w-7 h-7 rounded-lg bg-secondary/50 flex items-center justify-center", children: /* @__PURE__ */ jsx(FontAwesomeIcon, { icon: faServer, className: "w-3 h-3 text-muted-foreground" }) })
        }
      ),
      /* @__PURE__ */ jsx(AnimatePresence, { children: isOpen && /* @__PURE__ */ jsx(
        motion.div,
        {
          initial: { opacity: 0, x: -5 },
          animate: { opacity: 1, x: 0 },
          exit: { opacity: 0, x: -5 },
          transition: { duration: 0.15 },
          className: "absolute left-full top-0 ml-3 z-50 w-56",
          children: /* @__PURE__ */ jsx("div", { className: "bg-card border border-border/30 rounded-xl overflow-hidden py-1", children: guilds.map((guild) => /* @__PURE__ */ jsxs(
            "button",
            {
              onClick: () => handleSelect(guild.id),
              disabled: switching,
              className: `w-full flex items-center gap-2.5 px-3 py-2 text-left transition-all duration-200 ${guild.id === activeGuildId ? "bg-primary/10 text-foreground" : "text-muted-foreground hover:text-foreground hover:bg-secondary/40"} ${switching ? "opacity-50 cursor-wait" : ""}`,
              children: [
                guild.icon ? /* @__PURE__ */ jsx("img", { src: guild.icon, alt: "", className: "w-6 h-6 rounded-md object-cover shrink-0" }) : /* @__PURE__ */ jsx("div", { className: "w-6 h-6 rounded-md bg-secondary/50 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsx("span", { className: "text-[10px] font-bold", children: guild.name.charAt(0) }) }),
                /* @__PURE__ */ jsx("span", { className: "text-xs font-medium truncate flex-1", children: guild.name }),
                guild.id === activeGuildId && /* @__PURE__ */ jsx(FontAwesomeIcon, { icon: faCheck, className: "w-3 h-3 text-primary shrink-0" })
              ]
            },
            guild.id
          )) })
        }
      ) })
    ] });
  }
  return /* @__PURE__ */ jsxs("div", { className: "relative mx-2 mb-2", ref: dropdownRef, children: [
    /* @__PURE__ */ jsxs(
      "button",
      {
        onClick: () => setIsOpen(!isOpen),
        className: `w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-secondary/30 border border-border/30 hover:bg-secondary/50 transition-all duration-200 ${switching ? "opacity-50 cursor-wait" : ""}`,
        disabled: switching,
        children: [
          activeGuild?.icon ? /* @__PURE__ */ jsx("img", { src: activeGuild.icon, alt: "", className: "w-7 h-7 rounded-lg object-cover shrink-0" }) : /* @__PURE__ */ jsx("div", { className: "w-7 h-7 rounded-lg bg-secondary/50 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsx(FontAwesomeIcon, { icon: faServer, className: "w-3 h-3 text-muted-foreground" }) }),
          /* @__PURE__ */ jsx("span", { className: "text-xs font-medium text-foreground truncate flex-1 text-left", children: activeGuild?.name || "Select Server" }),
          /* @__PURE__ */ jsx(
            FontAwesomeIcon,
            {
              icon: faChevronDown,
              className: `w-3 h-3 text-muted-foreground transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ jsx(AnimatePresence, { children: isOpen && /* @__PURE__ */ jsx(
      motion.div,
      {
        initial: { opacity: 0, y: -5, scale: 0.98 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: -5, scale: 0.98 },
        transition: { duration: 0.15 },
        className: "absolute left-0 right-0 top-full mt-1.5 z-50",
        children: /* @__PURE__ */ jsx("div", { className: "bg-card border border-border/30 rounded-xl overflow-hidden py-1 max-h-64 overflow-y-auto", children: guilds.map((guild) => /* @__PURE__ */ jsxs(
          "button",
          {
            onClick: () => handleSelect(guild.id),
            disabled: switching,
            className: `w-full flex items-center gap-2.5 px-3 py-2.5 text-left transition-all duration-200 ${guild.id === activeGuildId ? "bg-primary/10 text-foreground" : "text-muted-foreground hover:text-foreground hover:bg-secondary/40"} ${switching ? "opacity-50 cursor-wait" : ""}`,
            children: [
              guild.icon ? /* @__PURE__ */ jsx("img", { src: guild.icon, alt: "", className: "w-7 h-7 rounded-lg object-cover shrink-0" }) : /* @__PURE__ */ jsx("div", { className: "w-7 h-7 rounded-lg bg-secondary/50 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsx("span", { className: "text-xs font-bold", children: guild.name.charAt(0) }) }),
              /* @__PURE__ */ jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsx("span", { className: "text-xs font-medium truncate block", children: guild.name }),
                /* @__PURE__ */ jsxs("span", { className: "text-[10px] text-muted-foreground/60", children: [
                  guild.memberCount.toLocaleString(),
                  " members"
                ] })
              ] }),
              guild.id === activeGuildId && /* @__PURE__ */ jsx(FontAwesomeIcon, { icon: faCheck, className: "w-3 h-3 text-primary shrink-0" })
            ]
          },
          guild.id
        )) })
      }
    ) })
  ] });
}
export {
  GuildSelector as default
};
