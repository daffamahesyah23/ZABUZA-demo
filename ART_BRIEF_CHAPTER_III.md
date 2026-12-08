# ART_BRIEF_CHAPTER_III.md — Prompt latar Bab 3 *Mahkota yang Tak Layu*

Dibuat 2026-12-08 dari `STORY_OUTLINE.md` lanjutan 14. Alurnya sama seperti Bab 2:
- user men-generate **satu lukisan per map** dengan GPT atau alat lain;
- user meng-upload hasilnya ke `art-inbox/latar_bab3/`;
- coding agent mengintegrasikannya. Semua objek interaktif (alat lili, gerobak, rak, saluran takhta, NPC) digambar di kode, jadi **lukisan harus kosong dari objek-objek itu**.

Dokumen ini rahasia desain, sama seperti `STORY_OUTLINE.md`. Isinya tidak masuk ke teks pemain.

---

## Cara pakai

1. **Lampirkan referensi gaya setiap kali generate:**
   - `dist/assets/backgrounds/ch2/overlook-bg.png`: wajib untuk semua map ibu kota, supaya bentuk kotanya sama.
   - `dist/assets/backgrounds/ch2/arunikaHomes.webp` dan `dist/assets/backgrounds/ch2/supplies.webp`: gaya lukisan Bab 2.
2. Salin **STYLE** lalu **FORMAT** ke depan setiap prompt, lalu tempel prompt map-nya.
3. Simpan dengan **nama file persis** seperti di tabel, format PNG.
4. Upload ke `art-inbox/latar_bab3/`, atau kirim langsung di chat. Boleh bertahap, sesuai urutan nomor.

## STYLE (salin ke depan setiap prompt)

> Side-view 2D pixel-art video game background in the exact style of the attached reference paintings (ZABUZA): richly detailed hand-painted pixel art, crisp pixel clusters, soft natural light, gentle atmospheric depth, calm and cinematic, Southeast-Asian (Javanese/Sundanese, Majapahit-era) fantasy world. Strict side-on orthographic view at standing eye level, level horizon, no perspective tilt, no vanishing point. Simple elegant composition, not cluttered. No people, no animals, no text, no letters, no numbers, no UI, no watermark, no frame.

## FORMAT (salin setelah STYLE)

> Wide panoramic format, aspect ratio 3:1 (for example 2172×724). The walkable ground is a perfectly level, flat, uninterrupted path running straight across the whole width at about 84 % of the image height from the top; below it, only a simple cross-section of that ground down to the bottom edge. Keep the path itself empty and clear: no objects standing on it, no props, no carts, no furniture in the walking lane. Nothing large in the extreme foreground.

Untuk map satu layar (ditandai **16:9**), ganti kalimat pertama FORMAT dengan: *"Format 16:9 (for example 1672×941), a single screen."*

**Skala:** tinggi Najwa 1,6 m = sekitar 25 px di game. Pintu sekitar 2,2–2,6 m, rumah 5–7 m. Jangan membuat pintu, perabot atau properti kebesaran, karena di revisi sebelumnya hal ini terus diperbaiki.

## Bahasa visual kerajaan (dipakai di semua map ibu kota dan Engine)
- **Ibu kota Puspakencana** (lihat `overlook-bg.png`):
  - batu putih gading dengan kubah dan menara beratap emas;
  - lengkung-lengkung akuaduk yang mengalirkan air terjun;
  - spanduk merah marun dengan **lili emas**;
  - kota berdiri di atas tebing dan pegunungan ungu kebiruan.
- Ibu kota itu **indah, bersih, terang dan sehat**. Kejahatannya tersembunyi. Jangan membuatnya terlihat seram.
- **Air ada di mana-mana**: kanal, pancuran, kolam, akuaduk. Diam-diam itulah jalur Engine, karena aliran penderitaan mengikuti air.
- **Engine** di bawah kota: rapi, megah, mekanis, dan dingin. Kuningan dan emas, batu putih yang menghitam, air gelap, benang-benang cahaya pucat. Lili emas ada di setiap katup. Kesannya administratif, seperti kantor raksasa yang terbuat dari mesin. Bukan neraka, bukan darah.

