# PRD: Scoutmemo

## Cel

Darmowa gra Memory o tematyce harcerskiej, uruchamiana w przeglądarce bez logowania. Ma służyć do rozrywki na zbiórce i w domu. Aplikacja jest ulotna: bez backendu, kont i wyników po stronie serwera.

## Odbiorcy

Wszyscy: dzieci i zuchy, harcerze, instruktorzy i rodzice. Wymaga to prostych zasad, czytelnych dużych kart i kilku poziomów trudności.

## Decyzje z sesji analitycznej

| Obszar          | Decyzja                                                                            |
| --------------- | ---------------------------------------------------------------------------------- |
| Rodzaj gry      | Memory: odkrywanie par kart                                                        |
| Cel             | Rozrywka na zbiórce i w domu (nie nauka, nie promocja)                             |
| Pary            | Dwie identyczne karty                                                              |
| Grafiki         | Własne proste ikony SVG, bez znaków ZHP wymagających zgody                         |
| Gracze          | 1 do 4 na jednym urządzeniu                                                        |
| Poziomy         | Wybór poziomu trudności (liczba kart)                                              |
| Talie           | Kilka talii do wyboru; tematy i ikony ustalamy później, na start karty z numerkami |
| Animacja        | Odwracanie kart (CSS)                                                              |
| Urządzenia      | Telefon i desktop równorzędnie, responsywnie                                       |
| Sterowanie      | Tylko mysz lub dotyk, bez obsługi klawiatury                                       |
| Rozmiar planszy | Maksymalnie 48 kart (24 pary)                                                      |
| Pamięć lokalna  | Tylko ustawienia w `localStorage` (poziom, liczba graczy, talia); bez wyników      |

## Zakres MVP

1. **Ekran startowy:** wybór talii, poziomu trudności i liczby graczy (1 do 4), przycisk Start. Ostatnie ustawienia są zapamiętane w przeglądarce.
2. **Plansza:** siatka kart dopasowana do ekranu. Odkrycie dwóch kart: jeśli są identyczne, zostają odkryte, w przeciwnym razie odwracają się po krótkiej chwili.
3. **Poziomy:** łatwy 6 par (12 kart), średni 12 par (24 karty), trudny 24 pary (48 kart, maksimum). Siatka: 4×3, 6×4, 8×6 (na telefonie w pionie obrócona).
4. **Tryb solo:** licznik ruchów.
5. **Tryb 2 do 4 graczy:** gracze na zmianę. Trafienie pary daje punkt i kolejny ruch, pudło oddaje turę. Widoczny aktywny gracz i punkty każdego.
6. **Koniec gry:** ekran podsumowania (ruchy w solo, ranking punktów w grze wieloosobowej), przyciski "Zagraj ponownie" i "Zmień ustawienia".
7. **Talie:** co najmniej 2 w MVP, każda z co najmniej 24 różnymi ikonami (poziom trudny). Tematy i ikony wymyślimy po potwierdzeniu mechaniki; do tego czasu karty pokazują numerki.
8. **Animacja:** płynne odwracanie karty.

## Poza zakresem MVP

Dźwięki, wyniki i rekordy zapisywane lokalnie, ranking online, konta, backend, gra przez sieć, analityka, tryb na czas, pary typu obraz–podpis lub pytanie–odpowiedź, tryb offline (PWA).

## Wymagania niefunkcjonalne

- **Bez serwera:** statyczna strona (Astro), cały stan gry w pamięci przeglądarki.
- **Wydajność:** pierwszy ekran ładuje się szybko na telefonie; ikony jako SVG, bez ciężkich grafik.
- **Język:** interfejs po polsku.
- **Prywatność:** brak ciasteczek i śledzenia; `localStorage` tylko na ustawienia.
- **Dostępność:** obsługa myszą i dotykiem, bez klawiatury i czytników ekranu. Czytelny kontrast i duże elementy dotykowe stosujemy z zasady.

## Kryteria ukończenia MVP

- Cała gra (start, rozgrywka, koniec, ponowna gra) działa na telefonie i desktopie.
- Solo i 2 do 4 graczy według zasad powyżej.
- Co najmniej 2 talie po 24 ikony, 3 poziomy trudności.
- `pnpm validate` przechodzi, a wersja po deployu działa pod domeną.

## Otwarte kwestie

- Domena lub subdomena i nazwa wyświetlana (na razie "Scoutmemo").
- Tematy talii i lista ikon (kto je rysuje lub generuje).
- Wygląd: paleta, ton (zabawny czy klimat harcerski).
