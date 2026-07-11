# 🚀 CrowdFundX - MERN Crowdfunding Platform

CrowdFundX is a full-stack crowdfunding platform where users can create fundraising campaigns, donate to causes, and track campaign progress in real time. It is built using the MERN stack with secure JWT authentication and a modern responsive user interface.

---

## 📸 Project Preview

> Add project screenshots here after deployment.

Example:

- Home Page
- Dashboard
- Campaign Details
- Create Campaign
- Profile

---

# ✨ Features

### 👤 Authentication
- User Registration
- User Login
- JWT Authentication
- Protected Routes
- Logout
- Password Show / Hide

---

### 📢 Campaign Management

- Create Campaign
- View Campaign
- Edit Campaign
- Delete Campaign
- Campaign Categories
- Search Campaigns
- Explore Campaigns

---

### ❤️ Donation System

- Donate to Campaign
- Real-Time Raised Amount Update
- Progress Bar
- Donation Tracking

---

### 👤 User Dashboard

- Profile
- My Campaigns
- Dashboard Statistics

---

### 🎨 UI Features

- Fully Responsive Design
- Toast Notifications
- Loading States
- Modern Gradient UI
- Glassmorphism Components
- About Section

---

# 🛠 Tech Stack

## Frontend

- React.js
- React Router DOM
- Axios
- React Hot Toast
- React Icons
- CSS3

---

## Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- BcryptJS
- CORS

---

# 📂 Project Structure

```
CrowdFundX
│
├── client
│   ├── src
│   ├── public
│   └── package.json
│
├── server
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── uploads
│   ├── app.js
│   ├── server.js
│   └── package.json
│
└── README.md
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/Govind-45/Crowdfunding-Plateform.git
```

---

## Install Frontend

```bash
cd client
npm install
```

---

## Install Backend

```bash
cd ../server
npm install
```

---

## Create Environment File

Inside **server**

```
.env
```

Example

```env
PORT=5000

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key
```

---

## Run Backend

```bash
cd server

npm run dev
```

---

## Run Frontend

```bash
cd client

npm run dev
```

---

# 🌐 API Endpoints

## Authentication

```
POST /api/users/register

POST /api/users/login
```

---

## Campaigns

```
GET /api/campaigns

GET /api/campaigns/:id

POST /api/campaigns

PUT /api/campaigns/:id

DELETE /api/campaigns/:id
```

---

## Donations

```
POST /api/donations/:id
```

---

# 🔒 Authentication

JWT Authentication is used to secure protected routes.

Authorization Header

```
Bearer <token>
```

---

# 🚀 Future Improvements

- Razorpay Payment Gateway
- Cloudinary Image Upload
- Forgot Password
- Email Verification
- Campaign Comments
- Campaign Likes
- Admin Dashboard
- Donation History
- User Profile Image Upload

---

# 👨‍💻 Author

**Govind Joshi**

B.Tech Computer Science

Shri Ramswaroop Memorial University

GitHub

https://github.com/Govind-45

---

# ⭐ Support

If you like this project, don't forget to ⭐ the repository.

---

# 📜 License

This project is developed for educational and learning purposes.
