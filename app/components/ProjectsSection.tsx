"use client";

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import {
  HeartPulse,
  Star,
} from "lucide-react";
import { FaExpand, FaGithub } from "react-icons/fa";
import { AdditionalProjectIcon } from "./AdditionalProjectIcons";
import type { AdditionalProjectIconVariant } from "./AdditionalProjectIcons";
import DrowsyEyeIcon from "./DrowsyEyeIcon";
import FadeInSection from "./FadeInSection";
import ProjectModal, { type ProjectModalData } from "./ProjectModal";
import SectionHeading from "./SectionHeading";
import StatusBadge from "./StatusBadge";
import {
  FILTERS,
  emitProjectsFilter,
  getProjectsFilter,
  subscribeToProjectsFilter,
  type Filter,
  type Tag,
} from "./projectsFilterBus";
import {
  FEATURED_PROJECT_DOM_IDS,
  emitProjectsFocus,
  isProjectNavId,
  scrollToProjectsFocus,
  subscribeToProjectsFocus,
  type ProjectNavId,
} from "./projectsFocusBus";
import {
  DRAKE_TIME_SERIES_MEDIA,
  HEART_STROKE_RISK_PREDICTION_MEDIA,
  HINDSIGHT_MEDIA,
  JOB_MARKET_ANALYTICS_DASHBOARD_MEDIA,
  MOVIE_REVIEWS_ANALYSIS_MEDIA,
  NBA_PLAYER_PREDICTION_MEDIA,
  NBA_SALARY_ANALYSIS_MEDIA,
  SF_RESTAURANT_SAFETY_MAP_MEDIA,
  SIX_DEGREES_KEVIN_BACON_MEDIA,
  SOCIOECONOMIC_CRIME_RATES_MEDIA,
  SOLSTICE_MEDIA,
  STOCK_TRADING_ALGORITHM_MEDIA,
  WINE_QUALITY_CLASSIFICATION_MEDIA,
  type ProjectMediaSlide,
} from "../lib/projectImages";

type FeaturedProjectIconVariant = "eye" | "bars" | "heart" | "ratingDots";

type ProjectMediaFields = {
  imageSrc?: string;
  imageAlt?: string;
  demoHref?: string;
  /** Modal-only screenshots; card front always uses the icon fallback. */
  media?: ProjectMediaSlide[];
  liveDemo?: "drowsy-driver";
};

type FeaturedProject = ProjectMediaFields & {
  title: string;
  description: string;
  tech: string;
  githubHref: string;
  iconVariant: FeaturedProjectIconVariant;
  gradient: string;
  award?: string;
  tags: Tag[];
};

type AdditionalProject = ProjectMediaFields & {
  name: string;
  description: string;
  /** Modal-only bullets; card front still uses `description`. */
  details?: string[];
  tech: string;
  tags: Tag[];
  githubHref?: string;
  status?: string;
  iconVariant: AdditionalProjectIconVariant;
  /** Seconds; used to desync paired icons (trending / basketball). */
  iconAnimationDelay?: number;
  gradient: string;
};

const featuredProjects: FeaturedProject[] = [
  {
    title: "SF Restaurant Safety Map",
    description:
      "Full-stack map of 20,000+ health inspections across 7,700+ San Francisco restaurants from the DataSF feed, with a Python ETL pipeline into SQLite, a Flask REST API, and a React + Mapbox frontend for search, filters, and inspection details.",
    tech: "Python, SQL, Flask, React, Mapbox, ETL, Docker, SQLite",
    githubHref: "https://github.com/royho1/sf-restaurant-safety-map",
    iconVariant: "ratingDots",
    gradient:
      "from-teal-100 via-white to-cyan-100 dark:from-teal-900 dark:via-teal-950 dark:to-cyan-900",
    tags: ["Python", "SQL", "Data Visualization"],
    media: SF_RESTAURANT_SAFETY_MAP_MEDIA,
  },
  {
    title: "Job Market Analytics Dashboard",
    description:
      "Group capstone dashboard analyzing 23,000+ job posting records, deduplicated to 6,800+ unique postings from 2,300+ companies. Owned the JobSpy and Selenium scrapers and a TF-IDF resume matching engine.",
    tech: "Python, Flask, scikit-learn, TF-IDF, Selenium, JobSpy",
    githubHref: "https://github.com/royho1/job-market-analysis-dashboard",
    iconVariant: "bars",
    gradient:
      "from-emerald-100 via-white to-sky-100 dark:from-emerald-900 dark:via-emerald-950 dark:to-sky-900",
    tags: ["Python", "NLP", "Data Visualization", "Machine Learning"],
    media: JOB_MARKET_ANALYTICS_DASHBOARD_MEDIA,
  },
  {
    title: "Drowsy Driver Detection",
    description:
      "Built a real-time drowsiness detection system using dlib facial landmarks and Eye Aspect Ratio thresholding, with an OpenCV pipeline and a pygame audio alert. Open this card to try a browser version of the same EAR alert loop.",
    tech: "Python, OpenCV, dlib, scipy, pygame",
    githubHref: "https://github.com/royho1/drowsy-driver-detection",
    iconVariant: "eye",
    gradient:
      "from-sky-100 via-white to-cyan-100 dark:from-sky-900 dark:via-sky-950 dark:to-cyan-900",
    award: "Award Winner: Best Execution",
    tags: ["Python", "Machine Learning"],
    liveDemo: "drowsy-driver",
  },
];