---

## Daftar map

| # | File | Map | Format |
|---|---|---|---|
| 1 | `royalroad.png` | Jalan Kerajaan Lama | 3:1 |
| 2 | `sendang.png` | Desa Sendang dan pos singgah | 3:1 |
| 3 | `sendang-spring.png` | Mata air Sendang | 3:1 |
| 4 | `capital-gate.png` | Gerbang Puspakencana dan halaman lumbung | 3:1 |
| 5 | `capital-square.png` | Alun-alun dan pasar kota atas | 3:1 |
| 6 | `capital-healing.png` | Balai Waras (dalam) | 16:9 |
| 7 | `capital-archive.png` | Arsip Kerajaan, ruang baca | 3:1 |
| 8 | `engine-channels.png` | Engine I: saluran air | 3:1 |
| 9 | `engine-threads.png` | Engine II: aula benang | 3:1 |
| 10 | `engine-seal.png` | Engine III: ruang Segel Kedua | 3:1 |
| 11 | `palace-throne.png` | Ruang takhta | 3:1 |
| 12 | `palace-prison.png` | Penjara para pemberi terlarang | 16:9 |
| 13 | `capital-night.png` | Bukit di luar kota, malam (penutup) | 3:1 |

---

### 1. `royalroad.png` — Jalan Kerajaan Lama
Pagi setelah Kingdom Overlook. Jalan kerajaan yang dulu ramai, kini sepi sejak jalan-jalan ke desa ditutup. Map pemanasan dengan pertarungan.

> An old royal stone-paved road winding along a gentle green valley in the early morning. The paving is cracked and grass grows between the stones, but it is still clearly a grand road: low carved stone kerbs and, at intervals in the middle distance, short stone milestones topped with a small carved lily. An abandoned roadside guard post of white stone with a faded maroon awning stands far back on a rise. Rolling hills with rice terraces, scattered palms and teak trees, light morning mist in the hollows. Far on the right horizon, very small and pale in the haze, the white walls and golden domes of the royal capital on its cliffs, exactly as in the attached overlook reference. Fresh, hopeful light with soft golden sun from the left.

### 2. `sendang.png` — Desa Sendang
Desa kecil di tepi jalan kerajaan, dekat mata air. **Ashening baru mulai beberapa minggu**, jadi desanya belum rusak dan masih hidup, cuma cemas. Kontras dengan Arunika yang sudah lama menderita. Di sini ada pos singgah tempat surat Suri menunggu.

> A small, tidy Javanese spring village beside the old royal road, late morning. Wooden houses on low stone plinths with steep clay-tile roofs, bamboo fences, banana and frangipani trees, a few drying racks. On the left, a modest roadside waystation (pos singgah): an open wooden pavilion with a tiled roof, a long bench and a pigeonhole shelf for letters, a hitching post. Clear little water channels of carved stone run alongside the road toward the village, glinting. Behind the houses, a big sacred banyan tree on higher ground marks where the spring is. The village is still lived-in and well kept, but the mood is quietly uneasy: some shutters closed, washing left out, an empty market table. Soft overcast light breaking into sun.

### 3. `sendang-spring.png` — Mata Air Sendang
Lokasi puzzle Kolam Mata Air. Najwa menurunkan air untuk melihat **alat 7-C di dasar mata air**. Alat dan pintu air digambar di kode, jadi yang dilukis cuma tempatnya.

> A sacred spring sanctuary (sendang) at the edge of the village: three stone pools stepped one below the other from left to right, each enclosed by low old walls of mossy volcanic stone, connected by short carved stone channels. Crystal-clear water, the deepest pool on the left fed by a spring under the roots of a huge ancient banyan tree with hanging aerial roots. Small stone shrine niches in the walls, frangipani petals floating, ferns. Dappled sunlight through the banyan canopy, cool green and teal light on the water. Leave the pool basins and the channel openings clear and plainly visible (no sluice gates, no devices). Serene and sacred, with a faint melancholy.

