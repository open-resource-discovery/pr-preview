import{n}from"./rolldown-runtime-tkvu1Uhr.js";import{a}from"./iframe-RegOdudb.js";import{n as e,t}from"./EmptyState-DRLokmS1.js";import{n as i,t as r}from"./EntityCard-BHoJF8Mw.js";import{n as o,t as s}from"./EntityGrid-COCcFvAD.js";var c,l,u,d,f,p,m;function h(){return(h=n((()=>{o(),i(),e(),c=a(),l={title:`Metadata UI/EntityGrid`,component:s,parameters:{layout:`padded`},tags:[`autodocs`]},u=[{id:`1`,kind:`API Resource`,title:`Sales Order API`,version:`v1`},{id:`2`,kind:`Event Resource`,title:`Order Changed`,version:`v2`},{id:`3`,kind:`Entity Type`,title:`Business Partner`,version:`v1`},{id:`4`,kind:`API Resource`,title:`Product Catalog API`,version:`v3`}],d={render:()=>c.jsx(s,{items:u,renderCount:n=>`${n} resources`,renderItem:n=>c.jsx(r,{kind:n.kind,title:n.title,version:n.version,href:``})})},f={render:()=>c.jsx(s,{items:[],renderCount:n=>`${n} resources`,empty:c.jsx(t,{title:`No resources found`,description:`Try adjusting your filters.`}),renderItem:n=>c.jsx(r,{kind:n.kind,title:n.title,href:`#`})})},p={render:()=>c.jsx(s,{items:u,renderCount:n=>`${n} items`,children:u.map(n=>c.jsx(r,{kind:n.kind,title:n.title,version:n.version},n.id))})},m=[`WithItems`,`Empty`,`WithChildren`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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