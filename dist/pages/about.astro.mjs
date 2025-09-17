/* empty css                                 */
import { c as createComponent, r as renderComponent, a as renderTemplate, m as maybeRenderHead, b as addAttribute } from '../chunks/astro/server_BBvmlm-B.mjs';
import 'kleur/colors';
import 'html-escaper';
import { $ as $$BaseLayout } from '../chunks/BaseLayout_BbDuRHUK.mjs';
import { E as EDUCATION, S as SITE_CONFIG } from '../chunks/config_Bp_1mez6.mjs';
export { renderers } from '../renderers.mjs';

const $$About = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "About - Your Name" }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="py-20"> <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"> <div class="grid md:grid-cols-3 gap-12"> <div class="md:col-span-2"> <h1 class="text-4xl font-bold mb-8">About Me</h1> <div class="prose prose-lg dark:prose-invert max-w-none"> <p>
I'm a 4th year PhD student in Computer Science, specializing in robot learning. 
              My research focuses on developing efficient algorithms that enable robots to learn 
              complex behaviors through interaction with their environment.
</p> <p>
Currently, I'm working on [specific research area] under the supervision of 
              [Advisor Name]. My work has been published in top-tier conferences including 
              [Conference Names].
</p> <p>
When I'm not in the lab, I enjoy [hobbies/interests]. I'm also passionate about 
              science communication and regularly write tutorials on robot learning concepts.
</p> </div> <div class="mt-12"> <h2 class="text-2xl font-bold mb-6">Education</h2> <div class="space-y-6"> ${EDUCATION.map((edu) => renderTemplate`<div class="border-l-4 border-blue-600 pl-4"> <h3 class="text-lg font-semibold">${edu.degree}</h3> <p class="text-gray-600 dark:text-gray-400">${edu.institution}</p> <p class="text-sm text-gray-500">${edu.period}</p> ${edu.focus && renderTemplate`<p class="text-sm mt-1"><strong>Focus:</strong> ${edu.focus}</p>`} </div>`)} </div> </div> </div> <div> <img src="/images/profile.jpg" alt="Your Name" class="rounded-lg shadow-lg mb-8"> <div class="space-y-4"> <a${addAttribute(`mailto:${SITE_CONFIG.email}`, "href")} class="flex items-center space-x-2 text-blue-600 hover:underline"> <span>Email</span> </a> <a${addAttribute(SITE_CONFIG.github, "href")} class="flex items-center space-x-2 text-blue-600 hover:underline"> <span>GitHub</span> </a> <a${addAttribute(SITE_CONFIG.scholar, "href")} class="flex items-center space-x-2 text-blue-600 hover:underline"> <span>Google Scholar</span> </a> </div> </div> </div> </div> </section> ` })}`;
}, "/home/df/sha-abhishek.github.io/src/pages/about.astro", void 0);

const $$file = "/home/df/sha-abhishek.github.io/src/pages/about.astro";
const $$url = "/about";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$About,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
