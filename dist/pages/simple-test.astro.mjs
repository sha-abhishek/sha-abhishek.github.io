/* empty css                                 */
import { c as createComponent, e as renderHead, a as renderTemplate } from '../chunks/astro/server_BBvmlm-B.mjs';
import 'kleur/colors';
import 'html-escaper';
import 'clsx';
export { renderers } from '../renderers.mjs';

const $$SimpleTest = createComponent(($$result, $$props, $$slots) => {
  return renderTemplate`<html lang="en"> <head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Tailwind Test</title>${renderHead()}</head> <body class="bg-gray-100"> <div class="container mx-auto p-8"> <h1 class="text-4xl font-bold text-blue-600 mb-4">Tailwind CSS Test</h1> <p class="text-lg text-gray-700 bg-white p-4 rounded-lg shadow">
If you see this text styled with a white background, shadow, and proper colors, Tailwind is working!
</p> <div class="mt-6 grid grid-cols-3 gap-4"> <div class="bg-red-500 h-20 rounded"></div> <div class="bg-green-500 h-20 rounded"></div> <div class="bg-blue-500 h-20 rounded"></div> </div> </div> </body></html>`;
}, "/home/df/sha-abhishek.github.io/src/pages/simple-test.astro", void 0);

const $$file = "/home/df/sha-abhishek.github.io/src/pages/simple-test.astro";
const $$url = "/simple-test";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$SimpleTest,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
