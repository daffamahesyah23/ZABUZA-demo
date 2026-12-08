# CHAPTER_II_REVISION.md — Major Chapter II revision (2026-12-07)

> **Precedence.** This document records the user's latest instructions (received 2026-12-07). Where it conflicts with `CHAPTER_II.md`, `GAME_DESIGN.md`, `AGENTS.md`, `CLAUDE.md` or any older document, **this document wins**. In particular it supersedes:
> - the "exactly seven maps" limit (new caves, Abandoned Royal Supplies and the Arunika sub-areas are added);
> - the woodcutters' trail puzzle and the logging lift puzzle (both removed, replaced by the three-gate cave);
> - the button-based ferry winch board (replaced by a drag-and-drop pulley board; the craft becomes the *Perahu Getek* / *raft*);
> - the 5×5 four-valve waterworks (replaced by a 7×7+ pipe-rotation network with one outlet);
> - "no complex cutscene animation" is relaxed only for the simple wake-up cutscene and Daffa's cave guidance.
>
> Everything §19 lists stays as it is. The original text of the request (Indonesian) is kept verbatim in Part B. Part A is the working plan and status tracker; update it as work proceeds.

---

## Part A — Implementation plan and status

Status keys follow `RECOVERY.md`: `[x]` verified (implemented, integrated, tested, visually inspected), `[~]` implemented, not yet fully verified, `[>]` in progress, `[ ]` not started, `[!]` blocked or needs correction.

### A.1 Starting point (audit at `d0fe93b`, 2026-12-07)
No part of this revision existed in the repository or on any remote branch. The user confirmed that the work should start here.

Root cause of the Nada bug (§15): `Forest.visible()` (`dist/forest.js`) shows only the *first unfinished* objective that names an actor. Nada has two Arunika objectives (x 260 and x 4600), so after the first talk she jumps to x 4600 and seems to vanish. Fatih, Bayu and Abiyan use the same rule.

### A.2 Technical decisions
- **Asset production (final, 2026-12-07).** The user generates the backgrounds and the large environment elements with GPT from `ART_BRIEF_CHAPTER_II.md` and uploads them to `art-inbox/`. Two code-made attempts were rejected: procedural Python plates, and a remake with the pxl skill (crsolver/claude-pxl), which the user judged "still ugly". Neither is used. Earlier note, kept for the record: The first procedural background preview was rejected by the user ("artstyle latarnya masih jelek, ikuti artstyle chapter 1"). Chapter I backgrounds are image-generated illustrations, and Claude Code has no image generator. **Decision by the user: the user generates background images from `ART_BRIEF_CHAPTER_II.md` and uploads them to `art-inbox/`; the coding agent integrates them** (cut, scale to native 360 px density, register ground, parallax, in-game check). Sprites (NPCs, monsters), small props, water animation and puzzle UI art stay code-made, as in Chapter I. `tools/paint_chapter2.py` / `tools/pixelkit.py` only produce interim development plates, which must not ship.
- **Map model.** New maps reuse `forestMaps` and the ordered-objective-group system. Caves use a new `gate` object kind handled by `forest.js`.
- **Save data.** New fields are added through `restore()` in `progression.js` (no second save system). Cave state lives in `s.cave = {pattern:[a,b,c], step, mistakes, helped, done}`.

### A.3 Work breakdown (§25 order)
| # | Stage / item | Spec § | Status |
|---|---|---|---|
| 1 | Save this spec, plan in PROGRESS/HANDOFF | 24, 25 | [x] |
| 2a | New Campfire Hill morning plate (wide, native density) | 2, 3 | [!] waiting for user art (kit A); layered renderer done |
| 2b | New NPC atlases: Fatih, Nada, Bayu, Abiyan | 4 | [ ] |
| 2c | New Chapter II enemy sprites (distinct species) | 5 | [ ] |
| 2d | New Chapter II object art | 6 | [ ] |
| 3a | Opening: start by the fire, sleep → wake cutscene | 3 | [ ] |
| 3b | Pulley drag-and-drop board, *Perahu Getek* naming | 7 | [ ] |
| 3c | Raft asset, wide river, water, crossing animation | 8 | [ ] |
| 4a | Everwold background, cave mouth | 9 | [ ] |
| 4b | Cave I/II/III maps, gate sprites, gate mechanic | 10, 11 | [ ] |
| 4c | Random pattern, saved; wrong-gate consequences | 11 | [ ] |
| 4d | Daffa's guidance after ten mistakes | 12 | [ ] |
| 4e | Abandoned Royal Supplies map | 13 | [ ] |
| 4f | Remove trail and lift puzzles completely | 14 | [ ] |
| 5a | Nada (and all NPC) persistence fix | 15 | [ ] |
| 5b | Arunika split into sub-areas + new art | 16 | [ ] |
| 5c | Pipe-rotation irrigation (7×7+), flow animation, validator | 17 | [ ] |
| 5d | Villager aid, forge materials, training, evidence board | 18 | [ ] |
| 6 | Other Chapter II backgrounds, transitions, combat, ending | 19, 20 | [ ] |
| 7 | Full regression, captures, docs | 23 | [ ] |

### A.4 Assets updated
(append as they land: file, generator, size, provenance)

### A.5 Bugs found / fixed
- [ ] Nada vanishes after her first dialogue (see A.1).

### A.6 Test results
(append per run: date, commit, suite, result)

---

### A.13 Session log 2026-12-08 (Claude Code, the rift home and the gathering)
- [~] Guardian bow, warmer `peace`, `device` examination on pickup. Captured.
- [~] Chamber rift → path beyond the gate → walk left → the gathering at the gate (`gather`), Write to Suri, Give Ilham the letter, the capital arrow on the district's right. forest.py and forest-retry.py PASS; old-save migration covered in forest-rules.
- [ ] Human playtest and a dialogue read-through.

### A.14 Session log 2026-12-08 (Claude Code, revision batch: combo, markers, gates, boss, seal)
- [~] Najwa's swing restored in Bayu's swing request; three-step visual combo after training (animation only). Captured.
- [~] The Bayu arrow waits for Abiyan's objective; gold markers over objective NPCs. Captured.
- [~] Harun's lore (no knowledge of the seal or of what lies beyond the gate), lesson, Ilham and road lines revised.
- [~] Heartwood: seal hidden during "unsealed"; hall arrows at the open gates; Gearworks gate at the old door; door painted out; gear pickups drawn as gears. Captured.
- [~] Rootbound King 1,600 HP (2026-12-08 playtest; was 1,000); larger, brighter telegraphs and effects. Captured.
- [~] First Seal cutscene (`seal-break.js`). Captured.
- [~] Title cards dissolve into the scene. Captured.
- [ ] Human playtest of the longer boss fight and the new cutscene.

### A.15 Session log 2026-12-08 (Claude Code, Heartwood fixes, Harun's key, Kingdom Overlook)
- [~] Scale and flame props; scales arrow at the open gate; unsplit roots block the Gearworks; boss roots closer. Captured.
- [~] District gate unsealed after the gathering; key returned to Harun (EN/ID); "BAB 2 SELESAI". Captured.
- [~] Overlook: the user's painting behind generated terrain, .37 parallax, walk-in cutscene on entry. All suites PASS.
- [ ] Human playtest.

### A.16 Session log 2026-12-08 (Claude Code, dusk Overlook and breeze)
- [~] The user's dusk painting at the Overlook; dusk terrain; falling leaves and breeze; Chapter I lore lines 1, 2, 4, 5 revised. Pushed to `main`.
- [ ] The user's playtest.

### A.17 Session log 2026-12-08 (Claude Code, pixelcore terrain)
- [~] The ground of every painted Chapter II map (dawn to heartwoodPath, 13) repainted with pixelcore over the paintings; objects kept. Chapter I's 14 maps too.
- [ ] The user's look.

## Part B — The user's instructions, verbatim

ZABUZA — REVISI BESAR CHAPTER II
The Forest That Remembers

### 1. INSTRUKSI UTAMA
Setelah memahami seluruh source code, dokumentasi, aset, riwayat development, dan implementasi ZABUZA, sekarang lanjutkan dengan revisi besar Chapter II.
Ini bukan permintaan untuk membuat game baru atau mengulang pembuatan Chapter II dari awal.
Lakukan revisi langsung terhadap project yang sudah ada di repository ZABUZA-demo.
Instruksi ini merupakan instruksi terbaru dari saya dan memiliki prioritas lebih tinggi daripada instruksi lama yang tersimpan dalam CHAPTER_II.md, GAME_DESIGN.md, AGENTS.md, maupun dokumentasi lainnya apabila terdapat pertentangan.
Pertahankan seluruh fitur yang sudah berfungsi dan tidak diminta untuk diubah.
Saya mengharapkan kamu sudah mempelajari kesalahan, kekurangan, dan seluruh revisi yang terjadi selama pengembangan Chapter I dan Chapter II menggunakan Codex.
Saya ingin hasil yang membutuhkan seminimal mungkin revisi tambahan.
Jangan hanya menyelesaikan kode. Jalankan game, lihat hasil visualnya, evaluasi, dan perbaiki sendiri apabila hasilnya belum memenuhi standar.