### 4. `capital-gate.png` — Gerbang Puspakencana dan halaman lumbung
Gerbang luar ibu kota. Orang dari luar wilayah butuh surat jalan, jadi mereka masuk lewat **halaman muat gerobak gandum** (puzzle Lumbung Gerobak). Gerobak digambar di kode.

> The outer gate district of a magnificent white royal capital, seen from the side: on the right, an enormous gatehouse of ivory-white stone with golden onion-dome towers, a tall arched gate and long maroon banners each bearing a single golden lily (no letters). On the left and centre, a busy-looking but currently empty grain yard: large white granaries with golden roofs, wooden loading platforms, stacked straw, a stone weighing house, an aqueduct arch passing overhead carrying water into the city. Clean swept paving. Bright, orderly, prosperous midday light, blue sky with tall white clouds. Leave the yard floor open and empty (no carts, no sacks on the walking lane).

### 5. `capital-square.png` — Alun-alun dan pasar kota atas
Kota yang makmur dan membuat Najwa kagum: warga sehat, makanan berlimpah. Di dinding balai kota tergantung **lukisan Sang Mahkota yang tidak pernah menua**. Lukisan-lukisan raja digambar di kode, jadi sisakan dinding polos.

> The grand upper-city square of the royal capital: ivory-white stone buildings with golden domes, carved arcades and balconies, maroon-and-gold lily banners, flower boxes overflowing with white lilies. Market awnings in cream and maroon over stalls piled with fruit, bread, spices and cloth (stalls set back from the walking lane). A beautiful fountain fed by an aqueduct in the middle distance, clean canals with little arched bridges. On the right, a long colonnade wall of the town hall with an empty plain wall section between pillars (for framed portraits to be added later). Everything is spotless, bright, healthy and wealthy. Warm, radiant late-morning light. Prosperous and almost too perfect.

### 6. `capital-healing.png` — Balai Waras (dalam), **16:9**
Balai medis tempat orang masuk sakit dan keluar sembuh dalam sekejap. Alat pengirim berlili dan piringan tujuannya digambar di kode, jadi sisakan ceruk kosong di dinding belakang.

> The interior of a luxurious royal healing hall: a high white vaulted ceiling with golden ribs, tall arched windows pouring soft clean light, rows of neat beds with white linen and maroon blankets, small tables with glass vials and folded cloths, potted white lilies. Thin polished brass pipes run discreetly along the walls and disappear into the floor, as if part of the plumbing. In the centre of the back wall, a recessed empty arched alcove of white stone (left plain, for a device to be added later). Serene, hygienic, comforting — and a little too quiet.

### 7. `capital-archive.png` — Arsip Kerajaan, ruang baca
Tempat Juru Tulis Pranata bekerja, dan tempat semua kebenaran tercatat rapi: register, klasifikasi, ekspedisi, pemberi terlarang. Lokasi puzzle Katalog Register dan Tinta yang Dihapus. Rak interaktif dan meja lensa digambar di kode.

> The great reading hall of the royal archive: towering dark-wood shelves reaching up into shadow, filled with thousands of identical bound ledgers with maroon spines and small golden lily stamps, rolling ladders, brass-railed galleries on two levels. Shafts of dusty golden light from high narrow windows. Long reading tables set back against the far wall with green-shaded oil lamps. Orderly, silent, immense: bureaucracy as a cathedral. The walking lane in front is a clear polished stone floor.

### 8. `engine-channels.png` — Engine I: saluran air
Lapisan pertama di bawah kota. Air dari seluruh akuaduk turun ke sini. Musuh: Penjaga Lili dan Bayang Abu.

> A vast underground waterworks beneath the royal capital, seen from the side: tall vaulted tunnels of white stone stained darker with age, wide channels of dark still water flowing between walkways, enormous polished brass pipes and gold-trimmed valves each marked with a small golden lily, waterfalls pouring down from the aqueducts above through round openings of daylight. Neat rows of brass gauges along the walls. Cool, hushed, majestic; deep teal and gold, light falling in from above, mist over the water. Beautiful, orderly and cold.

### 9. `engine-threads.png` — Engine II: aula benang
Tempat Inheritance terungkap. Benang-benang cahaya menghubungkan kota dengan wilayah penerima, mengikuti air. Lokasi puzzle Benang Aliran (benang interaktif digambar di kode).

