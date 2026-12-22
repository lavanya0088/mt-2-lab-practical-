# Hotel Room Booking Application

MT2 Lab Examination – Set H  
Technology: Node.js, Express.js and MongoDB

## Setup

```bash
npm install
npm start
```

The Express server runs at http://localhost:4500.

## Express API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Hotel welcome page |
| GET | `/facilities` | Hotel facilities |
| GET | `/rooms` | List all rooms |
| GET | `/rooms/available` | List rooms with availability |
| GET | `/rooms/:id` | Get one room |
| POST | `/rooms` | Add a room |
| PUT | `/rooms/:id` | Update a room |
| DELETE | `/rooms/:id` | Delete a room |

For POST, send JSON with `id`, `name`, `type`, `view`, `pricePerNight`, and `roomsLeft`.

## MongoDB

Open `mongosh`, then run the contents of `hotel.mongodb.js`.
The script creates/uses `hotelDB`, inserts the initial records, and runs Q5–Q9.

## GitHub submission

Create an empty GitHub repository named `MT2-LABEXAM`, then run:

```bash
git init
git add .gitignore package.json package-lock.json
git commit -m "Initial project setup"
git add expressApp.js
git commit -m "Add Express hotel room API"
git add hotel.mongodb.js
git commit -m "Add MongoDB queries"
git add README.md screenshots
git commit -m "Add documentation and screenshots"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/MT2-LABEXAM.git
git push -u origin main
```

Replace `YOUR-USERNAME` with your GitHub username. `package-lock.json` is generated after `npm install`.
