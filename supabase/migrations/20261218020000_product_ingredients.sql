-- Full ingredient list per product, shown as the ingredient analysis on the product page.
-- Shape: { "list": ["Water", "Glycerin", ...], "custom": { "<name as typed>": { "en": "...", "grade": 1-10 | null, "purposes": ["moist", ...] } } }
-- "list" keeps the order printed on the package; "custom" holds what the admin filled in for
-- ingredients the built-in dictionary (src/lib/ingredients/dictionary.ts) does not know.
ALTER TABLE public.products ADD COLUMN IF NOT EXISTS ingredients jsonb;

COMMENT ON COLUMN public.products.ingredients IS
  'Ingredient list for the product page analysis: {list: string[], custom: {name: {en, grade, purposes}}}';
