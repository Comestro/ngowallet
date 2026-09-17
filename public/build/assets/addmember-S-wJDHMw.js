import{c as re,a as ne,j as l,L as ie}from"./app-DKLK1lnx.js";import{A as oe}from"./AdminLayout-BrrTcm-F.js";/* empty css            */import"./button-D2EiZeyk.js";import"./createLucideIcon-D0IVfyed.js";import"./user-BHlUZWdz.js";import"./arrow-left-z2V8dKP-.js";function ue(){const e=re.c(103);let R;e[0]===Symbol.for("react.memo_cache_sentinel")?(R={name:"",nickname:"",email:"",phone:"",role:"user",gender:"",address:"",password:"123456789"},e[0]=R):R=e[0];const{data:t,setData:s,post:te,processing:se,errors:a}=ne(R);let O;e[1]!==te?(O=r=>{r.preventDefault(),te("/admin/add-member")},e[1]=te,e[2]=O):O=e[2];const ae=O;let P;e[3]===Symbol.for("react.memo_cache_sentinel")?(P=l.jsx("p",{className:"text-xs text-slate-500 mb-4 font-medium tracking-wide",children:"Create a new user or member account"}),e[3]=P):P=e[3];let G;e[4]===Symbol.for("react.memo_cache_sentinel")?(G=l.jsx("label",{className:"form-label",children:"Full Name"}),e[4]=G):G=e[4];let n;e[5]!==s?(n=r=>s("name",r.target.value),e[5]=s,e[6]=n):n=e[6];let i;e[7]!==t.name||e[8]!==n?(i=l.jsx("input",{type:"text",value:t.name,onChange:n,className:"form-input"}),e[7]=t.name,e[8]=n,e[9]=i):i=e[9];let o;e[10]!==a.name?(o=a.name&&l.jsx("p",{className:"error",children:a.name}),e[10]=a.name,e[11]=o):o=e[11];let m;e[12]!==i||e[13]!==o?(m=l.jsxs("div",{children:[G,i,o]}),e[12]=i,e[13]=o,e[14]=m):m=e[14];let U;e[15]===Symbol.for("react.memo_cache_sentinel")?(U=l.jsx("label",{className:"form-label",children:"Nickname"}),e[15]=U):U=e[15];let c;e[16]!==s?(c=r=>s("nickname",r.target.value),e[16]=s,e[17]=c):c=e[17];let d;e[18]!==t.nickname||e[19]!==c?(d=l.jsx("input",{type:"text",value:t.nickname,onChange:c,placeholder:"Optional",className:"form-input"}),e[18]=t.nickname,e[19]=c,e[20]=d):d=e[20];let f;e[21]!==a.nickname?(f=a.nickname&&l.jsx("p",{className:"error",children:a.nickname}),e[21]=a.nickname,e[22]=f):f=e[22];let p;e[23]!==d||e[24]!==f?(p=l.jsxs("div",{children:[U,d,f]}),e[23]=d,e[24]=f,e[25]=p):p=e[25];let $;e[26]===Symbol.for("react.memo_cache_sentinel")?($=l.jsx("label",{className:"form-label",children:"Email"}),e[26]=$):$=e[26];let h;e[27]!==s?(h=r=>s("email",r.target.value),e[27]=s,e[28]=h):h=e[28];let x;e[29]!==t.email||e[30]!==h?(x=l.jsx("input",{type:"email",value:t.email,onChange:h,className:"form-input"}),e[29]=t.email,e[30]=h,e[31]=x):x=e[31];let u;e[32]!==a.email?(u=a.email&&l.jsx("p",{className:"error",children:a.email}),e[32]=a.email,e[33]=u):u=e[33];let b;e[34]!==x||e[35]!==u?(b=l.jsxs("div",{children:[$,x,u]}),e[34]=x,e[35]=u,e[36]=b):b=e[36];let q;e[37]===Symbol.for("react.memo_cache_sentinel")?(q=l.jsx("label",{className:"form-label",children:"Phone (10 digits)"}),e[37]=q):q=e[37];let j;e[38]!==s?(j=r=>s("phone",r.target.value.replace(/\D/g,"")),e[38]=s,e[39]=j):j=e[39];let g;e[40]!==t.phone||e[41]!==j?(g=l.jsx("input",{type:"tel",value:t.phone,onChange:j,placeholder:"9876543210",maxLength:"10",pattern:"[6-9][0-9]{9}",className:"form-input"}),e[40]=t.phone,e[41]=j,e[42]=g):g=e[42];let v;e[43]!==a.phone?(v=a.phone&&l.jsx("p",{className:"error",children:a.phone}),e[43]=a.phone,e[44]=v):v=e[44];let N;e[45]!==g||e[46]!==v?(N=l.jsxs("div",{children:[q,g,v]}),e[45]=g,e[46]=v,e[47]=N):N=e[47];let B;e[48]===Symbol.for("react.memo_cache_sentinel")?(B=l.jsx("label",{className:"form-label",children:"Role"}),e[48]=B):B=e[48];let y;e[49]!==s?(y=r=>s("role",r.target.value),e[49]=s,e[50]=y):y=e[50];let H,I,J;e[51]===Symbol.for("react.memo_cache_sentinel")?(H=l.jsx("option",{value:"admin",children:"Admin"}),I=l.jsx("option",{value:"user",children:"User"}),J=l.jsx("option",{value:"member",children:"Member"}),e[51]=H,e[52]=I,e[53]=J):(H=e[51],I=e[52],J=e[53]);let _;e[54]!==t.role||e[55]!==y?(_=l.jsxs("div",{children:[B,l.jsxs("select",{value:t.role,onChange:y,className:"form-input",children:[H,I,J]})]}),e[54]=t.role,e[55]=y,e[56]=_):_=e[56];let K;e[57]===Symbol.for("react.memo_cache_sentinel")?(K=l.jsx("label",{className:"form-label",children:"Gender"}),e[57]=K):K=e[57];let w;e[58]!==s?(w=r=>s("gender",r.target.value),e[58]=s,e[59]=w):w=e[59];let Q,T,V,W;e[60]===Symbol.for("react.memo_cache_sentinel")?(Q=l.jsx("option",{value:"",children:"Select"}),T=l.jsx("option",{value:"male",children:"Male"}),V=l.jsx("option",{value:"female",children:"Female"}),W=l.jsx("option",{value:"other",children:"Other"}),e[60]=Q,e[61]=T,e[62]=V,e[63]=W):(Q=e[60],T=e[61],V=e[62],W=e[63]);let S;e[64]!==t.gender||e[65]!==w?(S=l.jsxs("div",{children:[K,l.jsxs("select",{value:t.gender,onChange:w,className:"form-input",children:[Q,T,V,W]})]}),e[64]=t.gender,e[65]=w,e[66]=S):S=e[66];let X;e[67]===Symbol.for("react.memo_cache_sentinel")?(X=l.jsx("label",{className:"form-label",children:"Password"}),e[67]=X):X=e[67];let k;e[68]!==s?(k=r=>s("password",r.target.value),e[68]=s,e[69]=k):k=e[69];let C;e[70]!==t.password||e[71]!==k?(C=l.jsx("input",{type:"text",value:t.password,onChange:k,className:"form-input"}),e[70]=t.password,e[71]=k,e[72]=C):C=e[72];let A;e[73]!==a.password?(A=a.password&&l.jsx("p",{className:"error",children:a.password}),e[73]=a.password,e[74]=A):A=e[74];let M;e[75]!==C||e[76]!==A?(M=l.jsxs("div",{children:[X,C,A]}),e[75]=C,e[76]=A,e[77]=M):M=e[77];let Y;e[78]===Symbol.for("react.memo_cache_sentinel")?(Y=l.jsx("label",{className:"form-label",children:"Address"}),e[78]=Y):Y=e[78];let L;e[79]!==s?(L=r=>s("address",r.target.value),e[79]=s,e[80]=L):L=e[80];let z;e[81]!==t.address||e[82]!==L?(z=l.jsxs("div",{className:"md:col-span-2",children:[Y,l.jsx("textarea",{rows:"3",value:t.address,onChange:L,className:"w-full border border-gray-300 rounded-md p-2"})]}),e[81]=t.address,e[82]=L,e[83]=z):z=e[83];let D;e[84]!==se?(D=l.jsx("button",{type:"submit",disabled:se,className:`
 w-full sm:w-auto px-4 py-2.5 rounded-md text-sm font-medium
 bg-red-800 text-white
 hover:bg-red-900 transition
 disabled:opacity-60
`,children:"Create Member"}),e[84]=se,e[85]=D):D=e[85];let Z;e[86]===Symbol.for("react.memo_cache_sentinel")?(Z=l.jsx(ie,{href:"/admin/users",className:`
 w-full sm:w-auto text-center
 px-4 py-2.5 rounded-md text-sm
 text-gray-600 hover:bg-gray-50 transition
 border border-gray-200
`,children:"Cancel"}),e[86]=Z):Z=e[86];let E;e[87]!==D?(E=l.jsxs("div",{className:"md:col-span-2 flex flex-col sm:flex-row gap-3 pt-2",children:[D,Z]}),e[87]=D,e[88]=E):E=e[88];let F;e[89]!==ae||e[90]!==p||e[91]!==b||e[92]!==N||e[93]!==_||e[94]!==S||e[95]!==M||e[96]!==z||e[97]!==E||e[98]!==m?(F=l.jsxs("div",{className:"max-w-4xl bg-white rounded-md p-4 mt-2 pb-20 shadow-sm",children:[P,l.jsxs("form",{onSubmit:ae,className:"grid grid-cols-1 md:grid-cols-2 gap-3",children:[m,p,b,N,_,S,M,z,E]})]}),e[89]=ae,e[90]=p,e[91]=b,e[92]=N,e[93]=_,e[94]=S,e[95]=M,e[96]=z,e[97]=E,e[98]=m,e[99]=F):F=e[99];let ee;e[100]===Symbol.for("react.memo_cache_sentinel")?(ee=l.jsx("style",{jsx:!0,children:`
 .form-label {
 display: block;
 font-size: 0.75rem;
 font-weight: 500;
 color: #4b5563;
 margin-bottom: 0.25rem;
 }
 .form-input {
 width: 100%;
 height: 2.5rem;
 padding: 0 0.75rem;
 border-radius: 0.375rem;
 border: 1px solid #d1d5db;
 font-size: 0.875rem;
 color: #374151;
 }
 .form-input:focus {
 outline: none;
 border-color: #fca5a5;
 box-: 0 0 0 2px rgba(252, 165, 165, 0.4);
 }
 .error {
 font-size: 0.75rem;
 color: #b91c1c;
 margin-top: 0.25rem;
 }
`}),e[100]=ee):ee=e[100];let le;return e[101]!==F?(le=l.jsxs(oe,{title:"Add New Member",children:[F,ee]}),e[101]=F,e[102]=le):le=e[102],le}export{ue as default};
