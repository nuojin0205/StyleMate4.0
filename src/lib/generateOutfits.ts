import type {
  OutfitLook,
  SceneChoice,
  StyleChoice,
  WardrobeItem,
} from "../types";
import type { MockWeather } from "../mock/weather";

function pick<T>(arr: T[], i: number): T {
  return arr[i % arr.length];
}

function idsForCategory(items: WardrobeItem[], cat: WardrobeItem["category"]): string[] {
  return items.filter((x) => x.category === cat).map((x) => x.id);
}

/** Demo-only outfit synthesis from wardrobe + context — not real AI */
export function generateThreeLooks(
  wardrobe: WardrobeItem[],
  style: StyleChoice,
  scene: SceneChoice,
  weather: MockWeather,
): OutfitLook[] {
  const tops = idsForCategory(wardrobe, "top");
  const bottoms = idsForCategory(wardrobe, "bottom");
  const outers = idsForCategory(wardrobe, "outer");
  const shoes = idsForCategory(wardrobe, "shoes");

  const styleLabel =
    style === "any"
      ? "日常"
      : style === "casual"
        ? "休闲"
        : style === "gentle"
          ? "温柔"
          : style === "formal"
            ? "正式"
            : style === "fitness"
              ? "运动"
              : "气质";

  const sceneLabel =
    scene === "any"
      ? "通用"
      : scene === "class"
        ? "上课"
        : scene === "work"
          ? "上班"
          : scene === "date"
            ? "约会"
            : scene === "outdoor"
              ? "户外"
              : scene === "weekend"
                ? "周末"
                : "家庭";

  const cool = weather.tempCurrent <= 16 || weather.condition.includes("雨");
  const used1: string[] = [];
  if (tops[0]) used1.push(tops[0]);
  if (bottoms[0]) used1.push(bottoms[0]);
  if (cool && outers[0]) used1.push(outers[0]);
  if (shoes[0]) used1.push(shoes[0]);

  const used2: string[] = [];
  if (tops[1] ?? tops[0]) used2.push(tops[1] ?? tops[0]!);
  if (bottoms[1] ?? bottoms[0]) used2.push(bottoms[1] ?? bottoms[0]!);
  if (outers[1] ?? outers[0]) used2.push(outers[1] ?? outers[0]!);
  if (shoes[1] ?? shoes[0]) used2.push(shoes[1] ?? shoes[0]!);

  const used3: string[] = [];
  if (tops[2] ?? tops[0]) used3.push(tops[2] ?? tops[0]!);
  if (bottoms[2] ?? bottoms[0]) used3.push(bottoms[2] ?? bottoms[0]!);
  if (shoes[2] ?? shoes[0]) used3.push(shoes[2] ?? shoes[0]!);

  const palette = [
    { top: "#F5F0E8", bottom: "#6B8EAD", outer: "#C4A882", shoe: "#5C4033" },
    { top: "#E8DED4", bottom: "#2F2A26", outer: "#8B6F52", shoe: "#3D3229" },
    { top: "#D8C3A5", bottom: "#FAF7F2", outer: "#7C7168", shoe: "#C98F8F" },
  ];

  const look1: OutfitLook = {
    id: "look-1",
    title: `Look 1：稳妥实穿 · ${styleLabel}`,
    usedItemIds: used1,
    missingPieces:
      used1.length >= 3
        ? []
        : ["燕麦色腰带（可选）", cool ? "轻薄围巾" : "帆布托特包"].filter(Boolean),
    reason: `今日${weather.city}${weather.tempCurrent}℃，${weather.condition}，降水概率${weather.rainChance}%。这套侧重实穿与温差应对，适合${sceneLabel}场景下的${styleLabel}表达。`,
    weatherNote: cool
      ? "气温偏凉，叠穿与外套长度覆盖臀部更易保暖。"
      : "轻薄上衣 + 透气下装更契合当前温度与湿度。",
    sceneNote: `${sceneLabel}场景下保持整洁轮廓与行动便利；避免过度拖沓的裤脚与鞋履。`,
    bodyNote:
      "若想显高，可提高腰线并将上衣前摆收入裤腰；风衣长度建议在膝盖上下以保持比例。",
    preview: {
      topColor: palette[0].top,
      bottomColor: palette[0].bottom,
      outerColor: outers.length ? palette[0].outer : undefined,
      shoeColor: palette[0].shoe,
      silhouette: "layered",
    },
  };

  const look2: OutfitLook = {
    id: "look-2",
    title: `Look 2：贴合偏好 · ${styleLabel}微调`,
    usedItemIds: used2,
    missingPieces:
      used2.length >= 4 ? ["细项链 / 小耳环（点缀）"] : ["米色乐福鞋", "托特包"],
    reason: `在通用适配基础上偏向你衣橱里更常出现的色系与版型组合，适合重复穿搭建立个人签名感。`,
    weatherNote: `${weather.condition}天气下注意鞋履防滑与外套防风；紫外线${weather.uv}，户外可备轻薄遮挡。`,
    sceneNote: `结合${sceneLabel}的得体度：柔和配色与简洁线条更安全。`,
    bodyNote: "若偏好显瘦，可选择直筒或微阔腿下装平衡胯宽视觉。",
    preview: {
      topColor: palette[1].top,
      bottomColor: palette[1].bottom,
      outerColor: palette[1].outer,
      shoeColor: palette[1].shoe,
      silhouette: "straight",
    },
  };

  const look3: OutfitLook = {
    id: "look-3",
    title: `Look 3：灵感延伸 · 时髦感`,
    usedItemIds: used3,
    missingPieces: ["仿皮革短款夹克（相似款）", "金属扣腰带"],
    reason: `参考当季流行的层次感与材质对比，用衣橱基础款打底，点缀一两件风格单品即可提升完成度。`,
    weatherNote:
      weather.rainChance > 40
        ? "降水概率偏高，避免麂皮与拖地裤；优选易打理面料。"
        : "当前风力为微风，轻薄裙装亦可，但户外长时间步行建议裤装更省心。",
    sceneNote: `${sceneLabel}下可用配饰增强精致度，避免夸张廓形抢戏。`,
    bodyNote: "若想遮胯，外搭长度可盖过臀部；内搭保持利落领口。",
    preview: {
      topColor: palette[2].top,
      bottomColor: palette[2].bottom,
      outerColor: palette[2].outer,
      shoeColor: palette[2].shoe,
      silhouette: pick<OutfitLook["preview"]["silhouette"]>(
        ["straight", "a-line", "layered"],
        wardrobe.length,
      ),
    },
  };

  if (wardrobe.length === 0) {
    return [look1, look2, look3].map((l, idx) => ({
      ...l,
      usedItemIds: [],
      missingPieces: [
        "请在衣橱中上传上衣、下装、鞋履",
        "燕麦色风衣（示例缺失单品）",
        "棕色乐福鞋（示例缺失单品）",
      ].slice(0, 2 + idx),
      reason:
        "衣橱暂无单品记录，以下为示意搭配结构。上传衣物后将基于真实衣橱生成方案。",
    }));
  }

  return [look1, look2, look3];
}
