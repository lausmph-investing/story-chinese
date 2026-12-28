# 故事里的语文课

通过数学、物理、化学小故事学习中文的网站，部署在 Cloudflare Workers。

- `public/`：网页（index.html、data.js 故事数据、app.js）
  - `c1.js`…`c12.js`：第 1–12 级课程（小学 1–6 级、初中 7–9 级、高中及华侨生联考 10–12 级；含讲解 talk、要点 pts、例子 ex、小检查 qs）
  - `g1y.js`、`g1mk.js`、`g2y.js`、`g2mk.js`、`g3y.js`、`g3mk.js`、`g4y.js`、`g4mk.js`：补充教学内容 `window.GUIDE[课id]`
    - `more` 补充例子，`walk` 跟我一起做（分步例题），`try` 你来试试（提示＋答案，不打分），`life` 生活里找一找
    - 目前已覆盖第 1–4 级；其他级别没有 GUIDE 时，页面自动只显示原有内容
- `src/index.js`：Worker，提供网页和 AI 老师接口 `/api/ask`（转发到 DeepSeek）

## 课程页与学习路线

听老师讲 → 记要点、看例子 → 跟我一起做 → 你来试试 → 生活里找一找 → 自己检查一下（选错会马上讲解）→ 点“这一课我学完了”。
每级的自测放在目录里折叠的“想测一测自己？（可选）”中，不限时。`#roadmap` 是 12 级华侨生联考 / 广州暨南大学学习路线图，`#notes` / `#notes-N` 是复习本。

## AI 老师需要的 Secret（在 Cloudflare 后台设置，不要写进代码）

- `DEEPSEEK_API_KEY`：DeepSeek API 密钥（必填）
- `FAMILY_CODE`：家庭口令，孩子第一次提问时由家长输入（建议设置，防止别人用）

限流：全家每分钟最多 10 次提问（`wrangler.jsonc` 里的 `ratelimits`）。模型名在 `vars.DEEPSEEK_MODEL`。
