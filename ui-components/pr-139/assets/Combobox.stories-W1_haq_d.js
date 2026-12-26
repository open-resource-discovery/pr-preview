import{n}from"./rolldown-runtime-tkvu1Uhr.js";import{a}from"./iframe-RegOdudb.js";import{t}from"./react-CfMYCKR_.js";import{i,n as e,r,t as o}from"./SimpleCombobox-CuNxPIph.js";function s(){let[n,a]=c.useState(``),t=d.filter(a=>a.toLowerCase().includes(n.toLowerCase()));return l.jsx(`div`,{style:{width:`100%`,maxWidth:240},children:l.jsxs(r.Root,{onInputValueChange:n=>a(n),children:[l.jsx(r.Input,{placeholder:`Search fruits...`}),l.jsx(r.Portal,{children:l.jsx(r.Positioner,{children:l.jsx(r.Popup,{children:t.length===0?l.jsx(r.Empty,{children:`No fruits found.`}):t.map(n=>l.jsxs(r.Item,{value:n,children:[l.jsx(r.ItemIndicator,{}),n]},n))})})})]})})}var c,l,u,d,f,p,m,h,g;function _(){return(_=n((()=>{c=t(),i(),e(),l=a(),u={title:`Components/Combobox`,component:r.Root,parameters:{layout:`centered`},tags:[`autodocs`]},d=[`Apple`,`Banana`,`Cherry`,`Grape`,`Kiwi`,`Mango`,`Orange`,`Peach`,`Pear`,`Strawberry`],f={render:()=>l.jsx(s,{})},p={render:()=>l.jsx(`div`,{style:{width:`100%`,maxWidth:240},children:l.jsxs(r.Root,{children:[l.jsx(r.Input,{placeholder:`Type to search...`}),l.jsx(r.Portal,{children:l.jsx(r.Positioner,{children:l.jsx(r.Popup,{children:d.map(n=>l.jsxs(r.Item,{value:n,children:[l.jsx(r.ItemIndicator,{}),n]},n))})})})]})})},m=d.map(n=>({value:n.toLowerCase(),label:n})),h={render:()=>l.jsx(`div`,{style:{width:`100%`,maxWidth:240},children:l.jsx(o,{items:m,placeholder:`Pick a fruit...`,maxVisibleItems:5})})},g=[`Default`,`WithPlaceholder`,`Simple`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => <ComboboxExample />,
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div style={{ width: "100%", maxWidth: 240 }}>
      <Combobox.Root>
        <Combobox.Input placeholder="Type to search..." />
        <Combobox.Portal>
          <Combobox.Positioner>
            <Combobox.Popup>
              {fruits.map((fruit) => (
                <Combobox.Item key={fruit} value={fruit}>
                  <Combobox.ItemIndicator />
                  {fruit}
                </Combobox.Item>
              ))}
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
    </div>
  ),
}`,...p.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div style={{ width: "100%", maxWidth: 240 }}>
      <SimpleCombobox
        items={fruitItems}
        placeholder="Pick a fruit..."
        maxVisibleItems={5}
      />
    </div>
  ),
}`,...h.parameters?.docs?.source}}}})))()}_();export{f as Default,h as Simple,p as WithPlaceholder,g as __namedExportsOrder,u as default};