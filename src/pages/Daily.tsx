import { useMemo, useState } from "react";
import type { BodyMeasurements, OutfitLook, SceneChoice, StyleChoice, WardrobeItem } from "../types";
import { getMockWeather } from "../mock/weather";
import { generateThreeLooks } from "../lib/generateOutfits";
import { HeadlessPreview } from "../components/HeadlessPreview";
import { incrementRatingSubmissions, loadBody, saveBody } from "../lib/storage";

function hasAnyBody(b: BodyMeasurements): boolean {
  const nums = [
    b.heightCm,
    b.weightKg,
    b.bustCm,
    b.waistCm,
    b.hipCm,
    b.shoulderCm,
    b.legLengthCm,
  ];
  if (nums.some((n) => n !== undefined && !Number.isNaN(n))) return true;
  if (b.size) return true;
  if (b.bodyPreference && b.bodyPreference.length > 0) return true;
  return false;
}
import { shoppingSearchUrls } from "../lib/shoppingLinks";

const STYLES: { id: StyleChoice; en: string }[] = [
  { id: "any", en: "Any" },
  { id: "casual", en: "Casual" },
  { id: "gentle", en: "Gentle" },
  { id: "formal", en: "Formal" },
  { id: "fitness", en: "Fitness" },
  { id: "elegant", en: "Elegant" },
];

const SCENES: { id: SceneChoice; en: string }[] = [
  { id: "any", en: "Any" },
  { id: "class", en: "Class" },
  { id: "work", en: "Work" },
  { id: "date", en: "Date" },
  { id: "outdoor", en: "Outdoor" },
  { id: "weekend", en: "Weekend" },
  { id: "family", en: "Family" },
];

type Props = {
  wardrobe: WardrobeItem[];
};

