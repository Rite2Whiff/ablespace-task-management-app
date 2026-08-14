/*
  Warnings:

  - You are about to drop the column `file` on the `Resource` table. All the data in the column will be lost.
  - You are about to drop the column `link` on the `Resource` table. All the data in the column will be lost.
  - Added the required column `type` to the `Resource` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "ResourceType" AS ENUM ('FILE', 'LINK');

-- AlterTable
ALTER TABLE "Resource" DROP COLUMN "file",
DROP COLUMN "link",
ADD COLUMN     "mimeType" TEXT,
ADD COLUMN     "name" TEXT,
ADD COLUMN     "s3Key" TEXT,
ADD COLUMN     "type" "ResourceType" NOT NULL,
ADD COLUMN     "url" TEXT;
