import{n as e}from"./rolldown-runtime-DUjHZjTj.js";import{a as t}from"./iframe-DXucuMwM.js";import{n,t as r}from"./ValidationEntry-7nAfipTb.js";var i,a,o,s,c,l,u;function d(){return(d=e((()=>{n(),i=t(),a={title:`Components/ValidationEntry`,component:r,parameters:{layout:`centered`},tags:[`autodocs`],decorators:[e=>(0,i.jsx)(`div`,{style:{width:`100%`,maxWidth:450},children:(0,i.jsx)(e,{})})]},o={render:()=>(0,i.jsx)(r,{status:`pass`,rule:`valid-tool-name`,message:`All tool names follow the naming convention.`})},s={render:()=>(0,i.jsx)(r,{status:`warning`,rule:`description-length`,message:`Tool description exceeds recommended 200 character limit.`,path:`/tools/0/description`})},c={render:()=>(0,i.jsx)(r,{status:`fail`,rule:`required-field`,message:`Missing required field "inputSchema" in tool definition.`,path:`/tools/1/inputSchema`})},l={render:()=>(0,i.jsxs)(`div`,{className:`space-y-2`,children:[(0,i.jsx)(r,{status:`fail`,rule:`required-field`,message:`Missing required field "inputSchema" in tool definition.`,path:`/tools/1/inputSchema`}),(0,i.jsx)(r,{status:`warning`,rule:`description-length`,message:`Tool description exceeds recommended 200 character limit.`,path:`/tools/0/description`}),(0,i.jsx)(r,{status:`pass`,rule:`valid-tool-name`,message:`All tool names follow the naming convention.`}),(0,i.jsx)(r,{status:`pass`,rule:`unique-ids`,message:`All resource IDs are unique.`})]})},u=[`Pass`,`Warning`,`Fail`,`Multiple`],o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
}`,...l.parameters?.docs?.source}}}})))()}d();export{c as Fail,l as Multiple,o as Pass,s as Warning,u as __namedExportsOrder,a as default};