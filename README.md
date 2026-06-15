# BetAnaliz Pro — O'rnatish Qo'llanmasi

## 1-QADAM: Supabase

1. https://supabase.com ga kiring → yangi loyiha oching
2. SQL Editor → `supabase-schema.sql` faylini ko'chiring va ishga tushiring
3. Settings → API → URL va anon key ni oling

## 2-QADAM: Anthropic API

1. https://console.anthropic.com ga kiring
2. API Keys → Create key
3. Kalitni saqlang

## 3-QADAM: Vercel Deploy

1. https://github.com ga kiring → yangi repo oching
2. Bu papkadagi barcha fayllarni upload qiling
3. https://vercel.com ga kiring → Import GitHub repo
4. Environment Variables qo'shing:

```
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxx...
SUPABASE_SERVICE_ROLE_KEY=eyJxxx...
ANTHROPIC_API_KEY=sk-ant-xxx...
ADMIN_SECRET=siz_tanlagan_parol
```

5. Deploy bosing → 2 daqiqada tayyor!

## 4-QADAM: Admin panel

Saytga kiring → `ADMIN-X9Z` kalitni kiriting

Admin panelda:
- Yangi kalitlar yaratish (3 kun / 30 kun)
- Reklamalar boshqarish
- Daromad hisoboti ko'rish

## Narxlar (tavsiya)

| Tur     | Muddat | Narx         |
|---------|--------|--------------|
| Trial   | 3 kun  | 10,000 so'm  |
| Standard| 30 kun | 30,000 so'm  |
| VIP     | 30 kun | 50,000 so'm  |

## Texnik yordam

Loyihani yangilash: GitHub ga yangi fayllar push qiling → Vercel avtomatik deploy qiladi.
