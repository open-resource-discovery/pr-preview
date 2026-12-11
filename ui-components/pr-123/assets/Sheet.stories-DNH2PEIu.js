import{n as e,o as t}from"./rolldown-runtime-DUjHZjTj.js";import{a as n}from"./iframe-MJ7QNoFu.js";import{t as r}from"./react-Cgl6Awd6.js";import{r as i,t as a}from"./Button-CQI6ThxD.js";import{n as o,t as s}from"./Field-BjwClKRy.js";import{n as c,t as l}from"./Input-CmMTJhS5.js";import{n as u,t as d}from"./Sheet-CQHs843L.js";var f,p,m;function h(){return(h=e((()=>{f=t(r(),1),u(),p=n(),m=(0,f.forwardRef)(({trigger:e,title:t,description:n,children:r,footer:i,side:a=`right`,open:o,defaultOpen:s,onOpenChange:c,showClose:l=!0,...u},f)=>(0,p.jsxs)(d.Root,{open:o,defaultOpen:s,onOpenChange:c,children:[e!==null&&(0,p.jsx)(d.Trigger,{render:e}),(0,p.jsxs)(d.Portal,{children:[(0,p.jsx)(d.Backdrop,{}),(0,p.jsxs)(d.Popup,{ref:f,side:a,...u,children:[(t!==null||n!==null)&&(0,p.jsxs)(`div`,{children:[t!==null&&(0,p.jsx)(d.Title,{children:t}),n!==null&&(0,p.jsx)(d.Description,{children:n})]}),(0,p.jsx)(`div`,{className:`ordu:flex-1 ordu:overflow-y-auto ordu:px-1 ordu:-mx-1`,children:r}),i!==null&&(0,p.jsx)(`div`,{className:`ordu:flex ordu:justify-end ordu:gap-2`,children:i}),l&&(0,p.jsx)(d.Close,{"aria-label":`Close`,className:`ordu:absolute ordu:right-4 ordu:top-4 ordu:inline-flex ordu:h-6 ordu:w-6 ordu:items-center ordu:justify-center ordu:rounded-sm ordu:text-muted-foreground ordu:opacity-70 ordu:transition-opacity ordu:hover:opacity-100 ordu:focus-visible:outline-none ordu:focus-visible:ring-2 ordu:focus-visible:ring-ring`,children:(0,p.jsxs)(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`14`,height:`14`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,p.jsx)(`path`,{d:`M18 6 6 18`}),(0,p.jsx)(`path`,{d:`m6 6 12 12`})]})})]})]})]})),m.displayName=`SimpleSheet`})))()}function g({side:e}){return(0,_.jsxs)(d.Root,{children:[(0,_.jsx)(d.Trigger,{render:(0,_.jsxs)(a,{children:[`Open from `,e]})}),(0,_.jsxs)(d.Portal,{children:[(0,_.jsx)(d.Backdrop,{}),(0,_.jsxs)(d.Popup,{side:e,children:[(0,_.jsxs)(`div`,{children:[(0,_.jsx)(d.Title,{children:`Edit profile`}),(0,_.jsx)(d.Description,{children:`Make changes to your profile here.`})]}),(0,_.jsxs)(`div`,{className:`flex-1 overflow-y-auto px-1 -mx-1 flex flex-col gap-4`,children:[(0,_.jsxs)(s.Root,{children:[(0,_.jsx)(s.Label,{children:`Name`}),(0,_.jsx)(l,{defaultValue:`Jane Doe`})]}),(0,_.jsxs)(s.Root,{children:[(0,_.jsx)(s.Label,{children:`Username`}),(0,_.jsx)(l,{defaultValue:`@janedoe`})]})]}),(0,_.jsxs)(`div`,{className:`flex justify-end gap-2`,children:[(0,_.jsx)(d.Close,{render:(0,_.jsx)(a,{variant:`outline`,children:`Cancel`})}),(0,_.jsx)(d.Close,{render:(0,_.jsx)(a,{children:`Save`})})]})]})]})]})}var _,v,y,b,x,S,C,w;function T(){return(T=e((()=>{u(),h(),i(),c(),o(),_=n(),v={title:`Components/Sheet`,component:d.Root,parameters:{layout:`centered`,docs:{story:{inline:!1,height:`480px`}}},tags:[`autodocs`]},y={render:()=>(0,_.jsx)(g,{side:`right`})},b={render:()=>(0,_.jsx)(g,{side:`left`})},x={render:()=>(0,_.jsx)(g,{side:`top`})},S={render:()=>(0,_.jsx)(g,{side:`bottom`})},C={render:()=>(0,_.jsx)(m,{side:`right`,trigger:(0,_.jsx)(a,{children:`Open filters`}),title:`Filters`,description:`Refine the list of resources.`,footer:(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(d.Close,{render:(0,_.jsx)(a,{variant:`outline`,children:`Reset`})}),(0,_.jsx)(d.Close,{render:(0,_.jsx)(a,{children:`Apply`})})]}),children:(0,_.jsx)(`div`,{className:`flex flex-col gap-3 text-sm`,children:(0,_.jsx)(`p`,{children:`Status, type, owner, and more.`})})})},w=[`Right`,`Left`,`Top`,`Bottom`,`Simple`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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