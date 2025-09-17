import { d as createAstro, c as createComponent, b as addAttribute, e as renderHead, f as renderSlot, a as renderTemplate } from './astro/server_BBvmlm-B.mjs';
import 'kleur/colors';
import 'html-escaper';
import 'clsx';
/* empty css                         */

const $$Astro = createAstro("https://sha-abhishek.github.io");
const $$BaseLayout = createComponent(($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$BaseLayout;
  const { title, description = "PhD Student in Robot Learning - Portfolio & Research" } = Astro2.props;
  return renderTemplate`<html lang="en"> <head><meta charset="UTF-8"><meta name="description"${addAttribute(description, "content")}><meta name="viewport" content="width=device-width, initial-scale=1.0"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><title>${title}</title><!-- Fonts --><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">${renderHead()}</head> <body class="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100"> <nav class="fixed top-0 w-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 z-50"> <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"> <div class="flex justify-between items-center py-4"> <a href="/" class="text-xl font-bold text-blue-600 dark:text-blue-400">Your Name</a> <div class="hidden md:flex space-x-8"> <a href="/" class="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Home</a> <a href="/about" class="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">About</a> <a href="/research" class="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Research</a> <a href="/blog" class="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Blog</a> <a href="/cv" class="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">CV</a> </div> </div> </div> </nav> <main class="pt-20"> ${renderSlot($$result, $$slots["default"])} </main> <footer class="bg-gray-50 dark:bg-gray-800 mt-20"> <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12"> <div class="text-center"> <p class="text-gray-600 dark:text-gray-400">
© 2025 Your Name. Built with Astro & hosted on GitHub Pages.
</p> </div> </div> </footer> </body></html>`;
}, "/home/df/sha-abhishek.github.io/src/layouts/BaseLayout.astro", void 0);

export { $$BaseLayout as $ };
