import{u as N,r as l,a as y,j as e,b as x}from"./app-DKLK1lnx.js";import{A as v}from"./AdminLayout-BrrTcm-F.js";/* empty css            */import"./button-D2EiZeyk.js";import"./createLucideIcon-D0IVfyed.js";import"./user-BHlUZWdz.js";import"./arrow-left-z2V8dKP-.js";function z(){const{expenses:n}=N().props,[i,r]=l.useState(null),[a,o]=l.useState(!1),[u,t]=l.useState(null),{data:c,setData:m,post:p,processing:h,errors:d,reset:b}=y({amount:"",description:""}),g=s=>{s.preventDefault(),p("/admin/add-expenses",{onSuccess:()=>b()})},f=s=>{o(!0),t(null),x.delete(`/admin/expense/${s}`,{preserveScroll:!0,onFinish:()=>o(!1),onSuccess:()=>{t("success"),setTimeout(()=>{r(null),t(null)},1500)}})};return e.jsxs(v,{children:[e.jsxs("div",{className:"mb-4",children:[e.jsx("h1",{className:"text-xl font-semibold text-gray-900",children:"NGO Expenses"}),e.jsx("p",{className:"text-sm text-gray-500 mt-1",children:"Track and manage NGO spending"})]}),e.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-4 items-start",children:[e.jsxs("div",{className:"bg-white rounded-md p-3",children:[e.jsx("h2",{className:"text-sm font-semibold text-gray-900 mb-4",children:"Add Expense"}),e.jsxs("form",{onSubmit:g,className:"space-y-4",children:[e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-medium text-gray-600 mb-1",children:"Amount"}),e.jsx("input",{type:"number",value:c.amount,onChange:s=>m("amount",s.target.value),className:`
 w-full h-10 px-3 rounded-md
 border border-gray-300
 text-sm text-gray-700
 focus:outline-none
 focus:ring-2 focus:ring-red-200
 focus:border-red-300
`}),d.amount&&e.jsx("p",{className:"text-xs text-red-700 mt-1",children:d.amount})]}),e.jsxs("div",{children:[e.jsx("label",{className:"block text-xs font-medium text-gray-600 mb-1",children:"Description"}),e.jsx("textarea",{rows:"3",value:c.description,onChange:s=>m("description",s.target.value),className:`
 w-full px-3 py-2 rounded-md
 border border-gray-300
 text-sm text-gray-700
 resize-none
 focus:outline-none
 focus:ring-2 focus:ring-red-200
 focus:border-red-300
`}),d.description&&e.jsx("p",{className:"text-xs text-red-700 mt-1",children:d.description})]}),e.jsx("button",{type:"submit",disabled:h,className:`
 w-full h-10 rounded-md text-sm font-medium
 bg-red-800 text-white
 hover:bg-red-900 transition
 disabled:opacity-60
`,children:"Save Expense"})]})]}),e.jsxs("div",{className:"lg:col-span-2 bg-white rounded-md p-3",children:[e.jsx("h2",{className:"text-sm font-semibold text-gray-900 mb-4",children:"Expense History"}),e.jsx("div",{className:"space-y-3",children:n?.data?.length===0?e.jsx("p",{className:"text-sm text-gray-500",children:"No expenses recorded"}):n.data.map(s=>e.jsxs("div",{className:`
 bg-gray-50 rounded-md p-4
 hover:bg-red-50/40 transition
`,children:[e.jsxs("div",{className:"flex items-center justify-between mb-1",children:[e.jsxs("p",{className:"text-sm font-semibold text-red-800",children:["₹ ",s.amount]}),e.jsx("span",{className:"text-xs text-gray-400 whitespace-nowrap",children:s.date})]}),e.jsx("p",{className:"text-sm text-gray-700 leading-relaxed",children:s.description}),e.jsx("div",{className:"mt-3 flex justify-end",children:e.jsxs("button",{onClick:()=>r(s.id),className:"h-7 px-3 rounded-md bg-white border border-gray-200 text-[10px] font-bold text-red-700 hover:bg-red-50 transition",children:[e.jsx("i",{className:"fas fa-trash mr-1"}),"Delete"]})})]},s.id))}),n.links.length>1&&e.jsx("div",{className:"mt-5 flex justify-end gap-1 flex-wrap",children:n.links.map((s,j)=>e.jsx("button",{disabled:!s.url,onClick:()=>s.url&&x.get(s.url,{},{preserveState:!0}),className:`
 min-w-8 h-8 px-2 rounded-md text-xs
 ${s.active?"bg-red-800 text-white":"bg-white text-gray-600 hover:bg-red-50"}
 ${!s.url&&"opacity-40 cursor-not-allowed"}
`,dangerouslySetInnerHTML:{__html:s.label}},j))})]})]}),i&&e.jsxs("div",{className:"fixed inset-0 z-[100] flex items-center justify-center p-4",children:[e.jsx("div",{className:"fixed inset-0 bg-gray-900/60 backdrop-blur-sm",onClick:()=>{a||(r(null),t(null))}}),e.jsxs("div",{className:"bg-white w-full max-w-sm rounded-md p-4 text-center relative z-10 animate-in fade-in zoom-in-95 duration-200",children:[e.jsx("div",{className:"w-14 h-14 bg-red-50 rounded-md flex items-center justify-center text-red-600 mx-auto mb-4",children:e.jsx("i",{className:"fas fa-trash-alt text-xl"})}),e.jsx("h3",{className:"text-lg font-black text-gray-900 mb-2",children:"Delete this expense?"}),e.jsx("p",{className:"text-xs font-medium text-gray-500 leading-relaxed mb-4",children:"This will permanently remove the expense entry. Are you sure you want to proceed?"}),u==="success"&&e.jsx("div",{className:"mb-4 rounded-md bg-emerald-50 border border-emerald-100 p-2 text-emerald-700 text-xs font-bold",children:"Expense deleted successfully."}),e.jsxs("div",{className:"flex gap-3",children:[e.jsx("button",{onClick:()=>{r(null),t(null)},disabled:a,className:"flex-1 h-11 rounded-md bg-gray-100 text-xs font-bold text-gray-600 hover:bg-gray-200 transition",children:"Cancel"}),e.jsx("button",{onClick:()=>f(i),disabled:a,className:"flex-1 h-11 rounded-md bg-red-800 text-white text-xs font-bold hover:bg-red-900 transition disabled:opacity-70",children:a?e.jsxs("span",{className:"inline-flex items-center gap-2",children:[e.jsx("span",{className:"h-3.5 w-3.5 rounded-full border-2 border-white/60 border-t-white animate-spin"}),"Deleting..."]}):"Delete Now"})]})]})]})]})}export{z as default};
