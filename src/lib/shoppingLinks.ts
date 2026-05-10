/** Outbound search links — demo only, no affiliate API */
export function shoppingSearchUrls(keyword: string) {
  const q = encodeURIComponent(keyword.trim());
  return {
    taobao: `https://s.taobao.com/search?q=${q}`,
    jd: `https://search.jd.com/Search?keyword=${q}&enc=utf-8`,
    pdd: `https://mobile.yangkeduo.com/search_result.html?search_key=${q}`,
    amazon: `https://www.amazon.cn/s?k=${q}`,
  };
}