### 2. STANDAR VISUAL BARU CHAPTER II
Gunakan game A Space for the Unbound sebagai referensi utama untuk kualitas dan pendekatan visual lingkungan.
Pelajari karakteristik visualnya, terutama:
* Komposisi background pixel art yang natural.
* Lingkungan yang sederhana tetapi indah.
* Warna yang harmonis.
* Detail lingkungan yang tidak berlebihan.
* Penggunaan pencahayaan yang atmosferik.
* Proporsi lingkungan terhadap karakter.
* Pemandangan yang terasa luas.
* Pemisahan foreground, midground, dan background.
* Nuansa cinematic meskipun karakter dan animasinya sederhana.

Referensi tersebut hanya digunakan sebagai arahan kualitas dan komposisi visual. Jangan menyalin aset, karakter, maupun lokasi dari game tersebut.
ZABUZA tetap memiliki identitas fantasy adventure dengan dunia Elaris.

Ketentuan background
Perbarui seluruh background Chapter II agar:
* Lebih sederhana.
* Lebih bersih.
* Lebih bagus kualitas gambarnya.
* Lebih tajam dan HD tanpa menghilangkan format pixel art.
* Tidak terlihat seperti gambar beresolusi rendah yang diperbesar.
* Tidak terlihat seperti background yang di-zoom secara berlebihan.
* Tidak terlalu ramai.
* Tidak menggunakan pencahayaan atau efek glow yang berlebihan.
* Memiliki komposisi yang disengaja.
* Memiliki proporsi objek yang sesuai dengan ukuran karakter.
* Memiliki area playable yang nyaman dan jelas.

Jangan mengartikan HD sebagai mengubah pixel art menjadi ilustrasi realistis.
Gunakan resolusi aset yang cukup tinggi dengan pixel density yang konsisten.
Jangan sekadar memperbesar background lama.
Buat background baru apabila kualitas background lama memang tidak memenuhi standar.
Saya tidak ingin visual yang terlihat seperti AI slop, gambar generik, atau sekumpulan aset acak yang ditempelkan tanpa mempertimbangkan komposisi.

### 3. REVISI SCENE PEMBUKA — CAMPFIRE HILL MORNING
Perbaikan posisi karakter
Saat Chapter II dimulai, Najwa dan Daffa harus berada di dekat api unggun.
Jangan menempatkan mereka berjauhan atau muncul secara tiba-tiba di posisi yang tidak masuk akal.
Posisi awal harus sesuai dengan konteks bahwa mereka menghabiskan malam di tempat tersebut setelah mengalahkan Hollow Guardian.

Cutscene bangun tidur
Tambahkan cutscene bangun tidur sebelum dialog pembuka Chapter II.
Urutannya:
1. Layar fade in dari hitam.
2. Pemandangan Campfire Hill versi pagi terlihat.
3. Najwa dan Daffa terlihat sedang tidur atau beristirahat di dekat api unggun yang telah padam.
4. Daffa bangun terlebih dahulu.
5. Najwa kemudian bangun.
6. Kedua karakter beralih ke posisi berdiri.
7. Dialog pembuka Chapter II dimulai.
8. Setelah dialog selesai, pemain kembali mendapatkan kontrol Najwa.

Buat cutscene sederhana tetapi natural.
Jika membutuhkan sprite tidur, buat sprite tambahan dengan art style dan proporsi yang sama persis seperti sprite karakter utama.
Tidak perlu membuat animasi bangun tidur yang rumit.
Cukup gunakan beberapa frame atau pergantian pose yang meyakinkan, disertai transisi yang halus.
Jangan menambahkan mimpi buruk Najwa.
Pertahankan dialog pembuka yang sudah ada.

Revisi background Campfire Hill
Buat latar Campfire Hill pagi menjadi lebih luas dan memanjang secara horizontal.
Saya ingin pemain merasakan bahwa mereka berada di sebuah bukit luas, bukan pada sebuah background kecil yang diperbesar.
Pertahankan kontinuitas dengan ending Chapter I.
Lokasi api unggun, pemandangan Teluknaga, dan karakteristik geografis utama harus tetap dapat dikenali.
Tambahkan variasi lingkungan yang natural di sepanjang area playable.
Jangan memperpanjang map dengan mengulang gambar yang sama.

### 4. PERBARUI SELURUH SPRITE NPC CHAPTER II
Buat sprite baru untuk seluruh NPC Chapter II.
NPC yang harus diperbarui:
* Fatih.
* Nada.
* Bayu.
* Abiyan.
* NPC tambahan lain yang digunakan di Chapter II.

Jangan menggunakan sprite NPC Chapter I kemudian hanya mengganti warna rambut, warna pakaian, atau nama.
Setiap NPC harus memiliki identitas visual tersendiri.
Perhatikan:
* Bentuk rambut.
* Bentuk kepala.
* Wajah.
* Pakaian.
* Warna.
* Siluet.
* Aksesori.
* Usia karakter.
* Kepribadian karakter.

Namun, seluruh NPC tetap harus memiliki art style yang sama dengan Najwa, Daffa, dan NPC Chapter I yang sudah disetujui.
Gunakan sprite asli karakter utama sebagai referensi paling penting.
Jangan menghasilkan sprite yang terlalu detail, terlalu realistis, terlalu besar, atau memiliki pixel density berbeda.
Pertahankan konsistensi ukuran frame, posisi kaki, outline, shading, dan format spritesheet.
Najwa dan Daffa tidak boleh didesain ulang.

### 5. PERBARUI SELURUH SPRITE MONSTER CHAPTER II
Perbarui sprite monster dan musuh yang terdapat di Chapter II.
Saya tidak ingin seluruh monster terlihat memiliki wajah atau desain dasar yang sama.
Setiap jenis monster harus memiliki ciri visual yang berbeda.
Bedakan:
* Siluet tubuh.
* Bentuk kepala.
* Wajah.
* Mata.
* Postur.
* Ukuran.
* Tekstur tubuh.
* Warna.
* Efek serangan jika diperlukan.

Jangan hanya melakukan recolor monster lama.
Untuk monster hutan, gunakan desain yang sesuai dengan lingkungan Everwold, misalnya makhluk kayu, serigala hutan, serangga, atau makhluk yang terbentuk dari akar.
Variasikan desain sesuai tipe monster yang sudah digunakan dalam sistem combat.
Pertahankan mekanik combat yang sudah berjalan, kecuali perubahan tertentu memang diperlukan untuk menyesuaikan sprite baru.
Pastikan hitbox monster sesuai dengan bentuk visualnya.
Jangan membuat musuh terlihat terlalu besar dibandingkan karakter dan lingkungan.

### 6. PERBARUI ASET OBJEK CHAPTER II
Buat aset objek baru yang memiliki identitas tersendiri untuk Chapter II.
Jangan terus menggunakan aset objek Chapter I yang sama persis.
Perbarui objek seperti:
* Papan penunjuk arah.
* Papan informasi.
* Peti peralatan.
* Gerobak.
* Katrol.
* Roda gigi.
* Tali.
* Tuas.
* Perlengkapan kayu.
* Gerbang.
* Pipa irigasi.
* Peralatan pandai besi.
* Objek puzzle.
* Dekorasi desa.
* Peralatan penduduk.
* Benda interaktif lainnya.

Aset baru tetap harus mengikuti format pixel art ZABUZA.
Pastikan seluruh objek memiliki ukuran yang masuk akal jika dibandingkan dengan tinggi Najwa.
Jangan mengulangi masalah objek terlalu besar, terlalu kecil, atau terlihat seperti gambar yang ditempelkan secara sembarangan.
Aset antarmuka dan komponen sistem yang memang harus konsisten, seperti ikon HUD dan tombol interaksi, boleh menggunakan sistem lama.

### 7. REVISI PUZZLE DEREK FERI — PERAHU GETEK
Ganti seluruh penyebutan feri menjadi Perahu Getek pada versi bahasa Indonesia.
Sesuaikan penamaan dalam dialog, objective, UI puzzle, dan deskripsi interaksi.
Untuk versi bahasa Inggris, gunakan istilah yang sesuai dengan perahu kayu penyeberangan sederhana.
Jangan membuat kendaraan tersebut terlihat seperti kapal feri modern atau platform transportasi yang terlalu kompleks.

Revisi konsep puzzle
Ubah puzzle perbaikan katrol menjadi puzzle visual berbasis drag-and-drop.
Saya ingin pemain benar-benar memindahkan atau menggeser gambar komponen ke posisi yang tepat.
Jangan menggunakan puzzle yang hanya terdiri dari tombol teks, pilihan dropdown, atau daftar urutan instruksi.
Buat tampilan mekanisme katrol yang utuh.
Tampilkan:
* Rangka mekanisme kayu.
* Poros penggerak.
* Roda gigi.
* Jalur tali.
* Katrol.
* Pengunci.
* Tuas rem.
* Slot komponen yang hilang.

Komponen yang dikumpulkan pemain harus muncul sebagai gambar fisik di bagian penyimpanan puzzle.
Pemain dapat menyeret komponen tersebut ke posisi yang dianggap tepat.
Jika memungkinkan, beberapa komponen juga dapat diputar untuk menyesuaikan orientasi.

Tingkat kesulitan
Puzzle tidak boleh terlalu mudah.
Jangan memberikan bayangan bentuk yang langsung membocorkan seluruh posisi jawaban.
Pemain harus memperhatikan:
* Ukuran komponen.
* Bentuk poros.
* Hubungan antarroda gigi.
* Arah jalur tali.
* Posisi pengunci.
* Fungsi setiap bagian.

