import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{a as t}from"./iframe-k6kyr8nf.js";import{n,t as r}from"./Select-i4YGDd5p.js";import{n as i,t as a}from"./SimpleSelect-CbkCYvjI.js";var o,s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{n(),i(),o=t(),s={title:`Components/Select`,component:r.Root,parameters:{layout:`padded`},tags:[`autodocs`],decorators:[e=>o.jsx(`div`,{className:`p-8`,style:{width:`100%`,maxWidth:300},children:o.jsx(e,{})})]},c={render:()=>o.jsxs(r.Root,{defaultValue:`streamable-http`,items:{"streamable-http":`Streamable HTTP`,sse:`SSE`,stdio:`stdio`},children:[o.jsxs(r.Trigger,{children:[o.jsx(r.Value,{placeholder:`Select transport...`}),o.jsx(r.Icon,{})]}),o.jsx(r.Portal,{children:o.jsx(r.Positioner,{children:o.jsxs(r.Popup,{children:[o.jsxs(r.Item,{value:`streamable-http`,children:[o.jsx(r.ItemIndicator,{}),o.jsx(r.ItemText,{children:`Streamable HTTP`})]}),o.jsxs(r.Item,{value:`sse`,children:[o.jsx(r.ItemIndicator,{}),o.jsx(r.ItemText,{children:`SSE`})]}),o.jsxs(r.Item,{value:`stdio`,children:[o.jsx(r.ItemIndicator,{}),o.jsx(r.ItemText,{children:`stdio`})]})]})})})]})},l={render:()=>o.jsxs(r.Root,{defaultValue:`streamable-http`,items:{"streamable-http":`Streamable HTTP`,sse:`SSE`,stdio:`stdio`},children:[o.jsxs(r.Trigger,{children:[o.jsx(r.Value,{placeholder:`Select transport...`}),o.jsx(r.Icon,{})]}),o.jsx(r.Portal,{children:o.jsx(r.Positioner,{children:o.jsxs(r.Popup,{children:[o.jsxs(r.Group,{children:[o.jsx(r.GroupLabel,{children:`Remote`}),o.jsxs(r.Item,{value:`streamable-http`,children:[o.jsx(r.ItemIndicator,{}),o.jsx(r.ItemText,{children:`Streamable HTTP`})]}),o.jsxs(r.Item,{value:`sse`,children:[o.jsx(r.ItemIndicator,{}),o.jsx(r.ItemText,{children:`SSE`})]})]}),o.jsxs(r.Group,{children:[o.jsx(r.GroupLabel,{children:`Local`}),o.jsxs(r.Item,{value:`stdio`,children:[o.jsx(r.ItemIndicator,{}),o.jsx(r.ItemText,{children:`stdio`})]})]})]})})})]})},u={render:()=>o.jsxs(r.Root,{defaultValue:`streamable-http`,disabled:!0,items:{"streamable-http":`Streamable HTTP`},children:[o.jsxs(r.Trigger,{children:[o.jsx(r.Value,{placeholder:`Select transport...`}),o.jsx(r.Icon,{})]}),o.jsx(r.Portal,{children:o.jsx(r.Positioner,{children:o.jsx(r.Popup,{children:o.jsxs(r.Item,{value:`streamable-http`,children:[o.jsx(r.ItemIndicator,{}),o.jsx(r.ItemText,{children:`Streamable HTTP`})]})})})})]})},d=[{value:`streamable-http`,label:`Streamable HTTP`},{value:`sse`,label:`SSE`},{value:`stdio`,label:`stdio`}],f={render:()=>o.jsx(a,{items:d,placeholder:`Select transport...`,defaultValue:`streamable-http`})},p=[{label:`Remote`,items:[{value:`streamable-http`,label:`Streamable HTTP`},{value:`sse`,label:`SSE`}]},{label:`Local`,items:[{value:`stdio`,label:`stdio`}]}],m={render:()=>o.jsx(a,{items:p,placeholder:`Select transport...`})},h=[`Default`,`WithGroups`,`Disabled`,`Simple`,`SimpleWithGroups`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Select.Root defaultValue="streamable-http" items={{ 'streamable-http': 'Streamable HTTP', sse: 'SSE', stdio: 'stdio' }}>
      <Select.Trigger>
        <Select.Value placeholder="Select transport..." />
        <Select.Icon />
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner>
          <Select.Popup>
            <Select.Item value="streamable-http">
              <Select.ItemIndicator />
              <Select.ItemText>Streamable HTTP</Select.ItemText>
            </Select.Item>
            <Select.Item value="sse">
              <Select.ItemIndicator />
              <Select.ItemText>SSE</Select.ItemText>
            </Select.Item>
            <Select.Item value="stdio">
              <Select.ItemIndicator />
              <Select.ItemText>stdio</Select.ItemText>
            </Select.Item>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  ),
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Select.Root defaultValue="streamable-http" items={{ 'streamable-http': 'Streamable HTTP', sse: 'SSE', stdio: 'stdio' }}>
      <Select.Trigger>
        <Select.Value placeholder="Select transport..." />
        <Select.Icon />
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner>
          <Select.Popup>
            <Select.Group>
              <Select.GroupLabel>Remote</Select.GroupLabel>
              <Select.Item value="streamable-http">
                <Select.ItemIndicator />
                <Select.ItemText>Streamable HTTP</Select.ItemText>
              </Select.Item>
              <Select.Item value="sse">
                <Select.ItemIndicator />
                <Select.ItemText>SSE</Select.ItemText>
              </Select.Item>
            </Select.Group>
            <Select.Group>
              <Select.GroupLabel>Local</Select.GroupLabel>
              <Select.Item value="stdio">
                <Select.ItemIndicator />
                <Select.ItemText>stdio</Select.ItemText>
              </Select.Item>
            </Select.Group>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  ),
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Select.Root defaultValue="streamable-http" disabled items={{ 'streamable-http': 'Streamable HTTP' }}>
      <Select.Trigger>
        <Select.Value placeholder="Select transport..." />
        <Select.Icon />
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner>
          <Select.Popup>
            <Select.Item value="streamable-http">
              <Select.ItemIndicator />
              <Select.ItemText>Streamable HTTP</Select.ItemText>
            </Select.Item>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  ),
}`,...u.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => (
    <SimpleSelect
      items={transportItems}
      placeholder="Select transport..."
      defaultValue="streamable-http"
    />
  ),
}`,...f.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => (
    <SimpleSelect
      items={groupedItems}
      placeholder="Select transport..."
    />
  ),
}`,...m.parameters?.docs?.source}}}})))()}g();export{c as Default,u as Disabled,f as Simple,m as SimpleWithGroups,l as WithGroups,h as __namedExportsOrder,s as default};