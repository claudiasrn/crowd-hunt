-- Add slug as nullable first, so existing rows can be filled in
ALTER TABLE "Image" ADD COLUMN "slug" TEXT;

-- Backfill existing images from their name ("Front Row" -> "front-row")
UPDATE "Image" SET "slug" = lower(regexp_replace(trim("name"), '\s+', '-', 'g'));

ALTER TABLE "Image" ALTER COLUMN "slug" SET NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Image_slug_key" ON "Image"("slug");
