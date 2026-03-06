import type { VercelRequest, VercelResponse } from "@vercel/node";
import { fetchStats } from "../lib/github";
import { renderStatsCard } from "../lib/svg/statsCard";
import { errorCardSvg } from "../lib/svg/common";

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const { username } = req.query;

  if (!username || typeof username !== "string") {
    res.setHeader("Content-Type", "image/svg+xml");
    return res
      .status(400)
      .send(errorCardSvg("Missing required parameter: username"));
  }

  try {
    const stats = await fetchStats(username);
    const svg = renderStatsCard(stats);

    res.setHeader("Content-Type", "image/svg+xml");
    res.setHeader(
      "Cache-Control",
      "public, max-age=21600, s-maxage=21600, stale-while-revalidate=43200",
    );
    return res.status(200).send(svg);
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Failed to fetch GitHub stats";
    res.setHeader("Content-Type", "image/svg+xml");
    return res.status(500).send(errorCardSvg(message));
  }
}
