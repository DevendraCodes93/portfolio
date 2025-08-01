# Devendra's Portfolio

A modern, responsive portfolio website built with Next.js, React, and Tailwind CSS.

## 🚀 Features

- **Responsive Design**: Optimized for all device sizes
- **Modern UI**: Clean and professional design with animations
- **Dark Theme**: Elegant dark theme with purple accents
- **Interactive Components**: Smooth scrolling, hover effects, and animations
- **Contact Form**: Functional contact form with email integration
- **Resume Download**: Direct PDF download functionality
- **Project Showcase**: Detailed project cards with live demos and GitHub links

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React, TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Custom components with Radix UI primitives
- **Email Service**: Nodemailer with Brevo SMTP
- **Deployment**: Vercel-ready configuration

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/DevendraCodes93/portfolio.git
```

2. Navigate to the project directory:
```bash
cd portfolio
```

3. Install dependencies:
```bash
npm install
# or
pnpm install
```

4. Set up environment variables:
```bash
cp .env.example .env.local
```

5. Fill in your environment variables in `.env.local`:
```
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
NODE_ENV=development
SMTP_USER=your_smtp_user
SMTP_PASS=your_smtp_password
SENDER_EMAIL=your_email@example.com
```

6. Run the development server:
```bash
npm run dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

## 🎯 Sections

- **Hero**: Introduction with profile image and resume download
- **About**: Personal information and introduction
- **Skills**: Technical skills with animated icons
- **Projects**: Featured projects with descriptions and links
- **Experience**: Professional experience timeline
- **Education**: Educational background
- **Contact**: Contact form and social links

## 📄 Resume

The portfolio includes a direct resume download feature. The PDF is served through a secure API route.

## 🌐 Deployment

The application is optimized for deployment on Vercel:

```bash
npm run build
```

## 📧 Contact

- **Email**: devu935352@gmail.com
- **LinkedIn**: [Devendra Hosamani](https://linkedin.com/in/devendra-hosamani)
- **GitHub**: [DevendraCodes93](https://github.com/DevendraCodes93)

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

Built with ❤️ by Devendra Hosamani
