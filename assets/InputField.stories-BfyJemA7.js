import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{r as T}from"./iframe-CBhxbFT3.js";import{c as x}from"./createLucideIcon-bKDzMzyZ.js";import"./preload-helper-D9Z9MdNV.js";/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _=[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]],F=x("eye-off",_);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const V=[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]],P=x("eye",V);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],O=x("x",L),I=({value:t="",onChange:m,label:v,placeholder:k,helperText:w,errorMessage:y,disabled:p=!1,invalid:a=!1,variant:j="outlined",size:s="md",type:r="text",clearable:f=!0})=>{const[b,q]=T.useState(!1),[g,N]=T.useState(!1),E=s==="sm"?"px-3 py-2 text-sm":s==="lg"?"px-4 py-4 text-lg":"px-4 py-3 text-base",S=()=>{const o="transition-all duration-200 ease-in-out";return j==="filled"?`${o} bg-slate-50 border-2 border-slate-200 hover:bg-slate-100 hover:border-slate-300 ${g?"bg-white border-blue-500 shadow-lg shadow-blue-100":""} ${a?"border-red-400 bg-red-50 hover:border-red-500":""}`:j==="ghost"?`${o} bg-transparent border-0 border-b-2 border-slate-300 rounded-none hover:border-slate-400 ${g?"border-blue-500 shadow-lg shadow-blue-50":""} ${a?"border-red-400 hover:border-red-500":""}`:`${o} bg-white border-2 border-slate-200 hover:border-slate-300 ${g?"border-blue-500 shadow-lg shadow-blue-100":""} ${a?"border-red-400 hover:border-red-500":""}`},C=()=>{m&&m({target:{value:""}})},$=s==="sm"?"p-1":s==="lg"?"p-2":"p-1.5",h=s==="sm"?14:s==="lg"?20:16,M=f&&t&&r==="password"?"pr-20":f&&t||r==="password"?"pr-12":"pr-4";return e.jsxs("div",{className:"flex flex-col mb-6",children:[v&&e.jsx("label",{className:"mb-2 text-sm font-semibold text-slate-700 tracking-wide",children:v}),e.jsxs("div",{className:"relative group",children:[e.jsx("input",{type:r==="password"&&b?"text":r,value:t,onChange:m,placeholder:k,disabled:p,onFocus:()=>N(!0),onBlur:()=>N(!1),className:`w-full rounded-xl outline-none ${E} ${S()} ${M} 
            placeholder:text-slate-400 placeholder:font-normal
            disabled:bg-slate-100 disabled:text-slate-400 disabled:cursor-not-allowed
            disabled:border-slate-200 focus:outline-none`}),e.jsxs("div",{className:"absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center space-x-1",children:[f&&t&&e.jsx("button",{type:"button",className:`${$} text-slate-400 hover:text-slate-600 hover:bg-slate-100 
                rounded-lg transition-all duration-150 ease-in-out transform hover:scale-105
                disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100`,onClick:C,disabled:p,children:e.jsx(O,{size:h})}),r==="password"&&e.jsx("button",{type:"button",className:`${$} text-slate-400 hover:text-slate-600 hover:bg-slate-100 
                rounded-lg transition-all duration-150 ease-in-out transform hover:scale-105
                disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100`,onClick:()=>q(!b),disabled:p,children:b?e.jsx(F,{size:h}):e.jsx(P,{size:h})})]})]}),e.jsxs("div",{className:"mt-2 min-h-5",children:[w&&!a&&e.jsxs("span",{className:"text-xs text-slate-500 font-medium flex items-center",children:[e.jsx("div",{className:"w-1 h-1 bg-slate-400 rounded-full mr-2"}),w]}),a&&y&&e.jsxs("span",{className:"text-xs text-red-500 font-medium flex items-center animate-pulse",children:[e.jsx("div",{className:"w-1 h-1 bg-red-500 rounded-full mr-2"}),y]})]})]})};I.__docgenInfo={description:"",methods:[],displayName:"InputField",props:{value:{required:!1,tsType:{name:"string"},description:"",defaultValue:{value:'""',computed:!1}},onChange:{required:!1,tsType:{name:"signature",type:"function",raw:"(e: React.ChangeEvent<HTMLInputElement>) => void",signature:{arguments:[{type:{name:"ReactChangeEvent",raw:"React.ChangeEvent<HTMLInputElement>",elements:[{name:"HTMLInputElement"}]},name:"e"}],return:{name:"void"}}},description:""},label:{required:!1,tsType:{name:"string"},description:""},placeholder:{required:!1,tsType:{name:"string"},description:""},helperText:{required:!1,tsType:{name:"string"},description:""},errorMessage:{required:!1,tsType:{name:"string"},description:""},disabled:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},invalid:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},variant:{required:!1,tsType:{name:"union",raw:'"filled" | "outlined" | "ghost"',elements:[{name:"literal",value:'"filled"'},{name:"literal",value:'"outlined"'},{name:"literal",value:'"ghost"'}]},description:"",defaultValue:{value:'"outlined"',computed:!1}},size:{required:!1,tsType:{name:"union",raw:'"sm" | "md" | "lg"',elements:[{name:"literal",value:'"sm"'},{name:"literal",value:'"md"'},{name:"literal",value:'"lg"'}]},description:"",defaultValue:{value:'"md"',computed:!1}},type:{required:!1,tsType:{name:"union",raw:'"text" | "password"',elements:[{name:"literal",value:'"text"'},{name:"literal",value:'"password"'}]},description:"",defaultValue:{value:'"text"',computed:!1}},clearable:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"true",computed:!1}}}};const G={title:"Components/InputField",component:I,args:{label:"Username",placeholder:"Enter text"}},l={},n={args:{variant:"filled"}},d={args:{variant:"outlined"}},i={args:{variant:"ghost"}},c={args:{invalid:!0,errorMessage:"Invalid input"}},u={args:{type:"password",label:"Password"}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:"{}",...l.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "filled"
  }
}`,...n.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "outlined"
  }
}`,...d.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "ghost"
  }
}`,...i.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    invalid: true,
    errorMessage: "Invalid input"
  }
}`,...c.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    type: "password",
    label: "Password"
  }
}`,...u.parameters?.docs?.source}}};const B=["Default","Filled","Outlined","Ghost","Invalid","Password"];export{l as Default,n as Filled,i as Ghost,c as Invalid,d as Outlined,u as Password,B as __namedExportsOrder,G as default};
