import{n}from"./rolldown-runtime-tkvu1Uhr.js";import{a}from"./iframe-RegOdudb.js";import{n as e,t}from"./MarkdownText-BlAyTZUX.js";var i,r,o,s,c,l;function u(){return(u=n((()=>{e(),i=a(),r={title:`Components/MarkdownText`,component:t,parameters:{layout:`centered`},tags:[`autodocs`],decorators:[n=>i.jsx(`div`,{style:{width:`100%`,maxWidth:400},children:i.jsx(n,{})})]},o={args:{text:`This is a **bold** and *italic* markdown text with a [link](https://example.com).`}},s={args:{text:`## Heading

This is a longer markdown text that should be clamped after 5 lines. It contains multiple paragraphs. **Bold text** in the first paragraph.

- Item one
- Item two
- Item three

Another paragraph with more content that will definitely overflow the clamp limit and trigger the "Show more" button.

Final paragraph with **bold text** and \`inline code\`.`,clampLines:5}},c={args:{text:'Here is some code:\n\n```javascript\nconst hello = "world";\nconsole.log(hello);\n```\n\nAnd an inline `code snippet`.'}},l=[`Default`,`WithClamp`,`CodeBlock`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    text: 'This is a **bold** and *italic* markdown text with a [link](https://example.com).',
  },
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    text: \`## Heading

This is a longer markdown text that should be clamped after 5 lines. It contains multiple paragraphs. **Bold text** in the first paragraph.

- Item one
- Item two
- Item three

Another paragraph with more content that will definitely overflow the clamp limit and trigger the "Show more" button.

Final paragraph with **bold text** and \\\`inline code\\\`.\`,
    clampLines: 5,
  },
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    text: \`Here is some code:

\\\`\\\`\\\`javascript
const hello = "world";
console.log(hello);
\\\`\\\`\\\`

And an inline \\\`code snippet\\\`.\`,
  },
}`,...c.parameters?.docs?.source}}}})))()}u();export{c as CodeBlock,o as Default,s as WithClamp,l as __namedExportsOrder,r as default};