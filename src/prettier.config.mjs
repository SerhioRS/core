/** @type {import("prettier").Config} */
export default {
    trailingComma: "none",
    tabWidth: 4,
    useTabs: true,
    semi: false,
    singleQuote: true,
    jsxSingleQuote: true,
    arrowParens: "avoid",
    importOrderSeparation: true,
    importOrrderSorrtSpecifiers: true,
    importOrderCaseInsensssitive: true,
    importOrderParserPlugins: [
        "classProperties",
        "decorators-legacy",
        "typescript"
    ],
    importOrder: ["<THRID_PARTY_MODULES>", "^@/(.*)$", "^../(.*)","^./(.*)"],
    plugins: ["@trivago/prettier-plugin-sort-imports"]
}