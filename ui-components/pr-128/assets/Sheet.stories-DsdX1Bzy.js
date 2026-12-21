import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{a as n}from"./iframe-DTLslpeQ.js";import{t as r}from"./react-syxMR-cc.js";import{r as i,t as a}from"./Button-CCYkakUv.js";import{n as o,t as s}from"./Field-CQNXO8kk.js";import{n as c,t as l}from"./Input-DOEeQq6b.js";import{n as u,t as d}from"./Sheet-DOoyTSZw.js";var f,p,m;function h(){return(h=e((()=>{f=t(r(),1),u(),p=n(),m=f.forwardRef(({trigger:e,title:t,description:n,children:r,footer:i,side:a=`right`,open:o,defaultOpen:s,onOpenChange:c,showClose:l=!0,...u},f)=>p.jsxs(d.Root,{open:o,defaultOpen:s,onOpenChange:c,children:[e!==null&&p.jsx(d.Trigger,{render:e}),p.jsxs(d.Portal,{children:[p.jsx(d.Backdrop,{}),p.jsxs(d.Popup,{ref:f,side:a,...u,children:[(t!==null||n!==null)&&p.jsxs(`div`,{children:[t!==null&&p.jsx(d.Title,{children:t}),n!==null&&p.jsx(d.Description,{children:n})]}),p.jsx(`div`,{className:`ordu:flex-1 ordu:overflow-y-auto ordu:px-1 ordu:-mx-1`,children:r}),i!==null&&p.jsx(`div`,{className:`ordu:flex ordu:justify-end ordu:gap-2`,children:i}),l&&p.jsx(d.Close,{"aria-label":`Close`,className:`ordu:absolute ordu:right-4 ordu:top-4 ordu:inline-flex ordu:h-6 ordu:w-6 ordu:items-center ordu:justify-center ordu:rounded-sm ordu:text-muted-foreground ordu:opacity-70 ordu:transition-opacity ordu:hover:opacity-100 ordu:focus-visible:outline-none ordu:focus-visible:ring-2 ordu:focus-visible:ring-ring`,children:p.jsxs(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`14`,height:`14`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[p.jsx(`path`,{d:`M18 6 6 18`}),p.jsx(`path`,{d:`m6 6 12 12`})]})})]})]})]})),m.displayName=`SimpleSheet`})))()}function g({side:e}){return _.jsxs(d.Root,{children:[_.jsx(d.Trigger,{render:_.jsxs(a,{children:[`Open from `,e]})}),_.jsxs(d.Portal,{children:[_.jsx(d.Backdrop,{}),_.jsxs(d.Popup,{side:e,children:[_.jsxs(`div`,{children:[_.jsx(d.Title,{children:`Edit profile`}),_.jsx(d.Description,{children:`Make changes to your profile here.`})]}),_.jsxs(`div`,{className:`flex-1 overflow-y-auto px-1 -mx-1 flex flex-col gap-4`,children:[_.jsxs(s.Root,{children:[_.jsx(s.Label,{children:`Name`}),_.jsx(l,{defaultValue:`Jane Doe`})]}),_.jsxs(s.Root,{children:[_.jsx(s.Label,{children:`Username`}),_.jsx(l,{defaultValue:`@janedoe`})]})]}),_.jsxs(`div`,{className:`flex justify-end gap-2`,children:[_.jsx(d.Close,{render:_.jsx(a,{variant:`outline`,children:`Cancel`})}),_.jsx(d.Close,{render:_.jsx(a,{children:`Save`})})]})]})]})]})}var _,v,y,b,x,S,C,w;function T(){return(T=e((()=>{u(),h(),i(),c(),o(),_=n(),v={title:`Components/Sheet`,component:d.Root,parameters:{layout:`centered`,docs:{story:{inline:!1,height:`480px`}}},tags:[`autodocs`]},y={render:()=>_.jsx(g,{side:`right`})},b={render:()=>_.jsx(g,{side:`left`})},x={render:()=>_.jsx(g,{side:`top`})},S={render:()=>_.jsx(g,{side:`bottom`})},C={render:()=>_.jsx(m,{side:`right`,trigger:_.jsx(a,{children:`Open filters`}),title:`Filters`,description:`Refine the list of resources.`,footer:_.jsxs(_.Fragment,{children:[_.jsx(d.Close,{render:_.jsx(a,{variant:`outline`,children:`Reset`})}),_.jsx(d.Close,{render:_.jsx(a,{children:`Apply`})})]}),children:_.jsx(`div`,{className:`flex flex-col gap-3 text-sm`,children:_.jsx(`p`,{children:`Status, type, owner, and more.`})})})},w=[`Right`,`Left`,`Top`,`Bottom`,`Simple`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <SheetExample side="right" />,
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <SheetExample side="left" />,
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <SheetExample side="top" />,
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => <SheetExample side="bottom" />,
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => (
    <SimpleSheet
      side="right"
      trigger={<Button>Open filters</Button>}
      title="Filters"
      description="Refine the list of resources."
      footer={
        <>
          <Sheet.Close render={<Button variant="outline">Reset</Button>} />
          <Sheet.Close render={<Button>Apply</Button>} />
        </>
      }
    >
      <div className="flex flex-col gap-3 text-sm">
        <p>Status, type, owner, and more.</p>
      </div>
    </SimpleSheet>
  ),
}`,...C.parameters?.docs?.source}}}})))()}T();export{S as Bottom,b as Left,y as Right,C as Simple,x as Top,w as __namedExportsOrder,v as default};