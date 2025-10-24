import { prisma } from "./prisma";

// Get the average age of all users
export const getAllPG13Movies = async () => {
  return await prisma.movie.findMany({
    where: {
      parentalRating: {
        equals: "PG-13",
      },
    },
    select: {
      releaseYear: true,
      parentalRating: true,
    },
    orderBy: {
      releaseYear: "desc",
    },
  });
};
