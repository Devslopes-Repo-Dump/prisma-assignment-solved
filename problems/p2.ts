import { prisma } from "./prisma";

// We want to grab the first N youngest users
// hint: "take" may be helpful here
export const getNYoungestUsers = (howManyUsersToGrab: number) => {
  return prisma.user.findMany({
    orderBy: {
      age: "asc",
    },
    take: howManyUsersToGrab,
  });
};
