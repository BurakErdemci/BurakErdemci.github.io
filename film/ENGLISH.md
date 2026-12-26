# Round 19 · English

Both films come from `tools/film.html`. The quick views share `tools/sade/page.mjs`. Edit the Turkish and English pairs in `tools/words.ts` and run `npm run build`. A blank translation stops generation. Each film carries its own runtime labels inline. The plain view reads the same text and links at build time. It fetches just its own horse and window plate.

The O holds a single eye made from both portraits. The hare runs at the foot of the W. Vorathul’s gold floor forms the foot of the L. On phones the drawing starts below the last line. The label under HER SABAH BAŞTAN travels with its title in the scene. The language key transfers the current frame or position within the section. Sound uses the existing saved choice.

Run `node tools/sade/horse.mjs` to print the horse from the film. Run `node tools/english-art.mjs` after building to capture the windows and share card from the English film. The latter uses the project's Chromium and the local cwebp encoder.

## Opening and captions

WORLD and DÜNYA have the same cap height to the nearest pixel, 213 px at 1288×760 and 97 px at 390×664. I blurred each complete capture with a Gaussian radius of one half pixel at output scale, then reduced it to 160 px wide. I read WORLD in both. Readability here is my visual judgment. I did not time an independent reader. The saved stills and the 1200×630 share card are from the revised opening. The live top row reads PLAY, SOUND ON, QUICK VIEW, CV, TR / EN and MENU, with icons and shortcuts according to width.

At 1.575 the previous paragraph and button overran the local 126 px text area by 13 px at each edge. The revised sentence takes two lines. The panel has 3 px clear above and below the content, inside the bubble’s existing inset. On the phone the clearances are 20 and 22 px. I checked the other clip panels, all six contributions and three tools, the project pages, windows, desk and quick view at both sizes.

## Key bar, Merge Conflict and Harness

Only the two quick view keys say VIDEOS and WINDOWS. BURAK is also available on the English phone keyboard. The outer keys had at least 60.9, 47.4, 8.8, 7.9, 7.3 and 6.5 px of space at each edge at 1288, 1000, 430, 390, 360 and 320 px respectively. All checks included TR / EN. The type size is unchanged.

At 1.685 on the desktop, the caption runs from x=544 to 744 and CODE from x=653 to 724 on the black plate at 1288×760. The longer labels return when the code leaves. They remain on phones and in the quick view. Both views use the revised Harness text.

## Checks

- Latest revision passed `npx tsc --noEmit`, `npm run build`, both HTML generator checks, `node tools/reel.mjs` and `node tools/english.mjs`.
- Earlier in this round, `node tools/sade.mjs` (79/79), `node tools/mute.mjs --built`, `node tools/warning.mjs --built` and `node tools/flow.mjs --built` passed.
- Both views fit at 1288, 1000, 430, 390, 360 and 320 px in Chrome. Phone captures use emulation. No physical iPhone test. Original project footage, including text in the recorded Unity project, stays as supplied.
- Before the final English copy edits, against `b1e0467`, 14/14 Turkish PNGs matched byte for byte with only the top row hidden. Chrome at 1288×760, reduced motion, `?t=2`, frames 0, 0.08, 0.456, 0.54, 0.602, 0.98, 1.05, 1.45, 1.575, 1.817, 1.94, 2.08, 2.185 and 2.436.
- `node tools/accept.mjs --built` passed 49/49 in the final run. The normal trackpad swipe went from press to burst in 3.83 s and landed at 1.714. An earlier run measured 2.99 s, below the 3.2 s lower bound. The same case varied on the unmodified build (3.84, 2.99, 3.00 s). The timing and scroll constants are unchanged.

## Frames

The 102 local PNGs are ignored by Git. The 96 full frames and previews in `shots/en/` start with `1288x760-` or `390x664-` (DPR 3 on the phone) and end in `.png`.

- Key bars · `1288-keys.png`, `1000-keys.png`, `430-keys.png`, `390-keys.png`, `360-keys.png`, `320-keys.png`
- Film · 0, 0-blur-160, 0.456, 0.54, 0.582, 0.586, 0.598, 0.602, 0.615, 0.78, 0.789, 0.997, 1.05, 1.3, 1.45, 1.5215, 1.575, 1.685, 1.6995, 1.7115, 1.8165, 1.94, 2.114, 2.114-1 through 2.114-5, 2.183, 2.183-1, 2.183-2, 2.333, 2.58, warning, menu, undo
- Quick view · ben, harness, gamachine, vesper, pop-up-racers, acik-kaynak, yaw, merge, sabah, vorathul, pencereler, iletisim

## Additional copy

The brief supplies the other lines. An ellipsis in a template stands for the title or opening sentence.

