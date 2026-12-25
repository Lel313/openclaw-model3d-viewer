var ZE=Object.defineProperty;var Zo=(n,e)=>{for(var t in e)ZE(n,t,{get:e[t],enumerable:!0})};function kd(n){return n!==null&&typeof n=="object"&&!Array.isArray(n)}function Bd(n){if(!n.pluginId.trim())throw new Error("Feature contracts require a plugin id");for(let e of Object.keys(n.operations))if(!/^[a-z][a-z0-9._-]{0,127}$/u.test(e))throw new Error(`Invalid feature operation id: ${e}`);for(let e of Object.keys(n.events))if(!/^[a-z][a-z0-9_-]{0,127}$/u.test(e))throw new Error(`Invalid feature event id: ${e}`);return n}function zd(n,e){if(e.pluginId!==n.pluginId)throw new Error("Feature contract must belong to the active browser plugin");let t=async(s,o,a={})=>{e.signal.throwIfAborted();let c=await e.request("plugins.sessionAction",{pluginId:n.pluginId,actionId:s,payload:o,...a});if(e.signal.throwIfAborted(),!kd(c)||c.ok!==!0)throw new Error(kd(c)&&typeof c.error=="string"?c.error:"Feature operation returned an invalid response");return c.result},i=(s,o)=>e.onEvent(`plugin.${n.pluginId}.${s}`,a=>o(a));return{invoke:t,on:i,watch:(s,o,a)=>{if(n.operations[s]?.kind!=="query")throw new Error("Only feature queries can be watched");let c=!1,l=0,u=!1,p=e.connection.connected,h=()=>{l+=1,!(c||!e.connection.connected||u)&&(u=!0,queueMicrotask(()=>{if(u=!1,c||!e.connection.connected)return;let _=l;t(s,o,{sessionKey:a.sessionKey,agentId:a.agentId}).then(g=>{!c&&_===l&&e.connection.connected&&a.onChange(g)},g=>{!c&&_===l&&e.connection.connected&&a.onError(g instanceof Error?g:new Error(String(g)))})}))},d=a.events.map(_=>i(_,h));d.push(e.subscribe(()=>{p!==e.connection.connected&&(p=e.connection.connected,h())}));let f=()=>{c=!0,l+=1;for(let _ of d)_();e.signal.removeEventListener("abort",f)};return e.signal.addEventListener("abort",f,{once:!0}),e.signal.aborted?f():h(),f}}}var G={};Zo(G,{Assign:()=>LA,Clone:()=>DA,Create:()=>NA,Discard:()=>FA,Metrics:()=>or,Update:()=>zA});var or={assign:0,create:0,clone:0,discard:0,update:0};var A={};Zo(A,{CodePointCount:()=>hA,Counted:()=>_A,Entries:()=>MA,EntriesRegExp:()=>bA,Every:()=>mA,EveryAll:()=>gA,GraphemeCount:()=>pA,HasPropertyKey:()=>vA,IsArray:()=>pc,IsBigInt:()=>uc,IsBoolean:()=>Px,IsClassInstance:()=>uA,IsConstructor:()=>rA,IsDeepEqual:()=>Vd,IsEqual:()=>Et,IsFunction:()=>Lx,IsGreaterEqualThan:()=>Ox,IsGreaterThan:()=>aA,IsInteger:()=>Gd,IsLessEqualThan:()=>Dx,IsLessThan:()=>cA,IsMaxLength:()=>dA,IsMinLength:()=>fA,IsMultipleOf:()=>lA,IsNull:()=>su,IsNumber:()=>ou,IsObject:()=>hc,IsObjectNotArray:()=>sA,IsString:()=>au,IsSymbol:()=>oA,IsUndefined:()=>Hd,IsUnsafePropertyKey:()=>Fx,IsValueLike:()=>Nx,Keys:()=>ru,ShiftLeft:()=>cu,Some:()=>xA,SomeAll:()=>yA,Symbols:()=>SA,Values:()=>TA});function Jo(n,e,t){return n>=e&&n<=t}function JE(n){return n===8205}function Ex(n){return Jo(n,127462,127487)}function QE(n){return Jo(n,65024,65039)}function eA(n){return Jo(n,768,879)||Jo(n,6832,6911)||Jo(n,7616,7679)||Jo(n,65056,65071)}function nu(n){return n>65535?2:1}function Ax(n,e){for(;e<n.length;){let t=n.codePointAt(e);if(eA(t)||QE(t))e+=nu(t);else break}return e}function tA(n,e){let t=n.codePointAt(e),i=e+nu(t);for(i=Ax(n,i);i<n.length-1&&JE(n.codePointAt(i));){let r=n.codePointAt(i+1);i+=1+nu(r),i=Ax(n,i)}return Ex(t)&&i<n.length&&Ex(n.codePointAt(i))&&(i+=nu(n.codePointAt(i))),i}function Ix(n){let e=0,t=0;for(;t<n.length;)t=tA(n,t),e++;return e}function iu(n){let e=0,t=0,i=0;for(;t<n.length;){let r=n.charCodeAt(t++)>>10;e+=+((i<<8|r)!==13879),i=r}return e}function Rx(n,e){return n.length<=e||n.length<=e<<1&&iu(n)<=e}function Cx(n,e){return n.length>=e<<1||n.length>=e&&iu(n)>=e}function pc(n){return Array.isArray(n)}function uc(n){return Et(typeof n,"bigint")}function Px(n){return Et(typeof n,"boolean")}function rA(n){if(Hd(n)||!Lx(n))return!1;let e=Function.prototype.toString.call(n);return!!(/^class\s/.test(e)||/\[native code\]/.test(e))}function Lx(n){return Et(typeof n,"function")}function Gd(n){return Number.isInteger(n)}function su(n){return Et(n,null)}function ou(n){return Number.isFinite(n)}function sA(n){return hc(n)&&!pc(n)}function hc(n){return Et(typeof n,"object")&&!su(n)}function au(n){return Et(typeof n,"string")}function oA(n){return Et(typeof n,"symbol")}function Hd(n){return Et(n,void 0)}function Et(n,e){return n===e}function aA(n,e){return n>e}function cA(n,e){return n<e}function Dx(n,e){return n<=e}function Ox(n,e){return n>=e}function lA(n,e){if(uc(n)||uc(e))return BigInt(n)%BigInt(e)===0n;if(!ou(n))return!0;let t=n%e;if(Gd(n))return t===0||1/e%1===0;let i=Math.abs(t);return Math.min(i,Math.abs(e)-i)<=Number.EPSILON*Math.abs(n)}function uA(n){if(!hc(n))return!1;let e=globalThis.Object.getPrototypeOf(n);return su(e)?!1:Et(typeof e.constructor,"function")&&!(Et(e.constructor,globalThis.Object)||Et(e.constructor.name,"Object"))}function Nx(n){return uc(n)||Px(n)||su(n)||ou(n)||au(n)||Hd(n)}function pA(n){return Ix(n)}function hA(n){return iu(n)}function dA(n,e){return Rx(n,e)}function fA(n,e){return Cx(n,e)}function mA(n,e,t){return n.every((i,r)=>r<e||t(i,r))}function gA(n,e,t){let i=!0;return n.forEach((r,s)=>{s>=e&&!t(r,s)&&(i=!1)}),i}function xA(n,e){return n.some((t,i)=>e(t,i))}function yA(n,e){let t=!1;return n.forEach((i,r)=>{e(i,r)&&(t=!0)}),t}function _A(n,e){return n.reduce((t,i,r)=>e(i,r)?++t:t,0)}function cu(n,e,t){return Et(n.length,0)?t():e(n[0],n.slice(1))}function Fx(n){return Et(n,"__proto__")||Et(n,"constructor")||Et(n,"prototype")}function vA(n,e){return Fx(e)?Object.prototype.hasOwnProperty.call(n,e):e in n}function bA(n){return ru(n).map(e=>[new RegExp(`^${e}$`),n[e]])}function MA(n){return Object.entries(n)}function ru(n){return Object.getOwnPropertyNames(n)}function SA(n){return Object.getOwnPropertySymbols(n)}function TA(n){return Object.values(n)}function wA(n,e){if(!hc(e))return!1;let t=ru(n);return Et(t.length,ru(e).length)&&t.every(i=>Vd(n[i],e[i]))}function EA(n,e){return pc(e)&&Et(n.length,e.length)&&n.every((t,i)=>Vd(n[i],e[i]))}function Vd(n,e){return pc(n)?EA(n,e):hc(n)?wA(n,e):Et(n,e)}var cr={};Zo(cr,{Get:()=>PA,Reset:()=>RA,Set:()=>CA});var ar={immutableTypes:!1,maxErrors:8,maxParseErrors:1,maxInstantiationCount:128,useAcceleration:!0,exactOptionalPropertyTypes:!1,enumerableKind:!1,correctiveParse:!1,unionPrioritySort:!0};function RA(){ar.immutableTypes=!1,ar.maxErrors=8,ar.maxParseErrors=1,ar.maxInstantiationCount=128,ar.useAcceleration=!0,ar.exactOptionalPropertyTypes=!1,ar.enumerableKind=!1,ar.correctiveParse=!1,ar.unionPrioritySort=!0}function CA(n){for(let e of A.Keys(n)){let t=n[e];t!==void 0&&Object.defineProperty(ar,e,{value:t})}}function PA(){return ar}function zi(n){return[...A.Keys(n),...A.Symbols(n)]}function kx(n,e){if(!e.has(n)){e.add(n);for(let t of zi(n)){let i=Object.getOwnPropertyDescriptor(n,t);!i||!("value"in i)||A.IsObject(i.value)&&kx(i.value,e)}Object.freeze(n)}}function Fs(n){return cr.Get().immutableTypes&&kx(n,new WeakSet),n}function LA(n,e){or.assign+=1;let t={},i=zi(e),r=zi(n);for(let s of r)i.includes(s)||Object.defineProperty(t,s,Object.getOwnPropertyDescriptor(n,s));for(let s of i)Object.defineProperty(t,s,Object.getOwnPropertyDescriptor(e,s));return Fs(t)}function DA(n){or.clone+=1;let e={};for(let t of zi(n)){if(A.IsUnsafePropertyKey(t))continue;let i=Object.getOwnPropertyDescriptor(n,t);A.IsEqual(i.enumerable,!0)?e[t]=i.value:Object.defineProperty(e,t,i)}return e}function Bx(n,e){return{...n,...e}}function OA(n,e){for(let t of Object.keys(e))Object.defineProperty(n,t,{configurable:!0,writable:!0,enumerable:!1,value:e[t]});return n}function NA(n,e,t={}){or.create+=1;let i=Bx(e,t),r=cr.Get().enumerableKind?Bx(i,n):OA(i,n);return Fs(r)}function FA(n,e){or.discard+=1;let t={};for(let i of zi(n)){if(e.includes(i))continue;let r=Object.getOwnPropertyDescriptor(n,i);Object.defineProperty(t,i,r)}return Fs(t)}function UA(n,e,t,i){for(let r of zi(n)){if(A.IsUnsafePropertyKey(r)||e.includes(r)||t.includes(r))continue;let s=Object.getOwnPropertyDescriptor(n,r);Object.defineProperty(i,r,s)}}function kA(n,e,t){let i=cr.Get().enumerableKind;for(let r of e)A.IsUnsafePropertyKey(r)||Object.defineProperty(t,r,{configurable:!0,writable:!0,enumerable:i,value:n[r]})}function BA(n,e,t){for(let i of e)A.IsUnsafePropertyKey(i)||Object.defineProperty(t,i,{configurable:!0,enumerable:!0,writable:!0,value:n[i]})}function zA(n,e,t){or.update+=1;let i={},r=zi(e),s=zi(t);return UA(n,r,s,i),kA(e,r,i),BA(t,s,i),Fs(i)}function Ne(n,e){return A.IsObject(n)&&A.HasPropertyKey(n,"~kind")&&A.IsEqual(n["~kind"],e)}function En(n){return A.IsObject(n)}function Be(n,e,t){return G.Create({"~kind":"Deferred"},{type:"deferred",action:n,parameters:e,options:t},{})}function Us(n){return Ne(n,"Deferred")}function Ar(n,e){return G.Update(n,{"~readonly":!0},e)}function zx(n,e,t,i){let r=pe(n,e,t);return Ar(r,i)}function Ir(n,e){return G.Update(n,{"~optional":!0},e)}function Gx(n,e,t,i){let r=pe(n,e,t);return Ir(r,i)}function Gi(n,e){return G.Create({"~kind":"Array"},{type:"array",items:n},e)}function Qt(n){return Ne(n,"Array")}function lu(n){return G.Discard(n,["~kind","type","items"])}function Rr(n,e,t={}){return G.Create({"~kind":"Constructor"},{type:"constructor",parameters:n,instanceType:e},t)}function Ln(n){return Ne(n,"Constructor")}function Hx(n){return G.Discard(n,["~kind","type","parameters","instanceType"])}function Cr(n,e,t={}){return G.Create({"~kind":"Function"},{type:"function",parameters:n,returnType:e},t)}function Dn(n){return Ne(n,"Function")}function Vx(n){return G.Discard(n,["~kind","type","parameters","returnType"])}function ps(n,e){return G.Create({"~kind":"Ref"},{$ref:n},e)}function vn(n){return Ne(n,"Ref")}function ks(n,e){return G.Create({"~kind":"Generic"},{type:"generic",parameters:n,expression:e})}function Qo(n){return Ne(n,"Generic")}function ea(n){return G.Create({"~kind":"Any"},{},n)}function sn(n){return Ne(n,"Any")}var $x="(?!)";function Ut(n){return G.Create({"~kind":"Never"},{not:{}},n)}function lr(n){return Ne(n,"Never")}function Pr(n,e={}){return Be("AddOptional",[n],e)}function uu(n,e={}){return Ir(n,e)}function Wx(n){return uu(n)}function kn(n){return En(n)&&A.HasPropertyKey(n,"~optional")}function qx(n){return A.Keys(n).filter(e=>!kn(n[e]))}function pu(n){return A.Keys(n)}function hu(n){return A.Values(n)}function et(n,e={}){let t=qx(n),i=t.length>0?{required:t}:{};return G.Create({"~kind":"Object"},{type:"object",...i,properties:n},e)}function Ct(n){return Ne(n,"Object")}function jx(n){return G.Discard(n,["~kind","type","properties","required"])}function Bn(n){return G.Create({"~kind":"Unknown"},{},n)}function dn(n){return Ne(n,"Unknown")}function Lr(n,e,t){let i=A.Keys(n).reduce((r,s)=>({...r,[s]:G.Update(n[s],{},{$id:s})}),{});return G.Create({"~kind":"Cyclic"},{$defs:i,$ref:e},t)}function Xn(n){return Ne(n,"Cyclic")}function Xx(n){return G.Update(n,{"~unsafe":null},{})}function du(n){return A.IsObjectNotArray(n)&&A.HasPropertyKey(n,"~unsafe")&&A.IsNull(n["~unsafe"])}var Dr={};Zo(Dr,{Match:()=>GA});function GA(n,e){return e[n.length]?.(...n)??(()=>{throw Error("Invalid Arguments")})()}function dc(...n){let[e,t]=Dr.Match(n,{2:(i,r)=>[i,r,r],1:i=>[i,Bn(),Bn()]});return G.Create({"~kind":"Infer"},{type:"infer",name:e,extends:t},{})}function fn(n){return Ne(n,"Infer")}function mo(n,e,t,i={}){return G.Create({"~kind":"Dependent"},{if:n,then:e,else:t},i)}function an(n){return Ne(n,"Dependent")}function Kx(n){return G.Discard(n,["~kind","if","then","else"])}function Yx(n){return A.IsObjectNotArray(n)}function Zx(n){return A.Keys(n).filter(t=>isNaN(t)).reduce((t,i)=>[...t,n[i]],[])}function Jx(n){return A.IsString(n)||A.IsNumber(n)}function Qx(n,e){let t=Yx(n)?Zx(n):n;return G.Create({"~kind":"Enum"},{enum:t},e)}function Kn(n){return Ne(n,"Enum")}function yi(n,e={}){return G.Create({"~kind":"Intersect"},{allOf:n},e)}function _t(n){return Ne(n,"Intersect")}function e0(n){return G.Discard(n,["~kind","allOf"])}function An(){throw new Error("Unreachable")}var t0=new Float64Array(1),yz=new DataView(t0.buffer),_z=new Uint8Array(t0.buffer);var vz=new TextEncoder;var fc=class{constructor(e,t){this.type=e,this.decode=t}Encode(e){let t=this.type,i=fu(t)?o=>this.decode(t["~codec"].decode(o)):this.decode,r=fu(t)?o=>t["~codec"].encode(e(o)):e,s={decode:i,encode:r};return G.Update(this.type,{"~codec":s},{})}},mc=class{constructor(e){this.type=e}Decode(e){return new fc(this.type,e)}};function mu(n){return new mc(n)}function i0(n,e){return mu(n).Decode(e).Encode(()=>{throw Error("Encode not implemented")})}function r0(n,e){return mu(n).Decode(()=>{throw Error("Decode not implemented")}).Encode(e)}function fu(n){return En(n)&&A.HasPropertyKey(n,"~codec")&&A.IsObject(n["~codec"])&&A.HasPropertyKey(n["~codec"],"encode")&&A.HasPropertyKey(n["~codec"],"decode")}function s0(n){return ta(n)}function go(n){return En(n)&&A.HasPropertyKey(n,"~immutable")}function Or(n,e={}){return Be("AddReadonly",[n],e)}function gu(n,e={}){return Ar(n,e)}function o0(n){return gu(n)}function hs(n){return En(n)&&A.HasPropertyKey(n,"~readonly")}function WA(n,e){let t=$d(n)?[...n["~refine"],e]:[e];return G.Update(n,{"~refine":t},{})}function a0(...n){let[e,t,i]=Dr.Match(n,{3:(r,s,o)=>[r,s,o],2:(r,s)=>[r,s,()=>"Refine Error"]});return WA(e,{check:t,error:i})}function qA(n){return A.IsObjectNotArray(n)&&A.HasPropertyKey(n,"check")&&A.HasPropertyKey(n,"error")&&A.IsFunction(n.check)&&A.IsFunction(n.error)}function $d(n){return En(n)&&A.HasPropertyKey(n,"~refine")&&A.IsArray(n["~refine"])&&A.Every(n["~refine"],0,e=>qA(e))}var c0="-?(?:0|[1-9][0-9]*)n";function gc(n){return G.Create({"~kind":"BigInt"},{type:"bigint"},n)}function Nr(n){return Ne(n,"BigInt")}function xu(n){return G.Create({"~kind":"Boolean"},{type:"boolean"},n)}function Xi(n){return Ne(n,"Boolean")}function xc(n){return G.Create({"~kind":"Identifier"},{name:n})}function l0(n){return Ne(n,"Identifier")}var yu="-?(?:0|[1-9][0-9]*)";function xo(n){return G.Create({"~kind":"Integer"},{type:"integer"},n)}function ai(n){return Ne(n,"Integer")}var Wd=class extends Error{constructor(e){super("Invalid Literal value"),Object.defineProperty(this,"cause",{value:{value:e},writable:!1,configurable:!1,enumerable:!1})}};function jA(n){return A.IsBigInt(n)?"bigint":A.IsBoolean(n)?"boolean":A.IsNumber(n)?"number":A.IsString(n)?"string":(()=>{throw new Wd(n)})()}function vt(n,e){return G.Create({"~kind":"Literal"},{type:jA(n),const:n},e)}function _u(n){return A.IsBigInt(n)||A.IsBoolean(n)||A.IsNumber(n)||A.IsString(n)}function u0(n){return Lt(n)&&A.IsNumber(n.const)}function p0(n){return Lt(n)&&A.IsString(n.const)}function Lt(n){return Ne(n,"Literal")}function na(n){return G.Create({"~kind":"Null"},{type:"null"},n)}function ia(n){return Ne(n,"Null")}var vu="-?(?:0|[1-9][0-9]*)(?:\\.[0-9]+)?";function Ci(n){return G.Create({"~kind":"Number"},{type:"number"},n)}function bn(n){return Ne(n,"Number")}function ra(n){return G.Create({"~kind":"Symbol"},{type:"symbol"},n)}function Bs(n){return Ne(n,"Symbol")}function yo(...n){let[e,t,i]=Dr.Match(n,{3:(r,s,o)=>[r,s,o],2:(r,s)=>[r,s,s],1:r=>[r,Bn(),Bn()]});return G.Create({"~kind":"Parameter"},{name:e,extends:t,equals:i},{})}function h0(n){return Ne(n,"Parameter")}var bu=".*";function Ki(n){return G.Create({"~kind":"String"},{type:"string"},n)}function ci(n){return Ne(n,"String")}function dt(n,e={}){return G.Create({"~kind":"Union"},{anyOf:n},e)}function ke(n){return Ne(n,"Union")}function d0(n){return G.Discard(n,["~kind","anyOf"])}function yc(n){let e=f0(n);return A.IsEqual(e.length,2)?e[0]:[]}function XA(n){return!0}function m0(n){return A.ShiftLeft(n,(e,t)=>KA(e)?m0(t):!1,()=>!0)}function g0(n){return A.IsEqual(n.length,0)?!1:m0(n)}function KA(n){return ke(n)?g0(n.anyOf):Lt(n)?XA(n.const):!1}function Mu(n){return g0(n)}function Su(n){return G.Create({"~kind":"TemplateLiteral"},{type:"string",pattern:n},{})}function x0(n,e,t=[]){return A.ShiftLeft(n,(i,r)=>x0(r,e,[...t,`${i}${e}`]),()=>t)}function YA(n,e){return A.IsEqual(n.length,0)?[`${e}`]:x0(n,e)}function y0(n,e,t=[]){return A.ShiftLeft(e,(i,r)=>y0(n,r,[...t,..._0(n,i)]),()=>t)}function _0(n,e){return ke(e)?y0(n,e.anyOf):Lt(e)?YA(n,e.const):An()}function v0(n,e){return A.ShiftLeft(e,(t,i)=>v0(_0(n,t),i),()=>n)}function ZA(n){return n.map(e=>vt(e))}function JA(n){let e=v0([],n),t=ZA(e);return dt(t)}function QA(n){return A.IsEqual(n.length,0)?An():A.IsEqual(n.length,1)&&Lt(n[0])?n[0]:JA(n)}function qd(n){let e=yc(n);return A.IsEqual(e.length,0)?Ki():Mu(e)?QA(e):Su(n)}function b0(n){let e=qd(n);return cn(e)?Ki():e}function _i(n,e){let t="object",i={[n]:e};return G.Create({"~kind":"Record"},{type:t,patternProperties:i})}function M0(n){return _i(ur,n)}function S0(n){return et({true:n,false:n})}function Mn(n,e={}){let[t,i,r]=[n,n.length,!1];return G.Create({"~kind":"Tuple"},{type:"array",additionalItems:r,items:t,minItems:i},e)}function Vt(n){return Ne(n,"Tuple")}function T0(n){return G.Discard(n,["~kind","type","items","minItems","additionalItems"])}function jd(n){return n.reduceRight((t,i,r)=>({[r]:i,...t}),{})}function w0(n){let e=jd(n.items);return et(e)}function eI(n){return G.Discard(n,["~optional"])}function _o(n,e){return G.Update(eI(n),{},e)}function E0(n,e,t,i){let r=pe(n,e,t);return _o(r,i)}function tI(n){return G.Discard(n,["~readonly"])}function sa(n,e){return G.Update(tI(n),{},e)}function A0(n,e,t,i){let r=pe(n,e,t);return sa(r,i)}function Tu(n,e){let t=hs(n)&&hs(e),i=kn(n)&&kn(e),r=ln([n,e]),s=sa(_o(r,{}),{});return t&&i?Ar(Ir(s,{}),{}):t?Ar(s,{}):i?Ir(s,{}):s}function I0(n,e){let t=hs(n)||hs(e),i=kn(n)||kn(e),r=sa(_o(n,{}),{}),s=sa(_o(e,{}),{}),o=vi([r,s]);return t&&i?Ar(Ir(o,{}),{}):t?Ar(o,{}):i?Ir(o,{}):o}function nI(n,e,t){return t in n?t in e?Tu(n[t],e[t]):n[t]:t in e?e[t]:Ut()}function iI(n,e){return[...new Set([...A.Keys(n),...A.Keys(e)])].reduce((r,s)=>({...r,[s]:nI(n,e,s)}),{})}function R0(n){return Ct(n)?n.properties:Vt(n)?jd(n.items):{}}function C0(n,e){let t=R0(n),i=R0(e),r=iI(t,i);return et(r)}function rI(n,e){let t=bc(n,e);return A.IsEqual(t,vc)?n:A.IsEqual(t,wu)||A.IsEqual(t,_c)?e:Ut()}function P0(n){return Ct(n)||Vt(n)}function sI(n,e){let t=P0(n),i=P0(e);return t&&i?C0(n,e):t&&!i?n:!t&&i?e:rI(n,e)}function L0(n,e){return lr(n)||sn(n)?n:dn(n)||lr(e)||sn(e)?e:dn(e)?n:sI(n,e)}function oI(n,e){return ke(n)||ke(e)}function aI(n,e){let t=Yi(n),i=Yi(e);return oI(t,i)?ln([t,i]):L0(t,i)}function D0(n,e,t=[]){return A.ShiftLeft(e,(i,r)=>D0(n,r,[...t,aI(i,n)]),()=>A.IsEqual(t.length,0)?[n]:t)}function O0(n,e,t=[]){return A.ShiftLeft(n,(i,r)=>O0(r,e,[...t,...Mc([i],e)]),()=>t)}function Mc(n,e=[]){return A.ShiftLeft(n,(t,i)=>ke(t)?Mc(i,O0(t.anyOf,e)):Mc(i,D0(t,e)),()=>e)}function cI(n,e){let t=Yn({},n,e);return tt.IsExtendsTrueLike(t)?[]:[n]}function N0(n,e,t=[]){return A.ShiftLeft(n,(i,r)=>N0(r,e,[...t,...cI(i,e)]),()=>t)}function Eu(n,e){let t=Yi(n),i=ke(t)?t.anyOf:[t],r=N0(i,e);return vi(r)}function pr(n,e,t){let i=ln([n,e]),r=Eu(t,n);return vi([i,r])}function li(n,e=[]){return A.ShiftLeft(n,(t,i)=>li(i,[...e,vt(t)]),()=>vi(e))}function ln(n){let e=Mc(n),t=Xd(e);return vi(t)}function ii(n){let e=b0(n);return Yi(e)}function vi(n){let e=Xd(n);return zs(e)}function Yi(n){return an(n)?pr(n.if,n.then,n.else):Kn(n)?li(n.enum):_t(n)?ln(n.allOf):cn(n)?ii(n.pattern):ke(n)?vi(n.anyOf):n}function zs(n){return A.IsEqual(n.length,1)?n[0]:A.IsEqual(n.length,0)?Ut():dt(n)}function F0(n,e){let t=li(n);return Gs(t,e)}function U0(n,e){return _i(Hs,e)}function k0(n,e){let t=ln(n);return Gs(t,e)}function B0(n,e){return A.IsString(n)||A.IsNumber(n)?et({[n]:e}):A.IsEqual(n,!1)?et({false:e}):A.IsEqual(n,!0)?et({true:e}):et({})}function z0(n,e){return _i(oa,e)}function G0(n,e){return A.HasPropertyKey(n,"pattern")&&(A.IsString(n.pattern)||n.pattern instanceof RegExp)?_i(n.pattern.toString(),e):_i(ur,e)}function H0(n,e){let t=yc(n);return Mu(t)?Gs(ii(n),e):_i(n,e)}function lI(n){return ke(n)?aa(n.anyOf):[n]}function aa(n,e=[]){return A.ShiftLeft(n,(t,i)=>aa(i,[...e,...lI(t)]),()=>e)}function uI(n){return n.some(e=>ci(e)||bn(e)||ai(e))}function pI(n,e){return A.IsEqual(uI(n),!0)?_i(ur,e):void 0}function hI(n,e){return n.reduce((t,i)=>Lt(i)&&(A.IsString(i.const)||A.IsNumber(i.const))?{...t,[i.const]:e}:t,{})}function dI(n,e){let t=hI(n,e);return et(t)}function V0(n,e){let t=aa(n),i=pI(t,e);return En(i)?i:dI(t,e)}function Gs(n,e){return sn(n)?M0(e):Xi(n)?S0(e):Kn(n)?F0(n.enum,e):ai(n)?U0(n,e):_t(n)?k0(n.allOf,e):Lt(n)?B0(n.const,e):bn(n)?z0(n,e):ke(n)?V0(n.anyOf,e):ci(n)?G0(n,e):cn(n)?H0(n.pattern,e):et({})}function Kd(n,e,t){return ct([n])?G.Update(Gs(n,e),{},t):Au(n,e,t)}function $0(n,e,t,i,r){let s=pe(n,e,t),o=pe(n,e,i);return Kd(s,o,r)}var Hs=`^${yu}$`,oa=`^${vu}$`,ur=`^${bu}$`;function Au(n,e,t={}){return Be("Record",[n,e],t)}function Iu(n,e,t={}){return Kd(n,e,t)}function W0(n,e){return _i(n,e)}function Ru(n){return A.IsEqual(n,ur)?Ki():A.IsEqual(n,Hs)?xo():A.IsEqual(n,oa)?Ci():qd(n)}function Zi(n){return A.Keys(n.patternProperties)[0]}function ca(n){let e=Zi(n);return Ru(e)}function ui(n){return n.patternProperties[Zi(n)]}function Zn(n){return Ne(n,"Record")}function vo(n){return G.Create({"~kind":"Rest"},{type:"rest",items:n},{})}function Vs(n){return Ne(n,"Rest")}function Cu(n){return G.Create({"~kind":"This"},{$ref:"#"},n)}function Pu(n){return Ne(n,"This")}function la(n){return G.Create({"~kind":"Undefined"},{type:"undefined"},n)}function ua(n){return Ne(n,"Undefined")}function Lu(n){return G.Create({"~kind":"Void"},{type:"void"},n)}function Fr(n){return Ne(n,"Void")}function mI(n,e){return A.IsEqual(n,"Array")?Gi(e[0]):A.IsEqual(n,"Capitalize")?Ou(e[0]):A.IsEqual(n,"ConstructorParameters")?Bu(e[0]):A.IsEqual(n,"Evaluate")?X_(e[0]):A.IsEqual(n,"Exclude")?zu(e[0],e[1]):A.IsEqual(n,"Extract")?Gu(e[0],e[1]):A.IsEqual(n,"Index")?Ec(e[0],e[1]):A.IsEqual(n,"InstanceType")?Hu(e[0]):A.IsEqual(n,"Lowercase")?Nu(e[0]):A.IsEqual(n,"NonNullable")?Vu(e[0]):A.IsEqual(n,"Omit")?$u(e[0],e[1]):A.IsEqual(n,"Parameters")?Wu(e[0]):A.IsEqual(n,"Partial")?qu(e[0]):A.IsEqual(n,"Pick")?ju(e[0],e[1]):A.IsEqual(n,"Readonly")?Xu(e[0]):A.IsEqual(n,"KeyOf")?Ac(e[0]):A.IsEqual(n,"Record")?Au(e[0],e[1]):A.IsEqual(n,"Required")?Ku(e[0]):A.IsEqual(n,"ReturnType")?Yu(e[0]):A.IsEqual(n,"Uncapitalize")?Fu(e[0]):A.IsEqual(n,"Uppercase")?Uu(e[0]):wc(ps(n),e)}function bo(){throw Error("Unreachable")}function Y0(n,e=[]){return A.ShiftLeft(n,(t,i)=>Y0(i,[...e,t[1]]),()=>e)}function ds(n){return A.IsEqual(n.length,3)?[n[0],...Y0(n[1])]:[]}function Z0(n){return yo(n[0],n[2],n[4])}function J0(n){return yo(n[0],n[2],n[2])}function Q0(n){return yo(n[0],Bn(),n[2])}function ey(n){return yo(n,Bn(),Bn())}function ty(n){return ds(n)}function ny(n){return n[1]}function iy(n){return ds(n)}function ry(n){return n[1]}function sy(n){return mI(n[0],n[1])}function oy(n){return null}function ay(n){return Ki()}function cy(n){return Ci()}function ly(n){return xu()}function uy(n){return la()}function py(n){return na()}function hy(n){return xo()}function dy(n){return gc()}function fy(n){return Bn()}function my(n){return ea()}function gy(n){return et({})}function xy(n){return Ut()}function yy(n){return ra()}function _y(n){return Lu()}function vy(n){return Cu()}function by(n){return vt(BigInt(n))}function My(n){return vt(A.IsEqual(n,"true"))}function Sy(n){return vt(parseFloat(n))}function Ty(n){return vt(n)}function wy(n){return n[1]}function Ey(n){return vt(n)}function Ay(n){return A.IsEqual(n.length,3)?[n[0],n[1],...n[2]]:[n[0]]}function Iy(n){return n[1]}function Ry(n){return Du(n)}function Cy(n){return A.IsEqual(n.length,6)?mo(n[1],n[3],n[5]):mo(n[1],n[3],Bn())}function Py(n){return n.length>0}function Ly(n){return n.reduce((e,t)=>A.IsEqual(t.length,3)?[...e,[t[1]]]:[...e,[]],[])}function Dy(n){return A.IsEqual(n.length,6)?[n[1],n[3],n[5]]:[]}function Oy(n){return A.IsArray(n)&&A.IsEqual(n.length,3)?n[1]:n}function Ny(n){return A.IsEqual(n.length,2)?n[1]:[]}function q0(n,e){return e.reduce((t,i)=>{let r=i;return A.IsEqual(r.length,1)?Ec(t,r[0]):A.IsEqual(r.length,0)?Gi(t):bo()},n)}function j0(n,e){return A.IsEqual(e.length,3)?ku(n,e[0],e[1],e[2]):n}function gI(n,e){return A.IsArray(e)&&A.IsEqual(e.length,0)?n:Zu(n,e)}function Fy(n){let[e,t,i,r,s]=n;return gI(j0(e?Ac(q0(t,i)):q0(t,i),r),s)}function Yd(n,e){return A.IsEqual(e.length,3)?(()=>{let[t,i,r]=e,s=Yd(i,r);if(A.IsEqual(t,"&"))return _t(s)?yi([n,...s.allOf]):yi([n,s]);if(A.IsEqual(t,"|"))return ke(s)?dt([n,...s.anyOf]):dt([n,s]);bo()})():n}function Uy(n){let[e,t]=n;return Yd(e,t)}function ky(n){let[e,t]=n;return Yd(e,t)}function By(n){return q_(n[1])}function zy(n){return n[1]}function Gy(n){return ks(n[0],n[2])}function Hy(n){return A.IsEqual(n.length,4)?dc(n[1],n[3]):A.IsEqual(n.length,2)?dc(n[1],Bn()):bo()}function Vy(n){return`${n}`}function $y(n){return ai(n[3])?Hs:bn(n[3])?oa:Bs(n[3])?ur:ci(n[3])?ur:bo()}function Wy(n){return n.length>0}function qy(n){return n.length>0}function jy(n){let[e,t,i,r,s]=n;return{[t]:e&&i?Or(Pr(s)):e&&!i?Or(s):!e&&i?Pr(s):s}}function Xy(n){return ds(n)}function Ky(n){return n.reduce((e,t)=>A.HasPropertyKey(t,Hs)||A.HasPropertyKey(t,oa)||A.HasPropertyKey(t,ur)?[e[0],G.Assign(e[1],t)]:[G.Assign(e[0],t),e[1]],[{},{}])}function Yy(n){return Ky(n[1])}function Zy(n){let[e,t]=n,i=A.IsEqual(A.Keys(t).length,0)?{}:{patternProperties:t};return et(e,i)}function Jy(n){return A.IsEqual(n.length,5)?Or(Pr(n[4])):A.IsEqual(n.length,3)?n[2]:A.IsEqual(n.length,4)?A.IsEqual(n[2],"readonly")?Or(n[3]):Pr(n[3]):bo()}function Qy(n){if(!A.IsArray(n)||!A.IsEqual(n.length,3))return n;let[e,t,i]=n;return e&&i?Or(Pr(t)):e&&!i?Or(t):!e&&i?Pr(t):t}function e_(n){return A.IsEqual(n.length,2)?vo(n[1]):A.IsEqual(n.length,1)?n[0]:bo()}function t_(n){return ds(n)}function n_(n){return Mn(n[1])}function i_(n){return Or(Pr(n[4]))}function r_(n){return Or(n[3])}function s_(n){return Pr(n[3])}function o_(n){return n[2]}function a_(n){return A.IsEqual(n.length,2)?vo(n[1]):A.IsEqual(n.length,1)?n[0]:bo()}function c_(n){return ds(n)}function l_(n){return Cr(n[1],n[4])}function u_(n){return Rr(n[2],n[5])}function X0(n,e){return A.IsEqual(n,"remove")?j_(e):A.IsEqual(n,"add")?Or(e):e}function p_(n){return A.IsEqual(n.length,2)&&A.IsEqual(n[0],"-")?"remove":A.IsEqual(n.length,2)&&A.IsEqual(n[0],"+")||A.IsEqual(n.length,1)?"add":"none"}function K0(n,e){return A.IsEqual(n,"remove")?W_(e):A.IsEqual(n,"add")?Pr(e):e}function h_(n){return A.IsEqual(n.length,2)&&A.IsEqual(n[0],"-")?"remove":A.IsEqual(n.length,2)&&A.IsEqual(n[0],"+")||A.IsEqual(n.length,1)?"add":"none"}function d_(n){return A.IsEqual(n.length,2)?[n[1]]:[]}function f_(n){return A.IsArray(n[6])&&A.IsEqual(n[6].length,1)?Sc(xc(n[3]),n[5],n[6][0],X0(n[1],K0(n[8],n[10]))):Sc(xc(n[3]),n[5],ps(n[3]),X0(n[1],K0(n[8],n[10])))}function m_(n){return ps(n)}function g_(n){return BigInt(n)}function x_(n){return parseFloat(n)}function y_(n){return A.IsEqual(n,"true")}function __(n){return null}function v_(n){return{[n[0]]:n[2]}}function b_(n){return ds(n)}function xI(n){return n.reduce((e,t)=>G.Assign(e,t),{})}function M_(n){return xI(n[1])}function S_(n){return ds(n)}function T_(n){return n[1]}function w_(n){return gc()}function E_(n){return Ki()}function A_(n){return Ci()}function I_(n){return xo()}function R_(n){return Ut()}function C_(n){return vt(n)}function P_(n){return dt(n[1])}function L_(n){return n.length===3?[...n[0],...n[2]]:n.length===1?[...n[0]]:[]}function D_(n){return[n[0],...n[1]]}function O_(n){return n[1]}function N_(n){return ds(n)}function F_(n){return A.IsEqual(n.length,2)?n[1]:[]}function U_(n){let e=n[2],t=n[3],[i,r]=n[4],s=A.IsEqual(A.Keys(r).length,0)?{}:{patternProperties:r};return{[n[1]]:ks(e,Tc(t,i,s))}}function k_(n){let e=n[2],[t,i]=n[3],r=A.IsEqual(A.Keys(i).length,0)?{}:{patternProperties:i};return{[n[1]]:Tc(e,t,r)}}function B_(n){return{[n[1]]:ks(n[2],n[4])}}function z_(n){return{[n[1]]:n[3]}}function G_(n){return null}function H_(n){return ds(n)}function V_(n){return n[1]}function $_(n){let[e,t]=[n[0],n[1]];return K_(G.Assign(e,Ky(t)[0]))}function Ic(n){return Et(n.length,2)}function gt(n,e,t){return Ic(n)?e(n[0],n[1]):t()}function vI(n,e){return Et(e.indexOf(n),0)?[n,e.slice(n.length)]:[]}function on(n,e){for(let t=0;t<n.length;t++){let i=vI(n[t],e);if(Ic(i))return i}return[]}function Zd(n,e){return Array.from({length:e-n+1},(t,i)=>String.fromCharCode(n+i))}var Y_=[...Zd(97,122),...Zd(65,90)],Jd="0",Qd=Zd(49,57),pa=[Jd,...Qd],Z_=" ",ha=`
`;var $s="_",Ju=".",J_="$",Qu="-";var Q_="//",ev="/*",MI="*/";function tv(n){let e=n.indexOf(MI);return Et(e,-1)?"":n.slice(e+2)}function nv(n){let e=n.indexOf(ha);return Et(e,-1)?"":n.slice(e)}function SI(n){return n.replace(/^[ \t\r\f\v]+/,"")}function ep(n){let e=SI(n);return e.startsWith(ev)?ep(tv(e.slice(2))):e.startsWith(Q_)?ep(nv(e.slice(2))):e}function zn(n){let e=n.trimStart();return e.startsWith(ev)?zn(tv(e.slice(2))):e.startsWith(Q_)?zn(nv(e.slice(2))):e}function tp(n,e){return gt(on([n],e),(t,i)=>[t,i],()=>["",e])}function TI(n,e){return n.includes(e)}function da(n,e,t,i=""){return gt(on(n,t),(r,s)=>TI(e,r)?da(n,e,s,i):da(n,e,s,`${i}${r}`),()=>[i,t])}function wI(n){return on(Qd,n)}var EI=[...pa,$s];function AI(n){return da(EI,[$s],n)}function II(n){return gt(on([Jd],n),(e,t)=>[e,t],()=>gt(wI(n),(e,t)=>gt(AI(t),(i,r)=>[`${e}${i}`,r],()=>[]),()=>[]))}function np(n){return II(zn(n))}function RI(n){return tp(Qu,n)}function CI(n){return gt(RI(n),(e,t)=>gt(np(t),(i,r)=>[`${e}${i}`,r],()=>[]),()=>[])}function iv(n){return CI(zn(n))}function PI(n){return gt(iv(n),(e,t)=>gt(on(["n"],t),(i,r)=>[`${e}`,r],()=>[]),()=>[])}function ef(n){return PI(n)}function tf(n,e){return on([n],e)}function Z(n,e){return Et(n,"")?["",e]:n.startsWith(ha)?tf(n,ep(e)):n.startsWith(Z_)?tf(n,e):tf(n,zn(e))}var rv=[...Y_,$s,J_];function LI(n){return on(rv,n)}var DI=[...rv,...pa];function sv(n,e=""){return gt(on(DI,n),(t,i)=>sv(i,`${e}${t}`),()=>[e,n])}function OI(n){return gt(LI(n),(e,t)=>gt(sv(t),(i,r)=>[`${e}${i}`,r],()=>[]),()=>[])}function un(n){return OI(zn(n))}var NI=[...pa,$s];function FI(n){return Ic(on([Ju],n))}function ov(n){return gt(da(NI,[$s],n),(e,t)=>Et(e,"")?[]:[e,t],()=>[])}function UI(n){return gt(on([Ju],n),(e,t)=>gt(ov(t),(i,r)=>[`0${e}${i}`,r],()=>[]),()=>[])}function kI(n){return gt(np(n),(e,t)=>gt(on([Ju],t),(i,r)=>gt(ov(r),(s,o)=>[`${e}${i}${s}`,o],()=>[`${e}`,r]),()=>[`${e}`,t]),()=>[])}function BI(n){return FI(n)?UI(n):kI(n)}function av(n){return BI(zn(n))}function zI(n){return tp(Qu,n)}function GI(n){return gt(zI(n),(e,t)=>gt(av(t),(i,r)=>[`${e}${i}`,r],()=>[]),()=>[])}function ip(n){return GI(zn(n))}function HI(n){return Et(n,"")?[]:[n.slice(0,1),n.slice(1)]}function cv(n,e){return cu(n,(t,i)=>e.startsWith(t)?!0:cv(i,e),()=>!1)}function Ws(n,e,t=""){return gt(HI(e),(i,r)=>cv(n,e)?[t,e]:Ws(n,r,`${t}${i}`),()=>[])}function VI(n,e,t){return gt(on([n],t),(i,r)=>gt(Ws([e],r),(s,o)=>gt(on([e],o),(a,c)=>[`${s}`,c],()=>[]),()=>[]),()=>[])}function $I(n,e,t){return gt(on([n],t),(i,r)=>gt(Ws([ha,e],r),(s,o)=>gt(on([e],o),(a,c)=>[`${s}`,c],()=>[]),()=>[]),()=>[])}function lv(n,e,t,i){return t?VI(n,e,zn(i)):$I(n,e,zn(i))}function WI(n,e){return on(n,e)}function qI(n,e){return lv(n,n,!1,e)}function jI(n,e){return gt(WI(n,e),(t,i)=>qI(t,`${t}${i}`),()=>[])}function rp(n,e){return jI(n,zn(e))}function uv(n,e){return gt(Ws(n,e),(t,i)=>Et(t,"")?[]:[t,i],()=>[])}var y=(n,e,t=()=>[])=>n.length===2?e(n):t(),KI=n=>y(y(un(n),([e,t])=>y(Z("extends",t),([i,r])=>y(At(r),([s,o])=>y(Z("=",o),([a,c])=>y(At(c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[Z0(e),t]),YI=n=>y(y(un(n),([e,t])=>y(Z("extends",t),([i,r])=>y(At(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[J0(e),t]),ZI=n=>y(y(un(n),([e,t])=>y(Z("=",t),([i,r])=>y(At(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[Q0(e),t]),JI=n=>y(un(n),([e,t])=>[ey(e),t]),dv=n=>y(y(KI(n),([e,t])=>[e,t],()=>y(YI(n),([e,t])=>[e,t],()=>y(ZI(n),([e,t])=>[e,t],()=>y(JI(n),([e,t])=>[e,t],()=>[])))),([e,t])=>[e,t]),fv=(n,e=[])=>y(y(Z(",",n),([t,i])=>y(dv(i),([r,s])=>[[t,r],s])),([t,i])=>fv(i,[...e,t]),()=>[e,n]),QI=n=>y(y(y(dv(n),([e,t])=>y(fv(t),([i,r])=>y(y(Z(",",r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[ty(e),t]),sf=n=>y(y(Z("<",n),([e,t])=>y(QI(t),([i,r])=>y(Z(">",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[ny(e),t]),mv=(n,e=[])=>y(y(Z(",",n),([t,i])=>y(At(i),([r,s])=>[[t,r],s])),([t,i])=>mv(i,[...e,t]),()=>[e,n]),e1=n=>y(y(y(At(n),([e,t])=>y(mv(t),([i,r])=>y(y(Z(",",r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[iy(e),t]),t1=n=>y(y(Z("<",n),([e,t])=>y(e1(t),([i,r])=>y(Z(">",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[ry(e),t]),n1=n=>y(y(un(n),([e,t])=>y(t1(t),([i,r])=>[[e,i],r])),([e,t])=>[sy(e),t]),gv=n=>y(y(y(Z(";",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[oy(e),t]),xv=n=>y(Z("string",n),([e,t])=>[ay(e),t]),yv=n=>y(Z("number",n),([e,t])=>[cy(e),t]),i1=n=>y(Z("boolean",n),([e,t])=>[ly(e),t]),r1=n=>y(Z("undefined",n),([e,t])=>[uy(e),t]),s1=n=>y(Z("null",n),([e,t])=>[py(e),t]),_v=n=>y(Z("integer",n),([e,t])=>[hy(e),t]),o1=n=>y(Z("bigint",n),([e,t])=>[dy(e),t]),a1=n=>y(Z("unknown",n),([e,t])=>[fy(e),t]),c1=n=>y(Z("any",n),([e,t])=>[my(e),t]),l1=n=>y(Z("object",n),([e,t])=>[gy(e),t]),u1=n=>y(Z("never",n),([e,t])=>[xy(e),t]),vv=n=>y(Z("symbol",n),([e,t])=>[yy(e),t]),p1=n=>y(Z("void",n),([e,t])=>[_y(e),t]),h1=n=>y(Z("this",n),([e,t])=>[vy(e),t]),d1=n=>y(y(Z("${",n),([e,t])=>y(At(t),([i,r])=>y(Z("}",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[wy(e),t]),nf=n=>y(Ws(["${","`"],n),([e,t])=>[Ey(e),t]),bv=n=>y(y(y(nf(n),([e,t])=>y(d1(t),([i,r])=>y(bv(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y(y(nf(n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y(y(nf(n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>[]))),([e,t])=>[Ay(e),t]),of=n=>y(y(Z("`",n),([e,t])=>y(bv(t),([i,r])=>y(Z("`",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[Iy(e),t]),f1=n=>y(of(n),([e,t])=>[Ry(e),t]),m1=n=>y(y(y(Z("if",n),([e,t])=>y(At(t),([i,r])=>y(Z("then",r),([s,o])=>y(At(o),([a,c])=>y(Z("else",c),([l,u])=>y(At(u),([p,h])=>[[e,i,s,a,l,p],h])))))),([e,t])=>[e,t],()=>y(y(Z("if",n),([e,t])=>y(At(t),([i,r])=>y(Z("then",r),([s,o])=>y(At(o),([a,c])=>[[e,i,s,a],c])))),([e,t])=>[e,t],()=>[])),([e,t])=>[Cy(e),t]),g1=n=>y(ef(n),([e,t])=>[by(e),t]),x1=n=>y(y(Z("true",n),([e,t])=>[e,t],()=>y(Z("false",n),([e,t])=>[e,t],()=>[])),([e,t])=>[My(e),t]),y1=n=>y(ip(n),([e,t])=>[Sy(e),t]),_1=n=>y(rp(["'",'"'],n),([e,t])=>[Ty(e),t]),v1=n=>y(y(y(Z("keyof",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[Py(e),t]),Mv=(n,e=[])=>y(y(y(Z("[",n),([t,i])=>y(At(i),([r,s])=>y(Z("]",s),([o,a])=>[[t,r,o],a]))),([t,i])=>[t,i],()=>y(y(Z("[",n),([t,i])=>y(Z("]",i),([r,s])=>[[t,r],s])),([t,i])=>[t,i],()=>[])),([t,i])=>Mv(i,[...e,t]),()=>[e,n]),b1=n=>y(Mv(n),([e,t])=>[Ly(e),t]),M1=n=>y(y(y(Z("extends",n),([e,t])=>y(At(t),([i,r])=>y(Z("?",r),([s,o])=>y(At(o),([a,c])=>y(Z(":",c),([l,u])=>y(At(u),([p,h])=>[[e,i,s,a,l,p],h])))))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[Dy(e),t]),S1=n=>y(y(y(Z("(",n),([e,t])=>y(At(t),([i,r])=>y(Z(")",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y(xv(n),([e,t])=>[e,t],()=>y(yv(n),([e,t])=>[e,t],()=>y(i1(n),([e,t])=>[e,t],()=>y(r1(n),([e,t])=>[e,t],()=>y(s1(n),([e,t])=>[e,t],()=>y(_v(n),([e,t])=>[e,t],()=>y(o1(n),([e,t])=>[e,t],()=>y(a1(n),([e,t])=>[e,t],()=>y(c1(n),([e,t])=>[e,t],()=>y(l1(n),([e,t])=>[e,t],()=>y(u1(n),([e,t])=>[e,t],()=>y(vv(n),([e,t])=>[e,t],()=>y(p1(n),([e,t])=>[e,t],()=>y(h1(n),([e,t])=>[e,t],()=>y(g1(n),([e,t])=>[e,t],()=>y(x1(n),([e,t])=>[e,t],()=>y(y1(n),([e,t])=>[e,t],()=>y(_1(n),([e,t])=>[e,t],()=>y(f1(n),([e,t])=>[e,t],()=>y(m1(n),([e,t])=>[e,t],()=>y(O1(n),([e,t])=>[e,t],()=>y(U1(n),([e,t])=>[e,t],()=>y(V1(n),([e,t])=>[e,t],()=>y(H1(n),([e,t])=>[e,t],()=>y(j1(n),([e,t])=>[e,t],()=>y(n1(n),([e,t])=>[e,t],()=>y(X1(n),([e,t])=>[e,t],()=>[])))))))))))))))))))))))))))),([e,t])=>[Oy(e),t]),T1=n=>y(y(y(Z("with",n),([e,t])=>y(Bv(t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[Ny(e),t]),Sv=n=>y(y(v1(n),([e,t])=>y(S1(t),([i,r])=>y(b1(r),([s,o])=>y(M1(o),([a,c])=>y(T1(c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[Fy(e),t]),Tv=n=>y(y(y(Z("&",n),([e,t])=>y(Sv(t),([i,r])=>y(Tv(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[e,t]),wv=n=>y(y(Sv(n),([e,t])=>y(Tv(t),([i,r])=>[[e,i],r])),([e,t])=>[Uy(e),t]),Ev=n=>y(y(y(Z("|",n),([e,t])=>y(wv(t),([i,r])=>y(Ev(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[e,t]),sp=n=>y(y(wv(n),([e,t])=>y(Ev(t),([i,r])=>[[e,i],r])),([e,t])=>[ky(e),t]),w1=n=>y(y(Z("readonly",n),([e,t])=>y(sp(t),([i,r])=>[[e,i],r])),([e,t])=>[By(e),t]),E1=n=>y(y(Z("|",n),([e,t])=>y(sp(t),([i,r])=>[[e,i],r])),([e,t])=>[zy(e),t]),A1=n=>y(y(sf(n),([e,t])=>y(Z("=",t),([i,r])=>y(At(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[Gy(e),t]),I1=n=>y(y(y(Z("infer",n),([e,t])=>y(un(t),([i,r])=>y(Z("extends",r),([s,o])=>y(sp(o),([a,c])=>[[e,i,s,a],c])))),([e,t])=>[e,t],()=>y(y(Z("infer",n),([e,t])=>y(un(t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>[])),([e,t])=>[Hy(e),t]),At=n=>y(y(I1(n),([e,t])=>[e,t],()=>y(E1(n),([e,t])=>[e,t],()=>y(w1(n),([e,t])=>[e,t],()=>y(sp(n),([e,t])=>[e,t],()=>[])))),([e,t])=>[e,t]),R1=n=>y(ip(n),([e,t])=>[Vy(e),t]),C1=n=>y(un(n),([e,t])=>[e,t]),P1=n=>y(rp(["'",'"'],n),([e,t])=>[e,t]),L1=n=>y(y(Z("[",n),([e,t])=>y(un(t),([i,r])=>y(Z(":",r),([s,o])=>y(y(_v(o),([a,c])=>[a,c],()=>y(yv(o),([a,c])=>[a,c],()=>y(xv(o),([a,c])=>[a,c],()=>y(vv(o),([a,c])=>[a,c],()=>[])))),([a,c])=>y(Z("]",c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[$y(e),t]),Av=n=>y(y(R1(n),([e,t])=>[e,t],()=>y(C1(n),([e,t])=>[e,t],()=>y(P1(n),([e,t])=>[e,t],()=>y(L1(n),([e,t])=>[e,t],()=>[])))),([e,t])=>[e,t]),Iv=n=>y(y(y(Z("readonly",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[Wy(e),t]),Rv=n=>y(y(y(Z("?",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[qy(e),t]),Cv=n=>y(y(Iv(n),([e,t])=>y(Av(t),([i,r])=>y(Rv(r),([s,o])=>y(Z(":",o),([a,c])=>y(At(c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[jy(e),t]),op=n=>y(y(y(Z(",",n),([e,t])=>y(Z(`
`,t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(Z(";",n),([e,t])=>y(Z(`
`,t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(Z(",",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y(y(Z(";",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y(y(Z(`
`,n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>[]))))),([e,t])=>[e,t]),Pv=(n,e=[])=>y(y(op(n),([t,i])=>y(Cv(i),([r,s])=>[[t,r],s])),([t,i])=>Pv(i,[...e,t]),()=>[e,n]),D1=n=>y(y(y(Cv(n),([e,t])=>y(Pv(t),([i,r])=>y(y(op(r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[Xy(e),t]),af=n=>y(y(Z("{",n),([e,t])=>y(D1(t),([i,r])=>y(Z("}",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[Yy(e),t]),O1=n=>y(af(n),([e,t])=>[Zy(e),t]),N1=n=>y(y(y(un(n),([e,t])=>y(Z("?",t),([i,r])=>y(Z(":",r),([s,o])=>y(Z("readonly",o),([a,c])=>y(At(c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[e,t],()=>y(y(un(n),([e,t])=>y(Z(":",t),([i,r])=>y(Z("readonly",r),([s,o])=>y(At(o),([a,c])=>[[e,i,s,a],c])))),([e,t])=>[e,t],()=>y(y(un(n),([e,t])=>y(Z("?",t),([i,r])=>y(Z(":",r),([s,o])=>y(At(o),([a,c])=>[[e,i,s,a],c])))),([e,t])=>[e,t],()=>y(y(un(n),([e,t])=>y(Z(":",t),([i,r])=>y(At(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>[])))),([e,t])=>[Jy(e),t]),pv=n=>y(y(N1(n),([e,t])=>[e,t],()=>y(y(Iv(n),([e,t])=>y(At(t),([i,r])=>y(Rv(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>[])),([e,t])=>[Qy(e),t]),Lv=n=>y(y(y(Z("...",n),([e,t])=>y(pv(t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(pv(n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>[])),([e,t])=>[e_(e),t]),Dv=(n,e=[])=>y(y(Z(",",n),([t,i])=>y(Lv(i),([r,s])=>[[t,r],s])),([t,i])=>Dv(i,[...e,t]),()=>[e,n]),F1=n=>y(y(y(Lv(n),([e,t])=>y(Dv(t),([i,r])=>y(y(Z(",",r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[t_(e),t]),U1=n=>y(y(Z("[",n),([e,t])=>y(F1(t),([i,r])=>y(Z("]",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[n_(e),t]),k1=n=>y(y(un(n),([e,t])=>y(Z("?",t),([i,r])=>y(Z(":",r),([s,o])=>y(Z("readonly",o),([a,c])=>y(At(c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[i_(e),t]),B1=n=>y(y(un(n),([e,t])=>y(Z(":",t),([i,r])=>y(Z("readonly",r),([s,o])=>y(At(o),([a,c])=>[[e,i,s,a],c])))),([e,t])=>[r_(e),t]),z1=n=>y(y(un(n),([e,t])=>y(Z("?",t),([i,r])=>y(Z(":",r),([s,o])=>y(At(o),([a,c])=>[[e,i,s,a],c])))),([e,t])=>[s_(e),t]),G1=n=>y(y(un(n),([e,t])=>y(Z(":",t),([i,r])=>y(At(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[o_(e),t]),hv=n=>y(y(k1(n),([e,t])=>[e,t],()=>y(B1(n),([e,t])=>[e,t],()=>y(z1(n),([e,t])=>[e,t],()=>y(G1(n),([e,t])=>[e,t],()=>[])))),([e,t])=>[e,t]),Ov=n=>y(y(y(Z("...",n),([e,t])=>y(hv(t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(hv(n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>[])),([e,t])=>[a_(e),t]),Nv=(n,e=[])=>y(y(Z(",",n),([t,i])=>y(Ov(i),([r,s])=>[[t,r],s])),([t,i])=>Nv(i,[...e,t]),()=>[e,n]),Fv=n=>y(y(y(Ov(n),([e,t])=>y(Nv(t),([i,r])=>y(y(Z(",",r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[c_(e),t]),H1=n=>y(y(Z("(",n),([e,t])=>y(Fv(t),([i,r])=>y(Z(")",r),([s,o])=>y(Z("=>",o),([a,c])=>y(At(c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[l_(e),t]),V1=n=>y(y(Z("new",n),([e,t])=>y(Z("(",t),([i,r])=>y(Fv(r),([s,o])=>y(Z(")",o),([a,c])=>y(Z("=>",c),([l,u])=>y(At(u),([p,h])=>[[e,i,s,a,l,p],h])))))),([e,t])=>[u_(e),t]),$1=n=>y(y(y(Z("+",n),([e,t])=>y(Z("readonly",t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(Z("-",n),([e,t])=>y(Z("readonly",t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(Z("readonly",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])))),([e,t])=>[p_(e),t]),W1=n=>y(y(y(Z("+",n),([e,t])=>y(Z("?",t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(Z("-",n),([e,t])=>y(Z("?",t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(Z("?",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])))),([e,t])=>[h_(e),t]),q1=n=>y(y(y(Z("as",n),([e,t])=>y(At(t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[d_(e),t]),j1=n=>y(y(Z("{",n),([e,t])=>y($1(t),([i,r])=>y(Z("[",r),([s,o])=>y(un(o),([a,c])=>y(Z("in",c),([l,u])=>y(At(u),([p,h])=>y(q1(h),([d,f])=>y(Z("]",f),([_,g])=>y(W1(g),([x,T])=>y(Z(":",T),([v,b])=>y(At(b),([I,M])=>y(gv(M),([m,S])=>y(Z("}",S),([P,C])=>[[e,i,s,a,l,p,d,_,x,v,I,m,P],C]))))))))))))),([e,t])=>[f_(e),t]),X1=n=>y(un(n),([e,t])=>[m_(e),t]),K1=n=>y(ef(n),([e,t])=>[g_(e),t]),Y1=n=>y(ip(n),([e,t])=>[x_(e),t]),Z1=n=>y(y(Z("true",n),([e,t])=>[e,t],()=>y(Z("false",n),([e,t])=>[e,t],()=>[])),([e,t])=>[y_(e),t]),J1=n=>y(rp(['"',"'"],n),([e,t])=>[e,t]),Q1=n=>y(Z("null",n),([e,t])=>[__(e),t]),eR=n=>y(Z("undefined",n),([e,t])=>[void 0,t]),Uv=n=>y(y(Av(n),([e,t])=>y(Z(":",t),([i,r])=>y(cf(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[v_(e),t]),kv=(n,e=[])=>y(y(op(n),([t,i])=>y(Uv(i),([r,s])=>[[t,r],s])),([t,i])=>kv(i,[...e,t]),()=>[e,n]),tR=n=>y(y(y(Uv(n),([e,t])=>y(kv(t),([i,r])=>y(y(op(r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[b_(e),t]),Bv=n=>y(y(Z("{",n),([e,t])=>y(tR(t),([i,r])=>y(Z("}",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[M_(e),t]),zv=(n,e=[])=>y(y(Z(",",n),([t,i])=>y(cf(i),([r,s])=>[[t,r],s])),([t,i])=>zv(i,[...e,t]),()=>[e,n]),nR=n=>y(y(y(cf(n),([e,t])=>y(zv(t),([i,r])=>y(y(Z(",",r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[S_(e),t]),iR=n=>y(y(Z("[",n),([e,t])=>y(nR(t),([i,r])=>y(Z("]",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[T_(e),t]),cf=n=>y(y(K1(n),([e,t])=>[e,t],()=>y(Y1(n),([e,t])=>[e,t],()=>y(Z1(n),([e,t])=>[e,t],()=>y(J1(n),([e,t])=>[e,t],()=>y(Q1(n),([e,t])=>[e,t],()=>y(eR(n),([e,t])=>[e,t],()=>y(Bv(n),([e,t])=>[e,t],()=>y(iR(n),([e,t])=>[e,t],()=>[])))))))),([e,t])=>[e,t]),rR=n=>y(Z("-?(?:0|[1-9][0-9]*)n",n),([e,t])=>[w_(e),t]),sR=n=>y(Z(".*",n),([e,t])=>[E_(e),t]),oR=n=>y(Z("-?(?:0|[1-9][0-9]*)(?:\\.[0-9]+)?",n),([e,t])=>[A_(e),t]),aR=n=>y(Z("-?(?:0|[1-9][0-9]*)",n),([e,t])=>[I_(e),t]),cR=n=>y(Z("(?!)",n),([e,t])=>[R_(e),t]),lR=n=>y(uv(["-?(?:0|[1-9][0-9]*)n",".*","-?(?:0|[1-9][0-9]*)(?:\\.[0-9]+)?","-?(?:0|[1-9][0-9]*)","(?!)","(",")","$","|"],n),([e,t])=>[C_(e),t]),uR=n=>y(y(rR(n),([e,t])=>[e,t],()=>y(sR(n),([e,t])=>[e,t],()=>y(oR(n),([e,t])=>[e,t],()=>y(aR(n),([e,t])=>[e,t],()=>y(cR(n),([e,t])=>[e,t],()=>y(pR(n),([e,t])=>[e,t],()=>y(lR(n),([e,t])=>[e,t],()=>[]))))))),([e,t])=>[e,t]),pR=n=>y(y(Z("(",n),([e,t])=>y(lf(t),([i,r])=>y(Z(")",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[P_(e),t]),Gv=n=>y(y(y(rf(n),([e,t])=>y(Z("|",t),([i,r])=>y(Gv(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y(y(rf(n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[]))),([e,t])=>[L_(e),t]),rf=n=>y(y(uR(n),([e,t])=>y(lf(t),([i,r])=>[[e,i],r])),([e,t])=>[D_(e),t]),lf=n=>y(y(Gv(n),([e,t])=>[e,t],()=>y(rf(n),([e,t])=>[e,t],()=>[])),([e,t])=>[e,t]),f0=n=>y(y(Z("^",n),([e,t])=>y(lf(t),([i,r])=>y(Z("$",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[O_(e),t]),Hv=(n,e=[])=>y(y(Z(",",n),([t,i])=>y(At(i),([r,s])=>[[t,r],s])),([t,i])=>Hv(i,[...e,t]),()=>[e,n]),hR=n=>y(y(y(At(n),([e,t])=>y(Hv(t),([i,r])=>y(y(Z(",",r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[N_(e),t]),Vv=n=>y(y(y(Z("extends",n),([e,t])=>y(hR(t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[F_(e),t]),dR=n=>y(y(Z("interface",n),([e,t])=>y(un(t),([i,r])=>y(sf(r),([s,o])=>y(Vv(o),([a,c])=>y(af(c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[U_(e),t]),fR=n=>y(y(Z("interface",n),([e,t])=>y(un(t),([i,r])=>y(Vv(r),([s,o])=>y(af(o),([a,c])=>[[e,i,s,a],c])))),([e,t])=>[k_(e),t]),mR=n=>y(y(Z("type",n),([e,t])=>y(un(t),([i,r])=>y(sf(r),([s,o])=>y(Z("=",o),([a,c])=>y(At(c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[B_(e),t]),gR=n=>y(y(Z("type",n),([e,t])=>y(un(t),([i,r])=>y(Z("=",r),([s,o])=>y(At(o),([a,c])=>[[e,i,s,a],c])))),([e,t])=>[z_(e),t]),xR=n=>y(y(y(Z("export",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[G_(e),t]),$v=n=>y(y(y(Z(";",n),([e,t])=>y(Z(`
`,t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(Z(";",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y(y(Z(`
`,n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>[]))),([e,t])=>[e,t]),Wv=(n,e=[])=>y(y($v(n),([t,i])=>y(uf(i),([r,s])=>[[t,r],s])),([t,i])=>Wv(i,[...e,t]),()=>[e,n]),yR=n=>y(y(y(uf(n),([e,t])=>y(Wv(t),([i,r])=>y(y($v(r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[H_(e),t]),uf=n=>y(y(xR(n),([e,t])=>y(y(dR(t),([i,r])=>[i,r],()=>y(fR(t),([i,r])=>[i,r],()=>y(mR(t),([i,r])=>[i,r],()=>y(gR(t),([i,r])=>[i,r],()=>[])))),([i,r])=>y(gv(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[V_(e),t]),_R=n=>y(y(uf(n),([e,t])=>y(yR(t),([i,r])=>[[e,i],r])),([e,t])=>[$_(e),t]),qv=n=>y(y(_R(n),([e,t])=>[e,t],()=>y(A1(n),([e,t])=>[e,t],()=>y(At(n),([e,t])=>[e,t],()=>[]))),([e,t])=>[e,t]);function jv(n){let e=of(`\`${n}\``);return A.IsEqual(e.length,2)?e[0]:An()}function bR(n){return n.join("|")}function MR(n){return n.slice(1,n.length-1)}function SR(n,e,t){return qs(e,`${t}${n}`)}function TR(n,e){return qs(n,`${e}${c0}`)}function wR(n,e){return qs(n,`${e}${yu}`)}function ER(n,e){return qs(n,`${e}${vu}`)}function AR(n,e){return Rc(dt([vt("false"),vt("true")]),n,e)}function IR(n,e){return qs(n,`${e}${bu}`)}function RR(n,e,t){return qs(e,`${t}${MR(n)}`)}function CR(n,e,t){let i=Cc(n,{});return Rc(i,e,t)}function PR(n,e,t){let i=li(n);return Rc(i,e,t)}function Xv(n,e,t,i=[]){return A.ShiftLeft(n,(r,s)=>Xv(s,e,t,[...i,Rc(r,[],"")]),()=>qs(e,`${t}(${bR(i)})`))}function Rc(n,e,t){return Kn(n)?PR(n.enum,e,t):ai(n)?wR(e,t):Lt(n)?SR(n.const,e,t):Nr(n)?TR(e,t):Xi(n)?AR(e,t):bn(n)?ER(e,t):ci(n)?IR(e,t):cn(n)?RR(n.pattern,e,t):Yv(n)?CR(n.parameters[0],e,t):ke(n)?Xv(n.anyOf,e,t):$x}function qs(n,e){return A.ShiftLeft(n,(t,i)=>Rc(t,i,e),()=>e)}function LR(n){return`^${qs(n,"")}$`}function Kv(n){let e=LR(n);return Su(e)}function Cc(n,e){return ct(n)?G.Update(Kv(n),{},e):Du(n,e)}function Zv(n,e,t,i){let r=Pi(n,e,t);return Cc(r,i)}function Du(n,e={}){return Be("TemplateLiteral",[n],e)}function Yv(n){return En(n)&&A.HasPropertyKey(n,"action")&&A.IsEqual(n.action,"TemplateLiteral")}function Jv(n){return Cc(n,{})}function DR(n){let e=jv(n);return Jv(e)}function Qv(n,e={}){let t=A.IsString(n)?DR(n):Jv(n);return G.Update(t,{},e)}function cn(n){return Ne(n,"TemplateLiteral")}var tt={};Zo(tt,{ExtendsFalse:()=>at,ExtendsTrue:()=>Ie,ExtendsUnion:()=>pf,IsExtendsFalse:()=>OR,IsExtendsTrue:()=>tb,IsExtendsTrueLike:()=>Ur,IsExtendsUnion:()=>eb,Match:()=>pn});function pf(n){return G.Create({"~kind":"ExtendsUnion"},{inferred:n})}function eb(n){return A.IsObject(n)&&A.HasPropertyKey(n,"~kind")&&A.HasPropertyKey(n,"inferred")&&A.IsEqual(n["~kind"],"ExtendsUnion")&&A.IsObject(n.inferred)}function Ie(n){return G.Create({"~kind":"ExtendsTrue"},{inferred:n})}function tb(n){return A.IsObject(n)&&A.HasPropertyKey(n,"~kind")&&A.HasPropertyKey(n,"inferred")&&A.IsEqual(n["~kind"],"ExtendsTrue")&&A.IsObject(n.inferred)}function at(){return G.Create({"~kind":"ExtendsFalse"},{})}function OR(n){return A.IsObject(n)&&A.HasPropertyKey(n,"~kind")&&A.IsEqual(n["~kind"],"ExtendsFalse")}function Ur(n){return eb(n)||tb(n)}function pn(n,e,t){return Ur(n)?e(n.inferred):t()}function NR(n,e,t,i){return pn(St(n,t,i),r=>Ie(G.Assign(G.Assign(n,r),{[e]:t})),()=>at())}function FR(n,e){return Ie(n)}function UR(n,e,t,i,r){return pn(St(n,e,t),s=>pn(St(s,e,i),o=>Ie(o),()=>at()),()=>pn(St(n,e,r),s=>Ie(s),()=>at()))}function kR(n,e,t){let i=li(t);return St(n,e,i)}function nb(n,e,t){return A.ShiftLeft(t,(i,r)=>pn(St(n,e,i),s=>nb(s,e,r),()=>at()),()=>Ie(n))}function BR(n,e,t){let i=ii(t);return St(n,e,i)}function ib(n,e,t){return A.ShiftLeft(t,(i,r)=>pn(St(n,e,i),s=>Ie(s),()=>ib(n,e,r)),()=>at())}function Dt(n,e,t){return sn(t)?FR(n,e):an(t)?UR(n,e,t.if,t.then,t.else):Kn(t)?kR(n,e,t.enum):fn(t)?NR(n,t.name,e,t.extends):_t(t)?nb(n,e,t.allOf):cn(t)?BR(n,e,t.pattern):ke(t)?ib(n,e,t.anyOf):dn(t)?Ie(n):at()}function rb(n,e,t){return fn(t)?Dt(n,e,t):sn(t)?Ie(n):dn(t)?Ie(n):pf(n)}function zR(n,e){let t=go(n),i=go(e);return t&&i||!t&&i?!0:!(t&&!i)}function sb(n,e,t,i){return Qt(i)?zR(e,i)?St(n,t,i.items):at():Dt(n,e,i)}function ob(n,e,t){return Nr(t)?Ie(n):Dt(n,e,t)}function ab(n,e,t){return Xi(t)?Ie(n):Dt(n,e,t)}function GR(n,e,t,i,r){let s=fn(i)?e:i,o=fn(i)?i:e,a=kn(e),c=kn(i);return!a&&c?at():pn(St(n,s,o),l=>Pc(l,t,r),()=>at())}function HR(n,e,t,i){return A.ShiftLeft(i,(r,s)=>GR(n,e,t,r,s),()=>kn(e)?Ie(n):at())}function VR(n,e,t){return A.ShiftLeft(e,(i,r)=>HR(n,i,r,t),()=>Ie(n))}function Pc(n,e,t){return VR(n,e,t)}function ap(n,e,t){return Fr(t)?Ie(n):St(n,e,t)}function cb(n,e,t,i){return sn(i)?Ie(n):dn(i)?Ie(n):Ln(i)?pn(Pc(n,e,i.parameters),r=>ap(r,t,i.instanceType),()=>at()):at()}function lb(n,e,t,i,r){return pn(St(n,e,r),()=>St(n,t,r),()=>St(n,i,r))}function ub(n,e,t){let i=li(e);return St(n,i,t)}function pb(n,e,t,i){return sn(i)?Ie(n):dn(i)?Ie(n):Dn(i)?pn(Pc(n,e,i.parameters),r=>ap(r,t,i.returnType),()=>at()):at()}function hb(n,e,t){return ai(t)?Ie(n):bn(t)?Ie(n):Dt(n,e,t)}function db(n,e,t){let i=ln(e);return St(n,i,t)}function cp(n,e,t){return e===t?Ie(n):at()}function $R(n,e,t){return Lt(t)?cp(n,e,t.const):Nr(t)?Ie(n):Dt(n,vt(e),t)}function WR(n,e,t){return Lt(t)?cp(n,e,t.const):Xi(t)?Ie(n):Dt(n,vt(e),t)}function qR(n,e,t){return Lt(t)?cp(n,e,t.const):bn(t)?Ie(n):Dt(n,vt(e),t)}function jR(n,e,t){return Lt(t)?cp(n,e,t.const):ci(t)?Ie(n):Dt(n,vt(e),t)}function fb(n,e,t){return A.IsBigInt(e.const)?$R(n,e.const,t):A.IsBoolean(e.const)?WR(n,e.const,t):A.IsNumber(e.const)?qR(n,e.const,t):A.IsString(e.const)?jR(n,e.const,t):An()}function mb(n,e,t){return fn(t)?Dt(n,e,t):Ie(n)}function gb(n,e,t){return ia(t)?Ie(n):Dt(n,e,t)}function xb(n,e,t){return bn(t)?Ie(n):Dt(n,e,t)}function XR(n,e,t){return kn(e)?kn(t)?Ie(n):at():Ie(n)}function KR(n,e,t){return fn(t)&&lr(t.extends)?at():pn(St(n,e,t),i=>XR(i,e,t),()=>at())}function YR(n,e){return n.reduce((t,i)=>i in e?Ur(e[i])?{...t,...e[i].inferred}:An():An(),{})}function ZR(n,e,t){let i={};for(let o of A.Keys(t))i[o]=o in e?KR({},e[o],t[o]):kn(t[o])?fn(t[o])?Ie(G.Assign(n,{[t[o].name]:t[o].extends})):Ie(n):at();let r=A.Values(i).every(o=>Ur(o)),s=r?YR(A.Keys(i),i):{};return r?Ie(s):at()}function JR(n,e,t){let i=ZR(n,e,t);return Ur(i)?Ie(G.Assign(n,i.inferred)):at()}function QR(n,e,t){return JR(n,e,t)}function eC(n,e){return A.Keys(e).reduce((t,i)=>({...t,[i]:A.HasPropertyKey(n,i)?ke(t[i])?dt([...t[i].anyOf,e[i]]):dt([n[i],e[i]]):e[i]}),n)}function yb(n,e,t,i){return A.ShiftLeft(e,(r,s)=>pn(St({},n[r],t),o=>yb(n,s,t,eC(i,o)),()=>at()),()=>Ie(i))}function tC(n,e,t,i){let r=A.Keys(e);return yb(e,r,i,n)}function _b(n,e,t){return Zn(t)?tC(n,e,Zi(t),ui(t)):Ct(t)?QR(n,e,t.properties):Dt(n,et(e),t)}function nC(n,e){return A.IsEqual(A.Keys(e).length,0)?Ie(n):at()}function iC(n,e,t,i,r){return St(n,t,r)}function vb(n,e,t,i){return Zn(i)?iC(n,Ru(e),t,Ru(Zi(i)),ui(i)):Ct(i)?nC(n,i.properties):sn(i)?Ie(n):dn(i)?Ie(n):at()}function bb(n,e,t){return ci(t)?Ie(n):Dt(n,e,t)}function Mb(n,e,t){return Bs(t)?Ie(n):Dt(n,e,t)}function Sb(n,e,t){let i=ii(e);return St(n,i,t)}function hf(n,e){return G.Create({"~kind":"Inferrable"},{name:n,type:e},{})}function Lc(n){return A.IsObject(n)&&A.HasPropertyKey(n,"~kind")&&A.HasPropertyKey(n,"name")&&A.HasPropertyKey(n,"type")&&A.IsEqual(n["~kind"],"Inferrable")&&A.IsString(n.name)&&A.IsObject(n.type)}function df(n){return Vs(n)?fn(n.items)?Qt(n.items.extends)?hf(n.items.name,n.items.extends.items):dn(n.items.extends)?hf(n.items.name,n.items.extends):void 0:An():void 0}function lp(n){return fn(n)?hf(n.name,n.extends):void 0}function Tb(n,e){let t=[];for(let i of n){if(!Ur(St({},i,e)))return;t.push(i)}return t}function wb(n,e,t,i){let r=Tb(t,i);return A.IsArray(r)?Ie(G.Assign(n,{[e]:Mn(r)})):at()}function up(n,e,t,i){let r=Tb(t,i);return A.IsArray(r)?Ie(G.Assign(n,{[e]:dt(r)})):at()}function rC(n){return[...n].reverse()}function ff(n,e){return e?rC(n):n}function sC(n){let e=n.length>0?n[0]:void 0,t=En(e)?df(e):void 0;return En(t)}function oC(n,e,t,i,r,s){return pn(St(n,t,r),o=>Eb(o,e,i,s),()=>at())}function aC(n,e,t,i,r){let s=df(i);return Lc(s)?wb(n,s.name,ff(t,e),s.type):A.ShiftLeft(t,(o,a)=>oC(n,e,o,a,i,r),()=>at())}function cC(n,e,t,i){return A.ShiftLeft(i,(r,s)=>aC(n,e,t,r,s),()=>A.IsEqual(t.length,0)?Ie(n):at())}function Eb(n,e,t,i){return cC(n,e,t,i)}function lC(n,e,t){let i=js(n,Ft([],[]),t),r=sC(i);return Eb(n,r,ff(e,r),ff(i,r))}function uC(n,e,t){for(let i of e){let r=St(n,i,t);if(!Ur(r))return r;n=r.inferred}return Ie(n)}function pC(n,e,t){let i=lp(t);return Lc(i)?up(n,i.name,e,i.type):uC(n,e,t)}function Ab(n,e,t){let i=js(n,Ft([],[]),e);return Vt(t)?lC(n,i,t.items):Qt(t)?pC(n,i,t.items):Dt(n,Mn(i),t)}function Ib(n,e,t){return Fr(t)?Ie(n):ua(t)?Ie(n):Dt(n,e,t)}function Rb(n,e,t){return A.ShiftLeft(t,(i,r)=>pn(St(n,e,i),s=>Ie(s),()=>Rb(n,e,r)),()=>at())}function mf(n,e,t){return A.ShiftLeft(e,(i,r)=>pn(Rb(n,i,t),s=>mf(s,r,t),()=>at()),()=>Ie(n))}function Cb(n,e,t){let i=lp(t);return Lc(i)?up(n,i.name,e,i.type):ke(t)?mf(n,e,t.anyOf):mf(n,e,[t])}function Pb(n,e,t){return fn(t)?Dt(n,e,t):sn(t)?Ie(n):dn(t)?Ie(n):at()}function Lb(n,e,t){return Fr(t)?Ie(n):Dt(n,e,t)}function St(n,e,t){return sn(e)?rb(n,e,t):Qt(e)?sb(n,e,e.items,t):Nr(e)?ob(n,e,t):Xi(e)?ab(n,e,t):Ln(e)?cb(n,e.parameters,e.instanceType,t):an(e)?lb(n,e.if,e.then,e.else,t):Kn(e)?ub(n,e.enum,t):Dn(e)?pb(n,e.parameters,e.returnType,t):ai(e)?hb(n,e,t):_t(e)?db(n,e.allOf,t):Lt(e)?fb(n,e,t):lr(e)?mb(n,e,t):ia(e)?gb(n,e,t):bn(e)?xb(n,e,t):Ct(e)?_b(n,e.properties,t):Zn(e)?vb(n,Zi(e),ui(e),t):ci(e)?bb(n,e,t):Bs(e)?Mb(n,e,t):cn(e)?Sb(n,e.pattern,t):Vt(e)?Ab(n,e.items,t):ua(e)?Ib(n,e,t):ke(e)?Cb(n,e.anyOf,t):dn(e)?Pb(n,e,t):Fr(e)?Lb(n,e,t):at()}function hC(n,e){return ln([...n,et(e)])}function gf(n,e,t){return ct(n)?G.Update(hC(n,e),{},t):Tc(n,e,t)}function Db(n,e,t,i,r){let s=Pi(n,e,t),o=Dc(n,e,i);return gf(s,o,r)}function Tc(n,e,t={}){return Be("Interface",[n,e],t)}function fa(n){return En(n)&&A.HasPropertyKey(n,"action")&&A.IsEqual(n.action,"Interface")}function Ob(n,e,t={}){return gf(n,e,t)}function dC(n,e,t){return n.includes(t)?!0:Oc([...n,t],e,e[t])}function Nb(n,e,t){let i=hu(t);return Mo(n,e,i)}function Mo(n,e,t){return A.ShiftLeft(t,(i,r)=>Oc(n,e,i)?!0:Mo(n,e,r),()=>!1)}function Oc(n,e,t){return vn(t)?dC(n,e,t.$ref):Qt(t)?Oc(n,e,t.items):Ln(t)?Mo(n,e,[...t.parameters,t.instanceType]):Dn(t)?Mo(n,e,[...t.parameters,t.returnType]):fa(t)?Nb(n,e,t.parameters[1]):_t(t)?Mo(n,e,t.allOf):Ct(t)?Nb(n,e,t.properties):ke(t)?Mo(n,e,t.anyOf):Vt(t)?Mo(n,e,t.items):Zn(t)?Oc(n,e,ui(t)):!1}function Fb(n,e,t){return Oc(n,e,t)}function fC(n,e){return e.reduce((t,i)=>Fb([i],n,n[i])?[...t,i]:t,[])}function Ub(n){let e=pu(n);return fC(n,e)}function mC(n,e,t){return t.includes(e)?t:e in n?Nc(n,n[e],[...t,e]):An()}function kb(n,e,t){let i=hu(e);return ma(n,i,t)}function ma(n,e,t){return e.reduce((i,r)=>Nc(n,r,i),t)}function Nc(n,e,t){return vn(e)?mC(n,e.$ref,t):Qt(e)?Nc(n,e.items,t):Ln(e)?ma(n,[...e.parameters,e.instanceType],t):Dn(e)?ma(n,[...e.parameters,e.returnType],t):fa(e)?kb(n,e.parameters[1],t):_t(e)?ma(n,e.allOf,t):Ct(e)?kb(n,e.properties,t):ke(e)?ma(n,e.anyOf,t):Vt(e)?ma(n,e.items,t):Zn(e)?Nc(n,ui(e),t):t}function Bb(n,e,t){return Nc(n,t,[e])}function gC(n){return ea()}function xC(n){return A.Keys(n).reduce((e,t)=>({...e,[t]:So(n[t])}),{})}function Fc(n){return n.reduce((e,t)=>[...e,So(t)],[])}function So(n){return vn(n)?gC(n.$ref):Qt(n)?Gi(So(n.items),lu(n)):Ln(n)?Rr(Fc(n.parameters),So(n.instanceType)):Dn(n)?Cr(Fc(n.parameters),So(n.returnType)):_t(n)?yi(Fc(n.allOf)):Ct(n)?et(xC(n.properties)):Zn(n)?Iu(ca(n),So(ui(n))):ke(n)?dt(Fc(n.anyOf)):Vt(n)?Mn(Fc(n.items)):n}function yC(n,e){return e in n?So(n[e]):Bn()}function zb(n){return yC(n.$defs,n.$ref)}function _C(n,e,t){let i=Pi(n,Ft([],[]),e),r=Dc({},Ft([],[]),t);return ln([...i,et(r)])}function vC(n,e){return A.Keys(n).filter(i=>e.includes(i)).reduce((i,r)=>{let s=n[r],o=fa(s)?_C(n,s.parameters[0],s.parameters[1]):s;return{...i,[r]:o}},{})}function Gb(n,e,t){let i=Bb(n,e,t),r=vC(n,i);return Lr(r,e)}function Hb(n,e){return e in n?vn(n[e])?Hb(n,n[e].$ref):n[e]:Ut()}function kr(n,e){return Hb(n,e)}function Vb(n){return Xn(n)?zb(n):du(n)?Bn():n}function Yn(n,e,t){let i=Vb(e),r=Vb(t);return St(n,i,r)}var _c=0,pp=1,vc=2,wu=3;function bc(n,e){let t=[Yn({},n,e),Yn({},e,n)];return tt.IsExtendsTrueLike(t[0])&&tt.IsExtendsTrueLike(t[1])?_c:tt.IsExtendsTrueLike(t[0])&&tt.IsExtendsFalse(t[1])?vc:tt.IsExtendsFalse(t[0])&&tt.IsExtendsTrueLike(t[1])?wu:pp}function xf(n,e,t=[],i=e){return A.ShiftLeft(e,(r,s)=>{let o=bc(n,r);return A.IsEqual(o,vc)||A.IsEqual(o,_c)?i:A.IsEqual(o,pp)?xf(n,s,[...t,r],i):xf(n,s,t,i)},()=>[...t,n])}function bC(n,e,t){let i=Yi(n);return sn(i)?[i]:dn(i)?[i]:lr(i)?hp(e,t):Ct(i)?hp(e,[...t,i]):hp(e,xf(i,t))}function hp(n,e=[]){return A.ShiftLeft(n,(t,i)=>bC(t,i,e),()=>e)}function Xd(n){let e=hp(n);return aa(e)}function yf(n,e){return G.Update(Yi(n),{},e)}function $b(n,e,t,i){let r=pe(n,e,t);return yf(r,i)}function Uc(n,e=[]){return Us(n)&&A.IsEqual(n.action,"Conditional")?vn(n.parameters[0])?Uc(n.parameters[2],Uc(n.parameters[3],[...e,n.parameters[0].$ref])):Uc(n.parameters[2],Uc(n.parameters[3],e)):Us(n)&&A.IsEqual(n.action,"Mapped")&&Us(n.parameters[1])&&A.IsEqual(n.parameters[1].action,"KeyOf")&&vn(n.parameters[1].parameters[0])?[...e,n.parameters[1].parameters[0].$ref]:e}function MC(n,e){return n.reduce((t,i)=>[...t,e.includes(i.name)],[])}function jb(n,e,t=[]){return A.ShiftLeft(n,(i,r)=>A.ShiftLeft(e,(s,o)=>jb(r,o,[...t,[s,i]]),()=>t),()=>t)}function SC(n){return cn(n)?ii(n.pattern):Kn(n)?li(n.enum):n}function TC(n){let e=SC(n);return ke(e)?[...e.anyOf]:[e]}function wC(n,e){return n.reduce((t,i)=>[...t,[...i,e]],[])}function Wb(n,e){return e.reduce((t,i)=>[...t,...wC(n,i)],[])}function qb(n){return n.reduce((e,t)=>A.IsEqual(t[0],!0)?Wb(e,TC(t[1])):Wb(e,[t[1]]),[[]])}function Xb(n,e,t){let i=Uc(t),r=MC(n,i),s=jb(e,r);return Us(t)&&A.IsEqual(t.action,"Conditional")||Us(t)&&A.IsEqual(t.action,"Mapped")?qb(s):[e]}function EC(){return["(not-resolvable)",Ut()]}function AC(){return["(not-generic)",Ut()]}function IC(n,e,t){return[n,ks(e,t)]}function RC(n,e,t){return e in n?Kb(n,e,n[e],t):EC()}function Kb(n,e,t,i){return Qo(t)?IC(e,t.parameters,t.expression):vn(t)?RC(n,t.$ref,i):AC()}function Yb(n,e,t){return Kb(n,"(anonymous)",e,t)}function CC(n,e,t){if(fn(e)||fs(e)||tt.IsExtendsTrueLike(Yn({},e,t)))return;let i={parameter:n,expect:t,actual:e};throw new Error(`Argument for parameter ${n} does not satisfy constraint`,{cause:i})}function Zb(n,e,t,i,r){let s=pe(n,e,r);return CC(t,s,i),G.Assign(n,{[t]:s})}function PC(n,e,t,i,r){let s=pe(n,Ft(e.callstack,[]),t.extends),o=pe(n,Ft(e.callstack,[]),t.equals);return A.ShiftLeft(r,(a,c)=>_f(Zb(n,e,t.name,s,a),e,i,c),()=>_f(Zb(n,e,t.name,s,o),e,i,[]))}function _f(n,e,t,i){return A.ShiftLeft(t,(r,s)=>PC(n,e,r,s,i),()=>n)}function Jb(n,e,t,i){return _f(n,e,t,i)}var vf=0,bf=0;function LC(){if(!A.IsLessThan(bf,cr.Get().maxInstantiationCount))throw Error("Type instantiation is excessively deep and possibly infinite")}function DC(){LC(),bf++,vf++}function OC(){vf--,A.IsEqual(vf,0)&&(bf=0)}function NC(n){return A.IsGreaterThan(n.callstack.length,0)?n.callstack[n.callstack.length-1]:""}function FC(n,e){return A.IsEqual(NC(n),e)}function UC(n,e){return fs(n)&&vn(n.target)&&A.IsEqual(e,n.target.$ref)}function Qb(n,e,t,i,r,s){DC();try{let o=Jb(n,e,i,s),a=pe(o,Ft([...e.callstack,t.$ref],e.visited),r),c=fs(a)?Pi(o,Ft([],[]),a.arguments):[];return UC(a,t.$ref)?Qb(n,Ft([],[]),t,i,r,c):pe(o,Ft([],[]),a)}finally{OC()}}function kC(n,e,t,i,r,s){return s.reduce((o,a)=>{let c=Qb(n,e,t,i,r,a);return[...o,c]},[])}function BC(n,e,t,i,r,s){let o=Xb(i,s,r),a=kC(n,e,t,i,r,o);return A.IsEqual(a.length,1)?a[0]:vi(a)}function dp(n,e,t,i){let r=Pi(n,e,i),s=Yb(n,t,i),o=s[0],a=s[1];return Qo(a)?FC(e,o)?wc(ps(o),r):BC(n,e,ps(o),a.parameters,a.expression,r):wc(t,r)}function wc(n,e){return G.Create({"~kind":"Call"},{type:"call",target:n,arguments:e},{})}function eM(n,e){return dp({},Ft([],[]),n,e)}function fs(n){return Ne(n,"Call")}function zC(n){return G.Discard(n,["~immutable"])}function tM(n,e){return G.Update(zC(n),{},e)}function nM(n,e,t,i){let r=pe(n,e,t);return tM(r,i)}function iM(n,e){return n(e)}function rM(n,e){return A.IsString(e)?vt(iM(n,e)):vt(e)}function sM(n,e){let t=ii(e);return ms(n,t)}function oM(n,e){let t=e.map(i=>ms(n,i));return dt(t)}function ms(n,e){return Lt(e)?rM(n,e.const):cn(e)?sM(n,e.pattern):ke(e)?oM(n,e.anyOf):e}function Ou(n,e={}){return Be("Capitalize",[n],e)}function aM(n,e={}){return Mf(n,e)}function Nu(n,e={}){return Be("Lowercase",[n],e)}function cM(n,e={}){return Sf(n,e)}function Fu(n,e={}){return Be("Uncapitalize",[n],e)}function lM(n,e={}){return Tf(n,e)}function Uu(n,e={}){return Be("Uppercase",[n],e)}function uM(n,e={}){return wf(n,e)}var GC=n=>n[0].toUpperCase()+n.slice(1),HC=n=>n.toLowerCase(),VC=n=>n[0].toLowerCase()+n.slice(1),$C=n=>n.toUpperCase();function Mf(n,e){return ct([n])?G.Update(ms(GC,n),{},e):Ou(n,e)}function Sf(n,e){return ct([n])?G.Update(ms(HC,n),{},e):Nu(n,e)}function Tf(n,e){return ct([n])?G.Update(ms(VC,n),{},e):Fu(n,e)}function wf(n,e){return ct([n])?G.Update(ms($C,n),{},e):Uu(n,e)}function pM(n,e,t,i){let r=pe(n,e,t);return Mf(r,i)}function hM(n,e,t,i){let r=pe(n,e,t);return Sf(r,i)}function dM(n,e,t,i){let r=pe(n,e,t);return Tf(r,i)}function fM(n,e,t,i){let r=pe(n,e,t);return wf(r,i)}function ku(n,e,t,i,r={}){return Be("Conditional",[n,e,t,i],r)}function mM(n,e,t,i,r={}){return Ef({},Ft([],[]),n,e,t,i,r)}function WC(n,e,t,i,r,s){let o=Yn(n,t,i);return tt.IsExtendsUnion(o)?dt([pe(o.inferred,e,r),pe(n,e,s)]):tt.IsExtendsTrue(o)?pe(o.inferred,e,r):pe(n,e,s)}function Ef(n,e,t,i,r,s,o){return ct([t,i])?G.Update(WC(n,e,t,i,r,s),{},o):ku(t,i,r,s,o)}function gM(n,e,t,i,r,s,o){let a=pe(n,e,t),c=pe(n,e,i);return Ef(n,e,a,c,r,s,o)}function Bu(n,e={}){return Be("ConstructorParameters",[n],e)}function xM(n,e={}){return Af(n,e)}function qC(n){let e=Ln(n)?n.parameters:[],t=js({},Ft([],[]),e);return Mn(t)}function Af(n,e){return ct([n])?G.Update(qC(n),{},e):Bu(n,e)}function yM(n,e,t,i){let r=pe(n,e,t);return Af(r,i)}function zu(n,e,t={}){return Be("Exclude",[n,e],t)}function _M(n,e,t={}){return kc(n,e,t)}function kc(n,e,t){return ct([n,e])?G.Update(Eu(n,e),{},t):zu(n,e,t)}function vM(n,e,t,i,r){let s=pe(n,e,t),o=pe(n,e,i);return kc(s,o,r)}function Gu(n,e,t={}){return Be("Extract",[n,e],t)}function bM(n,e,t={}){return If(n,e,t)}function jC(n,e){let t=Yn({},n,e);return tt.IsExtendsTrueLike(t)?[n]:[]}function MM(n,e,t=[]){return A.ShiftLeft(n,(i,r)=>MM(r,e,[...t,...jC(i,e)]),()=>t)}function SM(n,e){let t=Yi(n),i=ke(t)?t.anyOf:[t],r=MM(i,e);return vi(r)}function If(n,e,t){return ct([n,e])?G.Update(SM(n,e),{},t):Gu(n,e,t)}function TM(n,e,t,i,r){let s=pe(n,e,t),o=pe(n,e,i);return If(s,o,r)}function XC(n){return n.reduce((e,t)=>_u(t)?[...e,vt(t)]:e,[])}function ga(n){let e=XC(n);return dt(e)}function Ec(n,e,t={}){return Be("Index",[n,e],t)}function wM(n,e,t={}){let i=A.IsArray(e)?ga(e):e;return Rf(n,i,t)}function EM(n,e){let t=kr(n,e);return Hi(t)}function AM(n,e,t){let i=pr(n,e,t);return Hi(i)}function KC(n,e){let t=A.Keys(n).filter(u=>!A.HasPropertyKey(e,u)),i=A.Keys(e).filter(u=>!A.HasPropertyKey(n,u)),r=A.Keys(n).filter(u=>A.HasPropertyKey(e,u)),s=t.reduce((u,p)=>({...u,[p]:n[p]}),{}),o=i.reduce((u,p)=>({...u,[p]:e[p]}),{}),a=r.reduce((u,p)=>({...u,[p]:Tu(n[p],e[p])}),{}),c=G.Assign(s,o);return G.Assign(c,a)}function IM(n){return n.reduce((e,t)=>KC(e,Hi(t)),{})}function RM(n){let e=w0(Mn(n));return Hi(e)}function YC(n,e){return A.Keys(n).filter(r=>r in e).reduce((r,s)=>({...r,[s]:I0(n[s],e[s])}),{})}function CM(n,e){return A.ShiftLeft(n,(t,i)=>CM(i,YC(e,Hi(t))),()=>e)}function PM(n){return A.ShiftLeft(n,(e,t)=>CM(t,Hi(e)),()=>An())}function Hi(n){return Xn(n)?EM(n.$defs,n.$ref):an(n)?AM(n.if,n.then,n.else):_t(n)?IM(n.allOf):ke(n)?PM(n.anyOf):Vt(n)?RM(n.items):Ct(n)?n.properties:{}}function xa(n){let e=Hi(n);return et(e)}var ZC=new RegExp("^(?:0|[1-9][0-9]*)$");function ya(n){let e=`${n}`;return ZC.test(e)?parseInt(e):n}function JC(n){return vt(ya(n))}function LM(n){return n.map(e=>DM(e))}function DM(n){return _t(n)?yi(LM(n.allOf)):ke(n)?dt(LM(n.anyOf)):Lt(n)?JC(n.const):n}function OM(n,e){let t=DM(e),i=Yn({},t,Ci());return tt.IsExtendsTrueLike(i)?n:Lt(e)&&A.IsEqual(e.const,"length")?Ci():Ut()}function NM(n,e){let t=kr(n,e);return Li(t)}function FM(n,e,t){let i=pr(n,e,t);return Li(i)}function UM(n){let e=li(n);return Li(e)}function kM(n){let e=ln(n);return Li(e)}function BM(n){return[`${n}`]}function zM(n){let e=ii(n);return Li(e)}function GM(n){return n.reduce((e,t)=>[...e,...Li(t)],[])}function Li(n){return Xn(n)?NM(n.$defs,n.$ref):an(n)?FM(n.if,n.then,n.else):Kn(n)?UM(n.enum):_t(n)?kM(n.allOf):Lt(n)?BM(n.const):cn(n)?zM(n.pattern):ke(n)?GM(n.anyOf):[]}function _a(n){return Li(n)}function Bc(n,e){return e.map(t=>zc(n,t))}function zc(n,e){return Qt(e)?Gi(zc(n,e.items)):Ln(e)?Rr(Bc(n,e.parameters),zc(n,e.instanceType)):Dn(e)?Cr(Bc(n,e.parameters),zc(n,e.returnType)):Vt(e)?Mn(Bc(n,e.items)):ke(e)?dt(Bc(n,e.anyOf)):_t(e)?yi(Bc(n,e.allOf)):Pu(e)?et(n):e}function HM(n,e){return zc(n,e)}function QC(n,e){let t=e in n?n[e]:Ut();return HM(n,t)}function VM(n,e){return e.reduce((t,i)=>[...t,QC(n,i)],[])}function eP(n,e){let t=_a(e),i=VM(n,t);return vi(i)}var tP=new RegExp(Hs);function nP(n){return n.filter(t=>tP.test(t))}function iP(n){let e=pu(n),t=nP(e),i=VM(n,t);return vi(i)}function $M(n,e){return bn(e)?iP(n):eP(n,e)}function rP(n){return vt(ya(n))}function WM(n){return n.map(e=>Cf(e))}function Cf(n){return _t(n)?yi(WM(n.allOf)):ke(n)?dt(WM(n.anyOf)):Lt(n)?rP(n.const):n}function sP(n,e){return n.reduceRight((t,i,r)=>{let s=Yn({},vt(r),e);return tt.IsExtendsTrueLike(s)?[i,...t]:t},[])}function oP(n,e){let t=Cf(e),i=sP(n,t);return zs(i)}function aP(n){return zs(n)}function qM(n,e){return Lt(e)&&A.IsEqual(e.const,"length")?vt(n.length):bn(e)||ai(e)?aP(n):oP(n,e)}function jM(n,e){return Qt(n)?OM(n.items,e):Ct(n)?$M(n.properties,e):Vt(n)?qM(n.items,e):Ut()}function cP(n){return Xn(n)||an(n)||_t(n)||ke(n)?xa(n):n}function Rf(n,e,t){return ct([n,e])?G.Update(jM(cP(n),e),{},t):Ec(n,e,t)}function XM(n,e,t,i,r){let s=pe(n,e,t),o=pe(n,e,i);return Rf(s,o,r)}function Hu(n,e={}){return Be("InstanceType",[n],e)}function KM(n,e={}){return Pf(n,e)}function lP(n){return Ln(n)?n.instanceType:Ut()}function Pf(n,e){return ct([n])?G.Update(lP(n),{},e):Hu(n,e)}function YM(n,e,t,i={}){let r=pe(n,e,t);return Pf(r,i)}function Ac(n,e={}){return Be("KeyOf",[n],e)}function ZM(n,e={}){return Lf(n,e)}function JM(){return dt([Ci(),Ki(),ra()])}function QM(n){return Ci()}function uP(n){return n.reduce((t,i)=>_u(i)?[...t,vt(ya(i))]:An(),[])}function eS(n){let e=A.Keys(n),t=uP(e);return zs(t)}function tS(n){return ca(n)}function nS(n){let e=n.map((t,i)=>vt(i));return zs(e)}function iS(n){return sn(n)?JM():Qt(n)?QM(n.items):Ct(n)?eS(n.properties):Zn(n)?tS(n):Vt(n)?nS(n.items):Ut()}function pP(n){return Xn(n)||an(n)||_t(n)||ke(n)?xa(n):n}function Lf(n,e){return ct([n])?G.Update(iS(pP(n)),{},e):Ac(n,e)}function rS(n,e,t,i){let r=pe(n,e,t);return Lf(r,i)}function Sc(n,e,t,i,r={}){return Be("Mapped",[n,e,t,i],r)}function sS(n,e,t,i,r={}){return Df({},Ft([],[]),n,e,t,i,r)}function hP(n){let e=ii(n);return fp(e)}function dP(n){return n.reduce((e,t)=>[...e,...fp(t)],[])}function fP(n){let e=li(n);return fp(e)}function mP(n){return A.IsNumber(n)?[vt(`${n}`)]:[vt(n)]}function fp(n){return Kn(n)?fP(n.enum):Lt(n)?mP(n.const):cn(n)?hP(n.pattern):ke(n)?dP(n.anyOf):[n]}function oS(n){return fp(n)}function gP(n){return cn(n)?ii(n.pattern):n}function xP(n,e,t,i,r,s){let o=G.Assign(n,{[t.name]:i}),a=pe(o,e,r),c=gP(a),l=pe(o,e,s);return u0(c)||p0(c)?{[c.const]:l}:{}}function yP(n,e,t,i,r,s){return i.reduce((o,a)=>[...o,xP(n,e,t,a,r,s)],[])}function _P(n){return n.reduce((e,t)=>[...e,et(t)],[])}function aS(n,e,t,i,r,s){let o=oS(i),a=yP(n,e,t,o,r,s),c=_P(a);return ln(c)}function Df(n,e,t,i,r,s,o){return ct([i])?G.Update(aS(n,e,t,i,r,s),{},o):Sc(t,i,r,s,o)}function cS(n,e,t,i,r,s,o){let a=pe(n,e,i);return Df(n,e,t,a,r,s,o)}function vP(n,e,t){let i=G.Assign(n,e);return A.Keys(e).filter(s=>t.includes(s)).reduce((s,o)=>({...s,[o]:Gb(i,o,e[o])}),{})}function bP(n,e,t){let i=G.Assign(n,e);return A.Keys(e).filter(s=>!t.includes(s)).reduce((s,o)=>({...s,[o]:pe(i,Ft([],[]),e[o])}),{})}function MP(n,e,t){let i=Ub(e),r=vP(n,e,i),s=bP(n,e,i),o={...r,...s};return G.Update(o,{},t)}function mp(n,e,t,i){return MP(n,t,i)}function Vu(n,e={}){return Be("NonNullable",[n],e)}function lS(n,e={}){return Of(n,e)}function SP(n){let e=dt([na(),la()]);return kc(n,e,{})}function Of(n,e){return ct([n])?G.Update(SP(n),{},e):Vu(n,e)}function uS(n,e,t,i){let r=pe(n,e,t);return Of(r,i)}function $u(n,e,t={}){return Be("Omit",[n,e],t)}function pS(n,e,t={}){let i=A.IsArray(e)?ga(e):e;return Nf(n,i,t)}function gp(n){let e=xa(n);return Ct(e)?e.properties:An()}function TP(n,e){return A.Keys(n).reduce((i,r)=>e.includes(r)?i:{...i,[r]:n[r]},{})}function hS(n,e){let t=gp(n),i=_a(e),r=TP(t,i);return et(r)}function Nf(n,e,t){return ct([n,e])?G.Update(hS(n,e),{},t):$u(n,e,t)}function dS(n,e,t,i,r){let s=pe(n,e,t),o=pe(n,e,i);return Nf(s,o,r)}function Wu(n,e={}){return Be("Parameters",[n],e)}function fS(n,e={}){return Ff(n,e)}function wP(n){let e=Dn(n)?n.parameters:[],t=js({},Ft([],[]),e);return Mn(t)}function Ff(n,e){return ct([n])?G.Update(wP(n),{},e):Wu(n,e)}function mS(n,e,t,i){let r=pe(n,e,t);return Ff(r,i)}function qu(n,e={}){return Be("Partial",[n],e)}function gS(n,e={}){return Uf(n,e)}function xS(n,e){let t=kr(n,e),i=Br(t);return Lr(G.Assign(n,{[e]:i}),e)}function yS(n,e,t){let i=pr(n,e,t);return Br(i)}function _S(n){let e=ln(n);return Br(e)}function vS(n){let e=n.map(t=>Br(t));return dt(e)}function bS(n){let e=A.Keys(n).reduce((i,r)=>({...i,[r]:uu(n[r])}),{});return et(e)}function Br(n){return Xn(n)?xS(n.$defs,n.$ref):an(n)?yS(n.if,n.then,n.else):_t(n)?_S(n.allOf):ke(n)?vS(n.anyOf):Ct(n)?bS(n.properties):et({})}function Uf(n,e){return ct([n])?G.Update(Br(n),{},e):qu(n,e)}function MS(n,e,t,i){let r=pe(n,e,t);return Uf(r,i)}function ju(n,e,t={}){return Be("Pick",[n,e],t)}function SS(n,e,t={}){let i=A.IsArray(e)?ga(e):e;return kf(n,i,t)}function EP(n,e){return A.Keys(n).reduce((i,r)=>e.includes(r)?G.Assign(i,{[r]:n[r]}):i,{})}function TS(n,e){let t=gp(n),i=_a(e),r=EP(t,i);return et(r)}function kf(n,e,t){return ct([n,e])?G.Update(TS(n,e),{},t):ju(n,e,t)}function wS(n,e,t,i,r){let s=pe(n,e,t),o=pe(n,e,i);return kf(s,o,r)}function Xu(n,e={}){return Be("ReadonlyObject",[n],e)}function Bf(n,e={}){return zf(n,e)}var ES=Bf;function AS(n){return ta(Gi(n))}function IS(n,e){let t=kr(n,e),i=zr(t);return Lr(G.Assign(n,{[e]:i}),e)}function RS(n,e,t){let i=pr(n,e,t);return zr(i)}function CS(n){let e=ln(n);return zr(e)}function PS(n){let e=A.Keys(n).reduce((i,r)=>({...i,[r]:gu(n[r])}),{});return et(e)}function LS(n){return ta(Mn(n))}function DS(n){let e=n.map(t=>zr(t));return dt(e)}function zr(n){return Qt(n)?AS(n.items):Xn(n)?IS(n.$defs,n.$ref):an(n)?RS(n.if,n.then,n.else):_t(n)?CS(n.allOf):Ct(n)?PS(n.properties):Vt(n)?LS(n.items):ke(n)?DS(n.anyOf):n}function zf(n,e){return ct([n])?G.Update(zr(n),{},e):Xu(n)}function OS(n,e,t,i){let r=pe(n,e,t);return zf(r,i)}function NS(n,e,t,i){return e.visited.includes(i)?t:i in n?pe(n,Ft(e.callstack,[...e.visited,i]),n[i]):t}function FS(n,e){let t=kr(n,e),i=Gr(t);return Lr(G.Assign(n,{[e]:i}),e)}function US(n,e,t){let i=pr(n,e,t);return Gr(i)}function kS(n){let e=ln(n);return Gr(e)}function BS(n){let e=n.map(t=>Gr(t));return dt(e)}function W_(n,e={}){return Be("RemoveOptional",[n],e)}function zS(n,e={}){return _o(n,e)}function GS(n){let e=A.Keys(n).reduce((i,r)=>({...i,[r]:zS(n[r])}),{});return et(e)}function Gr(n){return Xn(n)?FS(n.$defs,n.$ref):an(n)?US(n.if,n.then,n.else):_t(n)?kS(n.allOf):ke(n)?BS(n.anyOf):Ct(n)?GS(n.properties):et({})}function Ku(n,e={}){return Be("Required",[n],e)}function HS(n,e={}){return Gf(n,e)}function Gf(n,e){return ct([n])?G.Update(Gr(n),{},e):Ku(n,e)}function VS(n,e,t,i){let r=pe(n,e,t);return Gf(r,i)}function Yu(n,e={}){return Be("ReturnType",[n],e)}function $S(n,e={}){return Hf(n,e)}function AP(n){return Dn(n)?n.returnType:Ut()}function Hf(n,e){return ct([n])?G.Update(AP(n),{},e):Yu(n,e)}function WS(n,e,t,i={}){let r=pe(n,e,t);return Hf(r,i)}function Zu(n,e){return Be("With",[n,e],{})}function qS(n,e){return Vf(n,e)}function Vf(n,e){return ct([n])?G.Update(n,{},e):Zu(n,e)}function jS(n,e,t,i){let r=pe(n,e,t);return Vf(r,i)}function IP(n){return Vs(n)?Vt(n.items)?$f(n.items.items):fn(n.items)?[n]:vn(n.items)?[n]:[Ut()]:[n]}function $f(n){return n.reduce((t,i)=>[...t,...IP(i)],[])}function Ft(n,e){return{callstack:n,visited:e}}function ct(n){return A.ShiftLeft(n,(e,t)=>vn(e)?!1:ct(t),()=>!0)}function Dc(n,e,t){return A.Keys(t).reduce((i,r)=>({...i,[r]:pe(n,e,t[r])}),{})}function js(n,e,t){let i=Pi(n,e,t);return $f(i)}function Pi(n,e,t){return t.map(i=>pe(n,e,i))}function RP(n,e){let t=kn(n)?Ir(e,{}):e,i=hs(n)?Ar(t,{}):t;return go(n)?Gc(i,{}):i}function CP(n,e,t,i,r){return A.IsEqual(t,"AddImmutable")?XS(n,e,i[0],r):A.IsEqual(t,"RemoveImmutable")?nM(n,e,i[0],r):A.IsEqual(t,"AddReadonly")?zx(n,e,i[0],r):A.IsEqual(t,"RemoveReadonly")?A0(n,e,i[0],r):A.IsEqual(t,"AddOptional")?Gx(n,e,i[0],r):A.IsEqual(t,"RemoveOptional")?E0(n,e,i[0],r):A.IsEqual(t,"Capitalize")?pM(n,e,i[0],r):A.IsEqual(t,"Conditional")?gM(n,e,i[0],i[1],i[2],i[3],r):A.IsEqual(t,"ConstructorParameters")?yM(n,e,i[0],r):A.IsEqual(t,"Evaluate")?$b(n,e,i[0],r):A.IsEqual(t,"Exclude")?vM(n,e,i[0],i[1],r):A.IsEqual(t,"Extract")?TM(n,e,i[0],i[1],r):A.IsEqual(t,"Index")?XM(n,e,i[0],i[1],r):A.IsEqual(t,"InstanceType")?YM(n,e,i[0],r):A.IsEqual(t,"Interface")?Db(n,e,i[0],i[1],r):A.IsEqual(t,"KeyOf")?rS(n,e,i[0],r):A.IsEqual(t,"Lowercase")?hM(n,e,i[0],r):A.IsEqual(t,"Mapped")?cS(n,e,i[0],i[1],i[2],i[3],r):A.IsEqual(t,"Module")?mp(n,e,i[0],r):A.IsEqual(t,"NonNullable")?uS(n,e,i[0],r):A.IsEqual(t,"Pick")?wS(n,e,i[0],i[1],r):A.IsEqual(t,"Parameters")?mS(n,e,i[0],r):A.IsEqual(t,"Partial")?MS(n,e,i[0],r):A.IsEqual(t,"Omit")?dS(n,e,i[0],i[1],r):A.IsEqual(t,"ReadonlyObject")?OS(n,e,i[0],r):A.IsEqual(t,"Record")?$0(n,e,i[0],i[1],r):A.IsEqual(t,"Required")?VS(n,e,i[0],r):A.IsEqual(t,"ReturnType")?WS(n,e,i[0],r):A.IsEqual(t,"TemplateLiteral")?Zv(n,e,i[0],r):A.IsEqual(t,"Uncapitalize")?dM(n,e,i[0],r):A.IsEqual(t,"Uppercase")?fM(n,e,i[0],r):A.IsEqual(t,"With")?jS(n,e,i[0],i[1]):Be(t,i,r)}function PP(n,e,t){let i=vn(t)?NS(n,e,t,t.$ref):Qt(t)?Gi(pe(n,e,t.items),lu(t)):fs(t)?dp(n,e,t.target,t.arguments):Ln(t)?Rr(Pi(n,e,t.parameters),pe(n,e,t.instanceType),Hx(t)):Dn(t)?Cr(Pi(n,e,t.parameters),pe(n,e,t.returnType),Vx(t)):an(t)?mo(pe(n,e,t.if),pe(n,e,t.then),pe(n,e,t.else),Kx(t)):_t(t)?yi(Pi(n,e,t.allOf),e0(t)):Ct(t)?et(Dc(n,e,t.properties),jx(t)):Zn(t)?W0(Zi(t),pe(n,e,ui(t))):Vs(t)?vo(pe(n,e,t.items)):Vt(t)?Mn(js(n,e,t.items),T0(t)):ke(t)?dt(Pi(n,e,t.anyOf),d0(t)):t;return RP(t,i)}function pe(n,e,t){return Us(t)?CP(n,e,t.action,t.parameters,t.options):PP(n,e,t)}function Wf(n,e){return pe(n,Ft([],[]),e)}function Gc(n,e){return G.Update(n,{"~immutable":!0},e)}function XS(n,e,t,i){let r=pe(n,e,t);return Gc(r,i)}function q_(n,e={}){return Be("AddImmutable",[n],e)}function ta(n,e={}){return Gc(n,e)}function j_(n,e={}){return Be("RemoveReadonly",[n],e)}function X_(n,e={}){return Be("Evaluate",[n],e)}function KS(n,e={}){return yf(n,e)}function K_(n,e={}){return Be("Module",[n],e)}function YS(n,e={}){return mp({},Ft([],[]),n,e)}function ZS(...n){let[e,t,i]=Dr.Match(n,{2:(o,a)=>A.IsString(o)?[{},o,a]:[o,a,{}],3:(o,a,c)=>[o,a,c],1:o=>[{},o,{}]}),r=qv(t),s=A.IsArray(r)&&A.IsEqual(r.length,2)?pe(e,Ft([],[]),r[0]):Ut();return G.Update(s,{},i)}var H={};Zo(H,{Any:()=>ea,Array:()=>Gi,BigInt:()=>gc,Boolean:()=>xu,Call:()=>eM,Capitalize:()=>aM,Codec:()=>mu,Conditional:()=>mM,Constructor:()=>Rr,ConstructorParameters:()=>xM,Cyclic:()=>Lr,Decode:()=>i0,DecodeBuilder:()=>mc,Dependent:()=>mo,Encode:()=>r0,EncodeBuilder:()=>fc,Enum:()=>Qx,Evaluate:()=>KS,Exclude:()=>_M,Extends:()=>Yn,ExtendsResult:()=>tt,Extract:()=>bM,Function:()=>Cr,Generic:()=>ks,Identifier:()=>xc,Immutable:()=>s0,Index:()=>wM,Infer:()=>dc,InstanceType:()=>KM,Instantiate:()=>Wf,Integer:()=>xo,Interface:()=>Ob,Intersect:()=>yi,IsAny:()=>sn,IsArray:()=>Qt,IsBigInt:()=>Nr,IsBoolean:()=>Xi,IsCall:()=>fs,IsCodec:()=>fu,IsConstructor:()=>Ln,IsCyclic:()=>Xn,IsDependent:()=>an,IsEnum:()=>Kn,IsEnumValue:()=>Jx,IsFunction:()=>Dn,IsGeneric:()=>Qo,IsIdentifier:()=>l0,IsImmutable:()=>go,IsInfer:()=>fn,IsInteger:()=>ai,IsIntersect:()=>_t,IsKind:()=>Ne,IsLiteral:()=>Lt,IsNever:()=>lr,IsNull:()=>ia,IsNumber:()=>bn,IsObject:()=>Ct,IsOptional:()=>kn,IsParameter:()=>h0,IsReadonly:()=>hs,IsRecord:()=>Zn,IsRef:()=>vn,IsRefine:()=>$d,IsRest:()=>Vs,IsSchema:()=>En,IsString:()=>ci,IsSymbol:()=>Bs,IsTemplateLiteral:()=>cn,IsThis:()=>Pu,IsTuple:()=>Vt,IsUndefined:()=>ua,IsUnion:()=>ke,IsUnknown:()=>dn,IsUnsafe:()=>du,IsVoid:()=>Fr,KeyOf:()=>ZM,Literal:()=>vt,Lowercase:()=>cM,Mapped:()=>sS,Module:()=>YS,Never:()=>Ut,NonNullable:()=>lS,Null:()=>na,Number:()=>Ci,Object:()=>et,Omit:()=>pS,Optional:()=>Wx,Parameter:()=>yo,Parameters:()=>fS,Partial:()=>gS,Pick:()=>SS,Readonly:()=>o0,ReadonlyObject:()=>Bf,ReadonlyType:()=>ES,Record:()=>Iu,RecordKey:()=>ca,RecordPattern:()=>Zi,RecordValue:()=>ui,Ref:()=>ps,Refine:()=>a0,Required:()=>HS,Rest:()=>vo,ReturnType:()=>$S,Script:()=>ZS,String:()=>Ki,Symbol:()=>ra,TemplateLiteral:()=>Qv,This:()=>Cu,Tuple:()=>Mn,Uncapitalize:()=>lM,Undefined:()=>la,Union:()=>dt,Unknown:()=>Bn,Unsafe:()=>Xx,Uppercase:()=>uM,Void:()=>Lu,With:()=>qS});var qf=6e4,jf=H.Object({cameraPosition:H.Array(H.Number(),{minItems:3,maxItems:3}),cameraTarget:H.Array(H.Number(),{minItems:3,maxItems:3}),boundingBox:H.Optional(H.Object({min:H.Array(H.Number(),{minItems:3,maxItems:3}),max:H.Array(H.Number(),{minItems:3,maxItems:3})})),vertexCount:H.Optional(H.Integer({minimum:0})),triangleCount:H.Optional(H.Integer({minimum:0})),materialColors:H.Optional(H.Array(H.Object({name:H.String(),hex:H.String()}),{maxItems:64}))}),JS=H.Object({kind:H.Union([H.Literal("transform"),H.Literal("color"),H.Literal("wireframe"),H.Literal("capture")]),position:H.Optional(H.Array(H.Number(),{minItems:3,maxItems:3})),rotation:H.Optional(H.Array(H.Number(),{minItems:3,maxItems:3})),scale:H.Optional(H.Array(H.Number(),{minItems:3,maxItems:3})),hex:H.Optional(H.String({pattern:"^#[0-9a-fA-F]{6}$"})),wireframe:H.Optional(H.Boolean()),mesh:H.Optional(H.String({maxLength:120}))},{additionalProperties:!1}),QS=H.Object({savedAt:H.String({maxLength:40}),fileName:H.String({maxLength:200}),format:H.String({maxLength:32}),cameraPosition:H.Array(H.Number(),{minItems:3,maxItems:3}),cameraTarget:H.Array(H.Number(),{minItems:3,maxItems:3}),selectionName:H.Optional(H.String({maxLength:200})),hiddenNames:H.Optional(H.Array(H.String({maxLength:200}),{maxItems:512}))}),LP=H.Object({id:H.String(),name:H.String(),format:H.String(),sizeBytes:H.Number(),openedAt:H.String(),stored:H.Boolean(),snapshots:H.Integer(),filePath:H.Optional(H.String())}),Xf=Bd({pluginId:"model3d",operations:{"models.list":{kind:"query",description:"List 3D models known to this OpenClaw installation: ones opened in the 3D Viewer panel or uploaded to the server. Returns id, name, format, size, whether the file bytes are stored server-side, and snapshot count.",input:H.Object({},{additionalProperties:!1}),output:H.Object({models:H.Array(LP)}),tool:{name:"model3d_list",label:"List 3D models"}},"model.latest":{kind:"query",description:"Get the most recent viewer snapshot of a 3D model: the absolute file path of the rendered PNG plus camera and mesh metadata. To see the model as the user framed it, open the image at snapshotPath with your image/vision tool, then comment using the metadata (camera angle, bounding box, vertex count).",input:H.Object({modelId:H.Optional(H.String({maxLength:128}))}),output:H.Object({found:H.Boolean(),modelId:H.Optional(H.String()),snapshotPath:H.Optional(H.String()),metadata:H.Optional(jf),message:H.Optional(H.String())}),tool:{name:"model3d_view",label:"View latest 3D model snapshot"}},"model.register":{kind:"action",description:"Register a 3D model opened in the viewer with metadata only (bytes stay on the client machine). Use from the viewer panel; not for agents.",input:H.Object({name:H.String({maxLength:200}),format:H.String({maxLength:32}),sizeBytes:H.Number({minimum:0})}),output:H.Object({ok:H.Boolean(),modelId:H.String()})},"model.upload":{kind:"action",description:"Store 3D model file bytes in this installation's state so the model can be reopened from any device. Capped by maxUploadMiB config. Large files arrive in base64 chunks (uploadId/chunkIndex/chunkCount) because the gateway caps session-action payloads; the final chunk completes the upload.",input:H.Object({name:H.String({maxLength:200}),format:H.String({maxLength:32}),sizeBytes:H.Number({minimum:0}),dataBase64:H.String({maxLength:qf}),uploadId:H.Optional(H.String({maxLength:64})),chunkIndex:H.Optional(H.Integer({minimum:0,maximum:511})),chunkCount:H.Optional(H.Integer({minimum:1,maximum:512}))}),output:H.Object({ok:H.Boolean(),modelId:H.String(),stored:H.Boolean(),error:H.Optional(H.String())})},"model.snapshot.submit":{kind:"action",description:"Store a rendered PNG snapshot plus camera/mesh metadata from the 3D Viewer panel so the agent can look at the model at the angle the user framed. Large PNGs arrive in base64 chunks (uploadId/chunkIndex/chunkCount) because the gateway caps session-action payloads; the final chunk completes the snapshot.",input:H.Object({name:H.String({maxLength:200}),format:H.String({maxLength:32}),pngBase64:H.String({maxLength:qf}),metadata:jf,uploadId:H.Optional(H.String({maxLength:64})),chunkIndex:H.Optional(H.Integer({minimum:0,maximum:511})),chunkCount:H.Optional(H.Integer({minimum:1,maximum:512}))}),output:H.Object({ok:H.Boolean(),modelId:H.String(),snapshotPath:H.String(),error:H.Optional(H.String())})},"model.panel.save":{kind:"action",description:"Internal: the 3D Viewer panel stores its session state (camera, target, selection, hidden objects, file name/format) per model so a closed page can reopen the same model with the same view on any device.",input:H.Object({modelId:H.String({maxLength:128}),state:QS}),output:H.Object({ok:H.Boolean(),modelId:H.String()})},"model.panel.last":{kind:"query",description:"Internal: return the most recently saved viewer session state (model id + camera/selection state), or found:false when no panel session was saved yet.",input:H.Object({},{additionalProperties:!1}),output:H.Object({found:H.Boolean(),modelId:H.Optional(H.String()),state:H.Optional(QS),message:H.Optional(H.String())})},"model.fetch":{kind:"action",description:"Internal: stream one base64 chunk of a model's server-stored bytes (chunkIndex based) so the viewer panel can reopen a stored model from any device.",input:H.Object({modelId:H.String({maxLength:128}),chunkIndex:H.Integer({minimum:0,maximum:1023})}),output:H.Object({ok:H.Boolean(),modelId:H.String(),dataBase64:H.String({maxLength:qf}),chunkCount:H.Integer({minimum:0}),done:H.Boolean(),error:H.Optional(H.String())})},"model.capture":{kind:"action",description:"Trigger the open 3D Viewer panel to render its current camera view and return the snapshot path plus camera/mesh metadata, without the user clicking 'Send view to chat'. Queues a capture command the panel polls; waits up to 15 s for the panel to submit the snapshot. Fails with a message when no panel is open on this installation.",input:H.Object({modelId:H.Optional(H.String({maxLength:128}))}),output:H.Object({ok:H.Boolean(),modelId:H.Optional(H.String()),snapshotPath:H.Optional(H.String()),metadata:H.Optional(jf),message:H.Optional(H.String())}),tool:{name:"model3d_capture",label:"Capture the viewer's current view"}},"model.remove":{kind:"action",description:"Remove a model entry and its stored snapshots and file bytes from the registry.",input:H.Object({modelId:H.String({maxLength:128})}),output:H.Object({ok:H.Boolean(),removed:H.Boolean()})},"model.edit":{kind:"action",description:"Apply live edits to a 3D model that is registered in the Model 3D Viewer. The user's open panel shows the changes within about a second, in the order you send them, and the user can undo them with Ctrl+Z. Edit kinds: transform (position/rotation/scale as 3-number arrays, applied to the selected mesh or the whole model), color (hex #rrggbb on materials), wireframe (boolean). Optional `mesh`: a substring of a mesh name to limit the scope. `modelId` optional; defaults to the most recently opened model.",input:H.Object({modelId:H.Optional(H.String({maxLength:128})),edits:H.Array(JS,{minItems:1,maxItems:32})}),output:H.Object({ok:H.Boolean(),modelId:H.String(),applied:H.Integer({minimum:0}),revision:H.Integer({minimum:0}),error:H.Optional(H.String())}),tool:{name:"model3d_edit",label:"Edit the 3D model live in the viewer panel"}},"model.sync":{kind:"action",description:"Internal: the viewer panel polls this to receive agent edit commands in order (journal cursor based). Not intended for agents.",input:H.Object({modelId:H.String({maxLength:128}),cursor:H.Integer({minimum:0})}),output:H.Object({ok:H.Boolean(),exists:H.Boolean(),revision:H.Integer({minimum:0}),firstIndex:H.Integer({minimum:0}),commands:H.Array(JS)})}},events:{}});var ro={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},so={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},XT=0,Um=1,KT=2;var Rl=1,YT=2,Ya=3,Qr=0,wi=1,Fi=2,Ho=0,Za=1,km=2,Bm=3,zm=4,ZT=5;var Vo=100,JT=101,QT=102,ew=103,tw=104,nw=200,iw=201,rw=202,sw=203,Gm=204,Hm=205,ow=206,aw=207,cw=208,lw=209,uw=210,pw=211,hw=212,dw=213,fw=214,Jp=0,Qp=1,eh=2,Na=3,th=4,nh=5,ih=6,rh=7,Cl=0,mw=1,gw=2,es=0,Vm=1,$m=2,Wm=3,qm=4,jm=5,Xm=6,Km=7,bm="attached",xw="detached",Ym=300,Ls=301,oo=302,$o=303,Pl=304,gr=1e3,Mi=1001,Fa=1002,en=1003,Ja=1004;var Ll=1005;var Gn=1006,Sh=1007;var ts=1008;var Ui=1009,Zm=1010,Jm=1011,Qa=1012,Th=1013,Mr=1014,Ei=1015,Sr=1016,wh=1017,Eh=1018,Wo=1020,Qm=35902,eg=35899,tg=1021,ng=1022,tr=1023,Wr=1026,ns=1027,Ah=1028,Ih=1029,ao=1030,Rh=1031;var Ch=1033,Dl=33776,Ol=33777,Nl=33778,Fl=33779,Ph=35840,Lh=35841,Dh=35842,Oh=35843,Nh=36196,Fh=37492,Uh=37496,kh=37488,Bh=37489,Ul=37490,zh=37491,Gh=37808,Hh=37809,Vh=37810,$h=37811,Wh=37812,qh=37813,jh=37814,Xh=37815,Kh=37816,Yh=37817,Zh=37818,Jh=37819,Qh=37820,ed=37821,td=36492,nd=36494,id=36495,rd=36283,sd=36284,kl=36285,od=36286;var Ro=2300,Co=2301,Yp=2302,Mm=2303,Sm=2400,Tm=2401,wm=2402,yw=2500;var ig=0,Bl=1,ec=2,_w=3200;var tc=0,vw=1,Ds="",bt="srgb",Si="srgb-linear",tl="linear",$t="srgb";var Zp=7680;var bw=519,Mw=512,Sw=513,Tw=514,rg=515,ww=516,Ew=517,sg=518,og=519,ag=35044;var cg="300 es",Qi=2e3,Ua=2001;function DP(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var OP={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(OP.Float16Array=Float16Array);function NP(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ka(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Aw(){let n=ka("canvas");return n.style.display="block",n}var eT={},Ba=null;function nl(...n){let e="THREE."+n.shift();Ba?Ba("log",e,...n):console.log(e,...n)}function Iw(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Xe(...n){n=Iw(n);let e="THREE."+n.shift();if(Ba)Ba("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function nt(...n){n=Iw(n);let e="THREE."+n.shift();if(Ba)Ba("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function er(...n){let e=n.join(" ");e in eT||(eT[e]=!0,Xe(...n))}function Rw(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Cw={[Jp]:Jp,[eh]:ih,[th]:th,[Na]:nh,[Qp]:Qp,[ih]:eh,[rh]:rh,[nh]:Na},xr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},pi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],tT=1234567,Qc=Math.PI/180,Po=180/Math.PI;function is(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pi[n&255]+pi[n>>8&255]+pi[n>>16&255]+pi[n>>24&255]+"-"+pi[e&255]+pi[e>>8&255]+"-"+pi[e>>16&15|64]+pi[e>>24&255]+"-"+pi[t&63|128]+pi[t>>8&255]+"-"+pi[t>>16&255]+pi[t>>24&255]+pi[i&255]+pi[i>>8&255]+pi[i>>16&255]+pi[i>>24&255]).toLowerCase()}function ft(n,e,t){return Math.max(e,Math.min(t,n))}function lg(n,e){return(n%e+e)%e}function FP(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function UP(n,e,t){return n!==e?(t-n)/(e-n):0}function el(n,e,t){return(1-t)*n+t*e}function kP(n,e,t,i){return el(n,e,1-Math.exp(-t*i))}function BP(n,e=1){return e-Math.abs(lg(n,e*2)-e)}function zP(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function GP(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function HP(n,e){return n+Math.floor(Math.random()*(e-n+1))}function VP(n,e){return n+Math.random()*(e-n)}function $P(n){return n*(.5-Math.random())}function WP(n){n!==void 0&&(tT=n);let e=tT+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function qP(n){return n*Qc}function jP(n){return n*Po}function XP(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function KP(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function zl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function YP(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),u=o((e+i)/2),p=s((e-i)/2),h=o((e-i)/2),d=s((i-e)/2),f=o((i-e)/2);switch(r){case"XYX":n.set(a*u,c*p,c*h,a*l);break;case"YZY":n.set(c*h,a*u,c*p,a*l);break;case"ZXZ":n.set(c*p,c*h,a*u,a*l);break;case"XZX":n.set(a*u,c*f,c*d,a*l);break;case"YXY":n.set(c*d,a*u,c*f,a*l);break;case"ZYZ":n.set(c*f,c*d,a*u,a*l);break;default:Xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function ad(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ug(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=ad(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function pg(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=ad(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Tn={DEG2RAD:Qc,RAD2DEG:Po,generateUUID:is,clamp:ft,euclideanModulo:lg,mapLinear:FP,inverseLerp:UP,lerp:el,damp:kP,pingpong:BP,smoothstep:zP,smootherstep:GP,randInt:HP,randFloat:VP,randFloatSpread:$P,seededRandom:WP,degToRad:qP,radToDeg:jP,isPowerOfTwo:XP,ceilPowerOfTwo:KP,floorPowerOfTwo:zl,setQuaternionFromProperEuler:YP,normalize:pg,denormalize:ug},ze=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],p=i[r+3],h=s[o+0],d=s[o+1],f=s[o+2],_=s[o+3];if(p!==_||c!==h||l!==d||u!==f){let g=c*h+l*d+u*f+p*_;g<0&&(h=-h,d=-d,f=-f,_=-_,g=-g);let x=1-a;if(g<.9995){let T=Math.acos(g),v=Math.sin(T);x=Math.sin(x*T)/v,a=Math.sin(a*T)/v,c=c*x+h*a,l=l*x+d*a,u=u*x+f*a,p=p*x+_*a}else{c=c*x+h*a,l=l*x+d*a,u=u*x+f*a,p=p*x+_*a;let T=1/Math.sqrt(c*c+l*l+u*u+p*p);c*=T,l*=T,u*=T,p*=T}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],p=s[o],h=s[o+1],d=s[o+2],f=s[o+3];return e[t]=a*f+u*p+c*d-l*h,e[t+1]=c*f+u*h+l*p-a*d,e[t+2]=l*f+u*d+a*h-c*p,e[t+3]=u*f-a*p-c*h-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),p=a(s/2),h=c(i/2),d=c(r/2),f=c(s/2);switch(o){case"XYZ":this._x=h*u*p+l*d*f,this._y=l*d*p-h*u*f,this._z=l*u*f+h*d*p,this._w=l*u*p-h*d*f;break;case"YXZ":this._x=h*u*p+l*d*f,this._y=l*d*p-h*u*f,this._z=l*u*f-h*d*p,this._w=l*u*p+h*d*f;break;case"ZXY":this._x=h*u*p-l*d*f,this._y=l*d*p+h*u*f,this._z=l*u*f+h*d*p,this._w=l*u*p-h*d*f;break;case"ZYX":this._x=h*u*p-l*d*f,this._y=l*d*p+h*u*f,this._z=l*u*f-h*d*p,this._w=l*u*p+h*d*f;break;case"YZX":this._x=h*u*p+l*d*f,this._y=l*d*p+h*u*f,this._z=l*u*f-h*d*p,this._w=l*u*p-h*d*f;break;case"XZY":this._x=h*u*p-l*d*f,this._y=l*d*p-h*u*f,this._z=l*u*f+h*d*p,this._w=l*u*p+h*d*f;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],p=t[10],h=i+a+p;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(i>a&&i>p){let d=2*Math.sqrt(1+i-a-p);this._w=(u-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>p){let d=2*Math.sqrt(1+a-i-p);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+p-i-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nT.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nT.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),u=2*(a*t-s*r),p=2*(s*i-o*t);return this.x=t+c*l+o*p-a*u,this.y=i+c*u+a*l-s*p,this.z=r+c*p+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Kf.copy(this).projectOnVector(e),this.sub(Kf)}reflect(e){return this.sub(Kf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kf=new O,nT=new Pt,st=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],p=i[7],h=i[2],d=i[5],f=i[8],_=r[0],g=r[3],x=r[6],T=r[1],v=r[4],b=r[7],I=r[2],M=r[5],m=r[8];return s[0]=o*_+a*T+c*I,s[3]=o*g+a*v+c*M,s[6]=o*x+a*b+c*m,s[1]=l*_+u*T+p*I,s[4]=l*g+u*v+p*M,s[7]=l*x+u*b+p*m,s[2]=h*_+d*T+f*I,s[5]=h*g+d*v+f*M,s[8]=h*x+d*b+f*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],p=u*o-a*l,h=a*c-u*s,d=l*s-o*c,f=t*p+i*h+r*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/f;return e[0]=p*_,e[1]=(r*l-u*i)*_,e[2]=(a*i-r*o)*_,e[3]=h*_,e[4]=(u*t-r*c)*_,e[5]=(r*s-a*t)*_,e[6]=d*_,e[7]=(i*c-l*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return er("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yf.makeScale(e,t)),this}rotate(e){return er("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yf.makeRotation(-e)),this}translate(e,t){return er("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Yf=new st,iT=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rT=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ZP(){let n={enabled:!0,workingColorSpace:Si,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===$t&&(r.r=Ms(r.r),r.g=Ms(r.g),r.b=Ms(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===$t&&(r.r=Oa(r.r),r.g=Oa(r.g),r.b=Oa(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ds?tl:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Si]:{primaries:e,whitePoint:i,transfer:tl,toXYZ:iT,fromXYZ:rT,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bt},outputColorSpaceConfig:{drawingBufferColorSpace:bt}},[bt]:{primaries:e,whitePoint:i,transfer:$t,toXYZ:iT,fromXYZ:rT,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bt}}}),n}var rt=ZP();function Ms(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Oa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var va,sh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{va===void 0&&(va=ka("canvas")),va.width=e.width,va.height=e.height;let r=va.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=va}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ka("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Ms(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ms(t[i]/255)*255):t[i]=Ms(t[i]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},JP=0,za=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:JP++}),this.uuid=is(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Zf(r[o].image)):s.push(Zf(r[o]))}else s=Zf(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Zf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?sh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}var QP=0,Jf=new O,Nn=class n extends xr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Mi,r=Mi,s=Gn,o=ts,a=tr,c=Ui,l=n.DEFAULT_ANISOTROPY,u=Ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:QP++}),this.uuid=is(),this.name="",this.source=new za(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jf).x}get height(){return this.source.getSize(Jf).y}get depth(){return this.source.getSize(Jf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ym)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gr:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case Fa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gr:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case Fa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=Ym;Nn.DEFAULT_ANISOTROPY=1;var xt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ft(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],u=c[4],p=c[8],h=c[1],d=c[5],f=c[9],_=c[2],g=c[6],x=c[10];if(Math.abs(u-h)<.01&&Math.abs(p-_)<.01&&Math.abs(f-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(p+_)<.1&&Math.abs(f+g)<.1&&Math.abs(l+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,b=(d+1)/2,I=(x+1)/2,M=(u+h)/4,m=(p+_)/4,S=(f+g)/4;return v>b&&v>I?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=M/i,s=m/i):b>I?b<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),i=M/r,s=S/r):I<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(I),i=m/s,r=S/s),this.set(i,r,s,t),this}let T=Math.sqrt((g-f)*(g-f)+(p-_)*(p-_)+(h-u)*(h-u));return Math.abs(T)<.001&&(T=1),this.x=(g-f)/T,this.y=(p-_)/T,this.z=(h-u)/T,this.w=Math.acos((l+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oh=class extends xr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new xt(0,0,e,t),this.scissorTest=!1,this.viewport=new xt(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Nn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new za(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},qi=class extends oh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},il=class extends Nn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ah=class extends Nn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Oe=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,o,a,c,l,u,p,h,d,f,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,u,p,h,d,f,_,g)}set(e,t,i,r,s,o,a,c,l,u,p,h,d,f,_,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=i,x[12]=r,x[1]=s,x[5]=o,x[9]=a,x[13]=c,x[2]=l,x[6]=u,x[10]=p,x[14]=h,x[3]=d,x[7]=f,x[11]=_,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/ba.setFromMatrixColumn(e,0).length(),s=1/ba.setFromMatrixColumn(e,1).length(),o=1/ba.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){let h=o*u,d=o*p,f=a*u,_=a*p;t[0]=c*u,t[4]=-c*p,t[8]=l,t[1]=d+f*l,t[5]=h-_*l,t[9]=-a*c,t[2]=_-h*l,t[6]=f+d*l,t[10]=o*c}else if(e.order==="YXZ"){let h=c*u,d=c*p,f=l*u,_=l*p;t[0]=h+_*a,t[4]=f*a-d,t[8]=o*l,t[1]=o*p,t[5]=o*u,t[9]=-a,t[2]=d*a-f,t[6]=_+h*a,t[10]=o*c}else if(e.order==="ZXY"){let h=c*u,d=c*p,f=l*u,_=l*p;t[0]=h-_*a,t[4]=-o*p,t[8]=f+d*a,t[1]=d+f*a,t[5]=o*u,t[9]=_-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let h=o*u,d=o*p,f=a*u,_=a*p;t[0]=c*u,t[4]=f*l-d,t[8]=h*l+_,t[1]=c*p,t[5]=_*l+h,t[9]=d*l-f,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let h=o*c,d=o*l,f=a*c,_=a*l;t[0]=c*u,t[4]=_-h*p,t[8]=f*p+d,t[1]=p,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*p+f,t[10]=h-_*p}else if(e.order==="XZY"){let h=o*c,d=o*l,f=a*c,_=a*l;t[0]=c*u,t[4]=-p,t[8]=l*u,t[1]=h*p+_,t[5]=o*u,t[9]=d*p-f,t[2]=f*p-d,t[6]=a*u,t[10]=_*p+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(eL,e,tL)}lookAt(e,t,i){let r=this.elements;return Vi.subVectors(e,t),Vi.lengthSq()===0&&(Vi.z=1),Vi.normalize(),Xs.crossVectors(i,Vi),Xs.lengthSq()===0&&(Math.abs(i.z)===1?Vi.x+=1e-4:Vi.z+=1e-4,Vi.normalize(),Xs.crossVectors(i,Vi)),Xs.normalize(),xp.crossVectors(Vi,Xs),r[0]=Xs.x,r[4]=xp.x,r[8]=Vi.x,r[1]=Xs.y,r[5]=xp.y,r[9]=Vi.y,r[2]=Xs.z,r[6]=xp.z,r[10]=Vi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],p=i[5],h=i[9],d=i[13],f=i[2],_=i[6],g=i[10],x=i[14],T=i[3],v=i[7],b=i[11],I=i[15],M=r[0],m=r[4],S=r[8],P=r[12],C=r[1],D=r[5],U=r[9],N=r[13],B=r[2],V=r[6],Y=r[10],W=r[14],ee=r[3],X=r[7],oe=r[11],he=r[15];return s[0]=o*M+a*C+c*B+l*ee,s[4]=o*m+a*D+c*V+l*X,s[8]=o*S+a*U+c*Y+l*oe,s[12]=o*P+a*N+c*W+l*he,s[1]=u*M+p*C+h*B+d*ee,s[5]=u*m+p*D+h*V+d*X,s[9]=u*S+p*U+h*Y+d*oe,s[13]=u*P+p*N+h*W+d*he,s[2]=f*M+_*C+g*B+x*ee,s[6]=f*m+_*D+g*V+x*X,s[10]=f*S+_*U+g*Y+x*oe,s[14]=f*P+_*N+g*W+x*he,s[3]=T*M+v*C+b*B+I*ee,s[7]=T*m+v*D+b*V+I*X,s[11]=T*S+v*U+b*Y+I*oe,s[15]=T*P+v*N+b*W+I*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],p=e[6],h=e[10],d=e[14],f=e[3],_=e[7],g=e[11],x=e[15],T=c*d-l*h,v=a*d-l*p,b=a*h-c*p,I=o*d-l*u,M=o*h-c*u,m=o*p-a*u;return t*(_*T-g*v+x*b)-i*(f*T-g*I+x*M)+r*(f*v-_*I+x*m)-s*(f*b-_*M+g*m)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-i*(s*u-a*c)+r*(s*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],p=e[9],h=e[10],d=e[11],f=e[12],_=e[13],g=e[14],x=e[15],T=t*a-i*o,v=t*c-r*o,b=t*l-s*o,I=i*c-r*a,M=i*l-s*a,m=r*l-s*c,S=u*_-p*f,P=u*g-h*f,C=u*x-d*f,D=p*g-h*_,U=p*x-d*_,N=h*x-d*g,B=T*N-v*U+b*D+I*C-M*P+m*S;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/B;return e[0]=(a*N-c*U+l*D)*V,e[1]=(r*U-i*N-s*D)*V,e[2]=(_*m-g*M+x*I)*V,e[3]=(h*M-p*m-d*I)*V,e[4]=(c*C-o*N-l*P)*V,e[5]=(t*N-r*C+s*P)*V,e[6]=(g*b-f*m-x*v)*V,e[7]=(u*m-h*b+d*v)*V,e[8]=(o*U-a*C+l*S)*V,e[9]=(i*C-t*U-s*S)*V,e[10]=(f*M-_*b+x*T)*V,e[11]=(p*b-u*M-d*T)*V,e[12]=(a*P-o*D-c*S)*V,e[13]=(t*D-i*P+r*S)*V,e[14]=(_*v-f*I-g*T)*V,e[15]=(u*I-p*v+h*T)*V,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,p=a+a,h=s*l,d=s*u,f=s*p,_=o*u,g=o*p,x=a*p,T=c*l,v=c*u,b=c*p,I=i.x,M=i.y,m=i.z;return r[0]=(1-(_+x))*I,r[1]=(d+b)*I,r[2]=(f-v)*I,r[3]=0,r[4]=(d-b)*M,r[5]=(1-(h+x))*M,r[6]=(g+T)*M,r[7]=0,r[8]=(f+v)*m,r[9]=(g-T)*m,r[10]=(1-(h+_))*m,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=ba.set(r[0],r[1],r[2]).length(),a=ba.set(r[4],r[5],r[6]).length(),c=ba.set(r[8],r[9],r[10]).length();s<0&&(o=-o),hr.copy(this);let l=1/o,u=1/a,p=1/c;return hr.elements[0]*=l,hr.elements[1]*=l,hr.elements[2]*=l,hr.elements[4]*=u,hr.elements[5]*=u,hr.elements[6]*=u,hr.elements[8]*=p,hr.elements[9]*=p,hr.elements[10]*=p,t.setFromRotationMatrix(hr),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,r,s,o,a=Qi,c=!1){let l=this.elements,u=2*s/(t-e),p=2*s/(i-r),h=(t+e)/(t-e),d=(i+r)/(i-r),f,_;if(c)f=s/(o-s),_=o*s/(o-s);else if(a===Qi)f=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Ua)f=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=p,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Qi,c=!1){let l=this.elements,u=2/(t-e),p=2/(i-r),h=-(t+e)/(t-e),d=-(i+r)/(i-r),f,_;if(c)f=1/(o-s),_=o/(o-s);else if(a===Qi)f=-2/(o-s),_=-(o+s)/(o-s);else if(a===Ua)f=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=p,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ba=new O,hr=new Oe,eL=new O(0,0,0),tL=new O(1,1,1),Xs=new O,xp=new O,Vi=new O,sT=new Oe,oT=new Pt,Rn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],p=r[2],h=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ft(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ft(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return sT.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sT,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return oT.setFromEuler(this),this.setFromQuaternion(oT,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var Ga=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},nL=0,aT=new O,Ma=new Pt,gs=new Oe,yp=new O,Hc=new O,iL=new O,rL=new Pt,cT=new O(1,0,0),lT=new O(0,1,0),uT=new O(0,0,1),pT={type:"added"},sL={type:"removed"},Sa={type:"childadded",child:null},Qf={type:"childremoved",child:null},em=!0,tm=!0,zt=class n extends xr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nL++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new Rn,i=new Pt,r=new O(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Oe},normalMatrix:{value:new st}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=em,this.matrixWorldAutoUpdate=tm,this.matrixWorldNeedsUpdate=!1,this.layers=new Ga,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ma.setFromAxisAngle(e,t),this.quaternion.multiply(Ma),this}rotateOnWorldAxis(e,t){return Ma.setFromAxisAngle(e,t),this.quaternion.premultiply(Ma),this}rotateX(e){return this.rotateOnAxis(cT,e)}rotateY(e){return this.rotateOnAxis(lT,e)}rotateZ(e){return this.rotateOnAxis(uT,e)}translateOnAxis(e,t){return aT.copy(e).applyQuaternion(this.quaternion),this.position.add(aT.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cT,e)}translateY(e){return this.translateOnAxis(lT,e)}translateZ(e){return this.translateOnAxis(uT,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?yp.copy(e):yp.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Hc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gs.lookAt(Hc,yp,this.up):gs.lookAt(yp,Hc,this.up),this.quaternion.setFromRotationMatrix(gs),r&&(gs.extractRotation(r.matrixWorld),Ma.setFromRotationMatrix(gs),this.quaternion.premultiply(Ma.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pT),Sa.child=e,this.dispatchEvent(Sa),Sa.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sL),Qf.child=e,this.dispatchEvent(Qf),Qf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gs.multiply(e.parent.matrixWorld)),e.applyMatrix4(gs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pT),Sa.child=e,this.dispatchEvent(Sa),Sa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hc,e,iL),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hc,rL,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let p=c[l];s(e.shapes,p)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),p=o(e.shapes),h=o(e.skeletons),d=o(e.animations),f=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),p.length>0&&(i.shapes=p),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),f.length>0&&(i.nodes=f)}return i.object=r,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return er('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),em}static set DEFAULT_MATRIX_AUTO_UPDATE(e){er('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),em=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return er('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),tm}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){er('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),tm=e}};zt.DEFAULT_UP=new O(0,1,0);var Jn=class extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},oL={type:"move"},Ha=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,i),x=this._getHandJoint(l,_);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let u=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],h=u.position.distanceTo(p.position),d=.02,f=.005;l.inputState.pinching&&h>d+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=d-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(oL)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Jn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Pw={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},dr={h:0,s:0,l:0},To={h:0,s:0,l:0};function nm(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var De=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,rt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=rt.workingColorSpace){if(e=lg(e,1),t=ft(t,0,1),i=ft(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=nm(o,s,e+1/3),this.g=nm(o,s,e),this.b=nm(o,s,e-1/3)}return rt.colorSpaceToWorking(this,r),this}setStyle(e,t=bt){function i(s){s!==void 0&&parseFloat(s)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bt){let i=Pw[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}copyLinearToSRGB(e){return this.r=Oa(e.r),this.g=Oa(e.g),this.b=Oa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bt){return rt.workingToColorSpace(hi.copy(this),e),Math.round(ft(hi.r*255,0,255))*65536+Math.round(ft(hi.g*255,0,255))*256+Math.round(ft(hi.b*255,0,255))}getHexString(e=bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(hi.copy(this),t);let i=hi.r,r=hi.g,s=hi.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let p=o-a;switch(l=u<=.5?p/(o+a):p/(2-o-a),o){case i:c=(r-s)/p+(r<s?6:0);break;case r:c=(s-i)/p+2;break;case s:c=(i-r)/p+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(hi.copy(this),t),e.r=hi.r,e.g=hi.g,e.b=hi.b,e}getStyle(e=bt){rt.workingToColorSpace(hi.copy(this),e);let t=hi.r,i=hi.g,r=hi.b;return e!==bt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(dr),this.setHSL(dr.h+e,dr.s+t,dr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(dr),e.getHSL(To),dr.s===0&&(dr.h=To.h),To.s===0&&(To.h=dr.h);let i=el(dr.h,To.h,t),r=el(dr.s,To.s,t),s=el(dr.l,To.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hi=new De;De.NAMES=Pw;var rl=class extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fr=new O,xs=new O,im=new O,ys=new O,Ta=new O,wa=new O,hT=new O,rm=new O,sm=new O,om=new O,am=new xt,cm=new xt,lm=new xt,sl=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),fr.subVectors(e,t),r.cross(fr);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){fr.subVectors(r,t),xs.subVectors(i,t),im.subVectors(e,t);let o=fr.dot(fr),a=fr.dot(xs),c=fr.dot(im),l=xs.dot(xs),u=xs.dot(im),p=o*l-a*a;if(p===0)return s.set(0,0,0),null;let h=1/p,d=(l*c-a*u)*h,f=(o*u-a*c)*h;return s.set(1-d-f,f,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ys)===null?!1:ys.x>=0&&ys.y>=0&&ys.x+ys.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,ys)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,ys.x),c.addScaledVector(o,ys.y),c.addScaledVector(a,ys.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return am.setScalar(0),cm.setScalar(0),lm.setScalar(0),am.fromBufferAttribute(e,t),cm.fromBufferAttribute(e,i),lm.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(am,s.x),o.addScaledVector(cm,s.y),o.addScaledVector(lm,s.z),o}static isFrontFacing(e,t,i,r){return fr.subVectors(i,t),xs.subVectors(e,t),fr.cross(xs).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fr.subVectors(this.c,this.b),xs.subVectors(this.a,this.b),fr.cross(xs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Ta.subVectors(r,i),wa.subVectors(s,i),rm.subVectors(e,i);let c=Ta.dot(rm),l=wa.dot(rm);if(c<=0&&l<=0)return t.copy(i);sm.subVectors(e,r);let u=Ta.dot(sm),p=wa.dot(sm);if(u>=0&&p<=u)return t.copy(r);let h=c*p-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(i).addScaledVector(Ta,o);om.subVectors(e,s);let d=Ta.dot(om),f=wa.dot(om);if(f>=0&&d<=f)return t.copy(s);let _=d*l-c*f;if(_<=0&&l>=0&&f<=0)return a=l/(l-f),t.copy(i).addScaledVector(wa,a);let g=u*f-d*p;if(g<=0&&p-u>=0&&d-f>=0)return hT.subVectors(s,r),a=(p-u)/(p-u+(d-f)),t.copy(r).addScaledVector(hT,a);let x=1/(g+_+h);return o=_*x,a=h*x,t.copy(i).addScaledVector(Ta,o).addScaledVector(wa,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(mr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(mr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=mr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,mr):mr.fromBufferAttribute(s,o),mr.applyMatrix4(e.matrixWorld),this.expandByPoint(mr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_p.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_p.copy(i.boundingBox)),_p.applyMatrix4(e.matrixWorld),this.union(_p)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,mr),mr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Vc),vp.subVectors(this.max,Vc),Ea.subVectors(e.a,Vc),Aa.subVectors(e.b,Vc),Ia.subVectors(e.c,Vc),!um(aL,Ea,Aa,Ia,vp)))return!1;Ks.subVectors(Aa,Ea),Ys.subVectors(Ia,Aa),wo.subVectors(Ea,Ia);let t=[0,-Ks.z,Ks.y,0,-Ys.z,Ys.y,0,-wo.z,wo.y,Ks.z,0,-Ks.x,Ys.z,0,-Ys.x,wo.z,0,-wo.x,-Ks.y,Ks.x,0,-Ys.y,Ys.x,0,-wo.y,wo.x,0];return um(t,Ea,Aa,Ia,vp)?(bp.crossVectors(Ks,Ys),t=[bp.x,bp.y,bp.z],um(t,Ea,Aa,Ia,vp)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_s[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_s[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_s[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_s[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_s[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_s[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_s[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_s[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_s),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_s=[new O,new O,new O,new O,new O,new O,new O,new O],mr=new O,_p=new Qn,Ea=new O,Aa=new O,Ia=new O,Ks=new O,Ys=new O,wo=new O,Vc=new O,vp=new O,bp=new O,Eo=new O,aL=[1,0,0,0,1,0,0,0,1];function um(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Eo.fromArray(n,s);let a=r.x*Math.abs(Eo.x)+r.y*Math.abs(Eo.y)+r.z*Math.abs(Eo.z),c=e.dot(Eo),l=t.dot(Eo),u=i.dot(Eo);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var On=new O,Mp=new ze,cL=0,qt=class extends xr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cL++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ag,this.updateRanges=[],this.gpuType=Ei,this.version=0,this._normalizationScale=e!==void 0?ad(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Mp.fromBufferAttribute(this,t),Mp.applyMatrix3(e),this.setXY(t,Mp.x,Mp.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.applyMatrix3(e),this.setXYZ(t,On.x,On.y,On.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.applyMatrix4(e),this.setXYZ(t,On.x,On.y,On.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.applyNormalMatrix(e),this.setXYZ(t,On.x,On.y,On.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)On.fromBufferAttribute(this,t),On.transformDirection(e),this.setXYZ(t,On.x,On.y,On.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ug(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):pg(e,this.array)}},ol=class extends qt{constructor(e,t,i){super(new Int8Array(e),t,i)}},al=class extends qt{constructor(e,t,i){super(new Uint8Array(e),t,i)}};var cl=class extends qt{constructor(e,t,i){super(new Int16Array(e),t,i)}},qr=class extends qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},ll=class extends qt{constructor(e,t,i){super(new Int32Array(e),t,i)}},Qs=class extends qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Qe=class extends qt{constructor(e,t,i){super(new Float32Array(e),t,i)}},lL=new Qn,$c=new O,pm=new O,Di=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):lL.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$c.subVectors(e,this.center);let t=$c.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector($c,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pm.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($c.copy(e.center).add(pm)),this.expandByPoint($c.copy(e.center).sub(pm))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},uL=0,Ji=new Oe,hm=new zt,Ra=new O,$i=new Qn,Wc=new Qn,Hr=new O,Sp=new O,Tp=new O,Ot=class n extends xr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uL++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(DP(e)?Qs:qr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new st().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ji.makeRotationFromQuaternion(e),this.applyMatrix4(Ji),this}rotateX(e){return Ji.makeRotationX(e),this.applyMatrix4(Ji),this}rotateY(e){return Ji.makeRotationY(e),this.applyMatrix4(Ji),this}rotateZ(e){return Ji.makeRotationZ(e),this.applyMatrix4(Ji),this}translate(e,t,i){return Ji.makeTranslation(e,t,i),this.applyMatrix4(Ji),this}scale(e,t,i){return Ji.makeScale(e,t,i),this.applyMatrix4(Ji),this}lookAt(e){return hm.lookAt(e),hm.updateMatrix(),this.applyMatrix4(hm.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ra).negate(),this.translate(Ra.x,Ra.y,Ra.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qe(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];$i.setFromBufferAttribute(s),this.morphTargetsRelative?(Sp.addVectors(this.boundingBox.min,$i.min),Tp.addVectors(this.boundingBox.max,$i.max),this.boundingBox.expandByPoint(Sp),this.boundingBox.expandByPoint(Tp)):(this.boundingBox.expandByPoint($i.min),this.boundingBox.expandByPoint($i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if($i.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Wc.setFromBufferAttribute(a),this.morphTargetsRelative?(Sp.addVectors($i.min,Wc.min),Tp.addVectors($i.max,Wc.max),$i.expandByPoint(Sp),$i.expandByPoint(Tp)):($i.expandByPoint(Wc.min),$i.expandByPoint(Wc.max))}$i.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Hr.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Hr));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Hr.fromBufferAttribute(a,l),c&&(Ra.fromBufferAttribute(e,l),Hr.add(Ra)),r=Math.max(r,i.distanceToSquared(Hr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new qt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new O,c[P]=new O;let u=new O,p=new O,h=new O,d=new ze,f=new ze,_=new ze,g=new O,x=new O;function T(P,C,D){l[P]=l[C]=l[D]=1,u.fromBufferAttribute(i,P),p.fromBufferAttribute(i,C),h.fromBufferAttribute(i,D),d.fromBufferAttribute(s,P),f.fromBufferAttribute(s,C),_.fromBufferAttribute(s,D),p.sub(u),h.sub(u),f.sub(d),_.sub(d);let U=1/(f.x*_.y-_.x*f.y);isFinite(U)&&(g.copy(p).multiplyScalar(_.y).addScaledVector(h,-f.y).multiplyScalar(U),x.copy(h).multiplyScalar(f.x).addScaledVector(p,-_.x).multiplyScalar(U),a[P].add(g),a[C].add(g),a[D].add(g),c[P].add(x),c[C].add(x),c[D].add(x))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let P=0,C=v.length;P<C;++P){let D=v[P],U=D.start,N=D.count;for(let B=U,V=Math.min(e.count,U+N);B<V;B+=3)T(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let b=new O,I=new O,M=new O,m=new O;function S(P){M.fromBufferAttribute(r,P),m.copy(M);let C=a[P];b.copy(C),b.sub(M.multiplyScalar(M.dot(C))).normalize(),b.lengthSq()===0&&(Math.abs(m.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(m,b).normalize()),I.crossVectors(m,C);let U=I.dot(c[P])<0?-1:1;o.setXYZW(P,b.x,b.y,b.z,U)}for(let P=0,C=i.count;P<C;++P)l[P]&&S(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let r=new O,s=new O,o=new O,a=new O,c=new O,l=new O,u=new O,p=new O;if(e)for(let h=0,d=e.count;h<d;h+=3){let f=e.getX(h+0),_=e.getX(h+1),g=e.getX(h+2);r.fromBufferAttribute(t,f),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),u.subVectors(o,s),p.subVectors(r,s),u.cross(p),a.fromBufferAttribute(i,f),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),a.add(u),c.add(u),l.add(u),i.setXYZ(f,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,d=t.count;h<d;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),p.subVectors(r,s),u.cross(p),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Hr.fromBufferAttribute(e,t),Hr.normalize(),e.setXYZ(t,Hr.x,Hr.y,Hr.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,p=a.normalized,h=new l.constructor(c.length*u),d=0,f=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*u;for(let x=0;x<u;x++)h[f++]=l[d++]}return new qt(h,u,p)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,p=l.length;u<p;u++){let h=l[u],d=e(h,i);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let p=0,h=l.length;p<h;p++){let d=l[p];u.push(d.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],p=s[l];for(let h=0,d=p.length;h<d;h++)u.push(p[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let p=o[l];this.addGroup(p.start,p.count,p.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Va=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ag,this.updateRanges=[],this.version=0,this.uuid=is()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=dT(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=dT(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function dT(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=is()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var bi=new O,$a=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?ad(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)bi.fromBufferAttribute(this,t),bi.applyMatrix4(e),this.setXYZ(t,bi.x,bi.y,bi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)bi.fromBufferAttribute(this,t),bi.applyNormalMatrix(e),this.setXYZ(t,bi.x,bi.y,bi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)bi.fromBufferAttribute(this,t),bi.transformDirection(e),this.setXYZ(t,bi.x,bi.y,bi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){nl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){nl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ug(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):pg(e,this.data.array)}},dm=new O,pL=new O,hL=new st,Wi=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=dm.subVectors(i,t).cross(pL.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(dm),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||hL.getNormalMatrix(e),r=this.coplanarPoint(dm).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},dL=0,Hn=class extends xr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dL++}),this.uuid=is(),this.name="",this.type="Material",this.blending=Za,this.side=Qr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gm,this.blendDst=Hm,this.blendEquation=Vo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=Na,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bw,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zp,this.stencilZFail=Zp,this.stencilZPass=Zp,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new De().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Wi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ze().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ze().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var vs=new O,fm=new O,wp=new O,Ep=new O,jr=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=vs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vs.copy(this.origin).addScaledVector(this.direction,t),vs.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){fm.copy(e).add(t).multiplyScalar(.5),wp.copy(t).sub(e).normalize(),Ep.copy(this.origin).sub(fm);let s=e.distanceTo(t)*.5,o=-this.direction.dot(wp),a=Ep.dot(this.direction),c=-Ep.dot(wp),l=Ep.lengthSq(),u=Math.abs(1-o*o),p,h,d,f;if(u>0)if(p=o*c-a,h=o*a-c,f=s*u,p>=0)if(h>=-f)if(h<=f){let _=1/u;p*=_,h*=_,d=p*(p+o*h+2*a)+h*(o*p+h+2*c)+l}else h=s,p=Math.max(0,-(o*h+a)),d=-p*p+h*(h+2*c)+l;else h=-s,p=Math.max(0,-(o*h+a)),d=-p*p+h*(h+2*c)+l;else h<=-f?(p=Math.max(0,-(-o*s+a)),h=p>0?-s:Math.min(Math.max(-s,-c),s),d=-p*p+h*(h+2*c)+l):h<=f?(p=0,h=Math.min(Math.max(-s,-c),s),d=h*(h+2*c)+l):(p=Math.max(0,-(o*s+a)),h=p>0?s:Math.min(Math.max(-s,-c),s),d=-p*p+h*(h+2*c)+l);else h=o>0?-s:s,p=Math.max(0,-(o*h+a)),d=-p*p+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(fm).addScaledVector(wp,h),d}intersectSphere(e,t){if(e.radius<0)return null;vs.subVectors(e.center,this.origin);let i=vs.dot(this.direction),r=vs.dot(vs)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),p>=0?(a=(e.min.z-h.z)*p,c=(e.max.z-h.z)*p):(a=(e.max.z-h.z)*p,c=(e.min.z-h.z)*p),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,vs)!==null}intersectTriangle(e,t,i,r,s){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,p=e.x-o.x,h=e.y-o.y,d=e.z-o.z,f=t.x-o.x,_=t.y-o.y,g=t.z-o.z,x=i.x-o.x,T=i.y-o.y,v=i.z-o.z,b=Math.abs(c),I=Math.abs(l),M=Math.abs(u),m,S,P,C,D,U,N,B,V,Y,W,ee;if(b>=I&&b>=M?(P=c,U=p,V=f,ee=x,c>=0?(m=l,S=u,C=h,D=d,N=_,B=g,Y=T,W=v):(m=u,S=l,C=d,D=h,N=g,B=_,Y=v,W=T)):I>=M?(P=l,U=h,V=_,ee=T,l>=0?(m=u,S=c,C=d,D=p,N=g,B=f,Y=v,W=x):(m=c,S=u,C=p,D=d,N=f,B=g,Y=x,W=v)):(P=u,U=d,V=g,ee=v,u>=0?(m=c,S=l,C=p,D=h,N=f,B=_,Y=x,W=T):(m=l,S=c,C=h,D=p,N=_,B=f,Y=T,W=x)),P===0)return null;let X=m/P,oe=S/P,he=1/P,we=C-X*U,Ve=D-oe*U,te=N-X*V,xe=B-oe*V,Me=Y-X*ee,qe=W-oe*ee,fe=Me*xe-qe*te,je=we*qe-Ve*Me,tn=te*Ve-xe*we;if(r){if(fe<0||je<0||tn<0)return null}else if((fe<0||je<0||tn<0)&&(fe>0||je>0||tn>0))return null;let Fe=fe+je+tn;if(Fe===0)return null;let pt=he*(fe*U+je*V+tn*ee);return(Fe>0?pt<0:pt>0)?null:this.at(pt/Fe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ji=class extends Hn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=Cl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fT=new Oe,Ao=new jr,Ap=new Di,mT=new O,Ip=new O,Rp=new O,Cp=new O,gT=new O,xT=new O,yT=new O,Pp=new ze,Lp=new ze,Dp=new ze,mm=new xt,Op=new xt,_T=new O,Np=new O,ge=class extends zt{constructor(e=new Ot,t=new ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,s=r.attributes[e],o=r.morphAttributes[e],a=r.morphTargetsRelative;i.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(o&&c){Op.setScalar(0);for(let l=0,u=o.length;l<u;l++){let p=c[l];p!==0&&(mm.fromBufferAttribute(o[l],t),a?Op.addScaledVector(mm,p):Op.addScaledVector(mm.sub(i),p))}i.add(Op)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ap.copy(i.boundingSphere),Ap.applyMatrix4(s),Ao.copy(e.ray).recast(e.near),!(Ap.containsPoint(Ao.origin)===!1&&(Ao.intersectSphere(Ap,mT)===null||Ao.origin.distanceToSquared(mT)>(e.far-e.near)**2))&&(fT.copy(s).invert(),Ao.copy(e.ray).applyMatrix4(fT),!(i.boundingBox!==null&&Ao.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ao)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,p=s.attributes.normal,h=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,_=h.length;f<_;f++){let g=h[f],x=o[g.materialIndex],T=Math.max(g.start,d.start),v=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let b=T,I=v;b<I;b+=3){let M=a.getX(b),m=a.getX(b+1),S=a.getX(b+2);r=Fp(this,x,e,i,l,u,p,M,m,S),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let f=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let g=f,x=_;g<x;g+=3){let T=a.getX(g),v=a.getX(g+1),b=a.getX(g+2);r=Fp(this,o,e,i,l,u,p,T,v,b),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let f=0,_=h.length;f<_;f++){let g=h[f],x=o[g.materialIndex],T=Math.max(g.start,d.start),v=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let b=T,I=v;b<I;b+=3){let M=b,m=b+1,S=b+2;r=Fp(this,x,e,i,l,u,p,M,m,S),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let f=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let g=f,x=_;g<x;g+=3){let T=g,v=g+1,b=g+2;r=Fp(this,o,e,i,l,u,p,T,v,b),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function fL(n,e,t,i,r,s,o,a){let c;if(e.side===wi?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Qr,a),c===null)return null;Np.copy(a),Np.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Np);return l<t.near||l>t.far?null:{distance:l,point:Np.clone(),object:n}}function Fp(n,e,t,i,r,s,o,a,c,l){n.getVertexAttribute("position",a,Ip),n.getVertexAttribute("position",c,Rp),n.getVertexAttribute("position",l,Cp);let u=fL(n,e,t,i,Ip,Rp,Cp,_T);if(u){let p=new O;sl.getBarycoord(_T,Ip,Rp,Cp,p),r&&(n.getVertexAttribute("uv",a,Pp),n.getVertexAttribute("uv",c,Lp),n.getVertexAttribute("uv",l,Dp),u.uv=new ze().addScaledVector(Pp,p.x).addScaledVector(Lp,p.y).addScaledVector(Dp,p.z)),s&&(n.getVertexAttribute("uv1",a,Pp),n.getVertexAttribute("uv1",c,Lp),n.getVertexAttribute("uv1",l,Dp),u.uv1=new ze().addScaledVector(Pp,p.x).addScaledVector(Lp,p.y).addScaledVector(Dp,p.z)),o&&(n.getVertexAttribute("normal",a,gT),n.getVertexAttribute("normal",c,xT),n.getVertexAttribute("normal",l,yT),u.normal=new O().addScaledVector(gT,p.x).addScaledVector(xT,p.y).addScaledVector(yT,p.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new O,materialIndex:0};sl.getNormal(Ip,Rp,Cp,h.normal),u.face=h,u.barycoord=p}return u}var qc=new xt,vT=new xt,bT=new xt,MT=new xt,jc=new xt,Up=new O,gm=new Di,ST=new Oe,xm=new jr,Lo=class extends ge{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=bm,this.bindMatrix=new Oe,this.bindMatrixInverse=new Oe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Qn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Up),this.boundingBox.expandByPoint(Up)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Di),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Up),this.boundingSphere.expandByPoint(Up)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gm.copy(this.boundingSphere),gm.applyMatrix4(r),e.ray.intersectsSphere(gm)!==!1&&(ST.copy(r).invert(),xm.copy(e.ray).applyMatrix4(ST),!(this.boundingBox!==null&&xm.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,xm)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(jc.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,jc),i.x=jc.x,i.y=jc.y,i.z=jc.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new xt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===bm?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===xw?this.bindMatrixInverse.copy(this.bindMatrix).invert():Xe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;vT.fromBufferAttribute(r.attributes.skinIndex,e),bT.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(qc.copy(t),t.set(0,0,0,0)):(qc.set(t.x,t.y,t.z,1),t.set(0,0,0)),qc.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let o=bT.getComponent(s);if(o!==0){let a=vT.getComponent(s);MT.copy(qc).applyMatrix4(i.boneInverses[a]).applyMatrix4(i.bones[a].matrixWorld),t.addScaledVector(MT,o)}}return t.isVector4&&(t.w=qc.w),t.applyMatrix4(this.bindMatrixInverse)}},Ss=class extends zt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Wa=class extends Nn{constructor(e=null,t=1,i=1,r,s,o,a,c,l=en,u=en,p,h){super(null,o,a,c,l,u,r,s,p,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},TT=new Oe,mL=new Oe,Do=class n{constructor(e=[],t=[]){this.uuid=is(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Xe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Oe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Oe;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:mL;TT.multiplyMatrices(a,t[s]),TT.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Wa(t,e,e,tr,Ei);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let s=e.bones[i],o=t[s];o===void 0&&(Xe("Skeleton: No bone found with UUID:",s),o=new Ss),this.bones.push(o),this.boneInverses.push(new Oe().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=i[r];e.boneInverses.push(a.toArray())}return e}},Ts=class extends qt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ca=new Oe,wT=new Oe,kp=[],ET=new Qn,gL=new Oe,Xc=new ge,Kc=new Di,ul=class extends ge{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ts(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,gL)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ca),ET.copy(e.boundingBox).applyMatrix4(Ca),this.boundingBox.union(ET)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Di),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ca),Kc.copy(e.boundingSphere).applyMatrix4(Ca),this.boundingSphere.union(Kc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Xc.geometry=this.geometry,Xc.material=this.material,Xc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Kc.copy(this.boundingSphere),Kc.applyMatrix4(i),e.ray.intersectsSphere(Kc)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ca),wT.multiplyMatrices(i,Ca),Xc.matrixWorld=wT,Xc.raycast(e,kp);for(let o=0,a=kp.length;o<a;o++){let c=kp[o];c.instanceId=s,c.object=this,t.push(c)}kp.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ts(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Wa(new Float32Array(r*this.count),r,this.count,Ah,Ei));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;return s[c]=a,s.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Io=new Di,xL=new ze(.5,.5),Bp=new O,eo=class{constructor(e=new Wi,t=new Wi,i=new Wi,r=new Wi,s=new Wi,o=new Wi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Qi,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],p=s[5],h=s[6],d=s[7],f=s[8],_=s[9],g=s[10],x=s[11],T=s[12],v=s[13],b=s[14],I=s[15];if(r[0].setComponents(l-o,d-u,x-f,I-T).normalize(),r[1].setComponents(l+o,d+u,x+f,I+T).normalize(),r[2].setComponents(l+a,d+p,x+_,I+v).normalize(),r[3].setComponents(l-a,d-p,x-_,I-v).normalize(),i)r[4].setComponents(c,h,g,b).normalize(),r[5].setComponents(l-c,d-h,x-g,I-b).normalize();else if(r[4].setComponents(l-c,d-h,x-g,I-b).normalize(),t===Qi)r[5].setComponents(l+c,d+h,x+g,I+b).normalize();else if(t===Ua)r[5].setComponents(c,h,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Io.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Io.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Io)}intersectsSprite(e){Io.center.set(0,0,0);let t=xL.distanceTo(e.center);return Io.radius=.7071067811865476+t,Io.applyMatrix4(e.matrixWorld),this.intersectsSphere(Io)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Bp.x=r.normal.x>0?e.max.x:e.min.x,Bp.y=r.normal.y>0?e.max.y:e.min.y,Bp.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Bp)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},AT=new Oe,ch=class n{constructor(){this.coordinateSystem=Qi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];AT.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new eo),i[r].setFromProjectionMatrix(AT,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new eo),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var di=class extends Hn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new De(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},lh=new O,uh=new O,IT=new Oe,Yc=new jr,zp=new Di,ym=new O,RT=new O,ei=class extends zt{constructor(e=new Ot,t=new di){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)lh.fromBufferAttribute(t,r-1),uh.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=lh.distanceTo(uh);e.setAttribute("lineDistance",new Qe(i,1))}else Xe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),zp.copy(i.boundingSphere),zp.applyMatrix4(r),zp.radius+=s,e.ray.intersectsSphere(zp)===!1)return;IT.copy(r).invert(),Yc.copy(e.ray).applyMatrix4(IT);let a=s/r.getMaxScaleOnAxis(),c=a*a,l=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let _=d,g=f-1;_<g;_+=l){let x=u.getX(_),T=u.getX(_+1),v=Gp(this,e,Yc,c,x,T,_);v&&t.push(v)}if(this.isLineLoop){let _=u.getX(f-1),g=u.getX(d),x=Gp(this,e,Yc,c,_,g,f-1);x&&t.push(x)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let _=d,g=f-1;_<g;_+=l){let x=Gp(this,e,Yc,c,_,_+1,_);x&&t.push(x)}if(this.isLineLoop){let _=Gp(this,e,Yc,c,f-1,d,f-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Gp(n,e,t,i,r,s,o){let a=n.geometry.attributes.position;if(lh.fromBufferAttribute(a,r),uh.fromBufferAttribute(a,s),t.distanceSqToSegment(lh,uh,ym,RT)>i)return;ym.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(ym);if(!(l<e.near||l>e.far))return{distance:l,point:RT.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var CT=new O,PT=new O,Xr=class extends ei{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)CT.fromBufferAttribute(t,r),PT.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+CT.distanceTo(PT);e.setAttribute("lineDistance",new Qe(i,1))}else Xe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},pl=class extends ei{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},yr=class extends Hn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},LT=new Oe,Em=new jr,Hp=new Di,Vp=new O,ws=class extends zt{constructor(e=new Ot,t=new yr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Hp.copy(i.boundingSphere),Hp.applyMatrix4(r),Hp.radius+=s,e.ray.intersectsSphere(Hp)===!1)return;LT.copy(r).invert(),Em.copy(e.ray).applyMatrix4(LT);let a=s/r.getMaxScaleOnAxis(),c=a*a,l=i.index,p=i.attributes.position;if(l!==null){let h=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let f=h,_=d;f<_;f++){let g=l.getX(f);Vp.fromBufferAttribute(p,g),DT(Vp,g,c,r,e,t,this)}}else{let h=Math.max(0,o.start),d=Math.min(p.count,o.start+o.count);for(let f=h,_=d;f<_;f++)Vp.fromBufferAttribute(p,f),DT(Vp,f,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function DT(n,e,t,i,r,s,o){let a=Em.distanceSqToPoint(n);if(a<t){let c=new O;Em.closestPointToPoint(n,c),c.applyMatrix4(i);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var hl=class extends Nn{constructor(e=[],t=Ls,i,r,s,o,a,c,l,u){super(e,t,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Es=class extends Nn{constructor(e,t,i=Mr,r,s,o,a=en,c=en,l,u=Wr,p=1){if(u!==Wr&&u!==ns)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:p};super(h,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new za(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},dl=class extends Es{constructor(e,t=Mr,i=Ls,r,s,o=en,a=en,c,l=Wr){let u={width:e,height:e,depth:1},p=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,c,l),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},fl=class extends Nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Sn=class n extends Ot{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],p=[],h=0,d=0;f("z","y","x",-1,-1,i,t,e,o,s,0),f("z","y","x",1,-1,i,t,-e,o,s,1),f("x","z","y",1,1,e,i,t,r,o,2),f("x","z","y",1,-1,e,i,-t,r,o,3),f("x","y","z",1,-1,e,t,i,r,s,4),f("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(p,2));function f(_,g,x,T,v,b,I,M,m,S,P){let C=b/m,D=I/S,U=b/2,N=I/2,B=M/2,V=m+1,Y=S+1,W=0,ee=0,X=new O;for(let oe=0;oe<Y;oe++){let he=oe*D-N;for(let we=0;we<V;we++){let Ve=we*C-U;X[_]=Ve*T,X[g]=he*v,X[x]=B,l.push(X.x,X.y,X.z),X[_]=0,X[g]=0,X[x]=M>0?1:-1,u.push(X.x,X.y,X.z),p.push(we/m),p.push(1-oe/S),W+=1}}for(let oe=0;oe<S;oe++)for(let he=0;he<m;he++){let we=h+he+V*oe,Ve=h+he+V*(oe+1),te=h+(he+1)+V*(oe+1),xe=h+(he+1)+V*oe;c.push(we,Ve,xe),c.push(Ve,te,xe),ee+=6}a.addGroup(d,ee,P),d+=ee,h+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ti=class n extends Ot{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],p=[],h=[],d=[],f=0,_=[],g=i/2,x=0;T(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Qe(p,3)),this.setAttribute("normal",new Qe(h,3)),this.setAttribute("uv",new Qe(d,2));function T(){let b=new O,I=new O,M=0,m=(t-e)/i;for(let S=0;S<=s;S++){let P=[],C=S/s,D=C*(t-e)+e;for(let U=0;U<=r;U++){let N=U/r,B=N*c+a,V=Math.sin(B),Y=Math.cos(B);I.x=D*V,I.y=-C*i+g,I.z=D*Y,p.push(I.x,I.y,I.z),b.set(V,m,Y).normalize(),h.push(b.x,b.y,b.z),d.push(N,1-C),P.push(f++)}_.push(P)}for(let S=0;S<r;S++)for(let P=0;P<s;P++){let C=_[P][S],D=_[P+1][S],U=_[P+1][S+1],N=_[P][S+1];(e>0||P!==0)&&(u.push(C,D,N),M+=3),(t>0||P!==s-1)&&(u.push(D,U,N),M+=3)}l.addGroup(x,M,0),x+=M}function v(b){let I=f,M=new ze,m=new O,S=0,P=b===!0?e:t,C=b===!0?1:-1;for(let U=1;U<=r;U++)p.push(0,g*C,0),h.push(0,C,0),d.push(.5,.5),f++;let D=f;for(let U=0;U<=r;U++){let B=U/r*c+a,V=Math.cos(B),Y=Math.sin(B);m.x=P*Y,m.y=g*C,m.z=P*V,p.push(m.x,m.y,m.z),h.push(0,C,0),M.x=V*.5+.5,M.y=Y*.5*C+.5,d.push(M.x,M.y),f++}for(let U=0;U<r;U++){let N=I+U,B=D+U;b===!0?u.push(B,B+1,N):u.push(B+1,B,N),S+=3}l.addGroup(x,S,b===!0?1:2),x+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ph=class n extends Ot{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],o=[];a(r),l(i),u(),this.setAttribute("position",new Qe(s,3)),this.setAttribute("normal",new Qe(s.slice(),3)),this.setAttribute("uv",new Qe(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(T){let v=new O,b=new O,I=new O;for(let M=0;M<t.length;M+=3)d(t[M+0],v),d(t[M+1],b),d(t[M+2],I),c(v,b,I,T)}function c(T,v,b,I){let M=I+1,m=[];for(let S=0;S<=M;S++){m[S]=[];let P=T.clone().lerp(b,S/M),C=v.clone().lerp(b,S/M),D=M-S;for(let U=0;U<=D;U++)U===0&&S===M?m[S][U]=P:m[S][U]=P.clone().lerp(C,U/D)}for(let S=0;S<M;S++)for(let P=0;P<2*(M-S)-1;P++){let C=Math.floor(P/2);P%2===0?(h(m[S][C+1]),h(m[S+1][C]),h(m[S][C])):(h(m[S][C+1]),h(m[S+1][C+1]),h(m[S+1][C]))}}function l(T){let v=new O;for(let b=0;b<s.length;b+=3)v.x=s[b+0],v.y=s[b+1],v.z=s[b+2],v.normalize().multiplyScalar(T),s[b+0]=v.x,s[b+1]=v.y,s[b+2]=v.z}function u(){let T=new O;for(let v=0;v<s.length;v+=3){T.x=s[v+0],T.y=s[v+1],T.z=s[v+2];let b=g(T)/2/Math.PI+.5,I=x(T)/Math.PI+.5;o.push(b,1-I)}f(),p()}function p(){for(let T=0;T<o.length;T+=6){let v=o[T+0],b=o[T+2],I=o[T+4],M=Math.max(v,b,I),m=Math.min(v,b,I);M>.9&&m<.1&&(v<.2&&(o[T+0]+=1),b<.2&&(o[T+2]+=1),I<.2&&(o[T+4]+=1))}}function h(T){s.push(T.x,T.y,T.z)}function d(T,v){let b=T*3;v.x=e[b+0],v.y=e[b+1],v.z=e[b+2]}function f(){let T=new O,v=new O,b=new O,I=new O,M=new ze,m=new ze,S=new ze;for(let P=0,C=0;P<s.length;P+=9,C+=6){T.set(s[P+0],s[P+1],s[P+2]),v.set(s[P+3],s[P+4],s[P+5]),b.set(s[P+6],s[P+7],s[P+8]),M.set(o[C+0],o[C+1]),m.set(o[C+2],o[C+3]),S.set(o[C+4],o[C+5]),I.copy(T).add(v).add(b).divideScalar(3);let D=g(I);_(M,C+0,T,D),_(m,C+2,v,D),_(S,C+4,b,D)}}function _(T,v,b,I){I<0&&T.x===1&&(o[v]=T.x-1),b.x===0&&b.z===0&&(o[v]=I/2/Math.PI+.5)}function g(T){return Math.atan2(T.z,-T.x)}function x(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var ml=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let u=i[r],h=i[r+1]-u,d=(o-u)/h;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new ze:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new O,r=[],s=[],o=[],a=new O,c=new Oe;for(let d=0;d<=e;d++){let f=d/e;r[d]=this.getTangentAt(f,new O)}s[0]=new O,o[0]=new O;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),p=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=l&&(l=u,i.set(1,0,0)),p<=l&&(l=p,i.set(0,1,0)),h<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(ft(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,f))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(ft(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let f=1;f<=e;f++)s[f].applyMatrix4(c.makeRotationAxis(r[f],d*f)),o[f].crossVectors(r[f],s[f])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function yL(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=Lw(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(i&&(s=SL(n,e,s,t)),n.length>80*t){a=n[0],c=n[1];let u=a,p=c;for(let h=t;h<r;h+=t){let d=n[h],f=n[h+1];d<a&&(a=d),f<c&&(c=f),d>u&&(u=d),f>p&&(p=f)}l=Math.max(u-a,p-c),l=l!==0?32767/l:0}return gl(s,o,t,a,c,l,0),o}function Lw(n,e,t,i,r){let s;if(r===OL(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=OT(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=OT(o/i|0,n[o],n[o+1],s);return s&&qa(s,s.next)&&(yl(s),s=s.next),s}function Oo(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(qa(t,t.next)||mn(t.prev,t,t.next)===0)){if(yl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function gl(n,e,t,i,r,s,o){if(!n)return;!o&&s&&IL(n,i,r,s);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(s?vL(n,i,r,s):_L(n)){e.push(c.i,n.i,l.i),yl(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=bL(Oo(n),e),gl(n,e,t,i,r,s,2)):o===2&&ML(n,e,t,i,r,s):gl(Oo(n),e,t,i,r,s,1);break}}}function _L(n){let e=n.prev,t=n,i=n.next;if(mn(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(r,s,o),p=Math.min(a,c,l),h=Math.max(r,s,o),d=Math.max(a,c,l),f=i.next;for(;f!==e;){if(f.x>=u&&f.x<=h&&f.y>=p&&f.y<=d&&Zc(r,a,s,c,o,l,f.x,f.y)&&mn(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function vL(n,e,t,i){let r=n.prev,s=n,o=n.next;if(mn(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,u=r.y,p=s.y,h=o.y,d=Math.min(a,c,l),f=Math.min(u,p,h),_=Math.max(a,c,l),g=Math.max(u,p,h),x=Am(d,f,e,t,i),T=Am(_,g,e,t,i),v=n.prevZ,b=n.nextZ;for(;v&&v.z>=x&&b&&b.z<=T;){if(v.x>=d&&v.x<=_&&v.y>=f&&v.y<=g&&v!==r&&v!==o&&Zc(a,u,c,p,l,h,v.x,v.y)&&mn(v.prev,v,v.next)>=0||(v=v.prevZ,b.x>=d&&b.x<=_&&b.y>=f&&b.y<=g&&b!==r&&b!==o&&Zc(a,u,c,p,l,h,b.x,b.y)&&mn(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;v&&v.z>=x;){if(v.x>=d&&v.x<=_&&v.y>=f&&v.y<=g&&v!==r&&v!==o&&Zc(a,u,c,p,l,h,v.x,v.y)&&mn(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;b&&b.z<=T;){if(b.x>=d&&b.x<=_&&b.y>=f&&b.y<=g&&b!==r&&b!==o&&Zc(a,u,c,p,l,h,b.x,b.y)&&mn(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function bL(n,e){let t=n;do{let i=t.prev,r=t.next.next;!qa(i,r)&&Ow(i,t,t.next,r)&&xl(i,r)&&xl(r,i)&&(e.push(i.i,t.i,r.i),yl(t),yl(t.next),t=n=r),t=t.next}while(t!==n);return Oo(t)}function ML(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&PL(o,a)){let c=Nw(o,a);o=Oo(o,o.next),c=Oo(c,c.next),gl(o,e,t,i,r,s,0),gl(c,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function SL(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,c=s<o-1?e[s+1]*i:n.length,l=Lw(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(CL(l))}r.sort(TL);for(let s=0;s<r.length;s++)t=wL(r[s],t);return t}function TL(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function wL(n,e){let t=EL(n,e);if(!t)return e;let i=Nw(t,n);return Oo(i,i.next),Oo(t,t.next)}function EL(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(qa(n,t))return t;do{if(qa(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let p=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=i&&p>s&&(s=p,o=t.x<t.next.x?t:t.next,p===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&Dw(r<l?i:s,r,c,l,r<l?s:i,r,t.x,t.y)){let p=Math.abs(r-t.y)/(i-t.x);xl(t,n)&&(p<u||p===u&&(t.x>o.x||t.x===o.x&&AL(o,t)))&&(o=t,u=p)}t=t.next}while(t!==a);return o}function AL(n,e){return mn(n.prev,n,e.prev)<0&&mn(e.next,n,n.next)<0}function IL(n,e,t,i){let r=n;do r.z===0&&(r.z=Am(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,RL(r)}function RL(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Am(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function CL(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Dw(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Zc(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&Dw(n,e,t,i,r,s,o,a)}function PL(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!LL(n,e)&&(xl(n,e)&&xl(e,n)&&DL(n,e)&&(mn(n.prev,n,e.prev)||mn(n,e.prev,e))||qa(n,e)&&mn(n.prev,n,n.next)>0&&mn(e.prev,e,e.next)>0)}function mn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function qa(n,e){return n.x===e.x&&n.y===e.y}function Ow(n,e,t,i){let r=Wp(mn(n,e,t)),s=Wp(mn(n,e,i)),o=Wp(mn(t,i,n)),a=Wp(mn(t,i,e));return!!(r!==s&&o!==a||r===0&&$p(n,t,e)||s===0&&$p(n,i,e)||o===0&&$p(t,n,i)||a===0&&$p(t,e,i))}function $p(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Wp(n){return n>0?1:n<0?-1:0}function LL(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Ow(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function xl(n,e){return mn(n.prev,n,n.next)<0?mn(n,e,n.next)>=0&&mn(n,n.prev,e)>=0:mn(n,e,n.prev)<0||mn(n,n.next,e)<0}function DL(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Nw(n,e){let t=Im(n.i,n.x,n.y),i=Im(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function OT(n,e,t,i){let r=Im(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function yl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Im(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function OL(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var Rm=class{static triangulate(e,t,i=2){return yL(e,t,i)}},_l=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];NT(e),FT(i,e);let o=e.length;t.forEach(NT);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,FT(i,t[c]);let a=Rm.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function NT(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function FT(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var to=class n extends ph{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},No=class n extends Ot{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,p=e/a,h=t/c,d=[],f=[],_=[],g=[];for(let x=0;x<u;x++){let T=x*h-o;for(let v=0;v<l;v++){let b=v*p-s;f.push(b,-T,0),_.push(0,0,1),g.push(v/a),g.push(1-x/c)}}for(let x=0;x<c;x++)for(let T=0;T<a;T++){let v=T+l*x,b=T+l*(x+1),I=T+1+l*(x+1),M=T+1+l*x;d.push(v,b,M),d.push(b,I,M)}this.setIndex(d),this.setAttribute("position",new Qe(f,3)),this.setAttribute("normal",new Qe(_,3)),this.setAttribute("uv",new Qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var vl=class n extends Ot{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],p=new O,h=new O,d=[],f=[],_=[],g=[];for(let x=0;x<=i;x++){let T=[],v=x/i,b=o+v*a,I=e*Math.cos(b),M=Math.sqrt(e*e-I*I),m=0;x===0&&o===0?m=.5/t:x===i&&c===Math.PI&&(m=-.5/t);for(let S=0;S<=t;S++){let P=S/t,C=r+P*s;p.x=-M*Math.cos(C),p.y=I,p.z=M*Math.sin(C),f.push(p.x,p.y,p.z),h.copy(p).normalize(),_.push(h.x,h.y,h.z),g.push(P+m,1-v),T.push(l++)}u.push(T)}for(let x=0;x<i;x++)for(let T=0;T<t;T++){let v=u[x][T+1],b=u[x][T],I=u[x+1][T],M=u[x+1][T+1];(x!==0||o>0)&&d.push(v,b,M),(x!==i-1||c<Math.PI)&&d.push(b,I,M)}this.setIndex(d),this.setAttribute("position",new Qe(f,3)),this.setAttribute("normal",new Qe(_,3)),this.setAttribute("uv",new Qe(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var As=class n extends Ot{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);let c=[],l=[],u=[],p=[],h=new O,d=new O,f=new O;for(let _=0;_<=i;_++){let g=o+_/i*a;for(let x=0;x<=r;x++){let T=x/r*s;d.x=(e+t*Math.cos(g))*Math.cos(T),d.y=(e+t*Math.cos(g))*Math.sin(T),d.z=t*Math.sin(g),l.push(d.x,d.y,d.z),h.x=e*Math.cos(T),h.y=e*Math.sin(T),f.subVectors(d,h).normalize(),u.push(f.x,f.y,f.z),p.push(x/r),p.push(_/i)}}for(let _=1;_<=i;_++)for(let g=1;g<=r;g++){let x=(r+1)*_+g-1,T=(r+1)*(_-1)+g-1,v=(r+1)*(_-1)+g,b=(r+1)*_+g;c.push(x,T,b),c.push(T,v,b)}this.setIndex(c),this.setAttribute("position",new Qe(l,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function qo(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(UT(r))r.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(UT(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function fi(n){let e={};for(let t=0;t<n.length;t++){let i=qo(n[t]);for(let r in i)e[r]=i[r]}return e}function UT(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function NL(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function hg(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var Fw={clone:qo,merge:fi},FL=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,UL=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kr=class extends Hn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=FL,this.fragmentShader=UL,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qo(e.uniforms),this.uniformsGroups=NL(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new De().setHex(r.value);break;case"v2":this.uniforms[i].value=new ze().fromArray(r.value);break;case"v3":this.uniforms[i].value=new O().fromArray(r.value);break;case"v4":this.uniforms[i].value=new xt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new st().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Oe().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},hh=class extends Kr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Is=class extends Hn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tc,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ti=class extends Is{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ze(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new De(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new De(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new De(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ft(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return er('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){er('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Yr=class extends Hn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new De(16777215),this.specular=new De(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tc,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=Cl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var bl=class extends Hn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tc,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=Cl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dh=class extends Hn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_w,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fh=class extends Hn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Js(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Jc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function kL(n){function e(r,s){return n[r]-n[s]}let t=n.length,i=new Array(t);for(let r=0;r!==t;++r)i[r]=r;return i.sort(e),i}function kT(n,e,t){let i=n.length,r=new n.constructor(i);for(let s=0,o=0;o!==i;++s){let a=t[s]*e;for(let c=0;c!==e;++c)r[o++]=n[a+c]}return r}function BL(n,e,t,i){let r=1,s=n[0];for(;s!==void 0&&s[i]===void 0;)s=n[r++];if(s===void 0)return;let o=s[i];if(o!==void 0)if(Array.isArray(o))do o=s[i],o!==void 0&&(e.push(s.time),t.push(...o)),s=n[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[i],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=n[r++];while(s!==void 0);else do o=s[i],o!==void 0&&(e.push(s.time),t.push(o)),s=n[r++];while(s!==void 0)}var Zr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},mh=class extends Zr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sm,endingEnd:Sm}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Tm:s=e,a=2*t-i;break;case wm:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Tm:o=e,c=2*i-t;break;case wm:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,p=this._offsetNext,h=this._weightPrev,d=this._weightNext,f=(i-t)/(r-t),_=f*f,g=_*f,x=-h*g+2*h*_-h*f,T=(1+h)*g+(-1.5-2*h)*_+(-.5+h)*f+1,v=(-1-d)*g+(1.5+d)*_+.5*f,b=d*g-d*_;for(let I=0;I!==a;++I)s[I]=x*o[u+I]+T*o[l+I]+v*o[c+I]+b*o[p+I];return s}},gh=class extends Zr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(r-t),p=1-u;for(let h=0;h!==a;++h)s[h]=o[l+h]*p+o[c+h]*u;return s}},xh=class extends Zr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},yh=class extends Zr{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,p=this.outTangents;if(!u||!p){let f=(i-t)/(r-t),_=1-f;for(let g=0;g!==a;++g)s[g]=o[l+g]*_+o[c+g]*f;return s}let h=a*2,d=e-1;for(let f=0;f!==a;++f){let _=o[l+f],g=o[c+f],x=d*h+f*2,T=p[x],v=p[x+1],b=e*h+f*2,I=u[b],M=u[b+1],m=GL(i,t,T,I,r);s[f]=Uw(m,_,v,M,g)}return s}};function Uw(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function zL(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function GL(n,e,t,i,r){let s=(n-e)/(r-e);for(let o=0;o<8;o++){let a=Uw(s,e,t,i,r)-n;if(Math.abs(a)<1e-10)break;let c=zL(s,e,t,i,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-a/c))}return s}var Oi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Js(t,this.TimeBufferType),this.values=Js(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Js(e.times,Array),values:Js(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Jc(e.settings)&&(i.settings={inTangents:Js(e.settings.inTangents,Array),outTangents:Js(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new xh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new mh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ro:t=this.InterpolantFactoryMethodDiscrete;break;case Co:t=this.InterpolantFactoryMethodLinear;break;case Yp:t=this.InterpolantFactoryMethodSmooth;break;case Mm:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Xe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ro;case this.InterpolantFactoryMethodLinear:return Co;case this.InterpolantFactoryMethodSmooth:return Yp;case this.InterpolantFactoryMethodBezier:return Mm}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Jc(this.settings)&&(BT(this.settings.inTangents,e),BT(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Jc(this.settings)&&(zT(this.settings.inTangents,e),zT(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(nt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(nt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){nt("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){nt("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&NP(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){nt("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Yp,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let p=a*i,h=p-i,d=p+i;for(let f=0;f!==i;++f){let _=t[p+f];if(_!==t[h+f]||_!==t[d+f]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let p=a*i,h=o*i;for(let d=0;d!==i;++d)t[h+d]=t[p+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Jc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function BT(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function zT(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Oi.prototype.ValueTypeName="";Oi.prototype.TimeBufferType=Float32Array;Oi.prototype.ValueBufferType=Float32Array;Oi.prototype.DefaultInterpolation=Co;var Rs=class extends Oi{constructor(e,t,i){super(e,t,i)}};Rs.prototype.ValueTypeName="bool";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=Ro;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends Oi{constructor(e,t,i,r){super(e,t,i,r)}};Ml.prototype.ValueTypeName="color";var _r=class extends Oi{constructor(e,t,i,r){super(e,t,i,r)}};_r.prototype.ValueTypeName="number";var _h=class extends Zr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)Pt.slerpFlat(s,0,o,l-a,o,l,c);return s}},vr=class extends Oi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new _h(this.times,this.values,this.getValueSize(),e)}};vr.prototype.ValueTypeName="quaternion";vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Cs=class extends Oi{constructor(e,t,i){super(e,t,i)}};Cs.prototype.ValueTypeName="string";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=Ro;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Jr=class extends Oi{constructor(e,t,i,r){super(e,t,i,r)}};Jr.prototype.ValueTypeName="vector";var Fo=class{constructor(e="",t=-1,i=[],r=yw){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=is(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,r=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(VL(i[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=i.length;s!==o;++s)t.push(Oi.toJSON(i[s]));return r}static CreateFromMorphTargetSequence(e,t,i,r){let s=t.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);let u=kL(c);c=kT(c,1,u),l=kT(l,1,u),!r&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new _r(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(s);if(u&&u.length>1){let p=u[1],h=r[p];h||(r[p]=h=[]),h.push(l)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,i));return o}resetDuration(){let e=this.tracks,t=0;for(let i=0,r=e.length;i!==r;++i){let s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function HL(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return _r;case"vector":case"vector2":case"vector3":case"vector4":return Jr;case"color":return Ml;case"quaternion":return vr;case"bool":case"boolean":return Rs;case"string":return Cs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function VL(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=HL(n.type);if(n.times===void 0){let i=[],r=[];BL(n.keys,i,r,"value"),n.times=i,n.values=r}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),Jc(n.settings)&&(t.settings={inTangents:Js(n.settings.inTangents,Float32Array),outTangents:Js(n.settings.outTangents,Float32Array)}),t}var $r={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(GT(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!GT(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function GT(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var vh=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,p){return l.push(u,p),this},this.removeHandler=function(u){let p=l.indexOf(u);return p!==-1&&l.splice(p,2),this},this.getHandler=function(u){for(let p=0,h=l.length;p<h;p+=2){let d=l[p],f=l[p+1];if(d.global&&(d.lastIndex=0),d.test(u))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},kw=new vh,Fn=class{constructor(e){this.manager=e!==void 0?e:kw,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Fn.DEFAULT_MATERIAL_NAME="__DEFAULT";var bs={},Cm=class extends Error{constructor(e,t){super(e),this.response=t}},Ni=class extends Fn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=$r.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(bs[e]!==void 0){bs[e].push({onLoad:t,onProgress:i,onError:r});return}bs[e]=[],bs[e].push({onLoad:t,onProgress:i,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Xe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=bs[e],p=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=h?parseInt(h):0,f=d!==0,_=0,g=new ReadableStream({start(x){T();function T(){p.read().then(({done:v,value:b})=>{if(v)x.close();else{_+=b.byteLength;let I=new ProgressEvent("progress",{lengthComputable:f,loaded:_,total:d});for(let M=0,m=u.length;M<m;M++){let S=u[M];S.onProgress&&S.onProgress(I)}x.enqueue(b),T()}},v=>{x.error(v)})}}});return new Response(g)}else throw new Cm(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let p=/charset="?([^;"\s]*)"?/i.exec(a),h=p&&p[1]?p[1].toLowerCase():void 0,d=new TextDecoder(h);return l.arrayBuffer().then(f=>d.decode(f))}}}).then(l=>{$r.add(`file:${e}`,l);let u=bs[e];delete bs[e];for(let p=0,h=u.length;p<h;p++){let d=u[p];d.onLoad&&d.onLoad(l)}}).catch(l=>{let u=bs[e];if(u===void 0)throw this.manager.itemError(e),l;delete bs[e];for(let p=0,h=u.length;p<h;p++){let d=u[p];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Pa=new WeakMap,bh=class extends Fn{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=$r.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let p=Pa.get(o);p===void 0&&(p=[],Pa.set(o,p)),p.push({onLoad:t,onError:r})}return o}let a=ka("img");function c(){u(),t&&t(this);let p=Pa.get(this)||[];for(let h=0;h<p.length;h++){let d=p[h];d.onLoad&&d.onLoad(this)}Pa.delete(this),s.manager.itemEnd(e)}function l(p){u(),r&&r(p),$r.remove(`image:${e}`);let h=Pa.get(this)||[];for(let d=0;d<h.length;d++){let f=h[d];f.onError&&f.onError(p)}Pa.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),$r.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Uo=class extends Fn{constructor(e){super(e)}load(e,t,i,r){let s=new Nn,o=new bh(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},no=class extends zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Sl=class extends no{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},_m=new Oe,HT=new O,VT=new O,ja=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.mapType=Ui,this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new eo,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;HT.setFromMatrixPosition(e.matrixWorld),t.position.copy(HT),VT.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(VT),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){_m.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(_m,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,c=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===Ua||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(_m)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},qp=new O,jp=new Pt,Vr=new O,Tl=class extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=Qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(qp,jp,Vr),Vr.x===1&&Vr.y===1&&Vr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qp,jp,Vr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(qp,jp,Vr),Vr.x===1&&Vr.y===1&&Vr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qp,jp,Vr.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Zs=new O,$T=new ze,WT=new ze,In=class extends Tl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Po*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Qc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Po*2*Math.atan(Math.tan(Qc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Zs.x,Zs.y).multiplyScalar(-e/Zs.z),Zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Zs.x,Zs.y).multiplyScalar(-e/Zs.z)}getViewSize(e,t){return this.getViewBounds(e,$T,WT),t.subVectors(WT,$T)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Qc*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Pm=class extends ja{constructor(){super(new In(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=Po*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ko=class extends no{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Pm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Lm=class extends ja{constructor(){super(new In(90,1,.5,500)),this.isPointLightShadow=!0}},io=class extends no{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Lm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Bo=class extends Tl{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Dm=class extends ja{constructor(){super(new Bo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ps=class extends no{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zt.DEFAULT_UP),this.updateMatrix(),this.target=new zt,this.shadow=new Dm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},wl=class extends no{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var br=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var vm=new WeakMap,El=class extends Fn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Xe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Xe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=$r.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(l=>{vm.has(o)===!0?(r&&r(vm.get(o)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(l),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(l){return $r.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){r&&r(l),vm.set(c,l),$r.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});$r.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var La=-90,Da=1,Xa=class extends zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new In(La,Da,e,t);r.layers=this.layers,this.add(r);let s=new In(La,Da,e,t);s.layers=this.layers,this.add(s);let o=new In(La,Da,e,t);o.layers=this.layers,this.add(o);let a=new In(La,Da,e,t);a.layers=this.layers,this.add(a);let c=new In(La,Da,e,t);c.layers=this.layers,this.add(c);let l=new In(La,Da,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===Qi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ua)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,p=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(p,h,d),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},Mh=class extends In{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var dg="\\[\\]\\.:\\/",$L=new RegExp("["+dg+"]","g"),fg="[^"+dg+"]",WL="[^"+dg.replace("\\.","")+"]",qL=/((?:WC+[\/:])*)/.source.replace("WC",fg),jL=/(WCOD+)?/.source.replace("WCOD",WL),XL=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fg),KL=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fg),YL=new RegExp("^"+qL+jL+XL+KL+"$"),ZL=["material","materials","bones","map"],Xp=["__proto__","constructor","prototype"],Om=class{constructor(e,t,i){let r=i||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},kt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($L,"")}static parseTrackName(e){let t=YL.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);ZL.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Xp.includes(i)||Xp.includes(t.objectIndex)||Xp.includes(r)||Xp.includes(s)){nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;nt("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(o[s]===void 0){nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=Om;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fxe=new Float32Array(1);var qT=new Oe,zo=class{constructor(e,t,i=0,r=1/0){this.ray=new jr(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Ga,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):nt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return qT.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qT),this}intersectObject(e,t=!0,i=[]){return Nm(e,this,i,t),i.sort(jT),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Nm(e[r],this,i,t);return i.sort(jT),i}};function jT(n,e){return n.distance-e.distance}function Nm(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)Nm(s[o],e,t,!0)}}var Ka=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ft(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(ft(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Fm=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};var Al=class extends Xr{constructor(e=10,t=10,i=4473924,r=8947848){i=new De(i),r=new De(r);let s=t/2,o=e/t,a=e/2,c=[],l=[];for(let h=0,d=0,f=-a;h<=t;h++,f+=o){c.push(-a,0,f,a,0,f),c.push(f,0,-a,f,0,a);let _=h===s?i:r;_.toArray(l,d),d+=3,_.toArray(l,d),d+=3,_.toArray(l,d),d+=3,_.toArray(l,d),d+=3}let u=new Ot;u.setAttribute("position",new Qe(c,3)),u.setAttribute("color",new Qe(l,3));let p=new di({vertexColors:!0,toneMapped:!1});super(u,p),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var Kp=new Qn,Il=class extends Xr{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=new Float32Array(24),s=new Ot;s.setIndex(new qt(i,1)),s.setAttribute("position",new qt(r,3)),super(s,new di({color:t,toneMapped:!1})),this.object=e,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&Kp.setFromObject(this.object),Kp.isEmpty())return;let e=Kp.min,t=Kp.max,i=this.geometry.attributes.position,r=i.array;r[0]=t.x,r[1]=t.y,r[2]=t.z,r[3]=e.x,r[4]=t.y,r[5]=t.z,r[6]=e.x,r[7]=e.y,r[8]=t.z,r[9]=t.x,r[10]=e.y,r[11]=t.z,r[12]=t.x,r[13]=t.y,r[14]=e.z,r[15]=e.x,r[16]=t.y,r[17]=e.z,r[18]=e.x,r[19]=e.y,r[20]=e.z,r[21]=t.x,r[22]=e.y,r[23]=e.z,i.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(e){return this.object=e,this.update(),this}copy(e,t){return super.copy(e,t),this.object=e.object,this}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var Go=class extends xr{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function mg(n,e,t,i){let r=JL(i);switch(t){case tg:return n*e;case Ah:return n*e/r.components*r.byteLength;case Ih:return n*e/r.components*r.byteLength;case ao:return n*e*2/r.components*r.byteLength;case Rh:return n*e*2/r.components*r.byteLength;case ng:return n*e*3/r.components*r.byteLength;case tr:return n*e*4/r.components*r.byteLength;case Ch:return n*e*4/r.components*r.byteLength;case Dl:case Ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Nl:case Fl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Lh:case Oh:return Math.max(n,16)*Math.max(e,8)/4;case Ph:case Dh:return Math.max(n,8)*Math.max(e,8)/2;case Nh:case Fh:case kh:case Bh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Uh:case Ul:case zh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Gh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Hh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Vh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case $h:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Wh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case qh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case jh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Xh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Kh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Yh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Zh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Jh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Qh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ed:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case td:case nd:case id:return Math.ceil(n/4)*Math.ceil(e/4)*16;case rd:case sd:return Math.ceil(n/4)*Math.ceil(e/4)*8;case kl:case od:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function JL(n){switch(n){case Ui:case Zm:return{byteLength:1,components:1};case Qa:case Jm:case Sr:return{byteLength:2,components:1};case wh:case Eh:return{byteLength:2,components:4};case Mr:case Th:case Ei:return{byteLength:4,components:1};case Qm:case eg:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function oE(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function e3(n){let e=new WeakMap;function t(c,l){let u=c.array,p=c.usage,h=u.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,u,p),c.onUploadCallback();let f;if(u instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)f=n.HALF_FLOAT;else if(u instanceof Uint16Array)f=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)f=n.SHORT;else if(u instanceof Uint32Array)f=n.UNSIGNED_INT;else if(u instanceof Int32Array)f=n.INT;else if(u instanceof Int8Array)f=n.BYTE;else if(u instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:f,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:h}}function i(c,l,u){let p=l.array,h=l.updateRanges;if(n.bindBuffer(u,c),h.length===0)n.bufferSubData(u,0,p);else{h.sort(r);let d=0;for(let f=1;f<h.length;f++){let _=h[d],g=h[f];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,h[d]=g)}h.length=d+1;for(let f=0,_=h.length;f<_;f++){let g=h[f];n.bufferSubData(u,g.start*p.BYTES_PER_ELEMENT,p,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(c,l){return c.start-l.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let p=e.get(c);(!p||p.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,l),u.version=c.version}}return{get:s,remove:o,update:a}}var t3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,n3=`#ifdef USE_ALPHAHASH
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
#endif`,i3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,s3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,o3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,a3=`#ifdef USE_AOMAP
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
#endif`,c3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,l3=`#ifdef USE_BATCHING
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
#endif`,u3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,p3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,d3=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,f3=`#ifdef USE_IRIDESCENCE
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
#endif`,m3=`#ifdef USE_BUMPMAP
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
#endif`,g3=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,x3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,y3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,v3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,b3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,M3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,S3=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,T3=`#define PI 3.141592653589793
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
} // validated`,w3=`vec3 transformedNormal = objectNormal;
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
#endif`,E3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,A3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,I3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,R3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,C3="gl_FragColor = linearToOutputTexel( gl_FragColor );",P3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,L3=`#ifdef USE_ENVMAP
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
#endif`,D3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,O3=`#ifdef USE_ENVMAP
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
#endif`,N3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,F3=`#ifdef USE_ENVMAP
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
#endif`,U3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,B3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,z3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,G3=`#ifdef USE_GRADIENTMAP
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
}`,H3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,V3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,W3=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,q3=`#ifdef USE_ANISOTROPY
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
#endif`,j3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,X3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,K3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Y3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Z3=`PhysicalMaterial material;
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
#endif`,J3=`uniform sampler2D dfgLUT;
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
}`,Q3=`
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
#endif`,eD=`#if defined( RE_IndirectDiffuse )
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
#endif`,tD=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,nD=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,iD=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rD=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sD=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oD=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,aD=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cD=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lD=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,uD=`#if defined( USE_POINTS_UV )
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
#endif`,pD=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hD=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dD=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fD=`#if defined( USE_MORPHCOLORS )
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
#endif`,mD=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gD=`#ifdef USE_MORPHTARGETS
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
#endif`,xD=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yD=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_D=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vD=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bD=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,MD=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,SD=`#ifdef USE_NORMALMAP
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
#endif`,TD=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wD=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ED=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,AD=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ID=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,RD=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,CD=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,PD=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,LD=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,DD=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,OD=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ND=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,FD=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,UD=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kD=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,BD=`float getShadowMask() {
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
}`,zD=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,GD=`#ifdef USE_SKINNING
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
#endif`,HD=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,VD=`#ifdef USE_SKINNING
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
#endif`,$D=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,WD=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qD=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jD=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,XD=`#ifdef USE_TRANSMISSION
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
#endif`,KD=`#ifdef USE_TRANSMISSION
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
#endif`,YD=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ZD=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,JD=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,QD=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,e2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t2=`uniform sampler2D t2D;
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
}`,n2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i2=`uniform float backgroundBlurriness;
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
}`,r2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o2=`#include <common>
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
}`,a2=`#if DEPTH_PACKING == 3200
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
}`,c2=`#define DISTANCE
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
}`,l2=`#define DISTANCE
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
}`,u2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,p2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h2=`uniform float scale;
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
}`,d2=`uniform vec3 diffuse;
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
}`,f2=`#include <common>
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
}`,m2=`uniform vec3 diffuse;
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
}`,g2=`#define LAMBERT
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
}`,x2=`#define LAMBERT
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
}`,y2=`#define MATCAP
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
}`,_2=`#define MATCAP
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
}`,v2=`#define NORMAL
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
}`,b2=`#define NORMAL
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
}`,M2=`#define PHONG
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
}`,S2=`#define PHONG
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
}`,T2=`#define STANDARD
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
}`,w2=`#define STANDARD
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
}`,E2=`#define TOON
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
}`,A2=`#define TOON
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
}`,I2=`uniform float size;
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
}`,R2=`uniform vec3 diffuse;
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
}`,C2=`#include <common>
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
}`,P2=`uniform vec3 color;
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
}`,L2=`uniform float rotation;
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
}`,D2=`uniform vec3 diffuse;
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
}`,Mt={alphahash_fragment:t3,alphahash_pars_fragment:n3,alphamap_fragment:i3,alphamap_pars_fragment:r3,alphatest_fragment:s3,alphatest_pars_fragment:o3,aomap_fragment:a3,aomap_pars_fragment:c3,batching_pars_vertex:l3,batching_vertex:u3,begin_vertex:p3,beginnormal_vertex:h3,bsdfs:d3,iridescence_fragment:f3,bumpmap_pars_fragment:m3,clipping_planes_fragment:g3,clipping_planes_pars_fragment:x3,clipping_planes_pars_vertex:y3,clipping_planes_vertex:_3,color_fragment:v3,color_pars_fragment:b3,color_pars_vertex:M3,color_vertex:S3,common:T3,defaultnormal_vertex:w3,displacementmap_pars_vertex:E3,displacementmap_vertex:A3,emissivemap_fragment:I3,emissivemap_pars_fragment:R3,colorspace_fragment:C3,colorspace_pars_fragment:P3,envmap_fragment:L3,envmap_common_pars_fragment:D3,envmap_pars_fragment:O3,envmap_pars_vertex:N3,envmap_physical_pars_fragment:q3,envmap_vertex:F3,fog_vertex:U3,fog_pars_vertex:k3,fog_fragment:B3,fog_pars_fragment:z3,gradientmap_pars_fragment:G3,lightmap_pars_fragment:H3,lights_lambert_fragment:V3,lights_lambert_pars_fragment:$3,lights_pars_begin:W3,lights_toon_fragment:j3,lights_toon_pars_fragment:X3,lights_phong_fragment:K3,lights_phong_pars_fragment:Y3,lights_physical_fragment:Z3,lights_physical_pars_fragment:J3,lights_fragment_begin:Q3,lights_fragment_maps:eD,lights_fragment_end:tD,lightprobes_pars_fragment:nD,logdepthbuf_fragment:iD,logdepthbuf_pars_fragment:rD,logdepthbuf_pars_vertex:sD,logdepthbuf_vertex:oD,map_fragment:aD,map_pars_fragment:cD,map_particle_fragment:lD,map_particle_pars_fragment:uD,metalnessmap_fragment:pD,metalnessmap_pars_fragment:hD,morphinstance_vertex:dD,morphcolor_vertex:fD,morphnormal_vertex:mD,morphtarget_pars_vertex:gD,morphtarget_vertex:xD,normal_fragment_begin:yD,normal_fragment_maps:_D,normal_pars_fragment:vD,normal_pars_vertex:bD,normal_vertex:MD,normalmap_pars_fragment:SD,clearcoat_normal_fragment_begin:TD,clearcoat_normal_fragment_maps:wD,clearcoat_pars_fragment:ED,iridescence_pars_fragment:AD,opaque_fragment:ID,packing:RD,premultiplied_alpha_fragment:CD,project_vertex:PD,dithering_fragment:LD,dithering_pars_fragment:DD,roughnessmap_fragment:OD,roughnessmap_pars_fragment:ND,shadowmap_pars_fragment:FD,shadowmap_pars_vertex:UD,shadowmap_vertex:kD,shadowmask_pars_fragment:BD,skinbase_vertex:zD,skinning_pars_vertex:GD,skinning_vertex:HD,skinnormal_vertex:VD,specularmap_fragment:$D,specularmap_pars_fragment:WD,tonemapping_fragment:qD,tonemapping_pars_fragment:jD,transmission_fragment:XD,transmission_pars_fragment:KD,uv_pars_fragment:YD,uv_pars_vertex:ZD,uv_vertex:JD,worldpos_vertex:QD,background_vert:e2,background_frag:t2,backgroundCube_vert:n2,backgroundCube_frag:i2,cube_vert:r2,cube_frag:s2,depth_vert:o2,depth_frag:a2,distance_vert:c2,distance_frag:l2,equirect_vert:u2,equirect_frag:p2,linedashed_vert:h2,linedashed_frag:d2,meshbasic_vert:f2,meshbasic_frag:m2,meshlambert_vert:g2,meshlambert_frag:x2,meshmatcap_vert:y2,meshmatcap_frag:_2,meshnormal_vert:v2,meshnormal_frag:b2,meshphong_vert:M2,meshphong_frag:S2,meshphysical_vert:T2,meshphysical_frag:w2,meshtoon_vert:E2,meshtoon_frag:A2,points_vert:I2,points_frag:R2,shadow_vert:C2,shadow_frag:P2,sprite_vert:L2,sprite_frag:D2},Vl=class extends qi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new hl(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Sn(5,5,5),s=new Kr({name:"CubemapFromEquirect",uniforms:qo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wi,blending:Ho});s.uniforms.tEquirect.value=t;let o=new ge(r,s),a=t.minFilter;return t.minFilter===ts&&(t.minFilter=Gn),new Xa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},ud=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Xa(1,10,null),this._boxMesh=new ge(new Sn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Ls||e.mapping===oo?(this._cubemapMaterial===null&&(this._cubemapMaterial=zw(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bw(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zw(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bw(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function pd(n,e,t){return new Vl(n,{minFilter:ts,generateMipmaps:e,type:Sr,colorSpace:Si,depthBuffer:t})}function ic(n,e,t){return new Kr({name:n,uniforms:e,vertexShader:Mt.cube_vert,fragmentShader:t,side:wi,blending:Ho,depthTest:!1,depthWrite:!1})}function Bw(n){return ic(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zw(n){return ic(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var O2=256,Gw=256,N2=512,yg=class{constructor(e){this._cubeMapGenerator=new ud(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(zl(6/s),16),O2),a=Math.min(2*o,Gw),c=2/a,l=2/o,u=Math.max(Math.sqrt(Math.max(s*s-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=pd(o,!1,!1),i.texture.minFilter=Gn);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=F2());let h=this._blurMaterial.uniforms;return h.envMap.value=p.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(p.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Ls||e.mapping===oo?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(zl(r),Gw),N2);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=pd(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function F2(){return ic("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Re={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},ss={basic:{uniforms:fi([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:Mt.meshbasic_vert,fragmentShader:Mt.meshbasic_frag},lambert:{uniforms:fi([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new De(0)},envMapIntensity:{value:1}}]),vertexShader:Mt.meshlambert_vert,fragmentShader:Mt.meshlambert_frag},phong:{uniforms:fi([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphong_vert,fragmentShader:Mt.meshphong_frag},standard:{uniforms:fi([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag},toon:{uniforms:fi([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new De(0)}}]),vertexShader:Mt.meshtoon_vert,fragmentShader:Mt.meshtoon_frag},matcap:{uniforms:fi([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:Mt.meshmatcap_vert,fragmentShader:Mt.meshmatcap_frag},points:{uniforms:fi([Re.points,Re.fog]),vertexShader:Mt.points_vert,fragmentShader:Mt.points_frag},dashed:{uniforms:fi([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mt.linedashed_vert,fragmentShader:Mt.linedashed_frag},depth:{uniforms:fi([Re.common,Re.displacementmap]),vertexShader:Mt.depth_vert,fragmentShader:Mt.depth_frag},normal:{uniforms:fi([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:Mt.meshnormal_vert,fragmentShader:Mt.meshnormal_frag},sprite:{uniforms:fi([Re.sprite,Re.fog]),vertexShader:Mt.sprite_vert,fragmentShader:Mt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mt.background_vert,fragmentShader:Mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:Mt.backgroundCube_vert,fragmentShader:Mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mt.cube_vert,fragmentShader:Mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mt.equirect_vert,fragmentShader:Mt.equirect_frag},distance:{uniforms:fi([Re.common,Re.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mt.distance_vert,fragmentShader:Mt.distance_frag},shadow:{uniforms:fi([Re.lights,Re.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:Mt.shadow_vert,fragmentShader:Mt.shadow_frag}};ss.physical={uniforms:fi([ss.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new st},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag};var cd={r:0,b:0,g:0},U2=new Oe,aE=new st;aE.set(-1,0,0,0,1,0,0,0,1);function k2(n,e,t,i,r,s){let o=new De(0),a=r===!0?0:1,c,l,u=null,p=0,h=null,d=new WeakMap,f=null;function _(I){let M=I.isScene===!0?I.background:null;if(M&&M.isTexture){let m=M.mapping;(m===Ls||m===oo||m===$o||m===Pl)&&I.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(I):M=e.get(M)}return M}function g(I){let M=I.background,m=d.get(I);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},d.set(I,m));let S=I.backgroundBlurriness;if(m.texture!==M||m.version!==M.pmremVersion||m.blurriness!==S){let P=M.image;if(!(P&&(M.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;f===null&&(f=new yg(n)),m.renderTarget=f.fromTexture(M,S,m.renderTarget),m.texture!==M&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),M.addEventListener("dispose",m.onTextureDispose),m.texture=M),m.version=M.pmremVersion,m.blurriness=S}return m.renderTarget.texture}function x(I){let M=!1,m=_(I);m===null?v(o,a):m&&m.isColor&&(v(m,1),M=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function T(I,M){let m=_(M);m&&m.isCubeTexture?(l===void 0&&(l=new ge(new Sn(1,1,1),new Kr({name:"BackgroundCubeMaterial",uniforms:qo(ss.backgroundCube.uniforms),vertexShader:ss.backgroundCube.vertexShader,fragmentShader:ss.backgroundCube.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(U2.makeRotationFromEuler(M.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(aE),l.material.toneMapped=rt.getTransfer(m.colorSpace)!==$t,(u!==m||p!==m.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=m,p=m.version,h=n.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(c===void 0&&(c=new ge(new No(2,2),new Kr({name:"BackgroundMaterial",uniforms:qo(ss.background.uniforms),vertexShader:ss.background.vertexShader,fragmentShader:ss.background.fragmentShader,side:Qr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=m,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=rt.getTransfer(m.colorSpace)!==$t,m.matrixAutoUpdate===!0&&m.updateMatrix(),c.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||p!==m.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=m,p=m.version,h=n.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null))}function v(I,M){I.getRGB(cd,hg(n)),t.buffers.color.setClear(cd.r,cd.g,cd.b,M,s)}function b(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),d=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return o},setClearColor:function(I,M=1){o.set(I),a=M,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(I){a=I,v(o,a)},render:x,addToRenderList:T,dispose:b}}function B2(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,o=!1;function a(D,U,N,B,V){let Y=!1,W=p(D,B,N,U);s!==W&&(s=W,l(s.object)),Y=d(D,B,N,V),Y&&f(D,B,N,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,b(D,U,N,B),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return n.createVertexArray()}function l(D){return n.bindVertexArray(D)}function u(D){return n.deleteVertexArray(D)}function p(D,U,N,B){let V=B.wireframe===!0,Y=i[U.id];Y===void 0&&(Y={},i[U.id]=Y);let W=D.isInstancedMesh===!0?D.id:0,ee=Y[W];ee===void 0&&(ee={},Y[W]=ee);let X=ee[N.id];X===void 0&&(X={},ee[N.id]=X);let oe=X[V];return oe===void 0&&(oe=h(c()),X[V]=oe),oe}function h(D){let U=[],N=[],B=[];for(let V=0;V<t;V++)U[V]=0,N[V]=0,B[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:N,attributeDivisors:B,object:D,attributes:{},index:null}}function d(D,U,N,B){let V=s.attributes,Y=U.attributes,W=0,ee=N.getAttributes();for(let X in ee)if(ee[X].location>=0){let he=V[X],we=Y[X];if(we===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(we=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(we=D.instanceColor)),he===void 0||he.attribute!==we||we&&he.data!==we.data)return!0;W++}return s.attributesNum!==W||s.index!==B}function f(D,U,N,B){let V={},Y=U.attributes,W=0,ee=N.getAttributes();for(let X in ee)if(ee[X].location>=0){let he=Y[X];he===void 0&&(X==="instanceMatrix"&&D.instanceMatrix&&(he=D.instanceMatrix),X==="instanceColor"&&D.instanceColor&&(he=D.instanceColor));let we={};we.attribute=he,he&&he.data&&(we.data=he.data),V[X]=we,W++}s.attributes=V,s.attributesNum=W,s.index=B}function _(){let D=s.newAttributes;for(let U=0,N=D.length;U<N;U++)D[U]=0}function g(D){x(D,0)}function x(D,U){let N=s.newAttributes,B=s.enabledAttributes,V=s.attributeDivisors;N[D]=1,B[D]===0&&(n.enableVertexAttribArray(D),B[D]=1),V[D]!==U&&(n.vertexAttribDivisor(D,U),V[D]=U)}function T(){let D=s.newAttributes,U=s.enabledAttributes;for(let N=0,B=U.length;N<B;N++)U[N]!==D[N]&&(n.disableVertexAttribArray(N),U[N]=0)}function v(D,U,N,B,V,Y,W){W===!0?n.vertexAttribIPointer(D,U,N,V,Y):n.vertexAttribPointer(D,U,N,B,V,Y)}function b(D,U,N,B){_();let V=B.attributes,Y=N.getAttributes(),W=U.defaultAttributeValues;for(let ee in Y){let X=Y[ee];if(X.location>=0){let oe=V[ee];if(oe===void 0&&(ee==="instanceMatrix"&&D.instanceMatrix&&(oe=D.instanceMatrix),ee==="instanceColor"&&D.instanceColor&&(oe=D.instanceColor)),oe!==void 0){let he=oe.normalized,we=oe.itemSize,Ve=e.get(oe);if(Ve===void 0)continue;let te=Ve.buffer,xe=Ve.type,Me=Ve.bytesPerElement,qe=xe===n.INT||xe===n.UNSIGNED_INT||oe.gpuType===Th;if(oe.isInterleavedBufferAttribute){let fe=oe.data,je=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,tn=oe.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Fe=0;Fe<X.locationSize;Fe++)x(X.location+Fe,fe.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Fe=0;Fe<X.locationSize;Fe++)g(X.location+Fe);n.bindBuffer(n.ARRAY_BUFFER,te);for(let Fe=0;Fe<X.locationSize;Fe++)v(X.location+Fe,we/X.locationSize,xe,he,je*Me,(tn+we/X.locationSize*Fe)*Me,qe)}else{if(oe.isInstancedBufferAttribute){for(let fe=0;fe<X.locationSize;fe++)x(X.location+fe,oe.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let fe=0;fe<X.locationSize;fe++)g(X.location+fe);n.bindBuffer(n.ARRAY_BUFFER,te);for(let fe=0;fe<X.locationSize;fe++)v(X.location+fe,we/X.locationSize,xe,he,we*Me,we/X.locationSize*fe*Me,qe)}}else if(W!==void 0){let he=W[ee];if(he!==void 0)switch(he.length){case 2:n.vertexAttrib2fv(X.location,he);break;case 3:n.vertexAttrib3fv(X.location,he);break;case 4:n.vertexAttrib4fv(X.location,he);break;default:n.vertexAttrib1fv(X.location,he)}}}}T()}function I(){P();for(let D in i){let U=i[D];for(let N in U){let B=U[N];for(let V in B){let Y=B[V];for(let W in Y)u(Y[W].object),delete Y[W];delete B[V]}}delete i[D]}}function M(D){if(i[D.id]===void 0)return;let U=i[D.id];for(let N in U){let B=U[N];for(let V in B){let Y=B[V];for(let W in Y)u(Y[W].object),delete Y[W];delete B[V]}}delete i[D.id]}function m(D){for(let U in i){let N=i[U];for(let B in N){let V=N[B];if(V[D.id]===void 0)continue;let Y=V[D.id];for(let W in Y)u(Y[W].object),delete Y[W];delete V[D.id]}}}function S(D){for(let U in i){let N=i[U],B=D.isInstancedMesh===!0?D.id:0,V=N[B];if(V!==void 0){for(let Y in V){let W=V[Y];for(let ee in W)u(W[ee].object),delete W[ee];delete V[Y]}delete N[B],Object.keys(N).length===0&&delete i[U]}}}function P(){C(),o=!0,s!==r&&(s=r,l(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:C,dispose:I,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:g,disableUnusedAttributes:T}}function z2(n,e,t){let i;function r(c){i=c}function s(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function o(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let h=0;for(let d=0;d<u;d++)h+=l[d];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function G2(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(m){return!(m!==tr&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let S=m===Sr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==Ui&&m!==Ei&&!S&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Xe("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:f,maxTextureSize:_,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:T,maxVaryings:v,maxFragmentUniforms:b,maxSamples:I,samples:M}}function H2(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Wi,a=new st,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){let d=p.length!==0||h||i!==0||r;return r=h,i=p.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,h){t=u(p,h,0)},this.setState=function(p,h,d){let f=p.clippingPlanes,_=p.clipIntersection,g=p.clipShadows,x=n.get(p);if(!r||f===null||f.length===0||s&&!g)s?u(null):l();else{let T=s?0:i,v=T*4,b=x.clippingState||null;c.value=b,b=u(f,h,v,d);for(let I=0;I!==v;++I)b[I]=t[I];x.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(p,h,d,f){let _=p!==null?p.length:0,g=null;if(_!==0){if(g=c.value,f!==!0||g===null){let x=d+_*4,T=h.matrixWorldInverse;a.getNormalMatrix(T),(g===null||g.length<x)&&(g=new Float32Array(x));for(let v=0,b=d;v!==_;++v,b+=4)o.copy(p[v]).applyMatrix4(T,a),o.normal.toArray(g,b),g[b+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var Hw=256,V2=3,$2=20,cE=256,lE=16,W2=3,q2=new O,j2=new De,hd=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ud(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=q2}=s,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let p=c.autoClear,h=c.autoClearColor,d=c.autoClearDepth,f=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(j2));let g=new Xa(i,r,u);return g.position.copy(a),g.update(c,e),c.autoClear=p,c.autoClearColor=h,c.autoClearDepth=d,c.autoClearStencil=f,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Hw,zl(e))}_fromTexture(e,t){e.mapping===Ls||e.mapping===oo?this._setSize(e.image.length===0?Hw:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=pd(e,!1,!1),i=Math.log2(e)-V2;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=pd(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=X2(),this._integrationMaterial=K2());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/lE);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-W2)s.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(cE*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Y2());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function X2(){return ic("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${cE}u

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
	`)}function K2(){return ic("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lE}},`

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
	`)}function Y2(){return ic("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$2}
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
	`)}function Z2(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,d=!1){return h==null?null:d?o(h):s(h)}function s(h){if(h&&h.isTexture){let d=h.mapping;if(d===$o||d===Pl)if(e.has(h)){let f=e.get(h).texture;return a(f,h.mapping)}else{let f=h.image;if(f&&f.height>0){let _=new Vl(f.height);return _.fromEquirectangularTexture(n,h),e.set(h,_),h.addEventListener("dispose",l),a(_.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,f=d===$o||d===Pl,_=d===Ls||d===oo;if(f||_){let g=t.get(h),x=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return i===null&&(i=new hd(n)),g=f?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let T=h.image;return f&&T&&T.height>0||_&&T&&c(T)?(i===null&&(i=new hd(n)),g=f?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function a(h,d){return d===$o?h.mapping=Ls:d===Pl&&(h.mapping=oo),h}function c(h){let d=0,f=6;for(let _=0;_<f;_++)h[_]!==void 0&&d++;return d===f}function l(h){let d=h.target;d.removeEventListener("dispose",l);let f=e.get(d);f!==void 0&&(e.delete(d),f.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let f=t.get(d);f!==void 0&&(t.delete(d),f.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:p}}function J2(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&er("WebGLRenderer: "+i+" extension not supported."),r}}}function Q2(n,e,t,i){let r={},s=new WeakMap,o=new FinalizationRegistry(f=>delete r[f]);function a(f){c(f.target)}function c(f){f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete r[f.id],o.unregister(f);let _=s.get(f);_&&(e.remove(_),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function l(f,_){return r[_.id]!==void 0||(_.addEventListener("dispose",a),r[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(f){let _=f.attributes;for(let g in _)e.update(_[g],n.ARRAY_BUFFER)}function p(f){let _=f.index,g=f.attributes.position,x=0;if(g===void 0)return;let T=_!==null?_.count:g.count-1,v=g.count>=65535?Qs:qr,b=new v(Math.ceil(T/3)*6,1),I=b.array;if(_!==null){let m=_.array;x=_.version;for(let S=0,P=0;S<T;S+=3){let C=m[S+0],D=m[S+1],U=m[S+2];I[P++]=C,I[P++]=D,I[P++]=D,I[P++]=U,I[P++]=U,I[P++]=C}}else{x=g.version;for(let m=0,S=0;m<T;m+=3){let P=m+0,C=m+1,D=m+2;I[S++]=P,I[S++]=C,I[S++]=C,I[S++]=D,I[S++]=D,I[S++]=P}}b.version=x;let M=s.get(f);M&&e.remove(M),s.set(f,b)}function h(f){let _=s.get(f);if(_){let g=f.index;g!==null&&_.version<g.version&&p(f)}else p(f);return s.get(f)}function d(){for(let f in r){let _=r[f].deref();_!==void 0&&c(_)}}return{get:l,update:u,getWireframeAttribute:h,dispose:d}}function eO(n,e,t){let i;function r(p){i=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function c(p,h){n.drawElements(i,h,s,p*o),t.update(h,i,1)}function l(p,h,d){d!==0&&(n.drawElementsInstanced(i,h,s,p*o,d),t.update(h,i,d))}function u(p,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,p,0,d);let _=0;for(let g=0;g<d;g++)_+=h[g];t.update(_,i,1)}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function tO(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:nt("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function nO(n,e,t){let i=new WeakMap,r=new xt;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==p){let P=function(){m.dispose(),i.delete(a),a.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let d=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],v=0;d===!0&&(v=1),f===!0&&(v=2),_===!0&&(v=3);let b=a.attributes.position.count*v,I=1;b>e.maxTextureSize&&(I=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let M=new Float32Array(b*I*4*p),m=new il(M,b,I,p);m.type=Ei,m.needsUpdate=!0;let S=v*4;for(let C=0;C<p;C++){let D=g[C],U=x[C],N=T[C],B=b*I*4*C;for(let V=0;V<D.count;V++){let Y=V*S;d===!0&&(r.fromBufferAttribute(D,V),M[B+Y+0]=r.x,M[B+Y+1]=r.y,M[B+Y+2]=r.z,M[B+Y+3]=0),f===!0&&(r.fromBufferAttribute(U,V),M[B+Y+4]=r.x,M[B+Y+5]=r.y,M[B+Y+6]=r.z,M[B+Y+7]=0),_===!0&&(r.fromBufferAttribute(N,V),M[B+Y+8]=r.x,M[B+Y+9]=r.y,M[B+Y+10]=r.z,M[B+Y+11]=N.itemSize===4?r.w:1)}}h={count:p,texture:m,size:new ze(b,I)},i.set(a,h),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let f=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",f),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function iO(n,e,t,i,r){let s=new WeakMap;function o(l){let u=r.render.frame,p=l.geometry,h=e.get(l,p);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return h}function a(){s=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var rO={[Vm]:"LINEAR_TONE_MAPPING",[$m]:"REINHARD_TONE_MAPPING",[Wm]:"CINEON_TONE_MAPPING",[qm]:"ACES_FILMIC_TONE_MAPPING",[Xm]:"AGX_TONE_MAPPING",[Km]:"NEUTRAL_TONE_MAPPING",[jm]:"CUSTOM_TONE_MAPPING"};function sO(n,e,t,i,r,s){let o=new qi(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new Ot;u.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Qe([0,2,0,0,2,0],2));let p=new hh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ge(u,p),d=new Bo(-1,1,1,-1,0,1),f=null,_=null,g=!1,x,T=null,v=[],b=!1,I=performance.now();this.setSize=function(M,m){o.setSize(M,m),a!==null&&a.setSize(M,m),c!==null&&c.setSize(M,m);for(let S=0;S<v.length;S++){let P=v[S];P.setSize&&P.setSize(M,m)}},this.setEffects=function(M){v=M,b=v.length>0&&v[0].isRenderPass===!0;let m=o.width,S=o.height;v.length>0&&a===null&&(a=new qi(m,S,{type:Sr,depthBuffer:!1,stencilBuffer:!1}),c=new qi(m,S,{type:Sr,depthBuffer:!1,stencilBuffer:!1}));let P=r===!0&&v.some(C=>C.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&l===null&&(l=new Es(m,S),s===!0&&(l.format=ns,l.type=Wo)),o.dispose(),o.depthTexture=P?l:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let C=0;C<v.length;C++){let D=v[C];D.setSize&&D.setSize(m,S),P&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(M,m){if(g||M.toneMapping===es&&v.length===0)return!1;if(T=m,m!==null){let S=m.width,P=m.height;(o.width!==S||o.height!==P)&&this.setSize(S,P)}return b===!1&&M.setRenderTarget(o),x=M.toneMapping,M.toneMapping=es,!0},this.hasRenderPass=function(){return b},this.end=function(M){M.toneMapping=x,g=!0;let m=performance.now(),S=(m-I)/1e3;I=m;let P=o,C=a;for(let D=0;D<v.length;D++){let U=v[D];U.enabled!==!1&&(U.render(M,C,P,S),U.needsSwap!==!1&&(P=C,C=C===a?c:a))}if(f!==M.outputColorSpace||_!==M.toneMapping){f=M.outputColorSpace,_=M.toneMapping,p.defines={},rt.getTransfer(f)===$t&&(p.defines.SRGB_TRANSFER="");let D=rO[_];D&&(p.defines[D]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=P.texture,M.setRenderTarget(T),M.render(h,d),T=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),p.dispose()}}var uE=new Nn,pE=new Es(1,1),hE=new dl(1),dE=new il,fE=new ah,mE=new hl,Vw=[],$w=[],Ww=new Float32Array(16),qw=new Float32Array(9),jw=new Float32Array(4);function rc(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Vw[r];if(s===void 0&&(s=new Float32Array(r),Vw[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Vn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function $n(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function fd(n,e){let t=$w[e];t===void 0&&(t=new Int32Array(e),$w[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function oO(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function aO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vn(t,e))return;n.uniform2fv(this.addr,e),$n(t,e)}}function cO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vn(t,e))return;n.uniform3fv(this.addr,e),$n(t,e)}}function lO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vn(t,e))return;n.uniform4fv(this.addr,e),$n(t,e)}}function uO(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),$n(t,e)}else{if(Vn(t,i))return;jw.set(i),n.uniformMatrix2fv(this.addr,!1,jw),$n(t,i)}}function pO(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),$n(t,e)}else{if(Vn(t,i))return;qw.set(i),n.uniformMatrix3fv(this.addr,!1,qw),$n(t,i)}}function hO(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Vn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),$n(t,e)}else{if(Vn(t,i))return;Ww.set(i),n.uniformMatrix4fv(this.addr,!1,Ww),$n(t,i)}}function dO(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function fO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vn(t,e))return;n.uniform2iv(this.addr,e),$n(t,e)}}function mO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vn(t,e))return;n.uniform3iv(this.addr,e),$n(t,e)}}function gO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vn(t,e))return;n.uniform4iv(this.addr,e),$n(t,e)}}function xO(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function yO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vn(t,e))return;n.uniform2uiv(this.addr,e),$n(t,e)}}function _O(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vn(t,e))return;n.uniform3uiv(this.addr,e),$n(t,e)}}function vO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vn(t,e))return;n.uniform4uiv(this.addr,e),$n(t,e)}}function md(n){return n.version===0&&(n.compareFunction=og,n.needsUpdate=!0),n}function bO(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=md(pE):s=uE,t.setTexture2D(e||s,r)}function MO(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||fE,r)}function SO(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=md(hE):s=mE,t.setTextureCube(e||s,r)}function TO(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||dE,r)}function wO(n){switch(n){case 5126:return oO;case 35664:return aO;case 35665:return cO;case 35666:return lO;case 35674:return uO;case 35675:return pO;case 35676:return hO;case 5124:case 35670:return dO;case 35667:case 35671:return fO;case 35668:case 35672:return mO;case 35669:case 35673:return gO;case 5125:return xO;case 36294:return yO;case 36295:return _O;case 36296:return vO;case 35678:case 36198:case 36298:case 36306:case 35682:return bO;case 35679:case 36299:case 36307:return MO;case 35680:case 36300:case 36308:case 36293:return SO;case 36289:case 36303:case 36311:case 36292:return TO}}function EO(n,e){n.uniform1fv(this.addr,e)}function AO(n,e){let t=rc(e,this.size,2);n.uniform2fv(this.addr,t)}function IO(n,e){let t=rc(e,this.size,3);n.uniform3fv(this.addr,t)}function RO(n,e){let t=rc(e,this.size,4);n.uniform4fv(this.addr,t)}function CO(n,e){let t=rc(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function PO(n,e){let t=rc(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function LO(n,e){let t=rc(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function DO(n,e){n.uniform1iv(this.addr,e)}function OO(n,e){n.uniform2iv(this.addr,e)}function NO(n,e){n.uniform3iv(this.addr,e)}function FO(n,e){n.uniform4iv(this.addr,e)}function UO(n,e){n.uniform1uiv(this.addr,e)}function kO(n,e){n.uniform2uiv(this.addr,e)}function BO(n,e){n.uniform3uiv(this.addr,e)}function zO(n,e){n.uniform4uiv(this.addr,e)}function GO(n,e,t){let i=this.cache,r=e.length,s=fd(t,r);Vn(i,s)||(n.uniform1iv(this.addr,s),$n(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=md(pE):o=uE;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function HO(n,e,t){let i=this.cache,r=e.length,s=fd(t,r);Vn(i,s)||(n.uniform1iv(this.addr,s),$n(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||fE,s[o])}function VO(n,e,t){let i=this.cache,r=e.length,s=fd(t,r);Vn(i,s)||(n.uniform1iv(this.addr,s),$n(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=md(hE):o=mE;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function $O(n,e,t){let i=this.cache,r=e.length,s=fd(t,r);Vn(i,s)||(n.uniform1iv(this.addr,s),$n(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||dE,s[o])}function WO(n){switch(n){case 5126:return EO;case 35664:return AO;case 35665:return IO;case 35666:return RO;case 35674:return CO;case 35675:return PO;case 35676:return LO;case 5124:case 35670:return DO;case 35667:case 35671:return OO;case 35668:case 35672:return NO;case 35669:case 35673:return FO;case 5125:return UO;case 36294:return kO;case 36295:return BO;case 36296:return zO;case 35678:case 36198:case 36298:case 36306:case 35682:return GO;case 35679:case 36299:case 36307:return HO;case 35680:case 36300:case 36308:case 36293:return VO;case 36289:case 36303:case 36311:case 36292:return $O}}var _g=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=wO(t.type)}},vg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=WO(t.type)}},bg=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},gg=/(\w+)(\])?(\[|\.)?/g;function Xw(n,e){n.seq.push(e),n.map[e.id]=e}function qO(n,e,t){let i=n.name,r=i.length;for(gg.lastIndex=0;;){let s=gg.exec(i),o=gg.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Xw(t,l===void 0?new _g(a,n,e):new vg(a,n,e));break}else{let p=t.map[a];p===void 0&&(p=new bg(a),Xw(t,p)),t=p}}}var nc=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);qO(a,c,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function Kw(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var jO=37297,XO=0;function KO(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Yw=new st;function YO(n){rt._getMatrix(Yw,rt.workingColorSpace,n);let e=`mat3( ${Yw.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(n)){case tl:return[e,"LinearTransferOETF"];case $t:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Zw(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+KO(n.getShaderSource(e),a)}else return s}function ZO(n,e){let t=YO(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var JO={[Vm]:"Linear",[$m]:"Reinhard",[Wm]:"Cineon",[qm]:"ACESFilmic",[Xm]:"AgX",[Km]:"Neutral",[jm]:"Custom"};function QO(n,e){let t=JO[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ld=new O;function eN(){rt.getLuminanceCoefficients(ld);let n=ld.x.toFixed(4),e=ld.y.toFixed(4),t=ld.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tN(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hl).join(`
`)}function nN(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function iN(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Hl(n){return n!==""}function Jw(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Qw(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var rN=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mg(n){return n.replace(rN,sN)}function sN(n,e){let t=Mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Mg(t)}var oN=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eE(n){return n.replace(oN,aN)}function aN(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function tE(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var cN={[Rl]:"SHADOWMAP_TYPE_PCF",[Ya]:"SHADOWMAP_TYPE_VSM"};function lN(n){return cN[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var uN={[oo]:"ENVMAP_MODE_REFRACTION"};function pN(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":uN[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var hN={[Cl]:"ENVMAP_BLENDING_MULTIPLY",[mw]:"ENVMAP_BLENDING_MIX",[gw]:"ENVMAP_BLENDING_ADD"};function dN(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":hN[n.combine]||"ENVMAP_BLENDING_NONE"}function fN(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=lN(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=pN(t),p=dN(t),h=tN(t),d=nN(s),f=r.createProgram(),_,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Hl).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Hl).join(`
`),g.length>0&&(g+=`
`)):(_=[tE(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hl).join(`
`),g=[tE(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==es?"#define TONE_MAPPING":"",t.toneMapping!==es?Mt.tonemapping_pars_fragment:"",t.toneMapping!==es?QO("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Mt.colorspace_pars_fragment,ZO("linearToOutputTexel",t.outputColorSpace),eN(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hl).join(`
`)),o=Mg(o),o=Jw(o,t),o=Qw(o,t),a=Mg(a),a=Jw(a,t),a=Qw(a,t),o=eE(o),a=eE(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===cg?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let T=x+_+o,v=x+g+a,b=Kw(r,r.VERTEX_SHADER,T),I=Kw(r,r.FRAGMENT_SHADER,v);r.attachShader(f,b),r.attachShader(f,I),t.index0AttributeName!==void 0?r.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(f,0,"position"),r.linkProgram(f);function M(C){if(n.debug.checkShaderErrors){let D=r.getProgramInfoLog(f)||"",U=r.getShaderInfoLog(b)||"",N=r.getShaderInfoLog(I)||"",B=D.trim(),V=U.trim(),Y=N.trim(),W=!0,ee=!0;if(r.getProgramParameter(f,r.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,f,b,I);else{let X=Zw(r,b,"vertex"),oe=Zw(r,I,"fragment");nt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(f,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+X+`
`+oe)}else B!==""?Xe("WebGLProgram: Program Info Log:",B):(V===""||Y==="")&&(ee=!1);ee&&(C.diagnostics={runnable:W,programLog:B,vertexShader:{log:V,prefix:_},fragmentShader:{log:Y,prefix:g}})}r.deleteShader(b),r.deleteShader(I),m=new nc(r,f),S=iN(r,f)}let m;this.getUniforms=function(){return m===void 0&&M(this),m};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(f,jO)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=XO++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=b,this.fragmentShader=I,this}var mN=0,Sg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Tg(e),t.set(e,i)),i}},Tg=class{constructor(e){this.id=mN++,this.code=e,this.usedTimes=0}};function gN(n){return n===ao||n===Ul||n===kl}function xN(n,e,t,i,r,s){let o=new Ga,a=new Sg,c=new Set,l=[],u=new Map,p=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(m){return c.add(m),m===0?"uv":`uv${m}`}function f(m,S,P,C,D,U){let N=C.fog,B=D.geometry,V=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?C.environment:null,Y=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,W=e.get(m.envMap||V,Y),ee=h[m.type],X=i.precision;m.precision!==null&&(X=i.getMaxPrecision(m.precision),X!==m.precision&&Xe("WebGLProgram.getParameters:",m.precision,"not supported, using",X,"instead."));let oe=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,he=oe!==void 0?oe.length:0,we=0;B.morphAttributes.position!==void 0&&(we=1),B.morphAttributes.normal!==void 0&&(we=2),B.morphAttributes.color!==void 0&&(we=3);let Ve,te,xe,Me;if(ee){let Ee=ss[ee];Ve=Ee.vertexShader,te=Ee.fragmentShader}else{Ve=m.vertexShader,te=m.fragmentShader;let Ee=a.getVertexShaderStage(m),ht=a.getFragmentShaderStage(m);a.update(m,Ee,ht),xe=Ee.id,Me=ht.id}let qe=n.getRenderTarget(),fe=n.state.buffers.depth.getReversed(),je=D.isInstancedMesh===!0,tn=D.isBatchedMesh===!0,Fe=!!m.map,pt=!!m.matcap,It=!!W,yt=It&&W.isPMREMTexture===!0,xn=!!m.aoMap,jt=!!m.lightMap,ri=!!m.bumpMap&&m.wireframe===!1,Xt=!!m.normalMap,Ai=!!m.displacementMap,Pn=!!m.emissiveMap,ni=!!m.metalnessMap,Ii=!!m.roughnessMap,mi=m.anisotropy>0,z=m.clearcoat>0,gi=m.diffuseRoughness>0,Ke=m.dispersion>0,Zt=m.retroreflectivity>0,ve=m.iridescence>0,nn=m.sheen>0,Ye=m.transmission>0,ot=mi&&!!m.anisotropyMap,L=z&&!!m.clearcoatMap,R=z&&!!m.clearcoatNormalMap,q=z&&!!m.clearcoatRoughnessMap,ce=gi&&!!m.diffuseRoughnessMap,re=ve&&!!m.iridescenceMap,me=ve&&!!m.iridescenceThicknessMap,_e=nn&&!!m.sheenColorMap,ie=nn&&!!m.sheenRoughnessMap,se=!!m.specularMap,ye=!!m.specularColorMap,Ue=!!m.specularIntensityMap,F=Ye&&!!m.transmissionMap,ne=Ye&&!!m.thicknessMap,le=!!m.gradientMap,de=!!m.alphaMap,be=m.alphaTest>0,Ae=!!m.alphaHash,Je=!!m.extensions,ae=es;m.toneMapped&&(qe===null||qe.isXRRenderTarget===!0)&&(ae=n.toneMapping);let ut=yt?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,$e={shaderID:ee,shaderType:m.type,shaderName:m.name,vertexShader:Ve,fragmentShader:te,defines:m.defines,customVertexShaderID:xe,customFragmentShaderID:Me,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:X,batching:tn,batchingColor:tn&&D._colorsTexture!==null,instancing:je,instancingColor:je&&D.instanceColor!==null,instancingMorph:je&&D.morphTexture!==null,outputColorSpace:qe===null?n.outputColorSpace:qe.isXRRenderTarget===!0?qe.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Fe,matcap:pt,envMap:It,envMapMode:It&&W.mapping,envMapPMREM:yt,envMapMaxLod:yt?ut.length-1:null,envMapSize:yt?ut[0].width:null,aoMap:xn,lightMap:jt,bumpMap:ri,normalMap:Xt,displacementMap:Ai,emissiveMap:Pn,normalMapObjectSpace:Xt&&m.normalMapType===vw,normalMapTangentSpace:Xt&&m.normalMapType===tc,packedNormalMap:Xt&&m.normalMapType===tc&&gN(m.normalMap.format),metalnessMap:ni,roughnessMap:Ii,anisotropy:mi,anisotropyMap:ot,clearcoat:z,clearcoatMap:L,clearcoatNormalMap:R,clearcoatRoughnessMap:q,diffuseRoughness:gi,diffuseRoughnessMap:ce,dispersion:Ke,retroreflection:Zt,iridescence:ve,iridescenceMap:re,iridescenceThicknessMap:me,sheen:nn,sheenColorMap:_e,sheenRoughnessMap:ie,specularMap:se,specularColorMap:ye,specularIntensityMap:Ue,transmission:Ye,transmissionMap:F,thicknessMap:ne,gradientMap:le,opaque:m.transparent===!1&&m.blending===Za&&m.alphaToCoverage===!1,alphaMap:de,alphaTest:be,alphaHash:Ae,combine:m.combine,mapUv:Fe&&d(m.map.channel),aoMapUv:xn&&d(m.aoMap.channel),lightMapUv:jt&&d(m.lightMap.channel),bumpMapUv:ri&&d(m.bumpMap.channel),normalMapUv:Xt&&d(m.normalMap.channel),displacementMapUv:Ai&&d(m.displacementMap.channel),emissiveMapUv:Pn&&d(m.emissiveMap.channel),metalnessMapUv:ni&&d(m.metalnessMap.channel),roughnessMapUv:Ii&&d(m.roughnessMap.channel),anisotropyMapUv:ot&&d(m.anisotropyMap.channel),clearcoatMapUv:L&&d(m.clearcoatMap.channel),clearcoatNormalMapUv:R&&d(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&d(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&d(m.diffuseRoughnessMap.channel),iridescenceMapUv:re&&d(m.iridescenceMap.channel),iridescenceThicknessMapUv:me&&d(m.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&d(m.sheenColorMap.channel),sheenRoughnessMapUv:ie&&d(m.sheenRoughnessMap.channel),specularMapUv:se&&d(m.specularMap.channel),specularColorMapUv:ye&&d(m.specularColorMap.channel),specularIntensityMapUv:Ue&&d(m.specularIntensityMap.channel),transmissionMapUv:F&&d(m.transmissionMap.channel),thicknessMapUv:ne&&d(m.thicknessMap.channel),alphaMapUv:de&&d(m.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Xt||mi),vertexNormals:!!B.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!B.attributes.uv&&(Fe||de),fog:!!N,useFog:m.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||B.attributes.normal===void 0&&Xt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:fe,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:we,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Ee=>Ee.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:Fe&&m.map.isVideoTexture===!0&&rt.getTransfer(m.map.colorSpace)===$t,decodeVideoTextureEmissive:Pn&&m.emissiveMap.isVideoTexture===!0&&rt.getTransfer(m.emissiveMap.colorSpace)===$t,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Fi,flipSided:m.side===wi,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Je&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&m.extensions.multiDraw===!0||tn)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return $e.vertexUv1s=c.has(1),$e.vertexUv2s=c.has(2),$e.vertexUv3s=c.has(3),c.clear(),$e}function _(m){let S=[];if(m.shaderID?S.push(m.shaderID):(S.push(m.customVertexShaderID),S.push(m.customFragmentShaderID)),m.defines!==void 0)for(let P in m.defines)S.push(P),S.push(m.defines[P]);return m.isRawShaderMaterial===!1&&(g(S,m),x(S,m)),S.push(m.customProgramCacheKey),S.join()}function g(m,S){m.push(S.precision),m.push(S.outputColorSpace),m.push(S.envMapMode),m.push(S.envMapPMREM),m.push(S.envMapMaxLod),m.push(S.envMapSize),m.push(S.mapUv),m.push(S.alphaMapUv),m.push(S.lightMapUv),m.push(S.aoMapUv),m.push(S.bumpMapUv),m.push(S.normalMapUv),m.push(S.displacementMapUv),m.push(S.emissiveMapUv),m.push(S.metalnessMapUv),m.push(S.roughnessMapUv),m.push(S.anisotropyMapUv),m.push(S.clearcoatMapUv),m.push(S.clearcoatNormalMapUv),m.push(S.clearcoatRoughnessMapUv),m.push(S.diffuseRoughnessMapUv),m.push(S.iridescenceMapUv),m.push(S.iridescenceThicknessMapUv),m.push(S.sheenColorMapUv),m.push(S.sheenRoughnessMapUv),m.push(S.specularMapUv),m.push(S.specularColorMapUv),m.push(S.specularIntensityMapUv),m.push(S.transmissionMapUv),m.push(S.thicknessMapUv),m.push(S.combine),m.push(S.fogExp2),m.push(S.sizeAttenuation),m.push(S.morphTargetsCount),m.push(S.numSunLights),m.push(S.numDirLights),m.push(S.numPointLights),m.push(S.numSpotLights),m.push(S.numSpotLightMaps),m.push(S.numHemiLights),m.push(S.numRectAreaLights),m.push(S.numSunLightShadows),m.push(S.numDirLightShadows),m.push(S.numPointLightShadows),m.push(S.numSpotLightShadows),m.push(S.numSpotLightShadowsWithMaps),m.push(S.numLightProbeGrids),m.push(S.shadowMapType),m.push(S.toneMapping),m.push(S.numClippingPlanes),m.push(S.numClipIntersection),m.push(S.depthPacking)}function x(m,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function T(m){let S=h[m.type],P;if(S){let C=ss[S];P=Fw.clone(C.uniforms)}else P=m.uniforms;return P}function v(m,S){let P=u.get(S);return P!==void 0?++P.usedTimes:(P=new fN(n,S,m,r),l.push(P),u.set(S,P)),P}function b(m){if(--m.usedTimes===0){let S=l.indexOf(m);l[S]=l[l.length-1],l.pop(),u.delete(m.cacheKey),m.destroy()}}function I(m){a.remove(m)}function M(){a.dispose()}return{getParameters:f,getProgramCacheKey:_,getUniforms:T,acquireProgram:v,releaseProgram:b,releaseShaderCache:I,programs:l,dispose:M}}function yN(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function _N(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function nE(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function iE(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function a(h,d,f,_,g,x){let T=n[e];return T===void 0?(T={id:h.id,object:h,geometry:d,material:f,materialVariant:o(h),groupOrder:_,renderOrder:h.renderOrder,z:g,group:x},n[e]=T):(T.id=h.id,T.object=h,T.geometry=d,T.material=f,T.materialVariant=o(h),T.groupOrder=_,T.renderOrder=h.renderOrder,T.z=g,T.group=x),e++,T}function c(h,d,f,_,g,x,T){T.reversedDepth===!0&&(g=-g);let v=a(h,d,f,_,g,x);f.transmission>0?i.push(v):f.transparent===!0?r.push(v):t.push(v)}function l(h,d,f,_,g,x){let T=a(h,d,f,_,g,x);f.transmission>0?i.unshift(T):f.transparent===!0?r.unshift(T):t.unshift(T)}function u(h,d){t.length>1&&t.sort(h||_N),i.length>1&&i.sort(d||nE),r.length>1&&r.sort(d||nE)}function p(){for(let h=e,d=n.length;h<d;h++){let f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:c,unshift:l,finish:p,sort:u}}function vN(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new iE,n.set(i,[o])):r>=s.length?(o=new iE,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function bN(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new De};break;case"SpotLight":t={position:new O,direction:new O,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function MN(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var SN=0;function TN(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function wN(n){let e=new bN,t=MN(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new O,s=new Oe,o=new Oe;function a(l){let u=0,p=0,h=0,d=0,f=0,_=0,g=0,x=0,T=0,v=0,b=0,I=0,M=0,m=0,S=0,P=0;l.sort(TN);for(let D=0,U=l.length;D<U;D++){let N=l[D],B=N.color,V=N.intensity,Y=N.distance,W=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===ao?W=N.shadow.map.texture:W=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=B.r*V,p+=B.g*V,h+=B.b*V;else if(N.isSunLight){let ee=e.get(N);if(ee.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let X=N.shadow,oe=t.get(N);oe.shadowIntensity=X.intensity,oe.shadowBias=X.bias,oe.shadowNormalBias=X.normalBias,oe.shadowRadius=X.radius,oe.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[f]=oe,i.sunShadowMap[f]=W;let he=X.getViewportCount();for(let we=0;we<he;we++)i.sunShadowMatrix[_+we]=X.getMatrix(we),i.sunShadowCascade[_+we]=X._cascadeData[we];_+=he,f++}i.sun[d]=ee,d++}else if(N.isDirectionalLight){let ee=e.get(N);if(ee.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let X=N.shadow,oe=t.get(N);oe.shadowIntensity=X.intensity,oe.shadowBias=X.bias,oe.shadowNormalBias=X.normalBias,oe.shadowRadius=X.radius,oe.shadowMapSize=X.mapSize,i.directionalShadow[g]=oe,i.directionalShadowMap[g]=W,i.directionalShadowMatrix[g]=N.shadow.matrix,I++}i.directional[g]=ee,g++}else if(N.isSpotLight){let ee=e.get(N);ee.position.setFromMatrixPosition(N.matrixWorld),ee.color.copy(B).multiplyScalar(V),ee.distance=Y,ee.coneCos=Math.cos(N.angle),ee.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),ee.decay=N.decay,i.spot[T]=ee;let X=N.shadow;if(N.map&&(i.spotLightMap[S]=N.map,S++,X.updateMatrices(N),N.castShadow&&P++),i.spotLightMatrix[T]=X.matrix,N.castShadow){let oe=t.get(N);oe.shadowIntensity=X.intensity,oe.shadowBias=X.bias,oe.shadowNormalBias=X.normalBias,oe.shadowRadius=X.radius,oe.shadowMapSize=X.mapSize,i.spotShadow[T]=oe,i.spotShadowMap[T]=W,m++}T++}else if(N.isRectAreaLight){let ee=e.get(N);ee.color.copy(B).multiplyScalar(V),ee.halfWidth.set(N.width*.5,0,0),ee.halfHeight.set(0,N.height*.5,0),i.rectArea[v]=ee,v++}else if(N.isPointLight){let ee=e.get(N);if(ee.color.copy(N.color).multiplyScalar(N.intensity),ee.distance=N.distance,ee.decay=N.decay,N.castShadow){let X=N.shadow,oe=t.get(N);oe.shadowIntensity=X.intensity,oe.shadowBias=X.bias,oe.shadowNormalBias=X.normalBias,oe.shadowRadius=X.radius,oe.shadowMapSize=X.mapSize,oe.shadowCameraNear=X.camera.near,oe.shadowCameraFar=X.camera.far,i.pointShadow[x]=oe,i.pointShadowMap[x]=W,i.pointShadowMatrix[x]=N.shadow.matrix,M++}i.point[x]=ee,x++}else if(N.isHemisphereLight){let ee=e.get(N);ee.skyColor.copy(N.color).multiplyScalar(V),ee.groundColor.copy(N.groundColor).multiplyScalar(V),i.hemi[b]=ee,b++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=p,i.ambient[2]=h;let C=i.hash;(C.sunLength!==d||C.directionalLength!==g||C.pointLength!==x||C.spotLength!==T||C.rectAreaLength!==v||C.hemiLength!==b||C.numSunShadows!==f||C.numDirectionalShadows!==I||C.numPointShadows!==M||C.numSpotShadows!==m||C.numSpotMaps!==S)&&(i.sun.length=d,i.directional.length=g,i.spot.length=T,i.rectArea.length=v,i.point.length=x,i.hemi.length=b,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=I,i.directionalShadowMap.length=I,i.directionalShadowMatrix.length=I,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,C.sunLength=d,C.directionalLength=g,C.pointLength=x,C.spotLength=T,C.rectAreaLength=v,C.hemiLength=b,C.numSunShadows=f,C.numDirectionalShadows=I,C.numPointShadows=M,C.numSpotShadows=m,C.numSpotMaps=S,i.version=SN++)}function c(l,u){let p=0,h=0,d=0,f=0,_=0,g=0,x=u.matrixWorldInverse;for(let T=0,v=l.length;T<v;T++){let b=l[T];if(b.isSunLight){let I=i.sun[p];I.direction.setFromMatrixPosition(b.matrixWorld),I.direction.transformDirection(x),p++}else if(b.isDirectionalLight){let I=i.directional[h];I.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(x),h++}else if(b.isSpotLight){let I=i.spot[f];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(x),I.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),I.direction.sub(r),I.direction.transformDirection(x),f++}else if(b.isRectAreaLight){let I=i.rectArea[_];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(x),o.identity(),s.copy(b.matrixWorld),s.premultiply(x),o.extractRotation(s),I.halfWidth.set(b.width*.5,0,0),I.halfHeight.set(0,b.height*.5,0),I.halfWidth.applyMatrix4(o),I.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){let I=i.point[d];I.position.setFromMatrixPosition(b.matrixWorld),I.position.applyMatrix4(x),d++}else if(b.isHemisphereLight){let I=i.hemi[g];I.direction.setFromMatrixPosition(b.matrixWorld),I.direction.transformDirection(x),g++}}}return{setup:a,setupView:c,state:i}}function rE(n){let e=new wN(n),t=[],i=[],r=[];function s(p){u.camera=p,t.length=0,i.length=0,r.length=0}function o(p){p.isLightProbeGrid?r.push(p):t.push(p)}function a(p){i.push(p)}function c(){e.setup(t),r.sort((p,h)=>p.priority-h.priority||p.id-h.id)}function l(p){e.setupView(t,p)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function EN(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new rE(n),e.set(r,[a])):s>=o.length?(a=new rE(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var AN=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,IN=`uniform sampler2D shadow_pass;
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
}`,RN=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],CN=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],sE=new Oe,Gl=new O,xg=new O;function PN(n,e,t){let i=new eo,r=new ze,s=new ze,o=new xt,a=new dh,c=new fh,l={},u=t.maxTextureSize,p={[Qr]:wi,[wi]:Qr,[Fi]:Fi},h=new Kr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:AN,fragmentShader:IN}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let f=new Ot;f.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ge(f,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rl;let x=this.type;this.render=function(M,m,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===YT&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rl);let P=n.getRenderTarget(),C=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Ho),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let N=x!==this.type;N&&m.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(V=>V.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,V=M.length;B<V;B++){let Y=M[B],W=Y.shadow;if(W===void 0){Xe("WebGLShadowMap:",Y,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);let ee=W.getFrameExtents();r.multiply(ee),s.copy(W.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ee.x),r.x=s.x*ee.x,W.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ee.y),r.y=s.y*ee.y,W.mapSize.y=s.y));let X=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=X,W.map===null||N===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Ya){if(Y.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new qi(r.x,r.y,{format:ao,type:Sr,minFilter:Gn,magFilter:Gn,generateMipmaps:!1}),W.map.texture.name=Y.name+".shadowMap",W.map.depthTexture=new Es(r.x,r.y,Ei),W.map.depthTexture.name=Y.name+".shadowMapDepth",W.map.depthTexture.format=Wr,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=en,W.map.depthTexture.magFilter=en}else Y.isPointLight?(W.map=new Vl(r.x),W.map.depthTexture=new dl(r.x,Mr)):(W.map=new qi(r.x,r.y),W.map.depthTexture=new Es(r.x,r.y,Mr)),W.map.depthTexture.name=Y.name+".shadowMap",W.map.depthTexture.format=Wr,this.type===Rl?(W.map.depthTexture.compareFunction=X?sg:rg,W.map.depthTexture.minFilter=Gn,W.map.depthTexture.magFilter=Gn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=en,W.map.depthTexture.magFilter=en);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==r.x||W.map.height!==r.y)&&W.map.setSize(r.x,r.y);let oe=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();Y.isPointLight!==!0&&W.updateMatrices(Y,S);let he=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:S.layers;for(let we=0;we<oe;we++){let Ve=W.getCamera(we);if(Y.isPointLight){let te=W.camera,xe=W.matrix,Me=Y.distance||te.far;Me!==te.far&&(te.far=Me,te.updateProjectionMatrix()),Gl.setFromMatrixPosition(Y.matrixWorld),te.position.copy(Gl),xg.copy(te.position),xg.add(RN[we]),te.up.copy(CN[we]),te.lookAt(xg),te.updateMatrixWorld(),xe.makeTranslation(-Gl.x,-Gl.y,-Gl.z),sE.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),W._frustum.setFromProjectionMatrix(sE,te.coordinateSystem,te.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,we),n.clear();else{we===0&&(n.setRenderTarget(W.map),n.clear());let te=W.getViewport(we);o.set(s.x*te.x,s.y*te.y,s.x*te.z,s.y*te.w),U.viewport(o)}i=W.getFrustum(we),b(m,S,Ve,Y,he,this.type)}W.isPointLightShadow!==!0&&this.type===Ya&&T(W,S),W.needsUpdate=!1}x=this.type,g.needsUpdate=!1,n.setRenderTarget(P,C,D)};function T(M,m){let S=e.update(_);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null?M.mapPass=new qi(r.x,r.y,{format:ao,type:Sr}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(m,null,S,h,_,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(m,null,S,d,_,null)}function v(M,m,S,P){let C=null,D=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)C=D;else if(C=S.isPointLight===!0?c:a,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let U=C.uuid,N=m.uuid,B=l[U];B===void 0&&(B={},l[U]=B);let V=B[N];V===void 0&&(V=C.clone(),B[N]=V,m.addEventListener("dispose",I)),C=V}if(C.visible=m.visible,C.wireframe=m.wireframe,P===Ya?C.side=m.shadowSide!==null?m.shadowSide:m.side:C.side=m.shadowSide!==null?m.shadowSide:p[m.side],C.alphaMap=m.alphaMap,C.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,C.map=m.map,C.clipShadows=m.clipShadows,C.clippingPlanes=m.clippingPlanes,C.clipIntersection=m.clipIntersection,C.displacementMap=m.displacementMap,C.displacementScale=m.displacementScale,C.displacementBias=m.displacementBias,C.wireframeLinewidth=m.wireframeLinewidth,C.linewidth=m.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=n.properties.get(C);U.light=S}return C}function b(M,m,S,P,C,D){if(M.visible===!1)return;if(M.layers.test(C)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===Ya)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let B=e.update(M),V=M.material;if(Array.isArray(V)){let Y=B.groups;for(let W=0,ee=Y.length;W<ee;W++){let X=Y[W],oe=V[X.materialIndex];if(oe&&oe.visible){let he=v(M,oe,P,D);M.onBeforeShadow(n,M,m,S,B,he,X),n.renderBufferDirect(S,null,B,he,M,X),M.onAfterShadow(n,M,m,S,B,he,X)}}}else if(V.visible){let Y=v(M,V,P,D);M.onBeforeShadow(n,M,m,S,B,Y,null),n.renderBufferDirect(S,null,B,Y,M,null),M.onAfterShadow(n,M,m,S,B,Y,null)}}let N=M.children;for(let B=0,V=N.length;B<V;B++)b(N[B],m,S,P,C,D)}function I(M){M.target.removeEventListener("dispose",I);for(let S in l){let P=l[S],C=M.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function LN(n,e){function t(){let F=!1,ne=new xt,le=null,de=new xt(0,0,0,0);return{setMask:function(be){le!==be&&!F&&(n.colorMask(be,be,be,be),le=be)},setLocked:function(be){F=be},setClear:function(be,Ae,Je,ae,ut){ut===!0&&(be*=ae,Ae*=ae,Je*=ae),ne.set(be,Ae,Je,ae),de.equals(ne)===!1&&(n.clearColor(be,Ae,Je,ae),de.copy(ne))},reset:function(){F=!1,le=null,de.set(-1,0,0,0)}}}function i(){let F=!1,ne=!1,le=null,de=null,be=null;return{setReversed:function(Ae){if(ne!==Ae){let Je=e.get("EXT_clip_control");Ae?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),ne=Ae;let ae=be;be=null,this.setClear(ae)}},getReversed:function(){return ne},setTest:function(Ae){Ae?fe(n.DEPTH_TEST):je(n.DEPTH_TEST)},setMask:function(Ae){le!==Ae&&!F&&(n.depthMask(Ae),le=Ae)},setFunc:function(Ae){if(ne&&(Ae=Cw[Ae]),de!==Ae){switch(Ae){case Jp:n.depthFunc(n.NEVER);break;case Qp:n.depthFunc(n.ALWAYS);break;case eh:n.depthFunc(n.LESS);break;case Na:n.depthFunc(n.LEQUAL);break;case th:n.depthFunc(n.EQUAL);break;case nh:n.depthFunc(n.GEQUAL);break;case ih:n.depthFunc(n.GREATER);break;case rh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}de=Ae}},setLocked:function(Ae){F=Ae},setClear:function(Ae){be!==Ae&&(be=Ae,ne&&(Ae=1-Ae),n.clearDepth(Ae))},reset:function(){F=!1,le=null,de=null,be=null,ne=!1}}}function r(){let F=!1,ne=null,le=null,de=null,be=null,Ae=null,Je=null,ae=null,ut=null;return{setTest:function($e){F||($e?fe(n.STENCIL_TEST):je(n.STENCIL_TEST))},setMask:function($e){ne!==$e&&!F&&(n.stencilMask($e),ne=$e)},setFunc:function($e,Ee,ht){(le!==$e||de!==Ee||be!==ht)&&(n.stencilFunc($e,Ee,ht),le=$e,de=Ee,be=ht)},setOp:function($e,Ee,ht){(Ae!==$e||Je!==Ee||ae!==ht)&&(n.stencilOp($e,Ee,ht),Ae=$e,Je=Ee,ae=ht)},setLocked:function($e){F=$e},setClear:function($e){ut!==$e&&(n.clearStencil($e),ut=$e)},reset:function(){F=!1,ne=null,le=null,de=null,be=null,Ae=null,Je=null,ae=null,ut=null}}}let s=new t,o=new i,a=new r,c={},l=new WeakMap,u={},p={},h={},d=new WeakMap,f=[],_=null,g=!1,x=null,T=null,v=null,b=null,I=null,M=null,m=null,S=new De(0,0,0),P=0,C=!1,D=null,U=null,N=null,B=null,V=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,ee=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(X)[1]),W=ee>=1):X.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),W=ee>=2);let oe=null,he={},we=n.getParameter(n.SCISSOR_BOX),Ve=n.getParameter(n.VIEWPORT),te=new xt().fromArray(we),xe=new xt().fromArray(Ve);function Me(F,ne,le,de){let be=new Uint8Array(4),Ae=n.createTexture();n.bindTexture(F,Ae),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Je=0;Je<le;Je++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(ne,0,n.RGBA,1,1,de,0,n.RGBA,n.UNSIGNED_BYTE,be):n.texImage2D(ne+Je,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,be);return Ae}let qe={};qe[n.TEXTURE_2D]=Me(n.TEXTURE_2D,n.TEXTURE_2D,1),qe[n.TEXTURE_CUBE_MAP]=Me(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),qe[n.TEXTURE_2D_ARRAY]=Me(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),qe[n.TEXTURE_3D]=Me(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),fe(n.DEPTH_TEST),o.setFunc(Na),Xt(!1),Ai(Um),fe(n.CULL_FACE),jt(Ho);function fe(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function je(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function tn(F,ne){return F===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===ne&&h[n.READ_FRAMEBUFFER]===ne?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ne),h[n.DRAW_FRAMEBUFFER]=ne,h[n.READ_FRAMEBUFFER]=ne,!0):h[F]===ne?!1:(n.bindFramebuffer(F,ne),h[F]=ne,!0)}function Fe(F){return F===n.FRAMEBUFFER&&(F=n.DRAW_FRAMEBUFFER),h[F]||null}function pt(F,ne){let le=f,de=!1;if(F){le=d.get(ne),le===void 0&&(le=[],d.set(ne,le));let be=F.textures;if(le.length!==be.length||le[0]!==n.COLOR_ATTACHMENT0){for(let Ae=0,Je=be.length;Ae<Je;Ae++)le[Ae]=n.COLOR_ATTACHMENT0+Ae;le.length=be.length,de=!0}}else le[0]!==n.BACK&&(le[0]=n.BACK,de=!0);de&&n.drawBuffers(le)}function It(F){return _!==F?(n.useProgram(F),_=F,!0):!1}let yt={[Vo]:n.FUNC_ADD,[JT]:n.FUNC_SUBTRACT,[QT]:n.FUNC_REVERSE_SUBTRACT};yt[ew]=n.MIN,yt[tw]=n.MAX;let xn={[nw]:n.ZERO,[iw]:n.ONE,[rw]:n.SRC_COLOR,[Gm]:n.SRC_ALPHA,[uw]:n.SRC_ALPHA_SATURATE,[cw]:n.DST_COLOR,[ow]:n.DST_ALPHA,[sw]:n.ONE_MINUS_SRC_COLOR,[Hm]:n.ONE_MINUS_SRC_ALPHA,[lw]:n.ONE_MINUS_DST_COLOR,[aw]:n.ONE_MINUS_DST_ALPHA,[pw]:n.CONSTANT_COLOR,[hw]:n.ONE_MINUS_CONSTANT_COLOR,[dw]:n.CONSTANT_ALPHA,[fw]:n.ONE_MINUS_CONSTANT_ALPHA};function jt(F,ne,le,de,be,Ae,Je,ae,ut,$e){if(F===Ho){g===!0&&(je(n.BLEND),g=!1);return}if(g===!1&&(fe(n.BLEND),g=!0),F!==ZT){if(F!==x||$e!==C){if((T!==Vo||I!==Vo)&&(n.blendEquation(n.FUNC_ADD),T=Vo,I=Vo),$e)switch(F){case Za:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case km:n.blendFunc(n.ONE,n.ONE);break;case Bm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zm:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:nt("WebGLState: Invalid blending: ",F);break}else switch(F){case Za:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case km:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Bm:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zm:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",F);break}v=null,b=null,M=null,m=null,S.set(0,0,0),P=0,x=F,C=$e}return}be=be||ne,Ae=Ae||le,Je=Je||de,(ne!==T||be!==I)&&(n.blendEquationSeparate(yt[ne],yt[be]),T=ne,I=be),(le!==v||de!==b||Ae!==M||Je!==m)&&(n.blendFuncSeparate(xn[le],xn[de],xn[Ae],xn[Je]),v=le,b=de,M=Ae,m=Je),(ae.equals(S)===!1||ut!==P)&&(n.blendColor(ae.r,ae.g,ae.b,ut),S.copy(ae),P=ut),x=F,C=!1}function ri(F,ne){F.side===Fi?je(n.CULL_FACE):fe(n.CULL_FACE);let le=F.side===wi;ne&&(le=!le),Xt(le),F.blending===Za&&F.transparent===!1?jt(Ho):jt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);let de=F.stencilWrite;a.setTest(de),de&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ni(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?fe(n.SAMPLE_ALPHA_TO_COVERAGE):je(n.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(F){D!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),D=F)}function Ai(F){F!==XT?(fe(n.CULL_FACE),F!==U&&(F===Um?n.cullFace(n.BACK):F===KT?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):je(n.CULL_FACE),U=F}function Pn(F){F!==N&&(W&&n.lineWidth(F),N=F)}function ni(F,ne,le){F?(fe(n.POLYGON_OFFSET_FILL),(B!==ne||V!==le)&&(B=ne,V=le,o.getReversed()&&(ne=-ne,le=-le),n.polygonOffset(ne,le))):je(n.POLYGON_OFFSET_FILL)}function Ii(F){F?fe(n.SCISSOR_TEST):je(n.SCISSOR_TEST)}function mi(F){F===void 0&&(F=n.TEXTURE0+Y-1),oe!==F&&(n.activeTexture(F),oe=F)}function z(F,ne,le){le===void 0&&(oe===null?le=n.TEXTURE0+Y-1:le=oe);let de=he[le];de===void 0&&(de={type:void 0,texture:void 0},he[le]=de),(de.type!==F||de.texture!==ne)&&(oe!==le&&(n.activeTexture(le),oe=le),n.bindTexture(F,ne||qe[F]),de.type=F,de.texture=ne)}function gi(){let F=he[oe];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Ke(){try{n.compressedTexImage2D(...arguments)}catch(F){nt("WebGLState:",F)}}function Zt(){try{n.compressedTexImage3D(...arguments)}catch(F){nt("WebGLState:",F)}}function ve(){try{n.texSubImage2D(...arguments)}catch(F){nt("WebGLState:",F)}}function nn(){try{n.texSubImage3D(...arguments)}catch(F){nt("WebGLState:",F)}}function Ye(){try{n.compressedTexSubImage2D(...arguments)}catch(F){nt("WebGLState:",F)}}function ot(){try{n.compressedTexSubImage3D(...arguments)}catch(F){nt("WebGLState:",F)}}function L(){try{n.texStorage2D(...arguments)}catch(F){nt("WebGLState:",F)}}function R(){try{n.texStorage3D(...arguments)}catch(F){nt("WebGLState:",F)}}function q(){try{n.texImage2D(...arguments)}catch(F){nt("WebGLState:",F)}}function ce(){try{n.texImage3D(...arguments)}catch(F){nt("WebGLState:",F)}}function re(F){return p[F]!==void 0?p[F]:n.getParameter(F)}function me(F,ne){p[F]!==ne&&(n.pixelStorei(F,ne),p[F]=ne)}function _e(F){te.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),te.copy(F))}function ie(F){xe.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),xe.copy(F))}function se(F,ne){let le=l.get(ne);le===void 0&&(le=new WeakMap,l.set(ne,le));let de=le.get(F);de===void 0&&(de=n.getUniformBlockIndex(ne,F.name),n.uniformBlockBinding(ne,de,de),le.set(F,de))}function ye(F,ne,le){let be=l.get(ne).get(F);c[be]!==le&&(n.bindBufferBase(n.UNIFORM_BUFFER,be,le),c[be]=le)}function Ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},p={},oe=null,he={},h={},c={},d=new WeakMap,f=[],_=null,g=!1,x=null,T=null,v=null,b=null,I=null,M=null,m=null,S=new De(0,0,0),P=0,C=!1,D=null,U=null,N=null,B=null,V=null,te.set(0,0,n.canvas.width,n.canvas.height),xe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:fe,disable:je,bindFramebuffer:tn,getBoundFramebuffer:Fe,drawBuffers:pt,useProgram:It,setBlending:jt,setMaterial:ri,setFlipSided:Xt,setCullFace:Ai,setLineWidth:Pn,setPolygonOffset:ni,setScissorTest:Ii,activeTexture:mi,bindTexture:z,unbindTexture:gi,compressedTexImage2D:Ke,compressedTexImage3D:Zt,texImage2D:q,texImage3D:ce,pixelStorei:me,getParameter:re,updateUBOMapping:se,uniformBlockBinding:ye,texStorage2D:L,texStorage3D:R,texSubImage2D:ve,texSubImage3D:nn,compressedTexSubImage2D:Ye,compressedTexSubImage3D:ot,scissor:_e,viewport:ie,reset:Ue}}function DN(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ze,u=new WeakMap,p=new Set,h,d=new WeakMap,f=new Set,_=new FinalizationRegistry(L=>f.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,R){return g?new OffscreenCanvas(L,R):ka("canvas")}function T(L,R,q){let ce=1,re=ot(L);if((re.width>q||re.height>q)&&(ce=q/Math.max(re.width,re.height)),ce<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let me=Math.floor(ce*re.width),_e=Math.floor(ce*re.height);h===void 0&&(h=x(me,_e));let ie=R?x(me,_e):h;return ie.width=me,ie.height=_e,ie.getContext("2d").drawImage(L,0,0,me,_e),Xe("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+me+"x"+_e+")."),ie}else return"data"in L&&Xe("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),L;return L}function v(L){return L.type===Ei&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function b(L){n.generateMipmap(L)}function I(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(L,R,q,ce,re,me=!1){if(L!==null){if(n[L]!==void 0)return n[L];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let _e;ce&&(_e=e.get("EXT_texture_norm16"),_e||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=R;if(R===n.RED&&(q===n.FLOAT&&(ie=n.R32F),q===n.HALF_FLOAT&&(ie=n.R16F),q===n.UNSIGNED_BYTE&&(ie=n.R8),q===n.UNSIGNED_SHORT&&_e&&(ie=_e.R16_EXT),q===n.SHORT&&_e&&(ie=_e.R16_SNORM_EXT)),R===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(ie=n.R8UI),q===n.UNSIGNED_SHORT&&(ie=n.R16UI),q===n.UNSIGNED_INT&&(ie=n.R32UI),q===n.BYTE&&(ie=n.R8I),q===n.SHORT&&(ie=n.R16I),q===n.INT&&(ie=n.R32I)),R===n.RG&&(q===n.FLOAT&&(ie=n.RG32F),q===n.HALF_FLOAT&&(ie=n.RG16F),q===n.UNSIGNED_BYTE&&(ie=n.RG8),q===n.UNSIGNED_SHORT&&_e&&(ie=_e.RG16_EXT),q===n.SHORT&&_e&&(ie=_e.RG16_SNORM_EXT)),R===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(ie=n.RG8UI),q===n.UNSIGNED_SHORT&&(ie=n.RG16UI),q===n.UNSIGNED_INT&&(ie=n.RG32UI),q===n.BYTE&&(ie=n.RG8I),q===n.SHORT&&(ie=n.RG16I),q===n.INT&&(ie=n.RG32I)),R===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(ie=n.RGB8UI),q===n.UNSIGNED_SHORT&&(ie=n.RGB16UI),q===n.UNSIGNED_INT&&(ie=n.RGB32UI),q===n.BYTE&&(ie=n.RGB8I),q===n.SHORT&&(ie=n.RGB16I),q===n.INT&&(ie=n.RGB32I)),R===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(ie=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(ie=n.RGBA16UI),q===n.UNSIGNED_INT&&(ie=n.RGBA32UI),q===n.BYTE&&(ie=n.RGBA8I),q===n.SHORT&&(ie=n.RGBA16I),q===n.INT&&(ie=n.RGBA32I)),R===n.RGB&&(q===n.UNSIGNED_SHORT&&_e&&(ie=_e.RGB16_EXT),q===n.SHORT&&_e&&(ie=_e.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(ie=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(ie=n.R11F_G11F_B10F)),R===n.RGBA){let se=me?tl:rt.getTransfer(re);q===n.FLOAT&&(ie=n.RGBA32F),q===n.HALF_FLOAT&&(ie=n.RGBA16F),q===n.UNSIGNED_BYTE&&(ie=se===$t?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&_e&&(ie=_e.RGBA16_EXT),q===n.SHORT&&_e&&(ie=_e.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(ie=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(ie=n.RGB5_A1)}return(ie===n.R16F||ie===n.R32F||ie===n.RG16F||ie===n.RG32F||ie===n.RGBA16F||ie===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function m(L,R){let q;return L?R===null||R===Mr||R===Wo?q=n.DEPTH24_STENCIL8:R===Ei?q=n.DEPTH32F_STENCIL8:R===Qa&&(q=n.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Mr||R===Wo?q=n.DEPTH_COMPONENT24:R===Ei?q=n.DEPTH_COMPONENT32F:R===Qa&&(q=n.DEPTH_COMPONENT16),q}function S(L,R){return v(L)===!0||L.isFramebufferTexture&&L.minFilter!==en&&L.minFilter!==Gn?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function P(L){let R=new WeakRef(L);i.get(L).__ref=R,f.add(R),_.register(L,R,R)}function C(L){let R=i.get(L).__ref;R!==void 0&&(f.delete(R),_.unregister(R))}function D(L){N(L.target)}function U(L){B(L.target)}function N(L){L.removeEventListener("dispose",D),C(L),Y(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&p.delete(L)}function B(L){L.removeEventListener("dispose",U),C(L),ee(L)}function V(){for(let L of f){let R=L.deref();R!==void 0&&(R.isRenderTarget===!0?B(R):N(R))}f.clear(),p.clear()}function Y(L){let R=i.get(L);if(R.__webglInit===void 0)return;let q=L.source,ce=d.get(q);if(ce){let re=ce[R.__cacheKey];re.usedTimes--,re.usedTimes===0&&W(L),Object.keys(ce).length===0&&d.delete(q)}i.remove(L)}function W(L){let R=i.get(L);n.deleteTexture(R.__webglTexture);let q=L.source,ce=d.get(q);delete ce[R.__cacheKey],o.memory.textures--}function ee(L){let R=i.get(L);R.__depthDisposeCallback&&R.__depthDisposeCallback();let q=L.depthTexture;if(q&&q.renderTarget===L&&N(q),L.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(R.__webglFramebuffer[re]))for(let me=0;me<R.__webglFramebuffer[re].length;me++)n.deleteFramebuffer(R.__webglFramebuffer[re][me]);else n.deleteFramebuffer(R.__webglFramebuffer[re]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[re])}else{if(Array.isArray(R.__webglFramebuffer))for(let re=0;re<R.__webglFramebuffer.length;re++)n.deleteFramebuffer(R.__webglFramebuffer[re]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let re=0;re<R.__webglColorRenderbuffer.length;re++)R.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[re]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let ce=L.textures;for(let re=0,me=ce.length;re<me;re++){let _e=i.get(ce[re]);_e.__webglTexture&&(n.deleteTexture(_e.__webglTexture),o.memory.textures--),i.remove(ce[re])}i.remove(L)}let X=0;function oe(){X=0}function he(){return X}function we(L){X=L}function Ve(){let L=X;return L>=r.maxTextures&&Xe("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+r.maxTextures),X+=1,L}function te(L){let R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.mipmapsAutoUpdate),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function xe(L,R){let q=i.get(L);if(L.isVideoTexture&&nn(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&q.__version!==L.version){let ce=L.image;if(ce===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{jt(q,L,R);return}}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+R)}function Me(L,R){let q=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){jt(q,L,R);return}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+R)}function qe(L,R){let q=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){jt(q,L,R);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+R)}function fe(L,R){let q=i.get(L);if(L.version>0&&q.__version!==L.version){ri(q,L,R);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+R)}let je={[gr]:n.REPEAT,[Mi]:n.CLAMP_TO_EDGE,[Fa]:n.MIRRORED_REPEAT},tn={[en]:n.NEAREST,[Ja]:n.NEAREST_MIPMAP_NEAREST,[Ll]:n.NEAREST_MIPMAP_LINEAR,[Gn]:n.LINEAR,[Sh]:n.LINEAR_MIPMAP_NEAREST,[ts]:n.LINEAR_MIPMAP_LINEAR},Fe={[Mw]:n.NEVER,[og]:n.ALWAYS,[Sw]:n.LESS,[rg]:n.LEQUAL,[Tw]:n.EQUAL,[sg]:n.GEQUAL,[ww]:n.GREATER,[Ew]:n.NOTEQUAL};function pt(L,R){let q=R.magFilter,ce=R.minFilter;if(R.type===Ei&&R.format!==Wr&&R.format!==ns&&e.has("OES_texture_float_linear")===!1&&((q!==en||ce!==en&&ce!==Ja)&&er("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=en,ce=ce!==en&&ce!==Gn&&R.mipmaps.length>0?Ja:en),n.texParameteri(L,n.TEXTURE_WRAP_S,je[R.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,je[R.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,je[R.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,tn[q]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,tn[ce]),R.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Fe[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===en||R.minFilter!==Ll&&R.minFilter!==ts||R.type===Ei&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let re=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function It(L,R){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",D),P(R));let ce=R.source,re=d.get(ce);re===void 0&&(re={},d.set(ce,re));let me=te(R);if(me!==L.__cacheKey){re[me]===void 0&&(re[me]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),re[me].usedTimes++;let _e=re[L.__cacheKey];_e!==void 0&&(re[L.__cacheKey].usedTimes--,_e.usedTimes===0&&W(R)),L.__cacheKey=me,L.__webglTexture=re[me].texture}return q}function yt(L,R,q){return Math.floor(Math.floor(L/q)/R)}function xn(L,R,q,ce){let me=L.updateRanges;if(me.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,q,ce,R.data);else{me.sort((Ue,F)=>Ue.start-F.start);let _e=0;for(let Ue=1;Ue<me.length;Ue++){let F=me[_e],ne=me[Ue],le=F.start+F.count,de=yt(ne.start,R.width,4),be=yt(F.start,R.width,4);ne.start<=le+1&&de===be&&yt(ne.start+ne.count-1,R.width,4)===de?F.count=Math.max(F.count,ne.start+ne.count-F.start):(++_e,me[_e]=ne)}me.length=_e+1;let ie=t.getParameter(n.UNPACK_ROW_LENGTH),se=t.getParameter(n.UNPACK_SKIP_PIXELS),ye=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let Ue=0,F=me.length;Ue<F;Ue++){let ne=me[Ue],le=Math.floor(ne.start/4),de=Math.ceil(ne.count/4),be=le%R.width,Ae=Math.floor(le/R.width),Je=de,ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,be),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ae),t.texSubImage2D(n.TEXTURE_2D,0,be,Ae,Je,ae,q,ce,R.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ie),t.pixelStorei(n.UNPACK_SKIP_PIXELS,se),t.pixelStorei(n.UNPACK_SKIP_ROWS,ye)}}function jt(L,R,q){let ce=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ce=n.TEXTURE_3D);let re=It(L,R),me=R.source;t.bindTexture(ce,L.__webglTexture,n.TEXTURE0+q);let _e=i.get(me);if(me.version!==_e.__version||re===!0){if(t.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let ae=rt.getPrimaries(rt.workingColorSpace),ut=R.colorSpace===Ds?null:rt.getPrimaries(R.colorSpace),$e=R.colorSpace===Ds||ae===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment);let se=T(R.image,!1,r.maxTextureSize);se=Ye(R,se);let ye=s.convert(R.format,R.colorSpace),Ue=s.convert(R.type),F=M(R.internalFormat,ye,Ue,R.normalized,R.colorSpace,R.isVideoTexture);pt(ce,R);let ne,le=R.mipmaps,de=R.isVideoTexture!==!0,be=_e.__version===void 0||re===!0,Ae=me.dataReady,Je=S(R,se);if(R.isDepthTexture)F=m(R.format===ns,R.type),be&&(de?t.texStorage2D(n.TEXTURE_2D,1,F,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,F,se.width,se.height,0,ye,Ue,null));else if(R.isDataTexture)if(le.length>0){de&&be&&t.texStorage2D(n.TEXTURE_2D,Je,F,le[0].width,le[0].height);for(let ae=0,ut=le.length;ae<ut;ae++)ne=le[ae],de?Ae&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,ne.width,ne.height,ye,Ue,ne.data):t.texImage2D(n.TEXTURE_2D,ae,F,ne.width,ne.height,0,ye,Ue,ne.data);R.generateMipmaps=!1}else de?(be&&t.texStorage2D(n.TEXTURE_2D,Je,F,se.width,se.height),Ae&&xn(R,se,ye,Ue)):t.texImage2D(n.TEXTURE_2D,0,F,se.width,se.height,0,ye,Ue,se.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){de&&be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Je,F,le[0].width,le[0].height,se.depth);for(let ae=0,ut=le.length;ae<ut;ae++)if(ne=le[ae],R.format!==tr)if(ye!==null)if(de){if(Ae)if(R.layerUpdates.size>0){let $e=mg(ne.width,ne.height,R.format,R.type);for(let Ee of R.layerUpdates){let ht=ne.data.subarray(Ee*$e/ne.data.BYTES_PER_ELEMENT,(Ee+1)*$e/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,Ee,ne.width,ne.height,1,ye,ht)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,ne.width,ne.height,se.depth,ye,ne.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,F,ne.width,ne.height,se.depth,0,ne.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?Ae&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,ne.width,ne.height,se.depth,ye,Ue,ne.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,F,ne.width,ne.height,se.depth,0,ye,Ue,ne.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{de&&be&&t.texStorage2D(n.TEXTURE_2D,Je,F,le[0].width,le[0].height);for(let ae=0,ut=le.length;ae<ut;ae++)ne=le[ae],R.format!==tr?ye!==null?de?Ae&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,ne.width,ne.height,ye,ne.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,F,ne.width,ne.height,0,ne.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?Ae&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,ne.width,ne.height,ye,Ue,ne.data):t.texImage2D(n.TEXTURE_2D,ae,F,ne.width,ne.height,0,ye,Ue,ne.data)}else if(R.isDataArrayTexture)if(de){if(be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Je,F,se.width,se.height,se.depth),Ae)if(R.layerUpdates.size>0){let ae=mg(se.width,se.height,R.format,R.type);for(let ut of R.layerUpdates){let $e=se.data.subarray(ut*ae/se.data.BYTES_PER_ELEMENT,(ut+1)*ae/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ut,se.width,se.height,1,ye,Ue,$e)}R.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ye,Ue,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,F,se.width,se.height,se.depth,0,ye,Ue,se.data);else if(R.isData3DTexture)de?(be&&t.texStorage3D(n.TEXTURE_3D,Je,F,se.width,se.height,se.depth),Ae&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ye,Ue,se.data)):t.texImage3D(n.TEXTURE_3D,0,F,se.width,se.height,se.depth,0,ye,Ue,se.data);else if(R.isFramebufferTexture){if(be)if(de)t.texStorage2D(n.TEXTURE_2D,Je,F,se.width,se.height);else{let ae=se.width,ut=se.height;for(let $e=0;$e<Je;$e++)t.texImage2D(n.TEXTURE_2D,$e,F,ae,ut,0,ye,Ue,null),ae>>=1,ut>>=1}}else if(R.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ae=n.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),se.hasAttribute("drawable")||se.setAttribute("drawable",""),se.parentNode!==ae){ae.appendChild(se),p.add(R),ae.onpaint=ht=>{let yn=ht.changedElements;for(let Ri of p)yn.includes(Ri.image)&&(Ri.needsUpdate=!0)},ae.requestPaint();return}let ut;try{ut=ae.getElementImageDefaultSize(se)}catch(ht){if(ht.name!=="InvalidStateError")throw ht;ae.requestPaint();return}let $e=Math.ceil(ut.width),Ee=Math.ceil(ut.height);if($e===0||Ee===0)return;(be||L.__width!==$e||L.__height!==Ee)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,$e,Ee,0,n.RGBA,n.UNSIGNED_BYTE,null),L.__width=$e,L.__height=Ee),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,se,{width:$e,height:Ee}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(le.length>0){if(de&&be){let ae=ot(le[0]);t.texStorage2D(n.TEXTURE_2D,Je,F,ae.width,ae.height)}for(let ae=0,ut=le.length;ae<ut;ae++)ne=le[ae],de?Ae&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,ye,Ue,ne):t.texImage2D(n.TEXTURE_2D,ae,F,ye,Ue,ne);R.generateMipmaps=!1}else if(de){if(be){let ae=ot(se);t.texStorage2D(n.TEXTURE_2D,Je,F,ae.width,ae.height)}Ae&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ye,Ue,se)}else t.texImage2D(n.TEXTURE_2D,0,F,ye,Ue,se);v(R)&&R.mipmapsAutoUpdate===!0&&b(ce),_e.__version=me.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function ri(L,R,q){if(R.image.length!==6)return;let ce=It(L,R),re=R.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+q);let me=i.get(re);if(re.version!==me.__version||ce===!0){t.activeTexture(n.TEXTURE0+q);let _e=rt.getPrimaries(rt.workingColorSpace),ie=R.colorSpace===Ds?null:rt.getPrimaries(R.colorSpace),se=R.colorSpace===Ds||_e===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let ye=R.isCompressedTexture||R.image[0].isCompressedTexture,Ue=R.image[0]&&R.image[0].isDataTexture,F=[];for(let Ee=0;Ee<6;Ee++)!ye&&!Ue?F[Ee]=T(R.image[Ee],!0,r.maxCubemapSize):F[Ee]=Ue?R.image[Ee].image:R.image[Ee],F[Ee]=Ye(R,F[Ee]);let ne=F[0],le=s.convert(R.format,R.colorSpace),de=s.convert(R.type),be=M(R.internalFormat,le,de,R.normalized,R.colorSpace),Ae=R.isVideoTexture!==!0,Je=me.__version===void 0||ce===!0,ae=re.dataReady,ut=S(R,ne);pt(n.TEXTURE_CUBE_MAP,R);let $e;if(R.isDepthTexture){if(be=m(R.format===ns,R.type),Je)if(Ae)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,be,ne.width,ne.height);else for(let Ee=0;Ee<6;Ee++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,be,ne.width,ne.height,0,le,de,null)}else if(ye){Ae&&Je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ut,be,ne.width,ne.height);for(let Ee=0;Ee<6;Ee++){$e=F[Ee].mipmaps;for(let ht=0;ht<$e.length;ht++){let yn=$e[ht];R.format!==tr?le!==null?Ae?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ht,0,0,yn.width,yn.height,le,yn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ht,be,yn.width,yn.height,0,yn.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ae?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ht,0,0,yn.width,yn.height,le,de,yn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ht,be,yn.width,yn.height,0,le,de,yn.data)}}}else{if($e=R.mipmaps,Ae&&Je){$e.length>0&&ut++;let Ee=ot(F[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ut,be,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(Ue){Ae?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,F[Ee].width,F[Ee].height,le,de,F[Ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,be,F[Ee].width,F[Ee].height,0,le,de,F[Ee].data);for(let ht=0;ht<$e.length;ht++){let Ri=$e[ht].image[Ee].image;Ae?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ht+1,0,0,Ri.width,Ri.height,le,de,Ri.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ht+1,be,Ri.width,Ri.height,0,le,de,Ri.data)}}else{Ae?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,le,de,F[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,be,le,de,F[Ee]);for(let ht=0;ht<$e.length;ht++){let yn=$e[ht];Ae?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ht+1,0,0,le,de,yn.image[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,ht+1,be,le,de,yn.image[Ee])}}}v(R)&&R.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),me.__version=re.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function Xt(L,R,q,ce,re,me){let _e=s.convert(q.format,q.colorSpace),ie=s.convert(q.type),se=M(q.internalFormat,_e,ie,q.normalized,q.colorSpace),ye=i.get(R),Ue=i.get(q);if(Ue.__renderTarget=R,!ye.__hasExternalTextures){let F=Math.max(1,R.width>>me),ne=Math.max(1,R.height>>me);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,me,se,F,ne,R.depth,0,_e,ie,null):t.texImage2D(re,me,se,F,ne,0,_e,ie,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),ve(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,re,Ue.__webglTexture,0,Zt(R)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,re,Ue.__webglTexture,me),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ai(L,R,q){if(n.bindRenderbuffer(n.RENDERBUFFER,L),R.depthBuffer){let ce=R.depthTexture,re=ce&&ce.isDepthTexture?ce.type:null,me=m(R.stencilBuffer,re),_e=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ve(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Zt(R),me,R.width,R.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Zt(R),me,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,me,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,_e,n.RENDERBUFFER,L)}else{let ce=R.textures;for(let re=0;re<ce.length;re++){let me=ce[re],_e=s.convert(me.format,me.colorSpace),ie=s.convert(me.type),se=M(me.internalFormat,_e,ie,me.normalized,me.colorSpace);ve(R)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Zt(R),se,R.width,R.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Zt(R),se,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,se,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Pn(L,R,q){let ce=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=i.get(R.depthTexture);re.__renderTarget=R;let me=ce?R.depthTexture.image[0]:R.depthTexture.image;(!re.__webglTexture||me.width!==R.width||me.height!==R.height)&&(me.width=R.width,me.height=R.height,R.depthTexture.needsUpdate=!0),ce?fe(R.depthTexture,0):xe(R.depthTexture,0);let _e=re.__webglTexture,ie=Zt(R),se=ce?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,ye=R.depthTexture.format===ns?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(R.depthTexture.format===Wr)ve(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ye,se,_e,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,ye,se,_e,0);else if(R.depthTexture.format===ns)ve(R)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ye,se,_e,0,ie):n.framebufferTexture2D(n.FRAMEBUFFER,ye,se,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ni(L){let R=i.get(L),q=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){let ce=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ce){let re=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ce.removeEventListener("dispose",re)};ce.addEventListener("dispose",re),R.__depthDisposeCallback=re}R.__boundDepthTexture=ce}if(L.depthTexture&&!R.__autoAllocateDepthBuffer)if(q)for(let ce=0;ce<6;ce++)Pn(R.__webglFramebuffer[ce],L,ce);else L.texture.mipmaps.length>0?Pn(R.__webglFramebuffer[0],L,0):Pn(R.__webglFramebuffer,L,0);else if(q){R.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[ce]),R.__webglDepthbuffer[ce]===void 0)R.__webglDepthbuffer[ce]=n.createRenderbuffer(),Ai(R.__webglDepthbuffer[ce],L,!1);else{let re=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=R.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,me)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),Ai(R.__webglDepthbuffer,L,!1);else{let re=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,me),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,me)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ii(L,R,q){let ce=i.get(L);R!==void 0&&Xt(ce.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&ni(L)}function mi(L){let R=L.texture,q=i.get(L),ce=i.get(R);L.addEventListener("dispose",U),P(L);let re=L.textures,me=L.isWebGLCubeRenderTarget===!0,_e=re.length>1;if(_e||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=R.version,o.memory.textures++),me){q.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(R.mipmaps.length>0){q.__webglFramebuffer[ie]=[];for(let se=0;se<R.mipmaps.length;se++)q.__webglFramebuffer[ie][se]=n.createFramebuffer()}else q.__webglFramebuffer[ie]=n.createFramebuffer()}else{if(R.mipmaps.length>0){q.__webglFramebuffer=[];for(let ie=0;ie<R.mipmaps.length;ie++)q.__webglFramebuffer[ie]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(_e)for(let ie=0,se=re.length;ie<se;ie++){let ye=i.get(re[ie]);ye.__webglTexture===void 0&&(ye.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&ve(L)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ie=0;ie<re.length;ie++){let se=re[ie];q.__webglColorRenderbuffer[ie]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[ie]);let ye=s.convert(se.format,se.colorSpace),Ue=s.convert(se.type),F=M(se.internalFormat,ye,Ue,se.normalized,se.colorSpace,L.isXRRenderTarget===!0),ne=Zt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,F,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ie,n.RENDERBUFFER,q.__webglColorRenderbuffer[ie])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),Ai(q.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(me){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),pt(n.TEXTURE_CUBE_MAP,R);for(let ie=0;ie<6;ie++)if(R.mipmaps.length>0)for(let se=0;se<R.mipmaps.length;se++)Xt(q.__webglFramebuffer[ie][se],L,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,se);else Xt(q.__webglFramebuffer[ie],L,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);v(R)?b(n.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let ie=0,se=re.length;ie<se;ie++){let ye=re[ie],Ue=i.get(ye),F=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(F=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(F,Ue.__webglTexture),pt(F,ye),Xt(q.__webglFramebuffer,L,ye,n.COLOR_ATTACHMENT0+ie,F,0),v(ye)&&b(F)}t.unbindTexture()}else{let ie=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ie=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ie,ce.__webglTexture),pt(ie,R),R.mipmaps.length>0)for(let se=0;se<R.mipmaps.length;se++)Xt(q.__webglFramebuffer[se],L,R,n.COLOR_ATTACHMENT0,ie,se);else Xt(q.__webglFramebuffer,L,R,n.COLOR_ATTACHMENT0,ie,0);v(R)?b(ie):R.mipmaps.length>0&&n.texParameteri(ie,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&ni(L)}function z(L){let R=L.textures;for(let q=0,ce=R.length;q<ce;q++){let re=R[q];if(v(re)&&re.mipmapsAutoUpdate===!0){let me=I(L),_e=i.get(re).__webglTexture;t.bindTexture(me,_e),b(me),t.unbindTexture()}}}let gi=[];function Ke(L){if(L.samples>0){if(ve(L)===!1){let R=L.textures,q=L.width,ce=L.height,re=n.COLOR_BUFFER_BIT,me=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_e=i.get(L),ie=R.length>1;if(ie)for(let ye=0;ye<R.length;ye++)t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let ye=0;ye<R.length;ye++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),ie){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,_e.__webglColorRenderbuffer[ye]);let Ue=i.get(R[ye]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ue,0)}n.blitFramebuffer(0,0,q,ce,0,0,q,ce,re,n.NEAREST),c===!0&&(gi.length=0,gi.push(n.COLOR_ATTACHMENT0+ye),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&gi.push(me),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,gi))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ie)for(let ye=0;ye<R.length;ye++){t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,_e.__webglColorRenderbuffer[ye]);let Ue=i.get(R[ye]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,_e.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,Ue,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){let R=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function Zt(L){return Math.min(r.maxSamples,L.samples)}function ve(L){let R=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function nn(L){let R=o.render.frame;u.get(L)!==R&&(u.set(L,R),L.update())}function Ye(L,R){let q=L.colorSpace,ce=L.format,re=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==Si&&q!==Ds&&(rt.getTransfer(q)===$t?(ce!==tr||re!==Ui)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",q)),R}function ot(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=Ve,this.resetTextureUnits=oe,this.getTextureUnits=he,this.setTextureUnits=we,this.setTexture2D=xe,this.setTexture2DArray=Me,this.setTexture3D=qe,this.setTextureCube=fe,this.rebindTextures=Ii,this.setupRenderTarget=mi,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Ke,this.setupDepthRenderbuffer=ni,this.setupFrameBufferTexture=Xt,this.useMultisampledRTT=ve,this.dispose=V}function ON(n,e){function t(i,r=Ds){let s,o=rt.getTransfer(r);if(i===Ui)return n.UNSIGNED_BYTE;if(i===wh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Eh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Qm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===eg)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Zm)return n.BYTE;if(i===Jm)return n.SHORT;if(i===Qa)return n.UNSIGNED_SHORT;if(i===Th)return n.INT;if(i===Mr)return n.UNSIGNED_INT;if(i===Ei)return n.FLOAT;if(i===Sr)return n.HALF_FLOAT;if(i===tg)return n.ALPHA;if(i===ng)return n.RGB;if(i===tr)return n.RGBA;if(i===Wr)return n.DEPTH_COMPONENT;if(i===ns)return n.DEPTH_STENCIL;if(i===Ah)return n.RED;if(i===Ih)return n.RED_INTEGER;if(i===ao)return n.RG;if(i===Rh)return n.RG_INTEGER;if(i===Ch)return n.RGBA_INTEGER;if(i===Dl||i===Ol||i===Nl||i===Fl)if(o===$t)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Dl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ol)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Nl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Dl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ol)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Nl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ph||i===Lh||i===Dh||i===Oh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ph)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Lh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Dh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Oh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Nh||i===Fh||i===Uh||i===kh||i===Bh||i===Ul||i===zh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Nh||i===Fh)return o===$t?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Uh)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===kh)return s.COMPRESSED_R11_EAC;if(i===Bh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Ul)return s.COMPRESSED_RG11_EAC;if(i===zh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Gh||i===Hh||i===Vh||i===$h||i===Wh||i===qh||i===jh||i===Xh||i===Kh||i===Yh||i===Zh||i===Jh||i===Qh||i===ed)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Gh)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Hh)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Vh)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===$h)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wh)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===qh)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jh)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xh)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Kh)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yh)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zh)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Jh)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qh)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ed)return o===$t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===td||i===nd||i===id)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===td)return o===$t?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===nd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===id)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===rd||i===sd||i===kl||i===od)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===rd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===sd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===kl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===od)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Wo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var NN=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,FN=`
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

}`,wg=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new fl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Kr({vertexShader:NN,fragmentShader:FN,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ge(new No(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eg=class extends xr{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,p=null,h=null,d=null,f=null,_=typeof XRWebGLBinding<"u",g=new wg,x={},T=t.getContextAttributes(),v=null,b=null,I=[],M=[],m=new ze,S=null,P=null,C=new In;C.viewport=new xt;let D=new In;D.viewport=new xt;let U=[C,D],N=new Mh,B=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let xe=I[te];return xe===void 0&&(xe=new Ha,I[te]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(te){let xe=I[te];return xe===void 0&&(xe=new Ha,I[te]=xe),xe.getGripSpace()},this.getHand=function(te){let xe=I[te];return xe===void 0&&(xe=new Ha,I[te]=xe),xe.getHandSpace()};function Y(te){let xe=M.indexOf(te.inputSource);if(xe===-1)return;let Me=I[xe];Me!==void 0&&(Me.update(te.inputSource,te.frame,l||o),Me.dispatchEvent({type:te.type,data:te.inputSource}))}function W(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",ee);for(let te=0;te<I.length;te++){let xe=M[te];xe!==null&&(M[te]=null,I[te].disconnect(xe))}B=null,V=null,g.reset();for(let te in x)delete x[te];if(e.setRenderTarget(v),d=null,h=null,p=null,r=null,b=null,Ve.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(m.width,m.height,!1),P!==null){let te=P.camera;te.fov=P.fov,te.zoom=P.zoom,te.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){s=te,i.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,i.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(te){l=te},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(r,t)),p},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(te){if(r=te,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",W),r.addEventListener("inputsourceschange",ee),T.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Me=null,qe=null,fe=null;T.depth&&(fe=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Me=T.stencil?ns:Wr,qe=T.stencil?Wo:Mr);let je={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:s};p=this.getBinding(),h=p.createProjectionLayer(je),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new qi(h.textureWidth,h.textureHeight,{format:tr,type:Ui,depthTexture:new Es(h.textureWidth,h.textureHeight,qe,void 0,void 0,void 0,void 0,void 0,void 0,Me),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Me={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,Me),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new qi(d.framebufferWidth,d.framebufferHeight,{format:tr,type:Ui,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Ve.setContext(r),Ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ee(te){for(let xe=0;xe<te.removed.length;xe++){let Me=te.removed[xe],qe=M.indexOf(Me);qe>=0&&(M[qe]=null,I[qe].disconnect(Me))}for(let xe=0;xe<te.added.length;xe++){let Me=te.added[xe],qe=M.indexOf(Me);if(qe===-1){for(let je=0;je<I.length;je++)if(je>=M.length){M.push(Me),qe=je;break}else if(M[je]===null){M[je]=Me,qe=je;break}if(qe===-1)break}let fe=I[qe];fe&&fe.connect(Me)}}function X(te,xe){xe===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(xe.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(r===null)return;let xe=te.near,Me=te.far;g.texture!==null&&(g.depthNear>0&&(xe=g.depthNear),g.depthFar>0&&(Me=g.depthFar)),N.near=D.near=C.near=xe,N.far=D.far=C.far=Me,(B!==N.near||V!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),B=N.near,V=N.far),N.layers.mask=te.layers.mask|6,C.layers.mask=N.layers.mask&-5,D.layers.mask=N.layers.mask&-3;let qe=te.parent,fe=N.cameras;X(N,qe);for(let je=0;je<fe.length;je++)X(fe[je],qe);N.projectionMatrix.copy(C.projectionMatrix),N.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&te.isPerspectiveCamera&&(P={camera:te,fov:te.fov,zoom:te.zoom}),oe(te,N,qe)};function oe(te,xe,Me){Me===null?te.matrix.copy(xe.matrixWorld):(te.matrix.copy(Me.matrixWorld),te.matrix.invert(),te.matrix.multiply(xe.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(xe.projectionMatrix),te.projectionMatrixInverse.copy(xe.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=Po*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&d===null))return c},this.setFoveation=function(te){c=te,h!==null&&(h.fixedFoveation=te),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=te)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(te){return x[te]};let he=null;function we(te,xe){if(u=xe.getViewerPose(l||o),f=xe,u!==null){let Me=u.views;d!==null&&(e.setRenderTargetFramebuffer(b,d.framebuffer),e.setRenderTarget(b));let qe=!1;Me.length!==N.cameras.length&&(N.cameras.length=0,qe=!0);for(let Fe=0;Fe<Me.length;Fe++){let pt=Me[Fe],It=null;if(d!==null)It=d.getViewport(pt);else{let xn=p.getViewSubImage(h,pt);It=xn.viewport,Fe===0&&(e.setRenderTargetTextures(b,xn.colorTexture,xn.depthStencilTexture),e.setRenderTarget(b))}let yt=U[Fe];yt===void 0&&(yt=new In,yt.layers.enable(Fe),yt.viewport=new xt,U[Fe]=yt),yt.matrix.fromArray(pt.transform.matrix),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.projectionMatrix.fromArray(pt.projectionMatrix),yt.projectionMatrixInverse.copy(yt.projectionMatrix).invert(),yt.viewport.set(It.x,It.y,It.width,It.height),Fe===0&&(N.matrix.copy(yt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),qe===!0&&N.cameras.push(yt)}let fe=r.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){p=i.getBinding();let Fe=p.getDepthInformation(Me[0]);Fe&&Fe.isValid&&Fe.texture&&g.init(Fe,r.renderState)}if(fe&&fe.includes("camera-access")&&_){e.state.unbindTexture(),p=i.getBinding();for(let Fe=0;Fe<Me.length;Fe++){let pt=Me[Fe].camera;if(pt){let It=x[pt];It||(It=new fl,x[pt]=It);let yt=p.getCameraImage(pt);It.sourceTexture=yt}}}}for(let Me=0;Me<I.length;Me++){let qe=M[Me],fe=I[Me];qe!==null&&fe!==void 0&&fe.update(qe,xe,l||o)}he&&he(te,xe),xe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xe}),f=null}let Ve=new oE;Ve.setAnimationLoop(we),this.setAnimationLoop=function(te){he=te},this.dispose=function(){}}},UN=new Oe,gE=new st;gE.set(-1,0,0,0,1,0,0,0,1);function kN(n,e){function t(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function i(g,x){x.color.getRGB(g.fogColor.value,hg(n)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function r(g,x,T,v,b){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?s(g,x):x.isMeshLambertMaterial?(s(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(s(g,x),p(g,x)):x.isMeshPhongMaterial?(s(g,x),u(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(s(g,x),h(g,x),x.isMeshPhysicalMaterial&&d(g,x,b)):x.isMeshMatcapMaterial?(s(g,x),f(g,x)):x.isMeshDepthMaterial?s(g,x):x.isMeshDistanceMaterial?(s(g,x),_(g,x)):x.isMeshNormalMaterial?s(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?c(g,x,T,v):x.isSpriteMaterial?l(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function s(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,t(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===wi&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,t(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===wi&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,t(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,t(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let T=e.get(x),v=T.envMap,b=T.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(UN.makeRotationFromEuler(b)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(gE),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function c(g,x,T,v){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*T,g.scale.value=v*.5,x.map&&(g.map.value=x.map,t(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function l(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function u(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function p(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function h(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function d(g,x,T){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===wi&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,x){x.matcap&&(g.matcap.value=x.matcap)}function _(g,x){let T=e.get(x).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function BN(n,e,t,i){let r={},s={};function o(T,v){let b=v.program;i.uniformBlockBinding(T,b,r[T.id])}function a(T,v){let b=r[T.id];b===void 0&&(f(T),b=c(T),r[T.id]=b,T.addEventListener("dispose",g));let I=v.program;i.updateUBOMapping(T,I);let M=e.render.frame;s[T.id]!==M&&(l(T),s[T.id]=M)}function c(T){let v=n.createBuffer(),b=T.__size,I=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,b,I),n.bindBuffer(n.UNIFORM_BUFFER,null),v}function l(T){let v=r[T.id],b=T.uniforms,I=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let M=0,m=b.length;M<m;M++){let S=b[M];if(Array.isArray(S))for(let P=0,C=S.length;P<C;P++)u(S[P],M,P,I);else u(S,M,0,I)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(T,v,b,I){if(h(T,v,b,I)===!0){let M=T.__offset,m=T.value;if(Array.isArray(m)){let S=0;for(let P=0;P<m.length;P++){let C=m[P],D=_(C,!0);p(C,T.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else p(m,T.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,T.__data)}}function p(T,v,b){typeof T=="number"||typeof T=="boolean"?v[b]=T:T.isMatrix3?(v[b]=T.elements[0],v[b+1]=T.elements[1],v[b+2]=T.elements[2],v[b+3]=0,v[b+4]=T.elements[3],v[b+5]=T.elements[4],v[b+6]=T.elements[5],v[b+7]=0,v[b+8]=T.elements[6],v[b+9]=T.elements[7],v[b+10]=T.elements[8],v[b+11]=0):ArrayBuffer.isView(T)?v.set(T.subarray(0,v.length-b),b):T.toArray(v,b)}function h(T,v,b,I){let M=T.value,m=v+"_"+b;if(Array.isArray(M)){I[m]===void 0&&(I[m]=[]);let S=I[m],P=!1;for(let C=0;C<M.length;C++)d(M[C],S,C)===!0&&(P=!0);return P}return d(M,I,m)}function d(T,v,b){if(v[b]===void 0)return typeof T=="number"||typeof T=="boolean"?v[b]=T:ArrayBuffer.isView(T)?v[b]=T.slice():v[b]=T.clone(),!0;{let I=v[b];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return v[b]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(I.equals(T)===!1)return I.copy(T),!0}}return!1}function f(T){let v=T.uniforms,b=0,I=16;for(let m=0,S=v.length;m<S;m++){let P=Array.isArray(v[m])?v[m]:[v[m]];for(let C=0,D=P.length;C<D;C++){let U=P[C],N=Array.isArray(U.value)?U.value:[U.value],B=Array.isArray(v[m])||Array.isArray(U.value),V=b;for(let W=0,ee=N.length;W<ee;W++){let X=N[W],oe=_(X,B),he=b%I,we=he%oe.boundary,Ve=he+we;b+=we,Ve!==0&&I-Ve<oe.storage&&(b+=I-Ve),W===0&&(V=b),b+=oe.storage}let Y=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new Y((b-V)/Float32Array.BYTES_PER_ELEMENT),U.__offset=V}}let M=b%I;return M>0&&(b+=I-M),T.__size=b,T.__cache={},this}function _(T,v){let b={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(b.boundary=4,b.storage=4):T.isVector2?(b.boundary=8,b.storage=8):T.isVector3||T.isColor?(b.boundary=16,b.storage=12):T.isVector4?(b.boundary=16,b.storage=16):T.isMatrix3?(b.boundary=16,b.storage=48):T.isMatrix4?(b.boundary=16,b.storage=64):T.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(b.boundary=16,b.storage=T.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",T),v===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(T){let v=T.target;v.removeEventListener("dispose",g),n.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function x(){for(let T in r)n.deleteBuffer(r[T]);r={},s={}}return{bind:o,update:a,dispose:x}}var zN=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),rs=null;function GN(){return rs===null&&(rs=new Wa(zN,16,16,ao,Sr),rs.name="DFG_LUT",rs.minFilter=Gn,rs.magFilter=Gn,rs.wrapS=Mi,rs.wrapT=Mi,rs.generateMipmaps=!1,rs.needsUpdate=!0),rs}var dd=class{constructor(e={}){let{canvas:t=Aw(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Ui}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let _=d,g=new Set([Ch,Rh,Ih]),x=new Set([Ui,Mr,Qa,Wo,wh,Eh]),T=new Uint32Array(4),v=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,M=null,m=[],S=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,U=null,N=null,B=null,V=null;this._outputColorSpace=bt;let Y=0,W=0,ee=null,X=-1,oe=null,he=new xt,we=new xt,Ve=null,te=new De(0),xe=0,Me=t.width,qe=t.height,fe=1,je=null,tn=null,Fe=new xt(0,0,Me,qe),pt=new xt(0,0,Me,qe),It=!1,yt=new eo,xn=new ch,jt=!1,ri=!1,Xt=new Oe,Ai=new O,Pn=new xt,ni={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ii=!1;function mi(){return ee===null?fe:1}let z=i;function gi(w,k){return t.getContext(w,k)}let Ke,Zt,ve,nn,Ye,ot,L,R,q,ce,re,me,_e,ie,se,ye,Ue,F,ne,le,de,be,Ae;try{let w={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ut,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),z===null){let k="webgl2";if(z=gi(k,w),z===null)throw gi(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(w){throw t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),nt("WebGLRenderer: "+w.message),w}function Je(){Ke=new J2(z),Ke.init(),de=new ON(z,Ke),Zt=new G2(z,Ke,e,de),ve=new LN(z,Ke),Zt.reversedDepthBuffer&&h&&ve.buffers.depth.setReversed(!0),N=z.createFramebuffer(),B=z.createFramebuffer(),V=z.createFramebuffer(),nn=new tO(z),Ye=new yN,ot=new DN(z,Ke,ve,Ye,Zt,de,nn),L=new Z2(C),R=new e3(z),be=new B2(z,R),q=new Q2(z,R,nn,be),ce=new iO(z,q,R,be,nn),F=new nO(z,Zt,ot),se=new H2(Ye),re=new xN(C,L,Ke,Zt,be,se),me=new kN(C,Ye),_e=new vN,ie=new EN(Ke),Ue=new k2(C,L,ve,ce,f,c),ye=new PN(C,ce,Zt),Ae=new BN(z,nn,Zt,ve),ne=new z2(z,Ke,nn),le=new eO(z,Ke,nn),nn.programs=re.programs,C.capabilities=Zt,C.extensions=Ke,C.properties=Ye,C.renderLists=_e,C.shadowMap=ye,C.state=ve,C.info=nn}_!==Ui&&(P=new sO(_,t.width,t.height,a,r,s));let ae=new Eg(C,z);this.xr=ae,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let w=Ke.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Ke.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(w){w===void 0||w===fe||(fe=w,this.setSize(Me,qe,!1))},this.getSize=function(w){return w.set(Me,qe)},this.setSize=function(w,k,J=!0){if(ae.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}Me=w,qe=k,t.width=Math.floor(w*fe),t.height=Math.floor(k*fe),J===!0&&(t.style.width=w+"px",t.style.height=k+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,w,k)},this.getDrawingBufferSize=function(w){return w.set(Me*fe,qe*fe).floor()},this.setDrawingBufferSize=function(w,k,J){Me=w,qe=k,fe=J,t.width=Math.floor(w*J),t.height=Math.floor(k*J),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,w,k)},this.setEffects=function(w){if(_===Ui){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let k=0;k<w.length;k++)if(w[k].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(he)},this.getViewport=function(w){return w.copy(Fe)},this.setViewport=function(w,k,J,j){w.isVector4?Fe.set(w.x,w.y,w.z,w.w):Fe.set(w,k,J,j),ve.viewport(he.copy(Fe).multiplyScalar(mi()).round())},this.getScissor=function(w){return w.copy(pt)},this.setScissor=function(w,k,J,j){w.isVector4?pt.set(w.x,w.y,w.z,w.w):pt.set(w,k,J,j),ve.scissor(we.copy(pt).multiplyScalar(mi()).round())},this.getScissorTest=function(){return It},this.setScissorTest=function(w){ve.setScissorTest(It=w)},this.setOpaqueSort=function(w){je=w},this.setTransparentSort=function(w){tn=w},this.getClearColor=function(w){return w.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(w=!0,k=!0,J=!0){let j=0;if(w){let K=!1;if(ee!==null){let Se=ee.texture.format;K=g.has(Se)}if(K){let Se=ee.texture.type,Ge=x.has(Se),Te=Ue.getClearColor(),Le=Ue.getClearAlpha(),Ze=Te.r,it=Te.g,Rt=Te.b;Ge?(T[0]=Ze,T[1]=it,T[2]=Rt,T[3]=Le,z.clearBufferuiv(z.COLOR,0,T)):(v[0]=Ze,v[1]=it,v[2]=Rt,v[3]=Le,z.clearBufferiv(z.COLOR,0,v))}else j|=z.COLOR_BUFFER_BIT}k&&(j|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(j|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&z.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),U=w},this.dispose=function(){t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),P!==null&&P.dispose(),Ue.dispose(),_e.dispose(),ie.dispose(),ot.dispose(),Ye.dispose(),L.dispose(),ce.dispose(),q.dispose(),be.dispose(),Ae.dispose(),re.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",cc),ae.removeEventListener("sessionend",Ql),cs.stop()};function ut(w){w.preventDefault(),nl("WebGLRenderer: Context Lost."),D=!0}function $e(){nl("WebGLRenderer: Context Restored."),D=!1;let w=nn.autoReset,k=ye.enabled,J=ye.autoUpdate,j=ye.needsUpdate,K=ye.type;Je(),nn.autoReset=w,ye.enabled=k,ye.autoUpdate=J,ye.needsUpdate=j,ye.type=K}function Ee(w){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ht(w){let k=w.target;k.removeEventListener("dispose",ht),yn(k)}function yn(w){Ri(w),Ye.remove(w)}function Ri(w){let k=Ye.get(w).programs;k!==void 0&&(k.forEach(function(J){re.releaseProgram(J)}),(w.isShaderMaterial||w.isNodeMaterial)&&re.releaseShaderCache(w))}this.renderBufferDirect=function(w,k,J,j,K,Se){k===null&&(k=ni);let Ge=K.isMesh&&K.matrixWorld.determinantAffine()<0,Te=Ce(w,k,J,j,K);ve.setMaterial(j,Ge);let Le=J.index,Ze=1;if(j.wireframe===!0){if(Le=q.getWireframeAttribute(J),Le===void 0)return;Ze=2}let it=J.drawRange,Rt=J.attributes.position,We=it.start*Ze,wt=(it.start+it.count)*Ze;Se!==null&&(We=Math.max(We,Se.start*Ze),wt=Math.min(wt,(Se.start+Se.count)*Ze)),Le!==null?(We=Math.max(We,0),wt=Math.min(wt,Le.count)):Rt!=null&&(We=Math.max(We,0),wt=Math.min(wt,Rt.count));let _n=wt-We;if(_n<0||_n===1/0)return;be.setup(K,j,Te,J,Le);let Jt,Kt=ne;if(Le!==null&&(Jt=R.get(Le),Kt=le,Kt.setIndex(Jt)),K.isMesh)j.wireframe===!0?(ve.setLineWidth(j.wireframeLinewidth*mi()),Kt.setMode(z.LINES)):Kt.setMode(z.TRIANGLES);else if(K.isLine){let si=j.linewidth;si===void 0&&(si=1),ve.setLineWidth(si*mi()),K.isLineSegments?Kt.setMode(z.LINES):K.isLineLoop?Kt.setMode(z.LINE_LOOP):Kt.setMode(z.LINE_STRIP)}else K.isPoints?Kt.setMode(z.POINTS):K.isSprite&&Kt.setMode(z.TRIANGLES);if(K.isBatchedMesh)if(Ke.get("WEBGL_multi_draw"))Kt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let si=K._multiDrawStarts,He=K._multiDrawCounts,xi=K._multiDrawCount,Bt=Le?R.get(Le).bytesPerElement:1,ho=Ye.get(j).currentProgram.getUniforms();for(let oi=0;oi<xi;oi++)ho.setValue(z,"_gl_DrawID",oi),Kt.render(si[oi]/Bt,He[oi])}else if(K.isInstancedMesh)Kt.renderInstances(We,_n,K.count);else if(J.isInstancedBufferGeometry){let si=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,He=Math.min(J.instanceCount,si);Kt.renderInstances(We,_n,He)}else Kt.render(We,_n)};function Jl(w,k,J,j){U!==null&&w.isNodeMaterial&&U.setObject(j,w),jt===!0&&se.setState(w,J,!1),w.transparent===!0&&w.side===Fi&&w.forceSinglePass===!1?(w.side=wi,w.needsUpdate=!0,po(w,k,j),w.side=Qr,w.needsUpdate=!0,po(w,k,j),w.side=Fi):po(w,k,j)}this.compile=function(w,k,J=null){J===null&&(J=w),U!==null&&U.renderStart(w,k,J),M=ie.get(J),M.init(k),S.push(M),J.traverseVisible(function(K){K.isLight&&K.layers.test(k.layers)&&(M.pushLight(K),K.castShadow&&M.pushShadow(K))}),w!==J&&w.traverseVisible(function(K){K.isLight&&K.layers.test(k.layers)&&(M.pushLight(K),K.castShadow&&M.pushShadow(K))}),M.setupLights(),U!==null&&U.updateLights(M.state.lightsArray),ri=this.localClippingEnabled,jt=se.init(this.clippingPlanes,ri),jt===!0&&se.setGlobalState(this.clippingPlanes,k),U!==null&&ye.render(M.state.shadowsArray,J,k);let j=new Set;return w.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Se=K.material;if(Se)if(Array.isArray(Se))for(let Ge=0;Ge<Se.length;Ge++){let Te=Se[Ge];Jl(Te,J,k,K),j.add(Te)}else Jl(Se,J,k,K),j.add(Se)}),M=S.pop(),U!==null&&U.renderEnd(),j},this.compileAsync=function(w,k,J=null){let j=this.compile(w,k,J);return new Promise(K=>{function Se(){if(j.forEach(function(Ge){let Le=Ye.get(Ge).currentProgram;(Le===void 0||Le.isReady())&&j.delete(Ge)}),j.size===0){K(w);return}setTimeout(Se,10)}Ke.get("KHR_parallel_shader_compile")!==null?Se():setTimeout(Se,10)})};let Yo=null;function Fd(w){Yo&&Yo(w)}function cc(){cs.stop()}function Ql(){cs.start()}let cs=new oE;cs.setAnimationLoop(Fd),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(w){Yo=w,ae.setAnimationLoop(w),w===null?cs.stop():cs.start()},ae.addEventListener("sessionstart",cc),ae.addEventListener("sessionend",Ql),this.render=function(w,k){if(k!==void 0&&k.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(w,k);let J=ae.enabled===!0&&ae.isPresenting===!0,j=P!==null&&(ee===null||J)&&P.begin(C,ee);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(k),k=ae.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,k,ee),M=ie.get(w,S.length),M.init(k),M.state.textureUnits=ot.getTextureUnits(),S.push(M),Xt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?xn.setFromArrayCamera(k):yt.setFromProjectionMatrix(Xt,Qi,k.reversedDepth),ri=this.localClippingEnabled,jt=se.init(this.clippingPlanes,ri),I=_e.get(w,m.length),I.init(),m.push(I),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Ge=C.xr.getDepthSensingMesh();Ge!==null&&lc(Ge,k,-1/0,C.sortObjects)}lc(w,k,0,C.sortObjects),I.finish(),U!==null&&U.updateLights(M.state.lightsArray),C.sortObjects===!0&&I.sort(je,tn),Ii=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Ii&&Ue.addToRenderList(I,w),this.info.autoReset===!0&&this.info.reset(),jt===!0&&se.beginShadows();let K=M.state.shadowsArray;if(ye.render(K,w,k),jt===!0&&se.endShadows(),(j&&P.hasRenderPass())===!1){let Ge=I.opaque,Te=I.transmissive;if(M.setupLights(),k.isArrayCamera){let Le=k.cameras;if(Te.length>0)for(let Ze=0,it=Le.length;Ze<it;Ze++){let Rt=Le[Ze];uo(Ge,Te,w,Rt)}Ii&&Ue.render(w);for(let Ze=0,it=Le.length;Ze<it;Ze++){let Rt=Le[Ze];ls(I,w,Rt,Rt.viewport)}}else Te.length>0&&uo(Ge,Te,w,k),Ii&&Ue.render(w),ls(I,w,k)}ee!==null&&W===0&&(ot.updateMultisampleRenderTarget(ee),ot.updateRenderTargetMipmap(ee)),j&&P.end(C),w.isScene===!0&&w.onAfterRender(C,w,k),be.resetDefaultState(),X=-1,oe=null,S.pop(),S.length>0?(M=S[S.length-1],ot.setTextureUnits(M.state.textureUnits),jt===!0&&se.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,m.pop(),m.length>0?I=m[m.length-1]:I=null,U!==null&&U.renderEnd()};function lc(w,k,J,j){if(w.visible===!1)return;if(w.layers.test(k.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(k);else if(w.isLight)M.pushLight(w),w.castShadow&&M.pushShadow(w);else if(w.isSprite){let Ge=k.isArrayCamera?xn:yt;if(!w.frustumCulled||w.intersectsFrustum(Ge)){j&&Pn.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Xt);let Te=ce.update(w),Le=w.material;Le.visible&&I.push(w,Te,Le,J,Pn.z,null,k)}}else if(w.isMesh||w.isLine||w.isPoints){let Ge=k.isArrayCamera?xn:yt;if(!w.frustumCulled||w.intersectsFrustum(Ge)){let Te=ce.update(w),Le=w.material;if(j&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Pn.copy(w.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Pn.copy(Te.boundingSphere.center)),Pn.applyMatrix4(w.matrixWorld).applyMatrix4(Xt)),Array.isArray(Le)){let Ze=Te.groups;for(let it=0,Rt=Ze.length;it<Rt;it++){let We=Ze[it],wt=Le[We.materialIndex];wt&&wt.visible&&I.push(w,Te,wt,J,Pn.z,We,k)}}else Le.visible&&I.push(w,Te,Le,J,Pn.z,null,k)}}}let Se=w.children;for(let Ge=0,Te=Se.length;Ge<Te;Ge++)lc(Se[Ge],k,J,j)}function ls(w,k,J,j){let{opaque:K,transmissive:Se,transparent:Ge}=w;M.setupLightsView(J),jt===!0&&se.setGlobalState(C.clippingPlanes,J),j&&ve.viewport(he.copy(j)),K.length>0&&us(K,k,J),Se.length>0&&us(Se,k,J),Ge.length>0&&us(Ge,k,J),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function uo(w,k,J,j){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[j.id]===void 0){let We=Ke.has("EXT_color_buffer_half_float")||Ke.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[j.id]=new qi(1,1,{generateMipmaps:!0,type:We?Sr:Ui,minFilter:ts,samples:Math.max(4,Zt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let Se=M.state.transmissionRenderTarget[j.id],Ge=j.viewport||he;Se.setSize(Ge.z*C.transmissionResolutionScale,Ge.w*C.transmissionResolutionScale);let Te=C.getRenderTarget(),Le=C.getActiveCubeFace(),Ze=C.getActiveMipmapLevel();C.setRenderTarget(Se),C.getClearColor(te),xe=C.getClearAlpha(),xe<1&&C.setClearColor(16777215,.5),C.clear(),Ii&&Ue.render(J);let it=C.toneMapping;C.toneMapping=es;let Rt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),M.setupLightsView(j),jt===!0&&se.setGlobalState(C.clippingPlanes,j),us(w,J,j),ot.updateMultisampleRenderTarget(Se),ot.updateRenderTargetMipmap(Se),Ke.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let wt=0,_n=k.length;wt<_n;wt++){let Jt=k[wt],{object:Kt,geometry:si,material:He,group:xi}=Jt;if(He.side===Fi&&Kt.layers.test(j.layers)){let Bt=He.side;He.side=wi,He.needsUpdate=!0,Ud(Kt,J,j,si,He,xi),He.side=Bt,He.needsUpdate=!0,We=!0}}We===!0&&(ot.updateMultisampleRenderTarget(Se),ot.updateRenderTargetMipmap(Se))}C.setRenderTarget(Te,Le,Ze),C.setClearColor(te,xe),Rt!==void 0&&(j.viewport=Rt),C.toneMapping=it}function us(w,k,J){let j=k.isScene===!0?k.overrideMaterial:null;for(let K=0,Se=w.length;K<Se;K++){let Ge=w[K],{object:Te,geometry:Le,group:Ze}=Ge,it=Ge.material;it.allowOverride===!0&&j!==null&&(it=j),Te.layers.test(J.layers)&&Ud(Te,k,J,Le,it,Ze)}}function Ud(w,k,J,j,K,Se){U!==null&&K.isNodeMaterial&&U.setObject(w,K),w.onBeforeRender(C,k,J,j,K,Se),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),K.onBeforeRender(C,k,J,j,w,Se),K.transparent===!0&&K.side===Fi&&K.forceSinglePass===!1?(K.side=wi,K.needsUpdate=!0,C.renderBufferDirect(J,k,j,K,w,Se),K.side=Qr,K.needsUpdate=!0,C.renderBufferDirect(J,k,j,K,w,Se),K.side=Fi):C.renderBufferDirect(J,k,j,K,w,Se),w.onAfterRender(C,k,J,j,K,Se)}function eu(w){let k=0;for(let J of w)J.texture!==null&&k++;return k}function po(w,k,J){k.isScene!==!0&&(k=ni);let j=Ye.get(w),K=M.state.lights,Se=M.state.shadowsArray,Ge=K.state.version,Te=re.getParameters(w,K.state,Se,k,J,M.state.lightProbeGridArray),Le=re.getProgramCacheKey(Te),Ze=j.programs;j.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?k.environment:null,j.fog=k.fog;let it=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;j.envMap=L.get(w.envMap||j.environment,it),j.envMapRotation=j.environment!==null&&w.envMap===null?k.environmentRotation:w.envMapRotation,Ze===void 0&&(w.addEventListener("dispose",ht),Ze=new Map,j.programs=Ze,j.programVariants=new Map);let Rt=Ze.get(Le);if(Rt!==void 0){if(j.currentProgram===Rt&&j.lightsStateVersion===Ge)return ue(w,Te),Rt}else Te.uniforms=re.getUniforms(w),U!==null&&w.isNodeMaterial&&U.build(w,J,Te),w.onBeforeCompile(Te,C),Rt=re.acquireProgram(Te,Le),Ze.set(Le,Rt),j.uniforms=Te.uniforms;let We=j.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(We.clippingPlanes=se.uniform),ue(w,Te),j.needsLights=lt(w),j.lightsStateVersion=Ge,j.needsLights&&(We.ambientLightColor.value=K.state.ambient,We.sunLights.value=K.state.sun,We.sunLightShadows.value=K.state.sunShadow,We.directionalLights.value=K.state.directional,We.directionalLightShadows.value=K.state.directionalShadow,We.spotLights.value=K.state.spot,We.spotLightShadows.value=K.state.spotShadow,We.rectAreaLights.value=K.state.rectArea,We.ltc_1.value=K.state.rectAreaLTC1,We.ltc_2.value=K.state.rectAreaLTC2,We.pointLights.value=K.state.point,We.pointLightShadows.value=K.state.pointShadow,We.hemisphereLights.value=K.state.hemi,We.sunShadowMatrix.value=K.state.sunShadowMatrix,We.sunShadowCascade.value=K.state.sunShadowCascade,We.directionalShadowMatrix.value=K.state.directionalShadowMatrix,We.spotLightMatrix.value=K.state.spotLightMatrix,We.spotLightMap.value=K.state.spotLightMap,We.pointShadowMatrix.value=K.state.pointShadowMatrix),j.numLightProbeGrids=eu(M.state.lightProbeGridArray),j.currentProgram=Rt,j.uniformsList=null,Rt}function $(w,k,J,j,K){let Se=Ye.get(w),Ge=Se.currentProgram.id+","+j+","+K,Te=Se.programVariants.get(Ge);return Te===void 0?(Te=po(w,k,J),Se.programVariants.set(Ge,Te)):(Se.currentProgram=Te,Se.uniformsList=null,Se.outputColorSpace=j,Se.toneMapping=K),Te}function Q(w){if(w.uniformsList===null){let k=w.currentProgram.getUniforms();w.uniformsList=nc.seqWithValue(k.seq,w.uniforms)}return w.uniformsList}function ue(w,k){let J=Ye.get(w);J.outputColorSpace=k.outputColorSpace,J.batching=k.batching,J.batchingColor=k.batchingColor,J.instancing=k.instancing,J.instancingColor=k.instancingColor,J.instancingMorph=k.instancingMorph,J.skinning=k.skinning,J.morphTargets=k.morphTargets,J.morphNormals=k.morphNormals,J.morphColors=k.morphColors,J.morphTargetsCount=k.morphTargetsCount,J.numClippingPlanes=k.numClippingPlanes,J.numIntersection=k.numClipIntersection,J.vertexAlphas=k.vertexAlphas,J.vertexTangents=k.vertexTangents,J.toneMapping=k.toneMapping}function Ce(w,k,J,j,K){k.isScene!==!0&&(k=ni),ot.resetTextureUnits();let Se=k.fog,Ge=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?k.environment:null,Te=ee===null?C.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:rt.workingColorSpace,Le=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Ze=L.get(j.envMap||Ge,Le),it=j.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Rt=!!J.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),We=!!J.morphAttributes.position,wt=!!J.morphAttributes.normal,_n=!!J.morphAttributes.color,Jt=es;j.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Jt=C.toneMapping);let Kt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,si=Kt!==void 0?Kt.length:0,He=Ye.get(j),xi=M.state.lights;if(jt===!0&&(ri===!0||w!==oe)){let rn=w===oe&&j.id===X;se.setState(j,w,rn)}let Bt=!1,ho=!1;j.version===He.__version?He.needsLights&&He.lightsStateVersion!==xi.state.version||K.isBatchedMesh&&He.batching===!1||!K.isBatchedMesh&&He.batching===!0||K.isBatchedMesh&&He.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&He.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&He.instancing===!1||!K.isInstancedMesh&&He.instancing===!0||K.isSkinnedMesh&&He.skinning===!1||!K.isSkinnedMesh&&He.skinning===!0||K.isInstancedMesh&&He.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&He.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&He.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&He.instancingMorph===!1&&K.morphTexture!==null||He.envMap!==Ze||j.fog===!0&&He.fog!==Se||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==se.numPlanes||He.numIntersection!==se.numIntersection)||He.vertexAlphas!==it||He.vertexTangents!==Rt||He.morphTargets!==We||He.morphNormals!==wt||He.morphColors!==_n||He.morphTargetsCount!==si||He.numLightProbeGrids!==eu(M.state.lightProbeGridArray)?Bt=!0:(He.outputColorSpace!==Te||He.toneMapping!==Jt)&&(ho=!0):(Bt=!0,He.__version=j.version);let oi=He.currentProgram;(Bt===!0||ho===!0)&&(oi=ho===!0?$(j,k,K,Te,Jt):po(j,k,K),U&&j.isNodeMaterial&&U.onUpdateProgram(j,oi,He));let tu=!1,Ns=!1,fo=!1,Nt=oi.getUniforms(),jn=He.uniforms;if(ve.useProgram(oi.program)&&(tu=!0,Ns=!0,fo=!0),j.id!==X&&(X=j.id,Ns=!0),tu||oe!==w){ve.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Nt.setValue(z,"projectionMatrix",w.projectionMatrix),Nt.setValue(z,"viewMatrix",w.matrixWorldInverse);let Un=Nt.map.cameraPosition;Un!==void 0&&Un.setValue(z,Ai.setFromMatrixPosition(w.matrixWorld)),Zt.logarithmicDepthBuffer&&Nt.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Nt.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),oe!==w&&(oe=w,Ns=!0,fo=!0)}if(He.needsLights&&(xi.state.sunShadowMap.length>0&&Nt.setValue(z,"sunShadowMap",xi.state.sunShadowMap,ot),xi.state.directionalShadowMap.length>0&&Nt.setValue(z,"directionalShadowMap",xi.state.directionalShadowMap,ot),xi.state.spotShadowMap.length>0&&Nt.setValue(z,"spotShadowMap",xi.state.spotShadowMap,ot),xi.state.pointShadowMap.length>0&&Nt.setValue(z,"pointShadowMap",xi.state.pointShadowMap,ot)),K.isSkinnedMesh){Nt.setOptional(z,K,"bindMatrix"),Nt.setOptional(z,K,"bindMatrixInverse");let rn=K.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),Nt.setValue(z,"boneTexture",rn.boneTexture,ot))}K.isBatchedMesh&&(Nt.setOptional(z,K,"batchingTexture"),Nt.setValue(z,"batchingTexture",K._matricesTexture,ot),Nt.setOptional(z,K,"batchingIdTexture"),Nt.setValue(z,"batchingIdTexture",K._indirectTexture,ot),Nt.setOptional(z,K,"batchingColorTexture"),K._colorsTexture!==null&&Nt.setValue(z,"batchingColorTexture",K._colorsTexture,ot));let sr=J.morphAttributes;if((sr.position!==void 0||sr.normal!==void 0||sr.color!==void 0)&&F.update(K,J,oi),(Ns||He.receiveShadow!==K.receiveShadow)&&(He.receiveShadow=K.receiveShadow,Nt.setValue(z,"receiveShadow",K.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&k.environment!==null&&(jn.envMapIntensity.value=k.environmentIntensity),jn.dfgLUT!==void 0&&(jn.dfgLUT.value=GN()),Ns){if(Nt.setValue(z,"toneMappingExposure",C.toneMappingExposure),He.needsLights&&Pe(jn,fo),Se&&j.fog===!0&&me.refreshFogUniforms(jn,Se),me.refreshMaterialUniforms(jn,j,fe,qe,M.state.transmissionRenderTarget[w.id]),He.needsLights&&He.numLightProbeGrids>0){let rn=b,Un=0;for(let Er of M.state.lightProbeGridArray)Er.texture!==null&&(rn.textures[Un]=Er.texture,rn.min[Un]=Er.boundingBox.min,rn.max[Un]=Er.boundingBox.max,rn.resolution[Un]=Er.resolution,rn.intensity[Un]=Er.intensity,Un++);for(let Er in rn)rn[Er].length=Un;jn.probesSH.value=rn.textures,jn.probesMin.value=rn.min,jn.probesMax.value=rn.max,jn.probesResolution.value=rn.resolution,jn.probesIntensity.value=rn.intensity}nc.upload(z,Q(He),jn,ot)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(nc.upload(z,Q(He),jn,ot),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Nt.setValue(z,"center",K.center),Nt.setValue(z,"modelViewMatrix",K.modelViewMatrix),Nt.setValue(z,"normalMatrix",K.normalMatrix),Nt.setValue(z,"modelMatrix",K.matrixWorld),j.uniformsGroups!==void 0){let rn=j.uniformsGroups;for(let Un=0,Er=rn.length;Un<Er;Un++){let wx=rn[Un];Ae.update(wx,oi),Ae.bind(wx,oi)}}return oi}function Pe(w,k){w.ambientLightColor.needsUpdate=k,w.sunLights.needsUpdate=k,w.sunLightShadows.needsUpdate=k,w.directionalLights.needsUpdate=k,w.directionalLightShadows.needsUpdate=k,w.pointLights.needsUpdate=k,w.pointLightShadows.needsUpdate=k,w.spotLights.needsUpdate=k,w.spotLightShadows.needsUpdate=k,w.rectAreaLights.needsUpdate=k,w.hemisphereLights.needsUpdate=k}function lt(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(w,k,J){let j=Ye.get(w);j.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Ye.get(w.texture).__webglTexture=k,Ye.get(w.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:J,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,k){let J=Ye.get(w);J.__webglFramebuffer=k,J.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(w,k=0,J=0){ee=w,Y=k,W=J;let j=null,K=!1,Se=!1;if(w){let Te=Ye.get(w);if(Te.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(z.FRAMEBUFFER,Te.__webglFramebuffer),he.copy(w.viewport),we.copy(w.scissor),Ve=w.scissorTest,ve.viewport(he),ve.scissor(we),ve.setScissorTest(Ve),X=-1;return}else if(Te.__webglFramebuffer===void 0)ot.setupRenderTarget(w);else if(Te.__hasExternalTextures)ot.rebindTextures(w,Ye.get(w.texture).__webglTexture,Ye.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let it=w.depthTexture;if(Te.__boundDepthTexture!==it){if(it!==null&&Ye.has(it)&&(w.width!==it.image.width||w.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ot.setupDepthRenderbuffer(w)}}let Le=w.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Se=!0);let Ze=Ye.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ze[k])?j=Ze[k][J]:j=Ze[k],K=!0):w.samples>0&&ot.useMultisampledRTT(w)===!1?j=Ye.get(w).__webglMultisampledFramebuffer:Array.isArray(Ze)?j=Ze[J]:j=Ze,he.copy(w.viewport),we.copy(w.scissor),Ve=w.scissorTest}else he.copy(Fe).multiplyScalar(fe).round(),we.copy(pt).multiplyScalar(fe).round(),Ve=It;if(J!==0&&(j=N),ve.bindFramebuffer(z.FRAMEBUFFER,j)&&ve.drawBuffers(w,j),ve.viewport(he),ve.scissor(we),ve.setScissorTest(Ve),K){let Te=Ye.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,Te.__webglTexture,J)}else if(Se){let Te=k;for(let Le=0;Le<w.textures.length;Le++){let Ze=Ye.get(w.textures[Le]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Le,Ze.__webglTexture,J,Te)}}else if(w!==null&&J!==0){let Te=Ye.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Te.__webglTexture,J)}X=-1};function Wt(w){let k=Ye.get(w);return(k.__readFormat!==w.format||k.__readType!==w.type)&&(k.__readFormat=w.format,k.__readType=w.type,k.__formatReadable=Zt.textureFormatReadable(w.format),k.__typeReadable=Zt.textureTypeReadable(w.type)),k}this.readRenderTargetPixels=function(w,k,J,j,K,Se,Ge,Te=0){if(!(w&&w.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=Ye.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ge!==void 0&&(Le=Le[Ge]),Array.isArray(Le)&&(Le=Le[0]),Le){let Ze=ve.getBoundFramebuffer(z.READ_FRAMEBUFFER);ve.bindFramebuffer(z.READ_FRAMEBUFFER,Le);try{let it=w.textures[Te],Rt=it.format,We=it.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Te);let wt=Wt(it);if(wt.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(wt.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=w.width-j&&J>=0&&J<=w.height-K&&z.readPixels(k,J,j,K,de.convert(Rt),de.convert(We),Se)}finally{ve.bindFramebuffer(z.READ_FRAMEBUFFER,Ze)}}},this.readRenderTargetPixelsAsync=async function(w,k,J,j,K,Se,Ge,Te=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=Ye.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ge!==void 0&&(Le=Le[Ge]),Array.isArray(Le)&&(Le=Le[0]),Le)if(k>=0&&k<=w.width-j&&J>=0&&J<=w.height-K){let Ze=ve.getBoundFramebuffer(z.READ_FRAMEBUFFER);ve.bindFramebuffer(z.READ_FRAMEBUFFER,Le);let it=w.textures[Te],Rt=it.format,We=it.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Te);let wt=Wt(it);if(wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _n=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,_n),z.bufferData(z.PIXEL_PACK_BUFFER,Se.byteLength,z.STREAM_READ),z.readPixels(k,J,j,K,de.convert(Rt),de.convert(We),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),ve.bindFramebuffer(z.READ_FRAMEBUFFER,Ze);let Jt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Rw(z,Jt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,_n),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Se),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(_n),z.deleteSync(Jt),Se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,k=null,J=0){let j=Math.pow(2,-J),K=Math.floor(w.image.width*j),Se=Math.floor(w.image.height*j),Ge=k!==null?k.x:0,Te=k!==null?k.y:0;ot.setTexture2D(w,0),ve.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,J,0,0,Ge,Te,K,Se),ve.unbindTexture()},this.copyTextureToTexture=function(w,k,J=null,j=null,K=0,Se=0){let Ge,Te,Le,Ze,it,Rt,We,wt,_n,Jt=w.isCompressedTexture?w.mipmaps[Se]:w.image;if(J!==null)Ge=J.max.x-J.min.x,Te=J.max.y-J.min.y,Le=J.isBox3?J.max.z-J.min.z:1,Ze=J.min.x,it=J.min.y,Rt=J.isBox3?J.min.z:0;else{let Nt=Math.pow(2,-K);Ge=Math.floor(w.width*Nt),Te=Math.floor(w.height*Nt),w.isDataArrayTexture?Le=Jt.depth:w.isData3DTexture?Le=Math.floor(Jt.depth*Nt):Le=1,Ze=0,it=0,Rt=0}j!==null?(We=j.x,wt=j.y,_n=j.z):(We=0,wt=0,_n=0);let Kt=de.convert(k.format),si=de.convert(k.type),He;k.isData3DTexture?(ot.setTexture3D(k,0),He=z.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(ot.setTexture2DArray(k,0),He=z.TEXTURE_2D_ARRAY):(ot.setTexture2D(k,0),He=z.TEXTURE_2D),ve.activeTexture(z.TEXTURE0),ve.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,k.flipY),ve.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),ve.pixelStorei(z.UNPACK_ALIGNMENT,k.unpackAlignment);let xi=ve.getParameter(z.UNPACK_ROW_LENGTH),Bt=ve.getParameter(z.UNPACK_IMAGE_HEIGHT),ho=ve.getParameter(z.UNPACK_SKIP_PIXELS),oi=ve.getParameter(z.UNPACK_SKIP_ROWS),tu=ve.getParameter(z.UNPACK_SKIP_IMAGES);ve.pixelStorei(z.UNPACK_ROW_LENGTH,Jt.width),ve.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Jt.height),ve.pixelStorei(z.UNPACK_SKIP_PIXELS,Ze),ve.pixelStorei(z.UNPACK_SKIP_ROWS,it),ve.pixelStorei(z.UNPACK_SKIP_IMAGES,Rt);let Ns=w.isDataArrayTexture||w.isData3DTexture,fo=k.isDataArrayTexture||k.isData3DTexture;if(w.isDepthTexture){let Nt=Ye.get(w),jn=Ye.get(k),sr=Ye.get(Nt.__renderTarget),rn=Ye.get(jn.__renderTarget);ve.bindFramebuffer(z.READ_FRAMEBUFFER,sr.__webglFramebuffer),ve.bindFramebuffer(z.DRAW_FRAMEBUFFER,rn.__webglFramebuffer);for(let Un=0;Un<Le;Un++)Ns&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ye.get(w).__webglTexture,K,Rt+Un),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ye.get(k).__webglTexture,Se,_n+Un)),z.blitFramebuffer(Ze,it,Ze+Ge,it+Te,We,wt,We+Ge,wt+Te,z.DEPTH_BUFFER_BIT,z.NEAREST);ve.bindFramebuffer(z.READ_FRAMEBUFFER,null),ve.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(K!==0||w.isRenderTargetTexture||Ye.has(w)){let Nt=Ye.get(w),jn=Ye.get(k);ve.bindFramebuffer(z.READ_FRAMEBUFFER,B),ve.bindFramebuffer(z.DRAW_FRAMEBUFFER,V);for(let sr=0;sr<Le;sr++)Ns?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Nt.__webglTexture,K,Rt+sr):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Nt.__webglTexture,K),fo?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,jn.__webglTexture,Se,_n+sr):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,jn.__webglTexture,Se),K!==0?z.blitFramebuffer(Ze,it,Ze+Ge,it+Te,We,wt,We+Ge,wt+Te,z.COLOR_BUFFER_BIT,z.NEAREST):fo?z.copyTexSubImage3D(He,Se,We,wt,_n+sr,Ze,it,Ge,Te):z.copyTexSubImage2D(He,Se,We,wt,Ze,it,Ge,Te);ve.bindFramebuffer(z.READ_FRAMEBUFFER,null),ve.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else fo?w.isDataTexture||w.isData3DTexture?z.texSubImage3D(He,Se,We,wt,_n,Ge,Te,Le,Kt,si,Jt.data):k.isCompressedArrayTexture?z.compressedTexSubImage3D(He,Se,We,wt,_n,Jt.width,Jt.height,Le,Kt,Jt.data):z.texSubImage3D(He,Se,We,wt,_n,Ge,Te,Le,Kt,si,Jt):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Se,We,wt,Ge,Te,Kt,si,Jt.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Se,We,wt,Jt.width,Jt.height,Kt,Jt.data):z.texSubImage2D(z.TEXTURE_2D,Se,We,wt,Ge,Te,Kt,si,Jt);ve.pixelStorei(z.UNPACK_ROW_LENGTH,xi),ve.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Bt),ve.pixelStorei(z.UNPACK_SKIP_PIXELS,ho),ve.pixelStorei(z.UNPACK_SKIP_ROWS,oi),ve.pixelStorei(z.UNPACK_SKIP_IMAGES,tu),Se===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&z.generateMipmap(He),ve.unbindTexture()},this.initRenderTarget=function(w){Ye.get(w).__webglFramebuffer===void 0&&ot.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ot.setTextureCube(w,0):w.isData3DTexture?ot.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ot.setTexture2DArray(w,0):ot.setTexture2D(w,0),ve.unbindTexture()},this.resetState=function(){Y=0,W=0,ee=null,ve.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};var xE={type:"change"},Ig={type:"start"},_E={type:"end"},gd=new jr,yE=new Wi,VN=Math.cos(70*Tn.DEG2RAD),Wn=new O,ki=2*Math.PI,Gt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ag=1e-6,xd=class extends Go{constructor(e,t=null){super(e,t),this.state=Gt.NONE,this.target=new O,this.cursor=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ro.ROTATE,MIDDLE:ro.DOLLY,RIGHT:ro.PAN},this.touches={ONE:so.ROTATE,TWO:so.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new O,this._lastQuaternion=new Pt,this._lastTargetPosition=new O,this._quat=new Pt().setFromUnitVectors(e.up,new O(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ka,this._sphericalDelta=new Ka,this._scale=1,this._panOffset=new O,this._rotateStart=new ze,this._rotateEnd=new ze,this._rotateDelta=new ze,this._panStart=new ze,this._panEnd=new ze,this._panDelta=new ze,this._dollyStart=new ze,this._dollyEnd=new ze,this._dollyDelta=new ze,this._dollyDirection=new O,this._mouse=new ze,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=WN.bind(this),this._onPointerDown=$N.bind(this),this._onPointerUp=qN.bind(this),this._onContextMenu=QN.bind(this),this._onMouseWheel=KN.bind(this),this._onKeyDown=YN.bind(this),this._onTouchStart=ZN.bind(this),this._onTouchMove=JN.bind(this),this._onMouseDown=jN.bind(this),this._onMouseMove=XN.bind(this),this._interceptControlDown=eF.bind(this),this._interceptControlUp=tF.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Gt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(xE),this.update(),this.state=Gt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Wn.copy(t).sub(this.target),Wn.applyQuaternion(this._quat),this._spherical.setFromVector3(Wn),this.autoRotate&&this.state===Gt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=ki:i>Math.PI&&(i-=ki),r<-Math.PI?r+=ki:r>Math.PI&&(r-=ki),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(Wn.setFromSpherical(this._spherical),Wn.applyQuaternion(this._quatInverse),t.copy(this.target).add(Wn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Wn.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){let a=new O(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;let l=new O(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Wn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(gd.origin.copy(this.object.position),gd.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(gd.direction))<VN?this.object.lookAt(this.target):(yE.setFromNormalAndCoplanarPoint(this.object.up,this.target),gd.intersectPlane(yE,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Ag||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ag||this._lastTargetPosition.distanceToSquared(this.target)>Ag?(this.dispatchEvent(xE),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ki/60*this.autoRotateSpeed*e:ki/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Wn.setFromMatrixColumn(t,0),Wn.multiplyScalar(-e),this._panOffset.add(Wn)}_panUp(e,t){this.screenSpacePanning===!0?Wn.setFromMatrixColumn(t,1):(Wn.setFromMatrixColumn(t,0),Wn.crossVectors(this.object.up,Wn)),Wn.multiplyScalar(e),this._panOffset.add(Wn)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Wn.copy(r).sub(this.target);let s=Wn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=e-i.left,s=t-i.top,o=i.width,a=i.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(ki*this._rotateDelta.x/t.clientHeight),this._rotateUp(ki*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(ki*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-ki*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(ki*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-ki*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(ki*this._rotateDelta.x/t.clientHeight),this._rotateUp(ki*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ze,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function $N(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function WN(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function qN(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(_E),this.state=Gt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function jN(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ro.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Gt.DOLLY;break;case ro.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Gt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Gt.ROTATE}break;case ro.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Gt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Gt.PAN}break;default:this.state=Gt.NONE}this.state!==Gt.NONE&&this.dispatchEvent(Ig)}function XN(n){switch(this.state){case Gt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Gt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Gt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function KN(n){this.enabled===!1||this.enableZoom===!1||this.state!==Gt.NONE||(n.preventDefault(),this.dispatchEvent(Ig),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(_E))}function YN(n){this.enabled!==!1&&this._handleKeyDown(n)}function ZN(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case so.ROTATE:if(this.enableRotate===!1){this.state=Gt.NONE;break}this._handleTouchStartRotate(n),this.state=Gt.TOUCH_ROTATE;break;case so.PAN:if(this.enablePan===!1){this.state=Gt.NONE;break}this._handleTouchStartPan(n),this.state=Gt.TOUCH_PAN;break;default:this.state=Gt.NONE}break;case 2:switch(this.touches.TWO){case so.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Gt.TOUCH_DOLLY_PAN;break;case so.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Gt.TOUCH_DOLLY_ROTATE;break;default:this.state=Gt.NONE}break;default:this.state=Gt.NONE}this.state!==Gt.NONE&&this.dispatchEvent(Ig)}function JN(n){switch(this._trackPointer(n),this.state){case Gt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Gt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Gt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Gt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Gt.NONE}}function QN(n){this.enabled!==!1&&n.preventDefault()}function eF(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function tF(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var jo=new zo,wn=new O,co=new O,hn=new Pt,vE={X:new O(1,0,0),Y:new O(0,1,0),Z:new O(0,0,1)},Rg={type:"change"},bE={type:"mouseDown",mode:null},ME={type:"mouseUp",mode:null},SE={type:"objectChange"},Md=class extends Go{constructor(e,t=null){super(void 0,t);let i=new Pg(this);this._root=i;let r=new Lg;this._gizmo=r,i.add(r);let s=new Dg;this._plane=s,i.add(s);let o=this;function a(v,b){let I=b;Object.defineProperty(o,v,{get:function(){return I!==void 0?I:b},set:function(M){I!==M&&(I=M,s[v]=M,r[v]=M,o.dispatchEvent({type:v+"-changed",value:M}),o.dispatchEvent(Rg))}}),o[v]=b,s[v]=b,r[v]=b}a("camera",e),a("object",void 0),a("enabled",!0),a("axis",null),a("mode","translate"),a("translationSnap",null),a("rotationSnap",null),a("scaleSnap",null),a("space","world"),a("size",1),this.viewport=null,a("dragging",!1),a("showX",!0),a("showY",!0),a("showZ",!0),a("showXY",!0),a("showYZ",!0),a("showXZ",!0),a("showXYZE",!0),a("showE",!0),a("minX",-1/0),a("maxX",1/0),a("minY",-1/0),a("maxY",1/0),a("minZ",-1/0),a("maxZ",1/0);let c=new O,l=new O,u=new Pt,p=new Pt,h=new O,d=new Pt,f=new O,_=new O,g=new O,x=0,T=new O;a("worldPosition",c),a("worldPositionStart",l),a("worldQuaternion",u),a("worldQuaternionStart",p),a("cameraPosition",h),a("cameraQuaternion",d),a("pointStart",f),a("pointEnd",_),a("rotationAxis",g),a("rotationAngle",x),a("eye",T),this._offset=new O,this._startNorm=new O,this._endNorm=new O,this._cameraScale=new O,this._parentPosition=new O,this._parentQuaternion=new Pt,this._parentQuaternionInv=new Pt,this._parentScale=new O,this._worldScaleStart=new O,this._worldQuaternionInv=new Pt,this._worldScale=new O,this._positionStart=new O,this._quaternionStart=new Pt,this._scaleStart=new O,this._getPointer=nF.bind(this),this._onPointerDown=rF.bind(this),this._onPointerHover=iF.bind(this),this._onPointerMove=sF.bind(this),this._onPointerUp=oF.bind(this),t!==null&&this.connect(t)}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointermove",this._onPointerHover),this.domElement.addEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerHover),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction=""}getHelper(){return this._root}pointerHover(e){if(this.object===void 0||this.dragging===!0)return;e!==null&&jo.setFromCamera(e,this.camera);let t=Cg(this._gizmo.picker[this.mode],jo);t?this.axis=t.object.name:this.axis=null}pointerDown(e){if(!(this.object===void 0||this.dragging===!0||e!=null&&e.button!==0)&&this.axis!==null){e!==null&&jo.setFromCamera(e,this.camera),this._plane.updateMatrixWorld();let t=Cg(this._plane,jo,!0);t&&(this.object.updateMatrixWorld(),this.object.parent.updateMatrixWorld(),this._positionStart.copy(this.object.position),this._quaternionStart.copy(this.object.quaternion),this._scaleStart.copy(this.object.scale),this.object.matrixWorld.decompose(this.worldPositionStart,this.worldQuaternionStart,this._worldScaleStart),this.pointStart.copy(t.point).sub(this.worldPositionStart)),this.dragging=!0,bE.mode=this.mode,this.dispatchEvent(bE)}}pointerMove(e){let t=this.axis,i=this.mode,r=this.object,s=this.space;if(i==="scale"?s="local":(t==="E"||t==="XYZE"||t==="XYZ")&&(s="world"),r===void 0||t===null||this.dragging===!1||e!==null&&e.button!==-1)return;e!==null&&jo.setFromCamera(e,this.camera);let o=Cg(this._plane,jo,!0);if(o){if(this.pointEnd.copy(o.point).sub(this.worldPositionStart),i==="translate")this._offset.copy(this.pointEnd).sub(this.pointStart),s==="local"&&t!=="XYZ"&&this._offset.applyQuaternion(this._worldQuaternionInv),t.indexOf("X")===-1&&(this._offset.x=0),t.indexOf("Y")===-1&&(this._offset.y=0),t.indexOf("Z")===-1&&(this._offset.z=0),s==="local"&&t!=="XYZ"?this._offset.applyQuaternion(this._quaternionStart).divide(this._parentScale):this._offset.applyQuaternion(this._parentQuaternionInv).divide(this._parentScale),r.position.copy(this._offset).add(this._positionStart),this.translationSnap&&(s==="local"&&(r.position.applyQuaternion(hn.copy(this._quaternionStart).invert()),t.search("X")!==-1&&(r.position.x=Math.round(r.position.x/this.translationSnap)*this.translationSnap),t.search("Y")!==-1&&(r.position.y=Math.round(r.position.y/this.translationSnap)*this.translationSnap),t.search("Z")!==-1&&(r.position.z=Math.round(r.position.z/this.translationSnap)*this.translationSnap),r.position.applyQuaternion(this._quaternionStart)),s==="world"&&(r.getWorldPosition(wn),t.search("X")!==-1&&(wn.x=Math.round(wn.x/this.translationSnap)*this.translationSnap),t.search("Y")!==-1&&(wn.y=Math.round(wn.y/this.translationSnap)*this.translationSnap),t.search("Z")!==-1&&(wn.z=Math.round(wn.z/this.translationSnap)*this.translationSnap),r.position.copy(r.parent.worldToLocal(wn)))),r.position.x=Math.max(this.minX,Math.min(this.maxX,r.position.x)),r.position.y=Math.max(this.minY,Math.min(this.maxY,r.position.y)),r.position.z=Math.max(this.minZ,Math.min(this.maxZ,r.position.z));else if(i==="scale"){if(t.search("XYZ")!==-1){let a=this.pointEnd.length()/this.pointStart.length();this.pointEnd.dot(this.pointStart)<0&&(a*=-1),co.set(a,a,a)}else wn.copy(this.pointStart),co.copy(this.pointEnd),wn.applyQuaternion(this._worldQuaternionInv),co.applyQuaternion(this._worldQuaternionInv),co.divide(wn),t.search("X")===-1&&(co.x=1),t.search("Y")===-1&&(co.y=1),t.search("Z")===-1&&(co.z=1);r.scale.copy(this._scaleStart).multiply(co),this.scaleSnap&&(t.search("X")!==-1&&(r.scale.x=Math.round(r.scale.x/this.scaleSnap)*this.scaleSnap||this.scaleSnap),t.search("Y")!==-1&&(r.scale.y=Math.round(r.scale.y/this.scaleSnap)*this.scaleSnap||this.scaleSnap),t.search("Z")!==-1&&(r.scale.z=Math.round(r.scale.z/this.scaleSnap)*this.scaleSnap||this.scaleSnap))}else if(i==="rotate"){this._offset.copy(this.pointEnd).sub(this.pointStart);let a=20/this.worldPosition.distanceTo(wn.setFromMatrixPosition(this.camera.matrixWorld)),c=!1;t==="XYZE"?(this.rotationAxis.copy(this._offset).cross(this.eye).normalize(),this.rotationAngle=this._offset.dot(wn.copy(this.rotationAxis).cross(this.eye))*a):(t==="X"||t==="Y"||t==="Z")&&(this.rotationAxis.copy(vE[t]),wn.copy(vE[t]),s==="local"&&wn.applyQuaternion(this.worldQuaternion),wn.cross(this.eye),wn.length()===0?c=!0:this.rotationAngle=this._offset.dot(wn.normalize())*a),(t==="E"||c)&&(this.rotationAxis.copy(this.eye),this.rotationAngle=this.pointEnd.angleTo(this.pointStart),this._startNorm.copy(this.pointStart).normalize(),this._endNorm.copy(this.pointEnd).normalize(),this.rotationAngle*=this._endNorm.cross(this._startNorm).dot(this.eye)<0?1:-1),this.rotationSnap&&(this.rotationAngle=Math.round(this.rotationAngle/this.rotationSnap)*this.rotationSnap),s==="local"&&t!=="E"&&t!=="XYZE"?(r.quaternion.copy(this._quaternionStart),r.quaternion.multiply(hn.setFromAxisAngle(this.rotationAxis,this.rotationAngle)).normalize()):(this.rotationAxis.applyQuaternion(this._parentQuaternionInv),r.quaternion.copy(hn.setFromAxisAngle(this.rotationAxis,this.rotationAngle)),r.quaternion.multiply(this._quaternionStart).normalize())}this.dispatchEvent(Rg),this.dispatchEvent(SE)}}pointerUp(e){e!==null&&e.button!==0||(this.dragging&&this.axis!==null&&(ME.mode=this.mode,this.dispatchEvent(ME)),this.dragging=!1,this.axis=null)}dispose(){this.disconnect(),this._root.dispose()}attach(e){return this.object=e,this._root.visible=!0,this}detach(){return this.object=void 0,this.axis=null,this._root.visible=!1,this}reset(){this.enabled&&this.dragging&&(this.object.position.copy(this._positionStart),this.object.quaternion.copy(this._quaternionStart),this.object.scale.copy(this._scaleStart),this.dispatchEvent(Rg),this.dispatchEvent(SE),this.pointStart.copy(this.pointEnd))}getRaycaster(){return jo}getMode(){return this.mode}setMode(e){this.mode=e}setTranslationSnap(e){this.translationSnap=e}setRotationSnap(e){this.rotationSnap=e}setScaleSnap(e){this.scaleSnap=e}setSize(e){this.size=e}setSpace(e){this.space=e}setColors(e,t,i,r){let s=this._gizmo.materialLib;s.xAxis.color.set(e),s.yAxis.color.set(t),s.zAxis.color.set(i),s.active.color.set(r),s.xAxisTransparent.color.set(e),s.yAxisTransparent.color.set(t),s.zAxisTransparent.color.set(i),s.activeTransparent.color.set(r),s.xAxis._color&&s.xAxis._color.set(e),s.yAxis._color&&s.yAxis._color.set(t),s.zAxis._color&&s.zAxis._color.set(i),s.active._color&&s.active._color.set(r),s.xAxisTransparent._color&&s.xAxisTransparent._color.set(e),s.yAxisTransparent._color&&s.yAxisTransparent._color.set(t),s.zAxisTransparent._color&&s.zAxisTransparent._color.set(i),s.activeTransparent._color&&s.activeTransparent._color.set(r)}};function nF(n){if(this.domElement.ownerDocument.pointerLockElement)return{x:0,y:0,button:n.button};{let e=this.domElement.getBoundingClientRect(),t=this.viewport,i,r,s,o;return t!==null?(i=t.x,r=e.height-t.y-t.w,s=t.z,o=t.w):(i=0,r=0,s=e.width,o=e.height),{x:(n.clientX-e.left-i)/s*2-1,y:-(n.clientY-e.top-r)/o*2+1,button:n.button}}}function iF(n){if(this.enabled)switch(n.pointerType){case"mouse":case"pen":this.pointerHover(this._getPointer(n));break}}function rF(n){this.enabled&&(document.pointerLockElement||this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.pointerHover(this._getPointer(n)),this.pointerDown(this._getPointer(n)))}function sF(n){this.enabled&&this.pointerMove(this._getPointer(n))}function oF(n){this.enabled&&(this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.pointerUp(this._getPointer(n)))}function Cg(n,e,t){let i=e.intersectObject(n,!0);for(let r=0;r<i.length;r++)if(i[r].object.visible||t)return i[r];return!1}var yd=new Rn,Yt=new O(0,1,0),TE=new O(0,0,0),wE=new Oe,_d=new Pt,bd=new Pt,os=new O,Sd=new Oe,ql=new O(1,0,0),Xo=new O(0,1,0),jl=new O(0,0,1),vd=new O,$l=new O,Wl=new O,Pg=class extends zt{constructor(e){super(),this.isTransformControlsRoot=!0,this.controls=e,this.visible=!1}updateMatrixWorld(e){let t=this.controls;t.object!==void 0&&(t.object.updateMatrixWorld(),t.object.parent===null?console.error("TransformControls: The attached 3D object must be a part of the scene graph."):t.object.parent.matrixWorld.decompose(t._parentPosition,t._parentQuaternion,t._parentScale),t.object.matrixWorld.decompose(t.worldPosition,t.worldQuaternion,t._worldScale),t._parentQuaternionInv.copy(t._parentQuaternion).invert(),t._worldQuaternionInv.copy(t.worldQuaternion).invert()),t.camera.updateMatrixWorld(),t.camera.matrixWorld.decompose(t.cameraPosition,t.cameraQuaternion,t._cameraScale),t.camera.isOrthographicCamera?t.camera.getWorldDirection(t.eye).negate():t.eye.copy(t.cameraPosition).sub(t.worldPosition).normalize(),this.parent&&(Sd.copy(this.parent.matrixWorld).invert(),Sd.decompose(this.position,this.quaternion,this.scale)),super.updateMatrixWorld(e)}dispose(){super.dispose(),this.traverse(function(e){e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose()})}},Lg=class extends zt{constructor(){super(),this.isTransformControlsGizmo=!0,this.type="TransformControlsGizmo";let e=new ji({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),t=new di({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),i=e.clone();i.opacity=.15;let r=t.clone();r.opacity=.5;let s=e.clone();s.color.setHex(16711680);let o=e.clone();o.color.setHex(65280);let a=e.clone();a.color.setHex(255);let c=e.clone();c.color.setHex(16711680),c.opacity=.5;let l=e.clone();l.color.setHex(65280),l.opacity=.5;let u=e.clone();u.color.setHex(255),u.opacity=.5;let p=e.clone();p.opacity=.25;let h=e.clone();h.color.setHex(16776960),h.opacity=.25;let d=e.clone();d.color.setHex(16776960);let f=e.clone();f.color.setHex(7895160),this.materialLib={xAxis:s,yAxis:o,zAxis:a,active:d,xAxisTransparent:c,yAxisTransparent:l,zAxisTransparent:u,activeTransparent:h};let _=new ti(0,.04,.1,12);_.translate(0,.05,0);let g=new Sn(.08,.08,.08);g.translate(0,.04,0);let x=new Ot;x.setAttribute("position",new Qe([0,0,0,1,0,0],3));let T=new ti(.0075,.0075,.5,3);T.translate(0,.25,0);function v(V,Y){let W=new As(V,.0075,3,64,Y*Math.PI*2);return W.rotateY(Math.PI/2),W.rotateX(Math.PI/2),W}function b(){let V=new Ot;return V.setAttribute("position",new Qe([0,0,0,1,1,1],3)),V}let I={X:[[new ge(_,s),[.5,0,0],[0,0,-Math.PI/2]],[new ge(_,s),[-.5,0,0],[0,0,Math.PI/2]],[new ge(T,s),[0,0,0],[0,0,-Math.PI/2]]],Y:[[new ge(_,o),[0,.5,0]],[new ge(_,o),[0,-.5,0],[Math.PI,0,0]],[new ge(T,o)]],Z:[[new ge(_,a),[0,0,.5],[Math.PI/2,0,0]],[new ge(_,a),[0,0,-.5],[-Math.PI/2,0,0]],[new ge(T,a),null,[Math.PI/2,0,0]]],XYZ:[[new ge(new to(.1,0),p),[0,0,0]]],XY:[[new ge(new Sn(.15,.15,.01),u),[.15,.15,0]]],YZ:[[new ge(new Sn(.15,.15,.01),c),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new ge(new Sn(.15,.15,.01),l),[.15,0,.15],[-Math.PI/2,0,0]]]},M={X:[[new ge(new ti(.2,0,.6,4),i),[.3,0,0],[0,0,-Math.PI/2]],[new ge(new ti(.2,0,.6,4),i),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new ge(new ti(.2,0,.6,4),i),[0,.3,0]],[new ge(new ti(.2,0,.6,4),i),[0,-.3,0],[0,0,Math.PI]]],Z:[[new ge(new ti(.2,0,.6,4),i),[0,0,.3],[Math.PI/2,0,0]],[new ge(new ti(.2,0,.6,4),i),[0,0,-.3],[-Math.PI/2,0,0]]],XYZ:[[new ge(new to(.2,0),i)]],XY:[[new ge(new Sn(.2,.2,.01),i),[.15,.15,0]]],YZ:[[new ge(new Sn(.2,.2,.01),i),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new ge(new Sn(.2,.2,.01),i),[.15,0,.15],[-Math.PI/2,0,0]]]},m={START:[[new ge(new to(.01,2),r),null,null,null,"helper"]],END:[[new ge(new to(.01,2),r),null,null,null,"helper"]],DELTA:[[new ei(b(),r),null,null,null,"helper"]],X:[[new ei(x,r),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new ei(x,r),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new ei(x,r),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]},S={XYZE:[[new ge(v(.5,1),f),null,[0,Math.PI/2,0]]],X:[[new ge(v(.5,.5),s)]],Y:[[new ge(v(.5,.5),o),null,[0,0,-Math.PI/2]]],Z:[[new ge(v(.5,.5),a),null,[0,Math.PI/2,0]]],E:[[new ge(v(.75,1),h),null,[0,Math.PI/2,0]]]},P={AXIS:[[new ei(x,r),[-1e3,0,0],null,[1e6,1,1],"helper"]]},C={XYZE:[[new ge(new vl(.25,10,8),i)]],X:[[new ge(new As(.5,.1,4,24),i),[0,0,0],[0,-Math.PI/2,-Math.PI/2]]],Y:[[new ge(new As(.5,.1,4,24),i),[0,0,0],[Math.PI/2,0,0]]],Z:[[new ge(new As(.5,.1,4,24),i),[0,0,0],[0,0,-Math.PI/2]]],E:[[new ge(new As(.75,.1,2,24),i)]]},D={X:[[new ge(g,s),[.5,0,0],[0,0,-Math.PI/2]],[new ge(T,s),[0,0,0],[0,0,-Math.PI/2]],[new ge(g,s),[-.5,0,0],[0,0,Math.PI/2]]],Y:[[new ge(g,o),[0,.5,0]],[new ge(T,o)],[new ge(g,o),[0,-.5,0],[0,0,Math.PI]]],Z:[[new ge(g,a),[0,0,.5],[Math.PI/2,0,0]],[new ge(T,a),[0,0,0],[Math.PI/2,0,0]],[new ge(g,a),[0,0,-.5],[-Math.PI/2,0,0]]],XY:[[new ge(new Sn(.15,.15,.01),u),[.15,.15,0]]],YZ:[[new ge(new Sn(.15,.15,.01),c),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new ge(new Sn(.15,.15,.01),l),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new ge(new Sn(.1,.1,.1),p)]]},U={X:[[new ge(new ti(.2,0,.6,4),i),[.3,0,0],[0,0,-Math.PI/2]],[new ge(new ti(.2,0,.6,4),i),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new ge(new ti(.2,0,.6,4),i),[0,.3,0]],[new ge(new ti(.2,0,.6,4),i),[0,-.3,0],[0,0,Math.PI]]],Z:[[new ge(new ti(.2,0,.6,4),i),[0,0,.3],[Math.PI/2,0,0]],[new ge(new ti(.2,0,.6,4),i),[0,0,-.3],[-Math.PI/2,0,0]]],XY:[[new ge(new Sn(.2,.2,.01),i),[.15,.15,0]]],YZ:[[new ge(new Sn(.2,.2,.01),i),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new ge(new Sn(.2,.2,.01),i),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new ge(new Sn(.2,.2,.2),i),[0,0,0]]]},N={X:[[new ei(x,r),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new ei(x,r),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new ei(x,r),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]};function B(V){let Y=new zt;for(let W in V)for(let ee=V[W].length;ee--;){let X=V[W][ee][0].clone(),oe=V[W][ee][1],he=V[W][ee][2],we=V[W][ee][3],Ve=V[W][ee][4];X.name=W,X.tag=Ve,oe&&X.position.set(oe[0],oe[1],oe[2]),he&&X.rotation.set(he[0],he[1],he[2]),we&&X.scale.set(we[0],we[1],we[2]),X.updateMatrix();let te=X.geometry.clone();te.applyMatrix4(X.matrix),X.geometry=te,X.renderOrder=1/0,X.position.set(0,0,0),X.rotation.set(0,0,0),X.scale.set(1,1,1),Y.add(X)}return Y}this.gizmo={},this.picker={},this.helper={},this.add(this.gizmo.translate=B(I)),this.add(this.gizmo.rotate=B(S)),this.add(this.gizmo.scale=B(D)),this.add(this.picker.translate=B(M)),this.add(this.picker.rotate=B(C)),this.add(this.picker.scale=B(U)),this.add(this.helper.translate=B(m)),this.add(this.helper.rotate=B(P)),this.add(this.helper.scale=B(N)),this.picker.translate.visible=!1,this.picker.rotate.visible=!1,this.picker.scale.visible=!1}updateMatrixWorld(e){let i=(this.mode==="scale"?"local":this.space)==="local"?this.worldQuaternion:bd;this.gizmo.translate.visible=this.mode==="translate",this.gizmo.rotate.visible=this.mode==="rotate",this.gizmo.scale.visible=this.mode==="scale",this.helper.translate.visible=this.mode==="translate",this.helper.rotate.visible=this.mode==="rotate",this.helper.scale.visible=this.mode==="scale";let r=[];r=r.concat(this.picker[this.mode].children),r=r.concat(this.gizmo[this.mode].children),r=r.concat(this.helper[this.mode].children);for(let s=0;s<r.length;s++){let o=r[s];o.visible=!0,o.rotation.set(0,0,0),o.position.copy(this.worldPosition);let a;if(this.camera.isOrthographicCamera?a=(this.camera.top-this.camera.bottom)/this.camera.zoom:a=this.worldPosition.distanceTo(this.cameraPosition)*Math.min(1.9*Math.tan(Math.PI*this.camera.fov/360)/this.camera.zoom,7),o.scale.set(1,1,1).multiplyScalar(a*this.size/4),o.tag==="helper"){o.visible=!1,o.name==="AXIS"?(o.visible=!!this.axis,this.axis==="X"&&(hn.setFromEuler(yd.set(0,0,0)),o.quaternion.copy(i).multiply(hn),Math.abs(Yt.copy(ql).applyQuaternion(i).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="Y"&&(hn.setFromEuler(yd.set(0,0,Math.PI/2)),o.quaternion.copy(i).multiply(hn),Math.abs(Yt.copy(Xo).applyQuaternion(i).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="Z"&&(hn.setFromEuler(yd.set(0,Math.PI/2,0)),o.quaternion.copy(i).multiply(hn),Math.abs(Yt.copy(jl).applyQuaternion(i).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="XYZE"&&(hn.setFromEuler(yd.set(0,Math.PI/2,0)),Yt.copy(this.rotationAxis),o.quaternion.setFromRotationMatrix(wE.lookAt(TE,Yt,Xo)),o.quaternion.multiply(hn),o.visible=this.dragging),this.axis==="E"&&(o.visible=!1)):o.name==="START"?(o.position.copy(this.worldPositionStart),o.visible=this.dragging):o.name==="END"?(o.position.copy(this.worldPosition),o.visible=this.dragging):o.name==="DELTA"?(o.position.copy(this.worldPositionStart),o.quaternion.copy(this.worldQuaternionStart),wn.set(1e-10,1e-10,1e-10).add(this.worldPositionStart).sub(this.worldPosition).multiplyScalar(-1),wn.applyQuaternion(this.worldQuaternionStart.clone().invert()),o.scale.copy(wn),o.visible=this.dragging):(o.quaternion.copy(i),this.dragging?o.position.copy(this.worldPositionStart):o.position.copy(this.worldPosition),this.axis&&(o.visible=this.axis.search(o.name)!==-1));continue}o.quaternion.copy(i),this.mode==="translate"||this.mode==="scale"?(o.name==="X"&&Math.abs(Yt.copy(ql).applyQuaternion(i).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="Y"&&Math.abs(Yt.copy(Xo).applyQuaternion(i).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="Z"&&Math.abs(Yt.copy(jl).applyQuaternion(i).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="XY"&&Math.abs(Yt.copy(jl).applyQuaternion(i).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="YZ"&&Math.abs(Yt.copy(ql).applyQuaternion(i).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="XZ"&&Math.abs(Yt.copy(Xo).applyQuaternion(i).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1)):this.mode==="rotate"&&(_d.copy(i),Yt.copy(this.eye).applyQuaternion(hn.copy(i).invert()),o.name.search("E")!==-1&&o.quaternion.setFromRotationMatrix(wE.lookAt(this.eye,TE,Xo)),o.name==="X"&&(hn.setFromAxisAngle(ql,Math.atan2(-Yt.y,Yt.z)),hn.multiplyQuaternions(_d,hn),o.quaternion.copy(hn)),o.name==="Y"&&(hn.setFromAxisAngle(Xo,Math.atan2(Yt.x,Yt.z)),hn.multiplyQuaternions(_d,hn),o.quaternion.copy(hn)),o.name==="Z"&&(hn.setFromAxisAngle(jl,Math.atan2(Yt.y,Yt.x)),hn.multiplyQuaternions(_d,hn),o.quaternion.copy(hn))),o.visible=o.visible&&(o.name.indexOf("X")===-1||this.showX),o.visible=o.visible&&(o.name.indexOf("Y")===-1||this.showY),o.visible=o.visible&&(o.name.indexOf("Z")===-1||this.showZ),o.visible=o.visible&&(o.name.indexOf("E")===-1||this.showX&&this.showY&&this.showZ),o.visible=o.visible&&(o.name.indexOf("XY")===-1||this.showXY),o.visible=o.visible&&(o.name.indexOf("YZ")===-1||this.showYZ),o.visible=o.visible&&(o.name.indexOf("XZ")===-1||this.showXZ),o.visible=o.visible&&(o.name!=="E"||this.showE),o.visible=o.visible&&(o.name!=="XYZE"||this.showXYZE),o.material._color=o.material._color||o.material.color.clone(),o.material._opacity=o.material._opacity||o.material.opacity,o.material.color.copy(o.material._color),o.material.opacity=o.material._opacity,this.enabled&&this.axis&&(o.name===this.axis?(o.material.color.copy(this.materialLib.active.color),o.material.opacity=1):this.axis.split("").some(function(c){return o.name===c})&&(o.material.color.copy(this.materialLib.active.color),o.material.opacity=1))}super.updateMatrixWorld(e)}},Dg=class extends ge{constructor(){super(new No(1e5,1e5,2,2),new ji({visible:!1,wireframe:!0,side:Fi,transparent:!0,opacity:.1,toneMapped:!1})),this.isTransformControlsPlane=!0,this.type="TransformControlsPlane"}updateMatrixWorld(e){let t=this.space;switch(this.position.copy(this.worldPosition),this.mode==="scale"&&(t="local"),vd.copy(ql).applyQuaternion(t==="local"?this.worldQuaternion:bd),$l.copy(Xo).applyQuaternion(t==="local"?this.worldQuaternion:bd),Wl.copy(jl).applyQuaternion(t==="local"?this.worldQuaternion:bd),Yt.copy($l),this.mode){case"translate":case"scale":switch(this.axis){case"X":Yt.copy(this.eye).cross(vd),os.copy(vd).cross(Yt);break;case"Y":Yt.copy(this.eye).cross($l),os.copy($l).cross(Yt);break;case"Z":Yt.copy(this.eye).cross(Wl),os.copy(Wl).cross(Yt);break;case"XY":os.copy(Wl);break;case"YZ":os.copy(vd);break;case"XZ":Yt.copy(Wl),os.copy($l);break;case"XYZ":case"E":os.set(0,0,0);break}break;default:os.set(0,0,0)}os.length()===0?this.quaternion.copy(this.cameraQuaternion):(Sd.lookAt(wn.set(0,0,0),os,Yt),this.quaternion.setFromRotationMatrix(Sd)),super.updateMatrixWorld(e)}};var aF=new Float64Array(1),p_e=new Int32Array(aF.buffer);function Og(n,e){if(e===ig)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===ec||e===Bl){let t=n.getIndex();if(t===null){let s=[],o=n.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)s.push(a);n.setIndex(s),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,r=[];if(e===ec)for(let s=1;s<=i;s++)r.push(t.getX(0)),r.push(t.getX(s)),r.push(t.getX(s+1));else for(let s=0;s<i;s++)s%2===0?(r.push(t.getX(s)),r.push(t.getX(s+1)),r.push(t.getX(s+2))):(r.push(t.getX(s+2)),r.push(t.getX(s+1)),r.push(t.getX(s)));return r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(r),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function EE(n){let e=new Map,t=new Map,i=n.clone();return AE(n,i,function(r,s){e.set(s,r),t.set(r,s)}),i.traverse(function(r){if(!r.isSkinnedMesh)return;let s=r,o=e.get(r),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(c){return t.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),i}function AE(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)AE(n.children[i],e.children[i],t)}var Td=class extends Fn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Gg(t)}),this.register(function(t){return new Hg(t)}),this.register(function(t){return new Vg(t)}),this.register(function(t){return new Jg(t)}),this.register(function(t){return new Qg(t)}),this.register(function(t){return new ex(t)}),this.register(function(t){return new Wg(t)}),this.register(function(t){return new qg(t)}),this.register(function(t){return new jg(t)}),this.register(function(t){return new Xg(t)}),this.register(function(t){return new zg(t)}),this.register(function(t){return new Kg(t)}),this.register(function(t){return new $g(t)}),this.register(function(t){return new Zg(t)}),this.register(function(t){return new Yg(t)}),this.register(function(t){return new kg(t)}),this.register(function(t){return new wd(t,Tt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new wd(t,Tt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new tx(t)})}load(e,t,i,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=br.extractUrlBase(e);o=br.resolveURL(l,this.path)}else o=br.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){r?r(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Ni(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,o,function(u){t(u),s.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,r){let s,o={},a={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===LE){try{o[Tt.KHR_BINARY_GLTF]=new nx(e)}catch(p){r&&r(p);return}s=JSON.parse(o[Tt.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new lx(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let p=this.pluginCallbacks[u](l);p.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[p.name]=p,o[p.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let p=s.extensionsUsed[u],h=s.extensionsRequired||[];switch(p){case Tt.KHR_MATERIALS_UNLIT:o[p]=new Bg;break;case Tt.KHR_DRACO_MESH_COMPRESSION:o[p]=new ix(s,this.dracoLoader);break;case Tt.KHR_TEXTURE_TRANSFORM:o[p]=new rx;break;case Tt.KHR_MESH_QUANTIZATION:o[p]=new sx;break;default:h.indexOf(p)>=0&&a[p]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+p+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(i,r)}parseAsync(e,t){let i=this;return new Promise(function(r,s){i.parse(e,t,r,s)})}};function cF(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function gn(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var Tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},kg=class{constructor(e){this.parser=e,this.name=Tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){let s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,r=t.cache.get(i);if(r)return r;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,u=new De(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Si);let p=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ps(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new io(u),l.distance=p;break;case"spot":l=new ko(u),l.distance=p,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),as(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),r=Promise.resolve(l),t.cache.add(i,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,s=i.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return i._getNodeRef(t.cache,a,c)})}},Bg=class{constructor(){this.name=Tt.KHR_MATERIALS_UNLIT}getMaterialType(){return ji}extendParams(e,t,i){let r=[];e.color=new De(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Si),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(i.assignTexture(e,"map",s.baseColorTexture,bt))}return Promise.all(r)}},zg=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=gn(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},Gg=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return gn(this.parser,e,this.name)!==null?Ti:null}extendMaterialParams(e,t){let i=gn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let s=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ze(s,s)}return Promise.all(r)}},Hg=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return gn(this.parser,e,this.name)!==null?Ti:null}extendMaterialParams(e,t){let i=gn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(r)}},Vg=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return gn(this.parser,e,this.name)!==null?Ti:null}extendMaterialParams(e,t){let i=gn(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},$g=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return gn(this.parser,e,this.name)!==null?Ti:null}extendMaterialParams(e,t){let i=gn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(r)}},Wg=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_SHEEN}getMaterialType(e){return gn(this.parser,e,this.name)!==null?Ti:null}extendMaterialParams(e,t){let i=gn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];if(t.sheenColor=new De(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let s=i.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],Si)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,bt)),i.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(r)}},qg=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return gn(this.parser,e,this.name)!==null?Ti:null}extendMaterialParams(e,t){let i=gn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(r)}},jg=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_VOLUME}getMaterialType(e){return gn(this.parser,e,this.name)!==null?Ti:null}extendMaterialParams(e,t){let i=gn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let s=i.attenuationColor||[1,1,1];return t.attenuationColor=new De().setRGB(s[0],s[1],s[2],Si),Promise.all(r)}},Xg=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_IOR}getMaterialType(e){return gn(this.parser,e,this.name)!==null?Ti:null}extendMaterialParams(e,t){let i=gn(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Kg=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return gn(this.parser,e,this.name)!==null?Ti:null}extendMaterialParams(e,t){let i=gn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let s=i.specularColorFactor||[1,1,1];return t.specularColor=new De().setRGB(s[0],s[1],s[2],Si),i.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,bt)),Promise.all(r)}},Yg=class{constructor(e){this.parser=e,this.name=Tt.EXT_MATERIALS_BUMP}getMaterialType(e){return gn(this.parser,e,this.name)!==null?Ti:null}extendMaterialParams(e,t){let i=gn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(r)}},Zg=class{constructor(e){this.parser=e,this.name=Tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return gn(this.parser,e,this.name)!==null?Ti:null}extendMaterialParams(e,t){let i=gn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(r)}},Jg=class{constructor(e){this.parser=e,this.name=Tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,r=i.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Qg=class{constructor(e){this.parser=e,this.name=Tt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}},ex=class{constructor(e){this.parser=e,this.name=Tt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}},wd=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let r=i.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let c=r.byteOffset||0,l=r.byteLength||0,u=r.count,p=r.byteStride,h=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,p,h,r.mode,r.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(u*p);return o.decodeGltfBuffer(new Uint8Array(d),u,p,h,r.mode,r.filter),d})})}else return null}},tx=class{constructor(e){this.name=Tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let r=t.meshes[i.mesh];for(let l of r.primitives)if(l.mode!==nr.TRIANGLES&&l.mode!==nr.TRIANGLE_STRIP&&l.mode!==nr.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),p=u.isGroup?u.children:[u],h=l[0].count,d=[];for(let f of p){let _=new Oe,g=new O,x=new Pt,T=new O(1,1,1),v=new ul(f.geometry,f.material,h);for(let I=0;I<h;I++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,I),c.ROTATION&&x.fromBufferAttribute(c.ROTATION,I),c.SCALE&&T.fromBufferAttribute(c.SCALE,I),v.setMatrixAt(I,_.compose(g,x,T));let b=null;for(let I in c)if(I==="_COLOR_0"){let M=c[I];v.instanceColor=new Ts(M.array,M.itemSize,M.normalized)}else if(I!=="TRANSLATION"&&I!=="ROTATION"&&I!=="SCALE"){if(b===null){let m=v.geometry;b=new Ot,b.name=m.name;for(let S in m.attributes)b.setAttribute(S,m.attributes[S]);for(let S in m.morphAttributes)b.morphAttributes[S]=m.morphAttributes[S];m.index!==null&&b.setIndex(m.index),b.morphTargetsRelative=m.morphTargetsRelative;for(let S of m.groups)b.addGroup(S.start,S.count,S.materialIndex);m.boundingBox!==null&&(b.boundingBox=m.boundingBox.clone()),m.boundingSphere!==null&&(b.boundingSphere=m.boundingSphere.clone()),b.drawRange.start=m.drawRange.start,b.drawRange.count=m.drawRange.count,b.userData=Object.assign({},m.userData),v.geometry=b}let M=c[I];b.setAttribute(I,new Ts(M.array,M.itemSize,M.normalized))}zt.prototype.copy.call(v,f),this.parser.assignFinalMaterial(v),d.push(v)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}},LE="glTF",Xl=12,IE={JSON:1313821514,BIN:5130562},nx=class{constructor(e){this.name=Tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Xl),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==LE)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Xl,s=new DataView(e,Xl),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let c=s.getUint32(o,!0);if(o+=4,c===IE.JSON){let l=new Uint8Array(e,Xl+o,a);this.content=i.decode(l)}else if(c===IE.BIN){let l=Xl+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},ix=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let p=ax[u]||u.toLowerCase();a[p]=o[u]}for(let u in e.attributes){let p=ax[u]||u.toLowerCase();if(o[u]!==void 0){let h=i.accessors[e.attributes[u]],d=sc[h.componentType];l[p]=d.name,c[p]=h.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(p,h){r.decodeDracoFile(u,function(d){for(let f in d.attributes){let _=d.attributes[f],g=c[f];g!==void 0&&(_.normalized=g)}p(d)},a,l,Si,h)})})}},rx=class{constructor(){this.name=Tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},sx=class{constructor(){this.name=Tt.KHR_MESH_QUANTIZATION}},Ed=class extends Zr{constructor(e,t,i,r){super(e,t,i,r)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=i[s+o];return t}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=r-t,p=(i-t)/u,h=p*p,d=h*p,f=e*l,_=f-l,g=-2*d+3*h,x=d-h,T=1-g,v=x-h+p;for(let b=0;b!==a;b++){let I=o[_+b+a],M=o[_+b+c]*u,m=o[f+b+a],S=o[f+b]*u;s[b]=T*I+v*M+g*m+x*S}return s}},lF=new Pt,ox=class extends Ed{interpolate_(e,t,i,r){let s=super.interpolate_(e,t,i,r);return lF.fromArray(s).normalize().toArray(s),s}},nr={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},sc={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},RE={9728:en,9729:Gn,9984:Ja,9985:Sh,9986:Ll,9987:ts},CE={33071:Mi,33648:Fa,10497:gr},Ng={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ax={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},lo={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},uF={CUBICSPLINE:void 0,LINEAR:Co,STEP:Ro},Fg={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function pF(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new Is({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Qr})),n.DefaultMaterial}function Ko(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function as(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function hF(n,e,t){let i=!1,r=!1,s=!1;for(let l=0,u=e.length;l<u;l++){let p=e[l];if(p.POSITION!==void 0&&(i=!0),p.NORMAL!==void 0&&(r=!0),p.COLOR_0!==void 0&&(s=!0),i&&r&&s)break}if(!i&&!r&&!s)return Promise.resolve(n);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let p=e[l];if(i){let h=p.POSITION!==void 0?t.getDependency("accessor",p.POSITION):n.attributes.position;o.push(h)}if(r){let h=p.NORMAL!==void 0?t.getDependency("accessor",p.NORMAL):n.attributes.normal;a.push(h)}if(s){let h=p.COLOR_0!==void 0?t.getDependency("accessor",p.COLOR_0):n.attributes.color;c.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],p=l[1],h=l[2];return i&&(n.morphAttributes.position=u),r&&(n.morphAttributes.normal=p),s&&(n.morphAttributes.color=h),n.morphTargetsRelative=!0,n})}function dF(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function fF(n){let e,t=n.extensions&&n.extensions[Tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ug(t.attributes):e=n.indices+":"+Ug(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,r=n.targets.length;i<r;i++)e+=":"+Ug(n.targets[i]);return e}function Ug(n){let e="",t=Object.keys(n).sort();for(let i=0,r=t.length;i<r;i++)e+=t[i]+":"+n[t[i]]+";";return e}function cx(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function mF(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var gF=new Oe,lx=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new cF,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let i=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);r=i&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||s&&o<98?(this.textureLoader=new Uo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new El(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ni(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:i,userData:{}};return Ko(s,a,r),as(a,r),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let r=i.clone(),s=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())s(u,a.children[l])};return s(i,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let r=e(t[i]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&i.push(s)}return i}getDependency(e,t){let i=e+":"+t,r=this.cache.get(i);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(i,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Tt.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){i.load(br.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let r=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+r)})}loadAccessor(e){let t=this,i=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=Ng[r.type],a=sc[r.componentType],c=r.normalized===!0,l=new a(r.count*o);return Promise.resolve(new qt(l,o,c))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],c=Ng[r.type],l=sc[r.componentType],u=l.BYTES_PER_ELEMENT,p=u*c,h=r.byteOffset||0,d=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,f=r.normalized===!0,_,g;if(d&&d!==p){let x=Math.floor(h/d),T="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+x+":"+r.count,v=t.cache.get(T);v||(_=new l(a,x*d,r.count*d/u),v=new Va(_,d/u),t.cache.add(T,v)),g=new $a(v,c,h%d/u,f)}else a===null?_=new l(r.count*c):_=new l(a,h,r.count*c),g=new qt(_,c,f);if(r.sparse!==void 0){let x=Ng.SCALAR,T=sc[r.sparse.indices.componentType],v=r.sparse.indices.byteOffset||0,b=r.sparse.values.byteOffset||0,I=new T(o[1],v,r.sparse.count*x),M=new l(o[2],b,r.sparse.count*c);a!==null&&(g=new qt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let m=0,S=I.length;m<S;m++){let P=I[m];if(g.setX(P,M[m*c]),c>=2&&g.setY(P,M[m*c+1]),c>=3&&g.setZ(P,M[m*c+2]),c>=4&&g.setW(P,M[m*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=f}return g})}loadTexture(e){let t=this.json,i=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let c=i.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,i){let r=this,s=this.json,o=s.textures[e],a=s.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let h=(s.samplers||{})[o.sampler]||{};return u.magFilter=RE[h.magFilter]||Gn,u.minFilter=RE[h.minFilter]||ts,u.wrapS=CE[h.wrapS]||gr,u.wrapT=CE[h.wrapT]||gr,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==en&&u.minFilter!==Gn,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=r.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=i.getDependency("bufferView",o.bufferView).then(function(h){return new Promise(function(d,f){t.parse(h,d,f)})});else{if(o.bufferView!==void 0)c=i.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let d=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(h){return new Promise(function(d,f){let _=d;t.isImageBitmapLoader===!0&&(_=function(g){let x=new Nn(g);x.needsUpdate=!0,d(x)}),t.load(br.resolveURL(h,s.path),_,void 0,f)})})}let p=u.then(function(h){return l===!0&&a.revokeObjectURL(c),as(h,o),h.userData.mimeType=o.mimeType||mF(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=p,p}assignTexture(e,t,i,r){let s=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),s.extensions[Tt.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[Tt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=s.associations.get(o);o=s.extensions[Tt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new yr,Hn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(a,c)),i=c}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new di,Hn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(a,c)),i=c}if(r||s||o){let a="ClonedMaterial:"+i.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=i.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return Is}loadMaterial(e){let t=this,i=this.json,r=this.extensions,s=i.materials[e],o,a={},c=s.extensions||{},l=[];if(c[Tt.KHR_MATERIALS_UNLIT]){let p=r[Tt.KHR_MATERIALS_UNLIT];o=p.getMaterialType(),l.push(p.extendParams(a,s,t))}else{let p=s.pbrMetallicRoughness||{};if(a.color=new De(1,1,1),a.opacity=1,Array.isArray(p.baseColorFactor)){let h=p.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],Si),a.opacity=h[3]}p.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",p.baseColorTexture,bt)),a.metalness=p.metallicFactor!==void 0?p.metallicFactor:1,a.roughness=p.roughnessFactor!==void 0?p.roughnessFactor:1,p.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",p.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",p.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Fi);let u=s.alphaMode||Fg.OPAQUE;if(u===Fg.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Fg.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==ji&&(l.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new ze(1,1),s.normalTexture.scale!==void 0)){let p=s.normalTexture.scale;a.normalScale.set(p,p)}if(s.occlusionTexture!==void 0&&o!==ji&&(l.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==ji){let p=s.emissiveFactor;a.emissive=new De().setRGB(p[0],p[1],p[2],Si)}return s.emissiveTexture!==void 0&&o!==ji&&l.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,bt)),Promise.all(l).then(function(){let p=new o(a);return s.name&&(p.name=s.name),as(p,s),t.associations.set(p,{materials:e}),s.extensions&&Ko(r,p,s),p})}createUniqueName(e){let t=kt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let i=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,i),t+"_"+i}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,i=this.extensions,r=this.primitiveCache;function s(a){return i[Tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return PE(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=fF(l),p=r[u];if(p)o.push(p.promise);else{let h;l.extensions&&l.extensions[Tt.KHR_DRACO_MESH_COMPRESSION]?h=s(l):h=PE(new Ot,l,t),l.mode===nr.TRIANGLE_STRIP?h=h.then(d=>Og(d,Bl)):l.mode===nr.TRIANGLE_FAN&&(h=h.then(d=>Og(d,ec))),r[u]={primitive:l,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,r=this.extensions,s=i.meshes[e],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?pF(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],p=[];for(let d=0,f=u.length;d<f;d++){let _=u[d],g=o[d],x,T=l[d];if(g.mode===nr.TRIANGLES||g.mode===nr.TRIANGLE_STRIP||g.mode===nr.TRIANGLE_FAN||g.mode===void 0){let v=s.isSkinnedMesh===!0,b=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");v&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=v&&b?new Lo(_,T):new ge(_,T),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(g.mode===nr.LINES)x=new Xr(_,T);else if(g.mode===nr.LINE_STRIP)x=new ei(_,T);else if(g.mode===nr.LINE_LOOP)x=new pl(_,T);else if(g.mode===nr.POINTS)x=new ws(_,T);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(x.geometry.morphAttributes).length>0&&dF(x,s),x.name=t.createUniqueName(s.name||"mesh_"+e),as(x,s),g.extensions&&Ko(r,x,g),t.assignFinalMaterial(x),p.push(x)}for(let d=0,f=p.length;d<f;d++)t.associations.set(p[d],{meshes:e,primitives:d});if(p.length===1)return s.extensions&&Ko(r,p[0],s),p[0];let h=new Jn;s.extensions&&Ko(r,h,s),t.associations.set(h,{meshes:e});for(let d=0,f=p.length;d<f;d++)h.add(p[d]);return h})}loadCamera(e){let t,i=this.json.cameras[e],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new In(Tn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new Bo(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),as(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let r=0,s=t.joints.length;r<s;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){let s=r.pop(),o=r,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let p=o[l];if(p){a.push(p);let h=new Oe;s!==null&&h.fromArray(s.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Do(a,c)})}loadAnimation(e){let t=this.json,i=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let p=0,h=r.channels.length;p<h;p++){let d=r.channels[p],f=r.samplers[d.sampler],_=d.target,g=_.node,x=r.parameters!==void 0?r.parameters[f.input]:f.input,T=r.parameters!==void 0?r.parameters[f.output]:f.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",x)),c.push(this.getDependency("accessor",T)),l.push(f),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(p){let h=p[0],d=p[1],f=p[2],_=p[3],g=p[4],x=[];for(let v=0,b=h.length;v<b;v++){let I=h[v],M=d[v],m=f[v],S=_[v],P=g[v];if(I===void 0)continue;I.updateMatrix&&I.updateMatrix();let C=i._createAnimationTracks(I,M,m,S,P);if(C)for(let D=0;D<C.length;D++)x.push(C[D])}let T=new Fo(s,void 0,x);return as(T,r),T})}createNodeMesh(e){let t=this.json,i=this,r=t.nodes[e];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(s){let o=i._getNodeRef(i.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=r.weights.length;c<l;c++)a.morphTargetInfluences[c]=r.weights[c]}),o})}loadNode(e){let t=this.json,i=this,r=t.nodes[e],s=i._loadNodeShallow(e),o=[],a=r.children||[];for(let l=0,u=a.length;l<u;l++)o.push(i.getDependency("node",a[l]));let c=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){let u=l[0],p=l[1],h=l[2];h!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(h,gF)});for(let d=0,f=p.length;d<f;d++)u.add(p[d]);if(u.userData.pivot!==void 0&&p.length>0){let d=u.userData.pivot,f=p[0];u.pivot=new O().fromArray(d),u.position.x-=d[0],u.position.y-=d[1],u.position.z-=d[2],f.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],c=r._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(l){return r._getNodeRef(r.cameraCache,s.camera,l)})),r._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(s.isBone===!0?u=new Ss:l.length>1?u=new Jn:l.length===1?u=l[0]:u=new zt,u!==l[0])for(let p=0,h=l.length;p<h;p++)u.add(l[p]);if(s.name&&(u.userData.name=s.name,u.name=o),as(u,s),s.extensions&&Ko(i,u,s),s.matrix!==void 0){let p=new Oe;p.fromArray(s.matrix),u.applyMatrix4(p)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){let p=r.associations.get(u);r.associations.set(u,{...p})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],r=this,s=new Jn;i.name&&(s.name=r.createUniqueName(i.name)),as(s,i),i.extensions&&Ko(t,s,i);let o=i.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(r.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,p=c.length;u<p;u++){let h=c[u];h.parent!==null?s.add(EE(h)):s.add(h)}let l=u=>{let p=new Map;for(let[h,d]of r.associations)(h instanceof Hn||h instanceof Nn)&&p.set(h,d);return u.traverse(h=>{let d=r.associations.get(h);d!=null&&p.set(h,d)}),p};return r.associations=l(s),s})}_createAnimationTracks(e,t,i,r,s){let o=[],a=e.name?e.name:e.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}lo[s.path]===lo.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let u;switch(lo[s.path]){case lo.weights:u=_r;break;case lo.rotation:u=vr;break;case lo.translation:case lo.scale:u=Jr;break;default:i.itemSize===1?u=_r:u=Jr;break}let p=r.interpolation!==void 0?uF[r.interpolation]:Co,h=this._getArrayFromAccessor(i);for(let d=0,f=c.length;d<f;d++){let _=new u(c[d]+"."+lo[s.path],t.array,h,p);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=cx(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*i;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let r=this instanceof vr?ox:Ed;return new r(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function xF(n,e,t){let i=e.attributes,r=new Qn;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(r.set(new O(c[0],c[1],c[2]),new O(l[0],l[1],l[2])),a.normalized){let u=cx(sc[a.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new O,c=new O;for(let l=0,u=s.length;l<u;l++){let p=s[l];if(p.POSITION!==void 0){let h=t.json.accessors[p.POSITION],d=h.min,f=h.max;if(d!==void 0&&f!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(f[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(f[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(f[2]))),h.normalized){let _=cx(sc[h.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}n.boundingBox=r;let o=new Di;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,n.boundingSphere=o}function PE(n,e,t){let i=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(c){n.setAttribute(a,c)})}for(let o in i){let a=ax[o]||o.toLowerCase();a in n.attributes||r.push(s(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});r.push(o)}return rt.workingColorSpace!==Si&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),as(n,e),xF(n,e,t),Promise.all(r).then(function(){return e.targets!==void 0?hF(n,e.targets,t):n})}var yF=/^[og]\s*(.+)?/,_F=/^mtllib /,vF=/^usemtl /,bF=/^usemap /,Ad=/\s+/,DE=new O,ux=new O,OE=new O,NE=new O,ir=new O,Id=new De;function MF(){let n={objects:[],object:{},vertices:[],normals:[],colors:[],uvs:[],materials:{},materialLibraries:[],startObject:function(e,t){if(this.object&&this.object.fromDeclaration===!1){this.object.name=e,this.object.fromDeclaration=t!==!1;return}let i=this.object&&typeof this.object.currentMaterial=="function"?this.object.currentMaterial():void 0;if(this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0),this.object={name:e||"",fromDeclaration:t!==!1,geometry:{vertices:[],normals:[],colors:[],uvs:[],hasUVIndices:!1},materials:[],smooth:!0,startMaterial:function(r,s){let o=this._finalize(!1);o&&(o.inherited||o.groupCount<=0)&&this.materials.splice(o.index,1);let a={index:this.materials.length,name:r||"",mtllib:Array.isArray(s)&&s.length>0?s[s.length-1]:"",smooth:o!==void 0?o.smooth:this.smooth,groupStart:o!==void 0?o.groupEnd:0,groupEnd:-1,groupCount:-1,inherited:!1,clone:function(c){let l={index:typeof c=="number"?c:this.index,name:this.name,mtllib:this.mtllib,smooth:this.smooth,groupStart:0,groupEnd:-1,groupCount:-1,inherited:!1};return l.clone=this.clone.bind(l),l}};return this.materials.push(a),a},currentMaterial:function(){if(this.materials.length>0)return this.materials[this.materials.length-1]},_finalize:function(r){let s=this.currentMaterial();if(s&&s.groupEnd===-1&&(s.groupEnd=this.geometry.vertices.length/3,s.groupCount=s.groupEnd-s.groupStart,s.inherited=!1),r&&this.materials.length>1)for(let o=this.materials.length-1;o>=0;o--)this.materials[o].groupCount<=0&&this.materials.splice(o,1);return r&&this.materials.length===0&&this.materials.push({name:"",smooth:this.smooth}),s}},i&&i.name&&typeof i.clone=="function"){let r=i.clone(0);r.inherited=!0,this.object.materials.push(r)}this.objects.push(this.object)},finalize:function(){this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0)},parseVertexIndex:function(e,t){let i=parseInt(e,10);return(i>=0?i-1:i+t/3)*3},parseNormalIndex:function(e,t){let i=parseInt(e,10);return(i>=0?i-1:i+t/3)*3},parseUVIndex:function(e,t){let i=parseInt(e,10);return(i>=0?i-1:i+t/2)*2},addVertex:function(e,t,i){let r=this.vertices,s=this.object.geometry.vertices;s.push(r[e+0],r[e+1],r[e+2]),s.push(r[t+0],r[t+1],r[t+2]),s.push(r[i+0],r[i+1],r[i+2])},addVertexPoint:function(e){let t=this.vertices;this.object.geometry.vertices.push(t[e+0],t[e+1],t[e+2])},addVertexLine:function(e){let t=this.vertices;this.object.geometry.vertices.push(t[e+0],t[e+1],t[e+2])},addNormal:function(e,t,i){let r=this.normals,s=this.object.geometry.normals;s.push(r[e+0],r[e+1],r[e+2]),s.push(r[t+0],r[t+1],r[t+2]),s.push(r[i+0],r[i+1],r[i+2])},addFaceNormal:function(e,t,i){let r=this.vertices,s=this.object.geometry.normals;DE.fromArray(r,e),ux.fromArray(r,t),OE.fromArray(r,i),ir.subVectors(OE,ux),NE.subVectors(DE,ux),ir.cross(NE),ir.normalize(),s.push(ir.x,ir.y,ir.z),s.push(ir.x,ir.y,ir.z),s.push(ir.x,ir.y,ir.z)},addColor:function(e,t,i){let r=this.colors,s=this.object.geometry.colors;r[e]!==void 0&&s.push(r[e+0],r[e+1],r[e+2]),r[t]!==void 0&&s.push(r[t+0],r[t+1],r[t+2]),r[i]!==void 0&&s.push(r[i+0],r[i+1],r[i+2])},addUV:function(e,t,i){let r=this.uvs,s=this.object.geometry.uvs;s.push(r[e+0],r[e+1]),s.push(r[t+0],r[t+1]),s.push(r[i+0],r[i+1])},addDefaultUV:function(){let e=this.object.geometry.uvs;e.push(0,0),e.push(0,0),e.push(0,0)},addUVLine:function(e){let t=this.uvs;this.object.geometry.uvs.push(t[e+0],t[e+1])},addFace:function(e,t,i,r,s,o,a,c,l){let u=this.vertices.length,p=this.parseVertexIndex(e,u),h=this.parseVertexIndex(t,u),d=this.parseVertexIndex(i,u);if(this.addVertex(p,h,d),this.addColor(p,h,d),a!==void 0&&a!==""){let f=this.normals.length;p=this.parseNormalIndex(a,f),h=this.parseNormalIndex(c,f),d=this.parseNormalIndex(l,f),this.addNormal(p,h,d)}else this.addFaceNormal(p,h,d);if(r!==void 0&&r!==""){let f=this.uvs.length;p=this.parseUVIndex(r,f),h=this.parseUVIndex(s,f),d=this.parseUVIndex(o,f),this.addUV(p,h,d),this.object.geometry.hasUVIndices=!0}else this.addDefaultUV()},addPointGeometry:function(e){this.object.geometry.type="Points";let t=this.vertices.length;for(let i=0,r=e.length;i<r;i++){let s=this.parseVertexIndex(e[i],t);this.addVertexPoint(s),this.addColor(s)}},addLineGeometry:function(e,t){this.object.geometry.type="Line";let i=this.vertices.length,r=this.uvs.length;for(let s=0,o=e.length-1;s<o;s++)this.addVertexLine(this.parseVertexIndex(e[s],i)),this.addVertexLine(this.parseVertexIndex(e[s+1],i));for(let s=0,o=t.length-1;s<o;s++)this.addUVLine(this.parseUVIndex(t[s],r)),this.addUVLine(this.parseUVIndex(t[s+1],r))}};return n.startObject("",!1),n}var Rd=class extends Fn{constructor(e){super(e),this.materials=null}load(e,t,i,r){let s=this,o=new Ni(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(s.parse(a))}catch(c){r?r(c):console.error(c),s.manager.itemError(e)}},i,r)}setMaterials(e){return this.materials=e,this}parse(e){let t=new MF;e.indexOf(`\r
`)!==-1&&(e=e.replace(/\r\n/g,`
`)),e.indexOf(`\\
`)!==-1&&(e=e.replace(/\\\n/g,""));let i=e.split(`
`),r=[];for(let a=0,c=i.length;a<c;a++){let l=i[a].trimStart();if(l.length===0)continue;let u=l.charAt(0);if(u!=="#")if(u==="v"){let p=l.split(Ad);switch(p[0]){case"v":t.vertices.push(parseFloat(p[1]),parseFloat(p[2]),parseFloat(p[3])),p.length>=7?(Id.setRGB(parseFloat(p[4]),parseFloat(p[5]),parseFloat(p[6]),bt),t.colors.push(Id.r,Id.g,Id.b)):t.colors.push(void 0,void 0,void 0);break;case"vn":t.normals.push(parseFloat(p[1]),parseFloat(p[2]),parseFloat(p[3]));break;case"vt":t.uvs.push(parseFloat(p[1]),parseFloat(p[2]));break}}else if(u==="f"){let h=l.slice(1).trim().split(Ad),d=[];for(let _=0,g=h.length;_<g;_++){let x=h[_];if(x.length>0){let T=x.split("/");d.push(T)}}let f=d[0];for(let _=1,g=d.length-1;_<g;_++){let x=d[_],T=d[_+1];t.addFace(f[0],x[0],T[0],f[1],x[1],T[1],f[2],x[2],T[2])}}else if(u==="l"){let p=l.substring(1).trim().split(Ad),h=[],d=[];if(l.indexOf("/")===-1)h=p;else for(let f=0,_=p.length;f<_;f++){let g=p[f].split("/");g[0]!==""&&h.push(g[0]),g[1]!==""&&d.push(g[1])}t.addLineGeometry(h,d)}else if(u==="p"){let h=l.slice(1).trim().split(Ad);t.addPointGeometry(h)}else if((r=yF.exec(l))!==null){let p=(" "+r[0].slice(1).trim()).slice(1);t.startObject(p)}else if(vF.test(l))t.object.startMaterial(l.substring(7).trim(),t.materialLibraries);else if(_F.test(l))t.materialLibraries.push(l.substring(7).trim());else if(bF.test(l))console.warn('THREE.OBJLoader: Rendering identifier "usemap" not supported. Textures must be defined in MTL files.');else if(u==="s"){if(r=l.split(" "),r.length>1){let h=r[1].trim().toLowerCase();t.object.smooth=h!=="0"&&h!=="off"}else t.object.smooth=!0;let p=t.object.currentMaterial();p&&(p.smooth=t.object.smooth)}else{if(l==="\0")continue;console.warn('THREE.OBJLoader: Unexpected line: "'+l+'"')}}t.finalize();let s=new Jn;if(s.materialLibraries=[].concat(t.materialLibraries),!(t.objects.length===1&&t.objects[0].geometry.vertices.length===0)===!0)for(let a=0,c=t.objects.length;a<c;a++){let l=t.objects[a],u=l.geometry,p=l.materials,h=u.type==="Line",d=u.type==="Points",f=!1;if(u.vertices.length===0)continue;let _=new Ot;_.setAttribute("position",new Qe(u.vertices,3)),u.normals.length>0&&_.setAttribute("normal",new Qe(u.normals,3)),u.colors.length>0&&(f=!0,_.setAttribute("color",new Qe(u.colors,3))),u.hasUVIndices===!0&&_.setAttribute("uv",new Qe(u.uvs,2));let g=[];for(let T=0,v=p.length;T<v;T++){let b=p[T],I=b.name+"_"+b.smooth+"_"+f,M=t.materials[I];if(this.materials!==null){if(M=this.materials.create(b.name),h&&M&&!(M instanceof di)){let m=new di;Hn.prototype.copy.call(m,M),m.color.copy(M.color),M=m}else if(d&&M&&!(M instanceof yr)){let m=new yr({size:10,sizeAttenuation:!1});Hn.prototype.copy.call(m,M),m.color.copy(M.color),m.map=M.map,M=m}}M===void 0&&(h?M=new di:d?M=new yr({size:1,sizeAttenuation:!1}):M=new Yr,M.name=b.name,M.flatShading=!b.smooth,M.vertexColors=f,t.materials[I]=M),g.push(M)}let x;if(g.length>1){for(let T=0,v=p.length;T<v;T++){let b=p[T];_.addGroup(b.groupStart,b.groupCount,T)}h?x=new Xr(_,g):d?x=new ws(_,g):x=new ge(_,g)}else h?x=new Xr(_,g[0]):d?x=new ws(_,g[0]):x=new ge(_,g[0]);x.name=l.name,s.add(x)}else if(t.vertices.length>0){let a=new yr({size:1,sizeAttenuation:!1}),c=new Ot;c.setAttribute("position",new Qe(t.vertices,3)),t.colors.length>0&&t.colors[0]!==void 0&&(c.setAttribute("color",new Qe(t.colors,3)),a.vertexColors=!0);let l=new ws(c,a);s.add(l)}return s}};var Cd=class extends Fn{constructor(e){super(e)}load(e,t,i,r){let s=this,o=new Ni(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(s.parse(a))}catch(c){r?r(c):console.error(c),s.manager.itemError(e)}},i,r)}parse(e){function t(l){let u=new DataView(l),p=32/8*3+32/8*3*3+16/8,h=u.getUint32(80,!0);if(80+32/8+h*p===u.byteLength)return!0;let f=[115,111,108,105,100];for(let _=0;_<5;_++)if(i(f,u,_))return!1;return!0}function i(l,u,p){for(let h=0,d=l.length;h<d;h++)if(l[h]!==u.getUint8(p+h))return!1;return!0}function r(l){let u=new DataView(l),p=u.getUint32(80,!0),h,d,f,_=!1,g,x,T,v,b;for(let D=0;D<=70;D++)u.getUint32(D,!1)==1129270351&&u.getUint8(D+4)==82&&u.getUint8(D+5)==61&&(_=!0,g=new Float32Array(p*3*3),x=u.getUint8(D+6)/255,T=u.getUint8(D+7)/255,v=u.getUint8(D+8)/255,b=u.getUint8(D+9)/255);let I=84,M=50,m=new Ot,S=new Float32Array(p*3*3),P=new Float32Array(p*3*3),C=new De;for(let D=0;D<p;D++){let U=I+D*M,N=u.getFloat32(U,!0),B=u.getFloat32(U+4,!0),V=u.getFloat32(U+8,!0);if(_){let Y=u.getUint16(U+48,!0);(Y&32768)===0?(h=(Y&31)/31,d=(Y>>5&31)/31,f=(Y>>10&31)/31):(h=x,d=T,f=v)}for(let Y=1;Y<=3;Y++){let W=U+Y*12,ee=D*3*3+(Y-1)*3;S[ee]=u.getFloat32(W,!0),S[ee+1]=u.getFloat32(W+4,!0),S[ee+2]=u.getFloat32(W+8,!0),P[ee]=N,P[ee+1]=B,P[ee+2]=V,_&&(C.setRGB(h,d,f,bt),g[ee]=C.r,g[ee+1]=C.g,g[ee+2]=C.b)}}return m.setAttribute("position",new qt(S,3)),m.setAttribute("normal",new qt(P,3)),_&&(m.setAttribute("color",new qt(g,3)),m.hasColors=!0,m.alpha=b),m}function s(l){let u=new Ot,p=/solid([\s\S]*?)endsolid/g,h=/facet([\s\S]*?)endfacet/g,d=/solid\s(.+)/,f=0,_=/[\s]+([+-]?(?:\d*)(?:\.\d*)?(?:[eE][+-]?\d+)?)/.source,g=new RegExp("vertex"+_+_+_,"g"),x=new RegExp("normal"+_+_+_,"g"),T=[],v=[],b=[],I=new O,M,m=0,S=0,P=0;for(;(M=p.exec(l))!==null;){S=P;let C=M[0],D=(M=d.exec(C))!==null?M[1]:"";for(b.push(D);(M=h.exec(C))!==null;){let B=0,V=0,Y=M[0];for(;(M=x.exec(Y))!==null;)I.x=parseFloat(M[1]),I.y=parseFloat(M[2]),I.z=parseFloat(M[3]),V++;for(;(M=g.exec(Y))!==null;)T.push(parseFloat(M[1]),parseFloat(M[2]),parseFloat(M[3])),v.push(I.x,I.y,I.z),B++,P++;V!==1&&console.error("THREE.STLLoader: Something isn't right with the normal of face number "+f),B!==3&&console.error("THREE.STLLoader: Something isn't right with the vertices of face number "+f),f++}let U=S,N=P-S;u.userData.groupNames=b,u.addGroup(U,N,m),m++}return u.setAttribute("position",new Qe(T,3)),u.setAttribute("normal",new Qe(v,3)),u}function o(l){return typeof l!="string"?new TextDecoder().decode(l):l}function a(l){if(typeof l=="string"){let u=new Uint8Array(l.length);for(let p=0;p<l.length;p++)u[p]=l.charCodeAt(p)&255;return u.buffer||u}else return l}let c=a(e);return t(c)?r(c):s(o(e))}};var Bi=new De,Pd=class extends Fn{constructor(e){super(e),this.propertyNameMapping={},this.customPropertyMapping={}}load(e,t,i,r){let s=this,o=new Ni(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(s.parse(a))}catch(c){r?r(c):console.error(c),s.manager.itemError(e)}},i,r)}setPropertyNameMapping(e){this.propertyNameMapping=e}setCustomPropertyNameMapping(e){this.customPropertyMapping=e}parse(e){function t(v,b=0){let I=/^ply([\s\S]*)end_header(\r\n|\r|\n)/,M="",m=I.exec(v);m!==null&&(M=m[1]);let S={comments:[],elements:[],headerLength:b,objInfo:""},P=M.split(/\r\n|\r|\n/),C;function D(U,N){let B={type:U[0]};return B.type==="list"?(B.name=U[3],B.countType=U[1],B.itemType=U[2]):B.name=U[1],B.name in N&&(B.name=N[B.name]),B}for(let U=0;U<P.length;U++){let N=P[U];if(N=N.trim(),N==="")continue;let B=N.split(/\s+/),V=B.shift();switch(N=B.join(" "),V){case"format":S.format=B[0],S.version=B[1];break;case"comment":S.comments.push(N);break;case"element":C!==void 0&&S.elements.push(C),C={},C.name=B[0],C.count=parseInt(B[1]),C.properties=[];break;case"property":C.properties.push(D(B,T.propertyNameMapping));break;case"obj_info":S.objInfo=N;break;default:console.log("unhandled",V,B)}}return C!==void 0&&S.elements.push(C),S}function i(v,b){switch(b){case"char":case"uchar":case"short":case"ushort":case"int":case"uint":case"int8":case"uint8":case"int16":case"uint16":case"int32":case"uint32":return parseInt(v);case"float":case"double":case"float32":case"float64":return parseFloat(v)}}function r(v,b){let I={};for(let M=0;M<v.length;M++){if(b.empty())return null;if(v[M].type==="list"){let m=[],S=i(b.next(),v[M].countType);for(let P=0;P<S;P++){if(b.empty())return null;m.push(i(b.next(),v[M].itemType))}I[v[M].name]=m}else I[v[M].name]=i(b.next(),v[M].type)}return I}function s(){let v={indices:[],vertices:[],normals:[],uvs:[],faceVertexUvs:[],colors:[],faceVertexColors:[],descriptors:{}};for(let b of Object.keys(T.customPropertyMapping))v[b]=[];return v}function o(v){switch(v){case"int8":case"char":return ol;case"uint8":case"uchar":return al;case"int16":case"short":return cl;case"uint16":case"ushort":return qr;case"int32":case"int":return ll;case"uint32":case"uint":return Qs;case"float32":case"float":return Qe;case"float64":case"double":return px}}function a(v){switch(v){case"uchar":case"uint8":return 1/255;case"ushort":case"uint16":return 1/65535;case"float":case"float32":case"double":case"float64":return 1;default:return 1/255}}function c(v){return v==="float"||v==="float32"||v==="double"||v==="float64"}function l(v){function b(ee){for(let X of ee){let oe=v.find(he=>he.name===X);if(oe)return oe}return null}let I=b(["x","px","posx"]),M=b(["y","py","posy"]),m=b(["z","pz","posz"]),S=b(["nx","normalx"]),P=b(["ny","normaly"]),C=b(["nz","normalz"]),D=b(["s","u","texture_u","tx"]),U=b(["t","v","texture_v","ty"]),N=b(["red","diffuse_red","r","diffuse_r"]),B=b(["green","diffuse_green","g","diffuse_g"]),V=b(["blue","diffuse_blue","b","diffuse_b"]),Y=b(["texcoord"]),W={};for(let ee of Object.keys(T.customPropertyMapping)){let oe=T.customPropertyMapping[ee].map(Ve=>v.find(te=>te.name===Ve)),he=oe.filter(Ve=>Ve).map(Ve=>Ve.type),we=he.length>0&&he.every(Ve=>Ve===he[0]);W[ee]={type:we?he[0]:"float32",usage:oe.every(Ve=>Ve!==void 0)}}return{position:{names:[I?I.name:"x",M?M.name:"y",m?m.name:"z"],type:I?I.type:"float32",usage:!!(I&&M&&m)},normal:{names:[S?S.name:"nx",P?P.name:"ny",C?C.name:"nz"],type:S?S.type:"float32",usage:!!(S&&P&&C)},uv:{names:[D?D.name:"s",U?U.name:"t"],type:D?D.type:"float32",usage:!!(D&&U)},texcoord:{type:Y?Y.itemType:"float32",usage:!!Y},color:{names:[N?N.name:"red",B?B.name:"green",V?V.name:"blue"],type:N?N.type:"uchar",usage:!!(N&&B&&V)},custom:W}}function u(v,b){let I=s(),M=/end_header\s+(\S[\s\S]*\S|\S)\s*$/,m,S;(S=M.exec(v))!==null?m=S[1].split(/\s+/):m=[];let P=new hx(m);e:for(let C=0;C<b.elements.length;C++){let D=b.elements[C],U=l(D.properties);I.descriptors[D.name]=U;for(let N=0;N<D.count;N++){let B=r(D.properties,P);if(!B)break e;h(I,D.name,B,U)}}return p(I)}function p(v){let b=new Ot,I=v.descriptors.vertex;v.indices.length>0&&b.setIndex(v.indices);let M=o(I?I.position.type:"float32");if(b.setAttribute("position",new M(v.vertices,3)),v.normals.length>0){let m=o(I.normal.type);b.setAttribute("normal",new m(v.normals,3))}if(v.uvs.length>0){let m=o(I.uv.type);b.setAttribute("uv",new m(v.uvs,2))}if(v.colors.length>0){let m=I.color.type,S=!c(m),P=o(m);b.setAttribute("color",new P(v.colors,3,S))}for(let m of Object.keys(T.customPropertyMapping))if(v[m].length>0){let S=o(I.custom[m].type);b.setAttribute(m,new S(v[m],T.customPropertyMapping[m].length))}if(v.faceVertexUvs.length>0||v.faceVertexColors.length>0){if(b=b.toNonIndexed(),v.faceVertexUvs.length>0){let m=o(v.descriptors.face.texcoord.type);b.setAttribute("uv",new m(v.faceVertexUvs,2))}if(v.faceVertexColors.length>0){let m=v.descriptors.face.color.type,S=!c(m),P=o(m);b.setAttribute("color",new P(v.faceVertexColors,3,S))}}return b.computeBoundingSphere(),b}function h(v,b,I,M){if(b==="vertex"){let{position:m,normal:S,uv:P,color:C}=M;if(m.usage&&v.vertices.push(I[m.names[0]],I[m.names[1]],I[m.names[2]]),S.usage&&v.normals.push(I[S.names[0]],I[S.names[1]],I[S.names[2]]),P.usage&&v.uvs.push(I[P.names[0]],I[P.names[1]]),C.usage){let D=a(C.type),U=c(C.type);Bi.setRGB(I[C.names[0]]*D,I[C.names[1]]*D,I[C.names[2]]*D,bt);let N=1/D;v.colors.push(U?Bi.r:Math.round(Bi.r*N),U?Bi.g:Math.round(Bi.g*N),U?Bi.b:Math.round(Bi.b*N))}for(let D of Object.keys(T.customPropertyMapping))for(let U of T.customPropertyMapping[D])v[D].push(I[U])}else if(b==="face"){let m=I.vertex_indices||I.vertex_index,S=I.texcoord;m.length===3?(v.indices.push(m[0],m[1],m[2]),S&&S.length===6&&(v.faceVertexUvs.push(S[0],S[1]),v.faceVertexUvs.push(S[2],S[3]),v.faceVertexUvs.push(S[4],S[5]))):m.length===4&&(v.indices.push(m[0],m[1],m[2]),v.indices.push(m[0],m[2],m[3]),S&&S.length===8&&(v.faceVertexUvs.push(S[0],S[1]),v.faceVertexUvs.push(S[2],S[3]),v.faceVertexUvs.push(S[4],S[5]),v.faceVertexUvs.push(S[0],S[1]),v.faceVertexUvs.push(S[4],S[5]),v.faceVertexUvs.push(S[6],S[7])));let{color:P}=M;if(P.usage){let C=a(P.type),D=c(P.type);Bi.setRGB(I[P.names[0]]*C,I[P.names[1]]*C,I[P.names[2]]*C,bt);let U=1/C,N=D?Bi.r:Math.round(Bi.r*U),B=D?Bi.g:Math.round(Bi.g*U),V=D?Bi.b:Math.round(Bi.b*U);v.faceVertexColors.push(N,B,V),v.faceVertexColors.push(N,B,V),v.faceVertexColors.push(N,B,V),m.length===4&&(v.faceVertexColors.push(N,B,V),v.faceVertexColors.push(N,B,V),v.faceVertexColors.push(N,B,V))}}}function d(v,b){let I={},M=0;for(let m=0;m<b.length;m++){let S=b[m],P=S.valueReader;if(S.type==="list"){let C=[],D=S.countReader.read(v+M);M+=S.countReader.size;for(let U=0;U<D;U++)C.push(P.read(v+M)),M+=P.size;I[S.name]=C}else I[S.name]=P.read(v+M),M+=P.size}return[I,M]}function f(v,b,I){function M(m,S,P){switch(S){case"int8":case"char":return{read:C=>m.getInt8(C),size:1};case"uint8":case"uchar":return{read:C=>m.getUint8(C),size:1};case"int16":case"short":return{read:C=>m.getInt16(C,P),size:2};case"uint16":case"ushort":return{read:C=>m.getUint16(C,P),size:2};case"int32":case"int":return{read:C=>m.getInt32(C,P),size:4};case"uint32":case"uint":return{read:C=>m.getUint32(C,P),size:4};case"float32":case"float":return{read:C=>m.getFloat32(C,P),size:4};case"float64":case"double":return{read:C=>m.getFloat64(C,P),size:8}}}for(let m=0,S=v.length;m<S;m++){let P=v[m];P.type==="list"?(P.countReader=M(b,P.countType,I),P.valueReader=M(b,P.itemType,I)):P.valueReader=M(b,P.type,I)}}function _(v,b){let I=s(),M=b.format==="binary_little_endian",m=new DataView(v,b.headerLength),S,P=0;for(let C=0;C<b.elements.length;C++){let D=b.elements[C],U=D.properties,N=l(U);I.descriptors[D.name]=N,f(U,m,M);for(let B=0;B<D.count;B++){S=d(P,U),P+=S[1];let V=S[0];h(I,D.name,V,N)}}return p(I)}function g(v){let b=0,I=!0,M="",m=[],S=new TextDecoder().decode(v.subarray(0,5)),P=/^ply\r\n/.test(S);do{let C=String.fromCharCode(v[b++]);C!==`
`&&C!=="\r"?M+=C:(M==="end_header"&&(I=!1),M!==""&&(m.push(M),M=""))}while(I&&b<v.length);return P===!0&&b++,{headerText:m.join("\r")+"\r",headerLength:b}}let x,T=this;if(e instanceof ArrayBuffer){let v=new Uint8Array(e),{headerText:b,headerLength:I}=g(v),M=t(b,I);if(M.format==="ascii"){let m=new TextDecoder().decode(v);x=u(m,M)}else x=_(e,M)}else x=u(e,t(e));return x}},px=class extends qt{constructor(e,t,i){super(new Float64Array(e),t,i)}},hx=class{constructor(e){this.arr=e,this.i=0}empty(){return this.i>=this.arr.length}next(){return this.arr[this.i++]}};var rr=Uint8Array,oc=Uint16Array,SF=Int32Array,FE=new rr([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),UE=new rr([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),TF=new rr([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),kE=function(n,e){for(var t=new oc(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new SF(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},BE=kE(FE,2),zE=BE.b,wF=BE.r;zE[28]=258,wF[258]=28;var GE=kE(UE,0),EF=GE.b,C_e=GE.r,mx=new oc(32768);for(Ht=0;Ht<32768;++Ht)Os=(Ht&43690)>>1|(Ht&21845)<<1,Os=(Os&52428)>>2|(Os&13107)<<2,Os=(Os&61680)>>4|(Os&3855)<<4,mx[Ht]=((Os&65280)>>8|(Os&255)<<8)>>1;var Os,Ht,Kl=(function(n,e,t){for(var i=n.length,r=0,s=new oc(e);r<i;++r)n[r]&&++s[n[r]-1];var o=new oc(e);for(r=1;r<e;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(t){a=new oc(1<<e);var c=15-e;for(r=0;r<i;++r)if(n[r])for(var l=r<<4|n[r],u=e-n[r],p=o[n[r]-1]++<<u,h=p|(1<<u)-1;p<=h;++p)a[mx[p]>>c]=l}else for(a=new oc(i),r=0;r<i;++r)n[r]&&(a[r]=mx[o[n[r]-1]++]>>15-n[r]);return a}),Yl=new rr(288);for(Ht=0;Ht<144;++Ht)Yl[Ht]=8;var Ht;for(Ht=144;Ht<256;++Ht)Yl[Ht]=9;var Ht;for(Ht=256;Ht<280;++Ht)Yl[Ht]=7;var Ht;for(Ht=280;Ht<288;++Ht)Yl[Ht]=8;var Ht,HE=new rr(32);for(Ht=0;Ht<32;++Ht)HE[Ht]=5;var Ht;var AF=Kl(Yl,9,1);var IF=Kl(HE,5,1),dx=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},Tr=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},fx=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},RF=function(n){return(n+7)/8|0},CF=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new rr(n.subarray(e,t))};var PF=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],wr=function(n,e,t){var i=new Error(e||PF[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,wr),!t)throw i;return i},LF=function(n,e,t,i){var r=n.length,s=i?i.length:0,o=r*8,a=!t,c=e.i,l=a||c!=2,u=e.f||0,p=e.p||0,h=e.b||0,d=e.l,f=e.d,_=e.m,g=e.n;if(!r||u&&!d)return a?new rr(0):t.subarray(0,e.b||0);a&&(t=new rr(r*3));var x=function(Fe){var pt=t.length;if(Fe>pt){var It=new rr(Math.max(pt*2,Fe));It.set(t),t=It}};do{if(!d){u=Tr(n,p,1);var T=Tr(n,p+1,3);if(p+=3,T)if(T==1)d=AF,f=IF,_=9,g=5;else if(T==2){var M=Tr(n,p,31)+257,m=Tr(n,p+10,15)+4,S=M+Tr(n,p+5,31)+1;p+=14;for(var P=new rr(S),C=new rr(19),D=0;D<m;++D)C[TF[D]]=Tr(n,p+D*3,7);p+=m*3;for(var U=dx(C),N=(1<<U)-1,B=Kl(C,U,1),D=0;D<S;){var V=B[Tr(n,p,N)];p+=V&15;var v=V>>4;if(v<16)P[D++]=v;else{var Y=0,W=0;for(v==16?(W=3+Tr(n,p,3),p+=2,Y=P[D-1]):v==17?(W=3+Tr(n,p,7),p+=3):v==18&&(W=11+Tr(n,p,127),p+=7);W--;)P[D++]=Y}}var ee=P.subarray(0,M),X=P.subarray(M);_=dx(ee),g=dx(X),d=Kl(ee,_,1),f=Kl(X,g,1)}else wr(1);else{var v=RF(p)+4,b=n[v-4]|n[v-3]<<8,I=v+b;if(I>r){c&&wr(0);break}l&&x(h+b),t.set(n.subarray(v,Math.min(I,v+t.length-h)),h),e.b=h+=b,e.p=p=I*8,e.f=u;continue}if(p>o){c&&wr(0);break}}l&&x(h+131072);for(var oe=(1<<_)-1,he=(1<<g)-1,we=p;;we=p){var Y=d[fx(n,p)&oe],Ve=Y>>4;if(p+=Y&15,p>o){c&&wr(0);break}if(Y||wr(2),Ve<256)t[h++]=Ve;else if(Ve==256){we=p,d=null;break}else{var te=Ve-254;if(Ve>264){var D=Ve-257,xe=FE[D];te=Tr(n,p,(1<<xe)-1)+zE[D],p+=xe}var Me=f[fx(n,p)&he],qe=Me>>4;Me||wr(3),p+=Me&15;var X=EF[qe];if(qe>3){var xe=UE[qe];X+=fx(n,p)&(1<<xe)-1,p+=xe}if(p>o){c&&wr(0);break}l&&x(h+131072);var fe=h+te;if(h<X){var je=s-X,tn=Math.min(X,fe);for(je+h<0&&wr(3);h<tn;++h)t[h]=i[je+h]}for(;h<fe;++h)t[h]=t[h-X]}}e.l=d,e.p=we,e.b=h,e.f=u,d&&(u=1,e.m=_,e.d=f,e.n=g)}while(!u&&(l||h<t.length));return h!=t.length&&a?CF(t,0,h):t.subarray(0,h)};var DF=new rr(0);var OF=function(n,e){return((n[0]&15)!=8||n[0]>>4>7||(n[0]<<8|n[1])%31)&&wr(6,"invalid zlib data"),(n[1]>>5&1)==+!e&&wr(6,"invalid zlib data: "+(n[1]&32?"need":"unexpected")+" dictionary"),(n[1]>>3&4)+2};function VE(n,e){return LF(n.subarray(OF(n,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}var NF=typeof TextDecoder<"u"&&new TextDecoder,FF=0;try{NF.decode(DF,{stream:!0}),FF=1}catch{}function $E(n,e,t){let i=t.length-n-1;if(e>=t[i])return i-1;if(e<=t[n])return n;let r=n,s=i,o=Math.floor((r+s)/2);for(;e<t[o]||e>=t[o+1];)e<t[o]?s=o:r=o,o=Math.floor((r+s)/2);return o}function UF(n,e,t,i){let r=[],s=[],o=[];r[0]=1;for(let a=1;a<=t;++a){s[a]=e-i[n+1-a],o[a]=i[n+a]-e;let c=0;for(let l=0;l<a;++l){let u=o[l+1],p=s[a-l],h=r[l]/(u+p);r[l]=c+u*h,c=p*h}r[a]=c}return r}function WE(n,e,t,i){let r=$E(n,i,e),s=UF(r,i,n,e),o=new xt(0,0,0,0);for(let a=0;a<=n;++a){let c=t[r-n+a],l=s[a],u=c.w*l;o.x+=c.x*u,o.y+=c.y*u,o.z+=c.z*u,o.w+=c.w*l}return o}function kF(n,e,t,i,r){let s=[];for(let p=0;p<=t;++p)s[p]=0;let o=[];for(let p=0;p<=i;++p)o[p]=s.slice(0);let a=[];for(let p=0;p<=t;++p)a[p]=s.slice(0);a[0][0]=1;let c=s.slice(0),l=s.slice(0);for(let p=1;p<=t;++p){c[p]=e-r[n+1-p],l[p]=r[n+p]-e;let h=0;for(let d=0;d<p;++d){let f=l[d+1],_=c[p-d];a[p][d]=f+_;let g=a[d][p-1]/a[p][d];a[d][p]=h+f*g,h=_*g}a[p][p]=h}for(let p=0;p<=t;++p)o[0][p]=a[p][t];for(let p=0;p<=t;++p){let h=0,d=1,f=[];for(let _=0;_<=t;++_)f[_]=s.slice(0);f[0][0]=1;for(let _=1;_<=i;++_){let g=0,x=p-_,T=t-_;p>=_&&(f[d][0]=f[h][0]/a[T+1][x],g=f[d][0]*a[x][T]);let v=x>=-1?1:-x,b=p-1<=T?_-1:t-p;for(let M=v;M<=b;++M)f[d][M]=(f[h][M]-f[h][M-1])/a[T+1][x+M],g+=f[d][M]*a[x+M][T];p<=T&&(f[d][_]=-f[h][_-1]/a[T+1][p],g+=f[d][_]*a[p][T]),o[_][p]=g;let I=h;h=d,d=I}}let u=t;for(let p=1;p<=i;++p){for(let h=0;h<=t;++h)o[p][h]*=u;u*=t-p}return o}function BF(n,e,t,i,r){let s=r<n?r:n,o=[],a=$E(n,i,e),c=kF(a,i,n,s,e),l=[];for(let u=0;u<t.length;++u){let p=t[u].clone(),h=p.w;p.x*=h,p.y*=h,p.z*=h,l[u]=p}for(let u=0;u<=s;++u){let p=l[a-n].clone().multiplyScalar(c[u][0]);for(let h=1;h<=n;++h)p.add(l[a-n+h].clone().multiplyScalar(c[u][h]));o[u]=p}for(let u=s+1;u<=r;++u)o[u]=new xt(0,0,0,0);return o}function zF(n,e){let t=1;for(let r=2;r<=n;++r)t*=r;let i=1;for(let r=2;r<=e;++r)i*=r;for(let r=2;r<=n-e;++r)i*=r;return t/i}function GF(n){let e=n.length,t=[],i=[];for(let s=0;s<e;++s){let o=n[s];t[s]=new O(o.x,o.y,o.z),i[s]=o.w}let r=[];for(let s=0;s<e;++s){let o=t[s].clone();for(let a=1;a<=s;++a)o.sub(r[s-a].clone().multiplyScalar(zF(s,a)*i[a]));r[s]=o.divideScalar(i[0])}return r}function qE(n,e,t,i,r){let s=BF(n,e,t,i,r);return GF(s)}var Ld=class extends ml{constructor(e,t,i,r,s){super();let o=t?t.length-1:0,a=i?i.length:0;this.degree=e,this.knots=t,this.controlPoints=[],this.startKnot=r||0,this.endKnot=s||o;for(let c=0;c<a;++c){let l=i[c];this.controlPoints[c]=new xt(l.x,l.y,l.z,l.w)}}getPoint(e,t=new O){let i=t,r=this.knots[this.startKnot]+e*(this.knots[this.endKnot]-this.knots[this.startKnot]),s=WE(this.degree,this.knots,this.controlPoints,r);return s.w!==1&&s.divideScalar(s.w),i.set(s.x,s.y,s.z)}getTangent(e,t=new O){let i=t,r=this.knots[0]+e*(this.knots[this.knots.length-1]-this.knots[0]),s=qE(this.degree,this.knots,this.controlPoints,r,1);return i.copy(s[1]).normalize(),i}copy(e){return super.copy(e),this.degree=e.degree,this.knots=[...e.knots],this.controlPoints=e.controlPoints.map(t=>t.clone()),this.startKnot=e.startKnot,this.endKnot=e.endKnot,this}toJSON(){let e=super.toJSON();return e.degree=this.degree,e.knots=[...this.knots],e.controlPoints=this.controlPoints.map(t=>t.toArray()),e.startKnot=this.startKnot,e.endKnot=this.endKnot,e}fromJSON(e){return super.fromJSON(e),this.degree=e.degree,this.knots=[...e.knots],this.controlPoints=e.controlPoints.map(t=>new xt(t[0],t[1],t[2],t[3])),this.startKnot=e.startKnot,this.endKnot=e.endKnot,this}};var mt,Cn,qn,Od=class extends Fn{constructor(e){super(e),this.trimAnimationClips=!1}load(e,t,i,r){let s=this,o=s.path===""?br.extractUrlBase(e):s.path,a=new Ni(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(s.path),a.setResponseType("arraybuffer"),a.setRequestHeader(s.requestHeader),a.setWithCredentials(s.withCredentials),a.load(e,function(c){try{t(s.parse(c,o))}catch(l){r?r(l):console.error(l),s.manager.itemError(e)}},i,r)}parse(e,t){if(VF(e))mt=new Sx().parse(e);else{let r=KE(e);if(!$F(r))throw new Error("THREE.FBXLoader: Unknown format.");if(jE(r)<7e3)throw new Error("THREE.FBXLoader: FBX version not supported, FileVersion: "+jE(r));mt=new Mx().parse(r)}let i=new Uo(this.manager).setPath(this.resourcePath||t).setCrossOrigin(this.crossOrigin);return i.setPriority(this.priority),i.setCache(this.cache),new _x(i,this.manager,this.trimAnimationClips).parse(mt)}},_x=class{constructor(e,t,i){this.textureLoader=e,this.manager=t,this.trimAnimationClips=i}parse(){Cn=this.parseConnections();let e=this.parseImages(),t=this.parseTextures(e),i=this.parseMaterials(t),r=this.parseDeformers(),s=new vx().parse(r);return this.parseScene(r,s,i),qn}parseConnections(){let e=new Map;return"Connections"in mt&&mt.Connections.connections.forEach(function(i){let r=i[0],s=i[1],o=i[2];e.has(r)||e.set(r,{parents:[],children:[]});let a={ID:s,relationship:o};e.get(r).parents.push(a),e.has(s)||e.set(s,{parents:[],children:[]});let c={ID:r,relationship:o};e.get(s).children.push(c)}),e}parseImages(){let e={},t=new Map;if("Video"in mt.Objects){let i=mt.Objects.Video;for(let r in i){let s=i[r],o=parseInt(r);if(e[o]=s.RelativeFilename||s.Filename,"Content"in s){let a=s.Content instanceof ArrayBuffer&&s.Content.byteLength>0,c=typeof s.Content=="string"&&s.Content!=="";if(a||c){let l=this.parseImage(i[r]);t.set(s.RelativeFilename||s.Filename,l)}}}}for(let i in e){let r=e[i];t.has(r)?e[i]=t.get(r):e[i]=e[i].split("\\").pop()}return e}parseImage(e){let t=e.Content,i=e.RelativeFilename||e.Filename,r=i.slice(i.lastIndexOf(".")+1).toLowerCase(),s;switch(r){case"bmp":s="image/bmp";break;case"jpg":case"jpeg":s="image/jpeg";break;case"png":s="image/png";break;case"tif":s="image/tiff";break;case"tga":this.manager.getHandler(".tga")===null&&console.warn("FBXLoader: TGA loader not found, skipping ",i),s="image/tga";break;case"webp":s="image/webp";break;default:console.warn('FBXLoader: Image type "'+r+'" is not supported.');return}if(typeof t=="string")return"data:"+s+";base64,"+t;{let o=new Uint8Array(t);return URL.createObjectURL(new Blob([o],{type:s}))}}parseTextures(e){let t=new Map;if("Texture"in mt.Objects){let i=mt.Objects.Texture;for(let r in i){let s=this.parseTexture(i[r],e);t.set(parseInt(r),s)}}return t}parseTexture(e,t){let i=this.loadTexture(e,t);i.ID=e.id,i.name=e.attrName;let r=e.WrapModeU,s=e.WrapModeV,o=r!==void 0?r.value:0,a=s!==void 0?s.value:0;if(i.wrapS=o===0?gr:Mi,i.wrapT=a===0?gr:Mi,"Scaling"in e){let c=e.Scaling.value;i.repeat.x=c[0],i.repeat.y=c[1]}if("Translation"in e){let c=e.Translation.value;i.offset.x=c[0],i.offset.y=c[1]}return i}loadTexture(e,t){let i=e.FileName.split(".").pop().toLowerCase(),r=this.manager.getHandler(`.${i}`);r===null&&(r=this.textureLoader);let s=r.path;s||r.setPath(this.textureLoader.path);let o=Cn.get(e.id).children,a;if(o!==void 0&&o.length>0&&t[o[0].ID]!==void 0&&(a=t[o[0].ID],(a.indexOf("blob:")===0||a.indexOf("data:")===0)&&r.setPath(void 0)),a===void 0)return console.warn("FBXLoader: Undefined filename, creating placeholder texture."),new Nn;let c=r.load(a);return r.setPath(s),c}parseMaterials(e){let t=new Map;if("Material"in mt.Objects){let i=mt.Objects.Material;for(let r in i){let s=this.parseMaterial(i[r],e);s!==null&&t.set(parseInt(r),s)}}return t}parseMaterial(e,t){let i=e.id,r=e.attrName,s=e.ShadingModel;if(typeof s=="object"&&(s=s.value),!Cn.has(i))return null;let o=this.parseParameters(e,t,i),a;switch(s.toLowerCase()){case"phong":a=new Yr;break;case"lambert":a=new bl;break;default:console.warn('THREE.FBXLoader: unknown material type "%s". Defaulting to MeshPhongMaterial.',s),a=new Yr;break}return a.setValues(o),a.name=r,a}parseParameters(e,t,i){let r={};e.BumpFactor&&(r.bumpScale=e.BumpFactor.value),e.Diffuse?r.color=rt.colorSpaceToWorking(new De().fromArray(e.Diffuse.value),bt):e.DiffuseColor&&(e.DiffuseColor.type==="Color"||e.DiffuseColor.type==="ColorRGB")&&(r.color=rt.colorSpaceToWorking(new De().fromArray(e.DiffuseColor.value),bt)),e.DisplacementFactor&&(r.displacementScale=e.DisplacementFactor.value),e.Emissive?r.emissive=rt.colorSpaceToWorking(new De().fromArray(e.Emissive.value),bt):e.EmissiveColor&&(e.EmissiveColor.type==="Color"||e.EmissiveColor.type==="ColorRGB")&&(r.emissive=rt.colorSpaceToWorking(new De().fromArray(e.EmissiveColor.value),bt)),e.EmissiveFactor&&(r.emissiveIntensity=parseFloat(e.EmissiveFactor.value)),r.opacity=1-(e.TransparencyFactor?parseFloat(e.TransparencyFactor.value):0),(r.opacity===1||r.opacity===0)&&(r.opacity=e.Opacity?parseFloat(e.Opacity.value):null,r.opacity===null&&(r.opacity=1)),r.opacity<1&&(r.transparent=!0),e.ReflectionFactor&&(r.reflectivity=e.ReflectionFactor.value),e.Shininess&&(r.shininess=e.Shininess.value),e.Specular?r.specular=rt.colorSpaceToWorking(new De().fromArray(e.Specular.value),bt):e.SpecularColor&&e.SpecularColor.type==="Color"&&(r.specular=rt.colorSpaceToWorking(new De().fromArray(e.SpecularColor.value),bt));let s=this;return Cn.get(i).children.forEach(function(o){let a=o.relationship;switch(a){case"Bump":r.bumpMap=s.getTexture(t,o.ID);break;case"Maya|TEX_ao_map":r.aoMap=s.getTexture(t,o.ID);break;case"DiffuseColor":case"Maya|TEX_color_map":r.map=s.getTexture(t,o.ID),r.map!==void 0&&(r.map.colorSpace=bt);break;case"DisplacementColor":r.displacementMap=s.getTexture(t,o.ID);break;case"EmissiveColor":r.emissiveMap=s.getTexture(t,o.ID),r.emissiveMap!==void 0&&(r.emissiveMap.colorSpace=bt);break;case"NormalMap":case"Maya|TEX_normal_map":r.normalMap=s.getTexture(t,o.ID);break;case"ReflectionColor":r.envMap=s.getTexture(t,o.ID),r.envMap!==void 0&&(r.envMap.mapping=$o,r.envMap.colorSpace=bt);break;case"SpecularColor":r.specularMap=s.getTexture(t,o.ID),r.specularMap!==void 0&&(r.specularMap.colorSpace=bt);break;case"TransparentColor":case"TransparencyFactor":r.alphaMap=s.getTexture(t,o.ID),r.transparent=!0;break;default:console.warn("THREE.FBXLoader: %s map is not supported in three.js, skipping texture.",a);break}}),r}getTexture(e,t){return"LayeredTexture"in mt.Objects&&t in mt.Objects.LayeredTexture&&(console.warn("THREE.FBXLoader: layered textures are not supported in three.js. Discarding all but first layer."),t=Cn.get(t).children[0].ID),e.get(t)}parseDeformers(){let e={},t={};if("Deformer"in mt.Objects){let i=mt.Objects.Deformer;for(let r in i){let s=i[r],o=Cn.get(parseInt(r));if(s.attrType==="Skin"){let a=this.parseSkeleton(o,i);a.ID=r,o.parents.length>1&&console.warn("THREE.FBXLoader: skeleton attached to more than one geometry is not supported."),a.geometryID=o.parents[0].ID,e[r]=a}else if(s.attrType==="BlendShape"){let a={id:r};a.rawTargets=this.parseMorphTargets(o,i),a.id=r,o.parents.length>1&&console.warn("THREE.FBXLoader: morph target attached to more than one geometry is not supported."),t[r]=a}}}return{skeletons:e,morphTargets:t}}parseSkeleton(e,t){let i=[];return e.children.forEach(function(r){let s=t[r.ID];if(s.attrType!=="Cluster")return;let o={ID:r.ID,indices:[],weights:[],transformLink:new Oe().fromArray(s.TransformLink.a)};"Indexes"in s&&(o.indices=s.Indexes.a,o.weights=s.Weights.a),i.push(o)}),{rawBones:i,bones:[]}}parseMorphTargets(e,t){let i=[];for(let r=0;r<e.children.length;r++){let s=e.children[r],o=t[s.ID],a={name:o.attrName,initialWeight:o.DeformPercent,id:o.id,fullWeights:o.FullWeights.a};if(o.attrType!=="BlendShapeChannel")return;a.geoID=Cn.get(parseInt(s.ID)).children.filter(function(c){return c.relationship===void 0})[0].ID,i.push(a)}return i}parseScene(e,t,i){qn=new Jn;let r=this.parseModels(e.skeletons,t,i),s=mt.Objects.Model,o=this;r.forEach(function(p){let h=s[p.ID];o.setLookAtProperties(p,h),Cn.get(p.ID).parents.forEach(function(f){let _=r.get(f.ID);_!==void 0&&_.add(p)}),p.parent===null&&qn.add(p)}),this.addGlobalSceneSettings(),qn.traverse(function(p){if(p.userData.transformData){p.parent&&(p.userData.transformData.parentMatrix=p.parent.matrix,p.userData.transformData.parentMatrixWorld=p.parent.matrixWorld);let h=XE(p.userData.transformData);p.applyMatrix4(h),p.updateWorldMatrix()}});let a=this.parsePoseNodes(),c=new Set;for(let p in e.skeletons)e.skeletons[p].rawBones.forEach(function(h,d){let f=e.skeletons[p].bones[d];f&&c.add(f.ID)});let l=new Oe;qn.traverse(function(p){if(p.isBone&&p.ID!==void 0&&!c.has(p.ID)){let h=a[p.ID];h!==void 0&&(p.parent?(l.copy(p.parent.matrixWorld).invert(),l.multiply(h)):l.copy(h),l.decompose(p.position,p.quaternion,p.scale),p.updateMatrix(),p.matrixWorld.copy(h))}}),this.bindSkeleton(e.skeletons,t,r);let u=new bx(this.trimAnimationClips).parse();qn.children.length===1&&qn.children[0].isGroup&&(qn.children[0].animations=u,Object.assign(qn.children[0].userData,qn.userData),qn=qn.children[0]),qn.animations=u,"GlobalSettings"in mt&&"UpAxis"in mt.GlobalSettings&&mt.GlobalSettings.UpAxis.value===2&&(console.warn("THREE.FBXLoader: You are loading an asset with a Z-UP coordinate system. The loader just rotates the asset to transform it into Y-UP. The vertex data are not converted."),qn.rotation.set(-Math.PI/2,0,0))}parseModels(e,t,i){let r=new Map,s=mt.Objects.Model;for(let o in s){let a=parseInt(o),c=s[o],l=Cn.get(a),u=this.buildSkeleton(l,e,a,c.attrName);if(!u){switch(c.attrType){case"Camera":u=this.createCamera(l);break;case"Light":u=this.createLight(l);break;case"Mesh":u=this.createMesh(l,t,i);break;case"NurbsCurve":u=this.createCurve(l,t);break;case"LimbNode":case"Root":u=new Ss;break;default:u=new Jn;break}u.name=c.attrName?kt.sanitizeNodeName(c.attrName):"",u.userData.originalName=c.attrName,u.ID=a}this.getTransformData(u,c),r.set(a,u)}return r}buildSkeleton(e,t,i,r){let s=null;return e.parents.forEach(function(o){for(let a in t){let c=t[a];c.rawBones.forEach(function(l,u){if(l.ID===o.ID){let p=s;s=new Ss,s.matrixWorld.copy(l.transformLink),s.name=r?kt.sanitizeNodeName(r):"",s.userData.originalName=r,s.ID=i,c.bones[u]=s,p!==null&&s.add(p)}})}}),s}createCamera(e){let t,i;if(e.children.forEach(function(r){let s=mt.Objects.NodeAttribute[r.ID];s!==void 0&&(i=s)}),i===void 0)t=new zt;else{let r=0;i.CameraProjectionType!==void 0&&i.CameraProjectionType.value===1&&(r=1);let s=1;i.NearPlane!==void 0&&(s=i.NearPlane.value/1e3);let o=1e3;i.FarPlane!==void 0&&(o=i.FarPlane.value/1e3);let a=window.innerWidth,c=window.innerHeight;i.AspectWidth!==void 0&&i.AspectHeight!==void 0&&(a=i.AspectWidth.value,c=i.AspectHeight.value);let l=a/c,u=45;i.FieldOfView!==void 0&&(u=i.FieldOfView.value);let p=i.FocalLength?i.FocalLength.value:null;switch(r){case 0:t=new In(u,l,s,o),p!==null&&t.setFocalLength(p);break;case 1:console.warn("THREE.FBXLoader: Orthographic cameras not supported yet."),t=new zt;break;default:console.warn("THREE.FBXLoader: Unknown camera type "+r+"."),t=new zt;break}}return t}createLight(e){let t,i;if(e.children.forEach(function(r){let s=mt.Objects.NodeAttribute[r.ID];s!==void 0&&(i=s)}),i===void 0)t=new zt;else{let r;i.LightType===void 0?r=0:r=i.LightType.value;let s=16777215;i.Color!==void 0&&(s=rt.colorSpaceToWorking(new De().fromArray(i.Color.value),bt));let o=i.Intensity===void 0?1:i.Intensity.value/100;i.CastLightOnObject!==void 0&&i.CastLightOnObject.value===0&&(o=0);let a=0;i.FarAttenuationEnd!==void 0&&(i.EnableFarAttenuation!==void 0&&i.EnableFarAttenuation.value===0?a=0:a=i.FarAttenuationEnd.value);let c=1;switch(r){case 0:t=new io(s,o,a,c);break;case 1:t=new Ps(s,o);break;case 2:let l=Math.PI/3,u=0;i.OuterAngle!==void 0?(l=Tn.degToRad(i.OuterAngle.value),i.InnerAngle!==void 0&&(u=1-i.InnerAngle.value/i.OuterAngle.value,u=Math.max(0,u))):i.InnerAngle!==void 0&&(l=Tn.degToRad(i.InnerAngle.value)),t=new ko(s,o,a,l,u,c);break;default:console.warn("THREE.FBXLoader: Unknown light type "+i.LightType.value+", defaulting to a PointLight."),t=new io(s,o);break}i.CastShadows!==void 0&&i.CastShadows.value===1&&(t.castShadow=!0)}return t}createMesh(e,t,i){let r,s=null,o=null,a=[];if(e.children.forEach(function(c){t.has(c.ID)&&(s=t.get(c.ID)),i.has(c.ID)&&a.push(i.get(c.ID))}),a.length>1?o=a:a.length>0?o=a[0]:(o=new Yr({name:Fn.DEFAULT_MATERIAL_NAME,color:13421772}),a.push(o)),"color"in s.attributes&&a.forEach(function(c){c.vertexColors=!0}),s.groups.length>0){let c=!1;for(let l=0,u=s.groups.length;l<u;l++){let p=s.groups[l];(p.materialIndex<0||p.materialIndex>=a.length)&&(p.materialIndex=a.length,c=!0)}if(c){let l=new Yr;a.push(l)}}return s.FBX_Deformer?(r=new Lo(s,o),r.normalizeSkinWeights()):r=new ge(s,o),r}createCurve(e,t){let i=e.children.reduce(function(s,o){return t.has(o.ID)&&(s=t.get(o.ID)),s},null),r=new di({name:Fn.DEFAULT_MATERIAL_NAME,color:3342591,linewidth:1});return new ei(i,r)}getTransformData(e,t){let i={};"InheritType"in t&&(i.inheritType=parseInt(t.InheritType.value)),"RotationOrder"in t?i.eulerOrder=Zl(t.RotationOrder.value):i.eulerOrder=Zl(0),"Lcl_Translation"in t&&(i.translation=t.Lcl_Translation.value),"PreRotation"in t&&(i.preRotation=t.PreRotation.value),"Lcl_Rotation"in t&&(i.rotation=t.Lcl_Rotation.value),"PostRotation"in t&&(i.postRotation=t.PostRotation.value),"Lcl_Scaling"in t&&(i.scale=t.Lcl_Scaling.value),"ScalingOffset"in t&&(i.scalingOffset=t.ScalingOffset.value),"ScalingPivot"in t&&(i.scalingPivot=t.ScalingPivot.value),"RotationOffset"in t&&(i.rotationOffset=t.RotationOffset.value),"RotationPivot"in t&&(i.rotationPivot=t.RotationPivot.value),e.userData.transformData=i}setLookAtProperties(e,t){"LookAtProperty"in t&&Cn.get(e.ID).children.forEach(function(r){if(r.relationship==="LookAtProperty"){let s=mt.Objects.Model[r.ID];if("Lcl_Translation"in s){let o=s.Lcl_Translation.value;e.target!==void 0?(e.target.position.fromArray(o),qn.add(e.target)):e.lookAt(new O().fromArray(o))}}})}bindSkeleton(e,t,i){for(let r in e){let s=e[r],o=[];for(let c=0,l=s.bones.length;c<l;c++){let u=new Oe;s.bones[c]&&s.rawBones[c]&&u.copy(s.rawBones[c].transformLink).invert(),o.push(u)}Cn.get(parseInt(s.ID)).parents.forEach(function(c){if(t.has(c.ID)){let l=c.ID;Cn.get(l).parents.forEach(function(p){if(i.has(p.ID)){let h=i.get(p.ID);h.updateMatrixWorld(!0),h.bind(new Do(s.bones,o),h.matrixWorld)}})}})}}parsePoseNodes(){let e={};if("Pose"in mt.Objects){let t=mt.Objects.Pose;for(let i in t)if(t[i].attrType==="BindPose"&&t[i].NbPoseNodes>0){let r=t[i].PoseNode;Array.isArray(r)?r.forEach(function(s){e[s.Node]=new Oe().fromArray(s.Matrix.a)}):e[r.Node]=new Oe().fromArray(r.Matrix.a)}}return e}addGlobalSceneSettings(){if("GlobalSettings"in mt){if("AmbientColor"in mt.GlobalSettings){let e=mt.GlobalSettings.AmbientColor.value,t=e[0],i=e[1],r=e[2];if(t!==0||i!==0||r!==0){let s=new De().setRGB(t,i,r,bt);qn.add(new wl(s,1))}}"UnitScaleFactor"in mt.GlobalSettings&&(qn.userData.unitScaleFactor=mt.GlobalSettings.UnitScaleFactor.value)}}},vx=class{constructor(){this.negativeMaterialIndices=!1}parse(e){let t=new Map;if("Geometry"in mt.Objects){let i=mt.Objects.Geometry;for(let r in i){let s=Cn.get(parseInt(r)),o=this.parseGeometry(s,i[r],e);t.set(parseInt(r),o)}}return this.negativeMaterialIndices===!0&&console.warn("THREE.FBXLoader: The FBX file contains invalid (negative) material indices. The asset might not render as expected."),t}parseGeometry(e,t,i){switch(t.attrType){case"Mesh":return this.parseMeshGeometry(e,t,i);case"NurbsCurve":return this.parseNurbsGeometry(t)}}parseMeshGeometry(e,t,i){let r=i.skeletons,s=[],o=e.parents.map(function(p){return mt.Objects.Model[p.ID]});if(o.length===0)return;let a=e.children.reduce(function(p,h){return r[h.ID]!==void 0&&(p=r[h.ID]),p},null);e.children.forEach(function(p){i.morphTargets[p.ID]!==void 0&&s.push(i.morphTargets[p.ID])});let c=o[0],l={};"RotationOrder"in c&&(l.eulerOrder=Zl(c.RotationOrder.value)),"InheritType"in c&&(l.inheritType=parseInt(c.InheritType.value)),"GeometricTranslation"in c&&(l.translation=c.GeometricTranslation.value),"GeometricRotation"in c&&(l.rotation=c.GeometricRotation.value),"GeometricScaling"in c&&(l.scale=c.GeometricScaling.value);let u=XE(l);return this.genGeometry(t,a,s,u)}genGeometry(e,t,i,r){let s=new Ot;e.attrName&&(s.name=e.attrName);let o=this.parseGeoNode(e,t),a=this.genBuffers(o),c=new Qe(a.vertex,3);if(c.applyMatrix4(r),s.setAttribute("position",c),a.colors.length>0&&s.setAttribute("color",new Qe(a.colors,3)),t&&(s.setAttribute("skinIndex",new qr(a.weightsIndices,4)),s.setAttribute("skinWeight",new Qe(a.vertexWeights,4)),s.FBX_Deformer=t),a.normal.length>0){let l=new st().getNormalMatrix(r),u=new Qe(a.normal,3);u.applyNormalMatrix(l),s.setAttribute("normal",u)}if(a.uvs.forEach(function(l,u){let p=u===0?"uv":`uv${u}`;s.setAttribute(p,new Qe(a.uvs[u],2))}),o.material&&o.material.mappingType!=="AllSame"){let l=a.materialIndex[0],u=0;if(a.materialIndex.forEach(function(p,h){p!==l&&(s.addGroup(u,h-u,l),l=p,u=h)}),s.groups.length>0){let p=s.groups[s.groups.length-1],h=p.start+p.count;h!==a.materialIndex.length&&s.addGroup(h,a.materialIndex.length-h,l)}s.groups.length===0&&s.addGroup(0,a.materialIndex.length,a.materialIndex[0])}return this.addMorphTargets(s,e,i,r),s}parseGeoNode(e,t){let i={};if(i.vertexPositions=e.Vertices!==void 0?e.Vertices.a:[],i.vertexIndices=e.PolygonVertexIndex!==void 0?e.PolygonVertexIndex.a:[],e.LayerElementColor&&e.LayerElementColor[0].Colors&&(i.color=this.parseVertexColors(e.LayerElementColor[0])),e.LayerElementMaterial&&(i.material=this.parseMaterialIndices(e.LayerElementMaterial[0])),e.LayerElementNormal&&(i.normal=this.parseNormals(e.LayerElementNormal[0])),e.LayerElementUV){i.uv=[];let r=0;for(;e.LayerElementUV[r];)e.LayerElementUV[r].UV&&i.uv.push(this.parseUVs(e.LayerElementUV[r])),r++}return i.weightTable={},t!==null&&(i.skeleton=t,t.rawBones.forEach(function(r,s){r.indices.forEach(function(o,a){i.weightTable[o]===void 0&&(i.weightTable[o]=[]),i.weightTable[o].push({id:s,weight:r.weights[a]})})})),i}genBuffers(e){let t={vertex:[],normal:[],colors:[],uvs:[],materialIndex:[],vertexWeights:[],weightsIndices:[]},i=0,r=0,s=!1,o=[],a=[],c=[],l=[],u=[],p=[],h=this;return e.vertexIndices.forEach(function(d,f){let _,g=!1;d<0&&(d=d^-1,g=!0);let x=[],T=[];if(o.push(d*3,d*3+1,d*3+2),e.color){let v=Dd(f,i,d,e.color);c.push(v[0],v[1],v[2])}if(e.skeleton){if(e.weightTable[d]!==void 0&&e.weightTable[d].forEach(function(v){T.push(v.weight),x.push(v.id)}),T.length>4){s||(console.warn("THREE.FBXLoader: Vertex has more than 4 skinning weights assigned to vertex. Deleting additional weights."),s=!0);let v=[0,0,0,0],b=[0,0,0,0];T.forEach(function(I,M){let m=I,S=x[M];b.forEach(function(P,C,D){if(m>P){D[C]=m,m=P;let U=v[C];v[C]=S,S=U}})}),x=v,T=b}for(;T.length<4;)T.push(0),x.push(0);for(let v=0;v<4;++v)u.push(T[v]),p.push(x[v])}if(e.normal){let v=Dd(f,i,d,e.normal);a.push(v[0],v[1],v[2])}e.material&&e.material.mappingType!=="AllSame"&&(_=Dd(f,i,d,e.material)[0],_<0&&(h.negativeMaterialIndices=!0,_=0)),e.uv&&e.uv.forEach(function(v,b){let I=Dd(f,i,d,v);l[b]===void 0&&(l[b]=[]),l[b].push(I[0]),l[b].push(I[1])}),r++,g&&(h.genFace(t,e,o,_,a,c,l,u,p,r),i++,r=0,o=[],a=[],c=[],l=[],u=[],p=[])}),t}getNormalNewell(e){let t=new O(0,0,0);for(let i=0;i<e.length;i++){let r=e[i],s=e[(i+1)%e.length];t.x+=(r.y-s.y)*(r.z+s.z),t.y+=(r.z-s.z)*(r.x+s.x),t.z+=(r.x-s.x)*(r.y+s.y)}return t.normalize(),t}getNormalTangentAndBitangent(e){let t=this.getNormalNewell(e),r=(Math.abs(t.z)>.5?new O(0,1,0):new O(0,0,1)).cross(t).normalize(),s=t.clone().cross(r).normalize();return{normal:t,tangent:r,bitangent:s}}flattenVertex(e,t,i){return new ze(e.dot(t),e.dot(i))}genFace(e,t,i,r,s,o,a,c,l,u){let p;if(u>3){let h=[],d=t.baseVertexPositions||t.vertexPositions;for(let x=0;x<i.length;x+=3)h.push(new O(d[i[x]],d[i[x+1]],d[i[x+2]]));let{tangent:f,bitangent:_}=this.getNormalTangentAndBitangent(h),g=[];for(let x of h)g.push(this.flattenVertex(x,f,_));p=_l.triangulateShape(g,[])}else p=[[0,1,2]];for(let[h,d,f]of p)e.vertex.push(t.vertexPositions[i[h*3]]),e.vertex.push(t.vertexPositions[i[h*3+1]]),e.vertex.push(t.vertexPositions[i[h*3+2]]),e.vertex.push(t.vertexPositions[i[d*3]]),e.vertex.push(t.vertexPositions[i[d*3+1]]),e.vertex.push(t.vertexPositions[i[d*3+2]]),e.vertex.push(t.vertexPositions[i[f*3]]),e.vertex.push(t.vertexPositions[i[f*3+1]]),e.vertex.push(t.vertexPositions[i[f*3+2]]),t.skeleton&&(e.vertexWeights.push(c[h*4]),e.vertexWeights.push(c[h*4+1]),e.vertexWeights.push(c[h*4+2]),e.vertexWeights.push(c[h*4+3]),e.vertexWeights.push(c[d*4]),e.vertexWeights.push(c[d*4+1]),e.vertexWeights.push(c[d*4+2]),e.vertexWeights.push(c[d*4+3]),e.vertexWeights.push(c[f*4]),e.vertexWeights.push(c[f*4+1]),e.vertexWeights.push(c[f*4+2]),e.vertexWeights.push(c[f*4+3]),e.weightsIndices.push(l[h*4]),e.weightsIndices.push(l[h*4+1]),e.weightsIndices.push(l[h*4+2]),e.weightsIndices.push(l[h*4+3]),e.weightsIndices.push(l[d*4]),e.weightsIndices.push(l[d*4+1]),e.weightsIndices.push(l[d*4+2]),e.weightsIndices.push(l[d*4+3]),e.weightsIndices.push(l[f*4]),e.weightsIndices.push(l[f*4+1]),e.weightsIndices.push(l[f*4+2]),e.weightsIndices.push(l[f*4+3])),t.color&&(e.colors.push(o[h*3]),e.colors.push(o[h*3+1]),e.colors.push(o[h*3+2]),e.colors.push(o[d*3]),e.colors.push(o[d*3+1]),e.colors.push(o[d*3+2]),e.colors.push(o[f*3]),e.colors.push(o[f*3+1]),e.colors.push(o[f*3+2])),t.material&&t.material.mappingType!=="AllSame"&&(e.materialIndex.push(r),e.materialIndex.push(r),e.materialIndex.push(r)),t.normal&&(e.normal.push(s[h*3]),e.normal.push(s[h*3+1]),e.normal.push(s[h*3+2]),e.normal.push(s[d*3]),e.normal.push(s[d*3+1]),e.normal.push(s[d*3+2]),e.normal.push(s[f*3]),e.normal.push(s[f*3+1]),e.normal.push(s[f*3+2])),t.uv&&t.uv.forEach(function(_,g){e.uvs[g]===void 0&&(e.uvs[g]=[]),e.uvs[g].push(a[g][h*2]),e.uvs[g].push(a[g][h*2+1]),e.uvs[g].push(a[g][d*2]),e.uvs[g].push(a[g][d*2+1]),e.uvs[g].push(a[g][f*2]),e.uvs[g].push(a[g][f*2+1])})}addMorphTargets(e,t,i,r){if(i.length===0)return;e.morphTargetsRelative=!0,e.morphAttributes.position=[];let s=r.clone().setPosition(0,0,0),o=this;i.forEach(function(a){a.rawTargets.forEach(function(c){let l=mt.Objects.Geometry[c.geoID];l!==void 0&&o.genMorphGeometry(e,t,l,s,c.name)})})}genMorphGeometry(e,t,i,r,s){let o=t.Vertices!==void 0?t.Vertices.a:[],a=t.PolygonVertexIndex!==void 0?t.PolygonVertexIndex.a:[],c=i.Vertices!==void 0?i.Vertices.a:[],l=i.Indexes!==void 0?i.Indexes.a:[],u=e.attributes.position.count*3,p=new Float32Array(u);for(let _=0;_<l.length;_++){let g=l[_]*3;p[g]=c[_*3],p[g+1]=c[_*3+1],p[g+2]=c[_*3+2]}let h={vertexIndices:a,vertexPositions:p,baseVertexPositions:o},d=this.genBuffers(h),f=new Qe(d.vertex,3);f.name=s||i.attrName,f.applyMatrix4(r),e.morphAttributes.position.push(f)}parseNormals(e){let t=e.MappingInformationType,i=e.ReferenceInformationType,r=e.Normals.a,s=[];return i==="IndexToDirect"&&("NormalIndex"in e?s=e.NormalIndex.a:"NormalsIndex"in e&&(s=e.NormalsIndex.a)),{dataSize:3,buffer:r,indices:s,mappingType:t,referenceType:i}}parseUVs(e){let t=e.MappingInformationType,i=e.ReferenceInformationType,r=e.UV.a,s=[];return i==="IndexToDirect"&&(s=e.UVIndex.a),{dataSize:2,buffer:r,indices:s,mappingType:t,referenceType:i}}parseVertexColors(e){let t=e.MappingInformationType,i=e.ReferenceInformationType,r=e.Colors.a,s=[];i==="IndexToDirect"&&(s=e.ColorIndex.a);for(let o=0,a=new De;o<r.length;o+=4)a.fromArray(r,o),rt.colorSpaceToWorking(a,bt),a.toArray(r,o);return{dataSize:4,buffer:r,indices:s,mappingType:t,referenceType:i}}parseMaterialIndices(e){let t=e.MappingInformationType,i=e.ReferenceInformationType;if(t==="NoMappingInformation")return{dataSize:1,buffer:[0],indices:[0],mappingType:"AllSame",referenceType:i};let r=e.Materials.a,s=[];for(let o=0;o<r.length;++o)s.push(o);return{dataSize:1,buffer:r,indices:s,mappingType:t,referenceType:i}}parseNurbsGeometry(e){let t=parseInt(e.Order);if(isNaN(t))return console.error("THREE.FBXLoader: Invalid Order %s given for geometry ID: %s",e.Order,e.id),new Ot;let i=t-1,r=e.KnotVector.a,s=[],o=e.Points.a;for(let p=0,h=o.length;p<h;p+=4)s.push(new xt().fromArray(o,p));let a,c;if(e.Form==="Closed")s.push(s[0]);else if(e.Form==="Periodic"){a=i,c=r.length-1-a;for(let p=0;p<i;++p)s.push(s[p])}let u=new Ld(i,r,s,a,c).getPoints(s.length*12);return new Ot().setFromPoints(u)}},bx=class{constructor(e){this.trimAnimationClips=e}parse(){let e=[],t=this.parseClips();if(t!==void 0)for(let i in t){let r=t[i],s=this.addClip(r);e.push(s)}return e}parseClips(){if(mt.Objects.AnimationCurve===void 0)return;let e=this.parseAnimationCurveNodes();this.parseAnimationCurves(e);let t=this.parseAnimationLayers(e);return this.parseAnimStacks(t)}parseAnimationCurveNodes(){let e=mt.Objects.AnimationCurveNode,t=new Map;for(let i in e){let r=e[i];if(r.attrName.match(/S|R|T|DeformPercent/)!==null){let s={id:r.id,attr:r.attrName,curves:{}};t.set(s.id,s)}}return t}parseAnimationCurves(e){let t=mt.Objects.AnimationCurve;for(let i in t){let r={id:t[i].id,times:t[i].KeyTime.a.map(gx),values:t[i].KeyValueFloat.a},s=Cn.get(r.id);if(s!==void 0){let o=s.parents[0].ID,a=s.parents[0].relationship;if(!e.has(o))continue;a.match(/X/)?e.get(o).curves.x=r:a.match(/Y/)?e.get(o).curves.y=r:a.match(/Z/)?e.get(o).curves.z=r:a.match(/DeformPercent/)&&(e.get(o).curves.morph=r)}}}parseAnimationLayers(e){let t=mt.Objects.AnimationLayer,i=new Map;for(let r in t){let s=[],o=Cn.get(parseInt(r));o!==void 0&&(o.children.forEach(function(c,l){if(e.has(c.ID)){let u=e.get(c.ID);if(u.curves.x!==void 0||u.curves.y!==void 0||u.curves.z!==void 0){if(s[l]===void 0){let p=Cn.get(c.ID).parents.filter(function(d){return d.relationship!==void 0});if(p.length===0)return;let h=p[0].ID;if(h!==void 0){let d=mt.Objects.Model[h.toString()];if(d===void 0){console.warn("THREE.FBXLoader: Encountered a unused curve.",c);return}let f={modelName:d.attrName?kt.sanitizeNodeName(d.attrName):"",ID:d.id,initialPosition:[0,0,0],initialRotation:[0,0,0],initialScale:[1,1,1]};qn.traverse(function(_){_.ID===d.id&&(f.transform=_.matrix,_.userData.transformData&&(f.eulerOrder=_.userData.transformData.eulerOrder,_.userData.transformData.rotation&&(f.initialRotation=_.userData.transformData.rotation)))}),f.transform||(f.transform=new Oe),"PreRotation"in d&&(f.preRotation=d.PreRotation.value),"PostRotation"in d&&(f.postRotation=d.PostRotation.value),s[l]=f}}s[l]&&(s[l][u.attr]=u)}else if(u.curves.morph!==void 0){if(s[l]===void 0){let p=Cn.get(c.ID).parents.filter(function(T){return T.relationship!==void 0});if(p.length===0)return;let h=p[0].ID,d=Cn.get(h).parents[0].ID,f=Cn.get(d).parents[0].ID,_=Cn.get(f).parents[0].ID,g=mt.Objects.Model[_],x={modelName:g.attrName?kt.sanitizeNodeName(g.attrName):"",morphName:mt.Objects.Deformer[h].attrName};s[l]=x}s[l][u.attr]=u}}}),i.set(parseInt(r),s))}return i}parseAnimStacks(e){let t=mt.Objects.AnimationStack,i={};for(let r in t){let s=Cn.get(parseInt(r)).children;s.length>1&&console.warn("THREE.FBXLoader: Encountered an animation stack with multiple layers, this is currently not supported. Ignoring subsequent layers.");let o=e.get(s[0].ID),a=t[r];i[r]={name:a.attrName,layer:o,localStart:a.LocalStart!==void 0?gx(Number(a.LocalStart.value)):0,localStop:a.LocalStop!==void 0?gx(Number(a.LocalStop.value)):0}}return i}addClip(e){let t=[],i=this;return e.layer.forEach(function(r){t=t.concat(i.generateTracks(r))}),this.trimAnimationClips===!0&&e.localStop>e.localStart&&(t=this.trimTracks(t,e.localStart,e.localStop)),new Fo(e.name,-1,t)}trimTracks(e,t,i){let r=Math.fround(t),s=Math.fround(i),o=[];for(let a=0;a<e.length;a++){let c=e[a],l=c.getValueSize(),u=[],p=[];for(let h=0;h<c.times.length;h++){let d=c.times[h];if(!(d<r||d>s)){u.push(d-r);for(let f=0;f<l;f++)p.push(c.values[h*l+f])}}u.length!==0&&(c.times=new Float32Array(u),c.values=new Float32Array(p),o.push(c))}return o}generateTracks(e){let t=[],i=new O,r=new O;if(e.transform&&e.transform.decompose(i,new Pt,r),i=i.toArray(),r=r.toArray(),e.T!==void 0&&Object.keys(e.T.curves).length>0){let s=this.generateVectorTrack(e.modelName,e.T.curves,i,"position");s!==void 0&&t.push(s)}if(e.R!==void 0&&Object.keys(e.R.curves).length>0){let s=this.generateRotationTrack(e.modelName,e.R.curves,e.preRotation,e.postRotation,e.eulerOrder,e.initialRotation);s!==void 0&&t.push(s)}if(e.S!==void 0&&Object.keys(e.S.curves).length>0){let s=this.generateVectorTrack(e.modelName,e.S.curves,r,"scale");s!==void 0&&t.push(s)}if(e.DeformPercent!==void 0){let s=this.generateMorphTrack(e);s!==void 0&&t.push(s)}return t}generateVectorTrack(e,t,i,r){let s=this.getTimesForAllAxes(t),o=this.getKeyframeTrackValues(s,t,i);return new Jr(e+"."+r,s,o)}generateRotationTrack(e,t,i,r,s,o){let a,c;if(t.x!==void 0||t.y!==void 0||t.z!==void 0){let d=this.getTimesForAllAxes(t);if(d.length>0){let f=o||[0,0,0],_=this.synchronizeCurve(t.x,d,f[0]),g=this.synchronizeCurve(t.y,d,f[1]),x=this.synchronizeCurve(t.z,d,f[2]),T=this.interpolateRotations(_,g,x,s);a=T[0],c=T[1]}}let l=Zl(0);i!==void 0&&(i=i.map(Tn.degToRad),i.push(l),i=new Rn().fromArray(i),i=new Pt().setFromEuler(i)),r!==void 0&&(r=r.map(Tn.degToRad),r.push(l),r=new Rn().fromArray(r),r=new Pt().setFromEuler(r).invert());let u=new Pt,p=new Rn,h=[];if(!(!c||!a)){for(let d=0;d<c.length;d+=3)p.set(c[d],c[d+1],c[d+2],s),u.setFromEuler(p),i!==void 0&&u.premultiply(i),r!==void 0&&u.multiply(r),d>2&&new Pt().fromArray(h,(d-3)/3*4).dot(u)<0&&u.set(-u.x,-u.y,-u.z,-u.w),u.toArray(h,d/3*4);return new vr(e+".quaternion",a,h)}}generateMorphTrack(e){let t=e.DeformPercent.curves.morph,i=t.values.map(function(s){return s/100}),r=qn.getObjectByName(e.modelName).morphTargetDictionary[e.morphName];return new _r(e.modelName+".morphTargetInfluences["+r+"]",t.times,i)}getTimesForAllAxes(e){let t=[];if(e.x!==void 0&&(t=t.concat(e.x.times)),e.y!==void 0&&(t=t.concat(e.y.times)),e.z!==void 0&&(t=t.concat(e.z.times)),t=t.sort(function(i,r){return i-r}),t.length>1){let i=1,r=t[0];for(let s=1;s<t.length;s++){let o=t[s];o!==r&&(t[i]=o,r=o,i++)}t=t.slice(0,i)}return t}getKeyframeTrackValues(e,t,i){let r=i,s=[],o=-1,a=-1,c=-1;return e.forEach(function(l){if(t.x&&(o=t.x.times.indexOf(l)),t.y&&(a=t.y.times.indexOf(l)),t.z&&(c=t.z.times.indexOf(l)),o!==-1){let u=t.x.values[o];s.push(u),r[0]=u}else s.push(r[0]);if(a!==-1){let u=t.y.values[a];s.push(u),r[1]=u}else s.push(r[1]);if(c!==-1){let u=t.z.values[c];s.push(u),r[2]=u}else s.push(r[2])}),s}synchronizeCurve(e,t,i){if(e===void 0)return{times:t,values:t.map(()=>i)};if(e.times.length===t.length)return e;let r=[];for(let s=0;s<t.length;s++)r.push(this.sampleCurveValue(e,t[s],i));return{times:t,values:r}}sampleCurveValue(e,t,i){let r=e.times,s=e.values;if(t<=r[0])return s[0];if(t>=r[r.length-1])return s[s.length-1];for(let o=0;o<r.length-1;o++)if(t>=r[o]&&t<=r[o+1]){if(r[o]===t)return s[o];let a=(t-r[o])/(r[o+1]-r[o]);return s[o]*(1-a)+s[o+1]*a}return i}interpolateRotations(e,t,i,r){let s=[],o=[];s.push(e.times[0]),o.push(Tn.degToRad(e.values[0])),o.push(Tn.degToRad(t.values[0])),o.push(Tn.degToRad(i.values[0]));for(let a=1;a<e.values.length;a++){let c=[e.values[a-1],t.values[a-1],i.values[a-1]];if(isNaN(c[0])||isNaN(c[1])||isNaN(c[2]))continue;let l=c.map(Tn.degToRad),u=[e.values[a],t.values[a],i.values[a]];if(isNaN(u[0])||isNaN(u[1])||isNaN(u[2]))continue;let p=u.map(Tn.degToRad),h=[u[0]-c[0],u[1]-c[1],u[2]-c[2]],d=[Math.abs(h[0]),Math.abs(h[1]),Math.abs(h[2])];if(d[0]>=180||d[1]>=180||d[2]>=180){let _=Math.max(...d)/180,g=new Rn(...l,r),x=new Rn(...p,r),T=new Pt().setFromEuler(g),v=new Pt().setFromEuler(x);T.dot(v)<0&&v.set(-v.x,-v.y,-v.z,-v.w);let b=e.times[a-1],I=e.times[a]-b,M=new Pt,m=new Rn;for(let S=0;S<1;S+=1/_)M.copy(T.clone().slerp(v.clone(),S)),s.push(b+S*I),m.setFromQuaternion(M,r),o.push(m.x),o.push(m.y),o.push(m.z)}else s.push(e.times[a]),o.push(Tn.degToRad(e.values[a])),o.push(Tn.degToRad(t.values[a])),o.push(Tn.degToRad(i.values[a]))}return[s,o]}},Mx=class{getPrevNode(){return this.nodeStack[this.currentIndent-2]}getCurrentNode(){return this.nodeStack[this.currentIndent-1]}getCurrentProp(){return this.currentProp}pushStack(e){this.nodeStack.push(e),this.currentIndent+=1}popStack(){this.nodeStack.pop(),this.currentIndent-=1}setCurrentProp(e,t){this.currentProp=e,this.currentPropName=t}parse(e){this.currentIndent=0,this.allNodes=Object.create(null),this.nodeStack=[],this.currentProp=[],this.currentPropName="";let t=this,i=e.split(/[\r\n]+/);return i.forEach(function(r,s){let o=r.match(/^[\s\t]*;/),a=r.match(/^[\s\t]*$/);if(o||a)return;let c=r.match("^\\t{"+t.currentIndent+"}(\\w+):(.*){",""),l=r.match("^\\t{"+t.currentIndent+"}(\\w+):[\\s\\t\\r\\n](.*)"),u=r.match("^\\t{"+(t.currentIndent-1)+"}}");c?t.parseNodeBegin(r,c):l?t.parseNodeProperty(r,l,i[++s]):u?t.popStack():r.match(/^[^\s\t}]/)&&t.parseNodePropertyContinued(r)}),this.allNodes}parseNodeBegin(e,t){let i=t[1].trim().replace(/^"/,"").replace(/"$/,""),r=t[2].split(",").map(function(c){return c.trim().replace(/^"/,"").replace(/"$/,"")}),s=Object.create(null);s.name=i;let o=this.parseNodeAttr(r),a=this.getCurrentNode();this.currentIndent===0?this.allNodes[i]=s:i in a?(i==="PoseNode"?a.PoseNode.push(s):a[i].id!==void 0&&(a[i]=Object.create(null),a[i][a[i].id]=a[i]),o.id!==""&&(a[i][o.id]=s)):typeof o.id=="number"?(a[i]=Object.create(null),a[i][o.id]=s):i!=="Properties70"&&(i==="PoseNode"?a[i]=[s]:a[i]=s),typeof o.id=="number"&&(s.id=o.id),o.name!==""&&(s.attrName=o.name),o.type!==""&&(s.attrType=o.type),this.pushStack(s)}parseNodeAttr(e){let t=e[0];e[0]!==""&&(t=parseInt(e[0]),isNaN(t)&&(t=e[0]));let i="",r="";return e.length>1&&(i=e[1].replace(/^(\w+)::/,""),r=e[2]),{id:t,name:i,type:r}}parseNodeProperty(e,t,i){let r=t[1].replace(/^"/,"").replace(/"$/,"").trim(),s=t[2].replace(/^"/,"").replace(/"$/,"").trim();r==="Content"&&s===","&&(s=i.replace(/"/g,"").replace(/,$/,"").trim());let o=this.getCurrentNode();if(o.name==="Properties70"){this.parseNodeSpecialProperty(e,r,s);return}if(r==="C"){let c=s.split(",").slice(1),l=parseInt(c[0]),u=parseInt(c[1]),p=s.split(",").slice(3);p=p.map(function(h){return h.trim().replace(/^"/,"")}),r="connections",s=[l,u],qF(s,p),o[r]===void 0&&(o[r]=[])}r==="Node"&&(o.id=s),r in o&&Array.isArray(o[r])?o[r].push(s):r!=="a"?o[r]=s:o.a=s,this.setCurrentProp(o,r),r==="a"&&s.slice(-1)!==","&&(o.a=yx(s))}parseNodePropertyContinued(e){let t=this.getCurrentNode();t.a+=e,e.slice(-1)!==","&&(t.a=yx(t.a))}parseNodeSpecialProperty(e,t,i){let r=i.split('",').map(function(u){return u.trim().replace(/^\"/,"").replace(/\s/,"_")}),s=r[0],o=r[1],a=r[2],c=r[3],l=r[4];switch(o){case"int":case"enum":case"bool":case"ULongLong":case"double":case"Number":case"FieldOfView":l=parseFloat(l);break;case"Color":case"ColorRGB":case"Vector3D":case"Lcl_Translation":case"Lcl_Rotation":case"Lcl_Scaling":l=yx(l);break}this.getPrevNode()[s]={type:o,type2:a,flag:c,value:l},this.setCurrentProp(this.getPrevNode(),s)}},Sx=class{parse(e){let t=new Nd(e);t.skip(23);let i=t.getUint32();if(i<6400)throw new Error("THREE.FBXLoader: FBX version not supported, FileVersion: "+i);let r=Object.create(null);for(;!this.endOfContent(t);){let s=this.parseNode(t,i);s!==null&&(r[s.name]=s)}return r}endOfContent(e){return e.size()%16===0?(e.getOffset()+160+16&-16)>=e.size():e.getOffset()+160+16>=e.size()}parseNode(e,t){let i=Object.create(null),r=t>=7500?e.getUint64():e.getUint32(),s=t>=7500?e.getUint64():e.getUint32();t>=7500?e.getUint64():e.getUint32();let o=e.getUint8(),a=e.getString(o);if(r===0)return null;let c=[];for(let h=0;h<s;h++)c.push(this.parseProperty(e));let l=c.length>0?c[0]:"",u=c.length>1?c[1]:"",p=c.length>2?c[2]:"";for(i.singleProperty=s===1&&e.getOffset()===r;r>e.getOffset();){let h=this.parseNode(e,t);h!==null&&this.parseSubNode(a,i,h)}return i.propertyList=c,typeof l=="number"&&(i.id=l),u!==""&&(i.attrName=u),p!==""&&(i.attrType=p),a!==""&&(i.name=a),i}parseSubNode(e,t,i){if(i.singleProperty===!0){let r=i.propertyList[0];Array.isArray(r)?(t[i.name]=i,i.a=r):t[i.name]=r}else if(e==="Connections"&&i.name==="C"){let r=[];i.propertyList.forEach(function(s,o){o!==0&&r.push(s)}),t.connections===void 0&&(t.connections=[]),t.connections.push(r)}else if(i.name==="Properties70")Object.keys(i).forEach(function(s){t[s]=i[s]});else if(e==="Properties70"&&i.name==="P"){let r=i.propertyList[0],s=i.propertyList[1],o=i.propertyList[2],a=i.propertyList[3],c;r.indexOf("Lcl ")===0&&(r=r.replace("Lcl ","Lcl_")),s.indexOf("Lcl ")===0&&(s=s.replace("Lcl ","Lcl_")),s==="Color"||s==="ColorRGB"||s==="Vector"||s==="Vector3D"||s.indexOf("Lcl_")===0?c=[i.propertyList[4],i.propertyList[5],i.propertyList[6]]:c=i.propertyList[4],t[r]={type:s,type2:o,flag:a,value:c}}else t[i.name]===void 0?typeof i.id=="number"?(t[i.name]=Object.create(null),t[i.name][i.id]=i):t[i.name]=i:i.name==="PoseNode"?(Array.isArray(t[i.name])||(t[i.name]=[t[i.name]]),t[i.name].push(i)):t[i.name][i.id]===void 0&&(t[i.name][i.id]=i)}parseProperty(e){let t=e.getString(1),i;switch(t){case"C":return e.getBoolean();case"D":return e.getFloat64();case"F":return e.getFloat32();case"I":return e.getInt32();case"L":return e.getInt64();case"R":return i=e.getUint32(),e.getArrayBuffer(i);case"S":return i=e.getUint32(),e.getString(i);case"Y":return e.getInt16();case"b":case"c":case"d":case"f":case"i":case"l":let r=e.getUint32(),s=e.getUint32(),o=e.getUint32();if(s===0)switch(t){case"b":case"c":return e.getBooleanArray(r);case"d":return e.getFloat64Array(r);case"f":return e.getFloat32Array(r);case"i":return e.getInt32Array(r);case"l":return e.getInt64Array(r)}let a=t==="b"||t==="c"?1:t==="f"||t==="i"?4:8,c=new Uint8Array(e.getArrayBuffer(o)),l=new Uint8Array(r*a),u=VE(c,{out:l}),p=new Nd(u.buffer);switch(t){case"b":case"c":return p.getBooleanArray(r);case"d":return p.getFloat64Array(r);case"f":return p.getFloat32Array(r);case"i":return p.getInt32Array(r);case"l":return p.getInt64Array(r)}break;default:throw new Error("THREE.FBXLoader: Unknown property type "+t)}}},Nd=class{constructor(e,t){this.dv=new DataView(e),this.offset=0,this.littleEndian=t!==void 0?t:!0,this._textDecoder=new TextDecoder}getOffset(){return this.offset}size(){return this.dv.buffer.byteLength}skip(e){this.offset+=e}getBoolean(){return(this.getUint8()&1)===1}getBooleanArray(e){let t=[];for(let i=0;i<e;i++)t.push(this.getBoolean());return t}getUint8(){let e=this.dv.getUint8(this.offset);return this.offset+=1,e}getInt16(){let e=this.dv.getInt16(this.offset,this.littleEndian);return this.offset+=2,e}getInt32(){let e=this.dv.getInt32(this.offset,this.littleEndian);return this.offset+=4,e}getInt32Array(e){let t=[];for(let i=0;i<e;i++)t.push(this.getInt32());return t}getUint32(){let e=this.dv.getUint32(this.offset,this.littleEndian);return this.offset+=4,e}getInt64(){let e,t;return this.littleEndian?(e=this.getUint32(),t=this.getUint32()):(t=this.getUint32(),e=this.getUint32()),t&2147483648?(t=~t&4294967295,e=~e&4294967295,e===4294967295&&(t=t+1&4294967295),e=e+1&4294967295,-(t*4294967296+e)):t*4294967296+e}getInt64Array(e){let t=[];for(let i=0;i<e;i++)t.push(this.getInt64());return t}getUint64(){let e,t;return this.littleEndian?(e=this.getUint32(),t=this.getUint32()):(t=this.getUint32(),e=this.getUint32()),t*4294967296+e}getFloat32(){let e=this.dv.getFloat32(this.offset,this.littleEndian);return this.offset+=4,e}getFloat32Array(e){let t=[];for(let i=0;i<e;i++)t.push(this.getFloat32());return t}getFloat64(){let e=this.dv.getFloat64(this.offset,this.littleEndian);return this.offset+=8,e}getFloat64Array(e){let t=[];for(let i=0;i<e;i++)t.push(this.getFloat64());return t}getArrayBuffer(e){let t=this.dv.buffer.slice(this.offset,this.offset+e);return this.offset+=e,t}getString(e){let t=this.offset,i=new Uint8Array(this.dv.buffer,t,e);this.skip(e);let r=i.indexOf(0);return r>=0&&(i=new Uint8Array(this.dv.buffer,t,r)),this._textDecoder.decode(i)}};function VF(n){let e="Kaydara FBX Binary  \0";return n.byteLength>=e.length&&e===KE(n,0,e.length)}function $F(n){let e=["K","a","y","d","a","r","a","\\","F","B","X","\\","B","i","n","a","r","y","\\","\\"],t=0;function i(r){let s=n[r-1];return n=n.slice(t+r),t++,s}for(let r=0;r<e.length;++r)if(i(1)===e[r])return!1;return!0}function jE(n){let e=/FBXVersion: (\d+)/,t=n.match(e);if(t)return parseInt(t[1]);throw new Error("THREE.FBXLoader: Cannot find the version number for the file given.")}function gx(n){return n/46186158e3}var WF=[];function Dd(n,e,t,i){let r;switch(i.mappingType){case"ByPolygonVertex":r=n;break;case"ByPolygon":r=e;break;case"ByVertice":r=t;break;case"AllSame":r=i.indices[0];break;default:console.warn("THREE.FBXLoader: unknown attribute mapping type "+i.mappingType)}i.referenceType==="IndexToDirect"&&(r=i.indices[r]);let s=r*i.dataSize,o=s+i.dataSize;return jF(WF,i.buffer,s,o)}var xx=new Rn,ac=new O;function XE(n){let e=new Oe,t=new Oe,i=new Oe,r=new Oe,s=new Oe,o=new Oe,a=new Oe,c=new Oe,l=new Oe,u=new Oe,p=new Oe,h=new Oe,d=n.inheritType?n.inheritType:0;n.translation&&e.setPosition(ac.fromArray(n.translation));let f=Zl(0);if(n.preRotation){let D=n.preRotation.map(Tn.degToRad);D.push(f),t.makeRotationFromEuler(xx.fromArray(D))}if(n.rotation){let D=n.rotation.map(Tn.degToRad);D.push(n.eulerOrder||f),i.makeRotationFromEuler(xx.fromArray(D))}if(n.postRotation){let D=n.postRotation.map(Tn.degToRad);D.push(f),r.makeRotationFromEuler(xx.fromArray(D)),r.invert()}n.scale&&s.scale(ac.fromArray(n.scale)),n.scalingOffset&&a.setPosition(ac.fromArray(n.scalingOffset)),n.scalingPivot&&o.setPosition(ac.fromArray(n.scalingPivot)),n.rotationOffset&&c.setPosition(ac.fromArray(n.rotationOffset)),n.rotationPivot&&l.setPosition(ac.fromArray(n.rotationPivot)),n.parentMatrixWorld&&(p.copy(n.parentMatrix),u.copy(n.parentMatrixWorld));let _=t.clone().multiply(i).multiply(r),g=new Oe;g.extractRotation(u);let x=new Oe;x.copyPosition(u);let T=x.clone().invert().multiply(u),v=g.clone().invert().multiply(T),b=s,I=new Oe;if(d===0)I.copy(g).multiply(_).multiply(v).multiply(b);else if(d===1)I.copy(g).multiply(v).multiply(_).multiply(b);else{let U=new Oe().scale(new O().setFromMatrixScale(p)).clone().invert(),N=v.clone().multiply(U);I.copy(g).multiply(_).multiply(N).multiply(b)}let M=l.clone().invert(),m=o.clone().invert(),S=e.clone().multiply(c).multiply(l).multiply(t).multiply(i).multiply(r).multiply(M).multiply(a).multiply(o).multiply(s).multiply(m),P=new Oe().copyPosition(S),C=u.clone().multiply(P);return h.copyPosition(C),S=h.clone().multiply(I),S.premultiply(u.invert()),S}function Zl(n){n=n||0;let e=["ZYX","YZX","XZY","ZXY","YXZ","XYZ"];return n===6?(console.warn("THREE.FBXLoader: unsupported Euler Order: Spherical XYZ. Animations and rotations may be incorrect."),e[0]):e[n]}function yx(n){return n.split(",").map(function(t){return parseFloat(t)})}function KE(n,e,t){return e===void 0&&(e=0),t===void 0&&(t=n.byteLength),new TextDecoder().decode(new Uint8Array(n,e,t))}function qF(n,e){for(let t=0,i=n.length,r=e.length;t<r;t++,i++)n[i]=e[t]}function jF(n,e,t,i){for(let r=t,s=0;r<i;r++,s++)n[s]=e[r];return n}var Tx=["glb","gltf","obj","stl","ply","fbx"],YE="#8899bb",XF=16747553,tve={id:Xf.pluginId,activate(n){n.ui.registerPanel({id:"model3d",label:"3D Viewer",mount(e,t){let i=zd(Xf,t.host),r=!1,s=0,o="",a=null,c="",l=null,u=null,p=null,h={vertices:0,triangles:0},d=[],f=[],_=50,g=!1;function x(){B.disabled=d.length===0,V.disabled=f.length===0}function T($){g||(d.push($),d.length>_&&d.shift(),f.length=0,x())}function v(){d.length=0,f.length=0,x()}function b(){let $=d.pop();if(!$){Ke("Nothing to undo.");return}$.revert(),L(),Ye(),f.push($),x(),Ke(`Undid: ${$.label}. Ctrl+Z again for the previous change.`)}function I(){let $=f.pop();if(!$){Ke("Nothing to redo.");return}$.apply(),L(),Ye(),d.push($),x(),Ke(`Redid: ${$.label}.`)}function M($,Q){$.position.copy(Q.position),$.quaternion.copy(Q.quaternion),$.scale.copy(Q.scale)}let m=document.createElement("div");m.className="model3d-panel";let S=document.createElement("div");S.className="model3d-toolbar";let P=document.createElement("button");P.type="button",P.textContent="Open model";let C=document.createElement("input");C.type="file",C.accept=Tx.map($=>`.${$}`).join(","),C.hidden=!0,C.setAttribute("aria-label","3D model file"),P.onclick=()=>C.click(),C.onchange=()=>{let $=C.files?.[0];$&&ut($)};let D=document.createElement("button");D.type="button",D.textContent="Send view to chat",D.onclick=()=>{$e()};let U=document.createElement("button");U.type="button",U.textContent="Store on server",U.onclick=()=>{yn()};let N=document.createElement("button");N.type="button",N.textContent="Reset view",N.onclick=()=>F();let B=document.createElement("button");B.type="button",B.textContent="Undo",B.disabled=!0,B.onclick=()=>b();let V=document.createElement("button");V.type="button",V.textContent="Redo",V.disabled=!0,V.onclick=()=>I();let Y=document.createElement("div");Y.className="model3d-objects model3d-closed";let W=document.createElement("button");W.type="button",W.textContent="Objects",W.onclick=()=>{let $=Y.classList.toggle("model3d-closed");W.classList.toggle("model3d-active",!$),Ye()};let ee=[{mode:"translate",label:"Move"},{mode:"rotate",label:"Rotate"},{mode:"scale",label:"Scale"}],X=[],oe=document.createElement("div");oe.className="model3d-modes";for(let $ of ee){let Q=document.createElement("button");Q.type="button",Q.textContent=$.label,Q.onclick=()=>{It.setMode($.mode);for(let ue of X)ue.classList.remove("model3d-active");Q.classList.add("model3d-active")},X.push(Q),oe.append(Q)}X[0].classList.add("model3d-active");let he=document.createElement("input");he.type="color",he.value=YE,he.setAttribute("aria-label","Material color");let we=document.createElement("button");we.type="button",we.textContent="Apply color",we.onclick=()=>ie(he.value);let Ve=document.createElement("input");Ve.type="checkbox",Ve.id="model3d-wireframe";let te=document.createElement("label");te.htmlFor="model3d-wireframe",te.textContent="Wireframe",Ve.onchange=()=>se(Ve.checked);let xe=document.createElement("output");xe.className="model3d-status",xe.setAttribute("aria-live","polite"),S.append(P,D,U,N,B,V,W,oe,he,we,te,Ve),m.append(S),m.append(Y);let Me=document.createElement("div");Me.className="model3d-view";let qe=document.createElement("div");qe.className="model3d-stats",m.append(Me,qe,xe),e.append(m);let fe=new rl,je=new In(50,1,.1,2e3),tn=new O(6,4,8);je.position.copy(tn);let Fe=new dd({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});Fe.setPixelRatio(Math.min(window.devicePixelRatio,2)),Me.append(Fe.domElement);let pt=new xd(je,Fe.domElement);pt.enableDamping=!0;let It=new Md(je,Fe.domElement),yt=!1,xn=null,jt=!1,ri=null;It.addEventListener("dragging-changed",$=>{if(pt.enabled=!$.value,yt=!!$.value,$.value)u&&(ri={object:u,position:u.position.clone(),quaternion:u.quaternion.clone(),scale:u.scale.clone()});else{let Q=ri;if(ri=null,Q){let ue=Q.object,Ce={position:ue.position.clone(),quaternion:ue.quaternion.clone(),scale:ue.scale.clone()};(!ue.position.equals(Q.position)||!ue.quaternion.equals(Q.quaternion)||!ue.scale.equals(Q.scale))&&(T({label:"object transform",apply:()=>M(ue,Ce),revert:()=>M(ue,Q)}),L())}}}),fe.add(It.getHelper()),fe.add(new Sl(16777215,1118481,1));let Xt=new Ps(16777215,1.6);Xt.position.set(5,8,5),fe.add(Xt);let Ai=new Al(12,24);fe.add(Ai);let Pn=new zo,ni=new ze,Ii=6;Fe.domElement.addEventListener("pointerdown",$=>{xn={x:$.clientX,y:$.clientY},jt=It.axis!==null||yt}),Fe.domElement.addEventListener("pointerup",$=>{let Q=xn;if(xn=null,jt||yt){jt=!1;return}Q&&(Math.hypot($.clientX-Q.x,$.clientY-Q.y)>Ii||Zt($))}),Fe.domElement.addEventListener("pointercancel",()=>{xn=null,jt=!1});function mi(){let $=Me.clientWidth||320,Q=Me.clientHeight||240;Fe.setSize($,Q,!1),je.aspect=$/Q,je.updateProjectionMatrix()}let z=new ResizeObserver(mi);z.observe(Me),mi();function gi(){r||(pt.update(),p&&u&&(p.update(),p.visible=u.visible),Fe.render(fe,je),s=requestAnimationFrame(gi))}s=requestAnimationFrame(gi);function Ke($,Q=!1){xe.textContent=$,xe.classList.toggle("model3d-problem",Q)}function Zt($){if(!l)return;let Q=Fe.domElement.getBoundingClientRect();ni.x=($.clientX-Q.left)/Q.width*2-1,ni.y=-(($.clientY-Q.top)/Q.height)*2+1,Pn.setFromCamera(ni,je);let ue=re(l).filter(lt=>lt.visible),Pe=Pn.intersectObjects(ue,!1).find(lt=>lt.object instanceof ge);nn(Pe?Pe.object:null)}function ve($,Q){let ue=$.name.trim();return ue!==""?ue:`Object ${Q+1}`}function nn($){p&&(fe.remove(p),p.dispose(),p=null),u=$,$?(p=new Il($,XF),fe.add(p),It.attach($)):It.detach(),Ye()}function Ye(){if(Y.textContent="",!l){let Q=document.createElement("div");Q.className="model3d-obj-empty",Q.textContent="Open a model to list its objects.",Y.append(Q),W.textContent="Objects";return}let $=re(l);$.forEach((Q,ue)=>{let Ce=document.createElement("div");Ce.className="model3d-obj-row";let Pe=ve(Q,ue),lt=document.createElement("button");lt.type="button",lt.className="model3d-obj-name",lt.textContent=Q===u?`\u25B8 ${Pe}`:Pe,lt.setAttribute("aria-label",Q===u?`${Pe} (selected)`:`Select ${Pe}`),lt.onclick=()=>nn(Q),Q===u&&Ce.classList.add("model3d-selected");let Wt=document.createElement("button");Wt.type="button",Wt.className="model3d-obj-toggle",Wt.textContent=Q.visible?"Hide":"Show",Wt.setAttribute("aria-label",Q.visible?`Hide ${Pe}`:`Show ${Pe}`),Wt.onclick=()=>ot(Q),Q.visible||Ce.classList.add("model3d-hidden"),Ce.append(lt,Wt),Y.append(Ce)}),W.textContent=`Objects \xB7 ${$.length}`}function ot($){let Q=$.visible;$.visible=!Q;let ue=$.name.trim()||"object";T({label:`${$.visible?"show":"hide"} ${ue}`,apply:()=>{$.visible=!Q},revert:()=>{$.visible=Q}}),Ye(),Ke(`${$.visible?"Shown":"Hidden"} ${ue} \u2014 Ctrl+Z undoes it.`)}function L(){if(!l)return;let $=new Qn().setFromObject(l);$.isEmpty()||(Ai.position.y=$.min.y)}function R(){return new Is({color:YE,metalness:.1,roughness:.6})}function q($){h.vertices=0,h.triangles=0,$.traverse(Q=>{if(!(Q instanceof ge))return;let ue=Q.geometry;if(!ue)return;let Ce=ue.getAttribute("position");Ce&&(h.vertices+=Ce.count);let Pe=ue.getIndex(),lt=Pe?Pe.count:Ce?Ce.count:0;h.triangles+=Math.floor(lt/3)})}function ce($){let Q=[],ue=new Set;return $.traverse(Ce=>{if(!(Ce instanceof ge))return;let Pe=Ce.material,lt=Array.isArray(Pe)?Pe:Pe?[Pe]:[];for(let Wt of lt){let w=Wt;if(!w.color)continue;let k=`#${w.color.getHexString()}`;ue.has(k)||(ue.add(k),Q.push({name:w.name??`material-${Q.length}`,hex:k}))}}),Q}function re($){let Q=[];return $.traverse(ue=>{ue instanceof ge&&Q.push(ue)}),Q}function me($,Q){let ue=[];for(let Pe of $){let lt=Pe.material,Wt=Array.isArray(lt)?lt:lt?[lt]:[];for(let w of Wt){let k=w;k.color&&(ue.push({target:k,before:k.color.clone()}),k.color.set(Q))}}if(ue.length===0)return 0;let Ce=Q;return T({label:`material color (${ue.length})`,apply:()=>{for(let Pe of ue)Pe.target.color?.set(Ce)},revert:()=>{for(let Pe of ue)Pe.target.color?.copy(Pe.before)}}),ue.length}function _e($,Q){let ue=[];for(let Ce of $){let Pe=Ce.material,lt=Array.isArray(Pe)?Pe:Pe?[Pe]:[];for(let Wt of lt){let w=Wt;typeof w.wireframe=="boolean"&&(ue.push({target:w,before:w.wireframe}),w.wireframe=Q)}}return ue.length===0?0:(T({label:`wireframe ${Q?"on":"off"}`,apply:()=>{for(let Ce of ue)Ce.target.wireframe=Q},revert:()=>{for(let Ce of ue)Ce.target.wireframe=Ce.before}}),ue.length)}function ie($){if(!l){Ke("Open a model first.",!0);return}let Q=me(re(l),$);Q===0?Ke("No colored materials found.",!0):Ke(`Color applied to ${Q} material${Q===1?"":"s"}. Undo available.`)}function se($){if(!l){Ke("Open a model first.",!0);return}let Q=_e(re(l),$);Q===0?Ke("No wireframe-capable materials found.",!0):Ke(`Wireframe ${$?"on":"off"} (${Q} material${Q===1?"":"s"}). Undo available.`)}function ye($,Q){let ue=re($);if(!Q)return ue;let Ce=Q.toLowerCase();return ue.filter(Pe=>Pe.name.toLowerCase().includes(Ce))}function Ue($){if(!l)return;if($.kind==="transform"){let ue=u??l,Ce={position:ue.position.clone(),quaternion:ue.quaternion.clone(),scale:ue.scale.clone()};$.position&&ue.position.set($.position[0],$.position[1],$.position[2]),$.rotation&&ue.rotation.set($.rotation[0],$.rotation[1],$.rotation[2]),$.scale&&ue.scale.set($.scale[0],$.scale[1],$.scale[2]);let Pe={position:ue.position.clone(),quaternion:ue.quaternion.clone(),scale:ue.scale.clone()};T({label:"agent transform",apply:()=>M(ue,Pe),revert:()=>M(ue,Ce)}),L();return}let Q=ye(l,$.mesh);if($.kind==="color"&&$.hex){me(Q,$.hex)===0&&Ke("Agent color edit matched no colored materials.",!0);return}$.kind==="wireframe"&&typeof $.wireframe=="boolean"&&_e(Q,$.wireframe)===0&&Ke("Agent wireframe edit matched no materials.",!0)}function F(){je.position.copy(tn),pt.target.set(0,0,0),pt.update(),It.detach(),Ke("View reset.")}function ne($){$.traverse(Q=>{let ue=Q;ue.geometry?.dispose();let Ce=ue.material;if(Array.isArray(Ce))for(let Pe of Ce)Pe.dispose();else Ce&&Ce.dispose()})}function le($){let ue="";for(let Ce=0;Ce<$.length;Ce+=32768){let Pe=$.subarray(Ce,Ce+32768);ue+=String.fromCharCode(...Pe)}return btoa(ue)}let de=6e4,be=i.invoke.bind(i);async function Ae($,Q,ue,Ce){let Pe=[];for(let w=0;w<Ce.length;w+=de)Pe.push(Ce.slice(w,w+de));if(Pe.length===0&&Pe.push(""),Pe.length===1)return await be($,{...Q,[ue]:Pe[0]});let lt=`${Date.now().toString(36)}${Math.random().toString(36).slice(2,10)}`,Wt={};for(let w=0;w<Pe.length;w+=1)Wt=await be($,{...Q,[ue]:Pe[w],uploadId:lt,chunkIndex:w,chunkCount:Pe.length});return Wt}async function Je($,Q){try{return Q==="glb"||Q==="gltf"?await new Promise((ue,Ce)=>{new Td().parse($,"",Pe=>ue(Pe.scene),Ce)}):Q==="obj"?new Rd().parse(new TextDecoder().decode($)):Q==="stl"?new ge(new Cd().parse($),R()):Q==="ply"?new ge(new Pd().parse($),R()):Q==="fbx"?new Od().parse($,""):null}catch{return null}}function ae($,Q,ue){l&&(fe.remove(l),ne(l),l=null,nn(null)),v();let Ce=new Jn;Ce.add($);let Pe=new Qn().setFromObject(Ce),lt=Pe.getSize(new O),w=4/(Math.max(lt.x,lt.y,lt.z)||1);Ce.scale.setScalar(w);let k=Pe.getCenter(new O).multiplyScalar(w);Ce.position.sub(k),fe.add(Ce),l=Ce,c=Q,o=ue,L(),q(Ce),qe.textContent=`${Q} \xB7 ${h.vertices.toLocaleString()} vertices \xB7 ${h.triangles.toLocaleString()} triangles`}async function ut($){let Q=$.name.split(".").pop()?.toLowerCase()??"";if(!Tx.includes(Q)){Ke(`Unsupported format: ${$.name}. Supported: ${Tx.join(", ")}.`,!0);return}Ke(`Loading ${$.name}\u2026`);let ue=await $.arrayBuffer(),Ce=await Je(ue,Q);if(!Ce||t.signal.aborted)return;ae(Ce,$.name,Q),a=$;let Pe=l,lt=Pe?re(Pe)[0]:void 0;lt&&nn(lt),Ke(`Loaded ${$.name} (${h.triangles.toLocaleString()} triangles). Drag to orbit, click a mesh or use the Objects list to select, hide, or transform it.`),(async()=>{try{let Wt=await i.invoke("model.register",{name:$.name,format:Q,sizeBytes:$.size});if(t.signal.aborted||!Wt.ok)return;ls=Wt.modelId,uo=0,us=!0;let w=await ht($,Q);if(t.signal.aborted)return;Ke(w?.stored?`Loaded ${$.name} \xB7 stored on the server (${Wt.modelId}) \u2014 reopening it later restores this view on any device. The agent can edit it live.`:`Loaded ${$.name} \xB7 registered server-side (${Wt.modelId}). The agent can now edit it live in this panel.`)}catch{}})()}async function $e(){if(!l||!c){Ke("Open a model first.",!0);return}Fe.render(fe,je);let Q=Fe.domElement.toDataURL("image/png").slice(22),ue=new Qn().setFromObject(l),Ce={cameraPosition:je.position.toArray(),cameraTarget:pt.target.toArray(),boundingBox:{min:ue.min.toArray(),max:ue.max.toArray()},vertexCount:h.vertices,triangleCount:h.triangles,materialColors:ce(l).slice(0,32)};D.disabled=!0;try{let Pe=await Ae("model.snapshot.submit",{name:c,format:o,metadata:Ce},"pngBase64",Q);if(t.signal.aborted)return;Pe.ok?Ke("View captured. Now say \xAB look at the model \xBB and the agent will see it from this angle."):Ke(`Capture failed: ${Pe.error??"unknown error"}`,!0)}catch(Pe){t.signal.aborted||Ke(`Capture failed: ${String(Pe)}`,!0)}finally{D.disabled=!1}}let Ee=6;async function ht($,Q){if($.size>Ee*1024*1024)return null;let ue=new Uint8Array(await $.arrayBuffer());return await Ae("model.upload",{name:$.name,format:Q,sizeBytes:$.size},"dataBase64",le(ue))}async function yn(){if(!a){Ke("Open a model first.",!0);return}if(a.size>Ee*1024*1024){Ke(`File is ${(a.size/1024/1024).toFixed(1)} MiB \u2014 above the ${Ee} MiB server cap. It stays on this machine only.`,!0);return}U.disabled=!0;try{let $=await ht(a,o);if(t.signal.aborted)return;$?.stored?Ke(`Stored on the server (${$.modelId}) \u2014 reopenable from any device with access to this OpenClaw installation.`):Ke(`Server storage failed: ${$?.error??"unknown error"}`,!0)}catch($){t.signal.aborted||Ke(`Server storage failed: ${String($)}`,!0)}finally{U.disabled=!1}}Me.addEventListener("dragover",$=>{$.preventDefault(),Me.classList.add("model3d-drop")}),Me.addEventListener("dragleave",()=>Me.classList.remove("model3d-drop")),Me.addEventListener("drop",$=>{$.preventDefault(),Me.classList.remove("model3d-drop");let Q=$.dataTransfer?.files?.[0];Q&&ut(Q)});let Ri=$=>{let Q=$.target;if(Q instanceof HTMLTextAreaElement||Q instanceof HTMLInputElement&&!["checkbox","color","range","file","radio","button"].includes(Q.type)||!$.ctrlKey&&!$.metaKey)return;let Ce=$.key.toLowerCase();Ce==="z"?($.preventDefault(),$.shiftKey?I():b()):Ce==="y"&&($.preventDefault(),I())};document.addEventListener("keydown",Ri),Ke("Open a .glb, .gltf, .obj, .stl, .ply or .fbx file (button or drag & drop). Ctrl+Z / Ctrl+Y undo and redo edits. Reopening OpenClaw restores your last model and view.");let Jl=5e3,Yo="";function Fd(){if(!l||!ls||!c)return null;let $=re(l).filter(ue=>!ue.visible).map(ue=>ue.name.trim()).filter(ue=>ue!==""),Q=u?u.name.trim():"";return{savedAt:new Date().toISOString(),fileName:c,format:o,cameraPosition:je.position.toArray(),cameraTarget:pt.target.toArray(),...Q!==""?{selectionName:Q}:{},...$.length>0?{hiddenNames:$}:{}}}function cc(){let $=Fd();if(!$)return;let Q=JSON.stringify($);Q!==Yo&&(Yo=Q,i.invoke("model.panel.save",{modelId:ls,state:$}).catch(()=>{}))}let Ql=window.setInterval(cc,Jl);async function cs($){let Q="",ue=0;for(;;){let lt=await be("model.fetch",{modelId:$,chunkIndex:ue});if(!lt.ok)return null;let Wt=typeof lt.dataBase64=="string"?lt.dataBase64:"";if(Wt===""||(Q+=Wt,ue+=1,ue>1023))break}let Ce=atob(Q),Pe=new Uint8Array(Ce.length);for(let lt=0;lt<Ce.length;lt+=1)Pe[lt]=Ce.charCodeAt(lt);return Pe.buffer}async function lc(){if(!l)try{let $=await i.invoke("model.panel.last",{});if(!$.found||!$.modelId||!$.state||t.signal.aborted)return;let Q=$.state,ue=await cs($.modelId);if(!ue||t.signal.aborted||l)return;let Ce=await Je(ue,Q.format);if(!Ce||t.signal.aborted||l)return;ae(Ce,Q.fileName,Q.format),ls=$.modelId,uo=0,us=!0,je.position.set(Q.cameraPosition[0],Q.cameraPosition[1],Q.cameraPosition[2]),pt.target.set(Q.cameraTarget[0],Q.cameraTarget[1],Q.cameraTarget[2]),pt.update();let Pe=l;if(!Pe)return;let lt=re(Pe);for(let w of Q.hiddenNames??[]){let k=lt.find(J=>J.name.trim()===w);k&&(k.visible=!1)}let Wt=Q.selectionName?lt.find(w=>w.name.trim()===Q.selectionName):void 0;nn(Wt??lt[0]??null),Ye(),Ke(`Reopened ${Q.fileName} with your last view, selection and hidden objects restored. The agent can edit it live.`)}catch{}}lc();let ls="",uo=0,us=!1,eu=window.setInterval(()=>{r||!l||!ls||i.invoke("model.sync",{modelId:ls,cursor:uo}).then($=>{if(r||t.signal.aborted||!$.ok||!$.exists)return;let Q=$.commands,ue=us;if(us=!1,uo=$.revision,Q.length===0)return;g=ue;for(let Pe of Q){if(Pe.kind==="capture"){ue||$e();continue}Ue(Pe)}g=!1;let Ce=Q.filter(Pe=>Pe.kind!=="capture").length;if(ue){Ke(`Restored ${Ce} previous agent edit${Ce===1?"":"s"} from the journal.`);return}Me.classList.add("model3d-live-flash"),window.setTimeout(()=>Me.classList.remove("model3d-live-flash"),700),Ke(`Agent applied ${Ce} edit${Ce===1?"":"s"} live \u2014 Ctrl+Z undoes them.`)}).catch(()=>{})},700),po={...t};return{update($){Object.assign(po,$)},focus(){P.focus()},dispose(){r=!0,cancelAnimationFrame(s),window.clearInterval(eu),window.clearInterval(Ql),cc(),document.removeEventListener("keydown",Ri),z.disconnect(),pt.dispose(),It.dispose(),p&&(fe.remove(p),p.dispose(),p=null),l&&ne(l),Fe.dispose(),m.remove()}}}})}};export{tve as default};
