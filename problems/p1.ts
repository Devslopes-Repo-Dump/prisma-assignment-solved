import { prisma } from "./prisma";

// Hint: look up "orderBy"
export const getAllUsers = () => {
  return prisma.user.findMany({
    orderBy: {
      username: "asc",
    },
  });
};
