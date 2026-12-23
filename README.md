# Personal Portfolio Management System with Express.js

## 1. Project Information

- **Name:** Anuar Amangeldyyev
- **Group:** SE-2510

## 2. Project Description

This project is a REST API for managing personal portfolio profiles, developed using Node.js and Express.js

The application allows users to create, retrieve, update, and delete profiles. Each profile contains the following information:

- ID
- Name
- Email
- Professional Title
- Biography

The project follows the MVC (Model-View-Controller) architectural pattern and uses middleware for request validation and error handling

## 3. Technologies Used

- **Node.js** – JavaScript runtime environment
- **Express.js** – Web framework for building the REST API
- **JavaScript** – Main programming language
- **Postman** – API testing tool

## 4. Implementation Steps

### Step 1. Project Initialization

First, a Node.js and Express.js were initialized

```
npm init -y
```

```
npm install express
```

### Step 2. Model Implementation

**File:** `models/profileModel.js`

The Model is responsible for managing profile data

An array of profiles is used as temporary storage. Each profile contains an ID, name, email, professional title, and biography

The Model implements five CRUD operations:

- `getAllProfiles()` – retrieves all profiles
- `getProfileById(id)` – retrieves a profile by its ID
- `createProfile(profileData)` – creates a new profile
- `updateProfile(id, profileData)` – updates an existing profile
- `deleteProfile(id)` – deletes a profile

![](screenshots\1.png)

### Step 3. Controller Implementation

**File:** `controllers/profileController.js`

The Controller handles incoming HTTP requests and sends appropriate responses

It communicates with the Model to perform CRUD operations

The Controller implements the following handlers:

- `getAllProfiles`
- `getProfileById`
- `createProfile`
- `updateProfile`
- `deleteProfile`

![](screenshots\2.png)

### Step 4. Middleware Implementation

**File:** `middleware/validateProfile.js`

This middleware validates profile data before creating or updating a profile

It checks that:

- All required fields are provided
- The email follows a basic valid email format
- All fields contain string values

If validation fails, the server returns a `400 Bad Request` response

If the data passes validation, the middleware calls `next()` to continue processing the request

![](screenshots\3.png)

**File:** `middleware/errorHandler.js`

This middleware provides centralized error handling

It handles invalid JSON formatting and returns an appropriate `400 Bad Request` response

Unexpected server errors are logged to the console and return a `500 Internal Server Error` response

![](screenshots\4.png)

### Step 5. Routes Implementation

**File:** `routes/profileRoutes.js`

Express Router is used to organize API endpoints

The routes connect HTTP methods and URL paths to their corresponding Controller functions

Profile validation middleware is applied to POST and PUT requests

![](screenshots\5.png)

### Step 6. Main Application Setup

**File:** `app.js`

The main application file configures Express and connects all project components

The following features were implemented:

- Express application initialization
- JSON request body parsing using `express.json()`
- Request logging middleware
- A root endpoint (`/`) to check the API
- Profile routes mounted at `/api/profiles`
- A handler for unknown routes returning `404 Not Found`
- Centralized error handling
- Server initialization on port `3000`

The server is started using:

```
npm start
```

![](screenshots\6.png)

## 5. API Endpoints

All profile endpoints use the following base URL:

```text
http://localhost:3000/api/profiles
```

| HTTP Method | Endpoint | Description | Success Status |
|---|---|---|---|
| GET | `/api/profiles` | Retrieve all profiles | 200 |
| GET | `/api/profiles/:id` | Retrieve a profile by ID | 200 |
| POST | `/api/profiles` | Create a new profile | 201 |
| PUT | `/api/profiles/:id` | Update an existing profile | 200 |
| DELETE | `/api/profiles/:id` | Delete a profile | 200 |

### Example JSON Request Body

POST and PUT requests require the following JSON structure:

```
{
    "name": "John Doe",
    "email": "john@example.com",
    "title": "Software Engineer",
    "biography": "Experienced software developer."
}
```

## 6. API Testing with Postman

The API was tested using Postman

A Postman collection named **WEB-As2 API** was created to organize and test the endpoints

The following test cases were performed:

### Test 1. Get All Profiles

- **Method:** GET
- **Endpoint:** `/api/profiles`

![](screenshots\7.png)

### Test 2. Get Profile by ID

- **Method:** GET
- **Endpoint:** `/api/profiles/1`

![](screenshots\8.png)

### Test 3. Get Non-Existing Profile

- **Method:** GET
- **Endpoint:** `/api/profiles/999`

![](screenshots\9.png)

### Test 4. Create Profile

- **Method:** POST
- **Endpoint:** `/api/profiles`

![](screenshots\10.png)

### Test 5. Create Profile with Invalid Data

- **Method:** POST
- **Endpoint:** `/api/profiles`

![](screenshots\11.png)

### Test 6. Update Profile

- **Method:** PUT
- **Endpoint:** `/api/profiles/1`

![](screenshots\12.png)

### Test 7. Delete Profile

- **Method:** DELETE
- **Endpoint:** `/api/profiles/3`

![](screenshots\13.png)

### Test 8. Delete Non-Existing Profile

- **Method:** DELETE
- **Endpoint:** `/api/profiles/999`

![](screenshots\14.png)

### Test 9. Unknown Route

- **Method:** GET
- **Endpoint:** `/unknown`

![](screenshots\15.png)

## 7. Error Handling

The application uses the following HTTP status codes:

| Status Code | Description |
|---|---|
| 200 | OK – Request completed successfully |
| 201 | Created – A new profile was created |
| 400 | Bad Request – Invalid request data or JSON format |
| 404 | Not Found – Requested profile or route does not exist |
| 500 | Internal Server Error – Unexpected server error |

## 8. Conclusion

This project demonstrates the development of a REST API using Node.js and Express.js. It implements CRUD functionality, follows the MVC architectural pattern, uses middleware for data validation and error handling, and provides appropriate HTTP responses. All API endpoints were tested using Postman to verify their functionality, including successful operations and invalid requests.