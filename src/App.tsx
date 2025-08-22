import { useState, type ComponentType, type SVGProps } from "react";
import {
  Code,
  Github,
  ExternalLink,
  Star,
  Sparkles,
  Zap,
  Flame,
  Heart,
  Trophy,
  Copy
} from "lucide-react";

type Resource = {
  id: number;
  name: string;
  rating: number;
  category: string;
  description: string;
  technologies: string[];
  features: string[];
  url: string;
  repoName?: string; // Optional for resources without a GitHub repo
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  color: string;
};

const resources: Resource[] = [
  {
    id: 1,
    name: "Reui",
    rating: 8,
    category: "Foundation & Blocks",
    description: "Basic-side library with clean base components and UI sections. Features standard Shadcn UI components with variations, a powerful data grid, and charts with Stripe-like design.",
    technologies: ["Tailwind CSS", "React", "Next.js", "Radix UI", "Shadcn UI", "Framer Motion", "TanStack Table"],
    features: [
      "Standard Shadcn UI components with variations",
      "Powerful data grid component",
      "Charts component with Stripe-like design",
      "UI blocks (statistic cards, line charts, area charts)",
      "Rapid development (weekly updates)"
    ],
    url: "https://reui.dev",
    repoName: "https://github.com/paularmstrong/reui",
    icon: Code,
    color: "from-blue-500 to-cyan-500"
  },
  {
    id: 2,
    name: "Tail Arc",
    rating: 9,
    category: "Complete Sections",
    description: "Provides complete, full-on sections for modern websites. Features responsive designs with impressive animations and two themes: Dusk and Mist.",
    technologies: ["Shadcn UI", "Framer Motion"],
    features: [
      "Responsive and beautiful designs",
      "Hero sections with dynamic animations",
      "Logo cloud sections with hover animations",
      "Clean signup sections",
      "Bento grid component",
      "Two themes: Dusk (animated) and Mist (simple)"
    ],
    url: "https://tailarc.com",
    repoName: "tailarc/tailarc",
    icon: Sparkles,
    color: "from-purple-500 to-pink-500"
  },
  {
    id: 3,
    name: "Motion Primitives",
    rating: 7,
    category: "Animation Focused",
    description: "Powerful library built on Framer Motion, emphasizing smooth and fluid animations for all components. Includes Mac-like Dock and spotlight effects.",
    technologies: ["Framer Motion", "Shadcn UI"],
    features: [
      "Smooth animations on all components",
      "Mac-like Dock component",
      "Spotlight hover effect",
      "Animated toolbar with search bar",
      "Scroll progress component",
      "Simple yet effective code"
    ],
    url: "https://motion-primitives.com/docs",
    repoName: "https://github.com/ibelick/motion-primitives",
    icon: Zap,
    color: "from-green-500 to-teal-500"
  },
  {
    id: 4,
    name: "Coconut UI",
    rating: 9,
    category: "Animated Components",
    description: "Extensively uses Framer Motion for exceptionally smooth animations. Offers a wide array of high-quality components including bento grids and AI input selectors.",
    technologies: ["Tailwind CSS", "Framer Motion", "Shadcn UI", "Next.js", "React"],
    features: [
      "Beautiful initial page refresh animation",
      "Action search bar with animations",
      "Animated bento grid cards",
      "Currency transfer component",
      "Modern file upload with animations",
      "AI input selector (better than ChatGPT's)",
      "Unique buttons (hold, social, command)"
    ],
    url: "https://lib.haxe.org/p/coconut.ui",
    repoName: "https://github.com/MVCoconut/coconut.ui/",
    icon: Heart,
    color: "from-orange-500 to-red-500"
  },
  {
    id: 5,
    name: "Smooth UI",
    rating: 8,
    category: "Fluid Animations",
    description: "Entirely dedicated to smoothness with fluid animations on all components. Features expandable cards and a theme selector for easy customization.",
    technologies: ["Framer Motion", "Shadcn UI"],
    features: [
      "Consistent smooth animations",
      "Theme selector for color schemes",
      "Slide to power off button",
      "Dynamic island component",
      "Expandable cards with beautiful animations",
      "Job listing and AI input components",
      "Clean code with helpful comments"
    ],
    url: "https://smoothui.dev",
    repoName: "https://github.com/educlopez/smoothui",
    icon: Flame,
    color: "from-indigo-500 to-purple-500"
  },
  {
    id: 6,
    name: "Cult UI",
    rating: 8,
    category: "Component Variety",
    description: "Powerful library with a large variety of components. Features include feature carousel, popover forms, and YouTube video player, though design consistency varies.",
    technologies: ["Shadcn UI", "Framer Motion"],
    features: [
      "Feature carousel with smooth updates",
      "Intro disclosure component",
      "Popover form with smooth animation",
      "YouTube video player component",
      "Dynamic island component",
      "Tweet grid for SaaS validation",
      "Visually appealing card components"
    ],
    url: "https://www.cult-ui.com/",
    repoName: "https://github.com/nolly-studio/cult-ui",
    icon: Trophy,
    color: "from-pink-500 to-rose-500"
  },
  {
    id: 7,
    name: "Pattern Craft",
    rating: 10,
    category: "Modern Backgrounds & Gradients Library",
    description: `The provided text outlines Pattern Craft, a resource offering a wide variety of modern background patterns and gradients. This platform allows users to easily copy and integrate CSS and Tailwind code for these design elements into their projects. Over 100 patterns are available, including various radial gradients, glow effects, grid designs, and textured backgrounds. Users can preview patterns live and choose from numerous options like "Teal Glow", "Paper Texture", and "Circuit Board - Dark", all provided 100% free of charge.`,
    technologies: ["Tailwind CSS", "Shadcn UI"],
    features: [
      "Over 120 professional backgrounds",
      "Easy copy of Tailwind CSS classes",
      "Includes JSX and comments",
      "Categorized for easy navigation",
      "Instant preview of patterns",
      "Supports dark mode",
      "Free to use with open-source license"
    ],
    url: "https://patterncraft.fun",
    repoName: "https://github.com/megh-bari/pattern-craft",
    icon: Copy,
    color: "from-emerald-500 to-teal-500"
  },
  {
    id: 8,
    name: "Shadcn UI",
    rating: 10,
    category: "Shadcn UI",
    description: "**shadcn/ui** is presented not as a traditional component library, but as a robust platform for building one, offering a collection of **beautifully-designed, accessible components** and a **code distribution system**. Unlike conventional libraries where customization often involves workarounds, shadcn/ui provides **direct access to the component code**, enabling developers to fully customize and extend functionality to fit their unique design systems. Its foundation rests on principles of **open code, composability, efficient distribution via a CLI and flat-file schema, beautiful defaults**, and being **AI-ready**, facilitating understanding and generation by large language models. The platform supports various frameworks like Next.js and Vite, and offers a wide array of UI components from buttons to data tables.",
    technologies: ["Tailwind CSS", "Shadcn UI", "Next.js", "Vite", "Radix UI"],
    features: [
      "Beautifully-designed, accessible components",
      "Direct access to component code for full customization",
      "Composability and efficient distribution via CLI",
      "Flat-file schema for easy integration",
      "AI-ready for enhanced development with LLMs",
      "Supports multiple frameworks (Next.js, Vite, etc.)",
      "Wide array of UI components from buttons to data tables"
    ],
    url: "https://ui.shadcn.com/docs",
    repoName: "https://github.com/shadcn-ui/ui",
    icon: Copy,
    color: "from-emerald-500 to-teal-500"
  },
  {
    id: 9,
    name: "Next.js Documentation",
    rating: 10,
    category: "Documentation",
    description: "This documentation introduces **Next.js**, a **React framework** designed for building **full-stack web applications**. It emphasizes how Next.js simplifies development by automatically configuring underlying tools, allowing developers to concentrate on product creation. The guide outlines its structure, including **Getting Started, Guides, and API Reference**, and highlights the existence of two distinct routers: the **newer App Router**, which leverages **React canary releases** and advanced features, and the **original Pages Router**, which uses the project's installed React version. To effectively utilize the documentation, users should possess foundational knowledge of **HTML, CSS, JavaScript, and React**.",
    technologies: ["React", "Next.js", "Tailwind CSS", "Shadcn UI", "Framer Motion"],
    features: [
      "Comprehensive guides for Next.js",
      "API reference for advanced features",
      "Introduction to App Router and Pages Router",
      "Focus on full-stack web application development",
      "Automatic configuration of underlying tools",
      "Emphasis on React canary releases and advanced features"
    ],
    url: "https://nextjs.org/docs",
    repoName: "https://github.com/vercel/next.js",
    icon: Code,
    color: "from-blue-600 to-purple-600"
  }
];


