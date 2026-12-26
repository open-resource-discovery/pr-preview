import{n as e,o as t}from"./rolldown-runtime-CRPlNszT.js";import{a as n}from"./iframe-DX1sH2lc.js";import{t as r}from"./react-syxMR-cc.js";import{r as i,t as a}from"./Button-DtdjAFOS.js";import{n as o,t as s}from"./Field-B3C6cM1c.js";import{n as c,t as l}from"./Dialog-BftyOh37.js";import{n as u,t as d}from"./Input-CUG1fAP-.js";import{n as f,t as p}from"./Textarea-_KcaZczt.js";var m,h,g;function _(){return(_=e((()=>{m=t(r(),1),c(),h=n(),g=m.forwardRef(({trigger:e,title:t,description:n,children:r,footer:i,open:a,defaultOpen:o,onOpenChange:s,showClose:c=!0,...u},d)=>h.jsxs(l.Root,{open:a,defaultOpen:o,onOpenChange:s,children:[e!==null&&h.jsx(l.Trigger,{render:e}),h.jsxs(l.Portal,{children:[h.jsx(l.Backdrop,{}),h.jsxs(l.Popup,{ref:d,...u,children:[(t!==null||n!==null)&&h.jsxs(`div`,{className:`ordu:mb-4`,children:[t!==null&&h.jsx(l.Title,{children:t}),n!==null&&h.jsx(l.Description,{children:n})]}),r,i!==null&&h.jsx(`div`,{className:`ordu:mt-6 ordu:flex ordu:justify-end ordu:gap-2`,children:i}),c&&h.jsx(l.Close,{"aria-label":`Close`,className:`ordu:absolute ordu:right-4 ordu:top-4 ordu:inline-flex ordu:h-6 ordu:w-6 ordu:items-center ordu:justify-center ordu:rounded-sm ordu:text-muted-foreground ordu:opacity-70 ordu:transition-opacity ordu:hover:opacity-100 ordu:focus-visible:outline-none ordu:focus-visible:ring-2 ordu:focus-visible:ring-ring`,children:h.jsxs(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`14`,height:`14`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[h.jsx(`path`,{d:`M18 6 6 18`}),h.jsx(`path`,{d:`m6 6 12 12`})]})})]})]})]})),g.displayName=`SimpleDialog`})))()}var v,y,b,x,S,C,w;function T(){return(T=e((()=>{c(),_(),i(),u(),f(),o(),v=n(),y={title:`Components/Dialog`,component:l.Root,parameters:{layout:`centered`,docs:{story:{inline:!1,height:`420px`}}},tags:[`autodocs`]},b={render:()=>v.jsxs(l.Root,{children:[v.jsx(l.Trigger,{render:v.jsx(a,{children:`Open dialog`})}),v.jsxs(l.Portal,{children:[v.jsx(l.Backdrop,{}),v.jsxs(l.Popup,{children:[v.jsx(l.Title,{children:`Are you sure?`}),v.jsx(l.Description,{children:`This action cannot be undone. This will permanently delete the connection.`}),v.jsxs(`div`,{className:`mt-6 flex justify-end gap-2`,children:[v.jsx(l.Close,{render:v.jsx(a,{variant:`outline`,children:`Cancel`})}),v.jsx(l.Close,{render:v.jsx(a,{variant:`destructive`,children:`Delete`})})]})]})]})]})},x={render:()=>v.jsxs(l.Root,{children:[v.jsx(l.Trigger,{render:v.jsx(a,{children:`Edit profile`})}),v.jsxs(l.Portal,{children:[v.jsx(l.Backdrop,{}),v.jsxs(l.Popup,{children:[v.jsx(l.Title,{children:`Edit profile`}),v.jsx(l.Description,{children:`Update your profile details and click save.`}),v.jsxs(`div`,{className:`mt-4 flex flex-col gap-4`,children:[v.jsxs(s.Root,{children:[v.jsx(s.Label,{children:`Name`}),v.jsx(d,{defaultValue:`Jane Doe`})]}),v.jsxs(s.Root,{children:[v.jsx(s.Label,{children:`Bio`}),v.jsx(p,{defaultValue:`Building things on the open web.`,rows:3})]})]}),v.jsxs(`div`,{className:`mt-6 flex justify-end gap-2`,children:[v.jsx(l.Close,{render:v.jsx(a,{variant:`outline`,children:`Cancel`})}),v.jsx(l.Close,{render:v.jsx(a,{children:`Save`})})]})]})]})]})},S={render:()=>v.jsx(g,{trigger:v.jsx(a,{children:`Open simple`}),title:`Welcome`,description:`A SimpleDialog wraps the compound parts with a clean API.`,footer:v.jsxs(v.Fragment,{children:[v.jsx(l.Close,{render:v.jsx(a,{variant:`outline`,children:`Cancel`})}),v.jsx(l.Close,{render:v.jsx(a,{children:`Continue`})})]}),children:v.jsx(`p`,{className:`text-sm`,children:`Anything you put inside renders in the body.`})})},C={render:()=>v.jsx(g,{trigger:v.jsx(a,{variant:`destructive`,children:`Delete account`}),title:`Delete account?`,description:`This action is permanent. Your data will be unrecoverable.`,footer:v.jsxs(v.Fragment,{children:[v.jsx(l.Close,{render:v.jsx(a,{variant:`outline`,children:`Cancel`})}),v.jsx(l.Close,{render:v.jsx(a,{variant:`destructive`,children:`Delete`})})]})})},w=[`Default`,`WithForm`,`Simple`,`SimpleConfirm`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Dialog.Root>
      <Dialog.Trigger render={<Button>Open dialog</Button>} />
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Popup>
          <Dialog.Title>Are you sure?</Dialog.Title>
          <Dialog.Description>
            This action cannot be undone. This will permanently delete the connection.
          </Dialog.Description>
          <div className="mt-6 flex justify-end gap-2">
            <Dialog.Close render={<Button variant="outline">Cancel</Button>} />
            <Dialog.Close render={<Button variant="destructive">Delete</Button>} />
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  ),
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Dialog.Root>
      <Dialog.Trigger render={<Button>Edit profile</Button>} />
      <Dialog.Portal>
        <Dialog.Backdrop />
        <Dialog.Popup>
          <Dialog.Title>Edit profile</Dialog.Title>
          <Dialog.Description>Update your profile details and click save.</Dialog.Description>
          <div className="mt-4 flex flex-col gap-4">
            <Field.Root>
              <Field.Label>Name</Field.Label>
              <Input defaultValue="Jane Doe" />
            </Field.Root>
            <Field.Root>
              <Field.Label>Bio</Field.Label>
              <Textarea defaultValue="Building things on the open web." rows={3} />
            </Field.Root>
          </div>
          <div className="mt-6 flex justify-end gap-2">
            <Dialog.Close render={<Button variant="outline">Cancel</Button>} />
            <Dialog.Close render={<Button>Save</Button>} />
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  ),
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => (
    <SimpleDialog
      trigger={<Button>Open simple</Button>}
      title="Welcome"
      description="A SimpleDialog wraps the compound parts with a clean API."
      footer={
        <>
          <Dialog.Close render={<Button variant="outline">Cancel</Button>} />
          <Dialog.Close render={<Button>Continue</Button>} />
        </>
      }
    >
      <p className="text-sm">Anything you put inside renders in the body.</p>
    </SimpleDialog>
  ),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => (
    <SimpleDialog
      trigger={<Button variant="destructive">Delete account</Button>}
      title="Delete account?"
      description="This action is permanent. Your data will be unrecoverable."
      footer={
        <>
          <Dialog.Close render={<Button variant="outline">Cancel</Button>} />
          <Dialog.Close render={<Button variant="destructive">Delete</Button>} />
        </>
      }
    />
  ),
}`,...C.parameters?.docs?.source}}}})))()}T();export{b as Default,S as Simple,C as SimpleConfirm,x as WithForm,w as __namedExportsOrder,y as default};