# Brawl Stars Tracker

## ▶ Открыть и установить (телефон, iPad, ПК)

**https://erni2008.github.io/BrawlStarsTracker/**

- **iPhone / iPad:** откройте ссылку в **Safari** → «Поделиться» → «На экран „Домой“» → «Добавить».
- **Android:** откройте в Chrome → меню ⋮ → «Установить приложение».
- **Windows / Mac:** откройте в Chrome или Edge → значок установки в адресной строке.

Приложение само обновляется: при каждом обновлении репозитория установленная копия подтянет новую версию.

## 🗺 Карты (ротация)

Карты берутся из **официального API Supercell** через GitHub Actions каждые 30 минут
и публикуются вместе с сайтом (`data/rotation.json`). Приложение само убирает закончившиеся
карты и показывает таймеры «закончится через / начнётся через».

Один раз нужно добавить ключ:

1. Зайдите на https://developer.brawlstars.com → **My Account** → **Create New Key**.
2. В поле **Allowed IP addresses** укажите `45.79.218.79` (это прокси RoyaleAPI, через который ходит GitHub).
3. Скопируйте токен → в репозитории **Settings → Secrets and variables → Actions → New repository secret**,
   имя `BRAWL_API_TOKEN`.
4. **Actions → Deploy to GitHub Pages → Run workflow.**

Без ключа приложение работает, но вместо карт честно пишет, что ротация недоступна.

---

Unofficial Brawl Stars tracker for personal profile stats, trophy progress,
brawler details, maps, and account switching.

## PWA

The repository root contains the web/PWA version:

- `index.html`
- `app.js`
- `styles.css`
- `manifest.webmanifest`
- `sw.js`

## Native iPhone App

The SwiftUI iOS project is in:

```text
BrawlTrophyTrackerIOS/BrawlTrophyTrackerIOS.xcodeproj
```

Open that project in Xcode and run the `BrawlTrophyTrackerIOS` target on an
iPhone simulator or physical iPhone.

## Notes

The app uses public/tokenless Brawl Stars data sources where available. Map rotation comes from the official Supercell API via the scheduled GitHub Actions workflow.

## Local Python Dashboard

The original local FastAPI dashboard is included in:

```text
server/
```

Run it with:

```bash
cd server
python3 -m uvicorn app:app --reload --host 127.0.0.1 --port 8765
```

It stores local snapshots in `server/data/tracker.sqlite3`; that database is
created at runtime and is intentionally not committed.
