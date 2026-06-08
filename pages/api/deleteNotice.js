import prisma from "../../lib/prisma";

export default async function handler(req, res) {
  if (req.method !== "DELETE") {
    return res.status(405).json({
      error: "Method not allowed",
    });
  }

  try {
    const { id } = req.query;

    await prisma.notice.delete({
      where: {
        id: Number(id),
      },
    });

    res.status(200).json({
      message: "Notice Deleted Successfully",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Delete failed",
    });
  }
}