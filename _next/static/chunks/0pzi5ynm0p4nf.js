(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,13321,a=>{"use strict";var b=a.i(91398),c=a.i(17819),d=a.i(91788);let e=a=>(a+1)%1e6;var f=a.i(14985),g=a.i(19856),h=a.i(23139),i=a.i(23759),j=a.i(91573),k=a.i(6952),l=a.i(46958),m=a.i(47965);function n(a,b){return c=>{if("string"!=typeof c||0===c.trim().length)throw Error(b);return`${a}-${c}`}}var o=a.i(75511),p=a.i(91126),q=a.i(17346),r=a.i(80634);let[s,t]=(0,r.f)("Tabs component was not found in the tree");var u={root:"m_89d60db1","list--default":"m_576c9d4",list:"m_89d33d6d",tab:"m_4ec4dce6",panel:"m_b0c91715",tabSection:"m_fc420b1f",tabLabel:"m_42bbd1ae","tab--default":"m_539e827b","list--outline":"m_6772fbd5","tab--outline":"m_b59ab47c","tab--pills":"m_c3381914"};let v=(0,j.$)(a=>{let c=(0,p.f)("TabsList",null,a),{children:d,className:e,grow:f,justify:g,classNames:i,styles:j,style:k,mod:l,...m}=c,n=t();return(0,b.jsx)(h.f,{...n.getStyles("list",{className:e,style:k,classNames:i,styles:j,props:c,variant:n.variant}),role:"tablist",variant:n.variant,mod:[{grow:f,orientation:n.orientation,placement:"vertical"===n.orientation&&n.placement,inverted:n.inverted},l],"aria-orientation":n.orientation,__vars:{"--tabs-justify":g},...m,children:d})});v.classes=u,v.displayName="@mantine/core/TabsList";var w=a.i(346);let x=(0,j.$)(a=>{let c=(0,p.f)("TabsPanel",null,a),{children:e,className:f,value:g,classNames:i,styles:j,style:k,mod:l,keepMounted:m,...n}=c,o=(0,w.l)(),q=t();(0,d.useEffect)(()=>(q.setMountedPanel(g,!0),()=>{q.setMountedPanel(g,!1)}),[g]);let r=q.value===g,s=q.keepMounted||m,u="display-none"!==q.keepMountedMode,v=s&&u&&"test"!==o?(0,b.jsx)(d.Activity,{mode:r?"visible":"hidden",children:e}):s||r?e:null;return(0,b.jsx)(h.f,{...q.getStyles("panel",{className:f,classNames:i,styles:j,style:[k,r?void 0:{display:"none"}],props:c}),mod:[{orientation:q.orientation},l],role:"tabpanel",id:q.getPanelId(g),"aria-labelledby":q.getTabId(g),...n,children:v})});function y(a,b){let c=a;for(;(c=c.parentElement)&&!c.matches(b););return c}function z(a,b,c){for(let c=a-1;c>=0;c-=1)if(!b[c].disabled)return c;if(c){for(let a=b.length-1;a>-1;a-=1)if(!b[a].disabled)return a}return a}function A(a,b,c){for(let c=a+1;c<b.length;c+=1)if(!b[c].disabled)return c;if(c){for(let a=0;a<b.length;a+=1)if(!b[a].disabled)return a}return a}x.classes=u,x.displayName="@mantine/core/TabsPanel";var B=a.i(97046),C=a.i(96859),D=a.i(22046);let E=(0,j.$)(a=>{let c=(0,p.f)("TabsTab",null,a),{className:d,children:e,rightSection:f,leftSection:g,value:h,onClick:i,onKeyDown:j,disabled:k,color:l,style:m,classNames:n,styles:q,vars:r,mod:s,tabIndex:u,...v}=c,w=(0,C.i)(),{dir:x}=(0,B.f)(),E=t(),F=h===E.value,G={classNames:n,styles:q,props:c};return(0,b.jsxs)(D.f,{...E.getStyles("tab",{className:d,style:m,variant:E.variant,...G}),disabled:k,unstyled:E.unstyled,variant:E.variant,mod:[{active:F,disabled:k,orientation:E.orientation,inverted:E.inverted,placement:"vertical"===E.orientation&&E.placement},s],role:"tab",id:E.getTabId(h),"aria-selected":F,tabIndex:void 0!==u?u:F||null===E.value?0:-1,"aria-controls":E.mountedPanels.current.has(h)?E.getPanelId(h):void 0,onClick:a=>{E.onChange(E.allowTabDeactivation&&h===E.value?null:h),i?.(a)},__vars:{"--tabs-color":l?(0,o.f)(l,w):void 0},onKeyDown:function({parentSelector:a,siblingSelector:b,onKeyDown:c,loop:d=!0,activateOnFocus:e=!1,dir:f="rtl",orientation:g}){return h=>{c?.(h);let i=Array.from(y(h.currentTarget,a)?.querySelectorAll(b)||[]).filter(b=>{var c;return c=h.currentTarget,y(c,a)===y(b,a)}),j=i.findIndex(a=>h.currentTarget===a),k=A(j,i,d),l=z(j,i,d),m="rtl"===f?l:k,n="rtl"===f?k:l;switch(h.key){case"ArrowRight":"horizontal"===g&&(h.stopPropagation(),h.preventDefault(),i[m].focus(),e&&i[m].click());break;case"ArrowLeft":"horizontal"===g&&(h.stopPropagation(),h.preventDefault(),i[n].focus(),e&&i[n].click());break;case"ArrowUp":"vertical"===g&&(h.stopPropagation(),h.preventDefault(),i[l].focus(),e&&i[l].click());break;case"ArrowDown":"vertical"===g&&(h.stopPropagation(),h.preventDefault(),i[k].focus(),e&&i[k].click());break;case"Home":{h.stopPropagation(),h.preventDefault();let a=i[A(-1,i,!1)];a?.focus(),e&&a?.getAttribute("aria-selected")!=="true"&&a?.click();break}case"End":{h.stopPropagation(),h.preventDefault();let a=i[z(i.length,i,!1)];a?.focus(),e&&a?.getAttribute("aria-selected")!=="true"&&a?.click()}}}}({siblingSelector:'[role="tab"]',parentSelector:'[role="tablist"]',activateOnFocus:E.activateTabWithKeyboard,loop:E.loop,orientation:E.orientation||"horizontal",dir:x,onKeyDown:j}),...v,children:[g&&(0,b.jsx)("span",{...E.getStyles("tabSection",G),"data-position":"left",children:g}),e&&(0,b.jsx)("span",{...E.getStyles("tabLabel",G),children:e}),f&&(0,b.jsx)("span",{...E.getStyles("tabSection",G),"data-position":"right",children:f})]})});E.classes=u,E.displayName="@mantine/core/TabsTab";let F="Tabs.Tab or Tabs.Panel component was rendered with invalid value or without value",G={keepMounted:!0,keepMountedMode:"activity",orientation:"horizontal",loop:!0,activateTabWithKeyboard:!0,variant:"default",placement:"left"},H=(0,i.f)((a,{radius:b,color:c,autoContrast:d})=>({root:{"--tabs-radius":(0,m.V)(b),"--tabs-color":(0,o.f)(c,a),"--tabs-text-color":(0,k.f)(d,a)?(0,l.p)({color:c,theme:a,autoContrast:d}):void 0}})),I=(0,j.$)(a=>{let c=(0,p.f)("Tabs",G,a),{defaultValue:i,value:j,onChange:k,orientation:l,children:m,loop:o,id:r,activateTabWithKeyboard:t,allowTabDeactivation:v,variant:w,color:x,radius:y,inverted:z,placement:A,keepMounted:B,keepMountedMode:C,classNames:D,styles:E,unstyled:I,className:J,style:K,vars:L,autoContrast:M,mod:N,attributes:O,...P}=c,Q=(0,f.f)(r),R=(0,d.useRef)(new Set),S=function(){let[,a]=(0,d.useReducer)(e,0);return a}(),T=(0,d.useCallback)((a,b)=>{let c=R.current;b&&!c.has(a)?(c.add(a),S()):!b&&c.has(a)&&(c.delete(a),S())},[]),[U,V]=(0,g.f)({value:j,defaultValue:i,finalValue:null,onChange:k}),W=(0,q.f)({name:"Tabs",props:c,classes:u,className:J,style:K,classNames:D,styles:E,unstyled:I,attributes:O,vars:L,varsResolver:H});return(0,b.jsx)(s,{value:{placement:A,value:U,orientation:l,id:Q,loop:o,activateTabWithKeyboard:t,getTabId:n(`${Q}-tab`,F),getPanelId:n(`${Q}-panel`,F),onChange:V,allowTabDeactivation:v,variant:w,color:x,radius:y,inverted:z,keepMounted:B,keepMountedMode:C,unstyled:I,getStyles:W,mountedPanels:R,setMountedPanel:T},children:(0,b.jsx)(h.f,{id:Q,variant:w,mod:[{orientation:l,inverted:"horizontal"===l&&z,placement:"vertical"===l&&A},N],...W("root"),...P,children:m})})});I.classes=u,I.varsResolver=H,I.displayName="@mantine/core/Tabs",I.Tab=E,I.Panel=x,I.List=v;var J=a.i(32305);let K=(0,J.f)("outline","adjustments","Adjustments",[["path",{d:"M4 10a2 2 0 1 0 4 0a2 2 0 0 0 -4 0",key:"svg-0"}],["path",{d:"M6 4v4",key:"svg-1"}],["path",{d:"M6 12v8",key:"svg-2"}],["path",{d:"M10 16a2 2 0 1 0 4 0a2 2 0 0 0 -4 0",key:"svg-3"}],["path",{d:"M12 4v10",key:"svg-4"}],["path",{d:"M12 18v2",key:"svg-5"}],["path",{d:"M16 7a2 2 0 1 0 4 0a2 2 0 0 0 -4 0",key:"svg-6"}],["path",{d:"M18 4v1",key:"svg-7"}],["path",{d:"M18 9v11",key:"svg-8"}]]),L=(0,J.f)("outline","arrow-bar-up","ArrowBarUp",[["path",{d:"M12 4l0 10",key:"svg-0"}],["path",{d:"M12 4l4 4",key:"svg-1"}],["path",{d:"M12 4l-4 4",key:"svg-2"}],["path",{d:"M4 20l16 0",key:"svg-3"}]]),M=(0,J.f)("outline","code","Code",[["path",{d:"M7 8l-4 4l4 4",key:"svg-0"}],["path",{d:"M17 8l4 4l-4 4",key:"svg-1"}],["path",{d:"M14 4l-4 16",key:"svg-2"}]]),N=(0,J.f)("outline","file-text","FileText",[["path",{d:"M14 3v4a1 1 0 0 0 1 1h4",key:"svg-0"}],["path",{d:"M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2",key:"svg-1"}],["path",{d:"M9 9l1 0",key:"svg-2"}],["path",{d:"M9 13l6 0",key:"svg-3"}],["path",{d:"M9 17l6 0",key:"svg-4"}]]);var O=a.i(3828),P=a.i(20770),Q=a.i(95154);function R({color:a,theme:b,defaultShade:c}){let d=(0,Q.f)({color:a,theme:b});return d.isThemeColor?void 0===d.shade?`var(--mantine-color-${d.color}-${c})`:`var(${d.variable})`:a}var S={root:"m_bcb3f3c2"};let T={color:"yellow"},U=(0,i.f)((a,{color:b})=>({root:{"--mark-bg-dark":R({color:b,theme:a,defaultShade:5}),"--mark-bg-light":R({color:b,theme:a,defaultShade:2})}})),V=(0,j.$)(a=>{let c=(0,p.f)("Mark",T,a),{classNames:d,className:e,style:f,styles:g,unstyled:i,vars:j,color:k,variant:l,attributes:m,...n}=c,o=(0,q.f)({name:"Mark",props:c,className:e,style:f,classes:S,classNames:d,styles:g,unstyled:i,attributes:m,vars:j,varsResolver:U});return(0,b.jsx)(h.f,{component:"mark",variant:l,...o("root"),...n})});V.classes=S,V.varsResolver=U,V.displayName="@mantine/core/Mark";var W=a.i(38248);function X(a){return a.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&")}function Y(a,b){let c="",d=0;for(let e of a){let a=e.normalize("NFD").replace(/(?=\p{M})[\p{Diacritic}\p{Script=Inherited}\p{Script=Arabic}]/gu,"");if(c+=a,b)for(let c=0;c<a.length;c+=1)b.push(d);d+=e.length}return b?.push(a.length),c}let Z={color:"yellow",wholeWord:!1,caseInsensitive:!0,accentInsensitive:!0},$=(0,P.f)(a=>{let{unstyled:c,children:d,highlight:e,highlightStyles:f,color:g,wholeWord:h,caseInsensitive:i,accentInsensitive:j,...k}=(0,p.f)("Highlight",Z,a),l=Array.isArray(e)&&"object"==typeof e[0],m=new Map,n=a=>{let b=a;return i&&(b=b.toLowerCase()),j&&(b=Y(b)),b},o=function(a,b,c={}){if(null==b)return[{chunk:a,highlighted:!1}];let{wholeWord:d=!1,caseInsensitive:e=!0,accentInsensitive:f=!0}=c,g=(Array.isArray(b)?b:[b]).map(a=>(f?Y(a):a).trim()).filter(Boolean).sort((a,b)=>b.length-a.length).map(X);if(!g.length)return[{chunk:a,highlighted:!1}];let h=a=>d?`(?<![\\p{L}\\p{N}_]\\p{M}*)(${a})(?![\\p{L}\\p{M}\\p{N}_])`:`(${a})`,i=`${e?"i":""}${d?"u":""}`,j=RegExp(h(g.join("|")),`g${i}`);return f?function(a,b,c){let d,e,f=[],g=Y(a,f),h=a=>f[a]!==f[a-1],i=[],j=0;for(;null!==(d=b.exec(g));){let k=d.index;if(h(k)&&!h(b.lastIndex)){let a=(e??=c()).find(a=>(a.lastIndex=k,a.test(g)&&h(a.lastIndex)));a&&(b.lastIndex=a.lastIndex)}if(!h(k)||!h(b.lastIndex)){for(b.lastIndex=k+1;!h(b.lastIndex);)b.lastIndex+=1;continue}let l=f[k],m=f[b.lastIndex];l>j&&i.push({chunk:a.slice(j,l),highlighted:!1}),i.push({chunk:a.slice(l,m),highlighted:!0}),j=m}return j<a.length&&i.push({chunk:a.slice(j),highlighted:!1}),i.filter(({chunk:a})=>a)}(a,j,()=>g.map(a=>RegExp(h(a),`y${i}`))):a.split(j).map((a,b)=>({chunk:a,highlighted:b%2==1})).filter(({chunk:a})=>a)}(d,l?e.map(a=>(a.color&&m.set(n(a.text),a.color),a.text)):Array.isArray(e)?e:[e],{wholeWord:h,caseInsensitive:i,accentInsensitive:j});return(0,b.jsx)(W.f,{unstyled:c,...k,__staticSelector:"Highlight",children:o.map(({chunk:a,highlighted:d},e)=>d?(0,b.jsx)(V,{unstyled:c,color:m.get(n(a))||g,style:f,"data-highlight":a,children:a},e):(0,b.jsx)("span",{children:a},e))})});$.classes=W.f.classes,$.displayName="@mantine/core/Highlight";var _=a.i(78593);let[aa,ab]=(0,r.f)("Table component was not found in the tree");var ac={table:"m_b23fa0ef",th:"m_4e7aa4f3",tr:"m_4e7aa4fd",td:"m_4e7aa4ef",tbody:"m_b2404537",thead:"m_b242d975",caption:"m_9e5a3ac7",scrollContainer:"m_a100c15",scrollContainerInner:"m_62259741"};function ad(a,c){let d=`Table${a.charAt(0).toUpperCase()}${a.slice(1)}`,e=(0,j.$)(e=>{let f=(0,p.f)(d,{},e),{classNames:g,className:i,style:j,styles:k,...l}=f,m=ab();return(0,b.jsx)(h.f,{component:a,...function(a,b){if(!b)return;let c={};return b.columnBorder&&a.withColumnBorders&&(c["data-with-column-border"]=!0),b.rowBorder&&a.withRowBorders&&(c["data-with-row-border"]=!0),b.striped&&a.striped&&(c["data-striped"]=a.striped),b.highlightOnHover&&a.highlightOnHover&&(c["data-hover"]=!0),b.captionSide&&a.captionSide&&(c["data-side"]=a.captionSide),b.stickyHeader&&a.stickyHeader&&(c["data-sticky"]=!0),c}(m,c),...m.getStyles(a,{className:i,classNames:g,style:j,styles:k,props:f}),...l})});return e.displayName=`@mantine/core/${d}`,e.classes=ac,e}let ae=ad("th",{columnBorder:!0}),af=ad("td",{columnBorder:!0}),ag=ad("tr",{rowBorder:!0,striped:!0,highlightOnHover:!0}),ah=ad("thead",{stickyHeader:!0}),ai=ad("tbody"),aj=ad("tfoot"),ak=ad("caption",{captionSide:!0});function al({data:a}){return(0,b.jsxs)(b.Fragment,{children:[a.caption&&(0,b.jsx)(ak,{children:a.caption}),a.head&&(0,b.jsx)(ah,{children:(0,b.jsx)(ag,{children:a.head.map((a,c)=>(0,b.jsx)(ae,{children:a},c))})}),a.body&&(0,b.jsx)(ai,{children:a.body.map((a,c)=>(0,b.jsx)(ag,{children:a.map((a,c)=>(0,b.jsx)(af,{children:a},c))},c))}),a.foot&&(0,b.jsx)(aj,{children:(0,b.jsx)(ag,{children:a.foot.map((a,c)=>(0,b.jsx)(ae,{children:a},c))})})]})}al.displayName="@mantine/core/TableDataRenderer";var am=a.i(29100);let an={type:"scrollarea"},ao=(0,i.f)((a,{minWidth:b,maxHeight:c,type:d})=>({scrollContainer:{"--table-min-width":(0,_.t)(b),"--table-max-height":(0,_.t)(c),"--table-overflow":"native"===d?"auto":void 0}})),ap=(0,j.$)(a=>{let c=(0,p.f)("TableScrollContainer",an,a),{classNames:d,className:e,style:f,styles:g,unstyled:i,vars:j,children:k,minWidth:l,maxHeight:m,type:n,scrollAreaProps:o,attributes:r,...s}=c,t=(0,q.f)({name:"TableScrollContainer",classes:ac,props:c,className:e,style:f,classNames:d,styles:g,unstyled:i,attributes:r,vars:j,varsResolver:ao,rootSelector:"scrollContainer"});return(0,b.jsx)(h.f,{component:"scrollarea"===n?am.f:"div",..."scrollarea"===n?m?{offsetScrollbars:"xy",...o}:{offsetScrollbars:"x",...o}:{},...t("scrollContainer"),...s,children:(0,b.jsx)("div",{...t("scrollContainerInner"),children:k})})});ap.classes=ac,ap.varsResolver=ao,ap.displayName="@mantine/core/TableScrollContainer";let aq={withRowBorders:!0,verticalSpacing:7},ar=(0,i.f)((a,{layout:b,captionSide:c,horizontalSpacing:d,verticalSpacing:e,borderColor:f,stripedColor:g,highlightOnHoverColor:h,striped:i,highlightOnHover:j,stickyHeaderOffset:k,stickyHeader:l})=>({table:{"--table-layout":b,"--table-caption-side":c,"--table-horizontal-spacing":(0,m.m)(d),"--table-vertical-spacing":(0,m.m)(e),"--table-border-color":f?(0,o.f)(f,a):void 0,"--table-striped-color":i&&g?(0,o.f)(g,a):void 0,"--table-highlight-on-hover-color":j&&h?(0,o.f)(h,a):void 0,"--table-sticky-header-offset":l?(0,_.t)(k):void 0}})),as=(0,j.$)(a=>{let c=(0,p.f)("Table",aq,a),{classNames:e,className:f,style:g,styles:i,unstyled:j,vars:k,horizontalSpacing:l,verticalSpacing:m,captionSide:n,stripedColor:o,highlightOnHoverColor:r,striped:s,highlightOnHover:t,withColumnBorders:u,withRowBorders:v,withTableBorder:w,borderColor:x,layout:y,data:z,children:A,stickyHeader:B,stickyHeaderOffset:C,mod:D,tabularNums:E,attributes:F,...G}=c,H=(0,q.f)({name:"Table",props:c,className:f,style:g,classes:ac,classNames:e,styles:i,unstyled:j,attributes:F,rootSelector:"table",vars:k,varsResolver:ar,stable:!0}),I=!0===s?"odd":s||void 0,J=n||"bottom",K=(0,d.useMemo)(()=>({getStyles:H,stickyHeader:B,striped:I,highlightOnHover:t,withColumnBorders:u,withRowBorders:v,captionSide:J}),[H,B,I,t,u,v,J]);return(0,b.jsx)(aa,{value:K,children:(0,b.jsx)(h.f,{component:"table",mod:[{withTableBorder:w,tabularNums:E},D],...H("table"),...G,children:A||!!z&&(0,b.jsx)(al,{data:z})})})});as.classes=ac,as.varsResolver=ar,as.displayName="@mantine/core/Table",as.Td=af,as.Th=ae,as.Tr=ag,as.Thead=ah,as.Tbody=ai,as.Tfoot=aj,as.Caption=ak,as.ScrollContainer=ap,as.DataRenderer=al;var at=a.i(82407);function au({errorOf:a}){return(0,b.jsxs)(W.f,{children:[(0,b.jsxs)(W.f,{span:!0,c:"red",children:["Error loading component ",a," data."," "]}),"If you see this message please let us know by"," ",(0,b.jsx)(at.f,{href:"https://github.com/mantinedev/mantine/issues/new?assignees=&labels=&template=docs_report.yml",target:"_blank",children:"opening an issue on GitHub"}),"."]})}var av=a.i(56206),aw=a.i(31434);function ax({className:a,...c}){return(0,b.jsx)(W.f,{component:"span",className:(0,av.f)(aw.default.code,a),...c})}function ay({component:a,query:c,data:d}){if(!d[a])return(0,b.jsx)(au,{errorOf:"props"});let e=Object.keys(d[a].props).filter(b=>d[a].props[b].name.toLowerCase().includes(c.toLowerCase().trim())).map(e=>{let f=d[a].props[e];return(0,b.jsxs)(as.Tr,{children:[(0,b.jsxs)(as.Td,{style:{whiteSpace:"nowrap"},children:[(0,b.jsx)($,{highlight:c,component:"span",fz:"sm",children:f.name}),f.required&&(0,b.jsxs)(W.f,{component:"sup",c:"red",fz:"xs",children:[" ","*"]})]}),(0,b.jsx)(as.Td,{children:(0,b.jsx)(ax,{children:f.type.name})}),(0,b.jsx)(as.Td,{children:(0,b.jsx)(W.f,{fz:"sm",dangerouslySetInnerHTML:{__html:f.description}})})]},e)});return 0===e.length?(0,b.jsx)(W.f,{c:"dimmed",mb:"xl",fz:"sm",children:"Nothing found"}):(0,b.jsx)(as.ScrollContainer,{minWidth:800,children:(0,b.jsxs)(as,{layout:"fixed",children:[(0,b.jsx)(as.Thead,{children:(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Th,{w:210,children:"Name"}),(0,b.jsx)(as.Th,{w:310,children:"Type"}),(0,b.jsx)(as.Th,{children:"Description"})]})}),(0,b.jsx)(as.Tbody,{children:e})]})})}var az=a.i(83141),aA=a.i(3641);let aB=(0,d.createContext)({size:"sm"});var aC=a.i(77313);function aD({size:a="var(--cb-icon-size, 70%)",style:c,...d}){return(0,b.jsx)("svg",{viewBox:"0 0 15 15",fill:"none",xmlns:"http://www.w3.org/2000/svg",style:{...c,width:a,height:a},...d,children:(0,b.jsx)("path",{d:"M11.7816 4.03157C12.0062 3.80702 12.0062 3.44295 11.7816 3.2184C11.5571 2.99385 11.193 2.99385 10.9685 3.2184L7.50005 6.68682L4.03164 3.2184C3.80708 2.99385 3.44301 2.99385 3.21846 3.2184C2.99391 3.44295 2.99391 3.80702 3.21846 4.03157L6.68688 7.49999L3.21846 10.9684C2.99391 11.193 2.99391 11.557 3.21846 11.7816C3.44301 12.0061 3.80708 12.0061 4.03164 11.7816L7.50005 8.31316L10.9685 11.7816C11.193 12.0061 11.5571 12.0061 11.7816 11.7816C12.0062 11.557 12.0062 11.193 11.7816 10.9684L8.31322 7.49999L11.7816 4.03157Z",fill:"currentColor",fillRule:"evenodd",clipRule:"evenodd"})})}aD.displayName="@mantine/core/CloseIcon";var aE={root:"m_86a44da5","root--subtle":"m_220c80f2"};let aF={variant:"subtle"},aG=(0,i.f)((a,{size:b,radius:c,iconSize:d})=>({root:{"--cb-size":(0,m.K)(b,"cb-size"),"--cb-radius":void 0===c?void 0:(0,m.V)(c),"--cb-icon-size":(0,_.t)(d)}})),aH=(0,P.f)(a=>{let c=(0,p.f)("CloseButton",aF,a),{iconSize:d,children:e,vars:f,radius:g,className:h,classNames:i,style:j,styles:k,unstyled:l,"data-disabled":m,disabled:n,variant:o,icon:r,mod:s,attributes:t,__staticSelector:u,...v}=c,w=(0,q.f)({name:u||"CloseButton",props:c,className:h,style:j,classes:aE,classNames:i,styles:k,unstyled:l,attributes:t,vars:f,varsResolver:aG});return(0,b.jsxs)(D.f,{...v,unstyled:l,variant:o,disabled:n,mod:[{disabled:n||m},s],...w("root",{variant:o,active:!n&&!m}),children:[r||(0,b.jsx)(aD,{}),e]})});aH.classes=aE,aH.varsResolver=aG,aH.displayName="@mantine/core/CloseButton";let aI=(0,j.$)(a=>{let c=(0,p.f)("InputClearButton",null,a),{size:e,variant:f,vars:g,classNames:h,styles:i,...j}=c,k=(0,d.use)(aB),{resolvedClassNames:l,resolvedStyles:m}=(0,aC.f)({classNames:h,styles:i,props:c});return(0,b.jsx)(aH,{variant:f||"transparent",size:e||k?.size||"sm",classNames:l,styles:m,__staticSelector:"InputClearButton",style:{pointerEvents:"all",background:"var(--input-bg)",...j.style},...j})});aI.displayName="@mantine/core/InputClearButton";let aJ={xs:7,sm:8,md:10,lg:12,xl:15},aK=(0,d.createContext)({offsetBottom:!1,offsetTop:!1,describedBy:void 0,getStyles:null,inputId:void 0,labelId:void 0});var aL={wrapper:"m_6c018570",input:"m_8fb7ebe7",bottomSection:"m_93f4ed57",section:"m_82577fc2",placeholder:"m_88bacfd0",root:"m_46b77525",label:"m_8fdc1311",required:"m_78a94662",error:"m_8f816625",success:"m_9d9d40e0",description:"m_fe47ce59"};let aM=(0,i.f)((a,{size:b})=>({description:{"--input-description-size":void 0===b?void 0:`calc(${(0,m.o)(b)} - ${(0,_.t)(2)})`}})),aN=(0,j.$)(a=>{let c=(0,p.f)("InputDescription",null,a),{classNames:e,className:f,style:g,styles:i,unstyled:j,vars:k,__staticSelector:l,__inheritStyles:m=!0,attributes:n,...o}=(0,p.f)("InputDescription",null,c),r=(0,d.use)(aK),s=(0,q.f)({name:["InputWrapper",l],props:c,classes:aL,className:f,style:g,classNames:e,styles:i,unstyled:j,attributes:n,rootSelector:"description",vars:k,varsResolver:aM}),t=m&&r?.getStyles||s;return(0,b.jsx)(h.f,{component:"p",...t("description",r?.getStyles?{className:f,style:g}:void 0),...o})});aN.classes=aL,aN.varsResolver=aM,aN.displayName="@mantine/core/InputDescription";let aO=(0,i.f)((a,{size:b})=>({error:{"--input-error-size":void 0===b?void 0:`calc(${(0,m.o)(b)} - ${(0,_.t)(2)})`}})),aP=(0,j.$)(a=>{let c=(0,p.f)("InputError",null,a),{classNames:e,className:f,style:g,styles:i,unstyled:j,vars:k,attributes:l,__staticSelector:m,__inheritStyles:n=!0,...o}=c,r=(0,q.f)({name:["InputWrapper",m],props:c,classes:aL,className:f,style:g,classNames:e,styles:i,unstyled:j,attributes:l,rootSelector:"error",vars:k,varsResolver:aO}),s=(0,d.use)(aK),t=n&&s?.getStyles||r;return(0,b.jsx)(h.f,{component:"p",...t("error",s?.getStyles?{className:f,style:g}:void 0),...o})});aP.classes=aL,aP.varsResolver=aO,aP.displayName="@mantine/core/InputError";let aQ={labelElement:"label"},aR=(0,i.f)((a,{size:b})=>({label:{"--input-label-size":(0,m.o)(b),"--input-asterisk-color":void 0}})),aS=(0,j.$)(a=>{let c=(0,p.f)("InputLabel",aQ,a),{classNames:e,className:f,style:g,styles:i,unstyled:j,vars:k,labelElement:l,required:m,htmlFor:n,onMouseDown:o,children:r,__staticSelector:s,mod:t,attributes:u,...v}=c,w=(0,q.f)({name:["InputWrapper",s],props:c,classes:aL,className:f,style:g,classNames:e,styles:i,unstyled:j,attributes:u,rootSelector:"label",vars:k,varsResolver:aR}),x=(0,d.use)(aK),y=x?.getStyles||w,z=v.component||l;return(0,b.jsxs)(h.f,{...y("label",x?.getStyles?{className:f,style:g}:void 0),component:l,htmlFor:"string"!=typeof z||"label"===z?n:void 0,mod:[{required:m},t],onMouseDown:a=>{o?.(a),!a.defaultPrevented&&a.detail>1&&a.preventDefault()},...v,children:[r,m&&(0,b.jsx)("span",{...y("required"),"aria-hidden":!0,children:" *"})]})});aS.classes=aL,aS.varsResolver=aR,aS.displayName="@mantine/core/InputLabel";let aT=(0,j.$)(a=>{let c=(0,p.f)("InputPlaceholder",null,a),{classNames:d,className:e,style:f,styles:g,unstyled:i,vars:j,__staticSelector:k,error:l,mod:m,attributes:n,...o}=c,r=(0,q.f)({name:["InputPlaceholder",k],props:c,classes:aL,className:e,style:f,classNames:d,styles:g,unstyled:i,attributes:n,rootSelector:"placeholder"});return(0,b.jsx)(h.f,{...r("placeholder"),mod:[{error:!!l},m],component:"span",...o})});aT.classes=aL,aT.displayName="@mantine/core/InputPlaceholder";let aU=(0,i.f)((a,{size:b})=>({success:{"--input-success-size":void 0===b?void 0:`calc(${(0,m.o)(b)} - ${(0,_.t)(2)})`}})),aV=(0,j.$)(a=>{let c=(0,p.f)("InputSuccess",null,a),{classNames:e,className:f,style:g,styles:i,unstyled:j,vars:k,attributes:l,__staticSelector:m,__inheritStyles:n=!0,...o}=c,r=(0,q.f)({name:["InputWrapper",m],props:c,classes:aL,className:f,style:g,classNames:e,styles:i,unstyled:j,attributes:l,rootSelector:"success",vars:k,varsResolver:aU}),s=(0,d.use)(aK),t=n&&s?.getStyles||r;return(0,b.jsx)(h.f,{component:"p",...t("success",s?.getStyles?{className:f,style:g}:void 0),...o})});aV.classes=aL,aV.varsResolver=aU,aV.displayName="@mantine/core/InputSuccess";let aW={labelElement:"label",inputContainer:a=>a,inputWrapperOrder:["label","description","input","error"]},aX=(0,i.f)((a,{size:b})=>({label:{"--input-label-size":(0,m.o)(b),"--input-asterisk-color":void 0},error:{"--input-error-size":void 0===b?void 0:`calc(${(0,m.o)(b)} - ${(0,_.t)(2)})`},success:{"--input-success-size":void 0===b?void 0:`calc(${(0,m.o)(b)} - ${(0,_.t)(2)})`},description:{"--input-description-size":void 0===b?void 0:`calc(${(0,m.o)(b)} - ${(0,_.t)(2)})`}})),aY=(0,j.$)(a=>{let c=(0,p.f)("InputWrapper",aW,a),{classNames:e,className:g,style:i,styles:j,unstyled:k,vars:l,size:m,variant:n,__staticSelector:o,inputContainer:r,inputWrapperOrder:s,label:t,error:u,success:v,description:w,labelProps:x,descriptionProps:y,errorProps:z,successProps:A,labelElement:B,children:C,withAsterisk:D,id:E,required:F,__stylesApiProps:G,mod:H,attributes:I,...J}=c,K=(0,q.f)({name:["InputWrapper",o],props:G||c,classes:aL,className:g,style:i,classNames:e,styles:j,unstyled:k,attributes:I,vars:l,varsResolver:aX}),L={size:m,variant:n,__staticSelector:o},M=(0,f.f)(E),N=z?.id||`${M}-error`,O=A?.id||`${M}-success`,P=y?.id||`${M}-description`,Q=!!u&&"boolean"!=typeof u,R=!!v&&"boolean"!=typeof v&&!u,S=!!w,T=Q&&s.includes("error"),U=R&&s.includes("error"),V=S&&s.includes("description"),W=`${T?N:""} ${U?O:""} ${V?P:""}`,X=W.trim().length>0?W.trim():void 0,Y=x?.id||`${M}-label`,Z=t&&(0,b.jsx)(aS,{labelElement:B,id:Y,htmlFor:M,required:"boolean"==typeof D?D:F,...L,...x,children:t},"label"),$=S&&(0,b.jsx)(aN,{...y,...L,size:y?.size||L.size,id:y?.id||P,children:w},"description"),_=(0,b.jsx)(d.Fragment,{children:r(C)},"input"),aa=Q&&(0,d.createElement)(aP,{...z,...L,size:z?.size||L.size,key:"error",id:z?.id||N},u),ab=R&&(0,d.createElement)(aV,{...A,...L,size:A?.size||L.size,key:"success",id:A?.id||O},v),ac=s.map(a=>{switch(a){case"label":return Z;case"input":return _;case"description":return $;case"error":return aa||ab;default:return null}});return(0,b.jsx)(aK,{value:{getStyles:K,describedBy:X,inputId:M,labelId:Z&&s.includes("label")?Y:void 0,...function(a,{hasDescription:b,hasError:c}){let d=a.findIndex(a=>"input"===a),e=a.slice(0,d),f=a.slice(d+1),g=b&&e.includes("description")||c&&e.includes("error");return{offsetBottom:b&&f.includes("description")||c&&f.includes("error"),offsetTop:g}}(s,{hasDescription:S,hasError:Q||R})},children:(0,b.jsx)(h.f,{variant:n,size:m,mod:[{error:!!u,success:!!v&&!u},H],id:"label"===B?void 0:E,...K("root"),...J,children:ac})})});aY.classes=aL,aY.varsResolver=aX,aY.displayName="@mantine/core/InputWrapper";let aZ={variant:"default",leftSectionPointerEvents:"none",rightSectionPointerEvents:"none",withAria:!0,withErrorStyles:!0,withSuccessStyles:!0,size:"sm",loading:!1,loadingPosition:"right"},a$=(0,i.f)((a,b,c)=>({wrapper:{"--input-margin-top":c.offsetTop?"calc(var(--mantine-spacing-xs) / 2)":void 0,"--input-margin-bottom":c.offsetBottom?"calc(var(--mantine-spacing-xs) / 2)":void 0,"--input-height":(0,m.K)(b.size,"input-height"),"--input-fz":(0,m.o)(b.size),"--input-radius":void 0===b.radius?void 0:(0,m.V)(b.radius),"--input-left-section-width":void 0!==b.leftSectionWidth?(0,_.t)(b.leftSectionWidth):void 0,"--input-right-section-width":void 0!==b.rightSectionWidth?(0,_.t)(b.rightSectionWidth):void 0,"--input-padding-y":b.multiline?(0,m.K)(b.size,"input-padding-y"):void 0,"--input-left-section-pointer-events":b.leftSectionPointerEvents,"--input-right-section-pointer-events":b.rightSectionPointerEvents}})),a_=(0,P.f)(a=>{let c=(0,p.f)("Input",aZ,a),{classNames:e,className:f,style:g,styles:i,unstyled:j,required:k,__staticSelector:l,__stylesApiProps:m,size:n,wrapperProps:o,error:r,success:s,disabled:t,leftSection:u,leftSectionProps:v,leftSectionWidth:w,rightSection:x,rightSectionProps:y,rightSectionWidth:z,rightSectionPointerEvents:A,leftSectionPointerEvents:B,variant:C,vars:D,pointer:E,multiline:F,radius:G,id:H,withAria:I,withErrorStyles:J,withSuccessStyles:K,mod:L,inputSize:M,attributes:N,__clearSection:O,__clearable:P,__clearSectionMode:Q,__defaultRightSection:R,loading:S,loadingPosition:T,loaderProps:U,__bottomSection:V,__bottomSectionProps:W,rootRef:X,dir:Y,...Z}=c,{styleProps:$,rest:_}=(0,az.f)(Z),aa=(0,d.use)(aK),ab={offsetBottom:aa?.offsetBottom,offsetTop:aa?.offsetTop},ac=(0,q.f)({name:["Input",l],props:m||c,classes:aL,className:f,style:g,classNames:e,styles:i,unstyled:j,attributes:N,stylesCtx:ab,rootSelector:"wrapper",vars:D,varsResolver:a$}),ad=I?{required:k,disabled:t,"aria-invalid":!!r||void 0,"aria-describedby":aa?.describedBy,id:aa?.inputId||H}:{},ae=S?(0,b.jsx)(aA.f,{size:"left"===T?"calc(var(--input-left-section-size) / 2)":"calc(var(--input-right-section-size) / 2)",...U}):null,af=S&&"left"===T?ae:u,ag=function({__clearable:a,__clearSection:c,rightSection:d,__defaultRightSection:e,size:f="sm",__clearSectionMode:g="both"}){let h=a&&c;return"rightSection"===g?null===d?null:d||e:"clear"===g?null===d?null:h||e:h&&(d||e)?(0,b.jsxs)("div",{"data-combined-clear-section":!0,style:{display:"flex",gap:2,alignItems:"center",paddingInlineEnd:aJ[f]},children:[h,d||e]}):null===d?null:d||h||e}({__clearable:P,__clearSection:O,rightSection:S&&"right"===T?ae:x,__defaultRightSection:R,size:n,__clearSectionMode:Q});return(0,b.jsx)(aB,{value:{size:n||"sm"},children:(0,b.jsxs)(h.f,{ref:X,dir:Y,...ac("wrapper"),...$,...o,mod:[{error:!!r&&J,success:!!s&&!r&&K,pointer:E,disabled:t,multiline:F,withRightSection:!!ag,withLeftSection:!!af,withBottomSection:!!V},L],variant:C,size:n,children:[af&&(0,b.jsx)("div",{...v,"data-position":"left",...ac("section",{className:v?.className,style:v?.style}),children:af}),(0,b.jsx)(h.f,{component:"input",..._,...ad,required:k,mod:{disabled:t,error:!!r&&J,success:!!s&&!r&&K},variant:C,__size:M,...ac("input")}),V&&(0,b.jsx)("div",{...W,...ac("bottomSection",{className:W?.className,style:W?.style}),children:V}),ag&&(0,b.jsx)("div",{...y,"data-position":"right",...ac("section",{className:y?.className,style:y?.style}),children:ag})]})})});a_.classes=aL,a_.varsResolver=a$,a_.Wrapper=aY,a_.Label=aS,a_.Error=aP,a_.Success=aV,a_.Description=aN,a_.Placeholder=aT,a_.ClearButton=aI,a_.displayName="@mantine/core/Input";let a0={__staticSelector:"InputBase",withAria:!0,size:"sm"},a1=(0,P.f)(a=>{let{inputProps:c,wrapperProps:d,...e}=function(a,b,c){let d=(0,p.f)(["Input","InputWrapper",a],b,c),{label:e,description:f,error:g,success:h,required:i,classNames:j,styles:k,className:l,unstyled:m,__staticSelector:n,__stylesApiProps:o,errorProps:q,successProps:r,labelProps:s,descriptionProps:t,wrapperProps:u,id:v,size:w,style:x,inputContainer:y,inputWrapperOrder:z,withAsterisk:A,variant:B,vars:C,mod:D,attributes:E,...F}=d,{styleProps:G,rest:H}=(0,az.f)(F),I={label:e,description:f,error:g,success:h,required:i,classNames:j,className:l,__staticSelector:n,__stylesApiProps:o||d,errorProps:q,successProps:r,labelProps:s,descriptionProps:t,unstyled:m,styles:k,size:w,style:x,inputContainer:y,inputWrapperOrder:z,withAsterisk:A,variant:B,id:v,mod:D,attributes:E,...u};return{...H,classNames:j,styles:k,unstyled:m,wrapperProps:{...I,...G},inputProps:{required:i,classNames:j,styles:k,unstyled:m,size:w,__staticSelector:n,__stylesApiProps:o||d,error:g,success:h,variant:B,id:v,attributes:E}}}("InputBase",a0,a);return(0,b.jsx)(a_.Wrapper,{...d,children:(0,b.jsx)(a_,{...c,...e})})});a1.classes={...a_.classes,...a_.Wrapper.classes},a1.displayName="@mantine/core/InputBase";let a2=(0,j.$)(a=>{let c=(0,p.f)(["Input","InputWrapper","TextInput"],null,a);return(0,b.jsx)(a1,{component:"input",...c,__staticSelector:"TextInput"})});a2.classes=a1.classes,a2.displayName="@mantine/core/TextInput";var a3=a.i(49564),a4=a.i(55004);function a5({component:a,componentPrefix:b}){return b?b===a?a:`${b}.${a.replace(b,"")}`:a}var a6=a.i(31052);function a7({components:a,componentPrefix:c,data:e}){let[f,g]=(0,d.useState)(""),h=a.map(a=>(0,b.jsxs)("div",{className:a6.default.section,children:[(0,b.jsxs)(a3.f,{order:2,className:a6.default.title,children:[a5({component:a,componentPrefix:c})," component props"]}),(0,b.jsx)(ay,{component:a,query:f,data:e})]},a));return(0,b.jsxs)("div",{className:a6.default.root,children:[(0,b.jsx)(a2,{className:a6.default.search,value:f,onChange:a=>g(a.currentTarget.value),leftSection:(0,b.jsx)(a4.f,{className:a6.default.searchIcon}),placeholder:"Search props",radius:"md",size:"lg",autoFocus:!0}),h]})}function a8({data:a,fixedLayout:c=!0,...d}){let e=a.modifiers?.some(a=>!!a.condition),f=a.modifiers?.some(a=>!!a.value),g=a.modifiers?.map((a,c)=>(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:Array.isArray(a.selector)?a.selector.join(", "):a.selector}),(0,b.jsx)(as.Td,{children:(0,b.jsx)(ax,{children:a.modifier})}),e&&(0,b.jsx)(as.Td,{children:(0,b.jsx)(W.f,{fz:"sm",children:a.condition||"–"})}),f&&(0,b.jsx)(as.Td,{children:(0,b.jsx)(W.f,{fz:"sm",children:a.value||"–"})})]},c))||[];return(0,b.jsx)(as.ScrollContainer,{minWidth:600,children:(0,b.jsxs)(as,{layout:c?"fixed":void 0,...d,children:[(0,b.jsx)(as.Thead,{children:(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Th,{w:c?210:void 0,children:"Selector"}),(0,b.jsx)(as.Th,{w:c?310:void 0,children:"Attribute"}),e&&(0,b.jsx)(as.Th,{children:"Condition"}),f&&(0,b.jsx)(as.Th,{children:"Value"})]})}),(0,b.jsx)(as.Tbody,{children:g})]})})}function a9({data:a,component:c,fixedLayout:d=!0,...e}){let f=Object.keys(a.selectors).map(d=>(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:d}),(0,b.jsx)(as.Td,{children:(0,b.jsxs)(ax,{children:[".mantine-",c,"-",d]})}),(0,b.jsx)(as.Td,{children:(0,b.jsx)(W.f,{fz:"sm",children:a.selectors[d]})})]},d));return(0,b.jsx)(as.ScrollContainer,{minWidth:600,children:(0,b.jsxs)(as,{layout:d?"fixed":void 0,...e,children:[(0,b.jsx)(as.Thead,{children:(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Th,{w:d?210:void 0,children:"Selector"}),(0,b.jsx)(as.Th,{w:d?310:void 0,children:"Static selector"}),(0,b.jsx)(as.Th,{children:"Description"})]})}),(0,b.jsx)(as.Tbody,{children:f})]})})}function ba({data:a,fixedLayout:c=!0,...d}){let e=Object.keys(a.vars).reduce((c,d)=>(Object.keys(a.vars[d]).forEach((e,f)=>{c.push((0,b.jsxs)(as.Tr,{children:[0===f&&(0,b.jsx)(as.Td,{rowSpan:Object.keys(a.vars[d]).length,children:d}),(0,b.jsx)(as.Td,{children:(0,b.jsx)(ax,{children:e})}),(0,b.jsx)(as.Td,{children:(0,b.jsx)(W.f,{fz:"sm",children:a.vars[d][e]})})]},`${d}-${e}`))}),c),[]);return(0,b.jsx)(as.ScrollContainer,{minWidth:600,children:(0,b.jsxs)(as,{layout:c?"fixed":void 0,...d,children:[(0,b.jsx)(as.Thead,{children:(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Th,{w:c?210:void 0,children:"Selector"}),(0,b.jsx)(as.Th,{w:c?310:void 0,children:"Variable"}),(0,b.jsx)(as.Th,{children:"Description"})]})}),(0,b.jsx)(as.Tbody,{children:e})]})})}var bb=a.i(80104);function bc({component:a,componentPrefix:c,data:d}){if(!d)return(0,b.jsx)(au,{errorOf:"Styles API"});let e=a5({component:a,componentPrefix:c});return(0,b.jsxs)("div",{className:bb.default.root,children:[(0,b.jsxs)("div",{className:bb.default.section,children:[(0,b.jsxs)(a3.f,{order:2,className:bb.default.title,children:[e," selectors"]}),(0,b.jsx)(a9,{component:a,data:d})]}),Object.keys(d.vars).length>0&&(0,b.jsxs)("div",{className:bb.default.section,children:[(0,b.jsxs)(a3.f,{order:2,className:bb.default.title,children:[e," CSS variables"]}),(0,b.jsx)(ba,{data:d})]}),Array.isArray(d.modifiers)&&d.modifiers.length>0&&(0,b.jsxs)("div",{className:bb.default.section,children:[(0,b.jsxs)(a3.f,{order:2,className:bb.default.title,children:[e," data attributes"]}),(0,b.jsx)(a8,{data:d})]})]})}var bd={root:"m_b183c0a2"};let be=(0,i.f)((a,{color:b})=>({root:{"--code-bg":b?(0,o.f)(b,a):void 0}})),bf=(0,j.$)(a=>{let c=(0,p.f)("Code",null,a),{classNames:d,className:e,style:f,styles:g,unstyled:i,vars:j,color:k,block:l,mod:m,attributes:n,...o}=c,r=(0,q.f)({name:"Code",props:c,classes:bd,className:e,style:f,classNames:d,styles:g,unstyled:i,attributes:n,vars:j,varsResolver:be});return(0,b.jsx)(h.f,{component:l?"pre":"code",mod:[{block:l},m],...r("root"),...o,dir:"ltr"})});bf.classes=bd,bf.varsResolver=be,bf.displayName="@mantine/core/Code";var bg=a.i(88399),bh=a.i(72369);let[bi,bj]=(0,r.f)("CodeHighlightProvider was not found in the component tree");var bk=a.i(42294),bl=a.i(2363);let bm=(0,P.f)(a=>{let{children:c,vars:d,tooltipLabel:e,...f}=(0,p.f)("CodeHighlightControl",null,a),g=bj(),h=g.getStyles("controlTooltip"),i=(0,b.jsx)(bk.f,{...g.getStyles("control"),...f,variant:"none","data-code-color-scheme":g.codeColorScheme,children:c});return e?(0,b.jsx)(bl.f,{label:e,fz:"sm",position:"bottom",classNames:{tooltip:h.className},styles:{tooltip:h.style},"data-code-color-scheme":g.codeColorScheme,transitionProps:{duration:0},children:i}):i});function bn({copied:a,...c}){return(0,b.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",strokeWidth:"2",stroke:"currentColor",fill:"none",strokeLinecap:"round",strokeLinejoin:"round",...c,children:a?(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("path",{stroke:"none",d:"M0 0h24v24H0z",fill:"none"}),(0,b.jsx)("path",{d:"M5 12l5 5l10 -10"})]}):(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("path",{stroke:"none",d:"M0 0h24v24H0z",fill:"none"}),(0,b.jsx)("path",{d:"M8 8m0 2a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2z"}),(0,b.jsx)("path",{d:"M16 8v-2a2 2 0 0 0 -2 -2h-8a2 2 0 0 0 -2 2v8a2 2 0 0 0 2 2h2"})]})})}function bo({code:a,copyLabel:c="Copy",copiedLabel:e="Copied"}){let f=function(a={}){let b=a.timeout??2e3,[c,e]=(0,d.useState)(null),[f,g]=(0,d.useState)(!1),h=(0,d.useRef)(null),i=(0,d.useRef)(0);return(0,d.useEffect)(()=>()=>{i.current+=1,window.clearTimeout(h.current)},[]),{copy:a=>{let c=++i.current;"clipboard"in navigator?navigator.clipboard.writeText(a).then(()=>{c===i.current&&(e(null),window.clearTimeout(h.current),h.current=window.setTimeout(()=>g(!1),b),g(!0))}).catch(a=>{c===i.current&&(e(a),g(!1))}):e(Error("useClipboard: navigator.clipboard is not supported"))},reset:()=>{i.current+=1,g(!1),e(null),window.clearTimeout(h.current)},error:c,copied:f}}();return(0,b.jsx)(bm,{onClick:()=>f.copy(a),variant:"none",tooltipLabel:f.copied?e:c,"aria-label":f.copied?e:`${c} code`,children:(0,b.jsx)(bn,{copied:f.copied})})}function bp({expanded:a,style:c,...d}){return(0,b.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",strokeWidth:"2",stroke:"currentColor",fill:"none",strokeLinecap:"round",strokeLinejoin:"round",...d,children:a?(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("path",{stroke:"none",d:"M0 0h24v24H0z",fill:"none"}),(0,b.jsx)("path",{d:"M12 13v-8l-3 3m6 0l-3 -3"}),(0,b.jsx)("path",{d:"M9 17l1 0"}),(0,b.jsx)("path",{d:"M14 17l1 0"}),(0,b.jsx)("path",{d:"M19 17l1 0"}),(0,b.jsx)("path",{d:"M4 17l1 0"})]}):(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("path",{stroke:"none",d:"M0 0h24v24H0z",fill:"none"}),(0,b.jsx)("path",{d:"M12 11v8l3 -3m-6 0l3 3"}),(0,b.jsx)("path",{d:"M9 7l1 0"}),(0,b.jsx)("path",{d:"M14 7l1 0"}),(0,b.jsx)("path",{d:"M19 7l1 0"}),(0,b.jsx)("path",{d:"M4 7l1 0"})]})})}function bq({expanded:a,onExpand:c,expandCodeLabel:d="Expand code",collapseCodeLabel:e="Collapse code"}){return(0,b.jsx)(bm,{onClick:()=>c(!a),tooltipLabel:a?e:d,"aria-label":a?e:d,children:(0,b.jsx)(bp,{expanded:a})})}bm.displayName="@mantine/code-highlight/CodeHighlightControl",bn.displayName="@mantine/code-highlight/CopyIcon",bo.displayName="@mantine/code-highlight/CopyCodeButton",bp.displayName="@mantine/code-highlight/ExpandIcon",bq.displayName="@mantine/code-highlight/ExpandCodeButton";var br={root:"m_5cb1b9c8",codeHighlight:"m_e597c321",inlineCodeHighlight:"m_dfe9c588",pre:"m_2c47c4fd",code:"m_5caae6d3",controls:"m_be7e9c9c",control:"m_d498bab7",controlTooltip:"m_4c3d814c",codeWrapper:"m_9f507240",lineNumbers:"m_15f77410",scrollarea:"m_f744fd40",showCodeButton:"m_c9378bc2",file:"m_5cac2e62",fileIcon:"m_b46cddfb",filesScrollarea:"m_7b14120b",files:"m_38d99e51"};let bs={withCopyButton:!0,expandCodeLabel:"Expand code",collapseCodeLabel:"Collapse code"},bt=(0,i.f)((a,{maxCollapsedHeight:b,background:c,radius:d})=>({codeHighlight:{"--ch-max-height":(0,_.t)(b),"--ch-background":c?(0,o.f)(c,a):void 0,"--ch-radius":void 0!==d?(0,m.V)(d):void 0}})),bu=(0,j.$)(a=>{let c=(0,p.f)("CodeHighlight",bs,a),{classNames:e,className:f,style:i,styles:j,unstyled:k,vars:l,code:m,copiedLabel:n,copyLabel:o,defaultExpanded:r,expanded:s,onExpandedChange:t,maxCollapsedHeight:u,withCopyButton:v,withExpandButton:w,expandCodeLabel:x,collapseCodeLabel:y,radius:z,background:A,withBorder:B,withLineNumbers:C,controls:E,language:F,codeColorScheme:G,withFirstLineIndentation:H,__withOffset:I,__inline:J,__staticSelector:K,attributes:L,...M}=c,N=(0,q.f)({name:K||"CodeHighlight",classes:br,props:c,className:f,style:i,classNames:e,styles:j,unstyled:k,attributes:L,vars:l,varsResolver:bt,rootSelector:"codeHighlight"}),[O,P]=(0,g.f)({value:s,defaultValue:r,finalValue:!0,onChange:t}),Q=E&&E.length>0||w||v,R=(0,bg.f)(),S=(0,bh.s)(),T=(0,bh.N)(),U=(0,bh.L)();(0,d.useEffect)(()=>{T(F)},[F,T]);let V=function(a,{withFirstLineIndentation:b}={}){return b?a.replace(/^(?:[^\S\r\n]*\r?\n)+/,"").trimEnd():a.trim()}(m,{withFirstLineIndentation:H}),W=G??R,X=U(F),Y=(0,d.useMemo)(()=>S({code:V,language:F,colorScheme:W}),[S,V,F,W,X]),Z=Y.isHighlighted?{dangerouslySetInnerHTML:{__html:Y.highlightedCode}}:{children:V};return J?(0,b.jsx)(h.f,{component:"code",...M,...Y.codeElementProps,...N("codeHighlight",{className:(0,av.f)(Y.codeElementProps?.className,f),style:[{...Y.codeElementProps?.style},i]}),"data-with-border":B||void 0,...Z}):(0,b.jsx)(bi,{value:{getStyles:N,codeColorScheme:G},children:(0,b.jsxs)(h.f,{...N("codeHighlight"),...M,dir:"ltr","data-code-color-scheme":G,"data-with-border":B||void 0,children:[Q&&(0,b.jsxs)("div",{...N("controls"),"data-with-offset":I||void 0,children:[E,w&&(0,b.jsx)(bq,{expanded:O,onExpand:P,expandCodeLabel:x,collapseCodeLabel:y}),v&&(0,b.jsx)(bo,{code:V,copiedLabel:n,copyLabel:o})]}),(0,b.jsx)(am.f,{type:"hover",scrollbarSize:4,dir:"ltr",offsetScrollbars:!1,"data-collapsed":!O||void 0,styles:{viewport:{overscrollBehaviorInline:"none"}},...N("scrollarea"),children:(0,b.jsxs)("div",{...N("codeWrapper"),children:[C&&(0,b.jsx)("div",{...N("lineNumbers"),"data-with-offset":I||void 0,children:V.split("\n").map((a,c)=>(0,b.jsx)("div",{children:c+1},c))}),(0,b.jsx)("pre",{...N("pre"),"data-with-offset":I||void 0,children:(0,b.jsx)("code",{...Y.codeElementProps,...N("code",{className:Y.codeElementProps?.className,style:Y.codeElementProps?.style}),...Z})})]})}),(0,b.jsx)(D.f,{...N("showCodeButton"),mod:{hidden:O},onClick:()=>P(!0),"data-code-color-scheme":G,children:x})]})})});bu.displayName="@mantine/code-highlight/CodeHighlight",bu.classes=br,bu.varsResolver=bt,bu.Control=bm;var bv=a.i(18475);function bw({withPadding:a=!0,overflow:c,centered:d,maxWidth:e,minHeight:f,children:g,dimmed:i,striped:j}){return(0,b.jsx)(h.f,{className:"m_a3c6e060",style:{overflow:c},mod:{"with-padding":a,centered:d,dimmed:i,striped:j},__vars:{"--demo-flex":e?"1":void 0,"--demo-max-width":e?(0,_.t)(e):void 0,"--demo-min-height":f?(0,_.t)(f):void 0,"--demo-margin-y":e&&d?"auto":void 0},children:(0,b.jsx)("div",{className:"m_ad8eb9d6",children:g})})}function bx({fileIcon:a,fileName:c,getFileIcon:d,className:e,style:f}){return a?(0,b.jsx)("span",{className:e,style:f,children:a}):d&&c?(0,b.jsx)("span",{className:e,style:f,children:d(c)}):null}let by=(0,j.$)(a=>{let c=(0,p.f)("CodeHighlightTabs",null,a),{classNames:e,className:f,style:i,styles:j,unstyled:k,vars:l,defaultActiveTab:m,activeTab:n,onTabChange:o,defaultExpanded:r,expanded:s,onExpandedChange:t,code:u,getFileIcon:v,withCopyButton:w,withExpandButton:x,withBorder:y,radius:z,maxCollapsedHeight:A,copyLabel:B,copiedLabel:C,expandCodeLabel:E,collapseCodeLabel:F,background:G,controls:H,codeColorScheme:I,withLineNumbers:J,withFirstLineIndentation:K,attributes:L,...M}=c,N=(0,q.f)({name:"CodeHighlightTabs",classes:br,props:c,className:f,style:i,classNames:e,styles:j,unstyled:k,attributes:L,vars:l}),[O,P]=(0,g.f)({defaultValue:m,value:n,finalValue:0,onChange:o}),[Q,R]=(0,g.f)({defaultValue:r,value:s,finalValue:!0,onChange:t}),{resolvedClassNames:S,resolvedStyles:T}=(0,aC.f)({classNames:e,styles:j,props:c});if((0,d.useEffect)(()=>{O>=u.length&&P(u.length-1)},[O,u]),u.length<=0)return null;let U=u[O]||{code:"",language:"tsx",fileName:""},V=u.map((a,c)=>(0,d.createElement)(D.f,{...N("file"),key:a.fileName,mod:{active:c===O},onClick:()=>P(c),"data-color-scheme":I},(0,b.jsx)(bx,{fileIcon:a.icon,getFileIcon:v,fileName:a.fileName,...N("fileIcon")},"file-icon"),(0,b.jsx)("span",{children:a.fileName},"file-name")));return(0,b.jsxs)(h.f,{...N("root"),...M,children:[(0,b.jsx)(am.f,{type:"never",dir:"ltr",offsetScrollbars:!1,...N("filesScrollarea"),children:(0,b.jsx)("div",{...N("files"),children:V})}),(0,b.jsx)(bu,{code:U.code,language:U.language,expanded:Q,onExpandedChange:R,withCopyButton:w,withExpandButton:x,withBorder:y,radius:z,maxCollapsedHeight:A,copiedLabel:C,copyLabel:B,expandCodeLabel:E,collapseCodeLabel:F,background:G,controls:H,codeColorScheme:I,withLineNumbers:J,withFirstLineIndentation:K,__withOffset:!0,__staticSelector:"CodeHighlightTabs",classNames:S,styles:T,attributes:L})]})});function bz({size:a,style:c,...d}){return(0,b.jsxs)(h.f,{component:"svg",xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 1000 1000",style:[{width:(0,_.t)(a),height:(0,_.t)(a)},c],...d,children:[(0,b.jsx)("path",{fill:"#639",d:"M0 0h840a160 160 0 01160 160v680a160 160 0 01-160 160H160A160 160 0 010 840V0z"}),(0,b.jsx)("path",{fill:"#fff",d:"M253 817V649c0-67 43-103 108-103 64-1 104 41 102 112h-74c2-27-10-47-30-46-25 0-32 17-32 49v146c0 31 10 46 32 47 23 0 32-23 30-49h74c4 73-42 116-107 115-63 0-103-35-103-103zm237-12h69c1 32 11 52 33 52s30-13 30-43c0-25-11-39-38-52l-26-12c-46-22-65-49-65-103 0-60 38-102 100-102s95 43 96 113h-67c0-29-6-49-28-49-20 0-30 10-30 35s9 35 33 45l24 11c51 24 73 55 73 113 0 69-39 107-103 107s-100-44-101-115zm226 0h70c0 32 11 52 32 52s30-13 30-43c0-25-10-39-38-52l-26-12c-46-22-64-49-64-103 0-60 37-102 100-102s94 43 96 113h-67c-1-29-7-49-29-49-20 0-29 10-29 35s8 35 32 45l25 11c50 24 72 55 72 113 0 69-39 107-103 107s-100-44-101-115z"})]})}function bA({size:a,style:c,...d}){return(0,b.jsxs)(h.f,{component:"svg",xmlns:"http://www.w3.org/2000/svg",preserveAspectRatio:"xMidYMid",viewBox:"0 0 256 256",style:[{width:(0,_.t)(a),height:(0,_.t)(a)},c],...d,children:[(0,b.jsx)("path",{fill:"#3178C6",d:"M20 0h216c11.046 0 20 8.954 20 20v216c0 11.046-8.954 20-20 20H20c-11.046 0-20-8.954-20-20V20C0 8.954 8.954 0 20 0z"}),(0,b.jsx)("path",{fill:"#FFF",d:"M150.518 200.475v27.62c4.492 2.302 9.805 4.028 15.938 5.179 6.133 1.151 12.597 1.726 19.393 1.726 6.622 0 12.914-.633 18.874-1.899 5.96-1.266 11.187-3.352 15.678-6.257 4.492-2.906 8.048-6.704 10.669-11.394 2.62-4.689 3.93-10.486 3.93-17.391 0-5.006-.749-9.394-2.246-13.163a30.748 30.748 0 00-6.479-10.055c-2.821-2.935-6.205-5.567-10.149-7.898-3.945-2.33-8.394-4.531-13.347-6.602-3.628-1.497-6.881-2.949-9.761-4.359-2.879-1.41-5.327-2.848-7.342-4.316-2.016-1.467-3.571-3.021-4.665-4.661-1.094-1.64-1.641-3.495-1.641-5.567 0-1.899.489-3.61 1.468-5.135s2.362-2.834 4.147-3.927c1.785-1.094 3.973-1.942 6.565-2.547 2.591-.604 5.471-.906 8.638-.906 2.304 0 4.737.173 7.299.518 2.563.345 5.14.877 7.732 1.597a53.669 53.669 0 017.558 2.719 41.7 41.7 0 016.781 3.797v-25.807c-4.204-1.611-8.797-2.805-13.778-3.582-4.981-.777-10.697-1.165-17.147-1.165-6.565 0-12.784.705-18.658 2.115-5.874 1.409-11.043 3.61-15.506 6.602-4.463 2.993-7.99 6.805-10.582 11.437-2.591 4.632-3.887 10.17-3.887 16.615 0 8.228 2.375 15.248 7.127 21.06 4.751 5.811 11.963 10.731 21.638 14.759a291.458 291.458 0 0110.625 4.575c3.283 1.496 6.119 3.049 8.509 4.66 2.39 1.611 4.276 3.366 5.658 5.265 1.382 1.899 2.073 4.057 2.073 6.474a9.901 9.901 0 01-1.296 4.963c-.863 1.524-2.174 2.848-3.93 3.97-1.756 1.122-3.945 1.999-6.565 2.632-2.62.633-5.687.95-9.2.95-5.989 0-11.92-1.05-17.794-3.151-5.875-2.1-11.317-5.25-16.327-9.451zm-46.036-68.733H140V109H41v22.742h35.345V233h28.137V131.742z"})]})}function bB(a){return a.endsWith(".ts")||a.endsWith(".tsx")?(0,b.jsx)(bA,{size:14}):a.endsWith(".css")||a.endsWith(".scss")?(0,b.jsx)(bz,{size:14}):null}by.displayName="@mantine/code-highlight/CodeHighlightTabs",by.classes=br;function bC({code:a,maxCollapsedHeight:c,defaultExpanded:d=!0}){let e="string"==typeof a?[{code:a,fileName:"Demo.tsx",language:"tsx"}]:a;return e?(0,b.jsx)(by,{code:e,className:"m_66990f0a",getFileIcon:bB,withExpandButton:!0,maxCollapsedHeight:c,defaultExpanded:d}):null}function bD({className:a,...c}){return(0,b.jsx)("div",{className:(0,av.f)("m_761fa02a",a),...c})}function bE({code:a,children:c,withPadding:d,centered:e,defaultExpanded:f=!0,maxWidth:g,minHeight:h,dimmed:i,striped:j,maxCollapsedHeight:k,overflow:l}){return(0,b.jsxs)(bD,{children:[(0,b.jsx)(bw,{withPadding:d,centered:e,maxWidth:g,minHeight:h,dimmed:i,striped:j,overflow:l,children:c}),(0,b.jsx)(bC,{code:a,defaultExpanded:f,maxCollapsedHeight:k})]})}var bF=a.i(51068);function bG({children:a,withPadding:c,centered:d,maxWidth:e,minHeight:f,title:g,description:h,controls:i,dimmed:j,striped:k,overflow:l,withGrid:m}){return(0,b.jsx)("div",{className:"m_96334675",children:(0,b.jsxs)("div",{className:"m_df4e856a",children:[(0,b.jsx)(bw,{withPadding:c,maxWidth:e,minHeight:f,centered:d,dimmed:j,striped:k,overflow:l,children:a}),(0,b.jsxs)("div",{className:"m_de00ac9",children:[g&&(0,b.jsxs)("div",{className:"m_c4d78f60",children:[(0,b.jsx)(W.f,{fw:500,fz:"sm",mb:5,children:g}),h&&(0,b.jsx)(W.f,{c:"dimmed",fz:11,lh:1.45,children:h})]}),m?(0,b.jsx)(bF.f,{type:"container",cols:{base:1,"480px":2,"780px":4},p:8,children:i}):i]})]})})}var bH={root:"m_5f75b09e",body:"m_5f6e695e",labelWrapper:"m_d3ea56bb",label:"m_8ee546b8",description:"m_328f68c0",error:"m_8e8a99cc"};function bI({__staticSelector:a,__stylesApiProps:c,className:d,classNames:e,styles:f,unstyled:g,children:i,label:j,description:k,id:l,disabled:n,error:o,size:p,labelPosition:r="left",bodyElement:s="div",labelElement:t="label",variant:u,style:v,vars:w,mod:x,attributes:y,...z}){let A=(0,q.f)({name:a,props:c,className:d,style:v,classes:bH,classNames:e,styles:f,unstyled:g,attributes:y}),B=k?`${l}-description`:void 0,C=o&&"boolean"!=typeof o?`${l}-error`:void 0;return(0,b.jsx)(h.f,{...A("root"),__vars:{"--label-fz":(0,m.o)(p),"--label-lh":(0,m.K)(p,"label-lh")},mod:[{"label-position":r},x],variant:u,size:p,...z,children:(0,b.jsxs)(h.f,{component:s,htmlFor:"label"===s?l:void 0,...A("body"),children:[i,(0,b.jsxs)("div",{...A("labelWrapper"),"data-disabled":n||void 0,children:[j&&(0,b.jsx)(h.f,{component:t,htmlFor:"label"===t?l:void 0,...A("label"),"data-disabled":n||void 0,children:j}),k&&(0,b.jsx)(a_.Description,{id:B,size:p,__inheritStyles:!1,...A("description"),children:k}),o&&"boolean"!=typeof o&&(0,b.jsx)(a_.Error,{id:C,size:p,__inheritStyles:!1,...A("error"),children:o})]})]})})}function bJ(a){return"string"==typeof a||"number"==typeof a||"boolean"==typeof a||"bigint"==typeof a}function bK({children:a,role:c,invalid:e,required:f}){let g=(0,d.use)(aK);return g?(0,b.jsx)("div",{role:c,"aria-labelledby":g.labelId,"aria-describedby":g.describedBy,"aria-invalid":e||void 0,"aria-required":f||void 0,children:a}):(0,b.jsx)(b.Fragment,{children:a})}bI.displayName="@mantine/core/InlineInput";let bL=(0,d.createContext)(null),bM={hiddenInputValuesSeparator:","},bN=(0,j.b)(a=>{let{value:c,defaultValue:e,onChange:f,size:h,wrapperProps:i,children:j,readOnly:k,name:l,hiddenInputValuesSeparator:m,hiddenInputProps:n,maxSelectedValues:o,disabled:q,...r}=(0,p.f)("SwitchGroup",bM,a),[s,t]=(0,g.f)({value:c,defaultValue:e,finalValue:[],onChange:f}),u=(0,d.useMemo)(()=>s.every(a=>"string"==typeof a)?s:s.map(String),[s]),v=u.join(m);return(0,b.jsx)(bL,{value:{value:u,rawValue:s===u?void 0:s,onChange:(a,b)=>{if(k)return;let c=bJ(a)?a:bJ(b)?b:a.currentTarget.value,d=s.includes(c);!d&&o&&s.length>=o||t(d?s.filter(a=>a!==c):[...s,c])},size:h,isDisabled:(a,b)=>{if(q)return!0;if(!o)return!1;let c=b??u.includes(a),d=s.length>=o;return!c&&d}},children:(0,b.jsxs)(a_.Wrapper,{size:h,...i,...r,labelElement:"div",__staticSelector:"SwitchGroup",children:[(0,b.jsx)(bK,{role:"group",children:j}),(0,b.jsx)("input",{type:"hidden",name:l,value:v,...n})]})})});bN.classes=a_.Wrapper.classes,bN.displayName="@mantine/core/SwitchGroup";var bO={root:"m_5f93f3bb",input:"m_926b4011",track:"m_9307d992",thumb:"m_93039a1d",trackLabel:"m_8277e082"};let bP={labelPosition:"right",withThumbIndicator:!0},bQ=(0,i.f)((a,{radius:b,color:c,size:d})=>({root:{"--switch-radius":void 0===b?void 0:(0,m.V)(b),"--switch-height":(0,m.K)(d,"switch-height"),"--switch-width":(0,m.K)(d,"switch-width"),"--switch-thumb-size":(0,m.K)(d,"switch-thumb-size"),"--switch-label-font-size":(0,m.K)(d,"switch-label-font-size"),"--switch-track-label-padding":(0,m.K)(d,"switch-track-label-padding"),"--switch-color":c?(0,o.f)(c,a):void 0}})),bR=(0,j.$)(a=>{let c=(0,p.f)("Switch",bP,a),{classNames:e,className:i,style:j,styles:k,unstyled:l,vars:m,color:n,label:o,offLabel:r,onLabel:s,id:t,size:u,radius:v,wrapperProps:w,thumbIcon:x,checked:y,defaultChecked:z,onChange:A,labelPosition:B,description:C,error:D,disabled:E,variant:F,rootRef:G,mod:H,withThumbIndicator:I,attributes:J,...K}=c,L=(0,d.use)(bL),M=u||L?.size,N=(0,q.f)({name:"Switch",props:c,classes:bO,className:i,style:j,classNames:e,styles:k,unstyled:l,attributes:J,vars:m,varsResolver:bQ}),{styleProps:O,rest:P}=(0,az.f)(K),Q=(0,f.f)(t),R=[C?`${Q}-description`:void 0,D&&"boolean"!=typeof D?`${Q}-error`:void 0,P["aria-describedby"]].filter(Boolean).join(" ")||void 0,S={checked:(L?.rawValue??L?.value)?.includes(P.value)??y,onChange:a=>{L?.onChange(a,P.value),A?.(a)}},T=E||L?.isDisabled?.(P.value,S.checked),[U,V]=(0,g.f)({value:S.checked??y,defaultValue:z,finalValue:!1});return(0,b.jsxs)(bI,{...N("root"),__staticSelector:"Switch",__stylesApiProps:c,id:Q,size:M,labelPosition:B,label:o,description:C,error:D,disabled:T,bodyElement:"label",labelElement:"span",classNames:e,styles:k,unstyled:l,"data-checked":S.checked,variant:F,ref:G,mod:H,attributes:J,inert:P.inert,...O,...w,children:[(0,b.jsx)("input",{...P,...S,disabled:T,checked:U,"data-checked":S.checked,onChange:a=>{P.readOnly||(S.onChange?.(a),V(a.currentTarget.checked))},id:Q,type:"checkbox",role:"switch",inert:P.inert,"aria-describedby":R,...N("input")}),(0,b.jsxs)(h.f,{"aria-hidden":"true",component:"span",mod:{error:D,"label-position":B,"without-labels":!s&&!r},...N("track"),children:[(0,b.jsx)(h.f,{component:"span",mod:{"reduce-motion":!0,"with-thumb-indicator":I&&!x},...N("thumb"),children:x}),(0,b.jsx)("span",{...N("trackLabel"),children:U?s:r})]})]})});function bS(a){return"string"!=typeof a?"":a.charAt(0).toUpperCase()+a.slice(1)}function bT(a){return bS(a.replace(/([a-z])([A-Z])/g,"$1 $2").toLowerCase())}bR.classes={...bO,...bH},bR.varsResolver=bQ,bR.displayName="@mantine/core/Switch",bR.Group=bN;var bU=a.i(25739);function bV(a,b){let c,e;(0,d.useEffect)(a,(c=(0,d.useRef)([]),e=(0,d.useRef)(0),!function(a,b){if(!a||!b)return!1;if(a===b)return!0;if(a.length!==b.length)return!1;for(let c=0;c<a.length;c+=1)if(!function(a,b){if(a===b||Number.isNaN(a)&&Number.isNaN(b))return!0;if(!(a instanceof Object)||!(b instanceof Object))return!1;let c=Object.keys(a),{length:d}=c;if(d!==Object.keys(b).length)return!1;for(let e=0;e<d;e+=1){let d=c[e];if(!Object.hasOwn(b,d)||a[d]!==b[d]&&!(Number.isNaN(a[d])&&Number.isNaN(b[d])))return!1}return!0}(a[c],b[c]))return!1;return!0}(c.current,b)&&(c.current=b,e.current+=1),[e.current]))}var bW=a.i(4862),bX=a.i(42144),bY=a.i(31301);function bZ(a,b,c={autoInvoke:!1}){let e=(0,d.useRef)(null),f=(0,bY.f)(a),g=(0,d.useCallback)((...a)=>{e.current||(e.current=window.setTimeout(()=>{e.current=null,f(...a)},b))},[b]),h=(0,d.useCallback)(()=>{e.current&&(window.clearTimeout(e.current),e.current=null)},[]);return(0,d.useEffect)(()=>{if(c.autoInvoke)return g(),h},[h,g]),(0,d.useEffect)(()=>h,[h]),{start:g,clear:h}}var b$=a.i(6089),b_=a.i(61019),b0={root:"m_96b553a6"};let b1=(0,i.f)((a,{transitionDuration:b},{shouldReduceMotion:c})=>({root:{"--transition-duration":a.respectReducedMotion&&c?"0ms":"number"==typeof b?`${b}ms`:b||"150ms"}})),b2=(0,j.$)(a=>{let c=(0,p.f)("FloatingIndicator",null,a),{classNames:e,className:f,style:g,styles:i,unstyled:j,vars:k,target:l,parent:m,transitionDuration:n,mod:o,displayAfterTransitionEnd:r,onTransitionStart:s,onTransitionEnd:t,attributes:u,ref:v,...w}=c,x=(0,bW.f)(),y=(0,q.f)({name:"FloatingIndicator",classes:b0,props:c,className:f,style:g,classNames:e,styles:i,unstyled:j,attributes:u,vars:k,varsResolver:b1,stylesCtx:{shouldReduceMotion:x}}),z=(0,d.useRef)(null),{initialized:A,hidden:B}=function({target:a,parent:b,ref:c,displayAfterTransitionEnd:e,onTransitionStart:f,onTransitionEnd:g}){let h=(0,d.useRef)(-1),i=(0,d.useRef)(a),[j,k]=(0,d.useState)(!1),[l,m]=(0,d.useState)("boolean"==typeof e&&e),n=()=>{if(!a||!b||!c.current)return;let d=a.getBoundingClientRect(),e=b.getBoundingClientRect(),f=0===b.offsetWidth?1:e.width/b.offsetWidth,g=0===b.offsetHeight?1:e.height/b.offsetHeight,h=window.getComputedStyle(a),i=window.getComputedStyle(b),j=(0,b_.f)(h.borderTopWidth)+(0,b_.f)(i.borderTopWidth),k=(0,b_.f)(h.borderLeftWidth)+(0,b_.f)(i.borderLeftWidth),l={top:(d.top-e.top)/g-j,left:(d.left-e.left)/f-k,width:d.width/f,height:d.height/g};c.current.style.transform=`translateY(${l.top}px) translateX(${l.left}px)`,c.current.style.width=`${l.width}px`,c.current.style.height=`${l.height}px`},o=()=>{window.clearTimeout(h.current),c.current&&(c.current.style.transitionDuration="0ms"),n(),h.current=window.setTimeout(()=>{c.current&&(c.current.style.transitionDuration="")},30)},p=(0,d.useRef)(null),q=(0,d.useRef)(null),r=(0,d.useRef)(null);return(0,d.useEffect)(()=>{if(j&&i.current!==a&&f&&f(),i.current=a,n(),a)return p.current=new ResizeObserver(o),p.current.observe(a),b&&(q.current=new ResizeObserver(o),q.current.observe(b),r.current=new MutationObserver(()=>{b.contains(a)&&n()}),r.current.observe(b,{childList:!0,subtree:!0})),()=>{p.current?.disconnect(),q.current?.disconnect(),r.current?.disconnect()}},[b,a]),(0,d.useEffect)(()=>{if(b){let a=a=>{(function(a,b){if(!b||!a)return!1;let c=b.parentNode;for(;null!=c;){if(c===a)return!0;c=c.parentNode}return!1})(a.target,b)&&(o(),m(!1))};return b.addEventListener("transitionend",a),()=>{b.removeEventListener("transitionend",a)}}},[b]),(0,d.useEffect)(()=>{if(c.current&&g){let a=a=>{"transform"===a.propertyName&&g()};return c.current.addEventListener("transitionend",a),()=>{c.current?.removeEventListener("transitionend",a)}}},[g]),bZ(()=>{"test"!==(0,b$.f)()&&k(!0)},20,{autoInvoke:!0}),(0,bX.f)(a=>{a.forEach(a=>{"attributes"===a.type&&"dir"===a.attributeName&&o()})},{attributes:!0,attributeFilter:["dir"]},()=>document.documentElement),{initialized:j,hidden:l}}({target:l,parent:m,ref:z,displayAfterTransitionEnd:r,onTransitionStart:s,onTransitionEnd:t}),C=(0,bU.L)(v,z);return l&&m?(0,b.jsx)(h.f,{ref:C,mod:[{initialized:A,hidden:B},o],...y("root"),...w}):null});b2.displayName="@mantine/core/FloatingIndicator",b2.classes=b0,b2.varsResolver=b1;var b3={root:"m_cf365364",indicator:"m_9e182ccd",label:"m_1738fcb2",input:"m_1714d588",control:"m_69686b9b",innerLabel:"m_78882f40"};let b4={withItemsBorders:!0},b5=(0,i.f)((a,{radius:b,color:c,transitionDuration:d,size:e,transitionTimingFunction:f})=>({root:{"--sc-radius":void 0===b?void 0:(0,m.V)(b),"--sc-color":c?(0,o.f)(c,a):void 0,"--sc-shadow":c?void 0:"var(--mantine-shadow-xs)","--sc-transition-duration":void 0===d?void 0:`${d}ms`,"--sc-transition-timing-function":f,"--sc-padding":(0,m.K)(e,"sc-padding"),"--sc-font-size":(0,m.o)(e)}})),b6=(0,j.b)(a=>{let c=(0,p.f)("SegmentedControl",b4,a),{classNames:e,className:i,style:j,styles:k,unstyled:m,vars:n,data:o,value:r,defaultValue:s,onChange:t,size:u,name:v,disabled:w,readOnly:x,fullWidth:y,orientation:z,radius:A,color:B,transitionDuration:D,transitionTimingFunction:E,variant:F,autoContrast:G,withItemsBorders:H,mod:I,attributes:J,ref:K,...L}=c,M=(0,q.f)({name:"SegmentedControl",props:c,classes:b3,className:i,style:j,classNames:e,styles:k,unstyled:m,attributes:J,vars:n,varsResolver:b5}),N=(0,C.i)(),O=o.map(a=>bJ(a)?{label:`${a}`,value:a}:a),P=function(){let[a,b]=(0,d.useState)(!1);return(0,d.useEffect)(()=>b(!0),[]),a}(),[Q,R]=(0,d.useState)(0),[S,T]=(0,d.useState)(null),[U,V]=(0,d.useState)({}),[W,X]=(0,g.f)({value:r,defaultValue:s,finalValue:Array.isArray(o)?O.find(a=>!a.disabled)?.value??o[0]?.value??null:null,onChange:t}),Y=(0,f.f)(v),Z=O.map(a=>`${a.value}`),$=O.map(a=>(0,d.createElement)(h.f,{...M("control"),mod:{active:W===a.value,orientation:z},key:`${a.value}`},(0,d.createElement)("input",{...M("input"),disabled:w||a.disabled,type:"radio",name:Y,value:`${a.value}`,id:`${Y}-${a.value}`,checked:W===a.value,onChange:()=>!x&&X(a.value),"data-focus-ring":N.focusRing,key:`${a.value}-input`}),(0,d.createElement)(h.f,{component:"label",...M("label"),mod:{active:W===a.value&&!(w||a.disabled),disabled:w||a.disabled,"read-only":x},htmlFor:`${Y}-${a.value}`,ref:b=>{var c;c=`${a.value}`,null!==b&&U[c]!==b&&(U[c]=b,V({...U}))},__vars:{"--sc-label-color":void 0!==B?(0,l.p)({color:B,theme:N,autoContrast:G}):void 0},key:`${a.value}-label`},(0,b.jsx)("span",{...M("innerLabel"),children:a.label})))),_=(0,bU.L)(K,T);return(bV(()=>{R(a=>a+1)},[o.length]),bV(()=>{V(a=>{let b={};return Z.forEach(c=>{c in a&&(b[c]=a[c])}),Object.keys(b).length===Object.keys(a).length?a:b})},[Z]),0===o.length)?null:(0,b.jsxs)(h.f,{...M("root"),variant:F,size:u,ref:_,mod:[{"full-width":y,orientation:z,initialized:P,"with-items-borders":H},I],...L,role:"radiogroup","data-disabled":w,children:[void 0!==W&&(0,b.jsx)(b2,{target:U[`${W}`],parent:S,component:"span",transitionDuration:"var(--sc-transition-duration)",...M("indicator")},Q),$]})});function b7(a){return a.map(a=>"string"==typeof a?{label:bS(a),value:a}:{value:a.value,label:bS(a.label)})}b6.classes=b3,b6.varsResolver=b5,b6.displayName="@mantine/core/SegmentedControl";var b8=a.i(3969),b9={root:"m_de3d2490",colorOverlay:"m_862f3d1b",shadowOverlay:"m_98ae7f22",alphaOverlay:"m_95709ac0",childrenOverlay:"m_93e74e3"};let ca={withShadow:!0},cb=(0,i.f)((a,{radius:b,size:c})=>({root:{"--cs-radius":void 0===b?void 0:(0,m.V)(b),"--cs-size":(0,_.t)(c)}})),cc=(0,P.f)(a=>{let c=(0,p.f)("ColorSwatch",ca,a),{classNames:d,className:e,style:f,styles:g,unstyled:i,vars:j,color:k,radius:l,withShadow:m,children:n,attributes:o,...r}=(0,p.f)("ColorSwatch",ca,c),s=(0,q.f)({name:"ColorSwatch",props:c,classes:b9,className:e,style:f,classNames:d,styles:g,unstyled:i,attributes:o,vars:j,varsResolver:cb});return(0,b.jsxs)(h.f,{...s("root",{focusable:!0}),...r,children:[(0,b.jsx)("span",{...s("alphaOverlay")}),m&&(0,b.jsx)("span",{...s("shadowOverlay")}),(0,b.jsx)("span",{...s("colorOverlay",{style:{backgroundColor:k}})}),(0,b.jsx)("span",{...s("childrenOverlay"),children:n})]})});cc.classes=b9,cc.varsResolver=cb,cc.displayName="@mantine/core/ColorSwatch";var cd=a.i(15878),ce=a.i(51351),cf=a.i(61549),cg=a.i(66713),ch=a.i(39485);function ci(a){return{x:(0,ch.f)(a.x,0,1),y:(0,ch.f)(a.y,0,1)}}function cj(a,b,c="ltr"){let e=(0,d.useRef)(!1),f=(0,d.useRef)(!1),g=(0,d.useRef)(0),h=(0,d.useRef)(null),i=(0,d.useRef)(null),[j,k]=(0,d.useState)(!1),l=(0,bY.f)(a),m=(0,bY.f)(b?.onScrubStart),n=(0,bY.f)(b?.onScrubEnd);return(0,d.useEffect)(()=>(e.current=!0,()=>{i.current?.()}),[]),{ref:(0,d.useCallback)(a=>{let b=({x:b,y:d})=>{cancelAnimationFrame(g.current);let f=()=>{if(h.current=null,e.current&&a){a.style.userSelect="none";let e=a.getBoundingClientRect();if(e.width&&e.height){let a=(0,ch.f)((b-e.left)/e.width,0,1);l({x:"ltr"===c?a:1-a,y:(0,ch.f)((d-e.top)/e.height,0,1)})}}};h.current=f,g.current=requestAnimationFrame(f)},d=()=>{document.removeEventListener("mousemove",q),document.removeEventListener("mouseup",o),document.removeEventListener("touchmove",s),document.removeEventListener("touchend",o),document.removeEventListener("touchcancel",o)},j=()=>{!f.current&&e.current&&(f.current=!0,m?.(),k(!0),document.addEventListener("mousemove",q),document.addEventListener("mouseup",o),document.addEventListener("touchmove",s,{passive:!1}),document.addEventListener("touchend",o),document.addEventListener("touchcancel",o))},o=()=>{f.current&&e.current&&(f.current=!1,k(!1),d(),h.current&&(cancelAnimationFrame(g.current),h.current()),setTimeout(()=>{n?.()},0))},p=a=>{j(),a.preventDefault(),q(a)},q=a=>b({x:a.clientX,y:a.clientY}),r=a=>{a.cancelable&&a.preventDefault(),j(),s(a)},s=a=>{a.cancelable&&a.preventDefault(),b({x:a.changedTouches[0].clientX,y:a.changedTouches[0].clientY})};return a?.addEventListener("mousedown",p),a?.addEventListener("touchstart",r,{passive:!1}),i.current=()=>{d(),cancelAnimationFrame(g.current),h.current=null},()=>{a&&(a.removeEventListener("mousedown",p),a.removeEventListener("touchstart",r))}},[c,l,m,n]),active:j}}let ck=(0,d.createContext)(null);function cl({position:a,...c}){return(0,b.jsx)(h.f,{__vars:{"--thumb-y-offset":`${100*a.y}%`,"--thumb-x-offset":`${100*a.x}%`},...c})}cl.displayName="@mantine/core/ColorPickerThumb";var cm={wrapper:"m_fee9c77",preview:"m_9dddfbac",body:"m_bffecc3e",sliders:"m_3283bb96",thumb:"m_40d572ba",swatch:"m_d8ee6fd8",swatches:"m_5711e686",saturation:"m_202a296e",saturationOverlay:"m_11b3db02",slider:"m_d856d47d",sliderOverlay:"m_8f327113"};let cn=(0,j.$)(a=>{let c=(0,p.f)("ColorSlider",null,a),{classNames:e,className:f,style:g,styles:i,unstyled:j,vars:k,onChange:l,onChangeEnd:m,maxValue:n,round:o,size:r="md",focusable:s=!0,value:t,overlays:u,thumbColor:v="transparent",onScrubStart:w,onScrubEnd:x,__staticSelector:y="ColorPicker",attributes:z,ref:A,...B}=c,D=(0,q.f)({name:y,classes:cm,props:c,className:f,style:g,classNames:e,styles:i,unstyled:j,attributes:z,rootSelector:"slider"}),E=(0,d.use)(ck)?.getStyles||D,F=(0,C.i)(),[G,H]=(0,d.useState)({y:0,x:t/n}),I=(0,d.useRef)(G),J=a=>o?Math.round(a*n):a*n,{ref:K}=cj(({x:a,y:b})=>{I.current={x:a,y:b},l?.(J(a))},{onScrubEnd:()=>{let{x:a}=I.current;m?.(J(a)),x?.()},onScrubStart:w});(0,cg.f)(()=>{H({y:0,x:t/n})},[t]);let L=(a,b)=>{a.preventDefault();let c=ci(b);l?.(J(c.x)),m?.(J(c.x))},M=u.map((a,b)=>(0,d.createElement)("div",{...E("sliderOverlay"),style:a,key:b}));return(0,b.jsxs)(h.f,{...B,ref:(0,bU.L)(K,A),...E("slider"),size:r,role:"slider","aria-valuenow":t,"aria-valuemax":n,"aria-valuemin":0,tabIndex:s?0:-1,onKeyDown:a=>{switch(a.key){case"ArrowRight":L(a,{x:G.x+.05,y:G.y});break;case"ArrowLeft":L(a,{x:G.x-.05,y:G.y})}},"data-focus-ring":F.focusRing,__vars:{"--cp-thumb-size":`var(--cp-thumb-size-${r})`},children:[M,(0,b.jsx)(cl,{position:G,...E("thumb",{style:{top:(0,_.t)(1),background:v}})})]})});function co(a,b=0,c=10**b){return Math.round(c*a)/c}cn.displayName="@mantine/core/ColorSlider",cn.classes=cm;let cp={grad:.9,turn:360,rad:360/(2*Math.PI)},cq=/hsla?\(?\s*(-?\d*\.?\d+)(deg|rad|grad|turn)?[,\s]+(-?\d*\.?\d+)%?[,\s]+(-?\d*\.?\d+)%?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;function cr(a){let b=cq.exec(a);return b?function({h:a,s:b,l:c,a:d}){let e=(c<50?c:100-c)/100*b;return{h:a,s:e>0?2*e/(c+e)*100:0,v:c+e,a:d}}({h:function(a,b="deg"){return Number(a)*(cp[b]||1)}(b[1],b[2]),s:Number(b[3]),l:Number(b[4]),a:void 0===b[5]?1:Number(b[5])/(b[6]?100:1)}):{h:0,s:0,v:0,a:1}}function cs({r:a,g:b,b:c,a:d}){let e=Math.max(a,b,c),f=e-Math.min(a,b,c),g=f?e===a?(b-c)/f:e===b?2+(c-a)/f:4+(a-b)/f:0;return{h:co(60*(g<0?g+6:g),3),s:co(e?f/e*100:0,3),v:co(e/255*100,3),a:d}}function ct(a){let b="#"===a[0]?a.slice(1):a;return 3===b.length?cs({r:parseInt(b[0]+b[0],16),g:parseInt(b[1]+b[1],16),b:parseInt(b[2]+b[2],16),a:1}):cs({r:parseInt(b.slice(0,2),16),g:parseInt(b.slice(2,4),16),b:parseInt(b.slice(4,6),16),a:1})}let cu=/rgba?\(?\s*(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?[,\s]+(-?\d*\.?\d+)(%)?,?\s*[/\s]*(-?\d*\.?\d+)?(%)?\s*\)?/i;function cv(a){let b=cu.exec(a);return b?cs({r:Number(b[1])/(b[2]?100/255:1),g:Number(b[3])/(b[4]?100/255:1),b:Number(b[5])/(b[6]?100/255:1),a:void 0===b[7]?1:Number(b[7])/(b[8]?100:1)}):{h:0,s:0,v:0,a:1}}let cw={hex:/^#?([0-9A-F]{3}){1,2}$/i,hexa:/^#?([0-9A-F]{4}){1,2}$/i,rgb:/^rgb\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,rgba:/^rgba\((\d+),\s*(\d+),\s*(\d+)(?:,\s*(\d+(?:\.\d+)?))?\)$/i,hsl:/^hsl\(\s*(\d+)\s*,\s*(\d+(?:\.\d+)?%)\s*,\s*(\d+(?:\.\d+)?%)\)$/i,hsla:/^hsla\((\d+),\s*([\d.]+)%,\s*([\d.]+)%,\s*(\d*(?:\.\d+)?)\)$/i},cx={hex:ct,hexa:function(a){let b="#"===a[0]?a.slice(1):a,c=a=>co(parseInt(a,16)/255,3);if(4===b.length){let a=b.slice(0,3),d=c(b[3]+b[3]);return{...ct(a),a:d}}let d=b.slice(0,6),e=c(b.slice(6,8));return{...ct(d),a:e}},rgb:cv,rgba:cv,hsl:cr,hsla:cr};function cy(a){if("string"!=typeof a)return{h:0,s:0,v:0,a:1};if("transparent"===a)return{h:0,s:0,v:0,a:0};let b=a.trim();for(let[a,c]of Object.entries(cw))if(c.test(b))return cx[a](b);return{h:0,s:0,v:0,a:1}}let cz={__staticSelector:"AlphaSlider"},cA=(0,j.$)(a=>{let{value:c,onChange:d,onChangeEnd:e,color:f,...g}=(0,p.f)("AlphaSlider",cz,a);return(0,b.jsx)(cn,{...g,value:c,onChange:a=>d?.(co(a,2)),onChangeEnd:a=>e?.(co(a,2)),maxValue:1,round:!1,"data-alpha":!0,overlays:[{backgroundImage:"linear-gradient(45deg, var(--slider-checkers) 25%, transparent 25%), linear-gradient(-45deg, var(--slider-checkers) 25%, transparent 25%), linear-gradient(45deg, transparent 75%, var(--slider-checkers) 75%), linear-gradient(-45deg, var(--mantine-color-body) 75%, var(--slider-checkers) 75%)",backgroundSize:`${(0,_.t)(8)} ${(0,_.t)(8)}`,backgroundPosition:`0 0, 0 ${(0,_.t)(4)}, ${(0,_.t)(4)} ${(0,_.t)(-4)}, ${(0,_.t)(-4)} 0`},{backgroundImage:`linear-gradient(90deg, transparent, ${f})`},{boxShadow:`rgba(0, 0, 0, .1) 0 0 0 ${(0,_.t)(1)} inset, rgb(0, 0, 0, .15) 0 0 ${(0,_.t)(4)} inset`}]})});function cB({h:a,s:b,v:c,a:d}){let e=a/360*6,f=b/100,g=c/100,h=Math.floor(e),i=g*(1-f),j=g*(1-(e-h)*f),k=g*(1-(1-e+h)*f),l=h%6;return{r:co(255*[g,j,i,i,k,g][l]),g:co(255*[k,g,g,j,i,i][l]),b:co(255*[i,i,k,g,g,j][l]),a:co(d,2)}}function cC(a,b){let{r:c,g:d,b:e,a:f}=cB(a);return b?`rgba(${c}, ${d}, ${e}, ${co(f,2)})`:`rgb(${c}, ${d}, ${e})`}function cD({h:a,s:b,v:c,a:d},e){let f=(200-b)*c/100,g={h:Math.round(a),s:Math.round(f>0&&f<200?b*c/100/(f<=100?f:200-f)*100:0),l:Math.round(f/2)};return e?`hsla(${g.h}, ${g.s}%, ${g.l}%, ${co(d,2)})`:`hsl(${g.h}, ${g.s}%, ${g.l}%)`}function cE(a){let b=a.toString(16);return b.length<2?`0${b}`:b}function cF(a){let{r:b,g:c,b:d}=cB(a);return`#${cE(b)}${cE(c)}${cE(d)}`}cA.displayName="@mantine/core/AlphaSlider",cA.classes=cn.classes;let cG={hex:cF,hexa:a=>{let b;return b=Math.round(255*a.a),`${cF(a)}${cE(b)}`},rgb:a=>cC(a,!1),rgba:a=>cC(a,!0),hsl:a=>cD(a,!1),hsla:a=>cD(a,!0)};function cH(a,b){return b?a in cG?cG[a](b):cG.hex(b):"#000000"}let cI={__staticSelector:"HueSlider"},cJ=(0,j.$)(a=>{let{value:c,onChange:d,onChangeEnd:e,color:f,...g}=(0,p.f)("HueSlider",cI,a);return(0,b.jsx)(cn,{...g,value:c,onChange:d,onChangeEnd:e,maxValue:360,thumbColor:`hsl(${c}, 100%, 50%)`,round:!0,"data-hue":!0,overlays:[{backgroundImage:"linear-gradient(to right,hsl(0,100%,50%),hsl(60,100%,50%),hsl(120,100%,50%),hsl(170,100%,50%),hsl(240,100%,50%),hsl(300,100%,50%),hsl(360,100%,50%))"},{boxShadow:`rgba(0, 0, 0, .1) 0 0 0 ${(0,_.t)(1)} inset, rgb(0, 0, 0, .15) 0 0 ${(0,_.t)(4)} inset`}]})});function cK({className:a,onChange:c,onChangeEnd:e,value:f,saturationLabel:g,focusable:i=!0,size:j,color:k,onScrubStart:l,onScrubEnd:m,...n}){let{getStyles:o}=(0,d.use)(ck),[p,q]=(0,d.useState)({x:f.s/100,y:1-f.v/100}),r=(0,d.useRef)(p),{ref:s}=cj(({x:a,y:b})=>{r.current={x:a,y:b},c({s:Math.round(100*a),v:Math.round((1-b)*100)})},{onScrubEnd:()=>{let{x:a,y:b}=r.current;e({s:Math.round(100*a),v:Math.round((1-b)*100)}),m?.()},onScrubStart:l});(0,d.useEffect)(()=>{q({x:f.s/100,y:1-f.v/100})},[f.s,f.v]);let t=(a,b)=>{a.preventDefault();let d=ci(b);c({s:Math.round(100*d.x),v:Math.round((1-d.y)*100)}),e({s:Math.round(100*d.x),v:Math.round((1-d.y)*100)})};return(0,b.jsxs)(h.f,{...o("saturation"),ref:s,...n,role:"slider","aria-label":g,"aria-valuenow":p.x,"aria-valuetext":cH("rgba",f),tabIndex:i?0:-1,onKeyDown:a=>{switch(a.key){case"ArrowUp":t(a,{y:p.y-.05,x:p.x});break;case"ArrowDown":t(a,{y:p.y+.05,x:p.x});break;case"ArrowRight":t(a,{x:p.x+.05,y:p.y});break;case"ArrowLeft":t(a,{x:p.x-.05,y:p.y})}},children:[(0,b.jsx)("div",{...o("saturationOverlay",{style:{backgroundColor:`hsl(${f.h}, 100%, 50%)`}})}),(0,b.jsx)("div",{...o("saturationOverlay",{style:{backgroundImage:"linear-gradient(90deg, #fff, transparent)"}})}),(0,b.jsx)("div",{...o("saturationOverlay",{style:{backgroundImage:"linear-gradient(0deg, #000, transparent)"}})}),(0,b.jsx)(cl,{position:p,...o("thumb",{style:{backgroundColor:k}})})]})}cJ.displayName="@mantine/core/HueSlider",cJ.classes=cn.classes,cK.displayName="@mantine/core/Saturation";var cL=a.i(75847);function cM({className:a,datatype:c,setValue:e,onChangeEnd:f,size:g,focusable:i,data:j,swatchesPerRow:k,value:l,...m}){let n=(0,d.use)(ck),o=j.map((a,c)=>(0,d.createElement)(cc,{...n.getStyles("swatch"),unstyled:n.unstyled,component:"button",type:"button",color:a,key:c,radius:"sm",onClick:()=>{e(a),f?.(a)},"aria-label":a,tabIndex:i?0:-1,"data-swatch":!0},l===a&&(0,b.jsx)(cd._,{size:"35%",color:.5>(0,cL.E)(a)?"white":"black"})));return(0,b.jsx)(h.f,{...n.getStyles("swatches"),...m,children:o})}cM.displayName="@mantine/core/Swatches";let cN={swatchesPerRow:7,withPicker:!0,focusable:!0,size:"md",__staticSelector:"ColorPicker"},cO=(0,i.f)((a,{size:b,swatchesPerRow:c})=>({wrapper:{"--cp-preview-size":(0,m.K)(b,"cp-preview-size"),"--cp-width":(0,m.K)(b,"cp-width"),"--cp-body-spacing":(0,m.m)(b),"--cp-swatch-size":`${100/c}%`,"--cp-thumb-size":(0,m.K)(b,"cp-thumb-size"),"--cp-saturation-height":(0,m.K)(b,"cp-saturation-height")}})),cP=(0,j.$)(a=>{let c=(0,p.f)("ColorPicker",cN,a),{classNames:e,className:f,style:i,styles:j,unstyled:k,vars:l,format:m="hex",value:n,defaultValue:o,onChange:r,onChangeEnd:s,withPicker:t,size:u,saturationLabel:v,hueLabel:w,alphaLabel:x,focusable:y,swatches:z,swatchesPerRow:A,fullWidth:B,onColorSwatchClick:C,__staticSelector:D,mod:E,attributes:F,name:G,hiddenInputProps:H,...I}=c,J=(0,q.f)({name:D,props:c,classes:cm,className:f,style:i,classNames:e,styles:j,unstyled:k,attributes:F,rootSelector:"wrapper",vars:l,varsResolver:cO}),K=(0,d.useRef)(m||"hex"),L=(0,d.useRef)(-1),M=(0,d.useRef)(!1),N="hexa"===m||"rgba"===m||"hsla"===m,[O,P,Q]=(0,g.f)({value:n,defaultValue:o,finalValue:"#FFFFFF",onChange:r}),[R,S]=(0,d.useState)(cy(O)),T=(0,d.useRef)(R),U=a=>{T.current=a,S(a)},V=()=>{window.clearTimeout(L.current),M.current=!0},W=()=>{window.clearTimeout(L.current),L.current=window.setTimeout(()=>{M.current=!1},200)},X=a=>{let b={...T.current,...a};U(b),P(cH(K.current,b))};return(0,cg.f)(()=>{"string"==typeof n&&function(a){for(let[,b]of Object.entries(cw))if(b.test(a))return!0;return!1}(n)&&!M.current&&U(cy(n))},[n]),(0,cg.f)(()=>{K.current=m||"hex",P(cH(K.current,R))},[m]),(0,b.jsx)(ck,{value:{getStyles:J,unstyled:k},children:(0,b.jsxs)(h.f,{...J("wrapper"),size:u,mod:[{"full-width":B},E],...I,children:[G&&(0,b.jsx)("input",{type:"hidden",name:G,value:O,...H}),t&&(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(cK,{value:R,onChange:X,onChangeEnd:({s:a,v:b})=>s?.(cH(K.current,{...R,s:a,v:b})),color:O,size:u,focusable:y,saturationLabel:v,onScrubStart:V,onScrubEnd:W}),(0,b.jsxs)("div",{...J("body"),children:[(0,b.jsxs)("div",{...J("sliders"),children:[(0,b.jsx)(cJ,{value:R.h,onChange:a=>X({h:a}),onChangeEnd:a=>s?.(cH(K.current,{...R,h:a})),size:u,focusable:y,"aria-label":w,onScrubStart:V,onScrubEnd:W}),N&&(0,b.jsx)(cA,{value:R.a,onChange:a=>X({a}),onChangeEnd:a=>{s?.(cH(K.current,{...R,a}))},size:u,color:cH("hex",R),focusable:y,"aria-label":x,onScrubStart:V,onScrubEnd:W})]}),N&&(0,b.jsx)(cc,{color:O,radius:"sm",size:"var(--cp-preview-size)",...J("preview")})]})]}),Array.isArray(z)&&(0,b.jsx)(cM,{data:z,swatchesPerRow:A,focusable:y,setValue:P,value:O,onChangeEnd:a=>{let b=cH(m,cy(a));C?.(b),s?.(b),Q||U(cy(a))}})]})})});function cQ(){return(0,b.jsxs)("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"none",viewBox:"0 0 200 200",style:{width:(0,_.t)(18),height:(0,_.t)(18)},children:[(0,b.jsx)("path",{fill:"#FF5178",d:"M100 0a100 100 0 00-50 13.398l30 51.961A40 40 0 01100 60V0z"}),(0,b.jsx)("path",{fill:"#FF9259",d:"M49.982 13.408a99.999 99.999 0 00-36.595 36.61l51.968 29.99a40 40 0 0114.638-14.645l-30.01-51.955z"}),(0,b.jsx)("path",{fill:"#FFD23B",d:"M13.386 50.02A100 100 0 000 100.025l60-.014a40 40 0 015.354-20.002L13.386 50.021z"}),(0,b.jsx)("path",{fill:"#89C247",d:"M0 100a99.999 99.999 0 0013.398 50l51.961-30A40.001 40.001 0 0160 100H0z"}),(0,b.jsx)("path",{fill:"#49B296",d:"M13.39 149.989a100.001 100.001 0 0036.599 36.607l30.006-51.958a39.99 39.99 0 01-14.639-14.643l-51.965 29.994z"}),(0,b.jsx)("path",{fill:"#2897B1",d:"M49.989 186.596A99.995 99.995 0 0099.987 200l.008-60a39.996 39.996 0 01-20-5.362l-30.007 51.958z"}),(0,b.jsx)("path",{fill:"#3EC3FF",d:"M100 200c17.554 0 34.798-4.621 50-13.397l-30-51.962A40 40 0 01100 140v60z"}),(0,b.jsx)("path",{fill:"#09A1E5",d:"M150.003 186.601a100.001 100.001 0 0036.601-36.604l-51.962-29.998a40 40 0 01-14.641 14.641l30.002 51.961z"}),(0,b.jsx)("path",{fill:"#077CCC",d:"M186.607 149.992A99.993 99.993 0 00200 99.99l-60 .006a39.998 39.998 0 01-5.357 20.001l51.964 29.995z"}),(0,b.jsx)("path",{fill:"#622876",d:"M200 100c0-17.554-4.621-34.798-13.397-50l-51.962 30A39.997 39.997 0 01140 100h60z"}),(0,b.jsx)("path",{fill:"#962B7C",d:"M186.597 49.99a99.994 99.994 0 00-36.606-36.598l-29.995 51.965a40 40 0 0114.643 14.64l51.958-30.006z"}),(0,b.jsx)("path",{fill:"#CB2E81",d:"M149.976 13.384A99.999 99.999 0 0099.973 0l.016 60a40.001 40.001 0 0120.002 5.353l29.985-51.97z"})]})}cP.classes=cm,cP.varsResolver=cO,cP.displayName="@mantine/core/ColorPicker";var cR={dropdown:"m_88b62a41",search:"m_985517d8",options:"m_b2821a6e",option:"m_92253aa5",empty:"m_2530cd1d",header:"m_858f94bd",footer:"m_82b967cb",group:"m_254f3e4f",groupLabel:"m_2bb2e9e5",chevron:"m_2943220b",optionsDropdownOption:"m_390b5f4",optionsDropdownCheckIcon:"m_8ee53fc2",optionsDropdownCheckPlaceholder:"m_a530ee0a"};let cS={error:null},cT=(0,i.f)((a,{size:b,color:c})=>({chevron:{"--combobox-chevron-size":(0,m.K)(b,"combobox-chevron-size"),"--combobox-chevron-color":c?(0,o.f)(c,a):void 0}})),cU=(0,j.$)(a=>{let c=(0,p.f)("ComboboxChevron",cS,a),{size:d,error:e,style:f,className:g,classNames:i,styles:j,unstyled:k,vars:l,attributes:m,mod:n,...o}=c,r=(0,q.f)({name:"ComboboxChevron",classes:cR,props:c,style:f,className:g,classNames:i,styles:j,unstyled:k,vars:l,varsResolver:cT,attributes:m,rootSelector:"chevron"});return(0,b.jsx)(h.f,{component:"svg",...o,...r("chevron"),size:d,viewBox:"0 0 15 15",fill:"none",xmlns:"http://www.w3.org/2000/svg",mod:["combobox-chevron",{error:e},n],children:(0,b.jsx)("path",{d:"M4.93179 5.43179C4.75605 5.60753 4.75605 5.89245 4.93179 6.06819C5.10753 6.24392 5.39245 6.24392 5.56819 6.06819L7.49999 4.13638L9.43179 6.06819C9.60753 6.24392 9.89245 6.24392 10.0682 6.06819C10.2439 5.89245 10.2439 5.60753 10.0682 5.43179L7.81819 3.18179C7.73379 3.0974 7.61933 3.04999 7.49999 3.04999C7.38064 3.04999 7.26618 3.0974 7.18179 3.18179L4.93179 5.43179ZM10.0682 9.56819C10.2439 9.39245 10.2439 9.10753 10.0682 8.93179C9.89245 8.75606 9.60753 8.75606 9.43179 8.93179L7.49999 10.8636L5.56819 8.93179C5.39245 8.75606 5.10753 8.75606 4.93179 8.93179C4.75605 9.10753 4.75605 9.39245 4.93179 9.56819L7.18179 11.8182C7.35753 11.9939 7.64245 11.9939 7.81819 11.8182L10.0682 9.56819Z",fill:"currentColor",fillRule:"evenodd",clipRule:"evenodd"})})});function cV(a){return a?a.map(a=>(function a(b){return"string"==typeof b?{value:b,label:b}:"object"==typeof b&&"value"in b&&!("label"in b)?{value:b.value,label:`${b.value}`,disabled:b.disabled}:"object"==typeof b&&"group"in b?{group:b.group,items:b.items.map(b=>a(b))}:"number"==typeof b||"bigint"==typeof b||"boolean"==typeof b?{value:b,label:`${b}`}:b})(a)):[]}function cW({data:a}){if("group"in a){let c=a.items.map(a=>(0,b.jsx)(cW,{data:a},a.value));return(0,b.jsx)("optgroup",{label:a.group,children:c})}let{value:c,label:d,...e}=a;return(0,b.jsx)("option",{value:a.value,...e,children:a.label})}cU.classes=cR,cU.varsResolver=cT,cU.displayName="@mantine/core/ComboboxChevron",cW.displayName="@mantine/core/NativeSelectOption";let cX={size:"sm",rightSectionPointerEvents:"none"},cY=(0,j.$)(a=>{let{data:c,children:d,size:e,error:f,rightSection:g,unstyled:h,...i}=(0,p.f)(["Input","InputWrapper","NativeSelect"],cX,a),j=cV(c).map((a,c)=>(0,b.jsx)(cW,{data:a},c));return(0,b.jsx)(a1,{component:"select",...i,__staticSelector:"NativeSelect",size:e,pointer:!0,error:f,unstyled:h,rightSection:g||(0,b.jsx)(cU,{size:e,error:f,unstyled:h}),children:d||j})});function cZ(a,b){return 0===b.length?a:b.reduce((b,c)=>Math.abs(c-a)<Math.abs(b-a)?c:b)}cY.classes=a1.classes,cY.displayName="@mantine/core/NativeSelect";let[c$,c_]=(0,r.f)("SliderProvider was not found in tree");function c0({size:a,disabled:c,variant:d,color:e,thumbSize:f,radius:g,orientation:i,...j}){let{getStyles:k}=c_();return(0,b.jsx)(h.f,{tabIndex:-1,variant:d,size:a,...k("root"),mod:{orientation:i},...j})}c0.displayName="@mantine/core/SliderRoot";var c1=a.i(89463);function c2({max:a,min:c,value:e,position:f,label:g,dragging:i,onMouseDown:j,onKeyDownCapture:k,labelTransitionProps:l,labelAlwaysOn:m,thumbLabel:n,thumbValueText:o,onFocus:p,onBlur:q,showLabelOnHover:r,isHovered:s,children:t=null,disabled:u,orientation:v="horizontal",className:w,style:x,ref:y,...z}){let{getStyles:A}=c_(),[B,C]=(0,d.useState)(!1),D=m||i||B||r&&s,E="function"==typeof o?o(e):o;return(0,b.jsxs)(h.f,{...z,tabIndex:u?-1:0,role:"slider","aria-label":n,"aria-valuemax":a,"aria-valuemin":c,"aria-valuenow":e,"aria-valuetext":E,"aria-disabled":u,"aria-orientation":v,ref:y,__vars:{"--slider-thumb-offset":`${f}%`},...A("thumb",{focusable:!0,className:w,style:x}),mod:{dragging:i,disabled:u},onFocus:a=>{C(!0),"function"==typeof p&&p(a)},onBlur:a=>{C(!1),"function"==typeof q&&q(a)},onTouchStart:j,onMouseDown:j,onKeyDownCapture:k,onClick:a=>a.stopPropagation(),children:[t,(0,b.jsx)(c1.f,{mounted:null!=g&&!!D,transition:"fade",duration:0,...l,children:a=>(0,b.jsx)("div",{...A("label",{style:a}),children:g})})]})}function c3({value:a,min:b,max:c}){return Math.min(Math.max((a-b)/(c-b)*100,0),100)}function c4({marks:a,min:c,max:d,disabled:e,value:f,offset:g,inverted:i,startPointValue:j}){let{getStyles:k}=c_();if(!a)return null;let l=a.map((a,l)=>a.hidden?null:(0,b.jsxs)(h.f,{...k("markWrapper"),__vars:{"--mark-offset":`${c3({value:a.value,min:c,max:d})}%`},children:[(0,b.jsx)(h.f,{...k("mark"),mod:{filled:function({mark:a,offset:b,value:c,inverted:d=!1,startPointValue:e}){return"number"!=typeof e||d?d?"number"==typeof b&&a.value<=b||a.value>=c:"number"==typeof b?a.value>=b&&a.value<=c:a.value<=c:a.value>=e&&a.value<=c||a.value<=e&&a.value>=c}({mark:a,value:f,offset:g,inverted:i,startPointValue:j}),disabled:e}}),a.label&&(0,b.jsx)("div",{...k("markLabel"),children:a.label})]},l));return(0,b.jsx)("div",{children:l})}function c5({filled:a,children:c,offset:d,disabled:e,marksOffset:f,inverted:g,startPointValue:i,containerProps:j,...k}){let{getStyles:l}=c_();return(0,b.jsx)(h.f,{...l("trackContainer"),mod:{disabled:e},...j,children:(0,b.jsxs)(h.f,{...l("track"),mod:{inverted:g,disabled:e},children:[(0,b.jsx)(h.f,{mod:{inverted:g,disabled:e},__vars:{"--slider-bar-width":`calc(${a}% + 2 * var(--slider-size))`,"--slider-bar-offset":`calc(${d}% - var(--slider-size))`},...l("bar")}),c,(0,b.jsx)(c4,{...k,offset:f,disabled:e,inverted:g,startPointValue:i})]})})}function c6(a,b){return parseFloat(a.toFixed(b))}function c7(a,b){let c=[...b].sort((a,b)=>a.value-b.value).find(b=>b.value>a);return c?c.value:a}function c8(a,b){let c=[...b].sort((a,b)=>b.value-a.value).find(b=>b.value<a);return c?c.value:a}function c9(a){let b=[...a].sort((a,b)=>a.value-b.value);return b.length>0?b[0].value:0}function da(a){let b=[...a].sort((a,b)=>a.value-b.value);return b.length>0?b[b.length-1].value:100}c2.displayName="@mantine/core/SliderThumb",c4.displayName="@mantine/core/SliderMarks",c5.displayName="@mantine/core/SliderTrack";var db={root:"m_dd36362e",label:"m_c9357328",thumb:"m_c9a9a60a",trackContainer:"m_a8645c2",track:"m_c9ade57f",bar:"m_38aeed47",markWrapper:"m_b7b0423a",mark:"m_dd33bc19",markLabel:"m_68c77a5b"};let dc={radius:"xl",min:0,max:100,step:1,marks:[],label:a=>a,labelTransitionProps:{transition:"fade",duration:0},thumbLabel:"",showLabelOnHover:!0,scale:a=>a,size:"md"},dd=(0,i.f)((a,{size:b,color:c,thumbSize:d,radius:e})=>({root:{"--slider-size":(0,m.K)(b,"slider-size"),"--slider-color":c?(0,o.f)(c,a):void 0,"--slider-radius":void 0===e?void 0:(0,m.V)(e),"--slider-thumb-size":void 0!==d?(0,_.t)(d):"calc(var(--slider-size) * 2)"}})),de=(0,j.$)(a=>{let c=(0,p.f)("Slider",dc,a),{classNames:e,styles:f,value:h,onChange:i,onChangeEnd:j,size:k,min:l,max:m,domain:n,step:o,largeStep:r,precision:s,defaultValue:t,name:u,marks:v,label:w,labelTransitionProps:x,labelAlwaysOn:y,thumbLabel:z,thumbValueText:A,showLabelOnHover:C,thumbChildren:D,disabled:E,unstyled:F,scale:G,inverted:H,startPointValue:I,orientation:J,className:K,style:L,vars:M,hiddenInputProps:N,restrictToMarks:O,thumbProps:P,attributes:Q,ref:R,...S}=c,T=(0,q.f)({name:"Slider",props:c,classes:db,classNames:e,className:K,styles:f,style:L,attributes:Q,vars:M,varsResolver:dd,unstyled:F}),{dir:U}=(0,B.f)(),[V,W]=(0,d.useState)(!1),[X,Y]=(0,g.f)({value:"number"==typeof h?(0,ch.f)(h,l,m):h,defaultValue:"number"==typeof t?(0,ch.f)(t,l,m):t,finalValue:(0,ch.f)(0,l,m),onChange:i}),Z=(0,d.useRef)(X),$=(0,d.useRef)(j);(0,d.useEffect)(()=>{$.current=j},[j]);let _=(0,d.useRef)(null),aa=(0,d.useRef)(null),[ab,ac]=n||[l,m],ad=Math.max(l,ab),ae=Math.min(m,ac),af=c3({value:X,min:ab,max:ac}),ag=G(X),ah="function"==typeof w?w(ag):w,ai=r??10*o,aj=s??function(...a){return a.reduce((a,b)=>{if(!b||Number.isInteger(b))return a;let[c,d="0"]=b.toString().split("e");return Math.max(a,Math.min(100,(c.split(".")[1]?.length??0)-Number(d)))},0)}(o,r??0,ad,ae,ab,ac),ak="number"==typeof I&&!H,al=ak?c3({value:I,min:ab,max:ac}):0,am=ak?Math.min(af,al):0,an=ak?Math.abs(af-al):af,ao=(0,d.useCallback)(({x:a})=>{if(!E){let b=function({value:a,containerWidth:b,min:c,max:d,step:e,precision:f}){let g=(b?Math.min(Math.max(a,0),b)/b:a)*(d-c),h=Math.max((0!==g?Math.round(g/e)*e:0)+c,c);return void 0!==f?Number(h.toFixed(f)):h}({value:a,min:ab,max:ac,step:o,precision:aj}),c=(0,ch.f)(b,ad,ae);Y(O&&v?.length?cZ(c,v.map(a=>a.value)):c),Z.current=c}},[E,ad,ae,ab,ac,o,aj,Y,v,O]),{ref:ap,active:aq}=cj(({x:a,y:b})=>ao({x:"vertical"===J?1-b:a}),{onScrubEnd:(0,d.useCallback)(()=>{if(!E&&$.current){let a=O&&v?.length?cZ(Z.current,v.map(a=>a.value)):Z.current;$.current(a)}},[E,v,O])},U),ar=(0,d.useCallback)(a=>{!E&&$.current&&$.current(a)},[E]);return(0,b.jsx)(c$,{value:{getStyles:T},children:(0,b.jsxs)(c0,{...S,ref:(0,bU.L)(R,_),onKeyDownCapture:a=>{if(!E)switch(a.key){case"ArrowUp":{if(a.preventDefault(),aa.current?.focus(),O&&v){let a=c7(X,v);Y(a),ar(a);break}let b=c6(Math.min(Math.max(X+(a.shiftKey?ai:o),ad),ae),aj);Y(b),ar(b);break}case"ArrowRight":{if(a.preventDefault(),aa.current?.focus(),O&&v){let a="rtl"===U?c8(X,v):c7(X,v);Y(a),ar(a);break}let b=a.shiftKey?ai:o,c=c6(Math.min(Math.max("rtl"===U?X-b:X+b,ad),ae),aj);Y(c),ar(c);break}case"ArrowDown":{if(a.preventDefault(),aa.current?.focus(),O&&v){let a=c8(X,v);Y(a),ar(a);break}let b=c6(Math.min(Math.max(X-(a.shiftKey?ai:o),ad),ae),aj);Y(b),ar(b);break}case"ArrowLeft":{if(a.preventDefault(),aa.current?.focus(),O&&v){let a="rtl"===U?c7(X,v):c8(X,v);Y(a),ar(a);break}let b=a.shiftKey?ai:o,c=c6(Math.min(Math.max("rtl"===U?X+b:X-b,ad),ae),aj);Y(c),ar(c);break}case"PageUp":{if(a.preventDefault(),aa.current?.focus(),O&&v){let a=c7(X,v);Y(a),ar(a);break}let b=c6(Math.min(Math.max(X+ai,ad),ae),aj);Y(b),ar(b);break}case"PageDown":{if(a.preventDefault(),aa.current?.focus(),O&&v){let a=c8(X,v);Y(a),ar(a);break}let b=c6(Math.min(Math.max(X-ai,ad),ae),aj);Y(b),ar(b);break}case"Home":if(a.preventDefault(),aa.current?.focus(),O&&v){Y(c9(v)),ar(c9(v));break}Y(ad),ar(ad);break;case"End":if(a.preventDefault(),aa.current?.focus(),O&&v){Y(da(v)),ar(da(v));break}Y(ae),ar(ae)}},onMouseDownCapture:()=>_.current?.focus(),size:k,disabled:E,orientation:J,children:[(0,b.jsx)(c5,{inverted:H,offset:am,filled:an,marks:v,min:ab,max:ac,value:ag,startPointValue:ak?I:void 0,disabled:E,containerProps:{ref:ap,onMouseEnter:C?()=>W(!0):void 0,onMouseLeave:C?()=>W(!1):void 0},children:(0,b.jsx)(c2,{max:ac,min:ab,value:ag,position:af,dragging:aq,label:ah,ref:aa,labelTransitionProps:x,labelAlwaysOn:y,thumbLabel:z,thumbValueText:A,showLabelOnHover:C,isHovered:V,disabled:E,orientation:J,...P,children:D})}),(0,b.jsx)("input",{type:"hidden",name:u,value:ag,...N})]})})});de.classes=db,de.varsResolver=dd,de.displayName="@mantine/core/Slider";let df=[{value:0,label:"xs"},{value:25,label:"sm"},{value:50,label:"md"},{value:75,label:"lg"},{value:100,label:"xl"}];function dg(a,b){let c=a.reduce((a,b)=>(a[b.prop]=b.libraryValue,a),{});return Object.keys(b).reduce((a,d)=>(b[d]!==c[d]&&(a[d]=b[d]),a),{})}function dh({code:a,controls:b,state:c}){return"function"==typeof a?a(dg(b,c)):function(a,b){let c,d=[],e=(c=b.split("\n").find(a=>a.includes("{{props}}")))&&c.trim().startsWith("{{props}}"),f=b.replace("{{children}}",a.children||"");for(let[b,c]of Object.entries(a))"children"!==b&&("string"==typeof c?d.push(`${b}="${c}"`):"number"==typeof c?d.push(`${b}={${c}}`):"boolean"==typeof c&&(c?d.push(b):d.push(`${b}={false}`)));if(!e){let a=d.join(" ");return a.length>0?f.replace(/{{props}}/g,` ${a}`):f.replace(/{{props}}/g,"")}return f.replace(/^(\s*){{props}}(\s*)$/gm,(a,b,c)=>{let e=d.map((a,c)=>`${b}${a}${c!==d.length-1?"\n":""}`).join("");return`${e}${c}`}).trim().replace("\n\n","\n")}(dg(b,c),a)}let di={boolean:function({value:a,onChange:c,prop:d,...e}){return(0,b.jsx)(bR,{checked:a,onChange:a=>c(a.currentTarget.checked),label:bT(d),...e})},segmented:function({data:a,value:c,onChange:d,prop:e,transformLabel:f=!0,...g}){return(0,b.jsx)(a_.Wrapper,{labelElement:"div",label:bT(e),...g,children:(0,b.jsx)(b6,{data:f?b7(a):a,value:c,onChange:d,fullWidth:!0,transitionDuration:150})})},color:function({value:a,onChange:c,prop:e,...f}){let[g,h]=(0,d.useState)("#fff"),i=a=>{h(a),c(a)},j=Object.keys(b8.f.colors).filter(a=>"dark"!==a).map(d=>(0,b.jsx)(cc,{color:`var(--mantine-color-${d}-filled)`,component:"button",onClick:()=>c(d),radius:"sm",className:"m_5e1a038c","aria-label":d,children:a===d&&(0,b.jsx)(cd._,{className:"m_f9decbb8"})},d));return(0,b.jsx)(a_.Wrapper,{labelElement:"div",label:bT(e),...f,children:(0,b.jsxs)(ce.f,{gap:2,mt:2,wrap:"wrap",children:[j,(0,b.jsxs)(cf.f,{radius:"md",position:"bottom-end",shadow:"md",children:[(0,b.jsx)(cf.f.Target,{children:(0,b.jsx)(D.f,{className:"m_2f5f7bca","aria-label":"Pick color",children:(0,b.jsx)(cQ,{})})}),(0,b.jsxs)(cf.f.Dropdown,{p:8,children:[(0,b.jsx)(cP,{value:g,onChange:i,format:"rgba"}),(0,b.jsx)(a2,{value:g,onChange:a=>i(a.currentTarget.value),placeholder:"Enter color",radius:"md",size:"xs",mt:"xs"})]})]})]})})},string:function({value:a,onChange:c,prop:d,...e}){return(0,b.jsx)(a2,{value:a,onChange:a=>c(a.currentTarget.value),label:bT(d),placeholder:"Enter prop value",...e})},select:function({value:a,onChange:c,prop:d,data:e,...f}){return(0,b.jsx)(cY,{value:a,onChange:a=>c(a.currentTarget.value),label:bT(d),data:b7(e),...f})},size:function({value:a,onChange:c,prop:d,...e}){let f=df.find(b=>b.label===a).value;return(0,b.jsx)(a_.Wrapper,{labelElement:"div",label:bT(d),...e,children:(0,b.jsx)(de,{value:f,onChange:a=>c(df.find(b=>b.value===a).label),label:a=>df.find(b=>b.value===a).label,step:25,marks:df,styles:{markLabel:{display:"none"}},thumbLabel:"Size"})})},number:function({value:a,onChange:c,prop:d,step:e,min:f,max:g,...h}){return(0,b.jsx)(a_.Wrapper,{labelElement:"div",label:bT(d),...h,children:(0,b.jsx)(de,{value:a,onChange:c,step:e,min:f,max:g,thumbLabel:"Size"})})}};function dj({code:a,controls:c,children:e,centered:f,maxWidth:g,minHeight:h,withPadding:i,dimmed:j,striped:k,overflow:l}){let m=c.reduce((a,b)=>(a[b.prop]=b.initialValue,a),{}),[n,o]=(0,d.useState)(m),p=c.map(a=>{let c=di[a.type],{initialValue:d,libraryValue:e,...f}=a;return(0,b.jsx)(c,{value:n[a.prop],onChange:b=>{let c;return c=a.prop,o(a=>({...a,[c]:b}))},...f},a.prop)});return(0,b.jsxs)(bD,{children:[(0,b.jsx)(bG,{controls:p,centered:f,withPadding:i,maxWidth:g,minHeight:h,dimmed:j,striped:k,overflow:l,withGrid:!0,children:(0,d.cloneElement)(e,n)}),(0,b.jsx)(bC,{code:function({code:a,controls:b,state:c}){if("string"==typeof a||"function"==typeof a)return[{fileName:"Demo.tsx",language:"tsx",code:dh({code:a,controls:b,state:c})}];if(Array.isArray(a))return a.map(a=>({fileName:a.fileName||"Demo.tsx",language:a.language||"tsx",code:dh({code:a.code,controls:b,state:c})}));throw Error("Unexpected code format in configurator")}({code:a,controls:c,state:n})})]})}function dk(a){return a?`.${a} {
  outline: 2px solid #fe0d45;
  outline-offset: -2px; 
}
`:"/*\n * Hover over selectors to apply outline styles\n *\n */"}function dl({data:a,code:c,withPadding:e,maxWidth:f,centered:g,children:h,dimmed:i,striped:j}){let[k,l]=(0,d.useState)(null),m=Object.keys(a.selectors),n=m.map(c=>(0,b.jsxs)(D.f,{className:"m_22105db1",onMouseEnter:()=>l(c),onMouseLeave:()=>l(null),children:[(0,b.jsx)(W.f,{mb:2,children:c}),(0,b.jsx)(W.f,{fz:11,c:"dimmed",children:a.selectors[c]})]},c)),o=k?` classNames={{ ${k}: classes.${k} }}`:"";return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("style",{dangerouslySetInnerHTML:{__html:dk(k)}}),(0,b.jsxs)(bD,{children:[(0,b.jsx)(bG,{withPadding:e,maxWidth:f,centered:g,controls:n,dimmed:i,striped:j,title:"Component Styles API",description:"Hover over selectors to highlight corresponding elements",children:(0,d.cloneElement)(h,{classNames:m.reduce((a,b)=>(a[b]=b,a),{})})}),(0,b.jsx)(bC,{code:[{fileName:"Demo.module.css",language:"scss",code:dk(k)},{fileName:"Demo.tsx",language:"tsx",code:c.replace("{{props}}",o)}]})]})]})}function dm({data:a,demoProps:c}){switch(a.type){case"code":return(0,b.jsx)(bE,{...a,...c,children:(0,b.jsx)(a.component,{})});case"configurator":return(0,b.jsx)(dj,{...a,...c,children:(0,b.jsx)(a.component,{})});case"styles-api":return(0,b.jsx)(dl,{...a,...c,children:(0,b.jsx)(a.component,{})});default:return null}}var dn=a.i(1573),dp={root:"m_ddec01c0",icon:"m_dde7bd57",cite:"m_dde51a35"};let dq={iconSize:48},dr=(0,i.f)((a,{color:b,iconSize:c,radius:d,textWrap:e})=>{let f=(0,Q.f)({color:b||a.primaryColor,theme:a,colorScheme:"dark"}),g=(0,Q.f)({color:b||a.primaryColor,theme:a,colorScheme:"light"});return{root:{"--bq-bg-light":(0,dn.p)(g.value,.07),"--bq-bg-dark":(0,dn.p)(f.value,.06),"--bq-bd":(0,o.f)(b,a),"--bq-icon-size":(0,_.t)(c),"--bq-radius":(0,m.V)(d),"--bq-text-wrap":e}}}),ds=(0,j.$)(a=>{let c=(0,p.f)("Blockquote",dq,a),{classNames:d,className:e,style:f,styles:g,unstyled:i,vars:j,children:k,icon:l,iconSize:m,cite:n,textWrap:o,attributes:r,...s}=c,t=(0,q.f)({name:"Blockquote",classes:dp,props:c,className:e,style:f,classNames:d,styles:g,unstyled:i,attributes:r,vars:j,varsResolver:dr});return(0,b.jsxs)(h.f,{component:"blockquote",...t("root"),...s,children:[l&&(0,b.jsx)("span",{...t("icon"),children:l}),k,n&&(0,b.jsx)("cite",{...t("cite"),children:n})]})});ds.classes=dp,ds.varsResolver=dr,ds.displayName="@mantine/core/Blockquote";let dt=(0,J.f)("outline","info-circle","InfoCircle",[["path",{d:"M3 12a9 9 0 1 0 18 0a9 9 0 0 0 -18 0",key:"svg-0"}],["path",{d:"M12 9h.01",key:"svg-1"}],["path",{d:"M11 12h1v4h1",key:"svg-2"}]]);var du=a.i(25181);function dv({className:a,...c}){let d=(0,C.i)();return(0,b.jsx)(ds,{className:(0,av.f)(du.default.root,a),icon:(0,b.jsx)(dt,{className:du.default.icon}),radius:"md",__vars:{"--docs-bq-code-bg-light":(0,dn.p)(d.colors.blue[6],.2),"--docs-bq-code-bg-dark":(0,dn.p)(d.colors.blue[4],.2)},...c})}var dw=a.i(10674);function dx({id:a,children:c,order:d=2,...e}){return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("div",{id:a,"data-heading":c,"data-order":d,className:dw.default.titleOffset}),(0,b.jsx)(a3.f,{order:d,className:dw.default.title,...e,children:(0,b.jsx)("a",{className:(0,av.f)(dw.default.titleLink,"mantine-focus-auto"),href:`#${a}`,children:c})})]})}let dy=a=>c=>(0,b.jsx)(dx,{order:a,...c});function dz({children:a}){let c;return(0,b.jsx)(bu,{className:dw.default.code,code:a.props.children,language:(c=(a.props.className||"").match(/language-(?<lang>.*)/))&&c.groups&&c.groups.lang?c.groups.lang:"tsx"})}function dA(a){return(0,b.jsx)("p",{className:dw.default.paragraph,...a})}function dB(a){return(0,b.jsx)("ul",{className:dw.default.ul,...a})}function dC(a){return(0,b.jsx)("li",{className:dw.default.li,...a})}function dD({href:a,...c}){return(0,b.jsx)(at.f,{className:dw.default.link,href:a,...c})}function dE(a){return{img:bv.f,ul:dB,li:dC,p:dA,a:dD,code:bf,blockquote:dv,h1:dy(1),h2:dy(2),h3:dy(3),h4:dy(4),h5:dy(5),h6:dy(6),pre:dz,Demo:dm,...a}}function dF({components:a,data:c,componentPrefix:d}){let e=a.map(a=>(0,b.jsx)("div",{className:bb.default.group,children:(0,b.jsx)(bc,{component:a,componentPrefix:d,data:c[a]})},a));return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)("div",{className:bb.default.groupsHeader,children:[(0,b.jsx)(dx,{style:{marginTop:0},children:"Styles API"}),(0,b.jsxs)(dA,{style:{marginTop:0},children:[(0,b.jsx)(bf,{children:a[0]})," component supports"," ",(0,b.jsx)(dD,{href:"https://mantine.dev/styles/styles-api",target:"_blank",children:"Styles API"}),". With Styles API, you can customize styles of any inner element. Follow"," ",(0,b.jsx)(dD,{href:"https://mantine.dev/styles/styles-api",target:"_blank",children:"the documentation"})," ","to learn how to use CSS modules, CSS variables and inline styles to get full control over component styles."]})]}),e]})}let dG=(0,j.$)(a=>{let{w:c,h:d,miw:e,mih:f,...g}=(0,p.f)("Space",null,a);return(0,b.jsx)(h.f,{...g,w:c,miw:e??c,h:d,mih:f??d})});dG.displayName="@mantine/core/Space";var dH=a.i(56425);function dI(a,b=0){return 0===a.length?-1:a.reduce((a,c,d)=>Math.abs(a.position-b)<Math.abs(c.y-b)?a:{index:d,position:c.y},{index:0,position:a[0].y}).index}function dJ(a){return Number(a.tagName[1])}function dK(a){return a.textContent||""}var dL=a.i(67275);function dM({withTabs:a}){let c=(0,O.useRouter)(),e=function({selector:a="h1, h2, h3, h4, h5, h6",getDepth:b=dJ,getValue:c=dK,offset:e=0,scrollHost:f}={}){let[g,h]=(0,d.useState)(-1),[i,j]=(0,d.useState)(!1),[k,l]=(0,d.useState)([]),m=(0,d.useRef)([]),n=(0,d.useEffectEvent)(()=>{h(dI(m.current.map(a=>a.getNode().getBoundingClientRect()),e))}),o=()=>{let d=function(a,b,c,d){let e=[];for(let f=0;f<a.length;f+=1){let g=a[f];e.push({depth:b(g),value:c(g),id:g.id||(0,dH.f)(),getNode:()=>(function(a,b,c){if(a.isConnected)return a;let d=a.id?document.getElementById(a.id):null;return d||document.querySelectorAll(b)[c]||a})(g,d,f)})}return e}(Array.from(document.querySelectorAll(a)),b,c,a);m.current=d,j(!0),l(d),h(dI(d.map(a=>a.getNode().getBoundingClientRect()),e))};return(0,d.useEffect)(()=>{o();let a=f?"current"in f?f.current||window:f:window;return a.addEventListener("scroll",n),()=>a.removeEventListener("scroll",n)},[f,a,e]),{reinitialize:o,active:g,initialized:i,data:k}}({selector:"#mdx [data-heading]",getDepth:a=>Number(a.getAttribute("data-order")),getValue:a=>a.getAttribute("data-heading")||""}),f=e.data.filter(a=>a.depth>1);if(0===f.length)return null;let g=f.map((a,d)=>(0,b.jsx)(W.f,{component:"a",className:dL.default.link,mod:{active:e.active===d},href:`#${a.id}`,__vars:{"--toc-link-offset":`${a.depth-1}`},onClick:b=>{b.preventDefault(),c.replace(`${c.pathname}${window.location.search}#${a.id}`)},children:a.value},a.id));return(0,b.jsx)(h.f,{component:"nav",mod:{"with-tabs":a},className:dL.default.wrapper,children:(0,b.jsx)("div",{className:dL.default.inner,children:(0,b.jsxs)("div",{children:[(0,b.jsx)(W.f,{className:dL.default.title,children:"Table of contents"}),(0,b.jsxs)(am.f.Autosize,{mah:"calc(100vh - 172px)",type:"never",children:[(0,b.jsx)("div",{className:dL.default.items,children:g}),(0,b.jsx)(dG,{h:"xl"})]})]})})})}var dN=a.i(62248);let dO=["docs","props","styles-api","migrations"];function dP({children:a,docgen:e,componentsProps:f,componentsStyles:g,stylesApiData:h,componentPrefix:i,migrations:j}){let k=(0,O.useRouter)(),[l,m]=(0,d.useState)("docs"),n=Array.isArray(f),o=Array.isArray(g),p=!!j;return((0,d.useEffect)(()=>{let a=new URLSearchParams(window.location.search).get("t");m(a&&dO.includes(a)?a:"docs")},[]),n||o)?(0,b.jsxs)(I,{variant:"pills",value:l,classNames:{root:dN.default.root,list:dN.default.tabsList,tab:dN.default.tab},keepMounted:!1,radius:"md",onChange:a=>{k.replace("docs"===a?k.pathname:`${k.pathname}?t=${a}`),m(a)},children:[(0,b.jsx)("div",{className:dN.default.tabsWrapper,children:(0,b.jsx)(c.f,{size:"lg",children:(0,b.jsxs)(I.List,{children:[(0,b.jsx)(I.Tab,{value:"docs",children:(0,b.jsxs)("div",{className:dN.default.tabInner,children:[(0,b.jsx)(N,{size:20,stroke:1.5,className:dN.default.tabIcon}),"Documentation"]})}),n&&(0,b.jsx)(I.Tab,{value:"props",children:(0,b.jsxs)("div",{className:dN.default.tabInner,children:[(0,b.jsx)(M,{size:20,stroke:1.5,className:dN.default.tabIcon}),"Props"]})}),o&&(0,b.jsx)(I.Tab,{value:"styles-api",children:(0,b.jsxs)("div",{className:dN.default.tabInner,children:[(0,b.jsx)(K,{size:20,stroke:1.5,className:dN.default.tabIcon}),"Styles API"]})}),p&&(0,b.jsx)(I.Tab,{value:"migrations",children:(0,b.jsxs)("div",{className:dN.default.tabInner,children:[(0,b.jsx)(L,{size:20,stroke:1.5,className:dN.default.tabIcon}),"Upgrade guide"]})})]})})}),(0,b.jsxs)(c.f,{size:"lg",children:[(0,b.jsx)(I.Panel,{value:"docs",children:(0,b.jsxs)("div",{className:dN.default.tabContent,"data-main":!0,children:[(0,b.jsx)("div",{className:dN.default.main,id:"mdx",children:a}),(0,b.jsx)("div",{className:dN.default.tableOfContents,children:(0,b.jsx)(dM,{withTabs:!0})})]})}),(0,b.jsx)(I.Panel,{value:"props",children:(0,b.jsx)("div",{className:dN.default.tabContent,"data-secondary":!0,children:(0,b.jsx)(a7,{components:f,componentPrefix:i,data:e})})}),(0,b.jsx)(I.Panel,{value:"styles-api",children:(0,b.jsx)("div",{className:dN.default.tabContent,"data-secondary":!0,children:h&&(0,b.jsx)(dF,{data:h,components:g,componentPrefix:i})})}),p&&(0,b.jsx)(I.Panel,{value:"migrations",children:(0,b.jsxs)("div",{className:dN.default.tabContent,"data-main":!0,"data-migrations":!0,children:[(0,b.jsx)("div",{className:dN.default.main,id:"mdx",children:j}),(0,b.jsx)("div",{className:dN.default.tableOfContents,children:(0,b.jsx)(dM,{withTabs:!0})})]})})]})]}):null}var dQ=a.i(35629),dR=a.i(5378);function dS({size:a,style:c,...d}){return(0,b.jsxs)(h.f,{component:"svg",...d,preserveAspectRatio:"xMidYMid",viewBox:"0 0 256 256",xmlns:"http://www.w3.org/2000/svg",style:[{width:(0,_.t)(a),height:(0,_.t)(a)},c],children:[(0,b.jsx)("path",{d:"M0 256V0h256v256z",fill:"#C12127"}),(0,b.jsx)("path",{d:"M48 48h160v160h-32V80h-48v128H48z",fill:"#FFF"})]})}let dT=(0,J.f)("outline","edit","Edit",[["path",{d:"M7 7h-1a2 2 0 0 0 -2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2 -2v-1",key:"svg-0"}],["path",{d:"M20.385 6.585a2.1 2.1 0 0 0 -2.97 -2.97l-8.415 8.385v3h3l8.385 -8.415",key:"svg-1"}],["path",{d:"M16 5l3 3",key:"svg-2"}]]);var dU=a.i(72316);let dV=(0,J.f)("outline","license","License",[["path",{d:"M15 21h-9a3 3 0 0 1 -3 -3v-1h10v2a2 2 0 0 0 4 0v-14a2 2 0 1 1 2 2h-2m2 -4h-11a3 3 0 0 0 -3 3v11",key:"svg-0"}],["path",{d:"M9 7l4 0",key:"svg-1"}],["path",{d:"M9 11l4 0",key:"svg-2"}]]),dW=(0,J.f)("outline","package","Package",[["path",{d:"M12 3l8 4.5l0 9l-8 4.5l-8 -4.5l0 -9l8 -4.5",key:"svg-0"}],["path",{d:"M12 12l8 -4.5",key:"svg-1"}],["path",{d:"M12 12l0 9",key:"svg-2"}],["path",{d:"M12 12l-8 -4.5",key:"svg-3"}],["path",{d:"M16 5.25l-8 4.5",key:"svg-4"}]]),dX=(0,J.f)("outline","robot","Robot",[["path",{d:"M6 6a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v4a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2l0 -4",key:"svg-0"}],["path",{d:"M12 2v2",key:"svg-1"}],["path",{d:"M9 12v9",key:"svg-2"}],["path",{d:"M15 12v9",key:"svg-3"}],["path",{d:"M5 16l4 -2",key:"svg-4"}],["path",{d:"M15 14l4 2",key:"svg-5"}],["path",{d:"M9 18h6",key:"svg-6"}],["path",{d:"M10 8v.01",key:"svg-7"}],["path",{d:"M14 8v.01",key:"svg-8"}]]),dY=(0,J.f)("outline","user-code","UserCode",[["path",{d:"M8 7a4 4 0 1 0 8 0a4 4 0 0 0 -8 0",key:"svg-0"}],["path",{d:"M9.535 21h-2.535c-1.105 0 -2 -.895 -2 -2c0 -2.209 1.791 -4 4 -4h2.344",key:"svg-1"}],["path",{d:"M20 21l2 -2l-2 -2",key:"svg-2"}],["path",{d:"M17 17l-2 2l2 2",key:"svg-3"}]]),dZ=(0,J.f)("outline","versions","Versions",[["path",{d:"M10 7a2 2 0 0 1 2 -2h6a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-6a2 2 0 0 1 -2 -2l0 -10",key:"svg-0"}],["path",{d:"M7 7l0 10",key:"svg-1"}],["path",{d:"M4 8l0 8",key:"svg-2"}]]);var d$=a.i(58966),d_=a.i(86156);function d0({label:a,icon:c,children:d,link:e}){let f=e?.startsWith("#")??!1,g=e?(0,b.jsxs)("a",{href:e,target:f?void 0:"_blank",rel:f?void 0:"noreferrer",onClick:f?a=>{e&&(a.preventDefault(),document.querySelector(e)?.scrollIntoView({behavior:"smooth"}))}:void 0,className:d_.default.body,children:[(0,b.jsx)("div",{className:d_.default.icon,children:c}),(0,b.jsx)("div",{className:d_.default.content,children:d})]}):(0,b.jsxs)("div",{className:d_.default.body,children:[(0,b.jsx)("div",{className:d_.default.icon,children:c}),(0,b.jsx)("div",{className:d_.default.content,children:d})]});return(0,b.jsxs)("div",{className:d_.default.root,children:[(0,b.jsx)("div",{className:d_.default.label,children:a}),g]})}var d1=a.i(4469);function d2({data:a}){return(0,b.jsx)("header",{className:d1.default.root,children:(0,b.jsxs)(c.f,{size:"lg",children:[(0,b.jsx)(a3.f,{className:d1.default.title,children:a.packageName}),(0,b.jsx)(W.f,{className:d1.default.description,children:a.packageDescription}),(0,b.jsxs)("div",{className:d1.default.links,children:[(0,b.jsx)(d0,{label:"Version",icon:(0,b.jsx)(dZ,{size:18,stroke:1.5}),children:(0,b.jsxs)(dQ.f,{children:["v",d$.default.version]})}),(0,b.jsx)(d0,{label:"Changelog",icon:(0,b.jsx)(dR.f,{size:16}),link:`${a.repositoryUrl}/releases/tag/${d$.default.version}`,children:"View the Changelog"}),(0,b.jsx)(d0,{label:"Source",icon:(0,b.jsx)(dR.f,{size:16}),link:a.repositoryUrl,children:"View source code"}),(0,b.jsx)(d0,{label:"Package",icon:(0,b.jsx)(dS,{size:16}),link:`https://npmjs.com/package/${a.packageName}`,children:a.packageName}),(0,b.jsx)(d0,{label:"See More",icon:(0,b.jsx)(dW,{size:16}),link:"https://mantine-extensions.vercel.app/",children:"Mantine Extensions"}),(0,b.jsx)(d0,{label:"Docs",icon:(0,b.jsx)(dT,{size:18,stroke:1.5}),link:a.mdxFileUrl,children:"Edit this page"}),(0,b.jsx)(d0,{label:"AI agents",icon:(0,b.jsx)(dX,{size:18,stroke:1.5}),link:"llms.txt",children:"This page as Markdown"}),(0,b.jsxs)(d0,{label:"Built by",icon:(0,b.jsx)(dY,{size:18,stroke:1.5}),link:`https://github.com/${a.author.githubUsername}`,children:[a.author.name," ",(0,b.jsxs)(W.f,{span:!0,c:"dimmed",inherit:!0,children:["(@",a.author.githubUsername,")"]})]}),(0,b.jsx)(d0,{label:"License",icon:(0,b.jsx)(dV,{size:18,stroke:1.5}),link:a.licenseUrl,children:"MIT"}),(0,b.jsx)(d0,{label:"Support",icon:(0,b.jsx)(dU.f,{color:"red",size:18,stroke:1.5}),link:"#sponsors",children:"Become a sponsor"})]})]})})}a.i(87090);var d3=a.i(75842),d4=a.i(86233),d5=a.i(79826),d6=a.i(67324),d7=a.i(93299);function d8(a){try{return a&&JSON.parse(a)}catch{return a}}function d9(a){return{getItem:b=>{try{return window[a].getItem(b)}catch(a){return console.warn("use-local-storage: Failed to get value from storage, localStorage is blocked"),null}},setItem:(b,c)=>{try{window[a].setItem(b,c)}catch(a){console.warn("use-local-storage: Failed to set value to storage, localStorage is blocked")}},removeItem:b=>{try{window[a].removeItem(b)}catch(a){console.warn("use-local-storage: Failed to remove value from storage, localStorage is blocked")}}}}function ea({size:a,style:c,...d}){return(0,b.jsxs)(h.f,{component:"svg",xmlns:"http://www.w3.org/2000/svg",preserveAspectRatio:"xMidYMid",viewBox:"0 0 256 256",style:[{width:(0,_.t)(a),height:(0,_.t)(a)},c],...d,children:[(0,b.jsx)("path",{fill:"#368FB9",d:"M128 0C57.328 0 0 57.328 0 128s57.328 128 128 128 128-57.328 128-128S198.672 0 128 0"}),(0,b.jsx)("path",{fill:"#FFF",d:"M203.317 174.06c-7.907 1.878-11.91 3.608-21.695 9.983-15.271 9.884-31.976 14.48-31.976 14.48s-1.383 2.076-5.387 3.015c-6.918 1.68-32.963 3.114-35.335 3.163-6.376.05-10.28-1.63-11.367-4.25-3.311-7.907 4.744-11.367 4.744-11.367s-1.779-1.087-2.817-2.076c-.939-.939-1.927-2.816-2.224-2.125-1.235 3.015-1.878 10.379-5.189 13.69-4.547 4.596-13.146 3.064-18.236.395-5.585-2.965.395-9.933.395-9.933s-3.015 1.779-5.436-1.878c-2.175-3.36-4.2-9.094-3.657-16.16.593-8.056 9.587-15.865 9.587-15.865s-1.581-11.91 3.608-24.117c4.695-11.12 17.347-20.065 17.347-20.065s-10.626-11.762-6.672-22.338c2.57-6.92 3.608-6.87 4.448-7.166 2.965-1.137 5.831-2.373 7.957-4.695 10.625-11.466 24.166-9.292 24.166-9.292s6.425-19.52 12.356-15.715c1.828 1.186 8.401 15.814 8.401 15.814s7.018-4.102 7.809-2.57c4.25 8.254 4.744 24.019 2.866 33.607-3.163 15.814-11.07 24.315-14.233 29.652-.741 1.236 8.5 5.14 14.332 21.3 5.387 14.777.593 27.182 1.433 28.566.148.247.198.346.198.346s6.177.494 18.582-7.166c6.622-4.102 14.48-8.698 23.425-8.797 8.65-.149 9.094 9.983 2.57 11.564zm11.763-7.265c-.89-7.017-6.82-11.86-14.431-11.762-11.367.148-20.905 6.03-27.231 9.934-2.471 1.532-4.596 2.669-6.425 3.509.395-5.733.05-13.245-2.916-21.498-3.608-9.885-8.45-15.963-11.91-19.472 4.003-5.832 9.489-14.332 12.058-27.478 2.224-11.219 1.533-28.664-3.558-38.45-1.038-1.976-2.767-3.41-4.942-4.003-.89-.247-2.57-.741-5.881.198-4.991-10.329-6.721-11.416-8.056-12.306-2.767-1.779-6.029-2.174-9.093-1.038-4.102 1.483-7.61 5.437-10.922 12.454a51.47 51.47 0 00-1.334 3.015c-6.277.445-16.161 2.718-24.513 11.762-1.038 1.137-3.064 1.977-5.19 2.768h.05c-4.349 1.532-6.326 5.09-8.747 11.515-3.361 8.994.098 17.84 3.508 23.574-4.645 4.151-10.823 10.773-14.084 18.532-4.053 9.588-4.498 18.978-4.35 24.068-3.459 3.658-8.796 10.527-9.39 18.237-.79 10.773 3.114 18.088 4.844 20.756.494.791 1.038 1.434 1.63 2.076-.197 1.334-.246 2.768.05 4.25.643 3.46 2.817 6.277 6.128 8.056 6.524 3.46 15.617 4.942 22.635 1.433 2.52 2.669 7.117 5.239 15.469 5.239h.494c2.125 0 29.109-1.433 36.967-3.36 3.509-.841 5.93-2.324 7.512-3.658 5.04-1.582 18.977-6.326 32.123-14.826 9.291-6.03 12.504-7.315 19.423-8.995 6.72-1.63 10.922-7.759 10.082-14.53z"})]})}!function(a){let{getItem:b}=d9(a)}("localStorage");var eb=a.i(29801);function ec({yarnScript:a,npmScript:c}){var e;let[f,g]=(e={key:"script-tab-value",defaultValue:"yarn"},(function(a,b){let c="localStorage"===a?"mantine-local-storage":"mantine-session-storage",{getItem:e,setItem:f,removeItem:g}=d9(a);return function({key:h,defaultValue:i,getInitialValueInEffect:j=!0,sync:k=!0,deserialize:l=d8,serialize:m=a=>(function(a,b="use-local-storage"){try{return JSON.stringify(a)}catch(a){throw Error(`@mantine/hooks ${b}: Failed to serialize the value`)}})(a,b)}){let n=(0,d.useMemo)(()=>({current:m}),[h]);(0,d.useInsertionEffect)(()=>{n.current=m},[m,n]);let o=(0,d.useCallback)(b=>{let c;try{c="u"<typeof window||!(a in window)||null===window[a]||!!b}catch(a){c=!0}if(c)return i;let d=e(h);return null!==d?l(d):i},[h,i,l]),[p,q]=(0,d.useState)(()=>o(j)),r=(0,d.useCallback)(a=>{a instanceof Function?q(b=>{let d=a(b);return f(h,n.current(d)),queueMicrotask(()=>{window.dispatchEvent(new CustomEvent(c,{detail:{key:h,value:d}}))}),d}):(f(h,n.current(a)),window.dispatchEvent(new CustomEvent(c,{detail:{key:h,value:a}})),q(a))},[h]),s=(0,d.useCallback)(()=>{g(h),q(i),window.dispatchEvent(new CustomEvent(c,{detail:{key:h,value:i}}))},[h,i]);return(0,d7.f)("storage",b=>{k&&b.storageArea===window[a]&&(null===b.key?q(i):b.key===h&&q(null===b.newValue?i:l(b.newValue)))}),(0,d7.f)(c,a=>{k&&a.detail.key===h&&q(a.detail.value)}),(0,d.useEffect)(()=>{void 0!==i&&void 0===p&&r(i)},[i,p,r]),(0,d.useEffect)(()=>{let a=o();void 0!==a?r(a):q(a)},[h]),[void 0===p?i:p,r,s]}})("localStorage","use-local-storage")(e));return(0,b.jsxs)(I,{value:f,onChange:a=>g(a),variant:"pills",classNames:eb.default,children:[(0,b.jsxs)(I.List,{children:[(0,b.jsx)(I.Tab,{value:"yarn",children:(0,b.jsxs)(ce.f,{gap:5,children:[(0,b.jsx)(ea,{className:eb.default.icon,size:16}),(0,b.jsx)("span",{children:"yarn"})]})}),(0,b.jsx)(I.Tab,{value:"npm",children:(0,b.jsxs)(ce.f,{gap:5,children:[(0,b.jsx)(dS,{className:eb.default.icon,size:16}),(0,b.jsx)("span",{children:"npm"})]})})]}),(0,b.jsx)(I.Panel,{value:"yarn",children:(0,b.jsx)(bu,{className:eb.default.code,code:a,language:"bash","data-without-radius":!0})}),(0,b.jsx)(I.Panel,{value:"npm",children:(0,b.jsx)(bu,{className:eb.default.code,code:c,language:"bash"})})]})}function ed({packages:a,dev:c}){return(0,b.jsx)(ec,{yarnScript:`yarn add ${c?"--dev ":""}${a}`,npmScript:`npm install ${c?"--save-dev ":""}${a}`})}let ee=a=>{let b=Math.ceil(a);return`${Math.floor(b/60)}:${String(b%60).padStart(2,"0")}`},ef=a=>`https://www.youtube.com/watch?v=${a}`,eg=a=>`https://www.youtube-nocookie.com/embed/${a}`;var eh=a.i(90111);function ei({id:a,poster:c,name:e,captionsBurnedIn:f}){let[g,h]=(0,d.useState)(!1),i=(0,d.useRef)(null);return(0,d.useEffect)(()=>{let a,b=i.current;if(!g||!b||(b.focus(),!f))return;let c=a=>b.contentWindow?.postMessage(JSON.stringify({...a,id:1,channel:"widget"}),"*"),d=!1,e=0,h=window.setInterval(()=>{++e>40?window.clearInterval(h):c({event:"listening"})},250),j=e=>{let f;if(e.source===b.contentWindow&&"string"==typeof e.data){try{f=JSON.parse(e.data)}catch{return}window.clearInterval(h),"infoDelivery"===f.event&&f.info?.playerState===1&&void 0===a&&(a=performance.now()),"apiInfoDelivery"===f.event&&f.info?.namespaces?.includes("captions")&&(d=void 0===a||performance.now()-a<3e3),d&&void 0!==a&&(c({event:"command",func:"unloadModule",args:["captions"]}),window.removeEventListener("message",j))}};return window.addEventListener("message",j),()=>{window.clearInterval(h),window.removeEventListener("message",j)}},[g,f]),(0,b.jsx)("div",{className:eh.default.frame,children:g?(0,b.jsx)("iframe",{ref:i,src:`${eg(a)}?autoplay=1&rel=0&enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}`,title:e,allow:"autoplay; encrypted-media; picture-in-picture; fullscreen",allowFullScreen:!0,referrerPolicy:"strict-origin-when-cross-origin"}):(0,b.jsxs)("a",{className:eh.default.poster,href:ef(a),onClick:a=>{0!==a.button||a.metaKey||a.ctrlKey||a.shiftKey||a.altKey||(a.preventDefault(),h(!0))},children:[(0,b.jsx)("img",{src:c,alt:`Play ${e}`,width:1280,height:720,loading:"lazy"}),(0,b.jsxs)("span",{className:eh.default.play,"aria-hidden":"true",children:[(0,b.jsx)("svg",{viewBox:"0 0 24 24",width:"18",height:"18",focusable:"false",children:(0,b.jsx)("path",{d:"M8 5.5v13l11-6.5z",fill:"currentColor"})}),"Play"]})]})})}function ej({n:a,id:c,title:d,summary:e,version:f,seconds:g,published:h,captionsBurnedIn:i}){let j,k=String(a).padStart(2,"0"),l=`Mantine Extensions Tutorial ${k}`,m={"@context":"https://schema.org","@type":"VideoObject",name:`${d} | ${l}`,description:e,thumbnailUrl:`https://i.ytimg.com/vi/${c}/maxresdefault.jpg`,uploadDate:h,duration:(j=Math.floor(g),`PT${Math.floor(j/60)}M${j%60}S`),embedUrl:eg(c),url:ef(c),inLanguage:"en"};return(0,b.jsxs)("section",{className:eh.default.tutorial,"aria-labelledby":`tutorial-${k}`,children:[(0,b.jsx)("h3",{id:`tutorial-${k}`,className:eh.default.title,children:`${k} \xb7 ${d}`}),(0,b.jsx)("p",{className:eh.default.summary,children:e}),(0,b.jsxs)("figure",{className:eh.default.figure,children:[(0,b.jsx)(ei,{id:c,poster:`https://i.ytimg.com/vi_webp/${c}/maxresdefault.webp`,name:`${l}: ${d} (${ee(g)})`,captionsBurnedIn:i}),(0,b.jsxs)("figcaption",{className:eh.default.caption,children:[`${l} \xb7 ${ee(g)} \xb7 v${f} \xb7 `,(0,b.jsx)("a",{href:"https://mantine-extensions.vercel.app/docs/tutorials",children:"All the tutorials"})]})]}),(0,b.jsx)("script",{type:"application/ld+json",dangerouslySetInnerHTML:{__html:JSON.stringify(m).replace(/</g,"\\u003c")}})]})}let ek=(0,J.f)("outline","check","Check",[["path",{d:"M5 12l5 5l10 -10",key:"svg-0"}]]),el=(0,J.f)("outline","external-link","ExternalLink",[["path",{d:"M12 6h-6a2 2 0 0 0 -2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-6",key:"svg-0"}],["path",{d:"M11 13l9 -9",key:"svg-1"}],["path",{d:"M15 4h5v5",key:"svg-2"}]]),em=(0,J.f)("outline","x","X",[["path",{d:"M18 6l-12 12",key:"svg-0"}],["path",{d:"M6 6l12 12",key:"svg-1"}]]);a.i(22661);var en=a.i(25085),eo=a.i(5369),ep=a.i(18512),eq=a.i(62232),er=a.i(55332),es=a.i(11383);let et={type:"configurator",component:function(a){let[c,{close:d,open:e}]=(0,er.f)(!1);return(0,b.jsxs)(eq.f,{justify:"center",align:"center",children:[(0,b.jsx)(a3.f,{order:4,children:"A simple example of the Focus Reveal component"}),(0,b.jsx)(W.f,{children:"👉 Scroll up the page to remove the focus"}),(0,b.jsx)(eo.f,{children:(0,b.jsx)(d6.f,{onClick:e,children:"Set the Focus to the below component"})}),(0,b.jsx)(ep.f,{my:256}),(0,b.jsxs)(ce.f,{justify:"center",children:[(0,b.jsx)(es.g,{testimonial:0}),(0,b.jsx)(en.f.FocusReveal,{focused:c,...a,onBlur:d,children:(0,b.jsx)(es.g,{testimonial:1})})]})]})},code:[{fileName:"Demo.tsx",code:`
import { OnboardingTour, type OnboardingTourFocusRevealProps} from '@gfazioli/mantine-onboarding-tour';
import { Button, Center, Divider, Group, Stack, Text, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { Testimonials } from './Testimonials';

function Demo() {
  const [focused, { close, open }] = useDisclosure(false);

  return (
    <Stack justify="center" align="center">
      <Title order={4}>A simple example of the Focus Reveal component</Title>
      <Text>👉 Scroll up the page to remove the focus</Text>

      <Center>
        <Button onClick={open}>Set the Focus to the below component</Button>
      </Center>

      <Divider my={256} />

      <Group justify="center">
        <Testimonials testimonial={0} />
        <OnboardingTour.FocusReveal focused={focused} {{props}} onBlur={close}>
          <Testimonials testimonial={1} />
        </OnboardingTour.FocusReveal>
      </Group>
    </Stack>
  );
}
`,language:"tsx"}],controls:[{prop:"withReveal",type:"boolean",initialValue:!0,libraryValue:!0},{prop:"withOverlay",type:"boolean",initialValue:!0,libraryValue:!0},{prop:"focusedMode",type:"select",initialValue:"none",libraryValue:"none",data:[{label:"None",value:"none"},{label:"Pulse",value:"pulse"},{label:"Glow",value:"glow"},{label:"Border",value:"border"},{label:"Elastic",value:"elastic"},{label:"Glow Blue",value:"glow-blue"},{label:"Glow Green",value:"glow-green"},{label:"Glow Red",value:"glow-red"},{label:"Rotate",value:"rotate"},{label:"Scale",value:"scale"},{label:"Shake",value:"shake"},{label:"Zoom",value:"zoom"}]}]};var eu=a.i(66911);let ev={type:"code",component:function(){let[a,c]=(0,d.useState)(-1);return(0,eu.f)(a>=0?[["ArrowRight",()=>c(a+1<3?a+1:0)],["ArrowLeft",()=>c(a-1>=0?a-1:2)]]:[]),(0,b.jsxs)(eq.f,{justify:"center",align:"center",children:[(0,b.jsx)(a3.f,{order:1,children:"Cycle Example"}),(0,b.jsx)(W.f,{fs:"italic",children:"Use the arrow keys to cycle through the testimonials"}),(0,b.jsx)(d6.f,{onClick:()=>c(0),children:"Start"}),(0,b.jsx)(ce.f,{justify:"center",children:es.o.map((d,e)=>e<3&&(0,b.jsx)(en.f.FocusReveal,{focused:a===e,transitionProps:{duration:0,exitDuration:0},onBlur:()=>c(-1),focusedMode:"zoom",children:(0,b.jsx)(es.g,{testimonial:0,children:(0,b.jsx)(ce.f,{justify:"center",children:(0,b.jsx)(d6.f,{size:"xs",variant:"gradient",onClick:()=>c(e+1<3?e+1:0),children:"Next"})})},`box-${e}`)},`focus-reveal-${e}`))})]})},code:`
import { useState } from 'react';
import { OnboardingTour } from '@gfazioli/mantine-onboarding-tour';
import { Button, Group, Stack, Text, Title } from '@mantine/core';
import { useHotkeys } from '@mantine/hooks';
import { Testimonials, testimonials } from './Testimonials';

function Demo() {
  const [focusIndex, setFocusIndex] = useState(-1);
  const MAX_TESTIMONIALS = 3;

  // Listen to the arrows only while cycling: a registered hotkey calls preventDefault on every
  // press, and would take the arrows from the rest of the page even when it has nothing to do
  useHotkeys(
    focusIndex >= 0
      ? [
          ['ArrowRight', () => setFocusIndex(focusIndex + 1 < MAX_TESTIMONIALS ? focusIndex + 1 : 0)],
          [
            'ArrowLeft',
            () => setFocusIndex(focusIndex - 1 >= 0 ? focusIndex - 1 : MAX_TESTIMONIALS - 1),
          ],
        ]
      : []
  );

  return (
    <Stack justify="center" align="center">
      <Title order={1}>Cycle Example</Title>
      <Text fs="italic">Use the arrow keys to cycle through the testimonials</Text>
      <Button onClick={() => setFocusIndex(0)}>Start</Button>

      <Group justify="center">
        {testimonials.map(
          (_, index) =>
            index < MAX_TESTIMONIALS && (
              <OnboardingTour.FocusReveal
                key={\`focus-reveal-$\{index}\`}
                focused={focusIndex === index}
                transitionProps={{ duration: 0, exitDuration: 0 }}
                onBlur={() => setFocusIndex(-1)}
                focusedMode="zoom"
              >
                <Testimonials key={\`box-$\{index}\`} testimonial={0}>
                  <Group justify="center">
                    <Button
                      size="xs"
                      variant="gradient"
                      onClick={() => setFocusIndex(index + 1 < MAX_TESTIMONIALS ? index + 1 : 0)}
                    >
                      Next
                    </Button>
                  </Group>
                </Testimonials>
              </OnboardingTour.FocusReveal>
            )
        )}
      </Group>
    </Stack>
  );
}
`,defaultExpanded:!1};var ew=a.i(1281);let ex={type:"code",component:function(){let[a,c]=(0,d.useState)(-1);return(0,eu.f)(a>=0?[["ArrowRight",()=>c(a+1<3?a+1:0)],["ArrowLeft",()=>c(a-1>=0?a-1:2)]]:[]),(0,b.jsxs)(eq.f,{justify:"center",align:"center",children:[(0,b.jsx)(a3.f,{order:1,children:"Multiple components Example"}),(0,b.jsx)(W.f,{fs:"italic",children:"Use the arrow keys to cycle through the testimonials"}),(0,b.jsx)(d6.f,{onClick:()=>c(0),children:"Start"}),(0,b.jsx)(ce.f,{justify:"center",children:es.o.map((d,e)=>e<3&&(0,b.jsx)(en.f.FocusReveal,{focused:a===e,transitionProps:{duration:0,exitDuration:0},onBlur:()=>c(-1),focusedMode:"zoom",children:(0,b.jsx)(es.g,{testimonial:0,children:(0,b.jsx)(ce.f,{justify:"center",children:(0,b.jsx)(d6.f,{size:"xs",variant:"gradient",onClick:()=>c(e+1<3?e+1:0),children:"Next"})})},`box-${e}`)},`focus-reveal-${e}`))}),a>=0&&(0,b.jsx)(en.f.FocusReveal,{defaultFocused:!0,withReveal:!1,children:(0,b.jsx)(ew.f,{withBorder:!0,shadow:"sm",p:16,mt:32,children:(0,b.jsxs)(ce.f,{children:[(0,b.jsx)(W.f,{children:["This is the first description.","This is the second description.","This is the third description.","This is the fourth description."][a]}),(0,b.jsx)(d6.f,{size:"xs",onClick:()=>c(-1),children:"Stop"})]})})})]})},code:`
import { useState } from 'react';
import { OnboardingTour } from '@gfazioli/mantine-onboarding-tour';
import { Button, Group, Paper, Stack, Text, Title } from '@mantine/core';
import { useHotkeys } from '@mantine/hooks';
import { Testimonials, testimonials } from './Testimonials';

function Demo() {
  const [focusIndex, setFocusIndex] = useState(-1);
  const MAX_TESTIMONIALS = 3;

  // Listen to the arrows only while cycling: a registered hotkey calls preventDefault on every
  // press, and would take the arrows from the rest of the page even when it has nothing to do
  useHotkeys(
    focusIndex >= 0
      ? [
          ['ArrowRight', () => setFocusIndex(focusIndex + 1 < MAX_TESTIMONIALS ? focusIndex + 1 : 0)],
          [
            'ArrowLeft',
            () => setFocusIndex(focusIndex - 1 >= 0 ? focusIndex - 1 : MAX_TESTIMONIALS - 1),
          ],
        ]
      : []
  );

  const descriptions = [
    'This is the first description.',
    'This is the second description.',
    'This is the third description.',
    'This is the fourth description.',
  ];

  return (
    <Stack justify="center" align="center">
      <Title order={1}>Multiple components Example</Title>
      <Text fs="italic">Use the arrow keys to cycle through the testimonials</Text>
      <Button onClick={() => setFocusIndex(0)}>Start</Button>

      <Group justify="center">
        {testimonials.map(
          (_, index) =>
            index < MAX_TESTIMONIALS && (
              <OnboardingTour.FocusReveal
                key={\`focus-reveal-$\{index}\`}
                focused={focusIndex === index}
                transitionProps={{ duration: 0, exitDuration: 0 }}
                onBlur={() => setFocusIndex(-1)}
                focusedMode="zoom"
              >
                <Testimonials key={\`box-$\{index}\`} testimonial={0}>
                  <Group justify="center">
                    <Button
                      size="xs"
                      variant="gradient"
                      onClick={() => setFocusIndex(index + 1 < MAX_TESTIMONIALS ? index + 1 : 0)}
                    >
                      Next
                    </Button>
                  </Group>
                </Testimonials>
              </OnboardingTour.FocusReveal>
            )
        )}
      </Group>
      {focusIndex >= 0 && (
        <OnboardingTour.FocusReveal defaultFocused={true} withReveal={false}>
          <Paper withBorder shadow="sm" p={16} mt={32}>
            <Group>
              <Text>{descriptions[focusIndex]}</Text>
              <Button size="xs" onClick={() => setFocusIndex(-1)}>
                Stop
              </Button>
            </Group>
          </Paper>
        </OnboardingTour.FocusReveal>
      )}
    </Stack>
  );
}
`,defaultExpanded:!1},ey={type:"code",component:function(){let[a,{open:c,close:d}]=(0,er.f)(!1),[e,f]=(0,er.f)(!1);return(0,b.jsxs)(eq.f,{justify:"center",align:"center",children:[(0,b.jsx)(a3.f,{order:4,children:"Disable target interactions"}),(0,b.jsx)(eo.f,{children:(0,b.jsxs)(ce.f,{children:[(0,b.jsx)(d6.f,{onClick:c,children:"Focus the component"}),(0,b.jsx)(bR,{label:"Disable target interactions",checked:e,onChange:()=>f.toggle()})]})}),(0,b.jsx)(ep.f,{my:100}),(0,b.jsx)(ce.f,{justify:"center",children:(0,b.jsx)(en.f.FocusReveal,{focused:a,onBlur:d,disableTargetInteraction:e,withOverlay:!0,children:(0,b.jsxs)(eq.f,{align:"center",children:[(0,b.jsx)(es.g,{testimonial:1,withButton:!0}),(0,b.jsx)(d6.f,{children:"Click inside (will not fire when focused)"}),(0,b.jsx)(W.f,{size:"sm",c:"dimmed",children:"Interaction disabled while focused: pointer events are blocked."})]})})}),(0,b.jsx)(ep.f,{my:100})]})},code:`
import { OnboardingTour } from '@gfazioli/mantine-onboarding-tour';
import { Button, Center, Divider, Group, Stack, Switch, Text, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { Testimonials } from './Testimonials';

function Demo() {
  const [focused, { open, close }] = useDisclosure(false);
  const [disableTargetInteraction, setDisableTargetInteraction] = useDisclosure(false);

  return (
    <Stack justify="center" align="center">
      <Title order={4}>Disable target interactions</Title>

      <Center>
        <Group>
          <Button onClick={open}>Focus the component</Button>
          <Switch
            label="Disable target interactions"
            checked={disableTargetInteraction}
            onChange={() => setDisableTargetInteraction.toggle()}
          />
        </Group>
      </Center>

      <Divider my={100} />

      <Group justify="center">
        <OnboardingTour.FocusReveal
          focused={focused}
          onBlur={close}
          disableTargetInteraction={disableTargetInteraction}
          withOverlay
        >
          <Stack align="center">
            <Testimonials testimonial={1} withButton />
            <Button>Click inside (will not fire when focused)</Button>
            <Text size="sm" c="dimmed">
              Interaction disabled while focused: pointer events are blocked.
            </Text>
          </Stack>
        </OnboardingTour.FocusReveal>
      </Group>

      <Divider my={100} />
    </Stack>
  );
}
`,defaultExpanded:!1};var ez=a.i(92106);let eA={type:"code",component:function(){let[a,{close:c,open:d}]=(0,er.f)(!1);return(0,b.jsxs)(eq.f,{justify:"center",align:"center",children:[(0,b.jsx)(a3.f,{order:4,children:"Custom Focused Mode Example"}),(0,b.jsx)(eo.f,{children:(0,b.jsx)(d6.f,{onClick:d,children:"Set the Focus to the below component"})}),(0,b.jsx)(ep.f,{my:100,label:"Divider"}),(0,b.jsx)(ce.f,{justify:"center",children:(0,b.jsx)(en.f.FocusReveal,{focused:a,onBlur:c,className:ez.default.custom,children:(0,b.jsx)(es.g,{testimonial:1})})})]})},code:[{fileName:"Demo.tsx",code:`
import { OnboardingTour } from '@gfazioli/mantine-onboarding-tour';
import { Button, Center, Divider, Group, Stack, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import classes from './CustomMode.module.css';
import { Testimonials } from './Testimonials';

function Demo() {
  const [focused, { close, open }] = useDisclosure(false);

  return (
    <Stack justify="center" align="center">
      <Title order={4}>Custom Focused Mode Example</Title>

      <Center>
        <Button onClick={open}>Set the Focus to the below component</Button>
      </Center>

      <Divider my={100} label="Divider" />

      <Group justify="center">
        <OnboardingTour.FocusReveal focused={focused} onBlur={close} className={classes.custom}>
          <Testimonials testimonial={1} />
        </OnboardingTour.FocusReveal>
      </Group>
    </Stack>
  );
}
`,language:"tsx"},{fileName:"CustomMode.module.css",code:`
.custom {
  &[data-onboarding-tour-focus-reveal-focused='true'] {
    border: 4px solid red;
    transform: rotateZ(2deg);
  }
}
`,language:"scss"}],defaultExpanded:!1},eB={type:"code",component:function(){return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)(eq.f,{justify:"center",align:"center",children:[(0,b.jsx)(a3.f,{order:4,children:"Group Example"}),(0,b.jsx)(eo.f,{children:(0,b.jsxs)(W.f,{children:["The ",(0,b.jsx)(bf,{children:"defaultFocused"})," props is set to ",(0,b.jsx)(bf,{children:"true"}),", card below is focused by default"]})}),(0,b.jsx)(ep.f,{mb:600,label:(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(W.f,{fz:48,children:"👇"}),(0,b.jsx)(W.f,{children:"Scroll down"})]})})]}),(0,b.jsx)(en.f.FocusReveal.Group,{focusedMode:"scale",children:(0,b.jsxs)(eq.f,{children:[(0,b.jsx)(eo.f,{children:(0,b.jsx)(en.f.FocusReveal,{children:(0,b.jsx)(es.g,{testimonial:0})})}),(0,b.jsx)(ep.f,{my:200}),(0,b.jsx)(eo.f,{children:(0,b.jsx)(en.f.FocusReveal,{children:(0,b.jsx)(es.g,{testimonial:1})})}),(0,b.jsx)(ep.f,{my:200}),(0,b.jsx)(eo.f,{children:(0,b.jsx)(en.f.FocusReveal,{children:(0,b.jsx)(es.g,{testimonial:2})})}),(0,b.jsx)(ep.f,{my:200})]})})]})},code:`
import { OnboardingTour } from '@gfazioli/mantine-onboarding-tour';
import { Center, Code, Divider, Stack, Text, Title } from '@mantine/core';
import { Testimonials } from './Testimonials';

function Demo() {
  return (
    <>
      <Stack justify="center" align="center">
        <Title order={4}>Group Example</Title>

        <Center>
          <Text>
            The <Code>defaultFocused</Code> props is set to <Code>true</Code>, card below is focused
            by default
          </Text>
        </Center>

        <Divider mb={600}
          label={
            <>
              <Text fz={48}>👇</Text>
              <Text>Scroll down</Text>
            </>
          }
        />
      </Stack>

      <OnboardingTour.FocusReveal.Group focusedMode="scale">
        <Stack>
          <Center>
            <OnboardingTour.FocusReveal>
              <Testimonials testimonial={0} />
            </OnboardingTour.FocusReveal>
          </Center>

          <Divider my={200} />

          <Center>
            <OnboardingTour.FocusReveal>
              <Testimonials testimonial={1} />
            </OnboardingTour.FocusReveal>
          </Center>

          <Divider my={200} />

          <Center>
            <OnboardingTour.FocusReveal>
              <Testimonials testimonial={2} />
            </OnboardingTour.FocusReveal>
          </Center>

          <Divider my={200} />
        </Stack>
      </OnboardingTour.FocusReveal.Group>
    </>
  );
}
`,defaultExpanded:!1},eC=["border","elastic","glow","glow-blue","glow-green","glow-red","none","pulse","rotate","scale","shake","zoom"],[eD,eE]=(0,r.f)("Combobox component was not found in tree");function eF({onMouseDown:a,onClick:c,onClear:d,...e}){return(0,b.jsx)(a_.ClearButton,{tabIndex:-1,"aria-hidden":!0,...e,onMouseDown:b=>{b.preventDefault(),a?.(b)},onClick:a=>{d(),c?.(a)}})}eF.displayName="@mantine/core/ComboboxClearButton";let eG=(0,j.$)(a=>{let{classNames:c,styles:d,className:e,style:f,hidden:g,...h}=(0,p.f)("ComboboxDropdown",null,a),i=eE();return(0,b.jsx)(cf.f.Dropdown,{...h,role:"presentation","data-hidden":g||void 0,"data-floating-height":i.floatingHeight||void 0,...i.getStyles("dropdown",{className:e,style:f,classNames:c,styles:d})})});eG.classes=cR,eG.displayName="@mantine/core/ComboboxDropdown";var eH=a.i(84126);let eI={refProp:"ref"},eJ=(0,j.$)(a=>{let{children:c,refProp:d,ref:e}=(0,p.f)("ComboboxDropdownTarget",eI,a);if(eE(),!(0,eH.f)(c))throw Error("Combobox.DropdownTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");return(0,b.jsx)(cf.f.Target,{ref:e,refProp:d,children:c})});eJ.displayName="@mantine/core/ComboboxDropdownTarget";let eK=(0,j.$)(a=>{let{classNames:c,className:d,style:e,styles:f,vars:g,...i}=(0,p.f)("ComboboxEmpty",null,a),j=eE();return(0,b.jsx)(h.f,{...j.getStyles("empty",{className:d,classNames:c,styles:f,style:e}),...i})});eK.classes=cR,eK.displayName="@mantine/core/ComboboxEmpty";var eL=a.i(86364),eM=a.i(95357);function eN({onKeyDown:a,onClick:b,withKeyboardNavigation:c,withAriaAttributes:e,withExpandedAttribute:f,targetType:g,autoComplete:h}){let i=eE(),[j,k]=(0,d.useState)(null);return i.store.dropdownOpened||null===j||k(null),{...e?{...f?{role:"combobox"}:{},"aria-haspopup":"listbox","aria-expanded":f?!!(i.store.listId&&i.store.dropdownOpened):void 0,"aria-controls":i.store.dropdownOpened&&i.store.listId?i.store.listId:void 0,"aria-activedescendant":i.store.dropdownOpened&&j||void 0,autoComplete:h,"data-expanded":i.store.dropdownOpened||void 0,"data-mantine-stop-propagation":i.store.dropdownOpened||void 0}:{},onKeyDown:b=>{if((a?.(b),!i.readOnly&&c)&&!b.nativeEvent.isComposing){if("ArrowDown"===b.nativeEvent.code&&(b.preventDefault(),i.store.dropdownOpened?k(i.store.selectNextOption()):(i.store.openDropdown("keyboard"),k(i.store.selectActiveOption()),i.store.updateSelectedOptionIndex("selected",{scrollIntoView:!0}))),"ArrowUp"===b.nativeEvent.code&&(b.preventDefault(),i.store.dropdownOpened?k(i.store.selectPreviousOption()):(i.store.openDropdown("keyboard"),k(i.store.selectActiveOption()),i.store.updateSelectedOptionIndex("selected",{scrollIntoView:!0}))),"Enter"===b.nativeEvent.code||"NumpadEnter"===b.nativeEvent.code){if(229===b.nativeEvent.keyCode)return;let a=i.store.getSelectedOptionIndex();i.store.dropdownOpened&&-1!==a?(b.preventDefault(),i.store.clickSelectedOption()):"button"===g&&(b.preventDefault(),i.store.openDropdown("keyboard"))}"Escape"===b.key&&i.store.closeDropdown("keyboard"),"Space"===b.nativeEvent.code&&"button"===g&&(b.preventDefault(),i.store.toggleDropdown("keyboard"))}},onClick:a=>{"button"===g&&a.currentTarget.focus(),b?.(a)}}}let eO={refProp:"ref",targetType:"input",withKeyboardNavigation:!0,withAriaAttributes:!0,withExpandedAttribute:!1,autoComplete:"off"},eP=(0,j.$)(a=>{let{children:b,refProp:c,withKeyboardNavigation:e,withAriaAttributes:f,withExpandedAttribute:g,targetType:h,autoComplete:i,ref:j,...k}=(0,p.f)("ComboboxEventsTarget",eO,a),l=(0,eM.f)(b);if(!l)throw Error("Combobox.EventsTarget component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");let m=eE(),n=eN({targetType:h,withAriaAttributes:f,withKeyboardNavigation:e,withExpandedAttribute:g,onKeyDown:l.props.onKeyDown,onClick:l.props.onClick,autoComplete:i});return(0,d.cloneElement)(l,{...n,...k,[c]:(0,bU.L)(j,m.store.targetRef,(0,eL.f)(l))})});eP.displayName="@mantine/core/ComboboxEventsTarget";let eQ=(0,j.$)(a=>{let{classNames:c,className:d,style:e,styles:f,vars:g,...i}=(0,p.f)("ComboboxFooter",null,a),j=eE();return(0,b.jsx)(h.f,{...j.getStyles("footer",{className:d,classNames:c,style:e,styles:f}),...i,onMouseDown:a=>{a.preventDefault()}})});eQ.classes=cR,eQ.displayName="@mantine/core/ComboboxFooter";let eR=(0,j.$)(a=>{let{classNames:c,className:d,style:e,styles:g,vars:i,children:j,label:k,id:l,...m}=(0,p.f)("ComboboxGroup",null,a),n=eE(),o=(0,f.f)(l),q=null!=k&&!1!==k&&""!==k;return(0,b.jsxs)(h.f,{role:"group","aria-labelledby":q?o:void 0,...n.getStyles("group",{className:d,classNames:c,style:e,styles:g}),...m,children:[q&&(0,b.jsx)("div",{id:o,...n.getStyles("groupLabel",{classNames:c,styles:g}),children:k}),j]})});eR.classes=cR,eR.displayName="@mantine/core/ComboboxGroup";let eS=(0,j.$)(a=>{let{classNames:c,className:d,style:e,styles:f,vars:g,...i}=(0,p.f)("ComboboxHeader",null,a),j=eE();return(0,b.jsx)(h.f,{...j.getStyles("header",{className:d,classNames:c,style:e,styles:f}),...i,onMouseDown:a=>{a.preventDefault()}})});function eT({value:a,valuesDivider:c=",",...d}){return(0,b.jsx)("input",{type:"hidden",value:Array.isArray(a)?a.join(c):null==a?"":`${a}`,...d})}eS.classes=cR,eS.displayName="@mantine/core/ComboboxHeader",eT.displayName="@mantine/core/ComboboxHiddenInput";let eU=(0,j.$)(a=>{let c=(0,p.f)("ComboboxOption",null,a),{classNames:e,className:f,style:g,styles:i,vars:j,onClick:k,id:l,active:m,onMouseDown:n,onMouseOver:o,disabled:q,selected:r,mod:s,...t}=c,u=eE(),v=(0,d.useId)();return(0,b.jsx)(h.f,{...u.getStyles("option",{className:f,classNames:e,styles:i,style:g}),"aria-disabled":q||void 0,...t,id:l||v,mod:["combobox-option",{"combobox-active":m,"combobox-disabled":q,"combobox-selected":r},s],role:"option",onClick:a=>{q?a.preventDefault():(u.onOptionSubmit?.(c.value,c),k?.(a))},onMouseDown:a=>{a.preventDefault(),n?.(a)},onMouseOver:a=>{u.resetSelectionOnOptionHover&&u.store.resetSelectedOption(),o?.(a)}})});eU.classes=cR,eU.displayName="@mantine/core/ComboboxOption";let eV=(0,j.$)(a=>{let{classNames:c,className:e,style:g,styles:i,id:j,onMouseDown:k,labelledBy:l,...m}=(0,p.f)("ComboboxOptions",null,a),n=eE(),o=(0,f.f)(j);return(0,d.useEffect)(()=>{n.store.setListId(o)},[o]),(0,b.jsx)(h.f,{...n.getStyles("options",{className:e,style:g,classNames:c,styles:i}),...m,id:o,role:"listbox","aria-labelledby":l,onMouseDown:a=>{a.preventDefault(),k?.(a)}})});eV.classes=cR,eV.displayName="@mantine/core/ComboboxOptions";let eW={withAriaAttributes:!0,withKeyboardNavigation:!0},eX=(0,j.$)(a=>{let{classNames:c,styles:d,unstyled:e,vars:f,withAriaAttributes:g,onKeyDown:h,onClick:i,withKeyboardNavigation:j,size:k,ref:l,...m}=(0,p.f)("ComboboxSearch",eW,a),n=eE(),o=n.getStyles("search"),q=eN({targetType:"input",withAriaAttributes:g,withKeyboardNavigation:j,withExpandedAttribute:!1,onKeyDown:h,onClick:i,autoComplete:"off"});return(0,b.jsx)(a_,{ref:(0,bU.L)(l,n.store.searchRef),classNames:[{input:o.className},c],styles:[{input:o.style},d],size:k||n.size,...q,...m,__staticSelector:"Combobox"})});eX.classes=cR,eX.displayName="@mantine/core/ComboboxSearch";let eY={refProp:"ref",targetType:"input",withKeyboardNavigation:!0,withAriaAttributes:!0,withExpandedAttribute:!1,autoComplete:"off"},eZ=(0,j.$)(a=>{let{children:c,refProp:e,withKeyboardNavigation:f,withAriaAttributes:g,withExpandedAttribute:h,targetType:i,autoComplete:j,ref:k,...l}=(0,p.f)("ComboboxTarget",eY,a),m=(0,eM.f)(c);if(!m)throw Error("Combobox.Target component children should be an element or a component that accepts ref. Fragments, strings, numbers and other primitive values are not supported");let n=eE(),o=eN({targetType:i,withAriaAttributes:g,withKeyboardNavigation:f,withExpandedAttribute:h,onKeyDown:m.props.onKeyDown,onClick:m.props.onClick,autoComplete:j}),q=(0,d.cloneElement)(m,{...o,...l});return(0,b.jsx)(cf.f.Target,{refProp:e,ref:(0,bU.L)(k,n.store.targetRef),children:q})});function e$(a,b=document){let c=b.querySelector(a);if(c)return c;let d=b.querySelectorAll("*");for(let b=0;b<d.length;b+=1){let c=d[b];if(c.shadowRoot){let b=e$(a,c.shadowRoot);if(b)return b}}return null}function e_(a,b=document){let c=[],d=b.querySelectorAll(a);c.push(...Array.from(d));let e=b.querySelectorAll("*");for(let b=0;b<e.length;b+=1){let d=e[b];if(d.shadowRoot){let b=e_(a,d.shadowRoot);c.push(...b)}}return c}function e0(a){if(!a)return document;let b=a.getRootNode(),c=b.nodeType===Node.DOCUMENT_NODE,d=b.nodeType===Node.DOCUMENT_FRAGMENT_NODE&&"host"in b;return c||d?b:document}function e1({defaultOpened:a,opened:b,onOpenedChange:c,onDropdownClose:e,onDropdownOpen:f,loop:h=!0,scrollBehavior:i="instant"}={}){let[j,k]=(0,g.f)({value:b,defaultValue:a,finalValue:!1,onChange:c}),l=(0,d.useRef)(null),m=(0,d.useRef)(-1),n=(0,d.useRef)(0),o=(0,d.useRef)(null),p=(0,d.useRef)(null),q=(0,d.useRef)(-1),r=(0,d.useRef)(-1),s=(0,d.useRef)(-1),t=(0,d.useCallback)((a="unknown")=>{j||(k(!0),f?.(a))},[k,f,j]),u=(0,d.useCallback)((a="unknown")=>{j&&(k(!1),e?.(a))},[k,e,j]),v=(0,d.useCallback)((a="unknown")=>{j?u(a):t(a)},[u,t,j]),w=(0,d.useCallback)(()=>{let a=e0(p.current);e$(`#${l.current} [data-combobox-selected]`,a)?.removeAttribute("data-combobox-selected")},[]),x=(0,d.useCallback)(a=>{let b=e0(p.current),c=e$(`#${l.current}`,b),d=c?e_("[data-combobox-option]",c):null;if(!d)return null;let e=a>=d.length?0:a<0?d.length-1:a;return(m.current=e,d?.[e]&&!d[e].hasAttribute("data-combobox-disabled"))?(w(),n.current+=1,d[e].setAttribute("data-combobox-selected","true"),d[e].scrollIntoView({block:"nearest",behavior:i}),d[e].id):null},[i,w]),y=(0,d.useCallback)(()=>{let a=e0(p.current),b=e$(`#${l.current} [data-combobox-active]`,a);return b?x(e_(`#${l.current} [data-combobox-option]`,a).findIndex(a=>a===b)):x(0)},[x]),z=(0,d.useCallback)(()=>{let a=e0(p.current),b=e_(`#${l.current} [data-combobox-option]`,a);return x(function(a,b,c){for(let c=a+1;c<b.length;c+=1)if(!b[c].hasAttribute("data-combobox-disabled"))return c;if(c){for(let a=0;a<b.length;a+=1)if(!b[a].hasAttribute("data-combobox-disabled"))return a}return a}(m.current,b,h))},[x,h]),A=(0,d.useCallback)(()=>{let a=e0(p.current),b=e_(`#${l.current} [data-combobox-option]`,a);return x(function(a,b,c){for(let c=a-1;c>=0;c-=1)if(!b[c].hasAttribute("data-combobox-disabled"))return c;if(c){for(let a=b.length-1;a>-1;a-=1)if(!b[a].hasAttribute("data-combobox-disabled"))return a}return a}(m.current,b,h))},[x,h]),B=(0,d.useCallback)(()=>{let a=e0(p.current);return x(function(a){for(let b=0;b<a.length;b+=1)if(!a[b].hasAttribute("data-combobox-disabled"))return b;return -1}(e_(`#${l.current} [data-combobox-option]`,a)))},[x]),C=(0,d.useCallback)((a="selected",b)=>{if("number"==typeof a){m.current=a;let c=e0(p.current),d=e_(`#${l.current} [data-combobox-option]`,c);b?.scrollIntoView&&d[a]?.scrollIntoView({block:"nearest",behavior:i});return}let c=n.current;s.current=window.setTimeout(()=>{let d=e0(p.current),e=e_(`#${l.current} [data-combobox-option]`,d),f="active"===a&&c!==n.current?e.findIndex(a=>a.hasAttribute("data-combobox-selected")):-1,g=-1===f?e.findIndex(b=>b.hasAttribute(`data-combobox-${a}`)):f;m.current=g,b?.scrollIntoView&&e[g]?.scrollIntoView({block:"nearest",behavior:i})},0)},[]),D=(0,d.useCallback)(()=>{m.current=-1,w()},[w]),E=(0,d.useCallback)(()=>{let a=e0(p.current);e_(`#${l.current} [data-combobox-option]`,a)?.[m.current]?.click()},[]),F=(0,d.useCallback)(a=>{l.current=a},[]),G=(0,d.useCallback)(()=>{q.current=window.setTimeout(()=>o.current?.focus(),0)},[]),H=(0,d.useCallback)(()=>{r.current=window.setTimeout(()=>p.current?.focus(),0)},[]),I=(0,d.useCallback)(()=>m.current,[]);return(0,d.useEffect)(()=>()=>{window.clearTimeout(q.current),window.clearTimeout(r.current),window.clearTimeout(s.current)},[]),{dropdownOpened:j,openDropdown:t,closeDropdown:u,toggleDropdown:v,selectedOptionIndex:m.current,getSelectedOptionIndex:I,selectOption:x,selectFirstOption:B,selectActiveOption:y,selectNextOption:z,selectPreviousOption:A,resetSelectedOption:D,updateSelectedOptionIndex:C,listId:l.current,setListId:F,clickSelectedOption:E,searchRef:o,focusSearchInput:G,targetRef:p,focusTarget:H}}eZ.displayName="@mantine/core/ComboboxTarget";let e2={keepMounted:!0,keepMountedMode:"display-none",withinPortal:!0,resetSelectionOnOptionHover:!1,width:"target",transitionProps:{transition:"fade",duration:0},size:"sm"},e3=(0,i.f)((a,{size:b,dropdownPadding:c})=>({options:{"--combobox-option-fz":(0,m.o)(b),"--combobox-option-padding":(0,m.K)(b,"combobox-option-padding")},dropdown:{"--combobox-padding":void 0===c?void 0:(0,_.t)(c),"--combobox-option-fz":(0,m.o)(b),"--combobox-option-padding":(0,m.K)(b,"combobox-option-padding")}})),e4=a=>{let c=(0,p.f)("Combobox",e2,a),{classNames:d,styles:e,unstyled:f,children:g,store:h,vars:i,onOptionSubmit:j,onClose:k,size:l,dropdownPadding:m,resetSelectionOnOptionHover:n,__staticSelector:o,readOnly:r,attributes:s,floatingHeight:t,middlewares:u,...v}=c,w="viewport"===t?{...u,flip:!1,size:{..."object"==typeof u?.size?u.size:{},padding:"object"==typeof u?.size&&void 0!==u.size.padding?u.size.padding:10,apply:({availableHeight:a,availableWidth:b,elements:c,...d})=>{c.floating.style.setProperty("--combobox-floating-max-height",`${a}px`);let e=u?.size;"object"==typeof e&&e.apply?e.apply({availableHeight:a,availableWidth:b,elements:c,...d}):e&&Object.assign(c.floating.style,{maxWidth:`${b}px`,maxHeight:`${a}px`})}}}:u,x=e1(),y=h||x,z=(0,q.f)({name:o||"Combobox",classes:cR,props:c,classNames:d,styles:e,unstyled:f,attributes:s,vars:i,varsResolver:e3});return(0,b.jsx)(eD,{value:{getStyles:z,store:y,onOptionSubmit:j,size:l,resetSelectionOnOptionHover:n,readOnly:r,floatingHeight:t},children:(0,b.jsx)(cf.f,{opened:y.dropdownOpened,...v,middlewares:w,onChange:a=>!a&&void(k?.(),y.closeDropdown()),withRoles:!1,unstyled:f,children:g})})};function e5(a){return"group"in a}function e6({data:a,withCheckIcon:c,withAlignedLabels:d,value:e,checkIconPosition:f,unstyled:g,renderOption:h}){if(!e5(a)){var i;let j=(i=a.value,Array.isArray(e)?e.includes(i):e===i),k=c&&(j?(0,b.jsx)(cd._,{className:cR.optionsDropdownCheckIcon}):d?(0,b.jsx)("div",{className:cR.optionsDropdownCheckPlaceholder}):null),l=(0,b.jsxs)(b.Fragment,{children:["left"===f&&k,(0,b.jsx)("span",{children:a.label}),"right"===f&&k]});return(0,b.jsx)(e4.Option,{value:a.value,disabled:a.disabled,className:(0,av.f)({[cR.optionsDropdownOption]:!g}),"data-reverse":"right"===f||void 0,"data-checked":j||void 0,"aria-selected":j,active:j,children:"function"==typeof h?h({option:a,checked:j}):l})}let j=a.items.map(a=>(0,b.jsx)(e6,{data:a,value:e,unstyled:g,withCheckIcon:c,withAlignedLabels:d,checkIconPosition:f,renderOption:h},`${a.value}`));return(0,b.jsx)(e4.Group,{label:a.group,children:j})}function e7({data:a,hidden:c,hiddenWhenEmpty:e,filter:f,search:g,limit:h,maxDropdownHeight:i,floatingHeight:j,withScrollArea:k=!0,filterOptions:l=!0,withCheckIcon:m=!1,withAlignedLabels:n=!1,value:o,checkIconPosition:p,nothingFoundMessage:q,unstyled:r,labelId:s,fallbackLabelId:t,renderOption:u,scrollAreaProps:v,"aria-label":w}){let x=eE(),[y,z]=(0,d.useState)(!1),A=(0,d.useCallback)(a=>{if(!a||!s||!t||!x.store.dropdownOpened)return;let b=e0(a),c=s.split(/[ \t\n\f\r]+/),d=()=>z(!c.some(a=>b.getElementById(a)));d();let e=new MutationObserver(d);return e.observe(b,{childList:!0,subtree:!0,attributeFilter:["id"]}),()=>e.disconnect()},[s,t,x.store.dropdownOpened]),B=t?x.getStyles("options"):void 0,C=(0,bU.L)(B?.ref,A);!function a(b,c=new Set){if(Array.isArray(b))for(let d of b)if(e5(d))a(d.items,c);else{if(void 0===d.value)throw Error("[@mantine/core] Each option must have value property");if(c.has(d.value))throw Error(`[@mantine/core] Duplicate options are not supported. Option with value "${d.value}" was provided more than once`);c.add(d.value)}}(a);let D="string"==typeof g?(f||function a({options:b,search:c,limit:d}){let e=c.trim().toLowerCase(),f=[];for(let g=0;g<b.length;g+=1){let h=b[g];if(f.length===d)break;if(e5(h)){let b=a({options:h.items,search:c,limit:d-f.length});b.length>0&&f.push({group:h.group,items:b})}!e5(h)&&h.label.toLowerCase().includes(e)&&f.push(h)}return f})({options:a,search:l?g:"",limit:h??1/0}):a,E=function(a){if(0===a.length)return!0;for(let b of a)if(!("group"in b)||b.items.length>0)return!1;return!0}(D),F=D.map((a,c)=>(0,b.jsx)(e6,{data:a,withCheckIcon:m,withAlignedLabels:n,value:o,checkIconPosition:p,unstyled:r,renderOption:u},e5(a)?`group-${"string"==typeof a.group?a.group:c}`:`${a.value}`));return(0,b.jsx)(e4.Dropdown,{hidden:c||e&&E,"data-composed":!0,children:(0,b.jsxs)(e4.Options,{...t&&{ref:C},labelledBy:y&&t?t:s,"aria-label":w,children:[k?(0,b.jsx)(am.f.Autosize,{mah:(j??x.floatingHeight)==="viewport"?"var(--combobox-floating-options-max-height)":i??220,type:"scroll",scrollbarSize:"var(--combobox-padding)",offsetScrollbars:"y",...v,children:F}):F,E&&q&&(0,b.jsx)(e4.Empty,{children:q})]})})}e4.extend=a=>a,e4.classes=cR,e4.varsResolver=e3,e4.displayName="@mantine/core/Combobox",e4.Target=eZ,e4.Dropdown=eG,e4.Options=eV,e4.Option=eU,e4.Search=eX,e4.Empty=eK,e4.Chevron=cU,e4.Footer=eQ,e4.Header=eS,e4.EventsTarget=eP,e4.DropdownTarget=eJ,e4.Group=eR,e4.ClearButton=eF,e4.HiddenInput=eT;let e8={size:"sm",withCheckIcon:!0,allowDeselect:!0,checkIconPosition:"left",openOnFocus:!0},e9=(0,j.b)(a=>{let c,e=(0,p.f)(["Input","InputWrapper","Select"],e8,a),{classNames:h,styles:i,unstyled:j,vars:k,dropdownOpened:l,defaultDropdownOpened:m,onDropdownClose:n,onDropdownOpen:o,onFocus:q,onBlur:r,onClick:s,onChange:t,data:u,value:v,defaultValue:w,selectFirstOptionOnChange:x,selectFirstOptionOnDropdownOpen:y,onOptionSubmit:z,comboboxProps:A,readOnly:B,disabled:C,filter:D,limit:E,withScrollArea:F,maxDropdownHeight:G,floatingHeight:H,size:I,searchable:J,rightSection:K,checkIconPosition:L,withCheckIcon:M,withAlignedLabels:N,nothingFoundMessage:O,name:P,form:Q,searchValue:R,defaultSearchValue:S,onSearchChange:T,allowDeselect:U,error:V,rightSectionPointerEvents:W,id:X,clearable:Y,clearSectionMode:Z,clearButtonProps:$,hiddenInputProps:_,renderOption:aa,onClear:ab,autoComplete:ac,scrollAreaProps:ad,__defaultRightSection:ae,__clearSection:af,__clearable:ag,chevronColor:ah,autoSelectOnBlur:ai,openOnFocus:aj,attributes:ak,...al}=e,am=(0,d.useMemo)(()=>cV(u),[u]),an=(0,d.useRef)({}),ao=(0,d.useMemo)(()=>(function a(b){return b.reduce((b,c)=>"group"in c?{...b,...a(c.items)}:(b[`${c.value}`]=c,b),{})})(am),[am]),ap=(0,f.f)(X),aq=function({id:a,label:b,labelProps:c,inputWrapperOrder:d}){if(b&&(!d||d.includes("label")))return c?.id||`${a}-label`}({id:ap,label:al.label,labelProps:al.labelProps,inputWrapperOrder:al.inputWrapperOrder}),[ar,as,at]=(0,g.f)({value:v,defaultValue:w,finalValue:null,onChange:t}),au=null!=ar?`${ar}`in ao?ao[`${ar}`]:an.current[`${ar}`]:void 0,av=(c=(0,d.useRef)(void 0),(0,d.useEffect)(()=>{c.current=au},[au]),c.current),[aw,ax,ay]=(0,g.f)({value:R,defaultValue:S,finalValue:au?au.label:"",onChange:T}),az=e1({opened:l,defaultOpened:m,onDropdownOpen:()=>{aA.clear(),o?.(),y?az.selectFirstOption():az.updateSelectedOptionIndex("active",{scrollIntoView:!0})},onDropdownClose:()=>{n?.(),aA.start()}}),aA=bZ(az.resetSelectedOption,0),aB=a=>{ax(a),az.resetSelectedOption()},{resolvedClassNames:aD,resolvedStyles:aE}=(0,aC.f)({props:e,styles:i,classNames:h});(0,d.useEffect)(()=>{x&&az.selectFirstOption()},[x,aw]),(0,d.useEffect)(()=>{null===v&&aB(""),null!=v&&au&&(av?.value!==au.value||av?.label!==au.label)&&aB(au.label)},[v,au]),(0,d.useEffect)(()=>{at||ay||aB(null!=ar?`${ar}`in ao?ao[`${ar}`]?.label:an.current[`${ar}`]?.label||"":"")},[ao,ar]),(0,d.useEffect)(()=>{ar&&`${ar}`in ao&&(an.current[`${ar}`]=ao[`${ar}`])},[ao,ar]);let aF=(0,b.jsx)(e4.ClearButton,{...$,onClear:()=>{as(null,null),aB(""),ab?.()}}),aG=Y&&null!=ar&&!C&&!B,aH=!B&&!C;return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)(e4,{store:az,__staticSelector:"Select",classNames:aD,styles:aE,unstyled:j,readOnly:B,size:I,attributes:ak,floatingHeight:H,keepMounted:ai,onOptionSubmit:a=>{z?.(a);let b=U&&`${ao[a].value}`==`${ar}`?null:ao[a],c=b?b.value:null;c!==ar&&as(c,b),at||aB(null!=c&&b?.label||""),az.closeDropdown()},...A,children:[(0,b.jsx)(e4.Target,{targetType:J?"input":"button",autoComplete:ac,withExpandedAttribute:!0,children:(0,b.jsx)(a1,{id:ap,__defaultRightSection:(0,b.jsx)(e4.Chevron,{size:I,error:V,unstyled:j,color:ah}),__clearSection:aF,__clearable:aG,__clearSectionMode:Z,rightSection:K,rightSectionPointerEvents:W||"none",...al,size:I,__staticSelector:"Select",disabled:C,readOnly:B||!J,value:aw,onChange:a=>{let b;if(e0(b=a.currentTarget).activeElement!==b){if(!B){let b=function(a,b){let c=b.trim().toLowerCase();if(""===c)return;let d=Object.values(a).filter(a=>!a.disabled&&a.label.trim().toLowerCase()===c);return 1===d.length?d[0]:void 0}(ao,a.currentTarget.value);b&&`${b.value}`!=`${ar}`&&(as(b.value,b),at||aB(b.label))}return}aB(a.currentTarget.value),az.openDropdown(),x&&az.selectFirstOption()},onFocus:a=>{aj&&J&&aH&&az.openDropdown(),q?.(a)},onBlur:a=>{ai&&az.clickSelectedOption(),az.closeDropdown();let b=null!=ar&&(`${ar}`in ao?ao[`${ar}`]:an.current[`${ar}`]);aB(b&&b.label||""),r?.(a)},onClick:a=>{aH&&(J?az.openDropdown():az.toggleDropdown()),s?.(a)},classNames:aD,styles:aE,unstyled:j,pointer:!J,error:V,attributes:ak})}),(0,b.jsx)(e7,{data:am,hidden:B||C,filter:D,search:aw,limit:E,hiddenWhenEmpty:!O,withScrollArea:F,maxDropdownHeight:G,filterOptions:!!J&&au?.label!==aw,value:ar,checkIconPosition:L,withCheckIcon:M,withAlignedLabels:N,nothingFoundMessage:O,unstyled:j,...function({label:a,labelId:b,ariaLabel:c,ariaLabelledBy:d}){if(!d)return{labelId:b,"aria-label":b?void 0:c};let e=c?.trim()?void 0:b;return{labelId:d,fallbackLabelId:e,"aria-label":e&&"string"==typeof a?a:c}}({label:al.label,labelId:aq,ariaLabel:al["aria-label"],ariaLabelledBy:al["aria-labelledby"]}),renderOption:aa,scrollAreaProps:ad})]}),(0,b.jsx)(e4.HiddenInput,{value:ar,name:P,form:Q,disabled:C,..._})]})});e9.classes={...a1.classes,...e4.classes},e9.displayName="@mantine/core/Select";let fa={type:"code",component:function(){let[a,c]=(0,d.useState)("scale");return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)(eq.f,{justify:"center",align:"center",children:[(0,b.jsx)(a3.f,{order:4,children:"Group Example"}),(0,b.jsx)(ce.f,{justify:"left",children:(0,b.jsx)(e9,{data:eC,value:a,onChange:c,label:"Focused mode"})}),(0,b.jsx)(eo.f,{children:(0,b.jsxs)(W.f,{children:["The ",(0,b.jsx)(bf,{children:"defaultFocused"})," props is set to ",(0,b.jsx)(bf,{children:"true"}),", card below is focused by default"]})}),(0,b.jsx)(ep.f,{mb:600,label:(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(W.f,{fz:48,children:"👇"}),(0,b.jsx)(W.f,{children:"Scroll down"})]})})]}),(0,b.jsx)(en.f.FocusReveal.Group,{focusedMode:a,children:(0,b.jsxs)(eq.f,{children:[(0,b.jsx)(eo.f,{children:(0,b.jsx)(en.f.FocusReveal,{children:(0,b.jsx)(es.g,{testimonial:0})})}),(0,b.jsx)(ep.f,{my:100}),(0,b.jsx)(eo.f,{children:(0,b.jsx)(en.f.FocusReveal,{defaultFocused:!1,children:(0,b.jsx)(es.g,{testimonial:1})})}),(0,b.jsx)(ep.f,{my:100}),(0,b.jsx)(eo.f,{children:(0,b.jsx)(en.f.FocusReveal,{children:(0,b.jsx)(es.g,{testimonial:2})})}),(0,b.jsx)(ep.f,{my:100})]})})]})},code:`
import { useState } from 'react';
import {
  OnboardingTour,
  type OnboardingTourFocusRevealFocusedMode,
} from '@gfazioli/mantine-onboarding-tour';
import { Center, Code, Divider, Group, Select, Stack, Text, Title } from '@mantine/core';
import { Testimonials } from './Testimonials';

function Demo() {
  const [focusedMode, setFocusedMode] = useState<string | null>('scale');

  return (
    <>
      <Stack justify="center" align="center">
        <Title order={4}>Group Example</Title>

        <Group justify="left">
          <Select
            data={[
              'border',
              'elastic',
              'glow',
              'glow-blue',
              'glow-green',
              'glow-red',
              'none',
              'pulse',
              'rotate',
              'scale',
              'shake',
              'zoom',
            ]}
            value={focusedMode}
            onChange={setFocusedMode}
            label="Focused mode"
          />
        </Group>

        <Center>
          <Text>
            The <Code>defaultFocused</Code> props is set to <Code>true</Code>, card below is focused
            by default
          </Text>
        </Center>

        <Divider
          mb={600}
          label={
            <>
              <Text fz={48}>👇</Text>
              <Text>Scroll down</Text>
            </>
          }
        />
      </Stack>

      <OnboardingTour.FocusReveal.Group focusedMode={focusedMode as OnboardingTourFocusRevealFocusedMode}>
        <Stack>
          <Center>
            <OnboardingTour.FocusReveal>
              <Testimonials testimonial={0} />
            </OnboardingTour.FocusReveal>
          </Center>

          <Divider my={100} />

          <Center>
            <OnboardingTour.FocusReveal defaultFocused={false}>
              <Testimonials testimonial={1} />
            </OnboardingTour.FocusReveal>
          </Center>

          <Divider my={100} />

          <Center>
            <OnboardingTour.FocusReveal>
              <Testimonials testimonial={2} />
            </OnboardingTour.FocusReveal>
          </Center>

          <Divider my={100} />
        </Stack>
      </OnboardingTour.FocusReveal.Group>
    </>
  );
}  
`,defaultExpanded:!1},fb={type:"code",component:function(){let[a,{close:c,open:d}]=(0,er.f)(!1);return(0,b.jsxs)(eq.f,{justify:"center",align:"center",children:[(0,b.jsx)(a3.f,{order:4,children:"Overlay Example"}),(0,b.jsx)(eo.f,{children:(0,b.jsx)(d6.f,{onClick:d,children:"Set the Focus to the below component"})}),(0,b.jsx)(ep.f,{my:200}),(0,b.jsx)(ce.f,{justify:"center",children:(0,b.jsx)(en.f.FocusReveal,{focused:a,onBlur:c,overlayProps:{color:"rgba(255,0,0,1)",blur:0},children:(0,b.jsx)(es.g,{testimonial:1})})}),(0,b.jsx)(ep.f,{my:200})]})},code:`
import { OnboardingTour } from '@gfazioli/mantine-onboarding-tour';
import { Button, Center, Divider, Group, Stack, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { Testimonials } from './Testimonials';

function Demo() {
  const [focused, { close, open }] = useDisclosure(false);

  return (
    <Stack justify="center" align="center">
      <Title order={4}>Overlay Example</Title>

      <Center>
        <Button onClick={open}>Set the Focus to the below component</Button>
      </Center>

      <Divider my={200} />

      <Group justify="center">
        <OnboardingTour.FocusReveal
          focused={focused}
          onBlur={close}
          overlayProps={{
            color: 'rgba(255,0,0,1)',
            blur: 0,
          }}
        >
          <Testimonials testimonial={1} />
        </OnboardingTour.FocusReveal>
      </Group>

      <Divider my={200} />
    </Stack>
  );
}
`,defaultExpanded:!1},fc={type:"code",component:function(){let[a,{close:c,open:e}]=(0,er.f)(!1),f=(0,d.useRef)(null);return(0,b.jsxs)(eq.f,{justify:"center",align:"center",children:[(0,b.jsx)(a3.f,{order:4,children:"Paper container Example"}),(0,b.jsxs)(ew.f,{shadow:"sm",withBorder:!0,radius:16,p:16,ref:f,h:500,style:{overflow:"auto"},children:[(0,b.jsx)(eo.f,{children:(0,b.jsx)(d6.f,{onClick:e,children:"Reveal the Bottom Card"})}),(0,b.jsx)(ep.f,{my:400,label:"Divider"}),(0,b.jsx)(eo.f,{children:(0,b.jsx)(en.f.FocusReveal,{scrollableRef:f,focused:a,onBlur:c,children:(0,b.jsx)(es.g,{testimonial:0})})})]})]})},code:`
import { useRef } from 'react';
import { OnboardingTour } from '@gfazioli/mantine-onboarding-tour';
import { Button, Center, Divider, Paper, Stack, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { Testimonials } from './Testimonials';

function Demo() {
  const [focused, { close, open }] = useDisclosure(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <Stack justify="center" align="center">
      <Title order={4}>Paper container Example</Title>

      <Paper
        shadow="sm"
        withBorder
        radius={16}
        p={16}
        ref={scrollRef}
        h={500}
        style={{ overflow: 'auto' }}
      >
        <Center>
          <Button onClick={open}>Reveal the Bottom Card</Button>
        </Center>

        <Divider my={400} label="Divider" />

        <Center>
          <OnboardingTour.FocusReveal
            scrollableRef={scrollRef as React.RefObject<HTMLDivElement>}
            focused={focused}
            onBlur={close}
          >
            <Testimonials testimonial={0} />
          </OnboardingTour.FocusReveal>
        </Center>
      </Paper>
    </Stack>
  );
}
`,defaultExpanded:!1},fd={type:"code",component:function(){let[a,{close:c,open:d}]=(0,er.f)(!1);return(0,b.jsxs)(eq.f,{justify:"center",align:"center",children:[(0,b.jsx)(a3.f,{order:4,children:"Popover example"}),(0,b.jsx)(eo.f,{children:(0,b.jsx)(d6.f,{onClick:d,children:"Reveal the Bottom Card"})}),(0,b.jsx)(ep.f,{my:200,label:"Divider"}),(0,b.jsx)(eo.f,{children:(0,b.jsx)(en.f.FocusReveal,{focused:a,onBlur:c,popoverContent:(0,b.jsx)("h1",{children:"Hello, World!"}),children:(0,b.jsx)(es.g,{testimonial:0})})})]})},code:`
import { OnboardingTour } from '@gfazioli/mantine-onboarding-tour';
import { Button, Center, Divider, Stack, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { Testimonials } from './Testimonials';

function Demo() {
  const [focused, { close, open }] = useDisclosure(false);

  return (
    <Stack justify="center" align="center">
      <Title order={4}>Popover example</Title>

      <Center>
        <Button onClick={open}>Reveal the Bottom Card</Button>
      </Center>

      <Divider my={200} label="Divider" />

      <Center>
        <OnboardingTour.FocusReveal focused={focused} onBlur={close} popoverContent={<h1>Hello, World!</h1>}>
          <Testimonials testimonial={0} />
        </OnboardingTour.FocusReveal>
      </Center>
    </Stack>
  );
}
`,defaultExpanded:!1},fe={type:"code",component:function(){let[a,{close:c,open:d}]=(0,er.f)(!1);return(0,b.jsxs)(eq.f,{justify:"center",align:"center",children:[(0,b.jsx)(a3.f,{order:4,children:"Popover example"}),(0,b.jsx)(eo.f,{children:(0,b.jsx)(d6.f,{onClick:d,children:"Reveal the Bottom Card"})}),(0,b.jsx)(ep.f,{my:200,label:"Divider"}),(0,b.jsx)(eo.f,{children:(0,b.jsx)(en.f.FocusReveal,{focused:a,onBlur:c,popoverContent:(0,b.jsx)("h1",{children:"Hello, World!"}),popoverProps:{position:"top",withArrow:!1,shadow:"md",radius:256},children:(0,b.jsx)(es.g,{testimonial:0})})})]})},code:`
import { OnboardingTour } from '@gfazioli/mantine-onboarding-tour';
import { Button, Center, Divider, Stack, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { Testimonials } from './Testimonials';

function Demo() {
  const [focused, { close, open }] = useDisclosure(false);

  return (
    <Stack justify="center" align="center">
      <Title order={4}>Popover example</Title>

      <Center>
        <Button onClick={open}>Reveal the Bottom Card</Button>
      </Center>

      <Divider my={200} label="Divider" />

      <Center>
        <OnboardingTour.FocusReveal
          focused={focused}
          onBlur={close}
          popoverContent={<h1>Hello, World!</h1>}
          popoverProps={{
            position: 'top',
            withArrow: false,
            shadow: 'md',
            radius: 256,
          }}
        >
          <Testimonials testimonial={0} />
        </OnboardingTour.FocusReveal>
      </Center>
    </Stack>
  );
}
`,defaultExpanded:!1},ff={type:"code",component:function(){let[a,{close:c,open:d}]=(0,er.f)(!1);return(0,b.jsxs)(eq.f,{justify:"center",align:"center",children:[(0,b.jsx)(a3.f,{order:4,children:"Popover width example"}),(0,b.jsx)(eo.f,{children:(0,b.jsx)(d6.f,{onClick:d,children:"Reveal the Bottom Card"})}),(0,b.jsx)(ep.f,{my:200,label:"Divider"}),(0,b.jsx)(eo.f,{children:(0,b.jsx)(en.f.FocusReveal,{focused:a,onBlur:c,popoverContent:(0,b.jsxs)(eq.f,{gap:"xs",children:[(0,b.jsx)(a3.f,{order:5,children:"A step with a lot of content"}),(0,b.jsx)(W.f,{size:"sm",children:"Without a width ceiling the dropdown grows to fit its content on a single line (width: max-content), so wide or non-wrapping content overflows the viewport. The default max-width of 400px keeps the popover readable and on-screen."})]}),popoverProps:{position:"top"},children:(0,b.jsx)(es.g,{testimonial:0})})})]})},code:`
import { OnboardingTour } from '@gfazioli/mantine-onboarding-tour';
import { Button, Center, Divider, Stack, Text, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { Testimonials } from './Testimonials';

function Demo() {
  const [focused, { close, open }] = useDisclosure(false);

  return (
    <Stack justify="center" align="center">
      <Title order={4}>Popover width example</Title>

      <Center>
        <Button onClick={open}>Reveal the Bottom Card</Button>
      </Center>

      <Divider my={200} label="Divider" />

      <Center>
        <OnboardingTour.FocusReveal
          focused={focused}
          onBlur={close}
          popoverContent={
            <Stack gap="xs">
              <Title order={5}>A step with a lot of content</Title>
              <Text size="sm">
                Without a width ceiling the dropdown grows to fit its content on a single line
                (width: max-content), so wide or non-wrapping content overflows the viewport. The
                default max-width of 400px keeps the popover readable and on-screen.
              </Text>
            </Stack>
          }
          popoverProps={{
            position: 'top',
            // Default max-width is 400px. Uncomment to change it (use 'none' to remove the cap):
            // styles: { dropdown: { maxWidth: 560 } },
          }}
        >
          <Testimonials testimonial={0} />
        </OnboardingTour.FocusReveal>
      </Center>
    </Stack>
  );
}
`,defaultExpanded:!1},fg={type:"code",component:function(){let[a,{close:c,open:d}]=(0,er.f)(!1);return(0,b.jsxs)(eq.f,{justify:"center",align:"center",children:[(0,b.jsx)(a3.f,{order:4,children:"Custom Reveal Props Example"}),(0,b.jsx)(eo.f,{children:(0,b.jsx)(d6.f,{onClick:d,children:"Set the Focus to the below component"})}),(0,b.jsx)(ep.f,{my:200}),(0,b.jsx)(ce.f,{justify:"center",children:(0,b.jsx)(en.f.FocusReveal,{focused:a,onBlur:c,revealProps:{duration:500},children:(0,b.jsx)(es.g,{testimonial:1})})}),(0,b.jsx)(ep.f,{my:200})]})},code:`
import { OnboardingTour } from '@gfazioli/mantine-onboarding-tour';
import { Button, Center, Divider, Group, Stack, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { Testimonials } from './Testimonials';

function Demo() {
  const [focused, { close, open }] = useDisclosure(false);

  return (
    <Stack justify="center" align="center">
      <Title order={4}>Custom Reveal Props Example</Title>

      <Center>
        <Button onClick={open}>Set the Focus to the below component</Button>
      </Center>

      <Divider my={200} />

      <Group justify="center">
        <OnboardingTour.FocusReveal
          focused={focused}
          onBlur={close}
          revealProps={{
            duration: 500,
          }}
        >
          <Testimonials testimonial={1} />
        </OnboardingTour.FocusReveal>
      </Group>

      <Divider my={200} />
    </Stack>
  );
}
`,defaultExpanded:!1},fh={type:"code",component:function(){let[a,{close:c,open:e}]=(0,er.f)(!1),f=(0,d.useRef)(null);return(0,b.jsxs)(am.f,{viewportRef:f,h:500,style:{position:"relative"},children:[(0,b.jsx)(eo.f,{children:(0,b.jsx)(d6.f,{onClick:e,children:"Reveal the Bottom Card"})}),(0,b.jsx)(ep.f,{my:400,label:"Divider"}),(0,b.jsx)(eo.f,{children:(0,b.jsx)(en.f.FocusReveal,{scrollableRef:f,focused:a,onBlur:c,children:(0,b.jsx)(es.g,{testimonial:0})})})]})},code:`
import { useRef } from 'react';
import { OnboardingTour } from '@gfazioli/mantine-onboarding-tour';
import { Button, Center, Divider, ScrollArea } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { Testimonials } from './Testimonials';

function Demo() {
  const [focused, { close, open }] = useDisclosure(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <ScrollArea viewportRef={scrollRef} h={500} style={{ position: 'relative' }}>
      <Center>
        <Button onClick={open}>Reveal the Bottom Card</Button>
      </Center>

      <Divider my={400} label="Divider" />

      <Center>
        <OnboardingTour.FocusReveal
          scrollableRef={scrollRef as React.RefObject<HTMLDivElement>}
          focused={focused}
          onBlur={close}
        >
          <Testimonials testimonial={0} />
        </OnboardingTour.FocusReveal>
      </Center>
    </ScrollArea>
  );
}
`,defaultExpanded:!1},fi={type:"code",component:function(){return(0,b.jsxs)(eq.f,{justify:"center",align:"center",children:[(0,b.jsx)(a3.f,{order:4,children:"Simple (uncontrolled) Example"}),(0,b.jsx)(eo.f,{children:(0,b.jsxs)(W.f,{children:["The ",(0,b.jsx)(bf,{children:"defaultFocused"})," props is set to ",(0,b.jsx)(bf,{children:"true"}),", card below is focused by default"]})}),(0,b.jsx)(ep.f,{mb:600,label:(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(W.f,{fz:48,children:"👇"}),(0,b.jsx)(W.f,{children:"Scroll down"})]})}),(0,b.jsx)(eo.f,{children:(0,b.jsx)(en.f.FocusReveal,{defaultFocused:!0,withReveal:!1,children:(0,b.jsx)(es.g,{testimonial:0})})}),(0,b.jsx)(ep.f,{my:200})]})},code:`
import { OnboardingTour } from '@gfazioli/mantine-onboarding-tour';
import { Center, Code, Divider, Stack, Text, Title } from '@mantine/core';
import { Testimonials } from './Testimonials';

function Demo() {

  return (
    <Stack justify="center" align="center">
      <Title order={4}>Simple (uncontrolled) Example</Title>

      <Center>
        <Text>
          The <Code>defaultFocused</Code> props is set to <Code>true</Code>, card below is focused
          by default
        </Text>
      </Center>

      <Divider mb={600}
        label={
          <>
            <Text fz={48}>👇</Text>
            <Text>Scroll down</Text>
          </>
        }
      />

      <Center>
        <OnboardingTour.FocusReveal defaultFocused={true} withReveal={false}>
          <Testimonials testimonial={0} />
        </OnboardingTour.FocusReveal>
      </Center>

      <Divider my={200} />
    </Stack>
  );
}
`,defaultExpanded:!1};var fj=a.i(66992);let fk=(0,J.f)("outline","bell","Bell",[["path",{d:"M10 5a2 2 0 1 1 4 0a7 7 0 0 1 4 6v3a4 4 0 0 0 2 3h-16a4 4 0 0 0 2 -3v-3a7 7 0 0 1 4 -6",key:"svg-0"}],["path",{d:"M9 17v1a3 3 0 0 0 6 0v-1",key:"svg-1"}]]),fl=(0,J.f)("outline","settings","Settings",[["path",{d:"M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065",key:"svg-0"}],["path",{d:"M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0",key:"svg-1"}]]),fm={type:"code",component:function(){let[a,{open:c,close:d}]=(0,er.f)(!1);return(0,b.jsx)(en.f,{tour:[{id:"welcome",title:"Welcome aboard 👋",content:"No element has this id, so the step is shown in the middle of the screen."},{id:"settings",title:"Settings",content:"Use the arrow keys to move between the steps, or Escape to leave the tour."},{id:"notifications",title:"Notifications",content:"Every step popover is a dialog named by its title."},{id:"done",title:"You are all set",content:"A centered step works well to close the tour, too."}],started:a,onOnboardingTourEnd:d,withStepCounter:!0,withStepper:!1,maw:320,children:(0,b.jsxs)(eq.f,{justify:"center",align:"center",children:[(0,b.jsx)(d6.f,{size:"md",radius:256,variant:"gradient",onClick:c,children:"Start the Tour"}),(0,b.jsxs)(ce.f,{justify:"center",gap:"xl",children:[(0,b.jsx)(fj.f,{"data-onboarding-tour-id":"settings",variant:"light",radius:"xl",size:"xl",children:(0,b.jsx)(fl,{size:24})}),(0,b.jsx)(fj.f,{"data-onboarding-tour-id":"notifications",variant:"light",size:"xl",children:(0,b.jsx)(fk,{size:24})})]}),(0,b.jsx)(W.f,{size:"sm",c:"dimmed",ta:"center",maw:320,children:"The first and the last step have no element on the page."})]})})},defaultExpanded:!1,code:[{fileName:"Demo.tsx",code:`
import {
  OnboardingTour,
  type OnboardingTourStep,
} from '@gfazioli/mantine-onboarding-tour';
import { Button, Group, Stack, Text, ThemeIcon } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconBell, IconSettings } from '@tabler/icons-react';

function Demo() {
  const [started, { open, close }] = useDisclosure(false);

  const onboardingSteps: OnboardingTourStep[] = [
    {
      // No element has this id: the step is shown in the middle of the screen
      id: 'welcome',
      title: 'Welcome aboard 👋',
      content: 'No element has this id, so the step is shown in the middle of the screen.',
    },
    {
      id: 'settings',
      title: 'Settings',
      content: 'Use the arrow keys to move between the steps, or Escape to leave the tour.',
    },
    {
      id: 'notifications',
      title: 'Notifications',
      content: 'Every step popover is a dialog named by its title.',
    },
    {
      id: 'done',
      title: 'You are all set',
      content: 'A centered step works well to close the tour, too.',
    },
  ];

  return (
    <OnboardingTour
      tour={onboardingSteps}
      started={started}
      onOnboardingTourEnd={close}
      withStepCounter
      withStepper={false}
      maw={320}
    >
      <Stack justify="center" align="center">
        <Button size="md" radius={256} variant="gradient" onClick={open}>
          Start the Tour
        </Button>

        <Group justify="center" gap="xl">
          <ThemeIcon
            data-onboarding-tour-id="settings"
            variant="light"
            radius="xl"
            size="xl"
          >
            <IconSettings size={24} />
          </ThemeIcon>

          <ThemeIcon
            data-onboarding-tour-id="notifications"
            variant="light"
            size="xl"
          >
            <IconBell size={24} />
          </ThemeIcon>
        </Group>

        <Text size="sm" c="dimmed" ta="center" maw={320}>
          The first and the last step have no element on the page.
        </Text>
      </Stack>
    </OnboardingTour>
  );
}
`,language:"tsx"}]},fn={type:"configurator",component:function(a){let[c,{open:d,close:e}]=(0,er.f)(!1),f=[{id:"welcome",title:"Welcome to the Onboarding Tour Component",content:"This is a demo of the Onboarding Tour component, which allows to create onboarding experiences for your users."},{id:"subtitle",title:"Subtitle",content:(0,b.jsxs)(W.f,{children:["You can select any component by using the ",(0,b.jsx)(bf,{children:"data-onboarding-tour-id"})," attribute"]})},{id:"button-see-all",title:"New Features",content:'Now you can click on the button "See all" to display all the testimonials'},{id:"testimonial-2",title:"New Testimonial Layout",content:"We have improved the Testimonial layout"}];return(0,b.jsx)(en.f,{tour:f,started:c,onOnboardingTourEnd:e,onOnboardingTourSkip:e,maw:400,header:a=>(0,b.jsx)(bv.f,{mah:150,radius:"md",src:`https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/images/bg-${a.currentStepIndex||1}.png`}),...a,children:(0,b.jsxs)(eq.f,{justify:"center",align:"center",children:[(0,b.jsx)(d6.f,{size:"md",radius:256,variant:"gradient",onClick:d,children:"👉 Click here to Start the Tour 👈"}),(0,b.jsx)(ep.f,{my:32}),(0,b.jsx)(a3.f,{"data-onboarding-tour-id":"welcome",order:4,children:"A simple example of the Onboarding Tour component"}),(0,b.jsx)(W.f,{"data-onboarding-tour-id":"subtitle",children:"👉 New amazing Mantine extension component"}),(0,b.jsx)(eo.f,{children:(0,b.jsx)(d6.f,{"data-onboarding-tour-id":"button-see-all",children:"See all testimonials"})}),(0,b.jsxs)(ce.f,{justify:"center",children:[(0,b.jsx)(es.g,{testimonial:0}),(0,b.jsx)(es.g,{"data-onboarding-tour-id":"testimonial-2",testimonial:1})]})]})})},code:[{fileName:"Demo.tsx",code:`
import {
  OnboardingTour,
  OnboardingTourController,
  OnboardingTourStep,
} from '@gfazioli/mantine-onboarding-tour';
import { Button, Center, Code, Divider, Group, Image, Stack, Text, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { Testimonials } from './Testimonials';

function Demo() {
const [started, { open, close }] = useDisclosure(false);

  const onboardingSteps: OnboardingTourStep[] = [
    {
      id: 'welcome',
      title: 'Welcome to the Onboarding Tour Component',
      content:
        'This is a demo of the Onboarding Tour component, which allows to create onboarding experiences for your users.',
    },
    {
      id: 'subtitle',
      title: 'Subtitle',
      content: (
        <Text>
          You can select any component by using the <Code>data-onboarding-tour-id</Code> attribute
        </Text>
      ),
    },
    {
      id: 'button-see-all',
      title: 'New Features',
      content: 'Now you can click on the button "See all" to display all the testimonials',
    },
    {
      id: 'testimonial-2',
      title: 'New Testimonial Layout',
      content: 'We have improved the Testimonial layout',
    },
  ];

  return (
    <OnboardingTour
      tour={onboardingSteps}
      started={started}
      onOnboardingTourEnd={close}
      onOnboardingTourSkip={close}
      maw={400}
      header={(tourController: OnboardingTourController) => (
        <Image
          mah={150}
          radius="md"
          src={\`https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/images/bg-$\{(tourController.currentStepIndex ?? 0) + 1}.png\`}
        />
      )}
      {{props}}
    >
      <Stack justify="center" align="center">
        <Title data-onboarding-tour-id="welcome" order={4}>
          A simple example of the Onboarding Tour component
        </Title>
        <Text data-onboarding-tour-id="subtitle">👉 New amazing Mantine extension component</Text>

        <Center>
          <Button data-onboarding-tour-id="button-see-all">
            See all testimonials
          </Button>
        </Center>

        <Group justify="center">
          <Testimonials testimonial={0} />
          <Testimonials data-onboarding-tour-id="testimonial-2" testimonial={1} />
        </Group>
      </Stack>
    </OnboardingTour>
  );
}
`,language:"tsx"}],controls:[{prop:"withSkipButton",type:"boolean",initialValue:!0,libraryValue:!0},{prop:"withPrevButton",type:"boolean",initialValue:!0,libraryValue:!0},{prop:"withNextButton",type:"boolean",initialValue:!0,libraryValue:!0},{prop:"withStepper",type:"boolean",initialValue:!0,libraryValue:!0},{prop:"withStepCounter",type:"boolean",initialValue:!1,libraryValue:!1},{prop:"withKeyboardNavigation",type:"boolean",initialValue:!0,libraryValue:!0},{prop:"closeOnEscape",type:"boolean",initialValue:!0,libraryValue:!0},{prop:"closeOnOverlayClick",type:"boolean",initialValue:!1,libraryValue:!1},{prop:"header",type:"string",initialValue:"",libraryValue:""},{prop:"footer",type:"string",initialValue:"",libraryValue:""},{prop:"nextStepNavigation",type:"string",initialValue:"Next",libraryValue:"Next"},{prop:"endStepNavigation",type:"string",initialValue:"Finish",libraryValue:"Finish"},{prop:"prevStepNavigation",type:"string",initialValue:"Previous",libraryValue:"Previous"},{prop:"skipNavigation",type:"string",initialValue:"Skip",libraryValue:"Skip"},{prop:"cutoutPadding",type:"number",initialValue:8,libraryValue:8,min:0,max:32,step:1},{prop:"cutoutRadius",type:"number",initialValue:8,libraryValue:8,min:0,max:9999,step:1}]};var fo=a.i(88661);let fp={type:"code",component:function(){let[a,{open:c,close:d}]=(0,er.f)(!1);return(0,b.jsx)(en.f,{tour:[{id:"avatar",title:"Your Profile",content:"Click on your avatar to access profile settings.",cutoutPadding:4,cutoutRadius:9999},{id:"settings",title:"Settings",content:"This icon button uses a circular cutout too.",cutoutPadding:4,cutoutRadius:9999},{id:"notifications",title:"Notifications",content:"This step uses the default rectangular cutout."},{id:"action",title:"Get Started",content:"This button uses a pill-shaped cutout with a larger radius.",cutoutPadding:6,cutoutRadius:24}],started:a,onOnboardingTourEnd:d,onOnboardingTourSkip:d,maw:350,children:(0,b.jsxs)(eq.f,{justify:"center",align:"center",children:[(0,b.jsx)(d6.f,{size:"md",radius:256,variant:"gradient",onClick:c,children:"Start the Tour"}),(0,b.jsx)(ep.f,{my:16,w:"100%"}),(0,b.jsxs)(ce.f,{justify:"center",gap:"xl",children:[(0,b.jsx)(fo.f,{"data-onboarding-tour-id":"avatar",src:"https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-1.png",radius:"xl",size:"lg"}),(0,b.jsx)(fj.f,{"data-onboarding-tour-id":"settings",variant:"light",radius:"xl",size:"xl",children:(0,b.jsx)(fl,{size:24})}),(0,b.jsx)(fj.f,{"data-onboarding-tour-id":"notifications",variant:"light",size:"xl",children:(0,b.jsx)(fk,{size:24})})]}),(0,b.jsxs)(W.f,{size:"sm",c:"dimmed",ta:"center",maw:300,children:["The avatar and settings icon use ",(0,b.jsx)("b",{children:"cutoutRadius: 9999"})," for a circular cutout. The notification icon uses the default rectangular cutout."]}),(0,b.jsx)(d6.f,{"data-onboarding-tour-id":"action",radius:"xl",size:"md",children:"Get Started"})]})})},defaultExpanded:!1,code:[{fileName:"Demo.tsx",code:`
import {
  OnboardingTour,
  type OnboardingTourStep,
} from '@gfazioli/mantine-onboarding-tour';
import { Avatar, Button, Divider, Group, Stack, Text, ThemeIcon } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconBell, IconSettings } from '@tabler/icons-react';

function Demo() {
  const [started, { open, close }] = useDisclosure(false);

  const onboardingSteps: OnboardingTourStep[] = [
    {
      id: 'avatar',
      title: 'Your Profile',
      content: 'Click on your avatar to access profile settings.',
      // Circular cutout for round elements
      cutoutPadding: 4,
      cutoutRadius: 9999,
    },
    {
      id: 'settings',
      title: 'Settings',
      content: 'This icon button uses a circular cutout too.',
      cutoutPadding: 4,
      cutoutRadius: 9999,
    },
    {
      id: 'notifications',
      title: 'Notifications',
      content: 'This step uses the default rectangular cutout.',
      // Uses tour-level defaults (cutoutPadding: 8, cutoutRadius: 8)
    },
    {
      id: 'action',
      title: 'Get Started',
      content: 'This button uses a pill-shaped cutout with a larger radius.',
      cutoutPadding: 6,
      cutoutRadius: 24,
    },
  ];

  return (
    <OnboardingTour
      tour={onboardingSteps}
      started={started}
      onOnboardingTourEnd={close}
      onOnboardingTourSkip={close}
      maw={350}
    >
      <Stack justify="center" align="center">
        <Button size="md" radius={256} variant="gradient" onClick={open}>
          Start the Tour
        </Button>

        <Divider my={16} w="100%" />

        <Group justify="center" gap="xl">
          <Avatar
            data-onboarding-tour-id="avatar"
            src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-1.png"
            radius="xl"
            size="lg"
          />

          <ThemeIcon
            data-onboarding-tour-id="settings"
            variant="light"
            radius="xl"
            size="xl"
          >
            <IconSettings size={24} />
          </ThemeIcon>

          <ThemeIcon
            data-onboarding-tour-id="notifications"
            variant="light"
            size="xl"
          >
            <IconBell size={24} />
          </ThemeIcon>
        </Group>

        <Button data-onboarding-tour-id="action" radius="xl" size="md">
          Get Started
        </Button>
      </Stack>
    </OnboardingTour>
  );
}
`,language:"tsx"}]},fq={type:"code",component:function(){let[a,{open:c,close:d}]=(0,er.f)(!1);return(0,b.jsx)(en.f,{tour:[{id:"step-1",title:"Step-1",content:"Description of the Step 1",price:12},{id:"step-2",title:"Step-2",content:"Description of the Step 2"},{id:"step-3",title:"Step-3",content:"Description of the Step 3",price:32}],started:a,onOnboardingTourEnd:d,onOnboardingTourSkip:d,footer:a=>a.currentStep?.price?(0,b.jsx)(eo.f,{children:(0,b.jsxs)(ce.f,{gap:4,children:[(0,b.jsx)(W.f,{size:"xs",children:"Price:"}),(0,b.jsxs)(dQ.f,{color:"orange",children:["$",a.currentStep?.price]})]})}):(0,b.jsx)(ce.f,{grow:!0,children:(0,b.jsx)(dQ.f,{color:"green",children:"Included in all plans"})}),maw:400,children:(0,b.jsxs)(eq.f,{justify:"center",align:"center",children:[(0,b.jsx)(d6.f,{size:"md",radius:256,variant:"gradient",onClick:c,children:"👉 Click here to Start the Tour 👈"}),(0,b.jsx)(ep.f,{my:32}),(0,b.jsxs)(eq.f,{w:200,gap:32,children:[(0,b.jsx)(d6.f,{"data-onboarding-tour-id":"step-1",onClick:c,children:"Step 1"}),(0,b.jsx)(d6.f,{"data-onboarding-tour-id":"step-2",onClick:c,children:"Step 2"}),(0,b.jsx)(d6.f,{"data-onboarding-tour-id":"step-3",onClick:c,children:"Step 3"})]})]})})},defaultExpanded:!1,code:[{fileName:"Demo.tsx",code:`
import {
  OnboardingTour,
  OnboardingTourController,
  OnboardingTourStep,
} from '@gfazioli/mantine-onboarding-tour';
import { Badge, Button, Center, Code, Divider, Group, Stack, Text, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';

function Demo() {
  const [started, { open, close }] = useDisclosure(false);

  const onboardingSteps: OnboardingTourStep<{ price?: number }>[] = [
    {
      id: 'step-1',
      title: 'Step-1',
      content: 'Description of the Step 1',
      price: 12,
    },
    {
      id: 'step-2',
      title: 'Step-2',
      content: 'Description of the Step 2',
    },
    {
      id: 'step-3',
      title: 'Step-3',
      content: 'Description of the Step 3',
      price: 32,
    },
  ];

  return (
    <OnboardingTour
      tour={onboardingSteps}
      started={started}
      onOnboardingTourEnd={close}
      onOnboardingTourSkip={close}
      footer={(onboardingTour: OnboardingTourController) => {
        if (onboardingTour.currentStep?.price) {
          return (
            <Center>
              <Group gap={4}>
                <Text size="xs">Price:</Text>
                <Badge color="orange">$\{onboardingTour.currentStep?.price}</Badge>
              </Group>
            </Center>
          );
        }
        return (
          <Group grow>
            <Badge color="green">Included in all plans</Badge>
          </Group>
        );
      }}
      maw={400}
    >
      <Stack justify="center" align="center">
        <Button size="md" radius={256} variant="gradient" onClick={open}>
          👉 Click here to Start the Tour 👈
        </Button>

        <Divider my={32} />

        <Stack w={200} gap={32}>
          <Button data-onboarding-tour-id="step-1" onClick={open}>
            Step 1
          </Button>
          <Button data-onboarding-tour-id="step-2" onClick={open}>
            Step 2
          </Button>
          <Button data-onboarding-tour-id="step-3" onClick={open}>
            Step 3
          </Button>
        </Stack>
      </Stack>
    </OnboardingTour>
  );
}
`,language:"tsx"}]};var fr={root:"m_2ce0de02"};let fs=(0,i.f)((a,{radius:b})=>({root:{"--bi-radius":void 0===b?void 0:(0,m.V)(b)}})),ft=(0,P.f)(a=>{let c=(0,p.f)("BackgroundImage",null,a),{classNames:d,className:e,style:f,styles:g,unstyled:i,vars:j,radius:k,src:l,variant:m,attributes:n,...o}=c,r=(0,q.f)({name:"BackgroundImage",props:c,classes:fr,className:e,style:f,classNames:d,styles:g,unstyled:i,attributes:n,vars:j,varsResolver:fs});return(0,b.jsx)(h.f,{variant:m,...r("root",{style:{backgroundImage:`url(${l})`}}),...o})});ft.classes=fr,ft.varsResolver=fs,ft.displayName="@mantine/core/BackgroundImage";var fu=a.i(33573);let fv={type:"code",component:function(){let[a,{open:c,close:d}]=(0,er.f)(!1),e=[{id:"step-1",title:"Step-1",content:"Description of the Step 1",image:"https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/images/bg-1.png"},{id:"step-2",title:"Step-2",content:"Description of the Step 2",freeTrialBadge:(0,b.jsx)(eo.f,{children:(0,b.jsx)(dQ.f,{color:"lime",children:"Free trial available"})}),image:"https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/images/bg-2.png"},{id:"step-3",title:"Step-3",content:"Description of the Step 3",image:"https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/images/bg-3.png"}];return(0,b.jsx)(en.f,{tour:e,started:a,onOnboardingTourEnd:d,onOnboardingTourSkip:d,title:()=>null,content:a=>{let{currentStepIndex:c,tour:d,nextStep:e,endTour:f}=a;if(void 0===c)return null;let{title:g,content:h,image:i,freeTrialBadge:j}=a.currentStep;return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(ft,{src:i,radius:"8px 8px 0 0",children:(0,b.jsx)(eq.f,{w:200,m:24,mb:24,children:(0,b.jsx)(a3.f,{c:"black",order:2,style:{textShadow:"1px 0 0 white, 0 1px 0 white, -1px 0 0 white, 0 -1px 0 white"},children:g})})}),(0,b.jsxs)(ce.f,{justify:"space-between",mx:16,children:[(0,b.jsx)(fu.f,{count:d.length,value:c+1,onChange:b=>a.setCurrentStepIndex(b-1)}),(0,b.jsx)(at.f,{size:"xs",onClick:f,children:"Skip"})]}),(0,b.jsxs)(eq.f,{mx:16,children:[(0,b.jsx)(ce.f,{justify:"right"}),(0,b.jsx)(W.f,{children:h}),(0,b.jsx)(d6.f,{size:"xs",onClick:e,children:"Next"})]}),j]})},withStepper:!1,withSkipButton:!1,withPrevButton:!1,withNextButton:!1,focusRevealProps:{popoverProps:{arrowSize:20,position:"right",styles:{dropdown:{padding:0}}}},maw:400,children:(0,b.jsxs)(eq.f,{justify:"center",align:"center",children:[(0,b.jsx)(d6.f,{size:"md",radius:256,variant:"gradient",onClick:c,children:"👉 Click here to Start the Tour 👈"}),(0,b.jsx)(ep.f,{my:32}),(0,b.jsxs)(eq.f,{w:200,gap:32,children:[(0,b.jsx)(d6.f,{"data-onboarding-tour-id":"step-1",children:"Title"}),(0,b.jsx)(d6.f,{"data-onboarding-tour-id":"step-2",children:"Description"}),(0,b.jsx)(d6.f,{"data-onboarding-tour-id":"step-3",children:"Content"})]})]})})},defaultExpanded:!1,code:[{fileName:"Demo.tsx",code:`
import {
  OnboardingTour,
  type OnboardingTourFocusRevealProps,
  type OnboardingTourStep,
} from '@gfazioli/mantine-onboarding-tour';
import { Badge, Button, Center, Code, Divider, Stack, Text, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';

/** Your custom popover content */
import { customPopoverContent } from './customPopoverContent';

function Demo() {
  const [started, { open, close }] = useDisclosure(false);

  const onboardingSteps: OnboardingTourStep[] = [
    {
      id: 'step-1',
      title: 'Step-1',
      content: 'Description of the Step 1',
      image: 'https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/images/bg-1.png',
    },
    {
      id: 'step-2',
      title: 'Step-2',
      content: 'Description of the Step 2',
      freeTrialBadge: (
        <Center>
          <Badge color="lime">Free trial available</Badge>
        </Center>
      ),
      image: 'https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/images/bg-2.png',
    },
    {
      id: 'step-3',
      title: 'Step-3',
      content: 'Description of the Step 3',
      image: 'https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/images/bg-3.png',
    },
  ];  

  /** Since we are using the FocusReveal component, here we can interact and set all its props. */
  const focusRevealProps: OnboardingTourFocusRevealProps = {
    popoverProps: {
      arrowSize: 20,
      position: 'right',
      styles: {
        dropdown: {
          padding: 0,
        },
      },
    },
  };

  return (
    <OnboardingTour
      tour={onboardingSteps}
      started={started}
      onOnboardingTourEnd={close}
      onOnboardingTourSkip={close}
      title={() => null}
      content={customPopoverContent}
      withStepper={false}
      withSkipButton={false}
      withPrevButton={false}
      withNextButton={false}
      focusRevealProps={focusRevealProps}
      maw={400}
    >
      <Stack justify="center" align="center">
        <Button size="md" radius={256} variant="gradient" onClick={open}>
          👉 Click here to Start the Tour 👈
        </Button>

        <Divider my={32} />

        <Stack w={200} gap={32}>
          <Button data-onboarding-tour-id="step-1">Title</Button>
          <Button data-onboarding-tour-id="step-2">Description</Button>
          <Button data-onboarding-tour-id="step-3">Content</Button>
        </Stack>
      </Stack>
    </OnboardingTour>
  );
}
`,language:"tsx"},{fileName:"customPopoverContent.tsx",code:`
import type {
  OnboardingTourController,
  OnboardingTourStep,
} from '@gfazioli/mantine-onboarding-tour';
import {
  Anchor,
  BackgroundImage,
  Button,
  Group,
  Rating,
  Stack,
  Text,
  Title,
} from '@mantine/core';

/**
 * You can use this function to customize the content of the popover.
 * As you can see you have the maximum access to the controller.
 */
export const customPopoverContent = (controller: OnboardingTourController) => {
  const { currentStepIndex, tour, nextStep, endTour } = controller;

  if (currentStepIndex === undefined) {
    return null;
  }

    const { title, content, image, freeTrialBadge } = controller.currentStep as OnboardingTourStep;

    return (
      <>
        <BackgroundImage src={image} radius="8px 8px 0 0">
          <Stack w={200} m={24} mb={24}>
            <Title
              c="black"
              order={2}
              style={{
                textShadow: '1px 0 0 white, 0 1px 0 white, -1px 0 0 white, 0 -1px 0 white',
              }}
            >
              {title as string}
            </Title>
          </Stack>
        </BackgroundImage>

        <Group justify="space-between" mx={16}>
          <Rating
            count={tour.length}
            value={currentStepIndex + 1}
            onChange={(value) => controller.setCurrentStepIndex(value - 1)}
          />
          <Anchor size="xs" onClick={endTour}>
            Skip
          </Anchor>
        </Group>
        <Stack mx={16}>
          <Group justify="right"></Group>
          <Text>{content as string}</Text>
          <Button size="xs" onClick={nextStep}>
            Next
          </Button>
        </Stack>
        {freeTrialBadge}
      </>
    );
};
`,language:"tsx"}]},fw={type:"code",component:function(){let[a,{open:c,close:d}]=(0,er.f)(!1),e=[{id:"step-1",title:"Step-1",content:"Content of the Step 1"},{id:"step-2",title:"Step-2",content:"Content of the Step 2",freeTrialBadge:(0,b.jsx)(eo.f,{children:(0,b.jsx)(dQ.f,{color:"lime",children:"Free trial available"})})},{id:"step-3",title:"Step-3",content:"Content of the Step 3"}];return(0,b.jsx)(en.f,{tour:e,focusRevealProps:{popoverProps:{position:"top"}},started:a,onOnboardingTourEnd:d,onOnboardingTourSkip:d,stepper:a=>(0,b.jsx)(eo.f,{children:(0,b.jsx)(fu.f,{count:a.tour.length,value:(a.currentStepIndex??0)+1,onChange:b=>a.setCurrentStepIndex(b-1)})}),maw:400,children:(0,b.jsxs)(eq.f,{justify:"center",align:"center",children:[(0,b.jsx)(d6.f,{size:"md",radius:256,variant:"gradient",onClick:c,children:"👉 Click here to Start the Tour 👈"}),(0,b.jsx)(ep.f,{my:32}),(0,b.jsxs)(ce.f,{children:[(0,b.jsx)(d6.f,{"data-onboarding-tour-id":"step-1",onClick:c,children:"Step 1"}),(0,b.jsx)(d6.f,{"data-onboarding-tour-id":"step-2",onClick:c,children:"Step 2"}),(0,b.jsx)(d6.f,{"data-onboarding-tour-id":"step-3",onClick:c,children:"Step 3"})]})]})})},defaultExpanded:!1,code:[{fileName:"Demo.tsx",code:`
import {
  OnboardingTour,
  type OnboardingTourController,
  type OnboardingTourFocusRevealProps,
  type OnboardingTourStep,
} from '@gfazioli/mantine-onboarding-tour';
import { Badge, Button, Center, Divider, Group, Rating, Stack } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';

function Demo() {
  const [started, { open, close }] = useDisclosure(false);

  const focusRevealProps: OnboardingTourFocusRevealProps = {
    popoverProps: {
      position: 'top',
    },
  };

  const onboardingSteps: OnboardingTourStep[] = [
    {
      id: 'step-1',
      title: 'Step-1',
      content: 'Content of the Step 1',
    },
    {
      id: 'step-2',
      title: 'Step-2',
      content: 'Content of the Step 2',
      freeTrialBadge: (
        <Center>
          <Badge color="lime">Free trial available</Badge>
        </Center>
      ),
    },
    {
      id: 'step-3',
      title: 'Step-3',
      content: 'Content of the Step 3',
    },
  ];

  const customStepper = (tourController: OnboardingTourController) => (
    <Center>
      <Rating
        count={tourController.tour.length}
        value={(tourController.currentStepIndex ?? 0) + 1}
        onChange={(value) => tourController.setCurrentStepIndex(value - 1)}
      />
    </Center>
  );

  return (
    <OnboardingTour
      tour={onboardingSteps}
      focusRevealProps={focusRevealProps}
      started={started}
      onOnboardingTourEnd={close}
      onOnboardingTourSkip={close}
      stepper={customStepper}
      maw={400}
    >
      <Stack justify="center" align="center">
        <Button size="md" radius={256} variant="gradient" onClick={open}>
          👉 Click here to Start the Tour 👈
        </Button>

        <Divider my={32} />

        <Group>
          <Button data-onboarding-tour-id="step-1" onClick={open}>
            Step 1
          </Button>
          <Button data-onboarding-tour-id="step-2" onClick={open}>
            Step 2
          </Button>
          <Button data-onboarding-tour-id="step-3" onClick={open}>
            Step 3
          </Button>
        </Group>
      </Stack>
    </OnboardingTour>
  );
}
`,language:"tsx"}]},fx={type:"code",component:function(){let[a,{open:c,close:d}]=(0,er.f)(!1),e=[{id:"step-1",title:"Step-1",content:"Content of the Step 1"},{id:"step-2",title:"Step-2",content:"Content of the Step 2",myCustomInfo:(0,b.jsx)(dQ.f,{children:"Free trial available"})},{id:"step-3",title:"Step-3",content:"Content of the Step 3"}];return(0,b.jsx)(en.f,{tour:e,started:a,onOnboardingTourEnd:d,onOnboardingTourSkip:d,title:"The Title for all steps",maw:400,children:(0,b.jsxs)(eq.f,{justify:"center",align:"center",children:[(0,b.jsx)(d6.f,{size:"md",radius:256,variant:"gradient",onClick:c,children:"👉 Click here to Start the Tour 👈"}),(0,b.jsx)(ep.f,{my:32}),(0,b.jsxs)(eq.f,{w:200,gap:32,children:[(0,b.jsx)(d6.f,{"data-onboarding-tour-id":"step-1",onClick:c,children:"Step 1"}),(0,b.jsx)(d6.f,{"data-onboarding-tour-id":"step-2",onClick:c,children:"Step 2"}),(0,b.jsx)(d6.f,{"data-onboarding-tour-id":"step-3",onClick:c,children:"Step 3"})]})]})})},defaultExpanded:!1,code:[{fileName:"Demo.tsx",code:`
import { OnboardingTour, OnboardingTourStep } from '@gfazioli/mantine-onboarding-tour';
import { Badge, Button, Code, Divider, Stack, Text, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';

function Demo() {
  const [started, { open, close }] = useDisclosure(false);

  const onboardingSteps: OnboardingTourStep[] = [
    {
      id: 'step-1',
      title: 'Step-1',
      content: 'Content of the Step 1',
    },
    {
      id: 'step-2',
      title: 'Step-2',
      content: 'Content of the Step 2',
      myCustomInfo: <Badge>Free trial available</Badge>,
    },
    {
      id: 'step-3',
      title: 'Step-3',
      content: 'Content of the Step 3',
    },
  ];

  return (
    <OnboardingTour
      tour={onboardingSteps}
      started={started}
      onOnboardingTourEnd={close}
      onOnboardingTourSkip={close}
      title="The Title for all steps"
      maw={400}
    >
      <Stack justify="center" align="center">
        <Button size="md" radius={256} variant="gradient" onClick={open}>
          👉 Click here to Start the Tour 👈
        </Button>

        <Divider my={32} />

        <Stack w={200} gap={32}>
          <Button data-onboarding-tour-id="step-1" onClick={open}>
            Step 1
          </Button>
          <Button data-onboarding-tour-id="step-2" onClick={open}>
            Step 2
          </Button>
          <Button data-onboarding-tour-id="step-3" onClick={open}>
            Step 3
          </Button>
        </Stack>
      </Stack>
    </OnboardingTour>
  );
}
`,language:"tsx"}]},fy=(0,d.createContext)(null),fz={hiddenInputValuesSeparator:","},fA=(0,j.b)(a=>{let{value:c,defaultValue:d,onChange:e,size:f,wrapperProps:h,children:i,readOnly:j,name:k,hiddenInputValuesSeparator:l,hiddenInputProps:m,maxSelectedValues:n,disabled:o,...q}=(0,p.f)("CheckboxGroup",fz,a),[r,s]=(0,g.f)({value:c,defaultValue:d,finalValue:[],onChange:e}),t=r.join(l);return(0,b.jsx)(fy,{value:{value:r,onChange:a=>{let b=bJ(a)?a:a.currentTarget.value;if(j)return;let c=r.includes(b);!c&&n&&r.length>=n||s(c?r.filter(a=>a!==b):[...r,b])},size:f,isDisabled:a=>{if(o)return!0;if(!n)return!1;let b=r.includes(a),c=r.length>=n;return!b&&c}},children:(0,b.jsxs)(a_.Wrapper,{size:f,...h,...q,labelElement:"div",__staticSelector:"CheckboxGroup",children:[(0,b.jsx)(bK,{role:"group",children:i}),(0,b.jsx)("input",{type:"hidden",name:k,value:t,...m})]})})});fA.classes=a_.Wrapper.classes,fA.displayName="@mantine/core/CheckboxGroup";var fB={card:"m_26775b0a"};let fC=(0,d.createContext)(null),fD={withBorder:!0},fE=(0,i.f)((a,{radius:b})=>({card:{"--card-radius":(0,m.V)(b)}})),fF=(0,j.$)(a=>{let c=(0,p.f)("CheckboxCard",fD,a),{classNames:e,className:f,style:h,styles:i,unstyled:j,vars:k,checked:l,mod:m,withBorder:n,value:o,onClick:r,defaultChecked:s,onChange:t,indeterminate:u,attributes:v,...w}=c,x=(0,q.f)({name:"CheckboxCard",classes:fB,props:c,className:f,style:h,classNames:e,styles:i,unstyled:j,attributes:v,vars:k,varsResolver:fE,rootSelector:"card"}),y=(0,d.use)(fy),z="boolean"==typeof l?l:y?y.value.includes(o||""):void 0,[A,B]=(0,g.f)({value:z,defaultValue:s,finalValue:!1,onChange:t});return(0,b.jsx)(fC,{value:{checked:A,indeterminate:u},children:(0,b.jsx)(D.f,{mod:[{"with-border":n,checked:A,indeterminate:u},m],...x("card"),...w,role:"checkbox","aria-checked":u?"mixed":A,onClick:a=>{r?.(a),y?.onChange(o||""),B(!A)}})})});fF.displayName="@mantine/core/CheckboxCard",fF.classes=fB,fF.varsResolver=fE;var fG={indicator:"m_5e5256ee",icon:"m_1b1c543a","indicator--light":"m_193e54c8","indicator--outline":"m_76e20374"};let fH={icon:cd.m,variant:"filled",radius:"sm"},fI=(0,i.f)((a,{radius:b,color:c,size:d,iconColor:e,variant:f,autoContrast:g})=>{let h=(0,Q.f)({color:c||a.primaryColor,theme:a}),i=h.isThemeColor&&void 0===h.shade?`var(--mantine-color-${h.color}-outline)`:h.color,j="light"===f?a.variantColorResolver({color:c||a.primaryColor,theme:a,variant:"light",autoContrast:g}):void 0,n="outline"===f?i:j?j.color:(0,o.f)(c,a);return{indicator:{"--checkbox-size":(0,m.K)(d,"checkbox-size"),"--checkbox-radius":void 0===b?void 0:(0,m.V)(b),"--checkbox-color":n,"--checkbox-bg":j?.background,"--checkbox-icon-color":e?(0,o.f)(e,a):j?j.color:(0,k.f)(g,a)?(0,l.p)({color:c,theme:a,autoContrast:g}):void 0}}}),fJ=(0,j.$)(a=>{let c=(0,p.f)("CheckboxIndicator",fH,a),{classNames:e,className:f,style:g,styles:i,unstyled:j,vars:k,icon:l,indeterminate:m,radius:n,color:o,iconColor:r,autoContrast:s,checked:t,mod:u,variant:v,disabled:w,attributes:x,...y}=c,z=(0,q.f)({name:"CheckboxIndicator",classes:fG,props:c,className:f,style:g,classNames:e,styles:i,unstyled:j,attributes:x,vars:k,varsResolver:fI,rootSelector:"indicator"}),A=(0,d.use)(fC),B="boolean"==typeof m?m:A?.indeterminate,C="boolean"==typeof t||"boolean"==typeof m?t||m:A?.checked||A?.indeterminate||!1;return(0,b.jsx)(h.f,{...z("indicator",{variant:v}),variant:v,mod:[{checked:C,disabled:w},u],...y,children:(0,b.jsx)(l,{indeterminate:B,...z("icon")})})});fJ.displayName="@mantine/core/CheckboxIndicator",fJ.classes=fG,fJ.varsResolver=fI;var fK={root:"m_bf2d988c",inner:"m_26062bec",input:"m_26063560",icon:"m_bf295423","input--light":"m_595ab216","input--outline":"m_215c4542"};let fL={labelPosition:"right",icon:cd.m,withErrorStyles:!0,variant:"filled",radius:"sm"},fM=(0,i.f)((a,{radius:b,color:c,size:d,iconColor:e,variant:f,autoContrast:g})=>{let h=(0,Q.f)({color:c||a.primaryColor,theme:a}),i=h.isThemeColor&&void 0===h.shade?`var(--mantine-color-${h.color}-outline)`:h.color,j="light"===f?a.variantColorResolver({color:c||a.primaryColor,theme:a,variant:"light",autoContrast:g}):void 0,n="outline"===f?i:j?j.color:(0,o.f)(c,a);return{root:{"--checkbox-size":(0,m.K)(d,"checkbox-size"),"--checkbox-radius":void 0===b?void 0:(0,m.V)(b),"--checkbox-color":n,"--checkbox-bg":j?.background,"--checkbox-icon-color":e?(0,o.f)(e,a):j?j.color:(0,k.f)(g,a)?(0,l.p)({color:c,theme:a,autoContrast:g}):void 0}}}),fN=(0,j.$)(a=>{let c=(0,p.f)("Checkbox",fL,a),{classNames:e,className:g,style:i,styles:j,unstyled:k,vars:l,color:m,label:n,id:o,size:r,radius:s,wrapperProps:t,checked:u,labelPosition:v,description:w,error:x,disabled:y,variant:z,indeterminate:A,icon:B,rootRef:C,iconColor:D,onChange:E,autoContrast:F,mod:G,attributes:H,readOnly:I,onClick:J,withErrorStyles:K,ref:L,...M}=c,N=(0,d.useRef)(null),O=(0,d.use)(fy),P=r||O?.size,Q=(0,q.f)({name:"Checkbox",props:c,classes:fK,className:g,style:i,classNames:e,styles:j,unstyled:k,attributes:H,vars:l,varsResolver:fM}),{styleProps:R,rest:S}=(0,az.f)(M),T=(0,f.f)(o),U=[w?`${T}-description`:void 0,x&&"boolean"!=typeof x?`${T}-error`:void 0,S["aria-describedby"]].filter(Boolean).join(" ")||void 0,V={checked:O?.value.includes(S.value)??u,onChange:a=>{I||(O?.onChange("number"==typeof S.value?S.value:a),E?.(a))}},W=O?.isDisabled?.(S.value)??!1,X=y||W;return(0,d.useEffect)(()=>{N.current&&(N.current.indeterminate=A||!1,A?N.current.setAttribute("data-indeterminate","true"):N.current.removeAttribute("data-indeterminate"))},[A]),(0,b.jsx)(bI,{...Q("root"),__staticSelector:"Checkbox",__stylesApiProps:c,id:T,size:P,labelPosition:v,label:n,description:w,error:x,disabled:X,classNames:e,styles:j,unstyled:k,"data-checked":V.checked||u||void 0,variant:z,ref:C,mod:G,attributes:H,inert:S.inert,...R,...t,children:(0,b.jsxs)(h.f,{...Q("inner"),mod:{labelPosition:v},children:[(0,b.jsx)(h.f,{component:"input",id:T,ref:(0,bU.L)(N,L),mod:{error:!!x,"with-error-styles":K},...Q("input",{focusable:!0,variant:z}),...S,...V,"aria-describedby":U,disabled:X,inert:S.inert,type:"checkbox",readOnly:I,onClick:a=>{I&&void 0===V.checked&&a.preventDefault(),J?.(a)}}),(0,b.jsx)(B,{indeterminate:A,...Q("icon")})]})})});fN.classes={...fK,...bH},fN.varsResolver=fM,fN.displayName="@mantine/core/Checkbox",fN.Group=fA,fN.Indicator=fJ,fN.Card=fF;var fO={root:"m_f61ca620",input:"m_ccf8da4c",innerInput:"m_f2d85dd2",visibilityToggle:"m_b1072d44"};let fP={visibilityToggleIcon:function({reveal:a}){return(0,b.jsx)("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 256 256",style:{width:"var(--psi-icon-size)",height:"var(--psi-icon-size)"},children:a?(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("path",{fill:"none",d:"M0 0h256v256H0z"}),(0,b.jsx)("path",{fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"16",d:"M48 40l160 176M154.91 157.6a40 40 0 01-53.82-59.2M135.53 88.71a40 40 0 0132.3 35.53"}),(0,b.jsx)("path",{fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"16",d:"M208.61 169.1C230.41 149.58 240 128 240 128s-32-72-112-72a126 126 0 00-20.68 1.68M74 68.6C33.23 89.24 16 128 16 128s32 72 112 72a118.05 118.05 0 0054-12.6"})]}):(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)("path",{fill:"none",d:"M0 0h256v256H0z"}),(0,b.jsx)("path",{fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"16",d:"M128 56c-80 0-112 72-112 72s32 72 112 72 112-72 112-72-32-72-112-72z"}),(0,b.jsx)("circle",{cx:"128",cy:"128",r:"40",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"16"})]})})},visibilityToggleFocusable:!1,size:"sm"},fQ=(0,i.f)((a,{size:b})=>({root:{"--psi-icon-size":(0,m.K)(b,"psi-icon-size"),"--psi-button-size":(0,m.K)(b,"psi-button-size")}}));function fR(a){let c=(0,d.use)(aK);return(0,b.jsx)("input",{...a,"aria-describedby":c?.describedBy})}let fS=(0,j.$)(a=>{let c=(0,p.f)(["Input","InputWrapper","PasswordInput"],fP,a),{classNames:d,className:e,style:h,styles:i,unstyled:j,vars:k,required:l,error:m,success:n,leftSection:o,disabled:r,id:s,variant:t,inputContainer:u,description:v,label:w,size:x,errorProps:y,successProps:z,descriptionProps:A,labelProps:B,withAsterisk:C,inputWrapperOrder:D,wrapperProps:E,radius:F,rightSection:G,rightSectionWidth:H,rightSectionPointerEvents:I,leftSectionWidth:J,visible:K,defaultVisible:L,onVisibilityChange:M,visibilityToggleIcon:N,visibilityToggleButtonProps:O,visibilityToggleFocusable:P,rightSectionProps:Q,leftSectionProps:R,leftSectionPointerEvents:S,withErrorStyles:T,withSuccessStyles:U,loading:V,loadingPosition:W,loaderProps:X,mod:Y,attributes:Z,dir:$,..._}=c,aa=(0,f.f)(s),[ab,ac]=(0,g.f)({value:K,defaultValue:L,finalValue:!1,onChange:M}),ad=(0,q.f)({name:"PasswordInput",classes:fO,props:c,className:e,style:h,classNames:d,styles:i,unstyled:j,attributes:Z,vars:k,varsResolver:fQ}),{resolvedClassNames:ae,resolvedStyles:af}=(0,aC.f)({classNames:d,styles:i,props:c}),{styleProps:ag,rest:ah}=(0,az.f)(_),ai=y?.id||`${aa}-error`,aj=z?.id||`${aa}-success`,ak=A?.id||`${aa}-description`,al=(0,b.jsx)(bk.f,{...ad("visibilityToggle"),disabled:r,radius:F,"aria-pressed":ab,tabIndex:P?0:-1,"aria-label":"Toggle password visibility",...O,variant:O?.variant??"subtle",color:"gray",unstyled:j,onTouchEnd:a=>{a.preventDefault(),O?.onTouchEnd?.(a),ac(!ab)},onMouseDown:a=>{a.preventDefault(),O?.onMouseDown?.(a),ac(!ab)},onKeyDown:a=>{O?.onKeyDown?.(a),(" "===a.key||"Enter"===a.key)&&(a.preventDefault(),ac(!ab))},children:(0,b.jsx)(N,{reveal:ab})});return(0,b.jsx)(a_.Wrapper,{required:l,id:aa,label:w,error:m,success:n,description:v,size:x,classNames:ae,styles:af,__staticSelector:"PasswordInput",__stylesApiProps:c,unstyled:j,withAsterisk:C,inputWrapperOrder:D,inputContainer:u,variant:t,labelProps:{...B,htmlFor:aa},descriptionProps:{...A,id:ak},errorProps:{...y,id:ai},successProps:{...z,id:aj},mod:Y,attributes:Z,...ad("root"),...ag,...E,children:(0,b.jsx)(a_,{component:"div",dir:$,error:m,success:n,leftSection:o,size:x,classNames:{...ae,input:(0,av.f)(fO.input,ae?.input)},styles:af,radius:F,disabled:r,__staticSelector:"PasswordInput",__stylesApiProps:c,rightSectionWidth:H,rightSection:G??al,variant:t,unstyled:j,leftSectionWidth:J,rightSectionPointerEvents:I||"all",rightSectionProps:Q,leftSectionProps:R,leftSectionPointerEvents:S,loading:V,loadingPosition:W,loaderProps:X,withAria:!1,withErrorStyles:T,withSuccessStyles:U,attributes:Z,children:(0,b.jsx)(fR,{required:l,"data-invalid":!!m||void 0,"data-with-left-section":!!o||void 0,...ad("innerInput"),disabled:r,id:aa,dir:$,...ah,autoComplete:ah.autoComplete||"off",type:ab?"text":"password"})})})});fS.classes={...a1.classes,...fO},fS.varsResolver=fQ,fS.displayName="@mantine/core/PasswordInput";let fT=()=>(0,b.jsxs)(ew.f,{withBorder:!0,shadow:"md",p:30,radius:"md",children:[(0,b.jsx)(a2,{label:"Email",placeholder:"you@mantine.dev",required:!0}),(0,b.jsx)(fS,{label:"Password",placeholder:"Your password",required:!0,mt:"md"}),(0,b.jsxs)(ce.f,{justify:"space-between",mt:"lg",children:[(0,b.jsx)(fN,{label:"Remember me"}),(0,b.jsx)(at.f,{component:"button",size:"sm",children:"Forgot password?"})]}),(0,b.jsx)(d6.f,{fullWidth:!0,mt:"xl",children:"Sign in"})]}),fU={type:"code",component:function(){let[a,{open:c,close:d}]=(0,er.f)(!1),e=[{id:"step-1",title:(0,b.jsxs)(a3.f,{order:4,c:"lime",children:["Title in a ",(0,b.jsx)(bf,{children:"Title"})," component"]}),content:(0,b.jsxs)(W.f,{c:"red",children:["Content in a ",(0,b.jsx)(bf,{children:"Text"})," component with color red"]})},{id:"step-2",title:"Simple Title String",content:a=>(0,b.jsxs)(W.f,{children:["Content by using the function ",(0,b.jsx)(bf,{children:"(tourController: OnboardingTourController)"})," so we can get some more information such as the step: ",a.currentStepIndex]})},{id:"step-3",content:(0,b.jsx)(fT,{})}];return(0,b.jsx)(en.f,{tour:e,started:a,onOnboardingTourEnd:d,onOnboardingTourSkip:d,maw:400,children:(0,b.jsxs)(eq.f,{justify:"center",align:"center",children:[(0,b.jsx)(d6.f,{size:"md",radius:256,variant:"gradient",onClick:c,children:"👉 Click here to Start the Tour 👈"}),(0,b.jsx)(ep.f,{my:32}),(0,b.jsxs)(eq.f,{w:200,gap:32,children:[(0,b.jsx)(d6.f,{"data-onboarding-tour-id":"step-1",onClick:c,children:"Title"}),(0,b.jsx)(d6.f,{"data-onboarding-tour-id":"step-2",onClick:c,children:"Description"}),(0,b.jsx)(d6.f,{"data-onboarding-tour-id":"step-3",onClick:c,children:"Content"})]})]})})},defaultExpanded:!1,code:[{fileName:"Demo.tsx",code:`
import {
  OnboardingTour,
  OnboardingTourController,
  OnboardingTourStep,
} from '@gfazioli/mantine-onboarding-tour';
import { Button, Code, Divider, Stack, Text, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { LoginForm } from './LoginForm';

function Demo() {
  const [started, { open, close }] = useDisclosure(false);

  const onboardingSteps: OnboardingTourStep[] = [
    {
      id: 'step-1',
      title: (
        <Title order={4} c="lime">
          Title in a <Code>Title</Code> component
        </Title>
      ),
      content: (
        <Text c="red">
          Description in a <Code>Text</Code> component with color red
        </Text>
      ),
    },
    {
      id: 'step-2',
      title: 'Simple Title String',
      content: (tourController: OnboardingTourController) => (
        <Text>
          Description by using the function <Code>(tourController: OnboardingTourController)</Code> so we can get some more information such as the step: {tourController.currentStepIndex}
        </Text>
      ),
    },
    {
      id: 'step-3',
      content: <LoginForm />,
    },
  ];

  return (
    <OnboardingTour
      tour={onboardingSteps}
      started={started}
      onOnboardingTourEnd={close}
      onOnboardingTourSkip={close}
      maw={400}
    >
      <Stack justify="center" align="center">
        <Button size="md" radius={256} variant="gradient" onClick={open}>
          👉 Click here to Start the Tour 👈
        </Button>

        <Divider my={32} />

        <Stack w={200} gap={32}>
          <Button data-onboarding-tour-id="step-1" onClick={open}>
            Title
          </Button>
          <Button data-onboarding-tour-id="step-2" onClick={open}>
            Description
          </Button>
          <Button data-onboarding-tour-id="step-3" onClick={open}>
            Content
          </Button>
        </Stack>
      </Stack>
    </OnboardingTour>
  );
}
`,language:"tsx"}]},fV={type:"code",component:function(){let[a,{open:c,close:d}]=(0,er.f)(!1);return(0,b.jsx)(en.f,{tour:[{id:"step-1",title:"Step 1 Title",content:"Content for step 1",focusRevealProps:{popoverProps:{position:"top"}}},{id:"step-2",title:"Step 2 Title",content:"Content for step 2",focusRevealProps:a=>({overlayProps:{color:"#f00"},popoverProps:{position:"left-end"}})},{id:"step-3",title:"Step 3 Title",content:"Content for step 3",focusRevealProps:{popoverProps:{position:"right",shadow:"0 0 16px 8px rgba(0, 0, 255, 1)"}}}],started:a,onOnboardingTourEnd:d,onOnboardingTourSkip:d,maw:400,children:(0,b.jsxs)(eq.f,{justify:"center",align:"center",children:[(0,b.jsx)(d6.f,{size:"md",radius:256,variant:"gradient",onClick:c,children:"👉 Click here to Start the Tour 👈"}),(0,b.jsx)(ep.f,{my:32}),(0,b.jsxs)(eq.f,{w:200,gap:32,children:[(0,b.jsx)(d6.f,{"data-onboarding-tour-id":"step-1",onClick:c,children:"Title"}),(0,b.jsx)(d6.f,{"data-onboarding-tour-id":"step-2",onClick:c,children:"Description"}),(0,b.jsx)(d6.f,{"data-onboarding-tour-id":"step-3",onClick:c,children:"Content"})]})]})})},defaultExpanded:!1,code:[{fileName:"Demo.tsx",code:`
import {
  OnboardingTour,
  OnboardingTourController,
  OnboardingTourStep,
} from '@gfazioli/mantine-onboarding-tour';
import { Button, Code, Divider, Stack, Text, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';

function Demo() {
  const [started, { open, close }] = useDisclosure(false);

  const onboardingSteps: OnboardingTourStep[] = [
    {
      id: 'step-1',
      title: 'Step 1 Title',
      content: 'Content for step 1',
      focusRevealProps: {
        popoverProps: {
          position: 'top',
        },
      },
    },
    {
      id: 'step-2',
      title: 'Step 2 Title',
      content: 'Content for step 2',
      focusRevealProps: (tourController: OnboardingTourController) => {
        return {
          overlayProps: {
            color: '#f00',
          },
          popoverProps: {
            position: 'bottom',
          },
        };
      },
    },
    {
      id: 'step-3',
      title: 'Step 3 Title',
      content: 'Content for step 3',
      focusRevealProps: {
        popoverProps: {
          position: 'top',
          shadow: '0 0 16px 8px rgba(0, 0, 255, 1)',
        },
      },
    },
  ];

  return (
    <OnboardingTour
      tour={onboardingSteps}
      started={started}
      onOnboardingTourEnd={close}
      onOnboardingTourSkip={close}
      maw={400}
    >
      <Stack justify="center" align="center">
        <Button size="md" radius={256} variant="gradient" onClick={open}>
          👉 Click here to Start the Tour 👈
        </Button>

        <Divider my={32} />

        <Stack w={200} gap={32}>
          <Button data-onboarding-tour-id="step-1" onClick={open}>
            Title
          </Button>
          <Button data-onboarding-tour-id="step-2" onClick={open}>
            Description
          </Button>
          <Button data-onboarding-tour-id="step-3" onClick={open}>
            Content
          </Button>
        </Stack>
      </Stack>
    </OnboardingTour>
  );
}
`,language:"tsx"}]};function fW({open:a}){return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(en.f.Target,{id:"step-2",children:(0,b.jsx)(d6.f,{onClick:a,children:"Step 2"})}),(0,b.jsx)(en.f.Target,{id:"step-3",children:(0,b.jsx)(d6.f,{onClick:a,children:"Step 3"})})]})}let fX={type:"code",component:function(){let[a,{open:c,close:d}]=(0,er.f)(!1),e=[{id:"step-1",title:"Step-1",content:(0,b.jsx)(dQ.f,{color:"lime",children:"I'm a direct child of OnboardingTour"})},{id:"step-2",title:"Step-2",content:(0,b.jsx)(dQ.f,{color:"yellow",children:"I'm not a direct child of OnboardingTour"})},{id:"step-3",title:"Step-3",content:(0,b.jsx)(dQ.f,{color:"yellow",children:"I'm not a direct child of OnboardingTour"})}];return(0,b.jsx)(en.f,{tour:e,started:a,onOnboardingTourEnd:d,onOnboardingTourSkip:d,title:"The Title for all steps",withSkipButton:!1,maw:400,children:(0,b.jsxs)(eq.f,{justify:"center",align:"center",children:[(0,b.jsx)(d6.f,{size:"md",radius:256,variant:"gradient",onClick:c,children:"👉 Click here to Start the Tour 👈"}),(0,b.jsx)(ep.f,{my:32}),(0,b.jsxs)(eq.f,{w:200,gap:32,children:[(0,b.jsx)(d6.f,{"data-onboarding-tour-id":"step-1",onClick:c,children:"Step 1"}),(0,b.jsx)(fW,{open:c})]})]})})},defaultExpanded:!1,code:[{fileName:"Demo.tsx",code:`
import { OnboardingTour, type OnboardingTourStep } from '@gfazioli/mantine-onboarding-tour';
import { Badge, Button, Divider, Stack } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';

function AnotherComponent({ open }: { open: () => void }) {
  return (
    <>
      <OnboardingTour.Target id="step-2">
        <Button onClick={open}>Step 2</Button>
      </OnboardingTour.Target>
      <OnboardingTour.Target id="step-3">
        <Button onClick={open}>Step 3</Button>
      </OnboardingTour.Target>
    </>
  );
}

function Demo() {
  const [started, { open, close }] = useDisclosure(false);

  const onboardingSteps: OnboardingTourStep[] = [
    {
      id: 'step-1',
      title: 'Step-1',
      content: <Badge color="lime">I'm a direct child of OnboardingTour</Badge>,
    },
    {
      id: 'step-2',
      title: 'Step-2',
      content: <Badge color="yellow">I'm not a direct child of OnboardingTour</Badge>,
    },
    {
      id: 'step-3',
      title: 'Step-3',
      content: <Badge color="yellow">I'm not a direct child of OnboardingTour</Badge>,
    },
  ];

  return (
    <OnboardingTour
      tour={onboardingSteps}
      started={started}
      onOnboardingTourEnd={close}
      onOnboardingTourSkip={close}
      title="The Title for all steps"
      withSkipButton={false}
      maw={400}
    >
      <Stack justify="center" align="center">
        <Button size="md" radius={256} variant="gradient" onClick={open}>
          👉 Click here to Start the Tour 👈
        </Button>

        <Divider my={32} />
        <Stack w={200} gap={32}>
          <Button data-onboarding-tour-id="step-1" onClick={open}>
            Step 1
          </Button>
          <AnotherComponent open={open} />
        </Stack>
      </Stack>
    </OnboardingTour>
  );
}
`,language:"tsx"}]};function fY({open:a}){return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(en.f.Target,{id:"step-2",focusRevealProps:{popoverProps:{position:"top-end"}},children:(0,b.jsx)(d6.f,{onClick:a,children:"Step 2"})}),(0,b.jsx)(en.f.Target,{id:"step-3",focusRevealProps:a=>({popoverProps:{position:"right-end"},overlayProps:{blur:16}}),children:(0,b.jsx)(d6.f,{onClick:a,children:"Step 3"})})]})}let fZ={type:"code",component:function(){let[a,{open:c,close:d}]=(0,er.f)(!1),e=[{id:"step-1",title:"Step-1",content:(0,b.jsx)(dQ.f,{color:"lime",children:"I'm a direct child of OnboardingTour"})},{id:"step-2",title:"Step-2",content:(0,b.jsx)(dQ.f,{color:"yellow",children:"I'm not a direct child of OnboardingTour"})},{id:"step-3",title:"Step-3",content:(0,b.jsx)(dQ.f,{color:"yellow",children:"I'm not a direct child of OnboardingTour"})}];return(0,b.jsx)(en.f,{tour:e,started:a,onOnboardingTourEnd:d,onOnboardingTourSkip:d,title:"The Title for all steps",withSkipButton:!1,maw:400,children:(0,b.jsxs)(eq.f,{justify:"center",align:"center",children:[(0,b.jsx)(d6.f,{size:"md",radius:256,variant:"gradient",onClick:c,children:"👉 Click here to Start the Tour 👈"}),(0,b.jsx)(ep.f,{my:32}),(0,b.jsxs)(eq.f,{w:200,gap:32,children:[(0,b.jsx)(d6.f,{"data-onboarding-tour-id":"step-1",onClick:c,children:"Step 1"}),(0,b.jsx)(fY,{open:c})]})]})})},defaultExpanded:!1,code:[{fileName:"Demo.tsx",code:`
import { OnboardingTour, type OnboardingTourStep } from '@gfazioli/mantine-onboarding-tour';
import { Badge, Button, Divider, Stack } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';

function AnotherComponent({ open }: { open: () => void }) {
  return (
    <>
      <OnboardingTour.Target
        id="step-2"
        focusRevealProps={{ popoverProps: { position: 'top-end' } }}
      >
        <Button onClick={open}>Step 2</Button>
      </OnboardingTour.Target>
      <OnboardingTour.Target
        id="step-3"
        focusRevealProps={{ popoverProps: { position: 'right-end' }, overlayProps: { blur: 16 } }}
      >
        <Button onClick={open}>Step 3</Button>
      </OnboardingTour.Target>
    </>
  );
}

function Demo() {
  const [started, { open, close }] = useDisclosure(false);

  const onboardingSteps: OnboardingTourStep[] = [
    {
      id: 'step-1',
      title: 'Step-1',
      content: <Badge color="lime">I'm a direct child of OnboardingTour</Badge>,
    },
    {
      id: 'step-2',
      title: 'Step-2',
      content: <Badge color="yellow">I'm not a direct child of OnboardingTour</Badge>,
    },
    {
      id: 'step-3',
      title: 'Step-3',
      content: <Badge color="yellow">I'm not a direct child of OnboardingTour</Badge>,
    },
  ];

  return (
    <OnboardingTour
      tour={onboardingSteps}
      started={started}
      onOnboardingTourEnd={close}
      onOnboardingTourSkip={close}
      title="The Title for all steps"
      withSkipButton={false}
      maw={400}
    >
      <Stack justify="center" align="center">
        <Button size="md" radius={256} variant="gradient" onClick={open}>
          👉 Click here to Start the Tour 👈
        </Button>

        <Divider my={32} />
        <Stack w={200} gap={32}>
          <Button data-onboarding-tour-id="step-1" onClick={open}>
            Step 1
          </Button>
          <AnotherComponent open={open} />
        </Stack>
      </Stack>
    </OnboardingTour>
  );
}
`,language:"tsx"}]},f$={type:"code",component:function(){let[a,{open:c,close:d}]=(0,er.f)(!1);return(0,b.jsx)(en.f,{tour:[{id:"step-1",title:"Step-1",content:"Content of the Step 1"},{id:"step-2",title:"Step-2",content:"Content of the Step 2"},{id:"step-3",title:"Step-3",content:"Content of the Step 3"}],focusRevealProps:{popoverProps:{position:"top"}},started:a,onOnboardingTourEnd:d,onOnboardingTourSkip:d,title:a=>(0,b.jsx)(a3.f,{c:"blue",order:4,children:a.currentStep?.title}),content:a=>(0,b.jsx)(W.f,{c:"lime",size:"lg",children:a.currentStep?.content}),maw:400,children:(0,b.jsxs)(eq.f,{justify:"center",align:"center",children:[(0,b.jsx)(d6.f,{size:"md",radius:256,variant:"gradient",onClick:c,children:"👉 Click here to Start the Tour 👈"}),(0,b.jsx)(ep.f,{my:32}),(0,b.jsxs)(ce.f,{children:[(0,b.jsx)(d6.f,{"data-onboarding-tour-id":"step-1",onClick:c,children:"Step 1"}),(0,b.jsx)(d6.f,{"data-onboarding-tour-id":"step-2",onClick:c,children:"Step 2"}),(0,b.jsx)(d6.f,{"data-onboarding-tour-id":"step-3",onClick:c,children:"Step 3"})]})]})})},defaultExpanded:!1,code:[{fileName:"Demo.tsx",code:`
import {
  OnboardingTour,
  OnboardingTourController,
  OnboardingTourStep,
} from '@gfazioli/mantine-onboarding-tour';
import { Button, Code, Divider, Group, Stack, Text, Title } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';

function Demo() {
  const [started, { open, close }] = useDisclosure(false);

  const onboardingSteps: OnboardingTourStep[] = [
    {
      id: 'step-1',
      title: 'Step-1',
      content: 'Content of the Step 1',
    },
    {
      id: 'step-2',
      title: 'Step-2',
      content: 'Content of the Step 2',
    },
    {
      id: 'step-3',
      title: 'Step-3',
      content: 'Content of the Step 3',
    },
  ];

  return (
    <OnboardingTour
      tour={onboardingSteps}
      focusRevealProps={{
        popoverProps: {
          position: 'top',
        },
      }}
      started={started}
      onOnboardingTourEnd={close}
      onOnboardingTourSkip={close}
      title={(tourController: OnboardingTourController) => (
        <Title c="blue" order={4}>
          {tourController.currentStep?.title as string}
        </Title>
      )}
      content={(tourController: OnboardingTourController) => (
        <Text c="lime" size="lg">
          {tourController.currentStep?.content as string}
        </Text>
      )}
      maw={400}
    >
      <Stack justify="center" align="center">
        <Button size="md" radius={256} variant="gradient" onClick={open}>
          👉 Click here to Start the Tour 👈
        </Button>

        <Divider my={32} />

        <Group>
          <Button data-onboarding-tour-id="step-1" onClick={open}>
            Step 1
          </Button>
          <Button data-onboarding-tour-id="step-2" onClick={open}>
            Step 2
          </Button>
          <Button data-onboarding-tour-id="step-3" onClick={open}>
            Step 3
          </Button>
        </Group>
      </Stack>
    </OnboardingTour>
  );
}
`,language:"tsx"}]},f_=[{id:"search",title:"Search",content:"Find any page, setting or person from here."},{id:"notifications",title:"Notifications",content:"Mentions and replies land here."},{id:"profile",title:"Your profile",content:"Settings, theme and sign out."}],f0={type:"code",component:function(){let[a,c]=(0,d.useState)(!1),[e,f]=(0,d.useState)(!1);return(0,b.jsxs)(eq.f,{align:"center",gap:"xl",py:"xl",children:[(0,b.jsx)(en.f,{tour:f_,started:a,mode:"beacon",hideVisitedBeacons:e,onOnboardingTourEnd:()=>c(!1),children:(0,b.jsxs)(ce.f,{children:[(0,b.jsx)(a2,{"data-onboarding-tour-id":"search",placeholder:"Search",leftSection:(0,b.jsx)(a4.f,{size:16}),w:220}),(0,b.jsx)(bk.f,{"data-onboarding-tour-id":"notifications",variant:"default",size:"lg","aria-label":"Notifications",children:(0,b.jsx)(fk,{size:18})}),(0,b.jsx)(fo.f,{"data-onboarding-tour-id":"profile",radius:"xl",color:"violet",children:"GF"})]})}),(0,b.jsxs)(ce.f,{children:[(0,b.jsx)(d6.f,{variant:"light",onClick:()=>c(a=>!a),children:a?"Hide the beacons":"Show the beacons"}),(0,b.jsx)(bR,{label:"Hide visited beacons",checked:e,onChange:a=>f(a.currentTarget.checked)})]})]})},defaultExpanded:!1,code:[{fileName:"Demo.tsx",code:`
import { OnboardingTour, type OnboardingTourStep } from '@gfazioli/mantine-onboarding-tour';
import { ActionIcon, Avatar, Button, Group, Stack, Switch, TextInput } from '@mantine/core';
import { IconBell, IconSearch } from '@tabler/icons-react';
import { useState } from 'react';

const steps: OnboardingTourStep[] = [
  { id: 'search', title: 'Search', content: 'Find any page, setting or person from here.' },
  { id: 'notifications', title: 'Notifications', content: 'Mentions and replies land here.' },
  { id: 'profile', title: 'Your profile', content: 'Settings, theme and sign out.' },
];

function Demo() {
  const [started, setStarted] = useState(false);
  const [hideVisited, setHideVisited] = useState(false);

  return (
    <Stack align="center" gap="xl" py="xl">
      <OnboardingTour
        tour={steps}
        started={started}
        mode="beacon"
        hideVisitedBeacons={hideVisited}
        onOnboardingTourEnd={() => setStarted(false)}
      >
        <Group>
          <TextInput
            data-onboarding-tour-id="search"
            placeholder="Search"
            leftSection={<IconSearch size={16} />}
            w={220}
          />
          <ActionIcon
            data-onboarding-tour-id="notifications"
            variant="default"
            size="lg"
            aria-label="Notifications"
          >
            <IconBell size={18} />
          </ActionIcon>
          <Avatar data-onboarding-tour-id="profile" radius="xl" color="violet">
            GF
          </Avatar>
        </Group>
      </OnboardingTour>

      <Group>
        <Button variant="light" onClick={() => setStarted((value) => !value)}>
          {started ? 'Hide the beacons' : 'Show the beacons'}
        </Button>
        <Switch
          label="Hide visited beacons"
          checked={hideVisited}
          onChange={(event) => setHideVisited(event.currentTarget.checked)}
        />
      </Group>
    </Stack>
  );
}
`,language:"tsx"}]},f1=[{id:"inbox",title:"Inbox",content:"Skip the tour here and resume it later."},{id:"drafts",title:"Drafts",content:"The step lives in your own state."},{id:"sent",title:"Sent",content:"Store it anywhere: a server, localStorage, the URL."}],f2={type:"code",component:function(){let[a,c]=(0,d.useState)(!1),[e,f]=(0,d.useState)(0),[g,h]=(0,d.useState)(!1);return(0,b.jsxs)(eq.f,{align:"flex-start",children:[(0,b.jsx)(en.f,{tour:f1,started:a,step:e,onStepChange:f,onOnboardingTourEnd:()=>c(!1),onOnboardingTourComplete:()=>{h(!0),f(0)},children:(0,b.jsxs)(ce.f,{children:[(0,b.jsx)(dQ.f,{"data-onboarding-tour-id":"inbox",size:"lg",variant:"light",children:"Inbox"}),(0,b.jsx)(dQ.f,{"data-onboarding-tour-id":"drafts",size:"lg",variant:"light",color:"orange",children:"Drafts"}),(0,b.jsx)(dQ.f,{"data-onboarding-tour-id":"sent",size:"lg",variant:"light",color:"teal",children:"Sent"})]})}),(0,b.jsxs)(ce.f,{children:[(0,b.jsx)(d6.f,{onClick:()=>{h(!1),c(!0)},children:e>0?`Resume at step ${e+1}`:"Start the tour"}),(0,b.jsx)(d6.f,{variant:"default",disabled:a,onClick:()=>{h(!1),f(f1.length-1),c(!0)},children:"Start at the last step"})]}),(0,b.jsx)(W.f,{size:"sm",c:"dimmed",children:g?"Tour completed.":`Current step (your state): ${e+1}`})]})},defaultExpanded:!1,code:[{fileName:"Demo.tsx",code:`
import { OnboardingTour, type OnboardingTourStep } from '@gfazioli/mantine-onboarding-tour';
import { Badge, Button, Group, Stack, Text } from '@mantine/core';
import { useState } from 'react';

const steps: OnboardingTourStep[] = [
  { id: 'inbox', title: 'Inbox', content: 'Skip the tour here and resume it later.' },
  { id: 'drafts', title: 'Drafts', content: 'The step lives in your own state.' },
  { id: 'sent', title: 'Sent', content: 'Store it anywhere: a server, localStorage, the URL.' },
];

function Demo() {
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [finished, setFinished] = useState(false);

  return (
    <Stack align="flex-start">
      <OnboardingTour
        tour={steps}
        started={started}
        step={step}
        onStepChange={setStep}
        onOnboardingTourEnd={() => setStarted(false)}
        onOnboardingTourComplete={() => {
          setFinished(true);
          setStep(0);
        }}
      >
        <Group>
          <Badge data-onboarding-tour-id="inbox" size="lg" variant="light">
            Inbox
          </Badge>
          <Badge data-onboarding-tour-id="drafts" size="lg" variant="light" color="orange">
            Drafts
          </Badge>
          <Badge data-onboarding-tour-id="sent" size="lg" variant="light" color="teal">
            Sent
          </Badge>
        </Group>
      </OnboardingTour>

      <Group>
        <Button
          onClick={() => {
            setFinished(false);
            setStarted(true);
          }}
        >
          {step > 0 ? \`Resume at step $\{step + 1}\` : 'Start the tour'}
        </Button>
        <Button
          variant="default"
          disabled={started}
          onClick={() => {
            setFinished(false);
            setStep(steps.length - 1);
            setStarted(true);
          }}
        >
          Start at the last step
        </Button>
      </Group>
      <Text size="sm" c="dimmed">
        {finished ? 'Tour completed.' : \`Current step (your state): $\{step + 1}\`}
      </Text>
    </Stack>
  );
}
`,language:"tsx"}]},f3=(0,J.f)("outline","cloud","Cloud",[["path",{d:"M6.657 18c-2.572 0 -4.657 -2.007 -4.657 -4.483c0 -2.475 2.085 -4.482 4.657 -4.482c.393 -1.762 1.794 -3.2 3.675 -3.773c1.88 -.572 3.956 -.193 5.444 1c1.488 1.19 2.162 3.007 1.77 4.769h.99c1.913 0 3.464 1.56 3.464 3.486c0 1.927 -1.551 3.487 -3.465 3.487h-11.878",key:"svg-0"}]]),f4=(0,J.f)("outline","folder","Folder",[["path",{d:"M5 4h4l3 3h7a2 2 0 0 1 2 2v8a2 2 0 0 1 -2 2h-14a2 2 0 0 1 -2 -2v-11a2 2 0 0 1 2 -2",key:"svg-0"}]]),f5=(0,J.f)("outline","star","Star",[["path",{d:"M12 17.75l-6.172 3.245l1.179 -6.873l-5 -4.867l6.9 -1l3.086 -6.253l3.086 6.253l6.9 1l-5 4.867l1.179 6.873l-6.158 -3.245",key:"svg-0"}]]),f6={type:"code",component:function(){let[a,{open:c,close:e}]=(0,er.f)(!1),[f,g]=(0,d.useState)([]),h=a=>g(b=>[...b.slice(-5),a]);return(0,b.jsxs)(eq.f,{children:[(0,b.jsx)(en.f,{tour:[{id:"files",title:"Files",content:"Every step reports when it opens and closes."},{id:"starred",title:"Starred",content:"This step has its own callbacks too.",onStepOpen:()=>h('step "starred" says hello'),onStepClose:()=>h('step "starred" says goodbye')},{id:"cloud",title:"Cloud",content:"Close the tour: the last step closes as well."}],started:a,onOnboardingTourEnd:e,onStepOpen:a=>h(`onStepOpen(${a})`),onStepClose:a=>h(`onStepClose(${a})`),children:(0,b.jsxs)(ce.f,{children:[(0,b.jsx)(d6.f,{onClick:c,children:"Start the tour"}),(0,b.jsx)(fj.f,{"data-onboarding-tour-id":"files",variant:"light",size:"xl",children:(0,b.jsx)(f4,{})}),(0,b.jsx)(fj.f,{"data-onboarding-tour-id":"starred",variant:"light",size:"xl",color:"yellow",children:(0,b.jsx)(f5,{})}),(0,b.jsx)(fj.f,{"data-onboarding-tour-id":"cloud",variant:"light",size:"xl",color:"cyan",children:(0,b.jsx)(f3,{})})]})}),(0,b.jsx)(ew.f,{withBorder:!0,p:"xs",mih:150,children:(0,b.jsx)(bf,{block:!0,children:f.join("\n")||"Start the tour to see the callbacks"})})]})},defaultExpanded:!1,code:[{fileName:"Demo.tsx",code:`
import { OnboardingTour, type OnboardingTourStep } from '@gfazioli/mantine-onboarding-tour';
import { Button, Code, Group, Paper, Stack, ThemeIcon } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { IconCloud, IconFolder, IconStar } from '@tabler/icons-react';
import { useState } from 'react';

function Demo() {
  const [started, { open, close }] = useDisclosure(false);
  const [log, setLog] = useState<string[]>([]);
  const write = (line: string) => setLog((lines) => [...lines.slice(-5), line]);

  const steps: OnboardingTourStep[] = [
    { id: 'files', title: 'Files', content: 'Every step reports when it opens and closes.' },
    {
      id: 'starred',
      title: 'Starred',
      content: 'This step has its own callbacks too.',
      onStepOpen: () => write('step "starred" says hello'),
      onStepClose: () => write('step "starred" says goodbye'),
    },
    { id: 'cloud', title: 'Cloud', content: 'Close the tour: the last step closes as well.' },
  ];

  return (
    <Stack>
      <OnboardingTour
        tour={steps}
        started={started}
        onOnboardingTourEnd={close}
        onStepOpen={(index) => write(\`onStepOpen($\{index})\`)}
        onStepClose={(index) => write(\`onStepClose($\{index})\`)}
      >
        <Group>
          <Button onClick={open}>Start the tour</Button>
          <ThemeIcon data-onboarding-tour-id="files" variant="light" size="xl">
            <IconFolder />
          </ThemeIcon>
          <ThemeIcon data-onboarding-tour-id="starred" variant="light" size="xl" color="yellow">
            <IconStar />
          </ThemeIcon>
          <ThemeIcon data-onboarding-tour-id="cloud" variant="light" size="xl" color="cyan">
            <IconCloud />
          </ThemeIcon>
        </Group>
      </OnboardingTour>
      <Paper withBorder p="xs" mih={150}>
        <Code block>{log.join('\\n') || 'Start the tour to see the callbacks'}</Code>
      </Paper>
    </Stack>
  );
}
`,language:"tsx"}]},f7=[{id:"revenue",title:"Revenue",content:"The cutout and the popover glide to the next step."},{id:"orders",title:"Orders",content:"Same curve as Mantine core Tour."},{id:"summary",title:"Halfway",content:"A step with no target: the hole closes on its centre."},{id:"customers",title:"Customers",content:"And opens again on the next target."}],f8={type:"code",component:function(){let[a,{open:c,close:e}]=(0,er.f)(!1),[f,g]=(0,d.useState)(300);return(0,b.jsx)(en.f,{tour:f7,started:a,onOnboardingTourEnd:e,stepTransitionDuration:f,withStepper:!1,withStepCounter:!0,children:(0,b.jsxs)(eq.f,{children:[(0,b.jsxs)(ce.f,{justify:"space-between",children:[(0,b.jsx)(d6.f,{onClick:c,children:"Start the tour"}),(0,b.jsxs)(eq.f,{gap:4,w:220,children:[(0,b.jsxs)(W.f,{size:"xs",c:"dimmed",children:["stepTransitionDuration: ",f,"ms"]}),(0,b.jsx)(de,{min:0,max:1e3,step:50,value:f,onChange:g})]})]}),(0,b.jsxs)(bF.f,{cols:3,children:[(0,b.jsxs)(ew.f,{"data-onboarding-tour-id":"revenue",withBorder:!0,p:"md",children:[(0,b.jsx)(W.f,{size:"xs",c:"dimmed",children:"Revenue"}),(0,b.jsx)(W.f,{fw:700,children:"$48,210"})]}),(0,b.jsx)("div",{}),(0,b.jsxs)(ew.f,{"data-onboarding-tour-id":"orders",withBorder:!0,p:"md",children:[(0,b.jsx)(W.f,{size:"xs",c:"dimmed",children:"Orders"}),(0,b.jsx)(W.f,{fw:700,children:"1,284"})]})]}),(0,b.jsxs)(ew.f,{"data-onboarding-tour-id":"customers",withBorder:!0,p:"md",w:"50%",children:[(0,b.jsx)(W.f,{size:"xs",c:"dimmed",children:"Customers"}),(0,b.jsx)(W.f,{fw:700,children:"312 new this month"})]})]})})},defaultExpanded:!1,code:[{fileName:"Demo.tsx",code:`
import { OnboardingTour, type OnboardingTourStep } from '@gfazioli/mantine-onboarding-tour';
import { Button, Group, Paper, SimpleGrid, Slider, Stack, Text } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { useState } from 'react';

const steps: OnboardingTourStep[] = [
  { id: 'revenue', title: 'Revenue', content: 'The cutout and the popover glide to the next step.' },
  { id: 'orders', title: 'Orders', content: 'Same curve as Mantine core Tour.' },
  { id: 'summary', title: 'Halfway', content: 'A step with no target: the hole closes on its centre.' },
  { id: 'customers', title: 'Customers', content: 'And opens again on the next target.' },
];

function Demo() {
  const [started, { open, close }] = useDisclosure(false);
  const [duration, setDuration] = useState(300);

  return (
    <OnboardingTour
      tour={steps}
      started={started}
      onOnboardingTourEnd={close}
      stepTransitionDuration={duration}
      withStepper={false}
      withStepCounter
    >
      <Stack>
        <Group justify="space-between">
          <Button onClick={open}>Start the tour</Button>
          <Stack gap={4} w={220}>
            <Text size="xs" c="dimmed">
              stepTransitionDuration: {duration}ms
            </Text>
            <Slider min={0} max={1000} step={50} value={duration} onChange={setDuration} />
          </Stack>
        </Group>
        <SimpleGrid cols={3}>
          <Paper data-onboarding-tour-id="revenue" withBorder p="md">
            <Text size="xs" c="dimmed">Revenue</Text>
            <Text fw={700}>$48,210</Text>
          </Paper>
          <div />
          <Paper data-onboarding-tour-id="orders" withBorder p="md">
            <Text size="xs" c="dimmed">Orders</Text>
            <Text fw={700}>1,284</Text>
          </Paper>
        </SimpleGrid>
        <Paper data-onboarding-tour-id="customers" withBorder p="md" w="50%">
          <Text size="xs" c="dimmed">Customers</Text>
          <Text fw={700}>312 new this month</Text>
        </Paper>
      </Stack>
    </OnboardingTour>
  );
}
`,language:"tsx"}]},f9={type:"code",component:function(){let[a,{open:c,close:e}]=(0,er.f)(!1),[f,g]=(0,d.useState)(!1),h=(0,d.useRef)(null),i=(0,d.useRef)(void 0),j=[{id:"billing",title:"By selector",content:"This card is not a child of the tour: the step points at it by CSS selector.",target:"#target-demo-billing"},{id:"plan",title:"By ref",content:"And this one through a React ref.",target:h},{id:"report",title:"Mounted later",content:"The report renders a moment after the step opens: the tour waits for it.",target:"#target-demo-report",onStepOpen:()=>{i.current=setTimeout(()=>g(!0),800)},onStepClose:()=>clearTimeout(i.current)}];return(0,b.jsxs)(eq.f,{children:[(0,b.jsx)(en.f,{tour:j,started:a,onOnboardingTourEnd:()=>{e(),g(!1)},withStepper:!1,children:(0,b.jsx)(d6.f,{onClick:c,w:"fit-content",children:"Start the tour"})}),(0,b.jsxs)(ce.f,{grow:!0,align:"stretch",children:[(0,b.jsxs)(ew.f,{id:"target-demo-billing",withBorder:!0,p:"md",children:[(0,b.jsx)(W.f,{fw:600,children:"Billing"}),(0,b.jsx)(W.f,{size:"sm",c:"dimmed",children:"Visa ending in 4242"})]}),(0,b.jsxs)(ew.f,{ref:h,withBorder:!0,p:"md",children:[(0,b.jsx)(W.f,{fw:600,children:"Plan"}),(0,b.jsx)(W.f,{size:"sm",c:"dimmed",children:"Pro, billed yearly"})]}),f?(0,b.jsxs)(ew.f,{id:"target-demo-report",withBorder:!0,p:"md",children:[(0,b.jsx)(W.f,{fw:600,children:"Report"}),(0,b.jsx)(W.f,{size:"sm",c:"dimmed",children:"Ready"})]}):(0,b.jsx)(ew.f,{withBorder:!0,p:"md",style:{borderStyle:"dashed"},children:(0,b.jsx)(W.f,{size:"sm",c:"dimmed",children:"The report is not here yet"})})]})]})},defaultExpanded:!1,code:[{fileName:"Demo.tsx",code:`
import { OnboardingTour, type OnboardingTourStep } from '@gfazioli/mantine-onboarding-tour';
import { Button, Group, Paper, Stack, Text } from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { useRef, useState } from 'react';

function Demo() {
  const [started, { open, close }] = useDisclosure(false);
  const [showReport, setShowReport] = useState(false);
  const planRef = useRef<HTMLDivElement>(null);
  // The report mounts 800 ms after its step opens, unless the step closes first
  const reportTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const steps: OnboardingTourStep[] = [
    {
      id: 'billing',
      title: 'By selector',
      content: 'This card is not a child of the tour: the step points at it by CSS selector.',
      target: '#target-demo-billing',
    },
    {
      id: 'plan',
      title: 'By ref',
      content: 'And this one through a React ref.',
      target: planRef,
    },
    {
      id: 'report',
      title: 'Mounted later',
      content: 'The report renders a moment after the step opens: the tour waits for it.',
      target: '#target-demo-report',
      onStepOpen: () => {
        reportTimer.current = setTimeout(() => setShowReport(true), 800);
      },
      onStepClose: () => clearTimeout(reportTimer.current),
    },
  ];

  return (
    <Stack>
      <OnboardingTour
        tour={steps}
        started={started}
        onOnboardingTourEnd={() => {
          close();
          setShowReport(false);
        }}
        withStepper={false}
      >
        <Button onClick={open} w="fit-content">
          Start the tour
        </Button>
      </OnboardingTour>

      {/* Outside the OnboardingTour children */}
      <Group grow align="stretch">
        <Paper id="target-demo-billing" withBorder p="md">
          <Text fw={600}>Billing</Text>
          <Text size="sm" c="dimmed">Visa ending in 4242</Text>
        </Paper>
        <Paper ref={planRef} withBorder p="md">
          <Text fw={600}>Plan</Text>
          <Text size="sm" c="dimmed">Pro, billed yearly</Text>
        </Paper>
        {showReport ? (
          <Paper id="target-demo-report" withBorder p="md">
            <Text fw={600}>Report</Text>
            <Text size="sm" c="dimmed">Ready</Text>
          </Paper>
        ) : (
          <Paper withBorder p="md" style={{ borderStyle: 'dashed' }}>
            <Text size="sm" c="dimmed">The report is not here yet</Text>
          </Paper>
        )}
      </Group>
    </Stack>
  );
}
`,language:"tsx"}]},ga=()=>(0,b.jsx)(ek,{size:20,stroke:2.5,color:"var(--mantine-color-teal-6)","aria-label":"Supported"}),gb=()=>(0,b.jsx)(em,{size:18,stroke:2,color:"var(--mantine-color-red-6)","aria-label":"Not available"}),gc=({title:a,note:c})=>(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(W.f,{size:"sm",fw:500,children:a}),c&&(0,b.jsx)(W.f,{size:"xs",c:"dimmed",children:c})]});function gd(a){let c={a:"a",blockquote:"blockquote",code:"code",h2:"h2",h3:"h3",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...dE(),...a.components},{Demo:d}=c;return d||gf("Demo",!0),as||gf("Table",!1),as.Tbody||gf("Table.Tbody",!0),as.Td||gf("Table.Td",!0),as.Th||gf("Table.Th",!0),as.Thead||gf("Table.Thead",!0),as.Tr||gf("Table.Tr",!0),(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)(c.blockquote,{children:["\n",(0,b.jsxs)(c.p,{children:[(0,b.jsx)(c.strong,{children:"Upgrading from an older major version?"})," See the ",(0,b.jsx)(c.a,{href:"?t=migrations",children:"Upgrade guide"})," for breaking changes and step-by-step migration instructions."]}),"\n"]}),"\n",(0,b.jsx)(c.h2,{id:"installation",children:"Installation"}),"\n",(0,b.jsx)(ed,{packages:"@gfazioli/mantine-onboarding-tour"}),"\n",(0,b.jsx)(c.p,{children:"After installation import package styles at the root of your application:"}),"\n",(0,b.jsx)(c.pre,{children:(0,b.jsx)(c.code,{className:"language-tsx",children:"import '@gfazioli/mantine-onboarding-tour/styles.css';\n"})}),"\n",(0,b.jsxs)(c.p,{children:["You can import styles within a layer ",(0,b.jsx)(c.code,{children:"@layer mantine-onboarding-tour"})," by importing ",(0,b.jsx)(c.code,{children:"@gfazioli/mantine-onboarding-tour/styles.layer.css"})," file."]}),"\n",(0,b.jsx)(c.pre,{children:(0,b.jsx)(c.code,{className:"language-tsx",children:"import '@gfazioli/mantine-onboarding-tour/styles.layer.css';\n"})}),"\n",(0,b.jsx)(c.h2,{id:"comparison-with-mantine-core-tour",children:"Comparison with Mantine core Tour"}),"\n",(0,b.jsxs)(c.p,{children:["Since version 9.7, Mantine core ships a first-party ",(0,b.jsx)(c.a,{href:"https://mantine.dev/core/tour/",children:"Tour"})," component. The basics overlap — a spotlight overlay around each target, a step tooltip with Skip / Back / Next, keyboard navigation and focus management — but the two make different trade-offs."]}),"\n","\n","\n","\n",(0,b.jsxs)(as,{striped:!0,withTableBorder:!0,withColumnBorders:!0,verticalSpacing:"sm",my:"md",children:[(0,b.jsx)(as.Thead,{children:(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Th,{children:"Capability"}),(0,b.jsx)(as.Th,{ta:"center",w:140,children:"OnboardingTour"}),(0,b.jsx)(as.Th,{ta:"center",w:140,children:"Core Tour"})]})}),(0,b.jsxs)(as.Tbody,{children:[(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:(0,b.jsx)(gc,{title:"Typed step data and render functions",note:"OnboardingTourStep<T> carries your own typed fields, and header, title, content and footer can be functions of the tour controller"})}),(0,b.jsx)(as.Td,{ta:"center",children:(0,b.jsx)(ga,{})}),(0,b.jsx)(as.Td,{ta:"center",children:(0,b.jsx)(gb,{})})]}),(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:(0,b.jsx)(gc,{title:"Focus effects on the target",note:"11 focusedMode effects — pulse, glow in four colors, border, shake, rotate, scale, elastic, zoom — or none"})}),(0,b.jsx)(as.Td,{ta:"center",children:(0,b.jsx)(ga,{})}),(0,b.jsx)(as.Td,{ta:"center",children:(0,b.jsx)(gb,{})})]}),(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:(0,b.jsx)(gc,{title:"Backdrop blur",note:"overlayProps.blur (2px by default) besides color and opacity — core sets overlayColor"})}),(0,b.jsx)(as.Td,{ta:"center",children:(0,b.jsx)(ga,{})}),(0,b.jsx)(as.Td,{ta:"center",children:(0,b.jsx)(gb,{})})]}),(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:(0,b.jsx)(gc,{title:"Built-in stepper",note:"Clickable step dots under the content (withStepper), or your own via stepper — core shows a text counter"})}),(0,b.jsx)(as.Td,{ta:"center",children:(0,b.jsx)(ga,{})}),(0,b.jsx)(as.Td,{ta:"center",children:(0,b.jsx)(gb,{})})]}),(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:(0,b.jsx)(gc,{title:"Responsive popover placement",note:"position, offset, width and arrowSize accept breakpoint maps, e.g. bottom on mobile and left from sm"})}),(0,b.jsx)(as.Td,{ta:"center",children:(0,b.jsx)(ga,{})}),(0,b.jsx)(as.Td,{ta:"center",children:(0,b.jsx)(gb,{})})]}),(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:(0,b.jsx)(gc,{title:"Loop mode",note:"loop wraps from the last step to the first and back"})}),(0,b.jsx)(as.Td,{ta:"center",children:(0,b.jsx)(ga,{})}),(0,b.jsx)(as.Td,{ta:"center",children:(0,b.jsx)(gb,{})})]}),(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:(0,b.jsx)(gc,{title:"Completion and skip told apart",note:"onOnboardingTourComplete and onOnboardingTourSkip, plus onOnboardingTourEnd for both — core reports onClose either way"})}),(0,b.jsx)(as.Td,{ta:"center",children:(0,b.jsx)(ga,{})}),(0,b.jsx)(as.Td,{ta:"center",children:(0,b.jsx)(gb,{})})]}),(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:(0,b.jsx)(gc,{title:"Standalone highlight",note:"OnboardingTour.FocusReveal and FocusReveal.Group highlight and reveal elements outside a tour"})}),(0,b.jsx)(as.Td,{ta:"center",children:(0,b.jsx)(ga,{})}),(0,b.jsx)(as.Td,{ta:"center",children:(0,b.jsx)(gb,{})})]}),(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:(0,b.jsx)(gc,{title:"Steps without a target",note:"Both show them in the middle of the screen, for a welcome or a closing step"})}),(0,b.jsx)(as.Td,{ta:"center",children:(0,b.jsx)(ga,{})}),(0,b.jsx)(as.Td,{ta:"center",children:(0,b.jsx)(ga,{})})]}),(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:(0,b.jsx)(gc,{title:"Keyboard navigation",note:"Both: ← / → between steps, mirrored in right-to-left layouts"})}),(0,b.jsx)(as.Td,{ta:"center",children:(0,b.jsx)(ga,{})}),(0,b.jsx)(as.Td,{ta:"center",children:(0,b.jsx)(ga,{})})]}),(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:(0,b.jsx)(gc,{title:"Close on Escape or overlay click",note:"Both: closeOnEscape (on by default) and closeOnOverlayClick (off by default) — OnboardingTour leaves Escape to a menu or a combobox open inside the step"})}),(0,b.jsx)(as.Td,{ta:"center",children:(0,b.jsx)(ga,{})}),(0,b.jsx)(as.Td,{ta:"center",children:(0,b.jsx)(ga,{})})]}),(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:(0,b.jsx)(gc,{title:"Accessible step dialog",note:"Both: a dialog named by the step title, focus moved in and given back at the end, step counter announced, Tab kept inside the step — OnboardingTour includes the highlighted element in the cycle (trapFocus)"})}),(0,b.jsx)(as.Td,{ta:"center",children:(0,b.jsx)(ga,{})}),(0,b.jsx)(as.Td,{ta:"center",children:(0,b.jsx)(ga,{})})]}),(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:(0,b.jsx)(gc,{title:"Interactive target",note:"OnboardingTour leaves the highlighted element clickable (disableTargetInteraction blocks it) — core blocks it unless withOverlayInteraction"})}),(0,b.jsx)(as.Td,{ta:"center",children:(0,b.jsx)(ga,{})}),(0,b.jsx)(as.Td,{ta:"center",children:(0,b.jsx)(ga,{})})]}),(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:(0,b.jsx)(gc,{title:"Scroll the target into view",note:"OnboardingTour: eased scrolling inside any container (scrollableRef) that stops when the user scrolls — core: scrollIntoView when the target is not visible, or your scrollToHandler"})}),(0,b.jsx)(as.Td,{ta:"center",children:(0,b.jsx)(ga,{})}),(0,b.jsx)(as.Td,{ta:"center",children:(0,b.jsx)(ga,{})})]}),(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:(0,b.jsx)(gc,{title:"Spotlight padding and radius per step",note:"cutoutPadding / cutoutRadius here, spotlightPadding / spotlightRadius in core"})}),(0,b.jsx)(as.Td,{ta:"center",children:(0,b.jsx)(ga,{})}),(0,b.jsx)(as.Td,{ta:"center",children:(0,b.jsx)(ga,{})})]}),(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:(0,b.jsx)(gc,{title:"Target by selector or ref",note:"Both point a step at a CSS selector or a ref anywhere in the page and wait for one that mounts later — OnboardingTour gives up after targetTimeout and shows the step centered or skips it (targetFallback); it also matches data-onboarding-tour-id on its children and OnboardingTour.Target"})}),(0,b.jsx)(as.Td,{ta:"center",children:(0,b.jsx)(ga,{})}),(0,b.jsx)(as.Td,{ta:"center",children:(0,b.jsx)(ga,{})})]}),(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:(0,b.jsx)(gc,{title:"Beacon mode",note:'Both: mode="beacon" puts a pulsing beacon on every target, opened in any order — OnboardingTour also places each beacon (beaconPosition, beaconOffset), can hide the visited ones and reports when all were opened'})}),(0,b.jsx)(as.Td,{ta:"center",children:(0,b.jsx)(ga,{})}),(0,b.jsx)(as.Td,{ta:"center",children:(0,b.jsx)(ga,{})})]}),(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:(0,b.jsx)(gc,{title:"Controlled current step",note:"Both: step, defaultStep and onStepChange"})}),(0,b.jsx)(as.Td,{ta:"center",children:(0,b.jsx)(ga,{})}),(0,b.jsx)(as.Td,{ta:"center",children:(0,b.jsx)(ga,{})})]}),(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:(0,b.jsx)(gc,{title:"Per-step open and close callbacks",note:"Both: onStepOpen / onStepClose on the tour and on each step"})}),(0,b.jsx)(as.Td,{ta:"center",children:(0,b.jsx)(ga,{})}),(0,b.jsx)(as.Td,{ta:"center",children:(0,b.jsx)(ga,{})})]}),(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:(0,b.jsx)(gc,{title:"Animated move between steps",note:"Both: the spotlight and the popover glide to the next target on the same curve (stepTransitionDuration) — 300ms by default in core, opt-in in OnboardingTour, which always jumps with prefers-reduced-motion"})}),(0,b.jsx)(as.Td,{ta:"center",children:(0,b.jsx)(ga,{})}),(0,b.jsx)(as.Td,{ta:"center",children:(0,b.jsx)(ga,{})})]})]})]}),"\n",(0,b.jsxs)(c.p,{children:[(0,b.jsx)(c.strong,{children:"When to use which."})," Since version 4.2, ",(0,b.jsx)(c.code,{children:"OnboardingTour"})," does what the core ",(0,b.jsx)(c.code,{children:"Tour"})," does: targets by selector or ref, beacons, a controlled step, per-step callbacks, the animated move and the focus trap. Reach for the core ",(0,b.jsx)(c.code,{children:"Tour"})," when its defaults fit and you want no extra package. Reach for ",(0,b.jsx)(c.code,{children:"OnboardingTour"})," when the tour is part of the design — focus effects, a blurred backdrop, a stepper, popovers and beacons that move with the breakpoint — when steps carry their own typed data, when it loops, when you need to know whether the user finished or skipped, or when you want to highlight elements without a tour at all."]}),"\n",(0,b.jsx)(c.h2,{id:"example",children:"Example"}),"\n",(0,b.jsx)(c.p,{children:"Here is a full page example of an Onboarding Tour."}),"\n",(0,b.jsx)(d6.f,{component:"a",href:"demo",target:"_blank",rightSection:(0,b.jsx)(el,{style:{width:(0,_.t)(18),height:(0,_.t)(18)},stroke:1.5}),fullWidth:!0,justify:"space-between",h:50,px:20,radius:"md",children:(0,b.jsx)(c.p,{children:"Open Onboarding Tour example page"})}),"\n",(0,b.jsx)(c.h2,{id:"usage",children:"Usage"}),"\n",(0,b.jsxs)(c.p,{children:["The ",(0,b.jsx)(c.code,{children:"OnboardingTour"})," component allows to create onboarding experiences for your users."]}),"\n",(0,b.jsx)(d,{data:fn}),"\n",(0,b.jsx)(c.h2,{id:"video-tutorial",children:"Video tutorial"}),"\n",(0,b.jsx)(ej,{n:3,id:"qjm3s25DSXw",title:"Add a first-run tour to your app",summary:"Install OnboardingTour, describe a tour as a list of steps, light up your elements one at a time, restart the tour, and show a step counter with keyboard navigation.",version:"4.1.7",seconds:110,captionsBurnedIn:!0,published:"2026-11-14"}),"\n",(0,b.jsx)(c.h2,{id:"onboardingtourstep",children:"OnboardingTourStep"}),"\n",(0,b.jsxs)(c.p,{children:["The ",(0,b.jsx)(c.code,{children:"OnboardingTourStep"})," interface defines the structure of each step in the tour."]}),"\n",(0,b.jsx)(c.pre,{children:(0,b.jsx)(c.code,{className:"language-tsx",children:"export type OnboardingTourStep<\n  T extends Record<string, unknown> = Record<string, unknown>,\n> = {\n  /** Unique id of the tour. Will be use for the data-onboarding-tour-id attribute */\n  id: string;\n\n  /** Header of the tour. You can also pass a React component here */\n  header?:\n    | React.ReactNode\n    | ((\n        tourController: OnboardingTourController<T>\n      ) => React.ReactNode);\n\n  /** Title of the tour. You can also pass a React component here */\n  title?:\n    | React.ReactNode\n    | ((\n        tourController: OnboardingTourController<T>\n      ) => React.ReactNode);\n\n  /** Custom Content of the tour. You can also pass a React component here */\n  content?:\n    | React.ReactNode\n    | ((\n        tourController: OnboardingTourController<T>\n      ) => React.ReactNode);\n\n  /** Footer of the tour. You can also pass a React component here */\n  footer?:\n    | React.ReactNode\n    | ((\n        tourController: OnboardingTourController<T>\n      ) => React.ReactNode);\n\n  /** Props passed to FocusReveal */\n  focusRevealProps?:\n    | OnboardingTourFocusRevealProps\n    | ((\n        tourController: OnboardingTourController<T>\n      ) => OnboardingTourFocusRevealProps);\n\n  /** Padding around the cutout highlight area for this step (px). Overrides tour-level cutoutPadding. */\n  cutoutPadding?: number;\n\n  /** Border radius of the cutout highlight area for this step (px). Overrides tour-level cutoutRadius. */\n  cutoutRadius?: number;\n\n  /** The step's element by CSS selector or ref, anywhere in the page. Takes precedence over a child with this id */\n  target?: string | React.RefObject<HTMLElement | null>;\n\n  /** Milliseconds to wait for target. Overrides the tour-level targetTimeout */\n  targetTimeout?: number;\n\n  /** What a step whose target never shows up does. Overrides the tour-level targetFallback */\n  targetFallback?: 'center' | 'skip';\n\n  /** Called when this step opens */\n  onStepOpen?: () => void;\n\n  /** Called when this step closes: the tour moved on or ended */\n  onStepClose?: () => void;\n\n  /** In mode=\"beacon\", whether this step gets a beacon (default true) */\n  withBeacon?: boolean;\n\n  /** In mode=\"beacon\", where this step's beacon sits. Overrides the tour-level beaconPosition */\n  beaconPosition?: ResponsiveProp<OnboardingTourBeaconPosition>;\n\n  /** In mode=\"beacon\", how far this step's beacon moves toward the target's centre (px) */\n  beaconOffset?: ResponsiveProp<number>;\n} & T;\n"})}),"\n",(0,b.jsxs)(c.p,{children:["The type is generic: custom properties are type-safe via the ",(0,b.jsx)(c.code,{children:"T"})," parameter (e.g., ",(0,b.jsx)(c.code,{children:"OnboardingTourStep<{ price: number }>"}),"). See the ",(0,b.jsx)(c.a,{href:"#custom-entry",children:"Custom entry"})," section for an example."]}),"\n",(0,b.jsxs)(c.p,{children:["Both ",(0,b.jsx)(c.code,{children:"header"}),", ",(0,b.jsx)(c.code,{children:"title"}),", ",(0,b.jsx)(c.code,{children:"content"}),", and ",(0,b.jsx)(c.code,{children:"footer"})," can be a string, a React component, or a function that receives ",(0,b.jsx)(c.code,{children:"tourController"})," and returns a React component.\nYou can use the ",(0,b.jsx)(c.code,{children:"OnboardingTourController"})," to access the current step and its properties, such as ",(0,b.jsx)(c.code,{children:"currentStep.id"}),", ",(0,b.jsx)(c.code,{children:"currentStep.title"}),", and so on."]}),"\n",(0,b.jsxs)(c.p,{children:["You may also set up the ",(0,b.jsx)(c.code,{children:"focusRevealProps"})," to customize the ",(0,b.jsx)(c.code,{children:"OnboardingTour.FocusReveal"})," component for each step. This allows you to control the focus and reveal behavior of the tour step.\nIn this case, ",(0,b.jsx)(c.code,{children:"focusRevealProps"})," can be either an object of type ",(0,b.jsx)(c.code,{children:"OnboardingTourFocusRevealProps"})," or a function that receives ",(0,b.jsx)(c.code,{children:"tourController"})," and returns an object of type ",(0,b.jsx)(c.code,{children:"OnboardingTourFocusRevealProps"}),"."]}),"\n",(0,b.jsx)(d,{data:fV}),"\n",(0,b.jsx)(c.h2,{id:"onboardingtourcontroller",children:"OnboardingTourController"}),"\n",(0,b.jsxs)(c.p,{children:["The ",(0,b.jsx)(c.code,{children:"OnboardingTourController"})," interface provides the current state of the tour. It also provides a series of actions to interact with the tour, such as the action to go to the next step ",(0,b.jsx)(c.code,{children:"nextStep()"})," or to end the tour ",(0,b.jsx)(c.code,{children:"endTour()"}),"."]}),"\n",(0,b.jsx)(c.pre,{children:(0,b.jsx)(c.code,{className:"language-tsx",children:"export type OnboardingTourController = Readonly<{\n  /** List of tour steps */\n  tour: OnboardingTourStep[];\n\n  /** Current step */\n  currentStep: OnboardingTourStep | undefined;\n\n  /** Current step index of the tour. Zero-based index */\n  currentStepIndex: number | undefined;\n\n  /** ID of the selected tour */\n  selectedStepId: string | undefined;\n\n  /** Set the current index */\n  setCurrentStepIndex: (index: number) => void;\n\n  /** Start the tour */\n  startTour: () => void;\n\n  /** End the tour programmatically */\n  endTour: () => void;\n\n  /** Skip the tour (user dismissed) */\n  skipTour: () => void;\n\n  /** Go to the next tour */\n  nextStep: () => void;\n\n  /** Go to the previous tour */\n  prevStep: () => void;\n\n  /** Options of the tour */\n  options: OnboardingTourOptions;\n}>;\n"})}),"\n",(0,b.jsx)(c.h2,{id:"tour-lifecycle-callbacks",children:"Tour Lifecycle Callbacks"}),"\n",(0,b.jsxs)(c.p,{children:["The ",(0,b.jsx)(c.code,{children:"OnboardingTour"})," component provides callbacks to distinguish between different tour endings:"]}),"\n",(0,b.jsxs)(as,{striped:!0,highlightOnHover:!0,withTableBorder:!0,withColumnBorders:!0,children:[(0,b.jsx)(as.Thead,{children:(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Th,{children:"Callback"}),(0,b.jsx)(as.Th,{children:"When it fires"})]})}),(0,b.jsxs)(as.Tbody,{children:[(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:(0,b.jsx)(bf,{children:"onOnboardingTourStart"})}),(0,b.jsx)(as.Td,{children:"The tour starts"})]}),(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:(0,b.jsx)(bf,{children:"onOnboardingTourChange"})}),(0,b.jsx)(as.Td,{children:"The active step changes"})]}),(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:(0,b.jsx)(bf,{children:"onStepOpen"})}),(0,b.jsx)(as.Td,{children:(0,b.jsxs)(c.p,{children:["A step opens, with its index; a step's own ",(0,b.jsx)(bf,{children:"onStepOpen"})," fires too"]})})]}),(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:(0,b.jsx)(bf,{children:"onStepClose"})}),(0,b.jsx)(as.Td,{children:(0,b.jsx)(c.p,{children:"A step closes, because the tour moved on or ended, with its index; before the next one opens"})})]}),(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:(0,b.jsx)(bf,{children:"onOnboardingTourComplete"})}),(0,b.jsx)(as.Td,{children:(0,b.jsx)(c.p,{children:'The user finishes the last step (clicks "End")'})})]}),(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:(0,b.jsx)(bf,{children:"onOnboardingTourSkip"})}),(0,b.jsx)(as.Td,{children:'The user clicks the "Skip" button'})]}),(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:(0,b.jsx)(bf,{children:"onOnboardingTourEnd"})}),(0,b.jsx)(as.Td,{children:(0,b.jsx)(c.p,{children:"Always fires when the tour ends, whether completed or skipped"})})]})]})]}),"\n",(0,b.jsxs)(c.p,{children:["Use ",(0,b.jsx)(c.code,{children:"onOnboardingTourEnd"})," if you don't need to distinguish between completion and skip. Use ",(0,b.jsx)(c.code,{children:"onOnboardingTourComplete"})," and ",(0,b.jsx)(c.code,{children:"onOnboardingTourSkip"})," when you need different behavior (e.g., saving progress, showing a different message)."]}),"\n",(0,b.jsx)(c.pre,{children:(0,b.jsx)(c.code,{className:"language-tsx",children:"<OnboardingTour\n  tour={onboardingSteps}\n  started={started}\n  onOnboardingTourComplete={() => {\n    // User finished all steps\n    markTourAsCompleted();\n  }}\n  onOnboardingTourSkip={() => {\n    // User dismissed the tour early\n    markTourAsSkipped();\n  }}\n  onOnboardingTourEnd={() => {\n    // Always called — close the tour UI\n    close();\n  }}\n>\n  {/* Your content */}\n</OnboardingTour>\n"})}),"\n",(0,b.jsx)(c.h3,{id:"step-callbacks",children:"Step callbacks"}),"\n",(0,b.jsxs)(c.p,{children:[(0,b.jsx)(c.code,{children:"onStepOpen"})," and ",(0,b.jsx)(c.code,{children:"onStepClose"})," report every step as it opens and closes, on the tour (with the step index) and on each step. Each step closes exactly once, before the next one opens, and the last one closes when the tour ends, however it ends: before ",(0,b.jsx)(c.code,{children:"onOnboardingTourSkip"}),", ",(0,b.jsx)(c.code,{children:"onOnboardingTourComplete"})," and ",(0,b.jsx)(c.code,{children:"onOnboardingTourEnd"}),", and also when the tour unmounts with a step open."]}),"\n",(0,b.jsx)(d,{data:f6}),"\n",(0,b.jsx)(c.h2,{id:"keyboard-navigation",children:"Keyboard navigation"}),"\n",(0,b.jsx)(c.p,{children:"The tour can be driven from the keyboard. The arrow keys are left to the highlighted element and to any field that uses them itself (inputs, sliders, tabs, menus…), and a key pressed with a modifier is ignored."}),"\n",(0,b.jsxs)(as,{striped:!0,highlightOnHover:!0,withTableBorder:!0,withColumnBorders:!0,children:[(0,b.jsx)(as.Thead,{children:(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Th,{children:"Key"}),(0,b.jsx)(as.Th,{children:"Action"}),(0,b.jsx)(as.Th,{children:"Prop"})]})}),(0,b.jsxs)(as.Tbody,{children:[(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:(0,b.jsx)(bf,{children:"→"})}),(0,b.jsx)(as.Td,{children:"Next step, completes the tour on the last step"}),(0,b.jsx)(as.Td,{children:(0,b.jsxs)(c.p,{children:[(0,b.jsx)(bf,{children:"withKeyboardNavigation"})," (default ",(0,b.jsx)(bf,{children:"true"}),")"]})})]}),(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:(0,b.jsx)(bf,{children:"←"})}),(0,b.jsx)(as.Td,{children:"Previous step, never ends the tour from the first step"}),(0,b.jsx)(as.Td,{children:(0,b.jsxs)(c.p,{children:[(0,b.jsx)(bf,{children:"withKeyboardNavigation"})," (default ",(0,b.jsx)(bf,{children:"true"}),")"]})})]}),(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:(0,b.jsx)(bf,{children:"Escape"})}),(0,b.jsx)(as.Td,{children:"Skips the tour, like the Skip button. A menu or a combobox open inside the step closes first"}),(0,b.jsx)(as.Td,{children:(0,b.jsxs)(c.p,{children:[(0,b.jsx)(bf,{children:"closeOnEscape"})," (default ",(0,b.jsx)(bf,{children:"true"}),")"]})})]}),(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:(0,b.jsxs)(c.p,{children:[(0,b.jsx)(bf,{children:"Tab"})," / ",(0,b.jsx)(bf,{children:"Shift+Tab"})]})}),(0,b.jsx)(as.Td,{children:"Cycles through the step popover and the highlighted element, never behind the overlay"}),(0,b.jsx)(as.Td,{children:(0,b.jsxs)(c.p,{children:[(0,b.jsx)(bf,{children:"trapFocus"})," (default ",(0,b.jsx)(bf,{children:"true"}),")"]})})]})]})]}),"\n",(0,b.jsxs)(c.p,{children:["In a right-to-left layout the arrows are mirrored. Set ",(0,b.jsx)(c.code,{children:"closeOnOverlayClick"})," to skip the tour with a click on the overlay around the highlighted element."]}),"\n",(0,b.jsx)(c.h2,{id:"step-counter",children:"Step counter"}),"\n",(0,b.jsxs)(c.p,{children:["Set ",(0,b.jsx)(c.code,{children:"withStepCounter"})," to show the position in the tour between the Skip and the navigation buttons. Use ",(0,b.jsx)(c.code,{children:"stepCounterLabel"})," to translate it: it receives the current step (starting from 1) and the number of steps."]}),"\n",(0,b.jsx)(c.pre,{children:(0,b.jsx)(c.code,{className:"language-tsx",children:"<OnboardingTour\n  tour={onboardingSteps}\n  started={started}\n  withStepCounter\n  stepCounterLabel={(current, total) => `Passo ${current} di ${total}`}\n/>\n"})}),"\n",(0,b.jsx)(c.h2,{id:"steps-without-a-target",children:"Steps without a target"}),"\n",(0,b.jsxs)(c.p,{children:["A step whose ",(0,b.jsx)(c.code,{children:"id"})," matches no element, neither a child with ",(0,b.jsx)(c.code,{children:"data-onboarding-tour-id"})," nor an ",(0,b.jsx)(c.code,{children:"OnboardingTour.Target"}),", is shown in the middle of the screen, over the overlay. Use it for a welcome or a closing step."]}),"\n",(0,b.jsx)(d,{data:fm}),"\n",(0,b.jsx)(c.h2,{id:"controlled-step",children:"Controlled step"}),"\n",(0,b.jsxs)(c.p,{children:["The current step can live in your own state: pass ",(0,b.jsx)(c.code,{children:"step"})," and ",(0,b.jsx)(c.code,{children:"onStepChange"}),", and the tour asks you before it moves (the Next and Back buttons, the arrows, the stepper). Keep the index when the tour ends and the next start resumes from it. ",(0,b.jsx)(c.code,{children:"defaultStep"})," sets where an uncontrolled tour starts and starts again."]}),"\n",(0,b.jsx)(c.pre,{children:(0,b.jsx)(c.code,{className:"language-tsx",children:"const [step, setStep] = useState(0);\n\n<OnboardingTour tour={steps} started={started} step={step} onStepChange={setStep}>\n  {/* Your content */}\n</OnboardingTour>\n"})}),"\n",(0,b.jsx)(d,{data:f2}),"\n",(0,b.jsx)(c.h2,{id:"target-by-selector-or-ref",children:"Target by selector or ref"}),"\n",(0,b.jsxs)(c.p,{children:["A step can point at any element in the page, not only at the tour's children: give it a ",(0,b.jsx)(c.code,{children:"target"}),", a CSS selector or a React ref. An element that mounts later (a drawer, a lazy panel, a route change), or that starts to match later (",(0,b.jsx)(c.code,{children:'#panel[data-state="open"]'}),"), is waited for up to ",(0,b.jsx)(c.code,{children:"targetTimeout"})," milliseconds (2000 by default); if it never shows up, the step is shown in the middle of the screen, or skipped with ",(0,b.jsx)(c.code,{children:'targetFallback="skip"'}),". Both can be set on the tour and on each step."]}),"\n",(0,b.jsx)(c.pre,{children:(0,b.jsx)(c.code,{className:"language-tsx",children:"const steps: OnboardingTourStep[] = [\n  { id: 'billing', title: 'Billing', target: '#billing-card' },\n  { id: 'plan', title: 'Plan', target: planRef },\n  { id: 'report', title: 'Report', target: '#report', targetTimeout: 5000, targetFallback: 'skip' },\n];\n"})}),"\n",(0,b.jsx)(d,{data:f9}),"\n",(0,b.jsx)(c.h2,{id:"step-transition",children:"Step transition"}),"\n",(0,b.jsxs)(c.p,{children:["Set ",(0,b.jsx)(c.code,{children:"stepTransitionDuration"})," (milliseconds) and the cutout and the popover glide from one step to the next instead of jumping, on the same curve as the core ",(0,b.jsx)(c.code,{children:"Tour"}),". A far target is scrolled into view while the glide runs; into a step without a target the hole closes on its own centre, and opens again on the next target. It is ",(0,b.jsx)(c.code,{children:"0"})," by default, and always ",(0,b.jsx)(c.code,{children:"0"})," for users who ask for reduced motion."]}),"\n",(0,b.jsx)(d,{data:f8}),"\n",(0,b.jsx)(c.h2,{id:"beacon-mode",children:"Beacon mode"}),"\n",(0,b.jsxs)(c.p,{children:["With ",(0,b.jsx)(c.code,{children:'mode="beacon"'})," the tour does not run its steps in order: it puts a pulsing beacon on every step's target and opens a step when its beacon is clicked. The page stays usable while the beacons show, and its elements stay as they are: a step opens on its element where it is, like a step with a ",(0,b.jsx)(c.code,{children:"target"}),", so nothing is wrapped or remounted (a Target's own ",(0,b.jsx)(c.code,{children:"focusRevealProps"})," do not apply here; the tour's and the step's do). The overlay comes with an open step, and opening it does not scroll the page (a beacon only shows on a target in view, the view of a scrollable container included, and follows its target as the page moves; ",(0,b.jsx)(c.code,{children:"focusRevealProps={{ withReveal: true }}"})," brings the scroll back). A beacon also shows on an ",(0,b.jsx)(c.code,{children:"OnboardingTour.Target"})," inside a portal (a Modal, an Affix). A beacon on a selector ",(0,b.jsx)(c.code,{children:"target"})," appears when an element that matches is added to the page; unlike a guided step, it does not watch attribute changes, which would re-measure every beacon on each frame of an animation. Closing the step (its Close button, ",(0,b.jsx)(c.code,{children:"Escape"}),", a click on the overlay with ",(0,b.jsx)(c.code,{children:"closeOnOverlayClick"}),") brings the beacons back, and the opened one turns into a ring: visited."]}),"\n",(0,b.jsx)(d,{data:f0}),"\n",(0,b.jsxs)(c.p,{children:["A beacon step shows its content and one Close button; every popover prop (",(0,b.jsx)(c.code,{children:"withPrevButton"}),", ",(0,b.jsx)(c.code,{children:"withSkipButton"}),", ",(0,b.jsx)(c.code,{children:"endStepNavigation"}),"…) still applies. The beacons sit on the target's border like an ",(0,b.jsx)(c.code,{children:"Indicator"}),":"]}),"\n",(0,b.jsxs)(as,{striped:!0,highlightOnHover:!0,withTableBorder:!0,withColumnBorders:!0,children:[(0,b.jsx)(as.Thead,{children:(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Th,{children:"Prop"}),(0,b.jsx)(as.Th,{children:"Description"})]})}),(0,b.jsxs)(as.Tbody,{children:[(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:(0,b.jsx)(bf,{children:"beaconPosition"})}),(0,b.jsxs)(as.Td,{children:["Where a beacon sits: ",(0,b.jsx)(bf,{children:"top-end"})," (default), ",(0,b.jsx)(bf,{children:"top-start"}),", ",(0,b.jsx)(bf,{children:"top-center"}),", ",(0,b.jsx)(bf,{children:"middle-start"}),", ",(0,b.jsx)(bf,{children:"middle-end"}),", ",(0,b.jsx)(bf,{children:"bottom-start"}),", ",(0,b.jsx)(bf,{children:"bottom-center"}),", ",(0,b.jsx)(bf,{children:"bottom-end"}),". Responsive, and per step"]})]}),(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:(0,b.jsx)(bf,{children:"beaconOffset"})}),(0,b.jsx)(as.Td,{children:"Pixels toward the target's centre, negative to move out. Responsive, and per step. On a rounded corner the beacon already sits on the arc, and outside a target smaller than 24px"})]}),(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:(0,b.jsx)(bf,{children:"beaconColor"})}),(0,b.jsx)(as.Td,{children:"A theme color or any CSS color; the primary color by default"})]}),(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:(0,b.jsx)(bf,{children:"hideVisitedBeacons"})}),(0,b.jsx)(as.Td,{children:"A beacon goes away once its step was opened; the tour ends when none is left"})]}),(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:(0,b.jsx)(bf,{children:"beaconLabel"})}),(0,b.jsx)(as.Td,{children:"The accessible name of each beacon, a function of the step, its index and whether it was visited"})]}),(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:(0,b.jsx)(bf,{children:"onBeaconOpen"})}),(0,b.jsx)(as.Td,{children:"Called with the index of the step whose beacon was clicked"})]})]})]}),"\n",(0,b.jsxs)(c.p,{children:[(0,b.jsx)(c.code,{children:"onOnboardingTourComplete"})," fires once every beacon has been opened, when the last step closes; Skip, if you show it, and the controller's ",(0,b.jsx)(c.code,{children:"endTour"})," end the beacon tour. A step without an element gets no beacon (",(0,b.jsx)(c.code,{children:"withBeacon: false"})," leaves one out on purpose) but stays reachable from the controller. The Styles API names are ",(0,b.jsx)(c.code,{children:"beacon"})," and ",(0,b.jsx)(c.code,{children:"beaconPulse"}),", with the ",(0,b.jsx)(c.code,{children:"--onboarding-tour-beacon-size"}),", ",(0,b.jsx)(c.code,{children:"--onboarding-tour-beacon-color"})," and ",(0,b.jsx)(c.code,{children:"--onboarding-tour-beacon-z-index"})," variables; the pulse stops for users who ask for reduced motion."]}),"\n",(0,b.jsx)(c.h2,{id:"accessibility",children:"Accessibility"}),"\n",(0,b.jsxs)(c.ul,{children:["\n",(0,b.jsx)(c.li,{children:"Every step popover is a dialog named by the step title and described by the step content"}),"\n",(0,b.jsxs)(c.li,{children:["When a step opens, the focus moves into its popover (",(0,b.jsx)(c.code,{children:"withAutoFocus"}),", default ",(0,b.jsx)(c.code,{children:"true"}),"), so a keyboard or screen reader user lands on it"]}),"\n",(0,b.jsxs)(c.li,{children:["While a step is open, ",(0,b.jsx)(c.code,{children:"Tab"})," and ",(0,b.jsx)(c.code,{children:"Shift+Tab"})," cycle through its popover and the highlighted element, never behind the overlay (",(0,b.jsx)(c.code,{children:"trapFocus"}),", default ",(0,b.jsx)(c.code,{children:"true"}),"); a modal opened from the step keeps its own trap"]}),"\n",(0,b.jsxs)(c.li,{children:["When the tour ends, the focus goes back to the element that had it when the tour started (",(0,b.jsx)(c.code,{children:"returnFocus"}),", default ",(0,b.jsx)(c.code,{children:"true"}),")"]}),"\n",(0,b.jsx)(c.li,{children:"In beacon mode each beacon is a button named after its step, and says when it was visited; a closed step gives the focus back to its beacon"}),"\n",(0,b.jsxs)(c.li,{children:["With ",(0,b.jsx)(c.code,{children:"withStepCounter"}),", each step change is announced (",(0,b.jsx)(c.code,{children:'aria-live="polite"'}),")"]}),"\n"]}),"\n",(0,b.jsx)(c.h2,{id:"define-the-onboarding-tour",children:"Define the onboarding tour"}),"\n",(0,b.jsxs)(c.p,{children:["You can define your onboarding tour by using the ",(0,b.jsx)(c.code,{children:"OnboardingTourStep"})," array."]}),"\n",(0,b.jsx)(c.pre,{children:(0,b.jsx)(c.code,{className:"language-tsx",children:"const onboardingSteps: OnboardingTourStep[] = [\n  {\n    id: 'welcome',\n    // Simple string\n    title: 'Welcome to the Onboarding Tour Component',\n    // Component\n    content: <Text size=\"lg\">Hello world!</Text>,\n  },\n  {\n    id: 'subtitle',\n    title: 'Another title',\n    content: (tourController: OnboardingTourController) => (\n      <Text size=\"lg\">\n        Hello world! {tourController.currentStep.id}\n      </Text>\n    ),\n  },\n];\n"})}),"\n",(0,b.jsx)(d,{data:fU}),"\n",(0,b.jsxs)(c.p,{children:["You may also handle the ",(0,b.jsx)(c.code,{children:"header"}),", ",(0,b.jsx)(c.code,{children:"title"}),", ",(0,b.jsx)(c.code,{children:"content"}),", and ",(0,b.jsx)(c.code,{children:"footer"})," by using the ",(0,b.jsx)(c.code,{children:"OnBoardingTour"})," component props. In this case the ",(0,b.jsx)(c.code,{children:"OnboardingTourStep"})," will be ignored."]}),"\n",(0,b.jsx)(d,{data:fx}),"\n",(0,b.jsxs)(c.p,{children:["Anyway, the ",(0,b.jsx)(c.code,{children:"OnboardingTourStep"})," are always available in the ",(0,b.jsx)(c.code,{children:"OnboardingTourController"})," and you can use them to display any variant. Fo example,"]}),"\n",(0,b.jsx)(d,{data:f$}),"\n",(0,b.jsx)(c.h2,{id:"custom-entry",children:"Custom entry"}),"\n",(0,b.jsxs)(c.p,{children:["You may use any custom entry in the ",(0,b.jsx)(c.code,{children:"OnboardingTourStep"})," list to customize the tour. For example, here we're going to display some extra information in the footer, by using a custom property ",(0,b.jsx)(c.code,{children:"price"}),":"]}),"\n",(0,b.jsx)(c.pre,{children:(0,b.jsx)(c.code,{className:"language-tsx",children:"const onboardingSteps: OnboardingTourStep[] = [\n  {\n    id: 'step-2',\n    title: 'Step-2',\n    description: 'Description of the Step 2',\n    price: 12,\n  },\n];\n"})}),"\n",(0,b.jsxs)(c.p,{children:["Then we can use the ",(0,b.jsx)(c.code,{children:"footer"})," prop to display the ",(0,b.jsx)(c.code,{children:"price"}),":"]}),"\n",(0,b.jsx)(c.pre,{children:(0,b.jsx)(c.code,{className:"language-tsx",children:"<OnboardingTour\n  footer={(onboardingTour: OnboardingTourController) => {\n    if (onboardingTour.currentStep?.price) {\n      return onboardingTour.currentStep?.price;\n    }\n    return null;\n  }}\n/>\n"})}),"\n",(0,b.jsx)(d,{data:fq}),"\n",(0,b.jsx)(c.h2,{id:"custom-popover-content",children:"Custom Popover Content"}),"\n",(0,b.jsx)(c.p,{children:"You may use the controller to override the default behavior of the tour or to add custom logic to the tour. For example, you could replace the default Popover content with a custom one:"}),"\n",(0,b.jsx)(d,{data:fv}),"\n",(0,b.jsx)(c.h2,{id:"custom-stepper",children:"Custom Stepper"}),"\n",(0,b.jsxs)(c.p,{children:["The ",(0,b.jsx)(c.code,{children:"stepper"})," prop allows you to customize the stepper of the tour. For example, you could use it to display a progress bar or a custom list of steps. Currently, the ",(0,b.jsx)(c.code,{children:"OnboardingTour"})," component use the ",(0,b.jsx)(c.a,{href:"https://mantine.dev/core/stepper/",children:"Mantine Stepper"})," component. You can use the ",(0,b.jsx)(c.code,{children:"stepperProps"})," and ",(0,b.jsx)(c.code,{children:"stepperStepProps"})," props to customize the stepper. Of course, you can build your own using the ",(0,b.jsx)(c.code,{children:"stepper"})," prop."]}),"\n",(0,b.jsx)(d,{data:fw}),"\n",(0,b.jsx)(c.h2,{id:"onboardingtourtarget",children:"OnboardingTour.Target"}),"\n",(0,b.jsxs)(c.p,{children:["You have to use the ",(0,b.jsx)(c.code,{children:"OnboardingTour.Target"})," when your tour component are not visible as children of the ",(0,b.jsx)(c.code,{children:"OnboardingTour"})," component.\nFor example, here is an example of a tour component that is not a child of the ",(0,b.jsx)(c.code,{children:"OnboardingTour"})," component."]}),"\n",(0,b.jsx)(c.pre,{children:(0,b.jsx)(c.code,{className:"language-tsx",children:"function AnotherComponent() {\n  return (\n    <Group>\n      {/* ❌ This won't work */}\n      <Button data-onboarding-tour-id=\"my-button\">Click me</Button>\n      <Button>Cancel</Button>\n    </Group>\n  );\n}\n\nfunction Demo() {\n  const onboardingSteps: OnboardingTourStep[] = [\n    {\n      id: 'welcome',\n      title: 'Welcome to the Onboarding Tour Component',\n      content:\n        'This is a demo of the Onboarding Tour component, which allows to create onboarding experiences for your users.',\n    },\n    {\n      id: 'my-button',\n      title: 'The New Action Button',\n      content: 'This is the content for my button',\n    },\n  ];\n\n  return (\n    <OnboardingTour tour={onboardingSteps} started={true}>\n      <div>\n        <Title data-onboarding-tour-id=\"welcome\">\n          Welcome to the Onboarding Tour Component\n        </Title>\n        <AnotherComponent />\n      </div>\n    </OnboardingTour>\n  );\n}\n"})}),"\n",(0,b.jsxs)(c.p,{children:["The above example won't work because we can't get the ",(0,b.jsx)(c.code,{children:"data-onboarding-tour-id"})," attribute of the ",(0,b.jsx)(c.code,{children:"AnotherComponent"})," component.\nIn this case you have to use the ",(0,b.jsx)(c.code,{children:"OnboardingTour.Target"})," component to make it work. In short, instead of using the ",(0,b.jsx)(c.code,{children:"data-onboarding-tour-id"})," attribute of the component, you have to wrap your component with ",(0,b.jsx)(c.code,{children:"OnboardingTour.Target"}),"."]}),"\n",(0,b.jsx)(c.pre,{children:(0,b.jsx)(c.code,{className:"language-tsx",children:"function AnotherComponent() {\n  return (\n    <Group>\n      {/* ✅ This will work */}\n      <OnboardingTour.Target id=\"my-button\">\n        <Button>Click me</Button>\n      </OnboardingTour.Target>\n      <Button>Cancel</Button>\n    </Group>\n  );\n}\n\nfunction Demo() {\n  const onboardingSteps: OnboardingTourStep[] = [\n    {\n      id: 'welcome',\n      title: 'Welcome to the Onboarding Tour Component',\n      content:\n        'This is a demo of the Onboarding Tour component, which allows to create onboarding experiences for your users.',\n    },\n    {\n      id: 'my-button',\n      title: 'The New Action Button',\n      content: 'This is the content for my button',\n    },\n  ];\n\n  return (\n    <OnboardingTour tour={onboardingSteps} started={true}>\n      <div>\n        <Title data-onboarding-tour-id=\"welcome\">\n          Welcome to the Onboarding Tour Component\n        </Title>\n        <AnotherComponent />\n      </div>\n    </OnboardingTour>\n  );\n}\n"})}),"\n",(0,b.jsx)(d,{data:fX}),"\n",(0,b.jsxs)(c.p,{children:["You may also set up the ",(0,b.jsx)(c.code,{children:"focusRevealProps"})," to customize the ",(0,b.jsx)(c.code,{children:"OnboardingTour.FocusReveal"})," component for each target. This allows you to control the focus and reveal behavior of the tour step.\nIn this case, ",(0,b.jsx)(c.code,{children:"focusRevealProps"})," can be either an object of type ",(0,b.jsx)(c.code,{children:"OnboardingTourFocusRevealProps"})," or a function that receives ",(0,b.jsx)(c.code,{children:"tourController"})," and returns an object of type ",(0,b.jsx)(c.code,{children:"OnboardingTourFocusRevealProps"}),"."]}),"\n",(0,b.jsx)(d,{data:fZ}),"\n",(0,b.jsx)(c.h2,{id:"onboardingtourfocusreveal",children:"OnboardingTour.FocusReveal"}),"\n",(0,b.jsxs)(c.p,{children:["The ",(0,b.jsx)(c.code,{children:"OnboardingTour.FocusReveal"})," component allows highlighting and making any component on your page more visible. The highlighting process can be controlled by three main properties:"]}),"\n",(0,b.jsxs)(c.ul,{children:["\n",(0,b.jsxs)(c.li,{children:[(0,b.jsx)(c.code,{children:"withOverlay"}),": displays a dark overlay across the entire page except for the highlighted component"]}),"\n",(0,b.jsxs)(c.li,{children:[(0,b.jsx)(c.code,{children:"withReveal"}),": scrolls the page to make the component to be highlighted visible"]}),"\n",(0,b.jsxs)(c.li,{children:[(0,b.jsx)(c.code,{children:"focusEffect"}),": applies a series of predefined effects when the component is highlighted"]}),"\n"]}),"\n",(0,b.jsxs)(c.p,{children:["Naturally, we have the ",(0,b.jsx)(c.code,{children:"focused"})," prop that controls when the component should be highlighted."]}),"\n",(0,b.jsxs)(c.blockquote,{children:["\n",(0,b.jsxs)(c.p,{children:[(0,b.jsx)(c.strong,{children:"Note"}),": In all examples, we use the ",(0,b.jsx)(c.code,{children:"onBlur"})," event to remove focus from the component for demonstration purposes. In a real-world scenario, you might also use the ",(0,b.jsx)(c.code,{children:"focused"})," prop to control the focus state."]}),"\n"]}),"\n",(0,b.jsx)(d,{data:et}),"\n",(0,b.jsx)(c.h2,{id:"uncontrolled-mode",children:"Uncontrolled Mode"}),"\n",(0,b.jsxs)(c.p,{children:["The ",(0,b.jsx)(c.code,{children:"OnboardingTour.FocusReveal"})," component can also be used in an uncontrolled mode. In this mode, the component will automatically highlight the children."]}),"\n",(0,b.jsx)(d,{data:fi}),"\n",(0,b.jsx)(c.h2,{id:"disable-target-interaction",children:"Disable target interaction"}),"\n",(0,b.jsxs)(c.p,{children:["When the target is focused, you can prevent mouse/keyboard interaction with the highlighted element by setting ",(0,b.jsx)(c.code,{children:"disableTargetInteraction"}),". This is useful when you want users to read the popover content and navigate the tour without interacting with the underlying component."]}),"\n",(0,b.jsx)(d,{data:ey}),"\n",(0,b.jsx)(c.h2,{id:"onboardingtourfocusrevealgroup",children:"OnboardingTour.FocusReveal.Group"}),"\n",(0,b.jsxs)(c.p,{children:["If you want to highlight multiple components, you can use the ",(0,b.jsx)(c.code,{children:"OnboardingTour.FocusReveal.Group"})," component. This component allows you to highlight multiple components at the same time.\nThis also allows for controlling multiple ",(0,b.jsx)(c.code,{children:"OnboardingTour.FocusReveal"})," components simultaneously, setting some common properties for all the components."]}),"\n",(0,b.jsx)(c.pre,{children:(0,b.jsx)(c.code,{className:"language-tsx",children:"export interface OnboardingTourFocusRevealGroupProps {\n  /** FocusReveal mode/effects when focused */\n  focusedMode?: OnboardingTourFocusRevealFocusedMode;\n\n  /** Indicator if element should be revealed. Default `false` */\n  withReveal?: boolean;\n\n  /** Will render overlay if set to `true` */\n  withOverlay?: boolean;\n\n  /** Props passed down to `Overlay` component */\n  overlayProps?: OverlayProps & ElementProps<'div'>;\n\n  /** Props passed down to the `Transition` component that used to animate the Overlay, use to configure duration and animation type, `{ duration: 150, transition: 'fade' }` by default */\n  transitionProps?: TransitionOverride;\n\n  /** Content */\n  children?: React.ReactNode;\n}\n"})}),"\n",(0,b.jsxs)(c.blockquote,{children:["\n",(0,b.jsxs)(c.p,{children:[(0,b.jsx)(c.strong,{children:"Note"}),": The ",(0,b.jsx)(c.code,{children:"OnboardingTour.FocusReveal.Group"})," component does not have the ",(0,b.jsx)(c.code,{children:"focused"})," prop. Instead, use the ",(0,b.jsx)(c.code,{children:"focused"})," prop in the ",(0,b.jsx)(c.code,{children:"OnboardingTour.FocusReveal"})," component. In addition, the ",(0,b.jsx)(c.code,{children:"withReveal"})," prop is set to ",(0,b.jsx)(c.code,{children:"false"})," by default. The ",(0,b.jsx)(c.code,{children:"defaultFocused"})," prop is set to ",(0,b.jsx)(c.code,{children:"true"})," by default."]}),"\n"]}),"\n",(0,b.jsx)(d,{data:eB}),"\n",(0,b.jsxs)(c.p,{children:["Below another example of using the ",(0,b.jsx)(c.code,{children:"OnboardingTour.FocusReveal.Group"})," component."]}),"\n",(0,b.jsx)(d,{data:fa}),"\n",(0,b.jsx)(c.h2,{id:"withreveal",children:"withReveal"}),"\n",(0,b.jsxs)(c.p,{children:["The ",(0,b.jsx)(c.code,{children:"withReveal"})," props scrolls the page to make the component to be highlighted visible. This is useful when the component is not visible on the screen. Internally, the component uses the ",(0,b.jsx)(c.code,{children:"scrollIntoView"})," method to make the component visible, from the Mantine ",(0,b.jsx)(c.code,{children:"useScrollIntoView()"})," hook."]}),"\n",(0,b.jsxs)(c.p,{children:["Of course, you can customize the scroll behavior by using the ",(0,b.jsx)(c.code,{children:"revealProps"})," prop. This prop accepts the same properties as the ",(0,b.jsx)(c.code,{children:"useScrollIntoView()"})," method."]}),"\n",(0,b.jsx)(c.pre,{children:(0,b.jsx)(c.code,{className:"language-tsx",children:"interface ScrollIntoViewParams {\n  /** callback fired after scroll */\n  // onScrollFinish?: () => void; // See below\n\n  /** duration of scroll in milliseconds */\n  duration?: number;\n\n  /** axis of scroll */\n  axis?: 'x' | 'y';\n\n  /** custom mathematical easing function */\n  easing?: (t: number) => number;\n\n  /** additional distance between nearest edge and element */\n  offset?: number;\n\n  /** indicator if animation may be interrupted by user scrolling */\n  cancelable?: boolean;\n\n  /** prevents content jumping in scrolling lists with multiple targets */\n  isList?: boolean;\n}\n"})}),"\n",(0,b.jsx)(d,{data:fg}),"\n",(0,b.jsxs)(c.blockquote,{children:["\n",(0,b.jsxs)(c.p,{children:[(0,b.jsx)(c.strong,{children:"Note"}),": The ",(0,b.jsx)(c.code,{children:"onScrollFinish"})," callback is not available in the ",(0,b.jsx)(c.code,{children:"revealsProps"})," prop. Instead, use the ",(0,b.jsx)(c.code,{children:"onRevealFinish"})," prop."]}),"\n"]}),"\n",(0,b.jsx)(c.h2,{id:"withoverlay",children:"withOverlay"}),"\n",(0,b.jsxs)(c.p,{children:["The ",(0,b.jsx)(c.code,{children:"withOverlay"})," prop displays a dark overlay across the entire page except for the highlighted component. This is useful when you want to focus the user's attention on a specific component. The overlay is customizable by using the ",(0,b.jsx)(c.code,{children:"overlayProps"})," prop."]}),"\n",(0,b.jsx)(c.pre,{children:(0,b.jsx)(c.code,{className:"language-tsx",children:"interface OverlayProps {\n  /** Controls overlay background-color opacity 0–1, disregarded when gradient prop is set, 0.6 by default */\n  backgroundOpacity?: number;\n\n  /** Overlay background blur, 0 by default */\n  blur?: string | number;\n\n  /** Determines whether content inside overlay should be vertically and horizontally centered, false by default */\n  center?: boolean;\n\n  /** Content inside overlay */\n  children?: React.ReactNode;\n\n  /** Overlay background-color, #000 by default */\n  color?: BackgroundColor;\n\n  /** Determines whether overlay should have fixed position instead of absolute, false by default */\n  fixed?: boolean;\n\n  /** Changes overlay to gradient. If set, color prop is ignored */\n  gradient?: string;\n\n  /** Key of theme.radius or any valid CSS value to set border-radius, 0 by default */\n  radius?: MantineRadius | number;\n\n  /** Overlay z-index, 200 by default */\n  zIndex?: string | number;\n}\n"})}),"\n",(0,b.jsx)(d,{data:fb}),"\n",(0,b.jsx)(c.h2,{id:"scrollableref",children:"scrollableRef"}),"\n",(0,b.jsxs)(c.p,{children:["The ",(0,b.jsx)(c.code,{children:"scrollableRef"})," prop allows you to specify a custom scrollable element. This is useful when the component to be highlighted is inside a scrollable container. The ",(0,b.jsx)(c.code,{children:"scrollableRef"})," prop accepts a ",(0,b.jsx)(c.code,{children:"React.RefObject<HTMLElement>"}),"."]}),"\n",(0,b.jsx)(c.h3,{id:"with-simple-paper-container",children:"With simple Paper container"}),"\n",(0,b.jsx)(d,{data:fc}),"\n",(0,b.jsxs)(c.p,{children:["Below, by using the ",(0,b.jsx)(c.code,{children:"ScrollArea"})," component, we can create a scrollable container."]}),"\n",(0,b.jsx)(c.h3,{id:"scrollarea",children:"ScrollArea"}),"\n",(0,b.jsx)(d,{data:fh}),"\n",(0,b.jsx)(c.h2,{id:"custom-focus-mode",children:"Custom Focus Mode"}),"\n",(0,b.jsxs)(c.p,{children:["The ",(0,b.jsx)(c.code,{children:"OnboardingTour.FocusReveal"})," component allows you to create a custom focus mode. This is useful when you want to create a custom focus effect."]}),"\n",(0,b.jsx)(d,{data:eA}),"\n",(0,b.jsx)(c.h2,{id:"with-popover",children:"With Popover"}),"\n",(0,b.jsxs)(c.p,{children:["In addition to focus and reveal, you can add a ",(0,b.jsx)(c.code,{children:"Popover"})," display when the element gains focus by using the ",(0,b.jsx)(c.code,{children:"popoverContent"})," prop."]}),"\n",(0,b.jsx)(d,{data:fd}),"\n",(0,b.jsxs)(c.p,{children:["You can use the ",(0,b.jsx)(c.code,{children:"popoverProps"})," prop (are the same as the Mantine ",(0,b.jsx)(c.code,{children:"Popover"})," component. You can find the documentation ",(0,b.jsx)(c.a,{href:"https://mantine.dev/core/popover/?t=props",children:"here"}),") to manipulate the Mantine ",(0,b.jsx)(c.code,{children:"Popover"})," component."]}),"\n",(0,b.jsx)(d,{data:fe}),"\n",(0,b.jsx)(c.h3,{id:"popover-width",children:"Popover width"}),"\n",(0,b.jsxs)(c.p,{children:["The popover dropdown has a ",(0,b.jsxs)(c.strong,{children:["default ",(0,b.jsx)(c.code,{children:"max-width"})," of ",(0,b.jsx)(c.code,{children:"400px"})]}),", so wide or non-wrapping content (images, code blocks, fixed-width layouts) stays inside the viewport instead of overflowing. Note that ",(0,b.jsx)(c.code,{children:"maw"})," set on ",(0,b.jsx)(c.code,{children:"<OnboardingTour>"})," (or a step) sizes the ",(0,b.jsx)(c.strong,{children:"inner content box"}),", not the dropdown itself — to size the dropdown, use ",(0,b.jsx)(c.code,{children:"popoverProps"}),":"]}),"\n",(0,b.jsx)(c.pre,{children:(0,b.jsx)(c.code,{className:"language-tsx",children:"<OnboardingTour\n  focusRevealProps={{\n    popoverProps: {\n      // Size the dropdown *up to* the 400px cap:\n      width: 320,\n      // Go wider than 400px — raise or remove the cap (`width` alone cannot exceed max-width; use 'none' to remove it):\n      styles: { dropdown: { maxWidth: 560 } },\n    },\n  }}\n  tour={steps}\n>\n  {/* ... */}\n</OnboardingTour>\n"})}),"\n",(0,b.jsxs)(c.p,{children:[(0,b.jsx)(c.code,{children:"styles.dropdown.maxWidth"})," is applied after the internal ",(0,b.jsx)(c.code,{children:"width"}),", so it wins over the default ",(0,b.jsx)(c.code,{children:"width: 'max-content'"}),". Because the cap is a ",(0,b.jsx)(c.code,{children:"max-width"}),", ",(0,b.jsx)(c.code,{children:"popoverProps.width"})," can only make the dropdown ",(0,b.jsx)(c.strong,{children:"narrower"})," than ",(0,b.jsx)(c.code,{children:"400px"})," — to make it ",(0,b.jsx)(c.strong,{children:"wider"}),", raise (or remove) the cap via ",(0,b.jsx)(c.code,{children:"styles.dropdown.maxWidth"}),". Both accept per-tour and per-step values via ",(0,b.jsx)(c.code,{children:"focusRevealProps"}),"."]}),"\n",(0,b.jsxs)(c.p,{children:["Reveal the card below: the popover holds a long paragraph but stays capped at ",(0,b.jsx)(c.code,{children:"400px"})," and wraps instead of overflowing."]}),"\n",(0,b.jsx)(d,{data:ff}),"\n",(0,b.jsx)(c.h2,{id:"example-cycle",children:"Example: Cycle"}),"\n",(0,b.jsxs)(c.p,{children:["Here are some examples of how to use the ",(0,b.jsx)(c.code,{children:"OnboardingTour.FocusReveal"})," component in different scenarios."]}),"\n",(0,b.jsx)(d,{data:ev}),"\n",(0,b.jsx)(c.h2,{id:"example-multiple-focus-components",children:"Example: Multiple Focus components"}),"\n",(0,b.jsx)(d,{data:ex}),"\n",(0,b.jsx)(c.h2,{id:"responsive-behavior",children:"Responsive Behavior"}),"\n",(0,b.jsxs)(c.p,{children:["The ",(0,b.jsx)(c.code,{children:"OnboardingTour"})," component is responsive by default. Popover ",(0,b.jsx)(c.code,{children:"position"}),", ",(0,b.jsx)(c.code,{children:"offset"}),", ",(0,b.jsx)(c.code,{children:"width"}),", and ",(0,b.jsx)(c.code,{children:"arrowSize"})," accept responsive objects that map Mantine breakpoints to values, powered by ",(0,b.jsx)(c.code,{children:"useMatches()"})," under the hood."]}),"\n",(0,b.jsxs)(c.p,{children:["By default, the popover appears at the ",(0,b.jsx)(c.strong,{children:"bottom"})," on mobile (",(0,b.jsx)(c.code,{children:"base"}),") and on the ",(0,b.jsx)(c.strong,{children:"left"})," on larger screens (",(0,b.jsx)(c.code,{children:"sm"}),"+):"]}),"\n",(0,b.jsx)(c.pre,{children:(0,b.jsx)(c.code,{className:"language-tsx",children:"// Default popover props (you don't need to set these explicitly)\npopoverProps: {\n  position: { base: 'bottom', sm: 'left' },\n  withArrow: true,\n  arrowSize: 16,\n  offset: -4,\n  middlewares: { shift: { padding: 20 }, flip: true },\n  preventPositionChangeWhenVisible: false,\n}\n// The dropdown is additionally capped at `max-width: 400px` by default (see \"Popover width\").\n"})}),"\n",(0,b.jsx)(c.h3,{id:"responsive-demo",children:"Responsive Demo"}),"\n",(0,b.jsx)(c.p,{children:"Try the full-page responsive demo to see the behavior at different screen sizes:"}),"\n",(0,b.jsx)(d6.f,{component:"a",href:"responsive",target:"_blank",rightSection:(0,b.jsx)(el,{style:{width:(0,_.t)(18),height:(0,_.t)(18)},stroke:1.5}),fullWidth:!0,justify:"space-between",h:50,px:20,radius:"md",children:(0,b.jsx)(c.p,{children:"Open Responsive Onboarding Tour example page"})}),"\n",(0,b.jsx)(c.h3,{id:"responsive-props",children:"Responsive Props"}),"\n",(0,b.jsxs)(c.p,{children:["The following popover props accept responsive objects (",(0,b.jsx)(c.code,{children:"ResponsiveProp<T>"}),"):"]}),"\n",(0,b.jsxs)(c.ul,{children:["\n",(0,b.jsxs)(c.li,{children:[(0,b.jsx)(c.strong,{children:(0,b.jsx)(c.code,{children:"position"})}),": ",(0,b.jsx)(c.code,{children:"FloatingPosition | { base: 'bottom', sm: 'left', lg: 'top' }"})]}),"\n",(0,b.jsxs)(c.li,{children:[(0,b.jsx)(c.strong,{children:(0,b.jsx)(c.code,{children:"offset"})}),": ",(0,b.jsx)(c.code,{children:"number | { base: 8, sm: -4 }"})]}),"\n",(0,b.jsxs)(c.li,{children:[(0,b.jsx)(c.strong,{children:(0,b.jsx)(c.code,{children:"width"})}),": ",(0,b.jsx)(c.code,{children:"PopoverWidth | { base: 'target', sm: 300 }"})]}),"\n",(0,b.jsxs)(c.li,{children:[(0,b.jsx)(c.strong,{children:(0,b.jsx)(c.code,{children:"arrowSize"})}),": ",(0,b.jsx)(c.code,{children:"number | { base: 12, sm: 16 }"})]}),"\n"]}),"\n",(0,b.jsxs)(c.p,{children:["All other ",(0,b.jsx)(c.code,{children:"PopoverProps"})," (e.g., ",(0,b.jsx)(c.code,{children:"withArrow"}),", ",(0,b.jsx)(c.code,{children:"radius"}),", ",(0,b.jsx)(c.code,{children:"shadow"}),", ",(0,b.jsx)(c.code,{children:"middlewares"}),") work as usual."]}),"\n",(0,b.jsx)(c.h3,{id:"per-step-responsive-configuration",children:"Per-Step Responsive Configuration"}),"\n",(0,b.jsxs)(c.p,{children:["Each step can define its own responsive positioning via ",(0,b.jsx)(c.code,{children:"focusRevealProps"}),":"]}),"\n",(0,b.jsx)(c.pre,{children:(0,b.jsx)(c.code,{className:"language-tsx",children:"const steps: OnboardingTourStep[] = [\n  {\n    id: 'step1',\n    title: 'Bottom on mobile, right on desktop',\n    content: 'Position adapts to screen size',\n    focusRevealProps: {\n      popoverProps: {\n        position: { base: 'bottom', sm: 'right' },\n        offset: { base: 8, sm: -4 },\n      },\n    },\n  },\n  {\n    id: 'step2',\n    title: 'Top on mobile, left on large screens',\n    content: 'Different breakpoints per step',\n    focusRevealProps: {\n      popoverProps: {\n        position: { base: 'top', lg: 'left' },\n        width: { base: 'target', md: 350 },\n      },\n    },\n  },\n];\n"})}),"\n",(0,b.jsx)(c.h2,{id:"scroll-behavior",children:"Scroll Behavior"}),"\n",(0,b.jsxs)(c.p,{children:["When a step activates, the target element is automatically scrolled into view and ",(0,b.jsx)(c.strong,{children:"centered"})," in the viewport. The Floating UI ",(0,b.jsx)(c.code,{children:"shift"})," and ",(0,b.jsx)(c.code,{children:"flip"})," middlewares then ensure the popover stays fully visible regardless of the resolved position."]}),"\n",(0,b.jsxs)(c.p,{children:["Because the tour keeps moving the target around, the popover keeps re-positioning ",(0,b.jsx)(c.strong,{children:"while a step is visible"})," by default — the library sets ",(0,b.jsx)(c.code,{children:"preventPositionChangeWhenVisible: false"})," in its default ",(0,b.jsx)(c.code,{children:"popoverProps"}),". Mantine 9.3 changed the ",(0,b.jsx)(c.code,{children:"Popover"})," default for this prop to ",(0,b.jsx)(c.code,{children:"true"})," (the popover picks its side on open and no longer flips or shifts while it stays visible); the tour opts out so its scroll-and-reposition behavior is identical across Mantine versions. To pin the popover's side on open instead, set it back to ",(0,b.jsx)(c.code,{children:"true"}),":"]}),"\n",(0,b.jsx)(c.pre,{children:(0,b.jsx)(c.code,{className:"language-tsx",children:"<OnboardingTour\n  focusRevealProps={{ popoverProps: { preventPositionChangeWhenVisible: true } }}\n  tour={steps}\n>\n  {/* ... */}\n</OnboardingTour>\n"})}),"\n",(0,b.jsx)(c.h2,{id:"cutout-highlight",children:"Cutout Highlight"}),"\n",(0,b.jsxs)(c.p,{children:["When the tour is active, a persistent overlay covers the page with a ",(0,b.jsx)(c.strong,{children:"cutout hole"})," around the focused element. By default the cutout has ",(0,b.jsx)(c.code,{children:"8px"})," padding and ",(0,b.jsx)(c.code,{children:"8px"})," border radius, but you can customize both values at the tour level and per step."]}),"\n",(0,b.jsx)(c.h3,{id:"props",children:"Props"}),"\n",(0,b.jsxs)(as,{striped:!0,highlightOnHover:!0,withTableBorder:!0,withColumnBorders:!0,children:[(0,b.jsx)(as.Thead,{children:(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Th,{children:"Prop"}),(0,b.jsx)(as.Th,{children:"Type"}),(0,b.jsx)(as.Th,{children:"Default"}),(0,b.jsx)(as.Th,{children:"Description"})]})}),(0,b.jsxs)(as.Tbody,{children:[(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:(0,b.jsx)(bf,{children:"cutoutPadding"})}),(0,b.jsx)(as.Td,{children:(0,b.jsx)(bf,{children:"number"})}),(0,b.jsx)(as.Td,{children:(0,b.jsx)(bf,{children:"8"})}),(0,b.jsx)(as.Td,{children:(0,b.jsx)(c.p,{children:"Padding around the cutout highlight area (px)"})})]}),(0,b.jsxs)(as.Tr,{children:[(0,b.jsx)(as.Td,{children:(0,b.jsx)(bf,{children:"cutoutRadius"})}),(0,b.jsx)(as.Td,{children:(0,b.jsx)(bf,{children:"number"})}),(0,b.jsx)(as.Td,{children:(0,b.jsx)(bf,{children:"8"})}),(0,b.jsx)(as.Td,{children:(0,b.jsxs)(c.p,{children:["Border radius of the cutout. Use ",(0,b.jsx)(bf,{children:"9999"})," for\ncircular elements."]})})]})]})]}),"\n",(0,b.jsxs)(c.p,{children:["Both props can be set on ",(0,b.jsx)(c.code,{children:"<OnboardingTour>"})," (tour-level default) and on individual ",(0,b.jsx)(c.code,{children:"OnboardingTourStep"})," objects (per-step override). The resolution order is: ",(0,b.jsx)(c.strong,{children:"step > tour > default (8)"}),"."]}),"\n",(0,b.jsx)(c.h3,{id:"circular-and-custom-cutouts",children:"Circular and custom cutouts"}),"\n",(0,b.jsxs)(c.p,{children:["For circular elements like avatars or icon buttons, set ",(0,b.jsx)(c.code,{children:"cutoutRadius: 9999"})," on the step. For pill-shaped buttons, use a moderate radius like ",(0,b.jsx)(c.code,{children:"24"}),". Steps that don't specify these props inherit the tour-level values."]}),"\n",(0,b.jsx)(c.pre,{children:(0,b.jsx)(c.code,{className:"language-tsx",children:"const steps: OnboardingTourStep[] = [\n  {\n    id: 'avatar',\n    title: 'Your Profile',\n    content: 'Click your avatar to open settings.',\n    cutoutPadding: 4,\n    cutoutRadius: 9999, // circular cutout\n  },\n  {\n    id: 'action-button',\n    title: 'Get Started',\n    content: 'This uses a pill-shaped cutout.',\n    cutoutPadding: 6,\n    cutoutRadius: 24,\n  },\n  {\n    id: 'panel',\n    title: 'Dashboard',\n    content: 'Default rectangular cutout (8px padding, 8px radius).',\n    // inherits tour-level defaults\n  },\n];\n"})}),"\n",(0,b.jsx)(d,{data:fp})]})}function ge(a={}){let{wrapper:c}={...dE(),...a.components};return c?(0,b.jsx)(c,{...a,children:(0,b.jsx)(gd,{...a})}):gd(a)}function gf(a,b){throw Error("Expected "+(b?"component":"object")+" `"+a+"` to be defined: you likely forgot to import, pass, or provide it.")}function gg(a){let c={a:"a",code:"code",h2:"h2",h3:"h3",p:"p",pre:"pre",strong:"strong",...dE(),...a.components};return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(c.h2,{id:"upgrade-guide",children:"Upgrade guide"}),"\n",(0,b.jsxs)(c.p,{children:["This page collects the ",(0,b.jsx)(c.strong,{children:"breaking changes"})," and ",(0,b.jsx)(c.strong,{children:"migration steps"})," for each major version of ",(0,b.jsx)(c.code,{children:"@gfazioli/mantine-onboarding-tour"}),". If you are starting a new project, you can skip this page — everything here is about updating existing code from an older version."]}),"\n",(0,b.jsxs)(c.p,{children:["New features introduced in a release (that do not break anything) are ",(0,b.jsx)(c.strong,{children:"not"})," listed here. See the ",(0,b.jsx)(c.a,{href:"https://github.com/gfazioli/mantine-onboarding-tour/releases",children:"GitHub Releases"})," page or the newsletter for the full changelog."]}),"\n",(0,b.jsx)(c.h2,{id:"v3",children:"v3"}),"\n",(0,b.jsx)(c.h3,{id:"breaking-changes-in-v3",children:"Breaking changes in v3"}),"\n",(0,b.jsx)(c.p,{children:(0,b.jsxs)(c.strong,{children:["1. ",(0,b.jsx)(c.code,{children:"onOnboardingTourClose"})," has been removed"]})}),"\n",(0,b.jsxs)(c.p,{children:["Replace it with ",(0,b.jsx)(c.code,{children:"onOnboardingTourComplete"}),", ",(0,b.jsx)(c.code,{children:"onOnboardingTourSkip"}),", or ",(0,b.jsx)(c.code,{children:"onOnboardingTourEnd"}),":"]}),"\n",(0,b.jsx)(c.pre,{children:(0,b.jsx)(c.code,{className:"language-tsx",children:"// v2\n<OnboardingTour onOnboardingTourClose={() => setStarted(false)} />\n\n// v3\n<OnboardingTour\n  onOnboardingTourComplete={() => markAsCompleted()}\n  onOnboardingTourSkip={() => markAsSkipped()}\n  onOnboardingTourEnd={() => setStarted(false)}\n/>\n"})}),"\n",(0,b.jsxs)(c.p,{children:["If you don't need to distinguish between completion and skip, use ",(0,b.jsx)(c.code,{children:"onOnboardingTourEnd"})," alone — it fires in both cases."]}),"\n",(0,b.jsx)(c.p,{children:(0,b.jsxs)(c.strong,{children:["2. ",(0,b.jsx)(c.code,{children:"responsive"}),", ",(0,b.jsx)(c.code,{children:"mobileBreakpoint"}),", and ",(0,b.jsx)(c.code,{children:"mobilePosition"})," have been removed"]})}),"\n",(0,b.jsxs)(c.p,{children:["The popover is now always responsive. Use responsive objects on ",(0,b.jsx)(c.code,{children:"popoverProps"})," instead:"]}),"\n",(0,b.jsx)(c.pre,{children:(0,b.jsx)(c.code,{className:"language-tsx",children:"// v2\n<OnboardingTour responsive mobileBreakpoint=\"sm\" mobilePosition=\"bottom\" />\n\n// v3 — responsive by default, no props needed\n// Default position: { base: 'bottom', sm: 'left' }\n// To customize:\n<OnboardingTour\n  focusRevealProps={{\n    popoverProps: {\n      position: { base: 'bottom', sm: 'right' },\n    },\n  }}\n/>\n"})}),"\n",(0,b.jsxs)(c.p,{children:["Per-step responsive positioning via ",(0,b.jsx)(c.code,{children:"focusRevealProps"}),":"]}),"\n",(0,b.jsx)(c.pre,{children:(0,b.jsx)(c.code,{className:"language-tsx",children:"const steps: OnboardingTourStep[] = [\n  {\n    id: 'step1',\n    title: 'Welcome',\n    content: 'Hello!',\n    focusRevealProps: {\n      popoverProps: {\n        position: { base: 'top', md: 'right' },\n        offset: { base: 8, md: -4 },\n      },\n    },\n  },\n];\n"})}),"\n",(0,b.jsx)(c.p,{children:(0,b.jsxs)(c.strong,{children:["3. ",(0,b.jsx)(c.code,{children:"useOnboardingTour"})," hook has been removed from the public API"]})}),"\n",(0,b.jsxs)(c.p,{children:["This hook was internal and created isolated state disconnected from the ",(0,b.jsx)(c.code,{children:"<OnboardingTour>"})," component. All tour control is available through props and render functions:"]}),"\n",(0,b.jsx)(c.pre,{children:(0,b.jsx)(c.code,{className:"language-tsx",children:"// v2\nimport { useOnboardingTour } from '@gfazioli/mantine-onboarding-tour';\n\n// v3 — remove the import, use component props instead\n<OnboardingTour\n  content={(controller) => (\n    <div>Step {controller.currentStepIndex}</div>\n  )}\n/>;\n"})}),"\n",(0,b.jsx)(c.p,{children:(0,b.jsxs)(c.strong,{children:["4. ",(0,b.jsx)(c.code,{children:"OnboardingTourStep"})," now requires a generic for custom properties"]})}),"\n",(0,b.jsx)(c.pre,{children:(0,b.jsx)(c.code,{className:"language-tsx",children:"// v2\nconst steps: OnboardingTourStep[] = [\n  { id: 'step1', title: 'Hello', price: 9.99 },\n];\n\n// v3\nconst steps: OnboardingTourStep<{ price: number }>[] = [\n  { id: 'step1', title: 'Hello', price: 9.99 },\n];\n"})}),"\n",(0,b.jsx)(c.p,{children:(0,b.jsxs)(c.strong,{children:["5. ",(0,b.jsx)(c.code,{children:"popoverProps"})," type changed to ",(0,b.jsx)(c.code,{children:"ResponsivePopoverProps"})]})}),"\n",(0,b.jsxs)(c.p,{children:["The ",(0,b.jsx)(c.code,{children:"position"}),", ",(0,b.jsx)(c.code,{children:"offset"}),", ",(0,b.jsx)(c.code,{children:"width"}),", and ",(0,b.jsx)(c.code,{children:"arrowSize"})," properties now accept ",(0,b.jsx)(c.code,{children:"ResponsiveProp<T>"})," (a scalar or a breakpoint-to-value object). All other ",(0,b.jsx)(c.code,{children:"PopoverProps"})," work as before."]})]})}function gh(a={}){let{wrapper:c}={...dE(),...a.components};return c?(0,b.jsx)(c,{...a,children:(0,b.jsx)(gg,{...a})}):gg(a)}let gi={OnboardingTour:{selectors:{popoverContent:"The styles applied to the popover content",stepCounter:"The step counter, shown with `withStepCounter`",centered:"The dialog of a step whose id matches no element, shown in the middle of the screen",beacon:'A beacon in `mode="beacon"`: the button on a step target that opens the step',beaconPulse:"The disc that pulses behind a beacon, hidden once visited"},vars:{beacon:{"--onboarding-tour-beacon-size":"Beacon diameter, `12px` by default; the halo, the pulse and the 24px pointer area follow it","--onboarding-tour-beacon-color":"Beacon, pulse and visited ring color, the primary color by default (`beaconColor` prop)","--onboarding-tour-beacon-z-index":"Beacon z-index, `199` by default: raise it for targets inside a Modal"}},modifiers:[{modifier:"data-visited",selector:"beacon",condition:"Its step has been opened"},{modifier:"data-hidden",selector:"beacon",condition:"A step is open, or `hideVisitedBeacons` and visited"}]},OnboardingTourFocusReveal:{selectors:{focused:"Styles applied when component is focused",overlay:"Styles applied to overlay element"},vars:{},modifiers:[{modifier:"data-onboarding-tour-focus-reveal-focused",selector:"focused",value:"true | false"},{modifier:"data-onboarding-tour-focus-reveal-mode",selector:"focused",value:eC.join(" | ")}]}};a.s(["default",0,function(){return(0,b.jsxs)(d3.f,{children:[(0,b.jsx)(d2,{data:d4.f}),(0,b.jsx)(dP,{docgen:d5.default,componentsProps:["OnboardingTour","OnboardingTourTarget","OnboardingTourFocusReveal","OnboardingTourFocusRevealGroup"],componentPrefix:"OnboardingTour",componentsStyles:["OnboardingTour","OnboardingTourFocusReveal"],stylesApiData:gi,migrations:(0,b.jsx)(gh,{}),children:(0,b.jsx)(ge,{})})]})}],13321)},46588,(a,b,c)=>{(window.__NEXT_P=window.__NEXT_P||[]).push(["/",()=>a.r(13321)]),b.hot&&b.hot.dispose(function(){window.__NEXT_P.push(["/"])})},62248,a=>{a.v({contentWrapper:"G7prqW_contentWrapper",main:"G7prqW_main",tab:"G7prqW_tab",tabContent:"G7prqW_tabContent",tabIcon:"G7prqW_tabIcon",tabInner:"G7prqW_tabInner",tableOfContents:"G7prqW_tableOfContents",tabsWrapper:"G7prqW_tabsWrapper"})},29801,a=>{a.v({code:"vyJi-q_code",icon:"vyJi-q_icon",tab:"vyJi-q_tab"})},10674,a=>{a.v({code:"gnfoGa_code",li:"gnfoGa_li",link:"gnfoGa_link",paragraph:"gnfoGa_paragraph",title:"gnfoGa_title",titleLink:"gnfoGa_titleLink",titleOffset:"gnfoGa_titleOffset",ul:"gnfoGa_ul"})},25181,a=>{a.v({icon:"M-wpNq_icon",root:"M-wpNq_root"})},4469,a=>{a.v({description:"_5dxj5W_description",links:"_5dxj5W_links",root:"_5dxj5W_root",title:"_5dxj5W_title"})},86156,a=>{a.v({body:"V2HS7a_body",icon:"V2HS7a_icon",label:"V2HS7a_label",root:"V2HS7a_root"})},31052,a=>{a.v({root:"B48zWq_root",search:"B48zWq_search",searchIcon:"B48zWq_searchIcon",section:"B48zWq_section",title:"B48zWq_title"})},80104,a=>{a.v({group:"_8hCRvG_group",groupsHeader:"_8hCRvG_groupsHeader",root:"_8hCRvG_root",section:"_8hCRvG_section",title:"_8hCRvG_title"})},31434,a=>{a.v({code:"ppJXuq_code"})},67275,a=>{a.v({editPage:"oTL85a_editPage",editPageIcon:"oTL85a_editPageIcon",inner:"oTL85a_inner",items:"oTL85a_items",link:"oTL85a_link",title:"oTL85a_title",wrapper:"oTL85a_wrapper"})},90111,a=>{a.v({caption:"MhC5tq_caption",figure:"MhC5tq_figure",frame:"MhC5tq_frame",play:"MhC5tq_play",poster:"MhC5tq_poster",summary:"MhC5tq_summary",title:"MhC5tq_title",tutorial:"MhC5tq_tutorial"})},92106,a=>{a.v({custom:"OVMqeW_custom"})},79826,(a,b,c)=>{b.exports=JSON.parse('{"OnboardingTour":{"props":{"beaconColor":{"defaultValue":null,"description":"In <code>mode=\\"beacon\\"</code>, the beacons\' color: a theme color or any CSS color. Defaults to the primary color; <code>--onboarding-tour-beacon-color</code> sets it from CSS","name":"beaconColor","required":false,"type":{"name":"MantineColor"}},"beaconLabel":{"defaultValue":"(step, index, visited) => `Open tour step: ${step.title}`, plus ` (visited)`","description":"In <code>mode=\\"beacon\\"</code>, the accessible name of each beacon.","name":"beaconLabel","required":false,"type":{"name":"(step: OnboardingTourStep, index: number, visited: boolean) => string"}},"beaconOffset":{"defaultValue":"0","description":"In <code>mode=\\"beacon\\"</code>, how far the beacons move toward their targets\' centre, in pixels; negative values move them out. Accepts a responsive object.","name":"beaconOffset","required":false,"type":{"name":"ResponsiveProp<number>"}},"beaconPosition":{"defaultValue":"\'top-end\'","description":"In <code>mode=\\"beacon\\"</code>, where the beacons sit on their targets. Accepts a responsive object.","name":"beaconPosition","required":false,"type":{"name":"ResponsiveProp<OnboardingTourBeaconPosition>"}},"children":{"defaultValue":null,"description":"Child elements","name":"children","required":true,"type":{"name":"React.ReactNode"}},"closeOnEscape":{"defaultValue":"true","description":"Skip the tour when <code>Escape</code> is pressed.","name":"closeOnEscape","required":false,"type":{"name":"boolean"}},"closeOnOverlayClick":{"defaultValue":"false","description":"Skip the tour when the overlay around the highlighted element is clicked.","name":"closeOnOverlayClick","required":false,"type":{"name":"boolean"}},"content":{"defaultValue":null,"description":"Content of the tour. You can also pass a React component here","name":"content","required":false,"type":{"name":"ReactNode | ((tourController: Readonly<{ tour: OnboardingTourStep<Record<string, unknown>>[]; currentStep: OnboardingTourStep<Record<string, unknown>>; ... 8 more ...; options: OnboardingTourOptions<...>; }>) => ReactNode)"}},"cutoutPadding":{"defaultValue":null,"description":"Padding around the cutout highlight area in pixels. Default: <code>8</code>","name":"cutoutPadding","required":false,"type":{"name":"number"}},"cutoutRadius":{"defaultValue":null,"description":"Border radius of the cutout highlight area in pixels. Use a large value (e.g. <code>9999</code>) for circular elements. Default: <code>8</code>","name":"cutoutRadius","required":false,"type":{"name":"number"}},"defaultStep":{"defaultValue":"0","description":"Step an uncontrolled tour starts from.","name":"defaultStep","required":false,"type":{"name":"number"}},"endStepNavigation":{"defaultValue":null,"description":"Navigation end button label or Component. used when the tour is over and is not in loop","name":"endStepNavigation","required":false,"type":{"name":"ReactNode | ((tourController: Readonly<{ tour: OnboardingTourStep<Record<string, unknown>>[]; currentStep: OnboardingTourStep<Record<string, unknown>>; ... 8 more ...; options: OnboardingTourOptions<...>; }>) => ReactNode)"}},"focusRevealProps":{"defaultValue":null,"description":"Props passed to FocusReveal","name":"focusRevealProps","required":false,"type":{"name":"OnboardingTourFocusRevealProps | ((tourController: Readonly<{ tour: OnboardingTourStep<Record<string, unknown>>[]; currentStep: OnboardingTourStep<Record<string, unknown>>; ... 8 more ...; options: OnboardingTourOptions<...>; }>) => OnboardingTourFocusRevealProps) | undefined"}},"footer":{"defaultValue":null,"description":"Footer of the tour. You can also pass a React component here","name":"footer","required":false,"type":{"name":"ReactNode | ((tourController: Readonly<{ tour: OnboardingTourStep<Record<string, unknown>>[]; currentStep: OnboardingTourStep<Record<string, unknown>>; ... 8 more ...; options: OnboardingTourOptions<...>; }>) => ReactNode)"}},"header":{"defaultValue":null,"description":"Header of the tour. You can also pass a React component here","name":"header","required":false,"type":{"name":"ReactNode | ((tourController: Readonly<{ tour: OnboardingTourStep<Record<string, unknown>>[]; currentStep: OnboardingTourStep<Record<string, unknown>>; ... 8 more ...; options: OnboardingTourOptions<...>; }>) => ReactNode)"}},"hideVisitedBeacons":{"defaultValue":"false","description":"In <code>mode=\\"beacon\\"</code>, hide the beacons whose step was opened. The tour ends once none is left.","name":"hideVisitedBeacons","required":false,"type":{"name":"boolean"}},"loop":{"defaultValue":null,"description":"Loop the tour","name":"loop","required":false,"type":{"name":"boolean"}},"mode":{"defaultValue":"\'guided\'","description":"<code>guided</code> runs the steps in order. <code>beacon</code> puts a pulsing beacon on every step\'s target and opens a step when its beacon is clicked, in any order; closing the step brings the beacons back.","name":"mode","required":false,"type":{"name":"\\"beacon\\" | \\"guided\\"","raw":"\\"beacon\\" | \\"guided\\" | undefined","value":[{"value":"undefined"},{"value":"\\"beacon\\""},{"value":"\\"guided\\""}]}},"nextStepNavigation":{"defaultValue":null,"description":"Navigation next button label or Component","name":"nextStepNavigation","required":false,"type":{"name":"ReactNode | ((tourController: Readonly<{ tour: OnboardingTourStep<Record<string, unknown>>[]; currentStep: OnboardingTourStep<Record<string, unknown>>; ... 8 more ...; options: OnboardingTourOptions<...>; }>) => ReactNode)"}},"onBeaconOpen":{"defaultValue":null,"description":"In <code>mode=\\"beacon\\"</code>, called with the index of the step whose beacon was clicked","name":"onBeaconOpen","required":false,"type":{"name":"(step: number) => void"}},"onOnboardingTourChange":{"defaultValue":null,"description":"Triggered when the active step changes","name":"onOnboardingTourChange","required":false,"type":{"name":"(tourStep: OnboardingTourStep<Record<string, unknown>>) => void"}},"onOnboardingTourComplete":{"defaultValue":null,"description":"Triggered when the tour is completed (user finishes the last step)","name":"onOnboardingTourComplete","required":false,"type":{"name":"() => void"}},"onOnboardingTourEnd":{"defaultValue":null,"description":"Triggered when the tour ends (always called, whether completed or skipped)","name":"onOnboardingTourEnd","required":false,"type":{"name":"() => void"}},"onOnboardingTourSkip":{"defaultValue":null,"description":"Triggered when the tour is skipped (user clicks Skip)","name":"onOnboardingTourSkip","required":false,"type":{"name":"() => void"}},"onOnboardingTourStart":{"defaultValue":null,"description":"Triggered when the tour starts","name":"onOnboardingTourStart","required":false,"type":{"name":"() => void"}},"onStepChange":{"defaultValue":null,"description":"Called with the step the tour moves to (Next, Back, a stepper click, the arrow keys or the controller). Not called when the tour starts or ends","name":"onStepChange","required":false,"type":{"name":"(step: number) => void"}},"onStepClose":{"defaultValue":null,"description":"Called with the index of each step that closes: before the next step opens, and when the tour ends (completed, skipped, Escape, overlay click). Each step can also take its own <code>onStepClose</code>","name":"onStepClose","required":false,"type":{"name":"(step: number) => void"}},"onStepOpen":{"defaultValue":null,"description":"Called with the index of each step that opens. Each step can also take its own <code>onStepOpen</code>","name":"onStepOpen","required":false,"type":{"name":"(step: number) => void"}},"prevStepNavigation":{"defaultValue":null,"description":"Navigation prev button label or Component","name":"prevStepNavigation","required":false,"type":{"name":"ReactNode | ((tourController: Readonly<{ tour: OnboardingTourStep<Record<string, unknown>>[]; currentStep: OnboardingTourStep<Record<string, unknown>>; ... 8 more ...; options: OnboardingTourOptions<...>; }>) => ReactNode)"}},"returnFocus":{"defaultValue":"true","description":"Give the focus back to the element that had it when the tour started, once the tour ends.","name":"returnFocus","required":false,"type":{"name":"boolean"}},"skipNavigation":{"defaultValue":null,"description":"Navigation close button label or Component","name":"skipNavigation","required":false,"type":{"name":"ReactNode | ((tourController: Readonly<{ tour: OnboardingTourStep<Record<string, unknown>>[]; currentStep: OnboardingTourStep<Record<string, unknown>>; ... 8 more ...; options: OnboardingTourOptions<...>; }>) => ReactNode)"}},"started":{"defaultValue":null,"description":"Controlled started state","name":"started","required":true,"type":{"name":"boolean"}},"step":{"defaultValue":null,"description":"Controlled current step, zero-based: bind the tour to your own state (a URL parameter, saved progress). Next, Back, the stepper and the controller then call <code>onStepChange</code> instead of moving the tour. Out-of-range values are clamped to the first or last step","name":"step","required":false,"type":{"name":"number"}},"stepCounterLabel":{"defaultValue":"(current, total) => `${current} of ${total}`","description":"Step counter text. Receives the 1-based current step and the total number of steps.","name":"stepCounterLabel","required":false,"type":{"name":"(current: number, total: number) => ReactNode"}},"stepTransitionDuration":{"defaultValue":"0","description":"Milliseconds the cutout and the popover take to glide from one step to the next; <code>0</code> jumps, as before 4.2.0. Always <code>0</code> with <code>prefers-reduced-motion</code>. Core Tour\'s default is <code>300</code>.","name":"stepTransitionDuration","required":false,"type":{"name":"number"}},"stepper":{"defaultValue":null,"description":"Stepper component","name":"stepper","required":false,"type":{"name":"((tourController: Readonly<{ tour: OnboardingTourStep<Record<string, unknown>>[]; currentStep: OnboardingTourStep<Record<string, unknown>>; ... 8 more ...; options: OnboardingTourOptions<...>; }>) => ReactNode) | undefined"}},"stepperProps":{"defaultValue":null,"description":"Stepper props","name":"stepperProps","required":false,"type":{"name":"Omit<StepperProps, \\"children\\">"}},"stepperStepProps":{"defaultValue":null,"description":"Stepper.Step props","name":"stepperStepProps","required":false,"type":{"name":"Omit<StepperStepProps, \\"children\\">"}},"targetFallback":{"defaultValue":"\'center\'","description":"What a step does when its <code>target</code> is not in the page once <code>targetTimeout</code> has passed: <code>center</code> shows it in the middle of the screen, <code>skip</code> moves on in the direction the tour was going.","name":"targetFallback","required":false,"type":{"name":"\\"center\\" | \\"skip\\"","raw":"\\"center\\" | \\"skip\\" | undefined","value":[{"value":"undefined"},{"value":"\\"center\\""},{"value":"\\"skip\\""}]}},"targetTimeout":{"defaultValue":"2000","description":"Milliseconds to wait for a step\'s <code>target</code> that is not in the page yet, before <code>targetFallback</code> applies. The page stays watched while the step is open, so a target that appears later is still picked up.","name":"targetTimeout","required":false,"type":{"name":"number"}},"title":{"defaultValue":null,"description":"Title of the tour. You can also pass a React component here","name":"title","required":false,"type":{"name":"ReactNode | ((tourController: Readonly<{ tour: OnboardingTourStep<Record<string, unknown>>[]; currentStep: OnboardingTourStep<Record<string, unknown>>; ... 8 more ...; options: OnboardingTourOptions<...>; }>) => ReactNode)"}},"tour":{"defaultValue":null,"description":"","name":"tour","required":true,"type":{"name":"OnboardingTourStep[]"}},"trapFocus":{"defaultValue":"true","description":"Keep the keyboard focus inside the open step while the overlay is shown: Tab and Shift+Tab cycle through the popover and, unless <code>disableTargetInteraction</code> blocks it, the highlighted element. Turn it off if your app manages the focus itself.","name":"trapFocus","required":false,"type":{"name":"boolean"}},"withAutoFocus":{"defaultValue":null,"description":"Move the keyboard focus into the popover when a step opens, so keyboard and screen reader users land on it","name":"withAutoFocus","required":false,"type":{"name":"boolean"}},"withKeyboardNavigation":{"defaultValue":"true","description":"Navigate the steps with the arrow keys (<code>→</code> next, <code>←</code> previous, mirrored in RTL). Ignored while the focus is inside the highlighted element or a field that uses the arrows itself.","name":"withKeyboardNavigation","required":false,"type":{"name":"boolean"}},"withNextButton":{"defaultValue":null,"description":"Show the next button","name":"withNextButton","required":false,"type":{"name":"boolean"}},"withPrevButton":{"defaultValue":null,"description":"Show the previous button","name":"withPrevButton","required":false,"type":{"name":"boolean"}},"withSkipButton":{"defaultValue":null,"description":"Show the skip button","name":"withSkipButton","required":false,"type":{"name":"boolean"}},"withStepCounter":{"defaultValue":null,"description":"Show a step counter (e.g. \\"2 of 5\\") between the skip and the navigation buttons. Changes are announced to screen readers.","name":"withStepCounter","required":false,"type":{"name":"boolean"}},"withStepper":{"defaultValue":null,"description":"Show the stepper","name":"withStepper","required":false,"type":{"name":"boolean"}}}},"OnboardingTourTarget":{"props":{"children":{"defaultValue":null,"description":"Target element","name":"children","required":true,"type":{"name":"React.ReactNode"}},"focusRevealProps":{"defaultValue":null,"description":"Props passed to FocusReveal","name":"focusRevealProps","required":false,"type":{"name":"OnboardingTourFocusRevealProps | ((tourController: Readonly<{ tour: OnboardingTourStep<Record<string, unknown>>[]; currentStep: OnboardingTourStep<Record<string, unknown>>; ... 8 more ...; options: OnboardingTourOptions<...>; }>) => OnboardingTourFocusRevealProps) | undefined"}},"id":{"defaultValue":null,"description":"The <code>data-onboarding-tour-id</code> attribute of the target element","name":"id","required":true,"type":{"name":"string"}},"refProp":{"defaultValue":null,"description":"Key of the prop that should be used to get element ref","name":"refProp","required":false,"type":{"name":"string"}}}},"OnboardingTourFocusReveal":{"description":"Resolve a ResponsiveProp using useMatches. Always called (hooks rules). An object without `base`\\n(`{ sm: \'left\' }`) gives `undefined` below its first breakpoint: the popover then uses Popover\'s\\nown default.","props":{}},"OnboardingTourFocusReveal.Group":{"props":{"children":{"defaultValue":null,"description":"Content","name":"children","required":false,"type":{"name":"React.ReactNode"}},"focusedMode":{"defaultValue":null,"description":"OnboardingTourFocusReveal mode/effects when focused","name":"focusedMode","required":false,"type":{"name":"\\"border\\" | \\"none\\" | \\"elastic\\" | \\"glow\\" | \\"glow-blue\\" | \\"glow-green\\" | \\"glow-red\\" | \\"pulse\\" | \\"rotate\\" | \\"scale\\" | \\"shake\\" | \\"zoom\\"","raw":"\\"border\\" | \\"none\\" | \\"elastic\\" | \\"glow\\" | \\"glow-blue\\" | \\"glow-green\\" | \\"glow-red\\" | \\"pulse\\" | \\"rotate\\" | \\"scale\\" | \\"shake\\" | \\"zoom\\" | undefined","value":[{"value":"undefined"},{"value":"\\"border\\""},{"value":"\\"none\\""},{"value":"\\"elastic\\""},{"value":"\\"glow\\""},{"value":"\\"glow-blue\\""},{"value":"\\"glow-green\\""},{"value":"\\"glow-red\\""},{"value":"\\"pulse\\""},{"value":"\\"rotate\\""},{"value":"\\"scale\\""},{"value":"\\"shake\\""},{"value":"\\"zoom\\""}]}},"overlayProps":{"defaultValue":null,"description":"Props passed down to <code>Overlay</code> component","name":"overlayProps","required":false,"type":{"name":"OverlayProps & ElementProps<\\"div\\">"}},"popoverProps":{"defaultValue":null,"description":"Props passed down to the <code>Popover</code> component. Position, offset, width, and arrowSize accept responsive objects.","name":"popoverProps","required":false,"type":{"name":"ResponsivePopoverProps"}},"transitionProps":{"defaultValue":null,"description":"Props passed down to the <code>Transition</code> component that used to animate the Overlay, use to configure duration and animation type, <code>{ duration: 150, transition: \'fade\' }</code> by default","name":"transitionProps","required":false,"type":{"name":"TransitionProps"}},"withOverlay":{"defaultValue":null,"description":"Will render overlay if set to <code>true</code>","name":"withOverlay","required":false,"type":{"name":"boolean"}},"withReveal":{"defaultValue":null,"description":"Indicator if element should be revealed. Default <code>false</code>","name":"withReveal","required":false,"type":{"name":"boolean"}}}},"OnboardingTourFocusRevealGroup":{"props":{"children":{"defaultValue":null,"description":"Content","name":"children","required":false,"type":{"name":"React.ReactNode"}},"focusedMode":{"defaultValue":null,"description":"OnboardingTourFocusReveal mode/effects when focused","name":"focusedMode","required":false,"type":{"name":"\\"border\\" | \\"none\\" | \\"elastic\\" | \\"glow\\" | \\"glow-blue\\" | \\"glow-green\\" | \\"glow-red\\" | \\"pulse\\" | \\"rotate\\" | \\"scale\\" | \\"shake\\" | \\"zoom\\"","raw":"\\"border\\" | \\"none\\" | \\"elastic\\" | \\"glow\\" | \\"glow-blue\\" | \\"glow-green\\" | \\"glow-red\\" | \\"pulse\\" | \\"rotate\\" | \\"scale\\" | \\"shake\\" | \\"zoom\\" | undefined","value":[{"value":"undefined"},{"value":"\\"border\\""},{"value":"\\"none\\""},{"value":"\\"elastic\\""},{"value":"\\"glow\\""},{"value":"\\"glow-blue\\""},{"value":"\\"glow-green\\""},{"value":"\\"glow-red\\""},{"value":"\\"pulse\\""},{"value":"\\"rotate\\""},{"value":"\\"scale\\""},{"value":"\\"shake\\""},{"value":"\\"zoom\\""}]}},"overlayProps":{"defaultValue":null,"description":"Props passed down to <code>Overlay</code> component","name":"overlayProps","required":false,"type":{"name":"OverlayProps & ElementProps<\\"div\\">"}},"popoverProps":{"defaultValue":null,"description":"Props passed down to the <code>Popover</code> component. Position, offset, width, and arrowSize accept responsive objects.","name":"popoverProps","required":false,"type":{"name":"ResponsivePopoverProps"}},"transitionProps":{"defaultValue":null,"description":"Props passed down to the <code>Transition</code> component that used to animate the Overlay, use to configure duration and animation type, <code>{ duration: 150, transition: \'fade\' }</code> by default","name":"transitionProps","required":false,"type":{"name":"TransitionProps"}},"withOverlay":{"defaultValue":null,"description":"Will render overlay if set to <code>true</code>","name":"withOverlay","required":false,"type":{"name":"boolean"}},"withReveal":{"defaultValue":null,"description":"Indicator if element should be revealed. Default <code>false</code>","name":"withReveal","required":false,"type":{"name":"boolean"}}}}}')},3828,(a,b,c)=>{b.exports=a.r(26990)}]);