import { useRef, useState } from "react";
import type { WardrobeCategory, WardrobeItem } from "../types";
import { saveWardrobe } from "../lib/storage";

const CATEGORIES: { id: WardrobeCategory; label: string }[] = [
  { id: "top", label: "上衣" },
  { id: "bottom", label: "裤子" },
  { id: "dress", label: "裙子" },
  { id: "outer", label: "外套" },
  { id: "shoes", label: "鞋子" },
  { id: "bag", label: "包" },
  { id: "accessory", label: "配饰" },
];

function uid() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

type Props = {
  items: WardrobeItem[];
  onChange: (items: WardrobeItem[]) => void;
};

export function Wardrobe({ items, onChange }: Props) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

  function persist(next: WardrobeItem[]) {
    onChange(next);
    saveWardrobe(next);
  }

  async function onPickFiles(files: FileList | null) {
    if (!files?.length) return;
    const list = Array.from(files).filter((f) => f.type.startsWith("image/"));
    const loaded = await Promise.all(
      list.map(
        (file) =>
          new Promise<{ url: string; name: string }>((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () =>
              resolve({
                url: typeof reader.result === "string" ? reader.result : "",
                name: file.name.replace(/\.[^/.]+$/, "") || "",
              });
            reader.onerror = () => reject(reader.error);
            reader.readAsDataURL(file);
          }),
      ),
    );
    const additions: WardrobeItem[] = loaded.map((l, i) => ({
      id: uid(),
      imageUrl: l.url,
      name: l.name || `单品 ${items.length + i + 1}`,
      category: "top",
      color: "",
      styleTags: [],
      seasons: ["春", "秋"],
      frequency: "often",
    }));
    persist([...items, ...additions]);
  }

  function update(id: string, patch: Partial<WardrobeItem>) {
    persist(items.map((it) => (it.id === id ? { ...it, ...patch } : it)));
  }

  function remove(id: string) {
    persist(items.filter((it) => it.id !== id));
    setEditingId(null);
  }

  const editItem = items.find((x) => x.id === editingId);

  return (
    <div className="page wardrobe-page">
      <header className="page-header">
        <h1 className="page-title">StyleMate</h1>
        <p className="page-sub">电子衣橱 · Wardrobe</p>
      </header>

      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        multiple
        className="visually-hidden"
        onChange={(e) => {
          onPickFiles(e.target.files);
          e.target.value = "";
        }}
      />

      <div className="wardrobe-actions">
        <button type="button" className="btn btn-primary btn-block" onClick={() => fileRef.current?.click()}>
          上传衣服照片
        </button>
        <p className="muted tiny center">支持拍照或相册多选；数据保存在本机浏览器 Demo 环境。</p>
      </div>

      <section className="wardrobe-grid">
        {items.length === 0 && (
          <div className="empty-card card">
            <p>还没有衣物，上传几张照片建立你的衣橱。</p>
          </div>
        )}
        {items.map((it) => (
          <article key={it.id} className="card wardrobe-card">
            <div className="wardrobe-card__img-wrap">
              <img src={it.imageUrl} alt="" className="wardrobe-card__img" />
            </div>
            <div className="wardrobe-card__body">
              <h3 className="wardrobe-card__name">{it.name || "未命名"}</h3>
              <p className="wardrobe-card__meta muted tiny">
                {CATEGORIES.find((c) => c.id === it.category)?.label ?? it.category}
                {it.color ? ` · ${it.color}` : ""}
              </p>
              <div className="wardrobe-card__tags">
                {it.styleTags.slice(0, 3).map((t) => (
                  <span key={t} className="pill">
                    {t}
                  </span>
                ))}
              </div>
              <div className="wardrobe-card__actions">
                <button type="button" className="btn-text" onClick={() => setEditingId(it.id)}>
                  编辑
                </button>
                <button type="button" className="btn-text danger" onClick={() => remove(it.id)}>
                  删除
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>

      {editItem && (
        <div
          className="sheet-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-item-title"
          onClick={() => setEditingId(null)}
        >
          <div className="sheet sheet--wide" onClick={(e) => e.stopPropagation()}>
            <h2 id="edit-item-title" className="sheet__title">
              编辑衣物
            </h2>
            <div className="form-grid">
              <label className="full">
                名称
                <input
                  value={editItem.name}
                  onChange={(e) => update(editItem.id, { name: e.target.value })}
                />
              </label>
              <label>
                类别
                <select
                  value={editItem.category}
                  onChange={(e) =>
                    update(editItem.id, { category: e.target.value as WardrobeCategory })
                  }
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                颜色
                <input
                  value={editItem.color}
                  onChange={(e) => update(editItem.id, { color: e.target.value })}
                  placeholder="例如 米白"
                />
              </label>
              <label className="full">
                风格标签（逗号分隔）
                <input
                  value={editItem.styleTags.join(", ")}
                  onChange={(e) =>
                    update(editItem.id, {
                      styleTags: e.target.value
                        .split(/[,，]/)
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  placeholder="休闲, 温柔"
                />
              </label>
              <label className="full">
                适合季节（逗号分隔）
                <input
                  value={editItem.seasons.join(", ")}
                  onChange={(e) =>
                    update(editItem.id, {
                      seasons: e.target.value
                        .split(/[,，]/)
                        .map((s) => s.trim())
                        .filter(Boolean),
                    })
                  }
                  placeholder="春, 夏, 秋, 冬"
                />
              </label>
              <label>
                适合温度
                <input
                  value={editItem.tempRange ?? ""}
                  onChange={(e) => update(editItem.id, { tempRange: e.target.value || undefined })}
                  placeholder="10–20℃"
                />
              </label>
              <label>
                穿着频率
                <select
                  value={editItem.frequency}
                  onChange={(e) =>
                    update(editItem.id, {
                      frequency: e.target.value as WardrobeItem["frequency"],
                    })
                  }
                >
                  <option value="often">常穿</option>
                  <option value="sometimes">偶尔</option>
                  <option value="rare">很少</option>
                </select>
              </label>
              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={editItem.excludeFromRecommend ?? false}
                  onChange={(e) =>
                    update(editItem.id, { excludeFromRecommend: e.target.checked })
                  }
                />
                不想被推荐
              </label>
            </div>
            <div className="sheet__actions">
              <button type="button" className="btn btn-secondary" onClick={() => setEditingId(null)}>
                关闭
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
