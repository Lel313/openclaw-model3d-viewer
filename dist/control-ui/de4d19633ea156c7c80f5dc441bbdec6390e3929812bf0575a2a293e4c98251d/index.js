var JE=Object.defineProperty;var Xo=(n,e)=>{for(var t in e)JE(n,t,{get:e[t],enumerable:!0})};function Bd(n){return n!==null&&typeof n=="object"&&!Array.isArray(n)}function zd(n){if(!n.pluginId.trim())throw new Error("Feature contracts require a plugin id");for(let e of Object.keys(n.operations))if(!/^[a-z][a-z0-9._-]{0,127}$/u.test(e))throw new Error(`Invalid feature operation id: ${e}`);for(let e of Object.keys(n.events))if(!/^[a-z][a-z0-9_-]{0,127}$/u.test(e))throw new Error(`Invalid feature event id: ${e}`);return n}function Gd(n,e){if(e.pluginId!==n.pluginId)throw new Error("Feature contract must belong to the active browser plugin");let t=async(s,o,a={})=>{e.signal.throwIfAborted();let c=await e.request("plugins.sessionAction",{pluginId:n.pluginId,actionId:s,payload:o,...a});if(e.signal.throwIfAborted(),!Bd(c)||c.ok!==!0)throw new Error(Bd(c)&&typeof c.error=="string"?c.error:"Feature operation returned an invalid response");return c.result},i=(s,o)=>e.onEvent(`plugin.${n.pluginId}.${s}`,a=>o(a));return{invoke:t,on:i,watch:(s,o,a)=>{if(n.operations[s]?.kind!=="query")throw new Error("Only feature queries can be watched");let c=!1,l=0,u=!1,p=e.connection.connected,h=()=>{l+=1,!(c||!e.connection.connected||u)&&(u=!0,queueMicrotask(()=>{if(u=!1,c||!e.connection.connected)return;let _=l;t(s,o,{sessionKey:a.sessionKey,agentId:a.agentId}).then(g=>{!c&&_===l&&e.connection.connected&&a.onChange(g)},g=>{!c&&_===l&&e.connection.connected&&a.onError(g instanceof Error?g:new Error(String(g)))})}))},d=a.events.map(_=>i(_,h));d.push(e.subscribe(()=>{p!==e.connection.connected&&(p=e.connection.connected,h())}));let f=()=>{c=!0,l+=1;for(let _ of d)_();e.signal.removeEventListener("abort",f)};return e.signal.addEventListener("abort",f,{once:!0}),e.signal.aborted?f():h(),f}}}var $={};Xo($,{Assign:()=>DA,Clone:()=>OA,Create:()=>FA,Discard:()=>UA,Metrics:()=>er,Update:()=>GA});var er={assign:0,create:0,clone:0,discard:0,update:0};var E={};Xo(E,{CodePointCount:()=>dA,Counted:()=>vA,Entries:()=>SA,EntriesRegExp:()=>MA,Every:()=>gA,EveryAll:()=>xA,GraphemeCount:()=>hA,HasPropertyKey:()=>bA,IsArray:()=>uc,IsBigInt:()=>lc,IsBoolean:()=>Lx,IsClassInstance:()=>pA,IsConstructor:()=>sA,IsDeepEqual:()=>$d,IsEqual:()=>bt,IsFunction:()=>Dx,IsGreaterEqualThan:()=>Nx,IsGreaterThan:()=>cA,IsInteger:()=>Hd,IsLessEqualThan:()=>Ox,IsLessThan:()=>lA,IsMaxLength:()=>fA,IsMinLength:()=>mA,IsMultipleOf:()=>uA,IsNull:()=>cu,IsNumber:()=>lu,IsObject:()=>pc,IsObjectNotArray:()=>oA,IsString:()=>uu,IsSymbol:()=>aA,IsUndefined:()=>Vd,IsUnsafePropertyKey:()=>Ux,IsValueLike:()=>Fx,Keys:()=>au,ShiftLeft:()=>pu,Some:()=>yA,SomeAll:()=>_A,Symbols:()=>TA,Values:()=>wA});function Ko(n,e,t){return n>=e&&n<=t}function QE(n){return n===8205}function Ax(n){return Ko(n,127462,127487)}function eA(n){return Ko(n,65024,65039)}function tA(n){return Ko(n,768,879)||Ko(n,6832,6911)||Ko(n,7616,7679)||Ko(n,65056,65071)}function su(n){return n>65535?2:1}function Ix(n,e){for(;e<n.length;){let t=n.codePointAt(e);if(tA(t)||eA(t))e+=su(t);else break}return e}function nA(n,e){let t=n.codePointAt(e),i=e+su(t);for(i=Ix(n,i);i<n.length-1&&QE(n.codePointAt(i));){let r=n.codePointAt(i+1);i+=1+su(r),i=Ix(n,i)}return Ax(t)&&i<n.length&&Ax(n.codePointAt(i))&&(i+=su(n.codePointAt(i))),i}function Rx(n){let e=0,t=0;for(;t<n.length;)t=nA(n,t),e++;return e}function ou(n){let e=0,t=0,i=0;for(;t<n.length;){let r=n.charCodeAt(t++)>>10;e+=+((i<<8|r)!==13879),i=r}return e}function Cx(n,e){return n.length<=e||n.length<=e<<1&&ou(n)<=e}function Px(n,e){return n.length>=e<<1||n.length>=e&&ou(n)>=e}function uc(n){return Array.isArray(n)}function lc(n){return bt(typeof n,"bigint")}function Lx(n){return bt(typeof n,"boolean")}function sA(n){if(Vd(n)||!Dx(n))return!1;let e=Function.prototype.toString.call(n);return!!(/^class\s/.test(e)||/\[native code\]/.test(e))}function Dx(n){return bt(typeof n,"function")}function Hd(n){return Number.isInteger(n)}function cu(n){return bt(n,null)}function lu(n){return Number.isFinite(n)}function oA(n){return pc(n)&&!uc(n)}function pc(n){return bt(typeof n,"object")&&!cu(n)}function uu(n){return bt(typeof n,"string")}function aA(n){return bt(typeof n,"symbol")}function Vd(n){return bt(n,void 0)}function bt(n,e){return n===e}function cA(n,e){return n>e}function lA(n,e){return n<e}function Ox(n,e){return n<=e}function Nx(n,e){return n>=e}function uA(n,e){if(lc(n)||lc(e))return BigInt(n)%BigInt(e)===0n;if(!lu(n))return!0;let t=n%e;if(Hd(n))return t===0||1/e%1===0;let i=Math.abs(t);return Math.min(i,Math.abs(e)-i)<=Number.EPSILON*Math.abs(n)}function pA(n){if(!pc(n))return!1;let e=globalThis.Object.getPrototypeOf(n);return cu(e)?!1:bt(typeof e.constructor,"function")&&!(bt(e.constructor,globalThis.Object)||bt(e.constructor.name,"Object"))}function Fx(n){return lc(n)||Lx(n)||cu(n)||lu(n)||uu(n)||Vd(n)}function hA(n){return Rx(n)}function dA(n){return ou(n)}function fA(n,e){return Cx(n,e)}function mA(n,e){return Px(n,e)}function gA(n,e,t){return n.every((i,r)=>r<e||t(i,r))}function xA(n,e,t){let i=!0;return n.forEach((r,s)=>{s>=e&&!t(r,s)&&(i=!1)}),i}function yA(n,e){return n.some((t,i)=>e(t,i))}function _A(n,e){let t=!1;return n.forEach((i,r)=>{e(i,r)&&(t=!0)}),t}function vA(n,e){return n.reduce((t,i,r)=>e(i,r)?++t:t,0)}function pu(n,e,t){return bt(n.length,0)?t():e(n[0],n.slice(1))}function Ux(n){return bt(n,"__proto__")||bt(n,"constructor")||bt(n,"prototype")}function bA(n,e){return Ux(e)?Object.prototype.hasOwnProperty.call(n,e):e in n}function MA(n){return au(n).map(e=>[new RegExp(`^${e}$`),n[e]])}function SA(n){return Object.entries(n)}function au(n){return Object.getOwnPropertyNames(n)}function TA(n){return Object.getOwnPropertySymbols(n)}function wA(n){return Object.values(n)}function EA(n,e){if(!pc(e))return!1;let t=au(n);return bt(t.length,au(e).length)&&t.every(i=>$d(n[i],e[i]))}function AA(n,e){return uc(e)&&bt(n.length,e.length)&&n.every((t,i)=>$d(n[i],e[i]))}function $d(n,e){return uc(n)?AA(n,e):pc(n)?EA(n,e):bt(n,e)}var nr={};Xo(nr,{Get:()=>LA,Reset:()=>CA,Set:()=>PA});var tr={immutableTypes:!1,maxErrors:8,maxParseErrors:1,maxInstantiationCount:128,useAcceleration:!0,exactOptionalPropertyTypes:!1,enumerableKind:!1,correctiveParse:!1,unionPrioritySort:!0};function CA(){tr.immutableTypes=!1,tr.maxErrors=8,tr.maxParseErrors=1,tr.maxInstantiationCount=128,tr.useAcceleration=!0,tr.exactOptionalPropertyTypes=!1,tr.enumerableKind=!1,tr.correctiveParse=!1,tr.unionPrioritySort=!0}function PA(n){for(let e of E.Keys(n)){let t=n[e];t!==void 0&&Object.defineProperty(tr,e,{value:t})}}function LA(){return tr}function Di(n){return[...E.Keys(n),...E.Symbols(n)]}function Bx(n,e){if(!e.has(n)){e.add(n);for(let t of Di(n)){let i=Object.getOwnPropertyDescriptor(n,t);!i||!("value"in i)||E.IsObject(i.value)&&Bx(i.value,e)}Object.freeze(n)}}function Ps(n){return nr.Get().immutableTypes&&Bx(n,new WeakSet),n}function DA(n,e){er.assign+=1;let t={},i=Di(e),r=Di(n);for(let s of r)i.includes(s)||Object.defineProperty(t,s,Object.getOwnPropertyDescriptor(n,s));for(let s of i)Object.defineProperty(t,s,Object.getOwnPropertyDescriptor(e,s));return Ps(t)}function OA(n){er.clone+=1;let e={};for(let t of Di(n)){if(E.IsUnsafePropertyKey(t))continue;let i=Object.getOwnPropertyDescriptor(n,t);E.IsEqual(i.enumerable,!0)?e[t]=i.value:Object.defineProperty(e,t,i)}return e}function zx(n,e){return{...n,...e}}function NA(n,e){for(let t of Object.keys(e))Object.defineProperty(n,t,{configurable:!0,writable:!0,enumerable:!1,value:e[t]});return n}function FA(n,e,t={}){er.create+=1;let i=zx(e,t),r=nr.Get().enumerableKind?zx(i,n):NA(i,n);return Ps(r)}function UA(n,e){er.discard+=1;let t={};for(let i of Di(n)){if(e.includes(i))continue;let r=Object.getOwnPropertyDescriptor(n,i);Object.defineProperty(t,i,r)}return Ps(t)}function kA(n,e,t,i){for(let r of Di(n)){if(E.IsUnsafePropertyKey(r)||e.includes(r)||t.includes(r))continue;let s=Object.getOwnPropertyDescriptor(n,r);Object.defineProperty(i,r,s)}}function BA(n,e,t){let i=nr.Get().enumerableKind;for(let r of e)E.IsUnsafePropertyKey(r)||Object.defineProperty(t,r,{configurable:!0,writable:!0,enumerable:i,value:n[r]})}function zA(n,e,t){for(let i of e)E.IsUnsafePropertyKey(i)||Object.defineProperty(t,i,{configurable:!0,enumerable:!0,writable:!0,value:n[i]})}function GA(n,e,t){er.update+=1;let i={},r=Di(e),s=Di(t);return kA(n,r,s,i),BA(e,r,i),zA(t,s,i),Ps(i)}function De(n,e){return E.IsObject(n)&&E.HasPropertyKey(n,"~kind")&&E.IsEqual(n["~kind"],e)}function _n(n){return E.IsObject(n)}function Ue(n,e,t){return $.Create({"~kind":"Deferred"},{type:"deferred",action:n,parameters:e,options:t},{})}function Ls(n){return De(n,"Deferred")}function br(n,e){return $.Update(n,{"~readonly":!0},e)}function Gx(n,e,t,i){let r=he(n,e,t);return br(r,i)}function Mr(n,e){return $.Update(n,{"~optional":!0},e)}function Hx(n,e,t,i){let r=he(n,e,t);return Mr(r,i)}function Oi(n,e){return $.Create({"~kind":"Array"},{type:"array",items:n},e)}function jt(n){return De(n,"Array")}function hu(n){return $.Discard(n,["~kind","type","items"])}function Sr(n,e,t={}){return $.Create({"~kind":"Constructor"},{type:"constructor",parameters:n,instanceType:e},t)}function wn(n){return De(n,"Constructor")}function Vx(n){return $.Discard(n,["~kind","type","parameters","instanceType"])}function Tr(n,e,t={}){return $.Create({"~kind":"Function"},{type:"function",parameters:n,returnType:e},t)}function En(n){return De(n,"Function")}function $x(n){return $.Discard(n,["~kind","type","parameters","returnType"])}function ss(n,e){return $.Create({"~kind":"Ref"},{$ref:n},e)}function dn(n){return De(n,"Ref")}function Ds(n,e){return $.Create({"~kind":"Generic"},{type:"generic",parameters:n,expression:e})}function Yo(n){return De(n,"Generic")}function Zo(n){return $.Create({"~kind":"Any"},{},n)}function Zt(n){return De(n,"Any")}var Wx="(?!)";function Pt(n){return $.Create({"~kind":"Never"},{not:{}},n)}function ir(n){return De(n,"Never")}function wr(n,e={}){return Ue("AddOptional",[n],e)}function du(n,e={}){return Mr(n,e)}function qx(n){return du(n)}function Pn(n){return _n(n)&&E.HasPropertyKey(n,"~optional")}function jx(n){return E.Keys(n).filter(e=>!Pn(n[e]))}function fu(n){return E.Keys(n)}function mu(n){return E.Values(n)}function Ye(n,e={}){let t=jx(n),i=t.length>0?{required:t}:{};return $.Create({"~kind":"Object"},{type:"object",...i,properties:n},e)}function Tt(n){return De(n,"Object")}function Xx(n){return $.Discard(n,["~kind","type","properties","required"])}function Ln(n){return $.Create({"~kind":"Unknown"},{},n)}function cn(n){return De(n,"Unknown")}function Er(n,e,t){let i=E.Keys(n).reduce((r,s)=>({...r,[s]:$.Update(n[s],{},{$id:s})}),{});return $.Create({"~kind":"Cyclic"},{$defs:i,$ref:e},t)}function Gn(n){return De(n,"Cyclic")}function Kx(n){return $.Update(n,{"~unsafe":null},{})}function gu(n){return E.IsObjectNotArray(n)&&E.HasPropertyKey(n,"~unsafe")&&E.IsNull(n["~unsafe"])}var Ar={};Xo(Ar,{Match:()=>HA});function HA(n,e){return e[n.length]?.(...n)??(()=>{throw Error("Invalid Arguments")})()}function hc(...n){let[e,t]=Ar.Match(n,{2:(i,r)=>[i,r,r],1:i=>[i,Ln(),Ln()]});return $.Create({"~kind":"Infer"},{type:"infer",name:e,extends:t},{})}function ln(n){return De(n,"Infer")}function co(n,e,t,i={}){return $.Create({"~kind":"Dependent"},{if:n,then:e,else:t},i)}function en(n){return De(n,"Dependent")}function Yx(n){return $.Discard(n,["~kind","if","then","else"])}function Zx(n){return E.IsObjectNotArray(n)}function Jx(n){return E.Keys(n).filter(t=>isNaN(t)).reduce((t,i)=>[...t,n[i]],[])}function Qx(n){return E.IsString(n)||E.IsNumber(n)}function e0(n,e){let t=Zx(n)?Jx(n):n;return $.Create({"~kind":"Enum"},{enum:t},e)}function Hn(n){return De(n,"Enum")}function pi(n,e={}){return $.Create({"~kind":"Intersect"},{allOf:n},e)}function mt(n){return De(n,"Intersect")}function t0(n){return $.Discard(n,["~kind","allOf"])}function vn(){throw new Error("Unreachable")}var n0=new Float64Array(1),vz=new DataView(n0.buffer),bz=new Uint8Array(n0.buffer);var Mz=new TextEncoder;var dc=class{constructor(e,t){this.type=e,this.decode=t}Encode(e){let t=this.type,i=xu(t)?o=>this.decode(t["~codec"].decode(o)):this.decode,r=xu(t)?o=>t["~codec"].encode(e(o)):e,s={decode:i,encode:r};return $.Update(this.type,{"~codec":s},{})}},fc=class{constructor(e){this.type=e}Decode(e){return new dc(this.type,e)}};function yu(n){return new fc(n)}function r0(n,e){return yu(n).Decode(e).Encode(()=>{throw Error("Encode not implemented")})}function s0(n,e){return yu(n).Decode(()=>{throw Error("Decode not implemented")}).Encode(e)}function xu(n){return _n(n)&&E.HasPropertyKey(n,"~codec")&&E.IsObject(n["~codec"])&&E.HasPropertyKey(n["~codec"],"encode")&&E.HasPropertyKey(n["~codec"],"decode")}function o0(n){return Jo(n)}function lo(n){return _n(n)&&E.HasPropertyKey(n,"~immutable")}function Ir(n,e={}){return Ue("AddReadonly",[n],e)}function _u(n,e={}){return br(n,e)}function a0(n){return _u(n)}function os(n){return _n(n)&&E.HasPropertyKey(n,"~readonly")}function qA(n,e){let t=Wd(n)?[...n["~refine"],e]:[e];return $.Update(n,{"~refine":t},{})}function c0(...n){let[e,t,i]=Ar.Match(n,{3:(r,s,o)=>[r,s,o],2:(r,s)=>[r,s,()=>"Refine Error"]});return qA(e,{check:t,error:i})}function jA(n){return E.IsObjectNotArray(n)&&E.HasPropertyKey(n,"check")&&E.HasPropertyKey(n,"error")&&E.IsFunction(n.check)&&E.IsFunction(n.error)}function Wd(n){return _n(n)&&E.HasPropertyKey(n,"~refine")&&E.IsArray(n["~refine"])&&E.Every(n["~refine"],0,e=>jA(e))}var l0="-?(?:0|[1-9][0-9]*)n";function mc(n){return $.Create({"~kind":"BigInt"},{type:"bigint"},n)}function Rr(n){return De(n,"BigInt")}function vu(n){return $.Create({"~kind":"Boolean"},{type:"boolean"},n)}function Gi(n){return De(n,"Boolean")}function gc(n){return $.Create({"~kind":"Identifier"},{name:n})}function u0(n){return De(n,"Identifier")}var bu="-?(?:0|[1-9][0-9]*)";function uo(n){return $.Create({"~kind":"Integer"},{type:"integer"},n)}function ti(n){return De(n,"Integer")}var qd=class extends Error{constructor(e){super("Invalid Literal value"),Object.defineProperty(this,"cause",{value:{value:e},writable:!1,configurable:!1,enumerable:!1})}};function XA(n){return E.IsBigInt(n)?"bigint":E.IsBoolean(n)?"boolean":E.IsNumber(n)?"number":E.IsString(n)?"string":(()=>{throw new qd(n)})()}function gt(n,e){return $.Create({"~kind":"Literal"},{type:XA(n),const:n},e)}function Mu(n){return E.IsBigInt(n)||E.IsBoolean(n)||E.IsNumber(n)||E.IsString(n)}function p0(n){return Et(n)&&E.IsNumber(n.const)}function h0(n){return Et(n)&&E.IsString(n.const)}function Et(n){return De(n,"Literal")}function Qo(n){return $.Create({"~kind":"Null"},{type:"null"},n)}function ea(n){return De(n,"Null")}var Su="-?(?:0|[1-9][0-9]*)(?:\\.[0-9]+)?";function Mi(n){return $.Create({"~kind":"Number"},{type:"number"},n)}function fn(n){return De(n,"Number")}function ta(n){return $.Create({"~kind":"Symbol"},{type:"symbol"},n)}function Os(n){return De(n,"Symbol")}function po(...n){let[e,t,i]=Ar.Match(n,{3:(r,s,o)=>[r,s,o],2:(r,s)=>[r,s,s],1:r=>[r,Ln(),Ln()]});return $.Create({"~kind":"Parameter"},{name:e,extends:t,equals:i},{})}function d0(n){return De(n,"Parameter")}var Tu=".*";function Hi(n){return $.Create({"~kind":"String"},{type:"string"},n)}function ni(n){return De(n,"String")}function ct(n,e={}){return $.Create({"~kind":"Union"},{anyOf:n},e)}function Fe(n){return De(n,"Union")}function f0(n){return $.Discard(n,["~kind","anyOf"])}function xc(n){let e=m0(n);return E.IsEqual(e.length,2)?e[0]:[]}function KA(n){return!0}function g0(n){return E.ShiftLeft(n,(e,t)=>YA(e)?g0(t):!1,()=>!0)}function x0(n){return E.IsEqual(n.length,0)?!1:g0(n)}function YA(n){return Fe(n)?x0(n.anyOf):Et(n)?KA(n.const):!1}function wu(n){return x0(n)}function Eu(n){return $.Create({"~kind":"TemplateLiteral"},{type:"string",pattern:n},{})}function y0(n,e,t=[]){return E.ShiftLeft(n,(i,r)=>y0(r,e,[...t,`${i}${e}`]),()=>t)}function ZA(n,e){return E.IsEqual(n.length,0)?[`${e}`]:y0(n,e)}function _0(n,e,t=[]){return E.ShiftLeft(e,(i,r)=>_0(n,r,[...t,...v0(n,i)]),()=>t)}function v0(n,e){return Fe(e)?_0(n,e.anyOf):Et(e)?ZA(n,e.const):vn()}function b0(n,e){return E.ShiftLeft(e,(t,i)=>b0(v0(n,t),i),()=>n)}function JA(n){return n.map(e=>gt(e))}function QA(n){let e=b0([],n),t=JA(e);return ct(t)}function eI(n){return E.IsEqual(n.length,0)?vn():E.IsEqual(n.length,1)&&Et(n[0])?n[0]:QA(n)}function jd(n){let e=xc(n);return E.IsEqual(e.length,0)?Hi():wu(e)?eI(e):Eu(n)}function M0(n){let e=jd(n);return tn(e)?Hi():e}function hi(n,e){let t="object",i={[n]:e};return $.Create({"~kind":"Record"},{type:t,patternProperties:i})}function S0(n){return hi(rr,n)}function T0(n){return Ye({true:n,false:n})}function mn(n,e={}){let[t,i,r]=[n,n.length,!1];return $.Create({"~kind":"Tuple"},{type:"array",additionalItems:r,items:t,minItems:i},e)}function Ut(n){return De(n,"Tuple")}function w0(n){return $.Discard(n,["~kind","type","items","minItems","additionalItems"])}function Xd(n){return n.reduceRight((t,i,r)=>({[r]:i,...t}),{})}function E0(n){let e=Xd(n.items);return Ye(e)}function tI(n){return $.Discard(n,["~optional"])}function ho(n,e){return $.Update(tI(n),{},e)}function A0(n,e,t,i){let r=he(n,e,t);return ho(r,i)}function nI(n){return $.Discard(n,["~readonly"])}function na(n,e){return $.Update(nI(n),{},e)}function I0(n,e,t,i){let r=he(n,e,t);return na(r,i)}function Au(n,e){let t=os(n)&&os(e),i=Pn(n)&&Pn(e),r=nn([n,e]),s=na(ho(r,{}),{});return t&&i?br(Mr(s,{}),{}):t?br(s,{}):i?Mr(s,{}):s}function R0(n,e){let t=os(n)||os(e),i=Pn(n)||Pn(e),r=na(ho(n,{}),{}),s=na(ho(e,{}),{}),o=di([r,s]);return t&&i?br(Mr(o,{}),{}):t?br(o,{}):i?Mr(o,{}):o}function iI(n,e,t){return t in n?t in e?Au(n[t],e[t]):n[t]:t in e?e[t]:Pt()}function rI(n,e){return[...new Set([...E.Keys(n),...E.Keys(e)])].reduce((r,s)=>({...r,[s]:iI(n,e,s)}),{})}function C0(n){return Tt(n)?n.properties:Ut(n)?Xd(n.items):{}}function P0(n,e){let t=C0(n),i=C0(e),r=rI(t,i);return Ye(r)}function sI(n,e){let t=vc(n,e);return E.IsEqual(t,_c)?n:E.IsEqual(t,Iu)||E.IsEqual(t,yc)?e:Pt()}function L0(n){return Tt(n)||Ut(n)}function oI(n,e){let t=L0(n),i=L0(e);return t&&i?P0(n,e):t&&!i?n:!t&&i?e:sI(n,e)}function D0(n,e){return ir(n)||Zt(n)?n:cn(n)||ir(e)||Zt(e)?e:cn(e)?n:oI(n,e)}function aI(n,e){return Fe(n)||Fe(e)}function cI(n,e){let t=Vi(n),i=Vi(e);return aI(t,i)?nn([t,i]):D0(t,i)}function O0(n,e,t=[]){return E.ShiftLeft(e,(i,r)=>O0(n,r,[...t,cI(i,n)]),()=>E.IsEqual(t.length,0)?[n]:t)}function N0(n,e,t=[]){return E.ShiftLeft(n,(i,r)=>N0(r,e,[...t,...bc([i],e)]),()=>t)}function bc(n,e=[]){return E.ShiftLeft(n,(t,i)=>Fe(t)?bc(i,N0(t.anyOf,e)):bc(i,O0(t,e)),()=>e)}function lI(n,e){let t=Vn({},n,e);return Ze.IsExtendsTrueLike(t)?[]:[n]}function F0(n,e,t=[]){return E.ShiftLeft(n,(i,r)=>F0(r,e,[...t,...lI(i,e)]),()=>t)}function Ru(n,e){let t=Vi(n),i=Fe(t)?t.anyOf:[t],r=F0(i,e);return di(r)}function sr(n,e,t){let i=nn([n,e]),r=Ru(t,n);return di([i,r])}function ii(n,e=[]){return E.ShiftLeft(n,(t,i)=>ii(i,[...e,gt(t)]),()=>di(e))}function nn(n){let e=bc(n),t=Kd(e);return di(t)}function Yn(n){let e=M0(n);return Vi(e)}function di(n){let e=Kd(n);return Ns(e)}function Vi(n){return en(n)?sr(n.if,n.then,n.else):Hn(n)?ii(n.enum):mt(n)?nn(n.allOf):tn(n)?Yn(n.pattern):Fe(n)?di(n.anyOf):n}function Ns(n){return E.IsEqual(n.length,1)?n[0]:E.IsEqual(n.length,0)?Pt():ct(n)}function U0(n,e){let t=ii(n);return Fs(t,e)}function k0(n,e){return hi(Us,e)}function B0(n,e){let t=nn(n);return Fs(t,e)}function z0(n,e){return E.IsString(n)||E.IsNumber(n)?Ye({[n]:e}):E.IsEqual(n,!1)?Ye({false:e}):E.IsEqual(n,!0)?Ye({true:e}):Ye({})}function G0(n,e){return hi(ia,e)}function H0(n,e){return E.HasPropertyKey(n,"pattern")&&(E.IsString(n.pattern)||n.pattern instanceof RegExp)?hi(n.pattern.toString(),e):hi(rr,e)}function V0(n,e){let t=xc(n);return wu(t)?Fs(Yn(n),e):hi(n,e)}function uI(n){return Fe(n)?ra(n.anyOf):[n]}function ra(n,e=[]){return E.ShiftLeft(n,(t,i)=>ra(i,[...e,...uI(t)]),()=>e)}function pI(n){return n.some(e=>ni(e)||fn(e)||ti(e))}function hI(n,e){return E.IsEqual(pI(n),!0)?hi(rr,e):void 0}function dI(n,e){return n.reduce((t,i)=>Et(i)&&(E.IsString(i.const)||E.IsNumber(i.const))?{...t,[i.const]:e}:t,{})}function fI(n,e){let t=dI(n,e);return Ye(t)}function $0(n,e){let t=ra(n),i=hI(t,e);return _n(i)?i:fI(t,e)}function Fs(n,e){return Zt(n)?S0(e):Gi(n)?T0(e):Hn(n)?U0(n.enum,e):ti(n)?k0(n,e):mt(n)?B0(n.allOf,e):Et(n)?z0(n.const,e):fn(n)?G0(n,e):Fe(n)?$0(n.anyOf,e):ni(n)?H0(n,e):tn(n)?V0(n.pattern,e):Ye({})}function Yd(n,e,t){return rt([n])?$.Update(Fs(n,e),{},t):Cu(n,e,t)}function W0(n,e,t,i,r){let s=he(n,e,t),o=he(n,e,i);return Yd(s,o,r)}var Us=`^${bu}$`,ia=`^${Su}$`,rr=`^${Tu}$`;function Cu(n,e,t={}){return Ue("Record",[n,e],t)}function Pu(n,e,t={}){return Yd(n,e,t)}function q0(n,e){return hi(n,e)}function Lu(n){return E.IsEqual(n,rr)?Hi():E.IsEqual(n,Us)?uo():E.IsEqual(n,ia)?Mi():jd(n)}function $i(n){return E.Keys(n.patternProperties)[0]}function sa(n){let e=$i(n);return Lu(e)}function ri(n){return n.patternProperties[$i(n)]}function $n(n){return De(n,"Record")}function fo(n){return $.Create({"~kind":"Rest"},{type:"rest",items:n},{})}function ks(n){return De(n,"Rest")}function Du(n){return $.Create({"~kind":"This"},{$ref:"#"},n)}function Ou(n){return De(n,"This")}function oa(n){return $.Create({"~kind":"Undefined"},{type:"undefined"},n)}function aa(n){return De(n,"Undefined")}function Nu(n){return $.Create({"~kind":"Void"},{type:"void"},n)}function Cr(n){return De(n,"Void")}function gI(n,e){return E.IsEqual(n,"Array")?Oi(e[0]):E.IsEqual(n,"Capitalize")?Uu(e[0]):E.IsEqual(n,"ConstructorParameters")?Hu(e[0]):E.IsEqual(n,"Evaluate")?K_(e[0]):E.IsEqual(n,"Exclude")?Vu(e[0],e[1]):E.IsEqual(n,"Extract")?$u(e[0],e[1]):E.IsEqual(n,"Index")?wc(e[0],e[1]):E.IsEqual(n,"InstanceType")?Wu(e[0]):E.IsEqual(n,"Lowercase")?ku(e[0]):E.IsEqual(n,"NonNullable")?qu(e[0]):E.IsEqual(n,"Omit")?ju(e[0],e[1]):E.IsEqual(n,"Parameters")?Xu(e[0]):E.IsEqual(n,"Partial")?Ku(e[0]):E.IsEqual(n,"Pick")?Yu(e[0],e[1]):E.IsEqual(n,"Readonly")?Zu(e[0]):E.IsEqual(n,"KeyOf")?Ec(e[0]):E.IsEqual(n,"Record")?Cu(e[0],e[1]):E.IsEqual(n,"Required")?Ju(e[0]):E.IsEqual(n,"ReturnType")?Qu(e[0]):E.IsEqual(n,"Uncapitalize")?Bu(e[0]):E.IsEqual(n,"Uppercase")?zu(e[0]):Tc(ss(n),e)}function mo(){throw Error("Unreachable")}function Z0(n,e=[]){return E.ShiftLeft(n,(t,i)=>Z0(i,[...e,t[1]]),()=>e)}function as(n){return E.IsEqual(n.length,3)?[n[0],...Z0(n[1])]:[]}function J0(n){return po(n[0],n[2],n[4])}function Q0(n){return po(n[0],n[2],n[2])}function ey(n){return po(n[0],Ln(),n[2])}function ty(n){return po(n,Ln(),Ln())}function ny(n){return as(n)}function iy(n){return n[1]}function ry(n){return as(n)}function sy(n){return n[1]}function oy(n){return gI(n[0],n[1])}function ay(n){return null}function cy(n){return Hi()}function ly(n){return Mi()}function uy(n){return vu()}function py(n){return oa()}function hy(n){return Qo()}function dy(n){return uo()}function fy(n){return mc()}function my(n){return Ln()}function gy(n){return Zo()}function xy(n){return Ye({})}function yy(n){return Pt()}function _y(n){return ta()}function vy(n){return Nu()}function by(n){return Du()}function My(n){return gt(BigInt(n))}function Sy(n){return gt(E.IsEqual(n,"true"))}function Ty(n){return gt(parseFloat(n))}function wy(n){return gt(n)}function Ey(n){return n[1]}function Ay(n){return gt(n)}function Iy(n){return E.IsEqual(n.length,3)?[n[0],n[1],...n[2]]:[n[0]]}function Ry(n){return n[1]}function Cy(n){return Fu(n)}function Py(n){return E.IsEqual(n.length,6)?co(n[1],n[3],n[5]):co(n[1],n[3],Ln())}function Ly(n){return n.length>0}function Dy(n){return n.reduce((e,t)=>E.IsEqual(t.length,3)?[...e,[t[1]]]:[...e,[]],[])}function Oy(n){return E.IsEqual(n.length,6)?[n[1],n[3],n[5]]:[]}function Ny(n){return E.IsArray(n)&&E.IsEqual(n.length,3)?n[1]:n}function Fy(n){return E.IsEqual(n.length,2)?n[1]:[]}function j0(n,e){return e.reduce((t,i)=>{let r=i;return E.IsEqual(r.length,1)?wc(t,r[0]):E.IsEqual(r.length,0)?Oi(t):mo()},n)}function X0(n,e){return E.IsEqual(e.length,3)?Gu(n,e[0],e[1],e[2]):n}function xI(n,e){return E.IsArray(e)&&E.IsEqual(e.length,0)?n:ep(n,e)}function Uy(n){let[e,t,i,r,s]=n;return xI(X0(e?Ec(j0(t,i)):j0(t,i),r),s)}function Zd(n,e){return E.IsEqual(e.length,3)?(()=>{let[t,i,r]=e,s=Zd(i,r);if(E.IsEqual(t,"&"))return mt(s)?pi([n,...s.allOf]):pi([n,s]);if(E.IsEqual(t,"|"))return Fe(s)?ct([n,...s.anyOf]):ct([n,s]);mo()})():n}function ky(n){let[e,t]=n;return Zd(e,t)}function By(n){let[e,t]=n;return Zd(e,t)}function zy(n){return j_(n[1])}function Gy(n){return n[1]}function Hy(n){return Ds(n[0],n[2])}function Vy(n){return E.IsEqual(n.length,4)?hc(n[1],n[3]):E.IsEqual(n.length,2)?hc(n[1],Ln()):mo()}function $y(n){return`${n}`}function Wy(n){return ti(n[3])?Us:fn(n[3])?ia:Os(n[3])?rr:ni(n[3])?rr:mo()}function qy(n){return n.length>0}function jy(n){return n.length>0}function Xy(n){let[e,t,i,r,s]=n;return{[t]:e&&i?Ir(wr(s)):e&&!i?Ir(s):!e&&i?wr(s):s}}function Ky(n){return as(n)}function Yy(n){return n.reduce((e,t)=>E.HasPropertyKey(t,Us)||E.HasPropertyKey(t,ia)||E.HasPropertyKey(t,rr)?[e[0],$.Assign(e[1],t)]:[$.Assign(e[0],t),e[1]],[{},{}])}function Zy(n){return Yy(n[1])}function Jy(n){let[e,t]=n,i=E.IsEqual(E.Keys(t).length,0)?{}:{patternProperties:t};return Ye(e,i)}function Qy(n){return E.IsEqual(n.length,5)?Ir(wr(n[4])):E.IsEqual(n.length,3)?n[2]:E.IsEqual(n.length,4)?E.IsEqual(n[2],"readonly")?Ir(n[3]):wr(n[3]):mo()}function e_(n){if(!E.IsArray(n)||!E.IsEqual(n.length,3))return n;let[e,t,i]=n;return e&&i?Ir(wr(t)):e&&!i?Ir(t):!e&&i?wr(t):t}function t_(n){return E.IsEqual(n.length,2)?fo(n[1]):E.IsEqual(n.length,1)?n[0]:mo()}function n_(n){return as(n)}function i_(n){return mn(n[1])}function r_(n){return Ir(wr(n[4]))}function s_(n){return Ir(n[3])}function o_(n){return wr(n[3])}function a_(n){return n[2]}function c_(n){return E.IsEqual(n.length,2)?fo(n[1]):E.IsEqual(n.length,1)?n[0]:mo()}function l_(n){return as(n)}function u_(n){return Tr(n[1],n[4])}function p_(n){return Sr(n[2],n[5])}function K0(n,e){return E.IsEqual(n,"remove")?X_(e):E.IsEqual(n,"add")?Ir(e):e}function h_(n){return E.IsEqual(n.length,2)&&E.IsEqual(n[0],"-")?"remove":E.IsEqual(n.length,2)&&E.IsEqual(n[0],"+")||E.IsEqual(n.length,1)?"add":"none"}function Y0(n,e){return E.IsEqual(n,"remove")?q_(e):E.IsEqual(n,"add")?wr(e):e}function d_(n){return E.IsEqual(n.length,2)&&E.IsEqual(n[0],"-")?"remove":E.IsEqual(n.length,2)&&E.IsEqual(n[0],"+")||E.IsEqual(n.length,1)?"add":"none"}function f_(n){return E.IsEqual(n.length,2)?[n[1]]:[]}function m_(n){return E.IsArray(n[6])&&E.IsEqual(n[6].length,1)?Mc(gc(n[3]),n[5],n[6][0],K0(n[1],Y0(n[8],n[10]))):Mc(gc(n[3]),n[5],ss(n[3]),K0(n[1],Y0(n[8],n[10])))}function g_(n){return ss(n)}function x_(n){return BigInt(n)}function y_(n){return parseFloat(n)}function __(n){return E.IsEqual(n,"true")}function v_(n){return null}function b_(n){return{[n[0]]:n[2]}}function M_(n){return as(n)}function yI(n){return n.reduce((e,t)=>$.Assign(e,t),{})}function S_(n){return yI(n[1])}function T_(n){return as(n)}function w_(n){return n[1]}function E_(n){return mc()}function A_(n){return Hi()}function I_(n){return Mi()}function R_(n){return uo()}function C_(n){return Pt()}function P_(n){return gt(n)}function L_(n){return ct(n[1])}function D_(n){return n.length===3?[...n[0],...n[2]]:n.length===1?[...n[0]]:[]}function O_(n){return[n[0],...n[1]]}function N_(n){return n[1]}function F_(n){return as(n)}function U_(n){return E.IsEqual(n.length,2)?n[1]:[]}function k_(n){let e=n[2],t=n[3],[i,r]=n[4],s=E.IsEqual(E.Keys(r).length,0)?{}:{patternProperties:r};return{[n[1]]:Ds(e,Sc(t,i,s))}}function B_(n){let e=n[2],[t,i]=n[3],r=E.IsEqual(E.Keys(i).length,0)?{}:{patternProperties:i};return{[n[1]]:Sc(e,t,r)}}function z_(n){return{[n[1]]:Ds(n[2],n[4])}}function G_(n){return{[n[1]]:n[3]}}function H_(n){return null}function V_(n){return as(n)}function $_(n){return n[1]}function W_(n){let[e,t]=[n[0],n[1]];return Y_($.Assign(e,Yy(t)[0]))}function Ac(n){return bt(n.length,2)}function ht(n,e,t){return Ac(n)?e(n[0],n[1]):t()}function bI(n,e){return bt(e.indexOf(n),0)?[n,e.slice(n.length)]:[]}function Jt(n,e){for(let t=0;t<n.length;t++){let i=bI(n[t],e);if(Ac(i))return i}return[]}function Jd(n,e){return Array.from({length:e-n+1},(t,i)=>String.fromCharCode(n+i))}var Z_=[...Jd(97,122),...Jd(65,90)],Qd="0",ef=Jd(49,57),ca=[Qd,...ef],J_=" ",la=`
`;var Bs="_",tp=".",Q_="$",np="-";var ev="//",tv="/*",SI="*/";function nv(n){let e=n.indexOf(SI);return bt(e,-1)?"":n.slice(e+2)}function iv(n){let e=n.indexOf(la);return bt(e,-1)?"":n.slice(e)}function TI(n){return n.replace(/^[ \t\r\f\v]+/,"")}function ip(n){let e=TI(n);return e.startsWith(tv)?ip(nv(e.slice(2))):e.startsWith(ev)?ip(iv(e.slice(2))):e}function Dn(n){let e=n.trimStart();return e.startsWith(tv)?Dn(nv(e.slice(2))):e.startsWith(ev)?Dn(iv(e.slice(2))):e}function rp(n,e){return ht(Jt([n],e),(t,i)=>[t,i],()=>["",e])}function wI(n,e){return n.includes(e)}function ua(n,e,t,i=""){return ht(Jt(n,t),(r,s)=>wI(e,r)?ua(n,e,s,i):ua(n,e,s,`${i}${r}`),()=>[i,t])}function EI(n){return Jt(ef,n)}var AI=[...ca,Bs];function II(n){return ua(AI,[Bs],n)}function RI(n){return ht(Jt([Qd],n),(e,t)=>[e,t],()=>ht(EI(n),(e,t)=>ht(II(t),(i,r)=>[`${e}${i}`,r],()=>[]),()=>[]))}function sp(n){return RI(Dn(n))}function CI(n){return rp(np,n)}function PI(n){return ht(CI(n),(e,t)=>ht(sp(t),(i,r)=>[`${e}${i}`,r],()=>[]),()=>[])}function rv(n){return PI(Dn(n))}function LI(n){return ht(rv(n),(e,t)=>ht(Jt(["n"],t),(i,r)=>[`${e}`,r],()=>[]),()=>[])}function tf(n){return LI(n)}function nf(n,e){return Jt([n],e)}function Q(n,e){return bt(n,"")?["",e]:n.startsWith(la)?nf(n,ip(e)):n.startsWith(J_)?nf(n,e):nf(n,Dn(e))}var sv=[...Z_,Bs,Q_];function DI(n){return Jt(sv,n)}var OI=[...sv,...ca];function ov(n,e=""){return ht(Jt(OI,n),(t,i)=>ov(i,`${e}${t}`),()=>[e,n])}function NI(n){return ht(DI(n),(e,t)=>ht(ov(t),(i,r)=>[`${e}${i}`,r],()=>[]),()=>[])}function rn(n){return NI(Dn(n))}var FI=[...ca,Bs];function UI(n){return Ac(Jt([tp],n))}function av(n){return ht(ua(FI,[Bs],n),(e,t)=>bt(e,"")?[]:[e,t],()=>[])}function kI(n){return ht(Jt([tp],n),(e,t)=>ht(av(t),(i,r)=>[`0${e}${i}`,r],()=>[]),()=>[])}function BI(n){return ht(sp(n),(e,t)=>ht(Jt([tp],t),(i,r)=>ht(av(r),(s,o)=>[`${e}${i}${s}`,o],()=>[`${e}`,r]),()=>[`${e}`,t]),()=>[])}function zI(n){return UI(n)?kI(n):BI(n)}function cv(n){return zI(Dn(n))}function GI(n){return rp(np,n)}function HI(n){return ht(GI(n),(e,t)=>ht(cv(t),(i,r)=>[`${e}${i}`,r],()=>[]),()=>[])}function op(n){return HI(Dn(n))}function VI(n){return bt(n,"")?[]:[n.slice(0,1),n.slice(1)]}function lv(n,e){return pu(n,(t,i)=>e.startsWith(t)?!0:lv(i,e),()=>!1)}function zs(n,e,t=""){return ht(VI(e),(i,r)=>lv(n,e)?[t,e]:zs(n,r,`${t}${i}`),()=>[])}function $I(n,e,t){return ht(Jt([n],t),(i,r)=>ht(zs([e],r),(s,o)=>ht(Jt([e],o),(a,c)=>[`${s}`,c],()=>[]),()=>[]),()=>[])}function WI(n,e,t){return ht(Jt([n],t),(i,r)=>ht(zs([la,e],r),(s,o)=>ht(Jt([e],o),(a,c)=>[`${s}`,c],()=>[]),()=>[]),()=>[])}function uv(n,e,t,i){return t?$I(n,e,Dn(i)):WI(n,e,Dn(i))}function qI(n,e){return Jt(n,e)}function jI(n,e){return uv(n,n,!1,e)}function XI(n,e){return ht(qI(n,e),(t,i)=>jI(t,`${t}${i}`),()=>[])}function ap(n,e){return XI(n,Dn(e))}function pv(n,e){return ht(zs(n,e),(t,i)=>bt(t,"")?[]:[t,i],()=>[])}var y=(n,e,t=()=>[])=>n.length===2?e(n):t(),YI=n=>y(y(rn(n),([e,t])=>y(Q("extends",t),([i,r])=>y(Mt(r),([s,o])=>y(Q("=",o),([a,c])=>y(Mt(c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[J0(e),t]),ZI=n=>y(y(rn(n),([e,t])=>y(Q("extends",t),([i,r])=>y(Mt(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[Q0(e),t]),JI=n=>y(y(rn(n),([e,t])=>y(Q("=",t),([i,r])=>y(Mt(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[ey(e),t]),QI=n=>y(rn(n),([e,t])=>[ty(e),t]),fv=n=>y(y(YI(n),([e,t])=>[e,t],()=>y(ZI(n),([e,t])=>[e,t],()=>y(JI(n),([e,t])=>[e,t],()=>y(QI(n),([e,t])=>[e,t],()=>[])))),([e,t])=>[e,t]),mv=(n,e=[])=>y(y(Q(",",n),([t,i])=>y(fv(i),([r,s])=>[[t,r],s])),([t,i])=>mv(i,[...e,t]),()=>[e,n]),e1=n=>y(y(y(fv(n),([e,t])=>y(mv(t),([i,r])=>y(y(Q(",",r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[ny(e),t]),of=n=>y(y(Q("<",n),([e,t])=>y(e1(t),([i,r])=>y(Q(">",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[iy(e),t]),gv=(n,e=[])=>y(y(Q(",",n),([t,i])=>y(Mt(i),([r,s])=>[[t,r],s])),([t,i])=>gv(i,[...e,t]),()=>[e,n]),t1=n=>y(y(y(Mt(n),([e,t])=>y(gv(t),([i,r])=>y(y(Q(",",r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[ry(e),t]),n1=n=>y(y(Q("<",n),([e,t])=>y(t1(t),([i,r])=>y(Q(">",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[sy(e),t]),i1=n=>y(y(rn(n),([e,t])=>y(n1(t),([i,r])=>[[e,i],r])),([e,t])=>[oy(e),t]),xv=n=>y(y(y(Q(";",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[ay(e),t]),yv=n=>y(Q("string",n),([e,t])=>[cy(e),t]),_v=n=>y(Q("number",n),([e,t])=>[ly(e),t]),r1=n=>y(Q("boolean",n),([e,t])=>[uy(e),t]),s1=n=>y(Q("undefined",n),([e,t])=>[py(e),t]),o1=n=>y(Q("null",n),([e,t])=>[hy(e),t]),vv=n=>y(Q("integer",n),([e,t])=>[dy(e),t]),a1=n=>y(Q("bigint",n),([e,t])=>[fy(e),t]),c1=n=>y(Q("unknown",n),([e,t])=>[my(e),t]),l1=n=>y(Q("any",n),([e,t])=>[gy(e),t]),u1=n=>y(Q("object",n),([e,t])=>[xy(e),t]),p1=n=>y(Q("never",n),([e,t])=>[yy(e),t]),bv=n=>y(Q("symbol",n),([e,t])=>[_y(e),t]),h1=n=>y(Q("void",n),([e,t])=>[vy(e),t]),d1=n=>y(Q("this",n),([e,t])=>[by(e),t]),f1=n=>y(y(Q("${",n),([e,t])=>y(Mt(t),([i,r])=>y(Q("}",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[Ey(e),t]),rf=n=>y(zs(["${","`"],n),([e,t])=>[Ay(e),t]),Mv=n=>y(y(y(rf(n),([e,t])=>y(f1(t),([i,r])=>y(Mv(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y(y(rf(n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y(y(rf(n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>[]))),([e,t])=>[Iy(e),t]),af=n=>y(y(Q("`",n),([e,t])=>y(Mv(t),([i,r])=>y(Q("`",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[Ry(e),t]),m1=n=>y(af(n),([e,t])=>[Cy(e),t]),g1=n=>y(y(y(Q("if",n),([e,t])=>y(Mt(t),([i,r])=>y(Q("then",r),([s,o])=>y(Mt(o),([a,c])=>y(Q("else",c),([l,u])=>y(Mt(u),([p,h])=>[[e,i,s,a,l,p],h])))))),([e,t])=>[e,t],()=>y(y(Q("if",n),([e,t])=>y(Mt(t),([i,r])=>y(Q("then",r),([s,o])=>y(Mt(o),([a,c])=>[[e,i,s,a],c])))),([e,t])=>[e,t],()=>[])),([e,t])=>[Py(e),t]),x1=n=>y(tf(n),([e,t])=>[My(e),t]),y1=n=>y(y(Q("true",n),([e,t])=>[e,t],()=>y(Q("false",n),([e,t])=>[e,t],()=>[])),([e,t])=>[Sy(e),t]),_1=n=>y(op(n),([e,t])=>[Ty(e),t]),v1=n=>y(ap(["'",'"'],n),([e,t])=>[wy(e),t]),b1=n=>y(y(y(Q("keyof",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[Ly(e),t]),Sv=(n,e=[])=>y(y(y(Q("[",n),([t,i])=>y(Mt(i),([r,s])=>y(Q("]",s),([o,a])=>[[t,r,o],a]))),([t,i])=>[t,i],()=>y(y(Q("[",n),([t,i])=>y(Q("]",i),([r,s])=>[[t,r],s])),([t,i])=>[t,i],()=>[])),([t,i])=>Sv(i,[...e,t]),()=>[e,n]),M1=n=>y(Sv(n),([e,t])=>[Dy(e),t]),S1=n=>y(y(y(Q("extends",n),([e,t])=>y(Mt(t),([i,r])=>y(Q("?",r),([s,o])=>y(Mt(o),([a,c])=>y(Q(":",c),([l,u])=>y(Mt(u),([p,h])=>[[e,i,s,a,l,p],h])))))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[Oy(e),t]),T1=n=>y(y(y(Q("(",n),([e,t])=>y(Mt(t),([i,r])=>y(Q(")",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y(yv(n),([e,t])=>[e,t],()=>y(_v(n),([e,t])=>[e,t],()=>y(r1(n),([e,t])=>[e,t],()=>y(s1(n),([e,t])=>[e,t],()=>y(o1(n),([e,t])=>[e,t],()=>y(vv(n),([e,t])=>[e,t],()=>y(a1(n),([e,t])=>[e,t],()=>y(c1(n),([e,t])=>[e,t],()=>y(l1(n),([e,t])=>[e,t],()=>y(u1(n),([e,t])=>[e,t],()=>y(p1(n),([e,t])=>[e,t],()=>y(bv(n),([e,t])=>[e,t],()=>y(h1(n),([e,t])=>[e,t],()=>y(d1(n),([e,t])=>[e,t],()=>y(x1(n),([e,t])=>[e,t],()=>y(y1(n),([e,t])=>[e,t],()=>y(_1(n),([e,t])=>[e,t],()=>y(v1(n),([e,t])=>[e,t],()=>y(m1(n),([e,t])=>[e,t],()=>y(g1(n),([e,t])=>[e,t],()=>y(N1(n),([e,t])=>[e,t],()=>y(k1(n),([e,t])=>[e,t],()=>y($1(n),([e,t])=>[e,t],()=>y(V1(n),([e,t])=>[e,t],()=>y(X1(n),([e,t])=>[e,t],()=>y(i1(n),([e,t])=>[e,t],()=>y(K1(n),([e,t])=>[e,t],()=>[])))))))))))))))))))))))))))),([e,t])=>[Ny(e),t]),w1=n=>y(y(y(Q("with",n),([e,t])=>y(zv(t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[Fy(e),t]),Tv=n=>y(y(b1(n),([e,t])=>y(T1(t),([i,r])=>y(M1(r),([s,o])=>y(S1(o),([a,c])=>y(w1(c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[Uy(e),t]),wv=n=>y(y(y(Q("&",n),([e,t])=>y(Tv(t),([i,r])=>y(wv(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[e,t]),Ev=n=>y(y(Tv(n),([e,t])=>y(wv(t),([i,r])=>[[e,i],r])),([e,t])=>[ky(e),t]),Av=n=>y(y(y(Q("|",n),([e,t])=>y(Ev(t),([i,r])=>y(Av(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[e,t]),cp=n=>y(y(Ev(n),([e,t])=>y(Av(t),([i,r])=>[[e,i],r])),([e,t])=>[By(e),t]),E1=n=>y(y(Q("readonly",n),([e,t])=>y(cp(t),([i,r])=>[[e,i],r])),([e,t])=>[zy(e),t]),A1=n=>y(y(Q("|",n),([e,t])=>y(cp(t),([i,r])=>[[e,i],r])),([e,t])=>[Gy(e),t]),I1=n=>y(y(of(n),([e,t])=>y(Q("=",t),([i,r])=>y(Mt(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[Hy(e),t]),R1=n=>y(y(y(Q("infer",n),([e,t])=>y(rn(t),([i,r])=>y(Q("extends",r),([s,o])=>y(cp(o),([a,c])=>[[e,i,s,a],c])))),([e,t])=>[e,t],()=>y(y(Q("infer",n),([e,t])=>y(rn(t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>[])),([e,t])=>[Vy(e),t]),Mt=n=>y(y(R1(n),([e,t])=>[e,t],()=>y(A1(n),([e,t])=>[e,t],()=>y(E1(n),([e,t])=>[e,t],()=>y(cp(n),([e,t])=>[e,t],()=>[])))),([e,t])=>[e,t]),C1=n=>y(op(n),([e,t])=>[$y(e),t]),P1=n=>y(rn(n),([e,t])=>[e,t]),L1=n=>y(ap(["'",'"'],n),([e,t])=>[e,t]),D1=n=>y(y(Q("[",n),([e,t])=>y(rn(t),([i,r])=>y(Q(":",r),([s,o])=>y(y(vv(o),([a,c])=>[a,c],()=>y(_v(o),([a,c])=>[a,c],()=>y(yv(o),([a,c])=>[a,c],()=>y(bv(o),([a,c])=>[a,c],()=>[])))),([a,c])=>y(Q("]",c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[Wy(e),t]),Iv=n=>y(y(C1(n),([e,t])=>[e,t],()=>y(P1(n),([e,t])=>[e,t],()=>y(L1(n),([e,t])=>[e,t],()=>y(D1(n),([e,t])=>[e,t],()=>[])))),([e,t])=>[e,t]),Rv=n=>y(y(y(Q("readonly",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[qy(e),t]),Cv=n=>y(y(y(Q("?",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[jy(e),t]),Pv=n=>y(y(Rv(n),([e,t])=>y(Iv(t),([i,r])=>y(Cv(r),([s,o])=>y(Q(":",o),([a,c])=>y(Mt(c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[Xy(e),t]),lp=n=>y(y(y(Q(",",n),([e,t])=>y(Q(`
`,t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(Q(";",n),([e,t])=>y(Q(`
`,t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(Q(",",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y(y(Q(";",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y(y(Q(`
`,n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>[]))))),([e,t])=>[e,t]),Lv=(n,e=[])=>y(y(lp(n),([t,i])=>y(Pv(i),([r,s])=>[[t,r],s])),([t,i])=>Lv(i,[...e,t]),()=>[e,n]),O1=n=>y(y(y(Pv(n),([e,t])=>y(Lv(t),([i,r])=>y(y(lp(r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[Ky(e),t]),cf=n=>y(y(Q("{",n),([e,t])=>y(O1(t),([i,r])=>y(Q("}",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[Zy(e),t]),N1=n=>y(cf(n),([e,t])=>[Jy(e),t]),F1=n=>y(y(y(rn(n),([e,t])=>y(Q("?",t),([i,r])=>y(Q(":",r),([s,o])=>y(Q("readonly",o),([a,c])=>y(Mt(c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[e,t],()=>y(y(rn(n),([e,t])=>y(Q(":",t),([i,r])=>y(Q("readonly",r),([s,o])=>y(Mt(o),([a,c])=>[[e,i,s,a],c])))),([e,t])=>[e,t],()=>y(y(rn(n),([e,t])=>y(Q("?",t),([i,r])=>y(Q(":",r),([s,o])=>y(Mt(o),([a,c])=>[[e,i,s,a],c])))),([e,t])=>[e,t],()=>y(y(rn(n),([e,t])=>y(Q(":",t),([i,r])=>y(Mt(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>[])))),([e,t])=>[Qy(e),t]),hv=n=>y(y(F1(n),([e,t])=>[e,t],()=>y(y(Rv(n),([e,t])=>y(Mt(t),([i,r])=>y(Cv(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>[])),([e,t])=>[e_(e),t]),Dv=n=>y(y(y(Q("...",n),([e,t])=>y(hv(t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(hv(n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>[])),([e,t])=>[t_(e),t]),Ov=(n,e=[])=>y(y(Q(",",n),([t,i])=>y(Dv(i),([r,s])=>[[t,r],s])),([t,i])=>Ov(i,[...e,t]),()=>[e,n]),U1=n=>y(y(y(Dv(n),([e,t])=>y(Ov(t),([i,r])=>y(y(Q(",",r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[n_(e),t]),k1=n=>y(y(Q("[",n),([e,t])=>y(U1(t),([i,r])=>y(Q("]",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[i_(e),t]),B1=n=>y(y(rn(n),([e,t])=>y(Q("?",t),([i,r])=>y(Q(":",r),([s,o])=>y(Q("readonly",o),([a,c])=>y(Mt(c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[r_(e),t]),z1=n=>y(y(rn(n),([e,t])=>y(Q(":",t),([i,r])=>y(Q("readonly",r),([s,o])=>y(Mt(o),([a,c])=>[[e,i,s,a],c])))),([e,t])=>[s_(e),t]),G1=n=>y(y(rn(n),([e,t])=>y(Q("?",t),([i,r])=>y(Q(":",r),([s,o])=>y(Mt(o),([a,c])=>[[e,i,s,a],c])))),([e,t])=>[o_(e),t]),H1=n=>y(y(rn(n),([e,t])=>y(Q(":",t),([i,r])=>y(Mt(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[a_(e),t]),dv=n=>y(y(B1(n),([e,t])=>[e,t],()=>y(z1(n),([e,t])=>[e,t],()=>y(G1(n),([e,t])=>[e,t],()=>y(H1(n),([e,t])=>[e,t],()=>[])))),([e,t])=>[e,t]),Nv=n=>y(y(y(Q("...",n),([e,t])=>y(dv(t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(dv(n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>[])),([e,t])=>[c_(e),t]),Fv=(n,e=[])=>y(y(Q(",",n),([t,i])=>y(Nv(i),([r,s])=>[[t,r],s])),([t,i])=>Fv(i,[...e,t]),()=>[e,n]),Uv=n=>y(y(y(Nv(n),([e,t])=>y(Fv(t),([i,r])=>y(y(Q(",",r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[l_(e),t]),V1=n=>y(y(Q("(",n),([e,t])=>y(Uv(t),([i,r])=>y(Q(")",r),([s,o])=>y(Q("=>",o),([a,c])=>y(Mt(c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[u_(e),t]),$1=n=>y(y(Q("new",n),([e,t])=>y(Q("(",t),([i,r])=>y(Uv(r),([s,o])=>y(Q(")",o),([a,c])=>y(Q("=>",c),([l,u])=>y(Mt(u),([p,h])=>[[e,i,s,a,l,p],h])))))),([e,t])=>[p_(e),t]),W1=n=>y(y(y(Q("+",n),([e,t])=>y(Q("readonly",t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(Q("-",n),([e,t])=>y(Q("readonly",t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(Q("readonly",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])))),([e,t])=>[h_(e),t]),q1=n=>y(y(y(Q("+",n),([e,t])=>y(Q("?",t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(Q("-",n),([e,t])=>y(Q("?",t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(Q("?",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])))),([e,t])=>[d_(e),t]),j1=n=>y(y(y(Q("as",n),([e,t])=>y(Mt(t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[f_(e),t]),X1=n=>y(y(Q("{",n),([e,t])=>y(W1(t),([i,r])=>y(Q("[",r),([s,o])=>y(rn(o),([a,c])=>y(Q("in",c),([l,u])=>y(Mt(u),([p,h])=>y(j1(h),([d,f])=>y(Q("]",f),([_,g])=>y(q1(g),([x,T])=>y(Q(":",T),([v,b])=>y(Mt(b),([A,M])=>y(xv(M),([m,S])=>y(Q("}",S),([D,P])=>[[e,i,s,a,l,p,d,_,x,v,A,m,D],P]))))))))))))),([e,t])=>[m_(e),t]),K1=n=>y(rn(n),([e,t])=>[g_(e),t]),Y1=n=>y(tf(n),([e,t])=>[x_(e),t]),Z1=n=>y(op(n),([e,t])=>[y_(e),t]),J1=n=>y(y(Q("true",n),([e,t])=>[e,t],()=>y(Q("false",n),([e,t])=>[e,t],()=>[])),([e,t])=>[__(e),t]),Q1=n=>y(ap(['"',"'"],n),([e,t])=>[e,t]),eR=n=>y(Q("null",n),([e,t])=>[v_(e),t]),tR=n=>y(Q("undefined",n),([e,t])=>[void 0,t]),kv=n=>y(y(Iv(n),([e,t])=>y(Q(":",t),([i,r])=>y(lf(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[b_(e),t]),Bv=(n,e=[])=>y(y(lp(n),([t,i])=>y(kv(i),([r,s])=>[[t,r],s])),([t,i])=>Bv(i,[...e,t]),()=>[e,n]),nR=n=>y(y(y(kv(n),([e,t])=>y(Bv(t),([i,r])=>y(y(lp(r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[M_(e),t]),zv=n=>y(y(Q("{",n),([e,t])=>y(nR(t),([i,r])=>y(Q("}",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[S_(e),t]),Gv=(n,e=[])=>y(y(Q(",",n),([t,i])=>y(lf(i),([r,s])=>[[t,r],s])),([t,i])=>Gv(i,[...e,t]),()=>[e,n]),iR=n=>y(y(y(lf(n),([e,t])=>y(Gv(t),([i,r])=>y(y(Q(",",r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[T_(e),t]),rR=n=>y(y(Q("[",n),([e,t])=>y(iR(t),([i,r])=>y(Q("]",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[w_(e),t]),lf=n=>y(y(Y1(n),([e,t])=>[e,t],()=>y(Z1(n),([e,t])=>[e,t],()=>y(J1(n),([e,t])=>[e,t],()=>y(Q1(n),([e,t])=>[e,t],()=>y(eR(n),([e,t])=>[e,t],()=>y(tR(n),([e,t])=>[e,t],()=>y(zv(n),([e,t])=>[e,t],()=>y(rR(n),([e,t])=>[e,t],()=>[])))))))),([e,t])=>[e,t]),sR=n=>y(Q("-?(?:0|[1-9][0-9]*)n",n),([e,t])=>[E_(e),t]),oR=n=>y(Q(".*",n),([e,t])=>[A_(e),t]),aR=n=>y(Q("-?(?:0|[1-9][0-9]*)(?:\\.[0-9]+)?",n),([e,t])=>[I_(e),t]),cR=n=>y(Q("-?(?:0|[1-9][0-9]*)",n),([e,t])=>[R_(e),t]),lR=n=>y(Q("(?!)",n),([e,t])=>[C_(e),t]),uR=n=>y(pv(["-?(?:0|[1-9][0-9]*)n",".*","-?(?:0|[1-9][0-9]*)(?:\\.[0-9]+)?","-?(?:0|[1-9][0-9]*)","(?!)","(",")","$","|"],n),([e,t])=>[P_(e),t]),pR=n=>y(y(sR(n),([e,t])=>[e,t],()=>y(oR(n),([e,t])=>[e,t],()=>y(aR(n),([e,t])=>[e,t],()=>y(cR(n),([e,t])=>[e,t],()=>y(lR(n),([e,t])=>[e,t],()=>y(hR(n),([e,t])=>[e,t],()=>y(uR(n),([e,t])=>[e,t],()=>[]))))))),([e,t])=>[e,t]),hR=n=>y(y(Q("(",n),([e,t])=>y(uf(t),([i,r])=>y(Q(")",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[L_(e),t]),Hv=n=>y(y(y(sf(n),([e,t])=>y(Q("|",t),([i,r])=>y(Hv(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y(y(sf(n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[]))),([e,t])=>[D_(e),t]),sf=n=>y(y(pR(n),([e,t])=>y(uf(t),([i,r])=>[[e,i],r])),([e,t])=>[O_(e),t]),uf=n=>y(y(Hv(n),([e,t])=>[e,t],()=>y(sf(n),([e,t])=>[e,t],()=>[])),([e,t])=>[e,t]),m0=n=>y(y(Q("^",n),([e,t])=>y(uf(t),([i,r])=>y(Q("$",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[N_(e),t]),Vv=(n,e=[])=>y(y(Q(",",n),([t,i])=>y(Mt(i),([r,s])=>[[t,r],s])),([t,i])=>Vv(i,[...e,t]),()=>[e,n]),dR=n=>y(y(y(Mt(n),([e,t])=>y(Vv(t),([i,r])=>y(y(Q(",",r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[F_(e),t]),$v=n=>y(y(y(Q("extends",n),([e,t])=>y(dR(t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[U_(e),t]),fR=n=>y(y(Q("interface",n),([e,t])=>y(rn(t),([i,r])=>y(of(r),([s,o])=>y($v(o),([a,c])=>y(cf(c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[k_(e),t]),mR=n=>y(y(Q("interface",n),([e,t])=>y(rn(t),([i,r])=>y($v(r),([s,o])=>y(cf(o),([a,c])=>[[e,i,s,a],c])))),([e,t])=>[B_(e),t]),gR=n=>y(y(Q("type",n),([e,t])=>y(rn(t),([i,r])=>y(of(r),([s,o])=>y(Q("=",o),([a,c])=>y(Mt(c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[z_(e),t]),xR=n=>y(y(Q("type",n),([e,t])=>y(rn(t),([i,r])=>y(Q("=",r),([s,o])=>y(Mt(o),([a,c])=>[[e,i,s,a],c])))),([e,t])=>[G_(e),t]),yR=n=>y(y(y(Q("export",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[H_(e),t]),Wv=n=>y(y(y(Q(";",n),([e,t])=>y(Q(`
`,t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(Q(";",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y(y(Q(`
`,n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>[]))),([e,t])=>[e,t]),qv=(n,e=[])=>y(y(Wv(n),([t,i])=>y(pf(i),([r,s])=>[[t,r],s])),([t,i])=>qv(i,[...e,t]),()=>[e,n]),_R=n=>y(y(y(pf(n),([e,t])=>y(qv(t),([i,r])=>y(y(Wv(r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[V_(e),t]),pf=n=>y(y(yR(n),([e,t])=>y(y(fR(t),([i,r])=>[i,r],()=>y(mR(t),([i,r])=>[i,r],()=>y(gR(t),([i,r])=>[i,r],()=>y(xR(t),([i,r])=>[i,r],()=>[])))),([i,r])=>y(xv(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[$_(e),t]),vR=n=>y(y(pf(n),([e,t])=>y(_R(t),([i,r])=>[[e,i],r])),([e,t])=>[W_(e),t]),jv=n=>y(y(vR(n),([e,t])=>[e,t],()=>y(I1(n),([e,t])=>[e,t],()=>y(Mt(n),([e,t])=>[e,t],()=>[]))),([e,t])=>[e,t]);function Xv(n){let e=af(`\`${n}\``);return E.IsEqual(e.length,2)?e[0]:vn()}function MR(n){return n.join("|")}function SR(n){return n.slice(1,n.length-1)}function TR(n,e,t){return Gs(e,`${t}${n}`)}function wR(n,e){return Gs(n,`${e}${l0}`)}function ER(n,e){return Gs(n,`${e}${bu}`)}function AR(n,e){return Gs(n,`${e}${Su}`)}function IR(n,e){return Ic(ct([gt("false"),gt("true")]),n,e)}function RR(n,e){return Gs(n,`${e}${Tu}`)}function CR(n,e,t){return Gs(e,`${t}${SR(n)}`)}function PR(n,e,t){let i=Rc(n,{});return Ic(i,e,t)}function LR(n,e,t){let i=ii(n);return Ic(i,e,t)}function Kv(n,e,t,i=[]){return E.ShiftLeft(n,(r,s)=>Kv(s,e,t,[...i,Ic(r,[],"")]),()=>Gs(e,`${t}(${MR(i)})`))}function Ic(n,e,t){return Hn(n)?LR(n.enum,e,t):ti(n)?ER(e,t):Et(n)?TR(n.const,e,t):Rr(n)?wR(e,t):Gi(n)?IR(e,t):fn(n)?AR(e,t):ni(n)?RR(e,t):tn(n)?CR(n.pattern,e,t):Zv(n)?PR(n.parameters[0],e,t):Fe(n)?Kv(n.anyOf,e,t):Wx}function Gs(n,e){return E.ShiftLeft(n,(t,i)=>Ic(t,i,e),()=>e)}function DR(n){return`^${Gs(n,"")}$`}function Yv(n){let e=DR(n);return Eu(e)}function Rc(n,e){return rt(n)?$.Update(Yv(n),{},e):Fu(n,e)}function Jv(n,e,t,i){let r=Si(n,e,t);return Rc(r,i)}function Fu(n,e={}){return Ue("TemplateLiteral",[n],e)}function Zv(n){return _n(n)&&E.HasPropertyKey(n,"action")&&E.IsEqual(n.action,"TemplateLiteral")}function Qv(n){return Rc(n,{})}function OR(n){let e=Xv(n);return Qv(e)}function eb(n,e={}){let t=E.IsString(n)?OR(n):Qv(n);return $.Update(t,{},e)}function tn(n){return De(n,"TemplateLiteral")}var Ze={};Xo(Ze,{ExtendsFalse:()=>it,ExtendsTrue:()=>Re,ExtendsUnion:()=>hf,IsExtendsFalse:()=>NR,IsExtendsTrue:()=>nb,IsExtendsTrueLike:()=>Pr,IsExtendsUnion:()=>tb,Match:()=>sn});function hf(n){return $.Create({"~kind":"ExtendsUnion"},{inferred:n})}function tb(n){return E.IsObject(n)&&E.HasPropertyKey(n,"~kind")&&E.HasPropertyKey(n,"inferred")&&E.IsEqual(n["~kind"],"ExtendsUnion")&&E.IsObject(n.inferred)}function Re(n){return $.Create({"~kind":"ExtendsTrue"},{inferred:n})}function nb(n){return E.IsObject(n)&&E.HasPropertyKey(n,"~kind")&&E.HasPropertyKey(n,"inferred")&&E.IsEqual(n["~kind"],"ExtendsTrue")&&E.IsObject(n.inferred)}function it(){return $.Create({"~kind":"ExtendsFalse"},{})}function NR(n){return E.IsObject(n)&&E.HasPropertyKey(n,"~kind")&&E.IsEqual(n["~kind"],"ExtendsFalse")}function Pr(n){return tb(n)||nb(n)}function sn(n,e,t){return Pr(n)?e(n.inferred):t()}function FR(n,e,t,i){return sn(_t(n,t,i),r=>Re($.Assign($.Assign(n,r),{[e]:t})),()=>it())}function UR(n,e){return Re(n)}function kR(n,e,t,i,r){return sn(_t(n,e,t),s=>sn(_t(s,e,i),o=>Re(o),()=>it()),()=>sn(_t(n,e,r),s=>Re(s),()=>it()))}function BR(n,e,t){let i=ii(t);return _t(n,e,i)}function ib(n,e,t){return E.ShiftLeft(t,(i,r)=>sn(_t(n,e,i),s=>ib(s,e,r),()=>it()),()=>Re(n))}function zR(n,e,t){let i=Yn(t);return _t(n,e,i)}function rb(n,e,t){return E.ShiftLeft(t,(i,r)=>sn(_t(n,e,i),s=>Re(s),()=>rb(n,e,r)),()=>it())}function At(n,e,t){return Zt(t)?UR(n,e):en(t)?kR(n,e,t.if,t.then,t.else):Hn(t)?BR(n,e,t.enum):ln(t)?FR(n,t.name,e,t.extends):mt(t)?ib(n,e,t.allOf):tn(t)?zR(n,e,t.pattern):Fe(t)?rb(n,e,t.anyOf):cn(t)?Re(n):it()}function sb(n,e,t){return ln(t)?At(n,e,t):Zt(t)?Re(n):cn(t)?Re(n):hf(n)}function GR(n,e){let t=lo(n),i=lo(e);return t&&i||!t&&i?!0:!(t&&!i)}function ob(n,e,t,i){return jt(i)?GR(e,i)?_t(n,t,i.items):it():At(n,e,i)}function ab(n,e,t){return Rr(t)?Re(n):At(n,e,t)}function cb(n,e,t){return Gi(t)?Re(n):At(n,e,t)}function HR(n,e,t,i,r){let s=ln(i)?e:i,o=ln(i)?i:e,a=Pn(e),c=Pn(i);return!a&&c?it():sn(_t(n,s,o),l=>Cc(l,t,r),()=>it())}function VR(n,e,t,i){return E.ShiftLeft(i,(r,s)=>HR(n,e,t,r,s),()=>Pn(e)?Re(n):it())}function $R(n,e,t){return E.ShiftLeft(e,(i,r)=>VR(n,i,r,t),()=>Re(n))}function Cc(n,e,t){return $R(n,e,t)}function up(n,e,t){return Cr(t)?Re(n):_t(n,e,t)}function lb(n,e,t,i){return Zt(i)?Re(n):cn(i)?Re(n):wn(i)?sn(Cc(n,e,i.parameters),r=>up(r,t,i.instanceType),()=>it()):it()}function ub(n,e,t,i,r){return sn(_t(n,e,r),()=>_t(n,t,r),()=>_t(n,i,r))}function pb(n,e,t){let i=ii(e);return _t(n,i,t)}function hb(n,e,t,i){return Zt(i)?Re(n):cn(i)?Re(n):En(i)?sn(Cc(n,e,i.parameters),r=>up(r,t,i.returnType),()=>it()):it()}function db(n,e,t){return ti(t)?Re(n):fn(t)?Re(n):At(n,e,t)}function fb(n,e,t){let i=nn(e);return _t(n,i,t)}function pp(n,e,t){return e===t?Re(n):it()}function WR(n,e,t){return Et(t)?pp(n,e,t.const):Rr(t)?Re(n):At(n,gt(e),t)}function qR(n,e,t){return Et(t)?pp(n,e,t.const):Gi(t)?Re(n):At(n,gt(e),t)}function jR(n,e,t){return Et(t)?pp(n,e,t.const):fn(t)?Re(n):At(n,gt(e),t)}function XR(n,e,t){return Et(t)?pp(n,e,t.const):ni(t)?Re(n):At(n,gt(e),t)}function mb(n,e,t){return E.IsBigInt(e.const)?WR(n,e.const,t):E.IsBoolean(e.const)?qR(n,e.const,t):E.IsNumber(e.const)?jR(n,e.const,t):E.IsString(e.const)?XR(n,e.const,t):vn()}function gb(n,e,t){return ln(t)?At(n,e,t):Re(n)}function xb(n,e,t){return ea(t)?Re(n):At(n,e,t)}function yb(n,e,t){return fn(t)?Re(n):At(n,e,t)}function KR(n,e,t){return Pn(e)?Pn(t)?Re(n):it():Re(n)}function YR(n,e,t){return ln(t)&&ir(t.extends)?it():sn(_t(n,e,t),i=>KR(i,e,t),()=>it())}function ZR(n,e){return n.reduce((t,i)=>i in e?Pr(e[i])?{...t,...e[i].inferred}:vn():vn(),{})}function JR(n,e,t){let i={};for(let o of E.Keys(t))i[o]=o in e?YR({},e[o],t[o]):Pn(t[o])?ln(t[o])?Re($.Assign(n,{[t[o].name]:t[o].extends})):Re(n):it();let r=E.Values(i).every(o=>Pr(o)),s=r?ZR(E.Keys(i),i):{};return r?Re(s):it()}function QR(n,e,t){let i=JR(n,e,t);return Pr(i)?Re($.Assign(n,i.inferred)):it()}function eC(n,e,t){return QR(n,e,t)}function tC(n,e){return E.Keys(e).reduce((t,i)=>({...t,[i]:E.HasPropertyKey(n,i)?Fe(t[i])?ct([...t[i].anyOf,e[i]]):ct([n[i],e[i]]):e[i]}),n)}function _b(n,e,t,i){return E.ShiftLeft(e,(r,s)=>sn(_t({},n[r],t),o=>_b(n,s,t,tC(i,o)),()=>it()),()=>Re(i))}function nC(n,e,t,i){let r=E.Keys(e);return _b(e,r,i,n)}function vb(n,e,t){return $n(t)?nC(n,e,$i(t),ri(t)):Tt(t)?eC(n,e,t.properties):At(n,Ye(e),t)}function iC(n,e){return E.IsEqual(E.Keys(e).length,0)?Re(n):it()}function rC(n,e,t,i,r){return _t(n,t,r)}function bb(n,e,t,i){return $n(i)?rC(n,Lu(e),t,Lu($i(i)),ri(i)):Tt(i)?iC(n,i.properties):Zt(i)?Re(n):cn(i)?Re(n):it()}function Mb(n,e,t){return ni(t)?Re(n):At(n,e,t)}function Sb(n,e,t){return Os(t)?Re(n):At(n,e,t)}function Tb(n,e,t){let i=Yn(e);return _t(n,i,t)}function df(n,e){return $.Create({"~kind":"Inferrable"},{name:n,type:e},{})}function Pc(n){return E.IsObject(n)&&E.HasPropertyKey(n,"~kind")&&E.HasPropertyKey(n,"name")&&E.HasPropertyKey(n,"type")&&E.IsEqual(n["~kind"],"Inferrable")&&E.IsString(n.name)&&E.IsObject(n.type)}function ff(n){return ks(n)?ln(n.items)?jt(n.items.extends)?df(n.items.name,n.items.extends.items):cn(n.items.extends)?df(n.items.name,n.items.extends):void 0:vn():void 0}function hp(n){return ln(n)?df(n.name,n.extends):void 0}function wb(n,e){let t=[];for(let i of n){if(!Pr(_t({},i,e)))return;t.push(i)}return t}function Eb(n,e,t,i){let r=wb(t,i);return E.IsArray(r)?Re($.Assign(n,{[e]:mn(r)})):it()}function dp(n,e,t,i){let r=wb(t,i);return E.IsArray(r)?Re($.Assign(n,{[e]:ct(r)})):it()}function sC(n){return[...n].reverse()}function mf(n,e){return e?sC(n):n}function oC(n){let e=n.length>0?n[0]:void 0,t=_n(e)?ff(e):void 0;return _n(t)}function aC(n,e,t,i,r,s){return sn(_t(n,t,r),o=>Ab(o,e,i,s),()=>it())}function cC(n,e,t,i,r){let s=ff(i);return Pc(s)?Eb(n,s.name,mf(t,e),s.type):E.ShiftLeft(t,(o,a)=>aC(n,e,o,a,i,r),()=>it())}function lC(n,e,t,i){return E.ShiftLeft(i,(r,s)=>cC(n,e,t,r,s),()=>E.IsEqual(t.length,0)?Re(n):it())}function Ab(n,e,t,i){return lC(n,e,t,i)}function uC(n,e,t){let i=Hs(n,Ct([],[]),t),r=oC(i);return Ab(n,r,mf(e,r),mf(i,r))}function pC(n,e,t){for(let i of e){let r=_t(n,i,t);if(!Pr(r))return r;n=r.inferred}return Re(n)}function hC(n,e,t){let i=hp(t);return Pc(i)?dp(n,i.name,e,i.type):pC(n,e,t)}function Ib(n,e,t){let i=Hs(n,Ct([],[]),e);return Ut(t)?uC(n,i,t.items):jt(t)?hC(n,i,t.items):At(n,mn(i),t)}function Rb(n,e,t){return Cr(t)?Re(n):aa(t)?Re(n):At(n,e,t)}function Cb(n,e,t){return E.ShiftLeft(t,(i,r)=>sn(_t(n,e,i),s=>Re(s),()=>Cb(n,e,r)),()=>it())}function gf(n,e,t){return E.ShiftLeft(e,(i,r)=>sn(Cb(n,i,t),s=>gf(s,r,t),()=>it()),()=>Re(n))}function Pb(n,e,t){let i=hp(t);return Pc(i)?dp(n,i.name,e,i.type):Fe(t)?gf(n,e,t.anyOf):gf(n,e,[t])}function Lb(n,e,t){return ln(t)?At(n,e,t):Zt(t)?Re(n):cn(t)?Re(n):it()}function Db(n,e,t){return Cr(t)?Re(n):At(n,e,t)}function _t(n,e,t){return Zt(e)?sb(n,e,t):jt(e)?ob(n,e,e.items,t):Rr(e)?ab(n,e,t):Gi(e)?cb(n,e,t):wn(e)?lb(n,e.parameters,e.instanceType,t):en(e)?ub(n,e.if,e.then,e.else,t):Hn(e)?pb(n,e.enum,t):En(e)?hb(n,e.parameters,e.returnType,t):ti(e)?db(n,e,t):mt(e)?fb(n,e.allOf,t):Et(e)?mb(n,e,t):ir(e)?gb(n,e,t):ea(e)?xb(n,e,t):fn(e)?yb(n,e,t):Tt(e)?vb(n,e.properties,t):$n(e)?bb(n,$i(e),ri(e),t):ni(e)?Mb(n,e,t):Os(e)?Sb(n,e,t):tn(e)?Tb(n,e.pattern,t):Ut(e)?Ib(n,e.items,t):aa(e)?Rb(n,e,t):Fe(e)?Pb(n,e.anyOf,t):cn(e)?Lb(n,e,t):Cr(e)?Db(n,e,t):it()}function dC(n,e){return nn([...n,Ye(e)])}function xf(n,e,t){return rt(n)?$.Update(dC(n,e),{},t):Sc(n,e,t)}function Ob(n,e,t,i,r){let s=Si(n,e,t),o=Lc(n,e,i);return xf(s,o,r)}function Sc(n,e,t={}){return Ue("Interface",[n,e],t)}function pa(n){return _n(n)&&E.HasPropertyKey(n,"action")&&E.IsEqual(n.action,"Interface")}function Nb(n,e,t={}){return xf(n,e,t)}function fC(n,e,t){return n.includes(t)?!0:Dc([...n,t],e,e[t])}function Fb(n,e,t){let i=mu(t);return go(n,e,i)}function go(n,e,t){return E.ShiftLeft(t,(i,r)=>Dc(n,e,i)?!0:go(n,e,r),()=>!1)}function Dc(n,e,t){return dn(t)?fC(n,e,t.$ref):jt(t)?Dc(n,e,t.items):wn(t)?go(n,e,[...t.parameters,t.instanceType]):En(t)?go(n,e,[...t.parameters,t.returnType]):pa(t)?Fb(n,e,t.parameters[1]):mt(t)?go(n,e,t.allOf):Tt(t)?Fb(n,e,t.properties):Fe(t)?go(n,e,t.anyOf):Ut(t)?go(n,e,t.items):$n(t)?Dc(n,e,ri(t)):!1}function Ub(n,e,t){return Dc(n,e,t)}function mC(n,e){return e.reduce((t,i)=>Ub([i],n,n[i])?[...t,i]:t,[])}function kb(n){let e=fu(n);return mC(n,e)}function gC(n,e,t){return t.includes(e)?t:e in n?Oc(n,n[e],[...t,e]):vn()}function Bb(n,e,t){let i=mu(e);return ha(n,i,t)}function ha(n,e,t){return e.reduce((i,r)=>Oc(n,r,i),t)}function Oc(n,e,t){return dn(e)?gC(n,e.$ref,t):jt(e)?Oc(n,e.items,t):wn(e)?ha(n,[...e.parameters,e.instanceType],t):En(e)?ha(n,[...e.parameters,e.returnType],t):pa(e)?Bb(n,e.parameters[1],t):mt(e)?ha(n,e.allOf,t):Tt(e)?Bb(n,e.properties,t):Fe(e)?ha(n,e.anyOf,t):Ut(e)?ha(n,e.items,t):$n(e)?Oc(n,ri(e),t):t}function zb(n,e,t){return Oc(n,t,[e])}function xC(n){return Zo()}function yC(n){return E.Keys(n).reduce((e,t)=>({...e,[t]:xo(n[t])}),{})}function Nc(n){return n.reduce((e,t)=>[...e,xo(t)],[])}function xo(n){return dn(n)?xC(n.$ref):jt(n)?Oi(xo(n.items),hu(n)):wn(n)?Sr(Nc(n.parameters),xo(n.instanceType)):En(n)?Tr(Nc(n.parameters),xo(n.returnType)):mt(n)?pi(Nc(n.allOf)):Tt(n)?Ye(yC(n.properties)):$n(n)?Pu(sa(n),xo(ri(n))):Fe(n)?ct(Nc(n.anyOf)):Ut(n)?mn(Nc(n.items)):n}function _C(n,e){return e in n?xo(n[e]):Ln()}function Gb(n){return _C(n.$defs,n.$ref)}function vC(n,e,t){let i=Si(n,Ct([],[]),e),r=Lc({},Ct([],[]),t);return nn([...i,Ye(r)])}function bC(n,e){return E.Keys(n).filter(i=>e.includes(i)).reduce((i,r)=>{let s=n[r],o=pa(s)?vC(n,s.parameters[0],s.parameters[1]):s;return{...i,[r]:o}},{})}function Hb(n,e,t){let i=zb(n,e,t),r=bC(n,i);return Er(r,e)}function Vb(n,e){return e in n?dn(n[e])?Vb(n,n[e].$ref):n[e]:Pt()}function Lr(n,e){return Vb(n,e)}function $b(n){return Gn(n)?Gb(n):gu(n)?Ln():n}function Vn(n,e,t){let i=$b(e),r=$b(t);return _t(n,i,r)}var yc=0,fp=1,_c=2,Iu=3;function vc(n,e){let t=[Vn({},n,e),Vn({},e,n)];return Ze.IsExtendsTrueLike(t[0])&&Ze.IsExtendsTrueLike(t[1])?yc:Ze.IsExtendsTrueLike(t[0])&&Ze.IsExtendsFalse(t[1])?_c:Ze.IsExtendsFalse(t[0])&&Ze.IsExtendsTrueLike(t[1])?Iu:fp}function yf(n,e,t=[],i=e){return E.ShiftLeft(e,(r,s)=>{let o=vc(n,r);return E.IsEqual(o,_c)||E.IsEqual(o,yc)?i:E.IsEqual(o,fp)?yf(n,s,[...t,r],i):yf(n,s,t,i)},()=>[...t,n])}function MC(n,e,t){let i=Vi(n);return Zt(i)?[i]:cn(i)?[i]:ir(i)?mp(e,t):Tt(i)?mp(e,[...t,i]):mp(e,yf(i,t))}function mp(n,e=[]){return E.ShiftLeft(n,(t,i)=>MC(t,i,e),()=>e)}function Kd(n){let e=mp(n);return ra(e)}function _f(n,e){return $.Update(Vi(n),{},e)}function Wb(n,e,t,i){let r=he(n,e,t);return _f(r,i)}function Fc(n,e=[]){return Ls(n)&&E.IsEqual(n.action,"Conditional")?dn(n.parameters[0])?Fc(n.parameters[2],Fc(n.parameters[3],[...e,n.parameters[0].$ref])):Fc(n.parameters[2],Fc(n.parameters[3],e)):Ls(n)&&E.IsEqual(n.action,"Mapped")&&Ls(n.parameters[1])&&E.IsEqual(n.parameters[1].action,"KeyOf")&&dn(n.parameters[1].parameters[0])?[...e,n.parameters[1].parameters[0].$ref]:e}function SC(n,e){return n.reduce((t,i)=>[...t,e.includes(i.name)],[])}function Xb(n,e,t=[]){return E.ShiftLeft(n,(i,r)=>E.ShiftLeft(e,(s,o)=>Xb(r,o,[...t,[s,i]]),()=>t),()=>t)}function TC(n){return tn(n)?Yn(n.pattern):Hn(n)?ii(n.enum):n}function wC(n){let e=TC(n);return Fe(e)?[...e.anyOf]:[e]}function EC(n,e){return n.reduce((t,i)=>[...t,[...i,e]],[])}function qb(n,e){return e.reduce((t,i)=>[...t,...EC(n,i)],[])}function jb(n){return n.reduce((e,t)=>E.IsEqual(t[0],!0)?qb(e,wC(t[1])):qb(e,[t[1]]),[[]])}function Kb(n,e,t){let i=Fc(t),r=SC(n,i),s=Xb(e,r);return Ls(t)&&E.IsEqual(t.action,"Conditional")||Ls(t)&&E.IsEqual(t.action,"Mapped")?jb(s):[e]}function AC(){return["(not-resolvable)",Pt()]}function IC(){return["(not-generic)",Pt()]}function RC(n,e,t){return[n,Ds(e,t)]}function CC(n,e,t){return e in n?Yb(n,e,n[e],t):AC()}function Yb(n,e,t,i){return Yo(t)?RC(e,t.parameters,t.expression):dn(t)?CC(n,t.$ref,i):IC()}function Zb(n,e,t){return Yb(n,"(anonymous)",e,t)}function PC(n,e,t){if(ln(e)||cs(e)||Ze.IsExtendsTrueLike(Vn({},e,t)))return;let i={parameter:n,expect:t,actual:e};throw new Error(`Argument for parameter ${n} does not satisfy constraint`,{cause:i})}function Jb(n,e,t,i,r){let s=he(n,e,r);return PC(t,s,i),$.Assign(n,{[t]:s})}function LC(n,e,t,i,r){let s=he(n,Ct(e.callstack,[]),t.extends),o=he(n,Ct(e.callstack,[]),t.equals);return E.ShiftLeft(r,(a,c)=>vf(Jb(n,e,t.name,s,a),e,i,c),()=>vf(Jb(n,e,t.name,s,o),e,i,[]))}function vf(n,e,t,i){return E.ShiftLeft(t,(r,s)=>LC(n,e,r,s,i),()=>n)}function Qb(n,e,t,i){return vf(n,e,t,i)}var bf=0,Mf=0;function DC(){if(!E.IsLessThan(Mf,nr.Get().maxInstantiationCount))throw Error("Type instantiation is excessively deep and possibly infinite")}function OC(){DC(),Mf++,bf++}function NC(){bf--,E.IsEqual(bf,0)&&(Mf=0)}function FC(n){return E.IsGreaterThan(n.callstack.length,0)?n.callstack[n.callstack.length-1]:""}function UC(n,e){return E.IsEqual(FC(n),e)}function kC(n,e){return cs(n)&&dn(n.target)&&E.IsEqual(e,n.target.$ref)}function eM(n,e,t,i,r,s){OC();try{let o=Qb(n,e,i,s),a=he(o,Ct([...e.callstack,t.$ref],e.visited),r),c=cs(a)?Si(o,Ct([],[]),a.arguments):[];return kC(a,t.$ref)?eM(n,Ct([],[]),t,i,r,c):he(o,Ct([],[]),a)}finally{NC()}}function BC(n,e,t,i,r,s){return s.reduce((o,a)=>{let c=eM(n,e,t,i,r,a);return[...o,c]},[])}function zC(n,e,t,i,r,s){let o=Kb(i,s,r),a=BC(n,e,t,i,r,o);return E.IsEqual(a.length,1)?a[0]:di(a)}function gp(n,e,t,i){let r=Si(n,e,i),s=Zb(n,t,i),o=s[0],a=s[1];return Yo(a)?UC(e,o)?Tc(ss(o),r):zC(n,e,ss(o),a.parameters,a.expression,r):Tc(t,r)}function Tc(n,e){return $.Create({"~kind":"Call"},{type:"call",target:n,arguments:e},{})}function tM(n,e){return gp({},Ct([],[]),n,e)}function cs(n){return De(n,"Call")}function GC(n){return $.Discard(n,["~immutable"])}function nM(n,e){return $.Update(GC(n),{},e)}function iM(n,e,t,i){let r=he(n,e,t);return nM(r,i)}function rM(n,e){return n(e)}function sM(n,e){return E.IsString(e)?gt(rM(n,e)):gt(e)}function oM(n,e){let t=Yn(e);return ls(n,t)}function aM(n,e){let t=e.map(i=>ls(n,i));return ct(t)}function ls(n,e){return Et(e)?sM(n,e.const):tn(e)?oM(n,e.pattern):Fe(e)?aM(n,e.anyOf):e}function Uu(n,e={}){return Ue("Capitalize",[n],e)}function cM(n,e={}){return Sf(n,e)}function ku(n,e={}){return Ue("Lowercase",[n],e)}function lM(n,e={}){return Tf(n,e)}function Bu(n,e={}){return Ue("Uncapitalize",[n],e)}function uM(n,e={}){return wf(n,e)}function zu(n,e={}){return Ue("Uppercase",[n],e)}function pM(n,e={}){return Ef(n,e)}var HC=n=>n[0].toUpperCase()+n.slice(1),VC=n=>n.toLowerCase(),$C=n=>n[0].toLowerCase()+n.slice(1),WC=n=>n.toUpperCase();function Sf(n,e){return rt([n])?$.Update(ls(HC,n),{},e):Uu(n,e)}function Tf(n,e){return rt([n])?$.Update(ls(VC,n),{},e):ku(n,e)}function wf(n,e){return rt([n])?$.Update(ls($C,n),{},e):Bu(n,e)}function Ef(n,e){return rt([n])?$.Update(ls(WC,n),{},e):zu(n,e)}function hM(n,e,t,i){let r=he(n,e,t);return Sf(r,i)}function dM(n,e,t,i){let r=he(n,e,t);return Tf(r,i)}function fM(n,e,t,i){let r=he(n,e,t);return wf(r,i)}function mM(n,e,t,i){let r=he(n,e,t);return Ef(r,i)}function Gu(n,e,t,i,r={}){return Ue("Conditional",[n,e,t,i],r)}function gM(n,e,t,i,r={}){return Af({},Ct([],[]),n,e,t,i,r)}function qC(n,e,t,i,r,s){let o=Vn(n,t,i);return Ze.IsExtendsUnion(o)?ct([he(o.inferred,e,r),he(n,e,s)]):Ze.IsExtendsTrue(o)?he(o.inferred,e,r):he(n,e,s)}function Af(n,e,t,i,r,s,o){return rt([t,i])?$.Update(qC(n,e,t,i,r,s),{},o):Gu(t,i,r,s,o)}function xM(n,e,t,i,r,s,o){let a=he(n,e,t),c=he(n,e,i);return Af(n,e,a,c,r,s,o)}function Hu(n,e={}){return Ue("ConstructorParameters",[n],e)}function yM(n,e={}){return If(n,e)}function jC(n){let e=wn(n)?n.parameters:[],t=Hs({},Ct([],[]),e);return mn(t)}function If(n,e){return rt([n])?$.Update(jC(n),{},e):Hu(n,e)}function _M(n,e,t,i){let r=he(n,e,t);return If(r,i)}function Vu(n,e,t={}){return Ue("Exclude",[n,e],t)}function vM(n,e,t={}){return Uc(n,e,t)}function Uc(n,e,t){return rt([n,e])?$.Update(Ru(n,e),{},t):Vu(n,e,t)}function bM(n,e,t,i,r){let s=he(n,e,t),o=he(n,e,i);return Uc(s,o,r)}function $u(n,e,t={}){return Ue("Extract",[n,e],t)}function MM(n,e,t={}){return Rf(n,e,t)}function XC(n,e){let t=Vn({},n,e);return Ze.IsExtendsTrueLike(t)?[n]:[]}function SM(n,e,t=[]){return E.ShiftLeft(n,(i,r)=>SM(r,e,[...t,...XC(i,e)]),()=>t)}function TM(n,e){let t=Vi(n),i=Fe(t)?t.anyOf:[t],r=SM(i,e);return di(r)}function Rf(n,e,t){return rt([n,e])?$.Update(TM(n,e),{},t):$u(n,e,t)}function wM(n,e,t,i,r){let s=he(n,e,t),o=he(n,e,i);return Rf(s,o,r)}function KC(n){return n.reduce((e,t)=>Mu(t)?[...e,gt(t)]:e,[])}function da(n){let e=KC(n);return ct(e)}function wc(n,e,t={}){return Ue("Index",[n,e],t)}function EM(n,e,t={}){let i=E.IsArray(e)?da(e):e;return Cf(n,i,t)}function AM(n,e){let t=Lr(n,e);return Ni(t)}function IM(n,e,t){let i=sr(n,e,t);return Ni(i)}function YC(n,e){let t=E.Keys(n).filter(u=>!E.HasPropertyKey(e,u)),i=E.Keys(e).filter(u=>!E.HasPropertyKey(n,u)),r=E.Keys(n).filter(u=>E.HasPropertyKey(e,u)),s=t.reduce((u,p)=>({...u,[p]:n[p]}),{}),o=i.reduce((u,p)=>({...u,[p]:e[p]}),{}),a=r.reduce((u,p)=>({...u,[p]:Au(n[p],e[p])}),{}),c=$.Assign(s,o);return $.Assign(c,a)}function RM(n){return n.reduce((e,t)=>YC(e,Ni(t)),{})}function CM(n){let e=E0(mn(n));return Ni(e)}function ZC(n,e){return E.Keys(n).filter(r=>r in e).reduce((r,s)=>({...r,[s]:R0(n[s],e[s])}),{})}function PM(n,e){return E.ShiftLeft(n,(t,i)=>PM(i,ZC(e,Ni(t))),()=>e)}function LM(n){return E.ShiftLeft(n,(e,t)=>PM(t,Ni(e)),()=>vn())}function Ni(n){return Gn(n)?AM(n.$defs,n.$ref):en(n)?IM(n.if,n.then,n.else):mt(n)?RM(n.allOf):Fe(n)?LM(n.anyOf):Ut(n)?CM(n.items):Tt(n)?n.properties:{}}function fa(n){let e=Ni(n);return Ye(e)}var JC=new RegExp("^(?:0|[1-9][0-9]*)$");function ma(n){let e=`${n}`;return JC.test(e)?parseInt(e):n}function QC(n){return gt(ma(n))}function DM(n){return n.map(e=>OM(e))}function OM(n){return mt(n)?pi(DM(n.allOf)):Fe(n)?ct(DM(n.anyOf)):Et(n)?QC(n.const):n}function NM(n,e){let t=OM(e),i=Vn({},t,Mi());return Ze.IsExtendsTrueLike(i)?n:Et(e)&&E.IsEqual(e.const,"length")?Mi():Pt()}function FM(n,e){let t=Lr(n,e);return Ti(t)}function UM(n,e,t){let i=sr(n,e,t);return Ti(i)}function kM(n){let e=ii(n);return Ti(e)}function BM(n){let e=nn(n);return Ti(e)}function zM(n){return[`${n}`]}function GM(n){let e=Yn(n);return Ti(e)}function HM(n){return n.reduce((e,t)=>[...e,...Ti(t)],[])}function Ti(n){return Gn(n)?FM(n.$defs,n.$ref):en(n)?UM(n.if,n.then,n.else):Hn(n)?kM(n.enum):mt(n)?BM(n.allOf):Et(n)?zM(n.const):tn(n)?GM(n.pattern):Fe(n)?HM(n.anyOf):[]}function ga(n){return Ti(n)}function kc(n,e){return e.map(t=>Bc(n,t))}function Bc(n,e){return jt(e)?Oi(Bc(n,e.items)):wn(e)?Sr(kc(n,e.parameters),Bc(n,e.instanceType)):En(e)?Tr(kc(n,e.parameters),Bc(n,e.returnType)):Ut(e)?mn(kc(n,e.items)):Fe(e)?ct(kc(n,e.anyOf)):mt(e)?pi(kc(n,e.allOf)):Ou(e)?Ye(n):e}function VM(n,e){return Bc(n,e)}function eP(n,e){let t=e in n?n[e]:Pt();return VM(n,t)}function $M(n,e){return e.reduce((t,i)=>[...t,eP(n,i)],[])}function tP(n,e){let t=ga(e),i=$M(n,t);return di(i)}var nP=new RegExp(Us);function iP(n){return n.filter(t=>nP.test(t))}function rP(n){let e=fu(n),t=iP(e),i=$M(n,t);return di(i)}function WM(n,e){return fn(e)?rP(n):tP(n,e)}function sP(n){return gt(ma(n))}function qM(n){return n.map(e=>Pf(e))}function Pf(n){return mt(n)?pi(qM(n.allOf)):Fe(n)?ct(qM(n.anyOf)):Et(n)?sP(n.const):n}function oP(n,e){return n.reduceRight((t,i,r)=>{let s=Vn({},gt(r),e);return Ze.IsExtendsTrueLike(s)?[i,...t]:t},[])}function aP(n,e){let t=Pf(e),i=oP(n,t);return Ns(i)}function cP(n){return Ns(n)}function jM(n,e){return Et(e)&&E.IsEqual(e.const,"length")?gt(n.length):fn(e)||ti(e)?cP(n):aP(n,e)}function XM(n,e){return jt(n)?NM(n.items,e):Tt(n)?WM(n.properties,e):Ut(n)?jM(n.items,e):Pt()}function lP(n){return Gn(n)||en(n)||mt(n)||Fe(n)?fa(n):n}function Cf(n,e,t){return rt([n,e])?$.Update(XM(lP(n),e),{},t):wc(n,e,t)}function KM(n,e,t,i,r){let s=he(n,e,t),o=he(n,e,i);return Cf(s,o,r)}function Wu(n,e={}){return Ue("InstanceType",[n],e)}function YM(n,e={}){return Lf(n,e)}function uP(n){return wn(n)?n.instanceType:Pt()}function Lf(n,e){return rt([n])?$.Update(uP(n),{},e):Wu(n,e)}function ZM(n,e,t,i={}){let r=he(n,e,t);return Lf(r,i)}function Ec(n,e={}){return Ue("KeyOf",[n],e)}function JM(n,e={}){return Df(n,e)}function QM(){return ct([Mi(),Hi(),ta()])}function eS(n){return Mi()}function pP(n){return n.reduce((t,i)=>Mu(i)?[...t,gt(ma(i))]:vn(),[])}function tS(n){let e=E.Keys(n),t=pP(e);return Ns(t)}function nS(n){return sa(n)}function iS(n){let e=n.map((t,i)=>gt(i));return Ns(e)}function rS(n){return Zt(n)?QM():jt(n)?eS(n.items):Tt(n)?tS(n.properties):$n(n)?nS(n):Ut(n)?iS(n.items):Pt()}function hP(n){return Gn(n)||en(n)||mt(n)||Fe(n)?fa(n):n}function Df(n,e){return rt([n])?$.Update(rS(hP(n)),{},e):Ec(n,e)}function sS(n,e,t,i){let r=he(n,e,t);return Df(r,i)}function Mc(n,e,t,i,r={}){return Ue("Mapped",[n,e,t,i],r)}function oS(n,e,t,i,r={}){return Of({},Ct([],[]),n,e,t,i,r)}function dP(n){let e=Yn(n);return xp(e)}function fP(n){return n.reduce((e,t)=>[...e,...xp(t)],[])}function mP(n){let e=ii(n);return xp(e)}function gP(n){return E.IsNumber(n)?[gt(`${n}`)]:[gt(n)]}function xp(n){return Hn(n)?mP(n.enum):Et(n)?gP(n.const):tn(n)?dP(n.pattern):Fe(n)?fP(n.anyOf):[n]}function aS(n){return xp(n)}function xP(n){return tn(n)?Yn(n.pattern):n}function yP(n,e,t,i,r,s){let o=$.Assign(n,{[t.name]:i}),a=he(o,e,r),c=xP(a),l=he(o,e,s);return p0(c)||h0(c)?{[c.const]:l}:{}}function _P(n,e,t,i,r,s){return i.reduce((o,a)=>[...o,yP(n,e,t,a,r,s)],[])}function vP(n){return n.reduce((e,t)=>[...e,Ye(t)],[])}function cS(n,e,t,i,r,s){let o=aS(i),a=_P(n,e,t,o,r,s),c=vP(a);return nn(c)}function Of(n,e,t,i,r,s,o){return rt([i])?$.Update(cS(n,e,t,i,r,s),{},o):Mc(t,i,r,s,o)}function lS(n,e,t,i,r,s,o){let a=he(n,e,i);return Of(n,e,t,a,r,s,o)}function bP(n,e,t){let i=$.Assign(n,e);return E.Keys(e).filter(s=>t.includes(s)).reduce((s,o)=>({...s,[o]:Hb(i,o,e[o])}),{})}function MP(n,e,t){let i=$.Assign(n,e);return E.Keys(e).filter(s=>!t.includes(s)).reduce((s,o)=>({...s,[o]:he(i,Ct([],[]),e[o])}),{})}function SP(n,e,t){let i=kb(e),r=bP(n,e,i),s=MP(n,e,i),o={...r,...s};return $.Update(o,{},t)}function yp(n,e,t,i){return SP(n,t,i)}function qu(n,e={}){return Ue("NonNullable",[n],e)}function uS(n,e={}){return Nf(n,e)}function TP(n){let e=ct([Qo(),oa()]);return Uc(n,e,{})}function Nf(n,e){return rt([n])?$.Update(TP(n),{},e):qu(n,e)}function pS(n,e,t,i){let r=he(n,e,t);return Nf(r,i)}function ju(n,e,t={}){return Ue("Omit",[n,e],t)}function hS(n,e,t={}){let i=E.IsArray(e)?da(e):e;return Ff(n,i,t)}function _p(n){let e=fa(n);return Tt(e)?e.properties:vn()}function wP(n,e){return E.Keys(n).reduce((i,r)=>e.includes(r)?i:{...i,[r]:n[r]},{})}function dS(n,e){let t=_p(n),i=ga(e),r=wP(t,i);return Ye(r)}function Ff(n,e,t){return rt([n,e])?$.Update(dS(n,e),{},t):ju(n,e,t)}function fS(n,e,t,i,r){let s=he(n,e,t),o=he(n,e,i);return Ff(s,o,r)}function Xu(n,e={}){return Ue("Parameters",[n],e)}function mS(n,e={}){return Uf(n,e)}function EP(n){let e=En(n)?n.parameters:[],t=Hs({},Ct([],[]),e);return mn(t)}function Uf(n,e){return rt([n])?$.Update(EP(n),{},e):Xu(n,e)}function gS(n,e,t,i){let r=he(n,e,t);return Uf(r,i)}function Ku(n,e={}){return Ue("Partial",[n],e)}function xS(n,e={}){return kf(n,e)}function yS(n,e){let t=Lr(n,e),i=Dr(t);return Er($.Assign(n,{[e]:i}),e)}function _S(n,e,t){let i=sr(n,e,t);return Dr(i)}function vS(n){let e=nn(n);return Dr(e)}function bS(n){let e=n.map(t=>Dr(t));return ct(e)}function MS(n){let e=E.Keys(n).reduce((i,r)=>({...i,[r]:du(n[r])}),{});return Ye(e)}function Dr(n){return Gn(n)?yS(n.$defs,n.$ref):en(n)?_S(n.if,n.then,n.else):mt(n)?vS(n.allOf):Fe(n)?bS(n.anyOf):Tt(n)?MS(n.properties):Ye({})}function kf(n,e){return rt([n])?$.Update(Dr(n),{},e):Ku(n,e)}function SS(n,e,t,i){let r=he(n,e,t);return kf(r,i)}function Yu(n,e,t={}){return Ue("Pick",[n,e],t)}function TS(n,e,t={}){let i=E.IsArray(e)?da(e):e;return Bf(n,i,t)}function AP(n,e){return E.Keys(n).reduce((i,r)=>e.includes(r)?$.Assign(i,{[r]:n[r]}):i,{})}function wS(n,e){let t=_p(n),i=ga(e),r=AP(t,i);return Ye(r)}function Bf(n,e,t){return rt([n,e])?$.Update(wS(n,e),{},t):Yu(n,e,t)}function ES(n,e,t,i,r){let s=he(n,e,t),o=he(n,e,i);return Bf(s,o,r)}function Zu(n,e={}){return Ue("ReadonlyObject",[n],e)}function zf(n,e={}){return Gf(n,e)}var AS=zf;function IS(n){return Jo(Oi(n))}function RS(n,e){let t=Lr(n,e),i=Or(t);return Er($.Assign(n,{[e]:i}),e)}function CS(n,e,t){let i=sr(n,e,t);return Or(i)}function PS(n){let e=nn(n);return Or(e)}function LS(n){let e=E.Keys(n).reduce((i,r)=>({...i,[r]:_u(n[r])}),{});return Ye(e)}function DS(n){return Jo(mn(n))}function OS(n){let e=n.map(t=>Or(t));return ct(e)}function Or(n){return jt(n)?IS(n.items):Gn(n)?RS(n.$defs,n.$ref):en(n)?CS(n.if,n.then,n.else):mt(n)?PS(n.allOf):Tt(n)?LS(n.properties):Ut(n)?DS(n.items):Fe(n)?OS(n.anyOf):n}function Gf(n,e){return rt([n])?$.Update(Or(n),{},e):Zu(n)}function NS(n,e,t,i){let r=he(n,e,t);return Gf(r,i)}function FS(n,e,t,i){return e.visited.includes(i)?t:i in n?he(n,Ct(e.callstack,[...e.visited,i]),n[i]):t}function US(n,e){let t=Lr(n,e),i=Nr(t);return Er($.Assign(n,{[e]:i}),e)}function kS(n,e,t){let i=sr(n,e,t);return Nr(i)}function BS(n){let e=nn(n);return Nr(e)}function zS(n){let e=n.map(t=>Nr(t));return ct(e)}function q_(n,e={}){return Ue("RemoveOptional",[n],e)}function GS(n,e={}){return ho(n,e)}function HS(n){let e=E.Keys(n).reduce((i,r)=>({...i,[r]:GS(n[r])}),{});return Ye(e)}function Nr(n){return Gn(n)?US(n.$defs,n.$ref):en(n)?kS(n.if,n.then,n.else):mt(n)?BS(n.allOf):Fe(n)?zS(n.anyOf):Tt(n)?HS(n.properties):Ye({})}function Ju(n,e={}){return Ue("Required",[n],e)}function VS(n,e={}){return Hf(n,e)}function Hf(n,e){return rt([n])?$.Update(Nr(n),{},e):Ju(n,e)}function $S(n,e,t,i){let r=he(n,e,t);return Hf(r,i)}function Qu(n,e={}){return Ue("ReturnType",[n],e)}function WS(n,e={}){return Vf(n,e)}function IP(n){return En(n)?n.returnType:Pt()}function Vf(n,e){return rt([n])?$.Update(IP(n),{},e):Qu(n,e)}function qS(n,e,t,i={}){let r=he(n,e,t);return Vf(r,i)}function ep(n,e){return Ue("With",[n,e],{})}function jS(n,e){return $f(n,e)}function $f(n,e){return rt([n])?$.Update(n,{},e):ep(n,e)}function XS(n,e,t,i){let r=he(n,e,t);return $f(r,i)}function RP(n){return ks(n)?Ut(n.items)?Wf(n.items.items):ln(n.items)?[n]:dn(n.items)?[n]:[Pt()]:[n]}function Wf(n){return n.reduce((t,i)=>[...t,...RP(i)],[])}function Ct(n,e){return{callstack:n,visited:e}}function rt(n){return E.ShiftLeft(n,(e,t)=>dn(e)?!1:rt(t),()=>!0)}function Lc(n,e,t){return E.Keys(t).reduce((i,r)=>({...i,[r]:he(n,e,t[r])}),{})}function Hs(n,e,t){let i=Si(n,e,t);return Wf(i)}function Si(n,e,t){return t.map(i=>he(n,e,i))}function CP(n,e){let t=Pn(n)?Mr(e,{}):e,i=os(n)?br(t,{}):t;return lo(n)?zc(i,{}):i}function PP(n,e,t,i,r){return E.IsEqual(t,"AddImmutable")?KS(n,e,i[0],r):E.IsEqual(t,"RemoveImmutable")?iM(n,e,i[0],r):E.IsEqual(t,"AddReadonly")?Gx(n,e,i[0],r):E.IsEqual(t,"RemoveReadonly")?I0(n,e,i[0],r):E.IsEqual(t,"AddOptional")?Hx(n,e,i[0],r):E.IsEqual(t,"RemoveOptional")?A0(n,e,i[0],r):E.IsEqual(t,"Capitalize")?hM(n,e,i[0],r):E.IsEqual(t,"Conditional")?xM(n,e,i[0],i[1],i[2],i[3],r):E.IsEqual(t,"ConstructorParameters")?_M(n,e,i[0],r):E.IsEqual(t,"Evaluate")?Wb(n,e,i[0],r):E.IsEqual(t,"Exclude")?bM(n,e,i[0],i[1],r):E.IsEqual(t,"Extract")?wM(n,e,i[0],i[1],r):E.IsEqual(t,"Index")?KM(n,e,i[0],i[1],r):E.IsEqual(t,"InstanceType")?ZM(n,e,i[0],r):E.IsEqual(t,"Interface")?Ob(n,e,i[0],i[1],r):E.IsEqual(t,"KeyOf")?sS(n,e,i[0],r):E.IsEqual(t,"Lowercase")?dM(n,e,i[0],r):E.IsEqual(t,"Mapped")?lS(n,e,i[0],i[1],i[2],i[3],r):E.IsEqual(t,"Module")?yp(n,e,i[0],r):E.IsEqual(t,"NonNullable")?pS(n,e,i[0],r):E.IsEqual(t,"Pick")?ES(n,e,i[0],i[1],r):E.IsEqual(t,"Parameters")?gS(n,e,i[0],r):E.IsEqual(t,"Partial")?SS(n,e,i[0],r):E.IsEqual(t,"Omit")?fS(n,e,i[0],i[1],r):E.IsEqual(t,"ReadonlyObject")?NS(n,e,i[0],r):E.IsEqual(t,"Record")?W0(n,e,i[0],i[1],r):E.IsEqual(t,"Required")?$S(n,e,i[0],r):E.IsEqual(t,"ReturnType")?qS(n,e,i[0],r):E.IsEqual(t,"TemplateLiteral")?Jv(n,e,i[0],r):E.IsEqual(t,"Uncapitalize")?fM(n,e,i[0],r):E.IsEqual(t,"Uppercase")?mM(n,e,i[0],r):E.IsEqual(t,"With")?XS(n,e,i[0],i[1]):Ue(t,i,r)}function LP(n,e,t){let i=dn(t)?FS(n,e,t,t.$ref):jt(t)?Oi(he(n,e,t.items),hu(t)):cs(t)?gp(n,e,t.target,t.arguments):wn(t)?Sr(Si(n,e,t.parameters),he(n,e,t.instanceType),Vx(t)):En(t)?Tr(Si(n,e,t.parameters),he(n,e,t.returnType),$x(t)):en(t)?co(he(n,e,t.if),he(n,e,t.then),he(n,e,t.else),Yx(t)):mt(t)?pi(Si(n,e,t.allOf),t0(t)):Tt(t)?Ye(Lc(n,e,t.properties),Xx(t)):$n(t)?q0($i(t),he(n,e,ri(t))):ks(t)?fo(he(n,e,t.items)):Ut(t)?mn(Hs(n,e,t.items),w0(t)):Fe(t)?ct(Si(n,e,t.anyOf),f0(t)):t;return CP(t,i)}function he(n,e,t){return Ls(t)?PP(n,e,t.action,t.parameters,t.options):LP(n,e,t)}function qf(n,e){return he(n,Ct([],[]),e)}function zc(n,e){return $.Update(n,{"~immutable":!0},e)}function KS(n,e,t,i){let r=he(n,e,t);return zc(r,i)}function j_(n,e={}){return Ue("AddImmutable",[n],e)}function Jo(n,e={}){return zc(n,e)}function X_(n,e={}){return Ue("RemoveReadonly",[n],e)}function K_(n,e={}){return Ue("Evaluate",[n],e)}function YS(n,e={}){return _f(n,e)}function Y_(n,e={}){return Ue("Module",[n],e)}function ZS(n,e={}){return yp({},Ct([],[]),n,e)}function JS(...n){let[e,t,i]=Ar.Match(n,{2:(o,a)=>E.IsString(o)?[{},o,a]:[o,a,{}],3:(o,a,c)=>[o,a,c],1:o=>[{},o,{}]}),r=jv(t),s=E.IsArray(r)&&E.IsEqual(r.length,2)?he(e,Ct([],[]),r[0]):Pt();return $.Update(s,{},i)}var W={};Xo(W,{Any:()=>Zo,Array:()=>Oi,BigInt:()=>mc,Boolean:()=>vu,Call:()=>tM,Capitalize:()=>cM,Codec:()=>yu,Conditional:()=>gM,Constructor:()=>Sr,ConstructorParameters:()=>yM,Cyclic:()=>Er,Decode:()=>r0,DecodeBuilder:()=>fc,Dependent:()=>co,Encode:()=>s0,EncodeBuilder:()=>dc,Enum:()=>e0,Evaluate:()=>YS,Exclude:()=>vM,Extends:()=>Vn,ExtendsResult:()=>Ze,Extract:()=>MM,Function:()=>Tr,Generic:()=>Ds,Identifier:()=>gc,Immutable:()=>o0,Index:()=>EM,Infer:()=>hc,InstanceType:()=>YM,Instantiate:()=>qf,Integer:()=>uo,Interface:()=>Nb,Intersect:()=>pi,IsAny:()=>Zt,IsArray:()=>jt,IsBigInt:()=>Rr,IsBoolean:()=>Gi,IsCall:()=>cs,IsCodec:()=>xu,IsConstructor:()=>wn,IsCyclic:()=>Gn,IsDependent:()=>en,IsEnum:()=>Hn,IsEnumValue:()=>Qx,IsFunction:()=>En,IsGeneric:()=>Yo,IsIdentifier:()=>u0,IsImmutable:()=>lo,IsInfer:()=>ln,IsInteger:()=>ti,IsIntersect:()=>mt,IsKind:()=>De,IsLiteral:()=>Et,IsNever:()=>ir,IsNull:()=>ea,IsNumber:()=>fn,IsObject:()=>Tt,IsOptional:()=>Pn,IsParameter:()=>d0,IsReadonly:()=>os,IsRecord:()=>$n,IsRef:()=>dn,IsRefine:()=>Wd,IsRest:()=>ks,IsSchema:()=>_n,IsString:()=>ni,IsSymbol:()=>Os,IsTemplateLiteral:()=>tn,IsThis:()=>Ou,IsTuple:()=>Ut,IsUndefined:()=>aa,IsUnion:()=>Fe,IsUnknown:()=>cn,IsUnsafe:()=>gu,IsVoid:()=>Cr,KeyOf:()=>JM,Literal:()=>gt,Lowercase:()=>lM,Mapped:()=>oS,Module:()=>ZS,Never:()=>Pt,NonNullable:()=>uS,Null:()=>Qo,Number:()=>Mi,Object:()=>Ye,Omit:()=>hS,Optional:()=>qx,Parameter:()=>po,Parameters:()=>mS,Partial:()=>xS,Pick:()=>TS,Readonly:()=>a0,ReadonlyObject:()=>zf,ReadonlyType:()=>AS,Record:()=>Pu,RecordKey:()=>sa,RecordPattern:()=>$i,RecordValue:()=>ri,Ref:()=>ss,Refine:()=>c0,Required:()=>VS,Rest:()=>fo,ReturnType:()=>WS,Script:()=>JS,String:()=>Hi,Symbol:()=>ta,TemplateLiteral:()=>eb,This:()=>Du,Tuple:()=>mn,Uncapitalize:()=>uM,Undefined:()=>oa,Union:()=>ct,Unknown:()=>Ln,Unsafe:()=>Kx,Uppercase:()=>pM,Void:()=>Nu,With:()=>jS});var jf=6e4,Xf=W.Object({cameraPosition:W.Array(W.Number(),{minItems:3,maxItems:3}),cameraTarget:W.Array(W.Number(),{minItems:3,maxItems:3}),boundingBox:W.Optional(W.Object({min:W.Array(W.Number(),{minItems:3,maxItems:3}),max:W.Array(W.Number(),{minItems:3,maxItems:3})})),vertexCount:W.Optional(W.Integer({minimum:0})),triangleCount:W.Optional(W.Integer({minimum:0})),materialColors:W.Optional(W.Array(W.Object({name:W.String(),hex:W.String()}),{maxItems:64}))}),QS=W.Object({kind:W.Union([W.Literal("transform"),W.Literal("color"),W.Literal("wireframe"),W.Literal("capture")]),position:W.Optional(W.Array(W.Number(),{minItems:3,maxItems:3})),rotation:W.Optional(W.Array(W.Number(),{minItems:3,maxItems:3})),scale:W.Optional(W.Array(W.Number(),{minItems:3,maxItems:3})),hex:W.Optional(W.String({pattern:"^#[0-9a-fA-F]{6}$"})),wireframe:W.Optional(W.Boolean()),mesh:W.Optional(W.String({maxLength:120}))},{additionalProperties:!1}),eT=W.Object({savedAt:W.String({maxLength:40}),fileName:W.String({maxLength:200}),format:W.String({maxLength:32}),cameraPosition:W.Array(W.Number(),{minItems:3,maxItems:3}),cameraTarget:W.Array(W.Number(),{minItems:3,maxItems:3}),selectionName:W.Optional(W.String({maxLength:200})),hiddenNames:W.Optional(W.Array(W.String({maxLength:200}),{maxItems:512}))}),DP=W.Object({id:W.String(),name:W.String(),format:W.String(),sizeBytes:W.Number(),openedAt:W.String(),stored:W.Boolean(),snapshots:W.Integer(),filePath:W.Optional(W.String())}),Kf=zd({pluginId:"model3d",operations:{"models.list":{kind:"query",description:"List 3D models known to this OpenClaw installation: ones opened in the 3D Viewer panel or uploaded to the server. Returns id, name, format, size, whether the file bytes are stored server-side, and snapshot count.",input:W.Object({},{additionalProperties:!1}),output:W.Object({models:W.Array(DP)}),tool:{name:"model3d_list",label:"List 3D models"}},"model.latest":{kind:"query",description:"Get the most recent viewer snapshot of a 3D model: the absolute file path of the rendered PNG plus camera and mesh metadata. To see the model as the user framed it, open the image at snapshotPath with your image/vision tool, then comment using the metadata (camera angle, bounding box, vertex count).",input:W.Object({modelId:W.Optional(W.String({maxLength:128}))}),output:W.Object({found:W.Boolean(),modelId:W.Optional(W.String()),snapshotPath:W.Optional(W.String()),metadata:W.Optional(Xf),message:W.Optional(W.String())}),tool:{name:"model3d_view",label:"View latest 3D model snapshot"}},"model.register":{kind:"action",description:"Register a 3D model opened in the viewer with metadata only (bytes stay on the client machine). Use from the viewer panel; not for agents.",input:W.Object({name:W.String({maxLength:200}),format:W.String({maxLength:32}),sizeBytes:W.Number({minimum:0})}),output:W.Object({ok:W.Boolean(),modelId:W.String()})},"model.upload":{kind:"action",description:"Store 3D model file bytes in this installation's state so the model can be reopened from any device. Capped by maxUploadMiB config. Large files arrive in base64 chunks (uploadId/chunkIndex/chunkCount) because the gateway caps session-action payloads; the final chunk completes the upload.",input:W.Object({name:W.String({maxLength:200}),format:W.String({maxLength:32}),sizeBytes:W.Number({minimum:0}),dataBase64:W.String({maxLength:jf}),uploadId:W.Optional(W.String({maxLength:64})),chunkIndex:W.Optional(W.Integer({minimum:0,maximum:511})),chunkCount:W.Optional(W.Integer({minimum:1,maximum:512}))}),output:W.Object({ok:W.Boolean(),modelId:W.String(),stored:W.Boolean(),error:W.Optional(W.String())})},"model.snapshot.submit":{kind:"action",description:"Store a rendered PNG snapshot plus camera/mesh metadata from the 3D Viewer panel so the agent can look at the model at the angle the user framed. Large PNGs arrive in base64 chunks (uploadId/chunkIndex/chunkCount) because the gateway caps session-action payloads; the final chunk completes the snapshot.",input:W.Object({name:W.String({maxLength:200}),format:W.String({maxLength:32}),pngBase64:W.String({maxLength:jf}),metadata:Xf,uploadId:W.Optional(W.String({maxLength:64})),chunkIndex:W.Optional(W.Integer({minimum:0,maximum:511})),chunkCount:W.Optional(W.Integer({minimum:1,maximum:512}))}),output:W.Object({ok:W.Boolean(),modelId:W.String(),snapshotPath:W.String(),error:W.Optional(W.String())})},"model.panel.save":{kind:"action",description:"Internal: the 3D Viewer panel stores its session state (camera, target, selection, hidden objects, file name/format) per model so a closed page can reopen the same model with the same view on any device.",input:W.Object({modelId:W.String({maxLength:128}),state:eT}),output:W.Object({ok:W.Boolean(),modelId:W.String()})},"model.panel.last":{kind:"query",description:"Internal: return the most recently saved viewer session state (model id + camera/selection state), or found:false when no panel session was saved yet.",input:W.Object({},{additionalProperties:!1}),output:W.Object({found:W.Boolean(),modelId:W.Optional(W.String()),state:W.Optional(eT),message:W.Optional(W.String())})},"model.fetch":{kind:"action",description:"Internal: stream one base64 chunk of a model's server-stored bytes (chunkIndex based) so the viewer panel can reopen a stored model from any device.",input:W.Object({modelId:W.String({maxLength:128}),chunkIndex:W.Integer({minimum:0,maximum:1023})}),output:W.Object({ok:W.Boolean(),modelId:W.String(),dataBase64:W.String({maxLength:jf}),chunkCount:W.Integer({minimum:0}),done:W.Boolean(),error:W.Optional(W.String())})},"model.capture":{kind:"action",description:"Trigger the open 3D Viewer panel to render its current camera view and return the snapshot path plus camera/mesh metadata, without the user clicking 'Send view to chat'. Queues a capture command the panel polls; waits up to 15 s for the panel to submit the snapshot. Fails with a message when no panel is open on this installation.",input:W.Object({modelId:W.Optional(W.String({maxLength:128}))}),output:W.Object({ok:W.Boolean(),modelId:W.Optional(W.String()),snapshotPath:W.Optional(W.String()),metadata:W.Optional(Xf),message:W.Optional(W.String())}),tool:{name:"model3d_capture",label:"Capture the viewer's current view"}},"model.remove":{kind:"action",description:"Remove a model entry and its stored snapshots and file bytes from the registry.",input:W.Object({modelId:W.String({maxLength:128})}),output:W.Object({ok:W.Boolean(),removed:W.Boolean()})},"model.edit":{kind:"action",description:"Apply live edits to a 3D model that is registered in the Model 3D Viewer. The user's open panel shows the changes within about a second, in the order you send them, and the user can undo them with Ctrl+Z. Edit kinds: transform (position/rotation/scale as 3-number arrays, applied to the selected mesh or the whole model), color (hex #rrggbb on materials), wireframe (boolean). Optional `mesh`: a substring of a mesh name to limit the scope. `modelId` optional; defaults to the most recently opened model.",input:W.Object({modelId:W.Optional(W.String({maxLength:128})),edits:W.Array(QS,{minItems:1,maxItems:32})}),output:W.Object({ok:W.Boolean(),modelId:W.String(),applied:W.Integer({minimum:0}),revision:W.Integer({minimum:0}),error:W.Optional(W.String())}),tool:{name:"model3d_edit",label:"Edit the 3D model live in the viewer panel"}},"model.sync":{kind:"action",description:"Internal: the viewer panel polls this to receive agent edit commands in order (journal cursor based). Not intended for agents.",input:W.Object({modelId:W.String({maxLength:128}),cursor:W.Integer({minimum:0})}),output:W.Object({ok:W.Boolean(),exists:W.Boolean(),revision:W.Integer({minimum:0}),firstIndex:W.Integer({minimum:0}),commands:W.Array(QS)})}},events:{}});var Qs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},eo={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},KT=0,km=1,YT=2;var Il=1,ZT=2,ja=3,jr=0,yi=1,Ii=2,Fo=0,Xa=1,Bm=2,zm=3,Gm=4,JT=5;var Uo=100,QT=101,ew=102,tw=103,nw=104,iw=200,rw=201,sw=202,ow=203,Hm=204,Vm=205,aw=206,cw=207,lw=208,uw=209,pw=210,hw=211,dw=212,fw=213,mw=214,th=0,nh=1,ih=2,La=3,rh=4,sh=5,oh=6,ah=7,Rl=0,gw=1,xw=2,Xr=0,$m=1,Wm=2,qm=3,jm=4,Xm=5,Km=6,Ym=7,Mm="attached",yw="detached",Zm=300,Es=301,to=302,ko=303,Cl=304,ur=1e3,mi=1001,Da=1002,Xt=1003,Ka=1004;var Pl=1005;var On=1006,Eh=1007;var Kr=1008;var Ri=1009,Jm=1010,Qm=1011,Ya=1012,Ah=1013,gr=1014,_i=1015,xr=1016,Ih=1017,Rh=1018,Bo=1020,eg=35902,tg=35899,ng=1021,ig=1022,Xi=1023,Br=1026,Yr=1027,Ch=1028,Ph=1029,no=1030,Lh=1031;var Dh=1033,Ll=33776,Dl=33777,Ol=33778,Nl=33779,Oh=35840,Nh=35841,Fh=35842,Uh=35843,kh=36196,Bh=37492,zh=37496,Gh=37488,Hh=37489,Fl=37490,Vh=37491,$h=37808,Wh=37809,qh=37810,jh=37811,Xh=37812,Kh=37813,Yh=37814,Zh=37815,Jh=37816,Qh=37817,ed=37818,td=37819,nd=37820,id=37821,rd=36492,sd=36494,od=36495,ad=36283,cd=36284,Ul=36285,ld=36286;var So=2300,To=2301,Qp=2302,Sm=2303,Tm=2400,wm=2401,Em=2402,_w=2500;var rg=0,kl=1,Za=2,vw=3200;var Ja=0,bw=1,As="",xt="srgb",gi="srgb-linear",el="linear",kt="srgb";var eh=7680;var Mw=519,Sw=512,Tw=513,ww=514,sg=515,Ew=516,Aw=517,og=518,ag=519,cg=35044;var lg="300 es",qi=2e3,Oa=2001;function OP(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var NP={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(NP.Float16Array=Float16Array);function FP(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Na(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Iw(){let n=Na("canvas");return n.style.display="block",n}var tT={},Fa=null;function tl(...n){let e="THREE."+n.shift();Fa?Fa("log",e,...n):console.log(e,...n)}function Rw(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function qe(...n){n=Rw(n);let e="THREE."+n.shift();if(Fa)Fa("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Je(...n){n=Rw(n);let e="THREE."+n.shift();if(Fa)Fa("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ji(...n){let e=n.join(" ");e in tT||(tT[e]=!0,qe(...n))}function Cw(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Pw={[th]:th,[ih]:oh,[rh]:rh,[La]:sh,[nh]:nh,[oh]:ih,[ah]:ah,[sh]:La},pr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},si=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],nT=1234567,Jc=Math.PI/180,wo=180/Math.PI;function Zr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(si[n&255]+si[n>>8&255]+si[n>>16&255]+si[n>>24&255]+"-"+si[e&255]+si[e>>8&255]+"-"+si[e>>16&15|64]+si[e>>24&255]+"-"+si[t&63|128]+si[t>>8&255]+"-"+si[t>>16&255]+si[t>>24&255]+si[i&255]+si[i>>8&255]+si[i>>16&255]+si[i>>24&255]).toLowerCase()}function lt(n,e,t){return Math.max(e,Math.min(t,n))}function ug(n,e){return(n%e+e)%e}function UP(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function kP(n,e,t){return n!==e?(t-n)/(e-n):0}function Qc(n,e,t){return(1-t)*n+t*e}function BP(n,e,t,i){return Qc(n,e,1-Math.exp(-t*i))}function zP(n,e=1){return e-Math.abs(ug(n,e*2)-e)}function GP(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function HP(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function VP(n,e){return n+Math.floor(Math.random()*(e-n+1))}function $P(n,e){return n+Math.random()*(e-n)}function WP(n){return n*(.5-Math.random())}function qP(n){n!==void 0&&(nT=n);let e=nT+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function jP(n){return n*Jc}function XP(n){return n*wo}function KP(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function YP(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Bl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function ZP(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),u=o((e+i)/2),p=s((e-i)/2),h=o((e-i)/2),d=s((i-e)/2),f=o((i-e)/2);switch(r){case"XYX":n.set(a*u,c*p,c*h,a*l);break;case"YZY":n.set(c*h,a*u,c*p,a*l);break;case"ZXZ":n.set(c*p,c*h,a*u,a*l);break;case"XZX":n.set(a*u,c*f,c*d,a*l);break;case"YXY":n.set(c*d,a*u,c*f,a*l);break;case"ZYZ":n.set(c*f,c*d,a*u,a*l);break;default:qe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ud(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function pg(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=ud(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function hg(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=ud(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var xn={DEG2RAD:Jc,RAD2DEG:wo,generateUUID:Zr,clamp:lt,euclideanModulo:ug,mapLinear:UP,inverseLerp:kP,lerp:Qc,damp:BP,pingpong:zP,smoothstep:GP,smootherstep:HP,randInt:VP,randFloat:$P,randFloatSpread:WP,seededRandom:qP,degToRad:jP,radToDeg:XP,isPowerOfTwo:KP,ceilPowerOfTwo:YP,floorPowerOfTwo:Bl,setQuaternionFromProperEuler:ZP,normalize:hg,denormalize:pg},ke=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],p=i[r+3],h=s[o+0],d=s[o+1],f=s[o+2],_=s[o+3];if(p!==_||c!==h||l!==d||u!==f){let g=c*h+l*d+u*f+p*_;g<0&&(h=-h,d=-d,f=-f,_=-_,g=-g);let x=1-a;if(g<.9995){let T=Math.acos(g),v=Math.sin(T);x=Math.sin(x*T)/v,a=Math.sin(a*T)/v,c=c*x+h*a,l=l*x+d*a,u=u*x+f*a,p=p*x+_*a}else{c=c*x+h*a,l=l*x+d*a,u=u*x+f*a,p=p*x+_*a;let T=1/Math.sqrt(c*c+l*l+u*u+p*p);c*=T,l*=T,u*=T,p*=T}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],p=s[o],h=s[o+1],d=s[o+2],f=s[o+3];return e[t]=a*f+u*p+c*d-l*h,e[t+1]=c*f+u*h+l*p-a*d,e[t+2]=l*f+u*d+a*h-c*p,e[t+3]=u*f-a*p-c*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),p=a(s/2),h=c(i/2),d=c(r/2),f=c(s/2);switch(o){case"XYZ":this._x=h*u*p+l*d*f,this._y=l*d*p-h*u*f,this._z=l*u*f+h*d*p,this._w=l*u*p-h*d*f;break;case"YXZ":this._x=h*u*p+l*d*f,this._y=l*d*p-h*u*f,this._z=l*u*f-h*d*p,this._w=l*u*p+h*d*f;break;case"ZXY":this._x=h*u*p-l*d*f,this._y=l*d*p+h*u*f,this._z=l*u*f+h*d*p,this._w=l*u*p-h*d*f;break;case"ZYX":this._x=h*u*p-l*d*f,this._y=l*d*p+h*u*f,this._z=l*u*f-h*d*p,this._w=l*u*p+h*d*f;break;case"YZX":this._x=h*u*p+l*d*f,this._y=l*d*p+h*u*f,this._z=l*u*f-h*d*p,this._w=l*u*p-h*d*f;break;case"XZY":this._x=h*u*p-l*d*f,this._y=l*d*p-h*u*f,this._z=l*u*f+h*d*p,this._w=l*u*p+h*d*f;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],p=t[10],h=i+a+p;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(i>a&&i>p){let d=2*Math.sqrt(1+i-a-p);this._w=(u-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>p){let d=2*Math.sqrt(1+a-i-p);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+p-i-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(iT.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(iT.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),u=2*(a*t-s*r),p=2*(s*i-o*t);return this.x=t+c*l+o*p-a*u,this.y=i+c*u+a*l-s*p,this.z=r+c*p+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Yf.copy(this).projectOnVector(e),this.sub(Yf)}reflect(e){return this.sub(Yf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yf=new F,iT=new wt,tt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],p=i[7],h=i[2],d=i[5],f=i[8],_=r[0],g=r[3],x=r[6],T=r[1],v=r[4],b=r[7],A=r[2],M=r[5],m=r[8];return s[0]=o*_+a*T+c*A,s[3]=o*g+a*v+c*M,s[6]=o*x+a*b+c*m,s[1]=l*_+u*T+p*A,s[4]=l*g+u*v+p*M,s[7]=l*x+u*b+p*m,s[2]=h*_+d*T+f*A,s[5]=h*g+d*v+f*M,s[8]=h*x+d*b+f*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],p=u*o-a*l,h=a*c-u*s,d=l*s-o*c,f=t*p+i*h+r*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/f;return e[0]=p*_,e[1]=(r*l-u*i)*_,e[2]=(a*i-r*o)*_,e[3]=h*_,e[4]=(u*t-r*c)*_,e[5]=(r*s-a*t)*_,e[6]=d*_,e[7]=(i*c-l*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return ji("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zf.makeScale(e,t)),this}rotate(e){return ji("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zf.makeRotation(-e)),this}translate(e,t){return ji("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Zf=new tt,rT=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sT=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function JP(){let n={enabled:!0,workingColorSpace:gi,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===kt&&(r.r=gs(r.r),r.g=gs(r.g),r.b=gs(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===kt&&(r.r=Pa(r.r),r.g=Pa(r.g),r.b=Pa(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===As?el:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[gi]:{primaries:e,whitePoint:i,transfer:el,toXYZ:rT,fromXYZ:sT,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xt},outputColorSpaceConfig:{drawingBufferColorSpace:xt}},[xt]:{primaries:e,whitePoint:i,transfer:kt,toXYZ:rT,fromXYZ:sT,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xt}}}),n}var et=JP();function gs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Pa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var xa,ch=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{xa===void 0&&(xa=Na("canvas")),xa.width=e.width,xa.height=e.height;let r=xa.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=xa}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Na("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=gs(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(gs(t[i]/255)*255):t[i]=gs(t[i]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},QP=0,Ua=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:QP++}),this.uuid=Zr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Jf(r[o].image)):s.push(Jf(r[o]))}else s=Jf(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Jf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ch.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}var eL=0,Qf=new F,In=class n extends pr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=mi,r=mi,s=On,o=Kr,a=Xi,c=Ri,l=n.DEFAULT_ANISOTROPY,u=As){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:eL++}),this.uuid=Zr(),this.name="",this.source=new Ua(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Qf).x}get height(){return this.source.getSize(Qf).y}get depth(){return this.source.getSize(Qf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Zm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ur:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case Da:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ur:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case Da:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=Zm;In.DEFAULT_ANISOTROPY=1;var dt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=lt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],u=c[4],p=c[8],h=c[1],d=c[5],f=c[9],_=c[2],g=c[6],x=c[10];if(Math.abs(u-h)<.01&&Math.abs(p-_)<.01&&Math.abs(f-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(p+_)<.1&&Math.abs(f+g)<.1&&Math.abs(l+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,b=(d+1)/2,A=(x+1)/2,M=(u+h)/4,m=(p+_)/4,S=(f+g)/4;return v>b&&v>A?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=M/i,s=m/i):b>A?b<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),i=M/r,s=S/r):A<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),i=m/s,r=S/s),this.set(i,r,s,t),this}let T=Math.sqrt((g-f)*(g-f)+(p-_)*(p-_)+(h-u)*(h-u));return Math.abs(T)<.001&&(T=1),this.x=(g-f)/T,this.y=(p-_)/T,this.z=(h-u)/T,this.w=Math.acos((l+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lh=class extends pr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new In({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:On,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ua(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bi=class extends lh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},nl=class extends In{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var uh=class extends In{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Le=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,o,a,c,l,u,p,h,d,f,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,u,p,h,d,f,_,g)}set(e,t,i,r,s,o,a,c,l,u,p,h,d,f,_,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=i,x[12]=r,x[1]=s,x[5]=o,x[9]=a,x[13]=c,x[2]=l,x[6]=u,x[10]=p,x[14]=h,x[3]=d,x[7]=f,x[11]=_,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/ya.setFromMatrixColumn(e,0).length(),s=1/ya.setFromMatrixColumn(e,1).length(),o=1/ya.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){let h=o*u,d=o*p,f=a*u,_=a*p;t[0]=c*u,t[4]=-c*p,t[8]=l,t[1]=d+f*l,t[5]=h-_*l,t[9]=-a*c,t[2]=_-h*l,t[6]=f+d*l,t[10]=o*c}else if(e.order==="YXZ"){let h=c*u,d=c*p,f=l*u,_=l*p;t[0]=h+_*a,t[4]=f*a-d,t[8]=o*l,t[1]=o*p,t[5]=o*u,t[9]=-a,t[2]=d*a-f,t[6]=_+h*a,t[10]=o*c}else if(e.order==="ZXY"){let h=c*u,d=c*p,f=l*u,_=l*p;t[0]=h-_*a,t[4]=-o*p,t[8]=f+d*a,t[1]=d+f*a,t[5]=o*u,t[9]=_-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let h=o*u,d=o*p,f=a*u,_=a*p;t[0]=c*u,t[4]=f*l-d,t[8]=h*l+_,t[1]=c*p,t[5]=_*l+h,t[9]=d*l-f,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let h=o*c,d=o*l,f=a*c,_=a*l;t[0]=c*u,t[4]=_-h*p,t[8]=f*p+d,t[1]=p,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*p+f,t[10]=h-_*p}else if(e.order==="XZY"){let h=o*c,d=o*l,f=a*c,_=a*l;t[0]=c*u,t[4]=-p,t[8]=l*u,t[1]=h*p+_,t[5]=o*u,t[9]=d*p-f,t[2]=f*p-d,t[6]=a*u,t[10]=_*p+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tL,e,nL)}lookAt(e,t,i){let r=this.elements;return Fi.subVectors(e,t),Fi.lengthSq()===0&&(Fi.z=1),Fi.normalize(),Vs.crossVectors(i,Fi),Vs.lengthSq()===0&&(Math.abs(i.z)===1?Fi.x+=1e-4:Fi.z+=1e-4,Fi.normalize(),Vs.crossVectors(i,Fi)),Vs.normalize(),vp.crossVectors(Fi,Vs),r[0]=Vs.x,r[4]=vp.x,r[8]=Fi.x,r[1]=Vs.y,r[5]=vp.y,r[9]=Fi.y,r[2]=Vs.z,r[6]=vp.z,r[10]=Fi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],p=i[5],h=i[9],d=i[13],f=i[2],_=i[6],g=i[10],x=i[14],T=i[3],v=i[7],b=i[11],A=i[15],M=r[0],m=r[4],S=r[8],D=r[12],P=r[1],N=r[5],B=r[9],U=r[13],z=r[2],q=r[6],Z=r[10],j=r[14],te=r[3],K=r[7],ae=r[11],de=r[15];return s[0]=o*M+a*P+c*z+l*te,s[4]=o*m+a*N+c*q+l*K,s[8]=o*S+a*B+c*Z+l*ae,s[12]=o*D+a*U+c*j+l*de,s[1]=u*M+p*P+h*z+d*te,s[5]=u*m+p*N+h*q+d*K,s[9]=u*S+p*B+h*Z+d*ae,s[13]=u*D+p*U+h*j+d*de,s[2]=f*M+_*P+g*z+x*te,s[6]=f*m+_*N+g*q+x*K,s[10]=f*S+_*B+g*Z+x*ae,s[14]=f*D+_*U+g*j+x*de,s[3]=T*M+v*P+b*z+A*te,s[7]=T*m+v*N+b*q+A*K,s[11]=T*S+v*B+b*Z+A*ae,s[15]=T*D+v*U+b*j+A*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],p=e[6],h=e[10],d=e[14],f=e[3],_=e[7],g=e[11],x=e[15],T=c*d-l*h,v=a*d-l*p,b=a*h-c*p,A=o*d-l*u,M=o*h-c*u,m=o*p-a*u;return t*(_*T-g*v+x*b)-i*(f*T-g*A+x*M)+r*(f*v-_*A+x*m)-s*(f*b-_*M+g*m)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-i*(s*u-a*c)+r*(s*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],p=e[9],h=e[10],d=e[11],f=e[12],_=e[13],g=e[14],x=e[15],T=t*a-i*o,v=t*c-r*o,b=t*l-s*o,A=i*c-r*a,M=i*l-s*a,m=r*l-s*c,S=u*_-p*f,D=u*g-h*f,P=u*x-d*f,N=p*g-h*_,B=p*x-d*_,U=h*x-d*g,z=T*U-v*B+b*N+A*P-M*D+m*S;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/z;return e[0]=(a*U-c*B+l*N)*q,e[1]=(r*B-i*U-s*N)*q,e[2]=(_*m-g*M+x*A)*q,e[3]=(h*M-p*m-d*A)*q,e[4]=(c*P-o*U-l*D)*q,e[5]=(t*U-r*P+s*D)*q,e[6]=(g*b-f*m-x*v)*q,e[7]=(u*m-h*b+d*v)*q,e[8]=(o*B-a*P+l*S)*q,e[9]=(i*P-t*B-s*S)*q,e[10]=(f*M-_*b+x*T)*q,e[11]=(p*b-u*M-d*T)*q,e[12]=(a*D-o*N-c*S)*q,e[13]=(t*N-i*D+r*S)*q,e[14]=(_*v-f*A-g*T)*q,e[15]=(u*A-p*v+h*T)*q,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,p=a+a,h=s*l,d=s*u,f=s*p,_=o*u,g=o*p,x=a*p,T=c*l,v=c*u,b=c*p,A=i.x,M=i.y,m=i.z;return r[0]=(1-(_+x))*A,r[1]=(d+b)*A,r[2]=(f-v)*A,r[3]=0,r[4]=(d-b)*M,r[5]=(1-(h+x))*M,r[6]=(g+T)*M,r[7]=0,r[8]=(f+v)*m,r[9]=(g-T)*m,r[10]=(1-(h+_))*m,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=ya.set(r[0],r[1],r[2]).length(),a=ya.set(r[4],r[5],r[6]).length(),c=ya.set(r[8],r[9],r[10]).length();s<0&&(o=-o),or.copy(this);let l=1/o,u=1/a,p=1/c;return or.elements[0]*=l,or.elements[1]*=l,or.elements[2]*=l,or.elements[4]*=u,or.elements[5]*=u,or.elements[6]*=u,or.elements[8]*=p,or.elements[9]*=p,or.elements[10]*=p,t.setFromRotationMatrix(or),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,r,s,o,a=qi,c=!1){let l=this.elements,u=2*s/(t-e),p=2*s/(i-r),h=(t+e)/(t-e),d=(i+r)/(i-r),f,_;if(c)f=s/(o-s),_=o*s/(o-s);else if(a===qi)f=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Oa)f=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=p,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=qi,c=!1){let l=this.elements,u=2/(t-e),p=2/(i-r),h=-(t+e)/(t-e),d=-(i+r)/(i-r),f,_;if(c)f=1/(o-s),_=o/(o-s);else if(a===qi)f=-2/(o-s),_=-(o+s)/(o-s);else if(a===Oa)f=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=p,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ya=new F,or=new Le,tL=new F(0,0,0),nL=new F(1,1,1),Vs=new F,vp=new F,Fi=new F,oT=new Le,aT=new wt,Mn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],p=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-lt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return oT.makeRotationFromQuaternion(e),this.setFromRotationMatrix(oT,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return aT.setFromEuler(this),this.setFromQuaternion(aT,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var ka=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},iL=0,cT=new F,_a=new wt,us=new Le,bp=new F,Gc=new F,rL=new F,sL=new wt,lT=new F(1,0,0),uT=new F(0,1,0),pT=new F(0,0,1),hT={type:"added"},oL={type:"removed"},va={type:"childadded",child:null},em={type:"childremoved",child:null},tm=!0,nm=!0,Ot=class n extends pr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:iL++}),this.uuid=Zr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new Mn,i=new wt,r=new F(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Le},normalMatrix:{value:new tt}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=tm,this.matrixWorldAutoUpdate=nm,this.matrixWorldNeedsUpdate=!1,this.layers=new ka,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _a.setFromAxisAngle(e,t),this.quaternion.multiply(_a),this}rotateOnWorldAxis(e,t){return _a.setFromAxisAngle(e,t),this.quaternion.premultiply(_a),this}rotateX(e){return this.rotateOnAxis(lT,e)}rotateY(e){return this.rotateOnAxis(uT,e)}rotateZ(e){return this.rotateOnAxis(pT,e)}translateOnAxis(e,t){return cT.copy(e).applyQuaternion(this.quaternion),this.position.add(cT.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(lT,e)}translateY(e){return this.translateOnAxis(uT,e)}translateZ(e){return this.translateOnAxis(pT,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(us.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?bp.copy(e):bp.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Gc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?us.lookAt(Gc,bp,this.up):us.lookAt(bp,Gc,this.up),this.quaternion.setFromRotationMatrix(us),r&&(us.extractRotation(r.matrixWorld),_a.setFromRotationMatrix(us),this.quaternion.premultiply(_a.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hT),va.child=e,this.dispatchEvent(va),va.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(oL),em.child=e,this.dispatchEvent(em),em.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),us.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),us.multiply(e.parent.matrixWorld)),e.applyMatrix4(us),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hT),va.child=e,this.dispatchEvent(va),va.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gc,e,rL),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gc,sL,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let p=c[l];s(e.shapes,p)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),p=o(e.shapes),h=o(e.skeletons),d=o(e.animations),f=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),p.length>0&&(i.shapes=p),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),f.length>0&&(i.nodes=f)}return i.object=r,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ji('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tm}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ji('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tm=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ji('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nm}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ji('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),nm=e}};Ot.DEFAULT_UP=new F(0,1,0);var Wn=class extends Ot{constructor(){super(),this.isGroup=!0,this.type="Group"}},aL={type:"move"},Ba=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,i),x=this._getHandJoint(l,_);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let u=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],h=u.position.distanceTo(p.position),d=.02,f=.005;l.inputState.pinching&&h>d+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(aL)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Wn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Lw={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ar={h:0,s:0,l:0},yo={h:0,s:0,l:0};function im(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Pe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=et.workingColorSpace){return this.r=e,this.g=t,this.b=i,et.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=et.workingColorSpace){if(e=ug(e,1),t=lt(t,0,1),i=lt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=im(o,s,e+1/3),this.g=im(o,s,e),this.b=im(o,s,e-1/3)}return et.colorSpaceToWorking(this,r),this}setStyle(e,t=xt){function i(s){s!==void 0&&parseFloat(s)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){let i=Lw[e.toLowerCase()];return i!==void 0?this.setHex(i,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=gs(e.r),this.g=gs(e.g),this.b=gs(e.b),this}copyLinearToSRGB(e){return this.r=Pa(e.r),this.g=Pa(e.g),this.b=Pa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return et.workingToColorSpace(oi.copy(this),e),Math.round(lt(oi.r*255,0,255))*65536+Math.round(lt(oi.g*255,0,255))*256+Math.round(lt(oi.b*255,0,255))}getHexString(e=xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(oi.copy(this),t);let i=oi.r,r=oi.g,s=oi.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let p=o-a;switch(l=u<=.5?p/(o+a):p/(2-o-a),o){case i:c=(r-s)/p+(r<s?6:0);break;case r:c=(s-i)/p+2;break;case s:c=(i-r)/p+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(oi.copy(this),t),e.r=oi.r,e.g=oi.g,e.b=oi.b,e}getStyle(e=xt){et.workingToColorSpace(oi.copy(this),e);let t=oi.r,i=oi.g,r=oi.b;return e!==xt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(ar),this.setHSL(ar.h+e,ar.s+t,ar.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ar),e.getHSL(yo),ar.s===0&&(ar.h=yo.h),yo.s===0&&(yo.h=ar.h);let i=Qc(ar.h,yo.h,t),r=Qc(ar.s,yo.s,t),s=Qc(ar.l,yo.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},oi=new Pe;Pe.NAMES=Lw;var il=class extends Ot{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},cr=new F,ps=new F,rm=new F,hs=new F,ba=new F,Ma=new F,dT=new F,sm=new F,om=new F,am=new F,cm=new dt,lm=new dt,um=new dt,rl=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),cr.subVectors(e,t),r.cross(cr);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){cr.subVectors(r,t),ps.subVectors(i,t),rm.subVectors(e,t);let o=cr.dot(cr),a=cr.dot(ps),c=cr.dot(rm),l=ps.dot(ps),u=ps.dot(rm),p=o*l-a*a;if(p===0)return s.set(0,0,0),null;let h=1/p,d=(l*c-a*u)*h,f=(o*u-a*c)*h;return s.set(1-d-f,f,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,hs)===null?!1:hs.x>=0&&hs.y>=0&&hs.x+hs.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,hs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,hs.x),c.addScaledVector(o,hs.y),c.addScaledVector(a,hs.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return cm.setScalar(0),lm.setScalar(0),um.setScalar(0),cm.fromBufferAttribute(e,t),lm.fromBufferAttribute(e,i),um.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(cm,s.x),o.addScaledVector(lm,s.y),o.addScaledVector(um,s.z),o}static isFrontFacing(e,t,i,r){return cr.subVectors(i,t),ps.subVectors(e,t),cr.cross(ps).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return cr.subVectors(this.c,this.b),ps.subVectors(this.a,this.b),cr.cross(ps).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;ba.subVectors(r,i),Ma.subVectors(s,i),sm.subVectors(e,i);let c=ba.dot(sm),l=Ma.dot(sm);if(c<=0&&l<=0)return t.copy(i);om.subVectors(e,r);let u=ba.dot(om),p=Ma.dot(om);if(u>=0&&p<=u)return t.copy(r);let h=c*p-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(i).addScaledVector(ba,o);am.subVectors(e,s);let d=ba.dot(am),f=Ma.dot(am);if(f>=0&&d<=f)return t.copy(s);let _=d*l-c*f;if(_<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(i).addScaledVector(Ma,a);let g=u*f-d*p;if(g<=0&&p-u>=0&&d-f>=0)return dT.subVectors(s,r),a=(p-u)/(p-u+(d-f)),t.copy(r).addScaledVector(dT,a);let x=1/(g+_+h);return o=_*x,a=h*x,t.copy(i).addScaledVector(ba,o).addScaledVector(Ma,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(lr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(lr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=lr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,lr):lr.fromBufferAttribute(s,o),lr.applyMatrix4(e.matrixWorld),this.expandByPoint(lr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mp.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Mp.copy(i.boundingBox)),Mp.applyMatrix4(e.matrixWorld),this.union(Mp)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,lr),lr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Hc),Sp.subVectors(this.max,Hc),Sa.subVectors(e.a,Hc),Ta.subVectors(e.b,Hc),wa.subVectors(e.c,Hc),!pm(cL,Sa,Ta,wa,Sp)))return!1;$s.subVectors(Ta,Sa),Ws.subVectors(wa,Ta),_o.subVectors(Sa,wa);let t=[0,-$s.z,$s.y,0,-Ws.z,Ws.y,0,-_o.z,_o.y,$s.z,0,-$s.x,Ws.z,0,-Ws.x,_o.z,0,-_o.x,-$s.y,$s.x,0,-Ws.y,Ws.x,0,-_o.y,_o.x,0];return pm(t,Sa,Ta,wa,Sp)?(Tp.crossVectors($s,Ws),t=[Tp.x,Tp.y,Tp.z],pm(t,Sa,Ta,wa,Sp)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,lr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(lr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ds[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ds[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ds[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ds[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ds[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ds[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ds[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ds[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ds),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ds=[new F,new F,new F,new F,new F,new F,new F,new F],lr=new F,Mp=new qn,Sa=new F,Ta=new F,wa=new F,$s=new F,Ws=new F,_o=new F,Hc=new F,Sp=new F,Tp=new F,vo=new F,cL=[1,0,0,0,1,0,0,0,1];function pm(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){vo.fromArray(n,s);let a=r.x*Math.abs(vo.x)+r.y*Math.abs(vo.y)+r.z*Math.abs(vo.z),c=e.dot(vo),l=t.dot(vo),u=i.dot(vo);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var An=new F,wp=new ke,lL=0,Bt=class extends pr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:lL++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=cg,this.updateRanges=[],this.gpuType=_i,this.version=0,this._normalizationScale=e!==void 0?ud(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)wp.fromBufferAttribute(this,t),wp.applyMatrix3(e),this.setXY(t,wp.x,wp.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.applyMatrix3(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):pg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):hg(e,this.array)}},sl=class extends Bt{constructor(e,t,i){super(new Int8Array(e),t,i)}},ol=class extends Bt{constructor(e,t,i){super(new Uint8Array(e),t,i)}};var al=class extends Bt{constructor(e,t,i){super(new Int16Array(e),t,i)}},zr=class extends Bt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},cl=class extends Bt{constructor(e,t,i){super(new Int32Array(e),t,i)}},Xs=class extends Bt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ke=class extends Bt{constructor(e,t,i){super(new Float32Array(e),t,i)}},uL=new qn,Vc=new F,hm=new F,wi=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):uL.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vc.subVectors(e,this.center);let t=Vc.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Vc,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hm.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vc.copy(e.center).add(hm)),this.expandByPoint(Vc.copy(e.center).sub(hm))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},pL=0,Wi=new Le,dm=new Ot,Ea=new F,Ui=new qn,$c=new qn,Fr=new F,Ep=new F,Ap=new F,It=class n extends pr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pL++}),this.uuid=Zr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(OP(e)?Xs:zr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new tt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wi.makeRotationFromQuaternion(e),this.applyMatrix4(Wi),this}rotateX(e){return Wi.makeRotationX(e),this.applyMatrix4(Wi),this}rotateY(e){return Wi.makeRotationY(e),this.applyMatrix4(Wi),this}rotateZ(e){return Wi.makeRotationZ(e),this.applyMatrix4(Wi),this}translate(e,t,i){return Wi.makeTranslation(e,t,i),this.applyMatrix4(Wi),this}scale(e,t,i){return Wi.makeScale(e,t,i),this.applyMatrix4(Wi),this}lookAt(e){return dm.lookAt(e),dm.updateMatrix(),this.applyMatrix4(dm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ea).negate(),this.translate(Ea.x,Ea.y,Ea.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ke(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Ui.setFromBufferAttribute(s),this.morphTargetsRelative?(Ep.addVectors(this.boundingBox.min,Ui.min),Ap.addVectors(this.boundingBox.max,Ui.max),this.boundingBox.expandByPoint(Ep),this.boundingBox.expandByPoint(Ap)):(this.boundingBox.expandByPoint(Ui.min),this.boundingBox.expandByPoint(Ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(Ui.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];$c.setFromBufferAttribute(a),this.morphTargetsRelative?(Ep.addVectors(Ui.min,$c.min),Ap.addVectors(Ui.max,$c.max),Ui.expandByPoint(Ep),Ui.expandByPoint(Ap)):(Ui.expandByPoint($c.min),Ui.expandByPoint($c.max))}Ui.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Fr.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Fr));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Fr.fromBufferAttribute(a,l),c&&(Ea.fromBufferAttribute(e,l),Fr.add(Ea)),r=Math.max(r,i.distanceToSquared(Fr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Bt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let D=0;D<i.count;D++)a[D]=new F,c[D]=new F;let u=new F,p=new F,h=new F,d=new ke,f=new ke,_=new ke,g=new F,x=new F;function T(D,P,N){l[D]=l[P]=l[N]=1,u.fromBufferAttribute(i,D),p.fromBufferAttribute(i,P),h.fromBufferAttribute(i,N),d.fromBufferAttribute(s,D),f.fromBufferAttribute(s,P),_.fromBufferAttribute(s,N),p.sub(u),h.sub(u),f.sub(d),_.sub(d);let B=1/(f.x*_.y-_.x*f.y);isFinite(B)&&(g.copy(p).multiplyScalar(_.y).addScaledVector(h,-f.y).multiplyScalar(B),x.copy(h).multiplyScalar(f.x).addScaledVector(p,-_.x).multiplyScalar(B),a[D].add(g),a[P].add(g),a[N].add(g),c[D].add(x),c[P].add(x),c[N].add(x))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let D=0,P=v.length;D<P;++D){let N=v[D],B=N.start,U=N.count;for(let z=B,q=Math.min(e.count,B+U);z<q;z+=3)T(e.getX(z+0),e.getX(z+1),e.getX(z+2))}let b=new F,A=new F,M=new F,m=new F;function S(D){M.fromBufferAttribute(r,D),m.copy(M);let P=a[D];b.copy(P),b.sub(M.multiplyScalar(M.dot(P))).normalize(),b.lengthSq()===0&&(Math.abs(m.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(m,b).normalize()),A.crossVectors(m,P);let B=A.dot(c[D])<0?-1:1;o.setXYZW(D,b.x,b.y,b.z,B)}for(let D=0,P=i.count;D<P;++D)l[D]&&S(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let r=new F,s=new F,o=new F,a=new F,c=new F,l=new F,u=new F,p=new F;if(e)for(let h=0,d=e.count;h<d;h+=3){let f=e.getX(h+0),_=e.getX(h+1),g=e.getX(h+2);r.fromBufferAttribute(t,f),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),u.subVectors(o,s),p.subVectors(r,s),u.cross(p),a.fromBufferAttribute(i,f),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),a.add(u),c.add(u),l.add(u),i.setXYZ(f,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),p.subVectors(r,s),u.cross(p),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Fr.fromBufferAttribute(e,t),Fr.normalize(),e.setXYZ(t,Fr.x,Fr.y,Fr.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,p=a.normalized,h=new l.constructor(c.length*u),d=0,f=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*u;for(let x=0;x<u;x++)h[f++]=l[d++]}return new Bt(h,u,p)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,p=l.length;u<p;u++){let h=l[u],d=e(h,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let p=0,h=l.length;p<h;p++){let d=l[p];u.push(d.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],p=s[l];for(let h=0,d=p.length;h<d;h++)u.push(p[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let p=o[l];this.addGroup(p.start,p.count,p.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},za=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=cg,this.updateRanges=[],this.version=0,this.uuid=Zr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=fT(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=fT(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function fT(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Zr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var fi=new F,Ga=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?ud(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)fi.fromBufferAttribute(this,t),fi.applyMatrix4(e),this.setXYZ(t,fi.x,fi.y,fi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)fi.fromBufferAttribute(this,t),fi.applyNormalMatrix(e),this.setXYZ(t,fi.x,fi.y,fi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)fi.fromBufferAttribute(this,t),fi.transformDirection(e),this.setXYZ(t,fi.x,fi.y,fi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){tl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){tl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):pg(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):hg(e,this.data.array)}},fm=new F,hL=new F,dL=new tt,ki=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=fm.subVectors(i,t).cross(hL.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(fm),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||dL.getNormalMatrix(e),r=this.coplanarPoint(fm).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},fL=0,Nn=class extends pr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fL++}),this.uuid=Zr(),this.name="",this.type="Material",this.blending=Xa,this.side=jr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hm,this.blendDst=Vm,this.blendEquation=Uo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=La,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mw,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=eh,this.stencilZFail=eh,this.stencilZPass=eh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Pe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ki().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ke().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ke().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var fs=new F,mm=new F,Ip=new F,Rp=new F,Gr=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,fs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=fs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(fs.copy(this.origin).addScaledVector(this.direction,t),fs.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){mm.copy(e).add(t).multiplyScalar(.5),Ip.copy(t).sub(e).normalize(),Rp.copy(this.origin).sub(mm);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Ip),a=Rp.dot(this.direction),c=-Rp.dot(Ip),l=Rp.lengthSq(),u=Math.abs(1-o*o),p,h,d,f;if(u>0)if(p=o*c-a,h=o*a-c,f=s*u,p>=0)if(h>=-f)if(h<=f){let _=1/u;p*=_,h*=_,d=p*(p+o*h+2*a)+h*(o*p+h+2*c)+l}else h=s,p=Math.max(0,-(o*h+a)),d=-p*p+h*(h+2*c)+l;else h=-s,p=Math.max(0,-(o*h+a)),d=-p*p+h*(h+2*c)+l;else h<=-f?(p=Math.max(0,-(-o*s+a)),h=p>0?-s:Math.min(Math.max(-s,-c),s),d=-p*p+h*(h+2*c)+l):h<=f?(p=0,h=Math.min(Math.max(-s,-c),s),d=h*(h+2*c)+l):(p=Math.max(0,-(o*s+a)),h=p>0?s:Math.min(Math.max(-s,-c),s),d=-p*p+h*(h+2*c)+l);else h=o>0?-s:s,p=Math.max(0,-(o*h+a)),d=-p*p+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(mm).addScaledVector(Ip,h),d}intersectSphere(e,t){if(e.radius<0)return null;fs.subVectors(e.center,this.origin);let i=fs.dot(this.direction),r=fs.dot(fs)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),p>=0?(a=(e.min.z-h.z)*p,c=(e.max.z-h.z)*p):(a=(e.max.z-h.z)*p,c=(e.min.z-h.z)*p),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,fs)!==null}intersectTriangle(e,t,i,r,s){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,p=e.x-o.x,h=e.y-o.y,d=e.z-o.z,f=t.x-o.x,_=t.y-o.y,g=t.z-o.z,x=i.x-o.x,T=i.y-o.y,v=i.z-o.z,b=Math.abs(c),A=Math.abs(l),M=Math.abs(u),m,S,D,P,N,B,U,z,q,Z,j,te;if(b>=A&&b>=M?(D=c,B=p,q=f,te=x,c>=0?(m=l,S=u,P=h,N=d,U=_,z=g,Z=T,j=v):(m=u,S=l,P=d,N=h,U=g,z=_,Z=v,j=T)):A>=M?(D=l,B=h,q=_,te=T,l>=0?(m=u,S=c,P=d,N=p,U=g,z=f,Z=v,j=x):(m=c,S=u,P=p,N=d,U=f,z=g,Z=x,j=v)):(D=u,B=d,q=g,te=v,u>=0?(m=c,S=l,P=p,N=h,U=f,z=_,Z=x,j=T):(m=l,S=c,P=h,N=p,U=_,z=f,Z=T,j=x)),D===0)return null;let K=m/D,ae=S/D,de=1/D,Te=P-K*B,Ge=N-ae*B,ne=U-K*q,ye=z-ae*q,Se=Z-K*te,$e=j-ae*te,me=Se*ye-$e*ne,Ve=Te*$e-Ge*Se,Kt=ne*Ge-ye*Te;if(r){if(me<0||Ve<0||Kt<0)return null}else if((me<0||Ve<0||Kt<0)&&(me>0||Ve>0||Kt>0))return null;let Oe=me+Ve+Kt;if(Oe===0)return null;let at=de*(me*B+Ve*q+Kt*te);return(Oe>0?at<0:at>0)?null:this.at(at/Oe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zi=class extends Nn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Rl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},mT=new Le,bo=new Gr,Cp=new wi,gT=new F,Pp=new F,Lp=new F,Dp=new F,xT=new F,yT=new F,_T=new F,Op=new ke,Np=new ke,Fp=new ke,gm=new dt,Up=new dt,vT=new F,kp=new F,xe=class extends Ot{constructor(e=new It,t=new zi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,s=r.attributes[e],o=r.morphAttributes[e],a=r.morphTargetsRelative;i.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(o&&c){Up.setScalar(0);for(let l=0,u=o.length;l<u;l++){let p=c[l];p!==0&&(gm.fromBufferAttribute(o[l],t),a?Up.addScaledVector(gm,p):Up.addScaledVector(gm.sub(i),p))}i.add(Up)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Cp.copy(i.boundingSphere),Cp.applyMatrix4(s),bo.copy(e.ray).recast(e.near),!(Cp.containsPoint(bo.origin)===!1&&(bo.intersectSphere(Cp,gT)===null||bo.origin.distanceToSquared(gT)>(e.far-e.near)**2))&&(mT.copy(s).invert(),bo.copy(e.ray).applyMatrix4(mT),!(i.boundingBox!==null&&bo.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,bo)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,p=s.attributes.normal,h=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,_=h.length;f<_;f++){let g=h[f],x=o[g.materialIndex],T=Math.max(g.start,d.start),v=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let b=T,A=v;b<A;b+=3){let M=a.getX(b),m=a.getX(b+1),S=a.getX(b+2);r=Bp(this,x,e,i,l,u,p,M,m,S),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let f=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=f,x=_;g<x;g+=3){let T=a.getX(g),v=a.getX(g+1),b=a.getX(g+2);r=Bp(this,o,e,i,l,u,p,T,v,b),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let f=0,_=h.length;f<_;f++){let g=h[f],x=o[g.materialIndex],T=Math.max(g.start,d.start),v=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let b=T,A=v;b<A;b+=3){let M=b,m=b+1,S=b+2;r=Bp(this,x,e,i,l,u,p,M,m,S),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let f=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let g=f,x=_;g<x;g+=3){let T=g,v=g+1,b=g+2;r=Bp(this,o,e,i,l,u,p,T,v,b),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function mL(n,e,t,i,r,s,o,a){let c;if(e.side===yi?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===jr,a),c===null)return null;kp.copy(a),kp.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(kp);return l<t.near||l>t.far?null:{distance:l,point:kp.clone(),object:n}}function Bp(n,e,t,i,r,s,o,a,c,l){n.getVertexAttribute("position",a,Pp),n.getVertexAttribute("position",c,Lp),n.getVertexAttribute("position",l,Dp);let u=mL(n,e,t,i,Pp,Lp,Dp,vT);if(u){let p=new F;rl.getBarycoord(vT,Pp,Lp,Dp,p),r&&(n.getVertexAttribute("uv",a,Op),n.getVertexAttribute("uv",c,Np),n.getVertexAttribute("uv",l,Fp),u.uv=new ke().addScaledVector(Op,p.x).addScaledVector(Np,p.y).addScaledVector(Fp,p.z)),s&&(n.getVertexAttribute("uv1",a,Op),n.getVertexAttribute("uv1",c,Np),n.getVertexAttribute("uv1",l,Fp),u.uv1=new ke().addScaledVector(Op,p.x).addScaledVector(Np,p.y).addScaledVector(Fp,p.z)),o&&(n.getVertexAttribute("normal",a,xT),n.getVertexAttribute("normal",c,yT),n.getVertexAttribute("normal",l,_T),u.normal=new F().addScaledVector(xT,p.x).addScaledVector(yT,p.y).addScaledVector(_T,p.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new F,materialIndex:0};rl.getNormal(Pp,Lp,Dp,h.normal),u.face=h,u.barycoord=p}return u}var Wc=new dt,bT=new dt,MT=new dt,ST=new dt,qc=new dt,zp=new F,xm=new wi,TT=new Le,ym=new Gr,Eo=class extends xe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Mm,this.bindMatrix=new Le,this.bindMatrixInverse=new Le,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new qn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,zp),this.boundingBox.expandByPoint(zp)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new wi),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,zp),this.boundingSphere.expandByPoint(zp)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xm.copy(this.boundingSphere),xm.applyMatrix4(r),e.ray.intersectsSphere(xm)!==!1&&(TT.copy(r).invert(),ym.copy(e.ray).applyMatrix4(TT),!(this.boundingBox!==null&&ym.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ym)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(qc.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,qc),i.x=qc.x,i.y=qc.y,i.z=qc.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new dt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Mm?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===yw?this.bindMatrixInverse.copy(this.bindMatrix).invert():qe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;bT.fromBufferAttribute(r.attributes.skinIndex,e),MT.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Wc.copy(t),t.set(0,0,0,0)):(Wc.set(t.x,t.y,t.z,1),t.set(0,0,0)),Wc.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let o=MT.getComponent(s);if(o!==0){let a=bT.getComponent(s);ST.copy(Wc).applyMatrix4(i.boneInverses[a]).applyMatrix4(i.bones[a].matrixWorld),t.addScaledVector(ST,o)}}return t.isVector4&&(t.w=Wc.w),t.applyMatrix4(this.bindMatrixInverse)}},xs=class extends Ot{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ha=class extends In{constructor(e=null,t=1,i=1,r,s,o,a,c,l=Xt,u=Xt,p,h){super(null,o,a,c,l,u,r,s,p,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wT=new Le,gL=new Le,Ao=class n{constructor(e=[],t=[]){this.uuid=Zr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){qe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Le)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Le;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:gL;wT.multiplyMatrices(a,t[s]),wT.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Ha(t,e,e,Xi,_i);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let s=e.bones[i],o=t[s];o===void 0&&(qe("Skeleton: No bone found with UUID:",s),o=new xs),this.bones.push(o),this.boneInverses.push(new Le().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=i[r];e.boneInverses.push(a.toArray())}return e}},ys=class extends Bt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Aa=new Le,ET=new Le,Gp=[],AT=new qn,xL=new Le,jc=new xe,Xc=new wi,ll=class extends xe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ys(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,xL)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Aa),AT.copy(e.boundingBox).applyMatrix4(Aa),this.boundingBox.union(AT)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Aa),Xc.copy(e.boundingSphere).applyMatrix4(Aa),this.boundingSphere.union(Xc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(jc.geometry=this.geometry,jc.material=this.material,jc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xc.copy(this.boundingSphere),Xc.applyMatrix4(i),e.ray.intersectsSphere(Xc)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Aa),ET.multiplyMatrices(i,Aa),jc.matrixWorld=ET,jc.raycast(e,Gp);for(let o=0,a=Gp.length;o<a;o++){let c=Gp[o];c.instanceId=s,c.object=this,t.push(c)}Gp.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ys(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ha(new Float32Array(r*this.count),r,this.count,Ch,_i));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;return s[c]=a,s.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Mo=new wi,yL=new ke(.5,.5),Hp=new F,Ks=class{constructor(e=new ki,t=new ki,i=new ki,r=new ki,s=new ki,o=new ki){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=qi,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],p=s[5],h=s[6],d=s[7],f=s[8],_=s[9],g=s[10],x=s[11],T=s[12],v=s[13],b=s[14],A=s[15];if(r[0].setComponents(l-o,d-u,x-f,A-T).normalize(),r[1].setComponents(l+o,d+u,x+f,A+T).normalize(),r[2].setComponents(l+a,d+p,x+_,A+v).normalize(),r[3].setComponents(l-a,d-p,x-_,A-v).normalize(),i)r[4].setComponents(c,h,g,b).normalize(),r[5].setComponents(l-c,d-h,x-g,A-b).normalize();else if(r[4].setComponents(l-c,d-h,x-g,A-b).normalize(),t===qi)r[5].setComponents(l+c,d+h,x+g,A+b).normalize();else if(t===Oa)r[5].setComponents(c,h,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mo)}intersectsSprite(e){Mo.center.set(0,0,0);let t=yL.distanceTo(e.center);return Mo.radius=.7071067811865476+t,Mo.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mo)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Hp.x=r.normal.x>0?e.max.x:e.min.x,Hp.y=r.normal.y>0?e.max.y:e.min.y,Hp.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Hp)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},IT=new Le,ph=class n{constructor(){this.coordinateSystem=qi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];IT.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Ks),i[r].setFromProjectionMatrix(IT,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Ks),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var ai=class extends Nn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Pe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},hh=new F,dh=new F,RT=new Le,Kc=new Gr,Vp=new wi,_m=new F,CT=new F,jn=class extends Ot{constructor(e=new It,t=new ai){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)hh.fromBufferAttribute(t,r-1),dh.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=hh.distanceTo(dh);e.setAttribute("lineDistance",new Ke(i,1))}else qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Vp.copy(i.boundingSphere),Vp.applyMatrix4(r),Vp.radius+=s,e.ray.intersectsSphere(Vp)===!1)return;RT.copy(r).invert(),Kc.copy(e.ray).applyMatrix4(RT);let a=s/r.getMaxScaleOnAxis(),c=a*a,l=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let _=d,g=f-1;_<g;_+=l){let x=u.getX(_),T=u.getX(_+1),v=$p(this,e,Kc,c,x,T,_);v&&t.push(v)}if(this.isLineLoop){let _=u.getX(f-1),g=u.getX(d),x=$p(this,e,Kc,c,_,g,f-1);x&&t.push(x)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let _=d,g=f-1;_<g;_+=l){let x=$p(this,e,Kc,c,_,_+1,_);x&&t.push(x)}if(this.isLineLoop){let _=$p(this,e,Kc,c,f-1,d,f-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function $p(n,e,t,i,r,s,o){let a=n.geometry.attributes.position;if(hh.fromBufferAttribute(a,r),dh.fromBufferAttribute(a,s),t.distanceSqToSegment(hh,dh,_m,CT)>i)return;_m.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(_m);if(!(l<e.near||l>e.far))return{distance:l,point:CT.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var PT=new F,LT=new F,Hr=class extends jn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)PT.fromBufferAttribute(t,r),LT.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+PT.distanceTo(LT);e.setAttribute("lineDistance",new Ke(i,1))}else qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ul=class extends jn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},hr=class extends Nn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},DT=new Le,Am=new Gr,Wp=new wi,qp=new F,_s=class extends Ot{constructor(e=new It,t=new hr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wp.copy(i.boundingSphere),Wp.applyMatrix4(r),Wp.radius+=s,e.ray.intersectsSphere(Wp)===!1)return;DT.copy(r).invert(),Am.copy(e.ray).applyMatrix4(DT);let a=s/r.getMaxScaleOnAxis(),c=a*a,l=i.index,p=i.attributes.position;if(l!==null){let h=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let f=h,_=d;f<_;f++){let g=l.getX(f);qp.fromBufferAttribute(p,g),OT(qp,g,c,r,e,t,this)}}else{let h=Math.max(0,o.start),d=Math.min(p.count,o.start+o.count);for(let f=h,_=d;f<_;f++)qp.fromBufferAttribute(p,f),OT(qp,f,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function OT(n,e,t,i,r,s,o){let a=Am.distanceSqToPoint(n);if(a<t){let c=new F;Am.closestPointToPoint(n,c),c.applyMatrix4(i);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var pl=class extends In{constructor(e=[],t=Es,i,r,s,o,a,c,l,u){super(e,t,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var vs=class extends In{constructor(e,t,i=gr,r,s,o,a=Xt,c=Xt,l,u=Br,p=1){if(u!==Br&&u!==Yr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:p};super(h,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ua(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},hl=class extends vs{constructor(e,t=gr,i=Es,r,s,o=Xt,a=Xt,c,l=Br){let u={width:e,height:e,depth:1},p=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,c,l),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},dl=class extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},gn=class n extends It{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],p=[],h=0,d=0;f("z","y","x",-1,-1,i,t,e,o,s,0),f("z","y","x",1,-1,i,t,-e,o,s,1),f("x","z","y",1,1,e,i,t,r,o,2),f("x","z","y",1,-1,e,i,-t,r,o,3),f("x","y","z",1,-1,e,t,i,r,s,4),f("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(p,2));function f(_,g,x,T,v,b,A,M,m,S,D){let P=b/m,N=A/S,B=b/2,U=A/2,z=M/2,q=m+1,Z=S+1,j=0,te=0,K=new F;for(let ae=0;ae<Z;ae++){let de=ae*N-U;for(let Te=0;Te<q;Te++){let Ge=Te*P-B;K[_]=Ge*T,K[g]=de*v,K[x]=z,l.push(K.x,K.y,K.z),K[_]=0,K[g]=0,K[x]=M>0?1:-1,u.push(K.x,K.y,K.z),p.push(Te/m),p.push(1-ae/S),j+=1}}for(let ae=0;ae<S;ae++)for(let de=0;de<m;de++){let Te=h+de+q*ae,Ge=h+de+q*(ae+1),ne=h+(de+1)+q*(ae+1),ye=h+(de+1)+q*ae;c.push(Te,Ge,ye),c.push(Ge,ne,ye),te+=6}a.addGroup(d,te,D),d+=te,h+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Xn=class n extends It{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],p=[],h=[],d=[],f=0,_=[],g=i/2,x=0;T(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(d,2));function T(){let b=new F,A=new F,M=0,m=(t-e)/i;for(let S=0;S<=s;S++){let D=[],P=S/s,N=P*(t-e)+e;for(let B=0;B<=r;B++){let U=B/r,z=U*c+a,q=Math.sin(z),Z=Math.cos(z);A.x=N*q,A.y=-P*i+g,A.z=N*Z,p.push(A.x,A.y,A.z),b.set(q,m,Z).normalize(),h.push(b.x,b.y,b.z),d.push(U,1-P),D.push(f++)}_.push(D)}for(let S=0;S<r;S++)for(let D=0;D<s;D++){let P=_[D][S],N=_[D+1][S],B=_[D+1][S+1],U=_[D][S+1];(e>0||D!==0)&&(u.push(P,N,U),M+=3),(t>0||D!==s-1)&&(u.push(N,B,U),M+=3)}l.addGroup(x,M,0),x+=M}function v(b){let A=f,M=new ke,m=new F,S=0,D=b===!0?e:t,P=b===!0?1:-1;for(let B=1;B<=r;B++)p.push(0,g*P,0),h.push(0,P,0),d.push(.5,.5),f++;let N=f;for(let B=0;B<=r;B++){let z=B/r*c+a,q=Math.cos(z),Z=Math.sin(z);m.x=D*Z,m.y=g*P,m.z=D*q,p.push(m.x,m.y,m.z),h.push(0,P,0),M.x=q*.5+.5,M.y=Z*.5*P+.5,d.push(M.x,M.y),f++}for(let B=0;B<r;B++){let U=A+B,z=N+B;b===!0?u.push(z,z+1,U):u.push(z+1,z,U),S+=3}l.addGroup(x,S,b===!0?1:2),x+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var fh=class n extends It{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],o=[];a(r),l(i),u(),this.setAttribute("position",new Ke(s,3)),this.setAttribute("normal",new Ke(s.slice(),3)),this.setAttribute("uv",new Ke(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(T){let v=new F,b=new F,A=new F;for(let M=0;M<t.length;M+=3)d(t[M+0],v),d(t[M+1],b),d(t[M+2],A),c(v,b,A,T)}function c(T,v,b,A){let M=A+1,m=[];for(let S=0;S<=M;S++){m[S]=[];let D=T.clone().lerp(b,S/M),P=v.clone().lerp(b,S/M),N=M-S;for(let B=0;B<=N;B++)B===0&&S===M?m[S][B]=D:m[S][B]=D.clone().lerp(P,B/N)}for(let S=0;S<M;S++)for(let D=0;D<2*(M-S)-1;D++){let P=Math.floor(D/2);D%2===0?(h(m[S][P+1]),h(m[S+1][P]),h(m[S][P])):(h(m[S][P+1]),h(m[S+1][P+1]),h(m[S+1][P]))}}function l(T){let v=new F;for(let b=0;b<s.length;b+=3)v.x=s[b+0],v.y=s[b+1],v.z=s[b+2],v.normalize().multiplyScalar(T),s[b+0]=v.x,s[b+1]=v.y,s[b+2]=v.z}function u(){let T=new F;for(let v=0;v<s.length;v+=3){T.x=s[v+0],T.y=s[v+1],T.z=s[v+2];let b=g(T)/2/Math.PI+.5,A=x(T)/Math.PI+.5;o.push(b,1-A)}f(),p()}function p(){for(let T=0;T<o.length;T+=6){let v=o[T+0],b=o[T+2],A=o[T+4],M=Math.max(v,b,A),m=Math.min(v,b,A);M>.9&&m<.1&&(v<.2&&(o[T+0]+=1),b<.2&&(o[T+2]+=1),A<.2&&(o[T+4]+=1))}}function h(T){s.push(T.x,T.y,T.z)}function d(T,v){let b=T*3;v.x=e[b+0],v.y=e[b+1],v.z=e[b+2]}function f(){let T=new F,v=new F,b=new F,A=new F,M=new ke,m=new ke,S=new ke;for(let D=0,P=0;D<s.length;D+=9,P+=6){T.set(s[D+0],s[D+1],s[D+2]),v.set(s[D+3],s[D+4],s[D+5]),b.set(s[D+6],s[D+7],s[D+8]),M.set(o[P+0],o[P+1]),m.set(o[P+2],o[P+3]),S.set(o[P+4],o[P+5]),A.copy(T).add(v).add(b).divideScalar(3);let N=g(A);_(M,P+0,T,N),_(m,P+2,v,N),_(S,P+4,b,N)}}function _(T,v,b,A){A<0&&T.x===1&&(o[v]=T.x-1),b.x===0&&b.z===0&&(o[v]=A/2/Math.PI+.5)}function g(T){return Math.atan2(T.z,-T.x)}function x(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var fl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let u=i[r],h=i[r+1]-u,d=(o-u)/h;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new ke:new F);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new F,r=[],s=[],o=[],a=new F,c=new Le;for(let d=0;d<=e;d++){let f=d/e;r[d]=this.getTangentAt(f,new F)}s[0]=new F,o[0]=new F;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),p=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=l&&(l=u,i.set(1,0,0)),p<=l&&(l=p,i.set(0,1,0)),h<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(lt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,f))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(lt(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let f=1;f<=e;f++)s[f].applyMatrix4(c.makeRotationAxis(r[f],d*f)),o[f].crossVectors(r[f],s[f])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function _L(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=Dw(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(i&&(s=TL(n,e,s,t)),n.length>80*t){a=n[0],c=n[1];let u=a,p=c;for(let h=t;h<r;h+=t){let d=n[h],f=n[h+1];d<a&&(a=d),f<c&&(c=f),d>u&&(u=d),f>p&&(p=f)}l=Math.max(u-a,p-c),l=l!==0?32767/l:0}return ml(s,o,t,a,c,l,0),o}function Dw(n,e,t,i,r){let s;if(r===NL(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=NT(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=NT(o/i|0,n[o],n[o+1],s);return s&&Va(s,s.next)&&(xl(s),s=s.next),s}function Io(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Va(t,t.next)||un(t.prev,t,t.next)===0)){if(xl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ml(n,e,t,i,r,s,o){if(!n)return;!o&&s&&RL(n,i,r,s);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(s?bL(n,i,r,s):vL(n)){e.push(c.i,n.i,l.i),xl(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=ML(Io(n),e),ml(n,e,t,i,r,s,2)):o===2&&SL(n,e,t,i,r,s):ml(Io(n),e,t,i,r,s,1);break}}}function vL(n){let e=n.prev,t=n,i=n.next;if(un(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(r,s,o),p=Math.min(a,c,l),h=Math.max(r,s,o),d=Math.max(a,c,l),f=i.next;for(;f!==e;){if(f.x>=u&&f.x<=h&&f.y>=p&&f.y<=d&&Yc(r,a,s,c,o,l,f.x,f.y)&&un(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function bL(n,e,t,i){let r=n.prev,s=n,o=n.next;if(un(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,u=r.y,p=s.y,h=o.y,d=Math.min(a,c,l),f=Math.min(u,p,h),_=Math.max(a,c,l),g=Math.max(u,p,h),x=Im(d,f,e,t,i),T=Im(_,g,e,t,i),v=n.prevZ,b=n.nextZ;for(;v&&v.z>=x&&b&&b.z<=T;){if(v.x>=d&&v.x<=_&&v.y>=f&&v.y<=g&&v!==r&&v!==o&&Yc(a,u,c,p,l,h,v.x,v.y)&&un(v.prev,v,v.next)>=0||(v=v.prevZ,b.x>=d&&b.x<=_&&b.y>=f&&b.y<=g&&b!==r&&b!==o&&Yc(a,u,c,p,l,h,b.x,b.y)&&un(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;v&&v.z>=x;){if(v.x>=d&&v.x<=_&&v.y>=f&&v.y<=g&&v!==r&&v!==o&&Yc(a,u,c,p,l,h,v.x,v.y)&&un(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;b&&b.z<=T;){if(b.x>=d&&b.x<=_&&b.y>=f&&b.y<=g&&b!==r&&b!==o&&Yc(a,u,c,p,l,h,b.x,b.y)&&un(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function ML(n,e){let t=n;do{let i=t.prev,r=t.next.next;!Va(i,r)&&Nw(i,t,t.next,r)&&gl(i,r)&&gl(r,i)&&(e.push(i.i,t.i,r.i),xl(t),xl(t.next),t=n=r),t=t.next}while(t!==n);return Io(t)}function SL(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&LL(o,a)){let c=Fw(o,a);o=Io(o,o.next),c=Io(c,c.next),ml(o,e,t,i,r,s,0),ml(c,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function TL(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,c=s<o-1?e[s+1]*i:n.length,l=Dw(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(PL(l))}r.sort(wL);for(let s=0;s<r.length;s++)t=EL(r[s],t);return t}function wL(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function EL(n,e){let t=AL(n,e);if(!t)return e;let i=Fw(t,n);return Io(i,i.next),Io(t,t.next)}function AL(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(Va(n,t))return t;do{if(Va(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let p=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=i&&p>s&&(s=p,o=t.x<t.next.x?t:t.next,p===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&Ow(r<l?i:s,r,c,l,r<l?s:i,r,t.x,t.y)){let p=Math.abs(r-t.y)/(i-t.x);gl(t,n)&&(p<u||p===u&&(t.x>o.x||t.x===o.x&&IL(o,t)))&&(o=t,u=p)}t=t.next}while(t!==a);return o}function IL(n,e){return un(n.prev,n,e.prev)<0&&un(e.next,n,n.next)<0}function RL(n,e,t,i){let r=n;do r.z===0&&(r.z=Im(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,CL(r)}function CL(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Im(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function PL(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Ow(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Yc(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&Ow(n,e,t,i,r,s,o,a)}function LL(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!DL(n,e)&&(gl(n,e)&&gl(e,n)&&OL(n,e)&&(un(n.prev,n,e.prev)||un(n,e.prev,e))||Va(n,e)&&un(n.prev,n,n.next)>0&&un(e.prev,e,e.next)>0)}function un(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Va(n,e){return n.x===e.x&&n.y===e.y}function Nw(n,e,t,i){let r=Xp(un(n,e,t)),s=Xp(un(n,e,i)),o=Xp(un(t,i,n)),a=Xp(un(t,i,e));return!!(r!==s&&o!==a||r===0&&jp(n,t,e)||s===0&&jp(n,i,e)||o===0&&jp(t,n,i)||a===0&&jp(t,e,i))}function jp(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Xp(n){return n>0?1:n<0?-1:0}function DL(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Nw(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function gl(n,e){return un(n.prev,n,n.next)<0?un(n,e,n.next)>=0&&un(n,n.prev,e)>=0:un(n,e,n.prev)<0||un(n,n.next,e)<0}function OL(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Fw(n,e){let t=Rm(n.i,n.x,n.y),i=Rm(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function NT(n,e,t,i){let r=Rm(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function xl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Rm(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function NL(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var Cm=class{static triangulate(e,t,i=2){return _L(e,t,i)}},yl=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];FT(e),UT(i,e);let o=e.length;t.forEach(FT);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,UT(i,t[c]);let a=Cm.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function FT(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function UT(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ys=class n extends fh{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ro=class n extends It{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,p=e/a,h=t/c,d=[],f=[],_=[],g=[];for(let x=0;x<u;x++){let T=x*h-o;for(let v=0;v<l;v++){let b=v*p-s;f.push(b,-T,0),_.push(0,0,1),g.push(v/a),g.push(1-x/c)}}for(let x=0;x<c;x++)for(let T=0;T<a;T++){let v=T+l*x,b=T+l*(x+1),A=T+1+l*(x+1),M=T+1+l*x;d.push(v,b,M),d.push(b,A,M)}this.setIndex(d),this.setAttribute("position",new Ke(f,3)),this.setAttribute("normal",new Ke(_,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var _l=class n extends It{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],p=new F,h=new F,d=[],f=[],_=[],g=[];for(let x=0;x<=i;x++){let T=[],v=x/i,b=o+v*a,A=e*Math.cos(b),M=Math.sqrt(e*e-A*A),m=0;x===0&&o===0?m=.5/t:x===i&&c===Math.PI&&(m=-.5/t);for(let S=0;S<=t;S++){let D=S/t,P=r+D*s;p.x=-M*Math.cos(P),p.y=A,p.z=M*Math.sin(P),f.push(p.x,p.y,p.z),h.copy(p).normalize(),_.push(h.x,h.y,h.z),g.push(D+m,1-v),T.push(l++)}u.push(T)}for(let x=0;x<i;x++)for(let T=0;T<t;T++){let v=u[x][T+1],b=u[x][T],A=u[x+1][T],M=u[x+1][T+1];(x!==0||o>0)&&d.push(v,b,M),(x!==i-1||c<Math.PI)&&d.push(b,A,M)}this.setIndex(d),this.setAttribute("position",new Ke(f,3)),this.setAttribute("normal",new Ke(_,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var bs=class n extends It{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);let c=[],l=[],u=[],p=[],h=new F,d=new F,f=new F;for(let _=0;_<=i;_++){let g=o+_/i*a;for(let x=0;x<=r;x++){let T=x/r*s;d.x=(e+t*Math.cos(g))*Math.cos(T),d.y=(e+t*Math.cos(g))*Math.sin(T),d.z=t*Math.sin(g),l.push(d.x,d.y,d.z),h.x=e*Math.cos(T),h.y=e*Math.sin(T),f.subVectors(d,h).normalize(),u.push(f.x,f.y,f.z),p.push(x/r),p.push(_/i)}}for(let _=1;_<=i;_++)for(let g=1;g<=r;g++){let x=(r+1)*_+g-1,T=(r+1)*(_-1)+g-1,v=(r+1)*(_-1)+g,b=(r+1)*_+g;c.push(x,T,b),c.push(T,v,b)}this.setIndex(c),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function zo(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(kT(r))r.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(kT(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function ci(n){let e={};for(let t=0;t<n.length;t++){let i=zo(n[t]);for(let r in i)e[r]=i[r]}return e}function kT(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function FL(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function dg(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var Uw={clone:zo,merge:ci},UL=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kL=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vr=class extends Nn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=UL,this.fragmentShader=kL,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zo(e.uniforms),this.uniformsGroups=FL(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Pe().setHex(r.value);break;case"v2":this.uniforms[i].value=new ke().fromArray(r.value);break;case"v3":this.uniforms[i].value=new F().fromArray(r.value);break;case"v4":this.uniforms[i].value=new dt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new tt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Le().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},mh=class extends Vr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ms=class extends Nn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ja,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xi=class extends Ms{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ke(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ji('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ji('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},$r=class extends Nn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Pe(16777215),this.specular=new Pe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ja,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Rl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var vl=class extends Nn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ja,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=Rl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},gh=class extends Nn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vw,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},xh=class extends Nn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function js(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Zc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function BL(n){function e(r,s){return n[r]-n[s]}let t=n.length,i=new Array(t);for(let r=0;r!==t;++r)i[r]=r;return i.sort(e),i}function BT(n,e,t){let i=n.length,r=new n.constructor(i);for(let s=0,o=0;o!==i;++s){let a=t[s]*e;for(let c=0;c!==e;++c)r[o++]=n[a+c]}return r}function zL(n,e,t,i){let r=1,s=n[0];for(;s!==void 0&&s[i]===void 0;)s=n[r++];if(s===void 0)return;let o=s[i];if(o!==void 0)if(Array.isArray(o))do o=s[i],o!==void 0&&(e.push(s.time),t.push(...o)),s=n[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[i],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=n[r++];while(s!==void 0);else do o=s[i],o!==void 0&&(e.push(s.time),t.push(o)),s=n[r++];while(s!==void 0)}var Wr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},yh=class extends Wr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tm,endingEnd:Tm}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case wm:s=e,a=2*t-i;break;case Em:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case wm:o=e,c=2*i-t;break;case Em:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,p=this._offsetNext,h=this._weightPrev,d=this._weightNext,f=(i-t)/(r-t),_=f*f,g=_*f,x=-h*g+2*h*_-h*f,T=(1+h)*g+(-1.5-2*h)*_+(-.5+h)*f+1,v=(-1-d)*g+(1.5+d)*_+.5*f,b=d*g-d*_;for(let A=0;A!==a;++A)s[A]=x*o[u+A]+T*o[l+A]+v*o[c+A]+b*o[p+A];return s}},_h=class extends Wr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(r-t),p=1-u;for(let h=0;h!==a;++h)s[h]=o[l+h]*p+o[c+h]*u;return s}},vh=class extends Wr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},bh=class extends Wr{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,p=this.outTangents;if(!u||!p){let f=(i-t)/(r-t),_=1-f;for(let g=0;g!==a;++g)s[g]=o[l+g]*_+o[c+g]*f;return s}let h=a*2,d=e-1;for(let f=0;f!==a;++f){let _=o[l+f],g=o[c+f],x=d*h+f*2,T=p[x],v=p[x+1],b=e*h+f*2,A=u[b],M=u[b+1],m=HL(i,t,T,A,r);s[f]=kw(m,_,v,M,g)}return s}};function kw(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function GL(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function HL(n,e,t,i,r){let s=(n-e)/(r-e);for(let o=0;o<8;o++){let a=kw(s,e,t,i,r)-n;if(Math.abs(a)<1e-10)break;let c=GL(s,e,t,i,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-a/c))}return s}var Ei=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=js(t,this.TimeBufferType),this.values=js(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:js(e.times,Array),values:js(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Zc(e.settings)&&(i.settings={inTangents:js(e.settings.inTangents,Array),outTangents:js(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new vh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _h(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new bh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case So:t=this.InterpolantFactoryMethodDiscrete;break;case To:t=this.InterpolantFactoryMethodLinear;break;case Qp:t=this.InterpolantFactoryMethodSmooth;break;case Sm:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return qe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return So;case this.InterpolantFactoryMethodLinear:return To;case this.InterpolantFactoryMethodSmooth:return Qp;case this.InterpolantFactoryMethodBezier:return Sm}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Zc(this.settings)&&(zT(this.settings.inTangents,e),zT(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Zc(this.settings)&&(GT(this.settings.inTangents,e),GT(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Je("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Je("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Je("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Je("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&FP(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){Je("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Qp,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let p=a*i,h=p-i,d=p+i;for(let f=0;f!==i;++f){let _=t[p+f];if(_!==t[h+f]||_!==t[d+f]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let p=a*i,h=o*i;for(let d=0;d!==i;++d)t[h+d]=t[p+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Zc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function zT(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function GT(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ei.prototype.ValueTypeName="";Ei.prototype.TimeBufferType=Float32Array;Ei.prototype.ValueBufferType=Float32Array;Ei.prototype.DefaultInterpolation=To;var Ss=class extends Ei{constructor(e,t,i){super(e,t,i)}};Ss.prototype.ValueTypeName="bool";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=So;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends Ei{constructor(e,t,i,r){super(e,t,i,r)}};bl.prototype.ValueTypeName="color";var dr=class extends Ei{constructor(e,t,i,r){super(e,t,i,r)}};dr.prototype.ValueTypeName="number";var Mh=class extends Wr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)wt.slerpFlat(s,0,o,l-a,o,l,c);return s}},fr=class extends Ei{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Mh(this.times,this.values,this.getValueSize(),e)}};fr.prototype.ValueTypeName="quaternion";fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends Ei{constructor(e,t,i){super(e,t,i)}};Ts.prototype.ValueTypeName="string";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=So;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var qr=class extends Ei{constructor(e,t,i,r){super(e,t,i,r)}};qr.prototype.ValueTypeName="vector";var Co=class{constructor(e="",t=-1,i=[],r=_w){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=Zr(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,r=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push($L(i[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=i.length;s!==o;++s)t.push(Ei.toJSON(i[s]));return r}static CreateFromMorphTargetSequence(e,t,i,r){let s=t.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);let u=BL(c);c=BT(c,1,u),l=BT(l,1,u),!r&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new dr(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(s);if(u&&u.length>1){let p=u[1],h=r[p];h||(r[p]=h=[]),h.push(l)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,i));return o}resetDuration(){let e=this.tracks,t=0;for(let i=0,r=e.length;i!==r;++i){let s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function VL(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return dr;case"vector":case"vector2":case"vector3":case"vector4":return qr;case"color":return bl;case"quaternion":return fr;case"bool":case"boolean":return Ss;case"string":return Ts}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function $L(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=VL(n.type);if(n.times===void 0){let i=[],r=[];zL(n.keys,i,r,"value"),n.times=i,n.values=r}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),Zc(n.settings)&&(t.settings={inTangents:js(n.settings.inTangents,Float32Array),outTangents:js(n.settings.outTangents,Float32Array)}),t}var kr={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(HT(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!HT(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function HT(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Sh=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,p){return l.push(u,p),this},this.removeHandler=function(u){let p=l.indexOf(u);return p!==-1&&l.splice(p,2),this},this.getHandler=function(u){for(let p=0,h=l.length;p<h;p+=2){let d=l[p],f=l[p+1];if(d.global&&(d.lastIndex=0),d.test(u))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Bw=new Sh,Rn=class{constructor(e){this.manager=e!==void 0?e:Bw,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Rn.DEFAULT_MATERIAL_NAME="__DEFAULT";var ms={},Pm=class extends Error{constructor(e,t){super(e),this.response=t}},Ai=class extends Rn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=kr.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(ms[e]!==void 0){ms[e].push({onLoad:t,onProgress:i,onError:r});return}ms[e]=[],ms[e].push({onLoad:t,onProgress:i,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&qe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=ms[e],p=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=h?parseInt(h):0,f=d!==0,_=0,g=new ReadableStream({start(x){T();function T(){p.read().then(({done:v,value:b})=>{if(v)x.close();else{_+=b.byteLength;let A=new ProgressEvent("progress",{lengthComputable:f,loaded:_,total:d});for(let M=0,m=u.length;M<m;M++){let S=u[M];S.onProgress&&S.onProgress(A)}x.enqueue(b),T()}},v=>{x.error(v)})}}});return new Response(g)}else throw new Pm(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let p=/charset="?([^;"\s]*)"?/i.exec(a),h=p&&p[1]?p[1].toLowerCase():void 0,d=new TextDecoder(h);return l.arrayBuffer().then(f=>d.decode(f))}}}).then(l=>{kr.add(`file:${e}`,l);let u=ms[e];delete ms[e];for(let p=0,h=u.length;p<h;p++){let d=u[p];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=ms[e];if(u===void 0)throw this.manager.itemError(e),l;delete ms[e];for(let p=0,h=u.length;p<h;p++){let d=u[p];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ia=new WeakMap,Th=class extends Rn{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=kr.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let p=Ia.get(o);p===void 0&&(p=[],Ia.set(o,p)),p.push({onLoad:t,onError:r})}return o}let a=Na("img");function c(){u(),t&&t(this);let p=Ia.get(this)||[];for(let h=0;h<p.length;h++){let d=p[h];d.onLoad&&d.onLoad(this)}Ia.delete(this),s.manager.itemEnd(e)}function l(p){u(),r&&r(p),kr.remove(`image:${e}`);let h=Ia.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onError&&f.onError(p)}Ia.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),kr.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Po=class extends Rn{constructor(e){super(e)}load(e,t,i,r){let s=new In,o=new Th(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},Zs=class extends Ot{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ml=class extends Zs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},vm=new Le,VT=new F,$T=new F,$a=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=Ri,this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ks,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;VT.setFromMatrixPosition(e.matrixWorld),t.position.copy(VT),$T.setFromMatrixPosition(e.target.matrixWorld),t.lookAt($T),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){vm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(vm,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,c=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===Oa||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(vm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Kp=new F,Yp=new wt,Ur=new F,Sl=class extends Ot{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Kp,Yp,Ur),Ur.x===1&&Ur.y===1&&Ur.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kp,Yp,Ur.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Kp,Yp,Ur),Ur.x===1&&Ur.y===1&&Ur.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kp,Yp,Ur.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},qs=new F,WT=new ke,qT=new ke,bn=class extends Sl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Jc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wo*2*Math.atan(Math.tan(Jc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){qs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qs.x,qs.y).multiplyScalar(-e/qs.z),qs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qs.x,qs.y).multiplyScalar(-e/qs.z)}getViewSize(e,t){return this.getViewBounds(e,WT,qT),t.subVectors(qT,WT)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Jc*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Lm=class extends $a{constructor(){super(new bn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=wo*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Lo=class extends Zs{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Lm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Dm=class extends $a{constructor(){super(new bn(90,1,.5,500)),this.isPointLightShadow=!0}},Js=class extends Zs{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Dm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Do=class extends Sl{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Om=class extends $a{constructor(){super(new Do(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ws=class extends Zs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ot.DEFAULT_UP),this.updateMatrix(),this.target=new Ot,this.shadow=new Om}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Tl=class extends Zs{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var mr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var bm=new WeakMap,wl=class extends Rn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&qe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&qe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=kr.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(l=>{bm.has(o)===!0?(r&&r(bm.get(o)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(l),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(l){return kr.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){r&&r(l),bm.set(c,l),kr.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});kr.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Ra=-90,Ca=1,Wa=class extends Ot{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new bn(Ra,Ca,e,t);r.layers=this.layers,this.add(r);let s=new bn(Ra,Ca,e,t);s.layers=this.layers,this.add(s);let o=new bn(Ra,Ca,e,t);o.layers=this.layers,this.add(o);let a=new bn(Ra,Ca,e,t);a.layers=this.layers,this.add(a);let c=new bn(Ra,Ca,e,t);c.layers=this.layers,this.add(c);let l=new bn(Ra,Ca,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===qi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Oa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,p=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(p,h,d),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},wh=class extends bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var fg="\\[\\]\\.:\\/",WL=new RegExp("["+fg+"]","g"),mg="[^"+fg+"]",qL="[^"+fg.replace("\\.","")+"]",jL=/((?:WC+[\/:])*)/.source.replace("WC",mg),XL=/(WCOD+)?/.source.replace("WCOD",qL),KL=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mg),YL=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mg),ZL=new RegExp("^"+jL+XL+KL+YL+"$"),JL=["material","materials","bones","map"],Zp=["__proto__","constructor","prototype"],Nm=class{constructor(e,t,i){let r=i||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Lt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(WL,"")}static parseTrackName(e){let t=ZL.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);JL.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){qe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Zp.includes(i)||Zp.includes(t.objectIndex)||Zp.includes(r)||Zp.includes(s)){Je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;Je("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(o[s]===void 0){Je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=Nm;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gxe=new Float32Array(1);var jT=new Le,Oo=class{constructor(e,t,i=0,r=1/0){this.ray=new Gr(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new ka,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return jT.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jT),this}intersectObject(e,t=!0,i=[]){return Fm(e,this,i,t),i.sort(XT),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Fm(e[r],this,i,t);return i.sort(XT),i}};function XT(n,e){return n.distance-e.distance}function Fm(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)Fm(s[o],e,t,!0)}}var qa=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=lt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(lt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Um=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};var El=class extends Hr{constructor(e=10,t=10,i=4473924,r=8947848){i=new Pe(i),r=new Pe(r);let s=t/2,o=e/t,a=e/2,c=[],l=[];for(let h=0,d=0,f=-a;h<=t;h++,f+=o){c.push(-a,0,f,a,0,f),c.push(f,0,-a,f,0,a);let _=h===s?i:r;_.toArray(l,d),d+=3,_.toArray(l,d),d+=3,_.toArray(l,d),d+=3,_.toArray(l,d),d+=3}let u=new It;u.setAttribute("position",new Ke(c,3)),u.setAttribute("color",new Ke(l,3));let p=new ai({vertexColors:!0,toneMapped:!1});super(u,p),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var Jp=new qn,Al=class extends Hr{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new Float32Array(24),s=new It;s.setIndex(new Bt(i,1)),s.setAttribute("position",new Bt(r,3)),super(s,new ai({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Jp.setFromObject(this.object),Jp.isEmpty())return;let e=Jp.min,t=Jp.max,i=this.geometry.attributes.position,r=i.array;r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=e.x,r[4]=t.y,r[5]=t.z,r[6]=e.x,r[7]=e.y,r[8]=t.z,r[9]=t.x,r[10]=e.y,r[11]=t.z,r[12]=t.x,r[13]=t.y,r[14]=e.z,r[15]=e.x,r[16]=t.y,r[17]=e.z,r[18]=e.x,r[19]=e.y,r[20]=e.z,r[21]=t.x,r[22]=e.y,r[23]=e.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var No=class extends pr{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function gg(n,e,t,i){let r=QL(i);switch(t){case ng:return n*e;case Ch:return n*e/r.components*r.byteLength;case Ph:return n*e/r.components*r.byteLength;case no:return n*e*2/r.components*r.byteLength;case Lh:return n*e*2/r.components*r.byteLength;case ig:return n*e*3/r.components*r.byteLength;case Xi:return n*e*4/r.components*r.byteLength;case Dh:return n*e*4/r.components*r.byteLength;case Ll:case Dl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ol:case Nl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nh:case Uh:return Math.max(n,16)*Math.max(e,8)/4;case Oh:case Fh:return Math.max(n,8)*Math.max(e,8)/2;case kh:case Bh:case Gh:case Hh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case zh:case Fl:case Vh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $h:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case qh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case jh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Xh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Kh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Yh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Zh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Jh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Qh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ed:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case td:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case nd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case id:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case rd:case sd:case od:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ad:case cd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ul:case ld:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function QL(n){switch(n){case Ri:case Jm:return{byteLength:1,components:1};case Ya:case Qm:case xr:return{byteLength:2,components:1};case Ih:case Rh:return{byteLength:2,components:4};case gr:case Ah:case _i:return{byteLength:4,components:1};case eg:case tg:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function aE(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function t3(n){let e=new WeakMap;function t(c,l){let u=c.array,p=c.usage,h=u.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,u,p),c.onUploadCallback();let f;if(u instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)f=n.HALF_FLOAT;else if(u instanceof Uint16Array)f=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=n.SHORT;else if(u instanceof Uint32Array)f=n.UNSIGNED_INT;else if(u instanceof Int32Array)f=n.INT;else if(u instanceof Int8Array)f=n.BYTE;else if(u instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:h}}function i(c,l,u){let p=l.array,h=l.updateRanges;if(n.bindBuffer(u,c),h.length===0)n.bufferSubData(u,0,p);else{h.sort(r);let d=0;for(let f=1;f<h.length;f++){let _=h[d],g=h[f];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,h[d]=g)}h.length=d+1;for(let f=0,_=h.length;f<_;f++){let g=h[f];n.bufferSubData(u,g.start*p.BYTES_PER_ELEMENT,p,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(c,l){return c.start-l.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let p=e.get(c);(!p||p.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,l),u.version=c.version}}return{get:s,remove:o,update:a}}var n3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,i3=`#ifdef USE_ALPHAHASH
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
#endif`,r3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,s3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,a3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c3=`#ifdef USE_AOMAP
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
#endif`,l3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u3=`#ifdef USE_BATCHING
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
#endif`,p3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,h3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,d3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,f3=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,m3=`#ifdef USE_IRIDESCENCE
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
#endif`,g3=`#ifdef USE_BUMPMAP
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
#endif`,x3=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,y3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,v3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,b3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,M3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,S3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,T3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,w3=`#define PI 3.141592653589793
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
} // validated`,E3=`vec3 transformedNormal = objectNormal;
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
#endif`,A3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,I3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,R3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,C3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,P3="gl_FragColor = linearToOutputTexel( gl_FragColor );",L3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,D3=`#ifdef USE_ENVMAP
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
#endif`,O3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,N3=`#ifdef USE_ENVMAP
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
#endif`,F3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,U3=`#ifdef USE_ENVMAP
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
#endif`,k3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,B3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,z3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,G3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,H3=`#ifdef USE_GRADIENTMAP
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
}`,V3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,W3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,q3=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,j3=`#ifdef USE_ANISOTROPY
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
#endif`,X3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,K3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Y3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Z3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,J3=`PhysicalMaterial material;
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
#endif`,Q3=`uniform sampler2D dfgLUT;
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
}`,eD=`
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
#endif`,tD=`#if defined( RE_IndirectDiffuse )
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
#endif`,nD=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iD=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,rD=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sD=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oD=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,aD=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cD=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lD=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,uD=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pD=`#if defined( USE_POINTS_UV )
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
#endif`,hD=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dD=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fD=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,mD=`#if defined( USE_MORPHCOLORS )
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
#endif`,gD=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xD=`#ifdef USE_MORPHTARGETS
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
#endif`,yD=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_D=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vD=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bD=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,MD=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,SD=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,TD=`#ifdef USE_NORMALMAP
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
#endif`,wD=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ED=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,AD=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ID=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,RD=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,CD=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,PD=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,LD=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,DD=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,OD=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ND=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,FD=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,UD=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kD=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,BD=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zD=`float getShadowMask() {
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
}`,GD=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,HD=`#ifdef USE_SKINNING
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
#endif`,VD=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$D=`#ifdef USE_SKINNING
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
#endif`,WD=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qD=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jD=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,XD=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,KD=`#ifdef USE_TRANSMISSION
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
#endif`,YD=`#ifdef USE_TRANSMISSION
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
#endif`,ZD=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,JD=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,QD=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,t2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,n2=`uniform sampler2D t2D;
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
}`,i2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r2=`uniform float backgroundBlurriness;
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
}`,s2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a2=`#include <common>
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
}`,c2=`#if DEPTH_PACKING == 3200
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
}`,l2=`#define DISTANCE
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
}`,u2=`#define DISTANCE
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
}`,p2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d2=`uniform float scale;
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
}`,f2=`uniform vec3 diffuse;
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
}`,m2=`#include <common>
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
}`,g2=`uniform vec3 diffuse;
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
}`,x2=`#define LAMBERT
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
}`,y2=`#define LAMBERT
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
}`,_2=`#define MATCAP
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
}`,v2=`#define MATCAP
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
}`,b2=`#define NORMAL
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
}`,M2=`#define NORMAL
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
}`,S2=`#define PHONG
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
}`,T2=`#define PHONG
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
}`,w2=`#define STANDARD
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
}`,E2=`#define STANDARD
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
}`,A2=`#define TOON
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
}`,I2=`#define TOON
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
}`,R2=`uniform float size;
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
}`,C2=`uniform vec3 diffuse;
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
}`,P2=`#include <common>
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
}`,L2=`uniform vec3 color;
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
}`,D2=`uniform float rotation;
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
}`,O2=`uniform vec3 diffuse;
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
}`,yt={alphahash_fragment:n3,alphahash_pars_fragment:i3,alphamap_fragment:r3,alphamap_pars_fragment:s3,alphatest_fragment:o3,alphatest_pars_fragment:a3,aomap_fragment:c3,aomap_pars_fragment:l3,batching_pars_vertex:u3,batching_vertex:p3,begin_vertex:h3,beginnormal_vertex:d3,bsdfs:f3,iridescence_fragment:m3,bumpmap_pars_fragment:g3,clipping_planes_fragment:x3,clipping_planes_pars_fragment:y3,clipping_planes_pars_vertex:_3,clipping_planes_vertex:v3,color_fragment:b3,color_pars_fragment:M3,color_pars_vertex:S3,color_vertex:T3,common:w3,defaultnormal_vertex:E3,displacementmap_pars_vertex:A3,displacementmap_vertex:I3,emissivemap_fragment:R3,emissivemap_pars_fragment:C3,colorspace_fragment:P3,colorspace_pars_fragment:L3,envmap_fragment:D3,envmap_common_pars_fragment:O3,envmap_pars_fragment:N3,envmap_pars_vertex:F3,envmap_physical_pars_fragment:j3,envmap_vertex:U3,fog_vertex:k3,fog_pars_vertex:B3,fog_fragment:z3,fog_pars_fragment:G3,gradientmap_pars_fragment:H3,lightmap_pars_fragment:V3,lights_lambert_fragment:$3,lights_lambert_pars_fragment:W3,lights_pars_begin:q3,lights_toon_fragment:X3,lights_toon_pars_fragment:K3,lights_phong_fragment:Y3,lights_phong_pars_fragment:Z3,lights_physical_fragment:J3,lights_physical_pars_fragment:Q3,lights_fragment_begin:eD,lights_fragment_maps:tD,lights_fragment_end:nD,lightprobes_pars_fragment:iD,logdepthbuf_fragment:rD,logdepthbuf_pars_fragment:sD,logdepthbuf_pars_vertex:oD,logdepthbuf_vertex:aD,map_fragment:cD,map_pars_fragment:lD,map_particle_fragment:uD,map_particle_pars_fragment:pD,metalnessmap_fragment:hD,metalnessmap_pars_fragment:dD,morphinstance_vertex:fD,morphcolor_vertex:mD,morphnormal_vertex:gD,morphtarget_pars_vertex:xD,morphtarget_vertex:yD,normal_fragment_begin:_D,normal_fragment_maps:vD,normal_pars_fragment:bD,normal_pars_vertex:MD,normal_vertex:SD,normalmap_pars_fragment:TD,clearcoat_normal_fragment_begin:wD,clearcoat_normal_fragment_maps:ED,clearcoat_pars_fragment:AD,iridescence_pars_fragment:ID,opaque_fragment:RD,packing:CD,premultiplied_alpha_fragment:PD,project_vertex:LD,dithering_fragment:DD,dithering_pars_fragment:OD,roughnessmap_fragment:ND,roughnessmap_pars_fragment:FD,shadowmap_pars_fragment:UD,shadowmap_pars_vertex:kD,shadowmap_vertex:BD,shadowmask_pars_fragment:zD,skinbase_vertex:GD,skinning_pars_vertex:HD,skinning_vertex:VD,skinnormal_vertex:$D,specularmap_fragment:WD,specularmap_pars_fragment:qD,tonemapping_fragment:jD,tonemapping_pars_fragment:XD,transmission_fragment:KD,transmission_pars_fragment:YD,uv_pars_fragment:ZD,uv_pars_vertex:JD,uv_vertex:QD,worldpos_vertex:e2,background_vert:t2,background_frag:n2,backgroundCube_vert:i2,backgroundCube_frag:r2,cube_vert:s2,cube_frag:o2,depth_vert:a2,depth_frag:c2,distance_vert:l2,distance_frag:u2,equirect_vert:p2,equirect_frag:h2,linedashed_vert:d2,linedashed_frag:f2,meshbasic_vert:m2,meshbasic_frag:g2,meshlambert_vert:x2,meshlambert_frag:y2,meshmatcap_vert:_2,meshmatcap_frag:v2,meshnormal_vert:b2,meshnormal_frag:M2,meshphong_vert:S2,meshphong_frag:T2,meshphysical_vert:w2,meshphysical_frag:E2,meshtoon_vert:A2,meshtoon_frag:I2,points_vert:R2,points_frag:C2,shadow_vert:P2,shadow_frag:L2,sprite_vert:D2,sprite_frag:O2},Hl=class extends Bi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new pl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new gn(5,5,5),s=new Vr({name:"CubemapFromEquirect",uniforms:zo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yi,blending:Fo});s.uniforms.tEquirect.value=t;let o=new xe(r,s),a=t.minFilter;return t.minFilter===Kr&&(t.minFilter=On),new Wa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},dd=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Wa(1,10,null),this._boxMesh=new xe(new gn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Es||e.mapping===to?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gw(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zw(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gw(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zw(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function fd(n,e,t){return new Hl(n,{minFilter:Kr,generateMipmaps:e,type:xr,colorSpace:gi,depthBuffer:t})}function ec(n,e,t){return new Vr({name:n,uniforms:e,vertexShader:yt.cube_vert,fragmentShader:t,side:yi,blending:Fo,depthTest:!1,depthWrite:!1})}function zw(n){return ec(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gw(n){return ec(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var N2=256,Hw=256,F2=512,_g=class{constructor(e){this._cubeMapGenerator=new dd(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(Bl(6/s),16),N2),a=Math.min(2*o,Hw),c=2/a,l=2/o,u=Math.max(Math.sqrt(Math.max(s*s-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=fd(o,!1,!1),i.texture.minFilter=On);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=U2());let h=this._blurMaterial.uniforms;return h.envMap.value=p.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(p.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Es||e.mapping===to?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Bl(r),Hw),F2);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=fd(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function U2(){return ec("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ce={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Qr={basic:{uniforms:ci([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.fog]),vertexShader:yt.meshbasic_vert,fragmentShader:yt.meshbasic_frag},lambert:{uniforms:ci([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Pe(0)},envMapIntensity:{value:1}}]),vertexShader:yt.meshlambert_vert,fragmentShader:yt.meshlambert_frag},phong:{uniforms:ci([Ce.common,Ce.specularmap,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,Ce.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:yt.meshphong_vert,fragmentShader:yt.meshphong_frag},standard:{uniforms:ci([Ce.common,Ce.envmap,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.roughnessmap,Ce.metalnessmap,Ce.fog,Ce.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag},toon:{uniforms:ci([Ce.common,Ce.aomap,Ce.lightmap,Ce.emissivemap,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.gradientmap,Ce.fog,Ce.lights,{emissive:{value:new Pe(0)}}]),vertexShader:yt.meshtoon_vert,fragmentShader:yt.meshtoon_frag},matcap:{uniforms:ci([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,Ce.fog,{matcap:{value:null}}]),vertexShader:yt.meshmatcap_vert,fragmentShader:yt.meshmatcap_frag},points:{uniforms:ci([Ce.points,Ce.fog]),vertexShader:yt.points_vert,fragmentShader:yt.points_frag},dashed:{uniforms:ci([Ce.common,Ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:yt.linedashed_vert,fragmentShader:yt.linedashed_frag},depth:{uniforms:ci([Ce.common,Ce.displacementmap]),vertexShader:yt.depth_vert,fragmentShader:yt.depth_frag},normal:{uniforms:ci([Ce.common,Ce.bumpmap,Ce.normalmap,Ce.displacementmap,{opacity:{value:1}}]),vertexShader:yt.meshnormal_vert,fragmentShader:yt.meshnormal_frag},sprite:{uniforms:ci([Ce.sprite,Ce.fog]),vertexShader:yt.sprite_vert,fragmentShader:yt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:yt.background_vert,fragmentShader:yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:yt.backgroundCube_vert,fragmentShader:yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:yt.cube_vert,fragmentShader:yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:yt.equirect_vert,fragmentShader:yt.equirect_frag},distance:{uniforms:ci([Ce.common,Ce.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:yt.distance_vert,fragmentShader:yt.distance_frag},shadow:{uniforms:ci([Ce.lights,Ce.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:yt.shadow_vert,fragmentShader:yt.shadow_frag}};Qr.physical={uniforms:ci([Qr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:yt.meshphysical_vert,fragmentShader:yt.meshphysical_frag};var pd={r:0,b:0,g:0},k2=new Le,cE=new tt;cE.set(-1,0,0,0,1,0,0,0,1);function B2(n,e,t,i,r,s){let o=new Pe(0),a=r===!0?0:1,c,l,u=null,p=0,h=null,d=new WeakMap,f=null;function _(A){let M=A.isScene===!0?A.background:null;if(M&&M.isTexture){let m=M.mapping;(m===Es||m===to||m===ko||m===Cl)&&A.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(A):M=e.get(M)}return M}function g(A){let M=A.background,m=d.get(A);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},d.set(A,m));let S=A.backgroundBlurriness;if(m.texture!==M||m.version!==M.pmremVersion||m.blurriness!==S){let D=M.image;if(!(D&&(M.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;f===null&&(f=new _g(n)),m.renderTarget=f.fromTexture(M,S,m.renderTarget),m.texture!==M&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),M.addEventListener("dispose",m.onTextureDispose),m.texture=M),m.version=M.pmremVersion,m.blurriness=S}return m.renderTarget.texture}function x(A){let M=!1,m=_(A);m===null?v(o,a):m&&m.isColor&&(v(m,1),M=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function T(A,M){let m=_(M);m&&m.isCubeTexture?(l===void 0&&(l=new xe(new gn(1,1,1),new Vr({name:"BackgroundCubeMaterial",uniforms:zo(Qr.backgroundCube.uniforms),vertexShader:Qr.backgroundCube.vertexShader,fragmentShader:Qr.backgroundCube.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,D,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(k2.makeRotationFromEuler(M.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(cE),l.material.toneMapped=et.getTransfer(m.colorSpace)!==kt,(u!==m||p!==m.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=m,p=m.version,h=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(c===void 0&&(c=new xe(new Ro(2,2),new Vr({name:"BackgroundMaterial",uniforms:zo(Qr.background.uniforms),vertexShader:Qr.background.vertexShader,fragmentShader:Qr.background.fragmentShader,side:jr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=m,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=et.getTransfer(m.colorSpace)!==kt,m.matrixAutoUpdate===!0&&m.updateMatrix(),c.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||p!==m.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=m,p=m.version,h=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function v(A,M){A.getRGB(pd,dg(n)),t.buffers.color.setClear(pd.r,pd.g,pd.b,M,s)}function b(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return o},setClearColor:function(A,M=1){o.set(A),a=M,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,v(o,a)},render:x,addToRenderList:T,dispose:b}}function z2(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,o=!1;function a(N,B,U,z,q){let Z=!1,j=p(N,z,U,B);s!==j&&(s=j,l(s.object)),Z=d(N,z,U,q),Z&&f(N,z,U,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,b(N,B,U,z),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function c(){return n.createVertexArray()}function l(N){return n.bindVertexArray(N)}function u(N){return n.deleteVertexArray(N)}function p(N,B,U,z){let q=z.wireframe===!0,Z=i[B.id];Z===void 0&&(Z={},i[B.id]=Z);let j=N.isInstancedMesh===!0?N.id:0,te=Z[j];te===void 0&&(te={},Z[j]=te);let K=te[U.id];K===void 0&&(K={},te[U.id]=K);let ae=K[q];return ae===void 0&&(ae=h(c()),K[q]=ae),ae}function h(N){let B=[],U=[],z=[];for(let q=0;q<t;q++)B[q]=0,U[q]=0,z[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:U,attributeDivisors:z,object:N,attributes:{},index:null}}function d(N,B,U,z){let q=s.attributes,Z=B.attributes,j=0,te=U.getAttributes();for(let K in te)if(te[K].location>=0){let de=q[K],Te=Z[K];if(Te===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&(Te=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&(Te=N.instanceColor)),de===void 0||de.attribute!==Te||Te&&de.data!==Te.data)return!0;j++}return s.attributesNum!==j||s.index!==z}function f(N,B,U,z){let q={},Z=B.attributes,j=0,te=U.getAttributes();for(let K in te)if(te[K].location>=0){let de=Z[K];de===void 0&&(K==="instanceMatrix"&&N.instanceMatrix&&(de=N.instanceMatrix),K==="instanceColor"&&N.instanceColor&&(de=N.instanceColor));let Te={};Te.attribute=de,de&&de.data&&(Te.data=de.data),q[K]=Te,j++}s.attributes=q,s.attributesNum=j,s.index=z}function _(){let N=s.newAttributes;for(let B=0,U=N.length;B<U;B++)N[B]=0}function g(N){x(N,0)}function x(N,B){let U=s.newAttributes,z=s.enabledAttributes,q=s.attributeDivisors;U[N]=1,z[N]===0&&(n.enableVertexAttribArray(N),z[N]=1),q[N]!==B&&(n.vertexAttribDivisor(N,B),q[N]=B)}function T(){let N=s.newAttributes,B=s.enabledAttributes;for(let U=0,z=B.length;U<z;U++)B[U]!==N[U]&&(n.disableVertexAttribArray(U),B[U]=0)}function v(N,B,U,z,q,Z,j){j===!0?n.vertexAttribIPointer(N,B,U,q,Z):n.vertexAttribPointer(N,B,U,z,q,Z)}function b(N,B,U,z){_();let q=z.attributes,Z=U.getAttributes(),j=B.defaultAttributeValues;for(let te in Z){let K=Z[te];if(K.location>=0){let ae=q[te];if(ae===void 0&&(te==="instanceMatrix"&&N.instanceMatrix&&(ae=N.instanceMatrix),te==="instanceColor"&&N.instanceColor&&(ae=N.instanceColor)),ae!==void 0){let de=ae.normalized,Te=ae.itemSize,Ge=e.get(ae);if(Ge===void 0)continue;let ne=Ge.buffer,ye=Ge.type,Se=Ge.bytesPerElement,$e=ye===n.INT||ye===n.UNSIGNED_INT||ae.gpuType===Ah;if(ae.isInterleavedBufferAttribute){let me=ae.data,Ve=me.isInterleavedBuffer===!0?me.stride:me.itemSize,Kt=ae.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let Oe=0;Oe<K.locationSize;Oe++)x(K.location+Oe,me.meshPerAttribute);N.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Oe=0;Oe<K.locationSize;Oe++)g(K.location+Oe);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let Oe=0;Oe<K.locationSize;Oe++)v(K.location+Oe,Te/K.locationSize,ye,de,Ve*Se,(Kt+Te/K.locationSize*Oe)*Se,$e)}else{if(ae.isInstancedBufferAttribute){for(let me=0;me<K.locationSize;me++)x(K.location+me,ae.meshPerAttribute);N.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let me=0;me<K.locationSize;me++)g(K.location+me);n.bindBuffer(n.ARRAY_BUFFER,ne);for(let me=0;me<K.locationSize;me++)v(K.location+me,Te/K.locationSize,ye,de,Te*Se,Te/K.locationSize*me*Se,$e)}}else if(j!==void 0){let de=j[te];if(de!==void 0)switch(de.length){case 2:n.vertexAttrib2fv(K.location,de);break;case 3:n.vertexAttrib3fv(K.location,de);break;case 4:n.vertexAttrib4fv(K.location,de);break;default:n.vertexAttrib1fv(K.location,de)}}}}T()}function A(){D();for(let N in i){let B=i[N];for(let U in B){let z=B[U];for(let q in z){let Z=z[q];for(let j in Z)u(Z[j].object),delete Z[j];delete z[q]}}delete i[N]}}function M(N){if(i[N.id]===void 0)return;let B=i[N.id];for(let U in B){let z=B[U];for(let q in z){let Z=z[q];for(let j in Z)u(Z[j].object),delete Z[j];delete z[q]}}delete i[N.id]}function m(N){for(let B in i){let U=i[B];for(let z in U){let q=U[z];if(q[N.id]===void 0)continue;let Z=q[N.id];for(let j in Z)u(Z[j].object),delete Z[j];delete q[N.id]}}}function S(N){for(let B in i){let U=i[B],z=N.isInstancedMesh===!0?N.id:0,q=U[z];if(q!==void 0){for(let Z in q){let j=q[Z];for(let te in j)u(j[te].object),delete j[te];delete q[Z]}delete U[z],Object.keys(U).length===0&&delete i[B]}}}function D(){P(),o=!0,s!==r&&(s=r,l(s.object))}function P(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:D,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:g,disableUnusedAttributes:T}}function G2(n,e,t){let i;function r(c){i=c}function s(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function o(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let h=0;for(let d=0;d<u;d++)h+=l[d];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function H2(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(m){return!(m!==Xi&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let S=m===xr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==Ri&&m!==_i&&!S&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(qe("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&qe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:f,maxTextureSize:_,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:T,maxVaryings:v,maxFragmentUniforms:b,maxSamples:A,samples:M}}function V2(n){let e=this,t=null,i=0,r=!1,s=!1,o=new ki,a=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){let d=p.length!==0||h||i!==0||r;return r=h,i=p.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,h){t=u(p,h,0)},this.setState=function(p,h,d){let f=p.clippingPlanes,_=p.clipIntersection,g=p.clipShadows,x=n.get(p);if(!r||f===null||f.length===0||s&&!g)s?u(null):l();else{let T=s?0:i,v=T*4,b=x.clippingState||null;c.value=b,b=u(f,h,v,d);for(let A=0;A!==v;++A)b[A]=t[A];x.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(p,h,d,f){let _=p!==null?p.length:0,g=null;if(_!==0){if(g=c.value,f!==!0||g===null){let x=d+_*4,T=h.matrixWorldInverse;a.getNormalMatrix(T),(g===null||g.length<x)&&(g=new Float32Array(x));for(let v=0,b=d;v!==_;++v,b+=4)o.copy(p[v]).applyMatrix4(T,a),o.normal.toArray(g,b),g[b+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var Vw=256,$2=3,W2=20,lE=256,uE=16,q2=3,j2=new F,X2=new Pe,md=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new dd(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=j2}=s,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let p=c.autoClear,h=c.autoClearColor,d=c.autoClearDepth,f=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(X2));let g=new Wa(i,r,u);return g.position.copy(a),g.update(c,e),c.autoClear=p,c.autoClearColor=h,c.autoClearDepth=d,c.autoClearStencil=f,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Vw,Bl(e))}_fromTexture(e,t){e.mapping===Es||e.mapping===to?this._setSize(e.image.length===0?Vw:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=fd(e,!1,!1),i=Math.log2(e)-$2;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=fd(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=K2(),this._integrationMaterial=Y2());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/uE);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-q2)s.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(lE*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Z2());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function K2(){return ec("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lE}u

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
	`)}function Y2(){return ec("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:uE}},`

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
	`)}function Z2(){return ec("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${W2}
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
	`)}function J2(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,d=!1){return h==null?null:d?o(h):s(h)}function s(h){if(h&&h.isTexture){let d=h.mapping;if(d===ko||d===Cl)if(e.has(h)){let f=e.get(h).texture;return a(f,h.mapping)}else{let f=h.image;if(f&&f.height>0){let _=new Hl(f.height);return _.fromEquirectangularTexture(n,h),e.set(h,_),h.addEventListener("dispose",l),a(_.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,f=d===ko||d===Cl,_=d===Es||d===to;if(f||_){let g=t.get(h),x=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return i===null&&(i=new md(n)),g=f?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let T=h.image;return f&&T&&T.height>0||_&&T&&c(T)?(i===null&&(i=new md(n)),g=f?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function a(h,d){return d===ko?h.mapping=Es:d===Cl&&(h.mapping=to),h}function c(h){let d=0,f=6;for(let _=0;_<f;_++)h[_]!==void 0&&d++;return d===f}function l(h){let d=h.target;d.removeEventListener("dispose",l);let f=e.get(d);f!==void 0&&(e.delete(d),f.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let f=t.get(d);f!==void 0&&(t.delete(d),f.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:p}}function Q2(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&ji("WebGLRenderer: "+i+" extension not supported."),r}}}function eO(n,e,t,i){let r={},s=new WeakMap,o=new FinalizationRegistry(f=>delete r[f]);function a(f){c(f.target)}function c(f){f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete r[f.id],o.unregister(f);let _=s.get(f);_&&(e.remove(_),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function l(f,_){return r[_.id]!==void 0||(_.addEventListener("dispose",a),r[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(f){let _=f.attributes;for(let g in _)e.update(_[g],n.ARRAY_BUFFER)}function p(f){let _=f.index,g=f.attributes.position,x=0;if(g===void 0)return;let T=_!==null?_.count:g.count-1,v=g.count>=65535?Xs:zr,b=new v(Math.ceil(T/3)*6,1),A=b.array;if(_!==null){let m=_.array;x=_.version;for(let S=0,D=0;S<T;S+=3){let P=m[S+0],N=m[S+1],B=m[S+2];A[D++]=P,A[D++]=N,A[D++]=N,A[D++]=B,A[D++]=B,A[D++]=P}}else{x=g.version;for(let m=0,S=0;m<T;m+=3){let D=m+0,P=m+1,N=m+2;A[S++]=D,A[S++]=P,A[S++]=P,A[S++]=N,A[S++]=N,A[S++]=D}}b.version=x;let M=s.get(f);M&&e.remove(M),s.set(f,b)}function h(f){let _=s.get(f);if(_){let g=f.index;g!==null&&_.version<g.version&&p(f)}else p(f);return s.get(f)}function d(){for(let f in r){let _=r[f].deref();_!==void 0&&c(_)}}return{get:l,update:u,getWireframeAttribute:h,dispose:d}}function tO(n,e,t){let i;function r(p){i=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function c(p,h){n.drawElements(i,h,s,p*o),t.update(h,i,1)}function l(p,h,d){d!==0&&(n.drawElementsInstanced(i,h,s,p*o,d),t.update(h,i,d))}function u(p,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,p,0,d);let _=0;for(let g=0;g<d;g++)_+=h[g];t.update(_,i,1)}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function nO(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:Je("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function iO(n,e,t){let i=new WeakMap,r=new dt;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==p){let D=function(){m.dispose(),i.delete(a),a.removeEventListener("dispose",D)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],v=0;d===!0&&(v=1),f===!0&&(v=2),_===!0&&(v=3);let b=a.attributes.position.count*v,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let M=new Float32Array(b*A*4*p),m=new nl(M,b,A,p);m.type=_i,m.needsUpdate=!0;let S=v*4;for(let P=0;P<p;P++){let N=g[P],B=x[P],U=T[P],z=b*A*4*P;for(let q=0;q<N.count;q++){let Z=q*S;d===!0&&(r.fromBufferAttribute(N,q),M[z+Z+0]=r.x,M[z+Z+1]=r.y,M[z+Z+2]=r.z,M[z+Z+3]=0),f===!0&&(r.fromBufferAttribute(B,q),M[z+Z+4]=r.x,M[z+Z+5]=r.y,M[z+Z+6]=r.z,M[z+Z+7]=0),_===!0&&(r.fromBufferAttribute(U,q),M[z+Z+8]=r.x,M[z+Z+9]=r.y,M[z+Z+10]=r.z,M[z+Z+11]=U.itemSize===4?r.w:1)}}h={count:p,texture:m,size:new ke(b,A)},i.set(a,h),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let f=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",f),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function rO(n,e,t,i,r){let s=new WeakMap;function o(l){let u=r.render.frame,p=l.geometry,h=e.get(l,p);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return h}function a(){s=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var sO={[$m]:"LINEAR_TONE_MAPPING",[Wm]:"REINHARD_TONE_MAPPING",[qm]:"CINEON_TONE_MAPPING",[jm]:"ACES_FILMIC_TONE_MAPPING",[Km]:"AGX_TONE_MAPPING",[Ym]:"NEUTRAL_TONE_MAPPING",[Xm]:"CUSTOM_TONE_MAPPING"};function oO(n,e,t,i,r,s){let o=new Bi(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new It;u.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ke([0,2,0,0,2,0],2));let p=new mh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new xe(u,p),d=new Do(-1,1,1,-1,0,1),f=null,_=null,g=!1,x,T=null,v=[],b=!1,A=performance.now();this.setSize=function(M,m){o.setSize(M,m),a!==null&&a.setSize(M,m),c!==null&&c.setSize(M,m);for(let S=0;S<v.length;S++){let D=v[S];D.setSize&&D.setSize(M,m)}},this.setEffects=function(M){v=M,b=v.length>0&&v[0].isRenderPass===!0;let m=o.width,S=o.height;v.length>0&&a===null&&(a=new Bi(m,S,{type:xr,depthBuffer:!1,stencilBuffer:!1}),c=new Bi(m,S,{type:xr,depthBuffer:!1,stencilBuffer:!1}));let D=r===!0&&v.some(P=>P.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&l===null&&(l=new vs(m,S),s===!0&&(l.format=Yr,l.type=Bo)),o.dispose(),o.depthTexture=D?l:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let P=0;P<v.length;P++){let N=v[P];N.setSize&&N.setSize(m,S),D&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(l)}},this.begin=function(M,m){if(g||M.toneMapping===Xr&&v.length===0)return!1;if(T=m,m!==null){let S=m.width,D=m.height;(o.width!==S||o.height!==D)&&this.setSize(S,D)}return b===!1&&M.setRenderTarget(o),x=M.toneMapping,M.toneMapping=Xr,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=x,g=!0;let m=performance.now(),S=(m-A)/1e3;A=m;let D=o,P=a;for(let N=0;N<v.length;N++){let B=v[N];B.enabled!==!1&&(B.render(M,P,D,S),B.needsSwap!==!1&&(D=P,P=P===a?c:a))}if(f!==M.outputColorSpace||_!==M.toneMapping){f=M.outputColorSpace,_=M.toneMapping,p.defines={},et.getTransfer(f)===kt&&(p.defines.SRGB_TRANSFER="");let N=sO[_];N&&(p.defines[N]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=D.texture,M.setRenderTarget(T),M.render(h,d),T=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),p.dispose()}}var pE=new In,hE=new vs(1,1),dE=new hl(1),fE=new nl,mE=new uh,gE=new pl,$w=[],Ww=[],qw=new Float32Array(16),jw=new Float32Array(9),Xw=new Float32Array(4);function tc(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=$w[r];if(s===void 0&&(s=new Float32Array(r),$w[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Fn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Un(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function xd(n,e){let t=Ww[e];t===void 0&&(t=new Int32Array(e),Ww[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function aO(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function cO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;n.uniform2fv(this.addr,e),Un(t,e)}}function lO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Fn(t,e))return;n.uniform3fv(this.addr,e),Un(t,e)}}function uO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;n.uniform4fv(this.addr,e),Un(t,e)}}function pO(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Fn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Un(t,e)}else{if(Fn(t,i))return;Xw.set(i),n.uniformMatrix2fv(this.addr,!1,Xw),Un(t,i)}}function hO(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Fn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Un(t,e)}else{if(Fn(t,i))return;jw.set(i),n.uniformMatrix3fv(this.addr,!1,jw),Un(t,i)}}function dO(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Fn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Un(t,e)}else{if(Fn(t,i))return;qw.set(i),n.uniformMatrix4fv(this.addr,!1,qw),Un(t,i)}}function fO(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function mO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;n.uniform2iv(this.addr,e),Un(t,e)}}function gO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Fn(t,e))return;n.uniform3iv(this.addr,e),Un(t,e)}}function xO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;n.uniform4iv(this.addr,e),Un(t,e)}}function yO(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function _O(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;n.uniform2uiv(this.addr,e),Un(t,e)}}function vO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Fn(t,e))return;n.uniform3uiv(this.addr,e),Un(t,e)}}function bO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;n.uniform4uiv(this.addr,e),Un(t,e)}}function yd(n){return n.version===0&&(n.compareFunction=ag,n.needsUpdate=!0),n}function MO(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=yd(hE):s=pE,t.setTexture2D(e||s,r)}function SO(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||mE,r)}function TO(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=yd(dE):s=gE,t.setTextureCube(e||s,r)}function wO(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||fE,r)}function EO(n){switch(n){case 5126:return aO;case 35664:return cO;case 35665:return lO;case 35666:return uO;case 35674:return pO;case 35675:return hO;case 35676:return dO;case 5124:case 35670:return fO;case 35667:case 35671:return mO;case 35668:case 35672:return gO;case 35669:case 35673:return xO;case 5125:return yO;case 36294:return _O;case 36295:return vO;case 36296:return bO;case 35678:case 36198:case 36298:case 36306:case 35682:return MO;case 35679:case 36299:case 36307:return SO;case 35680:case 36300:case 36308:case 36293:return TO;case 36289:case 36303:case 36311:case 36292:return wO}}function AO(n,e){n.uniform1fv(this.addr,e)}function IO(n,e){let t=tc(e,this.size,2);n.uniform2fv(this.addr,t)}function RO(n,e){let t=tc(e,this.size,3);n.uniform3fv(this.addr,t)}function CO(n,e){let t=tc(e,this.size,4);n.uniform4fv(this.addr,t)}function PO(n,e){let t=tc(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function LO(n,e){let t=tc(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function DO(n,e){let t=tc(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function OO(n,e){n.uniform1iv(this.addr,e)}function NO(n,e){n.uniform2iv(this.addr,e)}function FO(n,e){n.uniform3iv(this.addr,e)}function UO(n,e){n.uniform4iv(this.addr,e)}function kO(n,e){n.uniform1uiv(this.addr,e)}function BO(n,e){n.uniform2uiv(this.addr,e)}function zO(n,e){n.uniform3uiv(this.addr,e)}function GO(n,e){n.uniform4uiv(this.addr,e)}function HO(n,e,t){let i=this.cache,r=e.length,s=xd(t,r);Fn(i,s)||(n.uniform1iv(this.addr,s),Un(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=yd(hE):o=pE;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function VO(n,e,t){let i=this.cache,r=e.length,s=xd(t,r);Fn(i,s)||(n.uniform1iv(this.addr,s),Un(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||mE,s[o])}function $O(n,e,t){let i=this.cache,r=e.length,s=xd(t,r);Fn(i,s)||(n.uniform1iv(this.addr,s),Un(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=yd(dE):o=gE;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function WO(n,e,t){let i=this.cache,r=e.length,s=xd(t,r);Fn(i,s)||(n.uniform1iv(this.addr,s),Un(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||fE,s[o])}function qO(n){switch(n){case 5126:return AO;case 35664:return IO;case 35665:return RO;case 35666:return CO;case 35674:return PO;case 35675:return LO;case 35676:return DO;case 5124:case 35670:return OO;case 35667:case 35671:return NO;case 35668:case 35672:return FO;case 35669:case 35673:return UO;case 5125:return kO;case 36294:return BO;case 36295:return zO;case 36296:return GO;case 35678:case 36198:case 36298:case 36306:case 35682:return HO;case 35679:case 36299:case 36307:return VO;case 35680:case 36300:case 36308:case 36293:return $O;case 36289:case 36303:case 36311:case 36292:return WO}}var vg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=EO(t.type)}},bg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qO(t.type)}},Mg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},xg=/(\w+)(\])?(\[|\.)?/g;function Kw(n,e){n.seq.push(e),n.map[e.id]=e}function jO(n,e,t){let i=n.name,r=i.length;for(xg.lastIndex=0;;){let s=xg.exec(i),o=xg.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Kw(t,l===void 0?new vg(a,n,e):new bg(a,n,e));break}else{let p=t.map[a];p===void 0&&(p=new Mg(a),Kw(t,p)),t=p}}}var Qa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);jO(a,c,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function Yw(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var XO=37297,KO=0;function YO(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Zw=new tt;function ZO(n){et._getMatrix(Zw,et.workingColorSpace,n);let e=`mat3( ${Zw.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(n)){case el:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Jw(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+YO(n.getShaderSource(e),a)}else return s}function JO(n,e){let t=ZO(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var QO={[$m]:"Linear",[Wm]:"Reinhard",[qm]:"Cineon",[jm]:"ACESFilmic",[Km]:"AgX",[Ym]:"Neutral",[Xm]:"Custom"};function eN(n,e){let t=QO[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var hd=new F;function tN(){et.getLuminanceCoefficients(hd);let n=hd.x.toFixed(4),e=hd.y.toFixed(4),t=hd.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nN(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gl).join(`
`)}function iN(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function rN(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Gl(n){return n!==""}function Qw(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function eE(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var sN=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sg(n){return n.replace(sN,oN)}function oN(n,e){let t=yt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Sg(t)}var aN=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tE(n){return n.replace(aN,cN)}function cN(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function nE(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var lN={[Il]:"SHADOWMAP_TYPE_PCF",[ja]:"SHADOWMAP_TYPE_VSM"};function uN(n){return lN[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var pN={[to]:"ENVMAP_MODE_REFRACTION"};function hN(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":pN[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var dN={[Rl]:"ENVMAP_BLENDING_MULTIPLY",[gw]:"ENVMAP_BLENDING_MIX",[xw]:"ENVMAP_BLENDING_ADD"};function fN(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":dN[n.combine]||"ENVMAP_BLENDING_NONE"}function mN(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=uN(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=hN(t),p=fN(t),h=nN(t),d=iN(s),f=r.createProgram(),_,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Gl).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Gl).join(`
`),g.length>0&&(g+=`
`)):(_=[nE(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gl).join(`
`),g=[nE(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xr?"#define TONE_MAPPING":"",t.toneMapping!==Xr?yt.tonemapping_pars_fragment:"",t.toneMapping!==Xr?eN("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",yt.colorspace_pars_fragment,JO("linearToOutputTexel",t.outputColorSpace),tN(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Gl).join(`
`)),o=Sg(o),o=Qw(o,t),o=eE(o,t),a=Sg(a),a=Qw(a,t),a=eE(a,t),o=tE(o),a=tE(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===lg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let T=x+_+o,v=x+g+a,b=Yw(r,r.VERTEX_SHADER,T),A=Yw(r,r.FRAGMENT_SHADER,v);r.attachShader(f,b),r.attachShader(f,A),t.index0AttributeName!==void 0?r.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(f,0,"position"),r.linkProgram(f);function M(P){if(n.debug.checkShaderErrors){let N=r.getProgramInfoLog(f)||"",B=r.getShaderInfoLog(b)||"",U=r.getShaderInfoLog(A)||"",z=N.trim(),q=B.trim(),Z=U.trim(),j=!0,te=!0;if(r.getProgramParameter(f,r.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,f,b,A);else{let K=Jw(r,b,"vertex"),ae=Jw(r,A,"fragment");Je("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(f,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+z+`
`+K+`
`+ae)}else z!==""?qe("WebGLProgram: Program Info Log:",z):(q===""||Z==="")&&(te=!1);te&&(P.diagnostics={runnable:j,programLog:z,vertexShader:{log:q,prefix:_},fragmentShader:{log:Z,prefix:g}})}r.deleteShader(b),r.deleteShader(A),m=new Qa(r,f),S=rN(r,f)}let m;this.getUniforms=function(){return m===void 0&&M(this),m};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=r.getProgramParameter(f,XO)),D},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=KO++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=b,this.fragmentShader=A,this}var gN=0,Tg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new wg(e),t.set(e,i)),i}},wg=class{constructor(e){this.id=gN++,this.code=e,this.usedTimes=0}};function xN(n){return n===no||n===Fl||n===Ul}function yN(n,e,t,i,r,s){let o=new ka,a=new Tg,c=new Set,l=[],u=new Map,p=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(m){return c.add(m),m===0?"uv":`uv${m}`}function f(m,S,D,P,N,B){let U=P.fog,z=N.geometry,q=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?P.environment:null,Z=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,j=e.get(m.envMap||q,Z),te=h[m.type],K=i.precision;m.precision!==null&&(K=i.getMaxPrecision(m.precision),K!==m.precision&&qe("WebGLProgram.getParameters:",m.precision,"not supported, using",K,"instead."));let ae=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,de=ae!==void 0?ae.length:0,Te=0;z.morphAttributes.position!==void 0&&(Te=1),z.morphAttributes.normal!==void 0&&(Te=2),z.morphAttributes.color!==void 0&&(Te=3);let Ge,ne,ye,Se;if(te){let Ae=Qr[te];Ge=Ae.vertexShader,ne=Ae.fragmentShader}else{Ge=m.vertexShader,ne=m.fragmentShader;let Ae=a.getVertexShaderStage(m),ot=a.getFragmentShaderStage(m);a.update(m,Ae,ot),ye=Ae.id,Se=ot.id}let $e=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),Ve=N.isInstancedMesh===!0,Kt=N.isBatchedMesh===!0,Oe=!!m.map,at=!!m.matcap,St=!!j,ft=St&&j.isPMREMTexture===!0,hn=!!m.aoMap,zt=!!m.lightMap,Zn=!!m.bumpMap&&m.wireframe===!1,Gt=!!m.normalMap,vi=!!m.displacementMap,Tn=!!m.emissiveMap,Kn=!!m.metalnessMap,bi=!!m.roughnessMap,Jn=m.anisotropy>0,H=m.clearcoat>0,li=m.diffuseRoughness>0,We=m.dispersion>0,$t=m.retroreflectivity>0,be=m.iridescence>0,Wt=m.sheen>0,je=m.transmission>0,nt=Jn&&!!m.anisotropyMap,O=H&&!!m.clearcoatMap,I=H&&!!m.clearcoatNormalMap,X=H&&!!m.clearcoatRoughnessMap,ue=li&&!!m.diffuseRoughnessMap,re=be&&!!m.iridescenceMap,ge=be&&!!m.iridescenceThicknessMap,ve=Wt&&!!m.sheenColorMap,se=Wt&&!!m.sheenRoughnessMap,oe=!!m.specularMap,_e=!!m.specularColorMap,Ne=!!m.specularIntensityMap,k=je&&!!m.transmissionMap,ie=je&&!!m.thicknessMap,pe=!!m.gradientMap,fe=!!m.alphaMap,Me=m.alphaTest>0,Ee=!!m.alphaHash,Xe=!!m.extensions,le=Xr;m.toneMapped&&($e===null||$e.isXRRenderTarget===!0)&&(le=n.toneMapping);let st=ft?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,He={shaderID:te,shaderType:m.type,shaderName:m.name,vertexShader:Ge,fragmentShader:ne,defines:m.defines,customVertexShaderID:ye,customFragmentShaderID:Se,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:K,batching:Kt,batchingColor:Kt&&N._colorsTexture!==null,instancing:Ve,instancingColor:Ve&&N.instanceColor!==null,instancingMorph:Ve&&N.morphTexture!==null,outputColorSpace:$e===null?n.outputColorSpace:$e.isXRRenderTarget===!0?$e.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Oe,matcap:at,envMap:St,envMapMode:St&&j.mapping,envMapPMREM:ft,envMapMaxLod:ft?st.length-1:null,envMapSize:ft?st[0].width:null,aoMap:hn,lightMap:zt,bumpMap:Zn,normalMap:Gt,displacementMap:vi,emissiveMap:Tn,normalMapObjectSpace:Gt&&m.normalMapType===bw,normalMapTangentSpace:Gt&&m.normalMapType===Ja,packedNormalMap:Gt&&m.normalMapType===Ja&&xN(m.normalMap.format),metalnessMap:Kn,roughnessMap:bi,anisotropy:Jn,anisotropyMap:nt,clearcoat:H,clearcoatMap:O,clearcoatNormalMap:I,clearcoatRoughnessMap:X,diffuseRoughness:li,diffuseRoughnessMap:ue,dispersion:We,retroreflection:$t,iridescence:be,iridescenceMap:re,iridescenceThicknessMap:ge,sheen:Wt,sheenColorMap:ve,sheenRoughnessMap:se,specularMap:oe,specularColorMap:_e,specularIntensityMap:Ne,transmission:je,transmissionMap:k,thicknessMap:ie,gradientMap:pe,opaque:m.transparent===!1&&m.blending===Xa&&m.alphaToCoverage===!1,alphaMap:fe,alphaTest:Me,alphaHash:Ee,combine:m.combine,mapUv:Oe&&d(m.map.channel),aoMapUv:hn&&d(m.aoMap.channel),lightMapUv:zt&&d(m.lightMap.channel),bumpMapUv:Zn&&d(m.bumpMap.channel),normalMapUv:Gt&&d(m.normalMap.channel),displacementMapUv:vi&&d(m.displacementMap.channel),emissiveMapUv:Tn&&d(m.emissiveMap.channel),metalnessMapUv:Kn&&d(m.metalnessMap.channel),roughnessMapUv:bi&&d(m.roughnessMap.channel),anisotropyMapUv:nt&&d(m.anisotropyMap.channel),clearcoatMapUv:O&&d(m.clearcoatMap.channel),clearcoatNormalMapUv:I&&d(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&d(m.diffuseRoughnessMap.channel),iridescenceMapUv:re&&d(m.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&d(m.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&d(m.sheenColorMap.channel),sheenRoughnessMapUv:se&&d(m.sheenRoughnessMap.channel),specularMapUv:oe&&d(m.specularMap.channel),specularColorMapUv:_e&&d(m.specularColorMap.channel),specularIntensityMapUv:Ne&&d(m.specularIntensityMap.channel),transmissionMapUv:k&&d(m.transmissionMap.channel),thicknessMapUv:ie&&d(m.thicknessMap.channel),alphaMapUv:fe&&d(m.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Gt||Jn),vertexNormals:!!z.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!z.attributes.uv&&(Oe||fe),fog:!!U,useFog:m.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||z.attributes.normal===void 0&&Gt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:me,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:Te,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:le,decodeVideoTexture:Oe&&m.map.isVideoTexture===!0&&et.getTransfer(m.map.colorSpace)===kt,decodeVideoTextureEmissive:Tn&&m.emissiveMap.isVideoTexture===!0&&et.getTransfer(m.emissiveMap.colorSpace)===kt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ii,flipSided:m.side===yi,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Xe&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&m.extensions.multiDraw===!0||Kt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return He.vertexUv1s=c.has(1),He.vertexUv2s=c.has(2),He.vertexUv3s=c.has(3),c.clear(),He}function _(m){let S=[];if(m.shaderID?S.push(m.shaderID):(S.push(m.customVertexShaderID),S.push(m.customFragmentShaderID)),m.defines!==void 0)for(let D in m.defines)S.push(D),S.push(m.defines[D]);return m.isRawShaderMaterial===!1&&(g(S,m),x(S,m)),S.push(m.customProgramCacheKey),S.join()}function g(m,S){m.push(S.precision),m.push(S.outputColorSpace),m.push(S.envMapMode),m.push(S.envMapPMREM),m.push(S.envMapMaxLod),m.push(S.envMapSize),m.push(S.mapUv),m.push(S.alphaMapUv),m.push(S.lightMapUv),m.push(S.aoMapUv),m.push(S.bumpMapUv),m.push(S.normalMapUv),m.push(S.displacementMapUv),m.push(S.emissiveMapUv),m.push(S.metalnessMapUv),m.push(S.roughnessMapUv),m.push(S.anisotropyMapUv),m.push(S.clearcoatMapUv),m.push(S.clearcoatNormalMapUv),m.push(S.clearcoatRoughnessMapUv),m.push(S.diffuseRoughnessMapUv),m.push(S.iridescenceMapUv),m.push(S.iridescenceThicknessMapUv),m.push(S.sheenColorMapUv),m.push(S.sheenRoughnessMapUv),m.push(S.specularMapUv),m.push(S.specularColorMapUv),m.push(S.specularIntensityMapUv),m.push(S.transmissionMapUv),m.push(S.thicknessMapUv),m.push(S.combine),m.push(S.fogExp2),m.push(S.sizeAttenuation),m.push(S.morphTargetsCount),m.push(S.numSunLights),m.push(S.numDirLights),m.push(S.numPointLights),m.push(S.numSpotLights),m.push(S.numSpotLightMaps),m.push(S.numHemiLights),m.push(S.numRectAreaLights),m.push(S.numSunLightShadows),m.push(S.numDirLightShadows),m.push(S.numPointLightShadows),m.push(S.numSpotLightShadows),m.push(S.numSpotLightShadowsWithMaps),m.push(S.numLightProbeGrids),m.push(S.shadowMapType),m.push(S.toneMapping),m.push(S.numClippingPlanes),m.push(S.numClipIntersection),m.push(S.depthPacking)}function x(m,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function T(m){let S=h[m.type],D;if(S){let P=Qr[S];D=Uw.clone(P.uniforms)}else D=m.uniforms;return D}function v(m,S){let D=u.get(S);return D!==void 0?++D.usedTimes:(D=new mN(n,S,m,r),l.push(D),u.set(S,D)),D}function b(m){if(--m.usedTimes===0){let S=l.indexOf(m);l[S]=l[l.length-1],l.pop(),u.delete(m.cacheKey),m.destroy()}}function A(m){a.remove(m)}function M(){a.dispose()}return{getParameters:f,getProgramCacheKey:_,getUniforms:T,acquireProgram:v,releaseProgram:b,releaseShaderCache:A,programs:l,dispose:M}}function _N(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function vN(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function iE(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function rE(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,f,_,g,x){let T=n[e];return T===void 0?(T={id:h.id,object:h,geometry:d,material:f,materialVariant:o(h),groupOrder:_,renderOrder:h.renderOrder,z:g,group:x},n[e]=T):(T.id=h.id,T.object=h,T.geometry=d,T.material=f,T.materialVariant=o(h),T.groupOrder=_,T.renderOrder=h.renderOrder,T.z=g,T.group=x),e++,T}function c(h,d,f,_,g,x,T){T.reversedDepth===!0&&(g=-g);let v=a(h,d,f,_,g,x);f.transmission>0?i.push(v):f.transparent===!0?r.push(v):t.push(v)}function l(h,d,f,_,g,x){let T=a(h,d,f,_,g,x);f.transmission>0?i.unshift(T):f.transparent===!0?r.unshift(T):t.unshift(T)}function u(h,d){t.length>1&&t.sort(h||vN),i.length>1&&i.sort(d||iE),r.length>1&&r.sort(d||iE)}function p(){for(let h=e,d=n.length;h<d;h++){let f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:c,unshift:l,finish:p,sort:u}}function bN(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new rE,n.set(i,[o])):r>=s.length?(o=new rE,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function MN(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Pe};break;case"SpotLight":t={position:new F,direction:new F,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function SN(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var TN=0;function wN(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function EN(n){let e=new MN,t=SN(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new F,s=new Le,o=new Le;function a(l){let u=0,p=0,h=0,d=0,f=0,_=0,g=0,x=0,T=0,v=0,b=0,A=0,M=0,m=0,S=0,D=0;l.sort(wN);for(let N=0,B=l.length;N<B;N++){let U=l[N],z=U.color,q=U.intensity,Z=U.distance,j=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===no?j=U.shadow.map.texture:j=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=z.r*q,p+=z.g*q,h+=z.b*q;else if(U.isSunLight){let te=e.get(U);if(te.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let K=U.shadow,ae=t.get(U);ae.shadowIntensity=K.intensity,ae.shadowBias=K.bias,ae.shadowNormalBias=K.normalBias,ae.shadowRadius=K.radius,ae.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),i.sunShadow[f]=ae,i.sunShadowMap[f]=j;let de=K.getViewportCount();for(let Te=0;Te<de;Te++)i.sunShadowMatrix[_+Te]=K.getMatrix(Te),i.sunShadowCascade[_+Te]=K._cascadeData[Te];_+=de,f++}i.sun[d]=te,d++}else if(U.isDirectionalLight){let te=e.get(U);if(te.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let K=U.shadow,ae=t.get(U);ae.shadowIntensity=K.intensity,ae.shadowBias=K.bias,ae.shadowNormalBias=K.normalBias,ae.shadowRadius=K.radius,ae.shadowMapSize=K.mapSize,i.directionalShadow[g]=ae,i.directionalShadowMap[g]=j,i.directionalShadowMatrix[g]=U.shadow.matrix,A++}i.directional[g]=te,g++}else if(U.isSpotLight){let te=e.get(U);te.position.setFromMatrixPosition(U.matrixWorld),te.color.copy(z).multiplyScalar(q),te.distance=Z,te.coneCos=Math.cos(U.angle),te.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),te.decay=U.decay,i.spot[T]=te;let K=U.shadow;if(U.map&&(i.spotLightMap[S]=U.map,S++,K.updateMatrices(U),U.castShadow&&D++),i.spotLightMatrix[T]=K.matrix,U.castShadow){let ae=t.get(U);ae.shadowIntensity=K.intensity,ae.shadowBias=K.bias,ae.shadowNormalBias=K.normalBias,ae.shadowRadius=K.radius,ae.shadowMapSize=K.mapSize,i.spotShadow[T]=ae,i.spotShadowMap[T]=j,m++}T++}else if(U.isRectAreaLight){let te=e.get(U);te.color.copy(z).multiplyScalar(q),te.halfWidth.set(U.width*.5,0,0),te.halfHeight.set(0,U.height*.5,0),i.rectArea[v]=te,v++}else if(U.isPointLight){let te=e.get(U);if(te.color.copy(U.color).multiplyScalar(U.intensity),te.distance=U.distance,te.decay=U.decay,U.castShadow){let K=U.shadow,ae=t.get(U);ae.shadowIntensity=K.intensity,ae.shadowBias=K.bias,ae.shadowNormalBias=K.normalBias,ae.shadowRadius=K.radius,ae.shadowMapSize=K.mapSize,ae.shadowCameraNear=K.camera.near,ae.shadowCameraFar=K.camera.far,i.pointShadow[x]=ae,i.pointShadowMap[x]=j,i.pointShadowMatrix[x]=U.shadow.matrix,M++}i.point[x]=te,x++}else if(U.isHemisphereLight){let te=e.get(U);te.skyColor.copy(U.color).multiplyScalar(q),te.groundColor.copy(U.groundColor).multiplyScalar(q),i.hemi[b]=te,b++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ce.LTC_FLOAT_1,i.rectAreaLTC2=Ce.LTC_FLOAT_2):(i.rectAreaLTC1=Ce.LTC_HALF_1,i.rectAreaLTC2=Ce.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=p,i.ambient[2]=h;let P=i.hash;(P.sunLength!==d||P.directionalLength!==g||P.pointLength!==x||P.spotLength!==T||P.rectAreaLength!==v||P.hemiLength!==b||P.numSunShadows!==f||P.numDirectionalShadows!==A||P.numPointShadows!==M||P.numSpotShadows!==m||P.numSpotMaps!==S)&&(i.sun.length=d,i.directional.length=g,i.spot.length=T,i.rectArea.length=v,i.point.length=x,i.hemi.length=b,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+S-D,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=D,P.sunLength=d,P.directionalLength=g,P.pointLength=x,P.spotLength=T,P.rectAreaLength=v,P.hemiLength=b,P.numSunShadows=f,P.numDirectionalShadows=A,P.numPointShadows=M,P.numSpotShadows=m,P.numSpotMaps=S,i.version=TN++)}function c(l,u){let p=0,h=0,d=0,f=0,_=0,g=0,x=u.matrixWorldInverse;for(let T=0,v=l.length;T<v;T++){let b=l[T];if(b.isSunLight){let A=i.sun[p];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(x),p++}else if(b.isDirectionalLight){let A=i.directional[h];A.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(x),h++}else if(b.isSpotLight){let A=i.spot[f];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(x),A.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(x),f++}else if(b.isRectAreaLight){let A=i.rectArea[_];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(x),o.identity(),s.copy(b.matrixWorld),s.premultiply(x),o.extractRotation(s),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){let A=i.point[d];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(x),d++}else if(b.isHemisphereLight){let A=i.hemi[g];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(x),g++}}}return{setup:a,setupView:c,state:i}}function sE(n){let e=new EN(n),t=[],i=[],r=[];function s(p){u.camera=p,t.length=0,i.length=0,r.length=0}function o(p){p.isLightProbeGrid?r.push(p):t.push(p)}function a(p){i.push(p)}function c(){e.setup(t),r.sort((p,h)=>p.priority-h.priority||p.id-h.id)}function l(p){e.setupView(t,p)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function AN(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new sE(n),e.set(r,[a])):s>=o.length?(a=new sE(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var IN=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,RN=`uniform sampler2D shadow_pass;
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
}`,CN=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],PN=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],oE=new Le,zl=new F,yg=new F;function LN(n,e,t){let i=new Ks,r=new ke,s=new ke,o=new dt,a=new gh,c=new xh,l={},u=t.maxTextureSize,p={[jr]:yi,[yi]:jr,[Ii]:Ii},h=new Vr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:IN,fragmentShader:RN}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let f=new It;f.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new xe(f,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Il;let x=this.type;this.render=function(M,m,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===ZT&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Il);let D=n.getRenderTarget(),P=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Fo),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let U=x!==this.type;U&&m.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(q=>q.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,q=M.length;z<q;z++){let Z=M[z],j=Z.shadow;if(j===void 0){qe("WebGLShadowMap:",Z,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;r.copy(j.mapSize);let te=j.getFrameExtents();r.multiply(te),s.copy(j.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/te.x),r.x=s.x*te.x,j.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/te.y),r.y=s.y*te.y,j.mapSize.y=s.y));let K=n.state.buffers.depth.getReversed();if(j.camera._reversedDepth=K,j.map===null||U===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===ja){if(Z.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new Bi(r.x,r.y,{format:no,type:xr,minFilter:On,magFilter:On,generateMipmaps:!1}),j.map.texture.name=Z.name+".shadowMap",j.map.depthTexture=new vs(r.x,r.y,_i),j.map.depthTexture.name=Z.name+".shadowMapDepth",j.map.depthTexture.format=Br,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Xt,j.map.depthTexture.magFilter=Xt}else Z.isPointLight?(j.map=new Hl(r.x),j.map.depthTexture=new hl(r.x,gr)):(j.map=new Bi(r.x,r.y),j.map.depthTexture=new vs(r.x,r.y,gr)),j.map.depthTexture.name=Z.name+".shadowMap",j.map.depthTexture.format=Br,this.type===Il?(j.map.depthTexture.compareFunction=K?og:sg,j.map.depthTexture.minFilter=On,j.map.depthTexture.magFilter=On):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Xt,j.map.depthTexture.magFilter=Xt);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==r.x||j.map.height!==r.y)&&j.map.setSize(r.x,r.y);let ae=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();Z.isPointLight!==!0&&j.updateMatrices(Z,S);let de=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:S.layers;for(let Te=0;Te<ae;Te++){let Ge=j.getCamera(Te);if(Z.isPointLight){let ne=j.camera,ye=j.matrix,Se=Z.distance||ne.far;Se!==ne.far&&(ne.far=Se,ne.updateProjectionMatrix()),zl.setFromMatrixPosition(Z.matrixWorld),ne.position.copy(zl),yg.copy(ne.position),yg.add(CN[Te]),ne.up.copy(PN[Te]),ne.lookAt(yg),ne.updateMatrixWorld(),ye.makeTranslation(-zl.x,-zl.y,-zl.z),oE.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),j._frustum.setFromProjectionMatrix(oE,ne.coordinateSystem,ne.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)n.setRenderTarget(j.map,Te),n.clear();else{Te===0&&(n.setRenderTarget(j.map),n.clear());let ne=j.getViewport(Te);o.set(s.x*ne.x,s.y*ne.y,s.x*ne.z,s.y*ne.w),B.viewport(o)}i=j.getFrustum(Te),b(m,S,Ge,Z,de,this.type)}j.isPointLightShadow!==!0&&this.type===ja&&T(j,S),j.needsUpdate=!1}x=this.type,g.needsUpdate=!1,n.setRenderTarget(D,P,N)};function T(M,m){let S=e.update(_);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new Bi(r.x,r.y,{format:no,type:xr}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(m,null,S,h,_,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(m,null,S,d,_,null)}function v(M,m,S,D){let P=null,N=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)P=N;else if(P=S.isPointLight===!0?c:a,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let B=P.uuid,U=m.uuid,z=l[B];z===void 0&&(z={},l[B]=z);let q=z[U];q===void 0&&(q=P.clone(),z[U]=q,m.addEventListener("dispose",A)),P=q}if(P.visible=m.visible,P.wireframe=m.wireframe,D===ja?P.side=m.shadowSide!==null?m.shadowSide:m.side:P.side=m.shadowSide!==null?m.shadowSide:p[m.side],P.alphaMap=m.alphaMap,P.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,P.map=m.map,P.clipShadows=m.clipShadows,P.clippingPlanes=m.clippingPlanes,P.clipIntersection=m.clipIntersection,P.displacementMap=m.displacementMap,P.displacementScale=m.displacementScale,P.displacementBias=m.displacementBias,P.wireframeLinewidth=m.wireframeLinewidth,P.linewidth=m.linewidth,S.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let B=n.properties.get(P);B.light=S}return P}function b(M,m,S,D,P,N){if(M.visible===!1)return;if(M.layers.test(P)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&N===ja)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let z=e.update(M),q=M.material;if(Array.isArray(q)){let Z=z.groups;for(let j=0,te=Z.length;j<te;j++){let K=Z[j],ae=q[K.materialIndex];if(ae&&ae.visible){let de=v(M,ae,D,N);M.onBeforeShadow(n,M,m,S,z,de,K),n.renderBufferDirect(S,null,z,de,M,K),M.onAfterShadow(n,M,m,S,z,de,K)}}}else if(q.visible){let Z=v(M,q,D,N);M.onBeforeShadow(n,M,m,S,z,Z,null),n.renderBufferDirect(S,null,z,Z,M,null),M.onAfterShadow(n,M,m,S,z,Z,null)}}let U=M.children;for(let z=0,q=U.length;z<q;z++)b(U[z],m,S,D,P,N)}function A(M){M.target.removeEventListener("dispose",A);for(let S in l){let D=l[S],P=M.target.uuid;P in D&&(D[P].dispose(),delete D[P])}}}function DN(n,e){function t(){let k=!1,ie=new dt,pe=null,fe=new dt(0,0,0,0);return{setMask:function(Me){pe!==Me&&!k&&(n.colorMask(Me,Me,Me,Me),pe=Me)},setLocked:function(Me){k=Me},setClear:function(Me,Ee,Xe,le,st){st===!0&&(Me*=le,Ee*=le,Xe*=le),ie.set(Me,Ee,Xe,le),fe.equals(ie)===!1&&(n.clearColor(Me,Ee,Xe,le),fe.copy(ie))},reset:function(){k=!1,pe=null,fe.set(-1,0,0,0)}}}function i(){let k=!1,ie=!1,pe=null,fe=null,Me=null;return{setReversed:function(Ee){if(ie!==Ee){let Xe=e.get("EXT_clip_control");Ee?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),ie=Ee;let le=Me;Me=null,this.setClear(le)}},getReversed:function(){return ie},setTest:function(Ee){Ee?me(n.DEPTH_TEST):Ve(n.DEPTH_TEST)},setMask:function(Ee){pe!==Ee&&!k&&(n.depthMask(Ee),pe=Ee)},setFunc:function(Ee){if(ie&&(Ee=Pw[Ee]),fe!==Ee){switch(Ee){case th:n.depthFunc(n.NEVER);break;case nh:n.depthFunc(n.ALWAYS);break;case ih:n.depthFunc(n.LESS);break;case La:n.depthFunc(n.LEQUAL);break;case rh:n.depthFunc(n.EQUAL);break;case sh:n.depthFunc(n.GEQUAL);break;case oh:n.depthFunc(n.GREATER);break;case ah:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}fe=Ee}},setLocked:function(Ee){k=Ee},setClear:function(Ee){Me!==Ee&&(Me=Ee,ie&&(Ee=1-Ee),n.clearDepth(Ee))},reset:function(){k=!1,pe=null,fe=null,Me=null,ie=!1}}}function r(){let k=!1,ie=null,pe=null,fe=null,Me=null,Ee=null,Xe=null,le=null,st=null;return{setTest:function(He){k||(He?me(n.STENCIL_TEST):Ve(n.STENCIL_TEST))},setMask:function(He){ie!==He&&!k&&(n.stencilMask(He),ie=He)},setFunc:function(He,Ae,ot){(pe!==He||fe!==Ae||Me!==ot)&&(n.stencilFunc(He,Ae,ot),pe=He,fe=Ae,Me=ot)},setOp:function(He,Ae,ot){(Ee!==He||Xe!==Ae||le!==ot)&&(n.stencilOp(He,Ae,ot),Ee=He,Xe=Ae,le=ot)},setLocked:function(He){k=He},setClear:function(He){st!==He&&(n.clearStencil(He),st=He)},reset:function(){k=!1,ie=null,pe=null,fe=null,Me=null,Ee=null,Xe=null,le=null,st=null}}}let s=new t,o=new i,a=new r,c={},l=new WeakMap,u={},p={},h={},d=new WeakMap,f=[],_=null,g=!1,x=null,T=null,v=null,b=null,A=null,M=null,m=null,S=new Pe(0,0,0),D=0,P=!1,N=null,B=null,U=null,z=null,q=null,Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,te=0,K=n.getParameter(n.VERSION);K.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(K)[1]),j=te>=1):K.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),j=te>=2);let ae=null,de={},Te=n.getParameter(n.SCISSOR_BOX),Ge=n.getParameter(n.VIEWPORT),ne=new dt().fromArray(Te),ye=new dt().fromArray(Ge);function Se(k,ie,pe,fe){let Me=new Uint8Array(4),Ee=n.createTexture();n.bindTexture(k,Ee),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xe=0;Xe<pe;Xe++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(ie,0,n.RGBA,1,1,fe,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(ie+Xe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return Ee}let $e={};$e[n.TEXTURE_2D]=Se(n.TEXTURE_2D,n.TEXTURE_2D,1),$e[n.TEXTURE_CUBE_MAP]=Se(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$e[n.TEXTURE_2D_ARRAY]=Se(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$e[n.TEXTURE_3D]=Se(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),me(n.DEPTH_TEST),o.setFunc(La),Gt(!1),vi(km),me(n.CULL_FACE),zt(Fo);function me(k){u[k]!==!0&&(n.enable(k),u[k]=!0)}function Ve(k){u[k]!==!1&&(n.disable(k),u[k]=!1)}function Kt(k,ie){return k===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===ie&&h[n.READ_FRAMEBUFFER]===ie?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ie),h[n.DRAW_FRAMEBUFFER]=ie,h[n.READ_FRAMEBUFFER]=ie,!0):h[k]===ie?!1:(n.bindFramebuffer(k,ie),h[k]=ie,!0)}function Oe(k){return k===n.FRAMEBUFFER&&(k=n.DRAW_FRAMEBUFFER),h[k]||null}function at(k,ie){let pe=f,fe=!1;if(k){pe=d.get(ie),pe===void 0&&(pe=[],d.set(ie,pe));let Me=k.textures;if(pe.length!==Me.length||pe[0]!==n.COLOR_ATTACHMENT0){for(let Ee=0,Xe=Me.length;Ee<Xe;Ee++)pe[Ee]=n.COLOR_ATTACHMENT0+Ee;pe.length=Me.length,fe=!0}}else pe[0]!==n.BACK&&(pe[0]=n.BACK,fe=!0);fe&&n.drawBuffers(pe)}function St(k){return _!==k?(n.useProgram(k),_=k,!0):!1}let ft={[Uo]:n.FUNC_ADD,[QT]:n.FUNC_SUBTRACT,[ew]:n.FUNC_REVERSE_SUBTRACT};ft[tw]=n.MIN,ft[nw]=n.MAX;let hn={[iw]:n.ZERO,[rw]:n.ONE,[sw]:n.SRC_COLOR,[Hm]:n.SRC_ALPHA,[pw]:n.SRC_ALPHA_SATURATE,[lw]:n.DST_COLOR,[aw]:n.DST_ALPHA,[ow]:n.ONE_MINUS_SRC_COLOR,[Vm]:n.ONE_MINUS_SRC_ALPHA,[uw]:n.ONE_MINUS_DST_COLOR,[cw]:n.ONE_MINUS_DST_ALPHA,[hw]:n.CONSTANT_COLOR,[dw]:n.ONE_MINUS_CONSTANT_COLOR,[fw]:n.CONSTANT_ALPHA,[mw]:n.ONE_MINUS_CONSTANT_ALPHA};function zt(k,ie,pe,fe,Me,Ee,Xe,le,st,He){if(k===Fo){g===!0&&(Ve(n.BLEND),g=!1);return}if(g===!1&&(me(n.BLEND),g=!0),k!==JT){if(k!==x||He!==P){if((T!==Uo||A!==Uo)&&(n.blendEquation(n.FUNC_ADD),T=Uo,A=Uo),He)switch(k){case Xa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bm:n.blendFunc(n.ONE,n.ONE);break;case zm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gm:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Je("WebGLState: Invalid blending: ",k);break}else switch(k){case Xa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bm:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case zm:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gm:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",k);break}v=null,b=null,M=null,m=null,S.set(0,0,0),D=0,x=k,P=He}return}Me=Me||ie,Ee=Ee||pe,Xe=Xe||fe,(ie!==T||Me!==A)&&(n.blendEquationSeparate(ft[ie],ft[Me]),T=ie,A=Me),(pe!==v||fe!==b||Ee!==M||Xe!==m)&&(n.blendFuncSeparate(hn[pe],hn[fe],hn[Ee],hn[Xe]),v=pe,b=fe,M=Ee,m=Xe),(le.equals(S)===!1||st!==D)&&(n.blendColor(le.r,le.g,le.b,st),S.copy(le),D=st),x=k,P=!1}function Zn(k,ie){k.side===Ii?Ve(n.CULL_FACE):me(n.CULL_FACE);let pe=k.side===yi;ie&&(pe=!pe),Gt(pe),k.blending===Xa&&k.transparent===!1?zt(Fo):zt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),s.setMask(k.colorWrite);let fe=k.stencilWrite;a.setTest(fe),fe&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Kn(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?me(n.SAMPLE_ALPHA_TO_COVERAGE):Ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(k){N!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),N=k)}function vi(k){k!==KT?(me(n.CULL_FACE),k!==B&&(k===km?n.cullFace(n.BACK):k===YT?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ve(n.CULL_FACE),B=k}function Tn(k){k!==U&&(j&&n.lineWidth(k),U=k)}function Kn(k,ie,pe){k?(me(n.POLYGON_OFFSET_FILL),(z!==ie||q!==pe)&&(z=ie,q=pe,o.getReversed()&&(ie=-ie,pe=-pe),n.polygonOffset(ie,pe))):Ve(n.POLYGON_OFFSET_FILL)}function bi(k){k?me(n.SCISSOR_TEST):Ve(n.SCISSOR_TEST)}function Jn(k){k===void 0&&(k=n.TEXTURE0+Z-1),ae!==k&&(n.activeTexture(k),ae=k)}function H(k,ie,pe){pe===void 0&&(ae===null?pe=n.TEXTURE0+Z-1:pe=ae);let fe=de[pe];fe===void 0&&(fe={type:void 0,texture:void 0},de[pe]=fe),(fe.type!==k||fe.texture!==ie)&&(ae!==pe&&(n.activeTexture(pe),ae=pe),n.bindTexture(k,ie||$e[k]),fe.type=k,fe.texture=ie)}function li(){let k=de[ae];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function We(){try{n.compressedTexImage2D(...arguments)}catch(k){Je("WebGLState:",k)}}function $t(){try{n.compressedTexImage3D(...arguments)}catch(k){Je("WebGLState:",k)}}function be(){try{n.texSubImage2D(...arguments)}catch(k){Je("WebGLState:",k)}}function Wt(){try{n.texSubImage3D(...arguments)}catch(k){Je("WebGLState:",k)}}function je(){try{n.compressedTexSubImage2D(...arguments)}catch(k){Je("WebGLState:",k)}}function nt(){try{n.compressedTexSubImage3D(...arguments)}catch(k){Je("WebGLState:",k)}}function O(){try{n.texStorage2D(...arguments)}catch(k){Je("WebGLState:",k)}}function I(){try{n.texStorage3D(...arguments)}catch(k){Je("WebGLState:",k)}}function X(){try{n.texImage2D(...arguments)}catch(k){Je("WebGLState:",k)}}function ue(){try{n.texImage3D(...arguments)}catch(k){Je("WebGLState:",k)}}function re(k){return p[k]!==void 0?p[k]:n.getParameter(k)}function ge(k,ie){p[k]!==ie&&(n.pixelStorei(k,ie),p[k]=ie)}function ve(k){ne.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),ne.copy(k))}function se(k){ye.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),ye.copy(k))}function oe(k,ie){let pe=l.get(ie);pe===void 0&&(pe=new WeakMap,l.set(ie,pe));let fe=pe.get(k);fe===void 0&&(fe=n.getUniformBlockIndex(ie,k.name),n.uniformBlockBinding(ie,fe,fe),pe.set(k,fe))}function _e(k,ie,pe){let Me=l.get(ie).get(k);c[Me]!==pe&&(n.bindBufferBase(n.UNIFORM_BUFFER,Me,pe),c[Me]=pe)}function Ne(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},p={},ae=null,de={},h={},c={},d=new WeakMap,f=[],_=null,g=!1,x=null,T=null,v=null,b=null,A=null,M=null,m=null,S=new Pe(0,0,0),D=0,P=!1,N=null,B=null,U=null,z=null,q=null,ne.set(0,0,n.canvas.width,n.canvas.height),ye.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:me,disable:Ve,bindFramebuffer:Kt,getBoundFramebuffer:Oe,drawBuffers:at,useProgram:St,setBlending:zt,setMaterial:Zn,setFlipSided:Gt,setCullFace:vi,setLineWidth:Tn,setPolygonOffset:Kn,setScissorTest:bi,activeTexture:Jn,bindTexture:H,unbindTexture:li,compressedTexImage2D:We,compressedTexImage3D:$t,texImage2D:X,texImage3D:ue,pixelStorei:ge,getParameter:re,updateUBOMapping:oe,uniformBlockBinding:_e,texStorage2D:O,texStorage3D:I,texSubImage2D:be,texSubImage3D:Wt,compressedTexSubImage2D:je,compressedTexSubImage3D:nt,scissor:ve,viewport:se,reset:Ne}}function ON(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ke,u=new WeakMap,p=new Set,h,d=new WeakMap,f=new Set,_=new FinalizationRegistry(O=>f.delete(O)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(O,I){return g?new OffscreenCanvas(O,I):Na("canvas")}function T(O,I,X){let ue=1,re=nt(O);if((re.width>X||re.height>X)&&(ue=X/Math.max(re.width,re.height)),ue<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let ge=Math.floor(ue*re.width),ve=Math.floor(ue*re.height);h===void 0&&(h=x(ge,ve));let se=I?x(ge,ve):h;return se.width=ge,se.height=ve,se.getContext("2d").drawImage(O,0,0,ge,ve),qe("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+ge+"x"+ve+")."),se}else return"data"in O&&qe("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),O;return O}function v(O){return O.type===_i&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:O.generateMipmaps}function b(O){n.generateMipmap(O)}function A(O){return O.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?n.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(O,I,X,ue,re,ge=!1){if(O!==null){if(n[O]!==void 0)return n[O];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let ve;ue&&(ve=e.get("EXT_texture_norm16"),ve||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=I;if(I===n.RED&&(X===n.FLOAT&&(se=n.R32F),X===n.HALF_FLOAT&&(se=n.R16F),X===n.UNSIGNED_BYTE&&(se=n.R8),X===n.UNSIGNED_SHORT&&ve&&(se=ve.R16_EXT),X===n.SHORT&&ve&&(se=ve.R16_SNORM_EXT)),I===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(se=n.R8UI),X===n.UNSIGNED_SHORT&&(se=n.R16UI),X===n.UNSIGNED_INT&&(se=n.R32UI),X===n.BYTE&&(se=n.R8I),X===n.SHORT&&(se=n.R16I),X===n.INT&&(se=n.R32I)),I===n.RG&&(X===n.FLOAT&&(se=n.RG32F),X===n.HALF_FLOAT&&(se=n.RG16F),X===n.UNSIGNED_BYTE&&(se=n.RG8),X===n.UNSIGNED_SHORT&&ve&&(se=ve.RG16_EXT),X===n.SHORT&&ve&&(se=ve.RG16_SNORM_EXT)),I===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(se=n.RG8UI),X===n.UNSIGNED_SHORT&&(se=n.RG16UI),X===n.UNSIGNED_INT&&(se=n.RG32UI),X===n.BYTE&&(se=n.RG8I),X===n.SHORT&&(se=n.RG16I),X===n.INT&&(se=n.RG32I)),I===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(se=n.RGB8UI),X===n.UNSIGNED_SHORT&&(se=n.RGB16UI),X===n.UNSIGNED_INT&&(se=n.RGB32UI),X===n.BYTE&&(se=n.RGB8I),X===n.SHORT&&(se=n.RGB16I),X===n.INT&&(se=n.RGB32I)),I===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(se=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(se=n.RGBA16UI),X===n.UNSIGNED_INT&&(se=n.RGBA32UI),X===n.BYTE&&(se=n.RGBA8I),X===n.SHORT&&(se=n.RGBA16I),X===n.INT&&(se=n.RGBA32I)),I===n.RGB&&(X===n.UNSIGNED_SHORT&&ve&&(se=ve.RGB16_EXT),X===n.SHORT&&ve&&(se=ve.RGB16_SNORM_EXT),X===n.UNSIGNED_INT_5_9_9_9_REV&&(se=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(se=n.R11F_G11F_B10F)),I===n.RGBA){let oe=ge?el:et.getTransfer(re);X===n.FLOAT&&(se=n.RGBA32F),X===n.HALF_FLOAT&&(se=n.RGBA16F),X===n.UNSIGNED_BYTE&&(se=oe===kt?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT&&ve&&(se=ve.RGBA16_EXT),X===n.SHORT&&ve&&(se=ve.RGBA16_SNORM_EXT),X===n.UNSIGNED_SHORT_4_4_4_4&&(se=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(se=n.RGB5_A1)}return(se===n.R16F||se===n.R32F||se===n.RG16F||se===n.RG32F||se===n.RGBA16F||se===n.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function m(O,I){let X;return O?I===null||I===gr||I===Bo?X=n.DEPTH24_STENCIL8:I===_i?X=n.DEPTH32F_STENCIL8:I===Ya&&(X=n.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===gr||I===Bo?X=n.DEPTH_COMPONENT24:I===_i?X=n.DEPTH_COMPONENT32F:I===Ya&&(X=n.DEPTH_COMPONENT16),X}function S(O,I){return v(O)===!0||O.isFramebufferTexture&&O.minFilter!==Xt&&O.minFilter!==On?Math.log2(Math.max(I.width,I.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?I.mipmaps.length:1}function D(O){let I=new WeakRef(O);i.get(O).__ref=I,f.add(I),_.register(O,I,I)}function P(O){let I=i.get(O).__ref;I!==void 0&&(f.delete(I),_.unregister(I))}function N(O){U(O.target)}function B(O){z(O.target)}function U(O){O.removeEventListener("dispose",N),P(O),Z(O),O.isVideoTexture&&u.delete(O),O.isHTMLTexture&&p.delete(O)}function z(O){O.removeEventListener("dispose",B),P(O),te(O)}function q(){for(let O of f){let I=O.deref();I!==void 0&&(I.isRenderTarget===!0?z(I):U(I))}f.clear(),p.clear()}function Z(O){let I=i.get(O);if(I.__webglInit===void 0)return;let X=O.source,ue=d.get(X);if(ue){let re=ue[I.__cacheKey];re.usedTimes--,re.usedTimes===0&&j(O),Object.keys(ue).length===0&&d.delete(X)}i.remove(O)}function j(O){let I=i.get(O);n.deleteTexture(I.__webglTexture);let X=O.source,ue=d.get(X);delete ue[I.__cacheKey],o.memory.textures--}function te(O){let I=i.get(O);I.__depthDisposeCallback&&I.__depthDisposeCallback();let X=O.depthTexture;if(X&&X.renderTarget===O&&U(X),O.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(I.__webglFramebuffer[re]))for(let ge=0;ge<I.__webglFramebuffer[re].length;ge++)n.deleteFramebuffer(I.__webglFramebuffer[re][ge]);else n.deleteFramebuffer(I.__webglFramebuffer[re]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[re])}else{if(Array.isArray(I.__webglFramebuffer))for(let re=0;re<I.__webglFramebuffer.length;re++)n.deleteFramebuffer(I.__webglFramebuffer[re]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let re=0;re<I.__webglColorRenderbuffer.length;re++)I.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[re]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let ue=O.textures;for(let re=0,ge=ue.length;re<ge;re++){let ve=i.get(ue[re]);ve.__webglTexture&&(n.deleteTexture(ve.__webglTexture),o.memory.textures--),i.remove(ue[re])}i.remove(O)}let K=0;function ae(){K=0}function de(){return K}function Te(O){K=O}function Ge(){let O=K;return O>=r.maxTextures&&qe("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+r.maxTextures),K+=1,O}function ne(O){let I=[];return I.push(O.wrapS),I.push(O.wrapT),I.push(O.wrapR||0),I.push(O.magFilter),I.push(O.minFilter),I.push(O.anisotropy),I.push(O.internalFormat),I.push(O.format),I.push(O.type),I.push(O.generateMipmaps),I.push(O.mipmapsAutoUpdate),I.push(O.premultiplyAlpha),I.push(O.flipY),I.push(O.unpackAlignment),I.push(O.colorSpace),I.join()}function ye(O,I){let X=i.get(O);if(O.isVideoTexture&&Wt(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&X.__version!==O.version){let ue=O.image;if(ue===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{zt(X,O,I);return}}else O.isExternalTexture&&(X.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+I)}function Se(O,I){let X=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&X.__version!==O.version){zt(X,O,I);return}else O.isExternalTexture&&(X.__webglTexture=O.sourceTexture?O.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+I)}function $e(O,I){let X=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&X.__version!==O.version){zt(X,O,I);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+I)}function me(O,I){let X=i.get(O);if(O.version>0&&X.__version!==O.version){Zn(X,O,I);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+I)}let Ve={[ur]:n.REPEAT,[mi]:n.CLAMP_TO_EDGE,[Da]:n.MIRRORED_REPEAT},Kt={[Xt]:n.NEAREST,[Ka]:n.NEAREST_MIPMAP_NEAREST,[Pl]:n.NEAREST_MIPMAP_LINEAR,[On]:n.LINEAR,[Eh]:n.LINEAR_MIPMAP_NEAREST,[Kr]:n.LINEAR_MIPMAP_LINEAR},Oe={[Sw]:n.NEVER,[ag]:n.ALWAYS,[Tw]:n.LESS,[sg]:n.LEQUAL,[ww]:n.EQUAL,[og]:n.GEQUAL,[Ew]:n.GREATER,[Aw]:n.NOTEQUAL};function at(O,I){let X=I.magFilter,ue=I.minFilter;if(I.type===_i&&I.format!==Br&&I.format!==Yr&&e.has("OES_texture_float_linear")===!1&&((X!==Xt||ue!==Xt&&ue!==Ka)&&ji("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),X=Xt,ue=ue!==Xt&&ue!==On&&I.mipmaps.length>0?Ka:Xt),n.texParameteri(O,n.TEXTURE_WRAP_S,Ve[I.wrapS]),n.texParameteri(O,n.TEXTURE_WRAP_T,Ve[I.wrapT]),(O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY)&&n.texParameteri(O,n.TEXTURE_WRAP_R,Ve[I.wrapR]),n.texParameteri(O,n.TEXTURE_MAG_FILTER,Kt[X]),n.texParameteri(O,n.TEXTURE_MIN_FILTER,Kt[ue]),I.compareFunction&&(n.texParameteri(O,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(O,n.TEXTURE_COMPARE_FUNC,Oe[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Xt||I.minFilter!==Pl&&I.minFilter!==Kr||I.type===_i&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let re=e.get("EXT_texture_filter_anisotropic");n.texParameterf(O,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,r.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function St(O,I){let X=!1;O.__webglInit===void 0&&(O.__webglInit=!0,I.addEventListener("dispose",N),D(I));let ue=I.source,re=d.get(ue);re===void 0&&(re={},d.set(ue,re));let ge=ne(I);if(ge!==O.__cacheKey){re[ge]===void 0&&(re[ge]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),re[ge].usedTimes++;let ve=re[O.__cacheKey];ve!==void 0&&(re[O.__cacheKey].usedTimes--,ve.usedTimes===0&&j(I)),O.__cacheKey=ge,O.__webglTexture=re[ge].texture}return X}function ft(O,I,X){return Math.floor(Math.floor(O/X)/I)}function hn(O,I,X,ue){let ge=O.updateRanges;if(ge.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,X,ue,I.data);else{ge.sort((Ne,k)=>Ne.start-k.start);let ve=0;for(let Ne=1;Ne<ge.length;Ne++){let k=ge[ve],ie=ge[Ne],pe=k.start+k.count,fe=ft(ie.start,I.width,4),Me=ft(k.start,I.width,4);ie.start<=pe+1&&fe===Me&&ft(ie.start+ie.count-1,I.width,4)===fe?k.count=Math.max(k.count,ie.start+ie.count-k.start):(++ve,ge[ve]=ie)}ge.length=ve+1;let se=t.getParameter(n.UNPACK_ROW_LENGTH),oe=t.getParameter(n.UNPACK_SKIP_PIXELS),_e=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let Ne=0,k=ge.length;Ne<k;Ne++){let ie=ge[Ne],pe=Math.floor(ie.start/4),fe=Math.ceil(ie.count/4),Me=pe%I.width,Ee=Math.floor(pe/I.width),Xe=fe,le=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Me),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ee),t.texSubImage2D(n.TEXTURE_2D,0,Me,Ee,Xe,le,X,ue,I.data)}O.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,se),t.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(n.UNPACK_SKIP_ROWS,_e)}}function zt(O,I,X){let ue=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(ue=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(ue=n.TEXTURE_3D);let re=St(O,I),ge=I.source;t.bindTexture(ue,O.__webglTexture,n.TEXTURE0+X);let ve=i.get(ge);if(ge.version!==ve.__version||re===!0){if(t.activeTexture(n.TEXTURE0+X),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let le=et.getPrimaries(et.workingColorSpace),st=I.colorSpace===As?null:et.getPrimaries(I.colorSpace),He=I.colorSpace===As||le===st?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment);let oe=T(I.image,!1,r.maxTextureSize);oe=je(I,oe);let _e=s.convert(I.format,I.colorSpace),Ne=s.convert(I.type),k=M(I.internalFormat,_e,Ne,I.normalized,I.colorSpace,I.isVideoTexture);at(ue,I);let ie,pe=I.mipmaps,fe=I.isVideoTexture!==!0,Me=ve.__version===void 0||re===!0,Ee=ge.dataReady,Xe=S(I,oe);if(I.isDepthTexture)k=m(I.format===Yr,I.type),Me&&(fe?t.texStorage2D(n.TEXTURE_2D,1,k,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,k,oe.width,oe.height,0,_e,Ne,null));else if(I.isDataTexture)if(pe.length>0){fe&&Me&&t.texStorage2D(n.TEXTURE_2D,Xe,k,pe[0].width,pe[0].height);for(let le=0,st=pe.length;le<st;le++)ie=pe[le],fe?Ee&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,ie.width,ie.height,_e,Ne,ie.data):t.texImage2D(n.TEXTURE_2D,le,k,ie.width,ie.height,0,_e,Ne,ie.data);I.generateMipmaps=!1}else fe?(Me&&t.texStorage2D(n.TEXTURE_2D,Xe,k,oe.width,oe.height),Ee&&hn(I,oe,_e,Ne)):t.texImage2D(n.TEXTURE_2D,0,k,oe.width,oe.height,0,_e,Ne,oe.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){fe&&Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,k,pe[0].width,pe[0].height,oe.depth);for(let le=0,st=pe.length;le<st;le++)if(ie=pe[le],I.format!==Xi)if(_e!==null)if(fe){if(Ee)if(I.layerUpdates.size>0){let He=gg(ie.width,ie.height,I.format,I.type);for(let Ae of I.layerUpdates){let ot=ie.data.subarray(Ae*He/ie.data.BYTES_PER_ELEMENT,(Ae+1)*He/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,Ae,ie.width,ie.height,1,_e,ot)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,ie.width,ie.height,oe.depth,_e,ie.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,k,ie.width,ie.height,oe.depth,0,ie.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?Ee&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,ie.width,ie.height,oe.depth,_e,Ne,ie.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,k,ie.width,ie.height,oe.depth,0,_e,Ne,ie.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{fe&&Me&&t.texStorage2D(n.TEXTURE_2D,Xe,k,pe[0].width,pe[0].height);for(let le=0,st=pe.length;le<st;le++)ie=pe[le],I.format!==Xi?_e!==null?fe?Ee&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,ie.width,ie.height,_e,ie.data):t.compressedTexImage2D(n.TEXTURE_2D,le,k,ie.width,ie.height,0,ie.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?Ee&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,ie.width,ie.height,_e,Ne,ie.data):t.texImage2D(n.TEXTURE_2D,le,k,ie.width,ie.height,0,_e,Ne,ie.data)}else if(I.isDataArrayTexture)if(fe){if(Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Xe,k,oe.width,oe.height,oe.depth),Ee)if(I.layerUpdates.size>0){let le=gg(oe.width,oe.height,I.format,I.type);for(let st of I.layerUpdates){let He=oe.data.subarray(st*le/oe.data.BYTES_PER_ELEMENT,(st+1)*le/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,st,oe.width,oe.height,1,_e,Ne,He)}I.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,_e,Ne,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,k,oe.width,oe.height,oe.depth,0,_e,Ne,oe.data);else if(I.isData3DTexture)fe?(Me&&t.texStorage3D(n.TEXTURE_3D,Xe,k,oe.width,oe.height,oe.depth),Ee&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,_e,Ne,oe.data)):t.texImage3D(n.TEXTURE_3D,0,k,oe.width,oe.height,oe.depth,0,_e,Ne,oe.data);else if(I.isFramebufferTexture){if(Me)if(fe)t.texStorage2D(n.TEXTURE_2D,Xe,k,oe.width,oe.height);else{let le=oe.width,st=oe.height;for(let He=0;He<Xe;He++)t.texImage2D(n.TEXTURE_2D,He,k,le,st,0,_e,Ne,null),le>>=1,st>>=1}}else if(I.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let le=n.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),oe.hasAttribute("drawable")||oe.setAttribute("drawable",""),oe.parentNode!==le){le.appendChild(oe),p.add(I),le.onpaint=ot=>{let an=ot.changedElements;for(let Li of p)an.includes(Li.image)&&(Li.needsUpdate=!0)},le.requestPaint();return}let st;try{st=le.getElementImageDefaultSize(oe)}catch(ot){if(ot.name!=="InvalidStateError")throw ot;le.requestPaint();return}let He=Math.ceil(st.width),Ae=Math.ceil(st.height);if(He===0||Ae===0)return;(Me||O.__width!==He||O.__height!==Ae)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,He,Ae,0,n.RGBA,n.UNSIGNED_BYTE,null),O.__width=He,O.__height=Ae),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,oe,{width:He,height:Ae}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(pe.length>0){if(fe&&Me){let le=nt(pe[0]);t.texStorage2D(n.TEXTURE_2D,Xe,k,le.width,le.height)}for(let le=0,st=pe.length;le<st;le++)ie=pe[le],fe?Ee&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,_e,Ne,ie):t.texImage2D(n.TEXTURE_2D,le,k,_e,Ne,ie);I.generateMipmaps=!1}else if(fe){if(Me){let le=nt(oe);t.texStorage2D(n.TEXTURE_2D,Xe,k,le.width,le.height)}Ee&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,Ne,oe)}else t.texImage2D(n.TEXTURE_2D,0,k,_e,Ne,oe);v(I)&&I.mipmapsAutoUpdate===!0&&b(ue),ve.__version=ge.version,I.onUpdate&&I.onUpdate(I)}O.__version=I.version}function Zn(O,I,X){if(I.image.length!==6)return;let ue=St(O,I),re=I.source;t.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+X);let ge=i.get(re);if(re.version!==ge.__version||ue===!0){t.activeTexture(n.TEXTURE0+X);let ve=et.getPrimaries(et.workingColorSpace),se=I.colorSpace===As?null:et.getPrimaries(I.colorSpace),oe=I.colorSpace===As||ve===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let _e=I.isCompressedTexture||I.image[0].isCompressedTexture,Ne=I.image[0]&&I.image[0].isDataTexture,k=[];for(let Ae=0;Ae<6;Ae++)!_e&&!Ne?k[Ae]=T(I.image[Ae],!0,r.maxCubemapSize):k[Ae]=Ne?I.image[Ae].image:I.image[Ae],k[Ae]=je(I,k[Ae]);let ie=k[0],pe=s.convert(I.format,I.colorSpace),fe=s.convert(I.type),Me=M(I.internalFormat,pe,fe,I.normalized,I.colorSpace),Ee=I.isVideoTexture!==!0,Xe=ge.__version===void 0||ue===!0,le=re.dataReady,st=S(I,ie);at(n.TEXTURE_CUBE_MAP,I);let He;if(I.isDepthTexture){if(Me=m(I.format===Yr,I.type),Xe)if(Ee)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Me,ie.width,ie.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Me,ie.width,ie.height,0,pe,fe,null)}else if(_e){Ee&&Xe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,st,Me,ie.width,ie.height);for(let Ae=0;Ae<6;Ae++){He=k[Ae].mipmaps;for(let ot=0;ot<He.length;ot++){let an=He[ot];I.format!==Xi?pe!==null?Ee?le&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ot,0,0,an.width,an.height,pe,an.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ot,Me,an.width,an.height,0,an.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ee?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ot,0,0,an.width,an.height,pe,fe,an.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ot,Me,an.width,an.height,0,pe,fe,an.data)}}}else{if(He=I.mipmaps,Ee&&Xe){He.length>0&&st++;let Ae=nt(k[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,st,Me,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(Ne){Ee?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,k[Ae].width,k[Ae].height,pe,fe,k[Ae].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Me,k[Ae].width,k[Ae].height,0,pe,fe,k[Ae].data);for(let ot=0;ot<He.length;ot++){let Li=He[ot].image[Ae].image;Ee?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ot+1,0,0,Li.width,Li.height,pe,fe,Li.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ot+1,Me,Li.width,Li.height,0,pe,fe,Li.data)}}else{Ee?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,pe,fe,k[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Me,pe,fe,k[Ae]);for(let ot=0;ot<He.length;ot++){let an=He[ot];Ee?le&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ot+1,0,0,pe,fe,an.image[Ae]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ot+1,Me,pe,fe,an.image[Ae])}}}v(I)&&I.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),ge.__version=re.version,I.onUpdate&&I.onUpdate(I)}O.__version=I.version}function Gt(O,I,X,ue,re,ge){let ve=s.convert(X.format,X.colorSpace),se=s.convert(X.type),oe=M(X.internalFormat,ve,se,X.normalized,X.colorSpace),_e=i.get(I),Ne=i.get(X);if(Ne.__renderTarget=I,!_e.__hasExternalTextures){let k=Math.max(1,I.width>>ge),ie=Math.max(1,I.height>>ge);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,ge,oe,k,ie,I.depth,0,ve,se,null):t.texImage2D(re,ge,oe,k,ie,0,ve,se,null)}t.bindFramebuffer(n.FRAMEBUFFER,O),be(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ue,re,Ne.__webglTexture,0,$t(I)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ue,re,Ne.__webglTexture,ge),t.bindFramebuffer(n.FRAMEBUFFER,null)}function vi(O,I,X){if(n.bindRenderbuffer(n.RENDERBUFFER,O),I.depthBuffer){let ue=I.depthTexture,re=ue&&ue.isDepthTexture?ue.type:null,ge=m(I.stencilBuffer,re),ve=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;be(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$t(I),ge,I.width,I.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,$t(I),ge,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,ge,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,O)}else{let ue=I.textures;for(let re=0;re<ue.length;re++){let ge=ue[re],ve=s.convert(ge.format,ge.colorSpace),se=s.convert(ge.type),oe=M(ge.internalFormat,ve,se,ge.normalized,ge.colorSpace);be(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$t(I),oe,I.width,I.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,$t(I),oe,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,oe,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Tn(O,I,X){let ue=I.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,O),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=i.get(I.depthTexture);re.__renderTarget=I;let ge=ue?I.depthTexture.image[0]:I.depthTexture.image;(!re.__webglTexture||ge.width!==I.width||ge.height!==I.height)&&(ge.width=I.width,ge.height=I.height,I.depthTexture.needsUpdate=!0),ue?me(I.depthTexture,0):ye(I.depthTexture,0);let ve=re.__webglTexture,se=$t(I),oe=ue?n.TEXTURE_CUBE_MAP_POSITIVE_X+X:n.TEXTURE_2D,_e=I.depthTexture.format===Yr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(I.depthTexture.format===Br)be(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,oe,ve,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,_e,oe,ve,0);else if(I.depthTexture.format===Yr)be(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_e,oe,ve,0,se):n.framebufferTexture2D(n.FRAMEBUFFER,_e,oe,ve,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Kn(O){let I=i.get(O),X=O.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==O.depthTexture){let ue=O.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),ue){let re=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,ue.removeEventListener("dispose",re)};ue.addEventListener("dispose",re),I.__depthDisposeCallback=re}I.__boundDepthTexture=ue}if(O.depthTexture&&!I.__autoAllocateDepthBuffer)if(X)for(let ue=0;ue<6;ue++)Tn(I.__webglFramebuffer[ue],O,ue);else O.texture.mipmaps.length>0?Tn(I.__webglFramebuffer[0],O,0):Tn(I.__webglFramebuffer,O,0);else if(X){I.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[ue]),I.__webglDepthbuffer[ue]===void 0)I.__webglDepthbuffer[ue]=n.createRenderbuffer(),vi(I.__webglDepthbuffer[ue],O,!1);else{let re=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=I.__webglDepthbuffer[ue];n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,ge)}}else if(O.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),vi(I.__webglDepthbuffer,O,!1);else{let re=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,ge)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function bi(O,I,X){let ue=i.get(O);I!==void 0&&Gt(ue.__webglFramebuffer,O,O.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Kn(O)}function Jn(O){let I=O.texture,X=i.get(O),ue=i.get(I);O.addEventListener("dispose",B),D(O);let re=O.textures,ge=O.isWebGLCubeRenderTarget===!0,ve=re.length>1;if(ve||(ue.__webglTexture===void 0&&(ue.__webglTexture=n.createTexture()),ue.__version=I.version,o.memory.textures++),ge){X.__webglFramebuffer=[];for(let se=0;se<6;se++)if(I.mipmaps.length>0){X.__webglFramebuffer[se]=[];for(let oe=0;oe<I.mipmaps.length;oe++)X.__webglFramebuffer[se][oe]=n.createFramebuffer()}else X.__webglFramebuffer[se]=n.createFramebuffer()}else{if(I.mipmaps.length>0){X.__webglFramebuffer=[];for(let se=0;se<I.mipmaps.length;se++)X.__webglFramebuffer[se]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(ve)for(let se=0,oe=re.length;se<oe;se++){let _e=i.get(re[se]);_e.__webglTexture===void 0&&(_e.__webglTexture=n.createTexture(),o.memory.textures++)}if(O.samples>0&&be(O)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let se=0;se<re.length;se++){let oe=re[se];X.__webglColorRenderbuffer[se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[se]);let _e=s.convert(oe.format,oe.colorSpace),Ne=s.convert(oe.type),k=M(oe.internalFormat,_e,Ne,oe.normalized,oe.colorSpace,O.isXRRenderTarget===!0),ie=$t(O);n.renderbufferStorageMultisample(n.RENDERBUFFER,ie,k,O.width,O.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,X.__webglColorRenderbuffer[se])}n.bindRenderbuffer(n.RENDERBUFFER,null),O.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),vi(X.__webglDepthRenderbuffer,O,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ge){t.bindTexture(n.TEXTURE_CUBE_MAP,ue.__webglTexture),at(n.TEXTURE_CUBE_MAP,I);for(let se=0;se<6;se++)if(I.mipmaps.length>0)for(let oe=0;oe<I.mipmaps.length;oe++)Gt(X.__webglFramebuffer[se][oe],O,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,oe);else Gt(X.__webglFramebuffer[se],O,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);v(I)?b(n.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),t.unbindTexture()}else if(ve){for(let se=0,oe=re.length;se<oe;se++){let _e=re[se],Ne=i.get(_e),k=n.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(k=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(k,Ne.__webglTexture),at(k,_e),Gt(X.__webglFramebuffer,O,_e,n.COLOR_ATTACHMENT0+se,k,0),v(_e)&&b(k)}t.unbindTexture()}else{let se=n.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(se=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,ue.__webglTexture),at(se,I),I.mipmaps.length>0)for(let oe=0;oe<I.mipmaps.length;oe++)Gt(X.__webglFramebuffer[oe],O,I,n.COLOR_ATTACHMENT0,se,oe);else Gt(X.__webglFramebuffer,O,I,n.COLOR_ATTACHMENT0,se,0);v(I)?b(se):I.mipmaps.length>0&&n.texParameteri(se,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),t.unbindTexture()}O.depthBuffer&&Kn(O)}function H(O){let I=O.textures;for(let X=0,ue=I.length;X<ue;X++){let re=I[X];if(v(re)&&re.mipmapsAutoUpdate===!0){let ge=A(O),ve=i.get(re).__webglTexture;t.bindTexture(ge,ve),b(ge),t.unbindTexture()}}}let li=[];function We(O){if(O.samples>0){if(be(O)===!1){let I=O.textures,X=O.width,ue=O.height,re=n.COLOR_BUFFER_BIT,ge=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=i.get(O),se=I.length>1;if(se)for(let _e=0;_e<I.length;_e++)t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let _e=0;_e<I.length;_e++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ve.__webglColorRenderbuffer[_e]);let Ne=i.get(I[_e]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ne,0)}n.blitFramebuffer(0,0,X,ue,0,0,X,ue,re,n.NEAREST),c===!0&&(li.length=0,li.push(n.COLOR_ATTACHMENT0+_e),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&li.push(ge),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,li))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),se)for(let _e=0;_e<I.length;_e++){t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.RENDERBUFFER,ve.__webglColorRenderbuffer[_e]);let Ne=i.get(I[_e]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ve.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_e,n.TEXTURE_2D,Ne,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&c){let I=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function $t(O){return Math.min(r.maxSamples,O.samples)}function be(O){let I=i.get(O);return O.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Wt(O){let I=o.render.frame;u.get(O)!==I&&(u.set(O,I),O.update())}function je(O,I){let X=O.colorSpace,ue=O.format,re=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||X!==gi&&X!==As&&(et.getTransfer(X)===kt?(ue!==Xi||re!==Ri)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",X)),I}function nt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(l.width=O.naturalWidth||O.width,l.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(l.width=O.displayWidth,l.height=O.displayHeight):(l.width=O.width,l.height=O.height),l}this.allocateTextureUnit=Ge,this.resetTextureUnits=ae,this.getTextureUnits=de,this.setTextureUnits=Te,this.setTexture2D=ye,this.setTexture2DArray=Se,this.setTexture3D=$e,this.setTextureCube=me,this.rebindTextures=bi,this.setupRenderTarget=Jn,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=Kn,this.setupFrameBufferTexture=Gt,this.useMultisampledRTT=be,this.dispose=q}function NN(n,e){function t(i,r=As){let s,o=et.getTransfer(r);if(i===Ri)return n.UNSIGNED_BYTE;if(i===Ih)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Rh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===eg)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===tg)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Jm)return n.BYTE;if(i===Qm)return n.SHORT;if(i===Ya)return n.UNSIGNED_SHORT;if(i===Ah)return n.INT;if(i===gr)return n.UNSIGNED_INT;if(i===_i)return n.FLOAT;if(i===xr)return n.HALF_FLOAT;if(i===ng)return n.ALPHA;if(i===ig)return n.RGB;if(i===Xi)return n.RGBA;if(i===Br)return n.DEPTH_COMPONENT;if(i===Yr)return n.DEPTH_STENCIL;if(i===Ch)return n.RED;if(i===Ph)return n.RED_INTEGER;if(i===no)return n.RG;if(i===Lh)return n.RG_INTEGER;if(i===Dh)return n.RGBA_INTEGER;if(i===Ll||i===Dl||i===Ol||i===Nl)if(o===kt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ll)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Dl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ol)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Nl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ll)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Dl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ol)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Nl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Oh||i===Nh||i===Fh||i===Uh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Oh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Nh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Uh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===kh||i===Bh||i===zh||i===Gh||i===Hh||i===Fl||i===Vh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===kh||i===Bh)return o===kt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===zh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Gh)return s.COMPRESSED_R11_EAC;if(i===Hh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Fl)return s.COMPRESSED_RG11_EAC;if(i===Vh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===$h||i===Wh||i===qh||i===jh||i===Xh||i===Kh||i===Yh||i===Zh||i===Jh||i===Qh||i===ed||i===td||i===nd||i===id)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===$h)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===qh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Xh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Kh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Yh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ed)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===td)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nd)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===id)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===rd||i===sd||i===od)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===rd)return o===kt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===od)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ad||i===cd||i===Ul||i===ld)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===ad)return s.COMPRESSED_RED_RGTC1_EXT;if(i===cd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ul)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ld)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Bo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var FN=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,UN=`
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

}`,Eg=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new dl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Vr({vertexShader:FN,fragmentShader:UN,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xe(new Ro(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ag=class extends pr{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,p=null,h=null,d=null,f=null,_=typeof XRWebGLBinding<"u",g=new Eg,x={},T=t.getContextAttributes(),v=null,b=null,A=[],M=[],m=new ke,S=null,D=null,P=new bn;P.viewport=new dt;let N=new bn;N.viewport=new dt;let B=[P,N],U=new wh,z=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ne){let ye=A[ne];return ye===void 0&&(ye=new Ba,A[ne]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(ne){let ye=A[ne];return ye===void 0&&(ye=new Ba,A[ne]=ye),ye.getGripSpace()},this.getHand=function(ne){let ye=A[ne];return ye===void 0&&(ye=new Ba,A[ne]=ye),ye.getHandSpace()};function Z(ne){let ye=M.indexOf(ne.inputSource);if(ye===-1)return;let Se=A[ye];Se!==void 0&&(Se.update(ne.inputSource,ne.frame,l||o),Se.dispatchEvent({type:ne.type,data:ne.inputSource}))}function j(){r.removeEventListener("select",Z),r.removeEventListener("selectstart",Z),r.removeEventListener("selectend",Z),r.removeEventListener("squeeze",Z),r.removeEventListener("squeezestart",Z),r.removeEventListener("squeezeend",Z),r.removeEventListener("end",j),r.removeEventListener("inputsourceschange",te);for(let ne=0;ne<A.length;ne++){let ye=M[ne];ye!==null&&(M[ne]=null,A[ne].disconnect(ye))}z=null,q=null,g.reset();for(let ne in x)delete x[ne];if(e.setRenderTarget(v),d=null,h=null,p=null,r=null,b=null,Ge.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(m.width,m.height,!1),D!==null){let ne=D.camera;ne.fov=D.fov,ne.zoom=D.zoom,ne.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ne){s=ne,i.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ne){a=ne,i.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ne){l=ne},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(r,t)),p},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(ne){if(r=ne,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",Z),r.addEventListener("selectstart",Z),r.addEventListener("selectend",Z),r.addEventListener("squeeze",Z),r.addEventListener("squeezestart",Z),r.addEventListener("squeezeend",Z),r.addEventListener("end",j),r.addEventListener("inputsourceschange",te),T.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,$e=null,me=null;T.depth&&(me=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=T.stencil?Yr:Br,$e=T.stencil?Bo:gr);let Ve={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:s};p=this.getBinding(),h=p.createProjectionLayer(Ve),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new Bi(h.textureWidth,h.textureHeight,{format:Xi,type:Ri,depthTexture:new vs(h.textureWidth,h.textureHeight,$e,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Se={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,Se),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new Bi(d.framebufferWidth,d.framebufferHeight,{format:Xi,type:Ri,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Ge.setContext(r),Ge.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function te(ne){for(let ye=0;ye<ne.removed.length;ye++){let Se=ne.removed[ye],$e=M.indexOf(Se);$e>=0&&(M[$e]=null,A[$e].disconnect(Se))}for(let ye=0;ye<ne.added.length;ye++){let Se=ne.added[ye],$e=M.indexOf(Se);if($e===-1){for(let Ve=0;Ve<A.length;Ve++)if(Ve>=M.length){M.push(Se),$e=Ve;break}else if(M[Ve]===null){M[Ve]=Se,$e=Ve;break}if($e===-1)break}let me=A[$e];me&&me.connect(Se)}}function K(ne,ye){ye===null?ne.matrixWorld.copy(ne.matrix):ne.matrixWorld.multiplyMatrices(ye.matrixWorld,ne.matrix),ne.matrixWorldInverse.copy(ne.matrixWorld).invert()}this.updateCamera=function(ne){if(r===null)return;let ye=ne.near,Se=ne.far;g.texture!==null&&(g.depthNear>0&&(ye=g.depthNear),g.depthFar>0&&(Se=g.depthFar)),U.near=N.near=P.near=ye,U.far=N.far=P.far=Se,(z!==U.near||q!==U.far)&&(r.updateRenderState({depthNear:U.near,depthFar:U.far}),z=U.near,q=U.far),U.layers.mask=ne.layers.mask|6,P.layers.mask=U.layers.mask&-5,N.layers.mask=U.layers.mask&-3;let $e=ne.parent,me=U.cameras;K(U,$e);for(let Ve=0;Ve<me.length;Ve++)K(me[Ve],$e);U.projectionMatrix.copy(P.projectionMatrix),U.projectionMatrixInverse.copy(P.projectionMatrixInverse),D===null&&ne.isPerspectiveCamera&&(D={camera:ne,fov:ne.fov,zoom:ne.zoom}),ae(ne,U,$e)};function ae(ne,ye,Se){Se===null?ne.matrix.copy(ye.matrixWorld):(ne.matrix.copy(Se.matrixWorld),ne.matrix.invert(),ne.matrix.multiply(ye.matrixWorld)),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.updateMatrixWorld(!0),ne.projectionMatrix.copy(ye.projectionMatrix),ne.projectionMatrixInverse.copy(ye.projectionMatrixInverse),ne.isPerspectiveCamera&&(ne.fov=wo*2*Math.atan(1/ne.projectionMatrix.elements[5]),ne.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(ne){c=ne,h!==null&&(h.fixedFoveation=ne),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ne)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(ne){return x[ne]};let de=null;function Te(ne,ye){if(u=ye.getViewerPose(l||o),f=ye,u!==null){let Se=u.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let $e=!1;Se.length!==U.cameras.length&&(U.cameras.length=0,$e=!0);for(let Oe=0;Oe<Se.length;Oe++){let at=Se[Oe],St=null;if(d!==null)St=d.getViewport(at);else{let hn=p.getViewSubImage(h,at);St=hn.viewport,Oe===0&&(e.setRenderTargetTextures(b,hn.colorTexture,hn.depthStencilTexture),e.setRenderTarget(b))}let ft=B[Oe];ft===void 0&&(ft=new bn,ft.layers.enable(Oe),ft.viewport=new dt,B[Oe]=ft),ft.matrix.fromArray(at.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(at.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(St.x,St.y,St.width,St.height),Oe===0&&(U.matrix.copy(ft.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),$e===!0&&U.cameras.push(ft)}let me=r.enabledFeatures;if(me&&me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){p=i.getBinding();let Oe=p.getDepthInformation(Se[0]);Oe&&Oe.isValid&&Oe.texture&&g.init(Oe,r.renderState)}if(me&&me.includes("camera-access")&&_){e.state.unbindTexture(),p=i.getBinding();for(let Oe=0;Oe<Se.length;Oe++){let at=Se[Oe].camera;if(at){let St=x[at];St||(St=new dl,x[at]=St);let ft=p.getCameraImage(at);St.sourceTexture=ft}}}}for(let Se=0;Se<A.length;Se++){let $e=M[Se],me=A[Se];$e!==null&&me!==void 0&&me.update($e,ye,l||o)}de&&de(ne,ye),ye.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ye}),f=null}let Ge=new aE;Ge.setAnimationLoop(Te),this.setAnimationLoop=function(ne){de=ne},this.dispose=function(){}}},kN=new Le,xE=new tt;xE.set(-1,0,0,0,1,0,0,0,1);function BN(n,e){function t(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function i(g,x){x.color.getRGB(g.fogColor.value,dg(n)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function r(g,x,T,v,b){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?s(g,x):x.isMeshLambertMaterial?(s(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(s(g,x),p(g,x)):x.isMeshPhongMaterial?(s(g,x),u(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(s(g,x),h(g,x),x.isMeshPhysicalMaterial&&d(g,x,b)):x.isMeshMatcapMaterial?(s(g,x),f(g,x)):x.isMeshDepthMaterial?s(g,x):x.isMeshDistanceMaterial?(s(g,x),_(g,x)):x.isMeshNormalMaterial?s(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?c(g,x,T,v):x.isSpriteMaterial?l(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function s(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,t(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===yi&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,t(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===yi&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,t(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,t(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let T=e.get(x),v=T.envMap,b=T.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(kN.makeRotationFromEuler(b)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(xE),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function c(g,x,T,v){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*T,g.scale.value=v*.5,x.map&&(g.map.value=x.map,t(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function l(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function u(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function p(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function h(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function d(g,x,T){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===yi&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,x){x.matcap&&(g.matcap.value=x.matcap)}function _(g,x){let T=e.get(x).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function zN(n,e,t,i){let r={},s={};function o(T,v){let b=v.program;i.uniformBlockBinding(T,b,r[T.id])}function a(T,v){let b=r[T.id];b===void 0&&(f(T),b=c(T),r[T.id]=b,T.addEventListener("dispose",g));let A=v.program;i.updateUBOMapping(T,A);let M=e.render.frame;s[T.id]!==M&&(l(T),s[T.id]=M)}function c(T){let v=n.createBuffer(),b=T.__size,A=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,b,A),n.bindBuffer(n.UNIFORM_BUFFER,null),v}function l(T){let v=r[T.id],b=T.uniforms,A=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let M=0,m=b.length;M<m;M++){let S=b[M];if(Array.isArray(S))for(let D=0,P=S.length;D<P;D++)u(S[D],M,D,A);else u(S,M,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(T,v,b,A){if(h(T,v,b,A)===!0){let M=T.__offset,m=T.value;if(Array.isArray(m)){let S=0;for(let D=0;D<m.length;D++){let P=m[D],N=_(P,!0);p(P,T.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else p(m,T.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,T.__data)}}function p(T,v,b){typeof T=="number"||typeof T=="boolean"?v[b]=T:T.isMatrix3?(v[b]=T.elements[0],v[b+1]=T.elements[1],v[b+2]=T.elements[2],v[b+3]=0,v[b+4]=T.elements[3],v[b+5]=T.elements[4],v[b+6]=T.elements[5],v[b+7]=0,v[b+8]=T.elements[6],v[b+9]=T.elements[7],v[b+10]=T.elements[8],v[b+11]=0):ArrayBuffer.isView(T)?v.set(T.subarray(0,v.length-b),b):T.toArray(v,b)}function h(T,v,b,A){let M=T.value,m=v+"_"+b;if(Array.isArray(M)){A[m]===void 0&&(A[m]=[]);let S=A[m],D=!1;for(let P=0;P<M.length;P++)d(M[P],S,P)===!0&&(D=!0);return D}return d(M,A,m)}function d(T,v,b){if(v[b]===void 0)return typeof T=="number"||typeof T=="boolean"?v[b]=T:ArrayBuffer.isView(T)?v[b]=T.slice():v[b]=T.clone(),!0;{let A=v[b];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return v[b]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(A.equals(T)===!1)return A.copy(T),!0}}return!1}function f(T){let v=T.uniforms,b=0,A=16;for(let m=0,S=v.length;m<S;m++){let D=Array.isArray(v[m])?v[m]:[v[m]];for(let P=0,N=D.length;P<N;P++){let B=D[P],U=Array.isArray(B.value)?B.value:[B.value],z=Array.isArray(v[m])||Array.isArray(B.value),q=b;for(let j=0,te=U.length;j<te;j++){let K=U[j],ae=_(K,z),de=b%A,Te=de%ae.boundary,Ge=de+Te;b+=Te,Ge!==0&&A-Ge<ae.storage&&(b+=A-Ge),j===0&&(q=b),b+=ae.storage}let Z=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new Z((b-q)/Float32Array.BYTES_PER_ELEMENT),B.__offset=q}}let M=b%A;return M>0&&(b+=A-M),T.__size=b,T.__cache={},this}function _(T,v){let b={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(b.boundary=4,b.storage=4):T.isVector2?(b.boundary=8,b.storage=8):T.isVector3||T.isColor?(b.boundary=16,b.storage=12):T.isVector4?(b.boundary=16,b.storage=16):T.isMatrix3?(b.boundary=16,b.storage=48):T.isMatrix4?(b.boundary=16,b.storage=64):T.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(b.boundary=16,b.storage=T.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",T),v===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(T){let v=T.target;v.removeEventListener("dispose",g),n.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function x(){for(let T in r)n.deleteBuffer(r[T]);r={},s={}}return{bind:o,update:a,dispose:x}}var GN=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Jr=null;function HN(){return Jr===null&&(Jr=new Ha(GN,16,16,no,xr),Jr.name="DFG_LUT",Jr.minFilter=On,Jr.magFilter=On,Jr.wrapS=mi,Jr.wrapT=mi,Jr.generateMipmaps=!1,Jr.needsUpdate=!0),Jr}var gd=class{constructor(e={}){let{canvas:t=Iw(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Ri}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let _=d,g=new Set([Dh,Lh,Ph]),x=new Set([Ri,gr,Ya,Bo,Ih,Rh]),T=new Uint32Array(4),v=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,M=null,m=[],S=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,N=!1,B=null,U=null,z=null,q=null;this._outputColorSpace=xt;let Z=0,j=0,te=null,K=-1,ae=null,de=new dt,Te=new dt,Ge=null,ne=new Pe(0),ye=0,Se=t.width,$e=t.height,me=1,Ve=null,Kt=null,Oe=new dt(0,0,Se,$e),at=new dt(0,0,Se,$e),St=!1,ft=new Ks,hn=new ph,zt=!1,Zn=!1,Gt=new Le,vi=new F,Tn=new dt,Kn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},bi=!1;function Jn(){return te===null?me:1}let H=i;function li(R,G){return t.getContext(R,G)}let We,$t,be,Wt,je,nt,O,I,X,ue,re,ge,ve,se,oe,_e,Ne,k,ie,pe,fe,Me,Ee;try{let R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",st,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),H===null){let G="webgl2";if(H=li(G,R),H===null)throw li(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(R){throw t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),Je("WebGLRenderer: "+R.message),R}function Xe(){We=new Q2(H),We.init(),fe=new NN(H,We),$t=new H2(H,We,e,fe),be=new DN(H,We),$t.reversedDepthBuffer&&h&&be.buffers.depth.setReversed(!0),U=H.createFramebuffer(),z=H.createFramebuffer(),q=H.createFramebuffer(),Wt=new nO(H),je=new _N,nt=new ON(H,We,be,je,$t,fe,Wt),O=new J2(P),I=new t3(H),Me=new z2(H,I),X=new eO(H,I,Wt,Me),ue=new rO(H,X,I,Me,Wt),k=new iO(H,$t,nt),oe=new V2(je),re=new yN(P,O,We,$t,Me,oe),ge=new BN(P,je),ve=new bN,se=new AN(We),Ne=new B2(P,O,be,ue,f,c),_e=new LN(P,ue,$t),Ee=new zN(H,Wt,$t,be),ie=new G2(H,We,Wt),pe=new tO(H,We,Wt),Wt.programs=re.programs,P.capabilities=$t,P.extensions=We,P.properties=je,P.renderLists=ve,P.shadowMap=_e,P.state=be,P.info=Wt}_!==Ri&&(D=new oO(_,t.width,t.height,a,r,s));let le=new Ag(P,H);this.xr=le,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let R=We.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=We.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(R){R===void 0||R===me||(me=R,this.setSize(Se,$e,!1))},this.getSize=function(R){return R.set(Se,$e)},this.setSize=function(R,G,ee=!0){if(le.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}Se=R,$e=G,t.width=Math.floor(R*me),t.height=Math.floor(G*me),ee===!0&&(t.style.width=R+"px",t.style.height=G+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,R,G)},this.getDrawingBufferSize=function(R){return R.set(Se*me,$e*me).floor()},this.setDrawingBufferSize=function(R,G,ee){Se=R,$e=G,me=ee,t.width=Math.floor(R*ee),t.height=Math.floor(G*ee),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,R,G)},this.setEffects=function(R){if(_===Ri){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let G=0;G<R.length;G++)if(R[G].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(de)},this.getViewport=function(R){return R.copy(Oe)},this.setViewport=function(R,G,ee,C){R.isVector4?Oe.set(R.x,R.y,R.z,R.w):Oe.set(R,G,ee,C),be.viewport(de.copy(Oe).multiplyScalar(Jn()).round())},this.getScissor=function(R){return R.copy(at)},this.setScissor=function(R,G,ee,C){R.isVector4?at.set(R.x,R.y,R.z,R.w):at.set(R,G,ee,C),be.scissor(Te.copy(at).multiplyScalar(Jn()).round())},this.getScissorTest=function(){return St},this.setScissorTest=function(R){be.setScissorTest(St=R)},this.setOpaqueSort=function(R){Ve=R},this.setTransparentSort=function(R){Kt=R},this.getClearColor=function(R){return R.copy(Ne.getClearColor())},this.setClearColor=function(){Ne.setClearColor(...arguments)},this.getClearAlpha=function(){return Ne.getClearAlpha()},this.setClearAlpha=function(){Ne.setClearAlpha(...arguments)},this.clear=function(R=!0,G=!0,ee=!0){let C=0;if(R){let L=!1;if(te!==null){let V=te.texture.format;L=g.has(V)}if(L){let V=te.texture.type,J=x.has(V),Y=Ne.getClearColor(),ce=Ne.getClearAlpha(),we=Y.r,Ie=Y.g,Qe=Y.b;J?(T[0]=we,T[1]=Ie,T[2]=Qe,T[3]=ce,H.clearBufferuiv(H.COLOR,0,T)):(v[0]=we,v[1]=Ie,v[2]=Qe,v[3]=ce,H.clearBufferiv(H.COLOR,0,v))}else C|=H.COLOR_BUFFER_BIT}G&&(C|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(C|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C!==0&&H.clear(C)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),B=R},this.dispose=function(){t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),D!==null&&D.dispose(),Ne.dispose(),ve.dispose(),se.dispose(),nt.dispose(),je.dispose(),O.dispose(),ue.dispose(),X.dispose(),Me.dispose(),Ee.dispose(),re.dispose(),le.dispose(),le.removeEventListener("sessionstart",Ql),le.removeEventListener("sessionend",ns),is.stop()};function st(R){R.preventDefault(),tl("WebGLRenderer: Context Lost."),N=!0}function He(){tl("WebGLRenderer: Context Restored."),N=!1;let R=Wt.autoReset,G=_e.enabled,ee=_e.autoUpdate,C=_e.needsUpdate,L=_e.type;Xe(),Wt.autoReset=R,_e.enabled=G,_e.autoUpdate=ee,_e.needsUpdate=C,_e.type=L}function Ae(R){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ot(R){let G=R.target;G.removeEventListener("dispose",ot),an(G)}function an(R){Li(R),je.remove(R)}function Li(R){let G=je.get(R).programs;G!==void 0&&(G.forEach(function(ee){re.releaseProgram(ee)}),(R.isShaderMaterial||R.isNodeMaterial)&&re.releaseShaderCache(R))}this.renderBufferDirect=function(R,G,ee,C,L,V){G===null&&(G=Kn);let J=L.isMesh&&L.matrixWorld.determinantAffine()<0,Y=iu(R,G,ee,C,L);be.setMaterial(C,J);let ce=ee.index,we=1;if(C.wireframe===!0){if(ce=X.getWireframeAttribute(ee),ce===void 0)return;we=2}let Ie=ee.drawRange,Qe=ee.attributes.position,Be=Ie.start*we,pt=(Ie.start+Ie.count)*we;V!==null&&(Be=Math.max(Be,V.start*we),pt=Math.min(pt,(V.start+V.count)*we)),ce!==null?(Be=Math.max(Be,0),pt=Math.min(pt,ce.count)):Qe!=null&&(Be=Math.max(Be,0),pt=Math.min(pt,Qe.count));let Qt=pt-Be;if(Qt<0||Qt===1/0)return;Me.setup(L,C,Y,ee,ce);let qt,Ht=ie;if(ce!==null&&(qt=I.get(ce),Ht=pe,Ht.setIndex(qt)),L.isMesh)C.wireframe===!0?(be.setLineWidth(C.wireframeLinewidth*Jn()),Ht.setMode(H.LINES)):Ht.setMode(H.TRIANGLES);else if(L.isLine){let Qn=C.linewidth;Qn===void 0&&(Qn=1),be.setLineWidth(Qn*Jn()),L.isLineSegments?Ht.setMode(H.LINES):L.isLineLoop?Ht.setMode(H.LINE_LOOP):Ht.setMode(H.LINE_STRIP)}else L.isPoints?Ht.setMode(H.POINTS):L.isSprite&&Ht.setMode(H.TRIANGLES);if(L.isBatchedMesh)if(We.get("WEBGL_multi_draw"))Ht.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{let Qn=L._multiDrawStarts,ze=L._multiDrawCounts,ui=L._multiDrawCount,Dt=ce?I.get(ce).bytesPerElement:1,oo=je.get(C).currentProgram.getUniforms();for(let ei=0;ei<ui;ei++)oo.setValue(H,"_gl_DrawID",ei),Ht.render(Qn[ei]/Dt,ze[ei])}else if(L.isInstancedMesh)Ht.renderInstances(Be,Qt,L.count);else if(ee.isInstancedBufferGeometry){let Qn=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,ze=Math.min(ee.instanceCount,Qn);Ht.renderInstances(Be,Qt,ze)}else Ht.render(Be,Qt)};function sc(R,G,ee,C){B!==null&&R.isNodeMaterial&&B.setObject(C,R),zt===!0&&oe.setState(R,ee,!1),R.transparent===!0&&R.side===Ii&&R.forceSinglePass===!1?(R.side=yi,R.needsUpdate=!0,Ji(R,G,C),R.side=jr,R.needsUpdate=!0,Ji(R,G,C),R.side=Ii):Ji(R,G,C)}this.compile=function(R,G,ee=null){ee===null&&(ee=R),B!==null&&B.renderStart(R,G,ee),M=se.get(ee),M.init(G),S.push(M),ee.traverseVisible(function(L){L.isLight&&L.layers.test(G.layers)&&(M.pushLight(L),L.castShadow&&M.pushShadow(L))}),R!==ee&&R.traverseVisible(function(L){L.isLight&&L.layers.test(G.layers)&&(M.pushLight(L),L.castShadow&&M.pushShadow(L))}),M.setupLights(),B!==null&&B.updateLights(M.state.lightsArray),Zn=this.localClippingEnabled,zt=oe.init(this.clippingPlanes,Zn),zt===!0&&oe.setGlobalState(this.clippingPlanes,G),B!==null&&_e.render(M.state.shadowsArray,ee,G);let C=new Set;return R.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;let V=L.material;if(V)if(Array.isArray(V))for(let J=0;J<V.length;J++){let Y=V[J];sc(Y,ee,G,L),C.add(Y)}else sc(V,ee,G,L),C.add(V)}),M=S.pop(),B!==null&&B.renderEnd(),C},this.compileAsync=function(R,G,ee=null){let C=this.compile(R,G,ee);return new Promise(L=>{function V(){if(C.forEach(function(J){let ce=je.get(J).currentProgram;(ce===void 0||ce.isReady())&&C.delete(J)}),C.size===0){L(R);return}setTimeout(V,10)}We.get("KHR_parallel_shader_compile")!==null?V():setTimeout(V,10)})};let oc=null;function Jl(R){oc&&oc(R)}function Ql(){is.stop()}function ns(){is.start()}let is=new aE;is.setAnimationLoop(Jl),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(R){oc=R,le.setAnimationLoop(R),R===null?is.stop():is.start()},le.addEventListener("sessionstart",Ql),le.addEventListener("sessionend",ns),this.render=function(R,G){if(G!==void 0&&G.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;B!==null&&B.renderStart(R,G);let ee=le.enabled===!0&&le.isPresenting===!0,C=D!==null&&(te===null||ee)&&D.begin(P,te);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(G),G=le.getCamera()),R.isScene===!0&&R.onBeforeRender(P,R,G,te),M=se.get(R,S.length),M.init(G),M.state.textureUnits=nt.getTextureUnits(),S.push(M),Gt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?hn.setFromArrayCamera(G):ft.setFromProjectionMatrix(Gt,qi,G.reversedDepth),Zn=this.localClippingEnabled,zt=oe.init(this.clippingPlanes,Zn),A=ve.get(R,m.length),A.init(),m.push(A),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let J=P.xr.getDepthSensingMesh();J!==null&&$o(J,G,-1/0,P.sortObjects)}$o(R,G,0,P.sortObjects),A.finish(),B!==null&&B.updateLights(M.state.lightsArray),P.sortObjects===!0&&A.sort(Ve,Kt),bi=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,bi&&Ne.addToRenderList(A,R),this.info.autoReset===!0&&this.info.reset(),zt===!0&&oe.beginShadows();let L=M.state.shadowsArray;if(_e.render(L,R,G),zt===!0&&oe.endShadows(),(C&&D.hasRenderPass())===!1){let J=A.opaque,Y=A.transmissive;if(M.setupLights(),G.isArrayCamera){let ce=G.cameras;if(Y.length>0)for(let we=0,Ie=ce.length;we<Ie;we++){let Qe=ce[we];eu(J,Y,R,Qe)}bi&&Ne.render(R);for(let we=0,Ie=ce.length;we<Ie;we++){let Qe=ce[we];ac(A,R,Qe,Qe.viewport)}}else Y.length>0&&eu(J,Y,R,G),bi&&Ne.render(R),ac(A,R,G)}te!==null&&j===0&&(nt.updateMultisampleRenderTarget(te),nt.updateRenderTargetMipmap(te)),C&&D.end(P),R.isScene===!0&&R.onAfterRender(P,R,G),Me.resetDefaultState(),K=-1,ae=null,S.pop(),S.length>0?(M=S[S.length-1],nt.setTextureUnits(M.state.textureUnits),zt===!0&&oe.setGlobalState(P.clippingPlanes,M.state.camera)):M=null,m.pop(),m.length>0?A=m[m.length-1]:A=null,B!==null&&B.renderEnd()};function $o(R,G,ee,C){if(R.visible===!1)return;if(R.layers.test(G.layers)){if(R.isGroup)ee=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(G);else if(R.isLight)M.pushLight(R),R.castShadow&&M.pushShadow(R);else if(R.isSprite){let J=G.isArrayCamera?hn:ft;if(!R.frustumCulled||R.intersectsFrustum(J)){C&&Tn.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Gt);let Y=ue.update(R),ce=R.material;ce.visible&&A.push(R,Y,ce,ee,Tn.z,null,G)}}else if(R.isMesh||R.isLine||R.isPoints){let J=G.isArrayCamera?hn:ft;if(!R.frustumCulled||R.intersectsFrustum(J)){let Y=ue.update(R),ce=R.material;if(C&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Tn.copy(R.boundingSphere.center)):(Y.boundingSphere===null&&Y.computeBoundingSphere(),Tn.copy(Y.boundingSphere.center)),Tn.applyMatrix4(R.matrixWorld).applyMatrix4(Gt)),Array.isArray(ce)){let we=Y.groups;for(let Ie=0,Qe=we.length;Ie<Qe;Ie++){let Be=we[Ie],pt=ce[Be.materialIndex];pt&&pt.visible&&A.push(R,Y,pt,ee,Tn.z,Be,G)}}else ce.visible&&A.push(R,Y,ce,ee,Tn.z,null,G)}}}let V=R.children;for(let J=0,Y=V.length;J<Y;J++)$o(V[J],G,ee,C)}function ac(R,G,ee,C){let{opaque:L,transmissive:V,transparent:J}=R;M.setupLightsView(ee),zt===!0&&oe.setGlobalState(P.clippingPlanes,ee),C&&be.viewport(de.copy(C)),L.length>0&&Wo(L,G,ee),V.length>0&&Wo(V,G,ee),J.length>0&&Wo(J,G,ee),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function eu(R,G,ee,C){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[C.id]===void 0){let Be=We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[C.id]=new Bi(1,1,{generateMipmaps:!0,type:Be?xr:Ri,minFilter:Kr,samples:Math.max(4,$t.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}let V=M.state.transmissionRenderTarget[C.id],J=C.viewport||de;V.setSize(J.z*P.transmissionResolutionScale,J.w*P.transmissionResolutionScale);let Y=P.getRenderTarget(),ce=P.getActiveCubeFace(),we=P.getActiveMipmapLevel();P.setRenderTarget(V),P.getClearColor(ne),ye=P.getClearAlpha(),ye<1&&P.setClearColor(16777215,.5),P.clear(),bi&&Ne.render(ee);let Ie=P.toneMapping;P.toneMapping=Xr;let Qe=C.viewport;if(C.viewport!==void 0&&(C.viewport=void 0),M.setupLightsView(C),zt===!0&&oe.setGlobalState(P.clippingPlanes,C),Wo(R,ee,C),nt.updateMultisampleRenderTarget(V),nt.updateRenderTargetMipmap(V),We.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let pt=0,Qt=G.length;pt<Qt;pt++){let qt=G[pt],{object:Ht,geometry:Qn,material:ze,group:ui}=qt;if(ze.side===Ii&&Ht.layers.test(C.layers)){let Dt=ze.side;ze.side=yi,ze.needsUpdate=!0,tu(Ht,ee,C,Qn,ze,ui),ze.side=Dt,ze.needsUpdate=!0,Be=!0}}Be===!0&&(nt.updateMultisampleRenderTarget(V),nt.updateRenderTargetMipmap(V))}P.setRenderTarget(Y,ce,we),P.setClearColor(ne,ye),Qe!==void 0&&(C.viewport=Qe),P.toneMapping=Ie}function Wo(R,G,ee){let C=G.isScene===!0?G.overrideMaterial:null;for(let L=0,V=R.length;L<V;L++){let J=R[L],{object:Y,geometry:ce,group:we}=J,Ie=J.material;Ie.allowOverride===!0&&C!==null&&(Ie=C),Y.layers.test(ee.layers)&&tu(Y,G,ee,ce,Ie,we)}}function tu(R,G,ee,C,L,V){B!==null&&L.isNodeMaterial&&B.setObject(R,L),R.onBeforeRender(P,G,ee,C,L,V),R.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),L.onBeforeRender(P,G,ee,C,R,V),L.transparent===!0&&L.side===Ii&&L.forceSinglePass===!1?(L.side=yi,L.needsUpdate=!0,P.renderBufferDirect(ee,G,C,L,R,V),L.side=jr,L.needsUpdate=!0,P.renderBufferDirect(ee,G,C,L,R,V),L.side=Ii):P.renderBufferDirect(ee,G,C,L,R,V),R.onAfterRender(P,G,ee,C,L,V)}function nu(R){let G=0;for(let ee of R)ee.texture!==null&&G++;return G}function Ji(R,G,ee){G.isScene!==!0&&(G=Kn);let C=je.get(R),L=M.state.lights,V=M.state.shadowsArray,J=L.state.version,Y=re.getParameters(R,L.state,V,G,ee,M.state.lightProbeGridArray),ce=re.getProgramCacheKey(Y),we=C.programs;C.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?G.environment:null,C.fog=G.fog;let Ie=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;C.envMap=O.get(R.envMap||C.environment,Ie),C.envMapRotation=C.environment!==null&&R.envMap===null?G.environmentRotation:R.envMapRotation,we===void 0&&(R.addEventListener("dispose",ot),we=new Map,C.programs=we,C.programVariants=new Map);let Qe=we.get(ce);if(Qe!==void 0){if(C.currentProgram===Qe&&C.lightsStateVersion===J)return jo(R,Y),Qe}else Y.uniforms=re.getUniforms(R),B!==null&&R.isNodeMaterial&&B.build(R,ee,Y),R.onBeforeCompile(Y,P),Qe=re.acquireProgram(Y,ce),we.set(ce,Qe),C.uniforms=Y.uniforms;let Be=C.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Be.clippingPlanes=oe.uniform),jo(R,Y),C.needsLights=so(R),C.lightsStateVersion=J,C.needsLights&&(Be.ambientLightColor.value=L.state.ambient,Be.sunLights.value=L.state.sun,Be.sunLightShadows.value=L.state.sunShadow,Be.directionalLights.value=L.state.directional,Be.directionalLightShadows.value=L.state.directionalShadow,Be.spotLights.value=L.state.spot,Be.spotLightShadows.value=L.state.spotShadow,Be.rectAreaLights.value=L.state.rectArea,Be.ltc_1.value=L.state.rectAreaLTC1,Be.ltc_2.value=L.state.rectAreaLTC2,Be.pointLights.value=L.state.point,Be.pointLightShadows.value=L.state.pointShadow,Be.hemisphereLights.value=L.state.hemi,Be.sunShadowMatrix.value=L.state.sunShadowMatrix,Be.sunShadowCascade.value=L.state.sunShadowCascade,Be.directionalShadowMatrix.value=L.state.directionalShadowMatrix,Be.spotLightMatrix.value=L.state.spotLightMatrix,Be.spotLightMap.value=L.state.spotLightMap,Be.pointShadowMatrix.value=L.state.pointShadowMatrix),C.numLightProbeGrids=nu(M.state.lightProbeGridArray),C.currentProgram=Qe,C.uniformsList=null,Qe}function qo(R,G,ee,C,L){let V=je.get(R),J=V.currentProgram.id+","+C+","+L,Y=V.programVariants.get(J);return Y===void 0?(Y=Ji(R,G,ee),V.programVariants.set(J,Y)):(V.currentProgram=Y,V.uniformsList=null,V.outputColorSpace=C,V.toneMapping=L),Y}function cc(R){if(R.uniformsList===null){let G=R.currentProgram.getUniforms();R.uniformsList=Qa.seqWithValue(G.seq,R.uniforms)}return R.uniformsList}function jo(R,G){let ee=je.get(R);ee.outputColorSpace=G.outputColorSpace,ee.batching=G.batching,ee.batchingColor=G.batchingColor,ee.instancing=G.instancing,ee.instancingColor=G.instancingColor,ee.instancingMorph=G.instancingMorph,ee.skinning=G.skinning,ee.morphTargets=G.morphTargets,ee.morphNormals=G.morphNormals,ee.morphColors=G.morphColors,ee.morphTargetsCount=G.morphTargetsCount,ee.numClippingPlanes=G.numClippingPlanes,ee.numIntersection=G.numClipIntersection,ee.vertexAlphas=G.vertexAlphas,ee.vertexTangents=G.vertexTangents,ee.toneMapping=G.toneMapping}function iu(R,G,ee,C,L){G.isScene!==!0&&(G=Kn),nt.resetTextureUnits();let V=G.fog,J=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?G.environment:null,Y=te===null?P.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:et.workingColorSpace,ce=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap,we=O.get(C.envMap||J,ce),Ie=C.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,Qe=!!ee.attributes.tangent&&(!!C.normalMap||C.anisotropy>0),Be=!!ee.morphAttributes.position,pt=!!ee.morphAttributes.normal,Qt=!!ee.morphAttributes.color,qt=Xr;C.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(qt=P.toneMapping);let Ht=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Qn=Ht!==void 0?Ht.length:0,ze=je.get(C),ui=M.state.lights;if(zt===!0&&(Zn===!0||R!==ae)){let Yt=R===ae&&C.id===K;oe.setState(C,R,Yt)}let Dt=!1,oo=!1;C.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==ui.state.version||L.isBatchedMesh&&ze.batching===!1||!L.isBatchedMesh&&ze.batching===!0||L.isBatchedMesh&&ze.batchingColor===!0&&L._colorsTexture===null||L.isBatchedMesh&&ze.batchingColor===!1&&L._colorsTexture!==null||L.isInstancedMesh&&ze.instancing===!1||!L.isInstancedMesh&&ze.instancing===!0||L.isSkinnedMesh&&ze.skinning===!1||!L.isSkinnedMesh&&ze.skinning===!0||L.isInstancedMesh&&ze.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&ze.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&ze.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&ze.instancingMorph===!1&&L.morphTexture!==null||ze.envMap!==we||C.fog===!0&&ze.fog!==V||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==oe.numPlanes||ze.numIntersection!==oe.numIntersection)||ze.vertexAlphas!==Ie||ze.vertexTangents!==Qe||ze.morphTargets!==Be||ze.morphNormals!==pt||ze.morphColors!==Qt||ze.morphTargetsCount!==Qn||ze.numLightProbeGrids!==nu(M.state.lightProbeGridArray)?Dt=!0:(ze.outputColorSpace!==Y||ze.toneMapping!==qt)&&(oo=!0):(Dt=!0,ze.__version=C.version);let ei=ze.currentProgram;(Dt===!0||oo===!0)&&(ei=oo===!0?qo(C,G,L,Y,qt):Ji(C,G,L),B&&C.isNodeMaterial&&B.onUpdateProgram(C,ei,ze));let ru=!1,Cs=!1,ao=!1,Rt=ei.getUniforms(),zn=ze.uniforms;if(be.useProgram(ei.program)&&(ru=!0,Cs=!0,ao=!0),C.id!==K&&(K=C.id,Cs=!0),ru||ae!==R){be.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Rt.setValue(H,"projectionMatrix",R.projectionMatrix),Rt.setValue(H,"viewMatrix",R.matrixWorldInverse);let Cn=Rt.map.cameraPosition;Cn!==void 0&&Cn.setValue(H,vi.setFromMatrixPosition(R.matrixWorld)),$t.logarithmicDepthBuffer&&Rt.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(C.isMeshPhongMaterial||C.isMeshToonMaterial||C.isMeshLambertMaterial||C.isMeshBasicMaterial||C.isMeshStandardMaterial||C.isShaderMaterial)&&Rt.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),ae!==R&&(ae=R,Cs=!0,ao=!0)}if(ze.needsLights&&(ui.state.sunShadowMap.length>0&&Rt.setValue(H,"sunShadowMap",ui.state.sunShadowMap,nt),ui.state.directionalShadowMap.length>0&&Rt.setValue(H,"directionalShadowMap",ui.state.directionalShadowMap,nt),ui.state.spotShadowMap.length>0&&Rt.setValue(H,"spotShadowMap",ui.state.spotShadowMap,nt),ui.state.pointShadowMap.length>0&&Rt.setValue(H,"pointShadowMap",ui.state.pointShadowMap,nt)),L.isSkinnedMesh){Rt.setOptional(H,L,"bindMatrix"),Rt.setOptional(H,L,"bindMatrixInverse");let Yt=L.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),Rt.setValue(H,"boneTexture",Yt.boneTexture,nt))}L.isBatchedMesh&&(Rt.setOptional(H,L,"batchingTexture"),Rt.setValue(H,"batchingTexture",L._matricesTexture,nt),Rt.setOptional(H,L,"batchingIdTexture"),Rt.setValue(H,"batchingIdTexture",L._indirectTexture,nt),Rt.setOptional(H,L,"batchingColorTexture"),L._colorsTexture!==null&&Rt.setValue(H,"batchingColorTexture",L._colorsTexture,nt));let Qi=ee.morphAttributes;if((Qi.position!==void 0||Qi.normal!==void 0||Qi.color!==void 0)&&k.update(L,ee,ei),(Cs||ze.receiveShadow!==L.receiveShadow)&&(ze.receiveShadow=L.receiveShadow,Rt.setValue(H,"receiveShadow",L.receiveShadow)),(C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial)&&C.envMap===null&&G.environment!==null&&(zn.envMapIntensity.value=G.environmentIntensity),zn.dfgLUT!==void 0&&(zn.dfgLUT.value=HN()),Cs){if(Rt.setValue(H,"toneMappingExposure",P.toneMappingExposure),ze.needsLights&&rs(zn,ao),V&&C.fog===!0&&ge.refreshFogUniforms(zn,V),ge.refreshMaterialUniforms(zn,C,me,$e,M.state.transmissionRenderTarget[R.id]),ze.needsLights&&ze.numLightProbeGrids>0){let Yt=b,Cn=0;for(let vr of M.state.lightProbeGridArray)vr.texture!==null&&(Yt.textures[Cn]=vr.texture,Yt.min[Cn]=vr.boundingBox.min,Yt.max[Cn]=vr.boundingBox.max,Yt.resolution[Cn]=vr.resolution,Yt.intensity[Cn]=vr.intensity,Cn++);for(let vr in Yt)Yt[vr].length=Cn;zn.probesSH.value=Yt.textures,zn.probesMin.value=Yt.min,zn.probesMax.value=Yt.max,zn.probesResolution.value=Yt.resolution,zn.probesIntensity.value=Yt.intensity}Qa.upload(H,cc(ze),zn,nt)}if(C.isShaderMaterial&&C.uniformsNeedUpdate===!0&&(Qa.upload(H,cc(ze),zn,nt),C.uniformsNeedUpdate=!1),C.isSpriteMaterial&&Rt.setValue(H,"center",L.center),Rt.setValue(H,"modelViewMatrix",L.modelViewMatrix),Rt.setValue(H,"normalMatrix",L.normalMatrix),Rt.setValue(H,"modelMatrix",L.matrixWorld),C.uniformsGroups!==void 0){let Yt=C.uniformsGroups;for(let Cn=0,vr=Yt.length;Cn<vr;Cn++){let Ex=Yt[Cn];Ee.update(Ex,ei),Ee.bind(Ex,ei)}}return ei}function rs(R,G){R.ambientLightColor.needsUpdate=G,R.sunLights.needsUpdate=G,R.sunLightShadows.needsUpdate=G,R.directionalLights.needsUpdate=G,R.directionalLightShadows.needsUpdate=G,R.pointLights.needsUpdate=G,R.pointLightShadows.needsUpdate=G,R.spotLights.needsUpdate=G,R.spotLightShadows.needsUpdate=G,R.rectAreaLights.needsUpdate=G,R.hemisphereLights.needsUpdate=G}function so(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return te},this.setRenderTargetTextures=function(R,G,ee){let C=je.get(R);C.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,C.__autoAllocateDepthBuffer===!1&&(C.__useRenderToTexture=!1),je.get(R.texture).__webglTexture=G,je.get(R.depthTexture).__webglTexture=C.__autoAllocateDepthBuffer?void 0:ee,C.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,G){let ee=je.get(R);ee.__webglFramebuffer=G,ee.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(R,G=0,ee=0){te=R,Z=G,j=ee;let C=null,L=!1,V=!1;if(R){let Y=je.get(R);if(Y.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(H.FRAMEBUFFER,Y.__webglFramebuffer),de.copy(R.viewport),Te.copy(R.scissor),Ge=R.scissorTest,be.viewport(de),be.scissor(Te),be.setScissorTest(Ge),K=-1;return}else if(Y.__webglFramebuffer===void 0)nt.setupRenderTarget(R);else if(Y.__hasExternalTextures)nt.rebindTextures(R,je.get(R.texture).__webglTexture,je.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ie=R.depthTexture;if(Y.__boundDepthTexture!==Ie){if(Ie!==null&&je.has(Ie)&&(R.width!==Ie.image.width||R.height!==Ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(R)}}let ce=R.texture;(ce.isData3DTexture||ce.isDataArrayTexture||ce.isCompressedArrayTexture)&&(V=!0);let we=je.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(we[G])?C=we[G][ee]:C=we[G],L=!0):R.samples>0&&nt.useMultisampledRTT(R)===!1?C=je.get(R).__webglMultisampledFramebuffer:Array.isArray(we)?C=we[ee]:C=we,de.copy(R.viewport),Te.copy(R.scissor),Ge=R.scissorTest}else de.copy(Oe).multiplyScalar(me).round(),Te.copy(at).multiplyScalar(me).round(),Ge=St;if(ee!==0&&(C=U),be.bindFramebuffer(H.FRAMEBUFFER,C)&&be.drawBuffers(R,C),be.viewport(de),be.scissor(Te),be.setScissorTest(Ge),L){let Y=je.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+G,Y.__webglTexture,ee)}else if(V){let Y=G;for(let ce=0;ce<R.textures.length;ce++){let we=je.get(R.textures[ce]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+ce,we.__webglTexture,ee,Y)}}else if(R!==null&&ee!==0){let Y=je.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Y.__webglTexture,ee)}K=-1};function Rs(R){let G=je.get(R);return(G.__readFormat!==R.format||G.__readType!==R.type)&&(G.__readFormat=R.format,G.__readType=R.type,G.__formatReadable=$t.textureFormatReadable(R.format),G.__typeReadable=$t.textureTypeReadable(R.type)),G}this.readRenderTargetPixels=function(R,G,ee,C,L,V,J,Y=0){if(!(R&&R.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ce=je.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&J!==void 0&&(ce=ce[J]),Array.isArray(ce)&&(ce=ce[0]),ce){let we=be.getBoundFramebuffer(H.READ_FRAMEBUFFER);be.bindFramebuffer(H.READ_FRAMEBUFFER,ce);try{let Ie=R.textures[Y],Qe=Ie.format,Be=Ie.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Y);let pt=Rs(Ie);if(pt.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pt.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=R.width-C&&ee>=0&&ee<=R.height-L&&H.readPixels(G,ee,C,L,fe.convert(Qe),fe.convert(Be),V)}finally{be.bindFramebuffer(H.READ_FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(R,G,ee,C,L,V,J,Y=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ce=je.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&J!==void 0&&(ce=ce[J]),Array.isArray(ce)&&(ce=ce[0]),ce)if(G>=0&&G<=R.width-C&&ee>=0&&ee<=R.height-L){let we=be.getBoundFramebuffer(H.READ_FRAMEBUFFER);be.bindFramebuffer(H.READ_FRAMEBUFFER,ce);let Ie=R.textures[Y],Qe=Ie.format,Be=Ie.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Y);let pt=Rs(Ie);if(pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Qt),H.bufferData(H.PIXEL_PACK_BUFFER,V.byteLength,H.STREAM_READ),H.readPixels(G,ee,C,L,fe.convert(Qe),fe.convert(Be),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),be.bindFramebuffer(H.READ_FRAMEBUFFER,we);let qt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Cw(H,qt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Qt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,V),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Qt),H.deleteSync(qt),V}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,G=null,ee=0){let C=Math.pow(2,-ee),L=Math.floor(R.image.width*C),V=Math.floor(R.image.height*C),J=G!==null?G.x:0,Y=G!==null?G.y:0;nt.setTexture2D(R,0),be.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,ee,0,0,J,Y,L,V),be.unbindTexture()},this.copyTextureToTexture=function(R,G,ee=null,C=null,L=0,V=0){let J,Y,ce,we,Ie,Qe,Be,pt,Qt,qt=R.isCompressedTexture?R.mipmaps[V]:R.image;if(ee!==null)J=ee.max.x-ee.min.x,Y=ee.max.y-ee.min.y,ce=ee.isBox3?ee.max.z-ee.min.z:1,we=ee.min.x,Ie=ee.min.y,Qe=ee.isBox3?ee.min.z:0;else{let Rt=Math.pow(2,-L);J=Math.floor(R.width*Rt),Y=Math.floor(R.height*Rt),R.isDataArrayTexture?ce=qt.depth:R.isData3DTexture?ce=Math.floor(qt.depth*Rt):ce=1,we=0,Ie=0,Qe=0}C!==null?(Be=C.x,pt=C.y,Qt=C.z):(Be=0,pt=0,Qt=0);let Ht=fe.convert(G.format),Qn=fe.convert(G.type),ze;G.isData3DTexture?(nt.setTexture3D(G,0),ze=H.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(nt.setTexture2DArray(G,0),ze=H.TEXTURE_2D_ARRAY):(nt.setTexture2D(G,0),ze=H.TEXTURE_2D),be.activeTexture(H.TEXTURE0),be.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,G.flipY),be.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),be.pixelStorei(H.UNPACK_ALIGNMENT,G.unpackAlignment);let ui=be.getParameter(H.UNPACK_ROW_LENGTH),Dt=be.getParameter(H.UNPACK_IMAGE_HEIGHT),oo=be.getParameter(H.UNPACK_SKIP_PIXELS),ei=be.getParameter(H.UNPACK_SKIP_ROWS),ru=be.getParameter(H.UNPACK_SKIP_IMAGES);be.pixelStorei(H.UNPACK_ROW_LENGTH,qt.width),be.pixelStorei(H.UNPACK_IMAGE_HEIGHT,qt.height),be.pixelStorei(H.UNPACK_SKIP_PIXELS,we),be.pixelStorei(H.UNPACK_SKIP_ROWS,Ie),be.pixelStorei(H.UNPACK_SKIP_IMAGES,Qe);let Cs=R.isDataArrayTexture||R.isData3DTexture,ao=G.isDataArrayTexture||G.isData3DTexture;if(R.isDepthTexture){let Rt=je.get(R),zn=je.get(G),Qi=je.get(Rt.__renderTarget),Yt=je.get(zn.__renderTarget);be.bindFramebuffer(H.READ_FRAMEBUFFER,Qi.__webglFramebuffer),be.bindFramebuffer(H.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let Cn=0;Cn<ce;Cn++)Cs&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,je.get(R).__webglTexture,L,Qe+Cn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,je.get(G).__webglTexture,V,Qt+Cn)),H.blitFramebuffer(we,Ie,we+J,Ie+Y,Be,pt,Be+J,pt+Y,H.DEPTH_BUFFER_BIT,H.NEAREST);be.bindFramebuffer(H.READ_FRAMEBUFFER,null),be.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(L!==0||R.isRenderTargetTexture||je.has(R)){let Rt=je.get(R),zn=je.get(G);be.bindFramebuffer(H.READ_FRAMEBUFFER,z),be.bindFramebuffer(H.DRAW_FRAMEBUFFER,q);for(let Qi=0;Qi<ce;Qi++)Cs?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Rt.__webglTexture,L,Qe+Qi):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Rt.__webglTexture,L),ao?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,zn.__webglTexture,V,Qt+Qi):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,zn.__webglTexture,V),L!==0?H.blitFramebuffer(we,Ie,we+J,Ie+Y,Be,pt,Be+J,pt+Y,H.COLOR_BUFFER_BIT,H.NEAREST):ao?H.copyTexSubImage3D(ze,V,Be,pt,Qt+Qi,we,Ie,J,Y):H.copyTexSubImage2D(ze,V,Be,pt,we,Ie,J,Y);be.bindFramebuffer(H.READ_FRAMEBUFFER,null),be.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else ao?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(ze,V,Be,pt,Qt,J,Y,ce,Ht,Qn,qt.data):G.isCompressedArrayTexture?H.compressedTexSubImage3D(ze,V,Be,pt,Qt,qt.width,qt.height,ce,Ht,qt.data):H.texSubImage3D(ze,V,Be,pt,Qt,J,Y,ce,Ht,Qn,qt):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,V,Be,pt,J,Y,Ht,Qn,qt.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,V,Be,pt,qt.width,qt.height,Ht,qt.data):H.texSubImage2D(H.TEXTURE_2D,V,Be,pt,J,Y,Ht,Qn,qt);be.pixelStorei(H.UNPACK_ROW_LENGTH,ui),be.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Dt),be.pixelStorei(H.UNPACK_SKIP_PIXELS,oo),be.pixelStorei(H.UNPACK_SKIP_ROWS,ei),be.pixelStorei(H.UNPACK_SKIP_IMAGES,ru),V===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&H.generateMipmap(ze),be.unbindTexture()},this.initRenderTarget=function(R){je.get(R).__webglFramebuffer===void 0&&nt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?nt.setTextureCube(R,0):R.isData3DTexture?nt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?nt.setTexture2DArray(R,0):nt.setTexture2D(R,0),be.unbindTexture()},this.resetState=function(){Z=0,j=0,te=null,be.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var yE={type:"change"},Rg={type:"start"},vE={type:"end"},_d=new Gr,_E=new ki,$N=Math.cos(70*xn.DEG2RAD),kn=new F,Ci=2*Math.PI,Nt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ig=1e-6,vd=class extends No{constructor(e,t=null){super(e,t),this.state=Nt.NONE,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Qs.ROTATE,MIDDLE:Qs.DOLLY,RIGHT:Qs.PAN},this.touches={ONE:eo.ROTATE,TWO:eo.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new F,this._lastQuaternion=new wt,this._lastTargetPosition=new F,this._quat=new wt().setFromUnitVectors(e.up,new F(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new qa,this._sphericalDelta=new qa,this._scale=1,this._panOffset=new F,this._rotateStart=new ke,this._rotateEnd=new ke,this._rotateDelta=new ke,this._panStart=new ke,this._panEnd=new ke,this._panDelta=new ke,this._dollyStart=new ke,this._dollyEnd=new ke,this._dollyDelta=new ke,this._dollyDirection=new F,this._mouse=new ke,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=qN.bind(this),this._onPointerDown=WN.bind(this),this._onPointerUp=jN.bind(this),this._onContextMenu=eF.bind(this),this._onMouseWheel=YN.bind(this),this._onKeyDown=ZN.bind(this),this._onTouchStart=JN.bind(this),this._onTouchMove=QN.bind(this),this._onMouseDown=XN.bind(this),this._onMouseMove=KN.bind(this),this._interceptControlDown=tF.bind(this),this._interceptControlUp=nF.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Nt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(yE),this.update(),this.state=Nt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;kn.copy(t).sub(this.target),kn.applyQuaternion(this._quat),this._spherical.setFromVector3(kn),this.autoRotate&&this.state===Nt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=Ci:i>Math.PI&&(i-=Ci),r<-Math.PI?r+=Ci:r>Math.PI&&(r-=Ci),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(kn.setFromSpherical(this._spherical),kn.applyQuaternion(this._quatInverse),t.copy(this.target).add(kn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=kn.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){let a=new F(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;let l=new F(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=kn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(_d.origin.copy(this.object.position),_d.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(_d.direction))<$N?this.object.lookAt(this.target):(_E.setFromNormalAndCoplanarPoint(this.object.up,this.target),_d.intersectPlane(_E,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Ig||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ig||this._lastTargetPosition.distanceToSquared(this.target)>Ig?(this.dispatchEvent(yE),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Ci/60*this.autoRotateSpeed*e:Ci/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){kn.setFromMatrixColumn(t,0),kn.multiplyScalar(-e),this._panOffset.add(kn)}_panUp(e,t){this.screenSpacePanning===!0?kn.setFromMatrixColumn(t,1):(kn.setFromMatrixColumn(t,0),kn.crossVectors(this.object.up,kn)),kn.multiplyScalar(e),this._panOffset.add(kn)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;kn.copy(r).sub(this.target);let s=kn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=e-i.left,s=t-i.top,o=i.width,a=i.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ci*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ci*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Ci*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Ci*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Ci*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Ci*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ci*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ci*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ke,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function WN(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function qN(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function jN(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(vE),this.state=Nt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function XN(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Qs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Nt.DOLLY;break;case Qs.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Nt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Nt.ROTATE}break;case Qs.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Nt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Nt.PAN}break;default:this.state=Nt.NONE}this.state!==Nt.NONE&&this.dispatchEvent(Rg)}function KN(n){switch(this.state){case Nt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Nt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Nt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function YN(n){this.enabled===!1||this.enableZoom===!1||this.state!==Nt.NONE||(n.preventDefault(),this.dispatchEvent(Rg),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(vE))}function ZN(n){this.enabled!==!1&&this._handleKeyDown(n)}function JN(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case eo.ROTATE:if(this.enableRotate===!1){this.state=Nt.NONE;break}this._handleTouchStartRotate(n),this.state=Nt.TOUCH_ROTATE;break;case eo.PAN:if(this.enablePan===!1){this.state=Nt.NONE;break}this._handleTouchStartPan(n),this.state=Nt.TOUCH_PAN;break;default:this.state=Nt.NONE}break;case 2:switch(this.touches.TWO){case eo.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Nt.TOUCH_DOLLY_PAN;break;case eo.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Nt.TOUCH_DOLLY_ROTATE;break;default:this.state=Nt.NONE}break;default:this.state=Nt.NONE}this.state!==Nt.NONE&&this.dispatchEvent(Rg)}function QN(n){switch(this._trackPointer(n),this.state){case Nt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Nt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Nt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Nt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Nt.NONE}}function eF(n){this.enabled!==!1&&n.preventDefault()}function tF(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function nF(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Go=new Oo,yn=new F,io=new F,on=new wt,bE={X:new F(1,0,0),Y:new F(0,1,0),Z:new F(0,0,1)},Cg={type:"change"},ME={type:"mouseDown",mode:null},SE={type:"mouseUp",mode:null},TE={type:"objectChange"},wd=class extends No{constructor(e,t=null){super(void 0,t);let i=new Lg(this);this._root=i;let r=new Dg;this._gizmo=r,i.add(r);let s=new Og;this._plane=s,i.add(s);let o=this;function a(v,b){let A=b;Object.defineProperty(o,v,{get:function(){return A!==void 0?A:b},set:function(M){A!==M&&(A=M,s[v]=M,r[v]=M,o.dispatchEvent({type:v+"-changed",value:M}),o.dispatchEvent(Cg))}}),o[v]=b,s[v]=b,r[v]=b}a("camera",e),a("object",void 0),a("enabled",!0),a("axis",null),a("mode","translate"),a("translationSnap",null),a("rotationSnap",null),a("scaleSnap",null),a("space","world"),a("size",1),this.viewport=null,a("dragging",!1),a("showX",!0),a("showY",!0),a("showZ",!0),a("showXY",!0),a("showYZ",!0),a("showXZ",!0),a("showXYZE",!0),a("showE",!0),a("minX",-1/0),a("maxX",1/0),a("minY",-1/0),a("maxY",1/0),a("minZ",-1/0),a("maxZ",1/0);let c=new F,l=new F,u=new wt,p=new wt,h=new F,d=new wt,f=new F,_=new F,g=new F,x=0,T=new F;a("worldPosition",c),a("worldPositionStart",l),a("worldQuaternion",u),a("worldQuaternionStart",p),a("cameraPosition",h),a("cameraQuaternion",d),a("pointStart",f),a("pointEnd",_),a("rotationAxis",g),a("rotationAngle",x),a("eye",T),this._offset=new F,this._startNorm=new F,this._endNorm=new F,this._cameraScale=new F,this._parentPosition=new F,this._parentQuaternion=new wt,this._parentQuaternionInv=new wt,this._parentScale=new F,this._worldScaleStart=new F,this._worldQuaternionInv=new wt,this._worldScale=new F,this._positionStart=new F,this._quaternionStart=new wt,this._scaleStart=new F,this._getPointer=iF.bind(this),this._onPointerDown=sF.bind(this),this._onPointerHover=rF.bind(this),this._onPointerMove=oF.bind(this),this._onPointerUp=aF.bind(this),t!==null&&this.connect(t)}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointermove",this._onPointerHover),this.domElement.addEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerHover),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction=""}getHelper(){return this._root}pointerHover(e){if(this.object===void 0||this.dragging===!0)return;e!==null&&Go.setFromCamera(e,this.camera);let t=Pg(this._gizmo.picker[this.mode],Go);t?this.axis=t.object.name:this.axis=null}pointerDown(e){if(!(this.object===void 0||this.dragging===!0||e!=null&&e.button!==0)&&this.axis!==null){e!==null&&Go.setFromCamera(e,this.camera),this._plane.updateMatrixWorld();let t=Pg(this._plane,Go,!0);t&&(this.object.updateMatrixWorld(),this.object.parent.updateMatrixWorld(),this._positionStart.copy(this.object.position),this._quaternionStart.copy(this.object.quaternion),this._scaleStart.copy(this.object.scale),this.object.matrixWorld.decompose(this.worldPositionStart,this.worldQuaternionStart,this._worldScaleStart),this.pointStart.copy(t.point).sub(this.worldPositionStart)),this.dragging=!0,ME.mode=this.mode,this.dispatchEvent(ME)}}pointerMove(e){let t=this.axis,i=this.mode,r=this.object,s=this.space;if(i==="scale"?s="local":(t==="E"||t==="XYZE"||t==="XYZ")&&(s="world"),r===void 0||t===null||this.dragging===!1||e!==null&&e.button!==-1)return;e!==null&&Go.setFromCamera(e,this.camera);let o=Pg(this._plane,Go,!0);if(o){if(this.pointEnd.copy(o.point).sub(this.worldPositionStart),i==="translate")this._offset.copy(this.pointEnd).sub(this.pointStart),s==="local"&&t!=="XYZ"&&this._offset.applyQuaternion(this._worldQuaternionInv),t.indexOf("X")===-1&&(this._offset.x=0),t.indexOf("Y")===-1&&(this._offset.y=0),t.indexOf("Z")===-1&&(this._offset.z=0),s==="local"&&t!=="XYZ"?this._offset.applyQuaternion(this._quaternionStart).divide(this._parentScale):this._offset.applyQuaternion(this._parentQuaternionInv).divide(this._parentScale),r.position.copy(this._offset).add(this._positionStart),this.translationSnap&&(s==="local"&&(r.position.applyQuaternion(on.copy(this._quaternionStart).invert()),t.search("X")!==-1&&(r.position.x=Math.round(r.position.x/this.translationSnap)*this.translationSnap),t.search("Y")!==-1&&(r.position.y=Math.round(r.position.y/this.translationSnap)*this.translationSnap),t.search("Z")!==-1&&(r.position.z=Math.round(r.position.z/this.translationSnap)*this.translationSnap),r.position.applyQuaternion(this._quaternionStart)),s==="world"&&(r.getWorldPosition(yn),t.search("X")!==-1&&(yn.x=Math.round(yn.x/this.translationSnap)*this.translationSnap),t.search("Y")!==-1&&(yn.y=Math.round(yn.y/this.translationSnap)*this.translationSnap),t.search("Z")!==-1&&(yn.z=Math.round(yn.z/this.translationSnap)*this.translationSnap),r.position.copy(r.parent.worldToLocal(yn)))),r.position.x=Math.max(this.minX,Math.min(this.maxX,r.position.x)),r.position.y=Math.max(this.minY,Math.min(this.maxY,r.position.y)),r.position.z=Math.max(this.minZ,Math.min(this.maxZ,r.position.z));else if(i==="scale"){if(t.search("XYZ")!==-1){let a=this.pointEnd.length()/this.pointStart.length();this.pointEnd.dot(this.pointStart)<0&&(a*=-1),io.set(a,a,a)}else yn.copy(this.pointStart),io.copy(this.pointEnd),yn.applyQuaternion(this._worldQuaternionInv),io.applyQuaternion(this._worldQuaternionInv),io.divide(yn),t.search("X")===-1&&(io.x=1),t.search("Y")===-1&&(io.y=1),t.search("Z")===-1&&(io.z=1);r.scale.copy(this._scaleStart).multiply(io),this.scaleSnap&&(t.search("X")!==-1&&(r.scale.x=Math.round(r.scale.x/this.scaleSnap)*this.scaleSnap||this.scaleSnap),t.search("Y")!==-1&&(r.scale.y=Math.round(r.scale.y/this.scaleSnap)*this.scaleSnap||this.scaleSnap),t.search("Z")!==-1&&(r.scale.z=Math.round(r.scale.z/this.scaleSnap)*this.scaleSnap||this.scaleSnap))}else if(i==="rotate"){this._offset.copy(this.pointEnd).sub(this.pointStart);let a=20/this.worldPosition.distanceTo(yn.setFromMatrixPosition(this.camera.matrixWorld)),c=!1;t==="XYZE"?(this.rotationAxis.copy(this._offset).cross(this.eye).normalize(),this.rotationAngle=this._offset.dot(yn.copy(this.rotationAxis).cross(this.eye))*a):(t==="X"||t==="Y"||t==="Z")&&(this.rotationAxis.copy(bE[t]),yn.copy(bE[t]),s==="local"&&yn.applyQuaternion(this.worldQuaternion),yn.cross(this.eye),yn.length()===0?c=!0:this.rotationAngle=this._offset.dot(yn.normalize())*a),(t==="E"||c)&&(this.rotationAxis.copy(this.eye),this.rotationAngle=this.pointEnd.angleTo(this.pointStart),this._startNorm.copy(this.pointStart).normalize(),this._endNorm.copy(this.pointEnd).normalize(),this.rotationAngle*=this._endNorm.cross(this._startNorm).dot(this.eye)<0?1:-1),this.rotationSnap&&(this.rotationAngle=Math.round(this.rotationAngle/this.rotationSnap)*this.rotationSnap),s==="local"&&t!=="E"&&t!=="XYZE"?(r.quaternion.copy(this._quaternionStart),r.quaternion.multiply(on.setFromAxisAngle(this.rotationAxis,this.rotationAngle)).normalize()):(this.rotationAxis.applyQuaternion(this._parentQuaternionInv),r.quaternion.copy(on.setFromAxisAngle(this.rotationAxis,this.rotationAngle)),r.quaternion.multiply(this._quaternionStart).normalize())}this.dispatchEvent(Cg),this.dispatchEvent(TE)}}pointerUp(e){e!==null&&e.button!==0||(this.dragging&&this.axis!==null&&(SE.mode=this.mode,this.dispatchEvent(SE)),this.dragging=!1,this.axis=null)}dispose(){this.disconnect(),this._root.dispose()}attach(e){return this.object=e,this._root.visible=!0,this}detach(){return this.object=void 0,this.axis=null,this._root.visible=!1,this}reset(){this.enabled&&this.dragging&&(this.object.position.copy(this._positionStart),this.object.quaternion.copy(this._quaternionStart),this.object.scale.copy(this._scaleStart),this.dispatchEvent(Cg),this.dispatchEvent(TE),this.pointStart.copy(this.pointEnd))}getRaycaster(){return Go}getMode(){return this.mode}setMode(e){this.mode=e}setTranslationSnap(e){this.translationSnap=e}setRotationSnap(e){this.rotationSnap=e}setScaleSnap(e){this.scaleSnap=e}setSize(e){this.size=e}setSpace(e){this.space=e}setColors(e,t,i,r){let s=this._gizmo.materialLib;s.xAxis.color.set(e),s.yAxis.color.set(t),s.zAxis.color.set(i),s.active.color.set(r),s.xAxisTransparent.color.set(e),s.yAxisTransparent.color.set(t),s.zAxisTransparent.color.set(i),s.activeTransparent.color.set(r),s.xAxis._color&&s.xAxis._color.set(e),s.yAxis._color&&s.yAxis._color.set(t),s.zAxis._color&&s.zAxis._color.set(i),s.active._color&&s.active._color.set(r),s.xAxisTransparent._color&&s.xAxisTransparent._color.set(e),s.yAxisTransparent._color&&s.yAxisTransparent._color.set(t),s.zAxisTransparent._color&&s.zAxisTransparent._color.set(i),s.activeTransparent._color&&s.activeTransparent._color.set(r)}};function iF(n){if(this.domElement.ownerDocument.pointerLockElement)return{x:0,y:0,button:n.button};{let e=this.domElement.getBoundingClientRect(),t=this.viewport,i,r,s,o;return t!==null?(i=t.x,r=e.height-t.y-t.w,s=t.z,o=t.w):(i=0,r=0,s=e.width,o=e.height),{x:(n.clientX-e.left-i)/s*2-1,y:-(n.clientY-e.top-r)/o*2+1,button:n.button}}}function rF(n){if(this.enabled)switch(n.pointerType){case"mouse":case"pen":this.pointerHover(this._getPointer(n));break}}function sF(n){this.enabled&&(document.pointerLockElement||this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.pointerHover(this._getPointer(n)),this.pointerDown(this._getPointer(n)))}function oF(n){this.enabled&&this.pointerMove(this._getPointer(n))}function aF(n){this.enabled&&(this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.pointerUp(this._getPointer(n)))}function Pg(n,e,t){let i=e.intersectObject(n,!0);for(let r=0;r<i.length;r++)if(i[r].object.visible||t)return i[r];return!1}var bd=new Mn,Vt=new F(0,1,0),wE=new F(0,0,0),EE=new Le,Md=new wt,Td=new wt,es=new F,Ed=new Le,Wl=new F(1,0,0),Ho=new F(0,1,0),ql=new F(0,0,1),Sd=new F,Vl=new F,$l=new F,Lg=class extends Ot{constructor(e){super(),this.isTransformControlsRoot=!0,this.controls=e,this.visible=!1}updateMatrixWorld(e){let t=this.controls;t.object!==void 0&&(t.object.updateMatrixWorld(),t.object.parent===null?console.error("TransformControls: The attached 3D object must be a part of the scene graph."):t.object.parent.matrixWorld.decompose(t._parentPosition,t._parentQuaternion,t._parentScale),t.object.matrixWorld.decompose(t.worldPosition,t.worldQuaternion,t._worldScale),t._parentQuaternionInv.copy(t._parentQuaternion).invert(),t._worldQuaternionInv.copy(t.worldQuaternion).invert()),t.camera.updateMatrixWorld(),t.camera.matrixWorld.decompose(t.cameraPosition,t.cameraQuaternion,t._cameraScale),t.camera.isOrthographicCamera?t.camera.getWorldDirection(t.eye).negate():t.eye.copy(t.cameraPosition).sub(t.worldPosition).normalize(),this.parent&&(Ed.copy(this.parent.matrixWorld).invert(),Ed.decompose(this.position,this.quaternion,this.scale)),super.updateMatrixWorld(e)}dispose(){super.dispose(),this.traverse(function(e){e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose()})}},Dg=class extends Ot{constructor(){super(),this.isTransformControlsGizmo=!0,this.type="TransformControlsGizmo";let e=new zi({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),t=new ai({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),i=e.clone();i.opacity=.15;let r=t.clone();r.opacity=.5;let s=e.clone();s.color.setHex(16711680);let o=e.clone();o.color.setHex(65280);let a=e.clone();a.color.setHex(255);let c=e.clone();c.color.setHex(16711680),c.opacity=.5;let l=e.clone();l.color.setHex(65280),l.opacity=.5;let u=e.clone();u.color.setHex(255),u.opacity=.5;let p=e.clone();p.opacity=.25;let h=e.clone();h.color.setHex(16776960),h.opacity=.25;let d=e.clone();d.color.setHex(16776960);let f=e.clone();f.color.setHex(7895160),this.materialLib={xAxis:s,yAxis:o,zAxis:a,active:d,xAxisTransparent:c,yAxisTransparent:l,zAxisTransparent:u,activeTransparent:h};let _=new Xn(0,.04,.1,12);_.translate(0,.05,0);let g=new gn(.08,.08,.08);g.translate(0,.04,0);let x=new It;x.setAttribute("position",new Ke([0,0,0,1,0,0],3));let T=new Xn(.0075,.0075,.5,3);T.translate(0,.25,0);function v(q,Z){let j=new bs(q,.0075,3,64,Z*Math.PI*2);return j.rotateY(Math.PI/2),j.rotateX(Math.PI/2),j}function b(){let q=new It;return q.setAttribute("position",new Ke([0,0,0,1,1,1],3)),q}let A={X:[[new xe(_,s),[.5,0,0],[0,0,-Math.PI/2]],[new xe(_,s),[-.5,0,0],[0,0,Math.PI/2]],[new xe(T,s),[0,0,0],[0,0,-Math.PI/2]]],Y:[[new xe(_,o),[0,.5,0]],[new xe(_,o),[0,-.5,0],[Math.PI,0,0]],[new xe(T,o)]],Z:[[new xe(_,a),[0,0,.5],[Math.PI/2,0,0]],[new xe(_,a),[0,0,-.5],[-Math.PI/2,0,0]],[new xe(T,a),null,[Math.PI/2,0,0]]],XYZ:[[new xe(new Ys(.1,0),p),[0,0,0]]],XY:[[new xe(new gn(.15,.15,.01),u),[.15,.15,0]]],YZ:[[new xe(new gn(.15,.15,.01),c),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new xe(new gn(.15,.15,.01),l),[.15,0,.15],[-Math.PI/2,0,0]]]},M={X:[[new xe(new Xn(.2,0,.6,4),i),[.3,0,0],[0,0,-Math.PI/2]],[new xe(new Xn(.2,0,.6,4),i),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new xe(new Xn(.2,0,.6,4),i),[0,.3,0]],[new xe(new Xn(.2,0,.6,4),i),[0,-.3,0],[0,0,Math.PI]]],Z:[[new xe(new Xn(.2,0,.6,4),i),[0,0,.3],[Math.PI/2,0,0]],[new xe(new Xn(.2,0,.6,4),i),[0,0,-.3],[-Math.PI/2,0,0]]],XYZ:[[new xe(new Ys(.2,0),i)]],XY:[[new xe(new gn(.2,.2,.01),i),[.15,.15,0]]],YZ:[[new xe(new gn(.2,.2,.01),i),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new xe(new gn(.2,.2,.01),i),[.15,0,.15],[-Math.PI/2,0,0]]]},m={START:[[new xe(new Ys(.01,2),r),null,null,null,"helper"]],END:[[new xe(new Ys(.01,2),r),null,null,null,"helper"]],DELTA:[[new jn(b(),r),null,null,null,"helper"]],X:[[new jn(x,r),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new jn(x,r),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new jn(x,r),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]},S={XYZE:[[new xe(v(.5,1),f),null,[0,Math.PI/2,0]]],X:[[new xe(v(.5,.5),s)]],Y:[[new xe(v(.5,.5),o),null,[0,0,-Math.PI/2]]],Z:[[new xe(v(.5,.5),a),null,[0,Math.PI/2,0]]],E:[[new xe(v(.75,1),h),null,[0,Math.PI/2,0]]]},D={AXIS:[[new jn(x,r),[-1e3,0,0],null,[1e6,1,1],"helper"]]},P={XYZE:[[new xe(new _l(.25,10,8),i)]],X:[[new xe(new bs(.5,.1,4,24),i),[0,0,0],[0,-Math.PI/2,-Math.PI/2]]],Y:[[new xe(new bs(.5,.1,4,24),i),[0,0,0],[Math.PI/2,0,0]]],Z:[[new xe(new bs(.5,.1,4,24),i),[0,0,0],[0,0,-Math.PI/2]]],E:[[new xe(new bs(.75,.1,2,24),i)]]},N={X:[[new xe(g,s),[.5,0,0],[0,0,-Math.PI/2]],[new xe(T,s),[0,0,0],[0,0,-Math.PI/2]],[new xe(g,s),[-.5,0,0],[0,0,Math.PI/2]]],Y:[[new xe(g,o),[0,.5,0]],[new xe(T,o)],[new xe(g,o),[0,-.5,0],[0,0,Math.PI]]],Z:[[new xe(g,a),[0,0,.5],[Math.PI/2,0,0]],[new xe(T,a),[0,0,0],[Math.PI/2,0,0]],[new xe(g,a),[0,0,-.5],[-Math.PI/2,0,0]]],XY:[[new xe(new gn(.15,.15,.01),u),[.15,.15,0]]],YZ:[[new xe(new gn(.15,.15,.01),c),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new xe(new gn(.15,.15,.01),l),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new xe(new gn(.1,.1,.1),p)]]},B={X:[[new xe(new Xn(.2,0,.6,4),i),[.3,0,0],[0,0,-Math.PI/2]],[new xe(new Xn(.2,0,.6,4),i),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new xe(new Xn(.2,0,.6,4),i),[0,.3,0]],[new xe(new Xn(.2,0,.6,4),i),[0,-.3,0],[0,0,Math.PI]]],Z:[[new xe(new Xn(.2,0,.6,4),i),[0,0,.3],[Math.PI/2,0,0]],[new xe(new Xn(.2,0,.6,4),i),[0,0,-.3],[-Math.PI/2,0,0]]],XY:[[new xe(new gn(.2,.2,.01),i),[.15,.15,0]]],YZ:[[new xe(new gn(.2,.2,.01),i),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new xe(new gn(.2,.2,.01),i),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new xe(new gn(.2,.2,.2),i),[0,0,0]]]},U={X:[[new jn(x,r),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new jn(x,r),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new jn(x,r),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]};function z(q){let Z=new Ot;for(let j in q)for(let te=q[j].length;te--;){let K=q[j][te][0].clone(),ae=q[j][te][1],de=q[j][te][2],Te=q[j][te][3],Ge=q[j][te][4];K.name=j,K.tag=Ge,ae&&K.position.set(ae[0],ae[1],ae[2]),de&&K.rotation.set(de[0],de[1],de[2]),Te&&K.scale.set(Te[0],Te[1],Te[2]),K.updateMatrix();let ne=K.geometry.clone();ne.applyMatrix4(K.matrix),K.geometry=ne,K.renderOrder=1/0,K.position.set(0,0,0),K.rotation.set(0,0,0),K.scale.set(1,1,1),Z.add(K)}return Z}this.gizmo={},this.picker={},this.helper={},this.add(this.gizmo.translate=z(A)),this.add(this.gizmo.rotate=z(S)),this.add(this.gizmo.scale=z(N)),this.add(this.picker.translate=z(M)),this.add(this.picker.rotate=z(P)),this.add(this.picker.scale=z(B)),this.add(this.helper.translate=z(m)),this.add(this.helper.rotate=z(D)),this.add(this.helper.scale=z(U)),this.picker.translate.visible=!1,this.picker.rotate.visible=!1,this.picker.scale.visible=!1}updateMatrixWorld(e){let i=(this.mode==="scale"?"local":this.space)==="local"?this.worldQuaternion:Td;this.gizmo.translate.visible=this.mode==="translate",this.gizmo.rotate.visible=this.mode==="rotate",this.gizmo.scale.visible=this.mode==="scale",this.helper.translate.visible=this.mode==="translate",this.helper.rotate.visible=this.mode==="rotate",this.helper.scale.visible=this.mode==="scale";let r=[];r=r.concat(this.picker[this.mode].children),r=r.concat(this.gizmo[this.mode].children),r=r.concat(this.helper[this.mode].children);for(let s=0;s<r.length;s++){let o=r[s];o.visible=!0,o.rotation.set(0,0,0),o.position.copy(this.worldPosition);let a;if(this.camera.isOrthographicCamera?a=(this.camera.top-this.camera.bottom)/this.camera.zoom:a=this.worldPosition.distanceTo(this.cameraPosition)*Math.min(1.9*Math.tan(Math.PI*this.camera.fov/360)/this.camera.zoom,7),o.scale.set(1,1,1).multiplyScalar(a*this.size/4),o.tag==="helper"){o.visible=!1,o.name==="AXIS"?(o.visible=!!this.axis,this.axis==="X"&&(on.setFromEuler(bd.set(0,0,0)),o.quaternion.copy(i).multiply(on),Math.abs(Vt.copy(Wl).applyQuaternion(i).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="Y"&&(on.setFromEuler(bd.set(0,0,Math.PI/2)),o.quaternion.copy(i).multiply(on),Math.abs(Vt.copy(Ho).applyQuaternion(i).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="Z"&&(on.setFromEuler(bd.set(0,Math.PI/2,0)),o.quaternion.copy(i).multiply(on),Math.abs(Vt.copy(ql).applyQuaternion(i).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="XYZE"&&(on.setFromEuler(bd.set(0,Math.PI/2,0)),Vt.copy(this.rotationAxis),o.quaternion.setFromRotationMatrix(EE.lookAt(wE,Vt,Ho)),o.quaternion.multiply(on),o.visible=this.dragging),this.axis==="E"&&(o.visible=!1)):o.name==="START"?(o.position.copy(this.worldPositionStart),o.visible=this.dragging):o.name==="END"?(o.position.copy(this.worldPosition),o.visible=this.dragging):o.name==="DELTA"?(o.position.copy(this.worldPositionStart),o.quaternion.copy(this.worldQuaternionStart),yn.set(1e-10,1e-10,1e-10).add(this.worldPositionStart).sub(this.worldPosition).multiplyScalar(-1),yn.applyQuaternion(this.worldQuaternionStart.clone().invert()),o.scale.copy(yn),o.visible=this.dragging):(o.quaternion.copy(i),this.dragging?o.position.copy(this.worldPositionStart):o.position.copy(this.worldPosition),this.axis&&(o.visible=this.axis.search(o.name)!==-1));continue}o.quaternion.copy(i),this.mode==="translate"||this.mode==="scale"?(o.name==="X"&&Math.abs(Vt.copy(Wl).applyQuaternion(i).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="Y"&&Math.abs(Vt.copy(Ho).applyQuaternion(i).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="Z"&&Math.abs(Vt.copy(ql).applyQuaternion(i).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="XY"&&Math.abs(Vt.copy(ql).applyQuaternion(i).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="YZ"&&Math.abs(Vt.copy(Wl).applyQuaternion(i).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="XZ"&&Math.abs(Vt.copy(Ho).applyQuaternion(i).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1)):this.mode==="rotate"&&(Md.copy(i),Vt.copy(this.eye).applyQuaternion(on.copy(i).invert()),o.name.search("E")!==-1&&o.quaternion.setFromRotationMatrix(EE.lookAt(this.eye,wE,Ho)),o.name==="X"&&(on.setFromAxisAngle(Wl,Math.atan2(-Vt.y,Vt.z)),on.multiplyQuaternions(Md,on),o.quaternion.copy(on)),o.name==="Y"&&(on.setFromAxisAngle(Ho,Math.atan2(Vt.x,Vt.z)),on.multiplyQuaternions(Md,on),o.quaternion.copy(on)),o.name==="Z"&&(on.setFromAxisAngle(ql,Math.atan2(Vt.y,Vt.x)),on.multiplyQuaternions(Md,on),o.quaternion.copy(on))),o.visible=o.visible&&(o.name.indexOf("X")===-1||this.showX),o.visible=o.visible&&(o.name.indexOf("Y")===-1||this.showY),o.visible=o.visible&&(o.name.indexOf("Z")===-1||this.showZ),o.visible=o.visible&&(o.name.indexOf("E")===-1||this.showX&&this.showY&&this.showZ),o.visible=o.visible&&(o.name.indexOf("XY")===-1||this.showXY),o.visible=o.visible&&(o.name.indexOf("YZ")===-1||this.showYZ),o.visible=o.visible&&(o.name.indexOf("XZ")===-1||this.showXZ),o.visible=o.visible&&(o.name!=="E"||this.showE),o.visible=o.visible&&(o.name!=="XYZE"||this.showXYZE),o.material._color=o.material._color||o.material.color.clone(),o.material._opacity=o.material._opacity||o.material.opacity,o.material.color.copy(o.material._color),o.material.opacity=o.material._opacity,this.enabled&&this.axis&&(o.name===this.axis?(o.material.color.copy(this.materialLib.active.color),o.material.opacity=1):this.axis.split("").some(function(c){return o.name===c})&&(o.material.color.copy(this.materialLib.active.color),o.material.opacity=1))}super.updateMatrixWorld(e)}},Og=class extends xe{constructor(){super(new Ro(1e5,1e5,2,2),new zi({visible:!1,wireframe:!0,side:Ii,transparent:!0,opacity:.1,toneMapped:!1})),this.isTransformControlsPlane=!0,this.type="TransformControlsPlane"}updateMatrixWorld(e){let t=this.space;switch(this.position.copy(this.worldPosition),this.mode==="scale"&&(t="local"),Sd.copy(Wl).applyQuaternion(t==="local"?this.worldQuaternion:Td),Vl.copy(Ho).applyQuaternion(t==="local"?this.worldQuaternion:Td),$l.copy(ql).applyQuaternion(t==="local"?this.worldQuaternion:Td),Vt.copy(Vl),this.mode){case"translate":case"scale":switch(this.axis){case"X":Vt.copy(this.eye).cross(Sd),es.copy(Sd).cross(Vt);break;case"Y":Vt.copy(this.eye).cross(Vl),es.copy(Vl).cross(Vt);break;case"Z":Vt.copy(this.eye).cross($l),es.copy($l).cross(Vt);break;case"XY":es.copy($l);break;case"YZ":es.copy(Sd);break;case"XZ":Vt.copy($l),es.copy(Vl);break;case"XYZ":case"E":es.set(0,0,0);break}break;default:es.set(0,0,0)}es.length()===0?this.quaternion.copy(this.cameraQuaternion):(Ed.lookAt(yn.set(0,0,0),es,Vt),this.quaternion.setFromRotationMatrix(Ed)),super.updateMatrixWorld(e)}};var cF=new Float64Array(1),d_e=new Int32Array(cF.buffer);function Ng(n,e){if(e===rg)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Za||e===kl){let t=n.getIndex();if(t===null){let s=[],o=n.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)s.push(a);n.setIndex(s),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,r=[];if(e===Za)for(let s=1;s<=i;s++)r.push(t.getX(0)),r.push(t.getX(s)),r.push(t.getX(s+1));else for(let s=0;s<i;s++)s%2===0?(r.push(t.getX(s)),r.push(t.getX(s+1)),r.push(t.getX(s+2))):(r.push(t.getX(s+2)),r.push(t.getX(s+1)),r.push(t.getX(s)));return r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(r),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function AE(n){let e=new Map,t=new Map,i=n.clone();return IE(n,i,function(r,s){e.set(s,r),t.set(r,s)}),i.traverse(function(r){if(!r.isSkinnedMesh)return;let s=r,o=e.get(r),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(c){return t.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),i}function IE(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)IE(n.children[i],e.children[i],t)}var Ad=class extends Rn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Hg(t)}),this.register(function(t){return new Vg(t)}),this.register(function(t){return new $g(t)}),this.register(function(t){return new Qg(t)}),this.register(function(t){return new ex(t)}),this.register(function(t){return new tx(t)}),this.register(function(t){return new qg(t)}),this.register(function(t){return new jg(t)}),this.register(function(t){return new Xg(t)}),this.register(function(t){return new Kg(t)}),this.register(function(t){return new Gg(t)}),this.register(function(t){return new Yg(t)}),this.register(function(t){return new Wg(t)}),this.register(function(t){return new Jg(t)}),this.register(function(t){return new Zg(t)}),this.register(function(t){return new Bg(t)}),this.register(function(t){return new Id(t,vt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Id(t,vt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new nx(t)})}load(e,t,i,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=mr.extractUrlBase(e);o=mr.resolveURL(l,this.path)}else o=mr.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){r?r(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Ai(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,o,function(u){t(u),s.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,r){let s,o={},a={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===DE){try{o[vt.KHR_BINARY_GLTF]=new ix(e)}catch(p){r&&r(p);return}s=JSON.parse(o[vt.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new ux(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let p=this.pluginCallbacks[u](l);p.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[p.name]=p,o[p.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let p=s.extensionsUsed[u],h=s.extensionsRequired||[];switch(p){case vt.KHR_MATERIALS_UNLIT:o[p]=new zg;break;case vt.KHR_DRACO_MESH_COMPRESSION:o[p]=new rx(s,this.dracoLoader);break;case vt.KHR_TEXTURE_TRANSFORM:o[p]=new sx;break;case vt.KHR_MESH_QUANTIZATION:o[p]=new ox;break;default:h.indexOf(p)>=0&&a[p]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+p+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(i,r)}parseAsync(e,t){let i=this;return new Promise(function(r,s){i.parse(e,t,r,s)})}};function lF(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function pn(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var vt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Bg=class{constructor(e){this.parser=e,this.name=vt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){let s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,r=t.cache.get(i);if(r)return r;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,u=new Pe(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],gi);let p=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ws(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Js(u),l.distance=p;break;case"spot":l=new Lo(u),l.distance=p,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),ts(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),r=Promise.resolve(l),t.cache.add(i,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,s=i.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return i._getNodeRef(t.cache,a,c)})}},zg=class{constructor(){this.name=vt.KHR_MATERIALS_UNLIT}getMaterialType(){return zi}extendParams(e,t,i){let r=[];e.color=new Pe(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],gi),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(i.assignTexture(e,"map",s.baseColorTexture,xt))}return Promise.all(r)}},Gg=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=pn(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},Hg=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return pn(this.parser,e,this.name)!==null?xi:null}extendMaterialParams(e,t){let i=pn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let s=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ke(s,s)}return Promise.all(r)}},Vg=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return pn(this.parser,e,this.name)!==null?xi:null}extendMaterialParams(e,t){let i=pn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(r)}},$g=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return pn(this.parser,e,this.name)!==null?xi:null}extendMaterialParams(e,t){let i=pn(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},Wg=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return pn(this.parser,e,this.name)!==null?xi:null}extendMaterialParams(e,t){let i=pn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(r)}},qg=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_SHEEN}getMaterialType(e){return pn(this.parser,e,this.name)!==null?xi:null}extendMaterialParams(e,t){let i=pn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];if(t.sheenColor=new Pe(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let s=i.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],gi)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,xt)),i.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(r)}},jg=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return pn(this.parser,e,this.name)!==null?xi:null}extendMaterialParams(e,t){let i=pn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(r)}},Xg=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_VOLUME}getMaterialType(e){return pn(this.parser,e,this.name)!==null?xi:null}extendMaterialParams(e,t){let i=pn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let s=i.attenuationColor||[1,1,1];return t.attenuationColor=new Pe().setRGB(s[0],s[1],s[2],gi),Promise.all(r)}},Kg=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_IOR}getMaterialType(e){return pn(this.parser,e,this.name)!==null?xi:null}extendMaterialParams(e,t){let i=pn(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Yg=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return pn(this.parser,e,this.name)!==null?xi:null}extendMaterialParams(e,t){let i=pn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let s=i.specularColorFactor||[1,1,1];return t.specularColor=new Pe().setRGB(s[0],s[1],s[2],gi),i.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,xt)),Promise.all(r)}},Zg=class{constructor(e){this.parser=e,this.name=vt.EXT_MATERIALS_BUMP}getMaterialType(e){return pn(this.parser,e,this.name)!==null?xi:null}extendMaterialParams(e,t){let i=pn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(r)}},Jg=class{constructor(e){this.parser=e,this.name=vt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return pn(this.parser,e,this.name)!==null?xi:null}extendMaterialParams(e,t){let i=pn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(r)}},Qg=class{constructor(e){this.parser=e,this.name=vt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,r=i.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},ex=class{constructor(e){this.parser=e,this.name=vt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}},tx=class{constructor(e){this.parser=e,this.name=vt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}},Id=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let r=i.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let c=r.byteOffset||0,l=r.byteLength||0,u=r.count,p=r.byteStride,h=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,p,h,r.mode,r.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*p);return o.decodeGltfBuffer(new Uint8Array(d),u,p,h,r.mode,r.filter),d})})}else return null}},nx=class{constructor(e){this.name=vt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let r=t.meshes[i.mesh];for(let l of r.primitives)if(l.mode!==Ki.TRIANGLES&&l.mode!==Ki.TRIANGLE_STRIP&&l.mode!==Ki.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),p=u.isGroup?u.children:[u],h=l[0].count,d=[];for(let f of p){let _=new Le,g=new F,x=new wt,T=new F(1,1,1),v=new ll(f.geometry,f.material,h);for(let A=0;A<h;A++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,A),c.ROTATION&&x.fromBufferAttribute(c.ROTATION,A),c.SCALE&&T.fromBufferAttribute(c.SCALE,A),v.setMatrixAt(A,_.compose(g,x,T));let b=null;for(let A in c)if(A==="_COLOR_0"){let M=c[A];v.instanceColor=new ys(M.array,M.itemSize,M.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(b===null){let m=v.geometry;b=new It,b.name=m.name;for(let S in m.attributes)b.setAttribute(S,m.attributes[S]);for(let S in m.morphAttributes)b.morphAttributes[S]=m.morphAttributes[S];m.index!==null&&b.setIndex(m.index),b.morphTargetsRelative=m.morphTargetsRelative;for(let S of m.groups)b.addGroup(S.start,S.count,S.materialIndex);m.boundingBox!==null&&(b.boundingBox=m.boundingBox.clone()),m.boundingSphere!==null&&(b.boundingSphere=m.boundingSphere.clone()),b.drawRange.start=m.drawRange.start,b.drawRange.count=m.drawRange.count,b.userData=Object.assign({},m.userData),v.geometry=b}let M=c[A];b.setAttribute(A,new ys(M.array,M.itemSize,M.normalized))}Ot.prototype.copy.call(v,f),this.parser.assignFinalMaterial(v),d.push(v)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},DE="glTF",jl=12,RE={JSON:1313821514,BIN:5130562},ix=class{constructor(e){this.name=vt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,jl),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==DE)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-jl,s=new DataView(e,jl),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let c=s.getUint32(o,!0);if(o+=4,c===RE.JSON){let l=new Uint8Array(e,jl+o,a);this.content=i.decode(l)}else if(c===RE.BIN){let l=jl+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},rx=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=vt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let p=cx[u]||u.toLowerCase();a[p]=o[u]}for(let u in e.attributes){let p=cx[u]||u.toLowerCase();if(o[u]!==void 0){let h=i.accessors[e.attributes[u]],d=nc[h.componentType];l[p]=d.name,c[p]=h.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(p,h){r.decodeDracoFile(u,function(d){for(let f in d.attributes){let _=d.attributes[f],g=c[f];g!==void 0&&(_.normalized=g)}p(d)},a,l,gi,h)})})}},sx=class{constructor(){this.name=vt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},ox=class{constructor(){this.name=vt.KHR_MESH_QUANTIZATION}},Rd=class extends Wr{constructor(e,t,i,r){super(e,t,i,r)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=i[s+o];return t}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=r-t,p=(i-t)/u,h=p*p,d=h*p,f=e*l,_=f-l,g=-2*d+3*h,x=d-h,T=1-g,v=x-h+p;for(let b=0;b!==a;b++){let A=o[_+b+a],M=o[_+b+c]*u,m=o[f+b+a],S=o[f+b]*u;s[b]=T*A+v*M+g*m+x*S}return s}},uF=new wt,ax=class extends Rd{interpolate_(e,t,i,r){let s=super.interpolate_(e,t,i,r);return uF.fromArray(s).normalize().toArray(s),s}},Ki={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},nc={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},CE={9728:Xt,9729:On,9984:Ka,9985:Eh,9986:Pl,9987:Kr},PE={33071:mi,33648:Da,10497:ur},Fg={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},cx={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ro={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},pF={CUBICSPLINE:void 0,LINEAR:To,STEP:So},Ug={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function hF(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Ms({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:jr})),n.DefaultMaterial}function Vo(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function ts(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function dF(n,e,t){let i=!1,r=!1,s=!1;for(let l=0,u=e.length;l<u;l++){let p=e[l];if(p.POSITION!==void 0&&(i=!0),p.NORMAL!==void 0&&(r=!0),p.COLOR_0!==void 0&&(s=!0),i&&r&&s)break}if(!i&&!r&&!s)return Promise.resolve(n);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let p=e[l];if(i){let h=p.POSITION!==void 0?t.getDependency("accessor",p.POSITION):n.attributes.position;o.push(h)}if(r){let h=p.NORMAL!==void 0?t.getDependency("accessor",p.NORMAL):n.attributes.normal;a.push(h)}if(s){let h=p.COLOR_0!==void 0?t.getDependency("accessor",p.COLOR_0):n.attributes.color;c.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],p=l[1],h=l[2];return i&&(n.morphAttributes.position=u),r&&(n.morphAttributes.normal=p),s&&(n.morphAttributes.color=h),n.morphTargetsRelative=!0,n})}function fF(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function mF(n){let e,t=n.extensions&&n.extensions[vt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+kg(t.attributes):e=n.indices+":"+kg(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,r=n.targets.length;i<r;i++)e+=":"+kg(n.targets[i]);return e}function kg(n){let e="",t=Object.keys(n).sort();for(let i=0,r=t.length;i<r;i++)e+=t[i]+":"+n[t[i]]+";";return e}function lx(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function gF(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var xF=new Le,ux=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new lF,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let i=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);r=i&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||s&&o<98?(this.textureLoader=new Po(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new wl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ai(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:i,userData:{}};return Vo(s,a,r),ts(a,r),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let r=i.clone(),s=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())s(u,a.children[l])};return s(i,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let r=e(t[i]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&i.push(s)}return i}getDependency(e,t){let i=e+":"+t,r=this.cache.get(i);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(i,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[vt.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){i.load(mr.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let r=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+r)})}loadAccessor(e){let t=this,i=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=Fg[r.type],a=nc[r.componentType],c=r.normalized===!0,l=new a(r.count*o);return Promise.resolve(new Bt(l,o,c))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],c=Fg[r.type],l=nc[r.componentType],u=l.BYTES_PER_ELEMENT,p=u*c,h=r.byteOffset||0,d=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,f=r.normalized===!0,_,g;if(d&&d!==p){let x=Math.floor(h/d),T="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+x+":"+r.count,v=t.cache.get(T);v||(_=new l(a,x*d,r.count*d/u),v=new za(_,d/u),t.cache.add(T,v)),g=new Ga(v,c,h%d/u,f)}else a===null?_=new l(r.count*c):_=new l(a,h,r.count*c),g=new Bt(_,c,f);if(r.sparse!==void 0){let x=Fg.SCALAR,T=nc[r.sparse.indices.componentType],v=r.sparse.indices.byteOffset||0,b=r.sparse.values.byteOffset||0,A=new T(o[1],v,r.sparse.count*x),M=new l(o[2],b,r.sparse.count*c);a!==null&&(g=new Bt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let m=0,S=A.length;m<S;m++){let D=A[m];if(g.setX(D,M[m*c]),c>=2&&g.setY(D,M[m*c+1]),c>=3&&g.setZ(D,M[m*c+2]),c>=4&&g.setW(D,M[m*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=f}return g})}loadTexture(e){let t=this.json,i=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let c=i.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,i){let r=this,s=this.json,o=s.textures[e],a=s.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let h=(s.samplers||{})[o.sampler]||{};return u.magFilter=CE[h.magFilter]||On,u.minFilter=CE[h.minFilter]||Kr,u.wrapS=PE[h.wrapS]||ur,u.wrapT=PE[h.wrapT]||ur,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Xt&&u.minFilter!==On,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=r.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=i.getDependency("bufferView",o.bufferView).then(function(h){return new Promise(function(d,f){t.parse(h,d,f)})});else{if(o.bufferView!==void 0)c=i.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let d=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(h){return new Promise(function(d,f){let _=d;t.isImageBitmapLoader===!0&&(_=function(g){let x=new In(g);x.needsUpdate=!0,d(x)}),t.load(mr.resolveURL(h,s.path),_,void 0,f)})})}let p=u.then(function(h){return l===!0&&a.revokeObjectURL(c),ts(h,o),h.userData.mimeType=o.mimeType||gF(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=p,p}assignTexture(e,t,i,r){let s=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),s.extensions[vt.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[vt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=s.associations.get(o);o=s.extensions[vt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new hr,Nn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(a,c)),i=c}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new ai,Nn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(a,c)),i=c}if(r||s||o){let a="ClonedMaterial:"+i.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=i.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return Ms}loadMaterial(e){let t=this,i=this.json,r=this.extensions,s=i.materials[e],o,a={},c=s.extensions||{},l=[];if(c[vt.KHR_MATERIALS_UNLIT]){let p=r[vt.KHR_MATERIALS_UNLIT];o=p.getMaterialType(),l.push(p.extendParams(a,s,t))}else{let p=s.pbrMetallicRoughness||{};if(a.color=new Pe(1,1,1),a.opacity=1,Array.isArray(p.baseColorFactor)){let h=p.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],gi),a.opacity=h[3]}p.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",p.baseColorTexture,xt)),a.metalness=p.metallicFactor!==void 0?p.metallicFactor:1,a.roughness=p.roughnessFactor!==void 0?p.roughnessFactor:1,p.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",p.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",p.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Ii);let u=s.alphaMode||Ug.OPAQUE;if(u===Ug.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Ug.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==zi&&(l.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new ke(1,1),s.normalTexture.scale!==void 0)){let p=s.normalTexture.scale;a.normalScale.set(p,p)}if(s.occlusionTexture!==void 0&&o!==zi&&(l.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==zi){let p=s.emissiveFactor;a.emissive=new Pe().setRGB(p[0],p[1],p[2],gi)}return s.emissiveTexture!==void 0&&o!==zi&&l.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,xt)),Promise.all(l).then(function(){let p=new o(a);return s.name&&(p.name=s.name),ts(p,s),t.associations.set(p,{materials:e}),s.extensions&&Vo(r,p,s),p})}createUniqueName(e){let t=Lt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let i=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,i),t+"_"+i}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,i=this.extensions,r=this.primitiveCache;function s(a){return i[vt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return LE(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=mF(l),p=r[u];if(p)o.push(p.promise);else{let h;l.extensions&&l.extensions[vt.KHR_DRACO_MESH_COMPRESSION]?h=s(l):h=LE(new It,l,t),l.mode===Ki.TRIANGLE_STRIP?h=h.then(d=>Ng(d,kl)):l.mode===Ki.TRIANGLE_FAN&&(h=h.then(d=>Ng(d,Za))),r[u]={primitive:l,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,r=this.extensions,s=i.meshes[e],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?hF(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],p=[];for(let d=0,f=u.length;d<f;d++){let _=u[d],g=o[d],x,T=l[d];if(g.mode===Ki.TRIANGLES||g.mode===Ki.TRIANGLE_STRIP||g.mode===Ki.TRIANGLE_FAN||g.mode===void 0){let v=s.isSkinnedMesh===!0,b=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");v&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=v&&b?new Eo(_,T):new xe(_,T),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(g.mode===Ki.LINES)x=new Hr(_,T);else if(g.mode===Ki.LINE_STRIP)x=new jn(_,T);else if(g.mode===Ki.LINE_LOOP)x=new ul(_,T);else if(g.mode===Ki.POINTS)x=new _s(_,T);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(x.geometry.morphAttributes).length>0&&fF(x,s),x.name=t.createUniqueName(s.name||"mesh_"+e),ts(x,s),g.extensions&&Vo(r,x,g),t.assignFinalMaterial(x),p.push(x)}for(let d=0,f=p.length;d<f;d++)t.associations.set(p[d],{meshes:e,primitives:d});if(p.length===1)return s.extensions&&Vo(r,p[0],s),p[0];let h=new Wn;s.extensions&&Vo(r,h,s),t.associations.set(h,{meshes:e});for(let d=0,f=p.length;d<f;d++)h.add(p[d]);return h})}loadCamera(e){let t,i=this.json.cameras[e],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new bn(xn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new Do(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),ts(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let r=0,s=t.joints.length;r<s;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){let s=r.pop(),o=r,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let p=o[l];if(p){a.push(p);let h=new Le;s!==null&&h.fromArray(s.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ao(a,c)})}loadAnimation(e){let t=this.json,i=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let p=0,h=r.channels.length;p<h;p++){let d=r.channels[p],f=r.samplers[d.sampler],_=d.target,g=_.node,x=r.parameters!==void 0?r.parameters[f.input]:f.input,T=r.parameters!==void 0?r.parameters[f.output]:f.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",x)),c.push(this.getDependency("accessor",T)),l.push(f),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(p){let h=p[0],d=p[1],f=p[2],_=p[3],g=p[4],x=[];for(let v=0,b=h.length;v<b;v++){let A=h[v],M=d[v],m=f[v],S=_[v],D=g[v];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let P=i._createAnimationTracks(A,M,m,S,D);if(P)for(let N=0;N<P.length;N++)x.push(P[N])}let T=new Co(s,void 0,x);return ts(T,r),T})}createNodeMesh(e){let t=this.json,i=this,r=t.nodes[e];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(s){let o=i._getNodeRef(i.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=r.weights.length;c<l;c++)a.morphTargetInfluences[c]=r.weights[c]}),o})}loadNode(e){let t=this.json,i=this,r=t.nodes[e],s=i._loadNodeShallow(e),o=[],a=r.children||[];for(let l=0,u=a.length;l<u;l++)o.push(i.getDependency("node",a[l]));let c=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){let u=l[0],p=l[1],h=l[2];h!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(h,xF)});for(let d=0,f=p.length;d<f;d++)u.add(p[d]);if(u.userData.pivot!==void 0&&p.length>0){let d=u.userData.pivot,f=p[0];u.pivot=new F().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],f.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],c=r._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(l){return r._getNodeRef(r.cameraCache,s.camera,l)})),r._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(s.isBone===!0?u=new xs:l.length>1?u=new Wn:l.length===1?u=l[0]:u=new Ot,u!==l[0])for(let p=0,h=l.length;p<h;p++)u.add(l[p]);if(s.name&&(u.userData.name=s.name,u.name=o),ts(u,s),s.extensions&&Vo(i,u,s),s.matrix!==void 0){let p=new Le;p.fromArray(s.matrix),u.applyMatrix4(p)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){let p=r.associations.get(u);r.associations.set(u,{...p})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],r=this,s=new Wn;i.name&&(s.name=r.createUniqueName(i.name)),ts(s,i),i.extensions&&Vo(t,s,i);let o=i.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(r.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,p=c.length;u<p;u++){let h=c[u];h.parent!==null?s.add(AE(h)):s.add(h)}let l=u=>{let p=new Map;for(let[h,d]of r.associations)(h instanceof Nn||h instanceof In)&&p.set(h,d);return u.traverse(h=>{let d=r.associations.get(h);d!=null&&p.set(h,d)}),p};return r.associations=l(s),s})}_createAnimationTracks(e,t,i,r,s){let o=[],a=e.name?e.name:e.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}ro[s.path]===ro.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let u;switch(ro[s.path]){case ro.weights:u=dr;break;case ro.rotation:u=fr;break;case ro.translation:case ro.scale:u=qr;break;default:i.itemSize===1?u=dr:u=qr;break}let p=r.interpolation!==void 0?pF[r.interpolation]:To,h=this._getArrayFromAccessor(i);for(let d=0,f=c.length;d<f;d++){let _=new u(c[d]+"."+ro[s.path],t.array,h,p);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=lx(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*i;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let r=this instanceof fr?ax:Rd;return new r(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function yF(n,e,t){let i=e.attributes,r=new qn;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(r.set(new F(c[0],c[1],c[2]),new F(l[0],l[1],l[2])),a.normalized){let u=lx(nc[a.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new F,c=new F;for(let l=0,u=s.length;l<u;l++){let p=s[l];if(p.POSITION!==void 0){let h=t.json.accessors[p.POSITION],d=h.min,f=h.max;if(d!==void 0&&f!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(f[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(f[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(f[2]))),h.normalized){let _=lx(nc[h.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}n.boundingBox=r;let o=new wi;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,n.boundingSphere=o}function LE(n,e,t){let i=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(c){n.setAttribute(a,c)})}for(let o in i){let a=cx[o]||o.toLowerCase();a in n.attributes||r.push(s(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});r.push(o)}return et.workingColorSpace!==gi&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${et.workingColorSpace}" not supported.`),ts(n,e),yF(n,e,t),Promise.all(r).then(function(){return e.targets!==void 0?dF(n,e.targets,t):n})}var _F=/^[og]\s*(.+)?/,vF=/^mtllib /,bF=/^usemtl /,MF=/^usemap /,Cd=/\s+/,OE=new F,px=new F,NE=new F,FE=new F,Yi=new F,Pd=new Pe;function SF(){let n={objects:[],object:{},vertices:[],normals:[],colors:[],uvs:[],materials:{},materialLibraries:[],startObject:function(e,t){if(this.object&&this.object.fromDeclaration===!1){this.object.name=e,this.object.fromDeclaration=t!==!1;return}let i=this.object&&typeof this.object.currentMaterial=="function"?this.object.currentMaterial():void 0;if(this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0),this.object={name:e||"",fromDeclaration:t!==!1,geometry:{vertices:[],normals:[],colors:[],uvs:[],hasUVIndices:!1},materials:[],smooth:!0,startMaterial:function(r,s){let o=this._finalize(!1);o&&(o.inherited||o.groupCount<=0)&&this.materials.splice(o.index,1);let a={index:this.materials.length,name:r||"",mtllib:Array.isArray(s)&&s.length>0?s[s.length-1]:"",smooth:o!==void 0?o.smooth:this.smooth,groupStart:o!==void 0?o.groupEnd:0,groupEnd:-1,groupCount:-1,inherited:!1,clone:function(c){let l={index:typeof c=="number"?c:this.index,name:this.name,mtllib:this.mtllib,smooth:this.smooth,groupStart:0,groupEnd:-1,groupCount:-1,inherited:!1};return l.clone=this.clone.bind(l),l}};return this.materials.push(a),a},currentMaterial:function(){if(this.materials.length>0)return this.materials[this.materials.length-1]},_finalize:function(r){let s=this.currentMaterial();if(s&&s.groupEnd===-1&&(s.groupEnd=this.geometry.vertices.length/3,s.groupCount=s.groupEnd-s.groupStart,s.inherited=!1),r&&this.materials.length>1)for(let o=this.materials.length-1;o>=0;o--)this.materials[o].groupCount<=0&&this.materials.splice(o,1);return r&&this.materials.length===0&&this.materials.push({name:"",smooth:this.smooth}),s}},i&&i.name&&typeof i.clone=="function"){let r=i.clone(0);r.inherited=!0,this.object.materials.push(r)}this.objects.push(this.object)},finalize:function(){this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0)},parseVertexIndex:function(e,t){let i=parseInt(e,10);return(i>=0?i-1:i+t/3)*3},parseNormalIndex:function(e,t){let i=parseInt(e,10);return(i>=0?i-1:i+t/3)*3},parseUVIndex:function(e,t){let i=parseInt(e,10);return(i>=0?i-1:i+t/2)*2},addVertex:function(e,t,i){let r=this.vertices,s=this.object.geometry.vertices;s.push(r[e+0],r[e+1],r[e+2]),s.push(r[t+0],r[t+1],r[t+2]),s.push(r[i+0],r[i+1],r[i+2])},addVertexPoint:function(e){let t=this.vertices;this.object.geometry.vertices.push(t[e+0],t[e+1],t[e+2])},addVertexLine:function(e){let t=this.vertices;this.object.geometry.vertices.push(t[e+0],t[e+1],t[e+2])},addNormal:function(e,t,i){let r=this.normals,s=this.object.geometry.normals;s.push(r[e+0],r[e+1],r[e+2]),s.push(r[t+0],r[t+1],r[t+2]),s.push(r[i+0],r[i+1],r[i+2])},addFaceNormal:function(e,t,i){let r=this.vertices,s=this.object.geometry.normals;OE.fromArray(r,e),px.fromArray(r,t),NE.fromArray(r,i),Yi.subVectors(NE,px),FE.subVectors(OE,px),Yi.cross(FE),Yi.normalize(),s.push(Yi.x,Yi.y,Yi.z),s.push(Yi.x,Yi.y,Yi.z),s.push(Yi.x,Yi.y,Yi.z)},addColor:function(e,t,i){let r=this.colors,s=this.object.geometry.colors;r[e]!==void 0&&s.push(r[e+0],r[e+1],r[e+2]),r[t]!==void 0&&s.push(r[t+0],r[t+1],r[t+2]),r[i]!==void 0&&s.push(r[i+0],r[i+1],r[i+2])},addUV:function(e,t,i){let r=this.uvs,s=this.object.geometry.uvs;s.push(r[e+0],r[e+1]),s.push(r[t+0],r[t+1]),s.push(r[i+0],r[i+1])},addDefaultUV:function(){let e=this.object.geometry.uvs;e.push(0,0),e.push(0,0),e.push(0,0)},addUVLine:function(e){let t=this.uvs;this.object.geometry.uvs.push(t[e+0],t[e+1])},addFace:function(e,t,i,r,s,o,a,c,l){let u=this.vertices.length,p=this.parseVertexIndex(e,u),h=this.parseVertexIndex(t,u),d=this.parseVertexIndex(i,u);if(this.addVertex(p,h,d),this.addColor(p,h,d),a!==void 0&&a!==""){let f=this.normals.length;p=this.parseNormalIndex(a,f),h=this.parseNormalIndex(c,f),d=this.parseNormalIndex(l,f),this.addNormal(p,h,d)}else this.addFaceNormal(p,h,d);if(r!==void 0&&r!==""){let f=this.uvs.length;p=this.parseUVIndex(r,f),h=this.parseUVIndex(s,f),d=this.parseUVIndex(o,f),this.addUV(p,h,d),this.object.geometry.hasUVIndices=!0}else this.addDefaultUV()},addPointGeometry:function(e){this.object.geometry.type="Points";let t=this.vertices.length;for(let i=0,r=e.length;i<r;i++){let s=this.parseVertexIndex(e[i],t);this.addVertexPoint(s),this.addColor(s)}},addLineGeometry:function(e,t){this.object.geometry.type="Line";let i=this.vertices.length,r=this.uvs.length;for(let s=0,o=e.length-1;s<o;s++)this.addVertexLine(this.parseVertexIndex(e[s],i)),this.addVertexLine(this.parseVertexIndex(e[s+1],i));for(let s=0,o=t.length-1;s<o;s++)this.addUVLine(this.parseUVIndex(t[s],r)),this.addUVLine(this.parseUVIndex(t[s+1],r))}};return n.startObject("",!1),n}var Ld=class extends Rn{constructor(e){super(e),this.materials=null}load(e,t,i,r){let s=this,o=new Ai(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(s.parse(a))}catch(c){r?r(c):console.error(c),s.manager.itemError(e)}},i,r)}setMaterials(e){return this.materials=e,this}parse(e){let t=new SF;e.indexOf(`\r
`)!==-1&&(e=e.replace(/\r\n/g,`
`)),e.indexOf(`\\
`)!==-1&&(e=e.replace(/\\\n/g,""));let i=e.split(`
`),r=[];for(let a=0,c=i.length;a<c;a++){let l=i[a].trimStart();if(l.length===0)continue;let u=l.charAt(0);if(u!=="#")if(u==="v"){let p=l.split(Cd);switch(p[0]){case"v":t.vertices.push(parseFloat(p[1]),parseFloat(p[2]),parseFloat(p[3])),p.length>=7?(Pd.setRGB(parseFloat(p[4]),parseFloat(p[5]),parseFloat(p[6]),xt),t.colors.push(Pd.r,Pd.g,Pd.b)):t.colors.push(void 0,void 0,void 0);break;case"vn":t.normals.push(parseFloat(p[1]),parseFloat(p[2]),parseFloat(p[3]));break;case"vt":t.uvs.push(parseFloat(p[1]),parseFloat(p[2]));break}}else if(u==="f"){let h=l.slice(1).trim().split(Cd),d=[];for(let _=0,g=h.length;_<g;_++){let x=h[_];if(x.length>0){let T=x.split("/");d.push(T)}}let f=d[0];for(let _=1,g=d.length-1;_<g;_++){let x=d[_],T=d[_+1];t.addFace(f[0],x[0],T[0],f[1],x[1],T[1],f[2],x[2],T[2])}}else if(u==="l"){let p=l.substring(1).trim().split(Cd),h=[],d=[];if(l.indexOf("/")===-1)h=p;else for(let f=0,_=p.length;f<_;f++){let g=p[f].split("/");g[0]!==""&&h.push(g[0]),g[1]!==""&&d.push(g[1])}t.addLineGeometry(h,d)}else if(u==="p"){let h=l.slice(1).trim().split(Cd);t.addPointGeometry(h)}else if((r=_F.exec(l))!==null){let p=(" "+r[0].slice(1).trim()).slice(1);t.startObject(p)}else if(bF.test(l))t.object.startMaterial(l.substring(7).trim(),t.materialLibraries);else if(vF.test(l))t.materialLibraries.push(l.substring(7).trim());else if(MF.test(l))console.warn('THREE.OBJLoader: Rendering identifier "usemap" not supported. Textures must be defined in MTL files.');else if(u==="s"){if(r=l.split(" "),r.length>1){let h=r[1].trim().toLowerCase();t.object.smooth=h!=="0"&&h!=="off"}else t.object.smooth=!0;let p=t.object.currentMaterial();p&&(p.smooth=t.object.smooth)}else{if(l==="\0")continue;console.warn('THREE.OBJLoader: Unexpected line: "'+l+'"')}}t.finalize();let s=new Wn;if(s.materialLibraries=[].concat(t.materialLibraries),!(t.objects.length===1&&t.objects[0].geometry.vertices.length===0)===!0)for(let a=0,c=t.objects.length;a<c;a++){let l=t.objects[a],u=l.geometry,p=l.materials,h=u.type==="Line",d=u.type==="Points",f=!1;if(u.vertices.length===0)continue;let _=new It;_.setAttribute("position",new Ke(u.vertices,3)),u.normals.length>0&&_.setAttribute("normal",new Ke(u.normals,3)),u.colors.length>0&&(f=!0,_.setAttribute("color",new Ke(u.colors,3))),u.hasUVIndices===!0&&_.setAttribute("uv",new Ke(u.uvs,2));let g=[];for(let T=0,v=p.length;T<v;T++){let b=p[T],A=b.name+"_"+b.smooth+"_"+f,M=t.materials[A];if(this.materials!==null){if(M=this.materials.create(b.name),h&&M&&!(M instanceof ai)){let m=new ai;Nn.prototype.copy.call(m,M),m.color.copy(M.color),M=m}else if(d&&M&&!(M instanceof hr)){let m=new hr({size:10,sizeAttenuation:!1});Nn.prototype.copy.call(m,M),m.color.copy(M.color),m.map=M.map,M=m}}M===void 0&&(h?M=new ai:d?M=new hr({size:1,sizeAttenuation:!1}):M=new $r,M.name=b.name,M.flatShading=!b.smooth,M.vertexColors=f,t.materials[A]=M),g.push(M)}let x;if(g.length>1){for(let T=0,v=p.length;T<v;T++){let b=p[T];_.addGroup(b.groupStart,b.groupCount,T)}h?x=new Hr(_,g):d?x=new _s(_,g):x=new xe(_,g)}else h?x=new Hr(_,g[0]):d?x=new _s(_,g[0]):x=new xe(_,g[0]);x.name=l.name,s.add(x)}else if(t.vertices.length>0){let a=new hr({size:1,sizeAttenuation:!1}),c=new It;c.setAttribute("position",new Ke(t.vertices,3)),t.colors.length>0&&t.colors[0]!==void 0&&(c.setAttribute("color",new Ke(t.colors,3)),a.vertexColors=!0);let l=new _s(c,a);s.add(l)}return s}};var Dd=class extends Rn{constructor(e){super(e)}load(e,t,i,r){let s=this,o=new Ai(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(s.parse(a))}catch(c){r?r(c):console.error(c),s.manager.itemError(e)}},i,r)}parse(e){function t(l){let u=new DataView(l),p=32/8*3+32/8*3*3+16/8,h=u.getUint32(80,!0);if(80+32/8+h*p===u.byteLength)return!0;let f=[115,111,108,105,100];for(let _=0;_<5;_++)if(i(f,u,_))return!1;return!0}function i(l,u,p){for(let h=0,d=l.length;h<d;h++)if(l[h]!==u.getUint8(p+h))return!1;return!0}function r(l){let u=new DataView(l),p=u.getUint32(80,!0),h,d,f,_=!1,g,x,T,v,b;for(let N=0;N<=70;N++)u.getUint32(N,!1)==1129270351&&u.getUint8(N+4)==82&&u.getUint8(N+5)==61&&(_=!0,g=new Float32Array(p*3*3),x=u.getUint8(N+6)/255,T=u.getUint8(N+7)/255,v=u.getUint8(N+8)/255,b=u.getUint8(N+9)/255);let A=84,M=50,m=new It,S=new Float32Array(p*3*3),D=new Float32Array(p*3*3),P=new Pe;for(let N=0;N<p;N++){let B=A+N*M,U=u.getFloat32(B,!0),z=u.getFloat32(B+4,!0),q=u.getFloat32(B+8,!0);if(_){let Z=u.getUint16(B+48,!0);(Z&32768)===0?(h=(Z&31)/31,d=(Z>>5&31)/31,f=(Z>>10&31)/31):(h=x,d=T,f=v)}for(let Z=1;Z<=3;Z++){let j=B+Z*12,te=N*3*3+(Z-1)*3;S[te]=u.getFloat32(j,!0),S[te+1]=u.getFloat32(j+4,!0),S[te+2]=u.getFloat32(j+8,!0),D[te]=U,D[te+1]=z,D[te+2]=q,_&&(P.setRGB(h,d,f,xt),g[te]=P.r,g[te+1]=P.g,g[te+2]=P.b)}}return m.setAttribute("position",new Bt(S,3)),m.setAttribute("normal",new Bt(D,3)),_&&(m.setAttribute("color",new Bt(g,3)),m.hasColors=!0,m.alpha=b),m}function s(l){let u=new It,p=/solid([\s\S]*?)endsolid/g,h=/facet([\s\S]*?)endfacet/g,d=/solid\s(.+)/,f=0,_=/[\s]+([+-]?(?:\d*)(?:\.\d*)?(?:[eE][+-]?\d+)?)/.source,g=new RegExp("vertex"+_+_+_,"g"),x=new RegExp("normal"+_+_+_,"g"),T=[],v=[],b=[],A=new F,M,m=0,S=0,D=0;for(;(M=p.exec(l))!==null;){S=D;let P=M[0],N=(M=d.exec(P))!==null?M[1]:"";for(b.push(N);(M=h.exec(P))!==null;){let z=0,q=0,Z=M[0];for(;(M=x.exec(Z))!==null;)A.x=parseFloat(M[1]),A.y=parseFloat(M[2]),A.z=parseFloat(M[3]),q++;for(;(M=g.exec(Z))!==null;)T.push(parseFloat(M[1]),parseFloat(M[2]),parseFloat(M[3])),v.push(A.x,A.y,A.z),z++,D++;q!==1&&console.error("THREE.STLLoader: Something isn't right with the normal of face number "+f),z!==3&&console.error("THREE.STLLoader: Something isn't right with the vertices of face number "+f),f++}let B=S,U=D-S;u.userData.groupNames=b,u.addGroup(B,U,m),m++}return u.setAttribute("position",new Ke(T,3)),u.setAttribute("normal",new Ke(v,3)),u}function o(l){return typeof l!="string"?new TextDecoder().decode(l):l}function a(l){if(typeof l=="string"){let u=new Uint8Array(l.length);for(let p=0;p<l.length;p++)u[p]=l.charCodeAt(p)&255;return u.buffer||u}else return l}let c=a(e);return t(c)?r(c):s(o(e))}};var Pi=new Pe,Od=class extends Rn{constructor(e){super(e),this.propertyNameMapping={},this.customPropertyMapping={}}load(e,t,i,r){let s=this,o=new Ai(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(s.parse(a))}catch(c){r?r(c):console.error(c),s.manager.itemError(e)}},i,r)}setPropertyNameMapping(e){this.propertyNameMapping=e}setCustomPropertyNameMapping(e){this.customPropertyMapping=e}parse(e){function t(v,b=0){let A=/^ply([\s\S]*)end_header(\r\n|\r|\n)/,M="",m=A.exec(v);m!==null&&(M=m[1]);let S={comments:[],elements:[],headerLength:b,objInfo:""},D=M.split(/\r\n|\r|\n/),P;function N(B,U){let z={type:B[0]};return z.type==="list"?(z.name=B[3],z.countType=B[1],z.itemType=B[2]):z.name=B[1],z.name in U&&(z.name=U[z.name]),z}for(let B=0;B<D.length;B++){let U=D[B];if(U=U.trim(),U==="")continue;let z=U.split(/\s+/),q=z.shift();switch(U=z.join(" "),q){case"format":S.format=z[0],S.version=z[1];break;case"comment":S.comments.push(U);break;case"element":P!==void 0&&S.elements.push(P),P={},P.name=z[0],P.count=parseInt(z[1]),P.properties=[];break;case"property":P.properties.push(N(z,T.propertyNameMapping));break;case"obj_info":S.objInfo=U;break;default:console.log("unhandled",q,z)}}return P!==void 0&&S.elements.push(P),S}function i(v,b){switch(b){case"char":case"uchar":case"short":case"ushort":case"int":case"uint":case"int8":case"uint8":case"int16":case"uint16":case"int32":case"uint32":return parseInt(v);case"float":case"double":case"float32":case"float64":return parseFloat(v)}}function r(v,b){let A={};for(let M=0;M<v.length;M++){if(b.empty())return null;if(v[M].type==="list"){let m=[],S=i(b.next(),v[M].countType);for(let D=0;D<S;D++){if(b.empty())return null;m.push(i(b.next(),v[M].itemType))}A[v[M].name]=m}else A[v[M].name]=i(b.next(),v[M].type)}return A}function s(){let v={indices:[],vertices:[],normals:[],uvs:[],faceVertexUvs:[],colors:[],faceVertexColors:[],descriptors:{}};for(let b of Object.keys(T.customPropertyMapping))v[b]=[];return v}function o(v){switch(v){case"int8":case"char":return sl;case"uint8":case"uchar":return ol;case"int16":case"short":return al;case"uint16":case"ushort":return zr;case"int32":case"int":return cl;case"uint32":case"uint":return Xs;case"float32":case"float":return Ke;case"float64":case"double":return hx}}function a(v){switch(v){case"uchar":case"uint8":return 1/255;case"ushort":case"uint16":return 1/65535;case"float":case"float32":case"double":case"float64":return 1;default:return 1/255}}function c(v){return v==="float"||v==="float32"||v==="double"||v==="float64"}function l(v){function b(te){for(let K of te){let ae=v.find(de=>de.name===K);if(ae)return ae}return null}let A=b(["x","px","posx"]),M=b(["y","py","posy"]),m=b(["z","pz","posz"]),S=b(["nx","normalx"]),D=b(["ny","normaly"]),P=b(["nz","normalz"]),N=b(["s","u","texture_u","tx"]),B=b(["t","v","texture_v","ty"]),U=b(["red","diffuse_red","r","diffuse_r"]),z=b(["green","diffuse_green","g","diffuse_g"]),q=b(["blue","diffuse_blue","b","diffuse_b"]),Z=b(["texcoord"]),j={};for(let te of Object.keys(T.customPropertyMapping)){let ae=T.customPropertyMapping[te].map(Ge=>v.find(ne=>ne.name===Ge)),de=ae.filter(Ge=>Ge).map(Ge=>Ge.type),Te=de.length>0&&de.every(Ge=>Ge===de[0]);j[te]={type:Te?de[0]:"float32",usage:ae.every(Ge=>Ge!==void 0)}}return{position:{names:[A?A.name:"x",M?M.name:"y",m?m.name:"z"],type:A?A.type:"float32",usage:!!(A&&M&&m)},normal:{names:[S?S.name:"nx",D?D.name:"ny",P?P.name:"nz"],type:S?S.type:"float32",usage:!!(S&&D&&P)},uv:{names:[N?N.name:"s",B?B.name:"t"],type:N?N.type:"float32",usage:!!(N&&B)},texcoord:{type:Z?Z.itemType:"float32",usage:!!Z},color:{names:[U?U.name:"red",z?z.name:"green",q?q.name:"blue"],type:U?U.type:"uchar",usage:!!(U&&z&&q)},custom:j}}function u(v,b){let A=s(),M=/end_header\s+(\S[\s\S]*\S|\S)\s*$/,m,S;(S=M.exec(v))!==null?m=S[1].split(/\s+/):m=[];let D=new dx(m);e:for(let P=0;P<b.elements.length;P++){let N=b.elements[P],B=l(N.properties);A.descriptors[N.name]=B;for(let U=0;U<N.count;U++){let z=r(N.properties,D);if(!z)break e;h(A,N.name,z,B)}}return p(A)}function p(v){let b=new It,A=v.descriptors.vertex;v.indices.length>0&&b.setIndex(v.indices);let M=o(A?A.position.type:"float32");if(b.setAttribute("position",new M(v.vertices,3)),v.normals.length>0){let m=o(A.normal.type);b.setAttribute("normal",new m(v.normals,3))}if(v.uvs.length>0){let m=o(A.uv.type);b.setAttribute("uv",new m(v.uvs,2))}if(v.colors.length>0){let m=A.color.type,S=!c(m),D=o(m);b.setAttribute("color",new D(v.colors,3,S))}for(let m of Object.keys(T.customPropertyMapping))if(v[m].length>0){let S=o(A.custom[m].type);b.setAttribute(m,new S(v[m],T.customPropertyMapping[m].length))}if(v.faceVertexUvs.length>0||v.faceVertexColors.length>0){if(b=b.toNonIndexed(),v.faceVertexUvs.length>0){let m=o(v.descriptors.face.texcoord.type);b.setAttribute("uv",new m(v.faceVertexUvs,2))}if(v.faceVertexColors.length>0){let m=v.descriptors.face.color.type,S=!c(m),D=o(m);b.setAttribute("color",new D(v.faceVertexColors,3,S))}}return b.computeBoundingSphere(),b}function h(v,b,A,M){if(b==="vertex"){let{position:m,normal:S,uv:D,color:P}=M;if(m.usage&&v.vertices.push(A[m.names[0]],A[m.names[1]],A[m.names[2]]),S.usage&&v.normals.push(A[S.names[0]],A[S.names[1]],A[S.names[2]]),D.usage&&v.uvs.push(A[D.names[0]],A[D.names[1]]),P.usage){let N=a(P.type),B=c(P.type);Pi.setRGB(A[P.names[0]]*N,A[P.names[1]]*N,A[P.names[2]]*N,xt);let U=1/N;v.colors.push(B?Pi.r:Math.round(Pi.r*U),B?Pi.g:Math.round(Pi.g*U),B?Pi.b:Math.round(Pi.b*U))}for(let N of Object.keys(T.customPropertyMapping))for(let B of T.customPropertyMapping[N])v[N].push(A[B])}else if(b==="face"){let m=A.vertex_indices||A.vertex_index,S=A.texcoord;m.length===3?(v.indices.push(m[0],m[1],m[2]),S&&S.length===6&&(v.faceVertexUvs.push(S[0],S[1]),v.faceVertexUvs.push(S[2],S[3]),v.faceVertexUvs.push(S[4],S[5]))):m.length===4&&(v.indices.push(m[0],m[1],m[2]),v.indices.push(m[0],m[2],m[3]),S&&S.length===8&&(v.faceVertexUvs.push(S[0],S[1]),v.faceVertexUvs.push(S[2],S[3]),v.faceVertexUvs.push(S[4],S[5]),v.faceVertexUvs.push(S[0],S[1]),v.faceVertexUvs.push(S[4],S[5]),v.faceVertexUvs.push(S[6],S[7])));let{color:D}=M;if(D.usage){let P=a(D.type),N=c(D.type);Pi.setRGB(A[D.names[0]]*P,A[D.names[1]]*P,A[D.names[2]]*P,xt);let B=1/P,U=N?Pi.r:Math.round(Pi.r*B),z=N?Pi.g:Math.round(Pi.g*B),q=N?Pi.b:Math.round(Pi.b*B);v.faceVertexColors.push(U,z,q),v.faceVertexColors.push(U,z,q),v.faceVertexColors.push(U,z,q),m.length===4&&(v.faceVertexColors.push(U,z,q),v.faceVertexColors.push(U,z,q),v.faceVertexColors.push(U,z,q))}}}function d(v,b){let A={},M=0;for(let m=0;m<b.length;m++){let S=b[m],D=S.valueReader;if(S.type==="list"){let P=[],N=S.countReader.read(v+M);M+=S.countReader.size;for(let B=0;B<N;B++)P.push(D.read(v+M)),M+=D.size;A[S.name]=P}else A[S.name]=D.read(v+M),M+=D.size}return[A,M]}function f(v,b,A){function M(m,S,D){switch(S){case"int8":case"char":return{read:P=>m.getInt8(P),size:1};case"uint8":case"uchar":return{read:P=>m.getUint8(P),size:1};case"int16":case"short":return{read:P=>m.getInt16(P,D),size:2};case"uint16":case"ushort":return{read:P=>m.getUint16(P,D),size:2};case"int32":case"int":return{read:P=>m.getInt32(P,D),size:4};case"uint32":case"uint":return{read:P=>m.getUint32(P,D),size:4};case"float32":case"float":return{read:P=>m.getFloat32(P,D),size:4};case"float64":case"double":return{read:P=>m.getFloat64(P,D),size:8}}}for(let m=0,S=v.length;m<S;m++){let D=v[m];D.type==="list"?(D.countReader=M(b,D.countType,A),D.valueReader=M(b,D.itemType,A)):D.valueReader=M(b,D.type,A)}}function _(v,b){let A=s(),M=b.format==="binary_little_endian",m=new DataView(v,b.headerLength),S,D=0;for(let P=0;P<b.elements.length;P++){let N=b.elements[P],B=N.properties,U=l(B);A.descriptors[N.name]=U,f(B,m,M);for(let z=0;z<N.count;z++){S=d(D,B),D+=S[1];let q=S[0];h(A,N.name,q,U)}}return p(A)}function g(v){let b=0,A=!0,M="",m=[],S=new TextDecoder().decode(v.subarray(0,5)),D=/^ply\r\n/.test(S);do{let P=String.fromCharCode(v[b++]);P!==`
`&&P!=="\r"?M+=P:(M==="end_header"&&(A=!1),M!==""&&(m.push(M),M=""))}while(A&&b<v.length);return D===!0&&b++,{headerText:m.join("\r")+"\r",headerLength:b}}let x,T=this;if(e instanceof ArrayBuffer){let v=new Uint8Array(e),{headerText:b,headerLength:A}=g(v),M=t(b,A);if(M.format==="ascii"){let m=new TextDecoder().decode(v);x=u(m,M)}else x=_(e,M)}else x=u(e,t(e));return x}},hx=class extends Bt{constructor(e,t,i){super(new Float64Array(e),t,i)}},dx=class{constructor(e){this.arr=e,this.i=0}empty(){return this.i>=this.arr.length}next(){return this.arr[this.i++]}};var Zi=Uint8Array,ic=Uint16Array,TF=Int32Array,UE=new Zi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),kE=new Zi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),wF=new Zi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),BE=function(n,e){for(var t=new ic(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new TF(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},zE=BE(UE,2),GE=zE.b,EF=zE.r;GE[28]=258,EF[258]=28;var HE=BE(kE,0),AF=HE.b,L_e=HE.r,gx=new ic(32768);for(Ft=0;Ft<32768;++Ft)Is=(Ft&43690)>>1|(Ft&21845)<<1,Is=(Is&52428)>>2|(Is&13107)<<2,Is=(Is&61680)>>4|(Is&3855)<<4,gx[Ft]=((Is&65280)>>8|(Is&255)<<8)>>1;var Is,Ft,Xl=(function(n,e,t){for(var i=n.length,r=0,s=new ic(e);r<i;++r)n[r]&&++s[n[r]-1];var o=new ic(e);for(r=1;r<e;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(t){a=new ic(1<<e);var c=15-e;for(r=0;r<i;++r)if(n[r])for(var l=r<<4|n[r],u=e-n[r],p=o[n[r]-1]++<<u,h=p|(1<<u)-1;p<=h;++p)a[gx[p]>>c]=l}else for(a=new ic(i),r=0;r<i;++r)n[r]&&(a[r]=gx[o[n[r]-1]++]>>15-n[r]);return a}),Kl=new Zi(288);for(Ft=0;Ft<144;++Ft)Kl[Ft]=8;var Ft;for(Ft=144;Ft<256;++Ft)Kl[Ft]=9;var Ft;for(Ft=256;Ft<280;++Ft)Kl[Ft]=7;var Ft;for(Ft=280;Ft<288;++Ft)Kl[Ft]=8;var Ft,VE=new Zi(32);for(Ft=0;Ft<32;++Ft)VE[Ft]=5;var Ft;var IF=Xl(Kl,9,1);var RF=Xl(VE,5,1),fx=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},yr=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},mx=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},CF=function(n){return(n+7)/8|0},PF=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Zi(n.subarray(e,t))};var LF=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],_r=function(n,e,t){var i=new Error(e||LF[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,_r),!t)throw i;return i},DF=function(n,e,t,i){var r=n.length,s=i?i.length:0,o=r*8,a=!t,c=e.i,l=a||c!=2,u=e.f||0,p=e.p||0,h=e.b||0,d=e.l,f=e.d,_=e.m,g=e.n;if(!r||u&&!d)return a?new Zi(0):t.subarray(0,e.b||0);a&&(t=new Zi(r*3));var x=function(Oe){var at=t.length;if(Oe>at){var St=new Zi(Math.max(at*2,Oe));St.set(t),t=St}};do{if(!d){u=yr(n,p,1);var T=yr(n,p+1,3);if(p+=3,T)if(T==1)d=IF,f=RF,_=9,g=5;else if(T==2){var M=yr(n,p,31)+257,m=yr(n,p+10,15)+4,S=M+yr(n,p+5,31)+1;p+=14;for(var D=new Zi(S),P=new Zi(19),N=0;N<m;++N)P[wF[N]]=yr(n,p+N*3,7);p+=m*3;for(var B=fx(P),U=(1<<B)-1,z=Xl(P,B,1),N=0;N<S;){var q=z[yr(n,p,U)];p+=q&15;var v=q>>4;if(v<16)D[N++]=v;else{var Z=0,j=0;for(v==16?(j=3+yr(n,p,3),p+=2,Z=D[N-1]):v==17?(j=3+yr(n,p,7),p+=3):v==18&&(j=11+yr(n,p,127),p+=7);j--;)D[N++]=Z}}var te=D.subarray(0,M),K=D.subarray(M);_=fx(te),g=fx(K),d=Xl(te,_,1),f=Xl(K,g,1)}else _r(1);else{var v=CF(p)+4,b=n[v-4]|n[v-3]<<8,A=v+b;if(A>r){c&&_r(0);break}l&&x(h+b),t.set(n.subarray(v,Math.min(A,v+t.length-h)),h),e.b=h+=b,e.p=p=A*8,e.f=u;continue}if(p>o){c&&_r(0);break}}l&&x(h+131072);for(var ae=(1<<_)-1,de=(1<<g)-1,Te=p;;Te=p){var Z=d[mx(n,p)&ae],Ge=Z>>4;if(p+=Z&15,p>o){c&&_r(0);break}if(Z||_r(2),Ge<256)t[h++]=Ge;else if(Ge==256){Te=p,d=null;break}else{var ne=Ge-254;if(Ge>264){var N=Ge-257,ye=UE[N];ne=yr(n,p,(1<<ye)-1)+GE[N],p+=ye}var Se=f[mx(n,p)&de],$e=Se>>4;Se||_r(3),p+=Se&15;var K=AF[$e];if($e>3){var ye=kE[$e];K+=mx(n,p)&(1<<ye)-1,p+=ye}if(p>o){c&&_r(0);break}l&&x(h+131072);var me=h+ne;if(h<K){var Ve=s-K,Kt=Math.min(K,me);for(Ve+h<0&&_r(3);h<Kt;++h)t[h]=i[Ve+h]}for(;h<me;++h)t[h]=t[h-K]}}e.l=d,e.p=Te,e.b=h,e.f=u,d&&(u=1,e.m=_,e.d=f,e.n=g)}while(!u&&(l||h<t.length));return h!=t.length&&a?PF(t,0,h):t.subarray(0,h)};var OF=new Zi(0);var NF=function(n,e){return((n[0]&15)!=8||n[0]>>4>7||(n[0]<<8|n[1])%31)&&_r(6,"invalid zlib data"),(n[1]>>5&1)==+!e&&_r(6,"invalid zlib data: "+(n[1]&32?"need":"unexpected")+" dictionary"),(n[1]>>3&4)+2};function $E(n,e){return DF(n.subarray(NF(n,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}var FF=typeof TextDecoder<"u"&&new TextDecoder,UF=0;try{FF.decode(OF,{stream:!0}),UF=1}catch{}function WE(n,e,t){let i=t.length-n-1;if(e>=t[i])return i-1;if(e<=t[n])return n;let r=n,s=i,o=Math.floor((r+s)/2);for(;e<t[o]||e>=t[o+1];)e<t[o]?s=o:r=o,o=Math.floor((r+s)/2);return o}function kF(n,e,t,i){let r=[],s=[],o=[];r[0]=1;for(let a=1;a<=t;++a){s[a]=e-i[n+1-a],o[a]=i[n+a]-e;let c=0;for(let l=0;l<a;++l){let u=o[l+1],p=s[a-l],h=r[l]/(u+p);r[l]=c+u*h,c=p*h}r[a]=c}return r}function qE(n,e,t,i){let r=WE(n,i,e),s=kF(r,i,n,e),o=new dt(0,0,0,0);for(let a=0;a<=n;++a){let c=t[r-n+a],l=s[a],u=c.w*l;o.x+=c.x*u,o.y+=c.y*u,o.z+=c.z*u,o.w+=c.w*l}return o}function BF(n,e,t,i,r){let s=[];for(let p=0;p<=t;++p)s[p]=0;let o=[];for(let p=0;p<=i;++p)o[p]=s.slice(0);let a=[];for(let p=0;p<=t;++p)a[p]=s.slice(0);a[0][0]=1;let c=s.slice(0),l=s.slice(0);for(let p=1;p<=t;++p){c[p]=e-r[n+1-p],l[p]=r[n+p]-e;let h=0;for(let d=0;d<p;++d){let f=l[d+1],_=c[p-d];a[p][d]=f+_;let g=a[d][p-1]/a[p][d];a[d][p]=h+f*g,h=_*g}a[p][p]=h}for(let p=0;p<=t;++p)o[0][p]=a[p][t];for(let p=0;p<=t;++p){let h=0,d=1,f=[];for(let _=0;_<=t;++_)f[_]=s.slice(0);f[0][0]=1;for(let _=1;_<=i;++_){let g=0,x=p-_,T=t-_;p>=_&&(f[d][0]=f[h][0]/a[T+1][x],g=f[d][0]*a[x][T]);let v=x>=-1?1:-x,b=p-1<=T?_-1:t-p;for(let M=v;M<=b;++M)f[d][M]=(f[h][M]-f[h][M-1])/a[T+1][x+M],g+=f[d][M]*a[x+M][T];p<=T&&(f[d][_]=-f[h][_-1]/a[T+1][p],g+=f[d][_]*a[p][T]),o[_][p]=g;let A=h;h=d,d=A}}let u=t;for(let p=1;p<=i;++p){for(let h=0;h<=t;++h)o[p][h]*=u;u*=t-p}return o}function zF(n,e,t,i,r){let s=r<n?r:n,o=[],a=WE(n,i,e),c=BF(a,i,n,s,e),l=[];for(let u=0;u<t.length;++u){let p=t[u].clone(),h=p.w;p.x*=h,p.y*=h,p.z*=h,l[u]=p}for(let u=0;u<=s;++u){let p=l[a-n].clone().multiplyScalar(c[u][0]);for(let h=1;h<=n;++h)p.add(l[a-n+h].clone().multiplyScalar(c[u][h]));o[u]=p}for(let u=s+1;u<=r;++u)o[u]=new dt(0,0,0,0);return o}function GF(n,e){let t=1;for(let r=2;r<=n;++r)t*=r;let i=1;for(let r=2;r<=e;++r)i*=r;for(let r=2;r<=n-e;++r)i*=r;return t/i}function HF(n){let e=n.length,t=[],i=[];for(let s=0;s<e;++s){let o=n[s];t[s]=new F(o.x,o.y,o.z),i[s]=o.w}let r=[];for(let s=0;s<e;++s){let o=t[s].clone();for(let a=1;a<=s;++a)o.sub(r[s-a].clone().multiplyScalar(GF(s,a)*i[a]));r[s]=o.divideScalar(i[0])}return r}function jE(n,e,t,i,r){let s=zF(n,e,t,i,r);return HF(s)}var Nd=class extends fl{constructor(e,t,i,r,s){super();let o=t?t.length-1:0,a=i?i.length:0;this.degree=e,this.knots=t,this.controlPoints=[],this.startKnot=r||0,this.endKnot=s||o;for(let c=0;c<a;++c){let l=i[c];this.controlPoints[c]=new dt(l.x,l.y,l.z,l.w)}}getPoint(e,t=new F){let i=t,r=this.knots[this.startKnot]+e*(this.knots[this.endKnot]-this.knots[this.startKnot]),s=qE(this.degree,this.knots,this.controlPoints,r);return s.w!==1&&s.divideScalar(s.w),i.set(s.x,s.y,s.z)}getTangent(e,t=new F){let i=t,r=this.knots[0]+e*(this.knots[this.knots.length-1]-this.knots[0]),s=jE(this.degree,this.knots,this.controlPoints,r,1);return i.copy(s[1]).normalize(),i}copy(e){return super.copy(e),this.degree=e.degree,this.knots=[...e.knots],this.controlPoints=e.controlPoints.map(t=>t.clone()),this.startKnot=e.startKnot,this.endKnot=e.endKnot,this}toJSON(){let e=super.toJSON();return e.degree=this.degree,e.knots=[...this.knots],e.controlPoints=this.controlPoints.map(t=>t.toArray()),e.startKnot=this.startKnot,e.endKnot=this.endKnot,e}fromJSON(e){return super.fromJSON(e),this.degree=e.degree,this.knots=[...e.knots],this.controlPoints=e.controlPoints.map(t=>new dt(t[0],t[1],t[2],t[3])),this.startKnot=e.startKnot,this.endKnot=e.endKnot,this}};var ut,Sn,Bn,Ud=class extends Rn{constructor(e){super(e),this.trimAnimationClips=!1}load(e,t,i,r){let s=this,o=s.path===""?mr.extractUrlBase(e):s.path,a=new Ai(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(s.path),a.setResponseType("arraybuffer"),a.setRequestHeader(s.requestHeader),a.setWithCredentials(s.withCredentials),a.load(e,function(c){try{t(s.parse(c,o))}catch(l){r?r(l):console.error(l),s.manager.itemError(e)}},i,r)}parse(e,t){if($F(e))ut=new Tx().parse(e);else{let r=YE(e);if(!WF(r))throw new Error("THREE.FBXLoader: Unknown format.");if(XE(r)<7e3)throw new Error("THREE.FBXLoader: FBX version not supported, FileVersion: "+XE(r));ut=new Sx().parse(r)}let i=new Po(this.manager).setPath(this.resourcePath||t).setCrossOrigin(this.crossOrigin);return i.setPriority(this.priority),i.setCache(this.cache),new vx(i,this.manager,this.trimAnimationClips).parse(ut)}},vx=class{constructor(e,t,i){this.textureLoader=e,this.manager=t,this.trimAnimationClips=i}parse(){Sn=this.parseConnections();let e=this.parseImages(),t=this.parseTextures(e),i=this.parseMaterials(t),r=this.parseDeformers(),s=new bx().parse(r);return this.parseScene(r,s,i),Bn}parseConnections(){let e=new Map;return"Connections"in ut&&ut.Connections.connections.forEach(function(i){let r=i[0],s=i[1],o=i[2];e.has(r)||e.set(r,{parents:[],children:[]});let a={ID:s,relationship:o};e.get(r).parents.push(a),e.has(s)||e.set(s,{parents:[],children:[]});let c={ID:r,relationship:o};e.get(s).children.push(c)}),e}parseImages(){let e={},t=new Map;if("Video"in ut.Objects){let i=ut.Objects.Video;for(let r in i){let s=i[r],o=parseInt(r);if(e[o]=s.RelativeFilename||s.Filename,"Content"in s){let a=s.Content instanceof ArrayBuffer&&s.Content.byteLength>0,c=typeof s.Content=="string"&&s.Content!=="";if(a||c){let l=this.parseImage(i[r]);t.set(s.RelativeFilename||s.Filename,l)}}}}for(let i in e){let r=e[i];t.has(r)?e[i]=t.get(r):e[i]=e[i].split("\\").pop()}return e}parseImage(e){let t=e.Content,i=e.RelativeFilename||e.Filename,r=i.slice(i.lastIndexOf(".")+1).toLowerCase(),s;switch(r){case"bmp":s="image/bmp";break;case"jpg":case"jpeg":s="image/jpeg";break;case"png":s="image/png";break;case"tif":s="image/tiff";break;case"tga":this.manager.getHandler(".tga")===null&&console.warn("FBXLoader: TGA loader not found, skipping ",i),s="image/tga";break;case"webp":s="image/webp";break;default:console.warn('FBXLoader: Image type "'+r+'" is not supported.');return}if(typeof t=="string")return"data:"+s+";base64,"+t;{let o=new Uint8Array(t);return URL.createObjectURL(new Blob([o],{type:s}))}}parseTextures(e){let t=new Map;if("Texture"in ut.Objects){let i=ut.Objects.Texture;for(let r in i){let s=this.parseTexture(i[r],e);t.set(parseInt(r),s)}}return t}parseTexture(e,t){let i=this.loadTexture(e,t);i.ID=e.id,i.name=e.attrName;let r=e.WrapModeU,s=e.WrapModeV,o=r!==void 0?r.value:0,a=s!==void 0?s.value:0;if(i.wrapS=o===0?ur:mi,i.wrapT=a===0?ur:mi,"Scaling"in e){let c=e.Scaling.value;i.repeat.x=c[0],i.repeat.y=c[1]}if("Translation"in e){let c=e.Translation.value;i.offset.x=c[0],i.offset.y=c[1]}return i}loadTexture(e,t){let i=e.FileName.split(".").pop().toLowerCase(),r=this.manager.getHandler(`.${i}`);r===null&&(r=this.textureLoader);let s=r.path;s||r.setPath(this.textureLoader.path);let o=Sn.get(e.id).children,a;if(o!==void 0&&o.length>0&&t[o[0].ID]!==void 0&&(a=t[o[0].ID],(a.indexOf("blob:")===0||a.indexOf("data:")===0)&&r.setPath(void 0)),a===void 0)return console.warn("FBXLoader: Undefined filename, creating placeholder texture."),new In;let c=r.load(a);return r.setPath(s),c}parseMaterials(e){let t=new Map;if("Material"in ut.Objects){let i=ut.Objects.Material;for(let r in i){let s=this.parseMaterial(i[r],e);s!==null&&t.set(parseInt(r),s)}}return t}parseMaterial(e,t){let i=e.id,r=e.attrName,s=e.ShadingModel;if(typeof s=="object"&&(s=s.value),!Sn.has(i))return null;let o=this.parseParameters(e,t,i),a;switch(s.toLowerCase()){case"phong":a=new $r;break;case"lambert":a=new vl;break;default:console.warn('THREE.FBXLoader: unknown material type "%s". Defaulting to MeshPhongMaterial.',s),a=new $r;break}return a.setValues(o),a.name=r,a}parseParameters(e,t,i){let r={};e.BumpFactor&&(r.bumpScale=e.BumpFactor.value),e.Diffuse?r.color=et.colorSpaceToWorking(new Pe().fromArray(e.Diffuse.value),xt):e.DiffuseColor&&(e.DiffuseColor.type==="Color"||e.DiffuseColor.type==="ColorRGB")&&(r.color=et.colorSpaceToWorking(new Pe().fromArray(e.DiffuseColor.value),xt)),e.DisplacementFactor&&(r.displacementScale=e.DisplacementFactor.value),e.Emissive?r.emissive=et.colorSpaceToWorking(new Pe().fromArray(e.Emissive.value),xt):e.EmissiveColor&&(e.EmissiveColor.type==="Color"||e.EmissiveColor.type==="ColorRGB")&&(r.emissive=et.colorSpaceToWorking(new Pe().fromArray(e.EmissiveColor.value),xt)),e.EmissiveFactor&&(r.emissiveIntensity=parseFloat(e.EmissiveFactor.value)),r.opacity=1-(e.TransparencyFactor?parseFloat(e.TransparencyFactor.value):0),(r.opacity===1||r.opacity===0)&&(r.opacity=e.Opacity?parseFloat(e.Opacity.value):null,r.opacity===null&&(r.opacity=1)),r.opacity<1&&(r.transparent=!0),e.ReflectionFactor&&(r.reflectivity=e.ReflectionFactor.value),e.Shininess&&(r.shininess=e.Shininess.value),e.Specular?r.specular=et.colorSpaceToWorking(new Pe().fromArray(e.Specular.value),xt):e.SpecularColor&&e.SpecularColor.type==="Color"&&(r.specular=et.colorSpaceToWorking(new Pe().fromArray(e.SpecularColor.value),xt));let s=this;return Sn.get(i).children.forEach(function(o){let a=o.relationship;switch(a){case"Bump":r.bumpMap=s.getTexture(t,o.ID);break;case"Maya|TEX_ao_map":r.aoMap=s.getTexture(t,o.ID);break;case"DiffuseColor":case"Maya|TEX_color_map":r.map=s.getTexture(t,o.ID),r.map!==void 0&&(r.map.colorSpace=xt);break;case"DisplacementColor":r.displacementMap=s.getTexture(t,o.ID);break;case"EmissiveColor":r.emissiveMap=s.getTexture(t,o.ID),r.emissiveMap!==void 0&&(r.emissiveMap.colorSpace=xt);break;case"NormalMap":case"Maya|TEX_normal_map":r.normalMap=s.getTexture(t,o.ID);break;case"ReflectionColor":r.envMap=s.getTexture(t,o.ID),r.envMap!==void 0&&(r.envMap.mapping=ko,r.envMap.colorSpace=xt);break;case"SpecularColor":r.specularMap=s.getTexture(t,o.ID),r.specularMap!==void 0&&(r.specularMap.colorSpace=xt);break;case"TransparentColor":case"TransparencyFactor":r.alphaMap=s.getTexture(t,o.ID),r.transparent=!0;break;default:console.warn("THREE.FBXLoader: %s map is not supported in three.js, skipping texture.",a);break}}),r}getTexture(e,t){return"LayeredTexture"in ut.Objects&&t in ut.Objects.LayeredTexture&&(console.warn("THREE.FBXLoader: layered textures are not supported in three.js. Discarding all but first layer."),t=Sn.get(t).children[0].ID),e.get(t)}parseDeformers(){let e={},t={};if("Deformer"in ut.Objects){let i=ut.Objects.Deformer;for(let r in i){let s=i[r],o=Sn.get(parseInt(r));if(s.attrType==="Skin"){let a=this.parseSkeleton(o,i);a.ID=r,o.parents.length>1&&console.warn("THREE.FBXLoader: skeleton attached to more than one geometry is not supported."),a.geometryID=o.parents[0].ID,e[r]=a}else if(s.attrType==="BlendShape"){let a={id:r};a.rawTargets=this.parseMorphTargets(o,i),a.id=r,o.parents.length>1&&console.warn("THREE.FBXLoader: morph target attached to more than one geometry is not supported."),t[r]=a}}}return{skeletons:e,morphTargets:t}}parseSkeleton(e,t){let i=[];return e.children.forEach(function(r){let s=t[r.ID];if(s.attrType!=="Cluster")return;let o={ID:r.ID,indices:[],weights:[],transformLink:new Le().fromArray(s.TransformLink.a)};"Indexes"in s&&(o.indices=s.Indexes.a,o.weights=s.Weights.a),i.push(o)}),{rawBones:i,bones:[]}}parseMorphTargets(e,t){let i=[];for(let r=0;r<e.children.length;r++){let s=e.children[r],o=t[s.ID],a={name:o.attrName,initialWeight:o.DeformPercent,id:o.id,fullWeights:o.FullWeights.a};if(o.attrType!=="BlendShapeChannel")return;a.geoID=Sn.get(parseInt(s.ID)).children.filter(function(c){return c.relationship===void 0})[0].ID,i.push(a)}return i}parseScene(e,t,i){Bn=new Wn;let r=this.parseModels(e.skeletons,t,i),s=ut.Objects.Model,o=this;r.forEach(function(p){let h=s[p.ID];o.setLookAtProperties(p,h),Sn.get(p.ID).parents.forEach(function(f){let _=r.get(f.ID);_!==void 0&&_.add(p)}),p.parent===null&&Bn.add(p)}),this.addGlobalSceneSettings(),Bn.traverse(function(p){if(p.userData.transformData){p.parent&&(p.userData.transformData.parentMatrix=p.parent.matrix,p.userData.transformData.parentMatrixWorld=p.parent.matrixWorld);let h=KE(p.userData.transformData);p.applyMatrix4(h),p.updateWorldMatrix()}});let a=this.parsePoseNodes(),c=new Set;for(let p in e.skeletons)e.skeletons[p].rawBones.forEach(function(h,d){let f=e.skeletons[p].bones[d];f&&c.add(f.ID)});let l=new Le;Bn.traverse(function(p){if(p.isBone&&p.ID!==void 0&&!c.has(p.ID)){let h=a[p.ID];h!==void 0&&(p.parent?(l.copy(p.parent.matrixWorld).invert(),l.multiply(h)):l.copy(h),l.decompose(p.position,p.quaternion,p.scale),p.updateMatrix(),p.matrixWorld.copy(h))}}),this.bindSkeleton(e.skeletons,t,r);let u=new Mx(this.trimAnimationClips).parse();Bn.children.length===1&&Bn.children[0].isGroup&&(Bn.children[0].animations=u,Object.assign(Bn.children[0].userData,Bn.userData),Bn=Bn.children[0]),Bn.animations=u,"GlobalSettings"in ut&&"UpAxis"in ut.GlobalSettings&&ut.GlobalSettings.UpAxis.value===2&&(console.warn("THREE.FBXLoader: You are loading an asset with a Z-UP coordinate system. The loader just rotates the asset to transform it into Y-UP. The vertex data are not converted."),Bn.rotation.set(-Math.PI/2,0,0))}parseModels(e,t,i){let r=new Map,s=ut.Objects.Model;for(let o in s){let a=parseInt(o),c=s[o],l=Sn.get(a),u=this.buildSkeleton(l,e,a,c.attrName);if(!u){switch(c.attrType){case"Camera":u=this.createCamera(l);break;case"Light":u=this.createLight(l);break;case"Mesh":u=this.createMesh(l,t,i);break;case"NurbsCurve":u=this.createCurve(l,t);break;case"LimbNode":case"Root":u=new xs;break;default:u=new Wn;break}u.name=c.attrName?Lt.sanitizeNodeName(c.attrName):"",u.userData.originalName=c.attrName,u.ID=a}this.getTransformData(u,c),r.set(a,u)}return r}buildSkeleton(e,t,i,r){let s=null;return e.parents.forEach(function(o){for(let a in t){let c=t[a];c.rawBones.forEach(function(l,u){if(l.ID===o.ID){let p=s;s=new xs,s.matrixWorld.copy(l.transformLink),s.name=r?Lt.sanitizeNodeName(r):"",s.userData.originalName=r,s.ID=i,c.bones[u]=s,p!==null&&s.add(p)}})}}),s}createCamera(e){let t,i;if(e.children.forEach(function(r){let s=ut.Objects.NodeAttribute[r.ID];s!==void 0&&(i=s)}),i===void 0)t=new Ot;else{let r=0;i.CameraProjectionType!==void 0&&i.CameraProjectionType.value===1&&(r=1);let s=1;i.NearPlane!==void 0&&(s=i.NearPlane.value/1e3);let o=1e3;i.FarPlane!==void 0&&(o=i.FarPlane.value/1e3);let a=window.innerWidth,c=window.innerHeight;i.AspectWidth!==void 0&&i.AspectHeight!==void 0&&(a=i.AspectWidth.value,c=i.AspectHeight.value);let l=a/c,u=45;i.FieldOfView!==void 0&&(u=i.FieldOfView.value);let p=i.FocalLength?i.FocalLength.value:null;switch(r){case 0:t=new bn(u,l,s,o),p!==null&&t.setFocalLength(p);break;case 1:console.warn("THREE.FBXLoader: Orthographic cameras not supported yet."),t=new Ot;break;default:console.warn("THREE.FBXLoader: Unknown camera type "+r+"."),t=new Ot;break}}return t}createLight(e){let t,i;if(e.children.forEach(function(r){let s=ut.Objects.NodeAttribute[r.ID];s!==void 0&&(i=s)}),i===void 0)t=new Ot;else{let r;i.LightType===void 0?r=0:r=i.LightType.value;let s=16777215;i.Color!==void 0&&(s=et.colorSpaceToWorking(new Pe().fromArray(i.Color.value),xt));let o=i.Intensity===void 0?1:i.Intensity.value/100;i.CastLightOnObject!==void 0&&i.CastLightOnObject.value===0&&(o=0);let a=0;i.FarAttenuationEnd!==void 0&&(i.EnableFarAttenuation!==void 0&&i.EnableFarAttenuation.value===0?a=0:a=i.FarAttenuationEnd.value);let c=1;switch(r){case 0:t=new Js(s,o,a,c);break;case 1:t=new ws(s,o);break;case 2:let l=Math.PI/3,u=0;i.OuterAngle!==void 0?(l=xn.degToRad(i.OuterAngle.value),i.InnerAngle!==void 0&&(u=1-i.InnerAngle.value/i.OuterAngle.value,u=Math.max(0,u))):i.InnerAngle!==void 0&&(l=xn.degToRad(i.InnerAngle.value)),t=new Lo(s,o,a,l,u,c);break;default:console.warn("THREE.FBXLoader: Unknown light type "+i.LightType.value+", defaulting to a PointLight."),t=new Js(s,o);break}i.CastShadows!==void 0&&i.CastShadows.value===1&&(t.castShadow=!0)}return t}createMesh(e,t,i){let r,s=null,o=null,a=[];if(e.children.forEach(function(c){t.has(c.ID)&&(s=t.get(c.ID)),i.has(c.ID)&&a.push(i.get(c.ID))}),a.length>1?o=a:a.length>0?o=a[0]:(o=new $r({name:Rn.DEFAULT_MATERIAL_NAME,color:13421772}),a.push(o)),"color"in s.attributes&&a.forEach(function(c){c.vertexColors=!0}),s.groups.length>0){let c=!1;for(let l=0,u=s.groups.length;l<u;l++){let p=s.groups[l];(p.materialIndex<0||p.materialIndex>=a.length)&&(p.materialIndex=a.length,c=!0)}if(c){let l=new $r;a.push(l)}}return s.FBX_Deformer?(r=new Eo(s,o),r.normalizeSkinWeights()):r=new xe(s,o),r}createCurve(e,t){let i=e.children.reduce(function(s,o){return t.has(o.ID)&&(s=t.get(o.ID)),s},null),r=new ai({name:Rn.DEFAULT_MATERIAL_NAME,color:3342591,linewidth:1});return new jn(i,r)}getTransformData(e,t){let i={};"InheritType"in t&&(i.inheritType=parseInt(t.InheritType.value)),"RotationOrder"in t?i.eulerOrder=Yl(t.RotationOrder.value):i.eulerOrder=Yl(0),"Lcl_Translation"in t&&(i.translation=t.Lcl_Translation.value),"PreRotation"in t&&(i.preRotation=t.PreRotation.value),"Lcl_Rotation"in t&&(i.rotation=t.Lcl_Rotation.value),"PostRotation"in t&&(i.postRotation=t.PostRotation.value),"Lcl_Scaling"in t&&(i.scale=t.Lcl_Scaling.value),"ScalingOffset"in t&&(i.scalingOffset=t.ScalingOffset.value),"ScalingPivot"in t&&(i.scalingPivot=t.ScalingPivot.value),"RotationOffset"in t&&(i.rotationOffset=t.RotationOffset.value),"RotationPivot"in t&&(i.rotationPivot=t.RotationPivot.value),e.userData.transformData=i}setLookAtProperties(e,t){"LookAtProperty"in t&&Sn.get(e.ID).children.forEach(function(r){if(r.relationship==="LookAtProperty"){let s=ut.Objects.Model[r.ID];if("Lcl_Translation"in s){let o=s.Lcl_Translation.value;e.target!==void 0?(e.target.position.fromArray(o),Bn.add(e.target)):e.lookAt(new F().fromArray(o))}}})}bindSkeleton(e,t,i){for(let r in e){let s=e[r],o=[];for(let c=0,l=s.bones.length;c<l;c++){let u=new Le;s.bones[c]&&s.rawBones[c]&&u.copy(s.rawBones[c].transformLink).invert(),o.push(u)}Sn.get(parseInt(s.ID)).parents.forEach(function(c){if(t.has(c.ID)){let l=c.ID;Sn.get(l).parents.forEach(function(p){if(i.has(p.ID)){let h=i.get(p.ID);h.updateMatrixWorld(!0),h.bind(new Ao(s.bones,o),h.matrixWorld)}})}})}}parsePoseNodes(){let e={};if("Pose"in ut.Objects){let t=ut.Objects.Pose;for(let i in t)if(t[i].attrType==="BindPose"&&t[i].NbPoseNodes>0){let r=t[i].PoseNode;Array.isArray(r)?r.forEach(function(s){e[s.Node]=new Le().fromArray(s.Matrix.a)}):e[r.Node]=new Le().fromArray(r.Matrix.a)}}return e}addGlobalSceneSettings(){if("GlobalSettings"in ut){if("AmbientColor"in ut.GlobalSettings){let e=ut.GlobalSettings.AmbientColor.value,t=e[0],i=e[1],r=e[2];if(t!==0||i!==0||r!==0){let s=new Pe().setRGB(t,i,r,xt);Bn.add(new Tl(s,1))}}"UnitScaleFactor"in ut.GlobalSettings&&(Bn.userData.unitScaleFactor=ut.GlobalSettings.UnitScaleFactor.value)}}},bx=class{constructor(){this.negativeMaterialIndices=!1}parse(e){let t=new Map;if("Geometry"in ut.Objects){let i=ut.Objects.Geometry;for(let r in i){let s=Sn.get(parseInt(r)),o=this.parseGeometry(s,i[r],e);t.set(parseInt(r),o)}}return this.negativeMaterialIndices===!0&&console.warn("THREE.FBXLoader: The FBX file contains invalid (negative) material indices. The asset might not render as expected."),t}parseGeometry(e,t,i){switch(t.attrType){case"Mesh":return this.parseMeshGeometry(e,t,i);case"NurbsCurve":return this.parseNurbsGeometry(t)}}parseMeshGeometry(e,t,i){let r=i.skeletons,s=[],o=e.parents.map(function(p){return ut.Objects.Model[p.ID]});if(o.length===0)return;let a=e.children.reduce(function(p,h){return r[h.ID]!==void 0&&(p=r[h.ID]),p},null);e.children.forEach(function(p){i.morphTargets[p.ID]!==void 0&&s.push(i.morphTargets[p.ID])});let c=o[0],l={};"RotationOrder"in c&&(l.eulerOrder=Yl(c.RotationOrder.value)),"InheritType"in c&&(l.inheritType=parseInt(c.InheritType.value)),"GeometricTranslation"in c&&(l.translation=c.GeometricTranslation.value),"GeometricRotation"in c&&(l.rotation=c.GeometricRotation.value),"GeometricScaling"in c&&(l.scale=c.GeometricScaling.value);let u=KE(l);return this.genGeometry(t,a,s,u)}genGeometry(e,t,i,r){let s=new It;e.attrName&&(s.name=e.attrName);let o=this.parseGeoNode(e,t),a=this.genBuffers(o),c=new Ke(a.vertex,3);if(c.applyMatrix4(r),s.setAttribute("position",c),a.colors.length>0&&s.setAttribute("color",new Ke(a.colors,3)),t&&(s.setAttribute("skinIndex",new zr(a.weightsIndices,4)),s.setAttribute("skinWeight",new Ke(a.vertexWeights,4)),s.FBX_Deformer=t),a.normal.length>0){let l=new tt().getNormalMatrix(r),u=new Ke(a.normal,3);u.applyNormalMatrix(l),s.setAttribute("normal",u)}if(a.uvs.forEach(function(l,u){let p=u===0?"uv":`uv${u}`;s.setAttribute(p,new Ke(a.uvs[u],2))}),o.material&&o.material.mappingType!=="AllSame"){let l=a.materialIndex[0],u=0;if(a.materialIndex.forEach(function(p,h){p!==l&&(s.addGroup(u,h-u,l),l=p,u=h)}),s.groups.length>0){let p=s.groups[s.groups.length-1],h=p.start+p.count;h!==a.materialIndex.length&&s.addGroup(h,a.materialIndex.length-h,l)}s.groups.length===0&&s.addGroup(0,a.materialIndex.length,a.materialIndex[0])}return this.addMorphTargets(s,e,i,r),s}parseGeoNode(e,t){let i={};if(i.vertexPositions=e.Vertices!==void 0?e.Vertices.a:[],i.vertexIndices=e.PolygonVertexIndex!==void 0?e.PolygonVertexIndex.a:[],e.LayerElementColor&&e.LayerElementColor[0].Colors&&(i.color=this.parseVertexColors(e.LayerElementColor[0])),e.LayerElementMaterial&&(i.material=this.parseMaterialIndices(e.LayerElementMaterial[0])),e.LayerElementNormal&&(i.normal=this.parseNormals(e.LayerElementNormal[0])),e.LayerElementUV){i.uv=[];let r=0;for(;e.LayerElementUV[r];)e.LayerElementUV[r].UV&&i.uv.push(this.parseUVs(e.LayerElementUV[r])),r++}return i.weightTable={},t!==null&&(i.skeleton=t,t.rawBones.forEach(function(r,s){r.indices.forEach(function(o,a){i.weightTable[o]===void 0&&(i.weightTable[o]=[]),i.weightTable[o].push({id:s,weight:r.weights[a]})})})),i}genBuffers(e){let t={vertex:[],normal:[],colors:[],uvs:[],materialIndex:[],vertexWeights:[],weightsIndices:[]},i=0,r=0,s=!1,o=[],a=[],c=[],l=[],u=[],p=[],h=this;return e.vertexIndices.forEach(function(d,f){let _,g=!1;d<0&&(d=d^-1,g=!0);let x=[],T=[];if(o.push(d*3,d*3+1,d*3+2),e.color){let v=Fd(f,i,d,e.color);c.push(v[0],v[1],v[2])}if(e.skeleton){if(e.weightTable[d]!==void 0&&e.weightTable[d].forEach(function(v){T.push(v.weight),x.push(v.id)}),T.length>4){s||(console.warn("THREE.FBXLoader: Vertex has more than 4 skinning weights assigned to vertex. Deleting additional weights."),s=!0);let v=[0,0,0,0],b=[0,0,0,0];T.forEach(function(A,M){let m=A,S=x[M];b.forEach(function(D,P,N){if(m>D){N[P]=m,m=D;let B=v[P];v[P]=S,S=B}})}),x=v,T=b}for(;T.length<4;)T.push(0),x.push(0);for(let v=0;v<4;++v)u.push(T[v]),p.push(x[v])}if(e.normal){let v=Fd(f,i,d,e.normal);a.push(v[0],v[1],v[2])}e.material&&e.material.mappingType!=="AllSame"&&(_=Fd(f,i,d,e.material)[0],_<0&&(h.negativeMaterialIndices=!0,_=0)),e.uv&&e.uv.forEach(function(v,b){let A=Fd(f,i,d,v);l[b]===void 0&&(l[b]=[]),l[b].push(A[0]),l[b].push(A[1])}),r++,g&&(h.genFace(t,e,o,_,a,c,l,u,p,r),i++,r=0,o=[],a=[],c=[],l=[],u=[],p=[])}),t}getNormalNewell(e){let t=new F(0,0,0);for(let i=0;i<e.length;i++){let r=e[i],s=e[(i+1)%e.length];t.x+=(r.y-s.y)*(r.z+s.z),t.y+=(r.z-s.z)*(r.x+s.x),t.z+=(r.x-s.x)*(r.y+s.y)}return t.normalize(),t}getNormalTangentAndBitangent(e){let t=this.getNormalNewell(e),r=(Math.abs(t.z)>.5?new F(0,1,0):new F(0,0,1)).cross(t).normalize(),s=t.clone().cross(r).normalize();return{normal:t,tangent:r,bitangent:s}}flattenVertex(e,t,i){return new ke(e.dot(t),e.dot(i))}genFace(e,t,i,r,s,o,a,c,l,u){let p;if(u>3){let h=[],d=t.baseVertexPositions||t.vertexPositions;for(let x=0;x<i.length;x+=3)h.push(new F(d[i[x]],d[i[x+1]],d[i[x+2]]));let{tangent:f,bitangent:_}=this.getNormalTangentAndBitangent(h),g=[];for(let x of h)g.push(this.flattenVertex(x,f,_));p=yl.triangulateShape(g,[])}else p=[[0,1,2]];for(let[h,d,f]of p)e.vertex.push(t.vertexPositions[i[h*3]]),e.vertex.push(t.vertexPositions[i[h*3+1]]),e.vertex.push(t.vertexPositions[i[h*3+2]]),e.vertex.push(t.vertexPositions[i[d*3]]),e.vertex.push(t.vertexPositions[i[d*3+1]]),e.vertex.push(t.vertexPositions[i[d*3+2]]),e.vertex.push(t.vertexPositions[i[f*3]]),e.vertex.push(t.vertexPositions[i[f*3+1]]),e.vertex.push(t.vertexPositions[i[f*3+2]]),t.skeleton&&(e.vertexWeights.push(c[h*4]),e.vertexWeights.push(c[h*4+1]),e.vertexWeights.push(c[h*4+2]),e.vertexWeights.push(c[h*4+3]),e.vertexWeights.push(c[d*4]),e.vertexWeights.push(c[d*4+1]),e.vertexWeights.push(c[d*4+2]),e.vertexWeights.push(c[d*4+3]),e.vertexWeights.push(c[f*4]),e.vertexWeights.push(c[f*4+1]),e.vertexWeights.push(c[f*4+2]),e.vertexWeights.push(c[f*4+3]),e.weightsIndices.push(l[h*4]),e.weightsIndices.push(l[h*4+1]),e.weightsIndices.push(l[h*4+2]),e.weightsIndices.push(l[h*4+3]),e.weightsIndices.push(l[d*4]),e.weightsIndices.push(l[d*4+1]),e.weightsIndices.push(l[d*4+2]),e.weightsIndices.push(l[d*4+3]),e.weightsIndices.push(l[f*4]),e.weightsIndices.push(l[f*4+1]),e.weightsIndices.push(l[f*4+2]),e.weightsIndices.push(l[f*4+3])),t.color&&(e.colors.push(o[h*3]),e.colors.push(o[h*3+1]),e.colors.push(o[h*3+2]),e.colors.push(o[d*3]),e.colors.push(o[d*3+1]),e.colors.push(o[d*3+2]),e.colors.push(o[f*3]),e.colors.push(o[f*3+1]),e.colors.push(o[f*3+2])),t.material&&t.material.mappingType!=="AllSame"&&(e.materialIndex.push(r),e.materialIndex.push(r),e.materialIndex.push(r)),t.normal&&(e.normal.push(s[h*3]),e.normal.push(s[h*3+1]),e.normal.push(s[h*3+2]),e.normal.push(s[d*3]),e.normal.push(s[d*3+1]),e.normal.push(s[d*3+2]),e.normal.push(s[f*3]),e.normal.push(s[f*3+1]),e.normal.push(s[f*3+2])),t.uv&&t.uv.forEach(function(_,g){e.uvs[g]===void 0&&(e.uvs[g]=[]),e.uvs[g].push(a[g][h*2]),e.uvs[g].push(a[g][h*2+1]),e.uvs[g].push(a[g][d*2]),e.uvs[g].push(a[g][d*2+1]),e.uvs[g].push(a[g][f*2]),e.uvs[g].push(a[g][f*2+1])})}addMorphTargets(e,t,i,r){if(i.length===0)return;e.morphTargetsRelative=!0,e.morphAttributes.position=[];let s=r.clone().setPosition(0,0,0),o=this;i.forEach(function(a){a.rawTargets.forEach(function(c){let l=ut.Objects.Geometry[c.geoID];l!==void 0&&o.genMorphGeometry(e,t,l,s,c.name)})})}genMorphGeometry(e,t,i,r,s){let o=t.Vertices!==void 0?t.Vertices.a:[],a=t.PolygonVertexIndex!==void 0?t.PolygonVertexIndex.a:[],c=i.Vertices!==void 0?i.Vertices.a:[],l=i.Indexes!==void 0?i.Indexes.a:[],u=e.attributes.position.count*3,p=new Float32Array(u);for(let _=0;_<l.length;_++){let g=l[_]*3;p[g]=c[_*3],p[g+1]=c[_*3+1],p[g+2]=c[_*3+2]}let h={vertexIndices:a,vertexPositions:p,baseVertexPositions:o},d=this.genBuffers(h),f=new Ke(d.vertex,3);f.name=s||i.attrName,f.applyMatrix4(r),e.morphAttributes.position.push(f)}parseNormals(e){let t=e.MappingInformationType,i=e.ReferenceInformationType,r=e.Normals.a,s=[];return i==="IndexToDirect"&&("NormalIndex"in e?s=e.NormalIndex.a:"NormalsIndex"in e&&(s=e.NormalsIndex.a)),{dataSize:3,buffer:r,indices:s,mappingType:t,referenceType:i}}parseUVs(e){let t=e.MappingInformationType,i=e.ReferenceInformationType,r=e.UV.a,s=[];return i==="IndexToDirect"&&(s=e.UVIndex.a),{dataSize:2,buffer:r,indices:s,mappingType:t,referenceType:i}}parseVertexColors(e){let t=e.MappingInformationType,i=e.ReferenceInformationType,r=e.Colors.a,s=[];i==="IndexToDirect"&&(s=e.ColorIndex.a);for(let o=0,a=new Pe;o<r.length;o+=4)a.fromArray(r,o),et.colorSpaceToWorking(a,xt),a.toArray(r,o);return{dataSize:4,buffer:r,indices:s,mappingType:t,referenceType:i}}parseMaterialIndices(e){let t=e.MappingInformationType,i=e.ReferenceInformationType;if(t==="NoMappingInformation")return{dataSize:1,buffer:[0],indices:[0],mappingType:"AllSame",referenceType:i};let r=e.Materials.a,s=[];for(let o=0;o<r.length;++o)s.push(o);return{dataSize:1,buffer:r,indices:s,mappingType:t,referenceType:i}}parseNurbsGeometry(e){let t=parseInt(e.Order);if(isNaN(t))return console.error("THREE.FBXLoader: Invalid Order %s given for geometry ID: %s",e.Order,e.id),new It;let i=t-1,r=e.KnotVector.a,s=[],o=e.Points.a;for(let p=0,h=o.length;p<h;p+=4)s.push(new dt().fromArray(o,p));let a,c;if(e.Form==="Closed")s.push(s[0]);else if(e.Form==="Periodic"){a=i,c=r.length-1-a;for(let p=0;p<i;++p)s.push(s[p])}let u=new Nd(i,r,s,a,c).getPoints(s.length*12);return new It().setFromPoints(u)}},Mx=class{constructor(e){this.trimAnimationClips=e}parse(){let e=[],t=this.parseClips();if(t!==void 0)for(let i in t){let r=t[i],s=this.addClip(r);e.push(s)}return e}parseClips(){if(ut.Objects.AnimationCurve===void 0)return;let e=this.parseAnimationCurveNodes();this.parseAnimationCurves(e);let t=this.parseAnimationLayers(e);return this.parseAnimStacks(t)}parseAnimationCurveNodes(){let e=ut.Objects.AnimationCurveNode,t=new Map;for(let i in e){let r=e[i];if(r.attrName.match(/S|R|T|DeformPercent/)!==null){let s={id:r.id,attr:r.attrName,curves:{}};t.set(s.id,s)}}return t}parseAnimationCurves(e){let t=ut.Objects.AnimationCurve;for(let i in t){let r={id:t[i].id,times:t[i].KeyTime.a.map(xx),values:t[i].KeyValueFloat.a},s=Sn.get(r.id);if(s!==void 0){let o=s.parents[0].ID,a=s.parents[0].relationship;if(!e.has(o))continue;a.match(/X/)?e.get(o).curves.x=r:a.match(/Y/)?e.get(o).curves.y=r:a.match(/Z/)?e.get(o).curves.z=r:a.match(/DeformPercent/)&&(e.get(o).curves.morph=r)}}}parseAnimationLayers(e){let t=ut.Objects.AnimationLayer,i=new Map;for(let r in t){let s=[],o=Sn.get(parseInt(r));o!==void 0&&(o.children.forEach(function(c,l){if(e.has(c.ID)){let u=e.get(c.ID);if(u.curves.x!==void 0||u.curves.y!==void 0||u.curves.z!==void 0){if(s[l]===void 0){let p=Sn.get(c.ID).parents.filter(function(d){return d.relationship!==void 0});if(p.length===0)return;let h=p[0].ID;if(h!==void 0){let d=ut.Objects.Model[h.toString()];if(d===void 0){console.warn("THREE.FBXLoader: Encountered a unused curve.",c);return}let f={modelName:d.attrName?Lt.sanitizeNodeName(d.attrName):"",ID:d.id,initialPosition:[0,0,0],initialRotation:[0,0,0],initialScale:[1,1,1]};Bn.traverse(function(_){_.ID===d.id&&(f.transform=_.matrix,_.userData.transformData&&(f.eulerOrder=_.userData.transformData.eulerOrder,_.userData.transformData.rotation&&(f.initialRotation=_.userData.transformData.rotation)))}),f.transform||(f.transform=new Le),"PreRotation"in d&&(f.preRotation=d.PreRotation.value),"PostRotation"in d&&(f.postRotation=d.PostRotation.value),s[l]=f}}s[l]&&(s[l][u.attr]=u)}else if(u.curves.morph!==void 0){if(s[l]===void 0){let p=Sn.get(c.ID).parents.filter(function(T){return T.relationship!==void 0});if(p.length===0)return;let h=p[0].ID,d=Sn.get(h).parents[0].ID,f=Sn.get(d).parents[0].ID,_=Sn.get(f).parents[0].ID,g=ut.Objects.Model[_],x={modelName:g.attrName?Lt.sanitizeNodeName(g.attrName):"",morphName:ut.Objects.Deformer[h].attrName};s[l]=x}s[l][u.attr]=u}}}),i.set(parseInt(r),s))}return i}parseAnimStacks(e){let t=ut.Objects.AnimationStack,i={};for(let r in t){let s=Sn.get(parseInt(r)).children;s.length>1&&console.warn("THREE.FBXLoader: Encountered an animation stack with multiple layers, this is currently not supported. Ignoring subsequent layers.");let o=e.get(s[0].ID),a=t[r];i[r]={name:a.attrName,layer:o,localStart:a.LocalStart!==void 0?xx(Number(a.LocalStart.value)):0,localStop:a.LocalStop!==void 0?xx(Number(a.LocalStop.value)):0}}return i}addClip(e){let t=[],i=this;return e.layer.forEach(function(r){t=t.concat(i.generateTracks(r))}),this.trimAnimationClips===!0&&e.localStop>e.localStart&&(t=this.trimTracks(t,e.localStart,e.localStop)),new Co(e.name,-1,t)}trimTracks(e,t,i){let r=Math.fround(t),s=Math.fround(i),o=[];for(let a=0;a<e.length;a++){let c=e[a],l=c.getValueSize(),u=[],p=[];for(let h=0;h<c.times.length;h++){let d=c.times[h];if(!(d<r||d>s)){u.push(d-r);for(let f=0;f<l;f++)p.push(c.values[h*l+f])}}u.length!==0&&(c.times=new Float32Array(u),c.values=new Float32Array(p),o.push(c))}return o}generateTracks(e){let t=[],i=new F,r=new F;if(e.transform&&e.transform.decompose(i,new wt,r),i=i.toArray(),r=r.toArray(),e.T!==void 0&&Object.keys(e.T.curves).length>0){let s=this.generateVectorTrack(e.modelName,e.T.curves,i,"position");s!==void 0&&t.push(s)}if(e.R!==void 0&&Object.keys(e.R.curves).length>0){let s=this.generateRotationTrack(e.modelName,e.R.curves,e.preRotation,e.postRotation,e.eulerOrder,e.initialRotation);s!==void 0&&t.push(s)}if(e.S!==void 0&&Object.keys(e.S.curves).length>0){let s=this.generateVectorTrack(e.modelName,e.S.curves,r,"scale");s!==void 0&&t.push(s)}if(e.DeformPercent!==void 0){let s=this.generateMorphTrack(e);s!==void 0&&t.push(s)}return t}generateVectorTrack(e,t,i,r){let s=this.getTimesForAllAxes(t),o=this.getKeyframeTrackValues(s,t,i);return new qr(e+"."+r,s,o)}generateRotationTrack(e,t,i,r,s,o){let a,c;if(t.x!==void 0||t.y!==void 0||t.z!==void 0){let d=this.getTimesForAllAxes(t);if(d.length>0){let f=o||[0,0,0],_=this.synchronizeCurve(t.x,d,f[0]),g=this.synchronizeCurve(t.y,d,f[1]),x=this.synchronizeCurve(t.z,d,f[2]),T=this.interpolateRotations(_,g,x,s);a=T[0],c=T[1]}}let l=Yl(0);i!==void 0&&(i=i.map(xn.degToRad),i.push(l),i=new Mn().fromArray(i),i=new wt().setFromEuler(i)),r!==void 0&&(r=r.map(xn.degToRad),r.push(l),r=new Mn().fromArray(r),r=new wt().setFromEuler(r).invert());let u=new wt,p=new Mn,h=[];if(!(!c||!a)){for(let d=0;d<c.length;d+=3)p.set(c[d],c[d+1],c[d+2],s),u.setFromEuler(p),i!==void 0&&u.premultiply(i),r!==void 0&&u.multiply(r),d>2&&new wt().fromArray(h,(d-3)/3*4).dot(u)<0&&u.set(-u.x,-u.y,-u.z,-u.w),u.toArray(h,d/3*4);return new fr(e+".quaternion",a,h)}}generateMorphTrack(e){let t=e.DeformPercent.curves.morph,i=t.values.map(function(s){return s/100}),r=Bn.getObjectByName(e.modelName).morphTargetDictionary[e.morphName];return new dr(e.modelName+".morphTargetInfluences["+r+"]",t.times,i)}getTimesForAllAxes(e){let t=[];if(e.x!==void 0&&(t=t.concat(e.x.times)),e.y!==void 0&&(t=t.concat(e.y.times)),e.z!==void 0&&(t=t.concat(e.z.times)),t=t.sort(function(i,r){return i-r}),t.length>1){let i=1,r=t[0];for(let s=1;s<t.length;s++){let o=t[s];o!==r&&(t[i]=o,r=o,i++)}t=t.slice(0,i)}return t}getKeyframeTrackValues(e,t,i){let r=i,s=[],o=-1,a=-1,c=-1;return e.forEach(function(l){if(t.x&&(o=t.x.times.indexOf(l)),t.y&&(a=t.y.times.indexOf(l)),t.z&&(c=t.z.times.indexOf(l)),o!==-1){let u=t.x.values[o];s.push(u),r[0]=u}else s.push(r[0]);if(a!==-1){let u=t.y.values[a];s.push(u),r[1]=u}else s.push(r[1]);if(c!==-1){let u=t.z.values[c];s.push(u),r[2]=u}else s.push(r[2])}),s}synchronizeCurve(e,t,i){if(e===void 0)return{times:t,values:t.map(()=>i)};if(e.times.length===t.length)return e;let r=[];for(let s=0;s<t.length;s++)r.push(this.sampleCurveValue(e,t[s],i));return{times:t,values:r}}sampleCurveValue(e,t,i){let r=e.times,s=e.values;if(t<=r[0])return s[0];if(t>=r[r.length-1])return s[s.length-1];for(let o=0;o<r.length-1;o++)if(t>=r[o]&&t<=r[o+1]){if(r[o]===t)return s[o];let a=(t-r[o])/(r[o+1]-r[o]);return s[o]*(1-a)+s[o+1]*a}return i}interpolateRotations(e,t,i,r){let s=[],o=[];s.push(e.times[0]),o.push(xn.degToRad(e.values[0])),o.push(xn.degToRad(t.values[0])),o.push(xn.degToRad(i.values[0]));for(let a=1;a<e.values.length;a++){let c=[e.values[a-1],t.values[a-1],i.values[a-1]];if(isNaN(c[0])||isNaN(c[1])||isNaN(c[2]))continue;let l=c.map(xn.degToRad),u=[e.values[a],t.values[a],i.values[a]];if(isNaN(u[0])||isNaN(u[1])||isNaN(u[2]))continue;let p=u.map(xn.degToRad),h=[u[0]-c[0],u[1]-c[1],u[2]-c[2]],d=[Math.abs(h[0]),Math.abs(h[1]),Math.abs(h[2])];if(d[0]>=180||d[1]>=180||d[2]>=180){let _=Math.max(...d)/180,g=new Mn(...l,r),x=new Mn(...p,r),T=new wt().setFromEuler(g),v=new wt().setFromEuler(x);T.dot(v)<0&&v.set(-v.x,-v.y,-v.z,-v.w);let b=e.times[a-1],A=e.times[a]-b,M=new wt,m=new Mn;for(let S=0;S<1;S+=1/_)M.copy(T.clone().slerp(v.clone(),S)),s.push(b+S*A),m.setFromQuaternion(M,r),o.push(m.x),o.push(m.y),o.push(m.z)}else s.push(e.times[a]),o.push(xn.degToRad(e.values[a])),o.push(xn.degToRad(t.values[a])),o.push(xn.degToRad(i.values[a]))}return[s,o]}},Sx=class{getPrevNode(){return this.nodeStack[this.currentIndent-2]}getCurrentNode(){return this.nodeStack[this.currentIndent-1]}getCurrentProp(){return this.currentProp}pushStack(e){this.nodeStack.push(e),this.currentIndent+=1}popStack(){this.nodeStack.pop(),this.currentIndent-=1}setCurrentProp(e,t){this.currentProp=e,this.currentPropName=t}parse(e){this.currentIndent=0,this.allNodes=Object.create(null),this.nodeStack=[],this.currentProp=[],this.currentPropName="";let t=this,i=e.split(/[\r\n]+/);return i.forEach(function(r,s){let o=r.match(/^[\s\t]*;/),a=r.match(/^[\s\t]*$/);if(o||a)return;let c=r.match("^\\t{"+t.currentIndent+"}(\\w+):(.*){",""),l=r.match("^\\t{"+t.currentIndent+"}(\\w+):[\\s\\t\\r\\n](.*)"),u=r.match("^\\t{"+(t.currentIndent-1)+"}}");c?t.parseNodeBegin(r,c):l?t.parseNodeProperty(r,l,i[++s]):u?t.popStack():r.match(/^[^\s\t}]/)&&t.parseNodePropertyContinued(r)}),this.allNodes}parseNodeBegin(e,t){let i=t[1].trim().replace(/^"/,"").replace(/"$/,""),r=t[2].split(",").map(function(c){return c.trim().replace(/^"/,"").replace(/"$/,"")}),s=Object.create(null);s.name=i;let o=this.parseNodeAttr(r),a=this.getCurrentNode();this.currentIndent===0?this.allNodes[i]=s:i in a?(i==="PoseNode"?a.PoseNode.push(s):a[i].id!==void 0&&(a[i]=Object.create(null),a[i][a[i].id]=a[i]),o.id!==""&&(a[i][o.id]=s)):typeof o.id=="number"?(a[i]=Object.create(null),a[i][o.id]=s):i!=="Properties70"&&(i==="PoseNode"?a[i]=[s]:a[i]=s),typeof o.id=="number"&&(s.id=o.id),o.name!==""&&(s.attrName=o.name),o.type!==""&&(s.attrType=o.type),this.pushStack(s)}parseNodeAttr(e){let t=e[0];e[0]!==""&&(t=parseInt(e[0]),isNaN(t)&&(t=e[0]));let i="",r="";return e.length>1&&(i=e[1].replace(/^(\w+)::/,""),r=e[2]),{id:t,name:i,type:r}}parseNodeProperty(e,t,i){let r=t[1].replace(/^"/,"").replace(/"$/,"").trim(),s=t[2].replace(/^"/,"").replace(/"$/,"").trim();r==="Content"&&s===","&&(s=i.replace(/"/g,"").replace(/,$/,"").trim());let o=this.getCurrentNode();if(o.name==="Properties70"){this.parseNodeSpecialProperty(e,r,s);return}if(r==="C"){let c=s.split(",").slice(1),l=parseInt(c[0]),u=parseInt(c[1]),p=s.split(",").slice(3);p=p.map(function(h){return h.trim().replace(/^"/,"")}),r="connections",s=[l,u],jF(s,p),o[r]===void 0&&(o[r]=[])}r==="Node"&&(o.id=s),r in o&&Array.isArray(o[r])?o[r].push(s):r!=="a"?o[r]=s:o.a=s,this.setCurrentProp(o,r),r==="a"&&s.slice(-1)!==","&&(o.a=_x(s))}parseNodePropertyContinued(e){let t=this.getCurrentNode();t.a+=e,e.slice(-1)!==","&&(t.a=_x(t.a))}parseNodeSpecialProperty(e,t,i){let r=i.split('",').map(function(u){return u.trim().replace(/^\"/,"").replace(/\s/,"_")}),s=r[0],o=r[1],a=r[2],c=r[3],l=r[4];switch(o){case"int":case"enum":case"bool":case"ULongLong":case"double":case"Number":case"FieldOfView":l=parseFloat(l);break;case"Color":case"ColorRGB":case"Vector3D":case"Lcl_Translation":case"Lcl_Rotation":case"Lcl_Scaling":l=_x(l);break}this.getPrevNode()[s]={type:o,type2:a,flag:c,value:l},this.setCurrentProp(this.getPrevNode(),s)}},Tx=class{parse(e){let t=new kd(e);t.skip(23);let i=t.getUint32();if(i<6400)throw new Error("THREE.FBXLoader: FBX version not supported, FileVersion: "+i);let r=Object.create(null);for(;!this.endOfContent(t);){let s=this.parseNode(t,i);s!==null&&(r[s.name]=s)}return r}endOfContent(e){return e.size()%16===0?(e.getOffset()+160+16&-16)>=e.size():e.getOffset()+160+16>=e.size()}parseNode(e,t){let i=Object.create(null),r=t>=7500?e.getUint64():e.getUint32(),s=t>=7500?e.getUint64():e.getUint32();t>=7500?e.getUint64():e.getUint32();let o=e.getUint8(),a=e.getString(o);if(r===0)return null;let c=[];for(let h=0;h<s;h++)c.push(this.parseProperty(e));let l=c.length>0?c[0]:"",u=c.length>1?c[1]:"",p=c.length>2?c[2]:"";for(i.singleProperty=s===1&&e.getOffset()===r;r>e.getOffset();){let h=this.parseNode(e,t);h!==null&&this.parseSubNode(a,i,h)}return i.propertyList=c,typeof l=="number"&&(i.id=l),u!==""&&(i.attrName=u),p!==""&&(i.attrType=p),a!==""&&(i.name=a),i}parseSubNode(e,t,i){if(i.singleProperty===!0){let r=i.propertyList[0];Array.isArray(r)?(t[i.name]=i,i.a=r):t[i.name]=r}else if(e==="Connections"&&i.name==="C"){let r=[];i.propertyList.forEach(function(s,o){o!==0&&r.push(s)}),t.connections===void 0&&(t.connections=[]),t.connections.push(r)}else if(i.name==="Properties70")Object.keys(i).forEach(function(s){t[s]=i[s]});else if(e==="Properties70"&&i.name==="P"){let r=i.propertyList[0],s=i.propertyList[1],o=i.propertyList[2],a=i.propertyList[3],c;r.indexOf("Lcl ")===0&&(r=r.replace("Lcl ","Lcl_")),s.indexOf("Lcl ")===0&&(s=s.replace("Lcl ","Lcl_")),s==="Color"||s==="ColorRGB"||s==="Vector"||s==="Vector3D"||s.indexOf("Lcl_")===0?c=[i.propertyList[4],i.propertyList[5],i.propertyList[6]]:c=i.propertyList[4],t[r]={type:s,type2:o,flag:a,value:c}}else t[i.name]===void 0?typeof i.id=="number"?(t[i.name]=Object.create(null),t[i.name][i.id]=i):t[i.name]=i:i.name==="PoseNode"?(Array.isArray(t[i.name])||(t[i.name]=[t[i.name]]),t[i.name].push(i)):t[i.name][i.id]===void 0&&(t[i.name][i.id]=i)}parseProperty(e){let t=e.getString(1),i;switch(t){case"C":return e.getBoolean();case"D":return e.getFloat64();case"F":return e.getFloat32();case"I":return e.getInt32();case"L":return e.getInt64();case"R":return i=e.getUint32(),e.getArrayBuffer(i);case"S":return i=e.getUint32(),e.getString(i);case"Y":return e.getInt16();case"b":case"c":case"d":case"f":case"i":case"l":let r=e.getUint32(),s=e.getUint32(),o=e.getUint32();if(s===0)switch(t){case"b":case"c":return e.getBooleanArray(r);case"d":return e.getFloat64Array(r);case"f":return e.getFloat32Array(r);case"i":return e.getInt32Array(r);case"l":return e.getInt64Array(r)}let a=t==="b"||t==="c"?1:t==="f"||t==="i"?4:8,c=new Uint8Array(e.getArrayBuffer(o)),l=new Uint8Array(r*a),u=$E(c,{out:l}),p=new kd(u.buffer);switch(t){case"b":case"c":return p.getBooleanArray(r);case"d":return p.getFloat64Array(r);case"f":return p.getFloat32Array(r);case"i":return p.getInt32Array(r);case"l":return p.getInt64Array(r)}break;default:throw new Error("THREE.FBXLoader: Unknown property type "+t)}}},kd=class{constructor(e,t){this.dv=new DataView(e),this.offset=0,this.littleEndian=t!==void 0?t:!0,this._textDecoder=new TextDecoder}getOffset(){return this.offset}size(){return this.dv.buffer.byteLength}skip(e){this.offset+=e}getBoolean(){return(this.getUint8()&1)===1}getBooleanArray(e){let t=[];for(let i=0;i<e;i++)t.push(this.getBoolean());return t}getUint8(){let e=this.dv.getUint8(this.offset);return this.offset+=1,e}getInt16(){let e=this.dv.getInt16(this.offset,this.littleEndian);return this.offset+=2,e}getInt32(){let e=this.dv.getInt32(this.offset,this.littleEndian);return this.offset+=4,e}getInt32Array(e){let t=[];for(let i=0;i<e;i++)t.push(this.getInt32());return t}getUint32(){let e=this.dv.getUint32(this.offset,this.littleEndian);return this.offset+=4,e}getInt64(){let e,t;return this.littleEndian?(e=this.getUint32(),t=this.getUint32()):(t=this.getUint32(),e=this.getUint32()),t&2147483648?(t=~t&4294967295,e=~e&4294967295,e===4294967295&&(t=t+1&4294967295),e=e+1&4294967295,-(t*4294967296+e)):t*4294967296+e}getInt64Array(e){let t=[];for(let i=0;i<e;i++)t.push(this.getInt64());return t}getUint64(){let e,t;return this.littleEndian?(e=this.getUint32(),t=this.getUint32()):(t=this.getUint32(),e=this.getUint32()),t*4294967296+e}getFloat32(){let e=this.dv.getFloat32(this.offset,this.littleEndian);return this.offset+=4,e}getFloat32Array(e){let t=[];for(let i=0;i<e;i++)t.push(this.getFloat32());return t}getFloat64(){let e=this.dv.getFloat64(this.offset,this.littleEndian);return this.offset+=8,e}getFloat64Array(e){let t=[];for(let i=0;i<e;i++)t.push(this.getFloat64());return t}getArrayBuffer(e){let t=this.dv.buffer.slice(this.offset,this.offset+e);return this.offset+=e,t}getString(e){let t=this.offset,i=new Uint8Array(this.dv.buffer,t,e);this.skip(e);let r=i.indexOf(0);return r>=0&&(i=new Uint8Array(this.dv.buffer,t,r)),this._textDecoder.decode(i)}};function $F(n){let e="Kaydara FBX Binary  \0";return n.byteLength>=e.length&&e===YE(n,0,e.length)}function WF(n){let e=["K","a","y","d","a","r","a","\\","F","B","X","\\","B","i","n","a","r","y","\\","\\"],t=0;function i(r){let s=n[r-1];return n=n.slice(t+r),t++,s}for(let r=0;r<e.length;++r)if(i(1)===e[r])return!1;return!0}function XE(n){let e=/FBXVersion: (\d+)/,t=n.match(e);if(t)return parseInt(t[1]);throw new Error("THREE.FBXLoader: Cannot find the version number for the file given.")}function xx(n){return n/46186158e3}var qF=[];function Fd(n,e,t,i){let r;switch(i.mappingType){case"ByPolygonVertex":r=n;break;case"ByPolygon":r=e;break;case"ByVertice":r=t;break;case"AllSame":r=i.indices[0];break;default:console.warn("THREE.FBXLoader: unknown attribute mapping type "+i.mappingType)}i.referenceType==="IndexToDirect"&&(r=i.indices[r]);let s=r*i.dataSize,o=s+i.dataSize;return XF(qF,i.buffer,s,o)}var yx=new Mn,rc=new F;function KE(n){let e=new Le,t=new Le,i=new Le,r=new Le,s=new Le,o=new Le,a=new Le,c=new Le,l=new Le,u=new Le,p=new Le,h=new Le,d=n.inheritType?n.inheritType:0;n.translation&&e.setPosition(rc.fromArray(n.translation));let f=Yl(0);if(n.preRotation){let N=n.preRotation.map(xn.degToRad);N.push(f),t.makeRotationFromEuler(yx.fromArray(N))}if(n.rotation){let N=n.rotation.map(xn.degToRad);N.push(n.eulerOrder||f),i.makeRotationFromEuler(yx.fromArray(N))}if(n.postRotation){let N=n.postRotation.map(xn.degToRad);N.push(f),r.makeRotationFromEuler(yx.fromArray(N)),r.invert()}n.scale&&s.scale(rc.fromArray(n.scale)),n.scalingOffset&&a.setPosition(rc.fromArray(n.scalingOffset)),n.scalingPivot&&o.setPosition(rc.fromArray(n.scalingPivot)),n.rotationOffset&&c.setPosition(rc.fromArray(n.rotationOffset)),n.rotationPivot&&l.setPosition(rc.fromArray(n.rotationPivot)),n.parentMatrixWorld&&(p.copy(n.parentMatrix),u.copy(n.parentMatrixWorld));let _=t.clone().multiply(i).multiply(r),g=new Le;g.extractRotation(u);let x=new Le;x.copyPosition(u);let T=x.clone().invert().multiply(u),v=g.clone().invert().multiply(T),b=s,A=new Le;if(d===0)A.copy(g).multiply(_).multiply(v).multiply(b);else if(d===1)A.copy(g).multiply(v).multiply(_).multiply(b);else{let B=new Le().scale(new F().setFromMatrixScale(p)).clone().invert(),U=v.clone().multiply(B);A.copy(g).multiply(_).multiply(U).multiply(b)}let M=l.clone().invert(),m=o.clone().invert(),S=e.clone().multiply(c).multiply(l).multiply(t).multiply(i).multiply(r).multiply(M).multiply(a).multiply(o).multiply(s).multiply(m),D=new Le().copyPosition(S),P=u.clone().multiply(D);return h.copyPosition(P),S=h.clone().multiply(A),S.premultiply(u.invert()),S}function Yl(n){n=n||0;let e=["ZYX","YZX","XZY","ZXY","YXZ","XYZ"];return n===6?(console.warn("THREE.FBXLoader: unsupported Euler Order: Spherical XYZ. Animations and rotations may be incorrect."),e[0]):e[n]}function _x(n){return n.split(",").map(function(t){return parseFloat(t)})}function YE(n,e,t){return e===void 0&&(e=0),t===void 0&&(t=n.byteLength),new TextDecoder().decode(new Uint8Array(n,e,t))}function jF(n,e){for(let t=0,i=n.length,r=e.length;t<r;t++,i++)n[i]=e[t]}function XF(n,e,t,i){for(let r=t,s=0;r<i;r++,s++)n[s]=e[r];return n}var wx=["glb","gltf","obj","stl","ply","fbx"],ZE="#8899bb",KF=16747553,YF=12e4,Zl=null,ive={id:Kf.pluginId,activate(n){n.ui.registerPanel({id:"model3d",label:"3D Viewer",mount(e,t){let i=Gd(Kf,t.host),r=!1,s=0,o="",a=null,c="",l=null,u=null,p=null,h={vertices:0,triangles:0},d=[],f=[],_=50,g=!1;function x(){z.disabled=d.length===0,q.disabled=f.length===0}function T(C){g||(d.push(C),d.length>_&&d.shift(),f.length=0,x())}function v(){d.length=0,f.length=0,x()}function b(){let C=d.pop();if(!C){We("Nothing to undo.");return}C.revert(),O(),je(),f.push(C),x(),We(`Undid: ${C.label}. Ctrl+Z again for the previous change.`)}function A(){let C=f.pop();if(!C){We("Nothing to redo.");return}C.apply(),O(),je(),d.push(C),x(),We(`Redid: ${C.label}.`)}function M(C,L){C.position.copy(L.position),C.quaternion.copy(L.quaternion),C.scale.copy(L.scale)}let m=document.createElement("div");m.className="model3d-panel";let S=document.createElement("div");S.className="model3d-toolbar";let D=document.createElement("button");D.type="button",D.textContent="Open model";let P=document.createElement("input");P.type="file",P.accept=wx.map(C=>`.${C}`).join(","),P.hidden=!0,P.setAttribute("aria-label","3D model file"),D.onclick=()=>P.click(),P.onchange=()=>{let C=P.files?.[0];C&&st(C)};let N=document.createElement("button");N.type="button",N.textContent="Send view to chat",N.onclick=()=>{Ae()};let B=document.createElement("button");B.type="button",B.textContent="Store on server",B.onclick=()=>{Li()};let U=document.createElement("button");U.type="button",U.textContent="Reset view",U.onclick=()=>k();let z=document.createElement("button");z.type="button",z.textContent="Undo",z.disabled=!0,z.onclick=()=>b();let q=document.createElement("button");q.type="button",q.textContent="Redo",q.disabled=!0,q.onclick=()=>A();let Z=document.createElement("div");Z.className="model3d-objects model3d-closed";let j=document.createElement("button");j.type="button",j.textContent="Objects",j.onclick=()=>{let C=Z.classList.toggle("model3d-closed");j.classList.toggle("model3d-active",!C),je()};let te=[{mode:"translate",label:"Move"},{mode:"rotate",label:"Rotate"},{mode:"scale",label:"Scale"}],K=[],ae=document.createElement("div");ae.className="model3d-modes";for(let C of te){let L=document.createElement("button");L.type="button",L.textContent=C.label,L.onclick=()=>{St.setMode(C.mode);for(let V of K)V.classList.remove("model3d-active");L.classList.add("model3d-active")},K.push(L),ae.append(L)}K[0].classList.add("model3d-active");let de=document.createElement("input");de.type="color",de.value=ZE,de.setAttribute("aria-label","Material color");let Te=document.createElement("button");Te.type="button",Te.textContent="Apply color",Te.onclick=()=>se(de.value);let Ge=document.createElement("input");Ge.type="checkbox",Ge.id="model3d-wireframe";let ne=document.createElement("label");ne.htmlFor="model3d-wireframe",ne.textContent="Wireframe",Ge.onchange=()=>oe(Ge.checked);let ye=document.createElement("output");ye.className="model3d-status",ye.setAttribute("aria-live","polite"),S.append(D,N,B,U,z,q,j,ae,de,Te,ne,Ge),m.append(S),m.append(Z);let Se=document.createElement("div");Se.className="model3d-view";let $e=document.createElement("div");$e.className="model3d-stats",m.append(Se,$e,ye),e.append(m);let me=new il,Ve=new bn(50,1,.1,2e3),Kt=new F(6,4,8);Ve.position.copy(Kt);let Oe=new gd({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});Oe.setPixelRatio(Math.min(window.devicePixelRatio,2)),Se.append(Oe.domElement),Oe.domElement.addEventListener("webglcontextlost",C=>{C.preventDefault(),We("Graphics context lost (the browser may drop it while the tab sleeps) \u2014 rendering paused until it is restored.",!0)}),Oe.domElement.addEventListener("webglcontextrestored",()=>{Jn(),Oe.render(me,Ve),We("Graphics context restored \u2014 rendering resumed.")});let at=new vd(Ve,Oe.domElement);at.enableDamping=!0;let St=new wd(Ve,Oe.domElement),ft=!1,hn=null,zt=!1,Zn=null;St.addEventListener("dragging-changed",C=>{if(at.enabled=!C.value,ft=!!C.value,C.value)u&&(Zn={object:u,position:u.position.clone(),quaternion:u.quaternion.clone(),scale:u.scale.clone()});else{let L=Zn;if(Zn=null,L){let V=L.object,J={position:V.position.clone(),quaternion:V.quaternion.clone(),scale:V.scale.clone()};(!V.position.equals(L.position)||!V.quaternion.equals(L.quaternion)||!V.scale.equals(L.scale))&&(T({label:"object transform",apply:()=>M(V,J),revert:()=>M(V,L)}),O())}}}),me.add(St.getHelper()),me.add(new Ml(16777215,1118481,1));let Gt=new ws(16777215,1.6);Gt.position.set(5,8,5),me.add(Gt);let vi=new El(12,24);me.add(vi);let Tn=new Oo,Kn=new ke,bi=6;Oe.domElement.addEventListener("pointerdown",C=>{hn={x:C.clientX,y:C.clientY},zt=St.axis!==null||ft}),Oe.domElement.addEventListener("pointerup",C=>{let L=hn;if(hn=null,zt||ft){zt=!1;return}L&&(Math.hypot(C.clientX-L.x,C.clientY-L.y)>bi||$t(C))}),Oe.domElement.addEventListener("pointercancel",()=>{hn=null,zt=!1});function Jn(){let C=Se.clientWidth||320,L=Se.clientHeight||240;Oe.setSize(C,L,!1),Ve.aspect=C/L,Ve.updateProjectionMatrix()}let H=new ResizeObserver(Jn);H.observe(Se),Jn();function li(){r||(at.update(),p&&u&&(p.update(),p.visible=u.visible),Oe.render(me,Ve),s=requestAnimationFrame(li))}s=requestAnimationFrame(li);function We(C,L=!1){ye.textContent=C,ye.classList.toggle("model3d-problem",L)}function $t(C){if(!l)return;let L=Oe.domElement.getBoundingClientRect();Kn.x=(C.clientX-L.left)/L.width*2-1,Kn.y=-((C.clientY-L.top)/L.height)*2+1,Tn.setFromCamera(Kn,Ve);let V=re(l).filter(ce=>ce.visible),Y=Tn.intersectObjects(V,!1).find(ce=>ce.object instanceof xe);Wt(Y?Y.object:null)}function be(C,L){let V=C.name.trim();return V!==""?V:`Object ${L+1}`}function Wt(C){p&&(me.remove(p),p.dispose(),p=null),u=C,C?(p=new Al(C,KF),me.add(p),St.attach(C)):St.detach(),je()}function je(){if(Z.textContent="",!l){let L=document.createElement("div");L.className="model3d-obj-empty",L.textContent="Open a model to list its objects.",Z.append(L),j.textContent="Objects";return}let C=re(l);C.forEach((L,V)=>{let J=document.createElement("div");J.className="model3d-obj-row";let Y=be(L,V),ce=document.createElement("button");ce.type="button",ce.className="model3d-obj-name",ce.textContent=L===u?`\u25B8 ${Y}`:Y,ce.setAttribute("aria-label",L===u?`${Y} (selected)`:`Select ${Y}`),ce.onclick=()=>Wt(L),L===u&&J.classList.add("model3d-selected");let we=document.createElement("button");we.type="button",we.className="model3d-obj-toggle",we.textContent=L.visible?"Hide":"Show",we.setAttribute("aria-label",L.visible?`Hide ${Y}`:`Show ${Y}`),we.onclick=()=>nt(L),L.visible||J.classList.add("model3d-hidden"),J.append(ce,we),Z.append(J)}),j.textContent=`Objects \xB7 ${C.length}`}function nt(C){let L=C.visible;C.visible=!L;let V=C.name.trim()||"object";T({label:`${C.visible?"show":"hide"} ${V}`,apply:()=>{C.visible=!L},revert:()=>{C.visible=L}}),je(),We(`${C.visible?"Shown":"Hidden"} ${V} \u2014 Ctrl+Z undoes it.`)}function O(){if(!l)return;let C=new qn().setFromObject(l);C.isEmpty()||(vi.position.y=C.min.y)}function I(){return new Ms({color:ZE,metalness:.1,roughness:.6})}function X(C){h.vertices=0,h.triangles=0,C.traverse(L=>{if(!(L instanceof xe))return;let V=L.geometry;if(!V)return;let J=V.getAttribute("position");J&&(h.vertices+=J.count);let Y=V.getIndex(),ce=Y?Y.count:J?J.count:0;h.triangles+=Math.floor(ce/3)})}function ue(C){let L=[],V=new Set;return C.traverse(J=>{if(!(J instanceof xe))return;let Y=J.material,ce=Array.isArray(Y)?Y:Y?[Y]:[];for(let we of ce){let Ie=we;if(!Ie.color)continue;let Qe=`#${Ie.color.getHexString()}`;V.has(Qe)||(V.add(Qe),L.push({name:Ie.name??`material-${L.length}`,hex:Qe}))}}),L}function re(C){let L=[];return C.traverse(V=>{V instanceof xe&&L.push(V)}),L}function ge(C,L){let V=[];for(let Y of C){let ce=Y.material,we=Array.isArray(ce)?ce:ce?[ce]:[];for(let Ie of we){let Qe=Ie;Qe.color&&(V.push({target:Qe,before:Qe.color.clone()}),Qe.color.set(L))}}if(V.length===0)return 0;let J=L;return T({label:`material color (${V.length})`,apply:()=>{for(let Y of V)Y.target.color?.set(J)},revert:()=>{for(let Y of V)Y.target.color?.copy(Y.before)}}),V.length}function ve(C,L){let V=[];for(let J of C){let Y=J.material,ce=Array.isArray(Y)?Y:Y?[Y]:[];for(let we of ce){let Ie=we;typeof Ie.wireframe=="boolean"&&(V.push({target:Ie,before:Ie.wireframe}),Ie.wireframe=L)}}return V.length===0?0:(T({label:`wireframe ${L?"on":"off"}`,apply:()=>{for(let J of V)J.target.wireframe=L},revert:()=>{for(let J of V)J.target.wireframe=J.before}}),V.length)}function se(C){if(!l){We("Open a model first.",!0);return}let L=ge(re(l),C);L===0?We("No colored materials found.",!0):We(`Color applied to ${L} material${L===1?"":"s"}. Undo available.`)}function oe(C){if(!l){We("Open a model first.",!0);return}let L=ve(re(l),C);L===0?We("No wireframe-capable materials found.",!0):We(`Wireframe ${C?"on":"off"} (${L} material${L===1?"":"s"}). Undo available.`)}function _e(C,L){let V=re(C);if(!L)return V;let J=L.toLowerCase();return V.filter(Y=>Y.name.toLowerCase().includes(J))}function Ne(C){if(!l)return;if(C.kind==="transform"){let V=u??l,J={position:V.position.clone(),quaternion:V.quaternion.clone(),scale:V.scale.clone()};C.position&&V.position.set(C.position[0],C.position[1],C.position[2]),C.rotation&&V.rotation.set(C.rotation[0],C.rotation[1],C.rotation[2]),C.scale&&V.scale.set(C.scale[0],C.scale[1],C.scale[2]);let Y={position:V.position.clone(),quaternion:V.quaternion.clone(),scale:V.scale.clone()};T({label:"agent transform",apply:()=>M(V,Y),revert:()=>M(V,J)}),O();return}let L=_e(l,C.mesh);if(C.kind==="color"&&C.hex){ge(L,C.hex)===0&&We("Agent color edit matched no colored materials.",!0);return}C.kind==="wireframe"&&typeof C.wireframe=="boolean"&&ve(L,C.wireframe)===0&&We("Agent wireframe edit matched no materials.",!0)}function k(){Ve.position.copy(Kt),at.target.set(0,0,0),at.update(),St.detach(),We("View reset.")}function ie(C){C.traverse(L=>{let V=L;V.geometry?.dispose();let J=V.material;if(Array.isArray(J))for(let Y of J)Y.dispose();else J&&J.dispose()})}function pe(C){let V="";for(let J=0;J<C.length;J+=32768){let Y=C.subarray(J,J+32768);V+=String.fromCharCode(...Y)}return btoa(V)}let fe=6e4,Me=i.invoke.bind(i);async function Ee(C,L,V,J){let Y=[];for(let Ie=0;Ie<J.length;Ie+=fe)Y.push(J.slice(Ie,Ie+fe));if(Y.length===0&&Y.push(""),Y.length===1)return await Me(C,{...L,[V]:Y[0]});let ce=`${Date.now().toString(36)}${Math.random().toString(36).slice(2,10)}`,we={};for(let Ie=0;Ie<Y.length;Ie+=1)we=await Me(C,{...L,[V]:Y[Ie],uploadId:ce,chunkIndex:Ie,chunkCount:Y.length});return we}async function Xe(C,L){try{return L==="glb"||L==="gltf"?await new Promise((V,J)=>{new Ad().parse(C,"",Y=>V(Y.scene),J)}):L==="obj"?new Ld().parse(new TextDecoder().decode(C)):L==="stl"?new xe(new Dd().parse(C),I()):L==="ply"?new xe(new Od().parse(C),I()):L==="fbx"?new Ud().parse(C,""):null}catch{return null}}function le(C,L,V){l&&(me.remove(l),ie(l),l=null,Wt(null)),v();let J=new Wn;J.add(C);let Y=new qn().setFromObject(J),ce=Y.getSize(new F),Ie=4/(Math.max(ce.x,ce.y,ce.z)||1);J.scale.setScalar(Ie);let Qe=Y.getCenter(new F).multiplyScalar(Ie);J.position.sub(Qe),me.add(J),l=J,c=L,o=V,O(),X(J),$e.textContent=`${L} \xB7 ${h.vertices.toLocaleString()} vertices \xB7 ${h.triangles.toLocaleString()} triangles`}async function st(C){let L=C.name.split(".").pop()?.toLowerCase()??"";if(!wx.includes(L)){We(`Unsupported format: ${C.name}. Supported: ${wx.join(", ")}.`,!0);return}We(`Loading ${C.name}\u2026`),cc();let V=await C.arrayBuffer();He(C,L,V);let J=await Xe(V,L);if(!J||r||t.signal.aborted)return;le(J,C.name,L),a=C;let Y=l,ce=Y?re(Y)[0]:void 0;ce&&Wt(ce),ns(!0),We(`Loaded ${C.name} (${h.triangles.toLocaleString()} triangles). Drag to orbit, click a mesh or use the Objects list to select, hide, or transform it.`)}async function He(C,L,V){try{let J=await i.invoke("model.register",{name:C.name,format:L,sizeBytes:C.size});if(!J.ok)return;let Y=typeof J.modelId=="string"?J.modelId:"",ce={fileName:C.name,format:L,modelId:Y,startedAt:Date.now(),storedAt:0};Zl=ce,rs=Y,so=0,Rs=!0,ns(!0);let we=await an(C,L,V);if(we?.stored&&Zl===ce&&(ce.storedAt=Date.now()),r||t.signal.aborted)return;We(we?.stored?`Loaded ${C.name} \xB7 stored on the server (${Y}) \u2014 reopening it later restores this view on any device. The agent can edit it live.`:`Loaded ${C.name} \xB7 registered server-side (${Y}). The agent can now edit it live in this panel.`)}catch{}}async function Ae(){if(!l||!c){We("Open a model first.",!0);return}Oe.render(me,Ve);let L=Oe.domElement.toDataURL("image/png").slice(22),V=new qn().setFromObject(l),J={cameraPosition:Ve.position.toArray(),cameraTarget:at.target.toArray(),boundingBox:{min:V.min.toArray(),max:V.max.toArray()},vertexCount:h.vertices,triangleCount:h.triangles,materialColors:ue(l).slice(0,32)};N.disabled=!0;try{let Y=await Ee("model.snapshot.submit",{name:c,format:o,metadata:J},"pngBase64",L);if(t.signal.aborted)return;Y.ok?We("View captured. Now say \xAB look at the model \xBB and the agent will see it from this angle."):We(`Capture failed: ${Y.error??"unknown error"}`,!0)}catch(Y){t.signal.aborted||We(`Capture failed: ${String(Y)}`,!0)}finally{N.disabled=!1}}let ot=6;async function an(C,L,V){if(C.size>ot*1024*1024)return null;let J=new Uint8Array(V??await C.arrayBuffer());return await Ee("model.upload",{name:C.name,format:L,sizeBytes:C.size},"dataBase64",pe(J))}async function Li(){if(!a){We("Open a model first.",!0);return}if(a.size>ot*1024*1024){We(`File is ${(a.size/1024/1024).toFixed(1)} MiB \u2014 above the ${ot} MiB server cap. It stays on this machine only.`,!0);return}B.disabled=!0;try{let C=await an(a,o);if(t.signal.aborted)return;C?.stored?We(`Stored on the server (${C.modelId}) \u2014 reopenable from any device with access to this OpenClaw installation.`):We(`Server storage failed: ${C?.error??"unknown error"}`,!0)}catch(C){t.signal.aborted||We(`Server storage failed: ${String(C)}`,!0)}finally{B.disabled=!1}}Se.addEventListener("dragover",C=>{C.preventDefault(),Se.classList.add("model3d-drop")}),Se.addEventListener("dragleave",()=>Se.classList.remove("model3d-drop")),Se.addEventListener("drop",C=>{C.preventDefault(),Se.classList.remove("model3d-drop");let L=C.dataTransfer?.files?.[0];L&&st(L)});let sc=C=>{let L=C.target;if(L instanceof HTMLTextAreaElement||L instanceof HTMLInputElement&&!["checkbox","color","range","file","radio","button"].includes(L.type)||!C.ctrlKey&&!C.metaKey)return;let J=C.key.toLowerCase();J==="z"?(C.preventDefault(),C.shiftKey?A():b()):J==="y"&&(C.preventDefault(),A())};document.addEventListener("keydown",sc),We("Open a .glb, .gltf, .obj, .stl, .ply or .fbx file (button or drag & drop). Ctrl+Z / Ctrl+Y undo and redo edits. Reopening OpenClaw restores your last model and view.");let oc=12e3,Jl="";function Ql(){if(!l||!rs||!c)return null;let C=re(l).filter(V=>!V.visible).map(V=>V.name.trim()).filter(V=>V!==""),L=u?u.name.trim():"";return{savedAt:new Date().toISOString(),fileName:c,format:o,cameraPosition:Ve.position.toArray(),cameraTarget:at.target.toArray(),...L!==""?{selectionName:L}:{},...C.length>0?{hiddenNames:C}:{}}}function ns(C=!1){if(document.hidden&&!C)return;let L=Ql();if(!L)return;let V=JSON.stringify(L);V!==Jl&&(Jl=V,i.invoke("model.panel.save",{modelId:rs,state:L}).catch(()=>{}))}let is=window.setInterval(ns,oc),$o=()=>{ns(!0)};document.addEventListener("visibilitychange",$o);async function ac(C){let L="",V=0;for(;;){let ce=await Me("model.fetch",{modelId:C,chunkIndex:V});if(!ce.ok)return null;let we=typeof ce.dataBase64=="string"?ce.dataBase64:"";if(we===""||(L+=we,V+=1,V>1023))break}let J=atob(L),Y=new Uint8Array(J.length);for(let ce=0;ce<J.length;ce+=1)Y[ce]=J.charCodeAt(ce);return Y.buffer}let eu=2e3,Wo=3e4,tu=8e3,nu=2e4,Ji=0,qo=0;function cc(){window.clearTimeout(Ji),Ji=0,qo=0}function jo(){r||t.signal.aborted||Ji!==0||Date.now()-qo>Wo||(Ji=window.setTimeout(()=>{Ji=0,iu()},eu))}async function iu(){if(l||r||t.signal.aborted)return;qo===0&&(qo=Date.now());let C=Date.now(),L=Zl!==null&&C-Zl.startedAt<YF?{...Zl}:null;if(L!==null){if(L.modelId!==""&&L.storedAt>0){let V=await ac(L.modelId);if(V&&!r&&!l){let J=await Xe(V,L.format);if(J&&!r&&!l){le(J,L.fileName,L.format),rs=L.modelId,so=0,Rs=!0;let Y=l;if(Y){let ce=re(Y);Wt(ce[0]??null),je(),ns(!0),We(`Reopened ${L.fileName} \u2014 the load interrupted by the panel rebuild finished; the agent can edit it live.`)}return}}jo();return}if(L.modelId===""&&C-L.startedAt<tu||L.modelId!==""&&L.storedAt===0&&C-L.startedAt<nu){jo();return}}try{let V=await i.invoke("model.panel.last",{});if(!V.found||!V.modelId||!V.state||t.signal.aborted)return;let J=V.state,Y=await ac(String(V.modelId));if(!Y||t.signal.aborted||l){jo();return}let ce=await Xe(Y,J.format);if(!ce||t.signal.aborted||l)return;le(ce,J.fileName,J.format),rs=String(V.modelId),so=0,Rs=!0,Ve.position.set(J.cameraPosition[0],J.cameraPosition[1],J.cameraPosition[2]),at.target.set(J.cameraTarget[0],J.cameraTarget[1],J.cameraTarget[2]),at.update();let we=l;if(!we)return;let Ie=re(we);for(let Be of J.hiddenNames??[]){let pt=Ie.find(Qt=>Qt.name.trim()===Be);pt&&(pt.visible=!1)}let Qe=J.selectionName?Ie.find(Be=>Be.name.trim()===J.selectionName):void 0;Wt(Qe??Ie[0]??null),je(),We(`Reopened ${J.fileName} with your last view, selection and hidden objects restored. The agent can edit it live.`)}catch{}}iu();let rs="",so=0,Rs=!1,G=window.setInterval(()=>{r||document.hidden||!l||!rs||i.invoke("model.sync",{modelId:rs,cursor:so}).then(C=>{if(r||t.signal.aborted||!C.ok||!C.exists)return;let L=C.commands,V=Rs;if(Rs=!1,so=C.revision,L.length===0)return;g=V;for(let Y of L){if(Y.kind==="capture"){V||Ae();continue}Ne(Y)}g=!1;let J=L.filter(Y=>Y.kind!=="capture").length;if(V){We(`Restored ${J} previous agent edit${J===1?"":"s"} from the journal.`);return}Se.classList.add("model3d-live-flash"),window.setTimeout(()=>Se.classList.remove("model3d-live-flash"),700),We(`Agent applied ${J} edit${J===1?"":"s"} live \u2014 Ctrl+Z undoes them.`)}).catch(()=>{})},700),ee={...t};return{update(C){Object.assign(ee,C)},focus(){D.focus()},dispose(){r=!0,cancelAnimationFrame(s),window.clearInterval(G),window.clearInterval(is),cc(),ns(!0),document.removeEventListener("keydown",sc),document.removeEventListener("visibilitychange",$o),H.disconnect(),at.dispose(),St.dispose(),p&&(me.remove(p),p.dispose(),p=null),l&&ie(l),Oe.dispose(),m.remove()}}}})}};export{ive as default};
