# Even or Odd Checker

A React app that tells you whether a number is even or odd.

**Live demo:** https://xcheckparity-nu.vercel.app

## Features

- Checks the number when you click **Check** or press Enter, not while you type.
- Works with negative numbers and with numbers of any length.
- Shows "Not a valid number!" for an empty input, text, or a decimal such as 2.5.
- Works on phones and can be used with only a keyboard.

## Built with

- React 18 (function component with hooks)
- Create React App
- Plain CSS

## Run it locally

You need [Node.js](https://nodejs.org) 18 or later.

```bash
git clone https://github.com/VishwasNigam02/xcheckparity.git
cd xcheckparity
npm install
npm start
```

The app opens at http://localhost:3000. To create a production build, run `npm run build`.

## How it works

All the logic is in `src/App.js`, and the styles are in `src/App.css`.

- The typed text and the result message are kept in state with `useState`.
- `getMessage` first checks that the text is a whole number, then looks at its last digit. A number is even when its last digit is even.
- Changing the input clears the old message, so a result always matches the number shown.
