import { defineConfig } from "fumadocs-mdx/config";

export default defineConfig({
  mdxOptions: {
    remarkStructureOptions: {
      // The live demos have no text: without this, search lists their tags ("<ReadAlong />").
      filterElement: (node) => node.name === "TypeTable",
    },
  },
});
