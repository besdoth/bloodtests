-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "role" TEXT NOT NULL DEFAULT 'CLIENT',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "Client" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "userId" TEXT NOT NULL,
    "fullName" TEXT NOT NULL,
    "dob" DATETIME NOT NULL,
    "sex" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Client_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "TestDate" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "clientId" TEXT NOT NULL,
    "collectedAt" DATETIME NOT NULL,
    "period" TEXT NOT NULL DEFAULT 'QUARTERLY',
    "biologicalAge" REAL,
    "notes" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "TestDate_clientId_fkey" FOREIGN KEY ("clientId") REFERENCES "Client" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Biomarker" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "key" TEXT NOT NULL,
    "displayName" TEXT NOT NULL,
    "unit" TEXT NOT NULL,
    "category" TEXT NOT NULL DEFAULT 'General',
    "refLow" REAL,
    "refHigh" REAL,
    "sortOrder" INTEGER NOT NULL DEFAULT 0
);

-- CreateTable
CREATE TABLE "Reading" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "testDateId" TEXT NOT NULL,
    "biomarkerId" TEXT NOT NULL,
    "value" REAL NOT NULL,
    "refLow" REAL,
    "refHigh" REAL,
    CONSTRAINT "Reading_testDateId_fkey" FOREIGN KEY ("testDateId") REFERENCES "TestDate" ("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "Reading_biomarkerId_fkey" FOREIGN KEY ("biomarkerId") REFERENCES "Biomarker" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Client_userId_key" ON "Client"("userId");

-- CreateIndex
CREATE INDEX "TestDate_clientId_collectedAt_idx" ON "TestDate"("clientId", "collectedAt");

-- CreateIndex
CREATE UNIQUE INDEX "Biomarker_key_key" ON "Biomarker"("key");

-- CreateIndex
CREATE INDEX "Reading_biomarkerId_idx" ON "Reading"("biomarkerId");

-- CreateIndex
CREATE UNIQUE INDEX "Reading_testDateId_biomarkerId_key" ON "Reading"("testDateId", "biomarkerId");