const additionalProjects: AdditionalProject[] = [
  {
    name: "Hindsight",
    description:
      "A private personal timeline that puts journals, health notes, relationships, jobs, and places on one month-by-month view, with a cause graph, trend lines, and repeating-pattern views. Currently in active development.",
    details: [
      "Building a private personal timeline that puts journals, health notes, relationships, jobs, and places on one month-by-month view, with a cause graph, trend lines, and repeating-pattern views of the same data.",
      "Designing a four-table Postgres model and FastAPI readers so every cause arrow stays tied to a quote and a month, and an Ask page answers with citations and gaps instead of verdicts.",
      "Shipping a Next.js app with a journal review loop: writing an entry, accepting or rejecting what was extracted, and keeping the graph in sync, all local-first, so personal and medical data never leave the machine.",
    ],
    tech: "Python, FastAPI, PostgreSQL, Next.js, D3.js",
    tags: ["Python", "SQL", "Data Visualization"],
    status: "In Progress",
    iconVariant: "hindsight",
    gradient:
      "from-[#E6F2FC] via-white to-[#F5F8FA] dark:from-sky-900 dark:via-sky-950 dark:to-slate-900",
    media: HINDSIGHT_MEDIA,
  },
  {
    name: "Solstice",
    description:
      "Sneaker resale analytics tool that identifies shoes from photos, grades condition, and tracks resale market prices over time. Currently in design and early build.",
    tech: "Python, FastAPI, PostgreSQL, React, TypeScript",
    tags: ["Python", "SQL", "Machine Learning"],
    iconVariant: "solstice",
    gradient:
      "from-orange-100 via-white to-amber-100 dark:from-orange-900 dark:via-orange-950 dark:to-amber-900",
    media: SOLSTICE_MEDIA,
  },
  {
    name: "Heart Stroke Risk Prediction",
    description:
      "Machine learning model to predict stroke risk from healthcare data, with preprocessing, training, and an interactive Streamlit app.",
    tech: "Python, scikit-learn, Streamlit",
    tags: ["Python", "Machine Learning"],
    githubHref: "https://github.com/royho1/heart-stroke-risk-prediction",
    iconVariant: "heart",
    gradient:
      "from-rose-100 via-white to-orange-100 dark:from-rose-900 dark:via-rose-950 dark:to-orange-900",
    media: HEART_STROKE_RISK_PREDICTION_MEDIA,
  },
  {
    name: "Portuguese Wine Type and Quality Prediction",
    description:
      "Classified red vs. white wines at 98.3% accuracy and predicted quality ratings using logistic regression, LDA, MANOVA, and PCA on chemical properties.",
    tech: "R, tidyverse, caret, PCA",
    tags: ["R", "Machine Learning"],
    githubHref: "https://github.com/royho1/wine-quality-classification",
    iconVariant: "wine",
    iconAnimationDelay: 0.85,
    gradient:
      "from-purple-100 via-white to-rose-100 dark:from-purple-900 dark:via-purple-950 dark:to-rose-900",
    media: WINE_QUALITY_CLASSIFICATION_MEDIA,
  },
  {
    name: "Stock Trading Algorithm",
    description:
      "Built a multi-factor stock screening model with NLP sentiment analysis (FinBERT), supervised classification, and an automated daily ETL pipeline delivering real-time investment signals.",
    tech: "Python, scikit-learn, NLP, ETL",
    tags: ["Python", "NLP", "Machine Learning"],
    iconVariant: "trending",
    gradient:
      "from-emerald-100 via-white to-lime-100 dark:from-emerald-900 dark:via-emerald-950 dark:to-lime-900",
    media: STOCK_TRADING_ALGORITHM_MEDIA,
  },
  {
    name: "NBA Player Performance Prediction",
    description:
      "Predicted 5th-season NBA player performance using regression and classification models on historical stats and draft data.",
    tech: "Python, Random Forest, Gradient Boosting",
    tags: ["Python", "Machine Learning"],
    githubHref: "https://github.com/royho1/nba-player-prediction",
    iconVariant: "basketball",
    gradient:
      "from-orange-100 via-white to-amber-100 dark:from-orange-900 dark:via-orange-950 dark:to-amber-900",
    media: NBA_PLAYER_PREDICTION_MEDIA,
  },
  {
    name: "Analyzing Movie Reviews Across Genres",
    description:
      "Compared IMDb audience reviews against professional critic reviews across five genres. Built the critic rating extraction pipeline and fit a RoBERTa sentiment classifier that outperformed the VADER baseline.",
    tech: "Python, Selenium, VADER, RoBERTa",
    tags: ["Python", "NLP", "Machine Learning", "Data Visualization"],
    githubHref: "https://github.com/royho1/movie-reviews-analysis",
    iconVariant: "clapperboard",
    gradient:
      "from-slate-100 via-white to-sky-100 dark:from-slate-800 dark:via-slate-900 dark:to-sky-900",
    media: MOVIE_REVIEWS_ANALYSIS_MEDIA,
  },
  {
    name: "Drake Time Series Analysis",
    description:
      "Forecasted Drake's popularity trends using 14 years of Google Trends data with ARMA and ARIMA models.",
    tech: "R, forecast, ggplot2",
    tags: ["R", "Data Visualization"],
    githubHref: "https://github.com/royho1/drake-time-series-project",
    iconVariant: "trending",
    iconAnimationDelay: 0.5,
    gradient:
      "from-sky-100 via-white to-indigo-100 dark:from-sky-900 dark:via-sky-950 dark:to-indigo-900",
    media: DRAKE_TIME_SERIES_MEDIA,
  },
  {
    name: "NBA Player Salary Analysis",
    description:
      "Analyzed how direct stats (PPG, RPG, APG) vs. advanced metrics (PER, eFG%, Win Shares) predict NBA player salaries using linear regression.",
    tech: "R, tidyverse, ggplot2",
    tags: ["R", "Data Visualization", "Machine Learning"],
    githubHref: "https://github.com/royho1/nba-salary-analysis",
    iconVariant: "basketball",
    iconAnimationDelay: 0.3,
    gradient:
      "from-amber-100 via-white to-orange-100 dark:from-amber-900 dark:via-amber-950 dark:to-orange-900",
    media: NBA_SALARY_ANALYSIS_MEDIA,
  },
  {
    name: "Socioeconomic Predictors of Crime Rates",
    description:
      "Modeled the relationship between poverty, unemployment, and crime rates using multiple linear regression and model selection.",
    tech: "R, ANOVA, AIC/BIC",
    tags: ["R", "Data Visualization"],
    githubHref:
      "https://github.com/royho1/socioeconomic-predictors-of-crime-rates",
    iconVariant: "scale",
    gradient:
      "from-stone-100 via-white to-sky-100 dark:from-stone-800 dark:via-stone-900 dark:to-sky-900",
    media: SOCIOECONOMIC_CRIME_RATES_MEDIA,
  },
  {
    name: "Graph-Based Shortest Path Analysis (Six Degrees of Kevin Bacon)",
    description:
      "Built a graph traversal algorithm to compute degrees of separation between actors through shared movie appearances.",
    tech: "Python, BFS, Graph Algorithms",
    tags: ["Python"],
    githubHref: "https://github.com/royho1/six-degrees-kevin-bacon",
    iconVariant: "network",
    gradient:
      "from-cyan-100 via-white to-teal-100 dark:from-cyan-900 dark:via-cyan-950 dark:to-teal-900",
    media: SIX_DEGREES_KEVIN_BACON_MEDIA,
  },
];

