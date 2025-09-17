/* empty css                                 */
import { c as createComponent, r as renderComponent, a as renderTemplate, m as maybeRenderHead, b as addAttribute } from '../chunks/astro/server_BBvmlm-B.mjs';
import 'kleur/colors';
import 'html-escaper';
import { $ as $$BaseLayout } from '../chunks/BaseLayout_BbDuRHUK.mjs';
import { P as PUBLICATIONS, a as PROJECTS } from '../chunks/config_Bp_1mez6.mjs';
export { renderers } from '../renderers.mjs';

const $$Research = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Research - Your Name" }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="py-20"> <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"> <h1 class="text-4xl font-bold text-center mb-12">Research</h1> <!-- Research Overview --> <div class="mb-16"> <div class="bg-gray-50 dark:bg-gray-800 rounded-lg p-8"> <h2 class="text-2xl font-bold mb-4">Research Focus</h2> <p class="text-lg text-gray-600 dark:text-gray-300">
My research lies at the intersection of robot learning, reinforcement learning, and visual navigation. 
            I'm particularly interested in developing sample-efficient algorithms that enable robots to learn 
            complex manipulation tasks from minimal demonstrations.
</p> </div> </div> <!-- Publications --> <div class="mb-16"> <h2 class="text-3xl font-bold mb-8">Publications</h2> <div class="space-y-8"> ${PUBLICATIONS.map((pub) => renderTemplate`<div class="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg"> <h3 class="text-xl font-semibold mb-2">${pub.title}</h3> <p class="text-gray-600 dark:text-gray-400 mb-2"> ${pub.authors.join(", ")} • ${pub.venue} ${pub.year} </p> <p class="text-gray-700 dark:text-gray-300 mb-4">${pub.abstract}</p> <div class="flex space-x-4"> <a${addAttribute(pub.url, "href")} class="text-blue-600 hover:underline">Paper</a> <a${addAttribute(pub.pdf, "href")} class="text-blue-600 hover:underline">PDF</a> </div> </div>`)} </div> </div> <!-- Projects --> <div> <h2 class="text-3xl font-bold mb-8">Projects</h2> <div class="grid md:grid-cols-2 gap-8"> ${PROJECTS.map((project) => renderTemplate`<div class="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg"> <img${addAttribute(project.image, "src")}${addAttribute(project.title, "alt")} class="w-full h-48 object-cover"> <div class="p-6"> <h3 class="text-xl font-semibold mb-3">${project.title}</h3> <p class="text-gray-600 dark:text-gray-400 mb-4">${project.description}</p> <div class="flex flex-wrap gap-2 mb-4"> ${project.tech.map((tech) => renderTemplate`<span class="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm rounded"> ${tech} </span>`)} </div> <div class="flex space-x-4"> <a${addAttribute(project.github, "href")} class="text-blue-600 hover:underline">GitHub</a> ${project.demo && renderTemplate`<a${addAttribute(project.demo, "href")} class="text-blue-600 hover:underline">Demo</a>`} </div> </div> </div>`)} </div> </div> </div> </section> ` })}`;
}, "/home/df/sha-abhishek.github.io/src/pages/research.astro", void 0);

const $$file = "/home/df/sha-abhishek.github.io/src/pages/research.astro";
const $$url = "/research";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Research,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
