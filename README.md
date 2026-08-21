# 🍔 Order Management – Food Delivery App

A production-ready **Full Stack Order Management System** built as part of a **Senior Full Stack Developer Assessment**.

The application allows users to browse a food menu, add items to a cart, place orders, and track order status in real-time using **Server-Sent Events (SSE)**.

The project demonstrates clean architecture, RESTful APIs, real-time communication, automated testing, and modern development practices.

---

## 🚀 Live Demo

### 🌐 Application

https://savor-order-management.onrender.com/

### 💻 GitHub Repository

https://github.com/jaydeep44/Order-Management

---

# ✨ Features

## 🍽 Customer Features

- Browse food menu
- View item details (image, description, price)
- Add/remove items from cart
- Update item quantity
- Checkout with delivery information
- Place an order
- Track order status in real-time
- Responsive design
- Dark / Light theme

---

## ⚙️ Backend Features

- RESTful API
- Real-time order tracking using Server-Sent Events (SSE)
- Input validation using Zod
- Error handling
- Simulated order lifecycle
- In-memory data persistence
- Modular architecture

---

## 🧪 Quality Features

- Unit Tests
- Integration Tests
- Test-Driven Development (TDD)
- ESLint
- Prettier
- Husky
- GitHub Actions CI
- Environment Configuration

---

# 🛠 Tech Stack

## Frontend

- React
- Vite
- TypeScript
- React Router
- React Context API
- Custom Hooks
- CSS Modules

## Backend

- Node.js
- Express.js
- TypeScript
- Zod
- Server-Sent Events (SSE)

## Testing

- Vitest
- React Testing Library
- Jest
- Supertest

## DevOps

- Render
- GitHub Actions
- Husky
- ESLint
- Prettier

---

# 📁 Project Structure

```text
Order-Management
│
├── frontend
│   ├── src
│   │   ├── api
│   │   ├── components
│   │   ├── config
│   │   ├── hooks
│   │   ├── pages
│   │   ├── state
│   │   ├── utils
│   │   └── __tests__
│   │
│   └── public
│
├── backend
│   ├── src
│   │   ├── routes
│   │   ├── realtime
│   │   ├── scheduler
│   │   ├── store
│   │   ├── validation
│   │   └── __tests__
│
├── .github
│   └── workflows
│
├── render.yaml
├── vercel.json
├── netlify.toml
└── README.md
```

---

# 🏗 Application Flow

```text
Browse Menu
      │
      ▼
Add Items to Cart
      │
      ▼
Checkout
      │
      ▼
Enter Delivery Details
      │
      ▼
Place Order
      │
      ▼
Express REST API
      │
      ▼
Create Order
      │
      ▼
SSE Connection
      │
      ▼
Order Received
      │
      ▼
Preparing
      │
      ▼
Out For Delivery
      │
      ▼
Delivered
```

---

# 📡 REST API

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/menu` | Retrieve all menu items |
| POST | `/api/orders` | Create a new order |
| GET | `/api/orders/:id` | Get order details |
| GET | `/api/orders/:id/status/stream` | Subscribe to order status updates (SSE) |
| POST | `/api/orders/:id/status` | Update order status |

---

# 🧪 Testing

This project follows **Test-Driven Development (TDD)** principles.

## Backend Tests

- Menu API
- Create Order API
- Order Validation
- Get Order API
- Update Order Status
- SSE Endpoint

## Frontend Tests

- Menu Rendering
- Cart Functionality
- Quantity Updates
- Checkout Validation
- Order Placement
- Order Status Updates

---

# 🎁 Bonus Features

- ✅ Loading Skeletons
- ✅ Toast Notifications
- ✅ Error Boundary
- ✅ Optimistic UI Updates
- ✅ Responsive Layout
- ✅ Dark / Light Theme
- ✅ API Abstraction Layer
- ✅ Environment Configuration
- ✅ Custom Hooks
- ✅ ESLint
- ✅ Prettier
- ✅ Husky
- ✅ GitHub Actions CI

---

# ⚙️ Running Locally

## 1. Clone Repository

```bash
git clone https://github.com/jaydeep44/Order-Management.git

cd Order-Management
```

---

## 2. Install Dependencies

```bash
npm install
```

---

## 3. Start Backend

```bash
cd backend

npm run dev
```

Backend runs on:

```
http://localhost:4000
```

---

## 4. Start Frontend

```bash
cd frontend

npm run dev
```

Frontend runs on:

```
http://localhost:5173
```

---

# 📜 Available Scripts

```bash
# Run all tests
npm test

# Lint
npm run lint

# Format code
npm run format

# Check formatting
npm run format:check

# Build application
npm run build

# Start production server
npm start
```

---

# 🌍 Deployment

The application is configured to run as a **single Render Web Service**, allowing both the frontend and backend to share the same origin.

### Deploy using Render Blueprint

1. Push the repository to GitHub.
2. Open **Render Dashboard**.
3. Select **New → Blueprint**.
4. Choose this repository.
5. Deploy.

The frontend and backend will be served from the same domain.

### Live Application

https://savor-order-management.onrender.com/

---

## Alternative Deployment

### Frontend

- Vercel
- Netlify

### Backend

- Render

If deploying separately, configure:

### Frontend

```env
VITE_API_BASE_URL=https://your-api.onrender.com
```

### Backend

```env
CORS_ORIGIN=https://your-frontend.vercel.app
```

---

# 🤖 AI Usage

AI tools (Cursor & ChatGPT) were used during development to improve productivity.

They assisted with:

- Project planning
- Architecture discussions
- Code scaffolding
- Test generation
- Debugging
- Documentation
- Refactoring suggestions

All AI-generated code was manually reviewed, modified, tested, and validated before being committed.

---

# 📷 Screenshots

You can add screenshots here after deployment.

```
Menu Page

Checkout Page

Order Tracking Page
```

---

# 🚀 Future Improvements

- Authentication
- Admin Dashboard
- Database Integration (PostgreSQL / MongoDB)
- Payment Gateway
- Order History
- Notifications
- Docker Support

---

# 📄 License

This project was developed as part of a **Senior Full Stack Developer Technical Assessment** and is intended for demonstration and evaluation purposes.

---

## 👨‍💻 Author

**Jaydeep Chouhan**

GitHub: https://github.com/jaydeep44