function RatingDotsIcon({ size = "lg" }: { size?: "sm" | "lg" | "xl" }) {
  const prefersReducedMotion = useReducedMotion();
  const dot = size === "xl" ? "h-7 w-7" : size === "lg" ? "h-5 w-5" : "h-3 w-3";
  const gap = size === "xl" ? "gap-3.5" : size === "lg" ? "gap-2.5" : "gap-1.5";
  const lift = size === "xl" ? -12 : size === "lg" ? -9 : -5;
  const box = size === "xl" ? "h-20" : size === "lg" ? "h-14" : "h-9";
  const colors = [
    "bg-green-500 dark:bg-green-400",
    "bg-yellow-400 dark:bg-yellow-300",
    "bg-red-500 dark:bg-red-400",
  ];

  return (
    <div
      className={`flex items-center justify-center ${gap} ${box}`}
      aria-hidden
    >
      {colors.map((c, i) =>
        prefersReducedMotion ? (
          <span
            key={c}
            className={`block shrink-0 rounded-full ${dot} ${c}`}
          />
        ) : (
          <motion.span
            key={c}
            className={`block shrink-0 rounded-full ${dot} ${c}`}
            animate={{ y: [0, lift, 0], scale: [1, 1.1, 1] }}
            transition={{
              duration: 1.4,
              ease: "easeInOut",
              repeat: Infinity,
              repeatDelay: 0.6,
              delay: i * 0.2,
            }}
          />
        )
      )}
    </div>
  );
}