Berikan diagram mekanisme yang membantu pemain memahami cara kerja katrol, tetapi jangan langsung memberikan solusi lengkap.
Setelah seluruh komponen ditempatkan, pemain menekan tombol untuk menguji mekanisme.
Jika konfigurasi salah, berikan feedback visual atau mekanis yang relevan.
Contoh:
* Roda gigi tidak saling terhubung.
* Jalur tali belum benar.
* Poros belum terkunci.
* Katrol tidak dapat berputar.

Jangan menghancurkan komponen atau mengharuskan pemain mencarinya kembali ketika salah.
Sediakan tombol reset.
Pastikan puzzle dapat dimainkan menggunakan mouse dan touch control apabila game mendukung perangkat mobile.

Perbaikan aset komponen katrol
Buat aset komponen yang terlihat jelas ketika berada di map.
Roda gigi, tali, pengunci, dan komponen lainnya harus terlihat sebagai objek fisik yang dapat ditemukan pemain.
Jangan membuatnya terlalu kecil atau sulit dibedakan dari dekorasi background.
Tambahkan efek glow tipis atau kilauan berkala pada quest item.
Efek tersebut harus halus dan tidak merusak art style.
Ketika pemain mengambil komponen, gunakan notifikasi item yang konsisten dengan UI game.

Standar UI puzzle
Perbagus seluruh interface puzzle ini.
Gunakan pendekatan visual seperti sebuah mekanisme kayu dan besi yang benar-benar sedang diperbaiki.
Hindari UI generik seperti formulir website.
Pastikan ukuran komponen, teks, dan interaksi cukup besar untuk digunakan dengan nyaman.

### 8. REVISI SCENE PENYEBERANGAN PERAHU GETEK
Ganti desain feri saat ini menjadi perahu kayu sederhana.
Perahu harus memiliki bentuk yang jelas, menarik, dan proporsional terhadap Najwa dan Daffa.
Buat aset perahu sebagai objek terpisah dari background.
Jangan menggambar perahu permanen sebagai bagian dari background.

Perbaikan lingkungan sungai
Perluas area sungai secara horizontal.
Saya ingin penyeberangan terasa seperti benar-benar melintasi sungai yang luas.
Perbarui visual air agar lebih bagus.
Tambahkan:
* Lapisan permukaan air.
* Gelombang kecil.
* Pantulan cahaya yang sederhana.
* Riak air di sekitar perahu.
* Jejak pergerakan air di belakang perahu.
* Variasi warna yang natural.
* Foreground air apabila diperlukan.

Elemen air harus tetap berupa pixel art.
Hindari gradient air sederhana yang terlihat seperti placeholder.

Animasi perahu
Perbagus animasi ketika perahu bergerak.
Gunakan:
* Pergerakan horizontal yang halus.
* Sedikit gerakan naik-turun mengikuti air.
* Riak yang mengikuti posisi perahu.
* Perubahan kecepatan yang natural saat berangkat dan berhenti.
* Kamera yang mengikuti perjalanan perahu dengan halus.

Najwa dan Daffa harus tetap berada di atas perahu selama penyeberangan.
Pastikan posisi kaki mereka sesuai dengan permukaan perahu.
Jangan sampai karakter terlihat melayang, tenggelam, tertinggal, atau bergeser keluar dari perahu.
Tidak perlu membuat animasi mendayung yang rumit.
Gunakan pendekatan sederhana tetapi meyakinkan.
Pertahankan percakapan yang terjadi selama penyeberangan.

### 9. ROMBAK TOTAL PUZZLE EVERWOLD FOREST
Hapus konsep puzzle navigasi hutan lama yang hanya mengandalkan penanda jalan atau pilihan jalur sederhana.
Ganti dengan puzzle baru berbasis gua dan tiga gerbang misterius.
Puzzle ini harus menjadi salah satu bagian paling menarik dan sulit dalam Chapter II.

Perubahan latar Everwold Forest
Perbarui background hutan Everwold sesuai standar visual baru.
Di ujung hutan, buat sebuah pintu masuk gua yang besar, terlihat natural, dan menarik secara visual.
Pemain harus berjalan menuju gua tersebut.
Ketika Najwa berinteraksi dengan pintu masuk gua, lakukan transisi menuju latar gua baru.
Jangan menjadikan gua sekadar dekorasi background.
Pintu masuk harus berfungsi sebagai lokasi transisi yang nyata.

### 10. TIGA LATAR GUA BARU
Tambahkan tiga map gua baru.
Nama internal dapat menggunakan:
* Everwold Cave I.
* Everwold Cave II.
* Everwold Cave III.

Ketiganya harus memiliki desain visual yang berbeda, tetapi tetap terasa sebagai bagian dari sistem gua yang sama.

Cave I
Suasana gua bagian luar.
Gunakan:
* Batu dan akar pohon.
* Lumut.
* Cahaya alami dari celah gua.
* Pilar batu tua.
* Tiga gerbang misterius.

Cave II
Suasana gua yang lebih dalam.
Gunakan:
* Struktur batu yang lebih besar.
* Reruntuhan arsitektur kuno.
* Akar yang menjalar di dinding.
* Pencahayaan yang lebih redup.
* Tiga gerbang dengan komposisi berbeda.

Cave III
Bagian gua paling dalam.
Gunakan:
* Ruangan yang lebih monumental.
* Pilar dan ukiran kuno.
* Pencahayaan misterius tetapi tidak berlebihan.
* Komposisi yang membuat pemain merasa semakin jauh masuk ke dalam gua.
* Tiga gerbang.

Buat background gua dengan kualitas pixel art yang tajam dan konsisten.
Jangan sekadar menggunakan satu background yang sama kemudian mengganti warnanya.

### 11. MEKANIK PUZZLE TIGA GERBANG
Setiap map gua memiliki tiga gerbang yang dapat dipilih pemain.
Gerbang kiri, tengah, dan kanan.
Gerbang harus dibuat sebagai aset objek terpisah.
Jangan membuat gerbang hanya sebagai bagian dari gambar background.
Setiap gerbang harus memiliki:
* Sprite sendiri.
* Posisi fisik.
* Interaction hitbox.
* Prompt interaksi.
* Efek ketika diaktifkan.
* Transisi menuju lokasi berikutnya.

Pemain harus memilih gerbang yang benar sebanyak tiga kali secara berturut-turut.

Alur keberhasilan
Cave I:
Pilih gerbang yang benar untuk menuju Cave II.
Cave II:
Pilih gerbang yang benar untuk menuju Cave III.
Cave III:
Pilih gerbang yang benar untuk keluar dari gua.
Setelah berhasil melewati ketiga gerbang, pemain tiba di lokasi baru yang berisi peninggalan obat-obatan kerajaan yang terlantar.

Randomisasi jawaban
Posisi gerbang yang benar harus diacak.
Jangan menggunakan pola yang selalu sama.
Contoh kemungkinan pola:
* Kiri, kanan, tengah.
* Tengah, tengah, kanan.
* Kanan, kiri, kiri.
* Kanan, tengah, kanan.

Gunakan sistem randomisasi yang memungkinkan seluruh kombinasi valid.
Jangan mengacak jawaban setiap kali pemain mendekati sebuah pintu.
Pola harus disimpan selama satu rangkaian percobaan agar pemain dapat belajar dari kesalahan.
Simpan pola dan progress puzzle dalam save data.
Reload game tidak boleh menyebabkan pola berubah secara tiba-tiba.

Tingkat kesulitan
Saya ingin puzzle ini sangat sulit.
Buat pemain merasa seperti sedang terjebak dalam gua yang membingungkan.
Namun, jangan membuat puzzle sepenuhnya bergantung pada tebakan acak.
Tambahkan petunjuk lingkungan yang halus, misalnya:
* Ukiran kecil di sekitar gerbang.
* Pola retakan batu.
* Susunan lentera.
* Simbol yang berhubungan dengan petunjuk sebelumnya.
* Arah akar.
* Tanda yang hanya terlihat setelah diperiksa.

Petunjuk tidak boleh langsung memberitahukan jawaban.
Pemain harus mengamati dan menghubungkan informasi.
Petunjuk harus sesuai dengan pola yang diacak pada sesi tersebut.
Jangan membuat gerbang yang benar memiliki glow terang atau indikator objective langsung.
Buat ketiga gerbang terlihat sama-sama meyakinkan.

Konsekuensi memilih gerbang salah
Jika pemain memilih gerbang yang salah, acak salah satu dari dua konsekuensi berikut:
1. Pemain dikirim ke bagian gua yang berisi beberapa monster dan harus mengalahkan mereka sebelum dapat kembali.
2. Pemain dikirim kembali ke gua sebelumnya atau ke Cave I.

Pilihan yang salah harus memutus rangkaian tiga jawaban benar berturut-turut.
Gunakan ketiga map gua yang tersedia untuk menciptakan encounter tersebut.
Area monster dapat menggunakan konfigurasi berbeda dari map gua yang sudah ada.
Tidak perlu membuat background baru khusus setiap kesalahan.
Jangan membuat pemain terjebak dalam pertarungan tanpa jalan keluar.
Pastikan monster dapat dikalahkan dengan kemampuan Najwa pada tahap cerita ini, sebelum mempelajari Crescent Break.

