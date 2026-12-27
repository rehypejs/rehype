# rehype-stringify

[![Build][badge-build-image]][badge-build-url]
[![Coverage][badge-coverage-image]][badge-coverage-url]
[![Downloads][badge-downloads-image]][badge-downloads-url]
[![Size][badge-size-image]][badge-size-url]

**[rehype][github-rehype]** plugin to add support for serializing to HTML.

## Contents

* [What is this?](#what-is-this)
* [When should I use this?](#when-should-i-use-this)
* [Install](#install)
* [Use](#use)
* [API](#api)
  * [`unified().use(rehypeStringify[, options])`](#unifieduserehypestringify-options)
  * [`CharacterReferences`](#characterreferences)
  * [`Options`](#options)
* [Syntax](#syntax)
* [Syntax tree](#syntax-tree)
* [Compatibility](#compatibility)
* [Security](#security)
* [Contribute](#contribute)
* [Sponsor](#sponsor)
* [License](#license)

## What is this?

This package is a [unified][github-unified] ([rehype][github-rehype]) plugin
that defines how to take a syntax tree as input and turn it into
serialized HTML.
When it’s used,
HTML is serialized as the final result.

See [the monorepo readme][github-rehype]
for info on what the rehype ecosystem is.

## When should I use this?

This plugin adds support to unified for serializing HTML.
If you also need to parse HTML,
you can alternatively use [`rehype`][file-rehype-core],
which combines unified,
[`rehype-parse`][file-rehype-parse],
and this plugin.

When you are in a browser,
trust your content,
don’t need formatting options,
and value a smaller bundle size,
you can use [`rehype-dom-stringify`][github-rehype-dom-stringify] instead.

If you don’t use plugins and have access to a syntax tree,
you can directly use [`hast-util-to-html`][github-hast-util-to-html],
which is used inside this plugin.
rehype focusses on making it easier to transform content by abstracting such
internals away.

A different plugin,
[`rehype-format`][github-rehype-format],
improves the readability of HTML source code as it adds insignificant but
pretty whitespace between elements.
There is also the preset [`rehype-minify`][github-rehype-minify] for when you
want the inverse:
minified and mangled HTML.

## Install

This package is [ESM only][github-gist-esm].
In Node.js (version 16+),
install with [npm][npmjs-install]:

```sh
npm install rehype-stringify
```

In browsers with [`esm.sh`][esmsh]:

```html
<script type="module">
  import rehypeStringify from 'https://esm.sh/rehype-stringify@10?bundle'
</script>
```

## Use

Say we have the following module `example.js`:

```js
import remarkRehype from 'remark-rehype'
import rehypeStringify from 'rehype-stringify'
import remarkGfm from 'remark-gfm'
import remarkParse from 'remark-parse'
import {unified} from 'unified'

const file = await unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype)
  .use(rehypeStringify)
  .process('# Hi\n\n*Hello*, world!')

console.log(String(file))
```

…running that with `node example.js` yields:

```html
<h1>Hi</h1>
<p><em>Hello</em>, world!</p>
```

## API

This package exports no identifiers.
The default export is [`rehypeStringify`][api-rehype-stringify].
It exports the additional [TypeScript][] types
[`CharacterReferences`][api-character-references]
and
[`Options`][api-options].

### `unified().use(rehypeStringify[, options])`

Plugin to add support for serializing to HTML.

> 👉 **Note**: this is not an XML serializer.
> It supports SVG as embedded in HTML.
> It does not support the features available in XML.
> Use [`xast-util-to-xml`][github-xast-util-to-xml] to serialize XML.

###### Parameters

* `options` ([`Options`][api-options], optional)
  — configuration

###### Returns

Nothing (`undefined`).

### `CharacterReferences`

How to serialize character references (TypeScript type).

###### Fields

* `omitOptionalSemicolons` (`boolean`, default: `false`)
  — whether to omit semicolons when possible;
  this creates what HTML calls “parse errors” but is otherwise still valid
  HTML,
  so don’t use this except when building a minifier;
  omitting semicolons is possible for certain named and numeric references in
  some cases
* `useNamedReferences` (`boolean`, default: `false`)
  — prefer named character references (`&amp;`) where possible
* `useShortestReferences` (`boolean`, default: `false`)
  — prefer the shortest possible reference,
  if that results in less bytes;
  `useNamedReferences` can be omitted when using `useShortestReferences`

### `Options`

Configuration for [`rehypeStringify`][api-rehype-stringify]
(TypeScript type).

> ⚠️ **Danger**: only set `allowDangerousCharacters` and `allowDangerousHtml` if
> you completely trust the content.

> 👉 **Note**: `allowParseErrors`, `bogusComments`, `tightAttributes`,
> and `tightDoctype` intentionally create parse errors in markup
> (how parse errors are handled is well defined,
> so this works but isn’t pretty).

###### Fields

* `allowDangerousCharacters` (`boolean`, default: `false`)
  — do not encode some characters which cause XSS vulnerabilities in older
  browsers
* `allowDangerousHtml` (`boolean`, default: `false`)
  — allow [`Raw`][github-mdast-util-to-hast-raw] nodes and insert them as raw
  HTML;
  when `false`, `Raw` nodes are encoded
* `allowParseErrors` (`boolean`, default: `false`)
  — do not encode characters which cause parse errors
  (even though they work),
  to save bytes;
  not used in the SVG space
* `bogusComments` (`boolean`, default: `false`)
  — use “bogus comments” instead of comments to save bytes:
  `<?charlie>` instead of `<!--charlie-->`
* `characterReferences`
  ([`CharacterReferences`][api-character-references], optional)
  — configure how to serialize character references
* `closeEmptyElements` (`boolean`, default: `false`)
  — close SVG elements without any content with slash (`/`) on the opening
  tag instead of an end tag:
  `<circle />` instead of `<circle></circle>`;
  see `tightSelfClosing` to control whether a space is used before the slash;
  not used in the HTML space
* `closeSelfClosing` (`boolean`, default: `false`)
  — close self-closing nodes with an extra slash (`/`):
  `<img />` instead of `<img>`;
  see `tightSelfClosing` to control whether a space is used before the slash;
  not used in the SVG space
* `collapseEmptyAttributes` (`boolean`, default: `false`)
  — collapse empty attributes:
  get `class` instead of `class=""`;
  not used in the SVG space;
  boolean attributes (such as `hidden`) are always collapsed
* `omitOptionalTags` (`boolean`, default: `false`)
  — omit optional opening and closing tags;
  to illustrate,
  in `<ol><li>one</li><li>two</li></ol>`,
  both `</li>` closing tags can be omitted,
  the first because it’s followed by another `li`,
  the last because it’s followed by nothing;
  not used in the SVG space
* `preferUnquoted` (`boolean`, default: `false`)
  — leave attributes unquoted if that results in less bytes;
  not used in the SVG space
* `quote` (`'"'` or `"'"`, default: `'"'`)
  — preferred quote to use
* `quoteSmart` (`boolean`, default: `false`)
  — use the other quote if that results in less bytes
* `space` (`'html'` or `'svg'`, default: `'html'`)
  — which space the document is in;
  when an `<svg>` element is found in the HTML space,
  this package already automatically switches to and from the SVG space
* `tightAttributes` (`boolean`, default: `false`)
  — join attributes together, without whitespace, if possible:
  get `class="a b"title="c d"` instead of `class="a b" title="c d"` to save
  bytes;
  not used in the SVG space
* `tightCommaSeparatedLists` (`boolean`, default: `false`)
  — join known comma-separated attribute values with just a comma (`,`),
  instead of padding them on the right as well
  (`,␠`, where `␠` represents a space)
* `tightDoctype` (`boolean`, default: `false`)
  — drop unneeded spaces in doctypes:
  `<!doctypehtml>` instead of `<!doctype html>` to save bytes
* `tightSelfClosing` (`boolean`, default: `false`)
  — do not use an extra space when closing self-closing elements:
  `<img/>` instead of `<img />`;
  only used if `closeSelfClosing: true` or `closeEmptyElements: true`
* `upperDoctype` (`boolean`, default: `false`)
  — use a `<!DOCTYPE…` instead of `<!doctype…`;
  useless except for XHTML
* `voids` (`ReadonlyArray<string>`,
  default: [`html-void-elements`][github-html-void-elements])
  — tag names of elements to serialize without closing tag;
  not used in the SVG space

## Syntax

HTML is serialized according to WHATWG HTML (the living standard),
which is also followed by all browsers.

## Syntax tree

The syntax tree format used in rehype is [hast][github-hast].

## Compatibility

Projects maintained by the unified collective are compatible with maintained
versions of Node.js.

When we cut a new major release,
we drop support for unmaintained versions of Node.
This means we try to keep the current release line,
`rehype-stringify@10`,
compatible with Node.js 16.

## Security

As **rehype** works on HTML,
and improper use of HTML can open you up to a
[cross-site scripting (XSS)][wikipedia-xss] attack,
use of rehype can also be unsafe.
Use [`rehype-sanitize`][github-rehype-sanitize] to make the tree safe.

Use of rehype plugins could also open you up to other attacks.
Carefully assess each plugin and the risks involved in using them.

For info on how to submit a report,
see our [security policy][health-security].

## Contribute

See
[`contributing.md`][health-contributing]
in
[`rehypejs/.github`][health]
for ways to get started.
See [`support.md`][health-support] for ways to get help.

This project has a [code of conduct][health-coc].
By interacting with this repository,
organization,
or community you agree to abide by its terms.

## Sponsor

Support this effort and give back by sponsoring on [OpenCollective][]!

<table>
<tr valign="middle">
<td width="20%" align="center" rowspan="2" colspan="2">
  <a href="https://vercel.com">Vercel</a><br><br>
  <a href="https://vercel.com"><img src="https://avatars1.githubusercontent.com/u/14985020?s=256&v=4" width="128"></a>
</td>
<td width="20%" align="center" rowspan="2" colspan="2">
  <a href="https://www.gatsbyjs.com">Gatsby</a><br><br>
  <a href="https://www.gatsbyjs.com"><img src="https://avatars1.githubusercontent.com/u/12551863?s=256&v=4" width="128"></a>
</td>
<td width="20%" align="center" rowspan="2" colspan="2">
  <a href="https://motif.land">Motif</a><br><br>
  <a href="https://motif.land"><img src="https://avatars1.githubusercontent.com/u/74457950?s=256&v=4" width="128"></a>
</td>
<td width="20%" align="center" rowspan="2" colspan="2">
  <a href="https://www.hashicorp.com">HashiCorp</a><br><br>
  <a href="https://www.hashicorp.com"><img src="https://avatars1.githubusercontent.com/u/761456?s=256&v=4" width="128"></a>
</td>
<td width="20%" align="center" rowspan="2" colspan="2">
  <a href="https://www.gitbook.com">GitBook</a><br><br>
  <a href="https://www.gitbook.com"><img src="https://avatars1.githubusercontent.com/u/7111340?s=256&v=4" width="128"></a>
</td>
</tr>
<tr valign="middle"></tr>
<tr valign="middle">
<td width="20%" align="center" rowspan="2" colspan="2">
  <a href="https://americanexpress.io">American Express</a><br><br>
  <a href="https://americanexpress.io"><img src="https://avatars1.githubusercontent.com/u/3853301?s=256&v=4" width="128"></a>
</td>
<td width="20%" align="center" rowspan="2" colspan="2">
  <a href="https://www.netlify.com">Netlify</a><br><br>
  <!--OC has a sharper image-->
  <a href="https://www.netlify.com"><img src="https://images.opencollective.com/netlify/4087de2/logo/256.png" width="128"></a>
</td>
<td width="10%" align="center">
  <a href="https://themeisle.com">ThemeIsle</a><br><br>
  <a href="https://themeisle.com"><img src="https://avatars1.githubusercontent.com/u/58979018?s=128&v=4" width="64"></a>
</td>
<td width="10%" align="center">
  <a href="https://mochajs.org">Mocha</a><br><br>
  <a href="https://mochajs.org"><img src="https://avatars1.githubusercontent.com/u/8770005?s=128&v=4" width="64"></a>
</td>
<td width="10%" align="center">
  <a href="https://www.val.town">Val Town</a><br><br>
  <a href="https://www.val.town"><img src="https://avatars1.githubusercontent.com/u/114268765?s=128&v=4" width="64"></a>
</td>
<td width="10%" align="center">
  <a href="https://expo.dev">Expo</a><br><br>
  <a href="https://expo.dev"><img src="https://avatars1.githubusercontent.com/u/12504344?s=128&v=4" width="64"></a>
</td>
<td width="10%" align="center">
  <a href="https://markdown.space">Markdown Space</a><br><br>
  <a href="https://markdown.space"><img src="https://images.opencollective.com/markdown-space/e1038ed/logo/128.png" width="64"></a>
</td>
<td width="10%" align="center">
  <a href="https://mintlify.com">Mintlify</a><br><br>
  <a href="https://mintlify.com"><img src="https://avatars1.githubusercontent.com/u/93011474?s=128&v=4" width="64"></a>
</td>
</tr>
<tr valign="middle">
<td width="10%" align="center">
  <a href="https://gusto.com">Gusto</a><br><br>
  <a href="https://gusto.com"><img src="https://avatars1.githubusercontent.com/u/3697270?s=128&v=4" width="64"></a>
</td>
<td width="10%" align="center">
  Boost Note<br><br>
  <img src="https://images.opencollective.com/boosthub/6318083/logo/128.png" width="64">
</td>
<td width="10%" align="center">
  <a href="https://torutek.com">Torutek</a><br><br>
  <a href="https://torutek.com"><img src="https://images.opencollective.com/torutek/logo/128.png" width="64"></a>
</td>
<td width="10%" align="center">
  <a href="https://stackblitz.com">StackBlitz</a><br><br>
  <a href="https://stackblitz.com"><img src="https://avatars1.githubusercontent.com/u/28635252?s=128&v=4" width="64"></a>
</td>
<td width="10%" align="center">
  <a href="https://www.holloway.com">Holloway</a><br><br>
  <a href="https://www.holloway.com"><img src="https://avatars1.githubusercontent.com/u/35904294?s=128&v=4" width="64"></a>
</td>
<td width="10%" align="center">
  <a href="https://www.coinbase.com">Coinbase</a><br><br>
  <a href="https://www.coinbase.com"><img src="https://avatars1.githubusercontent.com/u/1885080?s=128&v=4" width="64"></a>
</td>
</tr>
<tr valign="middle">
<td width="100%" align="center" colspan="10">
  <br>
  <a href="https://opencollective.com/unified"><strong>You?</strong></a>
  <br><br>
</td>
</tr>
</table>

## License

[MIT][file-license] © [Titus Wormer][wooorm]

<!-- Definitions -->

[api-character-references]: #characterreferences

[api-options]: #options

[api-rehype-stringify]: #unifieduserehypestringify-options

[badge-build-image]: https://github.com/rehypejs/rehype/workflows/main/badge.svg

[badge-build-url]: https://github.com/rehypejs/rehype/actions

[badge-coverage-image]: https://img.shields.io/codecov/c/github/rehypejs/rehype.svg

[badge-coverage-url]: https://codecov.io/github/rehypejs/rehype

[badge-downloads-image]: https://img.shields.io/npm/dm/rehype-stringify.svg

[badge-downloads-url]: https://www.npmjs.com/package/rehype-stringify

[badge-size-image]: https://img.shields.io/bundlejs/size/rehype-stringify

[badge-size-url]: https://bundlejs.com/?q=rehype-stringify

[esmsh]: https://esm.sh

[file-license]: https://github.com/rehypejs/rehype/blob/main/license

[file-rehype-core]: ../rehype/

[file-rehype-parse]: ../rehype-parse/

[github-gist-esm]: https://gist.github.com/sindresorhus/a39789f98801d908bbc7ff3ecc99d99c

[github-hast]: https://github.com/syntax-tree/hast

[github-hast-util-to-html]: https://github.com/syntax-tree/hast-util-to-html

[github-html-void-elements]: https://github.com/wooorm/html-void-elements

<!-- To do: use `remark-rehype` link if that’s released? -->

[github-mdast-util-to-hast-raw]: https://github.com/syntax-tree/mdast-util-to-hast?tab=readme-ov-file#raw

[github-rehype]: https://github.com/rehypejs/rehype

[github-rehype-dom-stringify]: https://github.com/rehypejs/rehype-dom/tree/main/packages/rehype-dom-stringify

[github-rehype-format]: https://github.com/rehypejs/rehype-format

[github-rehype-minify]: https://github.com/rehypejs/rehype-minify

[github-rehype-sanitize]: https://github.com/rehypejs/rehype-sanitize

[github-unified]: https://github.com/unifiedjs/unified

[github-xast-util-to-xml]: https://github.com/syntax-tree/xast-util-to-xml

[health]: https://github.com/rehypejs/.github

[health-coc]: https://github.com/rehypejs/.github/blob/main/code-of-conduct.md

[health-contributing]: https://github.com/rehypejs/.github/blob/main/contributing.md

[health-security]: https://github.com/rehypejs/.github/blob/main/security.md

[health-support]: https://github.com/rehypejs/.github/blob/main/support.md

[npmjs-install]: https://docs.npmjs.com/cli/install

[opencollective]: https://opencollective.com/unified

[typescript]: https://www.typescriptlang.org

[wikipedia-xss]: https://en.wikipedia.org/wiki/Cross-site_scripting

[wooorm]: https://wooorm.com
