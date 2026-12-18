import { jsx } from "react/jsx-runtime";
import { createContext, useContext, useState, useEffect, useCallback } from "react";
import api from "../lib/api/axios";
const GuildContext = createContext({
  guilds: [],
  activeGuild: null,
  activeGuildId: null,
  loading: true,
  switchGuild: async () => {
  },
  refreshGuilds: async () => {
  }
});
function GuildProvider({ children }) {
  const [guilds, setGuilds] = useState([]);
  const [activeGuildId, setActiveGuildId] = useState(null);
  const [loading, setLoading] = useState(true);
  const fetchGuilds = useCallback(async () => {
    try {
      const res = await api.get("/guilds");
      setGuilds(res.data.guilds || []);
      setActiveGuildId(res.data.activeGuildId || null);
    } catch (e) {
      console.error("[GuildContext] Failed to fetch guilds:", e);
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    fetchGuilds();
  }, [fetchGuilds]);
  const switchGuild = useCallback(async (guildId) => {
    try {
      const res = await api.post("/guilds/select", { guildId });
      if (res.data.success) {
        setActiveGuildId(guildId);
        window.dispatchEvent(new CustomEvent("guild-changed", { detail: { guildId } }));
      }
    } catch (e) {
      console.error("[GuildContext] Failed to switch guild:", e);
      throw e;
    }
  }, []);
  const activeGuild = guilds.find((g) => g.id === activeGuildId) || null;
  return /* @__PURE__ */ jsx(GuildContext.Provider, { value: {
    guilds,
    activeGuild,
    activeGuildId,
    loading,
    switchGuild,
    refreshGuilds: fetchGuilds
  }, children });
}
function useGuild() {
  return useContext(GuildContext);
}
var stdin_default = GuildContext;
export {
  GuildProvider,
  stdin_default as default,
  useGuild
};
