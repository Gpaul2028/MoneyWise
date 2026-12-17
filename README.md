# MoneyWise

MoneyWise is a responsive pocket-money and savings tracker. It runs locally with Python's standard library; the interface is built with HTML, CSS, and JavaScript modules.

## Features

- Five tabs: My bank, Manage Money, Activity, Budget, and Insights
- A bank illustration that upgrades as the savings goal progresses
- Create, edit, and date a personal savings goal; no sample goal is prefilled
- Add external money, record account spending, and transfer between accounts
- Custom spending categories with editable names and emojis
- Custom accounts with editable names, device-selected emojis, and accent colours
- Transfers between accounts with balance checks and an animated transfer view
- Activity search, filtering, sorting, and undo for deleted entries
- A money planner that estimates how long funds last from daily expenses and calculates a daily savings target for a chosen amount and timeframe
- Monthly spending summary, category breakdown, weekly spending view, and category limits
- JSON backup and restore
- Dark and soft light themes, responsive layout, keyboard support, and reduced-motion handling
- A brief first-visit MoneyWise introduction

Account and transaction data is stored in the browser's local storage. There is no server-side database or account login. Clearing browser storage removes local data, so use the backup feature to keep a copy.

## Requirements

- Python 3.10 or later
- Node.js 18 or later only if you want to run the JavaScript unit tests

There are no Python package dependencies.

## Run locally

1. Download or clone this repository.
2. Open a terminal in the repository folder.
3. Start the local server:

   ```powershell
   python app.py
   ```

   On some systems, use `py app.py` or `python3 app.py` instead.

4. Open [http://127.0.0.1:8000](http://127.0.0.1:8000).
5. Stop the server with **Ctrl+C** in the terminal.

To use a different local port, set `MONEYWISE_PORT` before starting the server. For example, in PowerShell:

```powershell
$env:MONEYWISE_PORT = "8080"
python app.py
```

Then visit `http://127.0.0.1:8080`.

## Run the tests

The tests cover the pure ledger calculations and bank-tier thresholds:

```powershell
npm test
```

## Put this project on GitHub

This folder is the complete repository source. To publish it using GitHub Desktop, choose **Add an Existing Repository**, select this `MoneyWise-GitHub` folder, then choose **Publish repository**.

Or create an empty repository on GitHub, then run these commands from this folder (replace the URL with your repository URL):

```powershell
git init
git add .
git commit -m "Prepare MoneyWise project"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

Do not commit private transaction backups. The application stores them in browser local storage, and downloaded backup files should remain private unless you deliberately choose to share them.

## Project files

- `app.py` — local static-file server
- `index.html` — application pages and dialogs
- `app.js` — application behaviour, storage, account operations, and rendering
- `ledger.js` — pure balance, filtering, sorting, and goal calculations
- `*.css` — page layout, bank artwork, themes, and responsive styling
- `tests/ledger.test.js` — ledger unit tests
- `package.json` — Node test command
