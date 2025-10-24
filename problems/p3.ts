import { prisma } from "./prisma";

// Get the average age of all users
export const getAverageUserAge = async () => {
  const {
    _avg: { age: ageAverage },
  } = await prisma.user.aggregate({
    _avg: {
      age: true,
    },
  });
  return ageAverage;
};
