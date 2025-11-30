import type { NextApiRequest, NextApiResponse } from "next";

type CheckResult = {
  username: string;
  status: number;
};

type ErrorResp = {
  error: string;
};

type SuccessResp = {
  abnormal: CheckResult[];
  count: number;
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ErrorResp | SuccessResp>
) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { usernames } = req.body as { usernames?: string[] };

  if (!usernames || !Array.isArray(usernames) || usernames.length === 0) {
    return res.status(400).json({ error: "usernames is required" });
  }

  const token = process.env.GITHUB_TOKEN;

  const headers: Record<string, string> = {
    "User-Agent": "github-account-checker",
    Accept: "application/vnd.github+json",
  };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const results: CheckResult[] = [];

  for (const username of usernames) {
    try {
      const resp = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
        headers,
      });

      results.push({
        username,
        status: resp.status,
      });
    } catch (_e) {
      results.push({
        username,
        status: -1,
      });
    }
  }

  const abnormal = results.filter((r) => r.status !== 200);

  return res.status(200).json({
    abnormal,
    count: abnormal.length,
  });
}