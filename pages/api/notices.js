import { prisma } from "../../lib/prisma";

export default async function handler(req, res) {
  try {
    const notices = await prisma.notice.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    res.status(200).json(notices);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch notices" });
  }
}