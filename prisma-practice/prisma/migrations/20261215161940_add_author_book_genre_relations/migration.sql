-- Add author_id as nullable first so existing books are preserved.
ALTER TABLE "books"
ADD COLUMN "author_id" INTEGER;

-- Create Genre table.
CREATE TABLE "Genre" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "Genre_pkey" PRIMARY KEY ("id")
);

-- Create implicit many-to-many join table.
CREATE TABLE "_BookToGenre" (
    "A" INTEGER NOT NULL,
    "B" INTEGER NOT NULL,

    CONSTRAINT "_BookToGenre_AB_pkey" PRIMARY KEY ("A", "B")
);

-- Create unique index for Genre name.
CREATE UNIQUE INDEX "Genre_name_key" ON "Genre"("name");

-- Create index for the Genre side of the join table.
CREATE INDEX "_BookToGenre_B_index" ON "_BookToGenre"("B");

-- Add Author foreign key with temporary SetNull behaviour.
ALTER TABLE "books"
ADD CONSTRAINT "books_author_id_fkey"
FOREIGN KEY ("author_id") REFERENCES "Author"("id")
ON DELETE SET NULL ON UPDATE CASCADE;

-- Add foreign keys for the many-to-many relationship.
ALTER TABLE "_BookToGenre"
ADD CONSTRAINT "_BookToGenre_A_fkey"
FOREIGN KEY ("A") REFERENCES "books"("id")
ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "_BookToGenre"
ADD CONSTRAINT "_BookToGenre_B_fkey"
FOREIGN KEY ("B") REFERENCES "Genre"("id")
ON DELETE CASCADE ON UPDATE CASCADE;