function FeaturedProjectIcon({
  variant,
  size = "lg",
}: {
  variant: FeaturedProjectIconVariant;
  size?: "sm" | "lg" | "xl";
}) {
  const iconClass =
    size === "xl" ? "h-20 w-20" : size === "lg" ? "h-14 w-14" : "h-9 w-9";
  const barsBox =
    size === "xl" ? "h-20 w-20" : size === "lg" ? "h-14 w-14" : "h-9 w-9";
  const barWide = size === "xl" ? "w-3.5" : size === "lg" ? "w-3" : "w-2";
  const barShort =
    size === "xl" ? "h-8" : size === "lg" ? "h-6" : "h-4";
  const barTall =
    size === "xl" ? "h-16" : size === "lg" ? "h-12" : "h-8";
  const barMid =
    size === "xl" ? "h-12" : size === "lg" ? "h-9" : "h-6";

  if (variant === "bars") {
    return (
      <div
        className={`flex items-end justify-center gap-1 text-sky-600 dark:text-sky-400 ${barsBox}`}
        aria-hidden
      >
        <span
          className={`origin-bottom rounded-sm bg-current animate-bar-grow-1 ${barShort} ${barWide}`}
        />
        <span
          className={`origin-bottom rounded-sm bg-current animate-bar-grow-2 ${barTall} ${barWide}`}
        />
        <span
          className={`origin-bottom rounded-sm bg-current animate-bar-grow-3 ${barMid} ${barWide}`}
        />
      </div>
    );
  }

  if (variant === "heart") {
    return (
      <HeartPulse
        className={`${iconClass} origin-center text-rose-600 animate-heartbeat dark:text-rose-400`}
        strokeWidth={1.75}
        aria-hidden
      />
    );
  }

  if (variant === "ratingDots") {
    return <RatingDotsIcon size={size} />;
  }

  return <DrowsyEyeIcon />;
}

function ProjectCardMedia({
  gradient,
  fallback,
  size,
}: {
  gradient: string;
  fallback: ReactNode;
  size: "featured" | "additional";
}) {
  const heightClass = size === "featured" ? "h-44" : "h-28";

  return (
    <div
      className={`relative flex w-full items-center justify-center overflow-hidden bg-gradient-to-br ${gradient} ${heightClass}`}
    >
      {fallback}
    </div>
  );
}

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 14, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.35, ease: "easeOut" },
  },
  exit: {
    opacity: 0,
    y: -8,
    scale: 0.98,
    transition: { duration: 0.2, ease: "easeIn" },
  },
};

