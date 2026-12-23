var Kw=Object.defineProperty;var Go=(n,e)=>{for(var t in e)Kw(n,t,{get:e[t],enumerable:!0})};function If(n){return n!==null&&typeof n=="object"&&!Array.isArray(n)}function Rf(n){if(!n.pluginId.trim())throw new Error("Feature contracts require a plugin id");for(let e of Object.keys(n.operations))if(!/^[a-z][a-z0-9._-]{0,127}$/u.test(e))throw new Error(`Invalid feature operation id: ${e}`);for(let e of Object.keys(n.events))if(!/^[a-z][a-z0-9_-]{0,127}$/u.test(e))throw new Error(`Invalid feature event id: ${e}`);return n}function Cf(n,e){if(e.pluginId!==n.pluginId)throw new Error("Feature contract must belong to the active browser plugin");let t=async(s,o,a={})=>{e.signal.throwIfAborted();let c=await e.request("plugins.sessionAction",{pluginId:n.pluginId,actionId:s,payload:o,...a});if(e.signal.throwIfAborted(),!If(c)||c.ok!==!0)throw new Error(If(c)&&typeof c.error=="string"?c.error:"Feature operation returned an invalid response");return c.result},i=(s,o)=>e.onEvent(`plugin.${n.pluginId}.${s}`,a=>o(a));return{invoke:t,on:i,watch:(s,o,a)=>{if(n.operations[s]?.kind!=="query")throw new Error("Only feature queries can be watched");let c=!1,l=0,u=!1,p=e.connection.connected,h=()=>{l+=1,!(c||!e.connection.connected||u)&&(u=!0,queueMicrotask(()=>{if(u=!1,c||!e.connection.connected)return;let _=l;t(s,o,{sessionKey:a.sessionKey,agentId:a.agentId}).then(g=>{!c&&_===l&&e.connection.connected&&a.onChange(g)},g=>{!c&&_===l&&e.connection.connected&&a.onError(g instanceof Error?g:new Error(String(g)))})}))},f=a.events.map(_=>i(_,h));f.push(e.subscribe(()=>{p!==e.connection.connected&&(p=e.connection.connected,h())}));let m=()=>{c=!0,l+=1;for(let _ of f)_();e.signal.removeEventListener("abort",m)};return e.signal.addEventListener("abort",m,{once:!0}),e.signal.aborted?m():h(),m}}}var V={};Go(V,{Assign:()=>CA,Clone:()=>PA,Create:()=>DA,Discard:()=>OA,Metrics:()=>tr,Update:()=>kA});var tr={assign:0,create:0,clone:0,discard:0,update:0};var w={};Go(w,{CodePointCount:()=>uA,Counted:()=>xA,Entries:()=>vA,EntriesRegExp:()=>_A,Every:()=>fA,EveryAll:()=>dA,GraphemeCount:()=>lA,HasPropertyKey:()=>yA,IsArray:()=>nc,IsBigInt:()=>tc,IsBoolean:()=>Ex,IsClassInstance:()=>cA,IsConstructor:()=>nA,IsDeepEqual:()=>Df,IsEqual:()=>_t,IsFunction:()=>wx,IsGreaterEqualThan:()=>Ix,IsGreaterThan:()=>sA,IsInteger:()=>Pf,IsLessEqualThan:()=>Ax,IsLessThan:()=>oA,IsMaxLength:()=>pA,IsMinLength:()=>hA,IsMultipleOf:()=>aA,IsNull:()=>Yl,IsNumber:()=>Zl,IsObject:()=>ic,IsObjectNotArray:()=>iA,IsString:()=>Jl,IsSymbol:()=>rA,IsUndefined:()=>Lf,IsUnsafePropertyKey:()=>Cx,IsValueLike:()=>Rx,Keys:()=>Kl,ShiftLeft:()=>Ql,Some:()=>mA,SomeAll:()=>gA,Symbols:()=>bA,Values:()=>MA});function Ho(n,e,t){return n>=e&&n<=t}function Yw(n){return n===8205}function vx(n){return Ho(n,127462,127487)}function Zw(n){return Ho(n,65024,65039)}function Jw(n){return Ho(n,768,879)||Ho(n,6832,6911)||Ho(n,7616,7679)||Ho(n,65056,65071)}function jl(n){return n>65535?2:1}function bx(n,e){for(;e<n.length;){let t=n.codePointAt(e);if(Jw(t)||Zw(t))e+=jl(t);else break}return e}function Qw(n,e){let t=n.codePointAt(e),i=e+jl(t);for(i=bx(n,i);i<n.length-1&&Yw(n.codePointAt(i));){let r=n.codePointAt(i+1);i+=1+jl(r),i=bx(n,i)}return vx(t)&&i<n.length&&vx(n.codePointAt(i))&&(i+=jl(n.codePointAt(i))),i}function Mx(n){let e=0,t=0;for(;t<n.length;)t=Qw(n,t),e++;return e}function Xl(n){let e=0,t=0,i=0;for(;t<n.length;){let r=n.charCodeAt(t++)>>10;e+=+((i<<8|r)!==13879),i=r}return e}function Sx(n,e){return n.length<=e||n.length<=e<<1&&Xl(n)<=e}function Tx(n,e){return n.length>=e<<1||n.length>=e&&Xl(n)>=e}function nc(n){return Array.isArray(n)}function tc(n){return _t(typeof n,"bigint")}function Ex(n){return _t(typeof n,"boolean")}function nA(n){if(Lf(n)||!wx(n))return!1;let e=Function.prototype.toString.call(n);return!!(/^class\s/.test(e)||/\[native code\]/.test(e))}function wx(n){return _t(typeof n,"function")}function Pf(n){return Number.isInteger(n)}function Yl(n){return _t(n,null)}function Zl(n){return Number.isFinite(n)}function iA(n){return ic(n)&&!nc(n)}function ic(n){return _t(typeof n,"object")&&!Yl(n)}function Jl(n){return _t(typeof n,"string")}function rA(n){return _t(typeof n,"symbol")}function Lf(n){return _t(n,void 0)}function _t(n,e){return n===e}function sA(n,e){return n>e}function oA(n,e){return n<e}function Ax(n,e){return n<=e}function Ix(n,e){return n>=e}function aA(n,e){if(tc(n)||tc(e))return BigInt(n)%BigInt(e)===0n;if(!Zl(n))return!0;let t=n%e;if(Pf(n))return t===0||1/e%1===0;let i=Math.abs(t);return Math.min(i,Math.abs(e)-i)<=Number.EPSILON*Math.abs(n)}function cA(n){if(!ic(n))return!1;let e=globalThis.Object.getPrototypeOf(n);return Yl(e)?!1:_t(typeof e.constructor,"function")&&!(_t(e.constructor,globalThis.Object)||_t(e.constructor.name,"Object"))}function Rx(n){return tc(n)||Ex(n)||Yl(n)||Zl(n)||Jl(n)||Lf(n)}function lA(n){return Mx(n)}function uA(n){return Xl(n)}function pA(n,e){return Sx(n,e)}function hA(n,e){return Tx(n,e)}function fA(n,e,t){return n.every((i,r)=>r<e||t(i,r))}function dA(n,e,t){let i=!0;return n.forEach((r,s)=>{s>=e&&!t(r,s)&&(i=!1)}),i}function mA(n,e){return n.some((t,i)=>e(t,i))}function gA(n,e){let t=!1;return n.forEach((i,r)=>{e(i,r)&&(t=!0)}),t}function xA(n,e){return n.reduce((t,i,r)=>e(i,r)?++t:t,0)}function Ql(n,e,t){return _t(n.length,0)?t():e(n[0],n.slice(1))}function Cx(n){return _t(n,"__proto__")||_t(n,"constructor")||_t(n,"prototype")}function yA(n,e){return Cx(e)?Object.prototype.hasOwnProperty.call(n,e):e in n}function _A(n){return Kl(n).map(e=>[new RegExp(`^${e}$`),n[e]])}function vA(n){return Object.entries(n)}function Kl(n){return Object.getOwnPropertyNames(n)}function bA(n){return Object.getOwnPropertySymbols(n)}function MA(n){return Object.values(n)}function SA(n,e){if(!ic(e))return!1;let t=Kl(n);return _t(t.length,Kl(e).length)&&t.every(i=>Df(n[i],e[i]))}function TA(n,e){return nc(e)&&_t(n.length,e.length)&&n.every((t,i)=>Df(n[i],e[i]))}function Df(n,e){return nc(n)?TA(n,e):ic(n)?SA(n,e):_t(n,e)}var ir={};Go(ir,{Get:()=>RA,Reset:()=>AA,Set:()=>IA});var nr={immutableTypes:!1,maxErrors:8,maxParseErrors:1,maxInstantiationCount:128,useAcceleration:!0,exactOptionalPropertyTypes:!1,enumerableKind:!1,correctiveParse:!1,unionPrioritySort:!0};function AA(){nr.immutableTypes=!1,nr.maxErrors=8,nr.maxParseErrors=1,nr.maxInstantiationCount=128,nr.useAcceleration=!0,nr.exactOptionalPropertyTypes=!1,nr.enumerableKind=!1,nr.correctiveParse=!1,nr.unionPrioritySort=!0}function IA(n){for(let e of w.Keys(n)){let t=n[e];t!==void 0&&Object.defineProperty(nr,e,{value:t})}}function RA(){return nr}function Oi(n){return[...w.Keys(n),...w.Symbols(n)]}function Lx(n,e){if(!e.has(n)){e.add(n);for(let t of Oi(n)){let i=Object.getOwnPropertyDescriptor(n,t);!i||!("value"in i)||w.IsObject(i.value)&&Lx(i.value,e)}Object.freeze(n)}}function Rs(n){return ir.Get().immutableTypes&&Lx(n,new WeakSet),n}function CA(n,e){tr.assign+=1;let t={},i=Oi(e),r=Oi(n);for(let s of r)i.includes(s)||Object.defineProperty(t,s,Object.getOwnPropertyDescriptor(n,s));for(let s of i)Object.defineProperty(t,s,Object.getOwnPropertyDescriptor(e,s));return Rs(t)}function PA(n){tr.clone+=1;let e={};for(let t of Oi(n)){if(w.IsUnsafePropertyKey(t))continue;let i=Object.getOwnPropertyDescriptor(n,t);w.IsEqual(i.enumerable,!0)?e[t]=i.value:Object.defineProperty(e,t,i)}return e}function Dx(n,e){return{...n,...e}}function LA(n,e){for(let t of Object.keys(e))Object.defineProperty(n,t,{configurable:!0,writable:!0,enumerable:!1,value:e[t]});return n}function DA(n,e,t={}){tr.create+=1;let i=Dx(e,t),r=ir.Get().enumerableKind?Dx(i,n):LA(i,n);return Rs(r)}function OA(n,e){tr.discard+=1;let t={};for(let i of Oi(n)){if(e.includes(i))continue;let r=Object.getOwnPropertyDescriptor(n,i);Object.defineProperty(t,i,r)}return Rs(t)}function NA(n,e,t,i){for(let r of Oi(n)){if(w.IsUnsafePropertyKey(r)||e.includes(r)||t.includes(r))continue;let s=Object.getOwnPropertyDescriptor(n,r);Object.defineProperty(i,r,s)}}function FA(n,e,t){let i=ir.Get().enumerableKind;for(let r of e)w.IsUnsafePropertyKey(r)||Object.defineProperty(t,r,{configurable:!0,writable:!0,enumerable:i,value:n[r]})}function UA(n,e,t){for(let i of e)w.IsUnsafePropertyKey(i)||Object.defineProperty(t,i,{configurable:!0,enumerable:!0,writable:!0,value:n[i]})}function kA(n,e,t){tr.update+=1;let i={},r=Oi(e),s=Oi(t);return NA(n,r,s,i),FA(e,r,i),UA(t,s,i),Rs(i)}function Oe(n,e){return w.IsObject(n)&&w.HasPropertyKey(n,"~kind")&&w.IsEqual(n["~kind"],e)}function bn(n){return w.IsObject(n)}function ke(n,e,t){return V.Create({"~kind":"Deferred"},{type:"deferred",action:n,parameters:e,options:t},{})}function Cs(n){return Oe(n,"Deferred")}function Mr(n,e){return V.Update(n,{"~readonly":!0},e)}function Ox(n,e,t,i){let r=he(n,e,t);return Mr(r,i)}function Sr(n,e){return V.Update(n,{"~optional":!0},e)}function Nx(n,e,t,i){let r=he(n,e,t);return Sr(r,i)}function Ni(n,e){return V.Create({"~kind":"Array"},{type:"array",items:n},e)}function Kt(n){return Oe(n,"Array")}function eu(n){return V.Discard(n,["~kind","type","items"])}function Tr(n,e,t={}){return V.Create({"~kind":"Constructor"},{type:"constructor",parameters:n,instanceType:e},t)}function wn(n){return Oe(n,"Constructor")}function Fx(n){return V.Discard(n,["~kind","type","parameters","instanceType"])}function Er(n,e,t={}){return V.Create({"~kind":"Function"},{type:"function",parameters:n,returnType:e},t)}function An(n){return Oe(n,"Function")}function Ux(n){return V.Discard(n,["~kind","type","parameters","returnType"])}function rs(n,e){return V.Create({"~kind":"Ref"},{$ref:n},e)}function dn(n){return Oe(n,"Ref")}function Ps(n,e){return V.Create({"~kind":"Generic"},{type:"generic",parameters:n,expression:e})}function Vo(n){return Oe(n,"Generic")}function $o(n){return V.Create({"~kind":"Any"},{},n)}function Qt(n){return Oe(n,"Any")}var kx="(?!)";function Pt(n){return V.Create({"~kind":"Never"},{not:{}},n)}function rr(n){return Oe(n,"Never")}function wr(n,e={}){return ke("AddOptional",[n],e)}function tu(n,e={}){return Sr(n,e)}function Bx(n){return tu(n)}function Dn(n){return bn(n)&&w.HasPropertyKey(n,"~optional")}function zx(n){return w.Keys(n).filter(e=>!Dn(n[e]))}function nu(n){return w.Keys(n)}function iu(n){return w.Values(n)}function Ye(n,e={}){let t=zx(n),i=t.length>0?{required:t}:{};return V.Create({"~kind":"Object"},{type:"object",...i,properties:n},e)}function St(n){return Oe(n,"Object")}function Gx(n){return V.Discard(n,["~kind","type","properties","required"])}function On(n){return V.Create({"~kind":"Unknown"},{},n)}function ln(n){return Oe(n,"Unknown")}function Ar(n,e,t){let i=w.Keys(n).reduce((r,s)=>({...r,[s]:V.Update(n[s],{},{$id:s})}),{});return V.Create({"~kind":"Cyclic"},{$defs:i,$ref:e},t)}function $n(n){return Oe(n,"Cyclic")}function Hx(n){return V.Update(n,{"~unsafe":null},{})}function ru(n){return w.IsObjectNotArray(n)&&w.HasPropertyKey(n,"~unsafe")&&w.IsNull(n["~unsafe"])}var Ir={};Go(Ir,{Match:()=>BA});function BA(n,e){return e[n.length]?.(...n)??(()=>{throw Error("Invalid Arguments")})()}function rc(...n){let[e,t]=Ir.Match(n,{2:(i,r)=>[i,r,r],1:i=>[i,On(),On()]});return V.Create({"~kind":"Infer"},{type:"infer",name:e,extends:t},{})}function un(n){return Oe(n,"Infer")}function so(n,e,t,i={}){return V.Create({"~kind":"Dependent"},{if:n,then:e,else:t},i)}function tn(n){return Oe(n,"Dependent")}function Vx(n){return V.Discard(n,["~kind","if","then","else"])}function $x(n){return w.IsObjectNotArray(n)}function Wx(n){return w.Keys(n).filter(t=>isNaN(t)).reduce((t,i)=>[...t,n[i]],[])}function qx(n){return w.IsString(n)||w.IsNumber(n)}function jx(n,e){let t=$x(n)?Wx(n):n;return V.Create({"~kind":"Enum"},{enum:t},e)}function Wn(n){return Oe(n,"Enum")}function di(n,e={}){return V.Create({"~kind":"Intersect"},{allOf:n},e)}function pt(n){return Oe(n,"Intersect")}function Xx(n){return V.Discard(n,["~kind","allOf"])}function Mn(){throw new Error("Unreachable")}var Kx=new Float64Array(1),gz=new DataView(Kx.buffer),xz=new Uint8Array(Kx.buffer);var yz=new TextEncoder;var sc=class{constructor(e,t){this.type=e,this.decode=t}Encode(e){let t=this.type,i=su(t)?o=>this.decode(t["~codec"].decode(o)):this.decode,r=su(t)?o=>t["~codec"].encode(e(o)):e,s={decode:i,encode:r};return V.Update(this.type,{"~codec":s},{})}},oc=class{constructor(e){this.type=e}Decode(e){return new sc(this.type,e)}};function ou(n){return new oc(n)}function Zx(n,e){return ou(n).Decode(e).Encode(()=>{throw Error("Encode not implemented")})}function Jx(n,e){return ou(n).Decode(()=>{throw Error("Decode not implemented")}).Encode(e)}function su(n){return bn(n)&&w.HasPropertyKey(n,"~codec")&&w.IsObject(n["~codec"])&&w.HasPropertyKey(n["~codec"],"encode")&&w.HasPropertyKey(n["~codec"],"decode")}function Qx(n){return Wo(n)}function oo(n){return bn(n)&&w.HasPropertyKey(n,"~immutable")}function Rr(n,e={}){return ke("AddReadonly",[n],e)}function au(n,e={}){return Mr(n,e)}function e0(n){return au(n)}function ss(n){return bn(n)&&w.HasPropertyKey(n,"~readonly")}function VA(n,e){let t=Of(n)?[...n["~refine"],e]:[e];return V.Update(n,{"~refine":t},{})}function t0(...n){let[e,t,i]=Ir.Match(n,{3:(r,s,o)=>[r,s,o],2:(r,s)=>[r,s,()=>"Refine Error"]});return VA(e,{check:t,error:i})}function $A(n){return w.IsObjectNotArray(n)&&w.HasPropertyKey(n,"check")&&w.HasPropertyKey(n,"error")&&w.IsFunction(n.check)&&w.IsFunction(n.error)}function Of(n){return bn(n)&&w.HasPropertyKey(n,"~refine")&&w.IsArray(n["~refine"])&&w.Every(n["~refine"],0,e=>$A(e))}var n0="-?(?:0|[1-9][0-9]*)n";function ac(n){return V.Create({"~kind":"BigInt"},{type:"bigint"},n)}function Cr(n){return Oe(n,"BigInt")}function cu(n){return V.Create({"~kind":"Boolean"},{type:"boolean"},n)}function Hi(n){return Oe(n,"Boolean")}function cc(n){return V.Create({"~kind":"Identifier"},{name:n})}function i0(n){return Oe(n,"Identifier")}var lu="-?(?:0|[1-9][0-9]*)";function ao(n){return V.Create({"~kind":"Integer"},{type:"integer"},n)}function ii(n){return Oe(n,"Integer")}var Nf=class extends Error{constructor(e){super("Invalid Literal value"),Object.defineProperty(this,"cause",{value:{value:e},writable:!1,configurable:!1,enumerable:!1})}};function WA(n){return w.IsBigInt(n)?"bigint":w.IsBoolean(n)?"boolean":w.IsNumber(n)?"number":w.IsString(n)?"string":(()=>{throw new Nf(n)})()}function ht(n,e){return V.Create({"~kind":"Literal"},{type:WA(n),const:n},e)}function uu(n){return w.IsBigInt(n)||w.IsBoolean(n)||w.IsNumber(n)||w.IsString(n)}function r0(n){return wt(n)&&w.IsNumber(n.const)}function s0(n){return wt(n)&&w.IsString(n.const)}function wt(n){return Oe(n,"Literal")}function qo(n){return V.Create({"~kind":"Null"},{type:"null"},n)}function jo(n){return Oe(n,"Null")}var pu="-?(?:0|[1-9][0-9]*)(?:\\.[0-9]+)?";function Ti(n){return V.Create({"~kind":"Number"},{type:"number"},n)}function mn(n){return Oe(n,"Number")}function Xo(n){return V.Create({"~kind":"Symbol"},{type:"symbol"},n)}function Ls(n){return Oe(n,"Symbol")}function co(...n){let[e,t,i]=Ir.Match(n,{3:(r,s,o)=>[r,s,o],2:(r,s)=>[r,s,s],1:r=>[r,On(),On()]});return V.Create({"~kind":"Parameter"},{name:e,extends:t,equals:i},{})}function o0(n){return Oe(n,"Parameter")}var hu=".*";function Vi(n){return V.Create({"~kind":"String"},{type:"string"},n)}function ri(n){return Oe(n,"String")}function st(n,e={}){return V.Create({"~kind":"Union"},{anyOf:n},e)}function Fe(n){return Oe(n,"Union")}function a0(n){return V.Discard(n,["~kind","anyOf"])}function lc(n){let e=c0(n);return w.IsEqual(e.length,2)?e[0]:[]}function qA(n){return!0}function l0(n){return w.ShiftLeft(n,(e,t)=>jA(e)?l0(t):!1,()=>!0)}function u0(n){return w.IsEqual(n.length,0)?!1:l0(n)}function jA(n){return Fe(n)?u0(n.anyOf):wt(n)?qA(n.const):!1}function fu(n){return u0(n)}function du(n){return V.Create({"~kind":"TemplateLiteral"},{type:"string",pattern:n},{})}function p0(n,e,t=[]){return w.ShiftLeft(n,(i,r)=>p0(r,e,[...t,`${i}${e}`]),()=>t)}function XA(n,e){return w.IsEqual(n.length,0)?[`${e}`]:p0(n,e)}function h0(n,e,t=[]){return w.ShiftLeft(e,(i,r)=>h0(n,r,[...t,...f0(n,i)]),()=>t)}function f0(n,e){return Fe(e)?h0(n,e.anyOf):wt(e)?XA(n,e.const):Mn()}function d0(n,e){return w.ShiftLeft(e,(t,i)=>d0(f0(n,t),i),()=>n)}function KA(n){return n.map(e=>ht(e))}function YA(n){let e=d0([],n),t=KA(e);return st(t)}function ZA(n){return w.IsEqual(n.length,0)?Mn():w.IsEqual(n.length,1)&&wt(n[0])?n[0]:YA(n)}function Ff(n){let e=lc(n);return w.IsEqual(e.length,0)?Vi():fu(e)?ZA(e):du(n)}function m0(n){let e=Ff(n);return nn(e)?Vi():e}function mi(n,e){let t="object",i={[n]:e};return V.Create({"~kind":"Record"},{type:t,patternProperties:i})}function g0(n){return mi(sr,n)}function x0(n){return Ye({true:n,false:n})}function gn(n,e={}){let[t,i,r]=[n,n.length,!1];return V.Create({"~kind":"Tuple"},{type:"array",additionalItems:r,items:t,minItems:i},e)}function Bt(n){return Oe(n,"Tuple")}function y0(n){return V.Discard(n,["~kind","type","items","minItems","additionalItems"])}function Uf(n){return n.reduceRight((t,i,r)=>({[r]:i,...t}),{})}function _0(n){let e=Uf(n.items);return Ye(e)}function JA(n){return V.Discard(n,["~optional"])}function lo(n,e){return V.Update(JA(n),{},e)}function v0(n,e,t,i){let r=he(n,e,t);return lo(r,i)}function QA(n){return V.Discard(n,["~readonly"])}function Ko(n,e){return V.Update(QA(n),{},e)}function b0(n,e,t,i){let r=he(n,e,t);return Ko(r,i)}function mu(n,e){let t=ss(n)&&ss(e),i=Dn(n)&&Dn(e),r=rn([n,e]),s=Ko(lo(r,{}),{});return t&&i?Mr(Sr(s,{}),{}):t?Mr(s,{}):i?Sr(s,{}):s}function M0(n,e){let t=ss(n)||ss(e),i=Dn(n)||Dn(e),r=Ko(lo(n,{}),{}),s=Ko(lo(e,{}),{}),o=gi([r,s]);return t&&i?Mr(Sr(o,{}),{}):t?Mr(o,{}):i?Sr(o,{}):o}function eI(n,e,t){return t in n?t in e?mu(n[t],e[t]):n[t]:t in e?e[t]:Pt()}function tI(n,e){return[...new Set([...w.Keys(n),...w.Keys(e)])].reduce((r,s)=>({...r,[s]:eI(n,e,s)}),{})}function S0(n){return St(n)?n.properties:Bt(n)?Uf(n.items):{}}function T0(n,e){let t=S0(n),i=S0(e),r=tI(t,i);return Ye(r)}function nI(n,e){let t=hc(n,e);return w.IsEqual(t,pc)?n:w.IsEqual(t,gu)||w.IsEqual(t,uc)?e:Pt()}function E0(n){return St(n)||Bt(n)}function iI(n,e){let t=E0(n),i=E0(e);return t&&i?T0(n,e):t&&!i?n:!t&&i?e:nI(n,e)}function w0(n,e){return rr(n)||Qt(n)?n:ln(n)||rr(e)||Qt(e)?e:ln(e)?n:iI(n,e)}function rI(n,e){return Fe(n)||Fe(e)}function sI(n,e){let t=$i(n),i=$i(e);return rI(t,i)?rn([t,i]):w0(t,i)}function A0(n,e,t=[]){return w.ShiftLeft(e,(i,r)=>A0(n,r,[...t,sI(i,n)]),()=>w.IsEqual(t.length,0)?[n]:t)}function I0(n,e,t=[]){return w.ShiftLeft(n,(i,r)=>I0(r,e,[...t,...fc([i],e)]),()=>t)}function fc(n,e=[]){return w.ShiftLeft(n,(t,i)=>Fe(t)?fc(i,I0(t.anyOf,e)):fc(i,A0(t,e)),()=>e)}function oI(n,e){let t=qn({},n,e);return Ze.IsExtendsTrueLike(t)?[]:[n]}function R0(n,e,t=[]){return w.ShiftLeft(n,(i,r)=>R0(r,e,[...t,...oI(i,e)]),()=>t)}function xu(n,e){let t=$i(n),i=Fe(t)?t.anyOf:[t],r=R0(i,e);return gi(r)}function or(n,e,t){let i=rn([n,e]),r=xu(t,n);return gi([i,r])}function si(n,e=[]){return w.ShiftLeft(n,(t,i)=>si(i,[...e,ht(t)]),()=>gi(e))}function rn(n){let e=fc(n),t=kf(e);return gi(t)}function Qn(n){let e=m0(n);return $i(e)}function gi(n){let e=kf(n);return Ds(e)}function $i(n){return tn(n)?or(n.if,n.then,n.else):Wn(n)?si(n.enum):pt(n)?rn(n.allOf):nn(n)?Qn(n.pattern):Fe(n)?gi(n.anyOf):n}function Ds(n){return w.IsEqual(n.length,1)?n[0]:w.IsEqual(n.length,0)?Pt():st(n)}function C0(n,e){let t=si(n);return Os(t,e)}function P0(n,e){return mi(Ns,e)}function L0(n,e){let t=rn(n);return Os(t,e)}function D0(n,e){return w.IsString(n)||w.IsNumber(n)?Ye({[n]:e}):w.IsEqual(n,!1)?Ye({false:e}):w.IsEqual(n,!0)?Ye({true:e}):Ye({})}function O0(n,e){return mi(Yo,e)}function N0(n,e){return w.HasPropertyKey(n,"pattern")&&(w.IsString(n.pattern)||n.pattern instanceof RegExp)?mi(n.pattern.toString(),e):mi(sr,e)}function F0(n,e){let t=lc(n);return fu(t)?Os(Qn(n),e):mi(n,e)}function aI(n){return Fe(n)?Zo(n.anyOf):[n]}function Zo(n,e=[]){return w.ShiftLeft(n,(t,i)=>Zo(i,[...e,...aI(t)]),()=>e)}function cI(n){return n.some(e=>ri(e)||mn(e)||ii(e))}function lI(n,e){return w.IsEqual(cI(n),!0)?mi(sr,e):void 0}function uI(n,e){return n.reduce((t,i)=>wt(i)&&(w.IsString(i.const)||w.IsNumber(i.const))?{...t,[i.const]:e}:t,{})}function pI(n,e){let t=uI(n,e);return Ye(t)}function U0(n,e){let t=Zo(n),i=lI(t,e);return bn(i)?i:pI(t,e)}function Os(n,e){return Qt(n)?g0(e):Hi(n)?x0(e):Wn(n)?C0(n.enum,e):ii(n)?P0(n,e):pt(n)?L0(n.allOf,e):wt(n)?D0(n.const,e):mn(n)?O0(n,e):Fe(n)?U0(n.anyOf,e):ri(n)?N0(n,e):nn(n)?F0(n.pattern,e):Ye({})}function Bf(n,e,t){return rt([n])?V.Update(Os(n,e),{},t):yu(n,e,t)}function k0(n,e,t,i,r){let s=he(n,e,t),o=he(n,e,i);return Bf(s,o,r)}var Ns=`^${lu}$`,Yo=`^${pu}$`,sr=`^${hu}$`;function yu(n,e,t={}){return ke("Record",[n,e],t)}function _u(n,e,t={}){return Bf(n,e,t)}function B0(n,e){return mi(n,e)}function vu(n){return w.IsEqual(n,sr)?Vi():w.IsEqual(n,Ns)?ao():w.IsEqual(n,Yo)?Ti():Ff(n)}function Wi(n){return w.Keys(n.patternProperties)[0]}function Jo(n){let e=Wi(n);return vu(e)}function oi(n){return n.patternProperties[Wi(n)]}function jn(n){return Oe(n,"Record")}function uo(n){return V.Create({"~kind":"Rest"},{type:"rest",items:n},{})}function Fs(n){return Oe(n,"Rest")}function bu(n){return V.Create({"~kind":"This"},{$ref:"#"},n)}function Mu(n){return Oe(n,"This")}function Qo(n){return V.Create({"~kind":"Undefined"},{type:"undefined"},n)}function ea(n){return Oe(n,"Undefined")}function Su(n){return V.Create({"~kind":"Void"},{type:"void"},n)}function Pr(n){return Oe(n,"Void")}function fI(n,e){return w.IsEqual(n,"Array")?Ni(e[0]):w.IsEqual(n,"Capitalize")?Eu(e[0]):w.IsEqual(n,"ConstructorParameters")?Cu(e[0]):w.IsEqual(n,"Evaluate")?H_(e[0]):w.IsEqual(n,"Exclude")?Pu(e[0],e[1]):w.IsEqual(n,"Extract")?Lu(e[0],e[1]):w.IsEqual(n,"Index")?xc(e[0],e[1]):w.IsEqual(n,"InstanceType")?Du(e[0]):w.IsEqual(n,"Lowercase")?wu(e[0]):w.IsEqual(n,"NonNullable")?Ou(e[0]):w.IsEqual(n,"Omit")?Nu(e[0],e[1]):w.IsEqual(n,"Parameters")?Fu(e[0]):w.IsEqual(n,"Partial")?Uu(e[0]):w.IsEqual(n,"Pick")?ku(e[0],e[1]):w.IsEqual(n,"Readonly")?Bu(e[0]):w.IsEqual(n,"KeyOf")?yc(e[0]):w.IsEqual(n,"Record")?yu(e[0],e[1]):w.IsEqual(n,"Required")?zu(e[0]):w.IsEqual(n,"ReturnType")?Gu(e[0]):w.IsEqual(n,"Uncapitalize")?Au(e[0]):w.IsEqual(n,"Uppercase")?Iu(e[0]):gc(rs(n),e)}function po(){throw Error("Unreachable")}function $0(n,e=[]){return w.ShiftLeft(n,(t,i)=>$0(i,[...e,t[1]]),()=>e)}function os(n){return w.IsEqual(n.length,3)?[n[0],...$0(n[1])]:[]}function W0(n){return co(n[0],n[2],n[4])}function q0(n){return co(n[0],n[2],n[2])}function j0(n){return co(n[0],On(),n[2])}function X0(n){return co(n,On(),On())}function K0(n){return os(n)}function Y0(n){return n[1]}function Z0(n){return os(n)}function J0(n){return n[1]}function Q0(n){return fI(n[0],n[1])}function ey(n){return null}function ty(n){return Vi()}function ny(n){return Ti()}function iy(n){return cu()}function ry(n){return Qo()}function sy(n){return qo()}function oy(n){return ao()}function ay(n){return ac()}function cy(n){return On()}function ly(n){return $o()}function uy(n){return Ye({})}function py(n){return Pt()}function hy(n){return Xo()}function fy(n){return Su()}function dy(n){return bu()}function my(n){return ht(BigInt(n))}function gy(n){return ht(w.IsEqual(n,"true"))}function xy(n){return ht(parseFloat(n))}function yy(n){return ht(n)}function _y(n){return n[1]}function vy(n){return ht(n)}function by(n){return w.IsEqual(n.length,3)?[n[0],n[1],...n[2]]:[n[0]]}function My(n){return n[1]}function Sy(n){return Tu(n)}function Ty(n){return w.IsEqual(n.length,6)?so(n[1],n[3],n[5]):so(n[1],n[3],On())}function Ey(n){return n.length>0}function wy(n){return n.reduce((e,t)=>w.IsEqual(t.length,3)?[...e,[t[1]]]:[...e,[]],[])}function Ay(n){return w.IsEqual(n.length,6)?[n[1],n[3],n[5]]:[]}function Iy(n){return w.IsArray(n)&&w.IsEqual(n.length,3)?n[1]:n}function Ry(n){return w.IsEqual(n.length,2)?n[1]:[]}function z0(n,e){return e.reduce((t,i)=>{let r=i;return w.IsEqual(r.length,1)?xc(t,r[0]):w.IsEqual(r.length,0)?Ni(t):po()},n)}function G0(n,e){return w.IsEqual(e.length,3)?Ru(n,e[0],e[1],e[2]):n}function dI(n,e){return w.IsArray(e)&&w.IsEqual(e.length,0)?n:Hu(n,e)}function Cy(n){let[e,t,i,r,s]=n;return dI(G0(e?yc(z0(t,i)):z0(t,i),r),s)}function zf(n,e){return w.IsEqual(e.length,3)?(()=>{let[t,i,r]=e,s=zf(i,r);if(w.IsEqual(t,"&"))return pt(s)?di([n,...s.allOf]):di([n,s]);if(w.IsEqual(t,"|"))return Fe(s)?st([n,...s.anyOf]):st([n,s]);po()})():n}function Py(n){let[e,t]=n;return zf(e,t)}function Ly(n){let[e,t]=n;return zf(e,t)}function Dy(n){return z_(n[1])}function Oy(n){return n[1]}function Ny(n){return Ps(n[0],n[2])}function Fy(n){return w.IsEqual(n.length,4)?rc(n[1],n[3]):w.IsEqual(n.length,2)?rc(n[1],On()):po()}function Uy(n){return`${n}`}function ky(n){return ii(n[3])?Ns:mn(n[3])?Yo:Ls(n[3])?sr:ri(n[3])?sr:po()}function By(n){return n.length>0}function zy(n){return n.length>0}function Gy(n){let[e,t,i,r,s]=n;return{[t]:e&&i?Rr(wr(s)):e&&!i?Rr(s):!e&&i?wr(s):s}}function Hy(n){return os(n)}function Vy(n){return n.reduce((e,t)=>w.HasPropertyKey(t,Ns)||w.HasPropertyKey(t,Yo)||w.HasPropertyKey(t,sr)?[e[0],V.Assign(e[1],t)]:[V.Assign(e[0],t),e[1]],[{},{}])}function $y(n){return Vy(n[1])}function Wy(n){let[e,t]=n,i=w.IsEqual(w.Keys(t).length,0)?{}:{patternProperties:t};return Ye(e,i)}function qy(n){return w.IsEqual(n.length,5)?Rr(wr(n[4])):w.IsEqual(n.length,3)?n[2]:w.IsEqual(n.length,4)?w.IsEqual(n[2],"readonly")?Rr(n[3]):wr(n[3]):po()}function jy(n){if(!w.IsArray(n)||!w.IsEqual(n.length,3))return n;let[e,t,i]=n;return e&&i?Rr(wr(t)):e&&!i?Rr(t):!e&&i?wr(t):t}function Xy(n){return w.IsEqual(n.length,2)?uo(n[1]):w.IsEqual(n.length,1)?n[0]:po()}function Ky(n){return os(n)}function Yy(n){return gn(n[1])}function Zy(n){return Rr(wr(n[4]))}function Jy(n){return Rr(n[3])}function Qy(n){return wr(n[3])}function e_(n){return n[2]}function t_(n){return w.IsEqual(n.length,2)?uo(n[1]):w.IsEqual(n.length,1)?n[0]:po()}function n_(n){return os(n)}function i_(n){return Er(n[1],n[4])}function r_(n){return Tr(n[2],n[5])}function H0(n,e){return w.IsEqual(n,"remove")?G_(e):w.IsEqual(n,"add")?Rr(e):e}function s_(n){return w.IsEqual(n.length,2)&&w.IsEqual(n[0],"-")?"remove":w.IsEqual(n.length,2)&&w.IsEqual(n[0],"+")||w.IsEqual(n.length,1)?"add":"none"}function V0(n,e){return w.IsEqual(n,"remove")?B_(e):w.IsEqual(n,"add")?wr(e):e}function o_(n){return w.IsEqual(n.length,2)&&w.IsEqual(n[0],"-")?"remove":w.IsEqual(n.length,2)&&w.IsEqual(n[0],"+")||w.IsEqual(n.length,1)?"add":"none"}function a_(n){return w.IsEqual(n.length,2)?[n[1]]:[]}function c_(n){return w.IsArray(n[6])&&w.IsEqual(n[6].length,1)?dc(cc(n[3]),n[5],n[6][0],H0(n[1],V0(n[8],n[10]))):dc(cc(n[3]),n[5],rs(n[3]),H0(n[1],V0(n[8],n[10])))}function l_(n){return rs(n)}function u_(n){return BigInt(n)}function p_(n){return parseFloat(n)}function h_(n){return w.IsEqual(n,"true")}function f_(n){return null}function d_(n){return{[n[0]]:n[2]}}function m_(n){return os(n)}function mI(n){return n.reduce((e,t)=>V.Assign(e,t),{})}function g_(n){return mI(n[1])}function x_(n){return os(n)}function y_(n){return n[1]}function __(n){return ac()}function v_(n){return Vi()}function b_(n){return Ti()}function M_(n){return ao()}function S_(n){return Pt()}function T_(n){return ht(n)}function E_(n){return st(n[1])}function w_(n){return n.length===3?[...n[0],...n[2]]:n.length===1?[...n[0]]:[]}function A_(n){return[n[0],...n[1]]}function I_(n){return n[1]}function R_(n){return os(n)}function C_(n){return w.IsEqual(n.length,2)?n[1]:[]}function P_(n){let e=n[2],t=n[3],[i,r]=n[4],s=w.IsEqual(w.Keys(r).length,0)?{}:{patternProperties:r};return{[n[1]]:Ps(e,mc(t,i,s))}}function L_(n){let e=n[2],[t,i]=n[3],r=w.IsEqual(w.Keys(i).length,0)?{}:{patternProperties:i};return{[n[1]]:mc(e,t,r)}}function D_(n){return{[n[1]]:Ps(n[2],n[4])}}function O_(n){return{[n[1]]:n[3]}}function N_(n){return null}function F_(n){return os(n)}function U_(n){return n[1]}function k_(n){let[e,t]=[n[0],n[1]];return V_(V.Assign(e,Vy(t)[0]))}function _c(n){return _t(n.length,2)}function lt(n,e,t){return _c(n)?e(n[0],n[1]):t()}function yI(n,e){return _t(e.indexOf(n),0)?[n,e.slice(n.length)]:[]}function en(n,e){for(let t=0;t<n.length;t++){let i=yI(n[t],e);if(_c(i))return i}return[]}function Gf(n,e){return Array.from({length:e-n+1},(t,i)=>String.fromCharCode(n+i))}var $_=[...Gf(97,122),...Gf(65,90)],Hf="0",Vf=Gf(49,57),ta=[Hf,...Vf],W_=" ",na=`
`;var Us="_",Vu=".",q_="$",$u="-";var j_="//",X_="/*",vI="*/";function K_(n){let e=n.indexOf(vI);return _t(e,-1)?"":n.slice(e+2)}function Y_(n){let e=n.indexOf(na);return _t(e,-1)?"":n.slice(e)}function bI(n){return n.replace(/^[ \t\r\f\v]+/,"")}function Wu(n){let e=bI(n);return e.startsWith(X_)?Wu(K_(e.slice(2))):e.startsWith(j_)?Wu(Y_(e.slice(2))):e}function Nn(n){let e=n.trimStart();return e.startsWith(X_)?Nn(K_(e.slice(2))):e.startsWith(j_)?Nn(Y_(e.slice(2))):e}function qu(n,e){return lt(en([n],e),(t,i)=>[t,i],()=>["",e])}function MI(n,e){return n.includes(e)}function ia(n,e,t,i=""){return lt(en(n,t),(r,s)=>MI(e,r)?ia(n,e,s,i):ia(n,e,s,`${i}${r}`),()=>[i,t])}function SI(n){return en(Vf,n)}var TI=[...ta,Us];function EI(n){return ia(TI,[Us],n)}function wI(n){return lt(en([Hf],n),(e,t)=>[e,t],()=>lt(SI(n),(e,t)=>lt(EI(t),(i,r)=>[`${e}${i}`,r],()=>[]),()=>[]))}function ju(n){return wI(Nn(n))}function AI(n){return qu($u,n)}function II(n){return lt(AI(n),(e,t)=>lt(ju(t),(i,r)=>[`${e}${i}`,r],()=>[]),()=>[])}function Z_(n){return II(Nn(n))}function RI(n){return lt(Z_(n),(e,t)=>lt(en(["n"],t),(i,r)=>[`${e}`,r],()=>[]),()=>[])}function $f(n){return RI(n)}function Wf(n,e){return en([n],e)}function Y(n,e){return _t(n,"")?["",e]:n.startsWith(na)?Wf(n,Wu(e)):n.startsWith(W_)?Wf(n,e):Wf(n,Nn(e))}var J_=[...$_,Us,q_];function CI(n){return en(J_,n)}var PI=[...J_,...ta];function Q_(n,e=""){return lt(en(PI,n),(t,i)=>Q_(i,`${e}${t}`),()=>[e,n])}function LI(n){return lt(CI(n),(e,t)=>lt(Q_(t),(i,r)=>[`${e}${i}`,r],()=>[]),()=>[])}function sn(n){return LI(Nn(n))}var DI=[...ta,Us];function OI(n){return _c(en([Vu],n))}function ev(n){return lt(ia(DI,[Us],n),(e,t)=>_t(e,"")?[]:[e,t],()=>[])}function NI(n){return lt(en([Vu],n),(e,t)=>lt(ev(t),(i,r)=>[`0${e}${i}`,r],()=>[]),()=>[])}function FI(n){return lt(ju(n),(e,t)=>lt(en([Vu],t),(i,r)=>lt(ev(r),(s,o)=>[`${e}${i}${s}`,o],()=>[`${e}`,r]),()=>[`${e}`,t]),()=>[])}function UI(n){return OI(n)?NI(n):FI(n)}function tv(n){return UI(Nn(n))}function kI(n){return qu($u,n)}function BI(n){return lt(kI(n),(e,t)=>lt(tv(t),(i,r)=>[`${e}${i}`,r],()=>[]),()=>[])}function Xu(n){return BI(Nn(n))}function zI(n){return _t(n,"")?[]:[n.slice(0,1),n.slice(1)]}function nv(n,e){return Ql(n,(t,i)=>e.startsWith(t)?!0:nv(i,e),()=>!1)}function ks(n,e,t=""){return lt(zI(e),(i,r)=>nv(n,e)?[t,e]:ks(n,r,`${t}${i}`),()=>[])}function GI(n,e,t){return lt(en([n],t),(i,r)=>lt(ks([e],r),(s,o)=>lt(en([e],o),(a,c)=>[`${s}`,c],()=>[]),()=>[]),()=>[])}function HI(n,e,t){return lt(en([n],t),(i,r)=>lt(ks([na,e],r),(s,o)=>lt(en([e],o),(a,c)=>[`${s}`,c],()=>[]),()=>[]),()=>[])}function iv(n,e,t,i){return t?GI(n,e,Nn(i)):HI(n,e,Nn(i))}function VI(n,e){return en(n,e)}function $I(n,e){return iv(n,n,!1,e)}function WI(n,e){return lt(VI(n,e),(t,i)=>$I(t,`${t}${i}`),()=>[])}function Ku(n,e){return WI(n,Nn(e))}function rv(n,e){return lt(ks(n,e),(t,i)=>_t(t,"")?[]:[t,i],()=>[])}var y=(n,e,t=()=>[])=>n.length===2?e(n):t(),jI=n=>y(y(sn(n),([e,t])=>y(Y("extends",t),([i,r])=>y(vt(r),([s,o])=>y(Y("=",o),([a,c])=>y(vt(c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[W0(e),t]),XI=n=>y(y(sn(n),([e,t])=>y(Y("extends",t),([i,r])=>y(vt(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[q0(e),t]),KI=n=>y(y(sn(n),([e,t])=>y(Y("=",t),([i,r])=>y(vt(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[j0(e),t]),YI=n=>y(sn(n),([e,t])=>[X0(e),t]),av=n=>y(y(jI(n),([e,t])=>[e,t],()=>y(XI(n),([e,t])=>[e,t],()=>y(KI(n),([e,t])=>[e,t],()=>y(YI(n),([e,t])=>[e,t],()=>[])))),([e,t])=>[e,t]),cv=(n,e=[])=>y(y(Y(",",n),([t,i])=>y(av(i),([r,s])=>[[t,r],s])),([t,i])=>cv(i,[...e,t]),()=>[e,n]),ZI=n=>y(y(y(av(n),([e,t])=>y(cv(t),([i,r])=>y(y(Y(",",r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[K0(e),t]),Xf=n=>y(y(Y("<",n),([e,t])=>y(ZI(t),([i,r])=>y(Y(">",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[Y0(e),t]),lv=(n,e=[])=>y(y(Y(",",n),([t,i])=>y(vt(i),([r,s])=>[[t,r],s])),([t,i])=>lv(i,[...e,t]),()=>[e,n]),JI=n=>y(y(y(vt(n),([e,t])=>y(lv(t),([i,r])=>y(y(Y(",",r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[Z0(e),t]),QI=n=>y(y(Y("<",n),([e,t])=>y(JI(t),([i,r])=>y(Y(">",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[J0(e),t]),e1=n=>y(y(sn(n),([e,t])=>y(QI(t),([i,r])=>[[e,i],r])),([e,t])=>[Q0(e),t]),uv=n=>y(y(y(Y(";",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[ey(e),t]),pv=n=>y(Y("string",n),([e,t])=>[ty(e),t]),hv=n=>y(Y("number",n),([e,t])=>[ny(e),t]),t1=n=>y(Y("boolean",n),([e,t])=>[iy(e),t]),n1=n=>y(Y("undefined",n),([e,t])=>[ry(e),t]),i1=n=>y(Y("null",n),([e,t])=>[sy(e),t]),fv=n=>y(Y("integer",n),([e,t])=>[oy(e),t]),r1=n=>y(Y("bigint",n),([e,t])=>[ay(e),t]),s1=n=>y(Y("unknown",n),([e,t])=>[cy(e),t]),o1=n=>y(Y("any",n),([e,t])=>[ly(e),t]),a1=n=>y(Y("object",n),([e,t])=>[uy(e),t]),c1=n=>y(Y("never",n),([e,t])=>[py(e),t]),dv=n=>y(Y("symbol",n),([e,t])=>[hy(e),t]),l1=n=>y(Y("void",n),([e,t])=>[fy(e),t]),u1=n=>y(Y("this",n),([e,t])=>[dy(e),t]),p1=n=>y(y(Y("${",n),([e,t])=>y(vt(t),([i,r])=>y(Y("}",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[_y(e),t]),qf=n=>y(ks(["${","`"],n),([e,t])=>[vy(e),t]),mv=n=>y(y(y(qf(n),([e,t])=>y(p1(t),([i,r])=>y(mv(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y(y(qf(n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y(y(qf(n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>[]))),([e,t])=>[by(e),t]),Kf=n=>y(y(Y("`",n),([e,t])=>y(mv(t),([i,r])=>y(Y("`",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[My(e),t]),h1=n=>y(Kf(n),([e,t])=>[Sy(e),t]),f1=n=>y(y(y(Y("if",n),([e,t])=>y(vt(t),([i,r])=>y(Y("then",r),([s,o])=>y(vt(o),([a,c])=>y(Y("else",c),([l,u])=>y(vt(u),([p,h])=>[[e,i,s,a,l,p],h])))))),([e,t])=>[e,t],()=>y(y(Y("if",n),([e,t])=>y(vt(t),([i,r])=>y(Y("then",r),([s,o])=>y(vt(o),([a,c])=>[[e,i,s,a],c])))),([e,t])=>[e,t],()=>[])),([e,t])=>[Ty(e),t]),d1=n=>y($f(n),([e,t])=>[my(e),t]),m1=n=>y(y(Y("true",n),([e,t])=>[e,t],()=>y(Y("false",n),([e,t])=>[e,t],()=>[])),([e,t])=>[gy(e),t]),g1=n=>y(Xu(n),([e,t])=>[xy(e),t]),x1=n=>y(Ku(["'",'"'],n),([e,t])=>[yy(e),t]),y1=n=>y(y(y(Y("keyof",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[Ey(e),t]),gv=(n,e=[])=>y(y(y(Y("[",n),([t,i])=>y(vt(i),([r,s])=>y(Y("]",s),([o,a])=>[[t,r,o],a]))),([t,i])=>[t,i],()=>y(y(Y("[",n),([t,i])=>y(Y("]",i),([r,s])=>[[t,r],s])),([t,i])=>[t,i],()=>[])),([t,i])=>gv(i,[...e,t]),()=>[e,n]),_1=n=>y(gv(n),([e,t])=>[wy(e),t]),v1=n=>y(y(y(Y("extends",n),([e,t])=>y(vt(t),([i,r])=>y(Y("?",r),([s,o])=>y(vt(o),([a,c])=>y(Y(":",c),([l,u])=>y(vt(u),([p,h])=>[[e,i,s,a,l,p],h])))))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[Ay(e),t]),b1=n=>y(y(y(Y("(",n),([e,t])=>y(vt(t),([i,r])=>y(Y(")",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y(pv(n),([e,t])=>[e,t],()=>y(hv(n),([e,t])=>[e,t],()=>y(t1(n),([e,t])=>[e,t],()=>y(n1(n),([e,t])=>[e,t],()=>y(i1(n),([e,t])=>[e,t],()=>y(fv(n),([e,t])=>[e,t],()=>y(r1(n),([e,t])=>[e,t],()=>y(s1(n),([e,t])=>[e,t],()=>y(o1(n),([e,t])=>[e,t],()=>y(a1(n),([e,t])=>[e,t],()=>y(c1(n),([e,t])=>[e,t],()=>y(dv(n),([e,t])=>[e,t],()=>y(l1(n),([e,t])=>[e,t],()=>y(u1(n),([e,t])=>[e,t],()=>y(d1(n),([e,t])=>[e,t],()=>y(m1(n),([e,t])=>[e,t],()=>y(g1(n),([e,t])=>[e,t],()=>y(x1(n),([e,t])=>[e,t],()=>y(h1(n),([e,t])=>[e,t],()=>y(f1(n),([e,t])=>[e,t],()=>y(L1(n),([e,t])=>[e,t],()=>y(N1(n),([e,t])=>[e,t],()=>y(G1(n),([e,t])=>[e,t],()=>y(z1(n),([e,t])=>[e,t],()=>y(W1(n),([e,t])=>[e,t],()=>y(e1(n),([e,t])=>[e,t],()=>y(q1(n),([e,t])=>[e,t],()=>[])))))))))))))))))))))))))))),([e,t])=>[Iy(e),t]),M1=n=>y(y(y(Y("with",n),([e,t])=>y(Dv(t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[Ry(e),t]),xv=n=>y(y(y1(n),([e,t])=>y(b1(t),([i,r])=>y(_1(r),([s,o])=>y(v1(o),([a,c])=>y(M1(c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[Cy(e),t]),yv=n=>y(y(y(Y("&",n),([e,t])=>y(xv(t),([i,r])=>y(yv(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[e,t]),_v=n=>y(y(xv(n),([e,t])=>y(yv(t),([i,r])=>[[e,i],r])),([e,t])=>[Py(e),t]),vv=n=>y(y(y(Y("|",n),([e,t])=>y(_v(t),([i,r])=>y(vv(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[e,t]),Yu=n=>y(y(_v(n),([e,t])=>y(vv(t),([i,r])=>[[e,i],r])),([e,t])=>[Ly(e),t]),S1=n=>y(y(Y("readonly",n),([e,t])=>y(Yu(t),([i,r])=>[[e,i],r])),([e,t])=>[Dy(e),t]),T1=n=>y(y(Y("|",n),([e,t])=>y(Yu(t),([i,r])=>[[e,i],r])),([e,t])=>[Oy(e),t]),E1=n=>y(y(Xf(n),([e,t])=>y(Y("=",t),([i,r])=>y(vt(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[Ny(e),t]),w1=n=>y(y(y(Y("infer",n),([e,t])=>y(sn(t),([i,r])=>y(Y("extends",r),([s,o])=>y(Yu(o),([a,c])=>[[e,i,s,a],c])))),([e,t])=>[e,t],()=>y(y(Y("infer",n),([e,t])=>y(sn(t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>[])),([e,t])=>[Fy(e),t]),vt=n=>y(y(w1(n),([e,t])=>[e,t],()=>y(T1(n),([e,t])=>[e,t],()=>y(S1(n),([e,t])=>[e,t],()=>y(Yu(n),([e,t])=>[e,t],()=>[])))),([e,t])=>[e,t]),A1=n=>y(Xu(n),([e,t])=>[Uy(e),t]),I1=n=>y(sn(n),([e,t])=>[e,t]),R1=n=>y(Ku(["'",'"'],n),([e,t])=>[e,t]),C1=n=>y(y(Y("[",n),([e,t])=>y(sn(t),([i,r])=>y(Y(":",r),([s,o])=>y(y(fv(o),([a,c])=>[a,c],()=>y(hv(o),([a,c])=>[a,c],()=>y(pv(o),([a,c])=>[a,c],()=>y(dv(o),([a,c])=>[a,c],()=>[])))),([a,c])=>y(Y("]",c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[ky(e),t]),bv=n=>y(y(A1(n),([e,t])=>[e,t],()=>y(I1(n),([e,t])=>[e,t],()=>y(R1(n),([e,t])=>[e,t],()=>y(C1(n),([e,t])=>[e,t],()=>[])))),([e,t])=>[e,t]),Mv=n=>y(y(y(Y("readonly",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[By(e),t]),Sv=n=>y(y(y(Y("?",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[zy(e),t]),Tv=n=>y(y(Mv(n),([e,t])=>y(bv(t),([i,r])=>y(Sv(r),([s,o])=>y(Y(":",o),([a,c])=>y(vt(c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[Gy(e),t]),Zu=n=>y(y(y(Y(",",n),([e,t])=>y(Y(`
`,t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(Y(";",n),([e,t])=>y(Y(`
`,t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(Y(",",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y(y(Y(";",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y(y(Y(`
`,n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>[]))))),([e,t])=>[e,t]),Ev=(n,e=[])=>y(y(Zu(n),([t,i])=>y(Tv(i),([r,s])=>[[t,r],s])),([t,i])=>Ev(i,[...e,t]),()=>[e,n]),P1=n=>y(y(y(Tv(n),([e,t])=>y(Ev(t),([i,r])=>y(y(Zu(r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[Hy(e),t]),Yf=n=>y(y(Y("{",n),([e,t])=>y(P1(t),([i,r])=>y(Y("}",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[$y(e),t]),L1=n=>y(Yf(n),([e,t])=>[Wy(e),t]),D1=n=>y(y(y(sn(n),([e,t])=>y(Y("?",t),([i,r])=>y(Y(":",r),([s,o])=>y(Y("readonly",o),([a,c])=>y(vt(c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[e,t],()=>y(y(sn(n),([e,t])=>y(Y(":",t),([i,r])=>y(Y("readonly",r),([s,o])=>y(vt(o),([a,c])=>[[e,i,s,a],c])))),([e,t])=>[e,t],()=>y(y(sn(n),([e,t])=>y(Y("?",t),([i,r])=>y(Y(":",r),([s,o])=>y(vt(o),([a,c])=>[[e,i,s,a],c])))),([e,t])=>[e,t],()=>y(y(sn(n),([e,t])=>y(Y(":",t),([i,r])=>y(vt(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>[])))),([e,t])=>[qy(e),t]),sv=n=>y(y(D1(n),([e,t])=>[e,t],()=>y(y(Mv(n),([e,t])=>y(vt(t),([i,r])=>y(Sv(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>[])),([e,t])=>[jy(e),t]),wv=n=>y(y(y(Y("...",n),([e,t])=>y(sv(t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(sv(n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>[])),([e,t])=>[Xy(e),t]),Av=(n,e=[])=>y(y(Y(",",n),([t,i])=>y(wv(i),([r,s])=>[[t,r],s])),([t,i])=>Av(i,[...e,t]),()=>[e,n]),O1=n=>y(y(y(wv(n),([e,t])=>y(Av(t),([i,r])=>y(y(Y(",",r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[Ky(e),t]),N1=n=>y(y(Y("[",n),([e,t])=>y(O1(t),([i,r])=>y(Y("]",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[Yy(e),t]),F1=n=>y(y(sn(n),([e,t])=>y(Y("?",t),([i,r])=>y(Y(":",r),([s,o])=>y(Y("readonly",o),([a,c])=>y(vt(c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[Zy(e),t]),U1=n=>y(y(sn(n),([e,t])=>y(Y(":",t),([i,r])=>y(Y("readonly",r),([s,o])=>y(vt(o),([a,c])=>[[e,i,s,a],c])))),([e,t])=>[Jy(e),t]),k1=n=>y(y(sn(n),([e,t])=>y(Y("?",t),([i,r])=>y(Y(":",r),([s,o])=>y(vt(o),([a,c])=>[[e,i,s,a],c])))),([e,t])=>[Qy(e),t]),B1=n=>y(y(sn(n),([e,t])=>y(Y(":",t),([i,r])=>y(vt(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[e_(e),t]),ov=n=>y(y(F1(n),([e,t])=>[e,t],()=>y(U1(n),([e,t])=>[e,t],()=>y(k1(n),([e,t])=>[e,t],()=>y(B1(n),([e,t])=>[e,t],()=>[])))),([e,t])=>[e,t]),Iv=n=>y(y(y(Y("...",n),([e,t])=>y(ov(t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(ov(n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>[])),([e,t])=>[t_(e),t]),Rv=(n,e=[])=>y(y(Y(",",n),([t,i])=>y(Iv(i),([r,s])=>[[t,r],s])),([t,i])=>Rv(i,[...e,t]),()=>[e,n]),Cv=n=>y(y(y(Iv(n),([e,t])=>y(Rv(t),([i,r])=>y(y(Y(",",r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[n_(e),t]),z1=n=>y(y(Y("(",n),([e,t])=>y(Cv(t),([i,r])=>y(Y(")",r),([s,o])=>y(Y("=>",o),([a,c])=>y(vt(c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[i_(e),t]),G1=n=>y(y(Y("new",n),([e,t])=>y(Y("(",t),([i,r])=>y(Cv(r),([s,o])=>y(Y(")",o),([a,c])=>y(Y("=>",c),([l,u])=>y(vt(u),([p,h])=>[[e,i,s,a,l,p],h])))))),([e,t])=>[r_(e),t]),H1=n=>y(y(y(Y("+",n),([e,t])=>y(Y("readonly",t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(Y("-",n),([e,t])=>y(Y("readonly",t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(Y("readonly",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])))),([e,t])=>[s_(e),t]),V1=n=>y(y(y(Y("+",n),([e,t])=>y(Y("?",t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(Y("-",n),([e,t])=>y(Y("?",t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(Y("?",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])))),([e,t])=>[o_(e),t]),$1=n=>y(y(y(Y("as",n),([e,t])=>y(vt(t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[a_(e),t]),W1=n=>y(y(Y("{",n),([e,t])=>y(H1(t),([i,r])=>y(Y("[",r),([s,o])=>y(sn(o),([a,c])=>y(Y("in",c),([l,u])=>y(vt(u),([p,h])=>y($1(h),([f,m])=>y(Y("]",m),([_,g])=>y(V1(g),([x,T])=>y(Y(":",T),([v,b])=>y(vt(b),([A,M])=>y(uv(M),([d,S])=>y(Y("}",S),([P,C])=>[[e,i,s,a,l,p,f,_,x,v,A,d,P],C]))))))))))))),([e,t])=>[c_(e),t]),q1=n=>y(sn(n),([e,t])=>[l_(e),t]),j1=n=>y($f(n),([e,t])=>[u_(e),t]),X1=n=>y(Xu(n),([e,t])=>[p_(e),t]),K1=n=>y(y(Y("true",n),([e,t])=>[e,t],()=>y(Y("false",n),([e,t])=>[e,t],()=>[])),([e,t])=>[h_(e),t]),Y1=n=>y(Ku(['"',"'"],n),([e,t])=>[e,t]),Z1=n=>y(Y("null",n),([e,t])=>[f_(e),t]),J1=n=>y(Y("undefined",n),([e,t])=>[void 0,t]),Pv=n=>y(y(bv(n),([e,t])=>y(Y(":",t),([i,r])=>y(Zf(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[d_(e),t]),Lv=(n,e=[])=>y(y(Zu(n),([t,i])=>y(Pv(i),([r,s])=>[[t,r],s])),([t,i])=>Lv(i,[...e,t]),()=>[e,n]),Q1=n=>y(y(y(Pv(n),([e,t])=>y(Lv(t),([i,r])=>y(y(Zu(r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[m_(e),t]),Dv=n=>y(y(Y("{",n),([e,t])=>y(Q1(t),([i,r])=>y(Y("}",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[g_(e),t]),Ov=(n,e=[])=>y(y(Y(",",n),([t,i])=>y(Zf(i),([r,s])=>[[t,r],s])),([t,i])=>Ov(i,[...e,t]),()=>[e,n]),eR=n=>y(y(y(Zf(n),([e,t])=>y(Ov(t),([i,r])=>y(y(Y(",",r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[x_(e),t]),tR=n=>y(y(Y("[",n),([e,t])=>y(eR(t),([i,r])=>y(Y("]",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[y_(e),t]),Zf=n=>y(y(j1(n),([e,t])=>[e,t],()=>y(X1(n),([e,t])=>[e,t],()=>y(K1(n),([e,t])=>[e,t],()=>y(Y1(n),([e,t])=>[e,t],()=>y(Z1(n),([e,t])=>[e,t],()=>y(J1(n),([e,t])=>[e,t],()=>y(Dv(n),([e,t])=>[e,t],()=>y(tR(n),([e,t])=>[e,t],()=>[])))))))),([e,t])=>[e,t]),nR=n=>y(Y("-?(?:0|[1-9][0-9]*)n",n),([e,t])=>[__(e),t]),iR=n=>y(Y(".*",n),([e,t])=>[v_(e),t]),rR=n=>y(Y("-?(?:0|[1-9][0-9]*)(?:\\.[0-9]+)?",n),([e,t])=>[b_(e),t]),sR=n=>y(Y("-?(?:0|[1-9][0-9]*)",n),([e,t])=>[M_(e),t]),oR=n=>y(Y("(?!)",n),([e,t])=>[S_(e),t]),aR=n=>y(rv(["-?(?:0|[1-9][0-9]*)n",".*","-?(?:0|[1-9][0-9]*)(?:\\.[0-9]+)?","-?(?:0|[1-9][0-9]*)","(?!)","(",")","$","|"],n),([e,t])=>[T_(e),t]),cR=n=>y(y(nR(n),([e,t])=>[e,t],()=>y(iR(n),([e,t])=>[e,t],()=>y(rR(n),([e,t])=>[e,t],()=>y(sR(n),([e,t])=>[e,t],()=>y(oR(n),([e,t])=>[e,t],()=>y(lR(n),([e,t])=>[e,t],()=>y(aR(n),([e,t])=>[e,t],()=>[]))))))),([e,t])=>[e,t]),lR=n=>y(y(Y("(",n),([e,t])=>y(Jf(t),([i,r])=>y(Y(")",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[E_(e),t]),Nv=n=>y(y(y(jf(n),([e,t])=>y(Y("|",t),([i,r])=>y(Nv(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y(y(jf(n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[]))),([e,t])=>[w_(e),t]),jf=n=>y(y(cR(n),([e,t])=>y(Jf(t),([i,r])=>[[e,i],r])),([e,t])=>[A_(e),t]),Jf=n=>y(y(Nv(n),([e,t])=>[e,t],()=>y(jf(n),([e,t])=>[e,t],()=>[])),([e,t])=>[e,t]),c0=n=>y(y(Y("^",n),([e,t])=>y(Jf(t),([i,r])=>y(Y("$",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[I_(e),t]),Fv=(n,e=[])=>y(y(Y(",",n),([t,i])=>y(vt(i),([r,s])=>[[t,r],s])),([t,i])=>Fv(i,[...e,t]),()=>[e,n]),uR=n=>y(y(y(vt(n),([e,t])=>y(Fv(t),([i,r])=>y(y(Y(",",r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[R_(e),t]),Uv=n=>y(y(y(Y("extends",n),([e,t])=>y(uR(t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[C_(e),t]),pR=n=>y(y(Y("interface",n),([e,t])=>y(sn(t),([i,r])=>y(Xf(r),([s,o])=>y(Uv(o),([a,c])=>y(Yf(c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[P_(e),t]),hR=n=>y(y(Y("interface",n),([e,t])=>y(sn(t),([i,r])=>y(Uv(r),([s,o])=>y(Yf(o),([a,c])=>[[e,i,s,a],c])))),([e,t])=>[L_(e),t]),fR=n=>y(y(Y("type",n),([e,t])=>y(sn(t),([i,r])=>y(Xf(r),([s,o])=>y(Y("=",o),([a,c])=>y(vt(c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[D_(e),t]),dR=n=>y(y(Y("type",n),([e,t])=>y(sn(t),([i,r])=>y(Y("=",r),([s,o])=>y(vt(o),([a,c])=>[[e,i,s,a],c])))),([e,t])=>[O_(e),t]),mR=n=>y(y(y(Y("export",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[N_(e),t]),kv=n=>y(y(y(Y(";",n),([e,t])=>y(Y(`
`,t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(Y(";",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y(y(Y(`
`,n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>[]))),([e,t])=>[e,t]),Bv=(n,e=[])=>y(y(kv(n),([t,i])=>y(Qf(i),([r,s])=>[[t,r],s])),([t,i])=>Bv(i,[...e,t]),()=>[e,n]),gR=n=>y(y(y(Qf(n),([e,t])=>y(Bv(t),([i,r])=>y(y(kv(r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[F_(e),t]),Qf=n=>y(y(mR(n),([e,t])=>y(y(pR(t),([i,r])=>[i,r],()=>y(hR(t),([i,r])=>[i,r],()=>y(fR(t),([i,r])=>[i,r],()=>y(dR(t),([i,r])=>[i,r],()=>[])))),([i,r])=>y(uv(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[U_(e),t]),xR=n=>y(y(Qf(n),([e,t])=>y(gR(t),([i,r])=>[[e,i],r])),([e,t])=>[k_(e),t]),zv=n=>y(y(xR(n),([e,t])=>[e,t],()=>y(E1(n),([e,t])=>[e,t],()=>y(vt(n),([e,t])=>[e,t],()=>[]))),([e,t])=>[e,t]);function Gv(n){let e=Kf(`\`${n}\``);return w.IsEqual(e.length,2)?e[0]:Mn()}function _R(n){return n.join("|")}function vR(n){return n.slice(1,n.length-1)}function bR(n,e,t){return Bs(e,`${t}${n}`)}function MR(n,e){return Bs(n,`${e}${n0}`)}function SR(n,e){return Bs(n,`${e}${lu}`)}function TR(n,e){return Bs(n,`${e}${pu}`)}function ER(n,e){return vc(st([ht("false"),ht("true")]),n,e)}function wR(n,e){return Bs(n,`${e}${hu}`)}function AR(n,e,t){return Bs(e,`${t}${vR(n)}`)}function IR(n,e,t){let i=bc(n,{});return vc(i,e,t)}function RR(n,e,t){let i=si(n);return vc(i,e,t)}function Hv(n,e,t,i=[]){return w.ShiftLeft(n,(r,s)=>Hv(s,e,t,[...i,vc(r,[],"")]),()=>Bs(e,`${t}(${_R(i)})`))}function vc(n,e,t){return Wn(n)?RR(n.enum,e,t):ii(n)?SR(e,t):wt(n)?bR(n.const,e,t):Cr(n)?MR(e,t):Hi(n)?ER(e,t):mn(n)?TR(e,t):ri(n)?wR(e,t):nn(n)?AR(n.pattern,e,t):$v(n)?IR(n.parameters[0],e,t):Fe(n)?Hv(n.anyOf,e,t):kx}function Bs(n,e){return w.ShiftLeft(n,(t,i)=>vc(t,i,e),()=>e)}function CR(n){return`^${Bs(n,"")}$`}function Vv(n){let e=CR(n);return du(e)}function bc(n,e){return rt(n)?V.Update(Vv(n),{},e):Tu(n,e)}function Wv(n,e,t,i){let r=Ei(n,e,t);return bc(r,i)}function Tu(n,e={}){return ke("TemplateLiteral",[n],e)}function $v(n){return bn(n)&&w.HasPropertyKey(n,"action")&&w.IsEqual(n.action,"TemplateLiteral")}function qv(n){return bc(n,{})}function PR(n){let e=Gv(n);return qv(e)}function jv(n,e={}){let t=w.IsString(n)?PR(n):qv(n);return V.Update(t,{},e)}function nn(n){return Oe(n,"TemplateLiteral")}var Ze={};Go(Ze,{ExtendsFalse:()=>it,ExtendsTrue:()=>Ie,ExtendsUnion:()=>ed,IsExtendsFalse:()=>LR,IsExtendsTrue:()=>Kv,IsExtendsTrueLike:()=>Lr,IsExtendsUnion:()=>Xv,Match:()=>on});function ed(n){return V.Create({"~kind":"ExtendsUnion"},{inferred:n})}function Xv(n){return w.IsObject(n)&&w.HasPropertyKey(n,"~kind")&&w.HasPropertyKey(n,"inferred")&&w.IsEqual(n["~kind"],"ExtendsUnion")&&w.IsObject(n.inferred)}function Ie(n){return V.Create({"~kind":"ExtendsTrue"},{inferred:n})}function Kv(n){return w.IsObject(n)&&w.HasPropertyKey(n,"~kind")&&w.HasPropertyKey(n,"inferred")&&w.IsEqual(n["~kind"],"ExtendsTrue")&&w.IsObject(n.inferred)}function it(){return V.Create({"~kind":"ExtendsFalse"},{})}function LR(n){return w.IsObject(n)&&w.HasPropertyKey(n,"~kind")&&w.IsEqual(n["~kind"],"ExtendsFalse")}function Lr(n){return Xv(n)||Kv(n)}function on(n,e,t){return Lr(n)?e(n.inferred):t()}function DR(n,e,t,i){return on(gt(n,t,i),r=>Ie(V.Assign(V.Assign(n,r),{[e]:t})),()=>it())}function OR(n,e){return Ie(n)}function NR(n,e,t,i,r){return on(gt(n,e,t),s=>on(gt(s,e,i),o=>Ie(o),()=>it()),()=>on(gt(n,e,r),s=>Ie(s),()=>it()))}function FR(n,e,t){let i=si(t);return gt(n,e,i)}function Yv(n,e,t){return w.ShiftLeft(t,(i,r)=>on(gt(n,e,i),s=>Yv(s,e,r),()=>it()),()=>Ie(n))}function UR(n,e,t){let i=Qn(t);return gt(n,e,i)}function Zv(n,e,t){return w.ShiftLeft(t,(i,r)=>on(gt(n,e,i),s=>Ie(s),()=>Zv(n,e,r)),()=>it())}function At(n,e,t){return Qt(t)?OR(n,e):tn(t)?NR(n,e,t.if,t.then,t.else):Wn(t)?FR(n,e,t.enum):un(t)?DR(n,t.name,e,t.extends):pt(t)?Yv(n,e,t.allOf):nn(t)?UR(n,e,t.pattern):Fe(t)?Zv(n,e,t.anyOf):ln(t)?Ie(n):it()}function Jv(n,e,t){return un(t)?At(n,e,t):Qt(t)?Ie(n):ln(t)?Ie(n):ed(n)}function kR(n,e){let t=oo(n),i=oo(e);return t&&i||!t&&i?!0:!(t&&!i)}function Qv(n,e,t,i){return Kt(i)?kR(e,i)?gt(n,t,i.items):it():At(n,e,i)}function eb(n,e,t){return Cr(t)?Ie(n):At(n,e,t)}function tb(n,e,t){return Hi(t)?Ie(n):At(n,e,t)}function BR(n,e,t,i,r){let s=un(i)?e:i,o=un(i)?i:e,a=Dn(e),c=Dn(i);return!a&&c?it():on(gt(n,s,o),l=>Mc(l,t,r),()=>it())}function zR(n,e,t,i){return w.ShiftLeft(i,(r,s)=>BR(n,e,t,r,s),()=>Dn(e)?Ie(n):it())}function GR(n,e,t){return w.ShiftLeft(e,(i,r)=>zR(n,i,r,t),()=>Ie(n))}function Mc(n,e,t){return GR(n,e,t)}function Ju(n,e,t){return Pr(t)?Ie(n):gt(n,e,t)}function nb(n,e,t,i){return Qt(i)?Ie(n):ln(i)?Ie(n):wn(i)?on(Mc(n,e,i.parameters),r=>Ju(r,t,i.instanceType),()=>it()):it()}function ib(n,e,t,i,r){return on(gt(n,e,r),()=>gt(n,t,r),()=>gt(n,i,r))}function rb(n,e,t){let i=si(e);return gt(n,i,t)}function sb(n,e,t,i){return Qt(i)?Ie(n):ln(i)?Ie(n):An(i)?on(Mc(n,e,i.parameters),r=>Ju(r,t,i.returnType),()=>it()):it()}function ob(n,e,t){return ii(t)?Ie(n):mn(t)?Ie(n):At(n,e,t)}function ab(n,e,t){let i=rn(e);return gt(n,i,t)}function Qu(n,e,t){return e===t?Ie(n):it()}function HR(n,e,t){return wt(t)?Qu(n,e,t.const):Cr(t)?Ie(n):At(n,ht(e),t)}function VR(n,e,t){return wt(t)?Qu(n,e,t.const):Hi(t)?Ie(n):At(n,ht(e),t)}function $R(n,e,t){return wt(t)?Qu(n,e,t.const):mn(t)?Ie(n):At(n,ht(e),t)}function WR(n,e,t){return wt(t)?Qu(n,e,t.const):ri(t)?Ie(n):At(n,ht(e),t)}function cb(n,e,t){return w.IsBigInt(e.const)?HR(n,e.const,t):w.IsBoolean(e.const)?VR(n,e.const,t):w.IsNumber(e.const)?$R(n,e.const,t):w.IsString(e.const)?WR(n,e.const,t):Mn()}function lb(n,e,t){return un(t)?At(n,e,t):Ie(n)}function ub(n,e,t){return jo(t)?Ie(n):At(n,e,t)}function pb(n,e,t){return mn(t)?Ie(n):At(n,e,t)}function qR(n,e,t){return Dn(e)?Dn(t)?Ie(n):it():Ie(n)}function jR(n,e,t){return un(t)&&rr(t.extends)?it():on(gt(n,e,t),i=>qR(i,e,t),()=>it())}function XR(n,e){return n.reduce((t,i)=>i in e?Lr(e[i])?{...t,...e[i].inferred}:Mn():Mn(),{})}function KR(n,e,t){let i={};for(let o of w.Keys(t))i[o]=o in e?jR({},e[o],t[o]):Dn(t[o])?un(t[o])?Ie(V.Assign(n,{[t[o].name]:t[o].extends})):Ie(n):it();let r=w.Values(i).every(o=>Lr(o)),s=r?XR(w.Keys(i),i):{};return r?Ie(s):it()}function YR(n,e,t){let i=KR(n,e,t);return Lr(i)?Ie(V.Assign(n,i.inferred)):it()}function ZR(n,e,t){return YR(n,e,t)}function JR(n,e){return w.Keys(e).reduce((t,i)=>({...t,[i]:w.HasPropertyKey(n,i)?Fe(t[i])?st([...t[i].anyOf,e[i]]):st([n[i],e[i]]):e[i]}),n)}function hb(n,e,t,i){return w.ShiftLeft(e,(r,s)=>on(gt({},n[r],t),o=>hb(n,s,t,JR(i,o)),()=>it()),()=>Ie(i))}function QR(n,e,t,i){let r=w.Keys(e);return hb(e,r,i,n)}function fb(n,e,t){return jn(t)?QR(n,e,Wi(t),oi(t)):St(t)?ZR(n,e,t.properties):At(n,Ye(e),t)}function eC(n,e){return w.IsEqual(w.Keys(e).length,0)?Ie(n):it()}function tC(n,e,t,i,r){return gt(n,t,r)}function db(n,e,t,i){return jn(i)?tC(n,vu(e),t,vu(Wi(i)),oi(i)):St(i)?eC(n,i.properties):Qt(i)?Ie(n):ln(i)?Ie(n):it()}function mb(n,e,t){return ri(t)?Ie(n):At(n,e,t)}function gb(n,e,t){return Ls(t)?Ie(n):At(n,e,t)}function xb(n,e,t){let i=Qn(e);return gt(n,i,t)}function td(n,e){return V.Create({"~kind":"Inferrable"},{name:n,type:e},{})}function Sc(n){return w.IsObject(n)&&w.HasPropertyKey(n,"~kind")&&w.HasPropertyKey(n,"name")&&w.HasPropertyKey(n,"type")&&w.IsEqual(n["~kind"],"Inferrable")&&w.IsString(n.name)&&w.IsObject(n.type)}function nd(n){return Fs(n)?un(n.items)?Kt(n.items.extends)?td(n.items.name,n.items.extends.items):ln(n.items.extends)?td(n.items.name,n.items.extends):void 0:Mn():void 0}function ep(n){return un(n)?td(n.name,n.extends):void 0}function yb(n,e){let t=[];for(let i of n){if(!Lr(gt({},i,e)))return;t.push(i)}return t}function _b(n,e,t,i){let r=yb(t,i);return w.IsArray(r)?Ie(V.Assign(n,{[e]:gn(r)})):it()}function tp(n,e,t,i){let r=yb(t,i);return w.IsArray(r)?Ie(V.Assign(n,{[e]:st(r)})):it()}function nC(n){return[...n].reverse()}function id(n,e){return e?nC(n):n}function iC(n){let e=n.length>0?n[0]:void 0,t=bn(e)?nd(e):void 0;return bn(t)}function rC(n,e,t,i,r,s){return on(gt(n,t,r),o=>vb(o,e,i,s),()=>it())}function sC(n,e,t,i,r){let s=nd(i);return Sc(s)?_b(n,s.name,id(t,e),s.type):w.ShiftLeft(t,(o,a)=>rC(n,e,o,a,i,r),()=>it())}function oC(n,e,t,i){return w.ShiftLeft(i,(r,s)=>sC(n,e,t,r,s),()=>w.IsEqual(t.length,0)?Ie(n):it())}function vb(n,e,t,i){return oC(n,e,t,i)}function aC(n,e,t){let i=zs(n,Ct([],[]),t),r=iC(i);return vb(n,r,id(e,r),id(i,r))}function cC(n,e,t){for(let i of e){let r=gt(n,i,t);if(!Lr(r))return r;n=r.inferred}return Ie(n)}function lC(n,e,t){let i=ep(t);return Sc(i)?tp(n,i.name,e,i.type):cC(n,e,t)}function bb(n,e,t){let i=zs(n,Ct([],[]),e);return Bt(t)?aC(n,i,t.items):Kt(t)?lC(n,i,t.items):At(n,gn(i),t)}function Mb(n,e,t){return Pr(t)?Ie(n):ea(t)?Ie(n):At(n,e,t)}function Sb(n,e,t){return w.ShiftLeft(t,(i,r)=>on(gt(n,e,i),s=>Ie(s),()=>Sb(n,e,r)),()=>it())}function rd(n,e,t){return w.ShiftLeft(e,(i,r)=>on(Sb(n,i,t),s=>rd(s,r,t),()=>it()),()=>Ie(n))}function Tb(n,e,t){let i=ep(t);return Sc(i)?tp(n,i.name,e,i.type):Fe(t)?rd(n,e,t.anyOf):rd(n,e,[t])}function Eb(n,e,t){return un(t)?At(n,e,t):Qt(t)?Ie(n):ln(t)?Ie(n):it()}function wb(n,e,t){return Pr(t)?Ie(n):At(n,e,t)}function gt(n,e,t){return Qt(e)?Jv(n,e,t):Kt(e)?Qv(n,e,e.items,t):Cr(e)?eb(n,e,t):Hi(e)?tb(n,e,t):wn(e)?nb(n,e.parameters,e.instanceType,t):tn(e)?ib(n,e.if,e.then,e.else,t):Wn(e)?rb(n,e.enum,t):An(e)?sb(n,e.parameters,e.returnType,t):ii(e)?ob(n,e,t):pt(e)?ab(n,e.allOf,t):wt(e)?cb(n,e,t):rr(e)?lb(n,e,t):jo(e)?ub(n,e,t):mn(e)?pb(n,e,t):St(e)?fb(n,e.properties,t):jn(e)?db(n,Wi(e),oi(e),t):ri(e)?mb(n,e,t):Ls(e)?gb(n,e,t):nn(e)?xb(n,e.pattern,t):Bt(e)?bb(n,e.items,t):ea(e)?Mb(n,e,t):Fe(e)?Tb(n,e.anyOf,t):ln(e)?Eb(n,e,t):Pr(e)?wb(n,e,t):it()}function uC(n,e){return rn([...n,Ye(e)])}function sd(n,e,t){return rt(n)?V.Update(uC(n,e),{},t):mc(n,e,t)}function Ab(n,e,t,i,r){let s=Ei(n,e,t),o=Tc(n,e,i);return sd(s,o,r)}function mc(n,e,t={}){return ke("Interface",[n,e],t)}function ra(n){return bn(n)&&w.HasPropertyKey(n,"action")&&w.IsEqual(n.action,"Interface")}function Ib(n,e,t={}){return sd(n,e,t)}function pC(n,e,t){return n.includes(t)?!0:Ec([...n,t],e,e[t])}function Rb(n,e,t){let i=iu(t);return ho(n,e,i)}function ho(n,e,t){return w.ShiftLeft(t,(i,r)=>Ec(n,e,i)?!0:ho(n,e,r),()=>!1)}function Ec(n,e,t){return dn(t)?pC(n,e,t.$ref):Kt(t)?Ec(n,e,t.items):wn(t)?ho(n,e,[...t.parameters,t.instanceType]):An(t)?ho(n,e,[...t.parameters,t.returnType]):ra(t)?Rb(n,e,t.parameters[1]):pt(t)?ho(n,e,t.allOf):St(t)?Rb(n,e,t.properties):Fe(t)?ho(n,e,t.anyOf):Bt(t)?ho(n,e,t.items):jn(t)?Ec(n,e,oi(t)):!1}function Cb(n,e,t){return Ec(n,e,t)}function hC(n,e){return e.reduce((t,i)=>Cb([i],n,n[i])?[...t,i]:t,[])}function Pb(n){let e=nu(n);return hC(n,e)}function fC(n,e,t){return t.includes(e)?t:e in n?wc(n,n[e],[...t,e]):Mn()}function Lb(n,e,t){let i=iu(e);return sa(n,i,t)}function sa(n,e,t){return e.reduce((i,r)=>wc(n,r,i),t)}function wc(n,e,t){return dn(e)?fC(n,e.$ref,t):Kt(e)?wc(n,e.items,t):wn(e)?sa(n,[...e.parameters,e.instanceType],t):An(e)?sa(n,[...e.parameters,e.returnType],t):ra(e)?Lb(n,e.parameters[1],t):pt(e)?sa(n,e.allOf,t):St(e)?Lb(n,e.properties,t):Fe(e)?sa(n,e.anyOf,t):Bt(e)?sa(n,e.items,t):jn(e)?wc(n,oi(e),t):t}function Db(n,e,t){return wc(n,t,[e])}function dC(n){return $o()}function mC(n){return w.Keys(n).reduce((e,t)=>({...e,[t]:fo(n[t])}),{})}function Ac(n){return n.reduce((e,t)=>[...e,fo(t)],[])}function fo(n){return dn(n)?dC(n.$ref):Kt(n)?Ni(fo(n.items),eu(n)):wn(n)?Tr(Ac(n.parameters),fo(n.instanceType)):An(n)?Er(Ac(n.parameters),fo(n.returnType)):pt(n)?di(Ac(n.allOf)):St(n)?Ye(mC(n.properties)):jn(n)?_u(Jo(n),fo(oi(n))):Fe(n)?st(Ac(n.anyOf)):Bt(n)?gn(Ac(n.items)):n}function gC(n,e){return e in n?fo(n[e]):On()}function Ob(n){return gC(n.$defs,n.$ref)}function xC(n,e,t){let i=Ei(n,Ct([],[]),e),r=Tc({},Ct([],[]),t);return rn([...i,Ye(r)])}function yC(n,e){return w.Keys(n).filter(i=>e.includes(i)).reduce((i,r)=>{let s=n[r],o=ra(s)?xC(n,s.parameters[0],s.parameters[1]):s;return{...i,[r]:o}},{})}function Nb(n,e,t){let i=Db(n,e,t),r=yC(n,i);return Ar(r,e)}function Fb(n,e){return e in n?dn(n[e])?Fb(n,n[e].$ref):n[e]:Pt()}function Dr(n,e){return Fb(n,e)}function Ub(n){return $n(n)?Ob(n):ru(n)?On():n}function qn(n,e,t){let i=Ub(e),r=Ub(t);return gt(n,i,r)}var uc=0,np=1,pc=2,gu=3;function hc(n,e){let t=[qn({},n,e),qn({},e,n)];return Ze.IsExtendsTrueLike(t[0])&&Ze.IsExtendsTrueLike(t[1])?uc:Ze.IsExtendsTrueLike(t[0])&&Ze.IsExtendsFalse(t[1])?pc:Ze.IsExtendsFalse(t[0])&&Ze.IsExtendsTrueLike(t[1])?gu:np}function od(n,e,t=[],i=e){return w.ShiftLeft(e,(r,s)=>{let o=hc(n,r);return w.IsEqual(o,pc)||w.IsEqual(o,uc)?i:w.IsEqual(o,np)?od(n,s,[...t,r],i):od(n,s,t,i)},()=>[...t,n])}function _C(n,e,t){let i=$i(n);return Qt(i)?[i]:ln(i)?[i]:rr(i)?ip(e,t):St(i)?ip(e,[...t,i]):ip(e,od(i,t))}function ip(n,e=[]){return w.ShiftLeft(n,(t,i)=>_C(t,i,e),()=>e)}function kf(n){let e=ip(n);return Zo(e)}function ad(n,e){return V.Update($i(n),{},e)}function kb(n,e,t,i){let r=he(n,e,t);return ad(r,i)}function Ic(n,e=[]){return Cs(n)&&w.IsEqual(n.action,"Conditional")?dn(n.parameters[0])?Ic(n.parameters[2],Ic(n.parameters[3],[...e,n.parameters[0].$ref])):Ic(n.parameters[2],Ic(n.parameters[3],e)):Cs(n)&&w.IsEqual(n.action,"Mapped")&&Cs(n.parameters[1])&&w.IsEqual(n.parameters[1].action,"KeyOf")&&dn(n.parameters[1].parameters[0])?[...e,n.parameters[1].parameters[0].$ref]:e}function vC(n,e){return n.reduce((t,i)=>[...t,e.includes(i.name)],[])}function Gb(n,e,t=[]){return w.ShiftLeft(n,(i,r)=>w.ShiftLeft(e,(s,o)=>Gb(r,o,[...t,[s,i]]),()=>t),()=>t)}function bC(n){return nn(n)?Qn(n.pattern):Wn(n)?si(n.enum):n}function MC(n){let e=bC(n);return Fe(e)?[...e.anyOf]:[e]}function SC(n,e){return n.reduce((t,i)=>[...t,[...i,e]],[])}function Bb(n,e){return e.reduce((t,i)=>[...t,...SC(n,i)],[])}function zb(n){return n.reduce((e,t)=>w.IsEqual(t[0],!0)?Bb(e,MC(t[1])):Bb(e,[t[1]]),[[]])}function Hb(n,e,t){let i=Ic(t),r=vC(n,i),s=Gb(e,r);return Cs(t)&&w.IsEqual(t.action,"Conditional")||Cs(t)&&w.IsEqual(t.action,"Mapped")?zb(s):[e]}function TC(){return["(not-resolvable)",Pt()]}function EC(){return["(not-generic)",Pt()]}function wC(n,e,t){return[n,Ps(e,t)]}function AC(n,e,t){return e in n?Vb(n,e,n[e],t):TC()}function Vb(n,e,t,i){return Vo(t)?wC(e,t.parameters,t.expression):dn(t)?AC(n,t.$ref,i):EC()}function $b(n,e,t){return Vb(n,"(anonymous)",e,t)}function IC(n,e,t){if(un(e)||as(e)||Ze.IsExtendsTrueLike(qn({},e,t)))return;let i={parameter:n,expect:t,actual:e};throw new Error(`Argument for parameter ${n} does not satisfy constraint`,{cause:i})}function Wb(n,e,t,i,r){let s=he(n,e,r);return IC(t,s,i),V.Assign(n,{[t]:s})}function RC(n,e,t,i,r){let s=he(n,Ct(e.callstack,[]),t.extends),o=he(n,Ct(e.callstack,[]),t.equals);return w.ShiftLeft(r,(a,c)=>cd(Wb(n,e,t.name,s,a),e,i,c),()=>cd(Wb(n,e,t.name,s,o),e,i,[]))}function cd(n,e,t,i){return w.ShiftLeft(t,(r,s)=>RC(n,e,r,s,i),()=>n)}function qb(n,e,t,i){return cd(n,e,t,i)}var ld=0,ud=0;function CC(){if(!w.IsLessThan(ud,ir.Get().maxInstantiationCount))throw Error("Type instantiation is excessively deep and possibly infinite")}function PC(){CC(),ud++,ld++}function LC(){ld--,w.IsEqual(ld,0)&&(ud=0)}function DC(n){return w.IsGreaterThan(n.callstack.length,0)?n.callstack[n.callstack.length-1]:""}function OC(n,e){return w.IsEqual(DC(n),e)}function NC(n,e){return as(n)&&dn(n.target)&&w.IsEqual(e,n.target.$ref)}function jb(n,e,t,i,r,s){PC();try{let o=qb(n,e,i,s),a=he(o,Ct([...e.callstack,t.$ref],e.visited),r),c=as(a)?Ei(o,Ct([],[]),a.arguments):[];return NC(a,t.$ref)?jb(n,Ct([],[]),t,i,r,c):he(o,Ct([],[]),a)}finally{LC()}}function FC(n,e,t,i,r,s){return s.reduce((o,a)=>{let c=jb(n,e,t,i,r,a);return[...o,c]},[])}function UC(n,e,t,i,r,s){let o=Hb(i,s,r),a=FC(n,e,t,i,r,o);return w.IsEqual(a.length,1)?a[0]:gi(a)}function rp(n,e,t,i){let r=Ei(n,e,i),s=$b(n,t,i),o=s[0],a=s[1];return Vo(a)?OC(e,o)?gc(rs(o),r):UC(n,e,rs(o),a.parameters,a.expression,r):gc(t,r)}function gc(n,e){return V.Create({"~kind":"Call"},{type:"call",target:n,arguments:e},{})}function Xb(n,e){return rp({},Ct([],[]),n,e)}function as(n){return Oe(n,"Call")}function kC(n){return V.Discard(n,["~immutable"])}function Kb(n,e){return V.Update(kC(n),{},e)}function Yb(n,e,t,i){let r=he(n,e,t);return Kb(r,i)}function Zb(n,e){return n(e)}function Jb(n,e){return w.IsString(e)?ht(Zb(n,e)):ht(e)}function Qb(n,e){let t=Qn(e);return cs(n,t)}function eM(n,e){let t=e.map(i=>cs(n,i));return st(t)}function cs(n,e){return wt(e)?Jb(n,e.const):nn(e)?Qb(n,e.pattern):Fe(e)?eM(n,e.anyOf):e}function Eu(n,e={}){return ke("Capitalize",[n],e)}function tM(n,e={}){return pd(n,e)}function wu(n,e={}){return ke("Lowercase",[n],e)}function nM(n,e={}){return hd(n,e)}function Au(n,e={}){return ke("Uncapitalize",[n],e)}function iM(n,e={}){return fd(n,e)}function Iu(n,e={}){return ke("Uppercase",[n],e)}function rM(n,e={}){return dd(n,e)}var BC=n=>n[0].toUpperCase()+n.slice(1),zC=n=>n.toLowerCase(),GC=n=>n[0].toLowerCase()+n.slice(1),HC=n=>n.toUpperCase();function pd(n,e){return rt([n])?V.Update(cs(BC,n),{},e):Eu(n,e)}function hd(n,e){return rt([n])?V.Update(cs(zC,n),{},e):wu(n,e)}function fd(n,e){return rt([n])?V.Update(cs(GC,n),{},e):Au(n,e)}function dd(n,e){return rt([n])?V.Update(cs(HC,n),{},e):Iu(n,e)}function sM(n,e,t,i){let r=he(n,e,t);return pd(r,i)}function oM(n,e,t,i){let r=he(n,e,t);return hd(r,i)}function aM(n,e,t,i){let r=he(n,e,t);return fd(r,i)}function cM(n,e,t,i){let r=he(n,e,t);return dd(r,i)}function Ru(n,e,t,i,r={}){return ke("Conditional",[n,e,t,i],r)}function lM(n,e,t,i,r={}){return md({},Ct([],[]),n,e,t,i,r)}function VC(n,e,t,i,r,s){let o=qn(n,t,i);return Ze.IsExtendsUnion(o)?st([he(o.inferred,e,r),he(n,e,s)]):Ze.IsExtendsTrue(o)?he(o.inferred,e,r):he(n,e,s)}function md(n,e,t,i,r,s,o){return rt([t,i])?V.Update(VC(n,e,t,i,r,s),{},o):Ru(t,i,r,s,o)}function uM(n,e,t,i,r,s,o){let a=he(n,e,t),c=he(n,e,i);return md(n,e,a,c,r,s,o)}function Cu(n,e={}){return ke("ConstructorParameters",[n],e)}function pM(n,e={}){return gd(n,e)}function $C(n){let e=wn(n)?n.parameters:[],t=zs({},Ct([],[]),e);return gn(t)}function gd(n,e){return rt([n])?V.Update($C(n),{},e):Cu(n,e)}function hM(n,e,t,i){let r=he(n,e,t);return gd(r,i)}function Pu(n,e,t={}){return ke("Exclude",[n,e],t)}function fM(n,e,t={}){return Rc(n,e,t)}function Rc(n,e,t){return rt([n,e])?V.Update(xu(n,e),{},t):Pu(n,e,t)}function dM(n,e,t,i,r){let s=he(n,e,t),o=he(n,e,i);return Rc(s,o,r)}function Lu(n,e,t={}){return ke("Extract",[n,e],t)}function mM(n,e,t={}){return xd(n,e,t)}function WC(n,e){let t=qn({},n,e);return Ze.IsExtendsTrueLike(t)?[n]:[]}function gM(n,e,t=[]){return w.ShiftLeft(n,(i,r)=>gM(r,e,[...t,...WC(i,e)]),()=>t)}function xM(n,e){let t=$i(n),i=Fe(t)?t.anyOf:[t],r=gM(i,e);return gi(r)}function xd(n,e,t){return rt([n,e])?V.Update(xM(n,e),{},t):Lu(n,e,t)}function yM(n,e,t,i,r){let s=he(n,e,t),o=he(n,e,i);return xd(s,o,r)}function qC(n){return n.reduce((e,t)=>uu(t)?[...e,ht(t)]:e,[])}function oa(n){let e=qC(n);return st(e)}function xc(n,e,t={}){return ke("Index",[n,e],t)}function _M(n,e,t={}){let i=w.IsArray(e)?oa(e):e;return yd(n,i,t)}function vM(n,e){let t=Dr(n,e);return Fi(t)}function bM(n,e,t){let i=or(n,e,t);return Fi(i)}function jC(n,e){let t=w.Keys(n).filter(u=>!w.HasPropertyKey(e,u)),i=w.Keys(e).filter(u=>!w.HasPropertyKey(n,u)),r=w.Keys(n).filter(u=>w.HasPropertyKey(e,u)),s=t.reduce((u,p)=>({...u,[p]:n[p]}),{}),o=i.reduce((u,p)=>({...u,[p]:e[p]}),{}),a=r.reduce((u,p)=>({...u,[p]:mu(n[p],e[p])}),{}),c=V.Assign(s,o);return V.Assign(c,a)}function MM(n){return n.reduce((e,t)=>jC(e,Fi(t)),{})}function SM(n){let e=_0(gn(n));return Fi(e)}function XC(n,e){return w.Keys(n).filter(r=>r in e).reduce((r,s)=>({...r,[s]:M0(n[s],e[s])}),{})}function TM(n,e){return w.ShiftLeft(n,(t,i)=>TM(i,XC(e,Fi(t))),()=>e)}function EM(n){return w.ShiftLeft(n,(e,t)=>TM(t,Fi(e)),()=>Mn())}function Fi(n){return $n(n)?vM(n.$defs,n.$ref):tn(n)?bM(n.if,n.then,n.else):pt(n)?MM(n.allOf):Fe(n)?EM(n.anyOf):Bt(n)?SM(n.items):St(n)?n.properties:{}}function aa(n){let e=Fi(n);return Ye(e)}var KC=new RegExp("^(?:0|[1-9][0-9]*)$");function ca(n){let e=`${n}`;return KC.test(e)?parseInt(e):n}function YC(n){return ht(ca(n))}function wM(n){return n.map(e=>AM(e))}function AM(n){return pt(n)?di(wM(n.allOf)):Fe(n)?st(wM(n.anyOf)):wt(n)?YC(n.const):n}function IM(n,e){let t=AM(e),i=qn({},t,Ti());return Ze.IsExtendsTrueLike(i)?n:wt(e)&&w.IsEqual(e.const,"length")?Ti():Pt()}function RM(n,e){let t=Dr(n,e);return wi(t)}function CM(n,e,t){let i=or(n,e,t);return wi(i)}function PM(n){let e=si(n);return wi(e)}function LM(n){let e=rn(n);return wi(e)}function DM(n){return[`${n}`]}function OM(n){let e=Qn(n);return wi(e)}function NM(n){return n.reduce((e,t)=>[...e,...wi(t)],[])}function wi(n){return $n(n)?RM(n.$defs,n.$ref):tn(n)?CM(n.if,n.then,n.else):Wn(n)?PM(n.enum):pt(n)?LM(n.allOf):wt(n)?DM(n.const):nn(n)?OM(n.pattern):Fe(n)?NM(n.anyOf):[]}function la(n){return wi(n)}function Cc(n,e){return e.map(t=>Pc(n,t))}function Pc(n,e){return Kt(e)?Ni(Pc(n,e.items)):wn(e)?Tr(Cc(n,e.parameters),Pc(n,e.instanceType)):An(e)?Er(Cc(n,e.parameters),Pc(n,e.returnType)):Bt(e)?gn(Cc(n,e.items)):Fe(e)?st(Cc(n,e.anyOf)):pt(e)?di(Cc(n,e.allOf)):Mu(e)?Ye(n):e}function FM(n,e){return Pc(n,e)}function ZC(n,e){let t=e in n?n[e]:Pt();return FM(n,t)}function UM(n,e){return e.reduce((t,i)=>[...t,ZC(n,i)],[])}function JC(n,e){let t=la(e),i=UM(n,t);return gi(i)}var QC=new RegExp(Ns);function eP(n){return n.filter(t=>QC.test(t))}function tP(n){let e=nu(n),t=eP(e),i=UM(n,t);return gi(i)}function kM(n,e){return mn(e)?tP(n):JC(n,e)}function nP(n){return ht(ca(n))}function BM(n){return n.map(e=>_d(e))}function _d(n){return pt(n)?di(BM(n.allOf)):Fe(n)?st(BM(n.anyOf)):wt(n)?nP(n.const):n}function iP(n,e){return n.reduceRight((t,i,r)=>{let s=qn({},ht(r),e);return Ze.IsExtendsTrueLike(s)?[i,...t]:t},[])}function rP(n,e){let t=_d(e),i=iP(n,t);return Ds(i)}function sP(n){return Ds(n)}function zM(n,e){return wt(e)&&w.IsEqual(e.const,"length")?ht(n.length):mn(e)||ii(e)?sP(n):rP(n,e)}function GM(n,e){return Kt(n)?IM(n.items,e):St(n)?kM(n.properties,e):Bt(n)?zM(n.items,e):Pt()}function oP(n){return $n(n)||tn(n)||pt(n)||Fe(n)?aa(n):n}function yd(n,e,t){return rt([n,e])?V.Update(GM(oP(n),e),{},t):xc(n,e,t)}function HM(n,e,t,i,r){let s=he(n,e,t),o=he(n,e,i);return yd(s,o,r)}function Du(n,e={}){return ke("InstanceType",[n],e)}function VM(n,e={}){return vd(n,e)}function aP(n){return wn(n)?n.instanceType:Pt()}function vd(n,e){return rt([n])?V.Update(aP(n),{},e):Du(n,e)}function $M(n,e,t,i={}){let r=he(n,e,t);return vd(r,i)}function yc(n,e={}){return ke("KeyOf",[n],e)}function WM(n,e={}){return bd(n,e)}function qM(){return st([Ti(),Vi(),Xo()])}function jM(n){return Ti()}function cP(n){return n.reduce((t,i)=>uu(i)?[...t,ht(ca(i))]:Mn(),[])}function XM(n){let e=w.Keys(n),t=cP(e);return Ds(t)}function KM(n){return Jo(n)}function YM(n){let e=n.map((t,i)=>ht(i));return Ds(e)}function ZM(n){return Qt(n)?qM():Kt(n)?jM(n.items):St(n)?XM(n.properties):jn(n)?KM(n):Bt(n)?YM(n.items):Pt()}function lP(n){return $n(n)||tn(n)||pt(n)||Fe(n)?aa(n):n}function bd(n,e){return rt([n])?V.Update(ZM(lP(n)),{},e):yc(n,e)}function JM(n,e,t,i){let r=he(n,e,t);return bd(r,i)}function dc(n,e,t,i,r={}){return ke("Mapped",[n,e,t,i],r)}function QM(n,e,t,i,r={}){return Md({},Ct([],[]),n,e,t,i,r)}function uP(n){let e=Qn(n);return sp(e)}function pP(n){return n.reduce((e,t)=>[...e,...sp(t)],[])}function hP(n){let e=si(n);return sp(e)}function fP(n){return w.IsNumber(n)?[ht(`${n}`)]:[ht(n)]}function sp(n){return Wn(n)?hP(n.enum):wt(n)?fP(n.const):nn(n)?uP(n.pattern):Fe(n)?pP(n.anyOf):[n]}function eS(n){return sp(n)}function dP(n){return nn(n)?Qn(n.pattern):n}function mP(n,e,t,i,r,s){let o=V.Assign(n,{[t.name]:i}),a=he(o,e,r),c=dP(a),l=he(o,e,s);return r0(c)||s0(c)?{[c.const]:l}:{}}function gP(n,e,t,i,r,s){return i.reduce((o,a)=>[...o,mP(n,e,t,a,r,s)],[])}function xP(n){return n.reduce((e,t)=>[...e,Ye(t)],[])}function tS(n,e,t,i,r,s){let o=eS(i),a=gP(n,e,t,o,r,s),c=xP(a);return rn(c)}function Md(n,e,t,i,r,s,o){return rt([i])?V.Update(tS(n,e,t,i,r,s),{},o):dc(t,i,r,s,o)}function nS(n,e,t,i,r,s,o){let a=he(n,e,i);return Md(n,e,t,a,r,s,o)}function yP(n,e,t){let i=V.Assign(n,e);return w.Keys(e).filter(s=>t.includes(s)).reduce((s,o)=>({...s,[o]:Nb(i,o,e[o])}),{})}function _P(n,e,t){let i=V.Assign(n,e);return w.Keys(e).filter(s=>!t.includes(s)).reduce((s,o)=>({...s,[o]:he(i,Ct([],[]),e[o])}),{})}function vP(n,e,t){let i=Pb(e),r=yP(n,e,i),s=_P(n,e,i),o={...r,...s};return V.Update(o,{},t)}function op(n,e,t,i){return vP(n,t,i)}function Ou(n,e={}){return ke("NonNullable",[n],e)}function iS(n,e={}){return Sd(n,e)}function bP(n){let e=st([qo(),Qo()]);return Rc(n,e,{})}function Sd(n,e){return rt([n])?V.Update(bP(n),{},e):Ou(n,e)}function rS(n,e,t,i){let r=he(n,e,t);return Sd(r,i)}function Nu(n,e,t={}){return ke("Omit",[n,e],t)}function sS(n,e,t={}){let i=w.IsArray(e)?oa(e):e;return Td(n,i,t)}function ap(n){let e=aa(n);return St(e)?e.properties:Mn()}function MP(n,e){return w.Keys(n).reduce((i,r)=>e.includes(r)?i:{...i,[r]:n[r]},{})}function oS(n,e){let t=ap(n),i=la(e),r=MP(t,i);return Ye(r)}function Td(n,e,t){return rt([n,e])?V.Update(oS(n,e),{},t):Nu(n,e,t)}function aS(n,e,t,i,r){let s=he(n,e,t),o=he(n,e,i);return Td(s,o,r)}function Fu(n,e={}){return ke("Parameters",[n],e)}function cS(n,e={}){return Ed(n,e)}function SP(n){let e=An(n)?n.parameters:[],t=zs({},Ct([],[]),e);return gn(t)}function Ed(n,e){return rt([n])?V.Update(SP(n),{},e):Fu(n,e)}function lS(n,e,t,i){let r=he(n,e,t);return Ed(r,i)}function Uu(n,e={}){return ke("Partial",[n],e)}function uS(n,e={}){return wd(n,e)}function pS(n,e){let t=Dr(n,e),i=Or(t);return Ar(V.Assign(n,{[e]:i}),e)}function hS(n,e,t){let i=or(n,e,t);return Or(i)}function fS(n){let e=rn(n);return Or(e)}function dS(n){let e=n.map(t=>Or(t));return st(e)}function mS(n){let e=w.Keys(n).reduce((i,r)=>({...i,[r]:tu(n[r])}),{});return Ye(e)}function Or(n){return $n(n)?pS(n.$defs,n.$ref):tn(n)?hS(n.if,n.then,n.else):pt(n)?fS(n.allOf):Fe(n)?dS(n.anyOf):St(n)?mS(n.properties):Ye({})}function wd(n,e){return rt([n])?V.Update(Or(n),{},e):Uu(n,e)}function gS(n,e,t,i){let r=he(n,e,t);return wd(r,i)}function ku(n,e,t={}){return ke("Pick",[n,e],t)}function xS(n,e,t={}){let i=w.IsArray(e)?oa(e):e;return Ad(n,i,t)}function TP(n,e){return w.Keys(n).reduce((i,r)=>e.includes(r)?V.Assign(i,{[r]:n[r]}):i,{})}function yS(n,e){let t=ap(n),i=la(e),r=TP(t,i);return Ye(r)}function Ad(n,e,t){return rt([n,e])?V.Update(yS(n,e),{},t):ku(n,e,t)}function _S(n,e,t,i,r){let s=he(n,e,t),o=he(n,e,i);return Ad(s,o,r)}function Bu(n,e={}){return ke("ReadonlyObject",[n],e)}function Id(n,e={}){return Rd(n,e)}var vS=Id;function bS(n){return Wo(Ni(n))}function MS(n,e){let t=Dr(n,e),i=Nr(t);return Ar(V.Assign(n,{[e]:i}),e)}function SS(n,e,t){let i=or(n,e,t);return Nr(i)}function TS(n){let e=rn(n);return Nr(e)}function ES(n){let e=w.Keys(n).reduce((i,r)=>({...i,[r]:au(n[r])}),{});return Ye(e)}function wS(n){return Wo(gn(n))}function AS(n){let e=n.map(t=>Nr(t));return st(e)}function Nr(n){return Kt(n)?bS(n.items):$n(n)?MS(n.$defs,n.$ref):tn(n)?SS(n.if,n.then,n.else):pt(n)?TS(n.allOf):St(n)?ES(n.properties):Bt(n)?wS(n.items):Fe(n)?AS(n.anyOf):n}function Rd(n,e){return rt([n])?V.Update(Nr(n),{},e):Bu(n)}function IS(n,e,t,i){let r=he(n,e,t);return Rd(r,i)}function RS(n,e,t,i){return e.visited.includes(i)?t:i in n?he(n,Ct(e.callstack,[...e.visited,i]),n[i]):t}function CS(n,e){let t=Dr(n,e),i=Fr(t);return Ar(V.Assign(n,{[e]:i}),e)}function PS(n,e,t){let i=or(n,e,t);return Fr(i)}function LS(n){let e=rn(n);return Fr(e)}function DS(n){let e=n.map(t=>Fr(t));return st(e)}function B_(n,e={}){return ke("RemoveOptional",[n],e)}function OS(n,e={}){return lo(n,e)}function NS(n){let e=w.Keys(n).reduce((i,r)=>({...i,[r]:OS(n[r])}),{});return Ye(e)}function Fr(n){return $n(n)?CS(n.$defs,n.$ref):tn(n)?PS(n.if,n.then,n.else):pt(n)?LS(n.allOf):Fe(n)?DS(n.anyOf):St(n)?NS(n.properties):Ye({})}function zu(n,e={}){return ke("Required",[n],e)}function FS(n,e={}){return Cd(n,e)}function Cd(n,e){return rt([n])?V.Update(Fr(n),{},e):zu(n,e)}function US(n,e,t,i){let r=he(n,e,t);return Cd(r,i)}function Gu(n,e={}){return ke("ReturnType",[n],e)}function kS(n,e={}){return Pd(n,e)}function EP(n){return An(n)?n.returnType:Pt()}function Pd(n,e){return rt([n])?V.Update(EP(n),{},e):Gu(n,e)}function BS(n,e,t,i={}){let r=he(n,e,t);return Pd(r,i)}function Hu(n,e){return ke("With",[n,e],{})}function zS(n,e){return Ld(n,e)}function Ld(n,e){return rt([n])?V.Update(n,{},e):Hu(n,e)}function GS(n,e,t,i){let r=he(n,e,t);return Ld(r,i)}function wP(n){return Fs(n)?Bt(n.items)?Dd(n.items.items):un(n.items)?[n]:dn(n.items)?[n]:[Pt()]:[n]}function Dd(n){return n.reduce((t,i)=>[...t,...wP(i)],[])}function Ct(n,e){return{callstack:n,visited:e}}function rt(n){return w.ShiftLeft(n,(e,t)=>dn(e)?!1:rt(t),()=>!0)}function Tc(n,e,t){return w.Keys(t).reduce((i,r)=>({...i,[r]:he(n,e,t[r])}),{})}function zs(n,e,t){let i=Ei(n,e,t);return Dd(i)}function Ei(n,e,t){return t.map(i=>he(n,e,i))}function AP(n,e){let t=Dn(n)?Sr(e,{}):e,i=ss(n)?Mr(t,{}):t;return oo(n)?Lc(i,{}):i}function IP(n,e,t,i,r){return w.IsEqual(t,"AddImmutable")?HS(n,e,i[0],r):w.IsEqual(t,"RemoveImmutable")?Yb(n,e,i[0],r):w.IsEqual(t,"AddReadonly")?Ox(n,e,i[0],r):w.IsEqual(t,"RemoveReadonly")?b0(n,e,i[0],r):w.IsEqual(t,"AddOptional")?Nx(n,e,i[0],r):w.IsEqual(t,"RemoveOptional")?v0(n,e,i[0],r):w.IsEqual(t,"Capitalize")?sM(n,e,i[0],r):w.IsEqual(t,"Conditional")?uM(n,e,i[0],i[1],i[2],i[3],r):w.IsEqual(t,"ConstructorParameters")?hM(n,e,i[0],r):w.IsEqual(t,"Evaluate")?kb(n,e,i[0],r):w.IsEqual(t,"Exclude")?dM(n,e,i[0],i[1],r):w.IsEqual(t,"Extract")?yM(n,e,i[0],i[1],r):w.IsEqual(t,"Index")?HM(n,e,i[0],i[1],r):w.IsEqual(t,"InstanceType")?$M(n,e,i[0],r):w.IsEqual(t,"Interface")?Ab(n,e,i[0],i[1],r):w.IsEqual(t,"KeyOf")?JM(n,e,i[0],r):w.IsEqual(t,"Lowercase")?oM(n,e,i[0],r):w.IsEqual(t,"Mapped")?nS(n,e,i[0],i[1],i[2],i[3],r):w.IsEqual(t,"Module")?op(n,e,i[0],r):w.IsEqual(t,"NonNullable")?rS(n,e,i[0],r):w.IsEqual(t,"Pick")?_S(n,e,i[0],i[1],r):w.IsEqual(t,"Parameters")?lS(n,e,i[0],r):w.IsEqual(t,"Partial")?gS(n,e,i[0],r):w.IsEqual(t,"Omit")?aS(n,e,i[0],i[1],r):w.IsEqual(t,"ReadonlyObject")?IS(n,e,i[0],r):w.IsEqual(t,"Record")?k0(n,e,i[0],i[1],r):w.IsEqual(t,"Required")?US(n,e,i[0],r):w.IsEqual(t,"ReturnType")?BS(n,e,i[0],r):w.IsEqual(t,"TemplateLiteral")?Wv(n,e,i[0],r):w.IsEqual(t,"Uncapitalize")?aM(n,e,i[0],r):w.IsEqual(t,"Uppercase")?cM(n,e,i[0],r):w.IsEqual(t,"With")?GS(n,e,i[0],i[1]):ke(t,i,r)}function RP(n,e,t){let i=dn(t)?RS(n,e,t,t.$ref):Kt(t)?Ni(he(n,e,t.items),eu(t)):as(t)?rp(n,e,t.target,t.arguments):wn(t)?Tr(Ei(n,e,t.parameters),he(n,e,t.instanceType),Fx(t)):An(t)?Er(Ei(n,e,t.parameters),he(n,e,t.returnType),Ux(t)):tn(t)?so(he(n,e,t.if),he(n,e,t.then),he(n,e,t.else),Vx(t)):pt(t)?di(Ei(n,e,t.allOf),Xx(t)):St(t)?Ye(Tc(n,e,t.properties),Gx(t)):jn(t)?B0(Wi(t),he(n,e,oi(t))):Fs(t)?uo(he(n,e,t.items)):Bt(t)?gn(zs(n,e,t.items),y0(t)):Fe(t)?st(Ei(n,e,t.anyOf),a0(t)):t;return AP(t,i)}function he(n,e,t){return Cs(t)?IP(n,e,t.action,t.parameters,t.options):RP(n,e,t)}function Od(n,e){return he(n,Ct([],[]),e)}function Lc(n,e){return V.Update(n,{"~immutable":!0},e)}function HS(n,e,t,i){let r=he(n,e,t);return Lc(r,i)}function z_(n,e={}){return ke("AddImmutable",[n],e)}function Wo(n,e={}){return Lc(n,e)}function G_(n,e={}){return ke("RemoveReadonly",[n],e)}function H_(n,e={}){return ke("Evaluate",[n],e)}function VS(n,e={}){return ad(n,e)}function V_(n,e={}){return ke("Module",[n],e)}function $S(n,e={}){return op({},Ct([],[]),n,e)}function WS(...n){let[e,t,i]=Ir.Match(n,{2:(o,a)=>w.IsString(o)?[{},o,a]:[o,a,{}],3:(o,a,c)=>[o,a,c],1:o=>[{},o,{}]}),r=zv(t),s=w.IsArray(r)&&w.IsEqual(r.length,2)?he(e,Ct([],[]),r[0]):Pt();return V.Update(s,{},i)}var oe={};Go(oe,{Any:()=>$o,Array:()=>Ni,BigInt:()=>ac,Boolean:()=>cu,Call:()=>Xb,Capitalize:()=>tM,Codec:()=>ou,Conditional:()=>lM,Constructor:()=>Tr,ConstructorParameters:()=>pM,Cyclic:()=>Ar,Decode:()=>Zx,DecodeBuilder:()=>oc,Dependent:()=>so,Encode:()=>Jx,EncodeBuilder:()=>sc,Enum:()=>jx,Evaluate:()=>VS,Exclude:()=>fM,Extends:()=>qn,ExtendsResult:()=>Ze,Extract:()=>mM,Function:()=>Er,Generic:()=>Ps,Identifier:()=>cc,Immutable:()=>Qx,Index:()=>_M,Infer:()=>rc,InstanceType:()=>VM,Instantiate:()=>Od,Integer:()=>ao,Interface:()=>Ib,Intersect:()=>di,IsAny:()=>Qt,IsArray:()=>Kt,IsBigInt:()=>Cr,IsBoolean:()=>Hi,IsCall:()=>as,IsCodec:()=>su,IsConstructor:()=>wn,IsCyclic:()=>$n,IsDependent:()=>tn,IsEnum:()=>Wn,IsEnumValue:()=>qx,IsFunction:()=>An,IsGeneric:()=>Vo,IsIdentifier:()=>i0,IsImmutable:()=>oo,IsInfer:()=>un,IsInteger:()=>ii,IsIntersect:()=>pt,IsKind:()=>Oe,IsLiteral:()=>wt,IsNever:()=>rr,IsNull:()=>jo,IsNumber:()=>mn,IsObject:()=>St,IsOptional:()=>Dn,IsParameter:()=>o0,IsReadonly:()=>ss,IsRecord:()=>jn,IsRef:()=>dn,IsRefine:()=>Of,IsRest:()=>Fs,IsSchema:()=>bn,IsString:()=>ri,IsSymbol:()=>Ls,IsTemplateLiteral:()=>nn,IsThis:()=>Mu,IsTuple:()=>Bt,IsUndefined:()=>ea,IsUnion:()=>Fe,IsUnknown:()=>ln,IsUnsafe:()=>ru,IsVoid:()=>Pr,KeyOf:()=>WM,Literal:()=>ht,Lowercase:()=>nM,Mapped:()=>QM,Module:()=>$S,Never:()=>Pt,NonNullable:()=>iS,Null:()=>qo,Number:()=>Ti,Object:()=>Ye,Omit:()=>sS,Optional:()=>Bx,Parameter:()=>co,Parameters:()=>cS,Partial:()=>uS,Pick:()=>xS,Readonly:()=>e0,ReadonlyObject:()=>Id,ReadonlyType:()=>vS,Record:()=>_u,RecordKey:()=>Jo,RecordPattern:()=>Wi,RecordValue:()=>oi,Ref:()=>rs,Refine:()=>t0,Required:()=>FS,Rest:()=>uo,ReturnType:()=>kS,Script:()=>WS,String:()=>Vi,Symbol:()=>Xo,TemplateLiteral:()=>jv,This:()=>bu,Tuple:()=>gn,Uncapitalize:()=>iM,Undefined:()=>Qo,Union:()=>st,Unknown:()=>On,Unsafe:()=>Hx,Uppercase:()=>rM,Void:()=>Su,With:()=>zS});var qS=oe.Object({cameraPosition:oe.Array(oe.Number(),{minItems:3,maxItems:3}),cameraTarget:oe.Array(oe.Number(),{minItems:3,maxItems:3}),boundingBox:oe.Optional(oe.Object({min:oe.Array(oe.Number(),{minItems:3,maxItems:3}),max:oe.Array(oe.Number(),{minItems:3,maxItems:3})})),vertexCount:oe.Optional(oe.Integer({minimum:0})),triangleCount:oe.Optional(oe.Integer({minimum:0})),materialColors:oe.Optional(oe.Array(oe.Object({name:oe.String(),hex:oe.String()}),{maxItems:64}))}),jS=oe.Object({kind:oe.Union([oe.Literal("transform"),oe.Literal("color"),oe.Literal("wireframe")]),position:oe.Optional(oe.Array(oe.Number(),{minItems:3,maxItems:3})),rotation:oe.Optional(oe.Array(oe.Number(),{minItems:3,maxItems:3})),scale:oe.Optional(oe.Array(oe.Number(),{minItems:3,maxItems:3})),hex:oe.Optional(oe.String({pattern:"^#[0-9a-fA-F]{6}$"})),wireframe:oe.Optional(oe.Boolean()),mesh:oe.Optional(oe.String({maxLength:120}))},{additionalProperties:!1}),CP=oe.Object({id:oe.String(),name:oe.String(),format:oe.String(),sizeBytes:oe.Number(),openedAt:oe.String(),stored:oe.Boolean(),snapshots:oe.Integer(),filePath:oe.Optional(oe.String())}),Nd=Rf({pluginId:"model3d",operations:{"models.list":{kind:"query",description:"List 3D models known to this OpenClaw installation: ones opened in the 3D Viewer panel or uploaded to the server. Returns id, name, format, size, whether the file bytes are stored server-side, and snapshot count.",input:oe.Object({},{additionalProperties:!1}),output:oe.Object({models:oe.Array(CP)}),tool:{name:"model3d_list",label:"List 3D models"}},"model.latest":{kind:"query",description:"Get the most recent viewer snapshot of a 3D model: the absolute file path of the rendered PNG plus camera and mesh metadata. To see the model as the user framed it, open the image at snapshotPath with your image/vision tool, then comment using the metadata (camera angle, bounding box, vertex count).",input:oe.Object({modelId:oe.Optional(oe.String({maxLength:128}))}),output:oe.Object({found:oe.Boolean(),modelId:oe.Optional(oe.String()),snapshotPath:oe.Optional(oe.String()),metadata:oe.Optional(qS),message:oe.Optional(oe.String())}),tool:{name:"model3d_view",label:"View latest 3D model snapshot"}},"model.register":{kind:"action",description:"Register a 3D model opened in the viewer with metadata only (bytes stay on the client machine). Use from the viewer panel; not for agents.",input:oe.Object({name:oe.String({maxLength:200}),format:oe.String({maxLength:32}),sizeBytes:oe.Number({minimum:0})}),output:oe.Object({ok:oe.Boolean(),modelId:oe.String()})},"model.upload":{kind:"action",description:"Store 3D model file bytes in this installation's state so the model can be reopened from any device. Capped by maxUploadMiB config.",input:oe.Object({name:oe.String({maxLength:200}),format:oe.String({maxLength:32}),sizeBytes:oe.Number({minimum:0}),dataBase64:oe.String({maxLength:16e6})}),output:oe.Object({ok:oe.Boolean(),modelId:oe.String(),stored:oe.Boolean(),error:oe.Optional(oe.String())})},"model.snapshot.submit":{kind:"action",description:"Store a rendered PNG snapshot plus camera/mesh metadata from the 3D Viewer panel so the agent can look at the model at the angle the user framed.",input:oe.Object({name:oe.String({maxLength:200}),format:oe.String({maxLength:32}),pngBase64:oe.String({maxLength:8e6}),metadata:qS}),output:oe.Object({ok:oe.Boolean(),modelId:oe.String(),snapshotPath:oe.String(),error:oe.Optional(oe.String())})},"model.remove":{kind:"action",description:"Remove a model entry and its stored snapshots and file bytes from the registry.",input:oe.Object({modelId:oe.String({maxLength:128})}),output:oe.Object({ok:oe.Boolean(),removed:oe.Boolean()})},"model.edit":{kind:"action",description:"Apply live edits to a 3D model that is registered in the Model 3D Viewer. The user's open panel shows the changes within about a second, in the order you send them, and the user can undo them with Ctrl+Z. Edit kinds: transform (position/rotation/scale as 3-number arrays, applied to the selected mesh or the whole model), color (hex #rrggbb on materials), wireframe (boolean). Optional `mesh`: a substring of a mesh name to limit the scope. `modelId` optional; defaults to the most recently opened model.",input:oe.Object({modelId:oe.Optional(oe.String({maxLength:128})),edits:oe.Array(jS,{minItems:1,maxItems:32})}),output:oe.Object({ok:oe.Boolean(),modelId:oe.String(),applied:oe.Integer({minimum:0}),revision:oe.Integer({minimum:0}),error:oe.Optional(oe.String())}),tool:{name:"model3d_edit",label:"Edit the 3D model live in the viewer panel"}},"model.sync":{kind:"action",description:"Internal: the viewer panel polls this to receive agent edit commands in order (journal cursor based). Not intended for agents.",input:oe.Object({modelId:oe.String({maxLength:128}),cursor:oe.Integer({minimum:0})}),output:oe.Object({ok:oe.Boolean(),exists:oe.Boolean(),revision:oe.Integer({minimum:0}),firstIndex:oe.Integer({minimum:0}),commands:oe.Array(jS)})}},events:{}});var Zs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Js={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},HT=0,Tm=1,VT=2;var vl=1,$T=2,za=3,Xr=0,bi=1,Ci=2,Do=0,Ga=1,Em=2,wm=3,Am=4,WT=5;var Oo=100,qT=101,jT=102,XT=103,KT=104,YT=200,ZT=201,JT=202,QT=203,Im=204,Rm=205,eE=206,tE=207,nE=208,iE=209,rE=210,sE=211,oE=212,aE=213,cE=214,Vp=0,$p=1,Wp=2,Ea=3,qp=4,jp=5,Xp=6,Kp=7,bl=0,lE=1,uE=2,Kr=0,Cm=1,Pm=2,Lm=3,Dm=4,Om=5,Nm=6,Fm=7,cm="attached",pE="detached",Um=300,Es=301,Qs=302,No=303,Ml=304,pr=1e3,yi=1001,wa=1002,Yt=1003,Ha=1004;var Sl=1005;var Fn=1006,dh=1007;var Yr=1008;var Pi=1009,km=1010,Bm=1011,Va=1012,mh=1013,xr=1014,Mi=1015,yr=1016,gh=1017,xh=1018,Fo=1020,zm=35902,Gm=35899,Hm=1021,Vm=1022,Ki=1023,zr=1026,Zr=1027,yh=1028,_h=1029,eo=1030,vh=1031;var bh=1033,Tl=33776,El=33777,wl=33778,Al=33779,Mh=35840,Sh=35841,Th=35842,Eh=35843,wh=36196,Ah=37492,Ih=37496,Rh=37488,Ch=37489,Il=37490,Ph=37491,Lh=37808,Dh=37809,Oh=37810,Nh=37811,Fh=37812,Uh=37813,kh=37814,Bh=37815,zh=37816,Gh=37817,Hh=37818,Vh=37819,$h=37820,Wh=37821,qh=36492,jh=36494,Xh=36495,Kh=36283,Yh=36284,Rl=36285,Zh=36286;var vo=2300,bo=2301,Gp=2302,lm=2303,um=2400,pm=2401,hm=2402,hE=2500;var $m=0,Cl=1,$a=2,fE=3200;var Wa=0,dE=1,ws="",ft="srgb",_i="srgb-linear",qc="linear",zt="srgb";var Hp=7680;var mE=519,gE=512,xE=513,yE=514,Wm=515,_E=516,vE=517,qm=518,jm=519,Xm=35044;var Km="300 es",ji=2e3,Aa=2001;function PP(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var LP={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(LP.Float16Array=Float16Array);function DP(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ia(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function bE(){let n=Ia("canvas");return n.style.display="block",n}var XS={},Ra=null;function jc(...n){let e="THREE."+n.shift();Ra?Ra("log",e,...n):console.log(e,...n)}function ME(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function $e(...n){n=ME(n);let e="THREE."+n.shift();if(Ra)Ra("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Je(...n){n=ME(n);let e="THREE."+n.shift();if(Ra)Ra("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Xi(...n){let e=n.join(" ");e in XS||(XS[e]=!0,$e(...n))}function SE(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var TE={[Vp]:Vp,[Wp]:Xp,[qp]:qp,[Ea]:jp,[$p]:$p,[Xp]:Wp,[Kp]:Kp,[jp]:Ea},hr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},ai=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],KS=1234567,$c=Math.PI/180,Mo=180/Math.PI;function Jr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ai[n&255]+ai[n>>8&255]+ai[n>>16&255]+ai[n>>24&255]+"-"+ai[e&255]+ai[e>>8&255]+"-"+ai[e>>16&15|64]+ai[e>>24&255]+"-"+ai[t&63|128]+ai[t>>8&255]+"-"+ai[t>>16&255]+ai[t>>24&255]+ai[i&255]+ai[i>>8&255]+ai[i>>16&255]+ai[i>>24&255]).toLowerCase()}function at(n,e,t){return Math.max(e,Math.min(t,n))}function Ym(n,e){return(n%e+e)%e}function OP(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function NP(n,e,t){return n!==e?(t-n)/(e-n):0}function Wc(n,e,t){return(1-t)*n+t*e}function FP(n,e,t,i){return Wc(n,e,1-Math.exp(-t*i))}function UP(n,e=1){return e-Math.abs(Ym(n,e*2)-e)}function kP(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function BP(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function zP(n,e){return n+Math.floor(Math.random()*(e-n+1))}function GP(n,e){return n+Math.random()*(e-n)}function HP(n){return n*(.5-Math.random())}function VP(n){n!==void 0&&(KS=n);let e=KS+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function $P(n){return n*$c}function WP(n){return n*Mo}function qP(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function jP(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Pl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function XP(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),u=o((e+i)/2),p=s((e-i)/2),h=o((e-i)/2),f=s((i-e)/2),m=o((i-e)/2);switch(r){case"XYX":n.set(a*u,c*p,c*h,a*l);break;case"YZY":n.set(c*h,a*u,c*p,a*l);break;case"ZXZ":n.set(c*p,c*h,a*u,a*l);break;case"XZX":n.set(a*u,c*m,c*f,a*l);break;case"YXY":n.set(c*f,a*u,c*m,a*l);break;case"ZYZ":n.set(c*m,c*f,a*u,a*l);break;default:$e("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Jh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zm(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Jh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Jm(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Jh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var yn={DEG2RAD:$c,RAD2DEG:Mo,generateUUID:Jr,clamp:at,euclideanModulo:Ym,mapLinear:OP,inverseLerp:NP,lerp:Wc,damp:FP,pingpong:UP,smoothstep:kP,smootherstep:BP,randInt:zP,randFloat:GP,randFloatSpread:HP,seededRandom:VP,degToRad:$P,radToDeg:WP,isPowerOfTwo:qP,ceilPowerOfTwo:jP,floorPowerOfTwo:Pl,setQuaternionFromProperEuler:XP,normalize:Jm,denormalize:Zm},Be=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],p=i[r+3],h=s[o+0],f=s[o+1],m=s[o+2],_=s[o+3];if(p!==_||c!==h||l!==f||u!==m){let g=c*h+l*f+u*m+p*_;g<0&&(h=-h,f=-f,m=-m,_=-_,g=-g);let x=1-a;if(g<.9995){let T=Math.acos(g),v=Math.sin(T);x=Math.sin(x*T)/v,a=Math.sin(a*T)/v,c=c*x+h*a,l=l*x+f*a,u=u*x+m*a,p=p*x+_*a}else{c=c*x+h*a,l=l*x+f*a,u=u*x+m*a,p=p*x+_*a;let T=1/Math.sqrt(c*c+l*l+u*u+p*p);c*=T,l*=T,u*=T,p*=T}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],p=s[o],h=s[o+1],f=s[o+2],m=s[o+3];return e[t]=a*m+u*p+c*f-l*h,e[t+1]=c*m+u*h+l*p-a*f,e[t+2]=l*m+u*f+a*h-c*p,e[t+3]=u*m-a*p-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),p=a(s/2),h=c(i/2),f=c(r/2),m=c(s/2);switch(o){case"XYZ":this._x=h*u*p+l*f*m,this._y=l*f*p-h*u*m,this._z=l*u*m+h*f*p,this._w=l*u*p-h*f*m;break;case"YXZ":this._x=h*u*p+l*f*m,this._y=l*f*p-h*u*m,this._z=l*u*m-h*f*p,this._w=l*u*p+h*f*m;break;case"ZXY":this._x=h*u*p-l*f*m,this._y=l*f*p+h*u*m,this._z=l*u*m+h*f*p,this._w=l*u*p-h*f*m;break;case"ZYX":this._x=h*u*p-l*f*m,this._y=l*f*p+h*u*m,this._z=l*u*m-h*f*p,this._w=l*u*p+h*f*m;break;case"YZX":this._x=h*u*p+l*f*m,this._y=l*f*p+h*u*m,this._z=l*u*m-h*f*p,this._w=l*u*p-h*f*m;break;case"XZY":this._x=h*u*p-l*f*m,this._y=l*f*p-h*u*m,this._z=l*u*m+h*f*p,this._w=l*u*p+h*f*m;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],p=t[10],h=i+a+p;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(i>a&&i>p){let f=2*Math.sqrt(1+i-a-p);this._w=(u-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>p){let f=2*Math.sqrt(1+a-i-p);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+p-i-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(at(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(YS.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(YS.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),u=2*(a*t-s*r),p=2*(s*i-o*t);return this.x=t+c*l+o*p-a*u,this.y=i+c*u+a*l-s*p,this.z=r+c*p+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Fd.copy(this).projectOnVector(e),this.sub(Fd)}reflect(e){return this.sub(Fd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(at(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Fd=new O,YS=new Tt,nt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],p=i[7],h=i[2],f=i[5],m=i[8],_=r[0],g=r[3],x=r[6],T=r[1],v=r[4],b=r[7],A=r[2],M=r[5],d=r[8];return s[0]=o*_+a*T+c*A,s[3]=o*g+a*v+c*M,s[6]=o*x+a*b+c*d,s[1]=l*_+u*T+p*A,s[4]=l*g+u*v+p*M,s[7]=l*x+u*b+p*d,s[2]=h*_+f*T+m*A,s[5]=h*g+f*v+m*M,s[8]=h*x+f*b+m*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],p=u*o-a*l,h=a*c-u*s,f=l*s-o*c,m=t*p+i*h+r*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=p*_,e[1]=(r*l-u*i)*_,e[2]=(a*i-r*o)*_,e[3]=h*_,e[4]=(u*t-r*c)*_,e[5]=(r*s-a*t)*_,e[6]=f*_,e[7]=(i*c-l*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Xi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ud.makeScale(e,t)),this}rotate(e){return Xi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ud.makeRotation(-e)),this}translate(e,t){return Xi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ud.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ud=new nt,ZS=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),JS=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function KP(){let n={enabled:!0,workingColorSpace:_i,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===zt&&(r.r=ms(r.r),r.g=ms(r.g),r.b=ms(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===zt&&(r.r=Ta(r.r),r.g=Ta(r.g),r.b=Ta(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ws?qc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[_i]:{primaries:e,whitePoint:i,transfer:qc,toXYZ:ZS,fromXYZ:JS,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ft},outputColorSpaceConfig:{drawingBufferColorSpace:ft}},[ft]:{primaries:e,whitePoint:i,transfer:zt,toXYZ:ZS,fromXYZ:JS,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ft}}}),n}var tt=KP();function ms(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ta(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ua,Yp=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ua===void 0&&(ua=Ia("canvas")),ua.width=e.width,ua.height=e.height;let r=ua.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ua}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ia("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ms(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ms(t[i]/255)*255):t[i]=ms(t[i]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},YP=0,Ca=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:YP++}),this.uuid=Jr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(kd(r[o].image)):s.push(kd(r[o]))}else s=kd(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function kd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Yp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}var ZP=0,Bd=new O,Rn=class n extends hr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=yi,r=yi,s=Fn,o=Yr,a=Ki,c=Pi,l=n.DEFAULT_ANISOTROPY,u=ws){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ZP++}),this.uuid=Jr(),this.name="",this.source=new Ca(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bd).x}get height(){return this.source.getSize(Bd).y}get depth(){return this.source.getSize(Bd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){$e(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Um)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pr:e.x=e.x-Math.floor(e.x);break;case yi:e.x=e.x<0?0:1;break;case wa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pr:e.y=e.y-Math.floor(e.y);break;case yi:e.y=e.y<0?0:1;break;case wa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Um;Rn.DEFAULT_ANISOTROPY=1;var ut=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=at(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],u=c[4],p=c[8],h=c[1],f=c[5],m=c[9],_=c[2],g=c[6],x=c[10];if(Math.abs(u-h)<.01&&Math.abs(p-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(p+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,b=(f+1)/2,A=(x+1)/2,M=(u+h)/4,d=(p+_)/4,S=(m+g)/4;return v>b&&v>A?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=M/i,s=d/i):b>A?b<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),i=M/r,s=S/r):A<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),i=d/s,r=S/s),this.set(i,r,s,t),this}let T=Math.sqrt((g-m)*(g-m)+(p-_)*(p-_)+(h-u)*(h-u));return Math.abs(T)<.001&&(T=1),this.x=(g-m)/T,this.y=(p-_)/T,this.z=(h-u)/T,this.w=Math.acos((l+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=at(this.x,e.x,t.x),this.y=at(this.y,e.y,t.y),this.z=at(this.z,e.z,t.z),this.w=at(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=at(this.x,e,t),this.y=at(this.y,e,t),this.z=at(this.z,e,t),this.w=at(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(at(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zp=class extends hr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Rn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ca(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zi=class extends Zp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Xc=class extends Rn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jp=class extends Rn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var De=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,o,a,c,l,u,p,h,f,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,u,p,h,f,m,_,g)}set(e,t,i,r,s,o,a,c,l,u,p,h,f,m,_,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=i,x[12]=r,x[1]=s,x[5]=o,x[9]=a,x[13]=c,x[2]=l,x[6]=u,x[10]=p,x[14]=h,x[3]=f,x[7]=m,x[11]=_,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/pa.setFromMatrixColumn(e,0).length(),s=1/pa.setFromMatrixColumn(e,1).length(),o=1/pa.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){let h=o*u,f=o*p,m=a*u,_=a*p;t[0]=c*u,t[4]=-c*p,t[8]=l,t[1]=f+m*l,t[5]=h-_*l,t[9]=-a*c,t[2]=_-h*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){let h=c*u,f=c*p,m=l*u,_=l*p;t[0]=h+_*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*p,t[5]=o*u,t[9]=-a,t[2]=f*a-m,t[6]=_+h*a,t[10]=o*c}else if(e.order==="ZXY"){let h=c*u,f=c*p,m=l*u,_=l*p;t[0]=h-_*a,t[4]=-o*p,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*u,t[9]=_-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let h=o*u,f=o*p,m=a*u,_=a*p;t[0]=c*u,t[4]=m*l-f,t[8]=h*l+_,t[1]=c*p,t[5]=_*l+h,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let h=o*c,f=o*l,m=a*c,_=a*l;t[0]=c*u,t[4]=_-h*p,t[8]=m*p+f,t[1]=p,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*p+m,t[10]=h-_*p}else if(e.order==="XZY"){let h=o*c,f=o*l,m=a*c,_=a*l;t[0]=c*u,t[4]=-p,t[8]=l*u,t[1]=h*p+_,t[5]=o*u,t[9]=f*p-m,t[2]=m*p-f,t[6]=a*u,t[10]=_*p+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(JP,e,QP)}lookAt(e,t,i){let r=this.elements;return Ui.subVectors(e,t),Ui.lengthSq()===0&&(Ui.z=1),Ui.normalize(),Gs.crossVectors(i,Ui),Gs.lengthSq()===0&&(Math.abs(i.z)===1?Ui.x+=1e-4:Ui.z+=1e-4,Ui.normalize(),Gs.crossVectors(i,Ui)),Gs.normalize(),cp.crossVectors(Ui,Gs),r[0]=Gs.x,r[4]=cp.x,r[8]=Ui.x,r[1]=Gs.y,r[5]=cp.y,r[9]=Ui.y,r[2]=Gs.z,r[6]=cp.z,r[10]=Ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],p=i[5],h=i[9],f=i[13],m=i[2],_=i[6],g=i[10],x=i[14],T=i[3],v=i[7],b=i[11],A=i[15],M=r[0],d=r[4],S=r[8],P=r[12],C=r[1],D=r[5],U=r[9],N=r[13],k=r[2],$=r[6],Z=r[10],W=r[14],Q=r[3],j=r[7],se=r[11],de=r[15];return s[0]=o*M+a*C+c*k+l*Q,s[4]=o*d+a*D+c*$+l*j,s[8]=o*S+a*U+c*Z+l*se,s[12]=o*P+a*N+c*W+l*de,s[1]=u*M+p*C+h*k+f*Q,s[5]=u*d+p*D+h*$+f*j,s[9]=u*S+p*U+h*Z+f*se,s[13]=u*P+p*N+h*W+f*de,s[2]=m*M+_*C+g*k+x*Q,s[6]=m*d+_*D+g*$+x*j,s[10]=m*S+_*U+g*Z+x*se,s[14]=m*P+_*N+g*W+x*de,s[3]=T*M+v*C+b*k+A*Q,s[7]=T*d+v*D+b*$+A*j,s[11]=T*S+v*U+b*Z+A*se,s[15]=T*P+v*N+b*W+A*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],p=e[6],h=e[10],f=e[14],m=e[3],_=e[7],g=e[11],x=e[15],T=c*f-l*h,v=a*f-l*p,b=a*h-c*p,A=o*f-l*u,M=o*h-c*u,d=o*p-a*u;return t*(_*T-g*v+x*b)-i*(m*T-g*A+x*M)+r*(m*v-_*A+x*d)-s*(m*b-_*M+g*d)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-i*(s*u-a*c)+r*(s*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],p=e[9],h=e[10],f=e[11],m=e[12],_=e[13],g=e[14],x=e[15],T=t*a-i*o,v=t*c-r*o,b=t*l-s*o,A=i*c-r*a,M=i*l-s*a,d=r*l-s*c,S=u*_-p*m,P=u*g-h*m,C=u*x-f*m,D=p*g-h*_,U=p*x-f*_,N=h*x-f*g,k=T*N-v*U+b*D+A*C-M*P+d*S;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/k;return e[0]=(a*N-c*U+l*D)*$,e[1]=(r*U-i*N-s*D)*$,e[2]=(_*d-g*M+x*A)*$,e[3]=(h*M-p*d-f*A)*$,e[4]=(c*C-o*N-l*P)*$,e[5]=(t*N-r*C+s*P)*$,e[6]=(g*b-m*d-x*v)*$,e[7]=(u*d-h*b+f*v)*$,e[8]=(o*U-a*C+l*S)*$,e[9]=(i*C-t*U-s*S)*$,e[10]=(m*M-_*b+x*T)*$,e[11]=(p*b-u*M-f*T)*$,e[12]=(a*P-o*D-c*S)*$,e[13]=(t*D-i*P+r*S)*$,e[14]=(_*v-m*A-g*T)*$,e[15]=(u*A-p*v+h*T)*$,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,p=a+a,h=s*l,f=s*u,m=s*p,_=o*u,g=o*p,x=a*p,T=c*l,v=c*u,b=c*p,A=i.x,M=i.y,d=i.z;return r[0]=(1-(_+x))*A,r[1]=(f+b)*A,r[2]=(m-v)*A,r[3]=0,r[4]=(f-b)*M,r[5]=(1-(h+x))*M,r[6]=(g+T)*M,r[7]=0,r[8]=(m+v)*d,r[9]=(g-T)*d,r[10]=(1-(h+_))*d,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=pa.set(r[0],r[1],r[2]).length(),a=pa.set(r[4],r[5],r[6]).length(),c=pa.set(r[8],r[9],r[10]).length();s<0&&(o=-o),ar.copy(this);let l=1/o,u=1/a,p=1/c;return ar.elements[0]*=l,ar.elements[1]*=l,ar.elements[2]*=l,ar.elements[4]*=u,ar.elements[5]*=u,ar.elements[6]*=u,ar.elements[8]*=p,ar.elements[9]*=p,ar.elements[10]*=p,t.setFromRotationMatrix(ar),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,r,s,o,a=ji,c=!1){let l=this.elements,u=2*s/(t-e),p=2*s/(i-r),h=(t+e)/(t-e),f=(i+r)/(i-r),m,_;if(c)m=s/(o-s),_=o*s/(o-s);else if(a===ji)m=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Aa)m=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=p,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=ji,c=!1){let l=this.elements,u=2/(t-e),p=2/(i-r),h=-(t+e)/(t-e),f=-(i+r)/(i-r),m,_;if(c)m=1/(o-s),_=o/(o-s);else if(a===ji)m=-2/(o-s),_=-(o+s)/(o-s);else if(a===Aa)m=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=p,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},pa=new O,ar=new De,JP=new O(0,0,0),QP=new O(1,1,1),Gs=new O,cp=new O,Ui=new O,QS=new De,eT=new Tt,Tn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],p=r[2],h=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(at(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-at(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(at(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-at(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(at(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-at(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return QS.makeRotationFromQuaternion(e),this.setFromRotationMatrix(QS,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return eT.setFromEuler(this),this.setFromQuaternion(eT,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var Pa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},eL=0,tT=new O,ha=new Tt,ls=new De,lp=new O,Dc=new O,tL=new O,nL=new Tt,nT=new O(1,0,0),iT=new O(0,1,0),rT=new O(0,0,1),sT={type:"added"},iL={type:"removed"},fa={type:"childadded",child:null},zd={type:"childremoved",child:null},Gd=!0,Hd=!0,Ot=class n extends hr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:eL++}),this.uuid=Jr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new Tn,i=new Tt,r=new O(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new De},normalMatrix:{value:new nt}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=Gd,this.matrixWorldAutoUpdate=Hd,this.matrixWorldNeedsUpdate=!1,this.layers=new Pa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ha.setFromAxisAngle(e,t),this.quaternion.multiply(ha),this}rotateOnWorldAxis(e,t){return ha.setFromAxisAngle(e,t),this.quaternion.premultiply(ha),this}rotateX(e){return this.rotateOnAxis(nT,e)}rotateY(e){return this.rotateOnAxis(iT,e)}rotateZ(e){return this.rotateOnAxis(rT,e)}translateOnAxis(e,t){return tT.copy(e).applyQuaternion(this.quaternion),this.position.add(tT.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nT,e)}translateY(e){return this.translateOnAxis(iT,e)}translateZ(e){return this.translateOnAxis(rT,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ls.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?lp.copy(e):lp.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Dc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ls.lookAt(Dc,lp,this.up):ls.lookAt(lp,Dc,this.up),this.quaternion.setFromRotationMatrix(ls),r&&(ls.extractRotation(r.matrixWorld),ha.setFromRotationMatrix(ls),this.quaternion.premultiply(ha.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sT),fa.child=e,this.dispatchEvent(fa),fa.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(iL),zd.child=e,this.dispatchEvent(zd),zd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ls.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ls.multiply(e.parent.matrixWorld)),e.applyMatrix4(ls),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sT),fa.child=e,this.dispatchEvent(fa),fa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dc,e,tL),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dc,nL,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let p=c[l];s(e.shapes,p)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),p=o(e.shapes),h=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),p.length>0&&(i.shapes=p),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=r,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Xi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Gd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Xi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hd=e}};Ot.DEFAULT_UP=new O(0,1,0);var Xn=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},rL={type:"move"},La=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,i),x=this._getHandJoint(l,_);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let u=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],h=u.position.distanceTo(p.position),f=.02,m=.005;l.inputState.pinching&&h>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rL)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Xn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},EE={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},cr={h:0,s:0,l:0},mo={h:0,s:0,l:0};function Vd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Pe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=tt.workingColorSpace){if(e=Ym(e,1),t=at(t,0,1),i=at(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Vd(o,s,e+1/3),this.g=Vd(o,s,e),this.b=Vd(o,s,e-1/3)}return tt.colorSpaceToWorking(this,r),this}setStyle(e,t=ft){function i(s){s!==void 0&&parseFloat(s)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ft){let i=EE[e.toLowerCase()];return i!==void 0?this.setHex(i,t):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ms(e.r),this.g=ms(e.g),this.b=ms(e.b),this}copyLinearToSRGB(e){return this.r=Ta(e.r),this.g=Ta(e.g),this.b=Ta(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ft){return tt.workingToColorSpace(ci.copy(this),e),Math.round(at(ci.r*255,0,255))*65536+Math.round(at(ci.g*255,0,255))*256+Math.round(at(ci.b*255,0,255))}getHexString(e=ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(ci.copy(this),t);let i=ci.r,r=ci.g,s=ci.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let p=o-a;switch(l=u<=.5?p/(o+a):p/(2-o-a),o){case i:c=(r-s)/p+(r<s?6:0);break;case r:c=(s-i)/p+2;break;case s:c=(i-r)/p+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(ci.copy(this),t),e.r=ci.r,e.g=ci.g,e.b=ci.b,e}getStyle(e=ft){tt.workingToColorSpace(ci.copy(this),e);let t=ci.r,i=ci.g,r=ci.b;return e!==ft?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(cr),this.setHSL(cr.h+e,cr.s+t,cr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(cr),e.getHSL(mo),cr.s===0&&(cr.h=mo.h),mo.s===0&&(mo.h=cr.h);let i=Wc(cr.h,mo.h,t),r=Wc(cr.s,mo.s,t),s=Wc(cr.l,mo.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ci=new Pe;Pe.NAMES=EE;var Kc=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},lr=new O,us=new O,$d=new O,ps=new O,da=new O,ma=new O,oT=new O,Wd=new O,qd=new O,jd=new O,Xd=new ut,Kd=new ut,Yd=new ut,Yc=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),lr.subVectors(e,t),r.cross(lr);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){lr.subVectors(r,t),us.subVectors(i,t),$d.subVectors(e,t);let o=lr.dot(lr),a=lr.dot(us),c=lr.dot($d),l=us.dot(us),u=us.dot($d),p=o*l-a*a;if(p===0)return s.set(0,0,0),null;let h=1/p,f=(l*c-a*u)*h,m=(o*u-a*c)*h;return s.set(1-f-m,m,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,ps)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ps.x),c.addScaledVector(o,ps.y),c.addScaledVector(a,ps.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Xd.setScalar(0),Kd.setScalar(0),Yd.setScalar(0),Xd.fromBufferAttribute(e,t),Kd.fromBufferAttribute(e,i),Yd.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Xd,s.x),o.addScaledVector(Kd,s.y),o.addScaledVector(Yd,s.z),o}static isFrontFacing(e,t,i,r){return lr.subVectors(i,t),us.subVectors(e,t),lr.cross(us).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return lr.subVectors(this.c,this.b),us.subVectors(this.a,this.b),lr.cross(us).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;da.subVectors(r,i),ma.subVectors(s,i),Wd.subVectors(e,i);let c=da.dot(Wd),l=ma.dot(Wd);if(c<=0&&l<=0)return t.copy(i);qd.subVectors(e,r);let u=da.dot(qd),p=ma.dot(qd);if(u>=0&&p<=u)return t.copy(r);let h=c*p-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(i).addScaledVector(da,o);jd.subVectors(e,s);let f=da.dot(jd),m=ma.dot(jd);if(m>=0&&f<=m)return t.copy(s);let _=f*l-c*m;if(_<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(i).addScaledVector(ma,a);let g=u*m-f*p;if(g<=0&&p-u>=0&&f-m>=0)return oT.subVectors(s,r),a=(p-u)/(p-u+(f-m)),t.copy(r).addScaledVector(oT,a);let x=1/(g+_+h);return o=_*x,a=h*x,t.copy(i).addScaledVector(da,o).addScaledVector(ma,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ur.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ur.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ur.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ur):ur.fromBufferAttribute(s,o),ur.applyMatrix4(e.matrixWorld),this.expandByPoint(ur);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),up.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),up.copy(i.boundingBox)),up.applyMatrix4(e.matrixWorld),this.union(up)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ur),ur.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Oc),pp.subVectors(this.max,Oc),ga.subVectors(e.a,Oc),xa.subVectors(e.b,Oc),ya.subVectors(e.c,Oc),!Zd(sL,ga,xa,ya,pp)))return!1;Hs.subVectors(xa,ga),Vs.subVectors(ya,xa),go.subVectors(ga,ya);let t=[0,-Hs.z,Hs.y,0,-Vs.z,Vs.y,0,-go.z,go.y,Hs.z,0,-Hs.x,Vs.z,0,-Vs.x,go.z,0,-go.x,-Hs.y,Hs.x,0,-Vs.y,Vs.x,0,-go.y,go.x,0];return Zd(t,ga,xa,ya,pp)?(hp.crossVectors(Hs,Vs),t=[hp.x,hp.y,hp.z],Zd(t,ga,xa,ya,pp)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ur).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ur).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hs=[new O,new O,new O,new O,new O,new O,new O,new O],ur=new O,up=new Kn,ga=new O,xa=new O,ya=new O,Hs=new O,Vs=new O,go=new O,Oc=new O,pp=new O,hp=new O,xo=new O,sL=[1,0,0,0,1,0,0,0,1];function Zd(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){xo.fromArray(n,s);let a=r.x*Math.abs(xo.x)+r.y*Math.abs(xo.y)+r.z*Math.abs(xo.z),c=e.dot(xo),l=t.dot(xo),u=i.dot(xo);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var In=new O,fp=new Be,oL=0,Gt=class extends hr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:oL++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Xm,this.updateRanges=[],this.gpuType=Mi,this.version=0,this._normalizationScale=e!==void 0?Jh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)fp.fromBufferAttribute(this,t),fp.applyMatrix3(e),this.setXY(t,fp.x,fp.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyMatrix3(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jm(e,this.array)}},Zc=class extends Gt{constructor(e,t,i){super(new Int8Array(e),t,i)}},Jc=class extends Gt{constructor(e,t,i){super(new Uint8Array(e),t,i)}};var Qc=class extends Gt{constructor(e,t,i){super(new Int16Array(e),t,i)}},Gr=class extends Gt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},el=class extends Gt{constructor(e,t,i){super(new Int32Array(e),t,i)}},qs=class extends Gt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ke=class extends Gt{constructor(e,t,i){super(new Float32Array(e),t,i)}},aL=new Kn,Nc=new O,Jd=new O,Ai=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):aL.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Nc.subVectors(e,this.center);let t=Nc.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Nc,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Nc.copy(e.center).add(Jd)),this.expandByPoint(Nc.copy(e.center).sub(Jd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cL=0,qi=new De,Qd=new Ot,_a=new O,ki=new Kn,Fc=new Kn,Ur=new O,dp=new O,mp=new O,It=class n extends hr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cL++}),this.uuid=Jr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(PP(e)?qs:Gr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new nt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return qi.makeRotationFromQuaternion(e),this.applyMatrix4(qi),this}rotateX(e){return qi.makeRotationX(e),this.applyMatrix4(qi),this}rotateY(e){return qi.makeRotationY(e),this.applyMatrix4(qi),this}rotateZ(e){return qi.makeRotationZ(e),this.applyMatrix4(qi),this}translate(e,t,i){return qi.makeTranslation(e,t,i),this.applyMatrix4(qi),this}scale(e,t,i){return qi.makeScale(e,t,i),this.applyMatrix4(qi),this}lookAt(e){return Qd.lookAt(e),Qd.updateMatrix(),this.applyMatrix4(Qd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_a).negate(),this.translate(_a.x,_a.y,_a.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ke(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];ki.setFromBufferAttribute(s),this.morphTargetsRelative?(dp.addVectors(this.boundingBox.min,ki.min),mp.addVectors(this.boundingBox.max,ki.max),this.boundingBox.expandByPoint(dp),this.boundingBox.expandByPoint(mp)):(this.boundingBox.expandByPoint(ki.min),this.boundingBox.expandByPoint(ki.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(ki.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Fc.setFromBufferAttribute(a),this.morphTargetsRelative?(dp.addVectors(ki.min,Fc.min),mp.addVectors(ki.max,Fc.max),ki.expandByPoint(dp),ki.expandByPoint(mp)):(ki.expandByPoint(Fc.min),ki.expandByPoint(Fc.max))}ki.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Ur.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ur));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Ur.fromBufferAttribute(a,l),c&&(_a.fromBufferAttribute(e,l),Ur.add(_a)),r=Math.max(r,i.distanceToSquared(Ur))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Gt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new O,c[P]=new O;let u=new O,p=new O,h=new O,f=new Be,m=new Be,_=new Be,g=new O,x=new O;function T(P,C,D){l[P]=l[C]=l[D]=1,u.fromBufferAttribute(i,P),p.fromBufferAttribute(i,C),h.fromBufferAttribute(i,D),f.fromBufferAttribute(s,P),m.fromBufferAttribute(s,C),_.fromBufferAttribute(s,D),p.sub(u),h.sub(u),m.sub(f),_.sub(f);let U=1/(m.x*_.y-_.x*m.y);isFinite(U)&&(g.copy(p).multiplyScalar(_.y).addScaledVector(h,-m.y).multiplyScalar(U),x.copy(h).multiplyScalar(m.x).addScaledVector(p,-_.x).multiplyScalar(U),a[P].add(g),a[C].add(g),a[D].add(g),c[P].add(x),c[C].add(x),c[D].add(x))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let P=0,C=v.length;P<C;++P){let D=v[P],U=D.start,N=D.count;for(let k=U,$=Math.min(e.count,U+N);k<$;k+=3)T(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let b=new O,A=new O,M=new O,d=new O;function S(P){M.fromBufferAttribute(r,P),d.copy(M);let C=a[P];b.copy(C),b.sub(M.multiplyScalar(M.dot(C))).normalize(),b.lengthSq()===0&&(Math.abs(d.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(d,b).normalize()),A.crossVectors(d,C);let U=A.dot(c[P])<0?-1:1;o.setXYZW(P,b.x,b.y,b.z,U)}for(let P=0,C=i.count;P<C;++P)l[P]&&S(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Gt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let r=new O,s=new O,o=new O,a=new O,c=new O,l=new O,u=new O,p=new O;if(e)for(let h=0,f=e.count;h<f;h+=3){let m=e.getX(h+0),_=e.getX(h+1),g=e.getX(h+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),u.subVectors(o,s),p.subVectors(r,s),u.cross(p),a.fromBufferAttribute(i,m),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),a.add(u),c.add(u),l.add(u),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),p.subVectors(r,s),u.cross(p),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ur.fromBufferAttribute(e,t),Ur.normalize(),e.setXYZ(t,Ur.x,Ur.y,Ur.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,p=a.normalized,h=new l.constructor(c.length*u),f=0,m=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*u;for(let x=0;x<u;x++)h[m++]=l[f++]}return new Gt(h,u,p)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,p=l.length;u<p;u++){let h=l[u],f=e(h,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let p=0,h=l.length;p<h;p++){let f=l[p];u.push(f.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],p=s[l];for(let h=0,f=p.length;h<f;h++)u.push(p[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let p=o[l];this.addGroup(p.start,p.count,p.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Da=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Xm,this.updateRanges=[],this.version=0,this.uuid=Jr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=aT(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=aT(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function aT(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Jr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var xi=new O,Oa=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Jh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)xi.fromBufferAttribute(this,t),xi.applyMatrix4(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)xi.fromBufferAttribute(this,t),xi.applyNormalMatrix(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)xi.fromBufferAttribute(this,t),xi.transformDirection(e),this.setXYZ(t,xi.x,xi.y,xi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){jc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Gt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){jc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zm(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jm(e,this.data.array)}},em=new O,lL=new O,uL=new nt,Bi=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=em.subVectors(i,t).cross(lL.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(em),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||uL.getNormalMatrix(e),r=this.coplanarPoint(em).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},pL=0,Un=class extends hr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pL++}),this.uuid=Jr(),this.name="",this.type="Material",this.blending=Ga,this.side=Xr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Im,this.blendDst=Rm,this.blendEquation=Oo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=Ea,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hp,this.stencilZFail=Hp,this.stencilZPass=Hp,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Pe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Bi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Be().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var fs=new O,tm=new O,gp=new O,xp=new O,Hr=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fs.copy(this.origin).addScaledVector(this.direction,t),fs.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){tm.copy(e).add(t).multiplyScalar(.5),gp.copy(t).sub(e).normalize(),xp.copy(this.origin).sub(tm);let s=e.distanceTo(t)*.5,o=-this.direction.dot(gp),a=xp.dot(this.direction),c=-xp.dot(gp),l=xp.lengthSq(),u=Math.abs(1-o*o),p,h,f,m;if(u>0)if(p=o*c-a,h=o*a-c,m=s*u,p>=0)if(h>=-m)if(h<=m){let _=1/u;p*=_,h*=_,f=p*(p+o*h+2*a)+h*(o*p+h+2*c)+l}else h=s,p=Math.max(0,-(o*h+a)),f=-p*p+h*(h+2*c)+l;else h=-s,p=Math.max(0,-(o*h+a)),f=-p*p+h*(h+2*c)+l;else h<=-m?(p=Math.max(0,-(-o*s+a)),h=p>0?-s:Math.min(Math.max(-s,-c),s),f=-p*p+h*(h+2*c)+l):h<=m?(p=0,h=Math.min(Math.max(-s,-c),s),f=h*(h+2*c)+l):(p=Math.max(0,-(o*s+a)),h=p>0?s:Math.min(Math.max(-s,-c),s),f=-p*p+h*(h+2*c)+l);else h=o>0?-s:s,p=Math.max(0,-(o*h+a)),f=-p*p+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(tm).addScaledVector(gp,h),f}intersectSphere(e,t){if(e.radius<0)return null;fs.subVectors(e.center,this.origin);let i=fs.dot(this.direction),r=fs.dot(fs)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),p>=0?(a=(e.min.z-h.z)*p,c=(e.max.z-h.z)*p):(a=(e.max.z-h.z)*p,c=(e.min.z-h.z)*p),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,fs)!==null}intersectTriangle(e,t,i,r,s){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,p=e.x-o.x,h=e.y-o.y,f=e.z-o.z,m=t.x-o.x,_=t.y-o.y,g=t.z-o.z,x=i.x-o.x,T=i.y-o.y,v=i.z-o.z,b=Math.abs(c),A=Math.abs(l),M=Math.abs(u),d,S,P,C,D,U,N,k,$,Z,W,Q;if(b>=A&&b>=M?(P=c,U=p,$=m,Q=x,c>=0?(d=l,S=u,C=h,D=f,N=_,k=g,Z=T,W=v):(d=u,S=l,C=f,D=h,N=g,k=_,Z=v,W=T)):A>=M?(P=l,U=h,$=_,Q=T,l>=0?(d=u,S=c,C=f,D=p,N=g,k=m,Z=v,W=x):(d=c,S=u,C=p,D=f,N=m,k=g,Z=x,W=v)):(P=u,U=f,$=g,Q=v,u>=0?(d=c,S=l,C=p,D=h,N=m,k=_,Z=x,W=T):(d=l,S=c,C=h,D=p,N=_,k=m,Z=T,W=x)),P===0)return null;let j=d/P,se=S/P,de=1/P,Me=C-j*U,Le=D-se*U,te=N-j*$,fe=k-se*$,we=Z-j*Q,Ve=W-se*Q,ge=we*fe-Ve*te,qe=Me*Ve-Le*we,Ut=te*Le-fe*Me;if(r){if(ge<0||qe<0||Ut<0)return null}else if((ge<0||qe<0||Ut<0)&&(ge>0||qe>0||Ut>0))return null;let We=ge+qe+Ut;if(We===0)return null;let Et=de*(ge*U+qe*$+Ut*Q);return(We>0?Et<0:Et>0)?null:this.at(Et/We,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gi=class extends Un{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=bl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cT=new De,yo=new Hr,yp=new Ai,lT=new O,_p=new O,vp=new O,bp=new O,uT=new O,pT=new O,hT=new O,Mp=new Be,Sp=new Be,Tp=new Be,nm=new ut,Ep=new ut,fT=new O,wp=new O,ye=class extends Ot{constructor(e=new It,t=new Gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,s=r.attributes[e],o=r.morphAttributes[e],a=r.morphTargetsRelative;i.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(o&&c){Ep.setScalar(0);for(let l=0,u=o.length;l<u;l++){let p=c[l];p!==0&&(nm.fromBufferAttribute(o[l],t),a?Ep.addScaledVector(nm,p):Ep.addScaledVector(nm.sub(i),p))}i.add(Ep)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),yp.copy(i.boundingSphere),yp.applyMatrix4(s),yo.copy(e.ray).recast(e.near),!(yp.containsPoint(yo.origin)===!1&&(yo.intersectSphere(yp,lT)===null||yo.origin.distanceToSquared(lT)>(e.far-e.near)**2))&&(cT.copy(s).invert(),yo.copy(e.ray).applyMatrix4(cT),!(i.boundingBox!==null&&yo.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,yo)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,p=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=h.length;m<_;m++){let g=h[m],x=o[g.materialIndex],T=Math.max(g.start,f.start),v=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let b=T,A=v;b<A;b+=3){let M=a.getX(b),d=a.getX(b+1),S=a.getX(b+2);r=Ap(this,x,e,i,l,u,p,M,d,S),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=m,x=_;g<x;g+=3){let T=a.getX(g),v=a.getX(g+1),b=a.getX(g+2);r=Ap(this,o,e,i,l,u,p,T,v,b),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=h.length;m<_;m++){let g=h[m],x=o[g.materialIndex],T=Math.max(g.start,f.start),v=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let b=T,A=v;b<A;b+=3){let M=b,d=b+1,S=b+2;r=Ap(this,x,e,i,l,u,p,M,d,S),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let g=m,x=_;g<x;g+=3){let T=g,v=g+1,b=g+2;r=Ap(this,o,e,i,l,u,p,T,v,b),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function hL(n,e,t,i,r,s,o,a){let c;if(e.side===bi?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Xr,a),c===null)return null;wp.copy(a),wp.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(wp);return l<t.near||l>t.far?null:{distance:l,point:wp.clone(),object:n}}function Ap(n,e,t,i,r,s,o,a,c,l){n.getVertexAttribute("position",a,_p),n.getVertexAttribute("position",c,vp),n.getVertexAttribute("position",l,bp);let u=hL(n,e,t,i,_p,vp,bp,fT);if(u){let p=new O;Yc.getBarycoord(fT,_p,vp,bp,p),r&&(n.getVertexAttribute("uv",a,Mp),n.getVertexAttribute("uv",c,Sp),n.getVertexAttribute("uv",l,Tp),u.uv=new Be().addScaledVector(Mp,p.x).addScaledVector(Sp,p.y).addScaledVector(Tp,p.z)),s&&(n.getVertexAttribute("uv1",a,Mp),n.getVertexAttribute("uv1",c,Sp),n.getVertexAttribute("uv1",l,Tp),u.uv1=new Be().addScaledVector(Mp,p.x).addScaledVector(Sp,p.y).addScaledVector(Tp,p.z)),o&&(n.getVertexAttribute("normal",a,uT),n.getVertexAttribute("normal",c,pT),n.getVertexAttribute("normal",l,hT),u.normal=new O().addScaledVector(uT,p.x).addScaledVector(pT,p.y).addScaledVector(hT,p.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new O,materialIndex:0};Yc.getNormal(_p,vp,bp,h.normal),u.face=h,u.barycoord=p}return u}var Uc=new ut,dT=new ut,mT=new ut,gT=new ut,kc=new ut,Ip=new O,im=new Ai,xT=new De,rm=new Hr,So=class extends ye{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=cm,this.bindMatrix=new De,this.bindMatrixInverse=new De,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Kn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ip),this.boundingBox.expandByPoint(Ip)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ai),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ip),this.boundingSphere.expandByPoint(Ip)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),im.copy(this.boundingSphere),im.applyMatrix4(r),e.ray.intersectsSphere(im)!==!1&&(xT.copy(r).invert(),rm.copy(e.ray).applyMatrix4(xT),!(this.boundingBox!==null&&rm.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,rm)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(kc.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,kc),i.x=kc.x,i.y=kc.y,i.z=kc.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ut,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===cm?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===pE?this.bindMatrixInverse.copy(this.bindMatrix).invert():$e("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;dT.fromBufferAttribute(r.attributes.skinIndex,e),mT.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Uc.copy(t),t.set(0,0,0,0)):(Uc.set(t.x,t.y,t.z,1),t.set(0,0,0)),Uc.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let o=mT.getComponent(s);if(o!==0){let a=dT.getComponent(s);gT.copy(Uc).applyMatrix4(i.boneInverses[a]).applyMatrix4(i.bones[a].matrixWorld),t.addScaledVector(gT,o)}}return t.isVector4&&(t.w=Uc.w),t.applyMatrix4(this.bindMatrixInverse)}},gs=class extends Ot{constructor(){super(),this.isBone=!0,this.type="Bone"}},Na=class extends Rn{constructor(e=null,t=1,i=1,r,s,o,a,c,l=Yt,u=Yt,p,h){super(null,o,a,c,l,u,r,s,p,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yT=new De,fL=new De,To=class n{constructor(e=[],t=[]){this.uuid=Jr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){$e("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new De)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new De;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:fL;yT.multiplyMatrices(a,t[s]),yT.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Na(t,e,e,Ki,Mi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let s=e.bones[i],o=t[s];o===void 0&&($e("Skeleton: No bone found with UUID:",s),o=new gs),this.bones.push(o),this.boneInverses.push(new De().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=i[r];e.boneInverses.push(a.toArray())}return e}},xs=class extends Gt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},va=new De,_T=new De,Rp=[],vT=new Kn,dL=new De,Bc=new ye,zc=new Ai,tl=class extends ye{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,dL)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,va),vT.copy(e.boundingBox).applyMatrix4(va),this.boundingBox.union(vT)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ai),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,va),zc.copy(e.boundingSphere).applyMatrix4(va),this.boundingSphere.union(zc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Bc.geometry=this.geometry,Bc.material=this.material,Bc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zc.copy(this.boundingSphere),zc.applyMatrix4(i),e.ray.intersectsSphere(zc)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,va),_T.multiplyMatrices(i,va),Bc.matrixWorld=_T,Bc.raycast(e,Rp);for(let o=0,a=Rp.length;o<a;o++){let c=Rp[o];c.instanceId=s,c.object=this,t.push(c)}Rp.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new xs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Na(new Float32Array(r*this.count),r,this.count,yh,Mi));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;return s[c]=a,s.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_o=new Ai,mL=new Be(.5,.5),Cp=new O,js=class{constructor(e=new Bi,t=new Bi,i=new Bi,r=new Bi,s=new Bi,o=new Bi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ji,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],p=s[5],h=s[6],f=s[7],m=s[8],_=s[9],g=s[10],x=s[11],T=s[12],v=s[13],b=s[14],A=s[15];if(r[0].setComponents(l-o,f-u,x-m,A-T).normalize(),r[1].setComponents(l+o,f+u,x+m,A+T).normalize(),r[2].setComponents(l+a,f+p,x+_,A+v).normalize(),r[3].setComponents(l-a,f-p,x-_,A-v).normalize(),i)r[4].setComponents(c,h,g,b).normalize(),r[5].setComponents(l-c,f-h,x-g,A-b).normalize();else if(r[4].setComponents(l-c,f-h,x-g,A-b).normalize(),t===ji)r[5].setComponents(l+c,f+h,x+g,A+b).normalize();else if(t===Aa)r[5].setComponents(c,h,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_o.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_o.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_o)}intersectsSprite(e){_o.center.set(0,0,0);let t=mL.distanceTo(e.center);return _o.radius=.7071067811865476+t,_o.applyMatrix4(e.matrixWorld),this.intersectsSphere(_o)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Cp.x=r.normal.x>0?e.max.x:e.min.x,Cp.y=r.normal.y>0?e.max.y:e.min.y,Cp.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Cp)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bT=new De,Qp=class n{constructor(){this.coordinateSystem=ji,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];bT.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new js),i[r].setFromProjectionMatrix(bT,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new js),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var li=class extends Un{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},eh=new O,th=new O,MT=new De,Gc=new Hr,Pp=new Ai,sm=new O,ST=new O,Yn=class extends Ot{constructor(e=new It,t=new li){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)eh.fromBufferAttribute(t,r-1),th.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=eh.distanceTo(th);e.setAttribute("lineDistance",new Ke(i,1))}else $e("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pp.copy(i.boundingSphere),Pp.applyMatrix4(r),Pp.radius+=s,e.ray.intersectsSphere(Pp)===!1)return;MT.copy(r).invert(),Gc.copy(e.ray).applyMatrix4(MT);let a=s/r.getMaxScaleOnAxis(),c=a*a,l=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=l){let x=u.getX(_),T=u.getX(_+1),v=Lp(this,e,Gc,c,x,T,_);v&&t.push(v)}if(this.isLineLoop){let _=u.getX(m-1),g=u.getX(f),x=Lp(this,e,Gc,c,_,g,m-1);x&&t.push(x)}}else{let f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=f,g=m-1;_<g;_+=l){let x=Lp(this,e,Gc,c,_,_+1,_);x&&t.push(x)}if(this.isLineLoop){let _=Lp(this,e,Gc,c,m-1,f,m-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Lp(n,e,t,i,r,s,o){let a=n.geometry.attributes.position;if(eh.fromBufferAttribute(a,r),th.fromBufferAttribute(a,s),t.distanceSqToSegment(eh,th,sm,ST)>i)return;sm.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(sm);if(!(l<e.near||l>e.far))return{distance:l,point:ST.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var TT=new O,ET=new O,Vr=class extends Yn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)TT.fromBufferAttribute(t,r),ET.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+TT.distanceTo(ET);e.setAttribute("lineDistance",new Ke(i,1))}else $e("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},nl=class extends Yn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},fr=class extends Un{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wT=new De,fm=new Hr,Dp=new Ai,Op=new O,ys=class extends Ot{constructor(e=new It,t=new fr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Dp.copy(i.boundingSphere),Dp.applyMatrix4(r),Dp.radius+=s,e.ray.intersectsSphere(Dp)===!1)return;wT.copy(r).invert(),fm.copy(e.ray).applyMatrix4(wT);let a=s/r.getMaxScaleOnAxis(),c=a*a,l=i.index,p=i.attributes.position;if(l!==null){let h=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=h,_=f;m<_;m++){let g=l.getX(m);Op.fromBufferAttribute(p,g),AT(Op,g,c,r,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(p.count,o.start+o.count);for(let m=h,_=f;m<_;m++)Op.fromBufferAttribute(p,m),AT(Op,m,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function AT(n,e,t,i,r,s,o){let a=fm.distanceSqToPoint(n);if(a<t){let c=new O;fm.closestPointToPoint(n,c),c.applyMatrix4(i);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var il=class extends Rn{constructor(e=[],t=Es,i,r,s,o,a,c,l,u){super(e,t,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var _s=class extends Rn{constructor(e,t,i=xr,r,s,o,a=Yt,c=Yt,l,u=zr,p=1){if(u!==zr&&u!==Zr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:p};super(h,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ca(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},rl=class extends _s{constructor(e,t=xr,i=Es,r,s,o=Yt,a=Yt,c,l=zr){let u={width:e,height:e,depth:1},p=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,c,l),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},sl=class extends Rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xn=class n extends It{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],p=[],h=0,f=0;m("z","y","x",-1,-1,i,t,e,o,s,0),m("z","y","x",1,-1,i,t,-e,o,s,1),m("x","z","y",1,1,e,i,t,r,o,2),m("x","z","y",1,-1,e,i,-t,r,o,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(p,2));function m(_,g,x,T,v,b,A,M,d,S,P){let C=b/d,D=A/S,U=b/2,N=A/2,k=M/2,$=d+1,Z=S+1,W=0,Q=0,j=new O;for(let se=0;se<Z;se++){let de=se*D-N;for(let Me=0;Me<$;Me++){let Le=Me*C-U;j[_]=Le*T,j[g]=de*v,j[x]=k,l.push(j.x,j.y,j.z),j[_]=0,j[g]=0,j[x]=M>0?1:-1,u.push(j.x,j.y,j.z),p.push(Me/d),p.push(1-se/S),W+=1}}for(let se=0;se<S;se++)for(let de=0;de<d;de++){let Me=h+de+$*se,Le=h+de+$*(se+1),te=h+(de+1)+$*(se+1),fe=h+(de+1)+$*se;c.push(Me,Le,fe),c.push(Le,te,fe),Q+=6}a.addGroup(f,Q,P),f+=Q,h+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Zn=class n extends It{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],p=[],h=[],f=[],m=0,_=[],g=i/2,x=0;T(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(f,2));function T(){let b=new O,A=new O,M=0,d=(t-e)/i;for(let S=0;S<=s;S++){let P=[],C=S/s,D=C*(t-e)+e;for(let U=0;U<=r;U++){let N=U/r,k=N*c+a,$=Math.sin(k),Z=Math.cos(k);A.x=D*$,A.y=-C*i+g,A.z=D*Z,p.push(A.x,A.y,A.z),b.set($,d,Z).normalize(),h.push(b.x,b.y,b.z),f.push(N,1-C),P.push(m++)}_.push(P)}for(let S=0;S<r;S++)for(let P=0;P<s;P++){let C=_[P][S],D=_[P+1][S],U=_[P+1][S+1],N=_[P][S+1];(e>0||P!==0)&&(u.push(C,D,N),M+=3),(t>0||P!==s-1)&&(u.push(D,U,N),M+=3)}l.addGroup(x,M,0),x+=M}function v(b){let A=m,M=new Be,d=new O,S=0,P=b===!0?e:t,C=b===!0?1:-1;for(let U=1;U<=r;U++)p.push(0,g*C,0),h.push(0,C,0),f.push(.5,.5),m++;let D=m;for(let U=0;U<=r;U++){let k=U/r*c+a,$=Math.cos(k),Z=Math.sin(k);d.x=P*Z,d.y=g*C,d.z=P*$,p.push(d.x,d.y,d.z),h.push(0,C,0),M.x=$*.5+.5,M.y=Z*.5*C+.5,f.push(M.x,M.y),m++}for(let U=0;U<r;U++){let N=A+U,k=D+U;b===!0?u.push(k,k+1,N):u.push(k+1,k,N),S+=3}l.addGroup(x,S,b===!0?1:2),x+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var nh=class n extends It{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],o=[];a(r),l(i),u(),this.setAttribute("position",new Ke(s,3)),this.setAttribute("normal",new Ke(s.slice(),3)),this.setAttribute("uv",new Ke(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(T){let v=new O,b=new O,A=new O;for(let M=0;M<t.length;M+=3)f(t[M+0],v),f(t[M+1],b),f(t[M+2],A),c(v,b,A,T)}function c(T,v,b,A){let M=A+1,d=[];for(let S=0;S<=M;S++){d[S]=[];let P=T.clone().lerp(b,S/M),C=v.clone().lerp(b,S/M),D=M-S;for(let U=0;U<=D;U++)U===0&&S===M?d[S][U]=P:d[S][U]=P.clone().lerp(C,U/D)}for(let S=0;S<M;S++)for(let P=0;P<2*(M-S)-1;P++){let C=Math.floor(P/2);P%2===0?(h(d[S][C+1]),h(d[S+1][C]),h(d[S][C])):(h(d[S][C+1]),h(d[S+1][C+1]),h(d[S+1][C]))}}function l(T){let v=new O;for(let b=0;b<s.length;b+=3)v.x=s[b+0],v.y=s[b+1],v.z=s[b+2],v.normalize().multiplyScalar(T),s[b+0]=v.x,s[b+1]=v.y,s[b+2]=v.z}function u(){let T=new O;for(let v=0;v<s.length;v+=3){T.x=s[v+0],T.y=s[v+1],T.z=s[v+2];let b=g(T)/2/Math.PI+.5,A=x(T)/Math.PI+.5;o.push(b,1-A)}m(),p()}function p(){for(let T=0;T<o.length;T+=6){let v=o[T+0],b=o[T+2],A=o[T+4],M=Math.max(v,b,A),d=Math.min(v,b,A);M>.9&&d<.1&&(v<.2&&(o[T+0]+=1),b<.2&&(o[T+2]+=1),A<.2&&(o[T+4]+=1))}}function h(T){s.push(T.x,T.y,T.z)}function f(T,v){let b=T*3;v.x=e[b+0],v.y=e[b+1],v.z=e[b+2]}function m(){let T=new O,v=new O,b=new O,A=new O,M=new Be,d=new Be,S=new Be;for(let P=0,C=0;P<s.length;P+=9,C+=6){T.set(s[P+0],s[P+1],s[P+2]),v.set(s[P+3],s[P+4],s[P+5]),b.set(s[P+6],s[P+7],s[P+8]),M.set(o[C+0],o[C+1]),d.set(o[C+2],o[C+3]),S.set(o[C+4],o[C+5]),A.copy(T).add(v).add(b).divideScalar(3);let D=g(A);_(M,C+0,T,D),_(d,C+2,v,D),_(S,C+4,b,D)}}function _(T,v,b,A){A<0&&T.x===1&&(o[v]=T.x-1),b.x===0&&b.z===0&&(o[v]=A/2/Math.PI+.5)}function g(T){return Math.atan2(T.z,-T.x)}function x(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var ol=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$e("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let u=i[r],h=i[r+1]-u,f=(o-u)/h;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new Be:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new O,r=[],s=[],o=[],a=new O,c=new De;for(let f=0;f<=e;f++){let m=f/e;r[f]=this.getTangentAt(m,new O)}s[0]=new O,o[0]=new O;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),p=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=l&&(l=u,i.set(1,0,0)),p<=l&&(l=p,i.set(0,1,0)),h<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(at(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(at(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(r[m],f*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function gL(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=wE(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(i&&(s=bL(n,e,s,t)),n.length>80*t){a=n[0],c=n[1];let u=a,p=c;for(let h=t;h<r;h+=t){let f=n[h],m=n[h+1];f<a&&(a=f),m<c&&(c=m),f>u&&(u=f),m>p&&(p=m)}l=Math.max(u-a,p-c),l=l!==0?32767/l:0}return al(s,o,t,a,c,l,0),o}function wE(n,e,t,i,r){let s;if(r===LL(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=IT(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=IT(o/i|0,n[o],n[o+1],s);return s&&Fa(s,s.next)&&(ll(s),s=s.next),s}function Eo(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Fa(t,t.next)||pn(t.prev,t,t.next)===0)){if(ll(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function al(n,e,t,i,r,s,o){if(!n)return;!o&&s&&wL(n,i,r,s);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(s?yL(n,i,r,s):xL(n)){e.push(c.i,n.i,l.i),ll(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=_L(Eo(n),e),al(n,e,t,i,r,s,2)):o===2&&vL(n,e,t,i,r,s):al(Eo(n),e,t,i,r,s,1);break}}}function xL(n){let e=n.prev,t=n,i=n.next;if(pn(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(r,s,o),p=Math.min(a,c,l),h=Math.max(r,s,o),f=Math.max(a,c,l),m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=h&&m.y>=p&&m.y<=f&&Hc(r,a,s,c,o,l,m.x,m.y)&&pn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function yL(n,e,t,i){let r=n.prev,s=n,o=n.next;if(pn(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,u=r.y,p=s.y,h=o.y,f=Math.min(a,c,l),m=Math.min(u,p,h),_=Math.max(a,c,l),g=Math.max(u,p,h),x=dm(f,m,e,t,i),T=dm(_,g,e,t,i),v=n.prevZ,b=n.nextZ;for(;v&&v.z>=x&&b&&b.z<=T;){if(v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==r&&v!==o&&Hc(a,u,c,p,l,h,v.x,v.y)&&pn(v.prev,v,v.next)>=0||(v=v.prevZ,b.x>=f&&b.x<=_&&b.y>=m&&b.y<=g&&b!==r&&b!==o&&Hc(a,u,c,p,l,h,b.x,b.y)&&pn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;v&&v.z>=x;){if(v.x>=f&&v.x<=_&&v.y>=m&&v.y<=g&&v!==r&&v!==o&&Hc(a,u,c,p,l,h,v.x,v.y)&&pn(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;b&&b.z<=T;){if(b.x>=f&&b.x<=_&&b.y>=m&&b.y<=g&&b!==r&&b!==o&&Hc(a,u,c,p,l,h,b.x,b.y)&&pn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function _L(n,e){let t=n;do{let i=t.prev,r=t.next.next;!Fa(i,r)&&IE(i,t,t.next,r)&&cl(i,r)&&cl(r,i)&&(e.push(i.i,t.i,r.i),ll(t),ll(t.next),t=n=r),t=t.next}while(t!==n);return Eo(t)}function vL(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&RL(o,a)){let c=RE(o,a);o=Eo(o,o.next),c=Eo(c,c.next),al(o,e,t,i,r,s,0),al(c,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function bL(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,c=s<o-1?e[s+1]*i:n.length,l=wE(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(IL(l))}r.sort(ML);for(let s=0;s<r.length;s++)t=SL(r[s],t);return t}function ML(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function SL(n,e){let t=TL(n,e);if(!t)return e;let i=RE(t,n);return Eo(i,i.next),Eo(t,t.next)}function TL(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(Fa(n,t))return t;do{if(Fa(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let p=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=i&&p>s&&(s=p,o=t.x<t.next.x?t:t.next,p===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&AE(r<l?i:s,r,c,l,r<l?s:i,r,t.x,t.y)){let p=Math.abs(r-t.y)/(i-t.x);cl(t,n)&&(p<u||p===u&&(t.x>o.x||t.x===o.x&&EL(o,t)))&&(o=t,u=p)}t=t.next}while(t!==a);return o}function EL(n,e){return pn(n.prev,n,e.prev)<0&&pn(e.next,n,n.next)<0}function wL(n,e,t,i){let r=n;do r.z===0&&(r.z=dm(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,AL(r)}function AL(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function dm(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function IL(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function AE(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Hc(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&AE(n,e,t,i,r,s,o,a)}function RL(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!CL(n,e)&&(cl(n,e)&&cl(e,n)&&PL(n,e)&&(pn(n.prev,n,e.prev)||pn(n,e.prev,e))||Fa(n,e)&&pn(n.prev,n,n.next)>0&&pn(e.prev,e,e.next)>0)}function pn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Fa(n,e){return n.x===e.x&&n.y===e.y}function IE(n,e,t,i){let r=Fp(pn(n,e,t)),s=Fp(pn(n,e,i)),o=Fp(pn(t,i,n)),a=Fp(pn(t,i,e));return!!(r!==s&&o!==a||r===0&&Np(n,t,e)||s===0&&Np(n,i,e)||o===0&&Np(t,n,i)||a===0&&Np(t,e,i))}function Np(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Fp(n){return n>0?1:n<0?-1:0}function CL(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&IE(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function cl(n,e){return pn(n.prev,n,n.next)<0?pn(n,e,n.next)>=0&&pn(n,n.prev,e)>=0:pn(n,e,n.prev)<0||pn(n,n.next,e)<0}function PL(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function RE(n,e){let t=mm(n.i,n.x,n.y),i=mm(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function IT(n,e,t,i){let r=mm(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ll(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function mm(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function LL(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var gm=class{static triangulate(e,t,i=2){return gL(e,t,i)}},ul=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];RT(e),CT(i,e);let o=e.length;t.forEach(RT);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,CT(i,t[c]);let a=gm.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function RT(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function CT(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Xs=class n extends nh{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},wo=class n extends It{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,p=e/a,h=t/c,f=[],m=[],_=[],g=[];for(let x=0;x<u;x++){let T=x*h-o;for(let v=0;v<l;v++){let b=v*p-s;m.push(b,-T,0),_.push(0,0,1),g.push(v/a),g.push(1-x/c)}}for(let x=0;x<c;x++)for(let T=0;T<a;T++){let v=T+l*x,b=T+l*(x+1),A=T+1+l*(x+1),M=T+1+l*x;f.push(v,b,M),f.push(b,A,M)}this.setIndex(f),this.setAttribute("position",new Ke(m,3)),this.setAttribute("normal",new Ke(_,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var pl=class n extends It{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],p=new O,h=new O,f=[],m=[],_=[],g=[];for(let x=0;x<=i;x++){let T=[],v=x/i,b=o+v*a,A=e*Math.cos(b),M=Math.sqrt(e*e-A*A),d=0;x===0&&o===0?d=.5/t:x===i&&c===Math.PI&&(d=-.5/t);for(let S=0;S<=t;S++){let P=S/t,C=r+P*s;p.x=-M*Math.cos(C),p.y=A,p.z=M*Math.sin(C),m.push(p.x,p.y,p.z),h.copy(p).normalize(),_.push(h.x,h.y,h.z),g.push(P+d,1-v),T.push(l++)}u.push(T)}for(let x=0;x<i;x++)for(let T=0;T<t;T++){let v=u[x][T+1],b=u[x][T],A=u[x+1][T],M=u[x+1][T+1];(x!==0||o>0)&&f.push(v,b,M),(x!==i-1||c<Math.PI)&&f.push(b,A,M)}this.setIndex(f),this.setAttribute("position",new Ke(m,3)),this.setAttribute("normal",new Ke(_,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var vs=class n extends It{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);let c=[],l=[],u=[],p=[],h=new O,f=new O,m=new O;for(let _=0;_<=i;_++){let g=o+_/i*a;for(let x=0;x<=r;x++){let T=x/r*s;f.x=(e+t*Math.cos(g))*Math.cos(T),f.y=(e+t*Math.cos(g))*Math.sin(T),f.z=t*Math.sin(g),l.push(f.x,f.y,f.z),h.x=e*Math.cos(T),h.y=e*Math.sin(T),m.subVectors(f,h).normalize(),u.push(m.x,m.y,m.z),p.push(x/r),p.push(_/i)}}for(let _=1;_<=i;_++)for(let g=1;g<=r;g++){let x=(r+1)*_+g-1,T=(r+1)*(_-1)+g-1,v=(r+1)*(_-1)+g,b=(r+1)*_+g;c.push(x,T,b),c.push(T,v,b)}this.setIndex(c),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Uo(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(PT(r))r.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(PT(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function ui(n){let e={};for(let t=0;t<n.length;t++){let i=Uo(n[t]);for(let r in i)e[r]=i[r]}return e}function PT(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function DL(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Qm(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var CE={clone:Uo,merge:ui},OL=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,NL=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$r=class extends Un{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=OL,this.fragmentShader=NL,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Uo(e.uniforms),this.uniformsGroups=DL(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Pe().setHex(r.value);break;case"v2":this.uniforms[i].value=new Be().fromArray(r.value);break;case"v3":this.uniforms[i].value=new O().fromArray(r.value);break;case"v4":this.uniforms[i].value=new ut().fromArray(r.value);break;case"m3":this.uniforms[i].value=new nt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new De().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ih=class extends $r{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},bs=class extends Un{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wa,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vi=class extends bs{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Be(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return at(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Xi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Xi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Wr=class extends Un{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Pe(16777215),this.specular=new Pe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wa,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=bl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var hl=class extends Un{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wa,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=bl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},rh=class extends Un{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},sh=class extends Un{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ws(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Vc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function FL(n){function e(r,s){return n[r]-n[s]}let t=n.length,i=new Array(t);for(let r=0;r!==t;++r)i[r]=r;return i.sort(e),i}function LT(n,e,t){let i=n.length,r=new n.constructor(i);for(let s=0,o=0;o!==i;++s){let a=t[s]*e;for(let c=0;c!==e;++c)r[o++]=n[a+c]}return r}function UL(n,e,t,i){let r=1,s=n[0];for(;s!==void 0&&s[i]===void 0;)s=n[r++];if(s===void 0)return;let o=s[i];if(o!==void 0)if(Array.isArray(o))do o=s[i],o!==void 0&&(e.push(s.time),t.push(...o)),s=n[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[i],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=n[r++];while(s!==void 0);else do o=s[i],o!==void 0&&(e.push(s.time),t.push(o)),s=n[r++];while(s!==void 0)}var qr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},oh=class extends qr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:um,endingEnd:um}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case pm:s=e,a=2*t-i;break;case hm:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case pm:o=e,c=2*i-t;break;case hm:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,p=this._offsetNext,h=this._weightPrev,f=this._weightNext,m=(i-t)/(r-t),_=m*m,g=_*m,x=-h*g+2*h*_-h*m,T=(1+h)*g+(-1.5-2*h)*_+(-.5+h)*m+1,v=(-1-f)*g+(1.5+f)*_+.5*m,b=f*g-f*_;for(let A=0;A!==a;++A)s[A]=x*o[u+A]+T*o[l+A]+v*o[c+A]+b*o[p+A];return s}},ah=class extends qr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(r-t),p=1-u;for(let h=0;h!==a;++h)s[h]=o[l+h]*p+o[c+h]*u;return s}},ch=class extends qr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},lh=class extends qr{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,p=this.outTangents;if(!u||!p){let m=(i-t)/(r-t),_=1-m;for(let g=0;g!==a;++g)s[g]=o[l+g]*_+o[c+g]*m;return s}let h=a*2,f=e-1;for(let m=0;m!==a;++m){let _=o[l+m],g=o[c+m],x=f*h+m*2,T=p[x],v=p[x+1],b=e*h+m*2,A=u[b],M=u[b+1],d=BL(i,t,T,A,r);s[m]=PE(d,_,v,M,g)}return s}};function PE(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function kL(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function BL(n,e,t,i,r){let s=(n-e)/(r-e);for(let o=0;o<8;o++){let a=PE(s,e,t,i,r)-n;if(Math.abs(a)<1e-10)break;let c=kL(s,e,t,i,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-a/c))}return s}var Ii=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ws(t,this.TimeBufferType),this.values=Ws(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ws(e.times,Array),values:Ws(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Vc(e.settings)&&(i.settings={inTangents:Ws(e.settings.inTangents,Array),outTangents:Ws(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ch(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ah(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new lh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case vo:t=this.InterpolantFactoryMethodDiscrete;break;case bo:t=this.InterpolantFactoryMethodLinear;break;case Gp:t=this.InterpolantFactoryMethodSmooth;break;case lm:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return $e("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vo;case this.InterpolantFactoryMethodLinear:return bo;case this.InterpolantFactoryMethodSmooth:return Gp;case this.InterpolantFactoryMethodBezier:return lm}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Vc(this.settings)&&(DT(this.settings.inTangents,e),DT(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Vc(this.settings)&&(OT(this.settings.inTangents,e),OT(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Je("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Je("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&DP(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){Je("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Gp,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let p=a*i,h=p-i,f=p+i;for(let m=0;m!==i;++m){let _=t[p+m];if(_!==t[h+m]||_!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let p=a*i,h=o*i;for(let f=0;f!==i;++f)t[h+f]=t[p+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Vc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function DT(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function OT(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ii.prototype.ValueTypeName="";Ii.prototype.TimeBufferType=Float32Array;Ii.prototype.ValueBufferType=Float32Array;Ii.prototype.DefaultInterpolation=bo;var Ms=class extends Ii{constructor(e,t,i){super(e,t,i)}};Ms.prototype.ValueTypeName="bool";Ms.prototype.ValueBufferType=Array;Ms.prototype.DefaultInterpolation=vo;Ms.prototype.InterpolantFactoryMethodLinear=void 0;Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var fl=class extends Ii{constructor(e,t,i,r){super(e,t,i,r)}};fl.prototype.ValueTypeName="color";var dr=class extends Ii{constructor(e,t,i,r){super(e,t,i,r)}};dr.prototype.ValueTypeName="number";var uh=class extends qr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)Tt.slerpFlat(s,0,o,l-a,o,l,c);return s}},mr=class extends Ii{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new uh(this.times,this.values,this.getValueSize(),e)}};mr.prototype.ValueTypeName="quaternion";mr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ss=class extends Ii{constructor(e,t,i){super(e,t,i)}};Ss.prototype.ValueTypeName="string";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=vo;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var jr=class extends Ii{constructor(e,t,i,r){super(e,t,i,r)}};jr.prototype.ValueTypeName="vector";var Ao=class{constructor(e="",t=-1,i=[],r=hE){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=Jr(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,r=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(GL(i[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=i.length;s!==o;++s)t.push(Ii.toJSON(i[s]));return r}static CreateFromMorphTargetSequence(e,t,i,r){let s=t.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);let u=FL(c);c=LT(c,1,u),l=LT(l,1,u),!r&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new dr(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(s);if(u&&u.length>1){let p=u[1],h=r[p];h||(r[p]=h=[]),h.push(l)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,i));return o}resetDuration(){let e=this.tracks,t=0;for(let i=0,r=e.length;i!==r;++i){let s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function zL(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return dr;case"vector":case"vector2":case"vector3":case"vector4":return jr;case"color":return fl;case"quaternion":return mr;case"bool":case"boolean":return Ms;case"string":return Ss}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function GL(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=zL(n.type);if(n.times===void 0){let i=[],r=[];UL(n.keys,i,r,"value"),n.times=i,n.values=r}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),Vc(n.settings)&&(t.settings={inTangents:Ws(n.settings.inTangents,Float32Array),outTangents:Ws(n.settings.outTangents,Float32Array)}),t}var Br={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(NT(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!NT(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function NT(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ph=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,p){return l.push(u,p),this},this.removeHandler=function(u){let p=l.indexOf(u);return p!==-1&&l.splice(p,2),this},this.getHandler=function(u){for(let p=0,h=l.length;p<h;p+=2){let f=l[p],m=l[p+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},LE=new ph,Cn=class{constructor(e){this.manager=e!==void 0?e:LE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Cn.DEFAULT_MATERIAL_NAME="__DEFAULT";var ds={},xm=class extends Error{constructor(e,t){super(e),this.response=t}},Ri=class extends Cn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Br.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(ds[e]!==void 0){ds[e].push({onLoad:t,onProgress:i,onError:r});return}ds[e]=[],ds[e].push({onLoad:t,onProgress:i,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&$e("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=ds[e],p=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=h?parseInt(h):0,m=f!==0,_=0,g=new ReadableStream({start(x){T();function T(){p.read().then(({done:v,value:b})=>{if(v)x.close();else{_+=b.byteLength;let A=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:f});for(let M=0,d=u.length;M<d;M++){let S=u[M];S.onProgress&&S.onProgress(A)}x.enqueue(b),T()}},v=>{x.error(v)})}}});return new Response(g)}else throw new xm(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let p=/charset="?([^;"\s]*)"?/i.exec(a),h=p&&p[1]?p[1].toLowerCase():void 0,f=new TextDecoder(h);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{Br.add(`file:${e}`,l);let u=ds[e];delete ds[e];for(let p=0,h=u.length;p<h;p++){let f=u[p];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=ds[e];if(u===void 0)throw this.manager.itemError(e),l;delete ds[e];for(let p=0,h=u.length;p<h;p++){let f=u[p];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ba=new WeakMap,hh=class extends Cn{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Br.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let p=ba.get(o);p===void 0&&(p=[],ba.set(o,p)),p.push({onLoad:t,onError:r})}return o}let a=Ia("img");function c(){u(),t&&t(this);let p=ba.get(this)||[];for(let h=0;h<p.length;h++){let f=p[h];f.onLoad&&f.onLoad(this)}ba.delete(this),s.manager.itemEnd(e)}function l(p){u(),r&&r(p),Br.remove(`image:${e}`);let h=ba.get(this)||[];for(let f=0;f<h.length;f++){let m=h[f];m.onError&&m.onError(p)}ba.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Br.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Io=class extends Cn{constructor(e){super(e)}load(e,t,i,r){let s=new Rn,o=new hh(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},Ks=class extends Ot{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},dl=class extends Ks{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},om=new De,FT=new O,UT=new O,Ua=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=Pi,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new js,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;FT.setFromMatrixPosition(e.matrixWorld),t.position.copy(FT),UT.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(UT),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){om.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(om,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,c=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===Aa||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(om)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Up=new O,kp=new Tt,kr=new O,ml=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=ji,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Up,kp,kr),kr.x===1&&kr.y===1&&kr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Up,kp,kr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Up,kp,kr),kr.x===1&&kr.y===1&&kr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Up,kp,kr.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},$s=new O,kT=new Be,BT=new Be,Sn=class extends ml{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Mo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan($c*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Mo*2*Math.atan(Math.tan($c*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){$s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($s.x,$s.y).multiplyScalar(-e/$s.z),$s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($s.x,$s.y).multiplyScalar(-e/$s.z)}getViewSize(e,t){return this.getViewBounds(e,kT,BT),t.subVectors(BT,kT)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan($c*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ym=class extends Ua{constructor(){super(new Sn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Mo*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ro=class extends Ks{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new ym}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},_m=class extends Ua{constructor(){super(new Sn(90,1,.5,500)),this.isPointLightShadow=!0}},Ys=class extends Ks{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new _m}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Co=class extends ml{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vm=class extends Ua{constructor(){super(new Co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ts=class extends Ks{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new vm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},gl=class extends Ks{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var gr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var am=new WeakMap,xl=class extends Cn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&$e("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&$e("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Br.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(l=>{am.has(o)===!0?(r&&r(am.get(o)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(l),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(l){return Br.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){r&&r(l),am.set(c,l),Br.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Br.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ma=-90,Sa=1,ka=class extends Ot{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Sn(Ma,Sa,e,t);r.layers=this.layers,this.add(r);let s=new Sn(Ma,Sa,e,t);s.layers=this.layers,this.add(s);let o=new Sn(Ma,Sa,e,t);o.layers=this.layers,this.add(o);let a=new Sn(Ma,Sa,e,t);a.layers=this.layers,this.add(a);let c=new Sn(Ma,Sa,e,t);c.layers=this.layers,this.add(c);let l=new Sn(Ma,Sa,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===ji)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Aa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,p=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(p,h,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},fh=class extends Sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var eg="\\[\\]\\.:\\/",HL=new RegExp("["+eg+"]","g"),tg="[^"+eg+"]",VL="[^"+eg.replace("\\.","")+"]",$L=/((?:WC+[\/:])*)/.source.replace("WC",tg),WL=/(WCOD+)?/.source.replace("WCOD",VL),qL=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tg),jL=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tg),XL=new RegExp("^"+$L+WL+qL+jL+"$"),KL=["material","materials","bones","map"],Bp=["__proto__","constructor","prototype"],bm=class{constructor(e,t,i){let r=i||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Lt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(HL,"")}static parseTrackName(e){let t=XL.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);KL.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(Bp.includes(i)||Bp.includes(t.objectIndex)||Bp.includes(r)||Bp.includes(s)){Je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(o[s]===void 0){Je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=bm;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hxe=new Float32Array(1);var zT=new De,Po=class{constructor(e,t,i=0,r=1/0){this.ray=new Hr(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Pa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return zT.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zT),this}intersectObject(e,t=!0,i=[]){return Mm(e,this,i,t),i.sort(GT),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Mm(e[r],this,i,t);return i.sort(GT),i}};function GT(n,e){return n.distance-e.distance}function Mm(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)Mm(s[o],e,t,!0)}}var Ba=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=at(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(at(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Sm=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};var yl=class extends Vr{constructor(e=10,t=10,i=4473924,r=8947848){i=new Pe(i),r=new Pe(r);let s=t/2,o=e/t,a=e/2,c=[],l=[];for(let h=0,f=0,m=-a;h<=t;h++,m+=o){c.push(-a,0,m,a,0,m),c.push(m,0,-a,m,0,a);let _=h===s?i:r;_.toArray(l,f),f+=3,_.toArray(l,f),f+=3,_.toArray(l,f),f+=3,_.toArray(l,f),f+=3}let u=new It;u.setAttribute("position",new Ke(c,3)),u.setAttribute("color",new Ke(l,3));let p=new li({vertexColors:!0,toneMapped:!1});super(u,p),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var zp=new Kn,_l=class extends Vr{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new Float32Array(24),s=new It;s.setIndex(new Gt(i,1)),s.setAttribute("position",new Gt(r,3)),super(s,new li({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&zp.setFromObject(this.object),zp.isEmpty())return;let e=zp.min,t=zp.max,i=this.geometry.attributes.position,r=i.array;r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=e.x,r[4]=t.y,r[5]=t.z,r[6]=e.x,r[7]=e.y,r[8]=t.z,r[9]=t.x,r[10]=e.y,r[11]=t.z,r[12]=t.x,r[13]=t.y,r[14]=e.z,r[15]=e.x,r[16]=t.y,r[17]=e.z,r[18]=e.x,r[19]=e.y,r[20]=e.z,r[21]=t.x,r[22]=e.y,r[23]=e.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var Lo=class extends hr{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function ng(n,e,t,i){let r=YL(i);switch(t){case Hm:return n*e;case yh:return n*e/r.components*r.byteLength;case _h:return n*e/r.components*r.byteLength;case eo:return n*e*2/r.components*r.byteLength;case vh:return n*e*2/r.components*r.byteLength;case Vm:return n*e*3/r.components*r.byteLength;case Ki:return n*e*4/r.components*r.byteLength;case bh:return n*e*4/r.components*r.byteLength;case Tl:case El:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case wl:case Al:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Sh:case Eh:return Math.max(n,16)*Math.max(e,8)/4;case Mh:case Th:return Math.max(n,8)*Math.max(e,8)/2;case wh:case Ah:case Rh:case Ch:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ih:case Il:case Ph:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Lh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Oh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Nh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Fh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Uh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case kh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Bh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case zh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Gh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Hh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Vh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case $h:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Wh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case qh:case jh:case Xh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Kh:case Yh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Rl:case Zh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function YL(n){switch(n){case Pi:case km:return{byteLength:1,components:1};case Va:case Bm:case yr:return{byteLength:2,components:1};case gh:case xh:return{byteLength:2,components:4};case xr:case mh:case Mi:return{byteLength:4,components:1};case zm:case Gm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function ew(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function JL(n){let e=new WeakMap;function t(c,l){let u=c.array,p=c.usage,h=u.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,u,p),c.onUploadCallback();let m;if(u instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=n.HALF_FLOAT;else if(u instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=n.SHORT;else if(u instanceof Uint32Array)m=n.UNSIGNED_INT;else if(u instanceof Int32Array)m=n.INT;else if(u instanceof Int8Array)m=n.BYTE;else if(u instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:h}}function i(c,l,u){let p=l.array,h=l.updateRanges;if(n.bindBuffer(u,c),h.length===0)n.bufferSubData(u,0,p);else{h.sort(r);let f=0;for(let m=1;m<h.length;m++){let _=h[f],g=h[m];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,h[f]=g)}h.length=f+1;for(let m=0,_=h.length;m<_;m++){let g=h[m];n.bufferSubData(u,g.start*p.BYTES_PER_ELEMENT,p,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(c,l){return c.start-l.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let p=e.get(c);(!p||p.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,l),u.version=c.version}}return{get:s,remove:o,update:a}}var QL=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,e3=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,t3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,n3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,i3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,r3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,s3=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,o3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,a3=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,c3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,l3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,u3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,p3=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,h3=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,f3=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,d3=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,m3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,g3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,x3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,y3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,v3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,b3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,M3=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,S3=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,T3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,E3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,w3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,A3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,I3="gl_FragColor = linearToOutputTexel( gl_FragColor );",R3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,C3=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,P3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,L3=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,D3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,O3=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,N3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,F3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,U3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,k3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,B3=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,z3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,G3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,H3=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,V3=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,$3=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,W3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q3=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,j3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,X3=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,K3=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Y3=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Z3=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,J3=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Q3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eD=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,tD=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nD=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iD=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rD=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sD=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,oD=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,aD=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,cD=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lD=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,uD=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,pD=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hD=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fD=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dD=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,mD=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gD=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,xD=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,yD=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_D=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vD=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bD=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,MD=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,SD=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,TD=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ED=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wD=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,AD=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,ID=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,RD=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,CD=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,PD=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,LD=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,DD=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,OD=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,ND=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,FD=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,UD=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,kD=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,BD=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,zD=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,GD=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,HD=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,VD=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$D=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,WD=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,qD=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,jD=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,XD=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,KD=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,YD=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ZD=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,JD=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,QD=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t2=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,s2=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,o2=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,a2=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,c2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u2=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,p2=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,h2=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,f2=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,d2=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,m2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,g2=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,x2=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,y2=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,_2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,v2=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,b2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,M2=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,S2=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,T2=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,E2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,w2=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,A2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,I2=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,R2=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,C2=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,P2=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,dt={alphahash_fragment:QL,alphahash_pars_fragment:e3,alphamap_fragment:t3,alphamap_pars_fragment:n3,alphatest_fragment:i3,alphatest_pars_fragment:r3,aomap_fragment:s3,aomap_pars_fragment:o3,batching_pars_vertex:a3,batching_vertex:c3,begin_vertex:l3,beginnormal_vertex:u3,bsdfs:p3,iridescence_fragment:h3,bumpmap_pars_fragment:f3,clipping_planes_fragment:d3,clipping_planes_pars_fragment:m3,clipping_planes_pars_vertex:g3,clipping_planes_vertex:x3,color_fragment:y3,color_pars_fragment:_3,color_pars_vertex:v3,color_vertex:b3,common:M3,defaultnormal_vertex:S3,displacementmap_pars_vertex:T3,displacementmap_vertex:E3,emissivemap_fragment:w3,emissivemap_pars_fragment:A3,colorspace_fragment:I3,colorspace_pars_fragment:R3,envmap_fragment:C3,envmap_common_pars_fragment:P3,envmap_pars_fragment:L3,envmap_pars_vertex:D3,envmap_physical_pars_fragment:$3,envmap_vertex:O3,fog_vertex:N3,fog_pars_vertex:F3,fog_fragment:U3,fog_pars_fragment:k3,gradientmap_pars_fragment:B3,lightmap_pars_fragment:z3,lights_lambert_fragment:G3,lights_lambert_pars_fragment:H3,lights_pars_begin:V3,lights_toon_fragment:W3,lights_toon_pars_fragment:q3,lights_phong_fragment:j3,lights_phong_pars_fragment:X3,lights_physical_fragment:K3,lights_physical_pars_fragment:Y3,lights_fragment_begin:Z3,lights_fragment_maps:J3,lights_fragment_end:Q3,lightprobes_pars_fragment:eD,logdepthbuf_fragment:tD,logdepthbuf_pars_fragment:nD,logdepthbuf_pars_vertex:iD,logdepthbuf_vertex:rD,map_fragment:sD,map_pars_fragment:oD,map_particle_fragment:aD,map_particle_pars_fragment:cD,metalnessmap_fragment:lD,metalnessmap_pars_fragment:uD,morphinstance_vertex:pD,morphcolor_vertex:hD,morphnormal_vertex:fD,morphtarget_pars_vertex:dD,morphtarget_vertex:mD,normal_fragment_begin:gD,normal_fragment_maps:xD,normal_pars_fragment:yD,normal_pars_vertex:_D,normal_vertex:vD,normalmap_pars_fragment:bD,clearcoat_normal_fragment_begin:MD,clearcoat_normal_fragment_maps:SD,clearcoat_pars_fragment:TD,iridescence_pars_fragment:ED,opaque_fragment:wD,packing:AD,premultiplied_alpha_fragment:ID,project_vertex:RD,dithering_fragment:CD,dithering_pars_fragment:PD,roughnessmap_fragment:LD,roughnessmap_pars_fragment:DD,shadowmap_pars_fragment:OD,shadowmap_pars_vertex:ND,shadowmap_vertex:FD,shadowmask_pars_fragment:UD,skinbase_vertex:kD,skinning_pars_vertex:BD,skinning_vertex:zD,skinnormal_vertex:GD,specularmap_fragment:HD,specularmap_pars_fragment:VD,tonemapping_fragment:$D,tonemapping_pars_fragment:WD,transmission_fragment:qD,transmission_pars_fragment:jD,uv_pars_fragment:XD,uv_pars_vertex:KD,uv_vertex:YD,worldpos_vertex:ZD,background_vert:JD,background_frag:QD,backgroundCube_vert:e2,backgroundCube_frag:t2,cube_vert:n2,cube_frag:i2,depth_vert:r2,depth_frag:s2,distance_vert:o2,distance_frag:a2,equirect_vert:c2,equirect_frag:l2,linedashed_vert:u2,linedashed_frag:p2,meshbasic_vert:h2,meshbasic_frag:f2,meshlambert_vert:d2,meshlambert_frag:m2,meshmatcap_vert:g2,meshmatcap_frag:x2,meshnormal_vert:y2,meshnormal_frag:_2,meshphong_vert:v2,meshphong_frag:b2,meshphysical_vert:M2,meshphysical_frag:S2,meshtoon_vert:T2,meshtoon_frag:E2,points_vert:w2,points_frag:A2,shadow_vert:I2,shadow_frag:R2,sprite_vert:C2,sprite_frag:P2},Ol=class extends zi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new il(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new xn(5,5,5),s=new $r({name:"CubemapFromEquirect",uniforms:Uo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bi,blending:Do});s.uniforms.tEquirect.value=t;let o=new ye(r,s),a=t.minFilter;return t.minFilter===Yr&&(t.minFilter=Fn),new ka(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},tf=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ka(1,10,null),this._boxMesh=new ye(new xn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Es||e.mapping===Qs?(this._cubemapMaterial===null&&(this._cubemapMaterial=OE(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=DE(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=OE(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=DE(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function nf(n,e,t){return new Ol(n,{minFilter:Yr,generateMipmaps:e,type:yr,colorSpace:_i,depthBuffer:t})}function ja(n,e,t){return new $r({name:n,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:bi,blending:Do,depthTest:!1,depthWrite:!1})}function DE(n){return ja(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function OE(n){return ja(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var L2=256,NE=256,D2=512,sg=class{constructor(e){this._cubeMapGenerator=new tf(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(Pl(6/s),16),L2),a=Math.min(2*o,NE),c=2/a,l=2/o,u=Math.max(Math.sqrt(Math.max(s*s-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=nf(o,!1,!1),i.texture.minFilter=Fn);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=O2());let h=this._blurMaterial.uniforms;return h.envMap.value=p.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(p.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Es||e.mapping===Qs?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Pl(r),NE),D2);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nf(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function O2(){return ja("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Re={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},es={basic:{uniforms:ui([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:ui([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Pe(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:ui([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:ui([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:ui([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Pe(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:ui([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:ui([Re.points,Re.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:ui([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:ui([Re.common,Re.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:ui([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:ui([Re.sprite,Re.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:ui([Re.common,Re.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:ui([Re.lights,Re.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};es.physical={uniforms:ui([es.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new nt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var Qh={r:0,b:0,g:0},N2=new De,tw=new nt;tw.set(-1,0,0,0,1,0,0,0,1);function F2(n,e,t,i,r,s){let o=new Pe(0),a=r===!0?0:1,c,l,u=null,p=0,h=null,f=new WeakMap,m=null;function _(A){let M=A.isScene===!0?A.background:null;if(M&&M.isTexture){let d=M.mapping;(d===Es||d===Qs||d===No||d===Ml)&&A.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(A):M=e.get(M)}return M}function g(A){let M=A.background,d=f.get(A);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},f.set(A,d));let S=A.backgroundBlurriness;if(d.texture!==M||d.version!==M.pmremVersion||d.blurriness!==S){let P=M.image;if(!(P&&(M.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;m===null&&(m=new sg(n)),d.renderTarget=m.fromTexture(M,S,d.renderTarget),d.texture!==M&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),M.addEventListener("dispose",d.onTextureDispose),d.texture=M),d.version=M.pmremVersion,d.blurriness=S}return d.renderTarget.texture}function x(A){let M=!1,d=_(A);d===null?v(o,a):d&&d.isColor&&(v(d,1),M=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function T(A,M){let d=_(M);d&&d.isCubeTexture?(l===void 0&&(l=new ye(new xn(1,1,1),new $r({name:"BackgroundCubeMaterial",uniforms:Uo(es.backgroundCube.uniforms),vertexShader:es.backgroundCube.vertexShader,fragmentShader:es.backgroundCube.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=d,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(N2.makeRotationFromEuler(M.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(tw),l.material.toneMapped=tt.getTransfer(d.colorSpace)!==zt,(u!==d||p!==d.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=d,p=d.version,h=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)):d&&d.isTexture&&(c===void 0&&(c=new ye(new wo(2,2),new $r({name:"BackgroundMaterial",uniforms:Uo(es.background.uniforms),vertexShader:es.background.vertexShader,fragmentShader:es.background.fragmentShader,side:Xr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=d,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=tt.getTransfer(d.colorSpace)!==zt,d.matrixAutoUpdate===!0&&d.updateMatrix(),c.material.uniforms.uvTransform.value.copy(d.matrix),(u!==d||p!==d.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=d,p=d.version,h=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function v(A,M){A.getRGB(Qh,Qm(n)),t.buffers.color.setClear(Qh.r,Qh.g,Qh.b,M,s)}function b(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(A,M=1){o.set(A),a=M,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,v(o,a)},render:x,addToRenderList:T,dispose:b}}function U2(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,o=!1;function a(D,U,N,k,$){let Z=!1,W=p(D,k,N,U);s!==W&&(s=W,l(s.object)),Z=f(D,k,N,$),Z&&m(D,k,N,$),$!==null&&e.update($,n.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,b(D,U,N,k),$!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get($).buffer))}function c(){return n.createVertexArray()}function l(D){return n.bindVertexArray(D)}function u(D){return n.deleteVertexArray(D)}function p(D,U,N,k){let $=k.wireframe===!0,Z=i[U.id];Z===void 0&&(Z={},i[U.id]=Z);let W=D.isInstancedMesh===!0?D.id:0,Q=Z[W];Q===void 0&&(Q={},Z[W]=Q);let j=Q[N.id];j===void 0&&(j={},Q[N.id]=j);let se=j[$];return se===void 0&&(se=h(c()),j[$]=se),se}function h(D){let U=[],N=[],k=[];for(let $=0;$<t;$++)U[$]=0,N[$]=0,k[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:N,attributeDivisors:k,object:D,attributes:{},index:null}}function f(D,U,N,k){let $=s.attributes,Z=U.attributes,W=0,Q=N.getAttributes();for(let j in Q)if(Q[j].location>=0){let de=$[j],Me=Z[j];if(Me===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(Me=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(Me=D.instanceColor)),de===void 0||de.attribute!==Me||Me&&de.data!==Me.data)return!0;W++}return s.attributesNum!==W||s.index!==k}function m(D,U,N,k){let $={},Z=U.attributes,W=0,Q=N.getAttributes();for(let j in Q)if(Q[j].location>=0){let de=Z[j];de===void 0&&(j==="instanceMatrix"&&D.instanceMatrix&&(de=D.instanceMatrix),j==="instanceColor"&&D.instanceColor&&(de=D.instanceColor));let Me={};Me.attribute=de,de&&de.data&&(Me.data=de.data),$[j]=Me,W++}s.attributes=$,s.attributesNum=W,s.index=k}function _(){let D=s.newAttributes;for(let U=0,N=D.length;U<N;U++)D[U]=0}function g(D){x(D,0)}function x(D,U){let N=s.newAttributes,k=s.enabledAttributes,$=s.attributeDivisors;N[D]=1,k[D]===0&&(n.enableVertexAttribArray(D),k[D]=1),$[D]!==U&&(n.vertexAttribDivisor(D,U),$[D]=U)}function T(){let D=s.newAttributes,U=s.enabledAttributes;for(let N=0,k=U.length;N<k;N++)U[N]!==D[N]&&(n.disableVertexAttribArray(N),U[N]=0)}function v(D,U,N,k,$,Z,W){W===!0?n.vertexAttribIPointer(D,U,N,$,Z):n.vertexAttribPointer(D,U,N,k,$,Z)}function b(D,U,N,k){_();let $=k.attributes,Z=N.getAttributes(),W=U.defaultAttributeValues;for(let Q in Z){let j=Z[Q];if(j.location>=0){let se=$[Q];if(se===void 0&&(Q==="instanceMatrix"&&D.instanceMatrix&&(se=D.instanceMatrix),Q==="instanceColor"&&D.instanceColor&&(se=D.instanceColor)),se!==void 0){let de=se.normalized,Me=se.itemSize,Le=e.get(se);if(Le===void 0)continue;let te=Le.buffer,fe=Le.type,we=Le.bytesPerElement,Ve=fe===n.INT||fe===n.UNSIGNED_INT||se.gpuType===mh;if(se.isInterleavedBufferAttribute){let ge=se.data,qe=ge.isInterleavedBuffer===!0?ge.stride:ge.itemSize,Ut=se.offset;if(ge.isInstancedInterleavedBuffer||ge.isInstancedBufferAttribute){for(let We=0;We<j.locationSize;We++)x(j.location+We,ge.meshPerAttribute);D.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let We=0;We<j.locationSize;We++)g(j.location+We);n.bindBuffer(n.ARRAY_BUFFER,te);for(let We=0;We<j.locationSize;We++)v(j.location+We,Me/j.locationSize,fe,de,qe*we,(Ut+Me/j.locationSize*We)*we,Ve)}else{if(se.isInstancedBufferAttribute){for(let ge=0;ge<j.locationSize;ge++)x(j.location+ge,se.meshPerAttribute);D.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ge=0;ge<j.locationSize;ge++)g(j.location+ge);n.bindBuffer(n.ARRAY_BUFFER,te);for(let ge=0;ge<j.locationSize;ge++)v(j.location+ge,Me/j.locationSize,fe,de,Me*we,Me/j.locationSize*ge*we,Ve)}}else if(W!==void 0){let de=W[Q];if(de!==void 0)switch(de.length){case 2:n.vertexAttrib2fv(j.location,de);break;case 3:n.vertexAttrib3fv(j.location,de);break;case 4:n.vertexAttrib4fv(j.location,de);break;default:n.vertexAttrib1fv(j.location,de)}}}}T()}function A(){P();for(let D in i){let U=i[D];for(let N in U){let k=U[N];for(let $ in k){let Z=k[$];for(let W in Z)u(Z[W].object),delete Z[W];delete k[$]}}delete i[D]}}function M(D){if(i[D.id]===void 0)return;let U=i[D.id];for(let N in U){let k=U[N];for(let $ in k){let Z=k[$];for(let W in Z)u(Z[W].object),delete Z[W];delete k[$]}}delete i[D.id]}function d(D){for(let U in i){let N=i[U];for(let k in N){let $=N[k];if($[D.id]===void 0)continue;let Z=$[D.id];for(let W in Z)u(Z[W].object),delete Z[W];delete $[D.id]}}}function S(D){for(let U in i){let N=i[U],k=D.isInstancedMesh===!0?D.id:0,$=N[k];if($!==void 0){for(let Z in $){let W=$[Z];for(let Q in W)u(W[Q].object),delete W[Q];delete $[Z]}delete N[k],Object.keys(N).length===0&&delete i[U]}}}function P(){C(),o=!0,s!==r&&(s=r,l(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:d,initAttributes:_,enableAttribute:g,disableUnusedAttributes:T}}function k2(n,e,t){let i;function r(c){i=c}function s(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function o(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let h=0;for(let f=0;f<u;f++)h+=l[f];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function B2(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(d){return!(d!==Ki&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(d){let S=d===yr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Pi&&d!==Mi&&!S&&i.convert(d)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(d){if(d==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&($e("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:T,maxVaryings:v,maxFragmentUniforms:b,maxSamples:A,samples:M}}function z2(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Bi,a=new nt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){let f=p.length!==0||h||i!==0||r;return r=h,i=p.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,h){t=u(p,h,0)},this.setState=function(p,h,f){let m=p.clippingPlanes,_=p.clipIntersection,g=p.clipShadows,x=n.get(p);if(!r||m===null||m.length===0||s&&!g)s?u(null):l();else{let T=s?0:i,v=T*4,b=x.clippingState||null;c.value=b,b=u(m,h,v,f);for(let A=0;A!==v;++A)b[A]=t[A];x.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(p,h,f,m){let _=p!==null?p.length:0,g=null;if(_!==0){if(g=c.value,m!==!0||g===null){let x=f+_*4,T=h.matrixWorldInverse;a.getNormalMatrix(T),(g===null||g.length<x)&&(g=new Float32Array(x));for(let v=0,b=f;v!==_;++v,b+=4)o.copy(p[v]).applyMatrix4(T,a),o.normal.toArray(g,b),g[b+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var FE=256,G2=3,H2=20,nw=256,iw=16,V2=3,$2=new O,W2=new Pe,rf=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tf(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=$2}=s,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let p=c.autoClear,h=c.autoClearColor,f=c.autoClearDepth,m=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(W2));let g=new ka(i,r,u);return g.position.copy(a),g.update(c,e),c.autoClear=p,c.autoClearColor=h,c.autoClearDepth=f,c.autoClearStencil=m,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(FE,Pl(e))}_fromTexture(e,t){e.mapping===Es||e.mapping===Qs?this._setSize(e.image.length===0?FE:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=nf(e,!1,!1),i=Math.log2(e)-G2;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=nf(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=q2(),this._integrationMaterial=j2());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/iw);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-V2)s.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(nw*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=X2());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function q2(){return ja("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nw}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function j2(){return ja("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:iw}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function X2(){return ja("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${H2}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function K2(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,f=!1){return h==null?null:f?o(h):s(h)}function s(h){if(h&&h.isTexture){let f=h.mapping;if(f===No||f===Ml)if(e.has(h)){let m=e.get(h).texture;return a(m,h.mapping)}else{let m=h.image;if(m&&m.height>0){let _=new Ol(m.height);return _.fromEquirectangularTexture(n,h),e.set(h,_),h.addEventListener("dispose",l),a(_.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,m=f===No||f===Ml,_=f===Es||f===Qs;if(m||_){let g=t.get(h),x=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return i===null&&(i=new rf(n)),g=m?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let T=h.image;return m&&T&&T.height>0||_&&T&&c(T)?(i===null&&(i=new rf(n)),g=m?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function a(h,f){return f===No?h.mapping=Es:f===Ml&&(h.mapping=Qs),h}function c(h){let f=0,m=6;for(let _=0;_<m;_++)h[_]!==void 0&&f++;return f===m}function l(h){let f=h.target;f.removeEventListener("dispose",l);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:p}}function Y2(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Xi("WebGLRenderer: "+i+" extension not supported."),r}}}function Z2(n,e,t,i){let r={},s=new WeakMap,o=new FinalizationRegistry(m=>delete r[m]);function a(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete r[m.id],o.unregister(m);let _=s.get(m);_&&(e.remove(_),s.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,_){return r[_.id]!==void 0||(_.addEventListener("dispose",a),r[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(m){let _=m.attributes;for(let g in _)e.update(_[g],n.ARRAY_BUFFER)}function p(m){let _=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let T=_!==null?_.count:g.count-1,v=g.count>=65535?qs:Gr,b=new v(Math.ceil(T/3)*6,1),A=b.array;if(_!==null){let d=_.array;x=_.version;for(let S=0,P=0;S<T;S+=3){let C=d[S+0],D=d[S+1],U=d[S+2];A[P++]=C,A[P++]=D,A[P++]=D,A[P++]=U,A[P++]=U,A[P++]=C}}else{x=g.version;for(let d=0,S=0;d<T;d+=3){let P=d+0,C=d+1,D=d+2;A[S++]=P,A[S++]=C,A[S++]=C,A[S++]=D,A[S++]=D,A[S++]=P}}b.version=x;let M=s.get(m);M&&e.remove(M),s.set(m,b)}function h(m){let _=s.get(m);if(_){let g=m.index;g!==null&&_.version<g.version&&p(m)}else p(m);return s.get(m)}function f(){for(let m in r){let _=r[m].deref();_!==void 0&&c(_)}}return{get:l,update:u,getWireframeAttribute:h,dispose:f}}function J2(n,e,t){let i;function r(p){i=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function c(p,h){n.drawElements(i,h,s,p*o),t.update(h,i,1)}function l(p,h,f){f!==0&&(n.drawElementsInstanced(i,h,s,p*o,f),t.update(h,i,f))}function u(p,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,p,0,f);let _=0;for(let g=0;g<f;g++)_+=h[g];t.update(_,i,1)}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Q2(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:Je("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function eO(n,e,t){let i=new WeakMap,r=new ut;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==p){let P=function(){d.dispose(),i.delete(a),a.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],v=0;f===!0&&(v=1),m===!0&&(v=2),_===!0&&(v=3);let b=a.attributes.position.count*v,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let M=new Float32Array(b*A*4*p),d=new Xc(M,b,A,p);d.type=Mi,d.needsUpdate=!0;let S=v*4;for(let C=0;C<p;C++){let D=g[C],U=x[C],N=T[C],k=b*A*4*C;for(let $=0;$<D.count;$++){let Z=$*S;f===!0&&(r.fromBufferAttribute(D,$),M[k+Z+0]=r.x,M[k+Z+1]=r.y,M[k+Z+2]=r.z,M[k+Z+3]=0),m===!0&&(r.fromBufferAttribute(U,$),M[k+Z+4]=r.x,M[k+Z+5]=r.y,M[k+Z+6]=r.z,M[k+Z+7]=0),_===!0&&(r.fromBufferAttribute(N,$),M[k+Z+8]=r.x,M[k+Z+9]=r.y,M[k+Z+10]=r.z,M[k+Z+11]=N.itemSize===4?r.w:1)}}h={count:p,texture:d,size:new Be(b,A)},i.set(a,h),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function tO(n,e,t,i,r){let s=new WeakMap;function o(l){let u=r.render.frame,p=l.geometry,h=e.get(l,p);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return h}function a(){s=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var nO={[Cm]:"LINEAR_TONE_MAPPING",[Pm]:"REINHARD_TONE_MAPPING",[Lm]:"CINEON_TONE_MAPPING",[Dm]:"ACES_FILMIC_TONE_MAPPING",[Nm]:"AGX_TONE_MAPPING",[Fm]:"NEUTRAL_TONE_MAPPING",[Om]:"CUSTOM_TONE_MAPPING"};function iO(n,e,t,i,r,s){let o=new zi(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new It;u.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ke([0,2,0,0,2,0],2));let p=new ih({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new ye(u,p),f=new Co(-1,1,1,-1,0,1),m=null,_=null,g=!1,x,T=null,v=[],b=!1,A=performance.now();this.setSize=function(M,d){o.setSize(M,d),a!==null&&a.setSize(M,d),c!==null&&c.setSize(M,d);for(let S=0;S<v.length;S++){let P=v[S];P.setSize&&P.setSize(M,d)}},this.setEffects=function(M){v=M,b=v.length>0&&v[0].isRenderPass===!0;let d=o.width,S=o.height;v.length>0&&a===null&&(a=new zi(d,S,{type:yr,depthBuffer:!1,stencilBuffer:!1}),c=new zi(d,S,{type:yr,depthBuffer:!1,stencilBuffer:!1}));let P=r===!0&&v.some(C=>C.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&l===null&&(l=new _s(d,S),s===!0&&(l.format=Zr,l.type=Fo)),o.dispose(),o.depthTexture=P?l:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let C=0;C<v.length;C++){let D=v[C];D.setSize&&D.setSize(d,S),P&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(M,d){if(g||M.toneMapping===Kr&&v.length===0)return!1;if(T=d,d!==null){let S=d.width,P=d.height;(o.width!==S||o.height!==P)&&this.setSize(S,P)}return b===!1&&M.setRenderTarget(o),x=M.toneMapping,M.toneMapping=Kr,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=x,g=!0;let d=performance.now(),S=(d-A)/1e3;A=d;let P=o,C=a;for(let D=0;D<v.length;D++){let U=v[D];U.enabled!==!1&&(U.render(M,C,P,S),U.needsSwap!==!1&&(P=C,C=C===a?c:a))}if(m!==M.outputColorSpace||_!==M.toneMapping){m=M.outputColorSpace,_=M.toneMapping,p.defines={},tt.getTransfer(m)===zt&&(p.defines.SRGB_TRANSFER="");let D=nO[_];D&&(p.defines[D]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=P.texture,M.setRenderTarget(T),M.render(h,f),T=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),p.dispose()}}var rw=new Rn,sw=new _s(1,1),ow=new rl(1),aw=new Xc,cw=new Jp,lw=new il,UE=[],kE=[],BE=new Float32Array(16),zE=new Float32Array(9),GE=new Float32Array(4);function Xa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=UE[r];if(s===void 0&&(s=new Float32Array(r),UE[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function kn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Bn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function of(n,e){let t=kE[e];t===void 0&&(t=new Int32Array(e),kE[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function rO(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function sO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kn(t,e))return;n.uniform2fv(this.addr,e),Bn(t,e)}}function oO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(kn(t,e))return;n.uniform3fv(this.addr,e),Bn(t,e)}}function aO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kn(t,e))return;n.uniform4fv(this.addr,e),Bn(t,e)}}function cO(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Bn(t,e)}else{if(kn(t,i))return;GE.set(i),n.uniformMatrix2fv(this.addr,!1,GE),Bn(t,i)}}function lO(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Bn(t,e)}else{if(kn(t,i))return;zE.set(i),n.uniformMatrix3fv(this.addr,!1,zE),Bn(t,i)}}function uO(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(kn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Bn(t,e)}else{if(kn(t,i))return;BE.set(i),n.uniformMatrix4fv(this.addr,!1,BE),Bn(t,i)}}function pO(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function hO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kn(t,e))return;n.uniform2iv(this.addr,e),Bn(t,e)}}function fO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kn(t,e))return;n.uniform3iv(this.addr,e),Bn(t,e)}}function dO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kn(t,e))return;n.uniform4iv(this.addr,e),Bn(t,e)}}function mO(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function gO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(kn(t,e))return;n.uniform2uiv(this.addr,e),Bn(t,e)}}function xO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(kn(t,e))return;n.uniform3uiv(this.addr,e),Bn(t,e)}}function yO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(kn(t,e))return;n.uniform4uiv(this.addr,e),Bn(t,e)}}function af(n){return n.version===0&&(n.compareFunction=jm,n.needsUpdate=!0),n}function _O(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=af(sw):s=rw,t.setTexture2D(e||s,r)}function vO(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||cw,r)}function bO(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=af(ow):s=lw,t.setTextureCube(e||s,r)}function MO(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||aw,r)}function SO(n){switch(n){case 5126:return rO;case 35664:return sO;case 35665:return oO;case 35666:return aO;case 35674:return cO;case 35675:return lO;case 35676:return uO;case 5124:case 35670:return pO;case 35667:case 35671:return hO;case 35668:case 35672:return fO;case 35669:case 35673:return dO;case 5125:return mO;case 36294:return gO;case 36295:return xO;case 36296:return yO;case 35678:case 36198:case 36298:case 36306:case 35682:return _O;case 35679:case 36299:case 36307:return vO;case 35680:case 36300:case 36308:case 36293:return bO;case 36289:case 36303:case 36311:case 36292:return MO}}function TO(n,e){n.uniform1fv(this.addr,e)}function EO(n,e){let t=Xa(e,this.size,2);n.uniform2fv(this.addr,t)}function wO(n,e){let t=Xa(e,this.size,3);n.uniform3fv(this.addr,t)}function AO(n,e){let t=Xa(e,this.size,4);n.uniform4fv(this.addr,t)}function IO(n,e){let t=Xa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function RO(n,e){let t=Xa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function CO(n,e){let t=Xa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function PO(n,e){n.uniform1iv(this.addr,e)}function LO(n,e){n.uniform2iv(this.addr,e)}function DO(n,e){n.uniform3iv(this.addr,e)}function OO(n,e){n.uniform4iv(this.addr,e)}function NO(n,e){n.uniform1uiv(this.addr,e)}function FO(n,e){n.uniform2uiv(this.addr,e)}function UO(n,e){n.uniform3uiv(this.addr,e)}function kO(n,e){n.uniform4uiv(this.addr,e)}function BO(n,e,t){let i=this.cache,r=e.length,s=of(t,r);kn(i,s)||(n.uniform1iv(this.addr,s),Bn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=af(sw):o=rw;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function zO(n,e,t){let i=this.cache,r=e.length,s=of(t,r);kn(i,s)||(n.uniform1iv(this.addr,s),Bn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||cw,s[o])}function GO(n,e,t){let i=this.cache,r=e.length,s=of(t,r);kn(i,s)||(n.uniform1iv(this.addr,s),Bn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=af(ow):o=lw;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function HO(n,e,t){let i=this.cache,r=e.length,s=of(t,r);kn(i,s)||(n.uniform1iv(this.addr,s),Bn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||aw,s[o])}function VO(n){switch(n){case 5126:return TO;case 35664:return EO;case 35665:return wO;case 35666:return AO;case 35674:return IO;case 35675:return RO;case 35676:return CO;case 5124:case 35670:return PO;case 35667:case 35671:return LO;case 35668:case 35672:return DO;case 35669:case 35673:return OO;case 5125:return NO;case 36294:return FO;case 36295:return UO;case 36296:return kO;case 35678:case 36198:case 36298:case 36306:case 35682:return BO;case 35679:case 36299:case 36307:return zO;case 35680:case 36300:case 36308:case 36293:return GO;case 36289:case 36303:case 36311:case 36292:return HO}}var og=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=SO(t.type)}},ag=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=VO(t.type)}},cg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},ig=/(\w+)(\])?(\[|\.)?/g;function HE(n,e){n.seq.push(e),n.map[e.id]=e}function $O(n,e,t){let i=n.name,r=i.length;for(ig.lastIndex=0;;){let s=ig.exec(i),o=ig.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){HE(t,l===void 0?new og(a,n,e):new ag(a,n,e));break}else{let p=t.map[a];p===void 0&&(p=new cg(a),HE(t,p)),t=p}}}var qa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);$O(a,c,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function VE(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var WO=37297,qO=0;function jO(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var $E=new nt;function XO(n){tt._getMatrix($E,tt.workingColorSpace,n);let e=`mat3( ${$E.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(n)){case qc:return[e,"LinearTransferOETF"];case zt:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function WE(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+jO(n.getShaderSource(e),a)}else return s}function KO(n,e){let t=XO(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var YO={[Cm]:"Linear",[Pm]:"Reinhard",[Lm]:"Cineon",[Dm]:"ACESFilmic",[Nm]:"AgX",[Fm]:"Neutral",[Om]:"Custom"};function ZO(n,e){let t=YO[e];return t===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ef=new O;function JO(){tt.getLuminanceCoefficients(ef);let n=ef.x.toFixed(4),e=ef.y.toFixed(4),t=ef.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function QO(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dl).join(`
`)}function eN(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function tN(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Dl(n){return n!==""}function qE(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function jE(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var nN=/^[ \t]*#include +<([\w\d./]+)>/gm;function lg(n){return n.replace(nN,iN)}function iN(n,e){let t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return lg(t)}var rN=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function XE(n){return n.replace(rN,sN)}function sN(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function KE(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var oN={[vl]:"SHADOWMAP_TYPE_PCF",[za]:"SHADOWMAP_TYPE_VSM"};function aN(n){return oN[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var cN={[Qs]:"ENVMAP_MODE_REFRACTION"};function lN(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":cN[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var uN={[bl]:"ENVMAP_BLENDING_MULTIPLY",[lE]:"ENVMAP_BLENDING_MIX",[uE]:"ENVMAP_BLENDING_ADD"};function pN(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":uN[n.combine]||"ENVMAP_BLENDING_NONE"}function hN(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=aN(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=lN(t),p=pN(t),h=QO(t),f=eN(s),m=r.createProgram(),_,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Dl).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Dl).join(`
`),g.length>0&&(g+=`
`)):(_=[KE(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dl).join(`
`),g=[KE(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Kr?"#define TONE_MAPPING":"",t.toneMapping!==Kr?dt.tonemapping_pars_fragment:"",t.toneMapping!==Kr?ZO("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,KO("linearToOutputTexel",t.outputColorSpace),JO(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Dl).join(`
`)),o=lg(o),o=qE(o,t),o=jE(o,t),a=lg(a),a=qE(a,t),a=jE(a,t),o=XE(o),a=XE(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===Km?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Km?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let T=x+_+o,v=x+g+a,b=VE(r,r.VERTEX_SHADER,T),A=VE(r,r.FRAGMENT_SHADER,v);r.attachShader(m,b),r.attachShader(m,A),t.index0AttributeName!==void 0?r.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(m,0,"position"),r.linkProgram(m);function M(C){if(n.debug.checkShaderErrors){let D=r.getProgramInfoLog(m)||"",U=r.getShaderInfoLog(b)||"",N=r.getShaderInfoLog(A)||"",k=D.trim(),$=U.trim(),Z=N.trim(),W=!0,Q=!0;if(r.getProgramParameter(m,r.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,m,b,A);else{let j=WE(r,b,"vertex"),se=WE(r,A,"fragment");Je("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(m,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+k+`
`+j+`
`+se)}else k!==""?$e("WebGLProgram: Program Info Log:",k):($===""||Z==="")&&(Q=!1);Q&&(C.diagnostics={runnable:W,programLog:k,vertexShader:{log:$,prefix:_},fragmentShader:{log:Z,prefix:g}})}r.deleteShader(b),r.deleteShader(A),d=new qa(r,m),S=tN(r,m)}let d;this.getUniforms=function(){return d===void 0&&M(this),d};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(m,WO)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qO++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=A,this}var fN=0,ug=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new pg(e),t.set(e,i)),i}},pg=class{constructor(e){this.id=fN++,this.code=e,this.usedTimes=0}};function dN(n){return n===eo||n===Il||n===Rl}function mN(n,e,t,i,r,s){let o=new Pa,a=new ug,c=new Set,l=[],u=new Map,p=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(d){return c.add(d),d===0?"uv":`uv${d}`}function m(d,S,P,C,D,U){let N=C.fog,k=D.geometry,$=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?C.environment:null,Z=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,W=e.get(d.envMap||$,Z),Q=h[d.type],j=i.precision;d.precision!==null&&(j=i.getMaxPrecision(d.precision),j!==d.precision&&$e("WebGLProgram.getParameters:",d.precision,"not supported, using",j,"instead."));let se=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,de=se!==void 0?se.length:0,Me=0;k.morphAttributes.position!==void 0&&(Me=1),k.morphAttributes.normal!==void 0&&(Me=2),k.morphAttributes.color!==void 0&&(Me=3);let Le,te,fe,we;if(Q){let ie=es[Q];Le=ie.vertexShader,te=ie.fragmentShader}else{Le=d.vertexShader,te=d.fragmentShader;let ie=a.getVertexShaderStage(d),Ue=a.getFragmentShaderStage(d);a.update(d,ie,Ue),fe=ie.id,we=Ue.id}let Ve=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),qe=D.isInstancedMesh===!0,Ut=D.isBatchedMesh===!0,We=!!d.map,Et=!!d.matcap,kt=!!W,mt=kt&&W.isPMREMTexture===!0,vn=!!d.aoMap,Zt=!!d.lightMap,pi=!!d.bumpMap&&d.wireframe===!1,Ht=!!d.normalMap,ot=!!d.displacementMap,Pn=!!d.emissiveMap,hi=!!d.metalnessMap,Jn=!!d.roughnessMap,ei=d.anisotropy>0,G=d.clearcoat>0,Hn=d.diffuseRoughness>0,Vt=d.dispersion>0,qt=d.retroreflectivity>0,ve=d.iridescence>0,jt=d.sheen>0,Xe=d.transmission>0,Qe=ei&&!!d.anisotropyMap,L=G&&!!d.clearcoatMap,I=G&&!!d.clearcoatNormalMap,q=G&&!!d.clearcoatRoughnessMap,pe=Hn&&!!d.diffuseRoughnessMap,ae=ve&&!!d.iridescenceMap,xe=ve&&!!d.iridescenceThicknessMap,be=jt&&!!d.sheenColorMap,ne=jt&&!!d.sheenRoughnessMap,re=!!d.specularMap,_e=!!d.specularColorMap,Ne=!!d.specularIntensityMap,F=Xe&&!!d.transmissionMap,ee=Xe&&!!d.thicknessMap,ue=!!d.gradientMap,me=!!d.alphaMap,Se=d.alphaTest>0,Ae=!!d.alphaHash,H=!!d.extensions,B=Kr;d.toneMapped&&(Ve===null||Ve.isXRRenderTarget===!0)&&(B=n.toneMapping);let ce=mt?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,le={shaderID:Q,shaderType:d.type,shaderName:d.name,vertexShader:Le,fragmentShader:te,defines:d.defines,customVertexShaderID:fe,customFragmentShaderID:we,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:j,batching:Ut,batchingColor:Ut&&D._colorsTexture!==null,instancing:qe,instancingColor:qe&&D.instanceColor!==null,instancingMorph:qe&&D.morphTexture!==null,outputColorSpace:Ve===null?n.outputColorSpace:Ve.isXRRenderTarget===!0?Ve.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:We,matcap:Et,envMap:kt,envMapMode:kt&&W.mapping,envMapPMREM:mt,envMapMaxLod:mt?ce.length-1:null,envMapSize:mt?ce[0].width:null,aoMap:vn,lightMap:Zt,bumpMap:pi,normalMap:Ht,displacementMap:ot,emissiveMap:Pn,normalMapObjectSpace:Ht&&d.normalMapType===dE,normalMapTangentSpace:Ht&&d.normalMapType===Wa,packedNormalMap:Ht&&d.normalMapType===Wa&&dN(d.normalMap.format),metalnessMap:hi,roughnessMap:Jn,anisotropy:ei,anisotropyMap:Qe,clearcoat:G,clearcoatMap:L,clearcoatNormalMap:I,clearcoatRoughnessMap:q,diffuseRoughness:Hn,diffuseRoughnessMap:pe,dispersion:Vt,retroreflection:qt,iridescence:ve,iridescenceMap:ae,iridescenceThicknessMap:xe,sheen:jt,sheenColorMap:be,sheenRoughnessMap:ne,specularMap:re,specularColorMap:_e,specularIntensityMap:Ne,transmission:Xe,transmissionMap:F,thicknessMap:ee,gradientMap:ue,opaque:d.transparent===!1&&d.blending===Ga&&d.alphaToCoverage===!1,alphaMap:me,alphaTest:Se,alphaHash:Ae,combine:d.combine,mapUv:We&&f(d.map.channel),aoMapUv:vn&&f(d.aoMap.channel),lightMapUv:Zt&&f(d.lightMap.channel),bumpMapUv:pi&&f(d.bumpMap.channel),normalMapUv:Ht&&f(d.normalMap.channel),displacementMapUv:ot&&f(d.displacementMap.channel),emissiveMapUv:Pn&&f(d.emissiveMap.channel),metalnessMapUv:hi&&f(d.metalnessMap.channel),roughnessMapUv:Jn&&f(d.roughnessMap.channel),anisotropyMapUv:Qe&&f(d.anisotropyMap.channel),clearcoatMapUv:L&&f(d.clearcoatMap.channel),clearcoatNormalMapUv:I&&f(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&f(d.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&f(d.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&f(d.iridescenceThicknessMap.channel),sheenColorMapUv:be&&f(d.sheenColorMap.channel),sheenRoughnessMapUv:ne&&f(d.sheenRoughnessMap.channel),specularMapUv:re&&f(d.specularMap.channel),specularColorMapUv:_e&&f(d.specularColorMap.channel),specularIntensityMapUv:Ne&&f(d.specularIntensityMap.channel),transmissionMapUv:F&&f(d.transmissionMap.channel),thicknessMapUv:ee&&f(d.thicknessMap.channel),alphaMapUv:me&&f(d.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Ht||ei),vertexNormals:!!k.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!k.attributes.uv&&(We||me),fog:!!N,useFog:d.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||k.attributes.normal===void 0&&Ht===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ge,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Me,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(ie=>ie.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:d.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:B,decodeVideoTexture:We&&d.map.isVideoTexture===!0&&tt.getTransfer(d.map.colorSpace)===zt,decodeVideoTextureEmissive:Pn&&d.emissiveMap.isVideoTexture===!0&&tt.getTransfer(d.emissiveMap.colorSpace)===zt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Ci,flipSided:d.side===bi,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:H&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(H&&d.extensions.multiDraw===!0||Ut)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return le.vertexUv1s=c.has(1),le.vertexUv2s=c.has(2),le.vertexUv3s=c.has(3),c.clear(),le}function _(d){let S=[];if(d.shaderID?S.push(d.shaderID):(S.push(d.customVertexShaderID),S.push(d.customFragmentShaderID)),d.defines!==void 0)for(let P in d.defines)S.push(P),S.push(d.defines[P]);return d.isRawShaderMaterial===!1&&(g(S,d),x(S,d)),S.push(d.customProgramCacheKey),S.join()}function g(d,S){d.push(S.precision),d.push(S.outputColorSpace),d.push(S.envMapMode),d.push(S.envMapPMREM),d.push(S.envMapMaxLod),d.push(S.envMapSize),d.push(S.mapUv),d.push(S.alphaMapUv),d.push(S.lightMapUv),d.push(S.aoMapUv),d.push(S.bumpMapUv),d.push(S.normalMapUv),d.push(S.displacementMapUv),d.push(S.emissiveMapUv),d.push(S.metalnessMapUv),d.push(S.roughnessMapUv),d.push(S.anisotropyMapUv),d.push(S.clearcoatMapUv),d.push(S.clearcoatNormalMapUv),d.push(S.clearcoatRoughnessMapUv),d.push(S.diffuseRoughnessMapUv),d.push(S.iridescenceMapUv),d.push(S.iridescenceThicknessMapUv),d.push(S.sheenColorMapUv),d.push(S.sheenRoughnessMapUv),d.push(S.specularMapUv),d.push(S.specularColorMapUv),d.push(S.specularIntensityMapUv),d.push(S.transmissionMapUv),d.push(S.thicknessMapUv),d.push(S.combine),d.push(S.fogExp2),d.push(S.sizeAttenuation),d.push(S.morphTargetsCount),d.push(S.numSunLights),d.push(S.numDirLights),d.push(S.numPointLights),d.push(S.numSpotLights),d.push(S.numSpotLightMaps),d.push(S.numHemiLights),d.push(S.numRectAreaLights),d.push(S.numSunLightShadows),d.push(S.numDirLightShadows),d.push(S.numPointLightShadows),d.push(S.numSpotLightShadows),d.push(S.numSpotLightShadowsWithMaps),d.push(S.numLightProbeGrids),d.push(S.shadowMapType),d.push(S.toneMapping),d.push(S.numClippingPlanes),d.push(S.numClipIntersection),d.push(S.depthPacking)}function x(d,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),d.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),d.push(o.mask)}function T(d){let S=h[d.type],P;if(S){let C=es[S];P=CE.clone(C.uniforms)}else P=d.uniforms;return P}function v(d,S){let P=u.get(S);return P!==void 0?++P.usedTimes:(P=new hN(n,S,d,r),l.push(P),u.set(S,P)),P}function b(d){if(--d.usedTimes===0){let S=l.indexOf(d);l[S]=l[l.length-1],l.pop(),u.delete(d.cacheKey),d.destroy()}}function A(d){a.remove(d)}function M(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:T,acquireProgram:v,releaseProgram:b,releaseShaderCache:A,programs:l,dispose:M}}function gN(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function xN(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function YE(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ZE(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,m,_,g,x){let T=n[e];return T===void 0?(T={id:h.id,object:h,geometry:f,material:m,materialVariant:o(h),groupOrder:_,renderOrder:h.renderOrder,z:g,group:x},n[e]=T):(T.id=h.id,T.object=h,T.geometry=f,T.material=m,T.materialVariant=o(h),T.groupOrder=_,T.renderOrder=h.renderOrder,T.z=g,T.group=x),e++,T}function c(h,f,m,_,g,x,T){T.reversedDepth===!0&&(g=-g);let v=a(h,f,m,_,g,x);m.transmission>0?i.push(v):m.transparent===!0?r.push(v):t.push(v)}function l(h,f,m,_,g,x){let T=a(h,f,m,_,g,x);m.transmission>0?i.unshift(T):m.transparent===!0?r.unshift(T):t.unshift(T)}function u(h,f){t.length>1&&t.sort(h||xN),i.length>1&&i.sort(f||YE),r.length>1&&r.sort(f||YE)}function p(){for(let h=e,f=n.length;h<f;h++){let m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:c,unshift:l,finish:p,sort:u}}function yN(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new ZE,n.set(i,[o])):r>=s.length?(o=new ZE,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function _N(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new Pe};break;case"SpotLight":t={position:new O,direction:new O,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function vN(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var bN=0;function MN(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function SN(n){let e=new _N,t=vN(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new O,s=new De,o=new De;function a(l){let u=0,p=0,h=0,f=0,m=0,_=0,g=0,x=0,T=0,v=0,b=0,A=0,M=0,d=0,S=0,P=0;l.sort(MN);for(let D=0,U=l.length;D<U;D++){let N=l[D],k=N.color,$=N.intensity,Z=N.distance,W=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===eo?W=N.shadow.map.texture:W=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=k.r*$,p+=k.g*$,h+=k.b*$;else if(N.isSunLight){let Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let j=N.shadow,se=t.get(N);se.shadowIntensity=j.intensity,se.shadowBias=j.bias,se.shadowNormalBias=j.normalBias,se.shadowRadius=j.radius,se.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),i.sunShadow[m]=se,i.sunShadowMap[m]=W;let de=j.getViewportCount();for(let Me=0;Me<de;Me++)i.sunShadowMatrix[_+Me]=j.getMatrix(Me),i.sunShadowCascade[_+Me]=j._cascadeData[Me];_+=de,m++}i.sun[f]=Q,f++}else if(N.isDirectionalLight){let Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let j=N.shadow,se=t.get(N);se.shadowIntensity=j.intensity,se.shadowBias=j.bias,se.shadowNormalBias=j.normalBias,se.shadowRadius=j.radius,se.shadowMapSize=j.mapSize,i.directionalShadow[g]=se,i.directionalShadowMap[g]=W,i.directionalShadowMatrix[g]=N.shadow.matrix,A++}i.directional[g]=Q,g++}else if(N.isSpotLight){let Q=e.get(N);Q.position.setFromMatrixPosition(N.matrixWorld),Q.color.copy(k).multiplyScalar($),Q.distance=Z,Q.coneCos=Math.cos(N.angle),Q.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Q.decay=N.decay,i.spot[T]=Q;let j=N.shadow;if(N.map&&(i.spotLightMap[S]=N.map,S++,j.updateMatrices(N),N.castShadow&&P++),i.spotLightMatrix[T]=j.matrix,N.castShadow){let se=t.get(N);se.shadowIntensity=j.intensity,se.shadowBias=j.bias,se.shadowNormalBias=j.normalBias,se.shadowRadius=j.radius,se.shadowMapSize=j.mapSize,i.spotShadow[T]=se,i.spotShadowMap[T]=W,d++}T++}else if(N.isRectAreaLight){let Q=e.get(N);Q.color.copy(k).multiplyScalar($),Q.halfWidth.set(N.width*.5,0,0),Q.halfHeight.set(0,N.height*.5,0),i.rectArea[v]=Q,v++}else if(N.isPointLight){let Q=e.get(N);if(Q.color.copy(N.color).multiplyScalar(N.intensity),Q.distance=N.distance,Q.decay=N.decay,N.castShadow){let j=N.shadow,se=t.get(N);se.shadowIntensity=j.intensity,se.shadowBias=j.bias,se.shadowNormalBias=j.normalBias,se.shadowRadius=j.radius,se.shadowMapSize=j.mapSize,se.shadowCameraNear=j.camera.near,se.shadowCameraFar=j.camera.far,i.pointShadow[x]=se,i.pointShadowMap[x]=W,i.pointShadowMatrix[x]=N.shadow.matrix,M++}i.point[x]=Q,x++}else if(N.isHemisphereLight){let Q=e.get(N);Q.skyColor.copy(N.color).multiplyScalar($),Q.groundColor.copy(N.groundColor).multiplyScalar($),i.hemi[b]=Q,b++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=p,i.ambient[2]=h;let C=i.hash;(C.sunLength!==f||C.directionalLength!==g||C.pointLength!==x||C.spotLength!==T||C.rectAreaLength!==v||C.hemiLength!==b||C.numSunShadows!==m||C.numDirectionalShadows!==A||C.numPointShadows!==M||C.numSpotShadows!==d||C.numSpotMaps!==S)&&(i.sun.length=f,i.directional.length=g,i.spot.length=T,i.rectArea.length=v,i.point.length=x,i.hemi.length=b,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=d,i.spotShadowMap.length=d,i.spotLightMatrix.length=d+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,C.sunLength=f,C.directionalLength=g,C.pointLength=x,C.spotLength=T,C.rectAreaLength=v,C.hemiLength=b,C.numSunShadows=m,C.numDirectionalShadows=A,C.numPointShadows=M,C.numSpotShadows=d,C.numSpotMaps=S,i.version=bN++)}function c(l,u){let p=0,h=0,f=0,m=0,_=0,g=0,x=u.matrixWorldInverse;for(let T=0,v=l.length;T<v;T++){let b=l[T];if(b.isSunLight){let A=i.sun[p];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(x),p++}else if(b.isDirectionalLight){let A=i.directional[h];A.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(x),h++}else if(b.isSpotLight){let A=i.spot[m];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(x),A.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(x),m++}else if(b.isRectAreaLight){let A=i.rectArea[_];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(x),o.identity(),s.copy(b.matrixWorld),s.premultiply(x),o.extractRotation(s),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(x),f++}else if(b.isHemisphereLight){let A=i.hemi[g];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(x),g++}}}return{setup:a,setupView:c,state:i}}function JE(n){let e=new SN(n),t=[],i=[],r=[];function s(p){u.camera=p,t.length=0,i.length=0,r.length=0}function o(p){p.isLightProbeGrid?r.push(p):t.push(p)}function a(p){i.push(p)}function c(){e.setup(t),r.sort((p,h)=>p.priority-h.priority||p.id-h.id)}function l(p){e.setupView(t,p)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function TN(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new JE(n),e.set(r,[a])):s>=o.length?(a=new JE(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var EN=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wN=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,AN=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],IN=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],QE=new De,Ll=new O,rg=new O;function RN(n,e,t){let i=new js,r=new Be,s=new Be,o=new ut,a=new rh,c=new sh,l={},u=t.maxTextureSize,p={[Xr]:bi,[bi]:Xr,[Ci]:Ci},h=new $r({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:EN,fragmentShader:wN}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let m=new It;m.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ye(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vl;let x=this.type;this.render=function(M,d,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===$T&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vl);let P=n.getRenderTarget(),C=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Do),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let N=x!==this.type;N&&d.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach($=>$.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,$=M.length;k<$;k++){let Z=M[k],W=Z.shadow;if(W===void 0){$e("WebGLShadowMap:",Z,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);let Q=W.getFrameExtents();r.multiply(Q),s.copy(W.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Q.x),r.x=s.x*Q.x,W.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Q.y),r.y=s.y*Q.y,W.mapSize.y=s.y));let j=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=j,W.map===null||N===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===za){if(Z.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new zi(r.x,r.y,{format:eo,type:yr,minFilter:Fn,magFilter:Fn,generateMipmaps:!1}),W.map.texture.name=Z.name+".shadowMap",W.map.depthTexture=new _s(r.x,r.y,Mi),W.map.depthTexture.name=Z.name+".shadowMapDepth",W.map.depthTexture.format=zr,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Yt,W.map.depthTexture.magFilter=Yt}else Z.isPointLight?(W.map=new Ol(r.x),W.map.depthTexture=new rl(r.x,xr)):(W.map=new zi(r.x,r.y),W.map.depthTexture=new _s(r.x,r.y,xr)),W.map.depthTexture.name=Z.name+".shadowMap",W.map.depthTexture.format=zr,this.type===vl?(W.map.depthTexture.compareFunction=j?qm:Wm,W.map.depthTexture.minFilter=Fn,W.map.depthTexture.magFilter=Fn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Yt,W.map.depthTexture.magFilter=Yt);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==r.x||W.map.height!==r.y)&&W.map.setSize(r.x,r.y);let se=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();Z.isPointLight!==!0&&W.updateMatrices(Z,S);let de=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:S.layers;for(let Me=0;Me<se;Me++){let Le=W.getCamera(Me);if(Z.isPointLight){let te=W.camera,fe=W.matrix,we=Z.distance||te.far;we!==te.far&&(te.far=we,te.updateProjectionMatrix()),Ll.setFromMatrixPosition(Z.matrixWorld),te.position.copy(Ll),rg.copy(te.position),rg.add(AN[Me]),te.up.copy(IN[Me]),te.lookAt(rg),te.updateMatrixWorld(),fe.makeTranslation(-Ll.x,-Ll.y,-Ll.z),QE.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),W._frustum.setFromProjectionMatrix(QE,te.coordinateSystem,te.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,Me),n.clear();else{Me===0&&(n.setRenderTarget(W.map),n.clear());let te=W.getViewport(Me);o.set(s.x*te.x,s.y*te.y,s.x*te.z,s.y*te.w),U.viewport(o)}i=W.getFrustum(Me),b(d,S,Le,Z,de,this.type)}W.isPointLightShadow!==!0&&this.type===za&&T(W,S),W.needsUpdate=!1}x=this.type,g.needsUpdate=!1,n.setRenderTarget(P,C,D)};function T(M,d){let S=e.update(_);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new zi(r.x,r.y,{format:eo,type:yr}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(d,null,S,h,_,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(d,null,S,f,_,null)}function v(M,d,S,P){let C=null,D=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)C=D;else if(C=S.isPointLight===!0?c:a,n.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let U=C.uuid,N=d.uuid,k=l[U];k===void 0&&(k={},l[U]=k);let $=k[N];$===void 0&&($=C.clone(),k[N]=$,d.addEventListener("dispose",A)),C=$}if(C.visible=d.visible,C.wireframe=d.wireframe,P===za?C.side=d.shadowSide!==null?d.shadowSide:d.side:C.side=d.shadowSide!==null?d.shadowSide:p[d.side],C.alphaMap=d.alphaMap,C.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,C.map=d.map,C.clipShadows=d.clipShadows,C.clippingPlanes=d.clippingPlanes,C.clipIntersection=d.clipIntersection,C.displacementMap=d.displacementMap,C.displacementScale=d.displacementScale,C.displacementBias=d.displacementBias,C.wireframeLinewidth=d.wireframeLinewidth,C.linewidth=d.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=n.properties.get(C);U.light=S}return C}function b(M,d,S,P,C,D){if(M.visible===!1)return;if(M.layers.test(C)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===za)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let k=e.update(M),$=M.material;if(Array.isArray($)){let Z=k.groups;for(let W=0,Q=Z.length;W<Q;W++){let j=Z[W],se=$[j.materialIndex];if(se&&se.visible){let de=v(M,se,P,D);M.onBeforeShadow(n,M,d,S,k,de,j),n.renderBufferDirect(S,null,k,de,M,j),M.onAfterShadow(n,M,d,S,k,de,j)}}}else if($.visible){let Z=v(M,$,P,D);M.onBeforeShadow(n,M,d,S,k,Z,null),n.renderBufferDirect(S,null,k,Z,M,null),M.onAfterShadow(n,M,d,S,k,Z,null)}}let N=M.children;for(let k=0,$=N.length;k<$;k++)b(N[k],d,S,P,C,D)}function A(M){M.target.removeEventListener("dispose",A);for(let S in l){let P=l[S],C=M.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function CN(n,e){function t(){let F=!1,ee=new ut,ue=null,me=new ut(0,0,0,0);return{setMask:function(Se){ue!==Se&&!F&&(n.colorMask(Se,Se,Se,Se),ue=Se)},setLocked:function(Se){F=Se},setClear:function(Se,Ae,H,B,ce){ce===!0&&(Se*=B,Ae*=B,H*=B),ee.set(Se,Ae,H,B),me.equals(ee)===!1&&(n.clearColor(Se,Ae,H,B),me.copy(ee))},reset:function(){F=!1,ue=null,me.set(-1,0,0,0)}}}function i(){let F=!1,ee=!1,ue=null,me=null,Se=null;return{setReversed:function(Ae){if(ee!==Ae){let H=e.get("EXT_clip_control");Ae?H.clipControlEXT(H.LOWER_LEFT_EXT,H.ZERO_TO_ONE_EXT):H.clipControlEXT(H.LOWER_LEFT_EXT,H.NEGATIVE_ONE_TO_ONE_EXT),ee=Ae;let B=Se;Se=null,this.setClear(B)}},getReversed:function(){return ee},setTest:function(Ae){Ae?ge(n.DEPTH_TEST):qe(n.DEPTH_TEST)},setMask:function(Ae){ue!==Ae&&!F&&(n.depthMask(Ae),ue=Ae)},setFunc:function(Ae){if(ee&&(Ae=TE[Ae]),me!==Ae){switch(Ae){case Vp:n.depthFunc(n.NEVER);break;case $p:n.depthFunc(n.ALWAYS);break;case Wp:n.depthFunc(n.LESS);break;case Ea:n.depthFunc(n.LEQUAL);break;case qp:n.depthFunc(n.EQUAL);break;case jp:n.depthFunc(n.GEQUAL);break;case Xp:n.depthFunc(n.GREATER);break;case Kp:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}me=Ae}},setLocked:function(Ae){F=Ae},setClear:function(Ae){Se!==Ae&&(Se=Ae,ee&&(Ae=1-Ae),n.clearDepth(Ae))},reset:function(){F=!1,ue=null,me=null,Se=null,ee=!1}}}function r(){let F=!1,ee=null,ue=null,me=null,Se=null,Ae=null,H=null,B=null,ce=null;return{setTest:function(le){F||(le?ge(n.STENCIL_TEST):qe(n.STENCIL_TEST))},setMask:function(le){ee!==le&&!F&&(n.stencilMask(le),ee=le)},setFunc:function(le,ie,Ue){(ue!==le||me!==ie||Se!==Ue)&&(n.stencilFunc(le,ie,Ue),ue=le,me=ie,Se=Ue)},setOp:function(le,ie,Ue){(Ae!==le||H!==ie||B!==Ue)&&(n.stencilOp(le,ie,Ue),Ae=le,H=ie,B=Ue)},setLocked:function(le){F=le},setClear:function(le){ce!==le&&(n.clearStencil(le),ce=le)},reset:function(){F=!1,ee=null,ue=null,me=null,Se=null,Ae=null,H=null,B=null,ce=null}}}let s=new t,o=new i,a=new r,c={},l=new WeakMap,u={},p={},h={},f=new WeakMap,m=[],_=null,g=!1,x=null,T=null,v=null,b=null,A=null,M=null,d=null,S=new Pe(0,0,0),P=0,C=!1,D=null,U=null,N=null,k=null,$=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,Q=0,j=n.getParameter(n.VERSION);j.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(j)[1]),W=Q>=1):j.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),W=Q>=2);let se=null,de={},Me=n.getParameter(n.SCISSOR_BOX),Le=n.getParameter(n.VIEWPORT),te=new ut().fromArray(Me),fe=new ut().fromArray(Le);function we(F,ee,ue,me){let Se=new Uint8Array(4),Ae=n.createTexture();n.bindTexture(F,Ae),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let H=0;H<ue;H++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(ee,0,n.RGBA,1,1,me,0,n.RGBA,n.UNSIGNED_BYTE,Se):n.texImage2D(ee+H,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Se);return Ae}let Ve={};Ve[n.TEXTURE_2D]=we(n.TEXTURE_2D,n.TEXTURE_2D,1),Ve[n.TEXTURE_CUBE_MAP]=we(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ve[n.TEXTURE_2D_ARRAY]=we(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ve[n.TEXTURE_3D]=we(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ge(n.DEPTH_TEST),o.setFunc(Ea),Ht(!1),ot(Tm),ge(n.CULL_FACE),Zt(Do);function ge(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function qe(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function Ut(F,ee){return F===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===ee&&h[n.READ_FRAMEBUFFER]===ee?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ee),h[n.DRAW_FRAMEBUFFER]=ee,h[n.READ_FRAMEBUFFER]=ee,!0):h[F]===ee?!1:(n.bindFramebuffer(F,ee),h[F]=ee,!0)}function We(F){return F===n.FRAMEBUFFER&&(F=n.DRAW_FRAMEBUFFER),h[F]||null}function Et(F,ee){let ue=m,me=!1;if(F){ue=f.get(ee),ue===void 0&&(ue=[],f.set(ee,ue));let Se=F.textures;if(ue.length!==Se.length||ue[0]!==n.COLOR_ATTACHMENT0){for(let Ae=0,H=Se.length;Ae<H;Ae++)ue[Ae]=n.COLOR_ATTACHMENT0+Ae;ue.length=Se.length,me=!0}}else ue[0]!==n.BACK&&(ue[0]=n.BACK,me=!0);me&&n.drawBuffers(ue)}function kt(F){return _!==F?(n.useProgram(F),_=F,!0):!1}let mt={[Oo]:n.FUNC_ADD,[qT]:n.FUNC_SUBTRACT,[jT]:n.FUNC_REVERSE_SUBTRACT};mt[XT]=n.MIN,mt[KT]=n.MAX;let vn={[YT]:n.ZERO,[ZT]:n.ONE,[JT]:n.SRC_COLOR,[Im]:n.SRC_ALPHA,[rE]:n.SRC_ALPHA_SATURATE,[nE]:n.DST_COLOR,[eE]:n.DST_ALPHA,[QT]:n.ONE_MINUS_SRC_COLOR,[Rm]:n.ONE_MINUS_SRC_ALPHA,[iE]:n.ONE_MINUS_DST_COLOR,[tE]:n.ONE_MINUS_DST_ALPHA,[sE]:n.CONSTANT_COLOR,[oE]:n.ONE_MINUS_CONSTANT_COLOR,[aE]:n.CONSTANT_ALPHA,[cE]:n.ONE_MINUS_CONSTANT_ALPHA};function Zt(F,ee,ue,me,Se,Ae,H,B,ce,le){if(F===Do){g===!0&&(qe(n.BLEND),g=!1);return}if(g===!1&&(ge(n.BLEND),g=!0),F!==WT){if(F!==x||le!==C){if((T!==Oo||A!==Oo)&&(n.blendEquation(n.FUNC_ADD),T=Oo,A=Oo),le)switch(F){case Ga:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Em:n.blendFunc(n.ONE,n.ONE);break;case wm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Am:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Je("WebGLState: Invalid blending: ",F);break}else switch(F){case Ga:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Em:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case wm:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Am:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",F);break}v=null,b=null,M=null,d=null,S.set(0,0,0),P=0,x=F,C=le}return}Se=Se||ee,Ae=Ae||ue,H=H||me,(ee!==T||Se!==A)&&(n.blendEquationSeparate(mt[ee],mt[Se]),T=ee,A=Se),(ue!==v||me!==b||Ae!==M||H!==d)&&(n.blendFuncSeparate(vn[ue],vn[me],vn[Ae],vn[H]),v=ue,b=me,M=Ae,d=H),(B.equals(S)===!1||ce!==P)&&(n.blendColor(B.r,B.g,B.b,ce),S.copy(B),P=ce),x=F,C=!1}function pi(F,ee){F.side===Ci?qe(n.CULL_FACE):ge(n.CULL_FACE);let ue=F.side===bi;ee&&(ue=!ue),Ht(ue),F.blending===Ga&&F.transparent===!1?Zt(Do):Zt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);let me=F.stencilWrite;a.setTest(me),me&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),hi(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ge(n.SAMPLE_ALPHA_TO_COVERAGE):qe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(F){D!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),D=F)}function ot(F){F!==HT?(ge(n.CULL_FACE),F!==U&&(F===Tm?n.cullFace(n.BACK):F===VT?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):qe(n.CULL_FACE),U=F}function Pn(F){F!==N&&(W&&n.lineWidth(F),N=F)}function hi(F,ee,ue){F?(ge(n.POLYGON_OFFSET_FILL),(k!==ee||$!==ue)&&(k=ee,$=ue,o.getReversed()&&(ee=-ee,ue=-ue),n.polygonOffset(ee,ue))):qe(n.POLYGON_OFFSET_FILL)}function Jn(F){F?ge(n.SCISSOR_TEST):qe(n.SCISSOR_TEST)}function ei(F){F===void 0&&(F=n.TEXTURE0+Z-1),se!==F&&(n.activeTexture(F),se=F)}function G(F,ee,ue){ue===void 0&&(se===null?ue=n.TEXTURE0+Z-1:ue=se);let me=de[ue];me===void 0&&(me={type:void 0,texture:void 0},de[ue]=me),(me.type!==F||me.texture!==ee)&&(se!==ue&&(n.activeTexture(ue),se=ue),n.bindTexture(F,ee||Ve[F]),me.type=F,me.texture=ee)}function Hn(){let F=de[se];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Vt(){try{n.compressedTexImage2D(...arguments)}catch(F){Je("WebGLState:",F)}}function qt(){try{n.compressedTexImage3D(...arguments)}catch(F){Je("WebGLState:",F)}}function ve(){try{n.texSubImage2D(...arguments)}catch(F){Je("WebGLState:",F)}}function jt(){try{n.texSubImage3D(...arguments)}catch(F){Je("WebGLState:",F)}}function Xe(){try{n.compressedTexSubImage2D(...arguments)}catch(F){Je("WebGLState:",F)}}function Qe(){try{n.compressedTexSubImage3D(...arguments)}catch(F){Je("WebGLState:",F)}}function L(){try{n.texStorage2D(...arguments)}catch(F){Je("WebGLState:",F)}}function I(){try{n.texStorage3D(...arguments)}catch(F){Je("WebGLState:",F)}}function q(){try{n.texImage2D(...arguments)}catch(F){Je("WebGLState:",F)}}function pe(){try{n.texImage3D(...arguments)}catch(F){Je("WebGLState:",F)}}function ae(F){return p[F]!==void 0?p[F]:n.getParameter(F)}function xe(F,ee){p[F]!==ee&&(n.pixelStorei(F,ee),p[F]=ee)}function be(F){te.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),te.copy(F))}function ne(F){fe.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),fe.copy(F))}function re(F,ee){let ue=l.get(ee);ue===void 0&&(ue=new WeakMap,l.set(ee,ue));let me=ue.get(F);me===void 0&&(me=n.getUniformBlockIndex(ee,F.name),n.uniformBlockBinding(ee,me,me),ue.set(F,me))}function _e(F,ee,ue){let Se=l.get(ee).get(F);c[Se]!==ue&&(n.bindBufferBase(n.UNIFORM_BUFFER,Se,ue),c[Se]=ue)}function Ne(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},p={},se=null,de={},h={},c={},f=new WeakMap,m=[],_=null,g=!1,x=null,T=null,v=null,b=null,A=null,M=null,d=null,S=new Pe(0,0,0),P=0,C=!1,D=null,U=null,N=null,k=null,$=null,te.set(0,0,n.canvas.width,n.canvas.height),fe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ge,disable:qe,bindFramebuffer:Ut,getBoundFramebuffer:We,drawBuffers:Et,useProgram:kt,setBlending:Zt,setMaterial:pi,setFlipSided:Ht,setCullFace:ot,setLineWidth:Pn,setPolygonOffset:hi,setScissorTest:Jn,activeTexture:ei,bindTexture:G,unbindTexture:Hn,compressedTexImage2D:Vt,compressedTexImage3D:qt,texImage2D:q,texImage3D:pe,pixelStorei:xe,getParameter:ae,updateUBOMapping:re,uniformBlockBinding:_e,texStorage2D:L,texStorage3D:I,texSubImage2D:ve,texSubImage3D:jt,compressedTexSubImage2D:Xe,compressedTexSubImage3D:Qe,scissor:be,viewport:ne,reset:Ne}}function PN(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Be,u=new WeakMap,p=new Set,h,f=new WeakMap,m=new Set,_=new FinalizationRegistry(L=>m.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,I){return g?new OffscreenCanvas(L,I):Ia("canvas")}function T(L,I,q){let pe=1,ae=Qe(L);if((ae.width>q||ae.height>q)&&(pe=q/Math.max(ae.width,ae.height)),pe<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let xe=Math.floor(pe*ae.width),be=Math.floor(pe*ae.height);h===void 0&&(h=x(xe,be));let ne=I?x(xe,be):h;return ne.width=xe,ne.height=be,ne.getContext("2d").drawImage(L,0,0,xe,be),$e("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+xe+"x"+be+")."),ne}else return"data"in L&&$e("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),L;return L}function v(L){return L.type===Mi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function b(L){n.generateMipmap(L)}function A(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(L,I,q,pe,ae,xe=!1){if(L!==null){if(n[L]!==void 0)return n[L];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let be;pe&&(be=e.get("EXT_texture_norm16"),be||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=I;if(I===n.RED&&(q===n.FLOAT&&(ne=n.R32F),q===n.HALF_FLOAT&&(ne=n.R16F),q===n.UNSIGNED_BYTE&&(ne=n.R8),q===n.UNSIGNED_SHORT&&be&&(ne=be.R16_EXT),q===n.SHORT&&be&&(ne=be.R16_SNORM_EXT)),I===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(ne=n.R8UI),q===n.UNSIGNED_SHORT&&(ne=n.R16UI),q===n.UNSIGNED_INT&&(ne=n.R32UI),q===n.BYTE&&(ne=n.R8I),q===n.SHORT&&(ne=n.R16I),q===n.INT&&(ne=n.R32I)),I===n.RG&&(q===n.FLOAT&&(ne=n.RG32F),q===n.HALF_FLOAT&&(ne=n.RG16F),q===n.UNSIGNED_BYTE&&(ne=n.RG8),q===n.UNSIGNED_SHORT&&be&&(ne=be.RG16_EXT),q===n.SHORT&&be&&(ne=be.RG16_SNORM_EXT)),I===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(ne=n.RG8UI),q===n.UNSIGNED_SHORT&&(ne=n.RG16UI),q===n.UNSIGNED_INT&&(ne=n.RG32UI),q===n.BYTE&&(ne=n.RG8I),q===n.SHORT&&(ne=n.RG16I),q===n.INT&&(ne=n.RG32I)),I===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(ne=n.RGB8UI),q===n.UNSIGNED_SHORT&&(ne=n.RGB16UI),q===n.UNSIGNED_INT&&(ne=n.RGB32UI),q===n.BYTE&&(ne=n.RGB8I),q===n.SHORT&&(ne=n.RGB16I),q===n.INT&&(ne=n.RGB32I)),I===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(ne=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(ne=n.RGBA16UI),q===n.UNSIGNED_INT&&(ne=n.RGBA32UI),q===n.BYTE&&(ne=n.RGBA8I),q===n.SHORT&&(ne=n.RGBA16I),q===n.INT&&(ne=n.RGBA32I)),I===n.RGB&&(q===n.UNSIGNED_SHORT&&be&&(ne=be.RGB16_EXT),q===n.SHORT&&be&&(ne=be.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(ne=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(ne=n.R11F_G11F_B10F)),I===n.RGBA){let re=xe?qc:tt.getTransfer(ae);q===n.FLOAT&&(ne=n.RGBA32F),q===n.HALF_FLOAT&&(ne=n.RGBA16F),q===n.UNSIGNED_BYTE&&(ne=re===zt?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&be&&(ne=be.RGBA16_EXT),q===n.SHORT&&be&&(ne=be.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(ne=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(ne=n.RGB5_A1)}return(ne===n.R16F||ne===n.R32F||ne===n.RG16F||ne===n.RG32F||ne===n.RGBA16F||ne===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function d(L,I){let q;return L?I===null||I===xr||I===Fo?q=n.DEPTH24_STENCIL8:I===Mi?q=n.DEPTH32F_STENCIL8:I===Va&&(q=n.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===xr||I===Fo?q=n.DEPTH_COMPONENT24:I===Mi?q=n.DEPTH_COMPONENT32F:I===Va&&(q=n.DEPTH_COMPONENT16),q}function S(L,I){return v(L)===!0||L.isFramebufferTexture&&L.minFilter!==Yt&&L.minFilter!==Fn?Math.log2(Math.max(I.width,I.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?I.mipmaps.length:1}function P(L){let I=new WeakRef(L);i.get(L).__ref=I,m.add(I),_.register(L,I,I)}function C(L){let I=i.get(L).__ref;I!==void 0&&(m.delete(I),_.unregister(I))}function D(L){N(L.target)}function U(L){k(L.target)}function N(L){L.removeEventListener("dispose",D),C(L),Z(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&p.delete(L)}function k(L){L.removeEventListener("dispose",U),C(L),Q(L)}function $(){for(let L of m){let I=L.deref();I!==void 0&&(I.isRenderTarget===!0?k(I):N(I))}m.clear(),p.clear()}function Z(L){let I=i.get(L);if(I.__webglInit===void 0)return;let q=L.source,pe=f.get(q);if(pe){let ae=pe[I.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&W(L),Object.keys(pe).length===0&&f.delete(q)}i.remove(L)}function W(L){let I=i.get(L);n.deleteTexture(I.__webglTexture);let q=L.source,pe=f.get(q);delete pe[I.__cacheKey],o.memory.textures--}function Q(L){let I=i.get(L);I.__depthDisposeCallback&&I.__depthDisposeCallback();let q=L.depthTexture;if(q&&q.renderTarget===L&&N(q),L.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(I.__webglFramebuffer[ae]))for(let xe=0;xe<I.__webglFramebuffer[ae].length;xe++)n.deleteFramebuffer(I.__webglFramebuffer[ae][xe]);else n.deleteFramebuffer(I.__webglFramebuffer[ae]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[ae])}else{if(Array.isArray(I.__webglFramebuffer))for(let ae=0;ae<I.__webglFramebuffer.length;ae++)n.deleteFramebuffer(I.__webglFramebuffer[ae]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let ae=0;ae<I.__webglColorRenderbuffer.length;ae++)I.__webglColorRenderbuffer[ae]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[ae]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let pe=L.textures;for(let ae=0,xe=pe.length;ae<xe;ae++){let be=i.get(pe[ae]);be.__webglTexture&&(n.deleteTexture(be.__webglTexture),o.memory.textures--),i.remove(pe[ae])}i.remove(L)}let j=0;function se(){j=0}function de(){return j}function Me(L){j=L}function Le(){let L=j;return L>=r.maxTextures&&$e("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+r.maxTextures),j+=1,L}function te(L){let I=[];return I.push(L.wrapS),I.push(L.wrapT),I.push(L.wrapR||0),I.push(L.magFilter),I.push(L.minFilter),I.push(L.anisotropy),I.push(L.internalFormat),I.push(L.format),I.push(L.type),I.push(L.generateMipmaps),I.push(L.mipmapsAutoUpdate),I.push(L.premultiplyAlpha),I.push(L.flipY),I.push(L.unpackAlignment),I.push(L.colorSpace),I.join()}function fe(L,I){let q=i.get(L);if(L.isVideoTexture&&jt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&q.__version!==L.version){let pe=L.image;if(pe===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{Zt(q,L,I);return}}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+I)}function we(L,I){let q=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){Zt(q,L,I);return}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+I)}function Ve(L,I){let q=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){Zt(q,L,I);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+I)}function ge(L,I){let q=i.get(L);if(L.version>0&&q.__version!==L.version){pi(q,L,I);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+I)}let qe={[pr]:n.REPEAT,[yi]:n.CLAMP_TO_EDGE,[wa]:n.MIRRORED_REPEAT},Ut={[Yt]:n.NEAREST,[Ha]:n.NEAREST_MIPMAP_NEAREST,[Sl]:n.NEAREST_MIPMAP_LINEAR,[Fn]:n.LINEAR,[dh]:n.LINEAR_MIPMAP_NEAREST,[Yr]:n.LINEAR_MIPMAP_LINEAR},We={[gE]:n.NEVER,[jm]:n.ALWAYS,[xE]:n.LESS,[Wm]:n.LEQUAL,[yE]:n.EQUAL,[qm]:n.GEQUAL,[_E]:n.GREATER,[vE]:n.NOTEQUAL};function Et(L,I){let q=I.magFilter,pe=I.minFilter;if(I.type===Mi&&I.format!==zr&&I.format!==Zr&&e.has("OES_texture_float_linear")===!1&&((q!==Yt||pe!==Yt&&pe!==Ha)&&Xi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Yt,pe=pe!==Yt&&pe!==Fn&&I.mipmaps.length>0?Ha:Yt),n.texParameteri(L,n.TEXTURE_WRAP_S,qe[I.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,qe[I.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,qe[I.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,Ut[q]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,Ut[pe]),I.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,We[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Yt||I.minFilter!==Sl&&I.minFilter!==Yr||I.type===Mi&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let ae=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,r.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function kt(L,I){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,I.addEventListener("dispose",D),P(I));let pe=I.source,ae=f.get(pe);ae===void 0&&(ae={},f.set(pe,ae));let xe=te(I);if(xe!==L.__cacheKey){ae[xe]===void 0&&(ae[xe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ae[xe].usedTimes++;let be=ae[L.__cacheKey];be!==void 0&&(ae[L.__cacheKey].usedTimes--,be.usedTimes===0&&W(I)),L.__cacheKey=xe,L.__webglTexture=ae[xe].texture}return q}function mt(L,I,q){return Math.floor(Math.floor(L/q)/I)}function vn(L,I,q,pe){let xe=L.updateRanges;if(xe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,q,pe,I.data);else{xe.sort((Ne,F)=>Ne.start-F.start);let be=0;for(let Ne=1;Ne<xe.length;Ne++){let F=xe[be],ee=xe[Ne],ue=F.start+F.count,me=mt(ee.start,I.width,4),Se=mt(F.start,I.width,4);ee.start<=ue+1&&me===Se&&mt(ee.start+ee.count-1,I.width,4)===me?F.count=Math.max(F.count,ee.start+ee.count-F.start):(++be,xe[be]=ee)}xe.length=be+1;let ne=t.getParameter(n.UNPACK_ROW_LENGTH),re=t.getParameter(n.UNPACK_SKIP_PIXELS),_e=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let Ne=0,F=xe.length;Ne<F;Ne++){let ee=xe[Ne],ue=Math.floor(ee.start/4),me=Math.ceil(ee.count/4),Se=ue%I.width,Ae=Math.floor(ue/I.width),H=me,B=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ae),t.texSubImage2D(n.TEXTURE_2D,0,Se,Ae,H,B,q,pe,I.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ne),t.pixelStorei(n.UNPACK_SKIP_PIXELS,re),t.pixelStorei(n.UNPACK_SKIP_ROWS,_e)}}function Zt(L,I,q){let pe=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(pe=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(pe=n.TEXTURE_3D);let ae=kt(L,I),xe=I.source;t.bindTexture(pe,L.__webglTexture,n.TEXTURE0+q);let be=i.get(xe);if(xe.version!==be.__version||ae===!0){if(t.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let B=tt.getPrimaries(tt.workingColorSpace),ce=I.colorSpace===ws?null:tt.getPrimaries(I.colorSpace),le=I.colorSpace===ws||B===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,le)}t.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment);let re=T(I.image,!1,r.maxTextureSize);re=Xe(I,re);let _e=s.convert(I.format,I.colorSpace),Ne=s.convert(I.type),F=M(I.internalFormat,_e,Ne,I.normalized,I.colorSpace,I.isVideoTexture);Et(pe,I);let ee,ue=I.mipmaps,me=I.isVideoTexture!==!0,Se=be.__version===void 0||ae===!0,Ae=xe.dataReady,H=S(I,re);if(I.isDepthTexture)F=d(I.format===Zr,I.type),Se&&(me?t.texStorage2D(n.TEXTURE_2D,1,F,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,F,re.width,re.height,0,_e,Ne,null));else if(I.isDataTexture)if(ue.length>0){me&&Se&&t.texStorage2D(n.TEXTURE_2D,H,F,ue[0].width,ue[0].height);for(let B=0,ce=ue.length;B<ce;B++)ee=ue[B],me?Ae&&t.texSubImage2D(n.TEXTURE_2D,B,0,0,ee.width,ee.height,_e,Ne,ee.data):t.texImage2D(n.TEXTURE_2D,B,F,ee.width,ee.height,0,_e,Ne,ee.data);I.generateMipmaps=!1}else me?(Se&&t.texStorage2D(n.TEXTURE_2D,H,F,re.width,re.height),Ae&&vn(I,re,_e,Ne)):t.texImage2D(n.TEXTURE_2D,0,F,re.width,re.height,0,_e,Ne,re.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){me&&Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,H,F,ue[0].width,ue[0].height,re.depth);for(let B=0,ce=ue.length;B<ce;B++)if(ee=ue[B],I.format!==Ki)if(_e!==null)if(me){if(Ae)if(I.layerUpdates.size>0){let le=ng(ee.width,ee.height,I.format,I.type);for(let ie of I.layerUpdates){let Ue=ee.data.subarray(ie*le/ee.data.BYTES_PER_ELEMENT,(ie+1)*le/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,B,0,0,ie,ee.width,ee.height,1,_e,Ue)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,B,0,0,0,ee.width,ee.height,re.depth,_e,ee.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,B,F,ee.width,ee.height,re.depth,0,ee.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?Ae&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,B,0,0,0,ee.width,ee.height,re.depth,_e,Ne,ee.data):t.texImage3D(n.TEXTURE_2D_ARRAY,B,F,ee.width,ee.height,re.depth,0,_e,Ne,ee.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{me&&Se&&t.texStorage2D(n.TEXTURE_2D,H,F,ue[0].width,ue[0].height);for(let B=0,ce=ue.length;B<ce;B++)ee=ue[B],I.format!==Ki?_e!==null?me?Ae&&t.compressedTexSubImage2D(n.TEXTURE_2D,B,0,0,ee.width,ee.height,_e,ee.data):t.compressedTexImage2D(n.TEXTURE_2D,B,F,ee.width,ee.height,0,ee.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?Ae&&t.texSubImage2D(n.TEXTURE_2D,B,0,0,ee.width,ee.height,_e,Ne,ee.data):t.texImage2D(n.TEXTURE_2D,B,F,ee.width,ee.height,0,_e,Ne,ee.data)}else if(I.isDataArrayTexture)if(me){if(Se&&t.texStorage3D(n.TEXTURE_2D_ARRAY,H,F,re.width,re.height,re.depth),Ae)if(I.layerUpdates.size>0){let B=ng(re.width,re.height,I.format,I.type);for(let ce of I.layerUpdates){let le=re.data.subarray(ce*B/re.data.BYTES_PER_ELEMENT,(ce+1)*B/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ce,re.width,re.height,1,_e,Ne,le)}I.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,_e,Ne,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,F,re.width,re.height,re.depth,0,_e,Ne,re.data);else if(I.isData3DTexture)me?(Se&&t.texStorage3D(n.TEXTURE_3D,H,F,re.width,re.height,re.depth),Ae&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,_e,Ne,re.data)):t.texImage3D(n.TEXTURE_3D,0,F,re.width,re.height,re.depth,0,_e,Ne,re.data);else if(I.isFramebufferTexture){if(Se)if(me)t.texStorage2D(n.TEXTURE_2D,H,F,re.width,re.height);else{let B=re.width,ce=re.height;for(let le=0;le<H;le++)t.texImage2D(n.TEXTURE_2D,le,F,B,ce,0,_e,Ne,null),B>>=1,ce>>=1}}else if(I.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let B=n.canvas;if(B.getAttribute("content")!=="drawable"&&B.setAttribute("content","drawable"),re.hasAttribute("drawable")||re.setAttribute("drawable",""),re.parentNode!==B){B.appendChild(re),p.add(I),B.onpaint=Ue=>{let bt=Ue.changedElements;for(let cn of p)bt.includes(cn.image)&&(cn.needsUpdate=!0)},B.requestPaint();return}let ce;try{ce=B.getElementImageDefaultSize(re)}catch(Ue){if(Ue.name!=="InvalidStateError")throw Ue;B.requestPaint();return}let le=Math.ceil(ce.width),ie=Math.ceil(ce.height);if(le===0||ie===0)return;(Se||L.__width!==le||L.__height!==ie)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,le,ie,0,n.RGBA,n.UNSIGNED_BYTE,null),L.__width=le,L.__height=ie),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,re,{width:le,height:ie}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ue.length>0){if(me&&Se){let B=Qe(ue[0]);t.texStorage2D(n.TEXTURE_2D,H,F,B.width,B.height)}for(let B=0,ce=ue.length;B<ce;B++)ee=ue[B],me?Ae&&t.texSubImage2D(n.TEXTURE_2D,B,0,0,_e,Ne,ee):t.texImage2D(n.TEXTURE_2D,B,F,_e,Ne,ee);I.generateMipmaps=!1}else if(me){if(Se){let B=Qe(re);t.texStorage2D(n.TEXTURE_2D,H,F,B.width,B.height)}Ae&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,Ne,re)}else t.texImage2D(n.TEXTURE_2D,0,F,_e,Ne,re);v(I)&&I.mipmapsAutoUpdate===!0&&b(pe),be.__version=xe.version,I.onUpdate&&I.onUpdate(I)}L.__version=I.version}function pi(L,I,q){if(I.image.length!==6)return;let pe=kt(L,I),ae=I.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+q);let xe=i.get(ae);if(ae.version!==xe.__version||pe===!0){t.activeTexture(n.TEXTURE0+q);let be=tt.getPrimaries(tt.workingColorSpace),ne=I.colorSpace===ws?null:tt.getPrimaries(I.colorSpace),re=I.colorSpace===ws||be===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let _e=I.isCompressedTexture||I.image[0].isCompressedTexture,Ne=I.image[0]&&I.image[0].isDataTexture,F=[];for(let ie=0;ie<6;ie++)!_e&&!Ne?F[ie]=T(I.image[ie],!0,r.maxCubemapSize):F[ie]=Ne?I.image[ie].image:I.image[ie],F[ie]=Xe(I,F[ie]);let ee=F[0],ue=s.convert(I.format,I.colorSpace),me=s.convert(I.type),Se=M(I.internalFormat,ue,me,I.normalized,I.colorSpace),Ae=I.isVideoTexture!==!0,H=xe.__version===void 0||pe===!0,B=ae.dataReady,ce=S(I,ee);Et(n.TEXTURE_CUBE_MAP,I);let le;if(I.isDepthTexture){if(Se=d(I.format===Zr,I.type),H)if(Ae)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Se,ee.width,ee.height);else for(let ie=0;ie<6;ie++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Se,ee.width,ee.height,0,ue,me,null)}else if(_e){Ae&&H&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ce,Se,ee.width,ee.height);for(let ie=0;ie<6;ie++){le=F[ie].mipmaps;for(let Ue=0;Ue<le.length;Ue++){let bt=le[Ue];I.format!==Ki?ue!==null?Ae?B&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue,0,0,bt.width,bt.height,ue,bt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue,Se,bt.width,bt.height,0,bt.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue,0,0,bt.width,bt.height,ue,me,bt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue,Se,bt.width,bt.height,0,ue,me,bt.data)}}}else{if(le=I.mipmaps,Ae&&H){le.length>0&&ce++;let ie=Qe(F[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ce,Se,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(Ne){Ae?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,F[ie].width,F[ie].height,ue,me,F[ie].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Se,F[ie].width,F[ie].height,0,ue,me,F[ie].data);for(let Ue=0;Ue<le.length;Ue++){let cn=le[Ue].image[ie].image;Ae?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue+1,0,0,cn.width,cn.height,ue,me,cn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue+1,Se,cn.width,cn.height,0,ue,me,cn.data)}}else{Ae?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ue,me,F[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,Se,ue,me,F[ie]);for(let Ue=0;Ue<le.length;Ue++){let bt=le[Ue];Ae?B&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue+1,0,0,ue,me,bt.image[ie]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ue+1,Se,ue,me,bt.image[ie])}}}v(I)&&I.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),xe.__version=ae.version,I.onUpdate&&I.onUpdate(I)}L.__version=I.version}function Ht(L,I,q,pe,ae,xe){let be=s.convert(q.format,q.colorSpace),ne=s.convert(q.type),re=M(q.internalFormat,be,ne,q.normalized,q.colorSpace),_e=i.get(I),Ne=i.get(q);if(Ne.__renderTarget=I,!_e.__hasExternalTextures){let F=Math.max(1,I.width>>xe),ee=Math.max(1,I.height>>xe);ae===n.TEXTURE_3D||ae===n.TEXTURE_2D_ARRAY?t.texImage3D(ae,xe,re,F,ee,I.depth,0,be,ne,null):t.texImage2D(ae,xe,re,F,ee,0,be,ne,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),ve(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pe,ae,Ne.__webglTexture,0,qt(I)):(ae===n.TEXTURE_2D||ae>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,pe,ae,Ne.__webglTexture,xe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ot(L,I,q){if(n.bindRenderbuffer(n.RENDERBUFFER,L),I.depthBuffer){let pe=I.depthTexture,ae=pe&&pe.isDepthTexture?pe.type:null,xe=d(I.stencilBuffer,ae),be=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ve(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qt(I),xe,I.width,I.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,qt(I),xe,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,xe,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,be,n.RENDERBUFFER,L)}else{let pe=I.textures;for(let ae=0;ae<pe.length;ae++){let xe=pe[ae],be=s.convert(xe.format,xe.colorSpace),ne=s.convert(xe.type),re=M(xe.internalFormat,be,ne,xe.normalized,xe.colorSpace);ve(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qt(I),re,I.width,I.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,qt(I),re,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,re,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pn(L,I,q){let pe=I.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=i.get(I.depthTexture);ae.__renderTarget=I;let xe=pe?I.depthTexture.image[0]:I.depthTexture.image;(!ae.__webglTexture||xe.width!==I.width||xe.height!==I.height)&&(xe.width=I.width,xe.height=I.height,I.depthTexture.needsUpdate=!0),pe?ge(I.depthTexture,0):fe(I.depthTexture,0);let be=ae.__webglTexture,ne=qt(I),re=pe?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,_e=I.depthTexture.format===Zr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(I.depthTexture.format===zr)ve(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,re,be,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,_e,re,be,0);else if(I.depthTexture.format===Zr)ve(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,re,be,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,_e,re,be,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function hi(L){let I=i.get(L),q=L.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==L.depthTexture){let pe=L.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),pe){let ae=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,pe.removeEventListener("dispose",ae)};pe.addEventListener("dispose",ae),I.__depthDisposeCallback=ae}I.__boundDepthTexture=pe}if(L.depthTexture&&!I.__autoAllocateDepthBuffer)if(q)for(let pe=0;pe<6;pe++)Pn(I.__webglFramebuffer[pe],L,pe);else L.texture.mipmaps.length>0?Pn(I.__webglFramebuffer[0],L,0):Pn(I.__webglFramebuffer,L,0);else if(q){I.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[pe]),I.__webglDepthbuffer[pe]===void 0)I.__webglDepthbuffer[pe]=n.createRenderbuffer(),ot(I.__webglDepthbuffer[pe],L,!1);else{let ae=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=I.__webglDepthbuffer[pe];n.bindRenderbuffer(n.RENDERBUFFER,xe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,xe)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),ot(I.__webglDepthbuffer,L,!1);else{let ae=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xe=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,xe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,xe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Jn(L,I,q){let pe=i.get(L);I!==void 0&&Ht(pe.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&hi(L)}function ei(L){let I=L.texture,q=i.get(L),pe=i.get(I);L.addEventListener("dispose",U),P(L);let ae=L.textures,xe=L.isWebGLCubeRenderTarget===!0,be=ae.length>1;if(be||(pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture()),pe.__version=I.version,o.memory.textures++),xe){q.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(I.mipmaps.length>0){q.__webglFramebuffer[ne]=[];for(let re=0;re<I.mipmaps.length;re++)q.__webglFramebuffer[ne][re]=n.createFramebuffer()}else q.__webglFramebuffer[ne]=n.createFramebuffer()}else{if(I.mipmaps.length>0){q.__webglFramebuffer=[];for(let ne=0;ne<I.mipmaps.length;ne++)q.__webglFramebuffer[ne]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(be)for(let ne=0,re=ae.length;ne<re;ne++){let _e=i.get(ae[ne]);_e.__webglTexture===void 0&&(_e.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&ve(L)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ne=0;ne<ae.length;ne++){let re=ae[ne];q.__webglColorRenderbuffer[ne]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[ne]);let _e=s.convert(re.format,re.colorSpace),Ne=s.convert(re.type),F=M(re.internalFormat,_e,Ne,re.normalized,re.colorSpace,L.isXRRenderTarget===!0),ee=qt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,F,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,q.__webglColorRenderbuffer[ne])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),ot(q.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(xe){t.bindTexture(n.TEXTURE_CUBE_MAP,pe.__webglTexture),Et(n.TEXTURE_CUBE_MAP,I);for(let ne=0;ne<6;ne++)if(I.mipmaps.length>0)for(let re=0;re<I.mipmaps.length;re++)Ht(q.__webglFramebuffer[ne][re],L,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,re);else Ht(q.__webglFramebuffer[ne],L,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);v(I)?b(n.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),t.unbindTexture()}else if(be){for(let ne=0,re=ae.length;ne<re;ne++){let _e=ae[ne],Ne=i.get(_e),F=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(F=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(F,Ne.__webglTexture),Et(F,_e),Ht(q.__webglFramebuffer,L,_e,n.COLOR_ATTACHMENT0+ne,F,0),v(_e)&&b(F)}t.unbindTexture()}else{let ne=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ne=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,pe.__webglTexture),Et(ne,I),I.mipmaps.length>0)for(let re=0;re<I.mipmaps.length;re++)Ht(q.__webglFramebuffer[re],L,I,n.COLOR_ATTACHMENT0,ne,re);else Ht(q.__webglFramebuffer,L,I,n.COLOR_ATTACHMENT0,ne,0);v(I)?b(ne):I.mipmaps.length>0&&n.texParameteri(ne,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&hi(L)}function G(L){let I=L.textures;for(let q=0,pe=I.length;q<pe;q++){let ae=I[q];if(v(ae)&&ae.mipmapsAutoUpdate===!0){let xe=A(L),be=i.get(ae).__webglTexture;t.bindTexture(xe,be),b(xe),t.unbindTexture()}}}let Hn=[];function Vt(L){if(L.samples>0){if(ve(L)===!1){let I=L.textures,q=L.width,pe=L.height,ae=n.COLOR_BUFFER_BIT,xe=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,be=i.get(L),ne=I.length>1;if(ne)for(let _e=0;_e<I.length;_e++)t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let _e=0;_e<I.length;_e++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ae|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ae|=n.STENCIL_BUFFER_BIT)),ne){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,be.__webglColorRenderbuffer[_e]);let Ne=i.get(I[_e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ne,0)}n.blitFramebuffer(0,0,q,pe,0,0,q,pe,ae,n.NEAREST),c===!0&&(Hn.length=0,Hn.push(n.COLOR_ATTACHMENT0+_e),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Hn.push(xe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Hn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ne)for(let _e=0;_e<I.length;_e++){t.bindFramebuffer(n.FRAMEBUFFER,be.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,be.__webglColorRenderbuffer[_e]);let Ne=i.get(I[_e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,be.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,Ne,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){let I=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function qt(L){return Math.min(r.maxSamples,L.samples)}function ve(L){let I=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function jt(L){let I=o.render.frame;u.get(L)!==I&&(u.set(L,I),L.update())}function Xe(L,I){let q=L.colorSpace,pe=L.format,ae=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==_i&&q!==ws&&(tt.getTransfer(q)===zt?(pe!==Ki||ae!==Pi)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",q)),I}function Qe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=Le,this.resetTextureUnits=se,this.getTextureUnits=de,this.setTextureUnits=Me,this.setTexture2D=fe,this.setTexture2DArray=we,this.setTexture3D=Ve,this.setTextureCube=ge,this.rebindTextures=Jn,this.setupRenderTarget=ei,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Vt,this.setupDepthRenderbuffer=hi,this.setupFrameBufferTexture=Ht,this.useMultisampledRTT=ve,this.dispose=$}function LN(n,e){function t(i,r=ws){let s,o=tt.getTransfer(r);if(i===Pi)return n.UNSIGNED_BYTE;if(i===gh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===xh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===zm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Gm)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===km)return n.BYTE;if(i===Bm)return n.SHORT;if(i===Va)return n.UNSIGNED_SHORT;if(i===mh)return n.INT;if(i===xr)return n.UNSIGNED_INT;if(i===Mi)return n.FLOAT;if(i===yr)return n.HALF_FLOAT;if(i===Hm)return n.ALPHA;if(i===Vm)return n.RGB;if(i===Ki)return n.RGBA;if(i===zr)return n.DEPTH_COMPONENT;if(i===Zr)return n.DEPTH_STENCIL;if(i===yh)return n.RED;if(i===_h)return n.RED_INTEGER;if(i===eo)return n.RG;if(i===vh)return n.RG_INTEGER;if(i===bh)return n.RGBA_INTEGER;if(i===Tl||i===El||i===wl||i===Al)if(o===zt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Tl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===El)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Al)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Tl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===El)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Al)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Mh||i===Sh||i===Th||i===Eh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Mh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Th)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Eh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===wh||i===Ah||i===Ih||i===Rh||i===Ch||i===Il||i===Ph)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===wh||i===Ah)return o===zt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ih)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Rh)return s.COMPRESSED_R11_EAC;if(i===Ch)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Il)return s.COMPRESSED_RG11_EAC;if(i===Ph)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Lh||i===Dh||i===Oh||i===Nh||i===Fh||i===Uh||i===kh||i===Bh||i===zh||i===Gh||i===Hh||i===Vh||i===$h||i===Wh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Lh)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Dh)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Oh)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Nh)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Fh)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Uh)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===kh)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bh)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===zh)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Gh)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hh)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Vh)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$h)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wh)return o===zt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===qh||i===jh||i===Xh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===qh)return o===zt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===jh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Kh||i===Yh||i===Rl||i===Zh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Kh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Yh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Rl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var DN=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ON=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,hg=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new sl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new $r({vertexShader:DN,fragmentShader:ON,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ye(new wo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fg=class extends hr{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,p=null,h=null,f=null,m=null,_=typeof XRWebGLBinding<"u",g=new hg,x={},T=t.getContextAttributes(),v=null,b=null,A=[],M=[],d=new Be,S=null,P=null,C=new Sn;C.viewport=new ut;let D=new Sn;D.viewport=new ut;let U=[C,D],N=new fh,k=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let fe=A[te];return fe===void 0&&(fe=new La,A[te]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(te){let fe=A[te];return fe===void 0&&(fe=new La,A[te]=fe),fe.getGripSpace()},this.getHand=function(te){let fe=A[te];return fe===void 0&&(fe=new La,A[te]=fe),fe.getHandSpace()};function Z(te){let fe=M.indexOf(te.inputSource);if(fe===-1)return;let we=A[fe];we!==void 0&&(we.update(te.inputSource,te.frame,l||o),we.dispatchEvent({type:te.type,data:te.inputSource}))}function W(){r.removeEventListener("select",Z),r.removeEventListener("selectstart",Z),r.removeEventListener("selectend",Z),r.removeEventListener("squeeze",Z),r.removeEventListener("squeezestart",Z),r.removeEventListener("squeezeend",Z),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",Q);for(let te=0;te<A.length;te++){let fe=M[te];fe!==null&&(M[te]=null,A[te].disconnect(fe))}k=null,$=null,g.reset();for(let te in x)delete x[te];if(e.setRenderTarget(v),f=null,h=null,p=null,r=null,b=null,Le.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(d.width,d.height,!1),P!==null){let te=P.camera;te.fov=P.fov,te.zoom=P.zoom,te.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){s=te,i.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,i.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(te){l=te},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(r,t)),p},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(te){if(r=te,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",Z),r.addEventListener("selectstart",Z),r.addEventListener("selectend",Z),r.addEventListener("squeeze",Z),r.addEventListener("squeezestart",Z),r.addEventListener("squeezeend",Z),r.addEventListener("end",W),r.addEventListener("inputsourceschange",Q),T.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(d),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let we=null,Ve=null,ge=null;T.depth&&(ge=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,we=T.stencil?Zr:zr,Ve=T.stencil?Fo:xr);let qe={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:s};p=this.getBinding(),h=p.createProjectionLayer(qe),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new zi(h.textureWidth,h.textureHeight,{format:Ki,type:Pi,depthTexture:new _s(h.textureWidth,h.textureHeight,Ve,void 0,void 0,void 0,void 0,void 0,void 0,we),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let we={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,we),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new zi(f.framebufferWidth,f.framebufferHeight,{format:Ki,type:Pi,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Le.setContext(r),Le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(te){for(let fe=0;fe<te.removed.length;fe++){let we=te.removed[fe],Ve=M.indexOf(we);Ve>=0&&(M[Ve]=null,A[Ve].disconnect(we))}for(let fe=0;fe<te.added.length;fe++){let we=te.added[fe],Ve=M.indexOf(we);if(Ve===-1){for(let qe=0;qe<A.length;qe++)if(qe>=M.length){M.push(we),Ve=qe;break}else if(M[qe]===null){M[qe]=we,Ve=qe;break}if(Ve===-1)break}let ge=A[Ve];ge&&ge.connect(we)}}function j(te,fe){fe===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(fe.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(r===null)return;let fe=te.near,we=te.far;g.texture!==null&&(g.depthNear>0&&(fe=g.depthNear),g.depthFar>0&&(we=g.depthFar)),N.near=D.near=C.near=fe,N.far=D.far=C.far=we,(k!==N.near||$!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),k=N.near,$=N.far),N.layers.mask=te.layers.mask|6,C.layers.mask=N.layers.mask&-5,D.layers.mask=N.layers.mask&-3;let Ve=te.parent,ge=N.cameras;j(N,Ve);for(let qe=0;qe<ge.length;qe++)j(ge[qe],Ve);N.projectionMatrix.copy(C.projectionMatrix),N.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&te.isPerspectiveCamera&&(P={camera:te,fov:te.fov,zoom:te.zoom}),se(te,N,Ve)};function se(te,fe,we){we===null?te.matrix.copy(fe.matrixWorld):(te.matrix.copy(we.matrixWorld),te.matrix.invert(),te.matrix.multiply(fe.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(fe.projectionMatrix),te.projectionMatrixInverse.copy(fe.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=Mo*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(te){c=te,h!==null&&(h.fixedFoveation=te),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=te)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(te){return x[te]};let de=null;function Me(te,fe){if(u=fe.getViewerPose(l||o),m=fe,u!==null){let we=u.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let Ve=!1;we.length!==N.cameras.length&&(N.cameras.length=0,Ve=!0);for(let We=0;We<we.length;We++){let Et=we[We],kt=null;if(f!==null)kt=f.getViewport(Et);else{let vn=p.getViewSubImage(h,Et);kt=vn.viewport,We===0&&(e.setRenderTargetTextures(b,vn.colorTexture,vn.depthStencilTexture),e.setRenderTarget(b))}let mt=U[We];mt===void 0&&(mt=new Sn,mt.layers.enable(We),mt.viewport=new ut,U[We]=mt),mt.matrix.fromArray(Et.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(Et.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(kt.x,kt.y,kt.width,kt.height),We===0&&(N.matrix.copy(mt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ve===!0&&N.cameras.push(mt)}let ge=r.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){p=i.getBinding();let We=p.getDepthInformation(we[0]);We&&We.isValid&&We.texture&&g.init(We,r.renderState)}if(ge&&ge.includes("camera-access")&&_){e.state.unbindTexture(),p=i.getBinding();for(let We=0;We<we.length;We++){let Et=we[We].camera;if(Et){let kt=x[Et];kt||(kt=new sl,x[Et]=kt);let mt=p.getCameraImage(Et);kt.sourceTexture=mt}}}}for(let we=0;we<A.length;we++){let Ve=M[we],ge=A[we];Ve!==null&&ge!==void 0&&ge.update(Ve,fe,l||o)}de&&de(te,fe),fe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:fe}),m=null}let Le=new ew;Le.setAnimationLoop(Me),this.setAnimationLoop=function(te){de=te},this.dispose=function(){}}},NN=new De,uw=new nt;uw.set(-1,0,0,0,1,0,0,0,1);function FN(n,e){function t(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function i(g,x){x.color.getRGB(g.fogColor.value,Qm(n)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function r(g,x,T,v,b){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?s(g,x):x.isMeshLambertMaterial?(s(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(s(g,x),p(g,x)):x.isMeshPhongMaterial?(s(g,x),u(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(s(g,x),h(g,x),x.isMeshPhysicalMaterial&&f(g,x,b)):x.isMeshMatcapMaterial?(s(g,x),m(g,x)):x.isMeshDepthMaterial?s(g,x):x.isMeshDistanceMaterial?(s(g,x),_(g,x)):x.isMeshNormalMaterial?s(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?c(g,x,T,v):x.isSpriteMaterial?l(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function s(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,t(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===bi&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,t(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===bi&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,t(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,t(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let T=e.get(x),v=T.envMap,b=T.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(NN.makeRotationFromEuler(b)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(uw),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function c(g,x,T,v){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*T,g.scale.value=v*.5,x.map&&(g.map.value=x.map,t(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function l(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function u(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function p(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function h(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function f(g,x,T){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===bi&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function _(g,x){let T=e.get(x).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function UN(n,e,t,i){let r={},s={};function o(T,v){let b=v.program;i.uniformBlockBinding(T,b,r[T.id])}function a(T,v){let b=r[T.id];b===void 0&&(m(T),b=c(T),r[T.id]=b,T.addEventListener("dispose",g));let A=v.program;i.updateUBOMapping(T,A);let M=e.render.frame;s[T.id]!==M&&(l(T),s[T.id]=M)}function c(T){let v=n.createBuffer(),b=T.__size,A=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,b,A),n.bindBuffer(n.UNIFORM_BUFFER,null),v}function l(T){let v=r[T.id],b=T.uniforms,A=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let M=0,d=b.length;M<d;M++){let S=b[M];if(Array.isArray(S))for(let P=0,C=S.length;P<C;P++)u(S[P],M,P,A);else u(S,M,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(T,v,b,A){if(h(T,v,b,A)===!0){let M=T.__offset,d=T.value;if(Array.isArray(d)){let S=0;for(let P=0;P<d.length;P++){let C=d[P],D=_(C,!0);p(C,T.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else p(d,T.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,T.__data)}}function p(T,v,b){typeof T=="number"||typeof T=="boolean"?v[b]=T:T.isMatrix3?(v[b]=T.elements[0],v[b+1]=T.elements[1],v[b+2]=T.elements[2],v[b+3]=0,v[b+4]=T.elements[3],v[b+5]=T.elements[4],v[b+6]=T.elements[5],v[b+7]=0,v[b+8]=T.elements[6],v[b+9]=T.elements[7],v[b+10]=T.elements[8],v[b+11]=0):ArrayBuffer.isView(T)?v.set(T.subarray(0,v.length-b),b):T.toArray(v,b)}function h(T,v,b,A){let M=T.value,d=v+"_"+b;if(Array.isArray(M)){A[d]===void 0&&(A[d]=[]);let S=A[d],P=!1;for(let C=0;C<M.length;C++)f(M[C],S,C)===!0&&(P=!0);return P}return f(M,A,d)}function f(T,v,b){if(v[b]===void 0)return typeof T=="number"||typeof T=="boolean"?v[b]=T:ArrayBuffer.isView(T)?v[b]=T.slice():v[b]=T.clone(),!0;{let A=v[b];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return v[b]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(A.equals(T)===!1)return A.copy(T),!0}}return!1}function m(T){let v=T.uniforms,b=0,A=16;for(let d=0,S=v.length;d<S;d++){let P=Array.isArray(v[d])?v[d]:[v[d]];for(let C=0,D=P.length;C<D;C++){let U=P[C],N=Array.isArray(U.value)?U.value:[U.value],k=Array.isArray(v[d])||Array.isArray(U.value),$=b;for(let W=0,Q=N.length;W<Q;W++){let j=N[W],se=_(j,k),de=b%A,Me=de%se.boundary,Le=de+Me;b+=Me,Le!==0&&A-Le<se.storage&&(b+=A-Le),W===0&&($=b),b+=se.storage}let Z=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new Z((b-$)/Float32Array.BYTES_PER_ELEMENT),U.__offset=$}}let M=b%A;return M>0&&(b+=A-M),T.__size=b,T.__cache={},this}function _(T,v){let b={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(b.boundary=4,b.storage=4):T.isVector2?(b.boundary=8,b.storage=8):T.isVector3||T.isColor?(b.boundary=16,b.storage=12):T.isVector4?(b.boundary=16,b.storage=16):T.isMatrix3?(b.boundary=16,b.storage=48):T.isMatrix4?(b.boundary=16,b.storage=64):T.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(b.boundary=16,b.storage=T.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",T),v===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(T){let v=T.target;v.removeEventListener("dispose",g),n.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function x(){for(let T in r)n.deleteBuffer(r[T]);r={},s={}}return{bind:o,update:a,dispose:x}}var kN=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qr=null;function BN(){return Qr===null&&(Qr=new Na(kN,16,16,eo,yr),Qr.name="DFG_LUT",Qr.minFilter=Fn,Qr.magFilter=Fn,Qr.wrapS=yi,Qr.wrapT=yi,Qr.generateMipmaps=!1,Qr.needsUpdate=!0),Qr}var sf=class{constructor(e={}){let{canvas:t=bE(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Pi}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let _=f,g=new Set([bh,vh,_h]),x=new Set([Pi,xr,Va,Fo,gh,xh]),T=new Uint32Array(4),v=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,M=null,d=[],S=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,U=null,N=null,k=null,$=null;this._outputColorSpace=ft;let Z=0,W=0,Q=null,j=-1,se=null,de=new ut,Me=new ut,Le=null,te=new Pe(0),fe=0,we=t.width,Ve=t.height,ge=1,qe=null,Ut=null,We=new ut(0,0,we,Ve),Et=new ut(0,0,we,Ve),kt=!1,mt=new js,vn=new Qp,Zt=!1,pi=!1,Ht=new De,ot=new O,Pn=new ut,hi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jn=!1;function ei(){return Q===null?ge:1}let G=i;function Hn(R,z){return t.getContext(R,z)}let Vt,qt,ve,jt,Xe,Qe,L,I,q,pe,ae,xe,be,ne,re,_e,Ne,F,ee,ue,me,Se,Ae;try{let R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ce,!1),t.addEventListener("webglcontextrestored",le,!1),t.addEventListener("webglcontextcreationerror",ie,!1),G===null){let z="webgl2";if(G=Hn(z,R),G===null)throw Hn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}H()}catch(R){throw t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",le,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),Je("WebGLRenderer: "+R.message),R}function H(){Vt=new Y2(G),Vt.init(),me=new LN(G,Vt),qt=new B2(G,Vt,e,me),ve=new CN(G,Vt),qt.reversedDepthBuffer&&h&&ve.buffers.depth.setReversed(!0),N=G.createFramebuffer(),k=G.createFramebuffer(),$=G.createFramebuffer(),jt=new Q2(G),Xe=new gN,Qe=new PN(G,Vt,ve,Xe,qt,me,jt),L=new K2(C),I=new JL(G),Se=new U2(G,I),q=new Z2(G,I,jt,Se),pe=new tO(G,q,I,Se,jt),F=new eO(G,qt,Qe),re=new z2(Xe),ae=new mN(C,L,Vt,qt,Se,re),xe=new FN(C,Xe),be=new yN,ne=new TN(Vt),Ne=new F2(C,L,ve,pe,m,c),_e=new RN(C,pe,qt),Ae=new UN(G,jt,qt,ve),ee=new k2(G,Vt,jt),ue=new J2(G,Vt,jt),jt.programs=ae.programs,C.capabilities=qt,C.extensions=Vt,C.properties=Xe,C.renderLists=be,C.shadowMap=_e,C.state=ve,C.info=jt}_!==Pi&&(P=new iO(_,t.width,t.height,a,r,s));let B=new fg(C,G);this.xr=B,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let R=Vt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Vt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ge},this.setPixelRatio=function(R){R===void 0||R===ge||(ge=R,this.setSize(we,Ve,!1))},this.getSize=function(R){return R.set(we,Ve)},this.setSize=function(R,z,J=!0){if(B.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}we=R,Ve=z,t.width=Math.floor(R*ge),t.height=Math.floor(z*ge),J===!0&&(t.style.width=R+"px",t.style.height=z+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(we*ge,Ve*ge).floor()},this.setDrawingBufferSize=function(R,z,J){we=R,Ve=z,ge=J,t.width=Math.floor(R*J),t.height=Math.floor(z*J),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,R,z)},this.setEffects=function(R){if(_===Pi){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let z=0;z<R.length;z++)if(R[z].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(de)},this.getViewport=function(R){return R.copy(We)},this.setViewport=function(R,z,J,X){R.isVector4?We.set(R.x,R.y,R.z,R.w):We.set(R,z,J,X),ve.viewport(de.copy(We).multiplyScalar(ei()).round())},this.getScissor=function(R){return R.copy(Et)},this.setScissor=function(R,z,J,X){R.isVector4?Et.set(R.x,R.y,R.z,R.w):Et.set(R,z,J,X),ve.scissor(Me.copy(Et).multiplyScalar(ei()).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(R){ve.setScissorTest(kt=R)},this.setOpaqueSort=function(R){qe=R},this.setTransparentSort=function(R){Ut=R},this.getClearColor=function(R){return R.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(R=!0,z=!0,J=!0){let X=0;if(R){let K=!1;if(Q!==null){let Te=Q.texture.format;K=g.has(Te)}if(K){let Te=Q.texture.type,ze=x.has(Te),Ee=Ne.getClearColor(),Ce=Ne.getClearAlpha(),je=Ee.r,et=Ee.g,Mt=Ee.b;ze?(T[0]=je,T[1]=et,T[2]=Mt,T[3]=Ce,G.clearBufferuiv(G.COLOR,0,T)):(v[0]=je,v[1]=et,v[2]=Mt,v[3]=Ce,G.clearBufferiv(G.COLOR,0,v))}else X|=G.COLOR_BUFFER_BIT}z&&(X|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(X|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&G.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),U=R},this.dispose=function(){t.removeEventListener("webglcontextlost",ce,!1),t.removeEventListener("webglcontextrestored",le,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),P!==null&&P.dispose(),Ne.dispose(),be.dispose(),ne.dispose(),Qe.dispose(),Xe.dispose(),L.dispose(),pe.dispose(),q.dispose(),Se.dispose(),Ae.dispose(),ae.dispose(),B.dispose(),B.removeEventListener("sessionstart",Qi),B.removeEventListener("sessionend",$l),is.stop()};function ce(R){R.preventDefault(),jc("WebGLRenderer: Context Lost."),D=!0}function le(){jc("WebGLRenderer: Context Restored."),D=!1;let R=jt.autoReset,z=_e.enabled,J=_e.autoUpdate,X=_e.needsUpdate,K=_e.type;H(),jt.autoReset=R,_e.enabled=z,_e.autoUpdate=J,_e.needsUpdate=X,_e.type=K}function ie(R){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Ue(R){let z=R.target;z.removeEventListener("dispose",Ue),bt(z)}function bt(R){cn(R),Xe.remove(R)}function cn(R){let z=Xe.get(R).programs;z!==void 0&&(z.forEach(function(J){ae.releaseProgram(J)}),(R.isShaderMaterial||R.isNodeMaterial)&&ae.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,J,X,K,Te){z===null&&(z=hi);let ze=K.isMesh&&K.matrixWorld.determinantAffine()<0,Ee=qw(R,z,J,X,K);ve.setMaterial(X,ze);let Ce=J.index,je=1;if(X.wireframe===!0){if(Ce=q.getWireframeAttribute(J),Ce===void 0)return;je=2}let et=J.drawRange,Mt=J.attributes.position,He=et.start*je,yt=(et.start+et.count)*je;Te!==null&&(He=Math.max(He,Te.start*je),yt=Math.min(yt,(Te.start+Te.count)*je)),Ce!==null?(He=Math.max(He,0),yt=Math.min(yt,Ce.count)):Mt!=null&&(He=Math.max(He,0),yt=Math.min(yt,Mt.count));let fn=yt-He;if(fn<0||fn===1/0)return;Se.setup(K,X,Ee,J,Ce);let Xt,$t=ee;if(Ce!==null&&(Xt=I.get(Ce),$t=ue,$t.setIndex(Xt)),K.isMesh)X.wireframe===!0?(ve.setLineWidth(X.wireframeLinewidth*ei()),$t.setMode(G.LINES)):$t.setMode(G.TRIANGLES);else if(K.isLine){let ti=X.linewidth;ti===void 0&&(ti=1),ve.setLineWidth(ti*ei()),K.isLineSegments?$t.setMode(G.LINES):K.isLineLoop?$t.setMode(G.LINE_LOOP):$t.setMode(G.LINE_STRIP)}else K.isPoints?$t.setMode(G.POINTS):K.isSprite&&$t.setMode(G.TRIANGLES);if(K.isBatchedMesh)if(Vt.get("WEBGL_multi_draw"))$t.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let ti=K._multiDrawStarts,Ge=K._multiDrawCounts,fi=K._multiDrawCount,Dt=Ce?I.get(Ce).bytesPerElement:1,io=Xe.get(X).currentProgram.getUniforms();for(let ni=0;ni<fi;ni++)io.setValue(G,"_gl_DrawID",ni),$t.render(ti[ni]/Dt,Ge[ni])}else if(K.isInstancedMesh)$t.renderInstances(He,fn,K.count);else if(J.isInstancedBufferGeometry){let ti=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Ge=Math.min(J.instanceCount,ti);$t.renderInstances(He,fn,Ge)}else $t.render(He,fn)};function Si(R,z,J,X){U!==null&&R.isNodeMaterial&&U.setObject(X,R),Zt===!0&&re.setState(R,J,!1),R.transparent===!0&&R.side===Ci&&R.forceSinglePass===!1?(R.side=bi,R.needsUpdate=!0,ec(R,z,X),R.side=Xr,R.needsUpdate=!0,ec(R,z,X),R.side=Ci):ec(R,z,X)}this.compile=function(R,z,J=null){J===null&&(J=R),U!==null&&U.renderStart(R,z,J),M=ne.get(J),M.init(z),S.push(M),J.traverseVisible(function(K){K.isLight&&K.layers.test(z.layers)&&(M.pushLight(K),K.castShadow&&M.pushShadow(K))}),R!==J&&R.traverseVisible(function(K){K.isLight&&K.layers.test(z.layers)&&(M.pushLight(K),K.castShadow&&M.pushShadow(K))}),M.setupLights(),U!==null&&U.updateLights(M.state.lightsArray),pi=this.localClippingEnabled,Zt=re.init(this.clippingPlanes,pi),Zt===!0&&re.setGlobalState(this.clippingPlanes,z),U!==null&&_e.render(M.state.shadowsArray,J,z);let X=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Te=K.material;if(Te)if(Array.isArray(Te))for(let ze=0;ze<Te.length;ze++){let Ee=Te[ze];Si(Ee,J,z,K),X.add(Ee)}else Si(Te,J,z,K),X.add(Te)}),M=S.pop(),U!==null&&U.renderEnd(),X},this.compileAsync=function(R,z,J=null){let X=this.compile(R,z,J);return new Promise(K=>{function Te(){if(X.forEach(function(ze){let Ce=Xe.get(ze).currentProgram;(Ce===void 0||Ce.isReady())&&X.delete(ze)}),X.size===0){K(R);return}setTimeout(Te,10)}Vt.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Ja=null;function Vl(R){Ja&&Ja(R)}function Qi(){is.stop()}function $l(){is.start()}let is=new ew;is.setAnimationLoop(Vl),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(R){Ja=R,B.setAnimationLoop(R),R===null?is.stop():is.start()},B.addEventListener("sessionstart",Qi),B.addEventListener("sessionend",$l),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(R,z);let J=B.enabled===!0&&B.isPresenting===!0,X=P!==null&&(Q===null||J)&&P.begin(C,Q);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(B.cameraAutoUpdate===!0&&B.updateCamera(z),z=B.getCamera()),R.isScene===!0&&R.onBeforeRender(C,R,z,Q),M=ne.get(R,S.length),M.init(z),M.state.textureUnits=Qe.getTextureUnits(),S.push(M),Ht.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?vn.setFromArrayCamera(z):mt.setFromProjectionMatrix(Ht,ji,z.reversedDepth),pi=this.localClippingEnabled,Zt=re.init(this.clippingPlanes,pi),A=be.get(R,d.length),A.init(),d.push(A),this.info.render.frame++,B.enabled===!0&&B.isPresenting===!0){let ze=C.xr.getDepthSensingMesh();ze!==null&&Qa(ze,z,-1/0,C.sortObjects)}Qa(R,z,0,C.sortObjects),A.finish(),U!==null&&U.updateLights(M.state.lightsArray),C.sortObjects===!0&&A.sort(qe,Ut),Jn=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1,Jn&&Ne.addToRenderList(A,R),this.info.autoReset===!0&&this.info.reset(),Zt===!0&&re.beginShadows();let K=M.state.shadowsArray;if(_e.render(K,R,z),Zt===!0&&re.endShadows(),(X&&P.hasRenderPass())===!1){let ze=A.opaque,Ee=A.transmissive;if(M.setupLights(),z.isArrayCamera){let Ce=z.cameras;if(Ee.length>0)for(let je=0,et=Ce.length;je<et;je++){let Mt=Ce[je];fx(ze,Ee,R,Mt)}Jn&&Ne.render(R);for(let je=0,et=Ce.length;je<et;je++){let Mt=Ce[je];hx(A,R,Mt,Mt.viewport)}}else Ee.length>0&&fx(ze,Ee,R,z),Jn&&Ne.render(R),hx(A,R,z)}Q!==null&&W===0&&(Qe.updateMultisampleRenderTarget(Q),Qe.updateRenderTargetMipmap(Q)),X&&P.end(C),R.isScene===!0&&R.onAfterRender(C,R,z),Se.resetDefaultState(),j=-1,se=null,S.pop(),S.length>0?(M=S[S.length-1],Qe.setTextureUnits(M.state.textureUnits),Zt===!0&&re.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,d.pop(),d.length>0?A=d[d.length-1]:A=null,U!==null&&U.renderEnd()};function Qa(R,z,J,X){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)M.pushLight(R),R.castShadow&&M.pushShadow(R);else if(R.isSprite){let ze=z.isArrayCamera?vn:mt;if(!R.frustumCulled||R.intersectsFrustum(ze)){X&&Pn.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Ht);let Ee=pe.update(R),Ce=R.material;Ce.visible&&A.push(R,Ee,Ce,J,Pn.z,null,z)}}else if(R.isMesh||R.isLine||R.isPoints){let ze=z.isArrayCamera?vn:mt;if(!R.frustumCulled||R.intersectsFrustum(ze)){let Ee=pe.update(R),Ce=R.material;if(X&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Pn.copy(R.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),Pn.copy(Ee.boundingSphere.center)),Pn.applyMatrix4(R.matrixWorld).applyMatrix4(Ht)),Array.isArray(Ce)){let je=Ee.groups;for(let et=0,Mt=je.length;et<Mt;et++){let He=je[et],yt=Ce[He.materialIndex];yt&&yt.visible&&A.push(R,Ee,yt,J,Pn.z,He,z)}}else Ce.visible&&A.push(R,Ee,Ce,J,Pn.z,null,z)}}}let Te=R.children;for(let ze=0,Ee=Te.length;ze<Ee;ze++)Qa(Te[ze],z,J,X)}function hx(R,z,J,X){let{opaque:K,transmissive:Te,transparent:ze}=R;M.setupLightsView(J),Zt===!0&&re.setGlobalState(C.clippingPlanes,J),X&&ve.viewport(de.copy(X)),K.length>0&&Wl(K,z,J),Te.length>0&&Wl(Te,z,J),ze.length>0&&Wl(ze,z,J),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function fx(R,z,J,X){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[X.id]===void 0){let He=Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[X.id]=new zi(1,1,{generateMipmaps:!0,type:He?yr:Pi,minFilter:Yr,samples:Math.max(4,qt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}let Te=M.state.transmissionRenderTarget[X.id],ze=X.viewport||de;Te.setSize(ze.z*C.transmissionResolutionScale,ze.w*C.transmissionResolutionScale);let Ee=C.getRenderTarget(),Ce=C.getActiveCubeFace(),je=C.getActiveMipmapLevel();C.setRenderTarget(Te),C.getClearColor(te),fe=C.getClearAlpha(),fe<1&&C.setClearColor(16777215,.5),C.clear(),Jn&&Ne.render(J);let et=C.toneMapping;C.toneMapping=Kr;let Mt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),M.setupLightsView(X),Zt===!0&&re.setGlobalState(C.clippingPlanes,X),Wl(R,J,X),Qe.updateMultisampleRenderTarget(Te),Qe.updateRenderTargetMipmap(Te),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let yt=0,fn=z.length;yt<fn;yt++){let Xt=z[yt],{object:$t,geometry:ti,material:Ge,group:fi}=Xt;if(Ge.side===Ci&&$t.layers.test(X.layers)){let Dt=Ge.side;Ge.side=bi,Ge.needsUpdate=!0,dx($t,J,X,ti,Ge,fi),Ge.side=Dt,Ge.needsUpdate=!0,He=!0}}He===!0&&(Qe.updateMultisampleRenderTarget(Te),Qe.updateRenderTargetMipmap(Te))}C.setRenderTarget(Ee,Ce,je),C.setClearColor(te,fe),Mt!==void 0&&(X.viewport=Mt),C.toneMapping=et}function Wl(R,z,J){let X=z.isScene===!0?z.overrideMaterial:null;for(let K=0,Te=R.length;K<Te;K++){let ze=R[K],{object:Ee,geometry:Ce,group:je}=ze,et=ze.material;et.allowOverride===!0&&X!==null&&(et=X),Ee.layers.test(J.layers)&&dx(Ee,z,J,Ce,et,je)}}function dx(R,z,J,X,K,Te){U!==null&&K.isNodeMaterial&&U.setObject(R,K),R.onBeforeRender(C,z,J,X,K,Te),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(C,z,J,X,R,Te),K.transparent===!0&&K.side===Ci&&K.forceSinglePass===!1?(K.side=bi,K.needsUpdate=!0,C.renderBufferDirect(J,z,X,K,R,Te),K.side=Xr,K.needsUpdate=!0,C.renderBufferDirect(J,z,X,K,R,Te),K.side=Ci):C.renderBufferDirect(J,z,X,K,R,Te),R.onAfterRender(C,z,J,X,K,Te)}function mx(R){let z=0;for(let J of R)J.texture!==null&&z++;return z}function ec(R,z,J){z.isScene!==!0&&(z=hi);let X=Xe.get(R),K=M.state.lights,Te=M.state.shadowsArray,ze=K.state.version,Ee=ae.getParameters(R,K.state,Te,z,J,M.state.lightProbeGridArray),Ce=ae.getProgramCacheKey(Ee),je=X.programs;X.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?z.environment:null,X.fog=z.fog;let et=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;X.envMap=L.get(R.envMap||X.environment,et),X.envMapRotation=X.environment!==null&&R.envMap===null?z.environmentRotation:R.envMapRotation,je===void 0&&(R.addEventListener("dispose",Ue),je=new Map,X.programs=je,X.programVariants=new Map);let Mt=je.get(Ce);if(Mt!==void 0){if(X.currentProgram===Mt&&X.lightsStateVersion===ze)return xx(R,Ee),Mt}else Ee.uniforms=ae.getUniforms(R),U!==null&&R.isNodeMaterial&&U.build(R,J,Ee),R.onBeforeCompile(Ee,C),Mt=ae.acquireProgram(Ee,Ce),je.set(Ce,Mt),X.uniforms=Ee.uniforms;let He=X.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(He.clippingPlanes=re.uniform),xx(R,Ee),X.needsLights=Xw(R),X.lightsStateVersion=ze,X.needsLights&&(He.ambientLightColor.value=K.state.ambient,He.sunLights.value=K.state.sun,He.sunLightShadows.value=K.state.sunShadow,He.directionalLights.value=K.state.directional,He.directionalLightShadows.value=K.state.directionalShadow,He.spotLights.value=K.state.spot,He.spotLightShadows.value=K.state.spotShadow,He.rectAreaLights.value=K.state.rectArea,He.ltc_1.value=K.state.rectAreaLTC1,He.ltc_2.value=K.state.rectAreaLTC2,He.pointLights.value=K.state.point,He.pointLightShadows.value=K.state.pointShadow,He.hemisphereLights.value=K.state.hemi,He.sunShadowMatrix.value=K.state.sunShadowMatrix,He.sunShadowCascade.value=K.state.sunShadowCascade,He.directionalShadowMatrix.value=K.state.directionalShadowMatrix,He.spotLightMatrix.value=K.state.spotLightMatrix,He.spotLightMap.value=K.state.spotLightMap,He.pointShadowMatrix.value=K.state.pointShadowMatrix),X.numLightProbeGrids=mx(M.state.lightProbeGridArray),X.currentProgram=Mt,X.uniformsList=null,Mt}function Ww(R,z,J,X,K){let Te=Xe.get(R),ze=Te.currentProgram.id+","+X+","+K,Ee=Te.programVariants.get(ze);return Ee===void 0?(Ee=ec(R,z,J),Te.programVariants.set(ze,Ee)):(Te.currentProgram=Ee,Te.uniformsList=null,Te.outputColorSpace=X,Te.toneMapping=K),Ee}function gx(R){if(R.uniformsList===null){let z=R.currentProgram.getUniforms();R.uniformsList=qa.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function xx(R,z){let J=Xe.get(R);J.outputColorSpace=z.outputColorSpace,J.batching=z.batching,J.batchingColor=z.batchingColor,J.instancing=z.instancing,J.instancingColor=z.instancingColor,J.instancingMorph=z.instancingMorph,J.skinning=z.skinning,J.morphTargets=z.morphTargets,J.morphNormals=z.morphNormals,J.morphColors=z.morphColors,J.morphTargetsCount=z.morphTargetsCount,J.numClippingPlanes=z.numClippingPlanes,J.numIntersection=z.numClipIntersection,J.vertexAlphas=z.vertexAlphas,J.vertexTangents=z.vertexTangents,J.toneMapping=z.toneMapping}function qw(R,z,J,X,K){z.isScene!==!0&&(z=hi),Qe.resetTextureUnits();let Te=z.fog,ze=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?z.environment:null,Ee=Q===null?C.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:tt.workingColorSpace,Ce=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,je=L.get(X.envMap||ze,Ce),et=X.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Mt=!!J.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),He=!!J.morphAttributes.position,yt=!!J.morphAttributes.normal,fn=!!J.morphAttributes.color,Xt=Kr;X.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Xt=C.toneMapping);let $t=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ti=$t!==void 0?$t.length:0,Ge=Xe.get(X),fi=M.state.lights;if(Zt===!0&&(pi===!0||R!==se)){let Jt=R===se&&X.id===j;re.setState(X,R,Jt)}let Dt=!1,io=!1;X.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==fi.state.version||K.isBatchedMesh&&Ge.batching===!1||!K.isBatchedMesh&&Ge.batching===!0||K.isBatchedMesh&&Ge.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ge.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ge.instancing===!1||!K.isInstancedMesh&&Ge.instancing===!0||K.isSkinnedMesh&&Ge.skinning===!1||!K.isSkinnedMesh&&Ge.skinning===!0||K.isInstancedMesh&&Ge.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ge.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ge.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ge.instancingMorph===!1&&K.morphTexture!==null||Ge.envMap!==je||X.fog===!0&&Ge.fog!==Te||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==re.numPlanes||Ge.numIntersection!==re.numIntersection)||Ge.vertexAlphas!==et||Ge.vertexTangents!==Mt||Ge.morphTargets!==He||Ge.morphNormals!==yt||Ge.morphColors!==fn||Ge.morphTargetsCount!==ti||Ge.numLightProbeGrids!==mx(M.state.lightProbeGridArray)?Dt=!0:(Ge.outputColorSpace!==Ee||Ge.toneMapping!==Xt)&&(io=!0):(Dt=!0,Ge.__version=X.version);let ni=Ge.currentProgram;(Dt===!0||io===!0)&&(ni=io===!0?Ww(X,z,K,Ee,Xt):ec(X,z,K),U&&X.isNodeMaterial&&U.onUpdateProgram(X,ni,Ge));let ql=!1,Is=!1,ro=!1,Rt=ni.getUniforms(),Vn=Ge.uniforms;if(ve.useProgram(ni.program)&&(ql=!0,Is=!0,ro=!0),X.id!==j&&(j=X.id,Is=!0),ql||se!==R){ve.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Rt.setValue(G,"projectionMatrix",R.projectionMatrix),Rt.setValue(G,"viewMatrix",R.matrixWorldInverse);let Ln=Rt.map.cameraPosition;Ln!==void 0&&Ln.setValue(G,ot.setFromMatrixPosition(R.matrixWorld)),qt.logarithmicDepthBuffer&&Rt.setValue(G,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Rt.setValue(G,"isOrthographic",R.isOrthographicCamera===!0),se!==R&&(se=R,Is=!0,ro=!0)}if(Ge.needsLights&&(fi.state.sunShadowMap.length>0&&Rt.setValue(G,"sunShadowMap",fi.state.sunShadowMap,Qe),fi.state.directionalShadowMap.length>0&&Rt.setValue(G,"directionalShadowMap",fi.state.directionalShadowMap,Qe),fi.state.spotShadowMap.length>0&&Rt.setValue(G,"spotShadowMap",fi.state.spotShadowMap,Qe),fi.state.pointShadowMap.length>0&&Rt.setValue(G,"pointShadowMap",fi.state.pointShadowMap,Qe)),K.isSkinnedMesh){Rt.setOptional(G,K,"bindMatrix"),Rt.setOptional(G,K,"bindMatrixInverse");let Jt=K.skeleton;Jt&&(Jt.boneTexture===null&&Jt.computeBoneTexture(),Rt.setValue(G,"boneTexture",Jt.boneTexture,Qe))}K.isBatchedMesh&&(Rt.setOptional(G,K,"batchingTexture"),Rt.setValue(G,"batchingTexture",K._matricesTexture,Qe),Rt.setOptional(G,K,"batchingIdTexture"),Rt.setValue(G,"batchingIdTexture",K._indirectTexture,Qe),Rt.setOptional(G,K,"batchingColorTexture"),K._colorsTexture!==null&&Rt.setValue(G,"batchingColorTexture",K._colorsTexture,Qe));let er=J.morphAttributes;if((er.position!==void 0||er.normal!==void 0||er.color!==void 0)&&F.update(K,J,ni),(Is||Ge.receiveShadow!==K.receiveShadow)&&(Ge.receiveShadow=K.receiveShadow,Rt.setValue(G,"receiveShadow",K.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&z.environment!==null&&(Vn.envMapIntensity.value=z.environmentIntensity),Vn.dfgLUT!==void 0&&(Vn.dfgLUT.value=BN()),Is){if(Rt.setValue(G,"toneMappingExposure",C.toneMappingExposure),Ge.needsLights&&jw(Vn,ro),Te&&X.fog===!0&&xe.refreshFogUniforms(Vn,Te),xe.refreshMaterialUniforms(Vn,X,ge,Ve,M.state.transmissionRenderTarget[R.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){let Jt=b,Ln=0;for(let br of M.state.lightProbeGridArray)br.texture!==null&&(Jt.textures[Ln]=br.texture,Jt.min[Ln]=br.boundingBox.min,Jt.max[Ln]=br.boundingBox.max,Jt.resolution[Ln]=br.resolution,Jt.intensity[Ln]=br.intensity,Ln++);for(let br in Jt)Jt[br].length=Ln;Vn.probesSH.value=Jt.textures,Vn.probesMin.value=Jt.min,Vn.probesMax.value=Jt.max,Vn.probesResolution.value=Jt.resolution,Vn.probesIntensity.value=Jt.intensity}qa.upload(G,gx(Ge),Vn,Qe)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(qa.upload(G,gx(Ge),Vn,Qe),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Rt.setValue(G,"center",K.center),Rt.setValue(G,"modelViewMatrix",K.modelViewMatrix),Rt.setValue(G,"normalMatrix",K.normalMatrix),Rt.setValue(G,"modelMatrix",K.matrixWorld),X.uniformsGroups!==void 0){let Jt=X.uniformsGroups;for(let Ln=0,br=Jt.length;Ln<br;Ln++){let _x=Jt[Ln];Ae.update(_x,ni),Ae.bind(_x,ni)}}return ni}function jw(R,z){R.ambientLightColor.needsUpdate=z,R.sunLights.needsUpdate=z,R.sunLightShadows.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function Xw(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(R,z,J){let X=Xe.get(R);X.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Xe.get(R.texture).__webglTexture=z,Xe.get(R.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:J,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,z){let J=Xe.get(R);J.__webglFramebuffer=z,J.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(R,z=0,J=0){Q=R,Z=z,W=J;let X=null,K=!1,Te=!1;if(R){let Ee=Xe.get(R);if(Ee.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(G.FRAMEBUFFER,Ee.__webglFramebuffer),de.copy(R.viewport),Me.copy(R.scissor),Le=R.scissorTest,ve.viewport(de),ve.scissor(Me),ve.setScissorTest(Le),j=-1;return}else if(Ee.__webglFramebuffer===void 0)Qe.setupRenderTarget(R);else if(Ee.__hasExternalTextures)Qe.rebindTextures(R,Xe.get(R.texture).__webglTexture,Xe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let et=R.depthTexture;if(Ee.__boundDepthTexture!==et){if(et!==null&&Xe.has(et)&&(R.width!==et.image.width||R.height!==et.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(R)}}let Ce=R.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(Te=!0);let je=Xe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(je[z])?X=je[z][J]:X=je[z],K=!0):R.samples>0&&Qe.useMultisampledRTT(R)===!1?X=Xe.get(R).__webglMultisampledFramebuffer:Array.isArray(je)?X=je[J]:X=je,de.copy(R.viewport),Me.copy(R.scissor),Le=R.scissorTest}else de.copy(We).multiplyScalar(ge).round(),Me.copy(Et).multiplyScalar(ge).round(),Le=kt;if(J!==0&&(X=N),ve.bindFramebuffer(G.FRAMEBUFFER,X)&&ve.drawBuffers(R,X),ve.viewport(de),ve.scissor(Me),ve.setScissorTest(Le),K){let Ee=Xe.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ee.__webglTexture,J)}else if(Te){let Ee=z;for(let Ce=0;Ce<R.textures.length;Ce++){let je=Xe.get(R.textures[Ce]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ce,je.__webglTexture,J,Ee)}}else if(R!==null&&J!==0){let Ee=Xe.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ee.__webglTexture,J)}j=-1};function yx(R){let z=Xe.get(R);return(z.__readFormat!==R.format||z.__readType!==R.type)&&(z.__readFormat=R.format,z.__readType=R.type,z.__formatReadable=qt.textureFormatReadable(R.format),z.__typeReadable=qt.textureTypeReadable(R.type)),z}this.readRenderTargetPixels=function(R,z,J,X,K,Te,ze,Ee=0){if(!(R&&R.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Xe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ze!==void 0&&(Ce=Ce[ze]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce){let je=ve.getBoundFramebuffer(G.READ_FRAMEBUFFER);ve.bindFramebuffer(G.READ_FRAMEBUFFER,Ce);try{let et=R.textures[Ee],Mt=et.format,He=et.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ee);let yt=yx(et);if(yt.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(yt.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-X&&J>=0&&J<=R.height-K&&G.readPixels(z,J,X,K,me.convert(Mt),me.convert(He),Te)}finally{ve.bindFramebuffer(G.READ_FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(R,z,J,X,K,Te,ze,Ee=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Xe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ze!==void 0&&(Ce=Ce[ze]),Array.isArray(Ce)&&(Ce=Ce[0]),Ce)if(z>=0&&z<=R.width-X&&J>=0&&J<=R.height-K){let je=ve.getBoundFramebuffer(G.READ_FRAMEBUFFER);ve.bindFramebuffer(G.READ_FRAMEBUFFER,Ce);let et=R.textures[Ee],Mt=et.format,He=et.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ee);let yt=yx(et);if(yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fn=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,fn),G.bufferData(G.PIXEL_PACK_BUFFER,Te.byteLength,G.STREAM_READ),G.readPixels(z,J,X,K,me.convert(Mt),me.convert(He),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),ve.bindFramebuffer(G.READ_FRAMEBUFFER,je);let Xt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await SE(G,Xt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,fn),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Te),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(fn),G.deleteSync(Xt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,z=null,J=0){let X=Math.pow(2,-J),K=Math.floor(R.image.width*X),Te=Math.floor(R.image.height*X),ze=z!==null?z.x:0,Ee=z!==null?z.y:0;Qe.setTexture2D(R,0),ve.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,J,0,0,ze,Ee,K,Te),ve.unbindTexture()},this.copyTextureToTexture=function(R,z,J=null,X=null,K=0,Te=0){let ze,Ee,Ce,je,et,Mt,He,yt,fn,Xt=R.isCompressedTexture?R.mipmaps[Te]:R.image;if(J!==null)ze=J.max.x-J.min.x,Ee=J.max.y-J.min.y,Ce=J.isBox3?J.max.z-J.min.z:1,je=J.min.x,et=J.min.y,Mt=J.isBox3?J.min.z:0;else{let Rt=Math.pow(2,-K);ze=Math.floor(R.width*Rt),Ee=Math.floor(R.height*Rt),R.isDataArrayTexture?Ce=Xt.depth:R.isData3DTexture?Ce=Math.floor(Xt.depth*Rt):Ce=1,je=0,et=0,Mt=0}X!==null?(He=X.x,yt=X.y,fn=X.z):(He=0,yt=0,fn=0);let $t=me.convert(z.format),ti=me.convert(z.type),Ge;z.isData3DTexture?(Qe.setTexture3D(z,0),Ge=G.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Qe.setTexture2DArray(z,0),Ge=G.TEXTURE_2D_ARRAY):(Qe.setTexture2D(z,0),Ge=G.TEXTURE_2D),ve.activeTexture(G.TEXTURE0),ve.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,z.flipY),ve.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),ve.pixelStorei(G.UNPACK_ALIGNMENT,z.unpackAlignment);let fi=ve.getParameter(G.UNPACK_ROW_LENGTH),Dt=ve.getParameter(G.UNPACK_IMAGE_HEIGHT),io=ve.getParameter(G.UNPACK_SKIP_PIXELS),ni=ve.getParameter(G.UNPACK_SKIP_ROWS),ql=ve.getParameter(G.UNPACK_SKIP_IMAGES);ve.pixelStorei(G.UNPACK_ROW_LENGTH,Xt.width),ve.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Xt.height),ve.pixelStorei(G.UNPACK_SKIP_PIXELS,je),ve.pixelStorei(G.UNPACK_SKIP_ROWS,et),ve.pixelStorei(G.UNPACK_SKIP_IMAGES,Mt);let Is=R.isDataArrayTexture||R.isData3DTexture,ro=z.isDataArrayTexture||z.isData3DTexture;if(R.isDepthTexture){let Rt=Xe.get(R),Vn=Xe.get(z),er=Xe.get(Rt.__renderTarget),Jt=Xe.get(Vn.__renderTarget);ve.bindFramebuffer(G.READ_FRAMEBUFFER,er.__webglFramebuffer),ve.bindFramebuffer(G.DRAW_FRAMEBUFFER,Jt.__webglFramebuffer);for(let Ln=0;Ln<Ce;Ln++)Is&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Xe.get(R).__webglTexture,K,Mt+Ln),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Xe.get(z).__webglTexture,Te,fn+Ln)),G.blitFramebuffer(je,et,je+ze,et+Ee,He,yt,He+ze,yt+Ee,G.DEPTH_BUFFER_BIT,G.NEAREST);ve.bindFramebuffer(G.READ_FRAMEBUFFER,null),ve.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(K!==0||R.isRenderTargetTexture||Xe.has(R)){let Rt=Xe.get(R),Vn=Xe.get(z);ve.bindFramebuffer(G.READ_FRAMEBUFFER,k),ve.bindFramebuffer(G.DRAW_FRAMEBUFFER,$);for(let er=0;er<Ce;er++)Is?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Rt.__webglTexture,K,Mt+er):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Rt.__webglTexture,K),ro?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Vn.__webglTexture,Te,fn+er):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Vn.__webglTexture,Te),K!==0?G.blitFramebuffer(je,et,je+ze,et+Ee,He,yt,He+ze,yt+Ee,G.COLOR_BUFFER_BIT,G.NEAREST):ro?G.copyTexSubImage3D(Ge,Te,He,yt,fn+er,je,et,ze,Ee):G.copyTexSubImage2D(Ge,Te,He,yt,je,et,ze,Ee);ve.bindFramebuffer(G.READ_FRAMEBUFFER,null),ve.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else ro?R.isDataTexture||R.isData3DTexture?G.texSubImage3D(Ge,Te,He,yt,fn,ze,Ee,Ce,$t,ti,Xt.data):z.isCompressedArrayTexture?G.compressedTexSubImage3D(Ge,Te,He,yt,fn,Xt.width,Xt.height,Ce,$t,Xt.data):G.texSubImage3D(Ge,Te,He,yt,fn,ze,Ee,Ce,$t,ti,Xt):R.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Te,He,yt,ze,Ee,$t,ti,Xt.data):R.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Te,He,yt,Xt.width,Xt.height,$t,Xt.data):G.texSubImage2D(G.TEXTURE_2D,Te,He,yt,ze,Ee,$t,ti,Xt);ve.pixelStorei(G.UNPACK_ROW_LENGTH,fi),ve.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Dt),ve.pixelStorei(G.UNPACK_SKIP_PIXELS,io),ve.pixelStorei(G.UNPACK_SKIP_ROWS,ni),ve.pixelStorei(G.UNPACK_SKIP_IMAGES,ql),Te===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&G.generateMipmap(Ge),ve.unbindTexture()},this.initRenderTarget=function(R){Xe.get(R).__webglFramebuffer===void 0&&Qe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Qe.setTextureCube(R,0):R.isData3DTexture?Qe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Qe.setTexture2DArray(R,0):Qe.setTexture2D(R,0),ve.unbindTexture()},this.resetState=function(){Z=0,W=0,Q=null,ve.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var pw={type:"change"},mg={type:"start"},fw={type:"end"},cf=new Hr,hw=new Bi,GN=Math.cos(70*yn.DEG2RAD),zn=new O,Li=2*Math.PI,Nt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},dg=1e-6,lf=class extends Lo{constructor(e,t=null){super(e,t),this.state=Nt.NONE,this.target=new O,this.cursor=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Zs.ROTATE,MIDDLE:Zs.DOLLY,RIGHT:Zs.PAN},this.touches={ONE:Js.ROTATE,TWO:Js.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new O,this._lastQuaternion=new Tt,this._lastTargetPosition=new O,this._quat=new Tt().setFromUnitVectors(e.up,new O(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ba,this._sphericalDelta=new Ba,this._scale=1,this._panOffset=new O,this._rotateStart=new Be,this._rotateEnd=new Be,this._rotateDelta=new Be,this._panStart=new Be,this._panEnd=new Be,this._panDelta=new Be,this._dollyStart=new Be,this._dollyEnd=new Be,this._dollyDelta=new Be,this._dollyDirection=new O,this._mouse=new Be,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=VN.bind(this),this._onPointerDown=HN.bind(this),this._onPointerUp=$N.bind(this),this._onContextMenu=ZN.bind(this),this._onMouseWheel=jN.bind(this),this._onKeyDown=XN.bind(this),this._onTouchStart=KN.bind(this),this._onTouchMove=YN.bind(this),this._onMouseDown=WN.bind(this),this._onMouseMove=qN.bind(this),this._interceptControlDown=JN.bind(this),this._interceptControlUp=QN.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Nt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(pw),this.update(),this.state=Nt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;zn.copy(t).sub(this.target),zn.applyQuaternion(this._quat),this._spherical.setFromVector3(zn),this.autoRotate&&this.state===Nt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=Li:i>Math.PI&&(i-=Li),r<-Math.PI?r+=Li:r>Math.PI&&(r-=Li),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(zn.setFromSpherical(this._spherical),zn.applyQuaternion(this._quatInverse),t.copy(this.target).add(zn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=zn.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){let a=new O(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;let l=new O(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=zn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(cf.origin.copy(this.object.position),cf.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(cf.direction))<GN?this.object.lookAt(this.target):(hw.setFromNormalAndCoplanarPoint(this.object.up,this.target),cf.intersectPlane(hw,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>dg||8*(1-this._lastQuaternion.dot(this.object.quaternion))>dg||this._lastTargetPosition.distanceToSquared(this.target)>dg?(this.dispatchEvent(pw),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Li/60*this.autoRotateSpeed*e:Li/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){zn.setFromMatrixColumn(t,0),zn.multiplyScalar(-e),this._panOffset.add(zn)}_panUp(e,t){this.screenSpacePanning===!0?zn.setFromMatrixColumn(t,1):(zn.setFromMatrixColumn(t,0),zn.crossVectors(this.object.up,zn)),zn.multiplyScalar(e),this._panOffset.add(zn)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;zn.copy(r).sub(this.target);let s=zn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=e-i.left,s=t-i.top,o=i.width,a=i.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Li*this._rotateDelta.x/t.clientHeight),this._rotateUp(Li*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Li*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Li*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Li*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Li*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Li*this._rotateDelta.x/t.clientHeight),this._rotateUp(Li*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Be,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function HN(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function VN(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function $N(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(fw),this.state=Nt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function WN(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Zs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Nt.DOLLY;break;case Zs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Nt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Nt.ROTATE}break;case Zs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Nt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Nt.PAN}break;default:this.state=Nt.NONE}this.state!==Nt.NONE&&this.dispatchEvent(mg)}function qN(n){switch(this.state){case Nt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Nt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Nt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function jN(n){this.enabled===!1||this.enableZoom===!1||this.state!==Nt.NONE||(n.preventDefault(),this.dispatchEvent(mg),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(fw))}function XN(n){this.enabled!==!1&&this._handleKeyDown(n)}function KN(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Js.ROTATE:if(this.enableRotate===!1){this.state=Nt.NONE;break}this._handleTouchStartRotate(n),this.state=Nt.TOUCH_ROTATE;break;case Js.PAN:if(this.enablePan===!1){this.state=Nt.NONE;break}this._handleTouchStartPan(n),this.state=Nt.TOUCH_PAN;break;default:this.state=Nt.NONE}break;case 2:switch(this.touches.TWO){case Js.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Nt.TOUCH_DOLLY_PAN;break;case Js.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Nt.TOUCH_DOLLY_ROTATE;break;default:this.state=Nt.NONE}break;default:this.state=Nt.NONE}this.state!==Nt.NONE&&this.dispatchEvent(mg)}function YN(n){switch(this._trackPointer(n),this.state){case Nt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Nt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Nt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Nt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Nt.NONE}}function ZN(n){this.enabled!==!1&&n.preventDefault()}function JN(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function QN(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var ko=new Po,_n=new O,to=new O,an=new Tt,dw={X:new O(1,0,0),Y:new O(0,1,0),Z:new O(0,0,1)},gg={type:"change"},mw={type:"mouseDown",mode:null},gw={type:"mouseUp",mode:null},xw={type:"objectChange"},df=class extends Lo{constructor(e,t=null){super(void 0,t);let i=new yg(this);this._root=i;let r=new _g;this._gizmo=r,i.add(r);let s=new vg;this._plane=s,i.add(s);let o=this;function a(v,b){let A=b;Object.defineProperty(o,v,{get:function(){return A!==void 0?A:b},set:function(M){A!==M&&(A=M,s[v]=M,r[v]=M,o.dispatchEvent({type:v+"-changed",value:M}),o.dispatchEvent(gg))}}),o[v]=b,s[v]=b,r[v]=b}a("camera",e),a("object",void 0),a("enabled",!0),a("axis",null),a("mode","translate"),a("translationSnap",null),a("rotationSnap",null),a("scaleSnap",null),a("space","world"),a("size",1),this.viewport=null,a("dragging",!1),a("showX",!0),a("showY",!0),a("showZ",!0),a("showXY",!0),a("showYZ",!0),a("showXZ",!0),a("showXYZE",!0),a("showE",!0),a("minX",-1/0),a("maxX",1/0),a("minY",-1/0),a("maxY",1/0),a("minZ",-1/0),a("maxZ",1/0);let c=new O,l=new O,u=new Tt,p=new Tt,h=new O,f=new Tt,m=new O,_=new O,g=new O,x=0,T=new O;a("worldPosition",c),a("worldPositionStart",l),a("worldQuaternion",u),a("worldQuaternionStart",p),a("cameraPosition",h),a("cameraQuaternion",f),a("pointStart",m),a("pointEnd",_),a("rotationAxis",g),a("rotationAngle",x),a("eye",T),this._offset=new O,this._startNorm=new O,this._endNorm=new O,this._cameraScale=new O,this._parentPosition=new O,this._parentQuaternion=new Tt,this._parentQuaternionInv=new Tt,this._parentScale=new O,this._worldScaleStart=new O,this._worldQuaternionInv=new Tt,this._worldScale=new O,this._positionStart=new O,this._quaternionStart=new Tt,this._scaleStart=new O,this._getPointer=eF.bind(this),this._onPointerDown=nF.bind(this),this._onPointerHover=tF.bind(this),this._onPointerMove=iF.bind(this),this._onPointerUp=rF.bind(this),t!==null&&this.connect(t)}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointermove",this._onPointerHover),this.domElement.addEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerHover),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction=""}getHelper(){return this._root}pointerHover(e){if(this.object===void 0||this.dragging===!0)return;e!==null&&ko.setFromCamera(e,this.camera);let t=xg(this._gizmo.picker[this.mode],ko);t?this.axis=t.object.name:this.axis=null}pointerDown(e){if(!(this.object===void 0||this.dragging===!0||e!=null&&e.button!==0)&&this.axis!==null){e!==null&&ko.setFromCamera(e,this.camera),this._plane.updateMatrixWorld();let t=xg(this._plane,ko,!0);t&&(this.object.updateMatrixWorld(),this.object.parent.updateMatrixWorld(),this._positionStart.copy(this.object.position),this._quaternionStart.copy(this.object.quaternion),this._scaleStart.copy(this.object.scale),this.object.matrixWorld.decompose(this.worldPositionStart,this.worldQuaternionStart,this._worldScaleStart),this.pointStart.copy(t.point).sub(this.worldPositionStart)),this.dragging=!0,mw.mode=this.mode,this.dispatchEvent(mw)}}pointerMove(e){let t=this.axis,i=this.mode,r=this.object,s=this.space;if(i==="scale"?s="local":(t==="E"||t==="XYZE"||t==="XYZ")&&(s="world"),r===void 0||t===null||this.dragging===!1||e!==null&&e.button!==-1)return;e!==null&&ko.setFromCamera(e,this.camera);let o=xg(this._plane,ko,!0);if(o){if(this.pointEnd.copy(o.point).sub(this.worldPositionStart),i==="translate")this._offset.copy(this.pointEnd).sub(this.pointStart),s==="local"&&t!=="XYZ"&&this._offset.applyQuaternion(this._worldQuaternionInv),t.indexOf("X")===-1&&(this._offset.x=0),t.indexOf("Y")===-1&&(this._offset.y=0),t.indexOf("Z")===-1&&(this._offset.z=0),s==="local"&&t!=="XYZ"?this._offset.applyQuaternion(this._quaternionStart).divide(this._parentScale):this._offset.applyQuaternion(this._parentQuaternionInv).divide(this._parentScale),r.position.copy(this._offset).add(this._positionStart),this.translationSnap&&(s==="local"&&(r.position.applyQuaternion(an.copy(this._quaternionStart).invert()),t.search("X")!==-1&&(r.position.x=Math.round(r.position.x/this.translationSnap)*this.translationSnap),t.search("Y")!==-1&&(r.position.y=Math.round(r.position.y/this.translationSnap)*this.translationSnap),t.search("Z")!==-1&&(r.position.z=Math.round(r.position.z/this.translationSnap)*this.translationSnap),r.position.applyQuaternion(this._quaternionStart)),s==="world"&&(r.getWorldPosition(_n),t.search("X")!==-1&&(_n.x=Math.round(_n.x/this.translationSnap)*this.translationSnap),t.search("Y")!==-1&&(_n.y=Math.round(_n.y/this.translationSnap)*this.translationSnap),t.search("Z")!==-1&&(_n.z=Math.round(_n.z/this.translationSnap)*this.translationSnap),r.position.copy(r.parent.worldToLocal(_n)))),r.position.x=Math.max(this.minX,Math.min(this.maxX,r.position.x)),r.position.y=Math.max(this.minY,Math.min(this.maxY,r.position.y)),r.position.z=Math.max(this.minZ,Math.min(this.maxZ,r.position.z));else if(i==="scale"){if(t.search("XYZ")!==-1){let a=this.pointEnd.length()/this.pointStart.length();this.pointEnd.dot(this.pointStart)<0&&(a*=-1),to.set(a,a,a)}else _n.copy(this.pointStart),to.copy(this.pointEnd),_n.applyQuaternion(this._worldQuaternionInv),to.applyQuaternion(this._worldQuaternionInv),to.divide(_n),t.search("X")===-1&&(to.x=1),t.search("Y")===-1&&(to.y=1),t.search("Z")===-1&&(to.z=1);r.scale.copy(this._scaleStart).multiply(to),this.scaleSnap&&(t.search("X")!==-1&&(r.scale.x=Math.round(r.scale.x/this.scaleSnap)*this.scaleSnap||this.scaleSnap),t.search("Y")!==-1&&(r.scale.y=Math.round(r.scale.y/this.scaleSnap)*this.scaleSnap||this.scaleSnap),t.search("Z")!==-1&&(r.scale.z=Math.round(r.scale.z/this.scaleSnap)*this.scaleSnap||this.scaleSnap))}else if(i==="rotate"){this._offset.copy(this.pointEnd).sub(this.pointStart);let a=20/this.worldPosition.distanceTo(_n.setFromMatrixPosition(this.camera.matrixWorld)),c=!1;t==="XYZE"?(this.rotationAxis.copy(this._offset).cross(this.eye).normalize(),this.rotationAngle=this._offset.dot(_n.copy(this.rotationAxis).cross(this.eye))*a):(t==="X"||t==="Y"||t==="Z")&&(this.rotationAxis.copy(dw[t]),_n.copy(dw[t]),s==="local"&&_n.applyQuaternion(this.worldQuaternion),_n.cross(this.eye),_n.length()===0?c=!0:this.rotationAngle=this._offset.dot(_n.normalize())*a),(t==="E"||c)&&(this.rotationAxis.copy(this.eye),this.rotationAngle=this.pointEnd.angleTo(this.pointStart),this._startNorm.copy(this.pointStart).normalize(),this._endNorm.copy(this.pointEnd).normalize(),this.rotationAngle*=this._endNorm.cross(this._startNorm).dot(this.eye)<0?1:-1),this.rotationSnap&&(this.rotationAngle=Math.round(this.rotationAngle/this.rotationSnap)*this.rotationSnap),s==="local"&&t!=="E"&&t!=="XYZE"?(r.quaternion.copy(this._quaternionStart),r.quaternion.multiply(an.setFromAxisAngle(this.rotationAxis,this.rotationAngle)).normalize()):(this.rotationAxis.applyQuaternion(this._parentQuaternionInv),r.quaternion.copy(an.setFromAxisAngle(this.rotationAxis,this.rotationAngle)),r.quaternion.multiply(this._quaternionStart).normalize())}this.dispatchEvent(gg),this.dispatchEvent(xw)}}pointerUp(e){e!==null&&e.button!==0||(this.dragging&&this.axis!==null&&(gw.mode=this.mode,this.dispatchEvent(gw)),this.dragging=!1,this.axis=null)}dispose(){this.disconnect(),this._root.dispose()}attach(e){return this.object=e,this._root.visible=!0,this}detach(){return this.object=void 0,this.axis=null,this._root.visible=!1,this}reset(){this.enabled&&this.dragging&&(this.object.position.copy(this._positionStart),this.object.quaternion.copy(this._quaternionStart),this.object.scale.copy(this._scaleStart),this.dispatchEvent(gg),this.dispatchEvent(xw),this.pointStart.copy(this.pointEnd))}getRaycaster(){return ko}getMode(){return this.mode}setMode(e){this.mode=e}setTranslationSnap(e){this.translationSnap=e}setRotationSnap(e){this.rotationSnap=e}setScaleSnap(e){this.scaleSnap=e}setSize(e){this.size=e}setSpace(e){this.space=e}setColors(e,t,i,r){let s=this._gizmo.materialLib;s.xAxis.color.set(e),s.yAxis.color.set(t),s.zAxis.color.set(i),s.active.color.set(r),s.xAxisTransparent.color.set(e),s.yAxisTransparent.color.set(t),s.zAxisTransparent.color.set(i),s.activeTransparent.color.set(r),s.xAxis._color&&s.xAxis._color.set(e),s.yAxis._color&&s.yAxis._color.set(t),s.zAxis._color&&s.zAxis._color.set(i),s.active._color&&s.active._color.set(r),s.xAxisTransparent._color&&s.xAxisTransparent._color.set(e),s.yAxisTransparent._color&&s.yAxisTransparent._color.set(t),s.zAxisTransparent._color&&s.zAxisTransparent._color.set(i),s.activeTransparent._color&&s.activeTransparent._color.set(r)}};function eF(n){if(this.domElement.ownerDocument.pointerLockElement)return{x:0,y:0,button:n.button};{let e=this.domElement.getBoundingClientRect(),t=this.viewport,i,r,s,o;return t!==null?(i=t.x,r=e.height-t.y-t.w,s=t.z,o=t.w):(i=0,r=0,s=e.width,o=e.height),{x:(n.clientX-e.left-i)/s*2-1,y:-(n.clientY-e.top-r)/o*2+1,button:n.button}}}function tF(n){if(this.enabled)switch(n.pointerType){case"mouse":case"pen":this.pointerHover(this._getPointer(n));break}}function nF(n){this.enabled&&(document.pointerLockElement||this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.pointerHover(this._getPointer(n)),this.pointerDown(this._getPointer(n)))}function iF(n){this.enabled&&this.pointerMove(this._getPointer(n))}function rF(n){this.enabled&&(this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.pointerUp(this._getPointer(n)))}function xg(n,e,t){let i=e.intersectObject(n,!0);for(let r=0;r<i.length;r++)if(i[r].object.visible||t)return i[r];return!1}var uf=new Tn,Wt=new O(0,1,0),yw=new O(0,0,0),_w=new De,pf=new Tt,ff=new Tt,ts=new O,mf=new De,Ul=new O(1,0,0),Bo=new O(0,1,0),kl=new O(0,0,1),hf=new O,Nl=new O,Fl=new O,yg=class extends Ot{constructor(e){super(),this.isTransformControlsRoot=!0,this.controls=e,this.visible=!1}updateMatrixWorld(e){let t=this.controls;t.object!==void 0&&(t.object.updateMatrixWorld(),t.object.parent===null?console.error("TransformControls: The attached 3D object must be a part of the scene graph."):t.object.parent.matrixWorld.decompose(t._parentPosition,t._parentQuaternion,t._parentScale),t.object.matrixWorld.decompose(t.worldPosition,t.worldQuaternion,t._worldScale),t._parentQuaternionInv.copy(t._parentQuaternion).invert(),t._worldQuaternionInv.copy(t.worldQuaternion).invert()),t.camera.updateMatrixWorld(),t.camera.matrixWorld.decompose(t.cameraPosition,t.cameraQuaternion,t._cameraScale),t.camera.isOrthographicCamera?t.camera.getWorldDirection(t.eye).negate():t.eye.copy(t.cameraPosition).sub(t.worldPosition).normalize(),this.parent&&(mf.copy(this.parent.matrixWorld).invert(),mf.decompose(this.position,this.quaternion,this.scale)),super.updateMatrixWorld(e)}dispose(){super.dispose(),this.traverse(function(e){e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose()})}},_g=class extends Ot{constructor(){super(),this.isTransformControlsGizmo=!0,this.type="TransformControlsGizmo";let e=new Gi({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),t=new li({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),i=e.clone();i.opacity=.15;let r=t.clone();r.opacity=.5;let s=e.clone();s.color.setHex(16711680);let o=e.clone();o.color.setHex(65280);let a=e.clone();a.color.setHex(255);let c=e.clone();c.color.setHex(16711680),c.opacity=.5;let l=e.clone();l.color.setHex(65280),l.opacity=.5;let u=e.clone();u.color.setHex(255),u.opacity=.5;let p=e.clone();p.opacity=.25;let h=e.clone();h.color.setHex(16776960),h.opacity=.25;let f=e.clone();f.color.setHex(16776960);let m=e.clone();m.color.setHex(7895160),this.materialLib={xAxis:s,yAxis:o,zAxis:a,active:f,xAxisTransparent:c,yAxisTransparent:l,zAxisTransparent:u,activeTransparent:h};let _=new Zn(0,.04,.1,12);_.translate(0,.05,0);let g=new xn(.08,.08,.08);g.translate(0,.04,0);let x=new It;x.setAttribute("position",new Ke([0,0,0,1,0,0],3));let T=new Zn(.0075,.0075,.5,3);T.translate(0,.25,0);function v($,Z){let W=new vs($,.0075,3,64,Z*Math.PI*2);return W.rotateY(Math.PI/2),W.rotateX(Math.PI/2),W}function b(){let $=new It;return $.setAttribute("position",new Ke([0,0,0,1,1,1],3)),$}let A={X:[[new ye(_,s),[.5,0,0],[0,0,-Math.PI/2]],[new ye(_,s),[-.5,0,0],[0,0,Math.PI/2]],[new ye(T,s),[0,0,0],[0,0,-Math.PI/2]]],Y:[[new ye(_,o),[0,.5,0]],[new ye(_,o),[0,-.5,0],[Math.PI,0,0]],[new ye(T,o)]],Z:[[new ye(_,a),[0,0,.5],[Math.PI/2,0,0]],[new ye(_,a),[0,0,-.5],[-Math.PI/2,0,0]],[new ye(T,a),null,[Math.PI/2,0,0]]],XYZ:[[new ye(new Xs(.1,0),p),[0,0,0]]],XY:[[new ye(new xn(.15,.15,.01),u),[.15,.15,0]]],YZ:[[new ye(new xn(.15,.15,.01),c),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new ye(new xn(.15,.15,.01),l),[.15,0,.15],[-Math.PI/2,0,0]]]},M={X:[[new ye(new Zn(.2,0,.6,4),i),[.3,0,0],[0,0,-Math.PI/2]],[new ye(new Zn(.2,0,.6,4),i),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new ye(new Zn(.2,0,.6,4),i),[0,.3,0]],[new ye(new Zn(.2,0,.6,4),i),[0,-.3,0],[0,0,Math.PI]]],Z:[[new ye(new Zn(.2,0,.6,4),i),[0,0,.3],[Math.PI/2,0,0]],[new ye(new Zn(.2,0,.6,4),i),[0,0,-.3],[-Math.PI/2,0,0]]],XYZ:[[new ye(new Xs(.2,0),i)]],XY:[[new ye(new xn(.2,.2,.01),i),[.15,.15,0]]],YZ:[[new ye(new xn(.2,.2,.01),i),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new ye(new xn(.2,.2,.01),i),[.15,0,.15],[-Math.PI/2,0,0]]]},d={START:[[new ye(new Xs(.01,2),r),null,null,null,"helper"]],END:[[new ye(new Xs(.01,2),r),null,null,null,"helper"]],DELTA:[[new Yn(b(),r),null,null,null,"helper"]],X:[[new Yn(x,r),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new Yn(x,r),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new Yn(x,r),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]},S={XYZE:[[new ye(v(.5,1),m),null,[0,Math.PI/2,0]]],X:[[new ye(v(.5,.5),s)]],Y:[[new ye(v(.5,.5),o),null,[0,0,-Math.PI/2]]],Z:[[new ye(v(.5,.5),a),null,[0,Math.PI/2,0]]],E:[[new ye(v(.75,1),h),null,[0,Math.PI/2,0]]]},P={AXIS:[[new Yn(x,r),[-1e3,0,0],null,[1e6,1,1],"helper"]]},C={XYZE:[[new ye(new pl(.25,10,8),i)]],X:[[new ye(new vs(.5,.1,4,24),i),[0,0,0],[0,-Math.PI/2,-Math.PI/2]]],Y:[[new ye(new vs(.5,.1,4,24),i),[0,0,0],[Math.PI/2,0,0]]],Z:[[new ye(new vs(.5,.1,4,24),i),[0,0,0],[0,0,-Math.PI/2]]],E:[[new ye(new vs(.75,.1,2,24),i)]]},D={X:[[new ye(g,s),[.5,0,0],[0,0,-Math.PI/2]],[new ye(T,s),[0,0,0],[0,0,-Math.PI/2]],[new ye(g,s),[-.5,0,0],[0,0,Math.PI/2]]],Y:[[new ye(g,o),[0,.5,0]],[new ye(T,o)],[new ye(g,o),[0,-.5,0],[0,0,Math.PI]]],Z:[[new ye(g,a),[0,0,.5],[Math.PI/2,0,0]],[new ye(T,a),[0,0,0],[Math.PI/2,0,0]],[new ye(g,a),[0,0,-.5],[-Math.PI/2,0,0]]],XY:[[new ye(new xn(.15,.15,.01),u),[.15,.15,0]]],YZ:[[new ye(new xn(.15,.15,.01),c),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new ye(new xn(.15,.15,.01),l),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new ye(new xn(.1,.1,.1),p)]]},U={X:[[new ye(new Zn(.2,0,.6,4),i),[.3,0,0],[0,0,-Math.PI/2]],[new ye(new Zn(.2,0,.6,4),i),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new ye(new Zn(.2,0,.6,4),i),[0,.3,0]],[new ye(new Zn(.2,0,.6,4),i),[0,-.3,0],[0,0,Math.PI]]],Z:[[new ye(new Zn(.2,0,.6,4),i),[0,0,.3],[Math.PI/2,0,0]],[new ye(new Zn(.2,0,.6,4),i),[0,0,-.3],[-Math.PI/2,0,0]]],XY:[[new ye(new xn(.2,.2,.01),i),[.15,.15,0]]],YZ:[[new ye(new xn(.2,.2,.01),i),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new ye(new xn(.2,.2,.01),i),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new ye(new xn(.2,.2,.2),i),[0,0,0]]]},N={X:[[new Yn(x,r),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new Yn(x,r),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new Yn(x,r),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]};function k($){let Z=new Ot;for(let W in $)for(let Q=$[W].length;Q--;){let j=$[W][Q][0].clone(),se=$[W][Q][1],de=$[W][Q][2],Me=$[W][Q][3],Le=$[W][Q][4];j.name=W,j.tag=Le,se&&j.position.set(se[0],se[1],se[2]),de&&j.rotation.set(de[0],de[1],de[2]),Me&&j.scale.set(Me[0],Me[1],Me[2]),j.updateMatrix();let te=j.geometry.clone();te.applyMatrix4(j.matrix),j.geometry=te,j.renderOrder=1/0,j.position.set(0,0,0),j.rotation.set(0,0,0),j.scale.set(1,1,1),Z.add(j)}return Z}this.gizmo={},this.picker={},this.helper={},this.add(this.gizmo.translate=k(A)),this.add(this.gizmo.rotate=k(S)),this.add(this.gizmo.scale=k(D)),this.add(this.picker.translate=k(M)),this.add(this.picker.rotate=k(C)),this.add(this.picker.scale=k(U)),this.add(this.helper.translate=k(d)),this.add(this.helper.rotate=k(P)),this.add(this.helper.scale=k(N)),this.picker.translate.visible=!1,this.picker.rotate.visible=!1,this.picker.scale.visible=!1}updateMatrixWorld(e){let i=(this.mode==="scale"?"local":this.space)==="local"?this.worldQuaternion:ff;this.gizmo.translate.visible=this.mode==="translate",this.gizmo.rotate.visible=this.mode==="rotate",this.gizmo.scale.visible=this.mode==="scale",this.helper.translate.visible=this.mode==="translate",this.helper.rotate.visible=this.mode==="rotate",this.helper.scale.visible=this.mode==="scale";let r=[];r=r.concat(this.picker[this.mode].children),r=r.concat(this.gizmo[this.mode].children),r=r.concat(this.helper[this.mode].children);for(let s=0;s<r.length;s++){let o=r[s];o.visible=!0,o.rotation.set(0,0,0),o.position.copy(this.worldPosition);let a;if(this.camera.isOrthographicCamera?a=(this.camera.top-this.camera.bottom)/this.camera.zoom:a=this.worldPosition.distanceTo(this.cameraPosition)*Math.min(1.9*Math.tan(Math.PI*this.camera.fov/360)/this.camera.zoom,7),o.scale.set(1,1,1).multiplyScalar(a*this.size/4),o.tag==="helper"){o.visible=!1,o.name==="AXIS"?(o.visible=!!this.axis,this.axis==="X"&&(an.setFromEuler(uf.set(0,0,0)),o.quaternion.copy(i).multiply(an),Math.abs(Wt.copy(Ul).applyQuaternion(i).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="Y"&&(an.setFromEuler(uf.set(0,0,Math.PI/2)),o.quaternion.copy(i).multiply(an),Math.abs(Wt.copy(Bo).applyQuaternion(i).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="Z"&&(an.setFromEuler(uf.set(0,Math.PI/2,0)),o.quaternion.copy(i).multiply(an),Math.abs(Wt.copy(kl).applyQuaternion(i).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="XYZE"&&(an.setFromEuler(uf.set(0,Math.PI/2,0)),Wt.copy(this.rotationAxis),o.quaternion.setFromRotationMatrix(_w.lookAt(yw,Wt,Bo)),o.quaternion.multiply(an),o.visible=this.dragging),this.axis==="E"&&(o.visible=!1)):o.name==="START"?(o.position.copy(this.worldPositionStart),o.visible=this.dragging):o.name==="END"?(o.position.copy(this.worldPosition),o.visible=this.dragging):o.name==="DELTA"?(o.position.copy(this.worldPositionStart),o.quaternion.copy(this.worldQuaternionStart),_n.set(1e-10,1e-10,1e-10).add(this.worldPositionStart).sub(this.worldPosition).multiplyScalar(-1),_n.applyQuaternion(this.worldQuaternionStart.clone().invert()),o.scale.copy(_n),o.visible=this.dragging):(o.quaternion.copy(i),this.dragging?o.position.copy(this.worldPositionStart):o.position.copy(this.worldPosition),this.axis&&(o.visible=this.axis.search(o.name)!==-1));continue}o.quaternion.copy(i),this.mode==="translate"||this.mode==="scale"?(o.name==="X"&&Math.abs(Wt.copy(Ul).applyQuaternion(i).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="Y"&&Math.abs(Wt.copy(Bo).applyQuaternion(i).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="Z"&&Math.abs(Wt.copy(kl).applyQuaternion(i).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="XY"&&Math.abs(Wt.copy(kl).applyQuaternion(i).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="YZ"&&Math.abs(Wt.copy(Ul).applyQuaternion(i).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="XZ"&&Math.abs(Wt.copy(Bo).applyQuaternion(i).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1)):this.mode==="rotate"&&(pf.copy(i),Wt.copy(this.eye).applyQuaternion(an.copy(i).invert()),o.name.search("E")!==-1&&o.quaternion.setFromRotationMatrix(_w.lookAt(this.eye,yw,Bo)),o.name==="X"&&(an.setFromAxisAngle(Ul,Math.atan2(-Wt.y,Wt.z)),an.multiplyQuaternions(pf,an),o.quaternion.copy(an)),o.name==="Y"&&(an.setFromAxisAngle(Bo,Math.atan2(Wt.x,Wt.z)),an.multiplyQuaternions(pf,an),o.quaternion.copy(an)),o.name==="Z"&&(an.setFromAxisAngle(kl,Math.atan2(Wt.y,Wt.x)),an.multiplyQuaternions(pf,an),o.quaternion.copy(an))),o.visible=o.visible&&(o.name.indexOf("X")===-1||this.showX),o.visible=o.visible&&(o.name.indexOf("Y")===-1||this.showY),o.visible=o.visible&&(o.name.indexOf("Z")===-1||this.showZ),o.visible=o.visible&&(o.name.indexOf("E")===-1||this.showX&&this.showY&&this.showZ),o.visible=o.visible&&(o.name.indexOf("XY")===-1||this.showXY),o.visible=o.visible&&(o.name.indexOf("YZ")===-1||this.showYZ),o.visible=o.visible&&(o.name.indexOf("XZ")===-1||this.showXZ),o.visible=o.visible&&(o.name!=="E"||this.showE),o.visible=o.visible&&(o.name!=="XYZE"||this.showXYZE),o.material._color=o.material._color||o.material.color.clone(),o.material._opacity=o.material._opacity||o.material.opacity,o.material.color.copy(o.material._color),o.material.opacity=o.material._opacity,this.enabled&&this.axis&&(o.name===this.axis?(o.material.color.copy(this.materialLib.active.color),o.material.opacity=1):this.axis.split("").some(function(c){return o.name===c})&&(o.material.color.copy(this.materialLib.active.color),o.material.opacity=1))}super.updateMatrixWorld(e)}},vg=class extends ye{constructor(){super(new wo(1e5,1e5,2,2),new Gi({visible:!1,wireframe:!0,side:Ci,transparent:!0,opacity:.1,toneMapped:!1})),this.isTransformControlsPlane=!0,this.type="TransformControlsPlane"}updateMatrixWorld(e){let t=this.space;switch(this.position.copy(this.worldPosition),this.mode==="scale"&&(t="local"),hf.copy(Ul).applyQuaternion(t==="local"?this.worldQuaternion:ff),Nl.copy(Bo).applyQuaternion(t==="local"?this.worldQuaternion:ff),Fl.copy(kl).applyQuaternion(t==="local"?this.worldQuaternion:ff),Wt.copy(Nl),this.mode){case"translate":case"scale":switch(this.axis){case"X":Wt.copy(this.eye).cross(hf),ts.copy(hf).cross(Wt);break;case"Y":Wt.copy(this.eye).cross(Nl),ts.copy(Nl).cross(Wt);break;case"Z":Wt.copy(this.eye).cross(Fl),ts.copy(Fl).cross(Wt);break;case"XY":ts.copy(Fl);break;case"YZ":ts.copy(hf);break;case"XZ":Wt.copy(Fl),ts.copy(Nl);break;case"XYZ":case"E":ts.set(0,0,0);break}break;default:ts.set(0,0,0)}ts.length()===0?this.quaternion.copy(this.cameraQuaternion):(mf.lookAt(_n.set(0,0,0),ts,Wt),this.quaternion.setFromRotationMatrix(mf)),super.updateMatrixWorld(e)}};var sF=new Float64Array(1),l_e=new Int32Array(sF.buffer);function bg(n,e){if(e===$m)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===$a||e===Cl){let t=n.getIndex();if(t===null){let s=[],o=n.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)s.push(a);n.setIndex(s),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,r=[];if(e===$a)for(let s=1;s<=i;s++)r.push(t.getX(0)),r.push(t.getX(s)),r.push(t.getX(s+1));else for(let s=0;s<i;s++)s%2===0?(r.push(t.getX(s)),r.push(t.getX(s+1)),r.push(t.getX(s+2))):(r.push(t.getX(s+2)),r.push(t.getX(s+1)),r.push(t.getX(s)));return r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(r),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function vw(n){let e=new Map,t=new Map,i=n.clone();return bw(n,i,function(r,s){e.set(s,r),t.set(r,s)}),i.traverse(function(r){if(!r.isSkinnedMesh)return;let s=r,o=e.get(r),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(c){return t.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),i}function bw(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)bw(n.children[i],e.children[i],t)}var gf=class extends Cn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ig(t)}),this.register(function(t){return new Rg(t)}),this.register(function(t){return new Cg(t)}),this.register(function(t){return new Bg(t)}),this.register(function(t){return new zg(t)}),this.register(function(t){return new Gg(t)}),this.register(function(t){return new Lg(t)}),this.register(function(t){return new Dg(t)}),this.register(function(t){return new Og(t)}),this.register(function(t){return new Ng(t)}),this.register(function(t){return new Ag(t)}),this.register(function(t){return new Fg(t)}),this.register(function(t){return new Pg(t)}),this.register(function(t){return new kg(t)}),this.register(function(t){return new Ug(t)}),this.register(function(t){return new Eg(t)}),this.register(function(t){return new xf(t,xt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new xf(t,xt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Hg(t)})}load(e,t,i,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=gr.extractUrlBase(e);o=gr.resolveURL(l,this.path)}else o=gr.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){r?r(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Ri(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,o,function(u){t(u),s.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,r){let s,o={},a={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===ww){try{o[xt.KHR_BINARY_GLTF]=new Vg(e)}catch(p){r&&r(p);return}s=JSON.parse(o[xt.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Yg(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let p=this.pluginCallbacks[u](l);p.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[p.name]=p,o[p.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let p=s.extensionsUsed[u],h=s.extensionsRequired||[];switch(p){case xt.KHR_MATERIALS_UNLIT:o[p]=new wg;break;case xt.KHR_DRACO_MESH_COMPRESSION:o[p]=new $g(s,this.dracoLoader);break;case xt.KHR_TEXTURE_TRANSFORM:o[p]=new Wg;break;case xt.KHR_MESH_QUANTIZATION:o[p]=new qg;break;default:h.indexOf(p)>=0&&a[p]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+p+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(i,r)}parseAsync(e,t){let i=this;return new Promise(function(r,s){i.parse(e,t,r,s)})}};function oF(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function hn(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var xt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Eg=class{constructor(e){this.parser=e,this.name=xt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){let s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,r=t.cache.get(i);if(r)return r;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,u=new Pe(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],_i);let p=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ts(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ys(u),l.distance=p;break;case"spot":l=new Ro(u),l.distance=p,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ns(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),r=Promise.resolve(l),t.cache.add(i,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,s=i.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return i._getNodeRef(t.cache,a,c)})}},wg=class{constructor(){this.name=xt.KHR_MATERIALS_UNLIT}getMaterialType(){return Gi}extendParams(e,t,i){let r=[];e.color=new Pe(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],_i),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(i.assignTexture(e,"map",s.baseColorTexture,ft))}return Promise.all(r)}},Ag=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=hn(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},Ig=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return hn(this.parser,e,this.name)!==null?vi:null}extendMaterialParams(e,t){let i=hn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let s=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Be(s,s)}return Promise.all(r)}},Rg=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return hn(this.parser,e,this.name)!==null?vi:null}extendMaterialParams(e,t){let i=hn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(r)}},Cg=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return hn(this.parser,e,this.name)!==null?vi:null}extendMaterialParams(e,t){let i=hn(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},Pg=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return hn(this.parser,e,this.name)!==null?vi:null}extendMaterialParams(e,t){let i=hn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(r)}},Lg=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SHEEN}getMaterialType(e){return hn(this.parser,e,this.name)!==null?vi:null}extendMaterialParams(e,t){let i=hn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];if(t.sheenColor=new Pe(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let s=i.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],_i)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,ft)),i.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(r)}},Dg=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return hn(this.parser,e,this.name)!==null?vi:null}extendMaterialParams(e,t){let i=hn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(r)}},Og=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_VOLUME}getMaterialType(e){return hn(this.parser,e,this.name)!==null?vi:null}extendMaterialParams(e,t){let i=hn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let s=i.attenuationColor||[1,1,1];return t.attenuationColor=new Pe().setRGB(s[0],s[1],s[2],_i),Promise.all(r)}},Ng=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IOR}getMaterialType(e){return hn(this.parser,e,this.name)!==null?vi:null}extendMaterialParams(e,t){let i=hn(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Fg=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return hn(this.parser,e,this.name)!==null?vi:null}extendMaterialParams(e,t){let i=hn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let s=i.specularColorFactor||[1,1,1];return t.specularColor=new Pe().setRGB(s[0],s[1],s[2],_i),i.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,ft)),Promise.all(r)}},Ug=class{constructor(e){this.parser=e,this.name=xt.EXT_MATERIALS_BUMP}getMaterialType(e){return hn(this.parser,e,this.name)!==null?vi:null}extendMaterialParams(e,t){let i=hn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(r)}},kg=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return hn(this.parser,e,this.name)!==null?vi:null}extendMaterialParams(e,t){let i=hn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(r)}},Bg=class{constructor(e){this.parser=e,this.name=xt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,r=i.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},zg=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}},Gg=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}},xf=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let r=i.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let c=r.byteOffset||0,l=r.byteLength||0,u=r.count,p=r.byteStride,h=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,p,h,r.mode,r.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*p);return o.decodeGltfBuffer(new Uint8Array(f),u,p,h,r.mode,r.filter),f})})}else return null}},Hg=class{constructor(e){this.name=xt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let r=t.meshes[i.mesh];for(let l of r.primitives)if(l.mode!==Yi.TRIANGLES&&l.mode!==Yi.TRIANGLE_STRIP&&l.mode!==Yi.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),p=u.isGroup?u.children:[u],h=l[0].count,f=[];for(let m of p){let _=new De,g=new O,x=new Tt,T=new O(1,1,1),v=new tl(m.geometry,m.material,h);for(let A=0;A<h;A++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,A),c.ROTATION&&x.fromBufferAttribute(c.ROTATION,A),c.SCALE&&T.fromBufferAttribute(c.SCALE,A),v.setMatrixAt(A,_.compose(g,x,T));let b=null;for(let A in c)if(A==="_COLOR_0"){let M=c[A];v.instanceColor=new xs(M.array,M.itemSize,M.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(b===null){let d=v.geometry;b=new It,b.name=d.name;for(let S in d.attributes)b.setAttribute(S,d.attributes[S]);for(let S in d.morphAttributes)b.morphAttributes[S]=d.morphAttributes[S];d.index!==null&&b.setIndex(d.index),b.morphTargetsRelative=d.morphTargetsRelative;for(let S of d.groups)b.addGroup(S.start,S.count,S.materialIndex);d.boundingBox!==null&&(b.boundingBox=d.boundingBox.clone()),d.boundingSphere!==null&&(b.boundingSphere=d.boundingSphere.clone()),b.drawRange.start=d.drawRange.start,b.drawRange.count=d.drawRange.count,b.userData=Object.assign({},d.userData),v.geometry=b}let M=c[A];b.setAttribute(A,new xs(M.array,M.itemSize,M.normalized))}Ot.prototype.copy.call(v,m),this.parser.assignFinalMaterial(v),f.push(v)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},ww="glTF",Bl=12,Mw={JSON:1313821514,BIN:5130562},Vg=class{constructor(e){this.name=xt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Bl),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ww)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Bl,s=new DataView(e,Bl),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let c=s.getUint32(o,!0);if(o+=4,c===Mw.JSON){let l=new Uint8Array(e,Bl+o,a);this.content=i.decode(l)}else if(c===Mw.BIN){let l=Bl+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},$g=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=xt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let p=Xg[u]||u.toLowerCase();a[p]=o[u]}for(let u in e.attributes){let p=Xg[u]||u.toLowerCase();if(o[u]!==void 0){let h=i.accessors[e.attributes[u]],f=Ka[h.componentType];l[p]=f.name,c[p]=h.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(p,h){r.decodeDracoFile(u,function(f){for(let m in f.attributes){let _=f.attributes[m],g=c[m];g!==void 0&&(_.normalized=g)}p(f)},a,l,_i,h)})})}},Wg=class{constructor(){this.name=xt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},qg=class{constructor(){this.name=xt.KHR_MESH_QUANTIZATION}},yf=class extends qr{constructor(e,t,i,r){super(e,t,i,r)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=i[s+o];return t}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=r-t,p=(i-t)/u,h=p*p,f=h*p,m=e*l,_=m-l,g=-2*f+3*h,x=f-h,T=1-g,v=x-h+p;for(let b=0;b!==a;b++){let A=o[_+b+a],M=o[_+b+c]*u,d=o[m+b+a],S=o[m+b]*u;s[b]=T*A+v*M+g*d+x*S}return s}},aF=new Tt,jg=class extends yf{interpolate_(e,t,i,r){let s=super.interpolate_(e,t,i,r);return aF.fromArray(s).normalize().toArray(s),s}},Yi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ka={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Sw={9728:Yt,9729:Fn,9984:Ha,9985:dh,9986:Sl,9987:Yr},Tw={33071:yi,33648:wa,10497:pr},Mg={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Xg={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},no={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},cF={CUBICSPLINE:void 0,LINEAR:bo,STEP:vo},Sg={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function lF(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new bs({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Xr})),n.DefaultMaterial}function zo(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function ns(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function uF(n,e,t){let i=!1,r=!1,s=!1;for(let l=0,u=e.length;l<u;l++){let p=e[l];if(p.POSITION!==void 0&&(i=!0),p.NORMAL!==void 0&&(r=!0),p.COLOR_0!==void 0&&(s=!0),i&&r&&s)break}if(!i&&!r&&!s)return Promise.resolve(n);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let p=e[l];if(i){let h=p.POSITION!==void 0?t.getDependency("accessor",p.POSITION):n.attributes.position;o.push(h)}if(r){let h=p.NORMAL!==void 0?t.getDependency("accessor",p.NORMAL):n.attributes.normal;a.push(h)}if(s){let h=p.COLOR_0!==void 0?t.getDependency("accessor",p.COLOR_0):n.attributes.color;c.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],p=l[1],h=l[2];return i&&(n.morphAttributes.position=u),r&&(n.morphAttributes.normal=p),s&&(n.morphAttributes.color=h),n.morphTargetsRelative=!0,n})}function pF(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function hF(n){let e,t=n.extensions&&n.extensions[xt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Tg(t.attributes):e=n.indices+":"+Tg(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,r=n.targets.length;i<r;i++)e+=":"+Tg(n.targets[i]);return e}function Tg(n){let e="",t=Object.keys(n).sort();for(let i=0,r=t.length;i<r;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Kg(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function fF(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var dF=new De,Yg=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new oF,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let i=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);r=i&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||s&&o<98?(this.textureLoader=new Io(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new xl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ri(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:i,userData:{}};return zo(s,a,r),ns(a,r),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let r=i.clone(),s=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())s(u,a.children[l])};return s(i,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let r=e(t[i]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&i.push(s)}return i}getDependency(e,t){let i=e+":"+t,r=this.cache.get(i);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(i,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[xt.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){i.load(gr.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let r=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+r)})}loadAccessor(e){let t=this,i=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=Mg[r.type],a=Ka[r.componentType],c=r.normalized===!0,l=new a(r.count*o);return Promise.resolve(new Gt(l,o,c))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],c=Mg[r.type],l=Ka[r.componentType],u=l.BYTES_PER_ELEMENT,p=u*c,h=r.byteOffset||0,f=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,m=r.normalized===!0,_,g;if(f&&f!==p){let x=Math.floor(h/f),T="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+x+":"+r.count,v=t.cache.get(T);v||(_=new l(a,x*f,r.count*f/u),v=new Da(_,f/u),t.cache.add(T,v)),g=new Oa(v,c,h%f/u,m)}else a===null?_=new l(r.count*c):_=new l(a,h,r.count*c),g=new Gt(_,c,m);if(r.sparse!==void 0){let x=Mg.SCALAR,T=Ka[r.sparse.indices.componentType],v=r.sparse.indices.byteOffset||0,b=r.sparse.values.byteOffset||0,A=new T(o[1],v,r.sparse.count*x),M=new l(o[2],b,r.sparse.count*c);a!==null&&(g=new Gt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let d=0,S=A.length;d<S;d++){let P=A[d];if(g.setX(P,M[d*c]),c>=2&&g.setY(P,M[d*c+1]),c>=3&&g.setZ(P,M[d*c+2]),c>=4&&g.setW(P,M[d*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,i=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let c=i.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,i){let r=this,s=this.json,o=s.textures[e],a=s.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let h=(s.samplers||{})[o.sampler]||{};return u.magFilter=Sw[h.magFilter]||Fn,u.minFilter=Sw[h.minFilter]||Yr,u.wrapS=Tw[h.wrapS]||pr,u.wrapT=Tw[h.wrapT]||pr,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Yt&&u.minFilter!==Fn,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=r.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=i.getDependency("bufferView",o.bufferView).then(function(h){return new Promise(function(f,m){t.parse(h,f,m)})});else{if(o.bufferView!==void 0)c=i.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(h){return new Promise(function(f,m){let _=f;t.isImageBitmapLoader===!0&&(_=function(g){let x=new Rn(g);x.needsUpdate=!0,f(x)}),t.load(gr.resolveURL(h,s.path),_,void 0,m)})})}let p=u.then(function(h){return l===!0&&a.revokeObjectURL(c),ns(h,o),h.userData.mimeType=o.mimeType||fF(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=p,p}assignTexture(e,t,i,r){let s=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),s.extensions[xt.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[xt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=s.associations.get(o);o=s.extensions[xt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new fr,Un.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(a,c)),i=c}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new li,Un.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(a,c)),i=c}if(r||s||o){let a="ClonedMaterial:"+i.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=i.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return bs}loadMaterial(e){let t=this,i=this.json,r=this.extensions,s=i.materials[e],o,a={},c=s.extensions||{},l=[];if(c[xt.KHR_MATERIALS_UNLIT]){let p=r[xt.KHR_MATERIALS_UNLIT];o=p.getMaterialType(),l.push(p.extendParams(a,s,t))}else{let p=s.pbrMetallicRoughness||{};if(a.color=new Pe(1,1,1),a.opacity=1,Array.isArray(p.baseColorFactor)){let h=p.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],_i),a.opacity=h[3]}p.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",p.baseColorTexture,ft)),a.metalness=p.metallicFactor!==void 0?p.metallicFactor:1,a.roughness=p.roughnessFactor!==void 0?p.roughnessFactor:1,p.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",p.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",p.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Ci);let u=s.alphaMode||Sg.OPAQUE;if(u===Sg.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Sg.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Gi&&(l.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Be(1,1),s.normalTexture.scale!==void 0)){let p=s.normalTexture.scale;a.normalScale.set(p,p)}if(s.occlusionTexture!==void 0&&o!==Gi&&(l.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Gi){let p=s.emissiveFactor;a.emissive=new Pe().setRGB(p[0],p[1],p[2],_i)}return s.emissiveTexture!==void 0&&o!==Gi&&l.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,ft)),Promise.all(l).then(function(){let p=new o(a);return s.name&&(p.name=s.name),ns(p,s),t.associations.set(p,{materials:e}),s.extensions&&zo(r,p,s),p})}createUniqueName(e){let t=Lt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let i=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,i),t+"_"+i}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,i=this.extensions,r=this.primitiveCache;function s(a){return i[xt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Ew(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=hF(l),p=r[u];if(p)o.push(p.promise);else{let h;l.extensions&&l.extensions[xt.KHR_DRACO_MESH_COMPRESSION]?h=s(l):h=Ew(new It,l,t),l.mode===Yi.TRIANGLE_STRIP?h=h.then(f=>bg(f,Cl)):l.mode===Yi.TRIANGLE_FAN&&(h=h.then(f=>bg(f,$a))),r[u]={primitive:l,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,r=this.extensions,s=i.meshes[e],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?lF(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],p=[];for(let f=0,m=u.length;f<m;f++){let _=u[f],g=o[f],x,T=l[f];if(g.mode===Yi.TRIANGLES||g.mode===Yi.TRIANGLE_STRIP||g.mode===Yi.TRIANGLE_FAN||g.mode===void 0){let v=s.isSkinnedMesh===!0,b=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");v&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=v&&b?new So(_,T):new ye(_,T),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(g.mode===Yi.LINES)x=new Vr(_,T);else if(g.mode===Yi.LINE_STRIP)x=new Yn(_,T);else if(g.mode===Yi.LINE_LOOP)x=new nl(_,T);else if(g.mode===Yi.POINTS)x=new ys(_,T);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(x.geometry.morphAttributes).length>0&&pF(x,s),x.name=t.createUniqueName(s.name||"mesh_"+e),ns(x,s),g.extensions&&zo(r,x,g),t.assignFinalMaterial(x),p.push(x)}for(let f=0,m=p.length;f<m;f++)t.associations.set(p[f],{meshes:e,primitives:f});if(p.length===1)return s.extensions&&zo(r,p[0],s),p[0];let h=new Xn;s.extensions&&zo(r,h,s),t.associations.set(h,{meshes:e});for(let f=0,m=p.length;f<m;f++)h.add(p[f]);return h})}loadCamera(e){let t,i=this.json.cameras[e],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Sn(yn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new Co(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),ns(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let r=0,s=t.joints.length;r<s;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){let s=r.pop(),o=r,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let p=o[l];if(p){a.push(p);let h=new De;s!==null&&h.fromArray(s.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new To(a,c)})}loadAnimation(e){let t=this.json,i=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let p=0,h=r.channels.length;p<h;p++){let f=r.channels[p],m=r.samplers[f.sampler],_=f.target,g=_.node,x=r.parameters!==void 0?r.parameters[m.input]:m.input,T=r.parameters!==void 0?r.parameters[m.output]:m.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",x)),c.push(this.getDependency("accessor",T)),l.push(m),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(p){let h=p[0],f=p[1],m=p[2],_=p[3],g=p[4],x=[];for(let v=0,b=h.length;v<b;v++){let A=h[v],M=f[v],d=m[v],S=_[v],P=g[v];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let C=i._createAnimationTracks(A,M,d,S,P);if(C)for(let D=0;D<C.length;D++)x.push(C[D])}let T=new Ao(s,void 0,x);return ns(T,r),T})}createNodeMesh(e){let t=this.json,i=this,r=t.nodes[e];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(s){let o=i._getNodeRef(i.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=r.weights.length;c<l;c++)a.morphTargetInfluences[c]=r.weights[c]}),o})}loadNode(e){let t=this.json,i=this,r=t.nodes[e],s=i._loadNodeShallow(e),o=[],a=r.children||[];for(let l=0,u=a.length;l<u;l++)o.push(i.getDependency("node",a[l]));let c=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){let u=l[0],p=l[1],h=l[2];h!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(h,dF)});for(let f=0,m=p.length;f<m;f++)u.add(p[f]);if(u.userData.pivot!==void 0&&p.length>0){let f=u.userData.pivot,m=p[0];u.pivot=new O().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],m.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],c=r._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(l){return r._getNodeRef(r.cameraCache,s.camera,l)})),r._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(s.isBone===!0?u=new gs:l.length>1?u=new Xn:l.length===1?u=l[0]:u=new Ot,u!==l[0])for(let p=0,h=l.length;p<h;p++)u.add(l[p]);if(s.name&&(u.userData.name=s.name,u.name=o),ns(u,s),s.extensions&&zo(i,u,s),s.matrix!==void 0){let p=new De;p.fromArray(s.matrix),u.applyMatrix4(p)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){let p=r.associations.get(u);r.associations.set(u,{...p})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],r=this,s=new Xn;i.name&&(s.name=r.createUniqueName(i.name)),ns(s,i),i.extensions&&zo(t,s,i);let o=i.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(r.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,p=c.length;u<p;u++){let h=c[u];h.parent!==null?s.add(vw(h)):s.add(h)}let l=u=>{let p=new Map;for(let[h,f]of r.associations)(h instanceof Un||h instanceof Rn)&&p.set(h,f);return u.traverse(h=>{let f=r.associations.get(h);f!=null&&p.set(h,f)}),p};return r.associations=l(s),s})}_createAnimationTracks(e,t,i,r,s){let o=[],a=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}no[s.path]===no.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let u;switch(no[s.path]){case no.weights:u=dr;break;case no.rotation:u=mr;break;case no.translation:case no.scale:u=jr;break;default:i.itemSize===1?u=dr:u=jr;break}let p=r.interpolation!==void 0?cF[r.interpolation]:bo,h=this._getArrayFromAccessor(i);for(let f=0,m=c.length;f<m;f++){let _=new u(c[f]+"."+no[s.path],t.array,h,p);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Kg(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*i;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let r=this instanceof mr?jg:yf;return new r(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function mF(n,e,t){let i=e.attributes,r=new Kn;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(r.set(new O(c[0],c[1],c[2]),new O(l[0],l[1],l[2])),a.normalized){let u=Kg(Ka[a.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new O,c=new O;for(let l=0,u=s.length;l<u;l++){let p=s[l];if(p.POSITION!==void 0){let h=t.json.accessors[p.POSITION],f=h.min,m=h.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),h.normalized){let _=Kg(Ka[h.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}n.boundingBox=r;let o=new Ai;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,n.boundingSphere=o}function Ew(n,e,t){let i=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(c){n.setAttribute(a,c)})}for(let o in i){let a=Xg[o]||o.toLowerCase();a in n.attributes||r.push(s(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});r.push(o)}return tt.workingColorSpace!==_i&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${tt.workingColorSpace}" not supported.`),ns(n,e),mF(n,e,t),Promise.all(r).then(function(){return e.targets!==void 0?uF(n,e.targets,t):n})}var gF=/^[og]\s*(.+)?/,xF=/^mtllib /,yF=/^usemtl /,_F=/^usemap /,_f=/\s+/,Aw=new O,Zg=new O,Iw=new O,Rw=new O,Zi=new O,vf=new Pe;function vF(){let n={objects:[],object:{},vertices:[],normals:[],colors:[],uvs:[],materials:{},materialLibraries:[],startObject:function(e,t){if(this.object&&this.object.fromDeclaration===!1){this.object.name=e,this.object.fromDeclaration=t!==!1;return}let i=this.object&&typeof this.object.currentMaterial=="function"?this.object.currentMaterial():void 0;if(this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0),this.object={name:e||"",fromDeclaration:t!==!1,geometry:{vertices:[],normals:[],colors:[],uvs:[],hasUVIndices:!1},materials:[],smooth:!0,startMaterial:function(r,s){let o=this._finalize(!1);o&&(o.inherited||o.groupCount<=0)&&this.materials.splice(o.index,1);let a={index:this.materials.length,name:r||"",mtllib:Array.isArray(s)&&s.length>0?s[s.length-1]:"",smooth:o!==void 0?o.smooth:this.smooth,groupStart:o!==void 0?o.groupEnd:0,groupEnd:-1,groupCount:-1,inherited:!1,clone:function(c){let l={index:typeof c=="number"?c:this.index,name:this.name,mtllib:this.mtllib,smooth:this.smooth,groupStart:0,groupEnd:-1,groupCount:-1,inherited:!1};return l.clone=this.clone.bind(l),l}};return this.materials.push(a),a},currentMaterial:function(){if(this.materials.length>0)return this.materials[this.materials.length-1]},_finalize:function(r){let s=this.currentMaterial();if(s&&s.groupEnd===-1&&(s.groupEnd=this.geometry.vertices.length/3,s.groupCount=s.groupEnd-s.groupStart,s.inherited=!1),r&&this.materials.length>1)for(let o=this.materials.length-1;o>=0;o--)this.materials[o].groupCount<=0&&this.materials.splice(o,1);return r&&this.materials.length===0&&this.materials.push({name:"",smooth:this.smooth}),s}},i&&i.name&&typeof i.clone=="function"){let r=i.clone(0);r.inherited=!0,this.object.materials.push(r)}this.objects.push(this.object)},finalize:function(){this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0)},parseVertexIndex:function(e,t){let i=parseInt(e,10);return(i>=0?i-1:i+t/3)*3},parseNormalIndex:function(e,t){let i=parseInt(e,10);return(i>=0?i-1:i+t/3)*3},parseUVIndex:function(e,t){let i=parseInt(e,10);return(i>=0?i-1:i+t/2)*2},addVertex:function(e,t,i){let r=this.vertices,s=this.object.geometry.vertices;s.push(r[e+0],r[e+1],r[e+2]),s.push(r[t+0],r[t+1],r[t+2]),s.push(r[i+0],r[i+1],r[i+2])},addVertexPoint:function(e){let t=this.vertices;this.object.geometry.vertices.push(t[e+0],t[e+1],t[e+2])},addVertexLine:function(e){let t=this.vertices;this.object.geometry.vertices.push(t[e+0],t[e+1],t[e+2])},addNormal:function(e,t,i){let r=this.normals,s=this.object.geometry.normals;s.push(r[e+0],r[e+1],r[e+2]),s.push(r[t+0],r[t+1],r[t+2]),s.push(r[i+0],r[i+1],r[i+2])},addFaceNormal:function(e,t,i){let r=this.vertices,s=this.object.geometry.normals;Aw.fromArray(r,e),Zg.fromArray(r,t),Iw.fromArray(r,i),Zi.subVectors(Iw,Zg),Rw.subVectors(Aw,Zg),Zi.cross(Rw),Zi.normalize(),s.push(Zi.x,Zi.y,Zi.z),s.push(Zi.x,Zi.y,Zi.z),s.push(Zi.x,Zi.y,Zi.z)},addColor:function(e,t,i){let r=this.colors,s=this.object.geometry.colors;r[e]!==void 0&&s.push(r[e+0],r[e+1],r[e+2]),r[t]!==void 0&&s.push(r[t+0],r[t+1],r[t+2]),r[i]!==void 0&&s.push(r[i+0],r[i+1],r[i+2])},addUV:function(e,t,i){let r=this.uvs,s=this.object.geometry.uvs;s.push(r[e+0],r[e+1]),s.push(r[t+0],r[t+1]),s.push(r[i+0],r[i+1])},addDefaultUV:function(){let e=this.object.geometry.uvs;e.push(0,0),e.push(0,0),e.push(0,0)},addUVLine:function(e){let t=this.uvs;this.object.geometry.uvs.push(t[e+0],t[e+1])},addFace:function(e,t,i,r,s,o,a,c,l){let u=this.vertices.length,p=this.parseVertexIndex(e,u),h=this.parseVertexIndex(t,u),f=this.parseVertexIndex(i,u);if(this.addVertex(p,h,f),this.addColor(p,h,f),a!==void 0&&a!==""){let m=this.normals.length;p=this.parseNormalIndex(a,m),h=this.parseNormalIndex(c,m),f=this.parseNormalIndex(l,m),this.addNormal(p,h,f)}else this.addFaceNormal(p,h,f);if(r!==void 0&&r!==""){let m=this.uvs.length;p=this.parseUVIndex(r,m),h=this.parseUVIndex(s,m),f=this.parseUVIndex(o,m),this.addUV(p,h,f),this.object.geometry.hasUVIndices=!0}else this.addDefaultUV()},addPointGeometry:function(e){this.object.geometry.type="Points";let t=this.vertices.length;for(let i=0,r=e.length;i<r;i++){let s=this.parseVertexIndex(e[i],t);this.addVertexPoint(s),this.addColor(s)}},addLineGeometry:function(e,t){this.object.geometry.type="Line";let i=this.vertices.length,r=this.uvs.length;for(let s=0,o=e.length-1;s<o;s++)this.addVertexLine(this.parseVertexIndex(e[s],i)),this.addVertexLine(this.parseVertexIndex(e[s+1],i));for(let s=0,o=t.length-1;s<o;s++)this.addUVLine(this.parseUVIndex(t[s],r)),this.addUVLine(this.parseUVIndex(t[s+1],r))}};return n.startObject("",!1),n}var bf=class extends Cn{constructor(e){super(e),this.materials=null}load(e,t,i,r){let s=this,o=new Ri(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(s.parse(a))}catch(c){r?r(c):console.error(c),s.manager.itemError(e)}},i,r)}setMaterials(e){return this.materials=e,this}parse(e){let t=new vF;e.indexOf(`\r
`)!==-1&&(e=e.replace(/\r\n/g,`
`)),e.indexOf(`\\
`)!==-1&&(e=e.replace(/\\\n/g,""));let i=e.split(`
`),r=[];for(let a=0,c=i.length;a<c;a++){let l=i[a].trimStart();if(l.length===0)continue;let u=l.charAt(0);if(u!=="#")if(u==="v"){let p=l.split(_f);switch(p[0]){case"v":t.vertices.push(parseFloat(p[1]),parseFloat(p[2]),parseFloat(p[3])),p.length>=7?(vf.setRGB(parseFloat(p[4]),parseFloat(p[5]),parseFloat(p[6]),ft),t.colors.push(vf.r,vf.g,vf.b)):t.colors.push(void 0,void 0,void 0);break;case"vn":t.normals.push(parseFloat(p[1]),parseFloat(p[2]),parseFloat(p[3]));break;case"vt":t.uvs.push(parseFloat(p[1]),parseFloat(p[2]));break}}else if(u==="f"){let h=l.slice(1).trim().split(_f),f=[];for(let _=0,g=h.length;_<g;_++){let x=h[_];if(x.length>0){let T=x.split("/");f.push(T)}}let m=f[0];for(let _=1,g=f.length-1;_<g;_++){let x=f[_],T=f[_+1];t.addFace(m[0],x[0],T[0],m[1],x[1],T[1],m[2],x[2],T[2])}}else if(u==="l"){let p=l.substring(1).trim().split(_f),h=[],f=[];if(l.indexOf("/")===-1)h=p;else for(let m=0,_=p.length;m<_;m++){let g=p[m].split("/");g[0]!==""&&h.push(g[0]),g[1]!==""&&f.push(g[1])}t.addLineGeometry(h,f)}else if(u==="p"){let h=l.slice(1).trim().split(_f);t.addPointGeometry(h)}else if((r=gF.exec(l))!==null){let p=(" "+r[0].slice(1).trim()).slice(1);t.startObject(p)}else if(yF.test(l))t.object.startMaterial(l.substring(7).trim(),t.materialLibraries);else if(xF.test(l))t.materialLibraries.push(l.substring(7).trim());else if(_F.test(l))console.warn('THREE.OBJLoader: Rendering identifier "usemap" not supported. Textures must be defined in MTL files.');else if(u==="s"){if(r=l.split(" "),r.length>1){let h=r[1].trim().toLowerCase();t.object.smooth=h!=="0"&&h!=="off"}else t.object.smooth=!0;let p=t.object.currentMaterial();p&&(p.smooth=t.object.smooth)}else{if(l==="\0")continue;console.warn('THREE.OBJLoader: Unexpected line: "'+l+'"')}}t.finalize();let s=new Xn;if(s.materialLibraries=[].concat(t.materialLibraries),!(t.objects.length===1&&t.objects[0].geometry.vertices.length===0)===!0)for(let a=0,c=t.objects.length;a<c;a++){let l=t.objects[a],u=l.geometry,p=l.materials,h=u.type==="Line",f=u.type==="Points",m=!1;if(u.vertices.length===0)continue;let _=new It;_.setAttribute("position",new Ke(u.vertices,3)),u.normals.length>0&&_.setAttribute("normal",new Ke(u.normals,3)),u.colors.length>0&&(m=!0,_.setAttribute("color",new Ke(u.colors,3))),u.hasUVIndices===!0&&_.setAttribute("uv",new Ke(u.uvs,2));let g=[];for(let T=0,v=p.length;T<v;T++){let b=p[T],A=b.name+"_"+b.smooth+"_"+m,M=t.materials[A];if(this.materials!==null){if(M=this.materials.create(b.name),h&&M&&!(M instanceof li)){let d=new li;Un.prototype.copy.call(d,M),d.color.copy(M.color),M=d}else if(f&&M&&!(M instanceof fr)){let d=new fr({size:10,sizeAttenuation:!1});Un.prototype.copy.call(d,M),d.color.copy(M.color),d.map=M.map,M=d}}M===void 0&&(h?M=new li:f?M=new fr({size:1,sizeAttenuation:!1}):M=new Wr,M.name=b.name,M.flatShading=!b.smooth,M.vertexColors=m,t.materials[A]=M),g.push(M)}let x;if(g.length>1){for(let T=0,v=p.length;T<v;T++){let b=p[T];_.addGroup(b.groupStart,b.groupCount,T)}h?x=new Vr(_,g):f?x=new ys(_,g):x=new ye(_,g)}else h?x=new Vr(_,g[0]):f?x=new ys(_,g[0]):x=new ye(_,g[0]);x.name=l.name,s.add(x)}else if(t.vertices.length>0){let a=new fr({size:1,sizeAttenuation:!1}),c=new It;c.setAttribute("position",new Ke(t.vertices,3)),t.colors.length>0&&t.colors[0]!==void 0&&(c.setAttribute("color",new Ke(t.colors,3)),a.vertexColors=!0);let l=new ys(c,a);s.add(l)}return s}};var Mf=class extends Cn{constructor(e){super(e)}load(e,t,i,r){let s=this,o=new Ri(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(s.parse(a))}catch(c){r?r(c):console.error(c),s.manager.itemError(e)}},i,r)}parse(e){function t(l){let u=new DataView(l),p=32/8*3+32/8*3*3+16/8,h=u.getUint32(80,!0);if(80+32/8+h*p===u.byteLength)return!0;let m=[115,111,108,105,100];for(let _=0;_<5;_++)if(i(m,u,_))return!1;return!0}function i(l,u,p){for(let h=0,f=l.length;h<f;h++)if(l[h]!==u.getUint8(p+h))return!1;return!0}function r(l){let u=new DataView(l),p=u.getUint32(80,!0),h,f,m,_=!1,g,x,T,v,b;for(let D=0;D<=70;D++)u.getUint32(D,!1)==1129270351&&u.getUint8(D+4)==82&&u.getUint8(D+5)==61&&(_=!0,g=new Float32Array(p*3*3),x=u.getUint8(D+6)/255,T=u.getUint8(D+7)/255,v=u.getUint8(D+8)/255,b=u.getUint8(D+9)/255);let A=84,M=50,d=new It,S=new Float32Array(p*3*3),P=new Float32Array(p*3*3),C=new Pe;for(let D=0;D<p;D++){let U=A+D*M,N=u.getFloat32(U,!0),k=u.getFloat32(U+4,!0),$=u.getFloat32(U+8,!0);if(_){let Z=u.getUint16(U+48,!0);(Z&32768)===0?(h=(Z&31)/31,f=(Z>>5&31)/31,m=(Z>>10&31)/31):(h=x,f=T,m=v)}for(let Z=1;Z<=3;Z++){let W=U+Z*12,Q=D*3*3+(Z-1)*3;S[Q]=u.getFloat32(W,!0),S[Q+1]=u.getFloat32(W+4,!0),S[Q+2]=u.getFloat32(W+8,!0),P[Q]=N,P[Q+1]=k,P[Q+2]=$,_&&(C.setRGB(h,f,m,ft),g[Q]=C.r,g[Q+1]=C.g,g[Q+2]=C.b)}}return d.setAttribute("position",new Gt(S,3)),d.setAttribute("normal",new Gt(P,3)),_&&(d.setAttribute("color",new Gt(g,3)),d.hasColors=!0,d.alpha=b),d}function s(l){let u=new It,p=/solid([\s\S]*?)endsolid/g,h=/facet([\s\S]*?)endfacet/g,f=/solid\s(.+)/,m=0,_=/[\s]+([+-]?(?:\d*)(?:\.\d*)?(?:[eE][+-]?\d+)?)/.source,g=new RegExp("vertex"+_+_+_,"g"),x=new RegExp("normal"+_+_+_,"g"),T=[],v=[],b=[],A=new O,M,d=0,S=0,P=0;for(;(M=p.exec(l))!==null;){S=P;let C=M[0],D=(M=f.exec(C))!==null?M[1]:"";for(b.push(D);(M=h.exec(C))!==null;){let k=0,$=0,Z=M[0];for(;(M=x.exec(Z))!==null;)A.x=parseFloat(M[1]),A.y=parseFloat(M[2]),A.z=parseFloat(M[3]),$++;for(;(M=g.exec(Z))!==null;)T.push(parseFloat(M[1]),parseFloat(M[2]),parseFloat(M[3])),v.push(A.x,A.y,A.z),k++,P++;$!==1&&console.error("THREE.STLLoader: Something isn't right with the normal of face number "+m),k!==3&&console.error("THREE.STLLoader: Something isn't right with the vertices of face number "+m),m++}let U=S,N=P-S;u.userData.groupNames=b,u.addGroup(U,N,d),d++}return u.setAttribute("position",new Ke(T,3)),u.setAttribute("normal",new Ke(v,3)),u}function o(l){return typeof l!="string"?new TextDecoder().decode(l):l}function a(l){if(typeof l=="string"){let u=new Uint8Array(l.length);for(let p=0;p<l.length;p++)u[p]=l.charCodeAt(p)&255;return u.buffer||u}else return l}let c=a(e);return t(c)?r(c):s(o(e))}};var Di=new Pe,Sf=class extends Cn{constructor(e){super(e),this.propertyNameMapping={},this.customPropertyMapping={}}load(e,t,i,r){let s=this,o=new Ri(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(s.parse(a))}catch(c){r?r(c):console.error(c),s.manager.itemError(e)}},i,r)}setPropertyNameMapping(e){this.propertyNameMapping=e}setCustomPropertyNameMapping(e){this.customPropertyMapping=e}parse(e){function t(v,b=0){let A=/^ply([\s\S]*)end_header(\r\n|\r|\n)/,M="",d=A.exec(v);d!==null&&(M=d[1]);let S={comments:[],elements:[],headerLength:b,objInfo:""},P=M.split(/\r\n|\r|\n/),C;function D(U,N){let k={type:U[0]};return k.type==="list"?(k.name=U[3],k.countType=U[1],k.itemType=U[2]):k.name=U[1],k.name in N&&(k.name=N[k.name]),k}for(let U=0;U<P.length;U++){let N=P[U];if(N=N.trim(),N==="")continue;let k=N.split(/\s+/),$=k.shift();switch(N=k.join(" "),$){case"format":S.format=k[0],S.version=k[1];break;case"comment":S.comments.push(N);break;case"element":C!==void 0&&S.elements.push(C),C={},C.name=k[0],C.count=parseInt(k[1]),C.properties=[];break;case"property":C.properties.push(D(k,T.propertyNameMapping));break;case"obj_info":S.objInfo=N;break;default:console.log("unhandled",$,k)}}return C!==void 0&&S.elements.push(C),S}function i(v,b){switch(b){case"char":case"uchar":case"short":case"ushort":case"int":case"uint":case"int8":case"uint8":case"int16":case"uint16":case"int32":case"uint32":return parseInt(v);case"float":case"double":case"float32":case"float64":return parseFloat(v)}}function r(v,b){let A={};for(let M=0;M<v.length;M++){if(b.empty())return null;if(v[M].type==="list"){let d=[],S=i(b.next(),v[M].countType);for(let P=0;P<S;P++){if(b.empty())return null;d.push(i(b.next(),v[M].itemType))}A[v[M].name]=d}else A[v[M].name]=i(b.next(),v[M].type)}return A}function s(){let v={indices:[],vertices:[],normals:[],uvs:[],faceVertexUvs:[],colors:[],faceVertexColors:[],descriptors:{}};for(let b of Object.keys(T.customPropertyMapping))v[b]=[];return v}function o(v){switch(v){case"int8":case"char":return Zc;case"uint8":case"uchar":return Jc;case"int16":case"short":return Qc;case"uint16":case"ushort":return Gr;case"int32":case"int":return el;case"uint32":case"uint":return qs;case"float32":case"float":return Ke;case"float64":case"double":return Jg}}function a(v){switch(v){case"uchar":case"uint8":return 1/255;case"ushort":case"uint16":return 1/65535;case"float":case"float32":case"double":case"float64":return 1;default:return 1/255}}function c(v){return v==="float"||v==="float32"||v==="double"||v==="float64"}function l(v){function b(Q){for(let j of Q){let se=v.find(de=>de.name===j);if(se)return se}return null}let A=b(["x","px","posx"]),M=b(["y","py","posy"]),d=b(["z","pz","posz"]),S=b(["nx","normalx"]),P=b(["ny","normaly"]),C=b(["nz","normalz"]),D=b(["s","u","texture_u","tx"]),U=b(["t","v","texture_v","ty"]),N=b(["red","diffuse_red","r","diffuse_r"]),k=b(["green","diffuse_green","g","diffuse_g"]),$=b(["blue","diffuse_blue","b","diffuse_b"]),Z=b(["texcoord"]),W={};for(let Q of Object.keys(T.customPropertyMapping)){let se=T.customPropertyMapping[Q].map(Le=>v.find(te=>te.name===Le)),de=se.filter(Le=>Le).map(Le=>Le.type),Me=de.length>0&&de.every(Le=>Le===de[0]);W[Q]={type:Me?de[0]:"float32",usage:se.every(Le=>Le!==void 0)}}return{position:{names:[A?A.name:"x",M?M.name:"y",d?d.name:"z"],type:A?A.type:"float32",usage:!!(A&&M&&d)},normal:{names:[S?S.name:"nx",P?P.name:"ny",C?C.name:"nz"],type:S?S.type:"float32",usage:!!(S&&P&&C)},uv:{names:[D?D.name:"s",U?U.name:"t"],type:D?D.type:"float32",usage:!!(D&&U)},texcoord:{type:Z?Z.itemType:"float32",usage:!!Z},color:{names:[N?N.name:"red",k?k.name:"green",$?$.name:"blue"],type:N?N.type:"uchar",usage:!!(N&&k&&$)},custom:W}}function u(v,b){let A=s(),M=/end_header\s+(\S[\s\S]*\S|\S)\s*$/,d,S;(S=M.exec(v))!==null?d=S[1].split(/\s+/):d=[];let P=new Qg(d);e:for(let C=0;C<b.elements.length;C++){let D=b.elements[C],U=l(D.properties);A.descriptors[D.name]=U;for(let N=0;N<D.count;N++){let k=r(D.properties,P);if(!k)break e;h(A,D.name,k,U)}}return p(A)}function p(v){let b=new It,A=v.descriptors.vertex;v.indices.length>0&&b.setIndex(v.indices);let M=o(A?A.position.type:"float32");if(b.setAttribute("position",new M(v.vertices,3)),v.normals.length>0){let d=o(A.normal.type);b.setAttribute("normal",new d(v.normals,3))}if(v.uvs.length>0){let d=o(A.uv.type);b.setAttribute("uv",new d(v.uvs,2))}if(v.colors.length>0){let d=A.color.type,S=!c(d),P=o(d);b.setAttribute("color",new P(v.colors,3,S))}for(let d of Object.keys(T.customPropertyMapping))if(v[d].length>0){let S=o(A.custom[d].type);b.setAttribute(d,new S(v[d],T.customPropertyMapping[d].length))}if(v.faceVertexUvs.length>0||v.faceVertexColors.length>0){if(b=b.toNonIndexed(),v.faceVertexUvs.length>0){let d=o(v.descriptors.face.texcoord.type);b.setAttribute("uv",new d(v.faceVertexUvs,2))}if(v.faceVertexColors.length>0){let d=v.descriptors.face.color.type,S=!c(d),P=o(d);b.setAttribute("color",new P(v.faceVertexColors,3,S))}}return b.computeBoundingSphere(),b}function h(v,b,A,M){if(b==="vertex"){let{position:d,normal:S,uv:P,color:C}=M;if(d.usage&&v.vertices.push(A[d.names[0]],A[d.names[1]],A[d.names[2]]),S.usage&&v.normals.push(A[S.names[0]],A[S.names[1]],A[S.names[2]]),P.usage&&v.uvs.push(A[P.names[0]],A[P.names[1]]),C.usage){let D=a(C.type),U=c(C.type);Di.setRGB(A[C.names[0]]*D,A[C.names[1]]*D,A[C.names[2]]*D,ft);let N=1/D;v.colors.push(U?Di.r:Math.round(Di.r*N),U?Di.g:Math.round(Di.g*N),U?Di.b:Math.round(Di.b*N))}for(let D of Object.keys(T.customPropertyMapping))for(let U of T.customPropertyMapping[D])v[D].push(A[U])}else if(b==="face"){let d=A.vertex_indices||A.vertex_index,S=A.texcoord;d.length===3?(v.indices.push(d[0],d[1],d[2]),S&&S.length===6&&(v.faceVertexUvs.push(S[0],S[1]),v.faceVertexUvs.push(S[2],S[3]),v.faceVertexUvs.push(S[4],S[5]))):d.length===4&&(v.indices.push(d[0],d[1],d[2]),v.indices.push(d[0],d[2],d[3]),S&&S.length===8&&(v.faceVertexUvs.push(S[0],S[1]),v.faceVertexUvs.push(S[2],S[3]),v.faceVertexUvs.push(S[4],S[5]),v.faceVertexUvs.push(S[0],S[1]),v.faceVertexUvs.push(S[4],S[5]),v.faceVertexUvs.push(S[6],S[7])));let{color:P}=M;if(P.usage){let C=a(P.type),D=c(P.type);Di.setRGB(A[P.names[0]]*C,A[P.names[1]]*C,A[P.names[2]]*C,ft);let U=1/C,N=D?Di.r:Math.round(Di.r*U),k=D?Di.g:Math.round(Di.g*U),$=D?Di.b:Math.round(Di.b*U);v.faceVertexColors.push(N,k,$),v.faceVertexColors.push(N,k,$),v.faceVertexColors.push(N,k,$),d.length===4&&(v.faceVertexColors.push(N,k,$),v.faceVertexColors.push(N,k,$),v.faceVertexColors.push(N,k,$))}}}function f(v,b){let A={},M=0;for(let d=0;d<b.length;d++){let S=b[d],P=S.valueReader;if(S.type==="list"){let C=[],D=S.countReader.read(v+M);M+=S.countReader.size;for(let U=0;U<D;U++)C.push(P.read(v+M)),M+=P.size;A[S.name]=C}else A[S.name]=P.read(v+M),M+=P.size}return[A,M]}function m(v,b,A){function M(d,S,P){switch(S){case"int8":case"char":return{read:C=>d.getInt8(C),size:1};case"uint8":case"uchar":return{read:C=>d.getUint8(C),size:1};case"int16":case"short":return{read:C=>d.getInt16(C,P),size:2};case"uint16":case"ushort":return{read:C=>d.getUint16(C,P),size:2};case"int32":case"int":return{read:C=>d.getInt32(C,P),size:4};case"uint32":case"uint":return{read:C=>d.getUint32(C,P),size:4};case"float32":case"float":return{read:C=>d.getFloat32(C,P),size:4};case"float64":case"double":return{read:C=>d.getFloat64(C,P),size:8}}}for(let d=0,S=v.length;d<S;d++){let P=v[d];P.type==="list"?(P.countReader=M(b,P.countType,A),P.valueReader=M(b,P.itemType,A)):P.valueReader=M(b,P.type,A)}}function _(v,b){let A=s(),M=b.format==="binary_little_endian",d=new DataView(v,b.headerLength),S,P=0;for(let C=0;C<b.elements.length;C++){let D=b.elements[C],U=D.properties,N=l(U);A.descriptors[D.name]=N,m(U,d,M);for(let k=0;k<D.count;k++){S=f(P,U),P+=S[1];let $=S[0];h(A,D.name,$,N)}}return p(A)}function g(v){let b=0,A=!0,M="",d=[],S=new TextDecoder().decode(v.subarray(0,5)),P=/^ply\r\n/.test(S);do{let C=String.fromCharCode(v[b++]);C!==`
`&&C!=="\r"?M+=C:(M==="end_header"&&(A=!1),M!==""&&(d.push(M),M=""))}while(A&&b<v.length);return P===!0&&b++,{headerText:d.join("\r")+"\r",headerLength:b}}let x,T=this;if(e instanceof ArrayBuffer){let v=new Uint8Array(e),{headerText:b,headerLength:A}=g(v),M=t(b,A);if(M.format==="ascii"){let d=new TextDecoder().decode(v);x=u(d,M)}else x=_(e,M)}else x=u(e,t(e));return x}},Jg=class extends Gt{constructor(e,t,i){super(new Float64Array(e),t,i)}},Qg=class{constructor(e){this.arr=e,this.i=0}empty(){return this.i>=this.arr.length}next(){return this.arr[this.i++]}};var Ji=Uint8Array,Ya=Uint16Array,bF=Int32Array,Cw=new Ji([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Pw=new Ji([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),MF=new Ji([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Lw=function(n,e){for(var t=new Ya(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new bF(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},Dw=Lw(Cw,2),Ow=Dw.b,SF=Dw.r;Ow[28]=258,SF[258]=28;var Nw=Lw(Pw,0),TF=Nw.b,I_e=Nw.r,nx=new Ya(32768);for(Ft=0;Ft<32768;++Ft)As=(Ft&43690)>>1|(Ft&21845)<<1,As=(As&52428)>>2|(As&13107)<<2,As=(As&61680)>>4|(As&3855)<<4,nx[Ft]=((As&65280)>>8|(As&255)<<8)>>1;var As,Ft,zl=(function(n,e,t){for(var i=n.length,r=0,s=new Ya(e);r<i;++r)n[r]&&++s[n[r]-1];var o=new Ya(e);for(r=1;r<e;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(t){a=new Ya(1<<e);var c=15-e;for(r=0;r<i;++r)if(n[r])for(var l=r<<4|n[r],u=e-n[r],p=o[n[r]-1]++<<u,h=p|(1<<u)-1;p<=h;++p)a[nx[p]>>c]=l}else for(a=new Ya(i),r=0;r<i;++r)n[r]&&(a[r]=nx[o[n[r]-1]++]>>15-n[r]);return a}),Gl=new Ji(288);for(Ft=0;Ft<144;++Ft)Gl[Ft]=8;var Ft;for(Ft=144;Ft<256;++Ft)Gl[Ft]=9;var Ft;for(Ft=256;Ft<280;++Ft)Gl[Ft]=7;var Ft;for(Ft=280;Ft<288;++Ft)Gl[Ft]=8;var Ft,Fw=new Ji(32);for(Ft=0;Ft<32;++Ft)Fw[Ft]=5;var Ft;var EF=zl(Gl,9,1);var wF=zl(Fw,5,1),ex=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},_r=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},tx=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},AF=function(n){return(n+7)/8|0},IF=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Ji(n.subarray(e,t))};var RF=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],vr=function(n,e,t){var i=new Error(e||RF[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,vr),!t)throw i;return i},CF=function(n,e,t,i){var r=n.length,s=i?i.length:0,o=r*8,a=!t,c=e.i,l=a||c!=2,u=e.f||0,p=e.p||0,h=e.b||0,f=e.l,m=e.d,_=e.m,g=e.n;if(!r||u&&!f)return a?new Ji(0):t.subarray(0,e.b||0);a&&(t=new Ji(r*3));var x=function(We){var Et=t.length;if(We>Et){var kt=new Ji(Math.max(Et*2,We));kt.set(t),t=kt}};do{if(!f){u=_r(n,p,1);var T=_r(n,p+1,3);if(p+=3,T)if(T==1)f=EF,m=wF,_=9,g=5;else if(T==2){var M=_r(n,p,31)+257,d=_r(n,p+10,15)+4,S=M+_r(n,p+5,31)+1;p+=14;for(var P=new Ji(S),C=new Ji(19),D=0;D<d;++D)C[MF[D]]=_r(n,p+D*3,7);p+=d*3;for(var U=ex(C),N=(1<<U)-1,k=zl(C,U,1),D=0;D<S;){var $=k[_r(n,p,N)];p+=$&15;var v=$>>4;if(v<16)P[D++]=v;else{var Z=0,W=0;for(v==16?(W=3+_r(n,p,3),p+=2,Z=P[D-1]):v==17?(W=3+_r(n,p,7),p+=3):v==18&&(W=11+_r(n,p,127),p+=7);W--;)P[D++]=Z}}var Q=P.subarray(0,M),j=P.subarray(M);_=ex(Q),g=ex(j),f=zl(Q,_,1),m=zl(j,g,1)}else vr(1);else{var v=AF(p)+4,b=n[v-4]|n[v-3]<<8,A=v+b;if(A>r){c&&vr(0);break}l&&x(h+b),t.set(n.subarray(v,Math.min(A,v+t.length-h)),h),e.b=h+=b,e.p=p=A*8,e.f=u;continue}if(p>o){c&&vr(0);break}}l&&x(h+131072);for(var se=(1<<_)-1,de=(1<<g)-1,Me=p;;Me=p){var Z=f[tx(n,p)&se],Le=Z>>4;if(p+=Z&15,p>o){c&&vr(0);break}if(Z||vr(2),Le<256)t[h++]=Le;else if(Le==256){Me=p,f=null;break}else{var te=Le-254;if(Le>264){var D=Le-257,fe=Cw[D];te=_r(n,p,(1<<fe)-1)+Ow[D],p+=fe}var we=m[tx(n,p)&de],Ve=we>>4;we||vr(3),p+=we&15;var j=TF[Ve];if(Ve>3){var fe=Pw[Ve];j+=tx(n,p)&(1<<fe)-1,p+=fe}if(p>o){c&&vr(0);break}l&&x(h+131072);var ge=h+te;if(h<j){var qe=s-j,Ut=Math.min(j,ge);for(qe+h<0&&vr(3);h<Ut;++h)t[h]=i[qe+h]}for(;h<ge;++h)t[h]=t[h-j]}}e.l=f,e.p=Me,e.b=h,e.f=u,f&&(u=1,e.m=_,e.d=m,e.n=g)}while(!u&&(l||h<t.length));return h!=t.length&&a?IF(t,0,h):t.subarray(0,h)};var PF=new Ji(0);var LF=function(n,e){return((n[0]&15)!=8||n[0]>>4>7||(n[0]<<8|n[1])%31)&&vr(6,"invalid zlib data"),(n[1]>>5&1)==+!e&&vr(6,"invalid zlib data: "+(n[1]&32?"need":"unexpected")+" dictionary"),(n[1]>>3&4)+2};function Uw(n,e){return CF(n.subarray(LF(n,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}var DF=typeof TextDecoder<"u"&&new TextDecoder,OF=0;try{DF.decode(PF,{stream:!0}),OF=1}catch{}function kw(n,e,t){let i=t.length-n-1;if(e>=t[i])return i-1;if(e<=t[n])return n;let r=n,s=i,o=Math.floor((r+s)/2);for(;e<t[o]||e>=t[o+1];)e<t[o]?s=o:r=o,o=Math.floor((r+s)/2);return o}function NF(n,e,t,i){let r=[],s=[],o=[];r[0]=1;for(let a=1;a<=t;++a){s[a]=e-i[n+1-a],o[a]=i[n+a]-e;let c=0;for(let l=0;l<a;++l){let u=o[l+1],p=s[a-l],h=r[l]/(u+p);r[l]=c+u*h,c=p*h}r[a]=c}return r}function Bw(n,e,t,i){let r=kw(n,i,e),s=NF(r,i,n,e),o=new ut(0,0,0,0);for(let a=0;a<=n;++a){let c=t[r-n+a],l=s[a],u=c.w*l;o.x+=c.x*u,o.y+=c.y*u,o.z+=c.z*u,o.w+=c.w*l}return o}function FF(n,e,t,i,r){let s=[];for(let p=0;p<=t;++p)s[p]=0;let o=[];for(let p=0;p<=i;++p)o[p]=s.slice(0);let a=[];for(let p=0;p<=t;++p)a[p]=s.slice(0);a[0][0]=1;let c=s.slice(0),l=s.slice(0);for(let p=1;p<=t;++p){c[p]=e-r[n+1-p],l[p]=r[n+p]-e;let h=0;for(let f=0;f<p;++f){let m=l[f+1],_=c[p-f];a[p][f]=m+_;let g=a[f][p-1]/a[p][f];a[f][p]=h+m*g,h=_*g}a[p][p]=h}for(let p=0;p<=t;++p)o[0][p]=a[p][t];for(let p=0;p<=t;++p){let h=0,f=1,m=[];for(let _=0;_<=t;++_)m[_]=s.slice(0);m[0][0]=1;for(let _=1;_<=i;++_){let g=0,x=p-_,T=t-_;p>=_&&(m[f][0]=m[h][0]/a[T+1][x],g=m[f][0]*a[x][T]);let v=x>=-1?1:-x,b=p-1<=T?_-1:t-p;for(let M=v;M<=b;++M)m[f][M]=(m[h][M]-m[h][M-1])/a[T+1][x+M],g+=m[f][M]*a[x+M][T];p<=T&&(m[f][_]=-m[h][_-1]/a[T+1][p],g+=m[f][_]*a[p][T]),o[_][p]=g;let A=h;h=f,f=A}}let u=t;for(let p=1;p<=i;++p){for(let h=0;h<=t;++h)o[p][h]*=u;u*=t-p}return o}function UF(n,e,t,i,r){let s=r<n?r:n,o=[],a=kw(n,i,e),c=FF(a,i,n,s,e),l=[];for(let u=0;u<t.length;++u){let p=t[u].clone(),h=p.w;p.x*=h,p.y*=h,p.z*=h,l[u]=p}for(let u=0;u<=s;++u){let p=l[a-n].clone().multiplyScalar(c[u][0]);for(let h=1;h<=n;++h)p.add(l[a-n+h].clone().multiplyScalar(c[u][h]));o[u]=p}for(let u=s+1;u<=r;++u)o[u]=new ut(0,0,0,0);return o}function kF(n,e){let t=1;for(let r=2;r<=n;++r)t*=r;let i=1;for(let r=2;r<=e;++r)i*=r;for(let r=2;r<=n-e;++r)i*=r;return t/i}function BF(n){let e=n.length,t=[],i=[];for(let s=0;s<e;++s){let o=n[s];t[s]=new O(o.x,o.y,o.z),i[s]=o.w}let r=[];for(let s=0;s<e;++s){let o=t[s].clone();for(let a=1;a<=s;++a)o.sub(r[s-a].clone().multiplyScalar(kF(s,a)*i[a]));r[s]=o.divideScalar(i[0])}return r}function zw(n,e,t,i,r){let s=UF(n,e,t,i,r);return BF(s)}var Tf=class extends ol{constructor(e,t,i,r,s){super();let o=t?t.length-1:0,a=i?i.length:0;this.degree=e,this.knots=t,this.controlPoints=[],this.startKnot=r||0,this.endKnot=s||o;for(let c=0;c<a;++c){let l=i[c];this.controlPoints[c]=new ut(l.x,l.y,l.z,l.w)}}getPoint(e,t=new O){let i=t,r=this.knots[this.startKnot]+e*(this.knots[this.endKnot]-this.knots[this.startKnot]),s=Bw(this.degree,this.knots,this.controlPoints,r);return s.w!==1&&s.divideScalar(s.w),i.set(s.x,s.y,s.z)}getTangent(e,t=new O){let i=t,r=this.knots[0]+e*(this.knots[this.knots.length-1]-this.knots[0]),s=zw(this.degree,this.knots,this.controlPoints,r,1);return i.copy(s[1]).normalize(),i}copy(e){return super.copy(e),this.degree=e.degree,this.knots=[...e.knots],this.controlPoints=e.controlPoints.map(t=>t.clone()),this.startKnot=e.startKnot,this.endKnot=e.endKnot,this}toJSON(){let e=super.toJSON();return e.degree=this.degree,e.knots=[...this.knots],e.controlPoints=this.controlPoints.map(t=>t.toArray()),e.startKnot=this.startKnot,e.endKnot=this.endKnot,e}fromJSON(e){return super.fromJSON(e),this.degree=e.degree,this.knots=[...e.knots],this.controlPoints=e.controlPoints.map(t=>new ut(t[0],t[1],t[2],t[3])),this.startKnot=e.startKnot,this.endKnot=e.endKnot,this}};var ct,En,Gn,wf=class extends Cn{constructor(e){super(e),this.trimAnimationClips=!1}load(e,t,i,r){let s=this,o=s.path===""?gr.extractUrlBase(e):s.path,a=new Ri(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(s.path),a.setResponseType("arraybuffer"),a.setRequestHeader(s.requestHeader),a.setWithCredentials(s.withCredentials),a.load(e,function(c){try{t(s.parse(c,o))}catch(l){r?r(l):console.error(l),s.manager.itemError(e)}},i,r)}parse(e,t){if(GF(e))ct=new ux().parse(e);else{let r=Vw(e);if(!HF(r))throw new Error("THREE.FBXLoader: Unknown format.");if(Gw(r)<7e3)throw new Error("THREE.FBXLoader: FBX version not supported, FileVersion: "+Gw(r));ct=new lx().parse(r)}let i=new Io(this.manager).setPath(this.resourcePath||t).setCrossOrigin(this.crossOrigin);return i.setPriority(this.priority),i.setCache(this.cache),new ox(i,this.manager,this.trimAnimationClips).parse(ct)}},ox=class{constructor(e,t,i){this.textureLoader=e,this.manager=t,this.trimAnimationClips=i}parse(){En=this.parseConnections();let e=this.parseImages(),t=this.parseTextures(e),i=this.parseMaterials(t),r=this.parseDeformers(),s=new ax().parse(r);return this.parseScene(r,s,i),Gn}parseConnections(){let e=new Map;return"Connections"in ct&&ct.Connections.connections.forEach(function(i){let r=i[0],s=i[1],o=i[2];e.has(r)||e.set(r,{parents:[],children:[]});let a={ID:s,relationship:o};e.get(r).parents.push(a),e.has(s)||e.set(s,{parents:[],children:[]});let c={ID:r,relationship:o};e.get(s).children.push(c)}),e}parseImages(){let e={},t=new Map;if("Video"in ct.Objects){let i=ct.Objects.Video;for(let r in i){let s=i[r],o=parseInt(r);if(e[o]=s.RelativeFilename||s.Filename,"Content"in s){let a=s.Content instanceof ArrayBuffer&&s.Content.byteLength>0,c=typeof s.Content=="string"&&s.Content!=="";if(a||c){let l=this.parseImage(i[r]);t.set(s.RelativeFilename||s.Filename,l)}}}}for(let i in e){let r=e[i];t.has(r)?e[i]=t.get(r):e[i]=e[i].split("\\").pop()}return e}parseImage(e){let t=e.Content,i=e.RelativeFilename||e.Filename,r=i.slice(i.lastIndexOf(".")+1).toLowerCase(),s;switch(r){case"bmp":s="image/bmp";break;case"jpg":case"jpeg":s="image/jpeg";break;case"png":s="image/png";break;case"tif":s="image/tiff";break;case"tga":this.manager.getHandler(".tga")===null&&console.warn("FBXLoader: TGA loader not found, skipping ",i),s="image/tga";break;case"webp":s="image/webp";break;default:console.warn('FBXLoader: Image type "'+r+'" is not supported.');return}if(typeof t=="string")return"data:"+s+";base64,"+t;{let o=new Uint8Array(t);return URL.createObjectURL(new Blob([o],{type:s}))}}parseTextures(e){let t=new Map;if("Texture"in ct.Objects){let i=ct.Objects.Texture;for(let r in i){let s=this.parseTexture(i[r],e);t.set(parseInt(r),s)}}return t}parseTexture(e,t){let i=this.loadTexture(e,t);i.ID=e.id,i.name=e.attrName;let r=e.WrapModeU,s=e.WrapModeV,o=r!==void 0?r.value:0,a=s!==void 0?s.value:0;if(i.wrapS=o===0?pr:yi,i.wrapT=a===0?pr:yi,"Scaling"in e){let c=e.Scaling.value;i.repeat.x=c[0],i.repeat.y=c[1]}if("Translation"in e){let c=e.Translation.value;i.offset.x=c[0],i.offset.y=c[1]}return i}loadTexture(e,t){let i=e.FileName.split(".").pop().toLowerCase(),r=this.manager.getHandler(`.${i}`);r===null&&(r=this.textureLoader);let s=r.path;s||r.setPath(this.textureLoader.path);let o=En.get(e.id).children,a;if(o!==void 0&&o.length>0&&t[o[0].ID]!==void 0&&(a=t[o[0].ID],(a.indexOf("blob:")===0||a.indexOf("data:")===0)&&r.setPath(void 0)),a===void 0)return console.warn("FBXLoader: Undefined filename, creating placeholder texture."),new Rn;let c=r.load(a);return r.setPath(s),c}parseMaterials(e){let t=new Map;if("Material"in ct.Objects){let i=ct.Objects.Material;for(let r in i){let s=this.parseMaterial(i[r],e);s!==null&&t.set(parseInt(r),s)}}return t}parseMaterial(e,t){let i=e.id,r=e.attrName,s=e.ShadingModel;if(typeof s=="object"&&(s=s.value),!En.has(i))return null;let o=this.parseParameters(e,t,i),a;switch(s.toLowerCase()){case"phong":a=new Wr;break;case"lambert":a=new hl;break;default:console.warn('THREE.FBXLoader: unknown material type "%s". Defaulting to MeshPhongMaterial.',s),a=new Wr;break}return a.setValues(o),a.name=r,a}parseParameters(e,t,i){let r={};e.BumpFactor&&(r.bumpScale=e.BumpFactor.value),e.Diffuse?r.color=tt.colorSpaceToWorking(new Pe().fromArray(e.Diffuse.value),ft):e.DiffuseColor&&(e.DiffuseColor.type==="Color"||e.DiffuseColor.type==="ColorRGB")&&(r.color=tt.colorSpaceToWorking(new Pe().fromArray(e.DiffuseColor.value),ft)),e.DisplacementFactor&&(r.displacementScale=e.DisplacementFactor.value),e.Emissive?r.emissive=tt.colorSpaceToWorking(new Pe().fromArray(e.Emissive.value),ft):e.EmissiveColor&&(e.EmissiveColor.type==="Color"||e.EmissiveColor.type==="ColorRGB")&&(r.emissive=tt.colorSpaceToWorking(new Pe().fromArray(e.EmissiveColor.value),ft)),e.EmissiveFactor&&(r.emissiveIntensity=parseFloat(e.EmissiveFactor.value)),r.opacity=1-(e.TransparencyFactor?parseFloat(e.TransparencyFactor.value):0),(r.opacity===1||r.opacity===0)&&(r.opacity=e.Opacity?parseFloat(e.Opacity.value):null,r.opacity===null&&(r.opacity=1)),r.opacity<1&&(r.transparent=!0),e.ReflectionFactor&&(r.reflectivity=e.ReflectionFactor.value),e.Shininess&&(r.shininess=e.Shininess.value),e.Specular?r.specular=tt.colorSpaceToWorking(new Pe().fromArray(e.Specular.value),ft):e.SpecularColor&&e.SpecularColor.type==="Color"&&(r.specular=tt.colorSpaceToWorking(new Pe().fromArray(e.SpecularColor.value),ft));let s=this;return En.get(i).children.forEach(function(o){let a=o.relationship;switch(a){case"Bump":r.bumpMap=s.getTexture(t,o.ID);break;case"Maya|TEX_ao_map":r.aoMap=s.getTexture(t,o.ID);break;case"DiffuseColor":case"Maya|TEX_color_map":r.map=s.getTexture(t,o.ID),r.map!==void 0&&(r.map.colorSpace=ft);break;case"DisplacementColor":r.displacementMap=s.getTexture(t,o.ID);break;case"EmissiveColor":r.emissiveMap=s.getTexture(t,o.ID),r.emissiveMap!==void 0&&(r.emissiveMap.colorSpace=ft);break;case"NormalMap":case"Maya|TEX_normal_map":r.normalMap=s.getTexture(t,o.ID);break;case"ReflectionColor":r.envMap=s.getTexture(t,o.ID),r.envMap!==void 0&&(r.envMap.mapping=No,r.envMap.colorSpace=ft);break;case"SpecularColor":r.specularMap=s.getTexture(t,o.ID),r.specularMap!==void 0&&(r.specularMap.colorSpace=ft);break;case"TransparentColor":case"TransparencyFactor":r.alphaMap=s.getTexture(t,o.ID),r.transparent=!0;break;default:console.warn("THREE.FBXLoader: %s map is not supported in three.js, skipping texture.",a);break}}),r}getTexture(e,t){return"LayeredTexture"in ct.Objects&&t in ct.Objects.LayeredTexture&&(console.warn("THREE.FBXLoader: layered textures are not supported in three.js. Discarding all but first layer."),t=En.get(t).children[0].ID),e.get(t)}parseDeformers(){let e={},t={};if("Deformer"in ct.Objects){let i=ct.Objects.Deformer;for(let r in i){let s=i[r],o=En.get(parseInt(r));if(s.attrType==="Skin"){let a=this.parseSkeleton(o,i);a.ID=r,o.parents.length>1&&console.warn("THREE.FBXLoader: skeleton attached to more than one geometry is not supported."),a.geometryID=o.parents[0].ID,e[r]=a}else if(s.attrType==="BlendShape"){let a={id:r};a.rawTargets=this.parseMorphTargets(o,i),a.id=r,o.parents.length>1&&console.warn("THREE.FBXLoader: morph target attached to more than one geometry is not supported."),t[r]=a}}}return{skeletons:e,morphTargets:t}}parseSkeleton(e,t){let i=[];return e.children.forEach(function(r){let s=t[r.ID];if(s.attrType!=="Cluster")return;let o={ID:r.ID,indices:[],weights:[],transformLink:new De().fromArray(s.TransformLink.a)};"Indexes"in s&&(o.indices=s.Indexes.a,o.weights=s.Weights.a),i.push(o)}),{rawBones:i,bones:[]}}parseMorphTargets(e,t){let i=[];for(let r=0;r<e.children.length;r++){let s=e.children[r],o=t[s.ID],a={name:o.attrName,initialWeight:o.DeformPercent,id:o.id,fullWeights:o.FullWeights.a};if(o.attrType!=="BlendShapeChannel")return;a.geoID=En.get(parseInt(s.ID)).children.filter(function(c){return c.relationship===void 0})[0].ID,i.push(a)}return i}parseScene(e,t,i){Gn=new Xn;let r=this.parseModels(e.skeletons,t,i),s=ct.Objects.Model,o=this;r.forEach(function(p){let h=s[p.ID];o.setLookAtProperties(p,h),En.get(p.ID).parents.forEach(function(m){let _=r.get(m.ID);_!==void 0&&_.add(p)}),p.parent===null&&Gn.add(p)}),this.addGlobalSceneSettings(),Gn.traverse(function(p){if(p.userData.transformData){p.parent&&(p.userData.transformData.parentMatrix=p.parent.matrix,p.userData.transformData.parentMatrixWorld=p.parent.matrixWorld);let h=Hw(p.userData.transformData);p.applyMatrix4(h),p.updateWorldMatrix()}});let a=this.parsePoseNodes(),c=new Set;for(let p in e.skeletons)e.skeletons[p].rawBones.forEach(function(h,f){let m=e.skeletons[p].bones[f];m&&c.add(m.ID)});let l=new De;Gn.traverse(function(p){if(p.isBone&&p.ID!==void 0&&!c.has(p.ID)){let h=a[p.ID];h!==void 0&&(p.parent?(l.copy(p.parent.matrixWorld).invert(),l.multiply(h)):l.copy(h),l.decompose(p.position,p.quaternion,p.scale),p.updateMatrix(),p.matrixWorld.copy(h))}}),this.bindSkeleton(e.skeletons,t,r);let u=new cx(this.trimAnimationClips).parse();Gn.children.length===1&&Gn.children[0].isGroup&&(Gn.children[0].animations=u,Object.assign(Gn.children[0].userData,Gn.userData),Gn=Gn.children[0]),Gn.animations=u,"GlobalSettings"in ct&&"UpAxis"in ct.GlobalSettings&&ct.GlobalSettings.UpAxis.value===2&&(console.warn("THREE.FBXLoader: You are loading an asset with a Z-UP coordinate system. The loader just rotates the asset to transform it into Y-UP. The vertex data are not converted."),Gn.rotation.set(-Math.PI/2,0,0))}parseModels(e,t,i){let r=new Map,s=ct.Objects.Model;for(let o in s){let a=parseInt(o),c=s[o],l=En.get(a),u=this.buildSkeleton(l,e,a,c.attrName);if(!u){switch(c.attrType){case"Camera":u=this.createCamera(l);break;case"Light":u=this.createLight(l);break;case"Mesh":u=this.createMesh(l,t,i);break;case"NurbsCurve":u=this.createCurve(l,t);break;case"LimbNode":case"Root":u=new gs;break;default:u=new Xn;break}u.name=c.attrName?Lt.sanitizeNodeName(c.attrName):"",u.userData.originalName=c.attrName,u.ID=a}this.getTransformData(u,c),r.set(a,u)}return r}buildSkeleton(e,t,i,r){let s=null;return e.parents.forEach(function(o){for(let a in t){let c=t[a];c.rawBones.forEach(function(l,u){if(l.ID===o.ID){let p=s;s=new gs,s.matrixWorld.copy(l.transformLink),s.name=r?Lt.sanitizeNodeName(r):"",s.userData.originalName=r,s.ID=i,c.bones[u]=s,p!==null&&s.add(p)}})}}),s}createCamera(e){let t,i;if(e.children.forEach(function(r){let s=ct.Objects.NodeAttribute[r.ID];s!==void 0&&(i=s)}),i===void 0)t=new Ot;else{let r=0;i.CameraProjectionType!==void 0&&i.CameraProjectionType.value===1&&(r=1);let s=1;i.NearPlane!==void 0&&(s=i.NearPlane.value/1e3);let o=1e3;i.FarPlane!==void 0&&(o=i.FarPlane.value/1e3);let a=window.innerWidth,c=window.innerHeight;i.AspectWidth!==void 0&&i.AspectHeight!==void 0&&(a=i.AspectWidth.value,c=i.AspectHeight.value);let l=a/c,u=45;i.FieldOfView!==void 0&&(u=i.FieldOfView.value);let p=i.FocalLength?i.FocalLength.value:null;switch(r){case 0:t=new Sn(u,l,s,o),p!==null&&t.setFocalLength(p);break;case 1:console.warn("THREE.FBXLoader: Orthographic cameras not supported yet."),t=new Ot;break;default:console.warn("THREE.FBXLoader: Unknown camera type "+r+"."),t=new Ot;break}}return t}createLight(e){let t,i;if(e.children.forEach(function(r){let s=ct.Objects.NodeAttribute[r.ID];s!==void 0&&(i=s)}),i===void 0)t=new Ot;else{let r;i.LightType===void 0?r=0:r=i.LightType.value;let s=16777215;i.Color!==void 0&&(s=tt.colorSpaceToWorking(new Pe().fromArray(i.Color.value),ft));let o=i.Intensity===void 0?1:i.Intensity.value/100;i.CastLightOnObject!==void 0&&i.CastLightOnObject.value===0&&(o=0);let a=0;i.FarAttenuationEnd!==void 0&&(i.EnableFarAttenuation!==void 0&&i.EnableFarAttenuation.value===0?a=0:a=i.FarAttenuationEnd.value);let c=1;switch(r){case 0:t=new Ys(s,o,a,c);break;case 1:t=new Ts(s,o);break;case 2:let l=Math.PI/3,u=0;i.OuterAngle!==void 0?(l=yn.degToRad(i.OuterAngle.value),i.InnerAngle!==void 0&&(u=1-i.InnerAngle.value/i.OuterAngle.value,u=Math.max(0,u))):i.InnerAngle!==void 0&&(l=yn.degToRad(i.InnerAngle.value)),t=new Ro(s,o,a,l,u,c);break;default:console.warn("THREE.FBXLoader: Unknown light type "+i.LightType.value+", defaulting to a PointLight."),t=new Ys(s,o);break}i.CastShadows!==void 0&&i.CastShadows.value===1&&(t.castShadow=!0)}return t}createMesh(e,t,i){let r,s=null,o=null,a=[];if(e.children.forEach(function(c){t.has(c.ID)&&(s=t.get(c.ID)),i.has(c.ID)&&a.push(i.get(c.ID))}),a.length>1?o=a:a.length>0?o=a[0]:(o=new Wr({name:Cn.DEFAULT_MATERIAL_NAME,color:13421772}),a.push(o)),"color"in s.attributes&&a.forEach(function(c){c.vertexColors=!0}),s.groups.length>0){let c=!1;for(let l=0,u=s.groups.length;l<u;l++){let p=s.groups[l];(p.materialIndex<0||p.materialIndex>=a.length)&&(p.materialIndex=a.length,c=!0)}if(c){let l=new Wr;a.push(l)}}return s.FBX_Deformer?(r=new So(s,o),r.normalizeSkinWeights()):r=new ye(s,o),r}createCurve(e,t){let i=e.children.reduce(function(s,o){return t.has(o.ID)&&(s=t.get(o.ID)),s},null),r=new li({name:Cn.DEFAULT_MATERIAL_NAME,color:3342591,linewidth:1});return new Yn(i,r)}getTransformData(e,t){let i={};"InheritType"in t&&(i.inheritType=parseInt(t.InheritType.value)),"RotationOrder"in t?i.eulerOrder=Hl(t.RotationOrder.value):i.eulerOrder=Hl(0),"Lcl_Translation"in t&&(i.translation=t.Lcl_Translation.value),"PreRotation"in t&&(i.preRotation=t.PreRotation.value),"Lcl_Rotation"in t&&(i.rotation=t.Lcl_Rotation.value),"PostRotation"in t&&(i.postRotation=t.PostRotation.value),"Lcl_Scaling"in t&&(i.scale=t.Lcl_Scaling.value),"ScalingOffset"in t&&(i.scalingOffset=t.ScalingOffset.value),"ScalingPivot"in t&&(i.scalingPivot=t.ScalingPivot.value),"RotationOffset"in t&&(i.rotationOffset=t.RotationOffset.value),"RotationPivot"in t&&(i.rotationPivot=t.RotationPivot.value),e.userData.transformData=i}setLookAtProperties(e,t){"LookAtProperty"in t&&En.get(e.ID).children.forEach(function(r){if(r.relationship==="LookAtProperty"){let s=ct.Objects.Model[r.ID];if("Lcl_Translation"in s){let o=s.Lcl_Translation.value;e.target!==void 0?(e.target.position.fromArray(o),Gn.add(e.target)):e.lookAt(new O().fromArray(o))}}})}bindSkeleton(e,t,i){for(let r in e){let s=e[r],o=[];for(let c=0,l=s.bones.length;c<l;c++){let u=new De;s.bones[c]&&s.rawBones[c]&&u.copy(s.rawBones[c].transformLink).invert(),o.push(u)}En.get(parseInt(s.ID)).parents.forEach(function(c){if(t.has(c.ID)){let l=c.ID;En.get(l).parents.forEach(function(p){if(i.has(p.ID)){let h=i.get(p.ID);h.updateMatrixWorld(!0),h.bind(new To(s.bones,o),h.matrixWorld)}})}})}}parsePoseNodes(){let e={};if("Pose"in ct.Objects){let t=ct.Objects.Pose;for(let i in t)if(t[i].attrType==="BindPose"&&t[i].NbPoseNodes>0){let r=t[i].PoseNode;Array.isArray(r)?r.forEach(function(s){e[s.Node]=new De().fromArray(s.Matrix.a)}):e[r.Node]=new De().fromArray(r.Matrix.a)}}return e}addGlobalSceneSettings(){if("GlobalSettings"in ct){if("AmbientColor"in ct.GlobalSettings){let e=ct.GlobalSettings.AmbientColor.value,t=e[0],i=e[1],r=e[2];if(t!==0||i!==0||r!==0){let s=new Pe().setRGB(t,i,r,ft);Gn.add(new gl(s,1))}}"UnitScaleFactor"in ct.GlobalSettings&&(Gn.userData.unitScaleFactor=ct.GlobalSettings.UnitScaleFactor.value)}}},ax=class{constructor(){this.negativeMaterialIndices=!1}parse(e){let t=new Map;if("Geometry"in ct.Objects){let i=ct.Objects.Geometry;for(let r in i){let s=En.get(parseInt(r)),o=this.parseGeometry(s,i[r],e);t.set(parseInt(r),o)}}return this.negativeMaterialIndices===!0&&console.warn("THREE.FBXLoader: The FBX file contains invalid (negative) material indices. The asset might not render as expected."),t}parseGeometry(e,t,i){switch(t.attrType){case"Mesh":return this.parseMeshGeometry(e,t,i);case"NurbsCurve":return this.parseNurbsGeometry(t)}}parseMeshGeometry(e,t,i){let r=i.skeletons,s=[],o=e.parents.map(function(p){return ct.Objects.Model[p.ID]});if(o.length===0)return;let a=e.children.reduce(function(p,h){return r[h.ID]!==void 0&&(p=r[h.ID]),p},null);e.children.forEach(function(p){i.morphTargets[p.ID]!==void 0&&s.push(i.morphTargets[p.ID])});let c=o[0],l={};"RotationOrder"in c&&(l.eulerOrder=Hl(c.RotationOrder.value)),"InheritType"in c&&(l.inheritType=parseInt(c.InheritType.value)),"GeometricTranslation"in c&&(l.translation=c.GeometricTranslation.value),"GeometricRotation"in c&&(l.rotation=c.GeometricRotation.value),"GeometricScaling"in c&&(l.scale=c.GeometricScaling.value);let u=Hw(l);return this.genGeometry(t,a,s,u)}genGeometry(e,t,i,r){let s=new It;e.attrName&&(s.name=e.attrName);let o=this.parseGeoNode(e,t),a=this.genBuffers(o),c=new Ke(a.vertex,3);if(c.applyMatrix4(r),s.setAttribute("position",c),a.colors.length>0&&s.setAttribute("color",new Ke(a.colors,3)),t&&(s.setAttribute("skinIndex",new Gr(a.weightsIndices,4)),s.setAttribute("skinWeight",new Ke(a.vertexWeights,4)),s.FBX_Deformer=t),a.normal.length>0){let l=new nt().getNormalMatrix(r),u=new Ke(a.normal,3);u.applyNormalMatrix(l),s.setAttribute("normal",u)}if(a.uvs.forEach(function(l,u){let p=u===0?"uv":`uv${u}`;s.setAttribute(p,new Ke(a.uvs[u],2))}),o.material&&o.material.mappingType!=="AllSame"){let l=a.materialIndex[0],u=0;if(a.materialIndex.forEach(function(p,h){p!==l&&(s.addGroup(u,h-u,l),l=p,u=h)}),s.groups.length>0){let p=s.groups[s.groups.length-1],h=p.start+p.count;h!==a.materialIndex.length&&s.addGroup(h,a.materialIndex.length-h,l)}s.groups.length===0&&s.addGroup(0,a.materialIndex.length,a.materialIndex[0])}return this.addMorphTargets(s,e,i,r),s}parseGeoNode(e,t){let i={};if(i.vertexPositions=e.Vertices!==void 0?e.Vertices.a:[],i.vertexIndices=e.PolygonVertexIndex!==void 0?e.PolygonVertexIndex.a:[],e.LayerElementColor&&e.LayerElementColor[0].Colors&&(i.color=this.parseVertexColors(e.LayerElementColor[0])),e.LayerElementMaterial&&(i.material=this.parseMaterialIndices(e.LayerElementMaterial[0])),e.LayerElementNormal&&(i.normal=this.parseNormals(e.LayerElementNormal[0])),e.LayerElementUV){i.uv=[];let r=0;for(;e.LayerElementUV[r];)e.LayerElementUV[r].UV&&i.uv.push(this.parseUVs(e.LayerElementUV[r])),r++}return i.weightTable={},t!==null&&(i.skeleton=t,t.rawBones.forEach(function(r,s){r.indices.forEach(function(o,a){i.weightTable[o]===void 0&&(i.weightTable[o]=[]),i.weightTable[o].push({id:s,weight:r.weights[a]})})})),i}genBuffers(e){let t={vertex:[],normal:[],colors:[],uvs:[],materialIndex:[],vertexWeights:[],weightsIndices:[]},i=0,r=0,s=!1,o=[],a=[],c=[],l=[],u=[],p=[],h=this;return e.vertexIndices.forEach(function(f,m){let _,g=!1;f<0&&(f=f^-1,g=!0);let x=[],T=[];if(o.push(f*3,f*3+1,f*3+2),e.color){let v=Ef(m,i,f,e.color);c.push(v[0],v[1],v[2])}if(e.skeleton){if(e.weightTable[f]!==void 0&&e.weightTable[f].forEach(function(v){T.push(v.weight),x.push(v.id)}),T.length>4){s||(console.warn("THREE.FBXLoader: Vertex has more than 4 skinning weights assigned to vertex. Deleting additional weights."),s=!0);let v=[0,0,0,0],b=[0,0,0,0];T.forEach(function(A,M){let d=A,S=x[M];b.forEach(function(P,C,D){if(d>P){D[C]=d,d=P;let U=v[C];v[C]=S,S=U}})}),x=v,T=b}for(;T.length<4;)T.push(0),x.push(0);for(let v=0;v<4;++v)u.push(T[v]),p.push(x[v])}if(e.normal){let v=Ef(m,i,f,e.normal);a.push(v[0],v[1],v[2])}e.material&&e.material.mappingType!=="AllSame"&&(_=Ef(m,i,f,e.material)[0],_<0&&(h.negativeMaterialIndices=!0,_=0)),e.uv&&e.uv.forEach(function(v,b){let A=Ef(m,i,f,v);l[b]===void 0&&(l[b]=[]),l[b].push(A[0]),l[b].push(A[1])}),r++,g&&(h.genFace(t,e,o,_,a,c,l,u,p,r),i++,r=0,o=[],a=[],c=[],l=[],u=[],p=[])}),t}getNormalNewell(e){let t=new O(0,0,0);for(let i=0;i<e.length;i++){let r=e[i],s=e[(i+1)%e.length];t.x+=(r.y-s.y)*(r.z+s.z),t.y+=(r.z-s.z)*(r.x+s.x),t.z+=(r.x-s.x)*(r.y+s.y)}return t.normalize(),t}getNormalTangentAndBitangent(e){let t=this.getNormalNewell(e),r=(Math.abs(t.z)>.5?new O(0,1,0):new O(0,0,1)).cross(t).normalize(),s=t.clone().cross(r).normalize();return{normal:t,tangent:r,bitangent:s}}flattenVertex(e,t,i){return new Be(e.dot(t),e.dot(i))}genFace(e,t,i,r,s,o,a,c,l,u){let p;if(u>3){let h=[],f=t.baseVertexPositions||t.vertexPositions;for(let x=0;x<i.length;x+=3)h.push(new O(f[i[x]],f[i[x+1]],f[i[x+2]]));let{tangent:m,bitangent:_}=this.getNormalTangentAndBitangent(h),g=[];for(let x of h)g.push(this.flattenVertex(x,m,_));p=ul.triangulateShape(g,[])}else p=[[0,1,2]];for(let[h,f,m]of p)e.vertex.push(t.vertexPositions[i[h*3]]),e.vertex.push(t.vertexPositions[i[h*3+1]]),e.vertex.push(t.vertexPositions[i[h*3+2]]),e.vertex.push(t.vertexPositions[i[f*3]]),e.vertex.push(t.vertexPositions[i[f*3+1]]),e.vertex.push(t.vertexPositions[i[f*3+2]]),e.vertex.push(t.vertexPositions[i[m*3]]),e.vertex.push(t.vertexPositions[i[m*3+1]]),e.vertex.push(t.vertexPositions[i[m*3+2]]),t.skeleton&&(e.vertexWeights.push(c[h*4]),e.vertexWeights.push(c[h*4+1]),e.vertexWeights.push(c[h*4+2]),e.vertexWeights.push(c[h*4+3]),e.vertexWeights.push(c[f*4]),e.vertexWeights.push(c[f*4+1]),e.vertexWeights.push(c[f*4+2]),e.vertexWeights.push(c[f*4+3]),e.vertexWeights.push(c[m*4]),e.vertexWeights.push(c[m*4+1]),e.vertexWeights.push(c[m*4+2]),e.vertexWeights.push(c[m*4+3]),e.weightsIndices.push(l[h*4]),e.weightsIndices.push(l[h*4+1]),e.weightsIndices.push(l[h*4+2]),e.weightsIndices.push(l[h*4+3]),e.weightsIndices.push(l[f*4]),e.weightsIndices.push(l[f*4+1]),e.weightsIndices.push(l[f*4+2]),e.weightsIndices.push(l[f*4+3]),e.weightsIndices.push(l[m*4]),e.weightsIndices.push(l[m*4+1]),e.weightsIndices.push(l[m*4+2]),e.weightsIndices.push(l[m*4+3])),t.color&&(e.colors.push(o[h*3]),e.colors.push(o[h*3+1]),e.colors.push(o[h*3+2]),e.colors.push(o[f*3]),e.colors.push(o[f*3+1]),e.colors.push(o[f*3+2]),e.colors.push(o[m*3]),e.colors.push(o[m*3+1]),e.colors.push(o[m*3+2])),t.material&&t.material.mappingType!=="AllSame"&&(e.materialIndex.push(r),e.materialIndex.push(r),e.materialIndex.push(r)),t.normal&&(e.normal.push(s[h*3]),e.normal.push(s[h*3+1]),e.normal.push(s[h*3+2]),e.normal.push(s[f*3]),e.normal.push(s[f*3+1]),e.normal.push(s[f*3+2]),e.normal.push(s[m*3]),e.normal.push(s[m*3+1]),e.normal.push(s[m*3+2])),t.uv&&t.uv.forEach(function(_,g){e.uvs[g]===void 0&&(e.uvs[g]=[]),e.uvs[g].push(a[g][h*2]),e.uvs[g].push(a[g][h*2+1]),e.uvs[g].push(a[g][f*2]),e.uvs[g].push(a[g][f*2+1]),e.uvs[g].push(a[g][m*2]),e.uvs[g].push(a[g][m*2+1])})}addMorphTargets(e,t,i,r){if(i.length===0)return;e.morphTargetsRelative=!0,e.morphAttributes.position=[];let s=r.clone().setPosition(0,0,0),o=this;i.forEach(function(a){a.rawTargets.forEach(function(c){let l=ct.Objects.Geometry[c.geoID];l!==void 0&&o.genMorphGeometry(e,t,l,s,c.name)})})}genMorphGeometry(e,t,i,r,s){let o=t.Vertices!==void 0?t.Vertices.a:[],a=t.PolygonVertexIndex!==void 0?t.PolygonVertexIndex.a:[],c=i.Vertices!==void 0?i.Vertices.a:[],l=i.Indexes!==void 0?i.Indexes.a:[],u=e.attributes.position.count*3,p=new Float32Array(u);for(let _=0;_<l.length;_++){let g=l[_]*3;p[g]=c[_*3],p[g+1]=c[_*3+1],p[g+2]=c[_*3+2]}let h={vertexIndices:a,vertexPositions:p,baseVertexPositions:o},f=this.genBuffers(h),m=new Ke(f.vertex,3);m.name=s||i.attrName,m.applyMatrix4(r),e.morphAttributes.position.push(m)}parseNormals(e){let t=e.MappingInformationType,i=e.ReferenceInformationType,r=e.Normals.a,s=[];return i==="IndexToDirect"&&("NormalIndex"in e?s=e.NormalIndex.a:"NormalsIndex"in e&&(s=e.NormalsIndex.a)),{dataSize:3,buffer:r,indices:s,mappingType:t,referenceType:i}}parseUVs(e){let t=e.MappingInformationType,i=e.ReferenceInformationType,r=e.UV.a,s=[];return i==="IndexToDirect"&&(s=e.UVIndex.a),{dataSize:2,buffer:r,indices:s,mappingType:t,referenceType:i}}parseVertexColors(e){let t=e.MappingInformationType,i=e.ReferenceInformationType,r=e.Colors.a,s=[];i==="IndexToDirect"&&(s=e.ColorIndex.a);for(let o=0,a=new Pe;o<r.length;o+=4)a.fromArray(r,o),tt.colorSpaceToWorking(a,ft),a.toArray(r,o);return{dataSize:4,buffer:r,indices:s,mappingType:t,referenceType:i}}parseMaterialIndices(e){let t=e.MappingInformationType,i=e.ReferenceInformationType;if(t==="NoMappingInformation")return{dataSize:1,buffer:[0],indices:[0],mappingType:"AllSame",referenceType:i};let r=e.Materials.a,s=[];for(let o=0;o<r.length;++o)s.push(o);return{dataSize:1,buffer:r,indices:s,mappingType:t,referenceType:i}}parseNurbsGeometry(e){let t=parseInt(e.Order);if(isNaN(t))return console.error("THREE.FBXLoader: Invalid Order %s given for geometry ID: %s",e.Order,e.id),new It;let i=t-1,r=e.KnotVector.a,s=[],o=e.Points.a;for(let p=0,h=o.length;p<h;p+=4)s.push(new ut().fromArray(o,p));let a,c;if(e.Form==="Closed")s.push(s[0]);else if(e.Form==="Periodic"){a=i,c=r.length-1-a;for(let p=0;p<i;++p)s.push(s[p])}let u=new Tf(i,r,s,a,c).getPoints(s.length*12);return new It().setFromPoints(u)}},cx=class{constructor(e){this.trimAnimationClips=e}parse(){let e=[],t=this.parseClips();if(t!==void 0)for(let i in t){let r=t[i],s=this.addClip(r);e.push(s)}return e}parseClips(){if(ct.Objects.AnimationCurve===void 0)return;let e=this.parseAnimationCurveNodes();this.parseAnimationCurves(e);let t=this.parseAnimationLayers(e);return this.parseAnimStacks(t)}parseAnimationCurveNodes(){let e=ct.Objects.AnimationCurveNode,t=new Map;for(let i in e){let r=e[i];if(r.attrName.match(/S|R|T|DeformPercent/)!==null){let s={id:r.id,attr:r.attrName,curves:{}};t.set(s.id,s)}}return t}parseAnimationCurves(e){let t=ct.Objects.AnimationCurve;for(let i in t){let r={id:t[i].id,times:t[i].KeyTime.a.map(ix),values:t[i].KeyValueFloat.a},s=En.get(r.id);if(s!==void 0){let o=s.parents[0].ID,a=s.parents[0].relationship;if(!e.has(o))continue;a.match(/X/)?e.get(o).curves.x=r:a.match(/Y/)?e.get(o).curves.y=r:a.match(/Z/)?e.get(o).curves.z=r:a.match(/DeformPercent/)&&(e.get(o).curves.morph=r)}}}parseAnimationLayers(e){let t=ct.Objects.AnimationLayer,i=new Map;for(let r in t){let s=[],o=En.get(parseInt(r));o!==void 0&&(o.children.forEach(function(c,l){if(e.has(c.ID)){let u=e.get(c.ID);if(u.curves.x!==void 0||u.curves.y!==void 0||u.curves.z!==void 0){if(s[l]===void 0){let p=En.get(c.ID).parents.filter(function(f){return f.relationship!==void 0});if(p.length===0)return;let h=p[0].ID;if(h!==void 0){let f=ct.Objects.Model[h.toString()];if(f===void 0){console.warn("THREE.FBXLoader: Encountered a unused curve.",c);return}let m={modelName:f.attrName?Lt.sanitizeNodeName(f.attrName):"",ID:f.id,initialPosition:[0,0,0],initialRotation:[0,0,0],initialScale:[1,1,1]};Gn.traverse(function(_){_.ID===f.id&&(m.transform=_.matrix,_.userData.transformData&&(m.eulerOrder=_.userData.transformData.eulerOrder,_.userData.transformData.rotation&&(m.initialRotation=_.userData.transformData.rotation)))}),m.transform||(m.transform=new De),"PreRotation"in f&&(m.preRotation=f.PreRotation.value),"PostRotation"in f&&(m.postRotation=f.PostRotation.value),s[l]=m}}s[l]&&(s[l][u.attr]=u)}else if(u.curves.morph!==void 0){if(s[l]===void 0){let p=En.get(c.ID).parents.filter(function(T){return T.relationship!==void 0});if(p.length===0)return;let h=p[0].ID,f=En.get(h).parents[0].ID,m=En.get(f).parents[0].ID,_=En.get(m).parents[0].ID,g=ct.Objects.Model[_],x={modelName:g.attrName?Lt.sanitizeNodeName(g.attrName):"",morphName:ct.Objects.Deformer[h].attrName};s[l]=x}s[l][u.attr]=u}}}),i.set(parseInt(r),s))}return i}parseAnimStacks(e){let t=ct.Objects.AnimationStack,i={};for(let r in t){let s=En.get(parseInt(r)).children;s.length>1&&console.warn("THREE.FBXLoader: Encountered an animation stack with multiple layers, this is currently not supported. Ignoring subsequent layers.");let o=e.get(s[0].ID),a=t[r];i[r]={name:a.attrName,layer:o,localStart:a.LocalStart!==void 0?ix(Number(a.LocalStart.value)):0,localStop:a.LocalStop!==void 0?ix(Number(a.LocalStop.value)):0}}return i}addClip(e){let t=[],i=this;return e.layer.forEach(function(r){t=t.concat(i.generateTracks(r))}),this.trimAnimationClips===!0&&e.localStop>e.localStart&&(t=this.trimTracks(t,e.localStart,e.localStop)),new Ao(e.name,-1,t)}trimTracks(e,t,i){let r=Math.fround(t),s=Math.fround(i),o=[];for(let a=0;a<e.length;a++){let c=e[a],l=c.getValueSize(),u=[],p=[];for(let h=0;h<c.times.length;h++){let f=c.times[h];if(!(f<r||f>s)){u.push(f-r);for(let m=0;m<l;m++)p.push(c.values[h*l+m])}}u.length!==0&&(c.times=new Float32Array(u),c.values=new Float32Array(p),o.push(c))}return o}generateTracks(e){let t=[],i=new O,r=new O;if(e.transform&&e.transform.decompose(i,new Tt,r),i=i.toArray(),r=r.toArray(),e.T!==void 0&&Object.keys(e.T.curves).length>0){let s=this.generateVectorTrack(e.modelName,e.T.curves,i,"position");s!==void 0&&t.push(s)}if(e.R!==void 0&&Object.keys(e.R.curves).length>0){let s=this.generateRotationTrack(e.modelName,e.R.curves,e.preRotation,e.postRotation,e.eulerOrder,e.initialRotation);s!==void 0&&t.push(s)}if(e.S!==void 0&&Object.keys(e.S.curves).length>0){let s=this.generateVectorTrack(e.modelName,e.S.curves,r,"scale");s!==void 0&&t.push(s)}if(e.DeformPercent!==void 0){let s=this.generateMorphTrack(e);s!==void 0&&t.push(s)}return t}generateVectorTrack(e,t,i,r){let s=this.getTimesForAllAxes(t),o=this.getKeyframeTrackValues(s,t,i);return new jr(e+"."+r,s,o)}generateRotationTrack(e,t,i,r,s,o){let a,c;if(t.x!==void 0||t.y!==void 0||t.z!==void 0){let f=this.getTimesForAllAxes(t);if(f.length>0){let m=o||[0,0,0],_=this.synchronizeCurve(t.x,f,m[0]),g=this.synchronizeCurve(t.y,f,m[1]),x=this.synchronizeCurve(t.z,f,m[2]),T=this.interpolateRotations(_,g,x,s);a=T[0],c=T[1]}}let l=Hl(0);i!==void 0&&(i=i.map(yn.degToRad),i.push(l),i=new Tn().fromArray(i),i=new Tt().setFromEuler(i)),r!==void 0&&(r=r.map(yn.degToRad),r.push(l),r=new Tn().fromArray(r),r=new Tt().setFromEuler(r).invert());let u=new Tt,p=new Tn,h=[];if(!(!c||!a)){for(let f=0;f<c.length;f+=3)p.set(c[f],c[f+1],c[f+2],s),u.setFromEuler(p),i!==void 0&&u.premultiply(i),r!==void 0&&u.multiply(r),f>2&&new Tt().fromArray(h,(f-3)/3*4).dot(u)<0&&u.set(-u.x,-u.y,-u.z,-u.w),u.toArray(h,f/3*4);return new mr(e+".quaternion",a,h)}}generateMorphTrack(e){let t=e.DeformPercent.curves.morph,i=t.values.map(function(s){return s/100}),r=Gn.getObjectByName(e.modelName).morphTargetDictionary[e.morphName];return new dr(e.modelName+".morphTargetInfluences["+r+"]",t.times,i)}getTimesForAllAxes(e){let t=[];if(e.x!==void 0&&(t=t.concat(e.x.times)),e.y!==void 0&&(t=t.concat(e.y.times)),e.z!==void 0&&(t=t.concat(e.z.times)),t=t.sort(function(i,r){return i-r}),t.length>1){let i=1,r=t[0];for(let s=1;s<t.length;s++){let o=t[s];o!==r&&(t[i]=o,r=o,i++)}t=t.slice(0,i)}return t}getKeyframeTrackValues(e,t,i){let r=i,s=[],o=-1,a=-1,c=-1;return e.forEach(function(l){if(t.x&&(o=t.x.times.indexOf(l)),t.y&&(a=t.y.times.indexOf(l)),t.z&&(c=t.z.times.indexOf(l)),o!==-1){let u=t.x.values[o];s.push(u),r[0]=u}else s.push(r[0]);if(a!==-1){let u=t.y.values[a];s.push(u),r[1]=u}else s.push(r[1]);if(c!==-1){let u=t.z.values[c];s.push(u),r[2]=u}else s.push(r[2])}),s}synchronizeCurve(e,t,i){if(e===void 0)return{times:t,values:t.map(()=>i)};if(e.times.length===t.length)return e;let r=[];for(let s=0;s<t.length;s++)r.push(this.sampleCurveValue(e,t[s],i));return{times:t,values:r}}sampleCurveValue(e,t,i){let r=e.times,s=e.values;if(t<=r[0])return s[0];if(t>=r[r.length-1])return s[s.length-1];for(let o=0;o<r.length-1;o++)if(t>=r[o]&&t<=r[o+1]){if(r[o]===t)return s[o];let a=(t-r[o])/(r[o+1]-r[o]);return s[o]*(1-a)+s[o+1]*a}return i}interpolateRotations(e,t,i,r){let s=[],o=[];s.push(e.times[0]),o.push(yn.degToRad(e.values[0])),o.push(yn.degToRad(t.values[0])),o.push(yn.degToRad(i.values[0]));for(let a=1;a<e.values.length;a++){let c=[e.values[a-1],t.values[a-1],i.values[a-1]];if(isNaN(c[0])||isNaN(c[1])||isNaN(c[2]))continue;let l=c.map(yn.degToRad),u=[e.values[a],t.values[a],i.values[a]];if(isNaN(u[0])||isNaN(u[1])||isNaN(u[2]))continue;let p=u.map(yn.degToRad),h=[u[0]-c[0],u[1]-c[1],u[2]-c[2]],f=[Math.abs(h[0]),Math.abs(h[1]),Math.abs(h[2])];if(f[0]>=180||f[1]>=180||f[2]>=180){let _=Math.max(...f)/180,g=new Tn(...l,r),x=new Tn(...p,r),T=new Tt().setFromEuler(g),v=new Tt().setFromEuler(x);T.dot(v)<0&&v.set(-v.x,-v.y,-v.z,-v.w);let b=e.times[a-1],A=e.times[a]-b,M=new Tt,d=new Tn;for(let S=0;S<1;S+=1/_)M.copy(T.clone().slerp(v.clone(),S)),s.push(b+S*A),d.setFromQuaternion(M,r),o.push(d.x),o.push(d.y),o.push(d.z)}else s.push(e.times[a]),o.push(yn.degToRad(e.values[a])),o.push(yn.degToRad(t.values[a])),o.push(yn.degToRad(i.values[a]))}return[s,o]}},lx=class{getPrevNode(){return this.nodeStack[this.currentIndent-2]}getCurrentNode(){return this.nodeStack[this.currentIndent-1]}getCurrentProp(){return this.currentProp}pushStack(e){this.nodeStack.push(e),this.currentIndent+=1}popStack(){this.nodeStack.pop(),this.currentIndent-=1}setCurrentProp(e,t){this.currentProp=e,this.currentPropName=t}parse(e){this.currentIndent=0,this.allNodes=Object.create(null),this.nodeStack=[],this.currentProp=[],this.currentPropName="";let t=this,i=e.split(/[\r\n]+/);return i.forEach(function(r,s){let o=r.match(/^[\s\t]*;/),a=r.match(/^[\s\t]*$/);if(o||a)return;let c=r.match("^\\t{"+t.currentIndent+"}(\\w+):(.*){",""),l=r.match("^\\t{"+t.currentIndent+"}(\\w+):[\\s\\t\\r\\n](.*)"),u=r.match("^\\t{"+(t.currentIndent-1)+"}}");c?t.parseNodeBegin(r,c):l?t.parseNodeProperty(r,l,i[++s]):u?t.popStack():r.match(/^[^\s\t}]/)&&t.parseNodePropertyContinued(r)}),this.allNodes}parseNodeBegin(e,t){let i=t[1].trim().replace(/^"/,"").replace(/"$/,""),r=t[2].split(",").map(function(c){return c.trim().replace(/^"/,"").replace(/"$/,"")}),s=Object.create(null);s.name=i;let o=this.parseNodeAttr(r),a=this.getCurrentNode();this.currentIndent===0?this.allNodes[i]=s:i in a?(i==="PoseNode"?a.PoseNode.push(s):a[i].id!==void 0&&(a[i]=Object.create(null),a[i][a[i].id]=a[i]),o.id!==""&&(a[i][o.id]=s)):typeof o.id=="number"?(a[i]=Object.create(null),a[i][o.id]=s):i!=="Properties70"&&(i==="PoseNode"?a[i]=[s]:a[i]=s),typeof o.id=="number"&&(s.id=o.id),o.name!==""&&(s.attrName=o.name),o.type!==""&&(s.attrType=o.type),this.pushStack(s)}parseNodeAttr(e){let t=e[0];e[0]!==""&&(t=parseInt(e[0]),isNaN(t)&&(t=e[0]));let i="",r="";return e.length>1&&(i=e[1].replace(/^(\w+)::/,""),r=e[2]),{id:t,name:i,type:r}}parseNodeProperty(e,t,i){let r=t[1].replace(/^"/,"").replace(/"$/,"").trim(),s=t[2].replace(/^"/,"").replace(/"$/,"").trim();r==="Content"&&s===","&&(s=i.replace(/"/g,"").replace(/,$/,"").trim());let o=this.getCurrentNode();if(o.name==="Properties70"){this.parseNodeSpecialProperty(e,r,s);return}if(r==="C"){let c=s.split(",").slice(1),l=parseInt(c[0]),u=parseInt(c[1]),p=s.split(",").slice(3);p=p.map(function(h){return h.trim().replace(/^"/,"")}),r="connections",s=[l,u],$F(s,p),o[r]===void 0&&(o[r]=[])}r==="Node"&&(o.id=s),r in o&&Array.isArray(o[r])?o[r].push(s):r!=="a"?o[r]=s:o.a=s,this.setCurrentProp(o,r),r==="a"&&s.slice(-1)!==","&&(o.a=sx(s))}parseNodePropertyContinued(e){let t=this.getCurrentNode();t.a+=e,e.slice(-1)!==","&&(t.a=sx(t.a))}parseNodeSpecialProperty(e,t,i){let r=i.split('",').map(function(u){return u.trim().replace(/^\"/,"").replace(/\s/,"_")}),s=r[0],o=r[1],a=r[2],c=r[3],l=r[4];switch(o){case"int":case"enum":case"bool":case"ULongLong":case"double":case"Number":case"FieldOfView":l=parseFloat(l);break;case"Color":case"ColorRGB":case"Vector3D":case"Lcl_Translation":case"Lcl_Rotation":case"Lcl_Scaling":l=sx(l);break}this.getPrevNode()[s]={type:o,type2:a,flag:c,value:l},this.setCurrentProp(this.getPrevNode(),s)}},ux=class{parse(e){let t=new Af(e);t.skip(23);let i=t.getUint32();if(i<6400)throw new Error("THREE.FBXLoader: FBX version not supported, FileVersion: "+i);let r=Object.create(null);for(;!this.endOfContent(t);){let s=this.parseNode(t,i);s!==null&&(r[s.name]=s)}return r}endOfContent(e){return e.size()%16===0?(e.getOffset()+160+16&-16)>=e.size():e.getOffset()+160+16>=e.size()}parseNode(e,t){let i=Object.create(null),r=t>=7500?e.getUint64():e.getUint32(),s=t>=7500?e.getUint64():e.getUint32();t>=7500?e.getUint64():e.getUint32();let o=e.getUint8(),a=e.getString(o);if(r===0)return null;let c=[];for(let h=0;h<s;h++)c.push(this.parseProperty(e));let l=c.length>0?c[0]:"",u=c.length>1?c[1]:"",p=c.length>2?c[2]:"";for(i.singleProperty=s===1&&e.getOffset()===r;r>e.getOffset();){let h=this.parseNode(e,t);h!==null&&this.parseSubNode(a,i,h)}return i.propertyList=c,typeof l=="number"&&(i.id=l),u!==""&&(i.attrName=u),p!==""&&(i.attrType=p),a!==""&&(i.name=a),i}parseSubNode(e,t,i){if(i.singleProperty===!0){let r=i.propertyList[0];Array.isArray(r)?(t[i.name]=i,i.a=r):t[i.name]=r}else if(e==="Connections"&&i.name==="C"){let r=[];i.propertyList.forEach(function(s,o){o!==0&&r.push(s)}),t.connections===void 0&&(t.connections=[]),t.connections.push(r)}else if(i.name==="Properties70")Object.keys(i).forEach(function(s){t[s]=i[s]});else if(e==="Properties70"&&i.name==="P"){let r=i.propertyList[0],s=i.propertyList[1],o=i.propertyList[2],a=i.propertyList[3],c;r.indexOf("Lcl ")===0&&(r=r.replace("Lcl ","Lcl_")),s.indexOf("Lcl ")===0&&(s=s.replace("Lcl ","Lcl_")),s==="Color"||s==="ColorRGB"||s==="Vector"||s==="Vector3D"||s.indexOf("Lcl_")===0?c=[i.propertyList[4],i.propertyList[5],i.propertyList[6]]:c=i.propertyList[4],t[r]={type:s,type2:o,flag:a,value:c}}else t[i.name]===void 0?typeof i.id=="number"?(t[i.name]=Object.create(null),t[i.name][i.id]=i):t[i.name]=i:i.name==="PoseNode"?(Array.isArray(t[i.name])||(t[i.name]=[t[i.name]]),t[i.name].push(i)):t[i.name][i.id]===void 0&&(t[i.name][i.id]=i)}parseProperty(e){let t=e.getString(1),i;switch(t){case"C":return e.getBoolean();case"D":return e.getFloat64();case"F":return e.getFloat32();case"I":return e.getInt32();case"L":return e.getInt64();case"R":return i=e.getUint32(),e.getArrayBuffer(i);case"S":return i=e.getUint32(),e.getString(i);case"Y":return e.getInt16();case"b":case"c":case"d":case"f":case"i":case"l":let r=e.getUint32(),s=e.getUint32(),o=e.getUint32();if(s===0)switch(t){case"b":case"c":return e.getBooleanArray(r);case"d":return e.getFloat64Array(r);case"f":return e.getFloat32Array(r);case"i":return e.getInt32Array(r);case"l":return e.getInt64Array(r)}let a=t==="b"||t==="c"?1:t==="f"||t==="i"?4:8,c=new Uint8Array(e.getArrayBuffer(o)),l=new Uint8Array(r*a),u=Uw(c,{out:l}),p=new Af(u.buffer);switch(t){case"b":case"c":return p.getBooleanArray(r);case"d":return p.getFloat64Array(r);case"f":return p.getFloat32Array(r);case"i":return p.getInt32Array(r);case"l":return p.getInt64Array(r)}break;default:throw new Error("THREE.FBXLoader: Unknown property type "+t)}}},Af=class{constructor(e,t){this.dv=new DataView(e),this.offset=0,this.littleEndian=t!==void 0?t:!0,this._textDecoder=new TextDecoder}getOffset(){return this.offset}size(){return this.dv.buffer.byteLength}skip(e){this.offset+=e}getBoolean(){return(this.getUint8()&1)===1}getBooleanArray(e){let t=[];for(let i=0;i<e;i++)t.push(this.getBoolean());return t}getUint8(){let e=this.dv.getUint8(this.offset);return this.offset+=1,e}getInt16(){let e=this.dv.getInt16(this.offset,this.littleEndian);return this.offset+=2,e}getInt32(){let e=this.dv.getInt32(this.offset,this.littleEndian);return this.offset+=4,e}getInt32Array(e){let t=[];for(let i=0;i<e;i++)t.push(this.getInt32());return t}getUint32(){let e=this.dv.getUint32(this.offset,this.littleEndian);return this.offset+=4,e}getInt64(){let e,t;return this.littleEndian?(e=this.getUint32(),t=this.getUint32()):(t=this.getUint32(),e=this.getUint32()),t&2147483648?(t=~t&4294967295,e=~e&4294967295,e===4294967295&&(t=t+1&4294967295),e=e+1&4294967295,-(t*4294967296+e)):t*4294967296+e}getInt64Array(e){let t=[];for(let i=0;i<e;i++)t.push(this.getInt64());return t}getUint64(){let e,t;return this.littleEndian?(e=this.getUint32(),t=this.getUint32()):(t=this.getUint32(),e=this.getUint32()),t*4294967296+e}getFloat32(){let e=this.dv.getFloat32(this.offset,this.littleEndian);return this.offset+=4,e}getFloat32Array(e){let t=[];for(let i=0;i<e;i++)t.push(this.getFloat32());return t}getFloat64(){let e=this.dv.getFloat64(this.offset,this.littleEndian);return this.offset+=8,e}getFloat64Array(e){let t=[];for(let i=0;i<e;i++)t.push(this.getFloat64());return t}getArrayBuffer(e){let t=this.dv.buffer.slice(this.offset,this.offset+e);return this.offset+=e,t}getString(e){let t=this.offset,i=new Uint8Array(this.dv.buffer,t,e);this.skip(e);let r=i.indexOf(0);return r>=0&&(i=new Uint8Array(this.dv.buffer,t,r)),this._textDecoder.decode(i)}};function GF(n){let e="Kaydara FBX Binary  \0";return n.byteLength>=e.length&&e===Vw(n,0,e.length)}function HF(n){let e=["K","a","y","d","a","r","a","\\","F","B","X","\\","B","i","n","a","r","y","\\","\\"],t=0;function i(r){let s=n[r-1];return n=n.slice(t+r),t++,s}for(let r=0;r<e.length;++r)if(i(1)===e[r])return!1;return!0}function Gw(n){let e=/FBXVersion: (\d+)/,t=n.match(e);if(t)return parseInt(t[1]);throw new Error("THREE.FBXLoader: Cannot find the version number for the file given.")}function ix(n){return n/46186158e3}var VF=[];function Ef(n,e,t,i){let r;switch(i.mappingType){case"ByPolygonVertex":r=n;break;case"ByPolygon":r=e;break;case"ByVertice":r=t;break;case"AllSame":r=i.indices[0];break;default:console.warn("THREE.FBXLoader: unknown attribute mapping type "+i.mappingType)}i.referenceType==="IndexToDirect"&&(r=i.indices[r]);let s=r*i.dataSize,o=s+i.dataSize;return WF(VF,i.buffer,s,o)}var rx=new Tn,Za=new O;function Hw(n){let e=new De,t=new De,i=new De,r=new De,s=new De,o=new De,a=new De,c=new De,l=new De,u=new De,p=new De,h=new De,f=n.inheritType?n.inheritType:0;n.translation&&e.setPosition(Za.fromArray(n.translation));let m=Hl(0);if(n.preRotation){let D=n.preRotation.map(yn.degToRad);D.push(m),t.makeRotationFromEuler(rx.fromArray(D))}if(n.rotation){let D=n.rotation.map(yn.degToRad);D.push(n.eulerOrder||m),i.makeRotationFromEuler(rx.fromArray(D))}if(n.postRotation){let D=n.postRotation.map(yn.degToRad);D.push(m),r.makeRotationFromEuler(rx.fromArray(D)),r.invert()}n.scale&&s.scale(Za.fromArray(n.scale)),n.scalingOffset&&a.setPosition(Za.fromArray(n.scalingOffset)),n.scalingPivot&&o.setPosition(Za.fromArray(n.scalingPivot)),n.rotationOffset&&c.setPosition(Za.fromArray(n.rotationOffset)),n.rotationPivot&&l.setPosition(Za.fromArray(n.rotationPivot)),n.parentMatrixWorld&&(p.copy(n.parentMatrix),u.copy(n.parentMatrixWorld));let _=t.clone().multiply(i).multiply(r),g=new De;g.extractRotation(u);let x=new De;x.copyPosition(u);let T=x.clone().invert().multiply(u),v=g.clone().invert().multiply(T),b=s,A=new De;if(f===0)A.copy(g).multiply(_).multiply(v).multiply(b);else if(f===1)A.copy(g).multiply(v).multiply(_).multiply(b);else{let U=new De().scale(new O().setFromMatrixScale(p)).clone().invert(),N=v.clone().multiply(U);A.copy(g).multiply(_).multiply(N).multiply(b)}let M=l.clone().invert(),d=o.clone().invert(),S=e.clone().multiply(c).multiply(l).multiply(t).multiply(i).multiply(r).multiply(M).multiply(a).multiply(o).multiply(s).multiply(d),P=new De().copyPosition(S),C=u.clone().multiply(P);return h.copyPosition(C),S=h.clone().multiply(A),S.premultiply(u.invert()),S}function Hl(n){n=n||0;let e=["ZYX","YZX","XZY","ZXY","YXZ","XYZ"];return n===6?(console.warn("THREE.FBXLoader: unsupported Euler Order: Spherical XYZ. Animations and rotations may be incorrect."),e[0]):e[n]}function sx(n){return n.split(",").map(function(t){return parseFloat(t)})}function Vw(n,e,t){return e===void 0&&(e=0),t===void 0&&(t=n.byteLength),new TextDecoder().decode(new Uint8Array(n,e,t))}function $F(n,e){for(let t=0,i=n.length,r=e.length;t<r;t++,i++)n[i]=e[t]}function WF(n,e,t,i){for(let r=t,s=0;r<i;r++,s++)n[s]=e[r];return n}var px=["glb","gltf","obj","stl","ply","fbx"],$w="#8899bb",qF=16747553,Q_e={id:Nd.pluginId,activate(n){n.ui.registerPanel({id:"model3d",label:"3D Viewer",mount(e,t){let i=Cf(Nd,t.host),r=!1,s=0,o="",a=null,c=null,l=null,u=null,p={vertices:0,triangles:0},h=[],f=[],m=50;function _(){D.disabled=h.length===0,U.disabled=f.length===0}function g(H){h.push(H),h.length>m&&h.shift(),f.length=0,_()}function x(){let H=h.pop();if(!H){ot("Nothing to undo.");return}H.revert(),Hn(),f.push(H),_(),ot(`Undid: ${H.label}. Ctrl+Z again for the previous change.`)}function T(){let H=f.pop();if(!H){ot("Nothing to redo.");return}H.apply(),Hn(),h.push(H),_(),ot(`Redid: ${H.label}.`)}function v(H,B){H.position.copy(B.position),H.quaternion.copy(B.quaternion),H.scale.copy(B.scale)}let b=document.createElement("div");b.className="model3d-panel";let A=document.createElement("div");A.className="model3d-toolbar";let M=document.createElement("button");M.type="button",M.textContent="Open model";let d=document.createElement("input");d.type="file",d.accept=px.map(H=>`.${H}`).join(","),d.hidden=!0,d.setAttribute("aria-label","3D model file"),M.onclick=()=>d.click(),d.onchange=()=>{let H=d.files?.[0];H&&ne(H)};let S=document.createElement("button");S.type="button",S.textContent="Send view to chat",S.onclick=()=>{re()};let P=document.createElement("button");P.type="button",P.textContent="Store on server",P.onclick=()=>{Ne()};let C=document.createElement("button");C.type="button",C.textContent="Reset view",C.onclick=()=>ae();let D=document.createElement("button");D.type="button",D.textContent="Undo",D.disabled=!0,D.onclick=()=>x();let U=document.createElement("button");U.type="button",U.textContent="Redo",U.disabled=!0,U.onclick=()=>T();let N=document.createElement("div");N.className="model3d-objects model3d-closed";let k=document.createElement("button");k.type="button",k.textContent="Objects",k.onclick=()=>{let H=N.classList.toggle("model3d-closed");k.classList.toggle("model3d-active",!H),ei()};let $=[{mode:"translate",label:"Move"},{mode:"rotate",label:"Rotate"},{mode:"scale",label:"Scale"}],Z=[],W=document.createElement("div");W.className="model3d-modes";for(let H of $){let B=document.createElement("button");B.type="button",B.textContent=H.label,B.onclick=()=>{Ut.setMode(H.mode);for(let ce of Z)ce.classList.remove("model3d-active");B.classList.add("model3d-active")},Z.push(B),W.append(B)}Z[0].classList.add("model3d-active");let Q=document.createElement("input");Q.type="color",Q.value=$w,Q.setAttribute("aria-label","Material color");let j=document.createElement("button");j.type="button",j.textContent="Apply color",j.onclick=()=>L(Q.value);let se=document.createElement("input");se.type="checkbox",se.id="model3d-wireframe";let de=document.createElement("label");de.htmlFor="model3d-wireframe",de.textContent="Wireframe",se.onchange=()=>I(se.checked);let Me=document.createElement("output");Me.className="model3d-status",Me.setAttribute("aria-live","polite"),A.append(M,S,P,C,D,U,k,W,Q,j,de,se),b.append(A),b.append(N);let Le=document.createElement("div");Le.className="model3d-view";let te=document.createElement("div");te.className="model3d-stats",b.append(Le,te,Me),e.append(b);let fe=new Kc,we=new Sn(50,1,.1,2e3),Ve=new O(6,4,8);we.position.copy(Ve);let ge=new sf({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});ge.setPixelRatio(Math.min(window.devicePixelRatio,2)),Le.append(ge.domElement);let qe=new lf(we,ge.domElement);qe.enableDamping=!0;let Ut=new df(we,ge.domElement),We=null;Ut.addEventListener("dragging-changed",H=>{if(qe.enabled=!H.value,H.value)l&&(We={object:l,position:l.position.clone(),quaternion:l.quaternion.clone(),scale:l.scale.clone()});else{let B=We;if(We=null,B){let ce=B.object,le={position:ce.position.clone(),quaternion:ce.quaternion.clone(),scale:ce.scale.clone()};(!ce.position.equals(B.position)||!ce.quaternion.equals(B.quaternion)||!ce.scale.equals(B.scale))&&(g({label:"object transform",apply:()=>v(ce,le),revert:()=>v(ce,B)}),Hn())}}}),fe.add(Ut.getHelper()),fe.add(new dl(16777215,1118481,1));let Et=new Ts(16777215,1.6);Et.position.set(5,8,5),fe.add(Et);let kt=new yl(12,24);fe.add(kt);let mt=new Po,vn=new Be;ge.domElement.addEventListener("pointerdown",H=>Pn(H));function Zt(){let H=Le.clientWidth||320,B=Le.clientHeight||240;ge.setSize(H,B,!1),we.aspect=H/B,we.updateProjectionMatrix()}let pi=new ResizeObserver(Zt);pi.observe(Le),Zt();function Ht(){r||(qe.update(),u&&l&&(u.update(),u.visible=l.visible),ge.render(fe,we),s=requestAnimationFrame(Ht))}s=requestAnimationFrame(Ht);function ot(H,B=!1){Me.textContent=H,Me.classList.toggle("model3d-problem",B)}function Pn(H){if(!c)return;let B=ge.domElement.getBoundingClientRect();vn.x=(H.clientX-B.left)/B.width*2-1,vn.y=-((H.clientY-B.top)/B.height)*2+1,mt.setFromCamera(vn,we);let ce=jt(c).filter(Ue=>Ue.visible),ie=mt.intersectObjects(ce,!1).find(Ue=>Ue.object instanceof ye);Jn(ie?ie.object:null)}function hi(H,B){let ce=H.name.trim();return ce!==""?ce:`Object ${B+1}`}function Jn(H){u&&(fe.remove(u),u.dispose(),u=null),l=H,H?(u=new _l(H,qF),fe.add(u),Ut.attach(H)):Ut.detach(),ei()}function ei(){if(N.textContent="",!c){let B=document.createElement("div");B.className="model3d-obj-empty",B.textContent="Open a model to list its objects.",N.append(B),k.textContent="Objects";return}let H=jt(c);H.forEach((B,ce)=>{let le=document.createElement("div");le.className="model3d-obj-row";let ie=hi(B,ce),Ue=document.createElement("button");Ue.type="button",Ue.className="model3d-obj-name",Ue.textContent=B===l?`\u25B8 ${ie}`:ie,Ue.setAttribute("aria-label",B===l?`${ie} (selected)`:`Select ${ie}`),Ue.onclick=()=>Jn(B),B===l&&le.classList.add("model3d-selected");let bt=document.createElement("button");bt.type="button",bt.className="model3d-obj-toggle",bt.textContent=B.visible?"Hide":"Show",bt.setAttribute("aria-label",B.visible?`Hide ${ie}`:`Show ${ie}`),bt.onclick=()=>G(B),B.visible||le.classList.add("model3d-hidden"),le.append(Ue,bt),N.append(le)}),k.textContent=`Objects \xB7 ${H.length}`}function G(H){let B=H.visible;H.visible=!B;let ce=H.name.trim()||"object";g({label:`${H.visible?"show":"hide"} ${ce}`,apply:()=>{H.visible=!B},revert:()=>{H.visible=B}}),ei(),ot(`${H.visible?"Shown":"Hidden"} ${ce} \u2014 Ctrl+Z undoes it.`)}function Hn(){if(!c)return;let H=new Kn().setFromObject(c);H.isEmpty()||(kt.position.y=H.min.y)}function Vt(){return new bs({color:$w,metalness:.1,roughness:.6})}function qt(H){p.vertices=0,p.triangles=0,H.traverse(B=>{if(!(B instanceof ye))return;let ce=B.geometry;if(!ce)return;let le=ce.getAttribute("position");le&&(p.vertices+=le.count);let ie=ce.getIndex(),Ue=ie?ie.count:le?le.count:0;p.triangles+=Math.floor(Ue/3)})}function ve(H){let B=[],ce=new Set;return H.traverse(le=>{if(!(le instanceof ye))return;let ie=le.material,Ue=Array.isArray(ie)?ie:ie?[ie]:[];for(let bt of Ue){let cn=bt;if(!cn.color)continue;let Si=`#${cn.color.getHexString()}`;ce.has(Si)||(ce.add(Si),B.push({name:cn.name??`material-${B.length}`,hex:Si}))}}),B}function jt(H){let B=[];return H.traverse(ce=>{ce instanceof ye&&B.push(ce)}),B}function Xe(H,B){let ce=[];for(let ie of H){let Ue=ie.material,bt=Array.isArray(Ue)?Ue:Ue?[Ue]:[];for(let cn of bt){let Si=cn;Si.color&&(ce.push({target:Si,before:Si.color.clone()}),Si.color.set(B))}}if(ce.length===0)return 0;let le=B;return g({label:`material color (${ce.length})`,apply:()=>{for(let ie of ce)ie.target.color?.set(le)},revert:()=>{for(let ie of ce)ie.target.color?.copy(ie.before)}}),ce.length}function Qe(H,B){let ce=[];for(let le of H){let ie=le.material,Ue=Array.isArray(ie)?ie:ie?[ie]:[];for(let bt of Ue){let cn=bt;typeof cn.wireframe=="boolean"&&(ce.push({target:cn,before:cn.wireframe}),cn.wireframe=B)}}return ce.length===0?0:(g({label:`wireframe ${B?"on":"off"}`,apply:()=>{for(let le of ce)le.target.wireframe=B},revert:()=>{for(let le of ce)le.target.wireframe=le.before}}),ce.length)}function L(H){if(!c){ot("Open a model first.",!0);return}let B=Xe(jt(c),H);B===0?ot("No colored materials found.",!0):ot(`Color applied to ${B} material${B===1?"":"s"}. Undo available.`)}function I(H){if(!c){ot("Open a model first.",!0);return}let B=Qe(jt(c),H);B===0?ot("No wireframe-capable materials found.",!0):ot(`Wireframe ${H?"on":"off"} (${B} material${B===1?"":"s"}). Undo available.`)}function q(H,B){let ce=jt(H);if(!B)return ce;let le=B.toLowerCase();return ce.filter(ie=>ie.name.toLowerCase().includes(le))}function pe(H){if(!c)return;if(H.kind==="transform"){let ce=l??c,le={position:ce.position.clone(),quaternion:ce.quaternion.clone(),scale:ce.scale.clone()};H.position&&ce.position.set(H.position[0],H.position[1],H.position[2]),H.rotation&&ce.rotation.set(H.rotation[0],H.rotation[1],H.rotation[2]),H.scale&&ce.scale.set(H.scale[0],H.scale[1],H.scale[2]);let ie={position:ce.position.clone(),quaternion:ce.quaternion.clone(),scale:ce.scale.clone()};g({label:"agent transform",apply:()=>v(ce,ie),revert:()=>v(ce,le)}),Hn();return}let B=q(c,H.mesh);if(H.kind==="color"&&H.hex){Xe(B,H.hex)===0&&ot("Agent color edit matched no colored materials.",!0);return}H.kind==="wireframe"&&typeof H.wireframe=="boolean"&&Qe(B,H.wireframe)===0&&ot("Agent wireframe edit matched no materials.",!0)}function ae(){we.position.copy(Ve),qe.target.set(0,0,0),qe.update(),Ut.detach(),ot("View reset.")}function xe(H){H.traverse(B=>{let ce=B;ce.geometry?.dispose();let le=ce.material;if(Array.isArray(le))for(let ie of le)ie.dispose();else le&&le.dispose()})}function be(H){let ce="";for(let le=0;le<H.length;le+=32768){let ie=H.subarray(le,le+32768);ce+=String.fromCharCode(...ie)}return btoa(ce)}async function ne(H){let B=H.name.split(".").pop()?.toLowerCase()??"";if(!px.includes(B)){ot(`Unsupported format: ${H.name}. Supported: ${px.join(", ")}.`,!0);return}ot(`Loading ${H.name}\u2026`);let ce=await H.arrayBuffer(),le=null;try{if(B==="glb"||B==="gltf"){let Qi=URL.createObjectURL(H);try{le=await new Promise(($l,is)=>{new gf().load(Qi,Qa=>$l(Qa.scene),void 0,is)})}finally{URL.revokeObjectURL(Qi)}}else B==="obj"?le=new bf().parse(new TextDecoder().decode(ce)):B==="stl"?le=new ye(new Mf().parse(ce),Vt()):B==="ply"?le=new ye(new Sf().parse(ce),Vt()):B==="fbx"&&(le=new wf().parse(ce,""))}catch(Qi){if(t.signal.aborted)return;ot(`Failed to parse ${H.name}: ${String(Qi)}`,!0);return}if(!le||t.signal.aborted)return;c&&(fe.remove(c),xe(c),c=null,Jn(null));let ie=new Xn;ie.add(le);let Ue=new Kn().setFromObject(ie),bt=Ue.getSize(new O),Si=4/(Math.max(bt.x,bt.y,bt.z)||1);ie.scale.setScalar(Si);let Ja=Ue.getCenter(new O).multiplyScalar(Si);ie.position.sub(Ja),fe.add(ie),c=ie,Hn(),a=H,o=B,qt(ie);let Vl=jt(ie)[0];Vl&&Jn(Vl),te.textContent=`${H.name} \xB7 ${p.vertices.toLocaleString()} vertices \xB7 ${p.triangles.toLocaleString()} triangles`,ot(`Loaded ${H.name} (${p.triangles.toLocaleString()} triangles). Drag to orbit, click a mesh or use the Objects list to select, hide, or transform it.`),i.invoke("model.register",{name:H.name,format:B,sizeBytes:H.size}).then(Qi=>{!t.signal.aborted&&Qi.ok&&(ee=Qi.modelId,ue=0,ot(`Loaded ${H.name} \xB7 registered server-side (${Qi.modelId}). The agent can now edit it live in this panel.`))}).catch(()=>{})}async function re(){if(!c||!a){ot("Open a model first.",!0);return}ge.render(fe,we);let B=ge.domElement.toDataURL("image/png").slice(22),ce=new Kn().setFromObject(c),le={cameraPosition:we.position.toArray(),cameraTarget:qe.target.toArray(),boundingBox:{min:ce.min.toArray(),max:ce.max.toArray()},vertexCount:p.vertices,triangleCount:p.triangles,materialColors:ve(c).slice(0,32)};S.disabled=!0;try{let ie=await i.invoke("model.snapshot.submit",{name:a.name,format:o,pngBase64:B,metadata:le});if(t.signal.aborted)return;ie.ok?ot("View captured. Now say \xAB look at the model \xBB and the agent will see it from this angle."):ot(`Capture failed: ${ie.error??"unknown error"}`,!0)}catch(ie){t.signal.aborted||ot(`Capture failed: ${String(ie)}`,!0)}finally{S.disabled=!1}}let _e=6;async function Ne(){if(!a){ot("Open a model first.",!0);return}if(a.size>_e*1024*1024){ot(`File is ${(a.size/1024/1024).toFixed(1)} MiB \u2014 above the ${_e} MiB server cap. It stays on this machine only.`,!0);return}P.disabled=!0;try{let H=new Uint8Array(await a.arrayBuffer()),B=await i.invoke("model.upload",{name:a.name,format:o,sizeBytes:a.size,dataBase64:be(H)});if(t.signal.aborted)return;B.stored?ot(`Stored on the server (${B.modelId}) \u2014 reopenable from any device with access to this OpenClaw installation.`):ot(`Server storage failed: ${B.error??"unknown error"}`,!0)}catch(H){t.signal.aborted||ot(`Server storage failed: ${String(H)}`,!0)}finally{P.disabled=!1}}Le.addEventListener("dragover",H=>{H.preventDefault(),Le.classList.add("model3d-drop")}),Le.addEventListener("dragleave",()=>Le.classList.remove("model3d-drop")),Le.addEventListener("drop",H=>{H.preventDefault(),Le.classList.remove("model3d-drop");let B=H.dataTransfer?.files?.[0];B&&ne(B)});let F=H=>{let B=H.target;if(B instanceof HTMLInputElement||B instanceof HTMLTextAreaElement||!H.ctrlKey&&!H.metaKey)return;let ce=H.key.toLowerCase();ce==="z"?(H.preventDefault(),H.shiftKey?T():x()):ce==="y"&&(H.preventDefault(),T())};document.addEventListener("keydown",F),ot("Open a .glb, .gltf, .obj, .stl, .ply or .fbx file (button or drag & drop). Ctrl+Z / Ctrl+Y undo and redo edits.");let ee="",ue=0,Se=window.setInterval(()=>{r||!c||!ee||i.invoke("model.sync",{modelId:ee,cursor:ue}).then(H=>{if(r||t.signal.aborted||!H.ok||!H.exists)return;let B=H.commands;if(ue=H.revision,B.length!==0){for(let ce of B)pe(ce);Le.classList.add("model3d-live-flash"),window.setTimeout(()=>Le.classList.remove("model3d-live-flash"),700),ot(`Agent applied ${B.length} edit${B.length===1?"":"s"} live \u2014 Ctrl+Z undoes them.`)}}).catch(()=>{})},700),Ae={...t};return{update(H){Object.assign(Ae,H)},focus(){M.focus()},dispose(){r=!0,cancelAnimationFrame(s),window.clearInterval(Se),document.removeEventListener("keydown",F),pi.disconnect(),qe.dispose(),Ut.dispose(),u&&(fe.remove(u),u.dispose(),u=null),c&&xe(c),ge.dispose(),b.remove()}}}})}};export{Q_e as default};