export default function App() {
  const [activeTab, setActiveTab] = useState<string>('all');
  const [selectedResource, setSelectedResource] = useState<Resource | null>(null);

  const categories = ['all', ...new Set(resources.map(r => r.category))];

  const filteredResources = activeTab === 'all'
    ? resources
    : resources.filter(r => r.category === activeTab);

  // Handle GitHub resource opening
    const handleGithub = (r: Resource) => {
    const repo = (r.repoName || '').trim();
    if (repo) {
      const repoUrl = repo.startsWith('http') ? repo : `https://github.com/${repo}`;
      window.open(repoUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    // fallback: open the site if no repoName
    if (r.url) window.open(r.url, '_blank', 'noopener,noreferrer');
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Next-Gen Web Development
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"> Resources</span>
            </h1>
            <p className="text-xl text-slate-300 mb-8 max-w-3xl mx-auto">
              Discover seven powerful, open-source tools built on Shadcn UI and beyond,
              featuring beautiful animations, complete UI sections, and stunning backgrounds.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-slate-400">
              <span className="flex items-center gap-1">
                <Code className="w-4 h-4" />
                React & Next.js
              </span>
              <span className="flex items-center gap-1">
                <Sparkles className="w-4 h-4" />
                Framer Motion
              </span>
              <span className="flex items-center gap-1">
                <Zap className="w-4 h-4" />
                Tailwind CSS
              </span>
              <span className="flex items-center gap-1">
                <Heart className="w-4 h-4" />
                Free & Open Source
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Category Filter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveTab(category)}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-200 ${activeTab === category
                ? 'bg-white !text-slate-900 shadow-lg transform scale-105'
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600 hover:text-white'
                }`}
            >
              {category === 'all' ? 'All Resources' : category}
            </button>
          ))}
        </div>
      </div>

      {/* Resources Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredResources.map((resource) => {
            const Icon = resource.icon;
            return (
              <div
                key={resource.id}
                className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700 hover:border-slate-600 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-2xl"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${resource.color} flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>

                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-white">{resource.name}</h3>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <span className="text-sm text-slate-300">{resource.rating}/10</span>
                  </div>
                </div>

                <p className="text-slate-400 text-sm mb-4">{resource.category}</p>

                <p className="text-slate-300 mb-4 text-sm leading-relaxed">{resource.description}</p>

                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-slate-200 mb-2">Key Features:</h4>
                  <ul className="text-sm text-slate-400 space-y-1">
                    {resource.features.slice(0, 3).map((feature, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <div className="w-1 h-1 bg-slate-400 rounded-full mt-2 flex-shrink-0"></div>
                        {feature}
                      </li>
                    ))}
                    {resource.features.length > 3 && (
                      <li className="text-blue-400 cursor-pointer hover:text-blue-300 text-xs"
                        onClick={() => setSelectedResource(resource)}>
                        +{resource.features.length - 3} more features
                      </li>
                    )}
                  </ul>
                </div>

                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-slate-200 mb-2">Technologies:</h4>
                  <div className="flex flex-wrap gap-1">
                    {resource.technologies.slice(0, 3).map((tech, index) => (
                      <span key={index} className="text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded">
                        {tech}
                      </span>
                    ))}
                    {resource.technologies.length > 3 && (
                      <span className="text-xs text-slate-500 px-2 py-1">
                        +{resource.technologies.length - 3}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex gap-3">
                  <a
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Visit Site"
                    aria-label="Visit Site"
                    className="flex-1 bg-gradient-to-r from-blue-800 to-purple-900 text-white hover:text-white px-4 py-2 rounded-lg text-sm font-medium hover:from-blue-900 hover:to-purple-800 transition-all duration-200 flex items-center justify-center gap-2 shadow-sm"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Visit Site
                  </a>
                  <button
                    type="button"
                    onClick={() => handleGithub(resource)}
                    title={`${resource.name} on GitHub`}
                    aria-label={`${resource.name} on GitHub`}
                    className="px-3 py-2 border border-slate-600 text-slate-200 rounded-lg hover:bg-slate-700 hover:text-white transition-all duration-200 flex items-center justify-center"
                  >
                    <Github className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Feature Modal */}
      {selectedResource && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-800 rounded-2xl p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg bg-gradient-to-r ${selectedResource.color} flex items-center justify-center`}>
                  <selectedResource.icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-white">{selectedResource.name}</h2>
                  <p className="text-slate-400">{selectedResource.category}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedResource(null)}
                className="text-slate-400 hover:text-white text-2xl"
              >
                ×
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">Description</h3>
                <p className="text-slate-300">{selectedResource.description}</p>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-3">All Features</h3>
                <ul className="space-y-2">
                  {selectedResource.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3 text-slate-300">
                      <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${selectedResource.color} mt-2 flex-shrink-0`}></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-white mb-3">Technologies</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedResource.technologies.map((tech, index) => (
                    <span key={index} className={`text-sm bg-gradient-to-r ${selectedResource.color} text-white px-3 py-1 rounded-lg`}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <a
                  href={selectedResource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:from-blue-500 hover:to-purple-500 transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  Visit Website
                </a>
                <button
                  onClick={() => setSelectedResource(null)}
                  className="px-6 py-3 border border-slate-600 text-slate-300 rounded-lg hover:bg-slate-700 transition-all duration-200"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="border-t border-slate-700 bg-slate-800/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p className="text-slate-400 mb-2">
              All resources are open-source and free to use. Perfect for building modern, beautiful websites.
            </p>
            <p className="text-sm text-slate-500">
              Built with React, Tailwind CSS, and Shadcn UI components. Enhanced with Framer Motion animations.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}