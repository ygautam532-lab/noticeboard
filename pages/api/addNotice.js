import { prisma } from "../../lib/prisma";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed",
    });
  }

  try {
    const { title, content } = req.body;

    const notice = await prisma.notice.create({
      data: {
        title,
        content,
      },
    });

    return res.status(201).json(notice);
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      error: error.message,
    });
  }
}