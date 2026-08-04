# Official Image Pipeline · Phase C

This phase adds a controlled, allowlisted official-image candidate pipeline. It never performs arbitrary client-side scraping and does not treat search-engine thumbnails, marketplace listings, or similar-looking products as official images.

## Initial verified catalog

| Item | Match | Source | Hosting |
| --- | --- | --- | --- |
| Toyroyal FLEX PLUS 7034-T | High: brand + exact model + official name | `royalstore.com.tw` official distributor | Hotlinked, reference only |
| Tomica Panorama Case | High: brand + exact official name + series | `takaratomymall.jp` official store | Hotlinked, reference only |

No external image is copied into Supabase Storage. The original URL, product page, source name, copyright owner, matched fields, and verification result remain attached to each accepted media asset.

## Runtime report

The household-specific scan report is generated in **官方圖片 → 掃描所有缺圖項目**. It reports scanned items, High candidates, Medium candidates, not found items, and items that need new box photos. Counts depend on the signed-in household inventory and are therefore intentionally not hard-coded.

## Safety rules

- Brand and exact model, or brand and full official name, are required for toys.
- Title plus author or ISBN is required for books.
- Generic names and names marked as pending confirmation cannot receive candidates.
- A conflicting model or product name downgrades the candidate to Low and removes it from the formal candidate list.
- Only High candidates without conflicts can be batch accepted.
- A user-selected primary image is never replaced.
- A family photo remains primary unless the item explicitly prefers official media.
- Re-running the batch uses Media Assets deduplication (`ownerId + originalUrl`) and does not create a duplicate asset.

## Known limits

- Phase C starts with two sources that could be verified exactly. Other named products remain Not Found until a stable official product page and image URL are verified.
- Candidate search is a controlled allowlist, not an open web crawler.
- Remote official images may disappear; the existing family-photo/listing/placeholder fallback remains active.
- Storage downloading is intentionally disabled because the reviewed sources do not explicitly grant re-hosting rights.
