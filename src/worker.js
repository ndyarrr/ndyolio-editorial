/**
 * Cloudflare Worker entry for Ndyolio.
 * Handles global Dino Runner highscore API backed by Cloudflare D1 (SQLite),
 * and serves the static Astro build from ./dist via env.ASSETS.
 */
const JSON_HEADERS = {
  'content-type': 'application/json; charset=utf-8',
  'cache-control': 'no-store',
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === '/api/highscore') {
      const db = env.ndyolio_dino || env.DB;
      if (!db) {
        return new Response(
          JSON.stringify({ score: 0, error: 'D1 database binding is not configured.' }),
          { status: 503, headers: JSON_HEADERS }
        );
      }

      if (request.method === 'GET') {
        try {
          const row = await db.prepare(
            'SELECT score FROM dino_highscore WHERE id = 1'
          ).first();
          return new Response(JSON.stringify({ score: Number(row?.score ?? 0) }), {
            headers: JSON_HEADERS,
          });
        } catch {
          return new Response(JSON.stringify({ score: 0 }), {
            status: 500,
            headers: JSON_HEADERS,
          });
        }
      }

      if (request.method === 'POST') {
        try {
          const body = await request.json().catch(() => ({}));
          const rawScore = Number(body?.score);
          if (!Number.isFinite(rawScore) || rawScore < 0 || rawScore > 999999) {
            return new Response(JSON.stringify({ error: 'Invalid score' }), {
              status: 400,
              headers: JSON_HEADERS,
            });
          }

          const score = Math.floor(rawScore);
          await db.prepare(
            `INSERT INTO dino_highscore (id, score, updated_at)
             VALUES (1, ?1, CURRENT_TIMESTAMP)
             ON CONFLICT(id) DO UPDATE SET
               score = MAX(dino_highscore.score, excluded.score),
               updated_at = CURRENT_TIMESTAMP`
          )
            .bind(score)
            .run();

          const row = await db.prepare(
            'SELECT score FROM dino_highscore WHERE id = 1'
          ).first();

          return new Response(JSON.stringify({ score: Number(row?.score ?? 0) }), {
            headers: JSON_HEADERS,
          });
        } catch {
          return new Response(JSON.stringify({ error: 'Failed to save score' }), {
            status: 500,
            headers: JSON_HEADERS,
          });
        }
      }

      return new Response('Method Not Allowed', { status: 405 });
    }

    return env.ASSETS.fetch(request);
  },
};
