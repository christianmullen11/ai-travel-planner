# AI Travel Planner

A web app that creates day-by-day travel itineraries from a destination, trip length, budget and interests.

![AI Travel Planner showing a generated itinerary](docs/screenshot.png)

## Features
- AI-generated itineraries (Groq API, `openai/gpt-oss-20b`)
- Input validation on the server
- Rate limiting (5 requests per minute)
- API key kept on the server, out of version control
- Automated validation tests
- Security headers (Helmet) and a request timeout

## Built with
Node.js, Express, HTML, CSS and JavaScript

## Run it locally
1. Install Node.js 22.
2. Clone this repository and open its folder.
3. Run `npm install`.
4. Create a `.env` file containing `GROQ_API_KEY=your_key`.
5. Run `npm start` (and `npm test` to run the tests).
6. Open http://localhost:3000.

## Limitations
AI-generated prices, locations and opening times may be wrong.

## What I learned
1. server.js is the back end. It serves your page, checks the form details, limits requests, calls the AI and sends back the plan.

2. public/ holds files the browser is allowed to see.

3. public/index.html is the front end: the form, its styling and the script that sends your details to the server.

4. .env holds your secret API key. It stays on your Mac and is never committed.

5. .gitignore tells Git what to leave out: .env and node_modules.

6. README.md explains the project to anyone who visits it, including employers.

7. npm is the tool that downloads and manages the code libraries your project uses. It originally stood for "Node Package Manager" and was installed along with Node.

    A package is reusable code someone else has written and shared, so you don't have to build everything yourself.... I've used two:

    express, to run your web server.
    express-rate-limit, to restrict how often people can request a plan.

    The commands I've used:

    npm init -y created package.json.
    npm install express downloaded Express into node_modules and recorded it in package.json.
    npm install, on its own, installs everything the project lists. Someone cloning your project from GitHub would run this.

8. Think of package.json as a shopping list, npm as the shopper and node_modules as the cupboard.

9. Commit every time something works. Then, when something breaks, git diff shows exactly what you've changed since.