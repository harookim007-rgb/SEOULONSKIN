-- Puts the "스크롤 프로모션" block on the home page, right below the main banner: the owner's
-- routine page first, then the newest products. Skipped if the page already has such a block.
-- It can be edited or removed in 디자인 (/admin/design).
UPDATE public.site_settings
SET settings = jsonb_insert(settings, '{design,home,blocks,0}', $block${
  "id": "scroll-show", "type": "scrollShow", "visible": true, "device": "all",
  "bg": "none", "bgColor": "", "pad": "normal", "width": 12, "anim": "none", "anchor": "",
  "s": {
    "source": "new", "category": "", "count": 4, "heading": "", "theme": "soft", "pace": "normal",
    "promos": [{
      "image": "/logo.png", "title": "Make Your Routine",
      "body": "Answer a few questions about your skin or hair and get K-Beauty matched to you.",
      "buttonLabel": "Find my match", "link": "/routine"
    }]
  }
}$block$::jsonb, true)
WHERE id = 'default'
  AND settings #>> '{design,home,blocks,0,type}' = 'hero'
  AND NOT jsonb_path_exists(settings, '$.design.home.blocks[*] ? (@.type == "scrollShow")');
