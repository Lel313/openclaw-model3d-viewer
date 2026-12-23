var qw=Object.defineProperty;var Bo=(n,e)=>{for(var t in e)qw(n,t,{get:e[t],enumerable:!0})};function bf(n){return n!==null&&typeof n=="object"&&!Array.isArray(n)}function Sf(n){if(!n.pluginId.trim())throw new Error("Feature contracts require a plugin id");for(let e of Object.keys(n.operations))if(!/^[a-z][a-z0-9._-]{0,127}$/u.test(e))throw new Error(`Invalid feature operation id: ${e}`);for(let e of Object.keys(n.events))if(!/^[a-z][a-z0-9_-]{0,127}$/u.test(e))throw new Error(`Invalid feature event id: ${e}`);return n}function Tf(n,e){if(e.pluginId!==n.pluginId)throw new Error("Feature contract must belong to the active browser plugin");let t=async(s,o,a={})=>{e.signal.throwIfAborted();let c=await e.request("plugins.sessionAction",{pluginId:n.pluginId,actionId:s,payload:o,...a});if(e.signal.throwIfAborted(),!bf(c)||c.ok!==!0)throw new Error(bf(c)&&typeof c.error=="string"?c.error:"Feature operation returned an invalid response");return c.result},i=(s,o)=>e.onEvent(`plugin.${n.pluginId}.${s}`,a=>o(a));return{invoke:t,on:i,watch:(s,o,a)=>{if(n.operations[s]?.kind!=="query")throw new Error("Only feature queries can be watched");let c=!1,l=0,u=!1,p=e.connection.connected,h=()=>{l+=1,!(c||!e.connection.connected||u)&&(u=!0,queueMicrotask(()=>{if(u=!1,c||!e.connection.connected)return;let _=l;t(s,o,{sessionKey:a.sessionKey,agentId:a.agentId}).then(g=>{!c&&_===l&&e.connection.connected&&a.onChange(g)},g=>{!c&&_===l&&e.connection.connected&&a.onError(g instanceof Error?g:new Error(String(g)))})}))},f=a.events.map(_=>i(_,h));f.push(e.subscribe(()=>{p!==e.connection.connected&&(p=e.connection.connected,h())}));let d=()=>{c=!0,l+=1;for(let _ of f)_();e.signal.removeEventListener("abort",d)};return e.signal.addEventListener("abort",d,{once:!0}),e.signal.aborted?d():h(),d}}}var G={};Bo(G,{Assign:()=>AA,Clone:()=>IA,Create:()=>CA,Discard:()=>PA,Metrics:()=>Qi,Update:()=>NA});var Qi={assign:0,create:0,clone:0,discard:0,update:0};var w={};Bo(w,{CodePointCount:()=>aA,Counted:()=>dA,Entries:()=>xA,EntriesRegExp:()=>gA,Every:()=>uA,EveryAll:()=>pA,GraphemeCount:()=>oA,HasPropertyKey:()=>mA,IsArray:()=>Ja,IsBigInt:()=>Za,IsBoolean:()=>bx,IsClassInstance:()=>sA,IsConstructor:()=>Qw,IsDeepEqual:()=>Af,IsEqual:()=>bt,IsFunction:()=>Sx,IsGreaterEqualThan:()=>Ex,IsGreaterThan:()=>nA,IsInteger:()=>Ef,IsLessEqualThan:()=>Tx,IsLessThan:()=>iA,IsMaxLength:()=>cA,IsMinLength:()=>lA,IsMultipleOf:()=>rA,IsNull:()=>Hl,IsNumber:()=>$l,IsObject:()=>Qa,IsObjectNotArray:()=>eA,IsString:()=>Wl,IsSymbol:()=>tA,IsUndefined:()=>wf,IsUnsafePropertyKey:()=>Ax,IsValueLike:()=>wx,Keys:()=>Vl,ShiftLeft:()=>ql,Some:()=>hA,SomeAll:()=>fA,Symbols:()=>yA,Values:()=>_A});function zo(n,e,t){return n>=e&&n<=t}function Xw(n){return n===8205}function xx(n){return zo(n,127462,127487)}function jw(n){return zo(n,65024,65039)}function Kw(n){return zo(n,768,879)||zo(n,6832,6911)||zo(n,7616,7679)||zo(n,65056,65071)}function zl(n){return n>65535?2:1}function yx(n,e){for(;e<n.length;){let t=n.codePointAt(e);if(Kw(t)||jw(t))e+=zl(t);else break}return e}function Yw(n,e){let t=n.codePointAt(e),i=e+zl(t);for(i=yx(n,i);i<n.length-1&&Xw(n.codePointAt(i));){let r=n.codePointAt(i+1);i+=1+zl(r),i=yx(n,i)}return xx(t)&&i<n.length&&xx(n.codePointAt(i))&&(i+=zl(n.codePointAt(i))),i}function _x(n){let e=0,t=0;for(;t<n.length;)t=Yw(n,t),e++;return e}function Gl(n){let e=0,t=0,i=0;for(;t<n.length;){let r=n.charCodeAt(t++)>>10;e+=+((i<<8|r)!==13879),i=r}return e}function vx(n,e){return n.length<=e||n.length<=e<<1&&Gl(n)<=e}function Mx(n,e){return n.length>=e<<1||n.length>=e&&Gl(n)>=e}function Ja(n){return Array.isArray(n)}function Za(n){return bt(typeof n,"bigint")}function bx(n){return bt(typeof n,"boolean")}function Qw(n){if(wf(n)||!Sx(n))return!1;let e=Function.prototype.toString.call(n);return!!(/^class\s/.test(e)||/\[native code\]/.test(e))}function Sx(n){return bt(typeof n,"function")}function Ef(n){return Number.isInteger(n)}function Hl(n){return bt(n,null)}function $l(n){return Number.isFinite(n)}function eA(n){return Qa(n)&&!Ja(n)}function Qa(n){return bt(typeof n,"object")&&!Hl(n)}function Wl(n){return bt(typeof n,"string")}function tA(n){return bt(typeof n,"symbol")}function wf(n){return bt(n,void 0)}function bt(n,e){return n===e}function nA(n,e){return n>e}function iA(n,e){return n<e}function Tx(n,e){return n<=e}function Ex(n,e){return n>=e}function rA(n,e){if(Za(n)||Za(e))return BigInt(n)%BigInt(e)===0n;if(!$l(n))return!0;let t=n%e;if(Ef(n))return t===0||1/e%1===0;let i=Math.abs(t);return Math.min(i,Math.abs(e)-i)<=Number.EPSILON*Math.abs(n)}function sA(n){if(!Qa(n))return!1;let e=globalThis.Object.getPrototypeOf(n);return Hl(e)?!1:bt(typeof e.constructor,"function")&&!(bt(e.constructor,globalThis.Object)||bt(e.constructor.name,"Object"))}function wx(n){return Za(n)||bx(n)||Hl(n)||$l(n)||Wl(n)||wf(n)}function oA(n){return _x(n)}function aA(n){return Gl(n)}function cA(n,e){return vx(n,e)}function lA(n,e){return Mx(n,e)}function uA(n,e,t){return n.every((i,r)=>r<e||t(i,r))}function pA(n,e,t){let i=!0;return n.forEach((r,s)=>{s>=e&&!t(r,s)&&(i=!1)}),i}function hA(n,e){return n.some((t,i)=>e(t,i))}function fA(n,e){let t=!1;return n.forEach((i,r)=>{e(i,r)&&(t=!0)}),t}function dA(n,e){return n.reduce((t,i,r)=>e(i,r)?++t:t,0)}function ql(n,e,t){return bt(n.length,0)?t():e(n[0],n.slice(1))}function Ax(n){return bt(n,"__proto__")||bt(n,"constructor")||bt(n,"prototype")}function mA(n,e){return Ax(e)?Object.prototype.hasOwnProperty.call(n,e):e in n}function gA(n){return Vl(n).map(e=>[new RegExp(`^${e}$`),n[e]])}function xA(n){return Object.entries(n)}function Vl(n){return Object.getOwnPropertyNames(n)}function yA(n){return Object.getOwnPropertySymbols(n)}function _A(n){return Object.values(n)}function vA(n,e){if(!Qa(e))return!1;let t=Vl(n);return bt(t.length,Vl(e).length)&&t.every(i=>Af(n[i],e[i]))}function MA(n,e){return Ja(e)&&bt(n.length,e.length)&&n.every((t,i)=>Af(n[i],e[i]))}function Af(n,e){return Ja(n)?MA(n,e):Qa(n)?vA(n,e):bt(n,e)}var tr={};Bo(tr,{Get:()=>wA,Reset:()=>TA,Set:()=>EA});var er={immutableTypes:!1,maxErrors:8,maxParseErrors:1,maxInstantiationCount:128,useAcceleration:!0,exactOptionalPropertyTypes:!1,enumerableKind:!1,correctiveParse:!1,unionPrioritySort:!0};function TA(){er.immutableTypes=!1,er.maxErrors=8,er.maxParseErrors=1,er.maxInstantiationCount=128,er.useAcceleration=!0,er.exactOptionalPropertyTypes=!1,er.enumerableKind=!1,er.correctiveParse=!1,er.unionPrioritySort=!0}function EA(n){for(let e of w.Keys(n)){let t=n[e];t!==void 0&&Object.defineProperty(er,e,{value:t})}}function wA(){return er}function Li(n){return[...w.Keys(n),...w.Symbols(n)]}function Rx(n,e){if(!e.has(n)){e.add(n);for(let t of Li(n)){let i=Object.getOwnPropertyDescriptor(n,t);!i||!("value"in i)||w.IsObject(i.value)&&Rx(i.value,e)}Object.freeze(n)}}function ws(n){return tr.Get().immutableTypes&&Rx(n,new WeakSet),n}function AA(n,e){Qi.assign+=1;let t={},i=Li(e),r=Li(n);for(let s of r)i.includes(s)||Object.defineProperty(t,s,Object.getOwnPropertyDescriptor(n,s));for(let s of i)Object.defineProperty(t,s,Object.getOwnPropertyDescriptor(e,s));return ws(t)}function IA(n){Qi.clone+=1;let e={};for(let t of Li(n)){if(w.IsUnsafePropertyKey(t))continue;let i=Object.getOwnPropertyDescriptor(n,t);w.IsEqual(i.enumerable,!0)?e[t]=i.value:Object.defineProperty(e,t,i)}return e}function Cx(n,e){return{...n,...e}}function RA(n,e){for(let t of Object.keys(e))Object.defineProperty(n,t,{configurable:!0,writable:!0,enumerable:!1,value:e[t]});return n}function CA(n,e,t={}){Qi.create+=1;let i=Cx(e,t),r=tr.Get().enumerableKind?Cx(i,n):RA(i,n);return ws(r)}function PA(n,e){Qi.discard+=1;let t={};for(let i of Li(n)){if(e.includes(i))continue;let r=Object.getOwnPropertyDescriptor(n,i);Object.defineProperty(t,i,r)}return ws(t)}function LA(n,e,t,i){for(let r of Li(n)){if(w.IsUnsafePropertyKey(r)||e.includes(r)||t.includes(r))continue;let s=Object.getOwnPropertyDescriptor(n,r);Object.defineProperty(i,r,s)}}function DA(n,e,t){let i=tr.Get().enumerableKind;for(let r of e)w.IsUnsafePropertyKey(r)||Object.defineProperty(t,r,{configurable:!0,writable:!0,enumerable:i,value:n[r]})}function OA(n,e,t){for(let i of e)w.IsUnsafePropertyKey(i)||Object.defineProperty(t,i,{configurable:!0,enumerable:!0,writable:!0,value:n[i]})}function NA(n,e,t){Qi.update+=1;let i={},r=Li(e),s=Li(t);return LA(n,r,s,i),DA(e,r,i),OA(t,s,i),ws(i)}function Le(n,e){return w.IsObject(n)&&w.HasPropertyKey(n,"~kind")&&w.IsEqual(n["~kind"],e)}function bn(n){return w.IsObject(n)}function Oe(n,e,t){return G.Create({"~kind":"Deferred"},{type:"deferred",action:n,parameters:e,options:t},{})}function As(n){return Le(n,"Deferred")}function vr(n,e){return G.Update(n,{"~readonly":!0},e)}function Px(n,e,t,i){let r=ae(n,e,t);return vr(r,i)}function Mr(n,e){return G.Update(n,{"~optional":!0},e)}function Lx(n,e,t,i){let r=ae(n,e,t);return Mr(r,i)}function Di(n,e){return G.Create({"~kind":"Array"},{type:"array",items:n},e)}function Kt(n){return Le(n,"Array")}function Xl(n){return G.Discard(n,["~kind","type","items"])}function br(n,e,t={}){return G.Create({"~kind":"Constructor"},{type:"constructor",parameters:n,instanceType:e},t)}function Rn(n){return Le(n,"Constructor")}function Dx(n){return G.Discard(n,["~kind","type","parameters","instanceType"])}function Sr(n,e,t={}){return G.Create({"~kind":"Function"},{type:"function",parameters:n,returnType:e},t)}function Cn(n){return Le(n,"Function")}function Ox(n){return G.Discard(n,["~kind","type","parameters","returnType"])}function es(n,e){return G.Create({"~kind":"Ref"},{$ref:n},e)}function mn(n){return Le(n,"Ref")}function Is(n,e){return G.Create({"~kind":"Generic"},{type:"generic",parameters:n,expression:e})}function Go(n){return Le(n,"Generic")}function Vo(n){return G.Create({"~kind":"Any"},{},n)}function Jt(n){return Le(n,"Any")}var Nx="(?!)";function Ot(n){return G.Create({"~kind":"Never"},{not:{}},n)}function nr(n){return Le(n,"Never")}function Tr(n,e={}){return Oe("AddOptional",[n],e)}function jl(n,e={}){return Mr(n,e)}function Fx(n){return jl(n)}function Nn(n){return bn(n)&&w.HasPropertyKey(n,"~optional")}function Ux(n){return w.Keys(n).filter(e=>!Nn(n[e]))}function Kl(n){return w.Keys(n)}function Yl(n){return w.Values(n)}function Ze(n,e={}){let t=Ux(n),i=t.length>0?{required:t}:{};return G.Create({"~kind":"Object"},{type:"object",...i,properties:n},e)}function wt(n){return Le(n,"Object")}function kx(n){return G.Discard(n,["~kind","type","properties","required"])}function Fn(n){return G.Create({"~kind":"Unknown"},{},n)}function un(n){return Le(n,"Unknown")}function Er(n,e,t){let i=w.Keys(n).reduce((r,s)=>({...r,[s]:G.Update(n[s],{},{$id:s})}),{});return G.Create({"~kind":"Cyclic"},{$defs:i,$ref:e},t)}function Wn(n){return Le(n,"Cyclic")}function Bx(n){return G.Update(n,{"~unsafe":null},{})}function Zl(n){return w.IsObjectNotArray(n)&&w.HasPropertyKey(n,"~unsafe")&&w.IsNull(n["~unsafe"])}var wr={};Bo(wr,{Match:()=>FA});function FA(n,e){return e[n.length]?.(...n)??(()=>{throw Error("Invalid Arguments")})()}function ec(...n){let[e,t]=wr.Match(n,{2:(i,r)=>[i,r,r],1:i=>[i,Fn(),Fn()]});return G.Create({"~kind":"Infer"},{type:"infer",name:e,extends:t},{})}function pn(n){return Le(n,"Infer")}function io(n,e,t,i={}){return G.Create({"~kind":"Dependent"},{if:n,then:e,else:t},i)}function nn(n){return Le(n,"Dependent")}function zx(n){return G.Discard(n,["~kind","if","then","else"])}function Gx(n){return w.IsObjectNotArray(n)}function Vx(n){return w.Keys(n).filter(t=>isNaN(t)).reduce((t,i)=>[...t,n[i]],[])}function Hx(n){return w.IsString(n)||w.IsNumber(n)}function $x(n,e){let t=Gx(n)?Vx(n):n;return G.Create({"~kind":"Enum"},{enum:t},e)}function qn(n){return Le(n,"Enum")}function pi(n,e={}){return G.Create({"~kind":"Intersect"},{allOf:n},e)}function dt(n){return Le(n,"Intersect")}function Wx(n){return G.Discard(n,["~kind","allOf"])}function Sn(){throw new Error("Unreachable")}var qx=new Float64Array(1),hz=new DataView(qx.buffer),fz=new Uint8Array(qx.buffer);var dz=new TextEncoder;var tc=class{constructor(e,t){this.type=e,this.decode=t}Encode(e){let t=this.type,i=Jl(t)?o=>this.decode(t["~codec"].decode(o)):this.decode,r=Jl(t)?o=>t["~codec"].encode(e(o)):e,s={decode:i,encode:r};return G.Update(this.type,{"~codec":s},{})}},nc=class{constructor(e){this.type=e}Decode(e){return new tc(this.type,e)}};function Ql(n){return new nc(n)}function jx(n,e){return Ql(n).Decode(e).Encode(()=>{throw Error("Encode not implemented")})}function Kx(n,e){return Ql(n).Decode(()=>{throw Error("Decode not implemented")}).Encode(e)}function Jl(n){return bn(n)&&w.HasPropertyKey(n,"~codec")&&w.IsObject(n["~codec"])&&w.HasPropertyKey(n["~codec"],"encode")&&w.HasPropertyKey(n["~codec"],"decode")}function Yx(n){return Ho(n)}function ro(n){return bn(n)&&w.HasPropertyKey(n,"~immutable")}function Ar(n,e={}){return Oe("AddReadonly",[n],e)}function eu(n,e={}){return vr(n,e)}function Zx(n){return eu(n)}function ts(n){return bn(n)&&w.HasPropertyKey(n,"~readonly")}function zA(n,e){let t=If(n)?[...n["~refine"],e]:[e];return G.Update(n,{"~refine":t},{})}function Jx(...n){let[e,t,i]=wr.Match(n,{3:(r,s,o)=>[r,s,o],2:(r,s)=>[r,s,()=>"Refine Error"]});return zA(e,{check:t,error:i})}function GA(n){return w.IsObjectNotArray(n)&&w.HasPropertyKey(n,"check")&&w.HasPropertyKey(n,"error")&&w.IsFunction(n.check)&&w.IsFunction(n.error)}function If(n){return bn(n)&&w.HasPropertyKey(n,"~refine")&&w.IsArray(n["~refine"])&&w.Every(n["~refine"],0,e=>GA(e))}var Qx="-?(?:0|[1-9][0-9]*)n";function ic(n){return G.Create({"~kind":"BigInt"},{type:"bigint"},n)}function Ir(n){return Le(n,"BigInt")}function tu(n){return G.Create({"~kind":"Boolean"},{type:"boolean"},n)}function zi(n){return Le(n,"Boolean")}function rc(n){return G.Create({"~kind":"Identifier"},{name:n})}function e0(n){return Le(n,"Identifier")}var nu="-?(?:0|[1-9][0-9]*)";function so(n){return G.Create({"~kind":"Integer"},{type:"integer"},n)}function ti(n){return Le(n,"Integer")}var Rf=class extends Error{constructor(e){super("Invalid Literal value"),Object.defineProperty(this,"cause",{value:{value:e},writable:!1,configurable:!1,enumerable:!1})}};function VA(n){return w.IsBigInt(n)?"bigint":w.IsBoolean(n)?"boolean":w.IsNumber(n)?"number":w.IsString(n)?"string":(()=>{throw new Rf(n)})()}function mt(n,e){return G.Create({"~kind":"Literal"},{type:VA(n),const:n},e)}function iu(n){return w.IsBigInt(n)||w.IsBoolean(n)||w.IsNumber(n)||w.IsString(n)}function t0(n){return It(n)&&w.IsNumber(n.const)}function n0(n){return It(n)&&w.IsString(n.const)}function It(n){return Le(n,"Literal")}function $o(n){return G.Create({"~kind":"Null"},{type:"null"},n)}function Wo(n){return Le(n,"Null")}var ru="-?(?:0|[1-9][0-9]*)(?:\\.[0-9]+)?";function Mi(n){return G.Create({"~kind":"Number"},{type:"number"},n)}function gn(n){return Le(n,"Number")}function qo(n){return G.Create({"~kind":"Symbol"},{type:"symbol"},n)}function Rs(n){return Le(n,"Symbol")}function oo(...n){let[e,t,i]=wr.Match(n,{3:(r,s,o)=>[r,s,o],2:(r,s)=>[r,s,s],1:r=>[r,Fn(),Fn()]});return G.Create({"~kind":"Parameter"},{name:e,extends:t,equals:i},{})}function i0(n){return Le(n,"Parameter")}var su=".*";function Gi(n){return G.Create({"~kind":"String"},{type:"string"},n)}function ni(n){return Le(n,"String")}function at(n,e={}){return G.Create({"~kind":"Union"},{anyOf:n},e)}function De(n){return Le(n,"Union")}function r0(n){return G.Discard(n,["~kind","anyOf"])}function sc(n){let e=s0(n);return w.IsEqual(e.length,2)?e[0]:[]}function HA(n){return!0}function o0(n){return w.ShiftLeft(n,(e,t)=>$A(e)?o0(t):!1,()=>!0)}function a0(n){return w.IsEqual(n.length,0)?!1:o0(n)}function $A(n){return De(n)?a0(n.anyOf):It(n)?HA(n.const):!1}function ou(n){return a0(n)}function au(n){return G.Create({"~kind":"TemplateLiteral"},{type:"string",pattern:n},{})}function c0(n,e,t=[]){return w.ShiftLeft(n,(i,r)=>c0(r,e,[...t,`${i}${e}`]),()=>t)}function WA(n,e){return w.IsEqual(n.length,0)?[`${e}`]:c0(n,e)}function l0(n,e,t=[]){return w.ShiftLeft(e,(i,r)=>l0(n,r,[...t,...u0(n,i)]),()=>t)}function u0(n,e){return De(e)?l0(n,e.anyOf):It(e)?WA(n,e.const):Sn()}function p0(n,e){return w.ShiftLeft(e,(t,i)=>p0(u0(n,t),i),()=>n)}function qA(n){return n.map(e=>mt(e))}function XA(n){let e=p0([],n),t=qA(e);return at(t)}function jA(n){return w.IsEqual(n.length,0)?Sn():w.IsEqual(n.length,1)&&It(n[0])?n[0]:XA(n)}function Cf(n){let e=sc(n);return w.IsEqual(e.length,0)?Gi():ou(e)?jA(e):au(n)}function h0(n){let e=Cf(n);return rn(e)?Gi():e}function hi(n,e){let t="object",i={[n]:e};return G.Create({"~kind":"Record"},{type:t,patternProperties:i})}function f0(n){return hi(ir,n)}function d0(n){return Ze({true:n,false:n})}function xn(n,e={}){let[t,i,r]=[n,n.length,!1];return G.Create({"~kind":"Tuple"},{type:"array",additionalItems:r,items:t,minItems:i},e)}function Gt(n){return Le(n,"Tuple")}function m0(n){return G.Discard(n,["~kind","type","items","minItems","additionalItems"])}function Pf(n){return n.reduceRight((t,i,r)=>({[r]:i,...t}),{})}function g0(n){let e=Pf(n.items);return Ze(e)}function KA(n){return G.Discard(n,["~optional"])}function ao(n,e){return G.Update(KA(n),{},e)}function x0(n,e,t,i){let r=ae(n,e,t);return ao(r,i)}function YA(n){return G.Discard(n,["~readonly"])}function Xo(n,e){return G.Update(YA(n),{},e)}function y0(n,e,t,i){let r=ae(n,e,t);return Xo(r,i)}function cu(n,e){let t=ts(n)&&ts(e),i=Nn(n)&&Nn(e),r=sn([n,e]),s=Xo(ao(r,{}),{});return t&&i?vr(Mr(s,{}),{}):t?vr(s,{}):i?Mr(s,{}):s}function _0(n,e){let t=ts(n)||ts(e),i=Nn(n)||Nn(e),r=Xo(ao(n,{}),{}),s=Xo(ao(e,{}),{}),o=fi([r,s]);return t&&i?vr(Mr(o,{}),{}):t?vr(o,{}):i?Mr(o,{}):o}function ZA(n,e,t){return t in n?t in e?cu(n[t],e[t]):n[t]:t in e?e[t]:Ot()}function JA(n,e){return[...new Set([...w.Keys(n),...w.Keys(e)])].reduce((r,s)=>({...r,[s]:ZA(n,e,s)}),{})}function v0(n){return wt(n)?n.properties:Gt(n)?Pf(n.items):{}}function M0(n,e){let t=v0(n),i=v0(e),r=JA(t,i);return Ze(r)}function QA(n,e){let t=cc(n,e);return w.IsEqual(t,ac)?n:w.IsEqual(t,lu)||w.IsEqual(t,oc)?e:Ot()}function b0(n){return wt(n)||Gt(n)}function eI(n,e){let t=b0(n),i=b0(e);return t&&i?M0(n,e):t&&!i?n:!t&&i?e:QA(n,e)}function S0(n,e){return nr(n)||Jt(n)?n:un(n)||nr(e)||Jt(e)?e:un(e)?n:eI(n,e)}function tI(n,e){return De(n)||De(e)}function nI(n,e){let t=Vi(n),i=Vi(e);return tI(t,i)?sn([t,i]):S0(t,i)}function T0(n,e,t=[]){return w.ShiftLeft(e,(i,r)=>T0(n,r,[...t,nI(i,n)]),()=>w.IsEqual(t.length,0)?[n]:t)}function E0(n,e,t=[]){return w.ShiftLeft(n,(i,r)=>E0(r,e,[...t,...lc([i],e)]),()=>t)}function lc(n,e=[]){return w.ShiftLeft(n,(t,i)=>De(t)?lc(i,E0(t.anyOf,e)):lc(i,T0(t,e)),()=>e)}function iI(n,e){let t=Xn({},n,e);return Je.IsExtendsTrueLike(t)?[]:[n]}function w0(n,e,t=[]){return w.ShiftLeft(n,(i,r)=>w0(r,e,[...t,...iI(i,e)]),()=>t)}function uu(n,e){let t=Vi(n),i=De(t)?t.anyOf:[t],r=w0(i,e);return fi(r)}function rr(n,e,t){let i=sn([n,e]),r=uu(t,n);return fi([i,r])}function ii(n,e=[]){return w.ShiftLeft(n,(t,i)=>ii(i,[...e,mt(t)]),()=>fi(e))}function sn(n){let e=lc(n),t=Lf(e);return fi(t)}function Jn(n){let e=h0(n);return Vi(e)}function fi(n){let e=Lf(n);return Cs(e)}function Vi(n){return nn(n)?rr(n.if,n.then,n.else):qn(n)?ii(n.enum):dt(n)?sn(n.allOf):rn(n)?Jn(n.pattern):De(n)?fi(n.anyOf):n}function Cs(n){return w.IsEqual(n.length,1)?n[0]:w.IsEqual(n.length,0)?Ot():at(n)}function A0(n,e){let t=ii(n);return Ps(t,e)}function I0(n,e){return hi(Ls,e)}function R0(n,e){let t=sn(n);return Ps(t,e)}function C0(n,e){return w.IsString(n)||w.IsNumber(n)?Ze({[n]:e}):w.IsEqual(n,!1)?Ze({false:e}):w.IsEqual(n,!0)?Ze({true:e}):Ze({})}function P0(n,e){return hi(jo,e)}function L0(n,e){return w.HasPropertyKey(n,"pattern")&&(w.IsString(n.pattern)||n.pattern instanceof RegExp)?hi(n.pattern.toString(),e):hi(ir,e)}function D0(n,e){let t=sc(n);return ou(t)?Ps(Jn(n),e):hi(n,e)}function rI(n){return De(n)?Ko(n.anyOf):[n]}function Ko(n,e=[]){return w.ShiftLeft(n,(t,i)=>Ko(i,[...e,...rI(t)]),()=>e)}function sI(n){return n.some(e=>ni(e)||gn(e)||ti(e))}function oI(n,e){return w.IsEqual(sI(n),!0)?hi(ir,e):void 0}function aI(n,e){return n.reduce((t,i)=>It(i)&&(w.IsString(i.const)||w.IsNumber(i.const))?{...t,[i.const]:e}:t,{})}function cI(n,e){let t=aI(n,e);return Ze(t)}function O0(n,e){let t=Ko(n),i=oI(t,e);return bn(i)?i:cI(t,e)}function Ps(n,e){return Jt(n)?f0(e):zi(n)?d0(e):qn(n)?A0(n.enum,e):ti(n)?I0(n,e):dt(n)?R0(n.allOf,e):It(n)?C0(n.const,e):gn(n)?P0(n,e):De(n)?O0(n.anyOf,e):ni(n)?L0(n,e):rn(n)?D0(n.pattern,e):Ze({})}function Df(n,e,t){return st([n])?G.Update(Ps(n,e),{},t):pu(n,e,t)}function N0(n,e,t,i,r){let s=ae(n,e,t),o=ae(n,e,i);return Df(s,o,r)}var Ls=`^${nu}$`,jo=`^${ru}$`,ir=`^${su}$`;function pu(n,e,t={}){return Oe("Record",[n,e],t)}function hu(n,e,t={}){return Df(n,e,t)}function F0(n,e){return hi(n,e)}function fu(n){return w.IsEqual(n,ir)?Gi():w.IsEqual(n,Ls)?so():w.IsEqual(n,jo)?Mi():Cf(n)}function Hi(n){return w.Keys(n.patternProperties)[0]}function Yo(n){let e=Hi(n);return fu(e)}function ri(n){return n.patternProperties[Hi(n)]}function jn(n){return Le(n,"Record")}function co(n){return G.Create({"~kind":"Rest"},{type:"rest",items:n},{})}function Ds(n){return Le(n,"Rest")}function du(n){return G.Create({"~kind":"This"},{$ref:"#"},n)}function mu(n){return Le(n,"This")}function Zo(n){return G.Create({"~kind":"Undefined"},{type:"undefined"},n)}function Jo(n){return Le(n,"Undefined")}function gu(n){return G.Create({"~kind":"Void"},{type:"void"},n)}function Rr(n){return Le(n,"Void")}function uI(n,e){return w.IsEqual(n,"Array")?Di(e[0]):w.IsEqual(n,"Capitalize")?yu(e[0]):w.IsEqual(n,"ConstructorParameters")?Su(e[0]):w.IsEqual(n,"Evaluate")?B_(e[0]):w.IsEqual(n,"Exclude")?Tu(e[0],e[1]):w.IsEqual(n,"Extract")?Eu(e[0],e[1]):w.IsEqual(n,"Index")?fc(e[0],e[1]):w.IsEqual(n,"InstanceType")?wu(e[0]):w.IsEqual(n,"Lowercase")?_u(e[0]):w.IsEqual(n,"NonNullable")?Au(e[0]):w.IsEqual(n,"Omit")?Iu(e[0],e[1]):w.IsEqual(n,"Parameters")?Ru(e[0]):w.IsEqual(n,"Partial")?Cu(e[0]):w.IsEqual(n,"Pick")?Pu(e[0],e[1]):w.IsEqual(n,"Readonly")?Lu(e[0]):w.IsEqual(n,"KeyOf")?dc(e[0]):w.IsEqual(n,"Record")?pu(e[0],e[1]):w.IsEqual(n,"Required")?Du(e[0]):w.IsEqual(n,"ReturnType")?Ou(e[0]):w.IsEqual(n,"Uncapitalize")?vu(e[0]):w.IsEqual(n,"Uppercase")?Mu(e[0]):hc(es(n),e)}function lo(){throw Error("Unreachable")}function G0(n,e=[]){return w.ShiftLeft(n,(t,i)=>G0(i,[...e,t[1]]),()=>e)}function ns(n){return w.IsEqual(n.length,3)?[n[0],...G0(n[1])]:[]}function V0(n){return oo(n[0],n[2],n[4])}function H0(n){return oo(n[0],n[2],n[2])}function $0(n){return oo(n[0],Fn(),n[2])}function W0(n){return oo(n,Fn(),Fn())}function q0(n){return ns(n)}function X0(n){return n[1]}function j0(n){return ns(n)}function K0(n){return n[1]}function Y0(n){return uI(n[0],n[1])}function Z0(n){return null}function J0(n){return Gi()}function Q0(n){return Mi()}function ey(n){return tu()}function ty(n){return Zo()}function ny(n){return $o()}function iy(n){return so()}function ry(n){return ic()}function sy(n){return Fn()}function oy(n){return Vo()}function ay(n){return Ze({})}function cy(n){return Ot()}function ly(n){return qo()}function uy(n){return gu()}function py(n){return du()}function hy(n){return mt(BigInt(n))}function fy(n){return mt(w.IsEqual(n,"true"))}function dy(n){return mt(parseFloat(n))}function my(n){return mt(n)}function gy(n){return n[1]}function xy(n){return mt(n)}function yy(n){return w.IsEqual(n.length,3)?[n[0],n[1],...n[2]]:[n[0]]}function _y(n){return n[1]}function vy(n){return xu(n)}function My(n){return w.IsEqual(n.length,6)?io(n[1],n[3],n[5]):io(n[1],n[3],Fn())}function by(n){return n.length>0}function Sy(n){return n.reduce((e,t)=>w.IsEqual(t.length,3)?[...e,[t[1]]]:[...e,[]],[])}function Ty(n){return w.IsEqual(n.length,6)?[n[1],n[3],n[5]]:[]}function Ey(n){return w.IsArray(n)&&w.IsEqual(n.length,3)?n[1]:n}function wy(n){return w.IsEqual(n.length,2)?n[1]:[]}function U0(n,e){return e.reduce((t,i)=>{let r=i;return w.IsEqual(r.length,1)?fc(t,r[0]):w.IsEqual(r.length,0)?Di(t):lo()},n)}function k0(n,e){return w.IsEqual(e.length,3)?bu(n,e[0],e[1],e[2]):n}function pI(n,e){return w.IsArray(e)&&w.IsEqual(e.length,0)?n:Nu(n,e)}function Ay(n){let[e,t,i,r,s]=n;return pI(k0(e?dc(U0(t,i)):U0(t,i),r),s)}function Of(n,e){return w.IsEqual(e.length,3)?(()=>{let[t,i,r]=e,s=Of(i,r);if(w.IsEqual(t,"&"))return dt(s)?pi([n,...s.allOf]):pi([n,s]);if(w.IsEqual(t,"|"))return De(s)?at([n,...s.anyOf]):at([n,s]);lo()})():n}function Iy(n){let[e,t]=n;return Of(e,t)}function Ry(n){let[e,t]=n;return Of(e,t)}function Cy(n){return U_(n[1])}function Py(n){return n[1]}function Ly(n){return Is(n[0],n[2])}function Dy(n){return w.IsEqual(n.length,4)?ec(n[1],n[3]):w.IsEqual(n.length,2)?ec(n[1],Fn()):lo()}function Oy(n){return`${n}`}function Ny(n){return ti(n[3])?Ls:gn(n[3])?jo:Rs(n[3])?ir:ni(n[3])?ir:lo()}function Fy(n){return n.length>0}function Uy(n){return n.length>0}function ky(n){let[e,t,i,r,s]=n;return{[t]:e&&i?Ar(Tr(s)):e&&!i?Ar(s):!e&&i?Tr(s):s}}function By(n){return ns(n)}function zy(n){return n.reduce((e,t)=>w.HasPropertyKey(t,Ls)||w.HasPropertyKey(t,jo)||w.HasPropertyKey(t,ir)?[e[0],G.Assign(e[1],t)]:[G.Assign(e[0],t),e[1]],[{},{}])}function Gy(n){return zy(n[1])}function Vy(n){let[e,t]=n,i=w.IsEqual(w.Keys(t).length,0)?{}:{patternProperties:t};return Ze(e,i)}function Hy(n){return w.IsEqual(n.length,5)?Ar(Tr(n[4])):w.IsEqual(n.length,3)?n[2]:w.IsEqual(n.length,4)?w.IsEqual(n[2],"readonly")?Ar(n[3]):Tr(n[3]):lo()}function $y(n){if(!w.IsArray(n)||!w.IsEqual(n.length,3))return n;let[e,t,i]=n;return e&&i?Ar(Tr(t)):e&&!i?Ar(t):!e&&i?Tr(t):t}function Wy(n){return w.IsEqual(n.length,2)?co(n[1]):w.IsEqual(n.length,1)?n[0]:lo()}function qy(n){return ns(n)}function Xy(n){return xn(n[1])}function jy(n){return Ar(Tr(n[4]))}function Ky(n){return Ar(n[3])}function Yy(n){return Tr(n[3])}function Zy(n){return n[2]}function Jy(n){return w.IsEqual(n.length,2)?co(n[1]):w.IsEqual(n.length,1)?n[0]:lo()}function Qy(n){return ns(n)}function e_(n){return Sr(n[1],n[4])}function t_(n){return br(n[2],n[5])}function B0(n,e){return w.IsEqual(n,"remove")?k_(e):w.IsEqual(n,"add")?Ar(e):e}function n_(n){return w.IsEqual(n.length,2)&&w.IsEqual(n[0],"-")?"remove":w.IsEqual(n.length,2)&&w.IsEqual(n[0],"+")||w.IsEqual(n.length,1)?"add":"none"}function z0(n,e){return w.IsEqual(n,"remove")?F_(e):w.IsEqual(n,"add")?Tr(e):e}function i_(n){return w.IsEqual(n.length,2)&&w.IsEqual(n[0],"-")?"remove":w.IsEqual(n.length,2)&&w.IsEqual(n[0],"+")||w.IsEqual(n.length,1)?"add":"none"}function r_(n){return w.IsEqual(n.length,2)?[n[1]]:[]}function s_(n){return w.IsArray(n[6])&&w.IsEqual(n[6].length,1)?uc(rc(n[3]),n[5],n[6][0],B0(n[1],z0(n[8],n[10]))):uc(rc(n[3]),n[5],es(n[3]),B0(n[1],z0(n[8],n[10])))}function o_(n){return es(n)}function a_(n){return BigInt(n)}function c_(n){return parseFloat(n)}function l_(n){return w.IsEqual(n,"true")}function u_(n){return null}function p_(n){return{[n[0]]:n[2]}}function h_(n){return ns(n)}function hI(n){return n.reduce((e,t)=>G.Assign(e,t),{})}function f_(n){return hI(n[1])}function d_(n){return ns(n)}function m_(n){return n[1]}function g_(n){return ic()}function x_(n){return Gi()}function y_(n){return Mi()}function __(n){return so()}function v_(n){return Ot()}function M_(n){return mt(n)}function b_(n){return at(n[1])}function S_(n){return n.length===3?[...n[0],...n[2]]:n.length===1?[...n[0]]:[]}function T_(n){return[n[0],...n[1]]}function E_(n){return n[1]}function w_(n){return ns(n)}function A_(n){return w.IsEqual(n.length,2)?n[1]:[]}function I_(n){let e=n[2],t=n[3],[i,r]=n[4],s=w.IsEqual(w.Keys(r).length,0)?{}:{patternProperties:r};return{[n[1]]:Is(e,pc(t,i,s))}}function R_(n){let e=n[2],[t,i]=n[3],r=w.IsEqual(w.Keys(i).length,0)?{}:{patternProperties:i};return{[n[1]]:pc(e,t,r)}}function C_(n){return{[n[1]]:Is(n[2],n[4])}}function P_(n){return{[n[1]]:n[3]}}function L_(n){return null}function D_(n){return ns(n)}function O_(n){return n[1]}function N_(n){let[e,t]=[n[0],n[1]];return z_(G.Assign(e,zy(t)[0]))}function mc(n){return bt(n.length,2)}function pt(n,e,t){return mc(n)?e(n[0],n[1]):t()}function mI(n,e){return bt(e.indexOf(n),0)?[n,e.slice(n.length)]:[]}function Qt(n,e){for(let t=0;t<n.length;t++){let i=mI(n[t],e);if(mc(i))return i}return[]}function Nf(n,e){return Array.from({length:e-n+1},(t,i)=>String.fromCharCode(n+i))}var G_=[...Nf(97,122),...Nf(65,90)],Ff="0",Uf=Nf(49,57),Qo=[Ff,...Uf],V_=" ",ea=`
`;var Os="_",Fu=".",H_="$",Uu="-";var $_="//",W_="/*",xI="*/";function q_(n){let e=n.indexOf(xI);return bt(e,-1)?"":n.slice(e+2)}function X_(n){let e=n.indexOf(ea);return bt(e,-1)?"":n.slice(e)}function yI(n){return n.replace(/^[ \t\r\f\v]+/,"")}function ku(n){let e=yI(n);return e.startsWith(W_)?ku(q_(e.slice(2))):e.startsWith($_)?ku(X_(e.slice(2))):e}function Un(n){let e=n.trimStart();return e.startsWith(W_)?Un(q_(e.slice(2))):e.startsWith($_)?Un(X_(e.slice(2))):e}function Bu(n,e){return pt(Qt([n],e),(t,i)=>[t,i],()=>["",e])}function _I(n,e){return n.includes(e)}function ta(n,e,t,i=""){return pt(Qt(n,t),(r,s)=>_I(e,r)?ta(n,e,s,i):ta(n,e,s,`${i}${r}`),()=>[i,t])}function vI(n){return Qt(Uf,n)}var MI=[...Qo,Os];function bI(n){return ta(MI,[Os],n)}function SI(n){return pt(Qt([Ff],n),(e,t)=>[e,t],()=>pt(vI(n),(e,t)=>pt(bI(t),(i,r)=>[`${e}${i}`,r],()=>[]),()=>[]))}function zu(n){return SI(Un(n))}function TI(n){return Bu(Uu,n)}function EI(n){return pt(TI(n),(e,t)=>pt(zu(t),(i,r)=>[`${e}${i}`,r],()=>[]),()=>[])}function j_(n){return EI(Un(n))}function wI(n){return pt(j_(n),(e,t)=>pt(Qt(["n"],t),(i,r)=>[`${e}`,r],()=>[]),()=>[])}function kf(n){return wI(n)}function Bf(n,e){return Qt([n],e)}function K(n,e){return bt(n,"")?["",e]:n.startsWith(ea)?Bf(n,ku(e)):n.startsWith(V_)?Bf(n,e):Bf(n,Un(e))}var K_=[...G_,Os,H_];function AI(n){return Qt(K_,n)}var II=[...K_,...Qo];function Y_(n,e=""){return pt(Qt(II,n),(t,i)=>Y_(i,`${e}${t}`),()=>[e,n])}function RI(n){return pt(AI(n),(e,t)=>pt(Y_(t),(i,r)=>[`${e}${i}`,r],()=>[]),()=>[])}function on(n){return RI(Un(n))}var CI=[...Qo,Os];function PI(n){return mc(Qt([Fu],n))}function Z_(n){return pt(ta(CI,[Os],n),(e,t)=>bt(e,"")?[]:[e,t],()=>[])}function LI(n){return pt(Qt([Fu],n),(e,t)=>pt(Z_(t),(i,r)=>[`0${e}${i}`,r],()=>[]),()=>[])}function DI(n){return pt(zu(n),(e,t)=>pt(Qt([Fu],t),(i,r)=>pt(Z_(r),(s,o)=>[`${e}${i}${s}`,o],()=>[`${e}`,r]),()=>[`${e}`,t]),()=>[])}function OI(n){return PI(n)?LI(n):DI(n)}function J_(n){return OI(Un(n))}function NI(n){return Bu(Uu,n)}function FI(n){return pt(NI(n),(e,t)=>pt(J_(t),(i,r)=>[`${e}${i}`,r],()=>[]),()=>[])}function Gu(n){return FI(Un(n))}function UI(n){return bt(n,"")?[]:[n.slice(0,1),n.slice(1)]}function Q_(n,e){return ql(n,(t,i)=>e.startsWith(t)?!0:Q_(i,e),()=>!1)}function Ns(n,e,t=""){return pt(UI(e),(i,r)=>Q_(n,e)?[t,e]:Ns(n,r,`${t}${i}`),()=>[])}function kI(n,e,t){return pt(Qt([n],t),(i,r)=>pt(Ns([e],r),(s,o)=>pt(Qt([e],o),(a,c)=>[`${s}`,c],()=>[]),()=>[]),()=>[])}function BI(n,e,t){return pt(Qt([n],t),(i,r)=>pt(Ns([ea,e],r),(s,o)=>pt(Qt([e],o),(a,c)=>[`${s}`,c],()=>[]),()=>[]),()=>[])}function ev(n,e,t,i){return t?kI(n,e,Un(i)):BI(n,e,Un(i))}function zI(n,e){return Qt(n,e)}function GI(n,e){return ev(n,n,!1,e)}function VI(n,e){return pt(zI(n,e),(t,i)=>GI(t,`${t}${i}`),()=>[])}function Vu(n,e){return VI(n,Un(e))}function tv(n,e){return pt(Ns(n,e),(t,i)=>bt(t,"")?[]:[t,i],()=>[])}var y=(n,e,t=()=>[])=>n.length===2?e(n):t(),$I=n=>y(y(on(n),([e,t])=>y(K("extends",t),([i,r])=>y(St(r),([s,o])=>y(K("=",o),([a,c])=>y(St(c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[V0(e),t]),WI=n=>y(y(on(n),([e,t])=>y(K("extends",t),([i,r])=>y(St(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[H0(e),t]),qI=n=>y(y(on(n),([e,t])=>y(K("=",t),([i,r])=>y(St(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[$0(e),t]),XI=n=>y(on(n),([e,t])=>[W0(e),t]),rv=n=>y(y($I(n),([e,t])=>[e,t],()=>y(WI(n),([e,t])=>[e,t],()=>y(qI(n),([e,t])=>[e,t],()=>y(XI(n),([e,t])=>[e,t],()=>[])))),([e,t])=>[e,t]),sv=(n,e=[])=>y(y(K(",",n),([t,i])=>y(rv(i),([r,s])=>[[t,r],s])),([t,i])=>sv(i,[...e,t]),()=>[e,n]),jI=n=>y(y(y(rv(n),([e,t])=>y(sv(t),([i,r])=>y(y(K(",",r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[q0(e),t]),Vf=n=>y(y(K("<",n),([e,t])=>y(jI(t),([i,r])=>y(K(">",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[X0(e),t]),ov=(n,e=[])=>y(y(K(",",n),([t,i])=>y(St(i),([r,s])=>[[t,r],s])),([t,i])=>ov(i,[...e,t]),()=>[e,n]),KI=n=>y(y(y(St(n),([e,t])=>y(ov(t),([i,r])=>y(y(K(",",r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[j0(e),t]),YI=n=>y(y(K("<",n),([e,t])=>y(KI(t),([i,r])=>y(K(">",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[K0(e),t]),ZI=n=>y(y(on(n),([e,t])=>y(YI(t),([i,r])=>[[e,i],r])),([e,t])=>[Y0(e),t]),av=n=>y(y(y(K(";",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[Z0(e),t]),cv=n=>y(K("string",n),([e,t])=>[J0(e),t]),lv=n=>y(K("number",n),([e,t])=>[Q0(e),t]),JI=n=>y(K("boolean",n),([e,t])=>[ey(e),t]),QI=n=>y(K("undefined",n),([e,t])=>[ty(e),t]),e1=n=>y(K("null",n),([e,t])=>[ny(e),t]),uv=n=>y(K("integer",n),([e,t])=>[iy(e),t]),t1=n=>y(K("bigint",n),([e,t])=>[ry(e),t]),n1=n=>y(K("unknown",n),([e,t])=>[sy(e),t]),i1=n=>y(K("any",n),([e,t])=>[oy(e),t]),r1=n=>y(K("object",n),([e,t])=>[ay(e),t]),s1=n=>y(K("never",n),([e,t])=>[cy(e),t]),pv=n=>y(K("symbol",n),([e,t])=>[ly(e),t]),o1=n=>y(K("void",n),([e,t])=>[uy(e),t]),a1=n=>y(K("this",n),([e,t])=>[py(e),t]),c1=n=>y(y(K("${",n),([e,t])=>y(St(t),([i,r])=>y(K("}",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[gy(e),t]),zf=n=>y(Ns(["${","`"],n),([e,t])=>[xy(e),t]),hv=n=>y(y(y(zf(n),([e,t])=>y(c1(t),([i,r])=>y(hv(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y(y(zf(n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y(y(zf(n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>[]))),([e,t])=>[yy(e),t]),Hf=n=>y(y(K("`",n),([e,t])=>y(hv(t),([i,r])=>y(K("`",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[_y(e),t]),l1=n=>y(Hf(n),([e,t])=>[vy(e),t]),u1=n=>y(y(y(K("if",n),([e,t])=>y(St(t),([i,r])=>y(K("then",r),([s,o])=>y(St(o),([a,c])=>y(K("else",c),([l,u])=>y(St(u),([p,h])=>[[e,i,s,a,l,p],h])))))),([e,t])=>[e,t],()=>y(y(K("if",n),([e,t])=>y(St(t),([i,r])=>y(K("then",r),([s,o])=>y(St(o),([a,c])=>[[e,i,s,a],c])))),([e,t])=>[e,t],()=>[])),([e,t])=>[My(e),t]),p1=n=>y(kf(n),([e,t])=>[hy(e),t]),h1=n=>y(y(K("true",n),([e,t])=>[e,t],()=>y(K("false",n),([e,t])=>[e,t],()=>[])),([e,t])=>[fy(e),t]),f1=n=>y(Gu(n),([e,t])=>[dy(e),t]),d1=n=>y(Vu(["'",'"'],n),([e,t])=>[my(e),t]),m1=n=>y(y(y(K("keyof",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[by(e),t]),fv=(n,e=[])=>y(y(y(K("[",n),([t,i])=>y(St(i),([r,s])=>y(K("]",s),([o,a])=>[[t,r,o],a]))),([t,i])=>[t,i],()=>y(y(K("[",n),([t,i])=>y(K("]",i),([r,s])=>[[t,r],s])),([t,i])=>[t,i],()=>[])),([t,i])=>fv(i,[...e,t]),()=>[e,n]),g1=n=>y(fv(n),([e,t])=>[Sy(e),t]),x1=n=>y(y(y(K("extends",n),([e,t])=>y(St(t),([i,r])=>y(K("?",r),([s,o])=>y(St(o),([a,c])=>y(K(":",c),([l,u])=>y(St(u),([p,h])=>[[e,i,s,a,l,p],h])))))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[Ty(e),t]),y1=n=>y(y(y(K("(",n),([e,t])=>y(St(t),([i,r])=>y(K(")",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y(cv(n),([e,t])=>[e,t],()=>y(lv(n),([e,t])=>[e,t],()=>y(JI(n),([e,t])=>[e,t],()=>y(QI(n),([e,t])=>[e,t],()=>y(e1(n),([e,t])=>[e,t],()=>y(uv(n),([e,t])=>[e,t],()=>y(t1(n),([e,t])=>[e,t],()=>y(n1(n),([e,t])=>[e,t],()=>y(i1(n),([e,t])=>[e,t],()=>y(r1(n),([e,t])=>[e,t],()=>y(s1(n),([e,t])=>[e,t],()=>y(pv(n),([e,t])=>[e,t],()=>y(o1(n),([e,t])=>[e,t],()=>y(a1(n),([e,t])=>[e,t],()=>y(p1(n),([e,t])=>[e,t],()=>y(h1(n),([e,t])=>[e,t],()=>y(f1(n),([e,t])=>[e,t],()=>y(d1(n),([e,t])=>[e,t],()=>y(l1(n),([e,t])=>[e,t],()=>y(u1(n),([e,t])=>[e,t],()=>y(R1(n),([e,t])=>[e,t],()=>y(L1(n),([e,t])=>[e,t],()=>y(k1(n),([e,t])=>[e,t],()=>y(U1(n),([e,t])=>[e,t],()=>y(V1(n),([e,t])=>[e,t],()=>y(ZI(n),([e,t])=>[e,t],()=>y(H1(n),([e,t])=>[e,t],()=>[])))))))))))))))))))))))))))),([e,t])=>[Ey(e),t]),_1=n=>y(y(y(K("with",n),([e,t])=>y(Cv(t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[wy(e),t]),dv=n=>y(y(m1(n),([e,t])=>y(y1(t),([i,r])=>y(g1(r),([s,o])=>y(x1(o),([a,c])=>y(_1(c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[Ay(e),t]),mv=n=>y(y(y(K("&",n),([e,t])=>y(dv(t),([i,r])=>y(mv(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[e,t]),gv=n=>y(y(dv(n),([e,t])=>y(mv(t),([i,r])=>[[e,i],r])),([e,t])=>[Iy(e),t]),xv=n=>y(y(y(K("|",n),([e,t])=>y(gv(t),([i,r])=>y(xv(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[e,t]),Hu=n=>y(y(gv(n),([e,t])=>y(xv(t),([i,r])=>[[e,i],r])),([e,t])=>[Ry(e),t]),v1=n=>y(y(K("readonly",n),([e,t])=>y(Hu(t),([i,r])=>[[e,i],r])),([e,t])=>[Cy(e),t]),M1=n=>y(y(K("|",n),([e,t])=>y(Hu(t),([i,r])=>[[e,i],r])),([e,t])=>[Py(e),t]),b1=n=>y(y(Vf(n),([e,t])=>y(K("=",t),([i,r])=>y(St(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[Ly(e),t]),S1=n=>y(y(y(K("infer",n),([e,t])=>y(on(t),([i,r])=>y(K("extends",r),([s,o])=>y(Hu(o),([a,c])=>[[e,i,s,a],c])))),([e,t])=>[e,t],()=>y(y(K("infer",n),([e,t])=>y(on(t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>[])),([e,t])=>[Dy(e),t]),St=n=>y(y(S1(n),([e,t])=>[e,t],()=>y(M1(n),([e,t])=>[e,t],()=>y(v1(n),([e,t])=>[e,t],()=>y(Hu(n),([e,t])=>[e,t],()=>[])))),([e,t])=>[e,t]),T1=n=>y(Gu(n),([e,t])=>[Oy(e),t]),E1=n=>y(on(n),([e,t])=>[e,t]),w1=n=>y(Vu(["'",'"'],n),([e,t])=>[e,t]),A1=n=>y(y(K("[",n),([e,t])=>y(on(t),([i,r])=>y(K(":",r),([s,o])=>y(y(uv(o),([a,c])=>[a,c],()=>y(lv(o),([a,c])=>[a,c],()=>y(cv(o),([a,c])=>[a,c],()=>y(pv(o),([a,c])=>[a,c],()=>[])))),([a,c])=>y(K("]",c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[Ny(e),t]),yv=n=>y(y(T1(n),([e,t])=>[e,t],()=>y(E1(n),([e,t])=>[e,t],()=>y(w1(n),([e,t])=>[e,t],()=>y(A1(n),([e,t])=>[e,t],()=>[])))),([e,t])=>[e,t]),_v=n=>y(y(y(K("readonly",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[Fy(e),t]),vv=n=>y(y(y(K("?",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[Uy(e),t]),Mv=n=>y(y(_v(n),([e,t])=>y(yv(t),([i,r])=>y(vv(r),([s,o])=>y(K(":",o),([a,c])=>y(St(c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[ky(e),t]),$u=n=>y(y(y(K(",",n),([e,t])=>y(K(`
`,t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(K(";",n),([e,t])=>y(K(`
`,t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(K(",",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y(y(K(";",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y(y(K(`
`,n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>[]))))),([e,t])=>[e,t]),bv=(n,e=[])=>y(y($u(n),([t,i])=>y(Mv(i),([r,s])=>[[t,r],s])),([t,i])=>bv(i,[...e,t]),()=>[e,n]),I1=n=>y(y(y(Mv(n),([e,t])=>y(bv(t),([i,r])=>y(y($u(r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[By(e),t]),$f=n=>y(y(K("{",n),([e,t])=>y(I1(t),([i,r])=>y(K("}",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[Gy(e),t]),R1=n=>y($f(n),([e,t])=>[Vy(e),t]),C1=n=>y(y(y(on(n),([e,t])=>y(K("?",t),([i,r])=>y(K(":",r),([s,o])=>y(K("readonly",o),([a,c])=>y(St(c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[e,t],()=>y(y(on(n),([e,t])=>y(K(":",t),([i,r])=>y(K("readonly",r),([s,o])=>y(St(o),([a,c])=>[[e,i,s,a],c])))),([e,t])=>[e,t],()=>y(y(on(n),([e,t])=>y(K("?",t),([i,r])=>y(K(":",r),([s,o])=>y(St(o),([a,c])=>[[e,i,s,a],c])))),([e,t])=>[e,t],()=>y(y(on(n),([e,t])=>y(K(":",t),([i,r])=>y(St(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>[])))),([e,t])=>[Hy(e),t]),nv=n=>y(y(C1(n),([e,t])=>[e,t],()=>y(y(_v(n),([e,t])=>y(St(t),([i,r])=>y(vv(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>[])),([e,t])=>[$y(e),t]),Sv=n=>y(y(y(K("...",n),([e,t])=>y(nv(t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(nv(n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>[])),([e,t])=>[Wy(e),t]),Tv=(n,e=[])=>y(y(K(",",n),([t,i])=>y(Sv(i),([r,s])=>[[t,r],s])),([t,i])=>Tv(i,[...e,t]),()=>[e,n]),P1=n=>y(y(y(Sv(n),([e,t])=>y(Tv(t),([i,r])=>y(y(K(",",r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[qy(e),t]),L1=n=>y(y(K("[",n),([e,t])=>y(P1(t),([i,r])=>y(K("]",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[Xy(e),t]),D1=n=>y(y(on(n),([e,t])=>y(K("?",t),([i,r])=>y(K(":",r),([s,o])=>y(K("readonly",o),([a,c])=>y(St(c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[jy(e),t]),O1=n=>y(y(on(n),([e,t])=>y(K(":",t),([i,r])=>y(K("readonly",r),([s,o])=>y(St(o),([a,c])=>[[e,i,s,a],c])))),([e,t])=>[Ky(e),t]),N1=n=>y(y(on(n),([e,t])=>y(K("?",t),([i,r])=>y(K(":",r),([s,o])=>y(St(o),([a,c])=>[[e,i,s,a],c])))),([e,t])=>[Yy(e),t]),F1=n=>y(y(on(n),([e,t])=>y(K(":",t),([i,r])=>y(St(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[Zy(e),t]),iv=n=>y(y(D1(n),([e,t])=>[e,t],()=>y(O1(n),([e,t])=>[e,t],()=>y(N1(n),([e,t])=>[e,t],()=>y(F1(n),([e,t])=>[e,t],()=>[])))),([e,t])=>[e,t]),Ev=n=>y(y(y(K("...",n),([e,t])=>y(iv(t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(iv(n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>[])),([e,t])=>[Jy(e),t]),wv=(n,e=[])=>y(y(K(",",n),([t,i])=>y(Ev(i),([r,s])=>[[t,r],s])),([t,i])=>wv(i,[...e,t]),()=>[e,n]),Av=n=>y(y(y(Ev(n),([e,t])=>y(wv(t),([i,r])=>y(y(K(",",r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[Qy(e),t]),U1=n=>y(y(K("(",n),([e,t])=>y(Av(t),([i,r])=>y(K(")",r),([s,o])=>y(K("=>",o),([a,c])=>y(St(c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[e_(e),t]),k1=n=>y(y(K("new",n),([e,t])=>y(K("(",t),([i,r])=>y(Av(r),([s,o])=>y(K(")",o),([a,c])=>y(K("=>",c),([l,u])=>y(St(u),([p,h])=>[[e,i,s,a,l,p],h])))))),([e,t])=>[t_(e),t]),B1=n=>y(y(y(K("+",n),([e,t])=>y(K("readonly",t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(K("-",n),([e,t])=>y(K("readonly",t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(K("readonly",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])))),([e,t])=>[n_(e),t]),z1=n=>y(y(y(K("+",n),([e,t])=>y(K("?",t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(K("-",n),([e,t])=>y(K("?",t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(K("?",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])))),([e,t])=>[i_(e),t]),G1=n=>y(y(y(K("as",n),([e,t])=>y(St(t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[r_(e),t]),V1=n=>y(y(K("{",n),([e,t])=>y(B1(t),([i,r])=>y(K("[",r),([s,o])=>y(on(o),([a,c])=>y(K("in",c),([l,u])=>y(St(u),([p,h])=>y(G1(h),([f,d])=>y(K("]",d),([_,g])=>y(z1(g),([x,T])=>y(K(":",T),([v,M])=>y(St(M),([A,b])=>y(av(b),([m,S])=>y(K("}",S),([P,C])=>[[e,i,s,a,l,p,f,_,x,v,A,m,P],C]))))))))))))),([e,t])=>[s_(e),t]),H1=n=>y(on(n),([e,t])=>[o_(e),t]),$1=n=>y(kf(n),([e,t])=>[a_(e),t]),W1=n=>y(Gu(n),([e,t])=>[c_(e),t]),q1=n=>y(y(K("true",n),([e,t])=>[e,t],()=>y(K("false",n),([e,t])=>[e,t],()=>[])),([e,t])=>[l_(e),t]),X1=n=>y(Vu(['"',"'"],n),([e,t])=>[e,t]),j1=n=>y(K("null",n),([e,t])=>[u_(e),t]),K1=n=>y(K("undefined",n),([e,t])=>[void 0,t]),Iv=n=>y(y(yv(n),([e,t])=>y(K(":",t),([i,r])=>y(Wf(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[p_(e),t]),Rv=(n,e=[])=>y(y($u(n),([t,i])=>y(Iv(i),([r,s])=>[[t,r],s])),([t,i])=>Rv(i,[...e,t]),()=>[e,n]),Y1=n=>y(y(y(Iv(n),([e,t])=>y(Rv(t),([i,r])=>y(y($u(r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[h_(e),t]),Cv=n=>y(y(K("{",n),([e,t])=>y(Y1(t),([i,r])=>y(K("}",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[f_(e),t]),Pv=(n,e=[])=>y(y(K(",",n),([t,i])=>y(Wf(i),([r,s])=>[[t,r],s])),([t,i])=>Pv(i,[...e,t]),()=>[e,n]),Z1=n=>y(y(y(Wf(n),([e,t])=>y(Pv(t),([i,r])=>y(y(K(",",r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[d_(e),t]),J1=n=>y(y(K("[",n),([e,t])=>y(Z1(t),([i,r])=>y(K("]",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[m_(e),t]),Wf=n=>y(y($1(n),([e,t])=>[e,t],()=>y(W1(n),([e,t])=>[e,t],()=>y(q1(n),([e,t])=>[e,t],()=>y(X1(n),([e,t])=>[e,t],()=>y(j1(n),([e,t])=>[e,t],()=>y(K1(n),([e,t])=>[e,t],()=>y(Cv(n),([e,t])=>[e,t],()=>y(J1(n),([e,t])=>[e,t],()=>[])))))))),([e,t])=>[e,t]),Q1=n=>y(K("-?(?:0|[1-9][0-9]*)n",n),([e,t])=>[g_(e),t]),eR=n=>y(K(".*",n),([e,t])=>[x_(e),t]),tR=n=>y(K("-?(?:0|[1-9][0-9]*)(?:\\.[0-9]+)?",n),([e,t])=>[y_(e),t]),nR=n=>y(K("-?(?:0|[1-9][0-9]*)",n),([e,t])=>[__(e),t]),iR=n=>y(K("(?!)",n),([e,t])=>[v_(e),t]),rR=n=>y(tv(["-?(?:0|[1-9][0-9]*)n",".*","-?(?:0|[1-9][0-9]*)(?:\\.[0-9]+)?","-?(?:0|[1-9][0-9]*)","(?!)","(",")","$","|"],n),([e,t])=>[M_(e),t]),sR=n=>y(y(Q1(n),([e,t])=>[e,t],()=>y(eR(n),([e,t])=>[e,t],()=>y(tR(n),([e,t])=>[e,t],()=>y(nR(n),([e,t])=>[e,t],()=>y(iR(n),([e,t])=>[e,t],()=>y(oR(n),([e,t])=>[e,t],()=>y(rR(n),([e,t])=>[e,t],()=>[]))))))),([e,t])=>[e,t]),oR=n=>y(y(K("(",n),([e,t])=>y(qf(t),([i,r])=>y(K(")",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[b_(e),t]),Lv=n=>y(y(y(Gf(n),([e,t])=>y(K("|",t),([i,r])=>y(Lv(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y(y(Gf(n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[]))),([e,t])=>[S_(e),t]),Gf=n=>y(y(sR(n),([e,t])=>y(qf(t),([i,r])=>[[e,i],r])),([e,t])=>[T_(e),t]),qf=n=>y(y(Lv(n),([e,t])=>[e,t],()=>y(Gf(n),([e,t])=>[e,t],()=>[])),([e,t])=>[e,t]),s0=n=>y(y(K("^",n),([e,t])=>y(qf(t),([i,r])=>y(K("$",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[E_(e),t]),Dv=(n,e=[])=>y(y(K(",",n),([t,i])=>y(St(i),([r,s])=>[[t,r],s])),([t,i])=>Dv(i,[...e,t]),()=>[e,n]),aR=n=>y(y(y(St(n),([e,t])=>y(Dv(t),([i,r])=>y(y(K(",",r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[w_(e),t]),Ov=n=>y(y(y(K("extends",n),([e,t])=>y(aR(t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[A_(e),t]),cR=n=>y(y(K("interface",n),([e,t])=>y(on(t),([i,r])=>y(Vf(r),([s,o])=>y(Ov(o),([a,c])=>y($f(c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[I_(e),t]),lR=n=>y(y(K("interface",n),([e,t])=>y(on(t),([i,r])=>y(Ov(r),([s,o])=>y($f(o),([a,c])=>[[e,i,s,a],c])))),([e,t])=>[R_(e),t]),uR=n=>y(y(K("type",n),([e,t])=>y(on(t),([i,r])=>y(Vf(r),([s,o])=>y(K("=",o),([a,c])=>y(St(c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[C_(e),t]),pR=n=>y(y(K("type",n),([e,t])=>y(on(t),([i,r])=>y(K("=",r),([s,o])=>y(St(o),([a,c])=>[[e,i,s,a],c])))),([e,t])=>[P_(e),t]),hR=n=>y(y(y(K("export",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[L_(e),t]),Nv=n=>y(y(y(K(";",n),([e,t])=>y(K(`
`,t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(K(";",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y(y(K(`
`,n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>[]))),([e,t])=>[e,t]),Fv=(n,e=[])=>y(y(Nv(n),([t,i])=>y(Xf(i),([r,s])=>[[t,r],s])),([t,i])=>Fv(i,[...e,t]),()=>[e,n]),fR=n=>y(y(y(Xf(n),([e,t])=>y(Fv(t),([i,r])=>y(y(Nv(r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[D_(e),t]),Xf=n=>y(y(hR(n),([e,t])=>y(y(cR(t),([i,r])=>[i,r],()=>y(lR(t),([i,r])=>[i,r],()=>y(uR(t),([i,r])=>[i,r],()=>y(pR(t),([i,r])=>[i,r],()=>[])))),([i,r])=>y(av(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[O_(e),t]),dR=n=>y(y(Xf(n),([e,t])=>y(fR(t),([i,r])=>[[e,i],r])),([e,t])=>[N_(e),t]),Uv=n=>y(y(dR(n),([e,t])=>[e,t],()=>y(b1(n),([e,t])=>[e,t],()=>y(St(n),([e,t])=>[e,t],()=>[]))),([e,t])=>[e,t]);function kv(n){let e=Hf(`\`${n}\``);return w.IsEqual(e.length,2)?e[0]:Sn()}function gR(n){return n.join("|")}function xR(n){return n.slice(1,n.length-1)}function yR(n,e,t){return Fs(e,`${t}${n}`)}function _R(n,e){return Fs(n,`${e}${Qx}`)}function vR(n,e){return Fs(n,`${e}${nu}`)}function MR(n,e){return Fs(n,`${e}${ru}`)}function bR(n,e){return gc(at([mt("false"),mt("true")]),n,e)}function SR(n,e){return Fs(n,`${e}${su}`)}function TR(n,e,t){return Fs(e,`${t}${xR(n)}`)}function ER(n,e,t){let i=xc(n,{});return gc(i,e,t)}function wR(n,e,t){let i=ii(n);return gc(i,e,t)}function Bv(n,e,t,i=[]){return w.ShiftLeft(n,(r,s)=>Bv(s,e,t,[...i,gc(r,[],"")]),()=>Fs(e,`${t}(${gR(i)})`))}function gc(n,e,t){return qn(n)?wR(n.enum,e,t):ti(n)?vR(e,t):It(n)?yR(n.const,e,t):Ir(n)?_R(e,t):zi(n)?bR(e,t):gn(n)?MR(e,t):ni(n)?SR(e,t):rn(n)?TR(n.pattern,e,t):Gv(n)?ER(n.parameters[0],e,t):De(n)?Bv(n.anyOf,e,t):Nx}function Fs(n,e){return w.ShiftLeft(n,(t,i)=>gc(t,i,e),()=>e)}function AR(n){return`^${Fs(n,"")}$`}function zv(n){let e=AR(n);return au(e)}function xc(n,e){return st(n)?G.Update(zv(n),{},e):xu(n,e)}function Vv(n,e,t,i){let r=bi(n,e,t);return xc(r,i)}function xu(n,e={}){return Oe("TemplateLiteral",[n],e)}function Gv(n){return bn(n)&&w.HasPropertyKey(n,"action")&&w.IsEqual(n.action,"TemplateLiteral")}function Hv(n){return xc(n,{})}function IR(n){let e=kv(n);return Hv(e)}function $v(n,e={}){let t=w.IsString(n)?IR(n):Hv(n);return G.Update(t,{},e)}function rn(n){return Le(n,"TemplateLiteral")}var Je={};Bo(Je,{ExtendsFalse:()=>rt,ExtendsTrue:()=>Ee,ExtendsUnion:()=>jf,IsExtendsFalse:()=>RR,IsExtendsTrue:()=>qv,IsExtendsTrueLike:()=>Cr,IsExtendsUnion:()=>Wv,Match:()=>an});function jf(n){return G.Create({"~kind":"ExtendsUnion"},{inferred:n})}function Wv(n){return w.IsObject(n)&&w.HasPropertyKey(n,"~kind")&&w.HasPropertyKey(n,"inferred")&&w.IsEqual(n["~kind"],"ExtendsUnion")&&w.IsObject(n.inferred)}function Ee(n){return G.Create({"~kind":"ExtendsTrue"},{inferred:n})}function qv(n){return w.IsObject(n)&&w.HasPropertyKey(n,"~kind")&&w.HasPropertyKey(n,"inferred")&&w.IsEqual(n["~kind"],"ExtendsTrue")&&w.IsObject(n.inferred)}function rt(){return G.Create({"~kind":"ExtendsFalse"},{})}function RR(n){return w.IsObject(n)&&w.HasPropertyKey(n,"~kind")&&w.IsEqual(n["~kind"],"ExtendsFalse")}function Cr(n){return Wv(n)||qv(n)}function an(n,e,t){return Cr(n)?e(n.inferred):t()}function CR(n,e,t,i){return an(yt(n,t,i),r=>Ee(G.Assign(G.Assign(n,r),{[e]:t})),()=>rt())}function PR(n,e){return Ee(n)}function LR(n,e,t,i,r){return an(yt(n,e,t),s=>an(yt(s,e,i),o=>Ee(o),()=>rt()),()=>an(yt(n,e,r),s=>Ee(s),()=>rt()))}function DR(n,e,t){let i=ii(t);return yt(n,e,i)}function Xv(n,e,t){return w.ShiftLeft(t,(i,r)=>an(yt(n,e,i),s=>Xv(s,e,r),()=>rt()),()=>Ee(n))}function OR(n,e,t){let i=Jn(t);return yt(n,e,i)}function jv(n,e,t){return w.ShiftLeft(t,(i,r)=>an(yt(n,e,i),s=>Ee(s),()=>jv(n,e,r)),()=>rt())}function Rt(n,e,t){return Jt(t)?PR(n,e):nn(t)?LR(n,e,t.if,t.then,t.else):qn(t)?DR(n,e,t.enum):pn(t)?CR(n,t.name,e,t.extends):dt(t)?Xv(n,e,t.allOf):rn(t)?OR(n,e,t.pattern):De(t)?jv(n,e,t.anyOf):un(t)?Ee(n):rt()}function Kv(n,e,t){return pn(t)?Rt(n,e,t):Jt(t)?Ee(n):un(t)?Ee(n):jf(n)}function NR(n,e){let t=ro(n),i=ro(e);return t&&i||!t&&i?!0:!(t&&!i)}function Yv(n,e,t,i){return Kt(i)?NR(e,i)?yt(n,t,i.items):rt():Rt(n,e,i)}function Zv(n,e,t){return Ir(t)?Ee(n):Rt(n,e,t)}function Jv(n,e,t){return zi(t)?Ee(n):Rt(n,e,t)}function FR(n,e,t,i,r){let s=pn(i)?e:i,o=pn(i)?i:e,a=Nn(e),c=Nn(i);return!a&&c?rt():an(yt(n,s,o),l=>yc(l,t,r),()=>rt())}function UR(n,e,t,i){return w.ShiftLeft(i,(r,s)=>FR(n,e,t,r,s),()=>Nn(e)?Ee(n):rt())}function kR(n,e,t){return w.ShiftLeft(e,(i,r)=>UR(n,i,r,t),()=>Ee(n))}function yc(n,e,t){return kR(n,e,t)}function Wu(n,e,t){return Rr(t)?Ee(n):yt(n,e,t)}function Qv(n,e,t,i){return Jt(i)?Ee(n):un(i)?Ee(n):Rn(i)?an(yc(n,e,i.parameters),r=>Wu(r,t,i.instanceType),()=>rt()):rt()}function eM(n,e,t,i,r){return an(yt(n,e,r),()=>yt(n,t,r),()=>yt(n,i,r))}function tM(n,e,t){let i=ii(e);return yt(n,i,t)}function nM(n,e,t,i){return Jt(i)?Ee(n):un(i)?Ee(n):Cn(i)?an(yc(n,e,i.parameters),r=>Wu(r,t,i.returnType),()=>rt()):rt()}function iM(n,e,t){return ti(t)?Ee(n):gn(t)?Ee(n):Rt(n,e,t)}function rM(n,e,t){let i=sn(e);return yt(n,i,t)}function qu(n,e,t){return e===t?Ee(n):rt()}function BR(n,e,t){return It(t)?qu(n,e,t.const):Ir(t)?Ee(n):Rt(n,mt(e),t)}function zR(n,e,t){return It(t)?qu(n,e,t.const):zi(t)?Ee(n):Rt(n,mt(e),t)}function GR(n,e,t){return It(t)?qu(n,e,t.const):gn(t)?Ee(n):Rt(n,mt(e),t)}function VR(n,e,t){return It(t)?qu(n,e,t.const):ni(t)?Ee(n):Rt(n,mt(e),t)}function sM(n,e,t){return w.IsBigInt(e.const)?BR(n,e.const,t):w.IsBoolean(e.const)?zR(n,e.const,t):w.IsNumber(e.const)?GR(n,e.const,t):w.IsString(e.const)?VR(n,e.const,t):Sn()}function oM(n,e,t){return pn(t)?Rt(n,e,t):Ee(n)}function aM(n,e,t){return Wo(t)?Ee(n):Rt(n,e,t)}function cM(n,e,t){return gn(t)?Ee(n):Rt(n,e,t)}function HR(n,e,t){return Nn(e)?Nn(t)?Ee(n):rt():Ee(n)}function $R(n,e,t){return pn(t)&&nr(t.extends)?rt():an(yt(n,e,t),i=>HR(i,e,t),()=>rt())}function WR(n,e){return n.reduce((t,i)=>i in e?Cr(e[i])?{...t,...e[i].inferred}:Sn():Sn(),{})}function qR(n,e,t){let i={};for(let o of w.Keys(t))i[o]=o in e?$R({},e[o],t[o]):Nn(t[o])?pn(t[o])?Ee(G.Assign(n,{[t[o].name]:t[o].extends})):Ee(n):rt();let r=w.Values(i).every(o=>Cr(o)),s=r?WR(w.Keys(i),i):{};return r?Ee(s):rt()}function XR(n,e,t){let i=qR(n,e,t);return Cr(i)?Ee(G.Assign(n,i.inferred)):rt()}function jR(n,e,t){return XR(n,e,t)}function KR(n,e){return w.Keys(e).reduce((t,i)=>({...t,[i]:w.HasPropertyKey(n,i)?De(t[i])?at([...t[i].anyOf,e[i]]):at([n[i],e[i]]):e[i]}),n)}function lM(n,e,t,i){return w.ShiftLeft(e,(r,s)=>an(yt({},n[r],t),o=>lM(n,s,t,KR(i,o)),()=>rt()),()=>Ee(i))}function YR(n,e,t,i){let r=w.Keys(e);return lM(e,r,i,n)}function uM(n,e,t){return jn(t)?YR(n,e,Hi(t),ri(t)):wt(t)?jR(n,e,t.properties):Rt(n,Ze(e),t)}function ZR(n,e){return w.IsEqual(w.Keys(e).length,0)?Ee(n):rt()}function JR(n,e,t,i,r){return yt(n,t,r)}function pM(n,e,t,i){return jn(i)?JR(n,fu(e),t,fu(Hi(i)),ri(i)):wt(i)?ZR(n,i.properties):Jt(i)?Ee(n):un(i)?Ee(n):rt()}function hM(n,e,t){return ni(t)?Ee(n):Rt(n,e,t)}function fM(n,e,t){return Rs(t)?Ee(n):Rt(n,e,t)}function dM(n,e,t){let i=Jn(e);return yt(n,i,t)}function Kf(n,e){return G.Create({"~kind":"Inferrable"},{name:n,type:e},{})}function _c(n){return w.IsObject(n)&&w.HasPropertyKey(n,"~kind")&&w.HasPropertyKey(n,"name")&&w.HasPropertyKey(n,"type")&&w.IsEqual(n["~kind"],"Inferrable")&&w.IsString(n.name)&&w.IsObject(n.type)}function Yf(n){return Ds(n)?pn(n.items)?Kt(n.items.extends)?Kf(n.items.name,n.items.extends.items):un(n.items.extends)?Kf(n.items.name,n.items.extends):void 0:Sn():void 0}function Xu(n){return pn(n)?Kf(n.name,n.extends):void 0}function mM(n,e){let t=[];for(let i of n){if(!Cr(yt({},i,e)))return;t.push(i)}return t}function gM(n,e,t,i){let r=mM(t,i);return w.IsArray(r)?Ee(G.Assign(n,{[e]:xn(r)})):rt()}function ju(n,e,t,i){let r=mM(t,i);return w.IsArray(r)?Ee(G.Assign(n,{[e]:at(r)})):rt()}function QR(n){return[...n].reverse()}function Zf(n,e){return e?QR(n):n}function eC(n){let e=n.length>0?n[0]:void 0,t=bn(e)?Yf(e):void 0;return bn(t)}function tC(n,e,t,i,r,s){return an(yt(n,t,r),o=>xM(o,e,i,s),()=>rt())}function nC(n,e,t,i,r){let s=Yf(i);return _c(s)?gM(n,s.name,Zf(t,e),s.type):w.ShiftLeft(t,(o,a)=>tC(n,e,o,a,i,r),()=>rt())}function iC(n,e,t,i){return w.ShiftLeft(i,(r,s)=>nC(n,e,t,r,s),()=>w.IsEqual(t.length,0)?Ee(n):rt())}function xM(n,e,t,i){return iC(n,e,t,i)}function rC(n,e,t){let i=Us(n,Dt([],[]),t),r=eC(i);return xM(n,r,Zf(e,r),Zf(i,r))}function sC(n,e,t){for(let i of e){let r=yt(n,i,t);if(!Cr(r))return r;n=r.inferred}return Ee(n)}function oC(n,e,t){let i=Xu(t);return _c(i)?ju(n,i.name,e,i.type):sC(n,e,t)}function yM(n,e,t){let i=Us(n,Dt([],[]),e);return Gt(t)?rC(n,i,t.items):Kt(t)?oC(n,i,t.items):Rt(n,xn(i),t)}function _M(n,e,t){return Rr(t)?Ee(n):Jo(t)?Ee(n):Rt(n,e,t)}function vM(n,e,t){return w.ShiftLeft(t,(i,r)=>an(yt(n,e,i),s=>Ee(s),()=>vM(n,e,r)),()=>rt())}function Jf(n,e,t){return w.ShiftLeft(e,(i,r)=>an(vM(n,i,t),s=>Jf(s,r,t),()=>rt()),()=>Ee(n))}function MM(n,e,t){let i=Xu(t);return _c(i)?ju(n,i.name,e,i.type):De(t)?Jf(n,e,t.anyOf):Jf(n,e,[t])}function bM(n,e,t){return pn(t)?Rt(n,e,t):Jt(t)?Ee(n):un(t)?Ee(n):rt()}function SM(n,e,t){return Rr(t)?Ee(n):Rt(n,e,t)}function yt(n,e,t){return Jt(e)?Kv(n,e,t):Kt(e)?Yv(n,e,e.items,t):Ir(e)?Zv(n,e,t):zi(e)?Jv(n,e,t):Rn(e)?Qv(n,e.parameters,e.instanceType,t):nn(e)?eM(n,e.if,e.then,e.else,t):qn(e)?tM(n,e.enum,t):Cn(e)?nM(n,e.parameters,e.returnType,t):ti(e)?iM(n,e,t):dt(e)?rM(n,e.allOf,t):It(e)?sM(n,e,t):nr(e)?oM(n,e,t):Wo(e)?aM(n,e,t):gn(e)?cM(n,e,t):wt(e)?uM(n,e.properties,t):jn(e)?pM(n,Hi(e),ri(e),t):ni(e)?hM(n,e,t):Rs(e)?fM(n,e,t):rn(e)?dM(n,e.pattern,t):Gt(e)?yM(n,e.items,t):Jo(e)?_M(n,e,t):De(e)?MM(n,e.anyOf,t):un(e)?bM(n,e,t):Rr(e)?SM(n,e,t):rt()}function aC(n,e){return sn([...n,Ze(e)])}function Qf(n,e,t){return st(n)?G.Update(aC(n,e),{},t):pc(n,e,t)}function TM(n,e,t,i,r){let s=bi(n,e,t),o=vc(n,e,i);return Qf(s,o,r)}function pc(n,e,t={}){return Oe("Interface",[n,e],t)}function na(n){return bn(n)&&w.HasPropertyKey(n,"action")&&w.IsEqual(n.action,"Interface")}function EM(n,e,t={}){return Qf(n,e,t)}function cC(n,e,t){return n.includes(t)?!0:Mc([...n,t],e,e[t])}function wM(n,e,t){let i=Yl(t);return uo(n,e,i)}function uo(n,e,t){return w.ShiftLeft(t,(i,r)=>Mc(n,e,i)?!0:uo(n,e,r),()=>!1)}function Mc(n,e,t){return mn(t)?cC(n,e,t.$ref):Kt(t)?Mc(n,e,t.items):Rn(t)?uo(n,e,[...t.parameters,t.instanceType]):Cn(t)?uo(n,e,[...t.parameters,t.returnType]):na(t)?wM(n,e,t.parameters[1]):dt(t)?uo(n,e,t.allOf):wt(t)?wM(n,e,t.properties):De(t)?uo(n,e,t.anyOf):Gt(t)?uo(n,e,t.items):jn(t)?Mc(n,e,ri(t)):!1}function AM(n,e,t){return Mc(n,e,t)}function lC(n,e){return e.reduce((t,i)=>AM([i],n,n[i])?[...t,i]:t,[])}function IM(n){let e=Kl(n);return lC(n,e)}function uC(n,e,t){return t.includes(e)?t:e in n?bc(n,n[e],[...t,e]):Sn()}function RM(n,e,t){let i=Yl(e);return ia(n,i,t)}function ia(n,e,t){return e.reduce((i,r)=>bc(n,r,i),t)}function bc(n,e,t){return mn(e)?uC(n,e.$ref,t):Kt(e)?bc(n,e.items,t):Rn(e)?ia(n,[...e.parameters,e.instanceType],t):Cn(e)?ia(n,[...e.parameters,e.returnType],t):na(e)?RM(n,e.parameters[1],t):dt(e)?ia(n,e.allOf,t):wt(e)?RM(n,e.properties,t):De(e)?ia(n,e.anyOf,t):Gt(e)?ia(n,e.items,t):jn(e)?bc(n,ri(e),t):t}function CM(n,e,t){return bc(n,t,[e])}function pC(n){return Vo()}function hC(n){return w.Keys(n).reduce((e,t)=>({...e,[t]:po(n[t])}),{})}function Sc(n){return n.reduce((e,t)=>[...e,po(t)],[])}function po(n){return mn(n)?pC(n.$ref):Kt(n)?Di(po(n.items),Xl(n)):Rn(n)?br(Sc(n.parameters),po(n.instanceType)):Cn(n)?Sr(Sc(n.parameters),po(n.returnType)):dt(n)?pi(Sc(n.allOf)):wt(n)?Ze(hC(n.properties)):jn(n)?hu(Yo(n),po(ri(n))):De(n)?at(Sc(n.anyOf)):Gt(n)?xn(Sc(n.items)):n}function fC(n,e){return e in n?po(n[e]):Fn()}function PM(n){return fC(n.$defs,n.$ref)}function dC(n,e,t){let i=bi(n,Dt([],[]),e),r=vc({},Dt([],[]),t);return sn([...i,Ze(r)])}function mC(n,e){return w.Keys(n).filter(i=>e.includes(i)).reduce((i,r)=>{let s=n[r],o=na(s)?dC(n,s.parameters[0],s.parameters[1]):s;return{...i,[r]:o}},{})}function LM(n,e,t){let i=CM(n,e,t),r=mC(n,i);return Er(r,e)}function DM(n,e){return e in n?mn(n[e])?DM(n,n[e].$ref):n[e]:Ot()}function Pr(n,e){return DM(n,e)}function OM(n){return Wn(n)?PM(n):Zl(n)?Fn():n}function Xn(n,e,t){let i=OM(e),r=OM(t);return yt(n,i,r)}var oc=0,Ku=1,ac=2,lu=3;function cc(n,e){let t=[Xn({},n,e),Xn({},e,n)];return Je.IsExtendsTrueLike(t[0])&&Je.IsExtendsTrueLike(t[1])?oc:Je.IsExtendsTrueLike(t[0])&&Je.IsExtendsFalse(t[1])?ac:Je.IsExtendsFalse(t[0])&&Je.IsExtendsTrueLike(t[1])?lu:Ku}function ed(n,e,t=[],i=e){return w.ShiftLeft(e,(r,s)=>{let o=cc(n,r);return w.IsEqual(o,ac)||w.IsEqual(o,oc)?i:w.IsEqual(o,Ku)?ed(n,s,[...t,r],i):ed(n,s,t,i)},()=>[...t,n])}function gC(n,e,t){let i=Vi(n);return Jt(i)?[i]:un(i)?[i]:nr(i)?Yu(e,t):wt(i)?Yu(e,[...t,i]):Yu(e,ed(i,t))}function Yu(n,e=[]){return w.ShiftLeft(n,(t,i)=>gC(t,i,e),()=>e)}function Lf(n){let e=Yu(n);return Ko(e)}function td(n,e){return G.Update(Vi(n),{},e)}function NM(n,e,t,i){let r=ae(n,e,t);return td(r,i)}function Tc(n,e=[]){return As(n)&&w.IsEqual(n.action,"Conditional")?mn(n.parameters[0])?Tc(n.parameters[2],Tc(n.parameters[3],[...e,n.parameters[0].$ref])):Tc(n.parameters[2],Tc(n.parameters[3],e)):As(n)&&w.IsEqual(n.action,"Mapped")&&As(n.parameters[1])&&w.IsEqual(n.parameters[1].action,"KeyOf")&&mn(n.parameters[1].parameters[0])?[...e,n.parameters[1].parameters[0].$ref]:e}function xC(n,e){return n.reduce((t,i)=>[...t,e.includes(i.name)],[])}function kM(n,e,t=[]){return w.ShiftLeft(n,(i,r)=>w.ShiftLeft(e,(s,o)=>kM(r,o,[...t,[s,i]]),()=>t),()=>t)}function yC(n){return rn(n)?Jn(n.pattern):qn(n)?ii(n.enum):n}function _C(n){let e=yC(n);return De(e)?[...e.anyOf]:[e]}function vC(n,e){return n.reduce((t,i)=>[...t,[...i,e]],[])}function FM(n,e){return e.reduce((t,i)=>[...t,...vC(n,i)],[])}function UM(n){return n.reduce((e,t)=>w.IsEqual(t[0],!0)?FM(e,_C(t[1])):FM(e,[t[1]]),[[]])}function BM(n,e,t){let i=Tc(t),r=xC(n,i),s=kM(e,r);return As(t)&&w.IsEqual(t.action,"Conditional")||As(t)&&w.IsEqual(t.action,"Mapped")?UM(s):[e]}function MC(){return["(not-resolvable)",Ot()]}function bC(){return["(not-generic)",Ot()]}function SC(n,e,t){return[n,Is(e,t)]}function TC(n,e,t){return e in n?zM(n,e,n[e],t):MC()}function zM(n,e,t,i){return Go(t)?SC(e,t.parameters,t.expression):mn(t)?TC(n,t.$ref,i):bC()}function GM(n,e,t){return zM(n,"(anonymous)",e,t)}function EC(n,e,t){if(pn(e)||is(e)||Je.IsExtendsTrueLike(Xn({},e,t)))return;let i={parameter:n,expect:t,actual:e};throw new Error(`Argument for parameter ${n} does not satisfy constraint`,{cause:i})}function VM(n,e,t,i,r){let s=ae(n,e,r);return EC(t,s,i),G.Assign(n,{[t]:s})}function wC(n,e,t,i,r){let s=ae(n,Dt(e.callstack,[]),t.extends),o=ae(n,Dt(e.callstack,[]),t.equals);return w.ShiftLeft(r,(a,c)=>nd(VM(n,e,t.name,s,a),e,i,c),()=>nd(VM(n,e,t.name,s,o),e,i,[]))}function nd(n,e,t,i){return w.ShiftLeft(t,(r,s)=>wC(n,e,r,s,i),()=>n)}function HM(n,e,t,i){return nd(n,e,t,i)}var id=0,rd=0;function AC(){if(!w.IsLessThan(rd,tr.Get().maxInstantiationCount))throw Error("Type instantiation is excessively deep and possibly infinite")}function IC(){AC(),rd++,id++}function RC(){id--,w.IsEqual(id,0)&&(rd=0)}function CC(n){return w.IsGreaterThan(n.callstack.length,0)?n.callstack[n.callstack.length-1]:""}function PC(n,e){return w.IsEqual(CC(n),e)}function LC(n,e){return is(n)&&mn(n.target)&&w.IsEqual(e,n.target.$ref)}function $M(n,e,t,i,r,s){IC();try{let o=HM(n,e,i,s),a=ae(o,Dt([...e.callstack,t.$ref],e.visited),r),c=is(a)?bi(o,Dt([],[]),a.arguments):[];return LC(a,t.$ref)?$M(n,Dt([],[]),t,i,r,c):ae(o,Dt([],[]),a)}finally{RC()}}function DC(n,e,t,i,r,s){return s.reduce((o,a)=>{let c=$M(n,e,t,i,r,a);return[...o,c]},[])}function OC(n,e,t,i,r,s){let o=BM(i,s,r),a=DC(n,e,t,i,r,o);return w.IsEqual(a.length,1)?a[0]:fi(a)}function Zu(n,e,t,i){let r=bi(n,e,i),s=GM(n,t,i),o=s[0],a=s[1];return Go(a)?PC(e,o)?hc(es(o),r):OC(n,e,es(o),a.parameters,a.expression,r):hc(t,r)}function hc(n,e){return G.Create({"~kind":"Call"},{type:"call",target:n,arguments:e},{})}function WM(n,e){return Zu({},Dt([],[]),n,e)}function is(n){return Le(n,"Call")}function NC(n){return G.Discard(n,["~immutable"])}function qM(n,e){return G.Update(NC(n),{},e)}function XM(n,e,t,i){let r=ae(n,e,t);return qM(r,i)}function jM(n,e){return n(e)}function KM(n,e){return w.IsString(e)?mt(jM(n,e)):mt(e)}function YM(n,e){let t=Jn(e);return rs(n,t)}function ZM(n,e){let t=e.map(i=>rs(n,i));return at(t)}function rs(n,e){return It(e)?KM(n,e.const):rn(e)?YM(n,e.pattern):De(e)?ZM(n,e.anyOf):e}function yu(n,e={}){return Oe("Capitalize",[n],e)}function JM(n,e={}){return sd(n,e)}function _u(n,e={}){return Oe("Lowercase",[n],e)}function QM(n,e={}){return od(n,e)}function vu(n,e={}){return Oe("Uncapitalize",[n],e)}function eb(n,e={}){return ad(n,e)}function Mu(n,e={}){return Oe("Uppercase",[n],e)}function tb(n,e={}){return cd(n,e)}var FC=n=>n[0].toUpperCase()+n.slice(1),UC=n=>n.toLowerCase(),kC=n=>n[0].toLowerCase()+n.slice(1),BC=n=>n.toUpperCase();function sd(n,e){return st([n])?G.Update(rs(FC,n),{},e):yu(n,e)}function od(n,e){return st([n])?G.Update(rs(UC,n),{},e):_u(n,e)}function ad(n,e){return st([n])?G.Update(rs(kC,n),{},e):vu(n,e)}function cd(n,e){return st([n])?G.Update(rs(BC,n),{},e):Mu(n,e)}function nb(n,e,t,i){let r=ae(n,e,t);return sd(r,i)}function ib(n,e,t,i){let r=ae(n,e,t);return od(r,i)}function rb(n,e,t,i){let r=ae(n,e,t);return ad(r,i)}function sb(n,e,t,i){let r=ae(n,e,t);return cd(r,i)}function bu(n,e,t,i,r={}){return Oe("Conditional",[n,e,t,i],r)}function ob(n,e,t,i,r={}){return ld({},Dt([],[]),n,e,t,i,r)}function zC(n,e,t,i,r,s){let o=Xn(n,t,i);return Je.IsExtendsUnion(o)?at([ae(o.inferred,e,r),ae(n,e,s)]):Je.IsExtendsTrue(o)?ae(o.inferred,e,r):ae(n,e,s)}function ld(n,e,t,i,r,s,o){return st([t,i])?G.Update(zC(n,e,t,i,r,s),{},o):bu(t,i,r,s,o)}function ab(n,e,t,i,r,s,o){let a=ae(n,e,t),c=ae(n,e,i);return ld(n,e,a,c,r,s,o)}function Su(n,e={}){return Oe("ConstructorParameters",[n],e)}function cb(n,e={}){return ud(n,e)}function GC(n){let e=Rn(n)?n.parameters:[],t=Us({},Dt([],[]),e);return xn(t)}function ud(n,e){return st([n])?G.Update(GC(n),{},e):Su(n,e)}function lb(n,e,t,i){let r=ae(n,e,t);return ud(r,i)}function Tu(n,e,t={}){return Oe("Exclude",[n,e],t)}function ub(n,e,t={}){return Ec(n,e,t)}function Ec(n,e,t){return st([n,e])?G.Update(uu(n,e),{},t):Tu(n,e,t)}function pb(n,e,t,i,r){let s=ae(n,e,t),o=ae(n,e,i);return Ec(s,o,r)}function Eu(n,e,t={}){return Oe("Extract",[n,e],t)}function hb(n,e,t={}){return pd(n,e,t)}function VC(n,e){let t=Xn({},n,e);return Je.IsExtendsTrueLike(t)?[n]:[]}function fb(n,e,t=[]){return w.ShiftLeft(n,(i,r)=>fb(r,e,[...t,...VC(i,e)]),()=>t)}function db(n,e){let t=Vi(n),i=De(t)?t.anyOf:[t],r=fb(i,e);return fi(r)}function pd(n,e,t){return st([n,e])?G.Update(db(n,e),{},t):Eu(n,e,t)}function mb(n,e,t,i,r){let s=ae(n,e,t),o=ae(n,e,i);return pd(s,o,r)}function HC(n){return n.reduce((e,t)=>iu(t)?[...e,mt(t)]:e,[])}function ra(n){let e=HC(n);return at(e)}function fc(n,e,t={}){return Oe("Index",[n,e],t)}function gb(n,e,t={}){let i=w.IsArray(e)?ra(e):e;return hd(n,i,t)}function xb(n,e){let t=Pr(n,e);return Oi(t)}function yb(n,e,t){let i=rr(n,e,t);return Oi(i)}function $C(n,e){let t=w.Keys(n).filter(u=>!w.HasPropertyKey(e,u)),i=w.Keys(e).filter(u=>!w.HasPropertyKey(n,u)),r=w.Keys(n).filter(u=>w.HasPropertyKey(e,u)),s=t.reduce((u,p)=>({...u,[p]:n[p]}),{}),o=i.reduce((u,p)=>({...u,[p]:e[p]}),{}),a=r.reduce((u,p)=>({...u,[p]:cu(n[p],e[p])}),{}),c=G.Assign(s,o);return G.Assign(c,a)}function _b(n){return n.reduce((e,t)=>$C(e,Oi(t)),{})}function vb(n){let e=g0(xn(n));return Oi(e)}function WC(n,e){return w.Keys(n).filter(r=>r in e).reduce((r,s)=>({...r,[s]:_0(n[s],e[s])}),{})}function Mb(n,e){return w.ShiftLeft(n,(t,i)=>Mb(i,WC(e,Oi(t))),()=>e)}function bb(n){return w.ShiftLeft(n,(e,t)=>Mb(t,Oi(e)),()=>Sn())}function Oi(n){return Wn(n)?xb(n.$defs,n.$ref):nn(n)?yb(n.if,n.then,n.else):dt(n)?_b(n.allOf):De(n)?bb(n.anyOf):Gt(n)?vb(n.items):wt(n)?n.properties:{}}function sa(n){let e=Oi(n);return Ze(e)}var qC=new RegExp("^(?:0|[1-9][0-9]*)$");function oa(n){let e=`${n}`;return qC.test(e)?parseInt(e):n}function XC(n){return mt(oa(n))}function Sb(n){return n.map(e=>Tb(e))}function Tb(n){return dt(n)?pi(Sb(n.allOf)):De(n)?at(Sb(n.anyOf)):It(n)?XC(n.const):n}function Eb(n,e){let t=Tb(e),i=Xn({},t,Mi());return Je.IsExtendsTrueLike(i)?n:It(e)&&w.IsEqual(e.const,"length")?Mi():Ot()}function wb(n,e){let t=Pr(n,e);return Si(t)}function Ab(n,e,t){let i=rr(n,e,t);return Si(i)}function Ib(n){let e=ii(n);return Si(e)}function Rb(n){let e=sn(n);return Si(e)}function Cb(n){return[`${n}`]}function Pb(n){let e=Jn(n);return Si(e)}function Lb(n){return n.reduce((e,t)=>[...e,...Si(t)],[])}function Si(n){return Wn(n)?wb(n.$defs,n.$ref):nn(n)?Ab(n.if,n.then,n.else):qn(n)?Ib(n.enum):dt(n)?Rb(n.allOf):It(n)?Cb(n.const):rn(n)?Pb(n.pattern):De(n)?Lb(n.anyOf):[]}function aa(n){return Si(n)}function wc(n,e){return e.map(t=>Ac(n,t))}function Ac(n,e){return Kt(e)?Di(Ac(n,e.items)):Rn(e)?br(wc(n,e.parameters),Ac(n,e.instanceType)):Cn(e)?Sr(wc(n,e.parameters),Ac(n,e.returnType)):Gt(e)?xn(wc(n,e.items)):De(e)?at(wc(n,e.anyOf)):dt(e)?pi(wc(n,e.allOf)):mu(e)?Ze(n):e}function Db(n,e){return Ac(n,e)}function jC(n,e){let t=e in n?n[e]:Ot();return Db(n,t)}function Ob(n,e){return e.reduce((t,i)=>[...t,jC(n,i)],[])}function KC(n,e){let t=aa(e),i=Ob(n,t);return fi(i)}var YC=new RegExp(Ls);function ZC(n){return n.filter(t=>YC.test(t))}function JC(n){let e=Kl(n),t=ZC(e),i=Ob(n,t);return fi(i)}function Nb(n,e){return gn(e)?JC(n):KC(n,e)}function QC(n){return mt(oa(n))}function Fb(n){return n.map(e=>fd(e))}function fd(n){return dt(n)?pi(Fb(n.allOf)):De(n)?at(Fb(n.anyOf)):It(n)?QC(n.const):n}function eP(n,e){return n.reduceRight((t,i,r)=>{let s=Xn({},mt(r),e);return Je.IsExtendsTrueLike(s)?[i,...t]:t},[])}function tP(n,e){let t=fd(e),i=eP(n,t);return Cs(i)}function nP(n){return Cs(n)}function Ub(n,e){return It(e)&&w.IsEqual(e.const,"length")?mt(n.length):gn(e)||ti(e)?nP(n):tP(n,e)}function kb(n,e){return Kt(n)?Eb(n.items,e):wt(n)?Nb(n.properties,e):Gt(n)?Ub(n.items,e):Ot()}function iP(n){return Wn(n)||nn(n)||dt(n)||De(n)?sa(n):n}function hd(n,e,t){return st([n,e])?G.Update(kb(iP(n),e),{},t):fc(n,e,t)}function Bb(n,e,t,i,r){let s=ae(n,e,t),o=ae(n,e,i);return hd(s,o,r)}function wu(n,e={}){return Oe("InstanceType",[n],e)}function zb(n,e={}){return dd(n,e)}function rP(n){return Rn(n)?n.instanceType:Ot()}function dd(n,e){return st([n])?G.Update(rP(n),{},e):wu(n,e)}function Gb(n,e,t,i={}){let r=ae(n,e,t);return dd(r,i)}function dc(n,e={}){return Oe("KeyOf",[n],e)}function Vb(n,e={}){return md(n,e)}function Hb(){return at([Mi(),Gi(),qo()])}function $b(n){return Mi()}function sP(n){return n.reduce((t,i)=>iu(i)?[...t,mt(oa(i))]:Sn(),[])}function Wb(n){let e=w.Keys(n),t=sP(e);return Cs(t)}function qb(n){return Yo(n)}function Xb(n){let e=n.map((t,i)=>mt(i));return Cs(e)}function jb(n){return Jt(n)?Hb():Kt(n)?$b(n.items):wt(n)?Wb(n.properties):jn(n)?qb(n):Gt(n)?Xb(n.items):Ot()}function oP(n){return Wn(n)||nn(n)||dt(n)||De(n)?sa(n):n}function md(n,e){return st([n])?G.Update(jb(oP(n)),{},e):dc(n,e)}function Kb(n,e,t,i){let r=ae(n,e,t);return md(r,i)}function uc(n,e,t,i,r={}){return Oe("Mapped",[n,e,t,i],r)}function Yb(n,e,t,i,r={}){return gd({},Dt([],[]),n,e,t,i,r)}function aP(n){let e=Jn(n);return Ju(e)}function cP(n){return n.reduce((e,t)=>[...e,...Ju(t)],[])}function lP(n){let e=ii(n);return Ju(e)}function uP(n){return w.IsNumber(n)?[mt(`${n}`)]:[mt(n)]}function Ju(n){return qn(n)?lP(n.enum):It(n)?uP(n.const):rn(n)?aP(n.pattern):De(n)?cP(n.anyOf):[n]}function Zb(n){return Ju(n)}function pP(n){return rn(n)?Jn(n.pattern):n}function hP(n,e,t,i,r,s){let o=G.Assign(n,{[t.name]:i}),a=ae(o,e,r),c=pP(a),l=ae(o,e,s);return t0(c)||n0(c)?{[c.const]:l}:{}}function fP(n,e,t,i,r,s){return i.reduce((o,a)=>[...o,hP(n,e,t,a,r,s)],[])}function dP(n){return n.reduce((e,t)=>[...e,Ze(t)],[])}function Jb(n,e,t,i,r,s){let o=Zb(i),a=fP(n,e,t,o,r,s),c=dP(a);return sn(c)}function gd(n,e,t,i,r,s,o){return st([i])?G.Update(Jb(n,e,t,i,r,s),{},o):uc(t,i,r,s,o)}function Qb(n,e,t,i,r,s,o){let a=ae(n,e,i);return gd(n,e,t,a,r,s,o)}function mP(n,e,t){let i=G.Assign(n,e);return w.Keys(e).filter(s=>t.includes(s)).reduce((s,o)=>({...s,[o]:LM(i,o,e[o])}),{})}function gP(n,e,t){let i=G.Assign(n,e);return w.Keys(e).filter(s=>!t.includes(s)).reduce((s,o)=>({...s,[o]:ae(i,Dt([],[]),e[o])}),{})}function xP(n,e,t){let i=IM(e),r=mP(n,e,i),s=gP(n,e,i),o={...r,...s};return G.Update(o,{},t)}function Qu(n,e,t,i){return xP(n,t,i)}function Au(n,e={}){return Oe("NonNullable",[n],e)}function eS(n,e={}){return xd(n,e)}function yP(n){let e=at([$o(),Zo()]);return Ec(n,e,{})}function xd(n,e){return st([n])?G.Update(yP(n),{},e):Au(n,e)}function tS(n,e,t,i){let r=ae(n,e,t);return xd(r,i)}function Iu(n,e,t={}){return Oe("Omit",[n,e],t)}function nS(n,e,t={}){let i=w.IsArray(e)?ra(e):e;return yd(n,i,t)}function ep(n){let e=sa(n);return wt(e)?e.properties:Sn()}function _P(n,e){return w.Keys(n).reduce((i,r)=>e.includes(r)?i:{...i,[r]:n[r]},{})}function iS(n,e){let t=ep(n),i=aa(e),r=_P(t,i);return Ze(r)}function yd(n,e,t){return st([n,e])?G.Update(iS(n,e),{},t):Iu(n,e,t)}function rS(n,e,t,i,r){let s=ae(n,e,t),o=ae(n,e,i);return yd(s,o,r)}function Ru(n,e={}){return Oe("Parameters",[n],e)}function sS(n,e={}){return _d(n,e)}function vP(n){let e=Cn(n)?n.parameters:[],t=Us({},Dt([],[]),e);return xn(t)}function _d(n,e){return st([n])?G.Update(vP(n),{},e):Ru(n,e)}function oS(n,e,t,i){let r=ae(n,e,t);return _d(r,i)}function Cu(n,e={}){return Oe("Partial",[n],e)}function aS(n,e={}){return vd(n,e)}function cS(n,e){let t=Pr(n,e),i=Lr(t);return Er(G.Assign(n,{[e]:i}),e)}function lS(n,e,t){let i=rr(n,e,t);return Lr(i)}function uS(n){let e=sn(n);return Lr(e)}function pS(n){let e=n.map(t=>Lr(t));return at(e)}function hS(n){let e=w.Keys(n).reduce((i,r)=>({...i,[r]:jl(n[r])}),{});return Ze(e)}function Lr(n){return Wn(n)?cS(n.$defs,n.$ref):nn(n)?lS(n.if,n.then,n.else):dt(n)?uS(n.allOf):De(n)?pS(n.anyOf):wt(n)?hS(n.properties):Ze({})}function vd(n,e){return st([n])?G.Update(Lr(n),{},e):Cu(n,e)}function fS(n,e,t,i){let r=ae(n,e,t);return vd(r,i)}function Pu(n,e,t={}){return Oe("Pick",[n,e],t)}function dS(n,e,t={}){let i=w.IsArray(e)?ra(e):e;return Md(n,i,t)}function MP(n,e){return w.Keys(n).reduce((i,r)=>e.includes(r)?G.Assign(i,{[r]:n[r]}):i,{})}function mS(n,e){let t=ep(n),i=aa(e),r=MP(t,i);return Ze(r)}function Md(n,e,t){return st([n,e])?G.Update(mS(n,e),{},t):Pu(n,e,t)}function gS(n,e,t,i,r){let s=ae(n,e,t),o=ae(n,e,i);return Md(s,o,r)}function Lu(n,e={}){return Oe("ReadonlyObject",[n],e)}function bd(n,e={}){return Sd(n,e)}var xS=bd;function yS(n){return Ho(Di(n))}function _S(n,e){let t=Pr(n,e),i=Dr(t);return Er(G.Assign(n,{[e]:i}),e)}function vS(n,e,t){let i=rr(n,e,t);return Dr(i)}function MS(n){let e=sn(n);return Dr(e)}function bS(n){let e=w.Keys(n).reduce((i,r)=>({...i,[r]:eu(n[r])}),{});return Ze(e)}function SS(n){return Ho(xn(n))}function TS(n){let e=n.map(t=>Dr(t));return at(e)}function Dr(n){return Kt(n)?yS(n.items):Wn(n)?_S(n.$defs,n.$ref):nn(n)?vS(n.if,n.then,n.else):dt(n)?MS(n.allOf):wt(n)?bS(n.properties):Gt(n)?SS(n.items):De(n)?TS(n.anyOf):n}function Sd(n,e){return st([n])?G.Update(Dr(n),{},e):Lu(n)}function ES(n,e,t,i){let r=ae(n,e,t);return Sd(r,i)}function wS(n,e,t,i){return e.visited.includes(i)?t:i in n?ae(n,Dt(e.callstack,[...e.visited,i]),n[i]):t}function AS(n,e){let t=Pr(n,e),i=Or(t);return Er(G.Assign(n,{[e]:i}),e)}function IS(n,e,t){let i=rr(n,e,t);return Or(i)}function RS(n){let e=sn(n);return Or(e)}function CS(n){let e=n.map(t=>Or(t));return at(e)}function F_(n,e={}){return Oe("RemoveOptional",[n],e)}function PS(n,e={}){return ao(n,e)}function LS(n){let e=w.Keys(n).reduce((i,r)=>({...i,[r]:PS(n[r])}),{});return Ze(e)}function Or(n){return Wn(n)?AS(n.$defs,n.$ref):nn(n)?IS(n.if,n.then,n.else):dt(n)?RS(n.allOf):De(n)?CS(n.anyOf):wt(n)?LS(n.properties):Ze({})}function Du(n,e={}){return Oe("Required",[n],e)}function DS(n,e={}){return Td(n,e)}function Td(n,e){return st([n])?G.Update(Or(n),{},e):Du(n,e)}function OS(n,e,t,i){let r=ae(n,e,t);return Td(r,i)}function Ou(n,e={}){return Oe("ReturnType",[n],e)}function NS(n,e={}){return Ed(n,e)}function bP(n){return Cn(n)?n.returnType:Ot()}function Ed(n,e){return st([n])?G.Update(bP(n),{},e):Ou(n,e)}function FS(n,e,t,i={}){let r=ae(n,e,t);return Ed(r,i)}function Nu(n,e){return Oe("With",[n,e],{})}function US(n,e){return wd(n,e)}function wd(n,e){return st([n])?G.Update(n,{},e):Nu(n,e)}function kS(n,e,t,i){let r=ae(n,e,t);return wd(r,i)}function SP(n){return Ds(n)?Gt(n.items)?Ad(n.items.items):pn(n.items)?[n]:mn(n.items)?[n]:[Ot()]:[n]}function Ad(n){return n.reduce((t,i)=>[...t,...SP(i)],[])}function Dt(n,e){return{callstack:n,visited:e}}function st(n){return w.ShiftLeft(n,(e,t)=>mn(e)?!1:st(t),()=>!0)}function vc(n,e,t){return w.Keys(t).reduce((i,r)=>({...i,[r]:ae(n,e,t[r])}),{})}function Us(n,e,t){let i=bi(n,e,t);return Ad(i)}function bi(n,e,t){return t.map(i=>ae(n,e,i))}function TP(n,e){let t=Nn(n)?Mr(e,{}):e,i=ts(n)?vr(t,{}):t;return ro(n)?Ic(i,{}):i}function EP(n,e,t,i,r){return w.IsEqual(t,"AddImmutable")?BS(n,e,i[0],r):w.IsEqual(t,"RemoveImmutable")?XM(n,e,i[0],r):w.IsEqual(t,"AddReadonly")?Px(n,e,i[0],r):w.IsEqual(t,"RemoveReadonly")?y0(n,e,i[0],r):w.IsEqual(t,"AddOptional")?Lx(n,e,i[0],r):w.IsEqual(t,"RemoveOptional")?x0(n,e,i[0],r):w.IsEqual(t,"Capitalize")?nb(n,e,i[0],r):w.IsEqual(t,"Conditional")?ab(n,e,i[0],i[1],i[2],i[3],r):w.IsEqual(t,"ConstructorParameters")?lb(n,e,i[0],r):w.IsEqual(t,"Evaluate")?NM(n,e,i[0],r):w.IsEqual(t,"Exclude")?pb(n,e,i[0],i[1],r):w.IsEqual(t,"Extract")?mb(n,e,i[0],i[1],r):w.IsEqual(t,"Index")?Bb(n,e,i[0],i[1],r):w.IsEqual(t,"InstanceType")?Gb(n,e,i[0],r):w.IsEqual(t,"Interface")?TM(n,e,i[0],i[1],r):w.IsEqual(t,"KeyOf")?Kb(n,e,i[0],r):w.IsEqual(t,"Lowercase")?ib(n,e,i[0],r):w.IsEqual(t,"Mapped")?Qb(n,e,i[0],i[1],i[2],i[3],r):w.IsEqual(t,"Module")?Qu(n,e,i[0],r):w.IsEqual(t,"NonNullable")?tS(n,e,i[0],r):w.IsEqual(t,"Pick")?gS(n,e,i[0],i[1],r):w.IsEqual(t,"Parameters")?oS(n,e,i[0],r):w.IsEqual(t,"Partial")?fS(n,e,i[0],r):w.IsEqual(t,"Omit")?rS(n,e,i[0],i[1],r):w.IsEqual(t,"ReadonlyObject")?ES(n,e,i[0],r):w.IsEqual(t,"Record")?N0(n,e,i[0],i[1],r):w.IsEqual(t,"Required")?OS(n,e,i[0],r):w.IsEqual(t,"ReturnType")?FS(n,e,i[0],r):w.IsEqual(t,"TemplateLiteral")?Vv(n,e,i[0],r):w.IsEqual(t,"Uncapitalize")?rb(n,e,i[0],r):w.IsEqual(t,"Uppercase")?sb(n,e,i[0],r):w.IsEqual(t,"With")?kS(n,e,i[0],i[1]):Oe(t,i,r)}function wP(n,e,t){let i=mn(t)?wS(n,e,t,t.$ref):Kt(t)?Di(ae(n,e,t.items),Xl(t)):is(t)?Zu(n,e,t.target,t.arguments):Rn(t)?br(bi(n,e,t.parameters),ae(n,e,t.instanceType),Dx(t)):Cn(t)?Sr(bi(n,e,t.parameters),ae(n,e,t.returnType),Ox(t)):nn(t)?io(ae(n,e,t.if),ae(n,e,t.then),ae(n,e,t.else),zx(t)):dt(t)?pi(bi(n,e,t.allOf),Wx(t)):wt(t)?Ze(vc(n,e,t.properties),kx(t)):jn(t)?F0(Hi(t),ae(n,e,ri(t))):Ds(t)?co(ae(n,e,t.items)):Gt(t)?xn(Us(n,e,t.items),m0(t)):De(t)?at(bi(n,e,t.anyOf),r0(t)):t;return TP(t,i)}function ae(n,e,t){return As(t)?EP(n,e,t.action,t.parameters,t.options):wP(n,e,t)}function Id(n,e){return ae(n,Dt([],[]),e)}function Ic(n,e){return G.Update(n,{"~immutable":!0},e)}function BS(n,e,t,i){let r=ae(n,e,t);return Ic(r,i)}function U_(n,e={}){return Oe("AddImmutable",[n],e)}function Ho(n,e={}){return Ic(n,e)}function k_(n,e={}){return Oe("RemoveReadonly",[n],e)}function B_(n,e={}){return Oe("Evaluate",[n],e)}function zS(n,e={}){return td(n,e)}function z_(n,e={}){return Oe("Module",[n],e)}function GS(n,e={}){return Qu({},Dt([],[]),n,e)}function VS(...n){let[e,t,i]=wr.Match(n,{2:(o,a)=>w.IsString(o)?[{},o,a]:[o,a,{}],3:(o,a,c)=>[o,a,c],1:o=>[{},o,{}]}),r=Uv(t),s=w.IsArray(r)&&w.IsEqual(r.length,2)?ae(e,Dt([],[]),r[0]):Ot();return G.Update(s,{},i)}var me={};Bo(me,{Any:()=>Vo,Array:()=>Di,BigInt:()=>ic,Boolean:()=>tu,Call:()=>WM,Capitalize:()=>JM,Codec:()=>Ql,Conditional:()=>ob,Constructor:()=>br,ConstructorParameters:()=>cb,Cyclic:()=>Er,Decode:()=>jx,DecodeBuilder:()=>nc,Dependent:()=>io,Encode:()=>Kx,EncodeBuilder:()=>tc,Enum:()=>$x,Evaluate:()=>zS,Exclude:()=>ub,Extends:()=>Xn,ExtendsResult:()=>Je,Extract:()=>hb,Function:()=>Sr,Generic:()=>Is,Identifier:()=>rc,Immutable:()=>Yx,Index:()=>gb,Infer:()=>ec,InstanceType:()=>zb,Instantiate:()=>Id,Integer:()=>so,Interface:()=>EM,Intersect:()=>pi,IsAny:()=>Jt,IsArray:()=>Kt,IsBigInt:()=>Ir,IsBoolean:()=>zi,IsCall:()=>is,IsCodec:()=>Jl,IsConstructor:()=>Rn,IsCyclic:()=>Wn,IsDependent:()=>nn,IsEnum:()=>qn,IsEnumValue:()=>Hx,IsFunction:()=>Cn,IsGeneric:()=>Go,IsIdentifier:()=>e0,IsImmutable:()=>ro,IsInfer:()=>pn,IsInteger:()=>ti,IsIntersect:()=>dt,IsKind:()=>Le,IsLiteral:()=>It,IsNever:()=>nr,IsNull:()=>Wo,IsNumber:()=>gn,IsObject:()=>wt,IsOptional:()=>Nn,IsParameter:()=>i0,IsReadonly:()=>ts,IsRecord:()=>jn,IsRef:()=>mn,IsRefine:()=>If,IsRest:()=>Ds,IsSchema:()=>bn,IsString:()=>ni,IsSymbol:()=>Rs,IsTemplateLiteral:()=>rn,IsThis:()=>mu,IsTuple:()=>Gt,IsUndefined:()=>Jo,IsUnion:()=>De,IsUnknown:()=>un,IsUnsafe:()=>Zl,IsVoid:()=>Rr,KeyOf:()=>Vb,Literal:()=>mt,Lowercase:()=>QM,Mapped:()=>Yb,Module:()=>GS,Never:()=>Ot,NonNullable:()=>eS,Null:()=>$o,Number:()=>Mi,Object:()=>Ze,Omit:()=>nS,Optional:()=>Fx,Parameter:()=>oo,Parameters:()=>sS,Partial:()=>aS,Pick:()=>dS,Readonly:()=>Zx,ReadonlyObject:()=>bd,ReadonlyType:()=>xS,Record:()=>hu,RecordKey:()=>Yo,RecordPattern:()=>Hi,RecordValue:()=>ri,Ref:()=>es,Refine:()=>Jx,Required:()=>DS,Rest:()=>co,ReturnType:()=>NS,Script:()=>VS,String:()=>Gi,Symbol:()=>qo,TemplateLiteral:()=>$v,This:()=>du,Tuple:()=>xn,Uncapitalize:()=>eb,Undefined:()=>Zo,Union:()=>at,Unknown:()=>Fn,Unsafe:()=>Bx,Uppercase:()=>tb,Void:()=>gu,With:()=>US});var HS=me.Object({cameraPosition:me.Array(me.Number(),{minItems:3,maxItems:3}),cameraTarget:me.Array(me.Number(),{minItems:3,maxItems:3}),boundingBox:me.Optional(me.Object({min:me.Array(me.Number(),{minItems:3,maxItems:3}),max:me.Array(me.Number(),{minItems:3,maxItems:3})})),vertexCount:me.Optional(me.Integer({minimum:0})),triangleCount:me.Optional(me.Integer({minimum:0})),materialColors:me.Optional(me.Array(me.Object({name:me.String(),hex:me.String()}),{maxItems:64}))}),AP=me.Object({id:me.String(),name:me.String(),format:me.String(),sizeBytes:me.Number(),openedAt:me.String(),stored:me.Boolean(),snapshots:me.Integer(),filePath:me.Optional(me.String())}),Rd=Sf({pluginId:"model3d",operations:{"models.list":{kind:"query",description:"List 3D models known to this OpenClaw installation: ones opened in the 3D Viewer panel or uploaded to the server. Returns id, name, format, size, whether the file bytes are stored server-side, and snapshot count.",input:me.Object({},{additionalProperties:!1}),output:me.Object({models:me.Array(AP)}),tool:{name:"model3d_list",label:"List 3D models"}},"model.latest":{kind:"query",description:"Get the most recent viewer snapshot of a 3D model: the absolute file path of the rendered PNG plus camera and mesh metadata. To see the model as the user framed it, open the image at snapshotPath with your image/vision tool, then comment using the metadata (camera angle, bounding box, vertex count).",input:me.Object({modelId:me.Optional(me.String({maxLength:128}))}),output:me.Object({found:me.Boolean(),modelId:me.Optional(me.String()),snapshotPath:me.Optional(me.String()),metadata:me.Optional(HS),message:me.Optional(me.String())}),tool:{name:"model3d_view",label:"View latest 3D model snapshot"}},"model.register":{kind:"action",description:"Register a 3D model opened in the viewer with metadata only (bytes stay on the client machine). Use from the viewer panel; not for agents.",input:me.Object({name:me.String({maxLength:200}),format:me.String({maxLength:32}),sizeBytes:me.Number({minimum:0})}),output:me.Object({ok:me.Boolean(),modelId:me.String()})},"model.upload":{kind:"action",description:"Store 3D model file bytes in this installation's state so the model can be reopened from any device. Capped by maxUploadMiB config.",input:me.Object({name:me.String({maxLength:200}),format:me.String({maxLength:32}),sizeBytes:me.Number({minimum:0}),dataBase64:me.String({maxLength:16e6})}),output:me.Object({ok:me.Boolean(),modelId:me.String(),stored:me.Boolean(),error:me.Optional(me.String())})},"model.snapshot.submit":{kind:"action",description:"Store a rendered PNG snapshot plus camera/mesh metadata from the 3D Viewer panel so the agent can look at the model at the angle the user framed.",input:me.Object({name:me.String({maxLength:200}),format:me.String({maxLength:32}),pngBase64:me.String({maxLength:8e6}),metadata:HS}),output:me.Object({ok:me.Boolean(),modelId:me.String(),snapshotPath:me.String(),error:me.Optional(me.String())})},"model.remove":{kind:"action",description:"Remove a model entry and its stored snapshots and file bytes from the registry.",input:me.Object({modelId:me.String({maxLength:128})}),output:me.Object({ok:me.Boolean(),removed:me.Boolean()})}},events:{}});var js={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ks={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},kT=0,ym=1,BT=2;var ml=1,zT=2,ka=3,Wr=0,_i=1,Ai=2,Po=0,Ba=1,_m=2,vm=3,Mm=4,GT=5;var Lo=100,VT=101,HT=102,$T=103,WT=104,qT=200,XT=201,jT=202,KT=203,bm=204,Sm=205,YT=206,ZT=207,JT=208,QT=209,eE=210,tE=211,nE=212,iE=213,rE=214,Np=0,Fp=1,Up=2,Sa=3,kp=4,Bp=5,zp=6,Gp=7,gl=0,sE=1,oE=2,qr=0,Tm=1,Em=2,wm=3,Am=4,Im=5,Rm=6,Cm=7,nm="attached",aE="detached",Pm=300,bs=301,Ys=302,Do=303,xl=304,lr=1e3,mi=1001,Ta=1002,Yt=1003,za=1004;var yl=1005;var kn=1006,oh=1007;var Xr=1008;var Ii=1009,Lm=1010,Dm=1011,Ga=1012,ah=1013,mr=1014,vi=1015,gr=1016,ch=1017,lh=1018,Oo=1020,Om=35902,Nm=35899,Fm=1021,Um=1022,Xi=1023,kr=1026,jr=1027,uh=1028,ph=1029,Zs=1030,hh=1031;var fh=1033,_l=33776,vl=33777,Ml=33778,bl=33779,dh=35840,mh=35841,gh=35842,xh=35843,yh=36196,_h=37492,vh=37496,Mh=37488,bh=37489,Sl=37490,Sh=37491,Th=37808,Eh=37809,wh=37810,Ah=37811,Ih=37812,Rh=37813,Ch=37814,Ph=37815,Lh=37816,Dh=37817,Oh=37818,Nh=37819,Fh=37820,Uh=37821,kh=36492,Bh=36494,zh=36495,Gh=36283,Vh=36284,Tl=36285,Hh=36286;var yo=2300,_o=2301,Dp=2302,im=2303,rm=2400,sm=2401,om=2402,cE=2500;var km=0,El=1,Va=2,lE=3200;var Ha=0,uE=1,Ss="",gt="srgb",gi="srgb-linear",Vc="linear",Vt="srgb";var Op=7680;var pE=519,hE=512,fE=513,dE=514,Bm=515,mE=516,gE=517,zm=518,Gm=519,Vm=35044;var Hm="300 es",Wi=2e3,Ea=2001;function IP(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var RP={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(RP.Float16Array=Float16Array);function CP(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function wa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function xE(){let n=wa("canvas");return n.style.display="block",n}var $S={},Aa=null;function Hc(...n){let e="THREE."+n.shift();Aa?Aa("log",e,...n):console.log(e,...n)}function yE(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ve(...n){n=yE(n);let e="THREE."+n.shift();if(Aa)Aa("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Qe(...n){n=yE(n);let e="THREE."+n.shift();if(Aa)Aa("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function qi(...n){let e=n.join(" ");e in $S||($S[e]=!0,Ve(...n))}function _E(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var vE={[Np]:Np,[Up]:zp,[kp]:kp,[Sa]:Bp,[Fp]:Fp,[zp]:Up,[Gp]:Gp,[Bp]:Sa},ur=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},si=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],WS=1234567,zc=Math.PI/180,vo=180/Math.PI;function Kr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(si[n&255]+si[n>>8&255]+si[n>>16&255]+si[n>>24&255]+"-"+si[e&255]+si[e>>8&255]+"-"+si[e>>16&15|64]+si[e>>24&255]+"-"+si[t&63|128]+si[t>>8&255]+"-"+si[t>>16&255]+si[t>>24&255]+si[i&255]+si[i>>8&255]+si[i>>16&255]+si[i>>24&255]).toLowerCase()}function ct(n,e,t){return Math.max(e,Math.min(t,n))}function $m(n,e){return(n%e+e)%e}function PP(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function LP(n,e,t){return n!==e?(t-n)/(e-n):0}function Gc(n,e,t){return(1-t)*n+t*e}function DP(n,e,t,i){return Gc(n,e,1-Math.exp(-t*i))}function OP(n,e=1){return e-Math.abs($m(n,e*2)-e)}function NP(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function FP(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function UP(n,e){return n+Math.floor(Math.random()*(e-n+1))}function kP(n,e){return n+Math.random()*(e-n)}function BP(n){return n*(.5-Math.random())}function zP(n){n!==void 0&&(WS=n);let e=WS+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function GP(n){return n*zc}function VP(n){return n*vo}function HP(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function $P(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function wl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function WP(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),u=o((e+i)/2),p=s((e-i)/2),h=o((e-i)/2),f=s((i-e)/2),d=o((i-e)/2);switch(r){case"XYX":n.set(a*u,c*p,c*h,a*l);break;case"YZY":n.set(c*h,a*u,c*p,a*l);break;case"ZXZ":n.set(c*p,c*h,a*u,a*l);break;case"XZX":n.set(a*u,c*d,c*f,a*l);break;case"YXY":n.set(c*f,a*u,c*d,a*l);break;case"ZYZ":n.set(c*d,c*f,a*u,a*l);break;default:Ve("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function $h(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wm(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=$h(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function qm(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=$h(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var _n={DEG2RAD:zc,RAD2DEG:vo,generateUUID:Kr,clamp:ct,euclideanModulo:$m,mapLinear:PP,inverseLerp:LP,lerp:Gc,damp:DP,pingpong:OP,smoothstep:NP,smootherstep:FP,randInt:UP,randFloat:kP,randFloatSpread:BP,seededRandom:zP,degToRad:GP,radToDeg:VP,isPowerOfTwo:HP,ceilPowerOfTwo:$P,floorPowerOfTwo:wl,setQuaternionFromProperEuler:WP,normalize:qm,denormalize:Wm},Ne=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},At=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],p=i[r+3],h=s[o+0],f=s[o+1],d=s[o+2],_=s[o+3];if(p!==_||c!==h||l!==f||u!==d){let g=c*h+l*f+u*d+p*_;g<0&&(h=-h,f=-f,d=-d,_=-_,g=-g);let x=1-a;if(g<.9995){let T=Math.acos(g),v=Math.sin(T);x=Math.sin(x*T)/v,a=Math.sin(a*T)/v,c=c*x+h*a,l=l*x+f*a,u=u*x+d*a,p=p*x+_*a}else{c=c*x+h*a,l=l*x+f*a,u=u*x+d*a,p=p*x+_*a;let T=1/Math.sqrt(c*c+l*l+u*u+p*p);c*=T,l*=T,u*=T,p*=T}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],p=s[o],h=s[o+1],f=s[o+2],d=s[o+3];return e[t]=a*d+u*p+c*f-l*h,e[t+1]=c*d+u*h+l*p-a*f,e[t+2]=l*d+u*f+a*h-c*p,e[t+3]=u*d-a*p-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),p=a(s/2),h=c(i/2),f=c(r/2),d=c(s/2);switch(o){case"XYZ":this._x=h*u*p+l*f*d,this._y=l*f*p-h*u*d,this._z=l*u*d+h*f*p,this._w=l*u*p-h*f*d;break;case"YXZ":this._x=h*u*p+l*f*d,this._y=l*f*p-h*u*d,this._z=l*u*d-h*f*p,this._w=l*u*p+h*f*d;break;case"ZXY":this._x=h*u*p-l*f*d,this._y=l*f*p+h*u*d,this._z=l*u*d+h*f*p,this._w=l*u*p-h*f*d;break;case"ZYX":this._x=h*u*p-l*f*d,this._y=l*f*p+h*u*d,this._z=l*u*d-h*f*p,this._w=l*u*p+h*f*d;break;case"YZX":this._x=h*u*p+l*f*d,this._y=l*f*p+h*u*d,this._z=l*u*d-h*f*p,this._w=l*u*p-h*f*d;break;case"XZY":this._x=h*u*p-l*f*d,this._y=l*f*p-h*u*d,this._z=l*u*d+h*f*p,this._w=l*u*p+h*f*d;break;default:Ve("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],p=t[10],h=i+a+p;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(i>a&&i>p){let f=2*Math.sqrt(1+i-a-p);this._w=(u-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>p){let f=2*Math.sqrt(1+a-i-p);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+p-i-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qS.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qS.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),u=2*(a*t-s*r),p=2*(s*i-o*t);return this.x=t+c*l+o*p-a*u,this.y=i+c*u+a*l-s*p,this.z=r+c*p+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Cd.copy(this).projectOnVector(e),this.sub(Cd)}reflect(e){return this.sub(Cd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cd=new O,qS=new At,it=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],p=i[7],h=i[2],f=i[5],d=i[8],_=r[0],g=r[3],x=r[6],T=r[1],v=r[4],M=r[7],A=r[2],b=r[5],m=r[8];return s[0]=o*_+a*T+c*A,s[3]=o*g+a*v+c*b,s[6]=o*x+a*M+c*m,s[1]=l*_+u*T+p*A,s[4]=l*g+u*v+p*b,s[7]=l*x+u*M+p*m,s[2]=h*_+f*T+d*A,s[5]=h*g+f*v+d*b,s[8]=h*x+f*M+d*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],p=u*o-a*l,h=a*c-u*s,f=l*s-o*c,d=t*p+i*h+r*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/d;return e[0]=p*_,e[1]=(r*l-u*i)*_,e[2]=(a*i-r*o)*_,e[3]=h*_,e[4]=(u*t-r*c)*_,e[5]=(r*s-a*t)*_,e[6]=f*_,e[7]=(i*c-l*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return qi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pd.makeScale(e,t)),this}rotate(e){return qi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pd.makeRotation(-e)),this}translate(e,t){return qi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pd=new it,XS=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jS=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qP(){let n={enabled:!0,workingColorSpace:gi,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Vt&&(r.r=ps(r.r),r.g=ps(r.g),r.b=ps(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Vt&&(r.r=ba(r.r),r.g=ba(r.g),r.b=ba(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ss?Vc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[gi]:{primaries:e,whitePoint:i,transfer:Vc,toXYZ:XS,fromXYZ:jS,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gt},outputColorSpaceConfig:{drawingBufferColorSpace:gt}},[gt]:{primaries:e,whitePoint:i,transfer:Vt,toXYZ:XS,fromXYZ:jS,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gt}}}),n}var nt=qP();function ps(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ba(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ca,Vp=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ca===void 0&&(ca=wa("canvas")),ca.width=e.width,ca.height=e.height;let r=ca.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ca}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=wa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ps(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ps(t[i]/255)*255):t[i]=ps(t[i]);return{data:t,width:e.width,height:e.height}}else return Ve("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},XP=0,Ia=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:XP++}),this.uuid=Kr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ld(r[o].image)):s.push(Ld(r[o]))}else s=Ld(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Ld(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Vp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ve("Texture: Unable to serialize Texture."),{})}var jP=0,Dd=new O,Ln=class n extends ur{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=mi,r=mi,s=kn,o=Xr,a=Xi,c=Ii,l=n.DEFAULT_ANISOTROPY,u=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jP++}),this.uuid=Kr(),this.name="",this.source=new Ia(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dd).x}get height(){return this.source.getSize(Dd).y}get depth(){return this.source.getSize(Dd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ve(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ve(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lr:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case Ta:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case lr:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case Ta:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=Pm;Ln.DEFAULT_ANISOTROPY=1;var ht=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ct(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],u=c[4],p=c[8],h=c[1],f=c[5],d=c[9],_=c[2],g=c[6],x=c[10];if(Math.abs(u-h)<.01&&Math.abs(p-_)<.01&&Math.abs(d-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(p+_)<.1&&Math.abs(d+g)<.1&&Math.abs(l+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,M=(f+1)/2,A=(x+1)/2,b=(u+h)/4,m=(p+_)/4,S=(d+g)/4;return v>M&&v>A?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=b/i,s=m/i):M>A?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=b/r,s=S/r):A<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),i=m/s,r=S/s),this.set(i,r,s,t),this}let T=Math.sqrt((g-d)*(g-d)+(p-_)*(p-_)+(h-u)*(h-u));return Math.abs(T)<.001&&(T=1),this.x=(g-d)/T,this.y=(p-_)/T,this.z=(h-u)/T,this.w=Math.acos((l+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ct(this.x,e.x,t.x),this.y=ct(this.y,e.y,t.y),this.z=ct(this.z,e.z,t.z),this.w=ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ct(this.x,e,t),this.y=ct(this.y,e,t),this.z=ct(this.z,e,t),this.w=ct(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Hp=class extends ur{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Ln({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ia(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ki=class extends Hp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},$c=class extends Ln{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $p=class extends Ln{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ce=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,o,a,c,l,u,p,h,f,d,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,u,p,h,f,d,_,g)}set(e,t,i,r,s,o,a,c,l,u,p,h,f,d,_,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=i,x[12]=r,x[1]=s,x[5]=o,x[9]=a,x[13]=c,x[2]=l,x[6]=u,x[10]=p,x[14]=h,x[3]=f,x[7]=d,x[11]=_,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/la.setFromMatrixColumn(e,0).length(),s=1/la.setFromMatrixColumn(e,1).length(),o=1/la.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){let h=o*u,f=o*p,d=a*u,_=a*p;t[0]=c*u,t[4]=-c*p,t[8]=l,t[1]=f+d*l,t[5]=h-_*l,t[9]=-a*c,t[2]=_-h*l,t[6]=d+f*l,t[10]=o*c}else if(e.order==="YXZ"){let h=c*u,f=c*p,d=l*u,_=l*p;t[0]=h+_*a,t[4]=d*a-f,t[8]=o*l,t[1]=o*p,t[5]=o*u,t[9]=-a,t[2]=f*a-d,t[6]=_+h*a,t[10]=o*c}else if(e.order==="ZXY"){let h=c*u,f=c*p,d=l*u,_=l*p;t[0]=h-_*a,t[4]=-o*p,t[8]=d+f*a,t[1]=f+d*a,t[5]=o*u,t[9]=_-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let h=o*u,f=o*p,d=a*u,_=a*p;t[0]=c*u,t[4]=d*l-f,t[8]=h*l+_,t[1]=c*p,t[5]=_*l+h,t[9]=f*l-d,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let h=o*c,f=o*l,d=a*c,_=a*l;t[0]=c*u,t[4]=_-h*p,t[8]=d*p+f,t[1]=p,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*p+d,t[10]=h-_*p}else if(e.order==="XZY"){let h=o*c,f=o*l,d=a*c,_=a*l;t[0]=c*u,t[4]=-p,t[8]=l*u,t[1]=h*p+_,t[5]=o*u,t[9]=f*p-d,t[2]=d*p-f,t[6]=a*u,t[10]=_*p+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(KP,e,YP)}lookAt(e,t,i){let r=this.elements;return Ni.subVectors(e,t),Ni.lengthSq()===0&&(Ni.z=1),Ni.normalize(),ks.crossVectors(i,Ni),ks.lengthSq()===0&&(Math.abs(i.z)===1?Ni.x+=1e-4:Ni.z+=1e-4,Ni.normalize(),ks.crossVectors(i,Ni)),ks.normalize(),tp.crossVectors(Ni,ks),r[0]=ks.x,r[4]=tp.x,r[8]=Ni.x,r[1]=ks.y,r[5]=tp.y,r[9]=Ni.y,r[2]=ks.z,r[6]=tp.z,r[10]=Ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],p=i[5],h=i[9],f=i[13],d=i[2],_=i[6],g=i[10],x=i[14],T=i[3],v=i[7],M=i[11],A=i[15],b=r[0],m=r[4],S=r[8],P=r[12],C=r[1],D=r[5],U=r[9],N=r[13],k=r[2],V=r[6],X=r[10],H=r[14],J=r[3],q=r[7],ne=r[11],ce=r[15];return s[0]=o*b+a*C+c*k+l*J,s[4]=o*m+a*D+c*V+l*q,s[8]=o*S+a*U+c*X+l*ne,s[12]=o*P+a*N+c*H+l*ce,s[1]=u*b+p*C+h*k+f*J,s[5]=u*m+p*D+h*V+f*q,s[9]=u*S+p*U+h*X+f*ne,s[13]=u*P+p*N+h*H+f*ce,s[2]=d*b+_*C+g*k+x*J,s[6]=d*m+_*D+g*V+x*q,s[10]=d*S+_*U+g*X+x*ne,s[14]=d*P+_*N+g*H+x*ce,s[3]=T*b+v*C+M*k+A*J,s[7]=T*m+v*D+M*V+A*q,s[11]=T*S+v*U+M*X+A*ne,s[15]=T*P+v*N+M*H+A*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],p=e[6],h=e[10],f=e[14],d=e[3],_=e[7],g=e[11],x=e[15],T=c*f-l*h,v=a*f-l*p,M=a*h-c*p,A=o*f-l*u,b=o*h-c*u,m=o*p-a*u;return t*(_*T-g*v+x*M)-i*(d*T-g*A+x*b)+r*(d*v-_*A+x*m)-s*(d*M-_*b+g*m)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-i*(s*u-a*c)+r*(s*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],p=e[9],h=e[10],f=e[11],d=e[12],_=e[13],g=e[14],x=e[15],T=t*a-i*o,v=t*c-r*o,M=t*l-s*o,A=i*c-r*a,b=i*l-s*a,m=r*l-s*c,S=u*_-p*d,P=u*g-h*d,C=u*x-f*d,D=p*g-h*_,U=p*x-f*_,N=h*x-f*g,k=T*N-v*U+M*D+A*C-b*P+m*S;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/k;return e[0]=(a*N-c*U+l*D)*V,e[1]=(r*U-i*N-s*D)*V,e[2]=(_*m-g*b+x*A)*V,e[3]=(h*b-p*m-f*A)*V,e[4]=(c*C-o*N-l*P)*V,e[5]=(t*N-r*C+s*P)*V,e[6]=(g*M-d*m-x*v)*V,e[7]=(u*m-h*M+f*v)*V,e[8]=(o*U-a*C+l*S)*V,e[9]=(i*C-t*U-s*S)*V,e[10]=(d*b-_*M+x*T)*V,e[11]=(p*M-u*b-f*T)*V,e[12]=(a*P-o*D-c*S)*V,e[13]=(t*D-i*P+r*S)*V,e[14]=(_*v-d*A-g*T)*V,e[15]=(u*A-p*v+h*T)*V,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,p=a+a,h=s*l,f=s*u,d=s*p,_=o*u,g=o*p,x=a*p,T=c*l,v=c*u,M=c*p,A=i.x,b=i.y,m=i.z;return r[0]=(1-(_+x))*A,r[1]=(f+M)*A,r[2]=(d-v)*A,r[3]=0,r[4]=(f-M)*b,r[5]=(1-(h+x))*b,r[6]=(g+T)*b,r[7]=0,r[8]=(d+v)*m,r[9]=(g-T)*m,r[10]=(1-(h+_))*m,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=la.set(r[0],r[1],r[2]).length(),a=la.set(r[4],r[5],r[6]).length(),c=la.set(r[8],r[9],r[10]).length();s<0&&(o=-o),sr.copy(this);let l=1/o,u=1/a,p=1/c;return sr.elements[0]*=l,sr.elements[1]*=l,sr.elements[2]*=l,sr.elements[4]*=u,sr.elements[5]*=u,sr.elements[6]*=u,sr.elements[8]*=p,sr.elements[9]*=p,sr.elements[10]*=p,t.setFromRotationMatrix(sr),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,r,s,o,a=Wi,c=!1){let l=this.elements,u=2*s/(t-e),p=2*s/(i-r),h=(t+e)/(t-e),f=(i+r)/(i-r),d,_;if(c)d=s/(o-s),_=o*s/(o-s);else if(a===Wi)d=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Ea)d=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=p,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Wi,c=!1){let l=this.elements,u=2/(t-e),p=2/(i-r),h=-(t+e)/(t-e),f=-(i+r)/(i-r),d,_;if(c)d=1/(o-s),_=o/(o-s);else if(a===Wi)d=-2/(o-s),_=-(o+s)/(o-s);else if(a===Ea)d=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=p,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=d,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},la=new O,sr=new Ce,KP=new O(0,0,0),YP=new O(1,1,1),ks=new O,tp=new O,Ni=new O,KS=new Ce,YS=new At,En=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],p=r[2],h=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(ct(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ct(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ve("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return KS.makeRotationFromQuaternion(e),this.setFromRotationMatrix(KS,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return YS.setFromEuler(this),this.setFromQuaternion(YS,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER="XYZ";var Ra=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ZP=0,ZS=new O,ua=new At,ss=new Ce,np=new O,Rc=new O,JP=new O,QP=new At,JS=new O(1,0,0),QS=new O(0,1,0),eT=new O(0,0,1),tT={type:"added"},eL={type:"removed"},pa={type:"childadded",child:null},Od={type:"childremoved",child:null},Nd=!0,Fd=!0,Ut=class n extends ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ZP++}),this.uuid=Kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new En,i=new At,r=new O(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ce},normalMatrix:{value:new it}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=Nd,this.matrixWorldAutoUpdate=Fd,this.matrixWorldNeedsUpdate=!1,this.layers=new Ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ua.setFromAxisAngle(e,t),this.quaternion.multiply(ua),this}rotateOnWorldAxis(e,t){return ua.setFromAxisAngle(e,t),this.quaternion.premultiply(ua),this}rotateX(e){return this.rotateOnAxis(JS,e)}rotateY(e){return this.rotateOnAxis(QS,e)}rotateZ(e){return this.rotateOnAxis(eT,e)}translateOnAxis(e,t){return ZS.copy(e).applyQuaternion(this.quaternion),this.position.add(ZS.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(JS,e)}translateY(e){return this.translateOnAxis(QS,e)}translateZ(e){return this.translateOnAxis(eT,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ss.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?np.copy(e):np.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Rc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ss.lookAt(Rc,np,this.up):ss.lookAt(np,Rc,this.up),this.quaternion.setFromRotationMatrix(ss),r&&(ss.extractRotation(r.matrixWorld),ua.setFromRotationMatrix(ss),this.quaternion.premultiply(ua.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tT),pa.child=e,this.dispatchEvent(pa),pa.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(eL),Od.child=e,this.dispatchEvent(Od),Od.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ss.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ss.multiply(e.parent.matrixWorld)),e.applyMatrix4(ss),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tT),pa.child=e,this.dispatchEvent(pa),pa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rc,e,JP),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rc,QP,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let p=c[l];s(e.shapes,p)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),p=o(e.shapes),h=o(e.skeletons),f=o(e.animations),d=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),p.length>0&&(i.shapes=p),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),d.length>0&&(i.nodes=d)}return i.object=r,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fd=e}};Ut.DEFAULT_UP=new O(0,1,0);var Kn=class extends Ut{constructor(){super(),this.isGroup=!0,this.type="Group"}},tL={type:"move"},Ca=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,i),x=this._getHandJoint(l,_);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let u=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],h=u.position.distanceTo(p.position),f=.02,d=.005;l.inputState.pinching&&h>f+d?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-d&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(tL)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Kn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ME={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},or={h:0,s:0,l:0},ho={h:0,s:0,l:0};function Ud(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ie=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,nt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=nt.workingColorSpace){if(e=$m(e,1),t=ct(t,0,1),i=ct(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Ud(o,s,e+1/3),this.g=Ud(o,s,e),this.b=Ud(o,s,e-1/3)}return nt.colorSpaceToWorking(this,r),this}setStyle(e,t=gt){function i(s){s!==void 0&&parseFloat(s)<1&&Ve("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ve("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Ve("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gt){let i=ME[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ve("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}copyLinearToSRGB(e){return this.r=ba(e.r),this.g=ba(e.g),this.b=ba(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gt){return nt.workingToColorSpace(oi.copy(this),e),Math.round(ct(oi.r*255,0,255))*65536+Math.round(ct(oi.g*255,0,255))*256+Math.round(ct(oi.b*255,0,255))}getHexString(e=gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.workingToColorSpace(oi.copy(this),t);let i=oi.r,r=oi.g,s=oi.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let p=o-a;switch(l=u<=.5?p/(o+a):p/(2-o-a),o){case i:c=(r-s)/p+(r<s?6:0);break;case r:c=(s-i)/p+2;break;case s:c=(i-r)/p+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=nt.workingColorSpace){return nt.workingToColorSpace(oi.copy(this),t),e.r=oi.r,e.g=oi.g,e.b=oi.b,e}getStyle(e=gt){nt.workingToColorSpace(oi.copy(this),e);let t=oi.r,i=oi.g,r=oi.b;return e!==gt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(or),this.setHSL(or.h+e,or.s+t,or.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(or),e.getHSL(ho),or.s===0&&(or.h=ho.h),ho.s===0&&(ho.h=or.h);let i=Gc(or.h,ho.h,t),r=Gc(or.s,ho.s,t),s=Gc(or.l,ho.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},oi=new Ie;Ie.NAMES=ME;var Wc=class extends Ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ar=new O,os=new O,kd=new O,as=new O,ha=new O,fa=new O,nT=new O,Bd=new O,zd=new O,Gd=new O,Vd=new ht,Hd=new ht,$d=new ht,qc=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ar.subVectors(e,t),r.cross(ar);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){ar.subVectors(r,t),os.subVectors(i,t),kd.subVectors(e,t);let o=ar.dot(ar),a=ar.dot(os),c=ar.dot(kd),l=os.dot(os),u=os.dot(kd),p=o*l-a*a;if(p===0)return s.set(0,0,0),null;let h=1/p,f=(l*c-a*u)*h,d=(o*u-a*c)*h;return s.set(1-f-d,d,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,as)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,as.x),c.addScaledVector(o,as.y),c.addScaledVector(a,as.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Vd.setScalar(0),Hd.setScalar(0),$d.setScalar(0),Vd.fromBufferAttribute(e,t),Hd.fromBufferAttribute(e,i),$d.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Vd,s.x),o.addScaledVector(Hd,s.y),o.addScaledVector($d,s.z),o}static isFrontFacing(e,t,i,r){return ar.subVectors(i,t),os.subVectors(e,t),ar.cross(os).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ar.subVectors(this.c,this.b),os.subVectors(this.a,this.b),ar.cross(os).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;ha.subVectors(r,i),fa.subVectors(s,i),Bd.subVectors(e,i);let c=ha.dot(Bd),l=fa.dot(Bd);if(c<=0&&l<=0)return t.copy(i);zd.subVectors(e,r);let u=ha.dot(zd),p=fa.dot(zd);if(u>=0&&p<=u)return t.copy(r);let h=c*p-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(i).addScaledVector(ha,o);Gd.subVectors(e,s);let f=ha.dot(Gd),d=fa.dot(Gd);if(d>=0&&f<=d)return t.copy(s);let _=f*l-c*d;if(_<=0&&l>=0&&d<=0)return a=l/(l-d),t.copy(i).addScaledVector(fa,a);let g=u*d-f*p;if(g<=0&&p-u>=0&&f-d>=0)return nT.subVectors(s,r),a=(p-u)/(p-u+(f-d)),t.copy(r).addScaledVector(nT,a);let x=1/(g+_+h);return o=_*x,a=h*x,t.copy(i).addScaledVector(ha,o).addScaledVector(fa,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ai=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(cr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(cr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=cr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,cr):cr.fromBufferAttribute(s,o),cr.applyMatrix4(e.matrixWorld),this.expandByPoint(cr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ip.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ip.copy(i.boundingBox)),ip.applyMatrix4(e.matrixWorld),this.union(ip)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,cr),cr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Cc),rp.subVectors(this.max,Cc),da.subVectors(e.a,Cc),ma.subVectors(e.b,Cc),ga.subVectors(e.c,Cc),!Wd(nL,da,ma,ga,rp)))return!1;Bs.subVectors(ma,da),zs.subVectors(ga,ma),fo.subVectors(da,ga);let t=[0,-Bs.z,Bs.y,0,-zs.z,zs.y,0,-fo.z,fo.y,Bs.z,0,-Bs.x,zs.z,0,-zs.x,fo.z,0,-fo.x,-Bs.y,Bs.x,0,-zs.y,zs.x,0,-fo.y,fo.x,0];return Wd(t,da,ma,ga,rp)?(sp.crossVectors(Bs,zs),t=[sp.x,sp.y,sp.z],Wd(t,da,ma,ga,rp)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,cr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(cr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},cs=[new O,new O,new O,new O,new O,new O,new O,new O],cr=new O,ip=new ai,da=new O,ma=new O,ga=new O,Bs=new O,zs=new O,fo=new O,Cc=new O,rp=new O,sp=new O,mo=new O,nL=[1,0,0,0,1,0,0,0,1];function Wd(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){mo.fromArray(n,s);let a=r.x*Math.abs(mo.x)+r.y*Math.abs(mo.y)+r.z*Math.abs(mo.z),c=e.dot(mo),l=t.dot(mo),u=i.dot(mo);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Pn=new O,op=new Ne,iL=0,Wt=class extends ur{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:iL++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Vm,this.updateRanges=[],this.gpuType=vi,this.version=0,this._normalizationScale=e!==void 0?$h(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)op.fromBufferAttribute(this,t),op.applyMatrix3(e),this.setXY(t,op.x,op.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix3(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.applyMatrix4(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.applyNormalMatrix(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Pn.fromBufferAttribute(this,t),Pn.transformDirection(e),this.setXYZ(t,Pn.x,Pn.y,Pn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Wm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):qm(e,this.array)}},Xc=class extends Wt{constructor(e,t,i){super(new Int8Array(e),t,i)}},jc=class extends Wt{constructor(e,t,i){super(new Uint8Array(e),t,i)}};var Kc=class extends Wt{constructor(e,t,i){super(new Int16Array(e),t,i)}},Br=class extends Wt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Yc=class extends Wt{constructor(e,t,i){super(new Int32Array(e),t,i)}},Hs=class extends Wt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ke=class extends Wt{constructor(e,t,i){super(new Float32Array(e),t,i)}},rL=new ai,Pc=new O,qd=new O,Ti=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):rL.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pc.subVectors(e,this.center);let t=Pc.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Pc,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pc.copy(e.center).add(qd)),this.expandByPoint(Pc.copy(e.center).sub(qd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sL=0,$i=new Ce,Xd=new Ut,xa=new O,Fi=new ai,Lc=new ai,Nr=new O,ap=new O,cp=new O,Pt=class n extends ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sL++}),this.uuid=Kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(IP(e)?Hs:Br)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new it().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return $i.makeRotationFromQuaternion(e),this.applyMatrix4($i),this}rotateX(e){return $i.makeRotationX(e),this.applyMatrix4($i),this}rotateY(e){return $i.makeRotationY(e),this.applyMatrix4($i),this}rotateZ(e){return $i.makeRotationZ(e),this.applyMatrix4($i),this}translate(e,t,i){return $i.makeTranslation(e,t,i),this.applyMatrix4($i),this}scale(e,t,i){return $i.makeScale(e,t,i),this.applyMatrix4($i),this}lookAt(e){return Xd.lookAt(e),Xd.updateMatrix(),this.applyMatrix4(Xd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xa).negate(),this.translate(xa.x,xa.y,xa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ke(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ve("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Fi.setFromBufferAttribute(s),this.morphTargetsRelative?(ap.addVectors(this.boundingBox.min,Fi.min),cp.addVectors(this.boundingBox.max,Fi.max),this.boundingBox.expandByPoint(ap),this.boundingBox.expandByPoint(cp)):(this.boundingBox.expandByPoint(Fi.min),this.boundingBox.expandByPoint(Fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(Fi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Lc.setFromBufferAttribute(a),this.morphTargetsRelative?(ap.addVectors(Fi.min,Lc.min),cp.addVectors(Fi.max,Lc.max),Fi.expandByPoint(ap),Fi.expandByPoint(cp)):(Fi.expandByPoint(Lc.min),Fi.expandByPoint(Lc.max))}Fi.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Nr.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Nr));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Nr.fromBufferAttribute(a,l),c&&(xa.fromBufferAttribute(e,l),Nr.add(xa)),r=Math.max(r,i.distanceToSquared(Nr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Wt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new O,c[P]=new O;let u=new O,p=new O,h=new O,f=new Ne,d=new Ne,_=new Ne,g=new O,x=new O;function T(P,C,D){l[P]=l[C]=l[D]=1,u.fromBufferAttribute(i,P),p.fromBufferAttribute(i,C),h.fromBufferAttribute(i,D),f.fromBufferAttribute(s,P),d.fromBufferAttribute(s,C),_.fromBufferAttribute(s,D),p.sub(u),h.sub(u),d.sub(f),_.sub(f);let U=1/(d.x*_.y-_.x*d.y);isFinite(U)&&(g.copy(p).multiplyScalar(_.y).addScaledVector(h,-d.y).multiplyScalar(U),x.copy(h).multiplyScalar(d.x).addScaledVector(p,-_.x).multiplyScalar(U),a[P].add(g),a[C].add(g),a[D].add(g),c[P].add(x),c[C].add(x),c[D].add(x))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let P=0,C=v.length;P<C;++P){let D=v[P],U=D.start,N=D.count;for(let k=U,V=Math.min(e.count,U+N);k<V;k+=3)T(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let M=new O,A=new O,b=new O,m=new O;function S(P){b.fromBufferAttribute(r,P),m.copy(b);let C=a[P];M.copy(C),M.sub(b.multiplyScalar(b.dot(C))).normalize(),M.lengthSq()===0&&(Math.abs(m.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(m,M).normalize()),A.crossVectors(m,C);let U=A.dot(c[P])<0?-1:1;o.setXYZW(P,M.x,M.y,M.z,U)}for(let P=0,C=i.count;P<C;++P)l[P]&&S(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Wt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let r=new O,s=new O,o=new O,a=new O,c=new O,l=new O,u=new O,p=new O;if(e)for(let h=0,f=e.count;h<f;h+=3){let d=e.getX(h+0),_=e.getX(h+1),g=e.getX(h+2);r.fromBufferAttribute(t,d),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),u.subVectors(o,s),p.subVectors(r,s),u.cross(p),a.fromBufferAttribute(i,d),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),a.add(u),c.add(u),l.add(u),i.setXYZ(d,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),p.subVectors(r,s),u.cross(p),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Nr.fromBufferAttribute(e,t),Nr.normalize(),e.setXYZ(t,Nr.x,Nr.y,Nr.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,p=a.normalized,h=new l.constructor(c.length*u),f=0,d=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*u;for(let x=0;x<u;x++)h[d++]=l[f++]}return new Wt(h,u,p)}if(this.index===null)return Ve("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,p=l.length;u<p;u++){let h=l[u],f=e(h,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let p=0,h=l.length;p<h;p++){let f=l[p];u.push(f.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],p=s[l];for(let h=0,f=p.length;h<f;h++)u.push(p[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let p=o[l];this.addGroup(p.start,p.count,p.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Vm,this.updateRanges=[],this.version=0,this.uuid=Kr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=iT(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=iT(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function iT(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Kr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var di=new O,La=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?$h(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)di.fromBufferAttribute(this,t),di.applyMatrix4(e),this.setXYZ(t,di.x,di.y,di.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)di.fromBufferAttribute(this,t),di.applyNormalMatrix(e),this.setXYZ(t,di.x,di.y,di.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)di.fromBufferAttribute(this,t),di.transformDirection(e),this.setXYZ(t,di.x,di.y,di.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Hc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Wt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Hc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Wm(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):qm(e,this.data.array)}},jd=new O,oL=new O,aL=new it,Ui=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=jd.subVectors(i,t).cross(oL.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(jd),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||aL.getNormalMatrix(e),r=this.coplanarPoint(jd).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},cL=0,Bn=class extends ur{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cL++}),this.uuid=Kr(),this.name="",this.type="Material",this.blending=Ba,this.side=Wr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bm,this.blendDst=Sm,this.blendEquation=Lo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=Sa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Op,this.stencilZFail=Op,this.stencilZPass=Op,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ve(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ve(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ie().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ui().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ne().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ls=new O,Kd=new O,lp=new O,up=new O,zr=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ls)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ls.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ls.copy(this.origin).addScaledVector(this.direction,t),ls.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Kd.copy(e).add(t).multiplyScalar(.5),lp.copy(t).sub(e).normalize(),up.copy(this.origin).sub(Kd);let s=e.distanceTo(t)*.5,o=-this.direction.dot(lp),a=up.dot(this.direction),c=-up.dot(lp),l=up.lengthSq(),u=Math.abs(1-o*o),p,h,f,d;if(u>0)if(p=o*c-a,h=o*a-c,d=s*u,p>=0)if(h>=-d)if(h<=d){let _=1/u;p*=_,h*=_,f=p*(p+o*h+2*a)+h*(o*p+h+2*c)+l}else h=s,p=Math.max(0,-(o*h+a)),f=-p*p+h*(h+2*c)+l;else h=-s,p=Math.max(0,-(o*h+a)),f=-p*p+h*(h+2*c)+l;else h<=-d?(p=Math.max(0,-(-o*s+a)),h=p>0?-s:Math.min(Math.max(-s,-c),s),f=-p*p+h*(h+2*c)+l):h<=d?(p=0,h=Math.min(Math.max(-s,-c),s),f=h*(h+2*c)+l):(p=Math.max(0,-(o*s+a)),h=p>0?s:Math.min(Math.max(-s,-c),s),f=-p*p+h*(h+2*c)+l);else h=o>0?-s:s,p=Math.max(0,-(o*h+a)),f=-p*p+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(Kd).addScaledVector(lp,h),f}intersectSphere(e,t){if(e.radius<0)return null;ls.subVectors(e.center,this.origin);let i=ls.dot(this.direction),r=ls.dot(ls)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),p>=0?(a=(e.min.z-h.z)*p,c=(e.max.z-h.z)*p):(a=(e.max.z-h.z)*p,c=(e.min.z-h.z)*p),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ls)!==null}intersectTriangle(e,t,i,r,s){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,p=e.x-o.x,h=e.y-o.y,f=e.z-o.z,d=t.x-o.x,_=t.y-o.y,g=t.z-o.z,x=i.x-o.x,T=i.y-o.y,v=i.z-o.z,M=Math.abs(c),A=Math.abs(l),b=Math.abs(u),m,S,P,C,D,U,N,k,V,X,H,J;if(M>=A&&M>=b?(P=c,U=p,V=d,J=x,c>=0?(m=l,S=u,C=h,D=f,N=_,k=g,X=T,H=v):(m=u,S=l,C=f,D=h,N=g,k=_,X=v,H=T)):A>=b?(P=l,U=h,V=_,J=T,l>=0?(m=u,S=c,C=f,D=p,N=g,k=d,X=v,H=x):(m=c,S=u,C=p,D=f,N=d,k=g,X=x,H=v)):(P=u,U=f,V=g,J=v,u>=0?(m=c,S=l,C=p,D=h,N=d,k=_,X=x,H=T):(m=l,S=c,C=h,D=p,N=_,k=d,X=T,H=x)),P===0)return null;let q=m/P,ne=S/P,ce=1/P,Me=C-q*U,ze=D-ne*U,Y=N-q*V,de=k-ne*V,Pe=X-q*J,He=H-ne*J,_e=Pe*de-He*Y,Ye=Me*He-ze*Pe,en=Y*ze-de*Me;if(r){if(_e<0||Ye<0||en<0)return null}else if((_e<0||Ye<0||en<0)&&(_e>0||Ye>0||en>0))return null;let $e=_e+Ye+en;if($e===0)return null;let Ct=ce*(_e*U+Ye*V+en*J);return($e>0?Ct<0:Ct>0)?null:this.at(Ct/$e,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bi=class extends Bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rT=new Ce,go=new zr,pp=new Ti,sT=new O,hp=new O,fp=new O,dp=new O,oT=new O,aT=new O,cT=new O,mp=new Ne,gp=new Ne,xp=new Ne,Yd=new ht,yp=new ht,lT=new O,_p=new O,pe=class extends Ut{constructor(e=new Pt,t=new Bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,s=r.attributes[e],o=r.morphAttributes[e],a=r.morphTargetsRelative;i.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(o&&c){yp.setScalar(0);for(let l=0,u=o.length;l<u;l++){let p=c[l];p!==0&&(Yd.fromBufferAttribute(o[l],t),a?yp.addScaledVector(Yd,p):yp.addScaledVector(Yd.sub(i),p))}i.add(yp)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pp.copy(i.boundingSphere),pp.applyMatrix4(s),go.copy(e.ray).recast(e.near),!(pp.containsPoint(go.origin)===!1&&(go.intersectSphere(pp,sT)===null||go.origin.distanceToSquared(sT)>(e.far-e.near)**2))&&(rT.copy(s).invert(),go.copy(e.ray).applyMatrix4(rT),!(i.boundingBox!==null&&go.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,go)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,p=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,_=h.length;d<_;d++){let g=h[d],x=o[g.materialIndex],T=Math.max(g.start,f.start),v=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let M=T,A=v;M<A;M+=3){let b=a.getX(M),m=a.getX(M+1),S=a.getX(M+2);r=vp(this,x,e,i,l,u,p,b,m,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let d=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=d,x=_;g<x;g+=3){let T=a.getX(g),v=a.getX(g+1),M=a.getX(g+2);r=vp(this,o,e,i,l,u,p,T,v,M),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let d=0,_=h.length;d<_;d++){let g=h[d],x=o[g.materialIndex],T=Math.max(g.start,f.start),v=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let M=T,A=v;M<A;M+=3){let b=M,m=M+1,S=M+2;r=vp(this,x,e,i,l,u,p,b,m,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let d=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let g=d,x=_;g<x;g+=3){let T=g,v=g+1,M=g+2;r=vp(this,o,e,i,l,u,p,T,v,M),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function lL(n,e,t,i,r,s,o,a){let c;if(e.side===_i?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Wr,a),c===null)return null;_p.copy(a),_p.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(_p);return l<t.near||l>t.far?null:{distance:l,point:_p.clone(),object:n}}function vp(n,e,t,i,r,s,o,a,c,l){n.getVertexAttribute("position",a,hp),n.getVertexAttribute("position",c,fp),n.getVertexAttribute("position",l,dp);let u=lL(n,e,t,i,hp,fp,dp,lT);if(u){let p=new O;qc.getBarycoord(lT,hp,fp,dp,p),r&&(n.getVertexAttribute("uv",a,mp),n.getVertexAttribute("uv",c,gp),n.getVertexAttribute("uv",l,xp),u.uv=new Ne().addScaledVector(mp,p.x).addScaledVector(gp,p.y).addScaledVector(xp,p.z)),s&&(n.getVertexAttribute("uv1",a,mp),n.getVertexAttribute("uv1",c,gp),n.getVertexAttribute("uv1",l,xp),u.uv1=new Ne().addScaledVector(mp,p.x).addScaledVector(gp,p.y).addScaledVector(xp,p.z)),o&&(n.getVertexAttribute("normal",a,oT),n.getVertexAttribute("normal",c,aT),n.getVertexAttribute("normal",l,cT),u.normal=new O().addScaledVector(oT,p.x).addScaledVector(aT,p.y).addScaledVector(cT,p.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new O,materialIndex:0};qc.getNormal(hp,fp,dp,h.normal),u.face=h,u.barycoord=p}return u}var Dc=new ht,uT=new ht,pT=new ht,hT=new ht,Oc=new ht,Mp=new O,Zd=new Ti,fT=new Ce,Jd=new zr,Mo=class extends pe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nm,this.bindMatrix=new Ce,this.bindMatrixInverse=new Ce,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ai),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Mp),this.boundingBox.expandByPoint(Mp)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ti),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Mp),this.boundingSphere.expandByPoint(Mp)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zd.copy(this.boundingSphere),Zd.applyMatrix4(r),e.ray.intersectsSphere(Zd)!==!1&&(fT.copy(r).invert(),Jd.copy(e.ray).applyMatrix4(fT),!(this.boundingBox!==null&&Jd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Jd)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(Oc.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,Oc),i.x=Oc.x,i.y=Oc.y,i.z=Oc.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ht,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===nm?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===aE?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ve("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;uT.fromBufferAttribute(r.attributes.skinIndex,e),pT.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Dc.copy(t),t.set(0,0,0,0)):(Dc.set(t.x,t.y,t.z,1),t.set(0,0,0)),Dc.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let o=pT.getComponent(s);if(o!==0){let a=uT.getComponent(s);hT.copy(Dc).applyMatrix4(i.boneInverses[a]).applyMatrix4(i.bones[a].matrixWorld),t.addScaledVector(hT,o)}}return t.isVector4&&(t.w=Dc.w),t.applyMatrix4(this.bindMatrixInverse)}},hs=class extends Ut{constructor(){super(),this.isBone=!0,this.type="Bone"}},Da=class extends Ln{constructor(e=null,t=1,i=1,r,s,o,a,c,l=Yt,u=Yt,p,h){super(null,o,a,c,l,u,r,s,p,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},dT=new Ce,uL=new Ce,bo=class n{constructor(e=[],t=[]){this.uuid=Kr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ve("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Ce)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Ce;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:uL;dT.multiplyMatrices(a,t[s]),dT.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Da(t,e,e,Xi,vi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let s=e.bones[i],o=t[s];o===void 0&&(Ve("Skeleton: No bone found with UUID:",s),o=new hs),this.bones.push(o),this.boneInverses.push(new Ce().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=i[r];e.boneInverses.push(a.toArray())}return e}},fs=class extends Wt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ya=new Ce,mT=new Ce,bp=[],gT=new ai,pL=new Ce,Nc=new pe,Fc=new Ti,Zc=class extends pe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,pL)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ya),gT.copy(e.boundingBox).applyMatrix4(ya),this.boundingBox.union(gT)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ya),Fc.copy(e.boundingSphere).applyMatrix4(ya),this.boundingSphere.union(Fc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Nc.geometry=this.geometry,Nc.material=this.material,Nc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fc.copy(this.boundingSphere),Fc.applyMatrix4(i),e.ray.intersectsSphere(Fc)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ya),mT.multiplyMatrices(i,ya),Nc.matrixWorld=mT,Nc.raycast(e,bp);for(let o=0,a=bp.length;o<a;o++){let c=bp[o];c.instanceId=s,c.object=this,t.push(c)}bp.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new fs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Da(new Float32Array(r*this.count),r,this.count,uh,vi));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;return s[c]=a,s.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},xo=new Ti,hL=new Ne(.5,.5),Sp=new O,$s=class{constructor(e=new Ui,t=new Ui,i=new Ui,r=new Ui,s=new Ui,o=new Ui){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Wi,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],p=s[5],h=s[6],f=s[7],d=s[8],_=s[9],g=s[10],x=s[11],T=s[12],v=s[13],M=s[14],A=s[15];if(r[0].setComponents(l-o,f-u,x-d,A-T).normalize(),r[1].setComponents(l+o,f+u,x+d,A+T).normalize(),r[2].setComponents(l+a,f+p,x+_,A+v).normalize(),r[3].setComponents(l-a,f-p,x-_,A-v).normalize(),i)r[4].setComponents(c,h,g,M).normalize(),r[5].setComponents(l-c,f-h,x-g,A-M).normalize();else if(r[4].setComponents(l-c,f-h,x-g,A-M).normalize(),t===Wi)r[5].setComponents(l+c,f+h,x+g,A+M).normalize();else if(t===Ea)r[5].setComponents(c,h,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xo)}intersectsSprite(e){xo.center.set(0,0,0);let t=hL.distanceTo(e.center);return xo.radius=.7071067811865476+t,xo.applyMatrix4(e.matrixWorld),this.intersectsSphere(xo)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Sp.x=r.normal.x>0?e.max.x:e.min.x,Sp.y=r.normal.y>0?e.max.y:e.min.y,Sp.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Sp)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xT=new Ce,Wp=class n{constructor(){this.coordinateSystem=Wi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];xT.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new $s),i[r].setFromProjectionMatrix(xT,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new $s),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var xi=class extends Bn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},qp=new O,Xp=new O,yT=new Ce,Uc=new zr,Tp=new Ti,Qd=new O,_T=new O,Yn=class extends Ut{constructor(e=new Pt,t=new xi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)qp.fromBufferAttribute(t,r-1),Xp.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=qp.distanceTo(Xp);e.setAttribute("lineDistance",new Ke(i,1))}else Ve("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Tp.copy(i.boundingSphere),Tp.applyMatrix4(r),Tp.radius+=s,e.ray.intersectsSphere(Tp)===!1)return;yT.copy(r).invert(),Uc.copy(e.ray).applyMatrix4(yT);let a=s/r.getMaxScaleOnAxis(),c=a*a,l=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let _=f,g=d-1;_<g;_+=l){let x=u.getX(_),T=u.getX(_+1),v=Ep(this,e,Uc,c,x,T,_);v&&t.push(v)}if(this.isLineLoop){let _=u.getX(d-1),g=u.getX(f),x=Ep(this,e,Uc,c,_,g,d-1);x&&t.push(x)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let _=f,g=d-1;_<g;_+=l){let x=Ep(this,e,Uc,c,_,_+1,_);x&&t.push(x)}if(this.isLineLoop){let _=Ep(this,e,Uc,c,d-1,f,d-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ep(n,e,t,i,r,s,o){let a=n.geometry.attributes.position;if(qp.fromBufferAttribute(a,r),Xp.fromBufferAttribute(a,s),t.distanceSqToSegment(qp,Xp,Qd,_T)>i)return;Qd.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Qd);if(!(l<e.near||l>e.far))return{distance:l,point:_T.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var vT=new O,MT=new O,ds=class extends Yn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)vT.fromBufferAttribute(t,r),MT.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+vT.distanceTo(MT);e.setAttribute("lineDistance",new Ke(i,1))}else Ve("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Jc=class extends Yn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},pr=class extends Bn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},bT=new Ce,am=new zr,wp=new Ti,Ap=new O,ms=class extends Ut{constructor(e=new Pt,t=new pr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wp.copy(i.boundingSphere),wp.applyMatrix4(r),wp.radius+=s,e.ray.intersectsSphere(wp)===!1)return;bT.copy(r).invert(),am.copy(e.ray).applyMatrix4(bT);let a=s/r.getMaxScaleOnAxis(),c=a*a,l=i.index,p=i.attributes.position;if(l!==null){let h=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let d=h,_=f;d<_;d++){let g=l.getX(d);Ap.fromBufferAttribute(p,g),ST(Ap,g,c,r,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(p.count,o.start+o.count);for(let d=h,_=f;d<_;d++)Ap.fromBufferAttribute(p,d),ST(Ap,d,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ST(n,e,t,i,r,s,o){let a=am.distanceSqToPoint(n);if(a<t){let c=new O;am.closestPointToPoint(n,c),c.applyMatrix4(i);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Qc=class extends Ln{constructor(e=[],t=bs,i,r,s,o,a,c,l,u){super(e,t,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var gs=class extends Ln{constructor(e,t,i=mr,r,s,o,a=Yt,c=Yt,l,u=kr,p=1){if(u!==kr&&u!==jr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:p};super(h,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ia(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},el=class extends gs{constructor(e,t=mr,i=bs,r,s,o=Yt,a=Yt,c,l=kr){let u={width:e,height:e,depth:1},p=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,c,l),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},tl=class extends Ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},yn=class n extends Pt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],p=[],h=0,f=0;d("z","y","x",-1,-1,i,t,e,o,s,0),d("z","y","x",1,-1,i,t,-e,o,s,1),d("x","z","y",1,1,e,i,t,r,o,2),d("x","z","y",1,-1,e,i,-t,r,o,3),d("x","y","z",1,-1,e,t,i,r,s,4),d("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(p,2));function d(_,g,x,T,v,M,A,b,m,S,P){let C=M/m,D=A/S,U=M/2,N=A/2,k=b/2,V=m+1,X=S+1,H=0,J=0,q=new O;for(let ne=0;ne<X;ne++){let ce=ne*D-N;for(let Me=0;Me<V;Me++){let ze=Me*C-U;q[_]=ze*T,q[g]=ce*v,q[x]=k,l.push(q.x,q.y,q.z),q[_]=0,q[g]=0,q[x]=b>0?1:-1,u.push(q.x,q.y,q.z),p.push(Me/m),p.push(1-ne/S),H+=1}}for(let ne=0;ne<S;ne++)for(let ce=0;ce<m;ce++){let Me=h+ce+V*ne,ze=h+ce+V*(ne+1),Y=h+(ce+1)+V*(ne+1),de=h+(ce+1)+V*ne;c.push(Me,ze,de),c.push(ze,Y,de),J+=6}a.addGroup(f,J,P),f+=J,h+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Zn=class n extends Pt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],p=[],h=[],f=[],d=0,_=[],g=i/2,x=0;T(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(f,2));function T(){let M=new O,A=new O,b=0,m=(t-e)/i;for(let S=0;S<=s;S++){let P=[],C=S/s,D=C*(t-e)+e;for(let U=0;U<=r;U++){let N=U/r,k=N*c+a,V=Math.sin(k),X=Math.cos(k);A.x=D*V,A.y=-C*i+g,A.z=D*X,p.push(A.x,A.y,A.z),M.set(V,m,X).normalize(),h.push(M.x,M.y,M.z),f.push(N,1-C),P.push(d++)}_.push(P)}for(let S=0;S<r;S++)for(let P=0;P<s;P++){let C=_[P][S],D=_[P+1][S],U=_[P+1][S+1],N=_[P][S+1];(e>0||P!==0)&&(u.push(C,D,N),b+=3),(t>0||P!==s-1)&&(u.push(D,U,N),b+=3)}l.addGroup(x,b,0),x+=b}function v(M){let A=d,b=new Ne,m=new O,S=0,P=M===!0?e:t,C=M===!0?1:-1;for(let U=1;U<=r;U++)p.push(0,g*C,0),h.push(0,C,0),f.push(.5,.5),d++;let D=d;for(let U=0;U<=r;U++){let k=U/r*c+a,V=Math.cos(k),X=Math.sin(k);m.x=P*X,m.y=g*C,m.z=P*V,p.push(m.x,m.y,m.z),h.push(0,C,0),b.x=V*.5+.5,b.y=X*.5*C+.5,f.push(b.x,b.y),d++}for(let U=0;U<r;U++){let N=A+U,k=D+U;M===!0?u.push(k,k+1,N):u.push(k+1,k,N),S+=3}l.addGroup(x,S,M===!0?1:2),x+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var jp=class n extends Pt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],o=[];a(r),l(i),u(),this.setAttribute("position",new Ke(s,3)),this.setAttribute("normal",new Ke(s.slice(),3)),this.setAttribute("uv",new Ke(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(T){let v=new O,M=new O,A=new O;for(let b=0;b<t.length;b+=3)f(t[b+0],v),f(t[b+1],M),f(t[b+2],A),c(v,M,A,T)}function c(T,v,M,A){let b=A+1,m=[];for(let S=0;S<=b;S++){m[S]=[];let P=T.clone().lerp(M,S/b),C=v.clone().lerp(M,S/b),D=b-S;for(let U=0;U<=D;U++)U===0&&S===b?m[S][U]=P:m[S][U]=P.clone().lerp(C,U/D)}for(let S=0;S<b;S++)for(let P=0;P<2*(b-S)-1;P++){let C=Math.floor(P/2);P%2===0?(h(m[S][C+1]),h(m[S+1][C]),h(m[S][C])):(h(m[S][C+1]),h(m[S+1][C+1]),h(m[S+1][C]))}}function l(T){let v=new O;for(let M=0;M<s.length;M+=3)v.x=s[M+0],v.y=s[M+1],v.z=s[M+2],v.normalize().multiplyScalar(T),s[M+0]=v.x,s[M+1]=v.y,s[M+2]=v.z}function u(){let T=new O;for(let v=0;v<s.length;v+=3){T.x=s[v+0],T.y=s[v+1],T.z=s[v+2];let M=g(T)/2/Math.PI+.5,A=x(T)/Math.PI+.5;o.push(M,1-A)}d(),p()}function p(){for(let T=0;T<o.length;T+=6){let v=o[T+0],M=o[T+2],A=o[T+4],b=Math.max(v,M,A),m=Math.min(v,M,A);b>.9&&m<.1&&(v<.2&&(o[T+0]+=1),M<.2&&(o[T+2]+=1),A<.2&&(o[T+4]+=1))}}function h(T){s.push(T.x,T.y,T.z)}function f(T,v){let M=T*3;v.x=e[M+0],v.y=e[M+1],v.z=e[M+2]}function d(){let T=new O,v=new O,M=new O,A=new O,b=new Ne,m=new Ne,S=new Ne;for(let P=0,C=0;P<s.length;P+=9,C+=6){T.set(s[P+0],s[P+1],s[P+2]),v.set(s[P+3],s[P+4],s[P+5]),M.set(s[P+6],s[P+7],s[P+8]),b.set(o[C+0],o[C+1]),m.set(o[C+2],o[C+3]),S.set(o[C+4],o[C+5]),A.copy(T).add(v).add(M).divideScalar(3);let D=g(A);_(b,C+0,T,D),_(m,C+2,v,D),_(S,C+4,M,D)}}function _(T,v,M,A){A<0&&T.x===1&&(o[v]=T.x-1),M.x===0&&M.z===0&&(o[v]=A/2/Math.PI+.5)}function g(T){return Math.atan2(T.z,-T.x)}function x(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var nl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ve("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let u=i[r],h=i[r+1]-u,f=(o-u)/h;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new Ne:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new O,r=[],s=[],o=[],a=new O,c=new Ce;for(let f=0;f<=e;f++){let d=f/e;r[f]=this.getTangentAt(d,new O)}s[0]=new O,o[0]=new O;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),p=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=l&&(l=u,i.set(1,0,0)),p<=l&&(l=p,i.set(0,1,0)),h<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(ct(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,d))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(ct(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let d=1;d<=e;d++)s[d].applyMatrix4(c.makeRotationAxis(r[d],f*d)),o[d].crossVectors(r[d],s[d])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function fL(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=bE(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(i&&(s=yL(n,e,s,t)),n.length>80*t){a=n[0],c=n[1];let u=a,p=c;for(let h=t;h<r;h+=t){let f=n[h],d=n[h+1];f<a&&(a=f),d<c&&(c=d),f>u&&(u=f),d>p&&(p=d)}l=Math.max(u-a,p-c),l=l!==0?32767/l:0}return il(s,o,t,a,c,l,0),o}function bE(n,e,t,i,r){let s;if(r===RL(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=TT(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=TT(o/i|0,n[o],n[o+1],s);return s&&Oa(s,s.next)&&(sl(s),s=s.next),s}function So(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Oa(t,t.next)||hn(t.prev,t,t.next)===0)){if(sl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function il(n,e,t,i,r,s,o){if(!n)return;!o&&s&&SL(n,i,r,s);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(s?mL(n,i,r,s):dL(n)){e.push(c.i,n.i,l.i),sl(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=gL(So(n),e),il(n,e,t,i,r,s,2)):o===2&&xL(n,e,t,i,r,s):il(So(n),e,t,i,r,s,1);break}}}function dL(n){let e=n.prev,t=n,i=n.next;if(hn(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(r,s,o),p=Math.min(a,c,l),h=Math.max(r,s,o),f=Math.max(a,c,l),d=i.next;for(;d!==e;){if(d.x>=u&&d.x<=h&&d.y>=p&&d.y<=f&&kc(r,a,s,c,o,l,d.x,d.y)&&hn(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function mL(n,e,t,i){let r=n.prev,s=n,o=n.next;if(hn(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,u=r.y,p=s.y,h=o.y,f=Math.min(a,c,l),d=Math.min(u,p,h),_=Math.max(a,c,l),g=Math.max(u,p,h),x=cm(f,d,e,t,i),T=cm(_,g,e,t,i),v=n.prevZ,M=n.nextZ;for(;v&&v.z>=x&&M&&M.z<=T;){if(v.x>=f&&v.x<=_&&v.y>=d&&v.y<=g&&v!==r&&v!==o&&kc(a,u,c,p,l,h,v.x,v.y)&&hn(v.prev,v,v.next)>=0||(v=v.prevZ,M.x>=f&&M.x<=_&&M.y>=d&&M.y<=g&&M!==r&&M!==o&&kc(a,u,c,p,l,h,M.x,M.y)&&hn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;v&&v.z>=x;){if(v.x>=f&&v.x<=_&&v.y>=d&&v.y<=g&&v!==r&&v!==o&&kc(a,u,c,p,l,h,v.x,v.y)&&hn(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;M&&M.z<=T;){if(M.x>=f&&M.x<=_&&M.y>=d&&M.y<=g&&M!==r&&M!==o&&kc(a,u,c,p,l,h,M.x,M.y)&&hn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function gL(n,e){let t=n;do{let i=t.prev,r=t.next.next;!Oa(i,r)&&TE(i,t,t.next,r)&&rl(i,r)&&rl(r,i)&&(e.push(i.i,t.i,r.i),sl(t),sl(t.next),t=n=r),t=t.next}while(t!==n);return So(t)}function xL(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&wL(o,a)){let c=EE(o,a);o=So(o,o.next),c=So(c,c.next),il(o,e,t,i,r,s,0),il(c,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function yL(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,c=s<o-1?e[s+1]*i:n.length,l=bE(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(EL(l))}r.sort(_L);for(let s=0;s<r.length;s++)t=vL(r[s],t);return t}function _L(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function vL(n,e){let t=ML(n,e);if(!t)return e;let i=EE(t,n);return So(i,i.next),So(t,t.next)}function ML(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(Oa(n,t))return t;do{if(Oa(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let p=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=i&&p>s&&(s=p,o=t.x<t.next.x?t:t.next,p===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&SE(r<l?i:s,r,c,l,r<l?s:i,r,t.x,t.y)){let p=Math.abs(r-t.y)/(i-t.x);rl(t,n)&&(p<u||p===u&&(t.x>o.x||t.x===o.x&&bL(o,t)))&&(o=t,u=p)}t=t.next}while(t!==a);return o}function bL(n,e){return hn(n.prev,n,e.prev)<0&&hn(e.next,n,n.next)<0}function SL(n,e,t,i){let r=n;do r.z===0&&(r.z=cm(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,TL(r)}function TL(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function cm(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function EL(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function SE(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function kc(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&SE(n,e,t,i,r,s,o,a)}function wL(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!AL(n,e)&&(rl(n,e)&&rl(e,n)&&IL(n,e)&&(hn(n.prev,n,e.prev)||hn(n,e.prev,e))||Oa(n,e)&&hn(n.prev,n,n.next)>0&&hn(e.prev,e,e.next)>0)}function hn(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Oa(n,e){return n.x===e.x&&n.y===e.y}function TE(n,e,t,i){let r=Rp(hn(n,e,t)),s=Rp(hn(n,e,i)),o=Rp(hn(t,i,n)),a=Rp(hn(t,i,e));return!!(r!==s&&o!==a||r===0&&Ip(n,t,e)||s===0&&Ip(n,i,e)||o===0&&Ip(t,n,i)||a===0&&Ip(t,e,i))}function Ip(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Rp(n){return n>0?1:n<0?-1:0}function AL(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&TE(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function rl(n,e){return hn(n.prev,n,n.next)<0?hn(n,e,n.next)>=0&&hn(n,n.prev,e)>=0:hn(n,e,n.prev)<0||hn(n,n.next,e)<0}function IL(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function EE(n,e){let t=lm(n.i,n.x,n.y),i=lm(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function TT(n,e,t,i){let r=lm(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function sl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function lm(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function RL(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var um=class{static triangulate(e,t,i=2){return fL(e,t,i)}},ol=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];ET(e),wT(i,e);let o=e.length;t.forEach(ET);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,wT(i,t[c]);let a=um.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function ET(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function wT(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ws=class n extends jp{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},To=class n extends Pt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,p=e/a,h=t/c,f=[],d=[],_=[],g=[];for(let x=0;x<u;x++){let T=x*h-o;for(let v=0;v<l;v++){let M=v*p-s;d.push(M,-T,0),_.push(0,0,1),g.push(v/a),g.push(1-x/c)}}for(let x=0;x<c;x++)for(let T=0;T<a;T++){let v=T+l*x,M=T+l*(x+1),A=T+1+l*(x+1),b=T+1+l*x;f.push(v,M,b),f.push(M,A,b)}this.setIndex(f),this.setAttribute("position",new Ke(d,3)),this.setAttribute("normal",new Ke(_,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var al=class n extends Pt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],p=new O,h=new O,f=[],d=[],_=[],g=[];for(let x=0;x<=i;x++){let T=[],v=x/i,M=o+v*a,A=e*Math.cos(M),b=Math.sqrt(e*e-A*A),m=0;x===0&&o===0?m=.5/t:x===i&&c===Math.PI&&(m=-.5/t);for(let S=0;S<=t;S++){let P=S/t,C=r+P*s;p.x=-b*Math.cos(C),p.y=A,p.z=b*Math.sin(C),d.push(p.x,p.y,p.z),h.copy(p).normalize(),_.push(h.x,h.y,h.z),g.push(P+m,1-v),T.push(l++)}u.push(T)}for(let x=0;x<i;x++)for(let T=0;T<t;T++){let v=u[x][T+1],M=u[x][T],A=u[x+1][T],b=u[x+1][T+1];(x!==0||o>0)&&f.push(v,M,b),(x!==i-1||c<Math.PI)&&f.push(M,A,b)}this.setIndex(f),this.setAttribute("position",new Ke(d,3)),this.setAttribute("normal",new Ke(_,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var xs=class n extends Pt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);let c=[],l=[],u=[],p=[],h=new O,f=new O,d=new O;for(let _=0;_<=i;_++){let g=o+_/i*a;for(let x=0;x<=r;x++){let T=x/r*s;f.x=(e+t*Math.cos(g))*Math.cos(T),f.y=(e+t*Math.cos(g))*Math.sin(T),f.z=t*Math.sin(g),l.push(f.x,f.y,f.z),h.x=e*Math.cos(T),h.y=e*Math.sin(T),d.subVectors(f,h).normalize(),u.push(d.x,d.y,d.z),p.push(x/r),p.push(_/i)}}for(let _=1;_<=i;_++)for(let g=1;g<=r;g++){let x=(r+1)*_+g-1,T=(r+1)*(_-1)+g-1,v=(r+1)*(_-1)+g,M=(r+1)*_+g;c.push(x,T,M),c.push(T,v,M)}this.setIndex(c),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function No(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(AT(r))r.isRenderTargetTexture?(Ve("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(AT(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function ci(n){let e={};for(let t=0;t<n.length;t++){let i=No(n[t]);for(let r in i)e[r]=i[r]}return e}function AT(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function CL(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Xm(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var wE={clone:No,merge:ci},PL=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,LL=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gr=class extends Bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=PL,this.fragmentShader=LL,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=No(e.uniforms),this.uniformsGroups=CL(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ie().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ne().fromArray(r.value);break;case"v3":this.uniforms[i].value=new O().fromArray(r.value);break;case"v4":this.uniforms[i].value=new ht().fromArray(r.value);break;case"m3":this.uniforms[i].value=new it().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Ce().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Kp=class extends Gr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ys=class extends Bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},yi=class extends ys{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ne(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ct(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return qi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){qi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Vr=class extends Bn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ie(16777215),this.specular=new Ie(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=gl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var cl=class extends Bn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=gl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yp=class extends Bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zp=class extends Bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Bc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function DL(n){function e(r,s){return n[r]-n[s]}let t=n.length,i=new Array(t);for(let r=0;r!==t;++r)i[r]=r;return i.sort(e),i}function IT(n,e,t){let i=n.length,r=new n.constructor(i);for(let s=0,o=0;o!==i;++s){let a=t[s]*e;for(let c=0;c!==e;++c)r[o++]=n[a+c]}return r}function OL(n,e,t,i){let r=1,s=n[0];for(;s!==void 0&&s[i]===void 0;)s=n[r++];if(s===void 0)return;let o=s[i];if(o!==void 0)if(Array.isArray(o))do o=s[i],o!==void 0&&(e.push(s.time),t.push(...o)),s=n[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[i],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=n[r++];while(s!==void 0);else do o=s[i],o!==void 0&&(e.push(s.time),t.push(o)),s=n[r++];while(s!==void 0)}var Hr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Jp=class extends Hr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rm,endingEnd:rm}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case sm:s=e,a=2*t-i;break;case om:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case sm:o=e,c=2*i-t;break;case om:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,p=this._offsetNext,h=this._weightPrev,f=this._weightNext,d=(i-t)/(r-t),_=d*d,g=_*d,x=-h*g+2*h*_-h*d,T=(1+h)*g+(-1.5-2*h)*_+(-.5+h)*d+1,v=(-1-f)*g+(1.5+f)*_+.5*d,M=f*g-f*_;for(let A=0;A!==a;++A)s[A]=x*o[u+A]+T*o[l+A]+v*o[c+A]+M*o[p+A];return s}},Qp=class extends Hr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(r-t),p=1-u;for(let h=0;h!==a;++h)s[h]=o[l+h]*p+o[c+h]*u;return s}},eh=class extends Hr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},th=class extends Hr{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,p=this.outTangents;if(!u||!p){let d=(i-t)/(r-t),_=1-d;for(let g=0;g!==a;++g)s[g]=o[l+g]*_+o[c+g]*d;return s}let h=a*2,f=e-1;for(let d=0;d!==a;++d){let _=o[l+d],g=o[c+d],x=f*h+d*2,T=p[x],v=p[x+1],M=e*h+d*2,A=u[M],b=u[M+1],m=FL(i,t,T,A,r);s[d]=AE(m,_,v,b,g)}return s}};function AE(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function NL(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function FL(n,e,t,i,r){let s=(n-e)/(r-e);for(let o=0;o<8;o++){let a=AE(s,e,t,i,r)-n;if(Math.abs(a)<1e-10)break;let c=NL(s,e,t,i,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-a/c))}return s}var Ei=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vs(t,this.TimeBufferType),this.values=Vs(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Vs(e.times,Array),values:Vs(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Bc(e.settings)&&(i.settings={inTangents:Vs(e.settings.inTangents,Array),outTangents:Vs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new th(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case yo:t=this.InterpolantFactoryMethodDiscrete;break;case _o:t=this.InterpolantFactoryMethodLinear;break;case Dp:t=this.InterpolantFactoryMethodSmooth;break;case im:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ve("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yo;case this.InterpolantFactoryMethodLinear:return _o;case this.InterpolantFactoryMethodSmooth:return Dp;case this.InterpolantFactoryMethodBezier:return im}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Bc(this.settings)&&(RT(this.settings.inTangents,e),RT(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Bc(this.settings)&&(CT(this.settings.inTangents,e),CT(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){Qe("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){Qe("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&CP(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){Qe("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Dp,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let p=a*i,h=p-i,f=p+i;for(let d=0;d!==i;++d){let _=t[p+d];if(_!==t[h+d]||_!==t[f+d]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let p=a*i,h=o*i;for(let f=0;f!==i;++f)t[h+f]=t[p+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Bc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function RT(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function CT(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ei.prototype.ValueTypeName="";Ei.prototype.TimeBufferType=Float32Array;Ei.prototype.ValueBufferType=Float32Array;Ei.prototype.DefaultInterpolation=_o;var _s=class extends Ei{constructor(e,t,i){super(e,t,i)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=yo;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends Ei{constructor(e,t,i,r){super(e,t,i,r)}};ll.prototype.ValueTypeName="color";var hr=class extends Ei{constructor(e,t,i,r){super(e,t,i,r)}};hr.prototype.ValueTypeName="number";var nh=class extends Hr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)At.slerpFlat(s,0,o,l-a,o,l,c);return s}},fr=class extends Ei{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new nh(this.times,this.values,this.getValueSize(),e)}};fr.prototype.ValueTypeName="quaternion";fr.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends Ei{constructor(e,t,i){super(e,t,i)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=yo;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var $r=class extends Ei{constructor(e,t,i,r){super(e,t,i,r)}};$r.prototype.ValueTypeName="vector";var Eo=class{constructor(e="",t=-1,i=[],r=cE){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=Kr(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,r=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(kL(i[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=i.length;s!==o;++s)t.push(Ei.toJSON(i[s]));return r}static CreateFromMorphTargetSequence(e,t,i,r){let s=t.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);let u=DL(c);c=IT(c,1,u),l=IT(l,1,u),!r&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new hr(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(s);if(u&&u.length>1){let p=u[1],h=r[p];h||(r[p]=h=[]),h.push(l)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,i));return o}resetDuration(){let e=this.tracks,t=0;for(let i=0,r=e.length;i!==r;++i){let s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function UL(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return hr;case"vector":case"vector2":case"vector3":case"vector4":return $r;case"color":return ll;case"quaternion":return fr;case"bool":case"boolean":return _s;case"string":return vs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function kL(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=UL(n.type);if(n.times===void 0){let i=[],r=[];OL(n.keys,i,r,"value"),n.times=i,n.values=r}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),Bc(n.settings)&&(t.settings={inTangents:Vs(n.settings.inTangents,Float32Array),outTangents:Vs(n.settings.outTangents,Float32Array)}),t}var Ur={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(PT(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!PT(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function PT(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ih=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,p){return l.push(u,p),this},this.removeHandler=function(u){let p=l.indexOf(u);return p!==-1&&l.splice(p,2),this},this.getHandler=function(u){for(let p=0,h=l.length;p<h;p+=2){let f=l[p],d=l[p+1];if(f.global&&(f.lastIndex=0),f.test(u))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},IE=new ih,Dn=class{constructor(e){this.manager=e!==void 0?e:IE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Dn.DEFAULT_MATERIAL_NAME="__DEFAULT";var us={},pm=class extends Error{constructor(e,t){super(e),this.response=t}},wi=class extends Dn{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Ur.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(us[e]!==void 0){us[e].push({onLoad:t,onProgress:i,onError:r});return}us[e]=[],us[e].push({onLoad:t,onProgress:i,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ve("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=us[e],p=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=h?parseInt(h):0,d=f!==0,_=0,g=new ReadableStream({start(x){T();function T(){p.read().then(({done:v,value:M})=>{if(v)x.close();else{_+=M.byteLength;let A=new ProgressEvent("progress",{lengthComputable:d,loaded:_,total:f});for(let b=0,m=u.length;b<m;b++){let S=u[b];S.onProgress&&S.onProgress(A)}x.enqueue(M),T()}},v=>{x.error(v)})}}});return new Response(g)}else throw new pm(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let p=/charset="?([^;"\s]*)"?/i.exec(a),h=p&&p[1]?p[1].toLowerCase():void 0,f=new TextDecoder(h);return l.arrayBuffer().then(d=>f.decode(d))}}}).then(l=>{Ur.add(`file:${e}`,l);let u=us[e];delete us[e];for(let p=0,h=u.length;p<h;p++){let f=u[p];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=us[e];if(u===void 0)throw this.manager.itemError(e),l;delete us[e];for(let p=0,h=u.length;p<h;p++){let f=u[p];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var _a=new WeakMap,rh=class extends Dn{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Ur.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let p=_a.get(o);p===void 0&&(p=[],_a.set(o,p)),p.push({onLoad:t,onError:r})}return o}let a=wa("img");function c(){u(),t&&t(this);let p=_a.get(this)||[];for(let h=0;h<p.length;h++){let f=p[h];f.onLoad&&f.onLoad(this)}_a.delete(this),s.manager.itemEnd(e)}function l(p){u(),r&&r(p),Ur.remove(`image:${e}`);let h=_a.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onError&&d.onError(p)}_a.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ur.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var wo=class extends Dn{constructor(e){super(e)}load(e,t,i,r){let s=new Ln,o=new rh(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},qs=class extends Ut{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ul=class extends qs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},em=new Ce,LT=new O,DT=new O,Na=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=Ii,this.map=null,this.mapPass=null,this.matrix=new Ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $s,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;LT.setFromMatrixPosition(e.matrixWorld),t.position.copy(LT),DT.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(DT),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){em.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(em,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,c=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===Ea||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(em)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Cp=new O,Pp=new At,Fr=new O,pl=class extends Ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Cp,Pp,Fr),Fr.x===1&&Fr.y===1&&Fr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cp,Pp,Fr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Cp,Pp,Fr),Fr.x===1&&Fr.y===1&&Fr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cp,Pp,Fr.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Gs=new O,OT=new Ne,NT=new Ne,Tn=class extends pl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vo*2*Math.atan(Math.tan(zc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gs.x,Gs.y).multiplyScalar(-e/Gs.z),Gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gs.x,Gs.y).multiplyScalar(-e/Gs.z)}getViewSize(e,t){return this.getViewBounds(e,OT,NT),t.subVectors(NT,OT)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(zc*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hm=class extends Na{constructor(){super(new Tn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=vo*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ao=class extends qs{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new hm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},fm=class extends Na{constructor(){super(new Tn(90,1,.5,500)),this.isPointLightShadow=!0}},Xs=class extends qs{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new fm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Io=class extends pl{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},dm=class extends Na{constructor(){super(new Io(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ms=class extends qs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ut.DEFAULT_UP),this.updateMatrix(),this.target=new Ut,this.shadow=new dm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},hl=class extends qs{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var dr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var tm=new WeakMap,fl=class extends Dn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ve("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ve("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Ur.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(l=>{tm.has(o)===!0?(r&&r(tm.get(o)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(l),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ur.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){r&&r(l),tm.set(c,l),Ur.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Ur.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var va=-90,Ma=1,Fa=class extends Ut{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Tn(va,Ma,e,t);r.layers=this.layers,this.add(r);let s=new Tn(va,Ma,e,t);s.layers=this.layers,this.add(s);let o=new Tn(va,Ma,e,t);o.layers=this.layers,this.add(o);let a=new Tn(va,Ma,e,t);a.layers=this.layers,this.add(a);let c=new Tn(va,Ma,e,t);c.layers=this.layers,this.add(c);let l=new Tn(va,Ma,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===Wi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ea)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,p=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(p,h,f),e.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},sh=class extends Tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var jm="\\[\\]\\.:\\/",BL=new RegExp("["+jm+"]","g"),Km="[^"+jm+"]",zL="[^"+jm.replace("\\.","")+"]",GL=/((?:WC+[\/:])*)/.source.replace("WC",Km),VL=/(WCOD+)?/.source.replace("WCOD",zL),HL=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Km),$L=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Km),WL=new RegExp("^"+GL+VL+HL+$L+"$"),qL=["material","materials","bones","map"],Lp=["__proto__","constructor","prototype"],mm=class{constructor(e,t,i){let r=i||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Nt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(BL,"")}static parseTrackName(e){let t=WL.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);qL.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ve("PropertyBinding: No target node found for track: "+this.path+".");return}if(Lp.includes(i)||Lp.includes(t.objectIndex)||Lp.includes(r)||Lp.includes(s)){Qe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(o[s]===void 0){Qe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=mm;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cxe=new Float32Array(1);var FT=new Ce,Ro=class{constructor(e,t,i=0,r=1/0){this.ray=new zr(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Ra,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Qe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return FT.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(FT),this}intersectObject(e,t=!0,i=[]){return gm(e,this,i,t),i.sort(UT),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)gm(e[r],this,i,t);return i.sort(UT),i}};function UT(n,e){return n.distance-e.distance}function gm(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)gm(s[o],e,t,!0)}}var Ua=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=ct(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(ct(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var xm=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};var dl=class extends ds{constructor(e=10,t=10,i=4473924,r=8947848){i=new Ie(i),r=new Ie(r);let s=t/2,o=e/t,a=e/2,c=[],l=[];for(let h=0,f=0,d=-a;h<=t;h++,d+=o){c.push(-a,0,d,a,0,d),c.push(d,0,-a,d,0,a);let _=h===s?i:r;_.toArray(l,f),f+=3,_.toArray(l,f),f+=3,_.toArray(l,f),f+=3,_.toArray(l,f),f+=3}let u=new Pt;u.setAttribute("position",new Ke(c,3)),u.setAttribute("color",new Ke(l,3));let p=new xi({vertexColors:!0,toneMapped:!1});super(u,p),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var Co=class extends ur{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Ym(n,e,t,i){let r=XL(i);switch(t){case Fm:return n*e;case uh:return n*e/r.components*r.byteLength;case ph:return n*e/r.components*r.byteLength;case Zs:return n*e*2/r.components*r.byteLength;case hh:return n*e*2/r.components*r.byteLength;case Um:return n*e*3/r.components*r.byteLength;case Xi:return n*e*4/r.components*r.byteLength;case fh:return n*e*4/r.components*r.byteLength;case _l:case vl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ml:case bl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mh:case xh:return Math.max(n,16)*Math.max(e,8)/4;case dh:case gh:return Math.max(n,8)*Math.max(e,8)/2;case yh:case _h:case Mh:case bh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case vh:case Sl:case Sh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Th:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Eh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case wh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ah:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ih:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Rh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ch:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ph:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Lh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Dh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Oh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Nh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Fh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Uh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case kh:case Bh:case zh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Gh:case Vh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Tl:case Hh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function XL(n){switch(n){case Ii:case Lm:return{byteLength:1,components:1};case Ga:case Dm:case gr:return{byteLength:2,components:1};case ch:case lh:return{byteLength:2,components:4};case mr:case ah:case vi:return{byteLength:4,components:1};case Om:case Nm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ve("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function YE(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function KL(n){let e=new WeakMap;function t(c,l){let u=c.array,p=c.usage,h=u.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,u,p),c.onUploadCallback();let d;if(u instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)d=n.HALF_FLOAT;else if(u instanceof Uint16Array)d=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=n.SHORT;else if(u instanceof Uint32Array)d=n.UNSIGNED_INT;else if(u instanceof Int32Array)d=n.INT;else if(u instanceof Int8Array)d=n.BYTE;else if(u instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:h}}function i(c,l,u){let p=l.array,h=l.updateRanges;if(n.bindBuffer(u,c),h.length===0)n.bufferSubData(u,0,p);else{h.sort(r);let f=0;for(let d=1;d<h.length;d++){let _=h[f],g=h[d];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,h[f]=g)}h.length=f+1;for(let d=0,_=h.length;d<_;d++){let g=h[d];n.bufferSubData(u,g.start*p.BYTES_PER_ELEMENT,p,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(c,l){return c.start-l.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let p=e.get(c);(!p||p.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,l),u.version=c.version}}return{get:s,remove:o,update:a}}var YL=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ZL=`#ifdef USE_ALPHAHASH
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
#endif`,JL=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,QL=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eD=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tD=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nD=`#ifdef USE_AOMAP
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
#endif`,iD=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,rD=`#ifdef USE_BATCHING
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
#endif`,sD=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,oD=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,aD=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cD=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lD=`#ifdef USE_IRIDESCENCE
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
#endif`,uD=`#ifdef USE_BUMPMAP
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
#endif`,pD=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hD=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fD=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dD=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mD=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gD=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,xD=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yD=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_D=`#define PI 3.141592653589793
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
} // validated`,vD=`vec3 transformedNormal = objectNormal;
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
#endif`,MD=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bD=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,SD=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,TD=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ED="gl_FragColor = linearToOutputTexel( gl_FragColor );",wD=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,AD=`#ifdef USE_ENVMAP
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
#endif`,ID=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,RD=`#ifdef USE_ENVMAP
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
#endif`,CD=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,PD=`#ifdef USE_ENVMAP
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
#endif`,LD=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,DD=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,OD=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ND=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,FD=`#ifdef USE_GRADIENTMAP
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
}`,UD=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kD=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,BD=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zD=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,GD=`#ifdef USE_ANISOTROPY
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
#endif`,VD=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,HD=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$D=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,WD=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qD=`PhysicalMaterial material;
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
#endif`,XD=`uniform sampler2D dfgLUT;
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
}`,jD=`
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
#endif`,KD=`#if defined( RE_IndirectDiffuse )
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
#endif`,YD=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ZD=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,JD=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,QD=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t3=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n3=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i3=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,r3=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s3=`#if defined( USE_POINTS_UV )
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
#endif`,o3=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a3=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,c3=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l3=`#if defined( USE_MORPHCOLORS )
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
#endif`,u3=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,p3=`#ifdef USE_MORPHTARGETS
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
#endif`,h3=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f3=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,d3=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g3=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x3=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,y3=`#ifdef USE_NORMALMAP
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
#endif`,_3=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,v3=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,b3=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S3=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T3=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,E3=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,w3=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A3=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,I3=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,R3=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,C3=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,O3=`float getShadowMask() {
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
}`,N3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F3=`#ifdef USE_SKINNING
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
#endif`,U3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,k3=`#ifdef USE_SKINNING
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
#endif`,B3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,G3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,V3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,H3=`#ifdef USE_TRANSMISSION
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
#endif`,$3=`#ifdef USE_TRANSMISSION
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
#endif`,W3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,K3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Y3=`uniform sampler2D t2D;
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
}`,Z3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J3=`uniform float backgroundBlurriness;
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
}`,Q3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,e2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t2=`#include <common>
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
}`,n2=`#if DEPTH_PACKING == 3200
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
}`,i2=`#define DISTANCE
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
}`,r2=`#define DISTANCE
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
}`,s2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,o2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a2=`uniform float scale;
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
}`,c2=`uniform vec3 diffuse;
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
}`,l2=`#include <common>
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
}`,u2=`uniform vec3 diffuse;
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
}`,p2=`#define LAMBERT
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
}`,h2=`#define LAMBERT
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
}`,f2=`#define MATCAP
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
}`,d2=`#define MATCAP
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
}`,m2=`#define NORMAL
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
}`,g2=`#define NORMAL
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
}`,x2=`#define PHONG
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
}`,y2=`#define PHONG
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
}`,_2=`#define STANDARD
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
}`,v2=`#define STANDARD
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
}`,M2=`#define TOON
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
}`,b2=`#define TOON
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
}`,S2=`uniform float size;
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
}`,T2=`uniform vec3 diffuse;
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
}`,E2=`#include <common>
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
}`,w2=`uniform vec3 color;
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
}`,A2=`uniform float rotation;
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
}`,I2=`uniform vec3 diffuse;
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
}`,xt={alphahash_fragment:YL,alphahash_pars_fragment:ZL,alphamap_fragment:JL,alphamap_pars_fragment:QL,alphatest_fragment:eD,alphatest_pars_fragment:tD,aomap_fragment:nD,aomap_pars_fragment:iD,batching_pars_vertex:rD,batching_vertex:sD,begin_vertex:oD,beginnormal_vertex:aD,bsdfs:cD,iridescence_fragment:lD,bumpmap_pars_fragment:uD,clipping_planes_fragment:pD,clipping_planes_pars_fragment:hD,clipping_planes_pars_vertex:fD,clipping_planes_vertex:dD,color_fragment:mD,color_pars_fragment:gD,color_pars_vertex:xD,color_vertex:yD,common:_D,defaultnormal_vertex:vD,displacementmap_pars_vertex:MD,displacementmap_vertex:bD,emissivemap_fragment:SD,emissivemap_pars_fragment:TD,colorspace_fragment:ED,colorspace_pars_fragment:wD,envmap_fragment:AD,envmap_common_pars_fragment:ID,envmap_pars_fragment:RD,envmap_pars_vertex:CD,envmap_physical_pars_fragment:GD,envmap_vertex:PD,fog_vertex:LD,fog_pars_vertex:DD,fog_fragment:OD,fog_pars_fragment:ND,gradientmap_pars_fragment:FD,lightmap_pars_fragment:UD,lights_lambert_fragment:kD,lights_lambert_pars_fragment:BD,lights_pars_begin:zD,lights_toon_fragment:VD,lights_toon_pars_fragment:HD,lights_phong_fragment:$D,lights_phong_pars_fragment:WD,lights_physical_fragment:qD,lights_physical_pars_fragment:XD,lights_fragment_begin:jD,lights_fragment_maps:KD,lights_fragment_end:YD,lightprobes_pars_fragment:ZD,logdepthbuf_fragment:JD,logdepthbuf_pars_fragment:QD,logdepthbuf_pars_vertex:e3,logdepthbuf_vertex:t3,map_fragment:n3,map_pars_fragment:i3,map_particle_fragment:r3,map_particle_pars_fragment:s3,metalnessmap_fragment:o3,metalnessmap_pars_fragment:a3,morphinstance_vertex:c3,morphcolor_vertex:l3,morphnormal_vertex:u3,morphtarget_pars_vertex:p3,morphtarget_vertex:h3,normal_fragment_begin:f3,normal_fragment_maps:d3,normal_pars_fragment:m3,normal_pars_vertex:g3,normal_vertex:x3,normalmap_pars_fragment:y3,clearcoat_normal_fragment_begin:_3,clearcoat_normal_fragment_maps:v3,clearcoat_pars_fragment:M3,iridescence_pars_fragment:b3,opaque_fragment:S3,packing:T3,premultiplied_alpha_fragment:E3,project_vertex:w3,dithering_fragment:A3,dithering_pars_fragment:I3,roughnessmap_fragment:R3,roughnessmap_pars_fragment:C3,shadowmap_pars_fragment:P3,shadowmap_pars_vertex:L3,shadowmap_vertex:D3,shadowmask_pars_fragment:O3,skinbase_vertex:N3,skinning_pars_vertex:F3,skinning_vertex:U3,skinnormal_vertex:k3,specularmap_fragment:B3,specularmap_pars_fragment:z3,tonemapping_fragment:G3,tonemapping_pars_fragment:V3,transmission_fragment:H3,transmission_pars_fragment:$3,uv_pars_fragment:W3,uv_pars_vertex:q3,uv_vertex:X3,worldpos_vertex:j3,background_vert:K3,background_frag:Y3,backgroundCube_vert:Z3,backgroundCube_frag:J3,cube_vert:Q3,cube_frag:e2,depth_vert:t2,depth_frag:n2,distance_vert:i2,distance_frag:r2,equirect_vert:s2,equirect_frag:o2,linedashed_vert:a2,linedashed_frag:c2,meshbasic_vert:l2,meshbasic_frag:u2,meshlambert_vert:p2,meshlambert_frag:h2,meshmatcap_vert:f2,meshmatcap_frag:d2,meshnormal_vert:m2,meshnormal_frag:g2,meshphong_vert:x2,meshphong_frag:y2,meshphysical_vert:_2,meshphysical_frag:v2,meshtoon_vert:M2,meshtoon_frag:b2,points_vert:S2,points_frag:T2,shadow_vert:E2,shadow_frag:w2,sprite_vert:A2,sprite_frag:I2},Rl=class extends ki{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Qc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new yn(5,5,5),s=new Gr({name:"CubemapFromEquirect",uniforms:No(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_i,blending:Po});s.uniforms.tEquirect.value=t;let o=new pe(r,s),a=t.minFilter;return t.minFilter===Xr&&(t.minFilter=kn),new Fa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Xh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Fa(1,10,null),this._boxMesh=new pe(new yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===bs||e.mapping===Ys?(this._cubemapMaterial===null&&(this._cubemapMaterial=CE(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=RE(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=CE(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=RE(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function jh(n,e,t){return new Rl(n,{minFilter:Xr,generateMipmaps:e,type:gr,colorSpace:gi,depthBuffer:t})}function Wa(n,e,t){return new Gr({name:n,uniforms:e,vertexShader:xt.cube_vert,fragmentShader:t,side:_i,blending:Po,depthTest:!1,depthWrite:!1})}function RE(n){return Wa(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function CE(n){return Wa(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var R2=256,PE=256,C2=512,Qm=class{constructor(e){this._cubeMapGenerator=new Xh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(wl(6/s),16),R2),a=Math.min(2*o,PE),c=2/a,l=2/o,u=Math.max(Math.sqrt(Math.max(s*s-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=jh(o,!1,!1),i.texture.minFilter=kn);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=P2());let h=this._blurMaterial.uniforms;return h.envMap.value=p.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(p.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===bs||e.mapping===Ys?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(wl(r),PE),C2);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=jh(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function P2(){return Wa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var we={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Zr={basic:{uniforms:ci([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:ci([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:ci([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:ci([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:ci([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Ie(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:ci([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:ci([we.points,we.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:ci([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:ci([we.common,we.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:ci([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:ci([we.sprite,we.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distance:{uniforms:ci([we.common,we.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distance_vert,fragmentShader:xt.distance_frag},shadow:{uniforms:ci([we.lights,we.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};Zr.physical={uniforms:ci([Zr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new it},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var Wh={r:0,b:0,g:0},L2=new Ce,ZE=new it;ZE.set(-1,0,0,0,1,0,0,0,1);function D2(n,e,t,i,r,s){let o=new Ie(0),a=r===!0?0:1,c,l,u=null,p=0,h=null,f=new WeakMap,d=null;function _(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){let m=b.mapping;(m===bs||m===Ys||m===Do||m===xl)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(A):b=e.get(b)}return b}function g(A){let b=A.background,m=f.get(A);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(A,m));let S=A.backgroundBlurriness;if(m.texture!==b||m.version!==b.pmremVersion||m.blurriness!==S){let P=b.image;if(!(P&&(b.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;d===null&&(d=new Qm(n)),m.renderTarget=d.fromTexture(b,S,m.renderTarget),m.texture!==b&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),b.addEventListener("dispose",m.onTextureDispose),m.texture=b),m.version=b.pmremVersion,m.blurriness=S}return m.renderTarget.texture}function x(A){let b=!1,m=_(A);m===null?v(o,a):m&&m.isColor&&(v(m,1),b=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,s):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function T(A,b){let m=_(b);m&&m.isCubeTexture?(l===void 0&&(l=new pe(new yn(1,1,1),new Gr({name:"BackgroundCubeMaterial",uniforms:No(Zr.backgroundCube.uniforms),vertexShader:Zr.backgroundCube.vertexShader,fragmentShader:Zr.backgroundCube.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(L2.makeRotationFromEuler(b.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ZE),l.material.toneMapped=nt.getTransfer(m.colorSpace)!==Vt,(u!==m||p!==m.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=m,p=m.version,h=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(c===void 0&&(c=new pe(new To(2,2),new Gr({name:"BackgroundMaterial",uniforms:No(Zr.background.uniforms),vertexShader:Zr.background.vertexShader,fragmentShader:Zr.background.fragmentShader,side:Wr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=m,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=nt.getTransfer(m.colorSpace)!==Vt,m.matrixAutoUpdate===!0&&m.updateMatrix(),c.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||p!==m.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=m,p=m.version,h=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function v(A,b){A.getRGB(Wh,Xm(n)),t.buffers.color.setClear(Wh.r,Wh.g,Wh.b,b,s)}function M(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(A,b=1){o.set(A),a=b,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,v(o,a)},render:x,addToRenderList:T,dispose:M}}function O2(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,o=!1;function a(D,U,N,k,V){let X=!1,H=p(D,k,N,U);s!==H&&(s=H,l(s.object)),X=f(D,k,N,V),X&&d(D,k,N,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,M(D,U,N,k),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return n.createVertexArray()}function l(D){return n.bindVertexArray(D)}function u(D){return n.deleteVertexArray(D)}function p(D,U,N,k){let V=k.wireframe===!0,X=i[U.id];X===void 0&&(X={},i[U.id]=X);let H=D.isInstancedMesh===!0?D.id:0,J=X[H];J===void 0&&(J={},X[H]=J);let q=J[N.id];q===void 0&&(q={},J[N.id]=q);let ne=q[V];return ne===void 0&&(ne=h(c()),q[V]=ne),ne}function h(D){let U=[],N=[],k=[];for(let V=0;V<t;V++)U[V]=0,N[V]=0,k[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:N,attributeDivisors:k,object:D,attributes:{},index:null}}function f(D,U,N,k){let V=s.attributes,X=U.attributes,H=0,J=N.getAttributes();for(let q in J)if(J[q].location>=0){let ce=V[q],Me=X[q];if(Me===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(Me=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(Me=D.instanceColor)),ce===void 0||ce.attribute!==Me||Me&&ce.data!==Me.data)return!0;H++}return s.attributesNum!==H||s.index!==k}function d(D,U,N,k){let V={},X=U.attributes,H=0,J=N.getAttributes();for(let q in J)if(J[q].location>=0){let ce=X[q];ce===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(ce=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(ce=D.instanceColor));let Me={};Me.attribute=ce,ce&&ce.data&&(Me.data=ce.data),V[q]=Me,H++}s.attributes=V,s.attributesNum=H,s.index=k}function _(){let D=s.newAttributes;for(let U=0,N=D.length;U<N;U++)D[U]=0}function g(D){x(D,0)}function x(D,U){let N=s.newAttributes,k=s.enabledAttributes,V=s.attributeDivisors;N[D]=1,k[D]===0&&(n.enableVertexAttribArray(D),k[D]=1),V[D]!==U&&(n.vertexAttribDivisor(D,U),V[D]=U)}function T(){let D=s.newAttributes,U=s.enabledAttributes;for(let N=0,k=U.length;N<k;N++)U[N]!==D[N]&&(n.disableVertexAttribArray(N),U[N]=0)}function v(D,U,N,k,V,X,H){H===!0?n.vertexAttribIPointer(D,U,N,V,X):n.vertexAttribPointer(D,U,N,k,V,X)}function M(D,U,N,k){_();let V=k.attributes,X=N.getAttributes(),H=U.defaultAttributeValues;for(let J in X){let q=X[J];if(q.location>=0){let ne=V[J];if(ne===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&(ne=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&(ne=D.instanceColor)),ne!==void 0){let ce=ne.normalized,Me=ne.itemSize,ze=e.get(ne);if(ze===void 0)continue;let Y=ze.buffer,de=ze.type,Pe=ze.bytesPerElement,He=de===n.INT||de===n.UNSIGNED_INT||ne.gpuType===ah;if(ne.isInterleavedBufferAttribute){let _e=ne.data,Ye=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,en=ne.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let $e=0;$e<q.locationSize;$e++)x(q.location+$e,_e.meshPerAttribute);D.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let $e=0;$e<q.locationSize;$e++)g(q.location+$e);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let $e=0;$e<q.locationSize;$e++)v(q.location+$e,Me/q.locationSize,de,ce,Ye*Pe,(en+Me/q.locationSize*$e)*Pe,He)}else{if(ne.isInstancedBufferAttribute){for(let _e=0;_e<q.locationSize;_e++)x(q.location+_e,ne.meshPerAttribute);D.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let _e=0;_e<q.locationSize;_e++)g(q.location+_e);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let _e=0;_e<q.locationSize;_e++)v(q.location+_e,Me/q.locationSize,de,ce,Me*Pe,Me/q.locationSize*_e*Pe,He)}}else if(H!==void 0){let ce=H[J];if(ce!==void 0)switch(ce.length){case 2:n.vertexAttrib2fv(q.location,ce);break;case 3:n.vertexAttrib3fv(q.location,ce);break;case 4:n.vertexAttrib4fv(q.location,ce);break;default:n.vertexAttrib1fv(q.location,ce)}}}}T()}function A(){P();for(let D in i){let U=i[D];for(let N in U){let k=U[N];for(let V in k){let X=k[V];for(let H in X)u(X[H].object),delete X[H];delete k[V]}}delete i[D]}}function b(D){if(i[D.id]===void 0)return;let U=i[D.id];for(let N in U){let k=U[N];for(let V in k){let X=k[V];for(let H in X)u(X[H].object),delete X[H];delete k[V]}}delete i[D.id]}function m(D){for(let U in i){let N=i[U];for(let k in N){let V=N[k];if(V[D.id]===void 0)continue;let X=V[D.id];for(let H in X)u(X[H].object),delete X[H];delete V[D.id]}}}function S(D){for(let U in i){let N=i[U],k=D.isInstancedMesh===!0?D.id:0,V=N[k];if(V!==void 0){for(let X in V){let H=V[X];for(let J in H)u(H[J].object),delete H[J];delete V[X]}delete N[k],Object.keys(N).length===0&&delete i[U]}}}function P(){C(),o=!0,s!==r&&(s=r,l(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:g,disableUnusedAttributes:T}}function N2(n,e,t){let i;function r(c){i=c}function s(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function o(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let h=0;for(let f=0;f<u;f++)h+=l[f];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function F2(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(m){return!(m!==Xi&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let S=m===gr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==Ii&&m!==vi&&!S&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Ve("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Ve("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Ve("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),T=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:d,maxTextureSize:_,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:T,maxVaryings:v,maxFragmentUniforms:M,maxSamples:A,samples:b}}function U2(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Ui,a=new it,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){let f=p.length!==0||h||i!==0||r;return r=h,i=p.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,h){t=u(p,h,0)},this.setState=function(p,h,f){let d=p.clippingPlanes,_=p.clipIntersection,g=p.clipShadows,x=n.get(p);if(!r||d===null||d.length===0||s&&!g)s?u(null):l();else{let T=s?0:i,v=T*4,M=x.clippingState||null;c.value=M,M=u(d,h,v,f);for(let A=0;A!==v;++A)M[A]=t[A];x.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(p,h,f,d){let _=p!==null?p.length:0,g=null;if(_!==0){if(g=c.value,d!==!0||g===null){let x=f+_*4,T=h.matrixWorldInverse;a.getNormalMatrix(T),(g===null||g.length<x)&&(g=new Float32Array(x));for(let v=0,M=f;v!==_;++v,M+=4)o.copy(p[v]).applyMatrix4(T,a),o.normal.toArray(g,M),g[M+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var LE=256,k2=3,B2=20,JE=256,QE=16,z2=3,G2=new O,V2=new Ie,Kh=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Xh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=G2}=s,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let p=c.autoClear,h=c.autoClearColor,f=c.autoClearDepth,d=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(V2));let g=new Fa(i,r,u);return g.position.copy(a),g.update(c,e),c.autoClear=p,c.autoClearColor=h,c.autoClearDepth=f,c.autoClearStencil=d,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(LE,wl(e))}_fromTexture(e,t){e.mapping===bs||e.mapping===Ys?this._setSize(e.image.length===0?LE:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=jh(e,!1,!1),i=Math.log2(e)-k2;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=jh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=H2(),this._integrationMaterial=$2());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/QE);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-z2)s.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(JE*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=W2());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function H2(){return Wa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${JE}u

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
	`)}function $2(){return Wa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:QE}},`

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
	`)}function W2(){return Wa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${B2}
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
	`)}function q2(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,f=!1){return h==null?null:f?o(h):s(h)}function s(h){if(h&&h.isTexture){let f=h.mapping;if(f===Do||f===xl)if(e.has(h)){let d=e.get(h).texture;return a(d,h.mapping)}else{let d=h.image;if(d&&d.height>0){let _=new Rl(d.height);return _.fromEquirectangularTexture(n,h),e.set(h,_),h.addEventListener("dispose",l),a(_.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,d=f===Do||f===xl,_=f===bs||f===Ys;if(d||_){let g=t.get(h),x=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return i===null&&(i=new Kh(n)),g=d?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let T=h.image;return d&&T&&T.height>0||_&&T&&c(T)?(i===null&&(i=new Kh(n)),g=d?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function a(h,f){return f===Do?h.mapping=bs:f===xl&&(h.mapping=Ys),h}function c(h){let f=0,d=6;for(let _=0;_<d;_++)h[_]!==void 0&&f++;return f===d}function l(h){let f=h.target;f.removeEventListener("dispose",l);let d=e.get(f);d!==void 0&&(e.delete(f),d.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let d=t.get(f);d!==void 0&&(t.delete(f),d.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:p}}function X2(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&qi("WebGLRenderer: "+i+" extension not supported."),r}}}function j2(n,e,t,i){let r={},s=new WeakMap,o=new FinalizationRegistry(d=>delete r[d]);function a(d){c(d.target)}function c(d){d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete r[d.id],o.unregister(d);let _=s.get(d);_&&(e.remove(_),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function l(d,_){return r[_.id]!==void 0||(_.addEventListener("dispose",a),r[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(d){let _=d.attributes;for(let g in _)e.update(_[g],n.ARRAY_BUFFER)}function p(d){let _=d.index,g=d.attributes.position,x=0;if(g===void 0)return;let T=_!==null?_.count:g.count-1,v=g.count>=65535?Hs:Br,M=new v(Math.ceil(T/3)*6,1),A=M.array;if(_!==null){let m=_.array;x=_.version;for(let S=0,P=0;S<T;S+=3){let C=m[S+0],D=m[S+1],U=m[S+2];A[P++]=C,A[P++]=D,A[P++]=D,A[P++]=U,A[P++]=U,A[P++]=C}}else{x=g.version;for(let m=0,S=0;m<T;m+=3){let P=m+0,C=m+1,D=m+2;A[S++]=P,A[S++]=C,A[S++]=C,A[S++]=D,A[S++]=D,A[S++]=P}}M.version=x;let b=s.get(d);b&&e.remove(b),s.set(d,M)}function h(d){let _=s.get(d);if(_){let g=d.index;g!==null&&_.version<g.version&&p(d)}else p(d);return s.get(d)}function f(){for(let d in r){let _=r[d].deref();_!==void 0&&c(_)}}return{get:l,update:u,getWireframeAttribute:h,dispose:f}}function K2(n,e,t){let i;function r(p){i=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function c(p,h){n.drawElements(i,h,s,p*o),t.update(h,i,1)}function l(p,h,f){f!==0&&(n.drawElementsInstanced(i,h,s,p*o,f),t.update(h,i,f))}function u(p,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,p,0,f);let _=0;for(let g=0;g<f;g++)_+=h[g];t.update(_,i,1)}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Y2(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:Qe("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Z2(n,e,t){let i=new WeakMap,r=new ht;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==p){let P=function(){m.dispose(),i.delete(a),a.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],v=0;f===!0&&(v=1),d===!0&&(v=2),_===!0&&(v=3);let M=a.attributes.position.count*v,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let b=new Float32Array(M*A*4*p),m=new $c(b,M,A,p);m.type=vi,m.needsUpdate=!0;let S=v*4;for(let C=0;C<p;C++){let D=g[C],U=x[C],N=T[C],k=M*A*4*C;for(let V=0;V<D.count;V++){let X=V*S;f===!0&&(r.fromBufferAttribute(D,V),b[k+X+0]=r.x,b[k+X+1]=r.y,b[k+X+2]=r.z,b[k+X+3]=0),d===!0&&(r.fromBufferAttribute(U,V),b[k+X+4]=r.x,b[k+X+5]=r.y,b[k+X+6]=r.z,b[k+X+7]=0),_===!0&&(r.fromBufferAttribute(N,V),b[k+X+8]=r.x,b[k+X+9]=r.y,b[k+X+10]=r.z,b[k+X+11]=N.itemSize===4?r.w:1)}}h={count:p,texture:m,size:new Ne(M,A)},i.set(a,h),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let d=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",d),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function J2(n,e,t,i,r){let s=new WeakMap;function o(l){let u=r.render.frame,p=l.geometry,h=e.get(l,p);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return h}function a(){s=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Q2={[Tm]:"LINEAR_TONE_MAPPING",[Em]:"REINHARD_TONE_MAPPING",[wm]:"CINEON_TONE_MAPPING",[Am]:"ACES_FILMIC_TONE_MAPPING",[Rm]:"AGX_TONE_MAPPING",[Cm]:"NEUTRAL_TONE_MAPPING",[Im]:"CUSTOM_TONE_MAPPING"};function eO(n,e,t,i,r,s){let o=new ki(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new Pt;u.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ke([0,2,0,0,2,0],2));let p=new Kp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new pe(u,p),f=new Io(-1,1,1,-1,0,1),d=null,_=null,g=!1,x,T=null,v=[],M=!1,A=performance.now();this.setSize=function(b,m){o.setSize(b,m),a!==null&&a.setSize(b,m),c!==null&&c.setSize(b,m);for(let S=0;S<v.length;S++){let P=v[S];P.setSize&&P.setSize(b,m)}},this.setEffects=function(b){v=b,M=v.length>0&&v[0].isRenderPass===!0;let m=o.width,S=o.height;v.length>0&&a===null&&(a=new ki(m,S,{type:gr,depthBuffer:!1,stencilBuffer:!1}),c=new ki(m,S,{type:gr,depthBuffer:!1,stencilBuffer:!1}));let P=r===!0&&v.some(C=>C.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&l===null&&(l=new gs(m,S),s===!0&&(l.format=jr,l.type=Oo)),o.dispose(),o.depthTexture=P?l:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let C=0;C<v.length;C++){let D=v[C];D.setSize&&D.setSize(m,S),P&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(b,m){if(g||b.toneMapping===qr&&v.length===0)return!1;if(T=m,m!==null){let S=m.width,P=m.height;(o.width!==S||o.height!==P)&&this.setSize(S,P)}return M===!1&&b.setRenderTarget(o),x=b.toneMapping,b.toneMapping=qr,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=x,g=!0;let m=performance.now(),S=(m-A)/1e3;A=m;let P=o,C=a;for(let D=0;D<v.length;D++){let U=v[D];U.enabled!==!1&&(U.render(b,C,P,S),U.needsSwap!==!1&&(P=C,C=C===a?c:a))}if(d!==b.outputColorSpace||_!==b.toneMapping){d=b.outputColorSpace,_=b.toneMapping,p.defines={},nt.getTransfer(d)===Vt&&(p.defines.SRGB_TRANSFER="");let D=Q2[_];D&&(p.defines[D]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=P.texture,b.setRenderTarget(T),b.render(h,f),T=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),p.dispose()}}var ew=new Ln,tw=new gs(1,1),nw=new el(1),iw=new $c,rw=new $p,sw=new Qc,DE=[],OE=[],NE=new Float32Array(16),FE=new Float32Array(9),UE=new Float32Array(4);function qa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=DE[r];if(s===void 0&&(s=new Float32Array(r),DE[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function zn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Gn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Zh(n,e){let t=OE[e];t===void 0&&(t=new Int32Array(e),OE[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function tO(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function nO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zn(t,e))return;n.uniform2fv(this.addr,e),Gn(t,e)}}function iO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zn(t,e))return;n.uniform3fv(this.addr,e),Gn(t,e)}}function rO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zn(t,e))return;n.uniform4fv(this.addr,e),Gn(t,e)}}function sO(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Gn(t,e)}else{if(zn(t,i))return;UE.set(i),n.uniformMatrix2fv(this.addr,!1,UE),Gn(t,i)}}function oO(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Gn(t,e)}else{if(zn(t,i))return;FE.set(i),n.uniformMatrix3fv(this.addr,!1,FE),Gn(t,i)}}function aO(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Gn(t,e)}else{if(zn(t,i))return;NE.set(i),n.uniformMatrix4fv(this.addr,!1,NE),Gn(t,i)}}function cO(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function lO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zn(t,e))return;n.uniform2iv(this.addr,e),Gn(t,e)}}function uO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zn(t,e))return;n.uniform3iv(this.addr,e),Gn(t,e)}}function pO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zn(t,e))return;n.uniform4iv(this.addr,e),Gn(t,e)}}function hO(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function fO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zn(t,e))return;n.uniform2uiv(this.addr,e),Gn(t,e)}}function dO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zn(t,e))return;n.uniform3uiv(this.addr,e),Gn(t,e)}}function mO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zn(t,e))return;n.uniform4uiv(this.addr,e),Gn(t,e)}}function Jh(n){return n.version===0&&(n.compareFunction=Gm,n.needsUpdate=!0),n}function gO(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Jh(tw):s=ew,t.setTexture2D(e||s,r)}function xO(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||rw,r)}function yO(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Jh(nw):s=sw,t.setTextureCube(e||s,r)}function _O(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||iw,r)}function vO(n){switch(n){case 5126:return tO;case 35664:return nO;case 35665:return iO;case 35666:return rO;case 35674:return sO;case 35675:return oO;case 35676:return aO;case 5124:case 35670:return cO;case 35667:case 35671:return lO;case 35668:case 35672:return uO;case 35669:case 35673:return pO;case 5125:return hO;case 36294:return fO;case 36295:return dO;case 36296:return mO;case 35678:case 36198:case 36298:case 36306:case 35682:return gO;case 35679:case 36299:case 36307:return xO;case 35680:case 36300:case 36308:case 36293:return yO;case 36289:case 36303:case 36311:case 36292:return _O}}function MO(n,e){n.uniform1fv(this.addr,e)}function bO(n,e){let t=qa(e,this.size,2);n.uniform2fv(this.addr,t)}function SO(n,e){let t=qa(e,this.size,3);n.uniform3fv(this.addr,t)}function TO(n,e){let t=qa(e,this.size,4);n.uniform4fv(this.addr,t)}function EO(n,e){let t=qa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function wO(n,e){let t=qa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function AO(n,e){let t=qa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function IO(n,e){n.uniform1iv(this.addr,e)}function RO(n,e){n.uniform2iv(this.addr,e)}function CO(n,e){n.uniform3iv(this.addr,e)}function PO(n,e){n.uniform4iv(this.addr,e)}function LO(n,e){n.uniform1uiv(this.addr,e)}function DO(n,e){n.uniform2uiv(this.addr,e)}function OO(n,e){n.uniform3uiv(this.addr,e)}function NO(n,e){n.uniform4uiv(this.addr,e)}function FO(n,e,t){let i=this.cache,r=e.length,s=Zh(t,r);zn(i,s)||(n.uniform1iv(this.addr,s),Gn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Jh(tw):o=ew;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function UO(n,e,t){let i=this.cache,r=e.length,s=Zh(t,r);zn(i,s)||(n.uniform1iv(this.addr,s),Gn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||rw,s[o])}function kO(n,e,t){let i=this.cache,r=e.length,s=Zh(t,r);zn(i,s)||(n.uniform1iv(this.addr,s),Gn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Jh(nw):o=sw;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function BO(n,e,t){let i=this.cache,r=e.length,s=Zh(t,r);zn(i,s)||(n.uniform1iv(this.addr,s),Gn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||iw,s[o])}function zO(n){switch(n){case 5126:return MO;case 35664:return bO;case 35665:return SO;case 35666:return TO;case 35674:return EO;case 35675:return wO;case 35676:return AO;case 5124:case 35670:return IO;case 35667:case 35671:return RO;case 35668:case 35672:return CO;case 35669:case 35673:return PO;case 5125:return LO;case 36294:return DO;case 36295:return OO;case 36296:return NO;case 35678:case 36198:case 36298:case 36306:case 35682:return FO;case 35679:case 36299:case 36307:return UO;case 35680:case 36300:case 36308:case 36293:return kO;case 36289:case 36303:case 36311:case 36292:return BO}}var eg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=vO(t.type)}},tg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zO(t.type)}},ng=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Zm=/(\w+)(\])?(\[|\.)?/g;function kE(n,e){n.seq.push(e),n.map[e.id]=e}function GO(n,e,t){let i=n.name,r=i.length;for(Zm.lastIndex=0;;){let s=Zm.exec(i),o=Zm.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){kE(t,l===void 0?new eg(a,n,e):new tg(a,n,e));break}else{let p=t.map[a];p===void 0&&(p=new ng(a),kE(t,p)),t=p}}}var $a=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);GO(a,c,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function BE(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var VO=37297,HO=0;function $O(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var zE=new it;function WO(n){nt._getMatrix(zE,nt.workingColorSpace,n);let e=`mat3( ${zE.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(n)){case Vc:return[e,"LinearTransferOETF"];case Vt:return[e,"sRGBTransferOETF"];default:return Ve("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function GE(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+$O(n.getShaderSource(e),a)}else return s}function qO(n,e){let t=WO(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var XO={[Tm]:"Linear",[Em]:"Reinhard",[wm]:"Cineon",[Am]:"ACESFilmic",[Rm]:"AgX",[Cm]:"Neutral",[Im]:"Custom"};function jO(n,e){let t=XO[e];return t===void 0?(Ve("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var qh=new O;function KO(){nt.getLuminanceCoefficients(qh);let n=qh.x.toFixed(4),e=qh.y.toFixed(4),t=qh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function YO(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Il).join(`
`)}function ZO(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function JO(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Il(n){return n!==""}function VE(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function HE(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var QO=/^[ \t]*#include +<([\w\d./]+)>/gm;function ig(n){return n.replace(QO,eN)}function eN(n,e){let t=xt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ig(t)}var tN=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $E(n){return n.replace(tN,nN)}function nN(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function WE(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var iN={[ml]:"SHADOWMAP_TYPE_PCF",[ka]:"SHADOWMAP_TYPE_VSM"};function rN(n){return iN[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var sN={[Ys]:"ENVMAP_MODE_REFRACTION"};function oN(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":sN[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var aN={[gl]:"ENVMAP_BLENDING_MULTIPLY",[sE]:"ENVMAP_BLENDING_MIX",[oE]:"ENVMAP_BLENDING_ADD"};function cN(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":aN[n.combine]||"ENVMAP_BLENDING_NONE"}function lN(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=rN(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=oN(t),p=cN(t),h=YO(t),f=ZO(s),d=r.createProgram(),_,g,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Il).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Il).join(`
`),g.length>0&&(g+=`
`)):(_=[WE(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Il).join(`
`),g=[WE(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qr?"#define TONE_MAPPING":"",t.toneMapping!==qr?xt.tonemapping_pars_fragment:"",t.toneMapping!==qr?jO("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,qO("linearToOutputTexel",t.outputColorSpace),KO(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Il).join(`
`)),o=ig(o),o=VE(o,t),o=HE(o,t),a=ig(a),a=VE(a,t),a=HE(a,t),o=$E(o),a=$E(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===Hm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let T=x+_+o,v=x+g+a,M=BE(r,r.VERTEX_SHADER,T),A=BE(r,r.FRAGMENT_SHADER,v);r.attachShader(d,M),r.attachShader(d,A),t.index0AttributeName!==void 0?r.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(d,0,"position"),r.linkProgram(d);function b(C){if(n.debug.checkShaderErrors){let D=r.getProgramInfoLog(d)||"",U=r.getShaderInfoLog(M)||"",N=r.getShaderInfoLog(A)||"",k=D.trim(),V=U.trim(),X=N.trim(),H=!0,J=!0;if(r.getProgramParameter(d,r.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,d,M,A);else{let q=GE(r,M,"vertex"),ne=GE(r,A,"fragment");Qe("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(d,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+k+`
`+q+`
`+ne)}else k!==""?Ve("WebGLProgram: Program Info Log:",k):(V===""||X==="")&&(J=!1);J&&(C.diagnostics={runnable:H,programLog:k,vertexShader:{log:V,prefix:_},fragmentShader:{log:X,prefix:g}})}r.deleteShader(M),r.deleteShader(A),m=new $a(r,d),S=JO(r,d)}let m;this.getUniforms=function(){return m===void 0&&b(this),m};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(d,VO)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=HO++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=M,this.fragmentShader=A,this}var uN=0,rg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new sg(e),t.set(e,i)),i}},sg=class{constructor(e){this.id=uN++,this.code=e,this.usedTimes=0}};function pN(n){return n===Zs||n===Sl||n===Tl}function hN(n,e,t,i,r,s){let o=new Ra,a=new rg,c=new Set,l=[],u=new Map,p=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return c.add(m),m===0?"uv":`uv${m}`}function d(m,S,P,C,D,U){let N=C.fog,k=D.geometry,V=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?C.environment:null,X=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,H=e.get(m.envMap||V,X),J=h[m.type],q=i.precision;m.precision!==null&&(q=i.getMaxPrecision(m.precision),q!==m.precision&&Ve("WebGLProgram.getParameters:",m.precision,"not supported, using",q,"instead."));let ne=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,ce=ne!==void 0?ne.length:0,Me=0;k.morphAttributes.position!==void 0&&(Me=1),k.morphAttributes.normal!==void 0&&(Me=2),k.morphAttributes.color!==void 0&&(Me=3);let ze,Y,de,Pe;if(J){let Te=Zr[J];ze=Te.vertexShader,Y=Te.fragmentShader}else{ze=m.vertexShader,Y=m.fragmentShader;let Te=a.getVertexShaderStage(m),ft=a.getFragmentShaderStage(m);a.update(m,Te,ft),de=Te.id,Pe=ft.id}let He=n.getRenderTarget(),_e=n.state.buffers.depth.getReversed(),Ye=D.isInstancedMesh===!0,en=D.isBatchedMesh===!0,$e=!!m.map,Ct=!!m.matcap,zt=!!H,vt=zt&&H.isPMREMTexture===!0,An=!!m.aoMap,tn=!!m.lightMap,li=!!m.bumpMap&&m.wireframe===!1,Xt=!!m.normalMap,Pi=!!m.displacementMap,be=!!m.emissiveMap,Re=!!m.metalnessMap,ot=!!m.roughnessMap,qe=m.anisotropy>0,B=m.clearcoat>0,ln=m.diffuseRoughness>0,Tt=m.dispersion>0,Ht=m.retroreflectivity>0,ue=m.iridescence>0,Mn=m.sheen>0,je=m.transmission>0,Xe=qe&&!!m.anisotropyMap,L=B&&!!m.clearcoatMap,I=B&&!!m.clearcoatNormalMap,$=B&&!!m.clearcoatRoughnessMap,re=ln&&!!m.diffuseRoughnessMap,ie=ue&&!!m.iridescenceMap,he=ue&&!!m.iridescenceThicknessMap,ge=Mn&&!!m.sheenColorMap,ee=Mn&&!!m.sheenRoughnessMap,te=!!m.specularMap,fe=!!m.specularColorMap,Fe=!!m.specularIntensityMap,F=je&&!!m.transmissionMap,Q=je&&!!m.thicknessMap,se=!!m.gradientMap,le=!!m.alphaMap,ve=m.alphaTest>0,Se=!!m.alphaHash,et=!!m.extensions,oe=qr;m.toneMapped&&(He===null||He.isXRRenderTarget===!0)&&(oe=n.toneMapping);let ut=vt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ge={shaderID:J,shaderType:m.type,shaderName:m.name,vertexShader:ze,fragmentShader:Y,defines:m.defines,customVertexShaderID:de,customFragmentShaderID:Pe,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:q,batching:en,batchingColor:en&&D._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&D.instanceColor!==null,instancingMorph:Ye&&D.morphTexture!==null,outputColorSpace:He===null?n.outputColorSpace:He.isXRRenderTarget===!0?He.texture.colorSpace:nt.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:$e,matcap:Ct,envMap:zt,envMapMode:zt&&H.mapping,envMapPMREM:vt,envMapMaxLod:vt?ut.length-1:null,envMapSize:vt?ut[0].width:null,aoMap:An,lightMap:tn,bumpMap:li,normalMap:Xt,displacementMap:Pi,emissiveMap:be,normalMapObjectSpace:Xt&&m.normalMapType===uE,normalMapTangentSpace:Xt&&m.normalMapType===Ha,packedNormalMap:Xt&&m.normalMapType===Ha&&pN(m.normalMap.format),metalnessMap:Re,roughnessMap:ot,anisotropy:qe,anisotropyMap:Xe,clearcoat:B,clearcoatMap:L,clearcoatNormalMap:I,clearcoatRoughnessMap:$,diffuseRoughness:ln,diffuseRoughnessMap:re,dispersion:Tt,retroreflection:Ht,iridescence:ue,iridescenceMap:ie,iridescenceThicknessMap:he,sheen:Mn,sheenColorMap:ge,sheenRoughnessMap:ee,specularMap:te,specularColorMap:fe,specularIntensityMap:Fe,transmission:je,transmissionMap:F,thicknessMap:Q,gradientMap:se,opaque:m.transparent===!1&&m.blending===Ba&&m.alphaToCoverage===!1,alphaMap:le,alphaTest:ve,alphaHash:Se,combine:m.combine,mapUv:$e&&f(m.map.channel),aoMapUv:An&&f(m.aoMap.channel),lightMapUv:tn&&f(m.lightMap.channel),bumpMapUv:li&&f(m.bumpMap.channel),normalMapUv:Xt&&f(m.normalMap.channel),displacementMapUv:Pi&&f(m.displacementMap.channel),emissiveMapUv:be&&f(m.emissiveMap.channel),metalnessMapUv:Re&&f(m.metalnessMap.channel),roughnessMapUv:ot&&f(m.roughnessMap.channel),anisotropyMapUv:Xe&&f(m.anisotropyMap.channel),clearcoatMapUv:L&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:I&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:he&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:ee&&f(m.sheenRoughnessMap.channel),specularMapUv:te&&f(m.specularMap.channel),specularColorMapUv:fe&&f(m.specularColorMap.channel),specularIntensityMapUv:Fe&&f(m.specularIntensityMap.channel),transmissionMapUv:F&&f(m.transmissionMap.channel),thicknessMapUv:Q&&f(m.thicknessMap.channel),alphaMapUv:le&&f(m.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Xt||qe),vertexNormals:!!k.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!k.attributes.uv&&($e||le),fog:!!N,useFog:m.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||k.attributes.normal===void 0&&Xt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:_e,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:Me,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Te=>Te.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:oe,decodeVideoTexture:$e&&m.map.isVideoTexture===!0&&nt.getTransfer(m.map.colorSpace)===Vt,decodeVideoTextureEmissive:be&&m.emissiveMap.isVideoTexture===!0&&nt.getTransfer(m.emissiveMap.colorSpace)===Vt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ai,flipSided:m.side===_i,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:et&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&m.extensions.multiDraw===!0||en)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ge.vertexUv1s=c.has(1),Ge.vertexUv2s=c.has(2),Ge.vertexUv3s=c.has(3),c.clear(),Ge}function _(m){let S=[];if(m.shaderID?S.push(m.shaderID):(S.push(m.customVertexShaderID),S.push(m.customFragmentShaderID)),m.defines!==void 0)for(let P in m.defines)S.push(P),S.push(m.defines[P]);return m.isRawShaderMaterial===!1&&(g(S,m),x(S,m)),S.push(m.customProgramCacheKey),S.join()}function g(m,S){m.push(S.precision),m.push(S.outputColorSpace),m.push(S.envMapMode),m.push(S.envMapPMREM),m.push(S.envMapMaxLod),m.push(S.envMapSize),m.push(S.mapUv),m.push(S.alphaMapUv),m.push(S.lightMapUv),m.push(S.aoMapUv),m.push(S.bumpMapUv),m.push(S.normalMapUv),m.push(S.displacementMapUv),m.push(S.emissiveMapUv),m.push(S.metalnessMapUv),m.push(S.roughnessMapUv),m.push(S.anisotropyMapUv),m.push(S.clearcoatMapUv),m.push(S.clearcoatNormalMapUv),m.push(S.clearcoatRoughnessMapUv),m.push(S.diffuseRoughnessMapUv),m.push(S.iridescenceMapUv),m.push(S.iridescenceThicknessMapUv),m.push(S.sheenColorMapUv),m.push(S.sheenRoughnessMapUv),m.push(S.specularMapUv),m.push(S.specularColorMapUv),m.push(S.specularIntensityMapUv),m.push(S.transmissionMapUv),m.push(S.thicknessMapUv),m.push(S.combine),m.push(S.fogExp2),m.push(S.sizeAttenuation),m.push(S.morphTargetsCount),m.push(S.numSunLights),m.push(S.numDirLights),m.push(S.numPointLights),m.push(S.numSpotLights),m.push(S.numSpotLightMaps),m.push(S.numHemiLights),m.push(S.numRectAreaLights),m.push(S.numSunLightShadows),m.push(S.numDirLightShadows),m.push(S.numPointLightShadows),m.push(S.numSpotLightShadows),m.push(S.numSpotLightShadowsWithMaps),m.push(S.numLightProbeGrids),m.push(S.shadowMapType),m.push(S.toneMapping),m.push(S.numClippingPlanes),m.push(S.numClipIntersection),m.push(S.depthPacking)}function x(m,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function T(m){let S=h[m.type],P;if(S){let C=Zr[S];P=wE.clone(C.uniforms)}else P=m.uniforms;return P}function v(m,S){let P=u.get(S);return P!==void 0?++P.usedTimes:(P=new lN(n,S,m,r),l.push(P),u.set(S,P)),P}function M(m){if(--m.usedTimes===0){let S=l.indexOf(m);l[S]=l[l.length-1],l.pop(),u.delete(m.cacheKey),m.destroy()}}function A(m){a.remove(m)}function b(){a.dispose()}return{getParameters:d,getProgramCacheKey:_,getUniforms:T,acquireProgram:v,releaseProgram:M,releaseShaderCache:A,programs:l,dispose:b}}function fN(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function dN(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function qE(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function XE(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,d,_,g,x){let T=n[e];return T===void 0?(T={id:h.id,object:h,geometry:f,material:d,materialVariant:o(h),groupOrder:_,renderOrder:h.renderOrder,z:g,group:x},n[e]=T):(T.id=h.id,T.object=h,T.geometry=f,T.material=d,T.materialVariant=o(h),T.groupOrder=_,T.renderOrder=h.renderOrder,T.z=g,T.group=x),e++,T}function c(h,f,d,_,g,x,T){T.reversedDepth===!0&&(g=-g);let v=a(h,f,d,_,g,x);d.transmission>0?i.push(v):d.transparent===!0?r.push(v):t.push(v)}function l(h,f,d,_,g,x){let T=a(h,f,d,_,g,x);d.transmission>0?i.unshift(T):d.transparent===!0?r.unshift(T):t.unshift(T)}function u(h,f){t.length>1&&t.sort(h||dN),i.length>1&&i.sort(f||qE),r.length>1&&r.sort(f||qE)}function p(){for(let h=e,f=n.length;h<f;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:c,unshift:l,finish:p,sort:u}}function mN(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new XE,n.set(i,[o])):r>=s.length?(o=new XE,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function gN(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new Ie};break;case"SpotLight":t={position:new O,direction:new O,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function xN(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var yN=0;function _N(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function vN(n){let e=new gN,t=xN(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new O,s=new Ce,o=new Ce;function a(l){let u=0,p=0,h=0,f=0,d=0,_=0,g=0,x=0,T=0,v=0,M=0,A=0,b=0,m=0,S=0,P=0;l.sort(_N);for(let D=0,U=l.length;D<U;D++){let N=l[D],k=N.color,V=N.intensity,X=N.distance,H=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Zs?H=N.shadow.map.texture:H=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=k.r*V,p+=k.g*V,h+=k.b*V;else if(N.isSunLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,ne=t.get(N);ne.shadowIntensity=q.intensity,ne.shadowBias=q.bias,ne.shadowNormalBias=q.normalBias,ne.shadowRadius=q.radius,ne.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[d]=ne,i.sunShadowMap[d]=H;let ce=q.getViewportCount();for(let Me=0;Me<ce;Me++)i.sunShadowMatrix[_+Me]=q.getMatrix(Me),i.sunShadowCascade[_+Me]=q._cascadeData[Me];_+=ce,d++}i.sun[f]=J,f++}else if(N.isDirectionalLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let q=N.shadow,ne=t.get(N);ne.shadowIntensity=q.intensity,ne.shadowBias=q.bias,ne.shadowNormalBias=q.normalBias,ne.shadowRadius=q.radius,ne.shadowMapSize=q.mapSize,i.directionalShadow[g]=ne,i.directionalShadowMap[g]=H,i.directionalShadowMatrix[g]=N.shadow.matrix,A++}i.directional[g]=J,g++}else if(N.isSpotLight){let J=e.get(N);J.position.setFromMatrixPosition(N.matrixWorld),J.color.copy(k).multiplyScalar(V),J.distance=X,J.coneCos=Math.cos(N.angle),J.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),J.decay=N.decay,i.spot[T]=J;let q=N.shadow;if(N.map&&(i.spotLightMap[S]=N.map,S++,q.updateMatrices(N),N.castShadow&&P++),i.spotLightMatrix[T]=q.matrix,N.castShadow){let ne=t.get(N);ne.shadowIntensity=q.intensity,ne.shadowBias=q.bias,ne.shadowNormalBias=q.normalBias,ne.shadowRadius=q.radius,ne.shadowMapSize=q.mapSize,i.spotShadow[T]=ne,i.spotShadowMap[T]=H,m++}T++}else if(N.isRectAreaLight){let J=e.get(N);J.color.copy(k).multiplyScalar(V),J.halfWidth.set(N.width*.5,0,0),J.halfHeight.set(0,N.height*.5,0),i.rectArea[v]=J,v++}else if(N.isPointLight){let J=e.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),J.distance=N.distance,J.decay=N.decay,N.castShadow){let q=N.shadow,ne=t.get(N);ne.shadowIntensity=q.intensity,ne.shadowBias=q.bias,ne.shadowNormalBias=q.normalBias,ne.shadowRadius=q.radius,ne.shadowMapSize=q.mapSize,ne.shadowCameraNear=q.camera.near,ne.shadowCameraFar=q.camera.far,i.pointShadow[x]=ne,i.pointShadowMap[x]=H,i.pointShadowMatrix[x]=N.shadow.matrix,b++}i.point[x]=J,x++}else if(N.isHemisphereLight){let J=e.get(N);J.skyColor.copy(N.color).multiplyScalar(V),J.groundColor.copy(N.groundColor).multiplyScalar(V),i.hemi[M]=J,M++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=p,i.ambient[2]=h;let C=i.hash;(C.sunLength!==f||C.directionalLength!==g||C.pointLength!==x||C.spotLength!==T||C.rectAreaLength!==v||C.hemiLength!==M||C.numSunShadows!==d||C.numDirectionalShadows!==A||C.numPointShadows!==b||C.numSpotShadows!==m||C.numSpotMaps!==S)&&(i.sun.length=f,i.directional.length=g,i.spot.length=T,i.rectArea.length=v,i.point.length=x,i.hemi.length=M,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,C.sunLength=f,C.directionalLength=g,C.pointLength=x,C.spotLength=T,C.rectAreaLength=v,C.hemiLength=M,C.numSunShadows=d,C.numDirectionalShadows=A,C.numPointShadows=b,C.numSpotShadows=m,C.numSpotMaps=S,i.version=yN++)}function c(l,u){let p=0,h=0,f=0,d=0,_=0,g=0,x=u.matrixWorldInverse;for(let T=0,v=l.length;T<v;T++){let M=l[T];if(M.isSunLight){let A=i.sun[p];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(x),p++}else if(M.isDirectionalLight){let A=i.directional[h];A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(x),h++}else if(M.isSpotLight){let A=i.spot[d];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(x),A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(x),d++}else if(M.isRectAreaLight){let A=i.rectArea[_];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(x),o.identity(),s.copy(M.matrixWorld),s.premultiply(x),o.extractRotation(s),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(x),f++}else if(M.isHemisphereLight){let A=i.hemi[g];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(x),g++}}}return{setup:a,setupView:c,state:i}}function jE(n){let e=new vN(n),t=[],i=[],r=[];function s(p){u.camera=p,t.length=0,i.length=0,r.length=0}function o(p){p.isLightProbeGrid?r.push(p):t.push(p)}function a(p){i.push(p)}function c(){e.setup(t),r.sort((p,h)=>p.priority-h.priority||p.id-h.id)}function l(p){e.setupView(t,p)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function MN(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new jE(n),e.set(r,[a])):s>=o.length?(a=new jE(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var bN=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,SN=`uniform sampler2D shadow_pass;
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
}`,TN=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],EN=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],KE=new Ce,Al=new O,Jm=new O;function wN(n,e,t){let i=new $s,r=new Ne,s=new Ne,o=new ht,a=new Yp,c=new Zp,l={},u=t.maxTextureSize,p={[Wr]:_i,[_i]:Wr,[Ai]:Ai},h=new Gr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:bN,fragmentShader:SN}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let d=new Pt;d.setAttribute("position",new Wt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new pe(d,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ml;let x=this.type;this.render=function(b,m,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===zT&&(Ve("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ml);let P=n.getRenderTarget(),C=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Po),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let N=x!==this.type;N&&m.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(V=>V.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,V=b.length;k<V;k++){let X=b[k],H=X.shadow;if(H===void 0){Ve("WebGLShadowMap:",X,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let J=H.getFrameExtents();r.multiply(J),s.copy(H.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/J.x),r.x=s.x*J.x,H.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/J.y),r.y=s.y*J.y,H.mapSize.y=s.y));let q=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=q,H.map===null||N===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===ka){if(X.isPointLight){Ve("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new ki(r.x,r.y,{format:Zs,type:gr,minFilter:kn,magFilter:kn,generateMipmaps:!1}),H.map.texture.name=X.name+".shadowMap",H.map.depthTexture=new gs(r.x,r.y,vi),H.map.depthTexture.name=X.name+".shadowMapDepth",H.map.depthTexture.format=kr,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Yt,H.map.depthTexture.magFilter=Yt}else X.isPointLight?(H.map=new Rl(r.x),H.map.depthTexture=new el(r.x,mr)):(H.map=new ki(r.x,r.y),H.map.depthTexture=new gs(r.x,r.y,mr)),H.map.depthTexture.name=X.name+".shadowMap",H.map.depthTexture.format=kr,this.type===ml?(H.map.depthTexture.compareFunction=q?zm:Bm,H.map.depthTexture.minFilter=kn,H.map.depthTexture.magFilter=kn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Yt,H.map.depthTexture.magFilter=Yt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==r.x||H.map.height!==r.y)&&H.map.setSize(r.x,r.y);let ne=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();X.isPointLight!==!0&&H.updateMatrices(X,S);let ce=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:S.layers;for(let Me=0;Me<ne;Me++){let ze=H.getCamera(Me);if(X.isPointLight){let Y=H.camera,de=H.matrix,Pe=X.distance||Y.far;Pe!==Y.far&&(Y.far=Pe,Y.updateProjectionMatrix()),Al.setFromMatrixPosition(X.matrixWorld),Y.position.copy(Al),Jm.copy(Y.position),Jm.add(TN[Me]),Y.up.copy(EN[Me]),Y.lookAt(Jm),Y.updateMatrixWorld(),de.makeTranslation(-Al.x,-Al.y,-Al.z),KE.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),H._frustum.setFromProjectionMatrix(KE,Y.coordinateSystem,Y.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,Me),n.clear();else{Me===0&&(n.setRenderTarget(H.map),n.clear());let Y=H.getViewport(Me);o.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),U.viewport(o)}i=H.getFrustum(Me),M(m,S,ze,X,ce,this.type)}H.isPointLightShadow!==!0&&this.type===ka&&T(H,S),H.needsUpdate=!1}x=this.type,g.needsUpdate=!1,n.setRenderTarget(P,C,D)};function T(b,m){let S=e.update(_);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new ki(r.x,r.y,{format:Zs,type:gr}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(m,null,S,h,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(m,null,S,f,_,null)}function v(b,m,S,P){let C=null,D=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)C=D;else if(C=S.isPointLight===!0?c:a,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let U=C.uuid,N=m.uuid,k=l[U];k===void 0&&(k={},l[U]=k);let V=k[N];V===void 0&&(V=C.clone(),k[N]=V,m.addEventListener("dispose",A)),C=V}if(C.visible=m.visible,C.wireframe=m.wireframe,P===ka?C.side=m.shadowSide!==null?m.shadowSide:m.side:C.side=m.shadowSide!==null?m.shadowSide:p[m.side],C.alphaMap=m.alphaMap,C.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,C.map=m.map,C.clipShadows=m.clipShadows,C.clippingPlanes=m.clippingPlanes,C.clipIntersection=m.clipIntersection,C.displacementMap=m.displacementMap,C.displacementScale=m.displacementScale,C.displacementBias=m.displacementBias,C.wireframeLinewidth=m.wireframeLinewidth,C.linewidth=m.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let U=n.properties.get(C);U.light=S}return C}function M(b,m,S,P,C,D){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&D===ka)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let k=e.update(b),V=b.material;if(Array.isArray(V)){let X=k.groups;for(let H=0,J=X.length;H<J;H++){let q=X[H],ne=V[q.materialIndex];if(ne&&ne.visible){let ce=v(b,ne,P,D);b.onBeforeShadow(n,b,m,S,k,ce,q),n.renderBufferDirect(S,null,k,ce,b,q),b.onAfterShadow(n,b,m,S,k,ce,q)}}}else if(V.visible){let X=v(b,V,P,D);b.onBeforeShadow(n,b,m,S,k,X,null),n.renderBufferDirect(S,null,k,X,b,null),b.onAfterShadow(n,b,m,S,k,X,null)}}let N=b.children;for(let k=0,V=N.length;k<V;k++)M(N[k],m,S,P,C,D)}function A(b){b.target.removeEventListener("dispose",A);for(let S in l){let P=l[S],C=b.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function AN(n,e){function t(){let F=!1,Q=new ht,se=null,le=new ht(0,0,0,0);return{setMask:function(ve){se!==ve&&!F&&(n.colorMask(ve,ve,ve,ve),se=ve)},setLocked:function(ve){F=ve},setClear:function(ve,Se,et,oe,ut){ut===!0&&(ve*=oe,Se*=oe,et*=oe),Q.set(ve,Se,et,oe),le.equals(Q)===!1&&(n.clearColor(ve,Se,et,oe),le.copy(Q))},reset:function(){F=!1,se=null,le.set(-1,0,0,0)}}}function i(){let F=!1,Q=!1,se=null,le=null,ve=null;return{setReversed:function(Se){if(Q!==Se){let et=e.get("EXT_clip_control");Se?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),Q=Se;let oe=ve;ve=null,this.setClear(oe)}},getReversed:function(){return Q},setTest:function(Se){Se?_e(n.DEPTH_TEST):Ye(n.DEPTH_TEST)},setMask:function(Se){se!==Se&&!F&&(n.depthMask(Se),se=Se)},setFunc:function(Se){if(Q&&(Se=vE[Se]),le!==Se){switch(Se){case Np:n.depthFunc(n.NEVER);break;case Fp:n.depthFunc(n.ALWAYS);break;case Up:n.depthFunc(n.LESS);break;case Sa:n.depthFunc(n.LEQUAL);break;case kp:n.depthFunc(n.EQUAL);break;case Bp:n.depthFunc(n.GEQUAL);break;case zp:n.depthFunc(n.GREATER);break;case Gp:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}le=Se}},setLocked:function(Se){F=Se},setClear:function(Se){ve!==Se&&(ve=Se,Q&&(Se=1-Se),n.clearDepth(Se))},reset:function(){F=!1,se=null,le=null,ve=null,Q=!1}}}function r(){let F=!1,Q=null,se=null,le=null,ve=null,Se=null,et=null,oe=null,ut=null;return{setTest:function(Ge){F||(Ge?_e(n.STENCIL_TEST):Ye(n.STENCIL_TEST))},setMask:function(Ge){Q!==Ge&&!F&&(n.stencilMask(Ge),Q=Ge)},setFunc:function(Ge,Te,ft){(se!==Ge||le!==Te||ve!==ft)&&(n.stencilFunc(Ge,Te,ft),se=Ge,le=Te,ve=ft)},setOp:function(Ge,Te,ft){(Se!==Ge||et!==Te||oe!==ft)&&(n.stencilOp(Ge,Te,ft),Se=Ge,et=Te,oe=ft)},setLocked:function(Ge){F=Ge},setClear:function(Ge){ut!==Ge&&(n.clearStencil(Ge),ut=Ge)},reset:function(){F=!1,Q=null,se=null,le=null,ve=null,Se=null,et=null,oe=null,ut=null}}}let s=new t,o=new i,a=new r,c={},l=new WeakMap,u={},p={},h={},f=new WeakMap,d=[],_=null,g=!1,x=null,T=null,v=null,M=null,A=null,b=null,m=null,S=new Ie(0,0,0),P=0,C=!1,D=null,U=null,N=null,k=null,V=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,J=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=J>=1):q.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=J>=2);let ne=null,ce={},Me=n.getParameter(n.SCISSOR_BOX),ze=n.getParameter(n.VIEWPORT),Y=new ht().fromArray(Me),de=new ht().fromArray(ze);function Pe(F,Q,se,le){let ve=new Uint8Array(4),Se=n.createTexture();n.bindTexture(F,Se),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let et=0;et<se;et++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,le,0,n.RGBA,n.UNSIGNED_BYTE,ve):n.texImage2D(Q+et,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ve);return Se}let He={};He[n.TEXTURE_2D]=Pe(n.TEXTURE_2D,n.TEXTURE_2D,1),He[n.TEXTURE_CUBE_MAP]=Pe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),He[n.TEXTURE_2D_ARRAY]=Pe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),He[n.TEXTURE_3D]=Pe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),_e(n.DEPTH_TEST),o.setFunc(Sa),Xt(!1),Pi(ym),_e(n.CULL_FACE),tn(Po);function _e(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function Ye(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function en(F,Q){return F===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===Q&&h[n.READ_FRAMEBUFFER]===Q?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Q),h[n.DRAW_FRAMEBUFFER]=Q,h[n.READ_FRAMEBUFFER]=Q,!0):h[F]===Q?!1:(n.bindFramebuffer(F,Q),h[F]=Q,!0)}function $e(F){return F===n.FRAMEBUFFER&&(F=n.DRAW_FRAMEBUFFER),h[F]||null}function Ct(F,Q){let se=d,le=!1;if(F){se=f.get(Q),se===void 0&&(se=[],f.set(Q,se));let ve=F.textures;if(se.length!==ve.length||se[0]!==n.COLOR_ATTACHMENT0){for(let Se=0,et=ve.length;Se<et;Se++)se[Se]=n.COLOR_ATTACHMENT0+Se;se.length=ve.length,le=!0}}else se[0]!==n.BACK&&(se[0]=n.BACK,le=!0);le&&n.drawBuffers(se)}function zt(F){return _!==F?(n.useProgram(F),_=F,!0):!1}let vt={[Lo]:n.FUNC_ADD,[VT]:n.FUNC_SUBTRACT,[HT]:n.FUNC_REVERSE_SUBTRACT};vt[$T]=n.MIN,vt[WT]=n.MAX;let An={[qT]:n.ZERO,[XT]:n.ONE,[jT]:n.SRC_COLOR,[bm]:n.SRC_ALPHA,[eE]:n.SRC_ALPHA_SATURATE,[JT]:n.DST_COLOR,[YT]:n.DST_ALPHA,[KT]:n.ONE_MINUS_SRC_COLOR,[Sm]:n.ONE_MINUS_SRC_ALPHA,[QT]:n.ONE_MINUS_DST_COLOR,[ZT]:n.ONE_MINUS_DST_ALPHA,[tE]:n.CONSTANT_COLOR,[nE]:n.ONE_MINUS_CONSTANT_COLOR,[iE]:n.CONSTANT_ALPHA,[rE]:n.ONE_MINUS_CONSTANT_ALPHA};function tn(F,Q,se,le,ve,Se,et,oe,ut,Ge){if(F===Po){g===!0&&(Ye(n.BLEND),g=!1);return}if(g===!1&&(_e(n.BLEND),g=!0),F!==GT){if(F!==x||Ge!==C){if((T!==Lo||A!==Lo)&&(n.blendEquation(n.FUNC_ADD),T=Lo,A=Lo),Ge)switch(F){case Ba:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _m:n.blendFunc(n.ONE,n.ONE);break;case vm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Mm:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Qe("WebGLState: Invalid blending: ",F);break}else switch(F){case Ba:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _m:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case vm:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mm:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",F);break}v=null,M=null,b=null,m=null,S.set(0,0,0),P=0,x=F,C=Ge}return}ve=ve||Q,Se=Se||se,et=et||le,(Q!==T||ve!==A)&&(n.blendEquationSeparate(vt[Q],vt[ve]),T=Q,A=ve),(se!==v||le!==M||Se!==b||et!==m)&&(n.blendFuncSeparate(An[se],An[le],An[Se],An[et]),v=se,M=le,b=Se,m=et),(oe.equals(S)===!1||ut!==P)&&(n.blendColor(oe.r,oe.g,oe.b,ut),S.copy(oe),P=ut),x=F,C=!1}function li(F,Q){F.side===Ai?Ye(n.CULL_FACE):_e(n.CULL_FACE);let se=F.side===_i;Q&&(se=!se),Xt(se),F.blending===Ba&&F.transparent===!1?tn(Po):tn(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);let le=F.stencilWrite;a.setTest(le),le&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Re(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?_e(n.SAMPLE_ALPHA_TO_COVERAGE):Ye(n.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(F){D!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),D=F)}function Pi(F){F!==kT?(_e(n.CULL_FACE),F!==U&&(F===ym?n.cullFace(n.BACK):F===BT?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ye(n.CULL_FACE),U=F}function be(F){F!==N&&(H&&n.lineWidth(F),N=F)}function Re(F,Q,se){F?(_e(n.POLYGON_OFFSET_FILL),(k!==Q||V!==se)&&(k=Q,V=se,o.getReversed()&&(Q=-Q,se=-se),n.polygonOffset(Q,se))):Ye(n.POLYGON_OFFSET_FILL)}function ot(F){F?_e(n.SCISSOR_TEST):Ye(n.SCISSOR_TEST)}function qe(F){F===void 0&&(F=n.TEXTURE0+X-1),ne!==F&&(n.activeTexture(F),ne=F)}function B(F,Q,se){se===void 0&&(ne===null?se=n.TEXTURE0+X-1:se=ne);let le=ce[se];le===void 0&&(le={type:void 0,texture:void 0},ce[se]=le),(le.type!==F||le.texture!==Q)&&(ne!==se&&(n.activeTexture(se),ne=se),n.bindTexture(F,Q||He[F]),le.type=F,le.texture=Q)}function ln(){let F=ce[ne];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Tt(){try{n.compressedTexImage2D(...arguments)}catch(F){Qe("WebGLState:",F)}}function Ht(){try{n.compressedTexImage3D(...arguments)}catch(F){Qe("WebGLState:",F)}}function ue(){try{n.texSubImage2D(...arguments)}catch(F){Qe("WebGLState:",F)}}function Mn(){try{n.texSubImage3D(...arguments)}catch(F){Qe("WebGLState:",F)}}function je(){try{n.compressedTexSubImage2D(...arguments)}catch(F){Qe("WebGLState:",F)}}function Xe(){try{n.compressedTexSubImage3D(...arguments)}catch(F){Qe("WebGLState:",F)}}function L(){try{n.texStorage2D(...arguments)}catch(F){Qe("WebGLState:",F)}}function I(){try{n.texStorage3D(...arguments)}catch(F){Qe("WebGLState:",F)}}function $(){try{n.texImage2D(...arguments)}catch(F){Qe("WebGLState:",F)}}function re(){try{n.texImage3D(...arguments)}catch(F){Qe("WebGLState:",F)}}function ie(F){return p[F]!==void 0?p[F]:n.getParameter(F)}function he(F,Q){p[F]!==Q&&(n.pixelStorei(F,Q),p[F]=Q)}function ge(F){Y.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Y.copy(F))}function ee(F){de.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),de.copy(F))}function te(F,Q){let se=l.get(Q);se===void 0&&(se=new WeakMap,l.set(Q,se));let le=se.get(F);le===void 0&&(le=n.getUniformBlockIndex(Q,F.name),n.uniformBlockBinding(Q,le,le),se.set(F,le))}function fe(F,Q,se){let ve=l.get(Q).get(F);c[ve]!==se&&(n.bindBufferBase(n.UNIFORM_BUFFER,ve,se),c[ve]=se)}function Fe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},p={},ne=null,ce={},h={},c={},f=new WeakMap,d=[],_=null,g=!1,x=null,T=null,v=null,M=null,A=null,b=null,m=null,S=new Ie(0,0,0),P=0,C=!1,D=null,U=null,N=null,k=null,V=null,Y.set(0,0,n.canvas.width,n.canvas.height),de.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:_e,disable:Ye,bindFramebuffer:en,getBoundFramebuffer:$e,drawBuffers:Ct,useProgram:zt,setBlending:tn,setMaterial:li,setFlipSided:Xt,setCullFace:Pi,setLineWidth:be,setPolygonOffset:Re,setScissorTest:ot,activeTexture:qe,bindTexture:B,unbindTexture:ln,compressedTexImage2D:Tt,compressedTexImage3D:Ht,texImage2D:$,texImage3D:re,pixelStorei:he,getParameter:ie,updateUBOMapping:te,uniformBlockBinding:fe,texStorage2D:L,texStorage3D:I,texSubImage2D:ue,texSubImage3D:Mn,compressedTexSubImage2D:je,compressedTexSubImage3D:Xe,scissor:ge,viewport:ee,reset:Fe}}function IN(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ne,u=new WeakMap,p=new Set,h,f=new WeakMap,d=new Set,_=new FinalizationRegistry(L=>d.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,I){return g?new OffscreenCanvas(L,I):wa("canvas")}function T(L,I,$){let re=1,ie=Xe(L);if((ie.width>$||ie.height>$)&&(re=$/Math.max(ie.width,ie.height)),re<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let he=Math.floor(re*ie.width),ge=Math.floor(re*ie.height);h===void 0&&(h=x(he,ge));let ee=I?x(he,ge):h;return ee.width=he,ee.height=ge,ee.getContext("2d").drawImage(L,0,0,he,ge),Ve("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+he+"x"+ge+")."),ee}else return"data"in L&&Ve("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),L;return L}function v(L){return L.type===vi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function M(L){n.generateMipmap(L)}function A(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(L,I,$,re,ie,he=!1){if(L!==null){if(n[L]!==void 0)return n[L];Ve("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ge;re&&(ge=e.get("EXT_texture_norm16"),ge||Ve("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=I;if(I===n.RED&&($===n.FLOAT&&(ee=n.R32F),$===n.HALF_FLOAT&&(ee=n.R16F),$===n.UNSIGNED_BYTE&&(ee=n.R8),$===n.UNSIGNED_SHORT&&ge&&(ee=ge.R16_EXT),$===n.SHORT&&ge&&(ee=ge.R16_SNORM_EXT)),I===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(ee=n.R8UI),$===n.UNSIGNED_SHORT&&(ee=n.R16UI),$===n.UNSIGNED_INT&&(ee=n.R32UI),$===n.BYTE&&(ee=n.R8I),$===n.SHORT&&(ee=n.R16I),$===n.INT&&(ee=n.R32I)),I===n.RG&&($===n.FLOAT&&(ee=n.RG32F),$===n.HALF_FLOAT&&(ee=n.RG16F),$===n.UNSIGNED_BYTE&&(ee=n.RG8),$===n.UNSIGNED_SHORT&&ge&&(ee=ge.RG16_EXT),$===n.SHORT&&ge&&(ee=ge.RG16_SNORM_EXT)),I===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(ee=n.RG8UI),$===n.UNSIGNED_SHORT&&(ee=n.RG16UI),$===n.UNSIGNED_INT&&(ee=n.RG32UI),$===n.BYTE&&(ee=n.RG8I),$===n.SHORT&&(ee=n.RG16I),$===n.INT&&(ee=n.RG32I)),I===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),$===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),$===n.UNSIGNED_INT&&(ee=n.RGB32UI),$===n.BYTE&&(ee=n.RGB8I),$===n.SHORT&&(ee=n.RGB16I),$===n.INT&&(ee=n.RGB32I)),I===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),$===n.UNSIGNED_INT&&(ee=n.RGBA32UI),$===n.BYTE&&(ee=n.RGBA8I),$===n.SHORT&&(ee=n.RGBA16I),$===n.INT&&(ee=n.RGBA32I)),I===n.RGB&&($===n.UNSIGNED_SHORT&&ge&&(ee=ge.RGB16_EXT),$===n.SHORT&&ge&&(ee=ge.RGB16_SNORM_EXT),$===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),I===n.RGBA){let te=he?Vc:nt.getTransfer(ie);$===n.FLOAT&&(ee=n.RGBA32F),$===n.HALF_FLOAT&&(ee=n.RGBA16F),$===n.UNSIGNED_BYTE&&(ee=te===Vt?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT&&ge&&(ee=ge.RGBA16_EXT),$===n.SHORT&&ge&&(ee=ge.RGBA16_SNORM_EXT),$===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function m(L,I){let $;return L?I===null||I===mr||I===Oo?$=n.DEPTH24_STENCIL8:I===vi?$=n.DEPTH32F_STENCIL8:I===Ga&&($=n.DEPTH24_STENCIL8,Ve("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===mr||I===Oo?$=n.DEPTH_COMPONENT24:I===vi?$=n.DEPTH_COMPONENT32F:I===Ga&&($=n.DEPTH_COMPONENT16),$}function S(L,I){return v(L)===!0||L.isFramebufferTexture&&L.minFilter!==Yt&&L.minFilter!==kn?Math.log2(Math.max(I.width,I.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?I.mipmaps.length:1}function P(L){let I=new WeakRef(L);i.get(L).__ref=I,d.add(I),_.register(L,I,I)}function C(L){let I=i.get(L).__ref;I!==void 0&&(d.delete(I),_.unregister(I))}function D(L){N(L.target)}function U(L){k(L.target)}function N(L){L.removeEventListener("dispose",D),C(L),X(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&p.delete(L)}function k(L){L.removeEventListener("dispose",U),C(L),J(L)}function V(){for(let L of d){let I=L.deref();I!==void 0&&(I.isRenderTarget===!0?k(I):N(I))}d.clear(),p.clear()}function X(L){let I=i.get(L);if(I.__webglInit===void 0)return;let $=L.source,re=f.get($);if(re){let ie=re[I.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&H(L),Object.keys(re).length===0&&f.delete($)}i.remove(L)}function H(L){let I=i.get(L);n.deleteTexture(I.__webglTexture);let $=L.source,re=f.get($);delete re[I.__cacheKey],o.memory.textures--}function J(L){let I=i.get(L);I.__depthDisposeCallback&&I.__depthDisposeCallback();let $=L.depthTexture;if($&&$.renderTarget===L&&N($),L.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(I.__webglFramebuffer[ie]))for(let he=0;he<I.__webglFramebuffer[ie].length;he++)n.deleteFramebuffer(I.__webglFramebuffer[ie][he]);else n.deleteFramebuffer(I.__webglFramebuffer[ie]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[ie])}else{if(Array.isArray(I.__webglFramebuffer))for(let ie=0;ie<I.__webglFramebuffer.length;ie++)n.deleteFramebuffer(I.__webglFramebuffer[ie]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let ie=0;ie<I.__webglColorRenderbuffer.length;ie++)I.__webglColorRenderbuffer[ie]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[ie]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let re=L.textures;for(let ie=0,he=re.length;ie<he;ie++){let ge=i.get(re[ie]);ge.__webglTexture&&(n.deleteTexture(ge.__webglTexture),o.memory.textures--),i.remove(re[ie])}i.remove(L)}let q=0;function ne(){q=0}function ce(){return q}function Me(L){q=L}function ze(){let L=q;return L>=r.maxTextures&&Ve("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+r.maxTextures),q+=1,L}function Y(L){let I=[];return I.push(L.wrapS),I.push(L.wrapT),I.push(L.wrapR||0),I.push(L.magFilter),I.push(L.minFilter),I.push(L.anisotropy),I.push(L.internalFormat),I.push(L.format),I.push(L.type),I.push(L.generateMipmaps),I.push(L.mipmapsAutoUpdate),I.push(L.premultiplyAlpha),I.push(L.flipY),I.push(L.unpackAlignment),I.push(L.colorSpace),I.join()}function de(L,I){let $=i.get(L);if(L.isVideoTexture&&Mn(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&$.__version!==L.version){let re=L.image;if(re===null)Ve("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Ve("WebGLRenderer: Texture marked for update but image is incomplete");else{tn($,L,I);return}}else L.isExternalTexture&&($.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+I)}function Pe(L,I){let $=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){tn($,L,I);return}else L.isExternalTexture&&($.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+I)}function He(L,I){let $=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){tn($,L,I);return}t.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+I)}function _e(L,I){let $=i.get(L);if(L.version>0&&$.__version!==L.version){li($,L,I);return}t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+I)}let Ye={[lr]:n.REPEAT,[mi]:n.CLAMP_TO_EDGE,[Ta]:n.MIRRORED_REPEAT},en={[Yt]:n.NEAREST,[za]:n.NEAREST_MIPMAP_NEAREST,[yl]:n.NEAREST_MIPMAP_LINEAR,[kn]:n.LINEAR,[oh]:n.LINEAR_MIPMAP_NEAREST,[Xr]:n.LINEAR_MIPMAP_LINEAR},$e={[hE]:n.NEVER,[Gm]:n.ALWAYS,[fE]:n.LESS,[Bm]:n.LEQUAL,[dE]:n.EQUAL,[zm]:n.GEQUAL,[mE]:n.GREATER,[gE]:n.NOTEQUAL};function Ct(L,I){let $=I.magFilter,re=I.minFilter;if(I.type===vi&&I.format!==kr&&I.format!==jr&&e.has("OES_texture_float_linear")===!1&&(($!==Yt||re!==Yt&&re!==za)&&qi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=Yt,re=re!==Yt&&re!==kn&&I.mipmaps.length>0?za:Yt),n.texParameteri(L,n.TEXTURE_WRAP_S,Ye[I.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Ye[I.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Ye[I.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,en[$]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,en[re]),I.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,$e[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Yt||I.minFilter!==yl&&I.minFilter!==Xr||I.type===vi&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,r.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function zt(L,I){let $=!1;L.__webglInit===void 0&&(L.__webglInit=!0,I.addEventListener("dispose",D),P(I));let re=I.source,ie=f.get(re);ie===void 0&&(ie={},f.set(re,ie));let he=Y(I);if(he!==L.__cacheKey){ie[he]===void 0&&(ie[he]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,$=!0),ie[he].usedTimes++;let ge=ie[L.__cacheKey];ge!==void 0&&(ie[L.__cacheKey].usedTimes--,ge.usedTimes===0&&H(I)),L.__cacheKey=he,L.__webglTexture=ie[he].texture}return $}function vt(L,I,$){return Math.floor(Math.floor(L/$)/I)}function An(L,I,$,re){let he=L.updateRanges;if(he.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,$,re,I.data);else{he.sort((Fe,F)=>Fe.start-F.start);let ge=0;for(let Fe=1;Fe<he.length;Fe++){let F=he[ge],Q=he[Fe],se=F.start+F.count,le=vt(Q.start,I.width,4),ve=vt(F.start,I.width,4);Q.start<=se+1&&le===ve&&vt(Q.start+Q.count-1,I.width,4)===le?F.count=Math.max(F.count,Q.start+Q.count-F.start):(++ge,he[ge]=Q)}he.length=ge+1;let ee=t.getParameter(n.UNPACK_ROW_LENGTH),te=t.getParameter(n.UNPACK_SKIP_PIXELS),fe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let Fe=0,F=he.length;Fe<F;Fe++){let Q=he[Fe],se=Math.floor(Q.start/4),le=Math.ceil(Q.count/4),ve=se%I.width,Se=Math.floor(se/I.width),et=le,oe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(n.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(n.TEXTURE_2D,0,ve,Se,et,oe,$,re,I.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ee),t.pixelStorei(n.UNPACK_SKIP_PIXELS,te),t.pixelStorei(n.UNPACK_SKIP_ROWS,fe)}}function tn(L,I,$){let re=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(re=n.TEXTURE_3D);let ie=zt(L,I),he=I.source;t.bindTexture(re,L.__webglTexture,n.TEXTURE0+$);let ge=i.get(he);if(he.version!==ge.__version||ie===!0){if(t.activeTexture(n.TEXTURE0+$),(typeof ImageBitmap<"u"&&I.image instanceof ImageBitmap)===!1){let oe=nt.getPrimaries(nt.workingColorSpace),ut=I.colorSpace===Ss?null:nt.getPrimaries(I.colorSpace),Ge=I.colorSpace===Ss||oe===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment);let te=T(I.image,!1,r.maxTextureSize);te=je(I,te);let fe=s.convert(I.format,I.colorSpace),Fe=s.convert(I.type),F=b(I.internalFormat,fe,Fe,I.normalized,I.colorSpace,I.isVideoTexture);Ct(re,I);let Q,se=I.mipmaps,le=I.isVideoTexture!==!0,ve=ge.__version===void 0||ie===!0,Se=he.dataReady,et=S(I,te);if(I.isDepthTexture)F=m(I.format===jr,I.type),ve&&(le?t.texStorage2D(n.TEXTURE_2D,1,F,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,F,te.width,te.height,0,fe,Fe,null));else if(I.isDataTexture)if(se.length>0){le&&ve&&t.texStorage2D(n.TEXTURE_2D,et,F,se[0].width,se[0].height);for(let oe=0,ut=se.length;oe<ut;oe++)Q=se[oe],le?Se&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,Q.width,Q.height,fe,Fe,Q.data):t.texImage2D(n.TEXTURE_2D,oe,F,Q.width,Q.height,0,fe,Fe,Q.data);I.generateMipmaps=!1}else le?(ve&&t.texStorage2D(n.TEXTURE_2D,et,F,te.width,te.height),Se&&An(I,te,fe,Fe)):t.texImage2D(n.TEXTURE_2D,0,F,te.width,te.height,0,fe,Fe,te.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){le&&ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,et,F,se[0].width,se[0].height,te.depth);for(let oe=0,ut=se.length;oe<ut;oe++)if(Q=se[oe],I.format!==Xi)if(fe!==null)if(le){if(Se)if(I.layerUpdates.size>0){let Ge=Ym(Q.width,Q.height,I.format,I.type);for(let Te of I.layerUpdates){let ft=Q.data.subarray(Te*Ge/Q.data.BYTES_PER_ELEMENT,(Te+1)*Ge/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,Te,Q.width,Q.height,1,fe,ft)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,Q.width,Q.height,te.depth,fe,Q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,oe,F,Q.width,Q.height,te.depth,0,Q.data,0,0);else Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?Se&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,oe,0,0,0,Q.width,Q.height,te.depth,fe,Fe,Q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,oe,F,Q.width,Q.height,te.depth,0,fe,Fe,Q.data);I.layerUpdates.size>0&&I.clearLayerUpdates()}else{le&&ve&&t.texStorage2D(n.TEXTURE_2D,et,F,se[0].width,se[0].height);for(let oe=0,ut=se.length;oe<ut;oe++)Q=se[oe],I.format!==Xi?fe!==null?le?Se&&t.compressedTexSubImage2D(n.TEXTURE_2D,oe,0,0,Q.width,Q.height,fe,Q.data):t.compressedTexImage2D(n.TEXTURE_2D,oe,F,Q.width,Q.height,0,Q.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?Se&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,Q.width,Q.height,fe,Fe,Q.data):t.texImage2D(n.TEXTURE_2D,oe,F,Q.width,Q.height,0,fe,Fe,Q.data)}else if(I.isDataArrayTexture)if(le){if(ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,et,F,te.width,te.height,te.depth),Se)if(I.layerUpdates.size>0){let oe=Ym(te.width,te.height,I.format,I.type);for(let ut of I.layerUpdates){let Ge=te.data.subarray(ut*oe/te.data.BYTES_PER_ELEMENT,(ut+1)*oe/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ut,te.width,te.height,1,fe,Fe,Ge)}I.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,fe,Fe,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,F,te.width,te.height,te.depth,0,fe,Fe,te.data);else if(I.isData3DTexture)le?(ve&&t.texStorage3D(n.TEXTURE_3D,et,F,te.width,te.height,te.depth),Se&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,fe,Fe,te.data)):t.texImage3D(n.TEXTURE_3D,0,F,te.width,te.height,te.depth,0,fe,Fe,te.data);else if(I.isFramebufferTexture){if(ve)if(le)t.texStorage2D(n.TEXTURE_2D,et,F,te.width,te.height);else{let oe=te.width,ut=te.height;for(let Ge=0;Ge<et;Ge++)t.texImage2D(n.TEXTURE_2D,Ge,F,oe,ut,0,fe,Fe,null),oe>>=1,ut>>=1}}else if(I.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let oe=n.canvas;if(oe.getAttribute("content")!=="drawable"&&oe.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==oe){oe.appendChild(te),p.add(I),oe.onpaint=ft=>{let In=ft.changedElements;for(let Zi of p)In.includes(Zi.image)&&(Zi.needsUpdate=!0)},oe.requestPaint();return}let ut;try{ut=oe.getElementImageDefaultSize(te)}catch(ft){if(ft.name!=="InvalidStateError")throw ft;oe.requestPaint();return}let Ge=Math.ceil(ut.width),Te=Math.ceil(ut.height);if(Ge===0||Te===0)return;(ve||L.__width!==Ge||L.__height!==Te)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ge,Te,0,n.RGBA,n.UNSIGNED_BYTE,null),L.__width=Ge,L.__height=Te),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,te,{width:Ge,height:Te}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(se.length>0){if(le&&ve){let oe=Xe(se[0]);t.texStorage2D(n.TEXTURE_2D,et,F,oe.width,oe.height)}for(let oe=0,ut=se.length;oe<ut;oe++)Q=se[oe],le?Se&&t.texSubImage2D(n.TEXTURE_2D,oe,0,0,fe,Fe,Q):t.texImage2D(n.TEXTURE_2D,oe,F,fe,Fe,Q);I.generateMipmaps=!1}else if(le){if(ve){let oe=Xe(te);t.texStorage2D(n.TEXTURE_2D,et,F,oe.width,oe.height)}Se&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,Fe,te)}else t.texImage2D(n.TEXTURE_2D,0,F,fe,Fe,te);v(I)&&I.mipmapsAutoUpdate===!0&&M(re),ge.__version=he.version,I.onUpdate&&I.onUpdate(I)}L.__version=I.version}function li(L,I,$){if(I.image.length!==6)return;let re=zt(L,I),ie=I.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+$);let he=i.get(ie);if(ie.version!==he.__version||re===!0){t.activeTexture(n.TEXTURE0+$);let ge=nt.getPrimaries(nt.workingColorSpace),ee=I.colorSpace===Ss?null:nt.getPrimaries(I.colorSpace),te=I.colorSpace===Ss||ge===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let fe=I.isCompressedTexture||I.image[0].isCompressedTexture,Fe=I.image[0]&&I.image[0].isDataTexture,F=[];for(let Te=0;Te<6;Te++)!fe&&!Fe?F[Te]=T(I.image[Te],!0,r.maxCubemapSize):F[Te]=Fe?I.image[Te].image:I.image[Te],F[Te]=je(I,F[Te]);let Q=F[0],se=s.convert(I.format,I.colorSpace),le=s.convert(I.type),ve=b(I.internalFormat,se,le,I.normalized,I.colorSpace),Se=I.isVideoTexture!==!0,et=he.__version===void 0||re===!0,oe=ie.dataReady,ut=S(I,Q);Ct(n.TEXTURE_CUBE_MAP,I);let Ge;if(I.isDepthTexture){if(ve=m(I.format===jr,I.type),et)if(Se)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ve,Q.width,Q.height);else for(let Te=0;Te<6;Te++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ve,Q.width,Q.height,0,se,le,null)}else if(fe){Se&&et&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ut,ve,Q.width,Q.height);for(let Te=0;Te<6;Te++){Ge=F[Te].mipmaps;for(let ft=0;ft<Ge.length;ft++){let In=Ge[ft];I.format!==Xi?se!==null?Se?oe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ft,0,0,In.width,In.height,se,In.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ft,ve,In.width,In.height,0,In.data):Ve("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ft,0,0,In.width,In.height,se,le,In.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ft,ve,In.width,In.height,0,se,le,In.data)}}}else{if(Ge=I.mipmaps,Se&&et){Ge.length>0&&ut++;let Te=Xe(F[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ut,ve,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(Fe){Se?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,F[Te].width,F[Te].height,se,le,F[Te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ve,F[Te].width,F[Te].height,0,se,le,F[Te].data);for(let ft=0;ft<Ge.length;ft++){let Zi=Ge[ft].image[Te].image;Se?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ft+1,0,0,Zi.width,Zi.height,se,le,Zi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ft+1,ve,Zi.width,Zi.height,0,se,le,Zi.data)}}else{Se?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,se,le,F[Te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,ve,se,le,F[Te]);for(let ft=0;ft<Ge.length;ft++){let In=Ge[ft];Se?oe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ft+1,0,0,se,le,In.image[Te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ft+1,ve,se,le,In.image[Te])}}}v(I)&&I.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),he.__version=ie.version,I.onUpdate&&I.onUpdate(I)}L.__version=I.version}function Xt(L,I,$,re,ie,he){let ge=s.convert($.format,$.colorSpace),ee=s.convert($.type),te=b($.internalFormat,ge,ee,$.normalized,$.colorSpace),fe=i.get(I),Fe=i.get($);if(Fe.__renderTarget=I,!fe.__hasExternalTextures){let F=Math.max(1,I.width>>he),Q=Math.max(1,I.height>>he);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,he,te,F,Q,I.depth,0,ge,ee,null):t.texImage2D(ie,he,te,F,Q,0,ge,ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),ue(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,ie,Fe.__webglTexture,0,Ht(I)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,ie,Fe.__webglTexture,he),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pi(L,I,$){if(n.bindRenderbuffer(n.RENDERBUFFER,L),I.depthBuffer){let re=I.depthTexture,ie=re&&re.isDepthTexture?re.type:null,he=m(I.stencilBuffer,ie),ge=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ue(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ht(I),he,I.width,I.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ht(I),he,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,he,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,L)}else{let re=I.textures;for(let ie=0;ie<re.length;ie++){let he=re[ie],ge=s.convert(he.format,he.colorSpace),ee=s.convert(he.type),te=b(he.internalFormat,ge,ee,he.normalized,he.colorSpace);ue(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ht(I),te,I.width,I.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ht(I),te,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,te,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function be(L,I,$){let re=I.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=i.get(I.depthTexture);ie.__renderTarget=I;let he=re?I.depthTexture.image[0]:I.depthTexture.image;(!ie.__webglTexture||he.width!==I.width||he.height!==I.height)&&(he.width=I.width,he.height=I.height,I.depthTexture.needsUpdate=!0),re?_e(I.depthTexture,0):de(I.depthTexture,0);let ge=ie.__webglTexture,ee=Ht(I),te=re?n.TEXTURE_CUBE_MAP_POSITIVE_X+$:n.TEXTURE_2D,fe=I.depthTexture.format===jr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(I.depthTexture.format===kr)ue(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,te,ge,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,fe,te,ge,0);else if(I.depthTexture.format===jr)ue(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,te,ge,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,fe,te,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Re(L){let I=i.get(L),$=L.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==L.depthTexture){let re=L.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),re){let ie=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,re.removeEventListener("dispose",ie)};re.addEventListener("dispose",ie),I.__depthDisposeCallback=ie}I.__boundDepthTexture=re}if(L.depthTexture&&!I.__autoAllocateDepthBuffer)if($)for(let re=0;re<6;re++)be(I.__webglFramebuffer[re],L,re);else L.texture.mipmaps.length>0?be(I.__webglFramebuffer[0],L,0):be(I.__webglFramebuffer,L,0);else if($){I.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[re]),I.__webglDepthbuffer[re]===void 0)I.__webglDepthbuffer[re]=n.createRenderbuffer(),Pi(I.__webglDepthbuffer[re],L,!1);else{let ie=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=I.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,he)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),Pi(I.__webglDepthbuffer,L,!1);else{let ie=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,he)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ot(L,I,$){let re=i.get(L);I!==void 0&&Xt(re.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&Re(L)}function qe(L){let I=L.texture,$=i.get(L),re=i.get(I);L.addEventListener("dispose",U),P(L);let ie=L.textures,he=L.isWebGLCubeRenderTarget===!0,ge=ie.length>1;if(ge||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=I.version,o.memory.textures++),he){$.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(I.mipmaps.length>0){$.__webglFramebuffer[ee]=[];for(let te=0;te<I.mipmaps.length;te++)$.__webglFramebuffer[ee][te]=n.createFramebuffer()}else $.__webglFramebuffer[ee]=n.createFramebuffer()}else{if(I.mipmaps.length>0){$.__webglFramebuffer=[];for(let ee=0;ee<I.mipmaps.length;ee++)$.__webglFramebuffer[ee]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(ge)for(let ee=0,te=ie.length;ee<te;ee++){let fe=i.get(ie[ee]);fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&ue(L)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ee=0;ee<ie.length;ee++){let te=ie[ee];$.__webglColorRenderbuffer[ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[ee]);let fe=s.convert(te.format,te.colorSpace),Fe=s.convert(te.type),F=b(te.internalFormat,fe,Fe,te.normalized,te.colorSpace,L.isXRRenderTarget===!0),Q=Ht(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,F,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,$.__webglColorRenderbuffer[ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),Pi($.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(he){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),Ct(n.TEXTURE_CUBE_MAP,I);for(let ee=0;ee<6;ee++)if(I.mipmaps.length>0)for(let te=0;te<I.mipmaps.length;te++)Xt($.__webglFramebuffer[ee][te],L,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else Xt($.__webglFramebuffer[ee],L,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);v(I)?M(n.TEXTURE_CUBE_MAP):I.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let ee=0,te=ie.length;ee<te;ee++){let fe=ie[ee],Fe=i.get(fe),F=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(F=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(F,Fe.__webglTexture),Ct(F,fe),Xt($.__webglFramebuffer,L,fe,n.COLOR_ATTACHMENT0+ee,F,0),v(fe)&&M(F)}t.unbindTexture()}else{let ee=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ee=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,re.__webglTexture),Ct(ee,I),I.mipmaps.length>0)for(let te=0;te<I.mipmaps.length;te++)Xt($.__webglFramebuffer[te],L,I,n.COLOR_ATTACHMENT0,ee,te);else Xt($.__webglFramebuffer,L,I,n.COLOR_ATTACHMENT0,ee,0);v(I)?M(ee):I.mipmaps.length>0&&n.texParameteri(ee,n.TEXTURE_MAX_LEVEL,I.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&Re(L)}function B(L){let I=L.textures;for(let $=0,re=I.length;$<re;$++){let ie=I[$];if(v(ie)&&ie.mipmapsAutoUpdate===!0){let he=A(L),ge=i.get(ie).__webglTexture;t.bindTexture(he,ge),M(he),t.unbindTexture()}}}let ln=[];function Tt(L){if(L.samples>0){if(ue(L)===!1){let I=L.textures,$=L.width,re=L.height,ie=n.COLOR_BUFFER_BIT,he=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=i.get(L),ee=I.length>1;if(ee)for(let fe=0;fe<I.length;fe++)t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let fe=0;fe<I.length;fe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ge.__webglColorRenderbuffer[fe]);let Fe=i.get(I[fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Fe,0)}n.blitFramebuffer(0,0,$,re,0,0,$,re,ie,n.NEAREST),c===!0&&(ln.length=0,ln.push(n.COLOR_ATTACHMENT0+fe),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&ln.push(he),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ln))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ee)for(let fe=0;fe<I.length;fe++){t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,ge.__webglColorRenderbuffer[fe]);let Fe=i.get(I[fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,Fe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){let I=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function Ht(L){return Math.min(r.maxSamples,L.samples)}function ue(L){let I=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Mn(L){let I=o.render.frame;u.get(L)!==I&&(u.set(L,I),L.update())}function je(L,I){let $=L.colorSpace,re=L.format,ie=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||$!==gi&&$!==Ss&&(nt.getTransfer($)===Vt?(re!==Xi||ie!==Ii)&&Ve("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",$)),I}function Xe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=ze,this.resetTextureUnits=ne,this.getTextureUnits=ce,this.setTextureUnits=Me,this.setTexture2D=de,this.setTexture2DArray=Pe,this.setTexture3D=He,this.setTextureCube=_e,this.rebindTextures=ot,this.setupRenderTarget=qe,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=Xt,this.useMultisampledRTT=ue,this.dispose=V}function RN(n,e){function t(i,r=Ss){let s,o=nt.getTransfer(r);if(i===Ii)return n.UNSIGNED_BYTE;if(i===ch)return n.UNSIGNED_SHORT_4_4_4_4;if(i===lh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Om)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Nm)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Lm)return n.BYTE;if(i===Dm)return n.SHORT;if(i===Ga)return n.UNSIGNED_SHORT;if(i===ah)return n.INT;if(i===mr)return n.UNSIGNED_INT;if(i===vi)return n.FLOAT;if(i===gr)return n.HALF_FLOAT;if(i===Fm)return n.ALPHA;if(i===Um)return n.RGB;if(i===Xi)return n.RGBA;if(i===kr)return n.DEPTH_COMPONENT;if(i===jr)return n.DEPTH_STENCIL;if(i===uh)return n.RED;if(i===ph)return n.RED_INTEGER;if(i===Zs)return n.RG;if(i===hh)return n.RG_INTEGER;if(i===fh)return n.RGBA_INTEGER;if(i===_l||i===vl||i===Ml||i===bl)if(o===Vt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===_l)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===vl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ml)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===bl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===_l)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===vl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ml)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===bl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===dh||i===mh||i===gh||i===xh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===dh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===mh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===gh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yh||i===_h||i===vh||i===Mh||i===bh||i===Sl||i===Sh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===yh||i===_h)return o===Vt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===vh)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Mh)return s.COMPRESSED_R11_EAC;if(i===bh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Sl)return s.COMPRESSED_RG11_EAC;if(i===Sh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Th||i===Eh||i===wh||i===Ah||i===Ih||i===Rh||i===Ch||i===Ph||i===Lh||i===Dh||i===Oh||i===Nh||i===Fh||i===Uh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Th)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Eh)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wh)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ah)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ih)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Rh)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ch)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ph)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Lh)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dh)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Oh)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nh)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Fh)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Uh)return o===Vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===kh||i===Bh||i===zh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===kh)return o===Vt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gh||i===Vh||i===Tl||i===Hh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Gh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Vh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Tl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Hh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Oo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var CN=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,PN=`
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

}`,og=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new tl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Gr({vertexShader:CN,fragmentShader:PN,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pe(new To(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ag=class extends ur{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,p=null,h=null,f=null,d=null,_=typeof XRWebGLBinding<"u",g=new og,x={},T=t.getContextAttributes(),v=null,M=null,A=[],b=[],m=new Ne,S=null,P=null,C=new Tn;C.viewport=new ht;let D=new Tn;D.viewport=new ht;let U=[C,D],N=new sh,k=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let de=A[Y];return de===void 0&&(de=new Ca,A[Y]=de),de.getTargetRaySpace()},this.getControllerGrip=function(Y){let de=A[Y];return de===void 0&&(de=new Ca,A[Y]=de),de.getGripSpace()},this.getHand=function(Y){let de=A[Y];return de===void 0&&(de=new Ca,A[Y]=de),de.getHandSpace()};function X(Y){let de=b.indexOf(Y.inputSource);if(de===-1)return;let Pe=A[de];Pe!==void 0&&(Pe.update(Y.inputSource,Y.frame,l||o),Pe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function H(){r.removeEventListener("select",X),r.removeEventListener("selectstart",X),r.removeEventListener("selectend",X),r.removeEventListener("squeeze",X),r.removeEventListener("squeezestart",X),r.removeEventListener("squeezeend",X),r.removeEventListener("end",H),r.removeEventListener("inputsourceschange",J);for(let Y=0;Y<A.length;Y++){let de=b[Y];de!==null&&(b[Y]=null,A[Y].disconnect(de))}k=null,V=null,g.reset();for(let Y in x)delete x[Y];if(e.setRenderTarget(v),f=null,h=null,p=null,r=null,M=null,ze.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(m.width,m.height,!1),P!==null){let Y=P.camera;Y.fov=P.fov,Y.zoom=P.zoom,Y.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&Ve("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&Ve("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(r,t)),p},this.getFrame=function(){return d},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",X),r.addEventListener("selectstart",X),r.addEventListener("selectend",X),r.addEventListener("squeeze",X),r.addEventListener("squeezestart",X),r.addEventListener("squeezeend",X),r.addEventListener("end",H),r.addEventListener("inputsourceschange",J),T.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pe=null,He=null,_e=null;T.depth&&(_e=T.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Pe=T.stencil?jr:kr,He=T.stencil?Oo:mr);let Ye={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:s};p=this.getBinding(),h=p.createProjectionLayer(Ye),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new ki(h.textureWidth,h.textureHeight,{format:Xi,type:Ii,depthTexture:new gs(h.textureWidth,h.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,Pe),stencilBuffer:T.stencil,colorSpace:e.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Pe={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,Pe),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new ki(f.framebufferWidth,f.framebufferHeight,{format:Xi,type:Ii,colorSpace:e.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),ze.setContext(r),ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(Y){for(let de=0;de<Y.removed.length;de++){let Pe=Y.removed[de],He=b.indexOf(Pe);He>=0&&(b[He]=null,A[He].disconnect(Pe))}for(let de=0;de<Y.added.length;de++){let Pe=Y.added[de],He=b.indexOf(Pe);if(He===-1){for(let Ye=0;Ye<A.length;Ye++)if(Ye>=b.length){b.push(Pe),He=Ye;break}else if(b[Ye]===null){b[Ye]=Pe,He=Ye;break}if(He===-1)break}let _e=A[He];_e&&_e.connect(Pe)}}function q(Y,de){de===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(de.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let de=Y.near,Pe=Y.far;g.texture!==null&&(g.depthNear>0&&(de=g.depthNear),g.depthFar>0&&(Pe=g.depthFar)),N.near=D.near=C.near=de,N.far=D.far=C.far=Pe,(k!==N.near||V!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),k=N.near,V=N.far),N.layers.mask=Y.layers.mask|6,C.layers.mask=N.layers.mask&-5,D.layers.mask=N.layers.mask&-3;let He=Y.parent,_e=N.cameras;q(N,He);for(let Ye=0;Ye<_e.length;Ye++)q(_e[Ye],He);N.projectionMatrix.copy(C.projectionMatrix),N.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&Y.isPerspectiveCamera&&(P={camera:Y,fov:Y.fov,zoom:Y.zoom}),ne(Y,N,He)};function ne(Y,de,Pe){Pe===null?Y.matrix.copy(de.matrixWorld):(Y.matrix.copy(Pe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(de.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(de.projectionMatrix),Y.projectionMatrixInverse.copy(de.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=vo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(Y){c=Y,h!==null&&(h.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(Y){return x[Y]};let ce=null;function Me(Y,de){if(u=de.getViewerPose(l||o),d=de,u!==null){let Pe=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let He=!1;Pe.length!==N.cameras.length&&(N.cameras.length=0,He=!0);for(let $e=0;$e<Pe.length;$e++){let Ct=Pe[$e],zt=null;if(f!==null)zt=f.getViewport(Ct);else{let An=p.getViewSubImage(h,Ct);zt=An.viewport,$e===0&&(e.setRenderTargetTextures(M,An.colorTexture,An.depthStencilTexture),e.setRenderTarget(M))}let vt=U[$e];vt===void 0&&(vt=new Tn,vt.layers.enable($e),vt.viewport=new ht,U[$e]=vt),vt.matrix.fromArray(Ct.transform.matrix),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.projectionMatrix.fromArray(Ct.projectionMatrix),vt.projectionMatrixInverse.copy(vt.projectionMatrix).invert(),vt.viewport.set(zt.x,zt.y,zt.width,zt.height),$e===0&&(N.matrix.copy(vt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),He===!0&&N.cameras.push(vt)}let _e=r.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){p=i.getBinding();let $e=p.getDepthInformation(Pe[0]);$e&&$e.isValid&&$e.texture&&g.init($e,r.renderState)}if(_e&&_e.includes("camera-access")&&_){e.state.unbindTexture(),p=i.getBinding();for(let $e=0;$e<Pe.length;$e++){let Ct=Pe[$e].camera;if(Ct){let zt=x[Ct];zt||(zt=new tl,x[Ct]=zt);let vt=p.getCameraImage(Ct);zt.sourceTexture=vt}}}}for(let Pe=0;Pe<A.length;Pe++){let He=b[Pe],_e=A[Pe];He!==null&&_e!==void 0&&_e.update(He,de,l||o)}ce&&ce(Y,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),d=null}let ze=new YE;ze.setAnimationLoop(Me),this.setAnimationLoop=function(Y){ce=Y},this.dispose=function(){}}},LN=new Ce,ow=new it;ow.set(-1,0,0,0,1,0,0,0,1);function DN(n,e){function t(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function i(g,x){x.color.getRGB(g.fogColor.value,Xm(n)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function r(g,x,T,v,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?s(g,x):x.isMeshLambertMaterial?(s(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(s(g,x),p(g,x)):x.isMeshPhongMaterial?(s(g,x),u(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(s(g,x),h(g,x),x.isMeshPhysicalMaterial&&f(g,x,M)):x.isMeshMatcapMaterial?(s(g,x),d(g,x)):x.isMeshDepthMaterial?s(g,x):x.isMeshDistanceMaterial?(s(g,x),_(g,x)):x.isMeshNormalMaterial?s(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?c(g,x,T,v):x.isSpriteMaterial?l(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function s(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,t(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===_i&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,t(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===_i&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,t(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,t(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let T=e.get(x),v=T.envMap,M=T.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(LN.makeRotationFromEuler(M)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ow),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function c(g,x,T,v){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*T,g.scale.value=v*.5,x.map&&(g.map.value=x.map,t(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function l(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function u(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function p(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function h(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function f(g,x,T){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===_i&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=T.texture,g.transmissionSamplerSize.value.set(T.width,T.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,x){x.matcap&&(g.matcap.value=x.matcap)}function _(g,x){let T=e.get(x).light;g.referencePosition.value.setFromMatrixPosition(T.matrixWorld),g.nearDistance.value=T.shadow.camera.near,g.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function ON(n,e,t,i){let r={},s={};function o(T,v){let M=v.program;i.uniformBlockBinding(T,M,r[T.id])}function a(T,v){let M=r[T.id];M===void 0&&(d(T),M=c(T),r[T.id]=M,T.addEventListener("dispose",g));let A=v.program;i.updateUBOMapping(T,A);let b=e.render.frame;s[T.id]!==b&&(l(T),s[T.id]=b)}function c(T){let v=n.createBuffer(),M=T.__size,A=T.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,M,A),n.bindBuffer(n.UNIFORM_BUFFER,null),v}function l(T){let v=r[T.id],M=T.uniforms,A=T.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let b=0,m=M.length;b<m;b++){let S=M[b];if(Array.isArray(S))for(let P=0,C=S.length;P<C;P++)u(S[P],b,P,A);else u(S,b,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(T,v,M,A){if(h(T,v,M,A)===!0){let b=T.__offset,m=T.value;if(Array.isArray(m)){let S=0;for(let P=0;P<m.length;P++){let C=m[P],D=_(C,!0);p(C,T.__data,S),S+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else p(m,T.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,T.__data)}}function p(T,v,M){typeof T=="number"||typeof T=="boolean"?v[M]=T:T.isMatrix3?(v[M]=T.elements[0],v[M+1]=T.elements[1],v[M+2]=T.elements[2],v[M+3]=0,v[M+4]=T.elements[3],v[M+5]=T.elements[4],v[M+6]=T.elements[5],v[M+7]=0,v[M+8]=T.elements[6],v[M+9]=T.elements[7],v[M+10]=T.elements[8],v[M+11]=0):ArrayBuffer.isView(T)?v.set(T.subarray(0,v.length-M),M):T.toArray(v,M)}function h(T,v,M,A){let b=T.value,m=v+"_"+M;if(Array.isArray(b)){A[m]===void 0&&(A[m]=[]);let S=A[m],P=!1;for(let C=0;C<b.length;C++)f(b[C],S,C)===!0&&(P=!0);return P}return f(b,A,m)}function f(T,v,M){if(v[M]===void 0)return typeof T=="number"||typeof T=="boolean"?v[M]=T:ArrayBuffer.isView(T)?v[M]=T.slice():v[M]=T.clone(),!0;{let A=v[M];if(typeof T=="number"||typeof T=="boolean"){if(A!==T)return v[M]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(A.equals(T)===!1)return A.copy(T),!0}}return!1}function d(T){let v=T.uniforms,M=0,A=16;for(let m=0,S=v.length;m<S;m++){let P=Array.isArray(v[m])?v[m]:[v[m]];for(let C=0,D=P.length;C<D;C++){let U=P[C],N=Array.isArray(U.value)?U.value:[U.value],k=Array.isArray(v[m])||Array.isArray(U.value),V=M;for(let H=0,J=N.length;H<J;H++){let q=N[H],ne=_(q,k),ce=M%A,Me=ce%ne.boundary,ze=ce+Me;M+=Me,ze!==0&&A-ze<ne.storage&&(M+=A-ze),H===0&&(V=M),M+=ne.storage}let X=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new X((M-V)/Float32Array.BYTES_PER_ELEMENT),U.__offset=V}}let b=M%A;return b>0&&(M+=A-b),T.__size=M,T.__cache={},this}function _(T,v){let M={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(M.boundary=4,M.storage=4):T.isVector2?(M.boundary=8,M.storage=8):T.isVector3||T.isColor?(M.boundary=16,M.storage=12):T.isVector4?(M.boundary=16,M.storage=16):T.isMatrix3?(M.boundary=16,M.storage=48):T.isMatrix4?(M.boundary=16,M.storage=64):T.isTexture?Ve("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(M.boundary=16,M.storage=T.byteLength):Ve("WebGLRenderer: Unsupported uniform value type.",T),v===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(T){let v=T.target;v.removeEventListener("dispose",g),n.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function x(){for(let T in r)n.deleteBuffer(r[T]);r={},s={}}return{bind:o,update:a,dispose:x}}var NN=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yr=null;function FN(){return Yr===null&&(Yr=new Da(NN,16,16,Zs,gr),Yr.name="DFG_LUT",Yr.minFilter=kn,Yr.magFilter=kn,Yr.wrapS=mi,Yr.wrapT=mi,Yr.generateMipmaps=!1,Yr.needsUpdate=!0),Yr}var Yh=class{constructor(e={}){let{canvas:t=xE(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Ii}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let _=f,g=new Set([fh,hh,ph]),x=new Set([Ii,mr,Ga,Oo,ch,lh]),T=new Uint32Array(4),v=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,b=null,m=[],S=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,U=null,N=null,k=null,V=null;this._outputColorSpace=gt;let X=0,H=0,J=null,q=-1,ne=null,ce=new ht,Me=new ht,ze=null,Y=new Ie(0),de=0,Pe=t.width,He=t.height,_e=1,Ye=null,en=null,$e=new ht(0,0,Pe,He),Ct=new ht(0,0,Pe,He),zt=!1,vt=new $s,An=new Wp,tn=!1,li=!1,Xt=new Ce,Pi=new O,be=new ht,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ot=!1;function qe(){return J===null?_e:1}let B=i;function ln(R,z){return t.getContext(R,z)}let Tt,Ht,ue,Mn,je,Xe,L,I,$,re,ie,he,ge,ee,te,fe,Fe,F,Q,se,le,ve,Se;try{let R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ut,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",Te,!1),B===null){let z="webgl2";if(B=ln(z,R),B===null)throw ln(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(R){throw t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Qe("WebGLRenderer: "+R.message),R}function et(){Tt=new X2(B),Tt.init(),le=new RN(B,Tt),Ht=new F2(B,Tt,e,le),ue=new AN(B,Tt),Ht.reversedDepthBuffer&&h&&ue.buffers.depth.setReversed(!0),N=B.createFramebuffer(),k=B.createFramebuffer(),V=B.createFramebuffer(),Mn=new Y2(B),je=new fN,Xe=new IN(B,Tt,ue,je,Ht,le,Mn),L=new q2(C),I=new KL(B),ve=new O2(B,I),$=new j2(B,I,Mn,ve),re=new J2(B,$,I,ve,Mn),F=new Z2(B,Ht,Xe),te=new U2(je),ie=new hN(C,L,Tt,Ht,ve,te),he=new DN(C,je),ge=new mN,ee=new MN(Tt),Fe=new D2(C,L,ue,re,d,c),fe=new wN(C,re,Ht),Se=new ON(B,Mn,Ht,ue),Q=new N2(B,Tt,Mn),se=new K2(B,Tt,Mn),Mn.programs=ie.programs,C.capabilities=Ht,C.extensions=Tt,C.properties=je,C.renderLists=ge,C.shadowMap=fe,C.state=ue,C.info=Mn}_!==Ii&&(P=new eO(_,t.width,t.height,a,r,s));let oe=new ag(C,B);this.xr=oe,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let R=Tt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Tt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(R){R===void 0||R===_e||(_e=R,this.setSize(Pe,He,!1))},this.getSize=function(R){return R.set(Pe,He)},this.setSize=function(R,z,Z=!0){if(oe.isPresenting){Ve("WebGLRenderer: Can't change size while VR device is presenting.");return}Pe=R,He=z,t.width=Math.floor(R*_e),t.height=Math.floor(z*_e),Z===!0&&(t.style.width=R+"px",t.style.height=z+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(Pe*_e,He*_e).floor()},this.setDrawingBufferSize=function(R,z,Z){Pe=R,He=z,_e=Z,t.width=Math.floor(R*Z),t.height=Math.floor(z*Z),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,R,z)},this.setEffects=function(R){if(_===Ii){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let z=0;z<R.length;z++)if(R[z].isOutputPass===!0){Ve("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(ce)},this.getViewport=function(R){return R.copy($e)},this.setViewport=function(R,z,Z,W){R.isVector4?$e.set(R.x,R.y,R.z,R.w):$e.set(R,z,Z,W),ue.viewport(ce.copy($e).multiplyScalar(qe()).round())},this.getScissor=function(R){return R.copy(Ct)},this.setScissor=function(R,z,Z,W){R.isVector4?Ct.set(R.x,R.y,R.z,R.w):Ct.set(R,z,Z,W),ue.scissor(Me.copy(Ct).multiplyScalar(qe()).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(R){ue.setScissorTest(zt=R)},this.setOpaqueSort=function(R){Ye=R},this.setTransparentSort=function(R){en=R},this.getClearColor=function(R){return R.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor(...arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha(...arguments)},this.clear=function(R=!0,z=!0,Z=!0){let W=0;if(R){let j=!1;if(J!==null){let xe=J.texture.format;j=g.has(xe)}if(j){let xe=J.texture.type,Ue=x.has(xe),ye=Fe.getClearColor(),Ae=Fe.getClearAlpha(),We=ye.r,tt=ye.g,Et=ye.b;Ue?(T[0]=We,T[1]=tt,T[2]=Et,T[3]=Ae,B.clearBufferuiv(B.COLOR,0,T)):(v[0]=We,v[1]=tt,v[2]=Et,v[3]=Ae,B.clearBufferiv(B.COLOR,0,v))}else W|=B.COLOR_BUFFER_BIT}z&&(W|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(W|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&B.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),U=R},this.dispose=function(){t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),P!==null&&P.dispose(),Fe.dispose(),ge.dispose(),ee.dispose(),Xe.dispose(),je.dispose(),L.dispose(),re.dispose(),$.dispose(),ve.dispose(),Se.dispose(),ie.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",ax),oe.removeEventListener("sessionend",cx),eo.stop()};function ut(R){R.preventDefault(),Hc("WebGLRenderer: Context Lost."),D=!0}function Ge(){Hc("WebGLRenderer: Context Restored."),D=!1;let R=Mn.autoReset,z=fe.enabled,Z=fe.autoUpdate,W=fe.needsUpdate,j=fe.type;et(),Mn.autoReset=R,fe.enabled=z,fe.autoUpdate=Z,fe.needsUpdate=W,fe.type=j}function Te(R){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ft(R){let z=R.target;z.removeEventListener("dispose",ft),In(z)}function In(R){Zi(R),je.remove(R)}function Zi(R){let z=je.get(R).programs;z!==void 0&&(z.forEach(function(Z){ie.releaseProgram(Z)}),(R.isShaderMaterial||R.isNodeMaterial)&&ie.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,Z,W,j,xe){z===null&&(z=Re);let Ue=j.isMesh&&j.matrixWorld.determinantAffine()<0,ye=Hw(R,z,Z,W,j);ue.setMaterial(W,Ue);let Ae=Z.index,We=1;if(W.wireframe===!0){if(Ae=$.getWireframeAttribute(Z),Ae===void 0)return;We=2}let tt=Z.drawRange,Et=Z.attributes.position,Be=tt.start*We,Mt=(tt.start+tt.count)*We;xe!==null&&(Be=Math.max(Be,xe.start*We),Mt=Math.min(Mt,(xe.start+xe.count)*We)),Ae!==null?(Be=Math.max(Be,0),Mt=Math.min(Mt,Ae.count)):Et!=null&&(Be=Math.max(Be,0),Mt=Math.min(Mt,Et.count));let dn=Mt-Be;if(dn<0||dn===1/0)return;ve.setup(j,W,ye,Z,Ae);let jt,$t=Q;if(Ae!==null&&(jt=I.get(Ae),$t=se,$t.setIndex(jt)),j.isMesh)W.wireframe===!0?(ue.setLineWidth(W.wireframeLinewidth*qe()),$t.setMode(B.LINES)):$t.setMode(B.TRIANGLES);else if(j.isLine){let Qn=W.linewidth;Qn===void 0&&(Qn=1),ue.setLineWidth(Qn*qe()),j.isLineSegments?$t.setMode(B.LINES):j.isLineLoop?$t.setMode(B.LINE_LOOP):$t.setMode(B.LINE_STRIP)}else j.isPoints?$t.setMode(B.POINTS):j.isSprite&&$t.setMode(B.TRIANGLES);if(j.isBatchedMesh)if(Tt.get("WEBGL_multi_draw"))$t.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Qn=j._multiDrawStarts,ke=j._multiDrawCounts,ui=j._multiDrawCount,Ft=Ae?I.get(Ae).bytesPerElement:1,to=je.get(W).currentProgram.getUniforms();for(let ei=0;ei<ui;ei++)to.setValue(B,"_gl_DrawID",ei),$t.render(Qn[ei]/Ft,ke[ei])}else if(j.isInstancedMesh)$t.renderInstances(Be,dn,j.count);else if(Z.isInstancedBufferGeometry){let Qn=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,ke=Math.min(Z.instanceCount,Qn);$t.renderInstances(Be,dn,ke)}else $t.render(Be,dn)};function ox(R,z,Z,W){U!==null&&R.isNodeMaterial&&U.setObject(W,R),tn===!0&&te.setState(R,Z,!1),R.transparent===!0&&R.side===Ai&&R.forceSinglePass===!1?(R.side=_i,R.needsUpdate=!0,Ya(R,z,W),R.side=Wr,R.needsUpdate=!0,Ya(R,z,W),R.side=Ai):Ya(R,z,W)}this.compile=function(R,z,Z=null){Z===null&&(Z=R),U!==null&&U.renderStart(R,z,Z),b=ee.get(Z),b.init(z),S.push(b),Z.traverseVisible(function(j){j.isLight&&j.layers.test(z.layers)&&(b.pushLight(j),j.castShadow&&b.pushShadow(j))}),R!==Z&&R.traverseVisible(function(j){j.isLight&&j.layers.test(z.layers)&&(b.pushLight(j),j.castShadow&&b.pushShadow(j))}),b.setupLights(),U!==null&&U.updateLights(b.state.lightsArray),li=this.localClippingEnabled,tn=te.init(this.clippingPlanes,li),tn===!0&&te.setGlobalState(this.clippingPlanes,z),U!==null&&fe.render(b.state.shadowsArray,Z,z);let W=new Set;return R.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let xe=j.material;if(xe)if(Array.isArray(xe))for(let Ue=0;Ue<xe.length;Ue++){let ye=xe[Ue];ox(ye,Z,z,j),W.add(ye)}else ox(xe,Z,z,j),W.add(xe)}),b=S.pop(),U!==null&&U.renderEnd(),W},this.compileAsync=function(R,z,Z=null){let W=this.compile(R,z,Z);return new Promise(j=>{function xe(){if(W.forEach(function(Ue){let Ae=je.get(Ue).currentProgram;(Ae===void 0||Ae.isReady())&&W.delete(Ue)}),W.size===0){j(R);return}setTimeout(xe,10)}Tt.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let vf=null;function Gw(R){vf&&vf(R)}function ax(){eo.stop()}function cx(){eo.start()}let eo=new YE;eo.setAnimationLoop(Gw),typeof self<"u"&&eo.setContext(self),this.setAnimationLoop=function(R){vf=R,oe.setAnimationLoop(R),R===null?eo.stop():eo.start()},oe.addEventListener("sessionstart",ax),oe.addEventListener("sessionend",cx),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(R,z);let Z=oe.enabled===!0&&oe.isPresenting===!0,W=P!==null&&(J===null||Z)&&P.begin(C,J);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(z),z=oe.getCamera()),R.isScene===!0&&R.onBeforeRender(C,R,z,J),b=ee.get(R,S.length),b.init(z),b.state.textureUnits=Xe.getTextureUnits(),S.push(b),Xt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?An.setFromArrayCamera(z):vt.setFromProjectionMatrix(Xt,Wi,z.reversedDepth),li=this.localClippingEnabled,tn=te.init(this.clippingPlanes,li),A=ge.get(R,m.length),A.init(),m.push(A),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){let Ue=C.xr.getDepthSensingMesh();Ue!==null&&Mf(Ue,z,-1/0,C.sortObjects)}Mf(R,z,0,C.sortObjects),A.finish(),U!==null&&U.updateLights(b.state.lightsArray),C.sortObjects===!0&&A.sort(Ye,en),ot=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,ot&&Fe.addToRenderList(A,R),this.info.autoReset===!0&&this.info.reset(),tn===!0&&te.beginShadows();let j=b.state.shadowsArray;if(fe.render(j,R,z),tn===!0&&te.endShadows(),(W&&P.hasRenderPass())===!1){let Ue=A.opaque,ye=A.transmissive;if(b.setupLights(),z.isArrayCamera){let Ae=z.cameras;if(ye.length>0)for(let We=0,tt=Ae.length;We<tt;We++){let Et=Ae[We];ux(Ue,ye,R,Et)}ot&&Fe.render(R);for(let We=0,tt=Ae.length;We<tt;We++){let Et=Ae[We];lx(A,R,Et,Et.viewport)}}else ye.length>0&&ux(Ue,ye,R,z),ot&&Fe.render(R),lx(A,R,z)}J!==null&&H===0&&(Xe.updateMultisampleRenderTarget(J),Xe.updateRenderTargetMipmap(J)),W&&P.end(C),R.isScene===!0&&R.onAfterRender(C,R,z),ve.resetDefaultState(),q=-1,ne=null,S.pop(),S.length>0?(b=S[S.length-1],Xe.setTextureUnits(b.state.textureUnits),tn===!0&&te.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,m.pop(),m.length>0?A=m[m.length-1]:A=null,U!==null&&U.renderEnd()};function Mf(R,z,Z,W){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)Z=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)b.pushLight(R),R.castShadow&&b.pushShadow(R);else if(R.isSprite){let Ue=z.isArrayCamera?An:vt;if(!R.frustumCulled||R.intersectsFrustum(Ue)){W&&be.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Xt);let ye=re.update(R),Ae=R.material;Ae.visible&&A.push(R,ye,Ae,Z,be.z,null,z)}}else if(R.isMesh||R.isLine||R.isPoints){let Ue=z.isArrayCamera?An:vt;if(!R.frustumCulled||R.intersectsFrustum(Ue)){let ye=re.update(R),Ae=R.material;if(W&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),be.copy(R.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),be.copy(ye.boundingSphere.center)),be.applyMatrix4(R.matrixWorld).applyMatrix4(Xt)),Array.isArray(Ae)){let We=ye.groups;for(let tt=0,Et=We.length;tt<Et;tt++){let Be=We[tt],Mt=Ae[Be.materialIndex];Mt&&Mt.visible&&A.push(R,ye,Mt,Z,be.z,Be,z)}}else Ae.visible&&A.push(R,ye,Ae,Z,be.z,null,z)}}}let xe=R.children;for(let Ue=0,ye=xe.length;Ue<ye;Ue++)Mf(xe[Ue],z,Z,W)}function lx(R,z,Z,W){let{opaque:j,transmissive:xe,transparent:Ue}=R;b.setupLightsView(Z),tn===!0&&te.setGlobalState(C.clippingPlanes,Z),W&&ue.viewport(ce.copy(W)),j.length>0&&kl(j,z,Z),xe.length>0&&kl(xe,z,Z),Ue.length>0&&kl(Ue,z,Z),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function ux(R,z,Z,W){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[W.id]===void 0){let Be=Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[W.id]=new ki(1,1,{generateMipmaps:!0,type:Be?gr:Ii,minFilter:Xr,samples:Math.max(4,Ht.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:nt.workingColorSpace})}let xe=b.state.transmissionRenderTarget[W.id],Ue=W.viewport||ce;xe.setSize(Ue.z*C.transmissionResolutionScale,Ue.w*C.transmissionResolutionScale);let ye=C.getRenderTarget(),Ae=C.getActiveCubeFace(),We=C.getActiveMipmapLevel();C.setRenderTarget(xe),C.getClearColor(Y),de=C.getClearAlpha(),de<1&&C.setClearColor(16777215,.5),C.clear(),ot&&Fe.render(Z);let tt=C.toneMapping;C.toneMapping=qr;let Et=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),b.setupLightsView(W),tn===!0&&te.setGlobalState(C.clippingPlanes,W),kl(R,Z,W),Xe.updateMultisampleRenderTarget(xe),Xe.updateRenderTargetMipmap(xe),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let Mt=0,dn=z.length;Mt<dn;Mt++){let jt=z[Mt],{object:$t,geometry:Qn,material:ke,group:ui}=jt;if(ke.side===Ai&&$t.layers.test(W.layers)){let Ft=ke.side;ke.side=_i,ke.needsUpdate=!0,px($t,Z,W,Qn,ke,ui),ke.side=Ft,ke.needsUpdate=!0,Be=!0}}Be===!0&&(Xe.updateMultisampleRenderTarget(xe),Xe.updateRenderTargetMipmap(xe))}C.setRenderTarget(ye,Ae,We),C.setClearColor(Y,de),Et!==void 0&&(W.viewport=Et),C.toneMapping=tt}function kl(R,z,Z){let W=z.isScene===!0?z.overrideMaterial:null;for(let j=0,xe=R.length;j<xe;j++){let Ue=R[j],{object:ye,geometry:Ae,group:We}=Ue,tt=Ue.material;tt.allowOverride===!0&&W!==null&&(tt=W),ye.layers.test(Z.layers)&&px(ye,z,Z,Ae,tt,We)}}function px(R,z,Z,W,j,xe){U!==null&&j.isNodeMaterial&&U.setObject(R,j),R.onBeforeRender(C,z,Z,W,j,xe),R.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),j.onBeforeRender(C,z,Z,W,R,xe),j.transparent===!0&&j.side===Ai&&j.forceSinglePass===!1?(j.side=_i,j.needsUpdate=!0,C.renderBufferDirect(Z,z,W,j,R,xe),j.side=Wr,j.needsUpdate=!0,C.renderBufferDirect(Z,z,W,j,R,xe),j.side=Ai):C.renderBufferDirect(Z,z,W,j,R,xe),R.onAfterRender(C,z,Z,W,j,xe)}function hx(R){let z=0;for(let Z of R)Z.texture!==null&&z++;return z}function Ya(R,z,Z){z.isScene!==!0&&(z=Re);let W=je.get(R),j=b.state.lights,xe=b.state.shadowsArray,Ue=j.state.version,ye=ie.getParameters(R,j.state,xe,z,Z,b.state.lightProbeGridArray),Ae=ie.getProgramCacheKey(ye),We=W.programs;W.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?z.environment:null,W.fog=z.fog;let tt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;W.envMap=L.get(R.envMap||W.environment,tt),W.envMapRotation=W.environment!==null&&R.envMap===null?z.environmentRotation:R.envMapRotation,We===void 0&&(R.addEventListener("dispose",ft),We=new Map,W.programs=We,W.programVariants=new Map);let Et=We.get(Ae);if(Et!==void 0){if(W.currentProgram===Et&&W.lightsStateVersion===Ue)return dx(R,ye),Et}else ye.uniforms=ie.getUniforms(R),U!==null&&R.isNodeMaterial&&U.build(R,Z,ye),R.onBeforeCompile(ye,C),Et=ie.acquireProgram(ye,Ae),We.set(Ae,Et),W.uniforms=ye.uniforms;let Be=W.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Be.clippingPlanes=te.uniform),dx(R,ye),W.needsLights=Ww(R),W.lightsStateVersion=Ue,W.needsLights&&(Be.ambientLightColor.value=j.state.ambient,Be.sunLights.value=j.state.sun,Be.sunLightShadows.value=j.state.sunShadow,Be.directionalLights.value=j.state.directional,Be.directionalLightShadows.value=j.state.directionalShadow,Be.spotLights.value=j.state.spot,Be.spotLightShadows.value=j.state.spotShadow,Be.rectAreaLights.value=j.state.rectArea,Be.ltc_1.value=j.state.rectAreaLTC1,Be.ltc_2.value=j.state.rectAreaLTC2,Be.pointLights.value=j.state.point,Be.pointLightShadows.value=j.state.pointShadow,Be.hemisphereLights.value=j.state.hemi,Be.sunShadowMatrix.value=j.state.sunShadowMatrix,Be.sunShadowCascade.value=j.state.sunShadowCascade,Be.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Be.spotLightMatrix.value=j.state.spotLightMatrix,Be.spotLightMap.value=j.state.spotLightMap,Be.pointShadowMatrix.value=j.state.pointShadowMatrix),W.numLightProbeGrids=hx(b.state.lightProbeGridArray),W.currentProgram=Et,W.uniformsList=null,Et}function Vw(R,z,Z,W,j){let xe=je.get(R),Ue=xe.currentProgram.id+","+W+","+j,ye=xe.programVariants.get(Ue);return ye===void 0?(ye=Ya(R,z,Z),xe.programVariants.set(Ue,ye)):(xe.currentProgram=ye,xe.uniformsList=null,xe.outputColorSpace=W,xe.toneMapping=j),ye}function fx(R){if(R.uniformsList===null){let z=R.currentProgram.getUniforms();R.uniformsList=$a.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function dx(R,z){let Z=je.get(R);Z.outputColorSpace=z.outputColorSpace,Z.batching=z.batching,Z.batchingColor=z.batchingColor,Z.instancing=z.instancing,Z.instancingColor=z.instancingColor,Z.instancingMorph=z.instancingMorph,Z.skinning=z.skinning,Z.morphTargets=z.morphTargets,Z.morphNormals=z.morphNormals,Z.morphColors=z.morphColors,Z.morphTargetsCount=z.morphTargetsCount,Z.numClippingPlanes=z.numClippingPlanes,Z.numIntersection=z.numClipIntersection,Z.vertexAlphas=z.vertexAlphas,Z.vertexTangents=z.vertexTangents,Z.toneMapping=z.toneMapping}function Hw(R,z,Z,W,j){z.isScene!==!0&&(z=Re),Xe.resetTextureUnits();let xe=z.fog,Ue=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?z.environment:null,ye=J===null?C.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:nt.workingColorSpace,Ae=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,We=L.get(W.envMap||Ue,Ae),tt=W.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Et=!!Z.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Be=!!Z.morphAttributes.position,Mt=!!Z.morphAttributes.normal,dn=!!Z.morphAttributes.color,jt=qr;W.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(jt=C.toneMapping);let $t=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Qn=$t!==void 0?$t.length:0,ke=je.get(W),ui=b.state.lights;if(tn===!0&&(li===!0||R!==ne)){let Zt=R===ne&&W.id===q;te.setState(W,R,Zt)}let Ft=!1,to=!1;W.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==ui.state.version||j.isBatchedMesh&&ke.batching===!1||!j.isBatchedMesh&&ke.batching===!0||j.isBatchedMesh&&ke.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&ke.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&ke.instancing===!1||!j.isInstancedMesh&&ke.instancing===!0||j.isSkinnedMesh&&ke.skinning===!1||!j.isSkinnedMesh&&ke.skinning===!0||j.isInstancedMesh&&ke.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&ke.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&ke.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&ke.instancingMorph===!1&&j.morphTexture!==null||ke.envMap!==We||W.fog===!0&&ke.fog!==xe||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==te.numPlanes||ke.numIntersection!==te.numIntersection)||ke.vertexAlphas!==tt||ke.vertexTangents!==Et||ke.morphTargets!==Be||ke.morphNormals!==Mt||ke.morphColors!==dn||ke.morphTargetsCount!==Qn||ke.numLightProbeGrids!==hx(b.state.lightProbeGridArray)?Ft=!0:(ke.outputColorSpace!==ye||ke.toneMapping!==jt)&&(to=!0):(Ft=!0,ke.__version=W.version);let ei=ke.currentProgram;(Ft===!0||to===!0)&&(ei=to===!0?Vw(W,z,j,ye,jt):Ya(W,z,j),U&&W.isNodeMaterial&&U.onUpdateProgram(W,ei,ke));let Bl=!1,Es=!1,no=!1,Lt=ei.getUniforms(),$n=ke.uniforms;if(ue.useProgram(ei.program)&&(Bl=!0,Es=!0,no=!0),W.id!==q&&(q=W.id,Es=!0),Bl||ne!==R){ue.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Lt.setValue(B,"projectionMatrix",R.projectionMatrix),Lt.setValue(B,"viewMatrix",R.matrixWorldInverse);let On=Lt.map.cameraPosition;On!==void 0&&On.setValue(B,Pi.setFromMatrixPosition(R.matrixWorld)),Ht.logarithmicDepthBuffer&&Lt.setValue(B,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Lt.setValue(B,"isOrthographic",R.isOrthographicCamera===!0),ne!==R&&(ne=R,Es=!0,no=!0)}if(ke.needsLights&&(ui.state.sunShadowMap.length>0&&Lt.setValue(B,"sunShadowMap",ui.state.sunShadowMap,Xe),ui.state.directionalShadowMap.length>0&&Lt.setValue(B,"directionalShadowMap",ui.state.directionalShadowMap,Xe),ui.state.spotShadowMap.length>0&&Lt.setValue(B,"spotShadowMap",ui.state.spotShadowMap,Xe),ui.state.pointShadowMap.length>0&&Lt.setValue(B,"pointShadowMap",ui.state.pointShadowMap,Xe)),j.isSkinnedMesh){Lt.setOptional(B,j,"bindMatrix"),Lt.setOptional(B,j,"bindMatrixInverse");let Zt=j.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),Lt.setValue(B,"boneTexture",Zt.boneTexture,Xe))}j.isBatchedMesh&&(Lt.setOptional(B,j,"batchingTexture"),Lt.setValue(B,"batchingTexture",j._matricesTexture,Xe),Lt.setOptional(B,j,"batchingIdTexture"),Lt.setValue(B,"batchingIdTexture",j._indirectTexture,Xe),Lt.setOptional(B,j,"batchingColorTexture"),j._colorsTexture!==null&&Lt.setValue(B,"batchingColorTexture",j._colorsTexture,Xe));let Ji=Z.morphAttributes;if((Ji.position!==void 0||Ji.normal!==void 0||Ji.color!==void 0)&&F.update(j,Z,ei),(Es||ke.receiveShadow!==j.receiveShadow)&&(ke.receiveShadow=j.receiveShadow,Lt.setValue(B,"receiveShadow",j.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&z.environment!==null&&($n.envMapIntensity.value=z.environmentIntensity),$n.dfgLUT!==void 0&&($n.dfgLUT.value=FN()),Es){if(Lt.setValue(B,"toneMappingExposure",C.toneMappingExposure),ke.needsLights&&$w($n,no),xe&&W.fog===!0&&he.refreshFogUniforms($n,xe),he.refreshMaterialUniforms($n,W,_e,He,b.state.transmissionRenderTarget[R.id]),ke.needsLights&&ke.numLightProbeGrids>0){let Zt=M,On=0;for(let _r of b.state.lightProbeGridArray)_r.texture!==null&&(Zt.textures[On]=_r.texture,Zt.min[On]=_r.boundingBox.min,Zt.max[On]=_r.boundingBox.max,Zt.resolution[On]=_r.resolution,Zt.intensity[On]=_r.intensity,On++);for(let _r in Zt)Zt[_r].length=On;$n.probesSH.value=Zt.textures,$n.probesMin.value=Zt.min,$n.probesMax.value=Zt.max,$n.probesResolution.value=Zt.resolution,$n.probesIntensity.value=Zt.intensity}$a.upload(B,fx(ke),$n,Xe)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&($a.upload(B,fx(ke),$n,Xe),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Lt.setValue(B,"center",j.center),Lt.setValue(B,"modelViewMatrix",j.modelViewMatrix),Lt.setValue(B,"normalMatrix",j.normalMatrix),Lt.setValue(B,"modelMatrix",j.matrixWorld),W.uniformsGroups!==void 0){let Zt=W.uniformsGroups;for(let On=0,_r=Zt.length;On<_r;On++){let gx=Zt[On];Se.update(gx,ei),Se.bind(gx,ei)}}return ei}function $w(R,z){R.ambientLightColor.needsUpdate=z,R.sunLights.needsUpdate=z,R.sunLightShadows.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function Ww(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(R,z,Z){let W=je.get(R);W.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),je.get(R.texture).__webglTexture=z,je.get(R.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:Z,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,z){let Z=je.get(R);Z.__webglFramebuffer=z,Z.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(R,z=0,Z=0){J=R,X=z,H=Z;let W=null,j=!1,xe=!1;if(R){let ye=je.get(R);if(ye.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(B.FRAMEBUFFER,ye.__webglFramebuffer),ce.copy(R.viewport),Me.copy(R.scissor),ze=R.scissorTest,ue.viewport(ce),ue.scissor(Me),ue.setScissorTest(ze),q=-1;return}else if(ye.__webglFramebuffer===void 0)Xe.setupRenderTarget(R);else if(ye.__hasExternalTextures)Xe.rebindTextures(R,je.get(R.texture).__webglTexture,je.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let tt=R.depthTexture;if(ye.__boundDepthTexture!==tt){if(tt!==null&&je.has(tt)&&(R.width!==tt.image.width||R.height!==tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(R)}}let Ae=R.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(xe=!0);let We=je.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(We[z])?W=We[z][Z]:W=We[z],j=!0):R.samples>0&&Xe.useMultisampledRTT(R)===!1?W=je.get(R).__webglMultisampledFramebuffer:Array.isArray(We)?W=We[Z]:W=We,ce.copy(R.viewport),Me.copy(R.scissor),ze=R.scissorTest}else ce.copy($e).multiplyScalar(_e).round(),Me.copy(Ct).multiplyScalar(_e).round(),ze=zt;if(Z!==0&&(W=N),ue.bindFramebuffer(B.FRAMEBUFFER,W)&&ue.drawBuffers(R,W),ue.viewport(ce),ue.scissor(Me),ue.setScissorTest(ze),j){let ye=je.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+z,ye.__webglTexture,Z)}else if(xe){let ye=z;for(let Ae=0;Ae<R.textures.length;Ae++){let We=je.get(R.textures[Ae]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ae,We.__webglTexture,Z,ye)}}else if(R!==null&&Z!==0){let ye=je.get(R.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ye.__webglTexture,Z)}q=-1};function mx(R){let z=je.get(R);return(z.__readFormat!==R.format||z.__readType!==R.type)&&(z.__readFormat=R.format,z.__readType=R.type,z.__formatReadable=Ht.textureFormatReadable(R.format),z.__typeReadable=Ht.textureTypeReadable(R.type)),z}this.readRenderTargetPixels=function(R,z,Z,W,j,xe,Ue,ye=0){if(!(R&&R.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=je.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ae=Ae[Ue]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae){let We=ue.getBoundFramebuffer(B.READ_FRAMEBUFFER);ue.bindFramebuffer(B.READ_FRAMEBUFFER,Ae);try{let tt=R.textures[ye],Et=tt.format,Be=tt.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ye);let Mt=mx(tt);if(Mt.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Mt.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-W&&Z>=0&&Z<=R.height-j&&B.readPixels(z,Z,W,j,le.convert(Et),le.convert(Be),xe)}finally{ue.bindFramebuffer(B.READ_FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(R,z,Z,W,j,xe,Ue,ye=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=je.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ae=Ae[Ue]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae)if(z>=0&&z<=R.width-W&&Z>=0&&Z<=R.height-j){let We=ue.getBoundFramebuffer(B.READ_FRAMEBUFFER);ue.bindFramebuffer(B.READ_FRAMEBUFFER,Ae);let tt=R.textures[ye],Et=tt.format,Be=tt.type;R.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ye);let Mt=mx(tt);if(Mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dn=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,dn),B.bufferData(B.PIXEL_PACK_BUFFER,xe.byteLength,B.STREAM_READ),B.readPixels(z,Z,W,j,le.convert(Et),le.convert(Be),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),ue.bindFramebuffer(B.READ_FRAMEBUFFER,We);let jt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await _E(B,jt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,dn),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,xe),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(dn),B.deleteSync(jt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,z=null,Z=0){let W=Math.pow(2,-Z),j=Math.floor(R.image.width*W),xe=Math.floor(R.image.height*W),Ue=z!==null?z.x:0,ye=z!==null?z.y:0;Xe.setTexture2D(R,0),ue.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,Z,0,0,Ue,ye,j,xe),ue.unbindTexture()},this.copyTextureToTexture=function(R,z,Z=null,W=null,j=0,xe=0){let Ue,ye,Ae,We,tt,Et,Be,Mt,dn,jt=R.isCompressedTexture?R.mipmaps[xe]:R.image;if(Z!==null)Ue=Z.max.x-Z.min.x,ye=Z.max.y-Z.min.y,Ae=Z.isBox3?Z.max.z-Z.min.z:1,We=Z.min.x,tt=Z.min.y,Et=Z.isBox3?Z.min.z:0;else{let Lt=Math.pow(2,-j);Ue=Math.floor(R.width*Lt),ye=Math.floor(R.height*Lt),R.isDataArrayTexture?Ae=jt.depth:R.isData3DTexture?Ae=Math.floor(jt.depth*Lt):Ae=1,We=0,tt=0,Et=0}W!==null?(Be=W.x,Mt=W.y,dn=W.z):(Be=0,Mt=0,dn=0);let $t=le.convert(z.format),Qn=le.convert(z.type),ke;z.isData3DTexture?(Xe.setTexture3D(z,0),ke=B.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Xe.setTexture2DArray(z,0),ke=B.TEXTURE_2D_ARRAY):(Xe.setTexture2D(z,0),ke=B.TEXTURE_2D),ue.activeTexture(B.TEXTURE0),ue.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,z.flipY),ue.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),ue.pixelStorei(B.UNPACK_ALIGNMENT,z.unpackAlignment);let ui=ue.getParameter(B.UNPACK_ROW_LENGTH),Ft=ue.getParameter(B.UNPACK_IMAGE_HEIGHT),to=ue.getParameter(B.UNPACK_SKIP_PIXELS),ei=ue.getParameter(B.UNPACK_SKIP_ROWS),Bl=ue.getParameter(B.UNPACK_SKIP_IMAGES);ue.pixelStorei(B.UNPACK_ROW_LENGTH,jt.width),ue.pixelStorei(B.UNPACK_IMAGE_HEIGHT,jt.height),ue.pixelStorei(B.UNPACK_SKIP_PIXELS,We),ue.pixelStorei(B.UNPACK_SKIP_ROWS,tt),ue.pixelStorei(B.UNPACK_SKIP_IMAGES,Et);let Es=R.isDataArrayTexture||R.isData3DTexture,no=z.isDataArrayTexture||z.isData3DTexture;if(R.isDepthTexture){let Lt=je.get(R),$n=je.get(z),Ji=je.get(Lt.__renderTarget),Zt=je.get($n.__renderTarget);ue.bindFramebuffer(B.READ_FRAMEBUFFER,Ji.__webglFramebuffer),ue.bindFramebuffer(B.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let On=0;On<Ae;On++)Es&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,je.get(R).__webglTexture,j,Et+On),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,je.get(z).__webglTexture,xe,dn+On)),B.blitFramebuffer(We,tt,We+Ue,tt+ye,Be,Mt,Be+Ue,Mt+ye,B.DEPTH_BUFFER_BIT,B.NEAREST);ue.bindFramebuffer(B.READ_FRAMEBUFFER,null),ue.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(j!==0||R.isRenderTargetTexture||je.has(R)){let Lt=je.get(R),$n=je.get(z);ue.bindFramebuffer(B.READ_FRAMEBUFFER,k),ue.bindFramebuffer(B.DRAW_FRAMEBUFFER,V);for(let Ji=0;Ji<Ae;Ji++)Es?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Lt.__webglTexture,j,Et+Ji):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Lt.__webglTexture,j),no?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,$n.__webglTexture,xe,dn+Ji):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,$n.__webglTexture,xe),j!==0?B.blitFramebuffer(We,tt,We+Ue,tt+ye,Be,Mt,Be+Ue,Mt+ye,B.COLOR_BUFFER_BIT,B.NEAREST):no?B.copyTexSubImage3D(ke,xe,Be,Mt,dn+Ji,We,tt,Ue,ye):B.copyTexSubImage2D(ke,xe,Be,Mt,We,tt,Ue,ye);ue.bindFramebuffer(B.READ_FRAMEBUFFER,null),ue.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else no?R.isDataTexture||R.isData3DTexture?B.texSubImage3D(ke,xe,Be,Mt,dn,Ue,ye,Ae,$t,Qn,jt.data):z.isCompressedArrayTexture?B.compressedTexSubImage3D(ke,xe,Be,Mt,dn,jt.width,jt.height,Ae,$t,jt.data):B.texSubImage3D(ke,xe,Be,Mt,dn,Ue,ye,Ae,$t,Qn,jt):R.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,xe,Be,Mt,Ue,ye,$t,Qn,jt.data):R.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,xe,Be,Mt,jt.width,jt.height,$t,jt.data):B.texSubImage2D(B.TEXTURE_2D,xe,Be,Mt,Ue,ye,$t,Qn,jt);ue.pixelStorei(B.UNPACK_ROW_LENGTH,ui),ue.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ft),ue.pixelStorei(B.UNPACK_SKIP_PIXELS,to),ue.pixelStorei(B.UNPACK_SKIP_ROWS,ei),ue.pixelStorei(B.UNPACK_SKIP_IMAGES,Bl),xe===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&B.generateMipmap(ke),ue.unbindTexture()},this.initRenderTarget=function(R){je.get(R).__webglFramebuffer===void 0&&Xe.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Xe.setTextureCube(R,0):R.isData3DTexture?Xe.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Xe.setTexture2DArray(R,0):Xe.setTexture2D(R,0),ue.unbindTexture()},this.resetState=function(){X=0,H=0,J=null,ue.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var aw={type:"change"},lg={type:"start"},lw={type:"end"},Qh=new zr,cw=new Ui,kN=Math.cos(70*_n.DEG2RAD),Vn=new O,Ri=2*Math.PI,kt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},cg=1e-6,ef=class extends Co{constructor(e,t=null){super(e,t),this.state=kt.NONE,this.target=new O,this.cursor=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:js.ROTATE,MIDDLE:js.DOLLY,RIGHT:js.PAN},this.touches={ONE:Ks.ROTATE,TWO:Ks.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new O,this._lastQuaternion=new At,this._lastTargetPosition=new O,this._quat=new At().setFromUnitVectors(e.up,new O(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ua,this._sphericalDelta=new Ua,this._scale=1,this._panOffset=new O,this._rotateStart=new Ne,this._rotateEnd=new Ne,this._rotateDelta=new Ne,this._panStart=new Ne,this._panEnd=new Ne,this._panDelta=new Ne,this._dollyStart=new Ne,this._dollyEnd=new Ne,this._dollyDelta=new Ne,this._dollyDirection=new O,this._mouse=new Ne,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=zN.bind(this),this._onPointerDown=BN.bind(this),this._onPointerUp=GN.bind(this),this._onContextMenu=jN.bind(this),this._onMouseWheel=$N.bind(this),this._onKeyDown=WN.bind(this),this._onTouchStart=qN.bind(this),this._onTouchMove=XN.bind(this),this._onMouseDown=VN.bind(this),this._onMouseMove=HN.bind(this),this._interceptControlDown=KN.bind(this),this._interceptControlUp=YN.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=kt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(aw),this.update(),this.state=kt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;Vn.copy(t).sub(this.target),Vn.applyQuaternion(this._quat),this._spherical.setFromVector3(Vn),this.autoRotate&&this.state===kt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=Ri:i>Math.PI&&(i-=Ri),r<-Math.PI?r+=Ri:r>Math.PI&&(r-=Ri),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(Vn.setFromSpherical(this._spherical),Vn.applyQuaternion(this._quatInverse),t.copy(this.target).add(Vn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Vn.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){let a=new O(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;let l=new O(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=Vn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Qh.origin.copy(this.object.position),Qh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Qh.direction))<kN?this.object.lookAt(this.target):(cw.setFromNormalAndCoplanarPoint(this.object.up,this.target),Qh.intersectPlane(cw,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>cg||8*(1-this._lastQuaternion.dot(this.object.quaternion))>cg||this._lastTargetPosition.distanceToSquared(this.target)>cg?(this.dispatchEvent(aw),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Ri/60*this.autoRotateSpeed*e:Ri/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Vn.setFromMatrixColumn(t,0),Vn.multiplyScalar(-e),this._panOffset.add(Vn)}_panUp(e,t){this.screenSpacePanning===!0?Vn.setFromMatrixColumn(t,1):(Vn.setFromMatrixColumn(t,0),Vn.crossVectors(this.object.up,Vn)),Vn.multiplyScalar(e),this._panOffset.add(Vn)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;Vn.copy(r).sub(this.target);let s=Vn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=e-i.left,s=t-i.top,o=i.width,a=i.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ri*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ri*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Ri*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Ri*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Ri*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Ri*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ri*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ri*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ne,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function BN(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function zN(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function GN(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(lw),this.state=kt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function VN(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case js.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=kt.DOLLY;break;case js.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=kt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=kt.ROTATE}break;case js.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=kt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=kt.PAN}break;default:this.state=kt.NONE}this.state!==kt.NONE&&this.dispatchEvent(lg)}function HN(n){switch(this.state){case kt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case kt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case kt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function $N(n){this.enabled===!1||this.enableZoom===!1||this.state!==kt.NONE||(n.preventDefault(),this.dispatchEvent(lg),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(lw))}function WN(n){this.enabled!==!1&&this._handleKeyDown(n)}function qN(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ks.ROTATE:if(this.enableRotate===!1){this.state=kt.NONE;break}this._handleTouchStartRotate(n),this.state=kt.TOUCH_ROTATE;break;case Ks.PAN:if(this.enablePan===!1){this.state=kt.NONE;break}this._handleTouchStartPan(n),this.state=kt.TOUCH_PAN;break;default:this.state=kt.NONE}break;case 2:switch(this.touches.TWO){case Ks.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=kt.TOUCH_DOLLY_PAN;break;case Ks.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=kt.TOUCH_DOLLY_ROTATE;break;default:this.state=kt.NONE}break;default:this.state=kt.NONE}this.state!==kt.NONE&&this.dispatchEvent(lg)}function XN(n){switch(this._trackPointer(n),this.state){case kt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case kt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case kt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case kt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=kt.NONE}}function jN(n){this.enabled!==!1&&n.preventDefault()}function KN(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function YN(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Fo=new Ro,vn=new O,Js=new O,cn=new At,uw={X:new O(1,0,0),Y:new O(0,1,0),Z:new O(0,0,1)},ug={type:"change"},pw={type:"mouseDown",mode:null},hw={type:"mouseUp",mode:null},fw={type:"objectChange"},of=class extends Co{constructor(e,t=null){super(void 0,t);let i=new hg(this);this._root=i;let r=new fg;this._gizmo=r,i.add(r);let s=new dg;this._plane=s,i.add(s);let o=this;function a(v,M){let A=M;Object.defineProperty(o,v,{get:function(){return A!==void 0?A:M},set:function(b){A!==b&&(A=b,s[v]=b,r[v]=b,o.dispatchEvent({type:v+"-changed",value:b}),o.dispatchEvent(ug))}}),o[v]=M,s[v]=M,r[v]=M}a("camera",e),a("object",void 0),a("enabled",!0),a("axis",null),a("mode","translate"),a("translationSnap",null),a("rotationSnap",null),a("scaleSnap",null),a("space","world"),a("size",1),this.viewport=null,a("dragging",!1),a("showX",!0),a("showY",!0),a("showZ",!0),a("showXY",!0),a("showYZ",!0),a("showXZ",!0),a("showXYZE",!0),a("showE",!0),a("minX",-1/0),a("maxX",1/0),a("minY",-1/0),a("maxY",1/0),a("minZ",-1/0),a("maxZ",1/0);let c=new O,l=new O,u=new At,p=new At,h=new O,f=new At,d=new O,_=new O,g=new O,x=0,T=new O;a("worldPosition",c),a("worldPositionStart",l),a("worldQuaternion",u),a("worldQuaternionStart",p),a("cameraPosition",h),a("cameraQuaternion",f),a("pointStart",d),a("pointEnd",_),a("rotationAxis",g),a("rotationAngle",x),a("eye",T),this._offset=new O,this._startNorm=new O,this._endNorm=new O,this._cameraScale=new O,this._parentPosition=new O,this._parentQuaternion=new At,this._parentQuaternionInv=new At,this._parentScale=new O,this._worldScaleStart=new O,this._worldQuaternionInv=new At,this._worldScale=new O,this._positionStart=new O,this._quaternionStart=new At,this._scaleStart=new O,this._getPointer=ZN.bind(this),this._onPointerDown=QN.bind(this),this._onPointerHover=JN.bind(this),this._onPointerMove=eF.bind(this),this._onPointerUp=tF.bind(this),t!==null&&this.connect(t)}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointermove",this._onPointerHover),this.domElement.addEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerHover),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction=""}getHelper(){return this._root}pointerHover(e){if(this.object===void 0||this.dragging===!0)return;e!==null&&Fo.setFromCamera(e,this.camera);let t=pg(this._gizmo.picker[this.mode],Fo);t?this.axis=t.object.name:this.axis=null}pointerDown(e){if(!(this.object===void 0||this.dragging===!0||e!=null&&e.button!==0)&&this.axis!==null){e!==null&&Fo.setFromCamera(e,this.camera),this._plane.updateMatrixWorld();let t=pg(this._plane,Fo,!0);t&&(this.object.updateMatrixWorld(),this.object.parent.updateMatrixWorld(),this._positionStart.copy(this.object.position),this._quaternionStart.copy(this.object.quaternion),this._scaleStart.copy(this.object.scale),this.object.matrixWorld.decompose(this.worldPositionStart,this.worldQuaternionStart,this._worldScaleStart),this.pointStart.copy(t.point).sub(this.worldPositionStart)),this.dragging=!0,pw.mode=this.mode,this.dispatchEvent(pw)}}pointerMove(e){let t=this.axis,i=this.mode,r=this.object,s=this.space;if(i==="scale"?s="local":(t==="E"||t==="XYZE"||t==="XYZ")&&(s="world"),r===void 0||t===null||this.dragging===!1||e!==null&&e.button!==-1)return;e!==null&&Fo.setFromCamera(e,this.camera);let o=pg(this._plane,Fo,!0);if(o){if(this.pointEnd.copy(o.point).sub(this.worldPositionStart),i==="translate")this._offset.copy(this.pointEnd).sub(this.pointStart),s==="local"&&t!=="XYZ"&&this._offset.applyQuaternion(this._worldQuaternionInv),t.indexOf("X")===-1&&(this._offset.x=0),t.indexOf("Y")===-1&&(this._offset.y=0),t.indexOf("Z")===-1&&(this._offset.z=0),s==="local"&&t!=="XYZ"?this._offset.applyQuaternion(this._quaternionStart).divide(this._parentScale):this._offset.applyQuaternion(this._parentQuaternionInv).divide(this._parentScale),r.position.copy(this._offset).add(this._positionStart),this.translationSnap&&(s==="local"&&(r.position.applyQuaternion(cn.copy(this._quaternionStart).invert()),t.search("X")!==-1&&(r.position.x=Math.round(r.position.x/this.translationSnap)*this.translationSnap),t.search("Y")!==-1&&(r.position.y=Math.round(r.position.y/this.translationSnap)*this.translationSnap),t.search("Z")!==-1&&(r.position.z=Math.round(r.position.z/this.translationSnap)*this.translationSnap),r.position.applyQuaternion(this._quaternionStart)),s==="world"&&(r.getWorldPosition(vn),t.search("X")!==-1&&(vn.x=Math.round(vn.x/this.translationSnap)*this.translationSnap),t.search("Y")!==-1&&(vn.y=Math.round(vn.y/this.translationSnap)*this.translationSnap),t.search("Z")!==-1&&(vn.z=Math.round(vn.z/this.translationSnap)*this.translationSnap),r.position.copy(r.parent.worldToLocal(vn)))),r.position.x=Math.max(this.minX,Math.min(this.maxX,r.position.x)),r.position.y=Math.max(this.minY,Math.min(this.maxY,r.position.y)),r.position.z=Math.max(this.minZ,Math.min(this.maxZ,r.position.z));else if(i==="scale"){if(t.search("XYZ")!==-1){let a=this.pointEnd.length()/this.pointStart.length();this.pointEnd.dot(this.pointStart)<0&&(a*=-1),Js.set(a,a,a)}else vn.copy(this.pointStart),Js.copy(this.pointEnd),vn.applyQuaternion(this._worldQuaternionInv),Js.applyQuaternion(this._worldQuaternionInv),Js.divide(vn),t.search("X")===-1&&(Js.x=1),t.search("Y")===-1&&(Js.y=1),t.search("Z")===-1&&(Js.z=1);r.scale.copy(this._scaleStart).multiply(Js),this.scaleSnap&&(t.search("X")!==-1&&(r.scale.x=Math.round(r.scale.x/this.scaleSnap)*this.scaleSnap||this.scaleSnap),t.search("Y")!==-1&&(r.scale.y=Math.round(r.scale.y/this.scaleSnap)*this.scaleSnap||this.scaleSnap),t.search("Z")!==-1&&(r.scale.z=Math.round(r.scale.z/this.scaleSnap)*this.scaleSnap||this.scaleSnap))}else if(i==="rotate"){this._offset.copy(this.pointEnd).sub(this.pointStart);let a=20/this.worldPosition.distanceTo(vn.setFromMatrixPosition(this.camera.matrixWorld)),c=!1;t==="XYZE"?(this.rotationAxis.copy(this._offset).cross(this.eye).normalize(),this.rotationAngle=this._offset.dot(vn.copy(this.rotationAxis).cross(this.eye))*a):(t==="X"||t==="Y"||t==="Z")&&(this.rotationAxis.copy(uw[t]),vn.copy(uw[t]),s==="local"&&vn.applyQuaternion(this.worldQuaternion),vn.cross(this.eye),vn.length()===0?c=!0:this.rotationAngle=this._offset.dot(vn.normalize())*a),(t==="E"||c)&&(this.rotationAxis.copy(this.eye),this.rotationAngle=this.pointEnd.angleTo(this.pointStart),this._startNorm.copy(this.pointStart).normalize(),this._endNorm.copy(this.pointEnd).normalize(),this.rotationAngle*=this._endNorm.cross(this._startNorm).dot(this.eye)<0?1:-1),this.rotationSnap&&(this.rotationAngle=Math.round(this.rotationAngle/this.rotationSnap)*this.rotationSnap),s==="local"&&t!=="E"&&t!=="XYZE"?(r.quaternion.copy(this._quaternionStart),r.quaternion.multiply(cn.setFromAxisAngle(this.rotationAxis,this.rotationAngle)).normalize()):(this.rotationAxis.applyQuaternion(this._parentQuaternionInv),r.quaternion.copy(cn.setFromAxisAngle(this.rotationAxis,this.rotationAngle)),r.quaternion.multiply(this._quaternionStart).normalize())}this.dispatchEvent(ug),this.dispatchEvent(fw)}}pointerUp(e){e!==null&&e.button!==0||(this.dragging&&this.axis!==null&&(hw.mode=this.mode,this.dispatchEvent(hw)),this.dragging=!1,this.axis=null)}dispose(){this.disconnect(),this._root.dispose()}attach(e){return this.object=e,this._root.visible=!0,this}detach(){return this.object=void 0,this.axis=null,this._root.visible=!1,this}reset(){this.enabled&&this.dragging&&(this.object.position.copy(this._positionStart),this.object.quaternion.copy(this._quaternionStart),this.object.scale.copy(this._scaleStart),this.dispatchEvent(ug),this.dispatchEvent(fw),this.pointStart.copy(this.pointEnd))}getRaycaster(){return Fo}getMode(){return this.mode}setMode(e){this.mode=e}setTranslationSnap(e){this.translationSnap=e}setRotationSnap(e){this.rotationSnap=e}setScaleSnap(e){this.scaleSnap=e}setSize(e){this.size=e}setSpace(e){this.space=e}setColors(e,t,i,r){let s=this._gizmo.materialLib;s.xAxis.color.set(e),s.yAxis.color.set(t),s.zAxis.color.set(i),s.active.color.set(r),s.xAxisTransparent.color.set(e),s.yAxisTransparent.color.set(t),s.zAxisTransparent.color.set(i),s.activeTransparent.color.set(r),s.xAxis._color&&s.xAxis._color.set(e),s.yAxis._color&&s.yAxis._color.set(t),s.zAxis._color&&s.zAxis._color.set(i),s.active._color&&s.active._color.set(r),s.xAxisTransparent._color&&s.xAxisTransparent._color.set(e),s.yAxisTransparent._color&&s.yAxisTransparent._color.set(t),s.zAxisTransparent._color&&s.zAxisTransparent._color.set(i),s.activeTransparent._color&&s.activeTransparent._color.set(r)}};function ZN(n){if(this.domElement.ownerDocument.pointerLockElement)return{x:0,y:0,button:n.button};{let e=this.domElement.getBoundingClientRect(),t=this.viewport,i,r,s,o;return t!==null?(i=t.x,r=e.height-t.y-t.w,s=t.z,o=t.w):(i=0,r=0,s=e.width,o=e.height),{x:(n.clientX-e.left-i)/s*2-1,y:-(n.clientY-e.top-r)/o*2+1,button:n.button}}}function JN(n){if(this.enabled)switch(n.pointerType){case"mouse":case"pen":this.pointerHover(this._getPointer(n));break}}function QN(n){this.enabled&&(document.pointerLockElement||this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.pointerHover(this._getPointer(n)),this.pointerDown(this._getPointer(n)))}function eF(n){this.enabled&&this.pointerMove(this._getPointer(n))}function tF(n){this.enabled&&(this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.pointerUp(this._getPointer(n)))}function pg(n,e,t){let i=e.intersectObject(n,!0);for(let r=0;r<i.length;r++)if(i[r].object.visible||t)return i[r];return!1}var tf=new En,qt=new O(0,1,0),dw=new O(0,0,0),mw=new Ce,nf=new At,sf=new At,Jr=new O,af=new Ce,Ll=new O(1,0,0),Uo=new O(0,1,0),Dl=new O(0,0,1),rf=new O,Cl=new O,Pl=new O,hg=class extends Ut{constructor(e){super(),this.isTransformControlsRoot=!0,this.controls=e,this.visible=!1}updateMatrixWorld(e){let t=this.controls;t.object!==void 0&&(t.object.updateMatrixWorld(),t.object.parent===null?console.error("TransformControls: The attached 3D object must be a part of the scene graph."):t.object.parent.matrixWorld.decompose(t._parentPosition,t._parentQuaternion,t._parentScale),t.object.matrixWorld.decompose(t.worldPosition,t.worldQuaternion,t._worldScale),t._parentQuaternionInv.copy(t._parentQuaternion).invert(),t._worldQuaternionInv.copy(t.worldQuaternion).invert()),t.camera.updateMatrixWorld(),t.camera.matrixWorld.decompose(t.cameraPosition,t.cameraQuaternion,t._cameraScale),t.camera.isOrthographicCamera?t.camera.getWorldDirection(t.eye).negate():t.eye.copy(t.cameraPosition).sub(t.worldPosition).normalize(),this.parent&&(af.copy(this.parent.matrixWorld).invert(),af.decompose(this.position,this.quaternion,this.scale)),super.updateMatrixWorld(e)}dispose(){super.dispose(),this.traverse(function(e){e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose()})}},fg=class extends Ut{constructor(){super(),this.isTransformControlsGizmo=!0,this.type="TransformControlsGizmo";let e=new Bi({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),t=new xi({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),i=e.clone();i.opacity=.15;let r=t.clone();r.opacity=.5;let s=e.clone();s.color.setHex(16711680);let o=e.clone();o.color.setHex(65280);let a=e.clone();a.color.setHex(255);let c=e.clone();c.color.setHex(16711680),c.opacity=.5;let l=e.clone();l.color.setHex(65280),l.opacity=.5;let u=e.clone();u.color.setHex(255),u.opacity=.5;let p=e.clone();p.opacity=.25;let h=e.clone();h.color.setHex(16776960),h.opacity=.25;let f=e.clone();f.color.setHex(16776960);let d=e.clone();d.color.setHex(7895160),this.materialLib={xAxis:s,yAxis:o,zAxis:a,active:f,xAxisTransparent:c,yAxisTransparent:l,zAxisTransparent:u,activeTransparent:h};let _=new Zn(0,.04,.1,12);_.translate(0,.05,0);let g=new yn(.08,.08,.08);g.translate(0,.04,0);let x=new Pt;x.setAttribute("position",new Ke([0,0,0,1,0,0],3));let T=new Zn(.0075,.0075,.5,3);T.translate(0,.25,0);function v(V,X){let H=new xs(V,.0075,3,64,X*Math.PI*2);return H.rotateY(Math.PI/2),H.rotateX(Math.PI/2),H}function M(){let V=new Pt;return V.setAttribute("position",new Ke([0,0,0,1,1,1],3)),V}let A={X:[[new pe(_,s),[.5,0,0],[0,0,-Math.PI/2]],[new pe(_,s),[-.5,0,0],[0,0,Math.PI/2]],[new pe(T,s),[0,0,0],[0,0,-Math.PI/2]]],Y:[[new pe(_,o),[0,.5,0]],[new pe(_,o),[0,-.5,0],[Math.PI,0,0]],[new pe(T,o)]],Z:[[new pe(_,a),[0,0,.5],[Math.PI/2,0,0]],[new pe(_,a),[0,0,-.5],[-Math.PI/2,0,0]],[new pe(T,a),null,[Math.PI/2,0,0]]],XYZ:[[new pe(new Ws(.1,0),p),[0,0,0]]],XY:[[new pe(new yn(.15,.15,.01),u),[.15,.15,0]]],YZ:[[new pe(new yn(.15,.15,.01),c),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new pe(new yn(.15,.15,.01),l),[.15,0,.15],[-Math.PI/2,0,0]]]},b={X:[[new pe(new Zn(.2,0,.6,4),i),[.3,0,0],[0,0,-Math.PI/2]],[new pe(new Zn(.2,0,.6,4),i),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new pe(new Zn(.2,0,.6,4),i),[0,.3,0]],[new pe(new Zn(.2,0,.6,4),i),[0,-.3,0],[0,0,Math.PI]]],Z:[[new pe(new Zn(.2,0,.6,4),i),[0,0,.3],[Math.PI/2,0,0]],[new pe(new Zn(.2,0,.6,4),i),[0,0,-.3],[-Math.PI/2,0,0]]],XYZ:[[new pe(new Ws(.2,0),i)]],XY:[[new pe(new yn(.2,.2,.01),i),[.15,.15,0]]],YZ:[[new pe(new yn(.2,.2,.01),i),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new pe(new yn(.2,.2,.01),i),[.15,0,.15],[-Math.PI/2,0,0]]]},m={START:[[new pe(new Ws(.01,2),r),null,null,null,"helper"]],END:[[new pe(new Ws(.01,2),r),null,null,null,"helper"]],DELTA:[[new Yn(M(),r),null,null,null,"helper"]],X:[[new Yn(x,r),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new Yn(x,r),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new Yn(x,r),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]},S={XYZE:[[new pe(v(.5,1),d),null,[0,Math.PI/2,0]]],X:[[new pe(v(.5,.5),s)]],Y:[[new pe(v(.5,.5),o),null,[0,0,-Math.PI/2]]],Z:[[new pe(v(.5,.5),a),null,[0,Math.PI/2,0]]],E:[[new pe(v(.75,1),h),null,[0,Math.PI/2,0]]]},P={AXIS:[[new Yn(x,r),[-1e3,0,0],null,[1e6,1,1],"helper"]]},C={XYZE:[[new pe(new al(.25,10,8),i)]],X:[[new pe(new xs(.5,.1,4,24),i),[0,0,0],[0,-Math.PI/2,-Math.PI/2]]],Y:[[new pe(new xs(.5,.1,4,24),i),[0,0,0],[Math.PI/2,0,0]]],Z:[[new pe(new xs(.5,.1,4,24),i),[0,0,0],[0,0,-Math.PI/2]]],E:[[new pe(new xs(.75,.1,2,24),i)]]},D={X:[[new pe(g,s),[.5,0,0],[0,0,-Math.PI/2]],[new pe(T,s),[0,0,0],[0,0,-Math.PI/2]],[new pe(g,s),[-.5,0,0],[0,0,Math.PI/2]]],Y:[[new pe(g,o),[0,.5,0]],[new pe(T,o)],[new pe(g,o),[0,-.5,0],[0,0,Math.PI]]],Z:[[new pe(g,a),[0,0,.5],[Math.PI/2,0,0]],[new pe(T,a),[0,0,0],[Math.PI/2,0,0]],[new pe(g,a),[0,0,-.5],[-Math.PI/2,0,0]]],XY:[[new pe(new yn(.15,.15,.01),u),[.15,.15,0]]],YZ:[[new pe(new yn(.15,.15,.01),c),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new pe(new yn(.15,.15,.01),l),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new pe(new yn(.1,.1,.1),p)]]},U={X:[[new pe(new Zn(.2,0,.6,4),i),[.3,0,0],[0,0,-Math.PI/2]],[new pe(new Zn(.2,0,.6,4),i),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new pe(new Zn(.2,0,.6,4),i),[0,.3,0]],[new pe(new Zn(.2,0,.6,4),i),[0,-.3,0],[0,0,Math.PI]]],Z:[[new pe(new Zn(.2,0,.6,4),i),[0,0,.3],[Math.PI/2,0,0]],[new pe(new Zn(.2,0,.6,4),i),[0,0,-.3],[-Math.PI/2,0,0]]],XY:[[new pe(new yn(.2,.2,.01),i),[.15,.15,0]]],YZ:[[new pe(new yn(.2,.2,.01),i),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new pe(new yn(.2,.2,.01),i),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new pe(new yn(.2,.2,.2),i),[0,0,0]]]},N={X:[[new Yn(x,r),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new Yn(x,r),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new Yn(x,r),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]};function k(V){let X=new Ut;for(let H in V)for(let J=V[H].length;J--;){let q=V[H][J][0].clone(),ne=V[H][J][1],ce=V[H][J][2],Me=V[H][J][3],ze=V[H][J][4];q.name=H,q.tag=ze,ne&&q.position.set(ne[0],ne[1],ne[2]),ce&&q.rotation.set(ce[0],ce[1],ce[2]),Me&&q.scale.set(Me[0],Me[1],Me[2]),q.updateMatrix();let Y=q.geometry.clone();Y.applyMatrix4(q.matrix),q.geometry=Y,q.renderOrder=1/0,q.position.set(0,0,0),q.rotation.set(0,0,0),q.scale.set(1,1,1),X.add(q)}return X}this.gizmo={},this.picker={},this.helper={},this.add(this.gizmo.translate=k(A)),this.add(this.gizmo.rotate=k(S)),this.add(this.gizmo.scale=k(D)),this.add(this.picker.translate=k(b)),this.add(this.picker.rotate=k(C)),this.add(this.picker.scale=k(U)),this.add(this.helper.translate=k(m)),this.add(this.helper.rotate=k(P)),this.add(this.helper.scale=k(N)),this.picker.translate.visible=!1,this.picker.rotate.visible=!1,this.picker.scale.visible=!1}updateMatrixWorld(e){let i=(this.mode==="scale"?"local":this.space)==="local"?this.worldQuaternion:sf;this.gizmo.translate.visible=this.mode==="translate",this.gizmo.rotate.visible=this.mode==="rotate",this.gizmo.scale.visible=this.mode==="scale",this.helper.translate.visible=this.mode==="translate",this.helper.rotate.visible=this.mode==="rotate",this.helper.scale.visible=this.mode==="scale";let r=[];r=r.concat(this.picker[this.mode].children),r=r.concat(this.gizmo[this.mode].children),r=r.concat(this.helper[this.mode].children);for(let s=0;s<r.length;s++){let o=r[s];o.visible=!0,o.rotation.set(0,0,0),o.position.copy(this.worldPosition);let a;if(this.camera.isOrthographicCamera?a=(this.camera.top-this.camera.bottom)/this.camera.zoom:a=this.worldPosition.distanceTo(this.cameraPosition)*Math.min(1.9*Math.tan(Math.PI*this.camera.fov/360)/this.camera.zoom,7),o.scale.set(1,1,1).multiplyScalar(a*this.size/4),o.tag==="helper"){o.visible=!1,o.name==="AXIS"?(o.visible=!!this.axis,this.axis==="X"&&(cn.setFromEuler(tf.set(0,0,0)),o.quaternion.copy(i).multiply(cn),Math.abs(qt.copy(Ll).applyQuaternion(i).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="Y"&&(cn.setFromEuler(tf.set(0,0,Math.PI/2)),o.quaternion.copy(i).multiply(cn),Math.abs(qt.copy(Uo).applyQuaternion(i).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="Z"&&(cn.setFromEuler(tf.set(0,Math.PI/2,0)),o.quaternion.copy(i).multiply(cn),Math.abs(qt.copy(Dl).applyQuaternion(i).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="XYZE"&&(cn.setFromEuler(tf.set(0,Math.PI/2,0)),qt.copy(this.rotationAxis),o.quaternion.setFromRotationMatrix(mw.lookAt(dw,qt,Uo)),o.quaternion.multiply(cn),o.visible=this.dragging),this.axis==="E"&&(o.visible=!1)):o.name==="START"?(o.position.copy(this.worldPositionStart),o.visible=this.dragging):o.name==="END"?(o.position.copy(this.worldPosition),o.visible=this.dragging):o.name==="DELTA"?(o.position.copy(this.worldPositionStart),o.quaternion.copy(this.worldQuaternionStart),vn.set(1e-10,1e-10,1e-10).add(this.worldPositionStart).sub(this.worldPosition).multiplyScalar(-1),vn.applyQuaternion(this.worldQuaternionStart.clone().invert()),o.scale.copy(vn),o.visible=this.dragging):(o.quaternion.copy(i),this.dragging?o.position.copy(this.worldPositionStart):o.position.copy(this.worldPosition),this.axis&&(o.visible=this.axis.search(o.name)!==-1));continue}o.quaternion.copy(i),this.mode==="translate"||this.mode==="scale"?(o.name==="X"&&Math.abs(qt.copy(Ll).applyQuaternion(i).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="Y"&&Math.abs(qt.copy(Uo).applyQuaternion(i).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="Z"&&Math.abs(qt.copy(Dl).applyQuaternion(i).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="XY"&&Math.abs(qt.copy(Dl).applyQuaternion(i).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="YZ"&&Math.abs(qt.copy(Ll).applyQuaternion(i).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="XZ"&&Math.abs(qt.copy(Uo).applyQuaternion(i).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1)):this.mode==="rotate"&&(nf.copy(i),qt.copy(this.eye).applyQuaternion(cn.copy(i).invert()),o.name.search("E")!==-1&&o.quaternion.setFromRotationMatrix(mw.lookAt(this.eye,dw,Uo)),o.name==="X"&&(cn.setFromAxisAngle(Ll,Math.atan2(-qt.y,qt.z)),cn.multiplyQuaternions(nf,cn),o.quaternion.copy(cn)),o.name==="Y"&&(cn.setFromAxisAngle(Uo,Math.atan2(qt.x,qt.z)),cn.multiplyQuaternions(nf,cn),o.quaternion.copy(cn)),o.name==="Z"&&(cn.setFromAxisAngle(Dl,Math.atan2(qt.y,qt.x)),cn.multiplyQuaternions(nf,cn),o.quaternion.copy(cn))),o.visible=o.visible&&(o.name.indexOf("X")===-1||this.showX),o.visible=o.visible&&(o.name.indexOf("Y")===-1||this.showY),o.visible=o.visible&&(o.name.indexOf("Z")===-1||this.showZ),o.visible=o.visible&&(o.name.indexOf("E")===-1||this.showX&&this.showY&&this.showZ),o.visible=o.visible&&(o.name.indexOf("XY")===-1||this.showXY),o.visible=o.visible&&(o.name.indexOf("YZ")===-1||this.showYZ),o.visible=o.visible&&(o.name.indexOf("XZ")===-1||this.showXZ),o.visible=o.visible&&(o.name!=="E"||this.showE),o.visible=o.visible&&(o.name!=="XYZE"||this.showXYZE),o.material._color=o.material._color||o.material.color.clone(),o.material._opacity=o.material._opacity||o.material.opacity,o.material.color.copy(o.material._color),o.material.opacity=o.material._opacity,this.enabled&&this.axis&&(o.name===this.axis?(o.material.color.copy(this.materialLib.active.color),o.material.opacity=1):this.axis.split("").some(function(c){return o.name===c})&&(o.material.color.copy(this.materialLib.active.color),o.material.opacity=1))}super.updateMatrixWorld(e)}},dg=class extends pe{constructor(){super(new To(1e5,1e5,2,2),new Bi({visible:!1,wireframe:!0,side:Ai,transparent:!0,opacity:.1,toneMapped:!1})),this.isTransformControlsPlane=!0,this.type="TransformControlsPlane"}updateMatrixWorld(e){let t=this.space;switch(this.position.copy(this.worldPosition),this.mode==="scale"&&(t="local"),rf.copy(Ll).applyQuaternion(t==="local"?this.worldQuaternion:sf),Cl.copy(Uo).applyQuaternion(t==="local"?this.worldQuaternion:sf),Pl.copy(Dl).applyQuaternion(t==="local"?this.worldQuaternion:sf),qt.copy(Cl),this.mode){case"translate":case"scale":switch(this.axis){case"X":qt.copy(this.eye).cross(rf),Jr.copy(rf).cross(qt);break;case"Y":qt.copy(this.eye).cross(Cl),Jr.copy(Cl).cross(qt);break;case"Z":qt.copy(this.eye).cross(Pl),Jr.copy(Pl).cross(qt);break;case"XY":Jr.copy(Pl);break;case"YZ":Jr.copy(rf);break;case"XZ":qt.copy(Pl),Jr.copy(Cl);break;case"XYZ":case"E":Jr.set(0,0,0);break}break;default:Jr.set(0,0,0)}Jr.length()===0?this.quaternion.copy(this.cameraQuaternion):(af.lookAt(vn.set(0,0,0),Jr,qt),this.quaternion.setFromRotationMatrix(af)),super.updateMatrixWorld(e)}};var nF=new Float64Array(1),o_e=new Int32Array(nF.buffer);function mg(n,e){if(e===km)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Va||e===El){let t=n.getIndex();if(t===null){let s=[],o=n.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)s.push(a);n.setIndex(s),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,r=[];if(e===Va)for(let s=1;s<=i;s++)r.push(t.getX(0)),r.push(t.getX(s)),r.push(t.getX(s+1));else for(let s=0;s<i;s++)s%2===0?(r.push(t.getX(s)),r.push(t.getX(s+1)),r.push(t.getX(s+2))):(r.push(t.getX(s+2)),r.push(t.getX(s+1)),r.push(t.getX(s)));return r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(r),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function gw(n){let e=new Map,t=new Map,i=n.clone();return xw(n,i,function(r,s){e.set(s,r),t.set(r,s)}),i.traverse(function(r){if(!r.isSkinnedMesh)return;let s=r,o=e.get(r),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(c){return t.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),i}function xw(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)xw(n.children[i],e.children[i],t)}var cf=class extends Dn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new bg(t)}),this.register(function(t){return new Sg(t)}),this.register(function(t){return new Tg(t)}),this.register(function(t){return new Dg(t)}),this.register(function(t){return new Og(t)}),this.register(function(t){return new Ng(t)}),this.register(function(t){return new wg(t)}),this.register(function(t){return new Ag(t)}),this.register(function(t){return new Ig(t)}),this.register(function(t){return new Rg(t)}),this.register(function(t){return new Mg(t)}),this.register(function(t){return new Cg(t)}),this.register(function(t){return new Eg(t)}),this.register(function(t){return new Lg(t)}),this.register(function(t){return new Pg(t)}),this.register(function(t){return new _g(t)}),this.register(function(t){return new lf(t,_t.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new lf(t,_t.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Fg(t)})}load(e,t,i,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=dr.extractUrlBase(e);o=dr.resolveURL(l,this.path)}else o=dr.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){r?r(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new wi(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,o,function(u){t(u),s.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,r){let s,o={},a={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===bw){try{o[_t.KHR_BINARY_GLTF]=new Ug(e)}catch(p){r&&r(p);return}s=JSON.parse(o[_t.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new $g(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let p=this.pluginCallbacks[u](l);p.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[p.name]=p,o[p.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let p=s.extensionsUsed[u],h=s.extensionsRequired||[];switch(p){case _t.KHR_MATERIALS_UNLIT:o[p]=new vg;break;case _t.KHR_DRACO_MESH_COMPRESSION:o[p]=new kg(s,this.dracoLoader);break;case _t.KHR_TEXTURE_TRANSFORM:o[p]=new Bg;break;case _t.KHR_MESH_QUANTIZATION:o[p]=new zg;break;default:h.indexOf(p)>=0&&a[p]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+p+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(i,r)}parseAsync(e,t){let i=this;return new Promise(function(r,s){i.parse(e,t,r,s)})}};function iF(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function fn(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var _t={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},_g=class{constructor(e){this.parser=e,this.name=_t.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){let s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,r=t.cache.get(i);if(r)return r;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,u=new Ie(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],gi);let p=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ms(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Xs(u),l.distance=p;break;case"spot":l=new Ao(u),l.distance=p,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Qr(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),r=Promise.resolve(l),t.cache.add(i,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,s=i.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return i._getNodeRef(t.cache,a,c)})}},vg=class{constructor(){this.name=_t.KHR_MATERIALS_UNLIT}getMaterialType(){return Bi}extendParams(e,t,i){let r=[];e.color=new Ie(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],gi),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(i.assignTexture(e,"map",s.baseColorTexture,gt))}return Promise.all(r)}},Mg=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=fn(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},bg=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return fn(this.parser,e,this.name)!==null?yi:null}extendMaterialParams(e,t){let i=fn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let s=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ne(s,s)}return Promise.all(r)}},Sg=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return fn(this.parser,e,this.name)!==null?yi:null}extendMaterialParams(e,t){let i=fn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(r)}},Tg=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_DISPERSION}getMaterialType(e){return fn(this.parser,e,this.name)!==null?yi:null}extendMaterialParams(e,t){let i=fn(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},Eg=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return fn(this.parser,e,this.name)!==null?yi:null}extendMaterialParams(e,t){let i=fn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(r)}},wg=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SHEEN}getMaterialType(e){return fn(this.parser,e,this.name)!==null?yi:null}extendMaterialParams(e,t){let i=fn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];if(t.sheenColor=new Ie(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let s=i.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],gi)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,gt)),i.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(r)}},Ag=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return fn(this.parser,e,this.name)!==null?yi:null}extendMaterialParams(e,t){let i=fn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(r)}},Ig=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_VOLUME}getMaterialType(e){return fn(this.parser,e,this.name)!==null?yi:null}extendMaterialParams(e,t){let i=fn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let s=i.attenuationColor||[1,1,1];return t.attenuationColor=new Ie().setRGB(s[0],s[1],s[2],gi),Promise.all(r)}},Rg=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_IOR}getMaterialType(e){return fn(this.parser,e,this.name)!==null?yi:null}extendMaterialParams(e,t){let i=fn(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Cg=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_SPECULAR}getMaterialType(e){return fn(this.parser,e,this.name)!==null?yi:null}extendMaterialParams(e,t){let i=fn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let s=i.specularColorFactor||[1,1,1];return t.specularColor=new Ie().setRGB(s[0],s[1],s[2],gi),i.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,gt)),Promise.all(r)}},Pg=class{constructor(e){this.parser=e,this.name=_t.EXT_MATERIALS_BUMP}getMaterialType(e){return fn(this.parser,e,this.name)!==null?yi:null}extendMaterialParams(e,t){let i=fn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(r)}},Lg=class{constructor(e){this.parser=e,this.name=_t.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return fn(this.parser,e,this.name)!==null?yi:null}extendMaterialParams(e,t){let i=fn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(r)}},Dg=class{constructor(e){this.parser=e,this.name=_t.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,r=i.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Og=class{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}},Ng=class{constructor(e){this.parser=e,this.name=_t.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}},lf=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let r=i.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let c=r.byteOffset||0,l=r.byteLength||0,u=r.count,p=r.byteStride,h=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,p,h,r.mode,r.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*p);return o.decodeGltfBuffer(new Uint8Array(f),u,p,h,r.mode,r.filter),f})})}else return null}},Fg=class{constructor(e){this.name=_t.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let r=t.meshes[i.mesh];for(let l of r.primitives)if(l.mode!==ji.TRIANGLES&&l.mode!==ji.TRIANGLE_STRIP&&l.mode!==ji.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),p=u.isGroup?u.children:[u],h=l[0].count,f=[];for(let d of p){let _=new Ce,g=new O,x=new At,T=new O(1,1,1),v=new Zc(d.geometry,d.material,h);for(let A=0;A<h;A++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,A),c.ROTATION&&x.fromBufferAttribute(c.ROTATION,A),c.SCALE&&T.fromBufferAttribute(c.SCALE,A),v.setMatrixAt(A,_.compose(g,x,T));let M=null;for(let A in c)if(A==="_COLOR_0"){let b=c[A];v.instanceColor=new fs(b.array,b.itemSize,b.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(M===null){let m=v.geometry;M=new Pt,M.name=m.name;for(let S in m.attributes)M.setAttribute(S,m.attributes[S]);for(let S in m.morphAttributes)M.morphAttributes[S]=m.morphAttributes[S];m.index!==null&&M.setIndex(m.index),M.morphTargetsRelative=m.morphTargetsRelative;for(let S of m.groups)M.addGroup(S.start,S.count,S.materialIndex);m.boundingBox!==null&&(M.boundingBox=m.boundingBox.clone()),m.boundingSphere!==null&&(M.boundingSphere=m.boundingSphere.clone()),M.drawRange.start=m.drawRange.start,M.drawRange.count=m.drawRange.count,M.userData=Object.assign({},m.userData),v.geometry=M}let b=c[A];M.setAttribute(A,new fs(b.array,b.itemSize,b.normalized))}Ut.prototype.copy.call(v,d),this.parser.assignFinalMaterial(v),f.push(v)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},bw="glTF",Ol=12,yw={JSON:1313821514,BIN:5130562},Ug=class{constructor(e){this.name=_t.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ol),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==bw)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Ol,s=new DataView(e,Ol),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let c=s.getUint32(o,!0);if(o+=4,c===yw.JSON){let l=new Uint8Array(e,Ol+o,a);this.content=i.decode(l)}else if(c===yw.BIN){let l=Ol+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},kg=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=_t.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let p=Vg[u]||u.toLowerCase();a[p]=o[u]}for(let u in e.attributes){let p=Vg[u]||u.toLowerCase();if(o[u]!==void 0){let h=i.accessors[e.attributes[u]],f=Xa[h.componentType];l[p]=f.name,c[p]=h.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(p,h){r.decodeDracoFile(u,function(f){for(let d in f.attributes){let _=f.attributes[d],g=c[d];g!==void 0&&(_.normalized=g)}p(f)},a,l,gi,h)})})}},Bg=class{constructor(){this.name=_t.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},zg=class{constructor(){this.name=_t.KHR_MESH_QUANTIZATION}},uf=class extends Hr{constructor(e,t,i,r){super(e,t,i,r)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=i[s+o];return t}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=r-t,p=(i-t)/u,h=p*p,f=h*p,d=e*l,_=d-l,g=-2*f+3*h,x=f-h,T=1-g,v=x-h+p;for(let M=0;M!==a;M++){let A=o[_+M+a],b=o[_+M+c]*u,m=o[d+M+a],S=o[d+M]*u;s[M]=T*A+v*b+g*m+x*S}return s}},rF=new At,Gg=class extends uf{interpolate_(e,t,i,r){let s=super.interpolate_(e,t,i,r);return rF.fromArray(s).normalize().toArray(s),s}},ji={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Xa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},_w={9728:Yt,9729:kn,9984:za,9985:oh,9986:yl,9987:Xr},vw={33071:mi,33648:Ta,10497:lr},gg={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Vg={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Qs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},sF={CUBICSPLINE:void 0,LINEAR:_o,STEP:yo},xg={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function oF(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new ys({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Wr})),n.DefaultMaterial}function ko(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Qr(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function aF(n,e,t){let i=!1,r=!1,s=!1;for(let l=0,u=e.length;l<u;l++){let p=e[l];if(p.POSITION!==void 0&&(i=!0),p.NORMAL!==void 0&&(r=!0),p.COLOR_0!==void 0&&(s=!0),i&&r&&s)break}if(!i&&!r&&!s)return Promise.resolve(n);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let p=e[l];if(i){let h=p.POSITION!==void 0?t.getDependency("accessor",p.POSITION):n.attributes.position;o.push(h)}if(r){let h=p.NORMAL!==void 0?t.getDependency("accessor",p.NORMAL):n.attributes.normal;a.push(h)}if(s){let h=p.COLOR_0!==void 0?t.getDependency("accessor",p.COLOR_0):n.attributes.color;c.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],p=l[1],h=l[2];return i&&(n.morphAttributes.position=u),r&&(n.morphAttributes.normal=p),s&&(n.morphAttributes.color=h),n.morphTargetsRelative=!0,n})}function cF(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function lF(n){let e,t=n.extensions&&n.extensions[_t.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+yg(t.attributes):e=n.indices+":"+yg(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,r=n.targets.length;i<r;i++)e+=":"+yg(n.targets[i]);return e}function yg(n){let e="",t=Object.keys(n).sort();for(let i=0,r=t.length;i<r;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Hg(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function uF(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var pF=new Ce,$g=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new iF,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let i=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);r=i&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||s&&o<98?(this.textureLoader=new wo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new fl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new wi(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:i,userData:{}};return ko(s,a,r),Qr(a,r),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let r=i.clone(),s=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())s(u,a.children[l])};return s(i,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let r=e(t[i]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&i.push(s)}return i}getDependency(e,t){let i=e+":"+t,r=this.cache.get(i);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(i,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[_t.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){i.load(dr.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let r=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+r)})}loadAccessor(e){let t=this,i=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=gg[r.type],a=Xa[r.componentType],c=r.normalized===!0,l=new a(r.count*o);return Promise.resolve(new Wt(l,o,c))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],c=gg[r.type],l=Xa[r.componentType],u=l.BYTES_PER_ELEMENT,p=u*c,h=r.byteOffset||0,f=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,d=r.normalized===!0,_,g;if(f&&f!==p){let x=Math.floor(h/f),T="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+x+":"+r.count,v=t.cache.get(T);v||(_=new l(a,x*f,r.count*f/u),v=new Pa(_,f/u),t.cache.add(T,v)),g=new La(v,c,h%f/u,d)}else a===null?_=new l(r.count*c):_=new l(a,h,r.count*c),g=new Wt(_,c,d);if(r.sparse!==void 0){let x=gg.SCALAR,T=Xa[r.sparse.indices.componentType],v=r.sparse.indices.byteOffset||0,M=r.sparse.values.byteOffset||0,A=new T(o[1],v,r.sparse.count*x),b=new l(o[2],M,r.sparse.count*c);a!==null&&(g=new Wt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let m=0,S=A.length;m<S;m++){let P=A[m];if(g.setX(P,b[m*c]),c>=2&&g.setY(P,b[m*c+1]),c>=3&&g.setZ(P,b[m*c+2]),c>=4&&g.setW(P,b[m*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=d}return g})}loadTexture(e){let t=this.json,i=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let c=i.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,i){let r=this,s=this.json,o=s.textures[e],a=s.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let h=(s.samplers||{})[o.sampler]||{};return u.magFilter=_w[h.magFilter]||kn,u.minFilter=_w[h.minFilter]||Xr,u.wrapS=vw[h.wrapS]||lr,u.wrapT=vw[h.wrapT]||lr,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Yt&&u.minFilter!==kn,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=r.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=i.getDependency("bufferView",o.bufferView).then(function(h){return new Promise(function(f,d){t.parse(h,f,d)})});else{if(o.bufferView!==void 0)c=i.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let _=f;t.isImageBitmapLoader===!0&&(_=function(g){let x=new Ln(g);x.needsUpdate=!0,f(x)}),t.load(dr.resolveURL(h,s.path),_,void 0,d)})})}let p=u.then(function(h){return l===!0&&a.revokeObjectURL(c),Qr(h,o),h.userData.mimeType=o.mimeType||uF(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=p,p}assignTexture(e,t,i,r){let s=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),s.extensions[_t.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[_t.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=s.associations.get(o);o=s.extensions[_t.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new pr,Bn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(a,c)),i=c}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new xi,Bn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(a,c)),i=c}if(r||s||o){let a="ClonedMaterial:"+i.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=i.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return ys}loadMaterial(e){let t=this,i=this.json,r=this.extensions,s=i.materials[e],o,a={},c=s.extensions||{},l=[];if(c[_t.KHR_MATERIALS_UNLIT]){let p=r[_t.KHR_MATERIALS_UNLIT];o=p.getMaterialType(),l.push(p.extendParams(a,s,t))}else{let p=s.pbrMetallicRoughness||{};if(a.color=new Ie(1,1,1),a.opacity=1,Array.isArray(p.baseColorFactor)){let h=p.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],gi),a.opacity=h[3]}p.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",p.baseColorTexture,gt)),a.metalness=p.metallicFactor!==void 0?p.metallicFactor:1,a.roughness=p.roughnessFactor!==void 0?p.roughnessFactor:1,p.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",p.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",p.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Ai);let u=s.alphaMode||xg.OPAQUE;if(u===xg.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===xg.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Bi&&(l.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Ne(1,1),s.normalTexture.scale!==void 0)){let p=s.normalTexture.scale;a.normalScale.set(p,p)}if(s.occlusionTexture!==void 0&&o!==Bi&&(l.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Bi){let p=s.emissiveFactor;a.emissive=new Ie().setRGB(p[0],p[1],p[2],gi)}return s.emissiveTexture!==void 0&&o!==Bi&&l.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,gt)),Promise.all(l).then(function(){let p=new o(a);return s.name&&(p.name=s.name),Qr(p,s),t.associations.set(p,{materials:e}),s.extensions&&ko(r,p,s),p})}createUniqueName(e){let t=Nt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let i=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,i),t+"_"+i}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,i=this.extensions,r=this.primitiveCache;function s(a){return i[_t.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Mw(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=lF(l),p=r[u];if(p)o.push(p.promise);else{let h;l.extensions&&l.extensions[_t.KHR_DRACO_MESH_COMPRESSION]?h=s(l):h=Mw(new Pt,l,t),l.mode===ji.TRIANGLE_STRIP?h=h.then(f=>mg(f,El)):l.mode===ji.TRIANGLE_FAN&&(h=h.then(f=>mg(f,Va))),r[u]={primitive:l,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,r=this.extensions,s=i.meshes[e],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?oF(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],p=[];for(let f=0,d=u.length;f<d;f++){let _=u[f],g=o[f],x,T=l[f];if(g.mode===ji.TRIANGLES||g.mode===ji.TRIANGLE_STRIP||g.mode===ji.TRIANGLE_FAN||g.mode===void 0){let v=s.isSkinnedMesh===!0,M=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");v&&M===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=v&&M?new Mo(_,T):new pe(_,T),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(g.mode===ji.LINES)x=new ds(_,T);else if(g.mode===ji.LINE_STRIP)x=new Yn(_,T);else if(g.mode===ji.LINE_LOOP)x=new Jc(_,T);else if(g.mode===ji.POINTS)x=new ms(_,T);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(x.geometry.morphAttributes).length>0&&cF(x,s),x.name=t.createUniqueName(s.name||"mesh_"+e),Qr(x,s),g.extensions&&ko(r,x,g),t.assignFinalMaterial(x),p.push(x)}for(let f=0,d=p.length;f<d;f++)t.associations.set(p[f],{meshes:e,primitives:f});if(p.length===1)return s.extensions&&ko(r,p[0],s),p[0];let h=new Kn;s.extensions&&ko(r,h,s),t.associations.set(h,{meshes:e});for(let f=0,d=p.length;f<d;f++)h.add(p[f]);return h})}loadCamera(e){let t,i=this.json.cameras[e],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new Tn(_n.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new Io(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Qr(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let r=0,s=t.joints.length;r<s;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){let s=r.pop(),o=r,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let p=o[l];if(p){a.push(p);let h=new Ce;s!==null&&h.fromArray(s.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new bo(a,c)})}loadAnimation(e){let t=this.json,i=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let p=0,h=r.channels.length;p<h;p++){let f=r.channels[p],d=r.samplers[f.sampler],_=f.target,g=_.node,x=r.parameters!==void 0?r.parameters[d.input]:d.input,T=r.parameters!==void 0?r.parameters[d.output]:d.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",x)),c.push(this.getDependency("accessor",T)),l.push(d),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(p){let h=p[0],f=p[1],d=p[2],_=p[3],g=p[4],x=[];for(let v=0,M=h.length;v<M;v++){let A=h[v],b=f[v],m=d[v],S=_[v],P=g[v];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let C=i._createAnimationTracks(A,b,m,S,P);if(C)for(let D=0;D<C.length;D++)x.push(C[D])}let T=new Eo(s,void 0,x);return Qr(T,r),T})}createNodeMesh(e){let t=this.json,i=this,r=t.nodes[e];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(s){let o=i._getNodeRef(i.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=r.weights.length;c<l;c++)a.morphTargetInfluences[c]=r.weights[c]}),o})}loadNode(e){let t=this.json,i=this,r=t.nodes[e],s=i._loadNodeShallow(e),o=[],a=r.children||[];for(let l=0,u=a.length;l<u;l++)o.push(i.getDependency("node",a[l]));let c=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){let u=l[0],p=l[1],h=l[2];h!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(h,pF)});for(let f=0,d=p.length;f<d;f++)u.add(p[f]);if(u.userData.pivot!==void 0&&p.length>0){let f=u.userData.pivot,d=p[0];u.pivot=new O().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],d.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],c=r._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(l){return r._getNodeRef(r.cameraCache,s.camera,l)})),r._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(s.isBone===!0?u=new hs:l.length>1?u=new Kn:l.length===1?u=l[0]:u=new Ut,u!==l[0])for(let p=0,h=l.length;p<h;p++)u.add(l[p]);if(s.name&&(u.userData.name=s.name,u.name=o),Qr(u,s),s.extensions&&ko(i,u,s),s.matrix!==void 0){let p=new Ce;p.fromArray(s.matrix),u.applyMatrix4(p)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){let p=r.associations.get(u);r.associations.set(u,{...p})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],r=this,s=new Kn;i.name&&(s.name=r.createUniqueName(i.name)),Qr(s,i),i.extensions&&ko(t,s,i);let o=i.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(r.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,p=c.length;u<p;u++){let h=c[u];h.parent!==null?s.add(gw(h)):s.add(h)}let l=u=>{let p=new Map;for(let[h,f]of r.associations)(h instanceof Bn||h instanceof Ln)&&p.set(h,f);return u.traverse(h=>{let f=r.associations.get(h);f!=null&&p.set(h,f)}),p};return r.associations=l(s),s})}_createAnimationTracks(e,t,i,r,s){let o=[],a=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}Qs[s.path]===Qs.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let u;switch(Qs[s.path]){case Qs.weights:u=hr;break;case Qs.rotation:u=fr;break;case Qs.translation:case Qs.scale:u=$r;break;default:i.itemSize===1?u=hr:u=$r;break}let p=r.interpolation!==void 0?sF[r.interpolation]:_o,h=this._getArrayFromAccessor(i);for(let f=0,d=c.length;f<d;f++){let _=new u(c[f]+"."+Qs[s.path],t.array,h,p);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Hg(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*i;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let r=this instanceof fr?Gg:uf;return new r(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function hF(n,e,t){let i=e.attributes,r=new ai;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(r.set(new O(c[0],c[1],c[2]),new O(l[0],l[1],l[2])),a.normalized){let u=Hg(Xa[a.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new O,c=new O;for(let l=0,u=s.length;l<u;l++){let p=s[l];if(p.POSITION!==void 0){let h=t.json.accessors[p.POSITION],f=h.min,d=h.max;if(f!==void 0&&d!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(d[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(d[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(d[2]))),h.normalized){let _=Hg(Xa[h.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}n.boundingBox=r;let o=new Ti;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,n.boundingSphere=o}function Mw(n,e,t){let i=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(c){n.setAttribute(a,c)})}for(let o in i){let a=Vg[o]||o.toLowerCase();a in n.attributes||r.push(s(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});r.push(o)}return nt.workingColorSpace!==gi&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${nt.workingColorSpace}" not supported.`),Qr(n,e),hF(n,e,t),Promise.all(r).then(function(){return e.targets!==void 0?aF(n,e.targets,t):n})}var fF=/^[og]\s*(.+)?/,dF=/^mtllib /,mF=/^usemtl /,gF=/^usemap /,pf=/\s+/,Sw=new O,Wg=new O,Tw=new O,Ew=new O,Ki=new O,hf=new Ie;function xF(){let n={objects:[],object:{},vertices:[],normals:[],colors:[],uvs:[],materials:{},materialLibraries:[],startObject:function(e,t){if(this.object&&this.object.fromDeclaration===!1){this.object.name=e,this.object.fromDeclaration=t!==!1;return}let i=this.object&&typeof this.object.currentMaterial=="function"?this.object.currentMaterial():void 0;if(this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0),this.object={name:e||"",fromDeclaration:t!==!1,geometry:{vertices:[],normals:[],colors:[],uvs:[],hasUVIndices:!1},materials:[],smooth:!0,startMaterial:function(r,s){let o=this._finalize(!1);o&&(o.inherited||o.groupCount<=0)&&this.materials.splice(o.index,1);let a={index:this.materials.length,name:r||"",mtllib:Array.isArray(s)&&s.length>0?s[s.length-1]:"",smooth:o!==void 0?o.smooth:this.smooth,groupStart:o!==void 0?o.groupEnd:0,groupEnd:-1,groupCount:-1,inherited:!1,clone:function(c){let l={index:typeof c=="number"?c:this.index,name:this.name,mtllib:this.mtllib,smooth:this.smooth,groupStart:0,groupEnd:-1,groupCount:-1,inherited:!1};return l.clone=this.clone.bind(l),l}};return this.materials.push(a),a},currentMaterial:function(){if(this.materials.length>0)return this.materials[this.materials.length-1]},_finalize:function(r){let s=this.currentMaterial();if(s&&s.groupEnd===-1&&(s.groupEnd=this.geometry.vertices.length/3,s.groupCount=s.groupEnd-s.groupStart,s.inherited=!1),r&&this.materials.length>1)for(let o=this.materials.length-1;o>=0;o--)this.materials[o].groupCount<=0&&this.materials.splice(o,1);return r&&this.materials.length===0&&this.materials.push({name:"",smooth:this.smooth}),s}},i&&i.name&&typeof i.clone=="function"){let r=i.clone(0);r.inherited=!0,this.object.materials.push(r)}this.objects.push(this.object)},finalize:function(){this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0)},parseVertexIndex:function(e,t){let i=parseInt(e,10);return(i>=0?i-1:i+t/3)*3},parseNormalIndex:function(e,t){let i=parseInt(e,10);return(i>=0?i-1:i+t/3)*3},parseUVIndex:function(e,t){let i=parseInt(e,10);return(i>=0?i-1:i+t/2)*2},addVertex:function(e,t,i){let r=this.vertices,s=this.object.geometry.vertices;s.push(r[e+0],r[e+1],r[e+2]),s.push(r[t+0],r[t+1],r[t+2]),s.push(r[i+0],r[i+1],r[i+2])},addVertexPoint:function(e){let t=this.vertices;this.object.geometry.vertices.push(t[e+0],t[e+1],t[e+2])},addVertexLine:function(e){let t=this.vertices;this.object.geometry.vertices.push(t[e+0],t[e+1],t[e+2])},addNormal:function(e,t,i){let r=this.normals,s=this.object.geometry.normals;s.push(r[e+0],r[e+1],r[e+2]),s.push(r[t+0],r[t+1],r[t+2]),s.push(r[i+0],r[i+1],r[i+2])},addFaceNormal:function(e,t,i){let r=this.vertices,s=this.object.geometry.normals;Sw.fromArray(r,e),Wg.fromArray(r,t),Tw.fromArray(r,i),Ki.subVectors(Tw,Wg),Ew.subVectors(Sw,Wg),Ki.cross(Ew),Ki.normalize(),s.push(Ki.x,Ki.y,Ki.z),s.push(Ki.x,Ki.y,Ki.z),s.push(Ki.x,Ki.y,Ki.z)},addColor:function(e,t,i){let r=this.colors,s=this.object.geometry.colors;r[e]!==void 0&&s.push(r[e+0],r[e+1],r[e+2]),r[t]!==void 0&&s.push(r[t+0],r[t+1],r[t+2]),r[i]!==void 0&&s.push(r[i+0],r[i+1],r[i+2])},addUV:function(e,t,i){let r=this.uvs,s=this.object.geometry.uvs;s.push(r[e+0],r[e+1]),s.push(r[t+0],r[t+1]),s.push(r[i+0],r[i+1])},addDefaultUV:function(){let e=this.object.geometry.uvs;e.push(0,0),e.push(0,0),e.push(0,0)},addUVLine:function(e){let t=this.uvs;this.object.geometry.uvs.push(t[e+0],t[e+1])},addFace:function(e,t,i,r,s,o,a,c,l){let u=this.vertices.length,p=this.parseVertexIndex(e,u),h=this.parseVertexIndex(t,u),f=this.parseVertexIndex(i,u);if(this.addVertex(p,h,f),this.addColor(p,h,f),a!==void 0&&a!==""){let d=this.normals.length;p=this.parseNormalIndex(a,d),h=this.parseNormalIndex(c,d),f=this.parseNormalIndex(l,d),this.addNormal(p,h,f)}else this.addFaceNormal(p,h,f);if(r!==void 0&&r!==""){let d=this.uvs.length;p=this.parseUVIndex(r,d),h=this.parseUVIndex(s,d),f=this.parseUVIndex(o,d),this.addUV(p,h,f),this.object.geometry.hasUVIndices=!0}else this.addDefaultUV()},addPointGeometry:function(e){this.object.geometry.type="Points";let t=this.vertices.length;for(let i=0,r=e.length;i<r;i++){let s=this.parseVertexIndex(e[i],t);this.addVertexPoint(s),this.addColor(s)}},addLineGeometry:function(e,t){this.object.geometry.type="Line";let i=this.vertices.length,r=this.uvs.length;for(let s=0,o=e.length-1;s<o;s++)this.addVertexLine(this.parseVertexIndex(e[s],i)),this.addVertexLine(this.parseVertexIndex(e[s+1],i));for(let s=0,o=t.length-1;s<o;s++)this.addUVLine(this.parseUVIndex(t[s],r)),this.addUVLine(this.parseUVIndex(t[s+1],r))}};return n.startObject("",!1),n}var ff=class extends Dn{constructor(e){super(e),this.materials=null}load(e,t,i,r){let s=this,o=new wi(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(s.parse(a))}catch(c){r?r(c):console.error(c),s.manager.itemError(e)}},i,r)}setMaterials(e){return this.materials=e,this}parse(e){let t=new xF;e.indexOf(`\r
`)!==-1&&(e=e.replace(/\r\n/g,`
`)),e.indexOf(`\\
`)!==-1&&(e=e.replace(/\\\n/g,""));let i=e.split(`
`),r=[];for(let a=0,c=i.length;a<c;a++){let l=i[a].trimStart();if(l.length===0)continue;let u=l.charAt(0);if(u!=="#")if(u==="v"){let p=l.split(pf);switch(p[0]){case"v":t.vertices.push(parseFloat(p[1]),parseFloat(p[2]),parseFloat(p[3])),p.length>=7?(hf.setRGB(parseFloat(p[4]),parseFloat(p[5]),parseFloat(p[6]),gt),t.colors.push(hf.r,hf.g,hf.b)):t.colors.push(void 0,void 0,void 0);break;case"vn":t.normals.push(parseFloat(p[1]),parseFloat(p[2]),parseFloat(p[3]));break;case"vt":t.uvs.push(parseFloat(p[1]),parseFloat(p[2]));break}}else if(u==="f"){let h=l.slice(1).trim().split(pf),f=[];for(let _=0,g=h.length;_<g;_++){let x=h[_];if(x.length>0){let T=x.split("/");f.push(T)}}let d=f[0];for(let _=1,g=f.length-1;_<g;_++){let x=f[_],T=f[_+1];t.addFace(d[0],x[0],T[0],d[1],x[1],T[1],d[2],x[2],T[2])}}else if(u==="l"){let p=l.substring(1).trim().split(pf),h=[],f=[];if(l.indexOf("/")===-1)h=p;else for(let d=0,_=p.length;d<_;d++){let g=p[d].split("/");g[0]!==""&&h.push(g[0]),g[1]!==""&&f.push(g[1])}t.addLineGeometry(h,f)}else if(u==="p"){let h=l.slice(1).trim().split(pf);t.addPointGeometry(h)}else if((r=fF.exec(l))!==null){let p=(" "+r[0].slice(1).trim()).slice(1);t.startObject(p)}else if(mF.test(l))t.object.startMaterial(l.substring(7).trim(),t.materialLibraries);else if(dF.test(l))t.materialLibraries.push(l.substring(7).trim());else if(gF.test(l))console.warn('THREE.OBJLoader: Rendering identifier "usemap" not supported. Textures must be defined in MTL files.');else if(u==="s"){if(r=l.split(" "),r.length>1){let h=r[1].trim().toLowerCase();t.object.smooth=h!=="0"&&h!=="off"}else t.object.smooth=!0;let p=t.object.currentMaterial();p&&(p.smooth=t.object.smooth)}else{if(l==="\0")continue;console.warn('THREE.OBJLoader: Unexpected line: "'+l+'"')}}t.finalize();let s=new Kn;if(s.materialLibraries=[].concat(t.materialLibraries),!(t.objects.length===1&&t.objects[0].geometry.vertices.length===0)===!0)for(let a=0,c=t.objects.length;a<c;a++){let l=t.objects[a],u=l.geometry,p=l.materials,h=u.type==="Line",f=u.type==="Points",d=!1;if(u.vertices.length===0)continue;let _=new Pt;_.setAttribute("position",new Ke(u.vertices,3)),u.normals.length>0&&_.setAttribute("normal",new Ke(u.normals,3)),u.colors.length>0&&(d=!0,_.setAttribute("color",new Ke(u.colors,3))),u.hasUVIndices===!0&&_.setAttribute("uv",new Ke(u.uvs,2));let g=[];for(let T=0,v=p.length;T<v;T++){let M=p[T],A=M.name+"_"+M.smooth+"_"+d,b=t.materials[A];if(this.materials!==null){if(b=this.materials.create(M.name),h&&b&&!(b instanceof xi)){let m=new xi;Bn.prototype.copy.call(m,b),m.color.copy(b.color),b=m}else if(f&&b&&!(b instanceof pr)){let m=new pr({size:10,sizeAttenuation:!1});Bn.prototype.copy.call(m,b),m.color.copy(b.color),m.map=b.map,b=m}}b===void 0&&(h?b=new xi:f?b=new pr({size:1,sizeAttenuation:!1}):b=new Vr,b.name=M.name,b.flatShading=!M.smooth,b.vertexColors=d,t.materials[A]=b),g.push(b)}let x;if(g.length>1){for(let T=0,v=p.length;T<v;T++){let M=p[T];_.addGroup(M.groupStart,M.groupCount,T)}h?x=new ds(_,g):f?x=new ms(_,g):x=new pe(_,g)}else h?x=new ds(_,g[0]):f?x=new ms(_,g[0]):x=new pe(_,g[0]);x.name=l.name,s.add(x)}else if(t.vertices.length>0){let a=new pr({size:1,sizeAttenuation:!1}),c=new Pt;c.setAttribute("position",new Ke(t.vertices,3)),t.colors.length>0&&t.colors[0]!==void 0&&(c.setAttribute("color",new Ke(t.colors,3)),a.vertexColors=!0);let l=new ms(c,a);s.add(l)}return s}};var df=class extends Dn{constructor(e){super(e)}load(e,t,i,r){let s=this,o=new wi(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(s.parse(a))}catch(c){r?r(c):console.error(c),s.manager.itemError(e)}},i,r)}parse(e){function t(l){let u=new DataView(l),p=32/8*3+32/8*3*3+16/8,h=u.getUint32(80,!0);if(80+32/8+h*p===u.byteLength)return!0;let d=[115,111,108,105,100];for(let _=0;_<5;_++)if(i(d,u,_))return!1;return!0}function i(l,u,p){for(let h=0,f=l.length;h<f;h++)if(l[h]!==u.getUint8(p+h))return!1;return!0}function r(l){let u=new DataView(l),p=u.getUint32(80,!0),h,f,d,_=!1,g,x,T,v,M;for(let D=0;D<=70;D++)u.getUint32(D,!1)==1129270351&&u.getUint8(D+4)==82&&u.getUint8(D+5)==61&&(_=!0,g=new Float32Array(p*3*3),x=u.getUint8(D+6)/255,T=u.getUint8(D+7)/255,v=u.getUint8(D+8)/255,M=u.getUint8(D+9)/255);let A=84,b=50,m=new Pt,S=new Float32Array(p*3*3),P=new Float32Array(p*3*3),C=new Ie;for(let D=0;D<p;D++){let U=A+D*b,N=u.getFloat32(U,!0),k=u.getFloat32(U+4,!0),V=u.getFloat32(U+8,!0);if(_){let X=u.getUint16(U+48,!0);(X&32768)===0?(h=(X&31)/31,f=(X>>5&31)/31,d=(X>>10&31)/31):(h=x,f=T,d=v)}for(let X=1;X<=3;X++){let H=U+X*12,J=D*3*3+(X-1)*3;S[J]=u.getFloat32(H,!0),S[J+1]=u.getFloat32(H+4,!0),S[J+2]=u.getFloat32(H+8,!0),P[J]=N,P[J+1]=k,P[J+2]=V,_&&(C.setRGB(h,f,d,gt),g[J]=C.r,g[J+1]=C.g,g[J+2]=C.b)}}return m.setAttribute("position",new Wt(S,3)),m.setAttribute("normal",new Wt(P,3)),_&&(m.setAttribute("color",new Wt(g,3)),m.hasColors=!0,m.alpha=M),m}function s(l){let u=new Pt,p=/solid([\s\S]*?)endsolid/g,h=/facet([\s\S]*?)endfacet/g,f=/solid\s(.+)/,d=0,_=/[\s]+([+-]?(?:\d*)(?:\.\d*)?(?:[eE][+-]?\d+)?)/.source,g=new RegExp("vertex"+_+_+_,"g"),x=new RegExp("normal"+_+_+_,"g"),T=[],v=[],M=[],A=new O,b,m=0,S=0,P=0;for(;(b=p.exec(l))!==null;){S=P;let C=b[0],D=(b=f.exec(C))!==null?b[1]:"";for(M.push(D);(b=h.exec(C))!==null;){let k=0,V=0,X=b[0];for(;(b=x.exec(X))!==null;)A.x=parseFloat(b[1]),A.y=parseFloat(b[2]),A.z=parseFloat(b[3]),V++;for(;(b=g.exec(X))!==null;)T.push(parseFloat(b[1]),parseFloat(b[2]),parseFloat(b[3])),v.push(A.x,A.y,A.z),k++,P++;V!==1&&console.error("THREE.STLLoader: Something isn't right with the normal of face number "+d),k!==3&&console.error("THREE.STLLoader: Something isn't right with the vertices of face number "+d),d++}let U=S,N=P-S;u.userData.groupNames=M,u.addGroup(U,N,m),m++}return u.setAttribute("position",new Ke(T,3)),u.setAttribute("normal",new Ke(v,3)),u}function o(l){return typeof l!="string"?new TextDecoder().decode(l):l}function a(l){if(typeof l=="string"){let u=new Uint8Array(l.length);for(let p=0;p<l.length;p++)u[p]=l.charCodeAt(p)&255;return u.buffer||u}else return l}let c=a(e);return t(c)?r(c):s(o(e))}};var Ci=new Ie,mf=class extends Dn{constructor(e){super(e),this.propertyNameMapping={},this.customPropertyMapping={}}load(e,t,i,r){let s=this,o=new wi(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(s.parse(a))}catch(c){r?r(c):console.error(c),s.manager.itemError(e)}},i,r)}setPropertyNameMapping(e){this.propertyNameMapping=e}setCustomPropertyNameMapping(e){this.customPropertyMapping=e}parse(e){function t(v,M=0){let A=/^ply([\s\S]*)end_header(\r\n|\r|\n)/,b="",m=A.exec(v);m!==null&&(b=m[1]);let S={comments:[],elements:[],headerLength:M,objInfo:""},P=b.split(/\r\n|\r|\n/),C;function D(U,N){let k={type:U[0]};return k.type==="list"?(k.name=U[3],k.countType=U[1],k.itemType=U[2]):k.name=U[1],k.name in N&&(k.name=N[k.name]),k}for(let U=0;U<P.length;U++){let N=P[U];if(N=N.trim(),N==="")continue;let k=N.split(/\s+/),V=k.shift();switch(N=k.join(" "),V){case"format":S.format=k[0],S.version=k[1];break;case"comment":S.comments.push(N);break;case"element":C!==void 0&&S.elements.push(C),C={},C.name=k[0],C.count=parseInt(k[1]),C.properties=[];break;case"property":C.properties.push(D(k,T.propertyNameMapping));break;case"obj_info":S.objInfo=N;break;default:console.log("unhandled",V,k)}}return C!==void 0&&S.elements.push(C),S}function i(v,M){switch(M){case"char":case"uchar":case"short":case"ushort":case"int":case"uint":case"int8":case"uint8":case"int16":case"uint16":case"int32":case"uint32":return parseInt(v);case"float":case"double":case"float32":case"float64":return parseFloat(v)}}function r(v,M){let A={};for(let b=0;b<v.length;b++){if(M.empty())return null;if(v[b].type==="list"){let m=[],S=i(M.next(),v[b].countType);for(let P=0;P<S;P++){if(M.empty())return null;m.push(i(M.next(),v[b].itemType))}A[v[b].name]=m}else A[v[b].name]=i(M.next(),v[b].type)}return A}function s(){let v={indices:[],vertices:[],normals:[],uvs:[],faceVertexUvs:[],colors:[],faceVertexColors:[],descriptors:{}};for(let M of Object.keys(T.customPropertyMapping))v[M]=[];return v}function o(v){switch(v){case"int8":case"char":return Xc;case"uint8":case"uchar":return jc;case"int16":case"short":return Kc;case"uint16":case"ushort":return Br;case"int32":case"int":return Yc;case"uint32":case"uint":return Hs;case"float32":case"float":return Ke;case"float64":case"double":return qg}}function a(v){switch(v){case"uchar":case"uint8":return 1/255;case"ushort":case"uint16":return 1/65535;case"float":case"float32":case"double":case"float64":return 1;default:return 1/255}}function c(v){return v==="float"||v==="float32"||v==="double"||v==="float64"}function l(v){function M(J){for(let q of J){let ne=v.find(ce=>ce.name===q);if(ne)return ne}return null}let A=M(["x","px","posx"]),b=M(["y","py","posy"]),m=M(["z","pz","posz"]),S=M(["nx","normalx"]),P=M(["ny","normaly"]),C=M(["nz","normalz"]),D=M(["s","u","texture_u","tx"]),U=M(["t","v","texture_v","ty"]),N=M(["red","diffuse_red","r","diffuse_r"]),k=M(["green","diffuse_green","g","diffuse_g"]),V=M(["blue","diffuse_blue","b","diffuse_b"]),X=M(["texcoord"]),H={};for(let J of Object.keys(T.customPropertyMapping)){let ne=T.customPropertyMapping[J].map(ze=>v.find(Y=>Y.name===ze)),ce=ne.filter(ze=>ze).map(ze=>ze.type),Me=ce.length>0&&ce.every(ze=>ze===ce[0]);H[J]={type:Me?ce[0]:"float32",usage:ne.every(ze=>ze!==void 0)}}return{position:{names:[A?A.name:"x",b?b.name:"y",m?m.name:"z"],type:A?A.type:"float32",usage:!!(A&&b&&m)},normal:{names:[S?S.name:"nx",P?P.name:"ny",C?C.name:"nz"],type:S?S.type:"float32",usage:!!(S&&P&&C)},uv:{names:[D?D.name:"s",U?U.name:"t"],type:D?D.type:"float32",usage:!!(D&&U)},texcoord:{type:X?X.itemType:"float32",usage:!!X},color:{names:[N?N.name:"red",k?k.name:"green",V?V.name:"blue"],type:N?N.type:"uchar",usage:!!(N&&k&&V)},custom:H}}function u(v,M){let A=s(),b=/end_header\s+(\S[\s\S]*\S|\S)\s*$/,m,S;(S=b.exec(v))!==null?m=S[1].split(/\s+/):m=[];let P=new Xg(m);e:for(let C=0;C<M.elements.length;C++){let D=M.elements[C],U=l(D.properties);A.descriptors[D.name]=U;for(let N=0;N<D.count;N++){let k=r(D.properties,P);if(!k)break e;h(A,D.name,k,U)}}return p(A)}function p(v){let M=new Pt,A=v.descriptors.vertex;v.indices.length>0&&M.setIndex(v.indices);let b=o(A?A.position.type:"float32");if(M.setAttribute("position",new b(v.vertices,3)),v.normals.length>0){let m=o(A.normal.type);M.setAttribute("normal",new m(v.normals,3))}if(v.uvs.length>0){let m=o(A.uv.type);M.setAttribute("uv",new m(v.uvs,2))}if(v.colors.length>0){let m=A.color.type,S=!c(m),P=o(m);M.setAttribute("color",new P(v.colors,3,S))}for(let m of Object.keys(T.customPropertyMapping))if(v[m].length>0){let S=o(A.custom[m].type);M.setAttribute(m,new S(v[m],T.customPropertyMapping[m].length))}if(v.faceVertexUvs.length>0||v.faceVertexColors.length>0){if(M=M.toNonIndexed(),v.faceVertexUvs.length>0){let m=o(v.descriptors.face.texcoord.type);M.setAttribute("uv",new m(v.faceVertexUvs,2))}if(v.faceVertexColors.length>0){let m=v.descriptors.face.color.type,S=!c(m),P=o(m);M.setAttribute("color",new P(v.faceVertexColors,3,S))}}return M.computeBoundingSphere(),M}function h(v,M,A,b){if(M==="vertex"){let{position:m,normal:S,uv:P,color:C}=b;if(m.usage&&v.vertices.push(A[m.names[0]],A[m.names[1]],A[m.names[2]]),S.usage&&v.normals.push(A[S.names[0]],A[S.names[1]],A[S.names[2]]),P.usage&&v.uvs.push(A[P.names[0]],A[P.names[1]]),C.usage){let D=a(C.type),U=c(C.type);Ci.setRGB(A[C.names[0]]*D,A[C.names[1]]*D,A[C.names[2]]*D,gt);let N=1/D;v.colors.push(U?Ci.r:Math.round(Ci.r*N),U?Ci.g:Math.round(Ci.g*N),U?Ci.b:Math.round(Ci.b*N))}for(let D of Object.keys(T.customPropertyMapping))for(let U of T.customPropertyMapping[D])v[D].push(A[U])}else if(M==="face"){let m=A.vertex_indices||A.vertex_index,S=A.texcoord;m.length===3?(v.indices.push(m[0],m[1],m[2]),S&&S.length===6&&(v.faceVertexUvs.push(S[0],S[1]),v.faceVertexUvs.push(S[2],S[3]),v.faceVertexUvs.push(S[4],S[5]))):m.length===4&&(v.indices.push(m[0],m[1],m[2]),v.indices.push(m[0],m[2],m[3]),S&&S.length===8&&(v.faceVertexUvs.push(S[0],S[1]),v.faceVertexUvs.push(S[2],S[3]),v.faceVertexUvs.push(S[4],S[5]),v.faceVertexUvs.push(S[0],S[1]),v.faceVertexUvs.push(S[4],S[5]),v.faceVertexUvs.push(S[6],S[7])));let{color:P}=b;if(P.usage){let C=a(P.type),D=c(P.type);Ci.setRGB(A[P.names[0]]*C,A[P.names[1]]*C,A[P.names[2]]*C,gt);let U=1/C,N=D?Ci.r:Math.round(Ci.r*U),k=D?Ci.g:Math.round(Ci.g*U),V=D?Ci.b:Math.round(Ci.b*U);v.faceVertexColors.push(N,k,V),v.faceVertexColors.push(N,k,V),v.faceVertexColors.push(N,k,V),m.length===4&&(v.faceVertexColors.push(N,k,V),v.faceVertexColors.push(N,k,V),v.faceVertexColors.push(N,k,V))}}}function f(v,M){let A={},b=0;for(let m=0;m<M.length;m++){let S=M[m],P=S.valueReader;if(S.type==="list"){let C=[],D=S.countReader.read(v+b);b+=S.countReader.size;for(let U=0;U<D;U++)C.push(P.read(v+b)),b+=P.size;A[S.name]=C}else A[S.name]=P.read(v+b),b+=P.size}return[A,b]}function d(v,M,A){function b(m,S,P){switch(S){case"int8":case"char":return{read:C=>m.getInt8(C),size:1};case"uint8":case"uchar":return{read:C=>m.getUint8(C),size:1};case"int16":case"short":return{read:C=>m.getInt16(C,P),size:2};case"uint16":case"ushort":return{read:C=>m.getUint16(C,P),size:2};case"int32":case"int":return{read:C=>m.getInt32(C,P),size:4};case"uint32":case"uint":return{read:C=>m.getUint32(C,P),size:4};case"float32":case"float":return{read:C=>m.getFloat32(C,P),size:4};case"float64":case"double":return{read:C=>m.getFloat64(C,P),size:8}}}for(let m=0,S=v.length;m<S;m++){let P=v[m];P.type==="list"?(P.countReader=b(M,P.countType,A),P.valueReader=b(M,P.itemType,A)):P.valueReader=b(M,P.type,A)}}function _(v,M){let A=s(),b=M.format==="binary_little_endian",m=new DataView(v,M.headerLength),S,P=0;for(let C=0;C<M.elements.length;C++){let D=M.elements[C],U=D.properties,N=l(U);A.descriptors[D.name]=N,d(U,m,b);for(let k=0;k<D.count;k++){S=f(P,U),P+=S[1];let V=S[0];h(A,D.name,V,N)}}return p(A)}function g(v){let M=0,A=!0,b="",m=[],S=new TextDecoder().decode(v.subarray(0,5)),P=/^ply\r\n/.test(S);do{let C=String.fromCharCode(v[M++]);C!==`
`&&C!=="\r"?b+=C:(b==="end_header"&&(A=!1),b!==""&&(m.push(b),b=""))}while(A&&M<v.length);return P===!0&&M++,{headerText:m.join("\r")+"\r",headerLength:M}}let x,T=this;if(e instanceof ArrayBuffer){let v=new Uint8Array(e),{headerText:M,headerLength:A}=g(v),b=t(M,A);if(b.format==="ascii"){let m=new TextDecoder().decode(v);x=u(m,b)}else x=_(e,b)}else x=u(e,t(e));return x}},qg=class extends Wt{constructor(e,t,i){super(new Float64Array(e),t,i)}},Xg=class{constructor(e){this.arr=e,this.i=0}empty(){return this.i>=this.arr.length}next(){return this.arr[this.i++]}};var Yi=Uint8Array,ja=Uint16Array,yF=Int32Array,ww=new Yi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Aw=new Yi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),_F=new Yi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Iw=function(n,e){for(var t=new ja(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new yF(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},Rw=Iw(ww,2),Cw=Rw.b,vF=Rw.r;Cw[28]=258,vF[258]=28;var Pw=Iw(Aw,0),MF=Pw.b,E_e=Pw.r,Yg=new ja(32768);for(Bt=0;Bt<32768;++Bt)Ts=(Bt&43690)>>1|(Bt&21845)<<1,Ts=(Ts&52428)>>2|(Ts&13107)<<2,Ts=(Ts&61680)>>4|(Ts&3855)<<4,Yg[Bt]=((Ts&65280)>>8|(Ts&255)<<8)>>1;var Ts,Bt,Nl=(function(n,e,t){for(var i=n.length,r=0,s=new ja(e);r<i;++r)n[r]&&++s[n[r]-1];var o=new ja(e);for(r=1;r<e;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(t){a=new ja(1<<e);var c=15-e;for(r=0;r<i;++r)if(n[r])for(var l=r<<4|n[r],u=e-n[r],p=o[n[r]-1]++<<u,h=p|(1<<u)-1;p<=h;++p)a[Yg[p]>>c]=l}else for(a=new ja(i),r=0;r<i;++r)n[r]&&(a[r]=Yg[o[n[r]-1]++]>>15-n[r]);return a}),Fl=new Yi(288);for(Bt=0;Bt<144;++Bt)Fl[Bt]=8;var Bt;for(Bt=144;Bt<256;++Bt)Fl[Bt]=9;var Bt;for(Bt=256;Bt<280;++Bt)Fl[Bt]=7;var Bt;for(Bt=280;Bt<288;++Bt)Fl[Bt]=8;var Bt,Lw=new Yi(32);for(Bt=0;Bt<32;++Bt)Lw[Bt]=5;var Bt;var bF=Nl(Fl,9,1);var SF=Nl(Lw,5,1),jg=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},xr=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},Kg=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},TF=function(n){return(n+7)/8|0},EF=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Yi(n.subarray(e,t))};var wF=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],yr=function(n,e,t){var i=new Error(e||wF[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,yr),!t)throw i;return i},AF=function(n,e,t,i){var r=n.length,s=i?i.length:0,o=r*8,a=!t,c=e.i,l=a||c!=2,u=e.f||0,p=e.p||0,h=e.b||0,f=e.l,d=e.d,_=e.m,g=e.n;if(!r||u&&!f)return a?new Yi(0):t.subarray(0,e.b||0);a&&(t=new Yi(r*3));var x=function($e){var Ct=t.length;if($e>Ct){var zt=new Yi(Math.max(Ct*2,$e));zt.set(t),t=zt}};do{if(!f){u=xr(n,p,1);var T=xr(n,p+1,3);if(p+=3,T)if(T==1)f=bF,d=SF,_=9,g=5;else if(T==2){var b=xr(n,p,31)+257,m=xr(n,p+10,15)+4,S=b+xr(n,p+5,31)+1;p+=14;for(var P=new Yi(S),C=new Yi(19),D=0;D<m;++D)C[_F[D]]=xr(n,p+D*3,7);p+=m*3;for(var U=jg(C),N=(1<<U)-1,k=Nl(C,U,1),D=0;D<S;){var V=k[xr(n,p,N)];p+=V&15;var v=V>>4;if(v<16)P[D++]=v;else{var X=0,H=0;for(v==16?(H=3+xr(n,p,3),p+=2,X=P[D-1]):v==17?(H=3+xr(n,p,7),p+=3):v==18&&(H=11+xr(n,p,127),p+=7);H--;)P[D++]=X}}var J=P.subarray(0,b),q=P.subarray(b);_=jg(J),g=jg(q),f=Nl(J,_,1),d=Nl(q,g,1)}else yr(1);else{var v=TF(p)+4,M=n[v-4]|n[v-3]<<8,A=v+M;if(A>r){c&&yr(0);break}l&&x(h+M),t.set(n.subarray(v,Math.min(A,v+t.length-h)),h),e.b=h+=M,e.p=p=A*8,e.f=u;continue}if(p>o){c&&yr(0);break}}l&&x(h+131072);for(var ne=(1<<_)-1,ce=(1<<g)-1,Me=p;;Me=p){var X=f[Kg(n,p)&ne],ze=X>>4;if(p+=X&15,p>o){c&&yr(0);break}if(X||yr(2),ze<256)t[h++]=ze;else if(ze==256){Me=p,f=null;break}else{var Y=ze-254;if(ze>264){var D=ze-257,de=ww[D];Y=xr(n,p,(1<<de)-1)+Cw[D],p+=de}var Pe=d[Kg(n,p)&ce],He=Pe>>4;Pe||yr(3),p+=Pe&15;var q=MF[He];if(He>3){var de=Aw[He];q+=Kg(n,p)&(1<<de)-1,p+=de}if(p>o){c&&yr(0);break}l&&x(h+131072);var _e=h+Y;if(h<q){var Ye=s-q,en=Math.min(q,_e);for(Ye+h<0&&yr(3);h<en;++h)t[h]=i[Ye+h]}for(;h<_e;++h)t[h]=t[h-q]}}e.l=f,e.p=Me,e.b=h,e.f=u,f&&(u=1,e.m=_,e.d=d,e.n=g)}while(!u&&(l||h<t.length));return h!=t.length&&a?EF(t,0,h):t.subarray(0,h)};var IF=new Yi(0);var RF=function(n,e){return((n[0]&15)!=8||n[0]>>4>7||(n[0]<<8|n[1])%31)&&yr(6,"invalid zlib data"),(n[1]>>5&1)==+!e&&yr(6,"invalid zlib data: "+(n[1]&32?"need":"unexpected")+" dictionary"),(n[1]>>3&4)+2};function Dw(n,e){return AF(n.subarray(RF(n,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}var CF=typeof TextDecoder<"u"&&new TextDecoder,PF=0;try{CF.decode(IF,{stream:!0}),PF=1}catch{}function Ow(n,e,t){let i=t.length-n-1;if(e>=t[i])return i-1;if(e<=t[n])return n;let r=n,s=i,o=Math.floor((r+s)/2);for(;e<t[o]||e>=t[o+1];)e<t[o]?s=o:r=o,o=Math.floor((r+s)/2);return o}function LF(n,e,t,i){let r=[],s=[],o=[];r[0]=1;for(let a=1;a<=t;++a){s[a]=e-i[n+1-a],o[a]=i[n+a]-e;let c=0;for(let l=0;l<a;++l){let u=o[l+1],p=s[a-l],h=r[l]/(u+p);r[l]=c+u*h,c=p*h}r[a]=c}return r}function Nw(n,e,t,i){let r=Ow(n,i,e),s=LF(r,i,n,e),o=new ht(0,0,0,0);for(let a=0;a<=n;++a){let c=t[r-n+a],l=s[a],u=c.w*l;o.x+=c.x*u,o.y+=c.y*u,o.z+=c.z*u,o.w+=c.w*l}return o}function DF(n,e,t,i,r){let s=[];for(let p=0;p<=t;++p)s[p]=0;let o=[];for(let p=0;p<=i;++p)o[p]=s.slice(0);let a=[];for(let p=0;p<=t;++p)a[p]=s.slice(0);a[0][0]=1;let c=s.slice(0),l=s.slice(0);for(let p=1;p<=t;++p){c[p]=e-r[n+1-p],l[p]=r[n+p]-e;let h=0;for(let f=0;f<p;++f){let d=l[f+1],_=c[p-f];a[p][f]=d+_;let g=a[f][p-1]/a[p][f];a[f][p]=h+d*g,h=_*g}a[p][p]=h}for(let p=0;p<=t;++p)o[0][p]=a[p][t];for(let p=0;p<=t;++p){let h=0,f=1,d=[];for(let _=0;_<=t;++_)d[_]=s.slice(0);d[0][0]=1;for(let _=1;_<=i;++_){let g=0,x=p-_,T=t-_;p>=_&&(d[f][0]=d[h][0]/a[T+1][x],g=d[f][0]*a[x][T]);let v=x>=-1?1:-x,M=p-1<=T?_-1:t-p;for(let b=v;b<=M;++b)d[f][b]=(d[h][b]-d[h][b-1])/a[T+1][x+b],g+=d[f][b]*a[x+b][T];p<=T&&(d[f][_]=-d[h][_-1]/a[T+1][p],g+=d[f][_]*a[p][T]),o[_][p]=g;let A=h;h=f,f=A}}let u=t;for(let p=1;p<=i;++p){for(let h=0;h<=t;++h)o[p][h]*=u;u*=t-p}return o}function OF(n,e,t,i,r){let s=r<n?r:n,o=[],a=Ow(n,i,e),c=DF(a,i,n,s,e),l=[];for(let u=0;u<t.length;++u){let p=t[u].clone(),h=p.w;p.x*=h,p.y*=h,p.z*=h,l[u]=p}for(let u=0;u<=s;++u){let p=l[a-n].clone().multiplyScalar(c[u][0]);for(let h=1;h<=n;++h)p.add(l[a-n+h].clone().multiplyScalar(c[u][h]));o[u]=p}for(let u=s+1;u<=r;++u)o[u]=new ht(0,0,0,0);return o}function NF(n,e){let t=1;for(let r=2;r<=n;++r)t*=r;let i=1;for(let r=2;r<=e;++r)i*=r;for(let r=2;r<=n-e;++r)i*=r;return t/i}function FF(n){let e=n.length,t=[],i=[];for(let s=0;s<e;++s){let o=n[s];t[s]=new O(o.x,o.y,o.z),i[s]=o.w}let r=[];for(let s=0;s<e;++s){let o=t[s].clone();for(let a=1;a<=s;++a)o.sub(r[s-a].clone().multiplyScalar(NF(s,a)*i[a]));r[s]=o.divideScalar(i[0])}return r}function Fw(n,e,t,i,r){let s=OF(n,e,t,i,r);return FF(s)}var gf=class extends nl{constructor(e,t,i,r,s){super();let o=t?t.length-1:0,a=i?i.length:0;this.degree=e,this.knots=t,this.controlPoints=[],this.startKnot=r||0,this.endKnot=s||o;for(let c=0;c<a;++c){let l=i[c];this.controlPoints[c]=new ht(l.x,l.y,l.z,l.w)}}getPoint(e,t=new O){let i=t,r=this.knots[this.startKnot]+e*(this.knots[this.endKnot]-this.knots[this.startKnot]),s=Nw(this.degree,this.knots,this.controlPoints,r);return s.w!==1&&s.divideScalar(s.w),i.set(s.x,s.y,s.z)}getTangent(e,t=new O){let i=t,r=this.knots[0]+e*(this.knots[this.knots.length-1]-this.knots[0]),s=Fw(this.degree,this.knots,this.controlPoints,r,1);return i.copy(s[1]).normalize(),i}copy(e){return super.copy(e),this.degree=e.degree,this.knots=[...e.knots],this.controlPoints=e.controlPoints.map(t=>t.clone()),this.startKnot=e.startKnot,this.endKnot=e.endKnot,this}toJSON(){let e=super.toJSON();return e.degree=this.degree,e.knots=[...this.knots],e.controlPoints=this.controlPoints.map(t=>t.toArray()),e.startKnot=this.startKnot,e.endKnot=this.endKnot,e}fromJSON(e){return super.fromJSON(e),this.degree=e.degree,this.knots=[...e.knots],this.controlPoints=e.controlPoints.map(t=>new ht(t[0],t[1],t[2],t[3])),this.startKnot=e.startKnot,this.endKnot=e.endKnot,this}};var lt,wn,Hn,yf=class extends Dn{constructor(e){super(e),this.trimAnimationClips=!1}load(e,t,i,r){let s=this,o=s.path===""?dr.extractUrlBase(e):s.path,a=new wi(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(s.path),a.setResponseType("arraybuffer"),a.setRequestHeader(s.requestHeader),a.setWithCredentials(s.withCredentials),a.load(e,function(c){try{t(s.parse(c,o))}catch(l){r?r(l):console.error(l),s.manager.itemError(e)}},i,r)}parse(e,t){if(kF(e))lt=new rx().parse(e);else{let r=Bw(e);if(!BF(r))throw new Error("THREE.FBXLoader: Unknown format.");if(Uw(r)<7e3)throw new Error("THREE.FBXLoader: FBX version not supported, FileVersion: "+Uw(r));lt=new ix().parse(r)}let i=new wo(this.manager).setPath(this.resourcePath||t).setCrossOrigin(this.crossOrigin);return i.setPriority(this.priority),i.setCache(this.cache),new ex(i,this.manager,this.trimAnimationClips).parse(lt)}},ex=class{constructor(e,t,i){this.textureLoader=e,this.manager=t,this.trimAnimationClips=i}parse(){wn=this.parseConnections();let e=this.parseImages(),t=this.parseTextures(e),i=this.parseMaterials(t),r=this.parseDeformers(),s=new tx().parse(r);return this.parseScene(r,s,i),Hn}parseConnections(){let e=new Map;return"Connections"in lt&&lt.Connections.connections.forEach(function(i){let r=i[0],s=i[1],o=i[2];e.has(r)||e.set(r,{parents:[],children:[]});let a={ID:s,relationship:o};e.get(r).parents.push(a),e.has(s)||e.set(s,{parents:[],children:[]});let c={ID:r,relationship:o};e.get(s).children.push(c)}),e}parseImages(){let e={},t=new Map;if("Video"in lt.Objects){let i=lt.Objects.Video;for(let r in i){let s=i[r],o=parseInt(r);if(e[o]=s.RelativeFilename||s.Filename,"Content"in s){let a=s.Content instanceof ArrayBuffer&&s.Content.byteLength>0,c=typeof s.Content=="string"&&s.Content!=="";if(a||c){let l=this.parseImage(i[r]);t.set(s.RelativeFilename||s.Filename,l)}}}}for(let i in e){let r=e[i];t.has(r)?e[i]=t.get(r):e[i]=e[i].split("\\").pop()}return e}parseImage(e){let t=e.Content,i=e.RelativeFilename||e.Filename,r=i.slice(i.lastIndexOf(".")+1).toLowerCase(),s;switch(r){case"bmp":s="image/bmp";break;case"jpg":case"jpeg":s="image/jpeg";break;case"png":s="image/png";break;case"tif":s="image/tiff";break;case"tga":this.manager.getHandler(".tga")===null&&console.warn("FBXLoader: TGA loader not found, skipping ",i),s="image/tga";break;case"webp":s="image/webp";break;default:console.warn('FBXLoader: Image type "'+r+'" is not supported.');return}if(typeof t=="string")return"data:"+s+";base64,"+t;{let o=new Uint8Array(t);return URL.createObjectURL(new Blob([o],{type:s}))}}parseTextures(e){let t=new Map;if("Texture"in lt.Objects){let i=lt.Objects.Texture;for(let r in i){let s=this.parseTexture(i[r],e);t.set(parseInt(r),s)}}return t}parseTexture(e,t){let i=this.loadTexture(e,t);i.ID=e.id,i.name=e.attrName;let r=e.WrapModeU,s=e.WrapModeV,o=r!==void 0?r.value:0,a=s!==void 0?s.value:0;if(i.wrapS=o===0?lr:mi,i.wrapT=a===0?lr:mi,"Scaling"in e){let c=e.Scaling.value;i.repeat.x=c[0],i.repeat.y=c[1]}if("Translation"in e){let c=e.Translation.value;i.offset.x=c[0],i.offset.y=c[1]}return i}loadTexture(e,t){let i=e.FileName.split(".").pop().toLowerCase(),r=this.manager.getHandler(`.${i}`);r===null&&(r=this.textureLoader);let s=r.path;s||r.setPath(this.textureLoader.path);let o=wn.get(e.id).children,a;if(o!==void 0&&o.length>0&&t[o[0].ID]!==void 0&&(a=t[o[0].ID],(a.indexOf("blob:")===0||a.indexOf("data:")===0)&&r.setPath(void 0)),a===void 0)return console.warn("FBXLoader: Undefined filename, creating placeholder texture."),new Ln;let c=r.load(a);return r.setPath(s),c}parseMaterials(e){let t=new Map;if("Material"in lt.Objects){let i=lt.Objects.Material;for(let r in i){let s=this.parseMaterial(i[r],e);s!==null&&t.set(parseInt(r),s)}}return t}parseMaterial(e,t){let i=e.id,r=e.attrName,s=e.ShadingModel;if(typeof s=="object"&&(s=s.value),!wn.has(i))return null;let o=this.parseParameters(e,t,i),a;switch(s.toLowerCase()){case"phong":a=new Vr;break;case"lambert":a=new cl;break;default:console.warn('THREE.FBXLoader: unknown material type "%s". Defaulting to MeshPhongMaterial.',s),a=new Vr;break}return a.setValues(o),a.name=r,a}parseParameters(e,t,i){let r={};e.BumpFactor&&(r.bumpScale=e.BumpFactor.value),e.Diffuse?r.color=nt.colorSpaceToWorking(new Ie().fromArray(e.Diffuse.value),gt):e.DiffuseColor&&(e.DiffuseColor.type==="Color"||e.DiffuseColor.type==="ColorRGB")&&(r.color=nt.colorSpaceToWorking(new Ie().fromArray(e.DiffuseColor.value),gt)),e.DisplacementFactor&&(r.displacementScale=e.DisplacementFactor.value),e.Emissive?r.emissive=nt.colorSpaceToWorking(new Ie().fromArray(e.Emissive.value),gt):e.EmissiveColor&&(e.EmissiveColor.type==="Color"||e.EmissiveColor.type==="ColorRGB")&&(r.emissive=nt.colorSpaceToWorking(new Ie().fromArray(e.EmissiveColor.value),gt)),e.EmissiveFactor&&(r.emissiveIntensity=parseFloat(e.EmissiveFactor.value)),r.opacity=1-(e.TransparencyFactor?parseFloat(e.TransparencyFactor.value):0),(r.opacity===1||r.opacity===0)&&(r.opacity=e.Opacity?parseFloat(e.Opacity.value):null,r.opacity===null&&(r.opacity=1)),r.opacity<1&&(r.transparent=!0),e.ReflectionFactor&&(r.reflectivity=e.ReflectionFactor.value),e.Shininess&&(r.shininess=e.Shininess.value),e.Specular?r.specular=nt.colorSpaceToWorking(new Ie().fromArray(e.Specular.value),gt):e.SpecularColor&&e.SpecularColor.type==="Color"&&(r.specular=nt.colorSpaceToWorking(new Ie().fromArray(e.SpecularColor.value),gt));let s=this;return wn.get(i).children.forEach(function(o){let a=o.relationship;switch(a){case"Bump":r.bumpMap=s.getTexture(t,o.ID);break;case"Maya|TEX_ao_map":r.aoMap=s.getTexture(t,o.ID);break;case"DiffuseColor":case"Maya|TEX_color_map":r.map=s.getTexture(t,o.ID),r.map!==void 0&&(r.map.colorSpace=gt);break;case"DisplacementColor":r.displacementMap=s.getTexture(t,o.ID);break;case"EmissiveColor":r.emissiveMap=s.getTexture(t,o.ID),r.emissiveMap!==void 0&&(r.emissiveMap.colorSpace=gt);break;case"NormalMap":case"Maya|TEX_normal_map":r.normalMap=s.getTexture(t,o.ID);break;case"ReflectionColor":r.envMap=s.getTexture(t,o.ID),r.envMap!==void 0&&(r.envMap.mapping=Do,r.envMap.colorSpace=gt);break;case"SpecularColor":r.specularMap=s.getTexture(t,o.ID),r.specularMap!==void 0&&(r.specularMap.colorSpace=gt);break;case"TransparentColor":case"TransparencyFactor":r.alphaMap=s.getTexture(t,o.ID),r.transparent=!0;break;default:console.warn("THREE.FBXLoader: %s map is not supported in three.js, skipping texture.",a);break}}),r}getTexture(e,t){return"LayeredTexture"in lt.Objects&&t in lt.Objects.LayeredTexture&&(console.warn("THREE.FBXLoader: layered textures are not supported in three.js. Discarding all but first layer."),t=wn.get(t).children[0].ID),e.get(t)}parseDeformers(){let e={},t={};if("Deformer"in lt.Objects){let i=lt.Objects.Deformer;for(let r in i){let s=i[r],o=wn.get(parseInt(r));if(s.attrType==="Skin"){let a=this.parseSkeleton(o,i);a.ID=r,o.parents.length>1&&console.warn("THREE.FBXLoader: skeleton attached to more than one geometry is not supported."),a.geometryID=o.parents[0].ID,e[r]=a}else if(s.attrType==="BlendShape"){let a={id:r};a.rawTargets=this.parseMorphTargets(o,i),a.id=r,o.parents.length>1&&console.warn("THREE.FBXLoader: morph target attached to more than one geometry is not supported."),t[r]=a}}}return{skeletons:e,morphTargets:t}}parseSkeleton(e,t){let i=[];return e.children.forEach(function(r){let s=t[r.ID];if(s.attrType!=="Cluster")return;let o={ID:r.ID,indices:[],weights:[],transformLink:new Ce().fromArray(s.TransformLink.a)};"Indexes"in s&&(o.indices=s.Indexes.a,o.weights=s.Weights.a),i.push(o)}),{rawBones:i,bones:[]}}parseMorphTargets(e,t){let i=[];for(let r=0;r<e.children.length;r++){let s=e.children[r],o=t[s.ID],a={name:o.attrName,initialWeight:o.DeformPercent,id:o.id,fullWeights:o.FullWeights.a};if(o.attrType!=="BlendShapeChannel")return;a.geoID=wn.get(parseInt(s.ID)).children.filter(function(c){return c.relationship===void 0})[0].ID,i.push(a)}return i}parseScene(e,t,i){Hn=new Kn;let r=this.parseModels(e.skeletons,t,i),s=lt.Objects.Model,o=this;r.forEach(function(p){let h=s[p.ID];o.setLookAtProperties(p,h),wn.get(p.ID).parents.forEach(function(d){let _=r.get(d.ID);_!==void 0&&_.add(p)}),p.parent===null&&Hn.add(p)}),this.addGlobalSceneSettings(),Hn.traverse(function(p){if(p.userData.transformData){p.parent&&(p.userData.transformData.parentMatrix=p.parent.matrix,p.userData.transformData.parentMatrixWorld=p.parent.matrixWorld);let h=kw(p.userData.transformData);p.applyMatrix4(h),p.updateWorldMatrix()}});let a=this.parsePoseNodes(),c=new Set;for(let p in e.skeletons)e.skeletons[p].rawBones.forEach(function(h,f){let d=e.skeletons[p].bones[f];d&&c.add(d.ID)});let l=new Ce;Hn.traverse(function(p){if(p.isBone&&p.ID!==void 0&&!c.has(p.ID)){let h=a[p.ID];h!==void 0&&(p.parent?(l.copy(p.parent.matrixWorld).invert(),l.multiply(h)):l.copy(h),l.decompose(p.position,p.quaternion,p.scale),p.updateMatrix(),p.matrixWorld.copy(h))}}),this.bindSkeleton(e.skeletons,t,r);let u=new nx(this.trimAnimationClips).parse();Hn.children.length===1&&Hn.children[0].isGroup&&(Hn.children[0].animations=u,Object.assign(Hn.children[0].userData,Hn.userData),Hn=Hn.children[0]),Hn.animations=u,"GlobalSettings"in lt&&"UpAxis"in lt.GlobalSettings&&lt.GlobalSettings.UpAxis.value===2&&(console.warn("THREE.FBXLoader: You are loading an asset with a Z-UP coordinate system. The loader just rotates the asset to transform it into Y-UP. The vertex data are not converted."),Hn.rotation.set(-Math.PI/2,0,0))}parseModels(e,t,i){let r=new Map,s=lt.Objects.Model;for(let o in s){let a=parseInt(o),c=s[o],l=wn.get(a),u=this.buildSkeleton(l,e,a,c.attrName);if(!u){switch(c.attrType){case"Camera":u=this.createCamera(l);break;case"Light":u=this.createLight(l);break;case"Mesh":u=this.createMesh(l,t,i);break;case"NurbsCurve":u=this.createCurve(l,t);break;case"LimbNode":case"Root":u=new hs;break;default:u=new Kn;break}u.name=c.attrName?Nt.sanitizeNodeName(c.attrName):"",u.userData.originalName=c.attrName,u.ID=a}this.getTransformData(u,c),r.set(a,u)}return r}buildSkeleton(e,t,i,r){let s=null;return e.parents.forEach(function(o){for(let a in t){let c=t[a];c.rawBones.forEach(function(l,u){if(l.ID===o.ID){let p=s;s=new hs,s.matrixWorld.copy(l.transformLink),s.name=r?Nt.sanitizeNodeName(r):"",s.userData.originalName=r,s.ID=i,c.bones[u]=s,p!==null&&s.add(p)}})}}),s}createCamera(e){let t,i;if(e.children.forEach(function(r){let s=lt.Objects.NodeAttribute[r.ID];s!==void 0&&(i=s)}),i===void 0)t=new Ut;else{let r=0;i.CameraProjectionType!==void 0&&i.CameraProjectionType.value===1&&(r=1);let s=1;i.NearPlane!==void 0&&(s=i.NearPlane.value/1e3);let o=1e3;i.FarPlane!==void 0&&(o=i.FarPlane.value/1e3);let a=window.innerWidth,c=window.innerHeight;i.AspectWidth!==void 0&&i.AspectHeight!==void 0&&(a=i.AspectWidth.value,c=i.AspectHeight.value);let l=a/c,u=45;i.FieldOfView!==void 0&&(u=i.FieldOfView.value);let p=i.FocalLength?i.FocalLength.value:null;switch(r){case 0:t=new Tn(u,l,s,o),p!==null&&t.setFocalLength(p);break;case 1:console.warn("THREE.FBXLoader: Orthographic cameras not supported yet."),t=new Ut;break;default:console.warn("THREE.FBXLoader: Unknown camera type "+r+"."),t=new Ut;break}}return t}createLight(e){let t,i;if(e.children.forEach(function(r){let s=lt.Objects.NodeAttribute[r.ID];s!==void 0&&(i=s)}),i===void 0)t=new Ut;else{let r;i.LightType===void 0?r=0:r=i.LightType.value;let s=16777215;i.Color!==void 0&&(s=nt.colorSpaceToWorking(new Ie().fromArray(i.Color.value),gt));let o=i.Intensity===void 0?1:i.Intensity.value/100;i.CastLightOnObject!==void 0&&i.CastLightOnObject.value===0&&(o=0);let a=0;i.FarAttenuationEnd!==void 0&&(i.EnableFarAttenuation!==void 0&&i.EnableFarAttenuation.value===0?a=0:a=i.FarAttenuationEnd.value);let c=1;switch(r){case 0:t=new Xs(s,o,a,c);break;case 1:t=new Ms(s,o);break;case 2:let l=Math.PI/3,u=0;i.OuterAngle!==void 0?(l=_n.degToRad(i.OuterAngle.value),i.InnerAngle!==void 0&&(u=1-i.InnerAngle.value/i.OuterAngle.value,u=Math.max(0,u))):i.InnerAngle!==void 0&&(l=_n.degToRad(i.InnerAngle.value)),t=new Ao(s,o,a,l,u,c);break;default:console.warn("THREE.FBXLoader: Unknown light type "+i.LightType.value+", defaulting to a PointLight."),t=new Xs(s,o);break}i.CastShadows!==void 0&&i.CastShadows.value===1&&(t.castShadow=!0)}return t}createMesh(e,t,i){let r,s=null,o=null,a=[];if(e.children.forEach(function(c){t.has(c.ID)&&(s=t.get(c.ID)),i.has(c.ID)&&a.push(i.get(c.ID))}),a.length>1?o=a:a.length>0?o=a[0]:(o=new Vr({name:Dn.DEFAULT_MATERIAL_NAME,color:13421772}),a.push(o)),"color"in s.attributes&&a.forEach(function(c){c.vertexColors=!0}),s.groups.length>0){let c=!1;for(let l=0,u=s.groups.length;l<u;l++){let p=s.groups[l];(p.materialIndex<0||p.materialIndex>=a.length)&&(p.materialIndex=a.length,c=!0)}if(c){let l=new Vr;a.push(l)}}return s.FBX_Deformer?(r=new Mo(s,o),r.normalizeSkinWeights()):r=new pe(s,o),r}createCurve(e,t){let i=e.children.reduce(function(s,o){return t.has(o.ID)&&(s=t.get(o.ID)),s},null),r=new xi({name:Dn.DEFAULT_MATERIAL_NAME,color:3342591,linewidth:1});return new Yn(i,r)}getTransformData(e,t){let i={};"InheritType"in t&&(i.inheritType=parseInt(t.InheritType.value)),"RotationOrder"in t?i.eulerOrder=Ul(t.RotationOrder.value):i.eulerOrder=Ul(0),"Lcl_Translation"in t&&(i.translation=t.Lcl_Translation.value),"PreRotation"in t&&(i.preRotation=t.PreRotation.value),"Lcl_Rotation"in t&&(i.rotation=t.Lcl_Rotation.value),"PostRotation"in t&&(i.postRotation=t.PostRotation.value),"Lcl_Scaling"in t&&(i.scale=t.Lcl_Scaling.value),"ScalingOffset"in t&&(i.scalingOffset=t.ScalingOffset.value),"ScalingPivot"in t&&(i.scalingPivot=t.ScalingPivot.value),"RotationOffset"in t&&(i.rotationOffset=t.RotationOffset.value),"RotationPivot"in t&&(i.rotationPivot=t.RotationPivot.value),e.userData.transformData=i}setLookAtProperties(e,t){"LookAtProperty"in t&&wn.get(e.ID).children.forEach(function(r){if(r.relationship==="LookAtProperty"){let s=lt.Objects.Model[r.ID];if("Lcl_Translation"in s){let o=s.Lcl_Translation.value;e.target!==void 0?(e.target.position.fromArray(o),Hn.add(e.target)):e.lookAt(new O().fromArray(o))}}})}bindSkeleton(e,t,i){for(let r in e){let s=e[r],o=[];for(let c=0,l=s.bones.length;c<l;c++){let u=new Ce;s.bones[c]&&s.rawBones[c]&&u.copy(s.rawBones[c].transformLink).invert(),o.push(u)}wn.get(parseInt(s.ID)).parents.forEach(function(c){if(t.has(c.ID)){let l=c.ID;wn.get(l).parents.forEach(function(p){if(i.has(p.ID)){let h=i.get(p.ID);h.updateMatrixWorld(!0),h.bind(new bo(s.bones,o),h.matrixWorld)}})}})}}parsePoseNodes(){let e={};if("Pose"in lt.Objects){let t=lt.Objects.Pose;for(let i in t)if(t[i].attrType==="BindPose"&&t[i].NbPoseNodes>0){let r=t[i].PoseNode;Array.isArray(r)?r.forEach(function(s){e[s.Node]=new Ce().fromArray(s.Matrix.a)}):e[r.Node]=new Ce().fromArray(r.Matrix.a)}}return e}addGlobalSceneSettings(){if("GlobalSettings"in lt){if("AmbientColor"in lt.GlobalSettings){let e=lt.GlobalSettings.AmbientColor.value,t=e[0],i=e[1],r=e[2];if(t!==0||i!==0||r!==0){let s=new Ie().setRGB(t,i,r,gt);Hn.add(new hl(s,1))}}"UnitScaleFactor"in lt.GlobalSettings&&(Hn.userData.unitScaleFactor=lt.GlobalSettings.UnitScaleFactor.value)}}},tx=class{constructor(){this.negativeMaterialIndices=!1}parse(e){let t=new Map;if("Geometry"in lt.Objects){let i=lt.Objects.Geometry;for(let r in i){let s=wn.get(parseInt(r)),o=this.parseGeometry(s,i[r],e);t.set(parseInt(r),o)}}return this.negativeMaterialIndices===!0&&console.warn("THREE.FBXLoader: The FBX file contains invalid (negative) material indices. The asset might not render as expected."),t}parseGeometry(e,t,i){switch(t.attrType){case"Mesh":return this.parseMeshGeometry(e,t,i);case"NurbsCurve":return this.parseNurbsGeometry(t)}}parseMeshGeometry(e,t,i){let r=i.skeletons,s=[],o=e.parents.map(function(p){return lt.Objects.Model[p.ID]});if(o.length===0)return;let a=e.children.reduce(function(p,h){return r[h.ID]!==void 0&&(p=r[h.ID]),p},null);e.children.forEach(function(p){i.morphTargets[p.ID]!==void 0&&s.push(i.morphTargets[p.ID])});let c=o[0],l={};"RotationOrder"in c&&(l.eulerOrder=Ul(c.RotationOrder.value)),"InheritType"in c&&(l.inheritType=parseInt(c.InheritType.value)),"GeometricTranslation"in c&&(l.translation=c.GeometricTranslation.value),"GeometricRotation"in c&&(l.rotation=c.GeometricRotation.value),"GeometricScaling"in c&&(l.scale=c.GeometricScaling.value);let u=kw(l);return this.genGeometry(t,a,s,u)}genGeometry(e,t,i,r){let s=new Pt;e.attrName&&(s.name=e.attrName);let o=this.parseGeoNode(e,t),a=this.genBuffers(o),c=new Ke(a.vertex,3);if(c.applyMatrix4(r),s.setAttribute("position",c),a.colors.length>0&&s.setAttribute("color",new Ke(a.colors,3)),t&&(s.setAttribute("skinIndex",new Br(a.weightsIndices,4)),s.setAttribute("skinWeight",new Ke(a.vertexWeights,4)),s.FBX_Deformer=t),a.normal.length>0){let l=new it().getNormalMatrix(r),u=new Ke(a.normal,3);u.applyNormalMatrix(l),s.setAttribute("normal",u)}if(a.uvs.forEach(function(l,u){let p=u===0?"uv":`uv${u}`;s.setAttribute(p,new Ke(a.uvs[u],2))}),o.material&&o.material.mappingType!=="AllSame"){let l=a.materialIndex[0],u=0;if(a.materialIndex.forEach(function(p,h){p!==l&&(s.addGroup(u,h-u,l),l=p,u=h)}),s.groups.length>0){let p=s.groups[s.groups.length-1],h=p.start+p.count;h!==a.materialIndex.length&&s.addGroup(h,a.materialIndex.length-h,l)}s.groups.length===0&&s.addGroup(0,a.materialIndex.length,a.materialIndex[0])}return this.addMorphTargets(s,e,i,r),s}parseGeoNode(e,t){let i={};if(i.vertexPositions=e.Vertices!==void 0?e.Vertices.a:[],i.vertexIndices=e.PolygonVertexIndex!==void 0?e.PolygonVertexIndex.a:[],e.LayerElementColor&&e.LayerElementColor[0].Colors&&(i.color=this.parseVertexColors(e.LayerElementColor[0])),e.LayerElementMaterial&&(i.material=this.parseMaterialIndices(e.LayerElementMaterial[0])),e.LayerElementNormal&&(i.normal=this.parseNormals(e.LayerElementNormal[0])),e.LayerElementUV){i.uv=[];let r=0;for(;e.LayerElementUV[r];)e.LayerElementUV[r].UV&&i.uv.push(this.parseUVs(e.LayerElementUV[r])),r++}return i.weightTable={},t!==null&&(i.skeleton=t,t.rawBones.forEach(function(r,s){r.indices.forEach(function(o,a){i.weightTable[o]===void 0&&(i.weightTable[o]=[]),i.weightTable[o].push({id:s,weight:r.weights[a]})})})),i}genBuffers(e){let t={vertex:[],normal:[],colors:[],uvs:[],materialIndex:[],vertexWeights:[],weightsIndices:[]},i=0,r=0,s=!1,o=[],a=[],c=[],l=[],u=[],p=[],h=this;return e.vertexIndices.forEach(function(f,d){let _,g=!1;f<0&&(f=f^-1,g=!0);let x=[],T=[];if(o.push(f*3,f*3+1,f*3+2),e.color){let v=xf(d,i,f,e.color);c.push(v[0],v[1],v[2])}if(e.skeleton){if(e.weightTable[f]!==void 0&&e.weightTable[f].forEach(function(v){T.push(v.weight),x.push(v.id)}),T.length>4){s||(console.warn("THREE.FBXLoader: Vertex has more than 4 skinning weights assigned to vertex. Deleting additional weights."),s=!0);let v=[0,0,0,0],M=[0,0,0,0];T.forEach(function(A,b){let m=A,S=x[b];M.forEach(function(P,C,D){if(m>P){D[C]=m,m=P;let U=v[C];v[C]=S,S=U}})}),x=v,T=M}for(;T.length<4;)T.push(0),x.push(0);for(let v=0;v<4;++v)u.push(T[v]),p.push(x[v])}if(e.normal){let v=xf(d,i,f,e.normal);a.push(v[0],v[1],v[2])}e.material&&e.material.mappingType!=="AllSame"&&(_=xf(d,i,f,e.material)[0],_<0&&(h.negativeMaterialIndices=!0,_=0)),e.uv&&e.uv.forEach(function(v,M){let A=xf(d,i,f,v);l[M]===void 0&&(l[M]=[]),l[M].push(A[0]),l[M].push(A[1])}),r++,g&&(h.genFace(t,e,o,_,a,c,l,u,p,r),i++,r=0,o=[],a=[],c=[],l=[],u=[],p=[])}),t}getNormalNewell(e){let t=new O(0,0,0);for(let i=0;i<e.length;i++){let r=e[i],s=e[(i+1)%e.length];t.x+=(r.y-s.y)*(r.z+s.z),t.y+=(r.z-s.z)*(r.x+s.x),t.z+=(r.x-s.x)*(r.y+s.y)}return t.normalize(),t}getNormalTangentAndBitangent(e){let t=this.getNormalNewell(e),r=(Math.abs(t.z)>.5?new O(0,1,0):new O(0,0,1)).cross(t).normalize(),s=t.clone().cross(r).normalize();return{normal:t,tangent:r,bitangent:s}}flattenVertex(e,t,i){return new Ne(e.dot(t),e.dot(i))}genFace(e,t,i,r,s,o,a,c,l,u){let p;if(u>3){let h=[],f=t.baseVertexPositions||t.vertexPositions;for(let x=0;x<i.length;x+=3)h.push(new O(f[i[x]],f[i[x+1]],f[i[x+2]]));let{tangent:d,bitangent:_}=this.getNormalTangentAndBitangent(h),g=[];for(let x of h)g.push(this.flattenVertex(x,d,_));p=ol.triangulateShape(g,[])}else p=[[0,1,2]];for(let[h,f,d]of p)e.vertex.push(t.vertexPositions[i[h*3]]),e.vertex.push(t.vertexPositions[i[h*3+1]]),e.vertex.push(t.vertexPositions[i[h*3+2]]),e.vertex.push(t.vertexPositions[i[f*3]]),e.vertex.push(t.vertexPositions[i[f*3+1]]),e.vertex.push(t.vertexPositions[i[f*3+2]]),e.vertex.push(t.vertexPositions[i[d*3]]),e.vertex.push(t.vertexPositions[i[d*3+1]]),e.vertex.push(t.vertexPositions[i[d*3+2]]),t.skeleton&&(e.vertexWeights.push(c[h*4]),e.vertexWeights.push(c[h*4+1]),e.vertexWeights.push(c[h*4+2]),e.vertexWeights.push(c[h*4+3]),e.vertexWeights.push(c[f*4]),e.vertexWeights.push(c[f*4+1]),e.vertexWeights.push(c[f*4+2]),e.vertexWeights.push(c[f*4+3]),e.vertexWeights.push(c[d*4]),e.vertexWeights.push(c[d*4+1]),e.vertexWeights.push(c[d*4+2]),e.vertexWeights.push(c[d*4+3]),e.weightsIndices.push(l[h*4]),e.weightsIndices.push(l[h*4+1]),e.weightsIndices.push(l[h*4+2]),e.weightsIndices.push(l[h*4+3]),e.weightsIndices.push(l[f*4]),e.weightsIndices.push(l[f*4+1]),e.weightsIndices.push(l[f*4+2]),e.weightsIndices.push(l[f*4+3]),e.weightsIndices.push(l[d*4]),e.weightsIndices.push(l[d*4+1]),e.weightsIndices.push(l[d*4+2]),e.weightsIndices.push(l[d*4+3])),t.color&&(e.colors.push(o[h*3]),e.colors.push(o[h*3+1]),e.colors.push(o[h*3+2]),e.colors.push(o[f*3]),e.colors.push(o[f*3+1]),e.colors.push(o[f*3+2]),e.colors.push(o[d*3]),e.colors.push(o[d*3+1]),e.colors.push(o[d*3+2])),t.material&&t.material.mappingType!=="AllSame"&&(e.materialIndex.push(r),e.materialIndex.push(r),e.materialIndex.push(r)),t.normal&&(e.normal.push(s[h*3]),e.normal.push(s[h*3+1]),e.normal.push(s[h*3+2]),e.normal.push(s[f*3]),e.normal.push(s[f*3+1]),e.normal.push(s[f*3+2]),e.normal.push(s[d*3]),e.normal.push(s[d*3+1]),e.normal.push(s[d*3+2])),t.uv&&t.uv.forEach(function(_,g){e.uvs[g]===void 0&&(e.uvs[g]=[]),e.uvs[g].push(a[g][h*2]),e.uvs[g].push(a[g][h*2+1]),e.uvs[g].push(a[g][f*2]),e.uvs[g].push(a[g][f*2+1]),e.uvs[g].push(a[g][d*2]),e.uvs[g].push(a[g][d*2+1])})}addMorphTargets(e,t,i,r){if(i.length===0)return;e.morphTargetsRelative=!0,e.morphAttributes.position=[];let s=r.clone().setPosition(0,0,0),o=this;i.forEach(function(a){a.rawTargets.forEach(function(c){let l=lt.Objects.Geometry[c.geoID];l!==void 0&&o.genMorphGeometry(e,t,l,s,c.name)})})}genMorphGeometry(e,t,i,r,s){let o=t.Vertices!==void 0?t.Vertices.a:[],a=t.PolygonVertexIndex!==void 0?t.PolygonVertexIndex.a:[],c=i.Vertices!==void 0?i.Vertices.a:[],l=i.Indexes!==void 0?i.Indexes.a:[],u=e.attributes.position.count*3,p=new Float32Array(u);for(let _=0;_<l.length;_++){let g=l[_]*3;p[g]=c[_*3],p[g+1]=c[_*3+1],p[g+2]=c[_*3+2]}let h={vertexIndices:a,vertexPositions:p,baseVertexPositions:o},f=this.genBuffers(h),d=new Ke(f.vertex,3);d.name=s||i.attrName,d.applyMatrix4(r),e.morphAttributes.position.push(d)}parseNormals(e){let t=e.MappingInformationType,i=e.ReferenceInformationType,r=e.Normals.a,s=[];return i==="IndexToDirect"&&("NormalIndex"in e?s=e.NormalIndex.a:"NormalsIndex"in e&&(s=e.NormalsIndex.a)),{dataSize:3,buffer:r,indices:s,mappingType:t,referenceType:i}}parseUVs(e){let t=e.MappingInformationType,i=e.ReferenceInformationType,r=e.UV.a,s=[];return i==="IndexToDirect"&&(s=e.UVIndex.a),{dataSize:2,buffer:r,indices:s,mappingType:t,referenceType:i}}parseVertexColors(e){let t=e.MappingInformationType,i=e.ReferenceInformationType,r=e.Colors.a,s=[];i==="IndexToDirect"&&(s=e.ColorIndex.a);for(let o=0,a=new Ie;o<r.length;o+=4)a.fromArray(r,o),nt.colorSpaceToWorking(a,gt),a.toArray(r,o);return{dataSize:4,buffer:r,indices:s,mappingType:t,referenceType:i}}parseMaterialIndices(e){let t=e.MappingInformationType,i=e.ReferenceInformationType;if(t==="NoMappingInformation")return{dataSize:1,buffer:[0],indices:[0],mappingType:"AllSame",referenceType:i};let r=e.Materials.a,s=[];for(let o=0;o<r.length;++o)s.push(o);return{dataSize:1,buffer:r,indices:s,mappingType:t,referenceType:i}}parseNurbsGeometry(e){let t=parseInt(e.Order);if(isNaN(t))return console.error("THREE.FBXLoader: Invalid Order %s given for geometry ID: %s",e.Order,e.id),new Pt;let i=t-1,r=e.KnotVector.a,s=[],o=e.Points.a;for(let p=0,h=o.length;p<h;p+=4)s.push(new ht().fromArray(o,p));let a,c;if(e.Form==="Closed")s.push(s[0]);else if(e.Form==="Periodic"){a=i,c=r.length-1-a;for(let p=0;p<i;++p)s.push(s[p])}let u=new gf(i,r,s,a,c).getPoints(s.length*12);return new Pt().setFromPoints(u)}},nx=class{constructor(e){this.trimAnimationClips=e}parse(){let e=[],t=this.parseClips();if(t!==void 0)for(let i in t){let r=t[i],s=this.addClip(r);e.push(s)}return e}parseClips(){if(lt.Objects.AnimationCurve===void 0)return;let e=this.parseAnimationCurveNodes();this.parseAnimationCurves(e);let t=this.parseAnimationLayers(e);return this.parseAnimStacks(t)}parseAnimationCurveNodes(){let e=lt.Objects.AnimationCurveNode,t=new Map;for(let i in e){let r=e[i];if(r.attrName.match(/S|R|T|DeformPercent/)!==null){let s={id:r.id,attr:r.attrName,curves:{}};t.set(s.id,s)}}return t}parseAnimationCurves(e){let t=lt.Objects.AnimationCurve;for(let i in t){let r={id:t[i].id,times:t[i].KeyTime.a.map(Zg),values:t[i].KeyValueFloat.a},s=wn.get(r.id);if(s!==void 0){let o=s.parents[0].ID,a=s.parents[0].relationship;if(!e.has(o))continue;a.match(/X/)?e.get(o).curves.x=r:a.match(/Y/)?e.get(o).curves.y=r:a.match(/Z/)?e.get(o).curves.z=r:a.match(/DeformPercent/)&&(e.get(o).curves.morph=r)}}}parseAnimationLayers(e){let t=lt.Objects.AnimationLayer,i=new Map;for(let r in t){let s=[],o=wn.get(parseInt(r));o!==void 0&&(o.children.forEach(function(c,l){if(e.has(c.ID)){let u=e.get(c.ID);if(u.curves.x!==void 0||u.curves.y!==void 0||u.curves.z!==void 0){if(s[l]===void 0){let p=wn.get(c.ID).parents.filter(function(f){return f.relationship!==void 0});if(p.length===0)return;let h=p[0].ID;if(h!==void 0){let f=lt.Objects.Model[h.toString()];if(f===void 0){console.warn("THREE.FBXLoader: Encountered a unused curve.",c);return}let d={modelName:f.attrName?Nt.sanitizeNodeName(f.attrName):"",ID:f.id,initialPosition:[0,0,0],initialRotation:[0,0,0],initialScale:[1,1,1]};Hn.traverse(function(_){_.ID===f.id&&(d.transform=_.matrix,_.userData.transformData&&(d.eulerOrder=_.userData.transformData.eulerOrder,_.userData.transformData.rotation&&(d.initialRotation=_.userData.transformData.rotation)))}),d.transform||(d.transform=new Ce),"PreRotation"in f&&(d.preRotation=f.PreRotation.value),"PostRotation"in f&&(d.postRotation=f.PostRotation.value),s[l]=d}}s[l]&&(s[l][u.attr]=u)}else if(u.curves.morph!==void 0){if(s[l]===void 0){let p=wn.get(c.ID).parents.filter(function(T){return T.relationship!==void 0});if(p.length===0)return;let h=p[0].ID,f=wn.get(h).parents[0].ID,d=wn.get(f).parents[0].ID,_=wn.get(d).parents[0].ID,g=lt.Objects.Model[_],x={modelName:g.attrName?Nt.sanitizeNodeName(g.attrName):"",morphName:lt.Objects.Deformer[h].attrName};s[l]=x}s[l][u.attr]=u}}}),i.set(parseInt(r),s))}return i}parseAnimStacks(e){let t=lt.Objects.AnimationStack,i={};for(let r in t){let s=wn.get(parseInt(r)).children;s.length>1&&console.warn("THREE.FBXLoader: Encountered an animation stack with multiple layers, this is currently not supported. Ignoring subsequent layers.");let o=e.get(s[0].ID),a=t[r];i[r]={name:a.attrName,layer:o,localStart:a.LocalStart!==void 0?Zg(Number(a.LocalStart.value)):0,localStop:a.LocalStop!==void 0?Zg(Number(a.LocalStop.value)):0}}return i}addClip(e){let t=[],i=this;return e.layer.forEach(function(r){t=t.concat(i.generateTracks(r))}),this.trimAnimationClips===!0&&e.localStop>e.localStart&&(t=this.trimTracks(t,e.localStart,e.localStop)),new Eo(e.name,-1,t)}trimTracks(e,t,i){let r=Math.fround(t),s=Math.fround(i),o=[];for(let a=0;a<e.length;a++){let c=e[a],l=c.getValueSize(),u=[],p=[];for(let h=0;h<c.times.length;h++){let f=c.times[h];if(!(f<r||f>s)){u.push(f-r);for(let d=0;d<l;d++)p.push(c.values[h*l+d])}}u.length!==0&&(c.times=new Float32Array(u),c.values=new Float32Array(p),o.push(c))}return o}generateTracks(e){let t=[],i=new O,r=new O;if(e.transform&&e.transform.decompose(i,new At,r),i=i.toArray(),r=r.toArray(),e.T!==void 0&&Object.keys(e.T.curves).length>0){let s=this.generateVectorTrack(e.modelName,e.T.curves,i,"position");s!==void 0&&t.push(s)}if(e.R!==void 0&&Object.keys(e.R.curves).length>0){let s=this.generateRotationTrack(e.modelName,e.R.curves,e.preRotation,e.postRotation,e.eulerOrder,e.initialRotation);s!==void 0&&t.push(s)}if(e.S!==void 0&&Object.keys(e.S.curves).length>0){let s=this.generateVectorTrack(e.modelName,e.S.curves,r,"scale");s!==void 0&&t.push(s)}if(e.DeformPercent!==void 0){let s=this.generateMorphTrack(e);s!==void 0&&t.push(s)}return t}generateVectorTrack(e,t,i,r){let s=this.getTimesForAllAxes(t),o=this.getKeyframeTrackValues(s,t,i);return new $r(e+"."+r,s,o)}generateRotationTrack(e,t,i,r,s,o){let a,c;if(t.x!==void 0||t.y!==void 0||t.z!==void 0){let f=this.getTimesForAllAxes(t);if(f.length>0){let d=o||[0,0,0],_=this.synchronizeCurve(t.x,f,d[0]),g=this.synchronizeCurve(t.y,f,d[1]),x=this.synchronizeCurve(t.z,f,d[2]),T=this.interpolateRotations(_,g,x,s);a=T[0],c=T[1]}}let l=Ul(0);i!==void 0&&(i=i.map(_n.degToRad),i.push(l),i=new En().fromArray(i),i=new At().setFromEuler(i)),r!==void 0&&(r=r.map(_n.degToRad),r.push(l),r=new En().fromArray(r),r=new At().setFromEuler(r).invert());let u=new At,p=new En,h=[];if(!(!c||!a)){for(let f=0;f<c.length;f+=3)p.set(c[f],c[f+1],c[f+2],s),u.setFromEuler(p),i!==void 0&&u.premultiply(i),r!==void 0&&u.multiply(r),f>2&&new At().fromArray(h,(f-3)/3*4).dot(u)<0&&u.set(-u.x,-u.y,-u.z,-u.w),u.toArray(h,f/3*4);return new fr(e+".quaternion",a,h)}}generateMorphTrack(e){let t=e.DeformPercent.curves.morph,i=t.values.map(function(s){return s/100}),r=Hn.getObjectByName(e.modelName).morphTargetDictionary[e.morphName];return new hr(e.modelName+".morphTargetInfluences["+r+"]",t.times,i)}getTimesForAllAxes(e){let t=[];if(e.x!==void 0&&(t=t.concat(e.x.times)),e.y!==void 0&&(t=t.concat(e.y.times)),e.z!==void 0&&(t=t.concat(e.z.times)),t=t.sort(function(i,r){return i-r}),t.length>1){let i=1,r=t[0];for(let s=1;s<t.length;s++){let o=t[s];o!==r&&(t[i]=o,r=o,i++)}t=t.slice(0,i)}return t}getKeyframeTrackValues(e,t,i){let r=i,s=[],o=-1,a=-1,c=-1;return e.forEach(function(l){if(t.x&&(o=t.x.times.indexOf(l)),t.y&&(a=t.y.times.indexOf(l)),t.z&&(c=t.z.times.indexOf(l)),o!==-1){let u=t.x.values[o];s.push(u),r[0]=u}else s.push(r[0]);if(a!==-1){let u=t.y.values[a];s.push(u),r[1]=u}else s.push(r[1]);if(c!==-1){let u=t.z.values[c];s.push(u),r[2]=u}else s.push(r[2])}),s}synchronizeCurve(e,t,i){if(e===void 0)return{times:t,values:t.map(()=>i)};if(e.times.length===t.length)return e;let r=[];for(let s=0;s<t.length;s++)r.push(this.sampleCurveValue(e,t[s],i));return{times:t,values:r}}sampleCurveValue(e,t,i){let r=e.times,s=e.values;if(t<=r[0])return s[0];if(t>=r[r.length-1])return s[s.length-1];for(let o=0;o<r.length-1;o++)if(t>=r[o]&&t<=r[o+1]){if(r[o]===t)return s[o];let a=(t-r[o])/(r[o+1]-r[o]);return s[o]*(1-a)+s[o+1]*a}return i}interpolateRotations(e,t,i,r){let s=[],o=[];s.push(e.times[0]),o.push(_n.degToRad(e.values[0])),o.push(_n.degToRad(t.values[0])),o.push(_n.degToRad(i.values[0]));for(let a=1;a<e.values.length;a++){let c=[e.values[a-1],t.values[a-1],i.values[a-1]];if(isNaN(c[0])||isNaN(c[1])||isNaN(c[2]))continue;let l=c.map(_n.degToRad),u=[e.values[a],t.values[a],i.values[a]];if(isNaN(u[0])||isNaN(u[1])||isNaN(u[2]))continue;let p=u.map(_n.degToRad),h=[u[0]-c[0],u[1]-c[1],u[2]-c[2]],f=[Math.abs(h[0]),Math.abs(h[1]),Math.abs(h[2])];if(f[0]>=180||f[1]>=180||f[2]>=180){let _=Math.max(...f)/180,g=new En(...l,r),x=new En(...p,r),T=new At().setFromEuler(g),v=new At().setFromEuler(x);T.dot(v)<0&&v.set(-v.x,-v.y,-v.z,-v.w);let M=e.times[a-1],A=e.times[a]-M,b=new At,m=new En;for(let S=0;S<1;S+=1/_)b.copy(T.clone().slerp(v.clone(),S)),s.push(M+S*A),m.setFromQuaternion(b,r),o.push(m.x),o.push(m.y),o.push(m.z)}else s.push(e.times[a]),o.push(_n.degToRad(e.values[a])),o.push(_n.degToRad(t.values[a])),o.push(_n.degToRad(i.values[a]))}return[s,o]}},ix=class{getPrevNode(){return this.nodeStack[this.currentIndent-2]}getCurrentNode(){return this.nodeStack[this.currentIndent-1]}getCurrentProp(){return this.currentProp}pushStack(e){this.nodeStack.push(e),this.currentIndent+=1}popStack(){this.nodeStack.pop(),this.currentIndent-=1}setCurrentProp(e,t){this.currentProp=e,this.currentPropName=t}parse(e){this.currentIndent=0,this.allNodes=Object.create(null),this.nodeStack=[],this.currentProp=[],this.currentPropName="";let t=this,i=e.split(/[\r\n]+/);return i.forEach(function(r,s){let o=r.match(/^[\s\t]*;/),a=r.match(/^[\s\t]*$/);if(o||a)return;let c=r.match("^\\t{"+t.currentIndent+"}(\\w+):(.*){",""),l=r.match("^\\t{"+t.currentIndent+"}(\\w+):[\\s\\t\\r\\n](.*)"),u=r.match("^\\t{"+(t.currentIndent-1)+"}}");c?t.parseNodeBegin(r,c):l?t.parseNodeProperty(r,l,i[++s]):u?t.popStack():r.match(/^[^\s\t}]/)&&t.parseNodePropertyContinued(r)}),this.allNodes}parseNodeBegin(e,t){let i=t[1].trim().replace(/^"/,"").replace(/"$/,""),r=t[2].split(",").map(function(c){return c.trim().replace(/^"/,"").replace(/"$/,"")}),s=Object.create(null);s.name=i;let o=this.parseNodeAttr(r),a=this.getCurrentNode();this.currentIndent===0?this.allNodes[i]=s:i in a?(i==="PoseNode"?a.PoseNode.push(s):a[i].id!==void 0&&(a[i]=Object.create(null),a[i][a[i].id]=a[i]),o.id!==""&&(a[i][o.id]=s)):typeof o.id=="number"?(a[i]=Object.create(null),a[i][o.id]=s):i!=="Properties70"&&(i==="PoseNode"?a[i]=[s]:a[i]=s),typeof o.id=="number"&&(s.id=o.id),o.name!==""&&(s.attrName=o.name),o.type!==""&&(s.attrType=o.type),this.pushStack(s)}parseNodeAttr(e){let t=e[0];e[0]!==""&&(t=parseInt(e[0]),isNaN(t)&&(t=e[0]));let i="",r="";return e.length>1&&(i=e[1].replace(/^(\w+)::/,""),r=e[2]),{id:t,name:i,type:r}}parseNodeProperty(e,t,i){let r=t[1].replace(/^"/,"").replace(/"$/,"").trim(),s=t[2].replace(/^"/,"").replace(/"$/,"").trim();r==="Content"&&s===","&&(s=i.replace(/"/g,"").replace(/,$/,"").trim());let o=this.getCurrentNode();if(o.name==="Properties70"){this.parseNodeSpecialProperty(e,r,s);return}if(r==="C"){let c=s.split(",").slice(1),l=parseInt(c[0]),u=parseInt(c[1]),p=s.split(",").slice(3);p=p.map(function(h){return h.trim().replace(/^"/,"")}),r="connections",s=[l,u],GF(s,p),o[r]===void 0&&(o[r]=[])}r==="Node"&&(o.id=s),r in o&&Array.isArray(o[r])?o[r].push(s):r!=="a"?o[r]=s:o.a=s,this.setCurrentProp(o,r),r==="a"&&s.slice(-1)!==","&&(o.a=Qg(s))}parseNodePropertyContinued(e){let t=this.getCurrentNode();t.a+=e,e.slice(-1)!==","&&(t.a=Qg(t.a))}parseNodeSpecialProperty(e,t,i){let r=i.split('",').map(function(u){return u.trim().replace(/^\"/,"").replace(/\s/,"_")}),s=r[0],o=r[1],a=r[2],c=r[3],l=r[4];switch(o){case"int":case"enum":case"bool":case"ULongLong":case"double":case"Number":case"FieldOfView":l=parseFloat(l);break;case"Color":case"ColorRGB":case"Vector3D":case"Lcl_Translation":case"Lcl_Rotation":case"Lcl_Scaling":l=Qg(l);break}this.getPrevNode()[s]={type:o,type2:a,flag:c,value:l},this.setCurrentProp(this.getPrevNode(),s)}},rx=class{parse(e){let t=new _f(e);t.skip(23);let i=t.getUint32();if(i<6400)throw new Error("THREE.FBXLoader: FBX version not supported, FileVersion: "+i);let r=Object.create(null);for(;!this.endOfContent(t);){let s=this.parseNode(t,i);s!==null&&(r[s.name]=s)}return r}endOfContent(e){return e.size()%16===0?(e.getOffset()+160+16&-16)>=e.size():e.getOffset()+160+16>=e.size()}parseNode(e,t){let i=Object.create(null),r=t>=7500?e.getUint64():e.getUint32(),s=t>=7500?e.getUint64():e.getUint32();t>=7500?e.getUint64():e.getUint32();let o=e.getUint8(),a=e.getString(o);if(r===0)return null;let c=[];for(let h=0;h<s;h++)c.push(this.parseProperty(e));let l=c.length>0?c[0]:"",u=c.length>1?c[1]:"",p=c.length>2?c[2]:"";for(i.singleProperty=s===1&&e.getOffset()===r;r>e.getOffset();){let h=this.parseNode(e,t);h!==null&&this.parseSubNode(a,i,h)}return i.propertyList=c,typeof l=="number"&&(i.id=l),u!==""&&(i.attrName=u),p!==""&&(i.attrType=p),a!==""&&(i.name=a),i}parseSubNode(e,t,i){if(i.singleProperty===!0){let r=i.propertyList[0];Array.isArray(r)?(t[i.name]=i,i.a=r):t[i.name]=r}else if(e==="Connections"&&i.name==="C"){let r=[];i.propertyList.forEach(function(s,o){o!==0&&r.push(s)}),t.connections===void 0&&(t.connections=[]),t.connections.push(r)}else if(i.name==="Properties70")Object.keys(i).forEach(function(s){t[s]=i[s]});else if(e==="Properties70"&&i.name==="P"){let r=i.propertyList[0],s=i.propertyList[1],o=i.propertyList[2],a=i.propertyList[3],c;r.indexOf("Lcl ")===0&&(r=r.replace("Lcl ","Lcl_")),s.indexOf("Lcl ")===0&&(s=s.replace("Lcl ","Lcl_")),s==="Color"||s==="ColorRGB"||s==="Vector"||s==="Vector3D"||s.indexOf("Lcl_")===0?c=[i.propertyList[4],i.propertyList[5],i.propertyList[6]]:c=i.propertyList[4],t[r]={type:s,type2:o,flag:a,value:c}}else t[i.name]===void 0?typeof i.id=="number"?(t[i.name]=Object.create(null),t[i.name][i.id]=i):t[i.name]=i:i.name==="PoseNode"?(Array.isArray(t[i.name])||(t[i.name]=[t[i.name]]),t[i.name].push(i)):t[i.name][i.id]===void 0&&(t[i.name][i.id]=i)}parseProperty(e){let t=e.getString(1),i;switch(t){case"C":return e.getBoolean();case"D":return e.getFloat64();case"F":return e.getFloat32();case"I":return e.getInt32();case"L":return e.getInt64();case"R":return i=e.getUint32(),e.getArrayBuffer(i);case"S":return i=e.getUint32(),e.getString(i);case"Y":return e.getInt16();case"b":case"c":case"d":case"f":case"i":case"l":let r=e.getUint32(),s=e.getUint32(),o=e.getUint32();if(s===0)switch(t){case"b":case"c":return e.getBooleanArray(r);case"d":return e.getFloat64Array(r);case"f":return e.getFloat32Array(r);case"i":return e.getInt32Array(r);case"l":return e.getInt64Array(r)}let a=t==="b"||t==="c"?1:t==="f"||t==="i"?4:8,c=new Uint8Array(e.getArrayBuffer(o)),l=new Uint8Array(r*a),u=Dw(c,{out:l}),p=new _f(u.buffer);switch(t){case"b":case"c":return p.getBooleanArray(r);case"d":return p.getFloat64Array(r);case"f":return p.getFloat32Array(r);case"i":return p.getInt32Array(r);case"l":return p.getInt64Array(r)}break;default:throw new Error("THREE.FBXLoader: Unknown property type "+t)}}},_f=class{constructor(e,t){this.dv=new DataView(e),this.offset=0,this.littleEndian=t!==void 0?t:!0,this._textDecoder=new TextDecoder}getOffset(){return this.offset}size(){return this.dv.buffer.byteLength}skip(e){this.offset+=e}getBoolean(){return(this.getUint8()&1)===1}getBooleanArray(e){let t=[];for(let i=0;i<e;i++)t.push(this.getBoolean());return t}getUint8(){let e=this.dv.getUint8(this.offset);return this.offset+=1,e}getInt16(){let e=this.dv.getInt16(this.offset,this.littleEndian);return this.offset+=2,e}getInt32(){let e=this.dv.getInt32(this.offset,this.littleEndian);return this.offset+=4,e}getInt32Array(e){let t=[];for(let i=0;i<e;i++)t.push(this.getInt32());return t}getUint32(){let e=this.dv.getUint32(this.offset,this.littleEndian);return this.offset+=4,e}getInt64(){let e,t;return this.littleEndian?(e=this.getUint32(),t=this.getUint32()):(t=this.getUint32(),e=this.getUint32()),t&2147483648?(t=~t&4294967295,e=~e&4294967295,e===4294967295&&(t=t+1&4294967295),e=e+1&4294967295,-(t*4294967296+e)):t*4294967296+e}getInt64Array(e){let t=[];for(let i=0;i<e;i++)t.push(this.getInt64());return t}getUint64(){let e,t;return this.littleEndian?(e=this.getUint32(),t=this.getUint32()):(t=this.getUint32(),e=this.getUint32()),t*4294967296+e}getFloat32(){let e=this.dv.getFloat32(this.offset,this.littleEndian);return this.offset+=4,e}getFloat32Array(e){let t=[];for(let i=0;i<e;i++)t.push(this.getFloat32());return t}getFloat64(){let e=this.dv.getFloat64(this.offset,this.littleEndian);return this.offset+=8,e}getFloat64Array(e){let t=[];for(let i=0;i<e;i++)t.push(this.getFloat64());return t}getArrayBuffer(e){let t=this.dv.buffer.slice(this.offset,this.offset+e);return this.offset+=e,t}getString(e){let t=this.offset,i=new Uint8Array(this.dv.buffer,t,e);this.skip(e);let r=i.indexOf(0);return r>=0&&(i=new Uint8Array(this.dv.buffer,t,r)),this._textDecoder.decode(i)}};function kF(n){let e="Kaydara FBX Binary  \0";return n.byteLength>=e.length&&e===Bw(n,0,e.length)}function BF(n){let e=["K","a","y","d","a","r","a","\\","F","B","X","\\","B","i","n","a","r","y","\\","\\"],t=0;function i(r){let s=n[r-1];return n=n.slice(t+r),t++,s}for(let r=0;r<e.length;++r)if(i(1)===e[r])return!1;return!0}function Uw(n){let e=/FBXVersion: (\d+)/,t=n.match(e);if(t)return parseInt(t[1]);throw new Error("THREE.FBXLoader: Cannot find the version number for the file given.")}function Zg(n){return n/46186158e3}var zF=[];function xf(n,e,t,i){let r;switch(i.mappingType){case"ByPolygonVertex":r=n;break;case"ByPolygon":r=e;break;case"ByVertice":r=t;break;case"AllSame":r=i.indices[0];break;default:console.warn("THREE.FBXLoader: unknown attribute mapping type "+i.mappingType)}i.referenceType==="IndexToDirect"&&(r=i.indices[r]);let s=r*i.dataSize,o=s+i.dataSize;return VF(zF,i.buffer,s,o)}var Jg=new En,Ka=new O;function kw(n){let e=new Ce,t=new Ce,i=new Ce,r=new Ce,s=new Ce,o=new Ce,a=new Ce,c=new Ce,l=new Ce,u=new Ce,p=new Ce,h=new Ce,f=n.inheritType?n.inheritType:0;n.translation&&e.setPosition(Ka.fromArray(n.translation));let d=Ul(0);if(n.preRotation){let D=n.preRotation.map(_n.degToRad);D.push(d),t.makeRotationFromEuler(Jg.fromArray(D))}if(n.rotation){let D=n.rotation.map(_n.degToRad);D.push(n.eulerOrder||d),i.makeRotationFromEuler(Jg.fromArray(D))}if(n.postRotation){let D=n.postRotation.map(_n.degToRad);D.push(d),r.makeRotationFromEuler(Jg.fromArray(D)),r.invert()}n.scale&&s.scale(Ka.fromArray(n.scale)),n.scalingOffset&&a.setPosition(Ka.fromArray(n.scalingOffset)),n.scalingPivot&&o.setPosition(Ka.fromArray(n.scalingPivot)),n.rotationOffset&&c.setPosition(Ka.fromArray(n.rotationOffset)),n.rotationPivot&&l.setPosition(Ka.fromArray(n.rotationPivot)),n.parentMatrixWorld&&(p.copy(n.parentMatrix),u.copy(n.parentMatrixWorld));let _=t.clone().multiply(i).multiply(r),g=new Ce;g.extractRotation(u);let x=new Ce;x.copyPosition(u);let T=x.clone().invert().multiply(u),v=g.clone().invert().multiply(T),M=s,A=new Ce;if(f===0)A.copy(g).multiply(_).multiply(v).multiply(M);else if(f===1)A.copy(g).multiply(v).multiply(_).multiply(M);else{let U=new Ce().scale(new O().setFromMatrixScale(p)).clone().invert(),N=v.clone().multiply(U);A.copy(g).multiply(_).multiply(N).multiply(M)}let b=l.clone().invert(),m=o.clone().invert(),S=e.clone().multiply(c).multiply(l).multiply(t).multiply(i).multiply(r).multiply(b).multiply(a).multiply(o).multiply(s).multiply(m),P=new Ce().copyPosition(S),C=u.clone().multiply(P);return h.copyPosition(C),S=h.clone().multiply(A),S.premultiply(u.invert()),S}function Ul(n){n=n||0;let e=["ZYX","YZX","XZY","ZXY","YXZ","XYZ"];return n===6?(console.warn("THREE.FBXLoader: unsupported Euler Order: Spherical XYZ. Animations and rotations may be incorrect."),e[0]):e[n]}function Qg(n){return n.split(",").map(function(t){return parseFloat(t)})}function Bw(n,e,t){return e===void 0&&(e=0),t===void 0&&(t=n.byteLength),new TextDecoder().decode(new Uint8Array(n,e,t))}function GF(n,e){for(let t=0,i=n.length,r=e.length;t<r;t++,i++)n[i]=e[t]}function VF(n,e,t,i){for(let r=t,s=0;r<i;r++,s++)n[s]=e[r];return n}var sx=["glb","gltf","obj","stl","ply","fbx"],zw="#8899bb",Y_e={id:Rd.pluginId,activate(n){n.ui.registerPanel({id:"model3d",label:"3D Viewer",mount(e,t){let i=Tf(Rd,t.host),r=!1,s=0,o="",a=null,c=null,l={vertices:0,triangles:0},u=document.createElement("div");u.className="model3d-panel";let p=document.createElement("div");p.className="model3d-toolbar";let h=document.createElement("button");h.type="button",h.textContent="Open model";let f=document.createElement("input");f.type="file",f.accept=sx.map(be=>`.${be}`).join(","),f.hidden=!0,f.setAttribute("aria-label","3D model file"),h.onclick=()=>f.click(),f.onchange=()=>{let be=f.files?.[0];be&&An(be)};let d=document.createElement("button");d.type="button",d.textContent="Send view to chat",d.onclick=()=>{tn()};let _=document.createElement("button");_.type="button",_.textContent="Store on server",_.onclick=()=>{Xt()};let g=document.createElement("button");g.type="button",g.textContent="Reset view",g.onclick=()=>Ct();let x=[{mode:"translate",label:"Move"},{mode:"rotate",label:"Rotate"},{mode:"scale",label:"Scale"}],T=[],v=document.createElement("div");v.className="model3d-modes";for(let be of x){let Re=document.createElement("button");Re.type="button",Re.textContent=be.label,Re.onclick=()=>{X.setMode(be.mode);for(let ot of T)ot.classList.remove("model3d-active");Re.classList.add("model3d-active")},T.push(Re),v.append(Re)}T[0].classList.add("model3d-active");let M=document.createElement("input");M.type="color",M.value=zw,M.setAttribute("aria-label","Material color");let A=document.createElement("button");A.type="button",A.textContent="Apply color",A.onclick=()=>en(M.value);let b=document.createElement("input");b.type="checkbox",b.id="model3d-wireframe";let m=document.createElement("label");m.htmlFor="model3d-wireframe",m.textContent="Wireframe",b.onchange=()=>$e(b.checked);let S=document.createElement("output");S.className="model3d-status",S.setAttribute("aria-live","polite"),p.append(h,d,_,g,v,M,A,m,b),u.append(p);let P=document.createElement("div");P.className="model3d-view";let C=document.createElement("div");C.className="model3d-stats",u.append(P,C,S),e.append(u);let D=new Wc,U=new Tn(50,1,.1,2e3),N=new O(6,4,8);U.position.copy(N);let k=new Yh({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});k.setPixelRatio(Math.min(window.devicePixelRatio,2)),P.append(k.domElement);let V=new ef(U,k.domElement);V.enableDamping=!0;let X=new of(U,k.domElement);X.addEventListener("dragging-changed",be=>{V.enabled=!be.value}),D.add(X.getHelper()),D.add(new ul(16777215,1118481,1));let H=new Ms(16777215,1.6);H.position.set(5,8,5),D.add(H);let J=new dl(12,24);D.add(J);let q=new Ro,ne=new Ne;k.domElement.addEventListener("pointerdown",be=>de(be));function ce(){let be=P.clientWidth||320,Re=P.clientHeight||240;k.setSize(be,Re,!1),U.aspect=be/Re,U.updateProjectionMatrix()}let Me=new ResizeObserver(ce);Me.observe(P),ce();function ze(){r||(V.update(),k.render(D,U),s=requestAnimationFrame(ze))}s=requestAnimationFrame(ze);function Y(be,Re=!1){S.textContent=be,S.classList.toggle("model3d-problem",Re)}function de(be){if(!c)return;let Re=k.domElement.getBoundingClientRect();ne.x=(be.clientX-Re.left)/Re.width*2-1,ne.y=-((be.clientY-Re.top)/Re.height)*2+1,q.setFromCamera(ne,U);let qe=q.intersectObject(c,!0).find(B=>B.object instanceof pe);qe?X.attach(qe.object):X.detach()}function Pe(){return new ys({color:zw,metalness:.1,roughness:.6})}function He(be){l.vertices=0,l.triangles=0,be.traverse(Re=>{if(!(Re instanceof pe))return;let ot=Re.geometry;if(!ot)return;let qe=ot.getAttribute("position");qe&&(l.vertices+=qe.count);let B=ot.getIndex(),ln=B?B.count:qe?qe.count:0;l.triangles+=Math.floor(ln/3)})}function _e(be){let Re=[],ot=new Set;return be.traverse(qe=>{if(!(qe instanceof pe))return;let B=qe.material,ln=Array.isArray(B)?B:B?[B]:[];for(let Tt of ln){let Ht=Tt;if(!Ht.color)continue;let ue=`#${Ht.color.getHexString()}`;ot.has(ue)||(ot.add(ue),Re.push({name:Ht.name??`material-${Re.length}`,hex:ue}))}}),Re}function Ye(be){let Re=[];return be.traverse(ot=>{ot instanceof pe&&Re.push(ot)}),Re}function en(be){if(!c){Y("Open a model first.",!0);return}let Re=0;for(let ot of Ye(c)){let qe=ot.material,B=Array.isArray(qe)?qe:qe?[qe]:[];for(let ln of B){let Tt=ln;Tt.color&&(Tt.color.set(be),Re+=1)}}Y(Re>0?`Color applied to ${Re} material${Re===1?"":"s"}.`:"No colored materials found.",Re===0)}function $e(be){if(!c){Y("Open a model first.",!0);return}let Re=0;for(let ot of Ye(c)){let qe=ot.material,B=Array.isArray(qe)?qe:qe?[qe]:[];for(let ln of B){let Tt=ln;typeof Tt.wireframe=="boolean"&&(Tt.wireframe=be,Re+=1)}}Y(`Wireframe ${be?"on":"off"} (${Re} material${Re===1?"":"s"}).`)}function Ct(){U.position.copy(N),V.target.set(0,0,0),V.update(),X.detach(),Y("View reset.")}function zt(be){be.traverse(Re=>{let ot=Re;ot.geometry?.dispose();let qe=ot.material;if(Array.isArray(qe))for(let B of qe)B.dispose();else qe&&qe.dispose()})}function vt(be){let ot="";for(let qe=0;qe<be.length;qe+=32768){let B=be.subarray(qe,qe+32768);ot+=String.fromCharCode(...B)}return btoa(ot)}async function An(be){let Re=be.name.split(".").pop()?.toLowerCase()??"";if(!sx.includes(Re)){Y(`Unsupported format: ${be.name}. Supported: ${sx.join(", ")}.`,!0);return}Y(`Loading ${be.name}\u2026`);let ot=await be.arrayBuffer(),qe=null;try{if(Re==="glb"||Re==="gltf"){let Xe=URL.createObjectURL(be);try{qe=await new Promise((L,I)=>{new cf().load(Xe,$=>L($.scene),void 0,I)})}finally{URL.revokeObjectURL(Xe)}}else Re==="obj"?qe=new ff().parse(new TextDecoder().decode(ot)):Re==="stl"?qe=new pe(new df().parse(ot),Pe()):Re==="ply"?qe=new pe(new mf().parse(ot),Pe()):Re==="fbx"&&(qe=new yf().parse(ot,""))}catch(Xe){if(t.signal.aborted)return;Y(`Failed to parse ${be.name}: ${String(Xe)}`,!0);return}if(!qe||t.signal.aborted)return;c&&(D.remove(c),zt(c),c=null);let B=new Kn;B.add(qe);let ln=new ai().setFromObject(B),Tt=ln.getSize(new O),ue=4/(Math.max(Tt.x,Tt.y,Tt.z)||1);B.scale.setScalar(ue);let Mn=ln.getCenter(new O).multiplyScalar(ue);B.position.sub(Mn),D.add(B),c=B,a=be,o=Re,He(B);let je=Ye(B)[0];je&&X.attach(je),C.textContent=`${be.name} \xB7 ${l.vertices.toLocaleString()} vertices \xB7 ${l.triangles.toLocaleString()} triangles`,Y(`Loaded ${be.name} (${l.triangles.toLocaleString()} triangles). Drag to orbit, click a mesh to move/rotate/scale it.`),i.invoke("model.register",{name:be.name,format:Re,sizeBytes:be.size}).then(Xe=>{!t.signal.aborted&&Xe.ok&&Y(`Loaded ${be.name} \xB7 registered server-side (${Xe.modelId}).`)}).catch(()=>{})}async function tn(){if(!c||!a){Y("Open a model first.",!0);return}k.render(D,U);let Re=k.domElement.toDataURL("image/png").slice(22),ot=new ai().setFromObject(c),qe={cameraPosition:U.position.toArray(),cameraTarget:V.target.toArray(),boundingBox:{min:ot.min.toArray(),max:ot.max.toArray()},vertexCount:l.vertices,triangleCount:l.triangles,materialColors:_e(c).slice(0,32)};d.disabled=!0;try{let B=await i.invoke("model.snapshot.submit",{name:a.name,format:o,pngBase64:Re,metadata:qe});if(t.signal.aborted)return;B.ok?Y("View captured. Now say \xAB look at the model \xBB (or \xAB regarde le mod\xE8le \xBB) and the agent will see it from this angle."):Y(`Capture failed: ${B.error??"unknown error"}`,!0)}catch(B){t.signal.aborted||Y(`Capture failed: ${String(B)}`,!0)}finally{d.disabled=!1}}let li=6;async function Xt(){if(!a){Y("Open a model first.",!0);return}if(a.size>li*1024*1024){Y(`File is ${(a.size/1024/1024).toFixed(1)} MiB \u2014 above the ${li} MiB server cap. It stays on this machine only.`,!0);return}_.disabled=!0;try{let be=new Uint8Array(await a.arrayBuffer()),Re=await i.invoke("model.upload",{name:a.name,format:o,sizeBytes:a.size,dataBase64:vt(be)});if(t.signal.aborted)return;Re.stored?Y(`Stored on the server (${Re.modelId}) \u2014 reopenable from any device with access to this OpenClaw installation.`):Y(`Server storage failed: ${Re.error??"unknown error"}`,!0)}catch(be){t.signal.aborted||Y(`Server storage failed: ${String(be)}`,!0)}finally{_.disabled=!1}}P.addEventListener("dragover",be=>{be.preventDefault(),P.classList.add("model3d-drop")}),P.addEventListener("dragleave",()=>P.classList.remove("model3d-drop")),P.addEventListener("drop",be=>{be.preventDefault(),P.classList.remove("model3d-drop");let Re=be.dataTransfer?.files?.[0];Re&&An(Re)}),Y("Open a .glb, .gltf, .obj, .stl, .ply or .fbx file (button or drag & drop).");let Pi={...t};return{update(be){Object.assign(Pi,be)},focus(){h.focus()},dispose(){r=!0,cancelAnimationFrame(s),Me.disconnect(),V.dispose(),X.dispose(),c&&zt(c),k.dispose(),u.remove()}}}})}};export{Y_e as default};
