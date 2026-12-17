# 故事里的语文课

通过数学、物理、化学小故事学习中文的网站，部署在 Cloudflare Workers。

- `public/`：网页（index.html、data.js 故事数据、app.js）
- `src/index.js`：Worker，提供网页和 AI 老师接口 `/api/ask`（转发到 DeepSeek）

## AI 老师需要的 Secret（在 Cloudflare 后台设置，不要写进代码）

- `DEEPSEEK_API_KEY`：DeepSeek API 密钥（必填）
- `FAMILY_CODE`：家庭口令，孩子第一次提问时由家长输入（建议设置，防止别人用）

限流：全家每分钟最多 10 次提问（`wrangler.jsonc` 里的 `ratelimits`）。模型名在 `vars.DEEPSEEK_MODEL`。
