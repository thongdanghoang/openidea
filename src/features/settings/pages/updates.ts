import { lazyPage } from "./lazyPage";
import type { PageSpec } from "./spec";

const UpdateVersionRow = lazyPage("general.updates", () => import("./UpdatesBody").then((m) => m.UpdateVersionRow));
const UpdateCheckRow = lazyPage("general.updates", () => import("./UpdatesBody").then((m) => m.UpdateCheckRow));

export const UPDATES_PAGE: PageSpec = {
  id: "general.updates",
  title: "Updates",
  order: 3,
  keywords: ["update", "upgrade", "version", "automatic", "GitHub"],
  sections: [
    {
      options: [
        {
          kind: "custom",
          label: "Current version",
          component: UpdateVersionRow,
        },
        {
          kind: "toggle",
          key: "general.autoCheckUpdates",
          label: "Check for updates automatically",
          hint: "At startup and every 4 hours while DanoIDEA runs. Each new version is announced once per session.",
        },
        {
          kind: "custom",
          label: "Last checked",
          keywords: ["Check Now"],
          component: UpdateCheckRow,
        },
        {
          kind: "toggle",
          key: "general.showWhatsNewAfterUpdate",
          label: "Show What's New after an update",
          hint: "Opens a page with the release notes when a new version starts. Help › What's New opens it any time.",
        },
      ],
    },
  ],
};
