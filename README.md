# Graduation Invitation App 🎓

A personalized digital invitation application for my sign-out ceremony. This app dynamically generates beautiful invitation cards based on the recipient's name passed through the URL.

## Features

- **Personalized Invitations**: Each invitation is customized with the recipient's name
- **Dynamic URL Routing**: Access personalized invitations via `/:name` route
- **Beautiful UI**: Elegant card design with animated glows and texture effects
- **Responsive Design**: Built with Tailwind CSS v4 for modern styling
- **Copy/Share Functionality**: Recipients can easily copy or share their invitation

## Tech Stack

- **React 19.2.0** - UI library
- **Vite 7.3.1** - Build tool and dev server
- **Tailwind CSS 4.1.18** - Utility-first CSS framework
- **React Router DOM 7.13.0** - Client-side routing
- **ESLint** - Code linting and quality

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Usage

To view a personalized invitation, navigate to:
```
http://localhost:5173/{recipient-name}
```

For example: `http://localhost:5173/john` will generate an invitation addressed to "John"

## Event Details

- **Event**: Sign-Out Ceremony
- **Date**: 19th February 2026
- **Time**: 12:00 PM
- **Venue**: Faculty of Computer Science
- **Host**: Muhammed Awwal [Ghost]

## Project Structure

```
Grad_invite/
├── public/          # Static assets
├── src/
│   ├── App.jsx             # Main app with routing
│   ├── InvitationPage.jsx  # Invitation card component
│   ├── main.jsx            # App entry point
│   └── index.css           # Global styles
├── index.html
├── package.json
├── vite.config.js
└── eslint.config.js
```

## License

Private project - All rights reserved
