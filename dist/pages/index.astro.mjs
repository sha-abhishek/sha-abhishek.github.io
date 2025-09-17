/* empty css                                 */
import { c as createComponent, r as renderComponent, a as renderTemplate, m as maybeRenderHead, b as addAttribute } from '../chunks/astro/server_BBvmlm-B.mjs';
import 'kleur/colors';
import 'html-escaper';
import { $ as $$BaseLayout } from '../chunks/BaseLayout_BbDuRHUK.mjs';
import { a as PROJECTS, S as SITE_CONFIG } from '../chunks/config_Bp_1mez6.mjs';
export { renderers } from '../renderers.mjs';

const $$Index = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": SITE_CONFIG.title }, { "default": ($$result2) => renderTemplate`  ${maybeRenderHead()}<section class="py-20 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-800 dark:to-gray-900"> <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"> <div class="text-center"> <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
Hi, I'm <span class="text-blue-600 dark:text-blue-400">Your Name</span> </h1> <p class="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
PhD Student in Robot Learning at University Name. I work on making robots learn efficiently 
          through reinforcement learning and imitation learning.
</p> <div class="flex justify-center space-x-4"> <a href="/research" class="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
View Research
</a> <a href="/cv" class="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors">
Download CV
</a> </div> </div> </div> </section>  <section class="py-20"> <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"> <h2 class="text-3xl font-bold text-center mb-12">Featured Research</h2> <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8"> ${PROJECTS.slice(0, 3).map((project) => renderTemplate`<div class="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden"> <img${addAttribute(project.image, "src")}${addAttribute(project.title, "alt")} class="w-full h-48 object-cover"> <div class="p-6"> <h3 class="text-xl font-semibold mb-3">${project.title}</h3> <p class="text-gray-600 dark:text-gray-400 mb-4">${project.description}</p> <div class="flex flex-wrap gap-2 mb-4"> ${project.tech.map((tech) => renderTemplate`<span class="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm rounded"> ${tech} </span>`)} </div> <a${addAttribute(project.github, "href")} class="text-blue-600 hover:underline">View Project →</a> </div> </div>`)} </div> </div> </section> ` })}`;
}, "/home/df/sha-abhishek.github.io/src/pages/index.astro", void 0);

const $$file = "/home/df/sha-abhishek.github.io/src/pages/index.astro";
const $$url = "";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