Tampilan puzzle
Jangan membuat puzzle ini hanya sebagai popup pemilihan tombol kiri, tengah, atau kanan.
Saya ingin pemain secara fisik:
* Berjalan di dalam gua.
* Mengamati lingkungan.
* Mendekati gerbang.
* Berinteraksi dengan gerbang.
* Mengalami perpindahan map.

Gunakan transisi fade singkat supaya perpindahan antargua terasa misterius.

### 12. CUTSCENE RAHASIA DAFFA SETELAH SEPULUH KESALAHAN
Tambahkan mekanik bantuan khusus dari Daffa.
Hitung jumlah kesalahan pemilihan gerbang secara kumulatif.
Jika pemain telah memilih gerbang yang salah sebanyak sepuluh kali, aktifkan cutscene khusus.
Jangan mengatur ulang jumlah kesalahan ketika pemain:
* Berpindah gua.
* Mengalahkan monster.
* Kembali ke gua sebelumnya.
* Mati.
* Menyimpan dan membuka kembali game.

Simpan jumlah kesalahan dalam state puzzle.
Apabila kesalahan kesepuluh mengirim pemain ke encounter monster, selesaikan encounter tersebut terlebih dahulu sebelum mengaktifkan cutscene Daffa.

Cutscene
Setelah Najwa kembali berada di area pemilihan gerbang, Daffa tiba-tiba menawarkan bantuan.
Dialog awal Daffa harus menggunakan kalimat berikut:
Daffa: "Kali ini mau coba keberuntunganku?"
Najwa menyetujui.
Najwa: "Emangnya kamu tahu jalan keluarnya?"
Daffa: "Nggak. Tapi kayaknya kita udah cukup lama di sini."
Daffa kemudian berjalan menuju gerbang yang benar.
Najwa mengikutinya.
Daffa secara mengejutkan berhasil memilih ketiga gerbang yang benar secara berturut-turut.
Buat urutan cutscene sederhana menggunakan:
* Animasi berjalan yang sudah tersedia.
* Sprite idle.
* Dialogue box.
* Camera follow.
* Penguncian kontrol sementara.
* Fade transition antargua.

Tidak perlu membuat animasi karakter baru yang rumit.
Jangan membuat Daffa terlihat menggunakan sihir atau kekuatan khusus.
Jangan memberikan penjelasan bahwa Daffa mengetahui jawabannya sejak awal.
Tujuan adegan ini adalah memberikan sedikit misteri mengenai Daffa tanpa membocorkan perkembangan cerita pada chapter berikutnya.

Setelah keluar dari gua
Najwa dan Daffa tiba di lokasi obat-obatan kerajaan yang terlantar.
Sebelum pemain dapat mulai mengeksplorasi, aktifkan dialog wajib.
Najwa: "Tunggu... kamu barusan milih tiga gerbang yang benar. Berturut-turut."
Daffa: "Iya?"
Najwa: "Kamu yakin tadi cuma nebak?"
Daffa: "This is my lucky day, I guess."
Gunakan kalimat bahasa Inggris terakhir tersebut secara persis.
Jangan menambahkan penjelasan lain.
Jangan membuat musik berubah menjadi menyeramkan.
Jangan memberikan ekspresi jahat kepada Daffa.
Biarkan percakapan terasa natural, sedikit aneh, tetapi tetap ringan.
Setelah dialog selesai, kembalikan kontrol kepada pemain.
Jika pemain menyelesaikan puzzle tanpa mencapai sepuluh kesalahan, jangan jalankan cutscene bantuan rahasia ini.
Gunakan dialog keluar gua yang normal.

Pencegahan bug
Pastikan cutscene bantuan hanya dapat terjadi satu kali.
Pastikan pemain tidak kehilangan kontrol permanen setelah cutscene.
Pastikan sistem objective mengenali puzzle sebagai selesai setelah Daffa berhasil menuntun Najwa keluar.
Simpan status penyelesaian puzzle dan cutscene bantuan.

### 13. LATAR BARU — ABANDONED ROYAL SUPPLIES
Setelah keluar dari gua, buat sebuah latar baru yang berisi peninggalan bantuan medis kerajaan.
Lokasi ini merupakan bagian cerita yang menghubungkan Everwold dengan Arunika.
Buat lingkungan seperti:
* Jalan lama yang sudah ditinggalkan.
* Gerobak kerajaan yang rusak.
* Peti obat-obatan.
* Botol obat kosong.
* Kain atau banner kerajaan.
* Perlengkapan pengiriman.
* Dokumen lama.
* Tanaman liar yang menutupi sebagian objek.

Buat seluruh objek penting sebagai aset interaktif yang terpisah.
Pertahankan objective investigasi yang sudah ada.
Pemain harus memeriksa peninggalan obat-obatan tersebut dan menemukan hubungan antara kerajaan dan Arunika.
Jangan mengungkap penyebab Ashening secara lengkap.
Lokasi ini hanya memberikan bukti awal untuk perkembangan cerita selanjutnya.
Setelah investigasi selesai, pemain melanjutkan perjalanan menuju Arunika.

### 14. HAPUS PUZZLE KATROL KOTAK KAYU EVERWOLD
Hapus puzzle katrol, lift, atau pengangkat kotak kayu yang sebelumnya terdapat di Everwold Forest.
Puzzle tersebut tidak diperlukan lagi karena sudah digantikan oleh rangkaian puzzle gua tiga gerbang.
Hapus seluruh hal yang terkait dengan puzzle tersebut apabila tidak digunakan oleh sistem lain:
* Trigger puzzle.
* Objective.
* Dialogue tutorial.
* Item khusus.
* UI puzzle.
* Gerbang progression yang bergantung pada puzzle tersebut.
* Notifikasi penyelesaian.
* Referensi pada dokumentasi Chapter II.
* Penghitungan progress puzzle yang lama.

Jangan menghapus komponen kode bersama yang masih digunakan oleh Chapter I atau puzzle lainnya.
Pastikan penghapusan puzzle tersebut tidak menyebabkan objective terhenti atau progression Chapter II mengalami softlock.
Perbarui urutan objective sehingga pemain diarahkan menuju gua dan bukan menuju puzzle lift lama.

### 15. PERBAIKI NPC NADA YANG MENGHILANG
Perbaiki masalah NPC Nada yang menghilang setelah menyelesaikan dialog.
Nada harus tetap berada di lokasi yang sesuai setelah dialog selesai.
Jangan menghapus sprite Nada hanya karena objective percakapannya telah diselesaikan.
Nada merupakan karakter yang penting dalam cerita Arunika.
Ia harus tetap hadir ketika pemain:
* Selesai berbicara dengannya.
* Berjalan menjauh.
* Menyelesaikan puzzle irigasi.
* Kembali setelah berbicara dengan Bayu.
* Menyelesaikan investigasi.
* Kembali ke Arunika setelah mengalahkan boss.
* Menyimpan dan membuka kembali permainan.

Apabila Nada perlu berpindah tempat berdasarkan cerita, gunakan perpindahan yang jelas dan logis.
Jangan membuatnya menghilang tanpa alasan.
Periksa juga NPC lainnya untuk memastikan tidak terdapat masalah serupa.

### 16. ROMBAK DESA ARUNIKA
Perbarui seluruh background Desa Arunika dengan kualitas visual baru.
Gunakan referensi komposisi lingkungan A Space for the Unbound.
Buat desa terasa seperti sebuah lokasi nyata yang memiliki sejarah dan kehidupan, meskipun banyak penduduknya telah meninggalkan tempat tersebut.
Saya ingin visual yang:
* Lebih sederhana.
* Lebih bagus.
* Lebih tajam.
* Lebih natural.
* Tidak terlalu ramai.
* Tidak terlihat seperti gambar yang diperbesar.
* Memiliki komposisi yang konsisten.
* Memiliki proporsi bangunan dan objek yang sesuai karakter.

Jangan membuat desa Arunika sekadar satu background panjang yang dipenuhi semua objective sekaligus.

Tambahkan latar sesuai kebutuhan cerita
Saya mengizinkan penambahan background baru untuk Arunika apabila hal tersebut meningkatkan kualitas eksplorasi, interaksi, dan storytelling.
Pembatasan jumlah tujuh map dari instruksi lama tidak lagi berlaku untuk revisi ini.
Sebagai arahan, bagi Arunika menjadi beberapa lokasi yang memiliki tujuan jelas.

Arunika Entrance
Area pertama ketika Najwa dan Daffa tiba di desa.
Berisi:
* Papan nama desa.
* Jalan masuk.
* Rumah-rumah yang mulai ditinggalkan.
* Fatih atau penduduk yang relevan.
* Pengenalan suasana desa.

Arunika Residential Area
Area permukiman dan tempat Nada berada.
Berisi:
* Rumah penduduk.
* Nada.
* Abiyan.
* Objek interaktif.
* Percakapan mengenai Ashening.
* Objective membantu penduduk.

Arunika Waterworks
Area khusus sistem irigasi.
Berisi:
* Reservoir.
* Pipa.
* Saluran air.
* Sumur.
* Mekanisme irigasi.
* Interface puzzle.

