/* empty css                                 */
import { d as createAstro, c as createComponent, r as renderComponent, a as renderTemplate, m as maybeRenderHead, b as addAttribute } from '../chunks/astro/server_BBvmlm-B.mjs';
import 'kleur/colors';
import 'html-escaper';
import { $ as $$BaseLayout } from '../chunks/BaseLayout_BbDuRHUK.mjs';
export { renderers } from '../renderers.mjs';

const $$Astro = createAstro("https://sha-abhishek.github.io");
const $$Index = createComponent(async ($$result, $$props, $$slots) => {
  const Astro2 = $$result.createAstro($$Astro, $$props, $$slots);
  Astro2.self = $$Index;
  const posts = await Astro2.glob(/* #__PURE__ */ Object.assign({}), () => "../blog/*.mdx");
  const sortedPosts = posts.sort(
    (a, b) => new Date(b.frontmatter.pubDate).valueOf() - new Date(a.frontmatter.pubDate).valueOf()
  );
  return renderTemplate`${renderComponent($$result, "BaseLayout", $$BaseLayout, { "title": "Blog - Your Name" }, { "default": async ($$result2) => renderTemplate` ${maybeRenderHead()}<section class="py-20"> <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"> <h1 class="text-4xl font-bold text-center mb-12">Blog & Tutorials</h1> <div class="space-y-8"> ${sortedPosts.map((post) => renderTemplate`<article class="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-lg"> <h2 class="text-2xl font-semibold mb-3"> <a${addAttribute(post.url, "href")} class="hover:text-blue-600 dark:hover:text-blue-400 transition-colors"> ${post.frontmatter.title} </a> </h2> <div class="text-gray-600 dark:text-gray-400 text-sm mb-3"> ${new Date(post.frontmatter.pubDate).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  })} </div> <p class="text-gray-700 dark:text-gray-300 mb-4"> ${post.frontmatter.description} </p> <div class="flex flex-wrap gap-2 mb-4"> ${post.frontmatter.tags?.map((tag) => renderTemplate`<span class="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm rounded"> ${tag} </span>`)} </div> <a${addAttribute(post.url, "href")} class="text-blue-600 hover:underline">
Read more →
</a> </article>`)} </div> </div> </section> ` })}`;
}, "/home/df/sha-abhishek.github.io/src/pages/blog/index.astro", void 0);

const $$file = "/home/df/sha-abhishek.github.io/src/pages/blog/index.astro";
const $$url = "/blog";

const _page = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: $$Index,
  file: $$file,
  url: $$url
}, Symbol.toStringTag, { value: 'Module' }));

const page = () => _page;

export { page };
