import { maxBy, minBy } from "remeda";
import { prisma } from "./prisma";

// find the critic with the lowest average score
export const findTheGrumpiestCriticId = async () => {
  const groupings = await prisma.starRating.groupBy({
    by: ["userId"],
    _avg: {
      score: true,
    },
  });
  return minBy(groupings, (grouping) => grouping?._avg?.score || 0)?.userId;
};

// find the critic with the lowest average score

export const findTheNicestCriticId = async () => {
  const groupings = await prisma.starRating.groupBy({
    by: ["userId"],
    _avg: {
      score: true,
    },
  });
  return maxBy(groupings, (grouping) => grouping?._avg?.score || 0)?.userId;
};