Bayu's Workshop
Area pandai besi dan tempat latihan Najwa.
Berisi:
* Bayu.
* Peralatan pandai besi.
* Bahan perbaikan pedang.
* Tungku.
* Boneka latihan.
* Tempat mempelajari Crescent Break.

Arunika Abandoned District
Area rumah-rumah yang ditinggalkan dan lokasi investigasi dokumen.
Berisi:
* Rumah kosong.
* Surat.
* Catatan medis.
* Dokumen kerajaan.
* Papan pengumuman.
* Objek yang mendukung environmental storytelling.

Jumlah dan pembagian lokasi tersebut dapat disesuaikan dengan kebutuhan implementasi, selama tidak mengurangi kualitas cerita.
Jangan menambah map hanya untuk memperpanjang durasi permainan.
Setiap map tambahan harus memiliki fungsi nyata.
Pertahankan sistem transisi yang konsisten dengan game.

### 17. ROMBAK TOTAL PUZZLE IRIGASI ARUNIKA
Perbaiki puzzle irigasi yang ada saat ini.
Saya ingin puzzle berbentuk jaringan pipa yang terlihat secara visual, bukan sekadar tombol katup atau garis sederhana.
Pemain harus memutar bagian-bagian pipa hingga membentuk jalur air yang benar.

Desain puzzle
Buat sebuah grid pipa berukuran besar.
Gunakan minimal grid 7×7, atau 8×8 apabila tetap nyaman dibaca pada ukuran layar yang didukung game.
Sediakan:
* Pipa lurus.
* Pipa berbentuk siku.
* Pipa berbentuk T.
* Pipa persimpangan jika diperlukan.
* Pipa yang tidak dapat diputar.
* Beberapa pipa rusak.
* Sumber air.
* Satu pipa tujuan utama.

Hanya ada satu tujuan akhir yang harus dialiri air.
Jangan menggunakan sistem dua tujuan seperti pada puzzle sebelumnya.

Mekanik interaksi
Pemain dapat menekan atau mengklik bagian pipa untuk memutarnya sebesar 90 derajat.
Rotasi harus terlihat secara visual.
Pemain harus menyusun jalur dari sumber air menuju pipa tujuan.
Tambahkan banyak komponen pengecoh dan jalur buntu.
Beberapa pipa dapat terlihat terhubung tetapi sebenarnya mengalirkan air ke jalur yang salah.
Puzzle harus benar-benar menantang.
Jangan membuat jalur yang terlalu pendek atau langsung terlihat.

Syarat keberhasilan
Puzzle dinyatakan selesai apabila:
1. Sumber air terhubung ke pipa tujuan.
2. Jalur yang dialiri air memiliki sambungan yang benar.
3. Air tidak bocor melalui ujung pipa yang terbuka.
4. Air tidak masuk ke saluran rusak.
5. Seluruh aturan jaringan terpenuhi.

Pipa yang tidak digunakan dalam jalur aktif tidak perlu disambungkan secara paksa.

Visual aliran air
Buat visual aliran air yang bagus.
Ketika pemain menguji mekanisme:
* Air mulai bergerak dari sumber.
* Air mengisi bagian pipa yang terhubung.
* Aliran terlihat berjalan secara bertahap.
* Kebocoran diberikan efek visual yang jelas.
* Jalur yang tidak terhubung tetap kosong.
* Ketika berhasil, air mencapai pipa tujuan.
* Mainkan efek suara air mengalir dan puzzle success.

Gunakan aset pipa pixel art yang dirancang dengan baik.
Pipa harus terlihat seperti pipa sungguhan dalam dunia fantasy ZABUZA.
Jangan menggunakan garis CSS atau kotak polos sebagai visual akhir.

Tingkat kesulitan dan validasi
Gunakan pola awal yang diacak atau konfigurasi yang telah dirancang dengan baik.
Pastikan setiap konfigurasi memiliki minimal satu solusi valid.
Apabila menggunakan randomisasi, buat konfigurasi solusi terlebih dahulu kemudian acak orientasi komponennya.
Jangan menghasilkan papan acak tanpa memeriksa apakah dapat diselesaikan.
Buat validator atau automated test untuk memastikan puzzle dapat diselesaikan.
Puzzle harus memerlukan cukup banyak rotasi dan penalaran.
Jangan membocorkan jalur jawaban melalui warna, indikator, atau highlight permanen.
Sediakan:
* Tombol reset.
* Tombol pengujian aliran.
* Petunjuk mekanisme.
* Feedback kegagalan.
* Feedback keberhasilan.

Pastikan interface tetap nyaman digunakan dengan mouse dan touchscreen.

### 18. PERBAIKI PUZZLE DAN OBJECTIVE DI ARUNIKA
Evaluasi kembali seluruh puzzle dan aktivitas yang ada di Arunika.
Saya tidak ingin gameplay di desa hanya berupa berjalan menuju NPC, membaca dialog, mengambil item, lalu kembali.
Perbanyak interaksi nyata yang memiliki hubungan dengan cerita.

Objective membantu penduduk
Perbaiki interaksi mengambil air, mengisi wadah, dan menyerahkan persediaan kepada penduduk.
Buat objek yang dibutuhkan terlihat secara fisik dalam map.
Gunakan animasi sederhana atau perubahan state objek ketika interaksi berhasil.
Jangan hanya menampilkan notifikasi teks tanpa feedback visual.

Objective memperbaiki pedang Daffa
Perbagus area pandai besi.
Buat bahan perbaikan pedang sebagai aset yang dapat ditemukan dan diambil.
Gunakan sound effect yang sesuai.
Pertahankan cerita bahwa Bayu memperbaiki pedang Daffa tanpa mengganti gagang lamanya.
Tidak perlu animasi menempa yang rumit.

Training Crescent Break
Pertahankan Crescent Break sebagai satu-satunya skill pedang baru Chapter II.
Perbagus area latihan, aset boneka latihan, UI tutorial, dan feedback ketika pemain berhasil menggunakan skill.
Pastikan latihan terasa seperti proses mempelajari kemampuan baru, bukan hanya mengikuti teks.
Pertahankan unlock permanen skill tersebut.

Puzzle investigasi dokumen
Perbarui UI puzzle investigasi sejarah Arunika.
Buat dokumen sebagai aset visual yang menyerupai:
* Surat kerajaan.
* Catatan tabib.
* Dokumen pengiriman.
* Daftar wilayah.
* Surat permintaan bantuan.

Buat interface investigasi lebih menarik, seperti papan bukti atau meja berisi dokumen.
Pemain dapat memindahkan dokumen ke urutan kronologi yang benar.
Pertahankan fakta dan alur cerita yang sudah ditetapkan.
Jangan mengubah lore Ashening, Zabuza, atau hubungan kerajaan dengan Arunika tanpa instruksi.
Buat puzzle tetap menantang dan tidak langsung memberikan jawaban.

Interaksi NPC
Perbaiki posisi dan perilaku NPC.
Pastikan:
* NPC tetap terlihat setelah dialog.
* NPC menghadap arah yang sesuai.
* Interaction prompt muncul pada jarak yang wajar.
* Dialog tidak terpotong.
* Objective diperbarui dengan benar.
* NPC tidak menghalangi jalur karakter.
* NPC tidak muncul atau menghilang secara tiba-tiba.

Seluruh aktivitas tetap merupakan bagian dari main story.
Jangan menambahkan optional quest atau optional objective.

### 19. HAL-HAL YANG TIDAK BOLEH DIUBAH
Revisi ini tidak berarti seluruh game harus dirombak.
Pertahankan:
* Seluruh Chapter I.
* Desain karakter utama Najwa dan Daffa.
* Identitas utama ZABUZA.
* Main menu yang sudah disetujui.
* Sistem kontrol.
* Sistem save dan load.
* Sistem combat yang sudah berfungsi.
* Sistem companion Daffa.
* Sistem bahasa Inggris dan Indonesia.
* Crescent Break.
* Puzzle Heartwood yang tidak termasuk permintaan revisi.
* Rootbound King.
* Segel pertama Zabuza.
* Royal Binding Device.
* Surat untuk Suri.
* Ending Kingdom Overlook.
* Free roam setelah Chapter II.
* Hubungan persahabatan Najwa dan Daffa.
* Seluruh fondasi cerita untuk Chapter III dan IV.

Background dan aset monster pada bagian-bagian tersebut tetap dapat diperbarui sesuai standar visual baru, tetapi jangan mengubah mekanik maupun alur cerita yang tidak diminta.
Pertahankan juga integrasi Chapter I menuju Chapter II melalui Continue Journey.

### 20. PERTAHANKAN SISTEM RELIC SEBELUM BOSS
Jangan melupakan ketentuan penting dari instruksi sebelumnya.
Sebelum melawan Rootbound King, harus terdapat peti yang berisi tepat tiga Relic atau item yang menggunakan sistem healing Relic yang sudah ada dalam game.
Pemain wajib memiliki minimal lima Relic saat memulai pertarungan boss.
Jika Najwa mati, pemain harus kembali ke checkpoint sebelum boss dengan minimal lima Relic.
Pemain tidak perlu mengulang seluruh puzzle Heartwood.
Jangan menyebabkan duplikasi item.
Jangan membuat peti dapat dibuka berulang kali.
Pertahankan seluruh implementasi yang sudah bekerja pada sistem tersebut.
Lakukan regression test setelah revisi map, objective, puzzle, dan save data.

