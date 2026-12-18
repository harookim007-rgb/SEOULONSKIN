-- Chinese (zh) names for the subcategories, added with the Chinese storefront language.
-- Top categories are named by the storefront's own translations (nav_* keys), so only the
-- subcategories that carry their own translations need a zh entry.
UPDATE public.categories AS c
SET translations = COALESCE(c.translations, '{}'::jsonb) || jsonb_build_object('zh', v.zh)
FROM (VALUES
  ('skin-toner', '爽肤水'),
  ('essence-serum', '精华 / 精华液 / 安瓶'),
  ('cream', '面霜'),
  ('mist-oil', '喷雾 / 精华油'),
  ('mask-pack', '面膜'),
  ('base-makeup', '底妆'),
  ('eye-makeup', '眼妆'),
  ('lip-makeup', '唇妆'),
  ('cheek-face', '腮红 / 修容'),
  ('shampoo', '洗发水'),
  ('treatment', '护发素 / 发膜'),
  ('scalp-care', '头皮护理'),
  ('styling', '造型'),
  ('hair-oil', '护发精油')
) AS v(slug, zh)
WHERE c.slug = v.slug;
