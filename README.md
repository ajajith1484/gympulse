# GymPulse

React rebuild of the free Framer template "Gym Pulse" (https://gympulse.framer.ai/), made with Vite.

## Run

    npm install
    npm run dev      # http://localhost:5218
    npm run build    # production files in dist/

## Where things are

- `src/data/site.js`: all text, plans, contact details, video and `formEndpoint`
- `src/components/`: menu and hero, page sections, newsletter and footer
- `src/styles.css`: all styling (desktop from 1024px, tablet from 810px, phone below)
- `public/img`, `public/fonts`: pictures and fonts

## Before going live

- **Form:** the newsletter form is not connected. Put the address of a form service in `formEndpoint` in `src/data/site.js`.
- **Sample content:** names, prices, figures, contact details and photos come from the template. The social links have no address yet.
- **Video:** "Watch Video" opens the template's own sample video, which is a Framer promotion. Replace `videoId` in `src/data/site.js`.
- **Licence:** the template is by Agravat Sahil and free on the Framer Marketplace, licence "Limited". Do not resell it as a template. Using it outside Framer is not confirmed, so check the licence before you publish.
- **Headline font:** the wide bold font (Brigends) was uploaded by the template's author. Its licence is unknown.
- **Section titles:** three titles show in plain system fonts because the original site shows them that way. To use the bold headline font, change the three `--title-` settings at the top of `src/styles.css`.
- **Left out:** the "Use For Free" and "Made in Framer" buttons.
- **Changed on purpose:** many buttons and links in the original go nowhere. Here they go to the matching section, and the email and phone number can be clicked.
