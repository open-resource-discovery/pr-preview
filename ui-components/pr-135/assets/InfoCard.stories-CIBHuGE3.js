import{n as e}from"./rolldown-runtime-CRPlNszT.js";import{a as t}from"./iframe-PYi0r1W2.js";import{n,t as r}from"./Badge-D1itBPi7.js";import{n as i,t as a}from"./MarkdownText-CqDhLJsa.js";import{n as o,t as s}from"./CollapsibleSection-Dhi8ioms.js";import{n as c,t as l}from"./InfoCard-D9rhSO3X.js";var u,d,f,p,m,h;function g(){return(g=e((()=>{c(),o(),i(),n(),u=t(),d={title:`Components/InfoCard`,component:l,parameters:{layout:`centered`},tags:[`autodocs`],decorators:[e=>u.jsx(`div`,{style:{width:`100%`,maxWidth:450},children:u.jsx(e,{})})]},f={render:()=>u.jsxs(l,{children:[u.jsxs(l.Header,{children:[u.jsx(l.Icon,{}),u.jsxs(`div`,{className:`flex flex-col gap-0.5`,children:[u.jsx(l.Title,{children:`Echo Server`}),u.jsx(l.Subtitle,{children:`mock/echo v1.0.0`})]})]}),u.jsxs(l.Content,{children:[u.jsx(l.Section,{children:u.jsx(a,{text:`Server card auto-generated from live MCP connection to **mock/echo**.`})}),u.jsx(l.Section,{children:u.jsxs(s.Root,{children:[u.jsx(s.Trigger,{children:`Capabilities`}),u.jsx(s.Content,{children:u.jsxs(`div`,{className:`flex flex-wrap gap-1.5`,children:[u.jsx(r,{variant:`secondary`,size:`sm`,children:`Tools`}),u.jsx(r,{variant:`secondary`,size:`sm`,children:`Resources`}),u.jsx(r,{variant:`secondary`,size:`sm`,children:`Prompts`})]})})]})}),u.jsx(l.Section,{children:u.jsxs(s.Root,{children:[u.jsxs(s.Trigger,{children:[u.jsx(r,{variant:`outline`,size:`sm`,children:`3`}),`Tools`]}),u.jsx(s.Content,{children:u.jsxs(`div`,{className:`flex flex-col gap-2`,children:[u.jsx(`p`,{className:`text-xs text-muted-foreground`,children:`echo — Echoes back the input text`}),u.jsx(`p`,{className:`text-xs text-muted-foreground`,children:`reverse — Reverses the input string`}),u.jsx(`p`,{className:`text-xs text-muted-foreground`,children:`uppercase — Converts to uppercase`})]})})]})})]})]})},p={render:()=>u.jsxs(l,{children:[u.jsxs(l.Header,{children:[u.jsx(l.Icon,{children:u.jsx(`svg`,{xmlns:`http://www.w3.org/2000/svg`,width:`20`,height:`20`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,className:`text-muted-foreground`,children:u.jsx(`path`,{d:`M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z`})})}),u.jsxs(`div`,{className:`flex flex-col gap-0.5`,children:[u.jsx(l.Title,{children:`Weather Service`}),u.jsx(l.Subtitle,{children:`Provides real-time weather data`})]})]}),u.jsx(l.Content,{children:u.jsx(l.Section,{children:u.jsx(a,{text:`Get current weather, forecasts, and historical data for any location worldwide.

- Temperature
- Humidity
- Wind speed`})})})]})},m={render:()=>u.jsxs(l,{children:[u.jsx(l.Header,{children:u.jsxs(`div`,{className:`flex flex-col gap-0.5`,children:[u.jsx(l.Title,{children:`Documentation`}),u.jsx(l.Subtitle,{children:`API Reference`})]})}),u.jsx(l.Content,{children:u.jsx(l.Section,{children:u.jsx(a,{text:`## Getting Started

Install the package:

\`\`\`bash
npm install @open-resource-discovery/ui-components
\`\`\`

Then import and use:

\`\`\`tsx
import { InfoCard } from '@open-resource-discovery/ui-components';
\`\`\``})})})]})},h=[`Default`,`WithCustomIcon`,`MarkdownOnly`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: () => (
    <InfoCard>
      <InfoCard.Header>
        <InfoCard.Icon />
        <div className="flex flex-col gap-0.5">
          <InfoCard.Title>Echo Server</InfoCard.Title>
          <InfoCard.Subtitle>mock/echo v1.0.0</InfoCard.Subtitle>
        </div>
      </InfoCard.Header>
      <InfoCard.Content>
        <InfoCard.Section>
          <MarkdownText text="Server card auto-generated from live MCP connection to **mock/echo**." />
        </InfoCard.Section>
        <InfoCard.Section>
          <CollapsibleSection.Root>
            <CollapsibleSection.Trigger>Capabilities</CollapsibleSection.Trigger>
            <CollapsibleSection.Content>
              <div className="flex flex-wrap gap-1.5">
                <Badge variant="secondary" size="sm">Tools</Badge>
                <Badge variant="secondary" size="sm">Resources</Badge>
                <Badge variant="secondary" size="sm">Prompts</Badge>
              </div>
            </CollapsibleSection.Content>
          </CollapsibleSection.Root>
        </InfoCard.Section>
        <InfoCard.Section>
          <CollapsibleSection.Root>
            <CollapsibleSection.Trigger>
              <Badge variant="outline" size="sm">3</Badge>
              Tools
            </CollapsibleSection.Trigger>
            <CollapsibleSection.Content>
              <div className="flex flex-col gap-2">
                <p className="text-xs text-muted-foreground">echo — Echoes back the input text</p>
                <p className="text-xs text-muted-foreground">reverse — Reverses the input string</p>
                <p className="text-xs text-muted-foreground">uppercase — Converts to uppercase</p>
              </div>
            </CollapsibleSection.Content>
          </CollapsibleSection.Root>
        </InfoCard.Section>
      </InfoCard.Content>
    </InfoCard>
  ),
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => (
    <InfoCard>
      <InfoCard.Header>
        <InfoCard.Icon>
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-muted-foreground">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
          </svg>
        </InfoCard.Icon>
        <div className="flex flex-col gap-0.5">
          <InfoCard.Title>Weather Service</InfoCard.Title>
          <InfoCard.Subtitle>Provides real-time weather data</InfoCard.Subtitle>
        </div>
      </InfoCard.Header>
      <InfoCard.Content>
        <InfoCard.Section>
          <MarkdownText text={'Get current weather, forecasts, and historical data for any location worldwide.\\n\\n- Temperature\\n- Humidity\\n- Wind speed'} />
        </InfoCard.Section>
      </InfoCard.Content>
    </InfoCard>
  ),
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: () => (
    <InfoCard>
      <InfoCard.Header>
        <div className="flex flex-col gap-0.5">
          <InfoCard.Title>Documentation</InfoCard.Title>
          <InfoCard.Subtitle>API Reference</InfoCard.Subtitle>
        </div>
      </InfoCard.Header>
      <InfoCard.Content>
        <InfoCard.Section>
          <MarkdownText text={\`## Getting Started

Install the package:

\\\`\\\`\\\`bash
npm install @open-resource-discovery/ui-components
\\\`\\\`\\\`

Then import and use:

\\\`\\\`\\\`tsx
import { InfoCard } from '@open-resource-discovery/ui-components';
\\\`\\\`\\\`\`} />
        </InfoCard.Section>
      </InfoCard.Content>
    </InfoCard>
  ),
}`,...m.parameters?.docs?.source}}}})))()}g();export{f as Default,m as MarkdownOnly,p as WithCustomIcon,h as __namedExportsOrder,d as default};