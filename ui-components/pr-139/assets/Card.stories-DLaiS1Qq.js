import{n,o}from"./rolldown-runtime-tkvu1Uhr.js";import{a}from"./iframe-RegOdudb.js";import{t}from"./react-CfMYCKR_.js";import{n as i,t as e}from"./cn-TYyPbx6t.js";import{r,t as s}from"./Button-Nhpn0tYC.js";import{n as c,t as l}from"./Card-TaGuZrSq.js";var u,d,f;function p(){return(p=n((()=>{u=o(t(),1),c(),i(),d=a(),f=u.forwardRef(({title:n,description:o,content:a,buttons:t,className:i,...r},s)=>d.jsxs(l,{ref:s,className:e(i),...r,children:[(n||o)&&d.jsxs(l.Header,{children:[n&&d.jsx(l.Title,{children:n}),o&&d.jsx(l.Description,{children:o})]}),a&&d.jsx(l.Content,{children:a}),t&&d.jsx(l.Footer,{children:t})]})),f.displayName=`SimpleCard`})))()}var m,h,g,_,v,y;function b(){return(b=n((()=>{c(),p(),r(),m=a(),h={title:`Components/Card`,component:l,parameters:{layout:`centered`},tags:[`autodocs`]},g={render:()=>m.jsxs(l,{style:{width:`100%`,maxWidth:350},children:[m.jsxs(l.Header,{children:[m.jsx(l.Title,{children:`Card Title`}),m.jsx(l.Description,{children:`Card description goes here.`})]}),m.jsx(l.Content,{children:m.jsx(`p`,{children:`Card content goes here. This is where the main body of the card would be displayed.`})}),m.jsxs(l.Footer,{className:`gap-2`,children:[m.jsx(s,{variant:`outline`,children:`Cancel`}),m.jsx(s,{children:`Submit`})]})]})},_={render:()=>m.jsx(f,{style:{width:`100%`,maxWidth:350},title:`Notifications`,description:`You have 3 unread messages.`,content:m.jsx(`p`,{className:`text-sm text-muted-foreground`,children:`Check your inbox for the latest updates.`}),buttons:m.jsxs(m.Fragment,{children:[m.jsx(s,{variant:`outline`,size:`sm`,children:`Dismiss`}),m.jsx(s,{size:`sm`,children:`View All`})]})})},v={render:()=>m.jsx(f,{style:{width:`100%`,maxWidth:350},title:`Simple Title Only`})},y=[`Default`,`Simple`,`MinimalSimpleCard`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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