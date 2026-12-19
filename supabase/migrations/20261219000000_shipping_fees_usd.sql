-- Shipping fees were seeded in won (3000, 25000 ...) but the store charges them as dollars, so a US
-- order was charged $25,000 for shipping. Only fees still at their original won figure are changed.
-- KR matches the Q&A page ($3); the others are the won figures at about 1,400 won to the dollar.
UPDATE public.shipping_rates s
SET fee = v.usd
FROM (VALUES
  ('KR', 3000, 3), ('JP', 12000, 9), ('CN', 15000, 11),
  ('US', 25000, 18), ('DE', 28000, 20), ('ES', 28000, 20)
) AS v(code, won, usd)
WHERE s.country_code = v.code AND s.fee = v.won;

-- Madecassoside pad: add the Chinese texts, and recommend it in the beauty consultation for the
-- skin types already saved on the product. Values an admin has entered are kept.
UPDATE public.products
SET translations = COALESCE(translations, '{}'::jsonb) || jsonb_build_object('zh', jsonb_build_object(
      'name', '羟基积雪草苷舒缓棉片',
      'brand', 'SOMISOME',
      'description', '这款舒缓爽肤棉片蕴含羟基积雪草苷和积雪草提取物，可舒缓并滋润受刺激的肌肤。适合每日使用，在温和去角质的同时帮助肌肤恢复自然平衡，使肌肤更显光滑健康。'))
WHERE id = '1972c72d-f6a5-429b-8953-222a5d57e319'
  AND NOT COALESCE(translations, '{}'::jsonb) ? 'zh';

UPDATE public.products
SET consult_tags = ARRAY['dry', 'sensitive']
WHERE id = '1972c72d-f6a5-429b-8953-222a5d57e319'
  AND consult_tags = '{}';
