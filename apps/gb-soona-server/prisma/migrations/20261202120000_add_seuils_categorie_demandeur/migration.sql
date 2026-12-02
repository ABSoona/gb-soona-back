-- AlterTable
ALTER TABLE "OrganizationSettings" ADD COLUMN     "seuilNecessiteuxParJourParPersonne" DOUBLE PRECISION NOT NULL DEFAULT 7,
ADD COLUMN     "seuilPauvreParJourParPersonne" DOUBLE PRECISION NOT NULL DEFAULT 4;
