import { pipe } from "remeda";
import { prisma } from "./prisma";

export const getAverageScoreForUser = async (userId: number) => {
  return await pipe(
    await prisma.starRating.aggregate({
      where: {
        userId: userId,
      },
      _avg: {
        score: true,
      },
    }),
    (n) => n._avg,
    (rating) => rating.score
  );
};
