import{n}from"./rolldown-runtime-tkvu1Uhr.js";import{a}from"./iframe-RegOdudb.js";import{n as e,t}from"./Field-CS5of5hE.js";import{n as i,t as r}from"./Input-DBkkqJDn.js";var o,s,c,l,u,d,f;function p(){return(p=n((()=>{e(),i(),o=a(),s={title:`Components/Field`,component:t.Root,parameters:{layout:`centered`},tags:[`autodocs`],decorators:[n=>o.jsx(`div`,{className:`w-full max-w-[320px]`,children:o.jsx(n,{})})]},c={render:()=>o.jsxs(t.Root,{children:[o.jsx(t.Label,{children:`Email`}),o.jsx(r,{placeholder:`name@example.com`})]})},l={render:()=>o.jsxs(t.Root,{children:[o.jsx(t.Label,{children:`Username`}),o.jsx(r,{placeholder:`johndoe`}),o.jsx(t.Description,{children:`This is your public display name.`})]})},u={render:()=>o.jsxs(t.Root,{invalid:!0,children:[o.jsx(t.Label,{children:`Email`}),o.jsx(r,{placeholder:`name@example.com`}),o.jsx(t.Error,{children:`Please enter a valid email address.`})]})},d={render:()=>o.jsxs(t.Root,{invalid:!0,children:[o.jsx(t.Label,{children:`Password`}),o.jsx(r,{type:`password`,placeholder:`Enter password`}),o.jsx(t.Description,{children:`Must be at least 8 characters.`}),o.jsx(t.Error,{children:`Password is too short.`})]})},f=[`Default`,`WithDescription`,`WithError`,`Complete`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Field.Root>
      <Field.Label>Email</Field.Label>
      <Input placeholder="name@example.com" />
    </Field.Root>
  ),
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Field.Root>
      <Field.Label>Username</Field.Label>
      <Input placeholder="johndoe" />
      <Field.Description>This is your public display name.</Field.Description>
    </Field.Root>
  ),
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Field.Root invalid>
      <Field.Label>Email</Field.Label>
      <Input placeholder="name@example.com" />
      <Field.Error>Please enter a valid email address.</Field.Error>
    </Field.Root>
  ),
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Field.Root invalid>
      <Field.Label>Password</Field.Label>
      <Input type="password" placeholder="Enter password" />
      <Field.Description>Must be at least 8 characters.</Field.Description>
      <Field.Error>Password is too short.</Field.Error>
    </Field.Root>
  ),
}`,...d.parameters?.docs?.source}}}})))()}p();export{d as Complete,c as Default,l as WithDescription,u as WithError,f as __namedExportsOrder,s as default};