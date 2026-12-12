export const UPDATE_CATEGORIES = [
  { value: "all", label: "All updates" },
  { value: "collection", label: "Collections" },
  { value: "feature", label: "Features" },
  { value: "fix", label: "Improvements & Fixes" },
];

export const updateLogEntries = [
  {
    id: "2026-12-12-jade-shadows",
    date: "2026-12-12",
    version: "v1.6.0",
    category: "collection",
    title: "Jade Shadows Collection & Update Log",
    summary:
      "Added Loid's 10th Arcane Dissolution pack alongside an in-app changelog modal so you can track new collections and calculator updates.",
    changes: [
      "Added the Jade Shadows Collection (9 Rare Rank 5 Arcanes: Arcane Battery, Arcane Ice Storm, Arcane Sculptor, Primary Compression, Secondary Cryogenic, Secondary Fortifier, Secondary Surge, Melee Afflictions, and Melee Assimilation).",
      "Configured equal 11.1% drop weights, 24 Vosfor dissolution yields, and market crawler support.",
      "Added this Update Log viewer in the header with category filters and unread indicators.",
    ],
    action: {
      label: "Inspect Jade Shadows",
      page: "collections",
      collectionId: "jade_shadows",
    },
  },
  {
    id: "2026-12-03-market-stability",
    date: "2026-12-03",
    version: "v1.5.2",
    category: "fix",
    title: "Market Data & Scheduler Hardening",
    summary:
      "Improved data pipeline reliability, UI edge-case handling, and Cloudflare Worker trigger security.",
    changes: [
      "Resolved market data parsing and UI edge cases when Arcanes have sparse or zero 48-hour sales.",
      "Enforced fail-closed authentication and timing-safe checks on the market refresh dispatcher.",
    ],
  },
  {
    id: "2026-10-24-perf-pagination",
    date: "2026-10-24",
    version: "v1.5.0",
    category: "feature",
    title: "Dissolver Pagination & Performance Overhaul",
    summary:
      "Faster initial page loads and smoother browsing through large Arcane dissolution tables.",
    changes: [
      "Added accessible 10-row pagination with semantic ellipsis navigation to the Dissolver results list.",
      "Self-hosted WOFF2 typography, inlined the static loading shell, and code-split secondary views.",
      "Delegated automated 2-hour market snapshots to the Cloudflare Worker cron scheduler.",
    ],
    action: {
      label: "Open Dissolver",
      page: "dissolver",
    },
  },
  {
    id: "2026-10-23-dissolver",
    date: "2026-10-23",
    version: "v1.4.0",
    category: "feature",
    title: "Arcane Dissolver Advisor",
    summary:
      "Compare selling duplicate Arcanes directly on Warframe Market against dissolving them into Vosfor for target packs.",
    changes: [
      "Launched the Dissolver view (#/dissolver) with independent Owned Rank and Target Pack Strategy controls.",
      "Implemented source-specific Vosfor yields (including 36 Vosfor for Pax Arcanes) and 10/21-copy max-rank normalization.",
      "Added partial-scan support, expandable profitable pack breakdowns, and clearable search inputs.",
    ],
    action: {
      label: "Try Dissolver",
      page: "dissolver",
    },
  },
  {
    id: "2026-10-21-collection-cards",
    date: "2026-10-21",
    version: "v1.3.0",
    category: "feature",
    title: "Redesigned Collection Cards & Selective Exclusion",
    summary:
      "Upgraded collection cards with live market metrics and added per-Arcane exclusion toggles.",
    changes: [
      "Added 48-hour sales volume and expected Platinum per pack dock metrics to every collection card.",
      "Added per-Arcane inclusion checkboxes so kept or illiquid drops contribute 0p without distorting drop rates.",
    ],
  },
];

export const LATEST_UPDATE_ID = updateLogEntries[0]?.id ?? "";
