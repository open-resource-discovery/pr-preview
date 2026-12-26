import{n}from"./rolldown-runtime-tkvu1Uhr.js";import{a,n as e,r}from"./iframe-RegOdudb.js";import{n as i,t}from"./Breadcrumbs-DXvQnFQi.js";var o,s,c,l,u,d,f;function p(){return(p=n((()=>{i(),r(),o=a(),s={title:`Metadata UI/Breadcrumbs`,component:t,parameters:{layout:`padded`},tags:[`autodocs`]},c={args:{label:`Breadcrumb`,items:[{label:`Products`,href:`/products`},{label:`Customer Order`,href:`/products/customer-order`},{label:`Order API`}]}},l={args:{label:`Breadcrumb`,linkRender:n=>o.jsx(`a`,{href:`#`,...n}),items:[{label:`Landscapes`,href:`#`},{label:`Canary`,href:`#`},{label:`Overview`}]}},u={args:{label:`Breadcrumb`,maxItems:3,collapseLabel:`Show hidden levels`,items:[{label:`Products`,href:`#`},{label:`Sales`,href:`#`},{label:`Customer Order`,href:`#`},{label:`APIs`,href:`#`},{label:`Order API`}]}},d={parameters:{disableThemeRoot:!0,backgrounds:{value:`dark`}},render:()=>o.jsx(e,{defaultTheme:`dark`,style:{padding:24},children:o.jsx(t,{label:`Breadcrumb`,items:[{label:`Products`,href:`#`},{label:`Customer Order`,href:`#`},{label:`Order API`}]})})},f=[`Default`,`WithLinkRenderer`,`Collapsed`,`DarkMode`],c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Breadcrumb',
    items: [
      { label: 'Products', href: '/products' },
      { label: 'Customer Order', href: '/products/customer-order' },
      { label: 'Order API' },
    ],
  },
}`,...c.parameters?.docs?.source}}},l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Breadcrumb',
    // In an app this is \`(props) => <Link href={item.href!} {...props} />\`.
    linkRender: (props) => <a href="#" {...props} />,
    items: [
      { label: 'Landscapes', href: '#' },
      { label: 'Canary', href: '#' },
      { label: 'Overview' },
    ],
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Breadcrumb',
    maxItems: 3,
    collapseLabel: 'Show hidden levels',
    items: [
      { label: 'Products', href: '#' },
      { label: 'Sales', href: '#' },
      { label: 'Customer Order', href: '#' },
      { label: 'APIs', href: '#' },
      { label: 'Order API' },
    ],
  },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  parameters: { disableThemeRoot: true, backgrounds: { value: 'dark' } },
  render: () => (
    <ThemeRoot defaultTheme="dark" style={{ padding: 24 }}>
      <Breadcrumbs
        label="Breadcrumb"
        items={[
          { label: 'Products', href: '#' },
          { label: 'Customer Order', href: '#' },
          { label: 'Order API' },
        ]}
      />
    </ThemeRoot>
  ),
}`,...d.parameters?.docs?.source}}}})))()}p();export{u as Collapsed,d as DarkMode,c as Default,l as WithLinkRenderer,f as __namedExportsOrder,s as default};