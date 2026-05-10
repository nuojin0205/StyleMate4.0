import { MOCK_INSPIRATION } from "../mock/inspiration";
import { shoppingSearchUrls } from "../lib/shoppingLinks";

export function Inspiration() {
  return (
    <div className="page inspiration-page">
      <header className="page-header">
        <h1 className="page-title">StyleMate</h1>
        <p className="page-sub">穿搭灵感 · Inspiration</p>
      </header>

      <p className="muted small insp-intro">
        以下为 Demo 示意图灵与风格拆解；未使用第三方杂志原图。相似款入口为各站搜索页，关键词由搭配结构生成。
      </p>

      <div className="inspiration-stack">
        {MOCK_INSPIRATION.map((card) => {
          const urls = shoppingSearchUrls(card.searchKeyword);
          return (
            <article key={card.id} className="card insp-card">
              <div className="insp-card__visual" aria-hidden>
                <div className="insp-card__abstract" />
              </div>
              <h3 className="insp-card__title">{card.title}</h3>
              <p className="insp-card__source muted tiny">
                {card.sourceType === "editorial" ? "时尚媒体灵感（示意）" : "热门风格灵感"}
              </p>
              <div className="pill-row">
                {card.styleTags.map((t) => (
                  <span key={t} className="pill">
                    {t}
                  </span>
                ))}
              </div>
              <dl className="insp-dl">
                <div>
                  <dt>适合天气</dt>
                  <dd>{card.weatherText}</dd>
                </div>
                <div>
                  <dt>适合场景</dt>
                  <dd>{card.sceneText}</dd>
                </div>
                <div>
                  <dt>搭配结构</dt>
                  <dd>{card.structure}</dd>
                </div>
                <div>
                  <dt>日常复刻建议</dt>
                  <dd>{card.replicateTip}</dd>
                </div>
                <div>
                  <dt>衣橱匹配（示意）</dt>
                  <dd>{card.wardrobeMatch}</dd>
                </div>
                <div>
                  <dt>缺失单品</dt>
                  <dd>{card.missingItems}</dd>
                </div>
              </dl>
              <div className="similar-platforms">
                <span className="muted tiny">相似款搜索</span>
                <div className="link-chips">
                  <a className="mini-link" href={urls.taobao} target="_blank" rel="noopener noreferrer">
                    淘宝
                  </a>
                  <a className="mini-link" href={urls.jd} target="_blank" rel="noopener noreferrer">
                    京东
                  </a>
                  <a className="mini-link" href={urls.pdd} target="_blank" rel="noopener noreferrer">
                    拼多多
                  </a>
                  <a className="mini-link" href={urls.amazon} target="_blank" rel="noopener noreferrer">
                    亚马逊
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
