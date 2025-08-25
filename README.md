# Arthachain Explorer

A modern block explorer and analytics platform for Arthachain, a decentralized smart contracts platform.

## Features

- **Block Explorer**: View blocks, transactions, and addresses
- **Real-time Analytics**: Live network statistics and transaction feed
- **Copy Functionality**: Copy transaction hashes, block hashes, and contract addresses with notifications
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Built with shadcn/ui components and Tailwind CSS

## Technologies Used

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Routing**: React Router DOM
- **Charts**: Recharts
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/Vamshi2754/Artha-Explorer.git
cd Artha-Explorer
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:8080`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── dashboard/      # Dashboard-specific components
│   ├── layout/         # Layout components (Header, Footer, etc.)
│   └── ui/            # shadcn/ui components
├── pages/             # Page components
├── hooks/             # Custom React hooks
├── lib/               # Utility functions
└── assets/            # Static assets (images, etc.)
```

## Features Overview

### Dashboard
- Live transaction feed
- Network statistics
- Real-time analytics

### Block Explorer
- View block details
- Transaction lists
- Gas usage statistics

### Transaction Details
- Complete transaction information
- Contract interaction details
- Copy functionality for addresses and hashes

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is licensed under the MIT License.
