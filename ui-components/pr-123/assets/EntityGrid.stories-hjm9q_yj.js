import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{a as t}from"./iframe-MJ7QNoFu.js";import{n,t as r}from"./EmptyState-Cg4a47_Y.js";import{n as i,t as a}from"./EntityCard-L5k2fYpB.js";import{n as o,t as s}from"./EntityGrid-BPqdyj0z.js";var c,l,u,d,f,p,m;function h(){return(h=e((()=>{o(),i(),n(),c=t(),l={title:`Metadata UI/EntityGrid`,component:s,parameters:{layout:`padded`},tags:[`autodocs`]},u=[{id:`1`,kind:`API Resource`,title:`Sales Order API`,version:`v1`},{id:`2`,kind:`Event Resource`,title:`Order Changed`,version:`v2`},{id:`3`,kind:`Entity Type`,title:`Business Partner`,version:`v1`},{id:`4`,kind:`API Resource`,title:`Product Catalog API`,version:`v3`}],d={render:()=>(0,c.jsx)(s,{items:u,renderCount:e=>`${e} resources`,renderItem:e=>(0,c.jsx)(a,{kind:e.kind,title:e.title,version:e.version,href:``})})},f={render:()=>(0,c.jsx)(s,{items:[],renderCount:e=>`${e} resources`,empty:(0,c.jsx)(r,{title:`No resources found`,description:`Try adjusting your filters.`}),renderItem:e=>(0,c.jsx)(a,{kind:e.kind,title:e.title,href:`#`})})},p={render:()=>(0,c.jsx)(s,{items:u,renderCount:e=>`${e} items`,children:u.map(e=>(0,c.jsx)(a,{kind:e.kind,title:e.title,version:e.version},e.id))})},m=[`WithItems`,`Empty`,`WithChildren`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => (
    <EntityGrid<Resource>
      items={resources}
      renderCount={(n) => \`\${n} resources\`}
      renderItem={(r) => <EntityCard kind={r.kind} title={r.title} version={r.version} href="" />}
    />
  ),
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => (
    <EntityGrid<Resource>
      items={[]}
      renderCount={(n) => \`\${n} resources\`}
      empty={<EmptyState title="No resources found" description="Try adjusting your filters." />}
      renderItem={(r) => <EntityCard kind={r.kind} title={r.title} href="#" />}
    />
  ),
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => (
    <EntityGrid items={resources} renderCount={(n) => \`\${n} items\`}>
      {resources.map((r) => (
        <EntityCard key={r.id} kind={r.kind} title={r.title} version={r.version} />
      ))}
    </EntityGrid>
  ),
}`,...p.parameters?.docs?.source}}}})))()}h();export{f as Empty,p as WithChildren,d as WithItems,m as __namedExportsOrder,l as default};