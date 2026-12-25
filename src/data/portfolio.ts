// Work shown in the home page carousel and on /portfolio, in display order.
// Images are in public/portfolio, with -sm and -lg versions made by scripts/convert-portfolio.mjs.

export type PortfolioProject = {
  name: string;
  category: string;
  image: string;
  url?: string;
  description?: string;
};

export const PORTFOLIO: PortfolioProject[] = [
  {
    name: "First Class Agency",
    category: "TikTok Creator Network",
    image: "/portfolio/first-class-agency.png",
    url: "https://firstclassagencytiktok.com",
    description: "TikTok Creator Network Agency offering expert management and daily coaching.",
  },
  {
    name: "TikUp",
    category: "TikTok Live Toolkit",
    image: "/portfolio/tikup.png",
    url: "https://tikup.xyz",
    description: "Comprehensive TikTok live streaming toolkit integrated with TikTok APIs to help creators thrive.",
  },
  {
    name: "Bricks",
    category: "Construction SaaS",
    image: "/portfolio/bricks.png",
    url: "https://bricks.it.com",
    description: "Construction recruitment, payroll and HR app utilising latest advancements in technology.",
  },
  {
    name: "Oak Shore",
    category: "Hospitality",
    image: "/portfolio/oak-shore.png",
    url: "https://oakshore.homes",
    description: "Boutique lakeside retreat website showcasing availability, tranquil getaways and bookings.",
  },
  {
    name: "Last Chad Standing",
    category: "Web3 Game",
    image: "/portfolio/last-chad-standing.png",
    url: "https://lastchadstanding.com",
    description: "Competitive elimination platform where players battle and only the strongest survive.",
  },
  {
    name: "Holder Chat",
    category: "Token-Gated Chat",
    image: "/portfolio/holder-chat.png",
    url: "https://holder.chat",
    description: "Token-gated chat platform for crypto holders and communities to connect securely.",
  },
  {
    name: "SEC Digital",
    category: "Crime Registry",
    image: "/portfolio/sec-digital.png",
    url: "https://sec.digital",
    description: "Decentralized crime registry for recording, verifying, and surfacing community-reported incidents.",
  },
  {
    name: "DeLabs UK",
    category: "Software Studio",
    image: "/portfolio/delabs-uk.png",
    url: "https://delabs.co.uk",
    description: "UK-registered software consultancy delivering bespoke products and scalable web platforms.",
  },
  {
    name: "The Ponzi",
    category: "Satirical Media",
    image: "/portfolio/the-ponzi.png",
    url: "https://theponzi.lol",
    description: "Satirical AI news platform and community building onchain experiences.",
  },
  {
    name: "DHBScan",
    category: "Token Analytics",
    image: "/portfolio/dhbscan.png",
    url: "https://dhbscan.com",
    description: "Token analytics dashboard with revenue sharing, buyback tracking, and supply data.",
  },
  {
    name: "DHB Docs",
    category: "Documentation",
    image: "/portfolio/dhb-docs.png",
    url: "https://docs.dhb.gg",
    description: "Technical documentation hub for DeHub products, token utilities and ecosystem guidance.",
  },
  {
    name: "Arvox Agency",
    category: "Web3 Agency",
    image: "/portfolio/arvox-agency.png",
    url: "https://arvox.agency",
    description: "Web3 talent agency connecting brands with creators, communities, and onchain growth.",
  },
  {
    name: "DeHub Network",
    category: "Web3 Platform",
    image: "/portfolio/dehub-network.png",
    url: "https://dehub.net",
    description: "Web3 ecosystem platform connecting creators, communities and decentralised products.",
  },
  {
    name: "DeHub",
    category: "Social App",
    image: "/portfolio/dehub.png",
    url: "https://dehub.io",
    description: "Full stack app, large scale YouTube and X alternative packed with features.",
  },
  {
    name: "Highwood Village",
    category: "Berkeley Group",
    image: "/portfolio/highwood-village.png",
    url: "https://www.berkeleygroup.co.uk/developments/west-sussex/horsham/highwood-village",
    description: "Secured exclusive suppliers list and provided all agency freelancers to Highwood.",
  },
  {
    name: "Bupa Care",
    category: "Healthcare",
    image: "/portfolio/bupa-care.png",
    url: "https://www.bupa.co.uk/care-services/care-homes/ashley-park-surrey",
    description: "Bupa care home website featuring Ashley Park Care Home with care advisor guidance and location details.",
  },
  {
    name: "P&G",
    category: "Consumer Goods",
    image: "/portfolio/pg.png",
    url: "https://pg.com",
    description: "Procter & Gamble — global consumer goods leader, named #1 Most Innovative in Household Products.",
  },
  {
    name: "Compass Group",
    category: "Food Services",
    image: "/portfolio/compass-group.png",
    url: "https://compass-group.com",
    description: "Compass Group — global leader in contract food service and support services.",
  },
  {
    name: "Sodexo",
    category: "Food Services",
    image: "/portfolio/sodexo.png",
    url: "https://sodexo.com",
    description: "Sodexo — global leader in sustainable catering and value experiences.",
  },
  {
    name: "Aramark",
    category: "Food Services",
    image: "/portfolio/aramark.png",
    url: "https://aramark.com",
    description: "Aramark — global provider of food, facilities, and uniform services.",
  },
  {
    name: "Anchor",
    category: "Housing & Care",
    image: "/portfolio/anchor.png",
    url: "https://anchor.org.uk",
    description: "Anchor — England's largest provider of specialist housing and care for people in later life.",
  },
  {
    name: "Greene King",
    category: "Hospitality",
    image: "/portfolio/greene-king.png",
    url: "https://greeneking.co.uk",
    description: "Greene King — UK's leading pub company and brewer.",
  },
  {
    name: "Life Brownie",
    category: "Artisan Brownies",
    image: "/portfolio/life-brownie.png",
    url: "https://lifebrownie.com",
    description: "Life Brownie — artisan brownie brand with signature tins including The Trifecta, Blonde Bombshell and The Original.",
  },
  {
    name: "DMB Scaffolding",
    category: "Scaffolding",
    image: "/portfolio/dmb-scaffolding.png",
    url: "https://dmbscaffoldingltd.com",
  },
  {
    name: "Set In Stone Southern",
    category: "Tiling Services",
    image: "/portfolio/set-in-stone.png",
    url: "https://setinstonesouthern.pixcellor.com",
    description: "Expert tiling services for businesses and homeowners across the South Coast and UK.",
  },
  {
    name: "Stoningale's",
    category: "Artisan E-commerce",
    image: "/portfolio/annas-bees.png",
    url: "https://stoningales.com",
    description: "Natural artisan honey and beeswax from hand-tended hives in wildflower meadows.",
  },
  {
    name: "Wayne Sherlock Plastering",
    category: "Trades",
    image: "/portfolio/wayne-sherlock.png",
    url: "https://waynesherlock.pixcellor.com",
    description: "Plastering contractor site for Anglesey, Gwynedd & North Wales — all building work undertaken.",
  },
];
