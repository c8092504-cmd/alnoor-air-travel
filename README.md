# ALNOOR Air Travel website

## Just view it
Open `website/index.html` in a browser. An internet connection is needed for photos and fonts.

## Put it online
Upload the contents of the `website` folder to any web host (Netlify, Vercel, cPanel, etc.).

## Edit it
Requires Node.js 18 or newer.

    npm install
    npm run dev      # local preview while editing
    npm run build    # creates dist/ (copy it over website/)

All text, prices, destinations and packages are in `src/App.tsx`.

## Before going live
- Replace the WhatsApp number (`WHATSAPP_NUMBER` in `src/App.tsx`).
- Replace the phone number and email shown in the menu.
- Check prices, ratings, review counts and photos.
