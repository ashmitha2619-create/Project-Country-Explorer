# Country Information Explorer (PS-46)
Search, filter, sort and compare countries, with mock login and favourites.

## Setup
    npm install
    npm run data   # creates public/countries.json
    npm run api    # terminal 1: favourites server
    npm run dev    # terminal 2: app

## Notes
- Data comes from the world-countries and country-json packages (population is approximate and may be missing).
- Front-end role checks only control the interface; real security needs server-side checks.
- On Vercel, favourites need a hosted API such as MockAPI: set VITE_API_URL to its address.
- Live link: add here
