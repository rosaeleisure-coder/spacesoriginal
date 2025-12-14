import { PORTFOLIO_IMAGES } from "@/lib/images";

export interface PortfolioItem {
    id: number;
    title: string;
    category: string;
    location: string;
    image: string;
    featured_image: string;
    description: string;
    area: string;
    year: string;
    details: string;
    youtubeUrl?: string;
    images: string[];
}

export const PORTFOLIO_DATA: PortfolioItem[] = [
    {
        id: 1,
        title: "Modern Minimalist Apartment",
        category: "Residential",
        location: "Mumbai",
        image: PORTFOLIO_IMAGES.project1,
        featured_image: PORTFOLIO_IMAGES.project1,
        description: "A serene 3BHK apartment with clean lines and natural materials",
        area: "1800 sq ft",
        year: "2023",
        details: "This project focused on creating a calm, clutter-free environment using a neutral color palette and bespoke wooden furniture. The design emphasizes natural light and open spaces, providing a sanctuary from the bustling city outside.",
        youtubeUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ", // Placeholder
        images: [
            PORTFOLIO_IMAGES.project1, PORTFOLIO_IMAGES.project2, PORTFOLIO_IMAGES.project3,
            PORTFOLIO_IMAGES.project4, PORTFOLIO_IMAGES.project5, PORTFOLIO_IMAGES.project6,
            PORTFOLIO_IMAGES.project7, PORTFOLIO_IMAGES.project8, PORTFOLIO_IMAGES.project9,
            PORTFOLIO_IMAGES.project10, PORTFOLIO_IMAGES.project11, PORTFOLIO_IMAGES.project12,
            PORTFOLIO_IMAGES.project1, PORTFOLIO_IMAGES.project2, PORTFOLIO_IMAGES.project3
        ]
    },
    {
        id: 2,
        title: "Contemporary Villa",
        category: "Residential",
        location: "Bangalore",
        image: PORTFOLIO_IMAGES.project2,
        featured_image: PORTFOLIO_IMAGES.project2,
        description: "Luxurious villa interiors with bespoke furniture and lighting",
        area: "4500 sq ft",
        year: "2024",
        details: "A harmonious blend of modern luxury and functional design. This villa features double-height ceilings, a seamless indoor-outdoor connection, and curated art pieces that define the space's character.",
        images: [PORTFOLIO_IMAGES.project2, PORTFOLIO_IMAGES.project4, PORTFOLIO_IMAGES.project5]
    },
    {
        id: 3,
        title: "Boutique Office Space",
        category: "Commercial",
        location: "Pune",
        image: PORTFOLIO_IMAGES.project3,
        featured_image: PORTFOLIO_IMAGES.project3,
        description: "Dynamic workspace designed for creativity and collaboration",
        area: "2200 sq ft",
        year: "2023",
        details: "Transformation of a conventional office into a vibrant workspace. The design incorporates flexible meeting zones, ergonomic workstations, and breakout areas that foster team interaction and productivity.",
        images: [PORTFOLIO_IMAGES.project3, PORTFOLIO_IMAGES.project9, PORTFOLIO_IMAGES.project10]
    },
    {
        id: 4,
        title: "Heritage Home Restoration",
        category: "Residential",
        location: "Delhi",
        image: PORTFOLIO_IMAGES.project4,
        featured_image: PORTFOLIO_IMAGES.project4,
        description: "Restoration project blending traditional charm with modern comfort",
        area: "3200 sq ft",
        year: "2022",
        details: "Preserving the soul of a heritage haveli while introducing modern amenities. We carefully restored the original architectural details and complemented them with contemporary furnishings for a timeless appeal.",
        images: [PORTFOLIO_IMAGES.project4, PORTFOLIO_IMAGES.project7, PORTFOLIO_IMAGES.project11]
    },
    {
        id: 5,
        title: "Urban Loft",
        category: "Residential",
        location: "Mumbai",
        image: PORTFOLIO_IMAGES.project5,
        featured_image: PORTFOLIO_IMAGES.project5,
        description: "Industrial-chic loft with exposed brick and steel accents",
        area: "1200 sq ft",
        year: "2023",
        details: "A raw yet refined industrial aesthetic. Exposed brick walls, concrete floors, and custom metalwork create a bold statement, softened by plush textiles and warm ambient lighting.",
        images: [PORTFOLIO_IMAGES.project5, PORTFOLIO_IMAGES.project12, PORTFOLIO_IMAGES.project1]
    },
    {
        id: 6,
        title: "Coastal Retreat",
        category: "Residential",
        location: "Goa",
        image: PORTFOLIO_IMAGES.project6,
        featured_image: PORTFOLIO_IMAGES.project6,
        description: "Beachfront property with panoramic views and tropical design",
        area: "2800 sq ft",
        year: "2024",
        details: "Designed to maximize ocean views and natural ventilation. The palette is inspired by sand and sea, using local laterite stone and sustainable timber to blend seamlessly with the coastal surroundings.",
        images: [PORTFOLIO_IMAGES.project6, PORTFOLIO_IMAGES.project2, PORTFOLIO_IMAGES.project8]
    },
    {
        id: 7,
        title: "Boutique Hotel Suite",
        category: "Hospitality",
        location: "Jaipur",
        image: PORTFOLIO_IMAGES.project7,
        featured_image: PORTFOLIO_IMAGES.project7,
        description: "Opulent suite design with Rajasthani influences",
        area: "800 sq ft",
        year: "2023",
        details: "A modern interpretation of royal luxury. Intricate archways, hand-painted murals, and rich upholstery create an immersive experience for guests, celebrating the cultural heritage of Jaipur.",
        images: [PORTFOLIO_IMAGES.project7, PORTFOLIO_IMAGES.project4, PORTFOLIO_IMAGES.project11]
    },
    {
        id: 8,
        title: "Penthouse Paradise",
        category: "Residential",
        location: "Hyderabad",
        image: PORTFOLIO_IMAGES.project8,
        featured_image: PORTFOLIO_IMAGES.project8,
        description: "Sky-high luxury with floor-to-ceiling windows and premium finishes",
        area: "5000 sq ft",
        year: "2024",
        details: "Unparalleled luxury living. The design features an open-plan layout, a private terrace garden, and smart home automation, offering a sophisticated lifestyle with breathtaking city views.",
        images: [PORTFOLIO_IMAGES.project8, PORTFOLIO_IMAGES.project5, PORTFOLIO_IMAGES.project10]
    },
    {
        id: 9,
        title: "Cafe & Restaurant",
        category: "Commercial",
        location: "Chennai",
        image: PORTFOLIO_IMAGES.project9,
        featured_image: PORTFOLIO_IMAGES.project9,
        description: "Inviting dining space with warm tones and artisanal details",
        area: "1500 sq ft",
        year: "2023",
        details: "Creating a cozy and memorable dining atmosphere. Warm lighting, comfortable seating, and custom artwork contribute to a welcoming vibe that encourages guests to linger.",
        images: [PORTFOLIO_IMAGES.project9, PORTFOLIO_IMAGES.project3, PORTFOLIO_IMAGES.project6]
    },
    {
        id: 10,
        title: "Modern Workspace",
        category: "Commercial",
        location: "Bangalore",
        image: PORTFOLIO_IMAGES.project10,
        featured_image: PORTFOLIO_IMAGES.project10,
        description: "Contemporary office design with open layouts",
        area: "3500 sq ft",
        year: "2024",
        details: "A modern office designed for efficiency and wellbeing. Biophilic design elements, sound-absorbing materials, and varied work settings support a diverse range of tasks and work styles.",
        images: [PORTFOLIO_IMAGES.project10, PORTFOLIO_IMAGES.project8, PORTFOLIO_IMAGES.project12]
    },
    {
        id: 11,
        title: "Luxury Residence",
        category: "Residential",
        location: "Delhi",
        image: PORTFOLIO_IMAGES.project11,
        featured_image: PORTFOLIO_IMAGES.project11,
        description: "Elegant home with sophisticated interiors",
        area: "4000 sq ft",
        year: "2023",
        details: "Timeless elegance meets modern comfort. Using a palette of cream and gold, with marble flooring and crystal chandeliers, this residence exudes sophistication and grandeur.",
        images: [PORTFOLIO_IMAGES.project11, PORTFOLIO_IMAGES.project1, PORTFOLIO_IMAGES.project7]
    },
    {
        id: 12,
        title: "Urban Living",
        category: "Residential",
        location: "Chennai",
        image: PORTFOLIO_IMAGES.project12,
        featured_image: PORTFOLIO_IMAGES.project12,
        description: "Compact yet stylish city apartment",
        area: "900 sq ft",
        year: "2022",
        details: "Maximizing space in a compact footprint. Clever storage solutions, multi-functional furniture, and a light color scheme make this apartment feel spacious and airy despite its size.",
        images: [PORTFOLIO_IMAGES.project12, PORTFOLIO_IMAGES.project5, PORTFOLIO_IMAGES.project2]
    }
];