export function Daily({ wardrobe }: Props) {
  const weather = useMemo(() => getMockWeather(), []);
  const [style, setStyle] = useState<StyleChoice>("any");
  const [scene, setScene] = useState<SceneChoice>("any");
  const [bodyOpen, setBodyOpen] = useState(false);
  const [bodyDraft, setBodyDraft] = useState<BodyMeasurements>(() => loadBody());
  const [hasBodyProfile, setHasBodyProfile] = useState(() => hasAnyBody(loadBody()));
  const [looks, setLooks] = useState<OutfitLook[] | null>(null);
  const [scores, setScores] = useState<Record<string, number>>({});
  const [feedback, setFeedback] = useState<string | null>(null);

  const itemMap = useMemo(() => {
    const m = new Map<string, WardrobeItem>();
    wardrobe.forEach((w) => m.set(w.id, w));
    return m;
  }, [wardrobe]);

  function generate() {
    setLooks(generateThreeLooks(wardrobe, style, scene, weather));
    setScores({});
    setFeedback(null);
  }

  function saveBodyAndClose() {
    saveBody(bodyDraft);
    setHasBodyProfile(hasAnyBody(bodyDraft));
    setBodyOpen(false);
  }

  function submitRatings() {
    if (!looks?.length) return;
    const missing = looks.filter((l) => scores[l.id] === undefined);
    if (missing.length > 0) {
      setFeedback("请为每套穿搭打分后再提交。");
      return;
    }
    incrementRatingSubmissions();
    setFeedback(
      "已记录你的偏好，StyleMate 会减少类似低分搭配，并优先推荐你更喜欢的风格。",
    );
  }

  return (
    <div className="page daily-page">
      <header className="page-header">
        <h1 className="page-title">StyleMate</h1>
        <p className="page-sub">今日穿搭 · Daily</p>
      </header>

      <section className="card weather-card">
        <div className="weather-card__top">
          <span className="weather-card__city">{weather.city}</span>
          <span className="weather-card__temp">{weather.tempCurrent}℃</span>
        </div>
        <p className="weather-card__cond">{weather.condition}</p>
        <dl className="weather-grid">
          <div>
            <dt>最高 / 最低</dt>
            <dd>
              {weather.tempHigh}℃ / {weather.tempLow}℃
            </dd>
          </div>
          <div>
            <dt>降水概率</dt>
            <dd>{weather.rainChance}%</dd>
          </div>
          <div>
            <dt>风力</dt>
            <dd>{weather.wind}</dd>
          </div>
          <div>
            <dt>湿度</dt>
            <dd>{weather.humidity}%</dd>
          </div>
          <div>
            <dt>紫外线</dt>
            <dd>{weather.uv}</dd>
          </div>
        </dl>
        <p className="muted tiny">天气数据为 Demo 模拟，接入 API 后将自动刷新。</p>
      </section>

      <section className="section-block">
        <h2 className="section-title">今日穿搭风格</h2>
        <div className="chip-row">
          {STYLES.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`chip ${style === s.id ? "chip--on" : ""}`}
              onClick={() => setStyle(s.id)}
            >
              {s.en}
            </button>
          ))}
        </div>
      </section>

      <section className="section-block">
        <h2 className="section-title">今日场景</h2>
        <div className="chip-row">
          {SCENES.map((s) => (
            <button
              key={s.id}
              type="button"
              className={`chip ${scene === s.id ? "chip--on" : ""}`}
              onClick={() => setScene(s.id)}
            >
              {s.en}
            </button>
          ))}
        </div>
      </section>

      <button
        type="button"
        className="btn btn-secondary btn-block"
        onClick={() => {
          setBodyDraft(loadBody());
          setBodyOpen(true);
        }}
      >
        填写我的三维 · Body Measurements
      </button>
      {hasBodyProfile && (
        <p className="muted tiny center">已保存身材数据，可随时修改或清空。</p>
      )}

      <button type="button" className="btn btn-primary btn-block mt-md" onClick={generate}>
        生成今日搭配
      </button>

      {looks && (
        <section className="looks-section mt-lg">
          <h2 className="section-title">今日 3 套推荐</h2>
          {looks.map((look, idx) => (
            <article key={look.id} className={`card look-card look-card--${idx + 1}`}>
              <div className="look-card__head">
                <span className="look-badge">{idx + 1}</span>
                <h3 className="look-card__title">{look.title}</h3>
              </div>

              <HeadlessPreview preview={look.preview} label={`${look.title} 预览`} />

              <div className="look-meta">
                <h4 className="look-meta__label">用到的衣橱单品</h4>
                <ul className="look-list">
                  {look.usedItemIds.length === 0 && <li className="muted">暂无匹配衣橱单品</li>}
                  {look.usedItemIds.map((id) => {
                    const it = itemMap.get(id);
                    return (
                      <li key={id}>
                        {it ? `${it.name} · ${it.color}` : id}
                      </li>
                    );
                  })}
                </ul>
                {look.missingPieces.length > 0 && (
                  <>
                    <h4 className="look-meta__label">缺失或相似款</h4>
                    <ul className="look-list">
                      {look.missingPieces.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </>
                )}
              </div>

              <div className="look-notes">
                <p>
                  <strong>推荐理由</strong> {look.reason}
                </p>
                <p>
                  <strong>天气适配</strong> {look.weatherNote}
                </p>
                <p>
                  <strong>场景适配</strong> {look.sceneNote}
                </p>
                <p>
                  <strong>身材建议</strong> {look.bodyNote}
                </p>
              </div>

              <div className="similar-row">
                <span className="muted tiny">相似款搜索（示意关键词）</span>
                <div className="link-chips">
                  {(() => {
                    const urls = shoppingSearchUrls(
                      look.missingPieces[0] ?? `${look.title} 穿搭`,
                    );
                    const entries: { href: string; label: string }[] = [
                      { href: urls.taobao, label: "淘宝" },
                      { href: urls.jd, label: "京东" },
                      { href: urls.pdd, label: "拼多多" },
                      { href: urls.amazon, label: "亚马逊" },
                    ];
                    return entries.map((e) => (
                      <a
                        key={e.label}
                        href={e.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mini-link"
                      >
                        {e.label}
                      </a>
                    ));
                  })()}
                </div>
              </div>

              <div className="rating-block">
                <span className="rating-label">这套打分（0–5）</span>
                <div className="rating-row">
                  {[0, 1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      className={`rate-btn ${scores[look.id] === n ? "rate-btn--on" : ""}`}
                      onClick={() => setScores((prev) => ({ ...prev, [look.id]: n }))}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
            </article>
          ))}

          <button type="button" className="btn btn-primary btn-block" onClick={submitRatings}>
            提交评分
          </button>
          {feedback && <p className="feedback-banner">{feedback}</p>}
        </section>
      )}

      {bodyOpen && (
        <div
          className="sheet-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="body-sheet-title"
          onClick={() => setBodyOpen(false)}
        >
          <div className="sheet" onClick={(e) => e.stopPropagation()}>
            <h2 id="body-sheet-title" className="sheet__title">
              三维与身材信息
            </h2>
            <p className="muted small">
              以下信息仅用于穿搭适配与虚拟预览示意，不会公开展示。可随时修改或删除（清空字段并保存）。
            </p>
            <div className="form-grid">
              <label>
                身高 cm
                <input
                  type="number"
                  value={bodyDraft.heightCm ?? ""}
                  onChange={(e) =>
                    setBodyDraft((b) => ({
                      ...b,
                      heightCm: e.target.value ? Number(e.target.value) : undefined,
                    }))
                  }
                />
              </label>
              <label>
                体重 kg
                <input
                  type="number"
                  value={bodyDraft.weightKg ?? ""}
                  onChange={(e) =>
                    setBodyDraft((b) => ({
                      ...b,
                      weightKg: e.target.value ? Number(e.target.value) : undefined,
                    }))
                  }
                />
              </label>
              <label>
                胸围 cm
                <input
                  type="number"
                  value={bodyDraft.bustCm ?? ""}
                  onChange={(e) =>
                    setBodyDraft((b) => ({
                      ...b,
                      bustCm: e.target.value ? Number(e.target.value) : undefined,
                    }))
                  }
                />
              </label>
              <label>
                腰围 cm
                <input
                  type="number"
                  value={bodyDraft.waistCm ?? ""}
                  onChange={(e) =>
                    setBodyDraft((b) => ({
                      ...b,
                      waistCm: e.target.value ? Number(e.target.value) : undefined,
                    }))
                  }
                />
              </label>
              <label>
                臀围 cm
                <input
                  type="number"
                  value={bodyDraft.hipCm ?? ""}
                  onChange={(e) =>
                    setBodyDraft((b) => ({
                      ...b,
                      hipCm: e.target.value ? Number(e.target.value) : undefined,
                    }))
                  }
                />
              </label>
              <label>
                肩宽 cm
                <input
                  type="number"
                  value={bodyDraft.shoulderCm ?? ""}
                  onChange={(e) =>
                    setBodyDraft((b) => ({
                      ...b,
                      shoulderCm: e.target.value ? Number(e.target.value) : undefined,
                    }))
                  }
                />
              </label>
              <label>
                腿长 cm（选填）
                <input
                  type="number"
                  value={bodyDraft.legLengthCm ?? ""}
                  onChange={(e) =>
                    setBodyDraft((b) => ({
                      ...b,
                      legLengthCm: e.target.value ? Number(e.target.value) : undefined,
                    }))
                  }
                />
              </label>
              <label>
                常穿尺码
                <select
                  value={bodyDraft.size ?? ""}
                  onChange={(e) =>
                    setBodyDraft((b) => ({
                      ...b,
                      size: (e.target.value || undefined) as BodyMeasurements["size"],
                    }))
                  }
                >
                  <option value="">未选择</option>
                  <option value="S">S</option>
                  <option value="M">M</option>
                  <option value="L">L</option>
                  <option value="XL">XL</option>
                </select>
              </label>
            </div>
            <p className="muted small">身材修饰偏好（可多选）</p>
            <div className="chip-row">
              {["显高", "显瘦", "遮胯", "显腰线", "舒适优先"].map((tag) => {
                const set = new Set(bodyDraft.bodyPreference ?? []);
                const on = set.has(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    className={`chip ${on ? "chip--on" : ""}`}
                    onClick={() => {
                      const next = new Set(bodyDraft.bodyPreference ?? []);
                      if (next.has(tag)) next.delete(tag);
                      else next.add(tag);
                      setBodyDraft((b) => ({
                        ...b,
                        bodyPreference: [...next],
                      }));
                    }}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
            <div className="sheet__actions sheet__actions--spread">
              <button
                type="button"
                className="btn-text danger"
                onClick={() => {
                  setBodyDraft({});
                  saveBody({});
                  setHasBodyProfile(false);
                }}
              >
                清空身材数据
              </button>
              <div className="sheet__actions-inline">
                <button type="button" className="btn btn-secondary" onClick={() => setBodyOpen(false)}>
                  取消
                </button>
                <button type="button" className="btn btn-primary" onClick={saveBodyAndClose}>
                  保存
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
