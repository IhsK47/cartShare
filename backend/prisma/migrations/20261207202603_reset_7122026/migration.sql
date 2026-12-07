/*
  Warnings:

  - The values [OWNER] on the enum `Role` will be removed. If these variants are still used in the database, this will fail.
  - You are about to drop the column `role` on the `User` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[email]` on the table `User` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `email` to the `User` table without a default value. This is not possible if the table is not empty.
  - Added the required column `password` to the `User` table without a default value. This is not possible if the table is not empty.

*/
-- AlterEnum
BEGIN;

ALTER TABLE "User" DROP COLUMN "role";

DROP TYPE "Role";
CREATE TYPE "Role" AS ENUM ('ADMIN', 'USER');

ALTER TABLE "UserInCart" ADD COLUMN "role" "Role" NOT NULL DEFAULT 'USER';

ALTER TABLE "User"
  ADD COLUMN "email" TEXT NOT NULL,
  ADD COLUMN "name" TEXT,
  ADD COLUMN "password" TEXT NOT NULL;

CREATE UNIQUE INDEX "User_email_key" ON "User"("email");
