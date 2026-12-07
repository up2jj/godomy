# Godomy! — gwara wielkopolska dla całej wiary

**Tej, wiara! Najrzyjcie sa: [up2jj.github.io/godomy](https://up2jj.github.io/godomy/)**

Wuchta słów do nauki, a wszystko w zwykłym HTML, CSS i JavaScripcie. Nie trza ani dudu instalować: żadnych zależności, kompilacji, Node.js, bazy danych, kluczy API ani funkcji serwerowych. Wszystko zaczyna się od `index.html` w głównym katalogu.

## Co tu momy

- 2011 haseł i wariantów gwary wielkopolskiej. Dyć to wuchta!
- Quiz i fiszki (idzie je też odwracać spacją).
- Z gwary na polski, z polskiego na gwarę abo na chybił trafił.
- Na początek całki zestaw słów, a zaś dobór nowych i tych, co je ćwiczysz najrzadziej.
- Pomyłki wracają do powtórki od razu, a zaś po 1, 3, 7 i 21 dniach, aż słowo siedzi w głowie na dobre.
- Każde słowo idzie udostępnić: link pokazuje w komunikatorach podgląd z hasłem i otwiera je w słowniku.
- Słownik, szukanie, ulubione, powtórki, historia i statystyki.
- Postęp zapisany ino u ciebie. Wyniki idzie wyćpić, ale apka wpierw zapyta, a ulubione zostaną.
- Jasny abo ciemny wygląd, zapamiętany na zaś, i regionalne obraziki.
- Idzie ją zainstalować na telefonie i ćwiczyć bez internetu. Android: menu przeglądarki → „Zainstaluj” abo „Dodaj do ekranu głównego”. iPhone: Safari → Udostępnij → „Do ekranu początkowego”.
- Czcionki i grafiki są na miejscu, apka nie ciągnie ich z obcych serwerów.

## Jak to wyrychtować u siebie — najprościej

1. Rozpakuj ZIP.
2. Załóż repozytorium na GitHubie, np. `godomy`.
3. Wgraj **zawartość** paczki do głównego katalogu repozytorium. `index.html` ma leżeć akuratnie w głównym katalogu, nie w żadnym dodatkowym folderze. Weź też katalog `assets` i pliki z kropką na początku, jeśli je widzisz.
4. Wejdź w **Settings → Pages**.
5. W sekcji **Build and deployment** ustaw **Source: Deploy from a branch**, zaś **Branch: main** i folder **/(root)**. Zapisz.
6. Jak się opublikuje, adres najdziesz w tej samej sekcji. Dla repozytorium `godomy` będzie to `https://NAZWA-UZYTKOWNIKA.github.io/godomy/`.

Plik `.nojekyll` wyłącza przetwarzanie przez Jekyll. Ścieżki są względne, więc strona działa też pod nazwą repozytorium, a nie ino w głównym adresie domeny.

## Abo przez GitHub Actions

W paczce jest `.github/workflows/pages.yml`. Jak wgrasz i ten ukryty katalog, to w **Settings → Pages → Source** możesz wybrać **GitHub Actions**. Zaś każdy zapis na gałęzi `main` ruck-zuck opublikuje pliki, bez budowania. Pierwszy raz idzie to puścić ręcznie: **Actions → Publish Godomy to GitHub Pages → Run workflow**.

Wybierz ino jeden sposób. Jak publikujesz z gałęzi i automat ci niepotrzebny, katalog `.github` możesz pominąć.

Dokumentacja GitHub:
- https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages

## Dzie siedzi postęp

W `localStorage` przeglądarki, na urządzeniu tego, kto stronę obgląda. Nie ma kont, rejestracji, haseł, sesji ani synchronizacji z serwerem. Uważaj, tej: jak wyćpisz dane przeglądarki, zmienisz przeglądarkę abo adres strony, to do starego zapisu już się nie dostaniesz.

Postęp z kont w poprzedniej wersji Sites sam się tu nie przeniesie. W paczce nie ma danych użytkowników, haseł ani zawartości bazy serwerowej.

Zapisy są rozdzielone według ścieżki strony, więc inne repozytorium GitHub Pages w tej samej domenie nic tu nie namiesza.

## Podgląd na swoim komputerze

Po rozpakowaniu możesz po prostu roztworzyć `index.html` w przeglądarce. Niektóre przeglądarki ograniczają jednak zapis dla adresów `file://`, więc pewniejszy jest prosty podgląd HTTP, np. Live Server w edytorze abo takie polecenie:

```sh
python3 -m http.server 8080
```

Puść je w katalogu z `index.html`, a zaś wejdź na `http://localhost:8080/`.

To ino podgląd u ciebie. Po publikacji apka nie potrzebuje Pythona ani własnego serwera.

## Co w którym pliku

- `index.html` — główna strona.
- `app.js` — quiz, fiszki, słownik i statystyki.
- `words.js` — baza 2011 haseł; stałe identyfikatory `id` łączą słowa z postępem.
- `progress.js` — zapis ino w przeglądarce.
- `theme.js` — motyw jasny i ciemny.
- `style.css` — wygląd i lokalne deklaracje czcionek.
- `manifest.webmanifest`, `assets/icons/` — nazwa i ikony apki na telefonie.
- `sw.js` — działanie bez internetu. Jak dodasz abo usuniesz plik strony, popraw też listę `FILES` w tym pliku.
- `assets/fonts/` — pliki fontów.
- `braki.html` — podsumowanie uzupełnienia słownika.
- `wielkopolska-outline.svg`, `koziolki.svg`, `favicon.svg` — obraziki.
- `.nojekyll` — żeby strona była wyrychtowana do publikacji statycznej.
- `.github/workflows/pages.yml` — automatyczna publikacja, jak kto chce.
- `slug.js`, `scripts/build-share-pages.js` — adresy słów do udostępniania. Strony `s/<słowo>/` z hasłem, znaczeniem i podglądem linku, spis `s/` i `sitemap.xml` robi GitHub przy publikacji, więc nie ma ich w repozytorium. Żeby Google szybciej je znalazł, dodaj stronę w [Google Search Console](https://search.google.com/search-console) i zgłoś tam `sitemap.xml`. Nie zmieniaj `slug.js`, bo udostępnione linki przestaną działać.
- `scripts/build-site.js` — przy publikacji przez GitHub Actions składa do `_site/` ino pliki strony, bez testów i skryptów. Nowy plik strony dopisz tam do `FILES`, inaczej testy nie przejdą.
- `assets/og-image.png` — obrazek do podglądu linku.
- `tests/` — testy, co je GitHub puszcza przed każdą publikacją; jak nie przejdą, strona się nie zmieni. U siebie: `node --test 'tests/*.test.js'` (trza mieć Node.js, ino do testów).
- `licenses/` i `regional-art-credits.txt` — licencje zewnętrznych grafik i czcionek.

Nie ruszaj identyfikatorów słów, co już są, bo dotychczasowy postęp pójdzie w pyry. Jak zmienisz pliki, wystarczy zapisać je w repozytorium jeszczek raz.

## Autorstwo grafik i czcionek

Kontur województwa: TUBS / Wikimedia Commons, na podstawie mapy NordNordWest, CC BY-SA 3.0. Wyodrębniono kontur, zmieniono kadrowanie i kolorystykę. Pełne źródło i warunki znajdują się w `regional-art-credits.txt` i `licenses/`.

DM Sans i Manrope są dystrybuowane na licencji SIL Open Font License 1.1. Kopie licencji i informacje o autorach znajdują się w `licenses/DM-Sans-OFL.txt` i `licenses/Manrope-OFL.txt`.
