import{j as e}from"./jsx-runtime-D_zvdyIk.js";import{r as y,e as I}from"./iframe-CBhxbFT3.js";import{c as x}from"./createLucideIcon-bKDzMzyZ.js";import"./preload-helper-D9Z9MdNV.js";/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],D=x("chevron-down",A);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q=[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]],j=x("chevron-up",q);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R=[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]],V=x("database",R);/**
 * @license lucide-react v0.542.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const E=[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],L=x("loader-circle",E);function N({data:p,columns:h,loading:f=!1,selectable:c=!1,onRowSelect:b}){const[r,g]=y.useState([]),[n,w]=y.useState(null),v=t=>{let s=[];r.includes(t)?s=r.filter(l=>l!==t):s=[...r,t],g(s),b?.(s)},k=()=>{const s=r.length===a.length&&a.length>0?[]:[...a];g(s),b?.(s)},S=t=>{if(!t.sortable)return;let s="asc";n?.key===t.dataIndex&&n.direction==="asc"&&(s="desc"),w({key:t.dataIndex,direction:s})},a=I.useMemo(()=>n?[...p].sort((t,s)=>{const l=t[n.key],o=s[n.key];return l<o?n.direction==="asc"?-1:1:l>o?n.direction==="asc"?1:-1:0}):p,[p,n]),T=t=>t.sortable?n?.key!==t.dataIndex?e.jsx(j,{className:"w-4 h-4 opacity-30"}):n.direction==="asc"?e.jsx(j,{className:"w-4 h-4 text-blue-600"}):e.jsx(D,{className:"w-4 h-4 text-blue-600"}):null,C=r.length===a.length&&a.length>0,_=r.length>0&&r.length<a.length;return e.jsxs("div",{className:"bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden",children:[c&&r.length>0&&e.jsx("div",{className:"px-6 py-3 bg-blue-50 border-b border-blue-100",children:e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("span",{className:"text-sm font-medium text-blue-800",children:[r.length," of ",a.length," rows selected"]}),e.jsx("button",{onClick:()=>g([]),className:"text-xs text-blue-600 hover:text-blue-800 font-medium",children:"Clear selection"})]})}),e.jsx("div",{className:"overflow-x-auto",children:f?e.jsx("div",{className:"flex items-center justify-center py-16",children:e.jsxs("div",{className:"flex flex-col items-center space-y-3",children:[e.jsx(L,{className:"w-8 h-8 animate-spin text-blue-600"}),e.jsx("p",{className:"text-slate-500 font-medium",children:"Loading data..."})]})}):e.jsxs("table",{className:"min-w-full divide-y divide-slate-200",children:[e.jsx("thead",{className:"bg-gradient-to-r from-slate-50 to-slate-100",children:e.jsxs("tr",{children:[c&&e.jsx("th",{className:"px-6 py-4 text-left",children:e.jsx("div",{className:"flex items-center",children:e.jsx("input",{type:"checkbox",checked:C,ref:t=>{t&&(t.indeterminate=_)},onChange:k,className:`w-4 h-4 text-blue-600 bg-white border-2 border-slate-300 rounded 
                          focus:ring-blue-500 focus:ring-2 transition-colors duration-150`})})}),h.map(t=>e.jsx("th",{onClick:()=>S(t),className:`px-6 py-4 text-left text-xs font-bold text-slate-700 uppercase tracking-wider
                      ${t.sortable?"cursor-pointer hover:bg-slate-200 transition-colors duration-150 select-none":""}`,children:e.jsxs("div",{className:"flex items-center space-x-2 group",children:[e.jsx("span",{children:t.title}),t.sortable&&e.jsx("div",{className:"flex flex-col",children:T(t)})]})},t.key))]})}),e.jsx("tbody",{className:"bg-white divide-y divide-slate-200",children:a.length===0?e.jsx("tr",{children:e.jsx("td",{colSpan:h.length+(c?1:0),className:"px-6 py-16 text-center",children:e.jsxs("div",{className:"flex flex-col items-center space-y-3",children:[e.jsx(V,{className:"w-12 h-12 text-slate-300"}),e.jsxs("div",{children:[e.jsx("p",{className:"text-slate-500 font-medium",children:"No data available"}),e.jsx("p",{className:"text-slate-400 text-sm mt-1",children:"There are no records to display at this time."})]})]})})}):a.map((t,s)=>{const l=r.includes(t);return e.jsxs("tr",{className:`transition-colors duration-150 hover:bg-slate-50 
                        ${l?"bg-blue-50 hover:bg-blue-100":""}`,children:[c&&e.jsx("td",{className:"px-6 py-4 whitespace-nowrap",children:e.jsx("input",{type:"checkbox",checked:l,onChange:()=>v(t),className:`w-4 h-4 text-blue-600 bg-white border-2 border-slate-300 rounded 
                              focus:ring-blue-500 focus:ring-2 transition-colors duration-150`})}),h.map(o=>e.jsx("td",{className:"px-6 py-4 whitespace-nowrap text-sm text-slate-900",children:e.jsx("span",{className:"font-medium",children:String(t[o.dataIndex])})},o.key))]},s)})})]})}),!f&&a.length>0&&e.jsx("div",{className:"px-6 py-3 bg-slate-50 border-t border-slate-200",children:e.jsxs("div",{className:"flex items-center justify-between",children:[e.jsxs("span",{className:"text-sm text-slate-600",children:["Showing ",a.length," ",a.length===1?"row":"rows"]}),c&&e.jsxs("span",{className:"text-sm text-slate-600",children:[r.length," selected"]})]})})]})}N.__docgenInfo={description:"",methods:[],displayName:"DataTable",props:{data:{required:!0,tsType:{name:"Array",elements:[{name:"T"}],raw:"T[]"},description:""},columns:{required:!0,tsType:{name:"Array",elements:[{name:"Column",elements:[{name:"T"}],raw:"Column<T>"}],raw:"Column<T>[]"},description:""},loading:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},selectable:{required:!1,tsType:{name:"boolean"},description:"",defaultValue:{value:"false",computed:!1}},onRowSelect:{required:!1,tsType:{name:"signature",type:"function",raw:"(selectedRows: T[]) => void",signature:{arguments:[{type:{name:"Array",elements:[{name:"T"}],raw:"T[]"},name:"selectedRows"}],return:{name:"void"}}},description:""}}};const $=[{id:1,name:"Alice",age:25},{id:2,name:"Bob",age:30},{id:3,name:"Charlie",age:22}],M=[{key:"name",title:"Name",dataIndex:"name",sortable:!0},{key:"age",title:"Age",dataIndex:"age",sortable:!0}],F={title:"Components/DataTable",component:N,args:{data:$,columns:M}},i={},d={args:{selectable:!0}},m={args:{loading:!0}},u={args:{data:[]}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    selectable: true
  }
}`,...d.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    loading: true
  }
}`,...m.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    data: []
  }
}`,...u.parameters?.docs?.source}}};const G=["Default","Selectable","Loading","Empty"];export{i as Default,u as Empty,m as Loading,d as Selectable,G as __namedExportsOrder,F as default};
