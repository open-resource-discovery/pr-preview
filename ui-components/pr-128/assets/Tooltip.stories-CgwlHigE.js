import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{a as t}from"./iframe-DTLslpeQ.js";import{r as n,t as r}from"./Button-CCYkakUv.js";import{n as i,t as a}from"./Tooltip-CR9S7Bi4.js";var o,s,c,l,u;function d(){return(d=e((()=>{i(),n(),o=t(),s={title:`Components/Tooltip`,parameters:{layout:`centered`},tags:[`autodocs`]},c={render:()=>o.jsx(a.Provider,{children:o.jsxs(a.Root,{children:[o.jsx(a.Trigger,{children:o.jsx(r,{variant:`outline`,children:`Hover me`})}),o.jsx(a.Portal,{children:o.jsx(a.Positioner,{children:o.jsxs(a.Popup,{children:[`This is a tooltip`,o.jsx(a.Arrow,{})]})})})]})})},l={render:()=>o.jsx(a.Provider,{children:o.jsxs(a.Root,{children:[o.jsx(a.Trigger,{children:o.jsx(r,{children:`Info`})}),o.jsx(a.Portal,{children:o.jsx(a.Positioner,{children:o.jsx(a.Popup,{children:`This tooltip has longer content to demonstrate wrapping behavior.`})})})]})})},u=[`Default`,`WithLongContent`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Tooltip.Provider>
      <Tooltip.Root>
        <Tooltip.Trigger>
          <Button variant="outline">Hover me</Button>
        </Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Positioner>
            <Tooltip.Popup>
              This is a tooltip
              <Tooltip.Arrow />
            </Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    </Tooltip.Provider>
  ),
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Tooltip.Provider>
      <Tooltip.Root>
        <Tooltip.Trigger>
          <Button>Info</Button>
        </Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Positioner>
            <Tooltip.Popup>
              This tooltip has longer content to demonstrate wrapping behavior.
            </Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    </Tooltip.Provider>
  ),
}`,...l.parameters?.docs?.source}}}})))()}d();export{c as Default,l as WithLongContent,u as __namedExportsOrder,s as default};