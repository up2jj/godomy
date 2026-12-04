# Godomy! — statyczna wersja na GitHub Pages

Gotowa strona HTML/CSS/JavaScript. Nie wymaga instalacji zależności, kompilacji, Node.js, bazy danych, kluczy API ani funkcji serwerowych. Plik startowy to `index.html` w głównym katalogu paczki.

## Co działa

- 2011 haseł i wariantów gwary wielkopolskiej.
- Quiz, fiszki (również odwracanie spacją) i wpisywanie odpowiedzi.
- Gwara → polski ogólny, polski ogólny → gwara i kierunek losowy.
- Pełny zestaw słów domyślnie, dobór nowych i najrzadziej ćwiczonych haseł.
- Słownik, wyszukiwanie, ulubione, powtórki, historia i statystyki.
- Lokalny zapis postępu oraz czyszczenie wyników z potwierdzeniem (ulubione zostają).
- Jasny/ciemny wygląd, zapamiętywanie motywu oraz regionalne ilustracje.
- Czcionki i grafiki dołączone do paczki; aplikacja nie pobiera ich z usług zewnętrznych.

## Publikacja — najprostszy sposób

1. Rozpakuj ZIP.
2. Utwórz repozytorium na GitHub, np. `godomy`.
3. Wgraj **zawartość** rozpakowanej paczki do głównego katalogu repozytorium. `index.html` ma być bezpośrednio w katalogu głównym, bez dodatkowego folderu nad nim. Wgraj również katalog `assets` i pliki zaczynające się kropką, jeśli są widoczne w Twoim narzędziu.
4. Wejdź w **Settings → Pages**.
5. W sekcji **Build and deployment** ustaw **Source: Deploy from a branch**, następnie **Branch: main** i folder **/(root)**. Zapisz.
6. Po zakończeniu publikacji adres znajdziesz w tej samej sekcji. Dla repozytorium `godomy` będzie miał postać `https://NAZWA-UZYTKOWNIKA.github.io/godomy/`.

Plik `.nojekyll` wyłącza przetwarzanie przez Jekyll. Ścieżki zasobów są względne, więc strona działa również pod nazwą repozytorium, a nie tylko w głównym adresie domeny.

## Publikacja przez GitHub Actions — alternatywa

Paczka zawiera `.github/workflows/pages.yml`. Jeśli wgrasz także ten ukryty katalog, możesz w **Settings → Pages → Source** wybrać **GitHub Actions**. Każdy zapis na gałęzi `main` opublikuje pliki bez etapu budowania. Pierwszą publikację można uruchomić w **Actions → Publish Godomy to GitHub Pages → Run workflow**.

Wybierz jeden z powyższych sposobów. Jeśli używasz publikowania z gałęzi i nie potrzebujesz automatyzacji, możesz pominąć katalog `.github`.

Dokumentacja GitHub:
- https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages

## Gdzie jest zapisany postęp

W `localStorage` przeglądarki na urządzeniu osoby odwiedzającej stronę. Strona nie ma kont, rejestracji, haseł, sesji ani synchronizacji z serwerem. Wyczyszczenie danych przeglądarki, zmiana przeglądarki lub adresu strony powoduje utratę dostępu do dotychczasowego zapisu pod nowym adresem.

Postęp z kont w poprzedniej wersji Sites nie przenosi się automatycznie do tej paczki. Paczka nie zawiera danych użytkowników, haseł ani zawartości bazy serwerowej.

Zapisy są rozdzielone według ścieżki strony, więc inne repozytorium GitHub Pages w tej samej domenie nie miesza postępu z tą aplikacją.

## Podgląd na swoim komputerze

Po rozpakowaniu można otworzyć `index.html` w przeglądarce. Dla pewnego działania lokalnego zapisu i testu zbliżonego do GitHub Pages zalecany jest prosty podgląd HTTP, np. z rozszerzenia Live Server w edytorze albo polecenia:

```sh
python3 -m http.server 8080
```

Uruchomione w katalogu zawierającym `index.html`. Następnie otwórz `http://localhost:8080/`.

To wyłącznie pomocniczy podgląd plików na komputerze — po publikacji aplikacja nie potrzebuje Pythona ani własnego serwera. Bez lokalnego podglądu niektóre przeglądarki mogą ograniczać zapis dla adresów `file://`.

## Pliki i edycja

- `index.html` — główna strona.
- `app.js` — quiz, fiszki, wpisywanie słów, słownik i statystyki.
- `words.js` — baza 2011 haseł; stabilne identyfikatory `id` łączą słowa z postępem.
- `progress.js` — wyłącznie lokalny zapis w przeglądarce.
- `theme.js` — motyw jasny i ciemny.
- `style.css` — wygląd i lokalne deklaracje czcionek.
- `assets/fonts/` — dołączone pliki fontów.
- `braki.html` — podsumowanie uzupełnienia słownika.
- `wielkopolska-outline.svg`, `koziolki.svg`, `favicon.svg` — grafiki.
- `.nojekyll` — gotowość do publikacji statycznej.
- `.github/workflows/pages.yml` — opcjonalna automatyczna publikacja.
- `licenses/` i `regional-art-credits.txt` — informacje o licencjach zewnętrznych grafik i czcionek.

Nie zmieniaj identyfikatorów istniejących słów, jeśli chcesz zachować zgodność dotychczasowego lokalnego postępu. Po zmianie plików wystarczy ponownie zapisać je w repozytorium.

## Autorstwo grafik i czcionek

Kontur województwa: TUBS / Wikimedia Commons, na podstawie mapy NordNordWest, CC BY-SA 3.0. Wyodrębniono kontur, zmieniono kadrowanie i kolorystykę. Pełne źródło i warunki znajdują się w `regional-art-credits.txt` i `licenses/`.

DM Sans i Manrope są dystrybuowane na licencji SIL Open Font License 1.1. Kopie licencji i informacje o autorach znajdują się w `licenses/DM-Sans-OFL.txt` i `licenses/Manrope-OFL.txt`.
