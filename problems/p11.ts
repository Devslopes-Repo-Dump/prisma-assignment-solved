import { prisma } from "./prisma";

// hint you cannot delete a user if it's favorites are not deleted first
// this is because a favorite references the user via a foreign key
export const createUserWithData = async ({
  username,
  age,
}: {
  username: string;
  age: number;
}) => {
  return prisma.user.create({
    data: {
      username,
      age,
    },
  });
};
