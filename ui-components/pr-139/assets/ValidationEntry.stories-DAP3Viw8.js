import{n}from"./rolldown-runtime-tkvu1Uhr.js";import{a}from"./iframe-RegOdudb.js";import{n as e,t}from"./ValidationEntry-BeBOqmZA.js";var i,r,o,s,c,l,u;function d(){return(d=n((()=>{e(),i=a(),r={title:`Components/ValidationEntry`,component:t,parameters:{layout:`centered`},tags:[`autodocs`],decorators:[n=>i.jsx(`div`,{style:{width:`100%`,maxWidth:450},children:i.jsx(n,{})})]},o={render:()=>i.jsx(t,{status:`pass`,rule:`valid-tool-name`,message:`All tool names follow the naming convention.`})},s={render:()=>i.jsx(t,{status:`warning`,rule:`description-length`,message:`Tool description exceeds recommended 200 character limit.`,path:`/tools/0/description`})},c={render:()=>i.jsx(t,{status:`fail`,rule:`required-field`,message:`Missing required field "inputSchema" in tool definition.`,path:`/tools/1/inputSchema`})},l={render:()=>i.jsxs(`div`,{className:`space-y-2`,children:[i.jsx(t,{status:`fail`,rule:`required-field`,message:`Missing required field "inputSchema" in tool definition.`,path:`/tools/1/inputSchema`}),i.jsx(t,{status:`warning`,rule:`description-length`,message:`Tool description exceeds recommended 200 character limit.`,path:`/tools/0/description`}),i.jsx(t,{status:`pass`,rule:`valid-tool-name`,message:`All tool names follow the naming convention.`}),i.jsx(t,{status:`pass`,rule:`unique-ids`,message:`All resource IDs are unique.`})]})},u=[`Pass`,`Warning`,`Fail`,`Multiple`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ValidationEntry
      status="pass"
      rule="valid-tool-name"
      message="All tool names follow the naming convention."
    />
  ),
}`,...o.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ValidationEntry
      status="warning"
      rule="description-length"
      message="Tool description exceeds recommended 200 character limit."
      path="/tools/0/description"
    />
  ),
}`,...s.parameters?.docs?.source}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ValidationEntry
      status="fail"
      rule="required-field"
      message='Missing required field "inputSchema" in tool definition.'
      path="/tools/1/inputSchema"
    />
  ),
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="space-y-2">
      <ValidationEntry
        status="fail"
        rule="required-field"
        message='Missing required field "inputSchema" in tool definition.'
        path="/tools/1/inputSchema"
      />
      <ValidationEntry
        status="warning"
        rule="description-length"
        message="Tool description exceeds recommended 200 character limit."
        path="/tools/0/description"
      />
      <ValidationEntry
        status="pass"
        rule="valid-tool-name"
        message="All tool names follow the naming convention."
      />
      <ValidationEntry
        status="pass"
        rule="unique-ids"
        message="All resource IDs are unique."
      />
    </div>
  ),
}`,...l.parameters?.docs?.source}}}})))()}d();export{c as Fail,l as Multiple,o as Pass,s as Warning,u as __namedExportsOrder,r as default};