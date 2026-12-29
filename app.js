var L2=Object.create;var Py=Object.defineProperty;var A2=Object.getOwnPropertyDescriptor;var E2=Object.getOwnPropertyNames;var I2=Object.getPrototypeOf,R2=Object.prototype.hasOwnProperty;var di=(t,e)=>()=>(e||t((e={exports:{}}).exports,e),e.exports);var D2=(t,e,a,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of E2(e))!R2.call(t,i)&&i!==a&&Py(t,i,{get:()=>e[i],enumerable:!(n=A2(e,i))||n.enumerable});return t};var at=(t,e,a)=>(a=t!=null?L2(I2(t)):{},D2(e||!t||!t.__esModule?Py(a,"default",{value:t,enumerable:!0}):a,t));var Wy=di(tt=>{"use strict";var Vm=Symbol.for("react.transitional.element"),P2=Symbol.for("react.portal"),N2=Symbol.for("react.fragment"),U2=Symbol.for("react.strict_mode"),O2=Symbol.for("react.profiler"),B2=Symbol.for("react.consumer"),F2=Symbol.for("react.context"),k2=Symbol.for("react.forward_ref"),z2=Symbol.for("react.suspense"),H2=Symbol.for("react.memo"),Fy=Symbol.for("react.lazy"),V2=Symbol.for("react.activity"),G2=Symbol.for("react.view_transition"),Ny=Symbol.iterator;function q2(t){return t===null||typeof t!="object"?null:(t=Ny&&t[Ny]||t["@@iterator"],typeof t=="function"?t:null)}var ky={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},zy=Object.assign,Hy={};function Eo(t,e,a){this.props=t,this.context=e,this.refs=Hy,this.updater=a||ky}Eo.prototype.isReactComponent={};Eo.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Eo.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Vy(){}Vy.prototype=Eo.prototype;function Gm(t,e,a){this.props=t,this.context=e,this.refs=Hy,this.updater=a||ky}var qm=Gm.prototype=new Vy;qm.constructor=Gm;zy(qm,Eo.prototype);qm.isPureReactComponent=!0;var Uy=Array.isArray;function Hm(){}var zt={H:null,A:null,T:null,S:null},Gy=Object.prototype.hasOwnProperty;function Xm(t,e,a){var n=a.ref;return{$$typeof:Vm,type:t,key:e,ref:n!==void 0?n:null,props:a}}function X2(t,e){return Xm(t.type,e,t.props)}function Wm(t){return typeof t=="object"&&t!==null&&t.$$typeof===Vm}function W2(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(a){return e[a]})}var Oy=/\/+/g;function zm(t,e){return typeof t=="object"&&t!==null&&t.key!=null?W2(""+t.key):e.toString(36)}function Y2(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(Hm,Hm):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function Ao(t,e,a,n,i){var r=typeof t;(r==="undefined"||r==="boolean")&&(t=null);var s=!1;if(t===null)s=!0;else switch(r){case"bigint":case"string":case"number":s=!0;break;case"object":switch(t.$$typeof){case Vm:case P2:s=!0;break;case Fy:return s=t._init,Ao(s(t._payload),e,a,n,i)}}if(s)return i=i(t),s=n===""?"."+zm(t,0):n,Uy(i)?(a="",s!=null&&(a=s.replace(Oy,"$&/")+"/"),Ao(i,e,a,"",function(u){return u})):i!=null&&(Wm(i)&&(i=X2(i,a+(i.key==null||t&&t.key===i.key?"":(""+i.key).replace(Oy,"$&/")+"/")+s)),e.push(i)),1;s=0;var o=n===""?".":n+":";if(Uy(t))for(var l=0;l<t.length;l++)n=t[l],r=o+zm(n,l),s+=Ao(n,e,a,r,i);else if(l=q2(t),typeof l=="function")for(t=l.call(t),l=0;!(n=t.next()).done;)n=n.value,r=o+zm(n,l++),s+=Ao(n,e,a,r,i);else if(r==="object"){if(typeof t.then=="function")return Ao(Y2(t),e,a,n,i);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return s}function Nd(t,e,a){if(t==null)return t;var n=[],i=0;return Ao(t,n,"","",function(r){return e.call(a,r,i++)}),n}function Z2(t){if(t._status===-1){var e=t._result,a=e();a.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n,a.status===void 0&&(a.status="fulfilled",a.value=n))},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n,a.status===void 0&&(a.status="rejected",a.reason=n))}),t._status===-1&&(t._status=0,t._result=a)}if(t._status===1)return t._result.default;throw t._result}var By=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)};function qy(t){var e=zt.T,a={};a.types=e!==null?e.types:null,zt.T=a;try{var n=t(),i=zt.S;i!==null&&i(a,n),typeof n=="object"&&n!==null&&typeof n.then=="function"&&n.then(Hm,By)}catch(r){By(r)}finally{e!==null&&a.types!==null&&(e.types=a.types),zt.T=e}}function Xy(t){var e=zt.T;if(e!==null){var a=e.types;a===null?e.types=[t]:a.indexOf(t)===-1&&a.push(t)}else qy(Xy.bind(null,t))}var K2={map:Nd,forEach:function(t,e,a){Nd(t,function(){e.apply(this,arguments)},a)},count:function(t){var e=0;return Nd(t,function(){e++}),e},toArray:function(t){return Nd(t,function(e){return e})||[]},only:function(t){if(!Wm(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};tt.Activity=V2;tt.Children=K2;tt.Component=Eo;tt.Fragment=N2;tt.Profiler=O2;tt.PureComponent=Gm;tt.StrictMode=U2;tt.Suspense=z2;tt.ViewTransition=G2;tt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=zt;tt.__COMPILER_RUNTIME={__proto__:null,c:function(t){return zt.H.useMemoCache(t)}};tt.addTransitionType=Xy;tt.cache=function(t){return function(){return t.apply(null,arguments)}};tt.cacheSignal=function(){return null};tt.cloneElement=function(t,e,a){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var n=zy({},t.props),i=t.key;if(e!=null)for(r in e.key!==void 0&&(i=""+e.key),e)!Gy.call(e,r)||r==="key"||r==="__self"||r==="__source"||r==="ref"&&e.ref===void 0||(n[r]=e[r]);var r=arguments.length-2;if(r===1)n.children=a;else if(1<r){for(var s=Array(r),o=0;o<r;o++)s[o]=arguments[o+2];n.children=s}return Xm(t.type,i,n)};tt.createContext=function(t){return t={$$typeof:F2,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:B2,_context:t},t};tt.createElement=function(t,e,a){var n,i={},r=null;if(e!=null)for(n in e.key!==void 0&&(r=""+e.key),e)Gy.call(e,n)&&n!=="key"&&n!=="__self"&&n!=="__source"&&(i[n]=e[n]);var s=arguments.length-2;if(s===1)i.children=a;else if(1<s){for(var o=Array(s),l=0;l<s;l++)o[l]=arguments[l+2];i.children=o}if(t&&t.defaultProps)for(n in s=t.defaultProps,s)i[n]===void 0&&(i[n]=s[n]);return Xm(t,r,i)};tt.createRef=function(){return{current:null}};tt.forwardRef=function(t){return{$$typeof:k2,render:t}};tt.isValidElement=Wm;tt.lazy=function(t){return{$$typeof:Fy,_payload:{_status:-1,_result:t},_init:Z2}};tt.memo=function(t,e){return{$$typeof:H2,type:t,compare:e===void 0?null:e}};tt.startTransition=qy;tt.unstable_useCacheRefresh=function(){return zt.H.useCacheRefresh()};tt.use=function(t){return zt.H.use(t)};tt.useActionState=function(t,e,a){return zt.H.useActionState(t,e,a)};tt.useCallback=function(t,e){return zt.H.useCallback(t,e)};tt.useContext=function(t){return zt.H.useContext(t)};tt.useDebugValue=function(){};tt.useDeferredValue=function(t,e){return zt.H.useDeferredValue(t,e)};tt.useEffect=function(t,e){return zt.H.useEffect(t,e)};tt.useEffectEvent=function(t){return zt.H.useEffectEvent(t)};tt.useId=function(){return zt.H.useId()};tt.useImperativeHandle=function(t,e,a){return zt.H.useImperativeHandle(t,e,a)};tt.useInsertionEffect=function(t,e){return zt.H.useInsertionEffect(t,e)};tt.useLayoutEffect=function(t,e){return zt.H.useLayoutEffect(t,e)};tt.useMemo=function(t,e){return zt.H.useMemo(t,e)};tt.useOptimistic=function(t,e){return zt.H.useOptimistic(t,e)};tt.useReducer=function(t,e,a){return zt.H.useReducer(t,e,a)};tt.useRef=function(t){return zt.H.useRef(t)};tt.useState=function(t){return zt.H.useState(t)};tt.useSyncExternalStore=function(t,e,a){return zt.H.useSyncExternalStore(t,e,a)};tt.useTransition=function(){return zt.H.useTransition()};tt.version="19.3.1"});var ua=di((bO,Yy)=>{"use strict";Yy.exports=Wy()});var n_=di(Jt=>{"use strict";function Jm(t,e){var a=t.length;t.push(e);e:for(;0<a;){var n=a-1>>>1,i=t[n];if(0<Ud(i,e))t[n]=e,t[a]=i,a=n;else break e}}function fi(t){return t.length===0?null:t[0]}function Bd(t){if(t.length===0)return null;var e=t[0],a=t.pop();if(a!==e){t[0]=a;e:for(var n=0,i=t.length,r=i>>>1;n<r;){var s=2*(n+1)-1,o=t[s],l=s+1,u=t[l];if(0>Ud(o,a))l<i&&0>Ud(u,o)?(t[n]=u,t[l]=a,n=l):(t[n]=o,t[s]=a,n=s);else if(l<i&&0>Ud(u,a))t[n]=u,t[l]=a,n=l;else break e}}return e}function Ud(t,e){var a=t.sortIndex-e.sortIndex;return a!==0?a:t.id-e.id}Jt.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Zy=performance,Jt.unstable_now=function(){return Zy.now()}):(Ym=Date,Ky=Ym.now(),Jt.unstable_now=function(){return Ym.now()-Ky});var Zy,Ym,Ky,Gi=[],br=[],J2=1,Rn=null,za=3,Qm=!1,gu=!1,xu=!1,jm=!1,jy=typeof setTimeout=="function"?setTimeout:null,$y=typeof clearTimeout=="function"?clearTimeout:null,Jy=typeof setImmediate<"u"?setImmediate:null;function Od(t){for(var e=fi(br);e!==null;){if(e.callback===null)Bd(br);else if(e.startTime<=t)Bd(br),e.sortIndex=e.expirationTime,Jm(Gi,e);else break;e=fi(br)}}function $m(t){if(xu=!1,Od(t),!gu)if(fi(Gi)!==null)gu=!0,Ro||(Ro=!0,Io());else{var e=fi(br);e!==null&&eg($m,e.startTime-t)}}var Ro=!1,vu=-1,e_=5,t_=-1;function a_(){return jm?!0:!(Jt.unstable_now()-t_<e_)}function Zm(){if(jm=!1,Ro){var t=Jt.unstable_now();t_=t;var e=!0;try{e:{gu=!1,xu&&(xu=!1,$y(vu),vu=-1),Qm=!0;var a=za;try{t:{for(Od(t),Rn=fi(Gi);Rn!==null&&!(Rn.expirationTime>t&&a_());){var n=Rn.callback;if(typeof n=="function"){Rn.callback=null,za=Rn.priorityLevel;var i=n(Rn.expirationTime<=t);if(t=Jt.unstable_now(),typeof i=="function"){Rn.callback=i,Od(t),e=!0;break t}Rn===fi(Gi)&&Bd(Gi),Od(t)}else Bd(Gi);Rn=fi(Gi)}if(Rn!==null)e=!0;else{var r=fi(br);r!==null&&eg($m,r.startTime-t),e=!1}}break e}finally{Rn=null,za=a,Qm=!1}e=void 0}}finally{e?Io():Ro=!1}}}var Io;typeof Jy=="function"?Io=function(){Jy(Zm)}:typeof MessageChannel<"u"?(Km=new MessageChannel,Qy=Km.port2,Km.port1.onmessage=Zm,Io=function(){Qy.postMessage(null)}):Io=function(){jy(Zm,0)};var Km,Qy;function eg(t,e){vu=jy(function(){t(Jt.unstable_now())},e)}Jt.unstable_IdlePriority=5;Jt.unstable_ImmediatePriority=1;Jt.unstable_LowPriority=4;Jt.unstable_NormalPriority=3;Jt.unstable_Profiling=null;Jt.unstable_UserBlockingPriority=2;Jt.unstable_cancelCallback=function(t){t.callback=null};Jt.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):e_=0<t?Math.floor(1e3/t):5};Jt.unstable_getCurrentPriorityLevel=function(){return za};Jt.unstable_next=function(t){switch(za){case 1:case 2:case 3:var e=3;break;default:e=za}var a=za;za=e;try{return t()}finally{za=a}};Jt.unstable_requestPaint=function(){jm=!0};Jt.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var a=za;za=t;try{return e()}finally{za=a}};Jt.unstable_scheduleCallback=function(t,e,a){var n=Jt.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?n+a:n):a=n,t){case 1:var i=-1;break;case 2:i=250;break;case 5:i=1073741823;break;case 4:i=1e4;break;default:i=5e3}return i=a+i,t={id:J2++,callback:e,priorityLevel:t,startTime:a,expirationTime:i,sortIndex:-1},a>n?(t.sortIndex=a,Jm(br,t),fi(Gi)===null&&t===fi(br)&&(xu?($y(vu),vu=-1):xu=!0,eg($m,a-n))):(t.sortIndex=i,Jm(Gi,t),gu||Qm||(gu=!0,Ro||(Ro=!0,Io()))),t};Jt.unstable_shouldYield=a_;Jt.unstable_wrapCallback=function(t){var e=za;return function(){var a=za;za=e;try{return t.apply(this,arguments)}finally{za=a}}}});var r_=di((MO,i_)=>{"use strict";i_.exports=n_()});var l_=di(Ha=>{"use strict";var Q2=ua();function o_(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Sr(){}var Za={d:{f:Sr,r:function(){throw Error(o_(522))},D:Sr,C:Sr,L:Sr,m:Sr,X:Sr,S:Sr,M:Sr},p:0,findDOMNode:null},j2=Symbol.for("react.portal"),$2=Symbol.for("react.recoverable"),s_=Symbol.for("react.optimistic_key");function eL(t,e,a){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:j2,key:n==null?null:n===s_?s_:""+n,children:t,containerInfo:e,implementation:a}}var yu=Q2.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Fd(t,e){if(t==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}Ha.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Za;Ha.browser=function(t){return{$$typeof:$2,_reason:t}};Ha.createPortal=function(t,e){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(o_(299));return eL(t,e,null,a)};Ha.flushSync=function(t){var e=yu.T,a=Za.p;try{if(yu.T=null,Za.p=2,t)return t()}finally{yu.T=e,Za.p=a,Za.d.f()}};Ha.preconnect=function(t,e){typeof t=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,Za.d.C(t,e))};Ha.prefetchDNS=function(t){typeof t=="string"&&Za.d.D(t)};Ha.preinit=function(t,e){if(typeof t=="string"&&e&&typeof e.as=="string"){var a=e.as,n=Fd(a,e.crossOrigin),i=typeof e.integrity=="string"?e.integrity:void 0,r=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;a==="style"?Za.d.S(t,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:n,integrity:i,fetchPriority:r}):a==="script"&&Za.d.X(t,{crossOrigin:n,integrity:i,fetchPriority:r,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};Ha.preinitModule=function(t,e){if(typeof t=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var a=Fd(e.as,e.crossOrigin);Za.d.M(t,{crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0})}}else e==null&&Za.d.M(t)};Ha.preload=function(t,e){if(typeof t=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var a=e.as,n=Fd(a,e.crossOrigin);Za.d.L(t,a,{crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};Ha.preloadModule=function(t,e){if(typeof t=="string")if(e){var a=Fd(e.as,e.crossOrigin);Za.d.m(t,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0})}else Za.d.m(t)};Ha.requestFormReset=function(t){Za.d.r(t)};Ha.unstable_batchedUpdates=function(t,e){return t(e)};Ha.useFormState=function(t,e,a){return yu.H.useFormState(t,e,a)};Ha.useFormStatus=function(){return yu.H.useHostTransitionStatus()};Ha.version="19.3.1"});var d_=di((TO,c_)=>{"use strict";function u_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(u_)}catch(t){console.error(t)}}u_(),c_.exports=l_()});var QM=di(_h=>{"use strict";var ga=r_(),Jb=ua(),tL=d_();function Me(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Qb(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function sc(t){for(var e=t,a=e;a&&!a.alternate;)e=a,(e.flags&4098)!==0&&(t=e.return),a=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function jb(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function $b(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function f_(t){if(sc(t)!==t)throw Error(Me(188))}function aL(t){var e=t.alternate;if(!e){if(e=sc(t),e===null)throw Error(Me(188));return e!==t?null:t}for(var a=t,n=e;;){var i=a.return;if(i===null)break;var r=i.alternate;if(r===null){if(n=i.return,n!==null){a=n;continue}break}if(i.child===r.child){for(r=i.child;r;){if(r===a)return f_(i),t;if(r===n)return f_(i),e;r=r.sibling}throw Error(Me(188))}if(a.return!==n.return)a=i,n=r;else{for(var s=!1,o=i.child;o;){if(o===a){s=!0,a=i,n=r;break}if(o===n){s=!0,n=i,a=r;break}o=o.sibling}if(!s){for(o=r.child;o;){if(o===a){s=!0,a=r,n=i;break}if(o===n){s=!0,n=r,a=i;break}o=o.sibling}if(!s)throw Error(Me(189))}}if(a.alternate!==n)throw Error(Me(190))}if(a.tag!==3)throw Error(Me(188));return a.stateNode.current===a?t:e}function e1(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=e1(t),e!==null)return e;t=t.sibling}return null}function on(t,e,a,n,i,r){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,n,i,r)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&on(t.child,e,a,n,i,r))return!0;t=t.sibling}return!1}function Js(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function h_(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function t1(t){var e=[null,null],a=Js(t);return a===null||a1(e,t,a.child,{foundSelf:!1}),e}function a1(t,e,a,n){for(;a!==null;){if(a===e)n.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(n.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&a1(t,e,a.child,n))return!0;a=a.sibling}return!1}function ma(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(Me(559))}}var Fo=null,Dg=null;function nL(t,e,a){return t===a?!0:t===e?(Fo=t,!0):!1}function iL(t,e,a){return t===a?(Dg=t,!1):t===e?(Dg!==null&&(Fo=t),!0):!1}function p_(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function Pg(t,e,a){for(var n=0,i=t;i;i=a(i))n++;i=0;for(var r=e;r;r=a(r))i++;for(;0<n-i;)t=a(t),n--;for(;0<i-n;)e=a(e),i--;for(;n--;){if(t===e||e!==null&&t===e.alternate)return t;t=a(t),e=a(e)}return null}var Ft=Object.assign,rL=Symbol.for("react.element"),kd=Symbol.for("react.transitional.element"),Cu=Symbol.for("react.portal"),ko=Symbol.for("react.fragment"),n1=Symbol.for("react.strict_mode"),Ng=Symbol.for("react.profiler"),i1=Symbol.for("react.consumer"),vi=Symbol.for("react.context"),G0=Symbol.for("react.forward_ref"),Ug=Symbol.for("react.suspense"),Og=Symbol.for("react.suspense_list"),q0=Symbol.for("react.memo"),Cr=Symbol.for("react.lazy"),Bg=Symbol.for("react.activity"),sL=Symbol.for("react.legacy_hidden"),oL=Symbol.for("react.memo_cache_sentinel"),Fg=Symbol.for("react.view_transition"),lL=Symbol.for("react.recoverable"),m_=Symbol.iterator;function _u(t){return t===null||typeof t!="object"?null:(t=m_&&t[m_]||t["@@iterator"],typeof t=="function"?t:null)}var uL=Symbol.for("react.client.reference");function kg(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===uL?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case ko:return"Fragment";case Ng:return"Profiler";case n1:return"StrictMode";case Ug:return"Suspense";case Og:return"SuspenseList";case Bg:return"Activity";case Fg:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case Cu:return"Portal";case vi:return t.displayName||"Context";case i1:return(t._context.displayName||"Context")+".Consumer";case G0:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case q0:return e=t.displayName||null,e!==null?e:kg(t.type)||"Memo";case Cr:e=t._payload,t=t._init;try{return kg(t(e))}catch{}}return null}var Lu=Array.isArray,je=Jb.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Tt=tL.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Bs={pending:!1,data:null,method:null,action:null},zg=[],zo=-1;function Ti(t){return{current:t}}function Ra(t){0>zo||(t.current=zg[zo],zg[zo]=null,zo--)}function Gt(t,e){zo++,zg[zo]=t.current,t.current=e}var Si=Ti(null),qu=Ti(null),Ur=Ti(null),Cf=Ti(null);function Lf(t,e){switch(Gt(Ur,e),Gt(qu,t),Gt(Si,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?Eb(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=Eb(e),t=CM(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Ra(Si),Gt(Si,t)}function sl(){Ra(Si),Ra(qu),Ra(Ur)}function Hg(t){var e=t.memoizedState;e!==null&&(gl._currentValue=e.memoizedState,Gt(Cf,t)),e=Si.current;var a=CM(e,t.type);e!==a&&(Gt(qu,t),Gt(Si,a))}function Af(t){qu.current===t&&(Ra(Si),Ra(qu)),Cf.current===t&&(Ra(Cf),gl._currentValue=Bs)}var tg,g_;function wr(t){if(tg===void 0)try{throw Error()}catch(a){var e=a.stack.trim().match(/\n( *(at )?)/);tg=e&&e[1]||"",g_=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+tg+t+g_}var ag=!1;function ng(t,e){if(!t||ag)return"";ag=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(e){var h=function(){throw Error()};if(Object.defineProperty(h.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(h,[])}catch(v){var f=v}Reflect.construct(t,[],h)}else{try{h.call()}catch(v){f=v}h=!1;try{var p=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),h=!0,new t}finally{h&&(p!==void 0?Object.defineProperty(t.prototype,"props",p):delete t.prototype.props)}}}else{try{throw Error()}catch(v){f=v}(h=t())&&typeof h.catch=="function"&&h.catch(function(){})}}catch(v){if(v&&f&&typeof v.stack=="string")return[v.stack,f.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=n.DetermineComponentFrameRoot(),s=r[0],o=r[1];if(s&&o){var l=s.split(`
`),u=o.split(`
`);for(i=n=0;n<l.length&&!l[n].includes("DetermineComponentFrameRoot");)n++;for(;i<u.length&&!u[i].includes("DetermineComponentFrameRoot");)i++;if(n===l.length||i===u.length)for(n=l.length-1,i=u.length-1;1<=n&&0<=i&&l[n]!==u[i];)i--;for(;1<=n&&0<=i;n--,i--)if(l[n]!==u[i]){if(n!==1||i!==1)do if(n--,i--,0>i||l[n]!==u[i]){var d=`
`+l[n].replace(" at new "," at ");return t.displayName&&d.includes("<anonymous>")&&(d=d.replace("<anonymous>",t.displayName)),d}while(1<=n&&0<=i);break}}}finally{ag=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?wr(a):""}function cL(t,e){switch(t.tag){case 26:case 27:case 5:return wr(t.type);case 16:return wr("Lazy");case 13:return t.child!==e&&e!==null?wr("Suspense Fallback"):wr("Suspense");case 19:return wr("SuspenseList");case 0:case 15:return ng(t.type,!1);case 11:return ng(t.type.render,!1);case 1:return ng(t.type,!0);case 31:return wr("Activity");case 30:return wr("ViewTransition");default:return""}}function x_(t){try{var e="",a=null;do e+=cL(t,a),a=t,t=t.return;while(t);return e}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var Vg=Object.prototype.hasOwnProperty,X0=ga.unstable_scheduleCallback,ig=ga.unstable_cancelCallback,dL=ga.unstable_shouldYield,fL=ga.unstable_requestPaint,_n=ga.unstable_now,hL=ga.unstable_getCurrentPriorityLevel,r1=ga.unstable_ImmediatePriority,s1=ga.unstable_UserBlockingPriority,Ef=ga.unstable_NormalPriority,pL=ga.unstable_LowPriority,o1=ga.unstable_IdlePriority,mL=ga.log,gL=ga.unstable_setDisableYieldValue,oc=null,bn=null;function Er(t){if(typeof mL=="function"&&gL(t),bn&&typeof bn.setStrictMode=="function")try{bn.setStrictMode(oc,t)}catch{}}var Sn=Math.clz32?Math.clz32:yL,xL=Math.log,vL=Math.LN2;function yL(t){return t>>>=0,t===0?32:31-(xL(t)/vL|0)|0}var zd=256,Hd=262144,Vd=4194304;function Ds(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function th(t,e,a){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes;t=t.warmLanes;var o=n&134217727;return o!==0?(n=o&~r,n!==0?i=Ds(n):(s&=o,s!==0?i=Ds(s):a||(a=o&~t,a!==0&&(i=Ds(a))))):(o=n&~r,o!==0?i=Ds(o):s!==0?i=Ds(s):a||(a=n&~t,a!==0&&(i=Ds(a)))),i===0?0:e!==0&&e!==i&&(e&r)===0&&(r=i&-i,a=e&-e,r>=a||r===32&&(a&4194048)!==0)?e:i}function lc(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function l1(t,e){(e&8)!==0&&(e|=e&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=e;0<a;){var n=31-Sn(a),i=1<<n;e|=t[n],a&=~i}return e}function _L(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function u1(){var t=Vd;return Vd<<=1,(Vd&62914560)===0&&(Vd=4194304),t}function rg(t){for(var e=[],a=0;31>a;a++)e.push(t);return e}function uc(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function bL(t,e,a,n,i,r){var s=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var o=t.entanglements,l=t.expirationTimes,u=t.hiddenUpdates;for(a=s&~a;0<a;){var d=31-Sn(a),h=1<<d;o[d]=0,l[d]=-1;var f=u[d];if(f!==null)for(u[d]=null,d=0;d<f.length;d++){var p=f[d];p!==null&&(p.lane&=-536870913)}a&=~h}n!==0&&c1(t,n,0),r!==0&&i===0&&t.tag!==0&&(t.suspendedLanes|=r&~(s&~e))}function c1(t,e,a){t.pendingLanes|=e,t.suspendedLanes&=~e;var n=31-Sn(e);t.entangledLanes|=e,t.entanglements[n]=t.entanglements[n]|1073741824|a&261930}function d1(t,e){var a=t.entangledLanes|=e;for(t=t.entanglements;a;){var n=31-Sn(a),i=1<<n;i&e|t[n]&e&&(t[n]|=e),a&=~i}}function f1(t,e){var a=e&-e;return a=(a&42)!==0?1:W0(a),(a&(t.suspendedLanes|e))!==0?0:a}function W0(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Y0(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function h1(){var t=Tt.p;return t!==0?t:(t=window.event,t===void 0?32:ZM(t.type))}function v_(t,e){var a=Tt.p;try{return Tt.p=t,e()}finally{Tt.p=a}}var ar=Math.random().toString(36).slice(2),Ea="__reactFiber$"+ar,ln="__reactProps$"+ar,yl="__reactContainer$"+ar,y_="__reactEvents$"+ar,SL="__reactListeners$"+ar,ML="__reactHandles$"+ar,__="__reactResources$"+ar,cc="__reactMarker$"+ar,If="__reactLoad$"+ar;function ah(t){delete t[Ea],delete t[ln],delete t[SL],delete t[ML]}function Us(t){var e;if(e=t[Ea])return e;for(var a=t.parentNode;a;){if(e=a[yl]||a[Ea]){if(a=e.alternate,e.child!==null||a!==null&&a.child!==null)for(t=Bb(t);t!==null;){if(a=t[Ea])return a;t=Bb(t)}return e}t=a,a=t.parentNode}return null}function _l(t){if(t=t[Ea]||t[yl]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function Au(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(Me(33))}function Jo(t){var e=t[__];return e||(e=t[__]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Ma(t){t[cc]=!0}function p1(t){t[If]=void 0}var m1=new Set,g1={};function Qs(t,e){ol(t,e),ol(t+"Capture",e)}function ol(t,e){for(g1[t]=e,t=0;t<e.length;t++)m1.add(e[t])}var wL=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),b_={},S_={};function TL(t){return Vg.call(S_,t)?!0:Vg.call(b_,t)?!1:wL.test(t)?S_[t]=!0:(b_[t]=!0,!1)}var bt=!1;function M_(){var t=bt;return bt=!1,t}function of(t,e,a){if(TL(e))if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var n=e.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,a)}}function Gd(t,e,a){if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,a)}}function qi(t,e,a,n){if(n===null)t.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(e,a,n)}}function gn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function x1(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function CL(t,e,a){var n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,r=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return i.call(this)},set:function(s){a=""+s,r.call(this,s)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(s){a=""+s},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Gg(t){if(!t._valueTracker){var e=x1(t)?"checked":"value";t._valueTracker=CL(t,e,""+t[e])}}function v1(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var a=e.getValue(),n="";return t&&(n=x1(t)?t.checked?"true":"false":t.value),t=n,t!==a?(e.setValue(t),!0):!1}var LL=/[\n"\\]/g;function On(t){return t.replace(LL,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function qg(t,e,a,n,i,r,s,o){t.name="",s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"?t.type=s:t.removeAttribute("type"),e!=null?s==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+gn(e)):t.value!==""+gn(e)&&(t.value=""+gn(e)):s!=="submit"&&s!=="reset"||t.removeAttribute("value"),e!=null?s==="number"&&t.value==e?sg(t,gn(t.value)):sg(t,gn(e)):a!=null?sg(t,gn(a)):n!=null&&t.removeAttribute("value"),i==null&&r!=null&&(t.defaultChecked=!!r),i!=null&&(t.checked=i&&typeof i!="function"&&typeof i!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?t.name=""+gn(o):t.removeAttribute("name")}function y1(t,e,a,n,i,r,s,o){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(t.type=r),e!=null||a!=null){if(!(r!=="submit"&&r!=="reset"||e!=null)){Gg(t);return}a=a!=null?""+gn(a):"",e=e!=null?""+gn(e):a,o||e===t.value||(t.value=e),t.defaultValue=e}n=n??i,n=typeof n!="function"&&typeof n!="symbol"&&!!n,t.checked=o?t.checked:!!n,t.defaultChecked=!!n,s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(t.name=s),Gg(t)}function sg(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function Qo(t,e,a,n){if(t=t.options,e){e={};for(var i=0;i<a.length;i++)e["$"+a[i]]=!0;for(a=0;a<t.length;a++)i=e.hasOwnProperty("$"+t[a].value),t[a].selected!==i&&(t[a].selected=i),i&&n&&(t[a].defaultSelected=!0)}else{for(a=""+gn(a),e=null,i=0;i<t.length;i++){if(t[i].value===a){t[i].selected=!0,n&&(t[i].defaultSelected=!0);return}e!==null||t[i].disabled||(e=t[i])}e!==null&&(e.selected=!0)}}function _1(t,e,a){if(e!=null&&(e=""+gn(e),e!==t.value&&(t.value=e),a==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=a!=null?""+gn(a):""}function b1(t,e,a,n){if(e==null){if(n!=null){if(a!=null)throw Error(Me(92));if(Lu(n)){if(1<n.length)throw Error(Me(93));n=n[0]}a=n}a==null&&(a=""),e=a}a=gn(e),t.defaultValue=a,n=t.textContent,n===a&&n!==""&&n!==null&&(t.value=n),Gg(t)}function ll(t,e){if(e){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=e;return}}t.textContent=e}var AL=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function w_(t,e,a){var n=e.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":n?t.setProperty(e,a):typeof a!="number"||a===0||AL.has(e)?e==="float"?t.cssFloat=a:t[e]=(""+a).trim():t[e]=a+"px"}function S1(t,e,a){if(e!=null&&typeof e!="object")throw Error(Me(62));if(t=t.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||e!=null&&e.hasOwnProperty(n)||(n.indexOf("--")===0?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="",bt=!0);for(var i in e)n=e[i],e.hasOwnProperty(i)&&a[i]!==n&&(w_(t,i,n),bt=!0)}else for(var r in e)e.hasOwnProperty(r)&&w_(t,r,e[r])}function Z0(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var EL=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),IL=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function lf(t){return IL.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function yi(){}var Xg=null;function K0(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Ho=null,jo=null;function T_(t){var e=_l(t);if(e&&(t=e.stateNode)){var a=t[ln]||null;e:switch(t=e.stateNode,e.type){case"input":if(qg(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),e=a.name,a.type==="radio"&&e!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+On(""+e)+'"][type="radio"]'),e=0;e<a.length;e++){var n=a[e];if(n!==t&&n.form===t.form){var i=n[ln]||null;if(!i)throw Error(Me(90));qg(n,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(e=0;e<a.length;e++)n=a[e],n.form===t.form&&v1(n)}break e;case"textarea":_1(t,a.value,a.defaultValue);break e;case"select":e=a.value,e!=null&&Qo(t,!!a.multiple,e,!1)}}}var og=!1;function M1(t,e,a){if(og)return t(e,a);og=!0;try{var n=t(e);return n}finally{if(og=!1,(Ho!==null||jo!==null)&&(gh(),Ho&&(e=Ho,t=jo,jo=Ho=null,T_(e),t)))for(e=0;e<t.length;e++)T_(t[e])}}function Xu(t,e){var a=t.stateNode;if(a===null)return null;var n=a[ln]||null;if(n===null)return null;a=n[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(t=t.type,n=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!n;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(Me(231,e,typeof a));return a}var Ji=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Wg=!1;if(Ji)try{Do={},Object.defineProperty(Do,"passive",{get:function(){Wg=!0}}),window.addEventListener("test",Do,Do),window.removeEventListener("test",Do,Do)}catch{Wg=!1}var Do,Ir=null,J0=null,uf=null;function w1(){if(uf)return uf;var t,e=J0,a=e.length,n,i="value"in Ir?Ir.value:Ir.textContent,r=i.length;for(t=0;t<a&&e[t]===i[t];t++);var s=a-t;for(n=1;n<=s&&e[a-n]===i[r-n];n++);return uf=i.slice(t,1<n?1-n:void 0)}function cf(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function qd(){return!0}function C_(){return!1}function ja(t){function e(a,n,i,r,s){this._reactName=a,this._targetInst=i,this.type=n,this.nativeEvent=r,this.target=s,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(a=t[o],this[o]=a?a(r):r[o]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?qd:C_,this.isPropagationStopped=C_,this}return Ft(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=qd)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=qd)},persist:function(){},isPersistent:qd}),e}var Jr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},nh=ja(Jr),dc=Ft({},Jr,{view:0,detail:0}),RL=ja(dc),lg,ug,bu,ih=Ft({},dc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Q0,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==bu&&(bu&&t.type==="mousemove"?(lg=t.screenX-bu.screenX,ug=t.screenY-bu.screenY):ug=lg=0,bu=t),lg)},movementY:function(t){return"movementY"in t?t.movementY:ug}}),L_=ja(ih),DL=Ft({},ih,{dataTransfer:0}),PL=ja(DL),NL=Ft({},dc,{relatedTarget:0}),cg=ja(NL),UL=Ft({},Jr,{animationName:0,elapsedTime:0,pseudoElement:0}),OL=ja(UL),BL=Ft({},Jr,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),FL=ja(BL),kL=Ft({},Jr,{data:0}),A_=ja(kL),zL={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},HL={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},VL={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function GL(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=VL[t])?!!e[t]:!1}function Q0(){return GL}var qL=Ft({},dc,{key:function(t){if(t.key){var e=zL[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=cf(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?HL[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Q0,charCode:function(t){return t.type==="keypress"?cf(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?cf(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),XL=ja(qL),WL=Ft({},ih,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),E_=ja(WL),YL=Ft({},Jr,{submitter:0}),ZL=ja(YL),KL=Ft({},dc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Q0}),JL=ja(KL),QL=Ft({},Jr,{propertyName:0,elapsedTime:0,pseudoElement:0}),jL=ja(QL),$L=Ft({},ih,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),eA=ja($L),tA=Ft({},Jr,{newState:0,oldState:0,source:0}),aA=ja(tA),nA=[9,13,27,32],j0=Ji&&"CompositionEvent"in window,Ru=null;Ji&&"documentMode"in document&&(Ru=document.documentMode);var iA=Ji&&"TextEvent"in window&&!Ru,T1=Ji&&(!j0||Ru&&8<Ru&&11>=Ru),I_=" ",R_=!1;function C1(t,e){switch(t){case"keyup":return nA.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function L1(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Vo=!1;function rA(t,e){switch(t){case"compositionend":return L1(e);case"keypress":return e.which!==32?null:(R_=!0,I_);case"textInput":return t=e.data,t===I_&&R_?null:t;default:return null}}function sA(t,e){if(Vo)return t==="compositionend"||!j0&&C1(t,e)?(t=w1(),uf=J0=Ir=null,Vo=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return T1&&e.locale!=="ko"?null:e.data;default:return null}}var oA={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function D_(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!oA[t.type]:e==="textarea"}function A1(t,e,a,n){Ho?jo?jo.push(n):jo=[n]:Ho=n,e=jf(e,"onChange"),0<e.length&&(a=new nh("onChange","change",null,a,n),t.push({event:a,listeners:e}))}var Du=null,Wu=null;function lA(t){MM(t,0)}function rh(t){var e=Au(t);if(v1(e))return t}function P_(t,e){if(t==="change")return e}var E1=!1;Ji&&(Ji?(Wd="oninput"in document,Wd||(dg=document.createElement("div"),dg.setAttribute("oninput","return;"),Wd=typeof dg.oninput=="function"),Xd=Wd):Xd=!1,E1=Xd&&(!document.documentMode||9<document.documentMode));var Xd,Wd,dg;function N_(){Du&&(Du.detachEvent("onpropertychange",I1),Wu=Du=null)}function I1(t){if(t.propertyName==="value"&&rh(Wu)){var e=[];A1(e,Wu,t,K0(t)),M1(lA,e)}}function uA(t,e,a){t==="focusin"?(N_(),Du=e,Wu=a,Du.attachEvent("onpropertychange",I1)):t==="focusout"&&N_()}function cA(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return rh(Wu)}function dA(t,e){if(t==="click")return rh(e)}function fA(t,e){if(t==="input"||t==="change")return rh(e)}function hA(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var wn=typeof Object.is=="function"?Object.is:hA;function Yu(t,e){if(wn(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var a=Object.keys(t),n=Object.keys(e);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var i=a[n];if(!Vg.call(e,i)||!wn(t[i],e[i]))return!1}return!0}function Yg(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function U_(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function O_(t,e){var a=U_(t);t=0;for(var n;a;){if(a.nodeType===3){if(n=t+a.textContent.length,t<=e&&n>=e)return{node:a,offset:e-t};t=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=U_(a)}}function R1(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?R1(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function D1(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Yg(t.document);e instanceof t.HTMLIFrameElement;){try{var a=typeof e.contentWindow.location.href=="string"}catch{a=!1}if(a)t=e.contentWindow;else break;e=Yg(t.document)}return e}function $0(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var pA=Ji&&"documentMode"in document&&11>=document.documentMode,Go=null,Zg=null,Pu=null,Kg=!1;function B_(t,e,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Kg||Go==null||Go!==Yg(n)||(n=Go,"selectionStart"in n&&$0(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),Pu&&Yu(Pu,n)||(Pu=n,n=jf(Zg,"onSelect"),0<n.length&&(e=new nh("onSelect","select",null,e,a),t.push({event:e,listeners:n}),e.target=Go)))}function Is(t,e){var a={};return a[t.toLowerCase()]=e.toLowerCase(),a["Webkit"+t]="webkit"+e,a["Moz"+t]="moz"+e,a}var qo={animationend:Is("Animation","AnimationEnd"),animationiteration:Is("Animation","AnimationIteration"),animationstart:Is("Animation","AnimationStart"),transitionrun:Is("Transition","TransitionRun"),transitionstart:Is("Transition","TransitionStart"),transitioncancel:Is("Transition","TransitionCancel"),transitionend:Is("Transition","TransitionEnd")},fg={},P1={};Ji&&(P1=document.createElement("div").style,"AnimationEvent"in window||(delete qo.animationend.animation,delete qo.animationiteration.animation,delete qo.animationstart.animation),"TransitionEvent"in window||delete qo.transitionend.transition);function js(t){if(fg[t])return fg[t];if(!qo[t])return t;var e=qo[t],a;for(a in e)if(e.hasOwnProperty(a)&&a in P1)return fg[t]=e[a];return t}var N1=js("animationend"),U1=js("animationiteration"),O1=js("animationstart"),mA=js("transitionrun"),gA=js("transitionstart"),xA=js("transitioncancel"),B1=js("transitionend"),F1=new Map,Jg="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Jg.push("scrollEnd");function Qn(t,e){F1.set(t,e),Qs(e,[t])}var vA=0;function Qi(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=Jn.identifierPrefix;var a=vA++;return t="_"+t+"t_"+a.toString(32)+"_",e.autoName=t}function F_(t){if(t==null||typeof t=="string")return t;var e=null,a=rl;if(a!==null)for(var n=0;n<a.length;n++){var i=t[a[n]];if(i!=null){if(i==="none")return"none";e=e==null?i:e+(" "+i)}}return e??t.default}function nr(t,e){return t=F_(t),e=F_(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var Rf=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Pn=[],Xo=0,ex=0;function sh(){for(var t=Xo,e=ex=Xo=0;e<t;){var a=Pn[e];Pn[e++]=null;var n=Pn[e];Pn[e++]=null;var i=Pn[e];Pn[e++]=null;var r=Pn[e];if(Pn[e++]=null,n!==null&&i!==null){var s=n.pending;s===null?i.next=i:(i.next=s.next,s.next=i),n.pending=i}r!==0&&k1(a,i,r)}}function oh(t,e,a,n){Pn[Xo++]=t,Pn[Xo++]=e,Pn[Xo++]=a,Pn[Xo++]=n,ex|=n,t.lanes|=n,t=t.alternate,t!==null&&(t.lanes|=n)}function tx(t,e,a,n){return oh(t,e,a,n),Df(t)}function $s(t,e){return oh(t,null,null,e),Df(t)}function k1(t,e,a){t.lanes|=a;var n=t.alternate;n!==null&&(n.lanes|=a);for(var i=!1,r=t.return;r!==null;)r.childLanes|=a,n=r.alternate,n!==null&&(n.childLanes|=a),r.tag===22&&(t=r.stateNode,t===null||t._visibility&1||(i=!0)),t=r,r=r.return;return t.tag===3?(r=t.stateNode,i&&e!==null&&(i=31-Sn(a),t=r.hiddenUpdates,n=t[i],n===null?t[i]=[e]:n.push(e),e.lane=a|536870912),r):null}function Df(t){if(50<Gu)throw Gu=0,_f=null,Error(Me(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var Wo={};function yA(t,e,a,n){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function rn(t,e,a,n){return new yA(t,e,a,n)}function ax(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Zi(t,e){var a=t.alternate;return a===null?(a=rn(t.tag,e,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=e,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function z1(t,e){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function df(t,e,a,n,i,r){var s=0;if(n=t,typeof n=="function")ax(n)&&(s=1);else if(typeof n=="string")s=XE(t,a,Si.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(n){case Bg:return t=rn(31,a,e,i),t.elementType=Bg,t.lanes=r,t;case ko:return Fs(a.children,i,r,e);case n1:s=8,i|=24;break;case Ng:return t=rn(12,a,e,i|2),t.elementType=Ng,t.lanes=r,t;case Ug:return t=rn(13,a,e,i),t.elementType=Ug,t.lanes=r,t;case Og:return t=rn(19,a,e,i),t.elementType=Og,t.lanes=r,t;case sL:case Fg:return t=i|32,t=rn(30,a,e,t),t.elementType=Fg,t.lanes=r,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case vi:s=10;break e;case i1:s=9;break e;case G0:s=11;break e;case q0:s=14;break e;case Cr:s=16,n=null;break e}s=29,a=Error(Me(130,t===null?"null":typeof t,"")),n=null}return e=rn(s,a,e,i),e.elementType=t,e.type=n,e.lanes=r,e}function Fs(t,e,a,n){return t=rn(7,t,n,e),t.lanes=a,t}function hg(t,e,a){return t=rn(6,t,null,e),t.lanes=a,t}function H1(t){var e=rn(18,null,null,0);return e.stateNode=t,e}function pg(t,e,a){return e=rn(4,t.children!==null?t.children:[],t.key,e),e.lanes=a,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var k_=new WeakMap;function Bn(t,e){if(typeof t=="object"&&t!==null){var a=k_.get(t);return a!==void 0?a:(e={value:t,source:e,stack:x_(e)},k_.set(t,e),e)}return{value:t,source:e,stack:x_(e)}}var Yo=[],Zo=0,Pf=null,Zu=0,Nn=[],Un=0,Xr=null,_i=1,bi="";function Wi(t,e){Yo[Zo++]=Zu,Yo[Zo++]=Pf,Pf=t,Zu=e}function V1(t,e,a){Nn[Un++]=_i,Nn[Un++]=bi,Nn[Un++]=Xr,Xr=t;var n=_i;t=bi;var i=32-Sn(n)-1;n&=~(1<<i),a+=1;var r=32-Sn(e)+i;if(30<r){var s=i-i%5;r=(n&(1<<s)-1).toString(32),n>>=s,i-=s,_i=1<<32-Sn(e)+i|a<<i|n,bi=r+t}else _i=1<<r|a<<i|n,bi=t}function lh(t){t.return!==null&&(Wi(t,1),V1(t,1,0))}function nx(t){for(;t===Pf;)Pf=Yo[--Zo],Yo[Zo]=null,Zu=Yo[--Zo],Yo[Zo]=null;for(;t===Xr;)Xr=Nn[--Un],Nn[Un]=null,bi=Nn[--Un],Nn[Un]=null,_i=Nn[--Un],Nn[Un]=null}function G1(t,e){Nn[Un++]=_i,Nn[Un++]=bi,Nn[Un++]=Xr,_i=e.id,bi=e.overflow,Xr=t}var wa=null,Vt=null,lt=!1,Or=null,Fn=!1,Qg=Error(Me(519));function Wr(t){var e=Error(Me(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Ku(Bn(e,t)),Qg}function z_(t){var e=t.stateNode,a=t.type,n=t.memoizedProps;switch(e[Ea]=t,e[ln]=n,a){case"dialog":ft("cancel",e),ft("close",e);break;case"iframe":case"object":case"embed":ft("load",e);break;case"video":case"audio":for(a=0;a<$u.length;a++)ft($u[a],e);break;case"source":ft("error",e);break;case"img":case"image":case"link":ft("error",e),ft("load",e);break;case"details":ft("toggle",e);break;case"input":ft("invalid",e),y1(e,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":ft("invalid",e);break;case"textarea":ft("invalid",e),b1(e,n.value,n.defaultValue,n.children)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||e.textContent===""+a||n.suppressHydrationWarning===!0||TM(e.textContent,a)?(n.popover!=null&&(ft("beforetoggle",e),ft("toggle",e)),n.onScroll!=null&&ft("scroll",e),n.onScrollEnd!=null&&ft("scrollend",e),n.onClick!=null&&(e.onclick=yi),e=!0):e=!1,e||Wr(t,!0)}function Nf(t){for(wa=t.return;wa;)switch(wa.tag){case 5:case 31:case 13:Fn=!1;return;case 27:case 3:Fn=!0;return;default:wa=wa.return}}function Po(t){if(t!==wa)return!1;if(!lt)return Nf(t),lt=!0,!1;var e=t.tag,a;if((a=e!==3&&e!==27)&&((a=e===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||U0(t.type,t.memoizedProps)),a=!a),a&&Vt&&Wr(t),Nf(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Me(317));Vt=Ob(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Me(317));Vt=Ob(t)}else e===27?(e=Vt,Qr(t.type)?(t=k0,k0=null,Vt=t):Vt=e):Vt=wa?kn(t.stateNode.nextSibling):null;return!0}function Vs(){Vt=wa=null,lt=!1}function mg(){var t=Or;return t!==null&&(an===null?an=t:an.push.apply(an,t),Or=null),t}function Ku(t){Or===null?Or=[t]:Or.push(t)}var jg=Ti(null),eo=null,Yi=null;function Rr(t,e,a){Gt(jg,e._currentValue),e._currentValue=a}function Ki(t){t._currentValue=jg.current,Ra(jg)}function ff(t,e,a){for(;t!==null;){var n=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,n!==null&&(n.childLanes|=e)):n!==null&&(n.childLanes&e)!==e&&(n.childLanes|=e),t===a)break;t=t.return}}function $g(t,e,a,n){var i=t.child;for(i!==null&&(i.return=t);i!==null;){var r=i.dependencies;if(r!==null){var s=i.child;r=r.firstContext;e:for(;r!==null;){var o=r;r=i;for(var l=0;l<e.length;l++)if(o.context===e[l]){r.lanes|=a,o=r.alternate,o!==null&&(o.lanes|=a),ff(r.return,a,t),n||(s=null);break e}r=o.next}}else if(i.tag===18){if(s=i.return,s===null)throw Error(Me(341));s.lanes|=a,r=s.alternate,r!==null&&(r.lanes|=a),ff(s,a,t),s=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=a,s=i.alternate,s!==null&&(s.lanes|=a),ff(i.return,a,t),s=i.child,s=s!==null?s.sibling:null):s=i.child;if(s!==null)s.return=i;else for(s=i;s!==null;){if(s===t){s=null;break}if(i=s.sibling,i!==null){i.return=s.return,s=i;break}s=s.return}i=s}}function Gs(t,e,a,n){t=null;for(var i=e,r=!1;i!==null;){if(!r){if((i.flags&524288)!==0)r=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var s=i.alternate;if(s===null)throw Error(Me(387));if(s=s.memoizedProps,s!==null){var o=i.type;wn(i.pendingProps.value,s.value)||(t!==null?t.push(o):t=[o])}}else if(i===Cf.current){if(s=i.alternate,s===null)throw Error(Me(387));s.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(t!==null?t.push(gl):t=[gl])}i=i.return}return t!==null&&$g(e,t,a,n),e.flags|=262144,t!==null}function Uf(t){for(t=t.firstContext;t!==null;){if(!wn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function qs(t){eo=t,Yi=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Ia(t){return q1(eo,t)}function Yd(t,e){return eo===null&&qs(t),q1(t,e)}function q1(t,e){var a=e._currentValue;if(e={context:e,memoizedValue:a,next:null},Yi===null){if(t===null)throw Error(Me(308));Yi=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else Yi=Yi.next=e;return a}var _A=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(a,n){t.push(n)}};this.abort=function(){e.aborted=!0,t.forEach(function(a){return a()})}},bA=ga.unstable_scheduleCallback,SA=ga.unstable_NormalPriority,da={$$typeof:vi,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ix(){return{controller:new _A,data:new Map,refCount:0}}function fc(t){t.refCount--,t.refCount===0&&bA(SA,function(){t.controller.abort()})}function H_(t,e){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<e.length;t++){var n=e[t];a.indexOf(n)===-1&&a.push(n)}}}var Eu=null;function MA(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var Nu=null,e0=0,Xs=0,$o=null;function wA(t,e){if(Nu===null){var a=Nu=[];e0=0,Xs=Dx(),$o={status:"pending",value:void 0,then:function(n){a.push(n)}}}return e0++,e.then(V_,V_),e}function V_(){if(--e0===0&&(Eu=null,Nu!==null)){$o!==null&&($o.status="fulfilled");var t=Nu;Nu=null,Xs=0,$o=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function TA(t,e){var a=[],n={status:"pending",value:null,reason:null,then:function(i){a.push(i)}};return t.then(function(){n.status="fulfilled",n.value=e;for(var i=0;i<a.length;i++)(0,a[i])(e)},function(i){for(n.status="rejected",n.reason=i,i=0;i<a.length;i++)(0,a[i])(void 0)}),n}var G_=je.S;je.S=function(t,e){if(lM=_n(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&wA(t,e),Eu!==null)for(var a=hl;a!==null;)H_(a,Eu),a=a.next;if(a=t.types,a!==null){for(var n=hl;n!==null;)H_(n,a),n=n.next;if(Xs!==0){n=Eu,n===null&&(n=Eu=[]);for(var i=0;i<a.length;i++){var r=a[i];n.indexOf(r)===-1&&n.push(r)}}}G_!==null&&G_(t,e)};var ks=Ti(null);function rx(){var t=ks.current;return t!==null?t:Bt.pooledCache}function hf(t,e){e===null?Gt(ks,ks.current):Gt(ks,e.pool)}function X1(){var t=rx();return t===null?null:{parent:da._currentValue,pool:t}}var bl=Error(Me(460)),sx=Error(Me(474)),uh=Error(Me(542)),Of={then:function(){}};function q_(t){return t=t.status,t==="fulfilled"||t==="rejected"}function W1(t,e,a){switch(a=t[a],a===void 0?t.push(e):a!==e&&(e.then(yi,yi),e=a),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,W_(t),t===void 0&&!("reason"in e)?Error(Me(600)):t;default:if(typeof e.status=="string")e.then(yi,yi);else{if(t=Bt,t!==null&&100<t.shellSuspendCounter)throw Error(Me(482));t=e,t.status="pending",t.then(function(n){if(e.status==="pending"){var i=e;i.status="fulfilled",i.value=n}},function(n){if(e.status==="pending"){var i=e;i.status="rejected",i.reason=n}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,W_(t),t}throw zs=e,bl}}function Ps(t){try{var e=t._init;return e(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(zs=a,bl):a}}var zs=null;function X_(){if(zs===null)throw Error(Me(459));var t=zs;return zs=null,t}function W_(t){if(t===bl||t===uh)throw Error(Me(483))}var el=null,Ju=0;function Zd(t){var e=Ju;return Ju+=1,el===null&&(el=[]),W1(el,t,e)}function Mr(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function Kd(t,e){throw e.$$typeof===rL?Error(Me(525)):(t=Object.prototype.toString.call(e),Error(Me(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function Y1(t){function e(c,m){if(t){var x=c.deletions;x===null?(c.deletions=[m],c.flags|=16):x.push(m)}}function a(c,m){if(!t)return null;for(;m!==null;)e(c,m),m=m.sibling;return null}function n(c){for(var m=new Map;c!==null;)c.key===null?m.set(c.index,c):m.set(c.key,c),c=c.sibling;return m}function i(c,m){return c=Zi(c,m),c.index=0,c.sibling=null,c}function r(c,m,x){return c.index=x,t?(x=c.alternate,x!==null?(x=x.index,x<m?(c.flags|=2,m):x):(c.flags|=134217730,m)):(c.flags|=1048576,m)}function s(c){return t&&c.alternate===null&&(c.flags|=134217730),c}function o(c,m,x,y){return m===null||m.tag!==6?(m=hg(x,c.mode,y),m.return=c,m):(m=i(m,x),m.return=c,m)}function l(c,m,x,y){var C=x.type;return C===ko?(c=d(c,m,x.props.children,y,x.key),Mr(c,x),c):m!==null&&(m.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===Cr&&Ps(C)===m.type)?(m=i(m,x.props),Mr(m,x),m.return=c,m):(m=df(x.type,x.key,x.props,null,c.mode,y),Mr(m,x),m.return=c,m)}function u(c,m,x,y){return m===null||m.tag!==4||m.stateNode.containerInfo!==x.containerInfo||m.stateNode.implementation!==x.implementation?(m=pg(x,c.mode,y),m.return=c,m):(m=i(m,x.children||[]),m.return=c,m)}function d(c,m,x,y,C){return m===null||m.tag!==7?(m=Fs(x,c.mode,y,C),m.return=c,m):(m=i(m,x),m.return=c,m)}function h(c,m,x){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=hg(""+m,c.mode,x),m.return=c,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case kd:return x=df(m.type,m.key,m.props,null,c.mode,x),Mr(x,m),x.return=c,x;case Cu:return m=pg(m,c.mode,x),m.return=c,m;case Cr:return m=Ps(m),h(c,m,x)}if(Lu(m)||_u(m))return m=Fs(m,c.mode,x,null),m.return=c,m;if(typeof m.then=="function")return h(c,Zd(m),x);if(m.$$typeof===vi)return h(c,Yd(c,m),x);Kd(c,m)}return null}function f(c,m,x,y){var C=m!==null?m.key:null;if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return C!==null?null:o(c,m,""+x,y);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case kd:return x.key===C?l(c,m,x,y):null;case Cu:return x.key===C?u(c,m,x,y):null;case Cr:return x=Ps(x),f(c,m,x,y)}if(Lu(x)||_u(x))return C!==null?null:d(c,m,x,y,null);if(typeof x.then=="function")return f(c,m,Zd(x),y);if(x.$$typeof===vi)return f(c,m,Yd(c,x),y);Kd(c,x)}return null}function p(c,m,x,y,C){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return c=c.get(x)||null,o(m,c,""+y,C);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case kd:return c=c.get(y.key===null?x:y.key)||null,l(m,c,y,C);case Cu:return c=c.get(y.key===null?x:y.key)||null,u(m,c,y,C);case Cr:return y=Ps(y),p(c,m,x,y,C)}if(Lu(y)||_u(y))return c=c.get(x)||null,d(m,c,y,C,null);if(typeof y.then=="function")return p(c,m,x,Zd(y),C);if(y.$$typeof===vi)return p(c,m,x,Yd(m,y),C);Kd(m,y)}return null}function v(c,m,x,y){for(var C=null,A=null,E=m,D=m=0,w=null;E!==null&&D<x.length;D++){E.index>D?(w=E,E=null):w=E.sibling;var S=f(c,E,x[D],y);if(S===null){E===null&&(E=w);break}t&&E&&S.alternate===null&&e(c,E),m=r(S,m,D),A===null?C=S:A.sibling=S,A=S,E=w}if(D===x.length)return a(c,E),lt&&Wi(c,D),C;if(E===null){for(;D<x.length;D++)E=h(c,x[D],y),E!==null&&(m=r(E,m,D),A===null?C=E:A.sibling=E,A=E);return lt&&Wi(c,D),C}for(E=n(E);D<x.length;D++)w=p(E,c,D,x[D],y),w!==null&&(t&&(S=w.alternate,S!==null&&E.delete(S.key===null?D:S.key)),m=r(w,m,D),A===null?C=w:A.sibling=w,A=w);return t&&E.forEach(function(I){return e(c,I)}),lt&&Wi(c,D),C}function _(c,m,x,y){if(x==null)throw Error(Me(151));for(var C=null,A=null,E=m,D=m=0,w=null,S=x.next();E!==null&&!S.done;D++,S=x.next()){E.index>D?(w=E,E=null):w=E.sibling;var I=f(c,E,S.value,y);if(I===null){E===null&&(E=w);break}t&&E&&I.alternate===null&&e(c,E),m=r(I,m,D),A===null?C=I:A.sibling=I,A=I,E=w}if(S.done)return a(c,E),lt&&Wi(c,D),C;if(E===null){for(;!S.done;D++,S=x.next())S=h(c,S.value,y),S!==null&&(m=r(S,m,D),A===null?C=S:A.sibling=S,A=S);return lt&&Wi(c,D),C}for(E=n(E);!S.done;D++,S=x.next())S=p(E,c,D,S.value,y),S!==null&&(t&&(w=S.alternate,w!==null&&E.delete(w.key===null?D:w.key)),m=r(S,m,D),A===null?C=S:A.sibling=S,A=S);return t&&E.forEach(function(U){return e(c,U)}),lt&&Wi(c,D),C}function g(c,m,x,y){if(typeof x=="object"&&x!==null&&x.type===ko&&x.key===null&&x.props.ref===void 0&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case kd:e:{for(var C=x.key;m!==null;){if(m.key===C){if(C=x.type,C===ko){if(m.tag===7){a(c,m.sibling),y=i(m,x.props.children),Mr(y,x),y.return=c,c=y;break e}}else if(m.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===Cr&&Ps(C)===m.type){a(c,m.sibling),y=i(m,x.props),Mr(y,x),y.return=c,c=y;break e}a(c,m);break}else e(c,m);m=m.sibling}x.type===ko?(y=Fs(x.props.children,c.mode,y,x.key),Mr(y,x),y.return=c,c=y):(y=df(x.type,x.key,x.props,null,c.mode,y),Mr(y,x),y.return=c,c=y)}return s(c);case Cu:e:{for(C=x.key;m!==null;){if(m.key===C)if(m.tag===4&&m.stateNode.containerInfo===x.containerInfo&&m.stateNode.implementation===x.implementation){a(c,m.sibling),y=i(m,x.children||[]),y.return=c,c=y;break e}else{a(c,m);break}else e(c,m);m=m.sibling}y=pg(x,c.mode,y),y.return=c,c=y}return s(c);case Cr:return x=Ps(x),g(c,m,x,y)}if(Lu(x))return v(c,m,x,y);if(_u(x)){if(C=_u(x),typeof C!="function")throw Error(Me(150));return x=C.call(x),_(c,m,x,y)}if(typeof x.then=="function")return g(c,m,Zd(x),y);if(x.$$typeof===vi)return g(c,m,Yd(c,x),y);Kd(c,x)}return typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint"?(x=""+x,m!==null&&m.tag===6?(a(c,m.sibling),y=i(m,x),y.return=c,c=y):(a(c,m),y=hg(x,c.mode,y),y.return=c,c=y),s(c)):a(c,m)}return function(c,m,x,y){try{Ju=0;var C=g(c,m,x,y);return el=null,C}catch(E){if(E===bl||E===uh)throw E;var A=rn(29,E,null,c.mode);return A.lanes=y,A.return=c,A}}}var Ws=Y1(!0),Z1=Y1(!1),Lr=!1;function ox(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function t0(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Br(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Fr(t,e,a){var n=t.updateQueue;if(n===null)return null;if(n=n.shared,(wt&2)!==0){var i=n.pending;return i===null?e.next=e:(e.next=i.next,i.next=e),n.pending=e,e=Df(t),k1(t,null,a),e}return oh(t,n,e,a),Df(t)}function Uu(t,e,a){if(e=e.updateQueue,e!==null&&(e=e.shared,(a&4194048)!==0)){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,d1(t,a)}}function gg(t,e){var a=t.updateQueue,n=t.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var i=null,r=null;if(a=a.firstBaseUpdate,a!==null){do{var s={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};r===null?i=r=s:r=r.next=s,a=a.next}while(a!==null);r===null?i=r=e:r=r.next=e}else i=r=e;a={baseState:n.baseState,firstBaseUpdate:i,lastBaseUpdate:r,shared:n.shared,callbacks:n.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=e:t.next=e,a.lastBaseUpdate=e}var a0=!1;function Ou(){if(a0){var t=$o;if(t!==null)throw t}}function Bu(t,e,a,n){a0=!1;var i=t.updateQueue;Lr=!1;var r=i.firstBaseUpdate,s=i.lastBaseUpdate,o=i.shared.pending;if(o!==null){i.shared.pending=null;var l=o,u=l.next;l.next=null,s===null?r=u:s.next=u,s=l;var d=t.alternate;d!==null&&(d=d.updateQueue,o=d.lastBaseUpdate,o!==s&&(o===null?d.firstBaseUpdate=u:o.next=u,d.lastBaseUpdate=l))}if(r!==null){var h=i.baseState;s=0,d=u=l=null,o=r;do{var f=o.lane&-536870913,p=f!==o.lane;if(p?(pt&f)===f:(n&f)===f){f!==0&&f===Xs&&(a0=!0),d!==null&&(d=d.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var v=t,_=o;f=e;var g=a;switch(_.tag){case 1:if(v=_.payload,typeof v=="function"){h=v.call(g,h,f);break e}h=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=_.payload,f=typeof v=="function"?v.call(g,h,f):v,f==null)break e;h=Ft({},h,f);break e;case 2:Lr=!0}}f=o.callback,f!==null&&(t.flags|=64,p&&(t.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:o.tag,payload:o.payload,callback:o.callback,next:null},d===null?(u=d=p,l=h):d=d.next=p,s|=f;if(o=o.next,o===null){if(o=i.shared.pending,o===null)break;p=o,o=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(!0);d===null&&(l=h),i.baseState=l,i.firstBaseUpdate=u,i.lastBaseUpdate=d,r===null&&(i.shared.lanes=0),Kr|=s,t.lanes=s,t.memoizedState=h}}function K1(t,e){if(typeof t!="function")throw Error(Me(191,t));t.call(e)}function J1(t,e){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)K1(a[t],e)}var Yr=Ti(null),Bf=Ti(0);function Y_(t,e){t=tr,Gt(Bf,t),Gt(Yr,e),tr=t|e.baseLanes}function n0(){Gt(Bf,tr),Gt(Yr,Yr.current)}function lx(){tr=Bf.current,Ra(Yr),Ra(Bf)}var Na=Ti(null),Va=null;function kr(t){var e=t.alternate;Gt(Da,Da.current&1),Gt(Na,t),Va===null&&(e===null||Yr.current!==null||e.memoizedState!==null)&&(Va=t)}function i0(t){Gt(Da,Da.current),Gt(Na,t),Va===null&&(Va=t)}function Q1(t){t.tag===22?(Gt(Da,Da.current),Gt(Na,t),Va===null&&(Va=t)):zr()}function zr(){Gt(Da,Da.current),Gt(Na,Na.current)}function xn(t){Ra(Na),Va===t&&(Va=null),Ra(Da)}var Da=Ti(0);function Qu(t,e){Gt(Na,Na.current),Gt(Da,e)}function ux(t){Ra(Da),Ra(Na),Va===t&&(Va=null)}function Ff(t){for(var e=t;e!==null;){if(e.tag===13){var a=e.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||F0(a)||Ox(a)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var ji=0,it=null,Nt=null,ca=null,kf=!1,tl=!1,Ys=!1,zf=0,ju=0,al=null,CA=0;function ta(){throw Error(Me(321))}function cx(t,e){if(e===null)return!1;for(var a=0;a<e.length&&a<t.length;a++)if(!wn(t[a],e[a]))return!1;return!0}function dx(t,e,a,n,i,r){return ji=r,it=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,je.H=t===null||t.memoizedState===null?AS:ES,Ys=!1,r=a(n,i),Ys=!1,tl&&(r=$1(e,a,n,i)),j1(t),r}function j1(t){je.H=Hf;var e=Nt!==null&&Nt.next!==null;if(ji=0,ca=Nt=it=null,kf=!1,ju=0,al=null,e)throw Error(Me(300));t===null||fa||(t=t.dependencies,t!==null&&Uf(t)&&(fa=!0))}function $1(t,e,a,n){it=t;var i=0;do{if(tl&&(al=null),ju=0,tl=!1,25<=i)throw Error(Me(301));if(i+=1,ca=Nt=null,t.updateQueue!=null){var r=t.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}je.H=NA,r=e(a,n)}while(tl);return r}function LA(){var t=je.H,e=t.useState()[0];return e=typeof e.then=="function"?hc(e):e,t=t.useState()[0],(Nt!==null?Nt.memoizedState:null)!==t&&(it.flags|=1024),e}function fx(){var t=zf!==0;return zf=0,t}function hx(t,e,a){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~a}function px(t){if(kf){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}kf=!1}ji=0,ca=Nt=it=null,tl=!1,ju=zf=0,al=null}function Qa(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ca===null?it.memoizedState=ca=t:ca=ca.next=t,ca}function oa(){if(Nt===null){var t=it.alternate;t=t!==null?t.memoizedState:null}else t=Nt.next;var e=ca===null?it.memoizedState:ca.next;if(e!==null)ca=e,Nt=t;else{if(t===null)throw it.alternate===null?Error(Me(467)):Error(Me(310));Nt=t,t={memoizedState:Nt.memoizedState,baseState:Nt.baseState,baseQueue:Nt.baseQueue,queue:Nt.queue,next:null},ca===null?it.memoizedState=ca=t:ca=ca.next=t}return ca}function ch(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function hc(t){var e=ju;return ju+=1,al===null&&(al=[]),t=W1(al,t,e),e=it,(ca===null?e.memoizedState:ca.next)===null&&(e=e.alternate,je.H=e===null||e.memoizedState===null?AS:ES),t}function dh(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return hc(t);if(t.$$typeof===lL)return;if(t.$$typeof===vi)return Ia(t)}throw Error(Me(438,String(t)))}function mx(t){var e=null,a=it.updateQueue;if(a!==null&&(e=a.memoCache),e==null){var n=it.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(e={data:n.data.map(function(i){return i.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),a===null&&(a=ch(),it.updateQueue=a),a.memoCache=e,a=e.data[e.index],a===void 0)for(a=e.data[e.index]=Array(t),n=0;n<t;n++)a[n]=oL;return e.index++,a}function $i(t,e){return typeof e=="function"?e(t):e}function pf(t){var e=oa();return gx(e,Nt,t)}function gx(t,e,a){var n=t.queue;if(n===null)throw Error(Me(311));n.lastRenderedReducer=a;var i=t.baseQueue,r=n.pending;if(r!==null){if(i!==null){var s=i.next;i.next=r.next,r.next=s}e.baseQueue=i=r,n.pending=null}if(r=t.baseState,i===null)t.memoizedState=r;else{e=i.next;var o=s=null,l=null,u=e,d=!1;do{var h=u.lane&-536870913;if(h!==u.lane?(pt&h)===h:(ji&h)===h){var f=u.revertLane;if(f===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),h===Xs&&(d=!0);else if((ji&f)===f){u=u.next,f===Xs&&(d=!0);continue}else h={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(o=l=h,s=r):l=l.next=h,it.lanes|=f,Kr|=f;h=u.action,Ys&&a(r,h),r=u.hasEagerState?u.eagerState:a(r,h)}else f={lane:h,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(o=l=f,s=r):l=l.next=f,it.lanes|=h,Kr|=h;u=u.next}while(u!==null&&u!==e);if(l===null?s=r:l.next=o,!wn(r,t.memoizedState)&&(fa=!0,d&&(a=$o,a!==null)))throw a;t.memoizedState=r,t.baseState=s,t.baseQueue=l,n.lastRenderedState=r}return i===null&&(n.lanes=0),[t.memoizedState,n.dispatch]}function xg(t){var e=oa(),a=e.queue;if(a===null)throw Error(Me(311));a.lastRenderedReducer=t;var n=a.dispatch,i=a.pending,r=e.memoizedState;if(i!==null){a.pending=null;var s=i=i.next;do r=t(r,s.action),s=s.next;while(s!==i);wn(r,e.memoizedState)||(fa=!0),e.memoizedState=r,e.baseQueue===null&&(e.baseState=r),a.lastRenderedState=r}return[r,n]}function eS(t,e,a){var n=it,i=oa(),r=lt;if(r){if(a===void 0)throw Error(Me(407));a=a()}else a=e();var s=!wn((Nt||i).memoizedState,a);if(s&&(i.memoizedState=a,fa=!0),i=i.queue,xx(nS.bind(null,n,i,t),[t]),t=i.getSnapshot!==e||s||ca!==null&&(ca.memoizedState.tag&1)!==0,ul(t?9:8,{destroy:void 0},aS.bind(null,n,i,a,e),null),t){if(n.flags|=2048,Bt===null)throw Error(Me(349));r||(ji&127)!==0||tS(n,e,a)}return a}function tS(t,e,a){t.flags|=16384,t={getSnapshot:e,value:a},e=it.updateQueue,e===null?(e=ch(),it.updateQueue=e,e.stores=[t]):(a=e.stores,a===null?e.stores=[t]:a.push(t))}function aS(t,e,a,n){e.value=a,e.getSnapshot=n,iS(e)&&rS(t)}function nS(t,e,a){return a(function(){iS(e)&&rS(t)})}function iS(t){var e=t.getSnapshot;t=t.value;try{var a=e();return!wn(t,a)}catch{return!0}}function rS(t){var e=$s(t,2);e!==null&&sn(e,t,2)}function r0(t){var e=Qa();if(typeof t=="function"){var a=t;if(t=a(),Ys){Er(!0);try{a()}finally{Er(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:$i,lastRenderedState:t},e}function sS(t,e,a,n){return t.baseState=a,gx(t,Nt,typeof n=="function"?n:$i)}function AA(t,e,a,n,i){if(hh(t))throw Error(Me(485));if(t=e.action,t!==null){var r={payload:i,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(s){r.listeners.push(s)}};je.T!==null?a(!0):r.isTransition=!1,n(r),a=e.pending,a===null?(r.next=e.pending=r,oS(e,r)):(r.next=a.next,e.pending=a.next=r)}}function oS(t,e){var a=e.action,n=e.payload,i=t.state;if(e.isTransition){var r=je.T,s={};s.types=r!==null?r.types:null,je.T=s;try{var o=a(i,n),l=je.S;l!==null&&l(s,o),Z_(t,e,o)}catch(u){s0(t,e,u)}finally{r!==null&&s.types!==null&&(r.types=s.types),je.T=r}}else try{r=a(i,n),Z_(t,e,r)}catch(u){s0(t,e,u)}}function Z_(t,e,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){K_(t,e,n)},function(n){return s0(t,e,n)}):K_(t,e,a)}function K_(t,e,a){e.status="fulfilled",e.value=a,lS(e),t.state=a,e=t.pending,e!==null&&(a=e.next,a===e?t.pending=null:(a=a.next,e.next=a,oS(t,a)))}function s0(t,e,a){var n=t.pending;if(t.pending=null,n!==null){n=n.next;do e.status="rejected",e.reason=a,lS(e),e=e.next;while(e!==n)}t.action=null}function lS(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function uS(t,e){return e}function J_(t,e){if(lt){var a=Bt.formState;if(a!==null){e:{var n=it;if(lt){if(Vt){t:{for(var i=Vt,r=Fn;i.nodeType!==8;){if(!r){i=null;break t}if(i=kn(i.nextSibling),i===null){i=null;break t}}r=i.data,i=r==="F!"||r==="F"?i:null}if(i){Vt=kn(i.nextSibling),n=i.data==="F!";break e}}Wr(n)}n=!1}n&&(e=a[0])}}return a=Qa(),a.memoizedState=a.baseState=e,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:uS,lastRenderedState:e},a.queue=n,a=TS.bind(null,it,n),n.dispatch=a,n=r0(!1),r=bx.bind(null,it,!1,n.queue),n=Qa(),i={state:e,dispatch:null,action:t,pending:null},n.queue=i,a=AA.bind(null,it,i,r,a),i.dispatch=a,n.memoizedState=t,[e,a,!1]}function Q_(t){var e=oa();return cS(e,Nt,t)}function cS(t,e,a){if(e=gx(t,e,uS)[0],t=pf($i)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var n=hc(e)}catch(s){throw s===bl?uh:s}else n=e;e=oa();var i=e.queue,r=i.dispatch;return a!==e.memoizedState&&(it.flags|=2048,ul(9,{destroy:void 0},EA.bind(null,i,a),null)),[n,r,t]}function EA(t,e){t.action=e}function j_(t){var e=oa(),a=Nt;if(a!==null)return cS(e,a,t);oa(),e=e.memoizedState,a=oa();var n=a.queue.dispatch;return a.memoizedState=t,[e,n,!1]}function ul(t,e,a,n){return t={tag:t,create:a,deps:n,inst:e,next:null},e=it.updateQueue,e===null&&(e=ch(),it.updateQueue=e),a=e.lastEffect,a===null?e.lastEffect=t.next=t:(n=a.next,a.next=t,t.next=n,e.lastEffect=t),t}function dS(){return oa().memoizedState}function mf(t,e,a,n){var i=Qa();it.flags|=t,i.memoizedState=ul(1|e,{destroy:void 0},a,n===void 0?null:n)}function fh(t,e,a,n){var i=oa();n=n===void 0?null:n;var r=i.memoizedState.inst;Nt!==null&&n!==null&&cx(n,Nt.memoizedState.deps)?i.memoizedState=ul(e,r,a,n):(it.flags|=t,i.memoizedState=ul(1|e,r,a,n))}function $_(t,e){mf(8390656,8,t,e)}function xx(t,e){fh(2048,8,t,e)}function IA(t){it.flags|=4;var e=it.updateQueue;if(e===null)e=ch(),it.updateQueue=e,e.events=[t];else{var a=e.events;a===null?e.events=[t]:a.push(t)}}function fS(t){var e=oa().memoizedState;return IA({ref:e,nextImpl:t}),function(){if((wt&2)!==0)throw Error(Me(440));return e.impl.apply(void 0,arguments)}}function hS(t,e){return fh(4,2,t,e)}function pS(t,e){return fh(4,4,t,e)}function mS(t,e){if(typeof e=="function"){t=t();var a=e(t);return function(){typeof a=="function"?a():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function gS(t,e,a){a=a!=null?a.concat([t]):null,fh(4,4,mS.bind(null,e,t),a)}function vx(){}function xS(t,e){var a=oa();e=e===void 0?null:e;var n=a.memoizedState;return e!==null&&cx(e,n[1])?n[0]:(a.memoizedState=[t,e],t)}function vS(t,e){var a=oa();e=e===void 0?null:e;var n=a.memoizedState;if(e!==null&&cx(e,n[1]))return n[0];if(n=t(),Ys){Er(!0);try{t()}finally{Er(!1)}}return a.memoizedState=[n,e],n}function yx(t,e,a){return a===void 0||(ji&1073741824)!==0&&(pt&261930)===0?t.memoizedState=e:(t.memoizedState=a,t=cM(),it.lanes|=t,Kr|=t,a)}function yS(t,e,a,n){return wn(a,e)?a:Yr.current!==null?(t=yx(t,a,n),wn(t,e)||(fa=!0),t):(ji&106)===0||(ji&1073741824)!==0&&(pt&261930)===0?(fa=!0,t.memoizedState=a):(t=cM(),it.lanes|=t,Kr|=t,e)}function _S(t,e,a,n,i){var r=Tt.p;Tt.p=r!==0&&8>r?r:8;var s=je.T,o={};o.types=s!==null?s.types:null,je.T=o,bx(t,!1,e,a);try{var l=i(),u=je.S;if(u!==null&&u(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var d=TA(l,n);Fu(t,e,d,Mn(t))}else Fu(t,e,n,Mn(t))}catch(h){Fu(t,e,{then:function(){},status:"rejected",reason:h},Mn())}finally{Tt.p=r,s!==null&&o.types!==null&&(s.types=o.types),je.T=s}}function RA(){}function o0(t,e,a,n){if(t.tag!==5)throw Error(Me(476));var i=bS(t).queue;_S(t,i,e,Bs,a===null?RA:function(){return SS(t),a(n)})}function bS(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:Bs,baseState:Bs,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:$i,lastRenderedState:Bs},next:null};var a={};return e.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:$i,lastRenderedState:a},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function SS(t){var e=bS(t);e.next===null&&(e=t.alternate.memoizedState),Fu(t,e.next.queue,{},Mn())}function _x(){return Ia(gl)}function MS(){return oa().memoizedState}function wS(){return oa().memoizedState}function DA(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var a=Mn();t=Br(a);var n=Fr(e,t,a);n!==null&&(sn(n,e,a),Uu(n,e,a)),e={cache:ix()},t.payload=e;return}e=e.return}}function PA(t,e,a){var n=Mn();a={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},hh(t)?CS(e,a):(a=tx(t,e,a,n),a!==null&&(sn(a,t,n),LS(a,e,n)))}function TS(t,e,a){var n=Mn();Fu(t,e,a,n)}function Fu(t,e,a,n){var i={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(hh(t))CS(e,i);else{var r=t.alternate;if(t.lanes===0&&(r===null||r.lanes===0)&&(r=e.lastRenderedReducer,r!==null))try{var s=e.lastRenderedState,o=r(s,a);if(i.hasEagerState=!0,i.eagerState=o,wn(o,s))return oh(t,e,i,0),Bt===null&&sh(),!1}catch{}if(a=tx(t,e,i,n),a!==null)return sn(a,t,n),LS(a,e,n),!0}return!1}function bx(t,e,a,n){if(n={lane:2,revertLane:Dx(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},hh(t)){if(e)throw Error(Me(479))}else e=tx(t,a,n,2),e!==null&&sn(e,t,2)}function hh(t){var e=t.alternate;return t===it||e!==null&&e===it}function CS(t,e){tl=kf=!0;var a=t.pending;a===null?e.next=e:(e.next=a.next,a.next=e),t.pending=e}function LS(t,e,a){if((a&4194048)!==0){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,d1(t,a)}}var Hf={readContext:Ia,use:dh,useCallback:ta,useContext:ta,useEffect:ta,useImperativeHandle:ta,useLayoutEffect:ta,useInsertionEffect:ta,useMemo:ta,useReducer:ta,useRef:ta,useState:ta,useDebugValue:ta,useDeferredValue:ta,useTransition:ta,useSyncExternalStore:ta,useId:ta,useHostTransitionStatus:ta,useFormState:ta,useActionState:ta,useOptimistic:ta,useMemoCache:ta,useCacheRefresh:ta,useEffectEvent:ta},AS={readContext:Ia,use:dh,useCallback:function(t,e){return Qa().memoizedState=[t,e===void 0?null:e],t},useContext:Ia,useEffect:$_,useImperativeHandle:function(t,e,a){a=a!=null?a.concat([t]):null,mf(4194308,4,mS.bind(null,e,t),a)},useLayoutEffect:function(t,e){return mf(4194308,4,t,e)},useInsertionEffect:function(t,e){mf(4,2,t,e)},useMemo:function(t,e){var a=Qa();e=e===void 0?null:e;var n=t();if(Ys){Er(!0);try{t()}finally{Er(!1)}}return a.memoizedState=[n,e],n},useReducer:function(t,e,a){var n=Qa();if(a!==void 0){var i=a(e);if(Ys){Er(!0);try{a(e)}finally{Er(!1)}}}else i=e;return n.memoizedState=n.baseState=i,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:i},n.queue=t,t=t.dispatch=PA.bind(null,it,t),[n.memoizedState,t]},useRef:function(t){var e=Qa();return t={current:t},e.memoizedState=t},useState:function(t){t=r0(t);var e=t.queue,a=TS.bind(null,it,e);return e.dispatch=a,[t.memoizedState,a]},useDebugValue:vx,useDeferredValue:function(t,e){var a=Qa();return yx(a,t,e)},useTransition:function(){var t=r0(!1);return t=_S.bind(null,it,t.queue,!0,!1),Qa().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,a){var n=it,i=Qa();if(lt){if(a===void 0)throw Error(Me(407));a=a()}else{if(a=e(),Bt===null)throw Error(Me(349));(pt&127)!==0||tS(n,e,a)}i.memoizedState=a;var r={value:a,getSnapshot:e};return i.queue=r,$_(nS.bind(null,n,r,t),[t]),n.flags|=2048,ul(9,{destroy:void 0},aS.bind(null,n,r,a,e),null),a},useId:function(){var t=Qa(),e=Bt.identifierPrefix;if(lt){var a=bi,n=_i;a=(n&~(1<<32-Sn(n)-1)).toString(32)+a,e="_"+e+"R_"+a,a=zf++,0<a&&(e+="H"+a.toString(32)),e+="_"}else a=CA++,e="_"+e+"r_"+a.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:_x,useFormState:J_,useActionState:J_,useOptimistic:function(t){var e=Qa();e.memoizedState=e.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=a,e=bx.bind(null,it,!0,a),a.dispatch=e,[t,e]},useMemoCache:mx,useCacheRefresh:function(){return Qa().memoizedState=DA.bind(null,it)},useEffectEvent:function(t){var e=Qa(),a={impl:t};return e.memoizedState=a,function(){if((wt&2)!==0)throw Error(Me(440));return a.impl.apply(void 0,arguments)}}},ES={readContext:Ia,use:dh,useCallback:xS,useContext:Ia,useEffect:xx,useImperativeHandle:gS,useInsertionEffect:hS,useLayoutEffect:pS,useMemo:vS,useReducer:pf,useRef:dS,useState:function(){return pf($i)},useDebugValue:vx,useDeferredValue:function(t,e){var a=oa();return yS(a,Nt.memoizedState,t,e)},useTransition:function(){var t=pf($i)[0],e=oa().memoizedState;return[typeof t=="boolean"?t:hc(t),e]},useSyncExternalStore:eS,useId:MS,useHostTransitionStatus:_x,useFormState:Q_,useActionState:Q_,useOptimistic:function(t,e){var a=oa();return sS(a,Nt,t,e)},useMemoCache:mx,useCacheRefresh:wS,useEffectEvent:fS},NA={readContext:Ia,use:dh,useCallback:xS,useContext:Ia,useEffect:xx,useImperativeHandle:gS,useInsertionEffect:hS,useLayoutEffect:pS,useMemo:vS,useReducer:xg,useRef:dS,useState:function(){return xg($i)},useDebugValue:vx,useDeferredValue:function(t,e){var a=oa();return Nt===null?yx(a,t,e):yS(a,Nt.memoizedState,t,e)},useTransition:function(){var t=xg($i)[0],e=oa().memoizedState;return[typeof t=="boolean"?t:hc(t),e]},useSyncExternalStore:eS,useId:MS,useHostTransitionStatus:_x,useFormState:j_,useActionState:j_,useOptimistic:function(t,e){var a=oa();return Nt!==null?sS(a,Nt,t,e):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:mx,useCacheRefresh:wS,useEffectEvent:fS};function vg(t,e,a,n){e=t.memoizedState,a=a(n,e),a=a==null?e:Ft({},e,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var l0={enqueueSetState:function(t,e,a){t=t._reactInternals;var n=Mn(),i=Br(n);i.payload=e,a!=null&&(i.callback=a),e=Fr(t,i,n),e!==null&&(sn(e,t,n),Uu(e,t,n))},enqueueReplaceState:function(t,e,a){t=t._reactInternals;var n=Mn(),i=Br(n);i.tag=1,i.payload=e,a!=null&&(i.callback=a),e=Fr(t,i,n),e!==null&&(sn(e,t,n),Uu(e,t,n))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var a=Mn(),n=Br(a);n.tag=2,e!=null&&(n.callback=e),e=Fr(t,n,a),e!==null&&(sn(e,t,a),Uu(e,t,a))}};function eb(t,e,a,n,i,r,s){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(n,r,s):e.prototype&&e.prototype.isPureReactComponent?!Yu(a,n)||!Yu(i,r):!0}function tb(t,e,a,n){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(a,n),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(a,n),e.state!==t&&l0.enqueueReplaceState(e,e.state,null)}function Zs(t,e){var a=e;if("ref"in e){a={};for(var n in e)n!=="ref"&&(a[n]=e[n])}if(t=t.defaultProps){a===e&&(a=Ft({},a));for(var i in t)a[i]===void 0&&(a[i]=t[i])}return a}function IS(t){Rf(t)}function RS(t){console.error(t)}function DS(t){Rf(t)}function Vf(t,e){try{var a=t.onUncaughtError;a(e.value,{componentStack:e.stack})}catch(n){setTimeout(function(){throw n})}}function ab(t,e,a){try{var n=t.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function u0(t,e,a){return a=Br(a),a.tag=3,a.payload={element:null},a.callback=function(){Vf(t,e)},a}function PS(t){return t=Br(t),t.tag=3,t}function NS(t,e,a,n){var i=a.type.getDerivedStateFromError;if(typeof i=="function"){var r=n.value;t.payload=function(){return i(r)},t.callback=function(){ab(e,a,n)}}var s=a.stateNode;s!==null&&typeof s.componentDidCatch=="function"&&(t.callback=function(){ab(e,a,n),typeof i!="function"&&(Hr===null?Hr=new Set([this]):Hr.add(this));var o=n.stack;this.componentDidCatch(n.value,{componentStack:o!==null?o:""})})}function UA(t,e,a,n,i){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(e=a.alternate,e!==null&&Gs(e,a,i,!0),a=Na.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Va===null?Jf():a.alternate===null&&aa===0&&(aa=3),a.flags&=-257,a.flags|=65536,a.lanes=i,n===Of?a.flags|=16384:(e=a.updateQueue,e===null?a.updateQueue=new Set([n]):e.add(n),Tg(t,n,i)),!1;case 22:return a.flags|=65536,n===Of?a.flags|=16384:(e=a.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=e):(a=e.retryQueue,a===null?e.retryQueue=new Set([n]):a.add(n)),Tg(t,n,i)),!1}throw Error(Me(435,a.tag))}return Tg(t,n,i),Jf(),!1}if(lt)return e=Na.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=i,n!==Qg&&(t=Error(Me(422),{cause:n}),Ku(Bn(t,a)))):(n!==Qg&&(e=Error(Me(423),{cause:n}),Ku(Bn(e,a))),t=t.current.alternate,t.flags|=65536,i&=-i,t.lanes|=i,n=Bn(n,a),i=u0(t.stateNode,n,i),gg(t,i),aa!==4&&(aa=2)),!1;var r=Error(Me(520),{cause:n});if(r=Bn(r,a),Vu===null?Vu=[r]:Vu.push(r),aa!==4&&(aa=2),e===null)return!0;n=Bn(n,a),a=e;do{switch(a.tag){case 3:return a.flags|=65536,t=i&-i,a.lanes|=t,t=u0(a.stateNode,n,t),gg(a,t),!1;case 1:if(e=a.type,r=a.stateNode,(a.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&(Hr===null||!Hr.has(r))))return a.flags|=65536,i&=-i,a.lanes|=i,i=PS(i),NS(i,t,a,n),gg(a,i),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var Sx=Error(Me(461)),fa=!1;function pa(t,e,a,n){e.child=t===null?Z1(e,null,a,n):Ws(e,t.child,a,n)}function nb(t,e,a,n,i){a=a.render;var r=e.ref;if("ref"in n){var s={};for(var o in n)o!=="ref"&&(s[o]=n[o])}else s=n;return qs(e),n=dx(t,e,a,s,r,i),o=fx(),t!==null&&!fa?(hx(t,e,i),er(t,e,i)):(lt&&o&&lh(e),e.flags|=1,pa(t,e,n,i),e.child)}function ib(t,e,a,n,i){if(t===null){var r=a.type;return typeof r=="function"&&!ax(r)&&r.defaultProps===void 0&&a.compare===null?(e.tag=15,e.type=r,US(t,e,r,n,i)):(t=df(a.type,null,n,e,e.mode,i),t.ref=e.ref,t.return=e,e.child=t)}if(r=t.child,!wx(t,i)){var s=r.memoizedProps;if(a=a.compare,a=a!==null?a:Yu,a(s,n)&&t.ref===e.ref)return er(t,e,i)}return e.flags|=1,t=Zi(r,n),t.ref=e.ref,t.return=e,e.child=t}function US(t,e,a,n,i){if(t!==null){var r=t.memoizedProps;if(Yu(r,n)&&t.ref===e.ref)if(fa=!1,e.pendingProps=n=r,wx(t,i))(t.flags&131072)!==0&&(fa=!0);else return e.lanes=t.lanes,er(t,e,i)}return c0(t,e,a,n,i)}function OS(t,e,a,n){var i=n.children,r=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((e.flags&128)!==0){if(r=r!==null?r.baseLanes|a:a,t!==null){for(n=e.child=t.child,i=0;n!==null;)i=i|n.lanes|n.childLanes,n=n.sibling;n=i&~r}else n=0,e.child=null;return rb(t,e,r,a,n)}if((a&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&hf(e,r!==null?r.cachePool:null),r!==null?Y_(e,r):n0(),Q1(e);else return n=e.lanes=536870912,rb(t,e,r!==null?r.baseLanes|a:a,a,n)}else r!==null?(hf(e,r.cachePool),Y_(e,r),zr(),e.memoizedState=null):(t!==null&&hf(e,null),n0(),zr());return pa(t,e,i,a),e.child}function ku(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function rb(t,e,a,n,i){var r=rx();return r=r===null?null:{parent:da._currentValue,pool:r},e.memoizedState={baseLanes:a,cachePool:r},t!==null&&hf(e,null),n0(),Q1(e),t!==null&&Gs(t,e,n,!0),e.childLanes=i,null}function gf(t,e){return e=ph({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function sb(t,e,a){return Ws(e,t.child,null,a),t=gf(e,e.pendingProps),t.flags|=2,xn(e),e.memoizedState=null,t}function OA(t,e,a){var n=e.pendingProps,i=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(lt){if(n.mode==="hidden")return t=gf(e,n),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},ku(null,t);if(i0(e),(t=Vt)?(t=OM(t,Fn),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Xr!==null?{id:_i,overflow:bi}:null,retryLane:536870912,hydrationErrors:null},a=H1(t),a.return=e,e.child=a,wa=e,Vt=null)):t=null,t===null)throw Wr(e);return e.lanes=536870912,null}return gf(e,n)}var r=t.memoizedState;if(r!==null){var s=r.dehydrated;if(i0(e),i)if(e.flags&256)e.flags&=-257,e=sb(t,e,a);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(Me(558));else if(fa||Gs(t,e,a,!1),i=(a&t.childLanes)!==0,fa||i){if(Yr.current===null){if(n=Bt,n!==null&&(s=f1(n,a),s!==0&&s!==r.retryLane))throw r.retryLane=s,$s(t,s),sn(n,t,s),Sx;Jf()}e=sb(t,e,a)}else t=r.treeContext,Vt=kn(s.nextSibling),wa=e,lt=!0,Or=null,Fn=!1,t!==null&&G1(e,t),e=gf(e,n),e.flags|=134221824;return e}return t=Zi(t.child,{mode:n.mode,children:n.children}),t.ref=e.ref,e.child=t,t.return=e,t}function Uo(t,e){var a=e.ref;if(a===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(Me(284));(t===null||t.ref!==a)&&(e.flags|=4194816)}}function c0(t,e,a,n,i){return qs(e),a=dx(t,e,a,n,void 0,i),n=fx(),t!==null&&!fa?(hx(t,e,i),er(t,e,i)):(lt&&n&&lh(e),e.flags|=1,pa(t,e,a,i),e.child)}function ob(t,e,a,n,i,r){return qs(e),e.updateQueue=null,a=$1(e,n,a,i),j1(t),n=fx(),t!==null&&!fa?(hx(t,e,r),er(t,e,r)):(lt&&n&&lh(e),e.flags|=1,pa(t,e,a,r),e.child)}function lb(t,e,a,n,i){if(qs(e),e.stateNode===null){var r=Wo,s=a.contextType;typeof s=="object"&&s!==null&&(r=Ia(s)),r=new a(n,r),e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=l0,e.stateNode=r,r._reactInternals=e,r=e.stateNode,r.props=n,r.state=e.memoizedState,r.refs={},ox(e),s=a.contextType,r.context=typeof s=="object"&&s!==null?Ia(s):Wo,r.state=e.memoizedState,s=a.getDerivedStateFromProps,typeof s=="function"&&(vg(e,a,s,n),r.state=e.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(s=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),s!==r.state&&l0.enqueueReplaceState(r,r.state,null),Bu(e,n,r,i),Ou(),r.state=e.memoizedState),typeof r.componentDidMount=="function"&&(e.flags|=4194308),n=!0}else if(t===null){r=e.stateNode;var o=e.memoizedProps,l=Zs(a,o);r.props=l;var u=r.context,d=a.contextType;s=Wo,typeof d=="object"&&d!==null&&(s=Ia(d));var h=a.getDerivedStateFromProps;d=typeof h=="function"||typeof r.getSnapshotBeforeUpdate=="function",o=e.pendingProps!==o,d||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(o||u!==s)&&tb(e,r,n,s),Lr=!1;var f=e.memoizedState;r.state=f,Bu(e,n,r,i),Ou(),u=e.memoizedState,o||f!==u||Lr?(typeof h=="function"&&(vg(e,a,h,n),u=e.memoizedState),(l=Lr||eb(e,a,l,n,f,u,s))?(d||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(e.flags|=4194308)):(typeof r.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=n,e.memoizedState=u),r.props=n,r.state=u,r.context=s,n=l):(typeof r.componentDidMount=="function"&&(e.flags|=4194308),n=!1)}else{r=e.stateNode,t0(t,e),s=e.memoizedProps,d=Zs(a,s),r.props=d,h=e.pendingProps,f=r.context,u=a.contextType,l=Wo,typeof u=="object"&&u!==null&&(l=Ia(u)),o=a.getDerivedStateFromProps,(u=typeof o=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(s!==h||f!==l)&&tb(e,r,n,l),Lr=!1,f=e.memoizedState,r.state=f,Bu(e,n,r,i),Ou();var p=e.memoizedState;s!==h||f!==p||Lr||t!==null&&t.dependencies!==null&&Uf(t.dependencies)?(typeof o=="function"&&(vg(e,a,o,n),p=e.memoizedState),(d=Lr||eb(e,a,d,n,f,p,l)||t!==null&&t.dependencies!==null&&Uf(t.dependencies))?(u||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(n,p,l),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(n,p,l)),typeof r.componentDidUpdate=="function"&&(e.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof r.componentDidUpdate!="function"||s===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||s===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),e.memoizedProps=n,e.memoizedState=p),r.props=n,r.state=p,r.context=l,n=d):(typeof r.componentDidUpdate!="function"||s===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||s===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),n=!1)}return r=n,Uo(t,e),n=(e.flags&128)!==0,r||n?(r=e.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:r.render(),e.flags|=1,t!==null&&n?(e.child=Ws(e,t.child,null,i),e.child=Ws(e,null,a,i)):pa(t,e,a,i),e.memoizedState=r.state,t=e.child):t=er(t,e,i),t}function ub(t,e,a,n){return Vs(),e.flags|=256,pa(t,e,a,n),e.child}var d0={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function f0(t){return{baseLanes:t,cachePool:X1()}}function h0(t,e,a){return t=t!==null?t.childLanes&~a:0,e&&(t|=yn),t}function BS(t,e,a){var n=e.pendingProps,i=!1,r=(e.flags&128)!==0,s;if((s=r)||(s=t!==null&&t.memoizedState===null?!1:(Da.current&2)!==0),s&&(i=!0,e.flags&=-129),s=(e.flags&32)!==0,e.flags&=-33,t===null){if(lt){if(i?kr(e):zr(),(t=Vt)?(t=OM(t,Fn),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Xr!==null?{id:_i,overflow:bi}:null,retryLane:536870912,hydrationErrors:null},a=H1(t),a.return=e,e.child=a,wa=e,Vt=null)):t=null,t===null)throw Wr(e);return Ox(t)?e.lanes=32:e.lanes=536870912,null}return r=n.children,n=n.fallback,i?(zr(),i=e.mode,r=ph({mode:"hidden",children:r},i),n=Fs(n,i,a,null),r.return=e,n.return=e,r.sibling=n,e.child=r,n=e.child,n.memoizedState=f0(a),n.childLanes=h0(t,s,a),e.memoizedState=d0,ku(null,n)):(kr(e),Mx(e,r))}var o=t.memoizedState;if(o!==null){var l=o.dehydrated;if(l!==null)return BA(t,e,r,s,n,l,o,a)}return i?(zr(),i=n.fallback,r=e.mode,o=t.child,l=o.sibling,n=Zi(o,{mode:"hidden",children:n.children}),n.subtreeFlags=o.subtreeFlags&1206910976,l!==null?i=Zi(l,i):(i=Fs(i,r,a,null),i.flags|=2),i.return=e,n.return=e,n.sibling=i,e.child=n,ku(null,n),n=e.child,i=t.child.memoizedState,i===null?i=f0(a):(r=i.cachePool,r!==null?(o=da._currentValue,r=r.parent!==o?{parent:o,pool:o}:r):r=X1(),i={baseLanes:i.baseLanes|a,cachePool:r}),n.memoizedState=i,n.childLanes=h0(t,s,a),e.memoizedState=d0,ku(t.child,n)):(kr(e),a=t.child,t=a.sibling,a=Zi(a,{mode:"visible",children:n.children}),a.return=e,a.sibling=null,t!==null&&(s=e.deletions,s===null?(e.deletions=[t],e.flags|=16):s.push(t)),e.child=a,e.memoizedState=null,a)}function Mx(t,e){return e=ph({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function ph(t,e){return t=rn(22,t,null,e),t.lanes=0,t}function Jd(t,e,a){return Ws(e,t.child,null,a),t=Mx(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function BA(t,e,a,n,i,r,s,o){if(a)return e.flags&256?(kr(e),e.flags&=-257,Jd(t,e,o)):e.memoizedState!==null?(zr(),e.child=t.child,e.flags|=128,null):(zr(),r=i.fallback,s=e.mode,i=ph({mode:"visible",children:i.children},s),r=Fs(r,s,o,null),r.flags|=2,i.return=e,r.return=e,i.sibling=r,e.child=i,Ws(e,t.child,null,o),i=e.child,i.memoizedState=f0(o),i.childLanes=h0(t,n,o),e.memoizedState=d0,ku(null,i));if(kr(e),Ox(r)){if(n=r.nextSibling&&r.nextSibling.dataset,n)var l=n.dgst;return n=l,n!==""&&(i=Error(Me(419)),i.stack="",i.digest=n,Ku({value:i,source:null,stack:null})),Jd(t,e,o)}if(fa||Gs(t,e,o,!1),n=(o&t.childLanes)!==0,fa||n){if(Yr.current!==null)return Jd(t,e,o);if(n=Bt,n!==null&&(i=f1(n,o),i!==0&&i!==s.retryLane))throw s.retryLane=i,$s(t,i),sn(n,t,i),Sx;return F0(r)||Jf(),Jd(t,e,o)}return F0(r)?(e.flags|=192,e.child=t.child,null):(t=s.treeContext,Vt=kn(r.nextSibling),wa=e,lt=!0,Or=null,Fn=!1,t!==null&&G1(e,t),e=Mx(e,i.children),e.flags|=134221824,e)}function cb(t,e,a){t.lanes|=e;var n=t.alternate;n!==null&&(n.lanes|=e),ff(t.return,e,a)}function db(t){for(var e=null;t!==null;){var a=t.alternate;a!==null&&Ff(a)===null&&(e=t),t=t.sibling}return e}function Qd(t,e,a,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:i,treeForkCount:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=n,s.tail=a,s.tailMode=i,s.treeForkCount=r)}function yg(t){var e=t.child;for(t.child=null;e!==null;){var a=e.sibling;e.sibling=t.child,t.child=e,e=a}}function p0(t,e,a){var n=e.pendingProps,i=n.revealOrder,r=n.tail;n=n.children;var s=Da.current;if(e.flags&128)return Qu(e,s),null;var o=(s&2)!==0;if(o?(s=s&1|2,e.flags|=128):s&=1,Qu(e,s),i==="backwards"&&t!==null?(yg(t),pa(t,e,n,a),yg(t)):pa(t,e,n,a),n=lt?Zu:0,!o&&t!==null&&(t.flags&128)!==0)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&cb(t,a,e);else if(t.tag===19)cb(t,a,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(i){case"backwards":a=db(e.child),a===null?(i=e.child,e.child=null):(i=a.sibling,a.sibling=null,yg(e)),Qd(e,!0,i,null,r,n);break;case"unstable_legacy-backwards":for(a=null,i=e.child,e.child=null;i!==null;){if(t=i.alternate,t!==null&&Ff(t)===null){e.child=i;break}t=i.sibling,i.sibling=a,a=i,i=t}Qd(e,!0,a,null,r,n);break;case"together":Qd(e,!1,null,null,void 0,n);break;case"independent":e.memoizedState=null;break;default:a=db(e.child),a===null?(i=e.child,e.child=null):(i=a.sibling,a.sibling=null),Qd(e,!1,i,a,r,n)}return e.child}function fb(t,e,a){var n=e.pendingProps;return Rr(e,e.type,n.value),pa(t,e,n.children,a),e.child}function er(t,e,a){if(t!==null&&(e.dependencies=t.dependencies),Kr|=e.lanes,(a&e.childLanes)===0)if(t!==null){if(Gs(t,e,a,!1),(a&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(Me(153));if(e.child!==null){for(t=e.child,a=Zi(t,t.pendingProps),e.child=a,a.return=e;t.sibling!==null;)t=t.sibling,a=a.sibling=Zi(t,t.pendingProps),a.return=e;a.sibling=null}return e.child}function wx(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&Uf(t)))}function FA(t,e,a){switch(e.tag){case 3:Lf(e,e.stateNode.containerInfo),Rr(e,da,t.memoizedState.cache),Vs();break;case 27:case 5:Hg(e);break;case 4:Lf(e,e.stateNode.containerInfo);break;case 10:Rr(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,i0(e),null;break;case 13:var n=e.memoizedState;if(n!==null){if(n.dehydrated!==null)return kr(e),e.flags|=128,null;n=Gs(t,e,a,!1);var i=e.child.childLanes;return n||(a&i)!==0?BS(t,e,a):(kr(e),t=er(t,e,a),t!==null?t.sibling:null)}kr(e);break;case 19:if(e.flags&128)return p0(t,e,a);if(i=(t.flags&128)!==0,n=(a&e.childLanes)!==0,n||(Gs(t,e,a,!1),n=(a&e.childLanes)!==0),i){if(n)return p0(t,e,a);e.flags|=128}if(i=e.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Qu(e,Da.current),n)break;return null;case 22:return e.lanes=0,OS(t,e,a,e.pendingProps);case 24:Rr(e,da,t.memoizedState.cache)}return er(t,e,a)}function FS(t,e,a){if(t!==null)if(t.memoizedProps!==e.pendingProps)fa=!0;else{if(!wx(t,a)&&(e.flags&128)===0)return fa=!1,FA(t,e,a);fa=(t.flags&131072)!==0}else fa=!1,lt&&(e.flags&1048576)!==0&&V1(e,Zu,e.index);switch(e.lanes=0,e.tag){case 16:e:{var n=e.pendingProps;if(t=Ps(e.elementType),e.type=t,typeof t=="function")ax(t)?(n=Zs(t,n),e.tag=1,e=lb(null,e,t,n,a)):(e.tag=0,e=c0(null,e,t,n,a));else{if(t!=null){var i=t.$$typeof;if(i===G0){e.tag=11,e=nb(null,e,t,n,a);break e}else if(i===q0){e.tag=14,e=ib(null,e,t,n,a);break e}else if(i===vi){e.tag=10,e.type=t,e=fb(null,e,a);break e}}throw e=kg(t)||t,Error(Me(306,e,""))}}return e;case 0:return c0(t,e,e.type,e.pendingProps,a);case 1:return n=e.type,i=Zs(n,e.pendingProps),lb(t,e,n,i,a);case 3:e:{if(Lf(e,e.stateNode.containerInfo),t===null)throw Error(Me(387));n=e.pendingProps;var r=e.memoizedState;i=r.element,t0(t,e),Bu(e,n,null,a);var s=e.memoizedState;if(n=s.cache,Rr(e,da,n),n!==r.cache&&$g(e,[da],a,!0),Ou(),n=s.element,r.isDehydrated)if(r={element:n,isDehydrated:!1,cache:s.cache},e.updateQueue.baseState=r,e.memoizedState=r,e.flags&256){e=ub(t,e,n,a);break e}else if(n!==i){i=Bn(Error(Me(424)),e),Ku(i),e=ub(t,e,n,a);break e}else for(t=e.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Vt=kn(t.firstChild),wa=e,lt=!0,Or=null,Fn=!0,a=Z1(e,null,n,a),e.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Vs(),n===i){e=er(t,e,a);break e}pa(t,e,n,a)}e=e.child}return e;case 26:return Uo(t,e),t===null?(a=kb(e.type,null,e.pendingProps,null))?e.memoizedState=a:lt||(e.stateNode=LM(e.type,e.pendingProps,Ur.current,e)):e.memoizedState=kb(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return Hg(e),t===null&&lt&&(n=e.stateNode=BM(e.type,e.pendingProps,Ur.current),wa=e,Fn=!0,i=Vt,Qr(e.type)?(k0=i,Vt=kn(n.firstChild)):Vt=i),pa(t,e,e.pendingProps.children,a),Uo(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&lt&&((i=n=Vt)&&(n=IE(n,e.type,e.pendingProps,Fn),n!==null?(e.stateNode=n,wa=e,Vt=kn(n.firstChild),Fn=!1,i=!0):i=!1),i||Wr(e)),Hg(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,n=r.children,U0(i,r)?n=null:s!==null&&U0(i,s)&&(e.flags|=32),e.memoizedState!==null&&(i=dx(t,e,LA,null,null,a),gl._currentValue=i),Uo(t,e),pa(t,e,n,a),e.child;case 6:return t===null&&lt&&((t=a=Vt)&&(a=RE(a,e.pendingProps,Fn),a!==null?(e.stateNode=a,wa=e,Vt=null,t=!0):t=!1),t||Wr(e)),null;case 13:return BS(t,e,a);case 4:return Lf(e,e.stateNode.containerInfo),n=e.pendingProps,t===null?e.child=Ws(e,null,n,a):pa(t,e,n,a),e.child;case 11:return nb(t,e,e.type,e.pendingProps,a);case 7:return n=e.pendingProps,Uo(t,e),pa(t,e,n,a),e.child;case 8:return pa(t,e,e.pendingProps.children,a),e.child;case 12:return pa(t,e,e.pendingProps.children,a),e.child;case 10:return fb(t,e,a);case 9:return i=e.type._context,n=e.pendingProps.children,qs(e),i=Ia(i),n=n(i),e.flags|=1,pa(t,e,n,a),e.child;case 14:return ib(t,e,e.type,e.pendingProps,a);case 15:return US(t,e,e.type,e.pendingProps,a);case 19:return p0(t,e,a);case 31:return OA(t,e,a);case 22:return OS(t,e,a,e.pendingProps);case 24:return qs(e),n=Ia(da),t===null?(i=rx(),i===null&&(i=Bt,r=ix(),i.pooledCache=r,r.refCount++,r!==null&&(i.pooledCacheLanes|=a),i=r),e.memoizedState={parent:n,cache:i},ox(e),Rr(e,da,i)):((t.lanes&a)!==0&&(t0(t,e),Bu(e,null,null,a),Ou()),i=t.memoizedState,r=e.memoizedState,i.parent!==n?(i={parent:n,cache:n},e.memoizedState=i,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=i),Rr(e,da,n)):(n=r.cache,Rr(e,da,n),n!==i.cache&&$g(e,[da],a,!0))),pa(t,e,e.pendingProps.children,a),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),n=e.pendingProps,n.name!=null&&n.name!=="auto"?e.flags|=t===null?18882560:18874368:lt&&lh(e),t!==null&&t.memoizedProps.name!==n.name?e.flags|=4194816:Uo(t,e),pa(t,e,n.children,a),e.child;case 29:throw e.pendingProps}throw Error(Me(156,e.tag))}function Xi(t){t.flags|=4}function _g(t,e,a,n,i){var r;if((r=(t.mode&32)!==0)&&(r=a===null?Vb(e,n):Vb(e,n)&&(n.src!==a.src||n.srcSet!==a.srcSet)),r){if(t.flags|=16777216,(i&335544128)===i)if(t.stateNode.complete)t.flags|=8192;else if(hM())t.flags|=8192;else throw zs=Of,sx}else t.flags&=-16777217}function hb(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!HM(e))if(hM())t.flags|=8192;else throw zs=Of,sx}function jd(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?u1():536870912,t.lanes|=e,cl|=e)}function Su(t,e){if(!lt)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:n.sibling=null;break;default:for(e=t.tail,a=null;e!==null;)e.alternate!==null&&(a=e),e=e.sibling;a===null?t.tail=null:a.sibling=null}}function Ht(t){var e=t.alternate!==null&&t.alternate.child===t.child,a=0,n=0;if(e)for(var i=t.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags&1206910976,n|=i.flags&1206910976,i.return=t,i=i.sibling;else for(i=t.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags,n|=i.flags,i.return=t,i=i.sibling;return t.subtreeFlags|=n,t.childLanes=a,e}function kA(t,e,a){var n=e.pendingProps;switch(nx(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ht(e),null;case 1:return Ht(e),null;case 3:return a=e.stateNode,n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),Ki(da),sl(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Po(e)?Xi(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,mg())),Ht(e),null;case 26:var i=e.type,r=e.memoizedState;return t===null?(Xi(e),r!==null?(Ht(e),hb(e,r)):(Ht(e),_g(e,i,null,n,a))):r?r!==t.memoizedState?(Xi(e),Ht(e),hb(e,r)):(Ht(e),e.flags&=-16777217):(t=t.memoizedProps,t!==n&&Xi(e),Ht(e),_g(e,i,t,n,a)),null;case 27:if(Af(e),a=Ur.current,i=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&Xi(e);else{if(!n){if(e.stateNode===null)throw Error(Me(166));return Ht(e),e.subtreeFlags&=-33554433,null}t=Si.current,Po(e)?z_(e,t):(t=BM(i,n,a),e.stateNode=t,Xi(e))}return Ht(e),e.subtreeFlags&=-33554433,null;case 5:if(Af(e),i=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&Xi(e);else{if(!n){if(e.stateNode===null)throw Error(Me(166));return Ht(e),e.subtreeFlags&=-33554433,null}if(r=Si.current,Po(e))z_(e,r);else{var s=tc(Ur.current);switch(r){case 1:r=s.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:r=s.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":r=s.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":r=s.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":r=s.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof n.is=="string"?s.createElement("select",{is:n.is}):s.createElement("select"),n.multiple?r.multiple=!0:n.size&&(r.size=n.size);break;default:r=typeof n.is=="string"?s.createElement(i,{is:n.is}):s.createElement(i)}}r[Ea]=e,r[ln]=n;e:for(s=e.child;s!==null;){if(s.tag===5||s.tag===6)r.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===e)break e;for(;s.sibling===null;){if(s.return===null||s.return===e)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}e.stateNode=r;e:switch(Pa(r,i,n),i){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&Xi(e)}}return Ht(e),e.subtreeFlags&=-33554433,_g(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,a),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==n&&Xi(e);else{if(typeof n!="string"&&e.stateNode===null)throw Error(Me(166));if(t=Ur.current,Po(e)){if(t=e.stateNode,a=e.memoizedProps,n=null,i=wa,i!==null)switch(i.tag){case 27:case 5:n=i.memoizedProps}t[Ea]=e,t=!!(t.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||TM(t.nodeValue,a)),t||Wr(e,!0)}else t=tc(t).createTextNode(n),t[Ea]=e,e.stateNode=t}return Ht(e),null;case 31:if(a=e.memoizedState,t===null||t.memoizedState!==null){if(n=Po(e),a!==null){if(t===null){if(!n)throw Error(Me(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Me(557));t[Ea]=e}else Vs(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Ht(e),t=!1}else a=mg(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return e.flags&256?(xn(e),e):(xn(e),null);if((e.flags&128)!==0)throw Error(Me(558))}return Ht(e),null;case 13:if(n=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(i=Po(e),n!==null&&n.dehydrated!==null){if(t===null){if(!i)throw Error(Me(318));if(i=e.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(Me(317));i[Ea]=e}else Vs(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Ht(e),i=!1}else i=mg(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),i=!0;if(!i)return e.flags&256?(xn(e),e):(xn(e),null)}return xn(e),(e.flags&128)!==0?(e.lanes=a,e):(a=n!==null,t=t!==null&&t.memoizedState!==null,a&&(n=e.child,i=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(i=n.alternate.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==i&&(n.flags|=2048)),a!==t&&a&&(e.child.flags|=8192),jd(e,e.updateQueue),Ht(e),null);case 4:return sl(),t===null&&Px(e.stateNode.containerInfo),e.flags|=67108864,Ht(e),null;case 10:return Ki(e.type),Ht(e),null;case 19:if(ux(e),n=e.memoizedState,n===null)return Ht(e),null;if(i=(e.flags&128)!==0,r=n.rendering,r===null)if(i)Su(n,!1);else{if(aa!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(r=Ff(t),r!==null){for(e.flags|=128,Su(n,!1),t=r.updateQueue,e.updateQueue=t,jd(e,t),e.subtreeFlags=0,t=a,a=e.child;a!==null;)z1(a,t),a=a.sibling;return Qu(e,Da.current&1|2),lt&&Wi(e,n.treeForkCount),e.child}t=t.sibling}n.tail!==null&&_n()>Zf&&(e.flags|=128,i=!0,Su(n,!1),e.lanes=4194304)}else{if(!i)if(t=Ff(r),t!==null){if(e.flags|=128,i=!0,t=t.updateQueue,e.updateQueue=t,jd(e,t),Su(n,!0),n.tail===null&&n.tailMode!=="collapsed"&&n.tailMode!=="visible"&&!r.alternate&&!lt)return Ht(e),null}else 2*_n()-n.renderingStartTime>Zf&&a!==536870912&&(e.flags|=128,i=!0,Su(n,!1),e.lanes=4194304);n.isBackwards?(r.sibling=e.child,e.child=r):(t=n.last,t!==null?t.sibling=r:e.child=r,n.last=r)}if(n.tail!==null){t=n.tail;e:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return n.rendering=t,n.tail=t.sibling,n.renderingStartTime=_n(),t.sibling=null,r=Da.current,r=i?r&1|2:r&1,n.tailMode==="visible"||n.tailMode==="collapsed"||!a||lt?Qu(e,r):(a=r,Gt(Na,e),Gt(Da,a),Va===null&&(Va=e)),lt&&Wi(e,n.treeForkCount),t}return Ht(e),null;case 22:case 23:return xn(e),lx(),n=e.memoizedState!==null,t!==null?t.memoizedState!==null!==n&&(e.flags|=8192):n&&(e.flags|=8192),n?(a&536870912)!==0&&(e.flags&128)===0&&(Ht(e),e.subtreeFlags&6&&(e.flags|=8192)):Ht(e),a=e.updateQueue,a!==null&&jd(e,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),n=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),n!==a&&(e.flags|=2048),t!==null&&Ra(ks),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),Ki(da),Ht(e),null;case 25:return null;case 30:return e.flags|=33554432,Ht(e),null}throw Error(Me(156,e.tag))}function zA(t,e){switch(nx(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Ki(da),sl(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return Af(e),null;case 31:if(e.memoizedState!==null){if(xn(e),e.alternate===null)throw Error(Me(340));Vs()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(xn(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(Me(340));Vs()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return ux(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return sl(),null;case 10:return Ki(e.type),null;case 22:case 23:return xn(e),lx(),t!==null&&Ra(ks),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return Ki(da),null;case 25:return null;default:return null}}function kS(t,e){switch(nx(e),e.tag){case 3:Ki(da),sl();break;case 26:case 27:case 5:Af(e);break;case 4:sl();break;case 31:e.memoizedState!==null&&xn(e);break;case 13:xn(e);break;case 19:ux(e);break;case 10:Ki(e.type);break;case 22:case 23:xn(e),lx(),t!==null&&Ra(ks);break;case 24:Ki(da)}}function pc(t,e){try{var a=e.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var i=n.next;a=i;do{if((a.tag&t)===t){n=void 0;var r=a.create,s=a.inst;n=r(),s.destroy=n}a=a.next}while(a!==i)}}catch(o){It(e,e.return,o)}}function Zr(t,e,a){try{var n=e.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var r=i.next;n=r;do{if((n.tag&t)===t){var s=n.inst,o=s.destroy;if(o!==void 0){s.destroy=void 0,i=e;var l=a,u=o;try{u()}catch(d){It(i,l,d)}}}n=n.next}while(n!==r)}}catch(d){It(e,e.return,d)}}function zS(t){var e=t.updateQueue;if(e!==null){var a=t.stateNode;try{J1(e,a)}catch(n){It(t,t.return,n)}}}function HS(t,e,a){a.props=Zs(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(n){It(t,e,n)}}function gi(t,e){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var n=t.stateNode;break;case 30:var i=t.stateNode,r=Qi(t.memoizedProps,i);(i.ref===null||i.ref.name!==r)&&(i.ref=RM(r)),n=i.ref;break;case 7:if(t.stateNode===null){var s=new Tn(t);on(t.child,!1,AE,s,void 0,void 0),t.stateNode=s}n=t.stateNode;break;default:n=t.stateNode}typeof a=="function"?t.refCleanup=a(n):a.current=n}}catch(o){It(t,e,o)}}function Aa(t,e){var a=t.ref,n=t.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(i){It(t,e,i)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(i){It(t,e,i)}else a.current=null}function Gf(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var a=0;a<e.length;a++)UM(t.stateNode,e[a])}function pb(t){for(var e=t.return;e!==null&&(Cx(e)&&UM(t.stateNode,e.stateNode),!Tx(e));)e=e.return}function zu(t){for(var e=t.return;e!==null&&(Cx(e)&&EE(t.stateNode,e.stateNode),!Tx(e));)e=e.return}function Tx(t){return t.tag===5||t.tag===3||t.tag===27}function Cx(t){return t&&t.tag===7&&t.stateNode!==null}function m0(t){var e=t.type,a=t.memoizedProps,n=t.stateNode;try{e:switch(e){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(i){It(t,t.return,i)}}function bg(t,e,a){try{var n=t.stateNode;cE(n,t.type,a,e),n[ln]=e}catch(i){It(t,t.return,i)}}function VS(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Qr(t.type)||t.tag===4}function Sg(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||VS(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Qr(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function g0(t,e,a,n){var i=t.tag;if(i===5||i===6)i=t.stateNode,e?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(i,e):(e=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,e.appendChild(i),a=a._reactRootContainer,a!=null||e.onclick!==null||(e.onclick=yi)),Gf(t,n),bt=!0;else if(i!==4&&(i===27&&(Gf(t,n),n=null,Qr(t.type)&&(a=t.stateNode,e=null)),t=t.child,t!==null))for(g0(t,e,a,n),t=t.sibling;t!==null;)g0(t,e,a,n),t=t.sibling}function qf(t,e,a,n){var i=t.tag;if(i===5||i===6)i=t.stateNode,e?a.insertBefore(i,e):a.appendChild(i),Gf(t,n),bt=!0;else if(i!==4&&(i===27&&(Gf(t,n),n=null,Qr(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(qf(t,e,a,n),t=t.sibling;t!==null;)qf(t,e,a,n),t=t.sibling}function GS(t){var e=t.stateNode,a=t.memoizedProps;try{for(var n=t.type,i=e.attributes;i.length;)e.removeAttributeNode(i[0]);Pa(e,n,a),e[Ea]=t,e[ln]=a}catch(r){It(t,t.return,r)}}var Xf=!1,vn=null;function mb(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Xf=!0)}var xi=null;function gb(){var t=xi;return xi=null,t}var nn=0;function Sl(t,e,a,n,i){return nn=0,qS(t.child,e,a,n,i)}function qS(t,e,a,n,i){for(var r=!1;t!==null;){if(t.tag===5){var s=t.stateNode;if(n!==null){var o=O0(s);n.push(o),o.view&&(r=!0)}else r||O0(s).view&&(r=!0);Xf=!0,AM(s,nn===0?e:e+"_"+nn,a),nn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&i||qS(t.child,e,a,n,i)&&(r=!0));t=t.sibling}return r}function wi(t,e){for(;t!==null;)t.tag===5?EM(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||wi(t.child,e)),t=t.sibling}function xf(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(xf(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(Me(544));var a=e.name;e=nr(e.default,e.share),e!=="none"&&(Sl(t,a,e,null,!1)||wi(t.child,!1))}t=t.sibling}}function x0(t,e){if(t.tag===30){var a=t.stateNode,n=t.memoizedProps,i=Qi(n,a),r=nr(n.default,a.paired?n.share:n.enter);r!=="none"?Sl(t,i,r,null,!1)?(xf(t),a.paired||e||dl(t,n.onEnter)):wi(t.child,!1):xf(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)x0(t,e),t=t.sibling;else xf(t)}function v0(t){if(vn!==null&&vn.size!==0){var e=vn;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,n=a.name;if(n!=null&&n!=="auto"){var i=e.get(n);if(i!==void 0){var r=nr(a.default,a.share);if(r!=="none"&&(Sl(t,n,r,null,!1)?(r=t.stateNode,i.paired=r,r.paired=i,dl(t,a.onShare)):wi(t.child,!1)),e.delete(n),e.size===0)break}}}v0(t)}t=t.sibling}}}function y0(t){if(t.tag===30){var e=t.memoizedProps,a=Qi(e,t.stateNode),n=vn!==null?vn.get(a):void 0,i=nr(e.default,n!==void 0?e.share:e.exit);i!=="none"&&(Sl(t,a,i,null,!1)?n!==void 0?(i=t.stateNode,n.paired=i,i.paired=n,vn.delete(a),dl(t,e.onShare)):dl(t,e.onExit):wi(t.child,!1)),vn!==null&&v0(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)y0(t),t=t.sibling;else vn!==null&&v0(t)}function XS(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,a=Qi(e,t.stateNode);e=nr(e.default,e.update),t.flags&=-5,e!=="none"&&Sl(t,a,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&XS(t);t=t.sibling}}function _0(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,wi(t.child,!1))}_0(t)}t=t.sibling}}function vf(t){if(t.tag===30)t.stateNode.paired=null,wi(t.child,!1),_0(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)vf(t),t=t.sibling;else _0(t)}function WS(t){for(t=t.child;t!==null;)t.tag===30?wi(t.child,!1):(t.subtreeFlags&33554432)!==0&&WS(t),t=t.sibling}function Lx(t,e,a,n,i,r,s){for(var o=!1;e!==null;){if(e.tag===5){var l=e.stateNode;if(r!==null&&nn<r.length){var u=r[nn],d=O0(l);(u.view||d.view)&&(o=!0);var h;if(h=(t.flags&4)===0)if(d.clip)h=!0;else{h=u.rect;var f=d.rect;h=h.y!==f.y||h.x!==f.x||h.height!==f.height||h.width!==f.width}h&&(t.flags|=4),d.abs?d=!u.abs:(u=u.rect,d=d.rect,d=u.height!==d.height||u.width!==d.width),d&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&AM(l,nn===0?a:a+"_"+nn,i),o&&(t.flags&4)!==0||(xi===null&&(xi=[]),xi.push(l,nn===0?n:n+"_"+nn,e.memoizedProps)),nn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&s?t.flags|=e.flags&32:Lx(t,e.child,a,n,i,r,s)&&(o=!0));e=e.sibling}return o}function YS(t,e){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,n=t.stateNode,i=Qi(a,n),r=nr(a.default,a.update);if(e){n=n.clones;var s=n===null?null:n.map(gE)}else s=t.memoizedState,t.memoizedState=null;n=t;var o=t.child;nn=0,i=Lx(n,o,i,i,r,s,!1),(t.flags&4)!==0&&i&&(e||dl(t,a.onUpdate))}else(t.subtreeFlags&33554432)!==0&&YS(t,e);t=t.sibling}}var ba=!1,Ct=!1,hi=!1,Mg=!1,xb=typeof WeakSet=="function"?WeakSet:Set,Sa=null,pi=!1,Iu=!1,Wf=!1,b0=!1;function HA(t,e,a){if(t=t.containerInfo,P0=xl,t=D1(t),$0(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,l=-1,u=-1,d=0,h=0,f=t,p=null;t:for(;;){for(var v;f!==n||r!==0&&f.nodeType!==3||(l=o+r),f!==s||i!==0&&f.nodeType!==3||(u=o+i),f.nodeType===3&&(o+=f.nodeValue.length),(v=f.firstChild)!==null;)p=f,f=v;for(;;){if(f===t)break t;if(p===n&&++d===r&&(l=o),p===s&&++h===i&&(u=o),(v=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=v}n=l===-1||u===-1?null:{start:l,end:u}}else n=null}n=n||{start:0,end:0}}else n=null;for(N0={focusedElem:t,selectionRange:n},xl=!1,a=(a&335544064)===a,Sa=e,e=a?9270:1024;Sa!==null;){if(t=Sa,a&&(n=t.deletions,n!==null))for(r=0;r<n.length;r++)a&&y0(n[r]);if(t.alternate===null&&(t.flags&2)!==0)a&&mb(t),$d(a);else{if(t.tag===22){if(n=t.alternate,t.memoizedState!==null){n!==null&&n.memoizedState===null&&a&&y0(n),$d(a);continue}else if(n!==null&&n.memoizedState!==null){a&&mb(t),$d(a);continue}}n=t.child,(t.subtreeFlags&e)!==0&&n!==null?(n.return=t,Sa=n):(a&&XS(t),$d(a))}}vn=null}function $d(t){for(;Sa!==null;){var e=Sa,a=t,n=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((i&1024)!==0&&n!==null){a=void 0,i=n.memoizedProps,n=n.memoizedState;var r=e.stateNode;try{var s=Zs(e.type,i);a=r.getSnapshotBeforeUpdate(s,n),r.__reactInternalSnapshotBeforeUpdate=a}catch(o){It(e,e.return,o)}}break;case 3:if((i&1024)!==0){if(n=e.stateNode.containerInfo,a=n.nodeType,a===9)B0(n);else if(a===1)switch(n.nodeName){case"HEAD":case"HTML":case"BODY":B0(n);break;default:n.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&n!==null&&(a=Qi(n.memoizedProps,n.stateNode),i=e.memoizedProps,i=nr(i.default,i.update),i!=="none"&&Sl(n,a,i,n.memoizedState=[],!0));break;default:if((i&1024)!==0)throw Error(Me(163))}if(n=e.sibling,n!==null){n.return=e.return,Sa=n;break}Sa=e.return}}function ZS(t,e,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:mi(t,a),n&4&&pc(5,a);break;case 1:if(mi(t,a),n&4)if(t=a.stateNode,e===null)try{t.componentDidMount()}catch(s){It(a,a.return,s)}else{var i=Zs(a.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(i,e,t.__reactInternalSnapshotBeforeUpdate)}catch(s){It(a,a.return,s)}}n&64&&zS(a),n&512&&gi(a,a.return);break;case 3:if(mi(t,a),n&64&&(t=a.updateQueue,t!==null)){if(e=null,a.child!==null)switch(a.child.tag){case 27:case 5:e=a.child.stateNode;break;case 1:e=a.child.stateNode}try{J1(t,e)}catch(s){It(a,a.return,s)}}break;case 27:e===null&&n&4&&GS(a);case 26:case 5:mi(t,a),e===null&&n&4&&m0(a),n&512&&gi(a,a.return);break;case 12:mi(t,a);break;case 31:mi(t,a),n&4&&jS(t,a);break;case 13:mi(t,a),n&4&&$S(t,a),n&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=$A.bind(null,a),DE(t,a))));break;case 22:if(n=a.memoizedState!==null||ba,!n){var r=e!==null&&e.memoizedState!==null||Ct;e=ba,i=Ct,ba=n,(Ct=r)&&!i?(n=2,(a.subtreeFlags&8772)!==0&&(n|=1),Yn(t,a,n)):mi(t,a),ba=e,Ct=i}break;case 30:mi(t,a),n&512&&gi(a,a.return);break;case 7:n&512&&gi(a,a.return);default:mi(t,a)}}function S0(t,e){for(t=t.child;t!==null;)KS(t,e),t=t.sibling}function KS(t,e){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(e){var n=a.style;typeof n.setProperty=="function"?n.setProperty("display","none","important"):n.display="none"}else{var i=t.stateNode,r=t.memoizedProps.style,s=r!=null&&r.hasOwnProperty("display")?r.display:null;i.style.display=s==null||typeof s=="boolean"?"":(""+s).trim()}}catch(l){It(t,t.return,l)}M0(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,bt=!0}catch(l){It(t,t.return,l)}break;case 18:try{var o=t.stateNode;e?Pb(o,!0):Pb(t.stateNode,!1)}catch(l){It(t,t.return,l)}break;case 22:case 23:t.memoizedState===null&&S0(t,e);break;default:S0(t,e)}}function M0(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){e:{var a=t,n=e;switch(a.tag){case 4:KS(a,n);break e;case 22:a.memoizedState===null&&M0(a,n);break e;default:M0(a,n)}}t=t.sibling}}function JS(t){var e=t.alternate;e!==null&&(t.alternate=null,JS(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&ah(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Qt=null,tn=!1;function Wn(t,e,a){for(a=a.child;a!==null;)QS(t,e,a),a=a.sibling}function QS(t,e,a){if(bn&&typeof bn.onCommitFiberUnmount=="function")try{bn.onCommitFiberUnmount(oc,a)}catch{}switch(a.tag){case 26:Ct||Aa(a,e),Wn(t,e,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Ct&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Ct||Aa(a,e),zu(a);var n=Qt,i=tn;Qr(a.type)&&(Qt=a.stateNode,tn=!1),Wn(t,e,a),FM(a.stateNode,a.type,a.memoizedProps),Qt=n,tn=i;break;case 5:Ct||Aa(a,e),zu(a);case 6:if(a.tag===6&&zu(a),n=Qt,i=tn,Qt=null,Wn(t,e,a),Qt=n,tn=i,Qt!==null)if(tn)try{(Qt.nodeType===9?Qt.body:Qt.nodeName==="HTML"?Qt.ownerDocument.body:Qt).removeChild(a.stateNode),bt=!0}catch(r){It(a,e,r)}else try{Qt.removeChild(a.stateNode),bt=!0}catch(r){It(a,e,r)}break;case 18:Qt!==null&&(tn?(t=Qt,Db(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),vl(t)):Db(Qt,a.stateNode));break;case 4:n=Qt,i=tn,Qt=a.stateNode.containerInfo,tn=!0,Wn(t,e,a),Qt=n,tn=i;break;case 0:case 11:case 14:case 15:Zr(2,a,e),Ct||Zr(4,a,e),Wn(t,e,a);break;case 1:Ct||(Aa(a,e),n=a.stateNode,typeof n.componentWillUnmount=="function"&&HS(a,e,n)),Wn(t,e,a);break;case 21:Wn(t,e,a);break;case 22:Ct=(n=Ct)||a.memoizedState!==null,Wn(t,e,a),Ct=n;break;case 30:Aa(a,e),Wn(t,e,a);break;case 7:Ct||Aa(a,e),Wn(t,e,a);break;default:Wn(t,e,a)}}function jS(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{vl(t)}catch(a){It(e,e.return,a)}}}function $S(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{vl(t)}catch(a){It(e,e.return,a)}}function VA(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new xb),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new xb),e;default:throw Error(Me(435,t.tag))}}function ef(t,e){var a=VA(t);e.forEach(function(n){if(!a.has(n)){a.add(n);var i=eE.bind(null,t,n);n.then(i,i)}})}function Ka(t,e,a){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i],s=t,o=e,l=o;e:for(;l!==null;){switch(l.tag){case 27:if(Qr(l.type)){Qt=l.stateNode,tn=!1;break e}break;case 5:Qt=l.stateNode,tn=!1;break e;case 3:case 4:Qt=l.stateNode.containerInfo,tn=!0;break e}l=l.return}if(Qt===null)throw Error(Me(160));QS(s,o,r),Qt=null,tn=!1,s=r.alternate,s!==null&&(s.return=null),r.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)eM(e,t,a),e=e.sibling}var Zn=null;function eM(t,e,a){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(i&4&&(n=t.updateQueue,n=n!==null?n.events:null,n!==null))for(var r=0;r<n.length;r++){var s=n[r];s.ref.impl=s.nextImpl}Ka(e,t,a),Ja(t),i&4&&(Zr(3,t,t.return),pc(3,t),Zr(5,t,t.return));break;case 1:Ka(e,t,a),Ja(t),i&512&&(Ct||n===null||Aa(n,n.return)),i&64&&ba&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?e:a.concat(e))));break;case 26:if(r=Zn,Ka(e,t,a),Ja(t),i&512&&(Ct||n===null||Aa(n,n.return)),i&4)if(i=n!==null?n.memoizedState:null,a=t.memoizedState,n===null)if(a===null)if(t.stateNode===null)if(ba)t.stateNode=LM(t.type,t.memoizedProps,e.containerInfo,t);else{e:{e=t.type,a=t.memoizedProps,i=r.ownerDocument||r;t:switch(e){case"title":n=i.getElementsByTagName("title")[0],(!n||n[cc]||n[Ea]||n.namespaceURI==="http://www.w3.org/2000/svg"||n.hasAttribute("itemprop"))&&(n=i.createElement(e),i.head.insertBefore(n,i.querySelector("head > title"))),Pa(n,e,a),n[Ea]=t,Ma(n),e=n;break e;case"link":if(r=Hb("link","href",i).get(e+(a.href||""))){for(s=0;s<r.length;s++)if(n=r[s],n.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&n.getAttribute("rel")===(a.rel==null?null:a.rel)&&n.getAttribute("title")===(a.title==null?null:a.title)&&n.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){r.splice(s,1);break t}}n=i.createElement(e),Pa(n,e,a),i.head.appendChild(n);break;case"meta":if(r=Hb("meta","content",i).get(e+(a.content||""))){for(s=0;s<r.length;s++)if(n=r[s],n.getAttribute("content")===(a.content==null?null:""+a.content)&&n.getAttribute("name")===(a.name==null?null:a.name)&&n.getAttribute("property")===(a.property==null?null:a.property)&&n.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&n.getAttribute("charset")===(a.charSet==null?null:a.charSet)){r.splice(s,1);break t}}n=i.createElement(e),Pa(n,e,a),i.head.appendChild(n);break;default:throw Error(Me(468,e))}n[Ea]=t,Ma(n),e=n}t.stateNode=e}else ba||z0(r,t.type,t.stateNode);else t.stateNode=zb(r,a,t.memoizedProps);else i!==a?(i===null?(e=n.stateNode,e===null||Ct||e.parentNode.removeChild(e)):i.count--,a===null?ba||z0(r,t.type,t.stateNode):zb(r,a,t.memoizedProps)):a===null&&t.stateNode!==null&&bg(t,t.memoizedProps,n.memoizedProps);break;case 27:Ka(e,t,a),Ja(t),i&512&&(Ct||n===null||Aa(n,n.return)),n!==null&&i&4&&bg(t,t.memoizedProps,n.memoizedProps);break;case 5:if(r=hi,hi=!1,Ka(e,t,a),hi=r,Ja(t),i&512&&(Ct||n===null||Aa(n,n.return)),t.flags&32){e=t.stateNode;try{ll(e,""),bt=!0}catch(d){It(t,t.return,d)}}i&4&&t.stateNode!=null&&(e=t.memoizedProps,bg(t,e,n!==null?n.memoizedProps:e)),i&1024&&(Mg=!0);break;case 6:if(Ka(e,t,a),Ja(t),i&4){if(t.stateNode===null)throw Error(Me(162));e=t.memoizedProps,a=t.stateNode;try{a.nodeValue=e,bt=!0}catch(d){It(t,t.return,d)}}break;case 3:if(bt=!1,Sf=null,r=Zn,Zn=ac(e.containerInfo),Ka(e,t,a),Zn=r,Ja(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{vl(e.containerInfo)}catch(d){It(t,t.return,d)}Mg&&(Mg=!1,tM(t)),bt=!1;break;case 4:i=hi,hi=ba,n=M_(),r=Zn,Zn=ac(t.stateNode.containerInfo),Ka(e,t,a),Ja(t),Zn=r,bt&&Iu&&(Wf=!0),bt=n,hi=i;break;case 12:Ka(e,t,a),Ja(t);break;case 31:Ka(e,t,a),Ja(t),i&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,ef(t,e)));break;case 13:Ka(e,t,a),Ja(t),t.child.flags&8192&&t.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(mh=_n()),i&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,ef(t,e)));break;case 22:r=t.memoizedState!==null,s=n!==null&&n.memoizedState!==null;var o=ba,l=Ct,u=hi;ba=o||r,hi=u||r,Ct=l||s,Ka(e,t,a),Ct=l,hi=u,ba=o,Ja(t),i&8192&&(e=t.stateNode,e._visibility=r?e._visibility&-2:e._visibility|1,!r||n===null||s||ba||Ct||(e=s||Ct,a=ba,n=Ct,ba=r||ba,Ct=e,Tr(t,2),ba=a,Ct=n),!r&&hi||S0(t,r)),i&4&&(e=t.updateQueue,e!==null&&(a=e.retryQueue,a!==null&&(e.retryQueue=null,ef(t,a))));break;case 19:Ka(e,t,a),Ja(t),i&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,ef(t,e)));break;case 30:i&512&&(Ct||n===null||Aa(n,n.return)),i=M_(),r=Iu,s=(a&335544064)===a,o=t.memoizedProps,Iu=s&&nr(o.default,o.update)!=="none",Ka(e,t,a),Ja(t),s&&n!==null&&bt&&(t.flags|=4),Iu=r,bt=i;break;case 21:break;case 7:i&512&&(Ct||n===null||Aa(n,n.return)),n&&n.stateNode!==null&&(n.stateNode._fragmentFiber=t);default:Ka(e,t,a),Ja(t)}}function Ja(t){var e=t.flags;if(e&2){try{for(var a,n=t.return;n!==null;){if(VS(n)){a=n;break}n=n.return}n=null;for(var i=t.return;i!==null;){if(Cx(i)){var r=i.stateNode;n===null?n=[r]:n.push(r)}if(Tx(i))break;i=i.return}var s=n;if(a==null)throw Error(Me(160));switch(a.tag){case 27:var o=a.stateNode,l=Sg(t);qf(t,l,o,s);break;case 5:var u=a.stateNode;a.flags&32&&(ll(u,""),a.flags&=-33);var d=Sg(t);qf(t,d,u,s);break;case 3:case 4:var h=a.stateNode.containerInfo,f=Sg(t);g0(t,f,h,s);break;default:throw Error(Me(161))}}catch(p){It(t,t.return,p)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function tM(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;tM(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,xl=!0,e.reset(),xl=!1),t=t.sibling}}function No(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)aM(e,t),e=e.sibling;else YS(e,!1)}function aM(t,e){var a=t.alternate;if(a===null)x0(t,!1);else switch(t.tag){case 3:if(b0=pi=!1,gb(),No(e,t),!pi&&!Wf){if(t=xi,t!==null)for(var n=0;n<t.length;n+=3){a=t[n];var i=t[n+1];EM(a,t[n+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+i+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),b0=!0}xi=null;break;case 5:No(e,t);break;case 4:n=pi,pi=!1,No(e,t),pi&&(Wf=!0),pi=n;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?x0(t,!1):No(e,t));break;case 30:n=pi,i=gb(),pi=!1,No(e,t),pi&&(t.flags|=4);var r=t.memoizedProps,s=t.stateNode;e=Qi(r,s),s=Qi(a.memoizedProps,s);var o=nr(r.default,r.update);o==="none"?e=!1:(r=a.memoizedState,a.memoizedState=null,a=t.child,nn=0,e=Lx(t,a,e,s,o,r,!0),nn!==(r===null?0:r.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(dl(t,t.memoizedProps.onUpdate),xi=i):i!==null&&(i.push.apply(i,xi),xi=i),pi=(t.flags&32)!==0?!0:n;break;default:No(e,t)}}function mi(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)ZS(t,e.alternate,e),e=e.sibling}function Tr(t,e){for(t=t.child;t!==null;){var a=t,n=e;switch(a.tag){case 0:case 11:case 14:case 15:Zr(4,a,a.return),Tr(a,n);break;case 1:Aa(a,a.return);var i=a.stateNode;typeof i.componentWillUnmount=="function"&&HS(a,a.return,i),Tr(a,n);break;case 27:(n&2)!==0&&FM(a.stateNode,a.type,a.memoizedProps);case 5:Aa(a,a.return),a.tag!==5&&a.tag!==27||zu(a),Tr(a,n);break;case 6:zu(a);break;case 26:Aa(a,a.return),i=a.stateNode,a.memoizedState!==null||i===null||Ct||i.parentNode.removeChild(i),Tr(a,n);break;case 22:a.memoizedState===null&&Tr(a,n);break;case 30:Aa(a,a.return),Tr(a,n);break;case 7:Aa(a,a.return);default:Tr(a,n)}t=t.sibling}}function Yn(t,e,a){for(a=(e.subtreeFlags&8772)!==0?a:a&-2,e=e.child;e!==null;){var n=e.alternate,i=t,r=e,s=r.flags,o=(a&1)!==0;switch(r.tag){case 0:case 11:case 15:Yn(i,r,a),pc(4,r);break;case 1:if(Yn(i,r,a),n=r,i=n.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(d){It(n,n.return,d)}if(n=r,i=n.updateQueue,i!==null){var l=n.stateNode;try{var u=i.shared.hiddenCallbacks;if(u!==null)for(i.shared.hiddenCallbacks=null,i=0;i<u.length;i++)K1(u[i],l)}catch(d){It(n,n.return,d)}}o&&s&64&&zS(r),gi(r,r.return);break;case 27:(a&2)!==0&&GS(r);case 5:r.tag!==5&&r.tag!==27||pb(r),Yn(i,r,a),o&&n===null&&s&4&&m0(r),gi(r,r.return);break;case 6:pb(r);break;case 26:l=r.stateNode,r.memoizedState!==null||l===null||ba||z0(ac(l.ownerDocument),r.type,l),Yn(i,r,a),o&&n===null&&s&4&&m0(r),gi(r,r.return);break;case 12:Yn(i,r,a);break;case 31:Yn(i,r,a),o&&s&4&&jS(i,r);break;case 13:Yn(i,r,a),o&&s&4&&$S(i,r);break;case 22:r.memoizedState===null&&Yn(i,r,a),gi(r,r.return);break;case 30:Yn(i,r,a),gi(r,r.return);break;case 7:gi(r,r.return);default:Yn(i,r,a)}e=e.sibling}}function Ax(t,e){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&fc(a))}function Ex(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&fc(t))}function Dn(t,e,a,n){var i=(a&335544064)===a;if(e.subtreeFlags&(i?10262:10256))for(e=e.child;e!==null;)nM(t,e,a,n),e=e.sibling;else i&&WS(e)}function nM(t,e,a,n){var i=(a&335544064)===a;i&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&vf(e);var r=e.flags;switch(e.tag){case 0:case 11:case 15:Dn(t,e,a,n),r&2048&&pc(9,e);break;case 1:Dn(t,e,a,n);break;case 3:Dn(t,e,a,n),i&&b0&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),r&2048&&(r=null,e.alternate!==null&&(r=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==r&&(e.refCount++,r!=null&&fc(r)));break;case 12:if(r&2048){Dn(t,e,a,n),r=e.stateNode;try{var s=e.memoizedProps,o=s.id,l=s.onPostCommit;typeof l=="function"&&l(o,e.alternate===null?"mount":"update",r.passiveEffectDuration,-0)}catch(u){It(e,e.return,u)}}else Dn(t,e,a,n);break;case 31:Dn(t,e,a,n);break;case 13:Dn(t,e,a,n);break;case 23:break;case 22:s=e.stateNode,o=e.alternate,e.memoizedState!==null?(i&&o!==null&&o.memoizedState===null&&vf(o),s._visibility&2?Dn(t,e,a,n):Hu(t,e)):(i&&o!==null&&o.memoizedState!==null&&vf(e),s._visibility&2?Dn(t,e,a,n):(s._visibility|=2,Oo(t,e,a,n,(e.subtreeFlags&10256)!==0||!1))),r&2048&&Ax(o,e);break;case 24:Dn(t,e,a,n),r&2048&&Ex(e.alternate,e);break;case 30:i&&(r=e.alternate,r!==null&&(wi(r.child,!0),wi(e.child,!0))),Dn(t,e,a,n);break;default:Dn(t,e,a,n)}}function Oo(t,e,a,n,i){for(i=i&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var r=t,s=e,o=a,l=n,u=s.flags;switch(s.tag){case 0:case 11:case 15:Oo(r,s,o,l,i),pc(8,s);break;case 23:break;case 22:var d=s.stateNode;s.memoizedState!==null?d._visibility&2?Oo(r,s,o,l,i):Hu(r,s):(d._visibility|=2,Oo(r,s,o,l,i)),i&&u&2048&&Ax(s.alternate,s);break;case 24:Oo(r,s,o,l,i),i&&u&2048&&Ex(s.alternate,s);break;default:Oo(r,s,o,l,i)}e=e.sibling}}function Hu(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var a=t,n=e,i=n.flags;switch(n.tag){case 22:Hu(a,n),i&2048&&Ax(n.alternate,n);break;case 24:Hu(a,n),i&2048&&Ex(n.alternate,n);break;default:Hu(a,n)}e=e.sibling}}var Ns=8192;function Rs(t,e,a){if(t.subtreeFlags&Ns)for(t=t.child;t!==null;)iM(t,e,a),t=t.sibling}function iM(t,e,a){switch(t.tag){case 26:Rs(t,e,a),t.flags&Ns&&(t.memoizedState!==null?WE(a,Zn,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&Gb(a,t)));break;case 5:Rs(t,e,a),t.flags&Ns&&(t=t.stateNode,(e&335544128)===e&&Gb(a,t));break;case 3:case 4:var n=Zn;Zn=ac(t.stateNode.containerInfo),Rs(t,e,a),Zn=n;break;case 22:t.memoizedState===null&&(n=t.alternate,n!==null&&n.memoizedState!==null?(n=Ns,Ns=16777216,Rs(t,e,a),Ns=n):Rs(t,e,a));break;case 30:if((t.flags&Ns)!==0&&(n=t.memoizedProps.name,n!=null&&n!=="auto")){var i=t.stateNode;i.paired=null,vn===null&&(vn=new Map),vn.set(n,i)}Rs(t,e,a);break;default:Rs(t,e,a)}}function rM(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Mu(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];Sa=n,oM(n,t)}rM(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)sM(t),t=t.sibling}function sM(t){switch(t.tag){case 0:case 11:case 15:Mu(t),t.flags&2048&&Zr(9,t,t.return);break;case 3:Mu(t);break;case 12:Mu(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,yf(t)):Mu(t);break;default:Mu(t)}}function yf(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];Sa=n,oM(n,t)}rM(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:Zr(8,e,e.return),yf(e);break;case 22:a=e.stateNode,a._visibility&2&&(a._visibility&=-3,yf(e));break;default:yf(e)}t=t.sibling}}function oM(t,e){for(;Sa!==null;){var a=Sa;switch(a.tag){case 0:case 11:case 15:Zr(8,a,e);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:fc(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,Sa=n;else e:for(a=t;Sa!==null;){n=Sa;var i=n.sibling,r=n.return;if(JS(n),n===a){Sa=null;break e}if(i!==null){i.return=r,Sa=i;break e}Sa=r}}}var GA={getCacheForType:function(t){var e=Ia(da),a=e.data.get(t);return a===void 0&&(a=t(),e.data.set(t,a)),a},cacheSignal:function(){return Ia(da).controller.signal}},qA=typeof WeakMap=="function"?WeakMap:Map,wt=0,Bt=null,ht=null,pt=0,At=0,mn=null,Dr=!1,Ml=!1,Ix=!1,tr=0,aa=0,Kr=0,Hs=0,Yf=0,yn=0,cl=0,Vu=null,an=null,w0=!1,mh=0,lM=0,Zf=1/0,Kf=null,Hr=null,jt=0,Jn=null,Ks=null,Mi=0,T0=0,C0=null,uM=null,nl=null,il=null,rl=null,Gu=0,_f=null;function Mn(){return(wt&2)!==0&&pt!==0?pt&-pt:je.T!==null?Dx():h1()}function cM(){if(yn===0)if((pt&536870912)===0||lt){var t=Hd;Hd<<=1,(Hd&3932160)===0&&(Hd=262144),yn=t}else yn=536870912;return t=Na.current,t!==null&&(t.flags|=32),yn}function dl(t,e){if(e!=null){var a=t.stateNode,n=a.ref;n===null&&(n=a.ref=RM(Qi(t.memoizedProps,a))),il===null&&(il=[]),il.push(e.bind(null,n))}}function sn(t,e,a){(t===Bt&&(At===2||At===9)||t.cancelPendingCommit!==null)&&(fl(t,0),Pr(t,pt,yn,!1)),uc(t,a),((wt&2)===0||t!==Bt)&&(t===Bt&&((wt&2)===0&&(Hs|=a),aa===4&&Pr(t,pt,yn,!1)),Ci(t))}function dM(t,e,a){if((wt&6)!==0)throw Error(Me(327));var n=!a&&(e&127)===0&&(e&t.expiredLanes)===0||lc(t,e),i=n?YA(t,e):wg(t,e,!0),r=n;do{if(i===0){Ml&&!n&&Pr(t,e,0,!1);break}else{if(a=t.current.alternate,r&&!XA(a)){i=wg(t,e,!1),r=!1;continue}if(i===2){if(r=e,t.errorRecoveryDisabledLanes&r)var s=0;else s=t.pendingLanes&-536870913,s=s!==0?s:s&536870912?536870912:0;if(s!==0){e=s;e:{var o=t;i=Vu;var l=o.current.memoizedState.isDehydrated;if(l&&(fl(o,s).flags|=256),s=wg(o,s,!1),s!==2&&s!==6){if(Ix&&!l){o.errorRecoveryDisabledLanes|=r,Hs|=r,i=4;break e}r=an,an=i,r!==null&&(an===null?an=r:an.push.apply(an,r))}i=s}if(r=!1,i!==2)continue}}if(i===1){fl(t,0),Pr(t,e,0,!0);break}e:{switch(n=t,r=i,r){case 0:case 1:throw Error(Me(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:Pr(n,e,yn,!Dr);break e;case 2:an=null;break;case 3:case 5:break;default:throw Error(Me(329))}if((e&62914560)===e&&(i=mh+300-_n(),10<i)){if(Pr(n,e,yn,!Dr),th(n,0,!0)!==0)break e;Mi=e,n.timeoutHandle=Nx(vb.bind(null,n,a,an,Kf,w0,e,yn,Hs,cl,Dr,r,"Throttled",-0,0),i);break e}vb(n,a,an,Kf,w0,e,yn,Hs,cl,Dr,r,null,-0,0)}}break}while(!0);Ci(t)}function vb(t,e,a,n,i,r,s,o,l,u,d,h,f,p){t.timeoutHandle=-1;var v=e.subtreeFlags,_=(r&335544064)===r;if(h=null,(_||v&8192||(v&16785408)===16785408)&&(h={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:yi},vn=null,iM(e,r,h),_&&(v=h,_=t.containerInfo,_=(_.nodeType===9?_:_.ownerDocument).__reactViewTransition,_!=null&&(v.count++,v.waitingForViewTransition=!0,v=nc.bind(v),_.finished.then(v,v))),v=(r&62914560)===r?mh-_n():(r&4194048)===r?lM-_n():0,v=YE(h,v),v!==null)){Mi=r,t.cancelPendingCommit=v(_b.bind(null,t,e,r,a,n,i,s,o,l,u,d,h,null,f,p)),Pr(t,r,s,!u);return}_b(t,e,r,a,n,i,s,o,l,u,d,h)}function XA(t){for(var e=t;;){var a=e.tag;if((a===0||a===11||a===15)&&e.flags&16384&&(a=e.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var i=a[n],r=i.getSnapshot;i=i.value;try{if(!wn(r(),i))return!1}catch{return!1}}if(a=e.child,e.subtreeFlags&16384&&a!==null)a.return=e,e=a;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Pr(t,e,a,n){e=l1(t,e),e&=~Yf,e&=~Hs,t.suspendedLanes|=e,t.pingedLanes&=~e,n&&(t.warmLanes|=e),n=t.expirationTimes;for(var i=e;0<i;){var r=31-Sn(i),s=1<<r;n[r]=-1,i&=~s}a!==0&&c1(t,a,e)}function gh(){return(wt&6)===0?(mc(0,!1),!1):!0}function Rx(){if(ht!==null){if(At===0)var t=ht.return;else t=ht,Yi=eo=null,px(t),el=null,Ju=0,t=ht;for(;t!==null;)kS(t.alternate,t),t=t.return;ht=null}}function fl(t,e){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,hE(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Mi=0,Rx(),Bt=t,ht=a=Zi(t.current,null),pt=e,At=0,mn=null,Dr=!1,Ml=lc(t,e),Ix=!1,cl=yn=Yf=Hs=Kr=aa=0,an=Vu=null,w0=!1,tr=l1(t,e),sh(),a}function fM(t,e){it=null,je.H=Hf,e===bl||e===uh?(e=X_(),At=3):e===sx?(e=X_(),At=4):At=e===Sx?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,mn=e,ht===null&&(aa=1,Vf(t,Bn(e,t.current)))}function hM(){var t=Na.current;return t===null?!0:(pt&4194048)===pt?Va===null:(pt&62914560)===pt||(pt&536870912)!==0?t===Va:!1}function pM(){var t=je.H;return je.H=Hf,t===null?Hf:t}function mM(){var t=je.A;return je.A=GA,t}function Jf(){aa=4,Dr||(pt&4194048)!==pt&&Na.current!==null||(Ml=!0),(Kr&134217727)===0&&(Hs&134217727)===0||Bt===null||Pr(Bt,pt,yn,!1)}function wg(t,e,a){var n=wt;wt|=2;var i=pM(),r=mM();(Bt!==t||pt!==e)&&(Kf=null,fl(t,e)),e=!1;var s=aa;e:do try{if(At!==0&&ht!==null){var o=ht,l=mn;switch(At){case 8:Rx(),s=6;break e;case 3:case 2:case 9:case 6:Na.current===null&&(e=!0);var u=At;if(At=0,mn=null,Ko(t,o,l,u),a&&Ml){s=0;break e}break;default:u=At,At=0,mn=null,Ko(t,o,l,u)}}WA(),s=aa;break}catch(d){fM(t,d)}while(!0);return e&&t.shellSuspendCounter++,Yi=eo=null,wt=n,je.H=i,je.A=r,ht===null&&(Bt=null,pt=0,sh()),s}function WA(){for(;ht!==null;)gM(ht)}function YA(t,e){var a=wt;wt|=2;var n=pM(),i=mM();Bt!==t||pt!==e?(Kf=null,Zf=_n()+500,fl(t,e)):Ml=lc(t,e);e:do try{if(At!==0&&ht!==null){e=ht;var r=mn;t:switch(At){case 1:At=0,mn=null,Ko(t,e,r,1);break;case 2:case 9:if(q_(r)){At=0,mn=null,yb(e);break}e=function(){At!==2&&At!==9||Bt!==t||(At=7),Ci(t)},r.then(e,e);break e;case 3:At=7;break e;case 4:At=5;break e;case 7:q_(r)?(At=0,mn=null,yb(e)):(At=0,mn=null,Ko(t,e,r,7));break;case 5:var s=null;switch(ht.tag){case 26:s=ht.memoizedState;case 5:case 27:var o=ht;if(s?HM(s):o.stateNode.complete){At=0,mn=null;var l=o.sibling;if(l!==null)ht=l;else{var u=o.return;u!==null?(ht=u,xh(u)):ht=null}break t}}At=0,mn=null,Ko(t,e,r,5);break;case 6:At=0,mn=null,Ko(t,e,r,6);break;case 8:Rx(),aa=6;break e;default:throw Error(Me(462))}}ZA();break}catch(d){fM(t,d)}while(!0);return Yi=eo=null,je.H=n,je.A=i,wt=a,ht!==null?0:(Bt=null,pt=0,sh(),aa)}function ZA(){for(;ht!==null&&!dL();)gM(ht)}function gM(t){var e=FS(t.alternate,t,tr);t.memoizedProps=t.pendingProps,e===null?xh(t):ht=e}function yb(t){var e=t,a=e.alternate;switch(e.tag){case 15:case 0:e=ob(a,e,e.pendingProps,e.type,void 0,pt);break;case 11:e=ob(a,e,e.pendingProps,e.type.render,e.ref,pt);break;case 5:px(e);var n=e;n===wa&&(lt?(Nf(n),n.tag===5&&n.stateNode!=null&&(Vt=n.stateNode)):(Nf(n),lt=!0));default:kS(a,e),e=ht=z1(e,tr),e=FS(a,e,tr)}t.memoizedProps=t.pendingProps,e===null?xh(t):ht=e}function Ko(t,e,a,n){Yi=eo=null,px(e),el=null,Ju=0;var i=e.return;try{if(UA(t,i,e,a,pt)){aa=1,Vf(t,Bn(a,t.current)),ht=null;return}}catch(r){if(i!==null)throw ht=i,r;aa=1,Vf(t,Bn(a,t.current)),ht=null;return}e.flags&32768?(lt||n===1?t=!0:Ml||(pt&536870912)!==0?t=!1:(Dr=t=!0,(n===2||n===9||n===3||n===6)&&(n=Na.current,n!==null&&n.tag===13&&(n.flags|=16384))),xM(e,t)):xh(e)}function xh(t){var e=t;do{if((e.flags&32768)!==0){xM(e,Dr);return}t=e.return;var a=kA(e.alternate,e,tr);if(a!==null){ht=a;return}if(e=e.sibling,e!==null){ht=e;return}ht=e=t}while(e!==null);aa===0&&(aa=5)}function xM(t,e){do{var a=zA(t.alternate,t);if(a!==null){a.flags&=32767,ht=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!e&&(t=t.sibling,t!==null)){ht=t;return}ht=t=a}while(t!==null);aa=6,ht=null}function _b(t,e,a,n,i,r,s,o,l,u,d,h){t.cancelPendingCommit=null;do vh();while(jt!==0);if((wt&6)!==0)throw Error(Me(327));if(e!==null){if(e===t.current)throw Error(Me(177));t===Bt&&(ht=Bt=null,pt=0),Ks=e,Jn=t,Mi=a,C0=i,uM=n,KA(t,e,a,s,o,l,h)}}function KA(t,e,a,n,i,r,s){var o=e.lanes|e.childLanes;if(T0=o,o|=ex,bL(t,a,o,n,i,r),il=null,(a&335544064)===a?(rl=MA(t),n=10262):(rl=null,n=10256),(e.subtreeFlags&n)!==0||(e.flags&n)!==0?(t.callbackNode=null,t.callbackPriority=0,tE(Ef,function(){return I0(),null})):(t.callbackNode=null,t.callbackPriority=0),Xf=!1,n=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||n){n=je.T,je.T=null,i=Tt.p,Tt.p=2,r=wt,wt|=4;try{HA(t,e,a)}finally{wt=r,Tt.p=i,je.T=n}}jt=1,Xf?nl=yE(s,t.containerInfo,rl,L0,A0,QA,E0,I0,JA,null,null):(L0(),A0(),E0())}function JA(t){if(jt!==0){var e=Jn.onRecoverableError;e(t,{componentStack:null})}}function QA(){jt===3&&(jt=0,aM(Ks,Jn),jt=4)}function L0(){if(jt===1){jt=0;var t=Jn,e=Ks,a=Mi,n=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||n){n=je.T,je.T=null;var i=Tt.p;Tt.p=2;var r=wt;wt|=4;try{Iu=Wf=!1,eM(e,t,a),a=N0;var s=D1(t.containerInfo),o=a.focusedElem,l=a.selectionRange;if(s!==o&&o&&o.ownerDocument&&R1(o.ownerDocument.documentElement,o)){if(l!==null&&$0(o)){var u=l.start,d=l.end;if(d===void 0&&(d=u),"selectionStart"in o)o.selectionStart=u,o.selectionEnd=Math.min(d,o.value.length);else{var h=o.ownerDocument||document,f=h&&h.defaultView||window;if(f.getSelection){var p=f.getSelection(),v=o.textContent.length,_=Math.min(l.start,v),g=l.end===void 0?_:Math.min(l.end,v);!p.extend&&_>g&&(s=g,g=_,_=s);var c=O_(o,_),m=O_(o,g);if(c&&m&&(p.rangeCount!==1||p.anchorNode!==c.node||p.anchorOffset!==c.offset||p.focusNode!==m.node||p.focusOffset!==m.offset)){var x=h.createRange();x.setStart(c.node,c.offset),p.removeAllRanges(),_>g?(p.addRange(x),p.extend(m.node,m.offset)):(x.setEnd(m.node,m.offset),p.addRange(x))}}}}for(h=[],p=o;p=p.parentNode;)p.nodeType===1&&h.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<h.length;o++){var y=h[o];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}xl=!!P0,N0=P0=null}finally{wt=r,Tt.p=i,je.T=n}}t.current=e,jt=2}}function A0(){if(jt===2){jt=0;var t=Jn,e=Ks,a=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||a){a=je.T,je.T=null;var n=Tt.p;Tt.p=2;var i=wt;wt|=4;try{ZS(t,e.alternate,e)}finally{wt=i,Tt.p=n,je.T=a}}jt=3}}function E0(){if(jt===4||jt===3){jt=0;var t=nl;nl=null,fL();var e=Jn,a=Ks,n=Mi,i=uM,r=(n&335544064)===n?10262:10256;if((a.subtreeFlags&r)!==0||(a.flags&r)!==0?jt=5:(jt=0,Ks=Jn=null,vM(e,e.pendingLanes)),r=e.pendingLanes,r===0&&(Hr=null),Y0(n),a=a.stateNode,bn&&typeof bn.onCommitFiberRoot=="function")try{bn.onCommitFiberRoot(oc,a,void 0,(a.current.flags&128)===128)}catch{}if(i!==null){a=je.T,r=Tt.p,Tt.p=2,je.T=null;try{for(var s=e.onRecoverableError,o=0;o<i.length;o++){var l=i[o];s(l.value,{componentStack:l.stack})}}finally{je.T=a,Tt.p=r}}if(i=il,s=rl,rl=null,i!==null&&(il=null,s===null&&(s=[]),t!==null))for(l=0;l<i.length;l++)a=(0,i[l])(s),a!==void 0&&t.finished.finally(a);(Mi&3)!==0&&vh(),Ci(e),r=e.pendingLanes,(n&261930)!==0&&(r&42)!==0?e===_f?Gu++:(Gu=0,_f=e):(Gu=0,_f=null),mc(0,!1)}}function vM(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,fc(e)))}function vh(){return nl!==null&&(nl.skipTransition(),nl=null),L0(),A0(),E0(),I0()}function I0(){if(jt!==5)return!1;var t=Jn,e=T0;T0=0;var a=Y0(Mi),n=je.T,i=Tt.p;try{Tt.p=32>a?32:a,je.T=null,a=C0,C0=null;var r=Jn,s=Mi;if(jt=0,Ks=Jn=null,Mi=0,(wt&6)!==0)throw Error(Me(331));var o=wt;if(wt|=4,sM(r.current),nM(r,r.current,s,a),wt=o,mc(0,!1),bn&&typeof bn.onPostCommitFiberRoot=="function")try{bn.onPostCommitFiberRoot(oc,r)}catch{}return!0}finally{Tt.p=i,je.T=n,vM(t,e)}}function bb(t,e,a){e=Bn(a,e),e=u0(t.stateNode,e,2),t=Fr(t,e,2),t!==null&&(uc(t,2),Ci(t))}function It(t,e,a){if(t.tag===3)bb(t,t,a);else for(;e!==null;){if(e.tag===3){bb(e,t,a);break}else if(e.tag===1){var n=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Hr===null||!Hr.has(n))){t=Bn(a,t),a=PS(2),n=Fr(e,a,2),n!==null&&(NS(a,n,e,t),uc(n,2),Ci(n));break}}e=e.return}}function Tg(t,e,a){var n=t.pingCache;if(n===null){n=t.pingCache=new qA;var i=new Set;n.set(e,i)}else i=n.get(e),i===void 0&&(i=new Set,n.set(e,i));i.has(a)||(Ix=!0,i.add(a),t=jA.bind(null,t,e,a),e.then(t,t))}function jA(t,e,a){var n=t.pingCache;n!==null&&n.delete(e),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Bt===t&&(pt&a)===a&&((aa===4||aa===3&&(pt&62914560)===pt&&300>_n()-mh)&&(wt&2)===0?fl(t,0):Yf|=a,cl===pt&&(cl=0)),Ci(t)}function yM(t,e){e===0&&(e=u1()),t=$s(t,e),t!==null&&(uc(t,e),Ci(t))}function $A(t){var e=t.memoizedState,a=0;e!==null&&(a=e.retryLane),yM(t,a)}function eE(t,e){var a=0;switch(t.tag){case 31:case 13:var n=t.stateNode,i=t.memoizedState;i!==null&&(a=i.retryLane);break;case 19:n=t.stateNode;break;case 22:n=t.stateNode._retryCache;break;default:throw Error(Me(314))}n!==null&&n.delete(e),yM(t,a)}function tE(t,e){return X0(t,e)}var hl=null,Bo=null,R0=!1,Qf=!1,Cg=!1,Nr=0;function Ci(t){t!==Bo&&t.next===null&&(Bo===null?hl=Bo=t:Bo=Bo.next=t),Qf=!0,R0||(R0=!0,nE())}function mc(t,e){if(!Cg&&Qf){Cg=!0;do for(var a=!1,n=hl;n!==null;){if(!e)if(t!==0){var i=n.pendingLanes;if(i===0)var r=0;else{var s=n.suspendedLanes,o=n.pingedLanes;r=(1<<31-Sn(42|t)+1)-1,r&=i&~(s&~o),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(a=!0,Sb(n,r))}else r=pt,r=th(n,n===Bt?r:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(r&3)===0||lc(n,r)||(a=!0,Sb(n,r));n=n.next}while(a);Cg=!1}}function aE(){_M()}function _M(){Qf=R0=!1;var t=0;Nr!==0&&fE()&&(t=Nr);for(var e=_n(),a=null,n=hl;n!==null;){var i=n.next,r=bM(n,e);r===0?(n.next=null,a===null?hl=i:a.next=i,i===null&&(Bo=a)):(a=n,(t!==0||(r&3)!==0)&&(Qf=!0)),n=i}jt!==0&&jt!==5||mc(t,!1),Nr!==0&&(Nr=0)}function bM(t,e){for(var a=t.suspendedLanes,n=t.pingedLanes,i=t.expirationTimes,r=t.pendingLanes&-62914561;0<r;){var s=31-Sn(r),o=1<<s,l=i[s];l===-1?((o&a)===0||(o&n)!==0)&&(i[s]=_L(o,e)):l<=e&&(t.expiredLanes|=o),r&=~o}if(e=Bt,a=pt,a=th(t,t===e?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n=t.callbackNode,a===0||t===e&&(At===2||At===9)||t.cancelPendingCommit!==null)return n!==null&&n!==null&&ig(n),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||lc(t,a)){if(e=a&-a,e===t.callbackPriority)return e;switch(n!==null&&ig(n),Y0(a)){case 2:case 8:a=s1;break;case 32:a=Ef;break;case 268435456:a=o1;break;default:a=Ef}return n=SM.bind(null,t),a=X0(a,n),t.callbackPriority=e,t.callbackNode=a,e}return n!==null&&n!==null&&ig(n),t.callbackPriority=2,t.callbackNode=null,2}function SM(t,e){if(jt!==0&&jt!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(vh()&&t.callbackNode!==a)return null;var n=pt;return n=th(t,t===Bt?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n===0?null:(dM(t,n,e),bM(t,_n()),t.callbackNode!=null&&t.callbackNode===a?SM.bind(null,t):null)}function Sb(t,e){if(vh())return null;dM(t,e,!0)}function nE(){pE(function(){(wt&6)!==0?X0(r1,aE):_M()})}function Dx(){if(Nr===0){var t=Xs;t===0&&(t=zd,zd<<=1,(zd&261888)===0&&(zd=256)),Nr=t}return Nr}function Mb(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:lf(t)}function iE(t,e,a,n,i){if(e==="submit"&&a&&a.stateNode===i){var r=Mb((i[ln]||null).action),s=n.submitter;s&&(e=(e=s[ln]||null)?Mb(e.formAction):s.getAttribute("formAction"),e!==null&&(r=e,s=null));var o=new nh("action","action",null,n,i);t.push({event:o,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(Nr!==0){var l=new FormData(i,s);o0(a,{pending:!0,data:l,method:i.method,action:r},null,l)}}else typeof r=="function"&&(o.preventDefault(),l=new FormData(i,s),o0(a,{pending:!0,data:l,method:i.method,action:r},r,l))},currentTarget:i}]})}}for(tf=0;tf<Jg.length;tf++)af=Jg[tf],wb=af.toLowerCase(),Tb=af[0].toUpperCase()+af.slice(1),Qn(wb,"on"+Tb);var af,wb,Tb,tf;Qn(N1,"onAnimationEnd");Qn(U1,"onAnimationIteration");Qn(O1,"onAnimationStart");Qn("dblclick","onDoubleClick");Qn("focusin","onFocus");Qn("focusout","onBlur");Qn(mA,"onTransitionRun");Qn(gA,"onTransitionStart");Qn(xA,"onTransitionCancel");Qn(B1,"onTransitionEnd");ol("onMouseEnter",["mouseout","mouseover"]);ol("onMouseLeave",["mouseout","mouseover"]);ol("onPointerEnter",["pointerout","pointerover"]);ol("onPointerLeave",["pointerout","pointerover"]);Qs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Qs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Qs("onBeforeInput",["compositionend","keypress","textInput","paste"]);Qs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Qs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Qs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var $u="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),rE=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat($u));function MM(t,e){e=(e&4)!==0;for(var a=0;a<t.length;a++){var n=t[a],i=n.event;n=n.listeners;e:{var r=void 0;if(e)for(var s=n.length-1;0<=s;s--){var o=n[s],l=o.instance,u=o.currentTarget;if(o=o.listener,l!==r&&i.isPropagationStopped())break e;r=o,i.currentTarget=u;try{r(i)}catch(d){Rf(d)}i.currentTarget=null,r=l}else for(s=0;s<n.length;s++){if(o=n[s],l=o.instance,u=o.currentTarget,o=o.listener,l!==r&&i.isPropagationStopped())break e;r=o,i.currentTarget=u;try{r(i)}catch(d){Rf(d)}i.currentTarget=null,r=l}}}}function ft(t,e){var a=e[y_];a===void 0&&(a=e[y_]=new Set);var n=t+"__bubble";a.has(n)||(wM(e,t,2,!1),a.add(n))}function Lg(t,e,a){var n=0;e&&(n|=4),wM(a,t,n,e)}var nf="_reactListening"+Math.random().toString(36).slice(2);function Px(t){if(!t[nf]){t[nf]=!0,m1.forEach(function(a){a!=="selectionchange"&&(rE.has(a)||Lg(a,!1,t),Lg(a,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[nf]||(e[nf]=!0,Lg("selectionchange",!1,e))}}function wM(t,e,a,n){switch(ZM(e)){case 2:var i=QE;break;case 8:i=jE;break;default:i=zx}a=i.bind(null,e,a,t),i=void 0,!Wg||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(i=!0),n?i!==void 0?t.addEventListener(e,a,{capture:!0,passive:i}):t.addEventListener(e,a,!0):i!==void 0?t.addEventListener(e,a,{passive:i}):t.addEventListener(e,a,!1)}function Ag(t,e,a,n,i){var r=n;if((e&1)===0&&(e&2)===0&&n!==null)e:for(;;){if(n===null)return;var s=n.tag;if(s===3||s===4){var o=n.stateNode.containerInfo;if(o===i)break;if(s===4)for(s=n.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;o!==null;){if(s=Us(o),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){n=r=s;continue e}o=o.parentNode}}n=n.return}M1(function(){var u=r,d=K0(a),h=[];e:{var f=F1.get(t);if(f!==void 0){var p=nh,v=t;switch(t){case"keypress":if(cf(a)===0)break e;case"keydown":case"keyup":p=XL;break;case"focusin":v="focus",p=cg;break;case"focusout":v="blur",p=cg;break;case"beforeblur":case"afterblur":p=cg;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=L_;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=PL;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=JL;break;case N1:case U1:case O1:p=OL;break;case B1:p=jL;break;case"scroll":case"scrollend":p=RL;break;case"wheel":p=eA;break;case"copy":case"cut":case"paste":p=FL;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=E_;break;case"submit":p=ZL;break;case"toggle":case"beforetoggle":p=aA}var _=(e&4)!==0,g=!_&&(t==="scroll"||t==="scrollend"),c=_?f!==null?f+"Capture":null:f;_=[];for(var m=u,x;m!==null;){var y=m;if(x=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||x===null||c===null||(y=Xu(m,c),y!=null&&_.push(ec(m,y,x))),g)break;m=m.return}0<_.length&&(f=new p(f,v,null,a,d),h.push({event:f,listeners:_}))}}if((e&7)===0){e:{if(p=t==="mouseover"||t==="pointerover",f=t==="mouseout"||t==="pointerout",p&&a!==Xg&&(v=a.relatedTarget||a.fromElement)&&(Us(v)||v[yl]))break e;(f||p)&&(v=d.window===d?d:(p=d.ownerDocument)?p.defaultView||p.parentWindow:window,f?(p=a.relatedTarget||a.toElement,f=u,p=p?Us(p):null,p!==null&&(g=sc(p),_=p.tag,p!==g||_!==5&&_!==27&&_!==6)&&(p=null)):(f=null,p=u),f!==p&&(_=L_,y="onMouseLeave",c="onMouseEnter",m="mouse",(t==="pointerout"||t==="pointerover")&&(_=E_,y="onPointerLeave",c="onPointerEnter",m="pointer"),g=f==null?v:Au(f),x=p==null?v:Au(p),v=new _(y,m+"leave",f,a,d),v.target=g,v.relatedTarget=x,y=null,Us(d)===u&&(_=new _(c,m+"enter",p,a,d),_.target=x,_.relatedTarget=g,y=_),g=y,_=f&&p?Pg(f,p,sE):null,f!==null&&Cb(h,v,f,_,!1),p!==null&&g!==null&&Cb(h,g,p,_,!0)))}e:{if(f=u?Au(u):window,p=f.nodeName&&f.nodeName.toLowerCase(),p==="select"||p==="input"&&f.type==="file")var C=P_;else if(D_(f))if(E1)C=fA;else{C=cA;var A=uA}else p=f.nodeName,!p||p.toLowerCase()!=="input"||f.type!=="checkbox"&&f.type!=="radio"?u&&Z0(u.elementType)&&(C=P_):C=dA;if(C&&(C=C(t,u))){A1(h,C,a,d);break e}A&&A(t,f,u)}switch(A=u?Au(u):window,t){case"focusin":(D_(A)||A.contentEditable==="true")&&(Go=A,Zg=u,Pu=null);break;case"focusout":Pu=Zg=Go=null;break;case"mousedown":Kg=!0;break;case"contextmenu":case"mouseup":case"dragend":Kg=!1,B_(h,a,d);break;case"selectionchange":if(pA)break;case"keydown":case"keyup":B_(h,a,d)}var E;if(j0)e:{switch(t){case"compositionstart":var D="onCompositionStart";break e;case"compositionend":D="onCompositionEnd";break e;case"compositionupdate":D="onCompositionUpdate";break e}D=void 0}else Vo?C1(t,a)&&(D="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(D="onCompositionStart");D&&(T1&&a.locale!=="ko"&&(Vo||D!=="onCompositionStart"?D==="onCompositionEnd"&&Vo&&(E=w1()):(Ir=d,J0="value"in Ir?Ir.value:Ir.textContent,Vo=!0)),A=jf(u,D),0<A.length&&(D=new A_(D,t,null,a,d),h.push({event:D,listeners:A}),E?D.data=E:(E=L1(a),E!==null&&(D.data=E)))),(E=iA?rA(t,a):sA(t,a))&&(D=jf(u,"onBeforeInput"),0<D.length&&(A=new A_("onBeforeInput","beforeinput",null,a,d),h.push({event:A,listeners:D}),A.data=E)),iE(h,t,u,a,d)}MM(h,e)})}function ec(t,e,a){return{instance:t,listener:e,currentTarget:a}}function jf(t,e){for(var a=e+"Capture",n=[];t!==null;){var i=t,r=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||r===null||(i=Xu(t,a),i!=null&&n.unshift(ec(t,i,r)),i=Xu(t,e),i!=null&&n.push(ec(t,i,r))),t.tag===3)return n;t=t.return}return[]}function sE(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Cb(t,e,a,n,i){for(var r=e._reactName,s=[];a!==null&&a!==n;){var o=a,l=o.alternate,u=o.stateNode;if(o=o.tag,l!==null&&l===n)break;o!==5&&o!==26&&o!==27||u===null||(l=u,i?(u=Xu(a,r),u!=null&&s.unshift(ec(a,u,l))):i||(u=Xu(a,r),u!=null&&s.push(ec(a,u,l)))),a=a.return}s.length!==0&&t.push({event:e,listeners:s})}var oE=/\r\n?/g,lE=/\u0000|\uFFFD/g;function Lb(t){return(typeof t=="string"?t:""+t).replace(oE,`
`).replace(lE,"")}function TM(t,e){return e=Lb(e),Lb(t)===e}function Et(t,e,a,n,i,r){switch(a){case"children":if(typeof n=="string")e==="body"||e==="textarea"&&n===""||ll(t,n);else if(typeof n=="number"||typeof n=="bigint")e!=="body"&&ll(t,""+n);else return;break;case"className":Gd(t,"class",n);break;case"tabIndex":Gd(t,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":Gd(t,a,n);break;case"style":S1(t,n,r);return;case"data":if(e!=="object"){Gd(t,"data",n);break}case"src":case"href":if(n===""&&(e!=="a"||a!=="href")){t.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=lf(n),t.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(a==="formAction"?(e!=="input"&&Et(t,e,"name",i.name,i,null),Et(t,e,"formEncType",i.formEncType,i,null),Et(t,e,"formMethod",i.formMethod,i,null),Et(t,e,"formTarget",i.formTarget,i,null)):(Et(t,e,"encType",i.encType,i,null),Et(t,e,"method",i.method,i,null),Et(t,e,"target",i.target,i,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=lf(n),t.setAttribute(a,n);break;case"onClick":n!=null&&(t.onclick=yi);return;case"onScroll":n!=null&&ft("scroll",t);return;case"onScrollEnd":n!=null&&ft("scrollend",t);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(Me(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(Me(60));r?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":t.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){t.removeAttribute("xlink:href");break}a=lf(n),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,n):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":n===!0?t.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,n):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?t.setAttribute(a,n):t.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?t.removeAttribute(a):t.setAttribute(a,n);break;case"popover":ft("beforetoggle",t),ft("toggle",t),of(t,"popover",n);break;case"xlinkActuate":qi(t,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":qi(t,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":qi(t,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":qi(t,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":qi(t,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":qi(t,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":qi(t,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":qi(t,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":qi(t,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":of(t,"is",n);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=EL.get(a)||a,of(t,a,n);else return}bt=!0}function D0(t,e,a,n,i,r){switch(a){case"style":S1(t,n,r);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(Me(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(Me(60));r?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof n=="string")ll(t,n);else if(typeof n=="number"||typeof n=="bigint")ll(t,""+n);else return;break;case"onScroll":n!=null&&ft("scroll",t);return;case"onScrollEnd":n!=null&&ft("scrollend",t);return;case"onClick":n!=null&&(t.onclick=yi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!g1.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(i=a.endsWith("Capture"),r=a.slice(2,i?a.length-7:void 0),e=t[ln]||null,e=e!=null?e[a]:null,typeof e=="function"&&t.removeEventListener(r,e,i),typeof n=="function")){typeof e!="function"&&e!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(r,n,i);break e}bt=!0,a in t?t[a]=n:n===!0?t.setAttribute(a,""):of(t,a,n)}return}bt=!0}function Pa(t,e,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ft("error",t),ft("load",t);var n=!1,i=!1,r;for(r in a)if(a.hasOwnProperty(r)){var s=a[r];if(s!=null)switch(r){case"src":n=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(Me(137,e));default:Et(t,e,r,s,a,null)}}i&&Et(t,e,"srcSet",a.srcSet,a,null),n&&Et(t,e,"src",a.src,a,null);return;case"input":ft("invalid",t);var o=r=s=i=null,l=null,u=null;for(n in a)if(a.hasOwnProperty(n)){var d=a[n];if(d!=null)switch(n){case"name":i=d;break;case"type":s=d;break;case"checked":l=d;break;case"defaultChecked":u=d;break;case"value":r=d;break;case"defaultValue":o=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(Me(137,e));break;default:Et(t,e,n,d,a,null)}}y1(t,r,o,l,u,s,i,!1);return;case"select":ft("invalid",t),n=s=r=null;for(i in a)if(a.hasOwnProperty(i)&&(o=a[i],o!=null))switch(i){case"value":r=o;break;case"defaultValue":s=o;break;case"multiple":n=o;default:Et(t,e,i,o,a,null)}e=r,a=s,t.multiple=!!n,e!=null?Qo(t,!!n,e,!1):a!=null&&Qo(t,!!n,a,!0);return;case"textarea":ft("invalid",t),r=i=n=null;for(s in a)if(a.hasOwnProperty(s)&&(o=a[s],o!=null))switch(s){case"value":n=o;break;case"defaultValue":i=o;break;case"children":r=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(Me(91));break;default:Et(t,e,s,o,a,null)}b1(t,n,i,r);return;case"option":for(l in a)a.hasOwnProperty(l)&&(n=a[l],n!=null)&&(l==="selected"?t.selected=n&&typeof n!="function"&&typeof n!="symbol":Et(t,e,l,n,a,null));return;case"dialog":ft("beforetoggle",t),ft("toggle",t),ft("cancel",t),ft("close",t);break;case"iframe":case"object":ft("load",t);break;case"video":case"audio":for(n=0;n<$u.length;n++)ft($u[n],t);break;case"image":ft("error",t),ft("load",t);break;case"details":ft("toggle",t);break;case"embed":case"source":case"link":ft("error",t),ft("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in a)if(a.hasOwnProperty(u)&&(n=a[u],n!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(Me(137,e));default:Et(t,e,u,n,a,null)}return;default:if(Z0(e)){for(d in a)a.hasOwnProperty(d)&&(n=a[d],n!==void 0&&D0(t,e,d,n,a,void 0));return}}for(o in a)a.hasOwnProperty(o)&&(n=a[o],n!=null&&Et(t,e,o,n,a,null))}var uE={};function cE(t,e,a,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,r=null,s=null,o=null,l=null,u=null,d=null;for(p in a){var h=a[p];if(a.hasOwnProperty(p)&&h!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":l=h;default:n.hasOwnProperty(p)||Et(t,e,p,null,n,h)}}for(var f in n){var p=n[f];if(h=a[f],n.hasOwnProperty(f)&&(p!=null||h!=null))switch(f){case"type":p!==h&&(bt=!0),r=p;break;case"name":p!==h&&(bt=!0),i=p;break;case"checked":p!==h&&(bt=!0),u=p;break;case"defaultChecked":p!==h&&(bt=!0),d=p;break;case"value":p!==h&&(bt=!0),s=p;break;case"defaultValue":p!==h&&(bt=!0),o=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(Me(137,e));break;default:p!==h&&Et(t,e,f,p,n,h)}}qg(t,s,o,l,u,d,r,i);return;case"select":p=s=o=f=null;for(r in a)if(l=a[r],a.hasOwnProperty(r)&&l!=null)switch(r){case"value":break;case"multiple":p=l;default:n.hasOwnProperty(r)||Et(t,e,r,null,n,l)}for(i in n)if(r=n[i],l=a[i],n.hasOwnProperty(i)&&(r!=null||l!=null))switch(i){case"value":r!==l&&(bt=!0),f=r;break;case"defaultValue":r!==l&&(bt=!0),o=r;break;case"multiple":r!==l&&(bt=!0),s=r;default:r!==l&&Et(t,e,i,r,n,l)}e=o,a=s,n=p,f!=null?Qo(t,!!a,f,!1):!!n!=!!a&&(e!=null?Qo(t,!!a,e,!0):Qo(t,!!a,a?[]:"",!1));return;case"textarea":p=f=null;for(o in a)if(i=a[o],a.hasOwnProperty(o)&&i!=null&&!n.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:Et(t,e,o,null,n,i)}for(s in n)if(i=n[s],r=a[s],n.hasOwnProperty(s)&&(i!=null||r!=null))switch(s){case"value":i!==r&&(bt=!0),f=i;break;case"defaultValue":i!==r&&(bt=!0),p=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(Me(91));break;default:i!==r&&Et(t,e,s,i,n,r)}_1(t,f,p);return;case"option":for(var v in a)f=a[v],a.hasOwnProperty(v)&&f!=null&&!n.hasOwnProperty(v)&&(v==="selected"?t.selected=!1:Et(t,e,v,null,n,f));for(l in n)f=n[l],p=a[l],n.hasOwnProperty(l)&&f!==p&&(f!=null||p!=null)&&(l==="selected"?(f!==p&&(bt=!0),t.selected=f&&typeof f!="function"&&typeof f!="symbol"):Et(t,e,l,f,n,p));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var _ in a)f=a[_],a.hasOwnProperty(_)&&f!=null&&!n.hasOwnProperty(_)&&Et(t,e,_,null,n,f);for(u in n)if(f=n[u],p=a[u],n.hasOwnProperty(u)&&f!==p&&(f!=null||p!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(Me(137,e));break;default:Et(t,e,u,f,n,p)}return;default:if(Z0(e)){for(var g in a)f=a[g],a.hasOwnProperty(g)&&f!==void 0&&!n.hasOwnProperty(g)&&D0(t,e,g,void 0,n,f);for(d in n)f=n[d],p=a[d],!n.hasOwnProperty(d)||f===p||f===void 0&&p===void 0||D0(t,e,d,f,n,p);return}}for(var c in a)f=a[c],a.hasOwnProperty(c)&&f!=null&&!n.hasOwnProperty(c)&&Et(t,e,c,null,n,f);for(h in n)f=n[h],p=a[h],!n.hasOwnProperty(h)||f===p||f==null&&p==null||Et(t,e,h,f,n,p)}function Ab(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function dE(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,a=performance.getEntriesByType("resource"),n=0;n<a.length;n++){var i=a[n],r=i.transferSize,s=i.initiatorType,o=i.duration;if(r&&o&&Ab(s)){for(s=0,o=i.responseEnd,n+=1;n<a.length;n++){var l=a[n],u=l.startTime;if(u>o)break;var d=l.transferSize,h=l.initiatorType;d&&Ab(h)&&(l=l.responseEnd,s+=d*(l<o?1:(o-u)/(l-u)))}if(--n,e+=8*(r+s)/(i.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var P0=null,N0=null;function tc(t){return t.nodeType===9?t:t.ownerDocument}function Eb(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function CM(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function LM(t,e,a,n){return a=tc(a).createElement(t),a[Ea]=n,a[ln]=e,Pa(a,t,e),Ma(a),a}function U0(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Eg=null;function fE(){var t=window.event;return t&&t.type==="popstate"?t===Eg?!1:(Eg=t,!0):(Eg=null,!1)}var Nx=typeof setTimeout=="function"?setTimeout:void 0,hE=typeof clearTimeout=="function"?clearTimeout:void 0,Ib=typeof Promise=="function"?Promise:void 0,Rb=typeof requestAnimationFrame=="function"?requestAnimationFrame:Nx,pE=typeof queueMicrotask=="function"?queueMicrotask:typeof Ib<"u"?function(t){return Ib.resolve(null).then(t).catch(mE)}:Nx;function mE(t){setTimeout(function(){throw t})}function Qr(t){return t==="head"}function Db(t,e){var a=e,n=0;do{var i=a.nextSibling;if(t.removeChild(a),i&&i.nodeType===8)if(a=i.data,a==="/$"||a==="/&"){if(n===0){t.removeChild(i),vl(e);return}n--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")n++;else if(a==="html")Rg(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Rg(a);for(var r=a.firstChild;r;){var s=r.nextSibling,o=r.nodeName;r[cc]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&r.rel.toLowerCase()==="stylesheet"||a.removeChild(r),r=s}}else a==="body"&&Rg(t.ownerDocument.body);a=i}while(a);vl(e)}function Pb(t,e){var a=t;t=0;do{var n=a.nextSibling;if(a.nodeType===1?e?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(e?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),n&&n.nodeType===8)if(a=n.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=n}while(a)}function AM(t,e,a){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(e=t.getClientRects(),e.length===1)var n=1;else for(var i=n=0;i<e.length;i++){var r=e[i];0<r.width&&0<r.height&&n++}n===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function EM(t,e){t=t.style,e=e.style;var a=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(a=e.display,t.display=a==null||typeof a=="boolean"?"":a,a=e.margin,a!=null?t.margin=a:(a=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function IM(t,e,a){return a=a.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function O0(t){var e=t.getBoundingClientRect(),a=getComputedStyle(t);return IM(e,a,t)}function gE(t){var e=t.getBoundingClientRect();e=new DOMRect(e.x+2e4,e.y+2e4,e.width,e.height);var a=getComputedStyle(t);return IM(e,a,t)}function xE(t){return t.documentElement.clientHeight}function vE(t){this.addEventListener("load",t),this.addEventListener("error",t)}function yE(t,e,a,n,i,r,s,o,l){var u=e.nodeType===9?e:e.ownerDocument;try{var d=u.startViewTransition({update:function(){var f=u.defaultView,p=f.navigation&&f.navigation.transition,v=u.fonts.status;n();var _=[];if(v==="loaded"&&(xE(u),u.fonts.status==="loading"&&_.push(u.fonts.ready)),v=_.length,t!==null)for(var g=t.suspenseyImages,c=0,m=0;m<g.length;m++){var x=g[m];if(!x.complete){var y=x.getBoundingClientRect();if(0<y.bottom&&0<y.right&&y.top<f.innerHeight&&y.left<f.innerWidth){if(c+=VM(x),c>Mf){_.length=v;break}x=new Promise(vE.bind(x)),_.push(x)}}}if(0<_.length)return f=Promise.race([Promise.all(_),new Promise(function(C){return setTimeout(C,500)})]).then(i,i),(p?Promise.allSettled([p.finished,f]):f).then(r,r);if(i(),p)return p.finished.then(r,r);r()},types:a});u.__reactViewTransition=d;var h=[];return d.ready.then(function(){for(var f=u.documentElement.getAnimations({subtree:!0}),p=0;p<f.length;p++){var v=f[p],_=v.effect,g=_.pseudoElement;if(g!=null&&g.startsWith("::view-transition")){h.push(v),v=_.getKeyframes();for(var c=g=void 0,m=!0,x=0;x<v.length;x++){var y=v[x],C=y.width;if(g===void 0)g=C;else if(g!==C){m=!1;break}if(C=y.height,c===void 0)c=C;else if(c!==C){m=!1;break}delete y.width,delete y.height,y.transform==="none"&&delete y.transform}m&&g!==void 0&&c!==void 0&&(_.setKeyframes(v),m=getComputedStyle(_.target,_.pseudoElement),m.width!==g||m.height!==c)&&(m=v[0],m.width=g,m.height=c,m=v[v.length-1],m.width=g,m.height=c,_.setKeyframes(v))}}s()},function(f){u.__reactViewTransition===d&&(u.__reactViewTransition=null);try{typeof f=="object"&&f!==null&&f.name==="InvalidStateError"&&(f.message==="View transition was skipped because document visibility state is hidden."||f.message==="Skipping view transition because document visibility state has become hidden."||f.message==="Skipping view transition because viewport size changed."||f.message==="Transition was aborted because of invalid state")&&(f=null),f!==null&&l(f)}finally{n(),i(),s()}}),d.finished.finally(function(){for(var f=0;f<h.length;f++)h[f].cancel();u.__reactViewTransition===d&&(u.__reactViewTransition=null),o()}),d}catch{return n(),i(),s(),null}}function Os(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}Os.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:Ft({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)};Os.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,a=t.getAnimations({subtree:!0}),n=[],i=0;i<a.length;i++){var r=a[i].effect;r!==null&&r.target===t&&r.pseudoElement===e&&n.push(a[i])}return n};Os.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function RM(t){return{name:t,group:new Os("group",t),imagePair:new Os("image-pair",t),old:new Os("old",t),new:new Os("new",t)}}function Tn(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}Tn.prototype.addEventListener=function(t,e,a){var n=null,i=null;if(!(a!=null&&typeof a!="boolean"&&(n=a.signal||null,n!==null&&n.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var r=this._eventListeners;if(DM(r,t,e,a)===-1){var s=this,o=e;a!=null&&typeof a!="boolean"&&a.once===!0&&(o=function(l){s.removeEventListener(t,e,a),typeof e=="function"?e.call(this,l):e.handleEvent(l)}),n!==null&&(i=s.removeEventListener.bind(s,t,e,a),n.addEventListener("abort",i,{once:!0}),i=n.removeEventListener.bind(n,"abort",i)),n=pl(a),r.push({type:t,listener:e,optionsOrUseCapture:a,attachedListener:o,cleanup:i}),on(this._fragmentFiber.child,!1,_E,t,o,n)}this._eventListeners=r}};function _E(t,e,a,n){return ma(t).addEventListener(e,a,n),!1}Tn.prototype.removeEventListener=function(t,e,a){var n=this._eventListeners;if(n!==null&&(e=DM(n,t,e,a),e!==-1)){var i=n[e];a=i.attachedListener;var r=i.cleanup;i=pl(i.optionsOrUseCapture),on(this._fragmentFiber.child,!1,bE,t,a,i),n.splice(e,1),r!==null&&r()}};function bE(t,e,a,n){return ma(t).removeEventListener(e,a,n),!1}function pl(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Nb(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function DM(t,e,a,n){if(t.length===0)return-1;n=Nb(n);for(var i=0;i<t.length;i++){var r=t[i];if(r.type===e&&r.listener===a&&Nb(r.optionsOrUseCapture)===n)return i}return-1}Tn.prototype.dispatchEvent=function(t){var e=Js(this._fragmentFiber);if(e===null)return!0;e=ma(e);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var n=e.nodeType===9?e.createComment(""):document.createTextNode("");if(a)for(var i=0;i<a.length;i++){var r=a[i];n.addEventListener(r.type,r.attachedListener,pl(r.optionsOrUseCapture))}if(e.appendChild(n),t=n.dispatchEvent(t),a)for(i=0;i<a.length;i++)r=a[i],n.removeEventListener(r.type,r.attachedListener,pl(r.optionsOrUseCapture));return e.removeChild(n),t}return e.dispatchEvent(t)};Tn.prototype.focus=function(t){on(this._fragmentFiber.child,!0,PM,t,void 0,void 0)};function PM(t,e){return t.tag===6?!1:(t=ma(t),PE(t,e))}Tn.prototype.focusLast=function(t){var e=[];on(this._fragmentFiber.child,!0,Ux,e,void 0,void 0);for(var a=e.length-1;0<=a&&!PM(e[a],t);a--);};function Ux(t,e){return e.push(t),!1}Tn.prototype.blur=function(){var t=Js(this._fragmentFiber);t!==null&&(t=ma(t),t=tc(t).activeElement,t!==null&&on(this._fragmentFiber.child,!1,SE,t,void 0,void 0))};function SE(t,e){return t.tag===6?!1:(t=ma(t),t===e||t.contains(e)?(e.blur(),!0):!1)}Tn.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),on(this._fragmentFiber.child,!1,ME,t,void 0,void 0)};function ME(t,e){return t.tag===6||(t=ma(t),e.observe(t)),!1}Tn.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),on(this._fragmentFiber.child,!1,wE,t,void 0,void 0);for(var a=e=0;a<Kn.length;a++){var n=Kn[a];n.fragmentInstance===this&&n.observer===t?t.unobserve(n.instance):Kn[e++]=n}Kn.length=e}};function wE(t,e){return t.tag===6||(t=ma(t),e.unobserve(t)),!1}var Kn=[],Ig=!1;function TE(t,e,a){Kn.push({fragmentInstance:t,observer:e,instance:a}),Ig||(Ig=!0,NE(function(){Ig=!1;var n=Kn;Kn=[];for(var i=0;i<n.length;i++){var r=n[i];r.observer.unobserve(r.instance)}}))}Tn.prototype.getClientRects=function(){var t=[];return on(this._fragmentFiber.child,!1,CE,t,void 0,void 0),t};function CE(t,e){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),e.push.apply(e,a.getClientRects())}else t=ma(t),e.push.apply(e,t.getClientRects());return!1}Tn.prototype.getRootNode=function(t){var e=Js(this._fragmentFiber);return e===null?this:ma(e).getRootNode(t)};Tn.prototype.compareDocumentPosition=function(t){var e=Js(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];on(this._fragmentFiber.child,!1,Ux,a,void 0,void 0);var n=ma(e);if(a.length===0){if(a=n,h_(this._fragmentFiber)){e:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break e}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(a=e)}e=this._fragmentFiber;var i=n=a.compareDocumentPosition(t);return a===t?i=Node.DOCUMENT_POSITION_CONTAINS:n&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=t1(e)[1],a===null?i=Node.DOCUMENT_POSITION_PRECEDING:(t=ma(a).compareDocumentPosition(t),i=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=ma(a[0]),i=ma(a[a.length-1]);var r=h_(this._fragmentFiber)?e.parentElement:n;if(r==null)return Node.DOCUMENT_POSITION_DISCONNECTED;n=r.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,r=r.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var s=e.compareDocumentPosition(t),o=i.compareDocumentPosition(t),l=s&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=n&&r&&s&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,e=n&&e===t||r&&i===t||l||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!n&&e===t||!r&&i===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:s,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||LE(e,this._fragmentFiber,a[0],a[a.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function LE(t,e,a,n,i){var r=Us(i);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!r)e:{for(;r!==null;){if(r.tag===7&&(r===e||r.alternate===e)){a=!0;break e}r=r.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(r===null)return r=i.ownerDocument,i===r||i===r.documentElement||i===r.body;e:{for(r=e,e=Js(e);r!==null;){if(!(r.tag!==5&&r.tag!==3&&r.tag!==27||r!==e&&r.alternate!==e)){r=!0;break e}r=r.return}r=!1}return r}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!r)&&!(e=r===a)&&(e=Pg(a,r,p_),e===null?e=!1:(on(e,!0,nL,r,a),r=Fo,Fo=null,e=r!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!r)&&!(e=r===n)&&(e=Pg(n,r,p_),e===null?e=!1:(on(e,!0,iL,r,n),r=Fo,Dg=Fo=null,e=r!==null)),e):!1}function Ub(t,e){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}Tn.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(Me(566));var e=[];on(this._fragmentFiber.child,!1,Ux,e,void 0,void 0);var a=t!==!1;if(e.length===0){var n=t1(this._fragmentFiber);if(n=a?n[1]||n[0]||Js(this._fragmentFiber):n[0]||n[1],n===null)return;if(n.tag===6){t=ma(n),Ub(t,a);return}if(n=ma(n),n.nodeType!==9){if(n.nodeType===11){a="host"in n?n.host:null,a!==null&&a.scrollIntoView(t);return}n.scrollIntoView(t)}}for(n=a?e.length-1:0;n!==(a?-1:e.length);){var i=e[n];i.tag===6?(i=ma(i),Ub(i,a)):ma(i).scrollIntoView(t),n+=a?-1:1}};function AE(t,e){return t=ma(t),NM(t,e),!1}function NM(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function UM(t,e){var a=e._eventListeners;if(a!==null)for(var n=0;n<a.length;n++){var i=a[n];t.addEventListener(i.type,i.attachedListener,pl(i.optionsOrUseCapture))}t.nodeType!==3&&(a=e._observers,a!==null&&a.forEach(function(r){for(var s=0,o=0;o<Kn.length;o++){var l=Kn[o];(l.fragmentInstance!==e||l.observer!==r||l.instance!==t)&&(Kn[s++]=l)}Kn.length=s,r.observe(t)}),NM(t,e))}function EE(t,e){var a=e._eventListeners;if(a!==null)for(var n=0;n<a.length;n++){var i=a[n];t.removeEventListener(i.type,i.attachedListener,pl(i.optionsOrUseCapture))}t.nodeType!==3&&(a=e._observers,a!==null&&a.forEach(function(r){typeof r.rootMargin=="string"?TE(e,r,t):r.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function B0(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var a=e;switch(e=e.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":B0(a),ah(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function IE(t,e,a,n){for(;t.nodeType===1;){var i=a;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!n&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(n){if(!t[cc])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(r=t.getAttribute("rel"),r==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(r!==i.rel||t.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||t.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||t.getAttribute("title")!==(i.title==null?null:i.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(r=t.getAttribute("src"),(r!==(i.src==null?null:i.src)||t.getAttribute("type")!==(i.type==null?null:i.type)||t.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&r&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var r=i.name==null?null:""+i.name;if(i.type==="hidden"&&t.getAttribute("name")===r)return t}else return t;if(t=kn(t.nextSibling),t===null)break}return null}function RE(t,e,a){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=kn(t.nextSibling),t===null))return null;return t}function OM(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=kn(t.nextSibling),t===null))return null;return t}function F0(t){return t.data==="$?"||t.data==="$~"}function Ox(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function DE(t,e){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||a.readyState!=="loading")e();else{var n=function(){e(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),t._reactRetry=n}}function kn(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var k0=null;function Ob(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(e===0)return kn(t.nextSibling);e--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||e++}t=t.nextSibling}return null}function Bb(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(e===0)return t;e--}else a!=="/$"&&a!=="/&"||e++}t=t.previousSibling}return null}function PE(t,e){function a(){n=!0}if(t.ownerDocument.activeElement===t)return!0;var n=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return n}function NE(t){Rb(function(){Rb(function(e){return t(e)})})}function BM(t,e,a){switch(e=tc(a),t){case"html":if(t=e.documentElement,!t)throw Error(Me(452));return t;case"head":if(t=e.head,!t)throw Error(Me(453));return t;case"body":if(t=e.body,!t)throw Error(Me(454));return t;default:throw Error(Me(451))}}function FM(t,e,a){for(var n in a){var i=a[n];a.hasOwnProperty(n)&&i!=null&&Et(t,e,n,null,uE,i)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===yi&&(t.onclick=null),ah(t)}function Rg(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);ah(t)}var zn=new Map,Fb=new Set;function ac(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var ir=Tt.d;Tt.d={f:UE,r:OE,D:BE,C:FE,L:kE,m:zE,X:VE,S:HE,M:GE};function UE(){var t=ir.f(),e=gh();return t||e}function OE(t){var e=_l(t);e!==null&&e.tag===5&&e.type==="form"?SS(e):ir.r(t)}var wl=typeof document>"u"?null:document;function kM(t,e,a){var n=wl;if(n&&typeof e=="string"&&e){var i=On(e);i='link[rel="'+t+'"][href="'+i+'"]',typeof a=="string"&&(i+='[crossorigin="'+a+'"]'),Fb.has(i)||(Fb.add(i),t={rel:t,crossOrigin:a,href:e},n.querySelector(i)===null&&(e=n.createElement("link"),Pa(e,"link",t),Ma(e),n.head.appendChild(e)))}}function BE(t){ir.D(t),kM("dns-prefetch",t,null)}function FE(t,e){ir.C(t,e),kM("preconnect",t,e)}function kE(t,e,a){ir.L(t,e,a);var n=wl;if(n&&t&&e){var i='link[rel="preload"][as="'+On(e)+'"]';e==="image"&&a&&a.imageSrcSet?(i+='[imagesrcset="'+On(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(i+='[imagesizes="'+On(a.imageSizes)+'"]')):i+='[href="'+On(t)+'"]';var r=i;switch(e){case"style":r=ml(t);break;case"script":r=Tl(t)}if(!(zn.has(r)||(t=Ft({rel:"preload",href:e==="image"&&a&&a.imageSrcSet?void 0:t,as:e},a),zn.set(r,t),n.querySelector(i)!==null||e==="style"&&n.querySelector(gc(r))||e==="script"&&n.querySelector(xc(r))))){var s=n.createElement("link");Pa(s,"link",t),e==="style"&&(s[If]=!0,s.onload=s.onerror=function(){p1(s)}),Ma(s),n.head.appendChild(s)}}}function zE(t,e){ir.m(t,e);var a=wl;if(a&&t){var n=e&&typeof e.as=="string"?e.as:"script",i='link[rel="modulepreload"][as="'+On(n)+'"][href="'+On(t)+'"]',r=i;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=Tl(t)}if(!zn.has(r)&&(t=Ft({rel:"modulepreload",href:t},e),zn.set(r,t),a.querySelector(i)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(xc(r)))return}n=a.createElement("link"),Pa(n,"link",t),Ma(n),a.head.appendChild(n)}}}function HE(t,e,a){ir.S(t,e,a);var n=wl;if(n&&t){var i=Jo(n).hoistableStyles,r=ml(t);e=e||"default";var s=i.get(r);if(!s){var o={loading:0,preload:null};if(s=n.querySelector(gc(r)))o.loading=5;else{t=Ft({rel:"stylesheet",href:t,"data-precedence":e},a),(a=zn.get(r))&&Bx(t,a);var l=s=n.createElement("link");Ma(l),Pa(l,"link",t),l._p=new Promise(function(u,d){l.onload=u,l.onerror=d}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,bf(s,e,n)}s={type:"stylesheet",instance:s,count:1,state:o},i.set(r,s)}}}function VE(t,e){ir.X(t,e);var a=wl;if(a&&t){var n=Jo(a).hoistableScripts,i=Tl(t),r=n.get(i);r||(r=a.querySelector(xc(i)),r||(t=Ft({src:t,async:!0},e),(e=zn.get(i))&&Fx(t,e),r=a.createElement("script"),Ma(r),Pa(r,"link",t),a.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},n.set(i,r))}}function GE(t,e){ir.M(t,e);var a=wl;if(a&&t){var n=Jo(a).hoistableScripts,i=Tl(t),r=n.get(i);r||(r=a.querySelector(xc(i)),r||(t=Ft({src:t,async:!0,type:"module"},e),(e=zn.get(i))&&Fx(t,e),r=a.createElement("script"),Ma(r),Pa(r,"link",t),a.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},n.set(i,r))}}function kb(t,e,a,n){var i=(i=Ur.current)?ac(i):null;if(!i)throw Error(Me(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=ml(a.href),e=Jo(i).hoistableStyles,n=e.get(a),n||(n={type:"style",instance:null,count:0,state:null},e.set(a,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=ml(a.href);var r=Jo(i).hoistableStyles,s=r.get(t);if(s||(i=i.ownerDocument||i,s={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(t,s),(r=i.querySelector(gc(t)))?r._p||(s.instance=r,s.state.loading=5):(r=zn.get(t),r||(r={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},zn.set(t,r)),qE(i,t,r,s.state))),e&&n===null)throw Error(Me(528,""));return s}if(e&&n!==null)throw Error(Me(529,""));return null;case"script":return e=a.async,a=a.src,typeof a=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(a=Tl(a),e=Jo(i).hoistableScripts,n=e.get(a),n||(n={type:"script",instance:null,count:0,state:null},e.set(a,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(Me(444,t))}}function ml(t){return'href="'+On(t)+'"'}function gc(t){return'link[rel="stylesheet"]['+t+"]"}function zM(t){return Ft({},t,{"data-precedence":t.precedence,precedence:null})}function qE(t,e,a,n){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[If]!==!0){n.loading=1;return}}else e=t.createElement("link"),e[If]=!0,e.onload=e.onerror=p1.bind(null,e),Pa(e,"link",a),Ma(e),t.head.appendChild(e);n.preload=e,e.addEventListener("load",function(){return n.loading|=1}),e.addEventListener("error",function(){return n.loading|=2})}function Tl(t){return'[src="'+On(t)+'"]'}function xc(t){return"script[async]"+t}function zb(t,e,a){if(e.count++,e.instance===null)switch(e.type){case"style":var n=t.querySelector('style[data-href~="'+On(a.href)+'"]');if(n)return e.instance=n,Ma(n),n;var i=Ft({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(t.ownerDocument||t).createElement("style"),Ma(n),Pa(n,"style",i),bf(n,a.precedence,t),e.instance=n;case"stylesheet":i=ml(a.href);var r=t.querySelector(gc(i));if(r)return e.state.loading|=4,e.instance=r,Ma(r),r;n=zM(a),(i=zn.get(i))&&Bx(n,i),r=(t.ownerDocument||t).createElement("link"),Ma(r);var s=r;return s._p=new Promise(function(o,l){s.onload=o,s.onerror=l}),Pa(r,"link",n),e.state.loading|=4,bf(r,a.precedence,t),e.instance=r;case"script":return r=Tl(a.src),(i=t.querySelector(xc(r)))?(e.instance=i,Ma(i),i):(n=a,(i=zn.get(r))&&(n=Ft({},a),Fx(n,i)),t=t.ownerDocument||t,i=t.createElement("script"),Ma(i),Pa(i,"link",n),t.head.appendChild(i),e.instance=i);case"void":return null;default:throw Error(Me(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(n=e.instance,e.state.loading|=4,bf(n,a.precedence,t));return e.instance}function bf(t,e,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=n.length?n[n.length-1]:null,r=i,s=0;s<n.length;s++){var o=n[s];if(o.dataset.precedence===e)r=o;else if(r!==i)break}r?r.parentNode.insertBefore(t,r.nextSibling):(e=a.nodeType===9?a.head:a,e.insertBefore(t,e.firstChild))}function Bx(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function Fx(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Sf=null;function Hb(t,e,a){if(Sf===null){var n=new Map,i=Sf=new Map;i.set(a,n)}else i=Sf,n=i.get(a),n||(n=new Map,i.set(a,n));if(n.has(t))return n;for(n.set(t,null),a=a.getElementsByTagName(t),i=0;i<a.length;i++){var r=a[i];if(!(r[cc]||r[Ea]||t==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var s=r.getAttribute(e)||"";s=t+s;var o=n.get(s);o?o.push(r):n.set(s,[r])}}return n}function z0(t,e,a){t=t.ownerDocument||t,t.head.insertBefore(a,e==="title"?t.querySelector("head > title"):null)}function XE(t,e,a){if(a===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(t=e.disabled,typeof e.precedence=="string"&&t==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function Vb(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function HM(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function VM(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Gb(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=VM(e),t.suspenseyImages.push(e)),t=ZE.bind(t),e.decode().then(t,t))}function WE(t,e,a,n){if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var i=ml(n.href),r=e.querySelector(gc(i));if(r){e=r._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=nc.bind(t),e.then(t,t)),a.state.loading|=4,a.instance=r,Ma(r);return}r=e.ownerDocument||e,n=zM(n),(i=zn.get(i))&&Bx(n,i),r=r.createElement("link"),Ma(r);var s=r;s._p=new Promise(function(o,l){s.onload=o,s.onerror=l}),Pa(r,"link",n),a.instance=r}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,e),(e=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=nc.bind(t),e.addEventListener("load",a),e.addEventListener("error",a))}}var Mf=0;function YE(t,e){return t.stylesheets&&t.count===0&&wf(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var n=setTimeout(function(){if(t.stylesheets&&wf(t,t.stylesheets),t.unsuspend){var r=t.unsuspend;t.unsuspend=null,r()}},6e4+e);0<t.imgBytes&&Mf===0&&(Mf=62500*dE());var i=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&wf(t,t.stylesheets),t.unsuspend)){var r=t.unsuspend;t.unsuspend=null,r()}},(t.imgBytes>Mf?50:800)+e);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(n),clearTimeout(i)}}:null}function GM(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)wf(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function nc(){this.count--,GM(this)}function ZE(){this.imgCount--,GM(this)}var $f=null;function wf(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,$f=new Map,e.forEach(KE,t),$f=null,nc.call(t))}function KE(t,e){if(!(e.state.loading&4)){var a=$f.get(t);if(a)var n=a.get(null);else{a=new Map,$f.set(t,a);for(var i=t.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<i.length;r++){var s=i[r];(s.nodeName==="LINK"||s.getAttribute("media")!=="not all")&&(a.set(s.dataset.precedence,s),n=s)}n&&a.set(null,n)}i=e.instance,s=i.getAttribute("data-precedence"),r=a.get(s)||n,r===n&&a.set(null,i),a.set(s,i),this.count++,n=nc.bind(this),i.addEventListener("load",n),i.addEventListener("error",n),r?r.parentNode.insertBefore(i,r.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(i,t.firstChild)),e.state.loading|=4}}var gl={$$typeof:vi,Provider:null,Consumer:null,_currentValue:Bs,_currentValue2:Bs,_threadCount:0};function JE(t,e,a,n,i,r,s,o,l){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=rg(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=rg(0),this.hiddenUpdates=rg(null),this.identifierPrefix=n,this.onUncaughtError=i,this.onCaughtError=r,this.onRecoverableError=s,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.transitionTypes=null,this.incompleteTransitions=new Map}function qM(t,e,a,n,i,r,s,o,l,u,d,h){return t=new JE(t,e,a,s,l,u,d,h,o),e=1,r===!0&&(e|=24),r=rn(3,null,null,e),t.current=r,r.stateNode=t,e=ix(),e.refCount++,t.pooledCache=e,e.refCount++,r.memoizedState={element:n,isDehydrated:a,cache:e},ox(r),t}function XM(t){return t?(t=Wo,t):Wo}function WM(t,e,a,n,i,r){i=XM(i),n.context===null?n.context=i:n.pendingContext=i,n=Br(e),n.payload={element:a},r=r===void 0?null:r,r!==null&&(n.callback=r),a=Fr(t,n,e),a!==null&&(sn(a,t,e),Uu(a,t,e))}function qb(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<e?a:e}}function kx(t,e){qb(t,e),(t=t.alternate)&&qb(t,e)}function YM(t){if(t.tag===13||t.tag===31){var e=$s(t,67108864);e!==null&&sn(e,t,67108864),kx(t,67108864)}}function Xb(t){if(t.tag===13||t.tag===31){var e=Mn();e=W0(e);var a=$s(t,e);a!==null&&sn(a,t,e),kx(t,e)}}var xl=!0;function QE(t,e,a,n){var i=je.T;je.T=null;var r=Tt.p;try{Tt.p=2,zx(t,e,a,n)}finally{Tt.p=r,je.T=i}}function jE(t,e,a,n){var i=je.T;je.T=null;var r=Tt.p;try{Tt.p=8,zx(t,e,a,n)}finally{Tt.p=r,je.T=i}}function zx(t,e,a,n){if(xl){var i=H0(n);if(i===null)Ag(t,e,n,eh,a),Wb(t,n);else if(eI(i,t,e,a,n))n.stopPropagation();else if(Wb(t,n),e&4&&-1<$E.indexOf(t)){for(;i!==null;){var r=_l(i);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var s=Ds(r.pendingLanes);if(s!==0){var o=r;for(o.pendingLanes|=2,o.entangledLanes|=2;s;){var l=1<<31-Sn(s);o.entanglements[1]|=l,s&=~l}Ci(r),(wt&6)===0&&(Zf=_n()+500,mc(0,!1))}}break;case 31:case 13:o=$s(r,2),o!==null&&sn(o,r,2),gh(),kx(r,2)}if(r=H0(n),r===null&&Ag(t,e,n,eh,a),r===i)break;i=r}i!==null&&n.stopPropagation()}else Ag(t,e,n,null,a)}}function H0(t){return t=K0(t),Hx(t)}var eh=null;function Hx(t){if(eh=null,t=Us(t),t!==null){var e=sc(t);if(e===null)t=null;else{var a=e.tag;if(a===13){if(t=jb(e),t!==null)return t;t=null}else if(a===31){if(t=$b(e),t!==null)return t;t=null}else if(a===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return eh=t,null}function ZM(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(hL()){case r1:return 2;case s1:return 8;case Ef:case pL:return 32;case o1:return 268435456;default:return 32}default:return 32}}var V0=!1,Vr=null,Gr=null,qr=null,ic=new Map,rc=new Map,Ar=[],$E="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Wb(t,e){switch(t){case"focusin":case"focusout":Vr=null;break;case"dragenter":case"dragleave":Gr=null;break;case"mouseover":case"mouseout":qr=null;break;case"pointerover":case"pointerout":ic.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":rc.delete(e.pointerId)}}function wu(t,e,a,n,i,r){return t===null||t.nativeEvent!==r?(t={blockedOn:e,domEventName:a,eventSystemFlags:n,nativeEvent:r,targetContainers:[i]},e!==null&&(e=_l(e),e!==null&&YM(e)),t):(t.eventSystemFlags|=n,e=t.targetContainers,i!==null&&e.indexOf(i)===-1&&e.push(i),t)}function eI(t,e,a,n,i){switch(e){case"focusin":return Vr=wu(Vr,t,e,a,n,i),!0;case"dragenter":return Gr=wu(Gr,t,e,a,n,i),!0;case"mouseover":return qr=wu(qr,t,e,a,n,i),!0;case"pointerover":var r=i.pointerId;return ic.set(r,wu(ic.get(r)||null,t,e,a,n,i)),!0;case"gotpointercapture":return r=i.pointerId,rc.set(r,wu(rc.get(r)||null,t,e,a,n,i)),!0}return!1}function KM(t){var e=Us(t.target);if(e!==null){var a=sc(e);if(a!==null){if(e=a.tag,e===13){if(e=jb(a),e!==null){t.blockedOn=e,v_(t.priority,function(){Xb(a)});return}}else if(e===31){if(e=$b(a),e!==null){t.blockedOn=e,v_(t.priority,function(){Xb(a)});return}}else if(e===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Tf(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var a=H0(t.nativeEvent);if(a===null){a=t.nativeEvent;var n=new a.constructor(a.type,a);Xg=n,a.target.dispatchEvent(n),Xg=null}else return e=_l(a),e!==null&&YM(e),t.blockedOn=a,!1;e.shift()}return!0}function Yb(t,e,a){Tf(t)&&a.delete(e)}function tI(){V0=!1,Vr!==null&&Tf(Vr)&&(Vr=null),Gr!==null&&Tf(Gr)&&(Gr=null),qr!==null&&Tf(qr)&&(qr=null),ic.forEach(Yb),rc.forEach(Yb)}function rf(t,e){t.blockedOn===e&&(t.blockedOn=null,V0||(V0=!0,ga.unstable_scheduleCallback(ga.unstable_NormalPriority,tI)))}var sf=null;function Zb(t){sf!==t&&(sf=t,ga.unstable_scheduleCallback(ga.unstable_NormalPriority,function(){sf===t&&(sf=null);for(var e=0;e<t.length;e+=3){var a=t[e],n=t[e+1],i=t[e+2];if(typeof n!="function"){if(Hx(n||a)===null)continue;break}var r=_l(a);r!==null&&(t.splice(e,3),e-=3,o0(r,{pending:!0,data:i,method:a.method,action:n},n,i))}}))}function vl(t){function e(l){return rf(l,t)}Vr!==null&&rf(Vr,t),Gr!==null&&rf(Gr,t),qr!==null&&rf(qr,t),ic.forEach(e),rc.forEach(e);for(var a=0;a<Ar.length;a++){var n=Ar[a];n.blockedOn===t&&(n.blockedOn=null)}for(;0<Ar.length&&(a=Ar[0],a.blockedOn===null);)KM(a),a.blockedOn===null&&Ar.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var i=a[n],r=a[n+1],s=i[ln]||null;if(typeof r=="function")s||Zb(a);else if(s){var o=null;if(r&&r.hasAttribute("formAction")){if(i=r,s=r[ln]||null)o=s.formAction;else if(Hx(i)!==null)continue}else o=s.action;typeof o=="function"?a[n+1]=o:(a.splice(n,3),n-=3),Zb(a)}}}function JM(){function t(r){r.canIntercept&&r.info==="react-transition"&&r.intercept({handler:function(){return new Promise(function(s){return i=s})},focusReset:"manual",scroll:"manual"})}function e(){i!==null&&(i(),i=null),n||setTimeout(a,20)}function a(){if(!n&&!navigation.transition){var r=navigation.currentEntry;r&&r.url!=null&&navigation.navigate(r.url,{state:r.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,i=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(a,100),function(){n=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),i!==null&&(i(),i=null)}}}function Vx(t){this._internalRoot=t}yh.prototype.render=Vx.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(Me(409));var a=e.current,n=Mn();WM(a,n,t,e,null,null)};yh.prototype.unmount=Vx.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;WM(t.current,2,null,t,null,null),gh(),e[yl]=null}};function yh(t){this._internalRoot=t}yh.prototype.unstable_scheduleHydration=function(t){if(t){var e=h1();t={blockedOn:null,target:t,priority:e};for(var a=0;a<Ar.length&&e!==0&&e<Ar[a].priority;a++);Ar.splice(a,0,t),a===0&&KM(t)}};var Kb=Jb.version;if(Kb!=="19.3.1")throw Error(Me(527,Kb,"19.3.1"));Tt.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(Me(188)):(t=Object.keys(t).join(","),Error(Me(268,t)));return t=aL(e),t=t!==null?e1(t):null,t=t===null?null:t.stateNode,t};var aI={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:je,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Tu=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Tu.isDisabled&&Tu.supportsFiber))try{oc=Tu.inject(aI),bn=Tu}catch{}var Tu;_h.createRoot=function(t,e){if(!Qb(t))throw Error(Me(299));var a=!1,n="",i=IS,r=RS,s=DS;return e!=null&&(e.unstable_strictMode===!0&&(a=!0),e.identifierPrefix!==void 0&&(n=e.identifierPrefix),e.onUncaughtError!==void 0&&(i=e.onUncaughtError),e.onCaughtError!==void 0&&(r=e.onCaughtError),e.onRecoverableError!==void 0&&(s=e.onRecoverableError)),e=qM(t,1,!1,null,null,a,n,null,i,r,s,JM),t[yl]=e.current,Px(t),new Vx(e)};_h.hydrateRoot=function(t,e,a){if(!Qb(t))throw Error(Me(299));var n=!1,i="",r=IS,s=RS,o=DS,l=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(i=a.identifierPrefix),a.onUncaughtError!==void 0&&(r=a.onUncaughtError),a.onCaughtError!==void 0&&(s=a.onCaughtError),a.onRecoverableError!==void 0&&(o=a.onRecoverableError),a.formState!==void 0&&(l=a.formState)),e=qM(t,1,!0,e,a??null,n,i,l,r,s,o,JM),e.context=XM(null),a=e.current,n=Mn(),n=W0(n),i=Br(n),i.callback=null,Fr(a,i,n),a=n,e.current.lanes=a,uc(e,a),Ci(e),t[yl]=e.current,Px(t),new yh(e)};_h.version="19.3.1"});var ew=di((LO,$M)=>{"use strict";function jM(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(jM)}catch(t){console.error(t)}}jM(),$M.exports=QM()});var xw=di(Oh=>{"use strict";var HI=Symbol.for("react.transitional.element"),VI=Symbol.for("react.fragment");function gw(t,e,a){var n=null;if(a!==void 0&&(n=""+a),e.key!==void 0&&(n=""+e.key),"key"in e){a={};for(var i in e)i!=="key"&&(a[i]=e[i])}else a=e;return e=a.ref,{$$typeof:HI,type:t,key:n,ref:e!==void 0?e:null,props:a}}Oh.Fragment=VI;Oh.jsx=gw;Oh.jsxs=gw});var kt=di((JB,vw)=>{"use strict";vw.exports=xw()});var TH=at(ua(),1),x2=at(ew(),1);var Xn=at(ua(),1);var pI=at(ua(),1);var Li=!0;var tw=globalThis.process?.env?.NODE_ENV,nI=tw&&!tw.toLowerCase().startsWith("prod");var iI=String.raw,qx=String.raw,aw=Li&&(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0})(),nw=Li&&typeof CSS<"u"&&CSS.supports&&CSS.supports("line-height","mod(1,1)"),wh=Li&&typeof matchMedia<"u"?matchMedia("(prefers-reduced-motion: reduce)"):null,yc="--_number-flow-d-opacity",Th="--_number-flow-d-width",vc="--_number-flow-dx",Ch="--_number-flow-d",iw=(()=>{try{return CSS.registerProperty({name:yc,syntax:"<number>",inherits:!1,initialValue:"0"}),CSS.registerProperty({name:vc,syntax:"<length>",inherits:!0,initialValue:"0px"}),CSS.registerProperty({name:Th,syntax:"<number>",inherits:!1,initialValue:"0"}),CSS.registerProperty({name:Ch,syntax:"<number>",inherits:!0,initialValue:"0"}),!0}catch{return!1}})(),Mh="round(nearest, calc(var(--number-flow-mask-height, 0.25em) / 2), 1px)",jr=`calc(${Mh} * 2)`,Gx="var(--number-flow-mask-width, 0.5em)",to=`calc(${Gx} / var(--scale-x))`,bh="#000 0, transparent 71%",Lh=qx`:host{display:inline-block;direction:ltr;white-space:nowrap;isolation:isolate;line-height:1}.number,.number__inner{display:inline-block;transform-origin:left top}:host([data-will-change]) :is(.number,.number__inner,.section,.digit,.digit__num,.symbol){will-change:transform}.number{--scale-x:calc(1 + var(${Th}) / var(--width));transform:translateX(var(${vc})) scaleX(var(--scale-x));margin:0 calc(-1 * ${Gx});position:relative;-webkit-mask-image:linear-gradient(to right,transparent 0,#000 ${to},#000 calc(100% - ${to}),transparent ),linear-gradient(to bottom,transparent 0,#000 ${jr},#000 calc(100% - ${jr}),transparent 100% ),radial-gradient(at bottom right,${bh}),radial-gradient(at bottom left,${bh}),radial-gradient(at top left,${bh}),radial-gradient(at top right,${bh});-webkit-mask-size:100% calc(100% - ${jr} * 2),calc(100% - ${to} * 2) 100%,${to} ${jr},${to} ${jr},${to} ${jr},${to} ${jr};-webkit-mask-position:center,center,top left,top right,bottom right,bottom left;-webkit-mask-repeat:no-repeat}.number__inner{padding:${Mh} ${Gx};transform:scaleX(calc(1 / var(--scale-x))) translateX(calc(-1 * var(${vc})))}:host > :not(.number){z-index:5}.section,.symbol{display:inline-block;position:relative;isolation:isolate}.section::after{content:'\200b';display:inline-block}.section--justify-left{transform-origin:center left}.section--justify-right{transform-origin:center right}.section > [inert],.symbol > [inert]{margin:0 !important;position:absolute !important;z-index:-1}.digit{display:inline-block;position:relative;--c:var(--current) + var(${Ch})}.digit__num,.number .section::after{padding:${Mh} 0}.digit__num{display:inline-block;--offset-raw:mod(var(--length) + var(--n) - mod(var(--c),var(--length)),var(--length));--offset:calc( var(--offset-raw) - var(--length) * round(down,var(--offset-raw) / (var(--length) / 2),1) );--y:clamp(-100%,var(--offset) * 100%,100%);transform:translateY(var(--y))}.digit__num[inert]{position:absolute;top:0;left:50%;transform:translateX(-50%) translateY(var(--y))}.digit:not(.is-spinning) .digit__num[inert]{display:none}.symbol__value{display:inline-block;mix-blend-mode:plus-lighter;white-space:pre}.section--justify-left .symbol > [inert]{left:0}.section--justify-right .symbol > [inert]{right:0}.animate-presence{opacity:calc(1 + var(${yc}))}`,rw=Li&&typeof HTMLElement<"u"?HTMLElement:class{},Xx=qx`:host{display:inline-block;direction:ltr;white-space:nowrap;line-height:1}span{display:inline-block}:host([data-will-change]) span{will-change:transform}.number,.digit{padding:${Mh} 0}.symbol{white-space:pre}`,rI=t=>`<span class="${t.type==="integer"||t.type==="fraction"?"digit":"symbol"}" part="${t.type==="integer"||t.type==="fraction"?`digit ${t.type}-digit`:`symbol ${t.type}`}">${t.value}</span>`,Sh=(t,e)=>`<span part="${e}">${t.reduce((a,n)=>a+rI(n),"")}</span>`,Wx=(t="")=>qx`:where(number-flow${t}){line-height:1}number-flow${t} > span{font-kerning:none;display:inline-block;padding:${jr} 0}`,Yx=(t,{nonce:e,elementSuffix:a}={})=>iI`<template shadowroot="open" shadowrootmode="open"
			><style${e?` nonce="${e}"`:""}>${Xx}</style
			><span role="img" aria-label="${t.valueAsString}"
				>${Sh(t.pre,"left")}<span part="number" class="number"
					>${Sh(t.integer,"integer")}${Sh(t.fraction,"fraction")}</span
				>${Sh(t.post,"right")}</span
			></template
		><style${e?` nonce="${e}"`:""}>${Wx(a)}</style
		><span>${t.valueAsString}</span>`;var $r=(t,e,a)=>{let n=document.createElement(t),[i,r]=Array.isArray(e)?[void 0,e]:[e,a];return i&&Object.assign(n,i),r?.forEach(s=>n.appendChild(s)),n},sI=(t,e)=>{var a;return e==="left"?t.offsetLeft:(((a=t.offsetParent instanceof HTMLElement?t.offsetParent:null)==null?void 0:a.offsetWidth)??0)-t.offsetWidth-t.offsetLeft},oI=t=>t.offsetWidth>0&&t.offsetHeight>0,sw=(t,e)=>{Li&&typeof HTMLElement<"u"&&typeof customElements<"u"&&!customElements.get(t)&&customElements.define(t,e)};function lI(t,e,{reverse:a=!1}={}){let n=t.length;for(let i=a?n-1:0;a?i>=0:i<n;a?i--:i++)e(t[i],i)}function ow(t,e,a,n){let i=e.formatToParts(t);a&&i.unshift({type:"prefix",value:a}),n&&i.push({type:"suffix",value:n});let r=[],s=[],o=[],l=[],u={},d=_=>`${_}:${u[_]=(u[_]??-1)+1}`,h="",f=!1,p=!1;for(let _ of i){h+=_.value;let g=_.type==="minusSign"||_.type==="plusSign"?"sign":_.type;g==="integer"?(f=!0,s.push(..._.value.split("").map(c=>({type:g,value:parseInt(c)})))):g==="group"?s.push({type:g,value:_.value}):g==="decimal"?(p=!0,o.push({type:g,value:_.value,key:d(g)})):g==="fraction"?o.push(..._.value.split("").map(c=>({type:g,value:parseInt(c),key:d(g),pos:-1-u[g]}))):(f||p?l:r).push({type:g,value:_.value,key:d(g)})}let v=[];for(let _=s.length-1;_>=0;_--){let g=s[_];v.unshift(g.type==="integer"?{...g,key:d(g.type),pos:u[g.type]}:{...g,key:d(g.type)})}return{pre:r,integer:v,fraction:o,post:l,valueAsString:h,value:typeof t=="string"?parseFloat(t):t}}var Zx=nw&&aw&&iw,_c=class extends rw{constructor(){super(),this.created=!1,this.batched=!1,this._preUpdated=!1;let{animated:e,...a}=this.constructor.defaultProps;this._animated=this.computedAnimated=e,Object.assign(this,a)}get animated(){return this._animated}set animated(e){var a;this.animated!==e&&(this._animated=e,(a=this.shadowRoot)==null||a.getAnimations().forEach(n=>n.finish()))}set data(e){var a,n;if(e==null||e===this._data)return;let{pre:i,integer:r,fraction:s,post:o,value:l}=e;if(this.created){let u=this._data;this._data=e,this.computedTrend=typeof this.trend=="function"?this.trend(u.value,l):this.trend,this.computedAnimated=Zx&&this._animated&&(!this.respectMotionPreference||!((a=wh)!=null&&a.matches))&&oI(this)&&this.ownerDocument.visibilityState==="visible",(n=this.plugins)==null||n.forEach(d=>{var h;return(h=d.onUpdate)==null?void 0:h.call(d,e,u,this)}),this.batched||this.willUpdate(),this._pre.update(i),this._num.update({integer:r,fraction:s}),this._post.update(o),this.batched||this.didUpdate()}else{this._data=e,this.attachShadow({mode:"open"});try{this._internals??(this._internals=this.attachInternals()),this._internals.role="img"}catch{}let u=document.createElement("style");this.nonce&&(u.nonce=this.nonce),u.textContent=Lh,this.shadowRoot.appendChild(u),this._pre=new Ih(this,i,{justify:"right",part:"left"}),this.shadowRoot.appendChild(this._pre.el),this._num=new Kx(this,r,s),this.shadowRoot.appendChild(this._num.el),this._post=new Ih(this,o,{justify:"left",part:"right"}),this.shadowRoot.appendChild(this._post.el),this.created=!0}try{this._internals.ariaLabel=e.valueAsString}catch{}}willUpdate(){var e;this._preUpdated=Zx&&this._animated&&(!this.respectMotionPreference||!((e=wh)!=null&&e.matches))&&this.ownerDocument.visibilityState==="visible",this._preUpdated&&(this._pre.willUpdate(),this._num.willUpdate(),this._post.willUpdate())}didUpdate(){if(!this.computedAnimated||!this._preUpdated)return;this._abortAnimationsFinish?this._abortAnimationsFinish.abort():this.dispatchEvent(new Event("animationsstart")),this._pre.didUpdate(),this._num.didUpdate(),this._post.didUpdate();let e=new AbortController;Promise.all(this.shadowRoot.getAnimations().map(a=>a.finished)).then(()=>{e.signal.aborted||(this.dispatchEvent(new Event("animationsfinish")),this._abortAnimationsFinish=void 0)}),this._abortAnimationsFinish=e}};_c.defaultProps={transformTiming:{duration:900,easing:"linear(0,.005,.019,.039,.066,.096,.129,.165,.202,.24,.278,.316,.354,.39,.426,.461,.494,.526,.557,.586,.614,.64,.665,.689,.711,.731,.751,.769,.786,.802,.817,.831,.844,.856,.867,.877,.887,.896,.904,.912,.919,.925,.931,.937,.942,.947,.951,.955,.959,.962,.965,.968,.971,.973,.976,.978,.98,.981,.983,.984,.986,.987,.988,.989,.99,.991,.992,.992,.993,.994,.994,.995,.995,.996,.996,.9963,.9967,.9969,.9972,.9975,.9977,.9979,.9981,.9982,.9984,.9985,.9987,.9988,.9989,1)"},spinTiming:void 0,opacityTiming:{duration:450,easing:"ease-out"},animated:!0,trend:(t,e)=>Math.sign(e-t),respectMotionPreference:!0,plugins:void 0,digits:void 0};var Kx=class{constructor(e,a,n,{className:i,...r}={}){this.flow=e,this._integer=new Eh(e,a,{justify:"right",part:"integer"}),this._fraction=new Eh(e,n,{justify:"left",part:"fraction"}),this._inner=$r("span",{className:"number__inner"},[this._integer.el,this._fraction.el]),this.el=$r("span",{...r,part:"number",className:`number ${i??""}`},[this._inner])}willUpdate(){this._prevWidth=this.el.offsetWidth,this._prevLeft=this.el.getBoundingClientRect().left,this._integer.willUpdate(),this._fraction.willUpdate()}update({integer:e,fraction:a}){this._integer.update(e),this._fraction.update(a)}didUpdate(){let e=this.el.getBoundingClientRect();this._integer.didUpdate(),this._fraction.didUpdate();let a=this._prevLeft-e.left,n=this.el.offsetWidth,i=this._prevWidth-n;this.el.style.setProperty("--width",String(n)),this.el.animate({[vc]:[`${a}px`,"0px"],[Th]:[i,0]},{...this.flow.transformTiming,composite:"accumulate"})}},Ah=class{constructor(e,a,{justify:n,className:i,...r},s){this.flow=e,this.children=new Map,this.onCharRemove=l=>()=>{this.children.delete(l)},this.justify=n;let o=a.map(l=>this.addChar(l).el);this.el=$r("span",{...r,className:`section section--justify-${n} ${i??""}`},s?s(o):o)}addChar(e,{startDigitsAtZero:a=!1,...n}={}){let i=e.type==="integer"||e.type==="fraction"?new Dh(this,e.type,a?0:e.value,e.pos,{...n,onRemove:this.onCharRemove(e.key)}):new Jx(this,e.type,e.value,{...n,onRemove:this.onCharRemove(e.key)});return this.children.set(e.key,i),i}unpop(e){e.el.removeAttribute("inert"),e.el.style.top="",e.el.style[this.justify]=""}pop(e){e.forEach(a=>{a.el.style.top=`${a.el.offsetTop}px`,a.el.style[this.justify]=`${sI(a.el,this.justify)}px`}),e.forEach(a=>{a.el.setAttribute("inert",""),a.present=!1})}addNewAndUpdateExisting(e){let a=new Map,n=new Map,i=this.justify==="left",r=i?"prepend":"append";if(lI(e,s=>{let o;this.children.has(s.key)?(o=this.children.get(s.key),n.set(s,o),this.unpop(o),o.present=!0):(o=this.addChar(s,{startDigitsAtZero:!0,animateIn:!0}),a.set(s,o)),this.el[r](o.el)},{reverse:i}),this.flow.computedAnimated){let s=this.el.getBoundingClientRect();a.forEach(o=>{o.willUpdate(s)})}a.forEach((s,o)=>{s.update(o.value)}),n.forEach((s,o)=>{s.update(o.value)})}willUpdate(){let e=this.el.getBoundingClientRect();this._prevOffset=e[this.justify],this.children.forEach(a=>a.willUpdate(e))}didUpdate(){let e=this.el.getBoundingClientRect();this.children.forEach(i=>i.didUpdate(e));let a=e[this.justify],n=this._prevOffset-a;n&&this.children.size&&this.el.animate({transform:[`translateX(${n}px)`,"none"]},{...this.flow.transformTiming,composite:"accumulate"})}},Eh=class extends Ah{update(e){let a=new Map;this.children.forEach((n,i)=>{e.find(r=>r.key===i)||a.set(i,n),this.unpop(n)}),this.addNewAndUpdateExisting(e),a.forEach(n=>{n instanceof Dh&&n.update(0)}),this.pop(a)}},Ih=class extends Ah{update(e){let a=new Map;this.children.forEach((n,i)=>{e.find(r=>r.key===i)||a.set(i,n)}),this.pop(a),this.addNewAndUpdateExisting(e)}},bc=class{constructor(e,a,{onRemove:n,animateIn:i=!1}={}){this.flow=e,this.el=a,this._present=!0,this._remove=()=>{var r;this.el.remove(),(r=this._onRemove)==null||r.call(this)},this.el.classList.add("animate-presence"),this.flow.computedAnimated&&i&&this.el.animate({[yc]:[-.9999,0]},{...this.flow.opacityTiming,composite:"accumulate"}),this._onRemove=n}get present(){return this._present}set present(e){if(this._present!==e){if(this._present=e,e?this.el.removeAttribute("inert"):this.el.setAttribute("inert",""),!this.flow.computedAnimated){e||this._remove();return}this.el.style.setProperty("--_number-flow-d-opacity",e?"0":"-.999"),this.el.animate({[yc]:e?[-.9999,0]:[.999,0]},{...this.flow.opacityTiming,composite:"accumulate"}),e?this.flow.removeEventListener("animationsfinish",this._remove):this.flow.addEventListener("animationsfinish",this._remove,{once:!0})}}},Rh=class extends bc{constructor(e,a,n,i){super(e.flow,n,i),this.section=e,this.value=a,this.el=n}},Dh=class extends Rh{constructor(e,a,n,i,r){var s,o;let l=(((o=(s=e.flow.digits)==null?void 0:s[i])==null?void 0:o.max)??9)+1,u=Array.from({length:l}).map((h,f)=>{let p=$r("span",{className:"digit__num"},[document.createTextNode(String(f))]);return f!==n&&p.setAttribute("inert",""),p.style.setProperty("--n",String(f)),p}),d=$r("span",{part:`digit ${a}-digit`,className:"digit"},u);d.style.setProperty("--current",String(n)),d.style.setProperty("--length",String(l)),super(e,n,d,r),this.pos=i,this._onAnimationsFinish=()=>{this.el.classList.remove("is-spinning")},this._numbers=u,this.length=l}willUpdate(e){let a=this.el.getBoundingClientRect();this._prevValue=this.value;let n=a[this.section.justify]-e[this.section.justify],i=a.width/2;this._prevCenter=this.section.justify==="left"?n+i:n-i}update(e){this.el.style.setProperty("--current",String(e)),this._numbers.forEach((a,n)=>n===e?a.removeAttribute("inert"):a.setAttribute("inert","")),this.value=e}didUpdate(e){let a=this.el.getBoundingClientRect(),n=a[this.section.justify]-e[this.section.justify],i=a.width/2,r=this.section.justify==="left"?n+i:n-i,s=this._prevCenter-r;s&&this.el.animate({transform:[`translateX(${s}px)`,"none"]},{...this.flow.transformTiming,composite:"accumulate"});let o=this.getDelta();o&&(this.el.classList.add("is-spinning"),this.el.animate({[Ch]:[-o,0]},{...this.flow.spinTiming??this.flow.transformTiming,composite:"accumulate"}),this.flow.addEventListener("animationsfinish",this._onAnimationsFinish,{once:!0}))}getDelta(){var e;if(this.flow.plugins)for(let i of this.flow.plugins){let r=(e=i.getDelta)==null?void 0:e.call(i,this.value,this._prevValue,this);if(r!=null)return r}let a=this.value-this._prevValue,n=this.flow.computedTrend||Math.sign(a);return n<0&&this.value>this._prevValue?this.value-this.length-this._prevValue:n>0&&this.value<this._prevValue?this.length-this._prevValue+this.value:a}},Jx=class extends Rh{constructor(e,a,n,i){let r=$r("span",{className:"symbol__value",textContent:n});super(e,n,$r("span",{part:`symbol ${a}`,className:"symbol"},[r]),i),this.type=a,this._children=new Map,this._onChildRemove=s=>()=>{this._children.delete(s)},this._children.set(n,new bc(this.flow,r,{onRemove:this._onChildRemove(n)}))}willUpdate(e){if(this.type==="decimal")return;let a=this.el.getBoundingClientRect();this._prevOffset=a[this.section.justify]-e[this.section.justify]}update(e){if(this.value!==e){let a=this._children.get(this.value);a&&(a.present=!1);let n=this._children.get(e);if(n)n.present=!0;else{let i=$r("span",{className:"symbol__value",textContent:e});this.el.appendChild(i),this._children.set(e,new bc(this.flow,i,{animateIn:!0,onRemove:this._onChildRemove(e)}))}}this.value=e}didUpdate(e){if(this.type==="decimal")return;let a=this.el.getBoundingClientRect()[this.section.justify]-e[this.section.justify],n=this._prevOffset-a;n&&this.el.animate({transform:[`translateX(${n}px)`,"none"]},{...this.flow.transformTiming,composite:"accumulate"})}};var lw=t=>[Xx,Wx(t),Lh];var na=at(ua(),1);var uI=parseInt(na.version.match(/^(\d+)\./)?.[1]),jx=uI>=19,cI=["data","digits"],Cl=class extends _c{attributeChangedCallback(e,a,n){this[e]=JSON.parse(n)}};Cl.observedAttributes=jx?[]:cI;sw("number-flow-react",Cl);var dI={};function fI(t){return t}var uw=jx?fI:JSON.stringify;function cw(t){let{transformTiming:e,spinTiming:a,opacityTiming:n,animated:i,respectMotionPreference:r,trend:s,plugins:o,...l}=t;return[{transformTiming:e,spinTiming:a,opacityTiming:n,animated:i,respectMotionPreference:r,trend:s,plugins:o},l]}var Qx=class extends na.Component{updateProperties(e){if(!this.el)return;this.el.batched=!this.props.isolate;let[a]=cw(this.props);Object.entries(a).forEach(([n,i])=>{this.el[n]=i??Cl.defaultProps[n]}),e?.onAnimationsStart&&this.el.removeEventListener("animationsstart",e.onAnimationsStart),this.props.onAnimationsStart&&this.el.addEventListener("animationsstart",this.props.onAnimationsStart),e?.onAnimationsFinish&&this.el.removeEventListener("animationsfinish",e.onAnimationsFinish),this.props.onAnimationsFinish&&this.el.addEventListener("animationsfinish",this.props.onAnimationsFinish)}componentDidMount(){this.updateProperties(),jx&&this.el&&(this.el.digits=this.props.digits,this.el.data=this.props.data)}getSnapshotBeforeUpdate(e){if(this.updateProperties(e),e.data!==this.props.data){if(this.props.group)return this.props.group.willUpdate(),()=>this.props.group?.didUpdate();if(!this.props.isolate)return this.el?.willUpdate(),()=>this.el?.didUpdate()}return null}componentDidUpdate(e,a,n){n?.()}handleRef(e){this.props.innerRef&&(this.props.innerRef.current=e),this.el=e}render(){let[e,{innerRef:a,className:n,data:i,nonce:r,willChange:s,isolate:o,group:l,digits:u,onAnimationsStart:d,onAnimationsFinish:h,...f}]=cw(this.props);return na.createElement("number-flow-react",{ref:this.handleRef,"data-will-change":s?"":void 0,class:n,nonce:r,...f,dangerouslySetInnerHTML:{__html:Li?"":Yx(i,{nonce:r,elementSuffix:"-react"})},suppressHydrationWarning:!0,digits:uw(u),data:uw(i)})}constructor(e){super(e),this.handleRef=this.handleRef.bind(this)}},Ph=na.forwardRef(function({value:e,locales:a,format:n,prefix:i,suffix:r,...s},o){na.useImperativeHandle(o,()=>l.current,[]);let l=na.useRef(void 0),u=na.useContext(hI);u?.useRegister(l);let d=na.useMemo(()=>a?JSON.stringify(a):"",[a]),h=na.useMemo(()=>n?JSON.stringify(n):"",[n]),f=na.useMemo(()=>{let p=dI[`${d}:${h}`]??=new Intl.NumberFormat(a,n);return ow(e,p,i,r)},[e,d,h,i,r]);return na.createElement(Qx,{...s,group:u,data:f,innerRef:l})}),hI=na.createContext(void 0);var a5=lw("-react");var Uh=at(ua());var Nh=(...t)=>t.filter((e,a,n)=>!!e&&e.trim()!==""&&n.indexOf(e)===a).join(" ").trim();var dw=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();var fw=t=>t.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,a,n)=>n?n.toUpperCase():a.toLowerCase());var $x=t=>{let e=fw(t);return e.charAt(0).toUpperCase()+e.slice(1)};var Sc=at(ua());var hw={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};var pw=t=>{for(let e in t)if(e.startsWith("aria-")||e==="role"||e==="title")return!0;return!1};var mw=(0,Sc.forwardRef)(({color:t="currentColor",size:e=24,strokeWidth:a=2,absoluteStrokeWidth:n,className:i="",children:r,iconNode:s,...o},l)=>(0,Sc.createElement)("svg",{ref:l,...hw,width:e,height:e,stroke:t,strokeWidth:n?Number(a)*24/Number(e):a,className:Nh("lucide",i),...!r&&!pw(o)&&{"aria-hidden":"true"},...o},[...s.map(([u,d])=>(0,Sc.createElement)(u,d)),...Array.isArray(r)?r:[r]]));var Qe=(t,e)=>{let a=(0,Uh.forwardRef)(({className:n,...i},r)=>(0,Uh.createElement)(mw,{ref:r,iconNode:e,className:Nh(`lucide-${dw($x(t))}`,`lucide-${t}`,n),...i}));return a.displayName=$x(t),a};var mI=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],ao=Qe("arrow-right",mI);var gI=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],Mc=Qe("arrow-up-right",gI);var xI=[["path",{d:"M10 12h4",key:"a56b0p"}],["path",{d:"M10 8h4",key:"1sr2af"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3",key:"1rgiei"}],["path",{d:"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2",key:"secmi2"}],["path",{d:"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16",key:"16ra0t"}]],wc=Qe("building-2",xI);var vI=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Ga=Qe("check",vI);var yI=[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z",key:"p7xjir"}]],Tc=Qe("cloud",yI);var _I=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}]],Cc=Qe("compass",_I);var bI=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Ll=Qe("copy",bI);var SI=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],no=Qe("download",SI);var MI=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],Al=Qe("external-link",MI);var wI=[["path",{d:"M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z",key:"1340ok"}],["path",{d:"M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z",key:"1hz3m3"}],["path",{d:"M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z",key:"1oz8n2"}],["path",{d:"M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z",key:"1ff65i"}],["path",{d:"M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z",key:"pdip6e"}]],Lc=Qe("figma",wI);var TI=[["path",{d:"M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4",key:"1nerag"}],["path",{d:"M14 13.12c0 2.38 0 6.38-1 8.88",key:"o46ks0"}],["path",{d:"M17.29 21.02c.12-.6.43-2.3.5-3.02",key:"ptglia"}],["path",{d:"M2 12a10 10 0 0 1 18-6",key:"ydlgp0"}],["path",{d:"M2 16h.01",key:"1gqxmh"}],["path",{d:"M21.8 16c.2-2 .131-5.354 0-6",key:"drycrb"}],["path",{d:"M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2",key:"1tidbn"}],["path",{d:"M8.65 22c.21-.66.45-1.32.57-2",key:"13wd9y"}],["path",{d:"M9 6.8a6 6 0 0 1 9 5.2v2",key:"1fr1j5"}]],es=Qe("fingerprint-pattern",TI);var CI=[["path",{d:"M15 6a9 9 0 0 0-9 9V3",key:"1cii5b"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}]],Ac=Qe("git-branch",CI);var LI=[["path",{d:"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",key:"tonef"}],["path",{d:"M9 18c-4.51 2-5-2-7-2",key:"9comsn"}]],Ec=Qe("github",LI);var AI=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",key:"1s6t7t"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor",key:"w0ekpg"}]],io=Qe("key-round",AI);var EI=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],ts=Qe("layers",EI);var II=[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]],Ic=Qe("lock",II);var RI=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",key:"1sd12s"}]],Rc=Qe("message-circle",RI);var DI=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",key:"18887p"}]],Dc=Qe("message-square",DI);var PI=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],Pc=Qe("plus",PI);var NI=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],El=Qe("shield-check",NI);var UI=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],as=Qe("sparkles",UI);var OI=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],Nc=Qe("sun",OI);var BI=[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]],ns=Qe("triangle-alert",BI);var FI=[["path",{d:"M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"knzxuh"}],["path",{d:"M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"2jd2cc"}],["path",{d:"M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"rd2r6e"}]],Uc=Qe("waves",FI);var kI=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Il=Qe("x",kI);var zI=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],Oc=Qe("zap",zI);var is=at(ua(),1);var ev=at(kt(),1),GI=`#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`,Mw=`
uniform vec2 uView;
uniform float uScale;
uniform float uRotation;
uniform float uTime;
uniform float uWave;
uniform float uRipple;
uniform float uFold;
uniform vec2 uShift;
uniform vec4 uPointer;
uniform vec2 uDrag;
uniform vec4 uWaves[4];

const float e = 2.71828182845904523536;

float noise(vec2 texCoord) {
  float G = e;
  vec2 r = (G * sin(G * texCoord));
  return fract(r.x * r.y * (1.0 + texCoord.x));
}

vec2 rotateUvs(vec2 uv, float angle) {
  float c = cos(angle);
  float s = sin(angle);
  mat2 rot = mat2(c, -s, s, c);
  return rot * uv;
}

vec2 bend(vec2 uv) {
  vec2 aspect = vec2(uView.x / uView.y, 1.0);
  vec2 offset = (uv - uPointer.xy) * aspect;
  float touch = uPointer.z * exp(-dot(offset, offset) / (uPointer.w * uPointer.w));
  uv -= uDrag * touch;
  for (int i = 0; i < 4; i++) {
    vec4 wave = uWaves[i];
    if (wave.w <= 0.0) continue;
    vec2 q = (uv - wave.xy) * aspect;
    float dist = length(q);
    float front = dist - wave.z;
    float ring = exp(-front * front * 60.0) * wave.w;
    uv += q / max(dist, 0.0001) / aspect * ring * 0.034 * sin(front * 34.0);
  }
  return uv;
}

float silk(vec2 vUv) {
  vec2 uv = rotateUvs(vUv * uScale, uRotation);
  vec2 tex = uv * uScale + uShift;
  float tOffset = uTime;
  tex.y += 0.03 * uWave * sin(8.0 * tex.x - tOffset);
  return 0.6 + 0.4 * uFold * sin(5.0 * (tex.x + tex.y + cos(3.0 * tex.x + 5.0 * tex.y) + 0.02 * tOffset) + uRipple * sin(20.0 * (tex.x + tex.y - 0.1 * tOffset)));
}
`,qI=`#version 300 es
precision highp float;
${Mw}
out vec4 outColor;

void main() {
  vec2 vUv = gl_FragCoord.xy / uView;
  float pattern = silk(bend(vUv));
  float n = clamp((pattern - 0.2) / 0.8, 0.0, 1.0);
  outColor = vec4(pow(n, 6.0), 0.0, 0.0, 1.0);
}`,XI=`#version 300 es
precision highp float;
${Mw}
uniform sampler2D uBloom;
uniform vec3 uColor;
uniform vec3 uSheenColor;
uniform float uNoiseIntensity;
uniform float uDepth;
uniform float uSheen;
uniform float uGlow;
uniform float uLightMode;
uniform vec3 uLight;
uniform vec2 uStep;
uniform float uPresence;
uniform float uFade;
out vec4 outColor;

float smootherstep01(float t) {
  t = clamp(t, 0.0, 1.0);
  return t * t * t * (t * (t * 6.0 - 15.0) + 10.0);
}

vec3 softClip(vec3 c) {
  vec3 over = max(c - 0.75, 0.0);
  return min(c, 0.75) + 0.25 * (1.0 - exp(-over * 4.0));
}

void main() {
  vec2 vUv = gl_FragCoord.xy / uView;
  vec2 coord = bend(vUv);
  float pattern = silk(coord);
  float rnd = noise(gl_FragCoord.xy);
  float n = clamp((pattern - 0.2) / 0.8, 0.0, 1.0);

  float gx = silk(coord + vec2(uStep.x, 0.0)) - pattern;
  float gy = silk(coord + vec2(0.0, uStep.y)) - pattern;
  vec3 normal = normalize(vec3(-gx * 26.0, -gy * 26.0, 1.0));
  vec3 toLight = normalize(vec3(uLight.xy, 0.85));
  float relief = 1.0 + (dot(normal, toLight) - toLight.z) * 1.8 * uDepth;
  vec3 halfway = normalize(toLight + vec3(0.0, 0.0, 1.0));
  float gloss = pow(max(dot(normal, halfway), 0.0), 48.0) * smoothstep(0.25, 0.85, n);
  float crest = pow(n, 5.0);
  float shine = (gloss * 0.85 + crest * 0.4) * uSheen * (1.0 + uLight.z * 0.6);

  float bloom = 0.0;
  if (uGlow > 0.0) {
    bloom += textureLod(uBloom, vUv, 1.0).r * 0.35;
    bloom += textureLod(uBloom, vUv, 2.0).r * 0.3;
    bloom += textureLod(uBloom, vUv, 3.0).r * 0.2;
    bloom += textureLod(uBloom, vUv, 4.0).r * 0.15;
  }

  vec3 result;
  if (uLightMode > 0.5) {
    float fold = smoothstep(0.28, 0.9, pattern);
    float specular = smoothstep(0.72, 0.98, pattern);
    vec3 shadowColor = uColor * (0.72 - 0.12 * uDepth);
    vec3 bodyColor = min(uColor * 1.18, vec3(1.0));
    vec3 lightBase = mix(shadowColor, bodyColor, fold) * mix(1.0, relief, 0.6);
    lightBase = mix(lightBase, vec3(1.0), clamp(specular * 0.92 + shine * 0.22 + bloom * uGlow * 0.2, 0.0, 1.0));
    float fineNoise = noise(gl_FragCoord.xy * 0.63 + vec2(17.0, 41.0));
    float grainSignal = (rnd + fineNoise - 1.0);
    float grainStrength = clamp(uNoiseIntensity * 0.038, 0.0, 0.16);
    result = clamp(lightBase + grainSignal * grainStrength, 0.0, 1.0);
  } else {
    float grain = rnd / 15.0 * uNoiseIntensity;
    float floorValue = mix(0.2, 0.03, uDepth);
    float curve = uDepth > 0.0 ? pow(n, 1.0 + 1.4 * uDepth) : n;
    float shade = uDepth > 0.0 ? floorValue + (1.0 - floorValue) * curve : pattern;
    vec3 tone = mix(uColor, pow(uColor, vec3(1.45)), (1.0 - n) * uDepth);
    vec3 lit = tone * shade * relief - vec3(grain);
    vec3 tint = mix(uColor, uSheenColor, 0.8);
    vec3 extra = tint * (shine + bloom * uGlow * 0.55);
    float blend = clamp((uSheen + uGlow) * 4.0, 0.0, 1.0);
    result = mix(clamp(lit, 0.0, 1.0), clamp(softClip(lit + extra), 0.0, 1.0), blend);
  }

  float edge = uFade * 0.5;
  float mask = 1.0;
  if (edge > 0.0) {
    mask = smootherstep01(vUv.x / edge) * smootherstep01((1.0 - vUv.x) / edge);
    mask *= smootherstep01(vUv.y / edge) * smootherstep01((1.0 - vUv.y) / edge);
  }
  float alpha = uPresence * mask;
  outColor = vec4(result * alpha, alpha);
}`,WI=2.2,YI=1.6,yw=1.6,Rl=[-.55,.7],_w=Math.hypot(Rl[0],Rl[1]),Bh=(t,e,a)=>Math.min(a,Math.max(e,t)),ZI=t=>t*t*t*(t*(t*6-15)+10),KI=t=>{let e=Number(t)||0;if(!e)return[0,0];let a=n=>{let i=Math.sin(e*12.9898+n*78.233)*43758.5453;return i-Math.floor(i)-.5};return[a(1)*6,a(2)*6]},bw=(t,e,a)=>{let n=t.createShader(e);return n?(t.shaderSource(n,a),t.compileShader(n),t.getShaderParameter(n,t.COMPILE_STATUS)?n:(t.deleteShader(n),null)):null},Sw=(t,e)=>{let a=bw(t,t.VERTEX_SHADER,GI),n=bw(t,t.FRAGMENT_SHADER,e),i=t.createProgram();if(!a||!n||!i)return null;if(t.attachShader(i,a),t.attachShader(i,n),t.bindAttribLocation(i,0,"aPosition"),t.linkProgram(i),t.deleteShader(a),t.deleteShader(n),!t.getProgramParameter(i,t.LINK_STATUS))return t.deleteProgram(i),null;let r={},s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let o=0;o<s;o++){let l=t.getActiveUniform(i,o);l&&(r[l.name.replace(/\[0\]$/,"")]=t.getUniformLocation(i,l.name))}return{program:i,uniforms:r}},JI=({speed:t=5,scale:e=1,color:a="#7B7481",sheenColor:n="#ffffff",noiseIntensity:i=1.5,rotation:r=0,sheen:s=.5,depth:o=.5,glow:l=.3,ripple:u=1,wave:d=1,variation:h=0,mouseInteraction:f=!0,interactionStrength:p=1,clickRipple:v=!0,intro:_=!0,fade:g=0,lightMode:c=!1,paused:m=!1,dpr:x,className:y="",style:C})=>{let A=(0,is.useRef)(null),E=(0,is.useRef)(null),D=(0,is.useRef)(null),w=(0,is.useRef)(null);return w.current={speed:t,scale:e,color:String(a),sheenColor:String(n),noiseIntensity:Math.max(0,i),rotation:r,sheen:Math.max(0,s),depth:Bh(o,0,1),glow:Math.max(0,l),ripple:Math.max(0,u),wave:Math.max(0,d),variation:h,mouseInteraction:f,interactionStrength:Math.max(0,p),clickRipple:v,intro:_,fade:Bh(g,0,1),lightMode:c,paused:m,dpr:x},(0,is.useEffect)(()=>{let S=A.current,I=E.current,U=I?.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});if(!S||!I||!U)return;let te=Sw(U,qI),le=Sw(U,XI);if(!te||!le)return;let W=U.createBuffer(),ne=U.createVertexArray();U.bindVertexArray(ne),U.bindBuffer(U.ARRAY_BUFFER,W),U.bufferData(U.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),U.STATIC_DRAW),U.enableVertexAttribArray(0),U.vertexAttribPointer(0,2,U.FLOAT,!1,0,0);let ge=U.createTexture(),Y=U.createFramebuffer(),de={width:0,height:0},ie=(G,ce)=>{de.width===G&&de.height===ce||(de.width=G,de.height=ce,U.bindTexture(U.TEXTURE_2D,ge),U.texImage2D(U.TEXTURE_2D,0,U.RGBA8,G,ce,0,U.RGBA,U.UNSIGNED_BYTE,null),U.texParameteri(U.TEXTURE_2D,U.TEXTURE_MIN_FILTER,U.LINEAR_MIPMAP_LINEAR),U.texParameteri(U.TEXTURE_2D,U.TEXTURE_MAG_FILTER,U.LINEAR),U.texParameteri(U.TEXTURE_2D,U.TEXTURE_WRAP_S,U.CLAMP_TO_EDGE),U.texParameteri(U.TEXTURE_2D,U.TEXTURE_WRAP_T,U.CLAMP_TO_EDGE),U.bindFramebuffer(U.FRAMEBUFFER,Y),U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ge,0))},Le=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),xe=new Map,Re=G=>{if(xe.has(G))return xe.get(G);let ce=[1,1,1];if(Le){Le.clearRect(0,0,1,1),Le.fillStyle="#ffffff",Le.fillStyle=G,Le.fillRect(0,0,1,1);let[re,ue,X]=Le.getImageData(0,0,1,1).data;ce=[re/255,ue/255,X/255]}return xe.set(G,ce),ce},ve=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,me={width:1,height:1,ratio:1},$={x:0,y:0,inside:!1},T=[],_e=new Float32Array(16),z={flow:0,intro:w.current.intro&&!ve?0:1,touch:0,x:0,y:0,dragX:0,dragY:0,lightX:Rl[0],lightY:Rl[1]},be=0,Ae=0,Ke=!0,P=(G,ce,re,ue,X)=>{let[se,ae]=KI(ue.variation);U.uniform2f(G.uView,ce,re),U.uniform1f(G.uScale,ue.scale),U.uniform1f(G.uRotation,ue.rotation),U.uniform1f(G.uTime,z.flow-YI*(1-X)),U.uniform1f(G.uWave,ue.wave),U.uniform1f(G.uRipple,ue.ripple),U.uniform1f(G.uFold,.25+.75*X),U.uniform2f(G.uShift,se,ae),U.uniform4f(G.uPointer,z.x/me.width,1-z.y/me.height,z.touch*ue.interactionStrength,.32),U.uniform2f(G.uDrag,z.dragX,z.dragY),U.uniform4fv(G.uWaves,_e)},we=()=>{let G=w.current,ce=ZI(z.intro),re=1-Math.pow(1-z.intro,3);U.bindVertexArray(ne),_e.fill(0),T.slice(-4).forEach((X,se)=>{_e.set([X.x,X.y,X.age*.6,Math.exp(-X.age/(yw*.45))],se*4)}),G.glow>0&&(ie(Math.max(1,Math.round(I.width/4)),Math.max(1,Math.round(I.height/4))),U.bindFramebuffer(U.FRAMEBUFFER,Y),U.viewport(0,0,de.width,de.height),U.useProgram(te.program),P(te.uniforms,de.width,de.height,G,ce),U.drawArrays(U.TRIANGLES,0,3),U.bindTexture(U.TEXTURE_2D,ge),U.generateMipmap(U.TEXTURE_2D));let ue=le.uniforms;U.bindFramebuffer(U.FRAMEBUFFER,null),U.viewport(0,0,I.width,I.height),U.useProgram(le.program),P(ue,I.width,I.height,G,ce),U.uniform3fv(ue.uColor,Re(G.color)),U.uniform3fv(ue.uSheenColor,Re(G.sheenColor)),U.uniform1f(ue.uNoiseIntensity,G.noiseIntensity),U.uniform1f(ue.uDepth,G.depth),U.uniform1f(ue.uSheen,G.sheen),U.uniform1f(ue.uGlow,G.glow),U.uniform1f(ue.uLightMode,G.lightMode?1:0),U.uniform3f(ue.uLight,z.lightX,z.lightY,z.touch*G.interactionStrength),U.uniform2f(ue.uStep,me.ratio/I.width,me.ratio/I.height),U.uniform1f(ue.uPresence,re),U.uniform1f(ue.uFade,G.fade),U.activeTexture(U.TEXTURE0),U.bindTexture(U.TEXTURE_2D,ge),U.uniform1i(ue.uBloom,0),U.drawArrays(U.TRIANGLES,0,3)},Ie=G=>{if(be=0,!Ke||document.hidden)return;let ce=w.current,re=Ae?Math.min(.05,(G-Ae)/1e3):1/60;Ae=G;let ue=!ce.paused&&!ve&&ce.speed!==0;ue&&(z.flow+=re*.1*ce.speed),!ce.intro||ve?z.intro=1:z.intro<1&&(z.intro=Math.min(1,z.intro+re/WI));let X=ce.mouseInteraction&&$.inside&&!ve;X&&z.touch<.01&&(z.x=$.x,z.y=$.y);let se=1-Math.exp(-re*10),ae=z.x,R=z.y;z.x+=($.x-z.x)*se,z.y+=($.y-z.y)*se;let fe=(z.x-ae)/Math.max(re,.001)/me.height,q=(z.y-R)/Math.max(re,.001)/me.height,Q=1-Math.exp(-re*4);z.dragX+=(Bh(fe*.03,-.06,.06)-z.dragX)*Q,z.dragY+=(Bh(-q*.03,-.06,.06)-z.dragY)*Q,z.touch+=((X?1:0)-z.touch)*(1-Math.exp(-re*(X?3.5:1.4)));let K=Rl[0],ye=Rl[1];if(X){let Z=($.x/me.width-.5)*(me.width/me.height),he=.5-$.y/me.height,oe=Math.hypot(Z,he);oe>.04?(K=Z/oe*_w,ye=he/oe*_w):(K=z.lightX,ye=z.lightY)}let F=1-Math.exp(-re*3);z.lightX+=(K-z.lightX)*F,z.lightY+=(ye-z.lightY)*F;for(let Z=T.length-1;Z>=0;Z--)T[Z].age+=re,T[Z].age>yw*2.5&&T.splice(Z,1);we();let O=z.intro<1||T.length>0||Math.abs((X?1:0)-z.touch)>.002||Math.abs(z.dragX)+Math.abs(z.dragY)>2e-4||Math.abs($.x-z.x)+Math.abs($.y-z.y)>.3||Math.abs(K-z.lightX)+Math.abs(ye-z.lightY)>.001;ue||O?be=requestAnimationFrame(Ie):Ae=0},De=()=>{!be&&Ke&&!document.hidden&&(be=requestAnimationFrame(Ie))},Ce=()=>{let G=w.current,ce=Math.max(1,S.clientWidth),re=Math.max(1,S.clientHeight),ue=Math.min(G.dpr||window.devicePixelRatio||1,2);me.width=ce,me.height=re,me.ratio=ue,I.width=Math.max(1,Math.round(ce*ue)),I.height=Math.max(1,Math.round(re*ue)),we(),De()},Ge=G=>{let ce=S.getBoundingClientRect(),re=G.clientX-ce.left,ue=G.clientY-ce.top;return{x:re,y:ue,inside:re>=0&&ue>=0&&re<=ce.width&&ue<=ce.height}},Te=G=>{let ce=Ge(G);$.x=ce.x,$.y=ce.y,$.inside=ce.inside,De()},Fe=G=>{if(!w.current.clickRipple||ve)return;let re=Ge(G);re.inside&&(T.push({x:re.x/me.width,y:1-re.y/me.height,age:0}),T.length>4&&T.shift(),De())},Ue=()=>{$.inside=!1,De()},ze=()=>{Ae=0,De()},N=new ResizeObserver(Ce);N.observe(S);let b=new IntersectionObserver(G=>{Ke=G.some(ce=>ce.isIntersecting),Ke&&(Ae=0,De())});b.observe(S),window.addEventListener("pointermove",Te,{passive:!0}),window.addEventListener("pointerdown",Fe,{passive:!0}),document.documentElement.addEventListener("pointerleave",Ue),document.addEventListener("visibilitychange",ze),Ce();let B=w.current.dpr;return D.current=()=>{let G=w.current;if(G.dpr!==B){B=G.dpr,Ce();return}be||we(),De()},()=>{cancelAnimationFrame(be),D.current=null,N.disconnect(),b.disconnect(),window.removeEventListener("pointermove",Te),window.removeEventListener("pointerdown",Fe),document.documentElement.removeEventListener("pointerleave",Ue),document.removeEventListener("visibilitychange",ze),U.deleteTexture(ge),U.deleteFramebuffer(Y),U.deleteProgram(te.program),U.deleteProgram(le.program),U.deleteBuffer(W),U.deleteVertexArray(ne),I.isConnected||U.getExtension("WEBGL_lose_context")?.loseContext()}},[]),(0,is.useEffect)(()=>{D.current?.()}),(0,ev.jsx)("div",{ref:A,className:`silk-container${y?` ${y}`:""}`,style:C,children:(0,ev.jsx)("canvas",{ref:E,className:"silk-canvas","aria-hidden":"true"})})},ww=JI;var Ai=at(ua(),1);var av=at(kt(),1),QI=24e5,Fh=4,Tw={"top-left":{anchor:[0,-.2],dir:[0,1]},"top-center":{anchor:[.5,-.2],dir:[0,1]},"top-right":{anchor:[1,-.2],dir:[0,1]},left:{anchor:[-.2,.5],dir:[1,0]},right:{anchor:[1.2,.5],dir:[-1,0]},"bottom-left":{anchor:[0,1.2],dir:[0,-1]},"bottom-center":{anchor:[.5,1.2],dir:[0,-1]},"bottom-right":{anchor:[1,1.2],dir:[0,-1]}},jI=`#version 300 es
const vec2 corners[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
void main() {
  gl_Position = vec4(corners[gl_VertexID], 0.0, 1.0);
}`,$I=`#version 300 es
precision highp float;
uniform vec2 uResolution;
uniform float uScale;
uniform float uTime;
uniform vec2 uSource;
uniform vec2 uAim;
uniform float uReach;
uniform vec3 uColor;
uniform float uSpread;
uniform float uLength;
uniform float uFade;
uniform float uSaturation;
uniform float uPulsating;
uniform float uNoise;
uniform float uDistortion;
uniform float uDensity;
uniform float uSharpness;
uniform float uGlow;
uniform float uHaze;
uniform float uAtmosphere;
uniform float uIntensity;
uniform vec4 uShadow;
uniform vec4 uPulses[${Fh}];
uniform vec2 uIntro;
uniform float uLight;
uniform float uOpacity;
out vec4 fragColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = p - i;
  vec2 w = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), w.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), w.x), w.y);
}

float shape(float strength, float width) {
  float edge = max(mix(0.5, 0.08, uSharpness), width);
  return mix(strength, smoothstep(0.62 - edge, 0.62 + edge, strength), uSharpness);
}

void main() {
  vec2 coord = vec2(gl_FragCoord.x, uResolution.y - gl_FragCoord.y) / uScale;
  vec2 delta = coord - uSource;
  float distance = length(delta);
  vec2 dir = delta / max(distance, 1e-4);
  float cosAngle = dot(dir, uAim);
  float angle = cosAngle + uDistortion * sin(uTime * 2.0 + distance * 0.02) * 0.2;
  float slope = fwidth(angle);
  float depth = distance / uReach;

  float source = exp(-depth * depth * 9.0) * 0.9 + exp(-depth * 3.2) * 0.25;
  float glowLight = uGlow * source * smoothstep(-0.2, 0.6, cosAngle);
  float spread = pow(max(angle, 0.0), 1.0 / uSpread);
  float lengthFalloff = clamp(1.0 - distance / (uReach * uLength), 0.0, 1.0);
  float fadeFalloff = clamp(1.0 - distance / (uReach * uFade), 0.5, 1.0);
  float envelope = spread * lengthFalloff * fadeFalloff;
  float reveal = uIntensity * uIntro.y * (1.0 - smoothstep(uIntro.x - 0.35, uIntro.x, depth));
  if ((envelope * 1.6 + glowLight) * reveal < 0.0015) {
    fragColor = vec4(0.0);
    return;
  }

  float phaseA = angle * 36.2214 * uDensity + uTime * 1.5;
  float phaseB = -angle * 21.11349 * uDensity + uTime * 1.5;
  float phaseC = angle * 22.3991 * uDensity + uTime * 1.1;
  float phaseD = -angle * 18.0234 * uDensity + uTime * 1.1;
  float strengthA = clamp(0.75 + 0.15 * sin(phaseA) + 0.2 * cos(phaseB), 0.0, 1.0);
  float strengthB = clamp(0.75 + 0.15 * sin(phaseC) + 0.2 * cos(phaseD), 0.0, 1.0);
  float widthA = abs(0.15 * 36.2214 * cos(phaseA) + 0.2 * 21.11349 * sin(phaseB)) * uDensity * slope;
  float widthB = abs(0.15 * 22.3991 * cos(phaseC) + 0.2 * 18.0234 * sin(phaseD)) * uDensity * slope;
  float pulseA = uPulsating > 0.5 ? 0.8 + 0.2 * sin(uTime * 4.5) : 1.0;
  float pulseB = uPulsating > 0.5 ? 0.8 + 0.2 * sin(uTime * 3.3) : 1.0;
  float rayLight = envelope * (0.5 * shape(strengthA, widthA) * pulseA + 0.4 * shape(strengthB, widthB) * pulseB);

  if (uHaze > 0.0) {
    float around = atan(uAim.x * dir.y - uAim.y * dir.x, cosAngle);
    vec2 drift = vec2(around * 2.2 + uTime * 0.035, depth * 2.6 - uTime * 0.11);
    float fog = 0.65 * valueNoise(drift * vec2(3.0, 1.0)) + 0.35 * valueNoise(drift * vec2(7.0, 2.3) + 4.1);
    rayLight *= mix(1.0, 0.25 + 1.2 * fog, uHaze);
  }

  if (uShadow.z > 0.0) {
    vec2 toCursor = uShadow.xy - uSource;
    float cursorDistance = length(toCursor);
    float along = dot(delta, toCursor) / max(cursorDistance * cursorDistance, 1e-4);
    float side = abs(delta.x * toCursor.y - delta.y * toCursor.x) / max(cursorDistance, 1e-4);
    float trail = max(along - 1.0, 0.0);
    float width = uShadow.w * along + 0.22 * trail * cursorDistance;
    float behind = smoothstep(0.97, 1.25, along) * exp(-trail * 1.1);
    float shade = (1.0 - smoothstep(width * 0.3, width * 1.6, side)) * behind;
    rayLight *= 1.0 - uShadow.z * 0.62 * shade;
  }

  float boost = 0.0;
  for (int i = 0; i < ${Fh}; i++) {
    vec4 wave = uPulses[i];
    if (wave.z <= 0.0) continue;
    float x = (depth - wave.x) / wave.y;
    boost += wave.z * exp(-x * x);
  }
  float light = (rayLight * (1.0 + boost) + glowLight) * reveal;

  if (uNoise > 0.0) {
    float n = fract(sin(dot(coord * 0.02 + uTime * 0.1, vec2(12.9898, 78.233))) * 43758.5453123);
    light *= 1.0 - uNoise + uNoise * n;
  }

  float near = clamp(1.2 - distance / (uResolution.y / uScale), 0.0, 1.0);
  vec3 tint = mix(vec3(0.9), vec3(0.1, 0.3, 0.5) + near * vec3(0.8, 0.6, 0.5), uAtmosphere);
  float gray = dot(tint, vec3(0.299, 0.587, 0.114));
  vec3 hue = max(mix(vec3(gray), tint, uSaturation), 0.0) * uColor;

  float grain = (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5) / 255.0;
  if (uLight > 0.5) {
    vec3 color = hue * light;
    float energy = max(color.r, max(color.g, color.b));
    vec3 tone = clamp(1.0 - (1.0 - hue / max(max(hue.r, max(hue.g, hue.b)), 1e-4)) * 1.8, 0.0, 1.0);
    float warm = clamp((min(tone.r, tone.g) - tone.b) * 2.0, 0.0, 1.0);
    vec3 ink = tone * (mix(0.66, 0.94, warm) - 0.1 * smoothstep(0.4, 1.2, energy));
    float density = clamp(0.82 * (1.0 - exp(-1.5 * energy * energy)) * uOpacity + grain, 0.0, 1.0);
    fragColor = vec4(ink * density, density);
    return;
  }
  float level = light < 0.75 ? light : 0.75 + 0.25 * (1.0 - exp(-(light - 0.75) / 0.25));
  float top = max(hue.r, max(hue.g, hue.b));
  hue = mix(hue, vec3(top), smoothstep(0.8, 1.0, level) * 0.45);
  vec3 shown = clamp(hue * level, 0.0, 1.0) * level;
  fragColor = vec4(clamp(shown + grain, 0.0, level) * uOpacity, level * uOpacity);
}`,Cn=(t,e,a)=>Math.min(a,Math.max(e,t)),eR=t=>{let e=String(t||"").trim(),a=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e);if(a){let i=a[1].length===3?a[1].replace(/./g,r=>r+r):a[1];return[0,2,4].map(r=>parseInt(i.slice(r,r+2),16)/255)}let n=/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i.exec(e);return n?[n[1],n[2],n[3]].map(i=>Cn(parseFloat(i)/255,0,1)):null},Cw=(t,e,a)=>{let n=t.createShader(e);return n?(t.shaderSource(n,a),t.compileShader(n),t.getShaderParameter(n,t.COMPILE_STATUS)?n:(console.error(t.getShaderInfoLog(n)),t.deleteShader(n),null)):null},tR=t=>{let e=Cw(t,t.VERTEX_SHADER,jI),a=Cw(t,t.FRAGMENT_SHADER,$I),n=e&&a?t.createProgram():null;if(!e||!a||!n)return e&&t.deleteShader(e),a&&t.deleteShader(a),null;if(t.attachShader(n,e),t.attachShader(n,a),t.linkProgram(n),t.deleteShader(e),t.deleteShader(a),!t.getProgramParameter(n,t.LINK_STATUS))return console.error(t.getProgramInfoLog(n)),t.deleteProgram(n),null;let i={},r=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let s=0;s<r;s++){let o=t.getActiveUniform(n,s);o&&(i[o.name.replace(/\[0\]$/,"")]=t.getUniformLocation(n,o.name))}return{program:n,uniforms:i}},tv=t=>{let e=Cn(t,0,1);return e*e*e*(e*(e*6-15)+10)},aR=({raysOrigin:t="top-center",raysColor:e="#ffffff",raysSpeed:a=1,lightSpread:n=.5,rayLength:i=3,rayDensity:r=1,tilt:s=0,raySharpness:o=.35,glow:l=.6,haze:u=.25,atmosphere:d=1,intensity:h=1,pulsating:f=!1,fadeDistance:p=1,saturation:v=1,followMouse:_=!0,mouseInfluence:g=.1,cursorShadow:c=!0,clickPulse:m=!0,noiseAmount:x=0,distortion:y=0,intro:C=!0,lightMode:A=!1,opacity:E=1,maxDevicePixelRatio:D=2,className:w="",style:S})=>{let I=(0,Ai.useRef)(null),U=(0,Ai.useRef)(null),te=(0,Ai.useRef)(null),[le,W]=(0,Ai.useState)(0),ne={origin:Tw[t]||Tw["top-center"],color:eR(e)||[1,1,1],speed:Math.max(0,a),spread:Math.max(.001,n),length:Math.max(.01,i),density:Cn(r,.1,6),tilt:Cn(s,-90,90)*Math.PI/180,sharpness:Cn(o,0,1),glow:Math.max(0,l),haze:Cn(u,0,1),atmosphere:Cn(d,0,1),intensity:Math.max(0,h),pulsating:f,fade:Math.max(.01,p),saturation:Math.max(0,v),follow:_,influence:Cn(g,0,1),cursorShadow:c,clickPulse:m,noise:Cn(x,0,1),distortion:y,intro:C,light:A,opacity:Cn(E,0,1),maxRatio:Cn(D,.5,3)},ge=(0,Ai.useRef)(ne);return ge.current=ne,(0,Ai.useEffect)(()=>{te.current?.()}),(0,Ai.useEffect)(()=>{let Y=I.current,de=U.current;if(!Y||!de)return;let ie=de.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),Le=ie?tR(ie):null;if(!ie||!Le)return;let xe=window.matchMedia("(prefers-reduced-motion: reduce)").matches,Re=ie.createVertexArray(),ve={width:1,height:1,ratio:1},me={x:.5,y:.5,inside:!1,seen:!1},$={x:.5,y:.5},T={x:.5,y:.5,presence:0},_e=[],z=new Float32Array(Fh*4),be=0,Ae=ge.current.intro&&!xe&&le===0?0:1,Ke=0,P=0,we=!0,Ie=document.visibilityState!=="hidden",De=!1,Ce=!1,Ge=()=>{let ae=ge.current,R=Y.getBoundingClientRect(),fe=Math.max(1,R.width),q=Math.max(1,R.height),Q=ae.density*(.35+.65*ae.sharpness),K=Math.max(Cn(.35+.3*Q,.5,2),ae.noise>0?1:0),ye=Math.min(window.devicePixelRatio||1,ae.maxRatio,K,Math.sqrt(QI/(fe*q))),F=Math.max(1,Math.round(fe*ye)),O=Math.max(1,Math.round(q*ye));(de.width!==F||de.height!==O)&&(de.width=F,de.height=O),ve.width=fe,ve.height=q,ve.ratio=F/fe},Te=()=>{Ce=!0,Ue()},Fe=ae=>{if(Ke=0,Ce&&(Ce=!1,Ge()),De)return;let R=ge.current,fe=Cn((ae-P)/1e3||0,0,.05);P=Math.max(P,ae),be+=fe*R.speed*(xe?.35:1),Ae<1&&(Ae=Math.min(1,Ae+fe/1.8));let q=1-Math.exp(-fe/.2),Q=R.follow&&me.seen?me.x:.5,K=R.follow&&me.seen?me.y:.5;$.x+=(Q-$.x)*q,$.y+=(K-$.y)*q;let ye=1-Math.exp(-fe/.08);T.x+=(me.x-T.x)*ye,T.y+=(me.y-T.y)*ye;let F=me.inside&&R.cursorShadow&&!xe;T.presence+=((F?1:0)-T.presence)*(1-Math.exp(-fe/(F?.25:.5)));for(let gt=_e.length-1;gt>=0;gt--)_e[gt].age+=fe,_e[gt].age>=2&&_e.splice(gt,1);z.fill(0),_e.forEach((gt,_t)=>{let Ve=gt.age;z[_t*4]=.05+Ve*1.05,z[_t*4+1]=.14+Ve*.14,z[_t*4+2]=.9*tv(Ve/.15)*(1-tv(Ve/2))});let O=ve.width,Z=ve.height,he=R.origin.anchor[0]*O,oe=R.origin.anchor[1]*Z,J=Math.cos(R.tilt),Ee=Math.sin(R.tilt),Be=R.origin.dir[0]*J-R.origin.dir[1]*Ee,qe=R.origin.dir[0]*Ee+R.origin.dir[1]*J;if(R.follow&&R.influence>0){let gt=$.x*O-he,_t=$.y*Z-oe,Ve=Math.hypot(gt,_t)||1,Fa=Be+(gt/Ve-Be)*R.influence,et=qe+(_t/Ve-qe)*R.influence,ya=Math.hypot(Fa,et)||1;Be=Fa/ya,qe=et/ya}let Xe=1-Math.pow(1-Ae,3);ie.viewport(0,0,de.width,de.height),ie.clearColor(0,0,0,0),ie.clear(ie.COLOR_BUFFER_BIT),ie.useProgram(Le.program),ie.bindVertexArray(Re);let Je=Le.uniforms;ie.uniform2f(Je.uResolution,de.width,de.height),ie.uniform1f(Je.uScale,ve.ratio),ie.uniform1f(Je.uTime,be),ie.uniform2f(Je.uSource,he,oe),ie.uniform2f(Je.uAim,Be,qe),ie.uniform1f(Je.uReach,Math.max(O,Z)),ie.uniform3f(Je.uColor,R.color[0],R.color[1],R.color[2]),ie.uniform1f(Je.uSpread,R.spread),ie.uniform1f(Je.uLength,R.length),ie.uniform1f(Je.uFade,R.fade),ie.uniform1f(Je.uSaturation,R.saturation),ie.uniform1f(Je.uPulsating,R.pulsating?1:0),ie.uniform1f(Je.uNoise,R.noise),ie.uniform1f(Je.uDistortion,R.distortion),ie.uniform1f(Je.uDensity,R.density),ie.uniform1f(Je.uSharpness,R.sharpness),ie.uniform1f(Je.uGlow,R.glow),ie.uniform1f(Je.uHaze,R.haze),ie.uniform1f(Je.uAtmosphere,R.atmosphere),ie.uniform1f(Je.uIntensity,R.intensity),ie.uniform4f(Je.uShadow,T.x*O,T.y*Z,T.presence,16),ie.uniform4fv(Je.uPulses,z),ie.uniform2f(Je.uIntro,Xe*2.6,tv(Ae/.5)),ie.uniform1f(Je.uLight,R.light?1:0),ie.uniform1f(Je.uOpacity,R.opacity),ie.drawArrays(ie.TRIANGLES,0,3);let Pt=Math.abs($.x-Q)>1e-4||Math.abs($.y-K)>1e-4||T.presence>.001&&Math.abs(T.x-me.x)+Math.abs(T.y-me.y)>1e-4||Math.abs((F?1:0)-T.presence)>.001||_e.length>0;(R.speed>0||Ae<1||Pt)&&we&&Ie&&(Ke=requestAnimationFrame(Fe))},Ue=()=>{Ke||De||!we||!Ie||(P=performance.now(),Ke=requestAnimationFrame(Fe))};te.current=()=>{Te(),Ue()};let ze=ae=>{let R=Y.getBoundingClientRect();return{x:(ae.clientX-R.left)/Math.max(1,R.width),y:(ae.clientY-R.top)/Math.max(1,R.height),inside:ae.clientX>=R.left&&ae.clientX<=R.right&&ae.clientY>=R.top&&ae.clientY<=R.bottom}},N=ae=>{let R=ze(ae);!me.inside&&R.inside&&(T.x=R.x,T.y=R.y),me.x=R.x,me.y=R.y,me.inside=R.inside,me.seen=!0,Ue()},b=ae=>{let R=ge.current;!ze(ae).inside||!R.clickPulse||xe||(_e.push({age:0}),_e.length>Fh&&_e.shift(),Ue())},B=()=>{me.inside=!1,Ue()},G=ae=>{ae.pointerType!=="mouse"&&B()};window.addEventListener("pointermove",N,{passive:!0}),window.addEventListener("pointerdown",b,{passive:!0}),window.addEventListener("pointerup",G,{passive:!0}),window.addEventListener("pointercancel",G,{passive:!0}),document.documentElement.addEventListener("pointerleave",B);let ce=ae=>{ae.preventDefault(),De=!0,cancelAnimationFrame(Ke),Ke=0},re=()=>W(ae=>ae+1);de.addEventListener("webglcontextlost",ce),de.addEventListener("webglcontextrestored",re);let ue=new ResizeObserver(()=>{Te(),Ue()});ue.observe(Y);let X=new IntersectionObserver(ae=>{we=ae.some(R=>R.isIntersecting),Ue()});X.observe(Y);let se=()=>{Ie=document.visibilityState!=="hidden",Ue()};return document.addEventListener("visibilitychange",se),Te(),Ue(),()=>{cancelAnimationFrame(Ke),te.current=null,ue.disconnect(),X.disconnect(),window.removeEventListener("pointermove",N),window.removeEventListener("pointerdown",b),window.removeEventListener("pointerup",G),window.removeEventListener("pointercancel",G),document.documentElement.removeEventListener("pointerleave",B),document.removeEventListener("visibilitychange",se),de.removeEventListener("webglcontextlost",ce),de.removeEventListener("webglcontextrestored",re),ie.isContextLost()||(ie.deleteVertexArray(Re),ie.deleteProgram(Le.program))}},[le]),(0,av.jsx)("div",{ref:I,className:`light-rays${w?` ${w}`:""}`,style:S,children:(0,av.jsx)("canvas",{ref:U,className:"light-rays__canvas","aria-hidden":"true"})})},nv=aR;var jn=at(ua(),1);var ro=at(kt(),1),nR=5e6,rs=160,kh=["lens","blob","cube","pill","torus","prism","diamond"],iv={lens:1.02,blob:1.08,cube:1.32,pill:1.02,torus:1,prism:1.18,diamond:1.05},Lw={lens:[0,0,0],blob:[.2,0,0],cube:[-.48,.62,0],pill:[0,0,0],torus:[-.5,.18,0],prism:[-.3,.45,0],diamond:[-.35,.5,0]},Dl={lens:[0,0],blob:[1,0],cube:[1,0],pill:[0,0],torus:[0,1],prism:[1,0],diamond:[1,0]},iR=/\.(mp4|webm|ogv|ogg|mov|m4v)(\?|#|$)/i,rR=`#version 300 es
const vec2 corners[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
void main() {
  gl_Position = vec4(corners[gl_VertexID], 0.0, 1.0);
}`,sR=`#version 300 es
precision highp float;
uniform vec2 uView;
uniform float uRatio;
uniform sampler2D uMedia;
uniform vec4 uMediaRect;
uniform float uMediaOn;
uniform sampler2D uText;
uniform float uTextOn;
uniform vec4 uBackground;
out vec4 fragColor;

void main() {
  vec2 w = gl_FragCoord.xy / uRatio;
  vec2 uv = vec2(w.x, uView.y - w.y) / uView;
  vec4 color = uBackground;
  if (uMediaOn > 0.5) {
    vec2 m = (uv - uMediaRect.xy) / uMediaRect.zw;
    if (m.x >= 0.0 && m.y >= 0.0 && m.x <= 1.0 && m.y <= 1.0) {
      vec4 media = texture(uMedia, m);
      color = media + color * (1.0 - media.a);
    }
  }
  if (uTextOn > 0.5) {
    vec4 text = texture(uText, uv);
    color = text + color * (1.0 - text.a);
  }
  fragColor = color;
}`,Aw={lens:`{
    float a = length(p - vec3(0.0, 0.0, -1.85)) - 2.13;
    float b = length(p - vec3(0.0, 0.0, 1.85)) - 2.13;
    float h = clamp(0.5 - 0.5 * (b - a) / 0.2, 0.0, 1.0);
    return mix(b, a, h) + 0.2 * h * (1.0 - h);
  }`,blob:`{
    vec3 q = p * 1.6;
    float t = uTime;
    float n = sin(q.x + t * 1.1) * sin(q.y * 1.15 - t * 0.9) * sin(q.z * 0.95 + t * 0.8);
    n += 0.45 * sin(q.x * 1.6 - t * 0.6 + q.z) * sin(q.y * 1.9 + t * 1.2 + q.x * 0.5);
    return (length(p) - 0.92 - 0.085 * n) * 0.78;
  }`,cube:`{
    vec3 q = abs(p) - vec3(0.6);
    return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - 0.16;
  }`,pill:`{
    float outline = length(vec2(max(abs(p.x) - 0.58, 0.0), p.y)) - 0.42;
    vec2 q = vec2(outline + 0.16, abs(p.z) - 0.16);
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 0.16;
  }`,torus:`{
    vec2 q = vec2(length(p.xy) - 0.68, p.z);
    return length(q) - 0.3;
  }`,prism:`{
    vec3 q = abs(p);
    float side = max(q.x * 0.866025 + p.y * 0.5, -p.y) - 0.5;
    float d = max(q.z - 0.34, side);
    return d - 0.08;
  }`,diamond:`{
    vec3 q = abs(p);
    return (q.x + q.y * 0.92 + q.z * 1.25 - 0.98) * 0.5;
  }`},oR=`
  float rim = tr.mode > 1.5 ? 1.0 - smoothstep(0.3, 0.55, clamp(-dot(rd, tr.n), 0.0, 1.0)) : tr.mode;
  if (rim > 0.0) {
    vec2 offsets[3] = vec2[3](vec2(0.33, 0.33), vec2(-0.33, 0.25), vec2(0.25, -0.33));
    float scatter = (length(tx) + length(ty)) / max(uBound, 1.0);
    for (int k = 0; k < 3; k++) {
      vec2 sub = w + offsets[k] * pixel;
      vec3 subDir = normalize(vec3(sub, 0.0) - camera);
      Trace st = traceSurface(ro, subDir, eps, pixel);
      if (st.mode > 1.5 && (uTint.a > 0.0 || bandOf(clamp(-dot(subDir, st.n), 0.0, 1.0), scatter) < 1.0)) {
        traceInterior(st, subDir, eps);
      }
      color += shadeTrace(st, subDir, background, tone, sub, tx, ty, rx, ry);
    }
    color *= 0.25;
  }`,lR=(t,e,a)=>`#version 300 es
precision highp float;
uniform vec2 uView;
uniform float uRatio;
uniform float uFocal;
uniform vec3 uCenter;
uniform mat3 uInverse;
uniform float uScale;
uniform float uBound;
uniform float uMorph;
uniform float uRipple;
uniform float uTime;
uniform float uIor;
uniform float uDispersion;
uniform float uReflection;
uniform float uFrost;
uniform vec4 uTint;
uniform float uShadow;
uniform vec3 uLight;
uniform float uPresence;
uniform sampler2D uMedia;
uniform vec4 uMediaRect;
uniform float uMediaOn;
uniform sampler2D uText;
uniform float uTextOn;
uniform vec4 uBackground;
uniform float uPass;
uniform sampler2D uShadowMap;
uniform vec4 uShadowBox;
uniform vec2 uShadowSize;
out vec4 fragColor;

float shapeA(vec3 p) ${Aw[t]}
float shapeB(vec3 p) ${Aw[e]}

float field(vec3 p) {
  float d = shapeA(p);
  ${t!==e?"d = mix(d, shapeB(p), uMorph);":""}
  if (uRipple > 0.0) {
    d += uRipple * sin(p.x * 3.1 + uTime * 2.3) * sin(p.y * 3.4 - uTime * 1.9) * sin(p.z * 2.9 + uTime * 1.6);
  }
  return d;
}

float map(vec3 w) {
  return field(uInverse * (w - uCenter)) * uScale;
}

vec3 normalAt(vec3 w) {
  float e = 0.35;
  vec2 k = vec2(1.0, -1.0);
  return normalize(
    k.xyy * map(w + k.xyy * e) +
    k.yyx * map(w + k.yyx * e) +
    k.yxy * map(w + k.yxy * e) +
    k.xxx * map(w + k.xxx * e)
  );
}

vec4 content(vec2 w, vec2 gx, vec2 gy) {
  vec2 uv = vec2(w.x, uView.y - w.y) / uView;
  vec2 dx = vec2(gx.x, -gx.y) / uView;
  vec2 dy = vec2(gy.x, -gy.y) / uView;
  vec4 color = uBackground;
  if (uMediaOn > 0.5) {
    vec2 m = (uv - uMediaRect.xy) / uMediaRect.zw;
    vec2 inside = step(vec2(0.0), m) * step(m, vec2(1.0));
    vec4 media = textureGrad(uMedia, m, dx / uMediaRect.zw, dy / uMediaRect.zw) * inside.x * inside.y;
    color = media + color * (1.0 - media.a);
  }
  if (uTextOn > 0.5) {
    vec4 text = textureGrad(uText, uv, dx, dy);
    color = text + color * (1.0 - text.a);
  }
  return color;
}

vec4 frosted(vec2 w, vec2 gx, vec2 gy) {
  if (uFrost <= 0.0) return content(w, gx, gy);
  float r = uFrost * 16.0;
  vec2 bx = gx + vec2(r * 0.35, 0.0);
  vec2 by = gy + vec2(0.0, r * 0.35);
  vec4 sum = content(w, bx, by) * 0.2;
  for (int i = 0; i < 8; i++) {
    float a = float(i) * 0.785398 + 0.3;
    sum += content(w + vec2(cos(a), sin(a)) * r * (0.55 + 0.45 * float(i & 1)), bx, by) * 0.1;
  }
  return sum;
}

vec3 studio(vec3 d) {
  vec2 a = vec2(atan(d.x, d.z), d.y);
  float key = smoothstep(0.42, 0.22, abs(a.x + 0.62)) * smoothstep(0.3, 0.12, abs(a.y - 0.5));
  float strip = smoothstep(0.12, 0.05, abs(a.x - 0.95)) * smoothstep(0.8, 0.35, abs(a.y - 0.05));
  float dome = smoothstep(0.0, 1.0, d.z) * 0.04;
  return vec3(18.0) * key + vec3(8.0) * strip + vec3(dome);
}

vec4 light(vec3 d, float weight) {
  vec3 c = studio(d) * weight;
  float a = clamp(max(c.r, max(c.g, c.b)), 0.0, 1.0);
  return vec4(min(c, vec3(a)), a);
}

vec2 landing(vec3 o, vec3 d, vec2 fallback) {
  if (d.z > -0.0005) return fallback;
  return o.xy + d.xy * (-o.z / d.z);
}

float shadowAt(vec2 w, out float caustic) {
  caustic = 0.0;
  if (uShadow <= 0.0) return 0.0;
  vec3 p = vec3(w, 0.0);
  vec2 footprint = uCenter.xy + uLight.xy / uLight.z * uCenter.z;
  if (length(w - footprint) > uBound * 1.6) return 0.0;
  float t = 2.0;
  float occlusion = 1.0;
  float deepest = 1e5;
  for (int i = 0; i < 28; i++) {
    float h = map(p + uLight * t);
    deepest = min(deepest, h);
    if (h > 0.0) occlusion = min(occlusion, 6.0 * h / t);
    if (t > uCenter.z * 2.6 + uBound * 2.0) break;
    t += clamp(abs(h) * 0.8, 2.0, uBound * 0.25);
  }
  if (deepest > 0.0) return (1.0 - clamp(occlusion, 0.0, 1.0)) * 0.36;
  float depth = -deepest / max(uBound, 1.0);
  caustic = smoothstep(0.12, 0.5, depth) * (uIor - 1.0) * 2.0;
  return exp(-depth * 14.0) * 0.42;
}

vec2 shadowSample(vec2 w) {
  if (uShadow <= 0.0) return vec2(0.0);
  vec2 uv = (w - uShadowBox.xy) / uShadowBox.zw;
  if (any(lessThan(uv, vec2(0.0))) || any(greaterThan(uv, vec2(1.0)))) return vec2(0.0);
  vec2 s = textureLod(uShadowMap, uv, 0.0).rg;
  return vec2(s.x * 0.42, s.y * 2.0);
}

vec2 lighting(vec2 w, float under) {
  vec2 s = shadowSample(w);
  float dark = s.x * uShadow * uPresence;
  float glow = clamp(s.y * uShadow * uPresence, 0.0, 1.0) * mix(0.12, 0.3, under);
  return vec2(dark * mix(0.45, 1.0, under), glow);
}

vec4 shade(vec4 color, vec2 factors) {
  vec3 rgb = color.rgb * (1.0 - factors.x);
  float alpha = color.a + factors.x - color.a * factors.x;
  rgb = vec3(factors.y) + rgb * (1.0 - factors.y);
  alpha = factors.y + alpha * (1.0 - factors.y);
  return vec4(rgb, alpha);
}

struct Trace {
  float mode;
  float cover;
  vec3 p;
  vec3 n;
  vec3 q;
  vec3 inside;
  vec3 exitNormal;
  vec3 exitDir;
  float escaped;
  float travel;
  float bounces;
};

Trace traceSurface(vec3 ro, vec3 rd, float eps, float pixel) {
  Trace tr;
  tr.mode = 0.0;
  tr.cover = 0.0;
  tr.p = vec3(0.0);
  tr.n = vec3(0.0, 0.0, 1.0);
  tr.q = vec3(0.0);
  tr.inside = vec3(0.0, 0.0, -1.0);
  tr.exitNormal = vec3(0.0, 0.0, 1.0);
  tr.exitDir = vec3(0.0, 0.0, -1.0);
  tr.escaped = 0.0;
  tr.travel = 0.0;
  tr.bounces = 0.0;
  vec3 oc = ro - uCenter;
  float b = dot(oc, rd);
  float c = dot(oc, oc) - uBound * uBound;
  float disc = b * b - c;
  if (disc <= 0.0 || uPresence <= 0.0) return tr;
  float sq = sqrt(disc);
  float t = max(-b - sq, 0.0);
  float tEnd = -b + sq;
  float closest = 1e5;
  float closestT = t;
  bool hit = false;
  for (int i = 0; i < 96; i++) {
    float d = map(ro + rd * t);
    if (d < closest) {
      closest = d;
      closestT = t;
    }
    if (d < eps) {
      hit = true;
      break;
    }
    t += d * 0.9;
    if (t > tEnd) break;
  }
  if (!hit && closest < pixel * 0.35) {
    hit = true;
    t = closestT;
  }
  if (!hit) {
    tr.cover = clamp(1.0 - closest / (pixel * 1.2), 0.0, 1.0) * uPresence;
    if (tr.cover > 0.0) {
      tr.mode = 1.0;
      tr.p = ro + rd * closestT;
      tr.n = normalAt(tr.p);
    }
    return tr;
  }
  tr.mode = 2.0;
  tr.p = ro + rd * t;
  tr.n = normalAt(tr.p);
  return tr;
}

void traceInterior(inout Trace tr, vec3 rd, float eps) {
  vec3 inside = refract(rd, tr.n, 1.0 / uIor);
  vec3 q = tr.p + inside * eps * 4.0;
  vec3 exitDir = inside;
  bool escaped = false;
  for (int bounce = 0; bounce < 3; bounce++) {
    for (int i = 0; i < 64; i++) {
      float d = map(q);
      if (d > -eps) break;
      float stepLength = max(-d * 0.9, eps);
      q += inside * stepLength;
      tr.travel += stepLength;
    }
    vec3 n2 = normalAt(q);
    tr.exitNormal = n2;
    vec3 out1 = refract(inside, -n2, uIor);
    if (dot(out1, out1) > 0.0) {
      exitDir = out1;
      escaped = true;
      break;
    }
    inside = reflect(inside, -n2);
    q += inside * eps * 4.0;
    tr.bounces += 1.0;
  }
  if (!escaped) exitDir = inside;
  if (exitDir.z > -0.2) exitDir = normalize(vec3(exitDir.xy, -0.2 - abs(exitDir.z)));
  tr.q = q;
  tr.inside = inside;
  tr.exitDir = exitDir;
  tr.escaped = escaped ? 1.0 : 0.0;
}

float bandOf(float cosi, float scatter) {
  return max(smoothstep(0.42, 0.12, cosi), smoothstep(0.06, 0.24, scatter));
}

vec4 shadeTrace(Trace tr, vec3 rd, vec4 background, vec4 tone, vec2 w, vec2 tx, vec2 ty, vec2 rx, vec2 ry) {
  if (tr.mode < 0.5) return background;
  vec3 mirrorDir = reflect(rd, tr.n);
  if (tr.mode < 1.5) {
    vec4 edgeTone = tone * uReflection * 0.8 + light(mirrorDir, uReflection) * 0.5;
    return mix(background, edgeTone + background * (1.0 - edgeTone.a), tr.cover * 0.7);
  }
  float cosi = clamp(-dot(rd, tr.n), 0.0, 1.0);
  float f0 = pow((uIor - 1.0) / (uIor + 1.0), 2.0);
  float fresnel = f0 + (1.0 - f0) * pow(1.0 - cosi, 5.0);
  float band = bandOf(cosi, (length(tx) + length(ty)) / max(uBound, 1.0));

  vec4 mirror = tone * uReflection;
  vec4 transmitted = tone;
  if (band < 1.0) {
    mirror = mirrorDir.z < -0.0005 ? frosted(landing(tr.p, mirrorDir, w), rx, ry) * uReflection : light(mirrorDir, uReflection);
    vec2 hitT = landing(tr.q, tr.exitDir, w);
    vec4 green = frosted(hitT, tx, ty);
    vec4 red = green;
    vec4 blue = green;
    if (tr.escaped > 0.5 && uDispersion > 0.0) {
      vec3 spread = vec3(-1.0, 0.0, 1.0) * uDispersion * 0.06;
      vec3 dirR = refract(tr.inside, -tr.exitNormal, uIor + spread.x);
      vec3 dirB = refract(tr.inside, -tr.exitNormal, uIor + spread.z);
      if (dot(dirR, dirR) > 0.0 && dirR.z < -0.2) red = frosted(landing(tr.q, dirR, hitT), tx, ty);
      if (dot(dirB, dirB) > 0.0 && dirB.z < -0.2) blue = frosted(landing(tr.q, dirB, hitT), tx, ty);
    }
    vec2 factors = lighting(hitT, 0.0);
    red = shade(red, factors);
    green = shade(green, factors);
    blue = shade(blue, factors);
    transmitted = mix(vec4(red.r, green.g, blue.b, green.a), tone, band);
    mirror = mix(mirror, tone * uReflection, band);
  }

  vec3 tint = pow(max(uTint.rgb, vec3(0.001)), vec3(uTint.a * tr.travel / max(uBound, 1.0)));
  transmitted.rgb *= tint;
  float body = (1.0 - dot(tint, vec3(0.3333))) * 0.7;
  transmitted += vec4(uTint.rgb * body, body) * (1.0 - transmitted.a);

  vec4 reflected = mirrorDir.z < -0.0005 ? mirror * fresnel : light(mirrorDir, uReflection * fresnel);
  vec4 glass = reflected + transmitted * (1.0 - reflected.a);
  float edge = 1.0 - smoothstep(0.04, 0.3, cosi);
  glass = mix(glass, mirror + background * (1.0 - mirror.a), edge);
  vec2 facing = normalize(vec2(-0.42, 0.55));
  float rimLight = pow(1.0 - cosi, 3.0) * (0.25 + 0.75 * abs(dot(normalize(tr.n.xy + 1e-5), facing))) * 0.55 * uReflection;
  rimLight *= smoothstep(0.0, 0.08, cosi);
  glass = vec4(rimLight) + glass * (1.0 - rimLight);
  return mix(background, glass, uPresence);
}

void main() {
  if (uPass > 0.5) {
    float caustic;
    float dark = shadowAt(uShadowBox.xy + gl_FragCoord.xy / uShadowSize * uShadowBox.zw, caustic);
    fragColor = vec4(dark / 0.42, caustic * 0.5, 0.0, 1.0);
    return;
  }
  vec2 w = gl_FragCoord.xy / uRatio;
  vec3 camera = vec3(uView * 0.5, uFocal);
  vec3 ro = camera;
  vec3 rd = normalize(vec3(w, 0.0) - camera);
  float pixel = 1.0 / uRatio;
  float eps = 0.25 * pixel;

  Trace tr = traceSurface(ro, rd, eps, pixel);
  if (tr.mode > 1.5) traceInterior(tr, rd, eps);
  vec2 hitT = tr.mode > 1.5 ? landing(tr.q, tr.exitDir, w) : w;
  vec2 hitR = tr.mode > 0.5 ? landing(tr.p, reflect(rd, tr.n), w) : w;
  vec2 tx = dFdx(hitT);
  vec2 ty = dFdy(hitT);
  vec2 rx = dFdx(hitR);
  vec2 ry = dFdy(hitR);
  vec2 wx = dFdx(w);
  vec2 wy = dFdy(w);

  vec4 background = shade(content(w, wx, wy), lighting(w, 1.0));
  vec4 tone = tr.mode > 0.5 ? content(uCenter.xy, vec2(uBound * 1.4, 0.0), vec2(0.0, uBound * 1.4)) : vec4(0.0);
  vec4 color = shadeTrace(tr, rd, background, tone, w, tx, ty, rx, ry);
  ${a?oR:""}
  fragColor = color;
}`,Wt=(t,e,a)=>Math.min(a,Math.max(e,t)),Ew=t=>{let e=String(t||"").trim(),a=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e);if(a){let i=a[1].length===3?a[1].replace(/./g,r=>r+r):a[1];return[0,2,4].map(r=>parseInt(i.slice(r,r+2),16)/255).concat(1)}let n=/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,/]+([\d.]+%?))?/i.exec(e);if(n){let i=n[4]===void 0?1:n[4].endsWith("%")?parseFloat(n[4])/100:parseFloat(n[4]);return[n[1],n[2],n[3]].map(r=>Wt(parseFloat(r)/255,0,1)).concat(Wt(i,0,1))}return null},Iw=(t,e,a)=>{let n=t.createShader(e);return n?(t.shaderSource(n,a),t.compileShader(n),n):null},uR=t=>{let e=Wt(t,0,1);return e*e*e*(e*(e*6-15)+10)},Pl=(t,e,a)=>{let n=Math.cos(t/2),i=Math.sin(t/2),r=Math.cos(e/2),s=Math.sin(e/2),o=Math.cos(a/2),l=Math.sin(a/2);return[i*r*o-n*s*l,n*s*o+i*r*l,n*r*l-i*s*o,n*r*o+i*s*l]},zh=(t,e)=>[t[3]*e[0]+t[0]*e[3]+t[1]*e[2]-t[2]*e[1],t[3]*e[1]-t[0]*e[2]+t[1]*e[3]+t[2]*e[0],t[3]*e[2]+t[0]*e[1]-t[1]*e[0]+t[2]*e[3],t[3]*e[3]-t[0]*e[0]-t[1]*e[1]-t[2]*e[2]],rv=(t,e,a)=>{let n=t[0]*e[0]+t[1]*e[1]+t[2]*e[2]+t[3]*e[3],i=n<0?e.map(u=>-u):e;if(n=Math.abs(n),n>.9995){let u=t.map((h,f)=>h+(i[f]-h)*a),d=Math.hypot(...u);return u.map(h=>h/d)}let r=Math.acos(n),s=Math.sin(r),o=Math.sin((1-a)*r)/s,l=Math.sin(a*r)/s;return t.map((u,d)=>u*o+i[d]*l)},Rw=(t,e)=>[Math.sin(t*.37)*e*.35+Math.sin(t*.71+1.3)*e*.12,Math.sin(t*.29+.8)*e*.2+Math.cos(t*.53)*e*.08],cR=([t,e,a,n])=>[1-2*(e*e+a*a),2*(t*e+a*n),2*(t*a-e*n),2*(t*e-a*n),1-2*(t*t+a*a),2*(e*a+t*n),2*(t*a+e*n),2*(e*a-t*n),1-2*(t*t+e*e)],dR=({text:t="Look closer.",textColor:e,fontFamily:a,fontWeight:n=600,fontSize:i,src:r,fit:s="cover",background:o="transparent",shape:l="torus",shapes:u,size:d=260,refraction:h=1,dispersion:f=.35,reflection:p=1,frost:v=0,color:_="#ffffff",tint:g=0,shadow:c=.5,elevation:m=.4,interaction:x="follow",smoothness:y=.5,wobble:C=.5,spin:A=.3,idle:E=!0,morphOnClick:D=!0,onShapeChange:w,position:S=[.5,.5],intro:I=!0,maxDevicePixelRatio:U=2,className:te="",style:le,children:W})=>{let ne=(0,jn.useRef)(null),ge=(0,jn.useRef)(null),Y=(0,jn.useRef)(null),de=(0,jn.useRef)(null),[ie,Le]=(0,jn.useState)(0),xe=Array.isArray(u)&&u.length?u.filter(me=>kh.includes(me)):kh,Re={text:String(t??""),textColor:e,fontFamily:a,fontWeight:n,fontSize:i,src:r,fit:s,background:Ew(o)||[0,0,0,0],shape:kh.includes(l)?l:"torus",cycle:xe.length?xe:kh,size:Math.max(16,d),ior:1+.5*Wt(h,0,2),dispersion:Wt(f,0,1),reflection:Wt(p,0,2),frost:Wt(v,0,1),color:Ew(_)||[1,1,1,1],tint:Wt(g,0,1),shadow:Wt(c,0,1),elevation:Wt(m,0,3),interaction:x,smoothness:Wt(y,0,1),wobble:Wt(C,0,1),spin:A,idle:E,morphOnClick:D,onShapeChange:w,position:[Wt(S?.[0]??.5,0,1),Wt(S?.[1]??.5,0,1)],intro:I,maxRatio:Wt(U,.5,3)},ve=(0,jn.useRef)(Re);return ve.current=Re,(0,jn.useEffect)(()=>{de.current?.()}),(0,jn.useEffect)(()=>{let me=ne.current,$=ge.current;if(!me||!$)return;let T=$.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});if(!T)return;let _e=T.getExtension("KHR_parallel_shader_compile"),z=Iw(T,T.VERTEX_SHADER,rR),be=new Map,Ae=H=>{let V=H==="content"?H:`${H}>${Ue.ratio<1.75?1:0}`;if(be.has(V))return be.get(V);let[k,pe,Se]=V.split(">"),Pe=Iw(T,T.FRAGMENT_SHADER,V==="content"?sR:lR(k,pe,Se==="1")),Oe=T.createProgram();T.attachShader(Oe,z),T.attachShader(Oe,Pe),T.linkProgram(Oe);let ke={program:Oe,fragment:Pe,uniforms:null,failed:!1};return be.set(V,ke),ke},Ke=H=>{if(H.failed)return!1;if(H.uniforms)return!0;if(_e&&!T.getProgramParameter(H.program,_e.COMPLETION_STATUS_KHR))return!1;if(!T.getProgramParameter(H.program,T.LINK_STATUS))return console.error(T.getShaderInfoLog(H.fragment)||T.getProgramInfoLog(H.program)),H.failed=!0,!1;let V={},k=T.getProgramParameter(H.program,T.ACTIVE_UNIFORMS);for(let pe=0;pe<k;pe++){let Se=T.getActiveUniform(H.program,pe);Se&&(V[Se.name]=T.getUniformLocation(H.program,Se.name))}return H.uniforms=V,!0},P=window.matchMedia("(prefers-reduced-motion: reduce)").matches,we=T.createVertexArray(),Ie=()=>{let H=T.createTexture();return T.bindTexture(T.TEXTURE_2D,H),T.texParameteri(T.TEXTURE_2D,T.TEXTURE_MIN_FILTER,T.LINEAR_MIPMAP_LINEAR),T.texParameteri(T.TEXTURE_2D,T.TEXTURE_MAG_FILTER,T.LINEAR),T.texParameteri(T.TEXTURE_2D,T.TEXTURE_WRAP_S,T.CLAMP_TO_EDGE),T.texParameteri(T.TEXTURE_2D,T.TEXTURE_WRAP_T,T.CLAMP_TO_EDGE),T.texImage2D(T.TEXTURE_2D,0,T.RGBA,1,1,0,T.RGBA,T.UNSIGNED_BYTE,new Uint8Array(4)),T.generateMipmap(T.TEXTURE_2D),H},De=Ie(),Ce=Ie(),Ge=T.createTexture();T.bindTexture(T.TEXTURE_2D,Ge),T.texParameteri(T.TEXTURE_2D,T.TEXTURE_MIN_FILTER,T.LINEAR),T.texParameteri(T.TEXTURE_2D,T.TEXTURE_MAG_FILTER,T.LINEAR),T.texParameteri(T.TEXTURE_2D,T.TEXTURE_WRAP_S,T.CLAMP_TO_EDGE),T.texParameteri(T.TEXTURE_2D,T.TEXTURE_WRAP_T,T.CLAMP_TO_EDGE),T.texImage2D(T.TEXTURE_2D,0,T.RGBA,rs,rs,0,T.RGBA,T.UNSIGNED_BYTE,null);let Te=T.createFramebuffer();T.bindFramebuffer(T.FRAMEBUFFER,Te),T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Ge,0),T.bindFramebuffer(T.FRAMEBUFFER,null);let Fe=document.createElement("canvas"),Ue={width:1,height:1,ratio:1},ze={src:null,clip:null,image:null,ready:!1,width:1,height:1},N={key:"",ready:!1},b={x:0,y:0,inside:!1,down:!1,grabbed:!1,offsetX:0,offsetY:0,startX:0,startY:0},B={x:0,y:0,vx:0,vy:0,spin:0,ripple:0,dirX:1,dirY:0,anchorX:0,anchorY:0},G={stretch:1,vstretch:0,tiltX:0,vtiltX:0,tiltY:0,vtiltY:0,scale:0,vscale:0},ce=!1,re=!1,ue={from:ve.current.shape,to:ve.current.shape,t:1,pending:null},X=ve.current.shape,se=ve.current.intro&&!P&&ie===0?0:1;se===1&&(G.scale=1);let ae=0,R=Math.random()*20,fe=0,q=!1,Q=0,K=0,ye=1e3/60,F=0,O=!1,Z=!0,he=document.visibilityState!=="hidden",oe=!1,J=null,Ee=()=>{let H=ve.current,V=getComputedStyle(me),k=H.fontFamily||V.fontFamily||"sans-serif",pe=H.textColor||V.color||"#ffffff",Se=$.width,Pe=$.height,Oe=[H.text,k,pe,H.fontWeight,H.fontSize,Se,Pe].join("|");if(Oe===N.key)return;N.key=Oe,Fe.width=Se,Fe.height=Pe;let ke=Fe.getContext("2d");ke.clearRect(0,0,Se,Pe);let Ye=H.text.split(`
`);if(H.text.trim()){let We=Ue.ratio,$e=qt=>`${H.fontWeight} ${qt}px ${k}`,ot=H.fontSize?H.fontSize*We:Pe*.36;if(!H.fontSize){ke.font=$e(100);let qt=Math.max(...Ye.map(ui=>ke.measureText(ui).width),1);ot=Math.min(Se*.84*100/qt,Pe*.64/(Ye.length*1.02))}ke.font=$e(ot),ke.fillStyle=pe,ke.textAlign="center",ke.textBaseline="alphabetic","letterSpacing"in ke&&(ke.letterSpacing=`${-.03*ot}px`);let xt=ke.measureText("Hg"),vt=xt.actualBoundingBoxAscent||ot*.72,St=xt.actualBoundingBoxDescent||ot*.2,Ze=ot*1.02,Ot=Ze*(Ye.length-1)+vt+St,ut=(Pe-Ot)/2+vt;Ye.forEach(qt=>{ke.fillText(qt,Se/2,ut),ut+=Ze})}T.bindTexture(T.TEXTURE_2D,Ce),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),T.texImage2D(T.TEXTURE_2D,0,T.RGBA,T.RGBA,T.UNSIGNED_BYTE,Fe),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),T.generateMipmap(T.TEXTURE_2D),N.ready=!!H.text.trim()},Be=()=>{ze.clip&&(ze.clip.pause(),ze.clip.removeAttribute("src"),ze.clip.load(),ze.clip=null)},qe=()=>{let H=ve.current;if(H.src!==ze.src&&(Be(),ze.src=H.src,ze.ready=!1,ze.image=null,!!H.src))if(iR.test(H.src)){let V=document.createElement("video");V.crossOrigin="anonymous",V.muted=!0,V.loop=!0,V.playsInline=!0,V.autoplay=!0,V.preload="auto",V.src=H.src,V.addEventListener("loadeddata",()=>{ze.clip===V&&(ze.width=V.videoWidth||1,ze.height=V.videoHeight||1,ze.ready=!0,et())}),V.play().catch(()=>{}),ze.clip=V}else{let V=new Image;V.crossOrigin="anonymous",V.decoding="async",V.onload=()=>{q||ze.image!==V||(ze.width=V.naturalWidth||1,ze.height=V.naturalHeight||1,T.bindTexture(T.TEXTURE_2D,De),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),T.texImage2D(T.TEXTURE_2D,0,T.RGBA,T.RGBA,T.UNSIGNED_BYTE,V),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),T.generateMipmap(T.TEXTURE_2D),ze.ready=!0,et())},V.src=H.src,ze.image=V}},Xe=!1,Je=()=>{let H=ve.current,V=me.getBoundingClientRect(),k=Math.max(1,V.width),pe=Math.max(1,V.height),Se=Math.min(window.devicePixelRatio||1,H.maxRatio,Math.sqrt(nR/(k*pe))),Pe=Math.max(1,Math.round(k*Se)),Oe=Math.max(1,Math.round(pe*Se));if(($.width!==Pe||$.height!==Oe)&&($.width=Pe,$.height=Oe),Ue.width=k,Ue.height=pe,Ue.ratio=Pe/k,!ce)B.x=H.position[0]*k,B.y=H.position[1]*pe,B.anchorX=B.x,B.anchorY=B.y,ce=!0;else if(H.interaction==="drag"){let ke=dt()*1.08;B.anchorX=Wt(B.anchorX,ke,Math.max(ke,k-ke)),B.anchorY=Wt(B.anchorY,ke,Math.max(ke,pe-ke))}Ee()},Pt=()=>{Xe=!0,et()},dt=()=>{let H=ve.current;return Math.min(H.size/2,Math.min(Ue.width,Ue.height)*.36)},gt=(H,V)=>{T.activeTexture(T.TEXTURE0),T.bindTexture(T.TEXTURE_2D,De),T.uniform1i(H.uMedia,0),T.activeTexture(T.TEXTURE1),T.bindTexture(T.TEXTURE_2D,Ce),T.uniform1i(H.uText,1),T.uniform2f(H.uView,Ue.width,Ue.height),T.uniform1f(H.uRatio,Ue.ratio);let k=[0,0,1,1];if(ze.ready){let Se=Ue.width/Ue.height,Pe=ze.width/ze.height;if(Pe>Se==(V.fit!=="contain")){let Oe=Pe/Se;k=[(1-Oe)/2,0,Oe,1]}else{let Oe=Se/Pe;k=[0,(1-Oe)/2,1,Oe]}}T.uniform4f(H.uMediaRect,k[0],k[1],k[2],k[3]),T.uniform1f(H.uMediaOn,ze.ready?1:0),T.uniform1f(H.uTextOn,N.ready?1:0);let pe=V.background;T.uniform4f(H.uBackground,pe[0]*pe[3],pe[1]*pe[3],pe[2]*pe[3],pe[3])},_t=()=>{let H=ve.current,V=dt(),k=H.idle&&!P?Rw(R,V):[0,0],pe=V*1.08;B.anchorX=Wt(B.x,pe,Math.max(pe,Ue.width-pe))-k[0],B.anchorY=Wt(B.y,pe,Math.max(pe,Ue.height-pe))-k[1]},Ve=(H,V,k,pe,Se)=>{let Pe=`v${H}`,Oe=Math.max(1,Math.ceil(Se/(1/240))),ke=Se/Oe;for(let We=0;We<Oe;We++)G[Pe]+=(k*k*(V-G[H])-2*pe*k*G[Pe])*ke,G[H]+=G[Pe]*ke;let Ye=Math.abs(V-G[H])<5e-4&&Math.abs(G[Pe])<.002;return Ye&&(G[H]=V,G[Pe]=0),!Ye},Fa=H=>{if(fe=0,Xe&&(Xe=!1,Je()),oe)return;let V=H-K;if(K=H,V>2&&V<100&&(ye+=(V-ye)*.1),O&&F<Math.round(12/ye)-1){F+=1,Z&&he&&(fe=requestAnimationFrame(Fa));return}F=0;let k=ve.current,pe=Wt((H-Q)/1e3||0,0,.05);Q=Math.max(Q,H),ae+=pe;let Se=!1;if(k.shape!==X&&(X=k.shape,ue.pending=k.shape),ue.pending&&ue.t>=1){let Mt=`${ue.to}>${ue.pending}`,Vi=Ae(Mt);Ke(Vi)&&(Ae(`${ue.pending}>${ue.pending}`),ue.from=ue.to,ue.to=ue.pending,ue.pending=null,ue.t=0,G.vstretch-=2.5*k.wobble,ue.to!==ue.from&&k.onShapeChange?.(ue.to)),Se=!0}if(ue.t<1&&(ue.t=Math.min(1,ue.t+pe/(P?.35:.85)),Se=!0),k.morphOnClick&&k.cycle.length>1&&!ue.pending){let Mt=k.cycle.indexOf(ue.to);Ae(`${ue.to}>${k.cycle[(Mt+1)%k.cycle.length]}`)}let Pe=dt();!b.grabbed&&k.interaction!=="drag"&&(B.anchorX=k.position[0]*Ue.width,B.anchorY=k.position[1]*Ue.height);let Oe=k.idle&&!P;Oe&&!b.grabbed&&(R+=pe,Se=!0);let ke=Oe?Rw(R,Pe):[0,0],Ye=B.anchorX+ke[0],We=B.anchorY+ke[1];k.interaction==="follow"&&b.inside&&(Ye=b.x,We=b.y);let $e=(b.grabbed?34:24)*Math.pow(.18,k.smoothness)*(P?1.6:1),ot=Math.max(1,Math.ceil(pe/(1/240))),xt=pe/ot;if(b.grabbed&&(Ye=b.x-b.offsetX,We=b.y-b.offsetY,re=!1),re){let Mt=Pe*1.08;for(let Vi=0;Vi<ot;Vi++){B.x+=B.vx*xt,B.y+=B.vy*xt;let mu=Math.exp(-xt*1.4);B.vx*=mu,B.vy*=mu,(B.x<Mt||B.x>Ue.width-Mt)&&(B.x=Wt(B.x,Mt,Math.max(Mt,Ue.width-Mt)),G.vstretch-=Math.min(4,Math.abs(B.vx)*.0016)*k.wobble,B.vx*=-.62),(B.y<Mt||B.y>Ue.height-Mt)&&(B.y=Wt(B.y,Mt,Math.max(Mt,Ue.height-Mt)),G.vstretch-=Math.min(4,Math.abs(B.vy)*.0016)*k.wobble,B.vy*=-.62)}Math.hypot(B.vx,B.vy)<30&&(re=!1,_t()),Se=!0}else{for(let Mt=0;Mt<ot;Mt++)B.vx+=($e*$e*(Ye-B.x)-2*.86*$e*B.vx)*xt,B.vy+=($e*$e*(We-B.y)-2*.86*$e*B.vy)*xt,B.x+=B.vx*xt,B.y+=B.vy*xt;(Math.abs(Ye-B.x)+Math.abs(We-B.y)>.05||Math.hypot(B.vx,B.vy)>.5)&&(Se=!0)}let vt=Math.hypot(B.vx,B.vy);vt>1&&(B.dirX=B.vx/vt,B.dirY=B.vy/vt);let St=1+Wt(vt/1800,0,.55)*k.wobble*(P?0:1);Se=Ve("stretch",St,13,.32,pe)||Se;let Ze=P?0:45e-5;Se=Ve("tiltX",Wt(B.vy*Ze,-.7,.7),9,.5,pe)||Se,Se=Ve("tiltY",Wt(B.vx*Ze,-.7,.7),9,.5,pe)||Se,!P&&(ue.to==="blob"||ue.from==="blob"&&ue.t<1)&&(Se=!0),!P&&k.spin&&(B.spin+=pe*k.spin,Se=!0);let Ot=ue.t<1?`${ue.from}>${ue.to}`:`${ue.to}>${ue.to}`,ut=Ae(Ot);if(Ke(ut)?J=ut:Se=!0,J&&(se<1&&(se=Math.min(1,se+pe/.5),Se=!0),Se=Ve("scale",1,11,.52,pe)||Se),B.ripple+=((ue.t<1?.05*k.wobble*Math.sin(Math.PI*ue.t):0)-B.ripple)*(1-Math.exp(-pe/.08)),ze.clip&&ze.ready&&!ze.clip.paused&&(T.bindTexture(T.TEXTURE_2D,De),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),T.texImage2D(T.TEXTURE_2D,0,T.RGBA,T.RGBA,T.UNSIGNED_BYTE,ze.clip),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),T.generateMipmap(T.TEXTURE_2D),Se=!0),!J){let Mt=Ae("content");Ke(Mt)&&(T.viewport(0,0,$.width,$.height),T.clearColor(0,0,0,0),T.clear(T.COLOR_BUFFER_BIT),T.useProgram(Mt.program),T.bindVertexArray(we),gt(Mt.uniforms,k),T.drawArrays(T.TRIANGLES,0,3)),Z&&he&&(fe=requestAnimationFrame(Fa));return}let qt=uR(ue.t),ui=iv[ue.from]+(iv[ue.to]-iv[ue.from])*qt,La=Pe/ui,ci=Math.max(.001,G.scale),Xt=Pl(...Lw[ue.from]),en=Pl(...Lw[ue.to]),la=rv(Xt,en,qt),_a=Dl[ue.from][0]+(Dl[ue.to][0]-Dl[ue.from][0])*qt,ka=Dl[ue.from][1]+(Dl[ue.to][1]-Dl[ue.from][1])*qt,Lo=B.spin%(Math.PI*2),ki=rv([0,0,0,1],Pl(0,Lo,0),_a),y2=rv([0,0,0,1],Pl(0,0,Lo),ka);la=zh(zh(Pl(Math.sin(B.spin*.6)*.18*_a,0,0),ki),la),la=zh(y2,la),la=zh(Pl(G.tiltX,G.tiltY,0),la);let zi=cR(la),Es=Math.max(.2,G.stretch),Hi=1/Math.sqrt(Es),Ed=B.dirX,Id=-B.dirY,_2=[1/Hi+(1/Es-1/Hi)*Ed*Ed,(1/Es-1/Hi)*Ed*Id,0,(1/Es-1/Hi)*Ed*Id,1/Hi+(1/Es-1/Hi)*Id*Id,0,0,0,1/Hi],b2=[zi[0],zi[3],zi[6],zi[1],zi[4],zi[7],zi[2],zi[5],zi[8]],Ey=new Float32Array(9);for(let Mt=0;Mt<3;Mt++)for(let Vi=0;Vi<3;Vi++){let mu=0;for(let Pd=0;Pd<3;Pd++)mu+=b2[Pd*3+Vi]*_2[Mt*3+Pd];Ey[Mt*3+Vi]=mu/(La*ci)}let S2=Math.min(Es,Hi),M2=Math.max(Es,Hi),hu=Math.max(Ue.width,Ue.height)*1.6,pu=La*(.35+k.elevation),w2=Ue.height-B.y,Iy=Ue.width/2+(B.x-Ue.width/2)*((hu-pu)/hu),Ry=Ue.height/2+(w2-Ue.height/2)*((hu-pu)/hu),Rd=Y.current;if(Rd){let Mt=Pe*ci*2;Rd.style.width=`${Mt.toFixed(1)}px`,Rd.style.height=`${Mt.toFixed(1)}px`,Rd.style.transform=`translate3d(${(B.x-Mt/2).toFixed(1)}px, ${(B.y-Mt/2).toFixed(1)}px, 0)`}let ea=J.uniforms;T.useProgram(J.program),T.bindVertexArray(we),gt(ea,k),T.uniform1f(ea.uFocal,hu),T.uniform3f(ea.uCenter,Iy,Ry,pu),T.uniformMatrix3fv(ea.uInverse,!1,Ey),T.uniform1f(ea.uScale,La*ci*S2);let Dy=Pe*ci*M2*1.08+2;T.uniform1f(ea.uBound,Dy),T.uniform1f(ea.uMorph,qt),T.uniform1f(ea.uRipple,B.ripple),T.uniform1f(ea.uTime,P?0:ae),T.uniform1f(ea.uIor,k.ior),T.uniform1f(ea.uDispersion,k.dispersion),T.uniform1f(ea.uReflection,k.reflection),T.uniform1f(ea.uFrost,k.frost),T.uniform4f(ea.uTint,k.color[0],k.color[1],k.color[2],k.tint*1.6),T.uniform1f(ea.uShadow,k.shadow);let _r=[-.42,.55,1],km=Math.hypot(..._r);T.uniform3f(ea.uLight,_r[0]/km,_r[1]/km,_r[2]/km),T.uniform1f(ea.uPresence,se);let Dd=Dy*1.6*(rs/(rs-6))+1,T2=Iy+_r[0]/_r[2]*pu,C2=Ry+_r[1]/_r[2]*pu;T.uniform4f(ea.uShadowBox,T2-Dd,C2-Dd,Dd*2,Dd*2),T.uniform2f(ea.uShadowSize,rs,rs),T.uniform1i(ea.uShadowMap,2),T.activeTexture(T.TEXTURE2),T.bindTexture(T.TEXTURE_2D,null),k.shadow>0&&(T.bindFramebuffer(T.FRAMEBUFFER,Te),T.viewport(0,0,rs,rs),T.uniform1f(ea.uPass,1),T.drawArrays(T.TRIANGLES,0,3),T.bindFramebuffer(T.FRAMEBUFFER,null),T.bindTexture(T.TEXTURE_2D,Ge)),T.viewport(0,0,$.width,$.height),T.clearColor(0,0,0,0),T.clear(T.COLOR_BUFFER_BIT),T.uniform1f(ea.uPass,0),T.drawArrays(T.TRIANGLES,0,3),O=!b.grabbed&&!re&&ue.t>=1&&!ue.pending&&se>=1&&Math.abs(k.spin)<=1&&Math.hypot(B.vx,B.vy)<120&&Math.abs(G.vstretch)+Math.abs(G.vtiltX)+Math.abs(G.vtiltY)+Math.abs(G.vscale)<.05,Se&&Z&&he&&(fe=requestAnimationFrame(Fa))},et=()=>{fe||oe||!Z||!he||(Q=performance.now(),fe=requestAnimationFrame(Fa))};de.current=()=>{O=!1,qe(),Pt(),et()};let ya=H=>{let V=me.getBoundingClientRect();return{x:H.clientX-V.left,y:H.clientY-V.top,inside:H.clientX>=V.left&&H.clientX<=V.right&&H.clientY>=V.top&&H.clientY<=V.bottom}},hn=H=>{let V=ya(H);b.x=V.x,b.y=V.y,b.inside=V.inside,(V.inside||b.grabbed)&&(O=!1),et()},Ya=H=>{let V=ve.current,k=ya(H);if(!k.inside)return;b.x=k.x,b.y=k.y,b.inside=!0,b.down=!0;let pe=Math.hypot(k.x-B.x,k.y-B.y)<dt()*1.1;V.interaction==="drag"&&pe&&(b.grabbed=!0,me.setAttribute("data-grabbing",""),re=!1,b.offsetX=k.x-B.x,b.offsetY=k.y-B.y),b.startX=k.x,b.startY=k.y,O=!1,et()},pn=H=>{let V=ve.current;if(!b.down)return;b.down=!1;let k=ya(H),pe=Math.hypot(k.x-b.startX,k.y-b.startY)>6,Se=Math.hypot(k.x-B.x,k.y-B.y)<dt()*1.1;if(b.grabbed&&(b.grabbed=!1,me.removeAttribute("data-grabbing"),re=Math.hypot(B.vx,B.vy)>60,re||_t()),!pe&&Se&&k.inside&&(G.vstretch-=3*V.wobble,V.morphOnClick&&V.cycle.length>1)){let Pe=V.cycle.indexOf(ue.pending||ue.to);ue.pending=V.cycle[(Pe+1)%V.cycle.length]}H.pointerType!=="mouse"&&(b.inside=!1),O=!1,et()},Fi=()=>{O=!1,b.inside=!1,b.down=!1,b.grabbed&&(b.grabbed=!1,me.removeAttribute("data-grabbing"),_t()),et()};window.addEventListener("pointermove",hn,{passive:!0}),window.addEventListener("pointerdown",Ya,{passive:!0}),window.addEventListener("pointerup",pn,{passive:!0}),window.addEventListener("pointercancel",Fi,{passive:!0}),document.documentElement.addEventListener("pointerleave",Fi);let Cs=H=>{H.preventDefault(),oe=!0,cancelAnimationFrame(fe),fe=0},Ls=()=>Le(H=>H+1);$.addEventListener("webglcontextlost",Cs),$.addEventListener("webglcontextrestored",Ls);let As=new ResizeObserver(()=>{Pt(),et()});As.observe(me);let yr=()=>{ze.clip&&(Z&&he?ze.clip.play().catch(()=>{}):ze.clip.pause())},Co=new IntersectionObserver(H=>{Z=H.some(V=>V.isIntersecting),yr(),et()});Co.observe(me);let L=()=>{he=document.visibilityState!=="hidden",yr(),et()};document.addEventListener("visibilitychange",L);let j=new MutationObserver(()=>{Ee(),et()});return j.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-theme"]}),document.fonts?.ready&&document.fonts.ready.then(()=>{q||(N.key="",Ee(),et())}),Pt(),Ae("content"),Ae(`${ve.current.shape}>${ve.current.shape}`),qe(),et(),()=>{q=!0,cancelAnimationFrame(fe),de.current=null,As.disconnect(),Co.disconnect(),j.disconnect(),window.removeEventListener("pointermove",hn),window.removeEventListener("pointerdown",Ya),window.removeEventListener("pointerup",pn),window.removeEventListener("pointercancel",Fi),document.documentElement.removeEventListener("pointerleave",Fi),document.removeEventListener("visibilitychange",L),$.removeEventListener("webglcontextlost",Cs),$.removeEventListener("webglcontextrestored",Ls),Be(),T.isContextLost()||(be.forEach(H=>{T.deleteProgram(H.program),T.deleteShader(H.fragment)}),T.deleteShader(z),T.deleteTexture(De),T.deleteTexture(Ce),T.deleteTexture(Ge),T.deleteFramebuffer(Te),T.deleteVertexArray(we))}},[ie]),(0,ro.jsxs)("div",{ref:ne,className:`fluid-glass${te?` ${te}`:""}`,style:le,"data-interaction":x,"data-clickable":D?"":void 0,children:[(0,ro.jsx)("canvas",{ref:ge,className:"fluid-glass__canvas","aria-hidden":"true"}),(0,ro.jsx)("div",{ref:Y,className:"fluid-glass__handle","aria-hidden":"true"}),t?(0,ro.jsx)("p",{className:"fluid-glass__label",children:t}):null,W?(0,ro.jsx)("div",{className:"fluid-glass__content",children:W}):null]})},Dw=dR;var ia=at(ua(),1);var oF=at(ua());var Yw=at(kt());function Ln({icon:t,size:e=18,strokeWidth:a=1.75,color:n="currentColor",className:i,style:r,...s}){return t?(0,Yw.jsx)(t,{size:e,strokeWidth:a,color:n,className:i,style:r,...s}):null}var Pw=Lc,Nw=es,Uw=Ac,Ow=Ec,Bw=io,Fw=ts,kw=Dc,zw=as,Hw=Ga,Vw=Uc,Gw=Cc,qw=Tc,Xw=Nc,Ww=Mc;var Ne=at(kt(),1),ov=typeof window>"u"?ia.useEffect:ia.useLayoutEffect,fR={dark:{"--mb-surface":"linear-gradient(180deg, #1a1820 0%, #121116 100%)","--mb-edge":"rgba(255, 255, 255, 0.07)","--mb-highlight":"rgba(255, 255, 255, 0.06)","--mb-shadow":"0 24px 48px -28px rgba(0, 0, 0, 0.85), 0 8px 18px -12px rgba(0, 0, 0, 0.6)","--mb-tile":"linear-gradient(180deg, #3a3644 0%, #27242f 100%)","--mb-tile-edge":"rgba(255, 255, 255, 0.07)","--mb-tile-highlight":"rgba(255, 255, 255, 0.12)","--mb-tile-shadow":"0 4px 10px -4px rgba(0, 0, 0, 0.7)","--mb-well":"rgba(255, 255, 255, 0.03)","--mb-well-edge":"rgba(255, 255, 255, 0.06)","--mb-ink":"#f4f4f5","--mb-muted":"rgba(244, 244, 245, 0.6)","--mb-faint":"rgba(244, 244, 245, 0.3)","--mb-line":"rgba(244, 244, 245, 0.1)","--mb-secondary":"#a1a1aa","--mb-secondary-ink":"#121016","--mb-cursor-stroke":"rgba(18, 16, 22, 0.9)","--mb-ring":"rgba(18, 16, 22, 0.85)","--mb-focus":"rgba(244, 244, 245, 0.5)","--mb-glow-alpha":.85,"--mb-spot-alpha":.07},light:{"--mb-surface":"linear-gradient(180deg, #ffffff 0%, #f7f7f9 100%)","--mb-edge":"rgba(24, 24, 27, 0.08)","--mb-highlight":"rgba(255, 255, 255, 1)","--mb-shadow":"0 24px 48px -30px rgba(24, 24, 27, 0.28), 0 8px 18px -14px rgba(24, 24, 27, 0.16)","--mb-tile":"linear-gradient(180deg, #ffffff 0%, #f6f6f8 100%)","--mb-tile-edge":"rgba(24, 24, 27, 0.08)","--mb-tile-highlight":"rgba(255, 255, 255, 1)","--mb-tile-shadow":"0 4px 10px -5px rgba(24, 24, 27, 0.22)","--mb-well":"rgba(24, 24, 27, 0.025)","--mb-well-edge":"rgba(24, 24, 27, 0.06)","--mb-ink":"#18181b","--mb-muted":"rgba(24, 24, 27, 0.6)","--mb-faint":"rgba(24, 24, 27, 0.3)","--mb-line":"rgba(24, 24, 27, 0.08)","--mb-secondary":"#71717a","--mb-secondary-ink":"#ffffff","--mb-cursor-stroke":"#ffffff","--mb-ring":"#ffffff","--mb-focus":"rgba(24, 24, 27, 0.4)","--mb-glow-alpha":.5,"--mb-spot-alpha":.035}},Zw={dark:[244,244,245],light:[24,24,27]},hR=150,pR=200,Kw=80,Jw=6,Qw=6,mR=[{title:"Analytics",description:"Track user behavior",visual:"analytics"},{title:"Dashboard",description:"Centralized data view",visual:"dashboard"},{title:"Collaboration",description:"Work together seamlessly",visual:"collaboration",colSpan:2,rowSpan:2},{title:"Automation",description:"Streamline workflows",visual:"automation",colSpan:2,rowSpan:2},{title:"Integration",description:"Connect favorite tools",visual:"integration"},{title:"Security",description:"Enterprise-grade protection",visual:"security"}],ss=(t,e,a)=>Math.min(a,Math.max(e,t)),Ta=t=>t,jw=t=>{if(!t)return null;let e=String(t).trim(),a=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e);if(a){let i=a[1].length===3?a[1].replace(/./g,r=>r+r):a[1];return[0,2,4].map(r=>parseInt(i.slice(r,r+2),16))}let n=e.match(/[\d.]+/g);return n&&n.length>=3&&/^(rgba?\(|[\d.\s,]+$)/i.test(e)?n.slice(0,3).map(i=>ss(Math.round(parseFloat(i)),0,255)):null},gR=t=>{let[e,a,n]=t.map(i=>i/255);return .2126*e+.7152*a+.0722*n>.55?"#121016":"#ffffff"},Ei=[3.1,3.8,3.5,4.9,4.4,5.8,5.3,6.9,6.5,8.2,9.4,12.4],xR=(t,e,a)=>{let r=Math.min(...t)*.7,s=Math.max(...t),o=t.map((v,_)=>[_/(t.length-1)*e,6+(1-(v-r)/(s-r))*(a-6-2)]),l=o.length,u=[];for(let v=0;v<l-1;v++)u.push((o[v+1][1]-o[v][1])/(o[v+1][0]-o[v][0]));let d=o.map((v,_)=>_===0?u[0]:_===l-1?u[l-2]:u[_-1]*u[_]>0?(u[_-1]+u[_])/2:0);for(let v=0;v<l-1;v++){if(u[v]===0){d[v]=0,d[v+1]=0;continue}let _=d[v]/u[v],g=d[v+1]/u[v],c=_*_+g*g;if(c>9){let m=3/Math.sqrt(c);d[v]=m*_*u[v],d[v+1]=m*g*u[v]}}let h=`M${o[0][0].toFixed(2)},${o[0][1].toFixed(2)}`,f=[];for(let v=0;v<l-1;v++){let[_,g]=o[v],[c,m]=o[v+1],x=(c-_)/3,y=[_+x,g+d[v]*x],C=[c-x,m-d[v+1]*x];h+=` C${y[0].toFixed(2)},${y[1].toFixed(2)} ${C[0].toFixed(2)},${C[1].toFixed(2)} ${c.toFixed(2)},${m.toFixed(2)}`;for(let A=0;A<12;A++){let E=A/12,D=1-E;f.push([D*D*D*_+3*D*D*E*y[0]+3*D*E*E*C[0]+E*E*E*c,D*D*D*g+3*D*D*E*y[1]+3*D*E*E*C[1]+E*E*E*m])}}f.push(o[l-1]);let p=`${h} L${e.toFixed(2)},${a.toFixed(2)} L0,${a.toFixed(2)} Z`;return{line:h,area:p,samples:f}},vR=(t,e)=>{let a=1;for(;a<t.length-1&&t[a][0]<e;)a++;let[n,i]=t[a-1],[r,s]=t[a],o=r===n?0:ss((e-n)/(r-n),0,1);return i+(s-i)*o},yR=()=>{let t=(0,ia.useRef)(null),e=(0,ia.useRef)(null),a=(0,ia.useRef)(null),n=(0,ia.useRef)(null),i=(0,ia.useRef)(null),r=(0,ia.useRef)(null),[s,o]=(0,ia.useState)(null);ov(()=>{let h=e.current;if(!h)return;let f=()=>{let v={width:h.clientWidth,height:h.clientHeight};o(_=>_&&_.width===v.width&&_.height===v.height?_:v)};f();let p=new ResizeObserver(f);return p.observe(h),()=>p.disconnect()},[]);let l=(0,ia.useMemo)(()=>s&&s.width>4&&s.height>4?xR(Ei,s.width,s.height):null,[s]),u=h=>{let f=e.current,p=t.current,v=a.current,_=n.current,g=i.current,c=r.current;if(!l||!f||!p||!v||!_||!g||!c)return;let m=f.getBoundingClientRect(),x=ss(h.clientX-m.left,0,m.width),y=vR(l.samples,x),C=x/Math.max(1,m.width)*(Ei.length-1),A=Math.floor(C),E=Math.min(Ei.length-1,A+1),D=Ei[A]+(Ei[E]-Ei[A])*(C-A);p.dataset.scrub="",v.style.transform=`translateX(${x.toFixed(1)}px)`,_.style.transform=`translateY(${y.toFixed(1)}px)`,g.textContent=`${D.toFixed(1)}k`,c.textContent=`Oct ${Math.round(C)+1}`};return(0,Ne.jsxs)("div",{ref:t,className:"magic-bento__chart",onPointerMove:u,onPointerDown:u,onPointerLeave:()=>{t.current&&delete t.current.dataset.scrub,i.current&&(i.current.textContent=`${Ei[Ei.length-1].toFixed(1)}k`),r.current&&(r.current.textContent="+18%")},children:[(0,Ne.jsxs)("div",{className:"magic-bento__figure",children:[(0,Ne.jsxs)("span",{ref:i,className:"magic-bento__figure-value",children:[Ei[Ei.length-1].toFixed(1),"k"]}),(0,Ne.jsx)("span",{ref:r,className:"magic-bento__figure-note",children:"+18%"})]}),(0,Ne.jsxs)("div",{ref:e,className:"magic-bento__plot",children:[l&&s&&(0,Ne.jsxs)("svg",{viewBox:`0 0 ${s.width} ${s.height}`,"aria-hidden":"true",children:[(0,Ne.jsx)("path",{className:"magic-bento__chart-area",d:l.area}),(0,Ne.jsx)("path",{className:"magic-bento__chart-line",d:l.line,pathLength:"1"})]}),(0,Ne.jsx)("span",{ref:a,className:"magic-bento__scrub",children:(0,Ne.jsx)("span",{ref:n,className:"magic-bento__scrub-dot"})})]})]})},$w=[42,58,49,71,63,88,76],_R=()=>(0,Ne.jsxs)("div",{className:"magic-bento__bars",children:[(0,Ne.jsxs)("div",{className:"magic-bento__figure",children:[(0,Ne.jsx)("span",{className:"magic-bento__figure-value",children:"$48.2k"}),(0,Ne.jsx)("span",{className:"magic-bento__figure-note",children:"Weekly"})]}),(0,Ne.jsx)("div",{className:"magic-bento__bars-plot",children:$w.map((t,e)=>(0,Ne.jsx)("span",{className:"magic-bento__bar","data-peak":t===Math.max(...$w)?"":void 0,style:Ta({"--h":t/100,"--i":e})},e))})]}),eT=(0,Ne.jsx)("svg",{width:"16",height:"18",viewBox:"0 0 16 18","aria-hidden":"true",children:(0,Ne.jsx)("path",{d:"M2.2 1.6 13.4 9.9c.5.4.3 1.2-.4 1.3l-4.6.6-2.2 4.2c-.3.6-1.2.5-1.4-.1L1.2 2.4c-.2-.6.5-1.1 1-.8Z",strokeWidth:"1.2",strokeLinejoin:"round"})}),bR=()=>(0,Ne.jsxs)("div",{className:"magic-bento__collab magic-bento__well",children:[(0,Ne.jsx)("span",{className:"magic-bento__doc-title",children:"Launch plan"}),(0,Ne.jsxs)("div",{className:"magic-bento__lines",children:[(0,Ne.jsx)("span",{className:"magic-bento__line",style:Ta({"--w":"92%"})}),(0,Ne.jsx)("span",{className:"magic-bento__line",style:Ta({"--w":"78%"})}),(0,Ne.jsx)("span",{className:"magic-bento__line",style:Ta({"--w":"86%"})}),(0,Ne.jsx)("span",{className:"magic-bento__line",style:Ta({"--w":"44%"})}),(0,Ne.jsx)("span",{className:"magic-bento__line magic-bento__line--gap",style:Ta({"--w":"88%"})}),(0,Ne.jsx)("span",{className:"magic-bento__line",style:Ta({"--w":"70%"}),children:(0,Ne.jsx)("span",{className:"magic-bento__selection",style:Ta({"--from":"18%","--span":"58%"}),children:(0,Ne.jsx)("span",{className:"magic-bento__caret"})})}),(0,Ne.jsx)("span",{className:"magic-bento__line",style:Ta({"--w":"82%"})})]}),(0,Ne.jsxs)("span",{className:"magic-bento__cursor magic-bento__cursor--primary",style:Ta({"--x":"58%","--y":"52%","--i":0,"--path":"magic-bento-path-a"}),children:[eT,(0,Ne.jsx)("span",{className:"magic-bento__cursor-name",children:"Maya"})]}),(0,Ne.jsxs)("span",{className:"magic-bento__cursor magic-bento__cursor--secondary",style:Ta({"--x":"30%","--y":"24%","--i":1,"--path":"magic-bento-path-b"}),children:[eT,(0,Ne.jsx)("span",{className:"magic-bento__cursor-name",children:"Leo"})]})]}),tT=[{label:"Install",time:"8s"},{label:"Build",time:"12s"},{label:"Test",time:"48s"},{label:"Deploy",time:"9s"}],SR=()=>(0,Ne.jsxs)("div",{className:"magic-bento__flow",style:Ta({"--n":tT.length}),children:[(0,Ne.jsxs)("div",{className:"magic-bento__flow-trigger magic-bento__tile",children:[(0,Ne.jsx)("span",{className:"magic-bento__flow-glyph",children:(0,Ne.jsx)(Ln,{icon:Uw,size:15,strokeWidth:1.8})}),(0,Ne.jsxs)("span",{className:"magic-bento__flow-copy",children:[(0,Ne.jsx)("span",{className:"magic-bento__flow-name",children:"Push to main"}),(0,Ne.jsx)("span",{className:"magic-bento__flow-meta magic-bento__flow-hash",children:"a1c9f3e"})]})]}),(0,Ne.jsxs)("ol",{className:"magic-bento__steps magic-bento__well",children:[(0,Ne.jsx)("span",{className:"magic-bento__rail","aria-hidden":"true",children:(0,Ne.jsx)("span",{className:"magic-bento__rail-fill"})}),tT.map((t,e)=>(0,Ne.jsxs)("li",{className:"magic-bento__step",style:Ta({"--i":e}),children:[(0,Ne.jsxs)("span",{className:"magic-bento__status",children:[(0,Ne.jsx)("span",{className:"magic-bento__pending"}),(0,Ne.jsx)("span",{className:"magic-bento__spinner"}),(0,Ne.jsx)("span",{className:"magic-bento__done",children:(0,Ne.jsx)(Ln,{icon:Hw,size:11,strokeWidth:2.6})})]}),t.label,(0,Ne.jsx)("span",{className:"magic-bento__step-time",children:t.time})]},t.label))]})]}),sv=[{icon:kw,x:"17%",y:"24%"},{icon:Ow,x:"83%",y:"24%"},{icon:Pw,x:"17%",y:"78%"},{icon:Fw,x:"83%",y:"78%"}],MR=()=>(0,Ne.jsxs)("div",{className:"magic-bento__hub",children:[(0,Ne.jsx)("svg",{className:"magic-bento__hub-links",viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":"true",children:sv.map(t=>(0,Ne.jsx)("line",{x1:parseFloat(t.x),y1:parseFloat(t.y),x2:"50",y2:"51",pathLength:"1"},t.x+t.y))}),sv.map((t,e)=>(0,Ne.jsx)("span",{className:"magic-bento__packet",style:Ta({"--x":t.x,"--y":t.y,"--i":e})},`packet-${e}`)),sv.map((t,e)=>(0,Ne.jsx)("span",{className:"magic-bento__hub-node magic-bento__tile",style:Ta({"--x":t.x,"--y":t.y,"--s":"26px","--i":e+1}),children:(0,Ne.jsx)(Ln,{icon:t.icon,size:14,strokeWidth:1.8})},t.x+t.y)),(0,Ne.jsx)("span",{className:"magic-bento__hub-node magic-bento__tile",style:Ta({"--x":"50%","--y":"51%","--s":"34px","--i":0}),children:(0,Ne.jsx)(Ln,{icon:zw,size:17,strokeWidth:1.8})})]}),wR=[{icon:Bw,label:"SSO"},{icon:Nw,label:"2FA"}],TR=()=>(0,Ne.jsx)("div",{className:"magic-bento__shield",children:wR.map((t,e)=>(0,Ne.jsxs)("div",{className:"magic-bento__setting magic-bento__tile",children:[(0,Ne.jsx)(Ln,{icon:t.icon,size:14,strokeWidth:1.8}),(0,Ne.jsx)("span",{className:"magic-bento__setting-label",children:t.label}),(0,Ne.jsx)("span",{className:"magic-bento__switch",style:Ta({"--i":e})})]},t.label))}),CR={analytics:yR,dashboard:_R,collaboration:bR,automation:SR,integration:MR,security:TR},aT=new Set(["magic-bento-draw","magic-bento-fade","magic-bento-grow","magic-bento-pop","magic-bento-select","magic-bento-wait","magic-bento-run","magic-bento-check","magic-bento-rail","magic-bento-switch-track","magic-bento-switch-knob"]),LR=new Set(["magic-bento-wait","magic-bento-run","magic-bento-check","magic-bento-rail","magic-bento-fade"]),nT=t=>{let e=t.effect?.getTiming?.();return e?e.iterations!==1/0:!1},iT=t=>t.animationName||"",AR=({items:t=mR,columns:e=4,rowHeight:a=200,gap:n=12,radius:i=20,theme:r="dark",glowColor:s,textAutoHide:o=!0,enableBorderGlow:l=!0,enableSpotlight:u=!0,spotlightRadius:d=300,enableStars:h=!1,particleCount:f=24,enableTilt:p=!1,enableMagnetism:v=!1,clickEffect:_=!0,intro:g=!0,disableAnimations:c=!1,onItemClick:m,className:x="",style:y})=>{let C=(0,ia.useRef)(null),A=(0,ia.useRef)([]),E=(0,ia.useRef)([]),D=(0,ia.useRef)([]),w=(0,ia.useRef)(null),[S,I]=(0,ia.useState)(Math.max(1,Math.round(e))),U=r==="light"?"light":"dark",te=jw(s)??Zw[U],le={items:t,columns:Math.max(1,Math.round(e)),gap:Math.max(0,n),enableBorderGlow:l,enableSpotlight:u,spotlightRadius:Math.max(40,d),enableStars:h,particleCount:ss(Math.round(f),0,120),enableTilt:p,enableMagnetism:v,clickEffect:_,intro:g,disableAnimations:c,onItemClick:m,glow:te},W=(0,ia.useRef)(le);W.current=le,ov(()=>{let ie=C.current;if(!ie)return;let Le=window.matchMedia("(prefers-reduced-motion: reduce)").matches,xe=!W.current.disableAnimations&&!Le,Re=xe&&W.current.intro;xe?ie.dataset.motion="":delete ie.dataset.motion,Re?ie.dataset.intro="":delete ie.dataset.intro;let ve={x:-1e5,y:-1e5,inside:!1,down:-1},me={x:-1e5,y:-1e5,near:0,ready:!1},$=[],T={x:0,y:0,t:-1,duration:1.1,reach:800},_e=[],z=null,be=!0,Ae=0,Ke=0,P=!0,we=!Re,Ie=0,De=0,Ce=[],Ge=O=>($[O]||($[O]={hot:0,rx:0,ry:0,tx:0,ty:0,vrx:0,vry:0,vtx:0,vty:0,press:1,vpress:0,stars:0,particles:null,active:!1,written:{}}),$[O]),Te=(O,Z,he,oe)=>{Z.written[he]!==oe&&(Z.written[he]=oe,O.style.setProperty(he,oe))},Fe=()=>{be=!1,z=ie.getBoundingClientRect(),_e=A.current.map(Z=>Z?Z.getBoundingClientRect():null);let O=Math.min(window.devicePixelRatio||1,2);D.current.forEach((Z,he)=>{let oe=_e[he];if(!Z||!oe)return;let J=Math.max(1,Math.round(oe.width*O)),Ee=Math.max(1,Math.round(oe.height*O));(Z.width!==J||Z.height!==Ee)&&(Z.width=J,Z.height=Ee)})},Ue=(O,Z)=>{let he=W.current.particleCount,oe=Ge(O);return oe.particles&&oe.particles.length===he||(oe.particles=Array.from({length:he},()=>({x:Math.random()*Z.width,y:Math.random()*Z.height,vx:(Math.random()-.5)*6,vy:-4-Math.random()*10,size:.6+Math.random()*1.1,phase:Math.random()*Math.PI*2,rate:1.2+Math.random()*2.4}))),oe.particles},ze=(O,Z,he,oe,J,Ee,Be)=>{let qe=D.current[O];if(!qe)return;let Xe=qe.getContext("2d");if(!Xe)return;let Je=qe.width/Math.max(1,Z.width);if(Xe.setTransform(1,0,0,1,0,0),Xe.clearRect(0,0,qe.width,qe.height),he.stars<.004)return;let Pt=W.current,dt=Ue(O,Z),gt=Pt.spotlightRadius*.75,[_t,Ve,Fa]=Pt.glow;Xe.setTransform(Je,0,0,Je,0,0);for(let et of dt){et.x+=et.vx*Ee,et.y+=et.vy*Ee,et.y<-4&&(et.y=Z.height+4,et.x=Math.random()*Z.width),et.x<-4&&(et.x=Z.width+4),et.x>Z.width+4&&(et.x=-4);let ya=Math.hypot(et.x-oe,et.y-J)/gt;if(ya>=1)continue;let hn=1-ya*ya*(3-2*ya),Ya=.55+.45*Math.sin(Be*.001*et.rate+et.phase),pn=he.stars*hn*Ya;pn<.01||(Xe.fillStyle=`rgba(${_t}, ${Ve}, ${Fa}, ${pn.toFixed(3)})`,Xe.beginPath(),Xe.arc(et.x,et.y,et.size,0,Math.PI*2),Xe.fill())}},N=(O,Z)=>{if(!(!xe||!O.getAnimations))for(let he of O.getAnimations({subtree:!0})){if(!Z.has(iT(he))||!nT(he))continue;let oe=he.effect instanceof KeyframeEffect?he.effect.target:null;oe instanceof Element&&oe.classList.contains("magic-bento__cursor")||(he.currentTime=0,he.play())}},b=(O,Z,he)=>{!xe||!z||(T.x=O,T.y=Z,T.t=0,T.duration=he,T.reach=Math.max(Math.hypot(O-z.left,Z-z.top),Math.hypot(O-z.right,Z-z.top),Math.hypot(O-z.left,Z-z.bottom),Math.hypot(O-z.right,Z-z.bottom))+140)},B=O=>{Ae=0;let Z=Math.min(.05,(O-Ke)/1e3||0);Ke=O,be&&Fe();let he=W.current,oe=E.current,J=!1,Ee=he.spotlightRadius*.5,Be=ve.inside&&z&&ve.x>z.left-Ee&&ve.x<z.right+Ee&&ve.y>z.top-Ee&&ve.y<z.bottom+Ee?1:0;!me.ready&&Be&&(me.x=ve.x,me.y=ve.y,me.ready=!0);let qe=1-Math.exp(-Z/.05);me.x+=(ve.x-me.x)*qe,me.y+=(ve.y-me.y)*qe;let Xe=1-Math.exp(-Z/(Be>me.near?.12:.4));me.near+=(Be-me.near)*Xe,Math.abs(Be-me.near)<.002?me.near=Be:J=!0,Math.abs(ve.x-me.x)+Math.abs(ve.y-me.y)>.3&&(J=!0);let Je=0,Pt=0;if(T.t>=0){T.t+=Z;let dt=Math.min(1,T.t/T.duration);Je=T.reach*(1-Math.pow(1-dt,2.2)),Pt=Math.pow(1-dt,1.3),dt>=1?(T.t=-1,Pt=0):J=!0}oe.forEach((dt,gt)=>{let _t=_e[gt];if(!dt||!_t)return;let Ve=Ge(gt),Fa=me.x-_t.left,et=me.y-_t.top,ya=ve.x-_t.left,hn=ve.y-_t.top,Ya=ve.inside&&we&&ya>=0&&hn>=0&&ya<=_t.width&&hn<=_t.height;Ya!==Ve.active&&(Ve.active=Ya,Ya?(dt.dataset.active="",O-(Ce[gt]||-1e9)>3200&&dt.querySelector(".magic-bento__steps")&&(Ce[gt]=O,N(dt,LR))):delete dt.dataset.active);let pn=Ya&&he.enableSpotlight?1:0;Ve.hot+=(pn-Ve.hot)*(1-Math.exp(-Z/(pn>Ve.hot?.14:.32))),Math.abs(pn-Ve.hot)<.002?Ve.hot=pn:J=!0;let Fi=ss(ya/Math.max(1,_t.width),0,1)-.5,Cs=ss(hn/Math.max(1,_t.height),0,1)-.5,Ls=Ya&&he.enableTilt&&xe,As=Ya&&he.enableMagnetism&&xe,yr=[Ls?-Cs*2*Jw:0,Ls?Fi*2*Jw:0,As?Fi*2*Qw:0,As?Cs*2*Qw:0],Co=[["rx","vrx"],["ry","vry"],["tx","vtx"],["ty","vty"]],L=Math.max(1,Math.ceil(Z/(1/240))),j=Z/L;Co.forEach(([V,k],pe)=>{for(let Se=0;Se<L;Se++)Ve[k]+=(170*(yr[pe]-Ve[V])-20*Ve[k])*j,Ve[V]+=Ve[k]*j;Math.abs(yr[pe]-Ve[V])<.002&&Math.abs(Ve[k])<.01?(Ve[V]=yr[pe],Ve[k]=0):J=!0});let H=ve.down===gt&&he.clickEffect&&xe?.985:1;for(let V=0;V<L;V++)Ve.vpress+=(420*(H-Ve.press)-28*Ve.vpress)*j,Ve.press+=Ve.vpress*j;if(Math.abs(H-Ve.press)<2e-4&&Math.abs(Ve.vpress)<.001?(Ve.press=H,Ve.vpress=0):J=!0,Te(dt,Ve,"--mb-x",`${Fa.toFixed(1)}px`),Te(dt,Ve,"--mb-y",`${et.toFixed(1)}px`),Te(dt,Ve,"--mb-near",(he.enableBorderGlow?me.near:0).toFixed(3)),Te(dt,Ve,"--mb-hot",Ve.hot.toFixed(3)),Te(dt,Ve,"--mb-rx",`${Ve.rx.toFixed(3)}deg`),Te(dt,Ve,"--mb-ry",`${Ve.ry.toFixed(3)}deg`),Te(dt,Ve,"--mb-tx",`${Ve.tx.toFixed(2)}px`),Te(dt,Ve,"--mb-ty",`${Ve.ty.toFixed(2)}px`),Te(dt,Ve,"--mb-press",Ve.press.toFixed(4)),Te(dt,Ve,"--mb-wx",`${(T.x-_t.left).toFixed(1)}px`),Te(dt,Ve,"--mb-wy",`${(T.y-_t.top).toFixed(1)}px`),Te(dt,Ve,"--mb-wr",`${Je.toFixed(1)}px`),Te(dt,Ve,"--mb-wa",Pt.toFixed(3)),he.enableStars&&D.current[gt]){let V=Ya&&xe?1:0;Ve.stars+=(V-Ve.stars)*(1-Math.exp(-Z/(V?.3:.5))),Ve.stars<.004&&!V&&(Ve.stars=0),Ve.stars>0||V?(ze(gt,_t,Ve,Fa,et,Z,O),Ve.drawn=!0,J=!0):Ve.drawn&&(ze(gt,_t,Ve,Fa,et,Z,O),Ve.drawn=!1)}}),J&&P&&(Ae=requestAnimationFrame(B))},G=()=>{Ae||!P||(Ke=performance.now(),Ae=requestAnimationFrame(B))},ce=O=>{if(!(O instanceof Element))return-1;let Z=O.closest(".magic-bento__card");return Z instanceof HTMLElement?E.current.indexOf(Z):-1},re=O=>{ve.x=O.clientX,ve.y=O.clientY,ve.inside=!0,G()},ue=O=>{O.relatedTarget||(ve.inside=!1,ve.down=-1,G())},X=O=>{ve.x=O.clientX,ve.y=O.clientY,ve.inside=!0,ve.down=ce(O.target),G()},se=()=>{ve.down<0||(ve.down=-1,G())},ae=(O,Z,he)=>{let oe=W.current,J=E.current[O];J&&(oe.clickEffect&&(be&&Fe(),b(Z,he,1.1),N(J,aT),Ce[O]=performance.now()),G())},R=O=>{let Z=ce(O.target),he=E.current[Z];if(he)if(O.detail===0){let oe=he.getBoundingClientRect();ae(Z,oe.left+oe.width/2,oe.top+oe.height/2)}else ae(Z,O.clientX,O.clientY)},fe=O=>{if(O.key!=="Enter"&&O.key!==" ")return;let Z=E.current[ce(O.target)];!Z||O.target!==Z||Z.tagName==="A"||(O.preventDefault(),Z.click())},q=()=>{be=!0,G()},Q=new ResizeObserver(()=>{let O=W.current,Z=ie.clientWidth,he=J=>(Z-O.gap*(J-1))/J,oe=he(O.columns)>=hR?O.columns:O.columns>=2&&he(2)>=pR?2:1;I(oe),be=!0,G()});Q.observe(ie);let K=()=>{we=!0;let O=0;A.current.forEach(Z=>{Z&&(Z.style.setProperty("--mb-delay",`${O++*Kw}ms`),Z.dataset.state="in")}),be&&Fe(),De=window.setTimeout(()=>{z&&b(z.left,z.top,1.7),G()},260),Ie=window.setTimeout(()=>{A.current.forEach(Z=>Z?.style.setProperty("--mb-delay","0ms"))},O*Kw+2600),G()},ye=null;if(Re&&typeof IntersectionObserver<"u")ye=new IntersectionObserver((O,Z)=>{O.some(he=>he.isIntersecting)&&(Z.disconnect(),K())},{threshold:.15}),ye.observe(ie);else if(A.current.forEach(O=>{O&&(O.style.setProperty("--mb-delay","0ms"),O.dataset.state="in")}),xe)for(let O of ie.getAnimations?ie.getAnimations({subtree:!0}):[])aT.has(iT(O))&&nT(O)&&O.finish();let F=new IntersectionObserver(O=>{P=O.some(Z=>Z.isIntersecting),P&&(be=!0,G())});return F.observe(ie),window.addEventListener("pointermove",re,{passive:!0}),window.addEventListener("pointerdown",X,{passive:!0}),window.addEventListener("pointerup",se,{passive:!0}),window.addEventListener("pointercancel",se,{passive:!0}),window.addEventListener("scroll",q,{passive:!0,capture:!0}),window.addEventListener("resize",q,{passive:!0}),document.addEventListener("pointerout",ue),ie.addEventListener("click",R),ie.addEventListener("keydown",fe),w.current={sync:()=>{A.current.forEach(O=>{!O||!we&&Re||O.dataset.state!=="in"&&(O.style.setProperty("--mb-delay","0ms"),O.dataset.state="in")}),be=!0,G()}},()=>{cancelAnimationFrame(Ae),window.clearTimeout(Ie),window.clearTimeout(De),ye?.disconnect(),F.disconnect(),Q.disconnect(),window.removeEventListener("pointermove",re),window.removeEventListener("pointerdown",X),window.removeEventListener("pointerup",se),window.removeEventListener("pointercancel",se),window.removeEventListener("scroll",q,{capture:!0}),window.removeEventListener("resize",q),document.removeEventListener("pointerout",ue),ie.removeEventListener("click",R),ie.removeEventListener("keydown",fe),w.current=null}},[]),ov(()=>{w.current?.sync()},[t,S,a,n,i,h,u,l]);let ne=Zw[U],ge=jw(s)??ne,Y=Math.max(0,i),de=Math.max(1,S);return A.current.length=t.length,E.current.length=t.length,D.current.length=t.length,(0,Ne.jsx)("div",{ref:C,className:`magic-bento ${x}`.trim(),"data-autohide":o?"":void 0,"data-motion":c?void 0:"","data-intro":g&&!c?"":void 0,style:{...Ta({...fR[U],"--mb-glow-rgb":te.join(", "),"--mb-accent-rgb":ge.join(", "),"--mb-accent-ink":gR(ge),"--mb-radius":`${Y}px`,"--mb-inner-radius":`${Math.round(ss(Y*.5,6,12))}px`,"--mb-pad":`${Math.round(ss(Y*.85,14,20))}px`,"--mb-spot-size":`${Math.max(40,d)}px`,"--mb-border-size":`${Math.round(Math.max(40,d)*.75)}px`}),gridTemplateColumns:`repeat(${de}, minmax(0, 1fr))`,gridAutoRows:de===1?`minmax(${a}px, auto)`:`${a}px`,gap:`${Math.max(0,n)}px`,...y},children:t.map((ie,Le)=>{let xe=ie??{},Re=typeof xe.visual=="string"?CR[xe.visual]:null,ve=Re?(0,Ne.jsx)(Re,{}):typeof xe.visual=="string"?null:xe.visual,me=!!(xe.href||xe.onClick||m),$=z=>{xe.onClick?.(z),m?.(xe,Le)},T={ref:z=>{E.current[Le]=z},className:"magic-bento__card","data-clickable":me?"":void 0,"data-image":xe.image?"":void 0,onClick:me?$:void 0},_e=(0,Ne.jsxs)(Ne.Fragment,{children:[xe.image&&(0,Ne.jsx)("img",{className:"magic-bento__image",src:xe.image,alt:"",draggable:!1}),xe.image&&(0,Ne.jsx)("span",{className:"magic-bento__scrim"}),u&&(0,Ne.jsx)("span",{className:"magic-bento__light"}),h&&(0,Ne.jsx)("canvas",{ref:z=>{D.current[Le]=z},className:"magic-bento__stars","aria-hidden":"true"}),(0,Ne.jsx)("div",{className:"magic-bento__content",children:xe.content??(0,Ne.jsxs)(Ne.Fragment,{children:[(xe.icon||xe.label)&&(0,Ne.jsxs)("div",{className:"magic-bento__header",children:[xe.icon&&(0,Ne.jsx)("span",{className:"magic-bento__icon",children:xe.icon}),xe.label&&(0,Ne.jsx)("span",{className:"magic-bento__label",children:xe.label})]}),ve&&(0,Ne.jsx)("div",{className:"magic-bento__visual","aria-hidden":"true",children:ve}),(xe.title||xe.description)&&(0,Ne.jsxs)("div",{className:"magic-bento__text",children:[xe.title&&(0,Ne.jsx)("h3",{className:"magic-bento__title",children:xe.title}),xe.description&&(0,Ne.jsx)("p",{className:"magic-bento__description",children:xe.description})]})]})}),(0,Ne.jsx)("span",{className:"magic-bento__rim"}),(0,Ne.jsx)("span",{className:"magic-bento__border"})]});return(0,Ne.jsx)("div",{ref:z=>{A.current[Le]=z},className:"magic-bento__cell",style:{gridColumn:`span ${Math.min(de,Math.max(1,Math.round(xe.colSpan??1)))}`,gridRow:`span ${Math.max(1,Math.round(xe.rowSpan??1))}`},children:xe.href?(0,Ne.jsx)("a",{...T,href:xe.href,target:xe.target,rel:xe.rel,children:_e}):(0,Ne.jsx)("div",{...T,role:me?"button":void 0,tabIndex:me?0:void 0,"aria-label":me?xe.title:void 0,children:_e})},xe.id??Le)})})},rT=AR;var $t=at(ua(),1);var ra=at(kt(),1),sT=typeof window>"u"?$t.useEffect:$t.useLayoutEffect,oT={dark:{"--swap-tile":"linear-gradient(180deg, #3a3644 0%, #27242f 100%)","--swap-tile-edge":"rgba(255, 255, 255, 0.07)","--swap-tile-highlight":"rgba(255, 255, 255, 0.12)","--swap-shadow":"0 30px 60px -24px rgba(0, 0, 0, 0.8), 0 10px 24px -12px rgba(0, 0, 0, 0.55)","--swap-media-edge":"rgba(255, 255, 255, 0.06)","--swap-ink":"#f4f4f5","--swap-badge":"rgba(255, 255, 255, 0.08)","--swap-shade":"#100e15"},light:{"--swap-tile":"linear-gradient(180deg, #ffffff 0%, #f6f6f8 100%)","--swap-tile-edge":"rgba(24, 24, 27, 0.08)","--swap-tile-highlight":"rgba(255, 255, 255, 1)","--swap-shadow":"0 30px 60px -28px rgba(24, 24, 27, 0.35), 0 10px 24px -14px rgba(24, 24, 27, 0.2)","--swap-media-edge":"rgba(24, 24, 27, 0.06)","--swap-ink":"#27272a","--swap-badge":"rgba(24, 24, 27, 0.05)","--swap-shade":"#ffffff"}},ER=[{title:"Golden hour",image:"https://images.unsplash.com/photo-1514519334989-3d5c8b1a9f91?w=900&q=80&auto=format&fit=crop",icon:(0,ra.jsx)(Ln,{icon:Xw,size:14,strokeWidth:1.8})},{title:"Black beach",image:"https://images.unsplash.com/photo-1511300636408-a63a89df3482?w=900&q=80&auto=format&fit=crop",icon:(0,ra.jsx)(Ln,{icon:Vw,size:14,strokeWidth:1.8})},{title:"Steel arches",image:"https://images.unsplash.com/photo-1520930528075-4ea5ead759f5?w=900&q=80&auto=format&fit=crop",icon:(0,ra.jsx)(Ln,{icon:Gw,size:14,strokeWidth:1.8})},{title:"Pink drift",image:"https://images.unsplash.com/photo-1778849097774-0ab2a873a858?w=900&q=80&auto=format&fit=crop",icon:(0,ra.jsx)(Ln,{icon:qw,size:14,strokeWidth:1.8})}],lT=900,Bc=Math.PI*2,uT=1/240,Hh=32,cT=["x","y","z","r","p"],lv={x:0,y:1},$n=(t,e,a)=>Math.min(a,Math.max(e,t)),IR=({width:t,height:e,cardDistance:a,verticalDistance:n,depth:i,skewAmount:r,visible:s,hoverSpread:o})=>{let l=Math.tan(r*Math.PI/180),u=1+Math.max(0,o),d=1/0,h=-1/0,f=1/0,p=-1/0;for(let v=0;v<s;v++){let _=lT/(lT+v*i);for(let g of[-t/2,t/2])for(let c of[-e/2,e/2]){let m=(v*a*u+g)*_,x=(-v*n*u+c+g*l)*_;d=Math.min(d,m),h=Math.max(h,m),f=Math.min(f,x),p=Math.max(p,x)}}return{width:Math.ceil(h-d+Hh*2),height:Math.ceil(p-f+Hh*2),originX:Hh-d,originY:Hh-f}},Vh=(0,$t.forwardRef)(({customClass:t,className:e,children:a,...n},i)=>(0,ra.jsxs)("div",{ref:i,...n,className:["card-swap-card",t,e].filter(Boolean).join(" "),children:[a,(0,ra.jsx)("span",{className:"card-swap-card-rim","aria-hidden":"true"})]}));Vh.displayName="Card";var RR=({item:t})=>(0,ra.jsx)(Vh,{children:(0,ra.jsxs)("div",{className:"card-swap-item",children:[(t.icon||t.title)&&(0,ra.jsxs)("div",{className:"card-swap-head",children:[t.icon&&(0,ra.jsx)("span",{className:"card-swap-icon",children:t.icon}),t.title&&(0,ra.jsx)("span",{className:"card-swap-title",children:t.title})]}),t.image&&(0,ra.jsx)("div",{className:"card-swap-media",children:(0,ra.jsx)("img",{src:t.image,alt:t.alt??t.title??"",draggable:!1})})]})}),dT=(0,$t.forwardRef)(({items:t,width:e=460,height:a=340,cardDistance:n=60,verticalDistance:i=70,depth:r=90,skewAmount:s=6,visibleCards:o=4,delay:l=4e3,autoplay:u=!0,pauseOnHover:d=!0,draggable:h=!0,speed:f=1,bounce:p=.35,parallax:v=.5,hoverSpread:_=.12,dim:g=.5,cardRadius:c=18,intro:m=!0,theme:x="dark",onCardClick:y,onChange:C,className:A="",children:E},D)=>{let w=(0,$t.useRef)(null),S=(0,$t.useRef)(null),I=(0,$t.useRef)([]),U=(0,$t.useRef)([]),te=(0,$t.useRef)(null),le=(0,$t.useRef)(null),W=(0,$t.useMemo)(()=>{let Re=$t.Children.toArray(E).filter($t.isValidElement);return Re.length?Re:(t?.length?t:ER).map((ve,me)=>(0,ra.jsx)(RR,{item:ve},`${ve.title??"card"}-${me}`))},[E,t]),ne=W.length,ge=Math.max(40,Number(e)||460),Y=Math.max(40,Number(a)||340),de=$n(Math.round(o),1,Math.max(1,ne)),ie=(0,$t.useMemo)(()=>IR({width:ge,height:Y,cardDistance:n,verticalDistance:i,depth:Math.max(0,r),skewAmount:s,visible:de,hoverSpread:_}),[ge,Y,n,i,r,s,de,_]);le.current={width:ge,height:Y,dx:n,dy:i,dz:Math.max(0,r),skew:s,visible:de,delay:l,autoplay:u,pauseOnHover:d,draggable:h,speed:$n(f,.1,4),bounce:$n(p,0,1),parallax:$n(v,0,1),hoverSpread:Math.max(0,_),dim:$n(g,0,1),bounds:ie,onCardClick:y,onChange:C},(0,$t.useImperativeHandle)(D,()=>({next:()=>te.current?.next(),prev:()=>te.current?.prev()}),[]),sT(()=>{let Re=w.current,ve=S.current;if(!Re||!ve||!ne)return;let me=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,$=performance.now(),T=le.current,_e=Array.from({length:ne},(q,Q)=>({el:I.current[Q],shade:U.current[Q],index:Q,pos:Q,from:Q,hold:0,nudge:0,phase:"rest",dir:{x:0,y:1},tilt:0,top:0,under:!1,x:0,y:0,z:0,r:0,p:0,v:{x:0,y:0,z:0,r:0,p:0}})),z={order:_e.map(q=>q.index),raf:0,last:0,timer:0,queue:[],layers:0,scale:1,hovered:!1,overCard:!1,inView:!0,drag:null,spread:0,spreadV:0,px:0,py:0,pvx:0,pvy:0,tx:0,ty:0,dragged:!1,autoplay:T.autoplay,delay:T.delay},be=(q,Q)=>{let K=Math.min(q,Q.visible),ye=1+z.spread;return{x:K*Q.dx*ye,y:-K*Q.dy*ye,z:-K*Q.dz,r:0,p:K}},Ae=(q,Q)=>Math.abs(Q.x)*q.width+Math.abs(Q.y)*q.height+12,Ke=(q,Q,K)=>{if(q.phase==="exit"){let F=be(0,Q),O=Ae(Q,q.dir)*1.3;return{x:F.x+q.dir.x*O,y:F.y+q.dir.y*O,z:F.z,r:q.tilt,p:0}}if(q.phase==="enter"){let F=be(0,Q);return{x:F.x,y:F.y+Ae(Q,lv)*1.3,z:F.z,r:0,p:q.p}}let ye=(K<q.hold?q.from:q.pos)+q.nudge;return be(Math.max(0,ye),Q)},P=q=>q.top?1e3+q.top:q.under?1:10+(ne-q.pos)*2,we=(q,Q)=>{let{el:K,shade:ye}=q;if(!K)return;K.style.transform=`translate3d(${q.x.toFixed(2)}px, ${q.y.toFixed(2)}px, ${q.z.toFixed(2)}px) rotate(${q.r.toFixed(3)}deg) skewY(${Q.skew}deg)`,K.style.zIndex=String(P(q));let F=$n(Q.visible-q.p,0,1);if(K.style.opacity=F<1?F.toFixed(3):"",K.style.visibility=F<=.001?"hidden":"",ye){let O=$n(q.p/Math.max(1,Q.visible-1),0,1);ye.style.opacity=(Q.dim*.62*O).toFixed(3)}K.style.cursor=q.phase==="drag"?"grabbing":q.pos>0?"pointer":Q.draggable?"grab":"",q.pos===0?K.setAttribute("data-front",""):K.removeAttribute("data-front")},Ie=q=>{let Q=q.bounds.originX+z.px,K=q.bounds.originY+z.py;ve.style.perspectiveOrigin=`${Q.toFixed(2)}px ${K.toFixed(2)}px`},De=(q,Q,K,ye,F)=>{let O=K*K,Z=2*ye*K,he=Math.max(1,Math.ceil(F/uT)),oe=F/he;for(let J=0;J<he;J++)for(let Ee of cT){let Be=q.v[Ee]+(O*(Q[Ee]-q[Ee])-Z*q.v[Ee])*oe;q.v[Ee]=Be,q[Ee]+=Be*oe}},Ce=(q,Q,K,ye,F,O)=>{let Z=ye*ye,he=2*F*ye,oe=Math.max(1,Math.ceil(O/uT)),J=O/oe,Ee=q,Be=Q;for(let qe=0;qe<oe;qe++)Be+=(Z*(K-Ee)-he*Be)*J,Ee+=Be*J;return[Ee,Be]},Ge=q=>{z.raf=0;let Q=le.current,K=z.last?Math.min(.05,(q-z.last)/1e3):1/60;z.last=q;let ye=Q.speed,F=Bc*1.7*ye,O=me?1:1-.72*Q.bounce,Z=Bc*1.9*ye,he=!1,oe=z.hovered&&!me?Q.hoverSpread:0;[z.spread,z.spreadV]=Ce(z.spread,z.spreadV,oe,Bc*1.4,.9,K),[z.px,z.pvx]=Ce(z.px,z.pvx,me?0:z.tx,Bc*1.1,1,K),[z.py,z.pvy]=Ce(z.py,z.pvy,me?0:z.ty,Bc*1.1,1,K),(Math.abs(z.spread-oe)>5e-4||Math.abs(z.spreadV)>5e-4||Math.abs(z.px-z.tx)>.05||Math.abs(z.py-z.ty)>.05||Math.abs(z.pvx)+Math.abs(z.pvy)>.05)&&(he=!0),Ie(Q);for(let J of _e){if(J.phase==="drag"){he=!0,we(J,Q);continue}let Ee=Ke(J,Q,q),Be=J.phase==="exit"||J.phase==="enter";if(De(J,Ee,Be?Z:F,Be?1:O,K),J.phase==="exit"){let qe=be(0,Q);(J.x-qe.x)*J.dir.x+(J.y-qe.y)*J.dir.y>=Ae(Q,J.dir)&&(J.phase="rest",J.top=0,J.hold=0)}else if(J.phase==="enter"){let qe=be(0,Q);J.y-qe.y>=Ae(Q,lv)&&(J.phase="rest",J.under=!1,J.hold=0)}(J.hold>q||J.phase!=="rest")&&(he=!0);for(let qe of cT){let Xe=qe==="p"?.001:.02;(Math.abs(Ee[qe]-J[qe])>Xe||Math.abs(J.v[qe])>Xe)&&(he=!0)}we(J,Q)}if(he)z.raf=requestAnimationFrame(Ge);else{z.last=0;for(let J of _e)J.top&&J.phase==="rest"&&(J.top=0)}},Te=()=>{z.raf||(z.raf=requestAnimationFrame(Ge))},Fe=()=>{let q=le.current;return!q.autoplay||ne<2||q.pauseOnHover&&z.overCard||z.drag||!z.inView||document.visibilityState==="hidden"},Ue=()=>{clearTimeout(z.timer),z.timer=0,!Fe()&&(z.timer=window.setTimeout(()=>{z.timer=0,N(1)},Math.max(400,le.current.delay)))},ze=(q,Q)=>{z.order.forEach((K,ye)=>{let F=_e[K];F.pos!==ye&&(F.from=F.pos,F.pos=ye,F.hold=q+Math.max(0,ye)*Q)})},N=(q,Q={})=>{if(ne<2)return;let K=le.current,ye=performance.now(),F=.05/K.speed;if(q>0){let O=_e[z.order[0]];z.order=[...z.order.slice(1),O.index],ze(ye,F*1e3),O.phase="exit",O.dir=Q.dir??lv,O.tilt=Q.tilt??0,O.top=++z.layers,O.under=!1,O.nudge=0,O.hold=0,Q.velocity&&(O.v.x=Q.velocity.x,O.v.y=Q.velocity.y)}else{let O=_e[z.order[ne-1]];z.order=[O.index,...z.order.slice(0,ne-1)],ze(ye,F*1e3),O.phase="enter",O.top=0,O.under=!0,O.nudge=0,O.hold=0}_e.forEach(O=>{O.phase==="rest"&&(O.nudge=0)}),K.onChange?.(z.order[0]),Te(),Ue()},b=q=>{z.queue.forEach(clearTimeout),z.queue=[];let Q=110/le.current.speed;for(let K=0;K<q;K++)z.queue.push(window.setTimeout(()=>N(1),K*Q))},B=()=>{let q=le.current,Q=Re.clientWidth,K=Re.clientHeight,ye=Math.min(1,Q/q.bounds.width,K>0?K/q.bounds.height:1);z.scale=ye>0?ye:1,ve.style.transform=`translate(-50%, -50%) scale(${z.scale.toFixed(4)})`},G=q=>{let Q=Re.getBoundingClientRect();return{x:q.clientX-Q.left,y:q.clientY-Q.top,w:Q.width,h:Q.height}},ce=q=>{let Q=le.current;if(q.pointerType!=="touch"){let Ee=G(q),Be=$n(Ee.x/Math.max(1,Ee.w)*2-1,-1,1),qe=$n(Ee.y/Math.max(1,Ee.h)*2-1,-1,1);z.tx=Be*Q.parallax*.35*Q.bounds.width,z.ty=qe*Q.parallax*.35*Q.bounds.height,z.hovered=!0;let Xe=!!q.target.closest?.("[data-swap-index]");Xe!==z.overCard&&(z.overCard=Xe,Ue()),Te()}let K=z.drag;if(!K||K.id!==q.pointerId)return;let ye=(q.clientX-K.startX)/z.scale,F=(q.clientY-K.startY)/z.scale;if(!K.active){if(Math.hypot(ye,F)<5)return;K.active=!0,z.dragged=!0;let Ee=_e[K.index];Ee.phase="drag",Ee.v={x:0,y:0,z:0,r:0,p:0},Re.setPointerCapture?.(q.pointerId),Re.style.cursor="grabbing"}let O=_e[K.index],Z=be(0,Q);O.x=Z.x+ye,O.y=Z.y+F,O.z=Z.z,O.r=$n(ye*.035,-9,9),O.p=0;let he=performance.now();for(K.samples.push({x:O.x,y:O.y,t:he});K.samples.length>2&&he-K.samples[0].t>90;)K.samples.shift();let oe=$n(Math.hypot(ye,F)/(Math.min(Q.width,Q.height)*.3),0,1),J=_e[z.order[1]];J&&J.phase==="rest"&&(J.nudge=-.22*oe),Te()},re=q=>{q.pointerType!=="touch"&&(z.drag?.active||(z.hovered=!1,z.overCard=!1,z.tx=0,z.ty=0,Ue(),Te()))},ue=q=>{let Q=le.current;if(z.dragged=!1,!Q.draggable||q.button>0||ne<2)return;let K=q.target.closest?.("[data-swap-index]");if(!K||!Re.contains(K))return;let ye=Number(K.getAttribute("data-swap-index"));ye!==z.order[0]||_e[ye].phase!=="rest"||(z.drag={id:q.pointerId,index:ye,startX:q.clientX,startY:q.clientY,active:!1,samples:[]},Ue())},X=q=>{let Q=z.drag;if(!Q||Q.id!==q.pointerId)return;if(z.drag=null,Re.style.cursor="",!Q.active){Ue();return}Re.releasePointerCapture?.(q.pointerId);let K=le.current,ye=_e[Q.index],F=be(0,K),O=Q.samples[0],Z=Q.samples[Q.samples.length-1],he=O&&Z?Math.max(.016,(Z.t-O.t)/1e3):1,oe=O&&Z&&Z!==O?{x:(Z.x-O.x)/he,y:(Z.y-O.y)/he}:{x:0,y:0},J={x:ye.x-F.x,y:ye.y-F.y},Ee=Math.hypot(J.x,J.y),Be=Math.hypot(oe.x,oe.y),qe=_e[z.order[1]];if(qe&&(qe.nudge=0),q.type!=="pointercancel"&&(Ee>Math.min(K.width,K.height)*.3||Be>700)){let Xe={x:J.x+oe.x*.12,y:J.y+oe.y*.12},Je=Math.hypot(Xe.x,Xe.y)||1;ye.phase="rest",N(1,{dir:{x:Xe.x/Je,y:Xe.y/Je},tilt:ye.r,velocity:oe})}else ye.phase="rest",ye.v.x=oe.x,ye.v.y=oe.y,Te(),Ue()},se=q=>{if(z.dragged){z.dragged=!1;return}let Q=q.target.closest?.("[data-swap-index]");if(!Q||!Re.contains(Q))return;let K=Number(Q.getAttribute("data-swap-index"));le.current.onCardClick?.(K);let ye=z.order.indexOf(K);ye>0&&b(ye)},ae=()=>Ue();te.current={next:()=>N(1),prev:()=>N(-1),refresh:()=>{let q=le.current;_e.forEach(Q=>{let K=I.current[Q.index],ye=U.current[Q.index];K===Q.el&&ye===Q.shade||(Q.el=K,Q.shade=ye,we(Q,q))}),(q.autoplay!==z.autoplay||q.delay!==z.delay)&&(z.autoplay=q.autoplay,z.delay=q.delay,Ue()),B(),Te()}},m&&!me?(_e.forEach(q=>{q.from=0,q.hold=$+q.pos*70/T.speed}),ve.animate?.([{opacity:0},{opacity:1}],{duration:420,easing:"ease-out"})):_e.forEach(q=>{Object.assign(q,be(q.pos,T))}),B(),Ie(T),_e.forEach(q=>we(q,T)),Te();let R=new ResizeObserver(B);R.observe(Re);let fe=new IntersectionObserver(q=>{z.inView=q[q.length-1]?.isIntersecting??!0,Ue()});return fe.observe(Re),Re.addEventListener("pointermove",ce),Re.addEventListener("pointerleave",re),Re.addEventListener("pointerdown",ue),Re.addEventListener("pointerup",X),Re.addEventListener("pointercancel",X),Re.addEventListener("click",se),document.addEventListener("visibilitychange",ae),Ue(),()=>{cancelAnimationFrame(z.raf),clearTimeout(z.timer),z.queue.forEach(clearTimeout),R.disconnect(),fe.disconnect(),Re.removeEventListener("pointermove",ce),Re.removeEventListener("pointerleave",re),Re.removeEventListener("pointerdown",ue),Re.removeEventListener("pointerup",X),Re.removeEventListener("pointercancel",X),Re.removeEventListener("click",se),document.removeEventListener("visibilitychange",ae),te.current=null}},[ne]),sT(()=>{te.current?.refresh()});let Le=Re=>{Re.key==="ArrowRight"||Re.key==="ArrowDown"?(Re.preventDefault(),te.current?.next()):(Re.key==="ArrowLeft"||Re.key==="ArrowUp")&&(Re.preventDefault(),te.current?.prev())},xe={...oT[x]??oT.dark,"--swap-w":`${ge}px`,"--swap-h":`${Y}px`,"--swap-ox":`${ie.originX}px`,"--swap-oy":`${ie.originY}px`,"--swap-stage-w":`${ie.width}px`,"--swap-stage-h":`${ie.height}px`,"--swap-ratio":`${ie.width} / ${ie.height}`,"--swap-radius":`${Math.max(0,c)}px`};return(0,ra.jsxs)("div",{ref:w,className:`card-swap${A?` ${A}`:""}`,style:xe,tabIndex:0,role:"region","aria-roledescription":"carousel","aria-label":"Card stack",onKeyDown:Le,children:[(0,ra.jsx)("div",{className:"card-swap-sizer","aria-hidden":"true",children:(0,ra.jsx)("span",{})}),(0,ra.jsx)("div",{ref:S,className:"card-swap-stage",children:W.map((Re,ve)=>(0,ra.jsxs)("div",{ref:me=>{I.current[ve]=me},className:"card-swap-slot","data-swap-index":ve,children:[Re,(0,ra.jsx)("span",{ref:me=>{U.current[ve]=me},className:"card-swap-shade","aria-hidden":"true"})]},ve))})]})});dT.displayName="CardSwap";var fT=dT;var Yt=at(ua(),1);var Lt=at(kt(),1),DR="flowing-menu",PR="flowing-menu__list",NR="flowing-menu__item",UR="flowing-menu__divider",hT="flowing-menu__link",OR="flowing-menu__index",BR="flowing-menu__label",FR="flowing-menu__label-text",kR="flowing-menu__dot",zR="flowing-menu__end",HR="flowing-menu__meta",VR="flowing-menu__arrow",GR="flowing-menu__band",pT="flowing-menu__track",mT="flowing-menu__part",gT="flowing-menu__part-text",xT="flowing-menu__image",qR="flowing-menu__float",XR="flowing-menu__float-layer",WR=["left","right","alternate"],YR=["pill","rounded","circle"],vT="cubic-bezier(0.2, 0.9, 0.2, 1)",uv=typeof window>"u"?Yt.useEffect:Yt.useLayoutEffect,Nl=(t,e,a)=>Math.min(a,Math.max(e,t)),yT=()=>typeof window<"u"&&(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1);function ZR({items:t=[],speed:e=60,direction:a="left",followCursor:n=.4,duration:i=.5,stretch:r=.6,magnet:s=.25,bandInset:o=0,bandRadius:l=0,carryContent:u=!1,textColor:d="#ffffff",bgColor:h="#120F17",marqueeBgColor:f="#ffffff",marqueeTextColor:p="#120F17",borderColor:v="rgba(255, 255, 255, 0.14)",dividers:_=!0,dimInactive:g=!1,align:c="center",showIndex:m=!1,showArrow:x=!1,imageShape:y="pill",intro:C=!0,activeIndex:A,onItemClick:E,ariaLabel:D="Menu",className:w="",style:S}){let I=(0,Yt.useRef)(null),U=(0,Yt.useRef)(null),te=(0,Yt.useRef)([]),le=(0,Yt.useRef)([]),W=(0,Yt.useRef)([]),ne=(0,Yt.useRef)({top:0,bottom:0,vTop:0,vBottom:0,toTop:0,toBottom:0,lead:1,shown:!1,index:-1,rest:0}),ge=(0,Yt.useRef)({x:0,y:null,t:0,vx:0}),Y=(0,Yt.useRef)({raf:0,last:0,timers:[],touched:!1}),[de,ie]=(0,Yt.useState)([]),Le=(0,Yt.useRef)(null),xe=(0,Yt.useRef)([]),Re=(0,Yt.useRef)([]),ve=(0,Yt.useRef)({current:0,p:1,dir:1,slots:[-1,-1],fromOpacity:0,fromOffset:0}),[me,$]=(0,Yt.useState)([-1,-1]),T={speed:Math.max(0,e),direction:WR.includes(a)?a:"left",followCursor:Nl(n,0,1),duration:Math.max(.1,i),stretch:Nl(r,0,1),magnet:Nl(s,0,1),bandInset:Math.max(0,o),bandRadius:Math.max(0,l),carryContent:u,dimInactive:g,onItemClick:E},_e=(0,Yt.useRef)(T);_e.current=T;let z=X=>(le.current[X]||(le.current[X]={x:0,part:0,spin:0,covered:!1}),le.current[X]),be=X=>Math.min(_e.current.bandInset,Math.max(0,X/2-2)),Ae=()=>{let X=ne.current,se=_e.current.dimInactive&&X.index>=0;te.current.forEach((ae,R)=>{ae?.item&&(R===X.index?ae.item.setAttribute("data-current",""):ae.item.removeAttribute("data-current"),se&&R!==X.index?ae.item.setAttribute("data-dimmed",""):ae.item.removeAttribute("data-dimmed"))})},Ke=()=>W.current.find(Boolean)?.height??0,P=()=>{let X=ne.current,se=_e.current,ae=ve.current,R=Le.current,fe=U.current;if(!R||!fe)return;if(!X.shown||X.bottom-X.top<.25){R.style.visibility="hidden";return}let q=Ke(),Q=Math.min(se.bandInset,Math.max(0,q/2-2)),K=Math.min(se.bandRadius,(X.bottom-X.top)/2,Math.max(0,fe.clientWidth/2-Q));R.style.visibility="visible",R.style.clipPath=`inset(${X.top.toFixed(2)}px ${Q}px ${(fe.clientHeight-X.bottom).toFixed(2)}px ${Q}px round ${K.toFixed(2)}px)`;let ye=(X.top+X.bottom)/2,F=1-Math.pow(1-ae.p,3),O=q*.8*ae.dir;[0,1].forEach(Z=>{let he=xe.current[Z],oe=ae.slots[Z];if(!he)return;let J=Z===ae.current,Ee=oe>=0&&(J||ae.p<1);if(he.style.visibility=Ee?"visible":"hidden",!Ee)return;let Be=J?(1-F)*O:ae.fromOffset-F*O,qe=J?F:ae.fromOpacity*(1-F);he.style.height=`${q}px`,he.style.opacity=qe.toFixed(3),he.style.transform=`translate3d(0, ${(ye-q/2+Be).toFixed(2)}px, 0)`;let Xe=z(oe);Xe.covered=!0;let Je=Re.current[Z];Je&&(Je.style.transform=`translate3d(${Xe.x.toFixed(2)}px, 0, 0)`)})},we=()=>{let X=ne.current,se=_e.current,ae=Math.max(0,X.bottom-X.top);te.current.forEach((R,fe)=>{let q=W.current[fe];if(!R?.band||!q)return;let Q=z(fe);Q.covered=!1;let K=Math.max(X.top,q.top),ye=Math.min(X.bottom,q.top+q.height);if(se.carryContent||!X.shown||ye-K<.25)R.band.style.visibility="hidden";else{let F=Math.min(se.bandInset,Math.max(0,q.height/2-2)),O=Math.min(se.bandRadius,ae/2,Math.max(0,(R.item?.clientWidth??0)/2-F));R.band.style.visibility="visible",R.band.style.clipPath=`inset(${(X.top-q.top).toFixed(2)}px ${F}px ${(q.top+q.height-X.bottom).toFixed(2)}px ${F}px round ${O.toFixed(2)}px)`,Q.covered=(ye-K)/q.height>.04}R.track&&(R.track.style.transform=`translate3d(${Q.x.toFixed(2)}px, 0, 0)`)}),se.carryContent?P():Le.current&&(Le.current.style.visibility="hidden")},Ie=X=>{let se=Y.current;se.raf=0;let ae=_e.current,R=ne.current,fe=ge.current,q=yT(),Q=Nl((X-se.last)/1e3,0,1/20);se.last=X;let K=!1;if(R.shown){let O=R.index>=0?W.current[R.index]:null;if(O){let oe=be(O.height),J=fe.y===null||q?0:Nl((fe.y-(O.top+O.height/2))*ae.magnet,-O.height*.3,O.height*.3);R.toTop=O.top+oe+J,R.toBottom=O.top+O.height-oe+J}else R.index<0&&(R.toTop=R.toBottom=R.rest);let Z=(R.toTop+R.toBottom)/2-(R.top+R.bottom)/2;if(Math.abs(Z)>2&&(R.lead=Z>0?1:-1),q)R.top=R.toTop,R.bottom=R.toBottom,R.vTop=R.vBottom=0;else{let oe=Math.PI*2/ae.duration,J=oe*(1+1.1*ae.stretch),Ee=oe*(1-.4*ae.stretch),Be=1-.3*ae.stretch,qe=R.lead>0?Ee:J,Xe=R.lead>0?J:Ee,Je=Math.max(1,Math.ceil(Q/(1/240))),Pt=Q/Je;for(let dt=0;dt<Je;dt++)if(R.vTop+=(-qe*qe*(R.top-R.toTop)-2*Be*qe*R.vTop)*Pt,R.vBottom+=(-Xe*Xe*(R.bottom-R.toBottom)-2*Be*Xe*R.vBottom)*Pt,R.top+=R.vTop*Pt,R.bottom+=R.vBottom*Pt,R.bottom<R.top){let gt=(R.top+R.bottom)/2,_t=(R.vTop+R.vBottom)/2;R.top=R.bottom=gt,R.vTop=R.vBottom=_t}}Math.abs(R.top-R.toTop)<.1&&Math.abs(R.bottom-R.toBottom)<.1&&Math.abs(R.vTop)<2&&Math.abs(R.vBottom)<2?(R.top=R.toTop,R.bottom=R.toBottom,R.vTop=R.vBottom=0,R.index<0&&R.bottom-R.top<.5&&(R.shown=!1)):K=!0}let ye=ve.current;ye.p<1&&(ye.p=q?1:Math.min(1,ye.p+Q/(ae.duration*.8)),K=!0),fe.vx*=Math.exp(-Q/.3);let F=Nl(fe.vx*ae.followCursor*.55,-1600,1600);le.current.forEach((O,Z)=>{if(!O)return;let he=O.covered?1:0;if(O.spin+=(he-O.spin)*(1-Math.exp(-Q/.35)),Math.abs(he-O.spin)<.002&&(O.spin=he),!O.covered&&O.spin===0||(K=!0,O.part<=0||q))return;let oe=ae.direction==="alternate"?Z%2?1:-1:ae.direction==="right"?1:-1;O.x+=(oe*ae.speed+F)*O.spin*Q,O.x=(O.x%O.part+O.part)%O.part-O.part}),we(),K&&(se.raf=requestAnimationFrame(Ie))},De=()=>{let X=Y.current;X.raf||typeof window>"u"||(X.last=performance.now(),X.raf=requestAnimationFrame(Ie))},Ce=(X,se)=>{let ae=W.current[X];if(!ae)return;let R=ne.current,fe=be(ae.height),q=ae.top+fe,Q=ae.top+ae.height-fe,K=ve.current,ye=K.slots[K.current];if(_e.current.carryContent&&ye!==X){if(!R.shown||ye<0)K.slots[K.current]=X,K.p=1;else{let O=1-Math.pow(1-K.p,3);K.fromOpacity=O,K.fromOffset=(1-O)*ae.height*.8*K.dir,K.dir=X>ye?1:-1,K.current=1-K.current,K.slots[K.current]=X,K.p=0}$([...K.slots])}if(!R.shown){let O=se==="bottom"?Q:se==="center"?(q+Q)/2:q;R.top=R.bottom=O,R.vTop=R.vBottom=0,R.shown=!0}let F=(q+Q)/2-(R.top+R.bottom)/2;Math.abs(F)>.5?R.lead=F>0?1:-1:R.lead=se==="bottom"?-1:1,R.toTop=q,R.toBottom=Q,R.index=X,Ae(),De()},Ge=X=>{let se=ne.current;if(!se.shown)return;let ae=X==="top"?se.toTop:X==="bottom"?se.toBottom:(se.toTop+se.toBottom)/2;se.lead=X==="top"?-1:1,se.rest=ae,se.toTop=se.toBottom=ae,se.index=-1,ge.current.y=null,Ae(),De()},Te=X=>{let se=U.current;if(!se)return-1;let ae=X-se.getBoundingClientRect().top;return W.current.findIndex(R=>R&&ae>=R.top&&ae<R.top+R.height)},Fe=(X,se)=>{let ae=U.current,R=W.current[se];return!ae||!R||X-ae.getBoundingClientRect().top-R.top<R.height/2?"top":"bottom"},Ue=()=>{let X=Y.current;X.touched=!0,X.timers.forEach(clearTimeout),X.timers=[]},ze=()=>{let X=U.current;if(W.current=te.current.map(R=>R?.item?{top:R.item.offsetTop,height:R.item.offsetHeight}:null),X&&W.current[0]){let R=W.current[0].height,fe=be(R);I.current?.style.setProperty("--flowing-menu-band",String(R?(R-fe*2)/R:1))}let se=te.current.map((R,fe)=>{let q=z(fe),K=R?.track?.firstElementChild?.getBoundingClientRect().width??0,ye=R?.item?.getBoundingClientRect().width??0;return K>0&&(q.part=K,q.x=(q.x%K+K)%K-K),K>0?Math.max(2,Math.ceil(ye/K)+1):3});ie(R=>R.length===se.length&&R.every((fe,q)=>fe===se[q])?R:se);let ae=ne.current;if(ae.shown&&ae.index>=0){let R=W.current[ae.index];if(R){let fe=be(R.height);ae.toTop=R.top+fe,ae.toBottom=R.top+R.height-fe}}we(),De()},N=(0,Yt.useRef)(ze);N.current=ze,uv(()=>{N.current();let X=I.current;if(!X||typeof ResizeObserver>"u")return;let se=new ResizeObserver(()=>N.current());return se.observe(X),te.current.forEach(ae=>{let R=ae?.track?.firstElementChild;R&&se.observe(R)}),()=>se.disconnect()},[t,o]),uv(()=>{te.current.length=t.length,le.current.length=t.length,we()});let b=(0,Yt.useRef)(Ce);b.current=Ce;let B=(0,Yt.useRef)(Ge);B.current=Ge,uv(()=>{if(!C||yT())return;let X=I.current;if(!X)return;X.querySelectorAll("[data-intro-line]").forEach((fe,q)=>{fe.animate([{transform:"translateY(110%)"},{transform:"none"}],{duration:900,delay:q*70,easing:vT,fill:"backwards"})}),X.querySelectorAll("[data-intro-fade]").forEach((fe,q)=>{fe.animate([{opacity:0},{opacity:1}],{duration:700,delay:200+q*40,easing:"ease",fill:"backwards"})}),X.querySelectorAll("[data-intro-rule]").forEach((fe,q)=>{fe.animate([{transform:"scaleX(0)"},{transform:"none"}],{duration:1100,delay:q*70,easing:vT,fill:"backwards"})});let se=Y.current,ae=te.current.filter(Boolean).length,R=650+ae*70;for(let fe=0;fe<ae;fe++)se.timers.push(setTimeout(()=>{se.touched||b.current(fe,"top")},R+fe*170));return se.timers.push(setTimeout(()=>{se.touched||B.current("bottom")},R+ae*170+120)),()=>{se.timers.forEach(clearTimeout),se.timers=[]}},[]),(0,Yt.useEffect)(()=>{let X=Y.current;return()=>cancelAnimationFrame(X.raf)},[]);let G=X=>{if(X.pointerType==="touch")return;Ue();let se=ge.current,ae=performance.now(),R=(ae-se.t)/1e3;if(R>0&&R<.1){let Q=(X.clientX-se.x)/R;se.vx+=(Q-se.vx)*(1-Math.exp(-R/.08))}se.x=X.clientX,se.t=ae;let fe=U.current;fe&&(se.y=X.clientY-fe.getBoundingClientRect().top);let q=Te(X.clientY);q>=0&&q!==ne.current.index?Ce(q,Fe(X.clientY,q)):De()},ce=X=>{if(X.pointerType==="touch")return;let se=U.current,ae=ne.current;if(!se||ae.index<0)return;let R=se.getBoundingClientRect();X.clientY<=R.top?Ge("top"):X.clientY>=R.bottom?Ge("bottom"):Ge(Fe(X.clientY,ae.index))},re=(X,se)=>({onPointerDown:ae=>{ae.pointerType==="touch"&&(Ue(),Ce(se,Fe(ae.clientY,se)))},onFocus:ae=>{ae.currentTarget.matches(":focus-visible")&&(Ue(),Ce(se,"top"))},onBlur:ae=>{let R=ae.relatedTarget;R&&U.current?.contains(R)||Ge("bottom")},onClick:ae=>_e.current.onItemClick?.(X,se,ae)}),ue=YR.includes(y)?y:"pill";return(0,Lt.jsxs)("nav",{ref:I,className:[DR,w].filter(Boolean).join(" "),style:{backgroundColor:h,color:d,"--flowing-menu-border":v,...S},"aria-label":D,"data-align":c==="left"?"left":"center","data-shape":ue,children:[(0,Lt.jsx)("ul",{ref:U,className:PR,onPointerMove:G,onPointerLeave:ce,children:t.map((X,se)=>{let ae=se===A,R=re(X,se),fe=(0,Lt.jsxs)(Lt.Fragment,{children:[(0,Lt.jsx)("span",{className:OR,"data-intro-fade":"","aria-hidden":"true",children:m?String(se+1).padStart(2,"0"):null}),(0,Lt.jsxs)("span",{className:BR,children:[(0,Lt.jsx)("span",{className:FR,"data-intro-line":"",children:X.text}),ae&&(0,Lt.jsx)("span",{className:kR,"aria-hidden":"true"})]}),(0,Lt.jsxs)("span",{className:zR,"data-intro-fade":"","aria-hidden":"true",children:[X.meta?(0,Lt.jsx)("span",{className:HR,children:X.meta}):null,x?(0,Lt.jsx)("span",{className:VR,children:(0,Lt.jsx)(Ln,{icon:Ww,size:22,strokeWidth:1.75})}):null]})]});return(0,Lt.jsxs)("li",{ref:q=>{te.current[se]={...te.current[se],item:q}},className:NR,children:[_&&se>0&&(0,Lt.jsx)("span",{className:UR,"data-intro-rule":"","aria-hidden":"true"}),X.link?(0,Lt.jsx)("a",{className:hT,href:X.link,"aria-current":ae?"page":void 0,...R,children:fe}):(0,Lt.jsx)("button",{type:"button",className:hT,"aria-current":ae?"page":void 0,...R,children:fe}),(0,Lt.jsx)("div",{className:GR,"aria-hidden":"true",style:{backgroundColor:f,color:p},ref:q=>{te.current[se]={...te.current[se],band:q}},children:(0,Lt.jsx)("div",{className:pT,ref:q=>{te.current[se]={...te.current[se],track:q}},children:Array.from({length:de[se]??3},(q,Q)=>(0,Lt.jsxs)("div",{className:mT,children:[(0,Lt.jsx)("span",{className:gT,children:X.marquee??X.text}),X.image&&(0,Lt.jsx)("span",{className:xT,style:{backgroundImage:`url(${X.image})`}})]},Q))})})]},`${X.text}-${se}`)})}),u&&(0,Lt.jsx)("div",{className:qR,"aria-hidden":"true",ref:Le,style:{backgroundColor:f,color:p},children:[0,1].map(X=>{let se=me[X]>=0?t[me[X]]:null;return(0,Lt.jsx)("div",{className:XR,ref:ae=>{xe.current[X]=ae},children:(0,Lt.jsx)("div",{className:pT,ref:ae=>{Re.current[X]=ae},children:se&&Array.from({length:de[me[X]]??3},(ae,R)=>(0,Lt.jsxs)("div",{className:mT,children:[(0,Lt.jsx)("span",{className:gT,children:se.marquee??se.text}),se.image&&(0,Lt.jsx)("span",{className:xT,style:{backgroundImage:`url(${se.image})`}})]},R))})},X)})})]})}var _T=ZR;var Ii=at(ua(),1);var so=at(kt(),1),bT={dark:{surface:"#111111",border:"rgba(255, 255, 255, 0.08)",shadow:"0 24px 48px -24px rgba(0, 0, 0, 0.6)",light:"#ffffff",fill:1,edge:1},light:{surface:"#ffffff",border:"rgba(24, 24, 27, 0.1)",shadow:"0 1px 2px rgba(24, 24, 27, 0.04), 0 18px 40px -20px rgba(24, 24, 27, 0.16)",light:"#18181b",fill:.28,edge:.7}},KR=["circle","beam"],JR=`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,Fc=(t,e,a)=>Math.min(a,Math.max(e,t)),ST=(t,e)=>{let a=Fc(e,0,1),n=(1-a)**1.5*.85,i=(s,o)=>`color-mix(in srgb, ${t} ${(s*100).toFixed(2)}%, transparent) ${(o*100).toFixed(2)}%`,r=[i(1,0)];for(let s=0;s<=14;s++){let o=n+(1-n)*s/14,l=(o-n)/(1-n),u=1-l*l*(3-2*l),d=Math.exp(-4.6*l*l)*(1-l**6);r.push(i(u+(d-u)*a,o))}return r.join(", ")},QR=({children:t,className:e="",style:a,spotlightColor:n,intensity:i=.15,spotlightSize:r=240,softness:s=.7,shape:o="circle",borderGlow:l=.6,proximity:u=80,smoothing:d=.3,ambient:h=!1,flare:f=!0,grain:p=0,theme:v="dark",..._})=>{let g=(0,Ii.useRef)(null),c=(0,Ii.useRef)(null),m=(0,Ii.useRef)(null),x=(0,Ii.useRef)(null),y=(0,Ii.useRef)(null),C=bT[v]??bT.dark,A=n??C.light,D={shape:KR.includes(o)?o:"circle",fill:ST(A,s),edge:ST(A,1),size:Math.max(20,r),intensity:Fc(i,0,1)*C.fill,borderGlow:Fc(l,0,1)*C.edge,proximity:Math.max(0,u),smoothing:Fc(d,0,1),ambient:h,flare:f,grain:Fc(p,0,1)},w=(0,Ii.useRef)(D);return w.current=D,(0,Ii.useEffect)(()=>{y.current?.()}),(0,Ii.useEffect)(()=>{let S=g.current,I=c.current,U=m.current,te=x.current;if(!S||!I||!U||!te)return;let le=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,W={x:0,y:0,presence:0,flare:0,time:Math.random()*60,pressed:!1,visible:!0},ne={x:0,y:0,active:!1},ge={light:"",edge:"",noise:""},Y=null,de=0,ie=0,Le=!0,xe=(we,Ie,De,Ce,Ge)=>{if(we.shape==="beam"){let Te=Math.max(Ie*.6,Ce+Ie*.55);return`radial-gradient(${(Ie*.55).toFixed(1)}px ${Te.toFixed(1)}px at ${De.toFixed(1)}px 0px, ${Ge})`}return`radial-gradient(circle ${Ie.toFixed(1)}px at ${De.toFixed(1)}px ${Ce.toFixed(1)}px, ${Ge})`},Re=we=>{let Ie=we.size*(1+.2*W.flare),De=1+.7*W.flare,Ce=xe(we,Ie,W.x,W.y,we.fill),Ge=xe(we,Ie*.6,W.x,we.shape==="beam"?0:W.y,we.edge);Ce!==ge.light&&(ge.light=Ce,I.style.background=Ce),Ge!==ge.edge&&(ge.edge=Ge,te.style.background=Ge),I.style.opacity=String(Math.min(1,W.presence*we.intensity*De)),te.style.opacity=String(Math.min(1,W.presence*we.borderGlow*De));let Te=we.grain>0?xe(we,Ie,W.x,W.y,"#000 0%, transparent 100%"):"none";Te!==ge.noise&&(ge.noise=Te,U.style.webkitMaskImage=Te,U.style.maskImage=Te),U.style.opacity=String(W.presence*we.grain)},ve=we=>{if(de=0,!Le)return;let Ie=w.current,De=Math.min(.05,Math.max(.001,(we-ie)/1e3));ie=we;let Ce=S.getBoundingClientRect(),Ge=W.x,Te=W.y,Fe=0;if(Y&&S.contains(Y)){let G=Y.getBoundingClientRect();Ge=G.left+G.width/2-Ce.left,Te=G.top+G.height/2-Ce.top,Fe=1}else if(ne.active){Ge=ne.x-Ce.left,Te=ne.y-Ce.top;let G=Math.hypot(Math.max(0,-Ge,Ge-Ce.width),Math.max(0,-Te,Te-Ce.height));G===0?Fe=1:Ie.proximity>0&&(Fe=Math.max(0,1-G/Ie.proximity)**2)}if(Fe<.6&&Ie.ambient&&W.visible){le||(W.time+=De);let G=.6-Fe;Ge+=(Ce.width*(.5+.34*Math.sin(W.time*.43))-Ge)*(G/.6),Te+=(Ce.height*(.5+.3*Math.sin(W.time*.61+1.3))-Te)*(G/.6),Fe=.6}W.presence<.02&&Fe>0&&!Ie.ambient&&(W.x=Ge,W.y=Te);let Ue=le||Ie.smoothing===0?1:1-Math.exp(-De/(.015+Ie.smoothing*.22));W.x+=(Ge-W.x)*Ue,W.y+=(Te-W.y)*Ue;let ze=le?1:1-Math.exp(-De/(Fe>W.presence?.1:.32));W.presence+=(Fe-W.presence)*ze,Math.abs(Fe-W.presence)<.002&&(W.presence=Fe);let N=W.pressed&&Ie.flare&&!le?1:0;W.flare+=(N-W.flare)*(1-Math.exp(-De/(N?.05:.28))),Math.abs(N-W.flare)<.002&&(W.flare=N),Re(Ie),(!(!(Math.abs(Ge-W.x)>.1||Math.abs(Te-W.y)>.1)&&W.presence===Fe&&W.flare===N)||Ie.ambient&&W.visible&&!le)&&(de=requestAnimationFrame(ve))},me=()=>{de||!Le||(ie=performance.now(),de=requestAnimationFrame(ve))};y.current=me;let $=we=>{ne.x=we.clientX,ne.y=we.clientY,ne.active=!0,(W.presence>0||w.current.proximity>0||S.contains(we.target))&&me()},T=we=>{we.relatedTarget||(ne.active=!1,me())},_e=we=>{ne.x=we.clientX,ne.y=we.clientY,ne.active=!0,W.pressed=!0,me()},z=we=>{we.pointerType!=="mouse"&&(ne.active=!1),!(!W.pressed&&we.pointerType==="mouse")&&(W.pressed=!1,me())},be=we=>{!(we.target instanceof Element)||!we.target.matches(":focus-visible")||(Y=we.target,me())},Ae=we=>{S.contains(we.relatedTarget)||(Y=null,me())},Ke=()=>{(ne.active||W.presence>0)&&me()},P=new IntersectionObserver(we=>{W.visible=we.some(Ie=>Ie.isIntersecting),W.visible&&me()});return P.observe(S),window.addEventListener("pointermove",$),window.addEventListener("pointerup",z),window.addEventListener("pointercancel",z),window.addEventListener("scroll",Ke,{capture:!0,passive:!0}),document.addEventListener("pointerout",T),S.addEventListener("pointerdown",_e),S.addEventListener("focusin",be),S.addEventListener("focusout",Ae),me(),()=>{Le=!1,cancelAnimationFrame(de),P.disconnect(),window.removeEventListener("pointermove",$),window.removeEventListener("pointerup",z),window.removeEventListener("pointercancel",z),window.removeEventListener("scroll",Ke,{capture:!0}),document.removeEventListener("pointerout",T),S.removeEventListener("pointerdown",_e),S.removeEventListener("focusin",be),S.removeEventListener("focusout",Ae),y.current=null}},[]),(0,so.jsxs)("div",{ref:g,className:`spotlight-card${e?` ${e}`:""}`,style:{"--spotlight-card-surface":C.surface,"--spotlight-card-border":C.border,"--spotlight-card-shadow":C.shadow,...a},..._,children:[(0,so.jsx)("span",{ref:c,className:"spotlight-card__light","aria-hidden":"true"}),(0,so.jsx)("span",{ref:m,className:"spotlight-card__grain",style:{backgroundImage:JR},"aria-hidden":"true"}),t,(0,so.jsx)("span",{className:"spotlight-card__border","aria-hidden":"true"}),(0,so.jsx)("span",{ref:x,className:"spotlight-card__edge","aria-hidden":"true"})]})},MT=QR;var os=at(ua(),1);var Gh=at(kt(),1),wT={linear:t=>t,smooth:t=>.5-Math.cos(Math.PI*t)/2,snappy:t=>t<.5?16*Math.pow(t,5):1-Math.pow(-2*t+2,5)/2},jR=["loop","hover","view"],$R=[0,.2,.4,.6,.8,1],kc=(t,e,a)=>Math.min(a,Math.max(e,t)),Ul=null,TT=t=>{if(typeof document>"u"||(Ul||(Ul=document.createElement("canvas").getContext("2d")),!Ul))return null;Ul.fillStyle="#000000",Ul.fillStyle=t;let e=String(Ul.fillStyle);if(e.startsWith("#"))return[1,3,5].map(n=>parseInt(e.slice(n,n+2),16)).concat(1);let a=e.match(/[\d.]+/g);return!a||a.length<3?null:[Number(a[0]),Number(a[1]),Number(a[2]),a.length>3?Number(a[3]):1]},cv=(t,e,a)=>{let n=(u,d)=>Math.round(Math.pow(Math.pow(u/255,2.2)*(1-a)+Math.pow(d/255,2.2)*a,.45454545454545453)*255),i=t[3]*(1-a)+e[3]*a;if(i<=0)return"rgba(0, 0, 0, 0)";let r=(u,d)=>(u*t[3]*(1-a)+d*e[3]*a)/i,s=t[3]===e[3]?n(t[0],e[0]):Math.round(r(t[0],e[0])),o=t[3]===e[3]?n(t[1],e[1]):Math.round(r(t[1],e[1])),l=t[3]===e[3]?n(t[2],e[2]):Math.round(r(t[2],e[2]));return`rgba(${s}, ${o}, ${l}, ${Math.round(i*1e3)/1e3})`},e3=({text:t,children:e,color:a="#b5b5b5",shineColor:n="#ffffff",speed:i=2,delay:r=0,angle:s=120,shineWidth:o=40,softness:l=.8,bands:u=1,glow:d=0,direction:h="left",easing:f="smooth",trigger:p="loop",yoyo:v=!1,followPointer:_=!1,pauseOnHover:g=!1,disabled:c=!1,className:m="",style:x})=>{let y=(0,os.useRef)(null),C=(0,os.useRef)(null),A=(0,os.useRef)(null),E=(0,os.useRef)(null),D=e??t;return A.current={color:a,shineColor:n,speed:Math.max(.1,i),delay:Math.max(0,r),angle:s,shineWidth:kc(o,2,200),softness:kc(l,0,1),bands:kc(Math.round(u),1,3),glow:kc(d,0,1),sign:h==="right"?1:-1,ease:wT[f]??wT.smooth,trigger:jR.includes(p)?p:"loop",yoyo:v,followPointer:_,pauseOnHover:g,disabled:c},(0,os.useEffect)(()=>{E.current?.()}),(0,os.useEffect)(()=>{let w=y.current;if(!w)return;let S=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,I={pos:null,vel:0,phase:"idle",from:0,to:0,start:0,duration:1,resume:0,flip:!1,inside:!1,target:0,visible:!0,seen:!1,colors:""},U=null,te=null,le=null,W=0,ne=0,ge=0,Y=!0,de=()=>{let P=A.current;return P.shineWidth/2+(P.bands-1)*P.shineWidth*1.3+2},ie=()=>A.current.sign>0?-de():100+de(),Le=()=>A.current.sign>0?100+de():-de(),xe=()=>I.target<50?-de():100+de(),Re=(P,we)=>{let Ie=A.current,De=Ie.shineWidth/2,Ce=De*(1-Ie.softness),Ge=De-Ce,Te=[];for(let Ue=0;Ue<Ie.bands;Ue++){let ze=P-Ie.sign*Ue*Ie.shineWidth*1.3,N=1-Ue*.28;for(let b of[-1,1])for(let B of $R){let G=ze+b*(Ce+Ge*(1-B)),ce=B*B*(3-2*B)*N;Te.push([G,ce])}}Te.sort((Ue,ze)=>Ue[0]-ze[0]);let Fe=Te.map(([Ue,ze])=>`${cv(we,te,ze)} ${Ue.toFixed(2)}%`);return`linear-gradient(${Ie.angle}deg, ${cv(we,te,0)} 0%, ${Fe.join(", ")}, ${cv(we,te,0)} 100%)`},ve=()=>{let P=A.current,we=`${P.color}|${P.shineColor}`;if(we!==I.colors&&(I.colors=we,U=TT(P.color),te=TT(P.shineColor),le=te?[te[0],te[1],te[2],0]:null),!U||!te){w.style.backgroundImage=`linear-gradient(${P.color}, ${P.color})`;return}if(I.pos===null||P.disabled){w.style.backgroundImage=`linear-gradient(${P.color}, ${P.color})`,C.current&&(C.current.style.backgroundImage="none");return}w.style.backgroundImage=Re(I.pos,U),C.current&&(C.current.style.backgroundImage=Re(I.pos,le),C.current.style.opacity=String(P.glow))},me=(P,we,Ie)=>{let De=A.current,Ce=Math.abs(Le()-ie())||1;I.phase="sweep",I.from=P,I.to=we,I.start=Ie,I.duration=De.speed*1e3*Math.max(.15,Math.abs(we-P)/Ce)},$=()=>{W||!Y||(window.clearTimeout(ne),ne=0,ge=performance.now(),W=requestAnimationFrame(T))},T=P=>{if(W=0,!Y)return;let we=A.current,Ie=Math.min(.05,Math.max(0,(P-ge)/1e3));if(ge=P,we.disabled){I.pos=null,I.phase="idle",ve();return}if(we.followPointer&&I.inside){I.pos===null&&(I.pos=xe());let Ce=220;I.vel+=((I.target-I.pos)*Ce-I.vel*2*Math.sqrt(Ce))*Ie,I.pos+=I.vel*Ie,I.phase="follow",ve(),W=requestAnimationFrame(T);return}if(I.phase==="follow"&&(I.vel=0,me(I.pos??xe(),xe(),P)),I.phase==="sweep"){if(we.pauseOnHover&&I.inside){I.start+=Ie*1e3,W=requestAnimationFrame(T);return}let Ce=kc((P-I.start)/I.duration,0,1);if(I.pos=I.from+(I.to-I.from)*we.ease(Ce),ve(),Ce<1){W=requestAnimationFrame(T);return}if(we.trigger!=="loop"||S){I.phase="idle",I.pos=null,ve();return}I.phase="wait",I.resume=P+we.delay*1e3}if(I.phase==="wait"){if(!I.visible)return;if(P<I.resume){window.clearTimeout(ne),ne=window.setTimeout($,I.resume-P);return}we.yoyo?(I.flip=!I.flip,me(I.flip?Le():ie(),I.flip?ie():Le(),P)):me(ie(),Le(),P),W=requestAnimationFrame(T);return}I.phase==="idle"&&we.trigger==="loop"&&!S&&I.visible&&(I.flip=!1,me(ie(),Le(),P),W=requestAnimationFrame(T))},_e=P=>{let we=A.current,Ie=w.getBoundingClientRect(),De=we.angle*Math.PI/180,Ce=Math.sin(De),Ge=-Math.cos(De),Te=Math.abs(Ie.width*Ce)+Math.abs(Ie.height*Ge)||1;return 50+((P.clientX-Ie.left-Ie.width/2)*Ce+(P.clientY-Ie.top-Ie.height/2)*Ge)/Te*100},z=P=>{let we=A.current;I.inside=!0,I.target=_e(P),!we.disabled&&(we.followPointer?I.pos===null&&(I.pos=xe()):we.trigger==="hover"&&I.phase==="idle"&&!S&&me(ie(),Le(),performance.now()),$())},be=P=>{I.target=_e(P),A.current.followPointer&&$()},Ae=()=>{I.inside=!1,$()},Ke=new IntersectionObserver(P=>{let we=P.some(De=>De.isIntersecting);I.visible=we;let Ie=A.current;we&&(Ie.trigger==="view"&&!I.seen&&!S&&!Ie.disabled&&(I.seen=!0,me(ie(),Le(),performance.now())),$())});return Ke.observe(w),w.addEventListener("pointerenter",z),w.addEventListener("pointermove",be),w.addEventListener("pointerleave",Ae),E.current=()=>{let P=A.current;P.disabled?(I.pos=null,I.phase="idle"):P.trigger!=="loop"&&I.phase==="wait"&&(I.phase="idle",I.pos=null),ve(),$()},ve(),$(),()=>{Y=!1,cancelAnimationFrame(W),window.clearTimeout(ne),Ke.disconnect(),w.removeEventListener("pointerenter",z),w.removeEventListener("pointermove",be),w.removeEventListener("pointerleave",Ae),E.current=null}},[]),(0,Gh.jsxs)("span",{ref:y,className:`shiny-text${m?` ${m}`:""}`,style:{backgroundImage:`linear-gradient(${a}, ${a})`,...x},children:[D,d>0?(0,Gh.jsx)("span",{ref:C,className:"shiny-text__glow","aria-hidden":"true",children:D}):null]})},CT=e3;var ls=at(ua(),1),fv=at(kt(),1),dv={stiffness:170,damping:16,mass:1},t3=(t,e,a)=>{let n=Math.min(1,Math.max(0,(a-t)/(e-t)));return n*n*(3-2*n)},qh=new Set,ei={pointer:null,owner:null},zc=null,LT=(t,e)=>{let a=e.x-(t.left+t.width/2),n=e.y-(t.top+t.height/2),i=Math.hypot(Math.max(0,Math.abs(a)-t.width/2),Math.max(0,Math.abs(n)-t.height/2));return{dx:a,dy:n,outside:i}},Hc=()=>{let t=null,e=1/0,a=1/0;for(let i of qh){let r=i.settings.current,s=null;if(ei.pointer&&!r.disabled&&!i.reduce&&(s=LT(i.wrapper.getBoundingClientRect(),ei.pointer),s.outside>r.padding&&(s=null)),!r.exclusive){(s||i.active)&&i.wake();continue}if(!s)continue;let o=Math.hypot(s.dx,s.dy);(s.outside<e||s.outside===e&&o<a)&&(t=i,e=s.outside,a=o)}let n=ei.owner;ei.owner=t,n&&n!==t&&n.wake(),t&&t.wake()},a3=()=>{let t=a=>{a.pointerType!=="touch"&&(ei.pointer={x:a.clientX,y:a.clientY},Hc())},e=()=>{ei.pointer=null,Hc()};return window.addEventListener("pointermove",t,{passive:!0}),window.addEventListener("scroll",Hc,{passive:!0,capture:!0}),document.documentElement.addEventListener("pointerleave",e),window.addEventListener("blur",e),()=>{window.removeEventListener("pointermove",t),window.removeEventListener("scroll",Hc,{capture:!0}),document.documentElement.removeEventListener("pointerleave",e),window.removeEventListener("blur",e)}},n3=({children:t,padding:e=100,disabled:a=!1,magnetStrength:n=2,maxOffset:i,exclusive:r=!0,axis:s="both",tilt:o=0,scale:l=1,spring:u,onActiveChange:d,wrapperClassName:h="",innerClassName:f="",style:p,...v})=>{let _=(0,ls.useRef)(null),g=(0,ls.useRef)(null),c=(0,ls.useRef)(null),m={padding:Math.max(0,e),disabled:a,strength:Math.max(.1,n),maxOffset:i,exclusive:r,axis:s,tilt:o,scale:l,stiffness:Math.max(1,u?.stiffness??dv.stiffness),damping:Math.max(0,u?.damping??dv.damping),mass:Math.max(.01,u?.mass??dv.mass),onActiveChange:d},x=(0,ls.useRef)(m);return x.current=m,(0,ls.useEffect)(()=>{let y=_.current,C=g.current;if(!y||!C)return;let A=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,E={x:0,y:0,tiltX:0,tiltY:0,scale:1},D={x:0,y:0,tiltX:0,tiltY:0,scale:0},w=!1,S=0,I=0,U=(Y,de)=>{let ie=x.current,Le=!0;return Object.keys(E).forEach(xe=>{let Re=ie.stiffness*(Y[xe]-E[xe])-ie.damping*D[xe];D[xe]+=Re/ie.mass*de,E[xe]+=D[xe]*de;let ve=xe==="scale"?.001:.05;(Math.abs(Y[xe]-E[xe])>ve||Math.abs(D[xe])>ve)&&(Le=!1)}),Le},te=()=>{let Y=x.current,de={x:0,y:0,tiltX:0,tiltY:0,scale:1};if(Y.disabled||A||!ei.pointer)return{target:de,engaged:!1};if(Y.exclusive&&ei.owner!==ge)return{target:de,engaged:!1};let ie=y.getBoundingClientRect(),{dx:Le,dy:xe,outside:Re}=LT(ie,ei.pointer);if(Re>Y.padding)return{target:de,engaged:!1};let ve=Y.padding>0?1-t3(Y.padding*.5,Y.padding,Re):1,me=Y.axis==="y"?0:Le/Y.strength*ve,$=Y.axis==="x"?0:xe/Y.strength*ve;if(Y.maxOffset!==void 0&&Y.maxOffset!==null){let z=Math.hypot(me,$);z>Y.maxOffset&&(me*=Y.maxOffset/z,$*=Y.maxOffset/z)}let T=Math.max(-1,Math.min(1,Le/Math.max(ie.width/2,1))),_e=Math.max(-1,Math.min(1,xe/Math.max(ie.height/2,1)));return de.x=me,de.y=$,de.tiltX=-_e*Y.tilt*ve,de.tiltY=T*Y.tilt*ve,de.scale=1+(Y.scale-1)*ve,{target:de,engaged:!0}},le=()=>{let{x:Y,y:de,tiltX:ie,tiltY:Le,scale:xe}=E,Re=Math.abs(ie)>.01||Math.abs(Le)>.01;C.style.transform=`translate3d(${Y.toFixed(2)}px, ${de.toFixed(2)}px, 0)${Re?` perspective(800px) rotateX(${ie.toFixed(2)}deg) rotateY(${Le.toFixed(2)}deg)`:""}${Math.abs(xe-1)>5e-4?` scale(${xe.toFixed(4)})`:""}`},W=Y=>{S=0;let de=I?Math.min((Y-I)/1e3,1/30):1/60;I=Y;let{target:ie,engaged:Le}=te();Le!==w&&(w=Le,ge.active=Le,Le?y.setAttribute("data-magnet-active",""):y.removeAttribute("data-magnet-active"),x.current.onActiveChange?.(Le));let xe=Math.ceil(de/(1/120)),Re=!0;for(let ve=0;ve<xe;ve++)Re=U(ie,de/xe);Re&&Object.keys(E).forEach(ve=>{E[ve]=ie[ve],D[ve]=0}),le(),Re?I=0:S=requestAnimationFrame(W)};function ne(){S||(S=requestAnimationFrame(W))}let ge={wrapper:y,settings:x,reduce:A,wake:ne,active:!1};return qh.add(ge),zc||(zc=a3()),c.current=()=>{Hc(),ne()},()=>{cancelAnimationFrame(S),c.current=null,qh.delete(ge),ei.owner===ge&&(ei.owner=null),!qh.size&&zc&&(zc(),zc=null)}},[]),(0,ls.useEffect)(()=>{c.current?.()}),(0,fv.jsx)("div",{ref:_,className:h,style:{position:"relative",display:"inline-block",...p},...v,children:(0,fv.jsx)("div",{ref:g,className:f,style:{willChange:"transform"},children:t})})},Xh=n3;var Ts=at(ua(),1);var JT=0,Wv=1,QT=2;var Yv=1,jT=2,Ui=3,fr=0,Ba=1,Oi=2,gr=0,ho=1,Zv=2,Kv=3,Jv=4,$T=5,xs=100,eC=101,tC=102,aC=103,nC=104,iC=200,rC=201,sC=202,oC=203,fp=204,hp=205,lC=206,uC=207,cC=208,dC=209,fC=210,hC=211,pC=212,mC=213,gC=214,kp=0,zp=1,Hp=2,po=3,Vp=4,Gp=5,qp=6,Xp=7,Wp=0,xC=1,vC=2,xr=0,yC=1,_C=2,bC=3,Yp=4,SC=5,MC=6,wC=7;var Qv=300,vo=301,yo=302,Zp=303,Kp=304,bd=306,pp=1e3,gs=1001,mp=1002,dn=1003,TC=1004;var Sd=1005;var ri=1006,Jp=1007;var Ms=1008;var oi=1009,jv=1010,$v=1011,au=1012,Qp=1013,ws=1014,li=1015,nu=1016,jp=1017,$p=1018,iu=1020,ey=35902,ty=35899,ay=1021,ny=1022,qn=1023,Jl=1026,ru=1027,em=1028,tm=1029,iy=1030,am=1031;var nm=1033,Md=33776,wd=33777,Td=33778,Cd=33779,im=35840,rm=35841,sm=35842,om=35843,lm=36196,um=37492,cm=37496,dm=37808,fm=37809,hm=37810,pm=37811,mm=37812,gm=37813,xm=37814,vm=37815,ym=37816,_m=37817,bm=37818,Sm=37819,Mm=37820,wm=37821,Tm=36492,Cm=36494,Lm=36495,Am=36283,Em=36284,Im=36285,Rm=36286;var Jc=2300,gp=2301,dp=2302,Fv=2400,kv=2401,zv=2402;var CC=3200,LC=3201;var Dm=0,AC=1,vr="",$a="srgb",mo="srgb-linear",Qc="linear",Dt="srgb";var fo=7680;var Hv=519,EC=512,IC=513,RC=514,ry=515,DC=516,PC=517,NC=518,UC=519,Vv=35044;var sy="300 es",ii=2e3,jc=2001;var hr=class{addEventListener(e,a){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(a)===-1&&n[e].push(a)}hasEventListener(e,a){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(a)!==-1}removeEventListener(e,a){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(a);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let a=this._listeners;if(a===void 0)return;let n=a[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,s=i.length;r<s;r++)i[r].call(this,e);e.target=null}}},qa=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var hv=Math.PI/180,xp=180/Math.PI;function Ld(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,a=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qa[t&255]+qa[t>>8&255]+qa[t>>16&255]+qa[t>>24&255]+"-"+qa[e&255]+qa[e>>8&255]+"-"+qa[e>>16&15|64]+qa[e>>24&255]+"-"+qa[a&63|128]+qa[a>>8&255]+"-"+qa[a>>16&255]+qa[a>>24&255]+qa[n&255]+qa[n>>8&255]+qa[n>>16&255]+qa[n>>24&255]).toLowerCase()}function mt(t,e,a){return Math.max(e,Math.min(a,t))}function i3(t,e){return(t%e+e)%e}function pv(t,e,a){return(1-a)*t+a*e}function Vc(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function un(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var ct=class t{constructor(e=0,a=0){t.prototype.isVector2=!0,this.x=e,this.y=a}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,a){return this.x=e,this.y=a,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let a=this.x,n=this.y,i=e.elements;return this.x=i[0]*a+i[3]*n+i[6],this.y=i[1]*a+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,a){return this.x=mt(this.x,e.x,a.x),this.y=mt(this.y,e.y,a.y),this}clampScalar(e,a){return this.x=mt(this.x,e,a),this.y=mt(this.y,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;let n=this.dot(e)/a;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let a=this.x-e.x,n=this.y-e.y;return a*a+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this}rotateAround(e,a){let n=Math.cos(a),i=Math.sin(a),r=this.x-e.x,s=this.y-e.y;return this.x=r*n-s*i+e.x,this.y=r*i+s*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pr=class{constructor(e=0,a=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=a,this._z=n,this._w=i}static slerpFlat(e,a,n,i,r,s,o){let l=n[i+0],u=n[i+1],d=n[i+2],h=n[i+3],f=r[s+0],p=r[s+1],v=r[s+2],_=r[s+3];if(o===0){e[a+0]=l,e[a+1]=u,e[a+2]=d,e[a+3]=h;return}if(o===1){e[a+0]=f,e[a+1]=p,e[a+2]=v,e[a+3]=_;return}if(h!==_||l!==f||u!==p||d!==v){let g=1-o,c=l*f+u*p+d*v+h*_,m=c>=0?1:-1,x=1-c*c;if(x>Number.EPSILON){let C=Math.sqrt(x),A=Math.atan2(C,c*m);g=Math.sin(g*A)/C,o=Math.sin(o*A)/C}let y=o*m;if(l=l*g+f*y,u=u*g+p*y,d=d*g+v*y,h=h*g+_*y,g===1-o){let C=1/Math.sqrt(l*l+u*u+d*d+h*h);l*=C,u*=C,d*=C,h*=C}}e[a]=l,e[a+1]=u,e[a+2]=d,e[a+3]=h}static multiplyQuaternionsFlat(e,a,n,i,r,s){let o=n[i],l=n[i+1],u=n[i+2],d=n[i+3],h=r[s],f=r[s+1],p=r[s+2],v=r[s+3];return e[a]=o*v+d*h+l*p-u*f,e[a+1]=l*v+d*f+u*h-o*p,e[a+2]=u*v+d*p+o*f-l*h,e[a+3]=d*v-o*h-l*f-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,a,n,i){return this._x=e,this._y=a,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,a=!0){let n=e._x,i=e._y,r=e._z,s=e._order,o=Math.cos,l=Math.sin,u=o(n/2),d=o(i/2),h=o(r/2),f=l(n/2),p=l(i/2),v=l(r/2);switch(s){case"XYZ":this._x=f*d*h+u*p*v,this._y=u*p*h-f*d*v,this._z=u*d*v+f*p*h,this._w=u*d*h-f*p*v;break;case"YXZ":this._x=f*d*h+u*p*v,this._y=u*p*h-f*d*v,this._z=u*d*v-f*p*h,this._w=u*d*h+f*p*v;break;case"ZXY":this._x=f*d*h-u*p*v,this._y=u*p*h+f*d*v,this._z=u*d*v+f*p*h,this._w=u*d*h-f*p*v;break;case"ZYX":this._x=f*d*h-u*p*v,this._y=u*p*h+f*d*v,this._z=u*d*v-f*p*h,this._w=u*d*h+f*p*v;break;case"YZX":this._x=f*d*h+u*p*v,this._y=u*p*h+f*d*v,this._z=u*d*v-f*p*h,this._w=u*d*h-f*p*v;break;case"XZY":this._x=f*d*h-u*p*v,this._y=u*p*h-f*d*v,this._z=u*d*v+f*p*h,this._w=u*d*h+f*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,a){let n=a/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let a=e.elements,n=a[0],i=a[4],r=a[8],s=a[1],o=a[5],l=a[9],u=a[2],d=a[6],h=a[10],f=n+o+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(d-l)*p,this._y=(r-u)*p,this._z=(s-i)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(d-l)/p,this._x=.25*p,this._y=(i+s)/p,this._z=(r+u)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(r-u)/p,this._x=(i+s)/p,this._y=.25*p,this._z=(l+d)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(s-i)/p,this._x=(r+u)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,a){let n=e.dot(a)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*a.z-e.z*a.y,this._y=e.z*a.x-e.x*a.z,this._z=e.x*a.y-e.y*a.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,a){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,a/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,a){let n=e._x,i=e._y,r=e._z,s=e._w,o=a._x,l=a._y,u=a._z,d=a._w;return this._x=n*d+s*o+i*u-r*l,this._y=i*d+s*l+r*o-n*u,this._z=r*d+s*u+n*l-i*o,this._w=s*d-n*o-i*l-r*u,this._onChangeCallback(),this}slerp(e,a){if(a===0)return this;if(a===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,s=this._w,o=s*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=s,this._x=n,this._y=i,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-a;return this._w=p*s+a*this._w,this._x=p*n+a*this._x,this._y=p*i+a*this._y,this._z=p*r+a*this._z,this.normalize(),this}let u=Math.sqrt(l),d=Math.atan2(u,o),h=Math.sin((1-a)*d)/u,f=Math.sin(a*d)/u;return this._w=s*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,a,n){return this.copy(e).slerp(a,n)}random(){let e=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(a),r*Math.cos(a))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,a=0){return this._x=e[a],this._y=e[a+1],this._z=e[a+2],this._w=e[a+3],this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._w,e}fromBufferAttribute(e,a){return this._x=e.getX(a),this._y=e.getY(a),this._z=e.getZ(a),this._w=e.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ee=class t{constructor(e=0,a=0,n=0){t.prototype.isVector3=!0,this.x=e,this.y=a,this.z=n}set(e,a,n){return n===void 0&&(n=this.z),this.x=e,this.y=a,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,a){return this.x=e.x*a.x,this.y=e.y*a.y,this.z=e.z*a.z,this}applyEuler(e){return this.applyQuaternion(AT.setFromEuler(e))}applyAxisAngle(e,a){return this.applyQuaternion(AT.setFromAxisAngle(e,a))}applyMatrix3(e){let a=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*a+r[3]*n+r[6]*i,this.y=r[1]*a+r[4]*n+r[7]*i,this.z=r[2]*a+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let a=this.x,n=this.y,i=this.z,r=e.elements,s=1/(r[3]*a+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*a+r[4]*n+r[8]*i+r[12])*s,this.y=(r[1]*a+r[5]*n+r[9]*i+r[13])*s,this.z=(r[2]*a+r[6]*n+r[10]*i+r[14])*s,this}applyQuaternion(e){let a=this.x,n=this.y,i=this.z,r=e.x,s=e.y,o=e.z,l=e.w,u=2*(s*i-o*n),d=2*(o*a-r*i),h=2*(r*n-s*a);return this.x=a+l*u+s*h-o*d,this.y=n+l*d+o*u-r*h,this.z=i+l*h+r*d-s*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let a=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*a+r[4]*n+r[8]*i,this.y=r[1]*a+r[5]*n+r[9]*i,this.z=r[2]*a+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,a){return this.x=mt(this.x,e.x,a.x),this.y=mt(this.y,e.y,a.y),this.z=mt(this.z,e.z,a.z),this}clampScalar(e,a){return this.x=mt(this.x,e,a),this.y=mt(this.y,e,a),this.z=mt(this.z,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this.z=e.z+(a.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,a){let n=e.x,i=e.y,r=e.z,s=a.x,o=a.y,l=a.z;return this.x=i*l-r*o,this.y=r*s-n*l,this.z=n*o-i*s,this}projectOnVector(e){let a=e.lengthSq();if(a===0)return this.set(0,0,0);let n=e.dot(this)/a;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mv.copy(this).projectOnVector(e),this.sub(mv)}reflect(e){return this.sub(mv.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;let n=this.dot(e)/a;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let a=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return a*a+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,a,n){let i=Math.sin(a)*e;return this.x=i*Math.sin(n),this.y=Math.cos(a)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,a,n){return this.x=e*Math.sin(a),this.y=n,this.z=e*Math.cos(a),this}setFromMatrixPosition(e){let a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(e){let a=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=a,this.y=n,this.z=i,this}setFromMatrixColumn(e,a){return this.fromArray(e.elements,a*4)}setFromMatrix3Column(e,a){return this.fromArray(e.elements,a*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,a=Math.random()*2-1,n=Math.sqrt(1-a*a);return this.x=n*Math.cos(e),this.y=a,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mv=new ee,AT=new pr,rt=class t{constructor(e,a,n,i,r,s,o,l,u){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,a,n,i,r,s,o,l,u)}set(e,a,n,i,r,s,o,l,u){let d=this.elements;return d[0]=e,d[1]=i,d[2]=o,d[3]=a,d[4]=r,d[5]=l,d[6]=n,d[7]=s,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let a=this.elements,n=e.elements;return a[0]=n[0],a[1]=n[1],a[2]=n[2],a[3]=n[3],a[4]=n[4],a[5]=n[5],a[6]=n[6],a[7]=n[7],a[8]=n[8],this}extractBasis(e,a,n){return e.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let a=e.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){let n=e.elements,i=a.elements,r=this.elements,s=n[0],o=n[3],l=n[6],u=n[1],d=n[4],h=n[7],f=n[2],p=n[5],v=n[8],_=i[0],g=i[3],c=i[6],m=i[1],x=i[4],y=i[7],C=i[2],A=i[5],E=i[8];return r[0]=s*_+o*m+l*C,r[3]=s*g+o*x+l*A,r[6]=s*c+o*y+l*E,r[1]=u*_+d*m+h*C,r[4]=u*g+d*x+h*A,r[7]=u*c+d*y+h*E,r[2]=f*_+p*m+v*C,r[5]=f*g+p*x+v*A,r[8]=f*c+p*y+v*E,this}multiplyScalar(e){let a=this.elements;return a[0]*=e,a[3]*=e,a[6]*=e,a[1]*=e,a[4]*=e,a[7]*=e,a[2]*=e,a[5]*=e,a[8]*=e,this}determinant(){let e=this.elements,a=e[0],n=e[1],i=e[2],r=e[3],s=e[4],o=e[5],l=e[6],u=e[7],d=e[8];return a*s*d-a*o*u-n*r*d+n*o*l+i*r*u-i*s*l}invert(){let e=this.elements,a=e[0],n=e[1],i=e[2],r=e[3],s=e[4],o=e[5],l=e[6],u=e[7],d=e[8],h=d*s-o*u,f=o*l-d*r,p=u*r-s*l,v=a*h+n*f+i*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/v;return e[0]=h*_,e[1]=(i*u-d*n)*_,e[2]=(o*n-i*s)*_,e[3]=f*_,e[4]=(d*a-i*l)*_,e[5]=(i*r-o*a)*_,e[6]=p*_,e[7]=(n*l-u*a)*_,e[8]=(s*a-n*r)*_,this}transpose(){let e,a=this.elements;return e=a[1],a[1]=a[3],a[3]=e,e=a[2],a[2]=a[6],a[6]=e,e=a[5],a[5]=a[7],a[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let a=this.elements;return e[0]=a[0],e[1]=a[3],e[2]=a[6],e[3]=a[1],e[4]=a[4],e[5]=a[7],e[6]=a[2],e[7]=a[5],e[8]=a[8],this}setUvTransform(e,a,n,i,r,s,o){let l=Math.cos(r),u=Math.sin(r);return this.set(n*l,n*u,-n*(l*s+u*o)+s+e,-i*u,i*l,-i*(-u*s+l*o)+o+a,0,0,1),this}scale(e,a){return this.premultiply(gv.makeScale(e,a)),this}rotate(e){return this.premultiply(gv.makeRotation(-e)),this}translate(e,a){return this.premultiply(gv.makeTranslation(e,a)),this}makeTranslation(e,a){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,a,0,0,1),this}makeRotation(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,-n,0,n,a,0,0,0,1),this}makeScale(e,a){return this.set(e,0,0,0,a,0,0,0,1),this}equals(e){let a=this.elements,n=e.elements;for(let i=0;i<9;i++)if(a[i]!==n[i])return!1;return!0}fromArray(e,a=0){for(let n=0;n<9;n++)this.elements[n]=e[n+a];return this}toArray(e=[],a=0){let n=this.elements;return e[a]=n[0],e[a+1]=n[1],e[a+2]=n[2],e[a+3]=n[3],e[a+4]=n[4],e[a+5]=n[5],e[a+6]=n[6],e[a+7]=n[7],e[a+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gv=new rt;function oy(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function $c(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function OC(){let t=$c("canvas");return t.style.display="block",t}var ET={};function Ql(t){t in ET||(ET[t]=!0,console.warn(t))}function BC(t,e,a){return new Promise(function(n,i){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:i();break;case t.TIMEOUT_EXPIRED:setTimeout(r,a);break;default:n()}}setTimeout(r,a)})}var IT=new rt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),RT=new rt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function r3(){let t={enabled:!0,workingColorSpace:mo,spaces:{},convert:function(i,r,s){return this.enabled===!1||r===s||!r||!s||(this.spaces[r].transfer===Dt&&(i.r=dr(i.r),i.g=dr(i.g),i.b=dr(i.b)),this.spaces[r].primaries!==this.spaces[s].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Dt&&(i.r=Kl(i.r),i.g=Kl(i.g),i.b=Kl(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===vr?Qc:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,s){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,r){return Ql("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(i,r)},toWorkingColorSpace:function(i,r){return Ql("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(i,r)}},e=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],n=[.3127,.329];return t.define({[mo]:{primaries:e,whitePoint:n,transfer:Qc,toXYZ:IT,fromXYZ:RT,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:$a},outputColorSpaceConfig:{drawingBufferColorSpace:$a}},[$a]:{primaries:e,whitePoint:n,transfer:Dt,toXYZ:IT,fromXYZ:RT,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:$a}}}),t}var yt=r3();function dr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Kl(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Ol,vp=class{static getDataURL(e,a="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ol===void 0&&(Ol=$c("canvas")),Ol.width=e.width,Ol.height=e.height;let i=Ol.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ol}return n.toDataURL(a)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let a=$c("canvas");a.width=e.width,a.height=e.height;let n=a.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let s=0;s<r.length;s++)r[s]=dr(r[s]/255)*255;return n.putImageData(i,0,0),a}else if(e.data){let a=e.data.slice(0);for(let n=0;n<a.length;n++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[n]=Math.floor(dr(a[n]/255)*255):a[n]=dr(a[n]);return{data:a,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},s3=0,jl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:s3++}),this.uuid=Ld(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let a=this.data;return typeof HTMLVideoElement<"u"&&a instanceof HTMLVideoElement?e.set(a.videoWidth,a.videoHeight,0):a instanceof VideoFrame?e.set(a.displayHeight,a.displayWidth,0):a!==null?e.set(a.width,a.height,a.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let a=e===void 0||typeof e=="string";if(!a&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let s=0,o=i.length;s<o;s++)i[s].isDataTexture?r.push(xv(i[s].image)):r.push(xv(i[s]))}else r=xv(i);n.url=r}return a||(e.images[this.uuid]=n),n}};function xv(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?vp.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var o3=0,vv=new ee,fn=class t extends hr{constructor(e=t.DEFAULT_IMAGE,a=t.DEFAULT_MAPPING,n=gs,i=gs,r=ri,s=Ms,o=qn,l=oi,u=t.DEFAULT_ANISOTROPY,d=vr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:o3++}),this.uuid=Ld(),this.name="",this.source=new jl(e),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=s,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new rt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(vv).x}get height(){return this.source.getSize(vv).y}get depth(){return this.source.getSize(vv).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let a in e){let n=e[a];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${a}' has value of undefined.`);continue}let i=this[a];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${a}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[a]=n}}toJSON(e){let a=e===void 0||typeof e=="string";if(!a&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),a||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pp:e.x=e.x-Math.floor(e.x);break;case gs:e.x=e.x<0?0:1;break;case mp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pp:e.y=e.y-Math.floor(e.y);break;case gs:e.y=e.y<0?0:1;break;case mp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Qv;fn.DEFAULT_ANISOTROPY=1;var Rt=class t{constructor(e=0,a=0,n=0,i=1){t.prototype.isVector4=!0,this.x=e,this.y=a,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,a,n,i){return this.x=e,this.y=a,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this.w=e.w+a.w,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this.w+=e.w*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this.w=e.w-a.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let a=this.x,n=this.y,i=this.z,r=this.w,s=e.elements;return this.x=s[0]*a+s[4]*n+s[8]*i+s[12]*r,this.y=s[1]*a+s[5]*n+s[9]*i+s[13]*r,this.z=s[2]*a+s[6]*n+s[10]*i+s[14]*r,this.w=s[3]*a+s[7]*n+s[11]*i+s[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let a=Math.sqrt(1-e.w*e.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/a,this.y=e.y/a,this.z=e.z/a),this}setAxisAngleFromRotationMatrix(e){let a,n,i,r,l=e.elements,u=l[0],d=l[4],h=l[8],f=l[1],p=l[5],v=l[9],_=l[2],g=l[6],c=l[10];if(Math.abs(d-f)<.01&&Math.abs(h-_)<.01&&Math.abs(v-g)<.01){if(Math.abs(d+f)<.1&&Math.abs(h+_)<.1&&Math.abs(v+g)<.1&&Math.abs(u+p+c-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;let x=(u+1)/2,y=(p+1)/2,C=(c+1)/2,A=(d+f)/4,E=(h+_)/4,D=(v+g)/4;return x>y&&x>C?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=A/n,r=E/n):y>C?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=A/i,r=D/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=E/r,i=D/r),this.set(n,i,r,a),this}let m=Math.sqrt((g-v)*(g-v)+(h-_)*(h-_)+(f-d)*(f-d));return Math.abs(m)<.001&&(m=1),this.x=(g-v)/m,this.y=(h-_)/m,this.z=(f-d)/m,this.w=Math.acos((u+p+c-1)/2),this}setFromMatrixPosition(e){let a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,a){return this.x=mt(this.x,e.x,a.x),this.y=mt(this.y,e.y,a.y),this.z=mt(this.z,e.z,a.z),this.w=mt(this.w,e.w,a.w),this}clampScalar(e,a){return this.x=mt(this.x,e,a),this.y=mt(this.y,e,a),this.z=mt(this.z,e,a),this.w=mt(this.w,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this.w+=(e.w-this.w)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this.z=e.z+(a.z-e.z)*n,this.w=e.w+(a.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this.w=e[a+3],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e[a+3]=this.w,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this.w=e.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yp=class extends hr{constructor(e=1,a=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=a,this.depth=n.depth,this.scissor=new Rt(0,0,e,a),this.scissorTest=!1,this.viewport=new Rt(0,0,e,a);let i={width:e,height:a,depth:n.depth},r=new fn(i);this.textures=[];let s=n.count;for(let o=0;o<s;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let a={minFilter:ri,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(a.mapping=e.mapping),e.wrapS!==void 0&&(a.wrapS=e.wrapS),e.wrapT!==void 0&&(a.wrapT=e.wrapT),e.wrapR!==void 0&&(a.wrapR=e.wrapR),e.magFilter!==void 0&&(a.magFilter=e.magFilter),e.minFilter!==void 0&&(a.minFilter=e.minFilter),e.format!==void 0&&(a.format=e.format),e.type!==void 0&&(a.type=e.type),e.anisotropy!==void 0&&(a.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(a.colorSpace=e.colorSpace),e.flipY!==void 0&&(a.flipY=e.flipY),e.generateMipmaps!==void 0&&(a.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(a.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(a)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,a,n=1){if(this.width!==e||this.height!==a||this.depth!==n){this.width=e,this.height=a,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=a,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,a),this.scissor.set(0,0,e,a)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let a=0,n=e.textures.length;a<n;a++){this.textures[a]=e.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;let i=Object.assign({},e.textures[a].image);this.textures[a].source=new jl(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Di=class extends yp{constructor(e=1,a=1,n={}){super(e,a,n),this.isWebGLRenderTarget=!0}},ed=class extends fn{constructor(e=null,a=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:a,height:n,depth:i},this.magFilter=dn,this.minFilter=dn,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _p=class extends fn{constructor(e=null,a=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:a,height:n,depth:i},this.magFilter=dn,this.minFilter=dn,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Pi=class{constructor(e=new ee(1/0,1/0,1/0),a=new ee(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=a}set(e,a){return this.min.copy(e),this.max.copy(a),this}setFromArray(e){this.makeEmpty();for(let a=0,n=e.length;a<n;a+=3)this.expandByPoint(ti.fromArray(e,a));return this}setFromBufferAttribute(e){this.makeEmpty();for(let a=0,n=e.count;a<n;a++)this.expandByPoint(ti.fromBufferAttribute(e,a));return this}setFromPoints(e){this.makeEmpty();for(let a=0,n=e.length;a<n;a++)this.expandByPoint(e[a]);return this}setFromCenterAndSize(e,a){let n=ti.copy(a).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,a=!1){return this.makeEmpty(),this.expandByObject(e,a)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,a=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(a===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=r.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,ti):ti.fromBufferAttribute(r,s),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wh.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wh.copy(n.boundingBox)),Wh.applyMatrix4(e.matrixWorld),this.union(Wh)}let i=e.children;for(let r=0,s=i.length;r<s;r++)this.expandByObject(i[r],a);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,a){return a.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let a,n;return e.normal.x>0?(a=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(a=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(a+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(a+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(a+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(a+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),a<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gc),Yh.subVectors(this.max,Gc),Bl.subVectors(e.a,Gc),Fl.subVectors(e.b,Gc),kl.subVectors(e.c,Gc),us.subVectors(Fl,Bl),cs.subVectors(kl,Fl),oo.subVectors(Bl,kl);let a=[0,-us.z,us.y,0,-cs.z,cs.y,0,-oo.z,oo.y,us.z,0,-us.x,cs.z,0,-cs.x,oo.z,0,-oo.x,-us.y,us.x,0,-cs.y,cs.x,0,-oo.y,oo.x,0];return!yv(a,Bl,Fl,kl,Yh)||(a=[1,0,0,0,1,0,0,0,1],!yv(a,Bl,Fl,kl,Yh))?!1:(Zh.crossVectors(us,cs),a=[Zh.x,Zh.y,Zh.z],yv(a,Bl,Fl,kl,Yh))}clampPoint(e,a){return a.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},rr=[new ee,new ee,new ee,new ee,new ee,new ee,new ee,new ee],ti=new ee,Wh=new Pi,Bl=new ee,Fl=new ee,kl=new ee,us=new ee,cs=new ee,oo=new ee,Gc=new ee,Yh=new ee,Zh=new ee,lo=new ee;function yv(t,e,a,n,i){for(let r=0,s=t.length-3;r<=s;r+=3){lo.fromArray(t,r);let o=i.x*Math.abs(lo.x)+i.y*Math.abs(lo.y)+i.z*Math.abs(lo.z),l=e.dot(lo),u=a.dot(lo),d=n.dot(lo);if(Math.max(-Math.max(l,u,d),Math.min(l,u,d))>o)return!1}return!0}var l3=new Pi,qc=new ee,_v=new ee,vs=class{constructor(e=new ee,a=-1){this.isSphere=!0,this.center=e,this.radius=a}set(e,a){return this.center.copy(e),this.radius=a,this}setFromPoints(e,a){let n=this.center;a!==void 0?n.copy(a):l3.setFromPoints(e).getCenter(n);let i=0;for(let r=0,s=e.length;r<s;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let a=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=a*a}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,a){let n=this.center.distanceToSquared(e);return a.copy(e),n>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qc.subVectors(e,this.center);let a=qc.lengthSq();if(a>this.radius*this.radius){let n=Math.sqrt(a),i=(n-this.radius)*.5;this.center.addScaledVector(qc,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_v.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qc.copy(e.center).add(_v)),this.expandByPoint(qc.copy(e.center).sub(_v))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sr=new ee,bv=new ee,Kh=new ee,ds=new ee,Sv=new ee,Jh=new ee,Mv=new ee,bp=class{constructor(e=new ee,a=new ee(0,0,-1)){this.origin=e,this.direction=a}set(e,a){return this.origin.copy(e),this.direction.copy(a),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,a){return a.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,sr)),this}closestPointToPoint(e,a){a.subVectors(e,this.origin);let n=a.dot(this.direction);return n<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let a=sr.subVectors(e,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(e):(sr.copy(this.origin).addScaledVector(this.direction,a),sr.distanceToSquared(e))}distanceSqToSegment(e,a,n,i){bv.copy(e).add(a).multiplyScalar(.5),Kh.copy(a).sub(e).normalize(),ds.copy(this.origin).sub(bv);let r=e.distanceTo(a)*.5,s=-this.direction.dot(Kh),o=ds.dot(this.direction),l=-ds.dot(Kh),u=ds.lengthSq(),d=Math.abs(1-s*s),h,f,p,v;if(d>0)if(h=s*l-o,f=s*o-l,v=r*d,h>=0)if(f>=-v)if(f<=v){let _=1/d;h*=_,f*=_,p=h*(h+s*f+2*o)+f*(s*h+f+2*l)+u}else f=r,h=Math.max(0,-(s*f+o)),p=-h*h+f*(f+2*l)+u;else f=-r,h=Math.max(0,-(s*f+o)),p=-h*h+f*(f+2*l)+u;else f<=-v?(h=Math.max(0,-(-s*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+u):f<=v?(h=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+u):(h=Math.max(0,-(s*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+u);else f=s>0?-r:r,h=Math.max(0,-(s*f+o)),p=-h*h+f*(f+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(bv).addScaledVector(Kh,f),p}intersectSphere(e,a){sr.subVectors(e.center,this.origin);let n=sr.dot(this.direction),i=sr.dot(sr)-n*n,r=e.radius*e.radius;if(i>r)return null;let s=Math.sqrt(r-i),o=n-s,l=n+s;return l<0?null:o<0?this.at(l,a):this.at(o,a)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let a=e.normal.dot(this.direction);if(a===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/a;return n>=0?n:null}intersectPlane(e,a){let n=this.distanceToPlane(e);return n===null?null:this.at(n,a)}intersectsPlane(e){let a=e.distanceToPoint(this.origin);return a===0||e.normal.dot(this.direction)*a<0}intersectBox(e,a){let n,i,r,s,o,l,u=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,f=this.origin;return u>=0?(n=(e.min.x-f.x)*u,i=(e.max.x-f.x)*u):(n=(e.max.x-f.x)*u,i=(e.min.x-f.x)*u),d>=0?(r=(e.min.y-f.y)*d,s=(e.max.y-f.y)*d):(r=(e.max.y-f.y)*d,s=(e.min.y-f.y)*d),n>s||r>i||((r>n||isNaN(n))&&(n=r),(s<i||isNaN(i))&&(i=s),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,a)}intersectsBox(e){return this.intersectBox(e,sr)!==null}intersectTriangle(e,a,n,i,r){Sv.subVectors(a,e),Jh.subVectors(n,e),Mv.crossVectors(Sv,Jh);let s=this.direction.dot(Mv),o;if(s>0){if(i)return null;o=1}else if(s<0)o=-1,s=-s;else return null;ds.subVectors(this.origin,e);let l=o*this.direction.dot(Jh.crossVectors(ds,Jh));if(l<0)return null;let u=o*this.direction.dot(Sv.cross(ds));if(u<0||l+u>s)return null;let d=-o*ds.dot(Mv);return d<0?null:this.at(d/s,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kt=class t{constructor(e,a,n,i,r,s,o,l,u,d,h,f,p,v,_,g){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,a,n,i,r,s,o,l,u,d,h,f,p,v,_,g)}set(e,a,n,i,r,s,o,l,u,d,h,f,p,v,_,g){let c=this.elements;return c[0]=e,c[4]=a,c[8]=n,c[12]=i,c[1]=r,c[5]=s,c[9]=o,c[13]=l,c[2]=u,c[6]=d,c[10]=h,c[14]=f,c[3]=p,c[7]=v,c[11]=_,c[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let a=this.elements,n=e.elements;return a[0]=n[0],a[1]=n[1],a[2]=n[2],a[3]=n[3],a[4]=n[4],a[5]=n[5],a[6]=n[6],a[7]=n[7],a[8]=n[8],a[9]=n[9],a[10]=n[10],a[11]=n[11],a[12]=n[12],a[13]=n[13],a[14]=n[14],a[15]=n[15],this}copyPosition(e){let a=this.elements,n=e.elements;return a[12]=n[12],a[13]=n[13],a[14]=n[14],this}setFromMatrix3(e){let a=e.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(e,a,n){return e.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,a,n){return this.set(e.x,a.x,n.x,0,e.y,a.y,n.y,0,e.z,a.z,n.z,0,0,0,0,1),this}extractRotation(e){let a=this.elements,n=e.elements,i=1/zl.setFromMatrixColumn(e,0).length(),r=1/zl.setFromMatrixColumn(e,1).length(),s=1/zl.setFromMatrixColumn(e,2).length();return a[0]=n[0]*i,a[1]=n[1]*i,a[2]=n[2]*i,a[3]=0,a[4]=n[4]*r,a[5]=n[5]*r,a[6]=n[6]*r,a[7]=0,a[8]=n[8]*s,a[9]=n[9]*s,a[10]=n[10]*s,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(e){let a=this.elements,n=e.x,i=e.y,r=e.z,s=Math.cos(n),o=Math.sin(n),l=Math.cos(i),u=Math.sin(i),d=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=s*d,p=s*h,v=o*d,_=o*h;a[0]=l*d,a[4]=-l*h,a[8]=u,a[1]=p+v*u,a[5]=f-_*u,a[9]=-o*l,a[2]=_-f*u,a[6]=v+p*u,a[10]=s*l}else if(e.order==="YXZ"){let f=l*d,p=l*h,v=u*d,_=u*h;a[0]=f+_*o,a[4]=v*o-p,a[8]=s*u,a[1]=s*h,a[5]=s*d,a[9]=-o,a[2]=p*o-v,a[6]=_+f*o,a[10]=s*l}else if(e.order==="ZXY"){let f=l*d,p=l*h,v=u*d,_=u*h;a[0]=f-_*o,a[4]=-s*h,a[8]=v+p*o,a[1]=p+v*o,a[5]=s*d,a[9]=_-f*o,a[2]=-s*u,a[6]=o,a[10]=s*l}else if(e.order==="ZYX"){let f=s*d,p=s*h,v=o*d,_=o*h;a[0]=l*d,a[4]=v*u-p,a[8]=f*u+_,a[1]=l*h,a[5]=_*u+f,a[9]=p*u-v,a[2]=-u,a[6]=o*l,a[10]=s*l}else if(e.order==="YZX"){let f=s*l,p=s*u,v=o*l,_=o*u;a[0]=l*d,a[4]=_-f*h,a[8]=v*h+p,a[1]=h,a[5]=s*d,a[9]=-o*d,a[2]=-u*d,a[6]=p*h+v,a[10]=f-_*h}else if(e.order==="XZY"){let f=s*l,p=s*u,v=o*l,_=o*u;a[0]=l*d,a[4]=-h,a[8]=u*d,a[1]=f*h+_,a[5]=s*d,a[9]=p*h-v,a[2]=v*h-p,a[6]=o*d,a[10]=_*h+f}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(e){return this.compose(u3,e,c3)}lookAt(e,a,n){let i=this.elements;return An.subVectors(e,a),An.lengthSq()===0&&(An.z=1),An.normalize(),fs.crossVectors(n,An),fs.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),fs.crossVectors(n,An)),fs.normalize(),Qh.crossVectors(An,fs),i[0]=fs.x,i[4]=Qh.x,i[8]=An.x,i[1]=fs.y,i[5]=Qh.y,i[9]=An.y,i[2]=fs.z,i[6]=Qh.z,i[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){let n=e.elements,i=a.elements,r=this.elements,s=n[0],o=n[4],l=n[8],u=n[12],d=n[1],h=n[5],f=n[9],p=n[13],v=n[2],_=n[6],g=n[10],c=n[14],m=n[3],x=n[7],y=n[11],C=n[15],A=i[0],E=i[4],D=i[8],w=i[12],S=i[1],I=i[5],U=i[9],te=i[13],le=i[2],W=i[6],ne=i[10],ge=i[14],Y=i[3],de=i[7],ie=i[11],Le=i[15];return r[0]=s*A+o*S+l*le+u*Y,r[4]=s*E+o*I+l*W+u*de,r[8]=s*D+o*U+l*ne+u*ie,r[12]=s*w+o*te+l*ge+u*Le,r[1]=d*A+h*S+f*le+p*Y,r[5]=d*E+h*I+f*W+p*de,r[9]=d*D+h*U+f*ne+p*ie,r[13]=d*w+h*te+f*ge+p*Le,r[2]=v*A+_*S+g*le+c*Y,r[6]=v*E+_*I+g*W+c*de,r[10]=v*D+_*U+g*ne+c*ie,r[14]=v*w+_*te+g*ge+c*Le,r[3]=m*A+x*S+y*le+C*Y,r[7]=m*E+x*I+y*W+C*de,r[11]=m*D+x*U+y*ne+C*ie,r[15]=m*w+x*te+y*ge+C*Le,this}multiplyScalar(e){let a=this.elements;return a[0]*=e,a[4]*=e,a[8]*=e,a[12]*=e,a[1]*=e,a[5]*=e,a[9]*=e,a[13]*=e,a[2]*=e,a[6]*=e,a[10]*=e,a[14]*=e,a[3]*=e,a[7]*=e,a[11]*=e,a[15]*=e,this}determinant(){let e=this.elements,a=e[0],n=e[4],i=e[8],r=e[12],s=e[1],o=e[5],l=e[9],u=e[13],d=e[2],h=e[6],f=e[10],p=e[14],v=e[3],_=e[7],g=e[11],c=e[15];return v*(+r*l*h-i*u*h-r*o*f+n*u*f+i*o*p-n*l*p)+_*(+a*l*p-a*u*f+r*s*f-i*s*p+i*u*d-r*l*d)+g*(+a*u*h-a*o*p-r*s*h+n*s*p+r*o*d-n*u*d)+c*(-i*o*d-a*l*h+a*o*f+i*s*h-n*s*f+n*l*d)}transpose(){let e=this.elements,a;return a=e[1],e[1]=e[4],e[4]=a,a=e[2],e[2]=e[8],e[8]=a,a=e[6],e[6]=e[9],e[9]=a,a=e[3],e[3]=e[12],e[12]=a,a=e[7],e[7]=e[13],e[13]=a,a=e[11],e[11]=e[14],e[14]=a,this}setPosition(e,a,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=a,i[14]=n),this}invert(){let e=this.elements,a=e[0],n=e[1],i=e[2],r=e[3],s=e[4],o=e[5],l=e[6],u=e[7],d=e[8],h=e[9],f=e[10],p=e[11],v=e[12],_=e[13],g=e[14],c=e[15],m=h*g*u-_*f*u+_*l*p-o*g*p-h*l*c+o*f*c,x=v*f*u-d*g*u-v*l*p+s*g*p+d*l*c-s*f*c,y=d*_*u-v*h*u+v*o*p-s*_*p-d*o*c+s*h*c,C=v*h*l-d*_*l-v*o*f+s*_*f+d*o*g-s*h*g,A=a*m+n*x+i*y+r*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/A;return e[0]=m*E,e[1]=(_*f*r-h*g*r-_*i*p+n*g*p+h*i*c-n*f*c)*E,e[2]=(o*g*r-_*l*r+_*i*u-n*g*u-o*i*c+n*l*c)*E,e[3]=(h*l*r-o*f*r-h*i*u+n*f*u+o*i*p-n*l*p)*E,e[4]=x*E,e[5]=(d*g*r-v*f*r+v*i*p-a*g*p-d*i*c+a*f*c)*E,e[6]=(v*l*r-s*g*r-v*i*u+a*g*u+s*i*c-a*l*c)*E,e[7]=(s*f*r-d*l*r+d*i*u-a*f*u-s*i*p+a*l*p)*E,e[8]=y*E,e[9]=(v*h*r-d*_*r-v*n*p+a*_*p+d*n*c-a*h*c)*E,e[10]=(s*_*r-v*o*r+v*n*u-a*_*u-s*n*c+a*o*c)*E,e[11]=(d*o*r-s*h*r-d*n*u+a*h*u+s*n*p-a*o*p)*E,e[12]=C*E,e[13]=(d*_*i-v*h*i+v*n*f-a*_*f-d*n*g+a*h*g)*E,e[14]=(v*o*i-s*_*i-v*n*l+a*_*l+s*n*g-a*o*g)*E,e[15]=(s*h*i-d*o*i+d*n*l-a*h*l-s*n*f+a*o*f)*E,this}scale(e){let a=this.elements,n=e.x,i=e.y,r=e.z;return a[0]*=n,a[4]*=i,a[8]*=r,a[1]*=n,a[5]*=i,a[9]*=r,a[2]*=n,a[6]*=i,a[10]*=r,a[3]*=n,a[7]*=i,a[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,a=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(a,n,i))}makeTranslation(e,a,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,a,0,0,1,n,0,0,0,1),this}makeRotationX(e){let a=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,a,-n,0,0,n,a,0,0,0,0,1),this}makeRotationY(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,0,n,0,0,1,0,0,-n,0,a,0,0,0,0,1),this}makeRotationZ(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,-n,0,0,n,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,a){let n=Math.cos(a),i=Math.sin(a),r=1-n,s=e.x,o=e.y,l=e.z,u=r*s,d=r*o;return this.set(u*s+n,u*o-i*l,u*l+i*o,0,u*o+i*l,d*o+n,d*l-i*s,0,u*l-i*o,d*l+i*s,r*l*l+n,0,0,0,0,1),this}makeScale(e,a,n){return this.set(e,0,0,0,0,a,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,a,n,i,r,s){return this.set(1,n,r,0,e,1,s,0,a,i,1,0,0,0,0,1),this}compose(e,a,n){let i=this.elements,r=a._x,s=a._y,o=a._z,l=a._w,u=r+r,d=s+s,h=o+o,f=r*u,p=r*d,v=r*h,_=s*d,g=s*h,c=o*h,m=l*u,x=l*d,y=l*h,C=n.x,A=n.y,E=n.z;return i[0]=(1-(_+c))*C,i[1]=(p+y)*C,i[2]=(v-x)*C,i[3]=0,i[4]=(p-y)*A,i[5]=(1-(f+c))*A,i[6]=(g+m)*A,i[7]=0,i[8]=(v+x)*E,i[9]=(g-m)*E,i[10]=(1-(f+_))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,a,n){let i=this.elements,r=zl.set(i[0],i[1],i[2]).length(),s=zl.set(i[4],i[5],i[6]).length(),o=zl.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],ai.copy(this);let u=1/r,d=1/s,h=1/o;return ai.elements[0]*=u,ai.elements[1]*=u,ai.elements[2]*=u,ai.elements[4]*=d,ai.elements[5]*=d,ai.elements[6]*=d,ai.elements[8]*=h,ai.elements[9]*=h,ai.elements[10]*=h,a.setFromRotationMatrix(ai),n.x=r,n.y=s,n.z=o,this}makePerspective(e,a,n,i,r,s,o=ii,l=!1){let u=this.elements,d=2*r/(a-e),h=2*r/(n-i),f=(a+e)/(a-e),p=(n+i)/(n-i),v,_;if(l)v=r/(s-r),_=s*r/(s-r);else if(o===ii)v=-(s+r)/(s-r),_=-2*s*r/(s-r);else if(o===jc)v=-s/(s-r),_=-s*r/(s-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=d,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=h,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=v,u[14]=_,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,a,n,i,r,s,o=ii,l=!1){let u=this.elements,d=2/(a-e),h=2/(n-i),f=-(a+e)/(a-e),p=-(n+i)/(n-i),v,_;if(l)v=1/(s-r),_=s/(s-r);else if(o===ii)v=-2/(s-r),_=-(s+r)/(s-r);else if(o===jc)v=-1/(s-r),_=-r/(s-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=d,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=h,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=v,u[14]=_,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let a=this.elements,n=e.elements;for(let i=0;i<16;i++)if(a[i]!==n[i])return!1;return!0}fromArray(e,a=0){for(let n=0;n<16;n++)this.elements[n]=e[n+a];return this}toArray(e=[],a=0){let n=this.elements;return e[a]=n[0],e[a+1]=n[1],e[a+2]=n[2],e[a+3]=n[3],e[a+4]=n[4],e[a+5]=n[5],e[a+6]=n[6],e[a+7]=n[7],e[a+8]=n[8],e[a+9]=n[9],e[a+10]=n[10],e[a+11]=n[11],e[a+12]=n[12],e[a+13]=n[13],e[a+14]=n[14],e[a+15]=n[15],e}},zl=new ee,ai=new Kt,u3=new ee(0,0,0),c3=new ee(1,1,1),fs=new ee,Qh=new ee,An=new ee,DT=new Kt,PT=new pr,Vn=class t{constructor(e=0,a=0,n=0,i=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=a,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,a,n,i=this._order){return this._x=e,this._y=a,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,a=this._order,n=!0){let i=e.elements,r=i[0],s=i[4],o=i[8],l=i[1],u=i[5],d=i[9],h=i[2],f=i[6],p=i[10];switch(a){case"XYZ":this._y=Math.asin(mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-s,r)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(mt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-s,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-mt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-s,u));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-mt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,a,n){return DT.makeRotationFromQuaternion(e),this.setFromRotationMatrix(DT,a,n)}setFromVector3(e,a=this._order){return this.set(e.x,e.y,e.z,a)}reorder(e){return PT.setFromEuler(this),this.setFromQuaternion(PT,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vn.DEFAULT_ORDER="XYZ";var td=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},d3=0,NT=new ee,Hl=new pr,or=new Kt,jh=new ee,Xc=new ee,f3=new ee,h3=new pr,UT=new ee(1,0,0),OT=new ee(0,1,0),BT=new ee(0,0,1),FT={type:"added"},p3={type:"removed"},Vl={type:"childadded",child:null},wv={type:"childremoved",child:null},Oa=class t extends hr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:d3++}),this.uuid=Ld(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new ee,a=new Vn,n=new pr,i=new ee(1,1,1);function r(){n.setFromEuler(a,!1)}function s(){a.setFromQuaternion(n,void 0,!1)}a._onChange(r),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Kt},normalMatrix:{value:new rt}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new td,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,a){this.quaternion.setFromAxisAngle(e,a)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,a){return Hl.setFromAxisAngle(e,a),this.quaternion.multiply(Hl),this}rotateOnWorldAxis(e,a){return Hl.setFromAxisAngle(e,a),this.quaternion.premultiply(Hl),this}rotateX(e){return this.rotateOnAxis(UT,e)}rotateY(e){return this.rotateOnAxis(OT,e)}rotateZ(e){return this.rotateOnAxis(BT,e)}translateOnAxis(e,a){return NT.copy(e).applyQuaternion(this.quaternion),this.position.add(NT.multiplyScalar(a)),this}translateX(e){return this.translateOnAxis(UT,e)}translateY(e){return this.translateOnAxis(OT,e)}translateZ(e){return this.translateOnAxis(BT,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(or.copy(this.matrixWorld).invert())}lookAt(e,a,n){e.isVector3?jh.copy(e):jh.set(e,a,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Xc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?or.lookAt(Xc,jh,this.up):or.lookAt(jh,Xc,this.up),this.quaternion.setFromRotationMatrix(or),i&&(or.extractRotation(i.matrixWorld),Hl.setFromRotationMatrix(or),this.quaternion.premultiply(Hl.invert()))}add(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(FT),Vl.child=e,this.dispatchEvent(Vl),Vl.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let a=this.children.indexOf(e);return a!==-1&&(e.parent=null,this.children.splice(a,1),e.dispatchEvent(p3),wv.child=e,this.dispatchEvent(wv),wv.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),or.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),or.multiply(e.parent.matrixWorld)),e.applyMatrix4(or),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(FT),Vl.child=e,this.dispatchEvent(Vl),Vl.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,a){if(this[e]===a)return this;for(let n=0,i=this.children.length;n<i;n++){let s=this.children[n].getObjectByProperty(e,a);if(s!==void 0)return s}}getObjectsByProperty(e,a,n=[]){this[e]===a&&n.push(this);let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].getObjectsByProperty(e,a,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xc,e,f3),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xc,h3,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let a=this.matrixWorld.elements;return e.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(e){e(this);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].traverseVisible(e)}traverseAncestors(e){let a=this.parent;a!==null&&(e(a),a.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].updateMatrixWorld(e)}updateWorldMatrix(e,a){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){let i=this.children;for(let r=0,s=i.length;r<s;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){let a=e===void 0||typeof e=="string",n={};a&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,d=l.length;u<d;u++){let h=l[u];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(a){let o=s(e.geometries),l=s(e.materials),u=s(e.textures),d=s(e.images),h=s(e.shapes),f=s(e.skeletons),p=s(e.animations),v=s(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=i,n;function s(o){let l=[];for(let u in o){let d=o[u];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,a=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),a===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Oa.DEFAULT_UP=new ee(0,1,0);Oa.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oa.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ni=new ee,lr=new ee,Tv=new ee,ur=new ee,Gl=new ee,ql=new ee,kT=new ee,Cv=new ee,Lv=new ee,Av=new ee,Ev=new Rt,Iv=new Rt,Rv=new Rt,ms=class t{constructor(e=new ee,a=new ee,n=new ee){this.a=e,this.b=a,this.c=n}static getNormal(e,a,n,i){i.subVectors(n,a),ni.subVectors(e,a),i.cross(ni);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,a,n,i,r){ni.subVectors(i,a),lr.subVectors(n,a),Tv.subVectors(e,a);let s=ni.dot(ni),o=ni.dot(lr),l=ni.dot(Tv),u=lr.dot(lr),d=lr.dot(Tv),h=s*u-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(u*l-o*d)*f,v=(s*d-o*l)*f;return r.set(1-p-v,v,p)}static containsPoint(e,a,n,i){return this.getBarycoord(e,a,n,i,ur)===null?!1:ur.x>=0&&ur.y>=0&&ur.x+ur.y<=1}static getInterpolation(e,a,n,i,r,s,o,l){return this.getBarycoord(e,a,n,i,ur)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ur.x),l.addScaledVector(s,ur.y),l.addScaledVector(o,ur.z),l)}static getInterpolatedAttribute(e,a,n,i,r,s){return Ev.setScalar(0),Iv.setScalar(0),Rv.setScalar(0),Ev.fromBufferAttribute(e,a),Iv.fromBufferAttribute(e,n),Rv.fromBufferAttribute(e,i),s.setScalar(0),s.addScaledVector(Ev,r.x),s.addScaledVector(Iv,r.y),s.addScaledVector(Rv,r.z),s}static isFrontFacing(e,a,n,i){return ni.subVectors(n,a),lr.subVectors(e,a),ni.cross(lr).dot(i)<0}set(e,a,n){return this.a.copy(e),this.b.copy(a),this.c.copy(n),this}setFromPointsAndIndices(e,a,n,i){return this.a.copy(e[a]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,a,n,i){return this.a.fromBufferAttribute(e,a),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ni.subVectors(this.c,this.b),lr.subVectors(this.a,this.b),ni.cross(lr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,a){return t.getBarycoord(e,this.a,this.b,this.c,a)}getInterpolation(e,a,n,i,r){return t.getInterpolation(e,this.a,this.b,this.c,a,n,i,r)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,a){let n=this.a,i=this.b,r=this.c,s,o;Gl.subVectors(i,n),ql.subVectors(r,n),Cv.subVectors(e,n);let l=Gl.dot(Cv),u=ql.dot(Cv);if(l<=0&&u<=0)return a.copy(n);Lv.subVectors(e,i);let d=Gl.dot(Lv),h=ql.dot(Lv);if(d>=0&&h<=d)return a.copy(i);let f=l*h-d*u;if(f<=0&&l>=0&&d<=0)return s=l/(l-d),a.copy(n).addScaledVector(Gl,s);Av.subVectors(e,r);let p=Gl.dot(Av),v=ql.dot(Av);if(v>=0&&p<=v)return a.copy(r);let _=p*u-l*v;if(_<=0&&u>=0&&v<=0)return o=u/(u-v),a.copy(n).addScaledVector(ql,o);let g=d*v-p*h;if(g<=0&&h-d>=0&&p-v>=0)return kT.subVectors(r,i),o=(h-d)/(h-d+(p-v)),a.copy(i).addScaledVector(kT,o);let c=1/(g+_+f);return s=_*c,o=f*c,a.copy(n).addScaledVector(Gl,s).addScaledVector(ql,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},FC={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},$h={h:0,s:0,l:0};function Dv(t,e,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?t+(e-t)*6*a:a<1/2?e:a<2/3?t+(e-t)*6*(2/3-a):t}var nt=class{constructor(e,a,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,a,n)}set(e,a,n){if(a===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,a,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,a=$a){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,a),this}setRGB(e,a,n,i=yt.workingColorSpace){return this.r=e,this.g=a,this.b=n,yt.colorSpaceToWorking(this,i),this}setHSL(e,a,n,i=yt.workingColorSpace){if(e=i3(e,1),a=mt(a,0,1),n=mt(n,0,1),a===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+a):n+a-n*a,s=2*n-r;this.r=Dv(s,r,e+1/3),this.g=Dv(s,r,e),this.b=Dv(s,r,e-1/3)}return yt.colorSpaceToWorking(this,i),this}setStyle(e,a=$a){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,s=i[1],o=i[2];switch(s){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,a);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,a);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,a);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],s=r.length;if(s===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,a);if(s===6)return this.setHex(parseInt(r,16),a);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,a);return this}setColorName(e,a=$a){let n=FC[e.toLowerCase()];return n!==void 0?this.setHex(n,a):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}copyLinearToSRGB(e){return this.r=Kl(e.r),this.g=Kl(e.g),this.b=Kl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$a){return yt.workingToColorSpace(Xa.copy(this),e),Math.round(mt(Xa.r*255,0,255))*65536+Math.round(mt(Xa.g*255,0,255))*256+Math.round(mt(Xa.b*255,0,255))}getHexString(e=$a){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,a=yt.workingColorSpace){yt.workingToColorSpace(Xa.copy(this),a);let n=Xa.r,i=Xa.g,r=Xa.b,s=Math.max(n,i,r),o=Math.min(n,i,r),l,u,d=(o+s)/2;if(o===s)l=0,u=0;else{let h=s-o;switch(u=d<=.5?h/(s+o):h/(2-s-o),s){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=d,e}getRGB(e,a=yt.workingColorSpace){return yt.workingToColorSpace(Xa.copy(this),a),e.r=Xa.r,e.g=Xa.g,e.b=Xa.b,e}getStyle(e=$a){yt.workingToColorSpace(Xa.copy(this),e);let a=Xa.r,n=Xa.g,i=Xa.b;return e!==$a?`color(${e} ${a.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,a,n){return this.getHSL(hs),this.setHSL(hs.h+e,hs.s+a,hs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,a){return this.r=e.r+a.r,this.g=e.g+a.g,this.b=e.b+a.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,a){return this.r+=(e.r-this.r)*a,this.g+=(e.g-this.g)*a,this.b+=(e.b-this.b)*a,this}lerpColors(e,a,n){return this.r=e.r+(a.r-e.r)*n,this.g=e.g+(a.g-e.g)*n,this.b=e.b+(a.b-e.b)*n,this}lerpHSL(e,a){this.getHSL(hs),e.getHSL($h);let n=pv(hs.h,$h.h,a),i=pv(hs.s,$h.s,a),r=pv(hs.l,$h.l,a);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let a=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*a+r[3]*n+r[6]*i,this.g=r[1]*a+r[4]*n+r[7]*i,this.b=r[2]*a+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,a=0){return this.r=e[a],this.g=e[a+1],this.b=e[a+2],this}toArray(e=[],a=0){return e[a]=this.r,e[a+1]=this.g,e[a+2]=this.b,e}fromBufferAttribute(e,a){return this.r=e.getX(a),this.g=e.getY(a),this.b=e.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xa=new nt;nt.NAMES=FC;var m3=0,mr=class extends hr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:m3++}),this.uuid=Ld(),this.name="",this.type="Material",this.blending=ho,this.side=fr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fp,this.blendDst=hp,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Hv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fo,this.stencilZFail=fo,this.stencilZPass=fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let a in e){let n=e[a];if(n===void 0){console.warn(`THREE.Material: parameter '${a}' has value of undefined.`);continue}let i=this[a];if(i===void 0){console.warn(`THREE.Material: '${a}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[a]=n}}toJSON(e){let a=e===void 0||typeof e=="string";a&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ho&&(n.blending=this.blending),this.side!==fr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==fp&&(n.blendSrc=this.blendSrc),this.blendDst!==hp&&(n.blendDst=this.blendDst),this.blendEquation!==xs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==po&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Hv&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fo&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fo&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fo&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let s=[];for(let o in r){let l=r[o];delete l.metadata,s.push(l)}return s}if(a){let r=i(e.textures),s=i(e.images);r.length>0&&(n.textures=r),s.length>0&&(n.images=s)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let a=e.clippingPlanes,n=null;if(a!==null){let i=a.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=a[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ad=class extends mr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Wp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ha=new ee,ep=new ct,g3=0,cn=class{constructor(e,a,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:g3++}),this.name="",this.array=e,this.itemSize=a,this.count=e!==void 0?e.length/a:0,this.normalized=n,this.usage=Vv,this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,a,n){e*=this.itemSize,n*=a.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=a.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let a=0,n=this.count;a<n;a++)ep.fromBufferAttribute(this,a),ep.applyMatrix3(e),this.setXY(a,ep.x,ep.y);else if(this.itemSize===3)for(let a=0,n=this.count;a<n;a++)ha.fromBufferAttribute(this,a),ha.applyMatrix3(e),this.setXYZ(a,ha.x,ha.y,ha.z);return this}applyMatrix4(e){for(let a=0,n=this.count;a<n;a++)ha.fromBufferAttribute(this,a),ha.applyMatrix4(e),this.setXYZ(a,ha.x,ha.y,ha.z);return this}applyNormalMatrix(e){for(let a=0,n=this.count;a<n;a++)ha.fromBufferAttribute(this,a),ha.applyNormalMatrix(e),this.setXYZ(a,ha.x,ha.y,ha.z);return this}transformDirection(e){for(let a=0,n=this.count;a<n;a++)ha.fromBufferAttribute(this,a),ha.transformDirection(e),this.setXYZ(a,ha.x,ha.y,ha.z);return this}set(e,a=0){return this.array.set(e,a),this}getComponent(e,a){let n=this.array[e*this.itemSize+a];return this.normalized&&(n=Vc(n,this.array)),n}setComponent(e,a,n){return this.normalized&&(n=un(n,this.array)),this.array[e*this.itemSize+a]=n,this}getX(e){let a=this.array[e*this.itemSize];return this.normalized&&(a=Vc(a,this.array)),a}setX(e,a){return this.normalized&&(a=un(a,this.array)),this.array[e*this.itemSize]=a,this}getY(e){let a=this.array[e*this.itemSize+1];return this.normalized&&(a=Vc(a,this.array)),a}setY(e,a){return this.normalized&&(a=un(a,this.array)),this.array[e*this.itemSize+1]=a,this}getZ(e){let a=this.array[e*this.itemSize+2];return this.normalized&&(a=Vc(a,this.array)),a}setZ(e,a){return this.normalized&&(a=un(a,this.array)),this.array[e*this.itemSize+2]=a,this}getW(e){let a=this.array[e*this.itemSize+3];return this.normalized&&(a=Vc(a,this.array)),a}setW(e,a){return this.normalized&&(a=un(a,this.array)),this.array[e*this.itemSize+3]=a,this}setXY(e,a,n){return e*=this.itemSize,this.normalized&&(a=un(a,this.array),n=un(n,this.array)),this.array[e+0]=a,this.array[e+1]=n,this}setXYZ(e,a,n,i){return e*=this.itemSize,this.normalized&&(a=un(a,this.array),n=un(n,this.array),i=un(i,this.array)),this.array[e+0]=a,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,a,n,i,r){return e*=this.itemSize,this.normalized&&(a=un(a,this.array),n=un(n,this.array),i=un(i,this.array),r=un(r,this.array)),this.array[e+0]=a,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Vv&&(e.usage=this.usage),e}};var nd=class extends cn{constructor(e,a,n){super(new Uint16Array(e),a,n)}};var id=class extends cn{constructor(e,a,n){super(new Uint32Array(e),a,n)}};var sa=class extends cn{constructor(e,a,n){super(new Float32Array(e),a,n)}},x3=0,Hn=new Kt,Pv=new Oa,Xl=new ee,En=new Pi,Wc=new Pi,Ca=new ee,Gn=class t extends hr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:x3++}),this.uuid=Ld(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(oy(e)?id:nd)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,a){return this.attributes[e]=a,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,a,n=0){this.groups.push({start:e,count:a,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,a){this.drawRange.start=e,this.drawRange.count=a}applyMatrix4(e){let a=this.attributes.position;a!==void 0&&(a.applyMatrix4(e),a.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new rt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,a,n){return Hn.makeTranslation(e,a,n),this.applyMatrix4(Hn),this}scale(e,a,n){return Hn.makeScale(e,a,n),this.applyMatrix4(Hn),this}lookAt(e){return Pv.lookAt(e),Pv.updateMatrix(),this.applyMatrix4(Pv.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xl).negate(),this.translate(Xl.x,Xl.y,Xl.z),this}setFromPoints(e){let a=this.getAttribute("position");if(a===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let s=e[i];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new sa(n,3))}else{let n=Math.min(e.length,a.count);for(let i=0;i<n;i++){let r=e[i];a.setXYZ(i,r.x,r.y,r.z||0)}e.length>a.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ee(-1/0,-1/0,-1/0),new ee(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),a)for(let n=0,i=a.length;n<i;n++){let r=a[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Ca.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Ca),Ca.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Ca)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs);let e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ee,1/0);return}if(e){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(e),a)for(let r=0,s=a.length;r<s;r++){let o=a[r];Wc.setFromBufferAttribute(o),this.morphTargetsRelative?(Ca.addVectors(En.min,Wc.min),En.expandByPoint(Ca),Ca.addVectors(En.max,Wc.max),En.expandByPoint(Ca)):(En.expandByPoint(Wc.min),En.expandByPoint(Wc.max))}En.getCenter(n);let i=0;for(let r=0,s=e.count;r<s;r++)Ca.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Ca));if(a)for(let r=0,s=a.length;r<s;r++){let o=a[r],l=this.morphTargetsRelative;for(let u=0,d=o.count;u<d;u++)Ca.fromBufferAttribute(o,u),l&&(Xl.fromBufferAttribute(e,u),Ca.add(Xl)),i=Math.max(i,n.distanceToSquared(Ca))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,a=this.attributes;if(e===null||a.position===void 0||a.normal===void 0||a.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=a.position,i=a.normal,r=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new cn(new Float32Array(4*n.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new ee,l[D]=new ee;let u=new ee,d=new ee,h=new ee,f=new ct,p=new ct,v=new ct,_=new ee,g=new ee;function c(D,w,S){u.fromBufferAttribute(n,D),d.fromBufferAttribute(n,w),h.fromBufferAttribute(n,S),f.fromBufferAttribute(r,D),p.fromBufferAttribute(r,w),v.fromBufferAttribute(r,S),d.sub(u),h.sub(u),p.sub(f),v.sub(f);let I=1/(p.x*v.y-v.x*p.y);isFinite(I)&&(_.copy(d).multiplyScalar(v.y).addScaledVector(h,-p.y).multiplyScalar(I),g.copy(h).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(I),o[D].add(_),o[w].add(_),o[S].add(_),l[D].add(g),l[w].add(g),l[S].add(g))}let m=this.groups;m.length===0&&(m=[{start:0,count:e.count}]);for(let D=0,w=m.length;D<w;++D){let S=m[D],I=S.start,U=S.count;for(let te=I,le=I+U;te<le;te+=3)c(e.getX(te+0),e.getX(te+1),e.getX(te+2))}let x=new ee,y=new ee,C=new ee,A=new ee;function E(D){C.fromBufferAttribute(i,D),A.copy(C);let w=o[D];x.copy(w),x.sub(C.multiplyScalar(C.dot(w))).normalize(),y.crossVectors(A,w);let I=y.dot(l[D])<0?-1:1;s.setXYZW(D,x.x,x.y,x.z,I)}for(let D=0,w=m.length;D<w;++D){let S=m[D],I=S.start,U=S.count;for(let te=I,le=I+U;te<le;te+=3)E(e.getX(te+0)),E(e.getX(te+1)),E(e.getX(te+2))}}computeVertexNormals(){let e=this.index,a=this.getAttribute("position");if(a!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new cn(new Float32Array(a.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let i=new ee,r=new ee,s=new ee,o=new ee,l=new ee,u=new ee,d=new ee,h=new ee;if(e)for(let f=0,p=e.count;f<p;f+=3){let v=e.getX(f+0),_=e.getX(f+1),g=e.getX(f+2);i.fromBufferAttribute(a,v),r.fromBufferAttribute(a,_),s.fromBufferAttribute(a,g),d.subVectors(s,r),h.subVectors(i,r),d.cross(h),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,_),u.fromBufferAttribute(n,g),o.add(d),l.add(d),u.add(d),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,u.x,u.y,u.z)}else for(let f=0,p=a.count;f<p;f+=3)i.fromBufferAttribute(a,f+0),r.fromBufferAttribute(a,f+1),s.fromBufferAttribute(a,f+2),d.subVectors(s,r),h.subVectors(i,r),d.cross(h),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let a=0,n=e.count;a<n;a++)Ca.fromBufferAttribute(e,a),Ca.normalize(),e.setXYZ(a,Ca.x,Ca.y,Ca.z)}toNonIndexed(){function e(o,l){let u=o.array,d=o.itemSize,h=o.normalized,f=new u.constructor(l.length*d),p=0,v=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*d;for(let c=0;c<d;c++)f[v++]=u[p++]}return new cn(f,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let a=new t,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],u=e(l,n);a.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let l=[],u=r[o];for(let d=0,h=u.length;d<h;d++){let f=u[d],p=e(f,n);l.push(p)}a.morphAttributes[o]=l}a.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let u=s[o];a.addGroup(u.start,u.count,u.materialIndex)}return a}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let a=this.index;a!==null&&(e.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});let n=this.attributes;for(let l in n){let u=n[l];e.data.attributes[l]=u.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],d=[];for(let h=0,f=u.length;h<f;h++){let p=u[h];d.push(p.toJSON(e.data))}d.length>0&&(i[l]=d,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let a={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let u in i){let d=i[u];this.setAttribute(u,d.clone(a))}let r=e.morphAttributes;for(let u in r){let d=[],h=r[u];for(let f=0,p=h.length;f<p;f++)d.push(h[f].clone(a));this.morphAttributes[u]=d}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let u=0,d=s.length;u<d;u++){let h=s[u];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},zT=new Kt,uo=new bp,tp=new vs,HT=new ee,ap=new ee,np=new ee,ip=new ee,Nv=new ee,rp=new ee,VT=new ee,sp=new ee,Ut=class extends Oa{constructor(e=new Gn,a=new ad){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,a){return super.copy(e,a),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let a=this.geometry.morphAttributes,n=Object.keys(a);if(n.length>0){let i=a[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,a){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,s=n.morphTargetsRelative;a.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){rp.set(0,0,0);for(let l=0,u=r.length;l<u;l++){let d=o[l],h=r[l];d!==0&&(Nv.fromBufferAttribute(h,e),s?rp.addScaledVector(Nv,d):rp.addScaledVector(Nv.sub(a),d))}a.add(rp)}return a}raycast(e,a){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),tp.copy(n.boundingSphere),tp.applyMatrix4(r),uo.copy(e.ray).recast(e.near),!(tp.containsPoint(uo.origin)===!1&&(uo.intersectSphere(tp,HT)===null||uo.origin.distanceToSquared(HT)>(e.far-e.near)**2))&&(zT.copy(r).invert(),uo.copy(e.ray).applyMatrix4(zT),!(n.boundingBox!==null&&uo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,a,uo)))}_computeIntersections(e,a,n){let i,r=this.geometry,s=this.material,o=r.index,l=r.attributes.position,u=r.attributes.uv,d=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(s))for(let v=0,_=f.length;v<_;v++){let g=f[v],c=s[g.materialIndex],m=Math.max(g.start,p.start),x=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let y=m,C=x;y<C;y+=3){let A=o.getX(y),E=o.getX(y+1),D=o.getX(y+2);i=op(this,c,e,n,u,d,h,A,E,D),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,a.push(i))}}else{let v=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let g=v,c=_;g<c;g+=3){let m=o.getX(g),x=o.getX(g+1),y=o.getX(g+2);i=op(this,s,e,n,u,d,h,m,x,y),i&&(i.faceIndex=Math.floor(g/3),a.push(i))}}else if(l!==void 0)if(Array.isArray(s))for(let v=0,_=f.length;v<_;v++){let g=f[v],c=s[g.materialIndex],m=Math.max(g.start,p.start),x=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let y=m,C=x;y<C;y+=3){let A=y,E=y+1,D=y+2;i=op(this,c,e,n,u,d,h,A,E,D),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=g.materialIndex,a.push(i))}}else{let v=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let g=v,c=_;g<c;g+=3){let m=g,x=g+1,y=g+2;i=op(this,s,e,n,u,d,h,m,x,y),i&&(i.faceIndex=Math.floor(g/3),a.push(i))}}}};function v3(t,e,a,n,i,r,s,o){let l;if(e.side===Ba?l=n.intersectTriangle(s,r,i,!0,o):l=n.intersectTriangle(i,r,s,e.side===fr,o),l===null)return null;sp.copy(o),sp.applyMatrix4(t.matrixWorld);let u=a.ray.origin.distanceTo(sp);return u<a.near||u>a.far?null:{distance:u,point:sp.clone(),object:t}}function op(t,e,a,n,i,r,s,o,l,u){t.getVertexPosition(o,ap),t.getVertexPosition(l,np),t.getVertexPosition(u,ip);let d=v3(t,e,a,n,ap,np,ip,VT);if(d){let h=new ee;ms.getBarycoord(VT,ap,np,ip,h),i&&(d.uv=ms.getInterpolatedAttribute(i,o,l,u,h,new ct)),r&&(d.uv1=ms.getInterpolatedAttribute(r,o,l,u,h,new ct)),s&&(d.normal=ms.getInterpolatedAttribute(s,o,l,u,h,new ee),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let f={a:o,b:l,c:u,normal:new ee,materialIndex:0};ms.getNormal(ap,np,ip,f.normal),d.face=f,d.barycoord=h}return d}var ys=class t extends Gn{constructor(e=1,a=1,n=1,i=1,r=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:a,depth:n,widthSegments:i,heightSegments:r,depthSegments:s};let o=this;i=Math.floor(i),r=Math.floor(r),s=Math.floor(s);let l=[],u=[],d=[],h=[],f=0,p=0;v("z","y","x",-1,-1,n,a,e,s,r,0),v("z","y","x",1,-1,n,a,-e,s,r,1),v("x","z","y",1,1,e,n,a,i,s,2),v("x","z","y",1,-1,e,n,-a,i,s,3),v("x","y","z",1,-1,e,a,n,i,r,4),v("x","y","z",-1,-1,e,a,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new sa(u,3)),this.setAttribute("normal",new sa(d,3)),this.setAttribute("uv",new sa(h,2));function v(_,g,c,m,x,y,C,A,E,D,w){let S=y/E,I=C/D,U=y/2,te=C/2,le=A/2,W=E+1,ne=D+1,ge=0,Y=0,de=new ee;for(let ie=0;ie<ne;ie++){let Le=ie*I-te;for(let xe=0;xe<W;xe++){let Re=xe*S-U;de[_]=Re*m,de[g]=Le*x,de[c]=le,u.push(de.x,de.y,de.z),de[_]=0,de[g]=0,de[c]=A>0?1:-1,d.push(de.x,de.y,de.z),h.push(xe/E),h.push(1-ie/D),ge+=1}}for(let ie=0;ie<D;ie++)for(let Le=0;Le<E;Le++){let xe=f+Le+W*ie,Re=f+Le+W*(ie+1),ve=f+(Le+1)+W*(ie+1),me=f+(Le+1)+W*ie;l.push(xe,Re,me),l.push(Re,ve,me),Y+=6}o.addGroup(p,Y,w),p+=Y,f+=ge}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function _o(t){let e={};for(let a in t){e[a]={};for(let n in t[a]){let i=t[a][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[a][n]=null):e[a][n]=i.clone():Array.isArray(i)?e[a][n]=i.slice():e[a][n]=i}}return e}function Wa(t){let e={};for(let a=0;a<t.length;a++){let n=_o(t[a]);for(let i in n)e[i]=n[i]}return e}function y3(t){let e=[];for(let a=0;a<t.length;a++)e.push(t[a].clone());return e}function ly(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var kC={clone:_o,merge:Wa},_3=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,b3=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,si=class extends mr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_3,this.fragmentShader=b3,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_o(e.uniforms),this.uniformsGroups=y3(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let a=super.toJSON(e);a.glslVersion=this.glslVersion,a.uniforms={};for(let i in this.uniforms){let s=this.uniforms[i].value;s&&s.isTexture?a.uniforms[i]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?a.uniforms[i]={type:"c",value:s.getHex()}:s&&s.isVector2?a.uniforms[i]={type:"v2",value:s.toArray()}:s&&s.isVector3?a.uniforms[i]={type:"v3",value:s.toArray()}:s&&s.isVector4?a.uniforms[i]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?a.uniforms[i]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?a.uniforms[i]={type:"m4",value:s.toArray()}:a.uniforms[i]={value:s}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(a.extensions=n),a}},rd=class extends Oa{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,a){return super.copy(e,a),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,a){super.updateWorldMatrix(e,a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ps=new ee,GT=new ct,qT=new ct,Ua=class extends rd{constructor(e=50,a=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let a=.5*this.getFilmHeight()/e;this.fov=xp*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(hv*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xp*2*Math.atan(Math.tan(hv*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,a,n){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(ps.x,ps.y).multiplyScalar(-e/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ps.x,ps.y).multiplyScalar(-e/ps.z)}getViewSize(e,a){return this.getViewBounds(e,GT,qT),a.subVectors(qT,GT)}setViewOffset(e,a,n,i,r,s){this.aspect=e/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,a=e*Math.tan(hv*.5*this.fov)/this.zoom,n=2*a,i=this.aspect*n,r=-.5*i,s=this.view;if(this.view!==null&&this.view.enabled){let l=s.fullWidth,u=s.fullHeight;r+=s.offsetX*i/l,a-=s.offsetY*n/u,i*=s.width/l,n*=s.height/u}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,a,a-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let a=super.toJSON(e);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}},Wl=-90,Yl=1,Sp=class extends Oa{constructor(e,a,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ua(Wl,Yl,e,a);i.layers=this.layers,this.add(i);let r=new Ua(Wl,Yl,e,a);r.layers=this.layers,this.add(r);let s=new Ua(Wl,Yl,e,a);s.layers=this.layers,this.add(s);let o=new Ua(Wl,Yl,e,a);o.layers=this.layers,this.add(o);let l=new Ua(Wl,Yl,e,a);l.layers=this.layers,this.add(l);let u=new Ua(Wl,Yl,e,a);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,a=this.children.concat(),[n,i,r,s,o,l]=a;for(let u of a)this.remove(u);if(e===ii)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===jc)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of a)this.add(u),u.updateMatrixWorld()}update(e,a){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,s,o,l,u,d]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(a,r),e.setRenderTarget(n,1,i),e.render(a,s),e.setRenderTarget(n,2,i),e.render(a,o),e.setRenderTarget(n,3,i),e.render(a,l),e.setRenderTarget(n,4,i),e.render(a,u),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(a,d),e.setRenderTarget(h,f,p),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},sd=class extends fn{constructor(e=[],a=vo,n,i,r,s,o,l,u,d){super(e,a,n,i,r,s,o,l,u,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Mp=class extends Di{constructor(e=1,a={}){super(e,e,a),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new sd(i),this._setTextureOptions(a),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ys(5,5,5),r=new si({name:"CubemapFromEquirect",uniforms:_o(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ba,blending:gr});r.uniforms.tEquirect.value=a;let s=new Ut(i,r),o=a.minFilter;return a.minFilter===Ms&&(a.minFilter=ri),new Sp(1,10,this).update(e,s),a.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,a=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(a,n,i);e.setRenderTarget(r)}},cr=class extends Oa{constructor(){super(),this.isGroup=!0,this.type="Group"}},S3={type:"move"},$l=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ee,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ee),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ee,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ee),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let a=this._hand;if(a)for(let n of e.hand.values())this._getHandJoint(a,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,a,n){let i=null,r=null,s=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&a.session.visibilityState!=="visible-blurred"){if(u&&e.hand){s=!0;for(let _ of e.hand.values()){let g=a.getJointPose(_,n),c=this._getHandJoint(u,_);g!==null&&(c.matrix.fromArray(g.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,c.jointRadius=g.radius),c.visible=g!==null}let d=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],f=d.position.distanceTo(h.position),p=.02,v=.005;u.inputState.pinching&&f>p+v?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=p-v&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=a.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=a.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(S3)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=s!==null),this}_getHandJoint(e,a){if(e.joints[a.jointName]===void 0){let n=new cr;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[a.jointName]=n,e.add(n)}return e.joints[a.jointName]}};var go=class extends Oa{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,a){return super.copy(e,a),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let a=super.toJSON(e);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(a.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(a.object.backgroundIntensity=this.backgroundIntensity),a.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(a.object.environmentIntensity=this.environmentIntensity),a.object.environmentRotation=this.environmentRotation.toArray(),a}};var wp=class extends fn{constructor(e=null,a=1,n=1,i,r,s,o,l,u=dn,d=dn,h,f){super(null,s,o,l,u,d,i,r,h,f),this.isDataTexture=!0,this.image={data:e,width:a,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var od=class extends cn{constructor(e,a,n,i=1){super(e,a,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zl=new Kt,XT=new Kt,lp=[],WT=new Pi,M3=new Kt,Yc=new Ut,Zc=new vs,ld=class extends Ut{constructor(e,a,n){super(e,a),this.isInstancedMesh=!0,this.instanceMatrix=new od(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,M3)}computeBoundingBox(){let e=this.geometry,a=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<a;n++)this.getMatrixAt(n,Zl),WT.copy(e.boundingBox).applyMatrix4(Zl),this.boundingBox.union(WT)}computeBoundingSphere(){let e=this.geometry,a=this.count;this.boundingSphere===null&&(this.boundingSphere=new vs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<a;n++)this.getMatrixAt(n,Zl),Zc.copy(e.boundingSphere).applyMatrix4(Zl),this.boundingSphere.union(Zc)}copy(e,a){return super.copy(e,a),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,a){a.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,a){a.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,a){let n=a.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,s=e*r+1;for(let o=0;o<n.length;o++)n[o]=i[s+o]}raycast(e,a){let n=this.matrixWorld,i=this.count;if(Yc.geometry=this.geometry,Yc.material=this.material,Yc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zc.copy(this.boundingSphere),Zc.applyMatrix4(n),e.ray.intersectsSphere(Zc)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Zl),XT.multiplyMatrices(n,Zl),Yc.matrixWorld=XT,Yc.raycast(e,lp);for(let s=0,o=lp.length;s<o;s++){let l=lp[s];l.instanceId=r,l.object=this,a.push(l)}lp.length=0}}setColorAt(e,a){this.instanceColor===null&&(this.instanceColor=new od(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),a.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,a){a.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,a){let n=a.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new wp(new Float32Array(i*this.count),i,this.count,em,li));let r=this.morphTexture.source.data.data,s=0;for(let u=0;u<n.length;u++)s+=n[u];let o=this.geometry.morphTargetsRelative?1:1-s,l=i*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Uv=new ee,w3=new ee,T3=new rt,Ri=class{constructor(e=new ee(1,0,0),a=0){this.isPlane=!0,this.normal=e,this.constant=a}set(e,a){return this.normal.copy(e),this.constant=a,this}setComponents(e,a,n,i){return this.normal.set(e,a,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,a){return this.normal.copy(e),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(e,a,n){let i=Uv.subVectors(n,a).cross(w3.subVectors(e,a)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,a){return a.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,a){let n=e.delta(Uv),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?a.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:a.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let a=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return a<0&&n>0||n<0&&a>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,a){let n=a||T3.getNormalMatrix(e),i=this.coplanarPoint(Uv).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},co=new vs,C3=new ct(.5,.5),up=new ee,eu=class{constructor(e=new Ri,a=new Ri,n=new Ri,i=new Ri,r=new Ri,s=new Ri){this.planes=[e,a,n,i,r,s]}set(e,a,n,i,r,s){let o=this.planes;return o[0].copy(e),o[1].copy(a),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(s),this}copy(e){let a=this.planes;for(let n=0;n<6;n++)a[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,a=ii,n=!1){let i=this.planes,r=e.elements,s=r[0],o=r[1],l=r[2],u=r[3],d=r[4],h=r[5],f=r[6],p=r[7],v=r[8],_=r[9],g=r[10],c=r[11],m=r[12],x=r[13],y=r[14],C=r[15];if(i[0].setComponents(u-s,p-d,c-v,C-m).normalize(),i[1].setComponents(u+s,p+d,c+v,C+m).normalize(),i[2].setComponents(u+o,p+h,c+_,C+x).normalize(),i[3].setComponents(u-o,p-h,c-_,C-x).normalize(),n)i[4].setComponents(l,f,g,y).normalize(),i[5].setComponents(u-l,p-f,c-g,C-y).normalize();else if(i[4].setComponents(u-l,p-f,c-g,C-y).normalize(),a===ii)i[5].setComponents(u+l,p+f,c+g,C+y).normalize();else if(a===jc)i[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),co.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let a=e.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),co.copy(a.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(co)}intersectsSprite(e){co.center.set(0,0,0);let a=C3.distanceTo(e.center);return co.radius=.7071067811865476+a,co.applyMatrix4(e.matrixWorld),this.intersectsSphere(co)}intersectsSphere(e){let a=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(a[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let a=this.planes;for(let n=0;n<6;n++){let i=a[n];if(up.x=i.normal.x>0?e.max.x:e.min.x,up.y=i.normal.y>0?e.max.y:e.min.y,up.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(up)<0)return!1}return!0}containsPoint(e){let a=this.planes;for(let n=0;n<6;n++)if(a[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ud=class extends fn{constructor(e,a,n=ws,i,r,s,o=dn,l=dn,u,d=Jl,h=1){if(d!==Jl&&d!==ru)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:a,depth:h};super(f,i,r,s,o,l,d,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new jl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let a=super.toJSON(e);return this.compareFunction!==null&&(a.compareFunction=this.compareFunction),a}},cd=class extends fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Tp=class t extends Gn{constructor(e=[],a=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:a,radius:n,detail:i};let r=[],s=[];o(i),u(n),d(),this.setAttribute("position",new sa(r,3)),this.setAttribute("normal",new sa(r.slice(),3)),this.setAttribute("uv",new sa(s,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(m){let x=new ee,y=new ee,C=new ee;for(let A=0;A<a.length;A+=3)p(a[A+0],x),p(a[A+1],y),p(a[A+2],C),l(x,y,C,m)}function l(m,x,y,C){let A=C+1,E=[];for(let D=0;D<=A;D++){E[D]=[];let w=m.clone().lerp(y,D/A),S=x.clone().lerp(y,D/A),I=A-D;for(let U=0;U<=I;U++)U===0&&D===A?E[D][U]=w:E[D][U]=w.clone().lerp(S,U/I)}for(let D=0;D<A;D++)for(let w=0;w<2*(A-D)-1;w++){let S=Math.floor(w/2);w%2===0?(f(E[D][S+1]),f(E[D+1][S]),f(E[D][S])):(f(E[D][S+1]),f(E[D+1][S+1]),f(E[D+1][S]))}}function u(m){let x=new ee;for(let y=0;y<r.length;y+=3)x.x=r[y+0],x.y=r[y+1],x.z=r[y+2],x.normalize().multiplyScalar(m),r[y+0]=x.x,r[y+1]=x.y,r[y+2]=x.z}function d(){let m=new ee;for(let x=0;x<r.length;x+=3){m.x=r[x+0],m.y=r[x+1],m.z=r[x+2];let y=g(m)/2/Math.PI+.5,C=c(m)/Math.PI+.5;s.push(y,1-C)}v(),h()}function h(){for(let m=0;m<s.length;m+=6){let x=s[m+0],y=s[m+2],C=s[m+4],A=Math.max(x,y,C),E=Math.min(x,y,C);A>.9&&E<.1&&(x<.2&&(s[m+0]+=1),y<.2&&(s[m+2]+=1),C<.2&&(s[m+4]+=1))}}function f(m){r.push(m.x,m.y,m.z)}function p(m,x){let y=m*3;x.x=e[y+0],x.y=e[y+1],x.z=e[y+2]}function v(){let m=new ee,x=new ee,y=new ee,C=new ee,A=new ct,E=new ct,D=new ct;for(let w=0,S=0;w<r.length;w+=9,S+=6){m.set(r[w+0],r[w+1],r[w+2]),x.set(r[w+3],r[w+4],r[w+5]),y.set(r[w+6],r[w+7],r[w+8]),A.set(s[S+0],s[S+1]),E.set(s[S+2],s[S+3]),D.set(s[S+4],s[S+5]),C.copy(m).add(x).add(y).divideScalar(3);let I=g(C);_(A,S+0,m,I),_(E,S+2,x,I),_(D,S+4,y,I)}}function _(m,x,y,C){C<0&&m.x===1&&(s[x]=m.x-1),y.x===0&&y.z===0&&(s[x]=C/2/Math.PI+.5)}function g(m){return Math.atan2(m.z,-m.x)}function c(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.vertices,e.indices,e.radius,e.details)}};var dd=class t extends Tp{constructor(e=1,a=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,a),this.type="OctahedronGeometry",this.parameters={radius:e,detail:a}}static fromJSON(e){return new t(e.radius,e.detail)}},fd=class t extends Gn{constructor(e=1,a=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:a,widthSegments:n,heightSegments:i};let r=e/2,s=a/2,o=Math.floor(n),l=Math.floor(i),u=o+1,d=l+1,h=e/o,f=a/l,p=[],v=[],_=[],g=[];for(let c=0;c<d;c++){let m=c*f-s;for(let x=0;x<u;x++){let y=x*h-r;v.push(y,-m,0),_.push(0,0,1),g.push(x/o),g.push(1-c/l)}}for(let c=0;c<l;c++)for(let m=0;m<o;m++){let x=m+u*c,y=m+u*(c+1),C=m+1+u*(c+1),A=m+1+u*c;p.push(x,y,A),p.push(y,C,A)}this.setIndex(p),this.setAttribute("position",new sa(v,3)),this.setAttribute("normal",new sa(_,3)),this.setAttribute("uv",new sa(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}};var hd=class t extends Gn{constructor(e=1,a=32,n=16,i=0,r=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:a,heightSegments:n,phiStart:i,phiLength:r,thetaStart:s,thetaLength:o},a=Math.max(3,Math.floor(a)),n=Math.max(2,Math.floor(n));let l=Math.min(s+o,Math.PI),u=0,d=[],h=new ee,f=new ee,p=[],v=[],_=[],g=[];for(let c=0;c<=n;c++){let m=[],x=c/n,y=0;c===0&&s===0?y=.5/a:c===n&&l===Math.PI&&(y=-.5/a);for(let C=0;C<=a;C++){let A=C/a;h.x=-e*Math.cos(i+A*r)*Math.sin(s+x*o),h.y=e*Math.cos(s+x*o),h.z=e*Math.sin(i+A*r)*Math.sin(s+x*o),v.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),g.push(A+y,1-x),m.push(u++)}d.push(m)}for(let c=0;c<n;c++)for(let m=0;m<a;m++){let x=d[c][m+1],y=d[c][m],C=d[c+1][m],A=d[c+1][m+1];(c!==0||s>0)&&p.push(x,y,A),(c!==n-1||l<Math.PI)&&p.push(y,C,A)}this.setIndex(p),this.setAttribute("position",new sa(v,3)),this.setAttribute("normal",new sa(_,3)),this.setAttribute("uv",new sa(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var tu=class t extends Gn{constructor(e=1,a=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:a,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let s=[],o=[],l=[],u=[],d=new ee,h=new ee,f=new ee;for(let p=0;p<=n;p++)for(let v=0;v<=i;v++){let _=v/i*r,g=p/n*Math.PI*2;h.x=(e+a*Math.cos(g))*Math.cos(_),h.y=(e+a*Math.cos(g))*Math.sin(_),h.z=a*Math.sin(g),o.push(h.x,h.y,h.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),f.subVectors(h,d).normalize(),l.push(f.x,f.y,f.z),u.push(v/i),u.push(p/n)}for(let p=1;p<=n;p++)for(let v=1;v<=i;v++){let _=(i+1)*p+v-1,g=(i+1)*(p-1)+v-1,c=(i+1)*(p-1)+v,m=(i+1)*p+v;s.push(_,g,m),s.push(g,c,m)}this.setIndex(s),this.setAttribute("position",new sa(o,3)),this.setAttribute("normal",new sa(l,3)),this.setAttribute("uv",new sa(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},pd=class t extends Gn{constructor(e=1,a=.4,n=64,i=8,r=2,s=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:a,tubularSegments:n,radialSegments:i,p:r,q:s},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],u=[],d=[],h=new ee,f=new ee,p=new ee,v=new ee,_=new ee,g=new ee,c=new ee;for(let x=0;x<=n;++x){let y=x/n*r*Math.PI*2;m(y,r,s,e,p),m(y+.01,r,s,e,v),g.subVectors(v,p),c.addVectors(v,p),_.crossVectors(g,c),c.crossVectors(_,g),_.normalize(),c.normalize();for(let C=0;C<=i;++C){let A=C/i*Math.PI*2,E=-a*Math.cos(A),D=a*Math.sin(A);h.x=p.x+(E*c.x+D*_.x),h.y=p.y+(E*c.y+D*_.y),h.z=p.z+(E*c.z+D*_.z),l.push(h.x,h.y,h.z),f.subVectors(h,p).normalize(),u.push(f.x,f.y,f.z),d.push(x/n),d.push(C/i)}}for(let x=1;x<=n;x++)for(let y=1;y<=i;y++){let C=(i+1)*(x-1)+(y-1),A=(i+1)*x+(y-1),E=(i+1)*x+y,D=(i+1)*(x-1)+y;o.push(C,A,D),o.push(A,E,D)}this.setIndex(o),this.setAttribute("position",new sa(l,3)),this.setAttribute("normal",new sa(u,3)),this.setAttribute("uv",new sa(d,2));function m(x,y,C,A,E){let D=Math.cos(x),w=Math.sin(x),S=C/y*x,I=Math.cos(S);E.x=A*(2+I)*.5*D,E.y=A*(2+I)*w*.5,E.z=A*Math.sin(S)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}};var Ni=class extends mr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dm,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},md=class extends Ni{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ct(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(a){this.ior=(1+.4*a)/(1-.4*a)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var gd=class extends mr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dm,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Wp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cp=class extends mr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=CC,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Lp=class extends mr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function cp(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function L3(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var xo=class{constructor(e,a,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new a.constructor(n),this.sampleValues=a,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let a=this.parameterPositions,n=this._cachedIndex,i=a[n],r=a[n-1];e:{t:{let s;a:{n:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break n;return n=a.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=a[++n],e<i)break t}s=a.length;break a}if(!(e>=r)){let o=a[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=a[--n-1],e>=r)break t}s=n,n=0;break a}break e}for(;n<s;){let o=n+s>>>1;e<a[o]?s=o:n=o+1}if(i=a[n],r=a[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=a.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let a=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let s=0;s!==i;++s)a[s]=n[r+s];return a}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ap=class extends xo{constructor(e,a,n,i){super(e,a,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fv,endingEnd:Fv}}intervalChanged_(e,a,n){let i=this.parameterPositions,r=e-2,s=e+1,o=i[r],l=i[s];if(o===void 0)switch(this.getSettings_().endingStart){case kv:r=e,o=2*a-n;break;case zv:r=i.length-2,o=a+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case kv:s=e,l=2*n-a;break;case zv:s=1,l=n+i[1]-i[0];break;default:s=e-1,l=a}let u=(n-a)*.5,d=this.valueSize;this._weightPrev=u/(a-o),this._weightNext=u/(l-n),this._offsetPrev=r*d,this._offsetNext=s*d}interpolate_(e,a,n,i){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,d=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,v=(n-a)/(i-a),_=v*v,g=_*v,c=-f*g+2*f*_-f*v,m=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*v+1,x=(-1-p)*g+(1.5+p)*_+.5*v,y=p*g-p*_;for(let C=0;C!==o;++C)r[C]=c*s[d+C]+m*s[u+C]+x*s[l+C]+y*s[h+C];return r}},Ep=class extends xo{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e,a,n,i){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,d=(n-a)/(i-a),h=1-d;for(let f=0;f!==o;++f)r[f]=s[u+f]*h+s[l+f]*d;return r}},Ip=class extends xo{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},In=class{constructor(e,a,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(a===void 0||a.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cp(a,this.TimeBufferType),this.values=cp(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let a=e.constructor,n;if(a.toJSON!==this.toJSON)n=a.toJSON(e);else{n={name:e.name,times:cp(e.times,Array),values:cp(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ip(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ep(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ap(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let a;switch(e){case Jc:a=this.InterpolantFactoryMethodDiscrete;break;case gp:a=this.InterpolantFactoryMethodLinear;break;case dp:a=this.InterpolantFactoryMethodSmooth;break}if(a===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=a,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jc;case this.InterpolantFactoryMethodLinear:return gp;case this.InterpolantFactoryMethodSmooth:return dp}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let a=this.times;for(let n=0,i=a.length;n!==i;++n)a[n]+=e}return this}scale(e){if(e!==1){let a=this.times;for(let n=0,i=a.length;n!==i;++n)a[n]*=e}return this}trim(e,a){let n=this.times,i=n.length,r=0,s=i-1;for(;r!==i&&n[r]<e;)++r;for(;s!==-1&&n[s]>a;)--s;if(++s,r!==0||s!==i){r>=s&&(s=Math.max(s,1),r=s-1);let o=this.getValueSize();this.times=n.slice(r,s),this.values=this.values.slice(r*o,s*o)}return this}validate(){let e=!0,a=this.getValueSize();a-Math.floor(a)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let s=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(s!==null&&s>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,s),e=!1;break}s=l}if(i!==void 0&&L3(i))for(let o=0,l=i.length;o!==l;++o){let u=i[o];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),a=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===dp,r=e.length-1,s=1;for(let o=1;o<r;++o){let l=!1,u=e[o],d=e[o+1];if(u!==d&&(o!==1||u!==e[0]))if(i)l=!0;else{let h=o*n,f=h-n,p=h+n;for(let v=0;v!==n;++v){let _=a[h+v];if(_!==a[f+v]||_!==a[p+v]){l=!0;break}}}if(l){if(o!==s){e[s]=e[o];let h=o*n,f=s*n;for(let p=0;p!==n;++p)a[f+p]=a[h+p]}++s}}if(r>0){e[s]=e[r];for(let o=r*n,l=s*n,u=0;u!==n;++u)a[l+u]=a[o+u];++s}return s!==e.length?(this.times=e.slice(0,s),this.values=a.slice(0,s*n)):(this.times=e,this.values=a),this}clone(){let e=this.times.slice(),a=this.values.slice(),n=this.constructor,i=new n(this.name,e,a);return i.createInterpolant=this.createInterpolant,i}};In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=gp;var _s=class extends In{constructor(e,a,n){super(e,a,n)}};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Jc;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Rp=class extends In{constructor(e,a,n,i){super(e,a,n,i)}};Rp.prototype.ValueTypeName="color";var Dp=class extends In{constructor(e,a,n,i){super(e,a,n,i)}};Dp.prototype.ValueTypeName="number";var Pp=class extends xo{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e,a,n,i){let r=this.resultBuffer,s=this.sampleValues,o=this.valueSize,l=(n-a)/(i-a),u=e*o;for(let d=u+o;u!==d;u+=4)pr.slerpFlat(r,0,s,u-o,s,u,l);return r}},xd=class extends In{constructor(e,a,n,i){super(e,a,n,i)}InterpolantFactoryMethodLinear(e){return new Pp(this.times,this.values,this.getValueSize(),e)}};xd.prototype.ValueTypeName="quaternion";xd.prototype.InterpolantFactoryMethodSmooth=void 0;var bs=class extends In{constructor(e,a,n){super(e,a,n)}};bs.prototype.ValueTypeName="string";bs.prototype.ValueBufferType=Array;bs.prototype.DefaultInterpolation=Jc;bs.prototype.InterpolantFactoryMethodLinear=void 0;bs.prototype.InterpolantFactoryMethodSmooth=void 0;var Np=class extends In{constructor(e,a,n,i){super(e,a,n,i)}};Np.prototype.ValueTypeName="vector";var Up=class{constructor(e,a,n){let i=this,r=!1,s=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=a,this.onError=n,this.abortController=new AbortController,this.itemStart=function(d){o++,r===!1&&i.onStart!==void 0&&i.onStart(d,s,o),r=!0},this.itemEnd=function(d){s++,i.onProgress!==void 0&&i.onProgress(d,s,o),s===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(d){i.onError!==void 0&&i.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return u.push(d,h),this},this.removeHandler=function(d){let h=u.indexOf(d);return h!==-1&&u.splice(h,2),this},this.getHandler=function(d){for(let h=0,f=u.length;h<f;h+=2){let p=u[h],v=u[h+1];if(p.global&&(p.lastIndex=0),p.test(d))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},zC=new Up,Op=class{constructor(e){this.manager=e!==void 0?e:zC,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,a){let n=this;return new Promise(function(i,r){n.load(e,i,a,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Op.DEFAULT_MATERIAL_NAME="__DEFAULT";var vd=class extends Oa{constructor(e,a=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=a}dispose(){}copy(e,a){return super.copy(e,a),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let a=super.toJSON(e);return a.object.color=this.color.getHex(),a.object.intensity=this.intensity,this.groundColor!==void 0&&(a.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(a.object.distance=this.distance),this.angle!==void 0&&(a.object.angle=this.angle),this.decay!==void 0&&(a.object.decay=this.decay),this.penumbra!==void 0&&(a.object.penumbra=this.penumbra),this.shadow!==void 0&&(a.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(a.object.target=this.target.uuid),a}};var Ov=new Kt,YT=new ee,ZT=new ee,Bp=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new eu,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let a=this.camera,n=this.matrix;YT.setFromMatrixPosition(e.matrixWorld),a.position.copy(YT),ZT.setFromMatrixPosition(e.target.matrixWorld),a.lookAt(ZT),a.updateMatrixWorld(),Ov.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ov,a.coordinateSystem,a.reversedDepth),a.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ov)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var KT=new Kt,Kc=new ee,Bv=new ee,Gv=class extends Bp{constructor(){super(new Ua(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ct(4,2),this._viewportCount=6,this._viewports=[new Rt(2,1,1,1),new Rt(0,1,1,1),new Rt(3,1,1,1),new Rt(1,1,1,1),new Rt(3,0,1,1),new Rt(1,0,1,1)],this._cubeDirections=[new ee(1,0,0),new ee(-1,0,0),new ee(0,0,1),new ee(0,0,-1),new ee(0,1,0),new ee(0,-1,0)],this._cubeUps=[new ee(0,1,0),new ee(0,1,0),new ee(0,1,0),new ee(0,1,0),new ee(0,0,1),new ee(0,0,-1)]}updateMatrices(e,a=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Kc.setFromMatrixPosition(e.matrixWorld),n.position.copy(Kc),Bv.copy(n.position),Bv.add(this._cubeDirections[a]),n.up.copy(this._cubeUps[a]),n.lookAt(Bv),n.updateMatrixWorld(),i.makeTranslation(-Kc.x,-Kc.y,-Kc.z),KT.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(KT,n.coordinateSystem,n.reversedDepth)}},Ss=class extends vd{constructor(e,a,n=0,i=2){super(e,a),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Gv}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,a){return super.copy(e,a),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},yd=class extends rd{constructor(e=-1,a=1,n=1,i=-1,r=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=a,this.top=n,this.bottom=i,this.near=r,this.far=s,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,a,n,i,r,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,s=n+e,o=i+a,l=i-a;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,s=r+u*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let a=super.toJSON(e);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}},qv=class extends Bp{constructor(){super(new yd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_d=class extends vd{constructor(e,a){super(e,a),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oa.DEFAULT_UP),this.updateMatrix(),this.target=new Oa,this.shadow=new qv}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Fp=class extends Ua{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var uy="\\[\\]\\.:\\/",A3=new RegExp("["+uy+"]","g"),cy="[^"+uy+"]",E3="[^"+uy.replace("\\.","")+"]",I3=/((?:WC+[\/:])*)/.source.replace("WC",cy),R3=/(WCOD+)?/.source.replace("WCOD",E3),D3=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cy),P3=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cy),N3=new RegExp("^"+I3+R3+D3+P3+"$"),U3=["material","materials","bones","map"],Xv=class{constructor(e,a,n){let i=n||Zt.parseTrackName(a);this._targetGroup=e,this._bindings=e.subscribe_(a,i)}getValue(e,a){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,a)}setValue(e,a){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,a)}bind(){let e=this._bindings;for(let a=this._targetGroup.nCachedObjects_,n=e.length;a!==n;++a)e[a].bind()}unbind(){let e=this._bindings;for(let a=this._targetGroup.nCachedObjects_,n=e.length;a!==n;++a)e[a].unbind()}},Zt=class t{constructor(e,a,n){this.path=a,this.parsedPath=n||t.parseTrackName(a),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,a,n){return e&&e.isAnimationObjectGroup?new t.Composite(e,a,n):new t(e,a,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(A3,"")}static parseTrackName(e){let a=N3.exec(e);if(a===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:a[2],objectName:a[3],objectIndex:a[4],propertyName:a[5],propertyIndex:a[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);U3.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,a){if(a===void 0||a===""||a==="."||a===-1||a===e.name||a===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(a);if(n!==void 0)return n}if(e.children){let n=function(r){for(let s=0;s<r.length;s++){let o=r[s];if(o.name===a||o.uuid===a)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,a){e[a]=this.targetObject[this.propertyName]}_getValue_array(e,a){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[a++]=n[i]}_getValue_arrayElement(e,a){e[a]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,a){this.resolvedProperty.toArray(e,a)}_setValue_direct(e,a){this.targetObject[this.propertyName]=e[a]}_setValue_direct_setNeedsUpdate(e,a){this.targetObject[this.propertyName]=e[a],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,a){this.targetObject[this.propertyName]=e[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,a){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[a++]}_setValue_array_setNeedsUpdate(e,a){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[a++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,a){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[a++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,a){this.resolvedProperty[this.propertyIndex]=e[a]}_setValue_arrayElement_setNeedsUpdate(e,a){this.resolvedProperty[this.propertyIndex]=e[a],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,a){this.resolvedProperty[this.propertyIndex]=e[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,a){this.resolvedProperty.fromArray(e,a)}_setValue_fromArray_setNeedsUpdate(e,a){this.resolvedProperty.fromArray(e,a),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,a){this.resolvedProperty.fromArray(e,a),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,a){this.bind(),this.getValue(e,a)}_setValue_unbound(e,a){this.bind(),this.setValue(e,a)}bind(){let e=this.node,a=this.parsedPath,n=a.objectName,i=a.propertyName,r=a.propertyIndex;if(e||(e=t.findNode(this.rootNode,a.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=a.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===u){u=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let s=e[i];if(s===void 0){let u=a.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=r}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Zt.Composite=Xv;Zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Zt.prototype.GetterByBindingType=[Zt.prototype._getValue_direct,Zt.prototype._getValue_array,Zt.prototype._getValue_arrayElement,Zt.prototype._getValue_toArray];Zt.prototype.SetterByBindingTypeAndVersioning=[[Zt.prototype._setValue_direct,Zt.prototype._setValue_direct_setNeedsUpdate,Zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_array,Zt.prototype._setValue_array_setNeedsUpdate,Zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_arrayElement,Zt.prototype._setValue_arrayElement_setNeedsUpdate,Zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_fromArray,Zt.prototype._setValue_fromArray_setNeedsUpdate,Zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var FF=new Float32Array(1);function dy(t,e,a,n){let i=O3(n);switch(a){case ay:return t*e;case em:return t*e/i.components*i.byteLength;case tm:return t*e/i.components*i.byteLength;case iy:return t*e*2/i.components*i.byteLength;case am:return t*e*2/i.components*i.byteLength;case ny:return t*e*3/i.components*i.byteLength;case qn:return t*e*4/i.components*i.byteLength;case nm:return t*e*4/i.components*i.byteLength;case Md:case wd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Td:case Cd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case rm:case om:return Math.max(t,16)*Math.max(e,8)/4;case im:case sm:return Math.max(t,8)*Math.max(e,8)/2;case lm:case um:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case cm:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case dm:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case fm:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case hm:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case pm:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case mm:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case gm:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case xm:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case vm:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case ym:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case _m:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case bm:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Sm:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Mm:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case wm:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Tm:case Cm:case Lm:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Am:case Em:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Im:case Rm:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function O3(t){switch(t){case oi:case jv:return{byteLength:1,components:1};case au:case $v:case nu:return{byteLength:2,components:1};case jp:case $p:return{byteLength:2,components:4};case ws:case Qp:case li:return{byteLength:4,components:1};case ey:case ty:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function c2(){let t=null,e=!1,a=null,n=null;function i(r,s){a(r,s),n=t.requestAnimationFrame(i)}return{start:function(){e!==!0&&a!==null&&(n=t.requestAnimationFrame(i),e=!0)},stop:function(){t.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){a=r},setContext:function(r){t=r}}}function F3(t){let e=new WeakMap;function a(o,l){let u=o.array,d=o.usage,h=u.byteLength,f=t.createBuffer();t.bindBuffer(l,f),t.bufferData(l,u,d),o.onUploadCallback();let p;if(u instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=t.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=t.SHORT;else if(u instanceof Uint32Array)p=t.UNSIGNED_INT;else if(u instanceof Int32Array)p=t.INT;else if(u instanceof Int8Array)p=t.BYTE;else if(u instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,u){let d=l.array,h=l.updateRanges;if(t.bindBuffer(u,o),h.length===0)t.bufferSubData(u,0,d);else{h.sort((p,v)=>p.start-v.start);let f=0;for(let p=1;p<h.length;p++){let v=h[f],_=h[p];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++f,h[f]=_)}h.length=f+1;for(let p=0,v=h.length;p<v;p++){let _=h[p];t.bufferSubData(u,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,a(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:i,remove:r,update:s}}var k3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,z3=`#ifdef USE_ALPHAHASH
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
#endif`,H3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,V3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,G3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,q3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,X3=`#ifdef USE_AOMAP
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
#endif`,W3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Y3=`#ifdef USE_BATCHING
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
#endif`,Z3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,K3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,J3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Q3=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,j3=`#ifdef USE_IRIDESCENCE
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
#endif`,$3=`#ifdef USE_BUMPMAP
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
#endif`,eD=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tD=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,aD=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,nD=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,iD=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,rD=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sD=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,oD=`#if defined( USE_COLOR_ALPHA )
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
#endif`,lD=`#define PI 3.141592653589793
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
} // validated`,uD=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cD=`vec3 transformedNormal = objectNormal;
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
#endif`,dD=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fD=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hD=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pD=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mD="gl_FragColor = linearToOutputTexel( gl_FragColor );",gD=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xD=`#ifdef USE_ENVMAP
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
#endif`,vD=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,yD=`#ifdef USE_ENVMAP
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
#endif`,_D=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bD=`#ifdef USE_ENVMAP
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
#endif`,SD=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,MD=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wD=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,TD=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,CD=`#ifdef USE_GRADIENTMAP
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
}`,LD=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,AD=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ED=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ID=`uniform bool receiveShadow;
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
#endif`,RD=`#ifdef USE_ENVMAP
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
#endif`,DD=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,PD=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ND=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,UD=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,OD=`PhysicalMaterial material;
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
#endif`,BD=`struct PhysicalMaterial {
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
}`,FD=`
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
#endif`,kD=`#if defined( RE_IndirectDiffuse )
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
#endif`,zD=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,HD=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,VD=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,GD=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qD=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,XD=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,WD=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,YD=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ZD=`#if defined( USE_POINTS_UV )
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
#endif`,KD=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,JD=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,QD=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jD=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$D=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eP=`#ifdef USE_MORPHTARGETS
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
#endif`,tP=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,aP=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nP=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,iP=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rP=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sP=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,oP=`#ifdef USE_NORMALMAP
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
#endif`,lP=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,uP=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cP=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dP=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fP=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hP=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,pP=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mP=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gP=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xP=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,vP=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yP=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_P=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,bP=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,SP=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,MP=`float getShadowMask() {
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
}`,wP=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,TP=`#ifdef USE_SKINNING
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
#endif`,CP=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,LP=`#ifdef USE_SKINNING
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
#endif`,AP=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,EP=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,IP=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,RP=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,DP=`#ifdef USE_TRANSMISSION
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
#endif`,PP=`#ifdef USE_TRANSMISSION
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
#endif`,NP=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,UP=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,OP=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,BP=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,FP=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kP=`uniform sampler2D t2D;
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
}`,zP=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,HP=`#ifdef ENVMAP_TYPE_CUBE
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
}`,VP=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,GP=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qP=`#include <common>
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
}`,XP=`#if DEPTH_PACKING == 3200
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
}`,WP=`#define DISTANCE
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
}`,YP=`#define DISTANCE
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
}`,ZP=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,KP=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,JP=`uniform float scale;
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
}`,QP=`uniform vec3 diffuse;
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
}`,jP=`#include <common>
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
}`,$P=`uniform vec3 diffuse;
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
}`,eN=`#define LAMBERT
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
}`,tN=`#define LAMBERT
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
}`,aN=`#define MATCAP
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
}`,nN=`#define MATCAP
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
}`,iN=`#define NORMAL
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
}`,rN=`#define NORMAL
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
}`,sN=`#define PHONG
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
}`,oN=`#define PHONG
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
}`,lN=`#define STANDARD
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
}`,uN=`#define STANDARD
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
}`,cN=`#define TOON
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
}`,dN=`#define TOON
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
}`,fN=`uniform float size;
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
}`,hN=`uniform vec3 diffuse;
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
}`,pN=`#include <common>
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
}`,mN=`uniform vec3 color;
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
}`,gN=`uniform float rotation;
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
}`,xN=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:k3,alphahash_pars_fragment:z3,alphamap_fragment:H3,alphamap_pars_fragment:V3,alphatest_fragment:G3,alphatest_pars_fragment:q3,aomap_fragment:X3,aomap_pars_fragment:W3,batching_pars_vertex:Y3,batching_vertex:Z3,begin_vertex:K3,beginnormal_vertex:J3,bsdfs:Q3,iridescence_fragment:j3,bumpmap_pars_fragment:$3,clipping_planes_fragment:eD,clipping_planes_pars_fragment:tD,clipping_planes_pars_vertex:aD,clipping_planes_vertex:nD,color_fragment:iD,color_pars_fragment:rD,color_pars_vertex:sD,color_vertex:oD,common:lD,cube_uv_reflection_fragment:uD,defaultnormal_vertex:cD,displacementmap_pars_vertex:dD,displacementmap_vertex:fD,emissivemap_fragment:hD,emissivemap_pars_fragment:pD,colorspace_fragment:mD,colorspace_pars_fragment:gD,envmap_fragment:xD,envmap_common_pars_fragment:vD,envmap_pars_fragment:yD,envmap_pars_vertex:_D,envmap_physical_pars_fragment:RD,envmap_vertex:bD,fog_vertex:SD,fog_pars_vertex:MD,fog_fragment:wD,fog_pars_fragment:TD,gradientmap_pars_fragment:CD,lightmap_pars_fragment:LD,lights_lambert_fragment:AD,lights_lambert_pars_fragment:ED,lights_pars_begin:ID,lights_toon_fragment:DD,lights_toon_pars_fragment:PD,lights_phong_fragment:ND,lights_phong_pars_fragment:UD,lights_physical_fragment:OD,lights_physical_pars_fragment:BD,lights_fragment_begin:FD,lights_fragment_maps:kD,lights_fragment_end:zD,logdepthbuf_fragment:HD,logdepthbuf_pars_fragment:VD,logdepthbuf_pars_vertex:GD,logdepthbuf_vertex:qD,map_fragment:XD,map_pars_fragment:WD,map_particle_fragment:YD,map_particle_pars_fragment:ZD,metalnessmap_fragment:KD,metalnessmap_pars_fragment:JD,morphinstance_vertex:QD,morphcolor_vertex:jD,morphnormal_vertex:$D,morphtarget_pars_vertex:eP,morphtarget_vertex:tP,normal_fragment_begin:aP,normal_fragment_maps:nP,normal_pars_fragment:iP,normal_pars_vertex:rP,normal_vertex:sP,normalmap_pars_fragment:oP,clearcoat_normal_fragment_begin:lP,clearcoat_normal_fragment_maps:uP,clearcoat_pars_fragment:cP,iridescence_pars_fragment:dP,opaque_fragment:fP,packing:hP,premultiplied_alpha_fragment:pP,project_vertex:mP,dithering_fragment:gP,dithering_pars_fragment:xP,roughnessmap_fragment:vP,roughnessmap_pars_fragment:yP,shadowmap_pars_fragment:_P,shadowmap_pars_vertex:bP,shadowmap_vertex:SP,shadowmask_pars_fragment:MP,skinbase_vertex:wP,skinning_pars_vertex:TP,skinning_vertex:CP,skinnormal_vertex:LP,specularmap_fragment:AP,specularmap_pars_fragment:EP,tonemapping_fragment:IP,tonemapping_pars_fragment:RP,transmission_fragment:DP,transmission_pars_fragment:PP,uv_pars_fragment:NP,uv_pars_vertex:UP,uv_vertex:OP,worldpos_vertex:BP,background_vert:FP,background_frag:kP,backgroundCube_vert:zP,backgroundCube_frag:HP,cube_vert:VP,cube_frag:GP,depth_vert:qP,depth_frag:XP,distanceRGBA_vert:WP,distanceRGBA_frag:YP,equirect_vert:ZP,equirect_frag:KP,linedashed_vert:JP,linedashed_frag:QP,meshbasic_vert:jP,meshbasic_frag:$P,meshlambert_vert:eN,meshlambert_frag:tN,meshmatcap_vert:aN,meshmatcap_frag:nN,meshnormal_vert:iN,meshnormal_frag:rN,meshphong_vert:sN,meshphong_frag:oN,meshphysical_vert:lN,meshphysical_frag:uN,meshtoon_vert:cN,meshtoon_frag:dN,points_vert:fN,points_frag:hN,shadow_vert:pN,shadow_frag:mN,sprite_vert:gN,sprite_frag:xN},He={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new rt}},envmap:{envMap:{value:null},envMapRotation:{value:new rt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new rt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new rt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new rt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new rt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new rt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new rt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new rt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new rt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0},uvTransform:{value:new rt}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new rt},alphaMap:{value:null},alphaMapTransform:{value:new rt},alphaTest:{value:0}}},Bi={basic:{uniforms:Wa([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:Wa([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new nt(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:Wa([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:Wa([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:Wa([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new nt(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:Wa([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:Wa([He.points,He.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:Wa([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:Wa([He.common,He.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:Wa([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:Wa([He.sprite,He.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new rt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new rt}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:Wa([He.common,He.displacementmap,{referencePosition:{value:new ee},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:Wa([He.lights,He.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Bi.physical={uniforms:Wa([Bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new rt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new rt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new rt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new rt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new rt},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new rt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new rt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new rt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new rt},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new rt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new rt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new rt}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var Pm={r:0,b:0,g:0},bo=new Vn,vN=new Kt;function yN(t,e,a,n,i,r,s){let o=new nt(0),l=r===!0?0:1,u,d,h=null,f=0,p=null;function v(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?a:e).get(y)),y}function _(x){let y=!1,C=v(x);C===null?c(o,l):C&&C.isColor&&(c(C,1),y=!0);let A=t.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function g(x,y){let C=v(y);C&&(C.isCubeTexture||C.mapping===bd)?(d===void 0&&(d=new Ut(new ys(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:_o(Bi.backgroundCube.uniforms),vertexShader:Bi.backgroundCube.vertexShader,fragmentShader:Bi.backgroundCube.fragmentShader,side:Ba,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(A,E,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),bo.copy(y.backgroundRotation),bo.x*=-1,bo.y*=-1,bo.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(bo.y*=-1,bo.z*=-1),d.material.uniforms.envMap.value=C,d.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(vN.makeRotationFromEuler(bo)),d.material.toneMapped=yt.getTransfer(C.colorSpace)!==Dt,(h!==C||f!==C.version||p!==t.toneMapping)&&(d.material.needsUpdate=!0,h=C,f=C.version,p=t.toneMapping),d.layers.enableAll(),x.unshift(d,d.geometry,d.material,0,0,null)):C&&C.isTexture&&(u===void 0&&(u=new Ut(new fd(2,2),new si({name:"BackgroundMaterial",uniforms:_o(Bi.background.uniforms),vertexShader:Bi.background.vertexShader,fragmentShader:Bi.background.fragmentShader,side:fr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(u)),u.material.uniforms.t2D.value=C,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.toneMapped=yt.getTransfer(C.colorSpace)!==Dt,C.matrixAutoUpdate===!0&&C.updateMatrix(),u.material.uniforms.uvTransform.value.copy(C.matrix),(h!==C||f!==C.version||p!==t.toneMapping)&&(u.material.needsUpdate=!0,h=C,f=C.version,p=t.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null))}function c(x,y){x.getRGB(Pm,ly(t)),n.buffers.color.setClear(Pm.r,Pm.g,Pm.b,y,s)}function m(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,y=1){o.set(x),l=y,c(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,c(o,l)},render:_,addToRenderList:g,dispose:m}}function _N(t,e){let a=t.getParameter(t.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,s=!1;function o(S,I,U,te,le){let W=!1,ne=h(te,U,I);r!==ne&&(r=ne,u(r.object)),W=p(S,te,U,le),W&&v(S,te,U,le),le!==null&&e.update(le,t.ELEMENT_ARRAY_BUFFER),(W||s)&&(s=!1,y(S,I,U,te),le!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(le).buffer))}function l(){return t.createVertexArray()}function u(S){return t.bindVertexArray(S)}function d(S){return t.deleteVertexArray(S)}function h(S,I,U){let te=U.wireframe===!0,le=n[S.id];le===void 0&&(le={},n[S.id]=le);let W=le[I.id];W===void 0&&(W={},le[I.id]=W);let ne=W[te];return ne===void 0&&(ne=f(l()),W[te]=ne),ne}function f(S){let I=[],U=[],te=[];for(let le=0;le<a;le++)I[le]=0,U[le]=0,te[le]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:U,attributeDivisors:te,object:S,attributes:{},index:null}}function p(S,I,U,te){let le=r.attributes,W=I.attributes,ne=0,ge=U.getAttributes();for(let Y in ge)if(ge[Y].location>=0){let ie=le[Y],Le=W[Y];if(Le===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(Le=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(Le=S.instanceColor)),ie===void 0||ie.attribute!==Le||Le&&ie.data!==Le.data)return!0;ne++}return r.attributesNum!==ne||r.index!==te}function v(S,I,U,te){let le={},W=I.attributes,ne=0,ge=U.getAttributes();for(let Y in ge)if(ge[Y].location>=0){let ie=W[Y];ie===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(ie=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(ie=S.instanceColor));let Le={};Le.attribute=ie,ie&&ie.data&&(Le.data=ie.data),le[Y]=Le,ne++}r.attributes=le,r.attributesNum=ne,r.index=te}function _(){let S=r.newAttributes;for(let I=0,U=S.length;I<U;I++)S[I]=0}function g(S){c(S,0)}function c(S,I){let U=r.newAttributes,te=r.enabledAttributes,le=r.attributeDivisors;U[S]=1,te[S]===0&&(t.enableVertexAttribArray(S),te[S]=1),le[S]!==I&&(t.vertexAttribDivisor(S,I),le[S]=I)}function m(){let S=r.newAttributes,I=r.enabledAttributes;for(let U=0,te=I.length;U<te;U++)I[U]!==S[U]&&(t.disableVertexAttribArray(U),I[U]=0)}function x(S,I,U,te,le,W,ne){ne===!0?t.vertexAttribIPointer(S,I,U,le,W):t.vertexAttribPointer(S,I,U,te,le,W)}function y(S,I,U,te){_();let le=te.attributes,W=U.getAttributes(),ne=I.defaultAttributeValues;for(let ge in W){let Y=W[ge];if(Y.location>=0){let de=le[ge];if(de===void 0&&(ge==="instanceMatrix"&&S.instanceMatrix&&(de=S.instanceMatrix),ge==="instanceColor"&&S.instanceColor&&(de=S.instanceColor)),de!==void 0){let ie=de.normalized,Le=de.itemSize,xe=e.get(de);if(xe===void 0)continue;let Re=xe.buffer,ve=xe.type,me=xe.bytesPerElement,$=ve===t.INT||ve===t.UNSIGNED_INT||de.gpuType===Qp;if(de.isInterleavedBufferAttribute){let T=de.data,_e=T.stride,z=de.offset;if(T.isInstancedInterleavedBuffer){for(let be=0;be<Y.locationSize;be++)c(Y.location+be,T.meshPerAttribute);S.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=T.meshPerAttribute*T.count)}else for(let be=0;be<Y.locationSize;be++)g(Y.location+be);t.bindBuffer(t.ARRAY_BUFFER,Re);for(let be=0;be<Y.locationSize;be++)x(Y.location+be,Le/Y.locationSize,ve,ie,_e*me,(z+Le/Y.locationSize*be)*me,$)}else{if(de.isInstancedBufferAttribute){for(let T=0;T<Y.locationSize;T++)c(Y.location+T,de.meshPerAttribute);S.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let T=0;T<Y.locationSize;T++)g(Y.location+T);t.bindBuffer(t.ARRAY_BUFFER,Re);for(let T=0;T<Y.locationSize;T++)x(Y.location+T,Le/Y.locationSize,ve,ie,Le*me,Le/Y.locationSize*T*me,$)}}else if(ne!==void 0){let ie=ne[ge];if(ie!==void 0)switch(ie.length){case 2:t.vertexAttrib2fv(Y.location,ie);break;case 3:t.vertexAttrib3fv(Y.location,ie);break;case 4:t.vertexAttrib4fv(Y.location,ie);break;default:t.vertexAttrib1fv(Y.location,ie)}}}}m()}function C(){D();for(let S in n){let I=n[S];for(let U in I){let te=I[U];for(let le in te)d(te[le].object),delete te[le];delete I[U]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;let I=n[S.id];for(let U in I){let te=I[U];for(let le in te)d(te[le].object),delete te[le];delete I[U]}delete n[S.id]}function E(S){for(let I in n){let U=n[I];if(U[S.id]===void 0)continue;let te=U[S.id];for(let le in te)d(te[le].object),delete te[le];delete U[S.id]}}function D(){w(),s=!0,r!==i&&(r=i,u(r.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:D,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:E,initAttributes:_,enableAttribute:g,disableUnusedAttributes:m}}function bN(t,e,a){let n;function i(u){n=u}function r(u,d){t.drawArrays(n,u,d),a.update(d,n,1)}function s(u,d,h){h!==0&&(t.drawArraysInstanced(n,u,d,h),a.update(d,n,h))}function o(u,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,d,0,h);let p=0;for(let v=0;v<h;v++)p+=d[v];a.update(p,n,1)}function l(u,d,h,f){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<u.length;v++)s(u[v],d[v],f[v]);else{p.multiDrawArraysInstancedWEBGL(n,u,0,d,0,f,0,h);let v=0;for(let _=0;_<h;_++)v+=d[_]*f[_];a.update(v,n,1)}}this.setMode=i,this.render=r,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function SN(t,e,a,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function s(E){return!(E!==qn&&n.convert(E)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let D=E===nu&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==oi&&n.convert(E)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==li&&!D)}function l(E){if(E==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=a.precision!==void 0?a.precision:"highp",d=l(u);d!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",d,"instead."),u=d);let h=a.logarithmicDepthBuffer===!0,f=a.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),c=t.getParameter(t.MAX_VERTEX_ATTRIBS),m=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),x=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),C=v>0,A=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:g,maxAttributes:c,maxVertexUniforms:m,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:C,maxSamples:A}}function MN(t){let e=this,a=null,n=0,i=!1,r=!1,s=new Ri,o=new rt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||i;return i=f,n=h.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){a=d(h,f,0)},this.setState=function(h,f,p){let v=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,c=t.get(h);if(!i||v===null||v.length===0||r&&!g)r?d(null):u();else{let m=r?0:n,x=m*4,y=c.clippingState||null;l.value=y,y=d(v,f,x,p);for(let C=0;C!==x;++C)y[C]=a[C];c.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=m}};function u(){l.value!==a&&(l.value=a,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,f,p,v){let _=h!==null?h.length:0,g=null;if(_!==0){if(g=l.value,v!==!0||g===null){let c=p+_*4,m=f.matrixWorldInverse;o.getNormalMatrix(m),(g===null||g.length<c)&&(g=new Float32Array(c));for(let x=0,y=p;x!==_;++x,y+=4)s.copy(h[x]).applyMatrix4(m,o),s.normal.toArray(g,y),g[y+3]=s.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function wN(t){let e=new WeakMap;function a(s,o){return o===Zp?s.mapping=vo:o===Kp&&(s.mapping=yo),s}function n(s){if(s&&s.isTexture){let o=s.mapping;if(o===Zp||o===Kp)if(e.has(s)){let l=e.get(s).texture;return a(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let u=new Mp(l.height);return u.fromEquirectangularTexture(t,s),e.set(s,u),s.addEventListener("dispose",i),a(u.texture,s.mapping)}else return null}}return s}function i(s){let o=s.target;o.removeEventListener("dispose",i);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ou=4,HC=[.125,.215,.35,.446,.526,.582],wo=20,fy=new yd,VC=new nt,hy=null,py=0,my=0,gy=!1,Mo=(1+Math.sqrt(5))/2,su=1/Mo,GC=[new ee(-Mo,su,0),new ee(Mo,su,0),new ee(-su,0,Mo),new ee(su,0,Mo),new ee(0,Mo,-su),new ee(0,Mo,su),new ee(-1,1,-1),new ee(1,1,-1),new ee(-1,1,1),new ee(1,1,1)],TN=new ee,uu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,a=0,n=.1,i=100,r={}){let{size:s=256,position:o=TN}=r;hy=this._renderer.getRenderTarget(),py=this._renderer.getActiveCubeFace(),my=this._renderer.getActiveMipmapLevel(),gy=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),a>0&&this._blur(l,0,0,a),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,a=null){return this._fromTexture(e,a)}fromCubemap(e,a=null){return this._fromTexture(e,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=WC(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=XC(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(hy,py,my),this._renderer.xr.enabled=gy,e.scissorTest=!1,Nm(e,0,0,e.width,e.height)}_fromTexture(e,a){e.mapping===vo||e.mapping===yo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),hy=this._renderer.getRenderTarget(),py=this._renderer.getActiveCubeFace(),my=this._renderer.getActiveMipmapLevel(),gy=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=a||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),a=4*this._cubeSize,n={magFilter:ri,minFilter:ri,generateMipmaps:!1,type:nu,format:qn,colorSpace:mo,depthBuffer:!1},i=qC(e,a,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==a){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qC(e,a,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=CN(r)),this._blurMaterial=LN(r,e,a)}return i}_compileMaterial(e){let a=new Ut(this._lodPlanes[0],e);this._renderer.compile(a,fy)}_sceneToCubeUV(e,a,n,i,r){let l=new Ua(90,1,a,n),u=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(VC),h.toneMapping=xr,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));let _=new ad({name:"PMREM.Background",side:Ba,depthWrite:!1,depthTest:!1}),g=new Ut(new ys,_),c=!1,m=e.background;m?m.isColor&&(_.color.copy(m),e.background=null,c=!0):(_.color.copy(VC),c=!0);for(let x=0;x<6;x++){let y=x%3;y===0?(l.up.set(0,u[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+d[x],r.y,r.z)):y===1?(l.up.set(0,0,u[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+d[x],r.z)):(l.up.set(0,u[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+d[x]));let C=this._cubeSize;Nm(i,y*C,x>2?C:0,C,C),h.setRenderTarget(i),c&&h.render(g,l),h.render(e,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=p,h.autoClear=f,e.background=m}_textureToCubeUV(e,a){let n=this._renderer,i=e.mapping===vo||e.mapping===yo;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=WC()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=XC());let r=i?this._cubemapMaterial:this._equirectMaterial,s=new Ut(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Nm(a,0,0,3*l,2*l),n.setRenderTarget(a),n.render(s,fy)}_applyPMREM(e){let a=this._renderer,n=a.autoClear;a.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let s=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=GC[(i-r-1)%GC.length];this._blur(e,r-1,r,s,o)}a.autoClear=n}_blur(e,a,n,i,r){let s=this._pingPongRenderTarget;this._halfBlur(e,s,a,n,i,"latitudinal",r),this._halfBlur(s,e,n,n,i,"longitudinal",r)}_halfBlur(e,a,n,i,r,s,o){let l=this._renderer,u=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,h=new Ut(this._lodPlanes[i],u),f=u.uniforms,p=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*wo-1),_=r/v,g=isFinite(r)?1+Math.floor(d*_):wo;g>wo&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${wo}`);let c=[],m=0;for(let E=0;E<wo;++E){let D=E/_,w=Math.exp(-D*D/2);c.push(w),E===0?m+=w:E<g&&(m+=2*w)}for(let E=0;E<c.length;E++)c[E]=c[E]/m;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=c,f.latitudinal.value=s==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:x}=this;f.dTheta.value=v,f.mipInt.value=x-n;let y=this._sizeLods[i],C=3*y*(i>x-ou?i-x+ou:0),A=4*(this._cubeSize-y);Nm(a,C,A,3*y,2*y),l.setRenderTarget(a),l.render(h,fy)}};function CN(t){let e=[],a=[],n=[],i=t,r=t-ou+1+HC.length;for(let s=0;s<r;s++){let o=Math.pow(2,i);a.push(o);let l=1/o;s>t-ou?l=HC[s-t+ou-1]:s===0&&(l=0),n.push(l);let u=1/(o-2),d=-u,h=1+u,f=[d,d,h,d,h,h,d,d,h,h,d,h],p=6,v=6,_=3,g=2,c=1,m=new Float32Array(_*v*p),x=new Float32Array(g*v*p),y=new Float32Array(c*v*p);for(let A=0;A<p;A++){let E=A%3*2/3-1,D=A>2?0:-1,w=[E,D,0,E+2/3,D,0,E+2/3,D+1,0,E,D,0,E+2/3,D+1,0,E,D+1,0];m.set(w,_*v*A),x.set(f,g*v*A);let S=[A,A,A,A,A,A];y.set(S,c*v*A)}let C=new Gn;C.setAttribute("position",new cn(m,_)),C.setAttribute("uv",new cn(x,g)),C.setAttribute("faceIndex",new cn(y,c)),e.push(C),i>ou&&i--}return{lodPlanes:e,sizeLods:a,sigmas:n}}function qC(t,e,a){let n=new Di(t,e,a);return n.texture.mapping=bd,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Nm(t,e,a,n,i){t.viewport.set(e,a,n,i),t.scissor.set(e,a,n,i)}function LN(t,e,a){let n=new Float32Array(wo),i=new ee(0,1,0);return new si({name:"SphericalGaussianBlur",defines:{n:wo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Cy(),fragmentShader:`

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
		`,blending:gr,depthTest:!1,depthWrite:!1})}function XC(){return new si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cy(),fragmentShader:`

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
		`,blending:gr,depthTest:!1,depthWrite:!1})}function WC(){return new si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cy(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gr,depthTest:!1,depthWrite:!1})}function Cy(){return`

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
	`}function AN(t){let e=new WeakMap,a=null;function n(o){if(o&&o.isTexture){let l=o.mapping,u=l===Zp||l===Kp,d=l===vo||l===yo;if(u||d){let h=e.get(o),f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return a===null&&(a=new uu(t)),h=u?a.fromEquirectangular(o,h):a.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let p=o.image;return u&&p&&p.height>0||d&&p&&i(p)?(a===null&&(a=new uu(t)),h=u?a.fromEquirectangular(o):a.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function i(o){let l=0,u=6;for(let d=0;d<u;d++)o[d]!==void 0&&l++;return l===u}function r(o){let l=o.target;l.removeEventListener("dispose",r);let u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function s(){e=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:n,dispose:s}}function EN(t){let e={};function a(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=t.getExtension(n)}return e[n]=i,i}return{has:function(n){return a(n)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(n){let i=a(n);return i===null&&Ql("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function IN(t,e,a,n){let i={},r=new WeakMap;function s(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let v in f.attributes)e.remove(f.attributes[v]);f.removeEventListener("dispose",s),delete i[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,a.memory.geometries--}function o(h,f){return i[f.id]===!0||(f.addEventListener("dispose",s),i[f.id]=!0,a.memory.geometries++),f}function l(h){let f=h.attributes;for(let p in f)e.update(f[p],t.ARRAY_BUFFER)}function u(h){let f=[],p=h.index,v=h.attributes.position,_=0;if(p!==null){let m=p.array;_=p.version;for(let x=0,y=m.length;x<y;x+=3){let C=m[x+0],A=m[x+1],E=m[x+2];f.push(C,A,A,E,E,C)}}else if(v!==void 0){let m=v.array;_=v.version;for(let x=0,y=m.length/3-1;x<y;x+=3){let C=x+0,A=x+1,E=x+2;f.push(C,A,A,E,E,C)}}else return;let g=new(oy(f)?id:nd)(f,1);g.version=_;let c=r.get(h);c&&e.remove(c),r.set(h,g)}function d(h){let f=r.get(h);if(f){let p=h.index;p!==null&&f.version<p.version&&u(h)}else u(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:d}}function RN(t,e,a){let n;function i(f){n=f}let r,s;function o(f){r=f.type,s=f.bytesPerElement}function l(f,p){t.drawElements(n,p,r,f*s),a.update(p,n,1)}function u(f,p,v){v!==0&&(t.drawElementsInstanced(n,p,r,f*s,v),a.update(p,n,v))}function d(f,p,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,v);let g=0;for(let c=0;c<v;c++)g+=p[c];a.update(g,n,1)}function h(f,p,v,_){if(v===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let c=0;c<f.length;c++)u(f[c]/s,p[c],_[c]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,_,0,v);let c=0;for(let m=0;m<v;m++)c+=p[m]*_[m];a.update(c,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function DN(t){let e={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,s,o){switch(a.calls++,s){case t.TRIANGLES:a.triangles+=o*(r/3);break;case t.LINES:a.lines+=o*(r/2);break;case t.LINE_STRIP:a.lines+=o*(r-1);break;case t.LINE_LOOP:a.lines+=o*r;break;case t.POINTS:a.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function i(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:e,render:a,programs:null,autoReset:!0,reset:i,update:n}}function PN(t,e,a){let n=new WeakMap,i=new Rt;function r(s,o,l){let u=s.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0,f=n.get(o);if(f===void 0||f.count!==h){let w=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],x=0;p===!0&&(x=1),v===!0&&(x=2),_===!0&&(x=3);let y=o.attributes.position.count*x,C=1;y>e.maxTextureSize&&(C=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let A=new Float32Array(y*C*4*h),E=new ed(A,y,C,h);E.type=li,E.needsUpdate=!0;let D=x*4;for(let S=0;S<h;S++){let I=g[S],U=c[S],te=m[S],le=y*C*4*S;for(let W=0;W<I.count;W++){let ne=W*D;p===!0&&(i.fromBufferAttribute(I,W),A[le+ne+0]=i.x,A[le+ne+1]=i.y,A[le+ne+2]=i.z,A[le+ne+3]=0),v===!0&&(i.fromBufferAttribute(U,W),A[le+ne+4]=i.x,A[le+ne+5]=i.y,A[le+ne+6]=i.z,A[le+ne+7]=0),_===!0&&(i.fromBufferAttribute(te,W),A[le+ne+8]=i.x,A[le+ne+9]=i.y,A[le+ne+10]=i.z,A[le+ne+11]=te.itemSize===4?i.w:1)}}f={count:h,texture:E,size:new ct(y,C)},n.set(o,f),o.addEventListener("dispose",w)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",s.morphTexture,a);else{let p=0;for(let _=0;_<u.length;_++)p+=u[_];let v=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(t,"morphTargetBaseInfluence",v),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",f.texture,a),l.getUniforms().setValue(t,"morphTargetsTextureSize",f.size)}return{update:r}}function NN(t,e,a,n){let i=new WeakMap;function r(l){let u=n.render.frame,d=l.geometry,h=e.get(l,d);if(i.get(h)!==u&&(e.update(h),i.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==u&&(a.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&a.update(l.instanceColor,t.ARRAY_BUFFER),i.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==u&&(f.update(),i.set(f,u))}return h}function s(){i=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),a.remove(u.instanceMatrix),u.instanceColor!==null&&a.remove(u.instanceColor)}return{update:r,dispose:s}}var d2=new fn,YC=new ud(1,1),f2=new ed,h2=new _p,p2=new sd,ZC=[],KC=[],JC=new Float32Array(16),QC=new Float32Array(9),jC=new Float32Array(4);function cu(t,e,a){let n=t[0];if(n<=0||n>0)return t;let i=e*a,r=ZC[i];if(r===void 0&&(r=new Float32Array(i),ZC[i]=r),e!==0){n.toArray(r,0);for(let s=1,o=0;s!==e;++s)o+=a,t[s].toArray(r,o)}return r}function xa(t,e){if(t.length!==e.length)return!1;for(let a=0,n=t.length;a<n;a++)if(t[a]!==e[a])return!1;return!0}function va(t,e){for(let a=0,n=e.length;a<n;a++)t[a]=e[a]}function Bm(t,e){let a=KC[e];a===void 0&&(a=new Int32Array(e),KC[e]=a);for(let n=0;n!==e;++n)a[n]=t.allocateTextureUnit();return a}function UN(t,e){let a=this.cache;a[0]!==e&&(t.uniform1f(this.addr,e),a[0]=e)}function ON(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(xa(a,e))return;t.uniform2fv(this.addr,e),va(a,e)}}function BN(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else if(e.r!==void 0)(a[0]!==e.r||a[1]!==e.g||a[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),a[0]=e.r,a[1]=e.g,a[2]=e.b);else{if(xa(a,e))return;t.uniform3fv(this.addr,e),va(a,e)}}function FN(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(xa(a,e))return;t.uniform4fv(this.addr,e),va(a,e)}}function kN(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(xa(a,e))return;t.uniformMatrix2fv(this.addr,!1,e),va(a,e)}else{if(xa(a,n))return;jC.set(n),t.uniformMatrix2fv(this.addr,!1,jC),va(a,n)}}function zN(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(xa(a,e))return;t.uniformMatrix3fv(this.addr,!1,e),va(a,e)}else{if(xa(a,n))return;QC.set(n),t.uniformMatrix3fv(this.addr,!1,QC),va(a,n)}}function HN(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(xa(a,e))return;t.uniformMatrix4fv(this.addr,!1,e),va(a,e)}else{if(xa(a,n))return;JC.set(n),t.uniformMatrix4fv(this.addr,!1,JC),va(a,n)}}function VN(t,e){let a=this.cache;a[0]!==e&&(t.uniform1i(this.addr,e),a[0]=e)}function GN(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(xa(a,e))return;t.uniform2iv(this.addr,e),va(a,e)}}function qN(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(xa(a,e))return;t.uniform3iv(this.addr,e),va(a,e)}}function XN(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(xa(a,e))return;t.uniform4iv(this.addr,e),va(a,e)}}function WN(t,e){let a=this.cache;a[0]!==e&&(t.uniform1ui(this.addr,e),a[0]=e)}function YN(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(xa(a,e))return;t.uniform2uiv(this.addr,e),va(a,e)}}function ZN(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(xa(a,e))return;t.uniform3uiv(this.addr,e),va(a,e)}}function KN(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(xa(a,e))return;t.uniform4uiv(this.addr,e),va(a,e)}}function JN(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i);let r;this.type===t.SAMPLER_2D_SHADOW?(YC.compareFunction=ry,r=YC):r=d2,a.setTexture2D(e||r,i)}function QN(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),a.setTexture3D(e||h2,i)}function jN(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),a.setTextureCube(e||p2,i)}function $N(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),a.setTexture2DArray(e||f2,i)}function eU(t){switch(t){case 5126:return UN;case 35664:return ON;case 35665:return BN;case 35666:return FN;case 35674:return kN;case 35675:return zN;case 35676:return HN;case 5124:case 35670:return VN;case 35667:case 35671:return GN;case 35668:case 35672:return qN;case 35669:case 35673:return XN;case 5125:return WN;case 36294:return YN;case 36295:return ZN;case 36296:return KN;case 35678:case 36198:case 36298:case 36306:case 35682:return JN;case 35679:case 36299:case 36307:return QN;case 35680:case 36300:case 36308:case 36293:return jN;case 36289:case 36303:case 36311:case 36292:return $N}}function tU(t,e){t.uniform1fv(this.addr,e)}function aU(t,e){let a=cu(e,this.size,2);t.uniform2fv(this.addr,a)}function nU(t,e){let a=cu(e,this.size,3);t.uniform3fv(this.addr,a)}function iU(t,e){let a=cu(e,this.size,4);t.uniform4fv(this.addr,a)}function rU(t,e){let a=cu(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,a)}function sU(t,e){let a=cu(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,a)}function oU(t,e){let a=cu(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,a)}function lU(t,e){t.uniform1iv(this.addr,e)}function uU(t,e){t.uniform2iv(this.addr,e)}function cU(t,e){t.uniform3iv(this.addr,e)}function dU(t,e){t.uniform4iv(this.addr,e)}function fU(t,e){t.uniform1uiv(this.addr,e)}function hU(t,e){t.uniform2uiv(this.addr,e)}function pU(t,e){t.uniform3uiv(this.addr,e)}function mU(t,e){t.uniform4uiv(this.addr,e)}function gU(t,e,a){let n=this.cache,i=e.length,r=Bm(a,i);xa(n,r)||(t.uniform1iv(this.addr,r),va(n,r));for(let s=0;s!==i;++s)a.setTexture2D(e[s]||d2,r[s])}function xU(t,e,a){let n=this.cache,i=e.length,r=Bm(a,i);xa(n,r)||(t.uniform1iv(this.addr,r),va(n,r));for(let s=0;s!==i;++s)a.setTexture3D(e[s]||h2,r[s])}function vU(t,e,a){let n=this.cache,i=e.length,r=Bm(a,i);xa(n,r)||(t.uniform1iv(this.addr,r),va(n,r));for(let s=0;s!==i;++s)a.setTextureCube(e[s]||p2,r[s])}function yU(t,e,a){let n=this.cache,i=e.length,r=Bm(a,i);xa(n,r)||(t.uniform1iv(this.addr,r),va(n,r));for(let s=0;s!==i;++s)a.setTexture2DArray(e[s]||f2,r[s])}function _U(t){switch(t){case 5126:return tU;case 35664:return aU;case 35665:return nU;case 35666:return iU;case 35674:return rU;case 35675:return sU;case 35676:return oU;case 5124:case 35670:return lU;case 35667:case 35671:return uU;case 35668:case 35672:return cU;case 35669:case 35673:return dU;case 5125:return fU;case 36294:return hU;case 36295:return pU;case 36296:return mU;case 35678:case 36198:case 36298:case 36306:case 35682:return gU;case 35679:case 36299:case 36307:return xU;case 35680:case 36300:case 36308:case 36293:return vU;case 36289:case 36303:case 36311:case 36292:return yU}}var vy=class{constructor(e,a,n){this.id=e,this.addr=n,this.cache=[],this.type=a.type,this.setValue=eU(a.type)}},yy=class{constructor(e,a,n){this.id=e,this.addr=n,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=_U(a.type)}},_y=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,a,n){let i=this.seq;for(let r=0,s=i.length;r!==s;++r){let o=i[r];o.setValue(e,a[o.id],n)}}},xy=/(\w+)(\])?(\[|\.)?/g;function $C(t,e){t.seq.push(e),t.map[e.id]=e}function bU(t,e,a){let n=t.name,i=n.length;for(xy.lastIndex=0;;){let r=xy.exec(n),s=xy.lastIndex,o=r[1],l=r[2]==="]",u=r[3];if(l&&(o=o|0),u===void 0||u==="["&&s+2===i){$C(a,u===void 0?new vy(o,t,e):new yy(o,t,e));break}else{let h=a.map[o];h===void 0&&(h=new _y(o),$C(a,h)),a=h}}}var lu=class{constructor(e,a){this.seq=[],this.map={};let n=e.getProgramParameter(a,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(a,i),s=e.getUniformLocation(a,r.name);bU(r,s,this)}}setValue(e,a,n,i){let r=this.map[a];r!==void 0&&r.setValue(e,n,i)}setOptional(e,a,n){let i=a[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,a,n,i){for(let r=0,s=a.length;r!==s;++r){let o=a[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,a){let n=[];for(let i=0,r=e.length;i!==r;++i){let s=e[i];s.id in a&&n.push(s)}return n}};function e2(t,e,a){let n=t.createShader(e);return t.shaderSource(n,a),t.compileShader(n),n}var SU=37297,MU=0;function wU(t,e){let a=t.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,a.length);for(let s=i;s<r;s++){let o=s+1;n.push(`${o===e?">":" "} ${o}: ${a[s]}`)}return n.join(`
`)}var t2=new rt;function TU(t){yt._getMatrix(t2,yt.workingColorSpace,t);let e=`mat3( ${t2.elements.map(a=>a.toFixed(4))} )`;switch(yt.getTransfer(t)){case Qc:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function a2(t,e,a){let n=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return a.toUpperCase()+`

`+r+`

`+wU(t.getShaderSource(e),o)}else return r}function CU(t,e){let a=TU(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}function LU(t,e){let a;switch(e){case yC:a="Linear";break;case _C:a="Reinhard";break;case bC:a="Cineon";break;case Yp:a="ACESFilmic";break;case MC:a="AgX";break;case wC:a="Neutral";break;case SC:a="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),a="Linear"}return"vec3 "+t+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}var Um=new ee;function AU(){yt.getLuminanceCoefficients(Um);let t=Um.x.toFixed(4),e=Um.y.toFixed(4),a=Um.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function EU(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ad).join(`
`)}function IU(t){let e=[];for(let a in t){let n=t[a];n!==!1&&e.push("#define "+a+" "+n)}return e.join(`
`)}function RU(t,e){let a={},n=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=t.getActiveAttrib(e,i),s=r.name,o=1;r.type===t.FLOAT_MAT2&&(o=2),r.type===t.FLOAT_MAT3&&(o=3),r.type===t.FLOAT_MAT4&&(o=4),a[s]={type:r.type,location:t.getAttribLocation(e,s),locationSize:o}}return a}function Ad(t){return t!==""}function n2(t,e){let a=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function i2(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var DU=/^[ \t]*#include +<([\w\d./]+)>/gm;function by(t){return t.replace(DU,NU)}var PU=new Map;function NU(t,e){let a=st[e];if(a===void 0){let n=PU.get(e);if(n!==void 0)a=st[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return by(a)}var UU=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function r2(t){return t.replace(UU,OU)}function OU(t,e,a,n){let i="";for(let r=parseInt(e);r<parseInt(a);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function s2(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function BU(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Yv?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===jT?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Ui&&(e="SHADOWMAP_TYPE_VSM"),e}function FU(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case vo:case yo:e="ENVMAP_TYPE_CUBE";break;case bd:e="ENVMAP_TYPE_CUBE_UV";break}return e}function kU(t){let e="ENVMAP_MODE_REFLECTION";return t.envMap&&t.envMapMode===yo&&(e="ENVMAP_MODE_REFRACTION"),e}function zU(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case Wp:e="ENVMAP_BLENDING_MULTIPLY";break;case xC:e="ENVMAP_BLENDING_MIX";break;case vC:e="ENVMAP_BLENDING_ADD";break}return e}function HU(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let a=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:n,maxMip:a}}function VU(t,e,a,n){let i=t.getContext(),r=a.defines,s=a.vertexShader,o=a.fragmentShader,l=BU(a),u=FU(a),d=kU(a),h=zU(a),f=HU(a),p=EU(a),v=IU(r),_=i.createProgram(),g,c,m=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(g=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,v].filter(Ad).join(`
`),g.length>0&&(g+=`
`),c=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,v].filter(Ad).join(`
`),c.length>0&&(c+=`
`)):(g=[s2(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,v,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+d:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+l:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ad).join(`
`),c=[s2(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,v,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+u:"",a.envMap?"#define "+d:"",a.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+l:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==xr?"#define TONE_MAPPING":"",a.toneMapping!==xr?st.tonemapping_pars_fragment:"",a.toneMapping!==xr?LU("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,CU("linearToOutputTexel",a.outputColorSpace),AU(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(Ad).join(`
`)),s=by(s),s=n2(s,a),s=i2(s,a),o=by(o),o=n2(o,a),o=i2(o,a),s=r2(s),o=r2(o),a.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,c=["#define varying in",a.glslVersion===sy?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===sy?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+c);let x=m+g+s,y=m+c+o,C=e2(i,i.VERTEX_SHADER,x),A=e2(i,i.FRAGMENT_SHADER,y);i.attachShader(_,C),i.attachShader(_,A),a.index0AttributeName!==void 0?i.bindAttribLocation(_,0,a.index0AttributeName):a.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function E(I){if(t.debug.checkShaderErrors){let U=i.getProgramInfoLog(_)||"",te=i.getShaderInfoLog(C)||"",le=i.getShaderInfoLog(A)||"",W=U.trim(),ne=te.trim(),ge=le.trim(),Y=!0,de=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(Y=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(i,_,C,A);else{let ie=a2(i,C,"vertex"),Le=a2(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+W+`
`+ie+`
`+Le)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(ne===""||ge==="")&&(de=!1);de&&(I.diagnostics={runnable:Y,programLog:W,vertexShader:{log:ne,prefix:g},fragmentShader:{log:ge,prefix:c}})}i.deleteShader(C),i.deleteShader(A),D=new lu(i,_),w=RU(i,_)}let D;this.getUniforms=function(){return D===void 0&&E(this),D};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let S=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(_,SU)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=MU++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=A,this}var GU=0,Sy=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let a=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(a),r=this._getShaderStage(n),s=this._getShaderCacheForMaterial(e);return s.has(i)===!1&&(s.add(i),i.usedTimes++),s.has(r)===!1&&(s.add(r),r.usedTimes++),this}remove(e){let a=this.materialCache.get(e);for(let n of a)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let a=this.materialCache,n=a.get(e);return n===void 0&&(n=new Set,a.set(e,n)),n}_getShaderStage(e){let a=this.shaderCache,n=a.get(e);return n===void 0&&(n=new My(e),a.set(e,n)),n}},My=class{constructor(e){this.id=GU++,this.code=e,this.usedTimes=0}};function qU(t,e,a,n,i,r,s){let o=new td,l=new Sy,u=new Set,d=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return u.add(w),w===0?"uv":`uv${w}`}function g(w,S,I,U,te){let le=U.fog,W=te.geometry,ne=w.isMeshStandardMaterial?U.environment:null,ge=(w.isMeshStandardMaterial?a:e).get(w.envMap||ne),Y=ge&&ge.mapping===bd?ge.image.height:null,de=v[w.type];w.precision!==null&&(p=i.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let ie=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Le=ie!==void 0?ie.length:0,xe=0;W.morphAttributes.position!==void 0&&(xe=1),W.morphAttributes.normal!==void 0&&(xe=2),W.morphAttributes.color!==void 0&&(xe=3);let Re,ve,me,$;if(de){let Xe=Bi[de];Re=Xe.vertexShader,ve=Xe.fragmentShader}else Re=w.vertexShader,ve=w.fragmentShader,l.update(w),me=l.getVertexShaderID(w),$=l.getFragmentShaderID(w);let T=t.getRenderTarget(),_e=t.state.buffers.depth.getReversed(),z=te.isInstancedMesh===!0,be=te.isBatchedMesh===!0,Ae=!!w.map,Ke=!!w.matcap,P=!!ge,we=!!w.aoMap,Ie=!!w.lightMap,De=!!w.bumpMap,Ce=!!w.normalMap,Ge=!!w.displacementMap,Te=!!w.emissiveMap,Fe=!!w.metalnessMap,Ue=!!w.roughnessMap,ze=w.anisotropy>0,N=w.clearcoat>0,b=w.dispersion>0,B=w.iridescence>0,G=w.sheen>0,ce=w.transmission>0,re=ze&&!!w.anisotropyMap,ue=N&&!!w.clearcoatMap,X=N&&!!w.clearcoatNormalMap,se=N&&!!w.clearcoatRoughnessMap,ae=B&&!!w.iridescenceMap,R=B&&!!w.iridescenceThicknessMap,fe=G&&!!w.sheenColorMap,q=G&&!!w.sheenRoughnessMap,Q=!!w.specularMap,K=!!w.specularColorMap,ye=!!w.specularIntensityMap,F=ce&&!!w.transmissionMap,O=ce&&!!w.thicknessMap,Z=!!w.gradientMap,he=!!w.alphaMap,oe=w.alphaTest>0,J=!!w.alphaHash,Ee=!!w.extensions,Be=xr;w.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Be=t.toneMapping);let qe={shaderID:de,shaderType:w.type,shaderName:w.name,vertexShader:Re,fragmentShader:ve,defines:w.defines,customVertexShaderID:me,customFragmentShaderID:$,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:be,batchingColor:be&&te._colorsTexture!==null,instancing:z,instancingColor:z&&te.instanceColor!==null,instancingMorph:z&&te.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:T===null?t.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:mo,alphaToCoverage:!!w.alphaToCoverage,map:Ae,matcap:Ke,envMap:P,envMapMode:P&&ge.mapping,envMapCubeUVHeight:Y,aoMap:we,lightMap:Ie,bumpMap:De,normalMap:Ce,displacementMap:f&&Ge,emissiveMap:Te,normalMapObjectSpace:Ce&&w.normalMapType===AC,normalMapTangentSpace:Ce&&w.normalMapType===Dm,metalnessMap:Fe,roughnessMap:Ue,anisotropy:ze,anisotropyMap:re,clearcoat:N,clearcoatMap:ue,clearcoatNormalMap:X,clearcoatRoughnessMap:se,dispersion:b,iridescence:B,iridescenceMap:ae,iridescenceThicknessMap:R,sheen:G,sheenColorMap:fe,sheenRoughnessMap:q,specularMap:Q,specularColorMap:K,specularIntensityMap:ye,transmission:ce,transmissionMap:F,thicknessMap:O,gradientMap:Z,opaque:w.transparent===!1&&w.blending===ho&&w.alphaToCoverage===!1,alphaMap:he,alphaTest:oe,alphaHash:J,combine:w.combine,mapUv:Ae&&_(w.map.channel),aoMapUv:we&&_(w.aoMap.channel),lightMapUv:Ie&&_(w.lightMap.channel),bumpMapUv:De&&_(w.bumpMap.channel),normalMapUv:Ce&&_(w.normalMap.channel),displacementMapUv:Ge&&_(w.displacementMap.channel),emissiveMapUv:Te&&_(w.emissiveMap.channel),metalnessMapUv:Fe&&_(w.metalnessMap.channel),roughnessMapUv:Ue&&_(w.roughnessMap.channel),anisotropyMapUv:re&&_(w.anisotropyMap.channel),clearcoatMapUv:ue&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:X&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ae&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:R&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:q&&_(w.sheenRoughnessMap.channel),specularMapUv:Q&&_(w.specularMap.channel),specularColorMapUv:K&&_(w.specularColorMap.channel),specularIntensityMapUv:ye&&_(w.specularIntensityMap.channel),transmissionMapUv:F&&_(w.transmissionMap.channel),thicknessMapUv:O&&_(w.thicknessMap.channel),alphaMapUv:he&&_(w.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Ce||ze),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:te.isPoints===!0&&!!W.attributes.uv&&(Ae||he),fog:!!le,useFog:w.fog===!0,fogExp2:!!le&&le.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:_e,skinning:te.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Le,morphTextureStride:xe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:w.dithering,shadowMapEnabled:t.shadowMap.enabled&&I.length>0,shadowMapType:t.shadowMap.type,toneMapping:Be,decodeVideoTexture:Ae&&w.map.isVideoTexture===!0&&yt.getTransfer(w.map.colorSpace)===Dt,decodeVideoTextureEmissive:Te&&w.emissiveMap.isVideoTexture===!0&&yt.getTransfer(w.emissiveMap.colorSpace)===Dt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Oi,flipSided:w.side===Ba,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ee&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&w.extensions.multiDraw===!0||be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return qe.vertexUv1s=u.has(1),qe.vertexUv2s=u.has(2),qe.vertexUv3s=u.has(3),u.clear(),qe}function c(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let I in w.defines)S.push(I),S.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(m(S,w),x(S,w),S.push(t.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function m(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function x(w,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),w.push(o.mask)}function y(w){let S=v[w.type],I;if(S){let U=Bi[S];I=kC.clone(U.uniforms)}else I=w.uniforms;return I}function C(w,S){let I;for(let U=0,te=d.length;U<te;U++){let le=d[U];if(le.cacheKey===S){I=le,++I.usedTimes;break}}return I===void 0&&(I=new VU(t,S,w,r),d.push(I)),I}function A(w){if(--w.usedTimes===0){let S=d.indexOf(w);d[S]=d[d.length-1],d.pop(),w.destroy()}}function E(w){l.remove(w)}function D(){l.dispose()}return{getParameters:g,getProgramCacheKey:c,getUniforms:y,acquireProgram:C,releaseProgram:A,releaseShaderCache:E,programs:d,dispose:D}}function XU(){let t=new WeakMap;function e(s){return t.has(s)}function a(s){let o=t.get(s);return o===void 0&&(o={},t.set(s,o)),o}function n(s){t.delete(s)}function i(s,o,l){t.get(s)[o]=l}function r(){t=new WeakMap}return{has:e,get:a,remove:n,update:i,dispose:r}}function WU(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function o2(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function l2(){let t=[],e=0,a=[],n=[],i=[];function r(){e=0,a.length=0,n.length=0,i.length=0}function s(h,f,p,v,_,g){let c=t[e];return c===void 0?(c={id:h.id,object:h,geometry:f,material:p,groupOrder:v,renderOrder:h.renderOrder,z:_,group:g},t[e]=c):(c.id=h.id,c.object=h,c.geometry=f,c.material=p,c.groupOrder=v,c.renderOrder=h.renderOrder,c.z=_,c.group=g),e++,c}function o(h,f,p,v,_,g){let c=s(h,f,p,v,_,g);p.transmission>0?n.push(c):p.transparent===!0?i.push(c):a.push(c)}function l(h,f,p,v,_,g){let c=s(h,f,p,v,_,g);p.transmission>0?n.unshift(c):p.transparent===!0?i.unshift(c):a.unshift(c)}function u(h,f){a.length>1&&a.sort(h||WU),n.length>1&&n.sort(f||o2),i.length>1&&i.sort(f||o2)}function d(){for(let h=e,f=t.length;h<f;h++){let p=t[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:a,transmissive:n,transparent:i,init:r,push:o,unshift:l,finish:d,sort:u}}function YU(){let t=new WeakMap;function e(n,i){let r=t.get(n),s;return r===void 0?(s=new l2,t.set(n,[s])):i>=r.length?(s=new l2,r.push(s)):s=r[i],s}function a(){t=new WeakMap}return{get:e,dispose:a}}function ZU(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let a;switch(e.type){case"DirectionalLight":a={direction:new ee,color:new nt};break;case"SpotLight":a={position:new ee,direction:new ee,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new ee,color:new nt,distance:0,decay:0};break;case"HemisphereLight":a={direction:new ee,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":a={color:new nt,position:new ee,halfWidth:new ee,halfHeight:new ee};break}return t[e.id]=a,a}}}function KU(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let a;switch(e.type){case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=a,a}}}var JU=0;function QU(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function jU(t){let e=new ZU,a=KU(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new ee);let i=new ee,r=new Kt,s=new Kt;function o(u){let d=0,h=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,v=0,_=0,g=0,c=0,m=0,x=0,y=0,C=0,A=0,E=0;u.sort(QU);for(let w=0,S=u.length;w<S;w++){let I=u[w],U=I.color,te=I.intensity,le=I.distance,W=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)d+=U.r*te,h+=U.g*te,f+=U.b*te;else if(I.isLightProbe){for(let ne=0;ne<9;ne++)n.probe[ne].addScaledVector(I.sh.coefficients[ne],te);E++}else if(I.isDirectionalLight){let ne=e.get(I);if(ne.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ge=I.shadow,Y=a.get(I);Y.shadowIntensity=ge.intensity,Y.shadowBias=ge.bias,Y.shadowNormalBias=ge.normalBias,Y.shadowRadius=ge.radius,Y.shadowMapSize=ge.mapSize,n.directionalShadow[p]=Y,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=I.shadow.matrix,m++}n.directional[p]=ne,p++}else if(I.isSpotLight){let ne=e.get(I);ne.position.setFromMatrixPosition(I.matrixWorld),ne.color.copy(U).multiplyScalar(te),ne.distance=le,ne.coneCos=Math.cos(I.angle),ne.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),ne.decay=I.decay,n.spot[_]=ne;let ge=I.shadow;if(I.map&&(n.spotLightMap[C]=I.map,C++,ge.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[_]=ge.matrix,I.castShadow){let Y=a.get(I);Y.shadowIntensity=ge.intensity,Y.shadowBias=ge.bias,Y.shadowNormalBias=ge.normalBias,Y.shadowRadius=ge.radius,Y.shadowMapSize=ge.mapSize,n.spotShadow[_]=Y,n.spotShadowMap[_]=W,y++}_++}else if(I.isRectAreaLight){let ne=e.get(I);ne.color.copy(U).multiplyScalar(te),ne.halfWidth.set(I.width*.5,0,0),ne.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=ne,g++}else if(I.isPointLight){let ne=e.get(I);if(ne.color.copy(I.color).multiplyScalar(I.intensity),ne.distance=I.distance,ne.decay=I.decay,I.castShadow){let ge=I.shadow,Y=a.get(I);Y.shadowIntensity=ge.intensity,Y.shadowBias=ge.bias,Y.shadowNormalBias=ge.normalBias,Y.shadowRadius=ge.radius,Y.shadowMapSize=ge.mapSize,Y.shadowCameraNear=ge.camera.near,Y.shadowCameraFar=ge.camera.far,n.pointShadow[v]=Y,n.pointShadowMap[v]=W,n.pointShadowMatrix[v]=I.shadow.matrix,x++}n.point[v]=ne,v++}else if(I.isHemisphereLight){let ne=e.get(I);ne.skyColor.copy(I.color).multiplyScalar(te),ne.groundColor.copy(I.groundColor).multiplyScalar(te),n.hemi[c]=ne,c++}}g>0&&(t.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=He.LTC_FLOAT_1,n.rectAreaLTC2=He.LTC_FLOAT_2):(n.rectAreaLTC1=He.LTC_HALF_1,n.rectAreaLTC2=He.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=f;let D=n.hash;(D.directionalLength!==p||D.pointLength!==v||D.spotLength!==_||D.rectAreaLength!==g||D.hemiLength!==c||D.numDirectionalShadows!==m||D.numPointShadows!==x||D.numSpotShadows!==y||D.numSpotMaps!==C||D.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=g,n.point.length=v,n.hemi.length=c,n.directionalShadow.length=m,n.directionalShadowMap.length=m,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=m,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+C-A,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,D.directionalLength=p,D.pointLength=v,D.spotLength=_,D.rectAreaLength=g,D.hemiLength=c,D.numDirectionalShadows=m,D.numPointShadows=x,D.numSpotShadows=y,D.numSpotMaps=C,D.numLightProbes=E,n.version=JU++)}function l(u,d){let h=0,f=0,p=0,v=0,_=0,g=d.matrixWorldInverse;for(let c=0,m=u.length;c<m;c++){let x=u[c];if(x.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),h++}else if(x.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(g),p++}else if(x.isRectAreaLight){let y=n.rectArea[v];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),s.identity(),r.copy(x.matrixWorld),r.premultiply(g),s.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(s),y.halfHeight.applyMatrix4(s),v++}else if(x.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(g),_++}}}return{setup:o,setupView:l,state:n}}function u2(t){let e=new jU(t),a=[],n=[];function i(d){u.camera=d,a.length=0,n.length=0}function r(d){a.push(d)}function s(d){n.push(d)}function o(){e.setup(a)}function l(d){e.setupView(a,d)}let u={lightsArray:a,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:u,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:s}}function $U(t){let e=new WeakMap;function a(i,r=0){let s=e.get(i),o;return s===void 0?(o=new u2(t),e.set(i,[o])):r>=s.length?(o=new u2(t),s.push(o)):o=s[r],o}function n(){e=new WeakMap}return{get:a,dispose:n}}var eO=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tO=`uniform sampler2D shadow_pass;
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
}`;function aO(t,e,a){let n=new eu,i=new ct,r=new ct,s=new Rt,o=new Cp({depthPacking:LC}),l=new Lp,u={},d=a.maxTextureSize,h={[fr]:Ba,[Ba]:fr,[Oi]:Oi},f=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:eO,fragmentShader:tO}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let v=new Gn;v.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ut(v,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yv;let c=this.type;this.render=function(A,E,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;let w=t.getRenderTarget(),S=t.getActiveCubeFace(),I=t.getActiveMipmapLevel(),U=t.state;U.setBlending(gr),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let te=c!==Ui&&this.type===Ui,le=c===Ui&&this.type!==Ui;for(let W=0,ne=A.length;W<ne;W++){let ge=A[W],Y=ge.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",ge,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;i.copy(Y.mapSize);let de=Y.getFrameExtents();if(i.multiply(de),r.copy(Y.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(r.x=Math.floor(d/de.x),i.x=r.x*de.x,Y.mapSize.x=r.x),i.y>d&&(r.y=Math.floor(d/de.y),i.y=r.y*de.y,Y.mapSize.y=r.y)),Y.map===null||te===!0||le===!0){let Le=this.type!==Ui?{minFilter:dn,magFilter:dn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Di(i.x,i.y,Le),Y.map.texture.name=ge.name+".shadowMap",Y.camera.updateProjectionMatrix()}t.setRenderTarget(Y.map),t.clear();let ie=Y.getViewportCount();for(let Le=0;Le<ie;Le++){let xe=Y.getViewport(Le);s.set(r.x*xe.x,r.y*xe.y,r.x*xe.z,r.y*xe.w),U.viewport(s),Y.updateMatrices(ge,Le),n=Y.getFrustum(),y(E,D,Y.camera,ge,this.type)}Y.isPointLightShadow!==!0&&this.type===Ui&&m(Y,D),Y.needsUpdate=!1}c=this.type,g.needsUpdate=!1,t.setRenderTarget(w,S,I)};function m(A,E){let D=e.update(_);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Di(i.x,i.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,t.setRenderTarget(A.mapPass),t.clear(),t.renderBufferDirect(E,null,D,f,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,t.setRenderTarget(A.map),t.clear(),t.renderBufferDirect(E,null,D,p,_,null)}function x(A,E,D,w){let S=null,I=D.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)S=I;else if(S=D.isPointLight===!0?l:o,t.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let U=S.uuid,te=E.uuid,le=u[U];le===void 0&&(le={},u[U]=le);let W=le[te];W===void 0&&(W=S.clone(),le[te]=W,E.addEventListener("dispose",C)),S=W}if(S.visible=E.visible,S.wireframe=E.wireframe,w===Ui?S.side=E.shadowSide!==null?E.shadowSide:E.side:S.side=E.shadowSide!==null?E.shadowSide:h[E.side],S.alphaMap=E.alphaMap,S.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,S.map=E.map,S.clipShadows=E.clipShadows,S.clippingPlanes=E.clippingPlanes,S.clipIntersection=E.clipIntersection,S.displacementMap=E.displacementMap,S.displacementScale=E.displacementScale,S.displacementBias=E.displacementBias,S.wireframeLinewidth=E.wireframeLinewidth,S.linewidth=E.linewidth,D.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let U=t.properties.get(S);U.light=D}return S}function y(A,E,D,w,S){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Ui)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,A.matrixWorld);let te=e.update(A),le=A.material;if(Array.isArray(le)){let W=te.groups;for(let ne=0,ge=W.length;ne<ge;ne++){let Y=W[ne],de=le[Y.materialIndex];if(de&&de.visible){let ie=x(A,de,w,S);A.onBeforeShadow(t,A,E,D,te,ie,Y),t.renderBufferDirect(D,null,te,ie,A,Y),A.onAfterShadow(t,A,E,D,te,ie,Y)}}}else if(le.visible){let W=x(A,le,w,S);A.onBeforeShadow(t,A,E,D,te,W,null),t.renderBufferDirect(D,null,te,W,A,null),A.onAfterShadow(t,A,E,D,te,W,null)}}let U=A.children;for(let te=0,le=U.length;te<le;te++)y(U[te],E,D,w,S)}function C(A){A.target.removeEventListener("dispose",C);for(let D in u){let w=u[D],S=A.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var nO={[kp]:zp,[Hp]:qp,[Vp]:Xp,[po]:Gp,[zp]:kp,[qp]:Hp,[Xp]:Vp,[Gp]:po};function iO(t,e){function a(){let F=!1,O=new Rt,Z=null,he=new Rt(0,0,0,0);return{setMask:function(oe){Z!==oe&&!F&&(t.colorMask(oe,oe,oe,oe),Z=oe)},setLocked:function(oe){F=oe},setClear:function(oe,J,Ee,Be,qe){qe===!0&&(oe*=Be,J*=Be,Ee*=Be),O.set(oe,J,Ee,Be),he.equals(O)===!1&&(t.clearColor(oe,J,Ee,Be),he.copy(O))},reset:function(){F=!1,Z=null,he.set(-1,0,0,0)}}}function n(){let F=!1,O=!1,Z=null,he=null,oe=null;return{setReversed:function(J){if(O!==J){let Ee=e.get("EXT_clip_control");J?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),O=J;let Be=oe;oe=null,this.setClear(Be)}},getReversed:function(){return O},setTest:function(J){J?T(t.DEPTH_TEST):_e(t.DEPTH_TEST)},setMask:function(J){Z!==J&&!F&&(t.depthMask(J),Z=J)},setFunc:function(J){if(O&&(J=nO[J]),he!==J){switch(J){case kp:t.depthFunc(t.NEVER);break;case zp:t.depthFunc(t.ALWAYS);break;case Hp:t.depthFunc(t.LESS);break;case po:t.depthFunc(t.LEQUAL);break;case Vp:t.depthFunc(t.EQUAL);break;case Gp:t.depthFunc(t.GEQUAL);break;case qp:t.depthFunc(t.GREATER);break;case Xp:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}he=J}},setLocked:function(J){F=J},setClear:function(J){oe!==J&&(O&&(J=1-J),t.clearDepth(J),oe=J)},reset:function(){F=!1,Z=null,he=null,oe=null,O=!1}}}function i(){let F=!1,O=null,Z=null,he=null,oe=null,J=null,Ee=null,Be=null,qe=null;return{setTest:function(Xe){F||(Xe?T(t.STENCIL_TEST):_e(t.STENCIL_TEST))},setMask:function(Xe){O!==Xe&&!F&&(t.stencilMask(Xe),O=Xe)},setFunc:function(Xe,Je,Pt){(Z!==Xe||he!==Je||oe!==Pt)&&(t.stencilFunc(Xe,Je,Pt),Z=Xe,he=Je,oe=Pt)},setOp:function(Xe,Je,Pt){(J!==Xe||Ee!==Je||Be!==Pt)&&(t.stencilOp(Xe,Je,Pt),J=Xe,Ee=Je,Be=Pt)},setLocked:function(Xe){F=Xe},setClear:function(Xe){qe!==Xe&&(t.clearStencil(Xe),qe=Xe)},reset:function(){F=!1,O=null,Z=null,he=null,oe=null,J=null,Ee=null,Be=null,qe=null}}}let r=new a,s=new n,o=new i,l=new WeakMap,u=new WeakMap,d={},h={},f=new WeakMap,p=[],v=null,_=!1,g=null,c=null,m=null,x=null,y=null,C=null,A=null,E=new nt(0,0,0),D=0,w=!1,S=null,I=null,U=null,te=null,le=null,W=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,ge=0,Y=t.getParameter(t.VERSION);Y.indexOf("WebGL")!==-1?(ge=parseFloat(/^WebGL (\d)/.exec(Y)[1]),ne=ge>=1):Y.indexOf("OpenGL ES")!==-1&&(ge=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),ne=ge>=2);let de=null,ie={},Le=t.getParameter(t.SCISSOR_BOX),xe=t.getParameter(t.VIEWPORT),Re=new Rt().fromArray(Le),ve=new Rt().fromArray(xe);function me(F,O,Z,he){let oe=new Uint8Array(4),J=t.createTexture();t.bindTexture(F,J),t.texParameteri(F,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(F,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ee=0;Ee<Z;Ee++)F===t.TEXTURE_3D||F===t.TEXTURE_2D_ARRAY?t.texImage3D(O,0,t.RGBA,1,1,he,0,t.RGBA,t.UNSIGNED_BYTE,oe):t.texImage2D(O+Ee,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,oe);return J}let $={};$[t.TEXTURE_2D]=me(t.TEXTURE_2D,t.TEXTURE_2D,1),$[t.TEXTURE_CUBE_MAP]=me(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[t.TEXTURE_2D_ARRAY]=me(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),$[t.TEXTURE_3D]=me(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),s.setClear(1),o.setClear(0),T(t.DEPTH_TEST),s.setFunc(po),De(!1),Ce(Wv),T(t.CULL_FACE),we(gr);function T(F){d[F]!==!0&&(t.enable(F),d[F]=!0)}function _e(F){d[F]!==!1&&(t.disable(F),d[F]=!1)}function z(F,O){return h[F]!==O?(t.bindFramebuffer(F,O),h[F]=O,F===t.DRAW_FRAMEBUFFER&&(h[t.FRAMEBUFFER]=O),F===t.FRAMEBUFFER&&(h[t.DRAW_FRAMEBUFFER]=O),!0):!1}function be(F,O){let Z=p,he=!1;if(F){Z=f.get(O),Z===void 0&&(Z=[],f.set(O,Z));let oe=F.textures;if(Z.length!==oe.length||Z[0]!==t.COLOR_ATTACHMENT0){for(let J=0,Ee=oe.length;J<Ee;J++)Z[J]=t.COLOR_ATTACHMENT0+J;Z.length=oe.length,he=!0}}else Z[0]!==t.BACK&&(Z[0]=t.BACK,he=!0);he&&t.drawBuffers(Z)}function Ae(F){return v!==F?(t.useProgram(F),v=F,!0):!1}let Ke={[xs]:t.FUNC_ADD,[eC]:t.FUNC_SUBTRACT,[tC]:t.FUNC_REVERSE_SUBTRACT};Ke[aC]=t.MIN,Ke[nC]=t.MAX;let P={[iC]:t.ZERO,[rC]:t.ONE,[sC]:t.SRC_COLOR,[fp]:t.SRC_ALPHA,[fC]:t.SRC_ALPHA_SATURATE,[cC]:t.DST_COLOR,[lC]:t.DST_ALPHA,[oC]:t.ONE_MINUS_SRC_COLOR,[hp]:t.ONE_MINUS_SRC_ALPHA,[dC]:t.ONE_MINUS_DST_COLOR,[uC]:t.ONE_MINUS_DST_ALPHA,[hC]:t.CONSTANT_COLOR,[pC]:t.ONE_MINUS_CONSTANT_COLOR,[mC]:t.CONSTANT_ALPHA,[gC]:t.ONE_MINUS_CONSTANT_ALPHA};function we(F,O,Z,he,oe,J,Ee,Be,qe,Xe){if(F===gr){_===!0&&(_e(t.BLEND),_=!1);return}if(_===!1&&(T(t.BLEND),_=!0),F!==$T){if(F!==g||Xe!==w){if((c!==xs||y!==xs)&&(t.blendEquation(t.FUNC_ADD),c=xs,y=xs),Xe)switch(F){case ho:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Zv:t.blendFunc(t.ONE,t.ONE);break;case Kv:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Jv:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ho:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Zv:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Kv:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jv:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}m=null,x=null,C=null,A=null,E.set(0,0,0),D=0,g=F,w=Xe}return}oe=oe||O,J=J||Z,Ee=Ee||he,(O!==c||oe!==y)&&(t.blendEquationSeparate(Ke[O],Ke[oe]),c=O,y=oe),(Z!==m||he!==x||J!==C||Ee!==A)&&(t.blendFuncSeparate(P[Z],P[he],P[J],P[Ee]),m=Z,x=he,C=J,A=Ee),(Be.equals(E)===!1||qe!==D)&&(t.blendColor(Be.r,Be.g,Be.b,qe),E.copy(Be),D=qe),g=F,w=!1}function Ie(F,O){F.side===Oi?_e(t.CULL_FACE):T(t.CULL_FACE);let Z=F.side===Ba;O&&(Z=!Z),De(Z),F.blending===ho&&F.transparent===!1?we(gr):we(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),s.setFunc(F.depthFunc),s.setTest(F.depthTest),s.setMask(F.depthWrite),r.setMask(F.colorWrite);let he=F.stencilWrite;o.setTest(he),he&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Te(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?T(t.SAMPLE_ALPHA_TO_COVERAGE):_e(t.SAMPLE_ALPHA_TO_COVERAGE)}function De(F){S!==F&&(F?t.frontFace(t.CW):t.frontFace(t.CCW),S=F)}function Ce(F){F!==JT?(T(t.CULL_FACE),F!==I&&(F===Wv?t.cullFace(t.BACK):F===QT?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):_e(t.CULL_FACE),I=F}function Ge(F){F!==U&&(ne&&t.lineWidth(F),U=F)}function Te(F,O,Z){F?(T(t.POLYGON_OFFSET_FILL),(te!==O||le!==Z)&&(t.polygonOffset(O,Z),te=O,le=Z)):_e(t.POLYGON_OFFSET_FILL)}function Fe(F){F?T(t.SCISSOR_TEST):_e(t.SCISSOR_TEST)}function Ue(F){F===void 0&&(F=t.TEXTURE0+W-1),de!==F&&(t.activeTexture(F),de=F)}function ze(F,O,Z){Z===void 0&&(de===null?Z=t.TEXTURE0+W-1:Z=de);let he=ie[Z];he===void 0&&(he={type:void 0,texture:void 0},ie[Z]=he),(he.type!==F||he.texture!==O)&&(de!==Z&&(t.activeTexture(Z),de=Z),t.bindTexture(F,O||$[F]),he.type=F,he.texture=O)}function N(){let F=ie[de];F!==void 0&&F.type!==void 0&&(t.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function b(){try{t.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function B(){try{t.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function G(){try{t.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ce(){try{t.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function re(){try{t.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ue(){try{t.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function X(){try{t.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function se(){try{t.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ae(){try{t.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function R(){try{t.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function fe(F){Re.equals(F)===!1&&(t.scissor(F.x,F.y,F.z,F.w),Re.copy(F))}function q(F){ve.equals(F)===!1&&(t.viewport(F.x,F.y,F.z,F.w),ve.copy(F))}function Q(F,O){let Z=u.get(O);Z===void 0&&(Z=new WeakMap,u.set(O,Z));let he=Z.get(F);he===void 0&&(he=t.getUniformBlockIndex(O,F.name),Z.set(F,he))}function K(F,O){let he=u.get(O).get(F);l.get(O)!==he&&(t.uniformBlockBinding(O,he,F.__bindingPointIndex),l.set(O,he))}function ye(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),s.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),d={},de=null,ie={},h={},f=new WeakMap,p=[],v=null,_=!1,g=null,c=null,m=null,x=null,y=null,C=null,A=null,E=new nt(0,0,0),D=0,w=!1,S=null,I=null,U=null,te=null,le=null,Re.set(0,0,t.canvas.width,t.canvas.height),ve.set(0,0,t.canvas.width,t.canvas.height),r.reset(),s.reset(),o.reset()}return{buffers:{color:r,depth:s,stencil:o},enable:T,disable:_e,bindFramebuffer:z,drawBuffers:be,useProgram:Ae,setBlending:we,setMaterial:Ie,setFlipSided:De,setCullFace:Ce,setLineWidth:Ge,setPolygonOffset:Te,setScissorTest:Fe,activeTexture:Ue,bindTexture:ze,unbindTexture:N,compressedTexImage2D:b,compressedTexImage3D:B,texImage2D:ae,texImage3D:R,updateUBOMapping:Q,uniformBlockBinding:K,texStorage2D:X,texStorage3D:se,texSubImage2D:G,texSubImage3D:ce,compressedTexSubImage2D:re,compressedTexSubImage3D:ue,scissor:fe,viewport:q,reset:ye}}function rO(t,e,a,n,i,r,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ct,d=new WeakMap,h,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(N,b){return p?new OffscreenCanvas(N,b):$c("canvas")}function _(N,b,B){let G=1,ce=ze(N);if((ce.width>B||ce.height>B)&&(G=B/Math.max(ce.width,ce.height)),G<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let re=Math.floor(G*ce.width),ue=Math.floor(G*ce.height);h===void 0&&(h=v(re,ue));let X=b?v(re,ue):h;return X.width=re,X.height=ue,X.getContext("2d").drawImage(N,0,0,re,ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+re+"x"+ue+")."),X}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),N;return N}function g(N){return N.generateMipmaps}function c(N){t.generateMipmap(N)}function m(N){return N.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?t.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function x(N,b,B,G,ce=!1){if(N!==null){if(t[N]!==void 0)return t[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let re=b;if(b===t.RED&&(B===t.FLOAT&&(re=t.R32F),B===t.HALF_FLOAT&&(re=t.R16F),B===t.UNSIGNED_BYTE&&(re=t.R8)),b===t.RED_INTEGER&&(B===t.UNSIGNED_BYTE&&(re=t.R8UI),B===t.UNSIGNED_SHORT&&(re=t.R16UI),B===t.UNSIGNED_INT&&(re=t.R32UI),B===t.BYTE&&(re=t.R8I),B===t.SHORT&&(re=t.R16I),B===t.INT&&(re=t.R32I)),b===t.RG&&(B===t.FLOAT&&(re=t.RG32F),B===t.HALF_FLOAT&&(re=t.RG16F),B===t.UNSIGNED_BYTE&&(re=t.RG8)),b===t.RG_INTEGER&&(B===t.UNSIGNED_BYTE&&(re=t.RG8UI),B===t.UNSIGNED_SHORT&&(re=t.RG16UI),B===t.UNSIGNED_INT&&(re=t.RG32UI),B===t.BYTE&&(re=t.RG8I),B===t.SHORT&&(re=t.RG16I),B===t.INT&&(re=t.RG32I)),b===t.RGB_INTEGER&&(B===t.UNSIGNED_BYTE&&(re=t.RGB8UI),B===t.UNSIGNED_SHORT&&(re=t.RGB16UI),B===t.UNSIGNED_INT&&(re=t.RGB32UI),B===t.BYTE&&(re=t.RGB8I),B===t.SHORT&&(re=t.RGB16I),B===t.INT&&(re=t.RGB32I)),b===t.RGBA_INTEGER&&(B===t.UNSIGNED_BYTE&&(re=t.RGBA8UI),B===t.UNSIGNED_SHORT&&(re=t.RGBA16UI),B===t.UNSIGNED_INT&&(re=t.RGBA32UI),B===t.BYTE&&(re=t.RGBA8I),B===t.SHORT&&(re=t.RGBA16I),B===t.INT&&(re=t.RGBA32I)),b===t.RGB&&(B===t.UNSIGNED_INT_5_9_9_9_REV&&(re=t.RGB9_E5),B===t.UNSIGNED_INT_10F_11F_11F_REV&&(re=t.R11F_G11F_B10F)),b===t.RGBA){let ue=ce?Qc:yt.getTransfer(G);B===t.FLOAT&&(re=t.RGBA32F),B===t.HALF_FLOAT&&(re=t.RGBA16F),B===t.UNSIGNED_BYTE&&(re=ue===Dt?t.SRGB8_ALPHA8:t.RGBA8),B===t.UNSIGNED_SHORT_4_4_4_4&&(re=t.RGBA4),B===t.UNSIGNED_SHORT_5_5_5_1&&(re=t.RGB5_A1)}return(re===t.R16F||re===t.R32F||re===t.RG16F||re===t.RG32F||re===t.RGBA16F||re===t.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function y(N,b){let B;return N?b===null||b===ws||b===iu?B=t.DEPTH24_STENCIL8:b===li?B=t.DEPTH32F_STENCIL8:b===au&&(B=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ws||b===iu?B=t.DEPTH_COMPONENT24:b===li?B=t.DEPTH_COMPONENT32F:b===au&&(B=t.DEPTH_COMPONENT16),B}function C(N,b){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==dn&&N.minFilter!==ri?Math.log2(Math.max(b.width,b.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?b.mipmaps.length:1}function A(N){let b=N.target;b.removeEventListener("dispose",A),D(b),b.isVideoTexture&&d.delete(b)}function E(N){let b=N.target;b.removeEventListener("dispose",E),S(b)}function D(N){let b=n.get(N);if(b.__webglInit===void 0)return;let B=N.source,G=f.get(B);if(G){let ce=G[b.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&w(N),Object.keys(G).length===0&&f.delete(B)}n.remove(N)}function w(N){let b=n.get(N);t.deleteTexture(b.__webglTexture);let B=N.source,G=f.get(B);delete G[b.__cacheKey],s.memory.textures--}function S(N){let b=n.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),n.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(b.__webglFramebuffer[G]))for(let ce=0;ce<b.__webglFramebuffer[G].length;ce++)t.deleteFramebuffer(b.__webglFramebuffer[G][ce]);else t.deleteFramebuffer(b.__webglFramebuffer[G]);b.__webglDepthbuffer&&t.deleteRenderbuffer(b.__webglDepthbuffer[G])}else{if(Array.isArray(b.__webglFramebuffer))for(let G=0;G<b.__webglFramebuffer.length;G++)t.deleteFramebuffer(b.__webglFramebuffer[G]);else t.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&t.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&t.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let G=0;G<b.__webglColorRenderbuffer.length;G++)b.__webglColorRenderbuffer[G]&&t.deleteRenderbuffer(b.__webglColorRenderbuffer[G]);b.__webglDepthRenderbuffer&&t.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let B=N.textures;for(let G=0,ce=B.length;G<ce;G++){let re=n.get(B[G]);re.__webglTexture&&(t.deleteTexture(re.__webglTexture),s.memory.textures--),n.remove(B[G])}n.remove(N)}let I=0;function U(){I=0}function te(){let N=I;return N>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+i.maxTextures),I+=1,N}function le(N){let b=[];return b.push(N.wrapS),b.push(N.wrapT),b.push(N.wrapR||0),b.push(N.magFilter),b.push(N.minFilter),b.push(N.anisotropy),b.push(N.internalFormat),b.push(N.format),b.push(N.type),b.push(N.generateMipmaps),b.push(N.premultiplyAlpha),b.push(N.flipY),b.push(N.unpackAlignment),b.push(N.colorSpace),b.join()}function W(N,b){let B=n.get(N);if(N.isVideoTexture&&Fe(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&B.__version!==N.version){let G=N.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(B,N,b);return}}else N.isExternalTexture&&(B.__webglTexture=N.sourceTexture?N.sourceTexture:null);a.bindTexture(t.TEXTURE_2D,B.__webglTexture,t.TEXTURE0+b)}function ne(N,b){let B=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&B.__version!==N.version){$(B,N,b);return}a.bindTexture(t.TEXTURE_2D_ARRAY,B.__webglTexture,t.TEXTURE0+b)}function ge(N,b){let B=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&B.__version!==N.version){$(B,N,b);return}a.bindTexture(t.TEXTURE_3D,B.__webglTexture,t.TEXTURE0+b)}function Y(N,b){let B=n.get(N);if(N.version>0&&B.__version!==N.version){T(B,N,b);return}a.bindTexture(t.TEXTURE_CUBE_MAP,B.__webglTexture,t.TEXTURE0+b)}let de={[pp]:t.REPEAT,[gs]:t.CLAMP_TO_EDGE,[mp]:t.MIRRORED_REPEAT},ie={[dn]:t.NEAREST,[TC]:t.NEAREST_MIPMAP_NEAREST,[Sd]:t.NEAREST_MIPMAP_LINEAR,[ri]:t.LINEAR,[Jp]:t.LINEAR_MIPMAP_NEAREST,[Ms]:t.LINEAR_MIPMAP_LINEAR},Le={[EC]:t.NEVER,[UC]:t.ALWAYS,[IC]:t.LESS,[ry]:t.LEQUAL,[RC]:t.EQUAL,[NC]:t.GEQUAL,[DC]:t.GREATER,[PC]:t.NOTEQUAL};function xe(N,b){if(b.type===li&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===ri||b.magFilter===Jp||b.magFilter===Sd||b.magFilter===Ms||b.minFilter===ri||b.minFilter===Jp||b.minFilter===Sd||b.minFilter===Ms)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(N,t.TEXTURE_WRAP_S,de[b.wrapS]),t.texParameteri(N,t.TEXTURE_WRAP_T,de[b.wrapT]),(N===t.TEXTURE_3D||N===t.TEXTURE_2D_ARRAY)&&t.texParameteri(N,t.TEXTURE_WRAP_R,de[b.wrapR]),t.texParameteri(N,t.TEXTURE_MAG_FILTER,ie[b.magFilter]),t.texParameteri(N,t.TEXTURE_MIN_FILTER,ie[b.minFilter]),b.compareFunction&&(t.texParameteri(N,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(N,t.TEXTURE_COMPARE_FUNC,Le[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===dn||b.minFilter!==Sd&&b.minFilter!==Ms||b.type===li&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");t.texParameterf(N,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Re(N,b){let B=!1;N.__webglInit===void 0&&(N.__webglInit=!0,b.addEventListener("dispose",A));let G=b.source,ce=f.get(G);ce===void 0&&(ce={},f.set(G,ce));let re=le(b);if(re!==N.__cacheKey){ce[re]===void 0&&(ce[re]={texture:t.createTexture(),usedTimes:0},s.memory.textures++,B=!0),ce[re].usedTimes++;let ue=ce[N.__cacheKey];ue!==void 0&&(ce[N.__cacheKey].usedTimes--,ue.usedTimes===0&&w(b)),N.__cacheKey=re,N.__webglTexture=ce[re].texture}return B}function ve(N,b,B){return Math.floor(Math.floor(N/B)/b)}function me(N,b,B,G){let re=N.updateRanges;if(re.length===0)a.texSubImage2D(t.TEXTURE_2D,0,0,0,b.width,b.height,B,G,b.data);else{re.sort((R,fe)=>R.start-fe.start);let ue=0;for(let R=1;R<re.length;R++){let fe=re[ue],q=re[R],Q=fe.start+fe.count,K=ve(q.start,b.width,4),ye=ve(fe.start,b.width,4);q.start<=Q+1&&K===ye&&ve(q.start+q.count-1,b.width,4)===K?fe.count=Math.max(fe.count,q.start+q.count-fe.start):(++ue,re[ue]=q)}re.length=ue+1;let X=t.getParameter(t.UNPACK_ROW_LENGTH),se=t.getParameter(t.UNPACK_SKIP_PIXELS),ae=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,b.width);for(let R=0,fe=re.length;R<fe;R++){let q=re[R],Q=Math.floor(q.start/4),K=Math.ceil(q.count/4),ye=Q%b.width,F=Math.floor(Q/b.width),O=K,Z=1;t.pixelStorei(t.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(t.UNPACK_SKIP_ROWS,F),a.texSubImage2D(t.TEXTURE_2D,0,ye,F,O,Z,B,G,b.data)}N.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,X),t.pixelStorei(t.UNPACK_SKIP_PIXELS,se),t.pixelStorei(t.UNPACK_SKIP_ROWS,ae)}}function $(N,b,B){let G=t.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(G=t.TEXTURE_2D_ARRAY),b.isData3DTexture&&(G=t.TEXTURE_3D);let ce=Re(N,b),re=b.source;a.bindTexture(G,N.__webglTexture,t.TEXTURE0+B);let ue=n.get(re);if(re.version!==ue.__version||ce===!0){a.activeTexture(t.TEXTURE0+B);let X=yt.getPrimaries(yt.workingColorSpace),se=b.colorSpace===vr?null:yt.getPrimaries(b.colorSpace),ae=b.colorSpace===vr||X===se?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let R=_(b.image,!1,i.maxTextureSize);R=Ue(b,R);let fe=r.convert(b.format,b.colorSpace),q=r.convert(b.type),Q=x(b.internalFormat,fe,q,b.colorSpace,b.isVideoTexture);xe(G,b);let K,ye=b.mipmaps,F=b.isVideoTexture!==!0,O=ue.__version===void 0||ce===!0,Z=re.dataReady,he=C(b,R);if(b.isDepthTexture)Q=y(b.format===ru,b.type),O&&(F?a.texStorage2D(t.TEXTURE_2D,1,Q,R.width,R.height):a.texImage2D(t.TEXTURE_2D,0,Q,R.width,R.height,0,fe,q,null));else if(b.isDataTexture)if(ye.length>0){F&&O&&a.texStorage2D(t.TEXTURE_2D,he,Q,ye[0].width,ye[0].height);for(let oe=0,J=ye.length;oe<J;oe++)K=ye[oe],F?Z&&a.texSubImage2D(t.TEXTURE_2D,oe,0,0,K.width,K.height,fe,q,K.data):a.texImage2D(t.TEXTURE_2D,oe,Q,K.width,K.height,0,fe,q,K.data);b.generateMipmaps=!1}else F?(O&&a.texStorage2D(t.TEXTURE_2D,he,Q,R.width,R.height),Z&&me(b,R,fe,q)):a.texImage2D(t.TEXTURE_2D,0,Q,R.width,R.height,0,fe,q,R.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){F&&O&&a.texStorage3D(t.TEXTURE_2D_ARRAY,he,Q,ye[0].width,ye[0].height,R.depth);for(let oe=0,J=ye.length;oe<J;oe++)if(K=ye[oe],b.format!==qn)if(fe!==null)if(F){if(Z)if(b.layerUpdates.size>0){let Ee=dy(K.width,K.height,b.format,b.type);for(let Be of b.layerUpdates){let qe=K.data.subarray(Be*Ee/K.data.BYTES_PER_ELEMENT,(Be+1)*Ee/K.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,oe,0,0,Be,K.width,K.height,1,fe,qe)}b.clearLayerUpdates()}else a.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,oe,0,0,0,K.width,K.height,R.depth,fe,K.data)}else a.compressedTexImage3D(t.TEXTURE_2D_ARRAY,oe,Q,K.width,K.height,R.depth,0,K.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?Z&&a.texSubImage3D(t.TEXTURE_2D_ARRAY,oe,0,0,0,K.width,K.height,R.depth,fe,q,K.data):a.texImage3D(t.TEXTURE_2D_ARRAY,oe,Q,K.width,K.height,R.depth,0,fe,q,K.data)}else{F&&O&&a.texStorage2D(t.TEXTURE_2D,he,Q,ye[0].width,ye[0].height);for(let oe=0,J=ye.length;oe<J;oe++)K=ye[oe],b.format!==qn?fe!==null?F?Z&&a.compressedTexSubImage2D(t.TEXTURE_2D,oe,0,0,K.width,K.height,fe,K.data):a.compressedTexImage2D(t.TEXTURE_2D,oe,Q,K.width,K.height,0,K.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?Z&&a.texSubImage2D(t.TEXTURE_2D,oe,0,0,K.width,K.height,fe,q,K.data):a.texImage2D(t.TEXTURE_2D,oe,Q,K.width,K.height,0,fe,q,K.data)}else if(b.isDataArrayTexture)if(F){if(O&&a.texStorage3D(t.TEXTURE_2D_ARRAY,he,Q,R.width,R.height,R.depth),Z)if(b.layerUpdates.size>0){let oe=dy(R.width,R.height,b.format,b.type);for(let J of b.layerUpdates){let Ee=R.data.subarray(J*oe/R.data.BYTES_PER_ELEMENT,(J+1)*oe/R.data.BYTES_PER_ELEMENT);a.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,J,R.width,R.height,1,fe,q,Ee)}b.clearLayerUpdates()}else a.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,R.width,R.height,R.depth,fe,q,R.data)}else a.texImage3D(t.TEXTURE_2D_ARRAY,0,Q,R.width,R.height,R.depth,0,fe,q,R.data);else if(b.isData3DTexture)F?(O&&a.texStorage3D(t.TEXTURE_3D,he,Q,R.width,R.height,R.depth),Z&&a.texSubImage3D(t.TEXTURE_3D,0,0,0,0,R.width,R.height,R.depth,fe,q,R.data)):a.texImage3D(t.TEXTURE_3D,0,Q,R.width,R.height,R.depth,0,fe,q,R.data);else if(b.isFramebufferTexture){if(O)if(F)a.texStorage2D(t.TEXTURE_2D,he,Q,R.width,R.height);else{let oe=R.width,J=R.height;for(let Ee=0;Ee<he;Ee++)a.texImage2D(t.TEXTURE_2D,Ee,Q,oe,J,0,fe,q,null),oe>>=1,J>>=1}}else if(ye.length>0){if(F&&O){let oe=ze(ye[0]);a.texStorage2D(t.TEXTURE_2D,he,Q,oe.width,oe.height)}for(let oe=0,J=ye.length;oe<J;oe++)K=ye[oe],F?Z&&a.texSubImage2D(t.TEXTURE_2D,oe,0,0,fe,q,K):a.texImage2D(t.TEXTURE_2D,oe,Q,fe,q,K);b.generateMipmaps=!1}else if(F){if(O){let oe=ze(R);a.texStorage2D(t.TEXTURE_2D,he,Q,oe.width,oe.height)}Z&&a.texSubImage2D(t.TEXTURE_2D,0,0,0,fe,q,R)}else a.texImage2D(t.TEXTURE_2D,0,Q,fe,q,R);g(b)&&c(G),ue.__version=re.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function T(N,b,B){if(b.image.length!==6)return;let G=Re(N,b),ce=b.source;a.bindTexture(t.TEXTURE_CUBE_MAP,N.__webglTexture,t.TEXTURE0+B);let re=n.get(ce);if(ce.version!==re.__version||G===!0){a.activeTexture(t.TEXTURE0+B);let ue=yt.getPrimaries(yt.workingColorSpace),X=b.colorSpace===vr?null:yt.getPrimaries(b.colorSpace),se=b.colorSpace===vr||ue===X?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let ae=b.isCompressedTexture||b.image[0].isCompressedTexture,R=b.image[0]&&b.image[0].isDataTexture,fe=[];for(let J=0;J<6;J++)!ae&&!R?fe[J]=_(b.image[J],!0,i.maxCubemapSize):fe[J]=R?b.image[J].image:b.image[J],fe[J]=Ue(b,fe[J]);let q=fe[0],Q=r.convert(b.format,b.colorSpace),K=r.convert(b.type),ye=x(b.internalFormat,Q,K,b.colorSpace),F=b.isVideoTexture!==!0,O=re.__version===void 0||G===!0,Z=ce.dataReady,he=C(b,q);xe(t.TEXTURE_CUBE_MAP,b);let oe;if(ae){F&&O&&a.texStorage2D(t.TEXTURE_CUBE_MAP,he,ye,q.width,q.height);for(let J=0;J<6;J++){oe=fe[J].mipmaps;for(let Ee=0;Ee<oe.length;Ee++){let Be=oe[Ee];b.format!==qn?Q!==null?F?Z&&a.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ee,0,0,Be.width,Be.height,Q,Be.data):a.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ee,ye,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?Z&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ee,0,0,Be.width,Be.height,Q,K,Be.data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ee,ye,Be.width,Be.height,0,Q,K,Be.data)}}}else{if(oe=b.mipmaps,F&&O){oe.length>0&&he++;let J=ze(fe[0]);a.texStorage2D(t.TEXTURE_CUBE_MAP,he,ye,J.width,J.height)}for(let J=0;J<6;J++)if(R){F?Z&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,fe[J].width,fe[J].height,Q,K,fe[J].data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ye,fe[J].width,fe[J].height,0,Q,K,fe[J].data);for(let Ee=0;Ee<oe.length;Ee++){let qe=oe[Ee].image[J].image;F?Z&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ee+1,0,0,qe.width,qe.height,Q,K,qe.data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ee+1,ye,qe.width,qe.height,0,Q,K,qe.data)}}else{F?Z&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Q,K,fe[J]):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ye,Q,K,fe[J]);for(let Ee=0;Ee<oe.length;Ee++){let Be=oe[Ee];F?Z&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ee+1,0,0,Q,K,Be.image[J]):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ee+1,ye,Q,K,Be.image[J])}}}g(b)&&c(t.TEXTURE_CUBE_MAP),re.__version=ce.version,b.onUpdate&&b.onUpdate(b)}N.__version=b.version}function _e(N,b,B,G,ce,re){let ue=r.convert(B.format,B.colorSpace),X=r.convert(B.type),se=x(B.internalFormat,ue,X,B.colorSpace),ae=n.get(b),R=n.get(B);if(R.__renderTarget=b,!ae.__hasExternalTextures){let fe=Math.max(1,b.width>>re),q=Math.max(1,b.height>>re);ce===t.TEXTURE_3D||ce===t.TEXTURE_2D_ARRAY?a.texImage3D(ce,re,se,fe,q,b.depth,0,ue,X,null):a.texImage2D(ce,re,se,fe,q,0,ue,X,null)}a.bindFramebuffer(t.FRAMEBUFFER,N),Te(b)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,G,ce,R.__webglTexture,0,Ge(b)):(ce===t.TEXTURE_2D||ce>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,G,ce,R.__webglTexture,re),a.bindFramebuffer(t.FRAMEBUFFER,null)}function z(N,b,B){if(t.bindRenderbuffer(t.RENDERBUFFER,N),b.depthBuffer){let G=b.depthTexture,ce=G&&G.isDepthTexture?G.type:null,re=y(b.stencilBuffer,ce),ue=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,X=Ge(b);Te(b)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,X,re,b.width,b.height):B?t.renderbufferStorageMultisample(t.RENDERBUFFER,X,re,b.width,b.height):t.renderbufferStorage(t.RENDERBUFFER,re,b.width,b.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,ue,t.RENDERBUFFER,N)}else{let G=b.textures;for(let ce=0;ce<G.length;ce++){let re=G[ce],ue=r.convert(re.format,re.colorSpace),X=r.convert(re.type),se=x(re.internalFormat,ue,X,re.colorSpace),ae=Ge(b);B&&Te(b)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,ae,se,b.width,b.height):Te(b)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ae,se,b.width,b.height):t.renderbufferStorage(t.RENDERBUFFER,se,b.width,b.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function be(N,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(t.FRAMEBUFFER,N),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let G=n.get(b.depthTexture);G.__renderTarget=b,(!G.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),W(b.depthTexture,0);let ce=G.__webglTexture,re=Ge(b);if(b.depthTexture.format===Jl)Te(b)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ce,0,re):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ce,0);else if(b.depthTexture.format===ru)Te(b)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ce,0,re):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function Ae(N){let b=n.get(N),B=N.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==N.depthTexture){let G=N.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),G){let ce=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,G.removeEventListener("dispose",ce)};G.addEventListener("dispose",ce),b.__depthDisposeCallback=ce}b.__boundDepthTexture=G}if(N.depthTexture&&!b.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let G=N.texture.mipmaps;G&&G.length>0?be(b.__webglFramebuffer[0],N):be(b.__webglFramebuffer,N)}else if(B){b.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(a.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[G]),b.__webglDepthbuffer[G]===void 0)b.__webglDepthbuffer[G]=t.createRenderbuffer(),z(b.__webglDepthbuffer[G],N,!1);else{let ce=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,re=b.__webglDepthbuffer[G];t.bindRenderbuffer(t.RENDERBUFFER,re),t.framebufferRenderbuffer(t.FRAMEBUFFER,ce,t.RENDERBUFFER,re)}}else{let G=N.texture.mipmaps;if(G&&G.length>0?a.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[0]):a.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=t.createRenderbuffer(),z(b.__webglDepthbuffer,N,!1);else{let ce=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,re=b.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,re),t.framebufferRenderbuffer(t.FRAMEBUFFER,ce,t.RENDERBUFFER,re)}}a.bindFramebuffer(t.FRAMEBUFFER,null)}function Ke(N,b,B){let G=n.get(N);b!==void 0&&_e(G.__webglFramebuffer,N,N.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),B!==void 0&&Ae(N)}function P(N){let b=N.texture,B=n.get(N),G=n.get(b);N.addEventListener("dispose",E);let ce=N.textures,re=N.isWebGLCubeRenderTarget===!0,ue=ce.length>1;if(ue||(G.__webglTexture===void 0&&(G.__webglTexture=t.createTexture()),G.__version=b.version,s.memory.textures++),re){B.__webglFramebuffer=[];for(let X=0;X<6;X++)if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer[X]=[];for(let se=0;se<b.mipmaps.length;se++)B.__webglFramebuffer[X][se]=t.createFramebuffer()}else B.__webglFramebuffer[X]=t.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer=[];for(let X=0;X<b.mipmaps.length;X++)B.__webglFramebuffer[X]=t.createFramebuffer()}else B.__webglFramebuffer=t.createFramebuffer();if(ue)for(let X=0,se=ce.length;X<se;X++){let ae=n.get(ce[X]);ae.__webglTexture===void 0&&(ae.__webglTexture=t.createTexture(),s.memory.textures++)}if(N.samples>0&&Te(N)===!1){B.__webglMultisampledFramebuffer=t.createFramebuffer(),B.__webglColorRenderbuffer=[],a.bindFramebuffer(t.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let X=0;X<ce.length;X++){let se=ce[X];B.__webglColorRenderbuffer[X]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,B.__webglColorRenderbuffer[X]);let ae=r.convert(se.format,se.colorSpace),R=r.convert(se.type),fe=x(se.internalFormat,ae,R,se.colorSpace,N.isXRRenderTarget===!0),q=Ge(N);t.renderbufferStorageMultisample(t.RENDERBUFFER,q,fe,N.width,N.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+X,t.RENDERBUFFER,B.__webglColorRenderbuffer[X])}t.bindRenderbuffer(t.RENDERBUFFER,null),N.depthBuffer&&(B.__webglDepthRenderbuffer=t.createRenderbuffer(),z(B.__webglDepthRenderbuffer,N,!0)),a.bindFramebuffer(t.FRAMEBUFFER,null)}}if(re){a.bindTexture(t.TEXTURE_CUBE_MAP,G.__webglTexture),xe(t.TEXTURE_CUBE_MAP,b);for(let X=0;X<6;X++)if(b.mipmaps&&b.mipmaps.length>0)for(let se=0;se<b.mipmaps.length;se++)_e(B.__webglFramebuffer[X][se],N,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+X,se);else _e(B.__webglFramebuffer[X],N,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);g(b)&&c(t.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(ue){for(let X=0,se=ce.length;X<se;X++){let ae=ce[X],R=n.get(ae),fe=t.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(fe=N.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),a.bindTexture(fe,R.__webglTexture),xe(fe,ae),_e(B.__webglFramebuffer,N,ae,t.COLOR_ATTACHMENT0+X,fe,0),g(ae)&&c(fe)}a.unbindTexture()}else{let X=t.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(X=N.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),a.bindTexture(X,G.__webglTexture),xe(X,b),b.mipmaps&&b.mipmaps.length>0)for(let se=0;se<b.mipmaps.length;se++)_e(B.__webglFramebuffer[se],N,b,t.COLOR_ATTACHMENT0,X,se);else _e(B.__webglFramebuffer,N,b,t.COLOR_ATTACHMENT0,X,0);g(b)&&c(X),a.unbindTexture()}N.depthBuffer&&Ae(N)}function we(N){let b=N.textures;for(let B=0,G=b.length;B<G;B++){let ce=b[B];if(g(ce)){let re=m(N),ue=n.get(ce).__webglTexture;a.bindTexture(re,ue),c(re),a.unbindTexture()}}}let Ie=[],De=[];function Ce(N){if(N.samples>0){if(Te(N)===!1){let b=N.textures,B=N.width,G=N.height,ce=t.COLOR_BUFFER_BIT,re=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ue=n.get(N),X=b.length>1;if(X)for(let ae=0;ae<b.length;ae++)a.bindFramebuffer(t.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ae,t.RENDERBUFFER,null),a.bindFramebuffer(t.FRAMEBUFFER,ue.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ae,t.TEXTURE_2D,null,0);a.bindFramebuffer(t.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer);let se=N.texture.mipmaps;se&&se.length>0?a.bindFramebuffer(t.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):a.bindFramebuffer(t.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let ae=0;ae<b.length;ae++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ce|=t.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ce|=t.STENCIL_BUFFER_BIT)),X){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ue.__webglColorRenderbuffer[ae]);let R=n.get(b[ae]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,R,0)}t.blitFramebuffer(0,0,B,G,0,0,B,G,ce,t.NEAREST),l===!0&&(Ie.length=0,De.length=0,Ie.push(t.COLOR_ATTACHMENT0+ae),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Ie.push(re),De.push(re),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,De)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Ie))}if(a.bindFramebuffer(t.READ_FRAMEBUFFER,null),a.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),X)for(let ae=0;ae<b.length;ae++){a.bindFramebuffer(t.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ae,t.RENDERBUFFER,ue.__webglColorRenderbuffer[ae]);let R=n.get(b[ae]).__webglTexture;a.bindFramebuffer(t.FRAMEBUFFER,ue.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ae,t.TEXTURE_2D,R,0)}a.bindFramebuffer(t.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){let b=N.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[b])}}}function Ge(N){return Math.min(i.maxSamples,N.samples)}function Te(N){let b=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Fe(N){let b=s.render.frame;d.get(N)!==b&&(d.set(N,b),N.update())}function Ue(N,b){let B=N.colorSpace,G=N.format,ce=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||B!==mo&&B!==vr&&(yt.getTransfer(B)===Dt?(G!==qn||ce!==oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),b}function ze(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(u.width=N.naturalWidth||N.width,u.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(u.width=N.displayWidth,u.height=N.displayHeight):(u.width=N.width,u.height=N.height),u}this.allocateTextureUnit=te,this.resetTextureUnits=U,this.setTexture2D=W,this.setTexture2DArray=ne,this.setTexture3D=ge,this.setTextureCube=Y,this.rebindTextures=Ke,this.setupRenderTarget=P,this.updateRenderTargetMipmap=we,this.updateMultisampleRenderTarget=Ce,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Te}function sO(t,e){function a(n,i=vr){let r,s=yt.getTransfer(i);if(n===oi)return t.UNSIGNED_BYTE;if(n===jp)return t.UNSIGNED_SHORT_4_4_4_4;if(n===$p)return t.UNSIGNED_SHORT_5_5_5_1;if(n===ey)return t.UNSIGNED_INT_5_9_9_9_REV;if(n===ty)return t.UNSIGNED_INT_10F_11F_11F_REV;if(n===jv)return t.BYTE;if(n===$v)return t.SHORT;if(n===au)return t.UNSIGNED_SHORT;if(n===Qp)return t.INT;if(n===ws)return t.UNSIGNED_INT;if(n===li)return t.FLOAT;if(n===nu)return t.HALF_FLOAT;if(n===ay)return t.ALPHA;if(n===ny)return t.RGB;if(n===qn)return t.RGBA;if(n===Jl)return t.DEPTH_COMPONENT;if(n===ru)return t.DEPTH_STENCIL;if(n===em)return t.RED;if(n===tm)return t.RED_INTEGER;if(n===iy)return t.RG;if(n===am)return t.RG_INTEGER;if(n===nm)return t.RGBA_INTEGER;if(n===Md||n===wd||n===Td||n===Cd)if(s===Dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Md)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wd)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Td)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Cd)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Md)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wd)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Td)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Cd)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===im||n===rm||n===sm||n===om)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===im)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rm)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===sm)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===om)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lm||n===um||n===cm)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===lm||n===um)return s===Dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===cm)return s===Dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===dm||n===fm||n===hm||n===pm||n===mm||n===gm||n===xm||n===vm||n===ym||n===_m||n===bm||n===Sm||n===Mm||n===wm)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===dm)return s===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fm)return s===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hm)return s===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pm)return s===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mm)return s===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gm)return s===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xm)return s===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vm)return s===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ym)return s===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_m)return s===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===bm)return s===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sm)return s===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mm)return s===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wm)return s===Dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tm||n===Cm||n===Lm)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Tm)return s===Dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Cm)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lm)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Am||n===Em||n===Im||n===Rm)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Am)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Em)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Im)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rm)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===iu?t.UNSIGNED_INT_24_8:t[n]!==void 0?t[n]:null}return{convert:a}}var oO=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lO=`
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

}`,wy=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,a){if(this.texture===null){let n=new cd(e.texture);(e.depthNear!==a.depthNear||e.depthFar!==a.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let a=e.cameras[0].viewport,n=new si({vertexShader:oO,fragmentShader:lO,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new Ut(new fd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ty=class extends hr{constructor(e,a){super();let n=this,i=null,r=1,s=null,o="local-floor",l=1,u=null,d=null,h=null,f=null,p=null,v=null,_=typeof XRWebGLBinding<"u",g=new wy,c={},m=a.getContextAttributes(),x=null,y=null,C=[],A=[],E=new ct,D=null,w=new Ua;w.viewport=new Rt;let S=new Ua;S.viewport=new Rt;let I=[w,S],U=new Fp,te=null,le=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let T=C[$];return T===void 0&&(T=new $l,C[$]=T),T.getTargetRaySpace()},this.getControllerGrip=function($){let T=C[$];return T===void 0&&(T=new $l,C[$]=T),T.getGripSpace()},this.getHand=function($){let T=C[$];return T===void 0&&(T=new $l,C[$]=T),T.getHandSpace()};function W($){let T=A.indexOf($.inputSource);if(T===-1)return;let _e=C[T];_e!==void 0&&(_e.update($.inputSource,$.frame,u||s),_e.dispatchEvent({type:$.type,data:$.inputSource}))}function ne(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",ne),i.removeEventListener("inputsourceschange",ge);for(let $=0;$<C.length;$++){let T=A[$];T!==null&&(A[$]=null,C[$].disconnect(T))}te=null,le=null,g.reset();for(let $ in c)delete c[$];e.setRenderTarget(x),p=null,f=null,h=null,i=null,y=null,me.stop(),n.isPresenting=!1,e.setPixelRatio(D),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||s},this.setReferenceSpace=function($){u=$},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(i,a)),h},this.getFrame=function(){return v},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(x=e.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",ne),i.addEventListener("inputsourceschange",ge),m.xrCompatible!==!0&&await a.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(E),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,z=null,be=null;m.depth&&(be=m.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,_e=m.stencil?ru:Jl,z=m.stencil?iu:ws);let Ae={colorFormat:a.RGBA8,depthFormat:be,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Ae),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Di(f.textureWidth,f.textureHeight,{format:qn,type:oi,depthTexture:new ud(f.textureWidth,f.textureHeight,z,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let _e={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,a,_e),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Di(p.framebufferWidth,p.framebufferHeight,{format:qn,type:oi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,s=await i.requestReferenceSpace(o),me.setContext(i),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ge($){for(let T=0;T<$.removed.length;T++){let _e=$.removed[T],z=A.indexOf(_e);z>=0&&(A[z]=null,C[z].disconnect(_e))}for(let T=0;T<$.added.length;T++){let _e=$.added[T],z=A.indexOf(_e);if(z===-1){for(let Ae=0;Ae<C.length;Ae++)if(Ae>=A.length){A.push(_e),z=Ae;break}else if(A[Ae]===null){A[Ae]=_e,z=Ae;break}if(z===-1)break}let be=C[z];be&&be.connect(_e)}}let Y=new ee,de=new ee;function ie($,T,_e){Y.setFromMatrixPosition(T.matrixWorld),de.setFromMatrixPosition(_e.matrixWorld);let z=Y.distanceTo(de),be=T.projectionMatrix.elements,Ae=_e.projectionMatrix.elements,Ke=be[14]/(be[10]-1),P=be[14]/(be[10]+1),we=(be[9]+1)/be[5],Ie=(be[9]-1)/be[5],De=(be[8]-1)/be[0],Ce=(Ae[8]+1)/Ae[0],Ge=Ke*De,Te=Ke*Ce,Fe=z/(-De+Ce),Ue=Fe*-De;if(T.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ue),$.translateZ(Fe),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),be[10]===-1)$.projectionMatrix.copy(T.projectionMatrix),$.projectionMatrixInverse.copy(T.projectionMatrixInverse);else{let ze=Ke+Fe,N=P+Fe,b=Ge-Ue,B=Te+(z-Ue),G=we*P/N*ze,ce=Ie*P/N*ze;$.projectionMatrix.makePerspective(b,B,G,ce,ze,N),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Le($,T){T===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(T.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let T=$.near,_e=$.far;g.texture!==null&&(g.depthNear>0&&(T=g.depthNear),g.depthFar>0&&(_e=g.depthFar)),U.near=S.near=w.near=T,U.far=S.far=w.far=_e,(te!==U.near||le!==U.far)&&(i.updateRenderState({depthNear:U.near,depthFar:U.far}),te=U.near,le=U.far),U.layers.mask=$.layers.mask|6,w.layers.mask=U.layers.mask&3,S.layers.mask=U.layers.mask&5;let z=$.parent,be=U.cameras;Le(U,z);for(let Ae=0;Ae<be.length;Ae++)Le(be[Ae],z);be.length===2?ie(U,w,S):U.projectionMatrix.copy(w.projectionMatrix),xe($,U,z)};function xe($,T,_e){_e===null?$.matrix.copy(T.matrixWorld):($.matrix.copy(_e.matrixWorld),$.matrix.invert(),$.matrix.multiply(T.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(T.projectionMatrix),$.projectionMatrixInverse.copy(T.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=xp*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function($){return c[$]};let Re=null;function ve($,T){if(d=T.getViewerPose(u||s),v=T,d!==null){let _e=d.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let z=!1;_e.length!==U.cameras.length&&(U.cameras.length=0,z=!0);for(let P=0;P<_e.length;P++){let we=_e[P],Ie=null;if(p!==null)Ie=p.getViewport(we);else{let Ce=h.getViewSubImage(f,we);Ie=Ce.viewport,P===0&&(e.setRenderTargetTextures(y,Ce.colorTexture,Ce.depthStencilTexture),e.setRenderTarget(y))}let De=I[P];De===void 0&&(De=new Ua,De.layers.enable(P),De.viewport=new Rt,I[P]=De),De.matrix.fromArray(we.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(we.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),P===0&&(U.matrix.copy(De.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),z===!0&&U.cameras.push(De)}let be=i.enabledFeatures;if(be&&be.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let P=h.getDepthInformation(_e[0]);P&&P.isValid&&P.texture&&g.init(P,i.renderState)}if(be&&be.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let P=0;P<_e.length;P++){let we=_e[P].camera;if(we){let Ie=c[we];Ie||(Ie=new cd,c[we]=Ie);let De=h.getCameraImage(we);Ie.sourceTexture=De}}}}for(let _e=0;_e<C.length;_e++){let z=A[_e],be=C[_e];z!==null&&be!==void 0&&be.update(z,T,u||s)}Re&&Re($,T),T.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:T}),v=null}let me=new c2;me.setAnimationLoop(ve),this.setAnimationLoop=function($){Re=$},this.dispose=function(){}}},So=new Vn,uO=new Kt;function cO(t,e){function a(g,c){g.matrixAutoUpdate===!0&&g.updateMatrix(),c.value.copy(g.matrix)}function n(g,c){c.color.getRGB(g.fogColor.value,ly(t)),c.isFog?(g.fogNear.value=c.near,g.fogFar.value=c.far):c.isFogExp2&&(g.fogDensity.value=c.density)}function i(g,c,m,x,y){c.isMeshBasicMaterial||c.isMeshLambertMaterial?r(g,c):c.isMeshToonMaterial?(r(g,c),h(g,c)):c.isMeshPhongMaterial?(r(g,c),d(g,c)):c.isMeshStandardMaterial?(r(g,c),f(g,c),c.isMeshPhysicalMaterial&&p(g,c,y)):c.isMeshMatcapMaterial?(r(g,c),v(g,c)):c.isMeshDepthMaterial?r(g,c):c.isMeshDistanceMaterial?(r(g,c),_(g,c)):c.isMeshNormalMaterial?r(g,c):c.isLineBasicMaterial?(s(g,c),c.isLineDashedMaterial&&o(g,c)):c.isPointsMaterial?l(g,c,m,x):c.isSpriteMaterial?u(g,c):c.isShadowMaterial?(g.color.value.copy(c.color),g.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function r(g,c){g.opacity.value=c.opacity,c.color&&g.diffuse.value.copy(c.color),c.emissive&&g.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(g.map.value=c.map,a(c.map,g.mapTransform)),c.alphaMap&&(g.alphaMap.value=c.alphaMap,a(c.alphaMap,g.alphaMapTransform)),c.bumpMap&&(g.bumpMap.value=c.bumpMap,a(c.bumpMap,g.bumpMapTransform),g.bumpScale.value=c.bumpScale,c.side===Ba&&(g.bumpScale.value*=-1)),c.normalMap&&(g.normalMap.value=c.normalMap,a(c.normalMap,g.normalMapTransform),g.normalScale.value.copy(c.normalScale),c.side===Ba&&g.normalScale.value.negate()),c.displacementMap&&(g.displacementMap.value=c.displacementMap,a(c.displacementMap,g.displacementMapTransform),g.displacementScale.value=c.displacementScale,g.displacementBias.value=c.displacementBias),c.emissiveMap&&(g.emissiveMap.value=c.emissiveMap,a(c.emissiveMap,g.emissiveMapTransform)),c.specularMap&&(g.specularMap.value=c.specularMap,a(c.specularMap,g.specularMapTransform)),c.alphaTest>0&&(g.alphaTest.value=c.alphaTest);let m=e.get(c),x=m.envMap,y=m.envMapRotation;x&&(g.envMap.value=x,So.copy(y),So.x*=-1,So.y*=-1,So.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(So.y*=-1,So.z*=-1),g.envMapRotation.value.setFromMatrix4(uO.makeRotationFromEuler(So)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=c.reflectivity,g.ior.value=c.ior,g.refractionRatio.value=c.refractionRatio),c.lightMap&&(g.lightMap.value=c.lightMap,g.lightMapIntensity.value=c.lightMapIntensity,a(c.lightMap,g.lightMapTransform)),c.aoMap&&(g.aoMap.value=c.aoMap,g.aoMapIntensity.value=c.aoMapIntensity,a(c.aoMap,g.aoMapTransform))}function s(g,c){g.diffuse.value.copy(c.color),g.opacity.value=c.opacity,c.map&&(g.map.value=c.map,a(c.map,g.mapTransform))}function o(g,c){g.dashSize.value=c.dashSize,g.totalSize.value=c.dashSize+c.gapSize,g.scale.value=c.scale}function l(g,c,m,x){g.diffuse.value.copy(c.color),g.opacity.value=c.opacity,g.size.value=c.size*m,g.scale.value=x*.5,c.map&&(g.map.value=c.map,a(c.map,g.uvTransform)),c.alphaMap&&(g.alphaMap.value=c.alphaMap,a(c.alphaMap,g.alphaMapTransform)),c.alphaTest>0&&(g.alphaTest.value=c.alphaTest)}function u(g,c){g.diffuse.value.copy(c.color),g.opacity.value=c.opacity,g.rotation.value=c.rotation,c.map&&(g.map.value=c.map,a(c.map,g.mapTransform)),c.alphaMap&&(g.alphaMap.value=c.alphaMap,a(c.alphaMap,g.alphaMapTransform)),c.alphaTest>0&&(g.alphaTest.value=c.alphaTest)}function d(g,c){g.specular.value.copy(c.specular),g.shininess.value=Math.max(c.shininess,1e-4)}function h(g,c){c.gradientMap&&(g.gradientMap.value=c.gradientMap)}function f(g,c){g.metalness.value=c.metalness,c.metalnessMap&&(g.metalnessMap.value=c.metalnessMap,a(c.metalnessMap,g.metalnessMapTransform)),g.roughness.value=c.roughness,c.roughnessMap&&(g.roughnessMap.value=c.roughnessMap,a(c.roughnessMap,g.roughnessMapTransform)),c.envMap&&(g.envMapIntensity.value=c.envMapIntensity)}function p(g,c,m){g.ior.value=c.ior,c.sheen>0&&(g.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),g.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(g.sheenColorMap.value=c.sheenColorMap,a(c.sheenColorMap,g.sheenColorMapTransform)),c.sheenRoughnessMap&&(g.sheenRoughnessMap.value=c.sheenRoughnessMap,a(c.sheenRoughnessMap,g.sheenRoughnessMapTransform))),c.clearcoat>0&&(g.clearcoat.value=c.clearcoat,g.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(g.clearcoatMap.value=c.clearcoatMap,a(c.clearcoatMap,g.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,a(c.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(g.clearcoatNormalMap.value=c.clearcoatNormalMap,a(c.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===Ba&&g.clearcoatNormalScale.value.negate())),c.dispersion>0&&(g.dispersion.value=c.dispersion),c.iridescence>0&&(g.iridescence.value=c.iridescence,g.iridescenceIOR.value=c.iridescenceIOR,g.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(g.iridescenceMap.value=c.iridescenceMap,a(c.iridescenceMap,g.iridescenceMapTransform)),c.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=c.iridescenceThicknessMap,a(c.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),c.transmission>0&&(g.transmission.value=c.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),c.transmissionMap&&(g.transmissionMap.value=c.transmissionMap,a(c.transmissionMap,g.transmissionMapTransform)),g.thickness.value=c.thickness,c.thicknessMap&&(g.thicknessMap.value=c.thicknessMap,a(c.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=c.attenuationDistance,g.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(g.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(g.anisotropyMap.value=c.anisotropyMap,a(c.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=c.specularIntensity,g.specularColor.value.copy(c.specularColor),c.specularColorMap&&(g.specularColorMap.value=c.specularColorMap,a(c.specularColorMap,g.specularColorMapTransform)),c.specularIntensityMap&&(g.specularIntensityMap.value=c.specularIntensityMap,a(c.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,c){c.matcap&&(g.matcap.value=c.matcap)}function _(g,c){let m=e.get(c).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function dO(t,e,a,n){let i={},r={},s=[],o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(m,x){let y=x.program;n.uniformBlockBinding(m,y)}function u(m,x){let y=i[m.id];y===void 0&&(v(m),y=d(m),i[m.id]=y,m.addEventListener("dispose",g));let C=x.program;n.updateUBOMapping(m,C);let A=e.render.frame;r[m.id]!==A&&(f(m),r[m.id]=A)}function d(m){let x=h();m.__bindingPointIndex=x;let y=t.createBuffer(),C=m.__size,A=m.usage;return t.bindBuffer(t.UNIFORM_BUFFER,y),t.bufferData(t.UNIFORM_BUFFER,C,A),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,x,y),y}function h(){for(let m=0;m<o;m++)if(s.indexOf(m)===-1)return s.push(m),m;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(m){let x=i[m.id],y=m.uniforms,C=m.__cache;t.bindBuffer(t.UNIFORM_BUFFER,x);for(let A=0,E=y.length;A<E;A++){let D=Array.isArray(y[A])?y[A]:[y[A]];for(let w=0,S=D.length;w<S;w++){let I=D[w];if(p(I,A,w,C)===!0){let U=I.__offset,te=Array.isArray(I.value)?I.value:[I.value],le=0;for(let W=0;W<te.length;W++){let ne=te[W],ge=_(ne);typeof ne=="number"||typeof ne=="boolean"?(I.__data[0]=ne,t.bufferSubData(t.UNIFORM_BUFFER,U+le,I.__data)):ne.isMatrix3?(I.__data[0]=ne.elements[0],I.__data[1]=ne.elements[1],I.__data[2]=ne.elements[2],I.__data[3]=0,I.__data[4]=ne.elements[3],I.__data[5]=ne.elements[4],I.__data[6]=ne.elements[5],I.__data[7]=0,I.__data[8]=ne.elements[6],I.__data[9]=ne.elements[7],I.__data[10]=ne.elements[8],I.__data[11]=0):(ne.toArray(I.__data,le),le+=ge.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,U,I.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(m,x,y,C){let A=m.value,E=x+"_"+y;if(C[E]===void 0)return typeof A=="number"||typeof A=="boolean"?C[E]=A:C[E]=A.clone(),!0;{let D=C[E];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return C[E]=A,!0}else if(D.equals(A)===!1)return D.copy(A),!0}return!1}function v(m){let x=m.uniforms,y=0,C=16;for(let E=0,D=x.length;E<D;E++){let w=Array.isArray(x[E])?x[E]:[x[E]];for(let S=0,I=w.length;S<I;S++){let U=w[S],te=Array.isArray(U.value)?U.value:[U.value];for(let le=0,W=te.length;le<W;le++){let ne=te[le],ge=_(ne),Y=y%C,de=Y%ge.boundary,ie=Y+de;y+=de,ie!==0&&C-ie<ge.storage&&(y+=C-ie),U.__data=new Float32Array(ge.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=ge.storage}}}let A=y%C;return A>0&&(y+=C-A),m.__size=y,m.__cache={},this}function _(m){let x={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(x.boundary=4,x.storage=4):m.isVector2?(x.boundary=8,x.storage=8):m.isVector3||m.isColor?(x.boundary=16,x.storage=12):m.isVector4?(x.boundary=16,x.storage=16):m.isMatrix3?(x.boundary=48,x.storage=48):m.isMatrix4?(x.boundary=64,x.storage=64):m.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",m),x}function g(m){let x=m.target;x.removeEventListener("dispose",g);let y=s.indexOf(x.__bindingPointIndex);s.splice(y,1),t.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function c(){for(let m in i)t.deleteBuffer(i[m]);s=[],i={},r={}}return{bind:l,update:u,dispose:c}}var Om=class{constructor(e={}){let{canvas:a=OC(),context:n=null,depth:i=!0,stencil:r=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=s;let v=new Uint32Array(4),_=new Int32Array(4),g=null,c=null,m=[],x=[];this.domElement=a,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,C=!1;this._outputColorSpace=$a;let A=0,E=0,D=null,w=-1,S=null,I=new Rt,U=new Rt,te=null,le=new nt(0),W=0,ne=a.width,ge=a.height,Y=1,de=null,ie=null,Le=new Rt(0,0,ne,ge),xe=new Rt(0,0,ne,ge),Re=!1,ve=new eu,me=!1,$=!1,T=new Kt,_e=new ee,z=new Rt,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function Ke(){return D===null?Y:1}let P=n;function we(L,j){return a.getContext(L,j)}try{let L={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${"180"}`),a.addEventListener("webglcontextlost",Z,!1),a.addEventListener("webglcontextrestored",he,!1),a.addEventListener("webglcontextcreationerror",oe,!1),P===null){let j="webgl2";if(P=we(j,L),P===null)throw we(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Ie,De,Ce,Ge,Te,Fe,Ue,ze,N,b,B,G,ce,re,ue,X,se,ae,R,fe,q,Q,K,ye;function F(){Ie=new EN(P),Ie.init(),Q=new sO(P,Ie),De=new SN(P,Ie,e,Q),Ce=new iO(P,Ie),De.reversedDepthBuffer&&f&&Ce.buffers.depth.setReversed(!0),Ge=new DN(P),Te=new XU,Fe=new rO(P,Ie,Ce,Te,De,Q,Ge),Ue=new wN(y),ze=new AN(y),N=new F3(P),K=new _N(P,N),b=new IN(P,N,Ge,K),B=new NN(P,b,N,Ge),R=new PN(P,De,Fe),X=new MN(Te),G=new qU(y,Ue,ze,Ie,De,K,X),ce=new cO(y,Te),re=new YU,ue=new $U(Ie),ae=new yN(y,Ue,ze,Ce,B,p,l),se=new aO(y,B,De),ye=new dO(P,Ge,De,Ce),fe=new bN(P,Ie,Ge),q=new RN(P,Ie,Ge),Ge.programs=G.programs,y.capabilities=De,y.extensions=Ie,y.properties=Te,y.renderLists=re,y.shadowMap=se,y.state=Ce,y.info=Ge}F();let O=new Ty(y,P);this.xr=O,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let L=Ie.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Ie.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(L){L!==void 0&&(Y=L,this.setSize(ne,ge,!1))},this.getSize=function(L){return L.set(ne,ge)},this.setSize=function(L,j,H=!0){if(O.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ne=L,ge=j,a.width=Math.floor(L*Y),a.height=Math.floor(j*Y),H===!0&&(a.style.width=L+"px",a.style.height=j+"px"),this.setViewport(0,0,L,j)},this.getDrawingBufferSize=function(L){return L.set(ne*Y,ge*Y).floor()},this.setDrawingBufferSize=function(L,j,H){ne=L,ge=j,Y=H,a.width=Math.floor(L*H),a.height=Math.floor(j*H),this.setViewport(0,0,L,j)},this.getCurrentViewport=function(L){return L.copy(I)},this.getViewport=function(L){return L.copy(Le)},this.setViewport=function(L,j,H,V){L.isVector4?Le.set(L.x,L.y,L.z,L.w):Le.set(L,j,H,V),Ce.viewport(I.copy(Le).multiplyScalar(Y).round())},this.getScissor=function(L){return L.copy(xe)},this.setScissor=function(L,j,H,V){L.isVector4?xe.set(L.x,L.y,L.z,L.w):xe.set(L,j,H,V),Ce.scissor(U.copy(xe).multiplyScalar(Y).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(L){Ce.setScissorTest(Re=L)},this.setOpaqueSort=function(L){de=L},this.setTransparentSort=function(L){ie=L},this.getClearColor=function(L){return L.copy(ae.getClearColor())},this.setClearColor=function(){ae.setClearColor(...arguments)},this.getClearAlpha=function(){return ae.getClearAlpha()},this.setClearAlpha=function(){ae.setClearAlpha(...arguments)},this.clear=function(L=!0,j=!0,H=!0){let V=0;if(L){let k=!1;if(D!==null){let pe=D.texture.format;k=pe===nm||pe===am||pe===tm}if(k){let pe=D.texture.type,Se=pe===oi||pe===ws||pe===au||pe===iu||pe===jp||pe===$p,Pe=ae.getClearColor(),Oe=ae.getClearAlpha(),ke=Pe.r,Ye=Pe.g,We=Pe.b;Se?(v[0]=ke,v[1]=Ye,v[2]=We,v[3]=Oe,P.clearBufferuiv(P.COLOR,0,v)):(_[0]=ke,_[1]=Ye,_[2]=We,_[3]=Oe,P.clearBufferiv(P.COLOR,0,_))}else V|=P.COLOR_BUFFER_BIT}j&&(V|=P.DEPTH_BUFFER_BIT),H&&(V|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){a.removeEventListener("webglcontextlost",Z,!1),a.removeEventListener("webglcontextrestored",he,!1),a.removeEventListener("webglcontextcreationerror",oe,!1),ae.dispose(),re.dispose(),ue.dispose(),Te.dispose(),Ue.dispose(),ze.dispose(),B.dispose(),K.dispose(),ye.dispose(),G.dispose(),O.dispose(),O.removeEventListener("sessionstart",Pt),O.removeEventListener("sessionend",dt),gt.stop()};function Z(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let L=Ge.autoReset,j=se.enabled,H=se.autoUpdate,V=se.needsUpdate,k=se.type;F(),Ge.autoReset=L,se.enabled=j,se.autoUpdate=H,se.needsUpdate=V,se.type=k}function oe(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function J(L){let j=L.target;j.removeEventListener("dispose",J),Ee(j)}function Ee(L){Be(L),Te.remove(L)}function Be(L){let j=Te.get(L).programs;j!==void 0&&(j.forEach(function(H){G.releaseProgram(H)}),L.isShaderMaterial&&G.releaseShaderCache(L))}this.renderBufferDirect=function(L,j,H,V,k,pe){j===null&&(j=be);let Se=k.isMesh&&k.matrixWorld.determinant()<0,Pe=Fi(L,j,H,V,k);Ce.setMaterial(V,Se);let Oe=H.index,ke=1;if(V.wireframe===!0){if(Oe=b.getWireframeAttribute(H),Oe===void 0)return;ke=2}let Ye=H.drawRange,We=H.attributes.position,$e=Ye.start*ke,ot=(Ye.start+Ye.count)*ke;pe!==null&&($e=Math.max($e,pe.start*ke),ot=Math.min(ot,(pe.start+pe.count)*ke)),Oe!==null?($e=Math.max($e,0),ot=Math.min(ot,Oe.count)):We!=null&&($e=Math.max($e,0),ot=Math.min(ot,We.count));let xt=ot-$e;if(xt<0||xt===1/0)return;K.setup(k,V,Pe,H,Oe);let vt,St=fe;if(Oe!==null&&(vt=N.get(Oe),St=q,St.setIndex(vt)),k.isMesh)V.wireframe===!0?(Ce.setLineWidth(V.wireframeLinewidth*Ke()),St.setMode(P.LINES)):St.setMode(P.TRIANGLES);else if(k.isLine){let Ze=V.linewidth;Ze===void 0&&(Ze=1),Ce.setLineWidth(Ze*Ke()),k.isLineSegments?St.setMode(P.LINES):k.isLineLoop?St.setMode(P.LINE_LOOP):St.setMode(P.LINE_STRIP)}else k.isPoints?St.setMode(P.POINTS):k.isSprite&&St.setMode(P.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)Ql("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Ie.get("WEBGL_multi_draw"))St.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Ze=k._multiDrawStarts,Ot=k._multiDrawCounts,ut=k._multiDrawCount,qt=Oe?N.get(Oe).bytesPerElement:1,ui=Te.get(V).currentProgram.getUniforms();for(let La=0;La<ut;La++)ui.setValue(P,"_gl_DrawID",La),St.render(Ze[La]/qt,Ot[La])}else if(k.isInstancedMesh)St.renderInstances($e,xt,k.count);else if(H.isInstancedBufferGeometry){let Ze=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Ot=Math.min(H.instanceCount,Ze);St.renderInstances($e,xt,Ot)}else St.render($e,xt)};function qe(L,j,H){L.transparent===!0&&L.side===Oi&&L.forceSinglePass===!1?(L.side=Ba,L.needsUpdate=!0,hn(L,j,H),L.side=fr,L.needsUpdate=!0,hn(L,j,H),L.side=Oi):hn(L,j,H)}this.compile=function(L,j,H=null){H===null&&(H=L),c=ue.get(H),c.init(j),x.push(c),H.traverseVisible(function(k){k.isLight&&k.layers.test(j.layers)&&(c.pushLight(k),k.castShadow&&c.pushShadow(k))}),L!==H&&L.traverseVisible(function(k){k.isLight&&k.layers.test(j.layers)&&(c.pushLight(k),k.castShadow&&c.pushShadow(k))}),c.setupLights();let V=new Set;return L.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let pe=k.material;if(pe)if(Array.isArray(pe))for(let Se=0;Se<pe.length;Se++){let Pe=pe[Se];qe(Pe,H,k),V.add(Pe)}else qe(pe,H,k),V.add(pe)}),c=x.pop(),V},this.compileAsync=function(L,j,H=null){let V=this.compile(L,j,H);return new Promise(k=>{function pe(){if(V.forEach(function(Se){Te.get(Se).currentProgram.isReady()&&V.delete(Se)}),V.size===0){k(L);return}setTimeout(pe,10)}Ie.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Xe=null;function Je(L){Xe&&Xe(L)}function Pt(){gt.stop()}function dt(){gt.start()}let gt=new c2;gt.setAnimationLoop(Je),typeof self<"u"&&gt.setContext(self),this.setAnimationLoop=function(L){Xe=L,O.setAnimationLoop(L),L===null?gt.stop():gt.start()},O.addEventListener("sessionstart",Pt),O.addEventListener("sessionend",dt),this.render=function(L,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),O.enabled===!0&&O.isPresenting===!0&&(O.cameraAutoUpdate===!0&&O.updateCamera(j),j=O.getCamera()),L.isScene===!0&&L.onBeforeRender(y,L,j,D),c=ue.get(L,x.length),c.init(j),x.push(c),T.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),ve.setFromProjectionMatrix(T,ii,j.reversedDepth),$=this.localClippingEnabled,me=X.init(this.clippingPlanes,$),g=re.get(L,m.length),g.init(),m.push(g),O.enabled===!0&&O.isPresenting===!0){let pe=y.xr.getDepthSensingMesh();pe!==null&&_t(pe,j,-1/0,y.sortObjects)}_t(L,j,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(de,ie),Ae=O.enabled===!1||O.isPresenting===!1||O.hasDepthSensing()===!1,Ae&&ae.addToRenderList(g,L),this.info.render.frame++,me===!0&&X.beginShadows();let H=c.state.shadowsArray;se.render(H,L,j),me===!0&&X.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=g.opaque,k=g.transmissive;if(c.setupLights(),j.isArrayCamera){let pe=j.cameras;if(k.length>0)for(let Se=0,Pe=pe.length;Se<Pe;Se++){let Oe=pe[Se];Fa(V,k,L,Oe)}Ae&&ae.render(L);for(let Se=0,Pe=pe.length;Se<Pe;Se++){let Oe=pe[Se];Ve(g,L,Oe,Oe.viewport)}}else k.length>0&&Fa(V,k,L,j),Ae&&ae.render(L),Ve(g,L,j);D!==null&&E===0&&(Fe.updateMultisampleRenderTarget(D),Fe.updateRenderTargetMipmap(D)),L.isScene===!0&&L.onAfterRender(y,L,j),K.resetDefaultState(),w=-1,S=null,x.pop(),x.length>0?(c=x[x.length-1],me===!0&&X.setGlobalState(y.clippingPlanes,c.state.camera)):c=null,m.pop(),m.length>0?g=m[m.length-1]:g=null};function _t(L,j,H,V){if(L.visible===!1)return;if(L.layers.test(j.layers)){if(L.isGroup)H=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(j);else if(L.isLight)c.pushLight(L),L.castShadow&&c.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||ve.intersectsSprite(L)){V&&z.setFromMatrixPosition(L.matrixWorld).applyMatrix4(T);let Se=B.update(L),Pe=L.material;Pe.visible&&g.push(L,Se,Pe,H,z.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||ve.intersectsObject(L))){let Se=B.update(L),Pe=L.material;if(V&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),z.copy(L.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),z.copy(Se.boundingSphere.center)),z.applyMatrix4(L.matrixWorld).applyMatrix4(T)),Array.isArray(Pe)){let Oe=Se.groups;for(let ke=0,Ye=Oe.length;ke<Ye;ke++){let We=Oe[ke],$e=Pe[We.materialIndex];$e&&$e.visible&&g.push(L,Se,$e,H,z.z,We)}}else Pe.visible&&g.push(L,Se,Pe,H,z.z,null)}}let pe=L.children;for(let Se=0,Pe=pe.length;Se<Pe;Se++)_t(pe[Se],j,H,V)}function Ve(L,j,H,V){let k=L.opaque,pe=L.transmissive,Se=L.transparent;c.setupLightsView(H),me===!0&&X.setGlobalState(y.clippingPlanes,H),V&&Ce.viewport(I.copy(V)),k.length>0&&et(k,j,H),pe.length>0&&et(pe,j,H),Se.length>0&&et(Se,j,H),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function Fa(L,j,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;c.state.transmissionRenderTarget[V.id]===void 0&&(c.state.transmissionRenderTarget[V.id]=new Di(1,1,{generateMipmaps:!0,type:Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float")?nu:oi,minFilter:Ms,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:yt.workingColorSpace}));let pe=c.state.transmissionRenderTarget[V.id],Se=V.viewport||I;pe.setSize(Se.z*y.transmissionResolutionScale,Se.w*y.transmissionResolutionScale);let Pe=y.getRenderTarget(),Oe=y.getActiveCubeFace(),ke=y.getActiveMipmapLevel();y.setRenderTarget(pe),y.getClearColor(le),W=y.getClearAlpha(),W<1&&y.setClearColor(16777215,.5),y.clear(),Ae&&ae.render(H);let Ye=y.toneMapping;y.toneMapping=xr;let We=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),c.setupLightsView(V),me===!0&&X.setGlobalState(y.clippingPlanes,V),et(L,H,V),Fe.updateMultisampleRenderTarget(pe),Fe.updateRenderTargetMipmap(pe),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let ot=0,xt=j.length;ot<xt;ot++){let vt=j[ot],St=vt.object,Ze=vt.geometry,Ot=vt.material,ut=vt.group;if(Ot.side===Oi&&St.layers.test(V.layers)){let qt=Ot.side;Ot.side=Ba,Ot.needsUpdate=!0,ya(St,H,V,Ze,Ot,ut),Ot.side=qt,Ot.needsUpdate=!0,$e=!0}}$e===!0&&(Fe.updateMultisampleRenderTarget(pe),Fe.updateRenderTargetMipmap(pe))}y.setRenderTarget(Pe,Oe,ke),y.setClearColor(le,W),We!==void 0&&(V.viewport=We),y.toneMapping=Ye}function et(L,j,H){let V=j.isScene===!0?j.overrideMaterial:null;for(let k=0,pe=L.length;k<pe;k++){let Se=L[k],Pe=Se.object,Oe=Se.geometry,ke=Se.group,Ye=Se.material;Ye.allowOverride===!0&&V!==null&&(Ye=V),Pe.layers.test(H.layers)&&ya(Pe,j,H,Oe,Ye,ke)}}function ya(L,j,H,V,k,pe){L.onBeforeRender(y,j,H,V,k,pe),L.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),k.onBeforeRender(y,j,H,V,L,pe),k.transparent===!0&&k.side===Oi&&k.forceSinglePass===!1?(k.side=Ba,k.needsUpdate=!0,y.renderBufferDirect(H,j,V,k,L,pe),k.side=fr,k.needsUpdate=!0,y.renderBufferDirect(H,j,V,k,L,pe),k.side=Oi):y.renderBufferDirect(H,j,V,k,L,pe),L.onAfterRender(y,j,H,V,k,pe)}function hn(L,j,H){j.isScene!==!0&&(j=be);let V=Te.get(L),k=c.state.lights,pe=c.state.shadowsArray,Se=k.state.version,Pe=G.getParameters(L,k.state,pe,j,H),Oe=G.getProgramCacheKey(Pe),ke=V.programs;V.environment=L.isMeshStandardMaterial?j.environment:null,V.fog=j.fog,V.envMap=(L.isMeshStandardMaterial?ze:Ue).get(L.envMap||V.environment),V.envMapRotation=V.environment!==null&&L.envMap===null?j.environmentRotation:L.envMapRotation,ke===void 0&&(L.addEventListener("dispose",J),ke=new Map,V.programs=ke);let Ye=ke.get(Oe);if(Ye!==void 0){if(V.currentProgram===Ye&&V.lightsStateVersion===Se)return pn(L,Pe),Ye}else Pe.uniforms=G.getUniforms(L),L.onBeforeCompile(Pe,y),Ye=G.acquireProgram(Pe,Oe),ke.set(Oe,Ye),V.uniforms=Pe.uniforms;let We=V.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(We.clippingPlanes=X.uniform),pn(L,Pe),V.needsLights=Ls(L),V.lightsStateVersion=Se,V.needsLights&&(We.ambientLightColor.value=k.state.ambient,We.lightProbe.value=k.state.probe,We.directionalLights.value=k.state.directional,We.directionalLightShadows.value=k.state.directionalShadow,We.spotLights.value=k.state.spot,We.spotLightShadows.value=k.state.spotShadow,We.rectAreaLights.value=k.state.rectArea,We.ltc_1.value=k.state.rectAreaLTC1,We.ltc_2.value=k.state.rectAreaLTC2,We.pointLights.value=k.state.point,We.pointLightShadows.value=k.state.pointShadow,We.hemisphereLights.value=k.state.hemi,We.directionalShadowMap.value=k.state.directionalShadowMap,We.directionalShadowMatrix.value=k.state.directionalShadowMatrix,We.spotShadowMap.value=k.state.spotShadowMap,We.spotLightMatrix.value=k.state.spotLightMatrix,We.spotLightMap.value=k.state.spotLightMap,We.pointShadowMap.value=k.state.pointShadowMap,We.pointShadowMatrix.value=k.state.pointShadowMatrix),V.currentProgram=Ye,V.uniformsList=null,Ye}function Ya(L){if(L.uniformsList===null){let j=L.currentProgram.getUniforms();L.uniformsList=lu.seqWithValue(j.seq,L.uniforms)}return L.uniformsList}function pn(L,j){let H=Te.get(L);H.outputColorSpace=j.outputColorSpace,H.batching=j.batching,H.batchingColor=j.batchingColor,H.instancing=j.instancing,H.instancingColor=j.instancingColor,H.instancingMorph=j.instancingMorph,H.skinning=j.skinning,H.morphTargets=j.morphTargets,H.morphNormals=j.morphNormals,H.morphColors=j.morphColors,H.morphTargetsCount=j.morphTargetsCount,H.numClippingPlanes=j.numClippingPlanes,H.numIntersection=j.numClipIntersection,H.vertexAlphas=j.vertexAlphas,H.vertexTangents=j.vertexTangents,H.toneMapping=j.toneMapping}function Fi(L,j,H,V,k){j.isScene!==!0&&(j=be),Fe.resetTextureUnits();let pe=j.fog,Se=V.isMeshStandardMaterial?j.environment:null,Pe=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:mo,Oe=(V.isMeshStandardMaterial?ze:Ue).get(V.envMap||Se),ke=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ye=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),We=!!H.morphAttributes.position,$e=!!H.morphAttributes.normal,ot=!!H.morphAttributes.color,xt=xr;V.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(xt=y.toneMapping);let vt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,St=vt!==void 0?vt.length:0,Ze=Te.get(V),Ot=c.state.lights;if(me===!0&&($===!0||L!==S)){let _a=L===S&&V.id===w;X.setState(V,L,_a)}let ut=!1;V.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==Ot.state.version||Ze.outputColorSpace!==Pe||k.isBatchedMesh&&Ze.batching===!1||!k.isBatchedMesh&&Ze.batching===!0||k.isBatchedMesh&&Ze.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Ze.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Ze.instancing===!1||!k.isInstancedMesh&&Ze.instancing===!0||k.isSkinnedMesh&&Ze.skinning===!1||!k.isSkinnedMesh&&Ze.skinning===!0||k.isInstancedMesh&&Ze.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Ze.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Ze.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Ze.instancingMorph===!1&&k.morphTexture!==null||Ze.envMap!==Oe||V.fog===!0&&Ze.fog!==pe||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==X.numPlanes||Ze.numIntersection!==X.numIntersection)||Ze.vertexAlphas!==ke||Ze.vertexTangents!==Ye||Ze.morphTargets!==We||Ze.morphNormals!==$e||Ze.morphColors!==ot||Ze.toneMapping!==xt||Ze.morphTargetsCount!==St)&&(ut=!0):(ut=!0,Ze.__version=V.version);let qt=Ze.currentProgram;ut===!0&&(qt=hn(V,j,k));let ui=!1,La=!1,ci=!1,Xt=qt.getUniforms(),en=Ze.uniforms;if(Ce.useProgram(qt.program)&&(ui=!0,La=!0,ci=!0),V.id!==w&&(w=V.id,La=!0),ui||S!==L){Ce.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Xt.setValue(P,"projectionMatrix",L.projectionMatrix),Xt.setValue(P,"viewMatrix",L.matrixWorldInverse);let ka=Xt.map.cameraPosition;ka!==void 0&&ka.setValue(P,_e.setFromMatrixPosition(L.matrixWorld)),De.logarithmicDepthBuffer&&Xt.setValue(P,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Xt.setValue(P,"isOrthographic",L.isOrthographicCamera===!0),S!==L&&(S=L,La=!0,ci=!0)}if(k.isSkinnedMesh){Xt.setOptional(P,k,"bindMatrix"),Xt.setOptional(P,k,"bindMatrixInverse");let _a=k.skeleton;_a&&(_a.boneTexture===null&&_a.computeBoneTexture(),Xt.setValue(P,"boneTexture",_a.boneTexture,Fe))}k.isBatchedMesh&&(Xt.setOptional(P,k,"batchingTexture"),Xt.setValue(P,"batchingTexture",k._matricesTexture,Fe),Xt.setOptional(P,k,"batchingIdTexture"),Xt.setValue(P,"batchingIdTexture",k._indirectTexture,Fe),Xt.setOptional(P,k,"batchingColorTexture"),k._colorsTexture!==null&&Xt.setValue(P,"batchingColorTexture",k._colorsTexture,Fe));let la=H.morphAttributes;if((la.position!==void 0||la.normal!==void 0||la.color!==void 0)&&R.update(k,H,qt),(La||Ze.receiveShadow!==k.receiveShadow)&&(Ze.receiveShadow=k.receiveShadow,Xt.setValue(P,"receiveShadow",k.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(en.envMap.value=Oe,en.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&j.environment!==null&&(en.envMapIntensity.value=j.environmentIntensity),La&&(Xt.setValue(P,"toneMappingExposure",y.toneMappingExposure),Ze.needsLights&&Cs(en,ci),pe&&V.fog===!0&&ce.refreshFogUniforms(en,pe),ce.refreshMaterialUniforms(en,V,Y,ge,c.state.transmissionRenderTarget[L.id]),lu.upload(P,Ya(Ze),en,Fe)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(lu.upload(P,Ya(Ze),en,Fe),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Xt.setValue(P,"center",k.center),Xt.setValue(P,"modelViewMatrix",k.modelViewMatrix),Xt.setValue(P,"normalMatrix",k.normalMatrix),Xt.setValue(P,"modelMatrix",k.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let _a=V.uniformsGroups;for(let ka=0,Lo=_a.length;ka<Lo;ka++){let ki=_a[ka];ye.update(ki,qt),ye.bind(ki,qt)}}return qt}function Cs(L,j){L.ambientLightColor.needsUpdate=j,L.lightProbe.needsUpdate=j,L.directionalLights.needsUpdate=j,L.directionalLightShadows.needsUpdate=j,L.pointLights.needsUpdate=j,L.pointLightShadows.needsUpdate=j,L.spotLights.needsUpdate=j,L.spotLightShadows.needsUpdate=j,L.rectAreaLights.needsUpdate=j,L.hemisphereLights.needsUpdate=j}function Ls(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(L,j,H){let V=Te.get(L);V.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Te.get(L.texture).__webglTexture=j,Te.get(L.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:H,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,j){let H=Te.get(L);H.__webglFramebuffer=j,H.__useDefaultFramebuffer=j===void 0};let As=P.createFramebuffer();this.setRenderTarget=function(L,j=0,H=0){D=L,A=j,E=H;let V=!0,k=null,pe=!1,Se=!1;if(L){let Oe=Te.get(L);if(Oe.__useDefaultFramebuffer!==void 0)Ce.bindFramebuffer(P.FRAMEBUFFER,null),V=!1;else if(Oe.__webglFramebuffer===void 0)Fe.setupRenderTarget(L);else if(Oe.__hasExternalTextures)Fe.rebindTextures(L,Te.get(L.texture).__webglTexture,Te.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let We=L.depthTexture;if(Oe.__boundDepthTexture!==We){if(We!==null&&Te.has(We)&&(L.width!==We.image.width||L.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(L)}}let ke=L.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(Se=!0);let Ye=Te.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Ye[j])?k=Ye[j][H]:k=Ye[j],pe=!0):L.samples>0&&Fe.useMultisampledRTT(L)===!1?k=Te.get(L).__webglMultisampledFramebuffer:Array.isArray(Ye)?k=Ye[H]:k=Ye,I.copy(L.viewport),U.copy(L.scissor),te=L.scissorTest}else I.copy(Le).multiplyScalar(Y).floor(),U.copy(xe).multiplyScalar(Y).floor(),te=Re;if(H!==0&&(k=As),Ce.bindFramebuffer(P.FRAMEBUFFER,k)&&V&&Ce.drawBuffers(L,k),Ce.viewport(I),Ce.scissor(U),Ce.setScissorTest(te),pe){let Oe=Te.get(L.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+j,Oe.__webglTexture,H)}else if(Se){let Oe=j;for(let ke=0;ke<L.textures.length;ke++){let Ye=Te.get(L.textures[ke]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+ke,Ye.__webglTexture,H,Oe)}}else if(L!==null&&H!==0){let Oe=Te.get(L.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Oe.__webglTexture,H)}w=-1},this.readRenderTargetPixels=function(L,j,H,V,k,pe,Se,Pe=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Te.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Se!==void 0&&(Oe=Oe[Se]),Oe){Ce.bindFramebuffer(P.FRAMEBUFFER,Oe);try{let ke=L.textures[Pe],Ye=ke.format,We=ke.type;if(!De.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=L.width-V&&H>=0&&H<=L.height-k&&(L.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Pe),P.readPixels(j,H,V,k,Q.convert(Ye),Q.convert(We),pe))}finally{let ke=D!==null?Te.get(D).__webglFramebuffer:null;Ce.bindFramebuffer(P.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(L,j,H,V,k,pe,Se,Pe=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Te.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Se!==void 0&&(Oe=Oe[Se]),Oe)if(j>=0&&j<=L.width-V&&H>=0&&H<=L.height-k){Ce.bindFramebuffer(P.FRAMEBUFFER,Oe);let ke=L.textures[Pe],Ye=ke.format,We=ke.type;if(!De.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let $e=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,$e),P.bufferData(P.PIXEL_PACK_BUFFER,pe.byteLength,P.STREAM_READ),L.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Pe),P.readPixels(j,H,V,k,Q.convert(Ye),Q.convert(We),0);let ot=D!==null?Te.get(D).__webglFramebuffer:null;Ce.bindFramebuffer(P.FRAMEBUFFER,ot);let xt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await BC(P,xt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,$e),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,pe),P.deleteBuffer($e),P.deleteSync(xt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,j=null,H=0){let V=Math.pow(2,-H),k=Math.floor(L.image.width*V),pe=Math.floor(L.image.height*V),Se=j!==null?j.x:0,Pe=j!==null?j.y:0;Fe.setTexture2D(L,0),P.copyTexSubImage2D(P.TEXTURE_2D,H,0,0,Se,Pe,k,pe),Ce.unbindTexture()};let yr=P.createFramebuffer(),Co=P.createFramebuffer();this.copyTextureToTexture=function(L,j,H=null,V=null,k=0,pe=null){pe===null&&(k!==0?(Ql("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=k,k=0):pe=0);let Se,Pe,Oe,ke,Ye,We,$e,ot,xt,vt=L.isCompressedTexture?L.mipmaps[pe]:L.image;if(H!==null)Se=H.max.x-H.min.x,Pe=H.max.y-H.min.y,Oe=H.isBox3?H.max.z-H.min.z:1,ke=H.min.x,Ye=H.min.y,We=H.isBox3?H.min.z:0;else{let la=Math.pow(2,-k);Se=Math.floor(vt.width*la),Pe=Math.floor(vt.height*la),L.isDataArrayTexture?Oe=vt.depth:L.isData3DTexture?Oe=Math.floor(vt.depth*la):Oe=1,ke=0,Ye=0,We=0}V!==null?($e=V.x,ot=V.y,xt=V.z):($e=0,ot=0,xt=0);let St=Q.convert(j.format),Ze=Q.convert(j.type),Ot;j.isData3DTexture?(Fe.setTexture3D(j,0),Ot=P.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(Fe.setTexture2DArray(j,0),Ot=P.TEXTURE_2D_ARRAY):(Fe.setTexture2D(j,0),Ot=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,j.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,j.unpackAlignment);let ut=P.getParameter(P.UNPACK_ROW_LENGTH),qt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),ui=P.getParameter(P.UNPACK_SKIP_PIXELS),La=P.getParameter(P.UNPACK_SKIP_ROWS),ci=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,vt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,vt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ke),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ye),P.pixelStorei(P.UNPACK_SKIP_IMAGES,We);let Xt=L.isDataArrayTexture||L.isData3DTexture,en=j.isDataArrayTexture||j.isData3DTexture;if(L.isDepthTexture){let la=Te.get(L),_a=Te.get(j),ka=Te.get(la.__renderTarget),Lo=Te.get(_a.__renderTarget);Ce.bindFramebuffer(P.READ_FRAMEBUFFER,ka.__webglFramebuffer),Ce.bindFramebuffer(P.DRAW_FRAMEBUFFER,Lo.__webglFramebuffer);for(let ki=0;ki<Oe;ki++)Xt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Te.get(L).__webglTexture,k,We+ki),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Te.get(j).__webglTexture,pe,xt+ki)),P.blitFramebuffer(ke,Ye,Se,Pe,$e,ot,Se,Pe,P.DEPTH_BUFFER_BIT,P.NEAREST);Ce.bindFramebuffer(P.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(k!==0||L.isRenderTargetTexture||Te.has(L)){let la=Te.get(L),_a=Te.get(j);Ce.bindFramebuffer(P.READ_FRAMEBUFFER,yr),Ce.bindFramebuffer(P.DRAW_FRAMEBUFFER,Co);for(let ka=0;ka<Oe;ka++)Xt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,la.__webglTexture,k,We+ka):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,la.__webglTexture,k),en?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,_a.__webglTexture,pe,xt+ka):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,_a.__webglTexture,pe),k!==0?P.blitFramebuffer(ke,Ye,Se,Pe,$e,ot,Se,Pe,P.COLOR_BUFFER_BIT,P.NEAREST):en?P.copyTexSubImage3D(Ot,pe,$e,ot,xt+ka,ke,Ye,Se,Pe):P.copyTexSubImage2D(Ot,pe,$e,ot,ke,Ye,Se,Pe);Ce.bindFramebuffer(P.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else en?L.isDataTexture||L.isData3DTexture?P.texSubImage3D(Ot,pe,$e,ot,xt,Se,Pe,Oe,St,Ze,vt.data):j.isCompressedArrayTexture?P.compressedTexSubImage3D(Ot,pe,$e,ot,xt,Se,Pe,Oe,St,vt.data):P.texSubImage3D(Ot,pe,$e,ot,xt,Se,Pe,Oe,St,Ze,vt):L.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,pe,$e,ot,Se,Pe,St,Ze,vt.data):L.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,pe,$e,ot,vt.width,vt.height,St,vt.data):P.texSubImage2D(P.TEXTURE_2D,pe,$e,ot,Se,Pe,St,Ze,vt);P.pixelStorei(P.UNPACK_ROW_LENGTH,ut),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,qt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ui),P.pixelStorei(P.UNPACK_SKIP_ROWS,La),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ci),pe===0&&j.generateMipmaps&&P.generateMipmap(Ot),Ce.unbindTexture()},this.initRenderTarget=function(L){Te.get(L).__webglFramebuffer===void 0&&Fe.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Fe.setTextureCube(L,0):L.isData3DTexture?Fe.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Fe.setTexture2DArray(L,0):Fe.setTexture2D(L,0),Ce.unbindTexture()},this.resetState=function(){A=0,E=0,D=null,Ce.reset(),K.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let a=this.getContext();a.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),a.unpackColorSpace=yt._getUnpackColorSpace()}};var Fm=class extends go{constructor(){super();let e=new ys;e.deleteAttribute("uv");let a=new Ni({side:Ba}),n=new Ni,i=new Ss(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new Ut(e,a);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let s=new ld(e,n,6),o=new Oa;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),s.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),s.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),s.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),s.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),s.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),s.setMatrixAt(5,o.matrix),this.add(s);let l=new Ut(e,du(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let u=new Ut(e,du(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);let d=new Ut(e,du(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);let h=new Ut(e,du(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let f=new Ut(e,du(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let p=new Ut(e,du(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(a=>{a.isMesh&&(e.add(a.geometry),e.add(a.material))});for(let a of e)a.dispose()}};function du(t){return new gd({color:0,emissive:16777215,emissiveIntensity:t})}var To=at(kt(),1),fu=[{id:"glass",label:"\u6DB2\u6001\u5149\u5B66\u73BB\u7483",main:{color:14412542,metalness:.04,roughness:.05,transmission:.94,thickness:2.2,ior:1.52,iridescence:1,iridescenceIOR:1.38,clearcoat:1,clearcoatRoughness:.04,attenuationColor:new nt(6514417),attenuationDistance:2.4},ring:{color:14870768,metalness:.96,roughness:.14},core:{color:8490232,emissive:5195493,emissiveIntensity:1.2}},{id:"titanium",label:"\u62C9\u4E1D\u6697\u949B\u91D1\u5C5E",main:{color:3882836,metalness:.96,roughness:.18,transmission:0,thickness:0,ior:1.5,iridescence:.55,iridescenceIOR:1.6,clearcoat:.9,clearcoatRoughness:.12,attenuationColor:new nt(3718648),attenuationDistance:3},ring:{color:9684477,metalness:.92,roughness:.12},core:{color:3718648,emissive:165063,emissiveIntensity:1.6}},{id:"prism",label:"\u5168\u606F\u68F1\u955C\u6676\u4F53",main:{color:16109822,metalness:.12,roughness:.03,transmission:.92,thickness:2.8,ior:1.72,iridescence:1,iridescenceIOR:1.85,clearcoat:1,clearcoatRoughness:.02,attenuationColor:new nt(11032055),attenuationDistance:1.8},ring:{color:16317180,metalness:.98,roughness:.08},core:{color:12616956,emissive:8141549,emissiveIntensity:1.5}}];function Ly(){let t=(0,Ts.useRef)(null),[e,a]=(0,Ts.useState)("glass"),n=(0,Ts.useRef)("glass");return(0,Ts.useEffect)(()=>{n.current=e},[e]),(0,Ts.useEffect)(()=>{let i=t.current;if(!i)return;let r;try{r=new Om({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return}r.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),r.toneMapping=Yp,r.toneMappingExposure=1.18,r.outputColorSpace=$a,i.appendChild(r.domElement),r.domElement.style.width="100%",r.domElement.style.height="100%",r.domElement.style.display="block";let s=new go,o=new Ua(36,1,.1,100);o.position.set(0,0,7.4);let l=new uu(r),u=l.fromScene(new Fm,.04).texture;s.environment=u;let d=new _d(14739455,2.8);d.position.set(4.5,5.5,5),s.add(d);let h=new Ss(8490232,22,18);h.position.set(-4.2,2.2,-2.5),s.add(h);let f=new Ss(3718648,16,16);f.position.set(3.8,-3.2,2.8),s.add(f);let p=new cr;s.add(p);let v=new pd(1.16,.34,220,44,2,3),_=new md(fu[0].main),g=new Ut(v,_);p.add(g);let c=new tu(2.05,.018,24,160),m=new Ni(fu[0].ring),x=new Ut(c,m);x.rotation.set(1.15,.3,0),p.add(x);let y=new tu(1.78,.012,20,140),C=new Ut(y,m);C.rotation.set(-.85,.65,.25),p.add(C);let A=new dd(.46,0),E=new Ni({...fu[0].core,metalness:.4,roughness:.15}),D=new Ut(A,E);p.add(D);let w=new hd(.055,24,24),S=[];for(let be=0;be<3;be++){let Ae=new Ut(w,m);p.add(Ae),S.push({mesh:Ae,radius:2.05,offset:be/3*Math.PI*2})}let I=be=>{let Ae=fu.find(Ke=>Ke.id===be)||fu[0];_.color.setHex(Ae.main.color),_.metalness=Ae.main.metalness,_.roughness=Ae.main.roughness,_.transmission=Ae.main.transmission,_.thickness=Ae.main.thickness,_.ior=Ae.main.ior,_.iridescence=Ae.main.iridescence,_.iridescenceIOR=Ae.main.iridescenceIOR,_.clearcoat=Ae.main.clearcoat,_.clearcoatRoughness=Ae.main.clearcoatRoughness,_.attenuationColor.copy(Ae.main.attenuationColor),_.attenuationDistance=Ae.main.attenuationDistance,_.envMapIntensity=be==="titanium"?2.2:1.5,_.needsUpdate=!0,m.color.setHex(Ae.ring.color),m.metalness=Ae.ring.metalness,m.roughness=Ae.ring.roughness,E.color.setHex(Ae.core.color),E.emissive.setHex(Ae.core.emissive),E.emissiveIntensity=Ae.core.emissiveIntensity},U="glass",te=()=>{let be=i.clientWidth||440,Ae=i.clientHeight||440;o.aspect=be/Math.max(Ae,1),o.updateProjectionMatrix(),r.setSize(be,Ae,!1)};te();let le=new ResizeObserver(te);le.observe(i);let W=!1,ne=0,ge=0,Y=.4,de=.22,ie=.4,Le=.22,xe=0,Re=0,ve=be=>{W=!0,ne=be.clientX,ge=be.clientY},me=be=>{let Ae=i.getBoundingClientRect();xe=((be.clientX-Ae.left)/Math.max(Ae.width,1)-.5)*.5,Re=((be.clientY-Ae.top)/Math.max(Ae.height,1)-.5)*.4,W&&(Y+=(be.clientX-ne)*.01,de=Math.max(-1.1,Math.min(1.1,de+(be.clientY-ge)*.01)),ne=be.clientX,ge=be.clientY)},$=()=>{W=!1};i.addEventListener("pointerdown",ve),window.addEventListener("pointermove",me,{passive:!0}),window.addEventListener("pointerup",$);let T=0,_e=performance.now(),z=be=>{T=requestAnimationFrame(z);let Ae=(be-_e)*.001;n.current!==U&&(U=n.current,I(U)),W||(Y+=.0045),ie+=(Y+xe-ie)*.08,Le+=(de+Re-Le)*.08,p.rotation.y=ie,p.rotation.x=Le,p.position.y=Math.sin(Ae*1.15)*.12,D.rotation.y=-Ae*.9,D.rotation.x=Ae*.55,x.rotation.z=Ae*.22,C.rotation.z=-Ae*.18,S.forEach((Ke,P)=>{let we=Ae*.75+Ke.offset;Ke.mesh.position.set(Math.cos(we)*Ke.radius,Math.sin(we*1.3+P)*.62,Math.sin(we)*Ke.radius*.7)}),r.render(s,o)};return T=requestAnimationFrame(z),()=>{cancelAnimationFrame(T),le.disconnect(),i.removeEventListener("pointerdown",ve),window.removeEventListener("pointermove",me),window.removeEventListener("pointerup",$),v.dispose(),_.dispose(),c.dispose(),y.dispose(),m.dispose(),A.dispose(),E.dispose(),w.dispose(),u.dispose(),l.dispose(),r.dispose(),r.domElement.parentNode===i&&i.removeChild(r.domElement)}},[]),(0,To.jsxs)("div",{className:"spline-stage",children:[(0,To.jsx)("div",{className:"spline-canvas-host",ref:t,"aria-label":"\u4EA4\u4E92\u5F0F\u5B9E\u65F6 PBR \u6DB2\u6001\u5149\u5B66\u73BB\u7483 3D \u96D5\u5851"}),(0,To.jsx)("div",{className:"spline-controls",role:"group","aria-label":"\u5B9E\u65F6 PBR \u6750\u8D28\u5207\u6362",children:fu.map(i=>(0,To.jsx)("button",{type:"button",className:`spline-pill${e===i.id?" is-active":""}`,onClick:()=>a(i.id),children:i.label},i.id))}),(0,To.jsx)("div",{className:"spline-hint",children:"\u62D6\u52A8 360\xB0 \u65CB\u8F6C\u5B9E\u65F6 Three.js PBR \u96D5\u5851 \xB7 \u70B9\u51FB\u5207\u6362\u5149\u5B66\u6750\u8D28"})]})}var M=at(kt(),1),hO=[{title:"3D \u5DE5\u4E1A\u6C34\u5BC6\u62C6\u4EF6 \xB7 .3MF",description:"\u539F\u751F\u89E3\u6790 .GLB / .STL\uFF0C949ms \u6C34\u5BC6\u5E03\u5C14\u62C6\u4EF6\uFF0C\u81EA\u52A8\u751F\u6210\u71D5\u5C3E\u69AB\u3001\u5F3A\u78C1\u6C89\u5B54\u4E0E\u62D3\u7AF9\u6446\u76D8\u3002",visual:"analytics"},{title:"8K 300DPI CMYK \u5370\u524D",description:"\u672C\u673A Vulkan GPU 8K \u8D85\u5206\uFF0C\u76F4\u51FA 3mm \u51FA\u8840\u88C1\u5207\u5370\u5237 PDF/TIFF\u3001\u771F\u5206\u5C42 .PSD \u4E0E\u5168\u5F69 SVG\u3002",visual:"dashboard"},{title:"\u591A\u6A21\u578B Agent \xB7 27 \u9879\u539F\u751F\u5DE5\u5177",description:"\u5F00\u7BB1\u76F4\u8FDE\u5B98\u65B9\u4E91\u7AEF API \u70B9\u6570\uFF08\u514D\u914D Key\uFF09\uFF0C\u540C\u65F6\u5168\u6863 0% \u62BD\u6210\u653E\u884C\u81EA\u6709 Gemini / Claude / GPT / DeepSeek / Ollama \u4E0E\u4E2A\u4EBA Google Flow\u3002",visual:"collaboration",colSpan:2,rowSpan:2},{title:"EditRoom 48kHz & \u526A\u6620\u4E13\u4E1A\u7248\u76F4\u5199",description:"AI \u7741\u773C\u770B\u5173\u952E\u5E27\u5BA1\u7247\uFF0C\u79BB\u7EBF\u65C1\u767D\u81EA\u52A8\u89E6\u53D1 -12dB BGM \u95EA\u907F\uFF0C60fps H.264 \u6210\u7247\u5E76\u4E00\u952E\u76F4\u5199\u526A\u6620\u5DE5\u7A0B\u8349\u7A3F\u7BB1\u3002",visual:"automation",colSpan:2,rowSpan:2},{title:"23 \u7AD9\u96F6 Key \u6B63\u7248\u7D20\u6750\u4E0E\u5DE5\u5177\u7BB1",description:"NB3 8 \u5927\u5168\u753B\u5E45\u4EA4\u4E92\u5DE5\u574A\u4E09\u5F15\u64CE\u81EA\u7531\u5207\u6362\uFF0C23 \u4E2A\u514D Key \u5F00\u653E\u7D20\u6750\u7AD9\u76F4\u5165\u753B\u5E03\u3002",visual:"integration"},{title:"0-Python DPAPI & \u672C\u673A\u9690\u79C1\u5B89\u5168",description:"\u672A\u53D1\u65B0\u54C1\u3001\u63D0\u793A\u8BCD\u4E0E\u753B\u5E03\u539F\u56FE 100% \u7559\u5B58\u672C\u673A\u786C\u76D8\uFF0C\u539F\u751F DPAPI \u52A0\u5BC6\u5B58\u5BC6\u94A5\uFF0CEd25519 \u5546\u4E1A\u9A8C\u7B7E\u4E0E\u4E00\u952E .zip \u5F52\u6863\u3002",visual:"security"}],pO=[{idx:"01 / PARTING STUDIO",badge:".3MF + A4 \u62A5\u4EF7",title:"Manifold \u6BEB\u79D2\u6C34\u5BC6\u62C6\u4EF6",desc:"\u5F7B\u5E95\u544A\u522B AI \u767D\u6A21\u7834\u9762\u65E0\u6CD5\u6253\u5370\u7684\u6B7B\u5C40\u3002\u771F\u5B9E\u4F53\u79EF\u6D4B\u91CF\u3001\u5706\u67F1\u5B9A\u4F4D\u9500\u3001\u9632\u65CB\u71D5\u5C3E\u69AB\u4E0E\u5F3A\u78C1\u6C89\u5B54\u4E00\u952E\u751F\u6210\uFF0C\u9644\u5E26 5 \u5DE5\u827A\u514B\u91CD\u62A5\u4EF7\u7532\u65B9\u63D0\u6848 PDF\u3002",footL:"\u516C\u5DEE\u95F4\u9699 +0.15 mm",footR:"Pro \u8D77 0 \u70B9\u65E0\u9650"},{idx:"02 / PRINTPRESS 8K",badge:"300DPI CMYK",title:"\u5370\u5382\u7EA7 8K \u51FA\u8840\u5206\u8272\u6BCD\u7248",desc:"\u4E0D\u518D\u88AB\u5370\u5382\u4EE5 1K RGB \u5E9F\u56FE\u6253\u56DE\u3002\u672C\u673A Vulkan GPU 8K \u65E0\u635F\u653E\u5927\uFF0C\u4E00\u952E\u53E0\u52A0 3mm \u51FA\u8840\u7EBF\u4E0E\u88C1\u5207\u6807\u8BB0\uFF0C\u76F4\u51FA\u5370\u5237\u7EA7 CMYK PDF \u4E0E TIFF\u3002",footL:"7750 \xD7 7750 px",footR:"\u771F CMYK \u5206\u8272"},{idx:"03 / LAYERED PSD & SVG",badge:"Z-ORDER .PSD",title:"\u900F\u660E\u62C6\u5C42\u4E0E\u5168\u5F69\u77E2\u91CF\u91CD\u6784",desc:"\u5C06\u590D\u6742\u6D77\u62A5\u81EA\u52A8\u62C6\u89E3\u4E3A\u72EC\u7ACB\u900F\u660E\u524D\u666F\u4E0E\u80CC\u666F\uFF0C\u81EA\u7531\u8C03\u6574 Z \u8F74\u5C42\u5E8F\u5BFC\u51FA\u771F\u5206\u5C42 .PSD \u8FDB Photoshop \u7CBE\u4FEE\uFF0C\u6216\u7528 Rust VTracer \u77E2\u91CF\u5316\u4E3A\u65E0\u9650\u653E\u5927 SVG\u3002",footL:"\u539F\u751F Photoshop \u53EF\u7F16",footR:"Rust VTracer"},{idx:"04 / EDITROOM PRO",badge:"\u526A\u6620\u5DE5\u7A0B\u76F4\u5199",title:"48kHz \u81EA\u52A8\u95EA\u907F\u4E0E\u8349\u7A3F\u8854\u63A5",desc:"\u628A\u4EA7\u54C1\u56FE\u4E0E\u5206\u955C\u76F4\u63A5\u63A8\u8FDB\u591A\u8F68\u65F6\u95F4\u8F74\uFF1A\u79BB\u7EBF\u914D\u97F3\u81EA\u52A8\u538B\u4F4E\u80CC\u666F\u97F3\u4E50 -12dB\uFF0CAI \u5BFC\u6F14\u62BD\u5E27\u7ED9\u8282\u594F\u5EFA\u8BAE\uFF0C\u6210\u7247\u6216\u526A\u6620\u8349\u7A3F\u4E00\u952E\u4EA4\u4ED8\u3002",footL:"48 kHz \xB7 60 fps",footR:"\u76F4\u5199\u526A\u6620\u4E13\u4E1A\u7248"}],mO=[{link:"#pricing",text:"8K CMYK \u5370\u524D",marquee:"8K 300DPI CMYK \xB7 3MM \u51FA\u8840 PDF \xB7 \u771F\u5206\u5C42 .PSD \xB7 \u672C\u673A\u96F6\u62BD\u6210",meta:"300DPI \u5370\u5237\u6BCD\u7248"},{link:"#pricing",text:"3D \u6C34\u5BC6\u62C6\u4EF6",marquee:"MANIFOLD .GLB/.STL \xB7 \u9632\u65CB\u71D5\u5C3E\u69AB \xB7 \u62D3\u7AF9 .3MF \xB7 \u7532\u65B9\u514B\u91CD\u62A5\u4EF7",meta:"949ms \u672C\u673A\u5B9E\u6D4B"},{link:"#pricing",text:"\u526A\u6620\u76F4\u5199\u8349\u7A3F",marquee:"EDITROOM PRO \xB7 48KHZ \u81EA\u52A8\u95EA\u907F -12DB \xB7 AI \u770B\u5E27\u5BFC\u6F14 \xB7 \u76F4\u5199\u526A\u6620",meta:"\u544A\u522B\u624B\u52A8\u642C\u7D20\u6750"},{link:"#pricing",text:"\u5B98\u65B9\u4E91\u7B97\u529B + BYOK",marquee:"\u5168\u7CFB\u5F00\u7BB1\u542B\u5B98\u65B9\u4E91\u7AEF API \u70B9\u6570 \xB7 100\u70B9=\xA51 \u900F\u660E\u8BA1\u8D39 \xB7 \u5168\u6863 0% \u62BD\u6210\u653E\u884C BYOK \u4E0E FLOW",meta:"\u65B0\u624B\u6781\u5BA2\u5168\u8986\u76D6"},{link:"#pricing",text:"\u672C\u673A\u65B0\u54C1\u4FDD\u5BC6",marquee:"DPAPI \u539F\u751F\u52A0\u5BC6\u51ED\u636E \xB7 ED25519 \u6570\u5B57\u7B7E\u540D\u9A8C\u7B7E \xB7 \u63D0\u793A\u8BCD\u753B\u5E03\u7EDD\u4E0D\u4E0A\u4E91",meta:"\u672A\u53D1\u65B0\u54C1\u4E0D\u4E0A\u4E91"}],gO=[{action:"\u8F7B\u4EAB\u5BF9\u8BDD\uFF08DeepSeek\uFF09",free:"\u8D77\u6B65\u7EA6 5 \u70B9/\u8F6E\uFF08\u6309 Token \u5B9E\u8BA1\uFF09",plus:"\u8D77\u6B65\u7EA6 5 \u70B9/\u8F6E",pro:"\u8D77\u6B65\u7EA6 5 \u70B9/\u8F6E",local:"\u81EA\u6709 Key 0 \u70B9 \xB7 \u52A0\u6CB9\u5305\u540C\u4EF7"},{action:"\u6807\u51C6\u5BF9\u8BDD\uFF08Gemini Flash\uFF09",free:"\u7EA6 14 \u70B9/\u8F6E\uFF08\u6309 Token \u5B9E\u8BA1\uFF09",plus:"\u7EA6 14 \u70B9/\u8F6E",pro:"\u7EA6 14 \u70B9/\u8F6E",local:"\u81EA\u6709 Key 0 \u70B9 \xB7 \u52A0\u6CB9\u5305\u540C\u4EF7"},{action:"\u65D7\u8230\u591A\u6B65 Agent\uFF08Claude / GPT\uFF09",free:"\u9700\u5347\u7EA7 Pro \u89E3\u9501",plus:"\u9700\u5347\u7EA7 Pro \u89E3\u9501",pro:"\u6309\u5B9E\u9645 Token \u5B9E\u8BA1\uFF08\u7EA6 95\u2013270 \u70B9\uFF09",local:"\u81EA\u6709 Key 0 \u70B9 \xB7 \u52A0\u6CB9\u5305\u540C\u4EF7",freeDim:!0,plusDim:!0},{action:"\u6807\u51C6\u751F\u56FE\uFF08Nano Banana / Imagen 4\uFF09",free:"75 \u70B9 / \u5F20",plus:"75 \u70B9 / \u5F20",pro:"75 \u70B9 / \u5F20",local:"\u81EA\u6709 Key/Flow 0 \u70B9 \xB7 \u52A0\u6CB9\u5305 75 \u70B9"},{action:"\u65D7\u8230\u7CBE\u7ED8\uFF08Nano Pro / GPT Image\uFF09",free:"\u9700\u5347\u7EA7 Pro \u89E3\u9501",plus:"\u9700\u5347\u7EA7 Pro \u89E3\u9501",pro:"120\u2013350 \u70B9 / \u5F20",local:"\u81EA\u6709 Key/Flow 0 \u70B9 \xB7 \u52A0\u6CB9\u5305\u540C\u4EF7",freeDim:!0,plusDim:!0},{action:"\u4E91\u7AEF 3D \u5EFA\u6A21\uFF08Tripo / Meshy\uFF09",free:"\u9700\u5347\u7EA7 Pro \u89E3\u9501",plus:"\u9700\u5347\u7EA7 Pro \u89E3\u9501",pro:"600\u2013800 \u70B9",local:"\u81EA\u6709 3D Key 0 \u70B9 \xB7 \u52A0\u6CB9\u5305\u540C\u4EF7",freeDim:!0,plusDim:!0},{action:"5 \u79D2 AI \u89C6\u9891\uFF08Kling / Veo\uFF09",free:"\u9700\u5347\u7EA7 Pro \u89E3\u9501",plus:"\u9700\u5347\u7EA7 Pro \u89E3\u9501",pro:"700\u20134,000 \u70B9",local:"\u4E2A\u4EBA Flow 0 \u70B9 \xB7 \u52A0\u6CB9\u5305\u540C\u4EF7",freeDim:!0,plusDim:!0},{action:"\u672C\u673A 3D \u62C6\u4EF6 / 8K CMYK / PSD / \u526A\u6620\u76F4\u5199",free:"\u5404\u8D60 2 \u6B21\u5BFC\u51FA\uFF08\u4E0E API \u70B9\u6570\u5206\u79BB\uFF09",plus:"20 \u6B21 / \u6708\uFF08\u4E0D\u6263 API \u70B9\u6570\uFF09",pro:"0 \u70B9\u65E0\u9650\u5546\u7528",local:"0 \u70B9\u6C38\u4E45\u65E0\u9650",highlightPaid:!0},{action:"\u81EA\u6709 API Key / \u4E2A\u4EBA Google Flow & 23 \u7AD9\u7D20\u6750",free:"0 \u70B9\uFF087 \u5929\u4F53\u9A8C\u671F\u5185\u653E\u884C\uFF09",plus:"0% \u62BD\u6210\u653E\u884C",pro:"0% \u62BD\u6210 + \u6DF7\u5408\u53CC\u64CE\u5BB9\u707E",local:"0% \u62BD\u6210\u6C38\u4E45\u65E0\u9650",freeZero:!0,highlightPaid:!0}],m2=[{id:"topup2900",kicker:"PERMANENT TOP-UP \xB7 \u6C38\u4E0D\u6E05\u96F6",name:"2,900 \u70B9\u7B97\u529B\u52A0\u6CB9\u5305",credits:"2,900 \u70B9",price:29,unit:"/ 2,900 \u70B9",badge:"\u5165\u95E8\u8865\u7ED9",note:"\u6298\u5408 \xA50.0100/\u70B9 \xB7 \u6C38\u4E0D\u6E05\u96F6 \xB7 \u5168\u7248\u672C\uFF08\u542B Local \u4E70\u65AD\uFF09\u5747\u53EF\u8D2D"},{id:"topup10500",kicker:"PERMANENT TOP-UP \xB7 \u70ED\u95E8\u52A0\u8D2D",name:"10,500 \u70B9\u7B97\u529B\u52A0\u6CB9\u5305",credits:"10,500 \u70B9",price:99,unit:"/ 10,500 \u70B9",badge:"\u{1F525} \u8D60 6% \xB7 \u6700\u70ED\u95E8",popular:!0,note:"\u6298\u5408 \xA50.0094/\u70B9 \xB7 \u6C38\u4E0D\u6E05\u96F6 \xB7 \u5148\u6263\u6708\u5EA6\u518D\u6263\u6C38\u4E45"},{id:"topup33000",kicker:"PERMANENT TOP-UP \xB7 \u521B\u4F5C\u8005\u4F18\u9009",name:"33,000 \u70B9\u7B97\u529B\u52A0\u6CB9\u5305",credits:"33,000 \u70B9",price:299,unit:"/ 33,000 \u70B9",badge:"\u8D60 10%",note:"\u6298\u5408 \xA50.0091/\u70B9 \xB7 \u6C38\u4E0D\u6E05\u96F6 \xB7 \u9AD8\u9891\u751F\u56FE / 3D / \u89C6\u9891\u4F18\u9009"},{id:"topup115000",kicker:"PERMANENT TOP-UP \xB7 \u5DE5\u4F5C\u5BA4\u50A8\u5907",name:"115,000 \u70B9\u7B97\u529B\u52A0\u6CB9\u5305",credits:"115,000 \u70B9",price:999,unit:"/ 115,000 \u70B9",badge:"\u8D60 15% \xB7 \u6700\u5212\u7B97",note:"\u6298\u5408 \xA50.0087/\u70B9 \xB7 \u6C38\u4E0D\u6E05\u96F6 \xB7 \u5DE5\u4F5C\u5BA4\u5927\u989D\u957F\u671F\u50A8\u5907"}],xO=[{q:"\u4E0B\u8F7D\u9700\u8981\u7F51\u76D8\u5BA2\u6237\u7AEF\u5417\uFF1F\u4E0D\u61C2\u4EE3\u7801\u548C API Key \u80FD\u5F00\u7BB1\u76F4\u63A5\u7528\u5417\uFF1F",a:"\u5B8C\u5168\u65E0\u9700\u7F51\u76D8\u5BA2\u6237\u7AEF\uFF0C\u4E5F\u65E0\u9700\u63D0\u53D6\u7801\u3002\u5B98\u7F51\u63D0\u4F9B\u514D\u767B\u5F55\u9AD8\u901F\u76F4\u94FE\u4E0E\u56FD\u5185\u52A0\u901F\u955C\u50CF\uFF0C\u76F4\u63A5\u4E0B\u8F7D\u4E13\u4E1A\u56FE\u5F62\u5B89\u88C5\u7A0B\u5E8F AXON-Workbench-Setup-v1.2.0.exe\uFF08220.8 MB\uFF09\uFF0C\u53CC\u51FB\u5B89\u88C5\u5373\u53EF\uFF08\u5982 Windows \u9996\u6B21\u5F39\u51FA SmartScreen \u63D0\u793A\uFF0C\u70B9\u300C\u66F4\u591A\u4FE1\u606F \u2192 \u4ECD\u8981\u8FD0\u884C\u300D\u5373\u53EF\uFF09\u3002AXON Free / Plus / Pro / Ultra \u5168\u7CFB\u5F00\u7BB1\u5373\u542B\u5B98\u65B9\u4E91\u7AEF API \u70B9\u6570\uFF0C\u65B0\u624B\u96F6\u914D\u7F6E Key \u5373\u53EF\u76F4\u63A5\u5BF9\u8BDD\u3001\u751F\u56FE\u4E0E\u8DD1\u901A 27 \u9879 Agent \u5DE5\u5177\u3002"},{q:"AXON Free \u514D\u8D39\u4F53\u9A8C\u7248\u7684 200 \u70B9\u548C\u672C\u673A\u5404 2 \u6B21\u5BFC\u51FA\u600E\u4E48\u7B97\uFF1F",a:"\u6BCF\u53F0\u65B0\u7535\u8111\u9996\u4E2A\u6CE8\u518C\u8D26\u53F7\u81EA\u52A8\u83B7\u8D60 7 \u5929\u4F53\u9A8C\u671F + 200 \u70B9\u5B98\u65B9\u4E91\u7B97\u529B\uFF08\u9002\u7528\u4E8E\u8F7B\u4EAB\u5BF9\u8BDD\u8D77\u6B65 ~5 \u70B9/\u8F6E\u3001\u6807\u51C6\u5BF9\u8BDD ~14 \u70B9/\u8F6E\u3001\u6807\u51C6\u751F\u56FE 75 \u70B9/\u5F20\uFF09+ \u672C\u673A 3D \u62C6\u4EF6 / 8K CMYK / \u771F\u5206\u5C42 PSD / \u526A\u6620\u76F4\u5199\u5404\u8D60 2 \u6B21\u5BFC\u51FA\u3002\u672C\u673A\u5BFC\u51FA\u989D\u5EA6\u4E0E API \u70B9\u6570\u5B8C\u5168\u5206\u79BB\u3001\u4E92\u4E0D\u6DF7\u6263\uFF1B\u4F53\u9A8C\u671F\u5185\u4E5F 0 \u70B9\u653E\u884C\u81EA\u6709 API Key \u4E0E\u4E2A\u4EBA Google Flow\u3002"},{q:"\u8BA2\u9605 Plus / Pro / Ultra \u540E\uFF0C\u8FD8\u80FD\u586B\u6211\u81EA\u5DF1\u7684 API Key \u6216 Google Flow \u5417\uFF1F",a:"\u5B8C\u5168\u53EF\u4EE5\uFF01AXON \u5168\u6863\u4ED8\u8D39\u65B9\u6848\uFF08Plus / Pro / Ultra / Studio\uFF09\u5747 0% \u62BD\u6210\u653E\u884C\u81EA\u6709 API Key\uFF08Gemini / Claude / GPT / DeepSeek / Ollama / \u4EFB\u610F\u4E2D\u8F6C\u7AD9\uFF09\u4E0E\u4E2A\u4EBA Google Flow\u3002\u5347\u7EA7\u81F3 AXON Pro\uFF08\xA599/\u6708\uFF09\u8D77\u66F4\u89E3\u9501\u300C\u6DF7\u5408\u53CC\u64CE\u81EA\u52A8\u5BB9\u707E\u300D\uFF1A\u4F18\u5148\u6D88\u8017\u4F60\u7684\u81EA\u6709 Key\uFF0C\u9047\u9650\u6D41\u81EA\u52A8\u79D2\u5207\u5B98\u65B9\u4E91\u7AEF\u70B9\u6570\u4E0D\u65AD\u94FE\uFF0C\u540C\u65F6\u672C\u673A 3D/8K/PSD/\u526A\u6620 0 \u70B9\u65E0\u9650\u5546\u7528\u3002"},{q:"AXON Local\uFF08\u6781\u5BA2\u7EAF\u8F6F\u4EF6\u4E70\u65AD\uFF09\u548C\u5176\u4ED6\u7248\u672C\u6709\u4EC0\u4E48\u533A\u522B\uFF1F\u80FD\u4E70\u52A0\u6CB9\u5305\u5417\uFF1F",a:"AXON Local\uFF08\xA5399/\u5E74 \u6216 \xA5599 \u6C38\u4E45\u4E70\u65AD\uFF09\u662F\u4E13\u4E3A\u81EA\u5E26 API Key \u6781\u5BA2\u6253\u9020\u7684\u7EAF\u8F6F\u4EF6\u4E70\u65AD\u7248\uFF0C\u9192\u76EE\u6807\u6CE8\u300C\u542B 0 \u70B9\u5B98\u65B9\u4E91\u7B97\u529B\u300D\uFF0C\u4E70\u65AD\u540E\u6C38\u4E45\u62E5\u6709\u672C\u673A\u5168\u5957\u5DE5\u4E1A\u5F15\u64CE\u65E0\u9650\u5BFC\u51FA\u4E0E\u65E0\u9650 BYOK / \u4E2A\u4EBA Flow\uFF080% \u62BD\u6210\uFF09\u3002\u5982\u679C\u672A\u6765\u4E34\u65F6\u60F3\u7528\u5B98\u65B9\u4E91\u7AEF\u6A21\u578B\uFF0C\u968F\u65F6\u52A0\u8D2D\u901A\u7528\u6C38\u4E45\u7B97\u529B\u52A0\u6CB9\u5305\uFF08\xA529 \u8D77\uFF0C\u6C38\u4E0D\u6E05\u96F6\uFF09\u5373\u53EF\u5373\u523B\u5F00\u542F\u5B98\u65B9\u4E91\u7B97\u529B\uFF01"},{q:"\u53CC\u94B1\u5305\u70B9\u6570\uFF08\u6708\u5EA6\u70B9\u6570 + \u6C38\u4E45\u70B9\u6570\uFF09\u600E\u4E48\u6263\u8D39\uFF1F\u4F1A\u7A83\u53D6\u6211\u7684\u672A\u53D1\u65B0\u54C1\u6216\u5BC6\u94A5\u5417\uFF1F",a:"\u900F\u660E\u8BA1\u8D39 100 \u70B9 = \xA51.00\uFF0C\u7CFB\u7EDF\u6C38\u8FDC\u4F18\u5148\u6D88\u8017\u5F53\u6708\u5957\u9910\u70B9\u6570\uFF0C\u6708\u5EA6\u7528\u5B8C\u540E\u624D\u6263\u9664\u6C38\u4E45\u52A0\u6CB9\u5305\u70B9\u6570\uFF08\u6C38\u4E45\u70B9\u6570\u6C38\u4E0D\u6E05\u96F6\uFF09\u3002\u6240\u6709\u63D0\u793A\u8BCD\u3001\u753B\u5E03\u539F\u56FE\u4E0E\u672A\u53D1\u6F6E\u73A9 3D \u6A21\u578B 100% \u7559\u5B58\u672C\u673A\u786C\u76D8\uFF0C\u672C\u673A BYOK \u5BC6\u94A5\u91C7\u7528 Windows \u539F\u751F DPAPI \u52A0\u5BC6\uFF0C\u7EDD\u4E0D\u4E0A\u4F20\u91C7\u96C6\u4F60\u7684\u5546\u4E1A\u6E90\u6587\u4EF6\u3002"}],vO=`
.ax-sec-tiers-grid {
  margin-top: 18px;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}
.ax-sec-tier-card {
  border-radius: 22px;
  padding: 22px 24px;
  background: linear-gradient(160deg, rgba(24, 22, 34, 0.92) 0%, rgba(14, 13, 20, 0.96) 100%);
  border: 1px solid rgba(255, 255, 255, 0.11);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 14px;
}
.ax-sec-tier-card.is-local {
  border-color: rgba(245, 158, 11, 0.34);
  background: linear-gradient(160deg, rgba(36, 26, 14, 0.62) 0%, rgba(15, 14, 20, 0.96) 100%);
}
.ax-sec-tier-top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}
.ax-sec-tier-kicker {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.1em;
  color: #c4b5fd;
  margin-bottom: 6px;
}
.ax-sec-tier-card.is-local .ax-sec-tier-kicker {
  color: #fcd34d;
}
.ax-sec-tier-name {
  margin: 0 0 4px;
  font-size: 20px;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: -0.02em;
}
.ax-sec-tier-sub {
  font-size: 13px;
  color: rgba(244, 244, 245, 0.68);
}
.ax-sec-tier-price-box {
  text-align: right;
}
.ax-sec-tier-price {
  display: inline-flex;
  align-items: baseline;
  gap: 4px;
  font-size: 30px;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: -0.03em;
  line-height: 1.05;
}
.ax-sec-tier-price-unit {
  font-size: 13px;
  font-weight: 400;
  color: rgba(244, 244, 245, 0.62);
}
.ax-sec-tier-price-alt {
  margin-top: 4px;
  font-size: 12px;
  color: rgba(244, 244, 245, 0.5);
}
.ax-local-warn-pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 8px 12px;
  border-radius: 12px;
  background: rgba(245, 158, 11, 0.14);
  border: 1px solid rgba(251, 191, 36, 0.36);
  color: #fde68a;
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1.45;
}
.ax-sec-tier-feats {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 8px 14px;
  font-size: 12.5px;
  color: rgba(244, 244, 245, 0.82);
}
.ax-sec-tier-feats li {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  line-height: 1.45;
}
.ax-sec-tier-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  flex-wrap: wrap;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}
.ax-sec-tier-note {
  font-size: 12px;
  color: rgba(244, 244, 245, 0.56);
}
.ax-sec-tier-acts {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.ax-sec-btn {
  height: 36px;
  padding: 0 16px;
  border-radius: 999px;
  font-size: 13px;
  font-weight: 600;
  background: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.16);
  color: #ffffff;
  transition: all 0.2s ease;
}
.ax-sec-btn:hover {
  background: rgba(255, 255, 255, 0.16);
}
.ax-sec-btn.is-amber {
  background: rgba(245, 158, 11, 0.18);
  border-color: rgba(251, 191, 36, 0.45);
  color: #fef3c7;
}
.ax-sec-btn.is-amber:hover {
  background: rgba(245, 158, 11, 0.3);
}
.ax-topup-section {
  margin-top: 18px;
  border-radius: 22px;
  padding: 20px 24px;
  background: linear-gradient(180deg, rgba(22, 19, 34, 0.9) 0%, rgba(14, 13, 20, 0.96) 100%);
  border: 1px solid rgba(167, 139, 250, 0.22);
}
.ax-topup-grid {
  margin-top: 14px;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}
.ax-topup-card {
  padding: 15px 16px;
  border-radius: 16px;
  text-align: left;
  background: rgba(255, 255, 255, 0.035);
  border: 1px solid rgba(255, 255, 255, 0.1);
  display: flex;
  flex-direction: column;
  gap: 6px;
  transition: all 0.22s ease;
}
.ax-topup-card:hover {
  background: rgba(167, 139, 250, 0.12);
  border-color: rgba(196, 181, 253, 0.48);
  transform: translateY(-2px);
}
.ax-topup-card.is-popular {
  background: rgba(167, 139, 250, 0.11);
  border-color: rgba(167, 139, 250, 0.42);
}
.ax-topup-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.ax-topup-card-price {
  font-size: 24px;
  font-weight: 700;
  color: #ffffff;
  letter-spacing: -0.03em;
}
.ax-topup-card-badge {
  font-size: 11px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(167, 139, 250, 0.18);
  color: #ddd6fe;
}
.ax-topup-card-pts {
  font-size: 15px;
  font-weight: 650;
  color: #c4b5fd;
}
.ax-topup-card-note {
  font-size: 11.5px;
  color: rgba(244, 244, 245, 0.56);
  line-height: 1.4;
}
@media (max-width: 1024px) {
  .ax-sec-tiers-grid { grid-template-columns: 1fr; }
  .ax-topup-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
}
@media (max-width: 680px) {
  .ax-topup-grid { grid-template-columns: 1fr; }
  .ax-sec-tier-price-box { text-align: left; }
}
`;function Ay(){let t=typeof window<"u"&&window.AXON_SITE_CONFIG||{},[e,a]=(0,Xn.useState)("monthly"),[n,i]=(0,Xn.useState)(0),[r,s]=(0,Xn.useState)(null),[o,l]=(0,Xn.useState)(""),[u,d]=(0,Xn.useState)(null),[h,f]=(0,Xn.useState)("torus");(0,Xn.useEffect)(()=>{if(!r&&!u)return;let c=m=>{m.key==="Escape"&&(u?d(null):s(null))};return window.addEventListener("keydown",c),()=>window.removeEventListener("keydown",c)},[r,u]);let p=(0,Xn.useMemo)(()=>[{id:"freeTrial",tier:"FREE \xB7 \u514D\u8D39\u4F53\u9A8C\u7248",name:"AXON Free",who:"\u9996\u6B21\u4E0B\u8F7D\u8BC4\u4F30 \xB7 \u96F6\u914D Key \u5373\u523B\u8DD1\u901A\u5168\u6D41\u7A0B",price:0,unit:"/ 7 \u5929\u4F53\u9A8C",note:"\u65B0\u7535\u8111\u9996\u53F7\u8D60 200 \u70B9 + \u672C\u673A 3D/8K/PSD/\u526A\u6620\u5404 2 \u6B21\u5BFC\u51FA",cta:"\u4E0B\u8F7D Windows \u5B89\u88C5\u7A0B\u5E8F",featured:!1,feats:["\u8D60 200 \u70B9\u5B98\u65B9\u4E91\u7B97\u529B\uFF08\u8F7B\u4EAB\u5BF9\u8BDD ~5\u70B9/\u8F6E \xB7 \u6807\u51C6\u751F\u56FE 75\u70B9/\u5F20\uFF09\uFF0C\u96F6\u914D Key \u5373\u7528","\u672C\u673A 3D \u62C6\u4EF6 / 8K \u5370\u524D / PSD / \u526A\u6620\u5404\u8D60 2 \u6B21\u5BFC\u51FA\uFF08\u4E0E API \u70B9\u6570\u5206\u79BB\u4E0D\u6DF7\u6263\uFF09","7 \u5929\u4F53\u9A8C\u671F\u5185 0 \u70B9\u653E\u884C\u81EA\u6709 API Key \u4E0E\u4E2A\u4EBA Google Flow","\u65B0\u7535\u8111\u786C\u4EF6\u9632\u5237\u4FDD\u62A4 \xB7 \u5230\u671F\u6216\u7528\u5B8C\u53EF\u968F\u65F6\u5347\u7EA7\u65E0\u7F1D\u89E3\u9501"]},{id:"plus",tier:"PLUS \xB7 \u5165\u95E8\u4E91\u4EAB\u7248",name:"AXON Plus",who:"\u65E5\u5E38\u8BBE\u8BA1\u5E08\u3001\u7535\u5546\u7F8E\u5DE5\u4E0E\u8F7B\u91CF\u9AD8\u9891\u521B\u4F5C\u8005",price:e==="yearly"?468:49,unit:e==="yearly"?"/ \u5E74":"/ \u6708",note:e==="yearly"?"\u6298\u5408 \xA539 / \u6708\uFF08\u7ACB\u7701 \xA5120\uFF09\xB7 \u6BCF\u6708 3,000 \u70B9":"\u6BCF\u6708 3,000 \u70B9 \xB7 \u5E74\u4ED8 \xA5468\uFF08\u6298 \xA539/\u6708\uFF09",cta:"\u83B7\u53D6 AXON Plus",featured:!1,feats:["\u6BCF\u6708 3,000 \u70B9\u5B98\u65B9\u4E91\u7AEF\u7B97\u529B\uFF0C\u76F4\u8FDE DeepSeek / Gemini Flash \u8F7B\u4EAB\u4E0E\u6807\u51C6\u6A21\u578B","27 \u9879\u539F\u751F Agent \u5DE5\u5177\u5168\u5F00 + \u672C\u673A\u5546\u4E1A\u5BFC\u51FA 20 \u6B21/\u6708\uFF08\u4E0D\u6263 API \u70B9\u6570\uFF09","0% \u62BD\u6210\u653E\u884C\u81EA\u6709 API Key \u4E0E\u4E2A\u4EBA Google Flow \u8D26\u53F7\u76F4\u8FDE","\u53CC\u94B1\u5305\u4F18\u5148\u6263\u6708\u5EA6\u70B9\u6570\uFF0C\u652F\u6301\u968F\u65F6\u53E0\u52A0\u6C38\u4E0D\u6E05\u96F6\u52A0\u6CB9\u5305"]},{id:"pro",tier:"\u{1F525} RECOMMENDED \xB7 \u4E13\u4E1A\u5168\u80FD\u7248",name:"AXON Pro",who:"\u5168\u94FE\u8DEF\u5546\u4E1A\u8BBE\u8BA1\u5E08\u3001\u6F6E\u73A9\u6253\u6837\u5E08\u4E0E\u72EC\u7ACB\u5DE5\u4F5C\u5BA4\u4E3B\u529B",price:e==="yearly"?948:99,unit:e==="yearly"?"/ \u5E74":"/ \u6708",note:e==="yearly"?"\u6298\u5408 \xA579 / \u6708\uFF08\u7ACB\u7701 \xA5240\uFF09\xB7 \u6BCF\u6708 8,000 \u70B9":"\u6BCF\u6708 8,000 \u70B9 \xB7 \u5E74\u4ED8 \xA5948\uFF08\u6298 \xA579/\u6708\uFF09",cta:"\u{1F525} \u83B7\u53D6 AXON Pro \u4E3B\u529B\u7248",featured:!0,feats:["\u6BCF\u6708 8,000 \u70B9\u5B98\u65B9\u4E91\u7AEF\u7B97\u529B\uFF0C\u89E3\u9501 Claude / GPT / Veo / Tripo \u5168\u5957\u65D7\u8230\u6A21\u578B","\u672C\u673A 3D \u6C34\u5BC6\u62C6\u4EF6\u30018K CMYK \u5370\u524D\u3001\u771F\u5206\u5C42 PSD \u4E0E\u526A\u6620\u76F4\u5199 0 \u70B9\u65E0\u9650\u5546\u7528","\u89E3\u9501\u6DF7\u5408\u53CC\u64CE\u81EA\u52A8\u5BB9\u707E\uFF1A\u81EA\u6709 Key \u4F18\u5148\u964D\u672C\uFF0C\u9650\u6D41\u81EA\u52A8\u79D2\u5207\u4E91\u7AEF\u70B9\u6570\u515C\u5E95","\u5168\u6863 0% \u62BD\u6210\u653E\u884C BYOK / \u4E2A\u4EBA Google Flow + \u6C38\u4E45\u52A0\u6CB9\u5305\u968F\u65F6\u53E0\u52A0"]},{id:"ultra",tier:"ULTRA \xB7 \u65D7\u8230\u521B\u4F5C\u7248",name:"AXON Ultra",who:"\u91CD\u5EA6\u5546\u4E1A\u4E3B\u7406\u4EBA\u3001\u54C1\u724C\u89C6\u89C9\u603B\u76D1\u4E0E\u89C6\u9891 3D \u5DE5\u4F5C\u5BA4",price:e==="yearly"?1896:199,unit:e==="yearly"?"/ \u5E74":"/ \u6708",note:e==="yearly"?"\u6298\u5408 \xA5158 / \u6708\uFF08\u7ACB\u7701 \xA5492\uFF09\xB7 \u6BCF\u6708 20,000 \u70B9":"\u6BCF\u6708 20,000 \u70B9 \xB7 \u5E74\u4ED8 \xA51,896\uFF08\u6298 \xA5158/\u6708\uFF09",cta:"\u83B7\u53D6 AXON Ultra",featured:!1,feats:["\u6BCF\u6708 20,000 \u70B9\u5927\u989D\u5B98\u65B9\u4E91\u7B97\u529B\uFF0C\u7545\u8DD1\u65D7\u8230 Agent\u3001\u7CBE\u7ED8\u3001\u4E91\u7AEF 3D \u4E0E AI \u89C6\u9891","\u5305\u542B AXON Pro \u5168\u90E8\u80FD\u529B\uFF08\u672C\u673A\u5168\u5F15\u64CE 0 \u70B9\u65E0\u9650\u5546\u7528 + \u6DF7\u5408\u53CC\u64CE\u5BB9\u707E\uFF09","\u72EC\u5BB6\u89E3\u9501\u767D\u6807\u7532\u65B9\u63D0\u6848 PDF\uFF08\u81EA\u5B9A\u4E49\u5DE5\u4F5C\u5BA4\u62AC\u5934 / Logo / \u8054\u7CFB\u65B9\u5F0F\uFF09","\u9AD8\u5E76\u53D1\u4F18\u5148\u961F\u5217\u52A0\u901F + 0% \u62BD\u6210\u653E\u884C BYOK / \u4E2A\u4EBA Flow"]}],[e]),v=(0,Xn.useMemo)(()=>({id:"studio",tier:"STUDIO TEAM \xB7 \u5DE5\u4F5C\u5BA4\u56E2\u961F\u7248",name:"AXON Studio",who:"3\u201310+ \u4EBA\u8BBE\u8BA1\u516C\u53F8\u3001\u6F6E\u73A9\u6253\u6837\u5DE5\u574A\u4E0E\u7535\u5546\u89C6\u89C9\u56E2\u961F",price:e==="yearly"?2688:299,unit:e==="yearly"?"/ \u5E2D / \u5E74":"/ \u5E2D / \u6708",note:e==="yearly"?"\u6298\u5408 \xA5224 / \u5E2D / \u6708 \xB7 \u6BCF\u5E2D 30,000 \u70B9/\u6708":"\u6BCF\u5E2D 30,000 \u70B9/\u6708 \xB7 \u5E74\u4ED8 \xA52,688 / \u5E2D\uFF08\u6298 \xA5224/\u5E2D\uFF09"}),[e]),_=c=>{if(l(""),c==="contact"){s({mode:"contact",kicker:"WECHAT SUPPORT \xB7 1V1",title:"\u6DFB\u52A0 AXON \u5B98\u65B9\u5FAE\u4FE1\u5BA2\u670D",price:"\u4EA7\u54C1\u54A8\u8BE2 \xB7 \u8BA2\u9605 / \u4E70\u65AD / \u56E2\u961F\u91C7\u8D2D \xB7 \u552E\u540E\u6280\u672F\u652F\u6301"});return}if(c==="download"||c==="freeTrial"){let D=t.version||"v1.2.0",w=t.winSetupName||`AXON-Workbench-Setup-${D}.exe`,S=t.directDownloadUrl||`https://github.com/117guoh1345-beep/axon-workbench/releases/download/${D}/${w}`,I=Array.isArray(t.backupMirrors)?t.backupMirrors:[];s({mode:"download",kicker:`AXON WORKBENCH \xB7 ${D} \xB7 WINDOWS SETUP`,title:"\u9AD8\u901F\u76F4\u94FE\u4E0B\u8F7D Windows \u5B89\u88C5\u7A0B\u5E8F",price:"\u514D\u767B\u5F55 \xB7 \u514D\u7F51\u76D8\u5BA2\u6237\u7AEF \xB7 \u65B0\u7535\u8111\u8D60 7 \u5929\u4F53\u9A8C + 200 \u70B9\u5B98\u65B9\u4E91\u7B97\u529B + \u672C\u673A\u5404 2 \u6B21\u5BFC\u51FA",href:S,setupName:w,setupSize:t.winSetupSize||"220.8 MB",cta:t.directDownloadLabel||`\u4E0B\u8F7D Windows \u5B89\u88C5\u7A0B\u5E8F (${D} .exe)`,mirrors:I,sha256Url:t.sha256Url||""});return}let m=m2.find(D=>D.id===c);if(m){let D=t.buyLinks?.[c]||"wechat-pay",w=typeof D=="string"&&/^https?:\/\//i.test(D);s({mode:"pay",kicker:m.kicker,title:m.name,amount:m.price,amountText:`\xA5${m.price.toLocaleString("zh-CN")}`,unit:m.unit,note:m.note,price:`\xA5${m.price.toLocaleString("zh-CN")} ${m.unit} \xB7 ${m.note}`,orderMemo:`AXON-\u6C38\u4E45\u52A0\u6CB9\u5305-${m.credits}-\xA5${m.price}`,href:w?D:"",cta:"\u524D\u5F80\u53D1\u5361\u9875\u83B7\u53D6\u5151\u6362\u7801"});return}if(c==="studio"){let D=e==="yearly"?t.buyLinks?.studioYearly:t.buyLinks?.studioMonthly,w=typeof D=="string"&&/^https?:\/\//i.test(D),S=v.unit.replace(/\//g,"").trim();s({mode:"pay",kicker:v.tier,title:`${v.name} \u5DE5\u4F5C\u5BA4\u56E2\u961F\u7248\uFF08${S}\uFF09`,amount:v.price,amountText:`\xA5${v.price.toLocaleString("zh-CN")}`,unit:v.unit,note:v.note,price:`\xA5${v.price.toLocaleString("zh-CN")} ${v.unit} \xB7 ${v.note}`,orderMemo:`AXON-Studio-${S}-\xA5${v.price}`,href:w?D:"",cta:"\u524D\u5F80\u53D1\u5361\u9875\u83B7\u53D6\u56E2\u961F\u6388\u6743\u7801"});return}if(c==="localYearly"||c==="localBuyout"||c==="byok"){let D=c==="localYearly",w=D?399:599,S=D?"/ \u5E74":"\u6C38\u4E45\u4E70\u65AD",I=D?t.buyLinks?.localYearly||t.buyLinks?.byokYearly:t.buyLinks?.localBuyout||t.buyLinks?.byokLifetime,U=typeof I=="string"&&/^https?:\/\//i.test(I);s({mode:"pay",kicker:"AXON LOCAL \xB7 \u6781\u5BA2\u7EAF\u8F6F\u4EF6\u4E70\u65AD\uFF08\u542B 0 \u70B9\u5B98\u65B9\u4E91\u7B97\u529B\uFF09",title:`AXON Local \u6781\u5BA2\u7EAF\u8F6F\u4EF6\u7248\uFF08${D?"\u5E74\u4ED8":"\u6C38\u4E45\u4E70\u65AD"}\uFF09`,amount:w,amountText:`\xA5${w.toLocaleString("zh-CN")}`,unit:S,note:"\u7EAF\u8F6F\u4EF6\u4E70\u65AD \xB7 \u542B 0 \u70B9\u5B98\u65B9\u4E91\u7B97\u529B \xB7 \u672C\u673A\u5168\u5F15\u64CE\u6C38\u4E45\u65E0\u9650 + \u65E0\u9650 BYOK / Flow\uFF08\u53EF\u968F\u65F6\u53E0\u52A0\u6CB9\u5305\uFF09",price:`\xA5${w.toLocaleString("zh-CN")} ${S} \xB7 \u7EAF\u8F6F\u4EF6\u4E70\u65AD\uFF08\u542B 0 \u70B9\u4E91\u7B97\u529B\uFF0C\u9002\u5408\u81EA\u5E26 Key \u6781\u5BA2\uFF09`,orderMemo:`AXON-Local-${D?"\u5E74\u4ED8":"\u6C38\u4E45\u4E70\u65AD"}-\xA5${w}`,href:U?I:"",cta:"\u524D\u5F80\u53D1\u5361\u9875\u83B7\u53D6\u4E70\u65AD\u6388\u6743\u7801"});return}let x=p.find(D=>D.id===c);if(!x)return;let C={plus:e==="yearly"?t.buyLinks?.plusYearly:t.buyLinks?.plusMonthly,pro:e==="yearly"?t.buyLinks?.proYearly||t.buyLinks?.cloudYearly:t.buyLinks?.proMonthly||t.buyLinks?.cloudMonthly,ultra:e==="yearly"?t.buyLinks?.ultraYearly:t.buyLinks?.ultraMonthly}[c]||"wechat-pay",A=typeof C=="string"&&/^https?:\/\//i.test(C),E=x.unit.replace("/","").trim();s({mode:"pay",kicker:x.tier,title:`${x.name}\uFF08${E}\uFF09`,amount:x.price,amountText:`\xA5${x.price.toLocaleString("zh-CN")}`,unit:x.unit,note:x.note,price:`\xA5${x.price.toLocaleString("zh-CN")} ${x.unit} \xB7 ${x.note}`,orderMemo:`${x.name}-${E}-\xA5${x.price}`,href:A?C:"",cta:"\u524D\u5F80\u53D1\u5361\u9875\u83B7\u53D6\u6FC0\u6D3B\u7801"})},g=async(c,m)=>{if(m)try{await navigator.clipboard.writeText(m),l(c),setTimeout(()=>l(x=>x===c?"":x),2e3)}catch{}};return(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("style",{children:vO}),(0,M.jsx)("div",{className:"ax-nav-wrap",children:(0,M.jsxs)("header",{className:"ax-nav-pill",children:[(0,M.jsxs)("a",{href:"#",className:"ax-brand",children:[(0,M.jsx)("svg",{width:"19",height:"19",viewBox:"0 0 64 64",fill:"none","aria-hidden":"true",children:(0,M.jsx)("path",{d:"M32 9L11 55h9.5l4-9.8h15l4 9.8H53L32 9zm-3.6 27.6L32 27.4l3.6 9.2h-7.2z",fill:"#ffffff"})}),(0,M.jsx)("span",{children:"AXON"})]}),(0,M.jsxs)("nav",{className:"ax-nav-links","aria-label":"\u4E3B\u5BFC\u822A",children:[(0,M.jsx)("a",{href:"#fluid",children:"\u5149\u5B66\u5F15\u64CE"}),(0,M.jsx)("a",{href:"#bento",children:"\u80FD\u529B\u77E9\u9635"}),(0,M.jsx)("a",{href:"#deliverables",children:"\u6838\u5FC3\u4EA4\u4ED8"}),(0,M.jsx)("a",{href:"#compare",children:"\u6838\u5FC3\u4F18\u52BF"}),(0,M.jsx)("a",{href:"#pricing",children:"\u5B9A\u4EF7"})]}),(0,M.jsx)(Xh,{padding:48,magnetStrength:3.5,children:(0,M.jsxs)("button",{type:"button",className:"ax-btn-white",onClick:()=>_("download"),children:[(0,M.jsxs)("span",{children:["\u4E0B\u8F7D ",t.version||"v1.2.0"]}),(0,M.jsx)(ao,{size:14})]})})]})}),(0,M.jsxs)("section",{className:"ax-hero",children:[(0,M.jsx)("div",{className:"ax-hero-bg",children:(0,M.jsx)(ww,{speed:3.2,scale:1.15,color:"#362466",sheenColor:"#c4b5fd",noiseIntensity:1.2,rotation:.18,sheen:.55,depth:.65,glow:.32,ripple:.85,wave:.9,mouseInteraction:!0,clickRipple:!0,intro:!0})}),(0,M.jsx)("div",{className:"ax-hero-rays",children:(0,M.jsx)(nv,{raysOrigin:"top-center",raysColor:"#dbeafe",raysSpeed:.8,lightSpread:.65,rayLength:2.4,raySharpness:.35,glow:.5,haze:.2,mouseInfluence:.12,cursorShadow:!0,clickPulse:!0,opacity:.55})}),(0,M.jsx)("div",{className:"ax-hero-vignette","aria-hidden":"true"}),(0,M.jsxs)("div",{className:"ax-hero-grid",children:[(0,M.jsxs)("div",{className:"ax-hero-copy",children:[(0,M.jsxs)("div",{className:"ax-eyebrow",children:[(0,M.jsx)("span",{className:"ax-eyebrow-dot"}),(0,M.jsx)(CT,{text:`AXON WORKBENCH \xB7 WINDOWS DESKTOP ${(t.version||"v1.2.0").toUpperCase()}`,color:"#a1a1aa",shineColor:"#ffffff",speed:3})]}),(0,M.jsxs)("h1",{className:"ax-hero-h1",children:["\u751F\u6210\u53EA\u662F\u8D77\u70B9\u3002",(0,M.jsx)("br",{}),(0,M.jsx)("em",{children:"\u4EA4\u4ED8"}),"\u624D\u662F\u7EC8\u70B9\u3002"]}),(0,M.jsx)("p",{className:"ax-hero-sub",children:"\u4E3A\u6F6E\u73A9 3D \u6253\u6837\u3001\u7535\u5546 8K \u5370\u524D\u4E0E\u5546\u4E1A\u77ED\u7247\u56E2\u961F\u6253\u9020\u7684\u684C\u9762\u7EA7\u751F\u4EA7\u5DE5\u4F5C\u53F0\u3002\u5168\u7CFB\u5F00\u7BB1\u542B\u5B98\u65B9\u4E91\u7AEF\u7B97\u529B\uFF08\u96F6\u914D Key \u5373\u7528\uFF09\uFF0C\u540C\u65F6 0% \u62BD\u6210\u653E\u884C\u81EA\u6709 Key\uFF0C\u628A\u6C34\u5BC6\u69AB\u536F\u62C6\u4EF6\u3001300DPI CMYK \u5206\u8272\u4E0E\u526A\u6620\u76F4\u5199\u7EDF\u4E00\u4E8E\u4E00\u5EA7\u684C\u9762\u5DE5\u4F5C\u53F0\u3002"}),(0,M.jsxs)("div",{className:"ax-hero-ctas",children:[(0,M.jsx)(Xh,{padding:64,magnetStrength:3,children:(0,M.jsxs)("button",{type:"button",className:"ax-btn-white ax-btn-hero",onClick:()=>_("download"),children:[(0,M.jsx)(no,{size:16}),(0,M.jsx)("span",{children:"\u4E0B\u8F7D Windows \u5B89\u88C5\u7A0B\u5E8F"})]})}),(0,M.jsx)("a",{href:"#pricing",className:"ax-btn-ghost",children:(0,M.jsx)("span",{children:"\u67E5\u770B Free / Plus / Pro / Ultra \u65B9\u6848"})})]}),(0,M.jsxs)("div",{className:"ax-hero-specs",children:[(0,M.jsxs)("span",{children:["\u4E13\u4E1A\u56FE\u5F62\u5B89\u88C5\u5411\u5BFC (.exe \xB7 ",t.winSetupSize||"220.8 MB",")"]}),(0,M.jsx)("span",{children:"\xB7"}),(0,M.jsx)("span",{children:"\u65B0\u7535\u8111\u8D60 7 \u5929 + 200 \u70B9 + \u672C\u673A\u5404 2 \u6B21\u5BFC\u51FA"}),(0,M.jsx)("span",{children:"\xB7"}),(0,M.jsx)("span",{children:"\u5F00\u7BB1\u5B98\u65B9\u4E91\u7B97\u529B \xB7 \u5168\u6863 BYOK 0 \u62BD\u6210"})]})]}),(0,M.jsx)(Ly,{})]})]}),(0,M.jsx)("section",{className:"ax-sec",id:"fluid",children:(0,M.jsxs)("div",{className:"ax-inner",children:[(0,M.jsx)("div",{className:"ax-kicker",children:"01 / OPTICAL PRECISION \xB7 WEBGL2 REFRACTION"}),(0,M.jsxs)("h2",{className:"ax-h2",children:["\u628A\u771F\u5B9E\u7269\u7406\u5149\u5B66\u8D28\u611F\uFF0C",(0,M.jsx)("br",{}),"\u5EF6\u4F38\u5230\u6BCF\u4E00\u6B21\u5DE5\u4E1A\u4EA4\u4ED8\u3002"]}),(0,M.jsx)("p",{className:"ax-lead",children:"\u79FB\u52A8\u9F20\u6807\u900F\u8FC7\u5B9E\u65F6 WebGL2 \u5149\u5B66\u900F\u955C\u5BA1\u89C6\u6587\u5B57\u8272\u6563\u6298\u5C04\uFF0C\u5355\u51FB\u753B\u5E03\u53EF\u5728 7 \u79CD 3D SDF \u68F1\u955C\u5F62\u6001\u95F4\u5B9E\u65F6\u53D8\u5F62\u3002"}),(0,M.jsxs)("div",{className:"ax-fluid-box",children:[(0,M.jsx)(Dw,{text:"AXON \xB7 8K \xB7 3D",textColor:"#f4f4f5",fontWeight:700,shape:h,size:250,refraction:1.05,dispersion:.42,reflection:1,shadow:.5,elevation:.45,interaction:"follow",smoothness:.55,wobble:.45,spin:.35,morphOnClick:!0,onShapeChange:c=>f(c)}),(0,M.jsxs)("div",{className:"ax-fluid-bar",children:[(0,M.jsx)("span",{children:"MOVE POINTER TO REFRACT \xB7 CLICK TO MORPH 3D SDF LENS"}),(0,M.jsxs)("span",{children:["CURRENT SHAPE \xB7 ",(0,M.jsx)("strong",{children:String(h).toUpperCase()})]})]})]})]})}),(0,M.jsx)("section",{className:"ax-sec",id:"bento",style:{paddingTop:20},children:(0,M.jsxs)("div",{className:"ax-inner",children:[(0,M.jsx)("div",{className:"ax-kicker",children:"02 / PRODUCTION ARCHITECTURE \xB7 MAGIC BENTO"}),(0,M.jsxs)("h2",{className:"ax-h2",children:["\u516D\u5927\u786C\u6838\u5E95\u5C42\u80FD\u529B\uFF0C",(0,M.jsx)("br",{}),"\u5168\u94FE\u8DEF\u96F6\u62BD\u6210\u672C\u673A\u8FD0\u884C\u3002"]}),(0,M.jsx)("p",{className:"ax-lead",children:"\u4E0D\u9760\u4E91\u7AEF\u9AD8\u6EA2\u4EF7\u6392\u961F\uFF0C\u6240\u6709\u91CD\u5EA6\u5DE5\u4E1A\u8BA1\u7B97\u5168\u90E8\u53D1\u751F\u5728\u4F60\u7684\u672C\u673A GPU \u4E0E CPU \u4E0A\u3002"}),(0,M.jsx)("div",{className:"ax-bento-wrap",children:(0,M.jsx)(rT,{items:hO,columns:4,rowHeight:205,gap:14,radius:20,theme:"dark",glowColor:"132, 0, 255",textAutoHide:!1,enableBorderGlow:!0,enableSpotlight:!0,spotlightRadius:320,enableStars:!0,particleCount:18,enableTilt:!0,enableMagnetism:!1,clickEffect:!0,intro:!0})})]})}),(0,M.jsx)("section",{className:"ax-sec",id:"deliverables",style:{paddingTop:28},children:(0,M.jsx)("div",{className:"ax-inner",children:(0,M.jsxs)("div",{className:"ax-swap-grid",children:[(0,M.jsxs)("div",{children:[(0,M.jsx)("div",{className:"ax-kicker",children:"03 / COMMERCIAL DELIVERABLES"}),(0,M.jsxs)("h2",{className:"ax-h2",children:["\u56DB\u7C7B\u771F\u5DE5\u7A0B\u4EA4\u4ED8\u7269\uFF0C",(0,M.jsx)("br",{}),"\u6309\u4E0B\u751F\u6210\u5373\u76F4\u8FBE\u7532\u65B9\u3002"]}),(0,M.jsx)("p",{className:"ax-lead",style:{marginBottom:32},children:"\u544A\u522B\u53CD\u590D\u5BFC\u683C\u5F0F\u3001\u624B\u52A8\u4FEE\u7F51\u683C\u4E0E\u8FD4\u5DE5\u5206\u8272\u3002AXON \u4ECE\u751F\u6210\u7B2C\u4E00\u6B65\u8D77\uFF0C\u76F4\u63A5\u4EA7\u51FA\u53EF\u8FDB\u62D3\u7AF9\u5207\u7247\u7684 .3MF\u3001\u53EF\u4E0A\u5370\u5382\u7684 8K CMYK\u3001\u53EF\u8FDB Photoshop \u7CBE\u4FEE\u7684\u771F\u5206\u5C42 .PSD\uFF0C\u4EE5\u53CA\u526A\u6620\u4E13\u4E1A\u7248\u539F\u751F\u8349\u7A3F\u3002"}),(0,M.jsxs)("div",{className:"ax-proof-stats",children:[(0,M.jsxs)("div",{className:"ax-stat",children:[(0,M.jsx)("strong",{children:"0.15 mm"}),(0,M.jsx)("span",{children:"\u6C34\u5BC6\u69AB\u536F\u516C\u5DEE"})]}),(0,M.jsxs)("div",{className:"ax-stat",children:[(0,M.jsx)("strong",{children:"8K 300DPI"}),(0,M.jsx)("span",{children:"\u771F CMYK \u51FA\u8840\u5370\u524D"})]}),(0,M.jsxs)("div",{className:"ax-stat",children:[(0,M.jsx)("strong",{children:"0%"}),(0,M.jsx)("span",{children:"\u5168\u6863 BYOK \u62BD\u6210"})]})]})]}),(0,M.jsx)("div",{className:"ax-swap-stage",children:(0,M.jsx)(fT,{width:420,height:310,cardDistance:46,verticalDistance:54,depth:85,skewAmount:5,delay:3600,pauseOnHover:!0,draggable:!0,hoverSpread:.14,cardRadius:20,theme:"dark",children:pO.map(c=>(0,M.jsx)(Vh,{children:(0,M.jsxs)("div",{className:"ax-swap-card",children:[(0,M.jsxs)("div",{className:"ax-swap-top",children:[(0,M.jsx)("span",{children:c.idx}),(0,M.jsx)("span",{className:"ax-swap-tag",children:c.badge})]}),(0,M.jsxs)("div",{children:[(0,M.jsx)("h3",{className:"ax-swap-title",children:c.title}),(0,M.jsx)("p",{className:"ax-swap-desc",children:c.desc})]}),(0,M.jsxs)("div",{className:"ax-swap-foot",children:[(0,M.jsx)("span",{children:c.footL}),(0,M.jsx)("span",{children:c.footR})]})]})},c.idx))})})]})})}),(0,M.jsx)("section",{className:"ax-sec",id:"compare",style:{paddingTop:28},children:(0,M.jsxs)("div",{className:"ax-inner",children:[(0,M.jsx)("div",{className:"ax-kicker",children:"04 / PRODUCTION STANDARDS"}),(0,M.jsx)("h2",{className:"ax-h2",children:"\u4E3A\u4EC0\u4E48\u4E13\u4E1A\u56E2\u961F\u9009\u62E9 AXON\u3002"}),(0,M.jsx)("p",{className:"ax-lead",children:"\u9F20\u6807\u5212\u8FC7\u4EFB\u610F\u4E00\u884C\uFF0C\u9884\u89C8 AXON \u5728\u4E94\u5927\u5546\u4E1A\u751F\u4EA7\u7EF4\u5EA6\u4E0A\u7684\u5DE5\u4E1A\u7EA7\u6807\u51C6\u3002"}),(0,M.jsx)("div",{className:"ax-flowing-shell",children:(0,M.jsx)(_T,{items:mO,speed:75,bgColor:"#0c0b10",textColor:"#f4f4f5",marqueeBgColor:"#ffffff",marqueeTextColor:"#0c0b10",borderColor:"rgba(255, 255, 255, 0.1)",showIndex:!0,showArrow:!0,dimInactive:!0,align:"left",followCursor:.42,magnet:.22,ariaLabel:"AXON \u6838\u5FC3\u4F18\u52BF\u5BF9\u6BD4\u76EE\u5F55"})})]})}),(0,M.jsx)("section",{className:"ax-sec",id:"pricing",children:(0,M.jsxs)("div",{className:"ax-inner",children:[(0,M.jsxs)("div",{className:"ax-pricing-head",children:[(0,M.jsx)("div",{className:"ax-kicker",children:"05 / TRANSPARENT TIERED PRICING \xB7 100 \u70B9 = \xA51.00"}),(0,M.jsxs)("h2",{className:"ax-h2",children:["\u5F00\u7BB1\u5373\u7528\u5B98\u65B9\u4E91\u7B97\u529B\uFF0C",(0,M.jsx)("br",{}),"\u5168\u6863 0% \u62BD\u6210\u653E\u884C\u81EA\u6709 Key\u3002"]}),(0,M.jsx)("p",{className:"ax-lead",children:"Free / Plus / Pro / Ultra \u5168\u7CFB\u6807\u914D\u5B98\u65B9\u4E91\u7AEF API \u70B9\u6570\uFF0C\u65B0\u624B\u96F6\u914D\u7F6E Key \u5373\u523B\u521B\u4F5C\uFF1B\u6781\u5BA2\u73A9\u5BB6\u4EA6\u53EF\u9009\u62E9\u4E0B\u65B9\u7EAF\u8F6F\u4EF6\u4E70\u65AD\u6216\u968F\u65F6\u53E0\u52A0\u6C38\u4E0D\u6E05\u96F6\u52A0\u6CB9\u5305\u3002"}),(0,M.jsxs)("div",{className:"ax-billing-switch",role:"group","aria-label":"\u8BA1\u8D39\u5468\u671F\u5207\u6362",children:[(0,M.jsx)("button",{type:"button",className:`ax-billing-btn${e==="monthly"?" is-active":""}`,onClick:()=>a("monthly"),children:"\u6309\u6708\u8BA2\u9605"}),(0,M.jsx)("button",{type:"button",className:`ax-billing-btn${e==="yearly"?" is-active":""}`,onClick:()=>a("yearly"),children:"\u6309\u5E74\u7ACB\u7701 20%"})]})]}),(0,M.jsx)("div",{className:"ax-plans-grid",children:p.map(c=>(0,M.jsxs)(MT,{className:`ax-plan-spot${c.featured?" is-featured":""}`,spotlightColor:c.featured?"rgba(167, 139, 250, 0.3)":"rgba(255, 255, 255, 0.14)",borderGlow:c.featured?.95:.55,spotlightSize:260,proximity:90,grain:.14,theme:"dark",children:[(0,M.jsx)("div",{className:"ax-plan-tier",children:c.tier}),(0,M.jsx)("h3",{className:"ax-plan-name",children:c.name}),(0,M.jsx)("div",{className:"ax-plan-who",children:c.who}),(0,M.jsxs)("div",{className:"ax-plan-price",children:[(0,M.jsx)("span",{children:"\xA5"}),(0,M.jsx)(Ph,{value:c.price}),(0,M.jsx)("span",{className:"ax-plan-unit",children:c.unit})]}),(0,M.jsx)("div",{className:"ax-plan-note",children:c.note}),(0,M.jsx)("div",{className:"ax-plan-sep"}),(0,M.jsx)("ul",{className:"ax-plan-list",children:c.feats.map(m=>(0,M.jsxs)("li",{children:[(0,M.jsx)(Ga,{size:14,style:{flexShrink:0,marginTop:3,color:c.featured?"#c4b5fd":"#a1a1aa"}}),(0,M.jsx)("span",{children:m})]},m))}),(0,M.jsx)("button",{type:"button",className:"ax-plan-btn",onClick:()=>_(c.id),children:c.cta})]},c.id))}),(0,M.jsxs)("div",{className:"ax-sec-tiers-grid","aria-label":"\u5DE5\u4F5C\u5BA4\u56E2\u961F\u7248\u4E0E\u6781\u5BA2\u7EAF\u8F6F\u4EF6\u4E70\u65AD",children:[(0,M.jsxs)("div",{className:"ax-sec-tier-card",children:[(0,M.jsx)("div",{children:(0,M.jsxs)("div",{className:"ax-sec-tier-top",children:[(0,M.jsxs)("div",{children:[(0,M.jsxs)("div",{className:"ax-sec-tier-kicker",children:[(0,M.jsx)(wc,{size:13})," ",v.tier]}),(0,M.jsxs)("h3",{className:"ax-sec-tier-name",children:[v.name," \xB7 \u5DE5\u4F5C\u5BA4\u56E2\u961F\u7248"]}),(0,M.jsx)("div",{className:"ax-sec-tier-sub",children:v.who})]}),(0,M.jsxs)("div",{className:"ax-sec-tier-price-box",children:[(0,M.jsxs)("div",{className:"ax-sec-tier-price",children:[(0,M.jsx)("span",{children:"\xA5"}),(0,M.jsx)(Ph,{value:v.price}),(0,M.jsx)("span",{className:"ax-sec-tier-price-unit",children:v.unit})]}),(0,M.jsx)("div",{className:"ax-sec-tier-price-alt",children:v.note})]})]})}),(0,M.jsxs)("ul",{className:"ax-sec-tier-feats",children:[(0,M.jsxs)("li",{children:[(0,M.jsx)(Ga,{size:14,style:{flexShrink:0,marginTop:2,color:"#c4b5fd"}}),(0,M.jsx)("span",{children:"\u6BCF\u5E2D 30,000 \u70B9/\u6708 + \u56E2\u961F\u5171\u4EAB\u7B97\u529B\u6C60\uFF0C\u5168\u5957\u65D7\u8230\u6A21\u578B\u7545\u7528"})]}),(0,M.jsxs)("li",{children:[(0,M.jsx)(Ga,{size:14,style:{flexShrink:0,marginTop:2,color:"#c4b5fd"}}),(0,M.jsx)("span",{children:"\u767D\u6807\u7532\u65B9\u63D0\u6848 PDF + \u591A\u5E2D\u4F4D\u7EDF\u4E00\u6388\u6743\u7BA1\u63A7"})]}),(0,M.jsxs)("li",{children:[(0,M.jsx)(Ga,{size:14,style:{flexShrink:0,marginTop:2,color:"#c4b5fd"}}),(0,M.jsx)("span",{children:"\u6DF7\u5408\u53CC\u64CE\u81EA\u52A8\u5BB9\u707E + \u672C\u673A\u5168\u5F15\u64CE 0 \u70B9\u65E0\u9650\u5546\u7528"})]}),(0,M.jsxs)("li",{children:[(0,M.jsx)(Ga,{size:14,style:{flexShrink:0,marginTop:2,color:"#c4b5fd"}}),(0,M.jsx)("span",{children:"1v1 \u4E13\u5C5E\u6280\u672F\u652F\u6301\u4E0E\u56E2\u961F\u843D\u5730\u90E8\u7F72\u534F\u52A9"})]})]}),(0,M.jsxs)("div",{className:"ax-sec-tier-foot",children:[(0,M.jsx)("span",{className:"ax-sec-tier-note",children:"\u652F\u6301\u591A\u5E2D\u4F4D AXON-TEAM \u7EDF\u4E00\u53D1\u7801\u4E0E\u56E2\u961F\u7B97\u529B\u6C60\u6269\u5BB9"}),(0,M.jsx)("div",{className:"ax-sec-tier-acts",children:(0,M.jsx)("button",{type:"button",className:"ax-sec-btn",onClick:()=>_("studio"),children:"\u83B7\u53D6 AXON Studio"})})]})]}),(0,M.jsxs)("div",{className:"ax-sec-tier-card is-local",children:[(0,M.jsx)("div",{children:(0,M.jsxs)("div",{className:"ax-sec-tier-top",children:[(0,M.jsxs)("div",{children:[(0,M.jsxs)("div",{className:"ax-sec-tier-kicker",children:[(0,M.jsx)(io,{size:13})," AXON LOCAL \xB7 \u6781\u5BA2\u7EAF\u8F6F\u4EF6\u4E70\u65AD"]}),(0,M.jsx)("h3",{className:"ax-sec-tier-name",children:"AXON Local \xB7 \u6781\u5BA2\u7EAF\u8F6F\u4EF6\u4E70\u65AD"}),(0,M.jsx)("div",{className:"ax-sec-tier-sub",children:"\u5DF2\u6709\u81EA\u6709 API Key / \u4E2A\u4EBA Flow \u7684\u6781\u5BA2\u4E0E\u72EC\u7ACB\u5F00\u53D1\u8005"})]}),(0,M.jsxs)("div",{className:"ax-sec-tier-price-box",children:[(0,M.jsxs)("div",{className:"ax-sec-tier-price",children:[(0,M.jsx)("span",{children:"\xA5599"}),(0,M.jsx)("span",{className:"ax-sec-tier-price-unit",children:"\u6C38\u4E45\u4E70\u65AD"})]}),(0,M.jsx)("div",{className:"ax-sec-tier-price-alt",children:"\u53E6\u6709 \xA5399 / \u5E74\u7EAF\u8F6F\u4EF6\u8BA2\u9605"})]})]})}),(0,M.jsxs)("div",{className:"ax-local-warn-pill",children:[(0,M.jsx)(ns,{size:15,style:{flexShrink:0}}),(0,M.jsx)("span",{children:"\u7EAF\u8F6F\u4EF6\u4E70\u65AD \xB7 \u542B 0 \u70B9\u5B98\u65B9\u4E91\u7B97\u529B\uFF0C\u9002\u5408\u81EA\u5E26 Key \u6781\u5BA2\uFF08\u53EF\u968F\u65F6\u52A0\u8D2D\u901A\u7528\u52A0\u6CB9\u5305\u5F00\u542F\u5B98\u65B9\u4E91\u7B97\u529B\uFF09"})]}),(0,M.jsxs)("ul",{className:"ax-sec-tier-feats",children:[(0,M.jsxs)("li",{children:[(0,M.jsx)(Ga,{size:14,style:{flexShrink:0,marginTop:2,color:"#fcd34d"}}),(0,M.jsx)("span",{children:"\u672C\u673A\u5168\u5957\u5DE5\u4E1A\u5F15\u64CE\u6C38\u4E45\u65E0\u9650\uFF1A3D \u62C6\u4EF6\u30018K \u5370\u524D\u3001PSD \u4E0E\u526A\u6620\u76F4\u5199"})]}),(0,M.jsxs)("li",{children:[(0,M.jsx)(Ga,{size:14,style:{flexShrink:0,marginTop:2,color:"#fcd34d"}}),(0,M.jsx)("span",{children:"\u65E0\u9650 BYOK \u81EA\u6709 Key\uFF080% \u62BD\u6210\uFF0CDPAPI \u52A0\u5BC6\uFF09+ \u4E2A\u4EBA Google Flow"})]}),(0,M.jsxs)("li",{children:[(0,M.jsx)(Ga,{size:14,style:{flexShrink:0,marginTop:2,color:"#fcd34d"}}),(0,M.jsx)("span",{children:"Ed25519 \u79BB\u7EBF\u53EF\u9A8C\u7B7E \xB7 \u652F\u6301\u968F\u65F6\u53E0\u52A0\u4E0B\u65B9\u6C38\u4E45\u52A0\u6CB9\u5305\u5F00\u542F\u4E91\u7B97\u529B"})]})]}),(0,M.jsxs)("div",{className:"ax-sec-tier-foot",children:[(0,M.jsx)("span",{className:"ax-sec-tier-note",children:"\u4E0D\u5F3A\u5236\u7ED1\u5B9A\u4E91\u7AEF\u5957\u9910 \xB7 \u9002\u5408\u5DF2\u6709 Key \u73A9\u5BB6"}),(0,M.jsxs)("div",{className:"ax-sec-tier-acts",children:[(0,M.jsx)("button",{type:"button",className:"ax-sec-btn",onClick:()=>_("localYearly"),children:"\xA5399 / \u5E74"}),(0,M.jsx)("button",{type:"button",className:"ax-sec-btn is-amber",onClick:()=>_("localBuyout"),children:"\xA5599 \u6C38\u4E45\u4E70\u65AD"})]})]})]})]}),(0,M.jsxs)("div",{className:"ax-topup-section","aria-label":"\u901A\u7528\u6C38\u4E45\u7B97\u529B\u52A0\u6CB9\u5305",children:[(0,M.jsxs)("div",{className:"ax-credit-head",style:{marginBottom:0},children:[(0,M.jsxs)("div",{children:[(0,M.jsx)("div",{className:"ax-kicker",style:{marginBottom:6},children:"UNIVERSAL TOP-UP PACKS \xB7 \u901A\u7528\u6C38\u4E45\u7B97\u529B\u52A0\u6CB9\u5305"}),(0,M.jsx)("h3",{className:"ax-credit-title",children:"\u6C38\u4E0D\u6E05\u96F6 \xB7 \u6D88\u8D39\u5148\u6263\u6708\u5EA6\u70B9\u6570\uFF0C\u518D\u6263\u6C38\u4E45\u70B9\u6570\uFF08\u6240\u6709\u7248\u672C\u542B Local \u4E70\u65AD\u5747\u53EF\u52A0\u8D2D\uFF09"})]}),(0,M.jsxs)("span",{className:"ax-topup-label",children:[(0,M.jsx)(Oc,{size:13})," 100 \u70B9 = \xA51.00 \xB7 \u53D1\u653E AXON-CR \u6C38\u4E45\u7B7E\u540D\u7801"]})]}),(0,M.jsx)("div",{className:"ax-topup-grid",children:m2.map(c=>(0,M.jsxs)("button",{type:"button",className:`ax-topup-card${c.popular?" is-popular":""}`,onClick:()=>_(c.id),children:[(0,M.jsxs)("div",{className:"ax-topup-card-top",children:[(0,M.jsxs)("span",{className:"ax-topup-card-price",children:["\xA5",c.price]}),(0,M.jsx)("span",{className:"ax-topup-card-badge",children:c.badge})]}),(0,M.jsx)("div",{className:"ax-topup-card-pts",children:c.credits}),(0,M.jsx)("div",{className:"ax-topup-card-note",children:c.note})]},c.id))})]}),(0,M.jsxs)("div",{className:"ax-credit-strip","aria-label":"100\u70B9\u7B49\u4E8E1\u5143\u900F\u660E\u8BA1\u8D39\u6807\u51C6",children:[(0,M.jsx)("div",{className:"ax-credit-head",children:(0,M.jsxs)("div",{children:[(0,M.jsx)("div",{className:"ax-kicker",style:{marginBottom:6},children:"TRANSPARENT METERING \xB7 100 \u70B9 = \xA51.00 \u660E\u7801\u6807\u4EF7"}),(0,M.jsx)("h3",{className:"ax-credit-title",children:"\u5168\u6A21\u578B\u900F\u660E\u8BA1\u91CF\u6807\u51C6\uFF1A\u5BF9\u8BDD\u6309\u5B9E\u9645 Token \u7ED3\u7B97\uFF0C\u672C\u673A\u5BFC\u51FA\u989D\u5EA6\u4E0E API \u70B9\u6570\u5206\u79BB\u4E0D\u6DF7\u6263"})]})}),(0,M.jsx)("div",{className:"ax-credit-table-wrap",children:(0,M.jsxs)("table",{className:"ax-credit-table",children:[(0,M.jsx)("thead",{children:(0,M.jsxs)("tr",{children:[(0,M.jsx)("th",{children:"\u6A21\u578B\u6863\u4F4D / \u6838\u5FC3\u529F\u80FD"}),(0,M.jsx)("th",{children:"AXON Free\uFF087\u5929 \xB7 200\u70B9\uFF09"}),(0,M.jsx)("th",{children:"AXON Plus\uFF083,000\u70B9/\u6708\uFF09"}),(0,M.jsx)("th",{children:"Pro / Ultra / Studio"}),(0,M.jsx)("th",{children:"AXON Local\uFF08\u7EAF\u8F6F\u4EF6\u4E70\u65AD\uFF09"})]})}),(0,M.jsx)("tbody",{children:gO.map(c=>(0,M.jsxs)("tr",{children:[(0,M.jsx)("td",{className:"ax-cm-act",children:c.action}),(0,M.jsx)("td",{className:c.freeZero?"is-free":c.freeDim?"is-dim":"",children:c.free}),(0,M.jsx)("td",{className:c.freeZero?"is-free":c.plusDim?"is-dim":"",children:c.plus}),(0,M.jsx)("td",{className:c.highlightPaid||c.freeZero?"is-free":"",children:c.pro}),(0,M.jsx)("td",{className:"is-free",children:c.local})]},c.action))})]})}),(0,M.jsxs)("div",{className:"ax-credit-locks",children:[(0,M.jsxs)("span",{className:"ax-lock-chip",children:[(0,M.jsx)(Ic,{size:12})," \u65B0\u7535\u8111\u9996\u53F7\u8D60 7 \u5929 + 200 \u70B9 + \u672C\u673A\u5404 2 \u6B21\u5BFC\u51FA\uFF08\u4E0E API \u70B9\u6570\u5206\u79BB\uFF0C\u7EDD\u4E0D\u6697\u6263\uFF09"]}),(0,M.jsxs)("span",{className:"ax-lock-chip is-accent",children:[(0,M.jsx)(El,{size:12})," \u5FAE\u4FE1\u626B\u7801\u540E\u53D1\u653E Ed25519 \u6388\u6743\u7801\uFF08AXON-PLUS / CLOUD / ULTRA / TEAM / PRO\uFF09\u6216\u6C38\u4E45\u52A0\u6CB9\u5305\u7801\uFF08AXON-CR\uFF09"]})]})]})]})}),(0,M.jsx)("section",{className:"ax-sec",id:"faq",style:{paddingTop:20},children:(0,M.jsx)("div",{className:"ax-inner",children:(0,M.jsxs)("div",{className:"ax-faq-wrap",children:[(0,M.jsx)("div",{className:"ax-kicker",style:{textAlign:"center"},children:"06 / QUESTIONS"}),(0,M.jsx)("h2",{className:"ax-h2",style:{textAlign:"center",margin:"0 auto 38px"},children:"\u5E38\u89C1\u95EE\u9898"}),xO.map((c,m)=>{let x=n===m;return(0,M.jsxs)("div",{className:"ax-faq-item",children:[(0,M.jsxs)("button",{type:"button",className:"ax-faq-q",onClick:()=>i(x?-1:m),children:[(0,M.jsx)("span",{children:c.q}),(0,M.jsx)(Pc,{size:18,style:{flexShrink:0,color:x?"#ffffff":"rgba(244,244,245,0.45)",transform:x?"rotate(45deg)":"rotate(0deg)",transition:"transform 0.28s cubic-bezier(0.16, 1, 0.3, 1)"}})]}),x&&(0,M.jsx)("div",{className:"ax-faq-a",children:c.a})]},c.q)})]})})}),(0,M.jsxs)("section",{className:"ax-finale",id:"download",children:[(0,M.jsx)("div",{className:"ax-finale-rays",children:(0,M.jsx)(nv,{raysOrigin:"bottom-center",raysColor:"#a78bfa",raysSpeed:.7,lightSpread:.75,rayLength:2.2,glow:.55,haze:.22,mouseInfluence:.1})}),(0,M.jsxs)("div",{className:"ax-finale-inner",children:[(0,M.jsxs)("h2",{children:["\u4ECE\u7075\u611F\u5230\u6210\u54C1\uFF0C",(0,M.jsx)("br",{}),"\u53EA\u5DEE\u4E00\u5EA7\u5DE5\u4F5C\u53F0\u3002"]}),(0,M.jsx)("p",{children:"Windows 64-bit \u4E13\u4E1A\u56FE\u5F62\u5B89\u88C5\u7A0B\u5E8F\uFF0C\u96F6 Python \u4F9D\u8D56\uFF0C\u5F00\u7BB1\u8D60 200 \u70B9\u5B98\u65B9\u4E91\u7B97\u529B\u4E0E\u672C\u673A\u5168\u5957\u5DE5\u4E1A\u5F15\u64CE\u4F53\u9A8C\u3002"}),(0,M.jsxs)("div",{className:"ax-hero-ctas",style:{justifyContent:"center",marginBottom:0},children:[(0,M.jsx)(Xh,{padding:64,magnetStrength:3,children:(0,M.jsxs)("button",{type:"button",className:"ax-btn-white ax-btn-hero",onClick:()=>_("download"),children:[(0,M.jsx)(no,{size:16}),(0,M.jsxs)("span",{children:["\u4E0B\u8F7D Windows \u5B89\u88C5\u7A0B\u5E8F (",t.version||"v1.2.0"," .exe)"]})]})}),(0,M.jsx)("button",{type:"button",className:"ax-btn-ghost",onClick:()=>_("pro"),children:"\u83B7\u53D6 AXON Pro \u4E3B\u529B\u7248"})]})]})]}),(0,M.jsx)("footer",{className:"ax-footer",children:(0,M.jsxs)("div",{className:"ax-footer-in",children:[(0,M.jsx)("div",{children:"\xA9 2026 AXON Workbench \xB7 Built with Three.js PBR & React Bits."}),(0,M.jsxs)("div",{className:"ax-footer-links",children:[(0,M.jsx)("a",{href:"#fluid",children:"\u5149\u5B66\u5F15\u64CE"}),(0,M.jsx)("a",{href:"#bento",children:"\u80FD\u529B\u77E9\u9635"}),(0,M.jsx)("a",{href:"#deliverables",children:"\u6838\u5FC3\u4EA4\u4ED8"}),(0,M.jsx)("a",{href:"#compare",children:"\u6838\u5FC3\u4F18\u52BF"}),(0,M.jsx)("a",{href:"#pricing",children:"\u5B9A\u4EF7"}),(0,M.jsx)("button",{type:"button",className:"ax-footer-wx-btn",onClick:()=>_("contact"),children:"\u5FAE\u4FE1\u5BA2\u670D"})]})]})}),r&&(0,M.jsx)("div",{className:"ax-modal-bg",role:"dialog","aria-modal":"true",onClick:()=>s(null),children:(0,M.jsxs)("div",{className:`ax-modal${r.mode==="pay"?" is-wide":""}`,onClick:c=>c.stopPropagation(),children:[(0,M.jsx)("button",{type:"button",className:"ax-modal-x","aria-label":"\u5173\u95ED",onClick:()=>s(null),children:(0,M.jsx)(Il,{size:16})}),(0,M.jsx)("div",{className:"ax-kicker",style:{marginBottom:8},children:r.kicker}),(0,M.jsx)("h3",{className:"ax-modal-title",children:r.title}),(0,M.jsx)("div",{className:"ax-modal-sub",children:r.price}),r.mode==="download"&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)("div",{className:"ax-dl-direct-box",children:[(0,M.jsxs)("div",{className:"ax-dl-file-row",children:[(0,M.jsxs)("div",{className:"ax-dl-file",children:[(0,M.jsxs)("span",{className:"ax-dl-badge",children:["WINDOWS 64-BIT SETUP \xB7 ",r.setupSize," \xB7 \u514D\u7F51\u76D8\u9AD8\u901F\u76F4\u94FE"]}),(0,M.jsx)("code",{children:r.setupName})]}),(0,M.jsxs)("button",{type:"button",className:"ax-mini-copy",onClick:()=>g("directUrl",r.href),children:[o==="directUrl"?(0,M.jsx)(Ga,{size:13}):(0,M.jsx)(Ll,{size:13}),(0,M.jsx)("span",{children:o==="directUrl"?"\u5DF2\u590D\u5236\u76F4\u94FE":"\u590D\u5236\u76F4\u94FE"})]})]}),(0,M.jsxs)("a",{href:r.href,download:r.setupName,target:"_blank",rel:"noopener noreferrer",className:"ax-btn-white ax-btn-hero",style:{width:"100%"},children:[(0,M.jsx)(no,{size:16}),(0,M.jsx)("span",{children:r.cta}),(0,M.jsx)(ao,{size:15})]}),r.mirrors.length>0&&(0,M.jsxs)("div",{className:"ax-dl-mirrors",children:[(0,M.jsx)("span",{className:"ax-dl-mirrors-label",children:"\u4E3B\u7EBF\u8DEF\u8F83\u6162\uFF1F\u5207\u6362\u56FD\u5185\u52A0\u901F\u955C\u50CF\uFF08\u540C\u6837\u514D\u7F51\u76D8\u514D\u767B\u5F55\uFF09\uFF1A"}),(0,M.jsxs)("div",{className:"ax-dl-mirror-links",children:[r.mirrors.map(c=>(0,M.jsxs)("a",{href:c.url,download:r.setupName,target:"_blank",rel:"noopener noreferrer",className:"ax-dl-mirror-pill",children:[(0,M.jsx)("span",{children:c.label}),(0,M.jsx)(Al,{size:12})]},c.url)),r.sha256Url&&(0,M.jsxs)("a",{href:r.sha256Url,target:"_blank",rel:"noopener noreferrer",className:"ax-dl-mirror-pill is-subtle",children:[(0,M.jsx)("span",{children:"SHA256 \u6821\u9A8C\u6E05\u5355"}),(0,M.jsx)(Al,{size:12})]})]})]})]}),(0,M.jsxs)("div",{className:"ax-modal-steps",children:[(0,M.jsxs)("div",{children:["1. \u53CC\u51FB ",(0,M.jsx)("code",{children:r.setupName})," \u6309\u54C1\u724C\u5B89\u88C5\u5411\u5BFC\u5B8C\u6210\u5B89\u88C5\u5E76\u81EA\u52A8\u751F\u6210\u684C\u9762\u56FE\u6807\uFF08\u5982 Windows \u9996\u6B21\u5F39\u51FA SmartScreen \u63D0\u793A\uFF0C\u70B9\u300C\u66F4\u591A\u4FE1\u606F \u2192 \u4ECD\u8981\u8FD0\u884C\u300D\u5373\u53EF\uFF09\u3002"]}),(0,M.jsxs)("div",{children:["2. \u542F\u52A8\u540E\u6CE8\u518C/\u767B\u5F55\u8D26\u53F7\uFF0C\u65B0\u7535\u8111\u81EA\u52A8\u83B7\u8D60 ",(0,M.jsx)("strong",{children:"7 \u5929\u4F53\u9A8C\u671F + 200 \u70B9\u5B98\u65B9\u4E91\u7B97\u529B + \u672C\u673A 3D/8K/PSD/\u526A\u6620\u5404 2 \u6B21\u5BFC\u51FA"}),"\u3002"]}),(0,M.jsx)("div",{children:"3. \u96F6\u914D\u7F6E API Key \u5373\u53EF\u76F4\u63A5\u5BF9\u8BDD\u4E0E\u751F\u56FE\uFF0C\u4E5F\u652F\u6301 0% \u62BD\u6210\u586B\u5199\u81EA\u6709 Key / \u4E2A\u4EBA Flow\uFF1B\u6EE1\u610F\u540E\u968F\u65F6\u5347\u7EA7 Plus / Pro / Ultra \u6216 Local \u4E70\u65AD\u3002"})]}),(0,M.jsxs)("div",{className:"ax-modal-wx",children:[(0,M.jsx)("span",{children:"\u4F53\u9A8C\u6EE1\u610F\uFF1F\u5FAE\u4FE1\u76F4\u63A5\u83B7\u53D6\u6B63\u7248\u6388\u6743\u6216\u6C38\u4E45\u7B97\u529B\u52A0\u6CB9\u5305"}),(0,M.jsxs)("div",{className:"ax-modal-wx-acts",children:[(0,M.jsx)("button",{type:"button",className:"ax-text-accent",onClick:()=>_("pro"),children:"\u83B7\u53D6 AXON Pro \u4E3B\u529B\u7248 \u2192"}),(0,M.jsx)("button",{type:"button",className:"ax-text-muted",onClick:()=>_("contact"),children:"\u5FAE\u4FE1\u5BA2\u670D"})]})]})]}),r.mode==="pay"&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)("div",{className:"ax-pay-banner",children:[(0,M.jsxs)("div",{children:[(0,M.jsx)("div",{className:"ax-pay-label",children:"\u5FAE\u4FE1\u76F4\u63A5\u8F6C\u8D26\u91D1\u989D"}),(0,M.jsxs)("div",{className:"ax-pay-amount",children:[r.amountText,(0,M.jsx)("span",{children:r.unit})]})]}),(0,M.jsxs)("button",{type:"button",className:"ax-mini-copy",onClick:()=>g("memo",r.orderMemo),children:[o==="memo"?(0,M.jsx)(Ga,{size:13}):(0,M.jsx)(Ll,{size:13}),(0,M.jsx)("span",{children:o==="memo"?"\u5DF2\u590D\u5236\u8BA2\u5355\u5907\u6CE8":"\u590D\u5236\u8F6C\u8D26\u5907\u6CE8"})]})]}),(0,M.jsxs)("div",{className:"ax-qr-dual",children:[(0,M.jsxs)("button",{type:"button",className:"ax-qr-card",onClick:()=>d({src:t.wechatPayQr,label:`\u5FAE\u4FE1\u626B\u7801\u652F\u4ED8 ${r.amountText} \xB7 AXON \u6B63\u7248\u6388\u6743`}),children:[(0,M.jsx)("div",{className:"ax-qr-step",children:"STEP 1 \xB7 \u5FAE\u4FE1\u626B\u7801\u4ED8\u6B3E"}),(0,M.jsx)("div",{className:"ax-qr-frame ax-qr-frame--pay",children:(0,M.jsx)("img",{src:t.wechatPayQr,alt:"\u5FAE\u4FE1\u652F\u4ED8\u6536\u6B3E\u4E8C\u7EF4\u7801"})}),(0,M.jsxs)("div",{className:"ax-qr-cap",children:["\u5FAE\u4FE1\u626B\u7801\u652F\u4ED8 ",(0,M.jsx)("strong",{children:r.amountText})]}),(0,M.jsx)("div",{className:"ax-qr-hint",children:"\u70B9\u51FB\u4E8C\u7EF4\u7801\u53EF\u653E\u5927\u626B\u63CF"})]}),(0,M.jsxs)("button",{type:"button",className:"ax-qr-card",onClick:()=>d({src:t.wechatContactQr,label:"\u626B\u7801\u6DFB\u52A0\u5B98\u65B9\u5FAE\u4FE1\uFF0C\u53D1\u9001\u4ED8\u6B3E\u622A\u56FE\u9886\u53D6\u6B63\u7248\u6FC0\u6D3B\u7801"}),children:[(0,M.jsx)("div",{className:"ax-qr-step is-purple",children:"STEP 2 \xB7 \u52A0\u5FAE\u4FE1\u53D1\u622A\u56FE\u9886\u7801"}),(0,M.jsx)("div",{className:"ax-qr-frame ax-qr-frame--wx",children:(0,M.jsx)("img",{src:t.wechatContactQr,alt:"\u5B98\u65B9\u5BA2\u670D\u5FAE\u4FE1\u4E8C\u7EF4\u7801"})}),(0,M.jsxs)("div",{className:"ax-qr-cap",children:["\u626B\u7801\u6DFB\u52A0\u597D\u53CB\u5E76\u53D1\u9001",(0,M.jsx)("strong",{children:"\u4ED8\u6B3E\u622A\u56FE"})]}),(0,M.jsx)("div",{className:"ax-qr-hint",children:"\u6838\u9A8C\u540E\u7ACB\u5373\u53D1\u9001\u4E13\u5C5E Ed25519 \u6FC0\u6D3B\u7801"})]})]}),(0,M.jsxs)("div",{className:"ax-modal-steps",style:{marginTop:16,marginBottom:14},children:[(0,M.jsxs)("div",{children:["1. \u5FAE\u4FE1\u626B\u63CF\u5DE6\u4FA7\u6536\u6B3E\u7801\u652F\u4ED8 ",(0,M.jsx)("code",{children:r.amountText}),"\uFF08\u53EF\u5907\u6CE8 ",(0,M.jsx)("code",{children:r.orderMemo}),"\uFF09\u3002"]}),(0,M.jsxs)("div",{children:["2. \u626B\u63CF\u53F3\u4FA7\u5FAE\u4FE1\u7801\u52A0\u597D\u53CB\u5E76\u53D1\u9001\u4ED8\u6B3E\u622A\u56FE\uFF0C\u5BA2\u670D\u5373\u65F6\u53D1\u653E\u4E13\u5C5E ",(0,M.jsx)("code",{children:"AXON-PLUS / CLOUD / ULTRA / TEAM / PRO"})," \u6388\u6743\u7801\u6216 ",(0,M.jsx)("code",{children:"AXON-CR"})," \u6C38\u4E45\u52A0\u6CB9\u5305\u7801\u3002"]}),(0,M.jsxs)("div",{children:["3. \u767B\u5F55\u8D26\u53F7\u540E\u6253\u5F00\u8F6F\u4EF6\u5DE6\u4E0B\u89D2 ",(0,M.jsx)("code",{children:"Switch \u2192 \u65B9\u6848\u4E0E\u7B97\u529B\u6A21\u5F0F"})," \u7C98\u8D34\u6FC0\u6D3B\u7801\uFF0CEd25519 \u6570\u5B57\u7B7E\u540D\u9A8C\u7B7E\u5373\u523B\u89E3\u9501\u3002"]})]}),r.href&&(0,M.jsxs)("a",{href:r.href,target:"_blank",rel:"noopener noreferrer",className:"ax-btn-white ax-btn-hero",style:{width:"100%",marginBottom:12},children:[(0,M.jsx)("span",{children:r.cta}),(0,M.jsx)(ao,{size:15})]}),(0,M.jsxs)("div",{className:"ax-modal-wx",children:[(0,M.jsxs)("span",{style:{display:"inline-flex",alignItems:"center",gap:6},children:[(0,M.jsx)(El,{size:14,style:{color:"#4ade80"}}),"Ed25519 \u9632\u4F2A\u6570\u5B57\u7B7E\u540D\u6388\u6743 \xB7 1 \u5BF9 1 \u552E\u540E\u6307\u5BFC"]}),(0,M.jsx)("button",{type:"button",className:"ax-text-accent",onClick:()=>_("download"),children:"\u8FD8\u6CA1\u4E0B\u8F7D\u8F6F\u4EF6\uFF1F\u514D\u8D39\u4E0B\u8F7D \u2192"})]})]}),r.mode==="contact"&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)("div",{className:"ax-contact-center",children:(0,M.jsxs)("button",{type:"button",className:"ax-qr-card ax-qr-card--single",onClick:()=>d({src:t.wechatContactQr,label:"\u626B\u7801\u6DFB\u52A0 AXON \u5B98\u65B9\u5FAE\u4FE1\u5BA2\u670D"}),children:[(0,M.jsx)("div",{className:"ax-qr-step is-purple",children:"WECHAT \xB7 \u5B98\u65B9\u76F4\u8FDE\u5BA2\u670D"}),(0,M.jsx)("div",{className:"ax-qr-frame ax-qr-frame--wx",children:(0,M.jsx)("img",{src:t.wechatContactQr,alt:"\u5B98\u65B9\u5BA2\u670D\u5FAE\u4FE1\u4E8C\u7EF4\u7801"})}),(0,M.jsxs)("div",{className:"ax-qr-cap",children:[(0,M.jsx)(Rc,{size:13})," \u5FAE\u4FE1\u626B\u4E00\u626B\u6DFB\u52A0\u597D\u53CB"]}),(0,M.jsx)("div",{className:"ax-qr-hint",children:"\u8D2D\u4E70\u5957\u9910 / \u52A0\u6CB9\u5305 / \u4E70\u65AD / \u56E2\u961F\u5B9A\u5236\u5747\u53EF\u76F4\u63A5\u8054\u7CFB"})]})}),(0,M.jsxs)("div",{className:"ax-modal-wx",children:[(0,M.jsx)("span",{children:"\u5148\u4F53\u9A8C\u518D\u51B3\u5B9A\uFF1F\u65B0\u7535\u8111\u9996\u53F7\u6CE8\u518C\u5373\u8D60 7 \u5929\u4F53\u9A8C + 200 \u70B9 + \u672C\u673A\u5404 2 \u6B21\u5BFC\u51FA"}),(0,M.jsxs)("button",{type:"button",className:"ax-text-accent",onClick:()=>_("download"),children:["\u4E0B\u8F7D Windows \u5B89\u88C5\u7A0B\u5E8F (",t.version||"v1.2.0",") \u2192"]})]})]})]})}),u&&(0,M.jsx)("div",{className:"ax-zoom-bg",role:"dialog","aria-modal":"true",onClick:()=>d(null),children:(0,M.jsxs)("div",{className:"ax-zoom-box",onClick:c=>c.stopPropagation(),children:[(0,M.jsx)("button",{type:"button",className:"ax-modal-x","aria-label":"\u5173\u95ED\u5927\u56FE",onClick:()=>d(null),children:(0,M.jsx)(Il,{size:16})}),(0,M.jsx)("div",{className:"ax-zoom-frame",children:(0,M.jsx)("img",{src:u.src,alt:u.label})}),(0,M.jsx)("div",{className:"ax-zoom-cap",children:u.label})]})})]})}var v2=at(kt(),1),g2=document.getElementById("root");g2&&(0,x2.createRoot)(g2).render((0,v2.jsx)(Ay,{}));
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/shared/src/utils/mergeClasses.js:
lucide-react/dist/esm/shared/src/utils/toKebabCase.js:
lucide-react/dist/esm/shared/src/utils/toCamelCase.js:
lucide-react/dist/esm/shared/src/utils/toPascalCase.js:
lucide-react/dist/esm/defaultAttributes.js:
lucide-react/dist/esm/shared/src/utils/hasA11yProp.js:
lucide-react/dist/esm/Icon.js:
lucide-react/dist/esm/createLucideIcon.js:
lucide-react/dist/esm/icons/arrow-right.js:
lucide-react/dist/esm/icons/arrow-up-right.js:
lucide-react/dist/esm/icons/building-2.js:
lucide-react/dist/esm/icons/check.js:
lucide-react/dist/esm/icons/cloud.js:
lucide-react/dist/esm/icons/compass.js:
lucide-react/dist/esm/icons/copy.js:
lucide-react/dist/esm/icons/download.js:
lucide-react/dist/esm/icons/external-link.js:
lucide-react/dist/esm/icons/figma.js:
lucide-react/dist/esm/icons/fingerprint-pattern.js:
lucide-react/dist/esm/icons/git-branch.js:
lucide-react/dist/esm/icons/github.js:
lucide-react/dist/esm/icons/key-round.js:
lucide-react/dist/esm/icons/layers.js:
lucide-react/dist/esm/icons/lock.js:
lucide-react/dist/esm/icons/message-circle.js:
lucide-react/dist/esm/icons/message-square.js:
lucide-react/dist/esm/icons/plus.js:
lucide-react/dist/esm/icons/shield-check.js:
lucide-react/dist/esm/icons/sparkles.js:
lucide-react/dist/esm/icons/sun.js:
lucide-react/dist/esm/icons/triangle-alert.js:
lucide-react/dist/esm/icons/waves.js:
lucide-react/dist/esm/icons/x.js:
lucide-react/dist/esm/icons/zap.js:
lucide-react/dist/esm/lucide-react.js:
  (**
   * @license lucide-react v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