### 21. PERBARUI PROGRESSION CHAPTER II
Setelah revisi, urutan perjalanan utama menjadi:
Campfire Hill Morning.
Everwold Entrance.
Puzzle perbaikan katrol Perahu Getek.
Penyeberangan sungai.
Everwold Forest.
Pertemuan dan penyelamatan Fatih.
Pintu masuk gua.
Everwold Cave I.
Everwold Cave II.
Everwold Cave III.
Abandoned Royal Supplies.
Arunika Village dan lokasi-lokasi barunya.
Puzzle irigasi.
Pertemuan dengan Nada dan Abiyan.
Perbaikan pedang Daffa.
Latihan Crescent Break bersama Bayu.
Investigasi dokumen kerajaan.
Heartwood.
Puzzle Heartwood.
Checkpoint dan peti sebelum boss.
Rootbound King.
Segel pertama.
Kembali ke Arunika.
Surat untuk Suri.
Kingdom Overlook.
Chapter II Completed.
Free roam.

Sesuaikan penempatan dialog dan objective agar seluruh rangkaian tersebut terasa natural.
Pastikan seluruh objective lama yang tidak lagi relevan telah dihapus.
Jangan mempertahankan jumlah puzzle atau map lama apabila bertentangan dengan spesifikasi revisi ini.

### 22. STANDAR PEMBUATAN ASET
Jangan menyelesaikan pekerjaan dengan sekadar membuat placeholder.
Semua aset yang terlihat oleh pemain harus memiliki kualitas yang sesuai dengan game.
Untuk setiap aset baru:
1. Pelajari referensi visual yang sudah disetujui.
2. Buat aset yang konsisten dengan referensi.
3. Periksa ukuran dan proporsi.
4. Masukkan ke dalam game.
5. Jalankan game.
6. Lihat hasilnya dalam konteks gameplay.
7. Perbaiki apabila masih terlihat tidak sesuai.

Jangan menilai kualitas aset hanya dari file gambarnya.
Sebuah aset dapat terlihat bagus secara terpisah tetapi terlihat buruk ketika dimasukkan ke dalam game.
Periksa seluruh background dan sprite pada ukuran gameplay sebenarnya.
Pastikan tidak ada blur, distorsi, ketidaksesuaian pixel density, atau objek yang terlihat seperti hasil zoom.
Jika tersedia alat pembuatan gambar, gunakan dengan benar dan konsisten.
Jika tidak tersedia, gunakan metode pembuatan aset lain yang mampu memenuhi standar.
Jangan berpura-pura telah menghasilkan aset berkualitas tinggi apabila sebenarnya masih menggunakan placeholder.
Jangan mengklaim aset selesai jika belum diperiksa.

### 23. QUALITY ASSURANCE WAJIB
Setelah setiap bagian revisi selesai, jalankan game dan periksa hasilnya.
Jangan menunggu saya menemukan kesalahan yang sebenarnya dapat kamu temukan sendiri.

Pengujian opening
Pastikan:
* Najwa dan Daffa berada di dekat api unggun.
* Cutscene tidur dan bangun berjalan.
* Dialog dimulai setelah karakter bangun.
* Kontrol kembali kepada pemain.
* Background tidak terlihat di-zoom.

Pengujian visual
Periksa:
* Seluruh background Chapter II.
* Semua sprite NPC baru.
* Semua sprite monster baru.
* Aset objek.
* Perahu Getek.
* Permukaan air.
* Proporsi karakter dan lingkungan.
* Konsistensi art style.
* Kualitas visual pada desktop dan mobile.

Pengujian puzzle katrol
Pastikan:
* Komponen dapat digeser.
* Slot berfungsi dengan benar.
* Komponen dapat dikembalikan.
* Jawaban salah tidak menyebabkan softlock.
* Jawaban benar dapat menyelesaikan objective.
* Perahu dapat digunakan setelah puzzle berhasil.

Pengujian puzzle gua
Lakukan pengujian khusus untuk:
* Tiga gerbang pada setiap gua.
* Pola jawaban acak.
* Tiga jawaban benar berturut-turut.
* Gerbang salah.
* Encounter monster.
* Kembali ke gua sebelumnya.
* Penghitungan kesalahan.
* Kesalahan kesepuluh.
* Cutscene bantuan Daffa.
* Dialog setelah keluar dari gua.
* Save dan reload di tengah puzzle.
* Kematian selama encounter monster.
* Penyelesaian normal tanpa bantuan Daffa.

Pastikan bantuan Daffa benar-benar membawa pemain keluar dari gua.
Jangan menyebabkan loop tanpa akhir.

Pengujian Arunika
Pastikan:
* Nada tidak menghilang.
* Semua NPC dapat diajak berbicara.
* Transisi antarlatar berfungsi.
* Objective berjalan berurutan.
* Puzzle irigasi memiliki solusi.
* Rotasi pipa bekerja.
* Aliran air ditampilkan dengan benar.
* Crescent Break dapat dipelajari.
* Investigasi dokumen dapat diselesaikan.
* Pemain dapat meninggalkan Arunika setelah objective selesai.

Regression test
Jalankan kembali automated test yang sudah tersedia di repository.
Perbarui test Chapter II yang tidak lagi sesuai dengan puzzle lama.
Jangan menghapus test hanya supaya semua hasil terlihat lulus.
Tambahkan pengujian baru untuk mekanik tiga gerbang dan puzzle irigasi.
Pastikan perubahan tidak merusak Chapter I maupun bagian akhir Chapter II.
Lakukan pengujian save, load, checkpoint, relic, combat, dan companion.

### 24. SIMPAN SELURUH PROGRESS DAN INSTRUKSI TERBARU
Perbarui dokumentasi project secara berkala.
Gunakan:
* CLAUDE.md.
* AGENTS.md.
* CHAPTER_II.md.
* GAME_DESIGN.md.
* PROGRESS.md.
* SESSION_HANDOFF.md.
* ASSET_MANIFEST.md.
* CHANGELOG.md.
* RECOVERY.md.
* Dokumentasi bug dan testing yang tersedia.

Buat file tambahan:
CHAPTER_II_REVISION.md
Simpan seluruh instruksi revisi terbaru ini dalam file tersebut.
Jangan menghilangkan detail permintaan saya.
Tandai secara jelas bahwa instruksi terbaru menggantikan bagian spesifikasi lama yang bertentangan.
Dokumentasi harus mencatat:
* Instruksi terbaru.
* Pekerjaan yang belum dimulai.
* Pekerjaan yang sedang dilakukan.
* Pekerjaan yang selesai.
* Pekerjaan yang sudah diuji.
* Aset yang diperbarui.
* Bug yang ditemukan.
* Bug yang diperbaiki.
* Hasil pengujian.
* File yang berubah.
* Pekerjaan berikutnya.

Simpan progress setiap selesai satu bagian penting.
Jangan menunggu seluruh revisi selesai untuk memperbarui dokumentasi.
Project ini akan dikembangkan menggunakan Claude Code dan Codex secara bergantian.
Oleh karena itu, dokumentasi harus dapat dipahami oleh kedua coding agent.
Jika sesi berhenti karena usage limit, agent berikutnya harus dapat melanjutkan dari checkpoint terakhir tanpa mengulang pekerjaan.
Commit dan push perubahan ke GitHub melalui workflow yang sesuai.
Jangan menghapus branch, perubahan pengguna, atau riwayat project.

### 25. URUTAN PENGERJAAN
Kerjakan revisi secara terstruktur.

Tahap 1 — Audit
* Periksa implementasi Chapter II saat ini.
* Cocokkan instruksi terbaru dengan implementasi.
* Identifikasi seluruh aset dan sistem yang perlu diperbarui.
* Simpan spesifikasi revisi terbaru.

Tahap 2 — Visual
* Perbarui background Campfire Hill.
* Perbarui sprite NPC.
* Perbarui sprite monster.
* Perbarui aset objek.
* Tetapkan standar visual baru untuk Chapter II.

Tahap 3 — Campfire dan penyeberangan
* Perbaiki posisi awal karakter.
* Buat cutscene bangun tidur.
* Rombak puzzle katrol.
* Buat aset Perahu Getek.
* Perbaiki sungai dan animasi penyeberangan.

Tahap 4 — Everwold
* Perbarui background hutan.
* Buat pintu masuk gua.
* Buat tiga latar gua baru.
* Buat aset gerbang.
* Implementasikan mekanik pilihan gerbang.
* Implementasikan randomisasi.
* Implementasikan konsekuensi gerbang salah.
* Implementasikan bantuan Daffa setelah sepuluh kesalahan.
* Buat latar Abandoned Royal Supplies.
* Hapus puzzle lift lama.
* Perbaiki objective.

Tahap 5 — Arunika
* Perbarui seluruh visual desa.
* Tambahkan latar sesuai kebutuhan.
* Perbaiki bug Nada.
* Rombak puzzle irigasi.
* Perbagus objective penduduk.
* Perbagus workshop dan training.
* Perbagus investigasi dokumen.
* Pastikan seluruh NPC konsisten secara visual.

Tahap 6 — Penyempurnaan Chapter II
* Perbarui background lainnya sesuai standar visual.
* Periksa seluruh transisi.
* Periksa combat.
* Periksa companion.
* Pastikan bagian akhir Chapter II tetap berfungsi.

