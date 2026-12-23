# WanderNest

WanderNest is a travel-listing web application where users can browse stays, create listings, upload images, and leave reviews. It is built as a server-rendered full-stack project with authentication, authorization, validation, maps, and MongoDB-backed data.

## Live Demo

**Try it here:** https://wandernest-portfolio-demo.onrender.com/listings

- **Demo login:** username `demo`, password `demo1234`
- This is a student portfolio demo — not a real booking website. Please do not enter a real password.
- The demo runs on free hosting, so the first load may take around 50 seconds to wake up.

## Features

- Browse travel listings by category
- View detailed listing pages with images, price, location, and map
- Sign up, log in, and log out
- Create, edit, and delete listings as the listing owner
- Upload listing images to Cloudinary
- Geocode listing locations with Mapbox
- Add and delete reviews
- Protect owner-only actions with authorization middleware
- Validate listing and review data with Joi
- Show success and error messages with flash notifications

## Tech stack

- **Backend:** Node.js, Express
- **Database:** MongoDB, Mongoose
- **Authentication:** Passport, passport-local, passport-local-mongoose
- **Views:** EJS, ejs-mate, Bootstrap
- **Uploads:** Multer, Cloudinary
- **Maps:** Mapbox
- **Validation and sessions:** Joi, express-session, connect-mongo, connect-flash

## Project structure

```text
WanderNest/
├── controllers/   # Listing, review, and user logic
├── models/        # Mongoose models
├── routes/        # Express routes
├── views/         # EJS templates
├── public/        # CSS and browser JavaScript
├── utils/         # Error and async helpers
├── app.js         # Application entry point
└── schema.js      # Joi validation schemas
```

## Run locally

Install dependencies:

```bash
npm install
```

Create a `.env` file with your own values:

```env
ATLASDB_URL=your_mongodb_connection_string
MAP_TOKEN=your_mapbox_token
CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
```

Start the server:

```bash
node app.js
```

Then open `http://localhost:8080`.

## What I practiced

- Building CRUD routes with Express
- Modeling related data with Mongoose
- Authentication and session-based authorization
- Image uploads and third-party API integration
- Server-side rendering with EJS
- Validation, flash messages, and centralized error handling

## Author

Built by [Ravinder Saharan](https://github.com/Ravi12098).
