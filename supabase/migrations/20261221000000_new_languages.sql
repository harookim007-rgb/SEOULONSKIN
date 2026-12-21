-- Storefront languages it, sv, no, da, ru (added 2026-12-21).
-- Adds their names for the subcategories and the texts of the product on sale.
-- Existing values always win (new || existing), so nothing an admin typed is replaced,
-- and running this twice changes nothing.

-- Subcategory names (top categories come from the site's own dictionary: nav_* keys).
update public.categories c
set translations = v.names || coalesce(c.translations, '{}'::jsonb)
from (values
  ('skin-toner',    '{"it":"Tonico","sv":"Toner","no":"Toner","da":"Toner","ru":"Тонер"}'::jsonb),
  ('essence-serum', '{"it":"Essenza, siero e fiala","sv":"Essens, serum och ampull","no":"Essens, serum og ampulle","da":"Essens, serum og ampul","ru":"Эссенции, сыворотки и ампулы"}'),
  ('cream',         '{"it":"Crema","sv":"Kräm","no":"Krem","da":"Creme","ru":"Кремы"}'),
  ('mist-oil',      '{"it":"Mist e olio","sv":"Ansiktsspray och olja","no":"Ansiktsspray og olje","da":"Ansigtsspray og olie","ru":"Мисты и масла"}'),
  ('mask-pack',     '{"it":"Maschere","sv":"Ansiktsmasker","no":"Ansiktsmasker","da":"Ansigtsmasker","ru":"Маски"}'),
  ('base-makeup',   '{"it":"Base trucco","sv":"Bassmink","no":"Basissminke","da":"Basismakeup","ru":"Тональные средства"}'),
  ('eye-makeup',    '{"it":"Trucco occhi","sv":"Ögonsmink","no":"Øyesminke","da":"Øjenmakeup","ru":"Макияж глаз"}'),
  ('lip-makeup',    '{"it":"Trucco labbra","sv":"Läppsmink","no":"Leppesminke","da":"Læbemakeup","ru":"Макияж губ"}'),
  ('cheek-face',    '{"it":"Guance e viso","sv":"Kinder och ansikte","no":"Kinn og ansikt","da":"Kinder og ansigt","ru":"Румяна и контуринг"}'),
  ('shampoo',       '{"it":"Shampoo","sv":"Schampo","no":"Sjampo","da":"Shampoo","ru":"Шампуни","zh":"洗发水"}'),
  ('treatment',     '{"it":"Trattamento","sv":"Inpackning","no":"Hårkur","da":"Hårkur","ru":"Маски и бальзамы","zh":"护发素"}'),
  ('scalp-care',    '{"it":"Cura del cuoio capelluto","sv":"Hårbottenvård","no":"Hodebunnspleie","da":"Hovedbundspleje","ru":"Уход за кожей головы","zh":"头皮护理"}'),
  ('styling',       '{"it":"Styling","sv":"Styling","no":"Styling","da":"Styling","ru":"Укладка","zh":"造型"}'),
  ('hair-oil',      '{"it":"Olio per capelli","sv":"Hårolja","no":"Hårolje","da":"Hårolie","ru":"Масла для волос","zh":"护发油"}')
) as v(slug, names)
where c.slug = v.slug;

-- MADECASSOSIDE CALMING PAD (SOMISOME): translated from its English text, nothing added.
update public.products p
set translations = jsonb_build_object(
  'it', jsonb_build_object('name', 'Dischetti lenitivi alla madecassoside', 'brand', 'SOMISOME',
        'description', 'Questi dischetti tonici lenitivi sono arricchiti con madecassoside ed estratto di Centella Asiatica per calmare e idratare la pelle irritata. Pensati per l''uso quotidiano, esfoliano delicatamente e ripristinano l''equilibrio naturale della pelle per un incarnato più levigato e sano.'),
  'sv', jsonb_build_object('name', 'Lugnande madekassosid-pads', 'brand', 'SOMISOME',
        'description', 'Dessa lugnande toner-pads är berikade med madekassosid och extrakt av Centella Asiatica för att lugna och återfukta irriterad hud. De är gjorda för daglig användning och exfolierar varsamt samtidigt som de återställer hudens naturliga balans för en jämnare och friskare hy.'),
  'no', jsonb_build_object('name', 'Beroligende madekassosid-pads', 'brand', 'SOMISOME',
        'description', 'Disse beroligende toner-padsene er tilsatt madekassosid og ekstrakt av Centella Asiatica for å roe og gi fukt til irritert hud. De er laget for daglig bruk og eksfolierer skånsomt samtidig som de gjenoppretter hudens naturlige balanse for en jevnere og sunnere hud.'),
  'da', jsonb_build_object('name', 'Beroligende madecassosid-pads', 'brand', 'SOMISOME',
        'description', 'Disse beroligende toner-pads er tilsat madecassosid og ekstrakt af Centella Asiatica for at berolige og give fugt til irriteret hud. De er lavet til daglig brug og eksfolierer skånsomt, mens de genopretter hudens naturlige balance for en glattere og sundere teint.'),
  'ru', jsonb_build_object('name', 'Успокаивающие пэды с мадекассосидом', 'brand', 'SOMISOME',
        'description', 'Эти успокаивающие тонер-пэды содержат мадекассосид и экстракт центеллы азиатской, чтобы успокоить и увлажнить раздражённую кожу. Созданы для ежедневного использования: мягко отшелушивают и восстанавливают естественный баланс кожи, делая цвет лица более ровным и здоровым.')
) || coalesce(p.translations, '{}'::jsonb)
where p.id = '1972c72d-f6a5-429b-8953-222a5d57e319';