/** Shared card chrome: lift + accent border on hover; lift off under reduced motion. */
const PROJECT_CARD_SURFACE =
  "cursor-pointer border border-sky-200 shadow-sm shadow-sky-900/10 ring-1 ring-sky-200/90 transition-[border-color,box-shadow] duration-200 hover:border-hero-accent/40 hover:shadow-md hover:shadow-sky-900/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:border-slate-700 dark:shadow-black/40 dark:ring-slate-700/50 dark:hover:border-hero-accent/40 dark:hover:shadow-black/60";

const VIEW_PROJECT_LINK =
  "inline-flex items-center gap-1.5 font-medium text-hero-accent underline decoration-transparent underline-offset-4 transition-[text-decoration-color] duration-150 ease-out group-hover:decoration-current group-focus-visible:decoration-current";

const VIEW_PROJECT_ICON =
  "transition-transform duration-150 ease-out group-hover:scale-110 group-focus-visible:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-focus-visible:scale-100";

function projectMatches(tags: readonly Tag[], filter: Filter): boolean {
  if (filter === "All") return true;
  return tags.includes(filter);
}

type GalleryItem = {
  id: string;
  modal: ProjectModalData;
  fallback: ReactNode;
};

function featuredToGalleryItem(project: FeaturedProject): GalleryItem {
  return {
    id: project.title,
    modal: {
      title: project.title,
      description: project.description,
      tech: project.tech,
      githubHref: project.githubHref,
      demoHref: project.demoHref,
      imageSrc: project.imageSrc,
      imageAlt: project.imageAlt,
      media: project.media,
      liveDemo: project.liveDemo,
      award: project.award,
    },
    fallback: <FeaturedProjectIcon variant={project.iconVariant} size="lg" />,
  };
}

type FeaturedProjectCardProps = {
  project: FeaturedProject;
  galleryIndex: number;
  onOpen: (galleryIndex: number) => void;
  cardHoverLift: { y: number; transition: { duration: number; ease: "easeOut" } } | undefined;
  className?: string;
};

function FeaturedProjectCard({
  project,
  galleryIndex,
  onOpen,
  cardHoverLift,
  className = "",
}: FeaturedProjectCardProps) {
  const domId =
    FEATURED_PROJECT_DOM_IDS[
      project.title as keyof typeof FEATURED_PROJECT_DOM_IDS
    ];

  return (
    <motion.button
      id={domId}
      type="button"
      layout
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      whileHover={cardHoverLift}
      tabIndex={0}
      onClick={() => {
        if (galleryIndex < 0) return;
        onOpen(galleryIndex);
      }}
      aria-label={`Open ${project.title} details`}
      className={`group relative flex h-full w-full scroll-mt-28 flex-col overflow-hidden rounded-xl bg-white p-0 text-left font-inherit dark:bg-slate-800/70 ${PROJECT_CARD_SURFACE} ${className}`.trim()}
    >
      {project.award && (
        <span className="pointer-events-none absolute bottom-3 right-3 z-10 inline-flex items-center gap-1 rounded-full border border-amber-300 bg-amber-50/95 px-2 py-0.5 text-[10px] font-semibold text-amber-800 shadow-sm shadow-amber-900/10 backdrop-blur-sm dark:border-amber-400/40 dark:bg-amber-500/10 dark:text-amber-200">
          <Star
            className="h-3 w-3 fill-amber-400 text-amber-500"
            aria-hidden
          />
          {project.award}
        </span>
      )}

      <ProjectCardMedia
        gradient={project.gradient}
        fallback={
          <FeaturedProjectIcon
            variant={project.iconVariant}
            size="lg"
          />
        }
        size="featured"
      />

      <div className="flex flex-1 flex-col p-5 md:p-6">
        <h3 className="text-lg font-semibold text-sky-950 dark:text-sky-100">
          {project.title}
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {project.description}
        </p>
        <p className="pointer-events-none mt-4 text-xs text-slate-500 dark:text-slate-400">
          {project.tech}
        </p>
        <span className={`mt-5 text-sm ${VIEW_PROJECT_LINK}`}>
          View project
          <FaExpand
            className={`h-4 w-4 ${VIEW_PROJECT_ICON}`}
            aria-hidden
          />
        </span>
      </div>
    </motion.button>
  );
}

