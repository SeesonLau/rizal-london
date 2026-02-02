# Rizal in London: Interactive Exhibition

An interactive digital exhibition documenting Dr. Jose Rizal's transformative 10-month stay in London from May 1888 to March 1889.

## Features

- **Chronological Timeline**: Follow Rizal's journey through London day by day
- **Thematic Sections**: Explore six comprehensive themes
  - People: Intellectual circle and personal connections
  - Morga Annotations & British Museum: His groundbreaking research
  - Artistic Works: Sculptures and carvings
  - La Solidaridad: Leadership in the reform movement
  - Personal Life: Daily life and romance with Gertrude Beckett
  - News from Home: Persecution and support from the Philippines
- **Interactive Features**:
  - Side-by-side annotation comparison tool
  - Person detail pages with connections
  - Responsive image galleries
  - Cross-linking between timeline and themes

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Fonts**: Playfair Display (headings), Crimson Pro (body)
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd rizal-london
```

2. Install dependencies:
```bash
npm install
```

3. Add images to the `public/images` directory following this structure:
```
public/
├── images/
│   ├── locations/
│   │   ├── ss-city-of-rome.jpg
│   │   ├── chalcot-crescent.jpg
│   │   ├── british-museum-exterior.jpg
│   │   ├── british-museum-reading-room.jpg
│   │   ├── bibliotheque-nationale.jpg
│   │   ├── exposition-universelle-paris.jpg
│   │   └── primrose-hill.jpg
│   ├── people/
│   │   ├── rizal-portrait.jpg
│   │   ├── antonio-regidor.jpg
│   │   ├── reinhold-rost.jpg
│   │   ├── gertrude-beckett.jpg
│   │   ├── del-pilar.jpg
│   │   ├── mariano-ponce.jpg
│   │   ├── rizal-del-pilar-ponce.jpg
│   │   ├── vicente-garcia-statue.jpg
│   │   └── blumentritt.jpg
│   ├── artifacts/
│   │   ├── sucesos-cover.jpg
│   │   ├── la-solidaridad-newspaper.jpg
│   │   └── valentine-vox-book.jpg
│   ├── sculptures/
│   │   ├── prometheus-bound.jpg
│   │   ├── triumph-death-over-life.jpg
│   │   ├── triumph-science-over-death.jpg
│   │   ├── julius-caesar-bust.jpg
│   │   ├── augustus-bust.jpg
│   │   └── beckett-sisters-carving.jpg
│   ├── historical/
│   │   ├── filipinos-precolonial.jpg
│   │   ├── british-flag.jpg
│   │   └── eiffel-tower-construction.jpg
│   └── hero/
│       ├── london-skyline-1888.jpg
│       ├── victorian-london.jpg
│       └── rizal-writing.jpg
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/                          # Next.js app router pages
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Homepage
│   ├── chronological/           # Timeline page
│   └── thematic/                # Thematic sections
│       ├── page.tsx             # Themes overview
│       ├── people/              # People section
│       ├── morga-annotations/   # Morga research section
│       ├── artistic-works/      # Artworks section
│       ├── la-solidaridad/      # La Solidaridad section
│       ├── personal-life/       # Personal life section
│       └── news-from-home/      # News section
├── components/                  # React components
│   ├── navigation/             # Header, breadcrumb
│   ├── timeline/               # Timeline components
│   ├── people/                 # People components
│   ├── morga/                  # Annotation comparison
│   ├── ui/                     # Reusable UI components
│   └── layout/                 # Layout components
├── lib/
│   ├── data/                   # Static data files
│   ├── types/                  # TypeScript definitions
│   └── utils/                  # Utility functions
└── styles/                     # Global styles
```

## Data Structure

All historical data is stored in TypeScript files in `src/lib/data/`:
- `timeline-events.ts`: Chronological events
- `people.ts`: Information about key figures
- `annotations.ts`: Morga annotation examples
- `artworks.ts`: Sculptures and carvings
- `la-solidaridad.ts`: Articles and organization info
- `news.ts`: News from the Philippines

## Customization

### Colors
Edit the color palette in `tailwind.config.ts`:
- Primary: Main accent color (currently terracotta red)
- Neutral: Grayscale palette
- Accent: Gold and bronze accents

### Fonts
Change fonts in `src/app/layout.tsx` by importing different Google Fonts.

### Content
Update historical data in the `src/lib/data/` directory.

## Performance Considerations

- Images are optimized using Next.js Image component
- Static generation for all pages
- Lazy loading for images
- CSS animations for smooth interactions

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Educational exhibition about Philippine history and Jose Rizal.

## Acknowledgments

- Historical information sourced from scholarly research about Jose Rizal
- Image dimensions carefully considered for proper aspect ratios
- Built with modern web technologies for optimal user experience