Tahap 7 — Pengujian menyeluruh
* Jalankan automated test.
* Jalankan browser playtest.
* Ambil screenshot hasil gameplay.
* Evaluasi kualitas visual.
* Perbaiki semua masalah yang ditemukan.
* Periksa save dan reload.
* Periksa sistem relic.
* Perbarui dokumentasi.
* Commit perubahan yang sudah diverifikasi.

### 26. KRITERIA HASIL AKHIR
Saya menganggap revisi ini selesai apabila:
* Opening Chapter II memiliki cutscene bangun tidur.
* Najwa dan Daffa berada di dekat api unggun saat opening.
* Background Chapter II lebih sederhana, tajam, luas, dan berkualitas.
* Campfire Hill pagi lebih memanjang dan tidak terlihat di-zoom.
* Seluruh NPC Chapter II memiliki desain sprite baru.
* Monster memiliki desain wajah dan siluet yang berbeda.
* Aset objek Chapter II memiliki identitas visual baru.
* Puzzle katrol menggunakan interaksi drag-and-drop.
* Komponen puzzle terlihat jelas di map.
* Perahu Getek dan visual air terlihat bagus.
* Animasi penyeberangan berjalan halus.
* Tiga map gua baru tersedia.
* Setiap gua memiliki tiga gerbang interaktif.
* Puzzle gerbang menggunakan pola acak.
* Pemain harus memilih tiga gerbang benar berturut-turut.
* Pilihan yang salah memiliki konsekuensi.
* Daffa membantu setelah sepuluh kesalahan.
* Dialog bantuan Daffa sesuai instruksi.
* Latar obat-obatan terlantar tersedia setelah keluar dari gua.
* Puzzle lift lama telah dihapus sepenuhnya.
* Nada tidak menghilang setelah dialog.
* Puzzle irigasi berbasis rotasi pipa berfungsi.
* Puzzle irigasi sulit tetapi dapat diselesaikan.
* Desa Arunika memiliki visual dan pembagian area yang lebih baik.
* Puzzle dan objective Arunika memiliki interaksi visual yang lebih menarik.
* Crescent Break tetap berfungsi.
* Bagian akhir Chapter II tetap dapat diselesaikan.
* Sistem lima Relic sebelum boss dan setelah respawn tetap berfungsi.
* Chapter I tidak rusak.
* Tidak ada softlock.
* Tidak ada aset placeholder yang terlihat oleh pemain.
* Dokumentasi dan progress telah disimpan.

Jangan mengklaim pekerjaan selesai apabila masih ada fitur penting yang belum diuji atau belum diimplementasikan.

### 27. ARAHAN TERAKHIR
Saya ingin kamu bertindak sebagai game developer, game designer, pixel art director, dan quality assurance yang memahami project ini secara menyeluruh.
Jangan sekadar memenuhi daftar instruksi secara teknis.
Perhatikan apakah hasilnya benar-benar bagus ketika dimainkan.
Saya sangat memperhatikan kualitas background, sprite, proporsi karakter, kualitas UI puzzle, keindahan lingkungan, dan kenyamanan interaksi.
ZABUZA harus terasa seperti game indie yang dibuat dengan perhatian terhadap detail, bukan kumpulan aset generik yang dirangkai secara otomatis.
Gunakan seluruh pelajaran dari pengembangan Chapter I.
Jangan mengulangi kesalahan yang sudah pernah diperbaiki.
Jika sebuah background masih terlihat buruk, perbaiki.
Jika sebuah puzzle masih terlihat seperti UI website, desain ulang.
Jika sebuah sprite tidak sesuai art style, buat ulang.
Jika sebuah objective terasa tidak natural, rapikan interaksinya.
Jika sebuah fitur menyebabkan bug, selesaikan masalahnya sebelum melanjutkan.
Lakukan evaluasi visual secara mandiri.
Jangan menunggu saya memberikan revisi untuk setiap kesalahan kecil.
Pertahankan semua bagian game yang sudah baik.
Simpan perkembangan secara berkala agar project dapat dilanjutkan kapan saja oleh Claude Code maupun Codex.
Sekarang mulai implementasikan seluruh revisi tersebut pada project ZABUZA yang sudah ada.

(Added by the user after the request: "sebagian progress revisi ini sudah dilakukan tapi saya tidak tau progressnya sampai mana tolong konfirmasi dulu". The audit found nothing in the repository; the user replied "oh yaudah kalau gitu lu aja yang buat", meaning: implement it from the start.)

### A.7 Session log 2026-12-07 (Claude Code, engine pass)
- [x] Global objective sequence across maps (`forest-story.js` `sequence`, `progress`, `routeLink`, `actorSpot`). Older saves resume after their last finished group.
- [x] Map links: linear links open when the story needs them; the five Arunika areas (`arunika` = Entrance, `arunikaHomes`, `arunikaWater`, `arunikaForge`, `arunikaDistrict`) link both ways.
- [x] Nada fix: every NPC stands at their current objective, else where they last finished one (Fatih rests at the Arunika Entrance after the rescue), else where they first appear. Idle NPCs can be spoken to (short bilingual ambient lines).
- [x] Trail and lift puzzles removed (code, drawing, test driver).
- [x] Caves I–III with three gates each (`cave-rules.js`, `caves.js`): pattern drawn once and saved in `s.cave`; clues are lantern count plus carved row (I), roots (II), and the sign twice refused (III), validated over all 27 patterns. A wrong gate is either an ambush in a random cave, then back to Cave I, or straight back to Cave I. Ten cumulative mistakes trigger Daffa's one-time guide with the exact lines, which resumes after a reload. Normal and helped exit dialogues are in Supplies.
- [x] Abandoned Royal Supplies map: bottles, crates, shipment, banner, wagon.
- [~] New maps use borrowed crops of existing plates (`scenery.js` `borrow`) until the user's GPT backgrounds arrive. The gates, lanterns and roots are code-drawn.
- Tests: `tests/caves.py` (new), `tests/forest-rules.mjs` (routing, NPC persistence, cave validation), `tests/forest.py` (whole chapter incl. a wrong gate), `tests/forest-retry.py`, `tests/chapter.py`, `tests/feedback.py`: all PASS.

### A.8 Session log 2026-12-07 (Claude Code, up to Abandoned Royal Supplies)
The user's batch: pixelcore method for art, better Campfire Hill and River Crossing objects, root-themed monsters, a drag-and-drop Perahu Getek board with animation, a claim sound, Fatih cowering until the monsters are gone, clueless caves with the guide after ten mistakes in total, no reload after an ambush, Daffa walking while he guides, and work only as far as Abandoned Royal Supplies.
- [x] Campfire Hill and river pickups redrawn (`forest-art.js` `objectArt`: bread basket, tonic crate, broken sword, drive gear, small gear, rope coil, lock pin, brake lever, jetty winch). Ramps lit from the upper left, an outside ink edge, contact shadows.
- [x] Perahu Getek repair is a drag-and-drop board (`getek-board.js`, `GetekBoard`): parts snap to fittings, a brake tween, glow on valid fittings, a judder and sparks on a failed test, then the crank, gears, drum and raft move and the board closes. `getekCheck` is validated over all 2,496 rigs (one solution). The notice board shows `MANUAL`.
- [x] The jetty's left end now ramps down to the bank (`getek.js` `drawJetty`, ferrybank profile).
- [x] Claim sound (`audio.js` `claim`) on every pickup.
- [x] Fatih's `cower` row (`tools/paint_chapter2_npcs.py`, `fatih.png` 800×840) while live enemies remain in Everwold.
- [x] Caves are clueless: the carvings are decoration, and every mistake redraws the way (`cave-rules.js` `mistake`). Daffa's guide comes after ten mistakes in total (`HELP_AFTER`). Ambushes always wait in Cave I and are fought where they stand; clearing one doesn't reload, and the player still has to choose a gate. Daffa's walk cycle plays during the guide (`forest.motion` feeds his `distance`).
- [x] Root-born monsters (`tools/paint_chapter2_creatures.py`): thornhound (`wolf` AI), sporemoth (`wisp` AI), rootling (`bark` and `slime` AI). In Chapter II, `render.js` `FOREST_LOOK` maps the AI kinds to these sheets. Chapter I is unchanged.
- [x] Cave gates redrawn as stone archways with voussoirs, a carved keystone, a threshold, moss and roots, cached per carving. Iron lamps hang on chains from the vault, with a breathing flame and a warm halo.
- [x] Supplies objects: dispensary bottles with wax stamps (one fallen), a pried-open medicine crate with straw and empty slots, the shipping ledger with its seal, and a torn royal banner whose hem moves. All carry the same gold crest. The wagon is in the painted plate and keeps its amber "!".
- Tests (scratch copy): mechanics, forest-rules, forest.py, caves.py, forest-retry.py, chapter.py and feedback.py all PASS.
- Not done (outside "up to Supplies"): Arunika and later maps, the 7×7 irrigation board, and the Arunika-onward art standard.

