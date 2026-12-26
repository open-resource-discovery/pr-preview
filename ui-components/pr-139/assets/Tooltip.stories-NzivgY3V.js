import{n}from"./rolldown-runtime-tkvu1Uhr.js";import{a}from"./iframe-RegOdudb.js";import{r,t}from"./Button-Nhpn0tYC.js";import{n as i,t as e}from"./Tooltip-XI_kLzqY.js";var o,s,c,l,u;function d(){return(d=n((()=>{i(),r(),o=a(),s={title:`Components/Tooltip`,parameters:{layout:`centered`},tags:[`autodocs`]},c={render:()=>o.jsx(e.Provider,{children:o.jsxs(e.Root,{children:[o.jsx(e.Trigger,{children:o.jsx(t,{variant:`outline`,children:`Hover me`})}),o.jsx(e.Portal,{children:o.jsx(e.Positioner,{children:o.jsxs(e.Popup,{children:[`This is a tooltip`,o.jsx(e.Arrow,{})]})})})]})})},l={render:()=>o.jsx(e.Provider,{children:o.jsxs(e.Root,{children:[o.jsx(e.Trigger,{children:o.jsx(t,{children:`Info`})}),o.jsx(e.Portal,{children:o.jsx(e.Positioner,{children:o.jsx(e.Popup,{children:`This tooltip has longer content to demonstrate wrapping behavior.`})})})]})})},u=[`Default`,`WithLongContent`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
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