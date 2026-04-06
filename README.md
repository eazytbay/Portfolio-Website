
````markdown
# Next.js Portfolio Website

A modern and responsive portfolio website built with **Next.js** to showcase skills, projects, and contact information. This project demonstrates the use of **file-based routing**, **reusable components**, **CSS Modules for styling**, **optimized images**, and **server-side rendering**.

## Overview

This portfolio website was created as a checkpoint project to demonstrate core Next.js concepts in a practical way. It includes multiple pages such as Home, About, Projects, and Contact, with a clean structure and reusable layout components.

The application is designed to be simple, responsive, and easy to extend for personal branding and future portfolio updates.

## Features

- Multi-page portfolio website
- Built with Next.js Pages Router
- File-based routing
- Reusable components
- Responsive layout
- CSS Modules for scoped styling
- Image optimization with `next/image`
- Server-side rendering using `getServerSideProps`
- Clean and beginner-friendly project structure

## Pages

- **Home** – Introduction and hero section
- **About** – Personal background, skills, and goals
- **Projects** – Showcase of selected projects
- **Contact** – Contact details and ways to connect

## Tech Stack

- **Next.js**
- **React**
- **CSS Modules**
- **JavaScript**
- **HTML5**
- **Vercel** or other hosting platform for deployment

## Project Structure

```bash
portfolio-website/
│
├── components/
│   ├── Footer.js
│   ├── Layout.js
│   └── Navbar.js
│
├── pages/
│   ├── _app.js
│   ├── about.js
│   ├── contact.js
│   ├── index.js
│   └── projects.js
│
├── public/
│   ├── profile.jpg
│   ├── project1.png
│   ├── project2.png
│   └── project3.png
│
├── styles/
│   ├── globals.css
│   ├── Home.module.css
│   ├── Layout.module.css
│   ├── Navbar.module.css
│   ├── Page.module.css
│   └── Projects.module.css
│
├── package.json
└── README.md
````

## Getting Started

Follow these steps to run the project locally on your machine.

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/portfolio-website.git
```

### 2. Navigate into the project folder

```bash
cd portfolio-website
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open in your browser

Visit:

```bash
http://localhost:3000
```

## Available Scripts

In the project directory, you can run:

### `npm run dev`

Runs the app in development mode.

### `npm run build`

Builds the app for production.

### `npm run start`

Starts the production server after building the app.

### `npm run lint`

Runs ESLint to check for code quality issues.

## Server-Side Rendering

The **Projects** page uses `getServerSideProps()` to demonstrate server-side rendering in Next.js. This means the page data is generated on the server before being sent to the browser.

## Styling

This project uses **CSS Modules**, which helps keep styles scoped to individual components and prevents style conflicts across the application.

## Images

Images are stored inside the `public` folder and displayed using Next.js's optimized `Image` component.

## Deployment

This project can be deployed easily on platforms that support Next.js, such as:

* **Vercel**
* **Netlify** (with proper Next.js support)
* Other Node.js-compatible hosting platforms

For the best experience with Next.js projects, **Vercel** is recommended.

## Future Improvements

* Add real live project links
* Add GitHub repository links for each project
* Add animations and transitions
* Add a downloadable resume
* Add a contact form with email functionality
* Add dark mode support
* Improve SEO with metadata

## Author

**Ezekiel Folarin**

* GitHub: [your-github-link](https://github.com/eazytbay/Portfolio-Website)
* Email: (mailto:folaeazy@gmail.com)

## License

This project is open-source and available for learning and personal portfolio use.




