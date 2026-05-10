import { useMemo, useState } from "react";
import { BottomNav } from "./components/BottomNav";
import type { TabId, WardrobeItem } from "./types";
import { Daily } from "./pages/Daily";
import { Wardrobe } from "./pages/Wardrobe";
import { Inspiration } from "./pages/Inspiration";
import { loadWardrobe } from "./lib/storage";

export default function App() {
  const [tab, setTab] = useState<TabId>("daily");
  const [wardrobe, setWardrobe] = useState<WardrobeItem[]>(() => loadWardrobe());

  const activeWardrobe = useMemo(
    () => wardrobe.filter((w) => !w.excludeFromRecommend),
    [wardrobe],
  );

  return (
    <div className="app-shell">
      <main className="app-main">
        {tab === "daily" && <Daily wardrobe={activeWardrobe} />}
        {tab === "wardrobe" && <Wardrobe items={wardrobe} onChange={setWardrobe} />}
        {tab === "inspiration" && <Inspiration />}
      </main>
      <BottomNav active={tab} onChange={setTab} />
    </div>
  );
}
