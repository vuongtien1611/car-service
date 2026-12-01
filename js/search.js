/**
 * search.js — tìm kiếm tiếng Việt không phân biệt dấu, dùng chung cho ô gợi ý và trang tìm kiếm.
 */
const Search = {
  fold(s) {
    return String(s ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[đĐ]/g, "d").toLowerCase();
  },

  tokens(q) {
    return this.fold(q).split(/[\s,;]+/).filter(Boolean);
  },

  /** Mọi từ khóa phải xuất hiện; trường quan trọng được cộng điểm cao hơn */
  rank(list, query, fields) {
    const tokens = this.tokens(query);
    if (!tokens.length) return [];
    return list
      .map(item => {
        const weighted = fields(item).map(([text, weight]) => [" " + this.fold(text), weight]);
        let score = 0;
        for (const t of tokens) {
          let best = 0;
          for (const [text, w] of weighted) {
            if (text.includes(t)) best = Math.max(best, text.includes(" " + t) ? w * 2 : w);
          }
          if (!best) return null;
          score += best;
        }
        return { item, score };
      })
      .filter(Boolean)
      .sort((a, b) => b.score - a.score)
      .map(x => x.item);
  },

  products(q) {
    return this.rank(window.PRODUCTS_DATA || [], q, p => [
      [p.name, 6], [p.sku, 5], [p.brand, 4], [`${p.categoryName} ${p.subCategory}`, 3],
      [Object.values(p.specs || {}).join(" "), 2], [(p.fitment?.vehicles || []).join(" "), 1]
    ]);
  },

  services(q) {
    return this.rank(window.SERVICES_DATA || [], q, s => [[s.name, 5], [s.categoryName, 3], [s.shortDesc, 1]]);
  },

  articles(q) {
    return this.rank(window.NEWS_DATA || [], q, a => [[a.title, 5], [a.category || "", 2], [a.summary || a.excerpt || "", 1]]);
  },

  videos(q) {
    return this.rank(window.VIDEOS_DATA || [], q, v => [[v.title, 5], [v.badge, 2], [v.description, 1]]);
  }
};

window.Search = Search;
