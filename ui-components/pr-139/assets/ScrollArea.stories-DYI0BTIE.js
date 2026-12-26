import{n}from"./rolldown-runtime-tkvu1Uhr.js";import{a}from"./iframe-RegOdudb.js";import{t}from"./react-CfMYCKR_.js";import{n as r,t as i}from"./cn-TYyPbx6t.js";var e,o,s;function c(){return(c=n((()=>{e=t(),r(),o=a(),s=e.forwardRef(({autoScroll:n=!1,className:a,children:t,...r},s)=>{let c=e.useRef(null),l=s??c;return e.useEffect(()=>{if(!n)return;let a=l.current;if(!a)return;let t=new MutationObserver(()=>{a.scrollTo({top:a.scrollHeight,behavior:`smooth`})});return t.observe(a,{childList:!0,subtree:!0}),()=>{t.disconnect()}},[n,l]),o.jsx(`div`,{ref:l,className:i(`ordu:flex-1 ordu:overflow-y-auto`,a),...r,children:t})}),s.displayName=`ScrollArea`})))()}function l(){let[n,a]=u.useState([`Item 1`,`Item 2`,`Item 3`]),t=u.useCallback(()=>{a(n=>[...n,`Item ${n.length+1}`])},[]);return d.jsxs(`div`,{className:`flex flex-col h-full`,children:[d.jsx(s,{className:`flex-1 border border-border rounded-md p-3`,autoScroll:!0,children:d.jsx(`div`,{className:`flex flex-col gap-2`,children:n.map((n,a)=>d.jsx(`p`,{className:`text-sm`,children:n},a))})}),d.jsx(`button`,{onClick:t,className:`mt-2 px-3 py-1 text-xs bg-primary text-primary-foreground rounded-md`,children:`Add Item (auto-scrolls)`})]})}var u,d,f,p,m,h;function g(){return(g=n((()=>{u=t(),c(),d=a(),f={title:`Components/ScrollArea`,component:s,parameters:{layout:`centered`},tags:[`autodocs`],decorators:[n=>d.jsx(`div`,{style:{width:`100%`,maxWidth:300,height:200},children:d.jsx(n,{})})]},p={render:()=>d.jsx(s,{className:`h-full border border-border rounded-md p-3`,children:d.jsx(`div`,{className:`flex flex-col gap-2`,children:Array.from({length:20},(n,a)=>d.jsxs(`p`,{className:`text-sm`,children:[`Message `,a+1,`: This is a scrollable item.`]},a))})})},m={render:()=>d.jsx(l,{})},h=[`Default`,`AutoScroll`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ScrollArea className="h-full border border-border rounded-md p-3">
      <div className="flex flex-col gap-2">
        {Array.from({ length: 20 }, (_, i) => (
          <p key={i} className="text-sm">
            Message {i + 1}: This is a scrollable item.
          </p>
        ))}
      </div>
    </ScrollArea>
  ),
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => <AutoScrollDemo />,
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as AutoScroll,p as Default,h as __namedExportsOrder,f as default};