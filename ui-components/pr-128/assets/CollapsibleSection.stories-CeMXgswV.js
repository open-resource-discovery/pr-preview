import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{a as t}from"./iframe-DTLslpeQ.js";import{n,t as r}from"./Badge-Nts-ea1p.js";import{n as i,t as a}from"./CollapsibleSection-CPz27uYS.js";var o,s,c,l,u,d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{i(),n(),o=t(),s={title:`Components/CollapsibleSection`,parameters:{layout:`centered`},tags:[`autodocs`],decorators:[e=>o.jsx(`div`,{style:{width:`100%`,maxWidth:400},children:o.jsx(e,{})})]},c=o.jsx(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:o.jsx(`path`,{d:`M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z`})}),l=o.jsxs(`svg`,{xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[o.jsx(`polyline`,{points:`16 18 22 12 16 6`}),o.jsx(`polyline`,{points:`8 6 2 12 8 18`})]}),u={render:()=>o.jsxs(a.Root,{children:[o.jsx(a.Trigger,{children:`Input Schema`}),o.jsx(a.Content,{children:o.jsx(`pre`,{className:`text-xs bg-muted p-2 rounded-md`,children:JSON.stringify({type:`object`,properties:{name:{type:`string`}}},null,2)})})]})},d={render:()=>o.jsxs(a.Root,{children:[o.jsx(a.Trigger,{icon:c,children:`Tools (3)`}),o.jsx(a.Content,{children:o.jsxs(`div`,{className:`space-y-1 pl-[18px]`,children:[o.jsx(`div`,{className:`text-sm`,children:`get_weather`}),o.jsx(`div`,{className:`text-sm`,children:`search_docs`}),o.jsx(`div`,{className:`text-sm`,children:`run_query`})]})})]})},f={render:()=>o.jsxs(a.Root,{children:[o.jsx(a.Trigger,{icon:l,badges:o.jsxs(o.Fragment,{children:[o.jsx(r,{variant:`secondary`,size:`sm`,children:`required`}),o.jsx(r,{variant:`outline`,size:`sm`,children:`v2`})]}),children:`Input Schema`}),o.jsx(a.Content,{children:o.jsx(`pre`,{className:`text-xs bg-muted p-2 rounded-md mt-1`,children:JSON.stringify({type:`object`,properties:{query:{type:`string`}},required:[`query`]},null,2)})})]})},p={render:()=>o.jsxs(a.Root,{children:[o.jsx(a.Trigger,{icon:c,description:`Fetches current weather data for a given city using the OpenWeather API.`,children:`get_weather`}),o.jsx(a.Content,{children:o.jsxs(`div`,{className:`pl-[18px] space-y-2`,children:[o.jsx(`p`,{className:`text-sm text-muted-foreground`,children:`Fetches current weather data for a given city using the OpenWeather API.`}),o.jsx(`pre`,{className:`text-xs bg-muted p-2 rounded-md`,children:JSON.stringify({type:`object`,properties:{city:{type:`string`}},required:[`city`]},null,2)})]})})]})},m={render:()=>o.jsxs(a.Root,{children:[o.jsx(a.Trigger,{icon:c,badges:o.jsx(r,{variant:`success`,size:`sm`,children:`active`}),description:`Search documentation and return relevant snippets.`,children:`search_docs`}),o.jsx(a.Content,{children:o.jsxs(`div`,{className:`pl-[18px] space-y-2`,children:[o.jsx(`p`,{className:`text-sm`,children:`Search documentation and return relevant snippets.`}),o.jsx(`pre`,{className:`text-xs bg-muted p-2 rounded-md`,children:JSON.stringify({type:`object`,properties:{query:{type:`string`},limit:{type:`number`,default:5}}},null,2)})]})})]})},h={render:()=>o.jsxs(a.Root,{defaultOpen:!0,children:[o.jsx(a.Trigger,{icon:l,description:`This description is hidden when open.`,children:`Open by default`}),o.jsx(a.Content,{children:o.jsx(`p`,{className:`text-sm pl-[18px]`,children:`This section is open by default. The description should be hidden.`})})]})},g={render:()=>o.jsxs(a.Root,{bordered:!0,children:[o.jsx(a.Trigger,{icon:c,badges:o.jsx(r,{variant:`success`,size:`sm`,children:`active`}),description:`Search documentation and return relevant snippets.`,children:`search_docs`}),o.jsx(a.Content,{children:o.jsx(`pre`,{className:`text-xs bg-muted p-2 rounded-md`,children:JSON.stringify({type:`object`,properties:{query:{type:`string`},limit:{type:`number`}}},null,2)})})]})},_={render:()=>o.jsxs(`div`,{children:[o.jsxs(a.Root,{children:[o.jsx(a.Trigger,{icon:c,description:`Fetches current weather data.`,children:`get_weather`}),o.jsx(a.Content,{children:o.jsx(`pre`,{className:`text-xs bg-muted p-2 rounded-md`,children:JSON.stringify({type:`object`,properties:{city:{type:`string`}},required:[`city`]},null,2)})})]}),o.jsxs(a.Root,{children:[o.jsx(a.Trigger,{icon:l,badges:o.jsx(r,{variant:`secondary`,size:`sm`,children:`v2`}),children:`search_docs`}),o.jsx(a.Content,{children:o.jsx(`pre`,{className:`text-xs bg-muted p-2 rounded-md`,children:JSON.stringify({type:`object`,properties:{query:{type:`string`}},required:[`query`]},null,2)})})]}),o.jsxs(a.Root,{children:[o.jsx(a.Trigger,{description:`Executes a database query and returns rows.`,children:`run_query`}),o.jsx(a.Content,{children:o.jsx(`pre`,{className:`text-xs bg-muted p-2 rounded-md`,children:JSON.stringify({type:`object`,properties:{sql:{type:`string`}},required:[`sql`]},null,2)})})]})]})},v={render:()=>o.jsxs(`div`,{className:`space-y-2`,children:[o.jsxs(a.Root,{bordered:!0,children:[o.jsx(a.Trigger,{icon:c,badges:o.jsx(r,{variant:`success`,size:`sm`,children:`active`}),description:`Fetches current weather data.`,children:`get_weather`}),o.jsx(a.Content,{children:o.jsx(`pre`,{className:`text-xs bg-muted p-2 rounded-md`,children:JSON.stringify({type:`object`,properties:{city:{type:`string`}},required:[`city`]},null,2)})})]}),o.jsxs(a.Root,{bordered:!0,children:[o.jsx(a.Trigger,{icon:l,badges:o.jsx(r,{variant:`secondary`,size:`sm`,children:`v2`}),children:`search_docs`}),o.jsx(a.Content,{children:o.jsx(`pre`,{className:`text-xs bg-muted p-2 rounded-md`,children:JSON.stringify({type:`object`,properties:{query:{type:`string`}},required:[`query`]},null,2)})})]}),o.jsxs(a.Root,{bordered:!0,children:[o.jsx(a.Trigger,{description:`Executes a database query and returns rows.`,children:`run_query`}),o.jsx(a.Content,{children:o.jsx(`pre`,{className:`text-xs bg-muted p-2 rounded-md`,children:JSON.stringify({type:`object`,properties:{sql:{type:`string`}},required:[`sql`]},null,2)})})]})]})},y=[`Default`,`WithIcon`,`WithBadges`,`WithDescription`,`Full`,`DefaultOpen`,`Bordered`,`MultipleNonBordered`,`MultipleBordered`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => (
    <CollapsibleSection.Root>
      <CollapsibleSection.Trigger>Input Schema</CollapsibleSection.Trigger>
      <CollapsibleSection.Content>
        <pre className="text-xs bg-muted p-2 rounded-md">
          {JSON.stringify({ type: 'object', properties: { name: { type: 'string' } } }, null, 2)}
        </pre>
      </CollapsibleSection.Content>
    </CollapsibleSection.Root>
  ),
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => (
    <CollapsibleSection.Root>
      <CollapsibleSection.Trigger icon={WrenchIcon}>Tools (3)</CollapsibleSection.Trigger>
      <CollapsibleSection.Content>
        <div className="space-y-1 pl-[18px]">
          <div className="text-sm">get_weather</div>
          <div className="text-sm">search_docs</div>
          <div className="text-sm">run_query</div>
        </div>
      </CollapsibleSection.Content>
    </CollapsibleSection.Root>
  ),
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => (
    <CollapsibleSection.Root>
      <CollapsibleSection.Trigger
        icon={CodeIcon}
        badges={
          <>
            <Badge variant="secondary" size="sm">required</Badge>
            <Badge variant="outline" size="sm">v2</Badge>
          </>
        }
      >
        Input Schema
      </CollapsibleSection.Trigger>
      <CollapsibleSection.Content>
        <pre className="text-xs bg-muted p-2 rounded-md mt-1">
          {JSON.stringify({ type: 'object', properties: { query: { type: 'string' } }, required: ['query'] }, null, 2)}
        </pre>
      </CollapsibleSection.Content>
    </CollapsibleSection.Root>
  ),
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => (
    <CollapsibleSection.Root>
      <CollapsibleSection.Trigger
        icon={WrenchIcon}
        description="Fetches current weather data for a given city using the OpenWeather API."
      >
        get_weather
      </CollapsibleSection.Trigger>
      <CollapsibleSection.Content>
        <div className="pl-[18px] space-y-2">
          <p className="text-sm text-muted-foreground">Fetches current weather data for a given city using the OpenWeather API.</p>
          <pre className="text-xs bg-muted p-2 rounded-md">
            {JSON.stringify({ type: 'object', properties: { city: { type: 'string' } }, required: ['city'] }, null, 2)}
          </pre>
        </div>
      </CollapsibleSection.Content>
    </CollapsibleSection.Root>
  ),
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => (
    <CollapsibleSection.Root>
      <CollapsibleSection.Trigger
        icon={WrenchIcon}
        badges={<Badge variant="success" size="sm">active</Badge>}
        description="Search documentation and return relevant snippets."
      >
        search_docs
      </CollapsibleSection.Trigger>
      <CollapsibleSection.Content>
        <div className="pl-[18px] space-y-2">
          <p className="text-sm">Search documentation and return relevant snippets.</p>
          <pre className="text-xs bg-muted p-2 rounded-md">
            {JSON.stringify({ type: 'object', properties: { query: { type: 'string' }, limit: { type: 'number', default: 5 } } }, null, 2)}
          </pre>
        </div>
      </CollapsibleSection.Content>
    </CollapsibleSection.Root>
  ),
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => (
    <CollapsibleSection.Root defaultOpen>
      <CollapsibleSection.Trigger icon={CodeIcon} description="This description is hidden when open.">
        Open by default
      </CollapsibleSection.Trigger>
      <CollapsibleSection.Content>
        <p className="text-sm pl-[18px]">This section is open by default. The description should be hidden.</p>
      </CollapsibleSection.Content>
    </CollapsibleSection.Root>
  ),
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: () => (
    <CollapsibleSection.Root bordered>
      <CollapsibleSection.Trigger
        icon={WrenchIcon}
        badges={<Badge variant="success" size="sm">active</Badge>}
        description="Search documentation and return relevant snippets."
      >
        search_docs
      </CollapsibleSection.Trigger>
      <CollapsibleSection.Content>
        <pre className="text-xs bg-muted p-2 rounded-md">
          {JSON.stringify({ type: 'object', properties: { query: { type: 'string' }, limit: { type: 'number' } } }, null, 2)}
        </pre>
      </CollapsibleSection.Content>
    </CollapsibleSection.Root>
  ),
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div>
      <CollapsibleSection.Root>
        <CollapsibleSection.Trigger icon={WrenchIcon} description="Fetches current weather data.">
          get_weather
        </CollapsibleSection.Trigger>
        <CollapsibleSection.Content>
          <pre className="text-xs bg-muted p-2 rounded-md">
            {JSON.stringify({ type: 'object', properties: { city: { type: 'string' } }, required: ['city'] }, null, 2)}
          </pre>
        </CollapsibleSection.Content>
      </CollapsibleSection.Root>
      <CollapsibleSection.Root>
        <CollapsibleSection.Trigger icon={CodeIcon} badges={<Badge variant="secondary" size="sm">v2</Badge>}>
          search_docs
        </CollapsibleSection.Trigger>
        <CollapsibleSection.Content>
          <pre className="text-xs bg-muted p-2 rounded-md">
            {JSON.stringify({ type: 'object', properties: { query: { type: 'string' } }, required: ['query'] }, null, 2)}
          </pre>
        </CollapsibleSection.Content>
      </CollapsibleSection.Root>
      <CollapsibleSection.Root>
        <CollapsibleSection.Trigger description="Executes a database query and returns rows.">
          run_query
        </CollapsibleSection.Trigger>
        <CollapsibleSection.Content>
          <pre className="text-xs bg-muted p-2 rounded-md">
            {JSON.stringify({ type: 'object', properties: { sql: { type: 'string' } }, required: ['sql'] }, null, 2)}
          </pre>
        </CollapsibleSection.Content>
      </CollapsibleSection.Root>
    </div>
  ),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="space-y-2">
      <CollapsibleSection.Root bordered>
        <CollapsibleSection.Trigger icon={WrenchIcon} badges={<Badge variant="success" size="sm">active</Badge>} description="Fetches current weather data.">
          get_weather
        </CollapsibleSection.Trigger>
        <CollapsibleSection.Content>
          <pre className="text-xs bg-muted p-2 rounded-md">
            {JSON.stringify({ type: 'object', properties: { city: { type: 'string' } }, required: ['city'] }, null, 2)}
          </pre>
        </CollapsibleSection.Content>
      </CollapsibleSection.Root>
      <CollapsibleSection.Root bordered>
        <CollapsibleSection.Trigger icon={CodeIcon} badges={<Badge variant="secondary" size="sm">v2</Badge>}>
          search_docs
        </CollapsibleSection.Trigger>
        <CollapsibleSection.Content>
          <pre className="text-xs bg-muted p-2 rounded-md">
            {JSON.stringify({ type: 'object', properties: { query: { type: 'string' } }, required: ['query'] }, null, 2)}
          </pre>
        </CollapsibleSection.Content>
      </CollapsibleSection.Root>
      <CollapsibleSection.Root bordered>
        <CollapsibleSection.Trigger description="Executes a database query and returns rows.">
          run_query
        </CollapsibleSection.Trigger>
        <CollapsibleSection.Content>
          <pre className="text-xs bg-muted p-2 rounded-md">
            {JSON.stringify({ type: 'object', properties: { sql: { type: 'string' } }, required: ['sql'] }, null, 2)}
          </pre>
        </CollapsibleSection.Content>
      </CollapsibleSection.Root>
    </div>
  ),
}`,...v.parameters?.docs?.source}}}})))()}b();export{g as Bordered,u as Default,h as DefaultOpen,m as Full,v as MultipleBordered,_ as MultipleNonBordered,f as WithBadges,p as WithDescription,d as WithIcon,y as __namedExportsOrder,s as default};