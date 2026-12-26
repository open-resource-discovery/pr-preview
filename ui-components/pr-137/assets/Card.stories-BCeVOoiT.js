import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{a as n}from"./iframe-DX1sH2lc.js";import{t as r}from"./react-syxMR-cc.js";import{n as i,t as a}from"./cn-CS65TCYt.js";import{r as o,t as s}from"./Button-DtdjAFOS.js";import{n as c,t as l}from"./Card-DZdCwI_t.js";var u,d,f;function p(){return(p=e((()=>{u=t(r(),1),c(),i(),d=n(),f=u.forwardRef(({title:e,description:t,content:n,buttons:r,className:i,...o},s)=>d.jsxs(l,{ref:s,className:a(i),...o,children:[(e||t)&&d.jsxs(l.Header,{children:[e&&d.jsx(l.Title,{children:e}),t&&d.jsx(l.Description,{children:t})]}),n&&d.jsx(l.Content,{children:n}),r&&d.jsx(l.Footer,{children:r})]})),f.displayName=`SimpleCard`})))()}var m,h,g,_,v,y;function b(){return(b=e((()=>{c(),p(),o(),m=n(),h={title:`Components/Card`,component:l,parameters:{layout:`centered`},tags:[`autodocs`]},g={render:()=>m.jsxs(l,{style:{width:`100%`,maxWidth:350},children:[m.jsxs(l.Header,{children:[m.jsx(l.Title,{children:`Card Title`}),m.jsx(l.Description,{children:`Card description goes here.`})]}),m.jsx(l.Content,{children:m.jsx(`p`,{children:`Card content goes here. This is where the main body of the card would be displayed.`})}),m.jsxs(l.Footer,{className:`gap-2`,children:[m.jsx(s,{variant:`outline`,children:`Cancel`}),m.jsx(s,{children:`Submit`})]})]})},_={render:()=>m.jsx(f,{style:{width:`100%`,maxWidth:350},title:`Notifications`,description:`You have 3 unread messages.`,content:m.jsx(`p`,{className:`text-sm text-muted-foreground`,children:`Check your inbox for the latest updates.`}),buttons:m.jsxs(m.Fragment,{children:[m.jsx(s,{variant:`outline`,size:`sm`,children:`Dismiss`}),m.jsx(s,{size:`sm`,children:`View All`})]})})},v={render:()=>m.jsx(f,{style:{width:`100%`,maxWidth:350},title:`Simple Title Only`})},y=[`Default`,`Simple`,`MinimalSimpleCard`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Card style={{ width: "100%", maxWidth: 350 }}>
      <Card.Header>
        <Card.Title>Card Title</Card.Title>
        <Card.Description>Card description goes here.</Card.Description>
      </Card.Header>
      <Card.Content>
        <p>Card content goes here. This is where the main body of the card would be displayed.</p>
      </Card.Content>
      <Card.Footer className="gap-2">
        <Button variant="outline">Cancel</Button>
        <Button>Submit</Button>
      </Card.Footer>
    </Card>
  ),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => (
    <SimpleCard
      style={{ width: "100%", maxWidth: 350 }}
      title="Notifications"
      description="You have 3 unread messages."
      content={<p className="text-sm text-muted-foreground">Check your inbox for the latest updates.</p>}
      buttons={
        <>
          <Button variant="outline" size="sm">Dismiss</Button>
          <Button size="sm">View All</Button>
        </>
      }
    />
  ),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => (
    <SimpleCard
      style={{ width: "100%", maxWidth: 350 }}
      title="Simple Title Only"
    />
  ),
}`,...v.parameters?.docs?.source}}}})))()}b();export{g as Default,v as MinimalSimpleCard,_ as Simple,y as __namedExportsOrder,h as default};