### A.9 Session log 2026-12-07 (Claude Code, Arunika batch)
The user's batch: their four Arunika paintings; puzzle UIs with pixelcore art, animation and SFX; every Arunika object remade with pixelcore and placed to the paintings; a better Crescent Break lesson (dummy art and animation, more interactive, a remade skill effect made with pixelcore, Daffa sits out with "Kamu nggak latihan?" / "Aku sudah jago", then follows again); an objective hint that names the task and its place; Abiyan running in from the left at the Heartwood gate instead of standing in the Abandoned District; a new Arunika theme and a tense one for the Abandoned District.
- [x] The user's four paintings are integrated as `arunikaHomes`, `arunikaWater`, `arunikaForge` and `arunikaDistrict` (`tools/integrate_art.py`), and the maps are re-laid to them.
- [x] Arunika objects are a pixelcore atlas (`assets/props/arunika.png`, `arunika-sprites.js`, `arunika-art.js`; `ar:` kinds in `props.js`/`forest-art.js`): water jars dry and full, reservoir, diagram, valve manifold, buckets, iron, charcoal, documents, records, the carved stele, and the training dummy set. The house jars are now pour objectives, so they stay on screen.
- [x] Waterworks board art (`assets/props/waterworks-board.png`, `tools/pixelcore/boards ?part=water`): a stone wall, cistern, 30 pre-lit pipe squares (dry and wet for every opening mask), and a tank. Turns animate, water fills each square from the centre, bubbles and motes move.
- [x] The Missing Records is a new canvas board (`records-board.js`, art `records-board.png`, `?part=records`): drag the five documents onto a cork timeline, tap the tags' halves to set the months, pin it (the thread shakes when the intervals disagree, and Daffa hints after two tries), then a wax seal falls and the four conclusions appear as parchment buttons. New SFX: `paper`, `pin`, `stamp`. The rules are unchanged (`evaluate('records')`).
- [x] Crescent lesson (`training.js`): five stages (three J hits; dodge the dummy's arm on its flash and counter, twice; break a plank guard with L; L then J J before the guard returns; one L through two dummies). It has spring-leaning dummies, straw and shard particles, pop texts, hit pips and a stage track. Daffa walks to the bench, sits, has the new exchange, and gets up with a line once the lesson ends.
- [x] Crescent Break effect: 16 pixelcore frames (`assets/props/crescent.png`, `crescent-fx.js`, `tools/pixelcore/crescent`) plus afterimages; the old procedural arc is gone.
- [x] The objective HUD shows the instruction and, under it, its place.
- [x] Abiyan's goodbye: he stays hidden in the Abandoned District, runs in from the left as Najwa nears the Heartwood gate, then the promise dialogue plays.
- [x] Score: `arunika` (all four village areas) and `abandoned` (Abandoned District) in `score.py`, rendered to OGG.
- Tests (scratch copy): see A.6-style results in `SESSION_HANDOFF.md` for this date. `forest-inputs.js` now drives the new training and the records board by real input; `forest-retry.py` checks the pipe board by touch.

### A.10 Session log 2026-12-08 (Claude Code, Arunika dialogue batch)
The user's batch, sent with `arunika_2.zip`: a new Arunika Entrance painting; the merchant adds that he didn't expect monsters in the morning; the irrigation clue no longer says "find the diagram"; Abiyan asks for help with the empty jars before the diagram objective, with no optional chat afterwards, and after the jars are filled he thanks them and Daffa asks about a blacksmith, which leads to Bayu; Bayu asks their purpose and warns about the gate nobody came back from, asks Najwa to swing her sword (played automatically), teaches the new move while Daffa's sword is made, and calls her a genius before Daffa's "real knight" line; a new old man replaces Nada in the Abandoned District; the Teluknaga reading sits on a real object; the workshop stays shut until the buckets are filled; a review of the text from the start of Chapter II to the Abandoned District (suggestions only, not applied); new music for every Chapter II scene.
- [x] `arunika.webp` (640×360) is the user's new Entrance painting (`integrate_art.py`). The map is one screen wide, and Fatih stands at x 212.
- [x] Merchant line added to `trader`. The diagram note now describes the rule instead of telling Najwa to find it.
- [x] Abiyan: `abiyanAsk` (a new group after Nada) asks for help with the jars. `abiyan` (after the jars) thanks them, gives the bracelet, then Daffa asks about a blacksmith and Abiyan names Pak Bayu. His ambient idle line is removed.
- [x] Bayu: the new opening (purpose, the seal behind the Heartwood gate, nobody came back alive, the district abandoned). `swingAsk`, then `forest.js` `startSwing`/`swing` (a `swing` ride: Najwa steps clear of Bayu and makes three light swings), then `lesson`, which now introduces Crescent Break and the dummies. `repaired` opens with Bayu's "You learned that fast. You're a genius."
- [x] Abandoned District: Old Harun (`harun`, new atlas and portrait column from `paint_chapter2_npcs.py`) replaces Nada. He remembers his friend Darma, who went in forty years ago, and keeps the gate key. `legend` and `returnNada` are spoken by him. The Teluknaga reading is the "royal register on the lectern" object (`classification`), and the binding device note refers back to it.
- [x] The `arunikaForge` link from the waterworks needs `ii_buckets` (`link.needs` in `forest.js` `eligible`).
- [x] Score: nine new cues in `score.py` (`hillside`, `everwold`, `caves`, `supplies`, `forge`, `heartwood`, `rootbound`, `first-seal`, `overlook`). `audio.js` maps every Chapter II scene to a Chapter II cue. After the King the chamber plays `first-seal` (scene key `sealed`) instead of Chapter I's `passage`.
- [ ] Lore review: suggestions went to the user for a decision. Nothing applied.
- Tests (scratch copy): every suite PASS, including the offline display test.
- [x] Lore review (2026-12-08): the user approved suggestions 1, 2, 3, 5, 6 and 7, all applied. (1) Daffa's "lucky day" line now has its Indonesian. (2) Najwa's "Are you sure you were just guessing?" becomes "Next time, you go first from the start." (3) Daffa's exit line now mentions a lamp, not a carving. (5) The river bank says there is no bridge, only an old raft. (6) The shipment document ends with the suspension and road closure notice. (7) The campfire farewell opens with the three seals and the map. Suggestions 4 (why Fatih sends them to Nada) and 8 (a reaction after the Missing Records) were explained again and are waiting for the user. `tests/caves.py` checks the new lines.
- [x] 2026-12-08: the user pointed out the caves have lamps. Daffa's exit line is now "Next time, we ask someone from Arunika for directions first." (it echoes the merchant).
- [x] 2026-12-08, user-approved dialogue: (4) Fatih sends them to Nek Nada because of the Ashening; (8) `recordsDone` plays after the Missing Records board (medicine sent two months before the first case); Bayu does not know about seals and only guesses the one locked place, the Heartwood gate, and no longer mentions Abiyan; after `repaired`, Bayu points them to the old district, where the royal workers kept an office.
- [x] 2026-12-08, cave lore at the user's request: the Everwold merchant was born in Arunika and knows the way, but the elders' oath forbids telling outsiders. The cave does not stop those who refuse to give up: "show your resolve in there". Fatih, the merchant's idle line and Daffa's cave exit line follow this lore. forest.py and caves.py PASS.
- [x] 2026-12-08: every Arunika NPC (Fatih, Nada, Abiyan, Bayu, Old Harun) now asks how they got through the cave, each answered in character. The gate stays "Heartwood" (user decision). forest.py PASS.

### A.11 Session log 2026-12-08 (Claude Code, Heartwood dungeon batch)
- [~] Heartwood halls (pixelcore) and chamber: realism pass, no painted gates, banyan trunk as one mass, animated golden core with running veins.
- [x] A gate per trial: `hall-gate.js` keeps each hall shut until its trial flags are set, then raises a portcullis with the camera on it. Verified in the browser in all four halls.
- [~] Rootbound King: the user's design rigged in parts (body and two limbs), with a black outer glow, a lit seam and eye, eased poses, Stone Grasp (the hand can be struck while stuck), and a sweep that returns overhead. The canon phases are kept: the Bark Shield breaks only to Crescent Break, two regrowing roots in phase 2, three bindings in phase 3 that break only to Crescent Break during recovery. forest.py and forest-retry.py PASS.

### A.12 Session log 2026-12-08 (Claude Code, boss hands, chest seal, portal arrival)
- [~] Five hand poses per arm, chosen per move in `Rootbound.aim()`. Seen in boss.py captures (no JS errors).
- [~] Chest seal: drawn on the body and wrapped by the phase-3 bindings. After the last binding it cracks, flies and lands at x 800 as the Royal Binding Device (the pickup's own prop is removed). The `peace` dialogue waits until it lands. Seen in boss.py captures. forest.py and forest-retry.py: see PROGRESS.
- [~] Portal: three new sounds and a longer, eerier arrival dialogue in both languages. A listener check is still needed.
- [~] New `underroot` cue for the four Heartwood halls (the path keeps `heartwood`). Measured: loudness matches, no clipping, seamless loop; the browser loads it in the halls with no decode warning. A listener review is still needed.
- [x] Banner canon (user, 2026-12-08): Arunika = sun on cream cloth; kingdom = gold lily on maroon (aqueduct, Supplies wagon and pole); Bayu's workshop = gold gear on brick red, a smith's sign. The boss seal shows the gold lily. Abiyan tells that the waterworks was built by the kingdom and abandoned (`abiyanAsk`). forest.py PASS.
