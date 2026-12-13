export type ProjectImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export type Project = {
  slug: string;
  title: string;
  area: string;
  role: string;
  tools: string;
  contribution?: string;
  summary: string;
  outcome: string;
  problem: string;
  decision: string;
  checks: string;
  verificationExample?: string;
  verificationImages?: (ProjectImage & { title: string })[];
  limits: string;
  image: ProjectImage;
  source?: {
    repository: string;
    release?: string;
  };
};

export const projects: Project[] = [
  {
    slug: "financial-risk",
    title: "Financial Risk & Scenario Analytics",
    area: "Financial analytics",
    role: "Independent educational project",
    tools: "Python · PostgreSQL · Tableau · Power BI",
    contribution: "I built this independent educational project with Codex assistance.",
    summary: "Compare how changes in revenue and borrowing rates affect pre-tax profit across a fictional portfolio.",
    outcome: "Two calculation paths reconcile the same 36 company-months.",
    problem: "A dashboard can present a number convincingly even when the calculation behind it is wrong. This project uses fictional company financials to make scenario assumptions and results easy to check.",
    decision: "Python calculates each scenario with Decimal and PostgreSQL independently calculates it with numeric values. The export is reconciled before it feeds the browser and BI reports. A single calculation would have been simpler, but it would have provided less evidence that the model behaved as intended.",
    checks: "The baseline and three scenarios cover 36 company-months. The checks compare the independent results row by row and verify that the reports use the same saved snapshot.",
    verificationExample: "For Fictional A in June 2025, the combined scenario produces a pre-tax loss of S$6,311.61. The Tableau dashboard and PostgreSQL export agree on that result.",
    verificationImages: [
      {
        title: "Tableau Desktop dashboard",
        src: "/images/financial-risk-tableau.png",
        width: 2556,
        height: 1694,
        alt: "Tableau dashboard with a monthly pre-tax profit chart and profit changes by scenario and company.",
        caption: "Tableau Desktop shows monthly profit and how each scenario affects all three fictional companies.",
      },
      {
        title: "Power BI Desktop report",
        src: "/images/financial-risk-power-bi.png",
        width: 2063,
        height: 1330,
        alt: "Power BI report with monthly pre-tax profit, a chart of revenue and interest effects, and a table of scenario totals.",
        caption: "Power BI Desktop breaks out the revenue and interest effects and shows exact totals for each scenario.",
      },
    ],
    limits: "The model is an educational simulation. The companies are fictional, and the results depend on the revenue and rate assumptions supplied to the model.",
    image: {
      src: "/images/financial-risk.png",
      width: 2880,
      height: 2308,
      alt: "Financial dashboard showing baseline and combined-shock profit totals, a monthly trend chart, and a scenario comparison.",
      caption: "The v1.6.2 browser dashboard shows how the combined revenue and rate shock changes pre-tax profit in the synthetic portfolio.",
    },
    source: {
      repository: "https://github.com/Brandon-JWK/financial-risk-analytics",
      release: "https://github.com/Brandon-JWK/financial-risk-analytics/releases/latest",
    },
  },
  {
    slug: "expense-management",
    title: "Expense Management Web App",
    area: "Budgeting and data",
    role: "School group project followed by a portfolio revamp",
    tools: "JavaScript · Express · Prisma · Playwright",
    contribution: "My contributions to the group project included budget calculations and screens, category rules, and automated checks. I worked on some files with teammates.",
    summary: "Track SGD spending, see what remains in a budget, and open the transactions behind a total.",
    outcome: "A budget can be traced to its individual expenses.",
    problem: "A budget balance is easier to understand when you can see exactly which expenses count towards it. The portfolio revamp focused on budgets, categories, and the expense list.",
    decision: "The budget cards and their transaction drill-down use the same calculations and date rules. An offline demo lets someone try the core flow with fictional data before setting up an account.",
    checks: "Browser checks covered dated transactions, budget boundaries, and consistency between the summary and the transactions that contributed to it.",
    limits: "The follow-up covers a subset of the original product. The demo records are fictional, and its amount totals are illustrative.",
    image: {
      src: "/images/expense-management.png",
      width: 2880,
      height: 2040,
      alt: "Expense overview with SGD totals, a spending category breakdown, and a budget summary.",
      caption: "The demo overview brings together spend by category, recent transactions, and the remaining budget using fictional expenses.",
    },
    source: {
      repository: "https://github.com/Brandon-JWK/expense-management-web-app",
      release: "https://github.com/Brandon-JWK/expense-management-web-app/releases/tag/v1.1.0",
    },
  },
  {
    slug: "silver-care",
    title: "Silver Care",
    area: "Java web application",
    role: "Two-person school project followed by a portfolio revamp",
    tools: "Java 21 · JSP · Tomcat · MySQL",
    contribution: "In the two-person coursework project, I contributed changes to the cart, checkout, promotions, and admin views.",
    summary: "Make cart, checkout, and booking confirmation easier to follow for clients booking a visit.",
    outcome: "Repeat Pay Later requests preserve a single confirmed booking.",
    problem: "Clients need to know what they will pay, whether a visit has been booked, and how to recover if their details cannot be saved.",
    decision: "The cart, checkout, and confirmation share a visual hierarchy. The Pay Later flow keeps the stored price and booking state together in one transaction and uses the existing order result when a confirmation is retried.",
    checks: "The isolated run covered invalid input, storage failure, retry, and booking totals. Browser checks used fictional records to compare the booking flow across viewport widths.",
    limits: "The rehearsal covered the Pay Later path with fictional records. Live card payments were outside its scope.",
    image: {
      src: "/images/silver-care.png",
      width: 2880,
      height: 1946,
      alt: "Silver Care checkout showing the appointment form and an itemised home-visit fee.",
      caption: "The checkout pairs appointment details with an itemised fee so a client can review the total before booking.",
    },
    source: {
      repository: "https://github.com/Brandon-JWK/silver-care",
      release: "https://github.com/Brandon-JWK/silver-care/releases/tag/v1.2.0",
    },
  },
  {
    slug: "e-commerce-inventory",
    title: "E-Commerce & Inventory Management",
    area: "Database systems",
    role: "Database Systems school project followed by a portfolio revamp",
    tools: "Express · Prisma · PostgreSQL",
    summary: "Make checkout report which products were ordered and which are still in the cart.",
    outcome: "Two shoppers competing for the last unit produce one order line.",
    problem: "The original checkout could place some lines and leave the rest in the cart, while the app presented a generic success message. Shoppers needed a confirmation they could reconcile with the order and remaining cart.",
    decision: "The revamp reads the order result returned by PostgreSQL and keeps the shopper on a summary that shows how to recover. Checkout requests for the same cart are serialized before deducting stock. Keeping partial fulfilment preserves the school project's shopping flow.",
    checks: "Tests compared the response and saved database rows for a mixed cart, a retry that placed nothing, two buyers competing for the last unit, and repeat submissions from one cart. Edge checked checkout at five widths.",
    limits: "The tests used fictional stock in an isolated database. They cover checkout and its inventory effects, including the last available unit.",
    image: {
      src: "/images/checkout.png",
      width: 2880,
      height: 1440,
      alt: "Inventory checkout with an estimated cart total of $74 and a Place order button.",
      caption: "Checkout shows an estimated total and explains that stock will be checked when the order is submitted.",
    },
    source: {
      repository: "https://github.com/Brandon-JWK/dbs-assignment-Brandon-JWK",
      release: "https://github.com/Brandon-JWK/dbs-assignment-Brandon-JWK/releases/tag/v1.0.0",
    },
  },
  {
    slug: "library-management",
    title: "Intelligent Library Management",
    area: "Desktop software",
    role: "Java school project followed by a portfolio revamp",
    tools: "Java 21 · Swing · Local text files",
    summary: "Use one catalogue matching rule for search, availability, duplicate checks, and deletion.",
    outcome: "A single lookup rule survives saving and reopening the catalogue.",
    problem: "The library originally used different matching rules for an interactive search and a file lookup. Two spellings could resolve to the same entry during search and still be treated as separate when added.",
    decision: "The follow-up gives search, duplicate detection, availability, and deletion the same comparison. It keeps the original array structure and preserves the recorded identifier spelling in saved files.",
    checks: "Ten checks with fictional books covered missing matches, duplicate rejection, availability changes, saving and reopening the catalogue, and deletion.",
    limits: "Lookup still scans the array in order. Existing imports with ambiguous duplicate entries need reconciliation before changing their loan records.",
    image: {
      src: "/images/library-management.png",
      width: 1672,
      height: 926,
      alt: "Java desktop library app showing a catalogue match and availability for the fictional book Fixture Atlas.",
      caption: "A search opens a fictional book record and shows its availability alongside the borrowing controls.",
    },
  },
];

export const githubProfile = "https://github.com/Brandon-JWK";
