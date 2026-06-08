# Notice Board Application

A simple Notice Board web application built using **Next.js**, **React**, **Prisma ORM**, and **MySQL**. The application allows users to create, view, update, and delete notices through an interactive user interface.

---

## Features

* Add new notices
* View all notices
* Update existing notices
* Delete notices
* Responsive user interface
* MySQL database integration using Prisma ORM
* REST API implementation with Next.js API Routes

---

## Technology Stack

### Frontend

* React.js
* Next.js
* CSS

### Backend

* Next.js API Routes

### Database

* MySQL

### ORM

* Prisma

---

## Project Structure

```text
notice-board/
│
├── pages/
│   ├── index.js
│   └── api/
│       ├── notices.js
│       ├── addNotice.js
│       ├── updateNotice.js
│       └── deleteNotice.js
│
├── prisma/
│   └── schema.prisma
│
├── lib/
│   └── prisma.js
│
├── styles/
│
├── public/
│
├── package.json
└── README.md
```

---

## Database Schema

```prisma
model Notice {
  id        Int      @id @default(autoincrement())
  title     String
  content   String
  createdAt DateTime @default(now())
}
```

---

## Installation

### Clone Repository

```bash
git clone <repository-url>
cd notice-board
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env` file in the root directory:

```env
DATABASE_URL="mysql://username:password@localhost:3306/noticeboard"
```

### Run Prisma Migration

```bash
npx prisma migrate dev --name init
```

### Generate Prisma Client

```bash
npx prisma generate
```

### Start Development Server

```bash
npm run dev
```

Application will run at:

```text
http://localhost:3000
```

---

## API Endpoints

### Get All Notices

```http
GET /api/notices
```

### Add Notice

```http
POST /api/addNotice
```

Request Body:

```json
{
  "title": "Notice Title",
  "content": "Notice Content"
}
```

### Update Notice

```http
PUT /api/updateNotice
```

Request Body:

```json
{
  "id": 1,
  "title": "Updated Title",
  "content": "Updated Content"
}
```

### Delete Notice

```http
DELETE /api/deleteNotice?id=1
```

---

## Application Workflow

1. User enters notice title and content.
2. Notice is saved to the MySQL database.
3. All notices are displayed on the homepage.
4. User can update existing notices.
5. User can delete notices.
6. Changes are reflected instantly in the UI.

---

## Future Enhancements

* User Authentication
* Role-Based Access Control
* Search and Filter Notices
* Notice Categories
* File Attachments
* Email Notifications
* Dashboard Analytics

---

## Author

Developed using Next.js, React, Prisma, and MySQL as a full-stack CRUD application project.

---

## License

This project is developed for educational and learning purposes.
