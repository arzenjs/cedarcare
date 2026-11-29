# CedarCare Family Clinic

A modern clinic website with online appointment booking, doctor information, and a dedicated staff administration portal.

CedarCare is a fictional healthcare website developed as a full-stack portfolio project to demonstrate appointment scheduling, authentication, database integration, transactional email, and responsive web application development.

---

## ✨ Features

- Modern, responsive clinic website
- Doctor profiles and specialty information
- Doctor and service-based appointment booking
- Real-time appointment slot availability
- Server-side appointment validation
- Double-booking prevention
- Appointment confirmation emails
- Secure staff authentication
- Role-based access for administrators and staff
- Staff dashboard with appointment management
- Appointment search, filtering, and pagination
- Staff invitations and account management
- Email delivery status tracking and retry functionality
- SEO metadata and accessible interface elements

---

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** JavaScript
- **UI Library:** React 19
- **Styling:** Tailwind CSS 4
- **Database:** MongoDB
- **ODM:** Mongoose
- **Authentication:** Auth.js v5
- **Animations:** Motion
- **Icons:** Lucide React
- **Email:** Resend
- **Password Hashing:** bcryptjs
- **Deployment:** Vercel

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 20.9 or newer
- npm
- MongoDB database (local or MongoDB Atlas)

### 1. Clone the repository

```bash
git clone https://github.com/arzenjs/cedarcare.git
```

### 2. Navigate to the project directory

```bash
cd cedarcare
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the project root and configure the required environment variables.

Required configuration includes:

- `MONGODB_URI` — MongoDB connection string
- `AUTH_SECRET` — Auth.js secret
- `AUTH_URL` — Application URL
- `NEXT_PUBLIC_SITE_URL` — Public website URL
- Resend configuration for transactional emails

Keep secrets private and never commit `.env.local` to the repository.

### 5. Set up the administrator account

Configure the administrator credentials in your local environment and run:

```bash
npm run create-admin
```

This creates the initial administrator account if one does not already exist.

Remove the temporary administrator password from your environment file after setup.

### 6. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🧪 Development Commands

Run the linter:

```bash
npm run lint
```

Run tests:

```bash
npm test
```

Create a production build:

```bash
npm run build
```

Start the production server:

```bash
npm start
```

---

## 📁 Project Configuration

Important project configuration and data files:

| Path | Purpose |
|---|---|
| `src/config/clinic.js` | Clinic information, contact details, hours, and scheduling rules |
| `src/config/navigation.js` | Website navigation configuration |
| `src/data/doctors.js` | Doctor profiles, specialties, and schedules |
| `src/data/services.js` | Available clinic services |
| `src/data/faqs.js` | Frequently asked questions |
| `src/lib/` | Database, authentication, scheduling, and application utilities |
| `src/app/` | Application routes, layouts, and pages |
| `public/` | Static assets and images |

---

## 🔐 Security & Administration

CedarCare includes a dedicated staff portal with protected administrative functionality.

- Auth.js authentication
- Role-based access for administrators and staff
- Invitation-based staff registration
- Hashed passwords and invitation tokens
- Server-side authorization checks
- Protected appointment management
- Appointment scheduling validation
- Database-backed reservation conflict prevention

Administrative features are restricted to authorized staff members.

---

## ⚙️ Configuration

The application uses centralized configuration files to manage clinic information and scheduling.

Before adapting this project for a real clinic, update:

- Clinic name and contact information
- Address and opening hours
- Doctor profiles and qualifications
- Doctor schedules and availability
- Available services
- Appointment rules and holidays
- Email sender configuration
- SEO metadata and website information

---

## ⚠️ Demo Disclaimer

CedarCare is a fictional clinic website created for portfolio demonstration purposes.

- All doctors, qualifications, clinic details, and contact information are fictional placeholders.
- Appointment data is intended for demonstration and testing.
- Do not submit or store real patient information.
- This project is not a certified healthcare records or patient management system.

---

## 👨‍💻 Author

**Arsalan (ARZEN)**  
Full-Stack Web Developer

- **GitHub:** [@arzenjs](https://github.com/arzenjs)
- **LinkedIn:** [Arsalan](https://www.linkedin.com/in/arzenjs/)
- **Portfolio:** [View Portfolio](https://arsalan-portfolio-beige.vercel.app/)

---

## 📄 License

This project is presented as a portfolio demonstration. No license is granted for redistribution, modification, or reuse unless explicitly authorized by the author or permitted by applicable law.

© Arsalan. All rights reserved.