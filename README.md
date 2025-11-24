# MarketEase - Kenyan Marketplace Platform

A modern, full-stack marketplace platform for buying and selling in Kenya. Built with Next.js, NestJS, PostgreSQL, and MinIO.

## 🚀 Features

- **User Authentication**: JWT-based signup/login with refresh tokens
- **Product Listings**: Full CRUD operations for marketplace items
- **Image Uploads**: S3-compatible storage with MinIO
- **Premium UI**: Modern, responsive design with Tailwind CSS v4
- **Type-Safe**: End-to-end TypeScript
- **Monorepo**: Clean separation of frontend and backend

## 🛠️ Tech Stack

### Frontend (`apps/web`)
- **Framework**: Next.js 16 (App Router, Turbopack)
- **Styling**: Tailwind CSS v4
- **UI Components**: Custom component library
- **Forms**: React Hook Form + Zod validation
- **HTTP Client**: Axios with interceptors

### Backend (`apps/api`)
- **Framework**: NestJS
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT + Bcrypt
- **File Storage**: MinIO (S3-compatible)
- **Validation**: Class Validator + Class Transformer

### Infrastructure
- **Docker**: PostgreSQL, Redis, MinIO
- **Package Manager**: npm workspaces

## 📦 Project Structure

```
.
├── apps/
│   ├── api/          # NestJS backend
│   └── web/          # Next.js frontend
├── docker-compose.yml
└── package.json      # Workspace root
```

## 🏃 Getting Started

### Prerequisites
- Node.js 18+
- Docker Desktop
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/devlinuskibet/MarketEase.git
   cd MarketEase
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   # Copy example env file
   cp apps/api/.env.example apps/api/.env
   
   # Update with your values (defaults work for local dev)
   ```

4. **Start Docker services**
   ```bash
   docker-compose up -d
   ```

5. **Run database migrations**
   ```bash
   cd apps/api
   npx prisma migrate dev
   ```

6. **Start development servers**
   
   **Terminal 1 - API**
   ```bash
   cd apps/api
   npm run start:dev
   ```
   
   **Terminal 2 - Web**
   ```bash
   cd apps/web
   npm run dev
   ```

7. **Open your browser**
   - Frontend: http://localhost:3001
   - API: http://localhost:3000
   - MinIO Console: http://localhost:9001 (minioadmin/minioadmin)

## 🔑 API Endpoints

### Authentication
- `POST /auth/signup` - Register new user
- `POST /auth/login` - User login
- `POST /auth/refresh` - Refresh access token

### Listings
- `GET /listings` - Get all listings (with pagination)
- `GET /listings/:id` - Get single listing
- `POST /listings` - Create listing (protected)
- `PATCH /listings/:id` - Update listing (protected)
- `DELETE /listings/:id` - Delete listing (protected)

### Uploads
- `POST /uploads/single` - Upload single image (protected)
- `POST /uploads/multiple` - Upload multiple images (protected)

## 🗄️ Database Schema

### User
- Authentication and profile information
- Role-based access control (USER, SELLER, ADMIN)

### Listing
- Product details, pricing, images
- Location and category information
- Seller relationship

## 🎨 Design System

Custom Tailwind theme with Kenyan-inspired color palette:
- **Primary**: Rose-600 (#E11D48)
- **Secondary**: Slate-900 (#0F172A)
- **Accent**: Amber-500 (#F59E0B)

## 📝 Development

### Code Quality
- TypeScript strict mode
- ESLint configuration
- Prettier formatting

### Database
```bash
# Generate Prisma client
npx prisma generate

# Create migration
npx prisma migrate dev --name your_migration_name

# View database in Prisma Studio
npx prisma studio
```

## 🚧 Roadmap

- [x] Week 1: Auth & Listings foundation
- [x] Week 2: Image uploads (MinIO)
- [ ] Search & filtering
- [ ] Listing details page
- [ ] "Post Ad" flow
- [ ] Messaging system
- [ ] Payment integration (M-Pesa)
- [ ] Admin dashboard

## 📄 License

MIT

## 👤 Author

**Linus Kibet**
- GitHub: [@devlinuskibet](https://github.com/devlinuskibet)

---

Built with ❤️ for Kenya
