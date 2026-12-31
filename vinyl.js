(function(){"use strict";function ev(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var cu={exports:{}},pa={},uu={exports:{}},Ct={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ih;function tv(){if(Ih)return Ct;Ih=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),c=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),m=Symbol.iterator;function v(F){return F===null||typeof F!="object"?null:(F=m&&F[m]||F["@@iterator"],typeof F=="function"?F:null)}var x={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,E={};function S(F,ie,Ne){this.props=F,this.context=ie,this.refs=E,this.updater=Ne||x}S.prototype.isReactComponent={},S.prototype.setState=function(F,ie){if(typeof F!="object"&&typeof F!="function"&&F!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,F,ie,"setState")},S.prototype.forceUpdate=function(F){this.updater.enqueueForceUpdate(this,F,"forceUpdate")};function y(){}y.prototype=S.prototype;function I(F,ie,Ne){this.props=F,this.context=ie,this.refs=E,this.updater=Ne||x}var w=I.prototype=new y;w.constructor=I,M(w,S.prototype),w.isPureReactComponent=!0;var T=Array.isArray,z=Object.prototype.hasOwnProperty,L={current:null},U={key:!0,ref:!0,__self:!0,__source:!0};function O(F,ie,Ne){var ee,pe={},Ee=null,_e=null;if(ie!=null)for(ee in ie.ref!==void 0&&(_e=ie.ref),ie.key!==void 0&&(Ee=""+ie.key),ie)z.call(ie,ee)&&!U.hasOwnProperty(ee)&&(pe[ee]=ie[ee]);var Le=arguments.length-2;if(Le===1)pe.children=Ne;else if(1<Le){for(var Be=Array(Le),Ce=0;Ce<Le;Ce++)Be[Ce]=arguments[Ce+2];pe.children=Be}if(F&&F.defaultProps)for(ee in Le=F.defaultProps,Le)pe[ee]===void 0&&(pe[ee]=Le[ee]);return{$$typeof:s,type:F,key:Ee,ref:_e,props:pe,_owner:L.current}}function P(F,ie){return{$$typeof:s,type:F.type,key:ie,ref:F.ref,props:F.props,_owner:F._owner}}function C(F){return typeof F=="object"&&F!==null&&F.$$typeof===s}function B(F){var ie={"=":"=0",":":"=2"};return"$"+F.replace(/[=:]/g,function(Ne){return ie[Ne]})}var J=/\/+/g;function q(F,ie){return typeof F=="object"&&F!==null&&F.key!=null?B(""+F.key):ie.toString(36)}function W(F,ie,Ne,ee,pe){var Ee=typeof F;(Ee==="undefined"||Ee==="boolean")&&(F=null);var _e=!1;if(F===null)_e=!0;else switch(Ee){case"string":case"number":_e=!0;break;case"object":switch(F.$$typeof){case s:case e:_e=!0}}if(_e)return _e=F,pe=pe(_e),F=ee===""?"."+q(_e,0):ee,T(pe)?(Ne="",F!=null&&(Ne=F.replace(J,"$&/")+"/"),W(pe,ie,Ne,"",function(Ce){return Ce})):pe!=null&&(C(pe)&&(pe=P(pe,Ne+(!pe.key||_e&&_e.key===pe.key?"":(""+pe.key).replace(J,"$&/")+"/")+F)),ie.push(pe)),1;if(_e=0,ee=ee===""?".":ee+":",T(F))for(var Le=0;Le<F.length;Le++){Ee=F[Le];var Be=ee+q(Ee,Le);_e+=W(Ee,ie,Ne,Be,pe)}else if(Be=v(F),typeof Be=="function")for(F=Be.call(F),Le=0;!(Ee=F.next()).done;)Ee=Ee.value,Be=ee+q(Ee,Le++),_e+=W(Ee,ie,Ne,Be,pe);else if(Ee==="object")throw ie=String(F),Error("Objects are not valid as a React child (found: "+(ie==="[object Object]"?"object with keys {"+Object.keys(F).join(", ")+"}":ie)+"). If you meant to render a collection of children, use an array instead.");return _e}function se(F,ie,Ne){if(F==null)return F;var ee=[],pe=0;return W(F,ee,"","",function(Ee){return ie.call(Ne,Ee,pe++)}),ee}function H(F){if(F._status===-1){var ie=F._result;ie=ie(),ie.then(function(Ne){(F._status===0||F._status===-1)&&(F._status=1,F._result=Ne)},function(Ne){(F._status===0||F._status===-1)&&(F._status=2,F._result=Ne)}),F._status===-1&&(F._status=0,F._result=ie)}if(F._status===1)return F._result.default;throw F._result}var te={current:null},V={transition:null},ae={ReactCurrentDispatcher:te,ReactCurrentBatchConfig:V,ReactCurrentOwner:L};function Q(){throw Error("act(...) is not supported in production builds of React.")}return Ct.Children={map:se,forEach:function(F,ie,Ne){se(F,function(){ie.apply(this,arguments)},Ne)},count:function(F){var ie=0;return se(F,function(){ie++}),ie},toArray:function(F){return se(F,function(ie){return ie})||[]},only:function(F){if(!C(F))throw Error("React.Children.only expected to receive a single React element child.");return F}},Ct.Component=S,Ct.Fragment=t,Ct.Profiler=o,Ct.PureComponent=I,Ct.StrictMode=r,Ct.Suspense=d,Ct.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ae,Ct.act=Q,Ct.cloneElement=function(F,ie,Ne){if(F==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+F+".");var ee=M({},F.props),pe=F.key,Ee=F.ref,_e=F._owner;if(ie!=null){if(ie.ref!==void 0&&(Ee=ie.ref,_e=L.current),ie.key!==void 0&&(pe=""+ie.key),F.type&&F.type.defaultProps)var Le=F.type.defaultProps;for(Be in ie)z.call(ie,Be)&&!U.hasOwnProperty(Be)&&(ee[Be]=ie[Be]===void 0&&Le!==void 0?Le[Be]:ie[Be])}var Be=arguments.length-2;if(Be===1)ee.children=Ne;else if(1<Be){Le=Array(Be);for(var Ce=0;Ce<Be;Ce++)Le[Ce]=arguments[Ce+2];ee.children=Le}return{$$typeof:s,type:F.type,key:pe,ref:Ee,props:ee,_owner:_e}},Ct.createContext=function(F){return F={$$typeof:c,_currentValue:F,_currentValue2:F,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},F.Provider={$$typeof:l,_context:F},F.Consumer=F},Ct.createElement=O,Ct.createFactory=function(F){var ie=O.bind(null,F);return ie.type=F,ie},Ct.createRef=function(){return{current:null}},Ct.forwardRef=function(F){return{$$typeof:f,render:F}},Ct.isValidElement=C,Ct.lazy=function(F){return{$$typeof:g,_payload:{_status:-1,_result:F},_init:H}},Ct.memo=function(F,ie){return{$$typeof:h,type:F,compare:ie===void 0?null:ie}},Ct.startTransition=function(F){var ie=V.transition;V.transition={};try{F()}finally{V.transition=ie}},Ct.unstable_act=Q,Ct.useCallback=function(F,ie){return te.current.useCallback(F,ie)},Ct.useContext=function(F){return te.current.useContext(F)},Ct.useDebugValue=function(){},Ct.useDeferredValue=function(F){return te.current.useDeferredValue(F)},Ct.useEffect=function(F,ie){return te.current.useEffect(F,ie)},Ct.useId=function(){return te.current.useId()},Ct.useImperativeHandle=function(F,ie,Ne){return te.current.useImperativeHandle(F,ie,Ne)},Ct.useInsertionEffect=function(F,ie){return te.current.useInsertionEffect(F,ie)},Ct.useLayoutEffect=function(F,ie){return te.current.useLayoutEffect(F,ie)},Ct.useMemo=function(F,ie){return te.current.useMemo(F,ie)},Ct.useReducer=function(F,ie,Ne){return te.current.useReducer(F,ie,Ne)},Ct.useRef=function(F){return te.current.useRef(F)},Ct.useState=function(F){return te.current.useState(F)},Ct.useSyncExternalStore=function(F,ie,Ne){return te.current.useSyncExternalStore(F,ie,Ne)},Ct.useTransition=function(){return te.current.useTransition()},Ct.version="18.3.1",Ct}var Uh;function fu(){return Uh||(Uh=1,uu.exports=tv()),uu.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Nh;function nv(){if(Nh)return pa;Nh=1;var s=fu(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function c(f,d,h){var g,m={},v=null,x=null;h!==void 0&&(v=""+h),d.key!==void 0&&(v=""+d.key),d.ref!==void 0&&(x=d.ref);for(g in d)r.call(d,g)&&!l.hasOwnProperty(g)&&(m[g]=d[g]);if(f&&f.defaultProps)for(g in d=f.defaultProps,d)m[g]===void 0&&(m[g]=d[g]);return{$$typeof:e,type:f,key:v,ref:x,props:m,_owner:o.current}}return pa.Fragment=t,pa.jsx=c,pa.jsxs=c,pa}var Fh;function iv(){return Fh||(Fh=1,cu.exports=nv()),cu.exports}var rt=iv(),wl={},du={exports:{}},jn={},hu={exports:{}},pu={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Oh;function rv(){return Oh||(Oh=1,(function(s){function e(V,ae){var Q=V.length;V.push(ae);e:for(;0<Q;){var F=Q-1>>>1,ie=V[F];if(0<o(ie,ae))V[F]=ae,V[Q]=ie,Q=F;else break e}}function t(V){return V.length===0?null:V[0]}function r(V){if(V.length===0)return null;var ae=V[0],Q=V.pop();if(Q!==ae){V[0]=Q;e:for(var F=0,ie=V.length,Ne=ie>>>1;F<Ne;){var ee=2*(F+1)-1,pe=V[ee],Ee=ee+1,_e=V[Ee];if(0>o(pe,Q))Ee<ie&&0>o(_e,pe)?(V[F]=_e,V[Ee]=Q,F=Ee):(V[F]=pe,V[ee]=Q,F=ee);else if(Ee<ie&&0>o(_e,Q))V[F]=_e,V[Ee]=Q,F=Ee;else break e}}return ae}function o(V,ae){var Q=V.sortIndex-ae.sortIndex;return Q!==0?Q:V.id-ae.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var c=Date,f=c.now();s.unstable_now=function(){return c.now()-f}}var d=[],h=[],g=1,m=null,v=3,x=!1,M=!1,E=!1,S=typeof setTimeout=="function"?setTimeout:null,y=typeof clearTimeout=="function"?clearTimeout:null,I=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function w(V){for(var ae=t(h);ae!==null;){if(ae.callback===null)r(h);else if(ae.startTime<=V)r(h),ae.sortIndex=ae.expirationTime,e(d,ae);else break;ae=t(h)}}function T(V){if(E=!1,w(V),!M)if(t(d)!==null)M=!0,H(z);else{var ae=t(h);ae!==null&&te(T,ae.startTime-V)}}function z(V,ae){M=!1,E&&(E=!1,y(O),O=-1),x=!0;var Q=v;try{for(w(ae),m=t(d);m!==null&&(!(m.expirationTime>ae)||V&&!B());){var F=m.callback;if(typeof F=="function"){m.callback=null,v=m.priorityLevel;var ie=F(m.expirationTime<=ae);ae=s.unstable_now(),typeof ie=="function"?m.callback=ie:m===t(d)&&r(d),w(ae)}else r(d);m=t(d)}if(m!==null)var Ne=!0;else{var ee=t(h);ee!==null&&te(T,ee.startTime-ae),Ne=!1}return Ne}finally{m=null,v=Q,x=!1}}var L=!1,U=null,O=-1,P=5,C=-1;function B(){return!(s.unstable_now()-C<P)}function J(){if(U!==null){var V=s.unstable_now();C=V;var ae=!0;try{ae=U(!0,V)}finally{ae?q():(L=!1,U=null)}}else L=!1}var q;if(typeof I=="function")q=function(){I(J)};else if(typeof MessageChannel<"u"){var W=new MessageChannel,se=W.port2;W.port1.onmessage=J,q=function(){se.postMessage(null)}}else q=function(){S(J,0)};function H(V){U=V,L||(L=!0,q())}function te(V,ae){O=S(function(){V(s.unstable_now())},ae)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(V){V.callback=null},s.unstable_continueExecution=function(){M||x||(M=!0,H(z))},s.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<V?Math.floor(1e3/V):5},s.unstable_getCurrentPriorityLevel=function(){return v},s.unstable_getFirstCallbackNode=function(){return t(d)},s.unstable_next=function(V){switch(v){case 1:case 2:case 3:var ae=3;break;default:ae=v}var Q=v;v=ae;try{return V()}finally{v=Q}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(V,ae){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var Q=v;v=V;try{return ae()}finally{v=Q}},s.unstable_scheduleCallback=function(V,ae,Q){var F=s.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?F+Q:F):Q=F,V){case 1:var ie=-1;break;case 2:ie=250;break;case 5:ie=1073741823;break;case 4:ie=1e4;break;default:ie=5e3}return ie=Q+ie,V={id:g++,callback:ae,priorityLevel:V,startTime:Q,expirationTime:ie,sortIndex:-1},Q>F?(V.sortIndex=Q,e(h,V),t(d)===null&&V===t(h)&&(E?(y(O),O=-1):E=!0,te(T,Q-F))):(V.sortIndex=ie,e(d,V),M||x||(M=!0,H(z))),V},s.unstable_shouldYield=B,s.unstable_wrapCallback=function(V){var ae=v;return function(){var Q=v;v=ae;try{return V.apply(this,arguments)}finally{v=Q}}}})(pu)),pu}var kh;function sv(){return kh||(kh=1,hu.exports=rv()),hu.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zh;function ov(){if(zh)return jn;zh=1;var s=fu(),e=sv();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(n,i){c(n,i),c(n+"Capture",i)}function c(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var f=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),d=Object.prototype.hasOwnProperty,h=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,g={},m={};function v(n){return d.call(m,n)?!0:d.call(g,n)?!1:h.test(n)?m[n]=!0:(g[n]=!0,!1)}function x(n,i,a,u){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return u?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function M(n,i,a,u){if(i===null||typeof i>"u"||x(n,i,a,u))return!0;if(u)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function E(n,i,a,u,p,_,A){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=u,this.attributeNamespace=p,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=_,this.removeEmptyString=A}var S={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){S[n]=new E(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];S[i]=new E(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){S[n]=new E(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){S[n]=new E(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){S[n]=new E(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){S[n]=new E(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){S[n]=new E(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){S[n]=new E(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){S[n]=new E(n,5,!1,n.toLowerCase(),null,!1,!1)});var y=/[\-:]([a-z])/g;function I(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(y,I);S[i]=new E(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(y,I);S[i]=new E(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(y,I);S[i]=new E(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){S[n]=new E(n,1,!1,n.toLowerCase(),null,!1,!1)}),S.xlinkHref=new E("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){S[n]=new E(n,1,!1,n.toLowerCase(),null,!0,!0)});function w(n,i,a,u){var p=S.hasOwnProperty(i)?S[i]:null;(p!==null?p.type!==0:u||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(M(i,a,p,u)&&(a=null),u||p===null?v(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):p.mustUseProperty?n[p.propertyName]=a===null?p.type===3?!1:"":a:(i=p.attributeName,u=p.attributeNamespace,a===null?n.removeAttribute(i):(p=p.type,a=p===3||p===4&&a===!0?"":""+a,u?n.setAttributeNS(u,i,a):n.setAttribute(i,a))))}var T=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,z=Symbol.for("react.element"),L=Symbol.for("react.portal"),U=Symbol.for("react.fragment"),O=Symbol.for("react.strict_mode"),P=Symbol.for("react.profiler"),C=Symbol.for("react.provider"),B=Symbol.for("react.context"),J=Symbol.for("react.forward_ref"),q=Symbol.for("react.suspense"),W=Symbol.for("react.suspense_list"),se=Symbol.for("react.memo"),H=Symbol.for("react.lazy"),te=Symbol.for("react.offscreen"),V=Symbol.iterator;function ae(n){return n===null||typeof n!="object"?null:(n=V&&n[V]||n["@@iterator"],typeof n=="function"?n:null)}var Q=Object.assign,F;function ie(n){if(F===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);F=i&&i[1]||""}return`
`+F+n}var Ne=!1;function ee(n,i){if(!n||Ne)return"";Ne=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(ue){var u=ue}Reflect.construct(n,[],i)}else{try{i.call()}catch(ue){u=ue}n.call(i.prototype)}else{try{throw Error()}catch(ue){u=ue}n()}}catch(ue){if(ue&&u&&typeof ue.stack=="string"){for(var p=ue.stack.split(`
`),_=u.stack.split(`
`),A=p.length-1,k=_.length-1;1<=A&&0<=k&&p[A]!==_[k];)k--;for(;1<=A&&0<=k;A--,k--)if(p[A]!==_[k]){if(A!==1||k!==1)do if(A--,k--,0>k||p[A]!==_[k]){var X=`
`+p[A].replace(" at new "," at ");return n.displayName&&X.includes("<anonymous>")&&(X=X.replace("<anonymous>",n.displayName)),X}while(1<=A&&0<=k);break}}}finally{Ne=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?ie(n):""}function pe(n){switch(n.tag){case 5:return ie(n.type);case 16:return ie("Lazy");case 13:return ie("Suspense");case 19:return ie("SuspenseList");case 0:case 2:case 15:return n=ee(n.type,!1),n;case 11:return n=ee(n.type.render,!1),n;case 1:return n=ee(n.type,!0),n;default:return""}}function Ee(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case U:return"Fragment";case L:return"Portal";case P:return"Profiler";case O:return"StrictMode";case q:return"Suspense";case W:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case B:return(n.displayName||"Context")+".Consumer";case C:return(n._context.displayName||"Context")+".Provider";case J:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case se:return i=n.displayName||null,i!==null?i:Ee(n.type)||"Memo";case H:i=n._payload,n=n._init;try{return Ee(n(i))}catch{}}return null}function _e(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Ee(i);case 8:return i===O?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Le(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Be(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function Ce(n){var i=Be(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),u=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var p=a.get,_=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return p.call(this)},set:function(A){u=""+A,_.call(this,A)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return u},setValue:function(A){u=""+A},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function ft(n){n._valueTracker||(n._valueTracker=Ce(n))}function me(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),u="";return n&&(u=Be(n)?n.checked?"true":"false":n.value),n=u,n!==a?(i.setValue(n),!0):!1}function Me(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function N(n,i){var a=i.checked;return Q({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function We(n,i){var a=i.defaultValue==null?"":i.defaultValue,u=i.checked!=null?i.checked:i.defaultChecked;a=Le(i.value!=null?i.value:a),n._wrapperState={initialChecked:u,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function Se(n,i){i=i.checked,i!=null&&w(n,"checked",i,!1)}function ve(n,i){Se(n,i);var a=Le(i.value),u=i.type;if(a!=null)u==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(u==="submit"||u==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?$e(n,i.type,a):i.hasOwnProperty("defaultValue")&&$e(n,i.type,Le(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function oe(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var u=i.type;if(!(u!=="submit"&&u!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function $e(n,i,a){(i!=="number"||Me(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var Ue=Array.isArray;function D(n,i,a,u){if(n=n.options,i){i={};for(var p=0;p<a.length;p++)i["$"+a[p]]=!0;for(a=0;a<n.length;a++)p=i.hasOwnProperty("$"+n[a].value),n[a].selected!==p&&(n[a].selected=p),p&&u&&(n[a].defaultSelected=!0)}else{for(a=""+Le(a),i=null,p=0;p<n.length;p++){if(n[p].value===a){n[p].selected=!0,u&&(n[p].defaultSelected=!0);return}i!==null||n[p].disabled||(i=n[p])}i!==null&&(i.selected=!0)}}function R(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return Q({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function K(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(Ue(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:Le(a)}}function fe(n,i){var a=Le(i.value),u=Le(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),u!=null&&(n.defaultValue=""+u)}function xe(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function de(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ke(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?de(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var ke,He=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,u,p){MSApp.execUnsafeLocalFunction(function(){return n(i,a,u,p)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(ke=ke||document.createElement("div"),ke.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=ke.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function qe(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var Te={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Ve=["Webkit","ms","Moz","O"];Object.keys(Te).forEach(function(n){Ve.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),Te[i]=Te[n]})});function tt(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||Te.hasOwnProperty(n)&&Te[n]?(""+i).trim():i+"px"}function st(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var u=a.indexOf("--")===0,p=tt(a,i[a],u);a==="float"&&(a="cssFloat"),u?n.setProperty(a,p):n[a]=p}}var je=Q({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function pt(n,i){if(i){if(je[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function at(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Rt=null;function Y(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Oe=null,he=null,ge=null;function Fe(n){if(n=ll(n)){if(typeof Oe!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Ec(i),Oe(n.stateNode,n.type,i))}}function De(n){he?ge?ge.push(n):ge=[n]:he=n}function ut(){if(he){var n=he,i=ge;if(ge=he=null,Fe(n),i)for(n=0;n<i.length;n++)Fe(i[n])}}function Lt(n,i){return n(i)}function bt(){}var Ut=!1;function Mn(n,i,a){if(Ut)return n(i,a);Ut=!0;try{return Lt(n,i,a)}finally{Ut=!1,(he!==null||ge!==null)&&(bt(),ut())}}function wn(n,i){var a=n.stateNode;if(a===null)return null;var u=Ec(a);if(u===null)return null;a=u[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(u=!u.disabled)||(n=n.type,u=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!u;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var Ki=!1;if(f)try{var bi={};Object.defineProperty(bi,"passive",{get:function(){Ki=!0}}),window.addEventListener("test",bi,bi),window.removeEventListener("test",bi,bi)}catch{Ki=!1}function fi(n,i,a,u,p,_,A,k,X){var ue=Array.prototype.slice.call(arguments,3);try{i.apply(a,ue)}catch(Ae){this.onError(Ae)}}var en=!1,xr=null,yr=!1,Pi=null,jr={onError:function(n){en=!0,xr=n}};function Li(n,i,a,u,p,_,A,k,X){en=!1,xr=null,fi.apply(jr,arguments)}function Yr(n,i,a,u,p,_,A,k,X){if(Li.apply(this,arguments),en){if(en){var ue=xr;en=!1,xr=null}else throw Error(t(198));yr||(yr=!0,Pi=ue)}}function Kn(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function Sr(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function Jn(n){if(Kn(n)!==n)throw Error(t(188))}function Bo(n){var i=n.alternate;if(!i){if(i=Kn(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,u=i;;){var p=a.return;if(p===null)break;var _=p.alternate;if(_===null){if(u=p.return,u!==null){a=u;continue}break}if(p.child===_.child){for(_=p.child;_;){if(_===a)return Jn(p),n;if(_===u)return Jn(p),i;_=_.sibling}throw Error(t(188))}if(a.return!==u.return)a=p,u=_;else{for(var A=!1,k=p.child;k;){if(k===a){A=!0,a=p,u=_;break}if(k===u){A=!0,u=p,a=_;break}k=k.sibling}if(!A){for(k=_.child;k;){if(k===a){A=!0,a=_,u=p;break}if(k===u){A=!0,u=_,a=p;break}k=k.sibling}if(!A)throw Error(t(189))}}if(a.alternate!==u)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function $r(n){return n=Bo(n),n!==null?Zr(n):null}function Zr(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=Zr(n);if(i!==null)return i;n=n.sibling}return null}var b=e.unstable_scheduleCallback,Z=e.unstable_cancelCallback,le=e.unstable_shouldYield,ce=e.unstable_requestPaint,j=e.unstable_now,ye=e.unstable_getCurrentPriorityLevel,ze=e.unstable_ImmediatePriority,Ye=e.unstable_UserBlockingPriority,Xe=e.unstable_NormalPriority,lt=e.unstable_LowPriority,mt=e.unstable_IdlePriority,nt=null,gt=null;function Dt(n){if(gt&&typeof gt.onCommitFiberRoot=="function")try{gt.onCommitFiberRoot(nt,n,void 0,(n.current.flags&128)===128)}catch{}}var Ft=Math.clz32?Math.clz32:ct,Ht=Math.log,It=Math.LN2;function ct(n){return n>>>=0,n===0?32:31-(Ht(n)/It|0)|0}var tn=64,Pt=4194304;function pn(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function En(n,i){var a=n.pendingLanes;if(a===0)return 0;var u=0,p=n.suspendedLanes,_=n.pingedLanes,A=a&268435455;if(A!==0){var k=A&~p;k!==0?u=pn(k):(_&=A,_!==0&&(u=pn(_)))}else A=a&~p,A!==0?u=pn(A):_!==0&&(u=pn(_));if(u===0)return 0;if(i!==0&&i!==u&&(i&p)===0&&(p=u&-u,_=i&-i,p>=_||p===16&&(_&4194240)!==0))return i;if((u&4)!==0&&(u|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=u;0<i;)a=31-Ft(i),p=1<<a,u|=n[a],i&=~p;return u}function Tn(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Mr(n,i){for(var a=n.suspendedLanes,u=n.pingedLanes,p=n.expirationTimes,_=n.pendingLanes;0<_;){var A=31-Ft(_),k=1<<A,X=p[A];X===-1?((k&a)===0||(k&u)!==0)&&(p[A]=Tn(k,i)):X<=i&&(n.expiredLanes|=k),_&=~k}}function wt(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function nn(){var n=tn;return tn<<=1,(tn&4194240)===0&&(tn=64),n}function $t(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function qt(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-Ft(i),n[i]=a}function Vt(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var u=n.eventTimes;for(n=n.expirationTimes;0<a;){var p=31-Ft(a),_=1<<p;i[p]=0,u[p]=-1,n[p]=-1,a&=~_}}function di(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var u=31-Ft(a),p=1<<u;p&i|n[u]&i&&(n[u]|=i),a&=~p}}var Et=0;function za(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Ba,Ho,Os,Vo,Ha,ks=!1,zs=[],Di=null,hi=null,un=null,Kr=new Map,wr=new Map,Ii=[],ud="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Go(n,i){switch(n){case"focusin":case"focusout":Di=null;break;case"dragenter":case"dragleave":hi=null;break;case"mouseover":case"mouseout":un=null;break;case"pointerover":case"pointerout":Kr.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":wr.delete(i.pointerId)}}function Jr(n,i,a,u,p,_){return n===null||n.nativeEvent!==_?(n={blockedOn:i,domEventName:a,eventSystemFlags:u,nativeEvent:_,targetContainers:[p]},i!==null&&(i=ll(i),i!==null&&Ho(i)),n):(n.eventSystemFlags|=u,i=n.targetContainers,p!==null&&i.indexOf(p)===-1&&i.push(p),n)}function fc(n,i,a,u,p){switch(i){case"focusin":return Di=Jr(Di,n,i,a,u,p),!0;case"dragenter":return hi=Jr(hi,n,i,a,u,p),!0;case"mouseover":return un=Jr(un,n,i,a,u,p),!0;case"pointerover":var _=p.pointerId;return Kr.set(_,Jr(Kr.get(_)||null,n,i,a,u,p)),!0;case"gotpointercapture":return _=p.pointerId,wr.set(_,Jr(wr.get(_)||null,n,i,a,u,p)),!0}return!1}function Va(n){var i=Ws(n.target);if(i!==null){var a=Kn(i);if(a!==null){if(i=a.tag,i===13){if(i=Sr(a),i!==null){n.blockedOn=i,Ha(n.priority,function(){Os(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Wo(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=Xo(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var u=new a.constructor(a.type,a);Rt=u,a.target.dispatchEvent(u),Rt=null}else return i=ll(a),i!==null&&Ho(i),n.blockedOn=a,!1;i.shift()}return!0}function dc(n,i,a){Wo(n)&&a.delete(i)}function Ga(){ks=!1,Di!==null&&Wo(Di)&&(Di=null),hi!==null&&Wo(hi)&&(hi=null),un!==null&&Wo(un)&&(un=null),Kr.forEach(dc),wr.forEach(dc)}function Ui(n,i){n.blockedOn===i&&(n.blockedOn=null,ks||(ks=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Ga)))}function Qr(n){function i(p){return Ui(p,n)}if(0<zs.length){Ui(zs[0],n);for(var a=1;a<zs.length;a++){var u=zs[a];u.blockedOn===n&&(u.blockedOn=null)}}for(Di!==null&&Ui(Di,n),hi!==null&&Ui(hi,n),un!==null&&Ui(un,n),Kr.forEach(i),wr.forEach(i),a=0;a<Ii.length;a++)u=Ii[a],u.blockedOn===n&&(u.blockedOn=null);for(;0<Ii.length&&(a=Ii[0],a.blockedOn===null);)Va(a),a.blockedOn===null&&Ii.shift()}var Ji=T.ReactCurrentBatchConfig,Bs=!0;function Wa(n,i,a,u){var p=Et,_=Ji.transition;Ji.transition=null;try{Et=1,Xa(n,i,a,u)}finally{Et=p,Ji.transition=_}}function fd(n,i,a,u){var p=Et,_=Ji.transition;Ji.transition=null;try{Et=4,Xa(n,i,a,u)}finally{Et=p,Ji.transition=_}}function Xa(n,i,a,u){if(Bs){var p=Xo(n,i,a,u);if(p===null)wd(n,i,u,Hs,a),Go(n,u);else if(fc(p,n,i,a,u))u.stopPropagation();else if(Go(n,u),i&4&&-1<ud.indexOf(n)){for(;p!==null;){var _=ll(p);if(_!==null&&Ba(_),_=Xo(n,i,a,u),_===null&&wd(n,i,u,Hs,a),_===p)break;p=_}p!==null&&u.stopPropagation()}else wd(n,i,u,null,a)}}var Hs=null;function Xo(n,i,a,u){if(Hs=null,n=Y(u),n=Ws(n),n!==null)if(i=Kn(n),i===null)n=null;else if(a=i.tag,a===13){if(n=Sr(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return Hs=n,null}function qa(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(ye()){case ze:return 1;case Ye:return 4;case Xe:case lt:return 16;case mt:return 536870912;default:return 16}default:return 16}}var fn=null,oi=null,es=null;function ts(){if(es)return es;var n,i=oi,a=i.length,u,p="value"in fn?fn.value:fn.textContent,_=p.length;for(n=0;n<a&&i[n]===p[n];n++);var A=a-n;for(u=1;u<=A&&i[a-u]===p[_-u];u++);return es=p.slice(n,1<u?1-u:void 0)}function Qi(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function ns(){return!0}function Er(){return!1}function Pn(n){function i(a,u,p,_,A){this._reactName=a,this._targetInst=p,this.type=u,this.nativeEvent=_,this.target=A,this.currentTarget=null;for(var k in n)n.hasOwnProperty(k)&&(a=n[k],this[k]=a?a(_):_[k]);return this.isDefaultPrevented=(_.defaultPrevented!=null?_.defaultPrevented:_.returnValue===!1)?ns:Er,this.isPropagationStopped=Er,this}return Q(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=ns)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=ns)},persist:function(){},isPersistent:ns}),i}var pi={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Vs=Pn(pi),er=Q({},pi,{view:0,detail:0}),is=Pn(er),rs,qo,tr,mi=Q({},er,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Fi,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==tr&&(tr&&n.type==="mousemove"?(rs=n.screenX-tr.screenX,qo=n.screenY-tr.screenY):qo=rs=0,tr=n),rs)},movementY:function(n){return"movementY"in n?n.movementY:qo}}),ja=Pn(mi),hc=Q({},mi,{dataTransfer:0}),Ya=Pn(hc),$a=Q({},er,{relatedTarget:0}),Ni=Pn($a),dd=Q({},pi,{animationName:0,elapsedTime:0,pseudoElement:0}),pc=Pn(dd),Za=Q({},pi,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),mc=Pn(Za),Nt=Q({},pi,{data:0}),ot=Pn(Nt),jt={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ln={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},nr={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function On(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=nr[n])?!!i[n]:!1}function Fi(){return On}var gi=Q({},er,{key:function(n){if(n.key){var i=jt[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=Qi(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?ln[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Fi,charCode:function(n){return n.type==="keypress"?Qi(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Qi(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Tr=Pn(gi),Gs=Q({},mi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ar=Pn(Gs),ss=Q({},er,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Fi}),Cr=Pn(ss),jo=Q({},pi,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ka=Pn(jo),hd=Q({},mi,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),Ja=Pn(hd),gc=[9,13,27,32],Qa=f&&"CompositionEvent"in window,Rr=null;f&&"documentMode"in document&&(Rr=document.documentMode);var rw=f&&"TextEvent"in window&&!Rr,qm=f&&(!Qa||Rr&&8<Rr&&11>=Rr),jm=" ",Ym=!1;function $m(n,i){switch(n){case"keyup":return gc.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Zm(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Yo=!1;function sw(n,i){switch(n){case"compositionend":return Zm(i);case"keypress":return i.which!==32?null:(Ym=!0,jm);case"textInput":return n=i.data,n===jm&&Ym?null:n;default:return null}}function ow(n,i){if(Yo)return n==="compositionend"||!Qa&&$m(n,i)?(n=ts(),es=oi=fn=null,Yo=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return qm&&i.locale!=="ko"?null:i.data;default:return null}}var aw={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Km(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!aw[n.type]:i==="textarea"}function Jm(n,i,a,u){De(u),i=Sc(i,"onChange"),0<i.length&&(a=new Vs("onChange","change",null,a,u),n.push({event:a,listeners:i}))}var el=null,tl=null;function lw(n){g0(n,0)}function vc(n){var i=Qo(n);if(me(i))return n}function cw(n,i){if(n==="change")return i}var Qm=!1;if(f){var pd;if(f){var md="oninput"in document;if(!md){var e0=document.createElement("div");e0.setAttribute("oninput","return;"),md=typeof e0.oninput=="function"}pd=md}else pd=!1;Qm=pd&&(!document.documentMode||9<document.documentMode)}function t0(){el&&(el.detachEvent("onpropertychange",n0),tl=el=null)}function n0(n){if(n.propertyName==="value"&&vc(tl)){var i=[];Jm(i,tl,n,Y(n)),Mn(lw,i)}}function uw(n,i,a){n==="focusin"?(t0(),el=i,tl=a,el.attachEvent("onpropertychange",n0)):n==="focusout"&&t0()}function fw(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return vc(tl)}function dw(n,i){if(n==="click")return vc(i)}function hw(n,i){if(n==="input"||n==="change")return vc(i)}function pw(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var Oi=typeof Object.is=="function"?Object.is:pw;function nl(n,i){if(Oi(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),u=Object.keys(i);if(a.length!==u.length)return!1;for(u=0;u<a.length;u++){var p=a[u];if(!d.call(i,p)||!Oi(n[p],i[p]))return!1}return!0}function i0(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function r0(n,i){var a=i0(n);n=0;for(var u;a;){if(a.nodeType===3){if(u=n+a.textContent.length,n<=i&&u>=i)return{node:a,offset:i-n};n=u}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=i0(a)}}function s0(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?s0(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function o0(){for(var n=window,i=Me();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=Me(n.document)}return i}function gd(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function mw(n){var i=o0(),a=n.focusedElem,u=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&s0(a.ownerDocument.documentElement,a)){if(u!==null&&gd(a)){if(i=u.start,n=u.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var p=a.textContent.length,_=Math.min(u.start,p);u=u.end===void 0?_:Math.min(u.end,p),!n.extend&&_>u&&(p=u,u=_,_=p),p=r0(a,_);var A=r0(a,u);p&&A&&(n.rangeCount!==1||n.anchorNode!==p.node||n.anchorOffset!==p.offset||n.focusNode!==A.node||n.focusOffset!==A.offset)&&(i=i.createRange(),i.setStart(p.node,p.offset),n.removeAllRanges(),_>u?(n.addRange(i),n.extend(A.node,A.offset)):(i.setEnd(A.node,A.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var gw=f&&"documentMode"in document&&11>=document.documentMode,$o=null,vd=null,il=null,_d=!1;function a0(n,i,a){var u=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;_d||$o==null||$o!==Me(u)||(u=$o,"selectionStart"in u&&gd(u)?u={start:u.selectionStart,end:u.selectionEnd}:(u=(u.ownerDocument&&u.ownerDocument.defaultView||window).getSelection(),u={anchorNode:u.anchorNode,anchorOffset:u.anchorOffset,focusNode:u.focusNode,focusOffset:u.focusOffset}),il&&nl(il,u)||(il=u,u=Sc(vd,"onSelect"),0<u.length&&(i=new Vs("onSelect","select",null,i,a),n.push({event:i,listeners:u}),i.target=$o)))}function _c(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var Zo={animationend:_c("Animation","AnimationEnd"),animationiteration:_c("Animation","AnimationIteration"),animationstart:_c("Animation","AnimationStart"),transitionend:_c("Transition","TransitionEnd")},xd={},l0={};f&&(l0=document.createElement("div").style,"AnimationEvent"in window||(delete Zo.animationend.animation,delete Zo.animationiteration.animation,delete Zo.animationstart.animation),"TransitionEvent"in window||delete Zo.transitionend.transition);function xc(n){if(xd[n])return xd[n];if(!Zo[n])return n;var i=Zo[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in l0)return xd[n]=i[a];return n}var c0=xc("animationend"),u0=xc("animationiteration"),f0=xc("animationstart"),d0=xc("transitionend"),h0=new Map,p0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function os(n,i){h0.set(n,i),l(i,[n])}for(var yd=0;yd<p0.length;yd++){var Sd=p0[yd],vw=Sd.toLowerCase(),_w=Sd[0].toUpperCase()+Sd.slice(1);os(vw,"on"+_w)}os(c0,"onAnimationEnd"),os(u0,"onAnimationIteration"),os(f0,"onAnimationStart"),os("dblclick","onDoubleClick"),os("focusin","onFocus"),os("focusout","onBlur"),os(d0,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var rl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),xw=new Set("cancel close invalid load scroll toggle".split(" ").concat(rl));function m0(n,i,a){var u=n.type||"unknown-event";n.currentTarget=a,Yr(u,i,void 0,n),n.currentTarget=null}function g0(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var u=n[a],p=u.event;u=u.listeners;e:{var _=void 0;if(i)for(var A=u.length-1;0<=A;A--){var k=u[A],X=k.instance,ue=k.currentTarget;if(k=k.listener,X!==_&&p.isPropagationStopped())break e;m0(p,k,ue),_=X}else for(A=0;A<u.length;A++){if(k=u[A],X=k.instance,ue=k.currentTarget,k=k.listener,X!==_&&p.isPropagationStopped())break e;m0(p,k,ue),_=X}}}if(yr)throw n=Pi,yr=!1,Pi=null,n}function Zt(n,i){var a=i[bd];a===void 0&&(a=i[bd]=new Set);var u=n+"__bubble";a.has(u)||(v0(i,n,2,!1),a.add(u))}function Md(n,i,a){var u=0;i&&(u|=4),v0(a,n,u,i)}var yc="_reactListening"+Math.random().toString(36).slice(2);function sl(n){if(!n[yc]){n[yc]=!0,r.forEach(function(a){a!=="selectionchange"&&(xw.has(a)||Md(a,!1,n),Md(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[yc]||(i[yc]=!0,Md("selectionchange",!1,i))}}function v0(n,i,a,u){switch(qa(i)){case 1:var p=Wa;break;case 4:p=fd;break;default:p=Xa}a=p.bind(null,i,a,n),p=void 0,!Ki||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(p=!0),u?p!==void 0?n.addEventListener(i,a,{capture:!0,passive:p}):n.addEventListener(i,a,!0):p!==void 0?n.addEventListener(i,a,{passive:p}):n.addEventListener(i,a,!1)}function wd(n,i,a,u,p){var _=u;if((i&1)===0&&(i&2)===0&&u!==null)e:for(;;){if(u===null)return;var A=u.tag;if(A===3||A===4){var k=u.stateNode.containerInfo;if(k===p||k.nodeType===8&&k.parentNode===p)break;if(A===4)for(A=u.return;A!==null;){var X=A.tag;if((X===3||X===4)&&(X=A.stateNode.containerInfo,X===p||X.nodeType===8&&X.parentNode===p))return;A=A.return}for(;k!==null;){if(A=Ws(k),A===null)return;if(X=A.tag,X===5||X===6){u=_=A;continue e}k=k.parentNode}}u=u.return}Mn(function(){var ue=_,Ae=Y(a),Re=[];e:{var we=h0.get(n);if(we!==void 0){var Ze=Vs,Qe=n;switch(n){case"keypress":if(Qi(a)===0)break e;case"keydown":case"keyup":Ze=Tr;break;case"focusin":Qe="focus",Ze=Ni;break;case"focusout":Qe="blur",Ze=Ni;break;case"beforeblur":case"afterblur":Ze=Ni;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ze=ja;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ze=Ya;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ze=Cr;break;case c0:case u0:case f0:Ze=pc;break;case d0:Ze=Ka;break;case"scroll":Ze=is;break;case"wheel":Ze=Ja;break;case"copy":case"cut":case"paste":Ze=mc;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ze=Ar}var et=(i&4)!==0,dn=!et&&n==="scroll",ne=et?we!==null?we+"Capture":null:we;et=[];for(var $=ue,re;$!==null;){re=$;var Ie=re.stateNode;if(re.tag===5&&Ie!==null&&(re=Ie,ne!==null&&(Ie=wn($,ne),Ie!=null&&et.push(ol($,Ie,re)))),dn)break;$=$.return}0<et.length&&(we=new Ze(we,Qe,null,a,Ae),Re.push({event:we,listeners:et}))}}if((i&7)===0){e:{if(we=n==="mouseover"||n==="pointerover",Ze=n==="mouseout"||n==="pointerout",we&&a!==Rt&&(Qe=a.relatedTarget||a.fromElement)&&(Ws(Qe)||Qe[br]))break e;if((Ze||we)&&(we=Ae.window===Ae?Ae:(we=Ae.ownerDocument)?we.defaultView||we.parentWindow:window,Ze?(Qe=a.relatedTarget||a.toElement,Ze=ue,Qe=Qe?Ws(Qe):null,Qe!==null&&(dn=Kn(Qe),Qe!==dn||Qe.tag!==5&&Qe.tag!==6)&&(Qe=null)):(Ze=null,Qe=ue),Ze!==Qe)){if(et=ja,Ie="onMouseLeave",ne="onMouseEnter",$="mouse",(n==="pointerout"||n==="pointerover")&&(et=Ar,Ie="onPointerLeave",ne="onPointerEnter",$="pointer"),dn=Ze==null?we:Qo(Ze),re=Qe==null?we:Qo(Qe),we=new et(Ie,$+"leave",Ze,a,Ae),we.target=dn,we.relatedTarget=re,Ie=null,Ws(Ae)===ue&&(et=new et(ne,$+"enter",Qe,a,Ae),et.target=re,et.relatedTarget=dn,Ie=et),dn=Ie,Ze&&Qe)t:{for(et=Ze,ne=Qe,$=0,re=et;re;re=Ko(re))$++;for(re=0,Ie=ne;Ie;Ie=Ko(Ie))re++;for(;0<$-re;)et=Ko(et),$--;for(;0<re-$;)ne=Ko(ne),re--;for(;$--;){if(et===ne||ne!==null&&et===ne.alternate)break t;et=Ko(et),ne=Ko(ne)}et=null}else et=null;Ze!==null&&_0(Re,we,Ze,et,!1),Qe!==null&&dn!==null&&_0(Re,dn,Qe,et,!0)}}e:{if(we=ue?Qo(ue):window,Ze=we.nodeName&&we.nodeName.toLowerCase(),Ze==="select"||Ze==="input"&&we.type==="file")var it=cw;else if(Km(we))if(Qm)it=hw;else{it=fw;var dt=uw}else(Ze=we.nodeName)&&Ze.toLowerCase()==="input"&&(we.type==="checkbox"||we.type==="radio")&&(it=dw);if(it&&(it=it(n,ue))){Jm(Re,it,a,Ae);break e}dt&&dt(n,we,ue),n==="focusout"&&(dt=we._wrapperState)&&dt.controlled&&we.type==="number"&&$e(we,"number",we.value)}switch(dt=ue?Qo(ue):window,n){case"focusin":(Km(dt)||dt.contentEditable==="true")&&($o=dt,vd=ue,il=null);break;case"focusout":il=vd=$o=null;break;case"mousedown":_d=!0;break;case"contextmenu":case"mouseup":case"dragend":_d=!1,a0(Re,a,Ae);break;case"selectionchange":if(gw)break;case"keydown":case"keyup":a0(Re,a,Ae)}var ht;if(Qa)e:{switch(n){case"compositionstart":var vt="onCompositionStart";break e;case"compositionend":vt="onCompositionEnd";break e;case"compositionupdate":vt="onCompositionUpdate";break e}vt=void 0}else Yo?$m(n,a)&&(vt="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(vt="onCompositionStart");vt&&(qm&&a.locale!=="ko"&&(Yo||vt!=="onCompositionStart"?vt==="onCompositionEnd"&&Yo&&(ht=ts()):(fn=Ae,oi="value"in fn?fn.value:fn.textContent,Yo=!0)),dt=Sc(ue,vt),0<dt.length&&(vt=new ot(vt,n,null,a,Ae),Re.push({event:vt,listeners:dt}),ht?vt.data=ht:(ht=Zm(a),ht!==null&&(vt.data=ht)))),(ht=rw?sw(n,a):ow(n,a))&&(ue=Sc(ue,"onBeforeInput"),0<ue.length&&(Ae=new ot("onBeforeInput","beforeinput",null,a,Ae),Re.push({event:Ae,listeners:ue}),Ae.data=ht))}g0(Re,i)})}function ol(n,i,a){return{instance:n,listener:i,currentTarget:a}}function Sc(n,i){for(var a=i+"Capture",u=[];n!==null;){var p=n,_=p.stateNode;p.tag===5&&_!==null&&(p=_,_=wn(n,a),_!=null&&u.unshift(ol(n,_,p)),_=wn(n,i),_!=null&&u.push(ol(n,_,p))),n=n.return}return u}function Ko(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function _0(n,i,a,u,p){for(var _=i._reactName,A=[];a!==null&&a!==u;){var k=a,X=k.alternate,ue=k.stateNode;if(X!==null&&X===u)break;k.tag===5&&ue!==null&&(k=ue,p?(X=wn(a,_),X!=null&&A.unshift(ol(a,X,k))):p||(X=wn(a,_),X!=null&&A.push(ol(a,X,k)))),a=a.return}A.length!==0&&n.push({event:i,listeners:A})}var yw=/\r\n?/g,Sw=/\u0000|\uFFFD/g;function x0(n){return(typeof n=="string"?n:""+n).replace(yw,`
`).replace(Sw,"")}function Mc(n,i,a){if(i=x0(i),x0(n)!==i&&a)throw Error(t(425))}function wc(){}var Ed=null,Td=null;function Ad(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Cd=typeof setTimeout=="function"?setTimeout:void 0,Mw=typeof clearTimeout=="function"?clearTimeout:void 0,y0=typeof Promise=="function"?Promise:void 0,ww=typeof queueMicrotask=="function"?queueMicrotask:typeof y0<"u"?function(n){return y0.resolve(null).then(n).catch(Ew)}:Cd;function Ew(n){setTimeout(function(){throw n})}function Rd(n,i){var a=i,u=0;do{var p=a.nextSibling;if(n.removeChild(a),p&&p.nodeType===8)if(a=p.data,a==="/$"){if(u===0){n.removeChild(p),Qr(i);return}u--}else a!=="$"&&a!=="$?"&&a!=="$!"||u++;a=p}while(a);Qr(i)}function as(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function S0(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var Jo=Math.random().toString(36).slice(2),ir="__reactFiber$"+Jo,al="__reactProps$"+Jo,br="__reactContainer$"+Jo,bd="__reactEvents$"+Jo,Tw="__reactListeners$"+Jo,Aw="__reactHandles$"+Jo;function Ws(n){var i=n[ir];if(i)return i;for(var a=n.parentNode;a;){if(i=a[br]||a[ir]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=S0(n);n!==null;){if(a=n[ir])return a;n=S0(n)}return i}n=a,a=n.parentNode}return null}function ll(n){return n=n[ir]||n[br],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Qo(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Ec(n){return n[al]||null}var Pd=[],ea=-1;function ls(n){return{current:n}}function Kt(n){0>ea||(n.current=Pd[ea],Pd[ea]=null,ea--)}function Yt(n,i){ea++,Pd[ea]=n.current,n.current=i}var cs={},kn=ls(cs),Qn=ls(!1),Xs=cs;function ta(n,i){var a=n.type.contextTypes;if(!a)return cs;var u=n.stateNode;if(u&&u.__reactInternalMemoizedUnmaskedChildContext===i)return u.__reactInternalMemoizedMaskedChildContext;var p={},_;for(_ in a)p[_]=i[_];return u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=p),p}function ei(n){return n=n.childContextTypes,n!=null}function Tc(){Kt(Qn),Kt(kn)}function M0(n,i,a){if(kn.current!==cs)throw Error(t(168));Yt(kn,i),Yt(Qn,a)}function w0(n,i,a){var u=n.stateNode;if(i=i.childContextTypes,typeof u.getChildContext!="function")return a;u=u.getChildContext();for(var p in u)if(!(p in i))throw Error(t(108,_e(n)||"Unknown",p));return Q({},a,u)}function Ac(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||cs,Xs=kn.current,Yt(kn,n),Yt(Qn,Qn.current),!0}function E0(n,i,a){var u=n.stateNode;if(!u)throw Error(t(169));a?(n=w0(n,i,Xs),u.__reactInternalMemoizedMergedChildContext=n,Kt(Qn),Kt(kn),Yt(kn,n)):Kt(Qn),Yt(Qn,a)}var Pr=null,Cc=!1,Ld=!1;function T0(n){Pr===null?Pr=[n]:Pr.push(n)}function Cw(n){Cc=!0,T0(n)}function us(){if(!Ld&&Pr!==null){Ld=!0;var n=0,i=Et;try{var a=Pr;for(Et=1;n<a.length;n++){var u=a[n];do u=u(!0);while(u!==null)}Pr=null,Cc=!1}catch(p){throw Pr!==null&&(Pr=Pr.slice(n+1)),b(ze,us),p}finally{Et=i,Ld=!1}}return null}var na=[],ia=0,Rc=null,bc=0,vi=[],_i=0,qs=null,Lr=1,Dr="";function js(n,i){na[ia++]=bc,na[ia++]=Rc,Rc=n,bc=i}function A0(n,i,a){vi[_i++]=Lr,vi[_i++]=Dr,vi[_i++]=qs,qs=n;var u=Lr;n=Dr;var p=32-Ft(u)-1;u&=~(1<<p),a+=1;var _=32-Ft(i)+p;if(30<_){var A=p-p%5;_=(u&(1<<A)-1).toString(32),u>>=A,p-=A,Lr=1<<32-Ft(i)+p|a<<p|u,Dr=_+n}else Lr=1<<_|a<<p|u,Dr=n}function Dd(n){n.return!==null&&(js(n,1),A0(n,1,0))}function Id(n){for(;n===Rc;)Rc=na[--ia],na[ia]=null,bc=na[--ia],na[ia]=null;for(;n===qs;)qs=vi[--_i],vi[_i]=null,Dr=vi[--_i],vi[_i]=null,Lr=vi[--_i],vi[_i]=null}var ai=null,li=null,rn=!1,ki=null;function C0(n,i){var a=Mi(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function R0(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,ai=n,li=as(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,ai=n,li=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=qs!==null?{id:Lr,overflow:Dr}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=Mi(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,ai=n,li=null,!0):!1;default:return!1}}function Ud(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Nd(n){if(rn){var i=li;if(i){var a=i;if(!R0(n,i)){if(Ud(n))throw Error(t(418));i=as(a.nextSibling);var u=ai;i&&R0(n,i)?C0(u,a):(n.flags=n.flags&-4097|2,rn=!1,ai=n)}}else{if(Ud(n))throw Error(t(418));n.flags=n.flags&-4097|2,rn=!1,ai=n}}}function b0(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;ai=n}function Pc(n){if(n!==ai)return!1;if(!rn)return b0(n),rn=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Ad(n.type,n.memoizedProps)),i&&(i=li)){if(Ud(n))throw P0(),Error(t(418));for(;i;)C0(n,i),i=as(i.nextSibling)}if(b0(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){li=as(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}li=null}}else li=ai?as(n.stateNode.nextSibling):null;return!0}function P0(){for(var n=li;n;)n=as(n.nextSibling)}function ra(){li=ai=null,rn=!1}function Fd(n){ki===null?ki=[n]:ki.push(n)}var Rw=T.ReactCurrentBatchConfig;function cl(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var u=a.stateNode}if(!u)throw Error(t(147,n));var p=u,_=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===_?i.ref:(i=function(A){var k=p.refs;A===null?delete k[_]:k[_]=A},i._stringRef=_,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function Lc(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function L0(n){var i=n._init;return i(n._payload)}function D0(n){function i(ne,$){if(n){var re=ne.deletions;re===null?(ne.deletions=[$],ne.flags|=16):re.push($)}}function a(ne,$){if(!n)return null;for(;$!==null;)i(ne,$),$=$.sibling;return null}function u(ne,$){for(ne=new Map;$!==null;)$.key!==null?ne.set($.key,$):ne.set($.index,$),$=$.sibling;return ne}function p(ne,$){return ne=_s(ne,$),ne.index=0,ne.sibling=null,ne}function _(ne,$,re){return ne.index=re,n?(re=ne.alternate,re!==null?(re=re.index,re<$?(ne.flags|=2,$):re):(ne.flags|=2,$)):(ne.flags|=1048576,$)}function A(ne){return n&&ne.alternate===null&&(ne.flags|=2),ne}function k(ne,$,re,Ie){return $===null||$.tag!==6?($=Ch(re,ne.mode,Ie),$.return=ne,$):($=p($,re),$.return=ne,$)}function X(ne,$,re,Ie){var it=re.type;return it===U?Ae(ne,$,re.props.children,Ie,re.key):$!==null&&($.elementType===it||typeof it=="object"&&it!==null&&it.$$typeof===H&&L0(it)===$.type)?(Ie=p($,re.props),Ie.ref=cl(ne,$,re),Ie.return=ne,Ie):(Ie=tu(re.type,re.key,re.props,null,ne.mode,Ie),Ie.ref=cl(ne,$,re),Ie.return=ne,Ie)}function ue(ne,$,re,Ie){return $===null||$.tag!==4||$.stateNode.containerInfo!==re.containerInfo||$.stateNode.implementation!==re.implementation?($=Rh(re,ne.mode,Ie),$.return=ne,$):($=p($,re.children||[]),$.return=ne,$)}function Ae(ne,$,re,Ie,it){return $===null||$.tag!==7?($=to(re,ne.mode,Ie,it),$.return=ne,$):($=p($,re),$.return=ne,$)}function Re(ne,$,re){if(typeof $=="string"&&$!==""||typeof $=="number")return $=Ch(""+$,ne.mode,re),$.return=ne,$;if(typeof $=="object"&&$!==null){switch($.$$typeof){case z:return re=tu($.type,$.key,$.props,null,ne.mode,re),re.ref=cl(ne,null,$),re.return=ne,re;case L:return $=Rh($,ne.mode,re),$.return=ne,$;case H:var Ie=$._init;return Re(ne,Ie($._payload),re)}if(Ue($)||ae($))return $=to($,ne.mode,re,null),$.return=ne,$;Lc(ne,$)}return null}function we(ne,$,re,Ie){var it=$!==null?$.key:null;if(typeof re=="string"&&re!==""||typeof re=="number")return it!==null?null:k(ne,$,""+re,Ie);if(typeof re=="object"&&re!==null){switch(re.$$typeof){case z:return re.key===it?X(ne,$,re,Ie):null;case L:return re.key===it?ue(ne,$,re,Ie):null;case H:return it=re._init,we(ne,$,it(re._payload),Ie)}if(Ue(re)||ae(re))return it!==null?null:Ae(ne,$,re,Ie,null);Lc(ne,re)}return null}function Ze(ne,$,re,Ie,it){if(typeof Ie=="string"&&Ie!==""||typeof Ie=="number")return ne=ne.get(re)||null,k($,ne,""+Ie,it);if(typeof Ie=="object"&&Ie!==null){switch(Ie.$$typeof){case z:return ne=ne.get(Ie.key===null?re:Ie.key)||null,X($,ne,Ie,it);case L:return ne=ne.get(Ie.key===null?re:Ie.key)||null,ue($,ne,Ie,it);case H:var dt=Ie._init;return Ze(ne,$,re,dt(Ie._payload),it)}if(Ue(Ie)||ae(Ie))return ne=ne.get(re)||null,Ae($,ne,Ie,it,null);Lc($,Ie)}return null}function Qe(ne,$,re,Ie){for(var it=null,dt=null,ht=$,vt=$=0,Rn=null;ht!==null&&vt<re.length;vt++){ht.index>vt?(Rn=ht,ht=null):Rn=ht.sibling;var zt=we(ne,ht,re[vt],Ie);if(zt===null){ht===null&&(ht=Rn);break}n&&ht&&zt.alternate===null&&i(ne,ht),$=_(zt,$,vt),dt===null?it=zt:dt.sibling=zt,dt=zt,ht=Rn}if(vt===re.length)return a(ne,ht),rn&&js(ne,vt),it;if(ht===null){for(;vt<re.length;vt++)ht=Re(ne,re[vt],Ie),ht!==null&&($=_(ht,$,vt),dt===null?it=ht:dt.sibling=ht,dt=ht);return rn&&js(ne,vt),it}for(ht=u(ne,ht);vt<re.length;vt++)Rn=Ze(ht,ne,vt,re[vt],Ie),Rn!==null&&(n&&Rn.alternate!==null&&ht.delete(Rn.key===null?vt:Rn.key),$=_(Rn,$,vt),dt===null?it=Rn:dt.sibling=Rn,dt=Rn);return n&&ht.forEach(function(xs){return i(ne,xs)}),rn&&js(ne,vt),it}function et(ne,$,re,Ie){var it=ae(re);if(typeof it!="function")throw Error(t(150));if(re=it.call(re),re==null)throw Error(t(151));for(var dt=it=null,ht=$,vt=$=0,Rn=null,zt=re.next();ht!==null&&!zt.done;vt++,zt=re.next()){ht.index>vt?(Rn=ht,ht=null):Rn=ht.sibling;var xs=we(ne,ht,zt.value,Ie);if(xs===null){ht===null&&(ht=Rn);break}n&&ht&&xs.alternate===null&&i(ne,ht),$=_(xs,$,vt),dt===null?it=xs:dt.sibling=xs,dt=xs,ht=Rn}if(zt.done)return a(ne,ht),rn&&js(ne,vt),it;if(ht===null){for(;!zt.done;vt++,zt=re.next())zt=Re(ne,zt.value,Ie),zt!==null&&($=_(zt,$,vt),dt===null?it=zt:dt.sibling=zt,dt=zt);return rn&&js(ne,vt),it}for(ht=u(ne,ht);!zt.done;vt++,zt=re.next())zt=Ze(ht,ne,vt,zt.value,Ie),zt!==null&&(n&&zt.alternate!==null&&ht.delete(zt.key===null?vt:zt.key),$=_(zt,$,vt),dt===null?it=zt:dt.sibling=zt,dt=zt);return n&&ht.forEach(function(aE){return i(ne,aE)}),rn&&js(ne,vt),it}function dn(ne,$,re,Ie){if(typeof re=="object"&&re!==null&&re.type===U&&re.key===null&&(re=re.props.children),typeof re=="object"&&re!==null){switch(re.$$typeof){case z:e:{for(var it=re.key,dt=$;dt!==null;){if(dt.key===it){if(it=re.type,it===U){if(dt.tag===7){a(ne,dt.sibling),$=p(dt,re.props.children),$.return=ne,ne=$;break e}}else if(dt.elementType===it||typeof it=="object"&&it!==null&&it.$$typeof===H&&L0(it)===dt.type){a(ne,dt.sibling),$=p(dt,re.props),$.ref=cl(ne,dt,re),$.return=ne,ne=$;break e}a(ne,dt);break}else i(ne,dt);dt=dt.sibling}re.type===U?($=to(re.props.children,ne.mode,Ie,re.key),$.return=ne,ne=$):(Ie=tu(re.type,re.key,re.props,null,ne.mode,Ie),Ie.ref=cl(ne,$,re),Ie.return=ne,ne=Ie)}return A(ne);case L:e:{for(dt=re.key;$!==null;){if($.key===dt)if($.tag===4&&$.stateNode.containerInfo===re.containerInfo&&$.stateNode.implementation===re.implementation){a(ne,$.sibling),$=p($,re.children||[]),$.return=ne,ne=$;break e}else{a(ne,$);break}else i(ne,$);$=$.sibling}$=Rh(re,ne.mode,Ie),$.return=ne,ne=$}return A(ne);case H:return dt=re._init,dn(ne,$,dt(re._payload),Ie)}if(Ue(re))return Qe(ne,$,re,Ie);if(ae(re))return et(ne,$,re,Ie);Lc(ne,re)}return typeof re=="string"&&re!==""||typeof re=="number"?(re=""+re,$!==null&&$.tag===6?(a(ne,$.sibling),$=p($,re),$.return=ne,ne=$):(a(ne,$),$=Ch(re,ne.mode,Ie),$.return=ne,ne=$),A(ne)):a(ne,$)}return dn}var sa=D0(!0),I0=D0(!1),Dc=ls(null),Ic=null,oa=null,Od=null;function kd(){Od=oa=Ic=null}function zd(n){var i=Dc.current;Kt(Dc),n._currentValue=i}function Bd(n,i,a){for(;n!==null;){var u=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,u!==null&&(u.childLanes|=i)):u!==null&&(u.childLanes&i)!==i&&(u.childLanes|=i),n===a)break;n=n.return}}function aa(n,i){Ic=n,Od=oa=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(ti=!0),n.firstContext=null)}function xi(n){var i=n._currentValue;if(Od!==n)if(n={context:n,memoizedValue:i,next:null},oa===null){if(Ic===null)throw Error(t(308));oa=n,Ic.dependencies={lanes:0,firstContext:n}}else oa=oa.next=n;return i}var Ys=null;function Hd(n){Ys===null?Ys=[n]:Ys.push(n)}function U0(n,i,a,u){var p=i.interleaved;return p===null?(a.next=a,Hd(i)):(a.next=p.next,p.next=a),i.interleaved=a,Ir(n,u)}function Ir(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var fs=!1;function Vd(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function N0(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Ur(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function ds(n,i,a){var u=n.updateQueue;if(u===null)return null;if(u=u.shared,(Ot&2)!==0){var p=u.pending;return p===null?i.next=i:(i.next=p.next,p.next=i),u.pending=i,Ir(n,a)}return p=u.interleaved,p===null?(i.next=i,Hd(u)):(i.next=p.next,p.next=i),u.interleaved=i,Ir(n,a)}function Uc(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var u=i.lanes;u&=n.pendingLanes,a|=u,i.lanes=a,di(n,a)}}function F0(n,i){var a=n.updateQueue,u=n.alternate;if(u!==null&&(u=u.updateQueue,a===u)){var p=null,_=null;if(a=a.firstBaseUpdate,a!==null){do{var A={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};_===null?p=_=A:_=_.next=A,a=a.next}while(a!==null);_===null?p=_=i:_=_.next=i}else p=_=i;a={baseState:u.baseState,firstBaseUpdate:p,lastBaseUpdate:_,shared:u.shared,effects:u.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function Nc(n,i,a,u){var p=n.updateQueue;fs=!1;var _=p.firstBaseUpdate,A=p.lastBaseUpdate,k=p.shared.pending;if(k!==null){p.shared.pending=null;var X=k,ue=X.next;X.next=null,A===null?_=ue:A.next=ue,A=X;var Ae=n.alternate;Ae!==null&&(Ae=Ae.updateQueue,k=Ae.lastBaseUpdate,k!==A&&(k===null?Ae.firstBaseUpdate=ue:k.next=ue,Ae.lastBaseUpdate=X))}if(_!==null){var Re=p.baseState;A=0,Ae=ue=X=null,k=_;do{var we=k.lane,Ze=k.eventTime;if((u&we)===we){Ae!==null&&(Ae=Ae.next={eventTime:Ze,lane:0,tag:k.tag,payload:k.payload,callback:k.callback,next:null});e:{var Qe=n,et=k;switch(we=i,Ze=a,et.tag){case 1:if(Qe=et.payload,typeof Qe=="function"){Re=Qe.call(Ze,Re,we);break e}Re=Qe;break e;case 3:Qe.flags=Qe.flags&-65537|128;case 0:if(Qe=et.payload,we=typeof Qe=="function"?Qe.call(Ze,Re,we):Qe,we==null)break e;Re=Q({},Re,we);break e;case 2:fs=!0}}k.callback!==null&&k.lane!==0&&(n.flags|=64,we=p.effects,we===null?p.effects=[k]:we.push(k))}else Ze={eventTime:Ze,lane:we,tag:k.tag,payload:k.payload,callback:k.callback,next:null},Ae===null?(ue=Ae=Ze,X=Re):Ae=Ae.next=Ze,A|=we;if(k=k.next,k===null){if(k=p.shared.pending,k===null)break;we=k,k=we.next,we.next=null,p.lastBaseUpdate=we,p.shared.pending=null}}while(!0);if(Ae===null&&(X=Re),p.baseState=X,p.firstBaseUpdate=ue,p.lastBaseUpdate=Ae,i=p.shared.interleaved,i!==null){p=i;do A|=p.lane,p=p.next;while(p!==i)}else _===null&&(p.shared.lanes=0);Ks|=A,n.lanes=A,n.memoizedState=Re}}function O0(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var u=n[i],p=u.callback;if(p!==null){if(u.callback=null,u=a,typeof p!="function")throw Error(t(191,p));p.call(u)}}}var ul={},rr=ls(ul),fl=ls(ul),dl=ls(ul);function $s(n){if(n===ul)throw Error(t(174));return n}function Gd(n,i){switch(Yt(dl,i),Yt(fl,n),Yt(rr,ul),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Ke(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Ke(i,n)}Kt(rr),Yt(rr,i)}function la(){Kt(rr),Kt(fl),Kt(dl)}function k0(n){$s(dl.current);var i=$s(rr.current),a=Ke(i,n.type);i!==a&&(Yt(fl,n),Yt(rr,a))}function Wd(n){fl.current===n&&(Kt(rr),Kt(fl))}var on=ls(0);function Fc(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Xd=[];function qd(){for(var n=0;n<Xd.length;n++)Xd[n]._workInProgressVersionPrimary=null;Xd.length=0}var Oc=T.ReactCurrentDispatcher,jd=T.ReactCurrentBatchConfig,Zs=0,an=null,xn=null,An=null,kc=!1,hl=!1,pl=0,bw=0;function zn(){throw Error(t(321))}function Yd(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!Oi(n[a],i[a]))return!1;return!0}function $d(n,i,a,u,p,_){if(Zs=_,an=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Oc.current=n===null||n.memoizedState===null?Iw:Uw,n=a(u,p),hl){_=0;do{if(hl=!1,pl=0,25<=_)throw Error(t(301));_+=1,An=xn=null,i.updateQueue=null,Oc.current=Nw,n=a(u,p)}while(hl)}if(Oc.current=Hc,i=xn!==null&&xn.next!==null,Zs=0,An=xn=an=null,kc=!1,i)throw Error(t(300));return n}function Zd(){var n=pl!==0;return pl=0,n}function sr(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return An===null?an.memoizedState=An=n:An=An.next=n,An}function yi(){if(xn===null){var n=an.alternate;n=n!==null?n.memoizedState:null}else n=xn.next;var i=An===null?an.memoizedState:An.next;if(i!==null)An=i,xn=n;else{if(n===null)throw Error(t(310));xn=n,n={memoizedState:xn.memoizedState,baseState:xn.baseState,baseQueue:xn.baseQueue,queue:xn.queue,next:null},An===null?an.memoizedState=An=n:An=An.next=n}return An}function ml(n,i){return typeof i=="function"?i(n):i}function Kd(n){var i=yi(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var u=xn,p=u.baseQueue,_=a.pending;if(_!==null){if(p!==null){var A=p.next;p.next=_.next,_.next=A}u.baseQueue=p=_,a.pending=null}if(p!==null){_=p.next,u=u.baseState;var k=A=null,X=null,ue=_;do{var Ae=ue.lane;if((Zs&Ae)===Ae)X!==null&&(X=X.next={lane:0,action:ue.action,hasEagerState:ue.hasEagerState,eagerState:ue.eagerState,next:null}),u=ue.hasEagerState?ue.eagerState:n(u,ue.action);else{var Re={lane:Ae,action:ue.action,hasEagerState:ue.hasEagerState,eagerState:ue.eagerState,next:null};X===null?(k=X=Re,A=u):X=X.next=Re,an.lanes|=Ae,Ks|=Ae}ue=ue.next}while(ue!==null&&ue!==_);X===null?A=u:X.next=k,Oi(u,i.memoizedState)||(ti=!0),i.memoizedState=u,i.baseState=A,i.baseQueue=X,a.lastRenderedState=u}if(n=a.interleaved,n!==null){p=n;do _=p.lane,an.lanes|=_,Ks|=_,p=p.next;while(p!==n)}else p===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function Jd(n){var i=yi(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var u=a.dispatch,p=a.pending,_=i.memoizedState;if(p!==null){a.pending=null;var A=p=p.next;do _=n(_,A.action),A=A.next;while(A!==p);Oi(_,i.memoizedState)||(ti=!0),i.memoizedState=_,i.baseQueue===null&&(i.baseState=_),a.lastRenderedState=_}return[_,u]}function z0(){}function B0(n,i){var a=an,u=yi(),p=i(),_=!Oi(u.memoizedState,p);if(_&&(u.memoizedState=p,ti=!0),u=u.queue,Qd(G0.bind(null,a,u,n),[n]),u.getSnapshot!==i||_||An!==null&&An.memoizedState.tag&1){if(a.flags|=2048,gl(9,V0.bind(null,a,u,p,i),void 0,null),Cn===null)throw Error(t(349));(Zs&30)!==0||H0(a,i,p)}return p}function H0(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=an.updateQueue,i===null?(i={lastEffect:null,stores:null},an.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function V0(n,i,a,u){i.value=a,i.getSnapshot=u,W0(i)&&X0(n)}function G0(n,i,a){return a(function(){W0(i)&&X0(n)})}function W0(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!Oi(n,a)}catch{return!0}}function X0(n){var i=Ir(n,1);i!==null&&Vi(i,n,1,-1)}function q0(n){var i=sr();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ml,lastRenderedState:n},i.queue=n,n=n.dispatch=Dw.bind(null,an,n),[i.memoizedState,n]}function gl(n,i,a,u){return n={tag:n,create:i,destroy:a,deps:u,next:null},i=an.updateQueue,i===null?(i={lastEffect:null,stores:null},an.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(u=a.next,a.next=n,n.next=u,i.lastEffect=n)),n}function j0(){return yi().memoizedState}function zc(n,i,a,u){var p=sr();an.flags|=n,p.memoizedState=gl(1|i,a,void 0,u===void 0?null:u)}function Bc(n,i,a,u){var p=yi();u=u===void 0?null:u;var _=void 0;if(xn!==null){var A=xn.memoizedState;if(_=A.destroy,u!==null&&Yd(u,A.deps)){p.memoizedState=gl(i,a,_,u);return}}an.flags|=n,p.memoizedState=gl(1|i,a,_,u)}function Y0(n,i){return zc(8390656,8,n,i)}function Qd(n,i){return Bc(2048,8,n,i)}function $0(n,i){return Bc(4,2,n,i)}function Z0(n,i){return Bc(4,4,n,i)}function K0(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function J0(n,i,a){return a=a!=null?a.concat([n]):null,Bc(4,4,K0.bind(null,i,n),a)}function eh(){}function Q0(n,i){var a=yi();i=i===void 0?null:i;var u=a.memoizedState;return u!==null&&i!==null&&Yd(i,u[1])?u[0]:(a.memoizedState=[n,i],n)}function eg(n,i){var a=yi();i=i===void 0?null:i;var u=a.memoizedState;return u!==null&&i!==null&&Yd(i,u[1])?u[0]:(n=n(),a.memoizedState=[n,i],n)}function tg(n,i,a){return(Zs&21)===0?(n.baseState&&(n.baseState=!1,ti=!0),n.memoizedState=a):(Oi(a,i)||(a=nn(),an.lanes|=a,Ks|=a,n.baseState=!0),i)}function Pw(n,i){var a=Et;Et=a!==0&&4>a?a:4,n(!0);var u=jd.transition;jd.transition={};try{n(!1),i()}finally{Et=a,jd.transition=u}}function ng(){return yi().memoizedState}function Lw(n,i,a){var u=gs(n);if(a={lane:u,action:a,hasEagerState:!1,eagerState:null,next:null},ig(n))rg(i,a);else if(a=U0(n,i,a,u),a!==null){var p=qn();Vi(a,n,u,p),sg(a,i,u)}}function Dw(n,i,a){var u=gs(n),p={lane:u,action:a,hasEagerState:!1,eagerState:null,next:null};if(ig(n))rg(i,p);else{var _=n.alternate;if(n.lanes===0&&(_===null||_.lanes===0)&&(_=i.lastRenderedReducer,_!==null))try{var A=i.lastRenderedState,k=_(A,a);if(p.hasEagerState=!0,p.eagerState=k,Oi(k,A)){var X=i.interleaved;X===null?(p.next=p,Hd(i)):(p.next=X.next,X.next=p),i.interleaved=p;return}}catch{}finally{}a=U0(n,i,p,u),a!==null&&(p=qn(),Vi(a,n,u,p),sg(a,i,u))}}function ig(n){var i=n.alternate;return n===an||i!==null&&i===an}function rg(n,i){hl=kc=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function sg(n,i,a){if((a&4194240)!==0){var u=i.lanes;u&=n.pendingLanes,a|=u,i.lanes=a,di(n,a)}}var Hc={readContext:xi,useCallback:zn,useContext:zn,useEffect:zn,useImperativeHandle:zn,useInsertionEffect:zn,useLayoutEffect:zn,useMemo:zn,useReducer:zn,useRef:zn,useState:zn,useDebugValue:zn,useDeferredValue:zn,useTransition:zn,useMutableSource:zn,useSyncExternalStore:zn,useId:zn,unstable_isNewReconciler:!1},Iw={readContext:xi,useCallback:function(n,i){return sr().memoizedState=[n,i===void 0?null:i],n},useContext:xi,useEffect:Y0,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,zc(4194308,4,K0.bind(null,i,n),a)},useLayoutEffect:function(n,i){return zc(4194308,4,n,i)},useInsertionEffect:function(n,i){return zc(4,2,n,i)},useMemo:function(n,i){var a=sr();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var u=sr();return i=a!==void 0?a(i):i,u.memoizedState=u.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},u.queue=n,n=n.dispatch=Lw.bind(null,an,n),[u.memoizedState,n]},useRef:function(n){var i=sr();return n={current:n},i.memoizedState=n},useState:q0,useDebugValue:eh,useDeferredValue:function(n){return sr().memoizedState=n},useTransition:function(){var n=q0(!1),i=n[0];return n=Pw.bind(null,n[1]),sr().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var u=an,p=sr();if(rn){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),Cn===null)throw Error(t(349));(Zs&30)!==0||H0(u,i,a)}p.memoizedState=a;var _={value:a,getSnapshot:i};return p.queue=_,Y0(G0.bind(null,u,_,n),[n]),u.flags|=2048,gl(9,V0.bind(null,u,_,a,i),void 0,null),a},useId:function(){var n=sr(),i=Cn.identifierPrefix;if(rn){var a=Dr,u=Lr;a=(u&~(1<<32-Ft(u)-1)).toString(32)+a,i=":"+i+"R"+a,a=pl++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=bw++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},Uw={readContext:xi,useCallback:Q0,useContext:xi,useEffect:Qd,useImperativeHandle:J0,useInsertionEffect:$0,useLayoutEffect:Z0,useMemo:eg,useReducer:Kd,useRef:j0,useState:function(){return Kd(ml)},useDebugValue:eh,useDeferredValue:function(n){var i=yi();return tg(i,xn.memoizedState,n)},useTransition:function(){var n=Kd(ml)[0],i=yi().memoizedState;return[n,i]},useMutableSource:z0,useSyncExternalStore:B0,useId:ng,unstable_isNewReconciler:!1},Nw={readContext:xi,useCallback:Q0,useContext:xi,useEffect:Qd,useImperativeHandle:J0,useInsertionEffect:$0,useLayoutEffect:Z0,useMemo:eg,useReducer:Jd,useRef:j0,useState:function(){return Jd(ml)},useDebugValue:eh,useDeferredValue:function(n){var i=yi();return xn===null?i.memoizedState=n:tg(i,xn.memoizedState,n)},useTransition:function(){var n=Jd(ml)[0],i=yi().memoizedState;return[n,i]},useMutableSource:z0,useSyncExternalStore:B0,useId:ng,unstable_isNewReconciler:!1};function zi(n,i){if(n&&n.defaultProps){i=Q({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function th(n,i,a,u){i=n.memoizedState,a=a(u,i),a=a==null?i:Q({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var Vc={isMounted:function(n){return(n=n._reactInternals)?Kn(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var u=qn(),p=gs(n),_=Ur(u,p);_.payload=i,a!=null&&(_.callback=a),i=ds(n,_,p),i!==null&&(Vi(i,n,p,u),Uc(i,n,p))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var u=qn(),p=gs(n),_=Ur(u,p);_.tag=1,_.payload=i,a!=null&&(_.callback=a),i=ds(n,_,p),i!==null&&(Vi(i,n,p,u),Uc(i,n,p))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=qn(),u=gs(n),p=Ur(a,u);p.tag=2,i!=null&&(p.callback=i),i=ds(n,p,u),i!==null&&(Vi(i,n,u,a),Uc(i,n,u))}};function og(n,i,a,u,p,_,A){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(u,_,A):i.prototype&&i.prototype.isPureReactComponent?!nl(a,u)||!nl(p,_):!0}function ag(n,i,a){var u=!1,p=cs,_=i.contextType;return typeof _=="object"&&_!==null?_=xi(_):(p=ei(i)?Xs:kn.current,u=i.contextTypes,_=(u=u!=null)?ta(n,p):cs),i=new i(a,_),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Vc,n.stateNode=i,i._reactInternals=n,u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=p,n.__reactInternalMemoizedMaskedChildContext=_),i}function lg(n,i,a,u){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,u),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,u),i.state!==n&&Vc.enqueueReplaceState(i,i.state,null)}function nh(n,i,a,u){var p=n.stateNode;p.props=a,p.state=n.memoizedState,p.refs={},Vd(n);var _=i.contextType;typeof _=="object"&&_!==null?p.context=xi(_):(_=ei(i)?Xs:kn.current,p.context=ta(n,_)),p.state=n.memoizedState,_=i.getDerivedStateFromProps,typeof _=="function"&&(th(n,i,_,a),p.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof p.getSnapshotBeforeUpdate=="function"||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(i=p.state,typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount(),i!==p.state&&Vc.enqueueReplaceState(p,p.state,null),Nc(n,a,p,u),p.state=n.memoizedState),typeof p.componentDidMount=="function"&&(n.flags|=4194308)}function ca(n,i){try{var a="",u=i;do a+=pe(u),u=u.return;while(u);var p=a}catch(_){p=`
Error generating stack: `+_.message+`
`+_.stack}return{value:n,source:i,stack:p,digest:null}}function ih(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function rh(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var Fw=typeof WeakMap=="function"?WeakMap:Map;function cg(n,i,a){a=Ur(-1,a),a.tag=3,a.payload={element:null};var u=i.value;return a.callback=function(){$c||($c=!0,xh=u),rh(n,i)},a}function ug(n,i,a){a=Ur(-1,a),a.tag=3;var u=n.type.getDerivedStateFromError;if(typeof u=="function"){var p=i.value;a.payload=function(){return u(p)},a.callback=function(){rh(n,i)}}var _=n.stateNode;return _!==null&&typeof _.componentDidCatch=="function"&&(a.callback=function(){rh(n,i),typeof u!="function"&&(ps===null?ps=new Set([this]):ps.add(this));var A=i.stack;this.componentDidCatch(i.value,{componentStack:A!==null?A:""})}),a}function fg(n,i,a){var u=n.pingCache;if(u===null){u=n.pingCache=new Fw;var p=new Set;u.set(i,p)}else p=u.get(i),p===void 0&&(p=new Set,u.set(i,p));p.has(a)||(p.add(a),n=Zw.bind(null,n,i,a),i.then(n,n))}function dg(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function hg(n,i,a,u,p){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=Ur(-1,1),i.tag=2,ds(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=p,n)}var Ow=T.ReactCurrentOwner,ti=!1;function Xn(n,i,a,u){i.child=n===null?I0(i,null,a,u):sa(i,n.child,a,u)}function pg(n,i,a,u,p){a=a.render;var _=i.ref;return aa(i,p),u=$d(n,i,a,u,_,p),a=Zd(),n!==null&&!ti?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~p,Nr(n,i,p)):(rn&&a&&Dd(i),i.flags|=1,Xn(n,i,u,p),i.child)}function mg(n,i,a,u,p){if(n===null){var _=a.type;return typeof _=="function"&&!Ah(_)&&_.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=_,gg(n,i,_,u,p)):(n=tu(a.type,null,u,i,i.mode,p),n.ref=i.ref,n.return=i,i.child=n)}if(_=n.child,(n.lanes&p)===0){var A=_.memoizedProps;if(a=a.compare,a=a!==null?a:nl,a(A,u)&&n.ref===i.ref)return Nr(n,i,p)}return i.flags|=1,n=_s(_,u),n.ref=i.ref,n.return=i,i.child=n}function gg(n,i,a,u,p){if(n!==null){var _=n.memoizedProps;if(nl(_,u)&&n.ref===i.ref)if(ti=!1,i.pendingProps=u=_,(n.lanes&p)!==0)(n.flags&131072)!==0&&(ti=!0);else return i.lanes=n.lanes,Nr(n,i,p)}return sh(n,i,a,u,p)}function vg(n,i,a){var u=i.pendingProps,p=u.children,_=n!==null?n.memoizedState:null;if(u.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Yt(fa,ci),ci|=a;else{if((a&1073741824)===0)return n=_!==null?_.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Yt(fa,ci),ci|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},u=_!==null?_.baseLanes:a,Yt(fa,ci),ci|=u}else _!==null?(u=_.baseLanes|a,i.memoizedState=null):u=a,Yt(fa,ci),ci|=u;return Xn(n,i,p,a),i.child}function _g(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function sh(n,i,a,u,p){var _=ei(a)?Xs:kn.current;return _=ta(i,_),aa(i,p),a=$d(n,i,a,u,_,p),u=Zd(),n!==null&&!ti?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~p,Nr(n,i,p)):(rn&&u&&Dd(i),i.flags|=1,Xn(n,i,a,p),i.child)}function xg(n,i,a,u,p){if(ei(a)){var _=!0;Ac(i)}else _=!1;if(aa(i,p),i.stateNode===null)Wc(n,i),ag(i,a,u),nh(i,a,u,p),u=!0;else if(n===null){var A=i.stateNode,k=i.memoizedProps;A.props=k;var X=A.context,ue=a.contextType;typeof ue=="object"&&ue!==null?ue=xi(ue):(ue=ei(a)?Xs:kn.current,ue=ta(i,ue));var Ae=a.getDerivedStateFromProps,Re=typeof Ae=="function"||typeof A.getSnapshotBeforeUpdate=="function";Re||typeof A.UNSAFE_componentWillReceiveProps!="function"&&typeof A.componentWillReceiveProps!="function"||(k!==u||X!==ue)&&lg(i,A,u,ue),fs=!1;var we=i.memoizedState;A.state=we,Nc(i,u,A,p),X=i.memoizedState,k!==u||we!==X||Qn.current||fs?(typeof Ae=="function"&&(th(i,a,Ae,u),X=i.memoizedState),(k=fs||og(i,a,k,u,we,X,ue))?(Re||typeof A.UNSAFE_componentWillMount!="function"&&typeof A.componentWillMount!="function"||(typeof A.componentWillMount=="function"&&A.componentWillMount(),typeof A.UNSAFE_componentWillMount=="function"&&A.UNSAFE_componentWillMount()),typeof A.componentDidMount=="function"&&(i.flags|=4194308)):(typeof A.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=u,i.memoizedState=X),A.props=u,A.state=X,A.context=ue,u=k):(typeof A.componentDidMount=="function"&&(i.flags|=4194308),u=!1)}else{A=i.stateNode,N0(n,i),k=i.memoizedProps,ue=i.type===i.elementType?k:zi(i.type,k),A.props=ue,Re=i.pendingProps,we=A.context,X=a.contextType,typeof X=="object"&&X!==null?X=xi(X):(X=ei(a)?Xs:kn.current,X=ta(i,X));var Ze=a.getDerivedStateFromProps;(Ae=typeof Ze=="function"||typeof A.getSnapshotBeforeUpdate=="function")||typeof A.UNSAFE_componentWillReceiveProps!="function"&&typeof A.componentWillReceiveProps!="function"||(k!==Re||we!==X)&&lg(i,A,u,X),fs=!1,we=i.memoizedState,A.state=we,Nc(i,u,A,p);var Qe=i.memoizedState;k!==Re||we!==Qe||Qn.current||fs?(typeof Ze=="function"&&(th(i,a,Ze,u),Qe=i.memoizedState),(ue=fs||og(i,a,ue,u,we,Qe,X)||!1)?(Ae||typeof A.UNSAFE_componentWillUpdate!="function"&&typeof A.componentWillUpdate!="function"||(typeof A.componentWillUpdate=="function"&&A.componentWillUpdate(u,Qe,X),typeof A.UNSAFE_componentWillUpdate=="function"&&A.UNSAFE_componentWillUpdate(u,Qe,X)),typeof A.componentDidUpdate=="function"&&(i.flags|=4),typeof A.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof A.componentDidUpdate!="function"||k===n.memoizedProps&&we===n.memoizedState||(i.flags|=4),typeof A.getSnapshotBeforeUpdate!="function"||k===n.memoizedProps&&we===n.memoizedState||(i.flags|=1024),i.memoizedProps=u,i.memoizedState=Qe),A.props=u,A.state=Qe,A.context=X,u=ue):(typeof A.componentDidUpdate!="function"||k===n.memoizedProps&&we===n.memoizedState||(i.flags|=4),typeof A.getSnapshotBeforeUpdate!="function"||k===n.memoizedProps&&we===n.memoizedState||(i.flags|=1024),u=!1)}return oh(n,i,a,u,_,p)}function oh(n,i,a,u,p,_){_g(n,i);var A=(i.flags&128)!==0;if(!u&&!A)return p&&E0(i,a,!1),Nr(n,i,_);u=i.stateNode,Ow.current=i;var k=A&&typeof a.getDerivedStateFromError!="function"?null:u.render();return i.flags|=1,n!==null&&A?(i.child=sa(i,n.child,null,_),i.child=sa(i,null,k,_)):Xn(n,i,k,_),i.memoizedState=u.state,p&&E0(i,a,!0),i.child}function yg(n){var i=n.stateNode;i.pendingContext?M0(n,i.pendingContext,i.pendingContext!==i.context):i.context&&M0(n,i.context,!1),Gd(n,i.containerInfo)}function Sg(n,i,a,u,p){return ra(),Fd(p),i.flags|=256,Xn(n,i,a,u),i.child}var ah={dehydrated:null,treeContext:null,retryLane:0};function lh(n){return{baseLanes:n,cachePool:null,transitions:null}}function Mg(n,i,a){var u=i.pendingProps,p=on.current,_=!1,A=(i.flags&128)!==0,k;if((k=A)||(k=n!==null&&n.memoizedState===null?!1:(p&2)!==0),k?(_=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(p|=1),Yt(on,p&1),n===null)return Nd(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(A=u.children,n=u.fallback,_?(u=i.mode,_=i.child,A={mode:"hidden",children:A},(u&1)===0&&_!==null?(_.childLanes=0,_.pendingProps=A):_=nu(A,u,0,null),n=to(n,u,a,null),_.return=i,n.return=i,_.sibling=n,i.child=_,i.child.memoizedState=lh(a),i.memoizedState=ah,n):ch(i,A));if(p=n.memoizedState,p!==null&&(k=p.dehydrated,k!==null))return kw(n,i,A,u,k,p,a);if(_){_=u.fallback,A=i.mode,p=n.child,k=p.sibling;var X={mode:"hidden",children:u.children};return(A&1)===0&&i.child!==p?(u=i.child,u.childLanes=0,u.pendingProps=X,i.deletions=null):(u=_s(p,X),u.subtreeFlags=p.subtreeFlags&14680064),k!==null?_=_s(k,_):(_=to(_,A,a,null),_.flags|=2),_.return=i,u.return=i,u.sibling=_,i.child=u,u=_,_=i.child,A=n.child.memoizedState,A=A===null?lh(a):{baseLanes:A.baseLanes|a,cachePool:null,transitions:A.transitions},_.memoizedState=A,_.childLanes=n.childLanes&~a,i.memoizedState=ah,u}return _=n.child,n=_.sibling,u=_s(_,{mode:"visible",children:u.children}),(i.mode&1)===0&&(u.lanes=a),u.return=i,u.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=u,i.memoizedState=null,u}function ch(n,i){return i=nu({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function Gc(n,i,a,u){return u!==null&&Fd(u),sa(i,n.child,null,a),n=ch(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function kw(n,i,a,u,p,_,A){if(a)return i.flags&256?(i.flags&=-257,u=ih(Error(t(422))),Gc(n,i,A,u)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(_=u.fallback,p=i.mode,u=nu({mode:"visible",children:u.children},p,0,null),_=to(_,p,A,null),_.flags|=2,u.return=i,_.return=i,u.sibling=_,i.child=u,(i.mode&1)!==0&&sa(i,n.child,null,A),i.child.memoizedState=lh(A),i.memoizedState=ah,_);if((i.mode&1)===0)return Gc(n,i,A,null);if(p.data==="$!"){if(u=p.nextSibling&&p.nextSibling.dataset,u)var k=u.dgst;return u=k,_=Error(t(419)),u=ih(_,u,void 0),Gc(n,i,A,u)}if(k=(A&n.childLanes)!==0,ti||k){if(u=Cn,u!==null){switch(A&-A){case 4:p=2;break;case 16:p=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:p=32;break;case 536870912:p=268435456;break;default:p=0}p=(p&(u.suspendedLanes|A))!==0?0:p,p!==0&&p!==_.retryLane&&(_.retryLane=p,Ir(n,p),Vi(u,n,p,-1))}return Th(),u=ih(Error(t(421))),Gc(n,i,A,u)}return p.data==="$?"?(i.flags|=128,i.child=n.child,i=Kw.bind(null,n),p._reactRetry=i,null):(n=_.treeContext,li=as(p.nextSibling),ai=i,rn=!0,ki=null,n!==null&&(vi[_i++]=Lr,vi[_i++]=Dr,vi[_i++]=qs,Lr=n.id,Dr=n.overflow,qs=i),i=ch(i,u.children),i.flags|=4096,i)}function wg(n,i,a){n.lanes|=i;var u=n.alternate;u!==null&&(u.lanes|=i),Bd(n.return,i,a)}function uh(n,i,a,u,p){var _=n.memoizedState;_===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:u,tail:a,tailMode:p}:(_.isBackwards=i,_.rendering=null,_.renderingStartTime=0,_.last=u,_.tail=a,_.tailMode=p)}function Eg(n,i,a){var u=i.pendingProps,p=u.revealOrder,_=u.tail;if(Xn(n,i,u.children,a),u=on.current,(u&2)!==0)u=u&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&wg(n,a,i);else if(n.tag===19)wg(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}u&=1}if(Yt(on,u),(i.mode&1)===0)i.memoizedState=null;else switch(p){case"forwards":for(a=i.child,p=null;a!==null;)n=a.alternate,n!==null&&Fc(n)===null&&(p=a),a=a.sibling;a=p,a===null?(p=i.child,i.child=null):(p=a.sibling,a.sibling=null),uh(i,!1,p,a,_);break;case"backwards":for(a=null,p=i.child,i.child=null;p!==null;){if(n=p.alternate,n!==null&&Fc(n)===null){i.child=p;break}n=p.sibling,p.sibling=a,a=p,p=n}uh(i,!0,a,null,_);break;case"together":uh(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Wc(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Nr(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),Ks|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=_s(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=_s(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function zw(n,i,a){switch(i.tag){case 3:yg(i),ra();break;case 5:k0(i);break;case 1:ei(i.type)&&Ac(i);break;case 4:Gd(i,i.stateNode.containerInfo);break;case 10:var u=i.type._context,p=i.memoizedProps.value;Yt(Dc,u._currentValue),u._currentValue=p;break;case 13:if(u=i.memoizedState,u!==null)return u.dehydrated!==null?(Yt(on,on.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?Mg(n,i,a):(Yt(on,on.current&1),n=Nr(n,i,a),n!==null?n.sibling:null);Yt(on,on.current&1);break;case 19:if(u=(a&i.childLanes)!==0,(n.flags&128)!==0){if(u)return Eg(n,i,a);i.flags|=128}if(p=i.memoizedState,p!==null&&(p.rendering=null,p.tail=null,p.lastEffect=null),Yt(on,on.current),u)break;return null;case 22:case 23:return i.lanes=0,vg(n,i,a)}return Nr(n,i,a)}var Tg,fh,Ag,Cg;Tg=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},fh=function(){},Ag=function(n,i,a,u){var p=n.memoizedProps;if(p!==u){n=i.stateNode,$s(rr.current);var _=null;switch(a){case"input":p=N(n,p),u=N(n,u),_=[];break;case"select":p=Q({},p,{value:void 0}),u=Q({},u,{value:void 0}),_=[];break;case"textarea":p=R(n,p),u=R(n,u),_=[];break;default:typeof p.onClick!="function"&&typeof u.onClick=="function"&&(n.onclick=wc)}pt(a,u);var A;a=null;for(ue in p)if(!u.hasOwnProperty(ue)&&p.hasOwnProperty(ue)&&p[ue]!=null)if(ue==="style"){var k=p[ue];for(A in k)k.hasOwnProperty(A)&&(a||(a={}),a[A]="")}else ue!=="dangerouslySetInnerHTML"&&ue!=="children"&&ue!=="suppressContentEditableWarning"&&ue!=="suppressHydrationWarning"&&ue!=="autoFocus"&&(o.hasOwnProperty(ue)?_||(_=[]):(_=_||[]).push(ue,null));for(ue in u){var X=u[ue];if(k=p!=null?p[ue]:void 0,u.hasOwnProperty(ue)&&X!==k&&(X!=null||k!=null))if(ue==="style")if(k){for(A in k)!k.hasOwnProperty(A)||X&&X.hasOwnProperty(A)||(a||(a={}),a[A]="");for(A in X)X.hasOwnProperty(A)&&k[A]!==X[A]&&(a||(a={}),a[A]=X[A])}else a||(_||(_=[]),_.push(ue,a)),a=X;else ue==="dangerouslySetInnerHTML"?(X=X?X.__html:void 0,k=k?k.__html:void 0,X!=null&&k!==X&&(_=_||[]).push(ue,X)):ue==="children"?typeof X!="string"&&typeof X!="number"||(_=_||[]).push(ue,""+X):ue!=="suppressContentEditableWarning"&&ue!=="suppressHydrationWarning"&&(o.hasOwnProperty(ue)?(X!=null&&ue==="onScroll"&&Zt("scroll",n),_||k===X||(_=[])):(_=_||[]).push(ue,X))}a&&(_=_||[]).push("style",a);var ue=_;(i.updateQueue=ue)&&(i.flags|=4)}},Cg=function(n,i,a,u){a!==u&&(i.flags|=4)};function vl(n,i){if(!rn)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var u=null;a!==null;)a.alternate!==null&&(u=a),a=a.sibling;u===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:u.sibling=null}}function Bn(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,u=0;if(i)for(var p=n.child;p!==null;)a|=p.lanes|p.childLanes,u|=p.subtreeFlags&14680064,u|=p.flags&14680064,p.return=n,p=p.sibling;else for(p=n.child;p!==null;)a|=p.lanes|p.childLanes,u|=p.subtreeFlags,u|=p.flags,p.return=n,p=p.sibling;return n.subtreeFlags|=u,n.childLanes=a,i}function Bw(n,i,a){var u=i.pendingProps;switch(Id(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Bn(i),null;case 1:return ei(i.type)&&Tc(),Bn(i),null;case 3:return u=i.stateNode,la(),Kt(Qn),Kt(kn),qd(),u.pendingContext&&(u.context=u.pendingContext,u.pendingContext=null),(n===null||n.child===null)&&(Pc(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,ki!==null&&(Mh(ki),ki=null))),fh(n,i),Bn(i),null;case 5:Wd(i);var p=$s(dl.current);if(a=i.type,n!==null&&i.stateNode!=null)Ag(n,i,a,u,p),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!u){if(i.stateNode===null)throw Error(t(166));return Bn(i),null}if(n=$s(rr.current),Pc(i)){u=i.stateNode,a=i.type;var _=i.memoizedProps;switch(u[ir]=i,u[al]=_,n=(i.mode&1)!==0,a){case"dialog":Zt("cancel",u),Zt("close",u);break;case"iframe":case"object":case"embed":Zt("load",u);break;case"video":case"audio":for(p=0;p<rl.length;p++)Zt(rl[p],u);break;case"source":Zt("error",u);break;case"img":case"image":case"link":Zt("error",u),Zt("load",u);break;case"details":Zt("toggle",u);break;case"input":We(u,_),Zt("invalid",u);break;case"select":u._wrapperState={wasMultiple:!!_.multiple},Zt("invalid",u);break;case"textarea":K(u,_),Zt("invalid",u)}pt(a,_),p=null;for(var A in _)if(_.hasOwnProperty(A)){var k=_[A];A==="children"?typeof k=="string"?u.textContent!==k&&(_.suppressHydrationWarning!==!0&&Mc(u.textContent,k,n),p=["children",k]):typeof k=="number"&&u.textContent!==""+k&&(_.suppressHydrationWarning!==!0&&Mc(u.textContent,k,n),p=["children",""+k]):o.hasOwnProperty(A)&&k!=null&&A==="onScroll"&&Zt("scroll",u)}switch(a){case"input":ft(u),oe(u,_,!0);break;case"textarea":ft(u),xe(u);break;case"select":case"option":break;default:typeof _.onClick=="function"&&(u.onclick=wc)}u=p,i.updateQueue=u,u!==null&&(i.flags|=4)}else{A=p.nodeType===9?p:p.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=de(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=A.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof u.is=="string"?n=A.createElement(a,{is:u.is}):(n=A.createElement(a),a==="select"&&(A=n,u.multiple?A.multiple=!0:u.size&&(A.size=u.size))):n=A.createElementNS(n,a),n[ir]=i,n[al]=u,Tg(n,i,!1,!1),i.stateNode=n;e:{switch(A=at(a,u),a){case"dialog":Zt("cancel",n),Zt("close",n),p=u;break;case"iframe":case"object":case"embed":Zt("load",n),p=u;break;case"video":case"audio":for(p=0;p<rl.length;p++)Zt(rl[p],n);p=u;break;case"source":Zt("error",n),p=u;break;case"img":case"image":case"link":Zt("error",n),Zt("load",n),p=u;break;case"details":Zt("toggle",n),p=u;break;case"input":We(n,u),p=N(n,u),Zt("invalid",n);break;case"option":p=u;break;case"select":n._wrapperState={wasMultiple:!!u.multiple},p=Q({},u,{value:void 0}),Zt("invalid",n);break;case"textarea":K(n,u),p=R(n,u),Zt("invalid",n);break;default:p=u}pt(a,p),k=p;for(_ in k)if(k.hasOwnProperty(_)){var X=k[_];_==="style"?st(n,X):_==="dangerouslySetInnerHTML"?(X=X?X.__html:void 0,X!=null&&He(n,X)):_==="children"?typeof X=="string"?(a!=="textarea"||X!=="")&&qe(n,X):typeof X=="number"&&qe(n,""+X):_!=="suppressContentEditableWarning"&&_!=="suppressHydrationWarning"&&_!=="autoFocus"&&(o.hasOwnProperty(_)?X!=null&&_==="onScroll"&&Zt("scroll",n):X!=null&&w(n,_,X,A))}switch(a){case"input":ft(n),oe(n,u,!1);break;case"textarea":ft(n),xe(n);break;case"option":u.value!=null&&n.setAttribute("value",""+Le(u.value));break;case"select":n.multiple=!!u.multiple,_=u.value,_!=null?D(n,!!u.multiple,_,!1):u.defaultValue!=null&&D(n,!!u.multiple,u.defaultValue,!0);break;default:typeof p.onClick=="function"&&(n.onclick=wc)}switch(a){case"button":case"input":case"select":case"textarea":u=!!u.autoFocus;break e;case"img":u=!0;break e;default:u=!1}}u&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return Bn(i),null;case 6:if(n&&i.stateNode!=null)Cg(n,i,n.memoizedProps,u);else{if(typeof u!="string"&&i.stateNode===null)throw Error(t(166));if(a=$s(dl.current),$s(rr.current),Pc(i)){if(u=i.stateNode,a=i.memoizedProps,u[ir]=i,(_=u.nodeValue!==a)&&(n=ai,n!==null))switch(n.tag){case 3:Mc(u.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Mc(u.nodeValue,a,(n.mode&1)!==0)}_&&(i.flags|=4)}else u=(a.nodeType===9?a:a.ownerDocument).createTextNode(u),u[ir]=i,i.stateNode=u}return Bn(i),null;case 13:if(Kt(on),u=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(rn&&li!==null&&(i.mode&1)!==0&&(i.flags&128)===0)P0(),ra(),i.flags|=98560,_=!1;else if(_=Pc(i),u!==null&&u.dehydrated!==null){if(n===null){if(!_)throw Error(t(318));if(_=i.memoizedState,_=_!==null?_.dehydrated:null,!_)throw Error(t(317));_[ir]=i}else ra(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Bn(i),_=!1}else ki!==null&&(Mh(ki),ki=null),_=!0;if(!_)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(u=u!==null,u!==(n!==null&&n.memoizedState!==null)&&u&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(on.current&1)!==0?yn===0&&(yn=3):Th())),i.updateQueue!==null&&(i.flags|=4),Bn(i),null);case 4:return la(),fh(n,i),n===null&&sl(i.stateNode.containerInfo),Bn(i),null;case 10:return zd(i.type._context),Bn(i),null;case 17:return ei(i.type)&&Tc(),Bn(i),null;case 19:if(Kt(on),_=i.memoizedState,_===null)return Bn(i),null;if(u=(i.flags&128)!==0,A=_.rendering,A===null)if(u)vl(_,!1);else{if(yn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(A=Fc(n),A!==null){for(i.flags|=128,vl(_,!1),u=A.updateQueue,u!==null&&(i.updateQueue=u,i.flags|=4),i.subtreeFlags=0,u=a,a=i.child;a!==null;)_=a,n=u,_.flags&=14680066,A=_.alternate,A===null?(_.childLanes=0,_.lanes=n,_.child=null,_.subtreeFlags=0,_.memoizedProps=null,_.memoizedState=null,_.updateQueue=null,_.dependencies=null,_.stateNode=null):(_.childLanes=A.childLanes,_.lanes=A.lanes,_.child=A.child,_.subtreeFlags=0,_.deletions=null,_.memoizedProps=A.memoizedProps,_.memoizedState=A.memoizedState,_.updateQueue=A.updateQueue,_.type=A.type,n=A.dependencies,_.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return Yt(on,on.current&1|2),i.child}n=n.sibling}_.tail!==null&&j()>da&&(i.flags|=128,u=!0,vl(_,!1),i.lanes=4194304)}else{if(!u)if(n=Fc(A),n!==null){if(i.flags|=128,u=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),vl(_,!0),_.tail===null&&_.tailMode==="hidden"&&!A.alternate&&!rn)return Bn(i),null}else 2*j()-_.renderingStartTime>da&&a!==1073741824&&(i.flags|=128,u=!0,vl(_,!1),i.lanes=4194304);_.isBackwards?(A.sibling=i.child,i.child=A):(a=_.last,a!==null?a.sibling=A:i.child=A,_.last=A)}return _.tail!==null?(i=_.tail,_.rendering=i,_.tail=i.sibling,_.renderingStartTime=j(),i.sibling=null,a=on.current,Yt(on,u?a&1|2:a&1),i):(Bn(i),null);case 22:case 23:return Eh(),u=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==u&&(i.flags|=8192),u&&(i.mode&1)!==0?(ci&1073741824)!==0&&(Bn(i),i.subtreeFlags&6&&(i.flags|=8192)):Bn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function Hw(n,i){switch(Id(i),i.tag){case 1:return ei(i.type)&&Tc(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return la(),Kt(Qn),Kt(kn),qd(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return Wd(i),null;case 13:if(Kt(on),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));ra()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Kt(on),null;case 4:return la(),null;case 10:return zd(i.type._context),null;case 22:case 23:return Eh(),null;case 24:return null;default:return null}}var Xc=!1,Hn=!1,Vw=typeof WeakSet=="function"?WeakSet:Set,Je=null;function ua(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(u){cn(n,i,u)}else a.current=null}function dh(n,i,a){try{a()}catch(u){cn(n,i,u)}}var Rg=!1;function Gw(n,i){if(Ed=Bs,n=o0(),gd(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var u=a.getSelection&&a.getSelection();if(u&&u.rangeCount!==0){a=u.anchorNode;var p=u.anchorOffset,_=u.focusNode;u=u.focusOffset;try{a.nodeType,_.nodeType}catch{a=null;break e}var A=0,k=-1,X=-1,ue=0,Ae=0,Re=n,we=null;t:for(;;){for(var Ze;Re!==a||p!==0&&Re.nodeType!==3||(k=A+p),Re!==_||u!==0&&Re.nodeType!==3||(X=A+u),Re.nodeType===3&&(A+=Re.nodeValue.length),(Ze=Re.firstChild)!==null;)we=Re,Re=Ze;for(;;){if(Re===n)break t;if(we===a&&++ue===p&&(k=A),we===_&&++Ae===u&&(X=A),(Ze=Re.nextSibling)!==null)break;Re=we,we=Re.parentNode}Re=Ze}a=k===-1||X===-1?null:{start:k,end:X}}else a=null}a=a||{start:0,end:0}}else a=null;for(Td={focusedElem:n,selectionRange:a},Bs=!1,Je=i;Je!==null;)if(i=Je,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,Je=n;else for(;Je!==null;){i=Je;try{var Qe=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(Qe!==null){var et=Qe.memoizedProps,dn=Qe.memoizedState,ne=i.stateNode,$=ne.getSnapshotBeforeUpdate(i.elementType===i.type?et:zi(i.type,et),dn);ne.__reactInternalSnapshotBeforeUpdate=$}break;case 3:var re=i.stateNode.containerInfo;re.nodeType===1?re.textContent="":re.nodeType===9&&re.documentElement&&re.removeChild(re.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ie){cn(i,i.return,Ie)}if(n=i.sibling,n!==null){n.return=i.return,Je=n;break}Je=i.return}return Qe=Rg,Rg=!1,Qe}function _l(n,i,a){var u=i.updateQueue;if(u=u!==null?u.lastEffect:null,u!==null){var p=u=u.next;do{if((p.tag&n)===n){var _=p.destroy;p.destroy=void 0,_!==void 0&&dh(i,a,_)}p=p.next}while(p!==u)}}function qc(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var u=a.create;a.destroy=u()}a=a.next}while(a!==i)}}function hh(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function bg(n){var i=n.alternate;i!==null&&(n.alternate=null,bg(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[ir],delete i[al],delete i[bd],delete i[Tw],delete i[Aw])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Pg(n){return n.tag===5||n.tag===3||n.tag===4}function Lg(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Pg(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function ph(n,i,a){var u=n.tag;if(u===5||u===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=wc));else if(u!==4&&(n=n.child,n!==null))for(ph(n,i,a),n=n.sibling;n!==null;)ph(n,i,a),n=n.sibling}function mh(n,i,a){var u=n.tag;if(u===5||u===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(u!==4&&(n=n.child,n!==null))for(mh(n,i,a),n=n.sibling;n!==null;)mh(n,i,a),n=n.sibling}var Ln=null,Bi=!1;function hs(n,i,a){for(a=a.child;a!==null;)Dg(n,i,a),a=a.sibling}function Dg(n,i,a){if(gt&&typeof gt.onCommitFiberUnmount=="function")try{gt.onCommitFiberUnmount(nt,a)}catch{}switch(a.tag){case 5:Hn||ua(a,i);case 6:var u=Ln,p=Bi;Ln=null,hs(n,i,a),Ln=u,Bi=p,Ln!==null&&(Bi?(n=Ln,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):Ln.removeChild(a.stateNode));break;case 18:Ln!==null&&(Bi?(n=Ln,a=a.stateNode,n.nodeType===8?Rd(n.parentNode,a):n.nodeType===1&&Rd(n,a),Qr(n)):Rd(Ln,a.stateNode));break;case 4:u=Ln,p=Bi,Ln=a.stateNode.containerInfo,Bi=!0,hs(n,i,a),Ln=u,Bi=p;break;case 0:case 11:case 14:case 15:if(!Hn&&(u=a.updateQueue,u!==null&&(u=u.lastEffect,u!==null))){p=u=u.next;do{var _=p,A=_.destroy;_=_.tag,A!==void 0&&((_&2)!==0||(_&4)!==0)&&dh(a,i,A),p=p.next}while(p!==u)}hs(n,i,a);break;case 1:if(!Hn&&(ua(a,i),u=a.stateNode,typeof u.componentWillUnmount=="function"))try{u.props=a.memoizedProps,u.state=a.memoizedState,u.componentWillUnmount()}catch(k){cn(a,i,k)}hs(n,i,a);break;case 21:hs(n,i,a);break;case 22:a.mode&1?(Hn=(u=Hn)||a.memoizedState!==null,hs(n,i,a),Hn=u):hs(n,i,a);break;default:hs(n,i,a)}}function Ig(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new Vw),i.forEach(function(u){var p=Jw.bind(null,n,u);a.has(u)||(a.add(u),u.then(p,p))})}}function Hi(n,i){var a=i.deletions;if(a!==null)for(var u=0;u<a.length;u++){var p=a[u];try{var _=n,A=i,k=A;e:for(;k!==null;){switch(k.tag){case 5:Ln=k.stateNode,Bi=!1;break e;case 3:Ln=k.stateNode.containerInfo,Bi=!0;break e;case 4:Ln=k.stateNode.containerInfo,Bi=!0;break e}k=k.return}if(Ln===null)throw Error(t(160));Dg(_,A,p),Ln=null,Bi=!1;var X=p.alternate;X!==null&&(X.return=null),p.return=null}catch(ue){cn(p,i,ue)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)Ug(i,n),i=i.sibling}function Ug(n,i){var a=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Hi(i,n),or(n),u&4){try{_l(3,n,n.return),qc(3,n)}catch(et){cn(n,n.return,et)}try{_l(5,n,n.return)}catch(et){cn(n,n.return,et)}}break;case 1:Hi(i,n),or(n),u&512&&a!==null&&ua(a,a.return);break;case 5:if(Hi(i,n),or(n),u&512&&a!==null&&ua(a,a.return),n.flags&32){var p=n.stateNode;try{qe(p,"")}catch(et){cn(n,n.return,et)}}if(u&4&&(p=n.stateNode,p!=null)){var _=n.memoizedProps,A=a!==null?a.memoizedProps:_,k=n.type,X=n.updateQueue;if(n.updateQueue=null,X!==null)try{k==="input"&&_.type==="radio"&&_.name!=null&&Se(p,_),at(k,A);var ue=at(k,_);for(A=0;A<X.length;A+=2){var Ae=X[A],Re=X[A+1];Ae==="style"?st(p,Re):Ae==="dangerouslySetInnerHTML"?He(p,Re):Ae==="children"?qe(p,Re):w(p,Ae,Re,ue)}switch(k){case"input":ve(p,_);break;case"textarea":fe(p,_);break;case"select":var we=p._wrapperState.wasMultiple;p._wrapperState.wasMultiple=!!_.multiple;var Ze=_.value;Ze!=null?D(p,!!_.multiple,Ze,!1):we!==!!_.multiple&&(_.defaultValue!=null?D(p,!!_.multiple,_.defaultValue,!0):D(p,!!_.multiple,_.multiple?[]:"",!1))}p[al]=_}catch(et){cn(n,n.return,et)}}break;case 6:if(Hi(i,n),or(n),u&4){if(n.stateNode===null)throw Error(t(162));p=n.stateNode,_=n.memoizedProps;try{p.nodeValue=_}catch(et){cn(n,n.return,et)}}break;case 3:if(Hi(i,n),or(n),u&4&&a!==null&&a.memoizedState.isDehydrated)try{Qr(i.containerInfo)}catch(et){cn(n,n.return,et)}break;case 4:Hi(i,n),or(n);break;case 13:Hi(i,n),or(n),p=n.child,p.flags&8192&&(_=p.memoizedState!==null,p.stateNode.isHidden=_,!_||p.alternate!==null&&p.alternate.memoizedState!==null||(_h=j())),u&4&&Ig(n);break;case 22:if(Ae=a!==null&&a.memoizedState!==null,n.mode&1?(Hn=(ue=Hn)||Ae,Hi(i,n),Hn=ue):Hi(i,n),or(n),u&8192){if(ue=n.memoizedState!==null,(n.stateNode.isHidden=ue)&&!Ae&&(n.mode&1)!==0)for(Je=n,Ae=n.child;Ae!==null;){for(Re=Je=Ae;Je!==null;){switch(we=Je,Ze=we.child,we.tag){case 0:case 11:case 14:case 15:_l(4,we,we.return);break;case 1:ua(we,we.return);var Qe=we.stateNode;if(typeof Qe.componentWillUnmount=="function"){u=we,a=we.return;try{i=u,Qe.props=i.memoizedProps,Qe.state=i.memoizedState,Qe.componentWillUnmount()}catch(et){cn(u,a,et)}}break;case 5:ua(we,we.return);break;case 22:if(we.memoizedState!==null){Og(Re);continue}}Ze!==null?(Ze.return=we,Je=Ze):Og(Re)}Ae=Ae.sibling}e:for(Ae=null,Re=n;;){if(Re.tag===5){if(Ae===null){Ae=Re;try{p=Re.stateNode,ue?(_=p.style,typeof _.setProperty=="function"?_.setProperty("display","none","important"):_.display="none"):(k=Re.stateNode,X=Re.memoizedProps.style,A=X!=null&&X.hasOwnProperty("display")?X.display:null,k.style.display=tt("display",A))}catch(et){cn(n,n.return,et)}}}else if(Re.tag===6){if(Ae===null)try{Re.stateNode.nodeValue=ue?"":Re.memoizedProps}catch(et){cn(n,n.return,et)}}else if((Re.tag!==22&&Re.tag!==23||Re.memoizedState===null||Re===n)&&Re.child!==null){Re.child.return=Re,Re=Re.child;continue}if(Re===n)break e;for(;Re.sibling===null;){if(Re.return===null||Re.return===n)break e;Ae===Re&&(Ae=null),Re=Re.return}Ae===Re&&(Ae=null),Re.sibling.return=Re.return,Re=Re.sibling}}break;case 19:Hi(i,n),or(n),u&4&&Ig(n);break;case 21:break;default:Hi(i,n),or(n)}}function or(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(Pg(a)){var u=a;break e}a=a.return}throw Error(t(160))}switch(u.tag){case 5:var p=u.stateNode;u.flags&32&&(qe(p,""),u.flags&=-33);var _=Lg(n);mh(n,_,p);break;case 3:case 4:var A=u.stateNode.containerInfo,k=Lg(n);ph(n,k,A);break;default:throw Error(t(161))}}catch(X){cn(n,n.return,X)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function Ww(n,i,a){Je=n,Ng(n)}function Ng(n,i,a){for(var u=(n.mode&1)!==0;Je!==null;){var p=Je,_=p.child;if(p.tag===22&&u){var A=p.memoizedState!==null||Xc;if(!A){var k=p.alternate,X=k!==null&&k.memoizedState!==null||Hn;k=Xc;var ue=Hn;if(Xc=A,(Hn=X)&&!ue)for(Je=p;Je!==null;)A=Je,X=A.child,A.tag===22&&A.memoizedState!==null?kg(p):X!==null?(X.return=A,Je=X):kg(p);for(;_!==null;)Je=_,Ng(_),_=_.sibling;Je=p,Xc=k,Hn=ue}Fg(n)}else(p.subtreeFlags&8772)!==0&&_!==null?(_.return=p,Je=_):Fg(n)}}function Fg(n){for(;Je!==null;){var i=Je;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Hn||qc(5,i);break;case 1:var u=i.stateNode;if(i.flags&4&&!Hn)if(a===null)u.componentDidMount();else{var p=i.elementType===i.type?a.memoizedProps:zi(i.type,a.memoizedProps);u.componentDidUpdate(p,a.memoizedState,u.__reactInternalSnapshotBeforeUpdate)}var _=i.updateQueue;_!==null&&O0(i,_,u);break;case 3:var A=i.updateQueue;if(A!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}O0(i,A,a)}break;case 5:var k=i.stateNode;if(a===null&&i.flags&4){a=k;var X=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":X.autoFocus&&a.focus();break;case"img":X.src&&(a.src=X.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var ue=i.alternate;if(ue!==null){var Ae=ue.memoizedState;if(Ae!==null){var Re=Ae.dehydrated;Re!==null&&Qr(Re)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Hn||i.flags&512&&hh(i)}catch(we){cn(i,i.return,we)}}if(i===n){Je=null;break}if(a=i.sibling,a!==null){a.return=i.return,Je=a;break}Je=i.return}}function Og(n){for(;Je!==null;){var i=Je;if(i===n){Je=null;break}var a=i.sibling;if(a!==null){a.return=i.return,Je=a;break}Je=i.return}}function kg(n){for(;Je!==null;){var i=Je;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{qc(4,i)}catch(X){cn(i,a,X)}break;case 1:var u=i.stateNode;if(typeof u.componentDidMount=="function"){var p=i.return;try{u.componentDidMount()}catch(X){cn(i,p,X)}}var _=i.return;try{hh(i)}catch(X){cn(i,_,X)}break;case 5:var A=i.return;try{hh(i)}catch(X){cn(i,A,X)}}}catch(X){cn(i,i.return,X)}if(i===n){Je=null;break}var k=i.sibling;if(k!==null){k.return=i.return,Je=k;break}Je=i.return}}var Xw=Math.ceil,jc=T.ReactCurrentDispatcher,gh=T.ReactCurrentOwner,Si=T.ReactCurrentBatchConfig,Ot=0,Cn=null,mn=null,Dn=0,ci=0,fa=ls(0),yn=0,xl=null,Ks=0,Yc=0,vh=0,yl=null,ni=null,_h=0,da=1/0,Fr=null,$c=!1,xh=null,ps=null,Zc=!1,ms=null,Kc=0,Sl=0,yh=null,Jc=-1,Qc=0;function qn(){return(Ot&6)!==0?j():Jc!==-1?Jc:Jc=j()}function gs(n){return(n.mode&1)===0?1:(Ot&2)!==0&&Dn!==0?Dn&-Dn:Rw.transition!==null?(Qc===0&&(Qc=nn()),Qc):(n=Et,n!==0||(n=window.event,n=n===void 0?16:qa(n.type)),n)}function Vi(n,i,a,u){if(50<Sl)throw Sl=0,yh=null,Error(t(185));qt(n,a,u),((Ot&2)===0||n!==Cn)&&(n===Cn&&((Ot&2)===0&&(Yc|=a),yn===4&&vs(n,Dn)),ii(n,u),a===1&&Ot===0&&(i.mode&1)===0&&(da=j()+500,Cc&&us()))}function ii(n,i){var a=n.callbackNode;Mr(n,i);var u=En(n,n===Cn?Dn:0);if(u===0)a!==null&&Z(a),n.callbackNode=null,n.callbackPriority=0;else if(i=u&-u,n.callbackPriority!==i){if(a!=null&&Z(a),i===1)n.tag===0?Cw(Bg.bind(null,n)):T0(Bg.bind(null,n)),ww(function(){(Ot&6)===0&&us()}),a=null;else{switch(za(u)){case 1:a=ze;break;case 4:a=Ye;break;case 16:a=Xe;break;case 536870912:a=mt;break;default:a=Xe}a=Yg(a,zg.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function zg(n,i){if(Jc=-1,Qc=0,(Ot&6)!==0)throw Error(t(327));var a=n.callbackNode;if(ha()&&n.callbackNode!==a)return null;var u=En(n,n===Cn?Dn:0);if(u===0)return null;if((u&30)!==0||(u&n.expiredLanes)!==0||i)i=eu(n,u);else{i=u;var p=Ot;Ot|=2;var _=Vg();(Cn!==n||Dn!==i)&&(Fr=null,da=j()+500,Qs(n,i));do try{Yw();break}catch(k){Hg(n,k)}while(!0);kd(),jc.current=_,Ot=p,mn!==null?i=0:(Cn=null,Dn=0,i=yn)}if(i!==0){if(i===2&&(p=wt(n),p!==0&&(u=p,i=Sh(n,p))),i===1)throw a=xl,Qs(n,0),vs(n,u),ii(n,j()),a;if(i===6)vs(n,u);else{if(p=n.current.alternate,(u&30)===0&&!qw(p)&&(i=eu(n,u),i===2&&(_=wt(n),_!==0&&(u=_,i=Sh(n,_))),i===1))throw a=xl,Qs(n,0),vs(n,u),ii(n,j()),a;switch(n.finishedWork=p,n.finishedLanes=u,i){case 0:case 1:throw Error(t(345));case 2:eo(n,ni,Fr);break;case 3:if(vs(n,u),(u&130023424)===u&&(i=_h+500-j(),10<i)){if(En(n,0)!==0)break;if(p=n.suspendedLanes,(p&u)!==u){qn(),n.pingedLanes|=n.suspendedLanes&p;break}n.timeoutHandle=Cd(eo.bind(null,n,ni,Fr),i);break}eo(n,ni,Fr);break;case 4:if(vs(n,u),(u&4194240)===u)break;for(i=n.eventTimes,p=-1;0<u;){var A=31-Ft(u);_=1<<A,A=i[A],A>p&&(p=A),u&=~_}if(u=p,u=j()-u,u=(120>u?120:480>u?480:1080>u?1080:1920>u?1920:3e3>u?3e3:4320>u?4320:1960*Xw(u/1960))-u,10<u){n.timeoutHandle=Cd(eo.bind(null,n,ni,Fr),u);break}eo(n,ni,Fr);break;case 5:eo(n,ni,Fr);break;default:throw Error(t(329))}}}return ii(n,j()),n.callbackNode===a?zg.bind(null,n):null}function Sh(n,i){var a=yl;return n.current.memoizedState.isDehydrated&&(Qs(n,i).flags|=256),n=eu(n,i),n!==2&&(i=ni,ni=a,i!==null&&Mh(i)),n}function Mh(n){ni===null?ni=n:ni.push.apply(ni,n)}function qw(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var u=0;u<a.length;u++){var p=a[u],_=p.getSnapshot;p=p.value;try{if(!Oi(_(),p))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function vs(n,i){for(i&=~vh,i&=~Yc,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-Ft(i),u=1<<a;n[a]=-1,i&=~u}}function Bg(n){if((Ot&6)!==0)throw Error(t(327));ha();var i=En(n,0);if((i&1)===0)return ii(n,j()),null;var a=eu(n,i);if(n.tag!==0&&a===2){var u=wt(n);u!==0&&(i=u,a=Sh(n,u))}if(a===1)throw a=xl,Qs(n,0),vs(n,i),ii(n,j()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,eo(n,ni,Fr),ii(n,j()),null}function wh(n,i){var a=Ot;Ot|=1;try{return n(i)}finally{Ot=a,Ot===0&&(da=j()+500,Cc&&us())}}function Js(n){ms!==null&&ms.tag===0&&(Ot&6)===0&&ha();var i=Ot;Ot|=1;var a=Si.transition,u=Et;try{if(Si.transition=null,Et=1,n)return n()}finally{Et=u,Si.transition=a,Ot=i,(Ot&6)===0&&us()}}function Eh(){ci=fa.current,Kt(fa)}function Qs(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,Mw(a)),mn!==null)for(a=mn.return;a!==null;){var u=a;switch(Id(u),u.tag){case 1:u=u.type.childContextTypes,u!=null&&Tc();break;case 3:la(),Kt(Qn),Kt(kn),qd();break;case 5:Wd(u);break;case 4:la();break;case 13:Kt(on);break;case 19:Kt(on);break;case 10:zd(u.type._context);break;case 22:case 23:Eh()}a=a.return}if(Cn=n,mn=n=_s(n.current,null),Dn=ci=i,yn=0,xl=null,vh=Yc=Ks=0,ni=yl=null,Ys!==null){for(i=0;i<Ys.length;i++)if(a=Ys[i],u=a.interleaved,u!==null){a.interleaved=null;var p=u.next,_=a.pending;if(_!==null){var A=_.next;_.next=p,u.next=A}a.pending=u}Ys=null}return n}function Hg(n,i){do{var a=mn;try{if(kd(),Oc.current=Hc,kc){for(var u=an.memoizedState;u!==null;){var p=u.queue;p!==null&&(p.pending=null),u=u.next}kc=!1}if(Zs=0,An=xn=an=null,hl=!1,pl=0,gh.current=null,a===null||a.return===null){yn=1,xl=i,mn=null;break}e:{var _=n,A=a.return,k=a,X=i;if(i=Dn,k.flags|=32768,X!==null&&typeof X=="object"&&typeof X.then=="function"){var ue=X,Ae=k,Re=Ae.tag;if((Ae.mode&1)===0&&(Re===0||Re===11||Re===15)){var we=Ae.alternate;we?(Ae.updateQueue=we.updateQueue,Ae.memoizedState=we.memoizedState,Ae.lanes=we.lanes):(Ae.updateQueue=null,Ae.memoizedState=null)}var Ze=dg(A);if(Ze!==null){Ze.flags&=-257,hg(Ze,A,k,_,i),Ze.mode&1&&fg(_,ue,i),i=Ze,X=ue;var Qe=i.updateQueue;if(Qe===null){var et=new Set;et.add(X),i.updateQueue=et}else Qe.add(X);break e}else{if((i&1)===0){fg(_,ue,i),Th();break e}X=Error(t(426))}}else if(rn&&k.mode&1){var dn=dg(A);if(dn!==null){(dn.flags&65536)===0&&(dn.flags|=256),hg(dn,A,k,_,i),Fd(ca(X,k));break e}}_=X=ca(X,k),yn!==4&&(yn=2),yl===null?yl=[_]:yl.push(_),_=A;do{switch(_.tag){case 3:_.flags|=65536,i&=-i,_.lanes|=i;var ne=cg(_,X,i);F0(_,ne);break e;case 1:k=X;var $=_.type,re=_.stateNode;if((_.flags&128)===0&&(typeof $.getDerivedStateFromError=="function"||re!==null&&typeof re.componentDidCatch=="function"&&(ps===null||!ps.has(re)))){_.flags|=65536,i&=-i,_.lanes|=i;var Ie=ug(_,k,i);F0(_,Ie);break e}}_=_.return}while(_!==null)}Wg(a)}catch(it){i=it,mn===a&&a!==null&&(mn=a=a.return);continue}break}while(!0)}function Vg(){var n=jc.current;return jc.current=Hc,n===null?Hc:n}function Th(){(yn===0||yn===3||yn===2)&&(yn=4),Cn===null||(Ks&268435455)===0&&(Yc&268435455)===0||vs(Cn,Dn)}function eu(n,i){var a=Ot;Ot|=2;var u=Vg();(Cn!==n||Dn!==i)&&(Fr=null,Qs(n,i));do try{jw();break}catch(p){Hg(n,p)}while(!0);if(kd(),Ot=a,jc.current=u,mn!==null)throw Error(t(261));return Cn=null,Dn=0,yn}function jw(){for(;mn!==null;)Gg(mn)}function Yw(){for(;mn!==null&&!le();)Gg(mn)}function Gg(n){var i=jg(n.alternate,n,ci);n.memoizedProps=n.pendingProps,i===null?Wg(n):mn=i,gh.current=null}function Wg(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=Bw(a,i,ci),a!==null){mn=a;return}}else{if(a=Hw(a,i),a!==null){a.flags&=32767,mn=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{yn=6,mn=null;return}}if(i=i.sibling,i!==null){mn=i;return}mn=i=n}while(i!==null);yn===0&&(yn=5)}function eo(n,i,a){var u=Et,p=Si.transition;try{Si.transition=null,Et=1,$w(n,i,a,u)}finally{Si.transition=p,Et=u}return null}function $w(n,i,a,u){do ha();while(ms!==null);if((Ot&6)!==0)throw Error(t(327));a=n.finishedWork;var p=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var _=a.lanes|a.childLanes;if(Vt(n,_),n===Cn&&(mn=Cn=null,Dn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||Zc||(Zc=!0,Yg(Xe,function(){return ha(),null})),_=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||_){_=Si.transition,Si.transition=null;var A=Et;Et=1;var k=Ot;Ot|=4,gh.current=null,Gw(n,a),Ug(a,n),mw(Td),Bs=!!Ed,Td=Ed=null,n.current=a,Ww(a),ce(),Ot=k,Et=A,Si.transition=_}else n.current=a;if(Zc&&(Zc=!1,ms=n,Kc=p),_=n.pendingLanes,_===0&&(ps=null),Dt(a.stateNode),ii(n,j()),i!==null)for(u=n.onRecoverableError,a=0;a<i.length;a++)p=i[a],u(p.value,{componentStack:p.stack,digest:p.digest});if($c)throw $c=!1,n=xh,xh=null,n;return(Kc&1)!==0&&n.tag!==0&&ha(),_=n.pendingLanes,(_&1)!==0?n===yh?Sl++:(Sl=0,yh=n):Sl=0,us(),null}function ha(){if(ms!==null){var n=za(Kc),i=Si.transition,a=Et;try{if(Si.transition=null,Et=16>n?16:n,ms===null)var u=!1;else{if(n=ms,ms=null,Kc=0,(Ot&6)!==0)throw Error(t(331));var p=Ot;for(Ot|=4,Je=n.current;Je!==null;){var _=Je,A=_.child;if((Je.flags&16)!==0){var k=_.deletions;if(k!==null){for(var X=0;X<k.length;X++){var ue=k[X];for(Je=ue;Je!==null;){var Ae=Je;switch(Ae.tag){case 0:case 11:case 15:_l(8,Ae,_)}var Re=Ae.child;if(Re!==null)Re.return=Ae,Je=Re;else for(;Je!==null;){Ae=Je;var we=Ae.sibling,Ze=Ae.return;if(bg(Ae),Ae===ue){Je=null;break}if(we!==null){we.return=Ze,Je=we;break}Je=Ze}}}var Qe=_.alternate;if(Qe!==null){var et=Qe.child;if(et!==null){Qe.child=null;do{var dn=et.sibling;et.sibling=null,et=dn}while(et!==null)}}Je=_}}if((_.subtreeFlags&2064)!==0&&A!==null)A.return=_,Je=A;else e:for(;Je!==null;){if(_=Je,(_.flags&2048)!==0)switch(_.tag){case 0:case 11:case 15:_l(9,_,_.return)}var ne=_.sibling;if(ne!==null){ne.return=_.return,Je=ne;break e}Je=_.return}}var $=n.current;for(Je=$;Je!==null;){A=Je;var re=A.child;if((A.subtreeFlags&2064)!==0&&re!==null)re.return=A,Je=re;else e:for(A=$;Je!==null;){if(k=Je,(k.flags&2048)!==0)try{switch(k.tag){case 0:case 11:case 15:qc(9,k)}}catch(it){cn(k,k.return,it)}if(k===A){Je=null;break e}var Ie=k.sibling;if(Ie!==null){Ie.return=k.return,Je=Ie;break e}Je=k.return}}if(Ot=p,us(),gt&&typeof gt.onPostCommitFiberRoot=="function")try{gt.onPostCommitFiberRoot(nt,n)}catch{}u=!0}return u}finally{Et=a,Si.transition=i}}return!1}function Xg(n,i,a){i=ca(a,i),i=cg(n,i,1),n=ds(n,i,1),i=qn(),n!==null&&(qt(n,1,i),ii(n,i))}function cn(n,i,a){if(n.tag===3)Xg(n,n,a);else for(;i!==null;){if(i.tag===3){Xg(i,n,a);break}else if(i.tag===1){var u=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof u.componentDidCatch=="function"&&(ps===null||!ps.has(u))){n=ca(a,n),n=ug(i,n,1),i=ds(i,n,1),n=qn(),i!==null&&(qt(i,1,n),ii(i,n));break}}i=i.return}}function Zw(n,i,a){var u=n.pingCache;u!==null&&u.delete(i),i=qn(),n.pingedLanes|=n.suspendedLanes&a,Cn===n&&(Dn&a)===a&&(yn===4||yn===3&&(Dn&130023424)===Dn&&500>j()-_h?Qs(n,0):vh|=a),ii(n,i)}function qg(n,i){i===0&&((n.mode&1)===0?i=1:(i=Pt,Pt<<=1,(Pt&130023424)===0&&(Pt=4194304)));var a=qn();n=Ir(n,i),n!==null&&(qt(n,i,a),ii(n,a))}function Kw(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),qg(n,a)}function Jw(n,i){var a=0;switch(n.tag){case 13:var u=n.stateNode,p=n.memoizedState;p!==null&&(a=p.retryLane);break;case 19:u=n.stateNode;break;default:throw Error(t(314))}u!==null&&u.delete(i),qg(n,a)}var jg;jg=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||Qn.current)ti=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return ti=!1,zw(n,i,a);ti=(n.flags&131072)!==0}else ti=!1,rn&&(i.flags&1048576)!==0&&A0(i,bc,i.index);switch(i.lanes=0,i.tag){case 2:var u=i.type;Wc(n,i),n=i.pendingProps;var p=ta(i,kn.current);aa(i,a),p=$d(null,i,u,n,p,a);var _=Zd();return i.flags|=1,typeof p=="object"&&p!==null&&typeof p.render=="function"&&p.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,ei(u)?(_=!0,Ac(i)):_=!1,i.memoizedState=p.state!==null&&p.state!==void 0?p.state:null,Vd(i),p.updater=Vc,i.stateNode=p,p._reactInternals=i,nh(i,u,n,a),i=oh(null,i,u,!0,_,a)):(i.tag=0,rn&&_&&Dd(i),Xn(null,i,p,a),i=i.child),i;case 16:u=i.elementType;e:{switch(Wc(n,i),n=i.pendingProps,p=u._init,u=p(u._payload),i.type=u,p=i.tag=eE(u),n=zi(u,n),p){case 0:i=sh(null,i,u,n,a);break e;case 1:i=xg(null,i,u,n,a);break e;case 11:i=pg(null,i,u,n,a);break e;case 14:i=mg(null,i,u,zi(u.type,n),a);break e}throw Error(t(306,u,""))}return i;case 0:return u=i.type,p=i.pendingProps,p=i.elementType===u?p:zi(u,p),sh(n,i,u,p,a);case 1:return u=i.type,p=i.pendingProps,p=i.elementType===u?p:zi(u,p),xg(n,i,u,p,a);case 3:e:{if(yg(i),n===null)throw Error(t(387));u=i.pendingProps,_=i.memoizedState,p=_.element,N0(n,i),Nc(i,u,null,a);var A=i.memoizedState;if(u=A.element,_.isDehydrated)if(_={element:u,isDehydrated:!1,cache:A.cache,pendingSuspenseBoundaries:A.pendingSuspenseBoundaries,transitions:A.transitions},i.updateQueue.baseState=_,i.memoizedState=_,i.flags&256){p=ca(Error(t(423)),i),i=Sg(n,i,u,a,p);break e}else if(u!==p){p=ca(Error(t(424)),i),i=Sg(n,i,u,a,p);break e}else for(li=as(i.stateNode.containerInfo.firstChild),ai=i,rn=!0,ki=null,a=I0(i,null,u,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(ra(),u===p){i=Nr(n,i,a);break e}Xn(n,i,u,a)}i=i.child}return i;case 5:return k0(i),n===null&&Nd(i),u=i.type,p=i.pendingProps,_=n!==null?n.memoizedProps:null,A=p.children,Ad(u,p)?A=null:_!==null&&Ad(u,_)&&(i.flags|=32),_g(n,i),Xn(n,i,A,a),i.child;case 6:return n===null&&Nd(i),null;case 13:return Mg(n,i,a);case 4:return Gd(i,i.stateNode.containerInfo),u=i.pendingProps,n===null?i.child=sa(i,null,u,a):Xn(n,i,u,a),i.child;case 11:return u=i.type,p=i.pendingProps,p=i.elementType===u?p:zi(u,p),pg(n,i,u,p,a);case 7:return Xn(n,i,i.pendingProps,a),i.child;case 8:return Xn(n,i,i.pendingProps.children,a),i.child;case 12:return Xn(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(u=i.type._context,p=i.pendingProps,_=i.memoizedProps,A=p.value,Yt(Dc,u._currentValue),u._currentValue=A,_!==null)if(Oi(_.value,A)){if(_.children===p.children&&!Qn.current){i=Nr(n,i,a);break e}}else for(_=i.child,_!==null&&(_.return=i);_!==null;){var k=_.dependencies;if(k!==null){A=_.child;for(var X=k.firstContext;X!==null;){if(X.context===u){if(_.tag===1){X=Ur(-1,a&-a),X.tag=2;var ue=_.updateQueue;if(ue!==null){ue=ue.shared;var Ae=ue.pending;Ae===null?X.next=X:(X.next=Ae.next,Ae.next=X),ue.pending=X}}_.lanes|=a,X=_.alternate,X!==null&&(X.lanes|=a),Bd(_.return,a,i),k.lanes|=a;break}X=X.next}}else if(_.tag===10)A=_.type===i.type?null:_.child;else if(_.tag===18){if(A=_.return,A===null)throw Error(t(341));A.lanes|=a,k=A.alternate,k!==null&&(k.lanes|=a),Bd(A,a,i),A=_.sibling}else A=_.child;if(A!==null)A.return=_;else for(A=_;A!==null;){if(A===i){A=null;break}if(_=A.sibling,_!==null){_.return=A.return,A=_;break}A=A.return}_=A}Xn(n,i,p.children,a),i=i.child}return i;case 9:return p=i.type,u=i.pendingProps.children,aa(i,a),p=xi(p),u=u(p),i.flags|=1,Xn(n,i,u,a),i.child;case 14:return u=i.type,p=zi(u,i.pendingProps),p=zi(u.type,p),mg(n,i,u,p,a);case 15:return gg(n,i,i.type,i.pendingProps,a);case 17:return u=i.type,p=i.pendingProps,p=i.elementType===u?p:zi(u,p),Wc(n,i),i.tag=1,ei(u)?(n=!0,Ac(i)):n=!1,aa(i,a),ag(i,u,p),nh(i,u,p,a),oh(null,i,u,!0,n,a);case 19:return Eg(n,i,a);case 22:return vg(n,i,a)}throw Error(t(156,i.tag))};function Yg(n,i){return b(n,i)}function Qw(n,i,a,u){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=u,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Mi(n,i,a,u){return new Qw(n,i,a,u)}function Ah(n){return n=n.prototype,!(!n||!n.isReactComponent)}function eE(n){if(typeof n=="function")return Ah(n)?1:0;if(n!=null){if(n=n.$$typeof,n===J)return 11;if(n===se)return 14}return 2}function _s(n,i){var a=n.alternate;return a===null?(a=Mi(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function tu(n,i,a,u,p,_){var A=2;if(u=n,typeof n=="function")Ah(n)&&(A=1);else if(typeof n=="string")A=5;else e:switch(n){case U:return to(a.children,p,_,i);case O:A=8,p|=8;break;case P:return n=Mi(12,a,i,p|2),n.elementType=P,n.lanes=_,n;case q:return n=Mi(13,a,i,p),n.elementType=q,n.lanes=_,n;case W:return n=Mi(19,a,i,p),n.elementType=W,n.lanes=_,n;case te:return nu(a,p,_,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case C:A=10;break e;case B:A=9;break e;case J:A=11;break e;case se:A=14;break e;case H:A=16,u=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=Mi(A,a,i,p),i.elementType=n,i.type=u,i.lanes=_,i}function to(n,i,a,u){return n=Mi(7,n,u,i),n.lanes=a,n}function nu(n,i,a,u){return n=Mi(22,n,u,i),n.elementType=te,n.lanes=a,n.stateNode={isHidden:!1},n}function Ch(n,i,a){return n=Mi(6,n,null,i),n.lanes=a,n}function Rh(n,i,a){return i=Mi(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function tE(n,i,a,u,p){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=$t(0),this.expirationTimes=$t(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=$t(0),this.identifierPrefix=u,this.onRecoverableError=p,this.mutableSourceEagerHydrationData=null}function bh(n,i,a,u,p,_,A,k,X){return n=new tE(n,i,a,k,X),i===1?(i=1,_===!0&&(i|=8)):i=0,_=Mi(3,null,null,i),n.current=_,_.stateNode=n,_.memoizedState={element:u,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},Vd(_),n}function nE(n,i,a){var u=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:L,key:u==null?null:""+u,children:n,containerInfo:i,implementation:a}}function $g(n){if(!n)return cs;n=n._reactInternals;e:{if(Kn(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(ei(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(ei(a))return w0(n,a,i)}return i}function Zg(n,i,a,u,p,_,A,k,X){return n=bh(a,u,!0,n,p,_,A,k,X),n.context=$g(null),a=n.current,u=qn(),p=gs(a),_=Ur(u,p),_.callback=i??null,ds(a,_,p),n.current.lanes=p,qt(n,p,u),ii(n,u),n}function iu(n,i,a,u){var p=i.current,_=qn(),A=gs(p);return a=$g(a),i.context===null?i.context=a:i.pendingContext=a,i=Ur(_,A),i.payload={element:n},u=u===void 0?null:u,u!==null&&(i.callback=u),n=ds(p,i,A),n!==null&&(Vi(n,p,A,_),Uc(n,p,A)),A}function ru(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Kg(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function Ph(n,i){Kg(n,i),(n=n.alternate)&&Kg(n,i)}function iE(){return null}var Jg=typeof reportError=="function"?reportError:function(n){console.error(n)};function Lh(n){this._internalRoot=n}su.prototype.render=Lh.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));iu(n,i,null,null)},su.prototype.unmount=Lh.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Js(function(){iu(null,n,null,null)}),i[br]=null}};function su(n){this._internalRoot=n}su.prototype.unstable_scheduleHydration=function(n){if(n){var i=Vo();n={blockedOn:null,target:n,priority:i};for(var a=0;a<Ii.length&&i!==0&&i<Ii[a].priority;a++);Ii.splice(a,0,n),a===0&&Va(n)}};function Dh(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function ou(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Qg(){}function rE(n,i,a,u,p){if(p){if(typeof u=="function"){var _=u;u=function(){var ue=ru(A);_.call(ue)}}var A=Zg(i,u,n,0,null,!1,!1,"",Qg);return n._reactRootContainer=A,n[br]=A.current,sl(n.nodeType===8?n.parentNode:n),Js(),A}for(;p=n.lastChild;)n.removeChild(p);if(typeof u=="function"){var k=u;u=function(){var ue=ru(X);k.call(ue)}}var X=bh(n,0,!1,null,null,!1,!1,"",Qg);return n._reactRootContainer=X,n[br]=X.current,sl(n.nodeType===8?n.parentNode:n),Js(function(){iu(i,X,a,u)}),X}function au(n,i,a,u,p){var _=a._reactRootContainer;if(_){var A=_;if(typeof p=="function"){var k=p;p=function(){var X=ru(A);k.call(X)}}iu(i,A,n,p)}else A=rE(a,i,n,p,u);return ru(A)}Ba=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=pn(i.pendingLanes);a!==0&&(di(i,a|1),ii(i,j()),(Ot&6)===0&&(da=j()+500,us()))}break;case 13:Js(function(){var u=Ir(n,1);if(u!==null){var p=qn();Vi(u,n,1,p)}}),Ph(n,1)}},Ho=function(n){if(n.tag===13){var i=Ir(n,134217728);if(i!==null){var a=qn();Vi(i,n,134217728,a)}Ph(n,134217728)}},Os=function(n){if(n.tag===13){var i=gs(n),a=Ir(n,i);if(a!==null){var u=qn();Vi(a,n,i,u)}Ph(n,i)}},Vo=function(){return Et},Ha=function(n,i){var a=Et;try{return Et=n,i()}finally{Et=a}},Oe=function(n,i,a){switch(i){case"input":if(ve(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var u=a[i];if(u!==n&&u.form===n.form){var p=Ec(u);if(!p)throw Error(t(90));me(u),ve(u,p)}}}break;case"textarea":fe(n,a);break;case"select":i=a.value,i!=null&&D(n,!!a.multiple,i,!1)}},Lt=wh,bt=Js;var sE={usingClientEntryPoint:!1,Events:[ll,Qo,Ec,De,ut,wh]},Ml={findFiberByHostInstance:Ws,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},oE={bundleType:Ml.bundleType,version:Ml.version,rendererPackageName:Ml.rendererPackageName,rendererConfig:Ml.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:T.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=$r(n),n===null?null:n.stateNode},findFiberByHostInstance:Ml.findFiberByHostInstance||iE,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var lu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!lu.isDisabled&&lu.supportsFiber)try{nt=lu.inject(oE),gt=lu}catch{}}return jn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=sE,jn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Dh(i))throw Error(t(200));return nE(n,i,null,a)},jn.createRoot=function(n,i){if(!Dh(n))throw Error(t(299));var a=!1,u="",p=Jg;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(u=i.identifierPrefix),i.onRecoverableError!==void 0&&(p=i.onRecoverableError)),i=bh(n,1,!1,null,null,a,!1,u,p),n[br]=i.current,sl(n.nodeType===8?n.parentNode:n),new Lh(i)},jn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=$r(i),n=n===null?null:n.stateNode,n},jn.flushSync=function(n){return Js(n)},jn.hydrate=function(n,i,a){if(!ou(i))throw Error(t(200));return au(null,n,i,!0,a)},jn.hydrateRoot=function(n,i,a){if(!Dh(n))throw Error(t(405));var u=a!=null&&a.hydratedSources||null,p=!1,_="",A=Jg;if(a!=null&&(a.unstable_strictMode===!0&&(p=!0),a.identifierPrefix!==void 0&&(_=a.identifierPrefix),a.onRecoverableError!==void 0&&(A=a.onRecoverableError)),i=Zg(i,null,n,1,a??null,p,!1,_,A),n[br]=i.current,sl(n),u)for(n=0;n<u.length;n++)a=u[n],p=a._getVersion,p=p(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,p]:i.mutableSourceEagerHydrationData.push(a,p);return new su(i)},jn.render=function(n,i,a){if(!ou(i))throw Error(t(200));return au(null,n,i,!1,a)},jn.unmountComponentAtNode=function(n){if(!ou(n))throw Error(t(40));return n._reactRootContainer?(Js(function(){au(null,null,n,!1,function(){n._reactRootContainer=null,n[br]=null})}),!0):!1},jn.unstable_batchedUpdates=wh,jn.unstable_renderSubtreeIntoContainer=function(n,i,a,u){if(!ou(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return au(n,i,a,!1,u)},jn.version="18.3.1-next-f1338f8080-20240426",jn}var Bh;function av(){if(Bh)return du.exports;Bh=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),du.exports=ov(),du.exports}var Hh;function lv(){if(Hh)return wl;Hh=1;var s=av();return wl.createRoot=s.createRoot,wl.hydrateRoot=s.hydrateRoot,wl}var cv=lv();const uv=ev(cv);var Tt=fu();const mu={onDesktop:!0,windowMode:"wallpaper",monitorId:"primary",scene:"listening-room",autoTimeOfDay:!0,lyricsOffsetSecs:0,framing:"wide",displayScale:"medium",transparentMode:!1,rpmSpeed:33,lyricsEnabled:!0,lyricsStyleByScene:{"listening-room":"wall","after-hours":"wall",turntable:"vellum"},customFramePhotoDataUrl:null,holidayMode:!1,pauseWhenOccluded:!0,lowPowerOverride:!1,stackMode:"history",launchAtLogin:!1};/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const gu="171",fv=0,Vh=1,dv=2,Gh=1,vu=2,ar=3,Or=0,Yn=1,Gi=2,kr=0,no=1,Wh=2,Xh=3,qh=4,hv=5,ys=100,pv=101,mv=102,gv=103,vv=104,_v=200,xv=201,yv=202,Sv=203,_u=204,xu=205,Mv=206,wv=207,Ev=208,Tv=209,Av=210,Cv=211,Rv=212,bv=213,Pv=214,yu=0,Su=1,Mu=2,io=3,wu=4,Eu=5,Tu=6,Au=7,jh=0,Lv=1,Dv=2,zr=0,Iv=1,Uv=2,Nv=3,Cu=4,Fv=5,Ov=6,kv=7,Yh=300,ro=301,so=302,Ru=303,bu=304,El=306,Wi=1e3,lr=1001,Pu=1002,wi=1003,zv=1004,Tl=1005,Xi=1006,Lu=1007,Ss=1008,cr=1009,$h=1010,Zh=1011,ma=1012,Du=1013,Ms=1014,ur=1015,ga=1016,Iu=1017,Uu=1018,oo=1020,Kh=35902,Jh=1021,Qh=1022,Ei=1023,ep=1024,tp=1025,ao=1026,lo=1027,np=1028,Nu=1029,ip=1030,Fu=1031,Ou=1033,Al=33776,Cl=33777,Rl=33778,bl=33779,ku=35840,zu=35841,Bu=35842,Hu=35843,Vu=36196,Gu=37492,Wu=37496,Xu=37808,qu=37809,ju=37810,Yu=37811,$u=37812,Zu=37813,Ku=37814,Ju=37815,Qu=37816,ef=37817,tf=37818,nf=37819,rf=37820,sf=37821,Pl=36492,of=36494,af=36495,rp=36283,lf=36284,cf=36285,uf=36286,Bv=3200,Hv=3201,sp=0,Vv=1,Br="",Bt="srgb",co="srgb-linear",Ll="linear",Gt="srgb",uo=7680,op=519,Gv=512,Wv=513,Xv=514,ap=515,qv=516,jv=517,Yv=518,$v=519,lp=35044,cp="300 es",fr=2e3,Dl=2001;class fo{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const o=this._listeners[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,c=o.length;l<c;l++)o[l].call(this,e);e.target=null}}}const In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let up=1234567;const va=Math.PI/180,ho=180/Math.PI;function ws(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(In[s&255]+In[s>>8&255]+In[s>>16&255]+In[s>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[t&63|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[r&255]+In[r>>8&255]+In[r>>16&255]+In[r>>24&255]).toLowerCase()}function At(s,e,t){return Math.max(e,Math.min(t,s))}function ff(s,e){return(s%e+e)%e}function Zv(s,e,t,r,o){return r+(s-e)*(o-r)/(t-e)}function Kv(s,e,t){return s!==e?(t-s)/(e-s):0}function _a(s,e,t){return(1-t)*s+t*e}function Jv(s,e,t,r){return _a(s,e,1-Math.exp(-t*r))}function Qv(s,e=1){return e-Math.abs(ff(s,e*2)-e)}function e_(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function t_(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function n_(s,e){return s+Math.floor(Math.random()*(e-s+1))}function i_(s,e){return s+Math.random()*(e-s)}function r_(s){return s*(.5-Math.random())}function s_(s){s!==void 0&&(up=s);let e=up+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function o_(s){return s*va}function a_(s){return s*ho}function l_(s){return(s&s-1)===0&&s!==0}function c_(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function u_(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function f_(s,e,t,r,o){const l=Math.cos,c=Math.sin,f=l(t/2),d=c(t/2),h=l((e+r)/2),g=c((e+r)/2),m=l((e-r)/2),v=c((e-r)/2),x=l((r-e)/2),M=c((r-e)/2);switch(o){case"XYX":s.set(f*g,d*m,d*v,f*h);break;case"YZY":s.set(d*v,f*g,d*m,f*h);break;case"ZXZ":s.set(d*m,d*v,f*g,f*h);break;case"XZX":s.set(f*g,d*M,d*x,f*h);break;case"YXY":s.set(d*x,f*g,d*M,f*h);break;case"ZYZ":s.set(d*M,d*x,f*g,f*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function po(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Vn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const d_={DEG2RAD:va,RAD2DEG:ho,generateUUID:ws,clamp:At,euclideanModulo:ff,mapLinear:Zv,inverseLerp:Kv,lerp:_a,damp:Jv,pingpong:Qv,smoothstep:e_,smootherstep:t_,randInt:n_,randFloat:i_,randFloatSpread:r_,seededRandom:s_,degToRad:o_,radToDeg:a_,isPowerOfTwo:l_,ceilPowerOfTwo:c_,floorPowerOfTwo:u_,setQuaternionFromProperEuler:f_,normalize:Vn,denormalize:po};class be{constructor(e=0,t=0){be.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(At(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(At(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,c=this.y-e.y;return this.x=l*r-c*o+e.x,this.y=l*o+c*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class yt{constructor(e,t,r,o,l,c,f,d,h){yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,c,f,d,h)}set(e,t,r,o,l,c,f,d,h){const g=this.elements;return g[0]=e,g[1]=o,g[2]=f,g[3]=t,g[4]=l,g[5]=d,g[6]=r,g[7]=c,g[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,c=r[0],f=r[3],d=r[6],h=r[1],g=r[4],m=r[7],v=r[2],x=r[5],M=r[8],E=o[0],S=o[3],y=o[6],I=o[1],w=o[4],T=o[7],z=o[2],L=o[5],U=o[8];return l[0]=c*E+f*I+d*z,l[3]=c*S+f*w+d*L,l[6]=c*y+f*T+d*U,l[1]=h*E+g*I+m*z,l[4]=h*S+g*w+m*L,l[7]=h*y+g*T+m*U,l[2]=v*E+x*I+M*z,l[5]=v*S+x*w+M*L,l[8]=v*y+x*T+M*U,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],c=e[4],f=e[5],d=e[6],h=e[7],g=e[8];return t*c*g-t*f*h-r*l*g+r*f*d+o*l*h-o*c*d}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],c=e[4],f=e[5],d=e[6],h=e[7],g=e[8],m=g*c-f*h,v=f*d-g*l,x=h*l-c*d,M=t*m+r*v+o*x;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/M;return e[0]=m*E,e[1]=(o*h-g*r)*E,e[2]=(f*r-o*c)*E,e[3]=v*E,e[4]=(g*t-o*d)*E,e[5]=(o*l-f*t)*E,e[6]=x*E,e[7]=(r*d-h*t)*E,e[8]=(c*t-r*l)*E,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,c,f){const d=Math.cos(l),h=Math.sin(l);return this.set(r*d,r*h,-r*(d*c+h*f)+c+e,-o*h,o*d,-o*(-h*c+d*f)+f+t,0,0,1),this}scale(e,t){return this.premultiply(df.makeScale(e,t)),this}rotate(e){return this.premultiply(df.makeRotation(-e)),this}translate(e,t){return this.premultiply(df.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const df=new yt;function fp(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function xa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function h_(){const s=xa("canvas");return s.style.display="block",s}const dp={};function mo(s){s in dp||(dp[s]=!0,console.warn(s))}function p_(s,e,t){return new Promise(function(r,o){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}function m_(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function g_(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const hp=new yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pp=new yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function v_(){const s={enabled:!0,workingColorSpace:co,spaces:{},convert:function(o,l,c){return this.enabled===!1||l===c||!l||!c||(this.spaces[l].transfer===Gt&&(o.r=dr(o.r),o.g=dr(o.g),o.b=dr(o.b)),this.spaces[l].primaries!==this.spaces[c].primaries&&(o.applyMatrix3(this.spaces[l].toXYZ),o.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===Gt&&(o.r=go(o.r),o.g=go(o.g),o.b=go(o.b))),o},fromWorkingColorSpace:function(o,l){return this.convert(o,this.workingColorSpace,l)},toWorkingColorSpace:function(o,l){return this.convert(o,l,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Br?Ll:this.spaces[o].transfer},getLuminanceCoefficients:function(o,l=this.workingColorSpace){return o.fromArray(this.spaces[l].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,l,c){return o.copy(this.spaces[l].toXYZ).multiply(this.spaces[c].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[co]:{primaries:e,whitePoint:r,transfer:Ll,toXYZ:hp,fromXYZ:pp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:e,whitePoint:r,transfer:Gt,toXYZ:hp,fromXYZ:pp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}}),s}const kt=v_();function dr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function go(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let vo;class __{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{vo===void 0&&(vo=xa("canvas")),vo.width=e.width,vo.height=e.height;const r=vo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=vo}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=xa("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let c=0;c<l.length;c++)l[c]=dr(l[c]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(dr(t[r]/255)*255):t[r]=dr(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let x_=0;class mp{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:x_++}),this.uuid=ws(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let c=0,f=o.length;c<f;c++)o[c].isDataTexture?l.push(hf(o[c].image)):l.push(hf(o[c]))}else l=hf(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function hf(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?__.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let y_=0;class Un extends fo{constructor(e=Un.DEFAULT_IMAGE,t=Un.DEFAULT_MAPPING,r=lr,o=lr,l=Xi,c=Ss,f=Ei,d=cr,h=Un.DEFAULT_ANISOTROPY,g=Br){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:y_++}),this.uuid=ws(),this.name="",this.source=new mp(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=c,this.anisotropy=h,this.format=f,this.internalFormat=null,this.type=d,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wi:e.x=e.x-Math.floor(e.x);break;case lr:e.x=e.x<0?0:1;break;case Pu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wi:e.y=e.y-Math.floor(e.y);break;case lr:e.y=e.y<0?0:1;break;case Pu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Un.DEFAULT_IMAGE=null,Un.DEFAULT_MAPPING=Yh,Un.DEFAULT_ANISOTROPY=1;class Wt{constructor(e=0,t=0,r=0,o=1){Wt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,c=e.elements;return this.x=c[0]*t+c[4]*r+c[8]*o+c[12]*l,this.y=c[1]*t+c[5]*r+c[9]*o+c[13]*l,this.z=c[2]*t+c[6]*r+c[10]*o+c[14]*l,this.w=c[3]*t+c[7]*r+c[11]*o+c[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const d=e.elements,h=d[0],g=d[4],m=d[8],v=d[1],x=d[5],M=d[9],E=d[2],S=d[6],y=d[10];if(Math.abs(g-v)<.01&&Math.abs(m-E)<.01&&Math.abs(M-S)<.01){if(Math.abs(g+v)<.1&&Math.abs(m+E)<.1&&Math.abs(M+S)<.1&&Math.abs(h+x+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(h+1)/2,T=(x+1)/2,z=(y+1)/2,L=(g+v)/4,U=(m+E)/4,O=(M+S)/4;return w>T&&w>z?w<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(w),o=L/r,l=U/r):T>z?T<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(T),r=L/o,l=O/o):z<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt(z),r=U/l,o=O/l),this.set(r,o,l,t),this}let I=Math.sqrt((S-M)*(S-M)+(m-E)*(m-E)+(v-g)*(v-g));return Math.abs(I)<.001&&(I=1),this.x=(S-M)/I,this.y=(m-E)/I,this.z=(v-g)/I,this.w=Math.acos((h+x+y-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this.w=At(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this.w=At(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(At(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class S_ extends fo{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t);const o={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const l=new Un(o,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);l.flipY=!1,l.generateMipmaps=r.generateMipmaps,l.internalFormat=r.internalFormat,this.textures=[];const c=r.count;for(let f=0;f<c;f++)this.textures[f]=l.clone(),this.textures[f].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let o=0,l=this.textures.length;o<l;o++)this.textures[o].image.width=e,this.textures[o].image.height=t,this.textures[o].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,o=e.textures.length;r<o;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new mp(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Es extends S_{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class gp extends Un{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=wi,this.minFilter=wi,this.wrapR=lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class M_ extends Un{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=wi,this.minFilter=wi,this.wrapR=lr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ya{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,c,f){let d=r[o+0],h=r[o+1],g=r[o+2],m=r[o+3];const v=l[c+0],x=l[c+1],M=l[c+2],E=l[c+3];if(f===0){e[t+0]=d,e[t+1]=h,e[t+2]=g,e[t+3]=m;return}if(f===1){e[t+0]=v,e[t+1]=x,e[t+2]=M,e[t+3]=E;return}if(m!==E||d!==v||h!==x||g!==M){let S=1-f;const y=d*v+h*x+g*M+m*E,I=y>=0?1:-1,w=1-y*y;if(w>Number.EPSILON){const z=Math.sqrt(w),L=Math.atan2(z,y*I);S=Math.sin(S*L)/z,f=Math.sin(f*L)/z}const T=f*I;if(d=d*S+v*T,h=h*S+x*T,g=g*S+M*T,m=m*S+E*T,S===1-f){const z=1/Math.sqrt(d*d+h*h+g*g+m*m);d*=z,h*=z,g*=z,m*=z}}e[t]=d,e[t+1]=h,e[t+2]=g,e[t+3]=m}static multiplyQuaternionsFlat(e,t,r,o,l,c){const f=r[o],d=r[o+1],h=r[o+2],g=r[o+3],m=l[c],v=l[c+1],x=l[c+2],M=l[c+3];return e[t]=f*M+g*m+d*x-h*v,e[t+1]=d*M+g*v+h*m-f*x,e[t+2]=h*M+g*x+f*v-d*m,e[t+3]=g*M-f*m-d*v-h*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,c=e._order,f=Math.cos,d=Math.sin,h=f(r/2),g=f(o/2),m=f(l/2),v=d(r/2),x=d(o/2),M=d(l/2);switch(c){case"XYZ":this._x=v*g*m+h*x*M,this._y=h*x*m-v*g*M,this._z=h*g*M+v*x*m,this._w=h*g*m-v*x*M;break;case"YXZ":this._x=v*g*m+h*x*M,this._y=h*x*m-v*g*M,this._z=h*g*M-v*x*m,this._w=h*g*m+v*x*M;break;case"ZXY":this._x=v*g*m-h*x*M,this._y=h*x*m+v*g*M,this._z=h*g*M+v*x*m,this._w=h*g*m-v*x*M;break;case"ZYX":this._x=v*g*m-h*x*M,this._y=h*x*m+v*g*M,this._z=h*g*M-v*x*m,this._w=h*g*m+v*x*M;break;case"YZX":this._x=v*g*m+h*x*M,this._y=h*x*m+v*g*M,this._z=h*g*M-v*x*m,this._w=h*g*m-v*x*M;break;case"XZY":this._x=v*g*m-h*x*M,this._y=h*x*m-v*g*M,this._z=h*g*M+v*x*m,this._w=h*g*m+v*x*M;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],c=t[1],f=t[5],d=t[9],h=t[2],g=t[6],m=t[10],v=r+f+m;if(v>0){const x=.5/Math.sqrt(v+1);this._w=.25/x,this._x=(g-d)*x,this._y=(l-h)*x,this._z=(c-o)*x}else if(r>f&&r>m){const x=2*Math.sqrt(1+r-f-m);this._w=(g-d)/x,this._x=.25*x,this._y=(o+c)/x,this._z=(l+h)/x}else if(f>m){const x=2*Math.sqrt(1+f-r-m);this._w=(l-h)/x,this._x=(o+c)/x,this._y=.25*x,this._z=(d+g)/x}else{const x=2*Math.sqrt(1+m-r-f);this._w=(c-o)/x,this._x=(l+h)/x,this._y=(d+g)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(At(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,c=e._w,f=t._x,d=t._y,h=t._z,g=t._w;return this._x=r*g+c*f+o*h-l*d,this._y=o*g+c*d+l*f-r*h,this._z=l*g+c*h+r*d-o*f,this._w=c*g-r*f-o*d-l*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,o=this._y,l=this._z,c=this._w;let f=c*e._w+r*e._x+o*e._y+l*e._z;if(f<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,f=-f):this.copy(e),f>=1)return this._w=c,this._x=r,this._y=o,this._z=l,this;const d=1-f*f;if(d<=Number.EPSILON){const x=1-t;return this._w=x*c+t*this._w,this._x=x*r+t*this._x,this._y=x*o+t*this._y,this._z=x*l+t*this._z,this.normalize(),this}const h=Math.sqrt(d),g=Math.atan2(h,f),m=Math.sin((1-t)*g)/h,v=Math.sin(t*g)/h;return this._w=c*m+this._w*v,this._x=r*m+this._x*v,this._y=o*m+this._y*v,this._z=l*m+this._z*v,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{constructor(e=0,t=0,r=0){G.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vp.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,c=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*c,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*c,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*c,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,c=e.y,f=e.z,d=e.w,h=2*(c*o-f*r),g=2*(f*t-l*o),m=2*(l*r-c*t);return this.x=t+d*h+c*m-f*g,this.y=r+d*g+f*h-l*m,this.z=o+d*m+l*g-c*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(At(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,c=t.x,f=t.y,d=t.z;return this.x=o*d-l*f,this.y=l*c-r*d,this.z=r*f-o*c,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return pf.copy(this).projectOnVector(e),this.sub(pf)}reflect(e){return this.sub(pf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(At(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const pf=new G,vp=new ya;class Sa{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=Ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let c=0,f=l.count;c<f;c++)e.isMesh===!0?e.getVertexPosition(c,Ti):Ti.fromBufferAttribute(l,c),Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Il.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Il.copy(r.boundingBox)),Il.applyMatrix4(e.matrixWorld),this.union(Il)}const o=e.children;for(let l=0,c=o.length;l<c;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ma),Ul.subVectors(this.max,Ma),_o.subVectors(e.a,Ma),xo.subVectors(e.b,Ma),yo.subVectors(e.c,Ma),Hr.subVectors(xo,_o),Vr.subVectors(yo,xo),Ts.subVectors(_o,yo);let t=[0,-Hr.z,Hr.y,0,-Vr.z,Vr.y,0,-Ts.z,Ts.y,Hr.z,0,-Hr.x,Vr.z,0,-Vr.x,Ts.z,0,-Ts.x,-Hr.y,Hr.x,0,-Vr.y,Vr.x,0,-Ts.y,Ts.x,0];return!mf(t,_o,xo,yo,Ul)||(t=[1,0,0,0,1,0,0,0,1],!mf(t,_o,xo,yo,Ul))?!1:(Nl.crossVectors(Hr,Vr),t=[Nl.x,Nl.y,Nl.z],mf(t,_o,xo,yo,Ul))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const hr=[new G,new G,new G,new G,new G,new G,new G,new G],Ti=new G,Il=new Sa,_o=new G,xo=new G,yo=new G,Hr=new G,Vr=new G,Ts=new G,Ma=new G,Ul=new G,Nl=new G,As=new G;function mf(s,e,t,r,o){for(let l=0,c=s.length-3;l<=c;l+=3){As.fromArray(s,l);const f=o.x*Math.abs(As.x)+o.y*Math.abs(As.y)+o.z*Math.abs(As.z),d=e.dot(As),h=t.dot(As),g=r.dot(As);if(Math.max(-Math.max(d,h,g),Math.min(d,h,g))>f)return!1}return!0}const w_=new Sa,wa=new G,gf=new G;class vf{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):w_.setFromPoints(e).getCenter(r);let o=0;for(let l=0,c=e.length;l<c;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wa.subVectors(e,this.center);const t=wa.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(wa,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wa.copy(e.center).add(gf)),this.expandByPoint(wa.copy(e.center).sub(gf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const pr=new G,_f=new G,Fl=new G,Gr=new G,xf=new G,Ol=new G,yf=new G;class E_{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=pr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pr.copy(this.origin).addScaledVector(this.direction,t),pr.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){_f.copy(e).add(t).multiplyScalar(.5),Fl.copy(t).sub(e).normalize(),Gr.copy(this.origin).sub(_f);const l=e.distanceTo(t)*.5,c=-this.direction.dot(Fl),f=Gr.dot(this.direction),d=-Gr.dot(Fl),h=Gr.lengthSq(),g=Math.abs(1-c*c);let m,v,x,M;if(g>0)if(m=c*d-f,v=c*f-d,M=l*g,m>=0)if(v>=-M)if(v<=M){const E=1/g;m*=E,v*=E,x=m*(m+c*v+2*f)+v*(c*m+v+2*d)+h}else v=l,m=Math.max(0,-(c*v+f)),x=-m*m+v*(v+2*d)+h;else v=-l,m=Math.max(0,-(c*v+f)),x=-m*m+v*(v+2*d)+h;else v<=-M?(m=Math.max(0,-(-c*l+f)),v=m>0?-l:Math.min(Math.max(-l,-d),l),x=-m*m+v*(v+2*d)+h):v<=M?(m=0,v=Math.min(Math.max(-l,-d),l),x=v*(v+2*d)+h):(m=Math.max(0,-(c*l+f)),v=m>0?l:Math.min(Math.max(-l,-d),l),x=-m*m+v*(v+2*d)+h);else v=c>0?-l:l,m=Math.max(0,-(c*v+f)),x=-m*m+v*(v+2*d)+h;return r&&r.copy(this.origin).addScaledVector(this.direction,m),o&&o.copy(_f).addScaledVector(Fl,v),x}intersectSphere(e,t){pr.subVectors(e.center,this.origin);const r=pr.dot(this.direction),o=pr.dot(pr)-r*r,l=e.radius*e.radius;if(o>l)return null;const c=Math.sqrt(l-o),f=r-c,d=r+c;return d<0?null:f<0?this.at(d,t):this.at(f,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,c,f,d;const h=1/this.direction.x,g=1/this.direction.y,m=1/this.direction.z,v=this.origin;return h>=0?(r=(e.min.x-v.x)*h,o=(e.max.x-v.x)*h):(r=(e.max.x-v.x)*h,o=(e.min.x-v.x)*h),g>=0?(l=(e.min.y-v.y)*g,c=(e.max.y-v.y)*g):(l=(e.max.y-v.y)*g,c=(e.min.y-v.y)*g),r>c||l>o||((l>r||isNaN(r))&&(r=l),(c<o||isNaN(o))&&(o=c),m>=0?(f=(e.min.z-v.z)*m,d=(e.max.z-v.z)*m):(f=(e.max.z-v.z)*m,d=(e.min.z-v.z)*m),r>d||f>o)||((f>r||r!==r)&&(r=f),(d<o||o!==o)&&(o=d),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,pr)!==null}intersectTriangle(e,t,r,o,l){xf.subVectors(t,e),Ol.subVectors(r,e),yf.crossVectors(xf,Ol);let c=this.direction.dot(yf),f;if(c>0){if(o)return null;f=1}else if(c<0)f=-1,c=-c;else return null;Gr.subVectors(this.origin,e);const d=f*this.direction.dot(Ol.crossVectors(Gr,Ol));if(d<0)return null;const h=f*this.direction.dot(xf.cross(Gr));if(h<0||d+h>c)return null;const g=-f*Gr.dot(yf);return g<0?null:this.at(g/c,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Jt{constructor(e,t,r,o,l,c,f,d,h,g,m,v,x,M,E,S){Jt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,c,f,d,h,g,m,v,x,M,E,S)}set(e,t,r,o,l,c,f,d,h,g,m,v,x,M,E,S){const y=this.elements;return y[0]=e,y[4]=t,y[8]=r,y[12]=o,y[1]=l,y[5]=c,y[9]=f,y[13]=d,y[2]=h,y[6]=g,y[10]=m,y[14]=v,y[3]=x,y[7]=M,y[11]=E,y[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jt().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,o=1/So.setFromMatrixColumn(e,0).length(),l=1/So.setFromMatrixColumn(e,1).length(),c=1/So.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*c,t[9]=r[9]*c,t[10]=r[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,c=Math.cos(r),f=Math.sin(r),d=Math.cos(o),h=Math.sin(o),g=Math.cos(l),m=Math.sin(l);if(e.order==="XYZ"){const v=c*g,x=c*m,M=f*g,E=f*m;t[0]=d*g,t[4]=-d*m,t[8]=h,t[1]=x+M*h,t[5]=v-E*h,t[9]=-f*d,t[2]=E-v*h,t[6]=M+x*h,t[10]=c*d}else if(e.order==="YXZ"){const v=d*g,x=d*m,M=h*g,E=h*m;t[0]=v+E*f,t[4]=M*f-x,t[8]=c*h,t[1]=c*m,t[5]=c*g,t[9]=-f,t[2]=x*f-M,t[6]=E+v*f,t[10]=c*d}else if(e.order==="ZXY"){const v=d*g,x=d*m,M=h*g,E=h*m;t[0]=v-E*f,t[4]=-c*m,t[8]=M+x*f,t[1]=x+M*f,t[5]=c*g,t[9]=E-v*f,t[2]=-c*h,t[6]=f,t[10]=c*d}else if(e.order==="ZYX"){const v=c*g,x=c*m,M=f*g,E=f*m;t[0]=d*g,t[4]=M*h-x,t[8]=v*h+E,t[1]=d*m,t[5]=E*h+v,t[9]=x*h-M,t[2]=-h,t[6]=f*d,t[10]=c*d}else if(e.order==="YZX"){const v=c*d,x=c*h,M=f*d,E=f*h;t[0]=d*g,t[4]=E-v*m,t[8]=M*m+x,t[1]=m,t[5]=c*g,t[9]=-f*g,t[2]=-h*g,t[6]=x*m+M,t[10]=v-E*m}else if(e.order==="XZY"){const v=c*d,x=c*h,M=f*d,E=f*h;t[0]=d*g,t[4]=-m,t[8]=h*g,t[1]=v*m+E,t[5]=c*g,t[9]=x*m-M,t[2]=M*m-x,t[6]=f*g,t[10]=E*m+v}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(T_,e,A_)}lookAt(e,t,r){const o=this.elements;return ri.subVectors(e,t),ri.lengthSq()===0&&(ri.z=1),ri.normalize(),Wr.crossVectors(r,ri),Wr.lengthSq()===0&&(Math.abs(r.z)===1?ri.x+=1e-4:ri.z+=1e-4,ri.normalize(),Wr.crossVectors(r,ri)),Wr.normalize(),kl.crossVectors(ri,Wr),o[0]=Wr.x,o[4]=kl.x,o[8]=ri.x,o[1]=Wr.y,o[5]=kl.y,o[9]=ri.y,o[2]=Wr.z,o[6]=kl.z,o[10]=ri.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,c=r[0],f=r[4],d=r[8],h=r[12],g=r[1],m=r[5],v=r[9],x=r[13],M=r[2],E=r[6],S=r[10],y=r[14],I=r[3],w=r[7],T=r[11],z=r[15],L=o[0],U=o[4],O=o[8],P=o[12],C=o[1],B=o[5],J=o[9],q=o[13],W=o[2],se=o[6],H=o[10],te=o[14],V=o[3],ae=o[7],Q=o[11],F=o[15];return l[0]=c*L+f*C+d*W+h*V,l[4]=c*U+f*B+d*se+h*ae,l[8]=c*O+f*J+d*H+h*Q,l[12]=c*P+f*q+d*te+h*F,l[1]=g*L+m*C+v*W+x*V,l[5]=g*U+m*B+v*se+x*ae,l[9]=g*O+m*J+v*H+x*Q,l[13]=g*P+m*q+v*te+x*F,l[2]=M*L+E*C+S*W+y*V,l[6]=M*U+E*B+S*se+y*ae,l[10]=M*O+E*J+S*H+y*Q,l[14]=M*P+E*q+S*te+y*F,l[3]=I*L+w*C+T*W+z*V,l[7]=I*U+w*B+T*se+z*ae,l[11]=I*O+w*J+T*H+z*Q,l[15]=I*P+w*q+T*te+z*F,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],c=e[1],f=e[5],d=e[9],h=e[13],g=e[2],m=e[6],v=e[10],x=e[14],M=e[3],E=e[7],S=e[11],y=e[15];return M*(+l*d*m-o*h*m-l*f*v+r*h*v+o*f*x-r*d*x)+E*(+t*d*x-t*h*v+l*c*v-o*c*x+o*h*g-l*d*g)+S*(+t*h*m-t*f*x-l*c*m+r*c*x+l*f*g-r*h*g)+y*(-o*f*g-t*d*m+t*f*v+o*c*m-r*c*v+r*d*g)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],c=e[4],f=e[5],d=e[6],h=e[7],g=e[8],m=e[9],v=e[10],x=e[11],M=e[12],E=e[13],S=e[14],y=e[15],I=m*S*h-E*v*h+E*d*x-f*S*x-m*d*y+f*v*y,w=M*v*h-g*S*h-M*d*x+c*S*x+g*d*y-c*v*y,T=g*E*h-M*m*h+M*f*x-c*E*x-g*f*y+c*m*y,z=M*m*d-g*E*d-M*f*v+c*E*v+g*f*S-c*m*S,L=t*I+r*w+o*T+l*z;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/L;return e[0]=I*U,e[1]=(E*v*l-m*S*l-E*o*x+r*S*x+m*o*y-r*v*y)*U,e[2]=(f*S*l-E*d*l+E*o*h-r*S*h-f*o*y+r*d*y)*U,e[3]=(m*d*l-f*v*l-m*o*h+r*v*h+f*o*x-r*d*x)*U,e[4]=w*U,e[5]=(g*S*l-M*v*l+M*o*x-t*S*x-g*o*y+t*v*y)*U,e[6]=(M*d*l-c*S*l-M*o*h+t*S*h+c*o*y-t*d*y)*U,e[7]=(c*v*l-g*d*l+g*o*h-t*v*h-c*o*x+t*d*x)*U,e[8]=T*U,e[9]=(M*m*l-g*E*l-M*r*x+t*E*x+g*r*y-t*m*y)*U,e[10]=(c*E*l-M*f*l+M*r*h-t*E*h-c*r*y+t*f*y)*U,e[11]=(g*f*l-c*m*l-g*r*h+t*m*h+c*r*x-t*f*x)*U,e[12]=z*U,e[13]=(g*E*o-M*m*o+M*r*v-t*E*v-g*r*S+t*m*S)*U,e[14]=(M*f*o-c*E*o-M*r*d+t*E*d+c*r*S-t*f*S)*U,e[15]=(c*m*o-g*f*o+g*r*d-t*m*d-c*r*v+t*f*v)*U,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,c=e.x,f=e.y,d=e.z,h=l*c,g=l*f;return this.set(h*c+r,h*f-o*d,h*d+o*f,0,h*f+o*d,g*f+r,g*d-o*c,0,h*d-o*f,g*d+o*c,l*d*d+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,c){return this.set(1,r,l,0,e,1,c,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,c=t._y,f=t._z,d=t._w,h=l+l,g=c+c,m=f+f,v=l*h,x=l*g,M=l*m,E=c*g,S=c*m,y=f*m,I=d*h,w=d*g,T=d*m,z=r.x,L=r.y,U=r.z;return o[0]=(1-(E+y))*z,o[1]=(x+T)*z,o[2]=(M-w)*z,o[3]=0,o[4]=(x-T)*L,o[5]=(1-(v+y))*L,o[6]=(S+I)*L,o[7]=0,o[8]=(M+w)*U,o[9]=(S-I)*U,o[10]=(1-(v+E))*U,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;let l=So.set(o[0],o[1],o[2]).length();const c=So.set(o[4],o[5],o[6]).length(),f=So.set(o[8],o[9],o[10]).length();this.determinant()<0&&(l=-l),e.x=o[12],e.y=o[13],e.z=o[14],Ai.copy(this);const h=1/l,g=1/c,m=1/f;return Ai.elements[0]*=h,Ai.elements[1]*=h,Ai.elements[2]*=h,Ai.elements[4]*=g,Ai.elements[5]*=g,Ai.elements[6]*=g,Ai.elements[8]*=m,Ai.elements[9]*=m,Ai.elements[10]*=m,t.setFromRotationMatrix(Ai),r.x=l,r.y=c,r.z=f,this}makePerspective(e,t,r,o,l,c,f=fr){const d=this.elements,h=2*l/(t-e),g=2*l/(r-o),m=(t+e)/(t-e),v=(r+o)/(r-o);let x,M;if(f===fr)x=-(c+l)/(c-l),M=-2*c*l/(c-l);else if(f===Dl)x=-c/(c-l),M=-c*l/(c-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+f);return d[0]=h,d[4]=0,d[8]=m,d[12]=0,d[1]=0,d[5]=g,d[9]=v,d[13]=0,d[2]=0,d[6]=0,d[10]=x,d[14]=M,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(e,t,r,o,l,c,f=fr){const d=this.elements,h=1/(t-e),g=1/(r-o),m=1/(c-l),v=(t+e)*h,x=(r+o)*g;let M,E;if(f===fr)M=(c+l)*m,E=-2*m;else if(f===Dl)M=l*m,E=-1*m;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+f);return d[0]=2*h,d[4]=0,d[8]=0,d[12]=-v,d[1]=0,d[5]=2*g,d[9]=0,d[13]=-x,d[2]=0,d[6]=0,d[10]=E,d[14]=-M,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const So=new G,Ai=new Jt,T_=new G(0,0,0),A_=new G(1,1,1),Wr=new G,kl=new G,ri=new G,_p=new Jt,xp=new ya;class qi{constructor(e=0,t=0,r=0,o=qi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],c=o[4],f=o[8],d=o[1],h=o[5],g=o[9],m=o[2],v=o[6],x=o[10];switch(t){case"XYZ":this._y=Math.asin(At(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-g,x),this._z=Math.atan2(-c,l)):(this._x=Math.atan2(v,h),this._z=0);break;case"YXZ":this._x=Math.asin(-At(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(f,x),this._z=Math.atan2(d,h)):(this._y=Math.atan2(-m,l),this._z=0);break;case"ZXY":this._x=Math.asin(At(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-m,x),this._z=Math.atan2(-c,h)):(this._y=0,this._z=Math.atan2(d,l));break;case"ZYX":this._y=Math.asin(-At(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(v,x),this._z=Math.atan2(d,l)):(this._x=0,this._z=Math.atan2(-c,h));break;case"YZX":this._z=Math.asin(At(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-g,h),this._y=Math.atan2(-m,l)):(this._x=0,this._y=Math.atan2(f,x));break;case"XZY":this._z=Math.asin(-At(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(v,h),this._y=Math.atan2(f,l)):(this._x=Math.atan2(-g,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return _p.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_p,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return xp.setFromEuler(this),this.setFromQuaternion(xp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qi.DEFAULT_ORDER="XYZ";class yp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let C_=0;const Sp=new G,Mo=new ya,mr=new Jt,zl=new G,Ea=new G,R_=new G,b_=new ya,Mp=new G(1,0,0),wp=new G(0,1,0),Ep=new G(0,0,1),Tp={type:"added"},P_={type:"removed"},wo={type:"childadded",child:null},Sf={type:"childremoved",child:null};class bn extends fo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:C_++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=bn.DEFAULT_UP.clone();const e=new G,t=new qi,r=new ya,o=new G(1,1,1);function l(){r.setFromEuler(t,!1)}function c(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Jt},normalMatrix:{value:new yt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=bn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new yp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Mo.setFromAxisAngle(e,t),this.quaternion.multiply(Mo),this}rotateOnWorldAxis(e,t){return Mo.setFromAxisAngle(e,t),this.quaternion.premultiply(Mo),this}rotateX(e){return this.rotateOnAxis(Mp,e)}rotateY(e){return this.rotateOnAxis(wp,e)}rotateZ(e){return this.rotateOnAxis(Ep,e)}translateOnAxis(e,t){return Sp.copy(e).applyQuaternion(this.quaternion),this.position.add(Sp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mp,e)}translateY(e){return this.translateOnAxis(wp,e)}translateZ(e){return this.translateOnAxis(Ep,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mr.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?zl.copy(e):zl.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),Ea.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mr.lookAt(Ea,zl,this.up):mr.lookAt(zl,Ea,this.up),this.quaternion.setFromRotationMatrix(mr),o&&(mr.extractRotation(o.matrixWorld),Mo.setFromRotationMatrix(mr),this.quaternion.premultiply(Mo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tp),wo.child=e,this.dispatchEvent(wo),wo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(P_),Sf.child=e,this.dispatchEvent(Sf),Sf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mr.multiply(e.parent.matrixWorld)),e.applyMatrix4(mr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tp),wo.child=e,this.dispatchEvent(wo),wo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const c=this.children[r].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,c=o.length;l<c;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,e,R_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ea,b_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const o=this.children;for(let l=0,c=o.length;l<c;l++)o[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.visibility=this._visibility,o.active=this._active,o.bounds=this._bounds.map(f=>({boxInitialized:f.boxInitialized,boxMin:f.box.min.toArray(),boxMax:f.box.max.toArray(),sphereInitialized:f.sphereInitialized,sphereRadius:f.sphere.radius,sphereCenter:f.sphere.center.toArray()})),o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.geometryCount=this._geometryCount,o.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere={center:o.boundingSphere.center.toArray(),radius:o.boundingSphere.radius}),this.boundingBox!==null&&(o.boundingBox={min:o.boundingBox.min.toArray(),max:o.boundingBox.max.toArray()}));function l(f,d){return f[d.uuid]===void 0&&(f[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const f=this.geometry.parameters;if(f!==void 0&&f.shapes!==void 0){const d=f.shapes;if(Array.isArray(d))for(let h=0,g=d.length;h<g;h++){const m=d[h];l(e.shapes,m)}else l(e.shapes,d)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const f=[];for(let d=0,h=this.material.length;d<h;d++)f.push(l(e.materials,this.material[d]));o.material=f}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let f=0;f<this.children.length;f++)o.children.push(this.children[f].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let f=0;f<this.animations.length;f++){const d=this.animations[f];o.animations.push(l(e.animations,d))}}if(t){const f=c(e.geometries),d=c(e.materials),h=c(e.textures),g=c(e.images),m=c(e.shapes),v=c(e.skeletons),x=c(e.animations),M=c(e.nodes);f.length>0&&(r.geometries=f),d.length>0&&(r.materials=d),h.length>0&&(r.textures=h),g.length>0&&(r.images=g),m.length>0&&(r.shapes=m),v.length>0&&(r.skeletons=v),x.length>0&&(r.animations=x),M.length>0&&(r.nodes=M)}return r.object=o,r;function c(f){const d=[];for(const h in f){const g=f[h];delete g.metadata,d.push(g)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}}bn.DEFAULT_UP=new G(0,1,0),bn.DEFAULT_MATRIX_AUTO_UPDATE=!0,bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ci=new G,gr=new G,Mf=new G,vr=new G,Eo=new G,To=new G,Ap=new G,wf=new G,Ef=new G,Tf=new G,Af=new Wt,Cf=new Wt,Rf=new Wt;class Ri{constructor(e=new G,t=new G,r=new G){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),Ci.subVectors(e,t),o.cross(Ci);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){Ci.subVectors(o,t),gr.subVectors(r,t),Mf.subVectors(e,t);const c=Ci.dot(Ci),f=Ci.dot(gr),d=Ci.dot(Mf),h=gr.dot(gr),g=gr.dot(Mf),m=c*h-f*f;if(m===0)return l.set(0,0,0),null;const v=1/m,x=(h*d-f*g)*v,M=(c*g-f*d)*v;return l.set(1-x-M,M,x)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,vr)===null?!1:vr.x>=0&&vr.y>=0&&vr.x+vr.y<=1}static getInterpolation(e,t,r,o,l,c,f,d){return this.getBarycoord(e,t,r,o,vr)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(l,vr.x),d.addScaledVector(c,vr.y),d.addScaledVector(f,vr.z),d)}static getInterpolatedAttribute(e,t,r,o,l,c){return Af.setScalar(0),Cf.setScalar(0),Rf.setScalar(0),Af.fromBufferAttribute(e,t),Cf.fromBufferAttribute(e,r),Rf.fromBufferAttribute(e,o),c.setScalar(0),c.addScaledVector(Af,l.x),c.addScaledVector(Cf,l.y),c.addScaledVector(Rf,l.z),c}static isFrontFacing(e,t,r,o){return Ci.subVectors(r,t),gr.subVectors(e,t),Ci.cross(gr).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),gr.subVectors(this.a,this.b),Ci.cross(gr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ri.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ri.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,l){return Ri.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return Ri.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ri.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let c,f;Eo.subVectors(o,r),To.subVectors(l,r),wf.subVectors(e,r);const d=Eo.dot(wf),h=To.dot(wf);if(d<=0&&h<=0)return t.copy(r);Ef.subVectors(e,o);const g=Eo.dot(Ef),m=To.dot(Ef);if(g>=0&&m<=g)return t.copy(o);const v=d*m-g*h;if(v<=0&&d>=0&&g<=0)return c=d/(d-g),t.copy(r).addScaledVector(Eo,c);Tf.subVectors(e,l);const x=Eo.dot(Tf),M=To.dot(Tf);if(M>=0&&x<=M)return t.copy(l);const E=x*h-d*M;if(E<=0&&h>=0&&M<=0)return f=h/(h-M),t.copy(r).addScaledVector(To,f);const S=g*M-x*m;if(S<=0&&m-g>=0&&x-M>=0)return Ap.subVectors(l,o),f=(m-g)/(m-g+(x-M)),t.copy(o).addScaledVector(Ap,f);const y=1/(S+E+v);return c=E*y,f=v*y,t.copy(r).addScaledVector(Eo,c).addScaledVector(To,f)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Cp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xr={h:0,s:0,l:0},Bl={h:0,s:0,l:0};function bf(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class xt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,kt.toWorkingColorSpace(this,t),this}setRGB(e,t,r,o=kt.workingColorSpace){return this.r=e,this.g=t,this.b=r,kt.toWorkingColorSpace(this,o),this}setHSL(e,t,r,o=kt.workingColorSpace){if(e=ff(e,1),t=At(t,0,1),r=At(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,c=2*r-l;this.r=bf(c,l,e+1/3),this.g=bf(c,l,e),this.b=bf(c,l,e-1/3)}return kt.toWorkingColorSpace(this,o),this}setStyle(e,t=Bt){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const c=o[1],f=o[2];switch(c){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],c=l.length;if(c===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){const r=Cp[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}copyLinearToSRGB(e){return this.r=go(e.r),this.g=go(e.g),this.b=go(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return kt.fromWorkingColorSpace(Nn.copy(this),e),Math.round(At(Nn.r*255,0,255))*65536+Math.round(At(Nn.g*255,0,255))*256+Math.round(At(Nn.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=kt.workingColorSpace){kt.fromWorkingColorSpace(Nn.copy(this),t);const r=Nn.r,o=Nn.g,l=Nn.b,c=Math.max(r,o,l),f=Math.min(r,o,l);let d,h;const g=(f+c)/2;if(f===c)d=0,h=0;else{const m=c-f;switch(h=g<=.5?m/(c+f):m/(2-c-f),c){case r:d=(o-l)/m+(o<l?6:0);break;case o:d=(l-r)/m+2;break;case l:d=(r-o)/m+4;break}d/=6}return e.h=d,e.s=h,e.l=g,e}getRGB(e,t=kt.workingColorSpace){return kt.fromWorkingColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=Bt){kt.fromWorkingColorSpace(Nn.copy(this),e);const t=Nn.r,r=Nn.g,o=Nn.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(Xr),this.setHSL(Xr.h+e,Xr.s+t,Xr.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(Xr),e.getHSL(Bl);const r=_a(Xr.h,Bl.h,t),o=_a(Xr.s,Bl.s,t),l=_a(Xr.l,Bl.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Nn=new xt;xt.NAMES=Cp;let L_=0;class Ta extends fo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:L_++}),this.uuid=ws(),this.name="",this.type="Material",this.blending=no,this.side=Or,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_u,this.blendDst=xu,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=op,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uo,this.stencilZFail=uo,this.stencilZPass=uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==no&&(r.blending=this.blending),this.side!==Or&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==_u&&(r.blendSrc=this.blendSrc),this.blendDst!==xu&&(r.blendDst=this.blendDst),this.blendEquation!==ys&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==io&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==op&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==uo&&(r.stencilFail=this.stencilFail),this.stencilZFail!==uo&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==uo&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const c=[];for(const f in l){const d=l[f];delete d.metadata,c.push(d)}return c}if(t){const l=o(e.textures),c=o(e.images);l.length>0&&(r.textures=l),c.length>0&&(r.images=c)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ao extends Ta{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=jh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const hn=new G,Hl=new be;class ji{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=lp,this.updateRanges=[],this.gpuType=ur,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Hl.fromBufferAttribute(this,t),Hl.applyMatrix3(e),this.setXY(t,Hl.x,Hl.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix3(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)hn.fromBufferAttribute(this,t),hn.applyMatrix4(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)hn.fromBufferAttribute(this,t),hn.applyNormalMatrix(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)hn.fromBufferAttribute(this,t),hn.transformDirection(e),this.setXYZ(t,hn.x,hn.y,hn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=po(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Vn(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=po(t,this.array)),t}setX(e,t){return this.normalized&&(t=Vn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=po(t,this.array)),t}setY(e,t){return this.normalized&&(t=Vn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=po(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Vn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=po(t,this.array)),t}setW(e,t){return this.normalized&&(t=Vn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Vn(t,this.array),r=Vn(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=Vn(t,this.array),r=Vn(r,this.array),o=Vn(o,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=Vn(t,this.array),r=Vn(r,this.array),o=Vn(o,this.array),l=Vn(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==lp&&(e.usage=this.usage),e}}class Rp extends ji{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class bp extends ji{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class Xt extends ji{constructor(e,t,r){super(new Float32Array(e),t,r)}}let D_=0;const ui=new Jt,Pf=new bn,Co=new G,si=new Sa,Aa=new Sa,Sn=new G;class $n extends fo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:D_++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(fp(e)?bp:Rp)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new yt().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ui.makeRotationFromQuaternion(e),this.applyMatrix4(ui),this}rotateX(e){return ui.makeRotationX(e),this.applyMatrix4(ui),this}rotateY(e){return ui.makeRotationY(e),this.applyMatrix4(ui),this}rotateZ(e){return ui.makeRotationZ(e),this.applyMatrix4(ui),this}translate(e,t,r){return ui.makeTranslation(e,t,r),this.applyMatrix4(ui),this}scale(e,t,r){return ui.makeScale(e,t,r),this.applyMatrix4(ui),this}lookAt(e){return Pf.lookAt(e),Pf.updateMatrix(),this.applyMatrix4(Pf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Co).negate(),this.translate(Co.x,Co.y,Co.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];r.push(c.x,c.y,c.z||0)}this.setAttribute("position",new Xt(r,3))}else{const r=Math.min(e.length,t.count);for(let o=0;o<r;o++){const l=e[o];t.setXYZ(o,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];si.setFromBufferAttribute(l),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vf);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const r=this.boundingSphere.center;if(si.setFromBufferAttribute(e),t)for(let l=0,c=t.length;l<c;l++){const f=t[l];Aa.setFromBufferAttribute(f),this.morphTargetsRelative?(Sn.addVectors(si.min,Aa.min),si.expandByPoint(Sn),Sn.addVectors(si.max,Aa.max),si.expandByPoint(Sn)):(si.expandByPoint(Aa.min),si.expandByPoint(Aa.max))}si.getCenter(r);let o=0;for(let l=0,c=e.count;l<c;l++)Sn.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(Sn));if(t)for(let l=0,c=t.length;l<c;l++){const f=t[l],d=this.morphTargetsRelative;for(let h=0,g=f.count;h<g;h++)Sn.fromBufferAttribute(f,h),d&&(Co.fromBufferAttribute(e,h),Sn.add(Co)),o=Math.max(o,r.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ji(new Float32Array(4*r.count),4));const c=this.getAttribute("tangent"),f=[],d=[];for(let O=0;O<r.count;O++)f[O]=new G,d[O]=new G;const h=new G,g=new G,m=new G,v=new be,x=new be,M=new be,E=new G,S=new G;function y(O,P,C){h.fromBufferAttribute(r,O),g.fromBufferAttribute(r,P),m.fromBufferAttribute(r,C),v.fromBufferAttribute(l,O),x.fromBufferAttribute(l,P),M.fromBufferAttribute(l,C),g.sub(h),m.sub(h),x.sub(v),M.sub(v);const B=1/(x.x*M.y-M.x*x.y);isFinite(B)&&(E.copy(g).multiplyScalar(M.y).addScaledVector(m,-x.y).multiplyScalar(B),S.copy(m).multiplyScalar(x.x).addScaledVector(g,-M.x).multiplyScalar(B),f[O].add(E),f[P].add(E),f[C].add(E),d[O].add(S),d[P].add(S),d[C].add(S))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let O=0,P=I.length;O<P;++O){const C=I[O],B=C.start,J=C.count;for(let q=B,W=B+J;q<W;q+=3)y(e.getX(q+0),e.getX(q+1),e.getX(q+2))}const w=new G,T=new G,z=new G,L=new G;function U(O){z.fromBufferAttribute(o,O),L.copy(z);const P=f[O];w.copy(P),w.sub(z.multiplyScalar(z.dot(P))).normalize(),T.crossVectors(L,P);const B=T.dot(d[O])<0?-1:1;c.setXYZW(O,w.x,w.y,w.z,B)}for(let O=0,P=I.length;O<P;++O){const C=I[O],B=C.start,J=C.count;for(let q=B,W=B+J;q<W;q+=3)U(e.getX(q+0)),U(e.getX(q+1)),U(e.getX(q+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new ji(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let v=0,x=r.count;v<x;v++)r.setXYZ(v,0,0,0);const o=new G,l=new G,c=new G,f=new G,d=new G,h=new G,g=new G,m=new G;if(e)for(let v=0,x=e.count;v<x;v+=3){const M=e.getX(v+0),E=e.getX(v+1),S=e.getX(v+2);o.fromBufferAttribute(t,M),l.fromBufferAttribute(t,E),c.fromBufferAttribute(t,S),g.subVectors(c,l),m.subVectors(o,l),g.cross(m),f.fromBufferAttribute(r,M),d.fromBufferAttribute(r,E),h.fromBufferAttribute(r,S),f.add(g),d.add(g),h.add(g),r.setXYZ(M,f.x,f.y,f.z),r.setXYZ(E,d.x,d.y,d.z),r.setXYZ(S,h.x,h.y,h.z)}else for(let v=0,x=t.count;v<x;v+=3)o.fromBufferAttribute(t,v+0),l.fromBufferAttribute(t,v+1),c.fromBufferAttribute(t,v+2),g.subVectors(c,l),m.subVectors(o,l),g.cross(m),r.setXYZ(v+0,g.x,g.y,g.z),r.setXYZ(v+1,g.x,g.y,g.z),r.setXYZ(v+2,g.x,g.y,g.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)Sn.fromBufferAttribute(e,t),Sn.normalize(),e.setXYZ(t,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function e(f,d){const h=f.array,g=f.itemSize,m=f.normalized,v=new h.constructor(d.length*g);let x=0,M=0;for(let E=0,S=d.length;E<S;E++){f.isInterleavedBufferAttribute?x=d[E]*f.data.stride+f.offset:x=d[E]*g;for(let y=0;y<g;y++)v[M++]=h[x++]}return new ji(v,g,m)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new $n,r=this.index.array,o=this.attributes;for(const f in o){const d=o[f],h=e(d,r);t.setAttribute(f,h)}const l=this.morphAttributes;for(const f in l){const d=[],h=l[f];for(let g=0,m=h.length;g<m;g++){const v=h[g],x=e(v,r);d.push(x)}t.morphAttributes[f]=d}t.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let f=0,d=c.length;f<d;f++){const h=c[f];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const d=this.parameters;for(const h in d)d[h]!==void 0&&(e[h]=d[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const d in r){const h=r[d];e.data.attributes[d]=h.toJSON(e.data)}const o={};let l=!1;for(const d in this.morphAttributes){const h=this.morphAttributes[d],g=[];for(let m=0,v=h.length;m<v;m++){const x=h[m];g.push(x.toJSON(e.data))}g.length>0&&(o[d]=g,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const f=this.boundingSphere;return f!==null&&(e.data.boundingSphere={center:f.center.toArray(),radius:f.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const o=e.attributes;for(const h in o){const g=o[h];this.setAttribute(h,g.clone(t))}const l=e.morphAttributes;for(const h in l){const g=[],m=l[h];for(let v=0,x=m.length;v<x;v++)g.push(m[v].clone(t));this.morphAttributes[h]=g}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let h=0,g=c.length;h<g;h++){const m=c[h];this.addGroup(m.start,m.count,m.materialIndex)}const f=e.boundingBox;f!==null&&(this.boundingBox=f.clone());const d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Pp=new Jt,Cs=new E_,Vl=new vf,Lp=new G,Gl=new G,Wl=new G,Xl=new G,Lf=new G,ql=new G,Dp=new G,jl=new G;class Pe extends bn{constructor(e=new $n,t=new Ao){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=o.length;l<c;l++){const f=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=l}}}}getVertexPosition(e,t){const r=this.geometry,o=r.attributes.position,l=r.morphAttributes.position,c=r.morphTargetsRelative;t.fromBufferAttribute(o,e);const f=this.morphTargetInfluences;if(l&&f){ql.set(0,0,0);for(let d=0,h=l.length;d<h;d++){const g=f[d],m=l[d];g!==0&&(Lf.fromBufferAttribute(m,e),c?ql.addScaledVector(Lf,g):ql.addScaledVector(Lf.sub(t),g))}t.add(ql)}return t}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),Vl.copy(r.boundingSphere),Vl.applyMatrix4(l),Cs.copy(e.ray).recast(e.near),!(Vl.containsPoint(Cs.origin)===!1&&(Cs.intersectSphere(Vl,Lp)===null||Cs.origin.distanceToSquared(Lp)>(e.far-e.near)**2))&&(Pp.copy(l).invert(),Cs.copy(e.ray).applyMatrix4(Pp),!(r.boundingBox!==null&&Cs.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Cs)))}_computeIntersections(e,t,r){let o;const l=this.geometry,c=this.material,f=l.index,d=l.attributes.position,h=l.attributes.uv,g=l.attributes.uv1,m=l.attributes.normal,v=l.groups,x=l.drawRange;if(f!==null)if(Array.isArray(c))for(let M=0,E=v.length;M<E;M++){const S=v[M],y=c[S.materialIndex],I=Math.max(S.start,x.start),w=Math.min(f.count,Math.min(S.start+S.count,x.start+x.count));for(let T=I,z=w;T<z;T+=3){const L=f.getX(T),U=f.getX(T+1),O=f.getX(T+2);o=Yl(this,y,e,r,h,g,m,L,U,O),o&&(o.faceIndex=Math.floor(T/3),o.face.materialIndex=S.materialIndex,t.push(o))}}else{const M=Math.max(0,x.start),E=Math.min(f.count,x.start+x.count);for(let S=M,y=E;S<y;S+=3){const I=f.getX(S),w=f.getX(S+1),T=f.getX(S+2);o=Yl(this,c,e,r,h,g,m,I,w,T),o&&(o.faceIndex=Math.floor(S/3),t.push(o))}}else if(d!==void 0)if(Array.isArray(c))for(let M=0,E=v.length;M<E;M++){const S=v[M],y=c[S.materialIndex],I=Math.max(S.start,x.start),w=Math.min(d.count,Math.min(S.start+S.count,x.start+x.count));for(let T=I,z=w;T<z;T+=3){const L=T,U=T+1,O=T+2;o=Yl(this,y,e,r,h,g,m,L,U,O),o&&(o.faceIndex=Math.floor(T/3),o.face.materialIndex=S.materialIndex,t.push(o))}}else{const M=Math.max(0,x.start),E=Math.min(d.count,x.start+x.count);for(let S=M,y=E;S<y;S+=3){const I=S,w=S+1,T=S+2;o=Yl(this,c,e,r,h,g,m,I,w,T),o&&(o.faceIndex=Math.floor(S/3),t.push(o))}}}}function I_(s,e,t,r,o,l,c,f){let d;if(e.side===Yn?d=r.intersectTriangle(c,l,o,!0,f):d=r.intersectTriangle(o,l,c,e.side===Or,f),d===null)return null;jl.copy(f),jl.applyMatrix4(s.matrixWorld);const h=t.ray.origin.distanceTo(jl);return h<t.near||h>t.far?null:{distance:h,point:jl.clone(),object:s}}function Yl(s,e,t,r,o,l,c,f,d,h){s.getVertexPosition(f,Gl),s.getVertexPosition(d,Wl),s.getVertexPosition(h,Xl);const g=I_(s,e,t,r,Gl,Wl,Xl,Dp);if(g){const m=new G;Ri.getBarycoord(Dp,Gl,Wl,Xl,m),o&&(g.uv=Ri.getInterpolatedAttribute(o,f,d,h,m,new be)),l&&(g.uv1=Ri.getInterpolatedAttribute(l,f,d,h,m,new be)),c&&(g.normal=Ri.getInterpolatedAttribute(c,f,d,h,m,new G),g.normal.dot(r.direction)>0&&g.normal.multiplyScalar(-1));const v={a:f,b:d,c:h,normal:new G,materialIndex:0};Ri.getNormal(Gl,Wl,Xl,v.normal),g.face=v,g.barycoord=m}return g}class Qt extends $n{constructor(e=1,t=1,r=1,o=1,l=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:c};const f=this;o=Math.floor(o),l=Math.floor(l),c=Math.floor(c);const d=[],h=[],g=[],m=[];let v=0,x=0;M("z","y","x",-1,-1,r,t,e,c,l,0),M("z","y","x",1,-1,r,t,-e,c,l,1),M("x","z","y",1,1,e,r,t,o,c,2),M("x","z","y",1,-1,e,r,-t,o,c,3),M("x","y","z",1,-1,e,t,r,o,l,4),M("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(d),this.setAttribute("position",new Xt(h,3)),this.setAttribute("normal",new Xt(g,3)),this.setAttribute("uv",new Xt(m,2));function M(E,S,y,I,w,T,z,L,U,O,P){const C=T/U,B=z/O,J=T/2,q=z/2,W=L/2,se=U+1,H=O+1;let te=0,V=0;const ae=new G;for(let Q=0;Q<H;Q++){const F=Q*B-q;for(let ie=0;ie<se;ie++){const Ne=ie*C-J;ae[E]=Ne*I,ae[S]=F*w,ae[y]=W,h.push(ae.x,ae.y,ae.z),ae[E]=0,ae[S]=0,ae[y]=L>0?1:-1,g.push(ae.x,ae.y,ae.z),m.push(ie/U),m.push(1-Q/O),te+=1}}for(let Q=0;Q<O;Q++)for(let F=0;F<U;F++){const ie=v+F+se*Q,Ne=v+F+se*(Q+1),ee=v+(F+1)+se*(Q+1),pe=v+(F+1)+se*Q;d.push(ie,Ne,pe),d.push(Ne,ee,pe),V+=6}f.addGroup(x,V,P),x+=V,v+=te}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ro(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const o=s[t][r];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone():Array.isArray(o)?e[t][r]=o.slice():e[t][r]=o}}return e}function Gn(s){const e={};for(let t=0;t<s.length;t++){const r=Ro(s[t]);for(const o in r)e[o]=r[o]}return e}function U_(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Ip(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:kt.workingColorSpace}const N_={clone:Ro,merge:Gn};var F_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,O_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _r extends Ta{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=F_,this.fragmentShader=O_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ro(e.uniforms),this.uniformsGroups=U_(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const c=this.uniforms[o].value;c&&c.isTexture?t.uniforms[o]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[o]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[o]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[o]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[o]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[o]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[o]={type:"m4",value:c.toArray()}:t.uniforms[o]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class Up extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=fr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const qr=new G,Np=new be,Fp=new be;class Wn extends Up{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ho*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(va*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ho*2*Math.atan(Math.tan(va*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){qr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qr.x,qr.y).multiplyScalar(-e/qr.z),qr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(qr.x,qr.y).multiplyScalar(-e/qr.z)}getViewSize(e,t){return this.getViewBounds(e,Np,Fp),t.subVectors(Fp,Np)}setViewOffset(e,t,r,o,l,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(va*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const c=this.view;if(this.view!==null&&this.view.enabled){const d=c.fullWidth,h=c.fullHeight;l+=c.offsetX*o/d,t-=c.offsetY*r/h,o*=c.width/d,r*=c.height/h}const f=this.filmOffset;f!==0&&(l+=e*f/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const bo=-90,Po=1;class k_ extends bn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new Wn(bo,Po,e,t);o.layers=this.layers,this.add(o);const l=new Wn(bo,Po,e,t);l.layers=this.layers,this.add(l);const c=new Wn(bo,Po,e,t);c.layers=this.layers,this.add(c);const f=new Wn(bo,Po,e,t);f.layers=this.layers,this.add(f);const d=new Wn(bo,Po,e,t);d.layers=this.layers,this.add(d);const h=new Wn(bo,Po,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,c,f,d]=t;for(const h of t)this.remove(h);if(e===fr)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),f.up.set(0,1,0),f.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===Dl)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),f.up.set(0,-1,0),f.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,c,f,d,h,g]=this.children,m=e.getRenderTarget(),v=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const E=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,o),e.render(t,l),e.setRenderTarget(r,1,o),e.render(t,c),e.setRenderTarget(r,2,o),e.render(t,f),e.setRenderTarget(r,3,o),e.render(t,d),e.setRenderTarget(r,4,o),e.render(t,h),r.texture.generateMipmaps=E,e.setRenderTarget(r,5,o),e.render(t,g),e.setRenderTarget(m,v,x),e.xr.enabled=M,r.texture.needsPMREMUpdate=!0}}class Op extends Un{constructor(e,t,r,o,l,c,f,d,h,g){e=e!==void 0?e:[],t=t!==void 0?t:ro,super(e,t,r,o,l,c,f,d,h,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class z_ extends Es{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new Op(o,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Xi}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new Qt(5,5,5),l=new _r({name:"CubemapFromEquirect",uniforms:Ro(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Yn,blending:kr});l.uniforms.tEquirect.value=t;const c=new Pe(o,l),f=t.minFilter;return t.minFilter===Ss&&(t.minFilter=Xi),new k_(1,10,this).update(e,c),t.minFilter=f,c.geometry.dispose(),c.material.dispose(),this}clear(e,t,r,o){const l=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,r,o);e.setRenderTarget(l)}}class kp extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qi,this.environmentIntensity=1,this.environmentRotation=new qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Df=new G,B_=new G,H_=new yt;class Rs{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=Df.subVectors(r,t).cross(B_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(Df),o=this.normal.dot(r);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/o;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||H_.getNormalMatrix(e),o=this.coplanarPoint(Df).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const bs=new vf,$l=new G;class If{constructor(e=new Rs,t=new Rs,r=new Rs,o=new Rs,l=new Rs,c=new Rs){this.planes=[e,t,r,o,l,c]}set(e,t,r,o,l,c){const f=this.planes;return f[0].copy(e),f[1].copy(t),f[2].copy(r),f[3].copy(o),f[4].copy(l),f[5].copy(c),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=fr){const r=this.planes,o=e.elements,l=o[0],c=o[1],f=o[2],d=o[3],h=o[4],g=o[5],m=o[6],v=o[7],x=o[8],M=o[9],E=o[10],S=o[11],y=o[12],I=o[13],w=o[14],T=o[15];if(r[0].setComponents(d-l,v-h,S-x,T-y).normalize(),r[1].setComponents(d+l,v+h,S+x,T+y).normalize(),r[2].setComponents(d+c,v+g,S+M,T+I).normalize(),r[3].setComponents(d-c,v-g,S-M,T-I).normalize(),r[4].setComponents(d-f,v-m,S-E,T-w).normalize(),t===fr)r[5].setComponents(d+f,v+m,S+E,T+w).normalize();else if(t===Dl)r[5].setComponents(f,m,E,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(e){return bs.center.set(0,0,0),bs.radius=.7071067811865476,bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if($l.x=o.normal.x>0?e.max.x:e.min.x,$l.y=o.normal.y>0?e.max.y:e.min.y,$l.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint($l)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class gn extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Fn extends Un{constructor(e,t,r,o,l,c,f,d,h){super(e,t,r,o,l,c,f,d,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class zp extends Un{constructor(e,t,r,o,l,c,f,d,h,g=ao){if(g!==ao&&g!==lo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&g===ao&&(r=Ms),r===void 0&&g===lo&&(r=oo),super(null,o,l,c,f,d,g,r,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=f!==void 0?f:wi,this.minFilter=d!==void 0?d:wi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Yi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const r=this.getUtoTmapping(e);return this.getPoint(r,t)}getPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return t}getSpacedPoints(e=5){const t=[];for(let r=0;r<=e;r++)t.push(this.getPointAt(r/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let r,o=this.getPoint(0),l=0;t.push(0);for(let c=1;c<=e;c++)r=this.getPoint(c/e),l+=r.distanceTo(o),t.push(l),o=r;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const r=this.getLengths();let o=0;const l=r.length;let c;t?c=t:c=e*r[l-1];let f=0,d=l-1,h;for(;f<=d;)if(o=Math.floor(f+(d-f)/2),h=r[o]-c,h<0)f=o+1;else if(h>0)d=o-1;else{d=o;break}if(o=d,r[o]===c)return o/(l-1);const g=r[o],v=r[o+1]-g,x=(c-g)/v;return(o+x)/(l-1)}getTangent(e,t){let o=e-1e-4,l=e+1e-4;o<0&&(o=0),l>1&&(l=1);const c=this.getPoint(o),f=this.getPoint(l),d=t||(c.isVector2?new be:new G);return d.copy(f).sub(c).normalize(),d}getTangentAt(e,t){const r=this.getUtoTmapping(e);return this.getTangent(r,t)}computeFrenetFrames(e,t){const r=new G,o=[],l=[],c=[],f=new G,d=new Jt;for(let x=0;x<=e;x++){const M=x/e;o[x]=this.getTangentAt(M,new G)}l[0]=new G,c[0]=new G;let h=Number.MAX_VALUE;const g=Math.abs(o[0].x),m=Math.abs(o[0].y),v=Math.abs(o[0].z);g<=h&&(h=g,r.set(1,0,0)),m<=h&&(h=m,r.set(0,1,0)),v<=h&&r.set(0,0,1),f.crossVectors(o[0],r).normalize(),l[0].crossVectors(o[0],f),c[0].crossVectors(o[0],l[0]);for(let x=1;x<=e;x++){if(l[x]=l[x-1].clone(),c[x]=c[x-1].clone(),f.crossVectors(o[x-1],o[x]),f.length()>Number.EPSILON){f.normalize();const M=Math.acos(At(o[x-1].dot(o[x]),-1,1));l[x].applyMatrix4(d.makeRotationAxis(f,M))}c[x].crossVectors(o[x],l[x])}if(t===!0){let x=Math.acos(At(l[0].dot(l[e]),-1,1));x/=e,o[0].dot(f.crossVectors(l[0],l[e]))>0&&(x=-x);for(let M=1;M<=e;M++)l[M].applyMatrix4(d.makeRotationAxis(o[M],x*M)),c[M].crossVectors(o[M],l[M])}return{tangents:o,normals:l,binormals:c}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Uf extends Yi{constructor(e=0,t=0,r=1,o=1,l=0,c=Math.PI*2,f=!1,d=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=r,this.yRadius=o,this.aStartAngle=l,this.aEndAngle=c,this.aClockwise=f,this.aRotation=d}getPoint(e,t=new be){const r=t,o=Math.PI*2;let l=this.aEndAngle-this.aStartAngle;const c=Math.abs(l)<Number.EPSILON;for(;l<0;)l+=o;for(;l>o;)l-=o;l<Number.EPSILON&&(c?l=0:l=o),this.aClockwise===!0&&!c&&(l===o?l=-o:l=l-o);const f=this.aStartAngle+e*l;let d=this.aX+this.xRadius*Math.cos(f),h=this.aY+this.yRadius*Math.sin(f);if(this.aRotation!==0){const g=Math.cos(this.aRotation),m=Math.sin(this.aRotation),v=d-this.aX,x=h-this.aY;d=v*g-x*m+this.aX,h=v*m+x*g+this.aY}return r.set(d,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class V_ extends Uf{constructor(e,t,r,o,l,c){super(e,t,r,r,o,l,c),this.isArcCurve=!0,this.type="ArcCurve"}}function Nf(){let s=0,e=0,t=0,r=0;function o(l,c,f,d){s=l,e=f,t=-3*l+3*c-2*f-d,r=2*l-2*c+f+d}return{initCatmullRom:function(l,c,f,d,h){o(c,f,h*(f-l),h*(d-c))},initNonuniformCatmullRom:function(l,c,f,d,h,g,m){let v=(c-l)/h-(f-l)/(h+g)+(f-c)/g,x=(f-c)/g-(d-c)/(g+m)+(d-f)/m;v*=g,x*=g,o(c,f,v,x)},calc:function(l){const c=l*l,f=c*l;return s+e*l+t*c+r*f}}}const Zl=new G,Ff=new Nf,Of=new Nf,kf=new Nf;class zf extends Yi{constructor(e=[],t=!1,r="centripetal",o=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=r,this.tension=o}getPoint(e,t=new G){const r=t,o=this.points,l=o.length,c=(l-(this.closed?0:1))*e;let f=Math.floor(c),d=c-f;this.closed?f+=f>0?0:(Math.floor(Math.abs(f)/l)+1)*l:d===0&&f===l-1&&(f=l-2,d=1);let h,g;this.closed||f>0?h=o[(f-1)%l]:(Zl.subVectors(o[0],o[1]).add(o[0]),h=Zl);const m=o[f%l],v=o[(f+1)%l];if(this.closed||f+2<l?g=o[(f+2)%l]:(Zl.subVectors(o[l-1],o[l-2]).add(o[l-1]),g=Zl),this.curveType==="centripetal"||this.curveType==="chordal"){const x=this.curveType==="chordal"?.5:.25;let M=Math.pow(h.distanceToSquared(m),x),E=Math.pow(m.distanceToSquared(v),x),S=Math.pow(v.distanceToSquared(g),x);E<1e-4&&(E=1),M<1e-4&&(M=E),S<1e-4&&(S=E),Ff.initNonuniformCatmullRom(h.x,m.x,v.x,g.x,M,E,S),Of.initNonuniformCatmullRom(h.y,m.y,v.y,g.y,M,E,S),kf.initNonuniformCatmullRom(h.z,m.z,v.z,g.z,M,E,S)}else this.curveType==="catmullrom"&&(Ff.initCatmullRom(h.x,m.x,v.x,g.x,this.tension),Of.initCatmullRom(h.y,m.y,v.y,g.y,this.tension),kf.initCatmullRom(h.z,m.z,v.z,g.z,this.tension));return r.set(Ff.calc(d),Of.calc(d),kf.calc(d)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(o.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const o=this.points[t];e.points.push(o.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(new G().fromArray(o))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Bp(s,e,t,r,o){const l=(r-e)*.5,c=(o-t)*.5,f=s*s,d=s*f;return(2*t-2*r+l+c)*d+(-3*t+3*r-2*l-c)*f+l*s+t}function G_(s,e){const t=1-s;return t*t*e}function W_(s,e){return 2*(1-s)*s*e}function X_(s,e){return s*s*e}function Ca(s,e,t,r){return G_(s,e)+W_(s,t)+X_(s,r)}function q_(s,e){const t=1-s;return t*t*t*e}function j_(s,e){const t=1-s;return 3*t*t*s*e}function Y_(s,e){return 3*(1-s)*s*s*e}function $_(s,e){return s*s*s*e}function Ra(s,e,t,r,o){return q_(s,e)+j_(s,t)+Y_(s,r)+$_(s,o)}class Hp extends Yi{constructor(e=new be,t=new be,r=new be,o=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=r,this.v3=o}getPoint(e,t=new be){const r=t,o=this.v0,l=this.v1,c=this.v2,f=this.v3;return r.set(Ra(e,o.x,l.x,c.x,f.x),Ra(e,o.y,l.y,c.y,f.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Z_ extends Yi{constructor(e=new G,t=new G,r=new G,o=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=r,this.v3=o}getPoint(e,t=new G){const r=t,o=this.v0,l=this.v1,c=this.v2,f=this.v3;return r.set(Ra(e,o.x,l.x,c.x,f.x),Ra(e,o.y,l.y,c.y,f.y),Ra(e,o.z,l.z,c.z,f.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Vp extends Yi{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class K_ extends Yi{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new G){const r=t;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Gp extends Yi{constructor(e=new be,t=new be,r=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new be){const r=t,o=this.v0,l=this.v1,c=this.v2;return r.set(Ca(e,o.x,l.x,c.x),Ca(e,o.y,l.y,c.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Wp extends Yi{constructor(e=new G,t=new G,r=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=r}getPoint(e,t=new G){const r=t,o=this.v0,l=this.v1,c=this.v2;return r.set(Ca(e,o.x,l.x,c.x),Ca(e,o.y,l.y,c.y),Ca(e,o.z,l.z,c.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xp extends Yi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){const r=t,o=this.points,l=(o.length-1)*e,c=Math.floor(l),f=l-c,d=o[c===0?c:c-1],h=o[c],g=o[c>o.length-2?o.length-1:c+1],m=o[c>o.length-3?o.length-1:c+2];return r.set(Bp(f,d.x,h.x,g.x,m.x),Bp(f,d.y,h.y,g.y,m.y)),r}copy(e){super.copy(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,r=this.points.length;t<r;t++){const o=this.points[t];e.points.push(o.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,r=e.points.length;t<r;t++){const o=e.points[t];this.points.push(new be().fromArray(o))}return this}}var Kl=Object.freeze({__proto__:null,ArcCurve:V_,CatmullRomCurve3:zf,CubicBezierCurve:Hp,CubicBezierCurve3:Z_,EllipseCurve:Uf,LineCurve:Vp,LineCurve3:K_,QuadraticBezierCurve:Gp,QuadraticBezierCurve3:Wp,SplineCurve:Xp});class J_ extends Yi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const r=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Kl[r](t,e))}return this}getPoint(e,t){const r=e*this.getLength(),o=this.getCurveLengths();let l=0;for(;l<o.length;){if(o[l]>=r){const c=o[l]-r,f=this.curves[l],d=f.getLength(),h=d===0?0:1-c/d;return f.getPointAt(h,t)}l++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let r=0,o=this.curves.length;r<o;r++)t+=this.curves[r].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let r=0;r<=e;r++)t.push(this.getPoint(r/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let r;for(let o=0,l=this.curves;o<l.length;o++){const c=l[o],f=c.isEllipseCurve?e*2:c.isLineCurve||c.isLineCurve3?1:c.isSplineCurve?e*c.points.length:e,d=c.getPoints(f);for(let h=0;h<d.length;h++){const g=d[h];r&&r.equals(g)||(t.push(g),r=g)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){const o=e.curves[t];this.curves.push(o.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,r=this.curves.length;t<r;t++){const o=this.curves[t];e.curves.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,r=e.curves.length;t<r;t++){const o=e.curves[t];this.curves.push(new Kl[o.type]().fromJSON(o))}return this}}class Bf extends J_{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,r=e.length;t<r;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const r=new Vp(this.currentPoint.clone(),new be(e,t));return this.curves.push(r),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,r,o){const l=new Gp(this.currentPoint.clone(),new be(e,t),new be(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}bezierCurveTo(e,t,r,o,l,c){const f=new Hp(this.currentPoint.clone(),new be(e,t),new be(r,o),new be(l,c));return this.curves.push(f),this.currentPoint.set(l,c),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),r=new Xp(t);return this.curves.push(r),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,r,o,l,c){const f=this.currentPoint.x,d=this.currentPoint.y;return this.absarc(e+f,t+d,r,o,l,c),this}absarc(e,t,r,o,l,c){return this.absellipse(e,t,r,r,o,l,c),this}ellipse(e,t,r,o,l,c,f,d){const h=this.currentPoint.x,g=this.currentPoint.y;return this.absellipse(e+h,t+g,r,o,l,c,f,d),this}absellipse(e,t,r,o,l,c,f,d){const h=new Uf(e,t,r,o,l,c,f,d);if(this.curves.length>0){const m=h.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(h);const g=h.getPoint(1);return this.currentPoint.copy(g),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Jl extends $n{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,r=0,o=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:r,phiLength:o},t=Math.floor(t),o=At(o,0,Math.PI*2);const l=[],c=[],f=[],d=[],h=[],g=1/t,m=new G,v=new be,x=new G,M=new G,E=new G;let S=0,y=0;for(let I=0;I<=e.length-1;I++)switch(I){case 0:S=e[I+1].x-e[I].x,y=e[I+1].y-e[I].y,x.x=y*1,x.y=-S,x.z=y*0,E.copy(x),x.normalize(),d.push(x.x,x.y,x.z);break;case e.length-1:d.push(E.x,E.y,E.z);break;default:S=e[I+1].x-e[I].x,y=e[I+1].y-e[I].y,x.x=y*1,x.y=-S,x.z=y*0,M.copy(x),x.x+=E.x,x.y+=E.y,x.z+=E.z,x.normalize(),d.push(x.x,x.y,x.z),E.copy(M)}for(let I=0;I<=t;I++){const w=r+I*g*o,T=Math.sin(w),z=Math.cos(w);for(let L=0;L<=e.length-1;L++){m.x=e[L].x*T,m.y=e[L].y,m.z=e[L].x*z,c.push(m.x,m.y,m.z),v.x=I/t,v.y=L/(e.length-1),f.push(v.x,v.y);const U=d[3*L+0]*T,O=d[3*L+1],P=d[3*L+0]*z;h.push(U,O,P)}}for(let I=0;I<t;I++)for(let w=0;w<e.length-1;w++){const T=w+I*e.length,z=T,L=T+e.length,U=T+e.length+1,O=T+1;l.push(z,L,O),l.push(U,O,L)}this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("uv",new Xt(f,2)),this.setAttribute("normal",new Xt(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jl(e.points,e.segments,e.phiStart,e.phiLength)}}class Hf extends Jl{constructor(e=1,t=1,r=4,o=8){const l=new Bf;l.absarc(0,-t/2,e,Math.PI*1.5,0),l.absarc(0,t/2,e,0,Math.PI*.5),super(l.getPoints(r),o),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:r,radialSegments:o}}static fromJSON(e){return new Hf(e.radius,e.length,e.capSegments,e.radialSegments)}}class ba extends $n{constructor(e=1,t=32,r=0,o=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:r,thetaLength:o},t=Math.max(3,t);const l=[],c=[],f=[],d=[],h=new G,g=new be;c.push(0,0,0),f.push(0,0,1),d.push(.5,.5);for(let m=0,v=3;m<=t;m++,v+=3){const x=r+m/t*o;h.x=e*Math.cos(x),h.y=e*Math.sin(x),c.push(h.x,h.y,h.z),f.push(0,0,1),g.x=(c[v]/e+1)/2,g.y=(c[v+1]/e+1)/2,d.push(g.x,g.y)}for(let m=1;m<=t;m++)l.push(m,m+1,0);this.setIndex(l),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ba(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class St extends $n{constructor(e=1,t=1,r=1,o=32,l=1,c=!1,f=0,d=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:o,heightSegments:l,openEnded:c,thetaStart:f,thetaLength:d};const h=this;o=Math.floor(o),l=Math.floor(l);const g=[],m=[],v=[],x=[];let M=0;const E=[],S=r/2;let y=0;I(),c===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(g),this.setAttribute("position",new Xt(m,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(x,2));function I(){const T=new G,z=new G;let L=0;const U=(t-e)/r;for(let O=0;O<=l;O++){const P=[],C=O/l,B=C*(t-e)+e;for(let J=0;J<=o;J++){const q=J/o,W=q*d+f,se=Math.sin(W),H=Math.cos(W);z.x=B*se,z.y=-C*r+S,z.z=B*H,m.push(z.x,z.y,z.z),T.set(se,U,H).normalize(),v.push(T.x,T.y,T.z),x.push(q,1-C),P.push(M++)}E.push(P)}for(let O=0;O<o;O++)for(let P=0;P<l;P++){const C=E[P][O],B=E[P+1][O],J=E[P+1][O+1],q=E[P][O+1];(e>0||P!==0)&&(g.push(C,B,q),L+=3),(t>0||P!==l-1)&&(g.push(B,J,q),L+=3)}h.addGroup(y,L,0),y+=L}function w(T){const z=M,L=new be,U=new G;let O=0;const P=T===!0?e:t,C=T===!0?1:-1;for(let J=1;J<=o;J++)m.push(0,S*C,0),v.push(0,C,0),x.push(.5,.5),M++;const B=M;for(let J=0;J<=o;J++){const W=J/o*d+f,se=Math.cos(W),H=Math.sin(W);U.x=P*H,U.y=S*C,U.z=P*se,m.push(U.x,U.y,U.z),v.push(0,C,0),L.x=se*.5+.5,L.y=H*.5*C+.5,x.push(L.x,L.y),M++}for(let J=0;J<o;J++){const q=z+J,W=B+J;T===!0?g.push(W,W+1,q):g.push(W+1,W,q),O+=3}h.addGroup(y,O,T===!0?1:2),y+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new St(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Vf extends St{constructor(e=1,t=1,r=32,o=1,l=!1,c=0,f=Math.PI*2){super(0,e,t,r,o,l,c,f),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:r,heightSegments:o,openEnded:l,thetaStart:c,thetaLength:f}}static fromJSON(e){return new Vf(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ql extends Bf{constructor(e){super(e),this.uuid=ws(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let r=0,o=this.holes.length;r<o;r++)t[r]=this.holes[r].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){const o=e.holes[t];this.holes.push(o.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,r=this.holes.length;t<r;t++){const o=this.holes[t];e.holes.push(o.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,r=e.holes.length;t<r;t++){const o=e.holes[t];this.holes.push(new Bf().fromJSON(o))}return this}}const Q_={triangulate:function(s,e,t=2){const r=e&&e.length,o=r?e[0]*t:s.length;let l=qp(s,0,o,t,!0);const c=[];if(!l||l.next===l.prev)return c;let f,d,h,g,m,v,x;if(r&&(l=rx(s,e,l,t)),s.length>80*t){f=h=s[0],d=g=s[1];for(let M=t;M<o;M+=t)m=s[M],v=s[M+1],m<f&&(f=m),v<d&&(d=v),m>h&&(h=m),v>g&&(g=v);x=Math.max(h-f,g-d),x=x!==0?32767/x:0}return Pa(l,c,t,f,d,x,0),c}};function qp(s,e,t,r,o){let l,c;if(o===mx(s,e,t,r)>0)for(l=e;l<t;l+=r)c=$p(l,s[l],s[l+1],c);else for(l=t-r;l>=e;l-=r)c=$p(l,s[l],s[l+1],c);return c&&ec(c,c.next)&&(Da(c),c=c.next),c}function Ps(s,e){if(!s)return s;e||(e=s);let t=s,r;do if(r=!1,!t.steiner&&(ec(t,t.next)||sn(t.prev,t,t.next)===0)){if(Da(t),t=e=t.prev,t===t.next)break;r=!0}else t=t.next;while(r||t!==e);return e}function Pa(s,e,t,r,o,l,c){if(!s)return;!c&&l&&cx(s,r,o,l);let f=s,d,h;for(;s.prev!==s.next;){if(d=s.prev,h=s.next,l?tx(s,r,o,l):ex(s)){e.push(d.i/t|0),e.push(s.i/t|0),e.push(h.i/t|0),Da(s),s=h.next,f=h.next;continue}if(s=h,s===f){c?c===1?(s=nx(Ps(s),e,t),Pa(s,e,t,r,o,l,2)):c===2&&ix(s,e,t,r,o,l):Pa(Ps(s),e,t,r,o,l,1);break}}}function ex(s){const e=s.prev,t=s,r=s.next;if(sn(e,t,r)>=0)return!1;const o=e.x,l=t.x,c=r.x,f=e.y,d=t.y,h=r.y,g=o<l?o<c?o:c:l<c?l:c,m=f<d?f<h?f:h:d<h?d:h,v=o>l?o>c?o:c:l>c?l:c,x=f>d?f>h?f:h:d>h?d:h;let M=r.next;for(;M!==e;){if(M.x>=g&&M.x<=v&&M.y>=m&&M.y<=x&&Lo(o,f,l,d,c,h,M.x,M.y)&&sn(M.prev,M,M.next)>=0)return!1;M=M.next}return!0}function tx(s,e,t,r){const o=s.prev,l=s,c=s.next;if(sn(o,l,c)>=0)return!1;const f=o.x,d=l.x,h=c.x,g=o.y,m=l.y,v=c.y,x=f<d?f<h?f:h:d<h?d:h,M=g<m?g<v?g:v:m<v?m:v,E=f>d?f>h?f:h:d>h?d:h,S=g>m?g>v?g:v:m>v?m:v,y=Gf(x,M,e,t,r),I=Gf(E,S,e,t,r);let w=s.prevZ,T=s.nextZ;for(;w&&w.z>=y&&T&&T.z<=I;){if(w.x>=x&&w.x<=E&&w.y>=M&&w.y<=S&&w!==o&&w!==c&&Lo(f,g,d,m,h,v,w.x,w.y)&&sn(w.prev,w,w.next)>=0||(w=w.prevZ,T.x>=x&&T.x<=E&&T.y>=M&&T.y<=S&&T!==o&&T!==c&&Lo(f,g,d,m,h,v,T.x,T.y)&&sn(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;w&&w.z>=y;){if(w.x>=x&&w.x<=E&&w.y>=M&&w.y<=S&&w!==o&&w!==c&&Lo(f,g,d,m,h,v,w.x,w.y)&&sn(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;T&&T.z<=I;){if(T.x>=x&&T.x<=E&&T.y>=M&&T.y<=S&&T!==o&&T!==c&&Lo(f,g,d,m,h,v,T.x,T.y)&&sn(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function nx(s,e,t){let r=s;do{const o=r.prev,l=r.next.next;!ec(o,l)&&jp(o,r,r.next,l)&&La(o,l)&&La(l,o)&&(e.push(o.i/t|0),e.push(r.i/t|0),e.push(l.i/t|0),Da(r),Da(r.next),r=s=l),r=r.next}while(r!==s);return Ps(r)}function ix(s,e,t,r,o,l){let c=s;do{let f=c.next.next;for(;f!==c.prev;){if(c.i!==f.i&&dx(c,f)){let d=Yp(c,f);c=Ps(c,c.next),d=Ps(d,d.next),Pa(c,e,t,r,o,l,0),Pa(d,e,t,r,o,l,0);return}f=f.next}c=c.next}while(c!==s)}function rx(s,e,t,r){const o=[];let l,c,f,d,h;for(l=0,c=e.length;l<c;l++)f=e[l]*r,d=l<c-1?e[l+1]*r:s.length,h=qp(s,f,d,r,!1),h===h.next&&(h.steiner=!0),o.push(fx(h));for(o.sort(sx),l=0;l<o.length;l++)t=ox(o[l],t);return t}function sx(s,e){return s.x-e.x}function ox(s,e){const t=ax(s,e);if(!t)return e;const r=Yp(t,s);return Ps(r,r.next),Ps(t,t.next)}function ax(s,e){let t=e,r=-1/0,o;const l=s.x,c=s.y;do{if(c<=t.y&&c>=t.next.y&&t.next.y!==t.y){const v=t.x+(c-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(v<=l&&v>r&&(r=v,o=t.x<t.next.x?t:t.next,v===l))return o}t=t.next}while(t!==e);if(!o)return null;const f=o,d=o.x,h=o.y;let g=1/0,m;t=o;do l>=t.x&&t.x>=d&&l!==t.x&&Lo(c<h?l:r,c,d,h,c<h?r:l,c,t.x,t.y)&&(m=Math.abs(c-t.y)/(l-t.x),La(t,s)&&(m<g||m===g&&(t.x>o.x||t.x===o.x&&lx(o,t)))&&(o=t,g=m)),t=t.next;while(t!==f);return o}function lx(s,e){return sn(s.prev,s,e.prev)<0&&sn(e.next,s,s.next)<0}function cx(s,e,t,r){let o=s;do o.z===0&&(o.z=Gf(o.x,o.y,e,t,r)),o.prevZ=o.prev,o.nextZ=o.next,o=o.next;while(o!==s);o.prevZ.nextZ=null,o.prevZ=null,ux(o)}function ux(s){let e,t,r,o,l,c,f,d,h=1;do{for(t=s,s=null,l=null,c=0;t;){for(c++,r=t,f=0,e=0;e<h&&(f++,r=r.nextZ,!!r);e++);for(d=h;f>0||d>0&&r;)f!==0&&(d===0||!r||t.z<=r.z)?(o=t,t=t.nextZ,f--):(o=r,r=r.nextZ,d--),l?l.nextZ=o:s=o,o.prevZ=l,l=o;t=r}l.nextZ=null,h*=2}while(c>1);return s}function Gf(s,e,t,r,o){return s=(s-t)*o|0,e=(e-r)*o|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function fx(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Lo(s,e,t,r,o,l,c,f){return(o-c)*(e-f)>=(s-c)*(l-f)&&(s-c)*(r-f)>=(t-c)*(e-f)&&(t-c)*(l-f)>=(o-c)*(r-f)}function dx(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!hx(s,e)&&(La(s,e)&&La(e,s)&&px(s,e)&&(sn(s.prev,s,e.prev)||sn(s,e.prev,e))||ec(s,e)&&sn(s.prev,s,s.next)>0&&sn(e.prev,e,e.next)>0)}function sn(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function ec(s,e){return s.x===e.x&&s.y===e.y}function jp(s,e,t,r){const o=nc(sn(s,e,t)),l=nc(sn(s,e,r)),c=nc(sn(t,r,s)),f=nc(sn(t,r,e));return!!(o!==l&&c!==f||o===0&&tc(s,t,e)||l===0&&tc(s,r,e)||c===0&&tc(t,s,r)||f===0&&tc(t,e,r))}function tc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function nc(s){return s>0?1:s<0?-1:0}function hx(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&jp(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function La(s,e){return sn(s.prev,s,s.next)<0?sn(s,e,s.next)>=0&&sn(s,s.prev,e)>=0:sn(s,e,s.prev)<0||sn(s,s.next,e)<0}function px(s,e){let t=s,r=!1;const o=(s.x+e.x)/2,l=(s.y+e.y)/2;do t.y>l!=t.next.y>l&&t.next.y!==t.y&&o<(t.next.x-t.x)*(l-t.y)/(t.next.y-t.y)+t.x&&(r=!r),t=t.next;while(t!==s);return r}function Yp(s,e){const t=new Wf(s.i,s.x,s.y),r=new Wf(e.i,e.x,e.y),o=s.next,l=e.prev;return s.next=e,e.prev=s,t.next=o,o.prev=t,r.next=t,t.prev=r,l.next=r,r.prev=l,r}function $p(s,e,t,r){const o=new Wf(s,e,t);return r?(o.next=r.next,o.prev=r,r.next.prev=o,r.next=o):(o.prev=o,o.next=o),o}function Da(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Wf(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function mx(s,e,t,r){let o=0;for(let l=e,c=t-r;l<t;l+=r)o+=(s[c]-s[l])*(s[l+1]+s[c+1]),c=l;return o}class Ia{static area(e){const t=e.length;let r=0;for(let o=t-1,l=0;l<t;o=l++)r+=e[o].x*e[l].y-e[l].x*e[o].y;return r*.5}static isClockWise(e){return Ia.area(e)<0}static triangulateShape(e,t){const r=[],o=[],l=[];Zp(e),Kp(r,e);let c=e.length;t.forEach(Zp);for(let d=0;d<t.length;d++)o.push(c),c+=t[d].length,Kp(r,t[d]);const f=Q_.triangulate(r,o);for(let d=0;d<f.length;d+=3)l.push(f.slice(d,d+3));return l}}function Zp(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Kp(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class Do extends $n{constructor(e=new Ql([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const r=this,o=[],l=[];for(let f=0,d=e.length;f<d;f++){const h=e[f];c(h)}this.setAttribute("position",new Xt(o,3)),this.setAttribute("uv",new Xt(l,2)),this.computeVertexNormals();function c(f){const d=[],h=t.curveSegments!==void 0?t.curveSegments:12,g=t.steps!==void 0?t.steps:1,m=t.depth!==void 0?t.depth:1;let v=t.bevelEnabled!==void 0?t.bevelEnabled:!0,x=t.bevelThickness!==void 0?t.bevelThickness:.2,M=t.bevelSize!==void 0?t.bevelSize:x-.1,E=t.bevelOffset!==void 0?t.bevelOffset:0,S=t.bevelSegments!==void 0?t.bevelSegments:3;const y=t.extrudePath,I=t.UVGenerator!==void 0?t.UVGenerator:gx;let w,T=!1,z,L,U,O;y&&(w=y.getSpacedPoints(g),T=!0,v=!1,z=y.computeFrenetFrames(g,!1),L=new G,U=new G,O=new G),v||(S=0,x=0,M=0,E=0);const P=f.extractPoints(h);let C=P.shape;const B=P.holes;if(!Ia.isClockWise(C)){C=C.reverse();for(let me=0,Me=B.length;me<Me;me++){const N=B[me];Ia.isClockWise(N)&&(B[me]=N.reverse())}}const q=Ia.triangulateShape(C,B),W=C;for(let me=0,Me=B.length;me<Me;me++){const N=B[me];C=C.concat(N)}function se(me,Me,N){return Me||console.error("THREE.ExtrudeGeometry: vec does not exist"),me.clone().addScaledVector(Me,N)}const H=C.length,te=q.length;function V(me,Me,N){let We,Se,ve;const oe=me.x-Me.x,$e=me.y-Me.y,Ue=N.x-me.x,D=N.y-me.y,R=oe*oe+$e*$e,K=oe*D-$e*Ue;if(Math.abs(K)>Number.EPSILON){const fe=Math.sqrt(R),xe=Math.sqrt(Ue*Ue+D*D),de=Me.x-$e/fe,Ke=Me.y+oe/fe,ke=N.x-D/xe,He=N.y+Ue/xe,qe=((ke-de)*D-(He-Ke)*Ue)/(oe*D-$e*Ue);We=de+oe*qe-me.x,Se=Ke+$e*qe-me.y;const Te=We*We+Se*Se;if(Te<=2)return new be(We,Se);ve=Math.sqrt(Te/2)}else{let fe=!1;oe>Number.EPSILON?Ue>Number.EPSILON&&(fe=!0):oe<-Number.EPSILON?Ue<-Number.EPSILON&&(fe=!0):Math.sign($e)===Math.sign(D)&&(fe=!0),fe?(We=-$e,Se=oe,ve=Math.sqrt(R)):(We=oe,Se=$e,ve=Math.sqrt(R/2))}return new be(We/ve,Se/ve)}const ae=[];for(let me=0,Me=W.length,N=Me-1,We=me+1;me<Me;me++,N++,We++)N===Me&&(N=0),We===Me&&(We=0),ae[me]=V(W[me],W[N],W[We]);const Q=[];let F,ie=ae.concat();for(let me=0,Me=B.length;me<Me;me++){const N=B[me];F=[];for(let We=0,Se=N.length,ve=Se-1,oe=We+1;We<Se;We++,ve++,oe++)ve===Se&&(ve=0),oe===Se&&(oe=0),F[We]=V(N[We],N[ve],N[oe]);Q.push(F),ie=ie.concat(F)}for(let me=0;me<S;me++){const Me=me/S,N=x*Math.cos(Me*Math.PI/2),We=M*Math.sin(Me*Math.PI/2)+E;for(let Se=0,ve=W.length;Se<ve;Se++){const oe=se(W[Se],ae[Se],We);_e(oe.x,oe.y,-N)}for(let Se=0,ve=B.length;Se<ve;Se++){const oe=B[Se];F=Q[Se];for(let $e=0,Ue=oe.length;$e<Ue;$e++){const D=se(oe[$e],F[$e],We);_e(D.x,D.y,-N)}}}const Ne=M+E;for(let me=0;me<H;me++){const Me=v?se(C[me],ie[me],Ne):C[me];T?(U.copy(z.normals[0]).multiplyScalar(Me.x),L.copy(z.binormals[0]).multiplyScalar(Me.y),O.copy(w[0]).add(U).add(L),_e(O.x,O.y,O.z)):_e(Me.x,Me.y,0)}for(let me=1;me<=g;me++)for(let Me=0;Me<H;Me++){const N=v?se(C[Me],ie[Me],Ne):C[Me];T?(U.copy(z.normals[me]).multiplyScalar(N.x),L.copy(z.binormals[me]).multiplyScalar(N.y),O.copy(w[me]).add(U).add(L),_e(O.x,O.y,O.z)):_e(N.x,N.y,m/g*me)}for(let me=S-1;me>=0;me--){const Me=me/S,N=x*Math.cos(Me*Math.PI/2),We=M*Math.sin(Me*Math.PI/2)+E;for(let Se=0,ve=W.length;Se<ve;Se++){const oe=se(W[Se],ae[Se],We);_e(oe.x,oe.y,m+N)}for(let Se=0,ve=B.length;Se<ve;Se++){const oe=B[Se];F=Q[Se];for(let $e=0,Ue=oe.length;$e<Ue;$e++){const D=se(oe[$e],F[$e],We);T?_e(D.x,D.y+w[g-1].y,w[g-1].x+N):_e(D.x,D.y,m+N)}}}ee(),pe();function ee(){const me=o.length/3;if(v){let Me=0,N=H*Me;for(let We=0;We<te;We++){const Se=q[We];Le(Se[2]+N,Se[1]+N,Se[0]+N)}Me=g+S*2,N=H*Me;for(let We=0;We<te;We++){const Se=q[We];Le(Se[0]+N,Se[1]+N,Se[2]+N)}}else{for(let Me=0;Me<te;Me++){const N=q[Me];Le(N[2],N[1],N[0])}for(let Me=0;Me<te;Me++){const N=q[Me];Le(N[0]+H*g,N[1]+H*g,N[2]+H*g)}}r.addGroup(me,o.length/3-me,0)}function pe(){const me=o.length/3;let Me=0;Ee(W,Me),Me+=W.length;for(let N=0,We=B.length;N<We;N++){const Se=B[N];Ee(Se,Me),Me+=Se.length}r.addGroup(me,o.length/3-me,1)}function Ee(me,Me){let N=me.length;for(;--N>=0;){const We=N;let Se=N-1;Se<0&&(Se=me.length-1);for(let ve=0,oe=g+S*2;ve<oe;ve++){const $e=H*ve,Ue=H*(ve+1),D=Me+We+$e,R=Me+Se+$e,K=Me+Se+Ue,fe=Me+We+Ue;Be(D,R,K,fe)}}}function _e(me,Me,N){d.push(me),d.push(Me),d.push(N)}function Le(me,Me,N){Ce(me),Ce(Me),Ce(N);const We=o.length/3,Se=I.generateTopUV(r,o,We-3,We-2,We-1);ft(Se[0]),ft(Se[1]),ft(Se[2])}function Be(me,Me,N,We){Ce(me),Ce(Me),Ce(We),Ce(Me),Ce(N),Ce(We);const Se=o.length/3,ve=I.generateSideWallUV(r,o,Se-6,Se-3,Se-2,Se-1);ft(ve[0]),ft(ve[1]),ft(ve[3]),ft(ve[1]),ft(ve[2]),ft(ve[3])}function Ce(me){o.push(d[me*3+0]),o.push(d[me*3+1]),o.push(d[me*3+2])}function ft(me){l.push(me.x),l.push(me.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,r=this.parameters.options;return vx(t,r,e)}static fromJSON(e,t){const r=[];for(let l=0,c=e.shapes.length;l<c;l++){const f=t[e.shapes[l]];r.push(f)}const o=e.options.extrudePath;return o!==void 0&&(e.options.extrudePath=new Kl[o.type]().fromJSON(o)),new Do(r,e.options)}}const gx={generateTopUV:function(s,e,t,r,o){const l=e[t*3],c=e[t*3+1],f=e[r*3],d=e[r*3+1],h=e[o*3],g=e[o*3+1];return[new be(l,c),new be(f,d),new be(h,g)]},generateSideWallUV:function(s,e,t,r,o,l){const c=e[t*3],f=e[t*3+1],d=e[t*3+2],h=e[r*3],g=e[r*3+1],m=e[r*3+2],v=e[o*3],x=e[o*3+1],M=e[o*3+2],E=e[l*3],S=e[l*3+1],y=e[l*3+2];return Math.abs(f-g)<Math.abs(c-h)?[new be(c,1-d),new be(h,1-m),new be(v,1-M),new be(E,1-y)]:[new be(f,1-d),new be(g,1-m),new be(x,1-M),new be(S,1-y)]}};function vx(s,e,t){if(t.shapes=[],Array.isArray(s))for(let r=0,o=s.length;r<o;r++){const l=s[r];t.shapes.push(l.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Zn extends $n{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,c=t/2,f=Math.floor(r),d=Math.floor(o),h=f+1,g=d+1,m=e/f,v=t/d,x=[],M=[],E=[],S=[];for(let y=0;y<g;y++){const I=y*v-c;for(let w=0;w<h;w++){const T=w*m-l;M.push(T,-I,0),E.push(0,0,1),S.push(w/f),S.push(1-y/d)}}for(let y=0;y<d;y++)for(let I=0;I<f;I++){const w=I+h*y,T=I+h*(y+1),z=I+1+h*(y+1),L=I+1+h*y;x.push(w,T,L),x.push(T,z,L)}this.setIndex(x),this.setAttribute("position",new Xt(M,3)),this.setAttribute("normal",new Xt(E,3)),this.setAttribute("uv",new Xt(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Xf extends $n{constructor(e=1,t=32,r=16,o=0,l=Math.PI*2,c=0,f=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:o,phiLength:l,thetaStart:c,thetaLength:f},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const d=Math.min(c+f,Math.PI);let h=0;const g=[],m=new G,v=new G,x=[],M=[],E=[],S=[];for(let y=0;y<=r;y++){const I=[],w=y/r;let T=0;y===0&&c===0?T=.5/t:y===r&&d===Math.PI&&(T=-.5/t);for(let z=0;z<=t;z++){const L=z/t;m.x=-e*Math.cos(o+L*l)*Math.sin(c+w*f),m.y=e*Math.cos(c+w*f),m.z=e*Math.sin(o+L*l)*Math.sin(c+w*f),M.push(m.x,m.y,m.z),v.copy(m).normalize(),E.push(v.x,v.y,v.z),S.push(L+T,1-w),I.push(h++)}g.push(I)}for(let y=0;y<r;y++)for(let I=0;I<t;I++){const w=g[y][I+1],T=g[y][I],z=g[y+1][I],L=g[y+1][I+1];(y!==0||c>0)&&x.push(w,T,L),(y!==r-1||d<Math.PI)&&x.push(T,z,L)}this.setIndex(x),this.setAttribute("position",new Xt(M,3)),this.setAttribute("normal",new Xt(E,3)),this.setAttribute("uv",new Xt(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xf(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ic extends $n{constructor(e=1,t=.4,r=12,o=48,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:r,tubularSegments:o,arc:l},r=Math.floor(r),o=Math.floor(o);const c=[],f=[],d=[],h=[],g=new G,m=new G,v=new G;for(let x=0;x<=r;x++)for(let M=0;M<=o;M++){const E=M/o*l,S=x/r*Math.PI*2;m.x=(e+t*Math.cos(S))*Math.cos(E),m.y=(e+t*Math.cos(S))*Math.sin(E),m.z=t*Math.sin(S),f.push(m.x,m.y,m.z),g.x=e*Math.cos(E),g.y=e*Math.sin(E),v.subVectors(m,g).normalize(),d.push(v.x,v.y,v.z),h.push(M/o),h.push(x/r)}for(let x=1;x<=r;x++)for(let M=1;M<=o;M++){const E=(o+1)*x+M-1,S=(o+1)*(x-1)+M-1,y=(o+1)*(x-1)+M,I=(o+1)*x+M;c.push(E,S,I),c.push(S,y,I)}this.setIndex(c),this.setAttribute("position",new Xt(f,3)),this.setAttribute("normal",new Xt(d,3)),this.setAttribute("uv",new Xt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ic(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class rc extends $n{constructor(e=new Wp(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),t=64,r=1,o=8,l=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:r,radialSegments:o,closed:l};const c=e.computeFrenetFrames(t,l);this.tangents=c.tangents,this.normals=c.normals,this.binormals=c.binormals;const f=new G,d=new G,h=new be;let g=new G;const m=[],v=[],x=[],M=[];E(),this.setIndex(M),this.setAttribute("position",new Xt(m,3)),this.setAttribute("normal",new Xt(v,3)),this.setAttribute("uv",new Xt(x,2));function E(){for(let w=0;w<t;w++)S(w);S(l===!1?t:0),I(),y()}function S(w){g=e.getPointAt(w/t,g);const T=c.normals[w],z=c.binormals[w];for(let L=0;L<=o;L++){const U=L/o*Math.PI*2,O=Math.sin(U),P=-Math.cos(U);d.x=P*T.x+O*z.x,d.y=P*T.y+O*z.y,d.z=P*T.z+O*z.z,d.normalize(),v.push(d.x,d.y,d.z),f.x=g.x+r*d.x,f.y=g.y+r*d.y,f.z=g.z+r*d.z,m.push(f.x,f.y,f.z)}}function y(){for(let w=1;w<=t;w++)for(let T=1;T<=o;T++){const z=(o+1)*(w-1)+(T-1),L=(o+1)*w+(T-1),U=(o+1)*w+T,O=(o+1)*(w-1)+T;M.push(z,L,O),M.push(L,U,O)}}function I(){for(let w=0;w<=t;w++)for(let T=0;T<=o;T++)h.x=w/t,h.y=T/o,x.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new rc(new Kl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class _t extends Ta{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sp,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class _x extends Ta{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bv,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class xx extends Ta{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Jp={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class yx{constructor(e,t,r){const o=this;let l=!1,c=0,f=0,d;const h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=r,this.itemStart=function(g){f++,l===!1&&o.onStart!==void 0&&o.onStart(g,c,f),l=!0},this.itemEnd=function(g){c++,o.onProgress!==void 0&&o.onProgress(g,c,f),c===f&&(l=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(g){o.onError!==void 0&&o.onError(g)},this.resolveURL=function(g){return d?d(g):g},this.setURLModifier=function(g){return d=g,this},this.addHandler=function(g,m){return h.push(g,m),this},this.removeHandler=function(g){const m=h.indexOf(g);return m!==-1&&h.splice(m,2),this},this.getHandler=function(g){for(let m=0,v=h.length;m<v;m+=2){const x=h[m],M=h[m+1];if(x.global&&(x.lastIndex=0),x.test(g))return M}return null}}}const Sx=new yx;class qf{constructor(e){this.manager=e!==void 0?e:Sx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const r=this;return new Promise(function(o,l){r.load(e,o,t,l)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}qf.DEFAULT_MATERIAL_NAME="__DEFAULT";class Mx extends qf{constructor(e){super(e)}load(e,t,r,o){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const l=this,c=Jp.get(e);if(c!==void 0)return l.manager.itemStart(e),setTimeout(function(){t&&t(c),l.manager.itemEnd(e)},0),c;const f=xa("img");function d(){g(),Jp.add(e,this),t&&t(this),l.manager.itemEnd(e)}function h(m){g(),o&&o(m),l.manager.itemError(e),l.manager.itemEnd(e)}function g(){f.removeEventListener("load",d,!1),f.removeEventListener("error",h,!1)}return f.addEventListener("load",d,!1),f.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(f.crossOrigin=this.crossOrigin),l.manager.itemStart(e),f.src=e,f}}class Qp extends qf{constructor(e){super(e)}load(e,t,r,o){const l=new Un,c=new Mx(this.manager);return c.setCrossOrigin(this.crossOrigin),c.setPath(this.path),c.load(e,function(f){l.image=f,l.needsUpdate=!0,t!==void 0&&t(l)},r,o),l}}class jf extends bn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Yf extends jf{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const $f=new Jt,em=new G,tm=new G;class nm{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new If,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;em.setFromMatrixPosition(e.matrixWorld),t.position.copy(em),tm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(tm),t.updateMatrixWorld(),$f.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix($f),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply($f)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class wx extends nm{constructor(){super(new Wn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,r=ho*2*e.angle*this.focus,o=this.mapSize.width/this.mapSize.height,l=e.distance||t.far;(r!==t.fov||o!==t.aspect||l!==t.far)&&(t.fov=r,t.aspect=o,t.far=l,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Zf extends jf{constructor(e,t,r=0,o=Math.PI/3,l=0,c=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.distance=r,this.angle=o,this.penumbra=l,this.decay=c,this.map=null,this.shadow=new wx}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const im=new Jt,Ua=new G,Kf=new G;class Ex extends nm{constructor(){super(new Wn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new be(4,2),this._viewportCount=6,this._viewports=[new Wt(2,1,1,1),new Wt(0,1,1,1),new Wt(3,1,1,1),new Wt(1,1,1,1),new Wt(3,0,1,1),new Wt(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(e,t=0){const r=this.camera,o=this.matrix,l=e.distance||r.far;l!==r.far&&(r.far=l,r.updateProjectionMatrix()),Ua.setFromMatrixPosition(e.matrixWorld),r.position.copy(Ua),Kf.copy(r.position),Kf.add(this._cubeDirections[t]),r.up.copy(this._cubeUps[t]),r.lookAt(Kf),r.updateMatrixWorld(),o.makeTranslation(-Ua.x,-Ua.y,-Ua.z),im.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),this._frustum.setFromProjectionMatrix(im)}}class rm extends jf{constructor(e,t,r=0,o=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=o,this.shadow=new Ex}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Tx extends Up{constructor(e=-1,t=1,r=1,o=-1,l=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,c=r+e,f=o+t,d=o-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=h*this.view.offsetX,c=l+h*this.view.width,f-=g*this.view.offsetY,d=f-g*this.view.height}this.projectionMatrix.makeOrthographic(l,c,f,d,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Ax extends Wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}function sm(s,e,t,r){const o=Cx(r);switch(t){case Jh:return s*e;case ep:return s*e;case tp:return s*e*2;case np:return s*e/o.components*o.byteLength;case Nu:return s*e/o.components*o.byteLength;case ip:return s*e*2/o.components*o.byteLength;case Fu:return s*e*2/o.components*o.byteLength;case Qh:return s*e*3/o.components*o.byteLength;case Ei:return s*e*4/o.components*o.byteLength;case Ou:return s*e*4/o.components*o.byteLength;case Al:case Cl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Rl:case bl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case zu:case Hu:return Math.max(s,16)*Math.max(e,8)/4;case ku:case Bu:return Math.max(s,8)*Math.max(e,8)/2;case Vu:case Gu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Wu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Xu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case qu:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case ju:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Yu:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case $u:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Zu:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Ku:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ju:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Qu:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case ef:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case tf:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case nf:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case rf:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case sf:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Pl:case of:case af:return Math.ceil(s/4)*Math.ceil(e/4)*16;case rp:case lf:return Math.ceil(s/4)*Math.ceil(e/4)*8;case cf:case uf:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Cx(s){switch(s){case cr:case $h:return{byteLength:1,components:1};case ma:case Zh:case ga:return{byteLength:2,components:1};case Iu:case Uu:return{byteLength:2,components:4};case Ms:case Du:case ur:return{byteLength:4,components:1};case Kh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:gu}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=gu);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function om(){let s=null,e=!1,t=null,r=null;function o(l,c){t(l,c),r=s.requestAnimationFrame(o)}return{start:function(){e!==!0&&t!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function Rx(s){const e=new WeakMap;function t(f,d){const h=f.array,g=f.usage,m=h.byteLength,v=s.createBuffer();s.bindBuffer(d,v),s.bufferData(d,h,g),f.onUploadCallback();let x;if(h instanceof Float32Array)x=s.FLOAT;else if(h instanceof Uint16Array)f.isFloat16BufferAttribute?x=s.HALF_FLOAT:x=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=s.SHORT;else if(h instanceof Uint32Array)x=s.UNSIGNED_INT;else if(h instanceof Int32Array)x=s.INT;else if(h instanceof Int8Array)x=s.BYTE;else if(h instanceof Uint8Array)x=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:v,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:f.version,size:m}}function r(f,d,h){const g=d.array,m=d.updateRanges;if(s.bindBuffer(h,f),m.length===0)s.bufferSubData(h,0,g);else{m.sort((x,M)=>x.start-M.start);let v=0;for(let x=1;x<m.length;x++){const M=m[v],E=m[x];E.start<=M.start+M.count+1?M.count=Math.max(M.count,E.start+E.count-M.start):(++v,m[v]=E)}m.length=v+1;for(let x=0,M=m.length;x<M;x++){const E=m[x];s.bufferSubData(h,E.start*g.BYTES_PER_ELEMENT,g,E.start,E.count)}d.clearUpdateRanges()}d.onUploadCallback()}function o(f){return f.isInterleavedBufferAttribute&&(f=f.data),e.get(f)}function l(f){f.isInterleavedBufferAttribute&&(f=f.data);const d=e.get(f);d&&(s.deleteBuffer(d.buffer),e.delete(f))}function c(f,d){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){const g=e.get(f);(!g||g.version<f.version)&&e.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}const h=e.get(f);if(h===void 0)e.set(f,t(f,d));else if(h.version<f.version){if(h.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,f,d),h.version=f.version}}return{get:o,remove:l,update:c}}var bx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Px=`#ifdef USE_ALPHAHASH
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
#endif`,Lx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ix=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ux=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Fx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ox=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,kx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vx=`#ifdef USE_IRIDESCENCE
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
#endif`,Gx=`#ifdef USE_BUMPMAP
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
#endif`,Wx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$x=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Kx=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Jx=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Qx=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,ey=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ty=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ny=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,iy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ry=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sy="gl_FragColor = linearToOutputTexel( gl_FragColor );",oy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ay=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,ly=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cy=`#ifdef USE_ENVMAP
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
#endif`,uy=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fy=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,dy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,py=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,my=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gy=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,vy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,_y=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yy=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,Sy=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,My=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ey=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ty=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ay=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Cy=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ry=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,by=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Py=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ly=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dy=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Iy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uy=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ny=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Oy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ky=`#if defined( USE_POINTS_UV )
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
#endif`,zy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,By=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wy=`#ifdef USE_MORPHTARGETS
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
#endif`,Xy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,jy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Yy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ky=`#ifdef USE_NORMALMAP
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
#endif`,Jy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,eS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,rS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,oS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,aS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uS=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,fS=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,dS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,hS=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,pS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mS=`#ifdef USE_SKINNING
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
#endif`,gS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vS=`#ifdef USE_SKINNING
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
#endif`,_S=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,SS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,MS=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,wS=`#ifdef USE_TRANSMISSION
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
#endif`,ES=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,CS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Mt={alphahash_fragment:bx,alphahash_pars_fragment:Px,alphamap_fragment:Lx,alphamap_pars_fragment:Dx,alphatest_fragment:Ix,alphatest_pars_fragment:Ux,aomap_fragment:Nx,aomap_pars_fragment:Fx,batching_pars_vertex:Ox,batching_vertex:kx,begin_vertex:zx,beginnormal_vertex:Bx,bsdfs:Hx,iridescence_fragment:Vx,bumpmap_pars_fragment:Gx,clipping_planes_fragment:Wx,clipping_planes_pars_fragment:Xx,clipping_planes_pars_vertex:qx,clipping_planes_vertex:jx,color_fragment:Yx,color_pars_fragment:$x,color_pars_vertex:Zx,color_vertex:Kx,common:Jx,cube_uv_reflection_fragment:Qx,defaultnormal_vertex:ey,displacementmap_pars_vertex:ty,displacementmap_vertex:ny,emissivemap_fragment:iy,emissivemap_pars_fragment:ry,colorspace_fragment:sy,colorspace_pars_fragment:oy,envmap_fragment:ay,envmap_common_pars_fragment:ly,envmap_pars_fragment:cy,envmap_pars_vertex:uy,envmap_physical_pars_fragment:Sy,envmap_vertex:fy,fog_vertex:dy,fog_pars_vertex:hy,fog_fragment:py,fog_pars_fragment:my,gradientmap_pars_fragment:gy,lightmap_pars_fragment:vy,lights_lambert_fragment:_y,lights_lambert_pars_fragment:xy,lights_pars_begin:yy,lights_toon_fragment:My,lights_toon_pars_fragment:wy,lights_phong_fragment:Ey,lights_phong_pars_fragment:Ty,lights_physical_fragment:Ay,lights_physical_pars_fragment:Cy,lights_fragment_begin:Ry,lights_fragment_maps:by,lights_fragment_end:Py,logdepthbuf_fragment:Ly,logdepthbuf_pars_fragment:Dy,logdepthbuf_pars_vertex:Iy,logdepthbuf_vertex:Uy,map_fragment:Ny,map_pars_fragment:Fy,map_particle_fragment:Oy,map_particle_pars_fragment:ky,metalnessmap_fragment:zy,metalnessmap_pars_fragment:By,morphinstance_vertex:Hy,morphcolor_vertex:Vy,morphnormal_vertex:Gy,morphtarget_pars_vertex:Wy,morphtarget_vertex:Xy,normal_fragment_begin:qy,normal_fragment_maps:jy,normal_pars_fragment:Yy,normal_pars_vertex:$y,normal_vertex:Zy,normalmap_pars_fragment:Ky,clearcoat_normal_fragment_begin:Jy,clearcoat_normal_fragment_maps:Qy,clearcoat_pars_fragment:eS,iridescence_pars_fragment:tS,opaque_fragment:nS,packing:iS,premultiplied_alpha_fragment:rS,project_vertex:sS,dithering_fragment:oS,dithering_pars_fragment:aS,roughnessmap_fragment:lS,roughnessmap_pars_fragment:cS,shadowmap_pars_fragment:uS,shadowmap_pars_vertex:fS,shadowmap_vertex:dS,shadowmask_pars_fragment:hS,skinbase_vertex:pS,skinning_pars_vertex:mS,skinning_vertex:gS,skinnormal_vertex:vS,specularmap_fragment:_S,specularmap_pars_fragment:xS,tonemapping_fragment:yS,tonemapping_pars_fragment:SS,transmission_fragment:MS,transmission_pars_fragment:wS,uv_pars_fragment:ES,uv_pars_vertex:TS,uv_vertex:AS,worldpos_vertex:CS,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},Ge={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new yt}},envmap:{envMap:{value:null},envMapRotation:{value:new yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new yt},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0},uvTransform:{value:new yt}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new yt},alphaMap:{value:null},alphaMapTransform:{value:new yt},alphaTest:{value:0}}},$i={basic:{uniforms:Gn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:Mt.meshbasic_vert,fragmentShader:Mt.meshbasic_frag},lambert:{uniforms:Gn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new xt(0)}}]),vertexShader:Mt.meshlambert_vert,fragmentShader:Mt.meshlambert_frag},phong:{uniforms:Gn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30}}]),vertexShader:Mt.meshphong_vert,fragmentShader:Mt.meshphong_frag},standard:{uniforms:Gn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag},toon:{uniforms:Gn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new xt(0)}}]),vertexShader:Mt.meshtoon_vert,fragmentShader:Mt.meshtoon_frag},matcap:{uniforms:Gn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:Mt.meshmatcap_vert,fragmentShader:Mt.meshmatcap_frag},points:{uniforms:Gn([Ge.points,Ge.fog]),vertexShader:Mt.points_vert,fragmentShader:Mt.points_frag},dashed:{uniforms:Gn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mt.linedashed_vert,fragmentShader:Mt.linedashed_frag},depth:{uniforms:Gn([Ge.common,Ge.displacementmap]),vertexShader:Mt.depth_vert,fragmentShader:Mt.depth_frag},normal:{uniforms:Gn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:Mt.meshnormal_vert,fragmentShader:Mt.meshnormal_frag},sprite:{uniforms:Gn([Ge.sprite,Ge.fog]),vertexShader:Mt.sprite_vert,fragmentShader:Mt.sprite_frag},background:{uniforms:{uvTransform:{value:new yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mt.background_vert,fragmentShader:Mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new yt}},vertexShader:Mt.backgroundCube_vert,fragmentShader:Mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mt.cube_vert,fragmentShader:Mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mt.equirect_vert,fragmentShader:Mt.equirect_frag},distanceRGBA:{uniforms:Gn([Ge.common,Ge.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mt.distanceRGBA_vert,fragmentShader:Mt.distanceRGBA_frag},shadow:{uniforms:Gn([Ge.lights,Ge.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:Mt.shadow_vert,fragmentShader:Mt.shadow_frag}};$i.physical={uniforms:Gn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new yt},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new yt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new yt},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new yt},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new yt},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new yt},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new yt}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag};const sc={r:0,b:0,g:0},Ls=new qi,RS=new Jt;function bS(s,e,t,r,o,l,c){const f=new xt(0);let d=l===!0?0:1,h,g,m=null,v=0,x=null;function M(w){let T=w.isScene===!0?w.background:null;return T&&T.isTexture&&(T=(w.backgroundBlurriness>0?t:e).get(T)),T}function E(w){let T=!1;const z=M(w);z===null?y(f,d):z&&z.isColor&&(y(z,1),T=!0);const L=s.xr.getEnvironmentBlendMode();L==="additive"?r.buffers.color.setClear(0,0,0,1,c):L==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,c),(s.autoClear||T)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function S(w,T){const z=M(T);z&&(z.isCubeTexture||z.mapping===El)?(g===void 0&&(g=new Pe(new Qt(1,1,1),new _r({name:"BackgroundCubeMaterial",uniforms:Ro($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(L,U,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(g)),Ls.copy(T.backgroundRotation),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,z.isCubeTexture&&z.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),g.material.uniforms.envMap.value=z,g.material.uniforms.flipEnvMap.value=z.isCubeTexture&&z.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(RS.makeRotationFromEuler(Ls)),g.material.toneMapped=kt.getTransfer(z.colorSpace)!==Gt,(m!==z||v!==z.version||x!==s.toneMapping)&&(g.material.needsUpdate=!0,m=z,v=z.version,x=s.toneMapping),g.layers.enableAll(),w.unshift(g,g.geometry,g.material,0,0,null)):z&&z.isTexture&&(h===void 0&&(h=new Pe(new Zn(2,2),new _r({name:"BackgroundMaterial",uniforms:Ro($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:Or,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(h)),h.material.uniforms.t2D.value=z,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.toneMapped=kt.getTransfer(z.colorSpace)!==Gt,z.matrixAutoUpdate===!0&&z.updateMatrix(),h.material.uniforms.uvTransform.value.copy(z.matrix),(m!==z||v!==z.version||x!==s.toneMapping)&&(h.material.needsUpdate=!0,m=z,v=z.version,x=s.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null))}function y(w,T){w.getRGB(sc,Ip(s)),r.buffers.color.setClear(sc.r,sc.g,sc.b,T,c)}function I(){g!==void 0&&(g.geometry.dispose(),g.material.dispose()),h!==void 0&&(h.geometry.dispose(),h.material.dispose())}return{getClearColor:function(){return f},setClearColor:function(w,T=1){f.set(w),d=T,y(f,d)},getClearAlpha:function(){return d},setClearAlpha:function(w){d=w,y(f,d)},render:E,addToRenderList:S,dispose:I}}function PS(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=v(null);let l=o,c=!1;function f(C,B,J,q,W){let se=!1;const H=m(q,J,B);l!==H&&(l=H,h(l.object)),se=x(C,q,J,W),se&&M(C,q,J,W),W!==null&&e.update(W,s.ELEMENT_ARRAY_BUFFER),(se||c)&&(c=!1,T(C,B,J,q),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function d(){return s.createVertexArray()}function h(C){return s.bindVertexArray(C)}function g(C){return s.deleteVertexArray(C)}function m(C,B,J){const q=J.wireframe===!0;let W=r[C.id];W===void 0&&(W={},r[C.id]=W);let se=W[B.id];se===void 0&&(se={},W[B.id]=se);let H=se[q];return H===void 0&&(H=v(d()),se[q]=H),H}function v(C){const B=[],J=[],q=[];for(let W=0;W<t;W++)B[W]=0,J[W]=0,q[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:J,attributeDivisors:q,object:C,attributes:{},index:null}}function x(C,B,J,q){const W=l.attributes,se=B.attributes;let H=0;const te=J.getAttributes();for(const V in te)if(te[V].location>=0){const Q=W[V];let F=se[V];if(F===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(F=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(F=C.instanceColor)),Q===void 0||Q.attribute!==F||F&&Q.data!==F.data)return!0;H++}return l.attributesNum!==H||l.index!==q}function M(C,B,J,q){const W={},se=B.attributes;let H=0;const te=J.getAttributes();for(const V in te)if(te[V].location>=0){let Q=se[V];Q===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor));const F={};F.attribute=Q,Q&&Q.data&&(F.data=Q.data),W[V]=F,H++}l.attributes=W,l.attributesNum=H,l.index=q}function E(){const C=l.newAttributes;for(let B=0,J=C.length;B<J;B++)C[B]=0}function S(C){y(C,0)}function y(C,B){const J=l.newAttributes,q=l.enabledAttributes,W=l.attributeDivisors;J[C]=1,q[C]===0&&(s.enableVertexAttribArray(C),q[C]=1),W[C]!==B&&(s.vertexAttribDivisor(C,B),W[C]=B)}function I(){const C=l.newAttributes,B=l.enabledAttributes;for(let J=0,q=B.length;J<q;J++)B[J]!==C[J]&&(s.disableVertexAttribArray(J),B[J]=0)}function w(C,B,J,q,W,se,H){H===!0?s.vertexAttribIPointer(C,B,J,W,se):s.vertexAttribPointer(C,B,J,q,W,se)}function T(C,B,J,q){E();const W=q.attributes,se=J.getAttributes(),H=B.defaultAttributeValues;for(const te in se){const V=se[te];if(V.location>=0){let ae=W[te];if(ae===void 0&&(te==="instanceMatrix"&&C.instanceMatrix&&(ae=C.instanceMatrix),te==="instanceColor"&&C.instanceColor&&(ae=C.instanceColor)),ae!==void 0){const Q=ae.normalized,F=ae.itemSize,ie=e.get(ae);if(ie===void 0)continue;const Ne=ie.buffer,ee=ie.type,pe=ie.bytesPerElement,Ee=ee===s.INT||ee===s.UNSIGNED_INT||ae.gpuType===Du;if(ae.isInterleavedBufferAttribute){const _e=ae.data,Le=_e.stride,Be=ae.offset;if(_e.isInstancedInterleavedBuffer){for(let Ce=0;Ce<V.locationSize;Ce++)y(V.location+Ce,_e.meshPerAttribute);C.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Ce=0;Ce<V.locationSize;Ce++)S(V.location+Ce);s.bindBuffer(s.ARRAY_BUFFER,Ne);for(let Ce=0;Ce<V.locationSize;Ce++)w(V.location+Ce,F/V.locationSize,ee,Q,Le*pe,(Be+F/V.locationSize*Ce)*pe,Ee)}else{if(ae.isInstancedBufferAttribute){for(let _e=0;_e<V.locationSize;_e++)y(V.location+_e,ae.meshPerAttribute);C.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let _e=0;_e<V.locationSize;_e++)S(V.location+_e);s.bindBuffer(s.ARRAY_BUFFER,Ne);for(let _e=0;_e<V.locationSize;_e++)w(V.location+_e,F/V.locationSize,ee,Q,F*pe,F/V.locationSize*_e*pe,Ee)}}else if(H!==void 0){const Q=H[te];if(Q!==void 0)switch(Q.length){case 2:s.vertexAttrib2fv(V.location,Q);break;case 3:s.vertexAttrib3fv(V.location,Q);break;case 4:s.vertexAttrib4fv(V.location,Q);break;default:s.vertexAttrib1fv(V.location,Q)}}}}I()}function z(){O();for(const C in r){const B=r[C];for(const J in B){const q=B[J];for(const W in q)g(q[W].object),delete q[W];delete B[J]}delete r[C]}}function L(C){if(r[C.id]===void 0)return;const B=r[C.id];for(const J in B){const q=B[J];for(const W in q)g(q[W].object),delete q[W];delete B[J]}delete r[C.id]}function U(C){for(const B in r){const J=r[B];if(J[C.id]===void 0)continue;const q=J[C.id];for(const W in q)g(q[W].object),delete q[W];delete J[C.id]}}function O(){P(),c=!0,l!==o&&(l=o,h(l.object))}function P(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:f,reset:O,resetDefaultState:P,dispose:z,releaseStatesOfGeometry:L,releaseStatesOfProgram:U,initAttributes:E,enableAttribute:S,disableUnusedAttributes:I}}function LS(s,e,t){let r;function o(h){r=h}function l(h,g){s.drawArrays(r,h,g),t.update(g,r,1)}function c(h,g,m){m!==0&&(s.drawArraysInstanced(r,h,g,m),t.update(g,r,m))}function f(h,g,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,h,0,g,0,m);let x=0;for(let M=0;M<m;M++)x+=g[M];t.update(x,r,1)}function d(h,g,m,v){if(m===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let M=0;M<h.length;M++)c(h[M],g[M],v[M]);else{x.multiDrawArraysInstancedWEBGL(r,h,0,g,0,v,0,m);let M=0;for(let E=0;E<m;E++)M+=g[E]*v[E];t.update(M,r,1)}}this.setMode=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function DS(s,e,t,r){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const U=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function c(U){return!(U!==Ei&&r.convert(U)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(U){const O=U===ga&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(U!==cr&&r.convert(U)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==ur&&!O)}function d(U){if(U==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const g=d(h);g!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",g,"instead."),h=g);const m=t.logarithmicDepthBuffer===!0,v=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),x=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),M=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_TEXTURE_SIZE),S=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),y=s.getParameter(s.MAX_VERTEX_ATTRIBS),I=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),w=s.getParameter(s.MAX_VARYING_VECTORS),T=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),z=M>0,L=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:d,textureFormatReadable:c,textureTypeReadable:f,precision:h,logarithmicDepthBuffer:m,reverseDepthBuffer:v,maxTextures:x,maxVertexTextures:M,maxTextureSize:E,maxCubemapSize:S,maxAttributes:y,maxVertexUniforms:I,maxVaryings:w,maxFragmentUniforms:T,vertexTextures:z,maxSamples:L}}function IS(s){const e=this;let t=null,r=0,o=!1,l=!1;const c=new Rs,f=new yt,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(m,v){const x=m.length!==0||v||r!==0||o;return o=v,r=m.length,x},this.beginShadows=function(){l=!0,g(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(m,v){t=g(m,v,0)},this.setState=function(m,v,x){const M=m.clippingPlanes,E=m.clipIntersection,S=m.clipShadows,y=s.get(m);if(!o||M===null||M.length===0||l&&!S)l?g(null):h();else{const I=l?0:r,w=I*4;let T=y.clippingState||null;d.value=T,T=g(M,v,w,x);for(let z=0;z!==w;++z)T[z]=t[z];y.clippingState=T,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=I}};function h(){d.value!==t&&(d.value=t,d.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function g(m,v,x,M){const E=m!==null?m.length:0;let S=null;if(E!==0){if(S=d.value,M!==!0||S===null){const y=x+E*4,I=v.matrixWorldInverse;f.getNormalMatrix(I),(S===null||S.length<y)&&(S=new Float32Array(y));for(let w=0,T=x;w!==E;++w,T+=4)c.copy(m[w]).applyMatrix4(I,f),c.normal.toArray(S,T),S[T+3]=c.constant}d.value=S,d.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,S}}function US(s){let e=new WeakMap;function t(c,f){return f===Ru?c.mapping=ro:f===bu&&(c.mapping=so),c}function r(c){if(c&&c.isTexture){const f=c.mapping;if(f===Ru||f===bu)if(e.has(c)){const d=e.get(c).texture;return t(d,c.mapping)}else{const d=c.image;if(d&&d.height>0){const h=new z_(d.height);return h.fromEquirectangularTexture(s,c),e.set(c,h),c.addEventListener("dispose",o),t(h.texture,c.mapping)}else return null}}return c}function o(c){const f=c.target;f.removeEventListener("dispose",o);const d=e.get(f);d!==void 0&&(e.delete(f),d.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}const Io=4,am=[.125,.215,.35,.446,.526,.582],Ds=20,Jf=new Tx,lm=new xt;let Qf=null,ed=0,td=0,nd=!1;const Is=(1+Math.sqrt(5))/2,Uo=1/Is,cm=[new G(-Is,Uo,0),new G(Is,Uo,0),new G(-Uo,0,Is),new G(Uo,0,Is),new G(0,Is,-Uo),new G(0,Is,Uo),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)];class um{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,o=100){Qf=this._renderer.getRenderTarget(),ed=this._renderer.getActiveCubeFace(),td=this._renderer.getActiveMipmapLevel(),nd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,o,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Qf,ed,td),this._renderer.xr.enabled=nd,e.scissorTest=!1,oc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ro||e.mapping===so?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qf=this._renderer.getRenderTarget(),ed=this._renderer.getActiveCubeFace(),td=this._renderer.getActiveMipmapLevel(),nd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:Xi,minFilter:Xi,generateMipmaps:!1,type:ga,format:Ei,colorSpace:co,depthBuffer:!1},o=fm(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fm(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=NS(l)),this._blurMaterial=FS(l,e,t)}return o}_compileMaterial(e){const t=new Pe(this._lodPlanes[0],e);this._renderer.compile(t,Jf)}_sceneToCubeUV(e,t,r,o){const f=new Wn(90,1,t,r),d=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],g=this._renderer,m=g.autoClear,v=g.toneMapping;g.getClearColor(lm),g.toneMapping=zr,g.autoClear=!1;const x=new Ao({name:"PMREM.Background",side:Yn,depthWrite:!1,depthTest:!1}),M=new Pe(new Qt,x);let E=!1;const S=e.background;S?S.isColor&&(x.color.copy(S),e.background=null,E=!0):(x.color.copy(lm),E=!0);for(let y=0;y<6;y++){const I=y%3;I===0?(f.up.set(0,d[y],0),f.lookAt(h[y],0,0)):I===1?(f.up.set(0,0,d[y]),f.lookAt(0,h[y],0)):(f.up.set(0,d[y],0),f.lookAt(0,0,h[y]));const w=this._cubeSize;oc(o,I*w,y>2?w:0,w,w),g.setRenderTarget(o),E&&g.render(M,f),g.render(e,f)}M.geometry.dispose(),M.material.dispose(),g.toneMapping=v,g.autoClear=m,e.background=S}_textureToCubeUV(e,t){const r=this._renderer,o=e.mapping===ro||e.mapping===so;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=hm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dm());const l=o?this._cubemapMaterial:this._equirectMaterial,c=new Pe(this._lodPlanes[0],l),f=l.uniforms;f.envMap.value=e;const d=this._cubeSize;oc(t,0,0,3*d,2*d),r.setRenderTarget(t),r.render(c,Jf)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const o=this._lodPlanes.length;for(let l=1;l<o;l++){const c=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),f=cm[(o-l-1)%cm.length];this._blur(e,l-1,l,c,f)}t.autoClear=r}_blur(e,t,r,o,l){const c=this._pingPongRenderTarget;this._halfBlur(e,c,t,r,o,"latitudinal",l),this._halfBlur(c,e,r,r,o,"longitudinal",l)}_halfBlur(e,t,r,o,l,c,f){const d=this._renderer,h=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,m=new Pe(this._lodPlanes[o],h),v=h.uniforms,x=this._sizeLods[r]-1,M=isFinite(l)?Math.PI/(2*x):2*Math.PI/(2*Ds-1),E=l/M,S=isFinite(l)?1+Math.floor(g*E):Ds;S>Ds&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Ds}`);const y=[];let I=0;for(let U=0;U<Ds;++U){const O=U/E,P=Math.exp(-O*O/2);y.push(P),U===0?I+=P:U<S&&(I+=2*P)}for(let U=0;U<y.length;U++)y[U]=y[U]/I;v.envMap.value=e.texture,v.samples.value=S,v.weights.value=y,v.latitudinal.value=c==="latitudinal",f&&(v.poleAxis.value=f);const{_lodMax:w}=this;v.dTheta.value=M,v.mipInt.value=w-r;const T=this._sizeLods[o],z=3*T*(o>w-Io?o-w+Io:0),L=4*(this._cubeSize-T);oc(t,z,L,3*T,2*T),d.setRenderTarget(t),d.render(m,Jf)}}function NS(s){const e=[],t=[],r=[];let o=s;const l=s-Io+1+am.length;for(let c=0;c<l;c++){const f=Math.pow(2,o);t.push(f);let d=1/f;c>s-Io?d=am[c-s+Io-1]:c===0&&(d=0),r.push(d);const h=1/(f-2),g=-h,m=1+h,v=[g,g,m,g,m,m,g,g,m,m,g,m],x=6,M=6,E=3,S=2,y=1,I=new Float32Array(E*M*x),w=new Float32Array(S*M*x),T=new Float32Array(y*M*x);for(let L=0;L<x;L++){const U=L%3*2/3-1,O=L>2?0:-1,P=[U,O,0,U+2/3,O,0,U+2/3,O+1,0,U,O,0,U+2/3,O+1,0,U,O+1,0];I.set(P,E*M*L),w.set(v,S*M*L);const C=[L,L,L,L,L,L];T.set(C,y*M*L)}const z=new $n;z.setAttribute("position",new ji(I,E)),z.setAttribute("uv",new ji(w,S)),z.setAttribute("faceIndex",new ji(T,y)),e.push(z),o>Io&&o--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function fm(s,e,t){const r=new Es(s,e,t);return r.texture.mapping=El,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function oc(s,e,t,r,o){s.viewport.set(e,t,r,o),s.scissor.set(e,t,r,o)}function FS(s,e,t){const r=new Float32Array(Ds),o=new G(0,1,0);return new _r({name:"SphericalGaussianBlur",defines:{n:Ds,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:id(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:kr,depthTest:!1,depthWrite:!1})}function dm(){return new _r({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:id(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:kr,depthTest:!1,depthWrite:!1})}function hm(){return new _r({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:id(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:kr,depthTest:!1,depthWrite:!1})}function id(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function OS(s){let e=new WeakMap,t=null;function r(f){if(f&&f.isTexture){const d=f.mapping,h=d===Ru||d===bu,g=d===ro||d===so;if(h||g){let m=e.get(f);const v=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==v)return t===null&&(t=new um(s)),m=h?t.fromEquirectangular(f,m):t.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{const x=f.image;return h&&x&&x.height>0||g&&x&&o(x)?(t===null&&(t=new um(s)),m=h?t.fromEquirectangular(f):t.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",l),m.texture):null}}}return f}function o(f){let d=0;const h=6;for(let g=0;g<h;g++)f[g]!==void 0&&d++;return d===h}function l(f){const d=f.target;d.removeEventListener("dispose",l);const h=e.get(d);h!==void 0&&(e.delete(d),h.dispose())}function c(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:c}}function kS(s){const e={};function t(r){if(e[r]!==void 0)return e[r];let o;switch(r){case"WEBGL_depth_texture":o=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=s.getExtension(r)}return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&mo("THREE.WebGLRenderer: "+r+" extension not supported."),o}}}function zS(s,e,t,r){const o={},l=new WeakMap;function c(m){const v=m.target;v.index!==null&&e.remove(v.index);for(const M in v.attributes)e.remove(v.attributes[M]);v.removeEventListener("dispose",c),delete o[v.id];const x=l.get(v);x&&(e.remove(x),l.delete(v)),r.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function f(m,v){return o[v.id]===!0||(v.addEventListener("dispose",c),o[v.id]=!0,t.memory.geometries++),v}function d(m){const v=m.attributes;for(const x in v)e.update(v[x],s.ARRAY_BUFFER)}function h(m){const v=[],x=m.index,M=m.attributes.position;let E=0;if(x!==null){const I=x.array;E=x.version;for(let w=0,T=I.length;w<T;w+=3){const z=I[w+0],L=I[w+1],U=I[w+2];v.push(z,L,L,U,U,z)}}else if(M!==void 0){const I=M.array;E=M.version;for(let w=0,T=I.length/3-1;w<T;w+=3){const z=w+0,L=w+1,U=w+2;v.push(z,L,L,U,U,z)}}else return;const S=new(fp(v)?bp:Rp)(v,1);S.version=E;const y=l.get(m);y&&e.remove(y),l.set(m,S)}function g(m){const v=l.get(m);if(v){const x=m.index;x!==null&&v.version<x.version&&h(m)}else h(m);return l.get(m)}return{get:f,update:d,getWireframeAttribute:g}}function BS(s,e,t){let r;function o(v){r=v}let l,c;function f(v){l=v.type,c=v.bytesPerElement}function d(v,x){s.drawElements(r,x,l,v*c),t.update(x,r,1)}function h(v,x,M){M!==0&&(s.drawElementsInstanced(r,x,l,v*c,M),t.update(x,r,M))}function g(v,x,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,x,0,l,v,0,M);let S=0;for(let y=0;y<M;y++)S+=x[y];t.update(S,r,1)}function m(v,x,M,E){if(M===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let y=0;y<v.length;y++)h(v[y]/c,x[y],E[y]);else{S.multiDrawElementsInstancedWEBGL(r,x,0,l,v,0,E,0,M);let y=0;for(let I=0;I<M;I++)y+=x[I]*E[I];t.update(y,r,1)}}this.setMode=o,this.setIndex=f,this.render=d,this.renderInstances=h,this.renderMultiDraw=g,this.renderMultiDrawInstances=m}function HS(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,c,f){switch(t.calls++,c){case s.TRIANGLES:t.triangles+=f*(l/3);break;case s.LINES:t.lines+=f*(l/2);break;case s.LINE_STRIP:t.lines+=f*(l-1);break;case s.LINE_LOOP:t.lines+=f*l;break;case s.POINTS:t.points+=f*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function VS(s,e,t){const r=new WeakMap,o=new Wt;function l(c,f,d){const h=c.morphTargetInfluences,g=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,m=g!==void 0?g.length:0;let v=r.get(f);if(v===void 0||v.count!==m){let P=function(){U.dispose(),r.delete(f),f.removeEventListener("dispose",P)};v!==void 0&&v.texture.dispose();const x=f.morphAttributes.position!==void 0,M=f.morphAttributes.normal!==void 0,E=f.morphAttributes.color!==void 0,S=f.morphAttributes.position||[],y=f.morphAttributes.normal||[],I=f.morphAttributes.color||[];let w=0;x===!0&&(w=1),M===!0&&(w=2),E===!0&&(w=3);let T=f.attributes.position.count*w,z=1;T>e.maxTextureSize&&(z=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const L=new Float32Array(T*z*4*m),U=new gp(L,T,z,m);U.type=ur,U.needsUpdate=!0;const O=w*4;for(let C=0;C<m;C++){const B=S[C],J=y[C],q=I[C],W=T*z*4*C;for(let se=0;se<B.count;se++){const H=se*O;x===!0&&(o.fromBufferAttribute(B,se),L[W+H+0]=o.x,L[W+H+1]=o.y,L[W+H+2]=o.z,L[W+H+3]=0),M===!0&&(o.fromBufferAttribute(J,se),L[W+H+4]=o.x,L[W+H+5]=o.y,L[W+H+6]=o.z,L[W+H+7]=0),E===!0&&(o.fromBufferAttribute(q,se),L[W+H+8]=o.x,L[W+H+9]=o.y,L[W+H+10]=o.z,L[W+H+11]=q.itemSize===4?o.w:1)}}v={count:m,texture:U,size:new be(T,z)},r.set(f,v),f.addEventListener("dispose",P)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)d.getUniforms().setValue(s,"morphTexture",c.morphTexture,t);else{let x=0;for(let E=0;E<h.length;E++)x+=h[E];const M=f.morphTargetsRelative?1:1-x;d.getUniforms().setValue(s,"morphTargetBaseInfluence",M),d.getUniforms().setValue(s,"morphTargetInfluences",h)}d.getUniforms().setValue(s,"morphTargetsTexture",v.texture,t),d.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}return{update:l}}function GS(s,e,t,r){let o=new WeakMap;function l(d){const h=r.render.frame,g=d.geometry,m=e.get(d,g);if(o.get(m)!==h&&(e.update(m),o.set(m,h)),d.isInstancedMesh&&(d.hasEventListener("dispose",f)===!1&&d.addEventListener("dispose",f),o.get(d)!==h&&(t.update(d.instanceMatrix,s.ARRAY_BUFFER),d.instanceColor!==null&&t.update(d.instanceColor,s.ARRAY_BUFFER),o.set(d,h))),d.isSkinnedMesh){const v=d.skeleton;o.get(v)!==h&&(v.update(),o.set(v,h))}return m}function c(){o=new WeakMap}function f(d){const h=d.target;h.removeEventListener("dispose",f),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:l,dispose:c}}const pm=new Un,mm=new zp(1,1),gm=new gp,vm=new M_,_m=new Op,xm=[],ym=[],Sm=new Float32Array(16),Mm=new Float32Array(9),wm=new Float32Array(4);function No(s,e,t){const r=s[0];if(r<=0||r>0)return s;const o=e*t;let l=xm[o];if(l===void 0&&(l=new Float32Array(o),xm[o]=l),e!==0){r.toArray(l,0);for(let c=1,f=0;c!==e;++c)f+=t,s[c].toArray(l,f)}return l}function vn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function _n(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function ac(s,e){let t=ym[e];t===void 0&&(t=new Int32Array(e),ym[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function WS(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function XS(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;s.uniform2fv(this.addr,e),_n(t,e)}}function qS(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vn(t,e))return;s.uniform3fv(this.addr,e),_n(t,e)}}function jS(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;s.uniform4fv(this.addr,e),_n(t,e)}}function YS(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(vn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(vn(t,r))return;wm.set(r),s.uniformMatrix2fv(this.addr,!1,wm),_n(t,r)}}function $S(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(vn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(vn(t,r))return;Mm.set(r),s.uniformMatrix3fv(this.addr,!1,Mm),_n(t,r)}}function ZS(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(vn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(vn(t,r))return;Sm.set(r),s.uniformMatrix4fv(this.addr,!1,Sm),_n(t,r)}}function KS(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function JS(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;s.uniform2iv(this.addr,e),_n(t,e)}}function QS(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;s.uniform3iv(this.addr,e),_n(t,e)}}function eM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;s.uniform4iv(this.addr,e),_n(t,e)}}function tM(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function nM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;s.uniform2uiv(this.addr,e),_n(t,e)}}function iM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;s.uniform3uiv(this.addr,e),_n(t,e)}}function rM(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;s.uniform4uiv(this.addr,e),_n(t,e)}}function sM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_2D_SHADOW?(mm.compareFunction=ap,l=mm):l=pm,t.setTexture2D(e||l,o)}function oM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||vm,o)}function aM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTextureCube(e||_m,o)}function lM(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||gm,o)}function cM(s){switch(s){case 5126:return WS;case 35664:return XS;case 35665:return qS;case 35666:return jS;case 35674:return YS;case 35675:return $S;case 35676:return ZS;case 5124:case 35670:return KS;case 35667:case 35671:return JS;case 35668:case 35672:return QS;case 35669:case 35673:return eM;case 5125:return tM;case 36294:return nM;case 36295:return iM;case 36296:return rM;case 35678:case 36198:case 36298:case 36306:case 35682:return sM;case 35679:case 36299:case 36307:return oM;case 35680:case 36300:case 36308:case 36293:return aM;case 36289:case 36303:case 36311:case 36292:return lM}}function uM(s,e){s.uniform1fv(this.addr,e)}function fM(s,e){const t=No(e,this.size,2);s.uniform2fv(this.addr,t)}function dM(s,e){const t=No(e,this.size,3);s.uniform3fv(this.addr,t)}function hM(s,e){const t=No(e,this.size,4);s.uniform4fv(this.addr,t)}function pM(s,e){const t=No(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function mM(s,e){const t=No(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function gM(s,e){const t=No(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function vM(s,e){s.uniform1iv(this.addr,e)}function _M(s,e){s.uniform2iv(this.addr,e)}function xM(s,e){s.uniform3iv(this.addr,e)}function yM(s,e){s.uniform4iv(this.addr,e)}function SM(s,e){s.uniform1uiv(this.addr,e)}function MM(s,e){s.uniform2uiv(this.addr,e)}function wM(s,e){s.uniform3uiv(this.addr,e)}function EM(s,e){s.uniform4uiv(this.addr,e)}function TM(s,e,t){const r=this.cache,o=e.length,l=ac(t,o);vn(r,l)||(s.uniform1iv(this.addr,l),_n(r,l));for(let c=0;c!==o;++c)t.setTexture2D(e[c]||pm,l[c])}function AM(s,e,t){const r=this.cache,o=e.length,l=ac(t,o);vn(r,l)||(s.uniform1iv(this.addr,l),_n(r,l));for(let c=0;c!==o;++c)t.setTexture3D(e[c]||vm,l[c])}function CM(s,e,t){const r=this.cache,o=e.length,l=ac(t,o);vn(r,l)||(s.uniform1iv(this.addr,l),_n(r,l));for(let c=0;c!==o;++c)t.setTextureCube(e[c]||_m,l[c])}function RM(s,e,t){const r=this.cache,o=e.length,l=ac(t,o);vn(r,l)||(s.uniform1iv(this.addr,l),_n(r,l));for(let c=0;c!==o;++c)t.setTexture2DArray(e[c]||gm,l[c])}function bM(s){switch(s){case 5126:return uM;case 35664:return fM;case 35665:return dM;case 35666:return hM;case 35674:return pM;case 35675:return mM;case 35676:return gM;case 5124:case 35670:return vM;case 35667:case 35671:return _M;case 35668:case 35672:return xM;case 35669:case 35673:return yM;case 5125:return SM;case 36294:return MM;case 36295:return wM;case 36296:return EM;case 35678:case 36198:case 36298:case 36306:case 35682:return TM;case 35679:case 36299:case 36307:return AM;case 35680:case 36300:case 36308:case 36293:return CM;case 36289:case 36303:case 36311:case 36292:return RM}}class PM{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=cM(t.type)}}class LM{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=bM(t.type)}}class DM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,c=o.length;l!==c;++l){const f=o[l];f.setValue(e,t[f.id],r)}}}const rd=/(\w+)(\])?(\[|\.)?/g;function Em(s,e){s.seq.push(e),s.map[e.id]=e}function IM(s,e,t){const r=s.name,o=r.length;for(rd.lastIndex=0;;){const l=rd.exec(r),c=rd.lastIndex;let f=l[1];const d=l[2]==="]",h=l[3];if(d&&(f=f|0),h===void 0||h==="["&&c+2===o){Em(t,h===void 0?new PM(f,s,e):new LM(f,s,e));break}else{let m=t.map[f];m===void 0&&(m=new DM(f),Em(t,m)),t=m}}}class lc{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<r;++o){const l=e.getActiveUniform(t,o),c=e.getUniformLocation(t,l.name);IM(l,c,this)}}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,c=t.length;l!==c;++l){const f=t[l],d=r[f.id];d.needsUpdate!==!1&&f.setValue(e,d.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const c=e[o];c.id in t&&r.push(c)}return r}}function Tm(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const UM=37297;let NM=0;function FM(s,e){const t=s.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let c=o;c<l;c++){const f=c+1;r.push(`${f===e?">":" "} ${f}: ${t[c]}`)}return r.join(`
`)}const Am=new yt;function OM(s){kt._getMatrix(Am,kt.workingColorSpace,s);const e=`mat3( ${Am.elements.map(t=>t.toFixed(4))} )`;switch(kt.getTransfer(s)){case Ll:return[e,"LinearTransferOETF"];case Gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Cm(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),o=s.getShaderInfoLog(e).trim();if(r&&o==="")return"";const l=/ERROR: 0:(\d+)/.exec(o);if(l){const c=parseInt(l[1]);return t.toUpperCase()+`

`+o+`

`+FM(s.getShaderSource(e),c)}else return o}function kM(s,e){const t=OM(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function zM(s,e){let t;switch(e){case Iv:t="Linear";break;case Uv:t="Reinhard";break;case Nv:t="Cineon";break;case Cu:t="ACESFilmic";break;case Ov:t="AgX";break;case kv:t="Neutral";break;case Fv:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const cc=new G;function BM(){kt.getLuminanceCoefficients(cc);const s=cc.x.toFixed(4),e=cc.y.toFixed(4),t=cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function HM(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Na).join(`
`)}function VM(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function GM(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=s.getActiveAttrib(e,o),c=l.name;let f=1;l.type===s.FLOAT_MAT2&&(f=2),l.type===s.FLOAT_MAT3&&(f=3),l.type===s.FLOAT_MAT4&&(f=4),t[c]={type:l.type,location:s.getAttribLocation(e,c),locationSize:f}}return t}function Na(s){return s!==""}function Rm(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function bm(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const WM=/^[ \t]*#include +<([\w\d./]+)>/gm;function sd(s){return s.replace(WM,qM)}const XM=new Map;function qM(s,e){let t=Mt[e];if(t===void 0){const r=XM.get(e);if(r!==void 0)t=Mt[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return sd(t)}const jM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pm(s){return s.replace(jM,YM)}function YM(s,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function Lm(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function $M(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Gh?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===vu?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ar&&(e="SHADOWMAP_TYPE_VSM"),e}function ZM(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ro:case so:e="ENVMAP_TYPE_CUBE";break;case El:e="ENVMAP_TYPE_CUBE_UV";break}return e}function KM(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case so:e="ENVMAP_MODE_REFRACTION";break}return e}function JM(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case jh:e="ENVMAP_BLENDING_MULTIPLY";break;case Lv:e="ENVMAP_BLENDING_MIX";break;case Dv:e="ENVMAP_BLENDING_ADD";break}return e}function QM(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function e1(s,e,t,r){const o=s.getContext(),l=t.defines;let c=t.vertexShader,f=t.fragmentShader;const d=$M(t),h=ZM(t),g=KM(t),m=JM(t),v=QM(t),x=HM(t),M=VM(l),E=o.createProgram();let S,y,I=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Na).join(`
`),S.length>0&&(S+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Na).join(`
`),y.length>0&&(y+=`
`)):(S=[Lm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Na).join(`
`),y=[Lm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+g:"",t.envMap?"#define "+m:"",v?"#define CUBEUV_TEXEL_WIDTH "+v.texelWidth:"",v?"#define CUBEUV_TEXEL_HEIGHT "+v.texelHeight:"",v?"#define CUBEUV_MAX_MIP "+v.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==zr?"#define TONE_MAPPING":"",t.toneMapping!==zr?Mt.tonemapping_pars_fragment:"",t.toneMapping!==zr?zM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Mt.colorspace_pars_fragment,kM("linearToOutputTexel",t.outputColorSpace),BM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Na).join(`
`)),c=sd(c),c=Rm(c,t),c=bm(c,t),f=sd(f),f=Rm(f,t),f=bm(f,t),c=Pm(c),f=Pm(f),t.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,S=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,y=["#define varying in",t.glslVersion===cp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===cp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const w=I+S+c,T=I+y+f,z=Tm(o,o.VERTEX_SHADER,w),L=Tm(o,o.FRAGMENT_SHADER,T);o.attachShader(E,z),o.attachShader(E,L),t.index0AttributeName!==void 0?o.bindAttribLocation(E,0,t.index0AttributeName):t.morphTargets===!0&&o.bindAttribLocation(E,0,"position"),o.linkProgram(E);function U(B){if(s.debug.checkShaderErrors){const J=o.getProgramInfoLog(E).trim(),q=o.getShaderInfoLog(z).trim(),W=o.getShaderInfoLog(L).trim();let se=!0,H=!0;if(o.getProgramParameter(E,o.LINK_STATUS)===!1)if(se=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,E,z,L);else{const te=Cm(o,z,"vertex"),V=Cm(o,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(E,o.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+J+`
`+te+`
`+V)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(q===""||W==="")&&(H=!1);H&&(B.diagnostics={runnable:se,programLog:J,vertexShader:{log:q,prefix:S},fragmentShader:{log:W,prefix:y}})}o.deleteShader(z),o.deleteShader(L),O=new lc(o,E),P=GM(o,E)}let O;this.getUniforms=function(){return O===void 0&&U(this),O};let P;this.getAttributes=function(){return P===void 0&&U(this),P};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=o.getProgramParameter(E,UM)),C},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=NM++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=z,this.fragmentShader=L,this}let t1=0;class n1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,o=this._getShaderStage(t),l=this._getShaderStage(r),c=this._getShaderCacheForMaterial(e);return c.has(o)===!1&&(c.add(o),o.usedTimes++),c.has(l)===!1&&(c.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new i1(e),t.set(e,r)),r}}class i1{constructor(e){this.id=t1++,this.code=e,this.usedTimes=0}}function r1(s,e,t,r,o,l,c){const f=new yp,d=new n1,h=new Set,g=[],m=o.logarithmicDepthBuffer,v=o.vertexTextures;let x=o.precision;const M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(P){return h.add(P),P===0?"uv":`uv${P}`}function S(P,C,B,J,q){const W=J.fog,se=q.geometry,H=P.isMeshStandardMaterial?J.environment:null,te=(P.isMeshStandardMaterial?t:e).get(P.envMap||H),V=te&&te.mapping===El?te.image.height:null,ae=M[P.type];P.precision!==null&&(x=o.getMaxPrecision(P.precision),x!==P.precision&&console.warn("THREE.WebGLProgram.getParameters:",P.precision,"not supported, using",x,"instead."));const Q=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,F=Q!==void 0?Q.length:0;let ie=0;se.morphAttributes.position!==void 0&&(ie=1),se.morphAttributes.normal!==void 0&&(ie=2),se.morphAttributes.color!==void 0&&(ie=3);let Ne,ee,pe,Ee;if(ae){const Ut=$i[ae];Ne=Ut.vertexShader,ee=Ut.fragmentShader}else Ne=P.vertexShader,ee=P.fragmentShader,d.update(P),pe=d.getVertexShaderID(P),Ee=d.getFragmentShaderID(P);const _e=s.getRenderTarget(),Le=s.state.buffers.depth.getReversed(),Be=q.isInstancedMesh===!0,Ce=q.isBatchedMesh===!0,ft=!!P.map,me=!!P.matcap,Me=!!te,N=!!P.aoMap,We=!!P.lightMap,Se=!!P.bumpMap,ve=!!P.normalMap,oe=!!P.displacementMap,$e=!!P.emissiveMap,Ue=!!P.metalnessMap,D=!!P.roughnessMap,R=P.anisotropy>0,K=P.clearcoat>0,fe=P.dispersion>0,xe=P.iridescence>0,de=P.sheen>0,Ke=P.transmission>0,ke=R&&!!P.anisotropyMap,He=K&&!!P.clearcoatMap,qe=K&&!!P.clearcoatNormalMap,Te=K&&!!P.clearcoatRoughnessMap,Ve=xe&&!!P.iridescenceMap,tt=xe&&!!P.iridescenceThicknessMap,st=de&&!!P.sheenColorMap,je=de&&!!P.sheenRoughnessMap,pt=!!P.specularMap,at=!!P.specularColorMap,Rt=!!P.specularIntensityMap,Y=Ke&&!!P.transmissionMap,Oe=Ke&&!!P.thicknessMap,he=!!P.gradientMap,ge=!!P.alphaMap,Fe=P.alphaTest>0,De=!!P.alphaHash,ut=!!P.extensions;let Lt=zr;P.toneMapped&&(_e===null||_e.isXRRenderTarget===!0)&&(Lt=s.toneMapping);const bt={shaderID:ae,shaderType:P.type,shaderName:P.name,vertexShader:Ne,fragmentShader:ee,defines:P.defines,customVertexShaderID:pe,customFragmentShaderID:Ee,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:x,batching:Ce,batchingColor:Ce&&q._colorsTexture!==null,instancing:Be,instancingColor:Be&&q.instanceColor!==null,instancingMorph:Be&&q.morphTexture!==null,supportsVertexTextures:v,outputColorSpace:_e===null?s.outputColorSpace:_e.isXRRenderTarget===!0?_e.texture.colorSpace:co,alphaToCoverage:!!P.alphaToCoverage,map:ft,matcap:me,envMap:Me,envMapMode:Me&&te.mapping,envMapCubeUVHeight:V,aoMap:N,lightMap:We,bumpMap:Se,normalMap:ve,displacementMap:v&&oe,emissiveMap:$e,normalMapObjectSpace:ve&&P.normalMapType===Vv,normalMapTangentSpace:ve&&P.normalMapType===sp,metalnessMap:Ue,roughnessMap:D,anisotropy:R,anisotropyMap:ke,clearcoat:K,clearcoatMap:He,clearcoatNormalMap:qe,clearcoatRoughnessMap:Te,dispersion:fe,iridescence:xe,iridescenceMap:Ve,iridescenceThicknessMap:tt,sheen:de,sheenColorMap:st,sheenRoughnessMap:je,specularMap:pt,specularColorMap:at,specularIntensityMap:Rt,transmission:Ke,transmissionMap:Y,thicknessMap:Oe,gradientMap:he,opaque:P.transparent===!1&&P.blending===no&&P.alphaToCoverage===!1,alphaMap:ge,alphaTest:Fe,alphaHash:De,combine:P.combine,mapUv:ft&&E(P.map.channel),aoMapUv:N&&E(P.aoMap.channel),lightMapUv:We&&E(P.lightMap.channel),bumpMapUv:Se&&E(P.bumpMap.channel),normalMapUv:ve&&E(P.normalMap.channel),displacementMapUv:oe&&E(P.displacementMap.channel),emissiveMapUv:$e&&E(P.emissiveMap.channel),metalnessMapUv:Ue&&E(P.metalnessMap.channel),roughnessMapUv:D&&E(P.roughnessMap.channel),anisotropyMapUv:ke&&E(P.anisotropyMap.channel),clearcoatMapUv:He&&E(P.clearcoatMap.channel),clearcoatNormalMapUv:qe&&E(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&E(P.clearcoatRoughnessMap.channel),iridescenceMapUv:Ve&&E(P.iridescenceMap.channel),iridescenceThicknessMapUv:tt&&E(P.iridescenceThicknessMap.channel),sheenColorMapUv:st&&E(P.sheenColorMap.channel),sheenRoughnessMapUv:je&&E(P.sheenRoughnessMap.channel),specularMapUv:pt&&E(P.specularMap.channel),specularColorMapUv:at&&E(P.specularColorMap.channel),specularIntensityMapUv:Rt&&E(P.specularIntensityMap.channel),transmissionMapUv:Y&&E(P.transmissionMap.channel),thicknessMapUv:Oe&&E(P.thicknessMap.channel),alphaMapUv:ge&&E(P.alphaMap.channel),vertexTangents:!!se.attributes.tangent&&(ve||R),vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!se.attributes.uv&&(ft||ge),fog:!!W,useFog:P.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:P.flatShading===!0,sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:m,reverseDepthBuffer:Le,skinning:q.isSkinnedMesh===!0,morphTargets:se.morphAttributes.position!==void 0,morphNormals:se.morphAttributes.normal!==void 0,morphColors:se.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:ie,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:P.dithering,shadowMapEnabled:s.shadowMap.enabled&&B.length>0,shadowMapType:s.shadowMap.type,toneMapping:Lt,decodeVideoTexture:ft&&P.map.isVideoTexture===!0&&kt.getTransfer(P.map.colorSpace)===Gt,decodeVideoTextureEmissive:$e&&P.emissiveMap.isVideoTexture===!0&&kt.getTransfer(P.emissiveMap.colorSpace)===Gt,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===Gi,flipSided:P.side===Yn,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionClipCullDistance:ut&&P.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ut&&P.extensions.multiDraw===!0||Ce)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()};return bt.vertexUv1s=h.has(1),bt.vertexUv2s=h.has(2),bt.vertexUv3s=h.has(3),h.clear(),bt}function y(P){const C=[];if(P.shaderID?C.push(P.shaderID):(C.push(P.customVertexShaderID),C.push(P.customFragmentShaderID)),P.defines!==void 0)for(const B in P.defines)C.push(B),C.push(P.defines[B]);return P.isRawShaderMaterial===!1&&(I(C,P),w(C,P),C.push(s.outputColorSpace)),C.push(P.customProgramCacheKey),C.join()}function I(P,C){P.push(C.precision),P.push(C.outputColorSpace),P.push(C.envMapMode),P.push(C.envMapCubeUVHeight),P.push(C.mapUv),P.push(C.alphaMapUv),P.push(C.lightMapUv),P.push(C.aoMapUv),P.push(C.bumpMapUv),P.push(C.normalMapUv),P.push(C.displacementMapUv),P.push(C.emissiveMapUv),P.push(C.metalnessMapUv),P.push(C.roughnessMapUv),P.push(C.anisotropyMapUv),P.push(C.clearcoatMapUv),P.push(C.clearcoatNormalMapUv),P.push(C.clearcoatRoughnessMapUv),P.push(C.iridescenceMapUv),P.push(C.iridescenceThicknessMapUv),P.push(C.sheenColorMapUv),P.push(C.sheenRoughnessMapUv),P.push(C.specularMapUv),P.push(C.specularColorMapUv),P.push(C.specularIntensityMapUv),P.push(C.transmissionMapUv),P.push(C.thicknessMapUv),P.push(C.combine),P.push(C.fogExp2),P.push(C.sizeAttenuation),P.push(C.morphTargetsCount),P.push(C.morphAttributeCount),P.push(C.numDirLights),P.push(C.numPointLights),P.push(C.numSpotLights),P.push(C.numSpotLightMaps),P.push(C.numHemiLights),P.push(C.numRectAreaLights),P.push(C.numDirLightShadows),P.push(C.numPointLightShadows),P.push(C.numSpotLightShadows),P.push(C.numSpotLightShadowsWithMaps),P.push(C.numLightProbes),P.push(C.shadowMapType),P.push(C.toneMapping),P.push(C.numClippingPlanes),P.push(C.numClipIntersection),P.push(C.depthPacking)}function w(P,C){f.disableAll(),C.supportsVertexTextures&&f.enable(0),C.instancing&&f.enable(1),C.instancingColor&&f.enable(2),C.instancingMorph&&f.enable(3),C.matcap&&f.enable(4),C.envMap&&f.enable(5),C.normalMapObjectSpace&&f.enable(6),C.normalMapTangentSpace&&f.enable(7),C.clearcoat&&f.enable(8),C.iridescence&&f.enable(9),C.alphaTest&&f.enable(10),C.vertexColors&&f.enable(11),C.vertexAlphas&&f.enable(12),C.vertexUv1s&&f.enable(13),C.vertexUv2s&&f.enable(14),C.vertexUv3s&&f.enable(15),C.vertexTangents&&f.enable(16),C.anisotropy&&f.enable(17),C.alphaHash&&f.enable(18),C.batching&&f.enable(19),C.dispersion&&f.enable(20),C.batchingColor&&f.enable(21),P.push(f.mask),f.disableAll(),C.fog&&f.enable(0),C.useFog&&f.enable(1),C.flatShading&&f.enable(2),C.logarithmicDepthBuffer&&f.enable(3),C.reverseDepthBuffer&&f.enable(4),C.skinning&&f.enable(5),C.morphTargets&&f.enable(6),C.morphNormals&&f.enable(7),C.morphColors&&f.enable(8),C.premultipliedAlpha&&f.enable(9),C.shadowMapEnabled&&f.enable(10),C.doubleSided&&f.enable(11),C.flipSided&&f.enable(12),C.useDepthPacking&&f.enable(13),C.dithering&&f.enable(14),C.transmission&&f.enable(15),C.sheen&&f.enable(16),C.opaque&&f.enable(17),C.pointsUvs&&f.enable(18),C.decodeVideoTexture&&f.enable(19),C.decodeVideoTextureEmissive&&f.enable(20),C.alphaToCoverage&&f.enable(21),P.push(f.mask)}function T(P){const C=M[P.type];let B;if(C){const J=$i[C];B=N_.clone(J.uniforms)}else B=P.uniforms;return B}function z(P,C){let B;for(let J=0,q=g.length;J<q;J++){const W=g[J];if(W.cacheKey===C){B=W,++B.usedTimes;break}}return B===void 0&&(B=new e1(s,C,P,l),g.push(B)),B}function L(P){if(--P.usedTimes===0){const C=g.indexOf(P);g[C]=g[g.length-1],g.pop(),P.destroy()}}function U(P){d.remove(P)}function O(){d.dispose()}return{getParameters:S,getProgramCacheKey:y,getUniforms:T,acquireProgram:z,releaseProgram:L,releaseShaderCache:U,programs:g,dispose:O}}function s1(){let s=new WeakMap;function e(c){return s.has(c)}function t(c){let f=s.get(c);return f===void 0&&(f={},s.set(c,f)),f}function r(c){s.delete(c)}function o(c,f,d){s.get(c)[f]=d}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:l}}function o1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Dm(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Im(){const s=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function c(m,v,x,M,E,S){let y=s[e];return y===void 0?(y={id:m.id,object:m,geometry:v,material:x,groupOrder:M,renderOrder:m.renderOrder,z:E,group:S},s[e]=y):(y.id=m.id,y.object=m,y.geometry=v,y.material=x,y.groupOrder=M,y.renderOrder=m.renderOrder,y.z=E,y.group=S),e++,y}function f(m,v,x,M,E,S){const y=c(m,v,x,M,E,S);x.transmission>0?r.push(y):x.transparent===!0?o.push(y):t.push(y)}function d(m,v,x,M,E,S){const y=c(m,v,x,M,E,S);x.transmission>0?r.unshift(y):x.transparent===!0?o.unshift(y):t.unshift(y)}function h(m,v){t.length>1&&t.sort(m||o1),r.length>1&&r.sort(v||Dm),o.length>1&&o.sort(v||Dm)}function g(){for(let m=e,v=s.length;m<v;m++){const x=s[m];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:f,unshift:d,finish:g,sort:h}}function a1(){let s=new WeakMap;function e(r,o){const l=s.get(r);let c;return l===void 0?(c=new Im,s.set(r,[c])):o>=l.length?(c=new Im,l.push(c)):c=l[o],c}function t(){s=new WeakMap}return{get:e,dispose:t}}function l1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new G,color:new xt};break;case"SpotLight":t={position:new G,direction:new G,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new xt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":t={color:new xt,position:new G,halfWidth:new G,halfHeight:new G};break}return s[e.id]=t,t}}}function c1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let u1=0;function f1(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function d1(s){const e=new l1,t=c1(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)r.probe.push(new G);const o=new G,l=new Jt,c=new Jt;function f(h){let g=0,m=0,v=0;for(let P=0;P<9;P++)r.probe[P].set(0,0,0);let x=0,M=0,E=0,S=0,y=0,I=0,w=0,T=0,z=0,L=0,U=0;h.sort(f1);for(let P=0,C=h.length;P<C;P++){const B=h[P],J=B.color,q=B.intensity,W=B.distance,se=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)g+=J.r*q,m+=J.g*q,v+=J.b*q;else if(B.isLightProbe){for(let H=0;H<9;H++)r.probe[H].addScaledVector(B.sh.coefficients[H],q);U++}else if(B.isDirectionalLight){const H=e.get(B);if(H.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const te=B.shadow,V=t.get(B);V.shadowIntensity=te.intensity,V.shadowBias=te.bias,V.shadowNormalBias=te.normalBias,V.shadowRadius=te.radius,V.shadowMapSize=te.mapSize,r.directionalShadow[x]=V,r.directionalShadowMap[x]=se,r.directionalShadowMatrix[x]=B.shadow.matrix,I++}r.directional[x]=H,x++}else if(B.isSpotLight){const H=e.get(B);H.position.setFromMatrixPosition(B.matrixWorld),H.color.copy(J).multiplyScalar(q),H.distance=W,H.coneCos=Math.cos(B.angle),H.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),H.decay=B.decay,r.spot[E]=H;const te=B.shadow;if(B.map&&(r.spotLightMap[z]=B.map,z++,te.updateMatrices(B),B.castShadow&&L++),r.spotLightMatrix[E]=te.matrix,B.castShadow){const V=t.get(B);V.shadowIntensity=te.intensity,V.shadowBias=te.bias,V.shadowNormalBias=te.normalBias,V.shadowRadius=te.radius,V.shadowMapSize=te.mapSize,r.spotShadow[E]=V,r.spotShadowMap[E]=se,T++}E++}else if(B.isRectAreaLight){const H=e.get(B);H.color.copy(J).multiplyScalar(q),H.halfWidth.set(B.width*.5,0,0),H.halfHeight.set(0,B.height*.5,0),r.rectArea[S]=H,S++}else if(B.isPointLight){const H=e.get(B);if(H.color.copy(B.color).multiplyScalar(B.intensity),H.distance=B.distance,H.decay=B.decay,B.castShadow){const te=B.shadow,V=t.get(B);V.shadowIntensity=te.intensity,V.shadowBias=te.bias,V.shadowNormalBias=te.normalBias,V.shadowRadius=te.radius,V.shadowMapSize=te.mapSize,V.shadowCameraNear=te.camera.near,V.shadowCameraFar=te.camera.far,r.pointShadow[M]=V,r.pointShadowMap[M]=se,r.pointShadowMatrix[M]=B.shadow.matrix,w++}r.point[M]=H,M++}else if(B.isHemisphereLight){const H=e.get(B);H.skyColor.copy(B.color).multiplyScalar(q),H.groundColor.copy(B.groundColor).multiplyScalar(q),r.hemi[y]=H,y++}}S>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ge.LTC_FLOAT_1,r.rectAreaLTC2=Ge.LTC_FLOAT_2):(r.rectAreaLTC1=Ge.LTC_HALF_1,r.rectAreaLTC2=Ge.LTC_HALF_2)),r.ambient[0]=g,r.ambient[1]=m,r.ambient[2]=v;const O=r.hash;(O.directionalLength!==x||O.pointLength!==M||O.spotLength!==E||O.rectAreaLength!==S||O.hemiLength!==y||O.numDirectionalShadows!==I||O.numPointShadows!==w||O.numSpotShadows!==T||O.numSpotMaps!==z||O.numLightProbes!==U)&&(r.directional.length=x,r.spot.length=E,r.rectArea.length=S,r.point.length=M,r.hemi.length=y,r.directionalShadow.length=I,r.directionalShadowMap.length=I,r.pointShadow.length=w,r.pointShadowMap.length=w,r.spotShadow.length=T,r.spotShadowMap.length=T,r.directionalShadowMatrix.length=I,r.pointShadowMatrix.length=w,r.spotLightMatrix.length=T+z-L,r.spotLightMap.length=z,r.numSpotLightShadowsWithMaps=L,r.numLightProbes=U,O.directionalLength=x,O.pointLength=M,O.spotLength=E,O.rectAreaLength=S,O.hemiLength=y,O.numDirectionalShadows=I,O.numPointShadows=w,O.numSpotShadows=T,O.numSpotMaps=z,O.numLightProbes=U,r.version=u1++)}function d(h,g){let m=0,v=0,x=0,M=0,E=0;const S=g.matrixWorldInverse;for(let y=0,I=h.length;y<I;y++){const w=h[y];if(w.isDirectionalLight){const T=r.directional[m];T.direction.setFromMatrixPosition(w.matrixWorld),o.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(o),T.direction.transformDirection(S),m++}else if(w.isSpotLight){const T=r.spot[x];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(S),T.direction.setFromMatrixPosition(w.matrixWorld),o.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(o),T.direction.transformDirection(S),x++}else if(w.isRectAreaLight){const T=r.rectArea[M];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(S),c.identity(),l.copy(w.matrixWorld),l.premultiply(S),c.extractRotation(l),T.halfWidth.set(w.width*.5,0,0),T.halfHeight.set(0,w.height*.5,0),T.halfWidth.applyMatrix4(c),T.halfHeight.applyMatrix4(c),M++}else if(w.isPointLight){const T=r.point[v];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(S),v++}else if(w.isHemisphereLight){const T=r.hemi[E];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(S),E++}}}return{setup:f,setupView:d,state:r}}function Um(s){const e=new d1(s),t=[],r=[];function o(g){h.camera=g,t.length=0,r.length=0}function l(g){t.push(g)}function c(g){r.push(g)}function f(){e.setup(t)}function d(g){e.setupView(t,g)}const h={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:o,state:h,setupLights:f,setupLightsView:d,pushLight:l,pushShadow:c}}function h1(s){let e=new WeakMap;function t(o,l=0){const c=e.get(o);let f;return c===void 0?(f=new Um(s),e.set(o,[f])):l>=c.length?(f=new Um(s),c.push(f)):f=c[l],f}function r(){e=new WeakMap}return{get:t,dispose:r}}const p1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function g1(s,e,t){let r=new If;const o=new be,l=new be,c=new Wt,f=new _x({depthPacking:Hv}),d=new xx,h={},g=t.maxTextureSize,m={[Or]:Yn,[Yn]:Or,[Gi]:Gi},v=new _r({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:p1,fragmentShader:m1}),x=v.clone();x.defines.HORIZONTAL_PASS=1;const M=new $n;M.setAttribute("position",new ji(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new Pe(M,v),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gh;let y=this.type;this.render=function(L,U,O){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||L.length===0)return;const P=s.getRenderTarget(),C=s.getActiveCubeFace(),B=s.getActiveMipmapLevel(),J=s.state;J.setBlending(kr),J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);const q=y!==ar&&this.type===ar,W=y===ar&&this.type!==ar;for(let se=0,H=L.length;se<H;se++){const te=L[se],V=te.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",te,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;o.copy(V.mapSize);const ae=V.getFrameExtents();if(o.multiply(ae),l.copy(V.mapSize),(o.x>g||o.y>g)&&(o.x>g&&(l.x=Math.floor(g/ae.x),o.x=l.x*ae.x,V.mapSize.x=l.x),o.y>g&&(l.y=Math.floor(g/ae.y),o.y=l.y*ae.y,V.mapSize.y=l.y)),V.map===null||q===!0||W===!0){const F=this.type!==ar?{minFilter:wi,magFilter:wi}:{};V.map!==null&&V.map.dispose(),V.map=new Es(o.x,o.y,F),V.map.texture.name=te.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();const Q=V.getViewportCount();for(let F=0;F<Q;F++){const ie=V.getViewport(F);c.set(l.x*ie.x,l.y*ie.y,l.x*ie.z,l.y*ie.w),J.viewport(c),V.updateMatrices(te,F),r=V.getFrustum(),T(U,O,V.camera,te,this.type)}V.isPointLightShadow!==!0&&this.type===ar&&I(V,O),V.needsUpdate=!1}y=this.type,S.needsUpdate=!1,s.setRenderTarget(P,C,B)};function I(L,U){const O=e.update(E);v.defines.VSM_SAMPLES!==L.blurSamples&&(v.defines.VSM_SAMPLES=L.blurSamples,x.defines.VSM_SAMPLES=L.blurSamples,v.needsUpdate=!0,x.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new Es(o.x,o.y)),v.uniforms.shadow_pass.value=L.map.texture,v.uniforms.resolution.value=L.mapSize,v.uniforms.radius.value=L.radius,s.setRenderTarget(L.mapPass),s.clear(),s.renderBufferDirect(U,null,O,v,E,null),x.uniforms.shadow_pass.value=L.mapPass.texture,x.uniforms.resolution.value=L.mapSize,x.uniforms.radius.value=L.radius,s.setRenderTarget(L.map),s.clear(),s.renderBufferDirect(U,null,O,x,E,null)}function w(L,U,O,P){let C=null;const B=O.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(B!==void 0)C=B;else if(C=O.isPointLight===!0?d:f,s.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0){const J=C.uuid,q=U.uuid;let W=h[J];W===void 0&&(W={},h[J]=W);let se=W[q];se===void 0&&(se=C.clone(),W[q]=se,U.addEventListener("dispose",z)),C=se}if(C.visible=U.visible,C.wireframe=U.wireframe,P===ar?C.side=U.shadowSide!==null?U.shadowSide:U.side:C.side=U.shadowSide!==null?U.shadowSide:m[U.side],C.alphaMap=U.alphaMap,C.alphaTest=U.alphaTest,C.map=U.map,C.clipShadows=U.clipShadows,C.clippingPlanes=U.clippingPlanes,C.clipIntersection=U.clipIntersection,C.displacementMap=U.displacementMap,C.displacementScale=U.displacementScale,C.displacementBias=U.displacementBias,C.wireframeLinewidth=U.wireframeLinewidth,C.linewidth=U.linewidth,O.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const J=s.properties.get(C);J.light=O}return C}function T(L,U,O,P,C){if(L.visible===!1)return;if(L.layers.test(U.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&C===ar)&&(!L.frustumCulled||r.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,L.matrixWorld);const q=e.update(L),W=L.material;if(Array.isArray(W)){const se=q.groups;for(let H=0,te=se.length;H<te;H++){const V=se[H],ae=W[V.materialIndex];if(ae&&ae.visible){const Q=w(L,ae,P,C);L.onBeforeShadow(s,L,U,O,q,Q,V),s.renderBufferDirect(O,null,q,Q,L,V),L.onAfterShadow(s,L,U,O,q,Q,V)}}}else if(W.visible){const se=w(L,W,P,C);L.onBeforeShadow(s,L,U,O,q,se,null),s.renderBufferDirect(O,null,q,se,L,null),L.onAfterShadow(s,L,U,O,q,se,null)}}const J=L.children;for(let q=0,W=J.length;q<W;q++)T(J[q],U,O,P,C)}function z(L){L.target.removeEventListener("dispose",z);for(const O in h){const P=h[O],C=L.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}const v1={[yu]:Su,[Mu]:Tu,[wu]:Au,[io]:Eu,[Su]:yu,[Tu]:Mu,[Au]:wu,[Eu]:io};function _1(s,e){function t(){let Y=!1;const Oe=new Wt;let he=null;const ge=new Wt(0,0,0,0);return{setMask:function(Fe){he!==Fe&&!Y&&(s.colorMask(Fe,Fe,Fe,Fe),he=Fe)},setLocked:function(Fe){Y=Fe},setClear:function(Fe,De,ut,Lt,bt){bt===!0&&(Fe*=Lt,De*=Lt,ut*=Lt),Oe.set(Fe,De,ut,Lt),ge.equals(Oe)===!1&&(s.clearColor(Fe,De,ut,Lt),ge.copy(Oe))},reset:function(){Y=!1,he=null,ge.set(-1,0,0,0)}}}function r(){let Y=!1,Oe=!1,he=null,ge=null,Fe=null;return{setReversed:function(De){if(Oe!==De){const ut=e.get("EXT_clip_control");Oe?ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.ZERO_TO_ONE_EXT):ut.clipControlEXT(ut.LOWER_LEFT_EXT,ut.NEGATIVE_ONE_TO_ONE_EXT);const Lt=Fe;Fe=null,this.setClear(Lt)}Oe=De},getReversed:function(){return Oe},setTest:function(De){De?_e(s.DEPTH_TEST):Le(s.DEPTH_TEST)},setMask:function(De){he!==De&&!Y&&(s.depthMask(De),he=De)},setFunc:function(De){if(Oe&&(De=v1[De]),ge!==De){switch(De){case yu:s.depthFunc(s.NEVER);break;case Su:s.depthFunc(s.ALWAYS);break;case Mu:s.depthFunc(s.LESS);break;case io:s.depthFunc(s.LEQUAL);break;case wu:s.depthFunc(s.EQUAL);break;case Eu:s.depthFunc(s.GEQUAL);break;case Tu:s.depthFunc(s.GREATER);break;case Au:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ge=De}},setLocked:function(De){Y=De},setClear:function(De){Fe!==De&&(Oe&&(De=1-De),s.clearDepth(De),Fe=De)},reset:function(){Y=!1,he=null,ge=null,Fe=null,Oe=!1}}}function o(){let Y=!1,Oe=null,he=null,ge=null,Fe=null,De=null,ut=null,Lt=null,bt=null;return{setTest:function(Ut){Y||(Ut?_e(s.STENCIL_TEST):Le(s.STENCIL_TEST))},setMask:function(Ut){Oe!==Ut&&!Y&&(s.stencilMask(Ut),Oe=Ut)},setFunc:function(Ut,Mn,wn){(he!==Ut||ge!==Mn||Fe!==wn)&&(s.stencilFunc(Ut,Mn,wn),he=Ut,ge=Mn,Fe=wn)},setOp:function(Ut,Mn,wn){(De!==Ut||ut!==Mn||Lt!==wn)&&(s.stencilOp(Ut,Mn,wn),De=Ut,ut=Mn,Lt=wn)},setLocked:function(Ut){Y=Ut},setClear:function(Ut){bt!==Ut&&(s.clearStencil(Ut),bt=Ut)},reset:function(){Y=!1,Oe=null,he=null,ge=null,Fe=null,De=null,ut=null,Lt=null,bt=null}}}const l=new t,c=new r,f=new o,d=new WeakMap,h=new WeakMap;let g={},m={},v=new WeakMap,x=[],M=null,E=!1,S=null,y=null,I=null,w=null,T=null,z=null,L=null,U=new xt(0,0,0),O=0,P=!1,C=null,B=null,J=null,q=null,W=null;const se=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,te=0;const V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(te=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=te>=1):V.indexOf("OpenGL ES")!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=te>=2);let ae=null,Q={};const F=s.getParameter(s.SCISSOR_BOX),ie=s.getParameter(s.VIEWPORT),Ne=new Wt().fromArray(F),ee=new Wt().fromArray(ie);function pe(Y,Oe,he,ge){const Fe=new Uint8Array(4),De=s.createTexture();s.bindTexture(Y,De),s.texParameteri(Y,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(Y,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ut=0;ut<he;ut++)Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY?s.texImage3D(Oe,0,s.RGBA,1,1,ge,0,s.RGBA,s.UNSIGNED_BYTE,Fe):s.texImage2D(Oe+ut,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Fe);return De}const Ee={};Ee[s.TEXTURE_2D]=pe(s.TEXTURE_2D,s.TEXTURE_2D,1),Ee[s.TEXTURE_CUBE_MAP]=pe(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[s.TEXTURE_2D_ARRAY]=pe(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ee[s.TEXTURE_3D]=pe(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),c.setClear(1),f.setClear(0),_e(s.DEPTH_TEST),c.setFunc(io),Se(!1),ve(Vh),_e(s.CULL_FACE),N(kr);function _e(Y){g[Y]!==!0&&(s.enable(Y),g[Y]=!0)}function Le(Y){g[Y]!==!1&&(s.disable(Y),g[Y]=!1)}function Be(Y,Oe){return m[Y]!==Oe?(s.bindFramebuffer(Y,Oe),m[Y]=Oe,Y===s.DRAW_FRAMEBUFFER&&(m[s.FRAMEBUFFER]=Oe),Y===s.FRAMEBUFFER&&(m[s.DRAW_FRAMEBUFFER]=Oe),!0):!1}function Ce(Y,Oe){let he=x,ge=!1;if(Y){he=v.get(Oe),he===void 0&&(he=[],v.set(Oe,he));const Fe=Y.textures;if(he.length!==Fe.length||he[0]!==s.COLOR_ATTACHMENT0){for(let De=0,ut=Fe.length;De<ut;De++)he[De]=s.COLOR_ATTACHMENT0+De;he.length=Fe.length,ge=!0}}else he[0]!==s.BACK&&(he[0]=s.BACK,ge=!0);ge&&s.drawBuffers(he)}function ft(Y){return M!==Y?(s.useProgram(Y),M=Y,!0):!1}const me={[ys]:s.FUNC_ADD,[pv]:s.FUNC_SUBTRACT,[mv]:s.FUNC_REVERSE_SUBTRACT};me[gv]=s.MIN,me[vv]=s.MAX;const Me={[_v]:s.ZERO,[xv]:s.ONE,[yv]:s.SRC_COLOR,[_u]:s.SRC_ALPHA,[Av]:s.SRC_ALPHA_SATURATE,[Ev]:s.DST_COLOR,[Mv]:s.DST_ALPHA,[Sv]:s.ONE_MINUS_SRC_COLOR,[xu]:s.ONE_MINUS_SRC_ALPHA,[Tv]:s.ONE_MINUS_DST_COLOR,[wv]:s.ONE_MINUS_DST_ALPHA,[Cv]:s.CONSTANT_COLOR,[Rv]:s.ONE_MINUS_CONSTANT_COLOR,[bv]:s.CONSTANT_ALPHA,[Pv]:s.ONE_MINUS_CONSTANT_ALPHA};function N(Y,Oe,he,ge,Fe,De,ut,Lt,bt,Ut){if(Y===kr){E===!0&&(Le(s.BLEND),E=!1);return}if(E===!1&&(_e(s.BLEND),E=!0),Y!==hv){if(Y!==S||Ut!==P){if((y!==ys||T!==ys)&&(s.blendEquation(s.FUNC_ADD),y=ys,T=ys),Ut)switch(Y){case no:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wh:s.blendFunc(s.ONE,s.ONE);break;case Xh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case qh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case no:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Wh:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Xh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case qh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}I=null,w=null,z=null,L=null,U.set(0,0,0),O=0,S=Y,P=Ut}return}Fe=Fe||Oe,De=De||he,ut=ut||ge,(Oe!==y||Fe!==T)&&(s.blendEquationSeparate(me[Oe],me[Fe]),y=Oe,T=Fe),(he!==I||ge!==w||De!==z||ut!==L)&&(s.blendFuncSeparate(Me[he],Me[ge],Me[De],Me[ut]),I=he,w=ge,z=De,L=ut),(Lt.equals(U)===!1||bt!==O)&&(s.blendColor(Lt.r,Lt.g,Lt.b,bt),U.copy(Lt),O=bt),S=Y,P=!1}function We(Y,Oe){Y.side===Gi?Le(s.CULL_FACE):_e(s.CULL_FACE);let he=Y.side===Yn;Oe&&(he=!he),Se(he),Y.blending===no&&Y.transparent===!1?N(kr):N(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),c.setFunc(Y.depthFunc),c.setTest(Y.depthTest),c.setMask(Y.depthWrite),l.setMask(Y.colorWrite);const ge=Y.stencilWrite;f.setTest(ge),ge&&(f.setMask(Y.stencilWriteMask),f.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),f.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),$e(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?_e(s.SAMPLE_ALPHA_TO_COVERAGE):Le(s.SAMPLE_ALPHA_TO_COVERAGE)}function Se(Y){C!==Y&&(Y?s.frontFace(s.CW):s.frontFace(s.CCW),C=Y)}function ve(Y){Y!==fv?(_e(s.CULL_FACE),Y!==B&&(Y===Vh?s.cullFace(s.BACK):Y===dv?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Le(s.CULL_FACE),B=Y}function oe(Y){Y!==J&&(H&&s.lineWidth(Y),J=Y)}function $e(Y,Oe,he){Y?(_e(s.POLYGON_OFFSET_FILL),(q!==Oe||W!==he)&&(s.polygonOffset(Oe,he),q=Oe,W=he)):Le(s.POLYGON_OFFSET_FILL)}function Ue(Y){Y?_e(s.SCISSOR_TEST):Le(s.SCISSOR_TEST)}function D(Y){Y===void 0&&(Y=s.TEXTURE0+se-1),ae!==Y&&(s.activeTexture(Y),ae=Y)}function R(Y,Oe,he){he===void 0&&(ae===null?he=s.TEXTURE0+se-1:he=ae);let ge=Q[he];ge===void 0&&(ge={type:void 0,texture:void 0},Q[he]=ge),(ge.type!==Y||ge.texture!==Oe)&&(ae!==he&&(s.activeTexture(he),ae=he),s.bindTexture(Y,Oe||Ee[Y]),ge.type=Y,ge.texture=Oe)}function K(){const Y=Q[ae];Y!==void 0&&Y.type!==void 0&&(s.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function fe(){try{s.compressedTexImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function xe(){try{s.compressedTexImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function de(){try{s.texSubImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ke(){try{s.texSubImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ke(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function He(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function qe(){try{s.texStorage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Te(){try{s.texStorage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ve(){try{s.texImage2D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function tt(){try{s.texImage3D.apply(s,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function st(Y){Ne.equals(Y)===!1&&(s.scissor(Y.x,Y.y,Y.z,Y.w),Ne.copy(Y))}function je(Y){ee.equals(Y)===!1&&(s.viewport(Y.x,Y.y,Y.z,Y.w),ee.copy(Y))}function pt(Y,Oe){let he=h.get(Oe);he===void 0&&(he=new WeakMap,h.set(Oe,he));let ge=he.get(Y);ge===void 0&&(ge=s.getUniformBlockIndex(Oe,Y.name),he.set(Y,ge))}function at(Y,Oe){const ge=h.get(Oe).get(Y);d.get(Oe)!==ge&&(s.uniformBlockBinding(Oe,ge,Y.__bindingPointIndex),d.set(Oe,ge))}function Rt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),c.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),g={},ae=null,Q={},m={},v=new WeakMap,x=[],M=null,E=!1,S=null,y=null,I=null,w=null,T=null,z=null,L=null,U=new xt(0,0,0),O=0,P=!1,C=null,B=null,J=null,q=null,W=null,Ne.set(0,0,s.canvas.width,s.canvas.height),ee.set(0,0,s.canvas.width,s.canvas.height),l.reset(),c.reset(),f.reset()}return{buffers:{color:l,depth:c,stencil:f},enable:_e,disable:Le,bindFramebuffer:Be,drawBuffers:Ce,useProgram:ft,setBlending:N,setMaterial:We,setFlipSided:Se,setCullFace:ve,setLineWidth:oe,setPolygonOffset:$e,setScissorTest:Ue,activeTexture:D,bindTexture:R,unbindTexture:K,compressedTexImage2D:fe,compressedTexImage3D:xe,texImage2D:Ve,texImage3D:tt,updateUBOMapping:pt,uniformBlockBinding:at,texStorage2D:qe,texStorage3D:Te,texSubImage2D:de,texSubImage3D:Ke,compressedTexSubImage2D:ke,compressedTexSubImage3D:He,scissor:st,viewport:je,reset:Rt}}function x1(s,e,t,r,o,l,c){const f=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new be,g=new WeakMap;let m;const v=new WeakMap;let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(D,R){return x?new OffscreenCanvas(D,R):xa("canvas")}function E(D,R,K){let fe=1;const xe=Ue(D);if((xe.width>K||xe.height>K)&&(fe=K/Math.max(xe.width,xe.height)),fe<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const de=Math.floor(fe*xe.width),Ke=Math.floor(fe*xe.height);m===void 0&&(m=M(de,Ke));const ke=R?M(de,Ke):m;return ke.width=de,ke.height=Ke,ke.getContext("2d").drawImage(D,0,0,de,Ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+xe.width+"x"+xe.height+") to ("+de+"x"+Ke+")."),ke}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+xe.width+"x"+xe.height+")."),D;return D}function S(D){return D.generateMipmaps}function y(D){s.generateMipmap(D)}function I(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(D,R,K,fe,xe=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let de=R;if(R===s.RED&&(K===s.FLOAT&&(de=s.R32F),K===s.HALF_FLOAT&&(de=s.R16F),K===s.UNSIGNED_BYTE&&(de=s.R8)),R===s.RED_INTEGER&&(K===s.UNSIGNED_BYTE&&(de=s.R8UI),K===s.UNSIGNED_SHORT&&(de=s.R16UI),K===s.UNSIGNED_INT&&(de=s.R32UI),K===s.BYTE&&(de=s.R8I),K===s.SHORT&&(de=s.R16I),K===s.INT&&(de=s.R32I)),R===s.RG&&(K===s.FLOAT&&(de=s.RG32F),K===s.HALF_FLOAT&&(de=s.RG16F),K===s.UNSIGNED_BYTE&&(de=s.RG8)),R===s.RG_INTEGER&&(K===s.UNSIGNED_BYTE&&(de=s.RG8UI),K===s.UNSIGNED_SHORT&&(de=s.RG16UI),K===s.UNSIGNED_INT&&(de=s.RG32UI),K===s.BYTE&&(de=s.RG8I),K===s.SHORT&&(de=s.RG16I),K===s.INT&&(de=s.RG32I)),R===s.RGB_INTEGER&&(K===s.UNSIGNED_BYTE&&(de=s.RGB8UI),K===s.UNSIGNED_SHORT&&(de=s.RGB16UI),K===s.UNSIGNED_INT&&(de=s.RGB32UI),K===s.BYTE&&(de=s.RGB8I),K===s.SHORT&&(de=s.RGB16I),K===s.INT&&(de=s.RGB32I)),R===s.RGBA_INTEGER&&(K===s.UNSIGNED_BYTE&&(de=s.RGBA8UI),K===s.UNSIGNED_SHORT&&(de=s.RGBA16UI),K===s.UNSIGNED_INT&&(de=s.RGBA32UI),K===s.BYTE&&(de=s.RGBA8I),K===s.SHORT&&(de=s.RGBA16I),K===s.INT&&(de=s.RGBA32I)),R===s.RGB&&K===s.UNSIGNED_INT_5_9_9_9_REV&&(de=s.RGB9_E5),R===s.RGBA){const Ke=xe?Ll:kt.getTransfer(fe);K===s.FLOAT&&(de=s.RGBA32F),K===s.HALF_FLOAT&&(de=s.RGBA16F),K===s.UNSIGNED_BYTE&&(de=Ke===Gt?s.SRGB8_ALPHA8:s.RGBA8),K===s.UNSIGNED_SHORT_4_4_4_4&&(de=s.RGBA4),K===s.UNSIGNED_SHORT_5_5_5_1&&(de=s.RGB5_A1)}return(de===s.R16F||de===s.R32F||de===s.RG16F||de===s.RG32F||de===s.RGBA16F||de===s.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function T(D,R){let K;return D?R===null||R===Ms||R===oo?K=s.DEPTH24_STENCIL8:R===ur?K=s.DEPTH32F_STENCIL8:R===ma&&(K=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ms||R===oo?K=s.DEPTH_COMPONENT24:R===ur?K=s.DEPTH_COMPONENT32F:R===ma&&(K=s.DEPTH_COMPONENT16),K}function z(D,R){return S(D)===!0||D.isFramebufferTexture&&D.minFilter!==wi&&D.minFilter!==Xi?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function L(D){const R=D.target;R.removeEventListener("dispose",L),O(R),R.isVideoTexture&&g.delete(R)}function U(D){const R=D.target;R.removeEventListener("dispose",U),C(R)}function O(D){const R=r.get(D);if(R.__webglInit===void 0)return;const K=D.source,fe=v.get(K);if(fe){const xe=fe[R.__cacheKey];xe.usedTimes--,xe.usedTimes===0&&P(D),Object.keys(fe).length===0&&v.delete(K)}r.remove(D)}function P(D){const R=r.get(D);s.deleteTexture(R.__webglTexture);const K=D.source,fe=v.get(K);delete fe[R.__cacheKey],c.memory.textures--}function C(D){const R=r.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),r.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let fe=0;fe<6;fe++){if(Array.isArray(R.__webglFramebuffer[fe]))for(let xe=0;xe<R.__webglFramebuffer[fe].length;xe++)s.deleteFramebuffer(R.__webglFramebuffer[fe][xe]);else s.deleteFramebuffer(R.__webglFramebuffer[fe]);R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer[fe])}else{if(Array.isArray(R.__webglFramebuffer))for(let fe=0;fe<R.__webglFramebuffer.length;fe++)s.deleteFramebuffer(R.__webglFramebuffer[fe]);else s.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&s.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&s.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let fe=0;fe<R.__webglColorRenderbuffer.length;fe++)R.__webglColorRenderbuffer[fe]&&s.deleteRenderbuffer(R.__webglColorRenderbuffer[fe]);R.__webglDepthRenderbuffer&&s.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const K=D.textures;for(let fe=0,xe=K.length;fe<xe;fe++){const de=r.get(K[fe]);de.__webglTexture&&(s.deleteTexture(de.__webglTexture),c.memory.textures--),r.remove(K[fe])}r.remove(D)}let B=0;function J(){B=0}function q(){const D=B;return D>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+o.maxTextures),B+=1,D}function W(D){const R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function se(D,R){const K=r.get(D);if(D.isVideoTexture&&oe(D),D.isRenderTargetTexture===!1&&D.version>0&&K.__version!==D.version){const fe=D.image;if(fe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(K,D,R);return}}t.bindTexture(s.TEXTURE_2D,K.__webglTexture,s.TEXTURE0+R)}function H(D,R){const K=r.get(D);if(D.version>0&&K.__version!==D.version){ee(K,D,R);return}t.bindTexture(s.TEXTURE_2D_ARRAY,K.__webglTexture,s.TEXTURE0+R)}function te(D,R){const K=r.get(D);if(D.version>0&&K.__version!==D.version){ee(K,D,R);return}t.bindTexture(s.TEXTURE_3D,K.__webglTexture,s.TEXTURE0+R)}function V(D,R){const K=r.get(D);if(D.version>0&&K.__version!==D.version){pe(K,D,R);return}t.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture,s.TEXTURE0+R)}const ae={[Wi]:s.REPEAT,[lr]:s.CLAMP_TO_EDGE,[Pu]:s.MIRRORED_REPEAT},Q={[wi]:s.NEAREST,[zv]:s.NEAREST_MIPMAP_NEAREST,[Tl]:s.NEAREST_MIPMAP_LINEAR,[Xi]:s.LINEAR,[Lu]:s.LINEAR_MIPMAP_NEAREST,[Ss]:s.LINEAR_MIPMAP_LINEAR},F={[Gv]:s.NEVER,[$v]:s.ALWAYS,[Wv]:s.LESS,[ap]:s.LEQUAL,[Xv]:s.EQUAL,[Yv]:s.GEQUAL,[qv]:s.GREATER,[jv]:s.NOTEQUAL};function ie(D,R){if(R.type===ur&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Xi||R.magFilter===Lu||R.magFilter===Tl||R.magFilter===Ss||R.minFilter===Xi||R.minFilter===Lu||R.minFilter===Tl||R.minFilter===Ss)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,ae[R.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,ae[R.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,ae[R.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,Q[R.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,Q[R.minFilter]),R.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,F[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===wi||R.minFilter!==Tl&&R.minFilter!==Ss||R.type===ur&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||r.get(R).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,o.getMaxAnisotropy())),r.get(R).__currentAnisotropy=R.anisotropy}}}function Ne(D,R){let K=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",L));const fe=R.source;let xe=v.get(fe);xe===void 0&&(xe={},v.set(fe,xe));const de=W(R);if(de!==D.__cacheKey){xe[de]===void 0&&(xe[de]={texture:s.createTexture(),usedTimes:0},c.memory.textures++,K=!0),xe[de].usedTimes++;const Ke=xe[D.__cacheKey];Ke!==void 0&&(xe[D.__cacheKey].usedTimes--,Ke.usedTimes===0&&P(R)),D.__cacheKey=de,D.__webglTexture=xe[de].texture}return K}function ee(D,R,K){let fe=s.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(fe=s.TEXTURE_2D_ARRAY),R.isData3DTexture&&(fe=s.TEXTURE_3D);const xe=Ne(D,R),de=R.source;t.bindTexture(fe,D.__webglTexture,s.TEXTURE0+K);const Ke=r.get(de);if(de.version!==Ke.__version||xe===!0){t.activeTexture(s.TEXTURE0+K);const ke=kt.getPrimaries(kt.workingColorSpace),He=R.colorSpace===Br?null:kt.getPrimaries(R.colorSpace),qe=R.colorSpace===Br||ke===He?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let Te=E(R.image,!1,o.maxTextureSize);Te=$e(R,Te);const Ve=l.convert(R.format,R.colorSpace),tt=l.convert(R.type);let st=w(R.internalFormat,Ve,tt,R.colorSpace,R.isVideoTexture);ie(fe,R);let je;const pt=R.mipmaps,at=R.isVideoTexture!==!0,Rt=Ke.__version===void 0||xe===!0,Y=de.dataReady,Oe=z(R,Te);if(R.isDepthTexture)st=T(R.format===lo,R.type),Rt&&(at?t.texStorage2D(s.TEXTURE_2D,1,st,Te.width,Te.height):t.texImage2D(s.TEXTURE_2D,0,st,Te.width,Te.height,0,Ve,tt,null));else if(R.isDataTexture)if(pt.length>0){at&&Rt&&t.texStorage2D(s.TEXTURE_2D,Oe,st,pt[0].width,pt[0].height);for(let he=0,ge=pt.length;he<ge;he++)je=pt[he],at?Y&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,je.width,je.height,Ve,tt,je.data):t.texImage2D(s.TEXTURE_2D,he,st,je.width,je.height,0,Ve,tt,je.data);R.generateMipmaps=!1}else at?(Rt&&t.texStorage2D(s.TEXTURE_2D,Oe,st,Te.width,Te.height),Y&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Te.width,Te.height,Ve,tt,Te.data)):t.texImage2D(s.TEXTURE_2D,0,st,Te.width,Te.height,0,Ve,tt,Te.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){at&&Rt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Oe,st,pt[0].width,pt[0].height,Te.depth);for(let he=0,ge=pt.length;he<ge;he++)if(je=pt[he],R.format!==Ei)if(Ve!==null)if(at){if(Y)if(R.layerUpdates.size>0){const Fe=sm(je.width,je.height,R.format,R.type);for(const De of R.layerUpdates){const ut=je.data.subarray(De*Fe/je.data.BYTES_PER_ELEMENT,(De+1)*Fe/je.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,De,je.width,je.height,1,Ve,ut)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,je.width,je.height,Te.depth,Ve,je.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,he,st,je.width,je.height,Te.depth,0,je.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?Y&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,he,0,0,0,je.width,je.height,Te.depth,Ve,tt,je.data):t.texImage3D(s.TEXTURE_2D_ARRAY,he,st,je.width,je.height,Te.depth,0,Ve,tt,je.data)}else{at&&Rt&&t.texStorage2D(s.TEXTURE_2D,Oe,st,pt[0].width,pt[0].height);for(let he=0,ge=pt.length;he<ge;he++)je=pt[he],R.format!==Ei?Ve!==null?at?Y&&t.compressedTexSubImage2D(s.TEXTURE_2D,he,0,0,je.width,je.height,Ve,je.data):t.compressedTexImage2D(s.TEXTURE_2D,he,st,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?Y&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,je.width,je.height,Ve,tt,je.data):t.texImage2D(s.TEXTURE_2D,he,st,je.width,je.height,0,Ve,tt,je.data)}else if(R.isDataArrayTexture)if(at){if(Rt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Oe,st,Te.width,Te.height,Te.depth),Y)if(R.layerUpdates.size>0){const he=sm(Te.width,Te.height,R.format,R.type);for(const ge of R.layerUpdates){const Fe=Te.data.subarray(ge*he/Te.data.BYTES_PER_ELEMENT,(ge+1)*he/Te.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ge,Te.width,Te.height,1,Ve,tt,Fe)}R.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Te.width,Te.height,Te.depth,Ve,tt,Te.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,st,Te.width,Te.height,Te.depth,0,Ve,tt,Te.data);else if(R.isData3DTexture)at?(Rt&&t.texStorage3D(s.TEXTURE_3D,Oe,st,Te.width,Te.height,Te.depth),Y&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Te.width,Te.height,Te.depth,Ve,tt,Te.data)):t.texImage3D(s.TEXTURE_3D,0,st,Te.width,Te.height,Te.depth,0,Ve,tt,Te.data);else if(R.isFramebufferTexture){if(Rt)if(at)t.texStorage2D(s.TEXTURE_2D,Oe,st,Te.width,Te.height);else{let he=Te.width,ge=Te.height;for(let Fe=0;Fe<Oe;Fe++)t.texImage2D(s.TEXTURE_2D,Fe,st,he,ge,0,Ve,tt,null),he>>=1,ge>>=1}}else if(pt.length>0){if(at&&Rt){const he=Ue(pt[0]);t.texStorage2D(s.TEXTURE_2D,Oe,st,he.width,he.height)}for(let he=0,ge=pt.length;he<ge;he++)je=pt[he],at?Y&&t.texSubImage2D(s.TEXTURE_2D,he,0,0,Ve,tt,je):t.texImage2D(s.TEXTURE_2D,he,st,Ve,tt,je);R.generateMipmaps=!1}else if(at){if(Rt){const he=Ue(Te);t.texStorage2D(s.TEXTURE_2D,Oe,st,he.width,he.height)}Y&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ve,tt,Te)}else t.texImage2D(s.TEXTURE_2D,0,st,Ve,tt,Te);S(R)&&y(fe),Ke.__version=de.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function pe(D,R,K){if(R.image.length!==6)return;const fe=Ne(D,R),xe=R.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+K);const de=r.get(xe);if(xe.version!==de.__version||fe===!0){t.activeTexture(s.TEXTURE0+K);const Ke=kt.getPrimaries(kt.workingColorSpace),ke=R.colorSpace===Br?null:kt.getPrimaries(R.colorSpace),He=R.colorSpace===Br||Ke===ke?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,R.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,R.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,He);const qe=R.isCompressedTexture||R.image[0].isCompressedTexture,Te=R.image[0]&&R.image[0].isDataTexture,Ve=[];for(let ge=0;ge<6;ge++)!qe&&!Te?Ve[ge]=E(R.image[ge],!0,o.maxCubemapSize):Ve[ge]=Te?R.image[ge].image:R.image[ge],Ve[ge]=$e(R,Ve[ge]);const tt=Ve[0],st=l.convert(R.format,R.colorSpace),je=l.convert(R.type),pt=w(R.internalFormat,st,je,R.colorSpace),at=R.isVideoTexture!==!0,Rt=de.__version===void 0||fe===!0,Y=xe.dataReady;let Oe=z(R,tt);ie(s.TEXTURE_CUBE_MAP,R);let he;if(qe){at&&Rt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Oe,pt,tt.width,tt.height);for(let ge=0;ge<6;ge++){he=Ve[ge].mipmaps;for(let Fe=0;Fe<he.length;Fe++){const De=he[Fe];R.format!==Ei?st!==null?at?Y&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Fe,0,0,De.width,De.height,st,De.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Fe,pt,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):at?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Fe,0,0,De.width,De.height,st,je,De.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Fe,pt,De.width,De.height,0,st,je,De.data)}}}else{if(he=R.mipmaps,at&&Rt){he.length>0&&Oe++;const ge=Ue(Ve[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,Oe,pt,ge.width,ge.height)}for(let ge=0;ge<6;ge++)if(Te){at?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,Ve[ge].width,Ve[ge].height,st,je,Ve[ge].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,pt,Ve[ge].width,Ve[ge].height,0,st,je,Ve[ge].data);for(let Fe=0;Fe<he.length;Fe++){const ut=he[Fe].image[ge].image;at?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Fe+1,0,0,ut.width,ut.height,st,je,ut.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Fe+1,pt,ut.width,ut.height,0,st,je,ut.data)}}else{at?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,0,0,st,je,Ve[ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,0,pt,st,je,Ve[ge]);for(let Fe=0;Fe<he.length;Fe++){const De=he[Fe];at?Y&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Fe+1,0,0,st,je,De.image[ge]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ge,Fe+1,pt,st,je,De.image[ge])}}}S(R)&&y(s.TEXTURE_CUBE_MAP),de.__version=xe.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function Ee(D,R,K,fe,xe,de){const Ke=l.convert(K.format,K.colorSpace),ke=l.convert(K.type),He=w(K.internalFormat,Ke,ke,K.colorSpace),qe=r.get(R),Te=r.get(K);if(Te.__renderTarget=R,!qe.__hasExternalTextures){const Ve=Math.max(1,R.width>>de),tt=Math.max(1,R.height>>de);xe===s.TEXTURE_3D||xe===s.TEXTURE_2D_ARRAY?t.texImage3D(xe,de,He,Ve,tt,R.depth,0,Ke,ke,null):t.texImage2D(xe,de,He,Ve,tt,0,Ke,ke,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),ve(R)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,fe,xe,Te.__webglTexture,0,Se(R)):(xe===s.TEXTURE_2D||xe>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&xe<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,fe,xe,Te.__webglTexture,de),t.bindFramebuffer(s.FRAMEBUFFER,null)}function _e(D,R,K){if(s.bindRenderbuffer(s.RENDERBUFFER,D),R.depthBuffer){const fe=R.depthTexture,xe=fe&&fe.isDepthTexture?fe.type:null,de=T(R.stencilBuffer,xe),Ke=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ke=Se(R);ve(R)?f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ke,de,R.width,R.height):K?s.renderbufferStorageMultisample(s.RENDERBUFFER,ke,de,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,de,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ke,s.RENDERBUFFER,D)}else{const fe=R.textures;for(let xe=0;xe<fe.length;xe++){const de=fe[xe],Ke=l.convert(de.format,de.colorSpace),ke=l.convert(de.type),He=w(de.internalFormat,Ke,ke,de.colorSpace),qe=Se(R);K&&ve(R)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,qe,He,R.width,R.height):ve(R)?f.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,qe,He,R.width,R.height):s.renderbufferStorage(s.RENDERBUFFER,He,R.width,R.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Le(D,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const fe=r.get(R.depthTexture);fe.__renderTarget=R,(!fe.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),se(R.depthTexture,0);const xe=fe.__webglTexture,de=Se(R);if(R.depthTexture.format===ao)ve(R)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,xe,0,de):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,xe,0);else if(R.depthTexture.format===lo)ve(R)?f.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,xe,0,de):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,xe,0);else throw new Error("Unknown depthTexture format")}function Be(D){const R=r.get(D),K=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){const fe=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),fe){const xe=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,fe.removeEventListener("dispose",xe)};fe.addEventListener("dispose",xe),R.__depthDisposeCallback=xe}R.__boundDepthTexture=fe}if(D.depthTexture&&!R.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");Le(R.__webglFramebuffer,D)}else if(K){R.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer[fe]),R.__webglDepthbuffer[fe]===void 0)R.__webglDepthbuffer[fe]=s.createRenderbuffer(),_e(R.__webglDepthbuffer[fe],D,!1);else{const xe=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,de=R.__webglDepthbuffer[fe];s.bindRenderbuffer(s.RENDERBUFFER,de),s.framebufferRenderbuffer(s.FRAMEBUFFER,xe,s.RENDERBUFFER,de)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=s.createRenderbuffer(),_e(R.__webglDepthbuffer,D,!1);else{const fe=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xe=R.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,xe),s.framebufferRenderbuffer(s.FRAMEBUFFER,fe,s.RENDERBUFFER,xe)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ce(D,R,K){const fe=r.get(D);R!==void 0&&Ee(fe.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),K!==void 0&&Be(D)}function ft(D){const R=D.texture,K=r.get(D),fe=r.get(R);D.addEventListener("dispose",U);const xe=D.textures,de=D.isWebGLCubeRenderTarget===!0,Ke=xe.length>1;if(Ke||(fe.__webglTexture===void 0&&(fe.__webglTexture=s.createTexture()),fe.__version=R.version,c.memory.textures++),de){K.__webglFramebuffer=[];for(let ke=0;ke<6;ke++)if(R.mipmaps&&R.mipmaps.length>0){K.__webglFramebuffer[ke]=[];for(let He=0;He<R.mipmaps.length;He++)K.__webglFramebuffer[ke][He]=s.createFramebuffer()}else K.__webglFramebuffer[ke]=s.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){K.__webglFramebuffer=[];for(let ke=0;ke<R.mipmaps.length;ke++)K.__webglFramebuffer[ke]=s.createFramebuffer()}else K.__webglFramebuffer=s.createFramebuffer();if(Ke)for(let ke=0,He=xe.length;ke<He;ke++){const qe=r.get(xe[ke]);qe.__webglTexture===void 0&&(qe.__webglTexture=s.createTexture(),c.memory.textures++)}if(D.samples>0&&ve(D)===!1){K.__webglMultisampledFramebuffer=s.createFramebuffer(),K.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ke=0;ke<xe.length;ke++){const He=xe[ke];K.__webglColorRenderbuffer[ke]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,K.__webglColorRenderbuffer[ke]);const qe=l.convert(He.format,He.colorSpace),Te=l.convert(He.type),Ve=w(He.internalFormat,qe,Te,He.colorSpace,D.isXRRenderTarget===!0),tt=Se(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,tt,Ve,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ke,s.RENDERBUFFER,K.__webglColorRenderbuffer[ke])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(K.__webglDepthRenderbuffer=s.createRenderbuffer(),_e(K.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(de){t.bindTexture(s.TEXTURE_CUBE_MAP,fe.__webglTexture),ie(s.TEXTURE_CUBE_MAP,R);for(let ke=0;ke<6;ke++)if(R.mipmaps&&R.mipmaps.length>0)for(let He=0;He<R.mipmaps.length;He++)Ee(K.__webglFramebuffer[ke][He],D,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,He);else Ee(K.__webglFramebuffer[ke],D,R,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0);S(R)&&y(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ke){for(let ke=0,He=xe.length;ke<He;ke++){const qe=xe[ke],Te=r.get(qe);t.bindTexture(s.TEXTURE_2D,Te.__webglTexture),ie(s.TEXTURE_2D,qe),Ee(K.__webglFramebuffer,D,qe,s.COLOR_ATTACHMENT0+ke,s.TEXTURE_2D,0),S(qe)&&y(s.TEXTURE_2D)}t.unbindTexture()}else{let ke=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ke=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ke,fe.__webglTexture),ie(ke,R),R.mipmaps&&R.mipmaps.length>0)for(let He=0;He<R.mipmaps.length;He++)Ee(K.__webglFramebuffer[He],D,R,s.COLOR_ATTACHMENT0,ke,He);else Ee(K.__webglFramebuffer,D,R,s.COLOR_ATTACHMENT0,ke,0);S(R)&&y(ke),t.unbindTexture()}D.depthBuffer&&Be(D)}function me(D){const R=D.textures;for(let K=0,fe=R.length;K<fe;K++){const xe=R[K];if(S(xe)){const de=I(D),Ke=r.get(xe).__webglTexture;t.bindTexture(de,Ke),y(de),t.unbindTexture()}}}const Me=[],N=[];function We(D){if(D.samples>0){if(ve(D)===!1){const R=D.textures,K=D.width,fe=D.height;let xe=s.COLOR_BUFFER_BIT;const de=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ke=r.get(D),ke=R.length>1;if(ke)for(let He=0;He<R.length;He++)t.bindFramebuffer(s.FRAMEBUFFER,Ke.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+He,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ke.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+He,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ke.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let He=0;He<R.length;He++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(xe|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(xe|=s.STENCIL_BUFFER_BIT)),ke){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ke.__webglColorRenderbuffer[He]);const qe=r.get(R[He]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,qe,0)}s.blitFramebuffer(0,0,K,fe,0,0,K,fe,xe,s.NEAREST),d===!0&&(Me.length=0,N.length=0,Me.push(s.COLOR_ATTACHMENT0+He),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Me.push(de),N.push(de),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,N)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Me))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ke)for(let He=0;He<R.length;He++){t.bindFramebuffer(s.FRAMEBUFFER,Ke.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+He,s.RENDERBUFFER,Ke.__webglColorRenderbuffer[He]);const qe=r.get(R[He]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ke.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+He,s.TEXTURE_2D,qe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ke.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&d){const R=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[R])}}}function Se(D){return Math.min(o.maxSamples,D.samples)}function ve(D){const R=r.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function oe(D){const R=c.render.frame;g.get(D)!==R&&(g.set(D,R),D.update())}function $e(D,R){const K=D.colorSpace,fe=D.format,xe=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||K!==co&&K!==Br&&(kt.getTransfer(K)===Gt?(fe!==Ei||xe!==cr)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),R}function Ue(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(h.width=D.naturalWidth||D.width,h.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(h.width=D.displayWidth,h.height=D.displayHeight):(h.width=D.width,h.height=D.height),h}this.allocateTextureUnit=q,this.resetTextureUnits=J,this.setTexture2D=se,this.setTexture2DArray=H,this.setTexture3D=te,this.setTextureCube=V,this.rebindTextures=Ce,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=me,this.updateMultisampleRenderTarget=We,this.setupDepthRenderbuffer=Be,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=ve}function y1(s,e){function t(r,o=Br){let l;const c=kt.getTransfer(o);if(r===cr)return s.UNSIGNED_BYTE;if(r===Iu)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Uu)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Kh)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===$h)return s.BYTE;if(r===Zh)return s.SHORT;if(r===ma)return s.UNSIGNED_SHORT;if(r===Du)return s.INT;if(r===Ms)return s.UNSIGNED_INT;if(r===ur)return s.FLOAT;if(r===ga)return s.HALF_FLOAT;if(r===Jh)return s.ALPHA;if(r===Qh)return s.RGB;if(r===Ei)return s.RGBA;if(r===ep)return s.LUMINANCE;if(r===tp)return s.LUMINANCE_ALPHA;if(r===ao)return s.DEPTH_COMPONENT;if(r===lo)return s.DEPTH_STENCIL;if(r===np)return s.RED;if(r===Nu)return s.RED_INTEGER;if(r===ip)return s.RG;if(r===Fu)return s.RG_INTEGER;if(r===Ou)return s.RGBA_INTEGER;if(r===Al||r===Cl||r===Rl||r===bl)if(c===Gt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===Al)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Cl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Rl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===bl)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===Al)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Cl)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Rl)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===bl)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ku||r===zu||r===Bu||r===Hu)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===ku)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===zu)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Bu)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Hu)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Vu||r===Gu||r===Wu)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===Vu||r===Gu)return c===Gt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===Wu)return c===Gt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Xu||r===qu||r===ju||r===Yu||r===$u||r===Zu||r===Ku||r===Ju||r===Qu||r===ef||r===tf||r===nf||r===rf||r===sf)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===Xu)return c===Gt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===qu)return c===Gt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ju)return c===Gt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Yu)return c===Gt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===$u)return c===Gt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Zu)return c===Gt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ku)return c===Gt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ju)return c===Gt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Qu)return c===Gt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===ef)return c===Gt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===tf)return c===Gt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===nf)return c===Gt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===rf)return c===Gt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===sf)return c===Gt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Pl||r===of||r===af)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===Pl)return c===Gt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===of)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===af)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===rp||r===lf||r===cf||r===uf)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===Pl)return l.COMPRESSED_RED_RGTC1_EXT;if(r===lf)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===cf)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===uf)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===oo?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}const S1={type:"move"};class od{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,c=null;const f=this._targetRay,d=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){c=!0;for(const E of e.hand.values()){const S=t.getJointPose(E,r),y=this._getHandJoint(h,E);S!==null&&(y.matrix.fromArray(S.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=S.radius),y.visible=S!==null}const g=h.joints["index-finger-tip"],m=h.joints["thumb-tip"],v=g.position.distanceTo(m.position),x=.02,M=.005;h.inputState.pinching&&v>x+M?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&v<=x-M&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1));f!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(f.matrix.fromArray(o.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,o.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(o.linearVelocity)):f.hasLinearVelocity=!1,o.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(o.angularVelocity)):f.hasAngularVelocity=!1,this.dispatchEvent(S1)))}return f!==null&&(f.visible=o!==null),d!==null&&(d.visible=l!==null),h!==null&&(h.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new gn;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const M1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w1=`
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

}`;class E1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){const o=new Un,l=e.properties.get(o);l.__webglTexture=t.texture,(t.depthNear!=r.depthNear||t.depthFar!=r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=o}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new _r({vertexShader:M1,fragmentShader:w1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pe(new Zn(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class T1 extends fo{constructor(e,t){super();const r=this;let o=null,l=1,c=null,f="local-floor",d=1,h=null,g=null,m=null,v=null,x=null,M=null;const E=new E1,S=t.getContextAttributes();let y=null,I=null;const w=[],T=[],z=new be;let L=null;const U=new Wn;U.viewport=new Wt;const O=new Wn;O.viewport=new Wt;const P=[U,O],C=new Ax;let B=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let pe=w[ee];return pe===void 0&&(pe=new od,w[ee]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(ee){let pe=w[ee];return pe===void 0&&(pe=new od,w[ee]=pe),pe.getGripSpace()},this.getHand=function(ee){let pe=w[ee];return pe===void 0&&(pe=new od,w[ee]=pe),pe.getHandSpace()};function q(ee){const pe=T.indexOf(ee.inputSource);if(pe===-1)return;const Ee=w[pe];Ee!==void 0&&(Ee.update(ee.inputSource,ee.frame,h||c),Ee.dispatchEvent({type:ee.type,data:ee.inputSource}))}function W(){o.removeEventListener("select",q),o.removeEventListener("selectstart",q),o.removeEventListener("selectend",q),o.removeEventListener("squeeze",q),o.removeEventListener("squeezestart",q),o.removeEventListener("squeezeend",q),o.removeEventListener("end",W),o.removeEventListener("inputsourceschange",se);for(let ee=0;ee<w.length;ee++){const pe=T[ee];pe!==null&&(T[ee]=null,w[ee].disconnect(pe))}B=null,J=null,E.reset(),e.setRenderTarget(y),x=null,v=null,m=null,o=null,I=null,Ne.stop(),r.isPresenting=!1,e.setPixelRatio(L),e.setSize(z.width,z.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){l=ee,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){f=ee,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||c},this.setReferenceSpace=function(ee){h=ee},this.getBaseLayer=function(){return v!==null?v:x},this.getBinding=function(){return m},this.getFrame=function(){return M},this.getSession=function(){return o},this.setSession=async function(ee){if(o=ee,o!==null){if(y=e.getRenderTarget(),o.addEventListener("select",q),o.addEventListener("selectstart",q),o.addEventListener("selectend",q),o.addEventListener("squeeze",q),o.addEventListener("squeezestart",q),o.addEventListener("squeezeend",q),o.addEventListener("end",W),o.addEventListener("inputsourceschange",se),S.xrCompatible!==!0&&await t.makeXRCompatible(),L=e.getPixelRatio(),e.getSize(z),o.renderState.layers===void 0){const pe={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:l};x=new XRWebGLLayer(o,t,pe),o.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),I=new Es(x.framebufferWidth,x.framebufferHeight,{format:Ei,type:cr,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil})}else{let pe=null,Ee=null,_e=null;S.depth&&(_e=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=S.stencil?lo:ao,Ee=S.stencil?oo:Ms);const Le={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:l};m=new XRWebGLBinding(o,t),v=m.createProjectionLayer(Le),o.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),I=new Es(v.textureWidth,v.textureHeight,{format:Ei,type:cr,depthTexture:new zp(v.textureWidth,v.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(d),h=null,c=await o.requestReferenceSpace(f),Ne.setContext(o),Ne.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function se(ee){for(let pe=0;pe<ee.removed.length;pe++){const Ee=ee.removed[pe],_e=T.indexOf(Ee);_e>=0&&(T[_e]=null,w[_e].disconnect(Ee))}for(let pe=0;pe<ee.added.length;pe++){const Ee=ee.added[pe];let _e=T.indexOf(Ee);if(_e===-1){for(let Be=0;Be<w.length;Be++)if(Be>=T.length){T.push(Ee),_e=Be;break}else if(T[Be]===null){T[Be]=Ee,_e=Be;break}if(_e===-1)break}const Le=w[_e];Le&&Le.connect(Ee)}}const H=new G,te=new G;function V(ee,pe,Ee){H.setFromMatrixPosition(pe.matrixWorld),te.setFromMatrixPosition(Ee.matrixWorld);const _e=H.distanceTo(te),Le=pe.projectionMatrix.elements,Be=Ee.projectionMatrix.elements,Ce=Le[14]/(Le[10]-1),ft=Le[14]/(Le[10]+1),me=(Le[9]+1)/Le[5],Me=(Le[9]-1)/Le[5],N=(Le[8]-1)/Le[0],We=(Be[8]+1)/Be[0],Se=Ce*N,ve=Ce*We,oe=_e/(-N+We),$e=oe*-N;if(pe.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX($e),ee.translateZ(oe),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),Le[10]===-1)ee.projectionMatrix.copy(pe.projectionMatrix),ee.projectionMatrixInverse.copy(pe.projectionMatrixInverse);else{const Ue=Ce+oe,D=ft+oe,R=Se-$e,K=ve+(_e-$e),fe=me*ft/D*Ue,xe=Me*ft/D*Ue;ee.projectionMatrix.makePerspective(R,K,fe,xe,Ue,D),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function ae(ee,pe){pe===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(pe.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(o===null)return;let pe=ee.near,Ee=ee.far;E.texture!==null&&(E.depthNear>0&&(pe=E.depthNear),E.depthFar>0&&(Ee=E.depthFar)),C.near=O.near=U.near=pe,C.far=O.far=U.far=Ee,(B!==C.near||J!==C.far)&&(o.updateRenderState({depthNear:C.near,depthFar:C.far}),B=C.near,J=C.far),U.layers.mask=ee.layers.mask|2,O.layers.mask=ee.layers.mask|4,C.layers.mask=U.layers.mask|O.layers.mask;const _e=ee.parent,Le=C.cameras;ae(C,_e);for(let Be=0;Be<Le.length;Be++)ae(Le[Be],_e);Le.length===2?V(C,U,O):C.projectionMatrix.copy(U.projectionMatrix),Q(ee,C,_e)};function Q(ee,pe,Ee){Ee===null?ee.matrix.copy(pe.matrixWorld):(ee.matrix.copy(Ee.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(pe.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(pe.projectionMatrix),ee.projectionMatrixInverse.copy(pe.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=ho*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(v===null&&x===null))return d},this.setFoveation=function(ee){d=ee,v!==null&&(v.fixedFoveation=ee),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=ee)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(C)};let F=null;function ie(ee,pe){if(g=pe.getViewerPose(h||c),M=pe,g!==null){const Ee=g.views;x!==null&&(e.setRenderTargetFramebuffer(I,x.framebuffer),e.setRenderTarget(I));let _e=!1;Ee.length!==C.cameras.length&&(C.cameras.length=0,_e=!0);for(let Be=0;Be<Ee.length;Be++){const Ce=Ee[Be];let ft=null;if(x!==null)ft=x.getViewport(Ce);else{const Me=m.getViewSubImage(v,Ce);ft=Me.viewport,Be===0&&(e.setRenderTargetTextures(I,Me.colorTexture,v.ignoreDepthValues?void 0:Me.depthStencilTexture),e.setRenderTarget(I))}let me=P[Be];me===void 0&&(me=new Wn,me.layers.enable(Be),me.viewport=new Wt,P[Be]=me),me.matrix.fromArray(Ce.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(Ce.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(ft.x,ft.y,ft.width,ft.height),Be===0&&(C.matrix.copy(me.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),_e===!0&&C.cameras.push(me)}const Le=o.enabledFeatures;if(Le&&Le.includes("depth-sensing")){const Be=m.getDepthInformation(Ee[0]);Be&&Be.isValid&&Be.texture&&E.init(e,Be,o.renderState)}}for(let Ee=0;Ee<w.length;Ee++){const _e=T[Ee],Le=w[Ee];_e!==null&&Le!==void 0&&Le.update(_e,pe,h||c)}F&&F(ee,pe),pe.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:pe}),M=null}const Ne=new om;Ne.setAnimationLoop(ie),this.setAnimationLoop=function(ee){F=ee},this.dispose=function(){}}}const Us=new qi,A1=new Jt;function C1(s,e){function t(S,y){S.matrixAutoUpdate===!0&&S.updateMatrix(),y.value.copy(S.matrix)}function r(S,y){y.color.getRGB(S.fogColor.value,Ip(s)),y.isFog?(S.fogNear.value=y.near,S.fogFar.value=y.far):y.isFogExp2&&(S.fogDensity.value=y.density)}function o(S,y,I,w,T){y.isMeshBasicMaterial||y.isMeshLambertMaterial?l(S,y):y.isMeshToonMaterial?(l(S,y),m(S,y)):y.isMeshPhongMaterial?(l(S,y),g(S,y)):y.isMeshStandardMaterial?(l(S,y),v(S,y),y.isMeshPhysicalMaterial&&x(S,y,T)):y.isMeshMatcapMaterial?(l(S,y),M(S,y)):y.isMeshDepthMaterial?l(S,y):y.isMeshDistanceMaterial?(l(S,y),E(S,y)):y.isMeshNormalMaterial?l(S,y):y.isLineBasicMaterial?(c(S,y),y.isLineDashedMaterial&&f(S,y)):y.isPointsMaterial?d(S,y,I,w):y.isSpriteMaterial?h(S,y):y.isShadowMaterial?(S.color.value.copy(y.color),S.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function l(S,y){S.opacity.value=y.opacity,y.color&&S.diffuse.value.copy(y.color),y.emissive&&S.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(S.map.value=y.map,t(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.bumpMap&&(S.bumpMap.value=y.bumpMap,t(y.bumpMap,S.bumpMapTransform),S.bumpScale.value=y.bumpScale,y.side===Yn&&(S.bumpScale.value*=-1)),y.normalMap&&(S.normalMap.value=y.normalMap,t(y.normalMap,S.normalMapTransform),S.normalScale.value.copy(y.normalScale),y.side===Yn&&S.normalScale.value.negate()),y.displacementMap&&(S.displacementMap.value=y.displacementMap,t(y.displacementMap,S.displacementMapTransform),S.displacementScale.value=y.displacementScale,S.displacementBias.value=y.displacementBias),y.emissiveMap&&(S.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,S.emissiveMapTransform)),y.specularMap&&(S.specularMap.value=y.specularMap,t(y.specularMap,S.specularMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest);const I=e.get(y),w=I.envMap,T=I.envMapRotation;w&&(S.envMap.value=w,Us.copy(T),Us.x*=-1,Us.y*=-1,Us.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Us.y*=-1,Us.z*=-1),S.envMapRotation.value.setFromMatrix4(A1.makeRotationFromEuler(Us)),S.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=y.reflectivity,S.ior.value=y.ior,S.refractionRatio.value=y.refractionRatio),y.lightMap&&(S.lightMap.value=y.lightMap,S.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,S.lightMapTransform)),y.aoMap&&(S.aoMap.value=y.aoMap,S.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,S.aoMapTransform))}function c(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,y.map&&(S.map.value=y.map,t(y.map,S.mapTransform))}function f(S,y){S.dashSize.value=y.dashSize,S.totalSize.value=y.dashSize+y.gapSize,S.scale.value=y.scale}function d(S,y,I,w){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.size.value=y.size*I,S.scale.value=w*.5,y.map&&(S.map.value=y.map,t(y.map,S.uvTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function h(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.rotation.value=y.rotation,y.map&&(S.map.value=y.map,t(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function g(S,y){S.specular.value.copy(y.specular),S.shininess.value=Math.max(y.shininess,1e-4)}function m(S,y){y.gradientMap&&(S.gradientMap.value=y.gradientMap)}function v(S,y){S.metalness.value=y.metalness,y.metalnessMap&&(S.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,S.metalnessMapTransform)),S.roughness.value=y.roughness,y.roughnessMap&&(S.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,S.roughnessMapTransform)),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)}function x(S,y,I){S.ior.value=y.ior,y.sheen>0&&(S.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),S.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(S.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,S.sheenColorMapTransform)),y.sheenRoughnessMap&&(S.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,S.sheenRoughnessMapTransform))),y.clearcoat>0&&(S.clearcoat.value=y.clearcoat,S.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(S.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,S.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(S.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Yn&&S.clearcoatNormalScale.value.negate())),y.dispersion>0&&(S.dispersion.value=y.dispersion),y.iridescence>0&&(S.iridescence.value=y.iridescence,S.iridescenceIOR.value=y.iridescenceIOR,S.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(S.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,S.iridescenceMapTransform)),y.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),y.transmission>0&&(S.transmission.value=y.transmission,S.transmissionSamplerMap.value=I.texture,S.transmissionSamplerSize.value.set(I.width,I.height),y.transmissionMap&&(S.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,S.transmissionMapTransform)),S.thickness.value=y.thickness,y.thicknessMap&&(S.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=y.attenuationDistance,S.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(S.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(S.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=y.specularIntensity,S.specularColor.value.copy(y.specularColor),y.specularColorMap&&(S.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,S.specularColorMapTransform)),y.specularIntensityMap&&(S.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,S.specularIntensityMapTransform))}function M(S,y){y.matcap&&(S.matcap.value=y.matcap)}function E(S,y){const I=e.get(y).light;S.referencePosition.value.setFromMatrixPosition(I.matrixWorld),S.nearDistance.value=I.shadow.camera.near,S.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function R1(s,e,t,r){let o={},l={},c=[];const f=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function d(I,w){const T=w.program;r.uniformBlockBinding(I,T)}function h(I,w){let T=o[I.id];T===void 0&&(M(I),T=g(I),o[I.id]=T,I.addEventListener("dispose",S));const z=w.program;r.updateUBOMapping(I,z);const L=e.render.frame;l[I.id]!==L&&(v(I),l[I.id]=L)}function g(I){const w=m();I.__bindingPointIndex=w;const T=s.createBuffer(),z=I.__size,L=I.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,z,L),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,w,T),T}function m(){for(let I=0;I<f;I++)if(c.indexOf(I)===-1)return c.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function v(I){const w=o[I.id],T=I.uniforms,z=I.__cache;s.bindBuffer(s.UNIFORM_BUFFER,w);for(let L=0,U=T.length;L<U;L++){const O=Array.isArray(T[L])?T[L]:[T[L]];for(let P=0,C=O.length;P<C;P++){const B=O[P];if(x(B,L,P,z)===!0){const J=B.__offset,q=Array.isArray(B.value)?B.value:[B.value];let W=0;for(let se=0;se<q.length;se++){const H=q[se],te=E(H);typeof H=="number"||typeof H=="boolean"?(B.__data[0]=H,s.bufferSubData(s.UNIFORM_BUFFER,J+W,B.__data)):H.isMatrix3?(B.__data[0]=H.elements[0],B.__data[1]=H.elements[1],B.__data[2]=H.elements[2],B.__data[3]=0,B.__data[4]=H.elements[3],B.__data[5]=H.elements[4],B.__data[6]=H.elements[5],B.__data[7]=0,B.__data[8]=H.elements[6],B.__data[9]=H.elements[7],B.__data[10]=H.elements[8],B.__data[11]=0):(H.toArray(B.__data,W),W+=te.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,J,B.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function x(I,w,T,z){const L=I.value,U=w+"_"+T;if(z[U]===void 0)return typeof L=="number"||typeof L=="boolean"?z[U]=L:z[U]=L.clone(),!0;{const O=z[U];if(typeof L=="number"||typeof L=="boolean"){if(O!==L)return z[U]=L,!0}else if(O.equals(L)===!1)return O.copy(L),!0}return!1}function M(I){const w=I.uniforms;let T=0;const z=16;for(let U=0,O=w.length;U<O;U++){const P=Array.isArray(w[U])?w[U]:[w[U]];for(let C=0,B=P.length;C<B;C++){const J=P[C],q=Array.isArray(J.value)?J.value:[J.value];for(let W=0,se=q.length;W<se;W++){const H=q[W],te=E(H),V=T%z,ae=V%te.boundary,Q=V+ae;T+=ae,Q!==0&&z-Q<te.storage&&(T+=z-Q),J.__data=new Float32Array(te.storage/Float32Array.BYTES_PER_ELEMENT),J.__offset=T,T+=te.storage}}}const L=T%z;return L>0&&(T+=z-L),I.__size=T,I.__cache={},this}function E(I){const w={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(w.boundary=4,w.storage=4):I.isVector2?(w.boundary=8,w.storage=8):I.isVector3||I.isColor?(w.boundary=16,w.storage=12):I.isVector4?(w.boundary=16,w.storage=16):I.isMatrix3?(w.boundary=48,w.storage=48):I.isMatrix4?(w.boundary=64,w.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),w}function S(I){const w=I.target;w.removeEventListener("dispose",S);const T=c.indexOf(w.__bindingPointIndex);c.splice(T,1),s.deleteBuffer(o[w.id]),delete o[w.id],delete l[w.id]}function y(){for(const I in o)s.deleteBuffer(o[I]);c=[],o={},l={}}return{bind:d,update:h,dispose:y}}class Nm{constructor(e={}){const{canvas:t=h_(),context:r=null,depth:o=!0,stencil:l=!1,alpha:c=!1,antialias:f=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:h=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:m=!1,reverseDepthBuffer:v=!1}=e;this.isWebGLRenderer=!0;let x;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=r.getContextAttributes().alpha}else x=c;const M=new Uint32Array(4),E=new Int32Array(4);let S=null,y=null;const I=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Bt,this.toneMapping=zr,this.toneMappingExposure=1;const T=this;let z=!1,L=0,U=0,O=null,P=-1,C=null;const B=new Wt,J=new Wt;let q=null;const W=new xt(0);let se=0,H=t.width,te=t.height,V=1,ae=null,Q=null;const F=new Wt(0,0,H,te),ie=new Wt(0,0,H,te);let Ne=!1;const ee=new If;let pe=!1,Ee=!1;const _e=new Jt,Le=new Jt,Be=new G,Ce=new Wt,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let me=!1;function Me(){return O===null?V:1}let N=r;function We(b,Z){return t.getContext(b,Z)}try{const b={alpha:!0,depth:o,stencil:l,antialias:f,premultipliedAlpha:d,preserveDrawingBuffer:h,powerPreference:g,failIfMajorPerformanceCaveat:m};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${gu}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",De,!1),N===null){const Z="webgl2";if(N=We(Z,b),N===null)throw We(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Se,ve,oe,$e,Ue,D,R,K,fe,xe,de,Ke,ke,He,qe,Te,Ve,tt,st,je,pt,at,Rt,Y;function Oe(){Se=new kS(N),Se.init(),at=new y1(N,Se),ve=new DS(N,Se,e,at),oe=new _1(N,Se),ve.reverseDepthBuffer&&v&&oe.buffers.depth.setReversed(!0),$e=new HS(N),Ue=new s1,D=new x1(N,Se,oe,Ue,ve,at,$e),R=new US(T),K=new OS(T),fe=new Rx(N),Rt=new PS(N,fe),xe=new zS(N,fe,$e,Rt),de=new GS(N,xe,fe,$e),st=new VS(N,ve,D),Te=new IS(Ue),Ke=new r1(T,R,K,Se,ve,Rt,Te),ke=new C1(T,Ue),He=new a1,qe=new h1(Se),tt=new bS(T,R,K,oe,de,x,d),Ve=new g1(T,de,ve),Y=new R1(N,$e,ve,oe),je=new LS(N,Se,$e),pt=new BS(N,Se,$e),$e.programs=Ke.programs,T.capabilities=ve,T.extensions=Se,T.properties=Ue,T.renderLists=He,T.shadowMap=Ve,T.state=oe,T.info=$e}Oe();const he=new T1(T,N);this.xr=he,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const b=Se.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Se.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(b){b!==void 0&&(V=b,this.setSize(H,te,!1))},this.getSize=function(b){return b.set(H,te)},this.setSize=function(b,Z,le=!0){if(he.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=b,te=Z,t.width=Math.floor(b*V),t.height=Math.floor(Z*V),le===!0&&(t.style.width=b+"px",t.style.height=Z+"px"),this.setViewport(0,0,b,Z)},this.getDrawingBufferSize=function(b){return b.set(H*V,te*V).floor()},this.setDrawingBufferSize=function(b,Z,le){H=b,te=Z,V=le,t.width=Math.floor(b*le),t.height=Math.floor(Z*le),this.setViewport(0,0,b,Z)},this.getCurrentViewport=function(b){return b.copy(B)},this.getViewport=function(b){return b.copy(F)},this.setViewport=function(b,Z,le,ce){b.isVector4?F.set(b.x,b.y,b.z,b.w):F.set(b,Z,le,ce),oe.viewport(B.copy(F).multiplyScalar(V).round())},this.getScissor=function(b){return b.copy(ie)},this.setScissor=function(b,Z,le,ce){b.isVector4?ie.set(b.x,b.y,b.z,b.w):ie.set(b,Z,le,ce),oe.scissor(J.copy(ie).multiplyScalar(V).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(b){oe.setScissorTest(Ne=b)},this.setOpaqueSort=function(b){ae=b},this.setTransparentSort=function(b){Q=b},this.getClearColor=function(b){return b.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor.apply(tt,arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha.apply(tt,arguments)},this.clear=function(b=!0,Z=!0,le=!0){let ce=0;if(b){let j=!1;if(O!==null){const ye=O.texture.format;j=ye===Ou||ye===Fu||ye===Nu}if(j){const ye=O.texture.type,ze=ye===cr||ye===Ms||ye===ma||ye===oo||ye===Iu||ye===Uu,Ye=tt.getClearColor(),Xe=tt.getClearAlpha(),lt=Ye.r,mt=Ye.g,nt=Ye.b;ze?(M[0]=lt,M[1]=mt,M[2]=nt,M[3]=Xe,N.clearBufferuiv(N.COLOR,0,M)):(E[0]=lt,E[1]=mt,E[2]=nt,E[3]=Xe,N.clearBufferiv(N.COLOR,0,E))}else ce|=N.COLOR_BUFFER_BIT}Z&&(ce|=N.DEPTH_BUFFER_BIT),le&&(ce|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(ce)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",De,!1),tt.dispose(),He.dispose(),qe.dispose(),Ue.dispose(),R.dispose(),K.dispose(),de.dispose(),Rt.dispose(),Y.dispose(),Ke.dispose(),he.dispose(),he.removeEventListener("sessionstart",Ki),he.removeEventListener("sessionend",bi),fi.stop()};function ge(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),z=!0}function Fe(){console.log("THREE.WebGLRenderer: Context Restored."),z=!1;const b=$e.autoReset,Z=Ve.enabled,le=Ve.autoUpdate,ce=Ve.needsUpdate,j=Ve.type;Oe(),$e.autoReset=b,Ve.enabled=Z,Ve.autoUpdate=le,Ve.needsUpdate=ce,Ve.type=j}function De(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ut(b){const Z=b.target;Z.removeEventListener("dispose",ut),Lt(Z)}function Lt(b){bt(b),Ue.remove(b)}function bt(b){const Z=Ue.get(b).programs;Z!==void 0&&(Z.forEach(function(le){Ke.releaseProgram(le)}),b.isShaderMaterial&&Ke.releaseShaderCache(b))}this.renderBufferDirect=function(b,Z,le,ce,j,ye){Z===null&&(Z=ft);const ze=j.isMesh&&j.matrixWorld.determinant()<0,Ye=Sr(b,Z,le,ce,j);oe.setMaterial(ce,ze);let Xe=le.index,lt=1;if(ce.wireframe===!0){if(Xe=xe.getWireframeAttribute(le),Xe===void 0)return;lt=2}const mt=le.drawRange,nt=le.attributes.position;let gt=mt.start*lt,Dt=(mt.start+mt.count)*lt;ye!==null&&(gt=Math.max(gt,ye.start*lt),Dt=Math.min(Dt,(ye.start+ye.count)*lt)),Xe!==null?(gt=Math.max(gt,0),Dt=Math.min(Dt,Xe.count)):nt!=null&&(gt=Math.max(gt,0),Dt=Math.min(Dt,nt.count));const Ft=Dt-gt;if(Ft<0||Ft===1/0)return;Rt.setup(j,ce,Ye,le,Xe);let Ht,It=je;if(Xe!==null&&(Ht=fe.get(Xe),It=pt,It.setIndex(Ht)),j.isMesh)ce.wireframe===!0?(oe.setLineWidth(ce.wireframeLinewidth*Me()),It.setMode(N.LINES)):It.setMode(N.TRIANGLES);else if(j.isLine){let ct=ce.linewidth;ct===void 0&&(ct=1),oe.setLineWidth(ct*Me()),j.isLineSegments?It.setMode(N.LINES):j.isLineLoop?It.setMode(N.LINE_LOOP):It.setMode(N.LINE_STRIP)}else j.isPoints?It.setMode(N.POINTS):j.isSprite&&It.setMode(N.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)It.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(Se.get("WEBGL_multi_draw"))It.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{const ct=j._multiDrawStarts,tn=j._multiDrawCounts,Pt=j._multiDrawCount,pn=Xe?fe.get(Xe).bytesPerElement:1,En=Ue.get(ce).currentProgram.getUniforms();for(let Tn=0;Tn<Pt;Tn++)En.setValue(N,"_gl_DrawID",Tn),It.render(ct[Tn]/pn,tn[Tn])}else if(j.isInstancedMesh)It.renderInstances(gt,Ft,j.count);else if(le.isInstancedBufferGeometry){const ct=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,tn=Math.min(le.instanceCount,ct);It.renderInstances(gt,Ft,tn)}else It.render(gt,Ft)};function Ut(b,Z,le){b.transparent===!0&&b.side===Gi&&b.forceSinglePass===!1?(b.side=Yn,b.needsUpdate=!0,Li(b,Z,le),b.side=Or,b.needsUpdate=!0,Li(b,Z,le),b.side=Gi):Li(b,Z,le)}this.compile=function(b,Z,le=null){le===null&&(le=b),y=qe.get(le),y.init(Z),w.push(y),le.traverseVisible(function(j){j.isLight&&j.layers.test(Z.layers)&&(y.pushLight(j),j.castShadow&&y.pushShadow(j))}),b!==le&&b.traverseVisible(function(j){j.isLight&&j.layers.test(Z.layers)&&(y.pushLight(j),j.castShadow&&y.pushShadow(j))}),y.setupLights();const ce=new Set;return b.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;const ye=j.material;if(ye)if(Array.isArray(ye))for(let ze=0;ze<ye.length;ze++){const Ye=ye[ze];Ut(Ye,le,j),ce.add(Ye)}else Ut(ye,le,j),ce.add(ye)}),w.pop(),y=null,ce},this.compileAsync=function(b,Z,le=null){const ce=this.compile(b,Z,le);return new Promise(j=>{function ye(){if(ce.forEach(function(ze){Ue.get(ze).currentProgram.isReady()&&ce.delete(ze)}),ce.size===0){j(b);return}setTimeout(ye,10)}Se.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Mn=null;function wn(b){Mn&&Mn(b)}function Ki(){fi.stop()}function bi(){fi.start()}const fi=new om;fi.setAnimationLoop(wn),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(b){Mn=b,he.setAnimationLoop(b),b===null?fi.stop():fi.start()},he.addEventListener("sessionstart",Ki),he.addEventListener("sessionend",bi),this.render=function(b,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),he.enabled===!0&&he.isPresenting===!0&&(he.cameraAutoUpdate===!0&&he.updateCamera(Z),Z=he.getCamera()),b.isScene===!0&&b.onBeforeRender(T,b,Z,O),y=qe.get(b,w.length),y.init(Z),w.push(y),Le.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),ee.setFromProjectionMatrix(Le),Ee=this.localClippingEnabled,pe=Te.init(this.clippingPlanes,Ee),S=He.get(b,I.length),S.init(),I.push(S),he.enabled===!0&&he.isPresenting===!0){const ye=T.xr.getDepthSensingMesh();ye!==null&&en(ye,Z,-1/0,T.sortObjects)}en(b,Z,0,T.sortObjects),S.finish(),T.sortObjects===!0&&S.sort(ae,Q),me=he.enabled===!1||he.isPresenting===!1||he.hasDepthSensing()===!1,me&&tt.addToRenderList(S,b),this.info.render.frame++,pe===!0&&Te.beginShadows();const le=y.state.shadowsArray;Ve.render(le,b,Z),pe===!0&&Te.endShadows(),this.info.autoReset===!0&&this.info.reset();const ce=S.opaque,j=S.transmissive;if(y.setupLights(),Z.isArrayCamera){const ye=Z.cameras;if(j.length>0)for(let ze=0,Ye=ye.length;ze<Ye;ze++){const Xe=ye[ze];yr(ce,j,b,Xe)}me&&tt.render(b);for(let ze=0,Ye=ye.length;ze<Ye;ze++){const Xe=ye[ze];xr(S,b,Xe,Xe.viewport)}}else j.length>0&&yr(ce,j,b,Z),me&&tt.render(b),xr(S,b,Z);O!==null&&(D.updateMultisampleRenderTarget(O),D.updateRenderTargetMipmap(O)),b.isScene===!0&&b.onAfterRender(T,b,Z),Rt.resetDefaultState(),P=-1,C=null,w.pop(),w.length>0?(y=w[w.length-1],pe===!0&&Te.setGlobalState(T.clippingPlanes,y.state.camera)):y=null,I.pop(),I.length>0?S=I[I.length-1]:S=null};function en(b,Z,le,ce){if(b.visible===!1)return;if(b.layers.test(Z.layers)){if(b.isGroup)le=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(Z);else if(b.isLight)y.pushLight(b),b.castShadow&&y.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||ee.intersectsSprite(b)){ce&&Ce.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Le);const ze=de.update(b),Ye=b.material;Ye.visible&&S.push(b,ze,Ye,le,Ce.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||ee.intersectsObject(b))){const ze=de.update(b),Ye=b.material;if(ce&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Ce.copy(b.boundingSphere.center)):(ze.boundingSphere===null&&ze.computeBoundingSphere(),Ce.copy(ze.boundingSphere.center)),Ce.applyMatrix4(b.matrixWorld).applyMatrix4(Le)),Array.isArray(Ye)){const Xe=ze.groups;for(let lt=0,mt=Xe.length;lt<mt;lt++){const nt=Xe[lt],gt=Ye[nt.materialIndex];gt&&gt.visible&&S.push(b,ze,gt,le,Ce.z,nt)}}else Ye.visible&&S.push(b,ze,Ye,le,Ce.z,null)}}const ye=b.children;for(let ze=0,Ye=ye.length;ze<Ye;ze++)en(ye[ze],Z,le,ce)}function xr(b,Z,le,ce){const j=b.opaque,ye=b.transmissive,ze=b.transparent;y.setupLightsView(le),pe===!0&&Te.setGlobalState(T.clippingPlanes,le),ce&&oe.viewport(B.copy(ce)),j.length>0&&Pi(j,Z,le),ye.length>0&&Pi(ye,Z,le),ze.length>0&&Pi(ze,Z,le),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function yr(b,Z,le,ce){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[ce.id]===void 0&&(y.state.transmissionRenderTarget[ce.id]=new Es(1,1,{generateMipmaps:!0,type:Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float")?ga:cr,minFilter:Ss,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:kt.workingColorSpace}));const ye=y.state.transmissionRenderTarget[ce.id],ze=ce.viewport||B;ye.setSize(ze.z,ze.w);const Ye=T.getRenderTarget();T.setRenderTarget(ye),T.getClearColor(W),se=T.getClearAlpha(),se<1&&T.setClearColor(16777215,.5),T.clear(),me&&tt.render(le);const Xe=T.toneMapping;T.toneMapping=zr;const lt=ce.viewport;if(ce.viewport!==void 0&&(ce.viewport=void 0),y.setupLightsView(ce),pe===!0&&Te.setGlobalState(T.clippingPlanes,ce),Pi(b,le,ce),D.updateMultisampleRenderTarget(ye),D.updateRenderTargetMipmap(ye),Se.has("WEBGL_multisampled_render_to_texture")===!1){let mt=!1;for(let nt=0,gt=Z.length;nt<gt;nt++){const Dt=Z[nt],Ft=Dt.object,Ht=Dt.geometry,It=Dt.material,ct=Dt.group;if(It.side===Gi&&Ft.layers.test(ce.layers)){const tn=It.side;It.side=Yn,It.needsUpdate=!0,jr(Ft,le,ce,Ht,It,ct),It.side=tn,It.needsUpdate=!0,mt=!0}}mt===!0&&(D.updateMultisampleRenderTarget(ye),D.updateRenderTargetMipmap(ye))}T.setRenderTarget(Ye),T.setClearColor(W,se),lt!==void 0&&(ce.viewport=lt),T.toneMapping=Xe}function Pi(b,Z,le){const ce=Z.isScene===!0?Z.overrideMaterial:null;for(let j=0,ye=b.length;j<ye;j++){const ze=b[j],Ye=ze.object,Xe=ze.geometry,lt=ce===null?ze.material:ce,mt=ze.group;Ye.layers.test(le.layers)&&jr(Ye,Z,le,Xe,lt,mt)}}function jr(b,Z,le,ce,j,ye){b.onBeforeRender(T,Z,le,ce,j,ye),b.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),j.onBeforeRender(T,Z,le,ce,b,ye),j.transparent===!0&&j.side===Gi&&j.forceSinglePass===!1?(j.side=Yn,j.needsUpdate=!0,T.renderBufferDirect(le,Z,ce,j,b,ye),j.side=Or,j.needsUpdate=!0,T.renderBufferDirect(le,Z,ce,j,b,ye),j.side=Gi):T.renderBufferDirect(le,Z,ce,j,b,ye),b.onAfterRender(T,Z,le,ce,j,ye)}function Li(b,Z,le){Z.isScene!==!0&&(Z=ft);const ce=Ue.get(b),j=y.state.lights,ye=y.state.shadowsArray,ze=j.state.version,Ye=Ke.getParameters(b,j.state,ye,Z,le),Xe=Ke.getProgramCacheKey(Ye);let lt=ce.programs;ce.environment=b.isMeshStandardMaterial?Z.environment:null,ce.fog=Z.fog,ce.envMap=(b.isMeshStandardMaterial?K:R).get(b.envMap||ce.environment),ce.envMapRotation=ce.environment!==null&&b.envMap===null?Z.environmentRotation:b.envMapRotation,lt===void 0&&(b.addEventListener("dispose",ut),lt=new Map,ce.programs=lt);let mt=lt.get(Xe);if(mt!==void 0){if(ce.currentProgram===mt&&ce.lightsStateVersion===ze)return Kn(b,Ye),mt}else Ye.uniforms=Ke.getUniforms(b),b.onBeforeCompile(Ye,T),mt=Ke.acquireProgram(Ye,Xe),lt.set(Xe,mt),ce.uniforms=Ye.uniforms;const nt=ce.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(nt.clippingPlanes=Te.uniform),Kn(b,Ye),ce.needsLights=Bo(b),ce.lightsStateVersion=ze,ce.needsLights&&(nt.ambientLightColor.value=j.state.ambient,nt.lightProbe.value=j.state.probe,nt.directionalLights.value=j.state.directional,nt.directionalLightShadows.value=j.state.directionalShadow,nt.spotLights.value=j.state.spot,nt.spotLightShadows.value=j.state.spotShadow,nt.rectAreaLights.value=j.state.rectArea,nt.ltc_1.value=j.state.rectAreaLTC1,nt.ltc_2.value=j.state.rectAreaLTC2,nt.pointLights.value=j.state.point,nt.pointLightShadows.value=j.state.pointShadow,nt.hemisphereLights.value=j.state.hemi,nt.directionalShadowMap.value=j.state.directionalShadowMap,nt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,nt.spotShadowMap.value=j.state.spotShadowMap,nt.spotLightMatrix.value=j.state.spotLightMatrix,nt.spotLightMap.value=j.state.spotLightMap,nt.pointShadowMap.value=j.state.pointShadowMap,nt.pointShadowMatrix.value=j.state.pointShadowMatrix),ce.currentProgram=mt,ce.uniformsList=null,mt}function Yr(b){if(b.uniformsList===null){const Z=b.currentProgram.getUniforms();b.uniformsList=lc.seqWithValue(Z.seq,b.uniforms)}return b.uniformsList}function Kn(b,Z){const le=Ue.get(b);le.outputColorSpace=Z.outputColorSpace,le.batching=Z.batching,le.batchingColor=Z.batchingColor,le.instancing=Z.instancing,le.instancingColor=Z.instancingColor,le.instancingMorph=Z.instancingMorph,le.skinning=Z.skinning,le.morphTargets=Z.morphTargets,le.morphNormals=Z.morphNormals,le.morphColors=Z.morphColors,le.morphTargetsCount=Z.morphTargetsCount,le.numClippingPlanes=Z.numClippingPlanes,le.numIntersection=Z.numClipIntersection,le.vertexAlphas=Z.vertexAlphas,le.vertexTangents=Z.vertexTangents,le.toneMapping=Z.toneMapping}function Sr(b,Z,le,ce,j){Z.isScene!==!0&&(Z=ft),D.resetTextureUnits();const ye=Z.fog,ze=ce.isMeshStandardMaterial?Z.environment:null,Ye=O===null?T.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:co,Xe=(ce.isMeshStandardMaterial?K:R).get(ce.envMap||ze),lt=ce.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,mt=!!le.attributes.tangent&&(!!ce.normalMap||ce.anisotropy>0),nt=!!le.morphAttributes.position,gt=!!le.morphAttributes.normal,Dt=!!le.morphAttributes.color;let Ft=zr;ce.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Ft=T.toneMapping);const Ht=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,It=Ht!==void 0?Ht.length:0,ct=Ue.get(ce),tn=y.state.lights;if(pe===!0&&(Ee===!0||b!==C)){const qt=b===C&&ce.id===P;Te.setState(ce,b,qt)}let Pt=!1;ce.version===ct.__version?(ct.needsLights&&ct.lightsStateVersion!==tn.state.version||ct.outputColorSpace!==Ye||j.isBatchedMesh&&ct.batching===!1||!j.isBatchedMesh&&ct.batching===!0||j.isBatchedMesh&&ct.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&ct.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&ct.instancing===!1||!j.isInstancedMesh&&ct.instancing===!0||j.isSkinnedMesh&&ct.skinning===!1||!j.isSkinnedMesh&&ct.skinning===!0||j.isInstancedMesh&&ct.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&ct.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&ct.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&ct.instancingMorph===!1&&j.morphTexture!==null||ct.envMap!==Xe||ce.fog===!0&&ct.fog!==ye||ct.numClippingPlanes!==void 0&&(ct.numClippingPlanes!==Te.numPlanes||ct.numIntersection!==Te.numIntersection)||ct.vertexAlphas!==lt||ct.vertexTangents!==mt||ct.morphTargets!==nt||ct.morphNormals!==gt||ct.morphColors!==Dt||ct.toneMapping!==Ft||ct.morphTargetsCount!==It)&&(Pt=!0):(Pt=!0,ct.__version=ce.version);let pn=ct.currentProgram;Pt===!0&&(pn=Li(ce,Z,j));let En=!1,Tn=!1,Mr=!1;const wt=pn.getUniforms(),nn=ct.uniforms;if(oe.useProgram(pn.program)&&(En=!0,Tn=!0,Mr=!0),ce.id!==P&&(P=ce.id,Tn=!0),En||C!==b){oe.buffers.depth.getReversed()?(_e.copy(b.projectionMatrix),m_(_e),g_(_e),wt.setValue(N,"projectionMatrix",_e)):wt.setValue(N,"projectionMatrix",b.projectionMatrix),wt.setValue(N,"viewMatrix",b.matrixWorldInverse);const Vt=wt.map.cameraPosition;Vt!==void 0&&Vt.setValue(N,Be.setFromMatrixPosition(b.matrixWorld)),ve.logarithmicDepthBuffer&&wt.setValue(N,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(ce.isMeshPhongMaterial||ce.isMeshToonMaterial||ce.isMeshLambertMaterial||ce.isMeshBasicMaterial||ce.isMeshStandardMaterial||ce.isShaderMaterial)&&wt.setValue(N,"isOrthographic",b.isOrthographicCamera===!0),C!==b&&(C=b,Tn=!0,Mr=!0)}if(j.isSkinnedMesh){wt.setOptional(N,j,"bindMatrix"),wt.setOptional(N,j,"bindMatrixInverse");const qt=j.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),wt.setValue(N,"boneTexture",qt.boneTexture,D))}j.isBatchedMesh&&(wt.setOptional(N,j,"batchingTexture"),wt.setValue(N,"batchingTexture",j._matricesTexture,D),wt.setOptional(N,j,"batchingIdTexture"),wt.setValue(N,"batchingIdTexture",j._indirectTexture,D),wt.setOptional(N,j,"batchingColorTexture"),j._colorsTexture!==null&&wt.setValue(N,"batchingColorTexture",j._colorsTexture,D));const $t=le.morphAttributes;if(($t.position!==void 0||$t.normal!==void 0||$t.color!==void 0)&&st.update(j,le,pn),(Tn||ct.receiveShadow!==j.receiveShadow)&&(ct.receiveShadow=j.receiveShadow,wt.setValue(N,"receiveShadow",j.receiveShadow)),ce.isMeshGouraudMaterial&&ce.envMap!==null&&(nn.envMap.value=Xe,nn.flipEnvMap.value=Xe.isCubeTexture&&Xe.isRenderTargetTexture===!1?-1:1),ce.isMeshStandardMaterial&&ce.envMap===null&&Z.environment!==null&&(nn.envMapIntensity.value=Z.environmentIntensity),Tn&&(wt.setValue(N,"toneMappingExposure",T.toneMappingExposure),ct.needsLights&&Jn(nn,Mr),ye&&ce.fog===!0&&ke.refreshFogUniforms(nn,ye),ke.refreshMaterialUniforms(nn,ce,V,te,y.state.transmissionRenderTarget[b.id]),lc.upload(N,Yr(ct),nn,D)),ce.isShaderMaterial&&ce.uniformsNeedUpdate===!0&&(lc.upload(N,Yr(ct),nn,D),ce.uniformsNeedUpdate=!1),ce.isSpriteMaterial&&wt.setValue(N,"center",j.center),wt.setValue(N,"modelViewMatrix",j.modelViewMatrix),wt.setValue(N,"normalMatrix",j.normalMatrix),wt.setValue(N,"modelMatrix",j.matrixWorld),ce.isShaderMaterial||ce.isRawShaderMaterial){const qt=ce.uniformsGroups;for(let Vt=0,di=qt.length;Vt<di;Vt++){const Et=qt[Vt];Y.update(Et,pn),Y.bind(Et,pn)}}return pn}function Jn(b,Z){b.ambientLightColor.needsUpdate=Z,b.lightProbe.needsUpdate=Z,b.directionalLights.needsUpdate=Z,b.directionalLightShadows.needsUpdate=Z,b.pointLights.needsUpdate=Z,b.pointLightShadows.needsUpdate=Z,b.spotLights.needsUpdate=Z,b.spotLightShadows.needsUpdate=Z,b.rectAreaLights.needsUpdate=Z,b.hemisphereLights.needsUpdate=Z}function Bo(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(b,Z,le){Ue.get(b.texture).__webglTexture=Z,Ue.get(b.depthTexture).__webglTexture=le;const ce=Ue.get(b);ce.__hasExternalTextures=!0,ce.__autoAllocateDepthBuffer=le===void 0,ce.__autoAllocateDepthBuffer||Se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ce.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,Z){const le=Ue.get(b);le.__webglFramebuffer=Z,le.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(b,Z=0,le=0){O=b,L=Z,U=le;let ce=!0,j=null,ye=!1,ze=!1;if(b){const Xe=Ue.get(b);if(Xe.__useDefaultFramebuffer!==void 0)oe.bindFramebuffer(N.FRAMEBUFFER,null),ce=!1;else if(Xe.__webglFramebuffer===void 0)D.setupRenderTarget(b);else if(Xe.__hasExternalTextures)D.rebindTextures(b,Ue.get(b.texture).__webglTexture,Ue.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const nt=b.depthTexture;if(Xe.__boundDepthTexture!==nt){if(nt!==null&&Ue.has(nt)&&(b.width!==nt.image.width||b.height!==nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(b)}}const lt=b.texture;(lt.isData3DTexture||lt.isDataArrayTexture||lt.isCompressedArrayTexture)&&(ze=!0);const mt=Ue.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(mt[Z])?j=mt[Z][le]:j=mt[Z],ye=!0):b.samples>0&&D.useMultisampledRTT(b)===!1?j=Ue.get(b).__webglMultisampledFramebuffer:Array.isArray(mt)?j=mt[le]:j=mt,B.copy(b.viewport),J.copy(b.scissor),q=b.scissorTest}else B.copy(F).multiplyScalar(V).floor(),J.copy(ie).multiplyScalar(V).floor(),q=Ne;if(oe.bindFramebuffer(N.FRAMEBUFFER,j)&&ce&&oe.drawBuffers(b,j),oe.viewport(B),oe.scissor(J),oe.setScissorTest(q),ye){const Xe=Ue.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Xe.__webglTexture,le)}else if(ze){const Xe=Ue.get(b.texture),lt=Z||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Xe.__webglTexture,le||0,lt)}P=-1},this.readRenderTargetPixels=function(b,Z,le,ce,j,ye,ze){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ye=Ue.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ze!==void 0&&(Ye=Ye[ze]),Ye){oe.bindFramebuffer(N.FRAMEBUFFER,Ye);try{const Xe=b.texture,lt=Xe.format,mt=Xe.type;if(!ve.textureFormatReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ve.textureTypeReadable(mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=b.width-ce&&le>=0&&le<=b.height-j&&N.readPixels(Z,le,ce,j,at.convert(lt),at.convert(mt),ye)}finally{const Xe=O!==null?Ue.get(O).__webglFramebuffer:null;oe.bindFramebuffer(N.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(b,Z,le,ce,j,ye,ze){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ye=Ue.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ze!==void 0&&(Ye=Ye[ze]),Ye){const Xe=b.texture,lt=Xe.format,mt=Xe.type;if(!ve.textureFormatReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ve.textureTypeReadable(mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=b.width-ce&&le>=0&&le<=b.height-j){oe.bindFramebuffer(N.FRAMEBUFFER,Ye);const nt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,nt),N.bufferData(N.PIXEL_PACK_BUFFER,ye.byteLength,N.STREAM_READ),N.readPixels(Z,le,ce,j,at.convert(lt),at.convert(mt),0);const gt=O!==null?Ue.get(O).__webglFramebuffer:null;oe.bindFramebuffer(N.FRAMEBUFFER,gt);const Dt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await p_(N,Dt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,nt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ye),N.deleteBuffer(nt),N.deleteSync(Dt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,Z=null,le=0){b.isTexture!==!0&&(mo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,b=arguments[1]);const ce=Math.pow(2,-le),j=Math.floor(b.image.width*ce),ye=Math.floor(b.image.height*ce),ze=Z!==null?Z.x:0,Ye=Z!==null?Z.y:0;D.setTexture2D(b,0),N.copyTexSubImage2D(N.TEXTURE_2D,le,0,0,ze,Ye,j,ye),oe.unbindTexture()};const $r=N.createFramebuffer(),Zr=N.createFramebuffer();this.copyTextureToTexture=function(b,Z,le=null,ce=null,j=0,ye=null){b.isTexture!==!0&&(mo("WebGLRenderer: copyTextureToTexture function signature has changed."),ce=arguments[0]||null,b=arguments[1],Z=arguments[2],ye=arguments[3]||0,le=null),ye===null&&(j!==0?(mo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ye=j,j=0):ye=0);let ze,Ye,Xe,lt,mt,nt,gt,Dt,Ft;const Ht=b.isCompressedTexture?b.mipmaps[ye]:b.image;if(le!==null)ze=le.max.x-le.min.x,Ye=le.max.y-le.min.y,Xe=le.isBox3?le.max.z-le.min.z:1,lt=le.min.x,mt=le.min.y,nt=le.isBox3?le.min.z:0;else{const $t=Math.pow(2,-j);ze=Math.floor(Ht.width*$t),Ye=Math.floor(Ht.height*$t),b.isDataArrayTexture?Xe=Ht.depth:b.isData3DTexture?Xe=Math.floor(Ht.depth*$t):Xe=1,lt=0,mt=0,nt=0}ce!==null?(gt=ce.x,Dt=ce.y,Ft=ce.z):(gt=0,Dt=0,Ft=0);const It=at.convert(Z.format),ct=at.convert(Z.type);let tn;Z.isData3DTexture?(D.setTexture3D(Z,0),tn=N.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(D.setTexture2DArray(Z,0),tn=N.TEXTURE_2D_ARRAY):(D.setTexture2D(Z,0),tn=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,Z.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,Z.unpackAlignment);const Pt=N.getParameter(N.UNPACK_ROW_LENGTH),pn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),En=N.getParameter(N.UNPACK_SKIP_PIXELS),Tn=N.getParameter(N.UNPACK_SKIP_ROWS),Mr=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ht.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ht.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,lt),N.pixelStorei(N.UNPACK_SKIP_ROWS,mt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,nt);const wt=b.isDataArrayTexture||b.isData3DTexture,nn=Z.isDataArrayTexture||Z.isData3DTexture;if(b.isDepthTexture){const $t=Ue.get(b),qt=Ue.get(Z),Vt=Ue.get($t.__renderTarget),di=Ue.get(qt.__renderTarget);oe.bindFramebuffer(N.READ_FRAMEBUFFER,Vt.__webglFramebuffer),oe.bindFramebuffer(N.DRAW_FRAMEBUFFER,di.__webglFramebuffer);for(let Et=0;Et<Xe;Et++)wt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ue.get(b).__webglTexture,j,nt+Et),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ue.get(Z).__webglTexture,ye,Ft+Et)),N.blitFramebuffer(lt,mt,ze,Ye,gt,Dt,ze,Ye,N.DEPTH_BUFFER_BIT,N.NEAREST);oe.bindFramebuffer(N.READ_FRAMEBUFFER,null),oe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(j!==0||b.isRenderTargetTexture||Ue.has(b)){const $t=Ue.get(b),qt=Ue.get(Z);oe.bindFramebuffer(N.READ_FRAMEBUFFER,$r),oe.bindFramebuffer(N.DRAW_FRAMEBUFFER,Zr);for(let Vt=0;Vt<Xe;Vt++)wt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,$t.__webglTexture,j,nt+Vt):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,$t.__webglTexture,j),nn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,qt.__webglTexture,ye,Ft+Vt):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,qt.__webglTexture,ye),j!==0?N.blitFramebuffer(lt,mt,ze,Ye,gt,Dt,ze,Ye,N.COLOR_BUFFER_BIT,N.NEAREST):nn?N.copyTexSubImage3D(tn,ye,gt,Dt,Ft+Vt,lt,mt,ze,Ye):N.copyTexSubImage2D(tn,ye,gt,Dt,lt,mt,ze,Ye);oe.bindFramebuffer(N.READ_FRAMEBUFFER,null),oe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else nn?b.isDataTexture||b.isData3DTexture?N.texSubImage3D(tn,ye,gt,Dt,Ft,ze,Ye,Xe,It,ct,Ht.data):Z.isCompressedArrayTexture?N.compressedTexSubImage3D(tn,ye,gt,Dt,Ft,ze,Ye,Xe,It,Ht.data):N.texSubImage3D(tn,ye,gt,Dt,Ft,ze,Ye,Xe,It,ct,Ht):b.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ye,gt,Dt,ze,Ye,It,ct,Ht.data):b.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ye,gt,Dt,Ht.width,Ht.height,It,Ht.data):N.texSubImage2D(N.TEXTURE_2D,ye,gt,Dt,ze,Ye,It,ct,Ht);N.pixelStorei(N.UNPACK_ROW_LENGTH,Pt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,pn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,En),N.pixelStorei(N.UNPACK_SKIP_ROWS,Tn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Mr),ye===0&&Z.generateMipmaps&&N.generateMipmap(tn),oe.unbindTexture()},this.copyTextureToTexture3D=function(b,Z,le=null,ce=null,j=0){return b.isTexture!==!0&&(mo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),le=arguments[0]||null,ce=arguments[1]||null,b=arguments[2],Z=arguments[3],j=arguments[4]||0),mo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,Z,le,ce,j)},this.initRenderTarget=function(b){Ue.get(b).__webglFramebuffer===void 0&&D.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?D.setTextureCube(b,0):b.isData3DTexture?D.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?D.setTexture2DArray(b,0):D.setTexture2D(b,0),oe.unbindTexture()},this.resetState=function(){L=0,U=0,O=null,oe.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=kt._getDrawingBufferColorSpace(e),t.unpackColorSpace=kt._getUnpackColorSpace()}}function ad(s=1){const r=document.createElement("canvas");r.width=512,r.height=512;const o=r.getContext("2d"),l=document.createElement("canvas");l.width=512,l.height=512;const c=l.getContext("2d"),f=document.createElement("canvas");f.width=512,f.height=512;const d=f.getContext("2d"),h=Math.round(138*s),g=Math.round(74*s),m=Math.round(24*s);o.fillStyle=`rgb(${h},${g},${m})`,o.fillRect(0,0,512,512),c.fillStyle="rgb(128,128,128)",c.fillRect(0,0,512,512),d.fillStyle="rgb(156,156,156)",d.fillRect(0,0,512,512);const v=o.getImageData(0,0,512,512),x=c.getImageData(0,0,512,512),M=d.getImageData(0,0,512,512),E=v.data,S=x.data,y=M.data,I=new Float32Array(512);for(let L=0;L<512;L++){const U=Math.sin(L*12.9898)*43758.5453,O=Math.sin(L*4.13)*19283.17;I[L]=(U-Math.floor(U)-.5)*12+(O-Math.floor(O)-.5)*9}for(let L=0;L<512;L++){const U=L/512;for(let O=0;O<512;O++){const P=O/512,C=(L*512+O)*4,B=Math.sin(U*Math.PI*2*4+Math.sin(P*Math.PI*2)*1.4)*6.5+Math.sin(U*Math.PI*2*11+Math.cos(P*Math.PI*2*2)*.9)*4,J=Math.sin(Math.floor(O/14)*17.3+L*53.7)*43758.5453,q=J-Math.floor(J),W=q>.88?-11:q<.08?5:0,se=I[L]*.65+B+W;E[C]=Math.max(16,Math.min(255,h+se*1.05)),E[C+1]=Math.max(8,Math.min(255,g+se*.64)),E[C+2]=Math.max(3,Math.min(255,m+se*.3)),E[C+3]=255;const H=Math.max(0,Math.min(255,128+I[L]*.7+W*1.4));S[C]=S[C+1]=S[C+2]=H,S[C+3]=255;const te=Math.max(115,Math.min(225,168-B*1.1-W));y[C]=y[C+1]=y[C+2]=te,y[C+3]=255}}o.putImageData(v,0,0),c.putImageData(x,0,0),d.putImageData(M,0,0);const w=new Fn(r);w.colorSpace=Bt,w.wrapS=w.wrapT=Wi,w.anisotropy=8;const T=new Fn(l);T.wrapS=T.wrapT=Wi;const z=new Fn(f);return z.wrapS=z.wrapT=Wi,{map:w,roughnessMap:z,bumpMap:T}}function b1(){const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d"),r=document.createElement("canvas");r.width=512,r.height=512;const o=r.getContext("2d"),l=t.createImageData(512,512),c=o.createImageData(512,512);for(let h=0;h<512;h++)for(let g=0;g<512;g++){const m=(h*512+g)*4,v=Math.sin(g*12.9898+h*78.233)*43758.5453,x=(v-Math.floor(v)-.5)*9,M=Math.sin(g/512*Math.PI*6+Math.cos(h/512*Math.PI*4))*3.5;l.data[m]=Math.min(255,Math.max(0,218+x+M)),l.data[m+1]=Math.min(255,Math.max(0,207+x+M)),l.data[m+2]=Math.min(255,Math.max(0,190+x+M)),l.data[m+3]=255;const E=Math.min(255,Math.max(0,128+x*2.6+M*2));c.data[m]=c.data[m+1]=c.data[m+2]=E,c.data[m+3]=255}t.putImageData(l,0,0),o.putImageData(c,0,0);const f=new Fn(e);f.colorSpace=Bt,f.wrapS=f.wrapT=Wi,f.repeat.set(4,2.5);const d=new Fn(r);return d.wrapS=d.wrapT=Wi,d.repeat.set(4,2.5),{map:f,bumpMap:d}}function Fm(s=!0){const r=document.createElement("canvas");r.width=512,r.height=512;const o=r.getContext("2d"),l=o.createImageData(512,512);for(let f=0;f<512;f++){const d=Math.sin(f*91.7)*43758.5453,h=(d-Math.floor(d)-.5)*20;for(let g=0;g<512;g++){const m=Math.sin(g*73.1)*29183.13,v=(m-Math.floor(m)-.5)*20,x=s?v:h,M=Math.sin(g*19.1+f*47.3)*15173.3%1*5,E=Math.max(175,Math.min(248,216+x+M)),S=(f*512+g)*4;l.data[S]=E,l.data[S+1]=Math.round(E*.99),l.data[S+2]=Math.round(E*.96),l.data[S+3]=255}}o.putImageData(l,0,0);const c=new Fn(r);return c.colorSpace=Bt,c.wrapS=c.wrapT=Wi,c.anisotropy=8,c}function P1(s){const r=document.createElement("canvas");r.width=1024,r.height=160;const o=r.getContext("2d");o.drawImage(s,0,0,1024,160),o.save(),o.font="600 22px Inter, system-ui, sans-serif",o.letterSpacing="4.5px",o.fillStyle="rgba(18, 8, 2, 0.62)",o.fillText("VINYL FOR WINDOWS",88,92),o.fillStyle="rgba(255, 215, 170, 0.12)",o.fillText("VINYL FOR WINDOWS",88,94),o.restore();const l=document.createElement("canvas");l.width=1024,l.height=160;const c=l.getContext("2d");c.fillStyle="#808080",c.fillRect(0,0,1024,160),c.font="600 22px Inter, system-ui, sans-serif",c.letterSpacing="4.5px",c.fillStyle="#303030",c.fillText("VINYL FOR WINDOWS",88,92);const f=new Fn(r);f.colorSpace=Bt,f.anisotropy=8;const d=new Fn(l);return{map:f,bumpMap:d}}function Om(s){const r=document.createElement("canvas");r.width=768,r.height=560;const o=r.getContext("2d");if(s==="day"){const c=o.createLinearGradient(0,0,768,560);c.addColorStop(0,"#b8bea6"),c.addColorStop(.55,"#9ea98e"),c.addColorStop(1,"#7e8e74"),o.fillStyle=c,o.fillRect(0,0,768,560),o.strokeStyle="rgba(45, 62, 52, 0.22)",o.lineWidth=2;for(let h=0;h<14;h++){o.beginPath();const g=70+h*36;o.moveTo(0,g),o.bezierCurveTo(768*.3,g-12,768*.65,g+14,768,g-4),o.stroke()}const f=[{x:210,y:170,rx:145,ry:95,rot:-.18,c1:"#3f5a42",c2:"#283d2c"},{x:520,y:265,rx:175,ry:112,rot:.14,c1:"#4c684b",c2:"#2d4330"},{x:350,y:420,rx:160,ry:92,rot:-.06,c1:"#354e39",c2:"#213325"},{x:640,y:115,rx:110,ry:72,rot:.25,c1:"#587353",c2:"#394f38"}];for(const h of f){o.save(),o.translate(h.x,h.y),o.rotate(h.rot);const g=o.createRadialGradient(-20,-15,10,0,0,h.rx);g.addColorStop(0,h.c1),g.addColorStop(1,h.c2),o.fillStyle=g,o.beginPath(),o.ellipse(0,0,h.rx,h.ry,0,0,Math.PI*2),o.fill(),o.strokeStyle="rgba(22, 34, 24, 0.65)",o.lineWidth=2.5,o.stroke(),o.strokeStyle="rgba(182, 198, 165, 0.26)",o.lineWidth=1.4;for(let m=0;m<10;m++){const v=m/10*Math.PI*2;o.beginPath(),o.moveTo(0,0),o.lineTo(Math.cos(v)*h.rx*.88,Math.sin(v)*h.ry*.88),o.stroke()}o.restore()}const d=[{x:425,y:318,r:28},{x:258,y:272,r:20},{x:590,y:382,r:24}];for(const h of d){o.save(),o.translate(h.x,h.y);for(let g=0;g<7;g++)o.rotate(Math.PI*2/7),o.fillStyle="#efe9dc",o.beginPath(),o.ellipse(0,-h.r*.45,h.r*.34,h.r*.65,0,0,Math.PI*2),o.fill();o.fillStyle="#d3a24a",o.beginPath(),o.arc(0,0,h.r*.24,0,Math.PI*2),o.fill(),o.restore()}o.fillStyle="#c43c29",o.fillRect(36,395,32,118),o.strokeStyle="#231915",o.lineWidth=2,o.strokeRect(36,395,32,118),o.fillStyle="#f2e7d5";for(let h=0;h<4;h++)o.fillRect(46,410+h*25,12,14)}else{const c=o.createRadialGradient(384,252,40,384,280,537.5999999999999);c.addColorStop(0,"#1f1c18"),c.addColorStop(1,"#0b0a09"),o.fillStyle=c,o.fillRect(0,0,768,560),o.strokeStyle="#2d3b26",o.lineWidth=5;for(let d=0;d<9;d++)o.beginPath(),o.moveTo(768*.5,560*.88),o.quadraticCurveTo(768*(.25+d*.06),560*.5,768*(.22+d*.07),560*(.16+d%3*.14)),o.stroke();const f=[{x:340,y:210,r:54,c:"#8e3b46"},{x:445,y:170,r:48,c:"#c79d52"},{x:280,y:310,r:44,c:"#49616e"},{x:485,y:325,r:58,c:"#a68c4c"},{x:390,y:285,r:42,c:"#b55d4c"},{x:365,y:120,r:38,c:"#6b4c6e"}];for(const d of f){const h=o.createRadialGradient(d.x-10,d.y-10,4,d.x,d.y,d.r);h.addColorStop(0,d.c),h.addColorStop(.7,d.c+"aa"),h.addColorStop(1,"rgba(12,10,9,0)"),o.fillStyle=h,o.beginPath(),o.arc(d.x,d.y,d.r,0,Math.PI*2),o.fill()}}const l=new Fn(r);return l.colorSpace=Bt,l.anisotropy=8,l}function Fo(s){const t=document.createElement("canvas");t.width=640,t.height=640;const r=t.getContext("2d");if(s===0){const o=r.createLinearGradient(0,0,640,640);o.addColorStop(0,"#191724"),o.addColorStop(.5,"#3b2838"),o.addColorStop(1,"#c47c4b"),r.fillStyle=o,r.fillRect(0,0,640,640);const l=r.createRadialGradient(640*.5,640*.44,10,640*.5,640*.44,145);l.addColorStop(0,"#ffe4b5"),l.addColorStop(.55,"#e59256"),l.addColorStop(1,"rgba(229,146,86,0)"),r.fillStyle=l,r.beginPath(),r.arc(640*.5,640*.44,145,0,Math.PI*2),r.fill(),r.fillStyle="#121018",r.fillRect(0,420,170,220),r.fillRect(150,380,165,260),r.fillRect(300,445,160,195),r.fillRect(440,395,200,245),r.fillStyle="rgba(255,244,228,0.9)",r.font="italic 46px Georgia, serif",r.fillText("Roof Tops",48,92),r.font="500 18px Inter, sans-serif",r.fillStyle="rgba(255,244,228,0.62)",r.fillText("HOLIZNACC0 · LATE NIGHT SESSIONS",50,126)}else if(s===1){const o=r.createLinearGradient(0,0,0,640);o.addColorStop(0,"#102534"),o.addColorStop(.6,"#1f4959"),o.addColorStop(1,"#87a899"),r.fillStyle=o,r.fillRect(0,0,640,640),r.strokeStyle="rgba(235, 245, 238, 0.25)",r.lineWidth=3;for(let l=0;l<8;l++)r.beginPath(),r.arc(640*.5,640*.52,60+l*28,0,Math.PI*2),r.stroke();r.fillStyle="#f2efe9",r.font="italic 44px Georgia, serif",r.fillText("Peaceful Drift",48,560),r.font="500 17px Inter, sans-serif",r.fillStyle="rgba(242,239,233,0.65)",r.fillText("HOLIZNACC0 · INSTRUMENTAL LP",50,592)}else if(s===2){const o=r.createRadialGradient(320,280,40,320,320,400);o.addColorStop(0,"#595550"),o.addColorStop(1,"#151413"),r.fillStyle=o,r.fillRect(0,0,640,640),r.strokeStyle="rgba(235,222,202,0.5)",r.lineWidth=2,r.strokeRect(48,48,544,544),r.fillStyle="#e8dfd1",r.font="italic 52px Georgia, serif",r.fillText("Nocturne IV",84,330)}else if(s===3){const o=r.createLinearGradient(0,0,640,640);o.addColorStop(0,"#b82918"),o.addColorStop(1,"#4a0e09"),r.fillStyle=o,r.fillRect(0,0,640,640),r.fillStyle="rgba(255,190,150,0.2)",r.beginPath(),r.arc(360,300,190,0,Math.PI*2),r.fill(),r.fillStyle="#ffd7c2",r.font="600 34px Inter, sans-serif",r.fillText("ACTUAL LIFE",48,92)}else r.fillStyle="#EAE2D3",r.fillRect(0,0,640,640),r.fillStyle="#1E3A5F",r.fillRect(56,150,528,430),r.fillStyle="#C97A3E",r.beginPath(),r.arc(320,370,115,0,Math.PI*2),r.fill(),r.fillStyle="#1d1b18",r.font="700 38px Inter, sans-serif",r.fillText("BLUE NOTE '64",56,108);return t.toDataURL("image/jpeg",.92)}function km(s,e){const t=e==="night"?.42:e==="overhead"?2.38:2.52,r=e==="night"?new xt(1,.72,.42):e==="overhead"?new xt(.95,.94,.92):new xt(1,.95,.86);return new _r({uniforms:{uLabelTex:{value:s},uPrevLabelTex:{value:s},uLabelMix:{value:1},uSpinAngle:{value:0},uLightAngle:{value:t},uSpecColor:{value:r},uSpecIntensity:{value:e==="overhead"?.48:e==="night"?.56:.44},uAmbientTint:{value:e==="night"?new xt(.11,.075,.048):new xt(.085,.084,.086)}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D uLabelTex;
      uniform sampler2D uPrevLabelTex;
      uniform float uLabelMix;
      uniform float uSpinAngle;
      uniform float uLightAngle;
      uniform vec3 uSpecColor;
      uniform float uSpecIntensity;
      uniform vec3 uAmbientTint;

      varying vec2 vUv;

      float hash11(float p) {
        p = fract(p * 0.1031);
        p *= p + 33.33;
        p *= p + p;
        return fract(p);
      }

      void main() {
        vec2 p = (vUv - 0.5) * 2.0;
        float r = length(p);
        if (r > 1.0) discard;

        // Center spindle hole
        if (r < 0.026) {
          gl_FragColor = vec4(0.12, 0.10, 0.08, 1.0);
          return;
        }

        float worldAngle = atan(p.y, p.x);
        float discAngle = worldAngle - uSpinAngle;

        // Center paper record label (~33.5% of LP radius)
        if (r < 0.338) {
          vec2 rotP = vec2(
            cos(-uSpinAngle) * p.x - sin(-uSpinAngle) * p.y,
            sin(-uSpinAngle) * p.x + cos(-uSpinAngle) * p.y
          );
          vec2 labelUv = (rotP / 0.338) * 0.5 + 0.5;
          // Correct orientation
          labelUv.y = 1.0 - labelUv.y;

          vec3 colNew = texture2D(uLabelTex, labelUv).rgb;
          vec3 colOld = texture2D(uPrevLabelTex, labelUv).rgb;
          vec3 labelCol = mix(colOld, colNew, clamp(uLabelMix, 0.0, 1.0));

          // Subtle paper texture & pressed center ring ridge on vinyl label
          float stamperRing = smoothstep(0.008, 0.0, abs(r - 0.175)) * 0.08;
          float outerLip = smoothstep(0.326, 0.338, r) * 0.22;
          // Subtle directional shading across label matching room light
          float labelLight = 0.88 + 0.16 * cos(worldAngle - uLightAngle);
          labelCol = labelCol * labelLight + stamperRing - outerLip;

          gl_FragColor = vec4(labelCol, 1.0);
          return;
        }

        // Black vinyl run-out (0.338..0.395), grooved music area (0.395..0.968), outer lead-in bevel (0.968..1.0)
        float inGrooves = smoothstep(0.392, 0.402, r) * (1.0 - smoothstep(0.964, 0.974, r));

        // Multi-scale concentric micro-grooves + track separator bands
        float fineGroove = sin(r * 920.0 + sin(discAngle * 3.0) * 0.35) * 0.5 + 0.5;
        float medGroove = sin(r * 240.0) * 0.5 + 0.5;
        float trackBand1 = smoothstep(0.009, 0.0, abs(r - 0.54));
        float trackBand2 = smoothstep(0.008, 0.0, abs(r - 0.69));
        float trackBand3 = smoothstep(0.008, 0.0, abs(r - 0.83));
        float trackSilence = clamp(trackBand1 + trackBand2 + trackBand3, 0.0, 1.0);

        float grooveMod = mix(0.65, 1.25, fineGroove * 0.65 + medGroove * 0.35);
        grooveMod = mix(grooveMod, 0.42, trackSilence * 0.75);

        // Dual opposing anisotropic specular wedges (stationary relative to light source!)
        float anisoAxis = abs(cos(worldAngle - uLightAngle));
        float broadCone = pow(anisoAxis, 7.0);
        float tightCone = pow(anisoAxis, 28.0);
        // Secondary subtle ambient bounce axis
        float bounceCone = pow(abs(sin(worldAngle - uLightAngle + 0.35)), 16.0) * 0.16;

        float spec = (broadCone * 0.58 + tightCone * 0.68 + bounceCone) * uSpecIntensity;
        spec *= mix(0.35, grooveMod, inGrooves);

        // Outer vinyl rim bevel sheen
        float rimBevel = smoothstep(0.974, 0.994, r) * (1.0 - smoothstep(0.994, 1.0, r));
        float rimSpec = rimBevel * (0.35 + 0.65 * pow(max(0.0, cos(worldAngle - uLightAngle)), 2.0));

        vec3 baseVinyl = uAmbientTint * (0.78 + 0.28 * fineGroove * inGrooves);
        vec3 finalCol = baseVinyl + uSpecColor * (spec + rimSpec * 0.55);

        float edgeAA = 1.0 - smoothstep(0.994, 1.0, r);
        gl_FragColor = vec4(finalCol, edgeAA);
      }
    `,transparent:!0})}typeof SuppressedError=="function"&&SuppressedError;async function Fa(s,e={},t){return window.__TAURI_INTERNALS__.invoke(s,e,t)}const Oo="Request cancelled",Ns=typeof FinalizationRegistry<"u"&&typeof WeakRef<"u"?new FinalizationRegistry(s=>{s()}):void 0;async function L1(s){const e=s.signal;if(e.aborted)throw new Error(Oo);if(s.body===null)return new ArrayBuffer(0);const t=s.body.getReader(),r=()=>{t.cancel().catch(()=>{})};e.addEventListener("abort",r,{once:!0});try{const o=new ReadableStream({async pull(l){const{done:c,value:f}=await t.read();c?l.close():l.enqueue(f)}});return await new Response(o).arrayBuffer()}catch(o){throw r(),o}finally{e.removeEventListener("abort",r),t.releaseLock()}}function zm(s,e,t){return Object.defineProperty(s,"url",{value:e,writable:!1}),Object.defineProperty(s,"headers",{value:new Headers(t),writable:!1}),Object.defineProperty(s,"clone",{value:function(){return zm(Response.prototype.clone.call(this),e,t)}}),s}async function D1(s,e){const t=e==null?void 0:e.maxRedirections,r=e==null?void 0:e.connectTimeout,o=e==null?void 0:e.proxy,l=e==null?void 0:e.danger;e&&(delete e.maxRedirections,delete e.connectTimeout,delete e.proxy,delete e.danger);const c=e!=null&&e.headers?e.headers instanceof Headers?e.headers:new Headers(e.headers):new Headers,f=new Request(s,e),d=f.signal,h=await L1(f);for(const[W,se]of f.headers)c.get(W)||c.set(W,se);const m=(c instanceof Headers?Array.from(c.entries()):Array.isArray(c)?c:Object.entries(c)).map(([W,se])=>[W,typeof se=="string"?se:se.toString()]);if(d.aborted)throw new Error(Oo);const v={method:f.method,url:f.url,headers:m,maxRedirections:t,connectTimeout:r,proxy:o,danger:l},x=await Fa("plugin:http|fetch",new Uint8Array(h),{headers:{"client-config":encodeURIComponent(JSON.stringify(v))}});let M=!1;const E=()=>{M||(M=!0,Fa("plugin:http|fetch_cancel",{rid:x}).catch(()=>{}))};if(d.aborted)throw E(),new Error(Oo);let S;try{d.addEventListener("abort",E,{once:!0}),S=await Fa("plugin:http|fetch_send",{rid:x})}catch(W){throw d.aborted?Object.assign(new Error(Oo),{cause:W}):W}finally{d.removeEventListener("abort",E)}if(d.aborted)throw E(),new Error(Oo);const{status:y,statusText:I,url:w,headers:T,rid:z}=S;let L;const U={};let O=!1;const P=()=>{O=!0,Ns==null||Ns.unregister(U),d.removeEventListener("abort",B),L=void 0},C=()=>O?Promise.resolve():(P(),Fa("plugin:http|fetch_cancel_body",{rid:z}).catch(()=>{})),B=()=>{var W;(W=L==null?void 0:L.deref())==null||W.error(Oo),C()},J=async W=>{try{const se=await Fa("plugin:http|fetch_read_body",{rid:z});if(O)return;const H=new Uint8Array(se),te=H[H.byteLength-1],V=H.slice(0,H.byteLength-1);if(te===1){P(),W.close();return}W.enqueue(V)}catch(se){if(O)return;W.error(se),C()}},q={start:W=>{L=Ns?new WeakRef(W):{deref:()=>W},d.addEventListener("abort",B,{once:!0})},pull:W=>J(W),cancel:()=>C()};try{const W=f.method==="HEAD"||[101,103,204,205,304].includes(y)?null:new ReadableStream(q);return W!==null&&(Ns==null||Ns.register(q,C,U)),zm(new Response(W,{status:y,statusText:I}),w,T)}catch(W){throw C(),W}}const Oa=new Map,I1=/[\u0591-\u07FF\uFB1D-\uFDFD\uFE70-\uFEFC]/;function Bm(s){return I1.test(s)}function ld(s){return s.replace(/\((feat|ft|with|remaster|deluxe|bonus|live|version|edit|explicit)[^)]*\)/gi,"").replace(/\[(feat|ft|with|remaster|deluxe|explicit|bonus)[^\]]*\]/gi,"").replace(/\s+-\s+(remaster|single|ep|live|mono|stereo|version|deluxe).*$/gi,"").replace(/\s+/g," ").trim()}function U1(s){const e=s.split(/,|&|;|\/|\bfeat\.?\b|\bft\.?\b/i)[0]||s;return ld(e)}function N1(s){const e=[],t=s.split(/\r?\n/),r=/\[(\d{1,3}):(\d{2})(?:[.:](\d{1,3}))?\]/g,o=s.match(/\[offset:\s*([+-]?\d+)\s*\]/i),l=o?parseInt(o[1],10)/1e3:0;for(const f of t){r.lastIndex=0;const d=[];let h,g=0;for(;(h=r.exec(f))!==null;){const m=parseInt(h[1],10),v=parseInt(h[2],10),x=h[3]||"0",M=x.length===3?parseInt(x,10)/1e3:x.length===2?parseInt(x,10)/100:parseInt(x,10)/10;d.push(Math.max(0,m*60+v+M-l)),g=r.lastIndex}if(d.length>0){const m=f.slice(g).trim();for(const v of d)e.push({timeSecs:v,text:m||"♪"})}}e.sort((f,d)=>f.timeSecs-d.timeSecs);const c=[];for(const f of e)f.text==="♪"&&c.length>0&&c[c.length-1].text==="♪"||c.push(f);return c}async function Hm(s){try{const r=await(typeof window<"u"&&"__TAURI_INTERNALS__"in window?D1:window.fetch)(s,{method:"GET",headers:{Accept:"application/json","User-Agent":"VinylForWindows/1.5.2"}});return r.ok?await r.json():null}catch{return null}}async function F1(s,e,t,r){const o=s.trim(),l=e.trim();if(!o)return null;const c=`${l.toLowerCase()}::${o.toLowerCase()}::${Math.round(r)}`;if(Oa.has(c))return Oa.get(c);if(l.toLowerCase().includes("holiznacc0")){const M=o.toLowerCase().includes("roof")?[{timeSecs:0,text:"♪ Warm vinyl crackle over evening rooftops ♪"},{timeSecs:6.5,text:"Golden light drifts through the wooden blinds"},{timeSecs:13.5,text:"City hums softly beneath an amber sky"},{timeSecs:21,text:"Needle rides the groove at thirty-three and a third"},{timeSecs:29,text:"Every memory pressed in warm analog wax"},{timeSecs:37.5,text:"♪ HoliznaCC0 — Roof Tops (Lo-Fi Session) ♪"}]:[{timeSecs:0,text:"♪ Soft Rhodes chords & gentle tape flutter ♪"},{timeSecs:7,text:"Midnight glow inside the listening room"},{timeSecs:15,text:"Shadows sway across the plaster wall"},{timeSecs:23,text:"Let the record spin till morning comes"},{timeSecs:32,text:"♪ HoliznaCC0 — Peaceful Drift ♪"}],E={trackKey:c,synced:!0,isRtl:!1,lines:M};return Oa.set(c,E),E}const f=ld(o)||o,d=U1(l)||l,h=ld(t.trim()),g=new URLSearchParams({track_name:o,artist_name:l});t.trim()&&g.set("album_name",t.trim()),r>5&&g.set("duration",String(Math.round(r)));let m=await Hm(`https://lrclib.net/api/get?${g.toString()}`);const v=m!=null&&m.duration&&r>5?Math.abs(Number(m.duration)-r):0;if(!(m!=null&&m.syncedLyrics)||v>4){const M=[new URLSearchParams({track_name:f,artist_name:d}),new URLSearchParams({q:`${d} ${f}`})];for(const E of M){const S=await Hm(`https://lrclib.net/api/search?${E.toString()}`);if(Array.isArray(S)&&S.length>0){const y=S.filter(I=>!!I.syncedLyrics);if(y.length>0){y.sort((I,w)=>{const T=r>5&&I.duration?Math.abs(Number(I.duration)-r):8,z=r>5&&w.duration?Math.abs(Number(w.duration)-r):8,L=h&&String(I.albumName||"").toLowerCase().includes(h.toLowerCase())?-2.5:0,U=h&&String(w.albumName||"").toLowerCase().includes(h.toLowerCase())?-2.5:0;return T+L-(z+U)}),m=y[0];break}}}}if(m!=null&&m.syncedLyrics){const M=N1(String(m.syncedLyrics));if(M.length>0){const E=M.map(y=>y.text).join(" "),S={trackKey:c,synced:!0,isRtl:Bm(E),lines:M,plainLyrics:m.plainLyrics||void 0};return Oa.set(c,S),S}}const x={trackKey:c,synced:!1,isRtl:!1,lines:[]};return Oa.set(c,x),x}function O1(s,e){if(!s.length)return-1;const t=e+.08;let r=0,o=s.length-1,l=-1;for(;r<=o;){const c=r+o>>1;s[c].timeSecs<=t?(l=c,r=c+1):o=c-1}return l}function Vm(s,e,t){const r=new Ql,o=-s/2,l=-e/2;return r.moveTo(o+t,l),r.lineTo(o+s-t,l),r.quadraticCurveTo(o+s,l,o+s,l+t),r.lineTo(o+s,l+e-t),r.quadraticCurveTo(o+s,l+e,o+s-t,l+e),r.lineTo(o+t,l+e),r.quadraticCurveTo(o,l+e,o,l+e-t),r.lineTo(o,l+t),r.quadraticCurveTo(o,l,o+t,l),r}function ko(s,e,t){const r=document.createElement("canvas");r.width=128,r.height=128;const o=r.getContext("2d"),l=o.createRadialGradient(64,64,10,64,64,62);l.addColorStop(0,`rgba(10, 5, 2, ${t})`),l.addColorStop(.65,`rgba(12, 6, 2, ${t*.55})`),l.addColorStop(1,"rgba(12, 6, 2, 0)"),o.fillStyle=l,o.fillRect(0,0,128,128);const c=new Fn(r),f=new Pe(new Zn(s,e),new Ao({map:c,transparent:!0,depthWrite:!1}));return f.rotation.x=-Math.PI/2,f}function k1(){const s=document.createElement("canvas");s.width=64,s.height=48;const e=s.getContext("2d");e.filter="blur(3.2px)",e.fillStyle="#15100b",e.fillRect(0,16,64,10);const t=document.createElement("canvas");t.width=256,t.height=256;const r=t.getContext("2d");r.filter="blur(4.2px)",r.fillStyle="#120e0a";for(let d=0;d<7;d++)r.save(),r.translate(128,180),r.rotate(-1.08+d*.33),r.beginPath(),r.ellipse(0,-46,13.5,50,0,0,Math.PI*2),r.fill(),r.restore();const o=document.createElement("canvas");o.width=512,o.height=512;const l=o.getContext("2d"),c=new Fn(o);c.wrapS=lr,c.wrapT=lr;const f=d=>{l.fillStyle="#fff5e2",l.fillRect(0,0,512,512);const m=Math.sin(d*.42)*5+Math.cos(d*.27)*3;l.save(),l.translate(512*.5,512*.5),l.rotate(-.48);for(let v=-18;v<=18;v++){const x=v*20+m*.35;l.drawImage(s,-512,x-16,512*2,42)}l.restore(),l.save(),l.translate(175+m*.75,224+Math.cos(d*.55)*2.5),l.rotate(Math.sin(d*.5)*.025),l.drawImage(t,-128,-180),l.restore(),c.needsUpdate=!0};return f(0),{update:f,texture:c}}const z1=({mode:s,framing:e,displayScale:t,transparentMode:r,isPlaying:o,rpmSpeed:l,pausedForPower:c,lowPowerMode:f,reduceMotion:d,currentArtworkUrl:h,historyStack:g,customFramePhotoUrl:m,lyricLines:v,activeLyricIndex:x,wallLyricsActive:M,isRtlLyrics:E})=>{const S=Tt.useRef(null),y=Tt.useRef({mode:s,framing:e,displayScale:t,transparentMode:r,isPlaying:o,rpmSpeed:l,pausedForPower:c,lowPowerMode:f,reduceMotion:d,lyricLines:v,activeLyricIndex:x,wallLyricsActive:M,isRtlLyrics:E});y.current={mode:s,framing:e,displayScale:t,transparentMode:r,isPlaying:o,rpmSpeed:l,pausedForPower:c,lowPowerMode:f,reduceMotion:d,lyricLines:v,activeLyricIndex:x,wallLyricsActive:M,isRtlLyrics:E};const I=Tt.useRef(null);return Tt.useEffect(()=>{const w=S.current;if(!w)return;const T=w.clientWidth||window.innerWidth,z=w.clientHeight||window.innerHeight,L=new Nm({antialias:!0,alpha:!0,stencil:!1,powerPreference:"low-power"});L.setPixelRatio(Math.min(window.devicePixelRatio||1,1.35)),L.setSize(T,z),L.shadowMap.enabled=!0,L.shadowMap.type=vu,L.toneMapping=Cu,L.toneMappingExposure=1.06,L.outputColorSpace=Bt,w.innerHTML="",w.appendChild(L.domElement);const U=new kp,O=new Wn(31.5,T/z,.2,45);O.position.set(0,2.78,9.25),O.lookAt(.04,.86,-.32);const P=new Qp;P.setCrossOrigin("anonymous");const C=new Map,B=Fo(0),J=P.load(B);J.colorSpace=Bt,C.set(B,J);const q=ad(1);q.map.repeat.set(2.4,1.5),q.bumpMap.repeat.set(2.4,1.5),q.roughnessMap.repeat.set(2.4,1.5);const W=ad(.66),se=b1(),H=Fm(!1),te=Om("day"),V=Om("night"),ae=new Pe(new Zn(24,14),new _t({map:se.map,bumpMap:se.bumpMap,bumpScale:.015,roughness:.93,metalness:0}));ae.position.set(0,3.8,-2.35),ae.receiveShadow=!0,U.add(ae);const Q=document.createElement("canvas");Q.width=1280,Q.height=420;const F=new Fn(Q);F.colorSpace=Bt;const ie=new _t({map:F,transparent:!0,roughness:.94,metalness:0,depthWrite:!1}),Ne=new Pe(new Zn(4.45,1.46),ie);Ne.position.set(-.24,1.62,-2.33),Ne.receiveShadow=!0,U.add(Ne);const ee=new gn;U.add(ee);const pe=new _t({map:q.map,roughnessMap:q.roughnessMap,bumpMap:q.bumpMap,bumpScale:.018,roughness:.54,metalness:.04}),Ee=new Pe(new Qt(22,.16,5.8),pe);Ee.position.set(0,-.08,.45),Ee.receiveShadow=!0,ee.add(Ee);const _e=new Pe(new St(.08,.08,22,20),pe);_e.rotation.z=Math.PI/2,_e.position.set(0,-.08,3.35),_e.receiveShadow=!0,ee.add(_e);const Le=new Pe(new Qt(22,1.8,5.65),new _t({map:W.map,roughness:.62,metalness:.03}));Le.position.set(0,-1.04,.35),Le.receiveShadow=!0,ee.add(Le);const Be=ko(22,.55,.42);Be.position.set(0,.002,-2.25),ee.add(Be);const Ce=new gn;Ce.position.set(-.08,0,.14),U.add(Ce);const ft=2.98,me=2.4,Me=.25,N=.038,We=ko(ft*1.16,me*1.18,.62);We.position.set(0,.003,.02),Ce.add(We);const Se=new _t({color:1447188,roughness:.78,metalness:.15}),ve=new _t({color:14210510,roughness:.2,metalness:.92}),oe=[[-ft*.43,-me*.41],[ft*.43,-me*.41],[-ft*.43,me*.41],[ft*.43,me*.41]];for(const[Nt,ot]of oe){const jt=new Pe(new St(.115,.095,.055,24),Se);jt.position.set(Nt,.028,ot),jt.castShadow=!0,Ce.add(jt);const ln=new Pe(new St(.118,.118,.014,24),ve);ln.position.set(Nt,.048,ot),Ce.add(ln)}const $e=P1(W.map.image),Ue=new _t({map:W.map,bumpMap:W.bumpMap,bumpScale:.015,roughness:.5,metalness:.06}),D=new _t({map:$e.map,bumpMap:$e.bumpMap,bumpScale:.028,roughness:.5,metalness:.06}),R=Vm(ft,me,.045),K=new Do(R,{depth:Me,bevelEnabled:!0,bevelSegments:3,steps:1,bevelSize:.012,bevelThickness:.012});K.rotateX(-Math.PI/2),B1(W.map);const fe=new Pe(K,Ue);fe.position.set(0,.06,0),fe.castShadow=!0,fe.receiveShadow=!0,Ce.add(fe);const xe=new Pe(new Zn(ft-.12,Me-.02),D);xe.position.set(0,.06+Me*.5,me*.5+.013),xe.receiveShadow=!0,Ce.add(xe);const de=.06+Me+.012+N,Ke=Vm(ft-.025,me-.025,.04),ke=new Do(Ke,{depth:N,bevelEnabled:!0,bevelSegments:3,steps:1,bevelSize:.008,bevelThickness:.008});ke.rotateX(-Math.PI/2);const He=new Pe(ke,new _t({color:15261905,roughness:.62,metalness:.04}));He.position.set(0,.06+Me+.012,0),He.castShadow=!0,He.receiveShadow=!0,Ce.add(He);const qe=new G(-.25,de,.02),Te=new _t({map:H,color:14868440,roughness:.22,metalness:.9}),Ve=new Pe(new ba(1.06,64),new Ao({color:1183758}));Ve.rotation.x=-Math.PI/2,Ve.position.set(qe.x,de+.009,qe.z),Ce.add(Ve);const tt=new Pe(new St(1.045,1.062,.052,80),Te);tt.position.set(qe.x,de+.034,qe.z),tt.castShadow=!0,tt.receiveShadow=!0,Ce.add(tt);const st=new Pe(new St(1.028,1.042,.056,80),Te);st.position.set(qe.x,de+.084,qe.z),st.castShadow=!0,st.receiveShadow=!0,Ce.add(st);for(const Nt of[.058,.106]){const ot=new Pe(new ic(1.036,.007,12,80),ve);ot.rotation.x=Math.PI/2,ot.position.set(qe.x,de+Nt,qe.z),Ce.add(ot)}const je=new Pe(new St(1,1,.016,64),new _t({color:1512981,roughness:.92}));je.position.set(qe.x,de+.116,qe.z),Ce.add(je);const pt=km(J,s==="after-hours"?"night":"day"),at=new Pe(new ba(1.015,96),pt);at.rotation.x=-Math.PI/2,at.position.set(qe.x,de+.132,qe.z),Ce.add(at);const Rt=new Pe(new St(1.015,1.015,.015,72,1,!0),new _t({color:1052688,roughness:.28,metalness:.28}));Rt.position.set(qe.x,de+.124,qe.z),Ce.add(Rt);const Y=new _t({color:13346414,roughness:.25,metalness:.88}),Oe=new Pe(new St(.022,.025,.065,20),Y);Oe.position.set(qe.x,de+.155,qe.z),Ce.add(Oe);const he=new Pe(new Vf(.022,.026,20),Y);he.position.set(qe.x,de+.2,qe.z),Ce.add(he);const ge=new Pe(new St(.088,.092,.012,32),new _t({color:2367773,roughness:.5,metalness:.6}));ge.position.set(1.13,de+.012,.84),Ce.add(ge);const Fe=new Pe(new St(.074,.076,.072,36),Y);Fe.position.set(1.13,de+.046,.84),Fe.castShadow=!0,Ce.add(Fe);const De=new _t({color:2499102,emissive:new xt(16752440),emissiveIntensity:.8,roughness:.35}),ut=new Pe(new St(.019,.021,.014,16),De);ut.position.set(.92,de+.012,.88),Ce.add(ut);const Lt=new _t({color:1644825,roughness:.34,metalness:.76}),bt=new G(1.06,de,-.68),Ut=new Pe(new St(.2,.21,.026,36),Lt);Ut.position.set(bt.x,de+.02,bt.z),Ce.add(Ut);const Mn=new Pe(new St(.155,.168,.15,36),Lt);Mn.position.set(bt.x,de+.095,bt.z),Mn.castShadow=!0,Ce.add(Mn);const wn=new Pe(new Qt(.18,.022,.045),Lt);wn.position.set(bt.x-.14,de+.19,bt.z+.24),Ce.add(wn);const Ki=new Pe(new St(.01,.01,.14,12),ve);Ki.rotation.x=.55,Ki.position.set(bt.x+.14,de+.18,bt.z+.18),Ce.add(Ki);const bi=new Pe(new St(.018,.022,.17,14),Lt);bi.position.set(bt.x-.03,de+.09,bt.z+.36),Ce.add(bi);const fi=new Pe(new St(.062,.062,.17,24),ve);fi.position.set(bt.x,de+.205,bt.z),Ce.add(fi);const en=new gn;en.position.set(bt.x,de+.268,bt.z),Ce.add(en);const xr=new Pe(new ic(.095,.016,14,32),Lt);en.add(xr);const yr=new Pe(new Qt(.11,.085,.14),Lt);en.add(yr);const Pi=new St(.018,.018,.21,14);Pi.rotateZ(Math.PI/2),en.add(new Pe(Pi,ve));const jr=new Pe(new St(.022,.022,.34,18),ve);jr.rotation.x=Math.PI/2,jr.position.set(0,0,-.17),en.add(jr);const Li=new Pe(new St(.088,.088,.145,32),new _t({color:3486254,roughness:.28,metalness:.88}));Li.rotation.x=Math.PI/2,Li.position.set(0,0,-.235),Li.castShadow=!0,en.add(Li);const Yr=new Pe(new St(.09,.09,.022,32),Y);Yr.rotation.x=Math.PI/2,Yr.position.set(0,0,-.165),en.add(Yr);const Kn=1.38,Sr=new Pe(new St(.022,.018,Kn,20),ve);Sr.rotation.x=Math.PI/2+.055,Sr.position.set(0,-.038,Kn*.5),Sr.castShadow=!0,en.add(Sr);const Jn=new gn;Jn.position.set(0,-.078,Kn),Jn.rotation.y=.36,en.add(Jn);const Bo=new Pe(new St(.028,.028,.045,16),ve);Bo.rotation.x=Math.PI/2,Jn.add(Bo);const $r=new Pe(new Qt(.096,.02,.215),Lt);$r.position.set(0,.004,.105),$r.castShadow=!0,Jn.add($r);const Zr=new Pe(new St(.007,.007,.085,10),ve);Zr.rotation.z=Math.PI/2-.28,Zr.position.set(.068,.015,.14),Jn.add(Zr);for(const Nt of[-.024,.024]){const ot=new Pe(new St(.007,.007,.008,10),ve);ot.position.set(Nt,.016,.115),Jn.add(ot)}const b=new Pe(new Qt(.076,.028,.135),Lt);b.position.set(0,-.018,.11),Jn.add(b);const Z=new Pe(new Qt(.078,.036,.095),new _t({color:14703129,roughness:.36,metalness:.12}));Z.position.set(0,-.044,.128),Z.castShadow=!0,Jn.add(Z),en.rotation.y=-.66;const le=new gn;le.position.set(-2.98,0,.34),le.rotation.y=.075,U.add(le);const ce=ko(2.42,.72,.54);ce.position.set(0,.003,0),le.add(ce);const j=new _t({map:q.map,bumpMap:q.bumpMap,bumpScale:.014,color:12749383,roughness:.44,metalness:.06}),ye=new Ql;ye.moveTo(-.22,0),ye.lineTo(.22,0),ye.quadraticCurveTo(.23,0,.23,.02),ye.lineTo(.215,.165),ye.quadraticCurveTo(.21,.18,.185,.18),ye.lineTo(.115,.18),ye.quadraticCurveTo(.098,.18,.095,.155),ye.lineTo(.085,.082),ye.lineTo(-.045,.082),ye.lineTo(-.065,.195),ye.quadraticCurveTo(-.07,.215,-.095,.215),ye.lineTo(-.195,.215),ye.quadraticCurveTo(-.22,.215,-.225,.19),ye.lineTo(-.23,.02),ye.quadraticCurveTo(-.23,0,-.22,0);const ze=new Do(ye,{depth:2.1,bevelEnabled:!0,bevelSegments:4,steps:1,bevelSize:.016,bevelThickness:.016});ze.rotateY(Math.PI/2),ze.translate(-1.05,0,0),ze.scale(1,1,-1),ze.computeVertexNormals();const Ye=new Pe(ze,j);Ye.castShadow=!0,Ye.receiveShadow=!0,le.add(Ye);const Xe=1.98,lt=new _t({color:15393491,roughness:.84,metalness:0}),mt=new _t({color:1973273,roughness:.72}),nt=new _t({map:J,roughness:.48,metalness:.03}),gt=new gn;gt.position.set(0,.086,-.02),gt.rotation.x=-.115,le.add(gt);const Dt=new Pe(new Qt(Xe,Xe,.034),[lt,lt,lt,lt,nt,mt]);Dt.position.set(0,Xe*.5,0),Dt.castShadow=!0,Dt.receiveShadow=!0,gt.add(Dt);const Ft=new Pe(new Qt(.012,Xe*.96,.016),new _t({color:16250092,roughness:.9}));Ft.position.set(Xe*.5+.003,Xe*.5,0),gt.add(Ft);const Ht=new gn;Ht.position.set(2.66,0,.62),U.add(Ht);const It=ko(2.18,2.18,.5);It.position.set(0,.002,0),Ht.add(It);const ct=[-.068,.048,-.032,.058,-.022],tn=[[-.045,-.035],[.04,.02],[-.025,.03],[.032,-.018],[0,.008]],Pt=[],pn=[],En=1.84,Tn=.026,Mr=.032;for(let Nt=0;Nt<5;Nt++){const ot=P.load(Fo((Nt+1)%5));ot.colorSpace=Bt;const jt=new _t({map:ot,roughness:.5,metalness:.03});Pt.push(jt);const ln=new gn,nr=new Pe(new Qt(En,Tn,En),[lt,lt,jt,mt,lt,lt]);nr.castShadow=!0,nr.receiveShadow=!0,ln.add(nr);const On=new Pe(new Qt(.014,.01,En*.93),new _t({color:16052454,roughness:.9}));if(On.position.set(En*.5+.003,0,0),ln.add(On),Nt>0){const Tr=ko(En*1.04,En*1.04,.26);Tr.position.set(0,-Tn*.52,0),ln.add(Tr)}const[Fi,gi]=tn[Nt];ln.position.set(Fi,.016+Nt*Mr,gi),ln.rotation.y=ct[Nt],Ht.add(ln),pn.push(ln)}const wt=new gn;wt.position.set(2.38,3.04,-2.3),U.add(wt);const nn=2.48,$t=1.88,qt=.085,Vt=.085,di=new _t({map:W.map,color:3875860,roughness:.52,metalness:.06}),Et=new Pe(new Qt(nn,Vt,qt),di);Et.position.set(0,$t*.5-Vt*.5,0),wt.add(Et);const za=new Pe(new Qt(nn,Vt,qt),di);za.position.set(0,-$t*.5+Vt*.5,0),wt.add(za);const Ba=new Pe(new Qt(Vt,$t-Vt*2,qt),di);Ba.position.set(-nn*.5+Vt*.5,0,0),wt.add(Ba);const Ho=new Pe(new Qt(Vt,$t-Vt*2,qt),di);Ho.position.set(nn*.5-Vt*.5,0,0),wt.add(Ho);const Os=document.createElement("canvas");Os.width=128,Os.height=128;const Vo=Os.getContext("2d");Vo.filter="blur(8px)",Vo.fillStyle="rgba(18, 12, 6, 0.44)",Vo.fillRect(16,16,96,96);const Ha=new Pe(new Zn(nn+.34,$t+.34),new Ao({map:new Fn(Os),transparent:!0,depthWrite:!1}));Ha.position.set(.055,-.055,-.038),wt.add(Ha);const ks=new Pe(new Zn(nn-Vt*1.8,$t-Vt*1.8),new _t({color:15130315,roughness:.92}));ks.position.set(0,0,.012),ks.receiveShadow=!0,wt.add(ks);const zs=new Pe(new Zn(nn-.55,$t-.53),new _t({color:13221546,roughness:.85}));zs.position.set(0,.01,.015),wt.add(zs);const Di=new _t({map:s==="after-hours"?V:te,roughness:.7,metalness:.02}),hi=new Pe(new Zn(nn-.58,$t-.56),Di);hi.position.set(0,.01,.019),hi.receiveShadow=!0,wt.add(hi);const un=new gn;un.position.set(3.94,0,-.68),U.add(un);const Kr=ko(1.02,1.02,.55);Kr.position.set(0,.002,0),un.add(Kr);const wr=new _t({map:H,color:12226386,roughness:.26,metalness:.9}),Ii=new Pe(new St(.39,.395,.014,48),new _t({color:1512723,roughness:.9}));Ii.position.y=.007,un.add(Ii);const ud=[new be(0,.014),new be(.39,.014),new be(.398,.042),new be(.37,.075),new be(.24,.175),new be(.145,.34),new be(.118,.58),new be(.106,.92),new be(.125,.94),new be(.125,.975),new be(.095,.985),new be(0,.985)],Go=new Pe(new Jl(ud,64),wr);Go.castShadow=!0,Go.receiveShadow=!0,un.add(Go);const Jr=new Pe(new St(.105,.105,.12,32),wr);Jr.position.set(0,1.03,0),un.add(Jr);const fc=new _t({color:16774108,emissive:new xt(16752189),emissiveIntensity:s==="after-hours"?4.4:0,roughness:.3}),Va=new Pe(new Hf(.145,.25,16,32),fc);Va.position.set(0,1.21,0),un.add(Va);const Wo=160,dc=48,Ga=new Xf(.59,Wo,dc,0,Math.PI*2,0,Math.PI*.77),Ui=Ga.attributes.position;for(let Nt=0;Nt<Ui.count;Nt++){let ot=Ui.getX(Nt),jt=Ui.getY(Nt),ln=Ui.getZ(Nt);jt=jt<.05?jt*1.62:jt*1.36;const nr=Math.atan2(ln,ot),On=Math.hypot(ot,ln);if(On>.03){const gi=1+.025*d_.smoothstep(On,.03,.24)*Math.cos(nr*40);ot*=gi,ln*=gi}Ui.setXYZ(Nt,ot,jt,ln)}Ga.computeVertexNormals();const Qr=new _t({color:new xt(13143368),transparent:!0,opacity:.5,roughness:.11,metalness:.16,side:Gi,depthWrite:!1}),Ji=new Pe(Ga,Qr);Ji.position.set(0,1.25,0),Ji.renderOrder=4,un.add(Ji);const Bs=new Pe(new St(.055,.075,.028,32),wr);Bs.position.set(0,1.25+.59*1.36+.008,0),un.add(Bs);const Wa=new Pe(new St(.022,.022,.04,14),new _t({color:1578773,roughness:.6}));Wa.rotation.z=Math.PI/2,Wa.position.set(.38,.038,-.04),un.add(Wa);const fd=new zf([new G(.39,.036,-.04),new G(.75,.016,.04),new G(1.45,.016,-.07),new G(2.3,.016,-.02)]),Xa=new Pe(new rc(fd,24,.014,8,!1),new _t({color:1315860,roughness:.65}));un.add(Xa);const Hs=new Yf(15984078,7030568,.54);U.add(Hs);const Xo=new Yf(14252856,2889224,.28);U.add(Xo);const qa=k1(),fn=new Zf(16771010,102,34,Math.PI*.26,.32,1.25);fn.position.set(-5.8,6.4,5.9),fn.target.position.set(.3,1.15,-1.35),U.add(fn.target),fn.map=qa.texture,fn.castShadow=!0,fn.shadow.mapSize.width=1024,fn.shadow.mapSize.height=1024,fn.shadow.bias=-25e-5,fn.shadow.normalBias=.024,fn.shadow.radius=4,U.add(fn);const oi=new rm(16748086,15.5,17,1.4);oi.position.set(3.94,1.32,-.46),oi.castShadow=!0,oi.shadow.mapSize.width=512,oi.shadow.mapSize.height=512,oi.shadow.bias=-4e-4,oi.shadow.normalBias=.03,oi.shadow.radius=5,U.add(oi);const es=new rm(16751426,8.5,12,1.55);es.position.set(3.65,1.7,-1.45),U.add(es);const ts=new Zf(16753752,19.5,17,Math.PI*.34,.82,1.4);ts.position.set(-4.6,2.25,3.1),ts.target.position.set(-2.75,1.15,-.4),U.add(ts.target),U.add(ts);const Qi={vinylMat:pt,sleeveFrontMat:nt,stackTopMats:Pt,stackGroups:pn,frameArtMat:Di,defaultDayArt:te,defaultNightArt:V,wallMesh:ae,credenzaGroup:ee,frameGroup:wt,lampGroup:un,lampBulbMat:fc,lampGlassMat:Qr,lampPointLight:oi,lampWallHaloLight:es,afterHoursLeftRim:ts,sunSpotLight:fn,dayAmbient:Hs,nightAmbient:Xo,wallLyricsMat:ie,wallLyricsCanvas:Q,wallLyricsTex:F,tonearmPivot:en,powerLedMat:De,camera:O,renderer:L,textureLoader:P,loadedCoverCache:C,needsRender:!0};I.current=Qi;const ns=()=>{if(!w)return;const Nt=w.clientWidth||window.innerWidth,ot=w.clientHeight||window.innerHeight;Nt<10||ot<10||(O.aspect=Nt/ot,O.updateProjectionMatrix(),L.setSize(Nt,ot),Qi.needsRender=!0)};window.addEventListener("resize",ns);const Er=typeof ResizeObserver<"u"?new ResizeObserver(()=>ns()):null;Er==null||Er.observe(w);let Pn=0,pi=!1,Vs=performance.now(),er=0,is=0,rs=0,qo=-1,tr=0,mi=0,ja=-999,hc="";const Ya=new G(0,2.78,9.25),$a=new G(.04,.86,-.32),Ni=Q.getContext("2d"),dd=(Nt,ot,jt,ln,nr)=>{const On=Q.width,Fi=Q.height;if(Ni.clearRect(0,0,On,Fi),!nr||Nt.length===0||ot<-.5){ie.opacity=0,F.needsUpdate=!0;return}ie.opacity=1,Ni.direction=ln?"rtl":"ltr",Ni.textAlign="center",Ni.textBaseline="middle";const gi=On*.5,Tr=Fi*.5,Gs=92,Ar=Math.max(0,Math.floor(ot)-2),ss=Math.min(Nt.length-1,Math.ceil(ot)+2);for(let Cr=Ar;Cr<=ss;Cr++){const jo=Cr-ot,Ka=Math.abs(jo);if(Ka>1.85)continue;const hd=Tr+jo*Gs,Ja=Math.max(0,1-Math.min(1,Ka)),gc=Ja*Ja*(3-2*Ja),Qa=Math.round(33+gc*18),Rr=(.2+gc*.58)*(1-Math.max(0,(Ka-1.15)/.7));Rr<=.015||(Ni.font=`italic 400 ${Qa}px "Fraunces", Georgia, serif`,Ni.fillStyle=jt?`rgba(255, 236, 210, ${Rr.toFixed(3)})`:`rgba(38, 30, 23, ${Rr.toFixed(3)})`,Ni.fillText(Nt[Cr].text,gi,hd,On-96))}F.needsUpdate=!0},pc=Nt=>{var Cr;const ot=y.current;if(ot.pausedForPower||document.hidden){pi=!1;return}pi=!0,Pn=requestAnimationFrame(pc);const jt=Math.min((Nt-Vs)/1e3,.1);Vs=Nt;const ln=ot.isPlaying&&!ot.reduceMotion?ot.rpmSpeed===45?4.712389:3.4906585:0;if(is+=(ln-is)*Math.min(1,jt*3.8),is<5e-4&&ln===0&&(is=0),!(is>5e-4)&&!Qi.needsRender){tr+=jt;const jo=ot.mode==="listening-room"&&!ot.lowPowerMode?.11:.25;if(tr<jo)return;tr=0}else tr=0;er=(er+is*jt)%(Math.PI*2e3),pt.uniforms.uSpinAngle.value=er;let On=!1;pt.uniforms.uLabelMix.value<1&&(pt.uniforms.uLabelMix.value=Math.min(1,pt.uniforms.uLabelMix.value+jt*2.2),On=!0);const Fi=ot.isPlaying?-.66+Math.sin(er)*.0022:-.635;en.rotation.y+=(Fi-en.rotation.y)*Math.min(1,jt*5),De.emissiveIntensity=ot.isPlaying?1.1:.25;const gi=ot.activeLyricIndex>=0?ot.activeLyricIndex:0;Math.abs(gi-mi)>4.5?mi=gi:mi+=(gi-mi)*Math.min(1,jt*8.5);const Tr=`${ot.wallLyricsActive}|${ot.mode}|${ot.transparentMode}|${((Cr=ot.lyricLines[0])==null?void 0:Cr.text)||""}|${ot.activeLyricIndex}`;(Math.abs(mi-ja)>.004||Tr!==hc)&&(ja=mi,hc=Tr,dd(ot.lyricLines,mi,ot.mode==="after-hours",ot.isRtlLyrics,ot.wallLyricsActive&&!ot.transparentMode),On=!0),ot.mode==="listening-room"&&!ot.transparentMode&&!ot.lowPowerMode&&!ot.reduceMotion&&(rs+=jt,rs-qo>.095&&(qo=rs,qa.update(rs)));const Gs=ot.displayScale==="large"?.88:ot.displayScale==="small"?1.15:1;let Ar=new G(0,2.78,9.25*Gs),ss=new G(.04,.86,-.32);ot.framing==="mid"?(Ar.set(-.32,2.52,7.18*Gs),ss.set(-.32,.78,-.22)):ot.framing==="close"&&(Ar.set(-.24,2.28,5.05*Gs),ss.set(-.22,.48,.02)),(Ya.distanceToSquared(Ar)>1e-4||$a.distanceToSquared(ss)>1e-4)&&(Ya.lerp(Ar,Math.min(1,jt*5.2)),$a.lerp(ss,Math.min(1,jt*5.2)),O.position.copy(Ya),O.lookAt($a),On=!0),Qi.needsRender=On,L.render(U,O)},Za=()=>{!pi&&!y.current.pausedForPower&&!document.hidden&&(pi=!0,Vs=performance.now(),Pn=requestAnimationFrame(pc))},mc=()=>Za();return document.addEventListener("visibilitychange",mc),Qi.wakeLoop=Za,Za(),()=>{pi=!1,cancelAnimationFrame(Pn),document.removeEventListener("visibilitychange",mc),window.removeEventListener("resize",ns),Er==null||Er.disconnect(),C.forEach(Nt=>Nt.dispose()),C.clear(),L.dispose()}},[]),Tt.useEffect(()=>{const w=I.current;!c&&(w!=null&&w.wakeLoop)&&w.wakeLoop()},[c]),Tt.useEffect(()=>{const w=I.current;if(!w)return;const T=s==="after-hours";w.wallMesh.visible=!r,w.credenzaGroup.visible=!r,w.frameGroup.visible=!r,w.lampGroup.visible=!r,w.sunSpotLight.castShadow=!T,w.lampPointLight.castShadow=T,T?(w.sunSpotLight.intensity=0,w.dayAmbient.intensity=.08,w.nightAmbient.intensity=.44,w.lampPointLight.intensity=17.5,w.lampWallHaloLight.intensity=9.5,w.afterHoursLeftRim.intensity=20.5,w.lampBulbMat.emissiveIntensity=4.5,w.lampGlassMat.emissive=new xt(16747563),w.lampGlassMat.emissiveIntensity=.34,w.vinylMat.uniforms.uLightAngle.value=.42,w.vinylMat.uniforms.uSpecColor.value.setRGB(1,.7,.4),w.vinylMat.uniforms.uSpecIntensity.value=.58,w.vinylMat.uniforms.uAmbientTint.value.setRGB(.105,.072,.045),w.renderer.toneMappingExposure=1.03):(w.sunSpotLight.intensity=r?68:102,w.dayAmbient.intensity=.54,w.nightAmbient.intensity=0,w.lampPointLight.intensity=0,w.lampWallHaloLight.intensity=0,w.afterHoursLeftRim.intensity=0,w.lampBulbMat.emissiveIntensity=0,w.lampGlassMat.emissive=new xt(0),w.lampGlassMat.emissiveIntensity=0,w.vinylMat.uniforms.uLightAngle.value=2.52,w.vinylMat.uniforms.uSpecColor.value.setRGB(1,.95,.86),w.vinylMat.uniforms.uSpecIntensity.value=.46,w.vinylMat.uniforms.uAmbientTint.value.setRGB(.085,.084,.086),w.renderer.toneMappingExposure=1.08),m||(w.frameArtMat.map=T?w.defaultNightArt:w.defaultDayArt,w.frameArtMat.needsUpdate=!0),w.needsRender=!0},[s,r,m]),Tt.useEffect(()=>{const w=I.current;if(w){if(!m){w.frameArtMat.map=s==="after-hours"?w.defaultNightArt:w.defaultDayArt,w.frameArtMat.needsUpdate=!0,w.needsRender=!0;return}w.textureLoader.load(m,T=>{T.colorSpace=Bt,T.anisotropy=4,w.frameArtMat.map=T,w.frameArtMat.needsUpdate=!0,w.needsRender=!0})}},[m,s]),Tt.useEffect(()=>{const w=I.current;if(!w||!h)return;const T=L=>{w.vinylMat.uniforms.uPrevLabelTex.value=w.vinylMat.uniforms.uLabelTex.value,w.vinylMat.uniforms.uLabelTex.value=L,w.vinylMat.uniforms.uLabelMix.value=0,w.sleeveFrontMat.map=L,w.sleeveFrontMat.needsUpdate=!0,w.needsRender=!0},z=w.loadedCoverCache.get(h);if(z){T(z);return}w.textureLoader.load(h,L=>{if(L.colorSpace=Bt,L.anisotropy=4,w.loadedCoverCache.size>=12){const U=w.loadedCoverCache.keys().next().value;if(U){const O=w.loadedCoverCache.get(U);O&&O!==w.vinylMat.uniforms.uLabelTex.value&&O.dispose(),w.loadedCoverCache.delete(U)}}w.loadedCoverCache.set(h,L),T(L)})},[h]),Tt.useEffect(()=>{const w=I.current;if(!w)return;const T=Math.min(g.length,5);for(let z=0;z<5;z++){const L=w.stackGroups[z];if(z>=T){L.visible=!1;continue}L.visible=!0;const U=g[T-1-z],O=w.loadedCoverCache.get(U.artworkUrl);if(O)w.stackTopMats[z].map=O,w.stackTopMats[z].needsUpdate=!0;else{const P=z;w.textureLoader.load(U.artworkUrl,C=>{C.colorSpace=Bt,C.anisotropy=4,w.loadedCoverCache.set(U.artworkUrl,C),w.stackTopMats[P].map=C,w.stackTopMats[P].needsUpdate=!0,w.needsRender=!0})}}w.needsRender=!0},[g]),rt.jsx("div",{ref:S,style:{position:"absolute",inset:0,width:"100%",height:"100%",overflow:"hidden"}})};function B1(s){s.wrapS=s.wrapT=Wi,s.repeat.set(.35,.35)}function H1(s,e,t){const r=new Ql,o=-s/2,l=-e/2;return r.moveTo(o+t,l),r.lineTo(o+s-t,l),r.quadraticCurveTo(o+s,l,o+s,l+t),r.lineTo(o+s,l+e-t),r.quadraticCurveTo(o+s,l+e,o+s-t,l+e),r.lineTo(o+t,l+e),r.quadraticCurveTo(o,l+e,o,l+e-t),r.lineTo(o,l+t),r.quadraticCurveTo(o,l,o+t,l),r}function V1(){const s=document.createElement("canvas");s.width=512,s.height=96;const e=s.getContext("2d");e.fillStyle="#2b2b29",e.beginPath(),e.roundRect(4,4,504,88,16),e.fill(),e.strokeStyle="rgba(255,255,255,0.12)",e.lineWidth=2,e.stroke(),e.fillStyle="#d9d6ce",e.font="600 26px Inter, system-ui, sans-serif",e.textAlign="center",e.textBaseline="middle",e.letterSpacing="4.5px",e.fillText("VINYL FOR WINDOWS",256,50);const t=new Fn(s);return t.colorSpace=Bt,t.anisotropy=8,t}function G1(){const s=document.createElement("canvas");s.width=256,s.height=128;const e=s.getContext("2d");e.clearRect(0,0,256,128),e.fillStyle="rgba(36, 33, 29, 0.92)",e.font="700 28px Inter, system-ui, sans-serif",e.textAlign="center",e.fillText("33",74,58),e.fillText("45",182,58);const t=new Fn(s);return t.colorSpace=Bt,t}function W1(){const s=document.createElement("canvas");s.width=64,s.height=80;const e=s.getContext("2d");e.filter="blur(10px)",e.fillStyle="#090603",e.fillRect(0,22,64,36);const t=document.createElement("canvas");t.width=512,t.height=512;const r=t.getContext("2d"),o=new Fn(t),l=c=>{r.fillStyle="#fff4df",r.fillRect(0,0,512,512);const h=Math.sin(c*.35)*6;r.save(),r.translate(512*.5,512*.5),r.rotate(.46);for(let g=-5;g<=5;g++)r.drawImage(s,-512,g*88+h-22,512*2,80);r.restore(),o.needsUpdate=!0};return l(0),{update:l,texture:o}}const X1=({displayScale:s,transparentMode:e,isPlaying:t,rpmSpeed:r,pausedForPower:o,lowPowerMode:l,reduceMotion:c,currentArtworkUrl:f})=>{const d=Tt.useRef(null),h=Tt.useRef({displayScale:s,transparentMode:e,isPlaying:t,rpmSpeed:r,pausedForPower:o,lowPowerMode:l,reduceMotion:c});h.current={displayScale:s,transparentMode:e,isPlaying:t,rpmSpeed:r,pausedForPower:o,lowPowerMode:l,reduceMotion:c};const g=Tt.useRef(null);return Tt.useEffect(()=>{const m=d.current;if(!m)return;const v=m.clientWidth||window.innerWidth,x=m.clientHeight||window.innerHeight,M=new Nm({antialias:!0,alpha:!0,stencil:!1,powerPreference:"low-power"});M.setPixelRatio(Math.min(window.devicePixelRatio||1,1.35)),M.setSize(v,x),M.shadowMap.enabled=!0,M.shadowMap.type=vu,M.toneMapping=Cu,M.toneMappingExposure=1.08,M.outputColorSpace=Bt,m.innerHTML="",m.appendChild(M.domElement);const E=new kp,S=new Wn(28,v/x,.1,50);S.position.set(0,12.2,.001),S.up.set(0,0,-1),S.lookAt(0,0,0);const y=new Qp;y.setCrossOrigin("anonymous");const I=new Map,w=Fo(3),T=y.load(w);T.colorSpace=Bt,I.set(w,T);const z=ad(1.08);z.map.repeat.set(2.2,1.6),z.bumpMap.repeat.set(2.2,1.6),z.roughnessMap.repeat.set(2.2,1.6);const L=new Pe(new Zn(24,16),new _t({map:z.map,bumpMap:z.bumpMap,roughnessMap:z.roughnessMap,bumpScale:.015,roughness:.54,metalness:.03}));L.rotation.x=-Math.PI/2,L.position.y=0,L.receiveShadow=!0,E.add(L);const U=new gn;E.add(U);const O=3.25,P=new _t({map:T,roughness:.6,metalness:.02}),C=new _t({color:15130579,roughness:.85}),B=new Pe(new Qt(O,.032,O),[C,C,P,C,C,C]);B.position.set(-1.95,.022,.24),B.rotation.y=.055,B.castShadow=!0,B.receiveShadow=!0,U.add(B);const J=new gn;J.position.set(1.05,0,.06),U.add(J);const q=4.02,W=3.68,se=Fm(!0);se.repeat.set(.24,.24);const H=H1(q,W,.16),te=new Do(H,{depth:.18,bevelEnabled:!0,bevelSegments:5,steps:1,bevelSize:.035,bevelThickness:.035});te.rotateX(-Math.PI/2);const V=new _t({map:se,color:14209992,roughness:.34,metalness:.68}),ae=new Pe(te,V);ae.position.y=.045,ae.castShadow=!0,ae.receiveShadow=!0,J.add(ae);const Q=.262,F=new G(-.34,Q,-.02),ie=new Pe(new St(1.56,1.58,.035,112),new _t({color:3881528,roughness:.35,metalness:.78}));ie.position.set(F.x,Q+.015,F.z),J.add(ie);const Ne=km(T,"overhead"),ee=new Pe(new ba(1.53,128),Ne);ee.rotation.x=-Math.PI/2,ee.position.set(F.x,Q+.036,F.z),J.add(ee);const pe=new _t({color:14934751,roughness:.16,metalness:.94}),Ee=new Pe(new St(.036,.036,.07,24),pe);Ee.position.set(F.x,Q+.055,F.z),J.add(Ee);const _e=V1(),Le=new Pe(new Qt(.76,.016,.145),new _t({map:_e,roughness:.55,metalness:.2}));Le.position.set(-1.46,Q+.008,1.54),J.add(Le);const Be=new Pe(new Zn(.55,.27),new Ao({map:G1(),transparent:!0}));Be.rotation.x=-Math.PI/2,Be.position.set(1.42,Q+.004,.85),J.add(Be);const Ce=new gn;Ce.position.set(1.42,Q,1.02),J.add(Ce);const ft=new _t({color:11043412,roughness:.3,metalness:.84}),me=new Pe(new St(.21,.225,.09,48),ft);me.position.y=.045,me.castShadow=!0,Ce.add(me);const Me=new Pe(new Qt(.022,.015,.09),new _t({color:15127221,roughness:.3}));Me.position.set(0,.092,-.11),Ce.add(Me);const N=new _t({color:1710618,roughness:.38,metalness:.72}),We=new G(1.38,Q,-1.04),Se=new Pe(new St(.23,.24,.055,42),N);Se.position.set(We.x,Q+.028,We.z),Se.castShadow=!0,J.add(Se);const ve=new Pe(new St(.145,.145,.09,36),pe);ve.position.set(We.x,Q+.045,We.z),J.add(ve);const oe=new Pe(new St(.085,.085,.11,32),N);oe.position.set(We.x,Q+.06,We.z),J.add(oe);const $e=new gn;$e.position.set(We.x,Q+.11,We.z),J.add($e);const Ue=new Pe(new St(.028,.028,.44,20),pe);Ue.rotation.z=-Math.PI/2,Ue.rotation.y=-.98,Ue.position.set(.14,0,-.21),$e.add(Ue);const D=new Pe(new St(.11,.11,.2,32),pe);D.rotation.z=-Math.PI/2,D.rotation.y=-.98,D.position.set(.21,0,-.31),D.castShadow=!0,$e.add(D);const R=new zf([new G(0,0,0),new G(-.18,0,.36),new G(-.34,-.01,.78),new G(-.56,-.02,1.16),new G(-.88,-.03,1.42)]),K=new Pe(new rc(R,48,.031,18,!1),pe);K.castShadow=!0,$e.add(K);const fe=new gn;fe.position.set(-.88,-.035,1.42),fe.rotation.y=-.68,$e.add(fe);const xe=new Pe(new St(.044,.044,.08,20),N);xe.rotation.x=Math.PI/2,fe.add(xe);const de=new Pe(new Qt(.14,.026,.34),new _t({color:9276294,roughness:.32,metalness:.82}));de.position.set(0,.006,.19),de.castShadow=!0,fe.add(de);const Ke=new Pe(new St(.012,.012,.14,12),pe);Ke.rotation.z=Math.PI/2,Ke.position.set(.11,.01,.27),fe.add(Ke);const ke=new Yf(16773596,7029538,.44);E.add(ke);const He=W1(),qe=new Zf(16770236,138,34,Math.PI*.3,.38,1.25);qe.position.set(-3.2,11.5,-2.5),qe.target.position.set(.4,0,.2),E.add(qe.target),qe.map=He.texture,qe.castShadow=!0,qe.shadow.mapSize.width=1024,qe.shadow.mapSize.height=1024,qe.shadow.bias=-4e-4,qe.shadow.radius=4,E.add(qe),g.current={vinylMat:Ne,sleeveFrontMat:P,deskMesh:L,knobGroup:Ce,textureLoader:y,coverCache:I};const Te=()=>{if(!m)return;const Fe=m.clientWidth||window.innerWidth,De=m.clientHeight||window.innerHeight;Fe<10||De<10||(S.aspect=Fe/De,S.updateProjectionMatrix(),M.setSize(Fe,De))};window.addEventListener("resize",Te);const Ve=typeof ResizeObserver<"u"?new ResizeObserver(()=>Te()):null;Ve==null||Ve.observe(m);let tt=0,st=!1,je=performance.now(),pt=0,at=0,Rt=0,Y=-1,Oe=0;const he=Fe=>{const De=h.current;if(De.pausedForPower||document.hidden){st=!1;return}st=!0,tt=requestAnimationFrame(he);const ut=Math.min((Fe-je)/1e3,.1);je=Fe;const Lt=De.isPlaying&&!De.reduceMotion?De.rpmSpeed===45?4.712389:3.4906585:0;if(at+=(Lt-at)*Math.min(1,ut*3.8),at<5e-4&&Lt===0&&(at=0),at===0){if(Oe+=ut,Oe<.12)return;Oe=0}else Oe=0;pt=(pt+at*ut)%(Math.PI*2e3),Ne.uniforms.uSpinAngle.value=pt,Ne.uniforms.uLabelMix.value<1&&(Ne.uniforms.uLabelMix.value=Math.min(1,Ne.uniforms.uLabelMix.value+ut*2.2)),$e.rotation.y=at>.2?Math.sin(pt)*.002:0;const bt=De.displayScale==="large"?1.12:De.displayScale==="small"?.85:1;U.scale.lerp(new G(bt,bt,bt),Math.min(1,ut*6)),!De.transparentMode&&!De.lowPowerMode&&!De.reduceMotion&&(Rt+=ut,Rt-Y>.095&&(Y=Rt,He.update(Rt))),M.render(E,S)},ge=()=>{!st&&!h.current.pausedForPower&&!document.hidden&&(st=!0,je=performance.now(),tt=requestAnimationFrame(he))};return g.current.wakeLoop=ge,document.addEventListener("visibilitychange",ge),ge(),()=>{st=!1,cancelAnimationFrame(tt),document.removeEventListener("visibilitychange",ge),window.removeEventListener("resize",Te),Ve==null||Ve.disconnect(),I.forEach(Fe=>Fe.dispose()),I.clear(),M.dispose()}},[]),Tt.useEffect(()=>{const m=g.current;!o&&(m!=null&&m.wakeLoop)&&m.wakeLoop()},[o]),Tt.useEffect(()=>{const m=g.current;m&&(m.deskMesh.visible=!e,m.knobGroup.rotation.y=r===45?.48:-.48)},[e,r]),Tt.useEffect(()=>{const m=g.current;if(!m||!f)return;const v=M=>{m.vinylMat.uniforms.uPrevLabelTex.value=m.vinylMat.uniforms.uLabelTex.value,m.vinylMat.uniforms.uLabelTex.value=M,m.vinylMat.uniforms.uLabelMix.value=0,m.sleeveFrontMat.map=M,m.sleeveFrontMat.needsUpdate=!0},x=m.coverCache.get(f);if(x){v(x);return}m.textureLoader.load(f,M=>{M.colorSpace=Bt,M.anisotropy=8,m.coverCache.set(f,M),v(M)})},[f]),rt.jsx("div",{ref:d,style:{position:"absolute",inset:0,width:"100%",height:"100%",overflow:"hidden"}})},q1=({enabled:s,style:e,scene:t,lines:r,activeIndex:o,isRtl:l,trackTitle:c,trackArtist:f,transparentMode:d})=>{var x;if(!s||r.length===0||o<0)return null;const h=e==="wall"&&(t==="turntable"||d)?"subtitles":e;if(h==="wall")return null;const g=[-1,0,1,2];if(h==="subtitles")return((x=r[o])==null?void 0:x.text)||""?rt.jsx("div",{dir:l?"rtl":"ltr",style:{position:"absolute",left:"8%",right:"8%",bottom:"8.2%",height:"92px",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",pointerEvents:"none",zIndex:12,textAlign:"center"},children:[-1,0,1].map(E=>{const S=o+E;if(S<0||S>=r.length)return null;const y=r[S],I=E===0;return rt.jsx("div",{style:{position:"absolute",fontFamily:'"Fraunces", Georgia, "Iowan Old Style", serif',fontStyle:"italic",fontWeight:400,fontSize:"clamp(24px, 2.3vw, 37px)",lineHeight:1.32,letterSpacing:"0.01em",color:"#FFF9EE",textShadow:"0 2px 14px rgba(0, 0, 0, 0.85), 0 1px 3px rgba(0, 0, 0, 0.95), 0 0 28px rgba(0, 0, 0, 0.55)",padding:"4px 18px",maxWidth:"84%",opacity:I?1:0,filter:I?"blur(0px)":"blur(5px)",transform:`translate3d(0, ${E*34}px, 0) scale(${I?1:.94})`,transition:"transform 540ms cubic-bezier(0.22, 1, 0.36, 1), opacity 460ms cubic-bezier(0.22, 1, 0.36, 1), filter 460ms ease",willChange:"transform, opacity, filter"},children:y.text},`sub-line-${S}`)})}):null;const m=t==="after-hours",v=48;return rt.jsxs("div",{dir:l?"rtl":"ltr",style:{position:"absolute",top:t==="turntable"?"7.5%":"9.5%",left:t==="turntable"?"4.8%":"6.8%",width:"clamp(285px, 24vw, 395px)",padding:"24px 26px 22px",borderRadius:"5px",background:m?"linear-gradient(155deg, rgba(48, 36, 26, 0.66) 0%, rgba(28, 20, 15, 0.58) 100%)":"linear-gradient(155deg, rgba(246, 240, 229, 0.74) 0%, rgba(232, 223, 208, 0.62) 100%)",backdropFilter:"blur(16px) saturate(118%)",WebkitBackdropFilter:"blur(16px) saturate(118%)",border:m?"1px solid rgba(255, 214, 168, 0.16)":"1px solid rgba(255, 252, 245, 0.52)",boxShadow:m?"0 18px 44px rgba(0, 0, 0, 0.46), inset 0 1px 0 rgba(255, 232, 205, 0.1)":"0 16px 38px rgba(45, 32, 18, 0.18), inset 0 1px 0 rgba(255, 255, 255, 0.45)",pointerEvents:"none",zIndex:11,transform:"rotate(-0.8deg)"},children:[rt.jsxs("div",{style:{fontSize:"10px",fontWeight:600,letterSpacing:"0.16em",textTransform:"uppercase",color:m?"rgba(235, 198, 156, 0.55)":"rgba(62, 48, 34, 0.52)",marginBottom:"14px",borderBottom:m?"1px solid rgba(255, 214, 168, 0.12)":"1px solid rgba(62, 48, 34, 0.12)",paddingBottom:"8px",display:"flex",justifyContent:"space-between",gap:"12px"},children:[rt.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:c||"Liner Notes"}),rt.jsx("span",{style:{opacity:.75,flexShrink:0},children:f})]}),rt.jsx("div",{style:{position:"relative",height:`${v*3.8}px`,overflow:"hidden"},children:g.map(M=>{const E=o+M;if(E<0||E>=r.length)return null;const S=M===0,y=(M+1)*v,I=M===0?1:M===-1?.32:M===1?.44:.2;return rt.jsx("div",{style:{position:"absolute",left:0,right:0,top:0,fontFamily:'"Fraunces", Georgia, serif',fontStyle:S?"italic":"normal",fontWeight:S?500:400,fontSize:S?"19.5px":"14.5px",lineHeight:1.32,color:m?"#FFF2DF":"#211912",opacity:I,filter:S?"blur(0px)":"blur(0.4px)",transform:`translate3d(0, ${y}px, 0) scale(${S?1:.97})`,transformOrigin:l?"right center":"left center",transition:"transform 560ms cubic-bezier(0.22, 1, 0.36, 1), opacity 460ms ease, font-size 420ms cubic-bezier(0.22, 1, 0.36, 1), filter 420ms ease",willChange:"transform, opacity",display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",overflow:"hidden"},children:r[E].text},`vel-line-${E}`)})})]})},j1=({enabled:s,isPlaying:e,pausedForPower:t,lowPowerMode:r,scene:o,env:l})=>{const c=Tt.useRef(null),f=Tt.useRef({enabled:s,isPlaying:e,pausedForPower:t,lowPowerMode:r,scene:o,env:l});return f.current={enabled:s,isPlaying:e,pausedForPower:t,lowPowerMode:r,scene:o,env:l},Tt.useEffect(()=>{var B,J;if(!s||t)return;const d=c.current;if(!d)return;const h=d.getContext("2d"),g=()=>d.parentElement;let m=d.width=((B=g())==null?void 0:B.clientWidth)||window.innerWidth,v=d.height=((J=g())==null?void 0:J.clientHeight)||window.innerHeight;const x=420,M=new Float32Array(x),E=[],S=280,y=q=>{const W=.68+Math.pow(Math.random(),1.6)*1.22;return{x:Math.random()*m,y:q?Math.random()*(v-20):-4-Math.random()*42,vx:(Math.random()-.5)*12,vy:15+W*14+Math.random()*24,r:W,alpha:.3+Math.random()*.48,phase:Math.random()*Math.PI*2,swayAmp:5+Math.random()*11,settled:!1,fadeRate:0}};for(let q=0;q<S;q++)E.push(y(!0));let I=0,w=-999,T=-999,z="";const L=()=>{var q,W;m=d.width=((q=g())==null?void 0:q.clientWidth)||window.innerWidth,v=d.height=((W=g())==null?void 0:W.clientHeight)||window.innerHeight};window.addEventListener("resize",L);const U=typeof ResizeObserver<"u"&&g()?new ResizeObserver(()=>L()):null;g()&&(U==null||U.observe(g()));let O=0,P=performance.now();const C=q=>{var ft,me,Me,N,We,Se;O=requestAnimationFrame(C);const W=Math.min((q-P)/1e3,.05);P=q;const se=((ft=g())==null?void 0:ft.clientWidth)||window.innerWidth,H=((me=g())==null?void 0:me.clientHeight)||window.innerHeight;(d.width!==se||d.height!==H)&&(m=d.width=se,v=d.height=H);const te=f.current;if(!te.enabled||te.pausedForPower||te.lowPowerMode||document.hidden)return;h.clearRect(0,0,m,v);let V=v-48,ae=0,Q=m;if((Me=te.env)!=null&&Me.taskbarRect&&te.env.taskbarRect.height>0){const ve=te.env.taskbarRect;ve.y>v*.5?(V=Math.min(v-2,Math.max(v-96,ve.y)),ae=Math.max(0,ve.x),Q=Math.min(m,ve.x+ve.width)):V=v-2}const F=((N=te.env)==null?void 0:N.windowLedges)||[],ie=F.map(ve=>`${Math.round(ve.x/12)},${Math.round(ve.y/12)}`).join("|"),Ne=z!==""&&z!==ie;z=ie;const ee=((We=te.env)==null?void 0:We.cursorX)??-999,pe=((Se=te.env)==null?void 0:Se.cursorY)??-999,Ee=w>-500?(ee-w)/Math.max(W,.008):0,_e=T>-500?(pe-T)/Math.max(W,.008):0;if(w=ee,T=pe,ee>=0&&ee<=m&&Math.abs(pe-V)<36){const ve=Math.floor(ee/m*x);for(let oe=Math.max(0,ve-10);oe<=Math.min(x-1,ve+10);oe++){const $e=1-Math.abs(oe-ve)/11;M[oe]*=Math.max(.35,1-$e*.32)}}const Le=te.isPlaying?18:5.5;for(I+=W*Le;I>=1;)I-=1,E.length<S+90&&E.push(y(!1));for(let ve=0;ve<x;ve++)M[ve]>.01&&(M[ve]=Math.max(0,M[ve]-W*.045));for(let ve=E.length-1;ve>=0;ve--){const oe=E[ve],$e=oe.x-ee,Ue=oe.y-pe,D=$e*$e+Ue*Ue;if(D<3600&&D>.1){const R=Math.sqrt(D),K=(1-R/60)*145;oe.vx+=$e/R*K*W*4+Ee*.06,oe.vy+=Ue/R*K*W*4+_e*.06-18*W,oe.settled=!1}if(oe.settled&&Ne&&(oe.settled=!1,oe.vx=(Math.random()-.5)*32,oe.vy=-8+Math.random()*18,oe.fadeRate=.55),!oe.settled){oe.phase+=W*1.35,oe.vx+=Math.sin(oe.phase)*oe.swayAmp*W,oe.vx*=.986;const R=16+oe.r*18;oe.vy+=(R-oe.vy)*Math.min(1,W*1.8),oe.x+=oe.vx*W,oe.y+=oe.vy*W,oe.fadeRate>0&&(oe.alpha-=W*oe.fadeRate);const K=Math.max(0,Math.min(x-1,Math.floor(oe.x/m*x)));for(const fe of F)if(oe.x>=fe.x+10&&oe.x<=fe.x+fe.width-10&&oe.y>=fe.y-2&&oe.y<=fe.y+4&&oe.vy>0){oe.y=fe.y-1,oe.vx=0,oe.vy=0,oe.settled=!0;break}if(!oe.settled&&oe.x>=ae+8&&oe.x<=Q-8&&oe.y>=V-M[K]){const fe=.14+oe.r*.08;M[K]=Math.min(7.5,M[K]+fe),K>0&&(M[K-1]=Math.min(7.5,M[K-1]+fe*.65)),K<x-1&&(M[K+1]=Math.min(7.5,M[K+1]+fe*.65)),K>1&&(M[K-2]=Math.min(7.5,M[K-2]+fe*.3)),K<x-2&&(M[K+2]=Math.min(7.5,M[K+2]+fe*.3)),E.splice(ve,1);continue}}if(oe.y>v+12||oe.x<-30||oe.x>m+30||oe.alpha<=.02){E.splice(ve,1);continue}h.fillStyle=`rgba(255, 253, 250, ${oe.alpha.toFixed(3)})`,h.beginPath(),h.arc(oe.x,oe.y,oe.r,0,Math.PI*2),h.fill()}h.save();const Be=h.createLinearGradient(0,V-9,0,V+2);Be.addColorStop(0,"rgba(255, 254, 252, 0.78)"),Be.addColorStop(1,"rgba(244, 242, 238, 0.90)"),h.fillStyle=Be,h.beginPath();let Ce=!1;for(let ve=0;ve<x;ve++){const oe=ve/(x-1)*m;if(oe<ae||oe>Q)continue;const $e=Math.min(oe-ae,Q-oe),Ue=Math.min(1,$e/16),D=ve>0?M[ve-1]:M[ve],R=ve<x-1?M[ve+1]:M[ve],K=(D+M[ve]*2+R)*.25*Ue;Ce||(h.moveTo(oe,V+1),Ce=!0),h.lineTo(oe,V+1-K)}Ce&&(h.lineTo(Q,V+1),h.closePath(),h.fill()),h.restore()};return O=requestAnimationFrame(C),()=>{cancelAnimationFrame(O),window.removeEventListener("resize",L),U==null||U.disconnect()}},[s,t]),s?rt.jsx("canvas",{ref:c,style:{position:"absolute",inset:0,width:"100%",height:"100%",pointerEvents:"none",zIndex:18}}):null},Y1=({settings:s,effectiveScene:e,isPlaying:t,currentArtworkUrl:r,historyStack:o,lyricLines:l,activeLyricIndex:c,isRtlLyrics:f,trackTitle:d,trackArtist:h,env:g})=>{const m=!!(s.pauseWhenOccluded&&(g!=null&&g.desktopOccluded))&&s.windowMode!=="windowed",v=!!(g!=null&&g.lowPowerMode),x=!!(g!=null&&g.reduceMotion),M=s.lyricsStyleByScene[e],E=s.lyricsEnabled&&M==="wall"&&!s.transparentMode&&l.length>0&&c>=0;return rt.jsxs("div",{style:{position:"relative",width:"100%",height:"100%",overflow:"hidden",background:s.transparentMode?"transparent":"#15120f"},children:[e==="turntable"?rt.jsx(X1,{displayScale:s.displayScale,transparentMode:s.transparentMode,isPlaying:t,rpmSpeed:s.rpmSpeed,pausedForPower:m,lowPowerMode:v,reduceMotion:x,currentArtworkUrl:r}):rt.jsx(z1,{mode:e,framing:s.framing,displayScale:s.displayScale,transparentMode:s.transparentMode,isPlaying:t,rpmSpeed:s.rpmSpeed,pausedForPower:m,lowPowerMode:v,reduceMotion:x,currentArtworkUrl:r,historyStack:o,customFramePhotoUrl:s.customFramePhotoDataUrl,lyricLines:l,activeLyricIndex:c,wallLyricsActive:E,isRtlLyrics:f,lyricsStyle:M}),rt.jsx(q1,{enabled:s.lyricsEnabled,style:M,scene:e,lines:l,activeIndex:c,isRtl:f,trackTitle:d,trackArtist:h,transparentMode:s.transparentMode}),rt.jsx(j1,{enabled:s.holidayMode,isPlaying:t,pausedForPower:m,lowPowerMode:v,scene:e,env:g})]})};function Zi(s){if(!s)return null;const e=String(s).trim();return e?e.startsWith("https://")||e.startsWith("http://")||e.startsWith("data:")?e:e.startsWith("spotify:image:")?`https://i.scdn.co/image/${e.replace("spotify:image:","")}`:null:null}function Gm(){var v,x,M,E,S,y,I,w,T,z,L,U,O,P,C,B,J,q,W,se;const s=window.Spicetify,e=(v=s==null?void 0:s.Player)==null?void 0:v.data,t=(e==null?void 0:e.item)||(e==null?void 0:e.track);if(!t)return null;const r=t.metadata||{},o=t.uri||((x=e==null?void 0:e.track)==null?void 0:x.uri)||"",l=o.startsWith("spotify:track:")?o.replace("spotify:track:",""):"",c=t.name||r.title||((E=(M=e==null?void 0:e.track)==null?void 0:M.metadata)==null?void 0:E.title)||"",f=((S=t.artists)==null?void 0:S.map(H=>H.name).join(", "))||r.artist_name||((I=(y=e==null?void 0:e.track)==null?void 0:y.metadata)==null?void 0:I.artist_name)||"",d=((w=t.album)==null?void 0:w.name)||r.album_title||((z=(T=e==null?void 0:e.track)==null?void 0:T.metadata)==null?void 0:z.album_title)||"",h=Zi(r.image_xlarge_url)||Zi(r.image_large_url)||Zi(r.image_url)||Zi((U=(L=t.images)==null?void 0:L[0])==null?void 0:U.url)||Zi((C=(P=(O=t.album)==null?void 0:O.images)==null?void 0:P[0])==null?void 0:C.url)||Fo(0),g=Number((B=t.duration)==null?void 0:B.milliseconds)||Number(r.duration)||Number((q=(J=s==null?void 0:s.Player)==null?void 0:J.getDuration)==null?void 0:q.call(J))||0,m=!!(((se=(W=s==null?void 0:s.Player)==null?void 0:W.isPlaying)==null?void 0:se.call(W))??!(e!=null&&e.isPaused));return!c&&!f?null:{uri:o,trackId:l,title:c,artist:f,album:d,artworkUrl:h,durationSecs:g>0?g/1e3:0,isPlaying:m}}function $1(s){var l,c,f,d,h,g,m,v;const e=window.Spicetify,t=((l=e==null?void 0:e.Queue)==null?void 0:l.nextTracks)||((f=(c=e==null?void 0:e.Player)==null?void 0:c.data)==null?void 0:f.nextItems)||[];if(!Array.isArray(t)||t.length===0)return s;const r=[],o=new Set;for(const x of t){const M=(x==null?void 0:x.contextTrack)||(x==null?void 0:x.track)||x,E=(M==null?void 0:M.metadata)||{},S=Zi(E.image_xlarge_url)||Zi(E.image_large_url)||Zi(E.image_url)||Zi((h=(d=M==null?void 0:M.images)==null?void 0:d[0])==null?void 0:h.url)||Zi((v=(m=(g=M==null?void 0:M.album)==null?void 0:g.images)==null?void 0:m[0])==null?void 0:v.url);if(!(!S||o.has(S))&&(o.add(S),r.push({key:(M==null?void 0:M.uri)||`queue-${r.length}`,title:(M==null?void 0:M.name)||E.title||"Up Next",artist:E.artist_name||"",album:E.album_title||"",artworkUrl:S,playedAt:Date.now()+r.length}),r.length>=5))break}return r.length>0?r:s}const uc=new Map;async function Z1(s){var o,l,c;const e=s.trackId||`${s.artist}::${s.title}`;if(uc.has(e))return uc.get(e);const t=window.Spicetify;if(s.trackId&&((o=t==null?void 0:t.CosmosAsync)!=null&&o.get))try{const f=s.artworkUrl.startsWith("https://")?"?format=json&vocalRemoval=false&market=from_token":"?format=json&market=from_token",d=await t.CosmosAsync.get(`https://spclient.wg.spotify.com/color-lyrics/v2/track/${s.trackId}${f}`),h=(l=d==null?void 0:d.lyrics)==null?void 0:l.lines,g=((c=d==null?void 0:d.lyrics)==null?void 0:c.syncType)||"";if(Array.isArray(h)&&h.length>0&&g==="LINE_SYNCED"){const m=h.map(v=>({timeSecs:Math.max(0,Number(v.startTimeMs||0)/1e3),text:String(v.words||"").trim()||"♪"})).filter((v,x,M)=>!(v.text==="♪"&&x>0&&M[x-1].text==="♪"));if(m.length>0){const v=m.map(M=>M.text).join(" "),x={trackKey:e,synced:!0,isRtl:Bm(v),lines:m};return uc.set(e,x),x}}}catch{}const r=await F1(s.title,s.artist,s.album,s.durationSecs);return r&&uc.set(e,r),r}const Wm="spicetify.vinyl.settings.v1";function K1(){try{const s=localStorage.getItem(Wm);if(s){const e=JSON.parse(s);return{...mu,...e,stackMode:e.stackMode||"queue",lyricsStyleByScene:{...mu.lyricsStyleByScene,...e.lyricsStyleByScene||{}}}}}catch{}return{...mu,stackMode:"queue"}}function Xm(s){if(!Number.isFinite(s)||s<0)return"0:00";const e=Math.floor(s/60),t=Math.floor(s%60);return`${e}:${t<10?"0":""}${t}`}const J1=({mode:s,onChangeMode:e})=>{const[t,r]=Tt.useState(K1),[o,l]=Tt.useState(!1),[c,f]=Tt.useState(!0),d=Tt.useRef(null),[h,g]=Tt.useState(()=>Gm()||{uri:"spotify:track:demo",trackId:"",title:"Roof Tops",artist:"HoliznaCC0",album:"Late Night Lo-Fi",artworkUrl:Fo(0),durationSecs:46,isPlaying:!0}),[m,v]=Tt.useState(0),[x,M]=Tt.useState(()=>[1,2,3,4].map(H=>({key:`seed-${H}`,title:`Archive ${H}`,artist:"Vinyl",album:"",artworkUrl:Fo(H),playedAt:Date.now()-H*1e3}))),[E,S]=Tt.useState([]),[y,I]=Tt.useState(null),[w,T]=Tt.useState(-1),[z,L]=Tt.useState(()=>new Date().getHours()),U=Tt.useRef(null),O=Tt.useCallback(H=>{r(te=>{const V={...te,...H,lyricsStyleByScene:{...te.lyricsStyleByScene,...H.lyricsStyleByScene||{}}};try{localStorage.setItem(Wm,JSON.stringify(V))}catch{}return V})},[]),P=Tt.useCallback(()=>{f(!0),d.current&&window.clearTimeout(d.current),d.current=window.setTimeout(()=>{f(!1)},2700)},[]);Tt.useEffect(()=>{if(s==="hidden")return;P();const H=te=>{te.key==="Escape"&&(o?l(!1):s==="fullscreen"?(document.fullscreenElement&&document.exitFullscreen().catch(()=>{}),e("lyrics-pane")):e("hidden"))};return window.addEventListener("keydown",H),()=>window.removeEventListener("keydown",H)},[s,o,P,e]),Tt.useEffect(()=>{const H=window.setInterval(()=>{L(new Date().getHours())},3e4);return()=>window.clearInterval(H)},[]);const C=Tt.useMemo(()=>t.autoTimeOfDay&&t.scene!=="turntable"?z>=6&&z<18?"listening-room":"after-hours":t.scene,[t.autoTimeOfDay,t.scene,z]);if(Tt.useEffect(()=>{var ae;const H=window.Spicetify,te=()=>{const Q=Gm();if(Q){const F=U.current;F&&F.uri&&F.uri!==Q.uri&&M(ie=>{const Ne=ie.filter(ee=>ee.artworkUrl!==F.artworkUrl);return[{key:F.uri,title:F.title,artist:F.artist,album:F.album,artworkUrl:F.artworkUrl,playedAt:Date.now()},...Ne].slice(0,5)}),U.current=Q,g(Q)}S(F=>$1(F.length?F:x))};te(),(ae=H==null?void 0:H.Player)!=null&&ae.addEventListener&&(H.Player.addEventListener("songchange",te),H.Player.addEventListener("onplaypause",te));const V=window.setInterval(te,1500);return()=>{var Q;window.clearInterval(V),(Q=H==null?void 0:H.Player)!=null&&Q.removeEventListener&&(H.Player.removeEventListener("songchange",te),H.Player.removeEventListener("onplaypause",te))}},[]),Tt.useEffect(()=>{if(!t.lyricsEnabled){I(null),T(-1);return}let H=!1;return Z1(h).then(te=>{H||I(te)}),()=>{H=!0}},[t.lyricsEnabled,h.uri,h.trackId,h.title,h.artist]),Tt.useEffect(()=>{if(s==="hidden")return;let H=0;const te=()=>{var F;const ae=window.Spicetify;let Q=0;if((F=ae==null?void 0:ae.Player)!=null&&F.getProgress?Q=Number(ae.Player.getProgress())/1e3:(H=(H+.05)%Math.max(h.durationSecs,45),Q=H),v(Q),t.lyricsEnabled&&(y!=null&&y.synced)&&y.lines.length>0){const ie=O1(y.lines,Q+(t.lyricsOffsetSecs||0));T(ie)}else T(-1)};te();const V=window.setInterval(te,50);return()=>window.clearInterval(V)},[s,t.lyricsEnabled,t.lyricsOffsetSecs,y,h.durationSecs]),s==="hidden")return null;const B=t.stackMode==="queue"&&E.length>0?E:x,J=t.lyricsStyleByScene[C],q=C==="listening-room"||C==="after-hours",W=()=>{var H,te,V;s!=="fullscreen"?(e("fullscreen"),document.fullscreenElement||(te=(H=document.documentElement).requestFullscreen)==null||te.call(H).catch(()=>{})):(document.fullscreenElement&&((V=document.exitFullscreen)==null||V.call(document).catch(()=>{})),e("lyrics-pane"))},se=window.Spicetify;return rt.jsxs("div",{onMouseMove:P,style:{position:s==="fullscreen"?"fixed":"absolute",inset:0,width:"100%",height:"100%",zIndex:s==="fullscreen"?99999:45,background:"#12100e",overflow:"hidden",borderRadius:s==="fullscreen"?0:"8px",fontFamily:'"Inter", system-ui, -apple-system, sans-serif',userSelect:"none"},children:[rt.jsx(Y1,{settings:{...t,transparentMode:!1,windowMode:"windowed"},effectiveScene:C,isPlaying:h.isPlaying,currentArtworkUrl:h.artworkUrl,historyStack:B,lyricLines:(y==null?void 0:y.lines)||[],activeLyricIndex:w,isRtlLyrics:!!(y!=null&&y.isRtl),trackTitle:h.title,trackArtist:h.artist,env:null}),rt.jsxs("div",{style:{position:"absolute",top:16,left:"50%",transform:`translate(-50%, ${c||o?"0px":"-18px"})`,opacity:c||o?1:0,pointerEvents:c||o?"auto":"none",transition:"opacity 280ms ease, transform 280ms ease",zIndex:30,display:"flex",alignItems:"center",gap:"5px",padding:"5px 8px",borderRadius:"999px",background:"rgba(18, 18, 18, 0.78)",backdropFilter:"blur(18px)",border:"1px solid rgba(255,255,255,0.12)",boxShadow:"0 12px 32px rgba(0,0,0,0.48)"},children:[[{id:"listening-room",label:"Listening Room",dot:"#c89b42"},{id:"after-hours",label:"After Hours",dot:"#cc7244"},{id:"turntable",label:"Turntable",dot:"#95928a"}].map(H=>{const te=C===H.id;return rt.jsxs("button",{onClick:()=>O({scene:H.id,autoTimeOfDay:!1}),style:{display:"inline-flex",alignItems:"center",gap:"6px",padding:"6px 13px",borderRadius:"999px",border:"none",cursor:"pointer",fontSize:"12px",fontWeight:500,background:te?"#e5c7a2":"transparent",color:te?"#292015":"rgba(255,255,255,0.75)"},children:[rt.jsx("span",{style:{width:7,height:7,borderRadius:"50%",background:H.dot}}),H.label]},H.id)}),rt.jsx("div",{style:{width:1,height:16,background:"rgba(255,255,255,0.12)",margin:"0 3px"}}),rt.jsx("button",{onClick:()=>l(H=>!H),style:ka(o),title:"Customize Vinyl Scene, Lyrics Style & Framing",children:"Customize"}),rt.jsx("button",{onClick:W,style:ka(s==="fullscreen"),title:s==="fullscreen"?"Return to Spotify pane (Esc)":"Expand Vinyl Fullscreen",children:s==="fullscreen"?"Exit Fullscreen":"Fullscreen"}),rt.jsx("button",{onClick:()=>{var H;document.fullscreenElement&&((H=document.exitFullscreen)==null||H.call(document).catch(()=>{})),e("hidden")},style:{...ka(!1),padding:"6px 10px"},title:"Close Vinyl view",children:"✕"})]}),s==="fullscreen"&&rt.jsxs("div",{style:{position:"absolute",bottom:22,left:"50%",transform:`translate(-50%, ${c?"0px":"16px"})`,opacity:c?1:0,pointerEvents:c?"auto":"none",transition:"opacity 280ms ease, transform 280ms ease",zIndex:30,display:"flex",alignItems:"center",gap:"16px",padding:"10px 20px",borderRadius:"999px",background:"rgba(18, 18, 18, 0.78)",backdropFilter:"blur(18px)",border:"1px solid rgba(255,255,255,0.10)",boxShadow:"0 14px 38px rgba(0,0,0,0.5)",color:"#fafafa",minWidth:"420px",maxWidth:"640px"},children:[rt.jsx("img",{src:h.artworkUrl,alt:"",style:{width:38,height:38,borderRadius:"6px",objectFit:"cover",border:"1px solid rgba(255,255,255,0.12)"}}),rt.jsxs("div",{style:{flex:1,minWidth:0},children:[rt.jsx("div",{style:{fontSize:"13px",fontWeight:600,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:h.title}),rt.jsx("div",{style:{fontSize:"11.5px",color:"rgba(255,255,255,0.55)",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis"},children:h.artist})]}),rt.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px"},children:[rt.jsx("button",{onClick:()=>{var H,te;return(te=(H=se==null?void 0:se.Player)==null?void 0:H.back)==null?void 0:te.call(H)},style:cd,title:"Previous",children:"⏮"}),rt.jsx("button",{onClick:()=>{var H,te;return(te=(H=se==null?void 0:se.Player)==null?void 0:H.togglePlay)==null?void 0:te.call(H)},style:{...cd,width:34,height:34,background:"#e5c7a2",color:"#292015",fontWeight:700},title:"Play / Pause",children:h.isPlaying?"⏸":"▶"}),rt.jsx("button",{onClick:()=>{var H,te;return(te=(H=se==null?void 0:se.Player)==null?void 0:H.next)==null?void 0:te.call(H)},style:cd,title:"Next",children:"⏭"})]}),rt.jsxs("div",{style:{fontSize:"11px",fontVariantNumeric:"tabular-nums",color:"#C9AD8A"},children:[Xm(m)," / ",Xm(h.durationSecs)]})]}),o&&rt.jsxs("div",{style:{position:"absolute",top:64,right:24,width:335,padding:"16px 18px",borderRadius:"14px",background:"rgba(18, 18, 18, 0.94)",backdropFilter:"blur(22px)",border:"1px solid rgba(255,255,255,0.11)",boxShadow:"0 20px 50px rgba(0,0,0,0.65)",color:"#fafafa",zIndex:40,display:"flex",flexDirection:"column",gap:"12px"},children:[rt.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",borderBottom:"1px solid rgba(255,255,255,0.08)",paddingBottom:"8px"},children:[rt.jsx("span",{style:{fontFamily:'"Fraunces", Georgia, serif',fontStyle:"italic",fontSize:"18px",color:"#f5dec0"},children:"Vinyl for Spicetify"}),rt.jsxs("button",{onClick:()=>O({autoTimeOfDay:!t.autoTimeOfDay}),style:{...ka(t.autoTimeOfDay),fontSize:"11px",padding:"3px 9px"},children:["Auto Day/Night ",t.autoTimeOfDay?"On":"Off"]})]}),q&&rt.jsx(Fs,{label:"Camera Framing",children:rt.jsx(zo,{value:t.framing,onChange:H=>O({framing:H}),options:[{value:"wide",label:"Wide"},{value:"mid",label:"Mid"},{value:"close",label:"Close"}]})}),rt.jsx(Fs,{label:"Side Stack",children:rt.jsx(zo,{value:t.stackMode,onChange:H=>O({stackMode:H}),options:[{value:"queue",label:"Up Next"},{value:"history",label:"Played"}]})}),rt.jsx(Fs,{label:"Synced Lyrics",children:rt.jsx(zo,{value:t.lyricsEnabled?"on":"off",onChange:H=>O({lyricsEnabled:H==="on"}),options:[{value:"on",label:"On"},{value:"off",label:"Off"}]})}),t.lyricsEnabled&&rt.jsx(Fs,{label:"Lyric Style",children:rt.jsx(zo,{value:J,onChange:H=>O({lyricsStyleByScene:{...t.lyricsStyleByScene,[C]:H}}),options:[...q?[{value:"wall",label:"Wall"}]:[],{value:"vellum",label:"Vellum"},{value:"subtitles",label:"Subtitles"}]})}),rt.jsx(Fs,{label:"Platter Speed",children:rt.jsx(zo,{value:t.rpmSpeed,onChange:H=>O({rpmSpeed:H}),options:[{value:33,label:"33⅓"},{value:45,label:"45"}]})}),rt.jsx(Fs,{label:"Holiday Snow",children:rt.jsx(zo,{value:t.holidayMode?"on":"off",onChange:H=>O({holidayMode:H==="on"}),options:[{value:"on",label:"On"},{value:"off",label:"Off"}]})}),q&&rt.jsx(Fs,{label:"Wall Frame Art",children:rt.jsxs("label",{style:{...ka(!1),fontSize:"11px",padding:"4px 10px",cursor:"pointer"},children:[t.customFramePhotoDataUrl?"Change Photo":"Upload Photo",rt.jsx("input",{type:"file",accept:"image/*",style:{display:"none"},onChange:H=>{var ae;const te=(ae=H.target.files)==null?void 0:ae[0];if(!te)return;const V=new FileReader;V.onload=()=>{typeof V.result=="string"&&O({customFramePhotoDataUrl:V.result})},V.readAsDataURL(te)}})]})})]})]})};function ka(s){return{padding:"6px 12px",borderRadius:"999px",border:s?"1px solid rgba(229, 199, 162, 0.6)":"1px solid rgba(255,255,255,0.12)",background:s?"rgba(229, 199, 162, 0.22)":"rgba(255,255,255,0.06)",color:s?"#f5dec0":"#fafafa",fontSize:"12px",fontWeight:500,cursor:"pointer"}}const cd={width:30,height:30,borderRadius:"50%",border:"1px solid rgba(255,255,255,0.12)",background:"rgba(255,255,255,0.06)",color:"#fafafa",display:"inline-flex",alignItems:"center",justifyContent:"center",cursor:"pointer",fontSize:"12px"},Fs=({label:s,children:e})=>rt.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:"8px",fontSize:"12px",color:"rgba(255,255,255,0.8)"},children:[rt.jsx("span",{children:s}),e]});function zo({value:s,options:e,onChange:t}){return rt.jsx("div",{style:{display:"inline-flex",background:"rgba(0,0,0,0.45)",padding:"2px",borderRadius:"7px",border:"1px solid rgba(255,255,255,0.08)"},children:e.map(r=>{const o=r.value===s;return rt.jsx("button",{onClick:()=>t(r.value),style:{padding:"3px 8px",fontSize:"11px",fontWeight:500,borderRadius:"5px",border:"none",cursor:"pointer",background:o?"#e5c7a2":"transparent",color:o?"#292015":"rgba(255,255,255,0.6)"},children:r.label},String(r.value))})})}const Q1='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16" fill="currentColor"><path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1zm0 2.2a4.8 4.8 0 0 1 4.8 4.8h-1.3A3.5 3.5 0 0 0 8 4.5V3.2zm0 2.6a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4zm0 1.4a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6z"/></svg>';function ew(){if(document.getElementById("spicetify-vinyl-fonts"))return;const s=document.createElement("link");s.id="spicetify-vinyl-fonts",s.rel="stylesheet",s.href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;1,9..144,400;1,9..144,500&family=Inter:wght@400;500;600&display=swap",document.head.appendChild(s);const e=document.createElement("style");e.id="spicetify-vinyl-styles",e.textContent=`
    #spicetify-vinyl-host {
      position: absolute;
      inset: 0;
      pointer-events: none;
      z-index: 45;
    }
    #spicetify-vinyl-host.vinyl-active {
      pointer-events: auto;
    }
    #spicetify-vinyl-host.vinyl-fullscreen {
      position: fixed !important;
      inset: 0 !important;
      width: 100vw !important;
      height: 100vh !important;
      z-index: 99999 !important;
      pointer-events: auto;
    }
  `,document.head.appendChild(e)}function tw(){return document.querySelector(".Root__main-view")||document.querySelector('[data-testid="main-view-container"]')||document.querySelector(".main-view-container")||document.body}async function nw(){var s,e,t;if(window.location.protocol.startsWith("http")&&!window.Spicetify&&(window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1"))return!1;for(let r=0;r<150;r++){if((s=window.Spicetify)!=null&&s.Player&&((t=(e=window.Spicetify)==null?void 0:e.Platform)!=null&&t.History))return!0;await new Promise(o=>setTimeout(o,100))}return!!window.Spicetify}async function iw(){var h,g;ew();const s=await nw();let e=s?"hidden":"lyrics-pane",t=null,r=document.getElementById("spicetify-vinyl-host");const o=m=>{const v=m==="fullscreen"?document.body:tw();r||(r=document.createElement("div"),r.id="spicetify-vinyl-host"),v!==document.body&&getComputedStyle(v).position==="static"&&(v.style.position="relative"),r.parentElement!==v&&v.appendChild(r),r.classList.toggle("vinyl-active",m!=="hidden"),r.classList.toggle("vinyl-fullscreen",m==="fullscreen"),t||(t=uv.createRoot(r))};let l=null;const c=m=>{e=m,o(e),l&&(l.active=e!=="hidden"),t==null||t.render(rt.jsx(J1,{mode:e,onChangeMode:c}))};if(o(e),c(e),!s)return;const f=window.Spicetify;try{(h=f==null?void 0:f.Playbar)!=null&&h.Button&&(l=new f.Playbar.Button("Vinyl Turntable & Synced Lyrics",Q1,()=>{c(e==="hidden"?"lyrics-pane":"hidden")},!1,!1))}catch(m){console.warn("[Vinyl] Playbar.Button init skipped:",m)}const d=(g=f==null?void 0:f.Platform)==null?void 0:g.History;if(d!=null&&d.listen){const m=v=>{var M;String((v==null?void 0:v.pathname)||((M=d.location)==null?void 0:M.pathname)||"").startsWith("/lyrics")?e==="hidden"&&c("lyrics-pane"):e==="lyrics-pane"&&c("hidden")};d.listen(m),m(d.location)}document.addEventListener("click",m=>{var I,w,T;const v=m.target;if(!v)return;const x=v.closest("button");if(!x)return;const M=(x.getAttribute("data-testid")||"").toLowerCase(),E=(x.getAttribute("aria-label")||"").toLowerCase();if(M==="lyrics-button"||M.includes("control-bar-lyrics")||E==="lyrics"){m.preventDefault(),m.stopPropagation(),c(e==="hidden"?"lyrics-pane":"hidden");return}(M==="fullscreen-mode-button"||M.includes("fullscreen")||E.includes("full screen")||E.includes("fullscreen"))&&(m.preventDefault(),m.stopPropagation(),e!=="fullscreen"?(c("fullscreen"),document.fullscreenElement||(w=(I=document.documentElement).requestFullscreen)==null||w.call(I).catch(()=>{})):(document.fullscreenElement&&((T=document.exitFullscreen)==null||T.call(document).catch(()=>{})),c("lyrics-pane")))},!0),document.addEventListener("fullscreenchange",()=>{!document.fullscreenElement&&e==="fullscreen"&&c("lyrics-pane")})}iw()})();
