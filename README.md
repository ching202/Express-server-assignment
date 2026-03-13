# Basic Express NodeJS Server

This project is a simple web server built with Express in NodeJS.

## Setup

Install dependencies:

npm install

Run the server:

npm start

Server runs at:

http://localhost:3000

## Routes

/ -> Hello World

/about -> About page

/foo -> Randomly returns:
- sometimes this
- and sometimes that

Regex routes:
/user
/username

Dynamic route:
/user/:username
Example: /user/john -> Hello john

Query route:
/get?name=kyle&course=node

Logs query parameters in the console.

404 handler:
Any unknown route returns:
404 - Not Found
