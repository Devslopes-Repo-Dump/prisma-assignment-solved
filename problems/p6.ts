import { prisma } from "./prisma";

export const findAllMoviesThatAUserWatched = async (userId: number) => {
  return (
    await prisma.starRating.findMany({
      where: {
        userId,
      },
      include: {
        movie: true,
      },
    })
  ).map((starRating) => starRating.movie);
};
