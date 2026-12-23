var qw=Object.defineProperty;var Bo=(n,e)=>{for(var t in e)qw(n,t,{get:e[t],enumerable:!0})};function Mf(n){return n!==null&&typeof n=="object"&&!Array.isArray(n)}function Sf(n){if(!n.pluginId.trim())throw new Error("Feature contracts require a plugin id");for(let e of Object.keys(n.operations))if(!/^[a-z][a-z0-9._-]{0,127}$/u.test(e))throw new Error(`Invalid feature operation id: ${e}`);for(let e of Object.keys(n.events))if(!/^[a-z][a-z0-9_-]{0,127}$/u.test(e))throw new Error(`Invalid feature event id: ${e}`);return n}function Tf(n,e){if(e.pluginId!==n.pluginId)throw new Error("Feature contract must belong to the active browser plugin");let t=async(s,o,a={})=>{e.signal.throwIfAborted();let c=await e.request("plugins.sessionAction",{pluginId:n.pluginId,actionId:s,payload:o,...a});if(e.signal.throwIfAborted(),!Mf(c)||c.ok!==!0)throw new Error(Mf(c)&&typeof c.error=="string"?c.error:"Feature operation returned an invalid response");return c.result},i=(s,o)=>e.onEvent(`plugin.${n.pluginId}.${s}`,a=>o(a));return{invoke:t,on:i,watch:(s,o,a)=>{if(n.operations[s]?.kind!=="query")throw new Error("Only feature queries can be watched");let c=!1,l=0,u=!1,p=e.connection.connected,h=()=>{l+=1,!(c||!e.connection.connected||u)&&(u=!0,queueMicrotask(()=>{if(u=!1,c||!e.connection.connected)return;let _=l;t(s,o,{sessionKey:a.sessionKey,agentId:a.agentId}).then(g=>{!c&&_===l&&e.connection.connected&&a.onChange(g)},g=>{!c&&_===l&&e.connection.connected&&a.onError(g instanceof Error?g:new Error(String(g)))})}))},f=a.events.map(_=>i(_,h));f.push(e.subscribe(()=>{p!==e.connection.connected&&(p=e.connection.connected,h())}));let d=()=>{c=!0,l+=1;for(let _ of f)_();e.signal.removeEventListener("abort",d)};return e.signal.addEventListener("abort",d,{once:!0}),e.signal.aborted?d():h(),d}}}var V={};Bo(V,{Assign:()=>AA,Clone:()=>IA,Create:()=>CA,Discard:()=>PA,Metrics:()=>Qi,Update:()=>NA});var Qi={assign:0,create:0,clone:0,discard:0,update:0};var I={};Bo(I,{CodePointCount:()=>aA,Counted:()=>dA,Entries:()=>xA,EntriesRegExp:()=>gA,Every:()=>uA,EveryAll:()=>pA,GraphemeCount:()=>oA,HasPropertyKey:()=>mA,IsArray:()=>Ja,IsBigInt:()=>Za,IsBoolean:()=>Mx,IsClassInstance:()=>sA,IsConstructor:()=>Qw,IsDeepEqual:()=>Af,IsEqual:()=>_t,IsFunction:()=>Sx,IsGreaterEqualThan:()=>Ex,IsGreaterThan:()=>nA,IsInteger:()=>Ef,IsLessEqualThan:()=>Tx,IsLessThan:()=>iA,IsMaxLength:()=>cA,IsMinLength:()=>lA,IsMultipleOf:()=>rA,IsNull:()=>Hl,IsNumber:()=>$l,IsObject:()=>Qa,IsObjectNotArray:()=>eA,IsString:()=>Wl,IsSymbol:()=>tA,IsUndefined:()=>wf,IsUnsafePropertyKey:()=>Ax,IsValueLike:()=>wx,Keys:()=>Vl,ShiftLeft:()=>ql,Some:()=>hA,SomeAll:()=>fA,Symbols:()=>yA,Values:()=>_A});function zo(n,e,t){return n>=e&&n<=t}function Xw(n){return n===8205}function xx(n){return zo(n,127462,127487)}function jw(n){return zo(n,65024,65039)}function Kw(n){return zo(n,768,879)||zo(n,6832,6911)||zo(n,7616,7679)||zo(n,65056,65071)}function zl(n){return n>65535?2:1}function yx(n,e){for(;e<n.length;){let t=n.codePointAt(e);if(Kw(t)||jw(t))e+=zl(t);else break}return e}function Yw(n,e){let t=n.codePointAt(e),i=e+zl(t);for(i=yx(n,i);i<n.length-1&&Xw(n.codePointAt(i));){let r=n.codePointAt(i+1);i+=1+zl(r),i=yx(n,i)}return xx(t)&&i<n.length&&xx(n.codePointAt(i))&&(i+=zl(n.codePointAt(i))),i}function _x(n){let e=0,t=0;for(;t<n.length;)t=Yw(n,t),e++;return e}function Gl(n){let e=0,t=0,i=0;for(;t<n.length;){let r=n.charCodeAt(t++)>>10;e+=+((i<<8|r)!==13879),i=r}return e}function vx(n,e){return n.length<=e||n.length<=e<<1&&Gl(n)<=e}function bx(n,e){return n.length>=e<<1||n.length>=e&&Gl(n)>=e}function Ja(n){return Array.isArray(n)}function Za(n){return _t(typeof n,"bigint")}function Mx(n){return _t(typeof n,"boolean")}function Qw(n){if(wf(n)||!Sx(n))return!1;let e=Function.prototype.toString.call(n);return!!(/^class\s/.test(e)||/\[native code\]/.test(e))}function Sx(n){return _t(typeof n,"function")}function Ef(n){return Number.isInteger(n)}function Hl(n){return _t(n,null)}function $l(n){return Number.isFinite(n)}function eA(n){return Qa(n)&&!Ja(n)}function Qa(n){return _t(typeof n,"object")&&!Hl(n)}function Wl(n){return _t(typeof n,"string")}function tA(n){return _t(typeof n,"symbol")}function wf(n){return _t(n,void 0)}function _t(n,e){return n===e}function nA(n,e){return n>e}function iA(n,e){return n<e}function Tx(n,e){return n<=e}function Ex(n,e){return n>=e}function rA(n,e){if(Za(n)||Za(e))return BigInt(n)%BigInt(e)===0n;if(!$l(n))return!0;let t=n%e;if(Ef(n))return t===0||1/e%1===0;let i=Math.abs(t);return Math.min(i,Math.abs(e)-i)<=Number.EPSILON*Math.abs(n)}function sA(n){if(!Qa(n))return!1;let e=globalThis.Object.getPrototypeOf(n);return Hl(e)?!1:_t(typeof e.constructor,"function")&&!(_t(e.constructor,globalThis.Object)||_t(e.constructor.name,"Object"))}function wx(n){return Za(n)||Mx(n)||Hl(n)||$l(n)||Wl(n)||wf(n)}function oA(n){return _x(n)}function aA(n){return Gl(n)}function cA(n,e){return vx(n,e)}function lA(n,e){return bx(n,e)}function uA(n,e,t){return n.every((i,r)=>r<e||t(i,r))}function pA(n,e,t){let i=!0;return n.forEach((r,s)=>{s>=e&&!t(r,s)&&(i=!1)}),i}function hA(n,e){return n.some((t,i)=>e(t,i))}function fA(n,e){let t=!1;return n.forEach((i,r)=>{e(i,r)&&(t=!0)}),t}function dA(n,e){return n.reduce((t,i,r)=>e(i,r)?++t:t,0)}function ql(n,e,t){return _t(n.length,0)?t():e(n[0],n.slice(1))}function Ax(n){return _t(n,"__proto__")||_t(n,"constructor")||_t(n,"prototype")}function mA(n,e){return Ax(e)?Object.prototype.hasOwnProperty.call(n,e):e in n}function gA(n){return Vl(n).map(e=>[new RegExp(`^${e}$`),n[e]])}function xA(n){return Object.entries(n)}function Vl(n){return Object.getOwnPropertyNames(n)}function yA(n){return Object.getOwnPropertySymbols(n)}function _A(n){return Object.values(n)}function vA(n,e){if(!Qa(e))return!1;let t=Vl(n);return _t(t.length,Vl(e).length)&&t.every(i=>Af(n[i],e[i]))}function bA(n,e){return Ja(e)&&_t(n.length,e.length)&&n.every((t,i)=>Af(n[i],e[i]))}function Af(n,e){return Ja(n)?bA(n,e):Qa(n)?vA(n,e):_t(n,e)}var tr={};Bo(tr,{Get:()=>wA,Reset:()=>TA,Set:()=>EA});var er={immutableTypes:!1,maxErrors:8,maxParseErrors:1,maxInstantiationCount:128,useAcceleration:!0,exactOptionalPropertyTypes:!1,enumerableKind:!1,correctiveParse:!1,unionPrioritySort:!0};function TA(){er.immutableTypes=!1,er.maxErrors=8,er.maxParseErrors=1,er.maxInstantiationCount=128,er.useAcceleration=!0,er.exactOptionalPropertyTypes=!1,er.enumerableKind=!1,er.correctiveParse=!1,er.unionPrioritySort=!0}function EA(n){for(let e of I.Keys(n)){let t=n[e];t!==void 0&&Object.defineProperty(er,e,{value:t})}}function wA(){return er}function Li(n){return[...I.Keys(n),...I.Symbols(n)]}function Rx(n,e){if(!e.has(n)){e.add(n);for(let t of Li(n)){let i=Object.getOwnPropertyDescriptor(n,t);!i||!("value"in i)||I.IsObject(i.value)&&Rx(i.value,e)}Object.freeze(n)}}function ws(n){return tr.Get().immutableTypes&&Rx(n,new WeakSet),n}function AA(n,e){Qi.assign+=1;let t={},i=Li(e),r=Li(n);for(let s of r)i.includes(s)||Object.defineProperty(t,s,Object.getOwnPropertyDescriptor(n,s));for(let s of i)Object.defineProperty(t,s,Object.getOwnPropertyDescriptor(e,s));return ws(t)}function IA(n){Qi.clone+=1;let e={};for(let t of Li(n)){if(I.IsUnsafePropertyKey(t))continue;let i=Object.getOwnPropertyDescriptor(n,t);I.IsEqual(i.enumerable,!0)?e[t]=i.value:Object.defineProperty(e,t,i)}return e}function Cx(n,e){return{...n,...e}}function RA(n,e){for(let t of Object.keys(e))Object.defineProperty(n,t,{configurable:!0,writable:!0,enumerable:!1,value:e[t]});return n}function CA(n,e,t={}){Qi.create+=1;let i=Cx(e,t),r=tr.Get().enumerableKind?Cx(i,n):RA(i,n);return ws(r)}function PA(n,e){Qi.discard+=1;let t={};for(let i of Li(n)){if(e.includes(i))continue;let r=Object.getOwnPropertyDescriptor(n,i);Object.defineProperty(t,i,r)}return ws(t)}function LA(n,e,t,i){for(let r of Li(n)){if(I.IsUnsafePropertyKey(r)||e.includes(r)||t.includes(r))continue;let s=Object.getOwnPropertyDescriptor(n,r);Object.defineProperty(i,r,s)}}function DA(n,e,t){let i=tr.Get().enumerableKind;for(let r of e)I.IsUnsafePropertyKey(r)||Object.defineProperty(t,r,{configurable:!0,writable:!0,enumerable:i,value:n[r]})}function OA(n,e,t){for(let i of e)I.IsUnsafePropertyKey(i)||Object.defineProperty(t,i,{configurable:!0,enumerable:!0,writable:!0,value:n[i]})}function NA(n,e,t){Qi.update+=1;let i={},r=Li(e),s=Li(t);return LA(n,r,s,i),DA(e,r,i),OA(t,s,i),ws(i)}function Ce(n,e){return I.IsObject(n)&&I.HasPropertyKey(n,"~kind")&&I.IsEqual(n["~kind"],e)}function xn(n){return I.IsObject(n)}function Oe(n,e,t){return V.Create({"~kind":"Deferred"},{type:"deferred",action:n,parameters:e,options:t},{})}function As(n){return Ce(n,"Deferred")}function vr(n,e){return V.Update(n,{"~readonly":!0},e)}function Px(n,e,t,i){let r=ce(n,e,t);return vr(r,i)}function br(n,e){return V.Update(n,{"~optional":!0},e)}function Lx(n,e,t,i){let r=ce(n,e,t);return br(r,i)}function Di(n,e){return V.Create({"~kind":"Array"},{type:"array",items:n},e)}function qt(n){return Ce(n,"Array")}function Xl(n){return V.Discard(n,["~kind","type","items"])}function Mr(n,e,t={}){return V.Create({"~kind":"Constructor"},{type:"constructor",parameters:n,instanceType:e},t)}function Tn(n){return Ce(n,"Constructor")}function Dx(n){return V.Discard(n,["~kind","type","parameters","instanceType"])}function Sr(n,e,t={}){return V.Create({"~kind":"Function"},{type:"function",parameters:n,returnType:e},t)}function En(n){return Ce(n,"Function")}function Ox(n){return V.Discard(n,["~kind","type","parameters","returnType"])}function es(n,e){return V.Create({"~kind":"Ref"},{$ref:n},e)}function pn(n){return Ce(n,"Ref")}function Is(n,e){return V.Create({"~kind":"Generic"},{type:"generic",parameters:n,expression:e})}function Go(n){return Ce(n,"Generic")}function Vo(n){return V.Create({"~kind":"Any"},{},n)}function Kt(n){return Ce(n,"Any")}var Nx="(?!)";function Ct(n){return V.Create({"~kind":"Never"},{not:{}},n)}function nr(n){return Ce(n,"Never")}function Tr(n,e={}){return Oe("AddOptional",[n],e)}function jl(n,e={}){return br(n,e)}function Fx(n){return jl(n)}function Pn(n){return xn(n)&&I.HasPropertyKey(n,"~optional")}function Ux(n){return I.Keys(n).filter(e=>!Pn(n[e]))}function Kl(n){return I.Keys(n)}function Yl(n){return I.Values(n)}function qe(n,e={}){let t=Ux(n),i=t.length>0?{required:t}:{};return V.Create({"~kind":"Object"},{type:"object",...i,properties:n},e)}function St(n){return Ce(n,"Object")}function kx(n){return V.Discard(n,["~kind","type","properties","required"])}function Ln(n){return V.Create({"~kind":"Unknown"},{},n)}function sn(n){return Ce(n,"Unknown")}function Er(n,e,t){let i=I.Keys(n).reduce((r,s)=>({...r,[s]:V.Update(n[s],{},{$id:s})}),{});return V.Create({"~kind":"Cyclic"},{$defs:i,$ref:e},t)}function Gn(n){return Ce(n,"Cyclic")}function Bx(n){return V.Update(n,{"~unsafe":null},{})}function Zl(n){return I.IsObjectNotArray(n)&&I.HasPropertyKey(n,"~unsafe")&&I.IsNull(n["~unsafe"])}var wr={};Bo(wr,{Match:()=>FA});function FA(n,e){return e[n.length]?.(...n)??(()=>{throw Error("Invalid Arguments")})()}function ec(...n){let[e,t]=wr.Match(n,{2:(i,r)=>[i,r,r],1:i=>[i,Ln(),Ln()]});return V.Create({"~kind":"Infer"},{type:"infer",name:e,extends:t},{})}function on(n){return Ce(n,"Infer")}function io(n,e,t,i={}){return V.Create({"~kind":"Dependent"},{if:n,then:e,else:t},i)}function Jt(n){return Ce(n,"Dependent")}function zx(n){return V.Discard(n,["~kind","if","then","else"])}function Gx(n){return I.IsObjectNotArray(n)}function Vx(n){return I.Keys(n).filter(t=>isNaN(t)).reduce((t,i)=>[...t,n[i]],[])}function Hx(n){return I.IsString(n)||I.IsNumber(n)}function $x(n,e){let t=Gx(n)?Vx(n):n;return V.Create({"~kind":"Enum"},{enum:t},e)}function Vn(n){return Ce(n,"Enum")}function ci(n,e={}){return V.Create({"~kind":"Intersect"},{allOf:n},e)}function pt(n){return Ce(n,"Intersect")}function Wx(n){return V.Discard(n,["~kind","allOf"])}function yn(){throw new Error("Unreachable")}var qx=new Float64Array(1),hz=new DataView(qx.buffer),fz=new Uint8Array(qx.buffer);var dz=new TextEncoder;var tc=class{constructor(e,t){this.type=e,this.decode=t}Encode(e){let t=this.type,i=Jl(t)?o=>this.decode(t["~codec"].decode(o)):this.decode,r=Jl(t)?o=>t["~codec"].encode(e(o)):e,s={decode:i,encode:r};return V.Update(this.type,{"~codec":s},{})}},nc=class{constructor(e){this.type=e}Decode(e){return new tc(this.type,e)}};function Ql(n){return new nc(n)}function jx(n,e){return Ql(n).Decode(e).Encode(()=>{throw Error("Encode not implemented")})}function Kx(n,e){return Ql(n).Decode(()=>{throw Error("Decode not implemented")}).Encode(e)}function Jl(n){return xn(n)&&I.HasPropertyKey(n,"~codec")&&I.IsObject(n["~codec"])&&I.HasPropertyKey(n["~codec"],"encode")&&I.HasPropertyKey(n["~codec"],"decode")}function Yx(n){return Ho(n)}function ro(n){return xn(n)&&I.HasPropertyKey(n,"~immutable")}function Ar(n,e={}){return Oe("AddReadonly",[n],e)}function eu(n,e={}){return vr(n,e)}function Zx(n){return eu(n)}function ts(n){return xn(n)&&I.HasPropertyKey(n,"~readonly")}function zA(n,e){let t=If(n)?[...n["~refine"],e]:[e];return V.Update(n,{"~refine":t},{})}function Jx(...n){let[e,t,i]=wr.Match(n,{3:(r,s,o)=>[r,s,o],2:(r,s)=>[r,s,()=>"Refine Error"]});return zA(e,{check:t,error:i})}function GA(n){return I.IsObjectNotArray(n)&&I.HasPropertyKey(n,"check")&&I.HasPropertyKey(n,"error")&&I.IsFunction(n.check)&&I.IsFunction(n.error)}function If(n){return xn(n)&&I.HasPropertyKey(n,"~refine")&&I.IsArray(n["~refine"])&&I.Every(n["~refine"],0,e=>GA(e))}var Qx="-?(?:0|[1-9][0-9]*)n";function ic(n){return V.Create({"~kind":"BigInt"},{type:"bigint"},n)}function Ir(n){return Ce(n,"BigInt")}function tu(n){return V.Create({"~kind":"Boolean"},{type:"boolean"},n)}function zi(n){return Ce(n,"Boolean")}function rc(n){return V.Create({"~kind":"Identifier"},{name:n})}function e0(n){return Ce(n,"Identifier")}var nu="-?(?:0|[1-9][0-9]*)";function so(n){return V.Create({"~kind":"Integer"},{type:"integer"},n)}function Jn(n){return Ce(n,"Integer")}var Rf=class extends Error{constructor(e){super("Invalid Literal value"),Object.defineProperty(this,"cause",{value:{value:e},writable:!1,configurable:!1,enumerable:!1})}};function VA(n){return I.IsBigInt(n)?"bigint":I.IsBoolean(n)?"boolean":I.IsNumber(n)?"number":I.IsString(n)?"string":(()=>{throw new Rf(n)})()}function ht(n,e){return V.Create({"~kind":"Literal"},{type:VA(n),const:n},e)}function iu(n){return I.IsBigInt(n)||I.IsBoolean(n)||I.IsNumber(n)||I.IsString(n)}function t0(n){return Et(n)&&I.IsNumber(n.const)}function n0(n){return Et(n)&&I.IsString(n.const)}function Et(n){return Ce(n,"Literal")}function $o(n){return V.Create({"~kind":"Null"},{type:"null"},n)}function Wo(n){return Ce(n,"Null")}var ru="-?(?:0|[1-9][0-9]*)(?:\\.[0-9]+)?";function bi(n){return V.Create({"~kind":"Number"},{type:"number"},n)}function hn(n){return Ce(n,"Number")}function qo(n){return V.Create({"~kind":"Symbol"},{type:"symbol"},n)}function Rs(n){return Ce(n,"Symbol")}function oo(...n){let[e,t,i]=wr.Match(n,{3:(r,s,o)=>[r,s,o],2:(r,s)=>[r,s,s],1:r=>[r,Ln(),Ln()]});return V.Create({"~kind":"Parameter"},{name:e,extends:t,equals:i},{})}function i0(n){return Ce(n,"Parameter")}var su=".*";function Gi(n){return V.Create({"~kind":"String"},{type:"string"},n)}function Qn(n){return Ce(n,"String")}function rt(n,e={}){return V.Create({"~kind":"Union"},{anyOf:n},e)}function De(n){return Ce(n,"Union")}function r0(n){return V.Discard(n,["~kind","anyOf"])}function sc(n){let e=s0(n);return I.IsEqual(e.length,2)?e[0]:[]}function HA(n){return!0}function o0(n){return I.ShiftLeft(n,(e,t)=>$A(e)?o0(t):!1,()=>!0)}function a0(n){return I.IsEqual(n.length,0)?!1:o0(n)}function $A(n){return De(n)?a0(n.anyOf):Et(n)?HA(n.const):!1}function ou(n){return a0(n)}function au(n){return V.Create({"~kind":"TemplateLiteral"},{type:"string",pattern:n},{})}function c0(n,e,t=[]){return I.ShiftLeft(n,(i,r)=>c0(r,e,[...t,`${i}${e}`]),()=>t)}function WA(n,e){return I.IsEqual(n.length,0)?[`${e}`]:c0(n,e)}function l0(n,e,t=[]){return I.ShiftLeft(e,(i,r)=>l0(n,r,[...t,...u0(n,i)]),()=>t)}function u0(n,e){return De(e)?l0(n,e.anyOf):Et(e)?WA(n,e.const):yn()}function p0(n,e){return I.ShiftLeft(e,(t,i)=>p0(u0(n,t),i),()=>n)}function qA(n){return n.map(e=>ht(e))}function XA(n){let e=p0([],n),t=qA(e);return rt(t)}function jA(n){return I.IsEqual(n.length,0)?yn():I.IsEqual(n.length,1)&&Et(n[0])?n[0]:XA(n)}function Cf(n){let e=sc(n);return I.IsEqual(e.length,0)?Gi():ou(e)?jA(e):au(n)}function h0(n){let e=Cf(n);return Qt(e)?Gi():e}function li(n,e){let t="object",i={[n]:e};return V.Create({"~kind":"Record"},{type:t,patternProperties:i})}function f0(n){return li(ir,n)}function d0(n){return qe({true:n,false:n})}function fn(n,e={}){let[t,i,r]=[n,n.length,!1];return V.Create({"~kind":"Tuple"},{type:"array",additionalItems:r,items:t,minItems:i},e)}function Ut(n){return Ce(n,"Tuple")}function m0(n){return V.Discard(n,["~kind","type","items","minItems","additionalItems"])}function Pf(n){return n.reduceRight((t,i,r)=>({[r]:i,...t}),{})}function g0(n){let e=Pf(n.items);return qe(e)}function KA(n){return V.Discard(n,["~optional"])}function ao(n,e){return V.Update(KA(n),{},e)}function x0(n,e,t,i){let r=ce(n,e,t);return ao(r,i)}function YA(n){return V.Discard(n,["~readonly"])}function Xo(n,e){return V.Update(YA(n),{},e)}function y0(n,e,t,i){let r=ce(n,e,t);return Xo(r,i)}function cu(n,e){let t=ts(n)&&ts(e),i=Pn(n)&&Pn(e),r=en([n,e]),s=Xo(ao(r,{}),{});return t&&i?vr(br(s,{}),{}):t?vr(s,{}):i?br(s,{}):s}function _0(n,e){let t=ts(n)||ts(e),i=Pn(n)||Pn(e),r=Xo(ao(n,{}),{}),s=Xo(ao(e,{}),{}),o=ui([r,s]);return t&&i?vr(br(o,{}),{}):t?vr(o,{}):i?br(o,{}):o}function ZA(n,e,t){return t in n?t in e?cu(n[t],e[t]):n[t]:t in e?e[t]:Ct()}function JA(n,e){return[...new Set([...I.Keys(n),...I.Keys(e)])].reduce((r,s)=>({...r,[s]:ZA(n,e,s)}),{})}function v0(n){return St(n)?n.properties:Ut(n)?Pf(n.items):{}}function b0(n,e){let t=v0(n),i=v0(e),r=JA(t,i);return qe(r)}function QA(n,e){let t=cc(n,e);return I.IsEqual(t,ac)?n:I.IsEqual(t,lu)||I.IsEqual(t,oc)?e:Ct()}function M0(n){return St(n)||Ut(n)}function eI(n,e){let t=M0(n),i=M0(e);return t&&i?b0(n,e):t&&!i?n:!t&&i?e:QA(n,e)}function S0(n,e){return nr(n)||Kt(n)?n:sn(n)||nr(e)||Kt(e)?e:sn(e)?n:eI(n,e)}function tI(n,e){return De(n)||De(e)}function nI(n,e){let t=Vi(n),i=Vi(e);return tI(t,i)?en([t,i]):S0(t,i)}function T0(n,e,t=[]){return I.ShiftLeft(e,(i,r)=>T0(n,r,[...t,nI(i,n)]),()=>I.IsEqual(t.length,0)?[n]:t)}function E0(n,e,t=[]){return I.ShiftLeft(n,(i,r)=>E0(r,e,[...t,...lc([i],e)]),()=>t)}function lc(n,e=[]){return I.ShiftLeft(n,(t,i)=>De(t)?lc(i,E0(t.anyOf,e)):lc(i,T0(t,e)),()=>e)}function iI(n,e){let t=Hn({},n,e);return Xe.IsExtendsTrueLike(t)?[]:[n]}function w0(n,e,t=[]){return I.ShiftLeft(n,(i,r)=>w0(r,e,[...t,...iI(i,e)]),()=>t)}function uu(n,e){let t=Vi(n),i=De(t)?t.anyOf:[t],r=w0(i,e);return ui(r)}function rr(n,e,t){let i=en([n,e]),r=uu(t,n);return ui([i,r])}function ei(n,e=[]){return I.ShiftLeft(n,(t,i)=>ei(i,[...e,ht(t)]),()=>ui(e))}function en(n){let e=lc(n),t=Lf(e);return ui(t)}function Kn(n){let e=h0(n);return Vi(e)}function ui(n){let e=Lf(n);return Cs(e)}function Vi(n){return Jt(n)?rr(n.if,n.then,n.else):Vn(n)?ei(n.enum):pt(n)?en(n.allOf):Qt(n)?Kn(n.pattern):De(n)?ui(n.anyOf):n}function Cs(n){return I.IsEqual(n.length,1)?n[0]:I.IsEqual(n.length,0)?Ct():rt(n)}function A0(n,e){let t=ei(n);return Ps(t,e)}function I0(n,e){return li(Ls,e)}function R0(n,e){let t=en(n);return Ps(t,e)}function C0(n,e){return I.IsString(n)||I.IsNumber(n)?qe({[n]:e}):I.IsEqual(n,!1)?qe({false:e}):I.IsEqual(n,!0)?qe({true:e}):qe({})}function P0(n,e){return li(jo,e)}function L0(n,e){return I.HasPropertyKey(n,"pattern")&&(I.IsString(n.pattern)||n.pattern instanceof RegExp)?li(n.pattern.toString(),e):li(ir,e)}function D0(n,e){let t=sc(n);return ou(t)?Ps(Kn(n),e):li(n,e)}function rI(n){return De(n)?Ko(n.anyOf):[n]}function Ko(n,e=[]){return I.ShiftLeft(n,(t,i)=>Ko(i,[...e,...rI(t)]),()=>e)}function sI(n){return n.some(e=>Qn(e)||hn(e)||Jn(e))}function oI(n,e){return I.IsEqual(sI(n),!0)?li(ir,e):void 0}function aI(n,e){return n.reduce((t,i)=>Et(i)&&(I.IsString(i.const)||I.IsNumber(i.const))?{...t,[i.const]:e}:t,{})}function cI(n,e){let t=aI(n,e);return qe(t)}function O0(n,e){let t=Ko(n),i=oI(t,e);return xn(i)?i:cI(t,e)}function Ps(n,e){return Kt(n)?f0(e):zi(n)?d0(e):Vn(n)?A0(n.enum,e):Jn(n)?I0(n,e):pt(n)?R0(n.allOf,e):Et(n)?C0(n.const,e):hn(n)?P0(n,e):De(n)?O0(n.anyOf,e):Qn(n)?L0(n,e):Qt(n)?D0(n.pattern,e):qe({})}function Df(n,e,t){return it([n])?V.Update(Ps(n,e),{},t):pu(n,e,t)}function N0(n,e,t,i,r){let s=ce(n,e,t),o=ce(n,e,i);return Df(s,o,r)}var Ls=`^${nu}$`,jo=`^${ru}$`,ir=`^${su}$`;function pu(n,e,t={}){return Oe("Record",[n,e],t)}function hu(n,e,t={}){return Df(n,e,t)}function F0(n,e){return li(n,e)}function fu(n){return I.IsEqual(n,ir)?Gi():I.IsEqual(n,Ls)?so():I.IsEqual(n,jo)?bi():Cf(n)}function Hi(n){return I.Keys(n.patternProperties)[0]}function Yo(n){let e=Hi(n);return fu(e)}function ti(n){return n.patternProperties[Hi(n)]}function $n(n){return Ce(n,"Record")}function co(n){return V.Create({"~kind":"Rest"},{type:"rest",items:n},{})}function Ds(n){return Ce(n,"Rest")}function du(n){return V.Create({"~kind":"This"},{$ref:"#"},n)}function mu(n){return Ce(n,"This")}function Zo(n){return V.Create({"~kind":"Undefined"},{type:"undefined"},n)}function Jo(n){return Ce(n,"Undefined")}function gu(n){return V.Create({"~kind":"Void"},{type:"void"},n)}function Rr(n){return Ce(n,"Void")}function uI(n,e){return I.IsEqual(n,"Array")?Di(e[0]):I.IsEqual(n,"Capitalize")?yu(e[0]):I.IsEqual(n,"ConstructorParameters")?Su(e[0]):I.IsEqual(n,"Evaluate")?B_(e[0]):I.IsEqual(n,"Exclude")?Tu(e[0],e[1]):I.IsEqual(n,"Extract")?Eu(e[0],e[1]):I.IsEqual(n,"Index")?fc(e[0],e[1]):I.IsEqual(n,"InstanceType")?wu(e[0]):I.IsEqual(n,"Lowercase")?_u(e[0]):I.IsEqual(n,"NonNullable")?Au(e[0]):I.IsEqual(n,"Omit")?Iu(e[0],e[1]):I.IsEqual(n,"Parameters")?Ru(e[0]):I.IsEqual(n,"Partial")?Cu(e[0]):I.IsEqual(n,"Pick")?Pu(e[0],e[1]):I.IsEqual(n,"Readonly")?Lu(e[0]):I.IsEqual(n,"KeyOf")?dc(e[0]):I.IsEqual(n,"Record")?pu(e[0],e[1]):I.IsEqual(n,"Required")?Du(e[0]):I.IsEqual(n,"ReturnType")?Ou(e[0]):I.IsEqual(n,"Uncapitalize")?vu(e[0]):I.IsEqual(n,"Uppercase")?bu(e[0]):hc(es(n),e)}function lo(){throw Error("Unreachable")}function G0(n,e=[]){return I.ShiftLeft(n,(t,i)=>G0(i,[...e,t[1]]),()=>e)}function ns(n){return I.IsEqual(n.length,3)?[n[0],...G0(n[1])]:[]}function V0(n){return oo(n[0],n[2],n[4])}function H0(n){return oo(n[0],n[2],n[2])}function $0(n){return oo(n[0],Ln(),n[2])}function W0(n){return oo(n,Ln(),Ln())}function q0(n){return ns(n)}function X0(n){return n[1]}function j0(n){return ns(n)}function K0(n){return n[1]}function Y0(n){return uI(n[0],n[1])}function Z0(n){return null}function J0(n){return Gi()}function Q0(n){return bi()}function ey(n){return tu()}function ty(n){return Zo()}function ny(n){return $o()}function iy(n){return so()}function ry(n){return ic()}function sy(n){return Ln()}function oy(n){return Vo()}function ay(n){return qe({})}function cy(n){return Ct()}function ly(n){return qo()}function uy(n){return gu()}function py(n){return du()}function hy(n){return ht(BigInt(n))}function fy(n){return ht(I.IsEqual(n,"true"))}function dy(n){return ht(parseFloat(n))}function my(n){return ht(n)}function gy(n){return n[1]}function xy(n){return ht(n)}function yy(n){return I.IsEqual(n.length,3)?[n[0],n[1],...n[2]]:[n[0]]}function _y(n){return n[1]}function vy(n){return xu(n)}function by(n){return I.IsEqual(n.length,6)?io(n[1],n[3],n[5]):io(n[1],n[3],Ln())}function My(n){return n.length>0}function Sy(n){return n.reduce((e,t)=>I.IsEqual(t.length,3)?[...e,[t[1]]]:[...e,[]],[])}function Ty(n){return I.IsEqual(n.length,6)?[n[1],n[3],n[5]]:[]}function Ey(n){return I.IsArray(n)&&I.IsEqual(n.length,3)?n[1]:n}function wy(n){return I.IsEqual(n.length,2)?n[1]:[]}function U0(n,e){return e.reduce((t,i)=>{let r=i;return I.IsEqual(r.length,1)?fc(t,r[0]):I.IsEqual(r.length,0)?Di(t):lo()},n)}function k0(n,e){return I.IsEqual(e.length,3)?Mu(n,e[0],e[1],e[2]):n}function pI(n,e){return I.IsArray(e)&&I.IsEqual(e.length,0)?n:Nu(n,e)}function Ay(n){let[e,t,i,r,s]=n;return pI(k0(e?dc(U0(t,i)):U0(t,i),r),s)}function Of(n,e){return I.IsEqual(e.length,3)?(()=>{let[t,i,r]=e,s=Of(i,r);if(I.IsEqual(t,"&"))return pt(s)?ci([n,...s.allOf]):ci([n,s]);if(I.IsEqual(t,"|"))return De(s)?rt([n,...s.anyOf]):rt([n,s]);lo()})():n}function Iy(n){let[e,t]=n;return Of(e,t)}function Ry(n){let[e,t]=n;return Of(e,t)}function Cy(n){return U_(n[1])}function Py(n){return n[1]}function Ly(n){return Is(n[0],n[2])}function Dy(n){return I.IsEqual(n.length,4)?ec(n[1],n[3]):I.IsEqual(n.length,2)?ec(n[1],Ln()):lo()}function Oy(n){return`${n}`}function Ny(n){return Jn(n[3])?Ls:hn(n[3])?jo:Rs(n[3])?ir:Qn(n[3])?ir:lo()}function Fy(n){return n.length>0}function Uy(n){return n.length>0}function ky(n){let[e,t,i,r,s]=n;return{[t]:e&&i?Ar(Tr(s)):e&&!i?Ar(s):!e&&i?Tr(s):s}}function By(n){return ns(n)}function zy(n){return n.reduce((e,t)=>I.HasPropertyKey(t,Ls)||I.HasPropertyKey(t,jo)||I.HasPropertyKey(t,ir)?[e[0],V.Assign(e[1],t)]:[V.Assign(e[0],t),e[1]],[{},{}])}function Gy(n){return zy(n[1])}function Vy(n){let[e,t]=n,i=I.IsEqual(I.Keys(t).length,0)?{}:{patternProperties:t};return qe(e,i)}function Hy(n){return I.IsEqual(n.length,5)?Ar(Tr(n[4])):I.IsEqual(n.length,3)?n[2]:I.IsEqual(n.length,4)?I.IsEqual(n[2],"readonly")?Ar(n[3]):Tr(n[3]):lo()}function $y(n){if(!I.IsArray(n)||!I.IsEqual(n.length,3))return n;let[e,t,i]=n;return e&&i?Ar(Tr(t)):e&&!i?Ar(t):!e&&i?Tr(t):t}function Wy(n){return I.IsEqual(n.length,2)?co(n[1]):I.IsEqual(n.length,1)?n[0]:lo()}function qy(n){return ns(n)}function Xy(n){return fn(n[1])}function jy(n){return Ar(Tr(n[4]))}function Ky(n){return Ar(n[3])}function Yy(n){return Tr(n[3])}function Zy(n){return n[2]}function Jy(n){return I.IsEqual(n.length,2)?co(n[1]):I.IsEqual(n.length,1)?n[0]:lo()}function Qy(n){return ns(n)}function e_(n){return Sr(n[1],n[4])}function t_(n){return Mr(n[2],n[5])}function B0(n,e){return I.IsEqual(n,"remove")?k_(e):I.IsEqual(n,"add")?Ar(e):e}function n_(n){return I.IsEqual(n.length,2)&&I.IsEqual(n[0],"-")?"remove":I.IsEqual(n.length,2)&&I.IsEqual(n[0],"+")||I.IsEqual(n.length,1)?"add":"none"}function z0(n,e){return I.IsEqual(n,"remove")?F_(e):I.IsEqual(n,"add")?Tr(e):e}function i_(n){return I.IsEqual(n.length,2)&&I.IsEqual(n[0],"-")?"remove":I.IsEqual(n.length,2)&&I.IsEqual(n[0],"+")||I.IsEqual(n.length,1)?"add":"none"}function r_(n){return I.IsEqual(n.length,2)?[n[1]]:[]}function s_(n){return I.IsArray(n[6])&&I.IsEqual(n[6].length,1)?uc(rc(n[3]),n[5],n[6][0],B0(n[1],z0(n[8],n[10]))):uc(rc(n[3]),n[5],es(n[3]),B0(n[1],z0(n[8],n[10])))}function o_(n){return es(n)}function a_(n){return BigInt(n)}function c_(n){return parseFloat(n)}function l_(n){return I.IsEqual(n,"true")}function u_(n){return null}function p_(n){return{[n[0]]:n[2]}}function h_(n){return ns(n)}function hI(n){return n.reduce((e,t)=>V.Assign(e,t),{})}function f_(n){return hI(n[1])}function d_(n){return ns(n)}function m_(n){return n[1]}function g_(n){return ic()}function x_(n){return Gi()}function y_(n){return bi()}function __(n){return so()}function v_(n){return Ct()}function b_(n){return ht(n)}function M_(n){return rt(n[1])}function S_(n){return n.length===3?[...n[0],...n[2]]:n.length===1?[...n[0]]:[]}function T_(n){return[n[0],...n[1]]}function E_(n){return n[1]}function w_(n){return ns(n)}function A_(n){return I.IsEqual(n.length,2)?n[1]:[]}function I_(n){let e=n[2],t=n[3],[i,r]=n[4],s=I.IsEqual(I.Keys(r).length,0)?{}:{patternProperties:r};return{[n[1]]:Is(e,pc(t,i,s))}}function R_(n){let e=n[2],[t,i]=n[3],r=I.IsEqual(I.Keys(i).length,0)?{}:{patternProperties:i};return{[n[1]]:pc(e,t,r)}}function C_(n){return{[n[1]]:Is(n[2],n[4])}}function P_(n){return{[n[1]]:n[3]}}function L_(n){return null}function D_(n){return ns(n)}function O_(n){return n[1]}function N_(n){let[e,t]=[n[0],n[1]];return z_(V.Assign(e,zy(t)[0]))}function mc(n){return _t(n.length,2)}function ct(n,e,t){return mc(n)?e(n[0],n[1]):t()}function mI(n,e){return _t(e.indexOf(n),0)?[n,e.slice(n.length)]:[]}function Yt(n,e){for(let t=0;t<n.length;t++){let i=mI(n[t],e);if(mc(i))return i}return[]}function Nf(n,e){return Array.from({length:e-n+1},(t,i)=>String.fromCharCode(n+i))}var G_=[...Nf(97,122),...Nf(65,90)],Ff="0",Uf=Nf(49,57),Qo=[Ff,...Uf],V_=" ",ea=`
`;var Os="_",Fu=".",H_="$",Uu="-";var $_="//",W_="/*",xI="*/";function q_(n){let e=n.indexOf(xI);return _t(e,-1)?"":n.slice(e+2)}function X_(n){let e=n.indexOf(ea);return _t(e,-1)?"":n.slice(e)}function yI(n){return n.replace(/^[ \t\r\f\v]+/,"")}function ku(n){let e=yI(n);return e.startsWith(W_)?ku(q_(e.slice(2))):e.startsWith($_)?ku(X_(e.slice(2))):e}function Dn(n){let e=n.trimStart();return e.startsWith(W_)?Dn(q_(e.slice(2))):e.startsWith($_)?Dn(X_(e.slice(2))):e}function Bu(n,e){return ct(Yt([n],e),(t,i)=>[t,i],()=>["",e])}function _I(n,e){return n.includes(e)}function ta(n,e,t,i=""){return ct(Yt(n,t),(r,s)=>_I(e,r)?ta(n,e,s,i):ta(n,e,s,`${i}${r}`),()=>[i,t])}function vI(n){return Yt(Uf,n)}var bI=[...Qo,Os];function MI(n){return ta(bI,[Os],n)}function SI(n){return ct(Yt([Ff],n),(e,t)=>[e,t],()=>ct(vI(n),(e,t)=>ct(MI(t),(i,r)=>[`${e}${i}`,r],()=>[]),()=>[]))}function zu(n){return SI(Dn(n))}function TI(n){return Bu(Uu,n)}function EI(n){return ct(TI(n),(e,t)=>ct(zu(t),(i,r)=>[`${e}${i}`,r],()=>[]),()=>[])}function j_(n){return EI(Dn(n))}function wI(n){return ct(j_(n),(e,t)=>ct(Yt(["n"],t),(i,r)=>[`${e}`,r],()=>[]),()=>[])}function kf(n){return wI(n)}function Bf(n,e){return Yt([n],e)}function K(n,e){return _t(n,"")?["",e]:n.startsWith(ea)?Bf(n,ku(e)):n.startsWith(V_)?Bf(n,e):Bf(n,Dn(e))}var K_=[...G_,Os,H_];function AI(n){return Yt(K_,n)}var II=[...K_,...Qo];function Y_(n,e=""){return ct(Yt(II,n),(t,i)=>Y_(i,`${e}${t}`),()=>[e,n])}function RI(n){return ct(AI(n),(e,t)=>ct(Y_(t),(i,r)=>[`${e}${i}`,r],()=>[]),()=>[])}function tn(n){return RI(Dn(n))}var CI=[...Qo,Os];function PI(n){return mc(Yt([Fu],n))}function Z_(n){return ct(ta(CI,[Os],n),(e,t)=>_t(e,"")?[]:[e,t],()=>[])}function LI(n){return ct(Yt([Fu],n),(e,t)=>ct(Z_(t),(i,r)=>[`0${e}${i}`,r],()=>[]),()=>[])}function DI(n){return ct(zu(n),(e,t)=>ct(Yt([Fu],t),(i,r)=>ct(Z_(r),(s,o)=>[`${e}${i}${s}`,o],()=>[`${e}`,r]),()=>[`${e}`,t]),()=>[])}function OI(n){return PI(n)?LI(n):DI(n)}function J_(n){return OI(Dn(n))}function NI(n){return Bu(Uu,n)}function FI(n){return ct(NI(n),(e,t)=>ct(J_(t),(i,r)=>[`${e}${i}`,r],()=>[]),()=>[])}function Gu(n){return FI(Dn(n))}function UI(n){return _t(n,"")?[]:[n.slice(0,1),n.slice(1)]}function Q_(n,e){return ql(n,(t,i)=>e.startsWith(t)?!0:Q_(i,e),()=>!1)}function Ns(n,e,t=""){return ct(UI(e),(i,r)=>Q_(n,e)?[t,e]:Ns(n,r,`${t}${i}`),()=>[])}function kI(n,e,t){return ct(Yt([n],t),(i,r)=>ct(Ns([e],r),(s,o)=>ct(Yt([e],o),(a,c)=>[`${s}`,c],()=>[]),()=>[]),()=>[])}function BI(n,e,t){return ct(Yt([n],t),(i,r)=>ct(Ns([ea,e],r),(s,o)=>ct(Yt([e],o),(a,c)=>[`${s}`,c],()=>[]),()=>[]),()=>[])}function ev(n,e,t,i){return t?kI(n,e,Dn(i)):BI(n,e,Dn(i))}function zI(n,e){return Yt(n,e)}function GI(n,e){return ev(n,n,!1,e)}function VI(n,e){return ct(zI(n,e),(t,i)=>GI(t,`${t}${i}`),()=>[])}function Vu(n,e){return VI(n,Dn(e))}function tv(n,e){return ct(Ns(n,e),(t,i)=>_t(t,"")?[]:[t,i],()=>[])}var y=(n,e,t=()=>[])=>n.length===2?e(n):t(),$I=n=>y(y(tn(n),([e,t])=>y(K("extends",t),([i,r])=>y(vt(r),([s,o])=>y(K("=",o),([a,c])=>y(vt(c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[V0(e),t]),WI=n=>y(y(tn(n),([e,t])=>y(K("extends",t),([i,r])=>y(vt(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[H0(e),t]),qI=n=>y(y(tn(n),([e,t])=>y(K("=",t),([i,r])=>y(vt(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[$0(e),t]),XI=n=>y(tn(n),([e,t])=>[W0(e),t]),rv=n=>y(y($I(n),([e,t])=>[e,t],()=>y(WI(n),([e,t])=>[e,t],()=>y(qI(n),([e,t])=>[e,t],()=>y(XI(n),([e,t])=>[e,t],()=>[])))),([e,t])=>[e,t]),sv=(n,e=[])=>y(y(K(",",n),([t,i])=>y(rv(i),([r,s])=>[[t,r],s])),([t,i])=>sv(i,[...e,t]),()=>[e,n]),jI=n=>y(y(y(rv(n),([e,t])=>y(sv(t),([i,r])=>y(y(K(",",r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[q0(e),t]),Vf=n=>y(y(K("<",n),([e,t])=>y(jI(t),([i,r])=>y(K(">",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[X0(e),t]),ov=(n,e=[])=>y(y(K(",",n),([t,i])=>y(vt(i),([r,s])=>[[t,r],s])),([t,i])=>ov(i,[...e,t]),()=>[e,n]),KI=n=>y(y(y(vt(n),([e,t])=>y(ov(t),([i,r])=>y(y(K(",",r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[j0(e),t]),YI=n=>y(y(K("<",n),([e,t])=>y(KI(t),([i,r])=>y(K(">",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[K0(e),t]),ZI=n=>y(y(tn(n),([e,t])=>y(YI(t),([i,r])=>[[e,i],r])),([e,t])=>[Y0(e),t]),av=n=>y(y(y(K(";",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[Z0(e),t]),cv=n=>y(K("string",n),([e,t])=>[J0(e),t]),lv=n=>y(K("number",n),([e,t])=>[Q0(e),t]),JI=n=>y(K("boolean",n),([e,t])=>[ey(e),t]),QI=n=>y(K("undefined",n),([e,t])=>[ty(e),t]),e1=n=>y(K("null",n),([e,t])=>[ny(e),t]),uv=n=>y(K("integer",n),([e,t])=>[iy(e),t]),t1=n=>y(K("bigint",n),([e,t])=>[ry(e),t]),n1=n=>y(K("unknown",n),([e,t])=>[sy(e),t]),i1=n=>y(K("any",n),([e,t])=>[oy(e),t]),r1=n=>y(K("object",n),([e,t])=>[ay(e),t]),s1=n=>y(K("never",n),([e,t])=>[cy(e),t]),pv=n=>y(K("symbol",n),([e,t])=>[ly(e),t]),o1=n=>y(K("void",n),([e,t])=>[uy(e),t]),a1=n=>y(K("this",n),([e,t])=>[py(e),t]),c1=n=>y(y(K("${",n),([e,t])=>y(vt(t),([i,r])=>y(K("}",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[gy(e),t]),zf=n=>y(Ns(["${","`"],n),([e,t])=>[xy(e),t]),hv=n=>y(y(y(zf(n),([e,t])=>y(c1(t),([i,r])=>y(hv(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y(y(zf(n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y(y(zf(n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>[]))),([e,t])=>[yy(e),t]),Hf=n=>y(y(K("`",n),([e,t])=>y(hv(t),([i,r])=>y(K("`",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[_y(e),t]),l1=n=>y(Hf(n),([e,t])=>[vy(e),t]),u1=n=>y(y(y(K("if",n),([e,t])=>y(vt(t),([i,r])=>y(K("then",r),([s,o])=>y(vt(o),([a,c])=>y(K("else",c),([l,u])=>y(vt(u),([p,h])=>[[e,i,s,a,l,p],h])))))),([e,t])=>[e,t],()=>y(y(K("if",n),([e,t])=>y(vt(t),([i,r])=>y(K("then",r),([s,o])=>y(vt(o),([a,c])=>[[e,i,s,a],c])))),([e,t])=>[e,t],()=>[])),([e,t])=>[by(e),t]),p1=n=>y(kf(n),([e,t])=>[hy(e),t]),h1=n=>y(y(K("true",n),([e,t])=>[e,t],()=>y(K("false",n),([e,t])=>[e,t],()=>[])),([e,t])=>[fy(e),t]),f1=n=>y(Gu(n),([e,t])=>[dy(e),t]),d1=n=>y(Vu(["'",'"'],n),([e,t])=>[my(e),t]),m1=n=>y(y(y(K("keyof",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[My(e),t]),fv=(n,e=[])=>y(y(y(K("[",n),([t,i])=>y(vt(i),([r,s])=>y(K("]",s),([o,a])=>[[t,r,o],a]))),([t,i])=>[t,i],()=>y(y(K("[",n),([t,i])=>y(K("]",i),([r,s])=>[[t,r],s])),([t,i])=>[t,i],()=>[])),([t,i])=>fv(i,[...e,t]),()=>[e,n]),g1=n=>y(fv(n),([e,t])=>[Sy(e),t]),x1=n=>y(y(y(K("extends",n),([e,t])=>y(vt(t),([i,r])=>y(K("?",r),([s,o])=>y(vt(o),([a,c])=>y(K(":",c),([l,u])=>y(vt(u),([p,h])=>[[e,i,s,a,l,p],h])))))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[Ty(e),t]),y1=n=>y(y(y(K("(",n),([e,t])=>y(vt(t),([i,r])=>y(K(")",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y(cv(n),([e,t])=>[e,t],()=>y(lv(n),([e,t])=>[e,t],()=>y(JI(n),([e,t])=>[e,t],()=>y(QI(n),([e,t])=>[e,t],()=>y(e1(n),([e,t])=>[e,t],()=>y(uv(n),([e,t])=>[e,t],()=>y(t1(n),([e,t])=>[e,t],()=>y(n1(n),([e,t])=>[e,t],()=>y(i1(n),([e,t])=>[e,t],()=>y(r1(n),([e,t])=>[e,t],()=>y(s1(n),([e,t])=>[e,t],()=>y(pv(n),([e,t])=>[e,t],()=>y(o1(n),([e,t])=>[e,t],()=>y(a1(n),([e,t])=>[e,t],()=>y(p1(n),([e,t])=>[e,t],()=>y(h1(n),([e,t])=>[e,t],()=>y(f1(n),([e,t])=>[e,t],()=>y(d1(n),([e,t])=>[e,t],()=>y(l1(n),([e,t])=>[e,t],()=>y(u1(n),([e,t])=>[e,t],()=>y(R1(n),([e,t])=>[e,t],()=>y(L1(n),([e,t])=>[e,t],()=>y(k1(n),([e,t])=>[e,t],()=>y(U1(n),([e,t])=>[e,t],()=>y(V1(n),([e,t])=>[e,t],()=>y(ZI(n),([e,t])=>[e,t],()=>y(H1(n),([e,t])=>[e,t],()=>[])))))))))))))))))))))))))))),([e,t])=>[Ey(e),t]),_1=n=>y(y(y(K("with",n),([e,t])=>y(Cv(t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[wy(e),t]),dv=n=>y(y(m1(n),([e,t])=>y(y1(t),([i,r])=>y(g1(r),([s,o])=>y(x1(o),([a,c])=>y(_1(c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[Ay(e),t]),mv=n=>y(y(y(K("&",n),([e,t])=>y(dv(t),([i,r])=>y(mv(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[e,t]),gv=n=>y(y(dv(n),([e,t])=>y(mv(t),([i,r])=>[[e,i],r])),([e,t])=>[Iy(e),t]),xv=n=>y(y(y(K("|",n),([e,t])=>y(gv(t),([i,r])=>y(xv(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[e,t]),Hu=n=>y(y(gv(n),([e,t])=>y(xv(t),([i,r])=>[[e,i],r])),([e,t])=>[Ry(e),t]),v1=n=>y(y(K("readonly",n),([e,t])=>y(Hu(t),([i,r])=>[[e,i],r])),([e,t])=>[Cy(e),t]),b1=n=>y(y(K("|",n),([e,t])=>y(Hu(t),([i,r])=>[[e,i],r])),([e,t])=>[Py(e),t]),M1=n=>y(y(Vf(n),([e,t])=>y(K("=",t),([i,r])=>y(vt(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[Ly(e),t]),S1=n=>y(y(y(K("infer",n),([e,t])=>y(tn(t),([i,r])=>y(K("extends",r),([s,o])=>y(Hu(o),([a,c])=>[[e,i,s,a],c])))),([e,t])=>[e,t],()=>y(y(K("infer",n),([e,t])=>y(tn(t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>[])),([e,t])=>[Dy(e),t]),vt=n=>y(y(S1(n),([e,t])=>[e,t],()=>y(b1(n),([e,t])=>[e,t],()=>y(v1(n),([e,t])=>[e,t],()=>y(Hu(n),([e,t])=>[e,t],()=>[])))),([e,t])=>[e,t]),T1=n=>y(Gu(n),([e,t])=>[Oy(e),t]),E1=n=>y(tn(n),([e,t])=>[e,t]),w1=n=>y(Vu(["'",'"'],n),([e,t])=>[e,t]),A1=n=>y(y(K("[",n),([e,t])=>y(tn(t),([i,r])=>y(K(":",r),([s,o])=>y(y(uv(o),([a,c])=>[a,c],()=>y(lv(o),([a,c])=>[a,c],()=>y(cv(o),([a,c])=>[a,c],()=>y(pv(o),([a,c])=>[a,c],()=>[])))),([a,c])=>y(K("]",c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[Ny(e),t]),yv=n=>y(y(T1(n),([e,t])=>[e,t],()=>y(E1(n),([e,t])=>[e,t],()=>y(w1(n),([e,t])=>[e,t],()=>y(A1(n),([e,t])=>[e,t],()=>[])))),([e,t])=>[e,t]),_v=n=>y(y(y(K("readonly",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[Fy(e),t]),vv=n=>y(y(y(K("?",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[Uy(e),t]),bv=n=>y(y(_v(n),([e,t])=>y(yv(t),([i,r])=>y(vv(r),([s,o])=>y(K(":",o),([a,c])=>y(vt(c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[ky(e),t]),$u=n=>y(y(y(K(",",n),([e,t])=>y(K(`
`,t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(K(";",n),([e,t])=>y(K(`
`,t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(K(",",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y(y(K(";",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y(y(K(`
`,n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>[]))))),([e,t])=>[e,t]),Mv=(n,e=[])=>y(y($u(n),([t,i])=>y(bv(i),([r,s])=>[[t,r],s])),([t,i])=>Mv(i,[...e,t]),()=>[e,n]),I1=n=>y(y(y(bv(n),([e,t])=>y(Mv(t),([i,r])=>y(y($u(r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[By(e),t]),$f=n=>y(y(K("{",n),([e,t])=>y(I1(t),([i,r])=>y(K("}",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[Gy(e),t]),R1=n=>y($f(n),([e,t])=>[Vy(e),t]),C1=n=>y(y(y(tn(n),([e,t])=>y(K("?",t),([i,r])=>y(K(":",r),([s,o])=>y(K("readonly",o),([a,c])=>y(vt(c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[e,t],()=>y(y(tn(n),([e,t])=>y(K(":",t),([i,r])=>y(K("readonly",r),([s,o])=>y(vt(o),([a,c])=>[[e,i,s,a],c])))),([e,t])=>[e,t],()=>y(y(tn(n),([e,t])=>y(K("?",t),([i,r])=>y(K(":",r),([s,o])=>y(vt(o),([a,c])=>[[e,i,s,a],c])))),([e,t])=>[e,t],()=>y(y(tn(n),([e,t])=>y(K(":",t),([i,r])=>y(vt(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>[])))),([e,t])=>[Hy(e),t]),nv=n=>y(y(C1(n),([e,t])=>[e,t],()=>y(y(_v(n),([e,t])=>y(vt(t),([i,r])=>y(vv(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>[])),([e,t])=>[$y(e),t]),Sv=n=>y(y(y(K("...",n),([e,t])=>y(nv(t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(nv(n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>[])),([e,t])=>[Wy(e),t]),Tv=(n,e=[])=>y(y(K(",",n),([t,i])=>y(Sv(i),([r,s])=>[[t,r],s])),([t,i])=>Tv(i,[...e,t]),()=>[e,n]),P1=n=>y(y(y(Sv(n),([e,t])=>y(Tv(t),([i,r])=>y(y(K(",",r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[qy(e),t]),L1=n=>y(y(K("[",n),([e,t])=>y(P1(t),([i,r])=>y(K("]",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[Xy(e),t]),D1=n=>y(y(tn(n),([e,t])=>y(K("?",t),([i,r])=>y(K(":",r),([s,o])=>y(K("readonly",o),([a,c])=>y(vt(c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[jy(e),t]),O1=n=>y(y(tn(n),([e,t])=>y(K(":",t),([i,r])=>y(K("readonly",r),([s,o])=>y(vt(o),([a,c])=>[[e,i,s,a],c])))),([e,t])=>[Ky(e),t]),N1=n=>y(y(tn(n),([e,t])=>y(K("?",t),([i,r])=>y(K(":",r),([s,o])=>y(vt(o),([a,c])=>[[e,i,s,a],c])))),([e,t])=>[Yy(e),t]),F1=n=>y(y(tn(n),([e,t])=>y(K(":",t),([i,r])=>y(vt(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[Zy(e),t]),iv=n=>y(y(D1(n),([e,t])=>[e,t],()=>y(O1(n),([e,t])=>[e,t],()=>y(N1(n),([e,t])=>[e,t],()=>y(F1(n),([e,t])=>[e,t],()=>[])))),([e,t])=>[e,t]),Ev=n=>y(y(y(K("...",n),([e,t])=>y(iv(t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(iv(n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>[])),([e,t])=>[Jy(e),t]),wv=(n,e=[])=>y(y(K(",",n),([t,i])=>y(Ev(i),([r,s])=>[[t,r],s])),([t,i])=>wv(i,[...e,t]),()=>[e,n]),Av=n=>y(y(y(Ev(n),([e,t])=>y(wv(t),([i,r])=>y(y(K(",",r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[Qy(e),t]),U1=n=>y(y(K("(",n),([e,t])=>y(Av(t),([i,r])=>y(K(")",r),([s,o])=>y(K("=>",o),([a,c])=>y(vt(c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[e_(e),t]),k1=n=>y(y(K("new",n),([e,t])=>y(K("(",t),([i,r])=>y(Av(r),([s,o])=>y(K(")",o),([a,c])=>y(K("=>",c),([l,u])=>y(vt(u),([p,h])=>[[e,i,s,a,l,p],h])))))),([e,t])=>[t_(e),t]),B1=n=>y(y(y(K("+",n),([e,t])=>y(K("readonly",t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(K("-",n),([e,t])=>y(K("readonly",t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(K("readonly",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])))),([e,t])=>[n_(e),t]),z1=n=>y(y(y(K("+",n),([e,t])=>y(K("?",t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(K("-",n),([e,t])=>y(K("?",t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(K("?",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])))),([e,t])=>[i_(e),t]),G1=n=>y(y(y(K("as",n),([e,t])=>y(vt(t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[r_(e),t]),V1=n=>y(y(K("{",n),([e,t])=>y(B1(t),([i,r])=>y(K("[",r),([s,o])=>y(tn(o),([a,c])=>y(K("in",c),([l,u])=>y(vt(u),([p,h])=>y(G1(h),([f,d])=>y(K("]",d),([_,g])=>y(z1(g),([x,E])=>y(K(":",E),([v,b])=>y(vt(b),([A,S])=>y(av(S),([m,T])=>y(K("}",T),([P,C])=>[[e,i,s,a,l,p,f,_,x,v,A,m,P],C]))))))))))))),([e,t])=>[s_(e),t]),H1=n=>y(tn(n),([e,t])=>[o_(e),t]),$1=n=>y(kf(n),([e,t])=>[a_(e),t]),W1=n=>y(Gu(n),([e,t])=>[c_(e),t]),q1=n=>y(y(K("true",n),([e,t])=>[e,t],()=>y(K("false",n),([e,t])=>[e,t],()=>[])),([e,t])=>[l_(e),t]),X1=n=>y(Vu(['"',"'"],n),([e,t])=>[e,t]),j1=n=>y(K("null",n),([e,t])=>[u_(e),t]),K1=n=>y(K("undefined",n),([e,t])=>[void 0,t]),Iv=n=>y(y(yv(n),([e,t])=>y(K(":",t),([i,r])=>y(Wf(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[p_(e),t]),Rv=(n,e=[])=>y(y($u(n),([t,i])=>y(Iv(i),([r,s])=>[[t,r],s])),([t,i])=>Rv(i,[...e,t]),()=>[e,n]),Y1=n=>y(y(y(Iv(n),([e,t])=>y(Rv(t),([i,r])=>y(y($u(r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[h_(e),t]),Cv=n=>y(y(K("{",n),([e,t])=>y(Y1(t),([i,r])=>y(K("}",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[f_(e),t]),Pv=(n,e=[])=>y(y(K(",",n),([t,i])=>y(Wf(i),([r,s])=>[[t,r],s])),([t,i])=>Pv(i,[...e,t]),()=>[e,n]),Z1=n=>y(y(y(Wf(n),([e,t])=>y(Pv(t),([i,r])=>y(y(K(",",r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[d_(e),t]),J1=n=>y(y(K("[",n),([e,t])=>y(Z1(t),([i,r])=>y(K("]",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[m_(e),t]),Wf=n=>y(y($1(n),([e,t])=>[e,t],()=>y(W1(n),([e,t])=>[e,t],()=>y(q1(n),([e,t])=>[e,t],()=>y(X1(n),([e,t])=>[e,t],()=>y(j1(n),([e,t])=>[e,t],()=>y(K1(n),([e,t])=>[e,t],()=>y(Cv(n),([e,t])=>[e,t],()=>y(J1(n),([e,t])=>[e,t],()=>[])))))))),([e,t])=>[e,t]),Q1=n=>y(K("-?(?:0|[1-9][0-9]*)n",n),([e,t])=>[g_(e),t]),eR=n=>y(K(".*",n),([e,t])=>[x_(e),t]),tR=n=>y(K("-?(?:0|[1-9][0-9]*)(?:\\.[0-9]+)?",n),([e,t])=>[y_(e),t]),nR=n=>y(K("-?(?:0|[1-9][0-9]*)",n),([e,t])=>[__(e),t]),iR=n=>y(K("(?!)",n),([e,t])=>[v_(e),t]),rR=n=>y(tv(["-?(?:0|[1-9][0-9]*)n",".*","-?(?:0|[1-9][0-9]*)(?:\\.[0-9]+)?","-?(?:0|[1-9][0-9]*)","(?!)","(",")","$","|"],n),([e,t])=>[b_(e),t]),sR=n=>y(y(Q1(n),([e,t])=>[e,t],()=>y(eR(n),([e,t])=>[e,t],()=>y(tR(n),([e,t])=>[e,t],()=>y(nR(n),([e,t])=>[e,t],()=>y(iR(n),([e,t])=>[e,t],()=>y(oR(n),([e,t])=>[e,t],()=>y(rR(n),([e,t])=>[e,t],()=>[]))))))),([e,t])=>[e,t]),oR=n=>y(y(K("(",n),([e,t])=>y(qf(t),([i,r])=>y(K(")",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[M_(e),t]),Lv=n=>y(y(y(Gf(n),([e,t])=>y(K("|",t),([i,r])=>y(Lv(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y(y(Gf(n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[]))),([e,t])=>[S_(e),t]),Gf=n=>y(y(sR(n),([e,t])=>y(qf(t),([i,r])=>[[e,i],r])),([e,t])=>[T_(e),t]),qf=n=>y(y(Lv(n),([e,t])=>[e,t],()=>y(Gf(n),([e,t])=>[e,t],()=>[])),([e,t])=>[e,t]),s0=n=>y(y(K("^",n),([e,t])=>y(qf(t),([i,r])=>y(K("$",r),([s,o])=>[[e,i,s],o]))),([e,t])=>[E_(e),t]),Dv=(n,e=[])=>y(y(K(",",n),([t,i])=>y(vt(i),([r,s])=>[[t,r],s])),([t,i])=>Dv(i,[...e,t]),()=>[e,n]),aR=n=>y(y(y(vt(n),([e,t])=>y(Dv(t),([i,r])=>y(y(K(",",r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[w_(e),t]),Ov=n=>y(y(y(K("extends",n),([e,t])=>y(aR(t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[A_(e),t]),cR=n=>y(y(K("interface",n),([e,t])=>y(tn(t),([i,r])=>y(Vf(r),([s,o])=>y(Ov(o),([a,c])=>y($f(c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[I_(e),t]),lR=n=>y(y(K("interface",n),([e,t])=>y(tn(t),([i,r])=>y(Ov(r),([s,o])=>y($f(o),([a,c])=>[[e,i,s,a],c])))),([e,t])=>[R_(e),t]),uR=n=>y(y(K("type",n),([e,t])=>y(tn(t),([i,r])=>y(Vf(r),([s,o])=>y(K("=",o),([a,c])=>y(vt(c),([l,u])=>[[e,i,s,a,l],u]))))),([e,t])=>[C_(e),t]),pR=n=>y(y(K("type",n),([e,t])=>y(tn(t),([i,r])=>y(K("=",r),([s,o])=>y(vt(o),([a,c])=>[[e,i,s,a],c])))),([e,t])=>[P_(e),t]),hR=n=>y(y(y(K("export",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[L_(e),t]),Nv=n=>y(y(y(K(";",n),([e,t])=>y(K(`
`,t),([i,r])=>[[e,i],r])),([e,t])=>[e,t],()=>y(y(K(";",n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>y(y(K(`
`,n),([e,t])=>[[e],t]),([e,t])=>[e,t],()=>[]))),([e,t])=>[e,t]),Fv=(n,e=[])=>y(y(Nv(n),([t,i])=>y(Xf(i),([r,s])=>[[t,r],s])),([t,i])=>Fv(i,[...e,t]),()=>[e,n]),fR=n=>y(y(y(Xf(n),([e,t])=>y(Fv(t),([i,r])=>y(y(Nv(r),([s,o])=>[[s],o],()=>[[],r]),([s,o])=>[[e,i,s],o]))),([e,t])=>[e,t],()=>y([[],n],([e,t])=>[e,t],()=>[])),([e,t])=>[D_(e),t]),Xf=n=>y(y(hR(n),([e,t])=>y(y(cR(t),([i,r])=>[i,r],()=>y(lR(t),([i,r])=>[i,r],()=>y(uR(t),([i,r])=>[i,r],()=>y(pR(t),([i,r])=>[i,r],()=>[])))),([i,r])=>y(av(r),([s,o])=>[[e,i,s],o]))),([e,t])=>[O_(e),t]),dR=n=>y(y(Xf(n),([e,t])=>y(fR(t),([i,r])=>[[e,i],r])),([e,t])=>[N_(e),t]),Uv=n=>y(y(dR(n),([e,t])=>[e,t],()=>y(M1(n),([e,t])=>[e,t],()=>y(vt(n),([e,t])=>[e,t],()=>[]))),([e,t])=>[e,t]);function kv(n){let e=Hf(`\`${n}\``);return I.IsEqual(e.length,2)?e[0]:yn()}function gR(n){return n.join("|")}function xR(n){return n.slice(1,n.length-1)}function yR(n,e,t){return Fs(e,`${t}${n}`)}function _R(n,e){return Fs(n,`${e}${Qx}`)}function vR(n,e){return Fs(n,`${e}${nu}`)}function bR(n,e){return Fs(n,`${e}${ru}`)}function MR(n,e){return gc(rt([ht("false"),ht("true")]),n,e)}function SR(n,e){return Fs(n,`${e}${su}`)}function TR(n,e,t){return Fs(e,`${t}${xR(n)}`)}function ER(n,e,t){let i=xc(n,{});return gc(i,e,t)}function wR(n,e,t){let i=ei(n);return gc(i,e,t)}function Bv(n,e,t,i=[]){return I.ShiftLeft(n,(r,s)=>Bv(s,e,t,[...i,gc(r,[],"")]),()=>Fs(e,`${t}(${gR(i)})`))}function gc(n,e,t){return Vn(n)?wR(n.enum,e,t):Jn(n)?vR(e,t):Et(n)?yR(n.const,e,t):Ir(n)?_R(e,t):zi(n)?MR(e,t):hn(n)?bR(e,t):Qn(n)?SR(e,t):Qt(n)?TR(n.pattern,e,t):Gv(n)?ER(n.parameters[0],e,t):De(n)?Bv(n.anyOf,e,t):Nx}function Fs(n,e){return I.ShiftLeft(n,(t,i)=>gc(t,i,e),()=>e)}function AR(n){return`^${Fs(n,"")}$`}function zv(n){let e=AR(n);return au(e)}function xc(n,e){return it(n)?V.Update(zv(n),{},e):xu(n,e)}function Vv(n,e,t,i){let r=Mi(n,e,t);return xc(r,i)}function xu(n,e={}){return Oe("TemplateLiteral",[n],e)}function Gv(n){return xn(n)&&I.HasPropertyKey(n,"action")&&I.IsEqual(n.action,"TemplateLiteral")}function Hv(n){return xc(n,{})}function IR(n){let e=kv(n);return Hv(e)}function $v(n,e={}){let t=I.IsString(n)?IR(n):Hv(n);return V.Update(t,{},e)}function Qt(n){return Ce(n,"TemplateLiteral")}var Xe={};Bo(Xe,{ExtendsFalse:()=>nt,ExtendsTrue:()=>Ee,ExtendsUnion:()=>jf,IsExtendsFalse:()=>RR,IsExtendsTrue:()=>qv,IsExtendsTrueLike:()=>Cr,IsExtendsUnion:()=>Wv,Match:()=>nn});function jf(n){return V.Create({"~kind":"ExtendsUnion"},{inferred:n})}function Wv(n){return I.IsObject(n)&&I.HasPropertyKey(n,"~kind")&&I.HasPropertyKey(n,"inferred")&&I.IsEqual(n["~kind"],"ExtendsUnion")&&I.IsObject(n.inferred)}function Ee(n){return V.Create({"~kind":"ExtendsTrue"},{inferred:n})}function qv(n){return I.IsObject(n)&&I.HasPropertyKey(n,"~kind")&&I.HasPropertyKey(n,"inferred")&&I.IsEqual(n["~kind"],"ExtendsTrue")&&I.IsObject(n.inferred)}function nt(){return V.Create({"~kind":"ExtendsFalse"},{})}function RR(n){return I.IsObject(n)&&I.HasPropertyKey(n,"~kind")&&I.IsEqual(n["~kind"],"ExtendsFalse")}function Cr(n){return Wv(n)||qv(n)}function nn(n,e,t){return Cr(n)?e(n.inferred):t()}function CR(n,e,t,i){return nn(gt(n,t,i),r=>Ee(V.Assign(V.Assign(n,r),{[e]:t})),()=>nt())}function PR(n,e){return Ee(n)}function LR(n,e,t,i,r){return nn(gt(n,e,t),s=>nn(gt(s,e,i),o=>Ee(o),()=>nt()),()=>nn(gt(n,e,r),s=>Ee(s),()=>nt()))}function DR(n,e,t){let i=ei(t);return gt(n,e,i)}function Xv(n,e,t){return I.ShiftLeft(t,(i,r)=>nn(gt(n,e,i),s=>Xv(s,e,r),()=>nt()),()=>Ee(n))}function OR(n,e,t){let i=Kn(t);return gt(n,e,i)}function jv(n,e,t){return I.ShiftLeft(t,(i,r)=>nn(gt(n,e,i),s=>Ee(s),()=>jv(n,e,r)),()=>nt())}function wt(n,e,t){return Kt(t)?PR(n,e):Jt(t)?LR(n,e,t.if,t.then,t.else):Vn(t)?DR(n,e,t.enum):on(t)?CR(n,t.name,e,t.extends):pt(t)?Xv(n,e,t.allOf):Qt(t)?OR(n,e,t.pattern):De(t)?jv(n,e,t.anyOf):sn(t)?Ee(n):nt()}function Kv(n,e,t){return on(t)?wt(n,e,t):Kt(t)?Ee(n):sn(t)?Ee(n):jf(n)}function NR(n,e){let t=ro(n),i=ro(e);return t&&i||!t&&i?!0:!(t&&!i)}function Yv(n,e,t,i){return qt(i)?NR(e,i)?gt(n,t,i.items):nt():wt(n,e,i)}function Zv(n,e,t){return Ir(t)?Ee(n):wt(n,e,t)}function Jv(n,e,t){return zi(t)?Ee(n):wt(n,e,t)}function FR(n,e,t,i,r){let s=on(i)?e:i,o=on(i)?i:e,a=Pn(e),c=Pn(i);return!a&&c?nt():nn(gt(n,s,o),l=>yc(l,t,r),()=>nt())}function UR(n,e,t,i){return I.ShiftLeft(i,(r,s)=>FR(n,e,t,r,s),()=>Pn(e)?Ee(n):nt())}function kR(n,e,t){return I.ShiftLeft(e,(i,r)=>UR(n,i,r,t),()=>Ee(n))}function yc(n,e,t){return kR(n,e,t)}function Wu(n,e,t){return Rr(t)?Ee(n):gt(n,e,t)}function Qv(n,e,t,i){return Kt(i)?Ee(n):sn(i)?Ee(n):Tn(i)?nn(yc(n,e,i.parameters),r=>Wu(r,t,i.instanceType),()=>nt()):nt()}function eb(n,e,t,i,r){return nn(gt(n,e,r),()=>gt(n,t,r),()=>gt(n,i,r))}function tb(n,e,t){let i=ei(e);return gt(n,i,t)}function nb(n,e,t,i){return Kt(i)?Ee(n):sn(i)?Ee(n):En(i)?nn(yc(n,e,i.parameters),r=>Wu(r,t,i.returnType),()=>nt()):nt()}function ib(n,e,t){return Jn(t)?Ee(n):hn(t)?Ee(n):wt(n,e,t)}function rb(n,e,t){let i=en(e);return gt(n,i,t)}function qu(n,e,t){return e===t?Ee(n):nt()}function BR(n,e,t){return Et(t)?qu(n,e,t.const):Ir(t)?Ee(n):wt(n,ht(e),t)}function zR(n,e,t){return Et(t)?qu(n,e,t.const):zi(t)?Ee(n):wt(n,ht(e),t)}function GR(n,e,t){return Et(t)?qu(n,e,t.const):hn(t)?Ee(n):wt(n,ht(e),t)}function VR(n,e,t){return Et(t)?qu(n,e,t.const):Qn(t)?Ee(n):wt(n,ht(e),t)}function sb(n,e,t){return I.IsBigInt(e.const)?BR(n,e.const,t):I.IsBoolean(e.const)?zR(n,e.const,t):I.IsNumber(e.const)?GR(n,e.const,t):I.IsString(e.const)?VR(n,e.const,t):yn()}function ob(n,e,t){return on(t)?wt(n,e,t):Ee(n)}function ab(n,e,t){return Wo(t)?Ee(n):wt(n,e,t)}function cb(n,e,t){return hn(t)?Ee(n):wt(n,e,t)}function HR(n,e,t){return Pn(e)?Pn(t)?Ee(n):nt():Ee(n)}function $R(n,e,t){return on(t)&&nr(t.extends)?nt():nn(gt(n,e,t),i=>HR(i,e,t),()=>nt())}function WR(n,e){return n.reduce((t,i)=>i in e?Cr(e[i])?{...t,...e[i].inferred}:yn():yn(),{})}function qR(n,e,t){let i={};for(let o of I.Keys(t))i[o]=o in e?$R({},e[o],t[o]):Pn(t[o])?on(t[o])?Ee(V.Assign(n,{[t[o].name]:t[o].extends})):Ee(n):nt();let r=I.Values(i).every(o=>Cr(o)),s=r?WR(I.Keys(i),i):{};return r?Ee(s):nt()}function XR(n,e,t){let i=qR(n,e,t);return Cr(i)?Ee(V.Assign(n,i.inferred)):nt()}function jR(n,e,t){return XR(n,e,t)}function KR(n,e){return I.Keys(e).reduce((t,i)=>({...t,[i]:I.HasPropertyKey(n,i)?De(t[i])?rt([...t[i].anyOf,e[i]]):rt([n[i],e[i]]):e[i]}),n)}function lb(n,e,t,i){return I.ShiftLeft(e,(r,s)=>nn(gt({},n[r],t),o=>lb(n,s,t,KR(i,o)),()=>nt()),()=>Ee(i))}function YR(n,e,t,i){let r=I.Keys(e);return lb(e,r,i,n)}function ub(n,e,t){return $n(t)?YR(n,e,Hi(t),ti(t)):St(t)?jR(n,e,t.properties):wt(n,qe(e),t)}function ZR(n,e){return I.IsEqual(I.Keys(e).length,0)?Ee(n):nt()}function JR(n,e,t,i,r){return gt(n,t,r)}function pb(n,e,t,i){return $n(i)?JR(n,fu(e),t,fu(Hi(i)),ti(i)):St(i)?ZR(n,i.properties):Kt(i)?Ee(n):sn(i)?Ee(n):nt()}function hb(n,e,t){return Qn(t)?Ee(n):wt(n,e,t)}function fb(n,e,t){return Rs(t)?Ee(n):wt(n,e,t)}function db(n,e,t){let i=Kn(e);return gt(n,i,t)}function Kf(n,e){return V.Create({"~kind":"Inferrable"},{name:n,type:e},{})}function _c(n){return I.IsObject(n)&&I.HasPropertyKey(n,"~kind")&&I.HasPropertyKey(n,"name")&&I.HasPropertyKey(n,"type")&&I.IsEqual(n["~kind"],"Inferrable")&&I.IsString(n.name)&&I.IsObject(n.type)}function Yf(n){return Ds(n)?on(n.items)?qt(n.items.extends)?Kf(n.items.name,n.items.extends.items):sn(n.items.extends)?Kf(n.items.name,n.items.extends):void 0:yn():void 0}function Xu(n){return on(n)?Kf(n.name,n.extends):void 0}function mb(n,e){let t=[];for(let i of n){if(!Cr(gt({},i,e)))return;t.push(i)}return t}function gb(n,e,t,i){let r=mb(t,i);return I.IsArray(r)?Ee(V.Assign(n,{[e]:fn(r)})):nt()}function ju(n,e,t,i){let r=mb(t,i);return I.IsArray(r)?Ee(V.Assign(n,{[e]:rt(r)})):nt()}function QR(n){return[...n].reverse()}function Zf(n,e){return e?QR(n):n}function eC(n){let e=n.length>0?n[0]:void 0,t=xn(e)?Yf(e):void 0;return xn(t)}function tC(n,e,t,i,r,s){return nn(gt(n,t,r),o=>xb(o,e,i,s),()=>nt())}function nC(n,e,t,i,r){let s=Yf(i);return _c(s)?gb(n,s.name,Zf(t,e),s.type):I.ShiftLeft(t,(o,a)=>tC(n,e,o,a,i,r),()=>nt())}function iC(n,e,t,i){return I.ShiftLeft(i,(r,s)=>nC(n,e,t,r,s),()=>I.IsEqual(t.length,0)?Ee(n):nt())}function xb(n,e,t,i){return iC(n,e,t,i)}function rC(n,e,t){let i=Us(n,Rt([],[]),t),r=eC(i);return xb(n,r,Zf(e,r),Zf(i,r))}function sC(n,e,t){for(let i of e){let r=gt(n,i,t);if(!Cr(r))return r;n=r.inferred}return Ee(n)}function oC(n,e,t){let i=Xu(t);return _c(i)?ju(n,i.name,e,i.type):sC(n,e,t)}function yb(n,e,t){let i=Us(n,Rt([],[]),e);return Ut(t)?rC(n,i,t.items):qt(t)?oC(n,i,t.items):wt(n,fn(i),t)}function _b(n,e,t){return Rr(t)?Ee(n):Jo(t)?Ee(n):wt(n,e,t)}function vb(n,e,t){return I.ShiftLeft(t,(i,r)=>nn(gt(n,e,i),s=>Ee(s),()=>vb(n,e,r)),()=>nt())}function Jf(n,e,t){return I.ShiftLeft(e,(i,r)=>nn(vb(n,i,t),s=>Jf(s,r,t),()=>nt()),()=>Ee(n))}function bb(n,e,t){let i=Xu(t);return _c(i)?ju(n,i.name,e,i.type):De(t)?Jf(n,e,t.anyOf):Jf(n,e,[t])}function Mb(n,e,t){return on(t)?wt(n,e,t):Kt(t)?Ee(n):sn(t)?Ee(n):nt()}function Sb(n,e,t){return Rr(t)?Ee(n):wt(n,e,t)}function gt(n,e,t){return Kt(e)?Kv(n,e,t):qt(e)?Yv(n,e,e.items,t):Ir(e)?Zv(n,e,t):zi(e)?Jv(n,e,t):Tn(e)?Qv(n,e.parameters,e.instanceType,t):Jt(e)?eb(n,e.if,e.then,e.else,t):Vn(e)?tb(n,e.enum,t):En(e)?nb(n,e.parameters,e.returnType,t):Jn(e)?ib(n,e,t):pt(e)?rb(n,e.allOf,t):Et(e)?sb(n,e,t):nr(e)?ob(n,e,t):Wo(e)?ab(n,e,t):hn(e)?cb(n,e,t):St(e)?ub(n,e.properties,t):$n(e)?pb(n,Hi(e),ti(e),t):Qn(e)?hb(n,e,t):Rs(e)?fb(n,e,t):Qt(e)?db(n,e.pattern,t):Ut(e)?yb(n,e.items,t):Jo(e)?_b(n,e,t):De(e)?bb(n,e.anyOf,t):sn(e)?Mb(n,e,t):Rr(e)?Sb(n,e,t):nt()}function aC(n,e){return en([...n,qe(e)])}function Qf(n,e,t){return it(n)?V.Update(aC(n,e),{},t):pc(n,e,t)}function Tb(n,e,t,i,r){let s=Mi(n,e,t),o=vc(n,e,i);return Qf(s,o,r)}function pc(n,e,t={}){return Oe("Interface",[n,e],t)}function na(n){return xn(n)&&I.HasPropertyKey(n,"action")&&I.IsEqual(n.action,"Interface")}function Eb(n,e,t={}){return Qf(n,e,t)}function cC(n,e,t){return n.includes(t)?!0:bc([...n,t],e,e[t])}function wb(n,e,t){let i=Yl(t);return uo(n,e,i)}function uo(n,e,t){return I.ShiftLeft(t,(i,r)=>bc(n,e,i)?!0:uo(n,e,r),()=>!1)}function bc(n,e,t){return pn(t)?cC(n,e,t.$ref):qt(t)?bc(n,e,t.items):Tn(t)?uo(n,e,[...t.parameters,t.instanceType]):En(t)?uo(n,e,[...t.parameters,t.returnType]):na(t)?wb(n,e,t.parameters[1]):pt(t)?uo(n,e,t.allOf):St(t)?wb(n,e,t.properties):De(t)?uo(n,e,t.anyOf):Ut(t)?uo(n,e,t.items):$n(t)?bc(n,e,ti(t)):!1}function Ab(n,e,t){return bc(n,e,t)}function lC(n,e){return e.reduce((t,i)=>Ab([i],n,n[i])?[...t,i]:t,[])}function Ib(n){let e=Kl(n);return lC(n,e)}function uC(n,e,t){return t.includes(e)?t:e in n?Mc(n,n[e],[...t,e]):yn()}function Rb(n,e,t){let i=Yl(e);return ia(n,i,t)}function ia(n,e,t){return e.reduce((i,r)=>Mc(n,r,i),t)}function Mc(n,e,t){return pn(e)?uC(n,e.$ref,t):qt(e)?Mc(n,e.items,t):Tn(e)?ia(n,[...e.parameters,e.instanceType],t):En(e)?ia(n,[...e.parameters,e.returnType],t):na(e)?Rb(n,e.parameters[1],t):pt(e)?ia(n,e.allOf,t):St(e)?Rb(n,e.properties,t):De(e)?ia(n,e.anyOf,t):Ut(e)?ia(n,e.items,t):$n(e)?Mc(n,ti(e),t):t}function Cb(n,e,t){return Mc(n,t,[e])}function pC(n){return Vo()}function hC(n){return I.Keys(n).reduce((e,t)=>({...e,[t]:po(n[t])}),{})}function Sc(n){return n.reduce((e,t)=>[...e,po(t)],[])}function po(n){return pn(n)?pC(n.$ref):qt(n)?Di(po(n.items),Xl(n)):Tn(n)?Mr(Sc(n.parameters),po(n.instanceType)):En(n)?Sr(Sc(n.parameters),po(n.returnType)):pt(n)?ci(Sc(n.allOf)):St(n)?qe(hC(n.properties)):$n(n)?hu(Yo(n),po(ti(n))):De(n)?rt(Sc(n.anyOf)):Ut(n)?fn(Sc(n.items)):n}function fC(n,e){return e in n?po(n[e]):Ln()}function Pb(n){return fC(n.$defs,n.$ref)}function dC(n,e,t){let i=Mi(n,Rt([],[]),e),r=vc({},Rt([],[]),t);return en([...i,qe(r)])}function mC(n,e){return I.Keys(n).filter(i=>e.includes(i)).reduce((i,r)=>{let s=n[r],o=na(s)?dC(n,s.parameters[0],s.parameters[1]):s;return{...i,[r]:o}},{})}function Lb(n,e,t){let i=Cb(n,e,t),r=mC(n,i);return Er(r,e)}function Db(n,e){return e in n?pn(n[e])?Db(n,n[e].$ref):n[e]:Ct()}function Pr(n,e){return Db(n,e)}function Ob(n){return Gn(n)?Pb(n):Zl(n)?Ln():n}function Hn(n,e,t){let i=Ob(e),r=Ob(t);return gt(n,i,r)}var oc=0,Ku=1,ac=2,lu=3;function cc(n,e){let t=[Hn({},n,e),Hn({},e,n)];return Xe.IsExtendsTrueLike(t[0])&&Xe.IsExtendsTrueLike(t[1])?oc:Xe.IsExtendsTrueLike(t[0])&&Xe.IsExtendsFalse(t[1])?ac:Xe.IsExtendsFalse(t[0])&&Xe.IsExtendsTrueLike(t[1])?lu:Ku}function ed(n,e,t=[],i=e){return I.ShiftLeft(e,(r,s)=>{let o=cc(n,r);return I.IsEqual(o,ac)||I.IsEqual(o,oc)?i:I.IsEqual(o,Ku)?ed(n,s,[...t,r],i):ed(n,s,t,i)},()=>[...t,n])}function gC(n,e,t){let i=Vi(n);return Kt(i)?[i]:sn(i)?[i]:nr(i)?Yu(e,t):St(i)?Yu(e,[...t,i]):Yu(e,ed(i,t))}function Yu(n,e=[]){return I.ShiftLeft(n,(t,i)=>gC(t,i,e),()=>e)}function Lf(n){let e=Yu(n);return Ko(e)}function td(n,e){return V.Update(Vi(n),{},e)}function Nb(n,e,t,i){let r=ce(n,e,t);return td(r,i)}function Tc(n,e=[]){return As(n)&&I.IsEqual(n.action,"Conditional")?pn(n.parameters[0])?Tc(n.parameters[2],Tc(n.parameters[3],[...e,n.parameters[0].$ref])):Tc(n.parameters[2],Tc(n.parameters[3],e)):As(n)&&I.IsEqual(n.action,"Mapped")&&As(n.parameters[1])&&I.IsEqual(n.parameters[1].action,"KeyOf")&&pn(n.parameters[1].parameters[0])?[...e,n.parameters[1].parameters[0].$ref]:e}function xC(n,e){return n.reduce((t,i)=>[...t,e.includes(i.name)],[])}function kb(n,e,t=[]){return I.ShiftLeft(n,(i,r)=>I.ShiftLeft(e,(s,o)=>kb(r,o,[...t,[s,i]]),()=>t),()=>t)}function yC(n){return Qt(n)?Kn(n.pattern):Vn(n)?ei(n.enum):n}function _C(n){let e=yC(n);return De(e)?[...e.anyOf]:[e]}function vC(n,e){return n.reduce((t,i)=>[...t,[...i,e]],[])}function Fb(n,e){return e.reduce((t,i)=>[...t,...vC(n,i)],[])}function Ub(n){return n.reduce((e,t)=>I.IsEqual(t[0],!0)?Fb(e,_C(t[1])):Fb(e,[t[1]]),[[]])}function Bb(n,e,t){let i=Tc(t),r=xC(n,i),s=kb(e,r);return As(t)&&I.IsEqual(t.action,"Conditional")||As(t)&&I.IsEqual(t.action,"Mapped")?Ub(s):[e]}function bC(){return["(not-resolvable)",Ct()]}function MC(){return["(not-generic)",Ct()]}function SC(n,e,t){return[n,Is(e,t)]}function TC(n,e,t){return e in n?zb(n,e,n[e],t):bC()}function zb(n,e,t,i){return Go(t)?SC(e,t.parameters,t.expression):pn(t)?TC(n,t.$ref,i):MC()}function Gb(n,e,t){return zb(n,"(anonymous)",e,t)}function EC(n,e,t){if(on(e)||is(e)||Xe.IsExtendsTrueLike(Hn({},e,t)))return;let i={parameter:n,expect:t,actual:e};throw new Error(`Argument for parameter ${n} does not satisfy constraint`,{cause:i})}function Vb(n,e,t,i,r){let s=ce(n,e,r);return EC(t,s,i),V.Assign(n,{[t]:s})}function wC(n,e,t,i,r){let s=ce(n,Rt(e.callstack,[]),t.extends),o=ce(n,Rt(e.callstack,[]),t.equals);return I.ShiftLeft(r,(a,c)=>nd(Vb(n,e,t.name,s,a),e,i,c),()=>nd(Vb(n,e,t.name,s,o),e,i,[]))}function nd(n,e,t,i){return I.ShiftLeft(t,(r,s)=>wC(n,e,r,s,i),()=>n)}function Hb(n,e,t,i){return nd(n,e,t,i)}var id=0,rd=0;function AC(){if(!I.IsLessThan(rd,tr.Get().maxInstantiationCount))throw Error("Type instantiation is excessively deep and possibly infinite")}function IC(){AC(),rd++,id++}function RC(){id--,I.IsEqual(id,0)&&(rd=0)}function CC(n){return I.IsGreaterThan(n.callstack.length,0)?n.callstack[n.callstack.length-1]:""}function PC(n,e){return I.IsEqual(CC(n),e)}function LC(n,e){return is(n)&&pn(n.target)&&I.IsEqual(e,n.target.$ref)}function $b(n,e,t,i,r,s){IC();try{let o=Hb(n,e,i,s),a=ce(o,Rt([...e.callstack,t.$ref],e.visited),r),c=is(a)?Mi(o,Rt([],[]),a.arguments):[];return LC(a,t.$ref)?$b(n,Rt([],[]),t,i,r,c):ce(o,Rt([],[]),a)}finally{RC()}}function DC(n,e,t,i,r,s){return s.reduce((o,a)=>{let c=$b(n,e,t,i,r,a);return[...o,c]},[])}function OC(n,e,t,i,r,s){let o=Bb(i,s,r),a=DC(n,e,t,i,r,o);return I.IsEqual(a.length,1)?a[0]:ui(a)}function Zu(n,e,t,i){let r=Mi(n,e,i),s=Gb(n,t,i),o=s[0],a=s[1];return Go(a)?PC(e,o)?hc(es(o),r):OC(n,e,es(o),a.parameters,a.expression,r):hc(t,r)}function hc(n,e){return V.Create({"~kind":"Call"},{type:"call",target:n,arguments:e},{})}function Wb(n,e){return Zu({},Rt([],[]),n,e)}function is(n){return Ce(n,"Call")}function NC(n){return V.Discard(n,["~immutable"])}function qb(n,e){return V.Update(NC(n),{},e)}function Xb(n,e,t,i){let r=ce(n,e,t);return qb(r,i)}function jb(n,e){return n(e)}function Kb(n,e){return I.IsString(e)?ht(jb(n,e)):ht(e)}function Yb(n,e){let t=Kn(e);return rs(n,t)}function Zb(n,e){let t=e.map(i=>rs(n,i));return rt(t)}function rs(n,e){return Et(e)?Kb(n,e.const):Qt(e)?Yb(n,e.pattern):De(e)?Zb(n,e.anyOf):e}function yu(n,e={}){return Oe("Capitalize",[n],e)}function Jb(n,e={}){return sd(n,e)}function _u(n,e={}){return Oe("Lowercase",[n],e)}function Qb(n,e={}){return od(n,e)}function vu(n,e={}){return Oe("Uncapitalize",[n],e)}function eM(n,e={}){return ad(n,e)}function bu(n,e={}){return Oe("Uppercase",[n],e)}function tM(n,e={}){return cd(n,e)}var FC=n=>n[0].toUpperCase()+n.slice(1),UC=n=>n.toLowerCase(),kC=n=>n[0].toLowerCase()+n.slice(1),BC=n=>n.toUpperCase();function sd(n,e){return it([n])?V.Update(rs(FC,n),{},e):yu(n,e)}function od(n,e){return it([n])?V.Update(rs(UC,n),{},e):_u(n,e)}function ad(n,e){return it([n])?V.Update(rs(kC,n),{},e):vu(n,e)}function cd(n,e){return it([n])?V.Update(rs(BC,n),{},e):bu(n,e)}function nM(n,e,t,i){let r=ce(n,e,t);return sd(r,i)}function iM(n,e,t,i){let r=ce(n,e,t);return od(r,i)}function rM(n,e,t,i){let r=ce(n,e,t);return ad(r,i)}function sM(n,e,t,i){let r=ce(n,e,t);return cd(r,i)}function Mu(n,e,t,i,r={}){return Oe("Conditional",[n,e,t,i],r)}function oM(n,e,t,i,r={}){return ld({},Rt([],[]),n,e,t,i,r)}function zC(n,e,t,i,r,s){let o=Hn(n,t,i);return Xe.IsExtendsUnion(o)?rt([ce(o.inferred,e,r),ce(n,e,s)]):Xe.IsExtendsTrue(o)?ce(o.inferred,e,r):ce(n,e,s)}function ld(n,e,t,i,r,s,o){return it([t,i])?V.Update(zC(n,e,t,i,r,s),{},o):Mu(t,i,r,s,o)}function aM(n,e,t,i,r,s,o){let a=ce(n,e,t),c=ce(n,e,i);return ld(n,e,a,c,r,s,o)}function Su(n,e={}){return Oe("ConstructorParameters",[n],e)}function cM(n,e={}){return ud(n,e)}function GC(n){let e=Tn(n)?n.parameters:[],t=Us({},Rt([],[]),e);return fn(t)}function ud(n,e){return it([n])?V.Update(GC(n),{},e):Su(n,e)}function lM(n,e,t,i){let r=ce(n,e,t);return ud(r,i)}function Tu(n,e,t={}){return Oe("Exclude",[n,e],t)}function uM(n,e,t={}){return Ec(n,e,t)}function Ec(n,e,t){return it([n,e])?V.Update(uu(n,e),{},t):Tu(n,e,t)}function pM(n,e,t,i,r){let s=ce(n,e,t),o=ce(n,e,i);return Ec(s,o,r)}function Eu(n,e,t={}){return Oe("Extract",[n,e],t)}function hM(n,e,t={}){return pd(n,e,t)}function VC(n,e){let t=Hn({},n,e);return Xe.IsExtendsTrueLike(t)?[n]:[]}function fM(n,e,t=[]){return I.ShiftLeft(n,(i,r)=>fM(r,e,[...t,...VC(i,e)]),()=>t)}function dM(n,e){let t=Vi(n),i=De(t)?t.anyOf:[t],r=fM(i,e);return ui(r)}function pd(n,e,t){return it([n,e])?V.Update(dM(n,e),{},t):Eu(n,e,t)}function mM(n,e,t,i,r){let s=ce(n,e,t),o=ce(n,e,i);return pd(s,o,r)}function HC(n){return n.reduce((e,t)=>iu(t)?[...e,ht(t)]:e,[])}function ra(n){let e=HC(n);return rt(e)}function fc(n,e,t={}){return Oe("Index",[n,e],t)}function gM(n,e,t={}){let i=I.IsArray(e)?ra(e):e;return hd(n,i,t)}function xM(n,e){let t=Pr(n,e);return Oi(t)}function yM(n,e,t){let i=rr(n,e,t);return Oi(i)}function $C(n,e){let t=I.Keys(n).filter(u=>!I.HasPropertyKey(e,u)),i=I.Keys(e).filter(u=>!I.HasPropertyKey(n,u)),r=I.Keys(n).filter(u=>I.HasPropertyKey(e,u)),s=t.reduce((u,p)=>({...u,[p]:n[p]}),{}),o=i.reduce((u,p)=>({...u,[p]:e[p]}),{}),a=r.reduce((u,p)=>({...u,[p]:cu(n[p],e[p])}),{}),c=V.Assign(s,o);return V.Assign(c,a)}function _M(n){return n.reduce((e,t)=>$C(e,Oi(t)),{})}function vM(n){let e=g0(fn(n));return Oi(e)}function WC(n,e){return I.Keys(n).filter(r=>r in e).reduce((r,s)=>({...r,[s]:_0(n[s],e[s])}),{})}function bM(n,e){return I.ShiftLeft(n,(t,i)=>bM(i,WC(e,Oi(t))),()=>e)}function MM(n){return I.ShiftLeft(n,(e,t)=>bM(t,Oi(e)),()=>yn())}function Oi(n){return Gn(n)?xM(n.$defs,n.$ref):Jt(n)?yM(n.if,n.then,n.else):pt(n)?_M(n.allOf):De(n)?MM(n.anyOf):Ut(n)?vM(n.items):St(n)?n.properties:{}}function sa(n){let e=Oi(n);return qe(e)}var qC=new RegExp("^(?:0|[1-9][0-9]*)$");function oa(n){let e=`${n}`;return qC.test(e)?parseInt(e):n}function XC(n){return ht(oa(n))}function SM(n){return n.map(e=>TM(e))}function TM(n){return pt(n)?ci(SM(n.allOf)):De(n)?rt(SM(n.anyOf)):Et(n)?XC(n.const):n}function EM(n,e){let t=TM(e),i=Hn({},t,bi());return Xe.IsExtendsTrueLike(i)?n:Et(e)&&I.IsEqual(e.const,"length")?bi():Ct()}function wM(n,e){let t=Pr(n,e);return Si(t)}function AM(n,e,t){let i=rr(n,e,t);return Si(i)}function IM(n){let e=ei(n);return Si(e)}function RM(n){let e=en(n);return Si(e)}function CM(n){return[`${n}`]}function PM(n){let e=Kn(n);return Si(e)}function LM(n){return n.reduce((e,t)=>[...e,...Si(t)],[])}function Si(n){return Gn(n)?wM(n.$defs,n.$ref):Jt(n)?AM(n.if,n.then,n.else):Vn(n)?IM(n.enum):pt(n)?RM(n.allOf):Et(n)?CM(n.const):Qt(n)?PM(n.pattern):De(n)?LM(n.anyOf):[]}function aa(n){return Si(n)}function wc(n,e){return e.map(t=>Ac(n,t))}function Ac(n,e){return qt(e)?Di(Ac(n,e.items)):Tn(e)?Mr(wc(n,e.parameters),Ac(n,e.instanceType)):En(e)?Sr(wc(n,e.parameters),Ac(n,e.returnType)):Ut(e)?fn(wc(n,e.items)):De(e)?rt(wc(n,e.anyOf)):pt(e)?ci(wc(n,e.allOf)):mu(e)?qe(n):e}function DM(n,e){return Ac(n,e)}function jC(n,e){let t=e in n?n[e]:Ct();return DM(n,t)}function OM(n,e){return e.reduce((t,i)=>[...t,jC(n,i)],[])}function KC(n,e){let t=aa(e),i=OM(n,t);return ui(i)}var YC=new RegExp(Ls);function ZC(n){return n.filter(t=>YC.test(t))}function JC(n){let e=Kl(n),t=ZC(e),i=OM(n,t);return ui(i)}function NM(n,e){return hn(e)?JC(n):KC(n,e)}function QC(n){return ht(oa(n))}function FM(n){return n.map(e=>fd(e))}function fd(n){return pt(n)?ci(FM(n.allOf)):De(n)?rt(FM(n.anyOf)):Et(n)?QC(n.const):n}function eP(n,e){return n.reduceRight((t,i,r)=>{let s=Hn({},ht(r),e);return Xe.IsExtendsTrueLike(s)?[i,...t]:t},[])}function tP(n,e){let t=fd(e),i=eP(n,t);return Cs(i)}function nP(n){return Cs(n)}function UM(n,e){return Et(e)&&I.IsEqual(e.const,"length")?ht(n.length):hn(e)||Jn(e)?nP(n):tP(n,e)}function kM(n,e){return qt(n)?EM(n.items,e):St(n)?NM(n.properties,e):Ut(n)?UM(n.items,e):Ct()}function iP(n){return Gn(n)||Jt(n)||pt(n)||De(n)?sa(n):n}function hd(n,e,t){return it([n,e])?V.Update(kM(iP(n),e),{},t):fc(n,e,t)}function BM(n,e,t,i,r){let s=ce(n,e,t),o=ce(n,e,i);return hd(s,o,r)}function wu(n,e={}){return Oe("InstanceType",[n],e)}function zM(n,e={}){return dd(n,e)}function rP(n){return Tn(n)?n.instanceType:Ct()}function dd(n,e){return it([n])?V.Update(rP(n),{},e):wu(n,e)}function GM(n,e,t,i={}){let r=ce(n,e,t);return dd(r,i)}function dc(n,e={}){return Oe("KeyOf",[n],e)}function VM(n,e={}){return md(n,e)}function HM(){return rt([bi(),Gi(),qo()])}function $M(n){return bi()}function sP(n){return n.reduce((t,i)=>iu(i)?[...t,ht(oa(i))]:yn(),[])}function WM(n){let e=I.Keys(n),t=sP(e);return Cs(t)}function qM(n){return Yo(n)}function XM(n){let e=n.map((t,i)=>ht(i));return Cs(e)}function jM(n){return Kt(n)?HM():qt(n)?$M(n.items):St(n)?WM(n.properties):$n(n)?qM(n):Ut(n)?XM(n.items):Ct()}function oP(n){return Gn(n)||Jt(n)||pt(n)||De(n)?sa(n):n}function md(n,e){return it([n])?V.Update(jM(oP(n)),{},e):dc(n,e)}function KM(n,e,t,i){let r=ce(n,e,t);return md(r,i)}function uc(n,e,t,i,r={}){return Oe("Mapped",[n,e,t,i],r)}function YM(n,e,t,i,r={}){return gd({},Rt([],[]),n,e,t,i,r)}function aP(n){let e=Kn(n);return Ju(e)}function cP(n){return n.reduce((e,t)=>[...e,...Ju(t)],[])}function lP(n){let e=ei(n);return Ju(e)}function uP(n){return I.IsNumber(n)?[ht(`${n}`)]:[ht(n)]}function Ju(n){return Vn(n)?lP(n.enum):Et(n)?uP(n.const):Qt(n)?aP(n.pattern):De(n)?cP(n.anyOf):[n]}function ZM(n){return Ju(n)}function pP(n){return Qt(n)?Kn(n.pattern):n}function hP(n,e,t,i,r,s){let o=V.Assign(n,{[t.name]:i}),a=ce(o,e,r),c=pP(a),l=ce(o,e,s);return t0(c)||n0(c)?{[c.const]:l}:{}}function fP(n,e,t,i,r,s){return i.reduce((o,a)=>[...o,hP(n,e,t,a,r,s)],[])}function dP(n){return n.reduce((e,t)=>[...e,qe(t)],[])}function JM(n,e,t,i,r,s){let o=ZM(i),a=fP(n,e,t,o,r,s),c=dP(a);return en(c)}function gd(n,e,t,i,r,s,o){return it([i])?V.Update(JM(n,e,t,i,r,s),{},o):uc(t,i,r,s,o)}function QM(n,e,t,i,r,s,o){let a=ce(n,e,i);return gd(n,e,t,a,r,s,o)}function mP(n,e,t){let i=V.Assign(n,e);return I.Keys(e).filter(s=>t.includes(s)).reduce((s,o)=>({...s,[o]:Lb(i,o,e[o])}),{})}function gP(n,e,t){let i=V.Assign(n,e);return I.Keys(e).filter(s=>!t.includes(s)).reduce((s,o)=>({...s,[o]:ce(i,Rt([],[]),e[o])}),{})}function xP(n,e,t){let i=Ib(e),r=mP(n,e,i),s=gP(n,e,i),o={...r,...s};return V.Update(o,{},t)}function Qu(n,e,t,i){return xP(n,t,i)}function Au(n,e={}){return Oe("NonNullable",[n],e)}function eS(n,e={}){return xd(n,e)}function yP(n){let e=rt([$o(),Zo()]);return Ec(n,e,{})}function xd(n,e){return it([n])?V.Update(yP(n),{},e):Au(n,e)}function tS(n,e,t,i){let r=ce(n,e,t);return xd(r,i)}function Iu(n,e,t={}){return Oe("Omit",[n,e],t)}function nS(n,e,t={}){let i=I.IsArray(e)?ra(e):e;return yd(n,i,t)}function ep(n){let e=sa(n);return St(e)?e.properties:yn()}function _P(n,e){return I.Keys(n).reduce((i,r)=>e.includes(r)?i:{...i,[r]:n[r]},{})}function iS(n,e){let t=ep(n),i=aa(e),r=_P(t,i);return qe(r)}function yd(n,e,t){return it([n,e])?V.Update(iS(n,e),{},t):Iu(n,e,t)}function rS(n,e,t,i,r){let s=ce(n,e,t),o=ce(n,e,i);return yd(s,o,r)}function Ru(n,e={}){return Oe("Parameters",[n],e)}function sS(n,e={}){return _d(n,e)}function vP(n){let e=En(n)?n.parameters:[],t=Us({},Rt([],[]),e);return fn(t)}function _d(n,e){return it([n])?V.Update(vP(n),{},e):Ru(n,e)}function oS(n,e,t,i){let r=ce(n,e,t);return _d(r,i)}function Cu(n,e={}){return Oe("Partial",[n],e)}function aS(n,e={}){return vd(n,e)}function cS(n,e){let t=Pr(n,e),i=Lr(t);return Er(V.Assign(n,{[e]:i}),e)}function lS(n,e,t){let i=rr(n,e,t);return Lr(i)}function uS(n){let e=en(n);return Lr(e)}function pS(n){let e=n.map(t=>Lr(t));return rt(e)}function hS(n){let e=I.Keys(n).reduce((i,r)=>({...i,[r]:jl(n[r])}),{});return qe(e)}function Lr(n){return Gn(n)?cS(n.$defs,n.$ref):Jt(n)?lS(n.if,n.then,n.else):pt(n)?uS(n.allOf):De(n)?pS(n.anyOf):St(n)?hS(n.properties):qe({})}function vd(n,e){return it([n])?V.Update(Lr(n),{},e):Cu(n,e)}function fS(n,e,t,i){let r=ce(n,e,t);return vd(r,i)}function Pu(n,e,t={}){return Oe("Pick",[n,e],t)}function dS(n,e,t={}){let i=I.IsArray(e)?ra(e):e;return bd(n,i,t)}function bP(n,e){return I.Keys(n).reduce((i,r)=>e.includes(r)?V.Assign(i,{[r]:n[r]}):i,{})}function mS(n,e){let t=ep(n),i=aa(e),r=bP(t,i);return qe(r)}function bd(n,e,t){return it([n,e])?V.Update(mS(n,e),{},t):Pu(n,e,t)}function gS(n,e,t,i,r){let s=ce(n,e,t),o=ce(n,e,i);return bd(s,o,r)}function Lu(n,e={}){return Oe("ReadonlyObject",[n],e)}function Md(n,e={}){return Sd(n,e)}var xS=Md;function yS(n){return Ho(Di(n))}function _S(n,e){let t=Pr(n,e),i=Dr(t);return Er(V.Assign(n,{[e]:i}),e)}function vS(n,e,t){let i=rr(n,e,t);return Dr(i)}function bS(n){let e=en(n);return Dr(e)}function MS(n){let e=I.Keys(n).reduce((i,r)=>({...i,[r]:eu(n[r])}),{});return qe(e)}function SS(n){return Ho(fn(n))}function TS(n){let e=n.map(t=>Dr(t));return rt(e)}function Dr(n){return qt(n)?yS(n.items):Gn(n)?_S(n.$defs,n.$ref):Jt(n)?vS(n.if,n.then,n.else):pt(n)?bS(n.allOf):St(n)?MS(n.properties):Ut(n)?SS(n.items):De(n)?TS(n.anyOf):n}function Sd(n,e){return it([n])?V.Update(Dr(n),{},e):Lu(n)}function ES(n,e,t,i){let r=ce(n,e,t);return Sd(r,i)}function wS(n,e,t,i){return e.visited.includes(i)?t:i in n?ce(n,Rt(e.callstack,[...e.visited,i]),n[i]):t}function AS(n,e){let t=Pr(n,e),i=Or(t);return Er(V.Assign(n,{[e]:i}),e)}function IS(n,e,t){let i=rr(n,e,t);return Or(i)}function RS(n){let e=en(n);return Or(e)}function CS(n){let e=n.map(t=>Or(t));return rt(e)}function F_(n,e={}){return Oe("RemoveOptional",[n],e)}function PS(n,e={}){return ao(n,e)}function LS(n){let e=I.Keys(n).reduce((i,r)=>({...i,[r]:PS(n[r])}),{});return qe(e)}function Or(n){return Gn(n)?AS(n.$defs,n.$ref):Jt(n)?IS(n.if,n.then,n.else):pt(n)?RS(n.allOf):De(n)?CS(n.anyOf):St(n)?LS(n.properties):qe({})}function Du(n,e={}){return Oe("Required",[n],e)}function DS(n,e={}){return Td(n,e)}function Td(n,e){return it([n])?V.Update(Or(n),{},e):Du(n,e)}function OS(n,e,t,i){let r=ce(n,e,t);return Td(r,i)}function Ou(n,e={}){return Oe("ReturnType",[n],e)}function NS(n,e={}){return Ed(n,e)}function MP(n){return En(n)?n.returnType:Ct()}function Ed(n,e){return it([n])?V.Update(MP(n),{},e):Ou(n,e)}function FS(n,e,t,i={}){let r=ce(n,e,t);return Ed(r,i)}function Nu(n,e){return Oe("With",[n,e],{})}function US(n,e){return wd(n,e)}function wd(n,e){return it([n])?V.Update(n,{},e):Nu(n,e)}function kS(n,e,t,i){let r=ce(n,e,t);return wd(r,i)}function SP(n){return Ds(n)?Ut(n.items)?Ad(n.items.items):on(n.items)?[n]:pn(n.items)?[n]:[Ct()]:[n]}function Ad(n){return n.reduce((t,i)=>[...t,...SP(i)],[])}function Rt(n,e){return{callstack:n,visited:e}}function it(n){return I.ShiftLeft(n,(e,t)=>pn(e)?!1:it(t),()=>!0)}function vc(n,e,t){return I.Keys(t).reduce((i,r)=>({...i,[r]:ce(n,e,t[r])}),{})}function Us(n,e,t){let i=Mi(n,e,t);return Ad(i)}function Mi(n,e,t){return t.map(i=>ce(n,e,i))}function TP(n,e){let t=Pn(n)?br(e,{}):e,i=ts(n)?vr(t,{}):t;return ro(n)?Ic(i,{}):i}function EP(n,e,t,i,r){return I.IsEqual(t,"AddImmutable")?BS(n,e,i[0],r):I.IsEqual(t,"RemoveImmutable")?Xb(n,e,i[0],r):I.IsEqual(t,"AddReadonly")?Px(n,e,i[0],r):I.IsEqual(t,"RemoveReadonly")?y0(n,e,i[0],r):I.IsEqual(t,"AddOptional")?Lx(n,e,i[0],r):I.IsEqual(t,"RemoveOptional")?x0(n,e,i[0],r):I.IsEqual(t,"Capitalize")?nM(n,e,i[0],r):I.IsEqual(t,"Conditional")?aM(n,e,i[0],i[1],i[2],i[3],r):I.IsEqual(t,"ConstructorParameters")?lM(n,e,i[0],r):I.IsEqual(t,"Evaluate")?Nb(n,e,i[0],r):I.IsEqual(t,"Exclude")?pM(n,e,i[0],i[1],r):I.IsEqual(t,"Extract")?mM(n,e,i[0],i[1],r):I.IsEqual(t,"Index")?BM(n,e,i[0],i[1],r):I.IsEqual(t,"InstanceType")?GM(n,e,i[0],r):I.IsEqual(t,"Interface")?Tb(n,e,i[0],i[1],r):I.IsEqual(t,"KeyOf")?KM(n,e,i[0],r):I.IsEqual(t,"Lowercase")?iM(n,e,i[0],r):I.IsEqual(t,"Mapped")?QM(n,e,i[0],i[1],i[2],i[3],r):I.IsEqual(t,"Module")?Qu(n,e,i[0],r):I.IsEqual(t,"NonNullable")?tS(n,e,i[0],r):I.IsEqual(t,"Pick")?gS(n,e,i[0],i[1],r):I.IsEqual(t,"Parameters")?oS(n,e,i[0],r):I.IsEqual(t,"Partial")?fS(n,e,i[0],r):I.IsEqual(t,"Omit")?rS(n,e,i[0],i[1],r):I.IsEqual(t,"ReadonlyObject")?ES(n,e,i[0],r):I.IsEqual(t,"Record")?N0(n,e,i[0],i[1],r):I.IsEqual(t,"Required")?OS(n,e,i[0],r):I.IsEqual(t,"ReturnType")?FS(n,e,i[0],r):I.IsEqual(t,"TemplateLiteral")?Vv(n,e,i[0],r):I.IsEqual(t,"Uncapitalize")?rM(n,e,i[0],r):I.IsEqual(t,"Uppercase")?sM(n,e,i[0],r):I.IsEqual(t,"With")?kS(n,e,i[0],i[1]):Oe(t,i,r)}function wP(n,e,t){let i=pn(t)?wS(n,e,t,t.$ref):qt(t)?Di(ce(n,e,t.items),Xl(t)):is(t)?Zu(n,e,t.target,t.arguments):Tn(t)?Mr(Mi(n,e,t.parameters),ce(n,e,t.instanceType),Dx(t)):En(t)?Sr(Mi(n,e,t.parameters),ce(n,e,t.returnType),Ox(t)):Jt(t)?io(ce(n,e,t.if),ce(n,e,t.then),ce(n,e,t.else),zx(t)):pt(t)?ci(Mi(n,e,t.allOf),Wx(t)):St(t)?qe(vc(n,e,t.properties),kx(t)):$n(t)?F0(Hi(t),ce(n,e,ti(t))):Ds(t)?co(ce(n,e,t.items)):Ut(t)?fn(Us(n,e,t.items),m0(t)):De(t)?rt(Mi(n,e,t.anyOf),r0(t)):t;return TP(t,i)}function ce(n,e,t){return As(t)?EP(n,e,t.action,t.parameters,t.options):wP(n,e,t)}function Id(n,e){return ce(n,Rt([],[]),e)}function Ic(n,e){return V.Update(n,{"~immutable":!0},e)}function BS(n,e,t,i){let r=ce(n,e,t);return Ic(r,i)}function U_(n,e={}){return Oe("AddImmutable",[n],e)}function Ho(n,e={}){return Ic(n,e)}function k_(n,e={}){return Oe("RemoveReadonly",[n],e)}function B_(n,e={}){return Oe("Evaluate",[n],e)}function zS(n,e={}){return td(n,e)}function z_(n,e={}){return Oe("Module",[n],e)}function GS(n,e={}){return Qu({},Rt([],[]),n,e)}function VS(...n){let[e,t,i]=wr.Match(n,{2:(o,a)=>I.IsString(o)?[{},o,a]:[o,a,{}],3:(o,a,c)=>[o,a,c],1:o=>[{},o,{}]}),r=Uv(t),s=I.IsArray(r)&&I.IsEqual(r.length,2)?ce(e,Rt([],[]),r[0]):Ct();return V.Update(s,{},i)}var xe={};Bo(xe,{Any:()=>Vo,Array:()=>Di,BigInt:()=>ic,Boolean:()=>tu,Call:()=>Wb,Capitalize:()=>Jb,Codec:()=>Ql,Conditional:()=>oM,Constructor:()=>Mr,ConstructorParameters:()=>cM,Cyclic:()=>Er,Decode:()=>jx,DecodeBuilder:()=>nc,Dependent:()=>io,Encode:()=>Kx,EncodeBuilder:()=>tc,Enum:()=>$x,Evaluate:()=>zS,Exclude:()=>uM,Extends:()=>Hn,ExtendsResult:()=>Xe,Extract:()=>hM,Function:()=>Sr,Generic:()=>Is,Identifier:()=>rc,Immutable:()=>Yx,Index:()=>gM,Infer:()=>ec,InstanceType:()=>zM,Instantiate:()=>Id,Integer:()=>so,Interface:()=>Eb,Intersect:()=>ci,IsAny:()=>Kt,IsArray:()=>qt,IsBigInt:()=>Ir,IsBoolean:()=>zi,IsCall:()=>is,IsCodec:()=>Jl,IsConstructor:()=>Tn,IsCyclic:()=>Gn,IsDependent:()=>Jt,IsEnum:()=>Vn,IsEnumValue:()=>Hx,IsFunction:()=>En,IsGeneric:()=>Go,IsIdentifier:()=>e0,IsImmutable:()=>ro,IsInfer:()=>on,IsInteger:()=>Jn,IsIntersect:()=>pt,IsKind:()=>Ce,IsLiteral:()=>Et,IsNever:()=>nr,IsNull:()=>Wo,IsNumber:()=>hn,IsObject:()=>St,IsOptional:()=>Pn,IsParameter:()=>i0,IsReadonly:()=>ts,IsRecord:()=>$n,IsRef:()=>pn,IsRefine:()=>If,IsRest:()=>Ds,IsSchema:()=>xn,IsString:()=>Qn,IsSymbol:()=>Rs,IsTemplateLiteral:()=>Qt,IsThis:()=>mu,IsTuple:()=>Ut,IsUndefined:()=>Jo,IsUnion:()=>De,IsUnknown:()=>sn,IsUnsafe:()=>Zl,IsVoid:()=>Rr,KeyOf:()=>VM,Literal:()=>ht,Lowercase:()=>Qb,Mapped:()=>YM,Module:()=>GS,Never:()=>Ct,NonNullable:()=>eS,Null:()=>$o,Number:()=>bi,Object:()=>qe,Omit:()=>nS,Optional:()=>Fx,Parameter:()=>oo,Parameters:()=>sS,Partial:()=>aS,Pick:()=>dS,Readonly:()=>Zx,ReadonlyObject:()=>Md,ReadonlyType:()=>xS,Record:()=>hu,RecordKey:()=>Yo,RecordPattern:()=>Hi,RecordValue:()=>ti,Ref:()=>es,Refine:()=>Jx,Required:()=>DS,Rest:()=>co,ReturnType:()=>NS,Script:()=>VS,String:()=>Gi,Symbol:()=>qo,TemplateLiteral:()=>$v,This:()=>du,Tuple:()=>fn,Uncapitalize:()=>eM,Undefined:()=>Zo,Union:()=>rt,Unknown:()=>Ln,Unsafe:()=>Bx,Uppercase:()=>tM,Void:()=>gu,With:()=>US});var HS=xe.Object({cameraPosition:xe.Array(xe.Number(),{minItems:3,maxItems:3}),cameraTarget:xe.Array(xe.Number(),{minItems:3,maxItems:3}),boundingBox:xe.Optional(xe.Object({min:xe.Array(xe.Number(),{minItems:3,maxItems:3}),max:xe.Array(xe.Number(),{minItems:3,maxItems:3})})),vertexCount:xe.Optional(xe.Integer({minimum:0})),triangleCount:xe.Optional(xe.Integer({minimum:0})),materialColors:xe.Optional(xe.Array(xe.Object({name:xe.String(),hex:xe.String()}),{maxItems:64}))}),AP=xe.Object({id:xe.String(),name:xe.String(),format:xe.String(),sizeBytes:xe.Number(),openedAt:xe.String(),stored:xe.Boolean(),snapshots:xe.Integer(),filePath:xe.Optional(xe.String())}),Rd=Sf({pluginId:"model3d",operations:{"models.list":{kind:"query",description:"List 3D models known to this OpenClaw installation: ones opened in the 3D Viewer panel or uploaded to the server. Returns id, name, format, size, whether the file bytes are stored server-side, and snapshot count.",input:xe.Object({},{additionalProperties:!1}),output:xe.Object({models:xe.Array(AP)}),tool:{name:"model3d_list",label:"List 3D models"}},"model.latest":{kind:"query",description:"Get the most recent viewer snapshot of a 3D model: the absolute file path of the rendered PNG plus camera and mesh metadata. To see the model as the user framed it, open the image at snapshotPath with your image/vision tool, then comment using the metadata (camera angle, bounding box, vertex count).",input:xe.Object({modelId:xe.Optional(xe.String({maxLength:128}))}),output:xe.Object({found:xe.Boolean(),modelId:xe.Optional(xe.String()),snapshotPath:xe.Optional(xe.String()),metadata:xe.Optional(HS),message:xe.Optional(xe.String())}),tool:{name:"model3d_view",label:"View latest 3D model snapshot"}},"model.register":{kind:"action",description:"Register a 3D model opened in the viewer with metadata only (bytes stay on the client machine). Use from the viewer panel; not for agents.",input:xe.Object({name:xe.String({maxLength:200}),format:xe.String({maxLength:32}),sizeBytes:xe.Number({minimum:0})}),output:xe.Object({ok:xe.Boolean(),modelId:xe.String()})},"model.upload":{kind:"action",description:"Store 3D model file bytes in this installation's state so the model can be reopened from any device. Capped by maxUploadMiB config.",input:xe.Object({name:xe.String({maxLength:200}),format:xe.String({maxLength:32}),sizeBytes:xe.Number({minimum:0}),dataBase64:xe.String({maxLength:16e6})}),output:xe.Object({ok:xe.Boolean(),modelId:xe.String(),stored:xe.Boolean(),error:xe.Optional(xe.String())})},"model.snapshot.submit":{kind:"action",description:"Store a rendered PNG snapshot plus camera/mesh metadata from the 3D Viewer panel so the agent can look at the model at the angle the user framed.",input:xe.Object({name:xe.String({maxLength:200}),format:xe.String({maxLength:32}),pngBase64:xe.String({maxLength:8e6}),metadata:HS}),output:xe.Object({ok:xe.Boolean(),modelId:xe.String(),snapshotPath:xe.String(),error:xe.Optional(xe.String())})},"model.remove":{kind:"action",description:"Remove a model entry and its stored snapshots and file bytes from the registry.",input:xe.Object({modelId:xe.String({maxLength:128})}),output:xe.Object({ok:xe.Boolean(),removed:xe.Boolean()})}},events:{}});var js={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ks={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},kT=0,ym=1,BT=2;var ml=1,zT=2,ka=3,Wr=0,gi=1,Ai=2,Po=0,Ba=1,_m=2,vm=3,bm=4,GT=5;var Lo=100,VT=101,HT=102,$T=103,WT=104,qT=200,XT=201,jT=202,KT=203,Mm=204,Sm=205,YT=206,ZT=207,JT=208,QT=209,eE=210,tE=211,nE=212,iE=213,rE=214,Np=0,Fp=1,Up=2,Sa=3,kp=4,Bp=5,zp=6,Gp=7,gl=0,sE=1,oE=2,qr=0,Tm=1,Em=2,wm=3,Am=4,Im=5,Rm=6,Cm=7,nm="attached",aE="detached",Pm=300,Ms=301,Ys=302,Do=303,xl=304,lr=1e3,hi=1001,Ta=1002,Xt=1003,za=1004;var yl=1005;var On=1006,oh=1007;var Xr=1008;var Ii=1009,Lm=1010,Dm=1011,Ga=1012,ah=1013,mr=1014,xi=1015,gr=1016,ch=1017,lh=1018,Oo=1020,Om=35902,Nm=35899,Fm=1021,Um=1022,Xi=1023,kr=1026,jr=1027,uh=1028,ph=1029,Zs=1030,hh=1031;var fh=1033,_l=33776,vl=33777,bl=33778,Ml=33779,dh=35840,mh=35841,gh=35842,xh=35843,yh=36196,_h=37492,vh=37496,bh=37488,Mh=37489,Sl=37490,Sh=37491,Th=37808,Eh=37809,wh=37810,Ah=37811,Ih=37812,Rh=37813,Ch=37814,Ph=37815,Lh=37816,Dh=37817,Oh=37818,Nh=37819,Fh=37820,Uh=37821,kh=36492,Bh=36494,zh=36495,Gh=36283,Vh=36284,Tl=36285,Hh=36286;var yo=2300,_o=2301,Dp=2302,im=2303,rm=2400,sm=2401,om=2402,cE=2500;var km=0,El=1,Va=2,lE=3200;var Ha=0,uE=1,Ss="",ft="srgb",fi="srgb-linear",Vc="linear",kt="srgb";var Op=7680;var pE=519,hE=512,fE=513,dE=514,Bm=515,mE=516,gE=517,zm=518,Gm=519,Vm=35044;var Hm="300 es",Wi=2e3,Ea=2001;function IP(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var RP={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(RP.Float16Array=Float16Array);function CP(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function wa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function xE(){let n=wa("canvas");return n.style.display="block",n}var $S={},Aa=null;function Hc(...n){let e="THREE."+n.shift();Aa?Aa("log",e,...n):console.log(e,...n)}function yE(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ge(...n){n=yE(n);let e="THREE."+n.shift();if(Aa)Aa("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function je(...n){n=yE(n);let e="THREE."+n.shift();if(Aa)Aa("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function qi(...n){let e=n.join(" ");e in $S||($S[e]=!0,Ge(...n))}function _E(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var vE={[Np]:Np,[Up]:zp,[kp]:kp,[Sa]:Bp,[Fp]:Fp,[zp]:Up,[Gp]:Gp,[Bp]:Sa},ur=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},ni=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],WS=1234567,zc=Math.PI/180,vo=180/Math.PI;function Kr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ni[n&255]+ni[n>>8&255]+ni[n>>16&255]+ni[n>>24&255]+"-"+ni[e&255]+ni[e>>8&255]+"-"+ni[e>>16&15|64]+ni[e>>24&255]+"-"+ni[t&63|128]+ni[t>>8&255]+"-"+ni[t>>16&255]+ni[t>>24&255]+ni[i&255]+ni[i>>8&255]+ni[i>>16&255]+ni[i>>24&255]).toLowerCase()}function st(n,e,t){return Math.max(e,Math.min(t,n))}function $m(n,e){return(n%e+e)%e}function PP(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function LP(n,e,t){return n!==e?(t-n)/(e-n):0}function Gc(n,e,t){return(1-t)*n+t*e}function DP(n,e,t,i){return Gc(n,e,1-Math.exp(-t*i))}function OP(n,e=1){return e-Math.abs($m(n,e*2)-e)}function NP(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function FP(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function UP(n,e){return n+Math.floor(Math.random()*(e-n+1))}function kP(n,e){return n+Math.random()*(e-n)}function BP(n){return n*(.5-Math.random())}function zP(n){n!==void 0&&(WS=n);let e=WS+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function GP(n){return n*zc}function VP(n){return n*vo}function HP(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function $P(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function wl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function WP(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),u=o((e+i)/2),p=s((e-i)/2),h=o((e-i)/2),f=s((i-e)/2),d=o((i-e)/2);switch(r){case"XYX":n.set(a*u,c*p,c*h,a*l);break;case"YZY":n.set(c*h,a*u,c*p,a*l);break;case"ZXZ":n.set(c*p,c*h,a*u,a*l);break;case"XZX":n.set(a*u,c*d,c*f,a*l);break;case"YXY":n.set(c*f,a*u,c*d,a*l);break;case"ZYZ":n.set(c*d,c*f,a*u,a*l);break;default:Ge("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function $h(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Wm(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=$h(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function qm(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=$h(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var mn={DEG2RAD:zc,RAD2DEG:vo,generateUUID:Kr,clamp:st,euclideanModulo:$m,mapLinear:PP,inverseLerp:LP,lerp:Gc,damp:DP,pingpong:OP,smoothstep:NP,smootherstep:FP,randInt:UP,randFloat:kP,randFloatSpread:BP,seededRandom:zP,degToRad:GP,radToDeg:VP,isPowerOfTwo:HP,ceilPowerOfTwo:$P,floorPowerOfTwo:wl,setQuaternionFromProperEuler:WP,normalize:qm,denormalize:Wm},Ne=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Tt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],p=i[r+3],h=s[o+0],f=s[o+1],d=s[o+2],_=s[o+3];if(p!==_||c!==h||l!==f||u!==d){let g=c*h+l*f+u*d+p*_;g<0&&(h=-h,f=-f,d=-d,_=-_,g=-g);let x=1-a;if(g<.9995){let E=Math.acos(g),v=Math.sin(E);x=Math.sin(x*E)/v,a=Math.sin(a*E)/v,c=c*x+h*a,l=l*x+f*a,u=u*x+d*a,p=p*x+_*a}else{c=c*x+h*a,l=l*x+f*a,u=u*x+d*a,p=p*x+_*a;let E=1/Math.sqrt(c*c+l*l+u*u+p*p);c*=E,l*=E,u*=E,p*=E}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=p}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],p=s[o],h=s[o+1],f=s[o+2],d=s[o+3];return e[t]=a*d+u*p+c*f-l*h,e[t+1]=c*d+u*h+l*p-a*f,e[t+2]=l*d+u*f+a*h-c*p,e[t+3]=u*d-a*p-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),p=a(s/2),h=c(i/2),f=c(r/2),d=c(s/2);switch(o){case"XYZ":this._x=h*u*p+l*f*d,this._y=l*f*p-h*u*d,this._z=l*u*d+h*f*p,this._w=l*u*p-h*f*d;break;case"YXZ":this._x=h*u*p+l*f*d,this._y=l*f*p-h*u*d,this._z=l*u*d-h*f*p,this._w=l*u*p+h*f*d;break;case"ZXY":this._x=h*u*p-l*f*d,this._y=l*f*p+h*u*d,this._z=l*u*d+h*f*p,this._w=l*u*p-h*f*d;break;case"ZYX":this._x=h*u*p-l*f*d,this._y=l*f*p+h*u*d,this._z=l*u*d-h*f*p,this._w=l*u*p+h*f*d;break;case"YZX":this._x=h*u*p+l*f*d,this._y=l*f*p+h*u*d,this._z=l*u*d-h*f*p,this._w=l*u*p-h*f*d;break;case"XZY":this._x=h*u*p-l*f*d,this._y=l*f*p-h*u*d,this._z=l*u*d+h*f*p,this._w=l*u*p+h*f*d;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],p=t[10],h=i+a+p;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(i>a&&i>p){let f=2*Math.sqrt(1+i-a-p);this._w=(u-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>p){let f=2*Math.sqrt(1+a-i-p);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+p-i-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+r*t,this._z=this._z*c+s*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qS.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qS.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),u=2*(a*t-s*r),p=2*(s*i-o*t);return this.x=t+c*l+o*p-a*u,this.y=i+c*u+a*l-s*p,this.z=r+c*p+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Cd.copy(this).projectOnVector(e),this.sub(Cd)}reflect(e){return this.sub(Cd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(st(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cd=new O,qS=new Tt,tt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],p=i[7],h=i[2],f=i[5],d=i[8],_=r[0],g=r[3],x=r[6],E=r[1],v=r[4],b=r[7],A=r[2],S=r[5],m=r[8];return s[0]=o*_+a*E+c*A,s[3]=o*g+a*v+c*S,s[6]=o*x+a*b+c*m,s[1]=l*_+u*E+p*A,s[4]=l*g+u*v+p*S,s[7]=l*x+u*b+p*m,s[2]=h*_+f*E+d*A,s[5]=h*g+f*v+d*S,s[8]=h*x+f*b+d*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],p=u*o-a*l,h=a*c-u*s,f=l*s-o*c,d=t*p+i*h+r*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/d;return e[0]=p*_,e[1]=(r*l-u*i)*_,e[2]=(a*i-r*o)*_,e[3]=h*_,e[4]=(u*t-r*c)*_,e[5]=(r*s-a*t)*_,e[6]=f*_,e[7]=(i*c-l*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return qi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pd.makeScale(e,t)),this}rotate(e){return qi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pd.makeRotation(-e)),this}translate(e,t){return qi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Pd=new tt,XS=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jS=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function qP(){let n={enabled:!0,workingColorSpace:fi,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===kt&&(r.r=ps(r.r),r.g=ps(r.g),r.b=ps(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===kt&&(r.r=Ma(r.r),r.g=Ma(r.g),r.b=Ma(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ss?Vc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[fi]:{primaries:e,whitePoint:i,transfer:Vc,toXYZ:XS,fromXYZ:jS,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ft},outputColorSpaceConfig:{drawingBufferColorSpace:ft}},[ft]:{primaries:e,whitePoint:i,transfer:kt,toXYZ:XS,fromXYZ:jS,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ft}}}),n}var et=qP();function ps(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ma(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ca,Vp=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ca===void 0&&(ca=wa("canvas")),ca.width=e.width,ca.height=e.height;let r=ca.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ca}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=wa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ps(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ps(t[i]/255)*255):t[i]=ps(t[i]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},XP=0,Ia=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:XP++}),this.uuid=Kr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Ld(r[o].image)):s.push(Ld(r[o]))}else s=Ld(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Ld(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Vp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var jP=0,Dd=new O,An=class n extends ur{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=hi,r=hi,s=On,o=Xr,a=Xi,c=Ii,l=n.DEFAULT_ANISOTROPY,u=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jP++}),this.uuid=Kr(),this.name="",this.source=new Ia(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dd).x}get height(){return this.source.getSize(Dd).y}get depth(){return this.source.getSize(Dd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lr:e.x=e.x-Math.floor(e.x);break;case hi:e.x=e.x<0?0:1;break;case Ta:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case lr:e.y=e.y-Math.floor(e.y);break;case hi:e.y=e.y<0?0:1;break;case Ta:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=Pm;An.DEFAULT_ANISOTROPY=1;var lt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=st(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],u=c[4],p=c[8],h=c[1],f=c[5],d=c[9],_=c[2],g=c[6],x=c[10];if(Math.abs(u-h)<.01&&Math.abs(p-_)<.01&&Math.abs(d-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(p+_)<.1&&Math.abs(d+g)<.1&&Math.abs(l+f+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(l+1)/2,b=(f+1)/2,A=(x+1)/2,S=(u+h)/4,m=(p+_)/4,T=(d+g)/4;return v>b&&v>A?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=S/i,s=m/i):b>A?b<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),i=S/r,s=T/r):A<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),i=m/s,r=T/s),this.set(i,r,s,t),this}let E=Math.sqrt((g-d)*(g-d)+(p-_)*(p-_)+(h-u)*(h-u));return Math.abs(E)<.001&&(E=1),this.x=(g-d)/E,this.y=(p-_)/E,this.z=(h-u)/E,this.w=Math.acos((l+f+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(st(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Hp=class extends ur{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new An({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:On,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],c=a.images?a.images[0]:a.image;c.width=e,c.height=t,c.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=c.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ia(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ki=class extends Hp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},$c=class extends An{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $p=class extends An{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Re=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,o,a,c,l,u,p,h,f,d,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,u,p,h,f,d,_,g)}set(e,t,i,r,s,o,a,c,l,u,p,h,f,d,_,g){let x=this.elements;return x[0]=e,x[4]=t,x[8]=i,x[12]=r,x[1]=s,x[5]=o,x[9]=a,x[13]=c,x[2]=l,x[6]=u,x[10]=p,x[14]=h,x[3]=f,x[7]=d,x[11]=_,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/la.setFromMatrixColumn(e,0).length(),s=1/la.setFromMatrixColumn(e,1).length(),o=1/la.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),p=Math.sin(s);if(e.order==="XYZ"){let h=o*u,f=o*p,d=a*u,_=a*p;t[0]=c*u,t[4]=-c*p,t[8]=l,t[1]=f+d*l,t[5]=h-_*l,t[9]=-a*c,t[2]=_-h*l,t[6]=d+f*l,t[10]=o*c}else if(e.order==="YXZ"){let h=c*u,f=c*p,d=l*u,_=l*p;t[0]=h+_*a,t[4]=d*a-f,t[8]=o*l,t[1]=o*p,t[5]=o*u,t[9]=-a,t[2]=f*a-d,t[6]=_+h*a,t[10]=o*c}else if(e.order==="ZXY"){let h=c*u,f=c*p,d=l*u,_=l*p;t[0]=h-_*a,t[4]=-o*p,t[8]=d+f*a,t[1]=f+d*a,t[5]=o*u,t[9]=_-h*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let h=o*u,f=o*p,d=a*u,_=a*p;t[0]=c*u,t[4]=d*l-f,t[8]=h*l+_,t[1]=c*p,t[5]=_*l+h,t[9]=f*l-d,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let h=o*c,f=o*l,d=a*c,_=a*l;t[0]=c*u,t[4]=_-h*p,t[8]=d*p+f,t[1]=p,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=f*p+d,t[10]=h-_*p}else if(e.order==="XZY"){let h=o*c,f=o*l,d=a*c,_=a*l;t[0]=c*u,t[4]=-p,t[8]=l*u,t[1]=h*p+_,t[5]=o*u,t[9]=f*p-d,t[2]=d*p-f,t[6]=a*u,t[10]=_*p+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(KP,e,YP)}lookAt(e,t,i){let r=this.elements;return Ni.subVectors(e,t),Ni.lengthSq()===0&&(Ni.z=1),Ni.normalize(),ks.crossVectors(i,Ni),ks.lengthSq()===0&&(Math.abs(i.z)===1?Ni.x+=1e-4:Ni.z+=1e-4,Ni.normalize(),ks.crossVectors(i,Ni)),ks.normalize(),tp.crossVectors(Ni,ks),r[0]=ks.x,r[4]=tp.x,r[8]=Ni.x,r[1]=ks.y,r[5]=tp.y,r[9]=Ni.y,r[2]=ks.z,r[6]=tp.z,r[10]=Ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],p=i[5],h=i[9],f=i[13],d=i[2],_=i[6],g=i[10],x=i[14],E=i[3],v=i[7],b=i[11],A=i[15],S=r[0],m=r[4],T=r[8],P=r[12],C=r[1],D=r[5],k=r[9],F=r[13],B=r[2],H=r[6],Y=r[10],$=r[14],ee=r[3],q=r[7],ie=r[11],he=r[15];return s[0]=o*S+a*C+c*B+l*ee,s[4]=o*m+a*D+c*H+l*q,s[8]=o*T+a*k+c*Y+l*ie,s[12]=o*P+a*F+c*$+l*he,s[1]=u*S+p*C+h*B+f*ee,s[5]=u*m+p*D+h*H+f*q,s[9]=u*T+p*k+h*Y+f*ie,s[13]=u*P+p*F+h*$+f*he,s[2]=d*S+_*C+g*B+x*ee,s[6]=d*m+_*D+g*H+x*q,s[10]=d*T+_*k+g*Y+x*ie,s[14]=d*P+_*F+g*$+x*he,s[3]=E*S+v*C+b*B+A*ee,s[7]=E*m+v*D+b*H+A*q,s[11]=E*T+v*k+b*Y+A*ie,s[15]=E*P+v*F+b*$+A*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],p=e[6],h=e[10],f=e[14],d=e[3],_=e[7],g=e[11],x=e[15],E=c*f-l*h,v=a*f-l*p,b=a*h-c*p,A=o*f-l*u,S=o*h-c*u,m=o*p-a*u;return t*(_*E-g*v+x*b)-i*(d*E-g*A+x*S)+r*(d*v-_*A+x*m)-s*(d*b-_*S+g*m)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-i*(s*u-a*c)+r*(s*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],p=e[9],h=e[10],f=e[11],d=e[12],_=e[13],g=e[14],x=e[15],E=t*a-i*o,v=t*c-r*o,b=t*l-s*o,A=i*c-r*a,S=i*l-s*a,m=r*l-s*c,T=u*_-p*d,P=u*g-h*d,C=u*x-f*d,D=p*g-h*_,k=p*x-f*_,F=h*x-f*g,B=E*F-v*k+b*D+A*C-S*P+m*T;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/B;return e[0]=(a*F-c*k+l*D)*H,e[1]=(r*k-i*F-s*D)*H,e[2]=(_*m-g*S+x*A)*H,e[3]=(h*S-p*m-f*A)*H,e[4]=(c*C-o*F-l*P)*H,e[5]=(t*F-r*C+s*P)*H,e[6]=(g*b-d*m-x*v)*H,e[7]=(u*m-h*b+f*v)*H,e[8]=(o*k-a*C+l*T)*H,e[9]=(i*C-t*k-s*T)*H,e[10]=(d*S-_*b+x*E)*H,e[11]=(p*b-u*S-f*E)*H,e[12]=(a*P-o*D-c*T)*H,e[13]=(t*D-i*P+r*T)*H,e[14]=(_*v-d*A-g*E)*H,e[15]=(u*A-p*v+h*E)*H,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,p=a+a,h=s*l,f=s*u,d=s*p,_=o*u,g=o*p,x=a*p,E=c*l,v=c*u,b=c*p,A=i.x,S=i.y,m=i.z;return r[0]=(1-(_+x))*A,r[1]=(f+b)*A,r[2]=(d-v)*A,r[3]=0,r[4]=(f-b)*S,r[5]=(1-(h+x))*S,r[6]=(g+E)*S,r[7]=0,r[8]=(d+v)*m,r[9]=(g-E)*m,r[10]=(1-(h+_))*m,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=la.set(r[0],r[1],r[2]).length(),a=la.set(r[4],r[5],r[6]).length(),c=la.set(r[8],r[9],r[10]).length();s<0&&(o=-o),sr.copy(this);let l=1/o,u=1/a,p=1/c;return sr.elements[0]*=l,sr.elements[1]*=l,sr.elements[2]*=l,sr.elements[4]*=u,sr.elements[5]*=u,sr.elements[6]*=u,sr.elements[8]*=p,sr.elements[9]*=p,sr.elements[10]*=p,t.setFromRotationMatrix(sr),i.x=o,i.y=a,i.z=c,this}makePerspective(e,t,i,r,s,o,a=Wi,c=!1){let l=this.elements,u=2*s/(t-e),p=2*s/(i-r),h=(t+e)/(t-e),f=(i+r)/(i-r),d,_;if(c)d=s/(o-s),_=o*s/(o-s);else if(a===Wi)d=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Ea)d=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=p,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Wi,c=!1){let l=this.elements,u=2/(t-e),p=2/(i-r),h=-(t+e)/(t-e),f=-(i+r)/(i-r),d,_;if(c)d=1/(o-s),_=o/(o-s);else if(a===Wi)d=-2/(o-s),_=-(o+s)/(o-s);else if(a===Ea)d=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=p,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=d,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},la=new O,sr=new Re,KP=new O(0,0,0),YP=new O(1,1,1),ks=new O,tp=new O,Ni=new O,KS=new Re,YS=new Tt,vn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],p=r[2],h=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,s),this._z=0);break;case"ZXY":this._x=Math.asin(st(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-st(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(st(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-p,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return KS.makeRotationFromQuaternion(e),this.setFromRotationMatrix(KS,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return YS.setFromEuler(this),this.setFromQuaternion(YS,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var Ra=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ZP=0,ZS=new O,ua=new Tt,ss=new Re,np=new O,Rc=new O,JP=new O,QP=new Tt,JS=new O(1,0,0),QS=new O(0,1,0),eT=new O(0,0,1),tT={type:"added"},eL={type:"removed"},pa={type:"childadded",child:null},Od={type:"childremoved",child:null},Nd=!0,Fd=!0,Dt=class n extends ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ZP++}),this.uuid=Kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new vn,i=new Tt,r=new O(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Re},normalMatrix:{value:new tt}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=Nd,this.matrixWorldAutoUpdate=Fd,this.matrixWorldNeedsUpdate=!1,this.layers=new Ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ua.setFromAxisAngle(e,t),this.quaternion.multiply(ua),this}rotateOnWorldAxis(e,t){return ua.setFromAxisAngle(e,t),this.quaternion.premultiply(ua),this}rotateX(e){return this.rotateOnAxis(JS,e)}rotateY(e){return this.rotateOnAxis(QS,e)}rotateZ(e){return this.rotateOnAxis(eT,e)}translateOnAxis(e,t){return ZS.copy(e).applyQuaternion(this.quaternion),this.position.add(ZS.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(JS,e)}translateY(e){return this.translateOnAxis(QS,e)}translateZ(e){return this.translateOnAxis(eT,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ss.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?np.copy(e):np.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Rc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ss.lookAt(Rc,np,this.up):ss.lookAt(np,Rc,this.up),this.quaternion.setFromRotationMatrix(ss),r&&(ss.extractRotation(r.matrixWorld),ua.setFromRotationMatrix(ss),this.quaternion.premultiply(ua.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(tT),pa.child=e,this.dispatchEvent(pa),pa.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(eL),Od.child=e,this.dispatchEvent(Od),Od.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ss.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ss.multiply(e.parent.matrixWorld)),e.applyMatrix4(ss),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(tT),pa.child=e,this.dispatchEvent(pa),pa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rc,e,JP),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rc,QP,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let p=c[l];s(e.shapes,p)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),p=o(e.shapes),h=o(e.skeletons),f=o(e.animations),d=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),p.length>0&&(i.shapes=p),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),d.length>0&&(i.nodes=d)}return i.object=r,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Nd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Fd=e}};Dt.DEFAULT_UP=new O(0,1,0);var Wn=class extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},tL={type:"move"},Ca=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,i),x=this._getHandJoint(l,_);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let u=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],h=u.position.distanceTo(p.position),f=.02,d=.005;l.inputState.pinching&&h>f+d?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-d&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(tL)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Wn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},bE={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},or={h:0,s:0,l:0},ho={h:0,s:0,l:0};function Ud(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ie=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=et.workingColorSpace){return this.r=e,this.g=t,this.b=i,et.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=et.workingColorSpace){if(e=$m(e,1),t=st(t,0,1),i=st(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Ud(o,s,e+1/3),this.g=Ud(o,s,e),this.b=Ud(o,s,e-1/3)}return et.colorSpaceToWorking(this,r),this}setStyle(e,t=ft){function i(s){s!==void 0&&parseFloat(s)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ft){let i=bE[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}copyLinearToSRGB(e){return this.r=Ma(e.r),this.g=Ma(e.g),this.b=Ma(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ft){return et.workingToColorSpace(ii.copy(this),e),Math.round(st(ii.r*255,0,255))*65536+Math.round(st(ii.g*255,0,255))*256+Math.round(st(ii.b*255,0,255))}getHexString(e=ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace(ii.copy(this),t);let i=ii.r,r=ii.g,s=ii.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let p=o-a;switch(l=u<=.5?p/(o+a):p/(2-o-a),o){case i:c=(r-s)/p+(r<s?6:0);break;case r:c=(s-i)/p+2;break;case s:c=(i-r)/p+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace(ii.copy(this),t),e.r=ii.r,e.g=ii.g,e.b=ii.b,e}getStyle(e=ft){et.workingToColorSpace(ii.copy(this),e);let t=ii.r,i=ii.g,r=ii.b;return e!==ft?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(or),this.setHSL(or.h+e,or.s+t,or.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(or),e.getHSL(ho),or.s===0&&(or.h=ho.h),ho.s===0&&(ho.h=or.h);let i=Gc(or.h,ho.h,t),r=Gc(or.s,ho.s,t),s=Gc(or.l,ho.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ii=new Ie;Ie.NAMES=bE;var Wc=class extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ar=new O,os=new O,kd=new O,as=new O,ha=new O,fa=new O,nT=new O,Bd=new O,zd=new O,Gd=new O,Vd=new lt,Hd=new lt,$d=new lt,qc=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),ar.subVectors(e,t),r.cross(ar);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){ar.subVectors(r,t),os.subVectors(i,t),kd.subVectors(e,t);let o=ar.dot(ar),a=ar.dot(os),c=ar.dot(kd),l=os.dot(os),u=os.dot(kd),p=o*l-a*a;if(p===0)return s.set(0,0,0),null;let h=1/p,f=(l*c-a*u)*h,d=(o*u-a*c)*h;return s.set(1-f-d,d,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,as)===null?!1:as.x>=0&&as.y>=0&&as.x+as.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,as)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,as.x),c.addScaledVector(o,as.y),c.addScaledVector(a,as.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Vd.setScalar(0),Hd.setScalar(0),$d.setScalar(0),Vd.fromBufferAttribute(e,t),Hd.fromBufferAttribute(e,i),$d.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Vd,s.x),o.addScaledVector(Hd,s.y),o.addScaledVector($d,s.z),o}static isFrontFacing(e,t,i,r){return ar.subVectors(i,t),os.subVectors(e,t),ar.cross(os).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ar.subVectors(this.c,this.b),os.subVectors(this.a,this.b),ar.cross(os).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;ha.subVectors(r,i),fa.subVectors(s,i),Bd.subVectors(e,i);let c=ha.dot(Bd),l=fa.dot(Bd);if(c<=0&&l<=0)return t.copy(i);zd.subVectors(e,r);let u=ha.dot(zd),p=fa.dot(zd);if(u>=0&&p<=u)return t.copy(r);let h=c*p-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(i).addScaledVector(ha,o);Gd.subVectors(e,s);let f=ha.dot(Gd),d=fa.dot(Gd);if(d>=0&&f<=d)return t.copy(s);let _=f*l-c*d;if(_<=0&&l>=0&&d<=0)return a=l/(l-d),t.copy(i).addScaledVector(fa,a);let g=u*d-f*p;if(g<=0&&p-u>=0&&f-d>=0)return nT.subVectors(s,r),a=(p-u)/(p-u+(f-d)),t.copy(r).addScaledVector(nT,a);let x=1/(g+_+h);return o=_*x,a=h*x,t.copy(i).addScaledVector(ha,o).addScaledVector(fa,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ri=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(cr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(cr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=cr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,cr):cr.fromBufferAttribute(s,o),cr.applyMatrix4(e.matrixWorld),this.expandByPoint(cr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ip.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ip.copy(i.boundingBox)),ip.applyMatrix4(e.matrixWorld),this.union(ip)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,cr),cr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Cc),rp.subVectors(this.max,Cc),da.subVectors(e.a,Cc),ma.subVectors(e.b,Cc),ga.subVectors(e.c,Cc),!Wd(nL,da,ma,ga,rp)))return!1;Bs.subVectors(ma,da),zs.subVectors(ga,ma),fo.subVectors(da,ga);let t=[0,-Bs.z,Bs.y,0,-zs.z,zs.y,0,-fo.z,fo.y,Bs.z,0,-Bs.x,zs.z,0,-zs.x,fo.z,0,-fo.x,-Bs.y,Bs.x,0,-zs.y,zs.x,0,-fo.y,fo.x,0];return Wd(t,da,ma,ga,rp)?(sp.crossVectors(Bs,zs),t=[sp.x,sp.y,sp.z],Wd(t,da,ma,ga,rp)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,cr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(cr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},cs=[new O,new O,new O,new O,new O,new O,new O,new O],cr=new O,ip=new ri,da=new O,ma=new O,ga=new O,Bs=new O,zs=new O,fo=new O,Cc=new O,rp=new O,sp=new O,mo=new O,nL=[1,0,0,0,1,0,0,0,1];function Wd(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){mo.fromArray(n,s);let a=r.x*Math.abs(mo.x)+r.y*Math.abs(mo.y)+r.z*Math.abs(mo.z),c=e.dot(mo),l=t.dot(mo),u=i.dot(mo);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var wn=new O,op=new Ne,iL=0,Vt=class extends ur{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:iL++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Vm,this.updateRanges=[],this.gpuType=xi,this.version=0,this._normalizationScale=e!==void 0?$h(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)op.fromBufferAttribute(this,t),op.applyMatrix3(e),this.setXY(t,op.x,op.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix3(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.applyMatrix4(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.applyNormalMatrix(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)wn.fromBufferAttribute(this,t),wn.transformDirection(e),this.setXYZ(t,wn.x,wn.y,wn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Wm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):qm(e,this.array)}},Xc=class extends Vt{constructor(e,t,i){super(new Int8Array(e),t,i)}},jc=class extends Vt{constructor(e,t,i){super(new Uint8Array(e),t,i)}};var Kc=class extends Vt{constructor(e,t,i){super(new Int16Array(e),t,i)}},Br=class extends Vt{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Yc=class extends Vt{constructor(e,t,i){super(new Int32Array(e),t,i)}},Hs=class extends Vt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var We=class extends Vt{constructor(e,t,i){super(new Float32Array(e),t,i)}},rL=new ri,Pc=new O,qd=new O,Ti=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):rL.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pc.subVectors(e,this.center);let t=Pc.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Pc,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pc.copy(e.center).add(qd)),this.expandByPoint(Pc.copy(e.center).sub(qd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sL=0,$i=new Re,Xd=new Dt,xa=new O,Fi=new ri,Lc=new ri,Nr=new O,ap=new O,cp=new O,At=class n extends ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sL++}),this.uuid=Kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(IP(e)?Hs:Br)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new tt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return $i.makeRotationFromQuaternion(e),this.applyMatrix4($i),this}rotateX(e){return $i.makeRotationX(e),this.applyMatrix4($i),this}rotateY(e){return $i.makeRotationY(e),this.applyMatrix4($i),this}rotateZ(e){return $i.makeRotationZ(e),this.applyMatrix4($i),this}translate(e,t,i){return $i.makeTranslation(e,t,i),this.applyMatrix4($i),this}scale(e,t,i){return $i.makeScale(e,t,i),this.applyMatrix4($i),this}lookAt(e){return Xd.lookAt(e),Xd.updateMatrix(),this.applyMatrix4(Xd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xa).negate(),this.translate(xa.x,xa.y,xa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new We(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Fi.setFromBufferAttribute(s),this.morphTargetsRelative?(ap.addVectors(this.boundingBox.min,Fi.min),cp.addVectors(this.boundingBox.max,Fi.max),this.boundingBox.expandByPoint(ap),this.boundingBox.expandByPoint(cp)):(this.boundingBox.expandByPoint(Fi.min),this.boundingBox.expandByPoint(Fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(Fi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Lc.setFromBufferAttribute(a),this.morphTargetsRelative?(ap.addVectors(Fi.min,Lc.min),cp.addVectors(Fi.max,Lc.max),Fi.expandByPoint(ap),Fi.expandByPoint(cp)):(Fi.expandByPoint(Lc.min),Fi.expandByPoint(Lc.max))}Fi.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Nr.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Nr));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Nr.fromBufferAttribute(a,l),c&&(xa.fromBufferAttribute(e,l),Nr.add(xa)),r=Math.max(r,i.distanceToSquared(Nr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Vt(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new O,c[P]=new O;let u=new O,p=new O,h=new O,f=new Ne,d=new Ne,_=new Ne,g=new O,x=new O;function E(P,C,D){l[P]=l[C]=l[D]=1,u.fromBufferAttribute(i,P),p.fromBufferAttribute(i,C),h.fromBufferAttribute(i,D),f.fromBufferAttribute(s,P),d.fromBufferAttribute(s,C),_.fromBufferAttribute(s,D),p.sub(u),h.sub(u),d.sub(f),_.sub(f);let k=1/(d.x*_.y-_.x*d.y);isFinite(k)&&(g.copy(p).multiplyScalar(_.y).addScaledVector(h,-d.y).multiplyScalar(k),x.copy(h).multiplyScalar(d.x).addScaledVector(p,-_.x).multiplyScalar(k),a[P].add(g),a[C].add(g),a[D].add(g),c[P].add(x),c[C].add(x),c[D].add(x))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let P=0,C=v.length;P<C;++P){let D=v[P],k=D.start,F=D.count;for(let B=k,H=Math.min(e.count,k+F);B<H;B+=3)E(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let b=new O,A=new O,S=new O,m=new O;function T(P){S.fromBufferAttribute(r,P),m.copy(S);let C=a[P];b.copy(C),b.sub(S.multiplyScalar(S.dot(C))).normalize(),b.lengthSq()===0&&(Math.abs(m.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(m,b).normalize()),A.crossVectors(m,C);let k=A.dot(c[P])<0?-1:1;o.setXYZW(P,b.x,b.y,b.z,k)}for(let P=0,C=i.count;P<C;++P)l[P]&&T(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Vt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);let r=new O,s=new O,o=new O,a=new O,c=new O,l=new O,u=new O,p=new O;if(e)for(let h=0,f=e.count;h<f;h+=3){let d=e.getX(h+0),_=e.getX(h+1),g=e.getX(h+2);r.fromBufferAttribute(t,d),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),u.subVectors(o,s),p.subVectors(r,s),u.cross(p),a.fromBufferAttribute(i,d),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),a.add(u),c.add(u),l.add(u),i.setXYZ(d,a.x,a.y,a.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),p.subVectors(r,s),u.cross(p),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Nr.fromBufferAttribute(e,t),Nr.normalize(),e.setXYZ(t,Nr.x,Nr.y,Nr.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,p=a.normalized,h=new l.constructor(c.length*u),f=0,d=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*u;for(let x=0;x<u;x++)h[d++]=l[f++]}return new Vt(h,u,p)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,p=l.length;u<p;u++){let h=l[u],f=e(h,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let p=0,h=l.length;p<h;p++){let f=l[p];u.push(f.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],p=s[l];for(let h=0,f=p.length;h<f;h++)u.push(p[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let p=o[l];this.addGroup(p.start,p.count,p.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Vm,this.updateRanges=[],this.version=0,this.uuid=Kr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=iT(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=iT(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function iT(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Kr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var pi=new O,La=class n{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?$h(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)pi.fromBufferAttribute(this,t),pi.applyMatrix4(e),this.setXYZ(t,pi.x,pi.y,pi.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)pi.fromBufferAttribute(this,t),pi.applyNormalMatrix(e),this.setXYZ(t,pi.x,pi.y,pi.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)pi.fromBufferAttribute(this,t),pi.transformDirection(e),this.setXYZ(t,pi.x,pi.y,pi.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Hc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new Vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Hc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Wm(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):qm(e,this.data.array)}},jd=new O,oL=new O,aL=new tt,Ui=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=jd.subVectors(i,t).cross(oL.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(jd),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||aL.getNormalMatrix(e),r=this.coplanarPoint(jd).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},cL=0,Nn=class extends ur{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cL++}),this.uuid=Kr(),this.name="",this.type="Material",this.blending=Ba,this.side=Wr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mm,this.blendDst=Sm,this.blendEquation=Lo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=Sa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Op,this.stencilZFail=Op,this.stencilZPass=Op,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ie().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ui().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ne().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var ls=new O,Kd=new O,lp=new O,up=new O,zr=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ls)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ls.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ls.copy(this.origin).addScaledVector(this.direction,t),ls.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Kd.copy(e).add(t).multiplyScalar(.5),lp.copy(t).sub(e).normalize(),up.copy(this.origin).sub(Kd);let s=e.distanceTo(t)*.5,o=-this.direction.dot(lp),a=up.dot(this.direction),c=-up.dot(lp),l=up.lengthSq(),u=Math.abs(1-o*o),p,h,f,d;if(u>0)if(p=o*c-a,h=o*a-c,d=s*u,p>=0)if(h>=-d)if(h<=d){let _=1/u;p*=_,h*=_,f=p*(p+o*h+2*a)+h*(o*p+h+2*c)+l}else h=s,p=Math.max(0,-(o*h+a)),f=-p*p+h*(h+2*c)+l;else h=-s,p=Math.max(0,-(o*h+a)),f=-p*p+h*(h+2*c)+l;else h<=-d?(p=Math.max(0,-(-o*s+a)),h=p>0?-s:Math.min(Math.max(-s,-c),s),f=-p*p+h*(h+2*c)+l):h<=d?(p=0,h=Math.min(Math.max(-s,-c),s),f=h*(h+2*c)+l):(p=Math.max(0,-(o*s+a)),h=p>0?s:Math.min(Math.max(-s,-c),s),f=-p*p+h*(h+2*c)+l);else h=o>0?-s:s,p=Math.max(0,-(o*h+a)),f=-p*p+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,p),r&&r.copy(Kd).addScaledVector(lp,h),f}intersectSphere(e,t){if(e.radius<0)return null;ls.subVectors(e.center,this.origin);let i=ls.dot(this.direction),r=ls.dot(ls)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,p=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,r=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,r=(e.min.x-h.x)*l),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),p>=0?(a=(e.min.z-h.z)*p,c=(e.max.z-h.z)*p):(a=(e.max.z-h.z)*p,c=(e.min.z-h.z)*p),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ls)!==null}intersectTriangle(e,t,i,r,s){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,p=e.x-o.x,h=e.y-o.y,f=e.z-o.z,d=t.x-o.x,_=t.y-o.y,g=t.z-o.z,x=i.x-o.x,E=i.y-o.y,v=i.z-o.z,b=Math.abs(c),A=Math.abs(l),S=Math.abs(u),m,T,P,C,D,k,F,B,H,Y,$,ee;if(b>=A&&b>=S?(P=c,k=p,H=d,ee=x,c>=0?(m=l,T=u,C=h,D=f,F=_,B=g,Y=E,$=v):(m=u,T=l,C=f,D=h,F=g,B=_,Y=v,$=E)):A>=S?(P=l,k=h,H=_,ee=E,l>=0?(m=u,T=c,C=f,D=p,F=g,B=d,Y=v,$=x):(m=c,T=u,C=p,D=f,F=d,B=g,Y=x,$=v)):(P=u,k=f,H=g,ee=v,u>=0?(m=c,T=l,C=p,D=h,F=d,B=_,Y=x,$=E):(m=l,T=c,C=h,D=p,F=_,B=d,Y=E,$=x)),P===0)return null;let q=m/P,ie=T/P,he=1/P,me=C-q*k,Pe=D-ie*k,re=F-q*H,le=B-ie*H,Te=Y-q*ee,Fe=$-ie*ee,ye=Te*le-Fe*re,Ke=me*Fe-Pe*Te,Zt=re*Pe-le*me;if(r){if(ye<0||Ke<0||Zt<0)return null}else if((ye<0||Ke<0||Zt<0)&&(ye>0||Ke>0||Zt>0))return null;let Ve=ye+Ke+Zt;if(Ve===0)return null;let bt=he*(ye*k+Ke*H+Zt*ee);return(Ve>0?bt<0:bt>0)?null:this.at(bt/Ve,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bi=class extends Nn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rT=new Re,go=new zr,pp=new Ti,sT=new O,hp=new O,fp=new O,dp=new O,oT=new O,aT=new O,cT=new O,mp=new Ne,gp=new Ne,xp=new Ne,Yd=new lt,yp=new lt,lT=new O,_p=new O,de=class extends Dt{constructor(e=new At,t=new Bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,s=r.attributes[e],o=r.morphAttributes[e],a=r.morphTargetsRelative;i.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(o&&c){yp.setScalar(0);for(let l=0,u=o.length;l<u;l++){let p=c[l];p!==0&&(Yd.fromBufferAttribute(o[l],t),a?yp.addScaledVector(Yd,p):yp.addScaledVector(Yd.sub(i),p))}i.add(yp)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pp.copy(i.boundingSphere),pp.applyMatrix4(s),go.copy(e.ray).recast(e.near),!(pp.containsPoint(go.origin)===!1&&(go.intersectSphere(pp,sT)===null||go.origin.distanceToSquared(sT)>(e.far-e.near)**2))&&(rT.copy(s).invert(),go.copy(e.ray).applyMatrix4(rT),!(i.boundingBox!==null&&go.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,go)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,p=s.attributes.normal,h=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,_=h.length;d<_;d++){let g=h[d],x=o[g.materialIndex],E=Math.max(g.start,f.start),v=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));for(let b=E,A=v;b<A;b+=3){let S=a.getX(b),m=a.getX(b+1),T=a.getX(b+2);r=vp(this,x,e,i,l,u,p,S,m,T),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let d=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let g=d,x=_;g<x;g+=3){let E=a.getX(g),v=a.getX(g+1),b=a.getX(g+2);r=vp(this,o,e,i,l,u,p,E,v,b),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let d=0,_=h.length;d<_;d++){let g=h[d],x=o[g.materialIndex],E=Math.max(g.start,f.start),v=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let b=E,A=v;b<A;b+=3){let S=b,m=b+1,T=b+2;r=vp(this,x,e,i,l,u,p,S,m,T),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let d=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let g=d,x=_;g<x;g+=3){let E=g,v=g+1,b=g+2;r=vp(this,o,e,i,l,u,p,E,v,b),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function lL(n,e,t,i,r,s,o,a){let c;if(e.side===gi?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Wr,a),c===null)return null;_p.copy(a),_p.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(_p);return l<t.near||l>t.far?null:{distance:l,point:_p.clone(),object:n}}function vp(n,e,t,i,r,s,o,a,c,l){n.getVertexAttribute("position",a,hp),n.getVertexAttribute("position",c,fp),n.getVertexAttribute("position",l,dp);let u=lL(n,e,t,i,hp,fp,dp,lT);if(u){let p=new O;qc.getBarycoord(lT,hp,fp,dp,p),r&&(n.getVertexAttribute("uv",a,mp),n.getVertexAttribute("uv",c,gp),n.getVertexAttribute("uv",l,xp),u.uv=new Ne().addScaledVector(mp,p.x).addScaledVector(gp,p.y).addScaledVector(xp,p.z)),s&&(n.getVertexAttribute("uv1",a,mp),n.getVertexAttribute("uv1",c,gp),n.getVertexAttribute("uv1",l,xp),u.uv1=new Ne().addScaledVector(mp,p.x).addScaledVector(gp,p.y).addScaledVector(xp,p.z)),o&&(n.getVertexAttribute("normal",a,oT),n.getVertexAttribute("normal",c,aT),n.getVertexAttribute("normal",l,cT),u.normal=new O().addScaledVector(oT,p.x).addScaledVector(aT,p.y).addScaledVector(cT,p.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new O,materialIndex:0};qc.getNormal(hp,fp,dp,h.normal),u.face=h,u.barycoord=p}return u}var Dc=new lt,uT=new lt,pT=new lt,hT=new lt,Oc=new lt,bp=new O,Zd=new Ti,fT=new Re,Jd=new zr,bo=class extends de{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nm,this.bindMatrix=new Re,this.bindMatrixInverse=new Re,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ri),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,bp),this.boundingBox.expandByPoint(bp)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ti),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,bp),this.boundingSphere.expandByPoint(bp)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zd.copy(this.boundingSphere),Zd.applyMatrix4(r),e.ray.intersectsSphere(Zd)!==!1&&(fT.copy(r).invert(),Jd.copy(e.ray).applyMatrix4(fT),!(this.boundingBox!==null&&Jd.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Jd)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(Oc.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,Oc),i.x=Oc.x,i.y=Oc.y,i.z=Oc.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===nm?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===aE?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ge("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;uT.fromBufferAttribute(r.attributes.skinIndex,e),pT.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(Dc.copy(t),t.set(0,0,0,0)):(Dc.set(t.x,t.y,t.z,1),t.set(0,0,0)),Dc.applyMatrix4(this.bindMatrix);for(let s=0;s<4;s++){let o=pT.getComponent(s);if(o!==0){let a=uT.getComponent(s);hT.copy(Dc).applyMatrix4(i.boneInverses[a]).applyMatrix4(i.bones[a].matrixWorld),t.addScaledVector(hT,o)}}return t.isVector4&&(t.w=Dc.w),t.applyMatrix4(this.bindMatrixInverse)}},hs=class extends Dt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Da=class extends An{constructor(e=null,t=1,i=1,r,s,o,a,c,l=Xt,u=Xt,p,h){super(null,o,a,c,l,u,r,s,p,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},dT=new Re,uL=new Re,Mo=class n{constructor(e=[],t=[]){this.uuid=Kr(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Ge("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Re)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Re;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:uL;dT.multiplyMatrices(a,t[s]),dT.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Da(t,e,e,Xi,xi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let s=e.bones[i],o=t[s];o===void 0&&(Ge("Skeleton: No bone found with UUID:",s),o=new hs),this.bones.push(o),this.boneInverses.push(new Re().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=i[r];e.boneInverses.push(a.toArray())}return e}},fs=class extends Vt{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ya=new Re,mT=new Re,Mp=[],gT=new ri,pL=new Re,Nc=new de,Fc=new Ti,Zc=class extends de{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,pL)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ya),gT.copy(e.boundingBox).applyMatrix4(ya),this.boundingBox.union(gT)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ya),Fc.copy(e.boundingSphere).applyMatrix4(ya),this.boundingSphere.union(Fc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Nc.geometry=this.geometry,Nc.material=this.material,Nc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fc.copy(this.boundingSphere),Fc.applyMatrix4(i),e.ray.intersectsSphere(Fc)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ya),mT.multiplyMatrices(i,ya),Nc.matrixWorld=mT,Nc.raycast(e,Mp);for(let o=0,a=Mp.length;o<a;o++){let c=Mp[o];c.instanceId=s,c.object=this,t.push(c)}Mp.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new fs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Da(new Float32Array(r*this.count),r,this.count,uh,xi));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;return s[c]=a,s.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},xo=new Ti,hL=new Ne(.5,.5),Sp=new O,$s=class{constructor(e=new Ui,t=new Ui,i=new Ui,r=new Ui,s=new Ui,o=new Ui){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Wi,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],p=s[5],h=s[6],f=s[7],d=s[8],_=s[9],g=s[10],x=s[11],E=s[12],v=s[13],b=s[14],A=s[15];if(r[0].setComponents(l-o,f-u,x-d,A-E).normalize(),r[1].setComponents(l+o,f+u,x+d,A+E).normalize(),r[2].setComponents(l+a,f+p,x+_,A+v).normalize(),r[3].setComponents(l-a,f-p,x-_,A-v).normalize(),i)r[4].setComponents(c,h,g,b).normalize(),r[5].setComponents(l-c,f-h,x-g,A-b).normalize();else if(r[4].setComponents(l-c,f-h,x-g,A-b).normalize(),t===Wi)r[5].setComponents(l+c,f+h,x+g,A+b).normalize();else if(t===Ea)r[5].setComponents(c,h,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xo.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xo)}intersectsSprite(e){xo.center.set(0,0,0);let t=hL.distanceTo(e.center);return xo.radius=.7071067811865476+t,xo.applyMatrix4(e.matrixWorld),this.intersectsSphere(xo)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Sp.x=r.normal.x>0?e.max.x:e.min.x,Sp.y=r.normal.y>0?e.max.y:e.min.y,Sp.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Sp)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xT=new Re,Wp=class n{constructor(){this.coordinateSystem=Wi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];xT.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new $s),i[r].setFromProjectionMatrix(xT,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new $s),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var di=class extends Nn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},qp=new O,Xp=new O,yT=new Re,Uc=new zr,Tp=new Ti,Qd=new O,_T=new O,qn=class extends Dt{constructor(e=new At,t=new di){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)qp.fromBufferAttribute(t,r-1),Xp.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=qp.distanceTo(Xp);e.setAttribute("lineDistance",new We(i,1))}else Ge("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Tp.copy(i.boundingSphere),Tp.applyMatrix4(r),Tp.radius+=s,e.ray.intersectsSphere(Tp)===!1)return;yT.copy(r).invert(),Uc.copy(e.ray).applyMatrix4(yT);let a=s/r.getMaxScaleOnAxis(),c=a*a,l=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let _=f,g=d-1;_<g;_+=l){let x=u.getX(_),E=u.getX(_+1),v=Ep(this,e,Uc,c,x,E,_);v&&t.push(v)}if(this.isLineLoop){let _=u.getX(d-1),g=u.getX(f),x=Ep(this,e,Uc,c,_,g,d-1);x&&t.push(x)}}else{let f=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let _=f,g=d-1;_<g;_+=l){let x=Ep(this,e,Uc,c,_,_+1,_);x&&t.push(x)}if(this.isLineLoop){let _=Ep(this,e,Uc,c,d-1,f,d-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ep(n,e,t,i,r,s,o){let a=n.geometry.attributes.position;if(qp.fromBufferAttribute(a,r),Xp.fromBufferAttribute(a,s),t.distanceSqToSegment(qp,Xp,Qd,_T)>i)return;Qd.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Qd);if(!(l<e.near||l>e.far))return{distance:l,point:_T.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var vT=new O,bT=new O,ds=class extends qn{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)vT.fromBufferAttribute(t,r),bT.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+vT.distanceTo(bT);e.setAttribute("lineDistance",new We(i,1))}else Ge("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Jc=class extends qn{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},pr=class extends Nn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},MT=new Re,am=new zr,wp=new Ti,Ap=new O,ms=class extends Dt{constructor(e=new At,t=new pr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),wp.copy(i.boundingSphere),wp.applyMatrix4(r),wp.radius+=s,e.ray.intersectsSphere(wp)===!1)return;MT.copy(r).invert(),am.copy(e.ray).applyMatrix4(MT);let a=s/r.getMaxScaleOnAxis(),c=a*a,l=i.index,p=i.attributes.position;if(l!==null){let h=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let d=h,_=f;d<_;d++){let g=l.getX(d);Ap.fromBufferAttribute(p,g),ST(Ap,g,c,r,e,t,this)}}else{let h=Math.max(0,o.start),f=Math.min(p.count,o.start+o.count);for(let d=h,_=f;d<_;d++)Ap.fromBufferAttribute(p,d),ST(Ap,d,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ST(n,e,t,i,r,s,o){let a=am.distanceSqToPoint(n);if(a<t){let c=new O;am.closestPointToPoint(n,c),c.applyMatrix4(i);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Qc=class extends An{constructor(e=[],t=Ms,i,r,s,o,a,c,l,u){super(e,t,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var gs=class extends An{constructor(e,t,i=mr,r,s,o,a=Xt,c=Xt,l,u=kr,p=1){if(u!==kr&&u!==jr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:p};super(h,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ia(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},el=class extends gs{constructor(e,t=mr,i=Ms,r,s,o=Xt,a=Xt,c,l=kr){let u={width:e,height:e,depth:1},p=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,c,l),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},tl=class extends An{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},dn=class n extends At{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],p=[],h=0,f=0;d("z","y","x",-1,-1,i,t,e,o,s,0),d("z","y","x",1,-1,i,t,-e,o,s,1),d("x","z","y",1,1,e,i,t,r,o,2),d("x","z","y",1,-1,e,i,-t,r,o,3),d("x","y","z",1,-1,e,t,i,r,s,4),d("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(u,3)),this.setAttribute("uv",new We(p,2));function d(_,g,x,E,v,b,A,S,m,T,P){let C=b/m,D=A/T,k=b/2,F=A/2,B=S/2,H=m+1,Y=T+1,$=0,ee=0,q=new O;for(let ie=0;ie<Y;ie++){let he=ie*D-F;for(let me=0;me<H;me++){let Pe=me*C-k;q[_]=Pe*E,q[g]=he*v,q[x]=B,l.push(q.x,q.y,q.z),q[_]=0,q[g]=0,q[x]=S>0?1:-1,u.push(q.x,q.y,q.z),p.push(me/m),p.push(1-ie/T),$+=1}}for(let ie=0;ie<T;ie++)for(let he=0;he<m;he++){let me=h+he+H*ie,Pe=h+he+H*(ie+1),re=h+(he+1)+H*(ie+1),le=h+(he+1)+H*ie;c.push(me,Pe,le),c.push(Pe,re,le),ee+=6}a.addGroup(f,ee,P),f+=ee,h+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Xn=class n extends At{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],p=[],h=[],f=[],d=0,_=[],g=i/2,x=0;E(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new We(p,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(f,2));function E(){let b=new O,A=new O,S=0,m=(t-e)/i;for(let T=0;T<=s;T++){let P=[],C=T/s,D=C*(t-e)+e;for(let k=0;k<=r;k++){let F=k/r,B=F*c+a,H=Math.sin(B),Y=Math.cos(B);A.x=D*H,A.y=-C*i+g,A.z=D*Y,p.push(A.x,A.y,A.z),b.set(H,m,Y).normalize(),h.push(b.x,b.y,b.z),f.push(F,1-C),P.push(d++)}_.push(P)}for(let T=0;T<r;T++)for(let P=0;P<s;P++){let C=_[P][T],D=_[P+1][T],k=_[P+1][T+1],F=_[P][T+1];(e>0||P!==0)&&(u.push(C,D,F),S+=3),(t>0||P!==s-1)&&(u.push(D,k,F),S+=3)}l.addGroup(x,S,0),x+=S}function v(b){let A=d,S=new Ne,m=new O,T=0,P=b===!0?e:t,C=b===!0?1:-1;for(let k=1;k<=r;k++)p.push(0,g*C,0),h.push(0,C,0),f.push(.5,.5),d++;let D=d;for(let k=0;k<=r;k++){let B=k/r*c+a,H=Math.cos(B),Y=Math.sin(B);m.x=P*Y,m.y=g*C,m.z=P*H,p.push(m.x,m.y,m.z),h.push(0,C,0),S.x=H*.5+.5,S.y=Y*.5*C+.5,f.push(S.x,S.y),d++}for(let k=0;k<r;k++){let F=A+k,B=D+k;b===!0?u.push(B,B+1,F):u.push(B+1,B,F),T+=3}l.addGroup(x,T,b===!0?1:2),x+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var jp=class n extends At{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],o=[];a(r),l(i),u(),this.setAttribute("position",new We(s,3)),this.setAttribute("normal",new We(s.slice(),3)),this.setAttribute("uv",new We(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let v=new O,b=new O,A=new O;for(let S=0;S<t.length;S+=3)f(t[S+0],v),f(t[S+1],b),f(t[S+2],A),c(v,b,A,E)}function c(E,v,b,A){let S=A+1,m=[];for(let T=0;T<=S;T++){m[T]=[];let P=E.clone().lerp(b,T/S),C=v.clone().lerp(b,T/S),D=S-T;for(let k=0;k<=D;k++)k===0&&T===S?m[T][k]=P:m[T][k]=P.clone().lerp(C,k/D)}for(let T=0;T<S;T++)for(let P=0;P<2*(S-T)-1;P++){let C=Math.floor(P/2);P%2===0?(h(m[T][C+1]),h(m[T+1][C]),h(m[T][C])):(h(m[T][C+1]),h(m[T+1][C+1]),h(m[T+1][C]))}}function l(E){let v=new O;for(let b=0;b<s.length;b+=3)v.x=s[b+0],v.y=s[b+1],v.z=s[b+2],v.normalize().multiplyScalar(E),s[b+0]=v.x,s[b+1]=v.y,s[b+2]=v.z}function u(){let E=new O;for(let v=0;v<s.length;v+=3){E.x=s[v+0],E.y=s[v+1],E.z=s[v+2];let b=g(E)/2/Math.PI+.5,A=x(E)/Math.PI+.5;o.push(b,1-A)}d(),p()}function p(){for(let E=0;E<o.length;E+=6){let v=o[E+0],b=o[E+2],A=o[E+4],S=Math.max(v,b,A),m=Math.min(v,b,A);S>.9&&m<.1&&(v<.2&&(o[E+0]+=1),b<.2&&(o[E+2]+=1),A<.2&&(o[E+4]+=1))}}function h(E){s.push(E.x,E.y,E.z)}function f(E,v){let b=E*3;v.x=e[b+0],v.y=e[b+1],v.z=e[b+2]}function d(){let E=new O,v=new O,b=new O,A=new O,S=new Ne,m=new Ne,T=new Ne;for(let P=0,C=0;P<s.length;P+=9,C+=6){E.set(s[P+0],s[P+1],s[P+2]),v.set(s[P+3],s[P+4],s[P+5]),b.set(s[P+6],s[P+7],s[P+8]),S.set(o[C+0],o[C+1]),m.set(o[C+2],o[C+3]),T.set(o[C+4],o[C+5]),A.copy(E).add(v).add(b).divideScalar(3);let D=g(A);_(S,C+0,E,D),_(m,C+2,v,D),_(T,C+4,b,D)}}function _(E,v,b,A){A<0&&E.x===1&&(o[v]=E.x-1),b.x===0&&b.z===0&&(o[v]=A/2/Math.PI+.5)}function g(E){return Math.atan2(E.z,-E.x)}function x(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}};var nl=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ge("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let u=i[r],h=i[r+1]-u,f=(o-u)/h;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new Ne:new O);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new O,r=[],s=[],o=[],a=new O,c=new Re;for(let f=0;f<=e;f++){let d=f/e;r[f]=this.getTangentAt(d,new O)}s[0]=new O,o[0]=new O;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),p=Math.abs(r[0].y),h=Math.abs(r[0].z);u<=l&&(l=u,i.set(1,0,0)),p<=l&&(l=p,i.set(0,1,0)),h<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(st(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,d))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(st(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let d=1;d<=e;d++)s[d].applyMatrix4(c.makeRotationAxis(r[d],f*d)),o[d].crossVectors(r[d],s[d])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function fL(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=ME(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(i&&(s=yL(n,e,s,t)),n.length>80*t){a=n[0],c=n[1];let u=a,p=c;for(let h=t;h<r;h+=t){let f=n[h],d=n[h+1];f<a&&(a=f),d<c&&(c=d),f>u&&(u=f),d>p&&(p=d)}l=Math.max(u-a,p-c),l=l!==0?32767/l:0}return il(s,o,t,a,c,l,0),o}function ME(n,e,t,i,r){let s;if(r===RL(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=TT(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=TT(o/i|0,n[o],n[o+1],s);return s&&Oa(s,s.next)&&(sl(s),s=s.next),s}function So(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Oa(t,t.next)||an(t.prev,t,t.next)===0)){if(sl(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function il(n,e,t,i,r,s,o){if(!n)return;!o&&s&&SL(n,i,r,s);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(s?mL(n,i,r,s):dL(n)){e.push(c.i,n.i,l.i),sl(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=gL(So(n),e),il(n,e,t,i,r,s,2)):o===2&&xL(n,e,t,i,r,s):il(So(n),e,t,i,r,s,1);break}}}function dL(n){let e=n.prev,t=n,i=n.next;if(an(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(r,s,o),p=Math.min(a,c,l),h=Math.max(r,s,o),f=Math.max(a,c,l),d=i.next;for(;d!==e;){if(d.x>=u&&d.x<=h&&d.y>=p&&d.y<=f&&kc(r,a,s,c,o,l,d.x,d.y)&&an(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function mL(n,e,t,i){let r=n.prev,s=n,o=n.next;if(an(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,u=r.y,p=s.y,h=o.y,f=Math.min(a,c,l),d=Math.min(u,p,h),_=Math.max(a,c,l),g=Math.max(u,p,h),x=cm(f,d,e,t,i),E=cm(_,g,e,t,i),v=n.prevZ,b=n.nextZ;for(;v&&v.z>=x&&b&&b.z<=E;){if(v.x>=f&&v.x<=_&&v.y>=d&&v.y<=g&&v!==r&&v!==o&&kc(a,u,c,p,l,h,v.x,v.y)&&an(v.prev,v,v.next)>=0||(v=v.prevZ,b.x>=f&&b.x<=_&&b.y>=d&&b.y<=g&&b!==r&&b!==o&&kc(a,u,c,p,l,h,b.x,b.y)&&an(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;v&&v.z>=x;){if(v.x>=f&&v.x<=_&&v.y>=d&&v.y<=g&&v!==r&&v!==o&&kc(a,u,c,p,l,h,v.x,v.y)&&an(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;b&&b.z<=E;){if(b.x>=f&&b.x<=_&&b.y>=d&&b.y<=g&&b!==r&&b!==o&&kc(a,u,c,p,l,h,b.x,b.y)&&an(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function gL(n,e){let t=n;do{let i=t.prev,r=t.next.next;!Oa(i,r)&&TE(i,t,t.next,r)&&rl(i,r)&&rl(r,i)&&(e.push(i.i,t.i,r.i),sl(t),sl(t.next),t=n=r),t=t.next}while(t!==n);return So(t)}function xL(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&wL(o,a)){let c=EE(o,a);o=So(o,o.next),c=So(c,c.next),il(o,e,t,i,r,s,0),il(c,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function yL(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,c=s<o-1?e[s+1]*i:n.length,l=ME(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(EL(l))}r.sort(_L);for(let s=0;s<r.length;s++)t=vL(r[s],t);return t}function _L(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function vL(n,e){let t=bL(n,e);if(!t)return e;let i=EE(t,n);return So(i,i.next),So(t,t.next)}function bL(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(Oa(n,t))return t;do{if(Oa(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let p=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=i&&p>s&&(s=p,o=t.x<t.next.x?t:t.next,p===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&SE(r<l?i:s,r,c,l,r<l?s:i,r,t.x,t.y)){let p=Math.abs(r-t.y)/(i-t.x);rl(t,n)&&(p<u||p===u&&(t.x>o.x||t.x===o.x&&ML(o,t)))&&(o=t,u=p)}t=t.next}while(t!==a);return o}function ML(n,e){return an(n.prev,n,e.prev)<0&&an(e.next,n,n.next)<0}function SL(n,e,t,i){let r=n;do r.z===0&&(r.z=cm(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,TL(r)}function TL(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function cm(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function EL(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function SE(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function kc(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&SE(n,e,t,i,r,s,o,a)}function wL(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!AL(n,e)&&(rl(n,e)&&rl(e,n)&&IL(n,e)&&(an(n.prev,n,e.prev)||an(n,e.prev,e))||Oa(n,e)&&an(n.prev,n,n.next)>0&&an(e.prev,e,e.next)>0)}function an(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Oa(n,e){return n.x===e.x&&n.y===e.y}function TE(n,e,t,i){let r=Rp(an(n,e,t)),s=Rp(an(n,e,i)),o=Rp(an(t,i,n)),a=Rp(an(t,i,e));return!!(r!==s&&o!==a||r===0&&Ip(n,t,e)||s===0&&Ip(n,i,e)||o===0&&Ip(t,n,i)||a===0&&Ip(t,e,i))}function Ip(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Rp(n){return n>0?1:n<0?-1:0}function AL(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&TE(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function rl(n,e){return an(n.prev,n,n.next)<0?an(n,e,n.next)>=0&&an(n,n.prev,e)>=0:an(n,e,n.prev)<0||an(n,n.next,e)<0}function IL(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function EE(n,e){let t=lm(n.i,n.x,n.y),i=lm(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function TT(n,e,t,i){let r=lm(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function sl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function lm(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function RL(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var um=class{static triangulate(e,t,i=2){return fL(e,t,i)}},ol=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];ET(e),wT(i,e);let o=e.length;t.forEach(ET);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,wT(i,t[c]);let a=um.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function ET(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function wT(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ws=class n extends jp{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},To=class n extends At{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,p=e/a,h=t/c,f=[],d=[],_=[],g=[];for(let x=0;x<u;x++){let E=x*h-o;for(let v=0;v<l;v++){let b=v*p-s;d.push(b,-E,0),_.push(0,0,1),g.push(v/a),g.push(1-x/c)}}for(let x=0;x<c;x++)for(let E=0;E<a;E++){let v=E+l*x,b=E+l*(x+1),A=E+1+l*(x+1),S=E+1+l*x;f.push(v,b,S),f.push(b,A,S)}this.setIndex(f),this.setAttribute("position",new We(d,3)),this.setAttribute("normal",new We(_,3)),this.setAttribute("uv",new We(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var al=class n extends At{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],p=new O,h=new O,f=[],d=[],_=[],g=[];for(let x=0;x<=i;x++){let E=[],v=x/i,b=o+v*a,A=e*Math.cos(b),S=Math.sqrt(e*e-A*A),m=0;x===0&&o===0?m=.5/t:x===i&&c===Math.PI&&(m=-.5/t);for(let T=0;T<=t;T++){let P=T/t,C=r+P*s;p.x=-S*Math.cos(C),p.y=A,p.z=S*Math.sin(C),d.push(p.x,p.y,p.z),h.copy(p).normalize(),_.push(h.x,h.y,h.z),g.push(P+m,1-v),E.push(l++)}u.push(E)}for(let x=0;x<i;x++)for(let E=0;E<t;E++){let v=u[x][E+1],b=u[x][E],A=u[x+1][E],S=u[x+1][E+1];(x!==0||o>0)&&f.push(v,b,S),(x!==i-1||c<Math.PI)&&f.push(b,A,S)}this.setIndex(f),this.setAttribute("position",new We(d,3)),this.setAttribute("normal",new We(_,3)),this.setAttribute("uv",new We(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var xs=class n extends At{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);let c=[],l=[],u=[],p=[],h=new O,f=new O,d=new O;for(let _=0;_<=i;_++){let g=o+_/i*a;for(let x=0;x<=r;x++){let E=x/r*s;f.x=(e+t*Math.cos(g))*Math.cos(E),f.y=(e+t*Math.cos(g))*Math.sin(E),f.z=t*Math.sin(g),l.push(f.x,f.y,f.z),h.x=e*Math.cos(E),h.y=e*Math.sin(E),d.subVectors(f,h).normalize(),u.push(d.x,d.y,d.z),p.push(x/r),p.push(_/i)}}for(let _=1;_<=i;_++)for(let g=1;g<=r;g++){let x=(r+1)*_+g-1,E=(r+1)*(_-1)+g-1,v=(r+1)*(_-1)+g,b=(r+1)*_+g;c.push(x,E,b),c.push(E,v,b)}this.setIndex(c),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(u,3)),this.setAttribute("uv",new We(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function No(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(AT(r))r.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(AT(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function si(n){let e={};for(let t=0;t<n.length;t++){let i=No(n[t]);for(let r in i)e[r]=i[r]}return e}function AT(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function CL(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Xm(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var wE={clone:No,merge:si},PL=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,LL=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gr=class extends Nn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=PL,this.fragmentShader=LL,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=No(e.uniforms),this.uniformsGroups=CL(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Ie().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ne().fromArray(r.value);break;case"v3":this.uniforms[i].value=new O().fromArray(r.value);break;case"v4":this.uniforms[i].value=new lt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new tt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Re().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Kp=class extends Gr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ys=class extends Nn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mi=class extends ys{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ne(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return st(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return qi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){qi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Vr=class extends Nn{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Ie(16777215),this.specular=new Ie(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=gl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var cl=class extends Nn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=gl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Yp=class extends Nn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Zp=class extends Nn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Bc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function DL(n){function e(r,s){return n[r]-n[s]}let t=n.length,i=new Array(t);for(let r=0;r!==t;++r)i[r]=r;return i.sort(e),i}function IT(n,e,t){let i=n.length,r=new n.constructor(i);for(let s=0,o=0;o!==i;++s){let a=t[s]*e;for(let c=0;c!==e;++c)r[o++]=n[a+c]}return r}function OL(n,e,t,i){let r=1,s=n[0];for(;s!==void 0&&s[i]===void 0;)s=n[r++];if(s===void 0)return;let o=s[i];if(o!==void 0)if(Array.isArray(o))do o=s[i],o!==void 0&&(e.push(s.time),t.push(...o)),s=n[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[i],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=n[r++];while(s!==void 0);else do o=s[i],o!==void 0&&(e.push(s.time),t.push(o)),s=n[r++];while(s!==void 0)}var Hr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Jp=class extends Hr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rm,endingEnd:rm}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case sm:s=e,a=2*t-i;break;case om:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case sm:o=e,c=2*i-t;break;case om:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,p=this._offsetNext,h=this._weightPrev,f=this._weightNext,d=(i-t)/(r-t),_=d*d,g=_*d,x=-h*g+2*h*_-h*d,E=(1+h)*g+(-1.5-2*h)*_+(-.5+h)*d+1,v=(-1-f)*g+(1.5+f)*_+.5*d,b=f*g-f*_;for(let A=0;A!==a;++A)s[A]=x*o[u+A]+E*o[l+A]+v*o[c+A]+b*o[p+A];return s}},Qp=class extends Hr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(r-t),p=1-u;for(let h=0;h!==a;++h)s[h]=o[l+h]*p+o[c+h]*u;return s}},eh=class extends Hr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},th=class extends Hr{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,p=this.outTangents;if(!u||!p){let d=(i-t)/(r-t),_=1-d;for(let g=0;g!==a;++g)s[g]=o[l+g]*_+o[c+g]*d;return s}let h=a*2,f=e-1;for(let d=0;d!==a;++d){let _=o[l+d],g=o[c+d],x=f*h+d*2,E=p[x],v=p[x+1],b=e*h+d*2,A=u[b],S=u[b+1],m=FL(i,t,E,A,r);s[d]=AE(m,_,v,S,g)}return s}};function AE(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function NL(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function FL(n,e,t,i,r){let s=(n-e)/(r-e);for(let o=0;o<8;o++){let a=AE(s,e,t,i,r)-n;if(Math.abs(a)<1e-10)break;let c=NL(s,e,t,i,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-a/c))}return s}var Ei=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vs(t,this.TimeBufferType),this.values=Vs(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Vs(e.times,Array),values:Vs(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Bc(e.settings)&&(i.settings={inTangents:Vs(e.settings.inTangents,Array),outTangents:Vs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new eh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new th(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case yo:t=this.InterpolantFactoryMethodDiscrete;break;case _o:t=this.InterpolantFactoryMethodLinear;break;case Dp:t=this.InterpolantFactoryMethodSmooth;break;case im:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ge("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yo;case this.InterpolantFactoryMethodLinear:return _o;case this.InterpolantFactoryMethodSmooth:return Dp;case this.InterpolantFactoryMethodBezier:return im}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Bc(this.settings)&&(RT(this.settings.inTangents,e),RT(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Bc(this.settings)&&(CT(this.settings.inTangents,e),CT(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(je("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){je("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){je("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&CP(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){je("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Dp,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let p=a*i,h=p-i,f=p+i;for(let d=0;d!==i;++d){let _=t[p+d];if(_!==t[h+d]||_!==t[f+d]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let p=a*i,h=o*i;for(let f=0;f!==i;++f)t[h+f]=t[p+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Bc(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function RT(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function CT(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ei.prototype.ValueTypeName="";Ei.prototype.TimeBufferType=Float32Array;Ei.prototype.ValueBufferType=Float32Array;Ei.prototype.DefaultInterpolation=_o;var _s=class extends Ei{constructor(e,t,i){super(e,t,i)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=yo;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends Ei{constructor(e,t,i,r){super(e,t,i,r)}};ll.prototype.ValueTypeName="color";var hr=class extends Ei{constructor(e,t,i,r){super(e,t,i,r)}};hr.prototype.ValueTypeName="number";var nh=class extends Hr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)Tt.slerpFlat(s,0,o,l-a,o,l,c);return s}},fr=class extends Ei{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new nh(this.times,this.values,this.getValueSize(),e)}};fr.prototype.ValueTypeName="quaternion";fr.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends Ei{constructor(e,t,i){super(e,t,i)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=yo;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var $r=class extends Ei{constructor(e,t,i,r){super(e,t,i,r)}};$r.prototype.ValueTypeName="vector";var Eo=class{constructor(e="",t=-1,i=[],r=cE){this.name=e,this.tracks=i,this.duration=t,this.blendMode=r,this.uuid=Kr(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,r=1/(e.fps||1);for(let o=0,a=i.length;o!==a;++o)t.push(kL(i[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],i=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=i.length;s!==o;++s)t.push(Ei.toJSON(i[s]));return r}static CreateFromMorphTargetSequence(e,t,i,r){let s=t.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);let u=DL(c);c=IT(c,1,u),l=IT(l,1,u),!r&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new hr(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/i))}return new this(e,-1,o)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let r=e;i=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<i.length;r++)if(i[r].name===t)return i[r];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(s);if(u&&u.length>1){let p=u[1],h=r[p];h||(r[p]=h=[]),h.push(l)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,i));return o}resetDuration(){let e=this.tracks,t=0;for(let i=0,r=e.length;i!==r;++i){let s=this.tracks[i];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let i=0;i<this.tracks.length;i++)e.push(this.tracks[i].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function UL(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return hr;case"vector":case"vector2":case"vector3":case"vector4":return $r;case"color":return ll;case"quaternion":return fr;case"bool":case"boolean":return _s;case"string":return vs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function kL(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=UL(n.type);if(n.times===void 0){let i=[],r=[];OL(n.keys,i,r,"value"),n.times=i,n.values=r}let t;return e.parse!==void 0?t=e.parse(n):t=new e(n.name,n.times,n.values,n.interpolation),Bc(n.settings)&&(t.settings={inTangents:Vs(n.settings.inTangents,Float32Array),outTangents:Vs(n.settings.outTangents,Float32Array)}),t}var Ur={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(PT(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!PT(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function PT(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var ih=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,p){return l.push(u,p),this},this.removeHandler=function(u){let p=l.indexOf(u);return p!==-1&&l.splice(p,2),this},this.getHandler=function(u){for(let p=0,h=l.length;p<h;p+=2){let f=l[p],d=l[p+1];if(f.global&&(f.lastIndex=0),f.test(u))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},IE=new ih,In=class{constructor(e){this.manager=e!==void 0?e:IE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};In.DEFAULT_MATERIAL_NAME="__DEFAULT";var us={},pm=class extends Error{constructor(e,t){super(e),this.response=t}},wi=class extends In{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Ur.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0);return}if(us[e]!==void 0){us[e].push({onLoad:t,onProgress:i,onError:r});return}us[e]=[],us[e].push({onLoad:t,onProgress:i,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Ge("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=us[e],p=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=h?parseInt(h):0,d=f!==0,_=0,g=new ReadableStream({start(x){E();function E(){p.read().then(({done:v,value:b})=>{if(v)x.close();else{_+=b.byteLength;let A=new ProgressEvent("progress",{lengthComputable:d,loaded:_,total:f});for(let S=0,m=u.length;S<m;S++){let T=u[S];T.onProgress&&T.onProgress(A)}x.enqueue(b),E()}},v=>{x.error(v)})}}});return new Response(g)}else throw new pm(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a==="")return l.text();{let p=/charset="?([^;"\s]*)"?/i.exec(a),h=p&&p[1]?p[1].toLowerCase():void 0,f=new TextDecoder(h);return l.arrayBuffer().then(d=>f.decode(d))}}}).then(l=>{Ur.add(`file:${e}`,l);let u=us[e];delete us[e];for(let p=0,h=u.length;p<h;p++){let f=u[p];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=us[e];if(u===void 0)throw this.manager.itemError(e),l;delete us[e];for(let p=0,h=u.length;p<h;p++){let f=u[p];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var _a=new WeakMap,rh=class extends In{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Ur.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let p=_a.get(o);p===void 0&&(p=[],_a.set(o,p)),p.push({onLoad:t,onError:r})}return o}let a=wa("img");function c(){u(),t&&t(this);let p=_a.get(this)||[];for(let h=0;h<p.length;h++){let f=p[h];f.onLoad&&f.onLoad(this)}_a.delete(this),s.manager.itemEnd(e)}function l(p){u(),r&&r(p),Ur.remove(`image:${e}`);let h=_a.get(this)||[];for(let f=0;f<h.length;f++){let d=h[f];d.onError&&d.onError(p)}_a.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Ur.add(`image:${e}`,a),s.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var wo=class extends In{constructor(e){super(e)}load(e,t,i,r){let s=new An,o=new rh(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}},qs=class extends Dt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ul=class extends qs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},em=new Re,LT=new O,DT=new O,Na=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=Ii,this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $s,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;LT.setFromMatrixPosition(e.matrixWorld),t.position.copy(LT),DT.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(DT),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){em.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(em,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,c=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===Ea||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(em)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Cp=new O,Pp=new Tt,Fr=new O,pl=class extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Cp,Pp,Fr),Fr.x===1&&Fr.y===1&&Fr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cp,Pp,Fr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Cp,Pp,Fr),Fr.x===1&&Fr.y===1&&Fr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Cp,Pp,Fr.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Gs=new O,OT=new Ne,NT=new Ne,_n=class extends pl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vo*2*Math.atan(Math.tan(zc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gs.x,Gs.y).multiplyScalar(-e/Gs.z),Gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gs.x,Gs.y).multiplyScalar(-e/Gs.z)}getViewSize(e,t){return this.getViewBounds(e,OT,NT),t.subVectors(NT,OT)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(zc*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hm=class extends Na{constructor(){super(new _n(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,i=vo*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ao=class extends qs{constructor(e,t,i=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new hm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},fm=class extends Na{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0}},Xs=class extends qs{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new fm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Io=class extends pl{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},dm=class extends Na{constructor(){super(new Io(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bs=class extends qs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new dm}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},hl=class extends qs{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var dr=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var tm=new WeakMap,fl=class extends In{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Ge("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Ge("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Ur.get(`image-bitmap:${e}`);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(l=>{tm.has(o)===!0?(r&&r(tm.get(o)),s.manager.itemError(e),s.manager.itemEnd(e)):(t&&t(l),s.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},s.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ur.add(`image-bitmap:${e}`,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){r&&r(l),tm.set(c,l),Ur.remove(`image-bitmap:${e}`),s.manager.itemError(e),s.manager.itemEnd(e)});Ur.add(`image-bitmap:${e}`,c),s.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var va=-90,ba=1,Fa=class extends Dt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new _n(va,ba,e,t);r.layers=this.layers,this.add(r);let s=new _n(va,ba,e,t);s.layers=this.layers,this.add(s);let o=new _n(va,ba,e,t);o.layers=this.layers,this.add(o);let a=new _n(va,ba,e,t);a.layers=this.layers,this.add(a);let c=new _n(va,ba,e,t);c.layers=this.layers,this.add(c);let l=new _n(va,ba,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===Wi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ea)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,p=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(p,h,f),e.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},sh=class extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var jm="\\[\\]\\.:\\/",BL=new RegExp("["+jm+"]","g"),Km="[^"+jm+"]",zL="[^"+jm.replace("\\.","")+"]",GL=/((?:WC+[\/:])*)/.source.replace("WC",Km),VL=/(WCOD+)?/.source.replace("WCOD",zL),HL=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Km),$L=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Km),WL=new RegExp("^"+GL+VL+HL+$L+"$"),qL=["material","materials","bones","map"],Lp=["__proto__","constructor","prototype"],mm=class{constructor(e,t,i){let r=i||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Pt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(BL,"")}static parseTrackName(e){let t=WL.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);qL.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(Lp.includes(i)||Lp.includes(t.objectIndex)||Lp.includes(r)||Lp.includes(s)){je("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;je("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(o[s]===void 0){je("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=mm;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cxe=new Float32Array(1);var FT=new Re,Ro=class{constructor(e,t,i=0,r=1/0){this.ray=new zr(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Ra,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):je("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return FT.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(FT),this}intersectObject(e,t=!0,i=[]){return gm(e,this,i,t),i.sort(UT),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)gm(e[r],this,i,t);return i.sort(UT),i}};function UT(n,e){return n.distance-e.distance}function gm(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)gm(s[o],e,t,!0)}}var Ua=class{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=st(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(st(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var xm=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};var dl=class extends ds{constructor(e=10,t=10,i=4473924,r=8947848){i=new Ie(i),r=new Ie(r);let s=t/2,o=e/t,a=e/2,c=[],l=[];for(let h=0,f=0,d=-a;h<=t;h++,d+=o){c.push(-a,0,d,a,0,d),c.push(d,0,-a,d,0,a);let _=h===s?i:r;_.toArray(l,f),f+=3,_.toArray(l,f),f+=3,_.toArray(l,f),f+=3,_.toArray(l,f),f+=3}let u=new At;u.setAttribute("position",new We(c,3)),u.setAttribute("color",new We(l,3));let p=new di({vertexColors:!0,toneMapped:!1});super(u,p),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};var Co=class extends ur{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Ym(n,e,t,i){let r=XL(i);switch(t){case Fm:return n*e;case uh:return n*e/r.components*r.byteLength;case ph:return n*e/r.components*r.byteLength;case Zs:return n*e*2/r.components*r.byteLength;case hh:return n*e*2/r.components*r.byteLength;case Um:return n*e*3/r.components*r.byteLength;case Xi:return n*e*4/r.components*r.byteLength;case fh:return n*e*4/r.components*r.byteLength;case _l:case vl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case bl:case Ml:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mh:case xh:return Math.max(n,16)*Math.max(e,8)/4;case dh:case gh:return Math.max(n,8)*Math.max(e,8)/2;case yh:case _h:case bh:case Mh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case vh:case Sl:case Sh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Th:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Eh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case wh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Ah:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ih:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Rh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ch:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Ph:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Lh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Dh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Oh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Nh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Fh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Uh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case kh:case Bh:case zh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Gh:case Vh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Tl:case Hh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function XL(n){switch(n){case Ii:case Lm:return{byteLength:1,components:1};case Ga:case Dm:case gr:return{byteLength:2,components:1};case ch:case lh:return{byteLength:2,components:4};case mr:case ah:case xi:return{byteLength:4,components:1};case Om:case Nm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function YE(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function KL(n){let e=new WeakMap;function t(c,l){let u=c.array,p=c.usage,h=u.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,u,p),c.onUploadCallback();let d;if(u instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)d=n.HALF_FLOAT;else if(u instanceof Uint16Array)d=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)d=n.SHORT;else if(u instanceof Uint32Array)d=n.UNSIGNED_INT;else if(u instanceof Int32Array)d=n.INT;else if(u instanceof Int8Array)d=n.BYTE;else if(u instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:d,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:h}}function i(c,l,u){let p=l.array,h=l.updateRanges;if(n.bindBuffer(u,c),h.length===0)n.bufferSubData(u,0,p);else{h.sort(r);let f=0;for(let d=1;d<h.length;d++){let _=h[f],g=h[d];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,h[f]=g)}h.length=f+1;for(let d=0,_=h.length;d<_;d++){let g=h[d];n.bufferSubData(u,g.start*p.BYTES_PER_ELEMENT,p,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(c,l){return c.start-l.start}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function a(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let p=e.get(c);(!p||p.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,l),u.version=c.version}}return{get:s,remove:o,update:a}}var YL=`#ifdef USE_ALPHAHASH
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
#endif`,bD=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,MD=`#ifdef USE_DISPLACEMENTMAP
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
#endif`,b3=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M3=`#ifdef USE_IRIDESCENCEMAP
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
}`,b2=`#define TOON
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
}`,M2=`#define TOON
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
}`,dt={alphahash_fragment:YL,alphahash_pars_fragment:ZL,alphamap_fragment:JL,alphamap_pars_fragment:QL,alphatest_fragment:eD,alphatest_pars_fragment:tD,aomap_fragment:nD,aomap_pars_fragment:iD,batching_pars_vertex:rD,batching_vertex:sD,begin_vertex:oD,beginnormal_vertex:aD,bsdfs:cD,iridescence_fragment:lD,bumpmap_pars_fragment:uD,clipping_planes_fragment:pD,clipping_planes_pars_fragment:hD,clipping_planes_pars_vertex:fD,clipping_planes_vertex:dD,color_fragment:mD,color_pars_fragment:gD,color_pars_vertex:xD,color_vertex:yD,common:_D,defaultnormal_vertex:vD,displacementmap_pars_vertex:bD,displacementmap_vertex:MD,emissivemap_fragment:SD,emissivemap_pars_fragment:TD,colorspace_fragment:ED,colorspace_pars_fragment:wD,envmap_fragment:AD,envmap_common_pars_fragment:ID,envmap_pars_fragment:RD,envmap_pars_vertex:CD,envmap_physical_pars_fragment:GD,envmap_vertex:PD,fog_vertex:LD,fog_pars_vertex:DD,fog_fragment:OD,fog_pars_fragment:ND,gradientmap_pars_fragment:FD,lightmap_pars_fragment:UD,lights_lambert_fragment:kD,lights_lambert_pars_fragment:BD,lights_pars_begin:zD,lights_toon_fragment:VD,lights_toon_pars_fragment:HD,lights_phong_fragment:$D,lights_phong_pars_fragment:WD,lights_physical_fragment:qD,lights_physical_pars_fragment:XD,lights_fragment_begin:jD,lights_fragment_maps:KD,lights_fragment_end:YD,lightprobes_pars_fragment:ZD,logdepthbuf_fragment:JD,logdepthbuf_pars_fragment:QD,logdepthbuf_pars_vertex:e3,logdepthbuf_vertex:t3,map_fragment:n3,map_pars_fragment:i3,map_particle_fragment:r3,map_particle_pars_fragment:s3,metalnessmap_fragment:o3,metalnessmap_pars_fragment:a3,morphinstance_vertex:c3,morphcolor_vertex:l3,morphnormal_vertex:u3,morphtarget_pars_vertex:p3,morphtarget_vertex:h3,normal_fragment_begin:f3,normal_fragment_maps:d3,normal_pars_fragment:m3,normal_pars_vertex:g3,normal_vertex:x3,normalmap_pars_fragment:y3,clearcoat_normal_fragment_begin:_3,clearcoat_normal_fragment_maps:v3,clearcoat_pars_fragment:b3,iridescence_pars_fragment:M3,opaque_fragment:S3,packing:T3,premultiplied_alpha_fragment:E3,project_vertex:w3,dithering_fragment:A3,dithering_pars_fragment:I3,roughnessmap_fragment:R3,roughnessmap_pars_fragment:C3,shadowmap_pars_fragment:P3,shadowmap_pars_vertex:L3,shadowmap_vertex:D3,shadowmask_pars_fragment:O3,skinbase_vertex:N3,skinning_pars_vertex:F3,skinning_vertex:U3,skinnormal_vertex:k3,specularmap_fragment:B3,specularmap_pars_fragment:z3,tonemapping_fragment:G3,tonemapping_pars_fragment:V3,transmission_fragment:H3,transmission_pars_fragment:$3,uv_pars_fragment:W3,uv_pars_vertex:q3,uv_vertex:X3,worldpos_vertex:j3,background_vert:K3,background_frag:Y3,backgroundCube_vert:Z3,backgroundCube_frag:J3,cube_vert:Q3,cube_frag:e2,depth_vert:t2,depth_frag:n2,distance_vert:i2,distance_frag:r2,equirect_vert:s2,equirect_frag:o2,linedashed_vert:a2,linedashed_frag:c2,meshbasic_vert:l2,meshbasic_frag:u2,meshlambert_vert:p2,meshlambert_frag:h2,meshmatcap_vert:f2,meshmatcap_frag:d2,meshnormal_vert:m2,meshnormal_frag:g2,meshphong_vert:x2,meshphong_frag:y2,meshphysical_vert:_2,meshphysical_frag:v2,meshtoon_vert:b2,meshtoon_frag:M2,points_vert:S2,points_frag:T2,shadow_vert:E2,shadow_frag:w2,sprite_vert:A2,sprite_frag:I2},Rl=class extends ki{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Qc(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new dn(5,5,5),s=new Gr({name:"CubemapFromEquirect",uniforms:No(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gi,blending:Po});s.uniforms.tEquirect.value=t;let o=new de(r,s),a=t.minFilter;return t.minFilter===Xr&&(t.minFilter=On),new Fa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},Xh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Fa(1,10,null),this._boxMesh=new de(new dn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Ms||e.mapping===Ys?(this._cubemapMaterial===null&&(this._cubemapMaterial=CE(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=RE(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=CE(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=RE(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function jh(n,e,t){return new Rl(n,{minFilter:Xr,generateMipmaps:e,type:gr,colorSpace:fi,depthBuffer:t})}function Wa(n,e,t){return new Gr({name:n,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:gi,blending:Po,depthTest:!1,depthWrite:!1})}function RE(n){return Wa(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}var R2=256,PE=256,C2=512,Qm=class{constructor(e){this._cubeMapGenerator=new Xh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(wl(6/s),16),R2),a=Math.min(2*o,PE),c=2/a,l=2/o,u=Math.max(Math.sqrt(Math.max(s*s-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=jh(o,!1,!1),i.texture.minFilter=On);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=P2());let h=this._blurMaterial.uniforms;return h.envMap.value=p.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(p.width/a),h.sourceSize.value=a,h.radius.value=o>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Ms||e.mapping===Ys?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(wl(r),PE),C2);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=jh(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function P2(){return Wa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var we={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Zr={basic:{uniforms:si([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:si([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:si([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:si([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:si([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new Ie(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:si([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:si([we.points,we.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:si([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:si([we.common,we.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:si([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:si([we.sprite,we.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:si([we.common,we.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:si([we.lights,we.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Zr.physical={uniforms:si([Zr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};var Wh={r:0,b:0,g:0},L2=new Re,ZE=new tt;ZE.set(-1,0,0,0,1,0,0,0,1);function D2(n,e,t,i,r,s){let o=new Ie(0),a=r===!0?0:1,c,l,u=null,p=0,h=null,f=new WeakMap,d=null;function _(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let m=S.mapping;(m===Ms||m===Ys||m===Do||m===xl)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=g(A):S=e.get(S)}return S}function g(A){let S=A.background,m=f.get(A);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(A,m));let T=A.backgroundBlurriness;if(m.texture!==S||m.version!==S.pmremVersion||m.blurriness!==T){let P=S.image;if(!(P&&(S.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;d===null&&(d=new Qm(n)),m.renderTarget=d.fromTexture(S,T,m.renderTarget),m.texture!==S&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),S.addEventListener("dispose",m.onTextureDispose),m.texture=S),m.version=S.pmremVersion,m.blurriness=T}return m.renderTarget.texture}function x(A){let S=!1,m=_(A);m===null?v(o,a):m&&m.isColor&&(v(m,1),S=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,s):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function E(A,S){let m=_(S);m&&m.isCubeTexture?(l===void 0&&(l=new de(new dn(1,1,1),new Gr({name:"BackgroundCubeMaterial",uniforms:No(Zr.backgroundCube.uniforms),vertexShader:Zr.backgroundCube.vertexShader,fragmentShader:Zr.backgroundCube.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(L2.makeRotationFromEuler(S.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ZE),l.material.toneMapped=et.getTransfer(m.colorSpace)!==kt,(u!==m||p!==m.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=m,p=m.version,h=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(c===void 0&&(c=new de(new To(2,2),new Gr({name:"BackgroundMaterial",uniforms:No(Zr.background.uniforms),vertexShader:Zr.background.vertexShader,fragmentShader:Zr.background.fragmentShader,side:Wr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=m,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=et.getTransfer(m.colorSpace)!==kt,m.matrixAutoUpdate===!0&&m.updateMatrix(),c.material.uniforms.uvTransform.value.copy(m.matrix),(u!==m||p!==m.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=m,p=m.version,h=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function v(A,S){A.getRGB(Wh,Xm(n)),t.buffers.color.setClear(Wh.r,Wh.g,Wh.b,S,s)}function b(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(A,S=1){o.set(A),a=S,v(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(A){a=A,v(o,a)},render:x,addToRenderList:E,dispose:b}}function O2(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,o=!1;function a(D,k,F,B,H){let Y=!1,$=p(D,B,F,k);s!==$&&(s=$,l(s.object)),Y=f(D,B,F,H),Y&&d(D,B,F,H),H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,b(D,k,F,B),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function c(){return n.createVertexArray()}function l(D){return n.bindVertexArray(D)}function u(D){return n.deleteVertexArray(D)}function p(D,k,F,B){let H=B.wireframe===!0,Y=i[k.id];Y===void 0&&(Y={},i[k.id]=Y);let $=D.isInstancedMesh===!0?D.id:0,ee=Y[$];ee===void 0&&(ee={},Y[$]=ee);let q=ee[F.id];q===void 0&&(q={},ee[F.id]=q);let ie=q[H];return ie===void 0&&(ie=h(c()),q[H]=ie),ie}function h(D){let k=[],F=[],B=[];for(let H=0;H<t;H++)k[H]=0,F[H]=0,B[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:F,attributeDivisors:B,object:D,attributes:{},index:null}}function f(D,k,F,B){let H=s.attributes,Y=k.attributes,$=0,ee=F.getAttributes();for(let q in ee)if(ee[q].location>=0){let he=H[q],me=Y[q];if(me===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(me=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(me=D.instanceColor)),he===void 0||he.attribute!==me||me&&he.data!==me.data)return!0;$++}return s.attributesNum!==$||s.index!==B}function d(D,k,F,B){let H={},Y=k.attributes,$=0,ee=F.getAttributes();for(let q in ee)if(ee[q].location>=0){let he=Y[q];he===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(he=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(he=D.instanceColor));let me={};me.attribute=he,he&&he.data&&(me.data=he.data),H[q]=me,$++}s.attributes=H,s.attributesNum=$,s.index=B}function _(){let D=s.newAttributes;for(let k=0,F=D.length;k<F;k++)D[k]=0}function g(D){x(D,0)}function x(D,k){let F=s.newAttributes,B=s.enabledAttributes,H=s.attributeDivisors;F[D]=1,B[D]===0&&(n.enableVertexAttribArray(D),B[D]=1),H[D]!==k&&(n.vertexAttribDivisor(D,k),H[D]=k)}function E(){let D=s.newAttributes,k=s.enabledAttributes;for(let F=0,B=k.length;F<B;F++)k[F]!==D[F]&&(n.disableVertexAttribArray(F),k[F]=0)}function v(D,k,F,B,H,Y,$){$===!0?n.vertexAttribIPointer(D,k,F,H,Y):n.vertexAttribPointer(D,k,F,B,H,Y)}function b(D,k,F,B){_();let H=B.attributes,Y=F.getAttributes(),$=k.defaultAttributeValues;for(let ee in Y){let q=Y[ee];if(q.location>=0){let ie=H[ee];if(ie===void 0&&(ee==="instanceMatrix"&&D.instanceMatrix&&(ie=D.instanceMatrix),ee==="instanceColor"&&D.instanceColor&&(ie=D.instanceColor)),ie!==void 0){let he=ie.normalized,me=ie.itemSize,Pe=e.get(ie);if(Pe===void 0)continue;let re=Pe.buffer,le=Pe.type,Te=Pe.bytesPerElement,Fe=le===n.INT||le===n.UNSIGNED_INT||ie.gpuType===ah;if(ie.isInterleavedBufferAttribute){let ye=ie.data,Ke=ye.isInterleavedBuffer===!0?ye.stride:ye.itemSize,Zt=ie.offset;if(ye.isInstancedInterleavedBuffer||ye.isInstancedBufferAttribute){for(let Ve=0;Ve<q.locationSize;Ve++)x(q.location+Ve,ye.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let Ve=0;Ve<q.locationSize;Ve++)g(q.location+Ve);n.bindBuffer(n.ARRAY_BUFFER,re);for(let Ve=0;Ve<q.locationSize;Ve++)v(q.location+Ve,me/q.locationSize,le,he,Ke*Te,(Zt+me/q.locationSize*Ve)*Te,Fe)}else{if(ie.isInstancedBufferAttribute){for(let ye=0;ye<q.locationSize;ye++)x(q.location+ye,ie.meshPerAttribute);D.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ye=0;ye<q.locationSize;ye++)g(q.location+ye);n.bindBuffer(n.ARRAY_BUFFER,re);for(let ye=0;ye<q.locationSize;ye++)v(q.location+ye,me/q.locationSize,le,he,me*Te,me/q.locationSize*ye*Te,Fe)}}else if($!==void 0){let he=$[ee];if(he!==void 0)switch(he.length){case 2:n.vertexAttrib2fv(q.location,he);break;case 3:n.vertexAttrib3fv(q.location,he);break;case 4:n.vertexAttrib4fv(q.location,he);break;default:n.vertexAttrib1fv(q.location,he)}}}}E()}function A(){P();for(let D in i){let k=i[D];for(let F in k){let B=k[F];for(let H in B){let Y=B[H];for(let $ in Y)u(Y[$].object),delete Y[$];delete B[H]}}delete i[D]}}function S(D){if(i[D.id]===void 0)return;let k=i[D.id];for(let F in k){let B=k[F];for(let H in B){let Y=B[H];for(let $ in Y)u(Y[$].object),delete Y[$];delete B[H]}}delete i[D.id]}function m(D){for(let k in i){let F=i[k];for(let B in F){let H=F[B];if(H[D.id]===void 0)continue;let Y=H[D.id];for(let $ in Y)u(Y[$].object),delete Y[$];delete H[D.id]}}}function T(D){for(let k in i){let F=i[k],B=D.isInstancedMesh===!0?D.id:0,H=F[B];if(H!==void 0){for(let Y in H){let $=H[Y];for(let ee in $)u($[ee].object),delete $[ee];delete H[Y]}delete F[B],Object.keys(F).length===0&&delete i[k]}}}function P(){C(),o=!0,s!==r&&(s=r,l(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:g,disableUnusedAttributes:E}}function N2(n,e,t){let i;function r(c){i=c}function s(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function o(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let h=0;for(let f=0;f<u;f++)h+=l[f];t.update(h,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function F2(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(m){return!(m!==Xi&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let T=m===gr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==Ii&&m!==xi&&!T&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Ge("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),E=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:d,maxTextureSize:_,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:E,maxVaryings:v,maxFragmentUniforms:b,maxSamples:A,samples:S}}function U2(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Ui,a=new tt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,h){let f=p.length!==0||h||i!==0||r;return r=h,i=p.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(p,h){t=u(p,h,0)},this.setState=function(p,h,f){let d=p.clippingPlanes,_=p.clipIntersection,g=p.clipShadows,x=n.get(p);if(!r||d===null||d.length===0||s&&!g)s?u(null):l();else{let E=s?0:i,v=E*4,b=x.clippingState||null;c.value=b,b=u(d,h,v,f);for(let A=0;A!==v;++A)b[A]=t[A];x.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(p,h,f,d){let _=p!==null?p.length:0,g=null;if(_!==0){if(g=c.value,d!==!0||g===null){let x=f+_*4,E=h.matrixWorldInverse;a.getNormalMatrix(E),(g===null||g.length<x)&&(g=new Float32Array(x));for(let v=0,b=f;v!==_;++v,b+=4)o.copy(p[v]).applyMatrix4(E,a),o.normal.toArray(g,b),g[b+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var LE=256,k2=3,B2=20,JE=256,QE=16,z2=3,G2=new O,V2=new Ie,Kh=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Xh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=G2}=s,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let p=c.autoClear,h=c.autoClearColor,f=c.autoClearDepth,d=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(V2));let g=new Fa(i,r,u);return g.position.copy(a),g.update(c,e),c.autoClear=p,c.autoClearColor=h,c.autoClearDepth=f,c.autoClearStencil=d,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(LE,wl(e))}_fromTexture(e,t){e.mapping===Ms||e.mapping===Ys?this._setSize(e.image.length===0?LE:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=jh(e,!1,!1),i=Math.log2(e)-k2;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=jh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=H2(),this._integrationMaterial=$2());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/QE);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-z2)s.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(JE*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=c,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=W2());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function H2(){return Wa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function q2(n){let e=new WeakMap,t=new WeakMap,i=null;function r(h,f=!1){return h==null?null:f?o(h):s(h)}function s(h){if(h&&h.isTexture){let f=h.mapping;if(f===Do||f===xl)if(e.has(h)){let d=e.get(h).texture;return a(d,h.mapping)}else{let d=h.image;if(d&&d.height>0){let _=new Rl(d.height);return _.fromEquirectangularTexture(n,h),e.set(h,_),h.addEventListener("dispose",l),a(_.texture,h.mapping)}else return null}}return h}function o(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,d=f===Do||f===xl,_=f===Ms||f===Ys;if(d||_){let g=t.get(h),x=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return i===null&&(i=new Kh(n)),g=d?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{let E=h.image;return d&&E&&E.height>0||_&&E&&c(E)?(i===null&&(i=new Kh(n)),g=d?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function a(h,f){return f===Do?h.mapping=Ms:f===xl&&(h.mapping=Ys),h}function c(h){let f=0,d=6;for(let _=0;_<d;_++)h[_]!==void 0&&f++;return f===d}function l(h){let f=h.target;f.removeEventListener("dispose",l);let d=e.get(f);d!==void 0&&(e.delete(f),d.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let d=t.get(f);d!==void 0&&(t.delete(f),d.dispose())}function p(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:p}}function X2(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&qi("WebGLRenderer: "+i+" extension not supported."),r}}}function j2(n,e,t,i){let r={},s=new WeakMap,o=new FinalizationRegistry(d=>delete r[d]);function a(d){c(d.target)}function c(d){d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete r[d.id],o.unregister(d);let _=s.get(d);_&&(e.remove(_),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function l(d,_){return r[_.id]!==void 0||(_.addEventListener("dispose",a),r[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(d){let _=d.attributes;for(let g in _)e.update(_[g],n.ARRAY_BUFFER)}function p(d){let _=d.index,g=d.attributes.position,x=0;if(g===void 0)return;let E=_!==null?_.count:g.count-1,v=g.count>=65535?Hs:Br,b=new v(Math.ceil(E/3)*6,1),A=b.array;if(_!==null){let m=_.array;x=_.version;for(let T=0,P=0;T<E;T+=3){let C=m[T+0],D=m[T+1],k=m[T+2];A[P++]=C,A[P++]=D,A[P++]=D,A[P++]=k,A[P++]=k,A[P++]=C}}else{x=g.version;for(let m=0,T=0;m<E;m+=3){let P=m+0,C=m+1,D=m+2;A[T++]=P,A[T++]=C,A[T++]=C,A[T++]=D,A[T++]=D,A[T++]=P}}b.version=x;let S=s.get(d);S&&e.remove(S),s.set(d,b)}function h(d){let _=s.get(d);if(_){let g=d.index;g!==null&&_.version<g.version&&p(d)}else p(d);return s.get(d)}function f(){for(let d in r){let _=r[d].deref();_!==void 0&&c(_)}}return{get:l,update:u,getWireframeAttribute:h,dispose:f}}function K2(n,e,t){let i;function r(p){i=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function c(p,h){n.drawElements(i,h,s,p*o),t.update(h,i,1)}function l(p,h,f){f!==0&&(n.drawElementsInstanced(i,h,s,p*o,f),t.update(h,i,f))}function u(p,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,p,0,f);let _=0;for(let g=0;g<f;g++)_+=h[g];t.update(_,i,1)}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Y2(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:je("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Z2(n,e,t){let i=new WeakMap,r=new lt;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,p=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==p){let P=function(){m.dispose(),i.delete(a),a.removeEventListener("dispose",P)};h!==void 0&&h.texture.dispose();let f=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],v=0;f===!0&&(v=1),d===!0&&(v=2),_===!0&&(v=3);let b=a.attributes.position.count*v,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let S=new Float32Array(b*A*4*p),m=new $c(S,b,A,p);m.type=xi,m.needsUpdate=!0;let T=v*4;for(let C=0;C<p;C++){let D=g[C],k=x[C],F=E[C],B=b*A*4*C;for(let H=0;H<D.count;H++){let Y=H*T;f===!0&&(r.fromBufferAttribute(D,H),S[B+Y+0]=r.x,S[B+Y+1]=r.y,S[B+Y+2]=r.z,S[B+Y+3]=0),d===!0&&(r.fromBufferAttribute(k,H),S[B+Y+4]=r.x,S[B+Y+5]=r.y,S[B+Y+6]=r.z,S[B+Y+7]=0),_===!0&&(r.fromBufferAttribute(F,H),S[B+Y+8]=r.x,S[B+Y+9]=r.y,S[B+Y+10]=r.z,S[B+Y+11]=F.itemSize===4?r.w:1)}}h={count:p,texture:m,size:new Ne(b,A)},i.set(a,h),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];let d=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",d),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function J2(n,e,t,i,r){let s=new WeakMap;function o(l){let u=r.render.frame,p=l.geometry,h=e.get(l,p);if(s.get(h)!==u&&(e.update(h),s.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==u&&(f.update(),s.set(f,u))}return h}function a(){s=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Q2={[Tm]:"LINEAR_TONE_MAPPING",[Em]:"REINHARD_TONE_MAPPING",[wm]:"CINEON_TONE_MAPPING",[Am]:"ACES_FILMIC_TONE_MAPPING",[Rm]:"AGX_TONE_MAPPING",[Cm]:"NEUTRAL_TONE_MAPPING",[Im]:"CUSTOM_TONE_MAPPING"};function eO(n,e,t,i,r,s){let o=new ki(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new At;u.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new We([0,2,0,0,2,0],2));let p=new Kp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new de(u,p),f=new Io(-1,1,1,-1,0,1),d=null,_=null,g=!1,x,E=null,v=[],b=!1,A=performance.now();this.setSize=function(S,m){o.setSize(S,m),a!==null&&a.setSize(S,m),c!==null&&c.setSize(S,m);for(let T=0;T<v.length;T++){let P=v[T];P.setSize&&P.setSize(S,m)}},this.setEffects=function(S){v=S,b=v.length>0&&v[0].isRenderPass===!0;let m=o.width,T=o.height;v.length>0&&a===null&&(a=new ki(m,T,{type:gr,depthBuffer:!1,stencilBuffer:!1}),c=new ki(m,T,{type:gr,depthBuffer:!1,stencilBuffer:!1}));let P=r===!0&&v.some(C=>C.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&l===null&&(l=new gs(m,T),s===!0&&(l.format=jr,l.type=Oo)),o.dispose(),o.depthTexture=P?l:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let C=0;C<v.length;C++){let D=v[C];D.setSize&&D.setSize(m,T),P&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(l)}},this.begin=function(S,m){if(g||S.toneMapping===qr&&v.length===0)return!1;if(E=m,m!==null){let T=m.width,P=m.height;(o.width!==T||o.height!==P)&&this.setSize(T,P)}return b===!1&&S.setRenderTarget(o),x=S.toneMapping,S.toneMapping=qr,!0},this.hasRenderPass=function(){return b},this.end=function(S){S.toneMapping=x,g=!0;let m=performance.now(),T=(m-A)/1e3;A=m;let P=o,C=a;for(let D=0;D<v.length;D++){let k=v[D];k.enabled!==!1&&(k.render(S,C,P,T),k.needsSwap!==!1&&(P=C,C=C===a?c:a))}if(d!==S.outputColorSpace||_!==S.toneMapping){d=S.outputColorSpace,_=S.toneMapping,p.defines={},et.getTransfer(d)===kt&&(p.defines.SRGB_TRANSFER="");let D=Q2[_];D&&(p.defines[D]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=P.texture,S.setRenderTarget(E),S.render(h,f),E=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),p.dispose()}}var ew=new An,tw=new gs(1,1),nw=new el(1),iw=new $c,rw=new $p,sw=new Qc,DE=[],OE=[],NE=new Float32Array(16),FE=new Float32Array(9),UE=new Float32Array(4);function qa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=DE[r];if(s===void 0&&(s=new Float32Array(r),DE[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Fn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Un(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Zh(n,e){let t=OE[e];t===void 0&&(t=new Int32Array(e),OE[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function tO(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function nO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;n.uniform2fv(this.addr,e),Un(t,e)}}function iO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Fn(t,e))return;n.uniform3fv(this.addr,e),Un(t,e)}}function rO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;n.uniform4fv(this.addr,e),Un(t,e)}}function sO(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Fn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Un(t,e)}else{if(Fn(t,i))return;UE.set(i),n.uniformMatrix2fv(this.addr,!1,UE),Un(t,i)}}function oO(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Fn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Un(t,e)}else{if(Fn(t,i))return;FE.set(i),n.uniformMatrix3fv(this.addr,!1,FE),Un(t,i)}}function aO(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Fn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Un(t,e)}else{if(Fn(t,i))return;NE.set(i),n.uniformMatrix4fv(this.addr,!1,NE),Un(t,i)}}function cO(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function lO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;n.uniform2iv(this.addr,e),Un(t,e)}}function uO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Fn(t,e))return;n.uniform3iv(this.addr,e),Un(t,e)}}function pO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;n.uniform4iv(this.addr,e),Un(t,e)}}function hO(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function fO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Fn(t,e))return;n.uniform2uiv(this.addr,e),Un(t,e)}}function dO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Fn(t,e))return;n.uniform3uiv(this.addr,e),Un(t,e)}}function mO(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Fn(t,e))return;n.uniform4uiv(this.addr,e),Un(t,e)}}function Jh(n){return n.version===0&&(n.compareFunction=Gm,n.needsUpdate=!0),n}function gO(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Jh(tw):s=ew,t.setTexture2D(e||s,r)}function xO(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||rw,r)}function yO(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Jh(nw):s=sw,t.setTextureCube(e||s,r)}function _O(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||iw,r)}function vO(n){switch(n){case 5126:return tO;case 35664:return nO;case 35665:return iO;case 35666:return rO;case 35674:return sO;case 35675:return oO;case 35676:return aO;case 5124:case 35670:return cO;case 35667:case 35671:return lO;case 35668:case 35672:return uO;case 35669:case 35673:return pO;case 5125:return hO;case 36294:return fO;case 36295:return dO;case 36296:return mO;case 35678:case 36198:case 36298:case 36306:case 35682:return gO;case 35679:case 36299:case 36307:return xO;case 35680:case 36300:case 36308:case 36293:return yO;case 36289:case 36303:case 36311:case 36292:return _O}}function bO(n,e){n.uniform1fv(this.addr,e)}function MO(n,e){let t=qa(e,this.size,2);n.uniform2fv(this.addr,t)}function SO(n,e){let t=qa(e,this.size,3);n.uniform3fv(this.addr,t)}function TO(n,e){let t=qa(e,this.size,4);n.uniform4fv(this.addr,t)}function EO(n,e){let t=qa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function wO(n,e){let t=qa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function AO(n,e){let t=qa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function IO(n,e){n.uniform1iv(this.addr,e)}function RO(n,e){n.uniform2iv(this.addr,e)}function CO(n,e){n.uniform3iv(this.addr,e)}function PO(n,e){n.uniform4iv(this.addr,e)}function LO(n,e){n.uniform1uiv(this.addr,e)}function DO(n,e){n.uniform2uiv(this.addr,e)}function OO(n,e){n.uniform3uiv(this.addr,e)}function NO(n,e){n.uniform4uiv(this.addr,e)}function FO(n,e,t){let i=this.cache,r=e.length,s=Zh(t,r);Fn(i,s)||(n.uniform1iv(this.addr,s),Un(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=Jh(tw):o=ew;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function UO(n,e,t){let i=this.cache,r=e.length,s=Zh(t,r);Fn(i,s)||(n.uniform1iv(this.addr,s),Un(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||rw,s[o])}function kO(n,e,t){let i=this.cache,r=e.length,s=Zh(t,r);Fn(i,s)||(n.uniform1iv(this.addr,s),Un(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Jh(nw):o=sw;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function BO(n,e,t){let i=this.cache,r=e.length,s=Zh(t,r);Fn(i,s)||(n.uniform1iv(this.addr,s),Un(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||iw,s[o])}function zO(n){switch(n){case 5126:return bO;case 35664:return MO;case 35665:return SO;case 35666:return TO;case 35674:return EO;case 35675:return wO;case 35676:return AO;case 5124:case 35670:return IO;case 35667:case 35671:return RO;case 35668:case 35672:return CO;case 35669:case 35673:return PO;case 5125:return LO;case 36294:return DO;case 36295:return OO;case 36296:return NO;case 35678:case 36198:case 36298:case 36306:case 35682:return FO;case 35679:case 36299:case 36307:return UO;case 35680:case 36300:case 36308:case 36293:return kO;case 36289:case 36303:case 36311:case 36292:return BO}}var eg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=vO(t.type)}},tg=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zO(t.type)}},ng=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Zm=/(\w+)(\])?(\[|\.)?/g;function kE(n,e){n.seq.push(e),n.map[e.id]=e}function GO(n,e,t){let i=n.name,r=i.length;for(Zm.lastIndex=0;;){let s=Zm.exec(i),o=Zm.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){kE(t,l===void 0?new eg(a,n,e):new tg(a,n,e));break}else{let p=t.map[a];p===void 0&&(p=new ng(a),kE(t,p)),t=p}}}var $a=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);GO(a,c,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function BE(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var VO=37297,HO=0;function $O(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var zE=new tt;function WO(n){et._getMatrix(zE,et.workingColorSpace,n);let e=`mat3( ${zE.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(n)){case Vc:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function GE(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+$O(n.getShaderSource(e),a)}else return s}function qO(n,e){let t=WO(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var XO={[Tm]:"Linear",[Em]:"Reinhard",[wm]:"Cineon",[Am]:"ACESFilmic",[Rm]:"AgX",[Cm]:"Neutral",[Im]:"Custom"};function jO(n,e){let t=XO[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var qh=new O;function KO(){et.getLuminanceCoefficients(qh);let n=qh.x.toFixed(4),e=qh.y.toFixed(4),t=qh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function YO(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Il).join(`
`)}function ZO(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function JO(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Il(n){return n!==""}function VE(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function HE(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var QO=/^[ \t]*#include +<([\w\d./]+)>/gm;function ig(n){return n.replace(QO,eN)}function eN(n,e){let t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ig(t)}var tN=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $E(n){return n.replace(tN,nN)}function nN(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function WE(n){let e=`precision ${n.precision} float;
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
`),g=[WE(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qr?"#define TONE_MAPPING":"",t.toneMapping!==qr?dt.tonemapping_pars_fragment:"",t.toneMapping!==qr?jO("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,qO("linearToOutputTexel",t.outputColorSpace),KO(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Il).join(`
`)),o=ig(o),o=VE(o,t),o=HE(o,t),a=ig(a),a=VE(a,t),a=HE(a,t),o=$E(o),a=$E(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===Hm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let E=x+_+o,v=x+g+a,b=BE(r,r.VERTEX_SHADER,E),A=BE(r,r.FRAGMENT_SHADER,v);r.attachShader(d,b),r.attachShader(d,A),t.index0AttributeName!==void 0?r.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(d,0,"position"),r.linkProgram(d);function S(C){if(n.debug.checkShaderErrors){let D=r.getProgramInfoLog(d)||"",k=r.getShaderInfoLog(b)||"",F=r.getShaderInfoLog(A)||"",B=D.trim(),H=k.trim(),Y=F.trim(),$=!0,ee=!0;if(r.getProgramParameter(d,r.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,d,b,A);else{let q=GE(r,b,"vertex"),ie=GE(r,A,"fragment");je("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(d,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+q+`
`+ie)}else B!==""?Ge("WebGLProgram: Program Info Log:",B):(H===""||Y==="")&&(ee=!1);ee&&(C.diagnostics={runnable:$,programLog:B,vertexShader:{log:H,prefix:_},fragmentShader:{log:Y,prefix:g}})}r.deleteShader(b),r.deleteShader(A),m=new $a(r,d),T=JO(r,d)}let m;this.getUniforms=function(){return m===void 0&&S(this),m};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(d,VO)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=HO++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=b,this.fragmentShader=A,this}var uN=0,rg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new sg(e),t.set(e,i)),i}},sg=class{constructor(e){this.id=uN++,this.code=e,this.usedTimes=0}};function pN(n){return n===Zs||n===Sl||n===Tl}function hN(n,e,t,i,r,s){let o=new Ra,a=new rg,c=new Set,l=[],u=new Map,p=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return c.add(m),m===0?"uv":`uv${m}`}function d(m,T,P,C,D,k){let F=C.fog,B=D.geometry,H=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?C.environment:null,Y=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,$=e.get(m.envMap||H,Y),ee=h[m.type],q=i.precision;m.precision!==null&&(q=i.getMaxPrecision(m.precision),q!==m.precision&&Ge("WebGLProgram.getParameters:",m.precision,"not supported, using",q,"instead."));let ie=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,he=ie!==void 0?ie.length:0,me=0;B.morphAttributes.position!==void 0&&(me=1),B.morphAttributes.normal!==void 0&&(me=2),B.morphAttributes.color!==void 0&&(me=3);let Pe,re,le,Te;if(ee){let Se=Zr[ee];Pe=Se.vertexShader,re=Se.fragmentShader}else{Pe=m.vertexShader,re=m.fragmentShader;let Se=a.getVertexShaderStage(m),ut=a.getFragmentShaderStage(m);a.update(m,Se,ut),le=Se.id,Te=ut.id}let Fe=n.getRenderTarget(),ye=n.state.buffers.depth.getReversed(),Ke=D.isInstancedMesh===!0,Zt=D.isBatchedMesh===!0,Ve=!!m.map,bt=!!m.matcap,Ft=!!$,mt=Ft&&$.isPMREMTexture===!0,Mn=!!m.aoMap,Ye=!!m.lightMap,yi=!!m.bumpMap&&m.wireframe===!1,Bt=!!m.normalMap,Pi=!!m.displacementMap,Rn=!!m.emissiveMap,jn=!!m.metalnessMap,_i=!!m.roughnessMap,vi=m.anisotropy>0,G=m.clearcoat>0,oi=m.diffuseRoughness>0,$t=m.dispersion>0,zt=m.retroreflectivity>0,ge=m.iridescence>0,ln=m.sheen>0,$e=m.transmission>0,Je=vi&&!!m.anisotropyMap,L=G&&!!m.clearcoatMap,M=G&&!!m.clearcoatNormalMap,N=G&&!!m.clearcoatRoughnessMap,Z=oi&&!!m.diffuseRoughnessMap,W=ge&&!!m.iridescenceMap,se=ge&&!!m.iridescenceThicknessMap,ue=ln&&!!m.sheenColorMap,Q=ln&&!!m.sheenRoughnessMap,ne=!!m.specularMap,fe=!!m.specularColorMap,Le=!!m.specularIntensityMap,U=$e&&!!m.transmissionMap,te=$e&&!!m.thicknessMap,oe=!!m.gradientMap,pe=!!m.alphaMap,_e=m.alphaTest>0,Me=!!m.alphaHash,Ze=!!m.extensions,ae=qr;m.toneMapped&&(Fe===null||Fe.isXRRenderTarget===!0)&&(ae=n.toneMapping);let at=mt?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,ze={shaderID:ee,shaderType:m.type,shaderName:m.name,vertexShader:Pe,fragmentShader:re,defines:m.defines,customVertexShaderID:le,customFragmentShaderID:Te,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:q,batching:Zt,batchingColor:Zt&&D._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&D.instanceColor!==null,instancingMorph:Ke&&D.morphTexture!==null,outputColorSpace:Fe===null?n.outputColorSpace:Fe.isXRRenderTarget===!0?Fe.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Ve,matcap:bt,envMap:Ft,envMapMode:Ft&&$.mapping,envMapPMREM:mt,envMapMaxLod:mt?at.length-1:null,envMapSize:mt?at[0].width:null,aoMap:Mn,lightMap:Ye,bumpMap:yi,normalMap:Bt,displacementMap:Pi,emissiveMap:Rn,normalMapObjectSpace:Bt&&m.normalMapType===uE,normalMapTangentSpace:Bt&&m.normalMapType===Ha,packedNormalMap:Bt&&m.normalMapType===Ha&&pN(m.normalMap.format),metalnessMap:jn,roughnessMap:_i,anisotropy:vi,anisotropyMap:Je,clearcoat:G,clearcoatMap:L,clearcoatNormalMap:M,clearcoatRoughnessMap:N,diffuseRoughness:oi,diffuseRoughnessMap:Z,dispersion:$t,retroreflection:zt,iridescence:ge,iridescenceMap:W,iridescenceThicknessMap:se,sheen:ln,sheenColorMap:ue,sheenRoughnessMap:Q,specularMap:ne,specularColorMap:fe,specularIntensityMap:Le,transmission:$e,transmissionMap:U,thicknessMap:te,gradientMap:oe,opaque:m.transparent===!1&&m.blending===Ba&&m.alphaToCoverage===!1,alphaMap:pe,alphaTest:_e,alphaHash:Me,combine:m.combine,mapUv:Ve&&f(m.map.channel),aoMapUv:Mn&&f(m.aoMap.channel),lightMapUv:Ye&&f(m.lightMap.channel),bumpMapUv:yi&&f(m.bumpMap.channel),normalMapUv:Bt&&f(m.normalMap.channel),displacementMapUv:Pi&&f(m.displacementMap.channel),emissiveMapUv:Rn&&f(m.emissiveMap.channel),metalnessMapUv:jn&&f(m.metalnessMap.channel),roughnessMapUv:_i&&f(m.roughnessMap.channel),anisotropyMapUv:Je&&f(m.anisotropyMap.channel),clearcoatMapUv:L&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:M&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Z&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:W&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:se&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(m.sheenRoughnessMap.channel),specularMapUv:ne&&f(m.specularMap.channel),specularColorMapUv:fe&&f(m.specularColorMap.channel),specularIntensityMapUv:Le&&f(m.specularIntensityMap.channel),transmissionMapUv:U&&f(m.transmissionMap.channel),thicknessMapUv:te&&f(m.thicknessMap.channel),alphaMapUv:pe&&f(m.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Bt||vi),vertexNormals:!!B.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!B.attributes.uv&&(Ve||pe),fog:!!F,useFog:m.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||B.attributes.normal===void 0&&Bt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:ye,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:me,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(Se=>Se.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:Ve&&m.map.isVideoTexture===!0&&et.getTransfer(m.map.colorSpace)===kt,decodeVideoTextureEmissive:Rn&&m.emissiveMap.isVideoTexture===!0&&et.getTransfer(m.emissiveMap.colorSpace)===kt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ai,flipSided:m.side===gi,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ze&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&m.extensions.multiDraw===!0||Zt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function _(m){let T=[];if(m.shaderID?T.push(m.shaderID):(T.push(m.customVertexShaderID),T.push(m.customFragmentShaderID)),m.defines!==void 0)for(let P in m.defines)T.push(P),T.push(m.defines[P]);return m.isRawShaderMaterial===!1&&(g(T,m),x(T,m)),T.push(m.customProgramCacheKey),T.join()}function g(m,T){m.push(T.precision),m.push(T.outputColorSpace),m.push(T.envMapMode),m.push(T.envMapPMREM),m.push(T.envMapMaxLod),m.push(T.envMapSize),m.push(T.mapUv),m.push(T.alphaMapUv),m.push(T.lightMapUv),m.push(T.aoMapUv),m.push(T.bumpMapUv),m.push(T.normalMapUv),m.push(T.displacementMapUv),m.push(T.emissiveMapUv),m.push(T.metalnessMapUv),m.push(T.roughnessMapUv),m.push(T.anisotropyMapUv),m.push(T.clearcoatMapUv),m.push(T.clearcoatNormalMapUv),m.push(T.clearcoatRoughnessMapUv),m.push(T.diffuseRoughnessMapUv),m.push(T.iridescenceMapUv),m.push(T.iridescenceThicknessMapUv),m.push(T.sheenColorMapUv),m.push(T.sheenRoughnessMapUv),m.push(T.specularMapUv),m.push(T.specularColorMapUv),m.push(T.specularIntensityMapUv),m.push(T.transmissionMapUv),m.push(T.thicknessMapUv),m.push(T.combine),m.push(T.fogExp2),m.push(T.sizeAttenuation),m.push(T.morphTargetsCount),m.push(T.numSunLights),m.push(T.numDirLights),m.push(T.numPointLights),m.push(T.numSpotLights),m.push(T.numSpotLightMaps),m.push(T.numHemiLights),m.push(T.numRectAreaLights),m.push(T.numSunLightShadows),m.push(T.numDirLightShadows),m.push(T.numPointLightShadows),m.push(T.numSpotLightShadows),m.push(T.numSpotLightShadowsWithMaps),m.push(T.numLightProbeGrids),m.push(T.shadowMapType),m.push(T.toneMapping),m.push(T.numClippingPlanes),m.push(T.numClipIntersection),m.push(T.depthPacking)}function x(m,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function E(m){let T=h[m.type],P;if(T){let C=Zr[T];P=wE.clone(C.uniforms)}else P=m.uniforms;return P}function v(m,T){let P=u.get(T);return P!==void 0?++P.usedTimes:(P=new lN(n,T,m,r),l.push(P),u.set(T,P)),P}function b(m){if(--m.usedTimes===0){let T=l.indexOf(m);l[T]=l[l.length-1],l.pop(),u.delete(m.cacheKey),m.destroy()}}function A(m){a.remove(m)}function S(){a.dispose()}return{getParameters:d,getProgramCacheKey:_,getUniforms:E,acquireProgram:v,releaseProgram:b,releaseShaderCache:A,programs:l,dispose:S}}function fN(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function dN(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function qE(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function XE(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function a(h,f,d,_,g,x){let E=n[e];return E===void 0?(E={id:h.id,object:h,geometry:f,material:d,materialVariant:o(h),groupOrder:_,renderOrder:h.renderOrder,z:g,group:x},n[e]=E):(E.id=h.id,E.object=h,E.geometry=f,E.material=d,E.materialVariant=o(h),E.groupOrder=_,E.renderOrder=h.renderOrder,E.z=g,E.group=x),e++,E}function c(h,f,d,_,g,x,E){E.reversedDepth===!0&&(g=-g);let v=a(h,f,d,_,g,x);d.transmission>0?i.push(v):d.transparent===!0?r.push(v):t.push(v)}function l(h,f,d,_,g,x){let E=a(h,f,d,_,g,x);d.transmission>0?i.unshift(E):d.transparent===!0?r.unshift(E):t.unshift(E)}function u(h,f){t.length>1&&t.sort(h||dN),i.length>1&&i.sort(f||qE),r.length>1&&r.sort(f||qE)}function p(){for(let h=e,f=n.length;h<f;h++){let d=n[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:c,unshift:l,finish:p,sort:u}}function mN(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new XE,n.set(i,[o])):r>=s.length?(o=new XE,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function gN(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new Ie};break;case"SpotLight":t={position:new O,direction:new O,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function xN(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var yN=0;function _N(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function vN(n){let e=new gN,t=xN(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new O,s=new Re,o=new Re;function a(l){let u=0,p=0,h=0,f=0,d=0,_=0,g=0,x=0,E=0,v=0,b=0,A=0,S=0,m=0,T=0,P=0;l.sort(_N);for(let D=0,k=l.length;D<k;D++){let F=l[D],B=F.color,H=F.intensity,Y=F.distance,$=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Zs?$=F.shadow.map.texture:$=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)u+=B.r*H,p+=B.g*H,h+=B.b*H;else if(F.isSunLight){let ee=e.get(F);if(ee.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let q=F.shadow,ie=t.get(F);ie.shadowIntensity=q.intensity,ie.shadowBias=q.bias,ie.shadowNormalBias=q.normalBias,ie.shadowRadius=q.radius,ie.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[d]=ie,i.sunShadowMap[d]=$;let he=q.getViewportCount();for(let me=0;me<he;me++)i.sunShadowMatrix[_+me]=q.getMatrix(me),i.sunShadowCascade[_+me]=q._cascadeData[me];_+=he,d++}i.sun[f]=ee,f++}else if(F.isDirectionalLight){let ee=e.get(F);if(ee.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let q=F.shadow,ie=t.get(F);ie.shadowIntensity=q.intensity,ie.shadowBias=q.bias,ie.shadowNormalBias=q.normalBias,ie.shadowRadius=q.radius,ie.shadowMapSize=q.mapSize,i.directionalShadow[g]=ie,i.directionalShadowMap[g]=$,i.directionalShadowMatrix[g]=F.shadow.matrix,A++}i.directional[g]=ee,g++}else if(F.isSpotLight){let ee=e.get(F);ee.position.setFromMatrixPosition(F.matrixWorld),ee.color.copy(B).multiplyScalar(H),ee.distance=Y,ee.coneCos=Math.cos(F.angle),ee.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ee.decay=F.decay,i.spot[E]=ee;let q=F.shadow;if(F.map&&(i.spotLightMap[T]=F.map,T++,q.updateMatrices(F),F.castShadow&&P++),i.spotLightMatrix[E]=q.matrix,F.castShadow){let ie=t.get(F);ie.shadowIntensity=q.intensity,ie.shadowBias=q.bias,ie.shadowNormalBias=q.normalBias,ie.shadowRadius=q.radius,ie.shadowMapSize=q.mapSize,i.spotShadow[E]=ie,i.spotShadowMap[E]=$,m++}E++}else if(F.isRectAreaLight){let ee=e.get(F);ee.color.copy(B).multiplyScalar(H),ee.halfWidth.set(F.width*.5,0,0),ee.halfHeight.set(0,F.height*.5,0),i.rectArea[v]=ee,v++}else if(F.isPointLight){let ee=e.get(F);if(ee.color.copy(F.color).multiplyScalar(F.intensity),ee.distance=F.distance,ee.decay=F.decay,F.castShadow){let q=F.shadow,ie=t.get(F);ie.shadowIntensity=q.intensity,ie.shadowBias=q.bias,ie.shadowNormalBias=q.normalBias,ie.shadowRadius=q.radius,ie.shadowMapSize=q.mapSize,ie.shadowCameraNear=q.camera.near,ie.shadowCameraFar=q.camera.far,i.pointShadow[x]=ie,i.pointShadowMap[x]=$,i.pointShadowMatrix[x]=F.shadow.matrix,S++}i.point[x]=ee,x++}else if(F.isHemisphereLight){let ee=e.get(F);ee.skyColor.copy(F.color).multiplyScalar(H),ee.groundColor.copy(F.groundColor).multiplyScalar(H),i.hemi[b]=ee,b++}}v>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=p,i.ambient[2]=h;let C=i.hash;(C.sunLength!==f||C.directionalLength!==g||C.pointLength!==x||C.spotLength!==E||C.rectAreaLength!==v||C.hemiLength!==b||C.numSunShadows!==d||C.numDirectionalShadows!==A||C.numPointShadows!==S||C.numSpotShadows!==m||C.numSpotMaps!==T)&&(i.sun.length=f,i.directional.length=g,i.spot.length=E,i.rectArea.length=v,i.point.length=x,i.hemi.length=b,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+T-P,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=P,C.sunLength=f,C.directionalLength=g,C.pointLength=x,C.spotLength=E,C.rectAreaLength=v,C.hemiLength=b,C.numSunShadows=d,C.numDirectionalShadows=A,C.numPointShadows=S,C.numSpotShadows=m,C.numSpotMaps=T,i.version=yN++)}function c(l,u){let p=0,h=0,f=0,d=0,_=0,g=0,x=u.matrixWorldInverse;for(let E=0,v=l.length;E<v;E++){let b=l[E];if(b.isSunLight){let A=i.sun[p];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(x),p++}else if(b.isDirectionalLight){let A=i.directional[h];A.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(x),h++}else if(b.isSpotLight){let A=i.spot[d];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(x),A.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(x),d++}else if(b.isRectAreaLight){let A=i.rectArea[_];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(x),o.identity(),s.copy(b.matrixWorld),s.premultiply(x),o.extractRotation(s),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){let A=i.point[f];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(x),f++}else if(b.isHemisphereLight){let A=i.hemi[g];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(x),g++}}}return{setup:a,setupView:c,state:i}}function jE(n){let e=new vN(n),t=[],i=[],r=[];function s(p){u.camera=p,t.length=0,i.length=0,r.length=0}function o(p){p.isLightProbeGrid?r.push(p):t.push(p)}function a(p){i.push(p)}function c(){e.setup(t),r.sort((p,h)=>p.priority-h.priority||p.id-h.id)}function l(p){e.setupView(t,p)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function bN(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new jE(n),e.set(r,[a])):s>=o.length?(a=new jE(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var MN=`void main() {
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
}`,TN=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],EN=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],KE=new Re,Al=new O,Jm=new O;function wN(n,e,t){let i=new $s,r=new Ne,s=new Ne,o=new lt,a=new Yp,c=new Zp,l={},u=t.maxTextureSize,p={[Wr]:gi,[gi]:Wr,[Ai]:Ai},h=new Gr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:MN,fragmentShader:SN}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let d=new At;d.setAttribute("position",new Vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new de(d,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ml;let x=this.type;this.render=function(S,m,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;this.type===zT&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ml);let P=n.getRenderTarget(),C=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Po),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let F=x!==this.type;F&&m.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(H=>H.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,H=S.length;B<H;B++){let Y=S[B],$=Y.shadow;if($===void 0){Ge("WebGLShadowMap:",Y,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;r.copy($.mapSize);let ee=$.getFrameExtents();r.multiply(ee),s.copy($.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ee.x),r.x=s.x*ee.x,$.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ee.y),r.y=s.y*ee.y,$.mapSize.y=s.y));let q=n.state.buffers.depth.getReversed();if($.camera._reversedDepth=q,$.map===null||F===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===ka){if(Y.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new ki(r.x,r.y,{format:Zs,type:gr,minFilter:On,magFilter:On,generateMipmaps:!1}),$.map.texture.name=Y.name+".shadowMap",$.map.depthTexture=new gs(r.x,r.y,xi),$.map.depthTexture.name=Y.name+".shadowMapDepth",$.map.depthTexture.format=kr,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Xt,$.map.depthTexture.magFilter=Xt}else Y.isPointLight?($.map=new Rl(r.x),$.map.depthTexture=new el(r.x,mr)):($.map=new ki(r.x,r.y),$.map.depthTexture=new gs(r.x,r.y,mr)),$.map.depthTexture.name=Y.name+".shadowMap",$.map.depthTexture.format=kr,this.type===ml?($.map.depthTexture.compareFunction=q?zm:Bm,$.map.depthTexture.minFilter=On,$.map.depthTexture.magFilter=On):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=Xt,$.map.depthTexture.magFilter=Xt);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==r.x||$.map.height!==r.y)&&$.map.setSize(r.x,r.y);let ie=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();Y.isPointLight!==!0&&$.updateMatrices(Y,T);let he=($.camera.layers.mask&4294967294)!==0?$.camera.layers:T.layers;for(let me=0;me<ie;me++){let Pe=$.getCamera(me);if(Y.isPointLight){let re=$.camera,le=$.matrix,Te=Y.distance||re.far;Te!==re.far&&(re.far=Te,re.updateProjectionMatrix()),Al.setFromMatrixPosition(Y.matrixWorld),re.position.copy(Al),Jm.copy(re.position),Jm.add(TN[me]),re.up.copy(EN[me]),re.lookAt(Jm),re.updateMatrixWorld(),le.makeTranslation(-Al.x,-Al.y,-Al.z),KE.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),$._frustum.setFromProjectionMatrix(KE,re.coordinateSystem,re.reversedDepth)}if($.map.isWebGLCubeRenderTarget)n.setRenderTarget($.map,me),n.clear();else{me===0&&(n.setRenderTarget($.map),n.clear());let re=$.getViewport(me);o.set(s.x*re.x,s.y*re.y,s.x*re.z,s.y*re.w),k.viewport(o)}i=$.getFrustum(me),b(m,T,Pe,Y,he,this.type)}$.isPointLightShadow!==!0&&this.type===ka&&E($,T),$.needsUpdate=!1}x=this.type,g.needsUpdate=!1,n.setRenderTarget(P,C,D)};function E(S,m){let T=e.update(_);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new ki(r.x,r.y,{format:Zs,type:gr}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(m,null,T,h,_,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(m,null,T,f,_,null)}function v(S,m,T,P){let C=null,D=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)C=D;else if(C=T.isPointLight===!0?c:a,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let k=C.uuid,F=m.uuid,B=l[k];B===void 0&&(B={},l[k]=B);let H=B[F];H===void 0&&(H=C.clone(),B[F]=H,m.addEventListener("dispose",A)),C=H}if(C.visible=m.visible,C.wireframe=m.wireframe,P===ka?C.side=m.shadowSide!==null?m.shadowSide:m.side:C.side=m.shadowSide!==null?m.shadowSide:p[m.side],C.alphaMap=m.alphaMap,C.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,C.map=m.map,C.clipShadows=m.clipShadows,C.clippingPlanes=m.clippingPlanes,C.clipIntersection=m.clipIntersection,C.displacementMap=m.displacementMap,C.displacementScale=m.displacementScale,C.displacementBias=m.displacementBias,C.wireframeLinewidth=m.wireframeLinewidth,C.linewidth=m.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let k=n.properties.get(C);k.light=T}return C}function b(S,m,T,P,C,D){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===ka)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let B=e.update(S),H=S.material;if(Array.isArray(H)){let Y=B.groups;for(let $=0,ee=Y.length;$<ee;$++){let q=Y[$],ie=H[q.materialIndex];if(ie&&ie.visible){let he=v(S,ie,P,D);S.onBeforeShadow(n,S,m,T,B,he,q),n.renderBufferDirect(T,null,B,he,S,q),S.onAfterShadow(n,S,m,T,B,he,q)}}}else if(H.visible){let Y=v(S,H,P,D);S.onBeforeShadow(n,S,m,T,B,Y,null),n.renderBufferDirect(T,null,B,Y,S,null),S.onAfterShadow(n,S,m,T,B,Y,null)}}let F=S.children;for(let B=0,H=F.length;B<H;B++)b(F[B],m,T,P,C,D)}function A(S){S.target.removeEventListener("dispose",A);for(let T in l){let P=l[T],C=S.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function AN(n,e){function t(){let U=!1,te=new lt,oe=null,pe=new lt(0,0,0,0);return{setMask:function(_e){oe!==_e&&!U&&(n.colorMask(_e,_e,_e,_e),oe=_e)},setLocked:function(_e){U=_e},setClear:function(_e,Me,Ze,ae,at){at===!0&&(_e*=ae,Me*=ae,Ze*=ae),te.set(_e,Me,Ze,ae),pe.equals(te)===!1&&(n.clearColor(_e,Me,Ze,ae),pe.copy(te))},reset:function(){U=!1,oe=null,pe.set(-1,0,0,0)}}}function i(){let U=!1,te=!1,oe=null,pe=null,_e=null;return{setReversed:function(Me){if(te!==Me){let Ze=e.get("EXT_clip_control");Me?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),te=Me;let ae=_e;_e=null,this.setClear(ae)}},getReversed:function(){return te},setTest:function(Me){Me?ye(n.DEPTH_TEST):Ke(n.DEPTH_TEST)},setMask:function(Me){oe!==Me&&!U&&(n.depthMask(Me),oe=Me)},setFunc:function(Me){if(te&&(Me=vE[Me]),pe!==Me){switch(Me){case Np:n.depthFunc(n.NEVER);break;case Fp:n.depthFunc(n.ALWAYS);break;case Up:n.depthFunc(n.LESS);break;case Sa:n.depthFunc(n.LEQUAL);break;case kp:n.depthFunc(n.EQUAL);break;case Bp:n.depthFunc(n.GEQUAL);break;case zp:n.depthFunc(n.GREATER);break;case Gp:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}pe=Me}},setLocked:function(Me){U=Me},setClear:function(Me){_e!==Me&&(_e=Me,te&&(Me=1-Me),n.clearDepth(Me))},reset:function(){U=!1,oe=null,pe=null,_e=null,te=!1}}}function r(){let U=!1,te=null,oe=null,pe=null,_e=null,Me=null,Ze=null,ae=null,at=null;return{setTest:function(ze){U||(ze?ye(n.STENCIL_TEST):Ke(n.STENCIL_TEST))},setMask:function(ze){te!==ze&&!U&&(n.stencilMask(ze),te=ze)},setFunc:function(ze,Se,ut){(oe!==ze||pe!==Se||_e!==ut)&&(n.stencilFunc(ze,Se,ut),oe=ze,pe=Se,_e=ut)},setOp:function(ze,Se,ut){(Me!==ze||Ze!==Se||ae!==ut)&&(n.stencilOp(ze,Se,ut),Me=ze,Ze=Se,ae=ut)},setLocked:function(ze){U=ze},setClear:function(ze){at!==ze&&(n.clearStencil(ze),at=ze)},reset:function(){U=!1,te=null,oe=null,pe=null,_e=null,Me=null,Ze=null,ae=null,at=null}}}let s=new t,o=new i,a=new r,c={},l=new WeakMap,u={},p={},h={},f=new WeakMap,d=[],_=null,g=!1,x=null,E=null,v=null,b=null,A=null,S=null,m=null,T=new Ie(0,0,0),P=0,C=!1,D=null,k=null,F=null,B=null,H=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,ee=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(q)[1]),$=ee>=1):q.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),$=ee>=2);let ie=null,he={},me=n.getParameter(n.SCISSOR_BOX),Pe=n.getParameter(n.VIEWPORT),re=new lt().fromArray(me),le=new lt().fromArray(Pe);function Te(U,te,oe,pe){let _e=new Uint8Array(4),Me=n.createTexture();n.bindTexture(U,Me),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ze=0;Ze<oe;Ze++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(te,0,n.RGBA,1,1,pe,0,n.RGBA,n.UNSIGNED_BYTE,_e):n.texImage2D(te+Ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_e);return Me}let Fe={};Fe[n.TEXTURE_2D]=Te(n.TEXTURE_2D,n.TEXTURE_2D,1),Fe[n.TEXTURE_CUBE_MAP]=Te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Fe[n.TEXTURE_2D_ARRAY]=Te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Fe[n.TEXTURE_3D]=Te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ye(n.DEPTH_TEST),o.setFunc(Sa),Bt(!1),Pi(ym),ye(n.CULL_FACE),Ye(Po);function ye(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function Ke(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function Zt(U,te){return U===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===te&&h[n.READ_FRAMEBUFFER]===te?!1:(n.bindFramebuffer(n.FRAMEBUFFER,te),h[n.DRAW_FRAMEBUFFER]=te,h[n.READ_FRAMEBUFFER]=te,!0):h[U]===te?!1:(n.bindFramebuffer(U,te),h[U]=te,!0)}function Ve(U){return U===n.FRAMEBUFFER&&(U=n.DRAW_FRAMEBUFFER),h[U]||null}function bt(U,te){let oe=d,pe=!1;if(U){oe=f.get(te),oe===void 0&&(oe=[],f.set(te,oe));let _e=U.textures;if(oe.length!==_e.length||oe[0]!==n.COLOR_ATTACHMENT0){for(let Me=0,Ze=_e.length;Me<Ze;Me++)oe[Me]=n.COLOR_ATTACHMENT0+Me;oe.length=_e.length,pe=!0}}else oe[0]!==n.BACK&&(oe[0]=n.BACK,pe=!0);pe&&n.drawBuffers(oe)}function Ft(U){return _!==U?(n.useProgram(U),_=U,!0):!1}let mt={[Lo]:n.FUNC_ADD,[VT]:n.FUNC_SUBTRACT,[HT]:n.FUNC_REVERSE_SUBTRACT};mt[$T]=n.MIN,mt[WT]=n.MAX;let Mn={[qT]:n.ZERO,[XT]:n.ONE,[jT]:n.SRC_COLOR,[Mm]:n.SRC_ALPHA,[eE]:n.SRC_ALPHA_SATURATE,[JT]:n.DST_COLOR,[YT]:n.DST_ALPHA,[KT]:n.ONE_MINUS_SRC_COLOR,[Sm]:n.ONE_MINUS_SRC_ALPHA,[QT]:n.ONE_MINUS_DST_COLOR,[ZT]:n.ONE_MINUS_DST_ALPHA,[tE]:n.CONSTANT_COLOR,[nE]:n.ONE_MINUS_CONSTANT_COLOR,[iE]:n.CONSTANT_ALPHA,[rE]:n.ONE_MINUS_CONSTANT_ALPHA};function Ye(U,te,oe,pe,_e,Me,Ze,ae,at,ze){if(U===Po){g===!0&&(Ke(n.BLEND),g=!1);return}if(g===!1&&(ye(n.BLEND),g=!0),U!==GT){if(U!==x||ze!==C){if((E!==Lo||A!==Lo)&&(n.blendEquation(n.FUNC_ADD),E=Lo,A=Lo),ze)switch(U){case Ba:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _m:n.blendFunc(n.ONE,n.ONE);break;case vm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bm:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:je("WebGLState: Invalid blending: ",U);break}else switch(U){case Ba:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _m:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case vm:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bm:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",U);break}v=null,b=null,S=null,m=null,T.set(0,0,0),P=0,x=U,C=ze}return}_e=_e||te,Me=Me||oe,Ze=Ze||pe,(te!==E||_e!==A)&&(n.blendEquationSeparate(mt[te],mt[_e]),E=te,A=_e),(oe!==v||pe!==b||Me!==S||Ze!==m)&&(n.blendFuncSeparate(Mn[oe],Mn[pe],Mn[Me],Mn[Ze]),v=oe,b=pe,S=Me,m=Ze),(ae.equals(T)===!1||at!==P)&&(n.blendColor(ae.r,ae.g,ae.b,at),T.copy(ae),P=at),x=U,C=!1}function yi(U,te){U.side===Ai?Ke(n.CULL_FACE):ye(n.CULL_FACE);let oe=U.side===gi;te&&(oe=!oe),Bt(oe),U.blending===Ba&&U.transparent===!1?Ye(Po):Ye(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);let pe=U.stencilWrite;a.setTest(pe),pe&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),jn(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ye(n.SAMPLE_ALPHA_TO_COVERAGE):Ke(n.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(U){D!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),D=U)}function Pi(U){U!==kT?(ye(n.CULL_FACE),U!==k&&(U===ym?n.cullFace(n.BACK):U===BT?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ke(n.CULL_FACE),k=U}function Rn(U){U!==F&&($&&n.lineWidth(U),F=U)}function jn(U,te,oe){U?(ye(n.POLYGON_OFFSET_FILL),(B!==te||H!==oe)&&(B=te,H=oe,o.getReversed()&&(te=-te,oe=-oe),n.polygonOffset(te,oe))):Ke(n.POLYGON_OFFSET_FILL)}function _i(U){U?ye(n.SCISSOR_TEST):Ke(n.SCISSOR_TEST)}function vi(U){U===void 0&&(U=n.TEXTURE0+Y-1),ie!==U&&(n.activeTexture(U),ie=U)}function G(U,te,oe){oe===void 0&&(ie===null?oe=n.TEXTURE0+Y-1:oe=ie);let pe=he[oe];pe===void 0&&(pe={type:void 0,texture:void 0},he[oe]=pe),(pe.type!==U||pe.texture!==te)&&(ie!==oe&&(n.activeTexture(oe),ie=oe),n.bindTexture(U,te||Fe[U]),pe.type=U,pe.texture=te)}function oi(){let U=he[ie];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function $t(){try{n.compressedTexImage2D(...arguments)}catch(U){je("WebGLState:",U)}}function zt(){try{n.compressedTexImage3D(...arguments)}catch(U){je("WebGLState:",U)}}function ge(){try{n.texSubImage2D(...arguments)}catch(U){je("WebGLState:",U)}}function ln(){try{n.texSubImage3D(...arguments)}catch(U){je("WebGLState:",U)}}function $e(){try{n.compressedTexSubImage2D(...arguments)}catch(U){je("WebGLState:",U)}}function Je(){try{n.compressedTexSubImage3D(...arguments)}catch(U){je("WebGLState:",U)}}function L(){try{n.texStorage2D(...arguments)}catch(U){je("WebGLState:",U)}}function M(){try{n.texStorage3D(...arguments)}catch(U){je("WebGLState:",U)}}function N(){try{n.texImage2D(...arguments)}catch(U){je("WebGLState:",U)}}function Z(){try{n.texImage3D(...arguments)}catch(U){je("WebGLState:",U)}}function W(U){return p[U]!==void 0?p[U]:n.getParameter(U)}function se(U,te){p[U]!==te&&(n.pixelStorei(U,te),p[U]=te)}function ue(U){re.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),re.copy(U))}function Q(U){le.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),le.copy(U))}function ne(U,te){let oe=l.get(te);oe===void 0&&(oe=new WeakMap,l.set(te,oe));let pe=oe.get(U);pe===void 0&&(pe=n.getUniformBlockIndex(te,U.name),n.uniformBlockBinding(te,pe,pe),oe.set(U,pe))}function fe(U,te,oe){let _e=l.get(te).get(U);c[_e]!==oe&&(n.bindBufferBase(n.UNIFORM_BUFFER,_e,oe),c[_e]=oe)}function Le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},p={},ie=null,he={},h={},c={},f=new WeakMap,d=[],_=null,g=!1,x=null,E=null,v=null,b=null,A=null,S=null,m=null,T=new Ie(0,0,0),P=0,C=!1,D=null,k=null,F=null,B=null,H=null,re.set(0,0,n.canvas.width,n.canvas.height),le.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ye,disable:Ke,bindFramebuffer:Zt,getBoundFramebuffer:Ve,drawBuffers:bt,useProgram:Ft,setBlending:Ye,setMaterial:yi,setFlipSided:Bt,setCullFace:Pi,setLineWidth:Rn,setPolygonOffset:jn,setScissorTest:_i,activeTexture:vi,bindTexture:G,unbindTexture:oi,compressedTexImage2D:$t,compressedTexImage3D:zt,texImage2D:N,texImage3D:Z,pixelStorei:se,getParameter:W,updateUBOMapping:ne,uniformBlockBinding:fe,texStorage2D:L,texStorage3D:M,texSubImage2D:ge,texSubImage3D:ln,compressedTexSubImage2D:$e,compressedTexSubImage3D:Je,scissor:ue,viewport:Q,reset:Le}}function IN(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ne,u=new WeakMap,p=new Set,h,f=new WeakMap,d=new Set,_=new FinalizationRegistry(L=>d.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,M){return g?new OffscreenCanvas(L,M):wa("canvas")}function E(L,M,N){let Z=1,W=Je(L);if((W.width>N||W.height>N)&&(Z=N/Math.max(W.width,W.height)),Z<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let se=Math.floor(Z*W.width),ue=Math.floor(Z*W.height);h===void 0&&(h=x(se,ue));let Q=M?x(se,ue):h;return Q.width=se,Q.height=ue,Q.getContext("2d").drawImage(L,0,0,se,ue),Ge("WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+se+"x"+ue+")."),Q}else return"data"in L&&Ge("WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),L;return L}function v(L){return L.type===xi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function b(L){n.generateMipmap(L)}function A(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(L,M,N,Z,W,se=!1){if(L!==null){if(n[L]!==void 0)return n[L];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ue;Z&&(ue=e.get("EXT_texture_norm16"),ue||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=M;if(M===n.RED&&(N===n.FLOAT&&(Q=n.R32F),N===n.HALF_FLOAT&&(Q=n.R16F),N===n.UNSIGNED_BYTE&&(Q=n.R8),N===n.UNSIGNED_SHORT&&ue&&(Q=ue.R16_EXT),N===n.SHORT&&ue&&(Q=ue.R16_SNORM_EXT)),M===n.RED_INTEGER&&(N===n.UNSIGNED_BYTE&&(Q=n.R8UI),N===n.UNSIGNED_SHORT&&(Q=n.R16UI),N===n.UNSIGNED_INT&&(Q=n.R32UI),N===n.BYTE&&(Q=n.R8I),N===n.SHORT&&(Q=n.R16I),N===n.INT&&(Q=n.R32I)),M===n.RG&&(N===n.FLOAT&&(Q=n.RG32F),N===n.HALF_FLOAT&&(Q=n.RG16F),N===n.UNSIGNED_BYTE&&(Q=n.RG8),N===n.UNSIGNED_SHORT&&ue&&(Q=ue.RG16_EXT),N===n.SHORT&&ue&&(Q=ue.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(N===n.UNSIGNED_BYTE&&(Q=n.RG8UI),N===n.UNSIGNED_SHORT&&(Q=n.RG16UI),N===n.UNSIGNED_INT&&(Q=n.RG32UI),N===n.BYTE&&(Q=n.RG8I),N===n.SHORT&&(Q=n.RG16I),N===n.INT&&(Q=n.RG32I)),M===n.RGB_INTEGER&&(N===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),N===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),N===n.UNSIGNED_INT&&(Q=n.RGB32UI),N===n.BYTE&&(Q=n.RGB8I),N===n.SHORT&&(Q=n.RGB16I),N===n.INT&&(Q=n.RGB32I)),M===n.RGBA_INTEGER&&(N===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),N===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),N===n.UNSIGNED_INT&&(Q=n.RGBA32UI),N===n.BYTE&&(Q=n.RGBA8I),N===n.SHORT&&(Q=n.RGBA16I),N===n.INT&&(Q=n.RGBA32I)),M===n.RGB&&(N===n.UNSIGNED_SHORT&&ue&&(Q=ue.RGB16_EXT),N===n.SHORT&&ue&&(Q=ue.RGB16_SNORM_EXT),N===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),N===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),M===n.RGBA){let ne=se?Vc:et.getTransfer(W);N===n.FLOAT&&(Q=n.RGBA32F),N===n.HALF_FLOAT&&(Q=n.RGBA16F),N===n.UNSIGNED_BYTE&&(Q=ne===kt?n.SRGB8_ALPHA8:n.RGBA8),N===n.UNSIGNED_SHORT&&ue&&(Q=ue.RGBA16_EXT),N===n.SHORT&&ue&&(Q=ue.RGBA16_SNORM_EXT),N===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),N===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function m(L,M){let N;return L?M===null||M===mr||M===Oo?N=n.DEPTH24_STENCIL8:M===xi?N=n.DEPTH32F_STENCIL8:M===Ga&&(N=n.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===mr||M===Oo?N=n.DEPTH_COMPONENT24:M===xi?N=n.DEPTH_COMPONENT32F:M===Ga&&(N=n.DEPTH_COMPONENT16),N}function T(L,M){return v(L)===!0||L.isFramebufferTexture&&L.minFilter!==Xt&&L.minFilter!==On?Math.log2(Math.max(M.width,M.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?M.mipmaps.length:1}function P(L){let M=new WeakRef(L);i.get(L).__ref=M,d.add(M),_.register(L,M,M)}function C(L){let M=i.get(L).__ref;M!==void 0&&(d.delete(M),_.unregister(M))}function D(L){F(L.target)}function k(L){B(L.target)}function F(L){L.removeEventListener("dispose",D),C(L),Y(L),L.isVideoTexture&&u.delete(L),L.isHTMLTexture&&p.delete(L)}function B(L){L.removeEventListener("dispose",k),C(L),ee(L)}function H(){for(let L of d){let M=L.deref();M!==void 0&&(M.isRenderTarget===!0?B(M):F(M))}d.clear(),p.clear()}function Y(L){let M=i.get(L);if(M.__webglInit===void 0)return;let N=L.source,Z=f.get(N);if(Z){let W=Z[M.__cacheKey];W.usedTimes--,W.usedTimes===0&&$(L),Object.keys(Z).length===0&&f.delete(N)}i.remove(L)}function $(L){let M=i.get(L);n.deleteTexture(M.__webglTexture);let N=L.source,Z=f.get(N);delete Z[M.__cacheKey],o.memory.textures--}function ee(L){let M=i.get(L);M.__depthDisposeCallback&&M.__depthDisposeCallback();let N=L.depthTexture;if(N&&N.renderTarget===L&&F(N),L.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(M.__webglFramebuffer[W]))for(let se=0;se<M.__webglFramebuffer[W].length;se++)n.deleteFramebuffer(M.__webglFramebuffer[W][se]);else n.deleteFramebuffer(M.__webglFramebuffer[W]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[W])}else{if(Array.isArray(M.__webglFramebuffer))for(let W=0;W<M.__webglFramebuffer.length;W++)n.deleteFramebuffer(M.__webglFramebuffer[W]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let W=0;W<M.__webglColorRenderbuffer.length;W++)M.__webglColorRenderbuffer[W]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[W]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let Z=L.textures;for(let W=0,se=Z.length;W<se;W++){let ue=i.get(Z[W]);ue.__webglTexture&&(n.deleteTexture(ue.__webglTexture),o.memory.textures--),i.remove(Z[W])}i.remove(L)}let q=0;function ie(){q=0}function he(){return q}function me(L){q=L}function Pe(){let L=q;return L>=r.maxTextures&&Ge("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+r.maxTextures),q+=1,L}function re(L){let M=[];return M.push(L.wrapS),M.push(L.wrapT),M.push(L.wrapR||0),M.push(L.magFilter),M.push(L.minFilter),M.push(L.anisotropy),M.push(L.internalFormat),M.push(L.format),M.push(L.type),M.push(L.generateMipmaps),M.push(L.mipmapsAutoUpdate),M.push(L.premultiplyAlpha),M.push(L.flipY),M.push(L.unpackAlignment),M.push(L.colorSpace),M.join()}function le(L,M){let N=i.get(L);if(L.isVideoTexture&&ln(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&N.__version!==L.version){let Z=L.image;if(Z===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{Ye(N,L,M);return}}else L.isExternalTexture&&(N.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,N.__webglTexture,n.TEXTURE0+M)}function Te(L,M){let N=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&N.__version!==L.version){Ye(N,L,M);return}else L.isExternalTexture&&(N.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,N.__webglTexture,n.TEXTURE0+M)}function Fe(L,M){let N=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&N.__version!==L.version){Ye(N,L,M);return}t.bindTexture(n.TEXTURE_3D,N.__webglTexture,n.TEXTURE0+M)}function ye(L,M){let N=i.get(L);if(L.version>0&&N.__version!==L.version){yi(N,L,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+M)}let Ke={[lr]:n.REPEAT,[hi]:n.CLAMP_TO_EDGE,[Ta]:n.MIRRORED_REPEAT},Zt={[Xt]:n.NEAREST,[za]:n.NEAREST_MIPMAP_NEAREST,[yl]:n.NEAREST_MIPMAP_LINEAR,[On]:n.LINEAR,[oh]:n.LINEAR_MIPMAP_NEAREST,[Xr]:n.LINEAR_MIPMAP_LINEAR},Ve={[hE]:n.NEVER,[Gm]:n.ALWAYS,[fE]:n.LESS,[Bm]:n.LEQUAL,[dE]:n.EQUAL,[zm]:n.GEQUAL,[mE]:n.GREATER,[gE]:n.NOTEQUAL};function bt(L,M){let N=M.magFilter,Z=M.minFilter;if(M.type===xi&&M.format!==kr&&M.format!==jr&&e.has("OES_texture_float_linear")===!1&&((N!==Xt||Z!==Xt&&Z!==za)&&qi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),N=Xt,Z=Z!==Xt&&Z!==On&&M.mipmaps.length>0?za:Xt),n.texParameteri(L,n.TEXTURE_WRAP_S,Ke[M.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Ke[M.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Ke[M.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,Zt[N]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,Zt[Z]),M.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Ve[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Xt||M.minFilter!==yl&&M.minFilter!==Xr||M.type===xi&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function Ft(L,M){let N=!1;L.__webglInit===void 0&&(L.__webglInit=!0,M.addEventListener("dispose",D),P(M));let Z=M.source,W=f.get(Z);W===void 0&&(W={},f.set(Z,W));let se=re(M);if(se!==L.__cacheKey){W[se]===void 0&&(W[se]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,N=!0),W[se].usedTimes++;let ue=W[L.__cacheKey];ue!==void 0&&(W[L.__cacheKey].usedTimes--,ue.usedTimes===0&&$(M)),L.__cacheKey=se,L.__webglTexture=W[se].texture}return N}function mt(L,M,N){return Math.floor(Math.floor(L/N)/M)}function Mn(L,M,N,Z){let se=L.updateRanges;if(se.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,N,Z,M.data);else{se.sort((Le,U)=>Le.start-U.start);let ue=0;for(let Le=1;Le<se.length;Le++){let U=se[ue],te=se[Le],oe=U.start+U.count,pe=mt(te.start,M.width,4),_e=mt(U.start,M.width,4);te.start<=oe+1&&pe===_e&&mt(te.start+te.count-1,M.width,4)===pe?U.count=Math.max(U.count,te.start+te.count-U.start):(++ue,se[ue]=te)}se.length=ue+1;let Q=t.getParameter(n.UNPACK_ROW_LENGTH),ne=t.getParameter(n.UNPACK_SKIP_PIXELS),fe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let Le=0,U=se.length;Le<U;Le++){let te=se[Le],oe=Math.floor(te.start/4),pe=Math.ceil(te.count/4),_e=oe%M.width,Me=Math.floor(oe/M.width),Ze=pe,ae=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(n.UNPACK_SKIP_ROWS,Me),t.texSubImage2D(n.TEXTURE_2D,0,_e,Me,Ze,ae,N,Z,M.data)}L.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(n.UNPACK_SKIP_ROWS,fe)}}function Ye(L,M,N){let Z=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Z=n.TEXTURE_3D);let W=Ft(L,M),se=M.source;t.bindTexture(Z,L.__webglTexture,n.TEXTURE0+N);let ue=i.get(se);if(se.version!==ue.__version||W===!0){if(t.activeTexture(n.TEXTURE0+N),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ae=et.getPrimaries(et.workingColorSpace),at=M.colorSpace===Ss?null:et.getPrimaries(M.colorSpace),ze=M.colorSpace===Ss||ae===at?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let ne=E(M.image,!1,r.maxTextureSize);ne=$e(M,ne);let fe=s.convert(M.format,M.colorSpace),Le=s.convert(M.type),U=S(M.internalFormat,fe,Le,M.normalized,M.colorSpace,M.isVideoTexture);bt(Z,M);let te,oe=M.mipmaps,pe=M.isVideoTexture!==!0,_e=ue.__version===void 0||W===!0,Me=se.dataReady,Ze=T(M,ne);if(M.isDepthTexture)U=m(M.format===jr,M.type),_e&&(pe?t.texStorage2D(n.TEXTURE_2D,1,U,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,U,ne.width,ne.height,0,fe,Le,null));else if(M.isDataTexture)if(oe.length>0){pe&&_e&&t.texStorage2D(n.TEXTURE_2D,Ze,U,oe[0].width,oe[0].height);for(let ae=0,at=oe.length;ae<at;ae++)te=oe[ae],pe?Me&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,te.width,te.height,fe,Le,te.data):t.texImage2D(n.TEXTURE_2D,ae,U,te.width,te.height,0,fe,Le,te.data);M.generateMipmaps=!1}else pe?(_e&&t.texStorage2D(n.TEXTURE_2D,Ze,U,ne.width,ne.height),Me&&Mn(M,ne,fe,Le)):t.texImage2D(n.TEXTURE_2D,0,U,ne.width,ne.height,0,fe,Le,ne.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){pe&&_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ze,U,oe[0].width,oe[0].height,ne.depth);for(let ae=0,at=oe.length;ae<at;ae++)if(te=oe[ae],M.format!==Xi)if(fe!==null)if(pe){if(Me)if(M.layerUpdates.size>0){let ze=Ym(te.width,te.height,M.format,M.type);for(let Se of M.layerUpdates){let ut=te.data.subarray(Se*ze/te.data.BYTES_PER_ELEMENT,(Se+1)*ze/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,Se,te.width,te.height,1,fe,ut)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,te.width,te.height,ne.depth,fe,te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,U,te.width,te.height,ne.depth,0,te.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pe?Me&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,te.width,te.height,ne.depth,fe,Le,te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,U,te.width,te.height,ne.depth,0,fe,Le,te.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{pe&&_e&&t.texStorage2D(n.TEXTURE_2D,Ze,U,oe[0].width,oe[0].height);for(let ae=0,at=oe.length;ae<at;ae++)te=oe[ae],M.format!==Xi?fe!==null?pe?Me&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,te.width,te.height,fe,te.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,U,te.width,te.height,0,te.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pe?Me&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,te.width,te.height,fe,Le,te.data):t.texImage2D(n.TEXTURE_2D,ae,U,te.width,te.height,0,fe,Le,te.data)}else if(M.isDataArrayTexture)if(pe){if(_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ze,U,ne.width,ne.height,ne.depth),Me)if(M.layerUpdates.size>0){let ae=Ym(ne.width,ne.height,M.format,M.type);for(let at of M.layerUpdates){let ze=ne.data.subarray(at*ae/ne.data.BYTES_PER_ELEMENT,(at+1)*ae/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,at,ne.width,ne.height,1,fe,Le,ze)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,fe,Le,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,U,ne.width,ne.height,ne.depth,0,fe,Le,ne.data);else if(M.isData3DTexture)pe?(_e&&t.texStorage3D(n.TEXTURE_3D,Ze,U,ne.width,ne.height,ne.depth),Me&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,fe,Le,ne.data)):t.texImage3D(n.TEXTURE_3D,0,U,ne.width,ne.height,ne.depth,0,fe,Le,ne.data);else if(M.isFramebufferTexture){if(_e)if(pe)t.texStorage2D(n.TEXTURE_2D,Ze,U,ne.width,ne.height);else{let ae=ne.width,at=ne.height;for(let ze=0;ze<Ze;ze++)t.texImage2D(n.TEXTURE_2D,ze,U,ae,at,0,fe,Le,null),ae>>=1,at>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ae=n.canvas;if(ae.getAttribute("content")!=="drawable"&&ae.setAttribute("content","drawable"),ne.hasAttribute("drawable")||ne.setAttribute("drawable",""),ne.parentNode!==ae){ae.appendChild(ne),p.add(M),ae.onpaint=ut=>{let Sn=ut.changedElements;for(let Zi of p)Sn.includes(Zi.image)&&(Zi.needsUpdate=!0)},ae.requestPaint();return}let at;try{at=ae.getElementImageDefaultSize(ne)}catch(ut){if(ut.name!=="InvalidStateError")throw ut;ae.requestPaint();return}let ze=Math.ceil(at.width),Se=Math.ceil(at.height);if(ze===0||Se===0)return;(_e||L.__width!==ze||L.__height!==Se)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,ze,Se,0,n.RGBA,n.UNSIGNED_BYTE,null),L.__width=ze,L.__height=Se),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ne,{width:ze,height:Se}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(oe.length>0){if(pe&&_e){let ae=Je(oe[0]);t.texStorage2D(n.TEXTURE_2D,Ze,U,ae.width,ae.height)}for(let ae=0,at=oe.length;ae<at;ae++)te=oe[ae],pe?Me&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,fe,Le,te):t.texImage2D(n.TEXTURE_2D,ae,U,fe,Le,te);M.generateMipmaps=!1}else if(pe){if(_e){let ae=Je(ne);t.texStorage2D(n.TEXTURE_2D,Ze,U,ae.width,ae.height)}Me&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,Le,ne)}else t.texImage2D(n.TEXTURE_2D,0,U,fe,Le,ne);v(M)&&M.mipmapsAutoUpdate===!0&&b(Z),ue.__version=se.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function yi(L,M,N){if(M.image.length!==6)return;let Z=Ft(L,M),W=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+N);let se=i.get(W);if(W.version!==se.__version||Z===!0){t.activeTexture(n.TEXTURE0+N);let ue=et.getPrimaries(et.workingColorSpace),Q=M.colorSpace===Ss?null:et.getPrimaries(M.colorSpace),ne=M.colorSpace===Ss||ue===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let fe=M.isCompressedTexture||M.image[0].isCompressedTexture,Le=M.image[0]&&M.image[0].isDataTexture,U=[];for(let Se=0;Se<6;Se++)!fe&&!Le?U[Se]=E(M.image[Se],!0,r.maxCubemapSize):U[Se]=Le?M.image[Se].image:M.image[Se],U[Se]=$e(M,U[Se]);let te=U[0],oe=s.convert(M.format,M.colorSpace),pe=s.convert(M.type),_e=S(M.internalFormat,oe,pe,M.normalized,M.colorSpace),Me=M.isVideoTexture!==!0,Ze=se.__version===void 0||Z===!0,ae=W.dataReady,at=T(M,te);bt(n.TEXTURE_CUBE_MAP,M);let ze;if(M.isDepthTexture){if(_e=m(M.format===jr,M.type),Ze)if(Me)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,_e,te.width,te.height);else for(let Se=0;Se<6;Se++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,_e,te.width,te.height,0,oe,pe,null)}else if(fe){Me&&Ze&&t.texStorage2D(n.TEXTURE_CUBE_MAP,at,_e,te.width,te.height);for(let Se=0;Se<6;Se++){ze=U[Se].mipmaps;for(let ut=0;ut<ze.length;ut++){let Sn=ze[ut];M.format!==Xi?oe!==null?Me?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ut,0,0,Sn.width,Sn.height,oe,Sn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ut,_e,Sn.width,Sn.height,0,Sn.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ut,0,0,Sn.width,Sn.height,oe,pe,Sn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ut,_e,Sn.width,Sn.height,0,oe,pe,Sn.data)}}}else{if(ze=M.mipmaps,Me&&Ze){ze.length>0&&at++;let Se=Je(U[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,at,_e,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(Le){Me?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,U[Se].width,U[Se].height,oe,pe,U[Se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,_e,U[Se].width,U[Se].height,0,oe,pe,U[Se].data);for(let ut=0;ut<ze.length;ut++){let Zi=ze[ut].image[Se].image;Me?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ut+1,0,0,Zi.width,Zi.height,oe,pe,Zi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ut+1,_e,Zi.width,Zi.height,0,oe,pe,Zi.data)}}else{Me?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,oe,pe,U[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,_e,oe,pe,U[Se]);for(let ut=0;ut<ze.length;ut++){let Sn=ze[ut];Me?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ut+1,0,0,oe,pe,Sn.image[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ut+1,_e,oe,pe,Sn.image[Se])}}}v(M)&&M.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),se.__version=W.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function Bt(L,M,N,Z,W,se){let ue=s.convert(N.format,N.colorSpace),Q=s.convert(N.type),ne=S(N.internalFormat,ue,Q,N.normalized,N.colorSpace),fe=i.get(M),Le=i.get(N);if(Le.__renderTarget=M,!fe.__hasExternalTextures){let U=Math.max(1,M.width>>se),te=Math.max(1,M.height>>se);W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?t.texImage3D(W,se,ne,U,te,M.depth,0,ue,Q,null):t.texImage2D(W,se,ne,U,te,0,ue,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),ge(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,W,Le.__webglTexture,0,zt(M)):(W===n.TEXTURE_2D||W>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,W,Le.__webglTexture,se),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Pi(L,M,N){if(n.bindRenderbuffer(n.RENDERBUFFER,L),M.depthBuffer){let Z=M.depthTexture,W=Z&&Z.isDepthTexture?Z.type:null,se=m(M.stencilBuffer,W),ue=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ge(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,zt(M),se,M.width,M.height):N?n.renderbufferStorageMultisample(n.RENDERBUFFER,zt(M),se,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,se,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,L)}else{let Z=M.textures;for(let W=0;W<Z.length;W++){let se=Z[W],ue=s.convert(se.format,se.colorSpace),Q=s.convert(se.type),ne=S(se.internalFormat,ue,Q,se.normalized,se.colorSpace);ge(M)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,zt(M),ne,M.width,M.height):N?n.renderbufferStorageMultisample(n.RENDERBUFFER,zt(M),ne,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ne,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Rn(L,M,N){let Z=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let W=i.get(M.depthTexture);W.__renderTarget=M;let se=Z?M.depthTexture.image[0]:M.depthTexture.image;(!W.__webglTexture||se.width!==M.width||se.height!==M.height)&&(se.width=M.width,se.height=M.height,M.depthTexture.needsUpdate=!0),Z?ye(M.depthTexture,0):le(M.depthTexture,0);let ue=W.__webglTexture,Q=zt(M),ne=Z?n.TEXTURE_CUBE_MAP_POSITIVE_X+N:n.TEXTURE_2D,fe=M.depthTexture.format===jr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===kr)ge(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,ne,ue,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,fe,ne,ue,0);else if(M.depthTexture.format===jr)ge(M)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,ne,ue,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,fe,ne,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function jn(L){let M=i.get(L),N=L.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==L.depthTexture){let Z=L.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Z){let W=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Z.removeEventListener("dispose",W)};Z.addEventListener("dispose",W),M.__depthDisposeCallback=W}M.__boundDepthTexture=Z}if(L.depthTexture&&!M.__autoAllocateDepthBuffer)if(N)for(let Z=0;Z<6;Z++)Rn(M.__webglFramebuffer[Z],L,Z);else L.texture.mipmaps.length>0?Rn(M.__webglFramebuffer[0],L,0):Rn(M.__webglFramebuffer,L,0);else if(N){M.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[Z]),M.__webglDepthbuffer[Z]===void 0)M.__webglDepthbuffer[Z]=n.createRenderbuffer(),Pi(M.__webglDepthbuffer[Z],L,!1);else{let W=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=M.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,W,n.RENDERBUFFER,se)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Pi(M.__webglDepthbuffer,L,!1);else{let W=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,se),n.framebufferRenderbuffer(n.FRAMEBUFFER,W,n.RENDERBUFFER,se)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function _i(L,M,N){let Z=i.get(L);M!==void 0&&Bt(Z.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),N!==void 0&&jn(L)}function vi(L){let M=L.texture,N=i.get(L),Z=i.get(M);L.addEventListener("dispose",k),P(L);let W=L.textures,se=L.isWebGLCubeRenderTarget===!0,ue=W.length>1;if(ue||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=M.version,o.memory.textures++),se){N.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(M.mipmaps.length>0){N.__webglFramebuffer[Q]=[];for(let ne=0;ne<M.mipmaps.length;ne++)N.__webglFramebuffer[Q][ne]=n.createFramebuffer()}else N.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(M.mipmaps.length>0){N.__webglFramebuffer=[];for(let Q=0;Q<M.mipmaps.length;Q++)N.__webglFramebuffer[Q]=n.createFramebuffer()}else N.__webglFramebuffer=n.createFramebuffer();if(ue)for(let Q=0,ne=W.length;Q<ne;Q++){let fe=i.get(W[Q]);fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&ge(L)===!1){N.__webglMultisampledFramebuffer=n.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let Q=0;Q<W.length;Q++){let ne=W[Q];N.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,N.__webglColorRenderbuffer[Q]);let fe=s.convert(ne.format,ne.colorSpace),Le=s.convert(ne.type),U=S(ne.internalFormat,fe,Le,ne.normalized,ne.colorSpace,L.isXRRenderTarget===!0),te=zt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,te,U,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,N.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(N.__webglDepthRenderbuffer=n.createRenderbuffer(),Pi(N.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(se){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),bt(n.TEXTURE_CUBE_MAP,M);for(let Q=0;Q<6;Q++)if(M.mipmaps.length>0)for(let ne=0;ne<M.mipmaps.length;ne++)Bt(N.__webglFramebuffer[Q][ne],L,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ne);else Bt(N.__webglFramebuffer[Q],L,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);v(M)?b(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(ue){for(let Q=0,ne=W.length;Q<ne;Q++){let fe=W[Q],Le=i.get(fe),U=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(U=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(U,Le.__webglTexture),bt(U,fe),Bt(N.__webglFramebuffer,L,fe,n.COLOR_ATTACHMENT0+Q,U,0),v(fe)&&b(U)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Q=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,Z.__webglTexture),bt(Q,M),M.mipmaps.length>0)for(let ne=0;ne<M.mipmaps.length;ne++)Bt(N.__webglFramebuffer[ne],L,M,n.COLOR_ATTACHMENT0,Q,ne);else Bt(N.__webglFramebuffer,L,M,n.COLOR_ATTACHMENT0,Q,0);v(M)?b(Q):M.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&jn(L)}function G(L){let M=L.textures;for(let N=0,Z=M.length;N<Z;N++){let W=M[N];if(v(W)&&W.mipmapsAutoUpdate===!0){let se=A(L),ue=i.get(W).__webglTexture;t.bindTexture(se,ue),b(se),t.unbindTexture()}}}let oi=[];function $t(L){if(L.samples>0){if(ge(L)===!1){let M=L.textures,N=L.width,Z=L.height,W=n.COLOR_BUFFER_BIT,se=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=i.get(L),Q=M.length>1;if(Q)for(let fe=0;fe<M.length;fe++)t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let fe=0;fe<M.length;fe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(W|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(W|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ue.__webglColorRenderbuffer[fe]);let Le=i.get(M[fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Le,0)}n.blitFramebuffer(0,0,N,Z,0,0,N,Z,W,n.NEAREST),c===!0&&(oi.length=0,oi.push(n.COLOR_ATTACHMENT0+fe),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&oi.push(se),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,oi))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let fe=0;fe<M.length;fe++){t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,ue.__webglColorRenderbuffer[fe]);let Le=i.get(M[fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,Le,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){let M=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function zt(L){return Math.min(r.maxSamples,L.samples)}function ge(L){let M=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ln(L){let M=o.render.frame;u.get(L)!==M&&(u.set(L,M),L.update())}function $e(L,M){let N=L.colorSpace,Z=L.format,W=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||N!==fi&&N!==Ss&&(et.getTransfer(N)===kt?(Z!==Xi||W!==Ii)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",N)),M}function Je(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=Pe,this.resetTextureUnits=ie,this.getTextureUnits=he,this.setTextureUnits=me,this.setTexture2D=le,this.setTexture2DArray=Te,this.setTexture3D=Fe,this.setTextureCube=ye,this.rebindTextures=_i,this.setupRenderTarget=vi,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=jn,this.setupFrameBufferTexture=Bt,this.useMultisampledRTT=ge,this.dispose=H}function RN(n,e){function t(i,r=Ss){let s,o=et.getTransfer(r);if(i===Ii)return n.UNSIGNED_BYTE;if(i===ch)return n.UNSIGNED_SHORT_4_4_4_4;if(i===lh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Om)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Nm)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Lm)return n.BYTE;if(i===Dm)return n.SHORT;if(i===Ga)return n.UNSIGNED_SHORT;if(i===ah)return n.INT;if(i===mr)return n.UNSIGNED_INT;if(i===xi)return n.FLOAT;if(i===gr)return n.HALF_FLOAT;if(i===Fm)return n.ALPHA;if(i===Um)return n.RGB;if(i===Xi)return n.RGBA;if(i===kr)return n.DEPTH_COMPONENT;if(i===jr)return n.DEPTH_STENCIL;if(i===uh)return n.RED;if(i===ph)return n.RED_INTEGER;if(i===Zs)return n.RG;if(i===hh)return n.RG_INTEGER;if(i===fh)return n.RGBA_INTEGER;if(i===_l||i===vl||i===bl||i===Ml)if(o===kt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===_l)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===vl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===bl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ml)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===_l)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===vl)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===bl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ml)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===dh||i===mh||i===gh||i===xh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===dh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===mh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===gh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yh||i===_h||i===vh||i===bh||i===Mh||i===Sl||i===Sh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===yh||i===_h)return o===kt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===vh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===bh)return s.COMPRESSED_R11_EAC;if(i===Mh)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Sl)return s.COMPRESSED_RG11_EAC;if(i===Sh)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Th||i===Eh||i===wh||i===Ah||i===Ih||i===Rh||i===Ch||i===Ph||i===Lh||i===Dh||i===Oh||i===Nh||i===Fh||i===Uh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Th)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Eh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ah)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ih)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Rh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ch)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ph)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Lh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Oh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Fh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Uh)return o===kt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===kh||i===Bh||i===zh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===kh)return o===kt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gh||i===Vh||i===Tl||i===Hh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Gh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Vh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Tl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Hh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Oo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var CN=`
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

}`,og=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new tl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Gr({vertexShader:CN,fragmentShader:PN,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new de(new To(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ag=class extends ur{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,p=null,h=null,f=null,d=null,_=typeof XRWebGLBinding<"u",g=new og,x={},E=t.getContextAttributes(),v=null,b=null,A=[],S=[],m=new Ne,T=null,P=null,C=new _n;C.viewport=new lt;let D=new _n;D.viewport=new lt;let k=[C,D],F=new sh,B=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let le=A[re];return le===void 0&&(le=new Ca,A[re]=le),le.getTargetRaySpace()},this.getControllerGrip=function(re){let le=A[re];return le===void 0&&(le=new Ca,A[re]=le),le.getGripSpace()},this.getHand=function(re){let le=A[re];return le===void 0&&(le=new Ca,A[re]=le),le.getHandSpace()};function Y(re){let le=S.indexOf(re.inputSource);if(le===-1)return;let Te=A[le];Te!==void 0&&(Te.update(re.inputSource,re.frame,l||o),Te.dispatchEvent({type:re.type,data:re.inputSource}))}function $(){r.removeEventListener("select",Y),r.removeEventListener("selectstart",Y),r.removeEventListener("selectend",Y),r.removeEventListener("squeeze",Y),r.removeEventListener("squeezestart",Y),r.removeEventListener("squeezeend",Y),r.removeEventListener("end",$),r.removeEventListener("inputsourceschange",ee);for(let re=0;re<A.length;re++){let le=S[re];le!==null&&(S[re]=null,A[re].disconnect(le))}B=null,H=null,g.reset();for(let re in x)delete x[re];if(e.setRenderTarget(v),f=null,h=null,p=null,r=null,b=null,Pe.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(m.width,m.height,!1),P!==null){let re=P.camera;re.fov=P.fov,re.zoom=P.zoom,re.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){s=re,i.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){a=re,i.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(re){l=re},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return p===null&&_&&(p=new XRWebGLBinding(r,t)),p},this.getFrame=function(){return d},this.getSession=function(){return r},this.setSession=async function(re){if(r=re,r!==null){if(v=e.getRenderTarget(),r.addEventListener("select",Y),r.addEventListener("selectstart",Y),r.addEventListener("selectend",Y),r.addEventListener("squeeze",Y),r.addEventListener("squeezestart",Y),r.addEventListener("squeezeend",Y),r.addEventListener("end",$),r.addEventListener("inputsourceschange",ee),E.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,Fe=null,ye=null;E.depth&&(ye=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=E.stencil?jr:kr,Fe=E.stencil?Oo:mr);let Ke={colorFormat:t.RGBA8,depthFormat:ye,scaleFactor:s};p=this.getBinding(),h=p.createProjectionLayer(Ke),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),b=new ki(h.textureWidth,h.textureHeight,{format:Xi,type:Ii,depthTexture:new gs(h.textureWidth,h.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Te={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,Te),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new ki(f.framebufferWidth,f.framebufferHeight,{format:Xi,type:Ii,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Pe.setContext(r),Pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ee(re){for(let le=0;le<re.removed.length;le++){let Te=re.removed[le],Fe=S.indexOf(Te);Fe>=0&&(S[Fe]=null,A[Fe].disconnect(Te))}for(let le=0;le<re.added.length;le++){let Te=re.added[le],Fe=S.indexOf(Te);if(Fe===-1){for(let Ke=0;Ke<A.length;Ke++)if(Ke>=S.length){S.push(Te),Fe=Ke;break}else if(S[Ke]===null){S[Ke]=Te,Fe=Ke;break}if(Fe===-1)break}let ye=A[Fe];ye&&ye.connect(Te)}}function q(re,le){le===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(le.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(r===null)return;let le=re.near,Te=re.far;g.texture!==null&&(g.depthNear>0&&(le=g.depthNear),g.depthFar>0&&(Te=g.depthFar)),F.near=D.near=C.near=le,F.far=D.far=C.far=Te,(B!==F.near||H!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),B=F.near,H=F.far),F.layers.mask=re.layers.mask|6,C.layers.mask=F.layers.mask&-5,D.layers.mask=F.layers.mask&-3;let Fe=re.parent,ye=F.cameras;q(F,Fe);for(let Ke=0;Ke<ye.length;Ke++)q(ye[Ke],Fe);F.projectionMatrix.copy(C.projectionMatrix),F.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&re.isPerspectiveCamera&&(P={camera:re,fov:re.fov,zoom:re.zoom}),ie(re,F,Fe)};function ie(re,le,Te){Te===null?re.matrix.copy(le.matrixWorld):(re.matrix.copy(Te.matrixWorld),re.matrix.invert(),re.matrix.multiply(le.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(le.projectionMatrix),re.projectionMatrixInverse.copy(le.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=vo*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(re){c=re,h!==null&&(h.fixedFoveation=re),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=re)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(re){return x[re]};let he=null;function me(re,le){if(u=le.getViewerPose(l||o),d=le,u!==null){let Te=u.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let Fe=!1;Te.length!==F.cameras.length&&(F.cameras.length=0,Fe=!0);for(let Ve=0;Ve<Te.length;Ve++){let bt=Te[Ve],Ft=null;if(f!==null)Ft=f.getViewport(bt);else{let Mn=p.getViewSubImage(h,bt);Ft=Mn.viewport,Ve===0&&(e.setRenderTargetTextures(b,Mn.colorTexture,Mn.depthStencilTexture),e.setRenderTarget(b))}let mt=k[Ve];mt===void 0&&(mt=new _n,mt.layers.enable(Ve),mt.viewport=new lt,k[Ve]=mt),mt.matrix.fromArray(bt.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(bt.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(Ft.x,Ft.y,Ft.width,Ft.height),Ve===0&&(F.matrix.copy(mt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Fe===!0&&F.cameras.push(mt)}let ye=r.enabledFeatures;if(ye&&ye.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){p=i.getBinding();let Ve=p.getDepthInformation(Te[0]);Ve&&Ve.isValid&&Ve.texture&&g.init(Ve,r.renderState)}if(ye&&ye.includes("camera-access")&&_){e.state.unbindTexture(),p=i.getBinding();for(let Ve=0;Ve<Te.length;Ve++){let bt=Te[Ve].camera;if(bt){let Ft=x[bt];Ft||(Ft=new tl,x[bt]=Ft);let mt=p.getCameraImage(bt);Ft.sourceTexture=mt}}}}for(let Te=0;Te<A.length;Te++){let Fe=S[Te],ye=A[Te];Fe!==null&&ye!==void 0&&ye.update(Fe,le,l||o)}he&&he(re,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),d=null}let Pe=new YE;Pe.setAnimationLoop(me),this.setAnimationLoop=function(re){he=re},this.dispose=function(){}}},LN=new Re,ow=new tt;ow.set(-1,0,0,0,1,0,0,0,1);function DN(n,e){function t(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function i(g,x){x.color.getRGB(g.fogColor.value,Xm(n)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function r(g,x,E,v,b){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?s(g,x):x.isMeshLambertMaterial?(s(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(s(g,x),p(g,x)):x.isMeshPhongMaterial?(s(g,x),u(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(s(g,x),h(g,x),x.isMeshPhysicalMaterial&&f(g,x,b)):x.isMeshMatcapMaterial?(s(g,x),d(g,x)):x.isMeshDepthMaterial?s(g,x):x.isMeshDistanceMaterial?(s(g,x),_(g,x)):x.isMeshNormalMaterial?s(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?c(g,x,E,v):x.isSpriteMaterial?l(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function s(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,t(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===gi&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,t(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===gi&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,t(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,t(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let E=e.get(x),v=E.envMap,b=E.envMapRotation;v&&(g.envMap.value=v,g.envMapRotation.value.setFromMatrix4(LN.makeRotationFromEuler(b)).transpose(),v.isCubeTexture&&v.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ow),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function c(g,x,E,v){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*E,g.scale.value=v*.5,x.map&&(g.map.value=x.map,t(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function l(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,t(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,t(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function u(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function p(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function h(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function f(g,x,E){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===gi&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,x){x.matcap&&(g.matcap.value=x.matcap)}function _(g,x){let E=e.get(x).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function ON(n,e,t,i){let r={},s={};function o(E,v){let b=v.program;i.uniformBlockBinding(E,b,r[E.id])}function a(E,v){let b=r[E.id];b===void 0&&(d(E),b=c(E),r[E.id]=b,E.addEventListener("dispose",g));let A=v.program;i.updateUBOMapping(E,A);let S=e.render.frame;s[E.id]!==S&&(l(E),s[E.id]=S)}function c(E){let v=n.createBuffer(),b=E.__size,A=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,b,A),n.bindBuffer(n.UNIFORM_BUFFER,null),v}function l(E){let v=r[E.id],b=E.uniforms,A=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let S=0,m=b.length;S<m;S++){let T=b[S];if(Array.isArray(T))for(let P=0,C=T.length;P<C;P++)u(T[P],S,P,A);else u(T,S,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(E,v,b,A){if(h(E,v,b,A)===!0){let S=E.__offset,m=E.value;if(Array.isArray(m)){let T=0;for(let P=0;P<m.length;P++){let C=m[P],D=_(C,!0);p(C,E.__data,T),T+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else p(m,E.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,E.__data)}}function p(E,v,b){typeof E=="number"||typeof E=="boolean"?v[b]=E:E.isMatrix3?(v[b]=E.elements[0],v[b+1]=E.elements[1],v[b+2]=E.elements[2],v[b+3]=0,v[b+4]=E.elements[3],v[b+5]=E.elements[4],v[b+6]=E.elements[5],v[b+7]=0,v[b+8]=E.elements[6],v[b+9]=E.elements[7],v[b+10]=E.elements[8],v[b+11]=0):ArrayBuffer.isView(E)?v.set(E.subarray(0,v.length-b),b):E.toArray(v,b)}function h(E,v,b,A){let S=E.value,m=v+"_"+b;if(Array.isArray(S)){A[m]===void 0&&(A[m]=[]);let T=A[m],P=!1;for(let C=0;C<S.length;C++)f(S[C],T,C)===!0&&(P=!0);return P}return f(S,A,m)}function f(E,v,b){if(v[b]===void 0)return typeof E=="number"||typeof E=="boolean"?v[b]=E:ArrayBuffer.isView(E)?v[b]=E.slice():v[b]=E.clone(),!0;{let A=v[b];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return v[b]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(A.equals(E)===!1)return A.copy(E),!0}}return!1}function d(E){let v=E.uniforms,b=0,A=16;for(let m=0,T=v.length;m<T;m++){let P=Array.isArray(v[m])?v[m]:[v[m]];for(let C=0,D=P.length;C<D;C++){let k=P[C],F=Array.isArray(k.value)?k.value:[k.value],B=Array.isArray(v[m])||Array.isArray(k.value),H=b;for(let $=0,ee=F.length;$<ee;$++){let q=F[$],ie=_(q,B),he=b%A,me=he%ie.boundary,Pe=he+me;b+=me,Pe!==0&&A-Pe<ie.storage&&(b+=A-Pe),$===0&&(H=b),b+=ie.storage}let Y=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new Y((b-H)/Float32Array.BYTES_PER_ELEMENT),k.__offset=H}}let S=b%A;return S>0&&(b+=A-S),E.__size=b,E.__cache={},this}function _(E,v){let b={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(b.boundary=4,b.storage=4):E.isVector2?(b.boundary=8,b.storage=8):E.isVector3||E.isColor?(b.boundary=16,b.storage=12):E.isVector4?(b.boundary=16,b.storage=16):E.isMatrix3?(b.boundary=16,b.storage=48):E.isMatrix4?(b.boundary=16,b.storage=64):E.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(b.boundary=16,b.storage=E.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",E),v===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(E){let v=E.target;v.removeEventListener("dispose",g),n.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function x(){for(let E in r)n.deleteBuffer(r[E]);r={},s={}}return{bind:o,update:a,dispose:x}}var NN=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yr=null;function FN(){return Yr===null&&(Yr=new Da(NN,16,16,Zs,gr),Yr.name="DFG_LUT",Yr.minFilter=On,Yr.magFilter=On,Yr.wrapS=hi,Yr.wrapT=hi,Yr.generateMipmaps=!1,Yr.needsUpdate=!0),Yr}var Yh=class{constructor(e={}){let{canvas:t=xE(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Ii}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let _=f,g=new Set([fh,hh,ph]),x=new Set([Ii,mr,Ga,Oo,ch,lh]),E=new Uint32Array(4),v=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,m=[],T=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,D=!1,k=null,F=null,B=null,H=null;this._outputColorSpace=ft;let Y=0,$=0,ee=null,q=-1,ie=null,he=new lt,me=new lt,Pe=null,re=new Ie(0),le=0,Te=t.width,Fe=t.height,ye=1,Ke=null,Zt=null,Ve=new lt(0,0,Te,Fe),bt=new lt(0,0,Te,Fe),Ft=!1,mt=new $s,Mn=new Wp,Ye=!1,yi=!1,Bt=new Re,Pi=new O,Rn=new lt,jn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_i=!1;function vi(){return ee===null?ye:1}let G=i;function oi(R,z){return t.getContext(R,z)}let $t,zt,ge,ln,$e,Je,L,M,N,Z,W,se,ue,Q,ne,fe,Le,U,te,oe,pe,_e,Me;try{let R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",at,!1),t.addEventListener("webglcontextrestored",ze,!1),t.addEventListener("webglcontextcreationerror",Se,!1),G===null){let z="webgl2";if(G=oi(z,R),G===null)throw oi(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ze()}catch(R){throw t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),je("WebGLRenderer: "+R.message),R}function Ze(){$t=new X2(G),$t.init(),pe=new RN(G,$t),zt=new F2(G,$t,e,pe),ge=new AN(G,$t),zt.reversedDepthBuffer&&h&&ge.buffers.depth.setReversed(!0),F=G.createFramebuffer(),B=G.createFramebuffer(),H=G.createFramebuffer(),ln=new Y2(G),$e=new fN,Je=new IN(G,$t,ge,$e,zt,pe,ln),L=new q2(C),M=new KL(G),_e=new O2(G,M),N=new j2(G,M,ln,_e),Z=new J2(G,N,M,_e,ln),U=new Z2(G,zt,Je),ne=new U2($e),W=new hN(C,L,$t,zt,_e,ne),se=new DN(C,$e),ue=new mN,Q=new bN($t),Le=new D2(C,L,ge,Z,d,c),fe=new wN(C,Z,zt),Me=new ON(G,ln,zt,ge),te=new N2(G,$t,ln),oe=new K2(G,$t,ln),ln.programs=W.programs,C.capabilities=zt,C.extensions=$t,C.properties=$e,C.renderLists=ue,C.shadowMap=fe,C.state=ge,C.info=ln}_!==Ii&&(P=new eO(_,t.width,t.height,a,r,s));let ae=new ag(C,G);this.xr=ae,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let R=$t.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=$t.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(R){R===void 0||R===ye||(ye=R,this.setSize(Te,Fe,!1))},this.getSize=function(R){return R.set(Te,Fe)},this.setSize=function(R,z,J=!0){if(ae.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=R,Fe=z,t.width=Math.floor(R*ye),t.height=Math.floor(z*ye),J===!0&&(t.style.width=R+"px",t.style.height=z+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(Te*ye,Fe*ye).floor()},this.setDrawingBufferSize=function(R,z,J){Te=R,Fe=z,ye=J,t.width=Math.floor(R*J),t.height=Math.floor(z*J),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,R,z)},this.setEffects=function(R){if(_===Ii){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let z=0;z<R.length;z++)if(R[z].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(he)},this.getViewport=function(R){return R.copy(Ve)},this.setViewport=function(R,z,J,X){R.isVector4?Ve.set(R.x,R.y,R.z,R.w):Ve.set(R,z,J,X),ge.viewport(he.copy(Ve).multiplyScalar(vi()).round())},this.getScissor=function(R){return R.copy(bt)},this.setScissor=function(R,z,J,X){R.isVector4?bt.set(R.x,R.y,R.z,R.w):bt.set(R,z,J,X),ge.scissor(me.copy(bt).multiplyScalar(vi()).round())},this.getScissorTest=function(){return Ft},this.setScissorTest=function(R){ge.setScissorTest(Ft=R)},this.setOpaqueSort=function(R){Ke=R},this.setTransparentSort=function(R){Zt=R},this.getClearColor=function(R){return R.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(R=!0,z=!0,J=!0){let X=0;if(R){let j=!1;if(ee!==null){let ve=ee.texture.format;j=g.has(ve)}if(j){let ve=ee.texture.type,Ue=x.has(ve),be=Le.getClearColor(),Ae=Le.getClearAlpha(),He=be.r,Qe=be.g,Mt=be.b;Ue?(E[0]=He,E[1]=Qe,E[2]=Mt,E[3]=Ae,G.clearBufferuiv(G.COLOR,0,E)):(v[0]=He,v[1]=Qe,v[2]=Mt,v[3]=Ae,G.clearBufferiv(G.COLOR,0,v))}else X|=G.COLOR_BUFFER_BIT}z&&(X|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(X|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&G.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),k=R},this.dispose=function(){t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",ze,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),P!==null&&P.dispose(),Le.dispose(),ue.dispose(),Q.dispose(),Je.dispose(),$e.dispose(),L.dispose(),Z.dispose(),N.dispose(),_e.dispose(),Me.dispose(),W.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",ax),ae.removeEventListener("sessionend",cx),eo.stop()};function at(R){R.preventDefault(),Hc("WebGLRenderer: Context Lost."),D=!0}function ze(){Hc("WebGLRenderer: Context Restored."),D=!1;let R=ln.autoReset,z=fe.enabled,J=fe.autoUpdate,X=fe.needsUpdate,j=fe.type;Ze(),ln.autoReset=R,fe.enabled=z,fe.autoUpdate=J,fe.needsUpdate=X,fe.type=j}function Se(R){je("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ut(R){let z=R.target;z.removeEventListener("dispose",ut),Sn(z)}function Sn(R){Zi(R),$e.remove(R)}function Zi(R){let z=$e.get(R).programs;z!==void 0&&(z.forEach(function(J){W.releaseProgram(J)}),(R.isShaderMaterial||R.isNodeMaterial)&&W.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,J,X,j,ve){z===null&&(z=jn);let Ue=j.isMesh&&j.matrixWorld.determinantAffine()<0,be=Hw(R,z,J,X,j);ge.setMaterial(X,Ue);let Ae=J.index,He=1;if(X.wireframe===!0){if(Ae=N.getWireframeAttribute(J),Ae===void 0)return;He=2}let Qe=J.drawRange,Mt=J.attributes.position,Be=Qe.start*He,yt=(Qe.start+Qe.count)*He;ve!==null&&(Be=Math.max(Be,ve.start*He),yt=Math.min(yt,(ve.start+ve.count)*He)),Ae!==null?(Be=Math.max(Be,0),yt=Math.min(yt,Ae.count)):Mt!=null&&(Be=Math.max(Be,0),yt=Math.min(yt,Mt.count));let un=yt-Be;if(un<0||un===1/0)return;_e.setup(j,X,be,J,Ae);let Wt,Gt=te;if(Ae!==null&&(Wt=M.get(Ae),Gt=oe,Gt.setIndex(Wt)),j.isMesh)X.wireframe===!0?(ge.setLineWidth(X.wireframeLinewidth*vi()),Gt.setMode(G.LINES)):Gt.setMode(G.TRIANGLES);else if(j.isLine){let Yn=X.linewidth;Yn===void 0&&(Yn=1),ge.setLineWidth(Yn*vi()),j.isLineSegments?Gt.setMode(G.LINES):j.isLineLoop?Gt.setMode(G.LINE_LOOP):Gt.setMode(G.LINE_STRIP)}else j.isPoints?Gt.setMode(G.POINTS):j.isSprite&&Gt.setMode(G.TRIANGLES);if(j.isBatchedMesh)if($t.get("WEBGL_multi_draw"))Gt.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Yn=j._multiDrawStarts,ke=j._multiDrawCounts,ai=j._multiDrawCount,Lt=Ae?M.get(Ae).bytesPerElement:1,to=$e.get(X).currentProgram.getUniforms();for(let Zn=0;Zn<ai;Zn++)to.setValue(G,"_gl_DrawID",Zn),Gt.render(Yn[Zn]/Lt,ke[Zn])}else if(j.isInstancedMesh)Gt.renderInstances(Be,un,j.count);else if(J.isInstancedBufferGeometry){let Yn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,ke=Math.min(J.instanceCount,Yn);Gt.renderInstances(Be,un,ke)}else Gt.render(Be,un)};function ox(R,z,J,X){k!==null&&R.isNodeMaterial&&k.setObject(X,R),Ye===!0&&ne.setState(R,J,!1),R.transparent===!0&&R.side===Ai&&R.forceSinglePass===!1?(R.side=gi,R.needsUpdate=!0,Ya(R,z,X),R.side=Wr,R.needsUpdate=!0,Ya(R,z,X),R.side=Ai):Ya(R,z,X)}this.compile=function(R,z,J=null){J===null&&(J=R),k!==null&&k.renderStart(R,z,J),S=Q.get(J),S.init(z),T.push(S),J.traverseVisible(function(j){j.isLight&&j.layers.test(z.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),R!==J&&R.traverseVisible(function(j){j.isLight&&j.layers.test(z.layers)&&(S.pushLight(j),j.castShadow&&S.pushShadow(j))}),S.setupLights(),k!==null&&k.updateLights(S.state.lightsArray),yi=this.localClippingEnabled,Ye=ne.init(this.clippingPlanes,yi),Ye===!0&&ne.setGlobalState(this.clippingPlanes,z),k!==null&&fe.render(S.state.shadowsArray,J,z);let X=new Set;return R.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let ve=j.material;if(ve)if(Array.isArray(ve))for(let Ue=0;Ue<ve.length;Ue++){let be=ve[Ue];ox(be,J,z,j),X.add(be)}else ox(ve,J,z,j),X.add(ve)}),S=T.pop(),k!==null&&k.renderEnd(),X},this.compileAsync=function(R,z,J=null){let X=this.compile(R,z,J);return new Promise(j=>{function ve(){if(X.forEach(function(Ue){let Ae=$e.get(Ue).currentProgram;(Ae===void 0||Ae.isReady())&&X.delete(Ue)}),X.size===0){j(R);return}setTimeout(ve,10)}$t.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let vf=null;function Gw(R){vf&&vf(R)}function ax(){eo.stop()}function cx(){eo.start()}let eo=new YE;eo.setAnimationLoop(Gw),typeof self<"u"&&eo.setContext(self),this.setAnimationLoop=function(R){vf=R,ae.setAnimationLoop(R),R===null?eo.stop():eo.start()},ae.addEventListener("sessionstart",ax),ae.addEventListener("sessionend",cx),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;k!==null&&k.renderStart(R,z);let J=ae.enabled===!0&&ae.isPresenting===!0,X=P!==null&&(ee===null||J)&&P.begin(C,ee);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(z),z=ae.getCamera()),R.isScene===!0&&R.onBeforeRender(C,R,z,ee),S=Q.get(R,T.length),S.init(z),S.state.textureUnits=Je.getTextureUnits(),T.push(S),Bt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Mn.setFromArrayCamera(z):mt.setFromProjectionMatrix(Bt,Wi,z.reversedDepth),yi=this.localClippingEnabled,Ye=ne.init(this.clippingPlanes,yi),A=ue.get(R,m.length),A.init(),m.push(A),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){let Ue=C.xr.getDepthSensingMesh();Ue!==null&&bf(Ue,z,-1/0,C.sortObjects)}bf(R,z,0,C.sortObjects),A.finish(),k!==null&&k.updateLights(S.state.lightsArray),C.sortObjects===!0&&A.sort(Ke,Zt),_i=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,_i&&Le.addToRenderList(A,R),this.info.autoReset===!0&&this.info.reset(),Ye===!0&&ne.beginShadows();let j=S.state.shadowsArray;if(fe.render(j,R,z),Ye===!0&&ne.endShadows(),(X&&P.hasRenderPass())===!1){let Ue=A.opaque,be=A.transmissive;if(S.setupLights(),z.isArrayCamera){let Ae=z.cameras;if(be.length>0)for(let He=0,Qe=Ae.length;He<Qe;He++){let Mt=Ae[He];ux(Ue,be,R,Mt)}_i&&Le.render(R);for(let He=0,Qe=Ae.length;He<Qe;He++){let Mt=Ae[He];lx(A,R,Mt,Mt.viewport)}}else be.length>0&&ux(Ue,be,R,z),_i&&Le.render(R),lx(A,R,z)}ee!==null&&$===0&&(Je.updateMultisampleRenderTarget(ee),Je.updateRenderTargetMipmap(ee)),X&&P.end(C),R.isScene===!0&&R.onAfterRender(C,R,z),_e.resetDefaultState(),q=-1,ie=null,T.pop(),T.length>0?(S=T[T.length-1],Je.setTextureUnits(S.state.textureUnits),Ye===!0&&ne.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,m.pop(),m.length>0?A=m[m.length-1]:A=null,k!==null&&k.renderEnd()};function bf(R,z,J,X){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)S.pushLight(R),R.castShadow&&S.pushShadow(R);else if(R.isSprite){let Ue=z.isArrayCamera?Mn:mt;if(!R.frustumCulled||R.intersectsFrustum(Ue)){X&&Rn.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Bt);let be=Z.update(R),Ae=R.material;Ae.visible&&A.push(R,be,Ae,J,Rn.z,null,z)}}else if(R.isMesh||R.isLine||R.isPoints){let Ue=z.isArrayCamera?Mn:mt;if(!R.frustumCulled||R.intersectsFrustum(Ue)){let be=Z.update(R),Ae=R.material;if(X&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Rn.copy(R.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Rn.copy(be.boundingSphere.center)),Rn.applyMatrix4(R.matrixWorld).applyMatrix4(Bt)),Array.isArray(Ae)){let He=be.groups;for(let Qe=0,Mt=He.length;Qe<Mt;Qe++){let Be=He[Qe],yt=Ae[Be.materialIndex];yt&&yt.visible&&A.push(R,be,yt,J,Rn.z,Be,z)}}else Ae.visible&&A.push(R,be,Ae,J,Rn.z,null,z)}}}let ve=R.children;for(let Ue=0,be=ve.length;Ue<be;Ue++)bf(ve[Ue],z,J,X)}function lx(R,z,J,X){let{opaque:j,transmissive:ve,transparent:Ue}=R;S.setupLightsView(J),Ye===!0&&ne.setGlobalState(C.clippingPlanes,J),X&&ge.viewport(he.copy(X)),j.length>0&&kl(j,z,J),ve.length>0&&kl(ve,z,J),Ue.length>0&&kl(Ue,z,J),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function ux(R,z,J,X){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[X.id]===void 0){let Be=$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[X.id]=new ki(1,1,{generateMipmaps:!0,type:Be?gr:Ii,minFilter:Xr,samples:Math.max(4,zt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}let ve=S.state.transmissionRenderTarget[X.id],Ue=X.viewport||he;ve.setSize(Ue.z*C.transmissionResolutionScale,Ue.w*C.transmissionResolutionScale);let be=C.getRenderTarget(),Ae=C.getActiveCubeFace(),He=C.getActiveMipmapLevel();C.setRenderTarget(ve),C.getClearColor(re),le=C.getClearAlpha(),le<1&&C.setClearColor(16777215,.5),C.clear(),_i&&Le.render(J);let Qe=C.toneMapping;C.toneMapping=qr;let Mt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),S.setupLightsView(X),Ye===!0&&ne.setGlobalState(C.clippingPlanes,X),kl(R,J,X),Je.updateMultisampleRenderTarget(ve),Je.updateRenderTargetMipmap(ve),$t.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let yt=0,un=z.length;yt<un;yt++){let Wt=z[yt],{object:Gt,geometry:Yn,material:ke,group:ai}=Wt;if(ke.side===Ai&&Gt.layers.test(X.layers)){let Lt=ke.side;ke.side=gi,ke.needsUpdate=!0,px(Gt,J,X,Yn,ke,ai),ke.side=Lt,ke.needsUpdate=!0,Be=!0}}Be===!0&&(Je.updateMultisampleRenderTarget(ve),Je.updateRenderTargetMipmap(ve))}C.setRenderTarget(be,Ae,He),C.setClearColor(re,le),Mt!==void 0&&(X.viewport=Mt),C.toneMapping=Qe}function kl(R,z,J){let X=z.isScene===!0?z.overrideMaterial:null;for(let j=0,ve=R.length;j<ve;j++){let Ue=R[j],{object:be,geometry:Ae,group:He}=Ue,Qe=Ue.material;Qe.allowOverride===!0&&X!==null&&(Qe=X),be.layers.test(J.layers)&&px(be,z,J,Ae,Qe,He)}}function px(R,z,J,X,j,ve){k!==null&&j.isNodeMaterial&&k.setObject(R,j),R.onBeforeRender(C,z,J,X,j,ve),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),j.onBeforeRender(C,z,J,X,R,ve),j.transparent===!0&&j.side===Ai&&j.forceSinglePass===!1?(j.side=gi,j.needsUpdate=!0,C.renderBufferDirect(J,z,X,j,R,ve),j.side=Wr,j.needsUpdate=!0,C.renderBufferDirect(J,z,X,j,R,ve),j.side=Ai):C.renderBufferDirect(J,z,X,j,R,ve),R.onAfterRender(C,z,J,X,j,ve)}function hx(R){let z=0;for(let J of R)J.texture!==null&&z++;return z}function Ya(R,z,J){z.isScene!==!0&&(z=jn);let X=$e.get(R),j=S.state.lights,ve=S.state.shadowsArray,Ue=j.state.version,be=W.getParameters(R,j.state,ve,z,J,S.state.lightProbeGridArray),Ae=W.getProgramCacheKey(be),He=X.programs;X.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?z.environment:null,X.fog=z.fog;let Qe=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;X.envMap=L.get(R.envMap||X.environment,Qe),X.envMapRotation=X.environment!==null&&R.envMap===null?z.environmentRotation:R.envMapRotation,He===void 0&&(R.addEventListener("dispose",ut),He=new Map,X.programs=He,X.programVariants=new Map);let Mt=He.get(Ae);if(Mt!==void 0){if(X.currentProgram===Mt&&X.lightsStateVersion===Ue)return dx(R,be),Mt}else be.uniforms=W.getUniforms(R),k!==null&&R.isNodeMaterial&&k.build(R,J,be),R.onBeforeCompile(be,C),Mt=W.acquireProgram(be,Ae),He.set(Ae,Mt),X.uniforms=be.uniforms;let Be=X.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Be.clippingPlanes=ne.uniform),dx(R,be),X.needsLights=Ww(R),X.lightsStateVersion=Ue,X.needsLights&&(Be.ambientLightColor.value=j.state.ambient,Be.sunLights.value=j.state.sun,Be.sunLightShadows.value=j.state.sunShadow,Be.directionalLights.value=j.state.directional,Be.directionalLightShadows.value=j.state.directionalShadow,Be.spotLights.value=j.state.spot,Be.spotLightShadows.value=j.state.spotShadow,Be.rectAreaLights.value=j.state.rectArea,Be.ltc_1.value=j.state.rectAreaLTC1,Be.ltc_2.value=j.state.rectAreaLTC2,Be.pointLights.value=j.state.point,Be.pointLightShadows.value=j.state.pointShadow,Be.hemisphereLights.value=j.state.hemi,Be.sunShadowMatrix.value=j.state.sunShadowMatrix,Be.sunShadowCascade.value=j.state.sunShadowCascade,Be.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Be.spotLightMatrix.value=j.state.spotLightMatrix,Be.spotLightMap.value=j.state.spotLightMap,Be.pointShadowMatrix.value=j.state.pointShadowMatrix),X.numLightProbeGrids=hx(S.state.lightProbeGridArray),X.currentProgram=Mt,X.uniformsList=null,Mt}function Vw(R,z,J,X,j){let ve=$e.get(R),Ue=ve.currentProgram.id+","+X+","+j,be=ve.programVariants.get(Ue);return be===void 0?(be=Ya(R,z,J),ve.programVariants.set(Ue,be)):(ve.currentProgram=be,ve.uniformsList=null,ve.outputColorSpace=X,ve.toneMapping=j),be}function fx(R){if(R.uniformsList===null){let z=R.currentProgram.getUniforms();R.uniformsList=$a.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function dx(R,z){let J=$e.get(R);J.outputColorSpace=z.outputColorSpace,J.batching=z.batching,J.batchingColor=z.batchingColor,J.instancing=z.instancing,J.instancingColor=z.instancingColor,J.instancingMorph=z.instancingMorph,J.skinning=z.skinning,J.morphTargets=z.morphTargets,J.morphNormals=z.morphNormals,J.morphColors=z.morphColors,J.morphTargetsCount=z.morphTargetsCount,J.numClippingPlanes=z.numClippingPlanes,J.numIntersection=z.numClipIntersection,J.vertexAlphas=z.vertexAlphas,J.vertexTangents=z.vertexTangents,J.toneMapping=z.toneMapping}function Hw(R,z,J,X,j){z.isScene!==!0&&(z=jn),Je.resetTextureUnits();let ve=z.fog,Ue=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?z.environment:null,be=ee===null?C.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:et.workingColorSpace,Ae=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,He=L.get(X.envMap||Ue,Ae),Qe=X.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Mt=!!J.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Be=!!J.morphAttributes.position,yt=!!J.morphAttributes.normal,un=!!J.morphAttributes.color,Wt=qr;X.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Wt=C.toneMapping);let Gt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Yn=Gt!==void 0?Gt.length:0,ke=$e.get(X),ai=S.state.lights;if(Ye===!0&&(yi===!0||R!==ie)){let jt=R===ie&&X.id===q;ne.setState(X,R,jt)}let Lt=!1,to=!1;X.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==ai.state.version||j.isBatchedMesh&&ke.batching===!1||!j.isBatchedMesh&&ke.batching===!0||j.isBatchedMesh&&ke.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&ke.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&ke.instancing===!1||!j.isInstancedMesh&&ke.instancing===!0||j.isSkinnedMesh&&ke.skinning===!1||!j.isSkinnedMesh&&ke.skinning===!0||j.isInstancedMesh&&ke.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&ke.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&ke.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&ke.instancingMorph===!1&&j.morphTexture!==null||ke.envMap!==He||X.fog===!0&&ke.fog!==ve||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==ne.numPlanes||ke.numIntersection!==ne.numIntersection)||ke.vertexAlphas!==Qe||ke.vertexTangents!==Mt||ke.morphTargets!==Be||ke.morphNormals!==yt||ke.morphColors!==un||ke.morphTargetsCount!==Yn||ke.numLightProbeGrids!==hx(S.state.lightProbeGridArray)?Lt=!0:(ke.outputColorSpace!==be||ke.toneMapping!==Wt)&&(to=!0):(Lt=!0,ke.__version=X.version);let Zn=ke.currentProgram;(Lt===!0||to===!0)&&(Zn=to===!0?Vw(X,z,j,be,Wt):Ya(X,z,j),k&&X.isNodeMaterial&&k.onUpdateProgram(X,Zn,ke));let Bl=!1,Es=!1,no=!1,It=Zn.getUniforms(),zn=ke.uniforms;if(ge.useProgram(Zn.program)&&(Bl=!0,Es=!0,no=!0),X.id!==q&&(q=X.id,Es=!0),Bl||ie!==R){ge.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),It.setValue(G,"projectionMatrix",R.projectionMatrix),It.setValue(G,"viewMatrix",R.matrixWorldInverse);let Cn=It.map.cameraPosition;Cn!==void 0&&Cn.setValue(G,Pi.setFromMatrixPosition(R.matrixWorld)),zt.logarithmicDepthBuffer&&It.setValue(G,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&It.setValue(G,"isOrthographic",R.isOrthographicCamera===!0),ie!==R&&(ie=R,Es=!0,no=!0)}if(ke.needsLights&&(ai.state.sunShadowMap.length>0&&It.setValue(G,"sunShadowMap",ai.state.sunShadowMap,Je),ai.state.directionalShadowMap.length>0&&It.setValue(G,"directionalShadowMap",ai.state.directionalShadowMap,Je),ai.state.spotShadowMap.length>0&&It.setValue(G,"spotShadowMap",ai.state.spotShadowMap,Je),ai.state.pointShadowMap.length>0&&It.setValue(G,"pointShadowMap",ai.state.pointShadowMap,Je)),j.isSkinnedMesh){It.setOptional(G,j,"bindMatrix"),It.setOptional(G,j,"bindMatrixInverse");let jt=j.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),It.setValue(G,"boneTexture",jt.boneTexture,Je))}j.isBatchedMesh&&(It.setOptional(G,j,"batchingTexture"),It.setValue(G,"batchingTexture",j._matricesTexture,Je),It.setOptional(G,j,"batchingIdTexture"),It.setValue(G,"batchingIdTexture",j._indirectTexture,Je),It.setOptional(G,j,"batchingColorTexture"),j._colorsTexture!==null&&It.setValue(G,"batchingColorTexture",j._colorsTexture,Je));let Ji=J.morphAttributes;if((Ji.position!==void 0||Ji.normal!==void 0||Ji.color!==void 0)&&U.update(j,J,Zn),(Es||ke.receiveShadow!==j.receiveShadow)&&(ke.receiveShadow=j.receiveShadow,It.setValue(G,"receiveShadow",j.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&z.environment!==null&&(zn.envMapIntensity.value=z.environmentIntensity),zn.dfgLUT!==void 0&&(zn.dfgLUT.value=FN()),Es){if(It.setValue(G,"toneMappingExposure",C.toneMappingExposure),ke.needsLights&&$w(zn,no),ve&&X.fog===!0&&se.refreshFogUniforms(zn,ve),se.refreshMaterialUniforms(zn,X,ye,Fe,S.state.transmissionRenderTarget[R.id]),ke.needsLights&&ke.numLightProbeGrids>0){let jt=b,Cn=0;for(let _r of S.state.lightProbeGridArray)_r.texture!==null&&(jt.textures[Cn]=_r.texture,jt.min[Cn]=_r.boundingBox.min,jt.max[Cn]=_r.boundingBox.max,jt.resolution[Cn]=_r.resolution,jt.intensity[Cn]=_r.intensity,Cn++);for(let _r in jt)jt[_r].length=Cn;zn.probesSH.value=jt.textures,zn.probesMin.value=jt.min,zn.probesMax.value=jt.max,zn.probesResolution.value=jt.resolution,zn.probesIntensity.value=jt.intensity}$a.upload(G,fx(ke),zn,Je)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&($a.upload(G,fx(ke),zn,Je),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&It.setValue(G,"center",j.center),It.setValue(G,"modelViewMatrix",j.modelViewMatrix),It.setValue(G,"normalMatrix",j.normalMatrix),It.setValue(G,"modelMatrix",j.matrixWorld),X.uniformsGroups!==void 0){let jt=X.uniformsGroups;for(let Cn=0,_r=jt.length;Cn<_r;Cn++){let gx=jt[Cn];Me.update(gx,Zn),Me.bind(gx,Zn)}}return Zn}function $w(R,z){R.ambientLightColor.needsUpdate=z,R.sunLights.needsUpdate=z,R.sunLightShadows.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function Ww(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(R,z,J){let X=$e.get(R);X.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),$e.get(R.texture).__webglTexture=z,$e.get(R.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:J,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,z){let J=$e.get(R);J.__webglFramebuffer=z,J.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(R,z=0,J=0){ee=R,Y=z,$=J;let X=null,j=!1,ve=!1;if(R){let be=$e.get(R);if(be.__useDefaultFramebuffer!==void 0){ge.bindFramebuffer(G.FRAMEBUFFER,be.__webglFramebuffer),he.copy(R.viewport),me.copy(R.scissor),Pe=R.scissorTest,ge.viewport(he),ge.scissor(me),ge.setScissorTest(Pe),q=-1;return}else if(be.__webglFramebuffer===void 0)Je.setupRenderTarget(R);else if(be.__hasExternalTextures)Je.rebindTextures(R,$e.get(R.texture).__webglTexture,$e.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Qe=R.depthTexture;if(be.__boundDepthTexture!==Qe){if(Qe!==null&&$e.has(Qe)&&(R.width!==Qe.image.width||R.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Je.setupDepthRenderbuffer(R)}}let Ae=R.texture;(Ae.isData3DTexture||Ae.isDataArrayTexture||Ae.isCompressedArrayTexture)&&(ve=!0);let He=$e.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(He[z])?X=He[z][J]:X=He[z],j=!0):R.samples>0&&Je.useMultisampledRTT(R)===!1?X=$e.get(R).__webglMultisampledFramebuffer:Array.isArray(He)?X=He[J]:X=He,he.copy(R.viewport),me.copy(R.scissor),Pe=R.scissorTest}else he.copy(Ve).multiplyScalar(ye).round(),me.copy(bt).multiplyScalar(ye).round(),Pe=Ft;if(J!==0&&(X=F),ge.bindFramebuffer(G.FRAMEBUFFER,X)&&ge.drawBuffers(R,X),ge.viewport(he),ge.scissor(me),ge.setScissorTest(Pe),j){let be=$e.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+z,be.__webglTexture,J)}else if(ve){let be=z;for(let Ae=0;Ae<R.textures.length;Ae++){let He=$e.get(R.textures[Ae]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ae,He.__webglTexture,J,be)}}else if(R!==null&&J!==0){let be=$e.get(R.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,be.__webglTexture,J)}q=-1};function mx(R){let z=$e.get(R);return(z.__readFormat!==R.format||z.__readType!==R.type)&&(z.__readFormat=R.format,z.__readType=R.type,z.__formatReadable=zt.textureFormatReadable(R.format),z.__typeReadable=zt.textureTypeReadable(R.type)),z}this.readRenderTargetPixels=function(R,z,J,X,j,ve,Ue,be=0){if(!(R&&R.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=$e.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ae=Ae[Ue]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae){let He=ge.getBoundFramebuffer(G.READ_FRAMEBUFFER);ge.bindFramebuffer(G.READ_FRAMEBUFFER,Ae);try{let Qe=R.textures[be],Mt=Qe.format,Be=Qe.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+be);let yt=mx(Qe);if(yt.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(yt.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-X&&J>=0&&J<=R.height-j&&G.readPixels(z,J,X,j,pe.convert(Mt),pe.convert(Be),ve)}finally{ge.bindFramebuffer(G.READ_FRAMEBUFFER,He)}}},this.readRenderTargetPixelsAsync=async function(R,z,J,X,j,ve,Ue,be=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=$e.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Ue!==void 0&&(Ae=Ae[Ue]),Array.isArray(Ae)&&(Ae=Ae[0]),Ae)if(z>=0&&z<=R.width-X&&J>=0&&J<=R.height-j){let He=ge.getBoundFramebuffer(G.READ_FRAMEBUFFER);ge.bindFramebuffer(G.READ_FRAMEBUFFER,Ae);let Qe=R.textures[be],Mt=Qe.format,Be=Qe.type;R.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+be);let yt=mx(Qe);if(yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let un=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,un),G.bufferData(G.PIXEL_PACK_BUFFER,ve.byteLength,G.STREAM_READ),G.readPixels(z,J,X,j,pe.convert(Mt),pe.convert(Be),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),ge.bindFramebuffer(G.READ_FRAMEBUFFER,He);let Wt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await _E(G,Wt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,un),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,ve),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(un),G.deleteSync(Wt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,z=null,J=0){let X=Math.pow(2,-J),j=Math.floor(R.image.width*X),ve=Math.floor(R.image.height*X),Ue=z!==null?z.x:0,be=z!==null?z.y:0;Je.setTexture2D(R,0),ge.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,J,0,0,Ue,be,j,ve),ge.unbindTexture()},this.copyTextureToTexture=function(R,z,J=null,X=null,j=0,ve=0){let Ue,be,Ae,He,Qe,Mt,Be,yt,un,Wt=R.isCompressedTexture?R.mipmaps[ve]:R.image;if(J!==null)Ue=J.max.x-J.min.x,be=J.max.y-J.min.y,Ae=J.isBox3?J.max.z-J.min.z:1,He=J.min.x,Qe=J.min.y,Mt=J.isBox3?J.min.z:0;else{let It=Math.pow(2,-j);Ue=Math.floor(R.width*It),be=Math.floor(R.height*It),R.isDataArrayTexture?Ae=Wt.depth:R.isData3DTexture?Ae=Math.floor(Wt.depth*It):Ae=1,He=0,Qe=0,Mt=0}X!==null?(Be=X.x,yt=X.y,un=X.z):(Be=0,yt=0,un=0);let Gt=pe.convert(z.format),Yn=pe.convert(z.type),ke;z.isData3DTexture?(Je.setTexture3D(z,0),ke=G.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Je.setTexture2DArray(z,0),ke=G.TEXTURE_2D_ARRAY):(Je.setTexture2D(z,0),ke=G.TEXTURE_2D),ge.activeTexture(G.TEXTURE0),ge.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,z.flipY),ge.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),ge.pixelStorei(G.UNPACK_ALIGNMENT,z.unpackAlignment);let ai=ge.getParameter(G.UNPACK_ROW_LENGTH),Lt=ge.getParameter(G.UNPACK_IMAGE_HEIGHT),to=ge.getParameter(G.UNPACK_SKIP_PIXELS),Zn=ge.getParameter(G.UNPACK_SKIP_ROWS),Bl=ge.getParameter(G.UNPACK_SKIP_IMAGES);ge.pixelStorei(G.UNPACK_ROW_LENGTH,Wt.width),ge.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Wt.height),ge.pixelStorei(G.UNPACK_SKIP_PIXELS,He),ge.pixelStorei(G.UNPACK_SKIP_ROWS,Qe),ge.pixelStorei(G.UNPACK_SKIP_IMAGES,Mt);let Es=R.isDataArrayTexture||R.isData3DTexture,no=z.isDataArrayTexture||z.isData3DTexture;if(R.isDepthTexture){let It=$e.get(R),zn=$e.get(z),Ji=$e.get(It.__renderTarget),jt=$e.get(zn.__renderTarget);ge.bindFramebuffer(G.READ_FRAMEBUFFER,Ji.__webglFramebuffer),ge.bindFramebuffer(G.DRAW_FRAMEBUFFER,jt.__webglFramebuffer);for(let Cn=0;Cn<Ae;Cn++)Es&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,$e.get(R).__webglTexture,j,Mt+Cn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,$e.get(z).__webglTexture,ve,un+Cn)),G.blitFramebuffer(He,Qe,He+Ue,Qe+be,Be,yt,Be+Ue,yt+be,G.DEPTH_BUFFER_BIT,G.NEAREST);ge.bindFramebuffer(G.READ_FRAMEBUFFER,null),ge.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(j!==0||R.isRenderTargetTexture||$e.has(R)){let It=$e.get(R),zn=$e.get(z);ge.bindFramebuffer(G.READ_FRAMEBUFFER,B),ge.bindFramebuffer(G.DRAW_FRAMEBUFFER,H);for(let Ji=0;Ji<Ae;Ji++)Es?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,It.__webglTexture,j,Mt+Ji):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,It.__webglTexture,j),no?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,zn.__webglTexture,ve,un+Ji):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,zn.__webglTexture,ve),j!==0?G.blitFramebuffer(He,Qe,He+Ue,Qe+be,Be,yt,Be+Ue,yt+be,G.COLOR_BUFFER_BIT,G.NEAREST):no?G.copyTexSubImage3D(ke,ve,Be,yt,un+Ji,He,Qe,Ue,be):G.copyTexSubImage2D(ke,ve,Be,yt,He,Qe,Ue,be);ge.bindFramebuffer(G.READ_FRAMEBUFFER,null),ge.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else no?R.isDataTexture||R.isData3DTexture?G.texSubImage3D(ke,ve,Be,yt,un,Ue,be,Ae,Gt,Yn,Wt.data):z.isCompressedArrayTexture?G.compressedTexSubImage3D(ke,ve,Be,yt,un,Wt.width,Wt.height,Ae,Gt,Wt.data):G.texSubImage3D(ke,ve,Be,yt,un,Ue,be,Ae,Gt,Yn,Wt):R.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,ve,Be,yt,Ue,be,Gt,Yn,Wt.data):R.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,ve,Be,yt,Wt.width,Wt.height,Gt,Wt.data):G.texSubImage2D(G.TEXTURE_2D,ve,Be,yt,Ue,be,Gt,Yn,Wt);ge.pixelStorei(G.UNPACK_ROW_LENGTH,ai),ge.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Lt),ge.pixelStorei(G.UNPACK_SKIP_PIXELS,to),ge.pixelStorei(G.UNPACK_SKIP_ROWS,Zn),ge.pixelStorei(G.UNPACK_SKIP_IMAGES,Bl),ve===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&G.generateMipmap(ke),ge.unbindTexture()},this.initRenderTarget=function(R){$e.get(R).__webglFramebuffer===void 0&&Je.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Je.setTextureCube(R,0):R.isData3DTexture?Je.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Je.setTexture2DArray(R,0):Je.setTexture2D(R,0),ge.unbindTexture()},this.resetState=function(){Y=0,$=0,ee=null,ge.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var aw={type:"change"},lg={type:"start"},lw={type:"end"},Qh=new zr,cw=new Ui,kN=Math.cos(70*mn.DEG2RAD),kn=new O,Ri=2*Math.PI,Ot={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},cg=1e-6,ef=class extends Co{constructor(e,t=null){super(e,t),this.state=Ot.NONE,this.target=new O,this.cursor=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:js.ROTATE,MIDDLE:js.DOLLY,RIGHT:js.PAN},this.touches={ONE:Ks.ROTATE,TWO:Ks.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new O,this._lastQuaternion=new Tt,this._lastTargetPosition=new O,this._quat=new Tt().setFromUnitVectors(e.up,new O(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ua,this._sphericalDelta=new Ua,this._scale=1,this._panOffset=new O,this._rotateStart=new Ne,this._rotateEnd=new Ne,this._rotateDelta=new Ne,this._panStart=new Ne,this._panEnd=new Ne,this._panDelta=new Ne,this._dollyStart=new Ne,this._dollyEnd=new Ne,this._dollyDelta=new Ne,this._dollyDirection=new O,this._mouse=new Ne,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=zN.bind(this),this._onPointerDown=BN.bind(this),this._onPointerUp=GN.bind(this),this._onContextMenu=jN.bind(this),this._onMouseWheel=$N.bind(this),this._onKeyDown=WN.bind(this),this._onTouchStart=qN.bind(this),this._onTouchMove=XN.bind(this),this._onMouseDown=VN.bind(this),this._onMouseMove=HN.bind(this),this._interceptControlDown=KN.bind(this),this._interceptControlUp=YN.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ot.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(aw),this.update(),this.state=Ot.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;kn.copy(t).sub(this.target),kn.applyQuaternion(this._quat),this._spherical.setFromVector3(kn),this.autoRotate&&this.state===Ot.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=Ri:i>Math.PI&&(i-=Ri),r<-Math.PI?r+=Ri:r>Math.PI&&(r-=Ri),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=o!=this._spherical.radius}if(kn.setFromSpherical(this._spherical),kn.applyQuaternion(this._quatInverse),t.copy(this.target).add(kn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=kn.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){let a=new O(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;let l=new O(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=kn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Qh.origin.copy(this.object.position),Qh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Qh.direction))<kN?this.object.lookAt(this.target):(cw.setFromNormalAndCoplanarPoint(this.object.up,this.target),Qh.intersectPlane(cw,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>cg||8*(1-this._lastQuaternion.dot(this.object.quaternion))>cg||this._lastTargetPosition.distanceToSquared(this.target)>cg?(this.dispatchEvent(aw),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Ri/60*this.autoRotateSpeed*e:Ri/60/60*this.autoRotateSpeed}_getZoomScale(e){let t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){kn.setFromMatrixColumn(t,0),kn.multiplyScalar(-e),this._panOffset.add(kn)}_panUp(e,t){this.screenSpacePanning===!0?kn.setFromMatrixColumn(t,1):(kn.setFromMatrixColumn(t,0),kn.crossVectors(this.object.up,kn)),kn.multiplyScalar(e),this._panOffset.add(kn)}_pan(e,t){let i=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;kn.copy(r).sub(this.target);let s=kn.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*t*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),r=e-i.left,s=t-i.top,o=i.width,a=i.height;this._mouse.x=r/o*2-1,this._mouse.y=-(s/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ri*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ri*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Ri*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Ri*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Ri*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Ri*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(Ri*this._rotateDelta.x/t.clientHeight),this._rotateUp(Ri*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(e.pageX+t.x)*.5,a=(e.pageY+t.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ne,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function BN(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function zN(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function GN(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(lw),this.state=Ot.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function VN(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case js.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Ot.DOLLY;break;case js.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ot.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ot.ROTATE}break;case js.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Ot.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Ot.PAN}break;default:this.state=Ot.NONE}this.state!==Ot.NONE&&this.dispatchEvent(lg)}function HN(n){switch(this.state){case Ot.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Ot.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Ot.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function $N(n){this.enabled===!1||this.enableZoom===!1||this.state!==Ot.NONE||(n.preventDefault(),this.dispatchEvent(lg),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(lw))}function WN(n){this.enabled!==!1&&this._handleKeyDown(n)}function qN(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ks.ROTATE:if(this.enableRotate===!1){this.state=Ot.NONE;break}this._handleTouchStartRotate(n),this.state=Ot.TOUCH_ROTATE;break;case Ks.PAN:if(this.enablePan===!1){this.state=Ot.NONE;break}this._handleTouchStartPan(n),this.state=Ot.TOUCH_PAN;break;default:this.state=Ot.NONE}break;case 2:switch(this.touches.TWO){case Ks.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Ot.TOUCH_DOLLY_PAN;break;case Ks.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Ot.TOUCH_DOLLY_ROTATE;break;default:this.state=Ot.NONE}break;default:this.state=Ot.NONE}this.state!==Ot.NONE&&this.dispatchEvent(lg)}function XN(n){switch(this._trackPointer(n),this.state){case Ot.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Ot.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Ot.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Ot.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Ot.NONE}}function jN(n){this.enabled!==!1&&n.preventDefault()}function KN(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function YN(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Fo=new Ro,gn=new O,Js=new O,rn=new Tt,uw={X:new O(1,0,0),Y:new O(0,1,0),Z:new O(0,0,1)},ug={type:"change"},pw={type:"mouseDown",mode:null},hw={type:"mouseUp",mode:null},fw={type:"objectChange"},of=class extends Co{constructor(e,t=null){super(void 0,t);let i=new hg(this);this._root=i;let r=new fg;this._gizmo=r,i.add(r);let s=new dg;this._plane=s,i.add(s);let o=this;function a(v,b){let A=b;Object.defineProperty(o,v,{get:function(){return A!==void 0?A:b},set:function(S){A!==S&&(A=S,s[v]=S,r[v]=S,o.dispatchEvent({type:v+"-changed",value:S}),o.dispatchEvent(ug))}}),o[v]=b,s[v]=b,r[v]=b}a("camera",e),a("object",void 0),a("enabled",!0),a("axis",null),a("mode","translate"),a("translationSnap",null),a("rotationSnap",null),a("scaleSnap",null),a("space","world"),a("size",1),this.viewport=null,a("dragging",!1),a("showX",!0),a("showY",!0),a("showZ",!0),a("showXY",!0),a("showYZ",!0),a("showXZ",!0),a("showXYZE",!0),a("showE",!0),a("minX",-1/0),a("maxX",1/0),a("minY",-1/0),a("maxY",1/0),a("minZ",-1/0),a("maxZ",1/0);let c=new O,l=new O,u=new Tt,p=new Tt,h=new O,f=new Tt,d=new O,_=new O,g=new O,x=0,E=new O;a("worldPosition",c),a("worldPositionStart",l),a("worldQuaternion",u),a("worldQuaternionStart",p),a("cameraPosition",h),a("cameraQuaternion",f),a("pointStart",d),a("pointEnd",_),a("rotationAxis",g),a("rotationAngle",x),a("eye",E),this._offset=new O,this._startNorm=new O,this._endNorm=new O,this._cameraScale=new O,this._parentPosition=new O,this._parentQuaternion=new Tt,this._parentQuaternionInv=new Tt,this._parentScale=new O,this._worldScaleStart=new O,this._worldQuaternionInv=new Tt,this._worldScale=new O,this._positionStart=new O,this._quaternionStart=new Tt,this._scaleStart=new O,this._getPointer=ZN.bind(this),this._onPointerDown=QN.bind(this),this._onPointerHover=JN.bind(this),this._onPointerMove=eF.bind(this),this._onPointerUp=tF.bind(this),t!==null&&this.connect(t)}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointermove",this._onPointerHover),this.domElement.addEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerHover),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction=""}getHelper(){return this._root}pointerHover(e){if(this.object===void 0||this.dragging===!0)return;e!==null&&Fo.setFromCamera(e,this.camera);let t=pg(this._gizmo.picker[this.mode],Fo);t?this.axis=t.object.name:this.axis=null}pointerDown(e){if(!(this.object===void 0||this.dragging===!0||e!=null&&e.button!==0)&&this.axis!==null){e!==null&&Fo.setFromCamera(e,this.camera),this._plane.updateMatrixWorld();let t=pg(this._plane,Fo,!0);t&&(this.object.updateMatrixWorld(),this.object.parent.updateMatrixWorld(),this._positionStart.copy(this.object.position),this._quaternionStart.copy(this.object.quaternion),this._scaleStart.copy(this.object.scale),this.object.matrixWorld.decompose(this.worldPositionStart,this.worldQuaternionStart,this._worldScaleStart),this.pointStart.copy(t.point).sub(this.worldPositionStart)),this.dragging=!0,pw.mode=this.mode,this.dispatchEvent(pw)}}pointerMove(e){let t=this.axis,i=this.mode,r=this.object,s=this.space;if(i==="scale"?s="local":(t==="E"||t==="XYZE"||t==="XYZ")&&(s="world"),r===void 0||t===null||this.dragging===!1||e!==null&&e.button!==-1)return;e!==null&&Fo.setFromCamera(e,this.camera);let o=pg(this._plane,Fo,!0);if(o){if(this.pointEnd.copy(o.point).sub(this.worldPositionStart),i==="translate")this._offset.copy(this.pointEnd).sub(this.pointStart),s==="local"&&t!=="XYZ"&&this._offset.applyQuaternion(this._worldQuaternionInv),t.indexOf("X")===-1&&(this._offset.x=0),t.indexOf("Y")===-1&&(this._offset.y=0),t.indexOf("Z")===-1&&(this._offset.z=0),s==="local"&&t!=="XYZ"?this._offset.applyQuaternion(this._quaternionStart).divide(this._parentScale):this._offset.applyQuaternion(this._parentQuaternionInv).divide(this._parentScale),r.position.copy(this._offset).add(this._positionStart),this.translationSnap&&(s==="local"&&(r.position.applyQuaternion(rn.copy(this._quaternionStart).invert()),t.search("X")!==-1&&(r.position.x=Math.round(r.position.x/this.translationSnap)*this.translationSnap),t.search("Y")!==-1&&(r.position.y=Math.round(r.position.y/this.translationSnap)*this.translationSnap),t.search("Z")!==-1&&(r.position.z=Math.round(r.position.z/this.translationSnap)*this.translationSnap),r.position.applyQuaternion(this._quaternionStart)),s==="world"&&(r.getWorldPosition(gn),t.search("X")!==-1&&(gn.x=Math.round(gn.x/this.translationSnap)*this.translationSnap),t.search("Y")!==-1&&(gn.y=Math.round(gn.y/this.translationSnap)*this.translationSnap),t.search("Z")!==-1&&(gn.z=Math.round(gn.z/this.translationSnap)*this.translationSnap),r.position.copy(r.parent.worldToLocal(gn)))),r.position.x=Math.max(this.minX,Math.min(this.maxX,r.position.x)),r.position.y=Math.max(this.minY,Math.min(this.maxY,r.position.y)),r.position.z=Math.max(this.minZ,Math.min(this.maxZ,r.position.z));else if(i==="scale"){if(t.search("XYZ")!==-1){let a=this.pointEnd.length()/this.pointStart.length();this.pointEnd.dot(this.pointStart)<0&&(a*=-1),Js.set(a,a,a)}else gn.copy(this.pointStart),Js.copy(this.pointEnd),gn.applyQuaternion(this._worldQuaternionInv),Js.applyQuaternion(this._worldQuaternionInv),Js.divide(gn),t.search("X")===-1&&(Js.x=1),t.search("Y")===-1&&(Js.y=1),t.search("Z")===-1&&(Js.z=1);r.scale.copy(this._scaleStart).multiply(Js),this.scaleSnap&&(t.search("X")!==-1&&(r.scale.x=Math.round(r.scale.x/this.scaleSnap)*this.scaleSnap||this.scaleSnap),t.search("Y")!==-1&&(r.scale.y=Math.round(r.scale.y/this.scaleSnap)*this.scaleSnap||this.scaleSnap),t.search("Z")!==-1&&(r.scale.z=Math.round(r.scale.z/this.scaleSnap)*this.scaleSnap||this.scaleSnap))}else if(i==="rotate"){this._offset.copy(this.pointEnd).sub(this.pointStart);let a=20/this.worldPosition.distanceTo(gn.setFromMatrixPosition(this.camera.matrixWorld)),c=!1;t==="XYZE"?(this.rotationAxis.copy(this._offset).cross(this.eye).normalize(),this.rotationAngle=this._offset.dot(gn.copy(this.rotationAxis).cross(this.eye))*a):(t==="X"||t==="Y"||t==="Z")&&(this.rotationAxis.copy(uw[t]),gn.copy(uw[t]),s==="local"&&gn.applyQuaternion(this.worldQuaternion),gn.cross(this.eye),gn.length()===0?c=!0:this.rotationAngle=this._offset.dot(gn.normalize())*a),(t==="E"||c)&&(this.rotationAxis.copy(this.eye),this.rotationAngle=this.pointEnd.angleTo(this.pointStart),this._startNorm.copy(this.pointStart).normalize(),this._endNorm.copy(this.pointEnd).normalize(),this.rotationAngle*=this._endNorm.cross(this._startNorm).dot(this.eye)<0?1:-1),this.rotationSnap&&(this.rotationAngle=Math.round(this.rotationAngle/this.rotationSnap)*this.rotationSnap),s==="local"&&t!=="E"&&t!=="XYZE"?(r.quaternion.copy(this._quaternionStart),r.quaternion.multiply(rn.setFromAxisAngle(this.rotationAxis,this.rotationAngle)).normalize()):(this.rotationAxis.applyQuaternion(this._parentQuaternionInv),r.quaternion.copy(rn.setFromAxisAngle(this.rotationAxis,this.rotationAngle)),r.quaternion.multiply(this._quaternionStart).normalize())}this.dispatchEvent(ug),this.dispatchEvent(fw)}}pointerUp(e){e!==null&&e.button!==0||(this.dragging&&this.axis!==null&&(hw.mode=this.mode,this.dispatchEvent(hw)),this.dragging=!1,this.axis=null)}dispose(){this.disconnect(),this._root.dispose()}attach(e){return this.object=e,this._root.visible=!0,this}detach(){return this.object=void 0,this.axis=null,this._root.visible=!1,this}reset(){this.enabled&&this.dragging&&(this.object.position.copy(this._positionStart),this.object.quaternion.copy(this._quaternionStart),this.object.scale.copy(this._scaleStart),this.dispatchEvent(ug),this.dispatchEvent(fw),this.pointStart.copy(this.pointEnd))}getRaycaster(){return Fo}getMode(){return this.mode}setMode(e){this.mode=e}setTranslationSnap(e){this.translationSnap=e}setRotationSnap(e){this.rotationSnap=e}setScaleSnap(e){this.scaleSnap=e}setSize(e){this.size=e}setSpace(e){this.space=e}setColors(e,t,i,r){let s=this._gizmo.materialLib;s.xAxis.color.set(e),s.yAxis.color.set(t),s.zAxis.color.set(i),s.active.color.set(r),s.xAxisTransparent.color.set(e),s.yAxisTransparent.color.set(t),s.zAxisTransparent.color.set(i),s.activeTransparent.color.set(r),s.xAxis._color&&s.xAxis._color.set(e),s.yAxis._color&&s.yAxis._color.set(t),s.zAxis._color&&s.zAxis._color.set(i),s.active._color&&s.active._color.set(r),s.xAxisTransparent._color&&s.xAxisTransparent._color.set(e),s.yAxisTransparent._color&&s.yAxisTransparent._color.set(t),s.zAxisTransparent._color&&s.zAxisTransparent._color.set(i),s.activeTransparent._color&&s.activeTransparent._color.set(r)}};function ZN(n){if(this.domElement.ownerDocument.pointerLockElement)return{x:0,y:0,button:n.button};{let e=this.domElement.getBoundingClientRect(),t=this.viewport,i,r,s,o;return t!==null?(i=t.x,r=e.height-t.y-t.w,s=t.z,o=t.w):(i=0,r=0,s=e.width,o=e.height),{x:(n.clientX-e.left-i)/s*2-1,y:-(n.clientY-e.top-r)/o*2+1,button:n.button}}}function JN(n){if(this.enabled)switch(n.pointerType){case"mouse":case"pen":this.pointerHover(this._getPointer(n));break}}function QN(n){this.enabled&&(document.pointerLockElement||this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.pointerHover(this._getPointer(n)),this.pointerDown(this._getPointer(n)))}function eF(n){this.enabled&&this.pointerMove(this._getPointer(n))}function tF(n){this.enabled&&(this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.pointerUp(this._getPointer(n)))}function pg(n,e,t){let i=e.intersectObject(n,!0);for(let r=0;r<i.length;r++)if(i[r].object.visible||t)return i[r];return!1}var tf=new vn,Ht=new O(0,1,0),dw=new O(0,0,0),mw=new Re,nf=new Tt,sf=new Tt,Jr=new O,af=new Re,Ll=new O(1,0,0),Uo=new O(0,1,0),Dl=new O(0,0,1),rf=new O,Cl=new O,Pl=new O,hg=class extends Dt{constructor(e){super(),this.isTransformControlsRoot=!0,this.controls=e,this.visible=!1}updateMatrixWorld(e){let t=this.controls;t.object!==void 0&&(t.object.updateMatrixWorld(),t.object.parent===null?console.error("TransformControls: The attached 3D object must be a part of the scene graph."):t.object.parent.matrixWorld.decompose(t._parentPosition,t._parentQuaternion,t._parentScale),t.object.matrixWorld.decompose(t.worldPosition,t.worldQuaternion,t._worldScale),t._parentQuaternionInv.copy(t._parentQuaternion).invert(),t._worldQuaternionInv.copy(t.worldQuaternion).invert()),t.camera.updateMatrixWorld(),t.camera.matrixWorld.decompose(t.cameraPosition,t.cameraQuaternion,t._cameraScale),t.camera.isOrthographicCamera?t.camera.getWorldDirection(t.eye).negate():t.eye.copy(t.cameraPosition).sub(t.worldPosition).normalize(),this.parent&&(af.copy(this.parent.matrixWorld).invert(),af.decompose(this.position,this.quaternion,this.scale)),super.updateMatrixWorld(e)}dispose(){super.dispose(),this.traverse(function(e){e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose()})}},fg=class extends Dt{constructor(){super(),this.isTransformControlsGizmo=!0,this.type="TransformControlsGizmo";let e=new Bi({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),t=new di({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),i=e.clone();i.opacity=.15;let r=t.clone();r.opacity=.5;let s=e.clone();s.color.setHex(16711680);let o=e.clone();o.color.setHex(65280);let a=e.clone();a.color.setHex(255);let c=e.clone();c.color.setHex(16711680),c.opacity=.5;let l=e.clone();l.color.setHex(65280),l.opacity=.5;let u=e.clone();u.color.setHex(255),u.opacity=.5;let p=e.clone();p.opacity=.25;let h=e.clone();h.color.setHex(16776960),h.opacity=.25;let f=e.clone();f.color.setHex(16776960);let d=e.clone();d.color.setHex(7895160),this.materialLib={xAxis:s,yAxis:o,zAxis:a,active:f,xAxisTransparent:c,yAxisTransparent:l,zAxisTransparent:u,activeTransparent:h};let _=new Xn(0,.04,.1,12);_.translate(0,.05,0);let g=new dn(.08,.08,.08);g.translate(0,.04,0);let x=new At;x.setAttribute("position",new We([0,0,0,1,0,0],3));let E=new Xn(.0075,.0075,.5,3);E.translate(0,.25,0);function v(H,Y){let $=new xs(H,.0075,3,64,Y*Math.PI*2);return $.rotateY(Math.PI/2),$.rotateX(Math.PI/2),$}function b(){let H=new At;return H.setAttribute("position",new We([0,0,0,1,1,1],3)),H}let A={X:[[new de(_,s),[.5,0,0],[0,0,-Math.PI/2]],[new de(_,s),[-.5,0,0],[0,0,Math.PI/2]],[new de(E,s),[0,0,0],[0,0,-Math.PI/2]]],Y:[[new de(_,o),[0,.5,0]],[new de(_,o),[0,-.5,0],[Math.PI,0,0]],[new de(E,o)]],Z:[[new de(_,a),[0,0,.5],[Math.PI/2,0,0]],[new de(_,a),[0,0,-.5],[-Math.PI/2,0,0]],[new de(E,a),null,[Math.PI/2,0,0]]],XYZ:[[new de(new Ws(.1,0),p),[0,0,0]]],XY:[[new de(new dn(.15,.15,.01),u),[.15,.15,0]]],YZ:[[new de(new dn(.15,.15,.01),c),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new de(new dn(.15,.15,.01),l),[.15,0,.15],[-Math.PI/2,0,0]]]},S={X:[[new de(new Xn(.2,0,.6,4),i),[.3,0,0],[0,0,-Math.PI/2]],[new de(new Xn(.2,0,.6,4),i),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new de(new Xn(.2,0,.6,4),i),[0,.3,0]],[new de(new Xn(.2,0,.6,4),i),[0,-.3,0],[0,0,Math.PI]]],Z:[[new de(new Xn(.2,0,.6,4),i),[0,0,.3],[Math.PI/2,0,0]],[new de(new Xn(.2,0,.6,4),i),[0,0,-.3],[-Math.PI/2,0,0]]],XYZ:[[new de(new Ws(.2,0),i)]],XY:[[new de(new dn(.2,.2,.01),i),[.15,.15,0]]],YZ:[[new de(new dn(.2,.2,.01),i),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new de(new dn(.2,.2,.01),i),[.15,0,.15],[-Math.PI/2,0,0]]]},m={START:[[new de(new Ws(.01,2),r),null,null,null,"helper"]],END:[[new de(new Ws(.01,2),r),null,null,null,"helper"]],DELTA:[[new qn(b(),r),null,null,null,"helper"]],X:[[new qn(x,r),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new qn(x,r),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new qn(x,r),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]},T={XYZE:[[new de(v(.5,1),d),null,[0,Math.PI/2,0]]],X:[[new de(v(.5,.5),s)]],Y:[[new de(v(.5,.5),o),null,[0,0,-Math.PI/2]]],Z:[[new de(v(.5,.5),a),null,[0,Math.PI/2,0]]],E:[[new de(v(.75,1),h),null,[0,Math.PI/2,0]]]},P={AXIS:[[new qn(x,r),[-1e3,0,0],null,[1e6,1,1],"helper"]]},C={XYZE:[[new de(new al(.25,10,8),i)]],X:[[new de(new xs(.5,.1,4,24),i),[0,0,0],[0,-Math.PI/2,-Math.PI/2]]],Y:[[new de(new xs(.5,.1,4,24),i),[0,0,0],[Math.PI/2,0,0]]],Z:[[new de(new xs(.5,.1,4,24),i),[0,0,0],[0,0,-Math.PI/2]]],E:[[new de(new xs(.75,.1,2,24),i)]]},D={X:[[new de(g,s),[.5,0,0],[0,0,-Math.PI/2]],[new de(E,s),[0,0,0],[0,0,-Math.PI/2]],[new de(g,s),[-.5,0,0],[0,0,Math.PI/2]]],Y:[[new de(g,o),[0,.5,0]],[new de(E,o)],[new de(g,o),[0,-.5,0],[0,0,Math.PI]]],Z:[[new de(g,a),[0,0,.5],[Math.PI/2,0,0]],[new de(E,a),[0,0,0],[Math.PI/2,0,0]],[new de(g,a),[0,0,-.5],[-Math.PI/2,0,0]]],XY:[[new de(new dn(.15,.15,.01),u),[.15,.15,0]]],YZ:[[new de(new dn(.15,.15,.01),c),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new de(new dn(.15,.15,.01),l),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new de(new dn(.1,.1,.1),p)]]},k={X:[[new de(new Xn(.2,0,.6,4),i),[.3,0,0],[0,0,-Math.PI/2]],[new de(new Xn(.2,0,.6,4),i),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new de(new Xn(.2,0,.6,4),i),[0,.3,0]],[new de(new Xn(.2,0,.6,4),i),[0,-.3,0],[0,0,Math.PI]]],Z:[[new de(new Xn(.2,0,.6,4),i),[0,0,.3],[Math.PI/2,0,0]],[new de(new Xn(.2,0,.6,4),i),[0,0,-.3],[-Math.PI/2,0,0]]],XY:[[new de(new dn(.2,.2,.01),i),[.15,.15,0]]],YZ:[[new de(new dn(.2,.2,.01),i),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new de(new dn(.2,.2,.01),i),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new de(new dn(.2,.2,.2),i),[0,0,0]]]},F={X:[[new qn(x,r),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new qn(x,r),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new qn(x,r),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]};function B(H){let Y=new Dt;for(let $ in H)for(let ee=H[$].length;ee--;){let q=H[$][ee][0].clone(),ie=H[$][ee][1],he=H[$][ee][2],me=H[$][ee][3],Pe=H[$][ee][4];q.name=$,q.tag=Pe,ie&&q.position.set(ie[0],ie[1],ie[2]),he&&q.rotation.set(he[0],he[1],he[2]),me&&q.scale.set(me[0],me[1],me[2]),q.updateMatrix();let re=q.geometry.clone();re.applyMatrix4(q.matrix),q.geometry=re,q.renderOrder=1/0,q.position.set(0,0,0),q.rotation.set(0,0,0),q.scale.set(1,1,1),Y.add(q)}return Y}this.gizmo={},this.picker={},this.helper={},this.add(this.gizmo.translate=B(A)),this.add(this.gizmo.rotate=B(T)),this.add(this.gizmo.scale=B(D)),this.add(this.picker.translate=B(S)),this.add(this.picker.rotate=B(C)),this.add(this.picker.scale=B(k)),this.add(this.helper.translate=B(m)),this.add(this.helper.rotate=B(P)),this.add(this.helper.scale=B(F)),this.picker.translate.visible=!1,this.picker.rotate.visible=!1,this.picker.scale.visible=!1}updateMatrixWorld(e){let i=(this.mode==="scale"?"local":this.space)==="local"?this.worldQuaternion:sf;this.gizmo.translate.visible=this.mode==="translate",this.gizmo.rotate.visible=this.mode==="rotate",this.gizmo.scale.visible=this.mode==="scale",this.helper.translate.visible=this.mode==="translate",this.helper.rotate.visible=this.mode==="rotate",this.helper.scale.visible=this.mode==="scale";let r=[];r=r.concat(this.picker[this.mode].children),r=r.concat(this.gizmo[this.mode].children),r=r.concat(this.helper[this.mode].children);for(let s=0;s<r.length;s++){let o=r[s];o.visible=!0,o.rotation.set(0,0,0),o.position.copy(this.worldPosition);let a;if(this.camera.isOrthographicCamera?a=(this.camera.top-this.camera.bottom)/this.camera.zoom:a=this.worldPosition.distanceTo(this.cameraPosition)*Math.min(1.9*Math.tan(Math.PI*this.camera.fov/360)/this.camera.zoom,7),o.scale.set(1,1,1).multiplyScalar(a*this.size/4),o.tag==="helper"){o.visible=!1,o.name==="AXIS"?(o.visible=!!this.axis,this.axis==="X"&&(rn.setFromEuler(tf.set(0,0,0)),o.quaternion.copy(i).multiply(rn),Math.abs(Ht.copy(Ll).applyQuaternion(i).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="Y"&&(rn.setFromEuler(tf.set(0,0,Math.PI/2)),o.quaternion.copy(i).multiply(rn),Math.abs(Ht.copy(Uo).applyQuaternion(i).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="Z"&&(rn.setFromEuler(tf.set(0,Math.PI/2,0)),o.quaternion.copy(i).multiply(rn),Math.abs(Ht.copy(Dl).applyQuaternion(i).dot(this.eye))>.9&&(o.visible=!1)),this.axis==="XYZE"&&(rn.setFromEuler(tf.set(0,Math.PI/2,0)),Ht.copy(this.rotationAxis),o.quaternion.setFromRotationMatrix(mw.lookAt(dw,Ht,Uo)),o.quaternion.multiply(rn),o.visible=this.dragging),this.axis==="E"&&(o.visible=!1)):o.name==="START"?(o.position.copy(this.worldPositionStart),o.visible=this.dragging):o.name==="END"?(o.position.copy(this.worldPosition),o.visible=this.dragging):o.name==="DELTA"?(o.position.copy(this.worldPositionStart),o.quaternion.copy(this.worldQuaternionStart),gn.set(1e-10,1e-10,1e-10).add(this.worldPositionStart).sub(this.worldPosition).multiplyScalar(-1),gn.applyQuaternion(this.worldQuaternionStart.clone().invert()),o.scale.copy(gn),o.visible=this.dragging):(o.quaternion.copy(i),this.dragging?o.position.copy(this.worldPositionStart):o.position.copy(this.worldPosition),this.axis&&(o.visible=this.axis.search(o.name)!==-1));continue}o.quaternion.copy(i),this.mode==="translate"||this.mode==="scale"?(o.name==="X"&&Math.abs(Ht.copy(Ll).applyQuaternion(i).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="Y"&&Math.abs(Ht.copy(Uo).applyQuaternion(i).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="Z"&&Math.abs(Ht.copy(Dl).applyQuaternion(i).dot(this.eye))>.99&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="XY"&&Math.abs(Ht.copy(Dl).applyQuaternion(i).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="YZ"&&Math.abs(Ht.copy(Ll).applyQuaternion(i).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1),o.name==="XZ"&&Math.abs(Ht.copy(Uo).applyQuaternion(i).dot(this.eye))<.2&&(o.scale.set(1e-10,1e-10,1e-10),o.visible=!1)):this.mode==="rotate"&&(nf.copy(i),Ht.copy(this.eye).applyQuaternion(rn.copy(i).invert()),o.name.search("E")!==-1&&o.quaternion.setFromRotationMatrix(mw.lookAt(this.eye,dw,Uo)),o.name==="X"&&(rn.setFromAxisAngle(Ll,Math.atan2(-Ht.y,Ht.z)),rn.multiplyQuaternions(nf,rn),o.quaternion.copy(rn)),o.name==="Y"&&(rn.setFromAxisAngle(Uo,Math.atan2(Ht.x,Ht.z)),rn.multiplyQuaternions(nf,rn),o.quaternion.copy(rn)),o.name==="Z"&&(rn.setFromAxisAngle(Dl,Math.atan2(Ht.y,Ht.x)),rn.multiplyQuaternions(nf,rn),o.quaternion.copy(rn))),o.visible=o.visible&&(o.name.indexOf("X")===-1||this.showX),o.visible=o.visible&&(o.name.indexOf("Y")===-1||this.showY),o.visible=o.visible&&(o.name.indexOf("Z")===-1||this.showZ),o.visible=o.visible&&(o.name.indexOf("E")===-1||this.showX&&this.showY&&this.showZ),o.visible=o.visible&&(o.name.indexOf("XY")===-1||this.showXY),o.visible=o.visible&&(o.name.indexOf("YZ")===-1||this.showYZ),o.visible=o.visible&&(o.name.indexOf("XZ")===-1||this.showXZ),o.visible=o.visible&&(o.name!=="E"||this.showE),o.visible=o.visible&&(o.name!=="XYZE"||this.showXYZE),o.material._color=o.material._color||o.material.color.clone(),o.material._opacity=o.material._opacity||o.material.opacity,o.material.color.copy(o.material._color),o.material.opacity=o.material._opacity,this.enabled&&this.axis&&(o.name===this.axis?(o.material.color.copy(this.materialLib.active.color),o.material.opacity=1):this.axis.split("").some(function(c){return o.name===c})&&(o.material.color.copy(this.materialLib.active.color),o.material.opacity=1))}super.updateMatrixWorld(e)}},dg=class extends de{constructor(){super(new To(1e5,1e5,2,2),new Bi({visible:!1,wireframe:!0,side:Ai,transparent:!0,opacity:.1,toneMapped:!1})),this.isTransformControlsPlane=!0,this.type="TransformControlsPlane"}updateMatrixWorld(e){let t=this.space;switch(this.position.copy(this.worldPosition),this.mode==="scale"&&(t="local"),rf.copy(Ll).applyQuaternion(t==="local"?this.worldQuaternion:sf),Cl.copy(Uo).applyQuaternion(t==="local"?this.worldQuaternion:sf),Pl.copy(Dl).applyQuaternion(t==="local"?this.worldQuaternion:sf),Ht.copy(Cl),this.mode){case"translate":case"scale":switch(this.axis){case"X":Ht.copy(this.eye).cross(rf),Jr.copy(rf).cross(Ht);break;case"Y":Ht.copy(this.eye).cross(Cl),Jr.copy(Cl).cross(Ht);break;case"Z":Ht.copy(this.eye).cross(Pl),Jr.copy(Pl).cross(Ht);break;case"XY":Jr.copy(Pl);break;case"YZ":Jr.copy(rf);break;case"XZ":Ht.copy(Pl),Jr.copy(Cl);break;case"XYZ":case"E":Jr.set(0,0,0);break}break;default:Jr.set(0,0,0)}Jr.length()===0?this.quaternion.copy(this.cameraQuaternion):(af.lookAt(gn.set(0,0,0),Jr,Ht),this.quaternion.setFromRotationMatrix(af)),super.updateMatrixWorld(e)}};var nF=new Float64Array(1),o_e=new Int32Array(nF.buffer);function mg(n,e){if(e===km)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Va||e===El){let t=n.getIndex();if(t===null){let s=[],o=n.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)s.push(a);n.setIndex(s),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,r=[];if(e===Va)for(let s=1;s<=i;s++)r.push(t.getX(0)),r.push(t.getX(s)),r.push(t.getX(s+1));else for(let s=0;s<i;s++)s%2===0?(r.push(t.getX(s)),r.push(t.getX(s+1)),r.push(t.getX(s+2))):(r.push(t.getX(s+2)),r.push(t.getX(s+1)),r.push(t.getX(s)));return r.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),n.setIndex(r),n.clearGroups(),n}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}function gw(n){let e=new Map,t=new Map,i=n.clone();return xw(n,i,function(r,s){e.set(s,r),t.set(r,s)}),i.traverse(function(r){if(!r.isSkinnedMesh)return;let s=r,o=e.get(r),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(c){return t.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),i}function xw(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)xw(n.children[i],e.children[i],t)}var cf=class extends In{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Mg(t)}),this.register(function(t){return new Sg(t)}),this.register(function(t){return new Tg(t)}),this.register(function(t){return new Dg(t)}),this.register(function(t){return new Og(t)}),this.register(function(t){return new Ng(t)}),this.register(function(t){return new wg(t)}),this.register(function(t){return new Ag(t)}),this.register(function(t){return new Ig(t)}),this.register(function(t){return new Rg(t)}),this.register(function(t){return new bg(t)}),this.register(function(t){return new Cg(t)}),this.register(function(t){return new Eg(t)}),this.register(function(t){return new Lg(t)}),this.register(function(t){return new Pg(t)}),this.register(function(t){return new _g(t)}),this.register(function(t){return new lf(t,xt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new lf(t,xt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Fg(t)})}load(e,t,i,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=dr.extractUrlBase(e);o=dr.resolveURL(l,this.path)}else o=dr.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){r?r(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new wi(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,o,function(u){t(u),s.manager.itemEnd(e)},a)}catch(u){a(u)}},i,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,r){let s,o={},a={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Mw){try{o[xt.KHR_BINARY_GLTF]=new Ug(e)}catch(p){r&&r(p);return}s=JSON.parse(o[xt.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new $g(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let p=this.pluginCallbacks[u](l);p.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[p.name]=p,o[p.name]=!0}if(s.extensionsUsed)for(let u=0;u<s.extensionsUsed.length;++u){let p=s.extensionsUsed[u],h=s.extensionsRequired||[];switch(p){case xt.KHR_MATERIALS_UNLIT:o[p]=new vg;break;case xt.KHR_DRACO_MESH_COMPRESSION:o[p]=new kg(s,this.dracoLoader);break;case xt.KHR_TEXTURE_TRANSFORM:o[p]=new Bg;break;case xt.KHR_MESH_QUANTIZATION:o[p]=new zg;break;default:h.indexOf(p)>=0&&a[p]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+p+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(i,r)}parseAsync(e,t){let i=this;return new Promise(function(r,s){i.parse(e,t,r,s)})}};function iF(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}function cn(n,e,t){let i=n.json.materials[e];return i.extensions&&i.extensions[t]?i.extensions[t]:null}var xt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},_g=class{constructor(e){this.parser=e,this.name=xt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,r=t.length;i<r;i++){let s=t[i];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,r=t.cache.get(i);if(r)return r;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,u=new Ie(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],fi);let p=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new bs(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Xs(u),l.distance=p;break;case"spot":l=new Ao(u),l.distance=p,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Qr(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),r=Promise.resolve(l),t.cache.add(i,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,s=i.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return i._getNodeRef(t.cache,a,c)})}},vg=class{constructor(){this.name=xt.KHR_MATERIALS_UNLIT}getMaterialType(){return Bi}extendParams(e,t,i){let r=[];e.color=new Ie(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],fi),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(i.assignTexture(e,"map",s.baseColorTexture,ft))}return Promise.all(r)}},bg=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=cn(this.parser,e,this.name);return i===null||i.emissiveStrength!==void 0&&(t.emissiveIntensity=i.emissiveStrength),Promise.resolve()}},Mg=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return cn(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){let i=cn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];if(i.clearcoatFactor!==void 0&&(t.clearcoat=i.clearcoatFactor),i.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatMap",i.clearcoatTexture)),i.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=i.clearcoatRoughnessFactor),i.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",i.clearcoatRoughnessTexture)),i.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,"clearcoatNormalMap",i.clearcoatNormalTexture)),i.clearcoatNormalTexture.scale!==void 0)){let s=i.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ne(s,s)}return Promise.all(r)}},Sg=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return cn(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){let i=cn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return t.diffuseRoughness=i.diffuseRoughnessFactor!==void 0?i.diffuseRoughnessFactor:0,i.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"diffuseRoughnessMap",i.diffuseRoughnessTexture)),Promise.all(r)}},Tg=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return cn(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){let i=cn(this.parser,e,this.name);return i===null||(t.dispersion=i.dispersion!==void 0?i.dispersion:0),Promise.resolve()}},Eg=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return cn(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){let i=cn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return i.iridescenceFactor!==void 0&&(t.iridescence=i.iridescenceFactor),i.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceMap",i.iridescenceTexture)),i.iridescenceIor!==void 0&&(t.iridescenceIOR=i.iridescenceIor),i.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=i.iridescenceThicknessMinimum),i.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=i.iridescenceThicknessMaximum),i.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"iridescenceThicknessMap",i.iridescenceThicknessTexture)),Promise.all(r)}},wg=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SHEEN}getMaterialType(e){return cn(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){let i=cn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];if(t.sheenColor=new Ie(0,0,0),t.sheenRoughness=0,t.sheen=1,i.sheenColorFactor!==void 0){let s=i.sheenColorFactor;t.sheenColor.setRGB(s[0],s[1],s[2],fi)}return i.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=i.sheenRoughnessFactor),i.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenColorMap",i.sheenColorTexture,ft)),i.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,"sheenRoughnessMap",i.sheenRoughnessTexture)),Promise.all(r)}},Ag=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return cn(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){let i=cn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return i.transmissionFactor!==void 0&&(t.transmission=i.transmissionFactor),i.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,"transmissionMap",i.transmissionTexture)),Promise.all(r)}},Ig=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_VOLUME}getMaterialType(e){return cn(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){let i=cn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];t.thickness=i.thicknessFactor!==void 0?i.thicknessFactor:0,i.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,"thicknessMap",i.thicknessTexture)),t.attenuationDistance=i.attenuationDistance||1/0;let s=i.attenuationColor||[1,1,1];return t.attenuationColor=new Ie().setRGB(s[0],s[1],s[2],fi),Promise.all(r)}},Rg=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_IOR}getMaterialType(e){return cn(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){let i=cn(this.parser,e,this.name);return i===null||(t.ior=i.ior!==void 0?i.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Cg=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return cn(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){let i=cn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];t.specularIntensity=i.specularFactor!==void 0?i.specularFactor:1,i.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularIntensityMap",i.specularTexture));let s=i.specularColorFactor||[1,1,1];return t.specularColor=new Ie().setRGB(s[0],s[1],s[2],fi),i.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,"specularColorMap",i.specularColorTexture,ft)),Promise.all(r)}},Pg=class{constructor(e){this.parser=e,this.name=xt.EXT_MATERIALS_BUMP}getMaterialType(e){return cn(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){let i=cn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return t.bumpScale=i.bumpFactor!==void 0?i.bumpFactor:1,i.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,"bumpMap",i.bumpTexture)),Promise.all(r)}},Lg=class{constructor(e){this.parser=e,this.name=xt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return cn(this.parser,e,this.name)!==null?mi:null}extendMaterialParams(e,t){let i=cn(this.parser,e,this.name);if(i===null)return Promise.resolve();let r=[];return i.anisotropyStrength!==void 0&&(t.anisotropy=i.anisotropyStrength),i.anisotropyRotation!==void 0&&(t.anisotropyRotation=i.anisotropyRotation),i.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,"anisotropyMap",i.anisotropyTexture)),Promise.all(r)}},Dg=class{constructor(e){this.parser=e,this.name=xt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,r=i.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Og=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}},Ng=class{constructor(e){this.parser=e,this.name=xt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,i=this.parser,r=i.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],c=i.textureLoader;if(a.uri){let l=i.options.manager.getHandler(a.uri);l!==null&&(c=l)}return i.loadTextureImage(e,o.source,c)}},lf=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let r=i.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let c=r.byteOffset||0,l=r.byteLength||0,u=r.count,p=r.byteStride,h=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,p,h,r.mode,r.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*p);return o.decodeGltfBuffer(new Uint8Array(f),u,p,h,r.mode,r.filter),f})})}else return null}},Fg=class{constructor(e){this.name=xt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let r=t.meshes[i.mesh];for(let l of r.primitives)if(l.mode!==ji.TRIANGLES&&l.mode!==ji.TRIANGLE_STRIP&&l.mode!==ji.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=i.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),p=u.isGroup?u.children:[u],h=l[0].count,f=[];for(let d of p){let _=new Re,g=new O,x=new Tt,E=new O(1,1,1),v=new Zc(d.geometry,d.material,h);for(let A=0;A<h;A++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,A),c.ROTATION&&x.fromBufferAttribute(c.ROTATION,A),c.SCALE&&E.fromBufferAttribute(c.SCALE,A),v.setMatrixAt(A,_.compose(g,x,E));let b=null;for(let A in c)if(A==="_COLOR_0"){let S=c[A];v.instanceColor=new fs(S.array,S.itemSize,S.normalized)}else if(A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"){if(b===null){let m=v.geometry;b=new At,b.name=m.name;for(let T in m.attributes)b.setAttribute(T,m.attributes[T]);for(let T in m.morphAttributes)b.morphAttributes[T]=m.morphAttributes[T];m.index!==null&&b.setIndex(m.index),b.morphTargetsRelative=m.morphTargetsRelative;for(let T of m.groups)b.addGroup(T.start,T.count,T.materialIndex);m.boundingBox!==null&&(b.boundingBox=m.boundingBox.clone()),m.boundingSphere!==null&&(b.boundingSphere=m.boundingSphere.clone()),b.drawRange.start=m.drawRange.start,b.drawRange.count=m.drawRange.count,b.userData=Object.assign({},m.userData),v.geometry=b}let S=c[A];b.setAttribute(A,new fs(S.array,S.itemSize,S.normalized))}Dt.prototype.copy.call(v,d),this.parser.assignFinalMaterial(v),f.push(v)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Mw="glTF",Ol=12,yw={JSON:1313821514,BIN:5130562},Ug=class{constructor(e){this.name=xt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Ol),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Mw)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-Ol,s=new DataView(e,Ol),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let c=s.getUint32(o,!0);if(o+=4,c===yw.JSON){let l=new Uint8Array(e,Ol+o,a);this.content=i.decode(l)}else if(c===yw.BIN){let l=Ol+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},kg=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=xt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let p=Vg[u]||u.toLowerCase();a[p]=o[u]}for(let u in e.attributes){let p=Vg[u]||u.toLowerCase();if(o[u]!==void 0){let h=i.accessors[e.attributes[u]],f=Xa[h.componentType];l[p]=f.name,c[p]=h.normalized===!0}}return t.getDependency("bufferView",s).then(function(u){return new Promise(function(p,h){r.decodeDracoFile(u,function(f){for(let d in f.attributes){let _=f.attributes[d],g=c[d];g!==void 0&&(_.normalized=g)}p(f)},a,l,fi,h)})})}},Bg=class{constructor(){this.name=xt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let i=Math.cos(e.rotation),r=Math.sin(e.rotation);e.matrix.set(e.repeat.x*i,e.repeat.y*r,e.offset.x,-e.repeat.x*r,e.repeat.y*i,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},zg=class{constructor(){this.name=xt.KHR_MESH_QUANTIZATION}},uf=class extends Hr{constructor(e,t,i,r){super(e,t,i,r)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=i[s+o];return t}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=r-t,p=(i-t)/u,h=p*p,f=h*p,d=e*l,_=d-l,g=-2*f+3*h,x=f-h,E=1-g,v=x-h+p;for(let b=0;b!==a;b++){let A=o[_+b+a],S=o[_+b+c]*u,m=o[d+b+a],T=o[d+b]*u;s[b]=E*A+v*S+g*m+x*T}return s}},rF=new Tt,Gg=class extends uf{interpolate_(e,t,i,r){let s=super.interpolate_(e,t,i,r);return rF.fromArray(s).normalize().toArray(s),s}},ji={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Xa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},_w={9728:Xt,9729:On,9984:za,9985:oh,9986:yl,9987:Xr},vw={33071:hi,33648:Ta,10497:lr},gg={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Vg={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Qs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},sF={CUBICSPLINE:void 0,LINEAR:_o,STEP:yo},xg={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function oF(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new ys({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Wr})),n.DefaultMaterial}function ko(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function Qr(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function aF(n,e,t){let i=!1,r=!1,s=!1;for(let l=0,u=e.length;l<u;l++){let p=e[l];if(p.POSITION!==void 0&&(i=!0),p.NORMAL!==void 0&&(r=!0),p.COLOR_0!==void 0&&(s=!0),i&&r&&s)break}if(!i&&!r&&!s)return Promise.resolve(n);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let p=e[l];if(i){let h=p.POSITION!==void 0?t.getDependency("accessor",p.POSITION):n.attributes.position;o.push(h)}if(r){let h=p.NORMAL!==void 0?t.getDependency("accessor",p.NORMAL):n.attributes.normal;a.push(h)}if(s){let h=p.COLOR_0!==void 0?t.getDependency("accessor",p.COLOR_0):n.attributes.color;c.push(h)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],p=l[1],h=l[2];return i&&(n.morphAttributes.position=u),r&&(n.morphAttributes.normal=p),s&&(n.morphAttributes.color=h),n.morphTargetsRelative=!0,n})}function cF(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,r=t.length;i<r;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function lF(n){let e,t=n.extensions&&n.extensions[xt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+yg(t.attributes):e=n.indices+":"+yg(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,r=n.targets.length;i<r;i++)e+=":"+yg(n.targets[i]);return e}function yg(n){let e="",t=Object.keys(n).sort();for(let i=0,r=t.length;i<r;i++)e+=t[i]+":"+n[t[i]]+";";return e}function Hg(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function uF(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var pF=new Re,$g=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new iF,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let i=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);r=i&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&r<17||s&&o<98?(this.textureLoader=new wo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new fl(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new wi(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:i,userData:{}};return ko(s,a,r),Qr(a,r),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(i[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let r=i.clone(),s=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())s(u,a.children[l])};return s(i,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let r=e(t[i]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&i.push(s)}return i}getDependency(e,t){let i=e+":"+t,r=this.cache.get(i);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(i,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return i.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[xt.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){i.load(dr.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let r=t.byteLength||0,s=t.byteOffset||0;return i.slice(s,s+r)})}loadAccessor(e){let t=this,i=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=gg[r.type],a=Xa[r.componentType],c=r.normalized===!0,l=new a(r.count*o);return Promise.resolve(new Vt(l,o,c))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],c=gg[r.type],l=Xa[r.componentType],u=l.BYTES_PER_ELEMENT,p=u*c,h=r.byteOffset||0,f=r.bufferView!==void 0?i.bufferViews[r.bufferView].byteStride:void 0,d=r.normalized===!0,_,g;if(f&&f!==p){let x=Math.floor(h/f),E="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+x+":"+r.count,v=t.cache.get(E);v||(_=new l(a,x*f,r.count*f/u),v=new Pa(_,f/u),t.cache.add(E,v)),g=new La(v,c,h%f/u,d)}else a===null?_=new l(r.count*c):_=new l(a,h,r.count*c),g=new Vt(_,c,d);if(r.sparse!==void 0){let x=gg.SCALAR,E=Xa[r.sparse.indices.componentType],v=r.sparse.indices.byteOffset||0,b=r.sparse.values.byteOffset||0,A=new E(o[1],v,r.sparse.count*x),S=new l(o[2],b,r.sparse.count*c);a!==null&&(g=new Vt(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let m=0,T=A.length;m<T;m++){let P=A[m];if(g.setX(P,S[m*c]),c>=2&&g.setY(P,S[m*c+1]),c>=3&&g.setZ(P,S[m*c+2]),c>=4&&g.setW(P,S[m*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=d}return g})}loadTexture(e){let t=this.json,i=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let c=i.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,i){let r=this,s=this.json,o=s.textures[e],a=s.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let h=(s.samplers||{})[o.sampler]||{};return u.magFilter=_w[h.magFilter]||On,u.minFilter=_w[h.minFilter]||Xr,u.wrapS=vw[h.wrapS]||lr,u.wrapT=vw[h.wrapT]||lr,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Xt&&u.minFilter!==On,r.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=r.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)u=i.getDependency("bufferView",o.bufferView).then(function(h){return new Promise(function(f,d){t.parse(h,f,d)})});else{if(o.bufferView!==void 0)c=i.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let _=f;t.isImageBitmapLoader===!0&&(_=function(g){let x=new An(g);x.needsUpdate=!0,f(x)}),t.load(dr.resolveURL(h,s.path),_,void 0,d)})})}let p=u.then(function(h){return l===!0&&a.revokeObjectURL(c),Qr(h,o),h.userData.mimeType=o.mimeType||uF(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=p,p}assignTexture(e,t,i,r){let s=this;return this.getDependency("texture",i.index).then(function(o){if(!o)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(o=o.clone(),o.channel=i.texCoord),s.extensions[xt.KHR_TEXTURE_TRANSFORM]){let a=i.extensions!==void 0?i.extensions[xt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=s.associations.get(o);o=s.extensions[xt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,i=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new pr,Nn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(a,c)),i=c}else if(e.isLine){let a="LineBasicMaterial:"+i.uuid,c=this.cache.get(a);c||(c=new di,Nn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(a,c)),i=c}if(r||s||o){let a="ClonedMaterial:"+i.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=i.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return ys}loadMaterial(e){let t=this,i=this.json,r=this.extensions,s=i.materials[e],o,a={},c=s.extensions||{},l=[];if(c[xt.KHR_MATERIALS_UNLIT]){let p=r[xt.KHR_MATERIALS_UNLIT];o=p.getMaterialType(),l.push(p.extendParams(a,s,t))}else{let p=s.pbrMetallicRoughness||{};if(a.color=new Ie(1,1,1),a.opacity=1,Array.isArray(p.baseColorFactor)){let h=p.baseColorFactor;a.color.setRGB(h[0],h[1],h[2],fi),a.opacity=h[3]}p.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",p.baseColorTexture,ft)),a.metalness=p.metallicFactor!==void 0?p.metallicFactor:1,a.roughness=p.roughnessFactor!==void 0?p.roughnessFactor:1,p.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",p.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",p.metallicRoughnessTexture))),o=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Ai);let u=s.alphaMode||xg.OPAQUE;if(u===xg.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===xg.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==Bi&&(l.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new Ne(1,1),s.normalTexture.scale!==void 0)){let p=s.normalTexture.scale;a.normalScale.set(p,p)}if(s.occlusionTexture!==void 0&&o!==Bi&&(l.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==Bi){let p=s.emissiveFactor;a.emissive=new Ie().setRGB(p[0],p[1],p[2],fi)}return s.emissiveTexture!==void 0&&o!==Bi&&l.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,ft)),Promise.all(l).then(function(){let p=new o(a);return s.name&&(p.name=s.name),Qr(p,s),t.associations.set(p,{materials:e}),s.extensions&&ko(r,p,s),p})}createUniqueName(e){let t=Pt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let i=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,i),t+"_"+i}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,i=this.extensions,r=this.primitiveCache;function s(a){return i[xt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return bw(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=lF(l),p=r[u];if(p)o.push(p.promise);else{let h;l.extensions&&l.extensions[xt.KHR_DRACO_MESH_COMPRESSION]?h=s(l):h=bw(new At,l,t),l.mode===ji.TRIANGLE_STRIP?h=h.then(f=>mg(f,El)):l.mode===ji.TRIANGLE_FAN&&(h=h.then(f=>mg(f,Va))),r[u]={primitive:l,promise:h},o.push(h)}}return Promise.all(o)}loadMesh(e){let t=this,i=this.json,r=this.extensions,s=i.meshes[e],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?oF(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],p=[];for(let f=0,d=u.length;f<d;f++){let _=u[f],g=o[f],x,E=l[f];if(g.mode===ji.TRIANGLES||g.mode===ji.TRIANGLE_STRIP||g.mode===ji.TRIANGLE_FAN||g.mode===void 0){let v=s.isSkinnedMesh===!0,b=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");v&&b===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),x=v&&b?new bo(_,E):new de(_,E),x.isSkinnedMesh===!0&&x.normalizeSkinWeights()}else if(g.mode===ji.LINES)x=new ds(_,E);else if(g.mode===ji.LINE_STRIP)x=new qn(_,E);else if(g.mode===ji.LINE_LOOP)x=new Jc(_,E);else if(g.mode===ji.POINTS)x=new ms(_,E);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(x.geometry.morphAttributes).length>0&&cF(x,s),x.name=t.createUniqueName(s.name||"mesh_"+e),Qr(x,s),g.extensions&&ko(r,x,g),t.assignFinalMaterial(x),p.push(x)}for(let f=0,d=p.length;f<d;f++)t.associations.set(p[f],{meshes:e,primitives:f});if(p.length===1)return s.extensions&&ko(r,p[0],s),p[0];let h=new Wn;s.extensions&&ko(r,h,s),t.associations.set(h,{meshes:e});for(let f=0,d=p.length;f<d;f++)h.add(p[f]);return h})}loadCamera(e){let t,i=this.json.cameras[e],r=i[i.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new _n(mn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):i.type==="orthographic"&&(t=new Io(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),Qr(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let r=0,s=t.joints.length;r<s;r++)i.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(r){let s=r.pop(),o=r,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let p=o[l];if(p){a.push(p);let h=new Re;s!==null&&h.fromArray(s.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Mo(a,c)})}loadAnimation(e){let t=this.json,i=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let p=0,h=r.channels.length;p<h;p++){let f=r.channels[p],d=r.samplers[f.sampler],_=f.target,g=_.node,x=r.parameters!==void 0?r.parameters[d.input]:d.input,E=r.parameters!==void 0?r.parameters[d.output]:d.output;_.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",x)),c.push(this.getDependency("accessor",E)),l.push(d),u.push(_))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(p){let h=p[0],f=p[1],d=p[2],_=p[3],g=p[4],x=[];for(let v=0,b=h.length;v<b;v++){let A=h[v],S=f[v],m=d[v],T=_[v],P=g[v];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let C=i._createAnimationTracks(A,S,m,T,P);if(C)for(let D=0;D<C.length;D++)x.push(C[D])}let E=new Eo(s,void 0,x);return Qr(E,r),E})}createNodeMesh(e){let t=this.json,i=this,r=t.nodes[e];return r.mesh===void 0?null:i.getDependency("mesh",r.mesh).then(function(s){let o=i._getNodeRef(i.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=r.weights.length;c<l;c++)a.morphTargetInfluences[c]=r.weights[c]}),o})}loadNode(e){let t=this.json,i=this,r=t.nodes[e],s=i._loadNodeShallow(e),o=[],a=r.children||[];for(let l=0,u=a.length;l<u;l++)o.push(i.getDependency("node",a[l]));let c=r.skin===void 0?Promise.resolve(null):i.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){let u=l[0],p=l[1],h=l[2];h!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(h,pF)});for(let f=0,d=p.length;f<d;f++)u.add(p[f]);if(u.userData.pivot!==void 0&&p.length>0){let f=u.userData.pivot,d=p[0];u.pivot=new O().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],d.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,i=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],c=r._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(l){return r._getNodeRef(r.cameraCache,s.camera,l)})),r._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(s.isBone===!0?u=new hs:l.length>1?u=new Wn:l.length===1?u=l[0]:u=new Dt,u!==l[0])for(let p=0,h=l.length;p<h;p++)u.add(l[p]);if(s.name&&(u.userData.name=s.name,u.name=o),Qr(u,s),s.extensions&&ko(i,u,s),s.matrix!==void 0){let p=new Re;p.fromArray(s.matrix),u.applyMatrix4(p)}else s.translation!==void 0&&u.position.fromArray(s.translation),s.rotation!==void 0&&u.quaternion.fromArray(s.rotation),s.scale!==void 0&&u.scale.fromArray(s.scale);if(!r.associations.has(u))r.associations.set(u,{});else if(s.mesh!==void 0&&r.meshCache.refs[s.mesh]>1){let p=r.associations.get(u);r.associations.set(u,{...p})}return r.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],r=this,s=new Wn;i.name&&(s.name=r.createUniqueName(i.name)),Qr(s,i),i.extensions&&ko(t,s,i);let o=i.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(r.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,p=c.length;u<p;u++){let h=c[u];h.parent!==null?s.add(gw(h)):s.add(h)}let l=u=>{let p=new Map;for(let[h,f]of r.associations)(h instanceof Nn||h instanceof An)&&p.set(h,f);return u.traverse(h=>{let f=r.associations.get(h);f!=null&&p.set(h,f)}),p};return r.associations=l(s),s})}_createAnimationTracks(e,t,i,r,s){let o=[],a=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}Qs[s.path]===Qs.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(a);let u;switch(Qs[s.path]){case Qs.weights:u=hr;break;case Qs.rotation:u=fr;break;case Qs.translation:case Qs.scale:u=$r;break;default:i.itemSize===1?u=hr:u=$r;break}let p=r.interpolation!==void 0?sF[r.interpolation]:_o,h=this._getArrayFromAccessor(i);for(let f=0,d=c.length;f<d;f++){let _=new u(c[f]+"."+Qs[s.path],t.array,h,p);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=Hg(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*i;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let r=this instanceof fr?Gg:uf;return new r(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function hF(n,e,t){let i=e.attributes,r=new ri;if(i.POSITION!==void 0){let a=t.json.accessors[i.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(r.set(new O(c[0],c[1],c[2]),new O(l[0],l[1],l[2])),a.normalized){let u=Hg(Xa[a.componentType]);r.min.multiplyScalar(u),r.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new O,c=new O;for(let l=0,u=s.length;l<u;l++){let p=s[l];if(p.POSITION!==void 0){let h=t.json.accessors[p.POSITION],f=h.min,d=h.max;if(f!==void 0&&d!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(d[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(d[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(d[2]))),h.normalized){let _=Hg(Xa[h.componentType]);c.multiplyScalar(_)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}n.boundingBox=r;let o=new Ti;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,n.boundingSphere=o}function bw(n,e,t){let i=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(c){n.setAttribute(a,c)})}for(let o in i){let a=Vg[o]||o.toLowerCase();a in n.attributes||r.push(s(i[o],a))}if(e.indices!==void 0&&!n.index){let o=t.getDependency("accessor",e.indices).then(function(a){n.setIndex(a)});r.push(o)}return et.workingColorSpace!==fi&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${et.workingColorSpace}" not supported.`),Qr(n,e),hF(n,e,t),Promise.all(r).then(function(){return e.targets!==void 0?aF(n,e.targets,t):n})}var fF=/^[og]\s*(.+)?/,dF=/^mtllib /,mF=/^usemtl /,gF=/^usemap /,pf=/\s+/,Sw=new O,Wg=new O,Tw=new O,Ew=new O,Ki=new O,hf=new Ie;function xF(){let n={objects:[],object:{},vertices:[],normals:[],colors:[],uvs:[],materials:{},materialLibraries:[],startObject:function(e,t){if(this.object&&this.object.fromDeclaration===!1){this.object.name=e,this.object.fromDeclaration=t!==!1;return}let i=this.object&&typeof this.object.currentMaterial=="function"?this.object.currentMaterial():void 0;if(this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0),this.object={name:e||"",fromDeclaration:t!==!1,geometry:{vertices:[],normals:[],colors:[],uvs:[],hasUVIndices:!1},materials:[],smooth:!0,startMaterial:function(r,s){let o=this._finalize(!1);o&&(o.inherited||o.groupCount<=0)&&this.materials.splice(o.index,1);let a={index:this.materials.length,name:r||"",mtllib:Array.isArray(s)&&s.length>0?s[s.length-1]:"",smooth:o!==void 0?o.smooth:this.smooth,groupStart:o!==void 0?o.groupEnd:0,groupEnd:-1,groupCount:-1,inherited:!1,clone:function(c){let l={index:typeof c=="number"?c:this.index,name:this.name,mtllib:this.mtllib,smooth:this.smooth,groupStart:0,groupEnd:-1,groupCount:-1,inherited:!1};return l.clone=this.clone.bind(l),l}};return this.materials.push(a),a},currentMaterial:function(){if(this.materials.length>0)return this.materials[this.materials.length-1]},_finalize:function(r){let s=this.currentMaterial();if(s&&s.groupEnd===-1&&(s.groupEnd=this.geometry.vertices.length/3,s.groupCount=s.groupEnd-s.groupStart,s.inherited=!1),r&&this.materials.length>1)for(let o=this.materials.length-1;o>=0;o--)this.materials[o].groupCount<=0&&this.materials.splice(o,1);return r&&this.materials.length===0&&this.materials.push({name:"",smooth:this.smooth}),s}},i&&i.name&&typeof i.clone=="function"){let r=i.clone(0);r.inherited=!0,this.object.materials.push(r)}this.objects.push(this.object)},finalize:function(){this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0)},parseVertexIndex:function(e,t){let i=parseInt(e,10);return(i>=0?i-1:i+t/3)*3},parseNormalIndex:function(e,t){let i=parseInt(e,10);return(i>=0?i-1:i+t/3)*3},parseUVIndex:function(e,t){let i=parseInt(e,10);return(i>=0?i-1:i+t/2)*2},addVertex:function(e,t,i){let r=this.vertices,s=this.object.geometry.vertices;s.push(r[e+0],r[e+1],r[e+2]),s.push(r[t+0],r[t+1],r[t+2]),s.push(r[i+0],r[i+1],r[i+2])},addVertexPoint:function(e){let t=this.vertices;this.object.geometry.vertices.push(t[e+0],t[e+1],t[e+2])},addVertexLine:function(e){let t=this.vertices;this.object.geometry.vertices.push(t[e+0],t[e+1],t[e+2])},addNormal:function(e,t,i){let r=this.normals,s=this.object.geometry.normals;s.push(r[e+0],r[e+1],r[e+2]),s.push(r[t+0],r[t+1],r[t+2]),s.push(r[i+0],r[i+1],r[i+2])},addFaceNormal:function(e,t,i){let r=this.vertices,s=this.object.geometry.normals;Sw.fromArray(r,e),Wg.fromArray(r,t),Tw.fromArray(r,i),Ki.subVectors(Tw,Wg),Ew.subVectors(Sw,Wg),Ki.cross(Ew),Ki.normalize(),s.push(Ki.x,Ki.y,Ki.z),s.push(Ki.x,Ki.y,Ki.z),s.push(Ki.x,Ki.y,Ki.z)},addColor:function(e,t,i){let r=this.colors,s=this.object.geometry.colors;r[e]!==void 0&&s.push(r[e+0],r[e+1],r[e+2]),r[t]!==void 0&&s.push(r[t+0],r[t+1],r[t+2]),r[i]!==void 0&&s.push(r[i+0],r[i+1],r[i+2])},addUV:function(e,t,i){let r=this.uvs,s=this.object.geometry.uvs;s.push(r[e+0],r[e+1]),s.push(r[t+0],r[t+1]),s.push(r[i+0],r[i+1])},addDefaultUV:function(){let e=this.object.geometry.uvs;e.push(0,0),e.push(0,0),e.push(0,0)},addUVLine:function(e){let t=this.uvs;this.object.geometry.uvs.push(t[e+0],t[e+1])},addFace:function(e,t,i,r,s,o,a,c,l){let u=this.vertices.length,p=this.parseVertexIndex(e,u),h=this.parseVertexIndex(t,u),f=this.parseVertexIndex(i,u);if(this.addVertex(p,h,f),this.addColor(p,h,f),a!==void 0&&a!==""){let d=this.normals.length;p=this.parseNormalIndex(a,d),h=this.parseNormalIndex(c,d),f=this.parseNormalIndex(l,d),this.addNormal(p,h,f)}else this.addFaceNormal(p,h,f);if(r!==void 0&&r!==""){let d=this.uvs.length;p=this.parseUVIndex(r,d),h=this.parseUVIndex(s,d),f=this.parseUVIndex(o,d),this.addUV(p,h,f),this.object.geometry.hasUVIndices=!0}else this.addDefaultUV()},addPointGeometry:function(e){this.object.geometry.type="Points";let t=this.vertices.length;for(let i=0,r=e.length;i<r;i++){let s=this.parseVertexIndex(e[i],t);this.addVertexPoint(s),this.addColor(s)}},addLineGeometry:function(e,t){this.object.geometry.type="Line";let i=this.vertices.length,r=this.uvs.length;for(let s=0,o=e.length-1;s<o;s++)this.addVertexLine(this.parseVertexIndex(e[s],i)),this.addVertexLine(this.parseVertexIndex(e[s+1],i));for(let s=0,o=t.length-1;s<o;s++)this.addUVLine(this.parseUVIndex(t[s],r)),this.addUVLine(this.parseUVIndex(t[s+1],r))}};return n.startObject("",!1),n}var ff=class extends In{constructor(e){super(e),this.materials=null}load(e,t,i,r){let s=this,o=new wi(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(s.parse(a))}catch(c){r?r(c):console.error(c),s.manager.itemError(e)}},i,r)}setMaterials(e){return this.materials=e,this}parse(e){let t=new xF;e.indexOf(`\r
`)!==-1&&(e=e.replace(/\r\n/g,`
`)),e.indexOf(`\\
`)!==-1&&(e=e.replace(/\\\n/g,""));let i=e.split(`
`),r=[];for(let a=0,c=i.length;a<c;a++){let l=i[a].trimStart();if(l.length===0)continue;let u=l.charAt(0);if(u!=="#")if(u==="v"){let p=l.split(pf);switch(p[0]){case"v":t.vertices.push(parseFloat(p[1]),parseFloat(p[2]),parseFloat(p[3])),p.length>=7?(hf.setRGB(parseFloat(p[4]),parseFloat(p[5]),parseFloat(p[6]),ft),t.colors.push(hf.r,hf.g,hf.b)):t.colors.push(void 0,void 0,void 0);break;case"vn":t.normals.push(parseFloat(p[1]),parseFloat(p[2]),parseFloat(p[3]));break;case"vt":t.uvs.push(parseFloat(p[1]),parseFloat(p[2]));break}}else if(u==="f"){let h=l.slice(1).trim().split(pf),f=[];for(let _=0,g=h.length;_<g;_++){let x=h[_];if(x.length>0){let E=x.split("/");f.push(E)}}let d=f[0];for(let _=1,g=f.length-1;_<g;_++){let x=f[_],E=f[_+1];t.addFace(d[0],x[0],E[0],d[1],x[1],E[1],d[2],x[2],E[2])}}else if(u==="l"){let p=l.substring(1).trim().split(pf),h=[],f=[];if(l.indexOf("/")===-1)h=p;else for(let d=0,_=p.length;d<_;d++){let g=p[d].split("/");g[0]!==""&&h.push(g[0]),g[1]!==""&&f.push(g[1])}t.addLineGeometry(h,f)}else if(u==="p"){let h=l.slice(1).trim().split(pf);t.addPointGeometry(h)}else if((r=fF.exec(l))!==null){let p=(" "+r[0].slice(1).trim()).slice(1);t.startObject(p)}else if(mF.test(l))t.object.startMaterial(l.substring(7).trim(),t.materialLibraries);else if(dF.test(l))t.materialLibraries.push(l.substring(7).trim());else if(gF.test(l))console.warn('THREE.OBJLoader: Rendering identifier "usemap" not supported. Textures must be defined in MTL files.');else if(u==="s"){if(r=l.split(" "),r.length>1){let h=r[1].trim().toLowerCase();t.object.smooth=h!=="0"&&h!=="off"}else t.object.smooth=!0;let p=t.object.currentMaterial();p&&(p.smooth=t.object.smooth)}else{if(l==="\0")continue;console.warn('THREE.OBJLoader: Unexpected line: "'+l+'"')}}t.finalize();let s=new Wn;if(s.materialLibraries=[].concat(t.materialLibraries),!(t.objects.length===1&&t.objects[0].geometry.vertices.length===0)===!0)for(let a=0,c=t.objects.length;a<c;a++){let l=t.objects[a],u=l.geometry,p=l.materials,h=u.type==="Line",f=u.type==="Points",d=!1;if(u.vertices.length===0)continue;let _=new At;_.setAttribute("position",new We(u.vertices,3)),u.normals.length>0&&_.setAttribute("normal",new We(u.normals,3)),u.colors.length>0&&(d=!0,_.setAttribute("color",new We(u.colors,3))),u.hasUVIndices===!0&&_.setAttribute("uv",new We(u.uvs,2));let g=[];for(let E=0,v=p.length;E<v;E++){let b=p[E],A=b.name+"_"+b.smooth+"_"+d,S=t.materials[A];if(this.materials!==null){if(S=this.materials.create(b.name),h&&S&&!(S instanceof di)){let m=new di;Nn.prototype.copy.call(m,S),m.color.copy(S.color),S=m}else if(f&&S&&!(S instanceof pr)){let m=new pr({size:10,sizeAttenuation:!1});Nn.prototype.copy.call(m,S),m.color.copy(S.color),m.map=S.map,S=m}}S===void 0&&(h?S=new di:f?S=new pr({size:1,sizeAttenuation:!1}):S=new Vr,S.name=b.name,S.flatShading=!b.smooth,S.vertexColors=d,t.materials[A]=S),g.push(S)}let x;if(g.length>1){for(let E=0,v=p.length;E<v;E++){let b=p[E];_.addGroup(b.groupStart,b.groupCount,E)}h?x=new ds(_,g):f?x=new ms(_,g):x=new de(_,g)}else h?x=new ds(_,g[0]):f?x=new ms(_,g[0]):x=new de(_,g[0]);x.name=l.name,s.add(x)}else if(t.vertices.length>0){let a=new pr({size:1,sizeAttenuation:!1}),c=new At;c.setAttribute("position",new We(t.vertices,3)),t.colors.length>0&&t.colors[0]!==void 0&&(c.setAttribute("color",new We(t.colors,3)),a.vertexColors=!0);let l=new ms(c,a);s.add(l)}return s}};var df=class extends In{constructor(e){super(e)}load(e,t,i,r){let s=this,o=new wi(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(s.parse(a))}catch(c){r?r(c):console.error(c),s.manager.itemError(e)}},i,r)}parse(e){function t(l){let u=new DataView(l),p=32/8*3+32/8*3*3+16/8,h=u.getUint32(80,!0);if(80+32/8+h*p===u.byteLength)return!0;let d=[115,111,108,105,100];for(let _=0;_<5;_++)if(i(d,u,_))return!1;return!0}function i(l,u,p){for(let h=0,f=l.length;h<f;h++)if(l[h]!==u.getUint8(p+h))return!1;return!0}function r(l){let u=new DataView(l),p=u.getUint32(80,!0),h,f,d,_=!1,g,x,E,v,b;for(let D=0;D<=70;D++)u.getUint32(D,!1)==1129270351&&u.getUint8(D+4)==82&&u.getUint8(D+5)==61&&(_=!0,g=new Float32Array(p*3*3),x=u.getUint8(D+6)/255,E=u.getUint8(D+7)/255,v=u.getUint8(D+8)/255,b=u.getUint8(D+9)/255);let A=84,S=50,m=new At,T=new Float32Array(p*3*3),P=new Float32Array(p*3*3),C=new Ie;for(let D=0;D<p;D++){let k=A+D*S,F=u.getFloat32(k,!0),B=u.getFloat32(k+4,!0),H=u.getFloat32(k+8,!0);if(_){let Y=u.getUint16(k+48,!0);(Y&32768)===0?(h=(Y&31)/31,f=(Y>>5&31)/31,d=(Y>>10&31)/31):(h=x,f=E,d=v)}for(let Y=1;Y<=3;Y++){let $=k+Y*12,ee=D*3*3+(Y-1)*3;T[ee]=u.getFloat32($,!0),T[ee+1]=u.getFloat32($+4,!0),T[ee+2]=u.getFloat32($+8,!0),P[ee]=F,P[ee+1]=B,P[ee+2]=H,_&&(C.setRGB(h,f,d,ft),g[ee]=C.r,g[ee+1]=C.g,g[ee+2]=C.b)}}return m.setAttribute("position",new Vt(T,3)),m.setAttribute("normal",new Vt(P,3)),_&&(m.setAttribute("color",new Vt(g,3)),m.hasColors=!0,m.alpha=b),m}function s(l){let u=new At,p=/solid([\s\S]*?)endsolid/g,h=/facet([\s\S]*?)endfacet/g,f=/solid\s(.+)/,d=0,_=/[\s]+([+-]?(?:\d*)(?:\.\d*)?(?:[eE][+-]?\d+)?)/.source,g=new RegExp("vertex"+_+_+_,"g"),x=new RegExp("normal"+_+_+_,"g"),E=[],v=[],b=[],A=new O,S,m=0,T=0,P=0;for(;(S=p.exec(l))!==null;){T=P;let C=S[0],D=(S=f.exec(C))!==null?S[1]:"";for(b.push(D);(S=h.exec(C))!==null;){let B=0,H=0,Y=S[0];for(;(S=x.exec(Y))!==null;)A.x=parseFloat(S[1]),A.y=parseFloat(S[2]),A.z=parseFloat(S[3]),H++;for(;(S=g.exec(Y))!==null;)E.push(parseFloat(S[1]),parseFloat(S[2]),parseFloat(S[3])),v.push(A.x,A.y,A.z),B++,P++;H!==1&&console.error("THREE.STLLoader: Something isn't right with the normal of face number "+d),B!==3&&console.error("THREE.STLLoader: Something isn't right with the vertices of face number "+d),d++}let k=T,F=P-T;u.userData.groupNames=b,u.addGroup(k,F,m),m++}return u.setAttribute("position",new We(E,3)),u.setAttribute("normal",new We(v,3)),u}function o(l){return typeof l!="string"?new TextDecoder().decode(l):l}function a(l){if(typeof l=="string"){let u=new Uint8Array(l.length);for(let p=0;p<l.length;p++)u[p]=l.charCodeAt(p)&255;return u.buffer||u}else return l}let c=a(e);return t(c)?r(c):s(o(e))}};var Ci=new Ie,mf=class extends In{constructor(e){super(e),this.propertyNameMapping={},this.customPropertyMapping={}}load(e,t,i,r){let s=this,o=new wi(this.manager);o.setPriority(this.priority),o.setCache(this.cache),o.setPath(this.path),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setWithCredentials(this.withCredentials),o.load(e,function(a){try{t(s.parse(a))}catch(c){r?r(c):console.error(c),s.manager.itemError(e)}},i,r)}setPropertyNameMapping(e){this.propertyNameMapping=e}setCustomPropertyNameMapping(e){this.customPropertyMapping=e}parse(e){function t(v,b=0){let A=/^ply([\s\S]*)end_header(\r\n|\r|\n)/,S="",m=A.exec(v);m!==null&&(S=m[1]);let T={comments:[],elements:[],headerLength:b,objInfo:""},P=S.split(/\r\n|\r|\n/),C;function D(k,F){let B={type:k[0]};return B.type==="list"?(B.name=k[3],B.countType=k[1],B.itemType=k[2]):B.name=k[1],B.name in F&&(B.name=F[B.name]),B}for(let k=0;k<P.length;k++){let F=P[k];if(F=F.trim(),F==="")continue;let B=F.split(/\s+/),H=B.shift();switch(F=B.join(" "),H){case"format":T.format=B[0],T.version=B[1];break;case"comment":T.comments.push(F);break;case"element":C!==void 0&&T.elements.push(C),C={},C.name=B[0],C.count=parseInt(B[1]),C.properties=[];break;case"property":C.properties.push(D(B,E.propertyNameMapping));break;case"obj_info":T.objInfo=F;break;default:console.log("unhandled",H,B)}}return C!==void 0&&T.elements.push(C),T}function i(v,b){switch(b){case"char":case"uchar":case"short":case"ushort":case"int":case"uint":case"int8":case"uint8":case"int16":case"uint16":case"int32":case"uint32":return parseInt(v);case"float":case"double":case"float32":case"float64":return parseFloat(v)}}function r(v,b){let A={};for(let S=0;S<v.length;S++){if(b.empty())return null;if(v[S].type==="list"){let m=[],T=i(b.next(),v[S].countType);for(let P=0;P<T;P++){if(b.empty())return null;m.push(i(b.next(),v[S].itemType))}A[v[S].name]=m}else A[v[S].name]=i(b.next(),v[S].type)}return A}function s(){let v={indices:[],vertices:[],normals:[],uvs:[],faceVertexUvs:[],colors:[],faceVertexColors:[],descriptors:{}};for(let b of Object.keys(E.customPropertyMapping))v[b]=[];return v}function o(v){switch(v){case"int8":case"char":return Xc;case"uint8":case"uchar":return jc;case"int16":case"short":return Kc;case"uint16":case"ushort":return Br;case"int32":case"int":return Yc;case"uint32":case"uint":return Hs;case"float32":case"float":return We;case"float64":case"double":return qg}}function a(v){switch(v){case"uchar":case"uint8":return 1/255;case"ushort":case"uint16":return 1/65535;case"float":case"float32":case"double":case"float64":return 1;default:return 1/255}}function c(v){return v==="float"||v==="float32"||v==="double"||v==="float64"}function l(v){function b(ee){for(let q of ee){let ie=v.find(he=>he.name===q);if(ie)return ie}return null}let A=b(["x","px","posx"]),S=b(["y","py","posy"]),m=b(["z","pz","posz"]),T=b(["nx","normalx"]),P=b(["ny","normaly"]),C=b(["nz","normalz"]),D=b(["s","u","texture_u","tx"]),k=b(["t","v","texture_v","ty"]),F=b(["red","diffuse_red","r","diffuse_r"]),B=b(["green","diffuse_green","g","diffuse_g"]),H=b(["blue","diffuse_blue","b","diffuse_b"]),Y=b(["texcoord"]),$={};for(let ee of Object.keys(E.customPropertyMapping)){let ie=E.customPropertyMapping[ee].map(Pe=>v.find(re=>re.name===Pe)),he=ie.filter(Pe=>Pe).map(Pe=>Pe.type),me=he.length>0&&he.every(Pe=>Pe===he[0]);$[ee]={type:me?he[0]:"float32",usage:ie.every(Pe=>Pe!==void 0)}}return{position:{names:[A?A.name:"x",S?S.name:"y",m?m.name:"z"],type:A?A.type:"float32",usage:!!(A&&S&&m)},normal:{names:[T?T.name:"nx",P?P.name:"ny",C?C.name:"nz"],type:T?T.type:"float32",usage:!!(T&&P&&C)},uv:{names:[D?D.name:"s",k?k.name:"t"],type:D?D.type:"float32",usage:!!(D&&k)},texcoord:{type:Y?Y.itemType:"float32",usage:!!Y},color:{names:[F?F.name:"red",B?B.name:"green",H?H.name:"blue"],type:F?F.type:"uchar",usage:!!(F&&B&&H)},custom:$}}function u(v,b){let A=s(),S=/end_header\s+(\S[\s\S]*\S|\S)\s*$/,m,T;(T=S.exec(v))!==null?m=T[1].split(/\s+/):m=[];let P=new Xg(m);e:for(let C=0;C<b.elements.length;C++){let D=b.elements[C],k=l(D.properties);A.descriptors[D.name]=k;for(let F=0;F<D.count;F++){let B=r(D.properties,P);if(!B)break e;h(A,D.name,B,k)}}return p(A)}function p(v){let b=new At,A=v.descriptors.vertex;v.indices.length>0&&b.setIndex(v.indices);let S=o(A?A.position.type:"float32");if(b.setAttribute("position",new S(v.vertices,3)),v.normals.length>0){let m=o(A.normal.type);b.setAttribute("normal",new m(v.normals,3))}if(v.uvs.length>0){let m=o(A.uv.type);b.setAttribute("uv",new m(v.uvs,2))}if(v.colors.length>0){let m=A.color.type,T=!c(m),P=o(m);b.setAttribute("color",new P(v.colors,3,T))}for(let m of Object.keys(E.customPropertyMapping))if(v[m].length>0){let T=o(A.custom[m].type);b.setAttribute(m,new T(v[m],E.customPropertyMapping[m].length))}if(v.faceVertexUvs.length>0||v.faceVertexColors.length>0){if(b=b.toNonIndexed(),v.faceVertexUvs.length>0){let m=o(v.descriptors.face.texcoord.type);b.setAttribute("uv",new m(v.faceVertexUvs,2))}if(v.faceVertexColors.length>0){let m=v.descriptors.face.color.type,T=!c(m),P=o(m);b.setAttribute("color",new P(v.faceVertexColors,3,T))}}return b.computeBoundingSphere(),b}function h(v,b,A,S){if(b==="vertex"){let{position:m,normal:T,uv:P,color:C}=S;if(m.usage&&v.vertices.push(A[m.names[0]],A[m.names[1]],A[m.names[2]]),T.usage&&v.normals.push(A[T.names[0]],A[T.names[1]],A[T.names[2]]),P.usage&&v.uvs.push(A[P.names[0]],A[P.names[1]]),C.usage){let D=a(C.type),k=c(C.type);Ci.setRGB(A[C.names[0]]*D,A[C.names[1]]*D,A[C.names[2]]*D,ft);let F=1/D;v.colors.push(k?Ci.r:Math.round(Ci.r*F),k?Ci.g:Math.round(Ci.g*F),k?Ci.b:Math.round(Ci.b*F))}for(let D of Object.keys(E.customPropertyMapping))for(let k of E.customPropertyMapping[D])v[D].push(A[k])}else if(b==="face"){let m=A.vertex_indices||A.vertex_index,T=A.texcoord;m.length===3?(v.indices.push(m[0],m[1],m[2]),T&&T.length===6&&(v.faceVertexUvs.push(T[0],T[1]),v.faceVertexUvs.push(T[2],T[3]),v.faceVertexUvs.push(T[4],T[5]))):m.length===4&&(v.indices.push(m[0],m[1],m[2]),v.indices.push(m[0],m[2],m[3]),T&&T.length===8&&(v.faceVertexUvs.push(T[0],T[1]),v.faceVertexUvs.push(T[2],T[3]),v.faceVertexUvs.push(T[4],T[5]),v.faceVertexUvs.push(T[0],T[1]),v.faceVertexUvs.push(T[4],T[5]),v.faceVertexUvs.push(T[6],T[7])));let{color:P}=S;if(P.usage){let C=a(P.type),D=c(P.type);Ci.setRGB(A[P.names[0]]*C,A[P.names[1]]*C,A[P.names[2]]*C,ft);let k=1/C,F=D?Ci.r:Math.round(Ci.r*k),B=D?Ci.g:Math.round(Ci.g*k),H=D?Ci.b:Math.round(Ci.b*k);v.faceVertexColors.push(F,B,H),v.faceVertexColors.push(F,B,H),v.faceVertexColors.push(F,B,H),m.length===4&&(v.faceVertexColors.push(F,B,H),v.faceVertexColors.push(F,B,H),v.faceVertexColors.push(F,B,H))}}}function f(v,b){let A={},S=0;for(let m=0;m<b.length;m++){let T=b[m],P=T.valueReader;if(T.type==="list"){let C=[],D=T.countReader.read(v+S);S+=T.countReader.size;for(let k=0;k<D;k++)C.push(P.read(v+S)),S+=P.size;A[T.name]=C}else A[T.name]=P.read(v+S),S+=P.size}return[A,S]}function d(v,b,A){function S(m,T,P){switch(T){case"int8":case"char":return{read:C=>m.getInt8(C),size:1};case"uint8":case"uchar":return{read:C=>m.getUint8(C),size:1};case"int16":case"short":return{read:C=>m.getInt16(C,P),size:2};case"uint16":case"ushort":return{read:C=>m.getUint16(C,P),size:2};case"int32":case"int":return{read:C=>m.getInt32(C,P),size:4};case"uint32":case"uint":return{read:C=>m.getUint32(C,P),size:4};case"float32":case"float":return{read:C=>m.getFloat32(C,P),size:4};case"float64":case"double":return{read:C=>m.getFloat64(C,P),size:8}}}for(let m=0,T=v.length;m<T;m++){let P=v[m];P.type==="list"?(P.countReader=S(b,P.countType,A),P.valueReader=S(b,P.itemType,A)):P.valueReader=S(b,P.type,A)}}function _(v,b){let A=s(),S=b.format==="binary_little_endian",m=new DataView(v,b.headerLength),T,P=0;for(let C=0;C<b.elements.length;C++){let D=b.elements[C],k=D.properties,F=l(k);A.descriptors[D.name]=F,d(k,m,S);for(let B=0;B<D.count;B++){T=f(P,k),P+=T[1];let H=T[0];h(A,D.name,H,F)}}return p(A)}function g(v){let b=0,A=!0,S="",m=[],T=new TextDecoder().decode(v.subarray(0,5)),P=/^ply\r\n/.test(T);do{let C=String.fromCharCode(v[b++]);C!==`
`&&C!=="\r"?S+=C:(S==="end_header"&&(A=!1),S!==""&&(m.push(S),S=""))}while(A&&b<v.length);return P===!0&&b++,{headerText:m.join("\r")+"\r",headerLength:b}}let x,E=this;if(e instanceof ArrayBuffer){let v=new Uint8Array(e),{headerText:b,headerLength:A}=g(v),S=t(b,A);if(S.format==="ascii"){let m=new TextDecoder().decode(v);x=u(m,S)}else x=_(e,S)}else x=u(e,t(e));return x}},qg=class extends Vt{constructor(e,t,i){super(new Float64Array(e),t,i)}},Xg=class{constructor(e){this.arr=e,this.i=0}empty(){return this.i>=this.arr.length}next(){return this.arr[this.i++]}};var Yi=Uint8Array,ja=Uint16Array,yF=Int32Array,ww=new Yi([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Aw=new Yi([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),_F=new Yi([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Iw=function(n,e){for(var t=new ja(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new yF(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},Rw=Iw(ww,2),Cw=Rw.b,vF=Rw.r;Cw[28]=258,vF[258]=28;var Pw=Iw(Aw,0),bF=Pw.b,E_e=Pw.r,Yg=new ja(32768);for(Nt=0;Nt<32768;++Nt)Ts=(Nt&43690)>>1|(Nt&21845)<<1,Ts=(Ts&52428)>>2|(Ts&13107)<<2,Ts=(Ts&61680)>>4|(Ts&3855)<<4,Yg[Nt]=((Ts&65280)>>8|(Ts&255)<<8)>>1;var Ts,Nt,Nl=(function(n,e,t){for(var i=n.length,r=0,s=new ja(e);r<i;++r)n[r]&&++s[n[r]-1];var o=new ja(e);for(r=1;r<e;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(t){a=new ja(1<<e);var c=15-e;for(r=0;r<i;++r)if(n[r])for(var l=r<<4|n[r],u=e-n[r],p=o[n[r]-1]++<<u,h=p|(1<<u)-1;p<=h;++p)a[Yg[p]>>c]=l}else for(a=new ja(i),r=0;r<i;++r)n[r]&&(a[r]=Yg[o[n[r]-1]++]>>15-n[r]);return a}),Fl=new Yi(288);for(Nt=0;Nt<144;++Nt)Fl[Nt]=8;var Nt;for(Nt=144;Nt<256;++Nt)Fl[Nt]=9;var Nt;for(Nt=256;Nt<280;++Nt)Fl[Nt]=7;var Nt;for(Nt=280;Nt<288;++Nt)Fl[Nt]=8;var Nt,Lw=new Yi(32);for(Nt=0;Nt<32;++Nt)Lw[Nt]=5;var Nt;var MF=Nl(Fl,9,1);var SF=Nl(Lw,5,1),jg=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},xr=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},Kg=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},TF=function(n){return(n+7)/8|0},EF=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Yi(n.subarray(e,t))};var wF=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],yr=function(n,e,t){var i=new Error(e||wF[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,yr),!t)throw i;return i},AF=function(n,e,t,i){var r=n.length,s=i?i.length:0,o=r*8,a=!t,c=e.i,l=a||c!=2,u=e.f||0,p=e.p||0,h=e.b||0,f=e.l,d=e.d,_=e.m,g=e.n;if(!r||u&&!f)return a?new Yi(0):t.subarray(0,e.b||0);a&&(t=new Yi(r*3));var x=function(Ve){var bt=t.length;if(Ve>bt){var Ft=new Yi(Math.max(bt*2,Ve));Ft.set(t),t=Ft}};do{if(!f){u=xr(n,p,1);var E=xr(n,p+1,3);if(p+=3,E)if(E==1)f=MF,d=SF,_=9,g=5;else if(E==2){var S=xr(n,p,31)+257,m=xr(n,p+10,15)+4,T=S+xr(n,p+5,31)+1;p+=14;for(var P=new Yi(T),C=new Yi(19),D=0;D<m;++D)C[_F[D]]=xr(n,p+D*3,7);p+=m*3;for(var k=jg(C),F=(1<<k)-1,B=Nl(C,k,1),D=0;D<T;){var H=B[xr(n,p,F)];p+=H&15;var v=H>>4;if(v<16)P[D++]=v;else{var Y=0,$=0;for(v==16?($=3+xr(n,p,3),p+=2,Y=P[D-1]):v==17?($=3+xr(n,p,7),p+=3):v==18&&($=11+xr(n,p,127),p+=7);$--;)P[D++]=Y}}var ee=P.subarray(0,S),q=P.subarray(S);_=jg(ee),g=jg(q),f=Nl(ee,_,1),d=Nl(q,g,1)}else yr(1);else{var v=TF(p)+4,b=n[v-4]|n[v-3]<<8,A=v+b;if(A>r){c&&yr(0);break}l&&x(h+b),t.set(n.subarray(v,Math.min(A,v+t.length-h)),h),e.b=h+=b,e.p=p=A*8,e.f=u;continue}if(p>o){c&&yr(0);break}}l&&x(h+131072);for(var ie=(1<<_)-1,he=(1<<g)-1,me=p;;me=p){var Y=f[Kg(n,p)&ie],Pe=Y>>4;if(p+=Y&15,p>o){c&&yr(0);break}if(Y||yr(2),Pe<256)t[h++]=Pe;else if(Pe==256){me=p,f=null;break}else{var re=Pe-254;if(Pe>264){var D=Pe-257,le=ww[D];re=xr(n,p,(1<<le)-1)+Cw[D],p+=le}var Te=d[Kg(n,p)&he],Fe=Te>>4;Te||yr(3),p+=Te&15;var q=bF[Fe];if(Fe>3){var le=Aw[Fe];q+=Kg(n,p)&(1<<le)-1,p+=le}if(p>o){c&&yr(0);break}l&&x(h+131072);var ye=h+re;if(h<q){var Ke=s-q,Zt=Math.min(q,ye);for(Ke+h<0&&yr(3);h<Zt;++h)t[h]=i[Ke+h]}for(;h<ye;++h)t[h]=t[h-q]}}e.l=f,e.p=me,e.b=h,e.f=u,f&&(u=1,e.m=_,e.d=d,e.n=g)}while(!u&&(l||h<t.length));return h!=t.length&&a?EF(t,0,h):t.subarray(0,h)};var IF=new Yi(0);var RF=function(n,e){return((n[0]&15)!=8||n[0]>>4>7||(n[0]<<8|n[1])%31)&&yr(6,"invalid zlib data"),(n[1]>>5&1)==+!e&&yr(6,"invalid zlib data: "+(n[1]&32?"need":"unexpected")+" dictionary"),(n[1]>>3&4)+2};function Dw(n,e){return AF(n.subarray(RF(n,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}var CF=typeof TextDecoder<"u"&&new TextDecoder,PF=0;try{CF.decode(IF,{stream:!0}),PF=1}catch{}function Ow(n,e,t){let i=t.length-n-1;if(e>=t[i])return i-1;if(e<=t[n])return n;let r=n,s=i,o=Math.floor((r+s)/2);for(;e<t[o]||e>=t[o+1];)e<t[o]?s=o:r=o,o=Math.floor((r+s)/2);return o}function LF(n,e,t,i){let r=[],s=[],o=[];r[0]=1;for(let a=1;a<=t;++a){s[a]=e-i[n+1-a],o[a]=i[n+a]-e;let c=0;for(let l=0;l<a;++l){let u=o[l+1],p=s[a-l],h=r[l]/(u+p);r[l]=c+u*h,c=p*h}r[a]=c}return r}function Nw(n,e,t,i){let r=Ow(n,i,e),s=LF(r,i,n,e),o=new lt(0,0,0,0);for(let a=0;a<=n;++a){let c=t[r-n+a],l=s[a],u=c.w*l;o.x+=c.x*u,o.y+=c.y*u,o.z+=c.z*u,o.w+=c.w*l}return o}function DF(n,e,t,i,r){let s=[];for(let p=0;p<=t;++p)s[p]=0;let o=[];for(let p=0;p<=i;++p)o[p]=s.slice(0);let a=[];for(let p=0;p<=t;++p)a[p]=s.slice(0);a[0][0]=1;let c=s.slice(0),l=s.slice(0);for(let p=1;p<=t;++p){c[p]=e-r[n+1-p],l[p]=r[n+p]-e;let h=0;for(let f=0;f<p;++f){let d=l[f+1],_=c[p-f];a[p][f]=d+_;let g=a[f][p-1]/a[p][f];a[f][p]=h+d*g,h=_*g}a[p][p]=h}for(let p=0;p<=t;++p)o[0][p]=a[p][t];for(let p=0;p<=t;++p){let h=0,f=1,d=[];for(let _=0;_<=t;++_)d[_]=s.slice(0);d[0][0]=1;for(let _=1;_<=i;++_){let g=0,x=p-_,E=t-_;p>=_&&(d[f][0]=d[h][0]/a[E+1][x],g=d[f][0]*a[x][E]);let v=x>=-1?1:-x,b=p-1<=E?_-1:t-p;for(let S=v;S<=b;++S)d[f][S]=(d[h][S]-d[h][S-1])/a[E+1][x+S],g+=d[f][S]*a[x+S][E];p<=E&&(d[f][_]=-d[h][_-1]/a[E+1][p],g+=d[f][_]*a[p][E]),o[_][p]=g;let A=h;h=f,f=A}}let u=t;for(let p=1;p<=i;++p){for(let h=0;h<=t;++h)o[p][h]*=u;u*=t-p}return o}function OF(n,e,t,i,r){let s=r<n?r:n,o=[],a=Ow(n,i,e),c=DF(a,i,n,s,e),l=[];for(let u=0;u<t.length;++u){let p=t[u].clone(),h=p.w;p.x*=h,p.y*=h,p.z*=h,l[u]=p}for(let u=0;u<=s;++u){let p=l[a-n].clone().multiplyScalar(c[u][0]);for(let h=1;h<=n;++h)p.add(l[a-n+h].clone().multiplyScalar(c[u][h]));o[u]=p}for(let u=s+1;u<=r;++u)o[u]=new lt(0,0,0,0);return o}function NF(n,e){let t=1;for(let r=2;r<=n;++r)t*=r;let i=1;for(let r=2;r<=e;++r)i*=r;for(let r=2;r<=n-e;++r)i*=r;return t/i}function FF(n){let e=n.length,t=[],i=[];for(let s=0;s<e;++s){let o=n[s];t[s]=new O(o.x,o.y,o.z),i[s]=o.w}let r=[];for(let s=0;s<e;++s){let o=t[s].clone();for(let a=1;a<=s;++a)o.sub(r[s-a].clone().multiplyScalar(NF(s,a)*i[a]));r[s]=o.divideScalar(i[0])}return r}function Fw(n,e,t,i,r){let s=OF(n,e,t,i,r);return FF(s)}var gf=class extends nl{constructor(e,t,i,r,s){super();let o=t?t.length-1:0,a=i?i.length:0;this.degree=e,this.knots=t,this.controlPoints=[],this.startKnot=r||0,this.endKnot=s||o;for(let c=0;c<a;++c){let l=i[c];this.controlPoints[c]=new lt(l.x,l.y,l.z,l.w)}}getPoint(e,t=new O){let i=t,r=this.knots[this.startKnot]+e*(this.knots[this.endKnot]-this.knots[this.startKnot]),s=Nw(this.degree,this.knots,this.controlPoints,r);return s.w!==1&&s.divideScalar(s.w),i.set(s.x,s.y,s.z)}getTangent(e,t=new O){let i=t,r=this.knots[0]+e*(this.knots[this.knots.length-1]-this.knots[0]),s=Fw(this.degree,this.knots,this.controlPoints,r,1);return i.copy(s[1]).normalize(),i}copy(e){return super.copy(e),this.degree=e.degree,this.knots=[...e.knots],this.controlPoints=e.controlPoints.map(t=>t.clone()),this.startKnot=e.startKnot,this.endKnot=e.endKnot,this}toJSON(){let e=super.toJSON();return e.degree=this.degree,e.knots=[...this.knots],e.controlPoints=this.controlPoints.map(t=>t.toArray()),e.startKnot=this.startKnot,e.endKnot=this.endKnot,e}fromJSON(e){return super.fromJSON(e),this.degree=e.degree,this.knots=[...e.knots],this.controlPoints=e.controlPoints.map(t=>new lt(t[0],t[1],t[2],t[3])),this.startKnot=e.startKnot,this.endKnot=e.endKnot,this}};var ot,bn,Bn,yf=class extends In{constructor(e){super(e),this.trimAnimationClips=!1}load(e,t,i,r){let s=this,o=s.path===""?dr.extractUrlBase(e):s.path,a=new wi(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(s.path),a.setResponseType("arraybuffer"),a.setRequestHeader(s.requestHeader),a.setWithCredentials(s.withCredentials),a.load(e,function(c){try{t(s.parse(c,o))}catch(l){r?r(l):console.error(l),s.manager.itemError(e)}},i,r)}parse(e,t){if(kF(e))ot=new rx().parse(e);else{let r=Bw(e);if(!BF(r))throw new Error("THREE.FBXLoader: Unknown format.");if(Uw(r)<7e3)throw new Error("THREE.FBXLoader: FBX version not supported, FileVersion: "+Uw(r));ot=new ix().parse(r)}let i=new wo(this.manager).setPath(this.resourcePath||t).setCrossOrigin(this.crossOrigin);return i.setPriority(this.priority),i.setCache(this.cache),new ex(i,this.manager,this.trimAnimationClips).parse(ot)}},ex=class{constructor(e,t,i){this.textureLoader=e,this.manager=t,this.trimAnimationClips=i}parse(){bn=this.parseConnections();let e=this.parseImages(),t=this.parseTextures(e),i=this.parseMaterials(t),r=this.parseDeformers(),s=new tx().parse(r);return this.parseScene(r,s,i),Bn}parseConnections(){let e=new Map;return"Connections"in ot&&ot.Connections.connections.forEach(function(i){let r=i[0],s=i[1],o=i[2];e.has(r)||e.set(r,{parents:[],children:[]});let a={ID:s,relationship:o};e.get(r).parents.push(a),e.has(s)||e.set(s,{parents:[],children:[]});let c={ID:r,relationship:o};e.get(s).children.push(c)}),e}parseImages(){let e={},t=new Map;if("Video"in ot.Objects){let i=ot.Objects.Video;for(let r in i){let s=i[r],o=parseInt(r);if(e[o]=s.RelativeFilename||s.Filename,"Content"in s){let a=s.Content instanceof ArrayBuffer&&s.Content.byteLength>0,c=typeof s.Content=="string"&&s.Content!=="";if(a||c){let l=this.parseImage(i[r]);t.set(s.RelativeFilename||s.Filename,l)}}}}for(let i in e){let r=e[i];t.has(r)?e[i]=t.get(r):e[i]=e[i].split("\\").pop()}return e}parseImage(e){let t=e.Content,i=e.RelativeFilename||e.Filename,r=i.slice(i.lastIndexOf(".")+1).toLowerCase(),s;switch(r){case"bmp":s="image/bmp";break;case"jpg":case"jpeg":s="image/jpeg";break;case"png":s="image/png";break;case"tif":s="image/tiff";break;case"tga":this.manager.getHandler(".tga")===null&&console.warn("FBXLoader: TGA loader not found, skipping ",i),s="image/tga";break;case"webp":s="image/webp";break;default:console.warn('FBXLoader: Image type "'+r+'" is not supported.');return}if(typeof t=="string")return"data:"+s+";base64,"+t;{let o=new Uint8Array(t);return URL.createObjectURL(new Blob([o],{type:s}))}}parseTextures(e){let t=new Map;if("Texture"in ot.Objects){let i=ot.Objects.Texture;for(let r in i){let s=this.parseTexture(i[r],e);t.set(parseInt(r),s)}}return t}parseTexture(e,t){let i=this.loadTexture(e,t);i.ID=e.id,i.name=e.attrName;let r=e.WrapModeU,s=e.WrapModeV,o=r!==void 0?r.value:0,a=s!==void 0?s.value:0;if(i.wrapS=o===0?lr:hi,i.wrapT=a===0?lr:hi,"Scaling"in e){let c=e.Scaling.value;i.repeat.x=c[0],i.repeat.y=c[1]}if("Translation"in e){let c=e.Translation.value;i.offset.x=c[0],i.offset.y=c[1]}return i}loadTexture(e,t){let i=e.FileName.split(".").pop().toLowerCase(),r=this.manager.getHandler(`.${i}`);r===null&&(r=this.textureLoader);let s=r.path;s||r.setPath(this.textureLoader.path);let o=bn.get(e.id).children,a;if(o!==void 0&&o.length>0&&t[o[0].ID]!==void 0&&(a=t[o[0].ID],(a.indexOf("blob:")===0||a.indexOf("data:")===0)&&r.setPath(void 0)),a===void 0)return console.warn("FBXLoader: Undefined filename, creating placeholder texture."),new An;let c=r.load(a);return r.setPath(s),c}parseMaterials(e){let t=new Map;if("Material"in ot.Objects){let i=ot.Objects.Material;for(let r in i){let s=this.parseMaterial(i[r],e);s!==null&&t.set(parseInt(r),s)}}return t}parseMaterial(e,t){let i=e.id,r=e.attrName,s=e.ShadingModel;if(typeof s=="object"&&(s=s.value),!bn.has(i))return null;let o=this.parseParameters(e,t,i),a;switch(s.toLowerCase()){case"phong":a=new Vr;break;case"lambert":a=new cl;break;default:console.warn('THREE.FBXLoader: unknown material type "%s". Defaulting to MeshPhongMaterial.',s),a=new Vr;break}return a.setValues(o),a.name=r,a}parseParameters(e,t,i){let r={};e.BumpFactor&&(r.bumpScale=e.BumpFactor.value),e.Diffuse?r.color=et.colorSpaceToWorking(new Ie().fromArray(e.Diffuse.value),ft):e.DiffuseColor&&(e.DiffuseColor.type==="Color"||e.DiffuseColor.type==="ColorRGB")&&(r.color=et.colorSpaceToWorking(new Ie().fromArray(e.DiffuseColor.value),ft)),e.DisplacementFactor&&(r.displacementScale=e.DisplacementFactor.value),e.Emissive?r.emissive=et.colorSpaceToWorking(new Ie().fromArray(e.Emissive.value),ft):e.EmissiveColor&&(e.EmissiveColor.type==="Color"||e.EmissiveColor.type==="ColorRGB")&&(r.emissive=et.colorSpaceToWorking(new Ie().fromArray(e.EmissiveColor.value),ft)),e.EmissiveFactor&&(r.emissiveIntensity=parseFloat(e.EmissiveFactor.value)),r.opacity=1-(e.TransparencyFactor?parseFloat(e.TransparencyFactor.value):0),(r.opacity===1||r.opacity===0)&&(r.opacity=e.Opacity?parseFloat(e.Opacity.value):null,r.opacity===null&&(r.opacity=1)),r.opacity<1&&(r.transparent=!0),e.ReflectionFactor&&(r.reflectivity=e.ReflectionFactor.value),e.Shininess&&(r.shininess=e.Shininess.value),e.Specular?r.specular=et.colorSpaceToWorking(new Ie().fromArray(e.Specular.value),ft):e.SpecularColor&&e.SpecularColor.type==="Color"&&(r.specular=et.colorSpaceToWorking(new Ie().fromArray(e.SpecularColor.value),ft));let s=this;return bn.get(i).children.forEach(function(o){let a=o.relationship;switch(a){case"Bump":r.bumpMap=s.getTexture(t,o.ID);break;case"Maya|TEX_ao_map":r.aoMap=s.getTexture(t,o.ID);break;case"DiffuseColor":case"Maya|TEX_color_map":r.map=s.getTexture(t,o.ID),r.map!==void 0&&(r.map.colorSpace=ft);break;case"DisplacementColor":r.displacementMap=s.getTexture(t,o.ID);break;case"EmissiveColor":r.emissiveMap=s.getTexture(t,o.ID),r.emissiveMap!==void 0&&(r.emissiveMap.colorSpace=ft);break;case"NormalMap":case"Maya|TEX_normal_map":r.normalMap=s.getTexture(t,o.ID);break;case"ReflectionColor":r.envMap=s.getTexture(t,o.ID),r.envMap!==void 0&&(r.envMap.mapping=Do,r.envMap.colorSpace=ft);break;case"SpecularColor":r.specularMap=s.getTexture(t,o.ID),r.specularMap!==void 0&&(r.specularMap.colorSpace=ft);break;case"TransparentColor":case"TransparencyFactor":r.alphaMap=s.getTexture(t,o.ID),r.transparent=!0;break;default:console.warn("THREE.FBXLoader: %s map is not supported in three.js, skipping texture.",a);break}}),r}getTexture(e,t){return"LayeredTexture"in ot.Objects&&t in ot.Objects.LayeredTexture&&(console.warn("THREE.FBXLoader: layered textures are not supported in three.js. Discarding all but first layer."),t=bn.get(t).children[0].ID),e.get(t)}parseDeformers(){let e={},t={};if("Deformer"in ot.Objects){let i=ot.Objects.Deformer;for(let r in i){let s=i[r],o=bn.get(parseInt(r));if(s.attrType==="Skin"){let a=this.parseSkeleton(o,i);a.ID=r,o.parents.length>1&&console.warn("THREE.FBXLoader: skeleton attached to more than one geometry is not supported."),a.geometryID=o.parents[0].ID,e[r]=a}else if(s.attrType==="BlendShape"){let a={id:r};a.rawTargets=this.parseMorphTargets(o,i),a.id=r,o.parents.length>1&&console.warn("THREE.FBXLoader: morph target attached to more than one geometry is not supported."),t[r]=a}}}return{skeletons:e,morphTargets:t}}parseSkeleton(e,t){let i=[];return e.children.forEach(function(r){let s=t[r.ID];if(s.attrType!=="Cluster")return;let o={ID:r.ID,indices:[],weights:[],transformLink:new Re().fromArray(s.TransformLink.a)};"Indexes"in s&&(o.indices=s.Indexes.a,o.weights=s.Weights.a),i.push(o)}),{rawBones:i,bones:[]}}parseMorphTargets(e,t){let i=[];for(let r=0;r<e.children.length;r++){let s=e.children[r],o=t[s.ID],a={name:o.attrName,initialWeight:o.DeformPercent,id:o.id,fullWeights:o.FullWeights.a};if(o.attrType!=="BlendShapeChannel")return;a.geoID=bn.get(parseInt(s.ID)).children.filter(function(c){return c.relationship===void 0})[0].ID,i.push(a)}return i}parseScene(e,t,i){Bn=new Wn;let r=this.parseModels(e.skeletons,t,i),s=ot.Objects.Model,o=this;r.forEach(function(p){let h=s[p.ID];o.setLookAtProperties(p,h),bn.get(p.ID).parents.forEach(function(d){let _=r.get(d.ID);_!==void 0&&_.add(p)}),p.parent===null&&Bn.add(p)}),this.addGlobalSceneSettings(),Bn.traverse(function(p){if(p.userData.transformData){p.parent&&(p.userData.transformData.parentMatrix=p.parent.matrix,p.userData.transformData.parentMatrixWorld=p.parent.matrixWorld);let h=kw(p.userData.transformData);p.applyMatrix4(h),p.updateWorldMatrix()}});let a=this.parsePoseNodes(),c=new Set;for(let p in e.skeletons)e.skeletons[p].rawBones.forEach(function(h,f){let d=e.skeletons[p].bones[f];d&&c.add(d.ID)});let l=new Re;Bn.traverse(function(p){if(p.isBone&&p.ID!==void 0&&!c.has(p.ID)){let h=a[p.ID];h!==void 0&&(p.parent?(l.copy(p.parent.matrixWorld).invert(),l.multiply(h)):l.copy(h),l.decompose(p.position,p.quaternion,p.scale),p.updateMatrix(),p.matrixWorld.copy(h))}}),this.bindSkeleton(e.skeletons,t,r);let u=new nx(this.trimAnimationClips).parse();Bn.children.length===1&&Bn.children[0].isGroup&&(Bn.children[0].animations=u,Object.assign(Bn.children[0].userData,Bn.userData),Bn=Bn.children[0]),Bn.animations=u,"GlobalSettings"in ot&&"UpAxis"in ot.GlobalSettings&&ot.GlobalSettings.UpAxis.value===2&&(console.warn("THREE.FBXLoader: You are loading an asset with a Z-UP coordinate system. The loader just rotates the asset to transform it into Y-UP. The vertex data are not converted."),Bn.rotation.set(-Math.PI/2,0,0))}parseModels(e,t,i){let r=new Map,s=ot.Objects.Model;for(let o in s){let a=parseInt(o),c=s[o],l=bn.get(a),u=this.buildSkeleton(l,e,a,c.attrName);if(!u){switch(c.attrType){case"Camera":u=this.createCamera(l);break;case"Light":u=this.createLight(l);break;case"Mesh":u=this.createMesh(l,t,i);break;case"NurbsCurve":u=this.createCurve(l,t);break;case"LimbNode":case"Root":u=new hs;break;default:u=new Wn;break}u.name=c.attrName?Pt.sanitizeNodeName(c.attrName):"",u.userData.originalName=c.attrName,u.ID=a}this.getTransformData(u,c),r.set(a,u)}return r}buildSkeleton(e,t,i,r){let s=null;return e.parents.forEach(function(o){for(let a in t){let c=t[a];c.rawBones.forEach(function(l,u){if(l.ID===o.ID){let p=s;s=new hs,s.matrixWorld.copy(l.transformLink),s.name=r?Pt.sanitizeNodeName(r):"",s.userData.originalName=r,s.ID=i,c.bones[u]=s,p!==null&&s.add(p)}})}}),s}createCamera(e){let t,i;if(e.children.forEach(function(r){let s=ot.Objects.NodeAttribute[r.ID];s!==void 0&&(i=s)}),i===void 0)t=new Dt;else{let r=0;i.CameraProjectionType!==void 0&&i.CameraProjectionType.value===1&&(r=1);let s=1;i.NearPlane!==void 0&&(s=i.NearPlane.value/1e3);let o=1e3;i.FarPlane!==void 0&&(o=i.FarPlane.value/1e3);let a=window.innerWidth,c=window.innerHeight;i.AspectWidth!==void 0&&i.AspectHeight!==void 0&&(a=i.AspectWidth.value,c=i.AspectHeight.value);let l=a/c,u=45;i.FieldOfView!==void 0&&(u=i.FieldOfView.value);let p=i.FocalLength?i.FocalLength.value:null;switch(r){case 0:t=new _n(u,l,s,o),p!==null&&t.setFocalLength(p);break;case 1:console.warn("THREE.FBXLoader: Orthographic cameras not supported yet."),t=new Dt;break;default:console.warn("THREE.FBXLoader: Unknown camera type "+r+"."),t=new Dt;break}}return t}createLight(e){let t,i;if(e.children.forEach(function(r){let s=ot.Objects.NodeAttribute[r.ID];s!==void 0&&(i=s)}),i===void 0)t=new Dt;else{let r;i.LightType===void 0?r=0:r=i.LightType.value;let s=16777215;i.Color!==void 0&&(s=et.colorSpaceToWorking(new Ie().fromArray(i.Color.value),ft));let o=i.Intensity===void 0?1:i.Intensity.value/100;i.CastLightOnObject!==void 0&&i.CastLightOnObject.value===0&&(o=0);let a=0;i.FarAttenuationEnd!==void 0&&(i.EnableFarAttenuation!==void 0&&i.EnableFarAttenuation.value===0?a=0:a=i.FarAttenuationEnd.value);let c=1;switch(r){case 0:t=new Xs(s,o,a,c);break;case 1:t=new bs(s,o);break;case 2:let l=Math.PI/3,u=0;i.OuterAngle!==void 0?(l=mn.degToRad(i.OuterAngle.value),i.InnerAngle!==void 0&&(u=1-i.InnerAngle.value/i.OuterAngle.value,u=Math.max(0,u))):i.InnerAngle!==void 0&&(l=mn.degToRad(i.InnerAngle.value)),t=new Ao(s,o,a,l,u,c);break;default:console.warn("THREE.FBXLoader: Unknown light type "+i.LightType.value+", defaulting to a PointLight."),t=new Xs(s,o);break}i.CastShadows!==void 0&&i.CastShadows.value===1&&(t.castShadow=!0)}return t}createMesh(e,t,i){let r,s=null,o=null,a=[];if(e.children.forEach(function(c){t.has(c.ID)&&(s=t.get(c.ID)),i.has(c.ID)&&a.push(i.get(c.ID))}),a.length>1?o=a:a.length>0?o=a[0]:(o=new Vr({name:In.DEFAULT_MATERIAL_NAME,color:13421772}),a.push(o)),"color"in s.attributes&&a.forEach(function(c){c.vertexColors=!0}),s.groups.length>0){let c=!1;for(let l=0,u=s.groups.length;l<u;l++){let p=s.groups[l];(p.materialIndex<0||p.materialIndex>=a.length)&&(p.materialIndex=a.length,c=!0)}if(c){let l=new Vr;a.push(l)}}return s.FBX_Deformer?(r=new bo(s,o),r.normalizeSkinWeights()):r=new de(s,o),r}createCurve(e,t){let i=e.children.reduce(function(s,o){return t.has(o.ID)&&(s=t.get(o.ID)),s},null),r=new di({name:In.DEFAULT_MATERIAL_NAME,color:3342591,linewidth:1});return new qn(i,r)}getTransformData(e,t){let i={};"InheritType"in t&&(i.inheritType=parseInt(t.InheritType.value)),"RotationOrder"in t?i.eulerOrder=Ul(t.RotationOrder.value):i.eulerOrder=Ul(0),"Lcl_Translation"in t&&(i.translation=t.Lcl_Translation.value),"PreRotation"in t&&(i.preRotation=t.PreRotation.value),"Lcl_Rotation"in t&&(i.rotation=t.Lcl_Rotation.value),"PostRotation"in t&&(i.postRotation=t.PostRotation.value),"Lcl_Scaling"in t&&(i.scale=t.Lcl_Scaling.value),"ScalingOffset"in t&&(i.scalingOffset=t.ScalingOffset.value),"ScalingPivot"in t&&(i.scalingPivot=t.ScalingPivot.value),"RotationOffset"in t&&(i.rotationOffset=t.RotationOffset.value),"RotationPivot"in t&&(i.rotationPivot=t.RotationPivot.value),e.userData.transformData=i}setLookAtProperties(e,t){"LookAtProperty"in t&&bn.get(e.ID).children.forEach(function(r){if(r.relationship==="LookAtProperty"){let s=ot.Objects.Model[r.ID];if("Lcl_Translation"in s){let o=s.Lcl_Translation.value;e.target!==void 0?(e.target.position.fromArray(o),Bn.add(e.target)):e.lookAt(new O().fromArray(o))}}})}bindSkeleton(e,t,i){for(let r in e){let s=e[r],o=[];for(let c=0,l=s.bones.length;c<l;c++){let u=new Re;s.bones[c]&&s.rawBones[c]&&u.copy(s.rawBones[c].transformLink).invert(),o.push(u)}bn.get(parseInt(s.ID)).parents.forEach(function(c){if(t.has(c.ID)){let l=c.ID;bn.get(l).parents.forEach(function(p){if(i.has(p.ID)){let h=i.get(p.ID);h.updateMatrixWorld(!0),h.bind(new Mo(s.bones,o),h.matrixWorld)}})}})}}parsePoseNodes(){let e={};if("Pose"in ot.Objects){let t=ot.Objects.Pose;for(let i in t)if(t[i].attrType==="BindPose"&&t[i].NbPoseNodes>0){let r=t[i].PoseNode;Array.isArray(r)?r.forEach(function(s){e[s.Node]=new Re().fromArray(s.Matrix.a)}):e[r.Node]=new Re().fromArray(r.Matrix.a)}}return e}addGlobalSceneSettings(){if("GlobalSettings"in ot){if("AmbientColor"in ot.GlobalSettings){let e=ot.GlobalSettings.AmbientColor.value,t=e[0],i=e[1],r=e[2];if(t!==0||i!==0||r!==0){let s=new Ie().setRGB(t,i,r,ft);Bn.add(new hl(s,1))}}"UnitScaleFactor"in ot.GlobalSettings&&(Bn.userData.unitScaleFactor=ot.GlobalSettings.UnitScaleFactor.value)}}},tx=class{constructor(){this.negativeMaterialIndices=!1}parse(e){let t=new Map;if("Geometry"in ot.Objects){let i=ot.Objects.Geometry;for(let r in i){let s=bn.get(parseInt(r)),o=this.parseGeometry(s,i[r],e);t.set(parseInt(r),o)}}return this.negativeMaterialIndices===!0&&console.warn("THREE.FBXLoader: The FBX file contains invalid (negative) material indices. The asset might not render as expected."),t}parseGeometry(e,t,i){switch(t.attrType){case"Mesh":return this.parseMeshGeometry(e,t,i);case"NurbsCurve":return this.parseNurbsGeometry(t)}}parseMeshGeometry(e,t,i){let r=i.skeletons,s=[],o=e.parents.map(function(p){return ot.Objects.Model[p.ID]});if(o.length===0)return;let a=e.children.reduce(function(p,h){return r[h.ID]!==void 0&&(p=r[h.ID]),p},null);e.children.forEach(function(p){i.morphTargets[p.ID]!==void 0&&s.push(i.morphTargets[p.ID])});let c=o[0],l={};"RotationOrder"in c&&(l.eulerOrder=Ul(c.RotationOrder.value)),"InheritType"in c&&(l.inheritType=parseInt(c.InheritType.value)),"GeometricTranslation"in c&&(l.translation=c.GeometricTranslation.value),"GeometricRotation"in c&&(l.rotation=c.GeometricRotation.value),"GeometricScaling"in c&&(l.scale=c.GeometricScaling.value);let u=kw(l);return this.genGeometry(t,a,s,u)}genGeometry(e,t,i,r){let s=new At;e.attrName&&(s.name=e.attrName);let o=this.parseGeoNode(e,t),a=this.genBuffers(o),c=new We(a.vertex,3);if(c.applyMatrix4(r),s.setAttribute("position",c),a.colors.length>0&&s.setAttribute("color",new We(a.colors,3)),t&&(s.setAttribute("skinIndex",new Br(a.weightsIndices,4)),s.setAttribute("skinWeight",new We(a.vertexWeights,4)),s.FBX_Deformer=t),a.normal.length>0){let l=new tt().getNormalMatrix(r),u=new We(a.normal,3);u.applyNormalMatrix(l),s.setAttribute("normal",u)}if(a.uvs.forEach(function(l,u){let p=u===0?"uv":`uv${u}`;s.setAttribute(p,new We(a.uvs[u],2))}),o.material&&o.material.mappingType!=="AllSame"){let l=a.materialIndex[0],u=0;if(a.materialIndex.forEach(function(p,h){p!==l&&(s.addGroup(u,h-u,l),l=p,u=h)}),s.groups.length>0){let p=s.groups[s.groups.length-1],h=p.start+p.count;h!==a.materialIndex.length&&s.addGroup(h,a.materialIndex.length-h,l)}s.groups.length===0&&s.addGroup(0,a.materialIndex.length,a.materialIndex[0])}return this.addMorphTargets(s,e,i,r),s}parseGeoNode(e,t){let i={};if(i.vertexPositions=e.Vertices!==void 0?e.Vertices.a:[],i.vertexIndices=e.PolygonVertexIndex!==void 0?e.PolygonVertexIndex.a:[],e.LayerElementColor&&e.LayerElementColor[0].Colors&&(i.color=this.parseVertexColors(e.LayerElementColor[0])),e.LayerElementMaterial&&(i.material=this.parseMaterialIndices(e.LayerElementMaterial[0])),e.LayerElementNormal&&(i.normal=this.parseNormals(e.LayerElementNormal[0])),e.LayerElementUV){i.uv=[];let r=0;for(;e.LayerElementUV[r];)e.LayerElementUV[r].UV&&i.uv.push(this.parseUVs(e.LayerElementUV[r])),r++}return i.weightTable={},t!==null&&(i.skeleton=t,t.rawBones.forEach(function(r,s){r.indices.forEach(function(o,a){i.weightTable[o]===void 0&&(i.weightTable[o]=[]),i.weightTable[o].push({id:s,weight:r.weights[a]})})})),i}genBuffers(e){let t={vertex:[],normal:[],colors:[],uvs:[],materialIndex:[],vertexWeights:[],weightsIndices:[]},i=0,r=0,s=!1,o=[],a=[],c=[],l=[],u=[],p=[],h=this;return e.vertexIndices.forEach(function(f,d){let _,g=!1;f<0&&(f=f^-1,g=!0);let x=[],E=[];if(o.push(f*3,f*3+1,f*3+2),e.color){let v=xf(d,i,f,e.color);c.push(v[0],v[1],v[2])}if(e.skeleton){if(e.weightTable[f]!==void 0&&e.weightTable[f].forEach(function(v){E.push(v.weight),x.push(v.id)}),E.length>4){s||(console.warn("THREE.FBXLoader: Vertex has more than 4 skinning weights assigned to vertex. Deleting additional weights."),s=!0);let v=[0,0,0,0],b=[0,0,0,0];E.forEach(function(A,S){let m=A,T=x[S];b.forEach(function(P,C,D){if(m>P){D[C]=m,m=P;let k=v[C];v[C]=T,T=k}})}),x=v,E=b}for(;E.length<4;)E.push(0),x.push(0);for(let v=0;v<4;++v)u.push(E[v]),p.push(x[v])}if(e.normal){let v=xf(d,i,f,e.normal);a.push(v[0],v[1],v[2])}e.material&&e.material.mappingType!=="AllSame"&&(_=xf(d,i,f,e.material)[0],_<0&&(h.negativeMaterialIndices=!0,_=0)),e.uv&&e.uv.forEach(function(v,b){let A=xf(d,i,f,v);l[b]===void 0&&(l[b]=[]),l[b].push(A[0]),l[b].push(A[1])}),r++,g&&(h.genFace(t,e,o,_,a,c,l,u,p,r),i++,r=0,o=[],a=[],c=[],l=[],u=[],p=[])}),t}getNormalNewell(e){let t=new O(0,0,0);for(let i=0;i<e.length;i++){let r=e[i],s=e[(i+1)%e.length];t.x+=(r.y-s.y)*(r.z+s.z),t.y+=(r.z-s.z)*(r.x+s.x),t.z+=(r.x-s.x)*(r.y+s.y)}return t.normalize(),t}getNormalTangentAndBitangent(e){let t=this.getNormalNewell(e),r=(Math.abs(t.z)>.5?new O(0,1,0):new O(0,0,1)).cross(t).normalize(),s=t.clone().cross(r).normalize();return{normal:t,tangent:r,bitangent:s}}flattenVertex(e,t,i){return new Ne(e.dot(t),e.dot(i))}genFace(e,t,i,r,s,o,a,c,l,u){let p;if(u>3){let h=[],f=t.baseVertexPositions||t.vertexPositions;for(let x=0;x<i.length;x+=3)h.push(new O(f[i[x]],f[i[x+1]],f[i[x+2]]));let{tangent:d,bitangent:_}=this.getNormalTangentAndBitangent(h),g=[];for(let x of h)g.push(this.flattenVertex(x,d,_));p=ol.triangulateShape(g,[])}else p=[[0,1,2]];for(let[h,f,d]of p)e.vertex.push(t.vertexPositions[i[h*3]]),e.vertex.push(t.vertexPositions[i[h*3+1]]),e.vertex.push(t.vertexPositions[i[h*3+2]]),e.vertex.push(t.vertexPositions[i[f*3]]),e.vertex.push(t.vertexPositions[i[f*3+1]]),e.vertex.push(t.vertexPositions[i[f*3+2]]),e.vertex.push(t.vertexPositions[i[d*3]]),e.vertex.push(t.vertexPositions[i[d*3+1]]),e.vertex.push(t.vertexPositions[i[d*3+2]]),t.skeleton&&(e.vertexWeights.push(c[h*4]),e.vertexWeights.push(c[h*4+1]),e.vertexWeights.push(c[h*4+2]),e.vertexWeights.push(c[h*4+3]),e.vertexWeights.push(c[f*4]),e.vertexWeights.push(c[f*4+1]),e.vertexWeights.push(c[f*4+2]),e.vertexWeights.push(c[f*4+3]),e.vertexWeights.push(c[d*4]),e.vertexWeights.push(c[d*4+1]),e.vertexWeights.push(c[d*4+2]),e.vertexWeights.push(c[d*4+3]),e.weightsIndices.push(l[h*4]),e.weightsIndices.push(l[h*4+1]),e.weightsIndices.push(l[h*4+2]),e.weightsIndices.push(l[h*4+3]),e.weightsIndices.push(l[f*4]),e.weightsIndices.push(l[f*4+1]),e.weightsIndices.push(l[f*4+2]),e.weightsIndices.push(l[f*4+3]),e.weightsIndices.push(l[d*4]),e.weightsIndices.push(l[d*4+1]),e.weightsIndices.push(l[d*4+2]),e.weightsIndices.push(l[d*4+3])),t.color&&(e.colors.push(o[h*3]),e.colors.push(o[h*3+1]),e.colors.push(o[h*3+2]),e.colors.push(o[f*3]),e.colors.push(o[f*3+1]),e.colors.push(o[f*3+2]),e.colors.push(o[d*3]),e.colors.push(o[d*3+1]),e.colors.push(o[d*3+2])),t.material&&t.material.mappingType!=="AllSame"&&(e.materialIndex.push(r),e.materialIndex.push(r),e.materialIndex.push(r)),t.normal&&(e.normal.push(s[h*3]),e.normal.push(s[h*3+1]),e.normal.push(s[h*3+2]),e.normal.push(s[f*3]),e.normal.push(s[f*3+1]),e.normal.push(s[f*3+2]),e.normal.push(s[d*3]),e.normal.push(s[d*3+1]),e.normal.push(s[d*3+2])),t.uv&&t.uv.forEach(function(_,g){e.uvs[g]===void 0&&(e.uvs[g]=[]),e.uvs[g].push(a[g][h*2]),e.uvs[g].push(a[g][h*2+1]),e.uvs[g].push(a[g][f*2]),e.uvs[g].push(a[g][f*2+1]),e.uvs[g].push(a[g][d*2]),e.uvs[g].push(a[g][d*2+1])})}addMorphTargets(e,t,i,r){if(i.length===0)return;e.morphTargetsRelative=!0,e.morphAttributes.position=[];let s=r.clone().setPosition(0,0,0),o=this;i.forEach(function(a){a.rawTargets.forEach(function(c){let l=ot.Objects.Geometry[c.geoID];l!==void 0&&o.genMorphGeometry(e,t,l,s,c.name)})})}genMorphGeometry(e,t,i,r,s){let o=t.Vertices!==void 0?t.Vertices.a:[],a=t.PolygonVertexIndex!==void 0?t.PolygonVertexIndex.a:[],c=i.Vertices!==void 0?i.Vertices.a:[],l=i.Indexes!==void 0?i.Indexes.a:[],u=e.attributes.position.count*3,p=new Float32Array(u);for(let _=0;_<l.length;_++){let g=l[_]*3;p[g]=c[_*3],p[g+1]=c[_*3+1],p[g+2]=c[_*3+2]}let h={vertexIndices:a,vertexPositions:p,baseVertexPositions:o},f=this.genBuffers(h),d=new We(f.vertex,3);d.name=s||i.attrName,d.applyMatrix4(r),e.morphAttributes.position.push(d)}parseNormals(e){let t=e.MappingInformationType,i=e.ReferenceInformationType,r=e.Normals.a,s=[];return i==="IndexToDirect"&&("NormalIndex"in e?s=e.NormalIndex.a:"NormalsIndex"in e&&(s=e.NormalsIndex.a)),{dataSize:3,buffer:r,indices:s,mappingType:t,referenceType:i}}parseUVs(e){let t=e.MappingInformationType,i=e.ReferenceInformationType,r=e.UV.a,s=[];return i==="IndexToDirect"&&(s=e.UVIndex.a),{dataSize:2,buffer:r,indices:s,mappingType:t,referenceType:i}}parseVertexColors(e){let t=e.MappingInformationType,i=e.ReferenceInformationType,r=e.Colors.a,s=[];i==="IndexToDirect"&&(s=e.ColorIndex.a);for(let o=0,a=new Ie;o<r.length;o+=4)a.fromArray(r,o),et.colorSpaceToWorking(a,ft),a.toArray(r,o);return{dataSize:4,buffer:r,indices:s,mappingType:t,referenceType:i}}parseMaterialIndices(e){let t=e.MappingInformationType,i=e.ReferenceInformationType;if(t==="NoMappingInformation")return{dataSize:1,buffer:[0],indices:[0],mappingType:"AllSame",referenceType:i};let r=e.Materials.a,s=[];for(let o=0;o<r.length;++o)s.push(o);return{dataSize:1,buffer:r,indices:s,mappingType:t,referenceType:i}}parseNurbsGeometry(e){let t=parseInt(e.Order);if(isNaN(t))return console.error("THREE.FBXLoader: Invalid Order %s given for geometry ID: %s",e.Order,e.id),new At;let i=t-1,r=e.KnotVector.a,s=[],o=e.Points.a;for(let p=0,h=o.length;p<h;p+=4)s.push(new lt().fromArray(o,p));let a,c;if(e.Form==="Closed")s.push(s[0]);else if(e.Form==="Periodic"){a=i,c=r.length-1-a;for(let p=0;p<i;++p)s.push(s[p])}let u=new gf(i,r,s,a,c).getPoints(s.length*12);return new At().setFromPoints(u)}},nx=class{constructor(e){this.trimAnimationClips=e}parse(){let e=[],t=this.parseClips();if(t!==void 0)for(let i in t){let r=t[i],s=this.addClip(r);e.push(s)}return e}parseClips(){if(ot.Objects.AnimationCurve===void 0)return;let e=this.parseAnimationCurveNodes();this.parseAnimationCurves(e);let t=this.parseAnimationLayers(e);return this.parseAnimStacks(t)}parseAnimationCurveNodes(){let e=ot.Objects.AnimationCurveNode,t=new Map;for(let i in e){let r=e[i];if(r.attrName.match(/S|R|T|DeformPercent/)!==null){let s={id:r.id,attr:r.attrName,curves:{}};t.set(s.id,s)}}return t}parseAnimationCurves(e){let t=ot.Objects.AnimationCurve;for(let i in t){let r={id:t[i].id,times:t[i].KeyTime.a.map(Zg),values:t[i].KeyValueFloat.a},s=bn.get(r.id);if(s!==void 0){let o=s.parents[0].ID,a=s.parents[0].relationship;if(!e.has(o))continue;a.match(/X/)?e.get(o).curves.x=r:a.match(/Y/)?e.get(o).curves.y=r:a.match(/Z/)?e.get(o).curves.z=r:a.match(/DeformPercent/)&&(e.get(o).curves.morph=r)}}}parseAnimationLayers(e){let t=ot.Objects.AnimationLayer,i=new Map;for(let r in t){let s=[],o=bn.get(parseInt(r));o!==void 0&&(o.children.forEach(function(c,l){if(e.has(c.ID)){let u=e.get(c.ID);if(u.curves.x!==void 0||u.curves.y!==void 0||u.curves.z!==void 0){if(s[l]===void 0){let p=bn.get(c.ID).parents.filter(function(f){return f.relationship!==void 0});if(p.length===0)return;let h=p[0].ID;if(h!==void 0){let f=ot.Objects.Model[h.toString()];if(f===void 0){console.warn("THREE.FBXLoader: Encountered a unused curve.",c);return}let d={modelName:f.attrName?Pt.sanitizeNodeName(f.attrName):"",ID:f.id,initialPosition:[0,0,0],initialRotation:[0,0,0],initialScale:[1,1,1]};Bn.traverse(function(_){_.ID===f.id&&(d.transform=_.matrix,_.userData.transformData&&(d.eulerOrder=_.userData.transformData.eulerOrder,_.userData.transformData.rotation&&(d.initialRotation=_.userData.transformData.rotation)))}),d.transform||(d.transform=new Re),"PreRotation"in f&&(d.preRotation=f.PreRotation.value),"PostRotation"in f&&(d.postRotation=f.PostRotation.value),s[l]=d}}s[l]&&(s[l][u.attr]=u)}else if(u.curves.morph!==void 0){if(s[l]===void 0){let p=bn.get(c.ID).parents.filter(function(E){return E.relationship!==void 0});if(p.length===0)return;let h=p[0].ID,f=bn.get(h).parents[0].ID,d=bn.get(f).parents[0].ID,_=bn.get(d).parents[0].ID,g=ot.Objects.Model[_],x={modelName:g.attrName?Pt.sanitizeNodeName(g.attrName):"",morphName:ot.Objects.Deformer[h].attrName};s[l]=x}s[l][u.attr]=u}}}),i.set(parseInt(r),s))}return i}parseAnimStacks(e){let t=ot.Objects.AnimationStack,i={};for(let r in t){let s=bn.get(parseInt(r)).children;s.length>1&&console.warn("THREE.FBXLoader: Encountered an animation stack with multiple layers, this is currently not supported. Ignoring subsequent layers.");let o=e.get(s[0].ID),a=t[r];i[r]={name:a.attrName,layer:o,localStart:a.LocalStart!==void 0?Zg(Number(a.LocalStart.value)):0,localStop:a.LocalStop!==void 0?Zg(Number(a.LocalStop.value)):0}}return i}addClip(e){let t=[],i=this;return e.layer.forEach(function(r){t=t.concat(i.generateTracks(r))}),this.trimAnimationClips===!0&&e.localStop>e.localStart&&(t=this.trimTracks(t,e.localStart,e.localStop)),new Eo(e.name,-1,t)}trimTracks(e,t,i){let r=Math.fround(t),s=Math.fround(i),o=[];for(let a=0;a<e.length;a++){let c=e[a],l=c.getValueSize(),u=[],p=[];for(let h=0;h<c.times.length;h++){let f=c.times[h];if(!(f<r||f>s)){u.push(f-r);for(let d=0;d<l;d++)p.push(c.values[h*l+d])}}u.length!==0&&(c.times=new Float32Array(u),c.values=new Float32Array(p),o.push(c))}return o}generateTracks(e){let t=[],i=new O,r=new O;if(e.transform&&e.transform.decompose(i,new Tt,r),i=i.toArray(),r=r.toArray(),e.T!==void 0&&Object.keys(e.T.curves).length>0){let s=this.generateVectorTrack(e.modelName,e.T.curves,i,"position");s!==void 0&&t.push(s)}if(e.R!==void 0&&Object.keys(e.R.curves).length>0){let s=this.generateRotationTrack(e.modelName,e.R.curves,e.preRotation,e.postRotation,e.eulerOrder,e.initialRotation);s!==void 0&&t.push(s)}if(e.S!==void 0&&Object.keys(e.S.curves).length>0){let s=this.generateVectorTrack(e.modelName,e.S.curves,r,"scale");s!==void 0&&t.push(s)}if(e.DeformPercent!==void 0){let s=this.generateMorphTrack(e);s!==void 0&&t.push(s)}return t}generateVectorTrack(e,t,i,r){let s=this.getTimesForAllAxes(t),o=this.getKeyframeTrackValues(s,t,i);return new $r(e+"."+r,s,o)}generateRotationTrack(e,t,i,r,s,o){let a,c;if(t.x!==void 0||t.y!==void 0||t.z!==void 0){let f=this.getTimesForAllAxes(t);if(f.length>0){let d=o||[0,0,0],_=this.synchronizeCurve(t.x,f,d[0]),g=this.synchronizeCurve(t.y,f,d[1]),x=this.synchronizeCurve(t.z,f,d[2]),E=this.interpolateRotations(_,g,x,s);a=E[0],c=E[1]}}let l=Ul(0);i!==void 0&&(i=i.map(mn.degToRad),i.push(l),i=new vn().fromArray(i),i=new Tt().setFromEuler(i)),r!==void 0&&(r=r.map(mn.degToRad),r.push(l),r=new vn().fromArray(r),r=new Tt().setFromEuler(r).invert());let u=new Tt,p=new vn,h=[];if(!(!c||!a)){for(let f=0;f<c.length;f+=3)p.set(c[f],c[f+1],c[f+2],s),u.setFromEuler(p),i!==void 0&&u.premultiply(i),r!==void 0&&u.multiply(r),f>2&&new Tt().fromArray(h,(f-3)/3*4).dot(u)<0&&u.set(-u.x,-u.y,-u.z,-u.w),u.toArray(h,f/3*4);return new fr(e+".quaternion",a,h)}}generateMorphTrack(e){let t=e.DeformPercent.curves.morph,i=t.values.map(function(s){return s/100}),r=Bn.getObjectByName(e.modelName).morphTargetDictionary[e.morphName];return new hr(e.modelName+".morphTargetInfluences["+r+"]",t.times,i)}getTimesForAllAxes(e){let t=[];if(e.x!==void 0&&(t=t.concat(e.x.times)),e.y!==void 0&&(t=t.concat(e.y.times)),e.z!==void 0&&(t=t.concat(e.z.times)),t=t.sort(function(i,r){return i-r}),t.length>1){let i=1,r=t[0];for(let s=1;s<t.length;s++){let o=t[s];o!==r&&(t[i]=o,r=o,i++)}t=t.slice(0,i)}return t}getKeyframeTrackValues(e,t,i){let r=i,s=[],o=-1,a=-1,c=-1;return e.forEach(function(l){if(t.x&&(o=t.x.times.indexOf(l)),t.y&&(a=t.y.times.indexOf(l)),t.z&&(c=t.z.times.indexOf(l)),o!==-1){let u=t.x.values[o];s.push(u),r[0]=u}else s.push(r[0]);if(a!==-1){let u=t.y.values[a];s.push(u),r[1]=u}else s.push(r[1]);if(c!==-1){let u=t.z.values[c];s.push(u),r[2]=u}else s.push(r[2])}),s}synchronizeCurve(e,t,i){if(e===void 0)return{times:t,values:t.map(()=>i)};if(e.times.length===t.length)return e;let r=[];for(let s=0;s<t.length;s++)r.push(this.sampleCurveValue(e,t[s],i));return{times:t,values:r}}sampleCurveValue(e,t,i){let r=e.times,s=e.values;if(t<=r[0])return s[0];if(t>=r[r.length-1])return s[s.length-1];for(let o=0;o<r.length-1;o++)if(t>=r[o]&&t<=r[o+1]){if(r[o]===t)return s[o];let a=(t-r[o])/(r[o+1]-r[o]);return s[o]*(1-a)+s[o+1]*a}return i}interpolateRotations(e,t,i,r){let s=[],o=[];s.push(e.times[0]),o.push(mn.degToRad(e.values[0])),o.push(mn.degToRad(t.values[0])),o.push(mn.degToRad(i.values[0]));for(let a=1;a<e.values.length;a++){let c=[e.values[a-1],t.values[a-1],i.values[a-1]];if(isNaN(c[0])||isNaN(c[1])||isNaN(c[2]))continue;let l=c.map(mn.degToRad),u=[e.values[a],t.values[a],i.values[a]];if(isNaN(u[0])||isNaN(u[1])||isNaN(u[2]))continue;let p=u.map(mn.degToRad),h=[u[0]-c[0],u[1]-c[1],u[2]-c[2]],f=[Math.abs(h[0]),Math.abs(h[1]),Math.abs(h[2])];if(f[0]>=180||f[1]>=180||f[2]>=180){let _=Math.max(...f)/180,g=new vn(...l,r),x=new vn(...p,r),E=new Tt().setFromEuler(g),v=new Tt().setFromEuler(x);E.dot(v)<0&&v.set(-v.x,-v.y,-v.z,-v.w);let b=e.times[a-1],A=e.times[a]-b,S=new Tt,m=new vn;for(let T=0;T<1;T+=1/_)S.copy(E.clone().slerp(v.clone(),T)),s.push(b+T*A),m.setFromQuaternion(S,r),o.push(m.x),o.push(m.y),o.push(m.z)}else s.push(e.times[a]),o.push(mn.degToRad(e.values[a])),o.push(mn.degToRad(t.values[a])),o.push(mn.degToRad(i.values[a]))}return[s,o]}},ix=class{getPrevNode(){return this.nodeStack[this.currentIndent-2]}getCurrentNode(){return this.nodeStack[this.currentIndent-1]}getCurrentProp(){return this.currentProp}pushStack(e){this.nodeStack.push(e),this.currentIndent+=1}popStack(){this.nodeStack.pop(),this.currentIndent-=1}setCurrentProp(e,t){this.currentProp=e,this.currentPropName=t}parse(e){this.currentIndent=0,this.allNodes=Object.create(null),this.nodeStack=[],this.currentProp=[],this.currentPropName="";let t=this,i=e.split(/[\r\n]+/);return i.forEach(function(r,s){let o=r.match(/^[\s\t]*;/),a=r.match(/^[\s\t]*$/);if(o||a)return;let c=r.match("^\\t{"+t.currentIndent+"}(\\w+):(.*){",""),l=r.match("^\\t{"+t.currentIndent+"}(\\w+):[\\s\\t\\r\\n](.*)"),u=r.match("^\\t{"+(t.currentIndent-1)+"}}");c?t.parseNodeBegin(r,c):l?t.parseNodeProperty(r,l,i[++s]):u?t.popStack():r.match(/^[^\s\t}]/)&&t.parseNodePropertyContinued(r)}),this.allNodes}parseNodeBegin(e,t){let i=t[1].trim().replace(/^"/,"").replace(/"$/,""),r=t[2].split(",").map(function(c){return c.trim().replace(/^"/,"").replace(/"$/,"")}),s=Object.create(null);s.name=i;let o=this.parseNodeAttr(r),a=this.getCurrentNode();this.currentIndent===0?this.allNodes[i]=s:i in a?(i==="PoseNode"?a.PoseNode.push(s):a[i].id!==void 0&&(a[i]=Object.create(null),a[i][a[i].id]=a[i]),o.id!==""&&(a[i][o.id]=s)):typeof o.id=="number"?(a[i]=Object.create(null),a[i][o.id]=s):i!=="Properties70"&&(i==="PoseNode"?a[i]=[s]:a[i]=s),typeof o.id=="number"&&(s.id=o.id),o.name!==""&&(s.attrName=o.name),o.type!==""&&(s.attrType=o.type),this.pushStack(s)}parseNodeAttr(e){let t=e[0];e[0]!==""&&(t=parseInt(e[0]),isNaN(t)&&(t=e[0]));let i="",r="";return e.length>1&&(i=e[1].replace(/^(\w+)::/,""),r=e[2]),{id:t,name:i,type:r}}parseNodeProperty(e,t,i){let r=t[1].replace(/^"/,"").replace(/"$/,"").trim(),s=t[2].replace(/^"/,"").replace(/"$/,"").trim();r==="Content"&&s===","&&(s=i.replace(/"/g,"").replace(/,$/,"").trim());let o=this.getCurrentNode();if(o.name==="Properties70"){this.parseNodeSpecialProperty(e,r,s);return}if(r==="C"){let c=s.split(",").slice(1),l=parseInt(c[0]),u=parseInt(c[1]),p=s.split(",").slice(3);p=p.map(function(h){return h.trim().replace(/^"/,"")}),r="connections",s=[l,u],GF(s,p),o[r]===void 0&&(o[r]=[])}r==="Node"&&(o.id=s),r in o&&Array.isArray(o[r])?o[r].push(s):r!=="a"?o[r]=s:o.a=s,this.setCurrentProp(o,r),r==="a"&&s.slice(-1)!==","&&(o.a=Qg(s))}parseNodePropertyContinued(e){let t=this.getCurrentNode();t.a+=e,e.slice(-1)!==","&&(t.a=Qg(t.a))}parseNodeSpecialProperty(e,t,i){let r=i.split('",').map(function(u){return u.trim().replace(/^\"/,"").replace(/\s/,"_")}),s=r[0],o=r[1],a=r[2],c=r[3],l=r[4];switch(o){case"int":case"enum":case"bool":case"ULongLong":case"double":case"Number":case"FieldOfView":l=parseFloat(l);break;case"Color":case"ColorRGB":case"Vector3D":case"Lcl_Translation":case"Lcl_Rotation":case"Lcl_Scaling":l=Qg(l);break}this.getPrevNode()[s]={type:o,type2:a,flag:c,value:l},this.setCurrentProp(this.getPrevNode(),s)}},rx=class{parse(e){let t=new _f(e);t.skip(23);let i=t.getUint32();if(i<6400)throw new Error("THREE.FBXLoader: FBX version not supported, FileVersion: "+i);let r=Object.create(null);for(;!this.endOfContent(t);){let s=this.parseNode(t,i);s!==null&&(r[s.name]=s)}return r}endOfContent(e){return e.size()%16===0?(e.getOffset()+160+16&-16)>=e.size():e.getOffset()+160+16>=e.size()}parseNode(e,t){let i=Object.create(null),r=t>=7500?e.getUint64():e.getUint32(),s=t>=7500?e.getUint64():e.getUint32();t>=7500?e.getUint64():e.getUint32();let o=e.getUint8(),a=e.getString(o);if(r===0)return null;let c=[];for(let h=0;h<s;h++)c.push(this.parseProperty(e));let l=c.length>0?c[0]:"",u=c.length>1?c[1]:"",p=c.length>2?c[2]:"";for(i.singleProperty=s===1&&e.getOffset()===r;r>e.getOffset();){let h=this.parseNode(e,t);h!==null&&this.parseSubNode(a,i,h)}return i.propertyList=c,typeof l=="number"&&(i.id=l),u!==""&&(i.attrName=u),p!==""&&(i.attrType=p),a!==""&&(i.name=a),i}parseSubNode(e,t,i){if(i.singleProperty===!0){let r=i.propertyList[0];Array.isArray(r)?(t[i.name]=i,i.a=r):t[i.name]=r}else if(e==="Connections"&&i.name==="C"){let r=[];i.propertyList.forEach(function(s,o){o!==0&&r.push(s)}),t.connections===void 0&&(t.connections=[]),t.connections.push(r)}else if(i.name==="Properties70")Object.keys(i).forEach(function(s){t[s]=i[s]});else if(e==="Properties70"&&i.name==="P"){let r=i.propertyList[0],s=i.propertyList[1],o=i.propertyList[2],a=i.propertyList[3],c;r.indexOf("Lcl ")===0&&(r=r.replace("Lcl ","Lcl_")),s.indexOf("Lcl ")===0&&(s=s.replace("Lcl ","Lcl_")),s==="Color"||s==="ColorRGB"||s==="Vector"||s==="Vector3D"||s.indexOf("Lcl_")===0?c=[i.propertyList[4],i.propertyList[5],i.propertyList[6]]:c=i.propertyList[4],t[r]={type:s,type2:o,flag:a,value:c}}else t[i.name]===void 0?typeof i.id=="number"?(t[i.name]=Object.create(null),t[i.name][i.id]=i):t[i.name]=i:i.name==="PoseNode"?(Array.isArray(t[i.name])||(t[i.name]=[t[i.name]]),t[i.name].push(i)):t[i.name][i.id]===void 0&&(t[i.name][i.id]=i)}parseProperty(e){let t=e.getString(1),i;switch(t){case"C":return e.getBoolean();case"D":return e.getFloat64();case"F":return e.getFloat32();case"I":return e.getInt32();case"L":return e.getInt64();case"R":return i=e.getUint32(),e.getArrayBuffer(i);case"S":return i=e.getUint32(),e.getString(i);case"Y":return e.getInt16();case"b":case"c":case"d":case"f":case"i":case"l":let r=e.getUint32(),s=e.getUint32(),o=e.getUint32();if(s===0)switch(t){case"b":case"c":return e.getBooleanArray(r);case"d":return e.getFloat64Array(r);case"f":return e.getFloat32Array(r);case"i":return e.getInt32Array(r);case"l":return e.getInt64Array(r)}let a=t==="b"||t==="c"?1:t==="f"||t==="i"?4:8,c=new Uint8Array(e.getArrayBuffer(o)),l=new Uint8Array(r*a),u=Dw(c,{out:l}),p=new _f(u.buffer);switch(t){case"b":case"c":return p.getBooleanArray(r);case"d":return p.getFloat64Array(r);case"f":return p.getFloat32Array(r);case"i":return p.getInt32Array(r);case"l":return p.getInt64Array(r)}break;default:throw new Error("THREE.FBXLoader: Unknown property type "+t)}}},_f=class{constructor(e,t){this.dv=new DataView(e),this.offset=0,this.littleEndian=t!==void 0?t:!0,this._textDecoder=new TextDecoder}getOffset(){return this.offset}size(){return this.dv.buffer.byteLength}skip(e){this.offset+=e}getBoolean(){return(this.getUint8()&1)===1}getBooleanArray(e){let t=[];for(let i=0;i<e;i++)t.push(this.getBoolean());return t}getUint8(){let e=this.dv.getUint8(this.offset);return this.offset+=1,e}getInt16(){let e=this.dv.getInt16(this.offset,this.littleEndian);return this.offset+=2,e}getInt32(){let e=this.dv.getInt32(this.offset,this.littleEndian);return this.offset+=4,e}getInt32Array(e){let t=[];for(let i=0;i<e;i++)t.push(this.getInt32());return t}getUint32(){let e=this.dv.getUint32(this.offset,this.littleEndian);return this.offset+=4,e}getInt64(){let e,t;return this.littleEndian?(e=this.getUint32(),t=this.getUint32()):(t=this.getUint32(),e=this.getUint32()),t&2147483648?(t=~t&4294967295,e=~e&4294967295,e===4294967295&&(t=t+1&4294967295),e=e+1&4294967295,-(t*4294967296+e)):t*4294967296+e}getInt64Array(e){let t=[];for(let i=0;i<e;i++)t.push(this.getInt64());return t}getUint64(){let e,t;return this.littleEndian?(e=this.getUint32(),t=this.getUint32()):(t=this.getUint32(),e=this.getUint32()),t*4294967296+e}getFloat32(){let e=this.dv.getFloat32(this.offset,this.littleEndian);return this.offset+=4,e}getFloat32Array(e){let t=[];for(let i=0;i<e;i++)t.push(this.getFloat32());return t}getFloat64(){let e=this.dv.getFloat64(this.offset,this.littleEndian);return this.offset+=8,e}getFloat64Array(e){let t=[];for(let i=0;i<e;i++)t.push(this.getFloat64());return t}getArrayBuffer(e){let t=this.dv.buffer.slice(this.offset,this.offset+e);return this.offset+=e,t}getString(e){let t=this.offset,i=new Uint8Array(this.dv.buffer,t,e);this.skip(e);let r=i.indexOf(0);return r>=0&&(i=new Uint8Array(this.dv.buffer,t,r)),this._textDecoder.decode(i)}};function kF(n){let e="Kaydara FBX Binary  \0";return n.byteLength>=e.length&&e===Bw(n,0,e.length)}function BF(n){let e=["K","a","y","d","a","r","a","\\","F","B","X","\\","B","i","n","a","r","y","\\","\\"],t=0;function i(r){let s=n[r-1];return n=n.slice(t+r),t++,s}for(let r=0;r<e.length;++r)if(i(1)===e[r])return!1;return!0}function Uw(n){let e=/FBXVersion: (\d+)/,t=n.match(e);if(t)return parseInt(t[1]);throw new Error("THREE.FBXLoader: Cannot find the version number for the file given.")}function Zg(n){return n/46186158e3}var zF=[];function xf(n,e,t,i){let r;switch(i.mappingType){case"ByPolygonVertex":r=n;break;case"ByPolygon":r=e;break;case"ByVertice":r=t;break;case"AllSame":r=i.indices[0];break;default:console.warn("THREE.FBXLoader: unknown attribute mapping type "+i.mappingType)}i.referenceType==="IndexToDirect"&&(r=i.indices[r]);let s=r*i.dataSize,o=s+i.dataSize;return VF(zF,i.buffer,s,o)}var Jg=new vn,Ka=new O;function kw(n){let e=new Re,t=new Re,i=new Re,r=new Re,s=new Re,o=new Re,a=new Re,c=new Re,l=new Re,u=new Re,p=new Re,h=new Re,f=n.inheritType?n.inheritType:0;n.translation&&e.setPosition(Ka.fromArray(n.translation));let d=Ul(0);if(n.preRotation){let D=n.preRotation.map(mn.degToRad);D.push(d),t.makeRotationFromEuler(Jg.fromArray(D))}if(n.rotation){let D=n.rotation.map(mn.degToRad);D.push(n.eulerOrder||d),i.makeRotationFromEuler(Jg.fromArray(D))}if(n.postRotation){let D=n.postRotation.map(mn.degToRad);D.push(d),r.makeRotationFromEuler(Jg.fromArray(D)),r.invert()}n.scale&&s.scale(Ka.fromArray(n.scale)),n.scalingOffset&&a.setPosition(Ka.fromArray(n.scalingOffset)),n.scalingPivot&&o.setPosition(Ka.fromArray(n.scalingPivot)),n.rotationOffset&&c.setPosition(Ka.fromArray(n.rotationOffset)),n.rotationPivot&&l.setPosition(Ka.fromArray(n.rotationPivot)),n.parentMatrixWorld&&(p.copy(n.parentMatrix),u.copy(n.parentMatrixWorld));let _=t.clone().multiply(i).multiply(r),g=new Re;g.extractRotation(u);let x=new Re;x.copyPosition(u);let E=x.clone().invert().multiply(u),v=g.clone().invert().multiply(E),b=s,A=new Re;if(f===0)A.copy(g).multiply(_).multiply(v).multiply(b);else if(f===1)A.copy(g).multiply(v).multiply(_).multiply(b);else{let k=new Re().scale(new O().setFromMatrixScale(p)).clone().invert(),F=v.clone().multiply(k);A.copy(g).multiply(_).multiply(F).multiply(b)}let S=l.clone().invert(),m=o.clone().invert(),T=e.clone().multiply(c).multiply(l).multiply(t).multiply(i).multiply(r).multiply(S).multiply(a).multiply(o).multiply(s).multiply(m),P=new Re().copyPosition(T),C=u.clone().multiply(P);return h.copyPosition(C),T=h.clone().multiply(A),T.premultiply(u.invert()),T}function Ul(n){n=n||0;let e=["ZYX","YZX","XZY","ZXY","YXZ","XYZ"];return n===6?(console.warn("THREE.FBXLoader: unsupported Euler Order: Spherical XYZ. Animations and rotations may be incorrect."),e[0]):e[n]}function Qg(n){return n.split(",").map(function(t){return parseFloat(t)})}function Bw(n,e,t){return e===void 0&&(e=0),t===void 0&&(t=n.byteLength),new TextDecoder().decode(new Uint8Array(n,e,t))}function GF(n,e){for(let t=0,i=n.length,r=e.length;t<r;t++,i++)n[i]=e[t]}function VF(n,e,t,i){for(let r=t,s=0;r<i;r++,s++)n[s]=e[r];return n}var sx=["glb","gltf","obj","stl","ply","fbx"],zw="#8899bb",Y_e={id:Rd.pluginId,activate(n){n.ui.registerPanel({id:"model3d",label:"3D Viewer",mount(e,t){let i=Tf(Rd,t.host),r=!1,s=0,o="",a=null,c=null,l=null,u={vertices:0,triangles:0},p=[],h=[],f=50;function d(){C.disabled=p.length===0,D.disabled=h.length===0}function _(M){p.push(M),p.length>f&&p.shift(),h.length=0,d()}function g(){let M=p.pop();if(!M){Ye("Nothing to undo.");return}M.revert(),h.push(M),d(),Ye(`Undid: ${M.label}. Ctrl+Z again for the previous change.`)}function x(){let M=h.pop();if(!M){Ye("Nothing to redo.");return}M.apply(),p.push(M),d(),Ye(`Redid: ${M.label}.`)}function E(M,N){M.position.copy(N.position),M.quaternion.copy(N.quaternion),M.scale.copy(N.scale)}let v=document.createElement("div");v.className="model3d-panel";let b=document.createElement("div");b.className="model3d-toolbar";let A=document.createElement("button");A.type="button",A.textContent="Open model";let S=document.createElement("input");S.type="file",S.accept=sx.map(M=>`.${M}`).join(","),S.hidden=!0,S.setAttribute("aria-label","3D model file"),A.onclick=()=>S.click(),S.onchange=()=>{let M=S.files?.[0];M&&zt(M)};let m=document.createElement("button");m.type="button",m.textContent="Send view to chat",m.onclick=()=>{ge()};let T=document.createElement("button");T.type="button",T.textContent="Store on server",T.onclick=()=>{$e()};let P=document.createElement("button");P.type="button",P.textContent="Reset view",P.onclick=()=>G();let C=document.createElement("button");C.type="button",C.textContent="Undo",C.disabled=!0,C.onclick=()=>g();let D=document.createElement("button");D.type="button",D.textContent="Redo",D.disabled=!0,D.onclick=()=>x();let k=[{mode:"translate",label:"Move"},{mode:"rotate",label:"Rotate"},{mode:"scale",label:"Scale"}],F=[],B=document.createElement("div");B.className="model3d-modes";for(let M of k){let N=document.createElement("button");N.type="button",N.textContent=M.label,N.onclick=()=>{Fe.setMode(M.mode);for(let Z of F)Z.classList.remove("model3d-active");N.classList.add("model3d-active")},F.push(N),B.append(N)}F[0].classList.add("model3d-active");let H=document.createElement("input");H.type="color",H.value=zw,H.setAttribute("aria-label","Material color");let Y=document.createElement("button");Y.type="button",Y.textContent="Apply color",Y.onclick=()=>_i(H.value);let $=document.createElement("input");$.type="checkbox",$.id="model3d-wireframe";let ee=document.createElement("label");ee.htmlFor="model3d-wireframe",ee.textContent="Wireframe",$.onchange=()=>vi($.checked);let q=document.createElement("output");q.className="model3d-status",q.setAttribute("aria-live","polite"),b.append(A,m,T,P,C,D,B,H,Y,ee,$),v.append(b);let ie=document.createElement("div");ie.className="model3d-view";let he=document.createElement("div");he.className="model3d-stats",v.append(ie,he,q),e.append(v);let me=new Wc,Pe=new _n(50,1,.1,2e3),re=new O(6,4,8);Pe.position.copy(re);let le=new Yh({antialias:!0,alpha:!0,preserveDrawingBuffer:!0});le.setPixelRatio(Math.min(window.devicePixelRatio,2)),ie.append(le.domElement);let Te=new ef(Pe,le.domElement);Te.enableDamping=!0;let Fe=new of(Pe,le.domElement),ye=null;Fe.addEventListener("dragging-changed",M=>{if(Te.enabled=!M.value,M.value)l&&(ye={object:l,position:l.position.clone(),quaternion:l.quaternion.clone(),scale:l.scale.clone()});else{let N=ye;if(ye=null,N){let Z=N.object,W={position:Z.position.clone(),quaternion:Z.quaternion.clone(),scale:Z.scale.clone()};(!Z.position.equals(N.position)||!Z.quaternion.equals(N.quaternion)||!Z.scale.equals(N.scale))&&_({label:"object transform",apply:()=>E(Z,W),revert:()=>E(Z,N)})}}}),me.add(Fe.getHelper()),me.add(new ul(16777215,1118481,1));let Ke=new bs(16777215,1.6);Ke.position.set(5,8,5),me.add(Ke);let Zt=new dl(12,24);me.add(Zt);let Ve=new Ro,bt=new Ne;le.domElement.addEventListener("pointerdown",M=>yi(M));function Ft(){let M=ie.clientWidth||320,N=ie.clientHeight||240;le.setSize(M,N,!1),Pe.aspect=M/N,Pe.updateProjectionMatrix()}let mt=new ResizeObserver(Ft);mt.observe(ie),Ft();function Mn(){r||(Te.update(),le.render(me,Pe),s=requestAnimationFrame(Mn))}s=requestAnimationFrame(Mn);function Ye(M,N=!1){q.textContent=M,q.classList.toggle("model3d-problem",N)}function yi(M){if(!c)return;let N=le.domElement.getBoundingClientRect();bt.x=(M.clientX-N.left)/N.width*2-1,bt.y=-((M.clientY-N.top)/N.height)*2+1,Ve.setFromCamera(bt,Pe);let W=Ve.intersectObject(c,!0).find(se=>se.object instanceof de);W?(Fe.attach(W.object),l=W.object):(Fe.detach(),l=null)}function Bt(){return new ys({color:zw,metalness:.1,roughness:.6})}function Pi(M){u.vertices=0,u.triangles=0,M.traverse(N=>{if(!(N instanceof de))return;let Z=N.geometry;if(!Z)return;let W=Z.getAttribute("position");W&&(u.vertices+=W.count);let se=Z.getIndex(),ue=se?se.count:W?W.count:0;u.triangles+=Math.floor(ue/3)})}function Rn(M){let N=[],Z=new Set;return M.traverse(W=>{if(!(W instanceof de))return;let se=W.material,ue=Array.isArray(se)?se:se?[se]:[];for(let Q of ue){let ne=Q;if(!ne.color)continue;let fe=`#${ne.color.getHexString()}`;Z.has(fe)||(Z.add(fe),N.push({name:ne.name??`material-${N.length}`,hex:fe}))}}),N}function jn(M){let N=[];return M.traverse(Z=>{Z instanceof de&&N.push(Z)}),N}function _i(M){if(!c){Ye("Open a model first.",!0);return}let N=[];for(let W of jn(c)){let se=W.material,ue=Array.isArray(se)?se:se?[se]:[];for(let Q of ue){let ne=Q;ne.color&&(N.push({target:ne,before:ne.color.clone()}),ne.color.set(M))}}if(N.length===0){Ye("No colored materials found.",!0);return}let Z=M;_({label:`material color (${N.length})`,apply:()=>{for(let W of N)W.target.color?.set(Z)},revert:()=>{for(let W of N)W.target.color?.copy(W.before)}}),Ye(`Color applied to ${N.length} material${N.length===1?"":"s"}. Undo available.`)}function vi(M){if(!c){Ye("Open a model first.",!0);return}let N=[];for(let Z of jn(c)){let W=Z.material,se=Array.isArray(W)?W:W?[W]:[];for(let ue of se){let Q=ue;typeof Q.wireframe=="boolean"&&(N.push({target:Q,before:Q.wireframe}),Q.wireframe=M)}}if(N.length===0){Ye("No wireframe-capable materials found.",!0);return}_({label:`wireframe ${M?"on":"off"}`,apply:()=>{for(let Z of N)Z.target.wireframe=M},revert:()=>{for(let Z of N)Z.target.wireframe=Z.before}}),Ye(`Wireframe ${M?"on":"off"} (${N.length} material${N.length===1?"":"s"}). Undo available.`)}function G(){Pe.position.copy(re),Te.target.set(0,0,0),Te.update(),Fe.detach(),Ye("View reset.")}function oi(M){M.traverse(N=>{let Z=N;Z.geometry?.dispose();let W=Z.material;if(Array.isArray(W))for(let se of W)se.dispose();else W&&W.dispose()})}function $t(M){let Z="";for(let W=0;W<M.length;W+=32768){let se=M.subarray(W,W+32768);Z+=String.fromCharCode(...se)}return btoa(Z)}async function zt(M){let N=M.name.split(".").pop()?.toLowerCase()??"";if(!sx.includes(N)){Ye(`Unsupported format: ${M.name}. Supported: ${sx.join(", ")}.`,!0);return}Ye(`Loading ${M.name}\u2026`);let Z=await M.arrayBuffer(),W=null;try{if(N==="glb"||N==="gltf"){let te=URL.createObjectURL(M);try{W=await new Promise((oe,pe)=>{new cf().load(te,_e=>oe(_e.scene),void 0,pe)})}finally{URL.revokeObjectURL(te)}}else N==="obj"?W=new ff().parse(new TextDecoder().decode(Z)):N==="stl"?W=new de(new df().parse(Z),Bt()):N==="ply"?W=new de(new mf().parse(Z),Bt()):N==="fbx"&&(W=new yf().parse(Z,""))}catch(te){if(t.signal.aborted)return;Ye(`Failed to parse ${M.name}: ${String(te)}`,!0);return}if(!W||t.signal.aborted)return;c&&(me.remove(c),oi(c),c=null);let se=new Wn;se.add(W);let ue=new ri().setFromObject(se),Q=ue.getSize(new O),fe=4/(Math.max(Q.x,Q.y,Q.z)||1);se.scale.setScalar(fe);let Le=ue.getCenter(new O).multiplyScalar(fe);se.position.sub(Le),me.add(se),c=se,a=M,o=N,Pi(se);let U=jn(se)[0];U&&(Fe.attach(U),l=U),he.textContent=`${M.name} \xB7 ${u.vertices.toLocaleString()} vertices \xB7 ${u.triangles.toLocaleString()} triangles`,Ye(`Loaded ${M.name} (${u.triangles.toLocaleString()} triangles). Drag to orbit, click a mesh to move/rotate/scale it.`),i.invoke("model.register",{name:M.name,format:N,sizeBytes:M.size}).then(te=>{!t.signal.aborted&&te.ok&&Ye(`Loaded ${M.name} \xB7 registered server-side (${te.modelId}).`)}).catch(()=>{})}async function ge(){if(!c||!a){Ye("Open a model first.",!0);return}le.render(me,Pe);let N=le.domElement.toDataURL("image/png").slice(22),Z=new ri().setFromObject(c),W={cameraPosition:Pe.position.toArray(),cameraTarget:Te.target.toArray(),boundingBox:{min:Z.min.toArray(),max:Z.max.toArray()},vertexCount:u.vertices,triangleCount:u.triangles,materialColors:Rn(c).slice(0,32)};m.disabled=!0;try{let se=await i.invoke("model.snapshot.submit",{name:a.name,format:o,pngBase64:N,metadata:W});if(t.signal.aborted)return;se.ok?Ye("View captured. Now say \xAB look at the model \xBB (or \xAB regarde le mod\xE8le \xBB) and the agent will see it from this angle."):Ye(`Capture failed: ${se.error??"unknown error"}`,!0)}catch(se){t.signal.aborted||Ye(`Capture failed: ${String(se)}`,!0)}finally{m.disabled=!1}}let ln=6;async function $e(){if(!a){Ye("Open a model first.",!0);return}if(a.size>ln*1024*1024){Ye(`File is ${(a.size/1024/1024).toFixed(1)} MiB \u2014 above the ${ln} MiB server cap. It stays on this machine only.`,!0);return}T.disabled=!0;try{let M=new Uint8Array(await a.arrayBuffer()),N=await i.invoke("model.upload",{name:a.name,format:o,sizeBytes:a.size,dataBase64:$t(M)});if(t.signal.aborted)return;N.stored?Ye(`Stored on the server (${N.modelId}) \u2014 reopenable from any device with access to this OpenClaw installation.`):Ye(`Server storage failed: ${N.error??"unknown error"}`,!0)}catch(M){t.signal.aborted||Ye(`Server storage failed: ${String(M)}`,!0)}finally{T.disabled=!1}}ie.addEventListener("dragover",M=>{M.preventDefault(),ie.classList.add("model3d-drop")}),ie.addEventListener("dragleave",()=>ie.classList.remove("model3d-drop")),ie.addEventListener("drop",M=>{M.preventDefault(),ie.classList.remove("model3d-drop");let N=M.dataTransfer?.files?.[0];N&&zt(N)});let Je=M=>{let N=M.target;if(N instanceof HTMLInputElement||N instanceof HTMLTextAreaElement||!M.ctrlKey&&!M.metaKey)return;let Z=M.key.toLowerCase();Z==="z"?(M.preventDefault(),M.shiftKey?x():g()):Z==="y"&&(M.preventDefault(),x())};document.addEventListener("keydown",Je),Ye("Open a .glb, .gltf, .obj, .stl, .ply or .fbx file (button or drag & drop). Ctrl+Z / Ctrl+Y undo and redo edits.");let L={...t};return{update(M){Object.assign(L,M)},focus(){A.focus()},dispose(){r=!0,cancelAnimationFrame(s),document.removeEventListener("keydown",Je),mt.disconnect(),Te.dispose(),Fe.dispose(),c&&oi(c),le.dispose(),v.remove()}}}})}};export{Y_e as default};
