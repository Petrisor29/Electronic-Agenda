# Electronic Agenda (Agenda Electronică)

A professional, three-tier full-stack application for personal management and daily utilities.

## 🚀 Features

### 🔐 Secure Authentication
- User Registration and Login system.
- Secure session management with PostgreSQL persistent store.
- Protected routes to ensure data privacy.

### 📱 Core Applications
- **Address Book (Agenda)**: Manage your contacts with names, phone numbers, emails, and addresses. Includes search and instant updates.
- **Calendar**: View your schedule in a monthly layout and track important events and deadlines.
- **Calculator**: Fully functional digital calculator for quick daily computations.
- **Currency Converter**: Real-time simulation of currency exchange between EUR, USD, and RON.
- **Alarm Clock**: Digital alarm system with countdowns and visual alerts.

## 🛠️ Tech Stack

### Frontend (Presentation Layer)
- **React**: Modern component-based UI.
- **Tailwind CSS**: Professional "Office" aesthetic and responsive design.
- **Radix UI / Shadcn**: High-quality accessible UI primitives.
- **TanStack Query**: Efficient data fetching and state management.
- **Wouter**: Lightweight client-side routing.

### Backend (Logic Layer)
- **Node.js & Express**: Scalable server-side logic and RESTful API.
- **Passport.js**: Robust authentication middleware.
- **Zod**: Runtime type validation and schema safety.

### Database (Data Layer)
- **PostgreSQL**: Reliable relational data persistence.
- **Drizzle ORM**: Type-safe database interactions and migrations.

## 🏗️ Architecture
The project follows a strict 3-tier architecture:
1. **Presentation**: React frontend handles all user interactions and visual rendering.
2. **Logic**: Express backend processes business rules, authentication, and API requests.
3. **Data**: PostgreSQL/Drizzle layer manages data storage and schema integrity.

## 🏁 Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Database Setup**:
   Ensure your `DATABASE_URL` is configured, then push the schema:
   ```bash
   npm run db:push
   ```

3. **Run Application**:
   ```bash
   npm run dev
   ```
   The app will be available at `0.0.0.0:5000`.