> A colossal underground hall of the ancient machine: from a high dark ceiling, countless thin pale threads of light hang and stretch diagonally down into channels of black water, tied to rows of brass bobbins, spindles and loom-like frames the size of houses. Giant stone record drums with engraved rings turn slowly against the far wall. Gold lily emblems on every frame. The threads glow a faint cold ivory, some fading to grey ash at their ends. Awe-inspiring, quiet and deeply unsettling, like a loom weaving people's fates. Dim, with the threads as the main light source.

### 10. `engine-seal.png` — Engine III: ruang Segel Kedua
Segel yang ditanam Empu Sangga di dalam Engine ratusan tahun lalu, sebelum dia kabur. Mesin kerajaan tumbuh di sekelilingnya tapi tidak bisa mencabutnya. Ujian kebenaran. Disk segel dan slot buktinya digambar di kode.

> A round inner chamber deep in the underground machine: the royal brass-and-gold machinery has grown around an older, humbler core — a plain circle of ancient dark stone set upright in the back wall, carved with a simple open hand, completely different in style from the gold and brass around it. Pipes and threads curve around it but never touch it. Still black water on the floor reflecting a faint warm light coming from the old stone itself. Solemn, quiet, ancient. Leave the centre of the stone circle plain.

### 11. `palace-throne.png` — Ruang Takhta
Klimaks Bab 3, boss Sang Mahkota. **Saluran lili** di belakang takhta (target Crescent Break) digambar di kode, jadi sisakan dinding belakang yang jelas di kiri dan kanan takhta.

> The royal throne hall of the capital: a long, immensely tall hall of ivory-white marble and gold, a central golden throne shaped like an opening lily on a stepped dais at the far right, maroon banners with golden lilies hanging between colossal pillars, a high dome of gold mosaic with a round oculus of sunlight. Along the walls, a long row of identical framed royal portraits (blank faces, no details). Polished marble floor reflecting the gold. Clear plain wall space on both sides of the throne. Overwhelming, beautiful and cold — the beauty of a power that never ages.

### 12. `palace-prison.png` — Penjara para pemberi terlarang, **16:9**
Tempat raja dikurung, dengan belenggu yang dulu dipakai untuk orang-orang seperti ibu Daffa. Di tempat ini pula raja menjadi abu di ending Bab 4.

> A forgotten prison beneath the palace: a narrow corridor of old grey stone, completely unlike the white palace above, with a row of heavy iron-barred cells, damp walls, a single small barred window high up letting in a thin ray of daylight. In the cells: old iron shackles on the walls, and small carvings of open hands scratched into the stone by former prisoners. No gold, no lilies. Silent and sad.

### 13. `capital-night.png` — Bukit di luar kota, malam (penutup)
Malam setelah raja dikurung. Peta hidup menunjuk Tanah Abu. "CHAPTER 3 COMPLETED", lalu free roam. Api unggun digambar di kode.

> A quiet grassy hilltop outside the royal capital at night, under a deep blue sky full of stars and a large moon. In the distance, the white capital on its cliffs glows with thousands of warm lights and golden domes, mirrored in the river below, the same city as the attached overlook reference. Far on the opposite horizon (left), beyond dark hills, a strange pale grey haze where nothing grows (the ash lands). Cool blue moonlight on the grass, a small flat clear area on the hilltop for a campfire. Peaceful, bittersweet.

---

## Catatan integrasi (untuk coding agent)
- Lukisan 3:1 dimuat dengan `tools/integrate_art.py`. Tambahkan baris di `PLAN` dengan key map dan lebar stage, biasanya 1080, atau lebih untuk alun-alun dan ruang takhta. Lukisan 16:9 dipakai satu layar (640).
- Garis tanah tiap map diukur dari lukisannya lalu dicatat di definisi map. Tanah yang bisa dipijak dicat ulang dengan pixelcore terrain (`tools/pixelcore/terrain/`) kalau perlu.
- Catat setiap file di `ASSET_MANIFEST.md`. Sumber disimpan di `art-inbox/latar_bab3/` dan tidak di-ship.
