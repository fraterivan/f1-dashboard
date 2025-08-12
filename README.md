# PitWall - Formula 1 Dashboard

A modern, responsive Formula 1 dashboard built with Next.js that provides comprehensive insights into F1 seasons, including standings, race calendars, and team information. The application features a sleek design with both light and dark themes, delivering real-time F1 data through the Jolpica API.

## ✨ Features

### 🏎️ Season Overview
- **Championship Summary**: Quick view of current season champions (driver & constructor)
- **Live Standings**: Top 8 drivers and constructors with points and wins
- **Recent Races**: Latest race results with completion status
- **Season Statistics**: Total races, completed races, and progress tracking

### 🏆 Championship Standings
- **Driver Championships**: Complete driver standings with positions, points, wins, and team affiliations
- **Constructor Championships**: Full constructor standings with nationality and performance metrics
- **Interactive Tables**: Sortable and responsive data tables with hover effects
- **Championship Badges**: Visual indicators for podium positions (top 3)

### 📅 Race Calendar
- **Complete Schedule**: Full race calendar for any F1 season
- **Circuit Information**: Detailed venue information including location and circuit names
- **Race Status**: Clear indicators for completed vs. upcoming races
- **Date & Time**: Race dates and times with timezone information

### 🏁 Team Management
- **Constructor Profiles**: Detailed team information with standings position
- **Driver Lineups**: Complete driver rosters for each team
- **Team Statistics**: Points, wins, and championship positions
- **Performance Metrics**: Individual driver performance within teams

### 🎨 User Experience
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Dark/Light Theme**: Toggle between themes with system preference detection
- **Season Navigation**: Easy switching between different F1 seasons (historical data available)
- **Modern UI**: Clean, modern interface using shadcn/ui components
- **Bento Grid Layout**: Visually appealing card-based layout system

## 🛠️ Technology Stack

- **Framework**: [Next.js 15](https://nextjs.org) with App Router
- **Language**: TypeScript
- **Styling**: [Tailwind CSS](https://tailwindcss.com) with custom animations
- **UI Components**: [Radix UI](https://www.radix-ui.com) primitives with [shadcn/ui](https://ui.shadcn.com)
- **Data Source**: [Jolpica F1 API](https://api.jolpi.ca) (Ergast Motor Racing Developer API)
- **Icons**: [Lucide React](https://lucide.dev) and [Tabler Icons](https://tabler.io/icons)
- **Charts**: [Recharts](https://recharts.org) for data visualization
- **Theme**: [next-themes](https://github.com/pacocoursey/next-themes) for theme management

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone https://github.com/fraterivan/f1-dashboard.git
cd f1-dashboard
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

3. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm run start
```

## 📖 Usage

### Navigation
- **Home**: Automatically redirects to the current season overview
- **Overview**: Dashboard view with key statistics and recent activity
- **Standings**: Detailed championship standings for drivers and constructors
- **Calendar**: Complete race schedule with circuit information
- **Teams**: Team-focused view with driver lineups and statistics

### Season Selection
The application supports historical F1 data. Simply change the year in the URL:
- `/season/2024/overview` - Current season
- `/season/2023/overview` - Previous seasons
- `/season/2010/overview` - Historical data (subject to API availability)

## 🎯 Key Components

- **Responsive Sidebar**: Collapsible navigation with season-aware routing
- **Theme Toggle**: Seamless switching between light and dark modes
- **Data Tables**: Interactive, sortable tables with performance optimizations
- **Card Components**: Reusable card system with hover animations
- **Loading States**: Skeleton components and error boundaries
- **Mobile Optimization**: Touch-friendly interface with drawer navigation

## 📊 Data Source

This application uses the [Jolpica API](https://api.jolpi.ca), which provides access to the Ergast Motor Racing Developer API data. The API offers:
- Historical F1 data from 1950 onwards
- Real-time season updates
- Comprehensive race, driver, and constructor information
- No API key required

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [Ergast Motor Racing Developer API](http://ergast.com/mrd/) for providing comprehensive F1 data
- [Jolpica](https://api.jolpi.ca) for maintaining the API endpoint
- [shadcn/ui](https://ui.shadcn.com) for the beautiful component library
- [Vercel](https://vercel.com) for hosting and deployment platform

## 🚀 Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/fraterivan/f1-dashboard)

Check out the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