function additionalToGalleryItem(project: AdditionalProject): GalleryItem {
  return {
    id: project.name,
    modal: {
      title: project.name,
      description: project.description,
      details: project.details,
      tech: project.tech,
      githubHref: project.githubHref,
      demoHref: project.demoHref,
      imageSrc: project.imageSrc,
      imageAlt: project.imageAlt,
      media: project.media,
      liveDemo: project.liveDemo,
      status: project.status,
    },
    fallback: (
      <AdditionalProjectIcon
        variant={project.iconVariant}
        size="lg"
        animationDelay={project.iconAnimationDelay}
      />
    ),
  };
}

export default function ProjectsSection() {
  const prefersReducedMotion = useReducedMotion();
  const [filter, setFilter] = useState<Filter>("All");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const cardHoverLift = prefersReducedMotion
    ? undefined
    : { y: -4, transition: { duration: 0.2, ease: "easeOut" as const } };

  // Hydrate from the shared bus (incl. sessionStorage) then stay in sync with
  // NavBar / other dispatchers. Avoid reading storage in useState to prevent
  // SSR/client hydration mismatches.
  useEffect(() => {
    setFilter(getProjectsFilter());
    return subscribeToProjectsFilter(setFilter);
  }, []);

  // When the nav asks to focus a featured project, ensure the skill filter is
  // All (so the card is mounted) then scroll/focus once the node exists.
  useEffect(() => {
    const focusTarget = (focusId: ProjectNavId | null) => {
      if (focusId == null) return;
      setFilter("All");
      emitProjectsFilter("All");
      scrollToProjectsFocus(focusId);
    };

    const unsub = subscribeToProjectsFocus(focusTarget);

    const hashId =
      typeof window !== "undefined"
        ? window.location.hash.replace(/^#/, "")
        : "";
    // Only restore a dropdown highlight for a specific featured project hash.
    // Bare #projects should not pre-select "View all".
    if (isProjectNavId(hashId) && hashId !== "projects") {
      emitProjectsFocus(hashId);
    }

    return unsub;
  }, []);

  const closeModal = useCallback(() => setSelectedIndex(null), []);

  const applyFilter = (next: Filter) => {
    setFilter(next);
    emitProjectsFilter(next);
    setSelectedIndex(null);
  };

  const visibleFeatured = useMemo(
    () => featuredProjects.filter((p) => projectMatches(p.tags, filter)),
    [filter],
  );
  const visibleAdditional = useMemo(
    () => additionalProjects.filter((p) => projectMatches(p.tags, filter)),
    [filter],
  );

  const gallery = useMemo<GalleryItem[]>(
    () => [
      ...visibleFeatured.map(featuredToGalleryItem),
      ...visibleAdditional.map(additionalToGalleryItem),
    ],
    [visibleFeatured, visibleAdditional],
  );

  const selected =
    selectedIndex != null ? (gallery[selectedIndex] ?? null) : null;

  const showPrev = useCallback(() => {
    setSelectedIndex((index) => {
      if (index == null || gallery.length === 0) return index;
      return (index - 1 + gallery.length) % gallery.length;
    });
  }, [gallery.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((index) => {
      if (index == null || gallery.length === 0) return index;
      return (index + 1) % gallery.length;
    });
  }, [gallery.length]);

  const hasAnyResults =
    visibleFeatured.length > 0 || visibleAdditional.length > 0;

  return (
    <>
    <FadeInSection
      as="section"
      id="projects"
      className="scroll-mt-28 border-t border-sky-200/80 bg-white dark:border-slate-800 dark:bg-slate-950"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-6xl px-6 py-14 md:px-8 md:py-28">
        <SectionHeading
          id="projects-heading"
          trailing={
            <a
              href="https://github.com/royho1"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Roy Ho GitHub profile"
              className="cursor-pointer text-slate-500 transition-[color,transform] duration-200 hover:-translate-y-0.5 hover:text-sky-900 dark:text-slate-400 dark:hover:text-sky-300"
            >
              <FaGithub
                className="h-7 w-7 text-[#181717] dark:text-white"
                aria-hidden
              />
            </a>
          }
        >
          Featured Projects
        </SectionHeading>

        <div
          role="tablist"
          aria-label="Filter projects by topic"
          className="mx-auto mt-6 flex max-w-3xl flex-wrap items-center justify-center gap-2 md:mt-8 sm:gap-3"
        >
          {FILTERS.map((option) => {
            const isActive = option === filter;
            return (
              <button
                key={option}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-pressed={isActive}
                onClick={() => applyFilter(option)}
                className={`min-h-9 cursor-pointer rounded-full border px-3.5 py-2 text-xs font-medium transition-all duration-200 ease-out sm:py-1.5 sm:text-sm ${
                  isActive
                    ? "border-sky-600 bg-sky-600 text-white shadow-sm shadow-sky-600/30 hover:-translate-y-0.5 hover:bg-sky-700 dark:border-sky-400 dark:bg-sky-500 dark:shadow-sky-950/40 dark:hover:bg-sky-400"
                    : "border-sky-200 bg-white text-slate-600 hover:-translate-y-0.5 hover:border-sky-300 hover:bg-sky-50 hover:text-sky-900 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:border-slate-600 dark:hover:bg-slate-700 dark:hover:text-sky-200"
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:mt-12 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleFeatured.map((project) => {
              const galleryIndex = gallery.findIndex(
                (item) => item.id === project.title,
              );

              return (
                <FeaturedProjectCard
                  key={project.title}
                  project={project}
                  galleryIndex={galleryIndex}
                  onOpen={setSelectedIndex}
                  cardHoverLift={cardHoverLift}
                />
              );
            })}
          </AnimatePresence>
        </div>

        <div className="mt-12 md:mt-16">
          <SectionHeading
            id="additional-projects"
            as="h3"
            className="scroll-mt-28"
            trailing={
              <a
                href="https://github.com/royho1"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Roy Ho GitHub profile"
                className="cursor-pointer text-slate-500 transition-[color,transform] duration-200 hover:-translate-y-0.5 hover:text-sky-900 dark:text-slate-400 dark:hover:text-sky-300"
              >
                <FaGithub
                  className="h-6 w-6 text-[#181717] dark:text-white"
                  aria-hidden
                />
              </a>
            }
          >
            Additional Projects
          </SectionHeading>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <AnimatePresence mode="popLayout">
              {visibleAdditional.map((project) => {
                const fallback = (
                  <AdditionalProjectIcon
                    variant={project.iconVariant}
                    size="sm"
                    animationDelay={project.iconAnimationDelay}
                  />
                );
                const galleryIndex = gallery.findIndex(
                  (item) => item.id === project.name,
                );

                return (
                  <motion.button
                    key={project.name}
                    type="button"
                    layout
                    variants={cardVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    whileHover={cardHoverLift}
                    onClick={() => {
                      if (galleryIndex < 0) return;
                      setSelectedIndex(galleryIndex);
                    }}
                    aria-label={`Open ${project.name} details`}
                    className={`group relative flex h-full w-full flex-col overflow-hidden rounded-lg bg-sky-50/90 p-0 text-left font-inherit dark:bg-slate-800/70 ${PROJECT_CARD_SURFACE}`}
                  >
                    {project.status && (
                      <StatusBadge className="pointer-events-none absolute bottom-3 right-3 z-10">
                        {project.status}
                      </StatusBadge>
                    )}

                    <ProjectCardMedia
                      gradient={project.gradient}
                      fallback={fallback}
                      size="additional"
                    />

                    <div className="flex flex-1 flex-col p-4">
                      <h4 className="text-sm font-semibold leading-snug text-sky-950 dark:text-sky-100">
                        {project.name}
                      </h4>
                      <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {project.description}
                      </p>
                      <p className="pointer-events-none mt-3 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {project.tech}
                      </p>
                      <div className="mt-3 flex min-h-[1.25rem] items-center">
                        <span className={`text-[11px] ${VIEW_PROJECT_LINK}`}>
                          View project
                          <FaExpand
                            className={`h-3 w-3 ${VIEW_PROJECT_ICON}`}
                            aria-hidden
                          />
                        </span>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {!hasAnyResults && (
          <p className="mt-10 text-center text-sm text-slate-500 dark:text-slate-400">
            No projects match this filter yet.
          </p>
        )}
      </div>
    </FadeInSection>

    <ProjectModal
      project={selected?.modal ?? null}
      onClose={closeModal}
      fallback={selected?.fallback ?? null}
      onPrev={showPrev}
      onNext={showNext}
      position={selectedIndex != null ? selectedIndex + 1 : undefined}
      total={gallery.length}
    />
    </>
  );
}