| Turkish | English |
|---|---|
| KLİPLER (key) | VIDEOS |
| PENCERELER (key) | WINDOWS |
| Bir kod satırı için kapışan iki kız. (wall) | Two girls, one line of code. |
| KODU GÖR (wall) | CODE |
| Her şeye hak veren asistanın sabrı taşıyor. | The assistant that always agrees has had enough. |
| Film yükleniyor… | Loading the film… |
| OYNAT: film kendi aksın | PLAY: let the film run |
| OYNAT: film buradan kendi aksın | PLAY: continue from here |
| BAŞTAN: filmi yeniden oynat | REPLAY: start over |
| Filmi durdur | Pause the film |
| Film kendi akıyor. Durdurmak için O tuşu. | The film is playing. Press O to pause. |
| SES: DOKUN | TAP FOR SOUND |
| SES İÇİN TIKLA | CLICK FOR SOUND |
| Ses kapalı | Sound off |
| Ses açık | Sound on |
| Tarayıcı bekliyor | Browser waiting |
| İlk sahneye dön | Back to the first scene |
| Unity için yapay zekâ ajanları | AI agents for Unity |
| Açılır kitapta kart yarışı | Kart racing in a pop-up book |
| Kodla yapılmış dört müzik klibi | Four music videos made with code |
| Kabul edilen altı katkı | Six contributions accepted |
| Ajanların çalışma düzeni | How the agents work |
| Kodla yapılmış dört film | Four films made with code |
| Filmdeki bölüme git | Go to this part of the film |
| Durak | Stop |
| Git | Go |
| Kapat | Close |
| Bana Unity’de bir platform oyunu yap. | Make me a platform game in Unity. |
| YAPAY ZEKÂ AJANLARI | AI AGENTS |
| Susturmak için M tuşuna ya da Sustur düğmesine bas. | Press M or choose Mute. |
| Ses patlayacak. Üç saniye sonra hazır; kendiliğinden başlamaz, ilerleyince başlar. | This gets loud. In three seconds it’ll be ready. Scroll to set it off. |
| Ses patlayacak. Üç saniye sonra başlıyor. | This gets loud. It starts in three seconds. |
| TAMAM, GELİYOR | HERE IT COMES |
| Accept both changes: ikisini de kabul et, barışsınlar | Accept both changes and let them make up |
| GitHub’da aç | Open on GitHub |
| Bu dört filmi de kodla yaptım. | I coded these four films too. |
| … filmini izle | Watch … |
| Uykusuz, karlı İstanbul’da bir pencere | A window in snowy, sleepless Istanbul |
| Burak Erdemci ile iletişim | Contact Burak Erdemci |
| E-posta yaz | Email me |
| Yazdığın satır e-posta uygulamanda taslak olarak açılır. | Your line opens as a draft in your email app. |
| Uzaktan çalışmaya ve taşınmaya açık. | Open to remote work and relocation. |
| Geri al, filmi başa sar | Undo and rewind the film |
| Sıradaki proje | Next project |
| Cümleyi gönder, filmi başlat | Send the sentence and start the film |
| SESLİ: filmi sesle başlat | SOUND: start the film with sound |
| SESSİZ: filmi sessiz başlat | SILENT: start the film without sound |
| Film kendi aksın | Play the film |
| CV: dil seç | CV: choose a language |
| Kullandığın yapay zekâ ajanları Unity editöründe birlikte oyun kuruyor. | Your AI agents build a game together in the Unity editor. |
| Sonra oyunu oynayıp hataları buluyor ve düzeltiyorlar. | Then they play it, find the bugs and fix them. |
| Good Morning, Vesper fragmanını izle (YouTube) | Watch the Good Morning, Vesper trailer on YouTube |
| Açılır bir kitabın içinde kart yarışı. Yol, sen sürdükçe sayfadan doğruluyor. | Kart racing in a pop-up book. The road rises off the page as you drive. |
| Tarayıcıda Kâğıt Kart adıyla başladı, şimdi App Store'da. | It started in the browser as Kâğıt Kart. Now it’s on the App Store. |
| APP STORE'DAN İNDİR | GET IT ON THE APP STORE |
| TARAYICIDA OYNA (İLK SÜRÜM) | PLAY ONLINE (FIRST VERSION) |
| İLK SÜRÜMÜN KODU | FIRST VERSION CODE |
| App Store QR kodu | App Store QR code |
| Kod ve yapay zekâ ajanlarıyla yaptığım dört müzik klibi. Şarkılar Suno'dan, görüntü vuruşlara kilitli. | I made four music videos with code and AI agents. Songs by Suno, pictures timed to the beat. |
| izle | watch |
| kodu gör | see the code |
| Beş projeye gönderdiğim altı katkı da kabul edildi. | Five projects accepted all six of my contributions. |
| Unity için ajanların çizimleri karelere ayırıp canlandırabildiği bir araç yazdım. | I wrote a Unity tool that lets agents split drawings into frames and animate them. |
| Ajan, animasyonu modelin alt parçalarında da bulabiliyor. | The agent can find animations on a model’s child objects too. |
| Sabit rozetler de yalnızca izin verilen ayarları kabul ediyor. | Static badges now reject unsupported settings too. |
| Nx artık Windows’ta test raporunu doğru klasörde arıyor. | Nx now looks in the right folder for test reports on Windows. |
| Metin kutusunda Enter’a bastığında forma son yazdığın değer gidiyor. | Press Enter in a text box and the form gets the last value you typed. |
| Mac’in kapağını kapattığında ekranı kilitleyen bir seçenek ekledim. | I added an option to lock the screen when you close your Mac. |
| Asıl işim, kod yazan yapay zekâ ajanlarının çalışma düzenini kurmak. | What I really do is build the system AI coding agents work in. |
| Bu filmi de o sistemle yaptım. | I made this film with it too. |
| MIT lisansıyla yayımladığım araçlar | Tools I released under the MIT license |
| Bir ajan işi planlayıp kodu gözden geçiriyor, diğeri kodu yazıyor. | One agent plans the work and reviews the code. Another writes it. |
| Kod yazan ajan, yeni bir oturumda önceki kararları hatırlıyor. | The coding agent remembers past decisions in a new session. |
| Ajan Windows uygulamalarını kullanıyor, kritik adımlarda senden onay istiyor. | The agent uses Windows apps and asks you before critical steps. |
| Burak Erdemci. Oyunlar ve yapay zekâ ajanları için araçlar. | Burak Erdemci. Games and tools for AI agents. |
| Burak Erdemci bir klavyeye basıyor; yanında "…" yazıyor | Burak Erdemci presses a key beside the words "…" |
| İngilizceye geç | Switch to Turkish |
| TÜRKÇE | TURKISH |
| PDF, 1 sayfa | PDF, 1 page |
| Kısayol tuşları | Shortcuts |
| filmdeki yerine git | go to this scene in the film |
| E-POSTA | EMAIL |
| Film: başından | Film: from the beginning |
| Yapay zekâ ajanları için sistem kurarım. | I build systems for AI agents. |
| Oyun da yaparım. | I make games too. |
| Bu sitenin filmi de var, burası kısayolu. | There’s a film of this site. This is the shortcut. |
| Aşağıdan bir tuşa bas. | Press a key below. |
| Hafıza sökük: iki kafa, iki ayrı karar. | No memory. Two heads, two decisions. |
| Araçlar sökük: koşuyor ama yol almıyor. | No tools. Running on the spot. |
| Kurallar sökük: dizgin boşta, kafasına göre. | No rules. Loose reins. He goes where he likes. |
| Denetim sökük: beşinci bacağı kimse fark etmedi. | No review. Nobody noticed the fifth leg. |
| Film şeridini çeken atın dizginleri elimde. Koşumun dört parçası: hafıza, araçlar, kurallar, denetim. | I hold the reins of the horse pulling the filmstrip. The harness has four parts. Memory, tools, rules and review. |
| Koşumun parçaları | Parts of the harness |
| Harness, koşum demek. At, yapay zekâ ajanı. | The horse is the AI agent. |
| Bir parçasını sök, neye benzediğini gör. | Take a piece off the harness and see what happens. |
| Sonra oyunu oynayıp | Then they play it, |
| hataları buluyor | find the bugs |
| ve düzeltiyorlar. | and fix them. |
| Good Morning, Vesper: fragmanı YouTube’da izle | Good Morning, Vesper: watch the trailer on YouTube |
| Unity'de, siber gelecek temalı, birinci şahıs bir oyun. | A first-person game set in a cyberpunk future, built in Unity. |
| FRAGMANI İZLE | WATCH THE TRAILER |
| SAAT | HOURS |
| AJAN | AGENTS |
| Seksen robot, birlikte yaptıkları oyunu perdede izliyor. | Eighty robots watch the game they made together on the big screen. |
| Açık bir kitabın sayfalarından yükselen kart pisti, kırmızı köprü, güneş ve oyunun telefondaki görüntüsü | A kart track rising from an open book, a red bridge, the sun and the game on a phone |
| KİTABI KAPAT | CLOSE THE BOOK |
| KİTABI AÇ | OPEN THE BOOK |
| KABUL | ACCEPTED |
| SON BOSS’UN CANI | FINAL BOSS HP |
| BİR YAMA DAHA | ONE MORE PATCH |
| YAMAYI GERİ AL | UNDO THE PATCH |
| YouTube’da izle | watch on YouTube |
| filmi izle | watch the film |
| Masama geç: iletişim | Go to my desk: contact |
| MASAMA GEÇ | TO MY DESK |
| YAKAMOZ’U X’TE GÖR | SEE YAKAMOZ ON X |
| Tek cümleyle yaz | Write one sentence |
| Tek cümleyle yaz, gerisini konuşuruz. | One sentence. We’ll talk about the rest. |
| Bu cümleyle e-posta aç | Open an email with this sentence |
