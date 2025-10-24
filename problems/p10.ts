import { prisma } from "./prisma";

// hint you cannot delete a user if it's favorites are not deleted first
// this is because a favorite references the user via a foreign key
export const deleteAllUsersWithAgeUnderN = async (n: number) => {
  await prisma.starRating.deleteMany({
    where: {
      user: {
        age: {
          lt: n,
        },
      },
    },
  });
  return prisma.user.deleteMany({
    where: {
      age: {
        lt: n,
      },
    },
  });
};
