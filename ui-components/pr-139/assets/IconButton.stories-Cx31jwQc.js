import{n}from"./rolldown-runtime-tkvu1Uhr.js";import{a}from"./iframe-RegOdudb.js";import{t}from"./react-CfMYCKR_.js";import{n as r,t as i}from"./IconButton-C1w2-eaK.js";var e,o,s,c,l,u,d,f,p;function m(){return(m=n((()=>{e=t(),r(),o=a(),s=o.jsx(`svg`,{"aria-hidden":`true`,viewBox:`0 0 24 24`,width:`16`,height:`16`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:o.jsx(`path`,{d:`M11.5 2.8 14 8l5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4L9 8Z`})}),c=o.jsx(`svg`,{"aria-hidden":`true`,viewBox:`0 0 24 24`,width:`16`,height:`16`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:o.jsx(`path`,{d:`M20 6 9 17l-5-5`})}),l={title:`Metadata UI/IconButton`,component:i,parameters:{layout:`centered`},tags:[`autodocs`]},u={args:{icon:s,label:`Favourite`}},d={args:{icon:s,activeIcon:c,label:`Favourite`,variant:`ghost`,size:`icon`},render:n=>{let[a,t]=e.useState(!1),r=e.useRef(void 0);return e.useEffect(()=>()=>clearTimeout(r.current),[]),o.jsx(i,{...n,active:a,label:a?`Favourited`:`Favourite`,onClick:()=>{t(!0),clearTimeout(r.current),r.current=setTimeout(()=>t(!1),2e3)}})}},f={args:{icon:s,label:`Favourite`,variant:`outline`,size:`sm`}},p=[`Default`,`TwoIcons`,`Outline`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    icon: StarIcon,
    label: 'Favourite',
  },
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    icon: StarIcon,
    activeIcon: CheckIcon,
    label: 'Favourite',
    variant: 'ghost',
    size: 'icon',
  },
  render: (args) => {
    const [active, setActive] = useState(false);
    const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

    useEffect(() => () => clearTimeout(timer.current), []);

    return (
      <IconButton
        {...args}
        active={active}
        label={active ? 'Favourited' : 'Favourite'}
        onClick={() => {
          setActive(true);
          clearTimeout(timer.current);
          timer.current = setTimeout(() => setActive(false), 2000);
        }}
      />
    );
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    icon: StarIcon,
    label: 'Favourite',
    variant: 'outline',
    size: 'sm',
  },
}`,...f.parameters?.docs?.source}}}})))()}m();export{u as Default,f as Outline,d as TwoIcons,p as __namedExportsOrder,l as default};