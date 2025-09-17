/* empty css                                 */
import { c as createComponent, r as renderComponent, a as renderTemplate, m as maybeRenderHead } from '../chunks/astro/server_BBvmlm-B.mjs';
import 'kleur/colors';
import 'html-escaper';
import { $ as $$BaseLayout } from '../chunks/BaseLayout_BbDuRHUK.mjs';
import { E as EDUCATION, P as PUBLICATIONS } from '../chunks/config_Bp_1mez6.mjs';
export { renderers } from '../renderers.mjs';

const $$Cv = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "CV - Your Name" }, { "default": ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="py-20"> <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"> <div class="flex justify-between items-center mb-12"> <h1 class="text-4xl font-bold">Curriculum Vitae</h1> <a href="/cv.pdf" class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors">
Download PDF
</a> </div> <!-- Education --> <section class="mb-12"> <h2 class="text-2xl font-bold mb-6 border-b border-gray-300 pb-2">Education</h2> <div class="space-y-6"> ${EDUCATION.map((edu) => renderTemplate`<div> <h3 class="text-lg font-semibold">${edu.degree}</h3> <p class="text-gray-600 dark:text-gray-400">${edu.institution}, ${edu.period}</p> ${edu.focus && renderTemplate`<p class="text-sm mt-1"><strong>Focus:</strong> ${edu.focus}</p>`} </div>`)} </div> </section> <!-- Publications --> <section class="mb-12"> <h2 class="text-2xl font-bold mb-6 border-b border-gray-300 pb-2">Publications</h2> <div class="space-y-4"> ${PUBLICATIONS.map((pub, index) => renderTemplate`<div class="pl-4 border-l-2 border-blue-200"> <p class="font-medium">[${index + 1}] ${pub.title}</p> <p class="text-gray-600 dark:text-gray-400 text-sm"> ${pub.authors.join(", ")}. <em>${pub.venue}</em>, ${pub.year}.
</p> </div>`)} </div> </section> <!-- Skills --> <section class="mb-12"> <h2 class="text-2xl font-bold mb-6 border-b border-gray-300 pb-2">Technical Skills</h2> <div class="grid md:grid-cols-2 gap-6"> <div> <h3 class="font-semibold mb-2">Programming Languages</h3> <p class="text-gray-600 dark:text-gray-400">Python, C++, MATLAB, JavaScript</p> </div> <div> <h3 class="font-semibold mb-2">Frameworks & Libraries</h3> <p class="text-gray-600 dark:text-gray-400">PyTorch, TensorFlow, ROS, OpenCV</p> </div> <div> <h3 class="font-semibold mb-2">Tools & Platforms</h3> <p class="text-gray-600 dark:text-gray-400">Git, Docker, Linux, AWS</p> </div> <div> <h3 class="font-semibold mb-2">Specializations</h3> <p class="text-gray-600 dark:text-gray-400">Robot Learning, RL, Computer Vision</p> </div> </div> </section> </div> </section> ` })}`;
}, "/home/df/sha-abhishek.github.io/src/pages/cv.astro", void 0);

const $$file = "/home/df/sha-abhishek.github.io/src/pages/cv.astro";
const $$url = "/cv";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Cv,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
