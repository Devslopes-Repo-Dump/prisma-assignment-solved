import { groupBy, map, pipe, reduce, sumBy } from "remeda";
import { prisma } from "./prisma";
import { StarRating } from "@prisma/client";

// hint: query for all ratings  then turn those ratings into movies
// This one should require more javascript work than the previous ones
export const getAllMoviesWithAverageScoreOverN = async (n: number) => {
  const starRatings = await prisma.starRating.findMany({
    include: {
      movie: true,
    },
  });

  return pipe(
    starRatings,
    groupBy((starRating) => starRating.movieId),
    Object.entries,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    reduce((acc, [_key, starRatings]: [string, StarRating[]]) => {
      const average = sumBy(starRatings, (s) => s.score) / starRatings.length;
      if (average > n) {
        return [...acc, starRatings[0].movieId];
      }
      return acc;
    }, [] as number[]),
    map((id) => prisma.movie.findUniqueOrThrow({ where: { id } })),
    (promises) => Promise.all(promises)
  );
};
