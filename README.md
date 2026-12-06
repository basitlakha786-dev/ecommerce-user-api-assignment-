# E-commerce User Registration API (Assignment 2)

A small Express.js backend for `POST /users`, using a real PostgreSQL database.
It includes a real integration test (no database/API mocking) and GitHub Actions CI.

## Requirements

- Node.js 20 or newer
- PostgreSQL installed and running
- npm

## 1. Create the PostgreSQL database

Open PostgreSQL (pgAdmin or SQL Shell/psql) and run:

```sql
CREATE DATABASE ecommerce_test;
```

If you use pgAdmin: right-click **Databases** → **Create** → **Database**, then enter `ecommerce_test`.

## 2. Configure the project

1. Extract the ZIP file.
2. Open the extracted `ecommerce-user-api-assignment` folder in VS Code.
3. Copy `.env.example` and rename the copy to `.env`.
4. Open `.env` and replace `YOUR_POSTGRES_PASSWORD` with your PostgreSQL password.

Example (if your password is `mypassword`):

```env
PORT=3000
DATABASE_URL=postgresql://postgres:mypassword@localhost:5432/ecommerce_test
```

If your PostgreSQL username is not `postgres`, replace that too.

## 3. Install dependencies

Open the VS Code terminal in the project folder and run:

```bash
npm install
```

## 4. Run the integration test

Make sure PostgreSQL is running, then execute:

```bash
npm test
```

Expected result: the test passes. It sends an HTTP request to `POST /users`, checks the response, queries PostgreSQL to confirm the row was stored, and deletes its test row afterwards.

**Important:** This is an integration test, not a mocked test. It needs a working PostgreSQL server and a valid `DATABASE_URL`.

## 5. Run the API (optional)

```bash
npm start
```

The server runs at `http://localhost:3000`.

You can test it with Postman:

- Method: `POST`
- URL: `http://localhost:3000/users`
- Body → raw → JSON:

```json
{
  "name": "Ali",
  "email": "ali@example.com",
  "password": "123456"
}
```

Expected status: `201 Created`.

## 6. Push to GitHub

Create a new **empty** repository on GitHub. Do not add a README there if you already have this project README.

In the VS Code terminal, run these commands from this project folder (replace the URL with your repository URL):

```bash
git init
git add .
git commit -m "Complete Assignment 2"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

## 7. Check GitHub Actions

1. Open your GitHub repository in the browser.
2. Click the **Actions** tab.
3. You should see **Run integration tests** running automatically after the push.
4. Open the workflow run. A green check means the CI test passed.

The workflow starts a PostgreSQL 16 service, installs packages with `npm install`, and runs `npm test` on every push.

## Assignment checklist

- [x] `POST /users` registration endpoint
- [x] PostgreSQL database connection
- [x] Integration test uses real PostgreSQL (no mocks)
- [x] Test verifies the HTTP response and database record
- [x] Test data is deleted in a `finally` cleanup block
- [x] `.github/workflows/test.yml` runs on every push
- [x] CI installs dependencies using `npm install`
- [x] CI runs tests using `npm test`

## Note about passwords

For a real production application, passwords must be hashed (for example, with bcrypt) before saving. This assignment keeps the example small and focuses on the required integration testing and CI workflow. Do not use this sample password handling in a real application.
