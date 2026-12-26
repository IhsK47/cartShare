/*
  Warnings:

  - You are about to drop the `UserInCart` table. If the table is not empty, all the data it contains will be lost.

*/
-- AlterEnum
ALTER TYPE "Role" ADD VALUE 'MEMBER';

-- DropForeignKey
ALTER TABLE "UserInCart" DROP CONSTRAINT "UserInCart_cartId_fkey";

-- DropForeignKey
ALTER TABLE "UserInCart" DROP CONSTRAINT "UserInCart_userId_fkey";

-- DropTable
DROP TABLE "UserInCart";

-- CreateTable
CREATE TABLE "CartUser" (
    "userId" INTEGER NOT NULL,
    "cartId" INTEGER NOT NULL,
    "role" "Role" NOT NULL DEFAULT 'MEMBER',

    CONSTRAINT "CartUser_pkey" PRIMARY KEY ("userId","cartId")
);

-- AddForeignKey
ALTER TABLE "CartUser" ADD CONSTRAINT "CartUser_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CartUser" ADD CONSTRAINT "CartUser_cartId_fkey" FOREIGN KEY ("cartId") REFERENCES "Cart"("id") ON DELETE CASCADE ON UPDATE CASCADE;
