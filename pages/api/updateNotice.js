import prisma from "../../lib/prisma";

export default async function handler(req, res) {
  if (req.method !== "PUT") {
    return res.status(405).json({
      error: "Method not allowed",
    });
  }

  try {
    const { id, title, content } = req.body;

    const updatedNotice = await prisma.notice.update({
      where: {
        id: Number(id),
      },
      data: {
        title,
        content,
      },
    });

    res.status(200).json(updatedNotice);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Update failed",
    });
  }
}