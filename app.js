var SL=Object.create;var Ey=Object.defineProperty;var ML=Object.getOwnPropertyDescriptor;var wL=Object.getOwnPropertyNames;var CL=Object.getPrototypeOf,TL=Object.prototype.hasOwnProperty;var ci=(t,e)=>()=>(e||t((e={exports:{}}).exports,e),e.exports);var LL=(t,e,a,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of wL(e))!TL.call(t,i)&&i!==a&&Ey(t,i,{get:()=>e[i],enumerable:!(n=ML(e,i))||n.enumerable});return t};var tt=(t,e,a)=>(a=t!=null?SL(CL(t)):{},LL(e||!t||!t.__esModule?Ey(a,"default",{value:t,enumerable:!0}):a,t));var Vy=ci(et=>{"use strict";var Bm=Symbol.for("react.transitional.element"),AL=Symbol.for("react.portal"),EL=Symbol.for("react.fragment"),IL=Symbol.for("react.strict_mode"),RL=Symbol.for("react.profiler"),DL=Symbol.for("react.consumer"),PL=Symbol.for("react.context"),UL=Symbol.for("react.forward_ref"),NL=Symbol.for("react.suspense"),OL=Symbol.for("react.memo"),Uy=Symbol.for("react.lazy"),BL=Symbol.for("react.activity"),FL=Symbol.for("react.view_transition"),Iy=Symbol.iterator;function zL(t){return t===null||typeof t!="object"?null:(t=Iy&&t[Iy]||t["@@iterator"],typeof t=="function"?t:null)}var Ny={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Oy=Object.assign,By={};function Lo(t,e,a){this.props=t,this.context=e,this.refs=By,this.updater=a||Ny}Lo.prototype.isReactComponent={};Lo.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Lo.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Fy(){}Fy.prototype=Lo.prototype;function Fm(t,e,a){this.props=t,this.context=e,this.refs=By,this.updater=a||Ny}var zm=Fm.prototype=new Fy;zm.constructor=Fm;Oy(zm,Lo.prototype);zm.isPureReactComponent=!0;var Ry=Array.isArray;function Om(){}var kt={H:null,A:null,T:null,S:null},zy=Object.prototype.hasOwnProperty;function km(t,e,a){var n=a.ref;return{$$typeof:Bm,type:t,key:e,ref:n!==void 0?n:null,props:a}}function kL(t,e){return km(t.type,e,t.props)}function Hm(t){return typeof t=="object"&&t!==null&&t.$$typeof===Bm}function HL(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(a){return e[a]})}var Dy=/\/+/g;function Nm(t,e){return typeof t=="object"&&t!==null&&t.key!=null?HL(""+t.key):e.toString(36)}function VL(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(Om,Om):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function To(t,e,a,n,i){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var r=!1;if(t===null)r=!0;else switch(s){case"bigint":case"string":case"number":r=!0;break;case"object":switch(t.$$typeof){case Bm:case AL:r=!0;break;case Uy:return r=t._init,To(r(t._payload),e,a,n,i)}}if(r)return i=i(t),r=n===""?"."+Nm(t,0):n,Ry(i)?(a="",r!=null&&(a=r.replace(Dy,"$&/")+"/"),To(i,e,a,"",function(u){return u})):i!=null&&(Hm(i)&&(i=kL(i,a+(i.key==null||t&&t.key===i.key?"":(""+i.key).replace(Dy,"$&/")+"/")+r)),e.push(i)),1;r=0;var o=n===""?".":n+":";if(Ry(t))for(var l=0;l<t.length;l++)n=t[l],s=o+Nm(n,l),r+=To(n,e,a,s,i);else if(l=zL(t),typeof l=="function")for(t=l.call(t),l=0;!(n=t.next()).done;)n=n.value,s=o+Nm(n,l++),r+=To(n,e,a,s,i);else if(s==="object"){if(typeof t.then=="function")return To(VL(t),e,a,n,i);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return r}function Id(t,e,a){if(t==null)return t;var n=[],i=0;return To(t,n,"","",function(s){return e.call(a,s,i++)}),n}function GL(t){if(t._status===-1){var e=t._result,a=e();a.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n,a.status===void 0&&(a.status="fulfilled",a.value=n))},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n,a.status===void 0&&(a.status="rejected",a.reason=n))}),t._status===-1&&(t._status=0,t._result=a)}if(t._status===1)return t._result.default;throw t._result}var Py=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)};function ky(t){var e=kt.T,a={};a.types=e!==null?e.types:null,kt.T=a;try{var n=t(),i=kt.S;i!==null&&i(a,n),typeof n=="object"&&n!==null&&typeof n.then=="function"&&n.then(Om,Py)}catch(s){Py(s)}finally{e!==null&&a.types!==null&&(e.types=a.types),kt.T=e}}function Hy(t){var e=kt.T;if(e!==null){var a=e.types;a===null?e.types=[t]:a.indexOf(t)===-1&&a.push(t)}else ky(Hy.bind(null,t))}var qL={map:Id,forEach:function(t,e,a){Id(t,function(){e.apply(this,arguments)},a)},count:function(t){var e=0;return Id(t,function(){e++}),e},toArray:function(t){return Id(t,function(e){return e})||[]},only:function(t){if(!Hm(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};et.Activity=BL;et.Children=qL;et.Component=Lo;et.Fragment=EL;et.Profiler=RL;et.PureComponent=Fm;et.StrictMode=IL;et.Suspense=NL;et.ViewTransition=FL;et.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=kt;et.__COMPILER_RUNTIME={__proto__:null,c:function(t){return kt.H.useMemoCache(t)}};et.addTransitionType=Hy;et.cache=function(t){return function(){return t.apply(null,arguments)}};et.cacheSignal=function(){return null};et.cloneElement=function(t,e,a){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var n=Oy({},t.props),i=t.key;if(e!=null)for(s in e.key!==void 0&&(i=""+e.key),e)!zy.call(e,s)||s==="key"||s==="__self"||s==="__source"||s==="ref"&&e.ref===void 0||(n[s]=e[s]);var s=arguments.length-2;if(s===1)n.children=a;else if(1<s){for(var r=Array(s),o=0;o<s;o++)r[o]=arguments[o+2];n.children=r}return km(t.type,i,n)};et.createContext=function(t){return t={$$typeof:PL,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:DL,_context:t},t};et.createElement=function(t,e,a){var n,i={},s=null;if(e!=null)for(n in e.key!==void 0&&(s=""+e.key),e)zy.call(e,n)&&n!=="key"&&n!=="__self"&&n!=="__source"&&(i[n]=e[n]);var r=arguments.length-2;if(r===1)i.children=a;else if(1<r){for(var o=Array(r),l=0;l<r;l++)o[l]=arguments[l+2];i.children=o}if(t&&t.defaultProps)for(n in r=t.defaultProps,r)i[n]===void 0&&(i[n]=r[n]);return km(t,s,i)};et.createRef=function(){return{current:null}};et.forwardRef=function(t){return{$$typeof:UL,render:t}};et.isValidElement=Hm;et.lazy=function(t){return{$$typeof:Uy,_payload:{_status:-1,_result:t},_init:GL}};et.memo=function(t,e){return{$$typeof:OL,type:t,compare:e===void 0?null:e}};et.startTransition=ky;et.unstable_useCacheRefresh=function(){return kt.H.useCacheRefresh()};et.use=function(t){return kt.H.use(t)};et.useActionState=function(t,e,a){return kt.H.useActionState(t,e,a)};et.useCallback=function(t,e){return kt.H.useCallback(t,e)};et.useContext=function(t){return kt.H.useContext(t)};et.useDebugValue=function(){};et.useDeferredValue=function(t,e){return kt.H.useDeferredValue(t,e)};et.useEffect=function(t,e){return kt.H.useEffect(t,e)};et.useEffectEvent=function(t){return kt.H.useEffectEvent(t)};et.useId=function(){return kt.H.useId()};et.useImperativeHandle=function(t,e,a){return kt.H.useImperativeHandle(t,e,a)};et.useInsertionEffect=function(t,e){return kt.H.useInsertionEffect(t,e)};et.useLayoutEffect=function(t,e){return kt.H.useLayoutEffect(t,e)};et.useMemo=function(t,e){return kt.H.useMemo(t,e)};et.useOptimistic=function(t,e){return kt.H.useOptimistic(t,e)};et.useReducer=function(t,e,a){return kt.H.useReducer(t,e,a)};et.useRef=function(t){return kt.H.useRef(t)};et.useState=function(t){return kt.H.useState(t)};et.useSyncExternalStore=function(t,e,a){return kt.H.useSyncExternalStore(t,e,a)};et.useTransition=function(){return kt.H.useTransition()};et.version="19.3.1"});var ua=ci((cO,Gy)=>{"use strict";Gy.exports=Vy()});var $y=ci(Jt=>{"use strict";function Xm(t,e){var a=t.length;t.push(e);e:for(;0<a;){var n=a-1>>>1,i=t[n];if(0<Rd(i,e))t[n]=e,t[a]=i,a=n;else break e}}function di(t){return t.length===0?null:t[0]}function Pd(t){if(t.length===0)return null;var e=t[0],a=t.pop();if(a!==e){t[0]=a;e:for(var n=0,i=t.length,s=i>>>1;n<s;){var r=2*(n+1)-1,o=t[r],l=r+1,u=t[l];if(0>Rd(o,a))l<i&&0>Rd(u,o)?(t[n]=u,t[l]=a,n=l):(t[n]=o,t[r]=a,n=r);else if(l<i&&0>Rd(u,a))t[n]=u,t[l]=a,n=l;else break e}}return e}function Rd(t,e){var a=t.sortIndex-e.sortIndex;return a!==0?a:t.id-e.id}Jt.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(qy=performance,Jt.unstable_now=function(){return qy.now()}):(Vm=Date,Xy=Vm.now(),Jt.unstable_now=function(){return Vm.now()-Xy});var qy,Vm,Xy,Vi=[],bs=[],XL=1,In=null,ka=3,Wm=!1,fu=!1,hu=!1,Ym=!1,Zy=typeof setTimeout=="function"?setTimeout:null,Ky=typeof clearTimeout=="function"?clearTimeout:null,Wy=typeof setImmediate<"u"?setImmediate:null;function Dd(t){for(var e=di(bs);e!==null;){if(e.callback===null)Pd(bs);else if(e.startTime<=t)Pd(bs),e.sortIndex=e.expirationTime,Xm(Vi,e);else break;e=di(bs)}}function Zm(t){if(hu=!1,Dd(t),!fu)if(di(Vi)!==null)fu=!0,Eo||(Eo=!0,Ao());else{var e=di(bs);e!==null&&Km(Zm,e.startTime-t)}}var Eo=!1,pu=-1,Jy=5,Qy=-1;function jy(){return Ym?!0:!(Jt.unstable_now()-Qy<Jy)}function Gm(){if(Ym=!1,Eo){var t=Jt.unstable_now();Qy=t;var e=!0;try{e:{fu=!1,hu&&(hu=!1,Ky(pu),pu=-1),Wm=!0;var a=ka;try{t:{for(Dd(t),In=di(Vi);In!==null&&!(In.expirationTime>t&&jy());){var n=In.callback;if(typeof n=="function"){In.callback=null,ka=In.priorityLevel;var i=n(In.expirationTime<=t);if(t=Jt.unstable_now(),typeof i=="function"){In.callback=i,Dd(t),e=!0;break t}In===di(Vi)&&Pd(Vi),Dd(t)}else Pd(Vi);In=di(Vi)}if(In!==null)e=!0;else{var s=di(bs);s!==null&&Km(Zm,s.startTime-t),e=!1}}break e}finally{In=null,ka=a,Wm=!1}e=void 0}}finally{e?Ao():Eo=!1}}}var Ao;typeof Wy=="function"?Ao=function(){Wy(Gm)}:typeof MessageChannel<"u"?(qm=new MessageChannel,Yy=qm.port2,qm.port1.onmessage=Gm,Ao=function(){Yy.postMessage(null)}):Ao=function(){Zy(Gm,0)};var qm,Yy;function Km(t,e){pu=Zy(function(){t(Jt.unstable_now())},e)}Jt.unstable_IdlePriority=5;Jt.unstable_ImmediatePriority=1;Jt.unstable_LowPriority=4;Jt.unstable_NormalPriority=3;Jt.unstable_Profiling=null;Jt.unstable_UserBlockingPriority=2;Jt.unstable_cancelCallback=function(t){t.callback=null};Jt.unstable_forceFrameRate=function(t){0>t||125<t?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Jy=0<t?Math.floor(1e3/t):5};Jt.unstable_getCurrentPriorityLevel=function(){return ka};Jt.unstable_next=function(t){switch(ka){case 1:case 2:case 3:var e=3;break;default:e=ka}var a=ka;ka=e;try{return t()}finally{ka=a}};Jt.unstable_requestPaint=function(){Ym=!0};Jt.unstable_runWithPriority=function(t,e){switch(t){case 1:case 2:case 3:case 4:case 5:break;default:t=3}var a=ka;ka=t;try{return e()}finally{ka=a}};Jt.unstable_scheduleCallback=function(t,e,a){var n=Jt.unstable_now();switch(typeof a=="object"&&a!==null?(a=a.delay,a=typeof a=="number"&&0<a?n+a:n):a=n,t){case 1:var i=-1;break;case 2:i=250;break;case 5:i=1073741823;break;case 4:i=1e4;break;default:i=5e3}return i=a+i,t={id:XL++,callback:e,priorityLevel:t,startTime:a,expirationTime:i,sortIndex:-1},a>n?(t.sortIndex=a,Xm(bs,t),di(Vi)===null&&t===di(bs)&&(hu?(Ky(pu),pu=-1):hu=!0,Km(Zm,a-n))):(t.sortIndex=i,Xm(Vi,t),fu||Wm||(fu=!0,Eo||(Eo=!0,Ao()))),t};Jt.unstable_shouldYield=jy;Jt.unstable_wrapCallback=function(t){var e=ka;return function(){var a=ka;ka=e;try{return t.apply(this,arguments)}finally{ka=a}}}});var t_=ci((fO,e_)=>{"use strict";e_.exports=$y()});var i_=ci(Ha=>{"use strict";var WL=ua();function n_(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ss(){}var Ya={d:{f:Ss,r:function(){throw Error(n_(522))},D:Ss,C:Ss,L:Ss,m:Ss,X:Ss,S:Ss,M:Ss},p:0,findDOMNode:null},YL=Symbol.for("react.portal"),ZL=Symbol.for("react.recoverable"),a_=Symbol.for("react.optimistic_key");function KL(t,e,a){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:YL,key:n==null?null:n===a_?a_:""+n,children:t,containerInfo:e,implementation:a}}var mu=WL.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Ud(t,e){if(t==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}Ha.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ya;Ha.browser=function(t){return{$$typeof:ZL,_reason:t}};Ha.createPortal=function(t,e){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(n_(299));return KL(t,e,null,a)};Ha.flushSync=function(t){var e=mu.T,a=Ya.p;try{if(mu.T=null,Ya.p=2,t)return t()}finally{mu.T=e,Ya.p=a,Ya.d.f()}};Ha.preconnect=function(t,e){typeof t=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,Ya.d.C(t,e))};Ha.prefetchDNS=function(t){typeof t=="string"&&Ya.d.D(t)};Ha.preinit=function(t,e){if(typeof t=="string"&&e&&typeof e.as=="string"){var a=e.as,n=Ud(a,e.crossOrigin),i=typeof e.integrity=="string"?e.integrity:void 0,s=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;a==="style"?Ya.d.S(t,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:n,integrity:i,fetchPriority:s}):a==="script"&&Ya.d.X(t,{crossOrigin:n,integrity:i,fetchPriority:s,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};Ha.preinitModule=function(t,e){if(typeof t=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var a=Ud(e.as,e.crossOrigin);Ya.d.M(t,{crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0})}}else e==null&&Ya.d.M(t)};Ha.preload=function(t,e){if(typeof t=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var a=e.as,n=Ud(a,e.crossOrigin);Ya.d.L(t,a,{crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};Ha.preloadModule=function(t,e){if(typeof t=="string")if(e){var a=Ud(e.as,e.crossOrigin);Ya.d.m(t,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:a,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0})}else Ya.d.m(t)};Ha.requestFormReset=function(t){Ya.d.r(t)};Ha.unstable_batchedUpdates=function(t,e){return t(e)};Ha.useFormState=function(t,e,a){return mu.H.useFormState(t,e,a)};Ha.useFormStatus=function(){return mu.H.useHostTransitionStatus()};Ha.version="19.3.1"});var o_=ci((pO,r_)=>{"use strict";function s_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s_)}catch(t){console.error(t)}}s_(),r_.exports=i_()});var YM=ci(gh=>{"use strict";var ga=t_(),Wb=ua(),JL=o_();function Me(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)e+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Yb(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function ac(t){for(var e=t,a=e;a&&!a.alternate;)e=a,(e.flags&4098)!==0&&(t=e.return),a=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function Zb(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Kb(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function l_(t){if(ac(t)!==t)throw Error(Me(188))}function QL(t){var e=t.alternate;if(!e){if(e=ac(t),e===null)throw Error(Me(188));return e!==t?null:t}for(var a=t,n=e;;){var i=a.return;if(i===null)break;var s=i.alternate;if(s===null){if(n=i.return,n!==null){a=n;continue}break}if(i.child===s.child){for(s=i.child;s;){if(s===a)return l_(i),t;if(s===n)return l_(i),e;s=s.sibling}throw Error(Me(188))}if(a.return!==n.return)a=i,n=s;else{for(var r=!1,o=i.child;o;){if(o===a){r=!0,a=i,n=s;break}if(o===n){r=!0,n=i,a=s;break}o=o.sibling}if(!r){for(o=s.child;o;){if(o===a){r=!0,a=s,n=i;break}if(o===n){r=!0,n=s,a=i;break}o=o.sibling}if(!r)throw Error(Me(189))}}if(a.alternate!==n)throw Error(Me(190))}if(a.tag!==3)throw Error(Me(188));return a.stateNode.current===a?t:e}function Jb(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=Jb(t),e!==null)return e;t=t.sibling}return null}function rn(t,e,a,n,i,s){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,n,i,s)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&rn(t.child,e,a,n,i,s))return!0;t=t.sibling}return!1}function Kr(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function u_(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function Qb(t){var e=[null,null],a=Kr(t);return a===null||jb(e,t,a.child,{foundSelf:!1}),e}function jb(t,e,a,n){for(;a!==null;){if(a===e)n.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(n.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&jb(t,e,a.child,n))return!0;a=a.sibling}return!1}function ma(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(Me(559))}}var Oo=null,Lg=null;function jL(t,e,a){return t===a?!0:t===e?(Oo=t,!0):!1}function $L(t,e,a){return t===a?(Lg=t,!1):t===e?(Lg!==null&&(Oo=t),!0):!1}function c_(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function Ag(t,e,a){for(var n=0,i=t;i;i=a(i))n++;i=0;for(var s=e;s;s=a(s))i++;for(;0<n-i;)t=a(t),n--;for(;0<i-n;)e=a(e),i--;for(;n--;){if(t===e||e!==null&&t===e.alternate)return t;t=a(t),e=a(e)}return null}var Ft=Object.assign,eA=Symbol.for("react.element"),Nd=Symbol.for("react.transitional.element"),Su=Symbol.for("react.portal"),Bo=Symbol.for("react.fragment"),$b=Symbol.for("react.strict_mode"),Eg=Symbol.for("react.profiler"),e1=Symbol.for("react.consumer"),xi=Symbol.for("react.context"),F0=Symbol.for("react.forward_ref"),Ig=Symbol.for("react.suspense"),Rg=Symbol.for("react.suspense_list"),z0=Symbol.for("react.memo"),Ts=Symbol.for("react.lazy"),Dg=Symbol.for("react.activity"),tA=Symbol.for("react.legacy_hidden"),aA=Symbol.for("react.memo_cache_sentinel"),Pg=Symbol.for("react.view_transition"),nA=Symbol.for("react.recoverable"),d_=Symbol.iterator;function gu(t){return t===null||typeof t!="object"?null:(t=d_&&t[d_]||t["@@iterator"],typeof t=="function"?t:null)}var iA=Symbol.for("react.client.reference");function Ug(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===iA?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Bo:return"Fragment";case Eg:return"Profiler";case $b:return"StrictMode";case Ig:return"Suspense";case Rg:return"SuspenseList";case Dg:return"Activity";case Pg:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case Su:return"Portal";case xi:return t.displayName||"Context";case e1:return(t._context.displayName||"Context")+".Consumer";case F0:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case z0:return e=t.displayName||null,e!==null?e:Ug(t.type)||"Memo";case Ts:e=t._payload,t=t._init;try{return Ug(t(e))}catch{}}return null}var Mu=Array.isArray,Qe=Wb.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ct=JL.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Or={pending:!1,data:null,method:null,action:null},Ng=[],Fo=-1;function wi(t){return{current:t}}function Ra(t){0>Fo||(t.current=Ng[Fo],Ng[Fo]=null,Fo--)}function Gt(t,e){Fo++,Ng[Fo]=t.current,t.current=e}var bi=wi(null),ku=wi(null),Ns=wi(null),Sf=wi(null);function Mf(t,e){switch(Gt(Ns,e),Gt(ku,t),Gt(bi,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?Cb(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=Cb(e),t=SM(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Ra(bi),Gt(bi,t)}function il(){Ra(bi),Ra(ku),Ra(Ns)}function Og(t){var e=t.memoizedState;e!==null&&(pl._currentValue=e.memoizedState,Gt(Sf,t)),e=bi.current;var a=SM(e,t.type);e!==a&&(Gt(ku,t),Gt(bi,a))}function wf(t){ku.current===t&&(Ra(bi),Ra(ku)),Sf.current===t&&(Ra(Sf),pl._currentValue=Or)}var Jm,f_;function ws(t){if(Jm===void 0)try{throw Error()}catch(a){var e=a.stack.trim().match(/\n( *(at )?)/);Jm=e&&e[1]||"",f_=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Jm+t+f_}var Qm=!1;function jm(t,e){if(!t||Qm)return"";Qm=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var n={DetermineComponentFrameRoot:function(){try{if(e){var h=function(){throw Error()};if(Object.defineProperty(h.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(h,[])}catch(x){var f=x}Reflect.construct(t,[],h)}else{try{h.call()}catch(x){f=x}h=!1;try{var p=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),h=!0,new t}finally{h&&(p!==void 0?Object.defineProperty(t.prototype,"props",p):delete t.prototype.props)}}}else{try{throw Error()}catch(x){f=x}(h=t())&&typeof h.catch=="function"&&h.catch(function(){})}}catch(x){if(x&&f&&typeof x.stack=="string")return[x.stack,f.stack]}return[null,null]}};n.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(n.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(n.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var s=n.DetermineComponentFrameRoot(),r=s[0],o=s[1];if(r&&o){var l=r.split(`
`),u=o.split(`
`);for(i=n=0;n<l.length&&!l[n].includes("DetermineComponentFrameRoot");)n++;for(;i<u.length&&!u[i].includes("DetermineComponentFrameRoot");)i++;if(n===l.length||i===u.length)for(n=l.length-1,i=u.length-1;1<=n&&0<=i&&l[n]!==u[i];)i--;for(;1<=n&&0<=i;n--,i--)if(l[n]!==u[i]){if(n!==1||i!==1)do if(n--,i--,0>i||l[n]!==u[i]){var d=`
`+l[n].replace(" at new "," at ");return t.displayName&&d.includes("<anonymous>")&&(d=d.replace("<anonymous>",t.displayName)),d}while(1<=n&&0<=i);break}}}finally{Qm=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?ws(a):""}function sA(t,e){switch(t.tag){case 26:case 27:case 5:return ws(t.type);case 16:return ws("Lazy");case 13:return t.child!==e&&e!==null?ws("Suspense Fallback"):ws("Suspense");case 19:return ws("SuspenseList");case 0:case 15:return jm(t.type,!1);case 11:return jm(t.type.render,!1);case 1:return jm(t.type,!0);case 31:return ws("Activity");case 30:return ws("ViewTransition");default:return""}}function h_(t){try{var e="",a=null;do e+=sA(t,a),a=t,t=t.return;while(t);return e}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}var Bg=Object.prototype.hasOwnProperty,k0=ga.unstable_scheduleCallback,$m=ga.unstable_cancelCallback,rA=ga.unstable_shouldYield,oA=ga.unstable_requestPaint,yn=ga.unstable_now,lA=ga.unstable_getCurrentPriorityLevel,t1=ga.unstable_ImmediatePriority,a1=ga.unstable_UserBlockingPriority,Cf=ga.unstable_NormalPriority,uA=ga.unstable_LowPriority,n1=ga.unstable_IdlePriority,cA=ga.log,dA=ga.unstable_setDisableYieldValue,nc=null,_n=null;function Es(t){if(typeof cA=="function"&&dA(t),_n&&typeof _n.setStrictMode=="function")try{_n.setStrictMode(nc,t)}catch{}}var bn=Math.clz32?Math.clz32:pA,fA=Math.log,hA=Math.LN2;function pA(t){return t>>>=0,t===0?32:31-(fA(t)/hA|0)|0}var Od=256,Bd=262144,Fd=4194304;function Rr(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Qf(t,e,a){var n=t.pendingLanes;if(n===0)return 0;var i=0,s=t.suspendedLanes,r=t.pingedLanes;t=t.warmLanes;var o=n&134217727;return o!==0?(n=o&~s,n!==0?i=Rr(n):(r&=o,r!==0?i=Rr(r):a||(a=o&~t,a!==0&&(i=Rr(a))))):(o=n&~s,o!==0?i=Rr(o):r!==0?i=Rr(r):a||(a=n&~t,a!==0&&(i=Rr(a)))),i===0?0:e!==0&&e!==i&&(e&s)===0&&(s=i&-i,a=e&-e,s>=a||s===32&&(a&4194048)!==0)?e:i}function ic(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function i1(t,e){(e&8)!==0&&(e|=e&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=e;0<a;){var n=31-bn(a),i=1<<n;e|=t[n],a&=~i}return e}function mA(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function s1(){var t=Fd;return Fd<<=1,(Fd&62914560)===0&&(Fd=4194304),t}function eg(t){for(var e=[],a=0;31>a;a++)e.push(t);return e}function sc(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function gA(t,e,a,n,i,s){var r=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var o=t.entanglements,l=t.expirationTimes,u=t.hiddenUpdates;for(a=r&~a;0<a;){var d=31-bn(a),h=1<<d;o[d]=0,l[d]=-1;var f=u[d];if(f!==null)for(u[d]=null,d=0;d<f.length;d++){var p=f[d];p!==null&&(p.lane&=-536870913)}a&=~h}n!==0&&r1(t,n,0),s!==0&&i===0&&t.tag!==0&&(t.suspendedLanes|=s&~(r&~e))}function r1(t,e,a){t.pendingLanes|=e,t.suspendedLanes&=~e;var n=31-bn(e);t.entangledLanes|=e,t.entanglements[n]=t.entanglements[n]|1073741824|a&261930}function o1(t,e){var a=t.entangledLanes|=e;for(t=t.entanglements;a;){var n=31-bn(a),i=1<<n;i&e|t[n]&e&&(t[n]|=e),a&=~i}}function l1(t,e){var a=e&-e;return a=(a&42)!==0?1:H0(a),(a&(t.suspendedLanes|e))!==0?0:a}function H0(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function V0(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function u1(){var t=Ct.p;return t!==0?t:(t=window.event,t===void 0?32:qM(t.type))}function p_(t,e){var a=Ct.p;try{return Ct.p=t,e()}finally{Ct.p=a}}var ts=Math.random().toString(36).slice(2),Ea="__reactFiber$"+ts,on="__reactProps$"+ts,xl="__reactContainer$"+ts,m_="__reactEvents$"+ts,xA="__reactListeners$"+ts,vA="__reactHandles$"+ts,g_="__reactResources$"+ts,rc="__reactMarker$"+ts,Tf="__reactLoad$"+ts;function jf(t){delete t[Ea],delete t[on],delete t[xA],delete t[vA]}function Ur(t){var e;if(e=t[Ea])return e;for(var a=t.parentNode;a;){if(e=a[xl]||a[Ea]){if(a=e.alternate,e.child!==null||a!==null&&a.child!==null)for(t=Pb(t);t!==null;){if(a=t[Ea])return a;t=Pb(t)}return e}t=a,a=t.parentNode}return null}function vl(t){if(t=t[Ea]||t[xl]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function wu(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(Me(33))}function Zo(t){var e=t[g_];return e||(e=t[g_]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Ma(t){t[rc]=!0}function c1(t){t[Tf]=void 0}var d1=new Set,f1={};function Jr(t,e){sl(t,e),sl(t+"Capture",e)}function sl(t,e){for(f1[t]=e,t=0;t<e.length;t++)d1.add(e[t])}var yA=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),x_={},v_={};function _A(t){return Bg.call(v_,t)?!0:Bg.call(x_,t)?!1:yA.test(t)?v_[t]=!0:(x_[t]=!0,!1)}var bt=!1;function y_(){var t=bt;return bt=!1,t}function af(t,e,a){if(_A(e))if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var n=e.toLowerCase().slice(0,5);if(n!=="data-"&&n!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,a)}}function zd(t,e,a){if(a===null)t.removeAttribute(e);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,a)}}function Gi(t,e,a,n){if(n===null)t.removeAttribute(a);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(e,a,n)}}function mn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function h1(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function bA(t,e,a){var n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return i.call(this)},set:function(r){a=""+r,s.call(this,r)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(r){a=""+r},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Fg(t){if(!t._valueTracker){var e=h1(t)?"checked":"value";t._valueTracker=bA(t,e,""+t[e])}}function p1(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var a=e.getValue(),n="";return t&&(n=h1(t)?t.checked?"true":"false":t.value),t=n,t!==a?(e.setValue(t),!0):!1}var SA=/[\n"\\]/g;function Nn(t){return t.replace(SA,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function zg(t,e,a,n,i,s,r,o){t.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?t.type=r:t.removeAttribute("type"),e!=null?r==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+mn(e)):t.value!==""+mn(e)&&(t.value=""+mn(e)):r!=="submit"&&r!=="reset"||t.removeAttribute("value"),e!=null?r==="number"&&t.value==e?tg(t,mn(t.value)):tg(t,mn(e)):a!=null?tg(t,mn(a)):n!=null&&t.removeAttribute("value"),i==null&&s!=null&&(t.defaultChecked=!!s),i!=null&&(t.checked=i&&typeof i!="function"&&typeof i!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?t.name=""+mn(o):t.removeAttribute("name")}function m1(t,e,a,n,i,s,r,o){if(s!=null&&typeof s!="function"&&typeof s!="symbol"&&typeof s!="boolean"&&(t.type=s),e!=null||a!=null){if(!(s!=="submit"&&s!=="reset"||e!=null)){Fg(t);return}a=a!=null?""+mn(a):"",e=e!=null?""+mn(e):a,o||e===t.value||(t.value=e),t.defaultValue=e}n=n??i,n=typeof n!="function"&&typeof n!="symbol"&&!!n,t.checked=o?t.checked:!!n,t.defaultChecked=!!n,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(t.name=r),Fg(t)}function tg(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function Ko(t,e,a,n){if(t=t.options,e){e={};for(var i=0;i<a.length;i++)e["$"+a[i]]=!0;for(a=0;a<t.length;a++)i=e.hasOwnProperty("$"+t[a].value),t[a].selected!==i&&(t[a].selected=i),i&&n&&(t[a].defaultSelected=!0)}else{for(a=""+mn(a),e=null,i=0;i<t.length;i++){if(t[i].value===a){t[i].selected=!0,n&&(t[i].defaultSelected=!0);return}e!==null||t[i].disabled||(e=t[i])}e!==null&&(e.selected=!0)}}function g1(t,e,a){if(e!=null&&(e=""+mn(e),e!==t.value&&(t.value=e),a==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=a!=null?""+mn(a):""}function x1(t,e,a,n){if(e==null){if(n!=null){if(a!=null)throw Error(Me(92));if(Mu(n)){if(1<n.length)throw Error(Me(93));n=n[0]}a=n}a==null&&(a=""),e=a}a=mn(e),t.defaultValue=a,n=t.textContent,n===a&&n!==""&&n!==null&&(t.value=n),Fg(t)}function rl(t,e){if(e){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=e;return}}t.textContent=e}var MA=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function __(t,e,a){var n=e.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?n?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":n?t.setProperty(e,a):typeof a!="number"||a===0||MA.has(e)?e==="float"?t.cssFloat=a:t[e]=(""+a).trim():t[e]=a+"px"}function v1(t,e,a){if(e!=null&&typeof e!="object")throw Error(Me(62));if(t=t.style,a!=null){for(var n in a)!a.hasOwnProperty(n)||e!=null&&e.hasOwnProperty(n)||(n.indexOf("--")===0?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="",bt=!0);for(var i in e)n=e[i],e.hasOwnProperty(i)&&a[i]!==n&&(__(t,i,n),bt=!0)}else for(var s in e)e.hasOwnProperty(s)&&__(t,s,e[s])}function G0(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var wA=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),CA=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function nf(t){return CA.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function vi(){}var kg=null;function q0(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var zo=null,Jo=null;function b_(t){var e=vl(t);if(e&&(t=e.stateNode)){var a=t[on]||null;e:switch(t=e.stateNode,e.type){case"input":if(zg(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),e=a.name,a.type==="radio"&&e!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Nn(""+e)+'"][type="radio"]'),e=0;e<a.length;e++){var n=a[e];if(n!==t&&n.form===t.form){var i=n[on]||null;if(!i)throw Error(Me(90));zg(n,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(e=0;e<a.length;e++)n=a[e],n.form===t.form&&p1(n)}break e;case"textarea":g1(t,a.value,a.defaultValue);break e;case"select":e=a.value,e!=null&&Ko(t,!!a.multiple,e,!1)}}}var ag=!1;function y1(t,e,a){if(ag)return t(e,a);ag=!0;try{var n=t(e);return n}finally{if(ag=!1,(zo!==null||Jo!==null)&&(fh(),zo&&(e=zo,t=Jo,Jo=zo=null,b_(e),t)))for(e=0;e<t.length;e++)b_(t[e])}}function Hu(t,e){var a=t.stateNode;if(a===null)return null;var n=a[on]||null;if(n===null)return null;a=n[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(t=t.type,n=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!n;break e;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(Me(231,e,typeof a));return a}var Ki=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Hg=!1;if(Ki)try{Io={},Object.defineProperty(Io,"passive",{get:function(){Hg=!0}}),window.addEventListener("test",Io,Io),window.removeEventListener("test",Io,Io)}catch{Hg=!1}var Io,Is=null,X0=null,sf=null;function _1(){if(sf)return sf;var t,e=X0,a=e.length,n,i="value"in Is?Is.value:Is.textContent,s=i.length;for(t=0;t<a&&e[t]===i[t];t++);var r=a-t;for(n=1;n<=r&&e[a-n]===i[s-n];n++);return sf=i.slice(t,1<n?1-n:void 0)}function rf(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function kd(){return!0}function S_(){return!1}function Qa(t){function e(a,n,i,s,r){this._reactName=a,this._targetInst=i,this.type=n,this.nativeEvent=s,this.target=r,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(a=t[o],this[o]=a?a(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?kd:S_,this.isPropagationStopped=S_,this}return Ft(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=kd)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=kd)},persist:function(){},isPersistent:kd}),e}var Js={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},$f=Qa(Js),oc=Ft({},Js,{view:0,detail:0}),TA=Qa(oc),ng,ig,xu,eh=Ft({},oc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:W0,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==xu&&(xu&&t.type==="mousemove"?(ng=t.screenX-xu.screenX,ig=t.screenY-xu.screenY):ig=ng=0,xu=t),ng)},movementY:function(t){return"movementY"in t?t.movementY:ig}}),M_=Qa(eh),LA=Ft({},eh,{dataTransfer:0}),AA=Qa(LA),EA=Ft({},oc,{relatedTarget:0}),sg=Qa(EA),IA=Ft({},Js,{animationName:0,elapsedTime:0,pseudoElement:0}),RA=Qa(IA),DA=Ft({},Js,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),PA=Qa(DA),UA=Ft({},Js,{data:0}),w_=Qa(UA),NA={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},OA={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},BA={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function FA(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=BA[t])?!!e[t]:!1}function W0(){return FA}var zA=Ft({},oc,{key:function(t){if(t.key){var e=NA[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=rf(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?OA[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:W0,charCode:function(t){return t.type==="keypress"?rf(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?rf(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),kA=Qa(zA),HA=Ft({},eh,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),C_=Qa(HA),VA=Ft({},Js,{submitter:0}),GA=Qa(VA),qA=Ft({},oc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:W0}),XA=Qa(qA),WA=Ft({},Js,{propertyName:0,elapsedTime:0,pseudoElement:0}),YA=Qa(WA),ZA=Ft({},eh,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),KA=Qa(ZA),JA=Ft({},Js,{newState:0,oldState:0,source:0}),QA=Qa(JA),jA=[9,13,27,32],Y0=Ki&&"CompositionEvent"in window,Lu=null;Ki&&"documentMode"in document&&(Lu=document.documentMode);var $A=Ki&&"TextEvent"in window&&!Lu,b1=Ki&&(!Y0||Lu&&8<Lu&&11>=Lu),T_=" ",L_=!1;function S1(t,e){switch(t){case"keyup":return jA.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function M1(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ko=!1;function eE(t,e){switch(t){case"compositionend":return M1(e);case"keypress":return e.which!==32?null:(L_=!0,T_);case"textInput":return t=e.data,t===T_&&L_?null:t;default:return null}}function tE(t,e){if(ko)return t==="compositionend"||!Y0&&S1(t,e)?(t=_1(),sf=X0=Is=null,ko=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return b1&&e.locale!=="ko"?null:e.data;default:return null}}var aE={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function A_(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!aE[t.type]:e==="textarea"}function w1(t,e,a,n){zo?Jo?Jo.push(n):Jo=[n]:zo=n,e=Zf(e,"onChange"),0<e.length&&(a=new $f("onChange","change",null,a,n),t.push({event:a,listeners:e}))}var Au=null,Vu=null;function nE(t){yM(t,0)}function th(t){var e=wu(t);if(p1(e))return t}function E_(t,e){if(t==="change")return e}var C1=!1;Ki&&(Ki?(Vd="oninput"in document,Vd||(rg=document.createElement("div"),rg.setAttribute("oninput","return;"),Vd=typeof rg.oninput=="function"),Hd=Vd):Hd=!1,C1=Hd&&(!document.documentMode||9<document.documentMode));var Hd,Vd,rg;function I_(){Au&&(Au.detachEvent("onpropertychange",T1),Vu=Au=null)}function T1(t){if(t.propertyName==="value"&&th(Vu)){var e=[];w1(e,Vu,t,q0(t)),y1(nE,e)}}function iE(t,e,a){t==="focusin"?(I_(),Au=e,Vu=a,Au.attachEvent("onpropertychange",T1)):t==="focusout"&&I_()}function sE(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return th(Vu)}function rE(t,e){if(t==="click")return th(e)}function oE(t,e){if(t==="input"||t==="change")return th(e)}function lE(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Mn=typeof Object.is=="function"?Object.is:lE;function Gu(t,e){if(Mn(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var a=Object.keys(t),n=Object.keys(e);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var i=a[n];if(!Bg.call(e,i)||!Mn(t[i],e[i]))return!1}return!0}function Vg(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function R_(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function D_(t,e){var a=R_(t);t=0;for(var n;a;){if(a.nodeType===3){if(n=t+a.textContent.length,t<=e&&n>=e)return{node:a,offset:e-t};t=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=R_(a)}}function L1(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?L1(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function A1(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Vg(t.document);e instanceof t.HTMLIFrameElement;){try{var a=typeof e.contentWindow.location.href=="string"}catch{a=!1}if(a)t=e.contentWindow;else break;e=Vg(t.document)}return e}function Z0(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var uE=Ki&&"documentMode"in document&&11>=document.documentMode,Ho=null,Gg=null,Eu=null,qg=!1;function P_(t,e,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;qg||Ho==null||Ho!==Vg(n)||(n=Ho,"selectionStart"in n&&Z0(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),Eu&&Gu(Eu,n)||(Eu=n,n=Zf(Gg,"onSelect"),0<n.length&&(e=new $f("onSelect","select",null,e,a),t.push({event:e,listeners:n}),e.target=Ho)))}function Er(t,e){var a={};return a[t.toLowerCase()]=e.toLowerCase(),a["Webkit"+t]="webkit"+e,a["Moz"+t]="moz"+e,a}var Vo={animationend:Er("Animation","AnimationEnd"),animationiteration:Er("Animation","AnimationIteration"),animationstart:Er("Animation","AnimationStart"),transitionrun:Er("Transition","TransitionRun"),transitionstart:Er("Transition","TransitionStart"),transitioncancel:Er("Transition","TransitionCancel"),transitionend:Er("Transition","TransitionEnd")},og={},E1={};Ki&&(E1=document.createElement("div").style,"AnimationEvent"in window||(delete Vo.animationend.animation,delete Vo.animationiteration.animation,delete Vo.animationstart.animation),"TransitionEvent"in window||delete Vo.transitionend.transition);function Qr(t){if(og[t])return og[t];if(!Vo[t])return t;var e=Vo[t],a;for(a in e)if(e.hasOwnProperty(a)&&a in E1)return og[t]=e[a];return t}var I1=Qr("animationend"),R1=Qr("animationiteration"),D1=Qr("animationstart"),cE=Qr("transitionrun"),dE=Qr("transitionstart"),fE=Qr("transitioncancel"),P1=Qr("transitionend"),U1=new Map,Xg="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Xg.push("scrollEnd");function Kn(t,e){U1.set(t,e),Jr(e,[t])}var hE=0;function Ji(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=Zn.identifierPrefix;var a=hE++;return t="_"+t+"t_"+a.toString(32)+"_",e.autoName=t}function U_(t){if(t==null||typeof t=="string")return t;var e=null,a=nl;if(a!==null)for(var n=0;n<a.length;n++){var i=t[a[n]];if(i!=null){if(i==="none")return"none";e=e==null?i:e+(" "+i)}}return e??t.default}function as(t,e){return t=U_(t),e=U_(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var Lf=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Dn=[],Go=0,K0=0;function ah(){for(var t=Go,e=K0=Go=0;e<t;){var a=Dn[e];Dn[e++]=null;var n=Dn[e];Dn[e++]=null;var i=Dn[e];Dn[e++]=null;var s=Dn[e];if(Dn[e++]=null,n!==null&&i!==null){var r=n.pending;r===null?i.next=i:(i.next=r.next,r.next=i),n.pending=i}s!==0&&N1(a,i,s)}}function nh(t,e,a,n){Dn[Go++]=t,Dn[Go++]=e,Dn[Go++]=a,Dn[Go++]=n,K0|=n,t.lanes|=n,t=t.alternate,t!==null&&(t.lanes|=n)}function J0(t,e,a,n){return nh(t,e,a,n),Af(t)}function jr(t,e){return nh(t,null,null,e),Af(t)}function N1(t,e,a){t.lanes|=a;var n=t.alternate;n!==null&&(n.lanes|=a);for(var i=!1,s=t.return;s!==null;)s.childLanes|=a,n=s.alternate,n!==null&&(n.childLanes|=a),s.tag===22&&(t=s.stateNode,t===null||t._visibility&1||(i=!0)),t=s,s=s.return;return t.tag===3?(s=t.stateNode,i&&e!==null&&(i=31-bn(a),t=s.hiddenUpdates,n=t[i],n===null?t[i]=[e]:n.push(e),e.lane=a|536870912),s):null}function Af(t){if(50<zu)throw zu=0,gf=null,Error(Me(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var qo={};function pE(t,e,a,n){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function nn(t,e,a,n){return new pE(t,e,a,n)}function Q0(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Yi(t,e){var a=t.alternate;return a===null?(a=nn(t.tag,e,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=e,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,e=t.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function O1(t,e){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,e=a.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function of(t,e,a,n,i,s){var r=0;if(n=t,typeof n=="function")Q0(n)&&(r=1);else if(typeof n=="string")r=k2(t,a,bi.current)?26:t==="html"||t==="head"||t==="body"?27:5;else e:switch(n){case Dg:return t=nn(31,a,e,i),t.elementType=Dg,t.lanes=s,t;case Bo:return Br(a.children,i,s,e);case $b:r=8,i|=24;break;case Eg:return t=nn(12,a,e,i|2),t.elementType=Eg,t.lanes=s,t;case Ig:return t=nn(13,a,e,i),t.elementType=Ig,t.lanes=s,t;case Rg:return t=nn(19,a,e,i),t.elementType=Rg,t.lanes=s,t;case tA:case Pg:return t=i|32,t=nn(30,a,e,t),t.elementType=Pg,t.lanes=s,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case xi:r=10;break e;case e1:r=9;break e;case F0:r=11;break e;case z0:r=14;break e;case Ts:r=16,n=null;break e}r=29,a=Error(Me(130,t===null?"null":typeof t,"")),n=null}return e=nn(r,a,e,i),e.elementType=t,e.type=n,e.lanes=s,e}function Br(t,e,a,n){return t=nn(7,t,n,e),t.lanes=a,t}function lg(t,e,a){return t=nn(6,t,null,e),t.lanes=a,t}function B1(t){var e=nn(18,null,null,0);return e.stateNode=t,e}function ug(t,e,a){return e=nn(4,t.children!==null?t.children:[],t.key,e),e.lanes=a,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var N_=new WeakMap;function On(t,e){if(typeof t=="object"&&t!==null){var a=N_.get(t);return a!==void 0?a:(e={value:t,source:e,stack:h_(e)},N_.set(t,e),e)}return{value:t,source:e,stack:h_(e)}}var Xo=[],Wo=0,Ef=null,qu=0,Pn=[],Un=0,Xs=null,yi=1,_i="";function Xi(t,e){Xo[Wo++]=qu,Xo[Wo++]=Ef,Ef=t,qu=e}function F1(t,e,a){Pn[Un++]=yi,Pn[Un++]=_i,Pn[Un++]=Xs,Xs=t;var n=yi;t=_i;var i=32-bn(n)-1;n&=~(1<<i),a+=1;var s=32-bn(e)+i;if(30<s){var r=i-i%5;s=(n&(1<<r)-1).toString(32),n>>=r,i-=r,yi=1<<32-bn(e)+i|a<<i|n,_i=s+t}else yi=1<<s|a<<i|n,_i=t}function ih(t){t.return!==null&&(Xi(t,1),F1(t,1,0))}function j0(t){for(;t===Ef;)Ef=Xo[--Wo],Xo[Wo]=null,qu=Xo[--Wo],Xo[Wo]=null;for(;t===Xs;)Xs=Pn[--Un],Pn[Un]=null,_i=Pn[--Un],Pn[Un]=null,yi=Pn[--Un],Pn[Un]=null}function z1(t,e){Pn[Un++]=yi,Pn[Un++]=_i,Pn[Un++]=Xs,yi=e.id,_i=e.overflow,Xs=t}var wa=null,Vt=null,lt=!1,Os=null,Bn=!1,Wg=Error(Me(519));function Ws(t){var e=Error(Me(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Xu(On(e,t)),Wg}function O_(t){var e=t.stateNode,a=t.type,n=t.memoizedProps;switch(e[Ea]=t,e[on]=n,a){case"dialog":ft("cancel",e),ft("close",e);break;case"iframe":case"object":case"embed":ft("load",e);break;case"video":case"audio":for(a=0;a<Ku.length;a++)ft(Ku[a],e);break;case"source":ft("error",e);break;case"img":case"image":case"link":ft("error",e),ft("load",e);break;case"details":ft("toggle",e);break;case"input":ft("invalid",e),m1(e,n.value,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name,!0);break;case"select":ft("invalid",e);break;case"textarea":ft("invalid",e),x1(e,n.value,n.defaultValue,n.children)}a=n.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||e.textContent===""+a||n.suppressHydrationWarning===!0||bM(e.textContent,a)?(n.popover!=null&&(ft("beforetoggle",e),ft("toggle",e)),n.onScroll!=null&&ft("scroll",e),n.onScrollEnd!=null&&ft("scrollend",e),n.onClick!=null&&(e.onclick=vi),e=!0):e=!1,e||Ws(t,!0)}function If(t){for(wa=t.return;wa;)switch(wa.tag){case 5:case 31:case 13:Bn=!1;return;case 27:case 3:Bn=!0;return;default:wa=wa.return}}function Ro(t){if(t!==wa)return!1;if(!lt)return If(t),lt=!0,!1;var e=t.tag,a;if((a=e!==3&&e!==27)&&((a=e===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||I0(t.type,t.memoizedProps)),a=!a),a&&Vt&&Ws(t),If(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Me(317));Vt=Db(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Me(317));Vt=Db(t)}else e===27?(e=Vt,Qs(t.type)?(t=U0,U0=null,Vt=t):Vt=e):Vt=wa?Fn(t.stateNode.nextSibling):null;return!0}function Hr(){Vt=wa=null,lt=!1}function cg(){var t=Os;return t!==null&&(tn===null?tn=t:tn.push.apply(tn,t),Os=null),t}function Xu(t){Os===null?Os=[t]:Os.push(t)}var Yg=wi(null),$r=null,Wi=null;function Rs(t,e,a){Gt(Yg,e._currentValue),e._currentValue=a}function Zi(t){t._currentValue=Yg.current,Ra(Yg)}function lf(t,e,a){for(;t!==null;){var n=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,n!==null&&(n.childLanes|=e)):n!==null&&(n.childLanes&e)!==e&&(n.childLanes|=e),t===a)break;t=t.return}}function Zg(t,e,a,n){var i=t.child;for(i!==null&&(i.return=t);i!==null;){var s=i.dependencies;if(s!==null){var r=i.child;s=s.firstContext;e:for(;s!==null;){var o=s;s=i;for(var l=0;l<e.length;l++)if(o.context===e[l]){s.lanes|=a,o=s.alternate,o!==null&&(o.lanes|=a),lf(s.return,a,t),n||(r=null);break e}s=o.next}}else if(i.tag===18){if(r=i.return,r===null)throw Error(Me(341));r.lanes|=a,s=r.alternate,s!==null&&(s.lanes|=a),lf(r,a,t),r=null}else i.tag===13&&i.memoizedState!==null&&i.memoizedState.dehydrated===null?(i.lanes|=a,r=i.alternate,r!==null&&(r.lanes|=a),lf(i.return,a,t),r=i.child,r=r!==null?r.sibling:null):r=i.child;if(r!==null)r.return=i;else for(r=i;r!==null;){if(r===t){r=null;break}if(i=r.sibling,i!==null){i.return=r.return,r=i;break}r=r.return}i=r}}function Vr(t,e,a,n){t=null;for(var i=e,s=!1;i!==null;){if(!s){if((i.flags&524288)!==0)s=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var r=i.alternate;if(r===null)throw Error(Me(387));if(r=r.memoizedProps,r!==null){var o=i.type;Mn(i.pendingProps.value,r.value)||(t!==null?t.push(o):t=[o])}}else if(i===Sf.current){if(r=i.alternate,r===null)throw Error(Me(387));r.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(t!==null?t.push(pl):t=[pl])}i=i.return}return t!==null&&Zg(e,t,a,n),e.flags|=262144,t!==null}function Rf(t){for(t=t.firstContext;t!==null;){if(!Mn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Gr(t){$r=t,Wi=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Ia(t){return k1($r,t)}function Gd(t,e){return $r===null&&Gr(t),k1(t,e)}function k1(t,e){var a=e._currentValue;if(e={context:e,memoizedValue:a,next:null},Wi===null){if(t===null)throw Error(Me(308));Wi=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else Wi=Wi.next=e;return a}var mE=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(a,n){t.push(n)}};this.abort=function(){e.aborted=!0,t.forEach(function(a){return a()})}},gE=ga.unstable_scheduleCallback,xE=ga.unstable_NormalPriority,da={$$typeof:xi,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function $0(){return{controller:new mE,data:new Map,refCount:0}}function lc(t){t.refCount--,t.refCount===0&&gE(xE,function(){t.controller.abort()})}function B_(t,e){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<e.length;t++){var n=e[t];a.indexOf(n)===-1&&a.push(n)}}}var Cu=null;function vE(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var Iu=null,Kg=0,qr=0,Qo=null;function yE(t,e){if(Iu===null){var a=Iu=[];Kg=0,qr=Lx(),Qo={status:"pending",value:void 0,then:function(n){a.push(n)}}}return Kg++,e.then(F_,F_),e}function F_(){if(--Kg===0&&(Cu=null,Iu!==null)){Qo!==null&&(Qo.status="fulfilled");var t=Iu;Iu=null,qr=0,Qo=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function _E(t,e){var a=[],n={status:"pending",value:null,reason:null,then:function(i){a.push(i)}};return t.then(function(){n.status="fulfilled",n.value=e;for(var i=0;i<a.length;i++)(0,a[i])(e)},function(i){for(n.status="rejected",n.reason=i,i=0;i<a.length;i++)(0,a[i])(void 0)}),n}var z_=Qe.S;Qe.S=function(t,e){if(iM=yn(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&yE(t,e),Cu!==null)for(var a=dl;a!==null;)B_(a,Cu),a=a.next;if(a=t.types,a!==null){for(var n=dl;n!==null;)B_(n,a),n=n.next;if(qr!==0){n=Cu,n===null&&(n=Cu=[]);for(var i=0;i<a.length;i++){var s=a[i];n.indexOf(s)===-1&&n.push(s)}}}z_!==null&&z_(t,e)};var Fr=wi(null);function ex(){var t=Fr.current;return t!==null?t:Bt.pooledCache}function uf(t,e){e===null?Gt(Fr,Fr.current):Gt(Fr,e.pool)}function H1(){var t=ex();return t===null?null:{parent:da._currentValue,pool:t}}var yl=Error(Me(460)),tx=Error(Me(474)),sh=Error(Me(542)),Df={then:function(){}};function k_(t){return t=t.status,t==="fulfilled"||t==="rejected"}function V1(t,e,a){switch(a=t[a],a===void 0?t.push(e):a!==e&&(e.then(vi,vi),e=a),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,V_(t),t===void 0&&!("reason"in e)?Error(Me(600)):t;default:if(typeof e.status=="string")e.then(vi,vi);else{if(t=Bt,t!==null&&100<t.shellSuspendCounter)throw Error(Me(482));t=e,t.status="pending",t.then(function(n){if(e.status==="pending"){var i=e;i.status="fulfilled",i.value=n}},function(n){if(e.status==="pending"){var i=e;i.status="rejected",i.reason=n}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,V_(t),t}throw zr=e,yl}}function Dr(t){try{var e=t._init;return e(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(zr=a,yl):a}}var zr=null;function H_(){if(zr===null)throw Error(Me(459));var t=zr;return zr=null,t}function V_(t){if(t===yl||t===sh)throw Error(Me(483))}var jo=null,Wu=0;function qd(t){var e=Wu;return Wu+=1,jo===null&&(jo=[]),V1(jo,t,e)}function Ms(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function Xd(t,e){throw e.$$typeof===eA?Error(Me(525)):(t=Object.prototype.toString.call(e),Error(Me(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function G1(t){function e(c,g){if(t){var v=c.deletions;v===null?(c.deletions=[g],c.flags|=16):v.push(g)}}function a(c,g){if(!t)return null;for(;g!==null;)e(c,g),g=g.sibling;return null}function n(c){for(var g=new Map;c!==null;)c.key===null?g.set(c.index,c):g.set(c.key,c),c=c.sibling;return g}function i(c,g){return c=Yi(c,g),c.index=0,c.sibling=null,c}function s(c,g,v){return c.index=v,t?(v=c.alternate,v!==null?(v=v.index,v<g?(c.flags|=2,g):v):(c.flags|=134217730,g)):(c.flags|=1048576,g)}function r(c){return t&&c.alternate===null&&(c.flags|=134217730),c}function o(c,g,v,y){return g===null||g.tag!==6?(g=lg(v,c.mode,y),g.return=c,g):(g=i(g,v),g.return=c,g)}function l(c,g,v,y){var C=v.type;return C===Bo?(c=d(c,g,v.props.children,y,v.key),Ms(c,v),c):g!==null&&(g.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===Ts&&Dr(C)===g.type)?(g=i(g,v.props),Ms(g,v),g.return=c,g):(g=of(v.type,v.key,v.props,null,c.mode,y),Ms(g,v),g.return=c,g)}function u(c,g,v,y){return g===null||g.tag!==4||g.stateNode.containerInfo!==v.containerInfo||g.stateNode.implementation!==v.implementation?(g=ug(v,c.mode,y),g.return=c,g):(g=i(g,v.children||[]),g.return=c,g)}function d(c,g,v,y,C){return g===null||g.tag!==7?(g=Br(v,c.mode,y,C),g.return=c,g):(g=i(g,v),g.return=c,g)}function h(c,g,v){if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return g=lg(""+g,c.mode,v),g.return=c,g;if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Nd:return v=of(g.type,g.key,g.props,null,c.mode,v),Ms(v,g),v.return=c,v;case Su:return g=ug(g,c.mode,v),g.return=c,g;case Ts:return g=Dr(g),h(c,g,v)}if(Mu(g)||gu(g))return g=Br(g,c.mode,v,null),g.return=c,g;if(typeof g.then=="function")return h(c,qd(g),v);if(g.$$typeof===xi)return h(c,Gd(c,g),v);Xd(c,g)}return null}function f(c,g,v,y){var C=g!==null?g.key:null;if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return C!==null?null:o(c,g,""+v,y);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case Nd:return v.key===C?l(c,g,v,y):null;case Su:return v.key===C?u(c,g,v,y):null;case Ts:return v=Dr(v),f(c,g,v,y)}if(Mu(v)||gu(v))return C!==null?null:d(c,g,v,y,null);if(typeof v.then=="function")return f(c,g,qd(v),y);if(v.$$typeof===xi)return f(c,g,Gd(c,v),y);Xd(c,v)}return null}function p(c,g,v,y,C){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return c=c.get(v)||null,o(g,c,""+y,C);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Nd:return c=c.get(y.key===null?v:y.key)||null,l(g,c,y,C);case Su:return c=c.get(y.key===null?v:y.key)||null,u(g,c,y,C);case Ts:return y=Dr(y),p(c,g,v,y,C)}if(Mu(y)||gu(y))return c=c.get(v)||null,d(g,c,y,C,null);if(typeof y.then=="function")return p(c,g,v,qd(y),C);if(y.$$typeof===xi)return p(c,g,v,Gd(g,y),C);Xd(g,y)}return null}function x(c,g,v,y){for(var C=null,L=null,A=g,P=g=0,w=null;A!==null&&P<v.length;P++){A.index>P?(w=A,A=null):w=A.sibling;var S=f(c,A,v[P],y);if(S===null){A===null&&(A=w);break}t&&A&&S.alternate===null&&e(c,A),g=s(S,g,P),L===null?C=S:L.sibling=S,L=S,A=w}if(P===v.length)return a(c,A),lt&&Xi(c,P),C;if(A===null){for(;P<v.length;P++)A=h(c,v[P],y),A!==null&&(g=s(A,g,P),L===null?C=A:L.sibling=A,L=A);return lt&&Xi(c,P),C}for(A=n(A);P<v.length;P++)w=p(A,c,P,v[P],y),w!==null&&(t&&(S=w.alternate,S!==null&&A.delete(S.key===null?P:S.key)),g=s(w,g,P),L===null?C=w:L.sibling=w,L=w);return t&&A.forEach(function(E){return e(c,E)}),lt&&Xi(c,P),C}function _(c,g,v,y){if(v==null)throw Error(Me(151));for(var C=null,L=null,A=g,P=g=0,w=null,S=v.next();A!==null&&!S.done;P++,S=v.next()){A.index>P?(w=A,A=null):w=A.sibling;var E=f(c,A,S.value,y);if(E===null){A===null&&(A=w);break}t&&A&&E.alternate===null&&e(c,A),g=s(E,g,P),L===null?C=E:L.sibling=E,L=E,A=w}if(S.done)return a(c,A),lt&&Xi(c,P),C;if(A===null){for(;!S.done;P++,S=v.next())S=h(c,S.value,y),S!==null&&(g=s(S,g,P),L===null?C=S:L.sibling=S,L=S);return lt&&Xi(c,P),C}for(A=n(A);!S.done;P++,S=v.next())S=p(A,c,P,S.value,y),S!==null&&(t&&(w=S.alternate,w!==null&&A.delete(w.key===null?P:w.key)),g=s(S,g,P),L===null?C=S:L.sibling=S,L=S);return t&&A.forEach(function(U){return e(c,U)}),lt&&Xi(c,P),C}function m(c,g,v,y){if(typeof v=="object"&&v!==null&&v.type===Bo&&v.key===null&&v.props.ref===void 0&&(v=v.props.children),typeof v=="object"&&v!==null){switch(v.$$typeof){case Nd:e:{for(var C=v.key;g!==null;){if(g.key===C){if(C=v.type,C===Bo){if(g.tag===7){a(c,g.sibling),y=i(g,v.props.children),Ms(y,v),y.return=c,c=y;break e}}else if(g.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===Ts&&Dr(C)===g.type){a(c,g.sibling),y=i(g,v.props),Ms(y,v),y.return=c,c=y;break e}a(c,g);break}else e(c,g);g=g.sibling}v.type===Bo?(y=Br(v.props.children,c.mode,y,v.key),Ms(y,v),y.return=c,c=y):(y=of(v.type,v.key,v.props,null,c.mode,y),Ms(y,v),y.return=c,c=y)}return r(c);case Su:e:{for(C=v.key;g!==null;){if(g.key===C)if(g.tag===4&&g.stateNode.containerInfo===v.containerInfo&&g.stateNode.implementation===v.implementation){a(c,g.sibling),y=i(g,v.children||[]),y.return=c,c=y;break e}else{a(c,g);break}else e(c,g);g=g.sibling}y=ug(v,c.mode,y),y.return=c,c=y}return r(c);case Ts:return v=Dr(v),m(c,g,v,y)}if(Mu(v))return x(c,g,v,y);if(gu(v)){if(C=gu(v),typeof C!="function")throw Error(Me(150));return v=C.call(v),_(c,g,v,y)}if(typeof v.then=="function")return m(c,g,qd(v),y);if(v.$$typeof===xi)return m(c,g,Gd(c,v),y);Xd(c,v)}return typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint"?(v=""+v,g!==null&&g.tag===6?(a(c,g.sibling),y=i(g,v),y.return=c,c=y):(a(c,g),y=lg(v,c.mode,y),y.return=c,c=y),r(c)):a(c,g)}return function(c,g,v,y){try{Wu=0;var C=m(c,g,v,y);return jo=null,C}catch(A){if(A===yl||A===sh)throw A;var L=nn(29,A,null,c.mode);return L.lanes=y,L.return=c,L}}}var Xr=G1(!0),q1=G1(!1),Ls=!1;function ax(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Jg(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Bs(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Fs(t,e,a){var n=t.updateQueue;if(n===null)return null;if(n=n.shared,(wt&2)!==0){var i=n.pending;return i===null?e.next=e:(e.next=i.next,i.next=e),n.pending=e,e=Af(t),N1(t,null,a),e}return nh(t,n,e,a),Af(t)}function Ru(t,e,a){if(e=e.updateQueue,e!==null&&(e=e.shared,(a&4194048)!==0)){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,o1(t,a)}}function dg(t,e){var a=t.updateQueue,n=t.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var i=null,s=null;if(a=a.firstBaseUpdate,a!==null){do{var r={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};s===null?i=s=r:s=s.next=r,a=a.next}while(a!==null);s===null?i=s=e:s=s.next=e}else i=s=e;a={baseState:n.baseState,firstBaseUpdate:i,lastBaseUpdate:s,shared:n.shared,callbacks:n.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=e:t.next=e,a.lastBaseUpdate=e}var Qg=!1;function Du(){if(Qg){var t=Qo;if(t!==null)throw t}}function Pu(t,e,a,n){Qg=!1;var i=t.updateQueue;Ls=!1;var s=i.firstBaseUpdate,r=i.lastBaseUpdate,o=i.shared.pending;if(o!==null){i.shared.pending=null;var l=o,u=l.next;l.next=null,r===null?s=u:r.next=u,r=l;var d=t.alternate;d!==null&&(d=d.updateQueue,o=d.lastBaseUpdate,o!==r&&(o===null?d.firstBaseUpdate=u:o.next=u,d.lastBaseUpdate=l))}if(s!==null){var h=i.baseState;r=0,d=u=l=null,o=s;do{var f=o.lane&-536870913,p=f!==o.lane;if(p?(pt&f)===f:(n&f)===f){f!==0&&f===qr&&(Qg=!0),d!==null&&(d=d.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});e:{var x=t,_=o;f=e;var m=a;switch(_.tag){case 1:if(x=_.payload,typeof x=="function"){h=x.call(m,h,f);break e}h=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=_.payload,f=typeof x=="function"?x.call(m,h,f):x,f==null)break e;h=Ft({},h,f);break e;case 2:Ls=!0}}f=o.callback,f!==null&&(t.flags|=64,p&&(t.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:o.tag,payload:o.payload,callback:o.callback,next:null},d===null?(u=d=p,l=h):d=d.next=p,r|=f;if(o=o.next,o===null){if(o=i.shared.pending,o===null)break;p=o,o=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(!0);d===null&&(l=h),i.baseState=l,i.firstBaseUpdate=u,i.lastBaseUpdate=d,s===null&&(i.shared.lanes=0),Ks|=r,t.lanes=r,t.memoizedState=h}}function X1(t,e){if(typeof t!="function")throw Error(Me(191,t));t.call(e)}function W1(t,e){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)X1(a[t],e)}var Ys=wi(null),Pf=wi(0);function G_(t,e){t=es,Gt(Pf,t),Gt(Ys,e),es=t|e.baseLanes}function jg(){Gt(Pf,es),Gt(Ys,Ys.current)}function nx(){es=Pf.current,Ra(Ys),Ra(Pf)}var Ua=wi(null),Va=null;function zs(t){var e=t.alternate;Gt(Da,Da.current&1),Gt(Ua,t),Va===null&&(e===null||Ys.current!==null||e.memoizedState!==null)&&(Va=t)}function $g(t){Gt(Da,Da.current),Gt(Ua,t),Va===null&&(Va=t)}function Y1(t){t.tag===22?(Gt(Da,Da.current),Gt(Ua,t),Va===null&&(Va=t)):ks()}function ks(){Gt(Da,Da.current),Gt(Ua,Ua.current)}function gn(t){Ra(Ua),Va===t&&(Va=null),Ra(Da)}var Da=wi(0);function Yu(t,e){Gt(Ua,Ua.current),Gt(Da,e)}function ix(t){Ra(Da),Ra(Ua),Va===t&&(Va=null)}function Uf(t){for(var e=t;e!==null;){if(e.tag===13){var a=e.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||P0(a)||Rx(a)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Qi=0,it=null,Ut=null,ca=null,Nf=!1,$o=!1,Wr=!1,Of=0,Zu=0,el=null,bE=0;function ta(){throw Error(Me(321))}function sx(t,e){if(e===null)return!1;for(var a=0;a<e.length&&a<t.length;a++)if(!Mn(t[a],e[a]))return!1;return!0}function rx(t,e,a,n,i,s){return Qi=s,it=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Qe.H=t===null||t.memoizedState===null?wS:CS,Wr=!1,s=a(n,i),Wr=!1,$o&&(s=K1(e,a,n,i)),Z1(t),s}function Z1(t){Qe.H=Bf;var e=Ut!==null&&Ut.next!==null;if(Qi=0,ca=Ut=it=null,Nf=!1,Zu=0,el=null,e)throw Error(Me(300));t===null||fa||(t=t.dependencies,t!==null&&Rf(t)&&(fa=!0))}function K1(t,e,a,n){it=t;var i=0;do{if($o&&(el=null),Zu=0,$o=!1,25<=i)throw Error(Me(301));if(i+=1,ca=Ut=null,t.updateQueue!=null){var s=t.updateQueue;s.lastEffect=null,s.events=null,s.stores=null,s.memoCache!=null&&(s.memoCache.index=0)}Qe.H=EE,s=e(a,n)}while($o);return s}function SE(){var t=Qe.H,e=t.useState()[0];return e=typeof e.then=="function"?uc(e):e,t=t.useState()[0],(Ut!==null?Ut.memoizedState:null)!==t&&(it.flags|=1024),e}function ox(){var t=Of!==0;return Of=0,t}function lx(t,e,a){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~a}function ux(t){if(Nf){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Nf=!1}Qi=0,ca=Ut=it=null,$o=!1,Zu=Of=0,el=null}function Ja(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ca===null?it.memoizedState=ca=t:ca=ca.next=t,ca}function oa(){if(Ut===null){var t=it.alternate;t=t!==null?t.memoizedState:null}else t=Ut.next;var e=ca===null?it.memoizedState:ca.next;if(e!==null)ca=e,Ut=t;else{if(t===null)throw it.alternate===null?Error(Me(467)):Error(Me(310));Ut=t,t={memoizedState:Ut.memoizedState,baseState:Ut.baseState,baseQueue:Ut.baseQueue,queue:Ut.queue,next:null},ca===null?it.memoizedState=ca=t:ca=ca.next=t}return ca}function rh(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function uc(t){var e=Zu;return Zu+=1,el===null&&(el=[]),t=V1(el,t,e),e=it,(ca===null?e.memoizedState:ca.next)===null&&(e=e.alternate,Qe.H=e===null||e.memoizedState===null?wS:CS),t}function oh(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return uc(t);if(t.$$typeof===nA)return;if(t.$$typeof===xi)return Ia(t)}throw Error(Me(438,String(t)))}function cx(t){var e=null,a=it.updateQueue;if(a!==null&&(e=a.memoCache),e==null){var n=it.alternate;n!==null&&(n=n.updateQueue,n!==null&&(n=n.memoCache,n!=null&&(e={data:n.data.map(function(i){return i.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),a===null&&(a=rh(),it.updateQueue=a),a.memoCache=e,a=e.data[e.index],a===void 0)for(a=e.data[e.index]=Array(t),n=0;n<t;n++)a[n]=aA;return e.index++,a}function ji(t,e){return typeof e=="function"?e(t):e}function cf(t){var e=oa();return dx(e,Ut,t)}function dx(t,e,a){var n=t.queue;if(n===null)throw Error(Me(311));n.lastRenderedReducer=a;var i=t.baseQueue,s=n.pending;if(s!==null){if(i!==null){var r=i.next;i.next=s.next,s.next=r}e.baseQueue=i=s,n.pending=null}if(s=t.baseState,i===null)t.memoizedState=s;else{e=i.next;var o=r=null,l=null,u=e,d=!1;do{var h=u.lane&-536870913;if(h!==u.lane?(pt&h)===h:(Qi&h)===h){var f=u.revertLane;if(f===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),h===qr&&(d=!0);else if((Qi&f)===f){u=u.next,f===qr&&(d=!0);continue}else h={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(o=l=h,r=s):l=l.next=h,it.lanes|=f,Ks|=f;h=u.action,Wr&&a(s,h),s=u.hasEagerState?u.eagerState:a(s,h)}else f={lane:h,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(o=l=f,r=s):l=l.next=f,it.lanes|=h,Ks|=h;u=u.next}while(u!==null&&u!==e);if(l===null?r=s:l.next=o,!Mn(s,t.memoizedState)&&(fa=!0,d&&(a=Qo,a!==null)))throw a;t.memoizedState=s,t.baseState=r,t.baseQueue=l,n.lastRenderedState=s}return i===null&&(n.lanes=0),[t.memoizedState,n.dispatch]}function fg(t){var e=oa(),a=e.queue;if(a===null)throw Error(Me(311));a.lastRenderedReducer=t;var n=a.dispatch,i=a.pending,s=e.memoizedState;if(i!==null){a.pending=null;var r=i=i.next;do s=t(s,r.action),r=r.next;while(r!==i);Mn(s,e.memoizedState)||(fa=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),a.lastRenderedState=s}return[s,n]}function J1(t,e,a){var n=it,i=oa(),s=lt;if(s){if(a===void 0)throw Error(Me(407));a=a()}else a=e();var r=!Mn((Ut||i).memoizedState,a);if(r&&(i.memoizedState=a,fa=!0),i=i.queue,fx($1.bind(null,n,i,t),[t]),t=i.getSnapshot!==e||r||ca!==null&&(ca.memoizedState.tag&1)!==0,ol(t?9:8,{destroy:void 0},j1.bind(null,n,i,a,e),null),t){if(n.flags|=2048,Bt===null)throw Error(Me(349));s||(Qi&127)!==0||Q1(n,e,a)}return a}function Q1(t,e,a){t.flags|=16384,t={getSnapshot:e,value:a},e=it.updateQueue,e===null?(e=rh(),it.updateQueue=e,e.stores=[t]):(a=e.stores,a===null?e.stores=[t]:a.push(t))}function j1(t,e,a,n){e.value=a,e.getSnapshot=n,eS(e)&&tS(t)}function $1(t,e,a){return a(function(){eS(e)&&tS(t)})}function eS(t){var e=t.getSnapshot;t=t.value;try{var a=e();return!Mn(t,a)}catch{return!0}}function tS(t){var e=jr(t,2);e!==null&&sn(e,t,2)}function e0(t){var e=Ja();if(typeof t=="function"){var a=t;if(t=a(),Wr){Es(!0);try{a()}finally{Es(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ji,lastRenderedState:t},e}function aS(t,e,a,n){return t.baseState=a,dx(t,Ut,typeof n=="function"?n:ji)}function ME(t,e,a,n,i){if(uh(t))throw Error(Me(485));if(t=e.action,t!==null){var s={payload:i,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){s.listeners.push(r)}};Qe.T!==null?a(!0):s.isTransition=!1,n(s),a=e.pending,a===null?(s.next=e.pending=s,nS(e,s)):(s.next=a.next,e.pending=a.next=s)}}function nS(t,e){var a=e.action,n=e.payload,i=t.state;if(e.isTransition){var s=Qe.T,r={};r.types=s!==null?s.types:null,Qe.T=r;try{var o=a(i,n),l=Qe.S;l!==null&&l(r,o),q_(t,e,o)}catch(u){t0(t,e,u)}finally{s!==null&&r.types!==null&&(s.types=r.types),Qe.T=s}}else try{s=a(i,n),q_(t,e,s)}catch(u){t0(t,e,u)}}function q_(t,e,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(n){X_(t,e,n)},function(n){return t0(t,e,n)}):X_(t,e,a)}function X_(t,e,a){e.status="fulfilled",e.value=a,iS(e),t.state=a,e=t.pending,e!==null&&(a=e.next,a===e?t.pending=null:(a=a.next,e.next=a,nS(t,a)))}function t0(t,e,a){var n=t.pending;if(t.pending=null,n!==null){n=n.next;do e.status="rejected",e.reason=a,iS(e),e=e.next;while(e!==n)}t.action=null}function iS(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function sS(t,e){return e}function W_(t,e){if(lt){var a=Bt.formState;if(a!==null){e:{var n=it;if(lt){if(Vt){t:{for(var i=Vt,s=Bn;i.nodeType!==8;){if(!s){i=null;break t}if(i=Fn(i.nextSibling),i===null){i=null;break t}}s=i.data,i=s==="F!"||s==="F"?i:null}if(i){Vt=Fn(i.nextSibling),n=i.data==="F!";break e}}Ws(n)}n=!1}n&&(e=a[0])}}return a=Ja(),a.memoizedState=a.baseState=e,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:sS,lastRenderedState:e},a.queue=n,a=bS.bind(null,it,n),n.dispatch=a,n=e0(!1),s=gx.bind(null,it,!1,n.queue),n=Ja(),i={state:e,dispatch:null,action:t,pending:null},n.queue=i,a=ME.bind(null,it,i,s,a),i.dispatch=a,n.memoizedState=t,[e,a,!1]}function Y_(t){var e=oa();return rS(e,Ut,t)}function rS(t,e,a){if(e=dx(t,e,sS)[0],t=cf(ji)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var n=uc(e)}catch(r){throw r===yl?sh:r}else n=e;e=oa();var i=e.queue,s=i.dispatch;return a!==e.memoizedState&&(it.flags|=2048,ol(9,{destroy:void 0},wE.bind(null,i,a),null)),[n,s,t]}function wE(t,e){t.action=e}function Z_(t){var e=oa(),a=Ut;if(a!==null)return rS(e,a,t);oa(),e=e.memoizedState,a=oa();var n=a.queue.dispatch;return a.memoizedState=t,[e,n,!1]}function ol(t,e,a,n){return t={tag:t,create:a,deps:n,inst:e,next:null},e=it.updateQueue,e===null&&(e=rh(),it.updateQueue=e),a=e.lastEffect,a===null?e.lastEffect=t.next=t:(n=a.next,a.next=t,t.next=n,e.lastEffect=t),t}function oS(){return oa().memoizedState}function df(t,e,a,n){var i=Ja();it.flags|=t,i.memoizedState=ol(1|e,{destroy:void 0},a,n===void 0?null:n)}function lh(t,e,a,n){var i=oa();n=n===void 0?null:n;var s=i.memoizedState.inst;Ut!==null&&n!==null&&sx(n,Ut.memoizedState.deps)?i.memoizedState=ol(e,s,a,n):(it.flags|=t,i.memoizedState=ol(1|e,s,a,n))}function K_(t,e){df(8390656,8,t,e)}function fx(t,e){lh(2048,8,t,e)}function CE(t){it.flags|=4;var e=it.updateQueue;if(e===null)e=rh(),it.updateQueue=e,e.events=[t];else{var a=e.events;a===null?e.events=[t]:a.push(t)}}function lS(t){var e=oa().memoizedState;return CE({ref:e,nextImpl:t}),function(){if((wt&2)!==0)throw Error(Me(440));return e.impl.apply(void 0,arguments)}}function uS(t,e){return lh(4,2,t,e)}function cS(t,e){return lh(4,4,t,e)}function dS(t,e){if(typeof e=="function"){t=t();var a=e(t);return function(){typeof a=="function"?a():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function fS(t,e,a){a=a!=null?a.concat([t]):null,lh(4,4,dS.bind(null,e,t),a)}function hx(){}function hS(t,e){var a=oa();e=e===void 0?null:e;var n=a.memoizedState;return e!==null&&sx(e,n[1])?n[0]:(a.memoizedState=[t,e],t)}function pS(t,e){var a=oa();e=e===void 0?null:e;var n=a.memoizedState;if(e!==null&&sx(e,n[1]))return n[0];if(n=t(),Wr){Es(!0);try{t()}finally{Es(!1)}}return a.memoizedState=[n,e],n}function px(t,e,a){return a===void 0||(Qi&1073741824)!==0&&(pt&261930)===0?t.memoizedState=e:(t.memoizedState=a,t=rM(),it.lanes|=t,Ks|=t,a)}function mS(t,e,a,n){return Mn(a,e)?a:Ys.current!==null?(t=px(t,a,n),Mn(t,e)||(fa=!0),t):(Qi&106)===0||(Qi&1073741824)!==0&&(pt&261930)===0?(fa=!0,t.memoizedState=a):(t=rM(),it.lanes|=t,Ks|=t,e)}function gS(t,e,a,n,i){var s=Ct.p;Ct.p=s!==0&&8>s?s:8;var r=Qe.T,o={};o.types=r!==null?r.types:null,Qe.T=o,gx(t,!1,e,a);try{var l=i(),u=Qe.S;if(u!==null&&u(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var d=_E(l,n);Uu(t,e,d,Sn(t))}else Uu(t,e,n,Sn(t))}catch(h){Uu(t,e,{then:function(){},status:"rejected",reason:h},Sn())}finally{Ct.p=s,r!==null&&o.types!==null&&(r.types=o.types),Qe.T=r}}function TE(){}function a0(t,e,a,n){if(t.tag!==5)throw Error(Me(476));var i=xS(t).queue;gS(t,i,e,Or,a===null?TE:function(){return vS(t),a(n)})}function xS(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:Or,baseState:Or,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ji,lastRenderedState:Or},next:null};var a={};return e.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ji,lastRenderedState:a},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function vS(t){var e=xS(t);e.next===null&&(e=t.alternate.memoizedState),Uu(t,e.next.queue,{},Sn())}function mx(){return Ia(pl)}function yS(){return oa().memoizedState}function _S(){return oa().memoizedState}function LE(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var a=Sn();t=Bs(a);var n=Fs(e,t,a);n!==null&&(sn(n,e,a),Ru(n,e,a)),e={cache:$0()},t.payload=e;return}e=e.return}}function AE(t,e,a){var n=Sn();a={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},uh(t)?SS(e,a):(a=J0(t,e,a,n),a!==null&&(sn(a,t,n),MS(a,e,n)))}function bS(t,e,a){var n=Sn();Uu(t,e,a,n)}function Uu(t,e,a,n){var i={lane:n,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(uh(t))SS(e,i);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var r=e.lastRenderedState,o=s(r,a);if(i.hasEagerState=!0,i.eagerState=o,Mn(o,r))return nh(t,e,i,0),Bt===null&&ah(),!1}catch{}if(a=J0(t,e,i,n),a!==null)return sn(a,t,n),MS(a,e,n),!0}return!1}function gx(t,e,a,n){if(n={lane:2,revertLane:Lx(),gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},uh(t)){if(e)throw Error(Me(479))}else e=J0(t,a,n,2),e!==null&&sn(e,t,2)}function uh(t){var e=t.alternate;return t===it||e!==null&&e===it}function SS(t,e){$o=Nf=!0;var a=t.pending;a===null?e.next=e:(e.next=a.next,a.next=e),t.pending=e}function MS(t,e,a){if((a&4194048)!==0){var n=e.lanes;n&=t.pendingLanes,a|=n,e.lanes=a,o1(t,a)}}var Bf={readContext:Ia,use:oh,useCallback:ta,useContext:ta,useEffect:ta,useImperativeHandle:ta,useLayoutEffect:ta,useInsertionEffect:ta,useMemo:ta,useReducer:ta,useRef:ta,useState:ta,useDebugValue:ta,useDeferredValue:ta,useTransition:ta,useSyncExternalStore:ta,useId:ta,useHostTransitionStatus:ta,useFormState:ta,useActionState:ta,useOptimistic:ta,useMemoCache:ta,useCacheRefresh:ta,useEffectEvent:ta},wS={readContext:Ia,use:oh,useCallback:function(t,e){return Ja().memoizedState=[t,e===void 0?null:e],t},useContext:Ia,useEffect:K_,useImperativeHandle:function(t,e,a){a=a!=null?a.concat([t]):null,df(4194308,4,dS.bind(null,e,t),a)},useLayoutEffect:function(t,e){return df(4194308,4,t,e)},useInsertionEffect:function(t,e){df(4,2,t,e)},useMemo:function(t,e){var a=Ja();e=e===void 0?null:e;var n=t();if(Wr){Es(!0);try{t()}finally{Es(!1)}}return a.memoizedState=[n,e],n},useReducer:function(t,e,a){var n=Ja();if(a!==void 0){var i=a(e);if(Wr){Es(!0);try{a(e)}finally{Es(!1)}}}else i=e;return n.memoizedState=n.baseState=i,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:i},n.queue=t,t=t.dispatch=AE.bind(null,it,t),[n.memoizedState,t]},useRef:function(t){var e=Ja();return t={current:t},e.memoizedState=t},useState:function(t){t=e0(t);var e=t.queue,a=bS.bind(null,it,e);return e.dispatch=a,[t.memoizedState,a]},useDebugValue:hx,useDeferredValue:function(t,e){var a=Ja();return px(a,t,e)},useTransition:function(){var t=e0(!1);return t=gS.bind(null,it,t.queue,!0,!1),Ja().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,a){var n=it,i=Ja();if(lt){if(a===void 0)throw Error(Me(407));a=a()}else{if(a=e(),Bt===null)throw Error(Me(349));(pt&127)!==0||Q1(n,e,a)}i.memoizedState=a;var s={value:a,getSnapshot:e};return i.queue=s,K_($1.bind(null,n,s,t),[t]),n.flags|=2048,ol(9,{destroy:void 0},j1.bind(null,n,s,a,e),null),a},useId:function(){var t=Ja(),e=Bt.identifierPrefix;if(lt){var a=_i,n=yi;a=(n&~(1<<32-bn(n)-1)).toString(32)+a,e="_"+e+"R_"+a,a=Of++,0<a&&(e+="H"+a.toString(32)),e+="_"}else a=bE++,e="_"+e+"r_"+a.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:mx,useFormState:W_,useActionState:W_,useOptimistic:function(t){var e=Ja();e.memoizedState=e.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=a,e=gx.bind(null,it,!0,a),a.dispatch=e,[t,e]},useMemoCache:cx,useCacheRefresh:function(){return Ja().memoizedState=LE.bind(null,it)},useEffectEvent:function(t){var e=Ja(),a={impl:t};return e.memoizedState=a,function(){if((wt&2)!==0)throw Error(Me(440));return a.impl.apply(void 0,arguments)}}},CS={readContext:Ia,use:oh,useCallback:hS,useContext:Ia,useEffect:fx,useImperativeHandle:fS,useInsertionEffect:uS,useLayoutEffect:cS,useMemo:pS,useReducer:cf,useRef:oS,useState:function(){return cf(ji)},useDebugValue:hx,useDeferredValue:function(t,e){var a=oa();return mS(a,Ut.memoizedState,t,e)},useTransition:function(){var t=cf(ji)[0],e=oa().memoizedState;return[typeof t=="boolean"?t:uc(t),e]},useSyncExternalStore:J1,useId:yS,useHostTransitionStatus:mx,useFormState:Y_,useActionState:Y_,useOptimistic:function(t,e){var a=oa();return aS(a,Ut,t,e)},useMemoCache:cx,useCacheRefresh:_S,useEffectEvent:lS},EE={readContext:Ia,use:oh,useCallback:hS,useContext:Ia,useEffect:fx,useImperativeHandle:fS,useInsertionEffect:uS,useLayoutEffect:cS,useMemo:pS,useReducer:fg,useRef:oS,useState:function(){return fg(ji)},useDebugValue:hx,useDeferredValue:function(t,e){var a=oa();return Ut===null?px(a,t,e):mS(a,Ut.memoizedState,t,e)},useTransition:function(){var t=fg(ji)[0],e=oa().memoizedState;return[typeof t=="boolean"?t:uc(t),e]},useSyncExternalStore:J1,useId:yS,useHostTransitionStatus:mx,useFormState:Z_,useActionState:Z_,useOptimistic:function(t,e){var a=oa();return Ut!==null?aS(a,Ut,t,e):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:cx,useCacheRefresh:_S,useEffectEvent:lS};function hg(t,e,a,n){e=t.memoizedState,a=a(n,e),a=a==null?e:Ft({},e,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var n0={enqueueSetState:function(t,e,a){t=t._reactInternals;var n=Sn(),i=Bs(n);i.payload=e,a!=null&&(i.callback=a),e=Fs(t,i,n),e!==null&&(sn(e,t,n),Ru(e,t,n))},enqueueReplaceState:function(t,e,a){t=t._reactInternals;var n=Sn(),i=Bs(n);i.tag=1,i.payload=e,a!=null&&(i.callback=a),e=Fs(t,i,n),e!==null&&(sn(e,t,n),Ru(e,t,n))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var a=Sn(),n=Bs(a);n.tag=2,e!=null&&(n.callback=e),e=Fs(t,n,a),e!==null&&(sn(e,t,a),Ru(e,t,a))}};function J_(t,e,a,n,i,s,r){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(n,s,r):e.prototype&&e.prototype.isPureReactComponent?!Gu(a,n)||!Gu(i,s):!0}function Q_(t,e,a,n){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(a,n),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(a,n),e.state!==t&&n0.enqueueReplaceState(e,e.state,null)}function Yr(t,e){var a=e;if("ref"in e){a={};for(var n in e)n!=="ref"&&(a[n]=e[n])}if(t=t.defaultProps){a===e&&(a=Ft({},a));for(var i in t)a[i]===void 0&&(a[i]=t[i])}return a}function TS(t){Lf(t)}function LS(t){console.error(t)}function AS(t){Lf(t)}function Ff(t,e){try{var a=t.onUncaughtError;a(e.value,{componentStack:e.stack})}catch(n){setTimeout(function(){throw n})}}function j_(t,e,a){try{var n=t.onCaughtError;n(a.value,{componentStack:a.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function i0(t,e,a){return a=Bs(a),a.tag=3,a.payload={element:null},a.callback=function(){Ff(t,e)},a}function ES(t){return t=Bs(t),t.tag=3,t}function IS(t,e,a,n){var i=a.type.getDerivedStateFromError;if(typeof i=="function"){var s=n.value;t.payload=function(){return i(s)},t.callback=function(){j_(e,a,n)}}var r=a.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(t.callback=function(){j_(e,a,n),typeof i!="function"&&(Hs===null?Hs=new Set([this]):Hs.add(this));var o=n.stack;this.componentDidCatch(n.value,{componentStack:o!==null?o:""})})}function IE(t,e,a,n,i){if(a.flags|=32768,n!==null&&typeof n=="object"&&typeof n.then=="function"){if(e=a.alternate,e!==null&&Vr(e,a,i,!0),a=Ua.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Va===null?Wf():a.alternate===null&&aa===0&&(aa=3),a.flags&=-257,a.flags|=65536,a.lanes=i,n===Df?a.flags|=16384:(e=a.updateQueue,e===null?a.updateQueue=new Set([n]):e.add(n),_g(t,n,i)),!1;case 22:return a.flags|=65536,n===Df?a.flags|=16384:(e=a.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([n])},a.updateQueue=e):(a=e.retryQueue,a===null?e.retryQueue=new Set([n]):a.add(n)),_g(t,n,i)),!1}throw Error(Me(435,a.tag))}return _g(t,n,i),Wf(),!1}if(lt)return e=Ua.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=i,n!==Wg&&(t=Error(Me(422),{cause:n}),Xu(On(t,a)))):(n!==Wg&&(e=Error(Me(423),{cause:n}),Xu(On(e,a))),t=t.current.alternate,t.flags|=65536,i&=-i,t.lanes|=i,n=On(n,a),i=i0(t.stateNode,n,i),dg(t,i),aa!==4&&(aa=2)),!1;var s=Error(Me(520),{cause:n});if(s=On(s,a),Fu===null?Fu=[s]:Fu.push(s),aa!==4&&(aa=2),e===null)return!0;n=On(n,a),a=e;do{switch(a.tag){case 3:return a.flags|=65536,t=i&-i,a.lanes|=t,t=i0(a.stateNode,n,t),dg(a,t),!1;case 1:if(e=a.type,s=a.stateNode,(a.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||s!==null&&typeof s.componentDidCatch=="function"&&(Hs===null||!Hs.has(s))))return a.flags|=65536,i&=-i,a.lanes|=i,i=ES(i),IS(i,t,a,n),dg(a,i),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var xx=Error(Me(461)),fa=!1;function pa(t,e,a,n){e.child=t===null?q1(e,null,a,n):Xr(e,t.child,a,n)}function $_(t,e,a,n,i){a=a.render;var s=e.ref;if("ref"in n){var r={};for(var o in n)o!=="ref"&&(r[o]=n[o])}else r=n;return Gr(e),n=rx(t,e,a,r,s,i),o=ox(),t!==null&&!fa?(lx(t,e,i),$i(t,e,i)):(lt&&o&&ih(e),e.flags|=1,pa(t,e,n,i),e.child)}function eb(t,e,a,n,i){if(t===null){var s=a.type;return typeof s=="function"&&!Q0(s)&&s.defaultProps===void 0&&a.compare===null?(e.tag=15,e.type=s,RS(t,e,s,n,i)):(t=of(a.type,null,n,e,e.mode,i),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!yx(t,i)){var r=s.memoizedProps;if(a=a.compare,a=a!==null?a:Gu,a(r,n)&&t.ref===e.ref)return $i(t,e,i)}return e.flags|=1,t=Yi(s,n),t.ref=e.ref,t.return=e,e.child=t}function RS(t,e,a,n,i){if(t!==null){var s=t.memoizedProps;if(Gu(s,n)&&t.ref===e.ref)if(fa=!1,e.pendingProps=n=s,yx(t,i))(t.flags&131072)!==0&&(fa=!0);else return e.lanes=t.lanes,$i(t,e,i)}return s0(t,e,a,n,i)}function DS(t,e,a,n){var i=n.children,s=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.mode==="hidden"){if((e.flags&128)!==0){if(s=s!==null?s.baseLanes|a:a,t!==null){for(n=e.child=t.child,i=0;n!==null;)i=i|n.lanes|n.childLanes,n=n.sibling;n=i&~s}else n=0,e.child=null;return tb(t,e,s,a,n)}if((a&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&uf(e,s!==null?s.cachePool:null),s!==null?G_(e,s):jg(),Y1(e);else return n=e.lanes=536870912,tb(t,e,s!==null?s.baseLanes|a:a,a,n)}else s!==null?(uf(e,s.cachePool),G_(e,s),ks(),e.memoizedState=null):(t!==null&&uf(e,null),jg(),ks());return pa(t,e,i,a),e.child}function Nu(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function tb(t,e,a,n,i){var s=ex();return s=s===null?null:{parent:da._currentValue,pool:s},e.memoizedState={baseLanes:a,cachePool:s},t!==null&&uf(e,null),jg(),Y1(e),t!==null&&Vr(t,e,n,!0),e.childLanes=i,null}function ff(t,e){return e=ch({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function ab(t,e,a){return Xr(e,t.child,null,a),t=ff(e,e.pendingProps),t.flags|=2,gn(e),e.memoizedState=null,t}function RE(t,e,a){var n=e.pendingProps,i=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(lt){if(n.mode==="hidden")return t=ff(e,n),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Nu(null,t);if($g(e),(t=Vt)?(t=DM(t,Bn),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Xs!==null?{id:yi,overflow:_i}:null,retryLane:536870912,hydrationErrors:null},a=B1(t),a.return=e,e.child=a,wa=e,Vt=null)):t=null,t===null)throw Ws(e);return e.lanes=536870912,null}return ff(e,n)}var s=t.memoizedState;if(s!==null){var r=s.dehydrated;if($g(e),i)if(e.flags&256)e.flags&=-257,e=ab(t,e,a);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(Me(558));else if(fa||Vr(t,e,a,!1),i=(a&t.childLanes)!==0,fa||i){if(Ys.current===null){if(n=Bt,n!==null&&(r=l1(n,a),r!==0&&r!==s.retryLane))throw s.retryLane=r,jr(t,r),sn(n,t,r),xx;Wf()}e=ab(t,e,a)}else t=s.treeContext,Vt=Fn(r.nextSibling),wa=e,lt=!0,Os=null,Bn=!1,t!==null&&z1(e,t),e=ff(e,n),e.flags|=134221824;return e}return t=Yi(t.child,{mode:n.mode,children:n.children}),t.ref=e.ref,e.child=t,t.return=e,t}function Po(t,e){var a=e.ref;if(a===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(Me(284));(t===null||t.ref!==a)&&(e.flags|=4194816)}}function s0(t,e,a,n,i){return Gr(e),a=rx(t,e,a,n,void 0,i),n=ox(),t!==null&&!fa?(lx(t,e,i),$i(t,e,i)):(lt&&n&&ih(e),e.flags|=1,pa(t,e,a,i),e.child)}function nb(t,e,a,n,i,s){return Gr(e),e.updateQueue=null,a=K1(e,n,a,i),Z1(t),n=ox(),t!==null&&!fa?(lx(t,e,s),$i(t,e,s)):(lt&&n&&ih(e),e.flags|=1,pa(t,e,a,s),e.child)}function ib(t,e,a,n,i){if(Gr(e),e.stateNode===null){var s=qo,r=a.contextType;typeof r=="object"&&r!==null&&(s=Ia(r)),s=new a(n,s),e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,s.updater=n0,e.stateNode=s,s._reactInternals=e,s=e.stateNode,s.props=n,s.state=e.memoizedState,s.refs={},ax(e),r=a.contextType,s.context=typeof r=="object"&&r!==null?Ia(r):qo,s.state=e.memoizedState,r=a.getDerivedStateFromProps,typeof r=="function"&&(hg(e,a,r,n),s.state=e.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(r=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),r!==s.state&&n0.enqueueReplaceState(s,s.state,null),Pu(e,n,s,i),Du(),s.state=e.memoizedState),typeof s.componentDidMount=="function"&&(e.flags|=4194308),n=!0}else if(t===null){s=e.stateNode;var o=e.memoizedProps,l=Yr(a,o);s.props=l;var u=s.context,d=a.contextType;r=qo,typeof d=="object"&&d!==null&&(r=Ia(d));var h=a.getDerivedStateFromProps;d=typeof h=="function"||typeof s.getSnapshotBeforeUpdate=="function",o=e.pendingProps!==o,d||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(o||u!==r)&&Q_(e,s,n,r),Ls=!1;var f=e.memoizedState;s.state=f,Pu(e,n,s,i),Du(),u=e.memoizedState,o||f!==u||Ls?(typeof h=="function"&&(hg(e,a,h,n),u=e.memoizedState),(l=Ls||J_(e,a,l,n,f,u,r))?(d||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(e.flags|=4194308)):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=n,e.memoizedState=u),s.props=n,s.state=u,s.context=r,n=l):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),n=!1)}else{s=e.stateNode,Jg(t,e),r=e.memoizedProps,d=Yr(a,r),s.props=d,h=e.pendingProps,f=s.context,u=a.contextType,l=qo,typeof u=="object"&&u!==null&&(l=Ia(u)),o=a.getDerivedStateFromProps,(u=typeof o=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(r!==h||f!==l)&&Q_(e,s,n,l),Ls=!1,f=e.memoizedState,s.state=f,Pu(e,n,s,i),Du();var p=e.memoizedState;r!==h||f!==p||Ls||t!==null&&t.dependencies!==null&&Rf(t.dependencies)?(typeof o=="function"&&(hg(e,a,o,n),p=e.memoizedState),(d=Ls||J_(e,a,d,n,f,p,l)||t!==null&&t.dependencies!==null&&Rf(t.dependencies))?(u||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(n,p,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(n,p,l)),typeof s.componentDidUpdate=="function"&&(e.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),e.memoizedProps=n,e.memoizedState=p),s.props=n,s.state=p,s.context=l,n=d):(typeof s.componentDidUpdate!="function"||r===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),n=!1)}return s=n,Po(t,e),n=(e.flags&128)!==0,s||n?(s=e.stateNode,a=n&&typeof a.getDerivedStateFromError!="function"?null:s.render(),e.flags|=1,t!==null&&n?(e.child=Xr(e,t.child,null,i),e.child=Xr(e,null,a,i)):pa(t,e,a,i),e.memoizedState=s.state,t=e.child):t=$i(t,e,i),t}function sb(t,e,a,n){return Hr(),e.flags|=256,pa(t,e,a,n),e.child}var r0={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function o0(t){return{baseLanes:t,cachePool:H1()}}function l0(t,e,a){return t=t!==null?t.childLanes&~a:0,e&&(t|=vn),t}function PS(t,e,a){var n=e.pendingProps,i=!1,s=(e.flags&128)!==0,r;if((r=s)||(r=t!==null&&t.memoizedState===null?!1:(Da.current&2)!==0),r&&(i=!0,e.flags&=-129),r=(e.flags&32)!==0,e.flags&=-33,t===null){if(lt){if(i?zs(e):ks(),(t=Vt)?(t=DM(t,Bn),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Xs!==null?{id:yi,overflow:_i}:null,retryLane:536870912,hydrationErrors:null},a=B1(t),a.return=e,e.child=a,wa=e,Vt=null)):t=null,t===null)throw Ws(e);return Rx(t)?e.lanes=32:e.lanes=536870912,null}return s=n.children,n=n.fallback,i?(ks(),i=e.mode,s=ch({mode:"hidden",children:s},i),n=Br(n,i,a,null),s.return=e,n.return=e,s.sibling=n,e.child=s,n=e.child,n.memoizedState=o0(a),n.childLanes=l0(t,r,a),e.memoizedState=r0,Nu(null,n)):(zs(e),vx(e,s))}var o=t.memoizedState;if(o!==null){var l=o.dehydrated;if(l!==null)return DE(t,e,s,r,n,l,o,a)}return i?(ks(),i=n.fallback,s=e.mode,o=t.child,l=o.sibling,n=Yi(o,{mode:"hidden",children:n.children}),n.subtreeFlags=o.subtreeFlags&1206910976,l!==null?i=Yi(l,i):(i=Br(i,s,a,null),i.flags|=2),i.return=e,n.return=e,n.sibling=i,e.child=n,Nu(null,n),n=e.child,i=t.child.memoizedState,i===null?i=o0(a):(s=i.cachePool,s!==null?(o=da._currentValue,s=s.parent!==o?{parent:o,pool:o}:s):s=H1(),i={baseLanes:i.baseLanes|a,cachePool:s}),n.memoizedState=i,n.childLanes=l0(t,r,a),e.memoizedState=r0,Nu(t.child,n)):(zs(e),a=t.child,t=a.sibling,a=Yi(a,{mode:"visible",children:n.children}),a.return=e,a.sibling=null,t!==null&&(r=e.deletions,r===null?(e.deletions=[t],e.flags|=16):r.push(t)),e.child=a,e.memoizedState=null,a)}function vx(t,e){return e=ch({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function ch(t,e){return t=nn(22,t,null,e),t.lanes=0,t}function Wd(t,e,a){return Xr(e,t.child,null,a),t=vx(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function DE(t,e,a,n,i,s,r,o){if(a)return e.flags&256?(zs(e),e.flags&=-257,Wd(t,e,o)):e.memoizedState!==null?(ks(),e.child=t.child,e.flags|=128,null):(ks(),s=i.fallback,r=e.mode,i=ch({mode:"visible",children:i.children},r),s=Br(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,Xr(e,t.child,null,o),i=e.child,i.memoizedState=o0(o),i.childLanes=l0(t,n,o),e.memoizedState=r0,Nu(null,i));if(zs(e),Rx(s)){if(n=s.nextSibling&&s.nextSibling.dataset,n)var l=n.dgst;return n=l,n!==""&&(i=Error(Me(419)),i.stack="",i.digest=n,Xu({value:i,source:null,stack:null})),Wd(t,e,o)}if(fa||Vr(t,e,o,!1),n=(o&t.childLanes)!==0,fa||n){if(Ys.current!==null)return Wd(t,e,o);if(n=Bt,n!==null&&(i=l1(n,o),i!==0&&i!==r.retryLane))throw r.retryLane=i,jr(t,i),sn(n,t,i),xx;return P0(s)||Wf(),Wd(t,e,o)}return P0(s)?(e.flags|=192,e.child=t.child,null):(t=r.treeContext,Vt=Fn(s.nextSibling),wa=e,lt=!0,Os=null,Bn=!1,t!==null&&z1(e,t),e=vx(e,i.children),e.flags|=134221824,e)}function rb(t,e,a){t.lanes|=e;var n=t.alternate;n!==null&&(n.lanes|=e),lf(t.return,e,a)}function ob(t){for(var e=null;t!==null;){var a=t.alternate;a!==null&&Uf(a)===null&&(e=t),t=t.sibling}return e}function Yd(t,e,a,n,i,s){var r=t.memoizedState;r===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:i,treeForkCount:s}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=n,r.tail=a,r.tailMode=i,r.treeForkCount=s)}function pg(t){var e=t.child;for(t.child=null;e!==null;){var a=e.sibling;e.sibling=t.child,t.child=e,e=a}}function u0(t,e,a){var n=e.pendingProps,i=n.revealOrder,s=n.tail;n=n.children;var r=Da.current;if(e.flags&128)return Yu(e,r),null;var o=(r&2)!==0;if(o?(r=r&1|2,e.flags|=128):r&=1,Yu(e,r),i==="backwards"&&t!==null?(pg(t),pa(t,e,n,a),pg(t)):pa(t,e,n,a),n=lt?qu:0,!o&&t!==null&&(t.flags&128)!==0)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&rb(t,a,e);else if(t.tag===19)rb(t,a,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(i){case"backwards":a=ob(e.child),a===null?(i=e.child,e.child=null):(i=a.sibling,a.sibling=null,pg(e)),Yd(e,!0,i,null,s,n);break;case"unstable_legacy-backwards":for(a=null,i=e.child,e.child=null;i!==null;){if(t=i.alternate,t!==null&&Uf(t)===null){e.child=i;break}t=i.sibling,i.sibling=a,a=i,i=t}Yd(e,!0,a,null,s,n);break;case"together":Yd(e,!1,null,null,void 0,n);break;case"independent":e.memoizedState=null;break;default:a=ob(e.child),a===null?(i=e.child,e.child=null):(i=a.sibling,a.sibling=null),Yd(e,!1,i,a,s,n)}return e.child}function lb(t,e,a){var n=e.pendingProps;return Rs(e,e.type,n.value),pa(t,e,n.children,a),e.child}function $i(t,e,a){if(t!==null&&(e.dependencies=t.dependencies),Ks|=e.lanes,(a&e.childLanes)===0)if(t!==null){if(Vr(t,e,a,!1),(a&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(Me(153));if(e.child!==null){for(t=e.child,a=Yi(t,t.pendingProps),e.child=a,a.return=e;t.sibling!==null;)t=t.sibling,a=a.sibling=Yi(t,t.pendingProps),a.return=e;a.sibling=null}return e.child}function yx(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&Rf(t)))}function PE(t,e,a){switch(e.tag){case 3:Mf(e,e.stateNode.containerInfo),Rs(e,da,t.memoizedState.cache),Hr();break;case 27:case 5:Og(e);break;case 4:Mf(e,e.stateNode.containerInfo);break;case 10:Rs(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,$g(e),null;break;case 13:var n=e.memoizedState;if(n!==null){if(n.dehydrated!==null)return zs(e),e.flags|=128,null;n=Vr(t,e,a,!1);var i=e.child.childLanes;return n||(a&i)!==0?PS(t,e,a):(zs(e),t=$i(t,e,a),t!==null?t.sibling:null)}zs(e);break;case 19:if(e.flags&128)return u0(t,e,a);if(i=(t.flags&128)!==0,n=(a&e.childLanes)!==0,n||(Vr(t,e,a,!1),n=(a&e.childLanes)!==0),i){if(n)return u0(t,e,a);e.flags|=128}if(i=e.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Yu(e,Da.current),n)break;return null;case 22:return e.lanes=0,DS(t,e,a,e.pendingProps);case 24:Rs(e,da,t.memoizedState.cache)}return $i(t,e,a)}function US(t,e,a){if(t!==null)if(t.memoizedProps!==e.pendingProps)fa=!0;else{if(!yx(t,a)&&(e.flags&128)===0)return fa=!1,PE(t,e,a);fa=(t.flags&131072)!==0}else fa=!1,lt&&(e.flags&1048576)!==0&&F1(e,qu,e.index);switch(e.lanes=0,e.tag){case 16:e:{var n=e.pendingProps;if(t=Dr(e.elementType),e.type=t,typeof t=="function")Q0(t)?(n=Yr(t,n),e.tag=1,e=ib(null,e,t,n,a)):(e.tag=0,e=s0(null,e,t,n,a));else{if(t!=null){var i=t.$$typeof;if(i===F0){e.tag=11,e=$_(null,e,t,n,a);break e}else if(i===z0){e.tag=14,e=eb(null,e,t,n,a);break e}else if(i===xi){e.tag=10,e.type=t,e=lb(null,e,a);break e}}throw e=Ug(t)||t,Error(Me(306,e,""))}}return e;case 0:return s0(t,e,e.type,e.pendingProps,a);case 1:return n=e.type,i=Yr(n,e.pendingProps),ib(t,e,n,i,a);case 3:e:{if(Mf(e,e.stateNode.containerInfo),t===null)throw Error(Me(387));n=e.pendingProps;var s=e.memoizedState;i=s.element,Jg(t,e),Pu(e,n,null,a);var r=e.memoizedState;if(n=r.cache,Rs(e,da,n),n!==s.cache&&Zg(e,[da],a,!0),Du(),n=r.element,s.isDehydrated)if(s={element:n,isDehydrated:!1,cache:r.cache},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){e=sb(t,e,n,a);break e}else if(n!==i){i=On(Error(Me(424)),e),Xu(i),e=sb(t,e,n,a);break e}else for(t=e.stateNode.containerInfo,t.nodeType===9?t=t.body:t=t.nodeName==="HTML"?t.ownerDocument.body:t,Vt=Fn(t.firstChild),wa=e,lt=!0,Os=null,Bn=!0,a=q1(e,null,n,a),e.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling;else{if(Hr(),n===i){e=$i(t,e,a);break e}pa(t,e,n,a)}e=e.child}return e;case 26:return Po(t,e),t===null?(a=Nb(e.type,null,e.pendingProps,null))?e.memoizedState=a:lt||(e.stateNode=MM(e.type,e.pendingProps,Ns.current,e)):e.memoizedState=Nb(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return Og(e),t===null&&lt&&(n=e.stateNode=PM(e.type,e.pendingProps,Ns.current),wa=e,Bn=!0,i=Vt,Qs(e.type)?(U0=i,Vt=Fn(n.firstChild)):Vt=i),pa(t,e,e.pendingProps.children,a),Po(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&lt&&((i=n=Vt)&&(n=C2(n,e.type,e.pendingProps,Bn),n!==null?(e.stateNode=n,wa=e,Vt=Fn(n.firstChild),Bn=!1,i=!0):i=!1),i||Ws(e)),Og(e),i=e.type,s=e.pendingProps,r=t!==null?t.memoizedProps:null,n=s.children,I0(i,s)?n=null:r!==null&&I0(i,r)&&(e.flags|=32),e.memoizedState!==null&&(i=rx(t,e,SE,null,null,a),pl._currentValue=i),Po(t,e),pa(t,e,n,a),e.child;case 6:return t===null&&lt&&((t=a=Vt)&&(a=T2(a,e.pendingProps,Bn),a!==null?(e.stateNode=a,wa=e,Vt=null,t=!0):t=!1),t||Ws(e)),null;case 13:return PS(t,e,a);case 4:return Mf(e,e.stateNode.containerInfo),n=e.pendingProps,t===null?e.child=Xr(e,null,n,a):pa(t,e,n,a),e.child;case 11:return $_(t,e,e.type,e.pendingProps,a);case 7:return n=e.pendingProps,Po(t,e),pa(t,e,n,a),e.child;case 8:return pa(t,e,e.pendingProps.children,a),e.child;case 12:return pa(t,e,e.pendingProps.children,a),e.child;case 10:return lb(t,e,a);case 9:return i=e.type._context,n=e.pendingProps.children,Gr(e),i=Ia(i),n=n(i),e.flags|=1,pa(t,e,n,a),e.child;case 14:return eb(t,e,e.type,e.pendingProps,a);case 15:return RS(t,e,e.type,e.pendingProps,a);case 19:return u0(t,e,a);case 31:return RE(t,e,a);case 22:return DS(t,e,a,e.pendingProps);case 24:return Gr(e),n=Ia(da),t===null?(i=ex(),i===null&&(i=Bt,s=$0(),i.pooledCache=s,s.refCount++,s!==null&&(i.pooledCacheLanes|=a),i=s),e.memoizedState={parent:n,cache:i},ax(e),Rs(e,da,i)):((t.lanes&a)!==0&&(Jg(t,e),Pu(e,null,null,a),Du()),i=t.memoizedState,s=e.memoizedState,i.parent!==n?(i={parent:n,cache:n},e.memoizedState=i,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=i),Rs(e,da,n)):(n=s.cache,Rs(e,da,n),n!==i.cache&&Zg(e,[da],a,!0))),pa(t,e,e.pendingProps.children,a),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),n=e.pendingProps,n.name!=null&&n.name!=="auto"?e.flags|=t===null?18882560:18874368:lt&&ih(e),t!==null&&t.memoizedProps.name!==n.name?e.flags|=4194816:Po(t,e),pa(t,e,n.children,a),e.child;case 29:throw e.pendingProps}throw Error(Me(156,e.tag))}function qi(t){t.flags|=4}function mg(t,e,a,n,i){var s;if((s=(t.mode&32)!==0)&&(s=a===null?Fb(e,n):Fb(e,n)&&(n.src!==a.src||n.srcSet!==a.srcSet)),s){if(t.flags|=16777216,(i&335544128)===i)if(t.stateNode.complete)t.flags|=8192;else if(uM())t.flags|=8192;else throw zr=Df,tx}else t.flags&=-16777217}function ub(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!BM(e))if(uM())t.flags|=8192;else throw zr=Df,tx}function Zd(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?s1():536870912,t.lanes|=e,ll|=e)}function vu(t,e){if(!lt)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:n.sibling=null;break;default:for(e=t.tail,a=null;e!==null;)e.alternate!==null&&(a=e),e=e.sibling;a===null?t.tail=null:a.sibling=null}}function Ht(t){var e=t.alternate!==null&&t.alternate.child===t.child,a=0,n=0;if(e)for(var i=t.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags&1206910976,n|=i.flags&1206910976,i.return=t,i=i.sibling;else for(i=t.child;i!==null;)a|=i.lanes|i.childLanes,n|=i.subtreeFlags,n|=i.flags,i.return=t,i=i.sibling;return t.subtreeFlags|=n,t.childLanes=a,e}function UE(t,e,a){var n=e.pendingProps;switch(j0(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ht(e),null;case 1:return Ht(e),null;case 3:return a=e.stateNode,n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),Zi(da),il(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Ro(e)?qi(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,cg())),Ht(e),null;case 26:var i=e.type,s=e.memoizedState;return t===null?(qi(e),s!==null?(Ht(e),ub(e,s)):(Ht(e),mg(e,i,null,n,a))):s?s!==t.memoizedState?(qi(e),Ht(e),ub(e,s)):(Ht(e),e.flags&=-16777217):(t=t.memoizedProps,t!==n&&qi(e),Ht(e),mg(e,i,t,n,a)),null;case 27:if(wf(e),a=Ns.current,i=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&qi(e);else{if(!n){if(e.stateNode===null)throw Error(Me(166));return Ht(e),e.subtreeFlags&=-33554433,null}t=bi.current,Ro(e)?O_(e,t):(t=PM(i,n,a),e.stateNode=t,qi(e))}return Ht(e),e.subtreeFlags&=-33554433,null;case 5:if(wf(e),i=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==n&&qi(e);else{if(!n){if(e.stateNode===null)throw Error(Me(166));return Ht(e),e.subtreeFlags&=-33554433,null}if(s=bi.current,Ro(e))O_(e,s);else{var r=Qu(Ns.current);switch(s){case 1:s=r.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:s=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":s=r.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":s=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":s=r.createElement("div"),s.innerHTML="<script><\/script>",s=s.removeChild(s.firstChild);break;case"select":s=typeof n.is=="string"?r.createElement("select",{is:n.is}):r.createElement("select"),n.multiple?s.multiple=!0:n.size&&(s.size=n.size);break;default:s=typeof n.is=="string"?r.createElement(i,{is:n.is}):r.createElement(i)}}s[Ea]=e,s[on]=n;e:for(r=e.child;r!==null;){if(r.tag===5||r.tag===6)s.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===e)break e;for(;r.sibling===null;){if(r.return===null||r.return===e)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}e.stateNode=s;e:switch(Pa(s,i,n),i){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}n&&qi(e)}}return Ht(e),e.subtreeFlags&=-33554433,mg(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,a),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==n&&qi(e);else{if(typeof n!="string"&&e.stateNode===null)throw Error(Me(166));if(t=Ns.current,Ro(e)){if(t=e.stateNode,a=e.memoizedProps,n=null,i=wa,i!==null)switch(i.tag){case 27:case 5:n=i.memoizedProps}t[Ea]=e,t=!!(t.nodeValue===a||n!==null&&n.suppressHydrationWarning===!0||bM(t.nodeValue,a)),t||Ws(e,!0)}else t=Qu(t).createTextNode(n),t[Ea]=e,e.stateNode=t}return Ht(e),null;case 31:if(a=e.memoizedState,t===null||t.memoizedState!==null){if(n=Ro(e),a!==null){if(t===null){if(!n)throw Error(Me(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Me(557));t[Ea]=e}else Hr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Ht(e),t=!1}else a=cg(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return e.flags&256?(gn(e),e):(gn(e),null);if((e.flags&128)!==0)throw Error(Me(558))}return Ht(e),null;case 13:if(n=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(i=Ro(e),n!==null&&n.dehydrated!==null){if(t===null){if(!i)throw Error(Me(318));if(i=e.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(Me(317));i[Ea]=e}else Hr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;Ht(e),i=!1}else i=cg(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),i=!0;if(!i)return e.flags&256?(gn(e),e):(gn(e),null)}return gn(e),(e.flags&128)!==0?(e.lanes=a,e):(a=n!==null,t=t!==null&&t.memoizedState!==null,a&&(n=e.child,i=null,n.alternate!==null&&n.alternate.memoizedState!==null&&n.alternate.memoizedState.cachePool!==null&&(i=n.alternate.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==i&&(n.flags|=2048)),a!==t&&a&&(e.child.flags|=8192),Zd(e,e.updateQueue),Ht(e),null);case 4:return il(),t===null&&Ax(e.stateNode.containerInfo),e.flags|=67108864,Ht(e),null;case 10:return Zi(e.type),Ht(e),null;case 19:if(ix(e),n=e.memoizedState,n===null)return Ht(e),null;if(i=(e.flags&128)!==0,s=n.rendering,s===null)if(i)vu(n,!1);else{if(aa!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(s=Uf(t),s!==null){for(e.flags|=128,vu(n,!1),t=s.updateQueue,e.updateQueue=t,Zd(e,t),e.subtreeFlags=0,t=a,a=e.child;a!==null;)O1(a,t),a=a.sibling;return Yu(e,Da.current&1|2),lt&&Xi(e,n.treeForkCount),e.child}t=t.sibling}n.tail!==null&&yn()>qf&&(e.flags|=128,i=!0,vu(n,!1),e.lanes=4194304)}else{if(!i)if(t=Uf(s),t!==null){if(e.flags|=128,i=!0,t=t.updateQueue,e.updateQueue=t,Zd(e,t),vu(n,!0),n.tail===null&&n.tailMode!=="collapsed"&&n.tailMode!=="visible"&&!s.alternate&&!lt)return Ht(e),null}else 2*yn()-n.renderingStartTime>qf&&a!==536870912&&(e.flags|=128,i=!0,vu(n,!1),e.lanes=4194304);n.isBackwards?(s.sibling=e.child,e.child=s):(t=n.last,t!==null?t.sibling=s:e.child=s,n.last=s)}if(n.tail!==null){t=n.tail;e:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return n.rendering=t,n.tail=t.sibling,n.renderingStartTime=yn(),t.sibling=null,s=Da.current,s=i?s&1|2:s&1,n.tailMode==="visible"||n.tailMode==="collapsed"||!a||lt?Yu(e,s):(a=s,Gt(Ua,e),Gt(Da,a),Va===null&&(Va=e)),lt&&Xi(e,n.treeForkCount),t}return Ht(e),null;case 22:case 23:return gn(e),nx(),n=e.memoizedState!==null,t!==null?t.memoizedState!==null!==n&&(e.flags|=8192):n&&(e.flags|=8192),n?(a&536870912)!==0&&(e.flags&128)===0&&(Ht(e),e.subtreeFlags&6&&(e.flags|=8192)):Ht(e),a=e.updateQueue,a!==null&&Zd(e,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),n=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),n!==a&&(e.flags|=2048),t!==null&&Ra(Fr),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),Zi(da),Ht(e),null;case 25:return null;case 30:return e.flags|=33554432,Ht(e),null}throw Error(Me(156,e.tag))}function NE(t,e){switch(j0(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Zi(da),il(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return wf(e),null;case 31:if(e.memoizedState!==null){if(gn(e),e.alternate===null)throw Error(Me(340));Hr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(gn(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(Me(340));Hr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return ix(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return il(),null;case 10:return Zi(e.type),null;case 22:case 23:return gn(e),nx(),t!==null&&Ra(Fr),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return Zi(da),null;case 25:return null;default:return null}}function NS(t,e){switch(j0(e),e.tag){case 3:Zi(da),il();break;case 26:case 27:case 5:wf(e);break;case 4:il();break;case 31:e.memoizedState!==null&&gn(e);break;case 13:gn(e);break;case 19:ix(e);break;case 10:Zi(e.type);break;case 22:case 23:gn(e),nx(),t!==null&&Ra(Fr);break;case 24:Zi(da)}}function cc(t,e){try{var a=e.updateQueue,n=a!==null?a.lastEffect:null;if(n!==null){var i=n.next;a=i;do{if((a.tag&t)===t){n=void 0;var s=a.create,r=a.inst;n=s(),r.destroy=n}a=a.next}while(a!==i)}}catch(o){It(e,e.return,o)}}function Zs(t,e,a){try{var n=e.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&t)===t){var r=n.inst,o=r.destroy;if(o!==void 0){r.destroy=void 0,i=e;var l=a,u=o;try{u()}catch(d){It(i,l,d)}}}n=n.next}while(n!==s)}}catch(d){It(e,e.return,d)}}function OS(t){var e=t.updateQueue;if(e!==null){var a=t.stateNode;try{W1(e,a)}catch(n){It(t,t.return,n)}}}function BS(t,e,a){a.props=Yr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(n){It(t,e,n)}}function mi(t,e){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var n=t.stateNode;break;case 30:var i=t.stateNode,s=Ji(t.memoizedProps,i);(i.ref===null||i.ref.name!==s)&&(i.ref=LM(s)),n=i.ref;break;case 7:if(t.stateNode===null){var r=new wn(t);rn(t.child,!1,M2,r,void 0,void 0),t.stateNode=r}n=t.stateNode;break;default:n=t.stateNode}typeof a=="function"?t.refCleanup=a(n):a.current=n}}catch(o){It(t,e,o)}}function Aa(t,e){var a=t.ref,n=t.refCleanup;if(a!==null)if(typeof n=="function")try{n()}catch(i){It(t,e,i)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(i){It(t,e,i)}else a.current=null}function zf(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var a=0;a<e.length;a++)RM(t.stateNode,e[a])}function cb(t){for(var e=t.return;e!==null&&(bx(e)&&RM(t.stateNode,e.stateNode),!_x(e));)e=e.return}function Ou(t){for(var e=t.return;e!==null&&(bx(e)&&w2(t.stateNode,e.stateNode),!_x(e));)e=e.return}function _x(t){return t.tag===5||t.tag===3||t.tag===27}function bx(t){return t&&t.tag===7&&t.stateNode!==null}function c0(t){var e=t.type,a=t.memoizedProps,n=t.stateNode;try{e:switch(e){case"button":case"input":case"select":case"textarea":a.autoFocus&&n.focus();break e;case"img":a.src?n.src=a.src:a.srcSet&&(n.srcset=a.srcSet)}}catch(i){It(t,t.return,i)}}function gg(t,e,a){try{var n=t.stateNode;s2(n,t.type,a,e),n[on]=e}catch(i){It(t,t.return,i)}}function FS(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Qs(t.type)||t.tag===4}function xg(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||FS(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Qs(t.type)||t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function d0(t,e,a,n){var i=t.tag;if(i===5||i===6)i=t.stateNode,e?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(i,e):(e=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,e.appendChild(i),a=a._reactRootContainer,a!=null||e.onclick!==null||(e.onclick=vi)),zf(t,n),bt=!0;else if(i!==4&&(i===27&&(zf(t,n),n=null,Qs(t.type)&&(a=t.stateNode,e=null)),t=t.child,t!==null))for(d0(t,e,a,n),t=t.sibling;t!==null;)d0(t,e,a,n),t=t.sibling}function kf(t,e,a,n){var i=t.tag;if(i===5||i===6)i=t.stateNode,e?a.insertBefore(i,e):a.appendChild(i),zf(t,n),bt=!0;else if(i!==4&&(i===27&&(zf(t,n),n=null,Qs(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(kf(t,e,a,n),t=t.sibling;t!==null;)kf(t,e,a,n),t=t.sibling}function zS(t){var e=t.stateNode,a=t.memoizedProps;try{for(var n=t.type,i=e.attributes;i.length;)e.removeAttributeNode(i[0]);Pa(e,n,a),e[Ea]=t,e[on]=a}catch(s){It(t,t.return,s)}}var Hf=!1,xn=null;function db(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Hf=!0)}var gi=null;function fb(){var t=gi;return gi=null,t}var an=0;function _l(t,e,a,n,i){return an=0,kS(t.child,e,a,n,i)}function kS(t,e,a,n,i){for(var s=!1;t!==null;){if(t.tag===5){var r=t.stateNode;if(n!==null){var o=R0(r);n.push(o),o.view&&(s=!0)}else s||R0(r).view&&(s=!0);Hf=!0,wM(r,an===0?e:e+"_"+an,a),an++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&i||kS(t.child,e,a,n,i)&&(s=!0));t=t.sibling}return s}function Mi(t,e){for(;t!==null;)t.tag===5?CM(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||Mi(t.child,e)),t=t.sibling}function hf(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(hf(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(Me(544));var a=e.name;e=as(e.default,e.share),e!=="none"&&(_l(t,a,e,null,!1)||Mi(t.child,!1))}t=t.sibling}}function f0(t,e){if(t.tag===30){var a=t.stateNode,n=t.memoizedProps,i=Ji(n,a),s=as(n.default,a.paired?n.share:n.enter);s!=="none"?_l(t,i,s,null,!1)?(hf(t),a.paired||e||ul(t,n.onEnter)):Mi(t.child,!1):hf(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)f0(t,e),t=t.sibling;else hf(t)}function h0(t){if(xn!==null&&xn.size!==0){var e=xn;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,n=a.name;if(n!=null&&n!=="auto"){var i=e.get(n);if(i!==void 0){var s=as(a.default,a.share);if(s!=="none"&&(_l(t,n,s,null,!1)?(s=t.stateNode,i.paired=s,s.paired=i,ul(t,a.onShare)):Mi(t.child,!1)),e.delete(n),e.size===0)break}}}h0(t)}t=t.sibling}}}function p0(t){if(t.tag===30){var e=t.memoizedProps,a=Ji(e,t.stateNode),n=xn!==null?xn.get(a):void 0,i=as(e.default,n!==void 0?e.share:e.exit);i!=="none"&&(_l(t,a,i,null,!1)?n!==void 0?(i=t.stateNode,n.paired=i,i.paired=n,xn.delete(a),ul(t,e.onShare)):ul(t,e.onExit):Mi(t.child,!1)),xn!==null&&h0(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)p0(t),t=t.sibling;else xn!==null&&h0(t)}function HS(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,a=Ji(e,t.stateNode);e=as(e.default,e.update),t.flags&=-5,e!=="none"&&_l(t,a,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&HS(t);t=t.sibling}}function m0(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,Mi(t.child,!1))}m0(t)}t=t.sibling}}function pf(t){if(t.tag===30)t.stateNode.paired=null,Mi(t.child,!1),m0(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)pf(t),t=t.sibling;else m0(t)}function VS(t){for(t=t.child;t!==null;)t.tag===30?Mi(t.child,!1):(t.subtreeFlags&33554432)!==0&&VS(t),t=t.sibling}function Sx(t,e,a,n,i,s,r){for(var o=!1;e!==null;){if(e.tag===5){var l=e.stateNode;if(s!==null&&an<s.length){var u=s[an],d=R0(l);(u.view||d.view)&&(o=!0);var h;if(h=(t.flags&4)===0)if(d.clip)h=!0;else{h=u.rect;var f=d.rect;h=h.y!==f.y||h.x!==f.x||h.height!==f.height||h.width!==f.width}h&&(t.flags|=4),d.abs?d=!u.abs:(u=u.rect,d=d.rect,d=u.height!==d.height||u.width!==d.width),d&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&wM(l,an===0?a:a+"_"+an,i),o&&(t.flags&4)!==0||(gi===null&&(gi=[]),gi.push(l,an===0?n:n+"_"+an,e.memoizedProps)),an++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&r?t.flags|=e.flags&32:Sx(t,e.child,a,n,i,s,r)&&(o=!0));e=e.sibling}return o}function GS(t,e){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,n=t.stateNode,i=Ji(a,n),s=as(a.default,a.update);if(e){n=n.clones;var r=n===null?null:n.map(d2)}else r=t.memoizedState,t.memoizedState=null;n=t;var o=t.child;an=0,i=Sx(n,o,i,i,s,r,!1),(t.flags&4)!==0&&i&&(e||ul(t,a.onUpdate))}else(t.subtreeFlags&33554432)!==0&&GS(t,e);t=t.sibling}}var ba=!1,Tt=!1,fi=!1,vg=!1,hb=typeof WeakSet=="function"?WeakSet:Set,Sa=null,hi=!1,Tu=!1,Vf=!1,g0=!1;function OE(t,e,a){if(t=t.containerInfo,A0=ml,t=A1(t),Z0(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var s=i.anchorOffset,r=i.focusNode;i=i.focusOffset;try{n.nodeType,r.nodeType}catch{n=null;break e}var o=0,l=-1,u=-1,d=0,h=0,f=t,p=null;t:for(;;){for(var x;f!==n||s!==0&&f.nodeType!==3||(l=o+s),f!==r||i!==0&&f.nodeType!==3||(u=o+i),f.nodeType===3&&(o+=f.nodeValue.length),(x=f.firstChild)!==null;)p=f,f=x;for(;;){if(f===t)break t;if(p===n&&++d===s&&(l=o),p===r&&++h===i&&(u=o),(x=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=x}n=l===-1||u===-1?null:{start:l,end:u}}else n=null}n=n||{start:0,end:0}}else n=null;for(E0={focusedElem:t,selectionRange:n},ml=!1,a=(a&335544064)===a,Sa=e,e=a?9270:1024;Sa!==null;){if(t=Sa,a&&(n=t.deletions,n!==null))for(s=0;s<n.length;s++)a&&p0(n[s]);if(t.alternate===null&&(t.flags&2)!==0)a&&db(t),Kd(a);else{if(t.tag===22){if(n=t.alternate,t.memoizedState!==null){n!==null&&n.memoizedState===null&&a&&p0(n),Kd(a);continue}else if(n!==null&&n.memoizedState!==null){a&&db(t),Kd(a);continue}}n=t.child,(t.subtreeFlags&e)!==0&&n!==null?(n.return=t,Sa=n):(a&&HS(t),Kd(a))}}xn=null}function Kd(t){for(;Sa!==null;){var e=Sa,a=t,n=e.alternate,i=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((i&1024)!==0&&n!==null){a=void 0,i=n.memoizedProps,n=n.memoizedState;var s=e.stateNode;try{var r=Yr(e.type,i);a=s.getSnapshotBeforeUpdate(r,n),s.__reactInternalSnapshotBeforeUpdate=a}catch(o){It(e,e.return,o)}}break;case 3:if((i&1024)!==0){if(n=e.stateNode.containerInfo,a=n.nodeType,a===9)D0(n);else if(a===1)switch(n.nodeName){case"HEAD":case"HTML":case"BODY":D0(n);break;default:n.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&n!==null&&(a=Ji(n.memoizedProps,n.stateNode),i=e.memoizedProps,i=as(i.default,i.update),i!=="none"&&_l(n,a,i,n.memoizedState=[],!0));break;default:if((i&1024)!==0)throw Error(Me(163))}if(n=e.sibling,n!==null){n.return=e.return,Sa=n;break}Sa=e.return}}function qS(t,e,a){var n=a.flags;switch(a.tag){case 0:case 11:case 15:pi(t,a),n&4&&cc(5,a);break;case 1:if(pi(t,a),n&4)if(t=a.stateNode,e===null)try{t.componentDidMount()}catch(r){It(a,a.return,r)}else{var i=Yr(a.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(i,e,t.__reactInternalSnapshotBeforeUpdate)}catch(r){It(a,a.return,r)}}n&64&&OS(a),n&512&&mi(a,a.return);break;case 3:if(pi(t,a),n&64&&(t=a.updateQueue,t!==null)){if(e=null,a.child!==null)switch(a.child.tag){case 27:case 5:e=a.child.stateNode;break;case 1:e=a.child.stateNode}try{W1(t,e)}catch(r){It(a,a.return,r)}}break;case 27:e===null&&n&4&&zS(a);case 26:case 5:pi(t,a),e===null&&n&4&&c0(a),n&512&&mi(a,a.return);break;case 12:pi(t,a);break;case 31:pi(t,a),n&4&&ZS(t,a);break;case 13:pi(t,a),n&4&&KS(t,a),n&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=ZE.bind(null,a),L2(t,a))));break;case 22:if(n=a.memoizedState!==null||ba,!n){var s=e!==null&&e.memoizedState!==null||Tt;e=ba,i=Tt,ba=n,(Tt=s)&&!i?(n=2,(a.subtreeFlags&8772)!==0&&(n|=1),Xn(t,a,n)):pi(t,a),ba=e,Tt=i}break;case 30:pi(t,a),n&512&&mi(a,a.return);break;case 7:n&512&&mi(a,a.return);default:pi(t,a)}}function x0(t,e){for(t=t.child;t!==null;)XS(t,e),t=t.sibling}function XS(t,e){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(e){var n=a.style;typeof n.setProperty=="function"?n.setProperty("display","none","important"):n.display="none"}else{var i=t.stateNode,s=t.memoizedProps.style,r=s!=null&&s.hasOwnProperty("display")?s.display:null;i.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(l){It(t,t.return,l)}v0(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,bt=!0}catch(l){It(t,t.return,l)}break;case 18:try{var o=t.stateNode;e?Eb(o,!0):Eb(t.stateNode,!1)}catch(l){It(t,t.return,l)}break;case 22:case 23:t.memoizedState===null&&x0(t,e);break;default:x0(t,e)}}function v0(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){e:{var a=t,n=e;switch(a.tag){case 4:XS(a,n);break e;case 22:a.memoizedState===null&&v0(a,n);break e;default:v0(a,n)}}t=t.sibling}}function WS(t){var e=t.alternate;e!==null&&(t.alternate=null,WS(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&jf(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Qt=null,en=!1;function qn(t,e,a){for(a=a.child;a!==null;)YS(t,e,a),a=a.sibling}function YS(t,e,a){if(_n&&typeof _n.onCommitFiberUnmount=="function")try{_n.onCommitFiberUnmount(nc,a)}catch{}switch(a.tag){case 26:Tt||Aa(a,e),qn(t,e,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Tt&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Tt||Aa(a,e),Ou(a);var n=Qt,i=en;Qs(a.type)&&(Qt=a.stateNode,en=!1),qn(t,e,a),UM(a.stateNode,a.type,a.memoizedProps),Qt=n,en=i;break;case 5:Tt||Aa(a,e),Ou(a);case 6:if(a.tag===6&&Ou(a),n=Qt,i=en,Qt=null,qn(t,e,a),Qt=n,en=i,Qt!==null)if(en)try{(Qt.nodeType===9?Qt.body:Qt.nodeName==="HTML"?Qt.ownerDocument.body:Qt).removeChild(a.stateNode),bt=!0}catch(s){It(a,e,s)}else try{Qt.removeChild(a.stateNode),bt=!0}catch(s){It(a,e,s)}break;case 18:Qt!==null&&(en?(t=Qt,Ab(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),gl(t)):Ab(Qt,a.stateNode));break;case 4:n=Qt,i=en,Qt=a.stateNode.containerInfo,en=!0,qn(t,e,a),Qt=n,en=i;break;case 0:case 11:case 14:case 15:Zs(2,a,e),Tt||Zs(4,a,e),qn(t,e,a);break;case 1:Tt||(Aa(a,e),n=a.stateNode,typeof n.componentWillUnmount=="function"&&BS(a,e,n)),qn(t,e,a);break;case 21:qn(t,e,a);break;case 22:Tt=(n=Tt)||a.memoizedState!==null,qn(t,e,a),Tt=n;break;case 30:Aa(a,e),qn(t,e,a);break;case 7:Tt||Aa(a,e),qn(t,e,a);break;default:qn(t,e,a)}}function ZS(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{gl(t)}catch(a){It(e,e.return,a)}}}function KS(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{gl(t)}catch(a){It(e,e.return,a)}}function BE(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new hb),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new hb),e;default:throw Error(Me(435,t.tag))}}function Jd(t,e){var a=BE(t);e.forEach(function(n){if(!a.has(n)){a.add(n);var i=KE.bind(null,t,n);n.then(i,i)}})}function Za(t,e,a){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i],r=t,o=e,l=o;e:for(;l!==null;){switch(l.tag){case 27:if(Qs(l.type)){Qt=l.stateNode,en=!1;break e}break;case 5:Qt=l.stateNode,en=!1;break e;case 3:case 4:Qt=l.stateNode.containerInfo,en=!0;break e}l=l.return}if(Qt===null)throw Error(Me(160));YS(r,o,s),Qt=null,en=!1,r=s.alternate,r!==null&&(r.return=null),s.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)JS(e,t,a),e=e.sibling}var Wn=null;function JS(t,e,a){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(i&4&&(n=t.updateQueue,n=n!==null?n.events:null,n!==null))for(var s=0;s<n.length;s++){var r=n[s];r.ref.impl=r.nextImpl}Za(e,t,a),Ka(t),i&4&&(Zs(3,t,t.return),cc(3,t),Zs(5,t,t.return));break;case 1:Za(e,t,a),Ka(t),i&512&&(Tt||n===null||Aa(n,n.return)),i&64&&ba&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?e:a.concat(e))));break;case 26:if(s=Wn,Za(e,t,a),Ka(t),i&512&&(Tt||n===null||Aa(n,n.return)),i&4)if(i=n!==null?n.memoizedState:null,a=t.memoizedState,n===null)if(a===null)if(t.stateNode===null)if(ba)t.stateNode=MM(t.type,t.memoizedProps,e.containerInfo,t);else{e:{e=t.type,a=t.memoizedProps,i=s.ownerDocument||s;t:switch(e){case"title":n=i.getElementsByTagName("title")[0],(!n||n[rc]||n[Ea]||n.namespaceURI==="http://www.w3.org/2000/svg"||n.hasAttribute("itemprop"))&&(n=i.createElement(e),i.head.insertBefore(n,i.querySelector("head > title"))),Pa(n,e,a),n[Ea]=t,Ma(n),e=n;break e;case"link":if(s=Bb("link","href",i).get(e+(a.href||""))){for(r=0;r<s.length;r++)if(n=s[r],n.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&n.getAttribute("rel")===(a.rel==null?null:a.rel)&&n.getAttribute("title")===(a.title==null?null:a.title)&&n.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){s.splice(r,1);break t}}n=i.createElement(e),Pa(n,e,a),i.head.appendChild(n);break;case"meta":if(s=Bb("meta","content",i).get(e+(a.content||""))){for(r=0;r<s.length;r++)if(n=s[r],n.getAttribute("content")===(a.content==null?null:""+a.content)&&n.getAttribute("name")===(a.name==null?null:a.name)&&n.getAttribute("property")===(a.property==null?null:a.property)&&n.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&n.getAttribute("charset")===(a.charSet==null?null:a.charSet)){s.splice(r,1);break t}}n=i.createElement(e),Pa(n,e,a),i.head.appendChild(n);break;default:throw Error(Me(468,e))}n[Ea]=t,Ma(n),e=n}t.stateNode=e}else ba||N0(s,t.type,t.stateNode);else t.stateNode=Ob(s,a,t.memoizedProps);else i!==a?(i===null?(e=n.stateNode,e===null||Tt||e.parentNode.removeChild(e)):i.count--,a===null?ba||N0(s,t.type,t.stateNode):Ob(s,a,t.memoizedProps)):a===null&&t.stateNode!==null&&gg(t,t.memoizedProps,n.memoizedProps);break;case 27:Za(e,t,a),Ka(t),i&512&&(Tt||n===null||Aa(n,n.return)),n!==null&&i&4&&gg(t,t.memoizedProps,n.memoizedProps);break;case 5:if(s=fi,fi=!1,Za(e,t,a),fi=s,Ka(t),i&512&&(Tt||n===null||Aa(n,n.return)),t.flags&32){e=t.stateNode;try{rl(e,""),bt=!0}catch(d){It(t,t.return,d)}}i&4&&t.stateNode!=null&&(e=t.memoizedProps,gg(t,e,n!==null?n.memoizedProps:e)),i&1024&&(vg=!0);break;case 6:if(Za(e,t,a),Ka(t),i&4){if(t.stateNode===null)throw Error(Me(162));e=t.memoizedProps,a=t.stateNode;try{a.nodeValue=e,bt=!0}catch(d){It(t,t.return,d)}}break;case 3:if(bt=!1,vf=null,s=Wn,Wn=ju(e.containerInfo),Za(e,t,a),Wn=s,Ka(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{gl(e.containerInfo)}catch(d){It(t,t.return,d)}vg&&(vg=!1,QS(t)),bt=!1;break;case 4:i=fi,fi=ba,n=y_(),s=Wn,Wn=ju(t.stateNode.containerInfo),Za(e,t,a),Ka(t),Wn=s,bt&&Tu&&(Vf=!0),bt=n,fi=i;break;case 12:Za(e,t,a),Ka(t);break;case 31:Za(e,t,a),Ka(t),i&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Jd(t,e)));break;case 13:Za(e,t,a),Ka(t),t.child.flags&8192&&t.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(dh=yn()),i&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Jd(t,e)));break;case 22:s=t.memoizedState!==null,r=n!==null&&n.memoizedState!==null;var o=ba,l=Tt,u=fi;ba=o||s,fi=u||s,Tt=l||r,Za(e,t,a),Tt=l,fi=u,ba=o,Ka(t),i&8192&&(e=t.stateNode,e._visibility=s?e._visibility&-2:e._visibility|1,!s||n===null||r||ba||Tt||(e=r||Tt,a=ba,n=Tt,ba=s||ba,Tt=e,Cs(t,2),ba=a,Tt=n),!s&&fi||x0(t,s)),i&4&&(e=t.updateQueue,e!==null&&(a=e.retryQueue,a!==null&&(e.retryQueue=null,Jd(t,a))));break;case 19:Za(e,t,a),Ka(t),i&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,Jd(t,e)));break;case 30:i&512&&(Tt||n===null||Aa(n,n.return)),i=y_(),s=Tu,r=(a&335544064)===a,o=t.memoizedProps,Tu=r&&as(o.default,o.update)!=="none",Za(e,t,a),Ka(t),r&&n!==null&&bt&&(t.flags|=4),Tu=s,bt=i;break;case 21:break;case 7:i&512&&(Tt||n===null||Aa(n,n.return)),n&&n.stateNode!==null&&(n.stateNode._fragmentFiber=t);default:Za(e,t,a),Ka(t)}}function Ka(t){var e=t.flags;if(e&2){try{for(var a,n=t.return;n!==null;){if(FS(n)){a=n;break}n=n.return}n=null;for(var i=t.return;i!==null;){if(bx(i)){var s=i.stateNode;n===null?n=[s]:n.push(s)}if(_x(i))break;i=i.return}var r=n;if(a==null)throw Error(Me(160));switch(a.tag){case 27:var o=a.stateNode,l=xg(t);kf(t,l,o,r);break;case 5:var u=a.stateNode;a.flags&32&&(rl(u,""),a.flags&=-33);var d=xg(t);kf(t,d,u,r);break;case 3:case 4:var h=a.stateNode.containerInfo,f=xg(t);d0(t,f,h,r);break;default:throw Error(Me(161))}}catch(p){It(t,t.return,p)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function QS(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;QS(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,ml=!0,e.reset(),ml=!1),t=t.sibling}}function Do(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)jS(e,t),e=e.sibling;else GS(e,!1)}function jS(t,e){var a=t.alternate;if(a===null)f0(t,!1);else switch(t.tag){case 3:if(g0=hi=!1,fb(),Do(e,t),!hi&&!Vf){if(t=gi,t!==null)for(var n=0;n<t.length;n+=3){a=t[n];var i=t[n+1];CM(a,t[n+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+i+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),g0=!0}gi=null;break;case 5:Do(e,t);break;case 4:n=hi,hi=!1,Do(e,t),hi&&(Vf=!0),hi=n;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?f0(t,!1):Do(e,t));break;case 30:n=hi,i=fb(),hi=!1,Do(e,t),hi&&(t.flags|=4);var s=t.memoizedProps,r=t.stateNode;e=Ji(s,r),r=Ji(a.memoizedProps,r);var o=as(s.default,s.update);o==="none"?e=!1:(s=a.memoizedState,a.memoizedState=null,a=t.child,an=0,e=Sx(t,a,e,r,o,s,!0),an!==(s===null?0:s.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(ul(t,t.memoizedProps.onUpdate),gi=i):i!==null&&(i.push.apply(i,gi),gi=i),hi=(t.flags&32)!==0?!0:n;break;default:Do(e,t)}}function pi(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)qS(t,e.alternate,e),e=e.sibling}function Cs(t,e){for(t=t.child;t!==null;){var a=t,n=e;switch(a.tag){case 0:case 11:case 14:case 15:Zs(4,a,a.return),Cs(a,n);break;case 1:Aa(a,a.return);var i=a.stateNode;typeof i.componentWillUnmount=="function"&&BS(a,a.return,i),Cs(a,n);break;case 27:(n&2)!==0&&UM(a.stateNode,a.type,a.memoizedProps);case 5:Aa(a,a.return),a.tag!==5&&a.tag!==27||Ou(a),Cs(a,n);break;case 6:Ou(a);break;case 26:Aa(a,a.return),i=a.stateNode,a.memoizedState!==null||i===null||Tt||i.parentNode.removeChild(i),Cs(a,n);break;case 22:a.memoizedState===null&&Cs(a,n);break;case 30:Aa(a,a.return),Cs(a,n);break;case 7:Aa(a,a.return);default:Cs(a,n)}t=t.sibling}}function Xn(t,e,a){for(a=(e.subtreeFlags&8772)!==0?a:a&-2,e=e.child;e!==null;){var n=e.alternate,i=t,s=e,r=s.flags,o=(a&1)!==0;switch(s.tag){case 0:case 11:case 15:Xn(i,s,a),cc(4,s);break;case 1:if(Xn(i,s,a),n=s,i=n.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(d){It(n,n.return,d)}if(n=s,i=n.updateQueue,i!==null){var l=n.stateNode;try{var u=i.shared.hiddenCallbacks;if(u!==null)for(i.shared.hiddenCallbacks=null,i=0;i<u.length;i++)X1(u[i],l)}catch(d){It(n,n.return,d)}}o&&r&64&&OS(s),mi(s,s.return);break;case 27:(a&2)!==0&&zS(s);case 5:s.tag!==5&&s.tag!==27||cb(s),Xn(i,s,a),o&&n===null&&r&4&&c0(s),mi(s,s.return);break;case 6:cb(s);break;case 26:l=s.stateNode,s.memoizedState!==null||l===null||ba||N0(ju(l.ownerDocument),s.type,l),Xn(i,s,a),o&&n===null&&r&4&&c0(s),mi(s,s.return);break;case 12:Xn(i,s,a);break;case 31:Xn(i,s,a),o&&r&4&&ZS(i,s);break;case 13:Xn(i,s,a),o&&r&4&&KS(i,s);break;case 22:s.memoizedState===null&&Xn(i,s,a),mi(s,s.return);break;case 30:Xn(i,s,a),mi(s,s.return);break;case 7:mi(s,s.return);default:Xn(i,s,a)}e=e.sibling}}function Mx(t,e){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&lc(a))}function wx(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&lc(t))}function Rn(t,e,a,n){var i=(a&335544064)===a;if(e.subtreeFlags&(i?10262:10256))for(e=e.child;e!==null;)$S(t,e,a,n),e=e.sibling;else i&&VS(e)}function $S(t,e,a,n){var i=(a&335544064)===a;i&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&pf(e);var s=e.flags;switch(e.tag){case 0:case 11:case 15:Rn(t,e,a,n),s&2048&&cc(9,e);break;case 1:Rn(t,e,a,n);break;case 3:Rn(t,e,a,n),i&&g0&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),s&2048&&(s=null,e.alternate!==null&&(s=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==s&&(e.refCount++,s!=null&&lc(s)));break;case 12:if(s&2048){Rn(t,e,a,n),s=e.stateNode;try{var r=e.memoizedProps,o=r.id,l=r.onPostCommit;typeof l=="function"&&l(o,e.alternate===null?"mount":"update",s.passiveEffectDuration,-0)}catch(u){It(e,e.return,u)}}else Rn(t,e,a,n);break;case 31:Rn(t,e,a,n);break;case 13:Rn(t,e,a,n);break;case 23:break;case 22:r=e.stateNode,o=e.alternate,e.memoizedState!==null?(i&&o!==null&&o.memoizedState===null&&pf(o),r._visibility&2?Rn(t,e,a,n):Bu(t,e)):(i&&o!==null&&o.memoizedState!==null&&pf(e),r._visibility&2?Rn(t,e,a,n):(r._visibility|=2,Uo(t,e,a,n,(e.subtreeFlags&10256)!==0||!1))),s&2048&&Mx(o,e);break;case 24:Rn(t,e,a,n),s&2048&&wx(e.alternate,e);break;case 30:i&&(s=e.alternate,s!==null&&(Mi(s.child,!0),Mi(e.child,!0))),Rn(t,e,a,n);break;default:Rn(t,e,a,n)}}function Uo(t,e,a,n,i){for(i=i&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var s=t,r=e,o=a,l=n,u=r.flags;switch(r.tag){case 0:case 11:case 15:Uo(s,r,o,l,i),cc(8,r);break;case 23:break;case 22:var d=r.stateNode;r.memoizedState!==null?d._visibility&2?Uo(s,r,o,l,i):Bu(s,r):(d._visibility|=2,Uo(s,r,o,l,i)),i&&u&2048&&Mx(r.alternate,r);break;case 24:Uo(s,r,o,l,i),i&&u&2048&&wx(r.alternate,r);break;default:Uo(s,r,o,l,i)}e=e.sibling}}function Bu(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var a=t,n=e,i=n.flags;switch(n.tag){case 22:Bu(a,n),i&2048&&Mx(n.alternate,n);break;case 24:Bu(a,n),i&2048&&wx(n.alternate,n);break;default:Bu(a,n)}e=e.sibling}}var Pr=8192;function Ir(t,e,a){if(t.subtreeFlags&Pr)for(t=t.child;t!==null;)eM(t,e,a),t=t.sibling}function eM(t,e,a){switch(t.tag){case 26:Ir(t,e,a),t.flags&Pr&&(t.memoizedState!==null?H2(a,Wn,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&zb(a,t)));break;case 5:Ir(t,e,a),t.flags&Pr&&(t=t.stateNode,(e&335544128)===e&&zb(a,t));break;case 3:case 4:var n=Wn;Wn=ju(t.stateNode.containerInfo),Ir(t,e,a),Wn=n;break;case 22:t.memoizedState===null&&(n=t.alternate,n!==null&&n.memoizedState!==null?(n=Pr,Pr=16777216,Ir(t,e,a),Pr=n):Ir(t,e,a));break;case 30:if((t.flags&Pr)!==0&&(n=t.memoizedProps.name,n!=null&&n!=="auto")){var i=t.stateNode;i.paired=null,xn===null&&(xn=new Map),xn.set(n,i)}Ir(t,e,a);break;default:Ir(t,e,a)}}function tM(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function yu(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];Sa=n,nM(n,t)}tM(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)aM(t),t=t.sibling}function aM(t){switch(t.tag){case 0:case 11:case 15:yu(t),t.flags&2048&&Zs(9,t,t.return);break;case 3:yu(t);break;case 12:yu(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,mf(t)):yu(t);break;default:yu(t)}}function mf(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var a=0;a<e.length;a++){var n=e[a];Sa=n,nM(n,t)}tM(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:Zs(8,e,e.return),mf(e);break;case 22:a=e.stateNode,a._visibility&2&&(a._visibility&=-3,mf(e));break;default:mf(e)}t=t.sibling}}function nM(t,e){for(;Sa!==null;){var a=Sa;switch(a.tag){case 0:case 11:case 15:Zs(8,a,e);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var n=a.memoizedState.cachePool.pool;n!=null&&n.refCount++}break;case 24:lc(a.memoizedState.cache)}if(n=a.child,n!==null)n.return=a,Sa=n;else e:for(a=t;Sa!==null;){n=Sa;var i=n.sibling,s=n.return;if(WS(n),n===a){Sa=null;break e}if(i!==null){i.return=s,Sa=i;break e}Sa=s}}}var FE={getCacheForType:function(t){var e=Ia(da),a=e.data.get(t);return a===void 0&&(a=t(),e.data.set(t,a)),a},cacheSignal:function(){return Ia(da).controller.signal}},zE=typeof WeakMap=="function"?WeakMap:Map,wt=0,Bt=null,ht=null,pt=0,At=0,pn=null,Ds=!1,bl=!1,Cx=!1,es=0,aa=0,Ks=0,kr=0,Gf=0,vn=0,ll=0,Fu=null,tn=null,y0=!1,dh=0,iM=0,qf=1/0,Xf=null,Hs=null,jt=0,Zn=null,Zr=null,Si=0,_0=0,b0=null,sM=null,tl=null,al=null,nl=null,zu=0,gf=null;function Sn(){return(wt&2)!==0&&pt!==0?pt&-pt:Qe.T!==null?Lx():u1()}function rM(){if(vn===0)if((pt&536870912)===0||lt){var t=Bd;Bd<<=1,(Bd&3932160)===0&&(Bd=262144),vn=t}else vn=536870912;return t=Ua.current,t!==null&&(t.flags|=32),vn}function ul(t,e){if(e!=null){var a=t.stateNode,n=a.ref;n===null&&(n=a.ref=LM(Ji(t.memoizedProps,a))),al===null&&(al=[]),al.push(e.bind(null,n))}}function sn(t,e,a){(t===Bt&&(At===2||At===9)||t.cancelPendingCommit!==null)&&(cl(t,0),Ps(t,pt,vn,!1)),sc(t,a),((wt&2)===0||t!==Bt)&&(t===Bt&&((wt&2)===0&&(kr|=a),aa===4&&Ps(t,pt,vn,!1)),Ci(t))}function oM(t,e,a){if((wt&6)!==0)throw Error(Me(327));var n=!a&&(e&127)===0&&(e&t.expiredLanes)===0||ic(t,e),i=n?VE(t,e):yg(t,e,!0),s=n;do{if(i===0){bl&&!n&&Ps(t,e,0,!1);break}else{if(a=t.current.alternate,s&&!kE(a)){i=yg(t,e,!1),s=!1;continue}if(i===2){if(s=e,t.errorRecoveryDisabledLanes&s)var r=0;else r=t.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){e=r;e:{var o=t;i=Fu;var l=o.current.memoizedState.isDehydrated;if(l&&(cl(o,r).flags|=256),r=yg(o,r,!1),r!==2&&r!==6){if(Cx&&!l){o.errorRecoveryDisabledLanes|=s,kr|=s,i=4;break e}s=tn,tn=i,s!==null&&(tn===null?tn=s:tn.push.apply(tn,s))}i=r}if(s=!1,i!==2)continue}}if(i===1){cl(t,0),Ps(t,e,0,!0);break}e:{switch(n=t,s=i,s){case 0:case 1:throw Error(Me(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:Ps(n,e,vn,!Ds);break e;case 2:tn=null;break;case 3:case 5:break;default:throw Error(Me(329))}if((e&62914560)===e&&(i=dh+300-yn(),10<i)){if(Ps(n,e,vn,!Ds),Qf(n,0,!0)!==0)break e;Si=e,n.timeoutHandle=Ex(pb.bind(null,n,a,tn,Xf,y0,e,vn,kr,ll,Ds,s,"Throttled",-0,0),i);break e}pb(n,a,tn,Xf,y0,e,vn,kr,ll,Ds,s,null,-0,0)}}break}while(!0);Ci(t)}function pb(t,e,a,n,i,s,r,o,l,u,d,h,f,p){t.timeoutHandle=-1;var x=e.subtreeFlags,_=(s&335544064)===s;if(h=null,(_||x&8192||(x&16785408)===16785408)&&(h={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:vi},xn=null,eM(e,s,h),_&&(x=h,_=t.containerInfo,_=(_.nodeType===9?_:_.ownerDocument).__reactViewTransition,_!=null&&(x.count++,x.waitingForViewTransition=!0,x=$u.bind(x),_.finished.then(x,x))),x=(s&62914560)===s?dh-yn():(s&4194048)===s?iM-yn():0,x=V2(h,x),x!==null)){Si=s,t.cancelPendingCommit=x(gb.bind(null,t,e,s,a,n,i,r,o,l,u,d,h,null,f,p)),Ps(t,s,r,!u);return}gb(t,e,s,a,n,i,r,o,l,u,d,h)}function kE(t){for(var e=t;;){var a=e.tag;if((a===0||a===11||a===15)&&e.flags&16384&&(a=e.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var n=0;n<a.length;n++){var i=a[n],s=i.getSnapshot;i=i.value;try{if(!Mn(s(),i))return!1}catch{return!1}}if(a=e.child,e.subtreeFlags&16384&&a!==null)a.return=e,e=a;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ps(t,e,a,n){e=i1(t,e),e&=~Gf,e&=~kr,t.suspendedLanes|=e,t.pingedLanes&=~e,n&&(t.warmLanes|=e),n=t.expirationTimes;for(var i=e;0<i;){var s=31-bn(i),r=1<<s;n[s]=-1,i&=~r}a!==0&&r1(t,a,e)}function fh(){return(wt&6)===0?(dc(0,!1),!1):!0}function Tx(){if(ht!==null){if(At===0)var t=ht.return;else t=ht,Wi=$r=null,ux(t),jo=null,Wu=0,t=ht;for(;t!==null;)NS(t.alternate,t),t=t.return;ht=null}}function cl(t,e){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,l2(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),Si=0,Tx(),Bt=t,ht=a=Yi(t.current,null),pt=e,At=0,pn=null,Ds=!1,bl=ic(t,e),Cx=!1,ll=vn=Gf=kr=Ks=aa=0,tn=Fu=null,y0=!1,es=i1(t,e),ah(),a}function lM(t,e){it=null,Qe.H=Bf,e===yl||e===sh?(e=H_(),At=3):e===tx?(e=H_(),At=4):At=e===xx?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,pn=e,ht===null&&(aa=1,Ff(t,On(e,t.current)))}function uM(){var t=Ua.current;return t===null?!0:(pt&4194048)===pt?Va===null:(pt&62914560)===pt||(pt&536870912)!==0?t===Va:!1}function cM(){var t=Qe.H;return Qe.H=Bf,t===null?Bf:t}function dM(){var t=Qe.A;return Qe.A=FE,t}function Wf(){aa=4,Ds||(pt&4194048)!==pt&&Ua.current!==null||(bl=!0),(Ks&134217727)===0&&(kr&134217727)===0||Bt===null||Ps(Bt,pt,vn,!1)}function yg(t,e,a){var n=wt;wt|=2;var i=cM(),s=dM();(Bt!==t||pt!==e)&&(Xf=null,cl(t,e)),e=!1;var r=aa;e:do try{if(At!==0&&ht!==null){var o=ht,l=pn;switch(At){case 8:Tx(),r=6;break e;case 3:case 2:case 9:case 6:Ua.current===null&&(e=!0);var u=At;if(At=0,pn=null,Yo(t,o,l,u),a&&bl){r=0;break e}break;default:u=At,At=0,pn=null,Yo(t,o,l,u)}}HE(),r=aa;break}catch(d){lM(t,d)}while(!0);return e&&t.shellSuspendCounter++,Wi=$r=null,wt=n,Qe.H=i,Qe.A=s,ht===null&&(Bt=null,pt=0,ah()),r}function HE(){for(;ht!==null;)fM(ht)}function VE(t,e){var a=wt;wt|=2;var n=cM(),i=dM();Bt!==t||pt!==e?(Xf=null,qf=yn()+500,cl(t,e)):bl=ic(t,e);e:do try{if(At!==0&&ht!==null){e=ht;var s=pn;t:switch(At){case 1:At=0,pn=null,Yo(t,e,s,1);break;case 2:case 9:if(k_(s)){At=0,pn=null,mb(e);break}e=function(){At!==2&&At!==9||Bt!==t||(At=7),Ci(t)},s.then(e,e);break e;case 3:At=7;break e;case 4:At=5;break e;case 7:k_(s)?(At=0,pn=null,mb(e)):(At=0,pn=null,Yo(t,e,s,7));break;case 5:var r=null;switch(ht.tag){case 26:r=ht.memoizedState;case 5:case 27:var o=ht;if(r?BM(r):o.stateNode.complete){At=0,pn=null;var l=o.sibling;if(l!==null)ht=l;else{var u=o.return;u!==null?(ht=u,hh(u)):ht=null}break t}}At=0,pn=null,Yo(t,e,s,5);break;case 6:At=0,pn=null,Yo(t,e,s,6);break;case 8:Tx(),aa=6;break e;default:throw Error(Me(462))}}GE();break}catch(d){lM(t,d)}while(!0);return Wi=$r=null,Qe.H=n,Qe.A=i,wt=a,ht!==null?0:(Bt=null,pt=0,ah(),aa)}function GE(){for(;ht!==null&&!rA();)fM(ht)}function fM(t){var e=US(t.alternate,t,es);t.memoizedProps=t.pendingProps,e===null?hh(t):ht=e}function mb(t){var e=t,a=e.alternate;switch(e.tag){case 15:case 0:e=nb(a,e,e.pendingProps,e.type,void 0,pt);break;case 11:e=nb(a,e,e.pendingProps,e.type.render,e.ref,pt);break;case 5:ux(e);var n=e;n===wa&&(lt?(If(n),n.tag===5&&n.stateNode!=null&&(Vt=n.stateNode)):(If(n),lt=!0));default:NS(a,e),e=ht=O1(e,es),e=US(a,e,es)}t.memoizedProps=t.pendingProps,e===null?hh(t):ht=e}function Yo(t,e,a,n){Wi=$r=null,ux(e),jo=null,Wu=0;var i=e.return;try{if(IE(t,i,e,a,pt)){aa=1,Ff(t,On(a,t.current)),ht=null;return}}catch(s){if(i!==null)throw ht=i,s;aa=1,Ff(t,On(a,t.current)),ht=null;return}e.flags&32768?(lt||n===1?t=!0:bl||(pt&536870912)!==0?t=!1:(Ds=t=!0,(n===2||n===9||n===3||n===6)&&(n=Ua.current,n!==null&&n.tag===13&&(n.flags|=16384))),hM(e,t)):hh(e)}function hh(t){var e=t;do{if((e.flags&32768)!==0){hM(e,Ds);return}t=e.return;var a=UE(e.alternate,e,es);if(a!==null){ht=a;return}if(e=e.sibling,e!==null){ht=e;return}ht=e=t}while(e!==null);aa===0&&(aa=5)}function hM(t,e){do{var a=NE(t.alternate,t);if(a!==null){a.flags&=32767,ht=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!e&&(t=t.sibling,t!==null)){ht=t;return}ht=t=a}while(t!==null);aa=6,ht=null}function gb(t,e,a,n,i,s,r,o,l,u,d,h){t.cancelPendingCommit=null;do ph();while(jt!==0);if((wt&6)!==0)throw Error(Me(327));if(e!==null){if(e===t.current)throw Error(Me(177));t===Bt&&(ht=Bt=null,pt=0),Zr=e,Zn=t,Si=a,b0=i,sM=n,qE(t,e,a,r,o,l,h)}}function qE(t,e,a,n,i,s,r){var o=e.lanes|e.childLanes;if(_0=o,o|=K0,gA(t,a,o,n,i,s),al=null,(a&335544064)===a?(nl=vE(t),n=10262):(nl=null,n=10256),(e.subtreeFlags&n)!==0||(e.flags&n)!==0?(t.callbackNode=null,t.callbackPriority=0,JE(Cf,function(){return C0(),null})):(t.callbackNode=null,t.callbackPriority=0),Hf=!1,n=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||n){n=Qe.T,Qe.T=null,i=Ct.p,Ct.p=2,s=wt,wt|=4;try{OE(t,e,a)}finally{wt=s,Ct.p=i,Qe.T=n}}jt=1,Hf?tl=p2(r,t.containerInfo,nl,S0,M0,WE,w0,C0,XE,null,null):(S0(),M0(),w0())}function XE(t){if(jt!==0){var e=Zn.onRecoverableError;e(t,{componentStack:null})}}function WE(){jt===3&&(jt=0,jS(Zr,Zn),jt=4)}function S0(){if(jt===1){jt=0;var t=Zn,e=Zr,a=Si,n=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||n){n=Qe.T,Qe.T=null;var i=Ct.p;Ct.p=2;var s=wt;wt|=4;try{Tu=Vf=!1,JS(e,t,a),a=E0;var r=A1(t.containerInfo),o=a.focusedElem,l=a.selectionRange;if(r!==o&&o&&o.ownerDocument&&L1(o.ownerDocument.documentElement,o)){if(l!==null&&Z0(o)){var u=l.start,d=l.end;if(d===void 0&&(d=u),"selectionStart"in o)o.selectionStart=u,o.selectionEnd=Math.min(d,o.value.length);else{var h=o.ownerDocument||document,f=h&&h.defaultView||window;if(f.getSelection){var p=f.getSelection(),x=o.textContent.length,_=Math.min(l.start,x),m=l.end===void 0?_:Math.min(l.end,x);!p.extend&&_>m&&(r=m,m=_,_=r);var c=D_(o,_),g=D_(o,m);if(c&&g&&(p.rangeCount!==1||p.anchorNode!==c.node||p.anchorOffset!==c.offset||p.focusNode!==g.node||p.focusOffset!==g.offset)){var v=h.createRange();v.setStart(c.node,c.offset),p.removeAllRanges(),_>m?(p.addRange(v),p.extend(g.node,g.offset)):(v.setEnd(g.node,g.offset),p.addRange(v))}}}}for(h=[],p=o;p=p.parentNode;)p.nodeType===1&&h.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<h.length;o++){var y=h[o];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}ml=!!A0,E0=A0=null}finally{wt=s,Ct.p=i,Qe.T=n}}t.current=e,jt=2}}function M0(){if(jt===2){jt=0;var t=Zn,e=Zr,a=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||a){a=Qe.T,Qe.T=null;var n=Ct.p;Ct.p=2;var i=wt;wt|=4;try{qS(t,e.alternate,e)}finally{wt=i,Ct.p=n,Qe.T=a}}jt=3}}function w0(){if(jt===4||jt===3){jt=0;var t=tl;tl=null,oA();var e=Zn,a=Zr,n=Si,i=sM,s=(n&335544064)===n?10262:10256;if((a.subtreeFlags&s)!==0||(a.flags&s)!==0?jt=5:(jt=0,Zr=Zn=null,pM(e,e.pendingLanes)),s=e.pendingLanes,s===0&&(Hs=null),V0(n),a=a.stateNode,_n&&typeof _n.onCommitFiberRoot=="function")try{_n.onCommitFiberRoot(nc,a,void 0,(a.current.flags&128)===128)}catch{}if(i!==null){a=Qe.T,s=Ct.p,Ct.p=2,Qe.T=null;try{for(var r=e.onRecoverableError,o=0;o<i.length;o++){var l=i[o];r(l.value,{componentStack:l.stack})}}finally{Qe.T=a,Ct.p=s}}if(i=al,r=nl,nl=null,i!==null&&(al=null,r===null&&(r=[]),t!==null))for(l=0;l<i.length;l++)a=(0,i[l])(r),a!==void 0&&t.finished.finally(a);(Si&3)!==0&&ph(),Ci(e),s=e.pendingLanes,(n&261930)!==0&&(s&42)!==0?e===gf?zu++:(zu=0,gf=e):(zu=0,gf=null),dc(0,!1)}}function pM(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,lc(e)))}function ph(){return tl!==null&&(tl.skipTransition(),tl=null),S0(),M0(),w0(),C0()}function C0(){if(jt!==5)return!1;var t=Zn,e=_0;_0=0;var a=V0(Si),n=Qe.T,i=Ct.p;try{Ct.p=32>a?32:a,Qe.T=null,a=b0,b0=null;var s=Zn,r=Si;if(jt=0,Zr=Zn=null,Si=0,(wt&6)!==0)throw Error(Me(331));var o=wt;if(wt|=4,aM(s.current),$S(s,s.current,r,a),wt=o,dc(0,!1),_n&&typeof _n.onPostCommitFiberRoot=="function")try{_n.onPostCommitFiberRoot(nc,s)}catch{}return!0}finally{Ct.p=i,Qe.T=n,pM(t,e)}}function xb(t,e,a){e=On(a,e),e=i0(t.stateNode,e,2),t=Fs(t,e,2),t!==null&&(sc(t,2),Ci(t))}function It(t,e,a){if(t.tag===3)xb(t,t,a);else for(;e!==null;){if(e.tag===3){xb(e,t,a);break}else if(e.tag===1){var n=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Hs===null||!Hs.has(n))){t=On(a,t),a=ES(2),n=Fs(e,a,2),n!==null&&(IS(a,n,e,t),sc(n,2),Ci(n));break}}e=e.return}}function _g(t,e,a){var n=t.pingCache;if(n===null){n=t.pingCache=new zE;var i=new Set;n.set(e,i)}else i=n.get(e),i===void 0&&(i=new Set,n.set(e,i));i.has(a)||(Cx=!0,i.add(a),t=YE.bind(null,t,e,a),e.then(t,t))}function YE(t,e,a){var n=t.pingCache;n!==null&&n.delete(e),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Bt===t&&(pt&a)===a&&((aa===4||aa===3&&(pt&62914560)===pt&&300>yn()-dh)&&(wt&2)===0?cl(t,0):Gf|=a,ll===pt&&(ll=0)),Ci(t)}function mM(t,e){e===0&&(e=s1()),t=jr(t,e),t!==null&&(sc(t,e),Ci(t))}function ZE(t){var e=t.memoizedState,a=0;e!==null&&(a=e.retryLane),mM(t,a)}function KE(t,e){var a=0;switch(t.tag){case 31:case 13:var n=t.stateNode,i=t.memoizedState;i!==null&&(a=i.retryLane);break;case 19:n=t.stateNode;break;case 22:n=t.stateNode._retryCache;break;default:throw Error(Me(314))}n!==null&&n.delete(e),mM(t,a)}function JE(t,e){return k0(t,e)}var dl=null,No=null,T0=!1,Yf=!1,bg=!1,Us=0;function Ci(t){t!==No&&t.next===null&&(No===null?dl=No=t:No=No.next=t),Yf=!0,T0||(T0=!0,jE())}function dc(t,e){if(!bg&&Yf){bg=!0;do for(var a=!1,n=dl;n!==null;){if(!e)if(t!==0){var i=n.pendingLanes;if(i===0)var s=0;else{var r=n.suspendedLanes,o=n.pingedLanes;s=(1<<31-bn(42|t)+1)-1,s&=i&~(r&~o),s=s&201326741?s&201326741|1:s?s|2:0}s!==0&&(a=!0,vb(n,s))}else s=pt,s=Qf(n,n===Bt?s:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),(s&3)===0||ic(n,s)||(a=!0,vb(n,s));n=n.next}while(a);bg=!1}}function QE(){gM()}function gM(){Yf=T0=!1;var t=0;Us!==0&&o2()&&(t=Us);for(var e=yn(),a=null,n=dl;n!==null;){var i=n.next,s=xM(n,e);s===0?(n.next=null,a===null?dl=i:a.next=i,i===null&&(No=a)):(a=n,(t!==0||(s&3)!==0)&&(Yf=!0)),n=i}jt!==0&&jt!==5||dc(t,!1),Us!==0&&(Us=0)}function xM(t,e){for(var a=t.suspendedLanes,n=t.pingedLanes,i=t.expirationTimes,s=t.pendingLanes&-62914561;0<s;){var r=31-bn(s),o=1<<r,l=i[r];l===-1?((o&a)===0||(o&n)!==0)&&(i[r]=mA(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}if(e=Bt,a=pt,a=Qf(t,t===e?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n=t.callbackNode,a===0||t===e&&(At===2||At===9)||t.cancelPendingCommit!==null)return n!==null&&n!==null&&$m(n),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||ic(t,a)){if(e=a&-a,e===t.callbackPriority)return e;switch(n!==null&&$m(n),V0(a)){case 2:case 8:a=a1;break;case 32:a=Cf;break;case 268435456:a=n1;break;default:a=Cf}return n=vM.bind(null,t),a=k0(a,n),t.callbackPriority=e,t.callbackNode=a,e}return n!==null&&n!==null&&$m(n),t.callbackPriority=2,t.callbackNode=null,2}function vM(t,e){if(jt!==0&&jt!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(ph()&&t.callbackNode!==a)return null;var n=pt;return n=Qf(t,t===Bt?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),n===0?null:(oM(t,n,e),xM(t,yn()),t.callbackNode!=null&&t.callbackNode===a?vM.bind(null,t):null)}function vb(t,e){if(ph())return null;oM(t,e,!0)}function jE(){u2(function(){(wt&6)!==0?k0(t1,QE):gM()})}function Lx(){if(Us===0){var t=qr;t===0&&(t=Od,Od<<=1,(Od&261888)===0&&(Od=256)),Us=t}return Us}function yb(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:nf(t)}function $E(t,e,a,n,i){if(e==="submit"&&a&&a.stateNode===i){var s=yb((i[on]||null).action),r=n.submitter;r&&(e=(e=r[on]||null)?yb(e.formAction):r.getAttribute("formAction"),e!==null&&(s=e,r=null));var o=new $f("action","action",null,n,i);t.push({event:o,listeners:[{instance:null,listener:function(){if(n.defaultPrevented){if(Us!==0){var l=new FormData(i,r);a0(a,{pending:!0,data:l,method:i.method,action:s},null,l)}}else typeof s=="function"&&(o.preventDefault(),l=new FormData(i,r),a0(a,{pending:!0,data:l,method:i.method,action:s},s,l))},currentTarget:i}]})}}for(Qd=0;Qd<Xg.length;Qd++)jd=Xg[Qd],_b=jd.toLowerCase(),bb=jd[0].toUpperCase()+jd.slice(1),Kn(_b,"on"+bb);var jd,_b,bb,Qd;Kn(I1,"onAnimationEnd");Kn(R1,"onAnimationIteration");Kn(D1,"onAnimationStart");Kn("dblclick","onDoubleClick");Kn("focusin","onFocus");Kn("focusout","onBlur");Kn(cE,"onTransitionRun");Kn(dE,"onTransitionStart");Kn(fE,"onTransitionCancel");Kn(P1,"onTransitionEnd");sl("onMouseEnter",["mouseout","mouseover"]);sl("onMouseLeave",["mouseout","mouseover"]);sl("onPointerEnter",["pointerout","pointerover"]);sl("onPointerLeave",["pointerout","pointerover"]);Jr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Jr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Jr("onBeforeInput",["compositionend","keypress","textInput","paste"]);Jr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Jr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Jr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ku="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),e2=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ku));function yM(t,e){e=(e&4)!==0;for(var a=0;a<t.length;a++){var n=t[a],i=n.event;n=n.listeners;e:{var s=void 0;if(e)for(var r=n.length-1;0<=r;r--){var o=n[r],l=o.instance,u=o.currentTarget;if(o=o.listener,l!==s&&i.isPropagationStopped())break e;s=o,i.currentTarget=u;try{s(i)}catch(d){Lf(d)}i.currentTarget=null,s=l}else for(r=0;r<n.length;r++){if(o=n[r],l=o.instance,u=o.currentTarget,o=o.listener,l!==s&&i.isPropagationStopped())break e;s=o,i.currentTarget=u;try{s(i)}catch(d){Lf(d)}i.currentTarget=null,s=l}}}}function ft(t,e){var a=e[m_];a===void 0&&(a=e[m_]=new Set);var n=t+"__bubble";a.has(n)||(_M(e,t,2,!1),a.add(n))}function Sg(t,e,a){var n=0;e&&(n|=4),_M(a,t,n,e)}var $d="_reactListening"+Math.random().toString(36).slice(2);function Ax(t){if(!t[$d]){t[$d]=!0,d1.forEach(function(a){a!=="selectionchange"&&(e2.has(a)||Sg(a,!1,t),Sg(a,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[$d]||(e[$d]=!0,Sg("selectionchange",!1,e))}}function _M(t,e,a,n){switch(qM(e)){case 2:var i=W2;break;case 8:i=Y2;break;default:i=Nx}a=i.bind(null,e,a,t),i=void 0,!Hg||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(i=!0),n?i!==void 0?t.addEventListener(e,a,{capture:!0,passive:i}):t.addEventListener(e,a,!0):i!==void 0?t.addEventListener(e,a,{passive:i}):t.addEventListener(e,a,!1)}function Mg(t,e,a,n,i){var s=n;if((e&1)===0&&(e&2)===0&&n!==null)e:for(;;){if(n===null)return;var r=n.tag;if(r===3||r===4){var o=n.stateNode.containerInfo;if(o===i)break;if(r===4)for(r=n.return;r!==null;){var l=r.tag;if((l===3||l===4)&&r.stateNode.containerInfo===i)return;r=r.return}for(;o!==null;){if(r=Ur(o),r===null)return;if(l=r.tag,l===5||l===6||l===26||l===27){n=s=r;continue e}o=o.parentNode}}n=n.return}y1(function(){var u=s,d=q0(a),h=[];e:{var f=U1.get(t);if(f!==void 0){var p=$f,x=t;switch(t){case"keypress":if(rf(a)===0)break e;case"keydown":case"keyup":p=kA;break;case"focusin":x="focus",p=sg;break;case"focusout":x="blur",p=sg;break;case"beforeblur":case"afterblur":p=sg;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=M_;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=AA;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=XA;break;case I1:case R1:case D1:p=RA;break;case P1:p=YA;break;case"scroll":case"scrollend":p=TA;break;case"wheel":p=KA;break;case"copy":case"cut":case"paste":p=PA;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=C_;break;case"submit":p=GA;break;case"toggle":case"beforetoggle":p=QA}var _=(e&4)!==0,m=!_&&(t==="scroll"||t==="scrollend"),c=_?f!==null?f+"Capture":null:f;_=[];for(var g=u,v;g!==null;){var y=g;if(v=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||v===null||c===null||(y=Hu(g,c),y!=null&&_.push(Ju(g,y,v))),m)break;g=g.return}0<_.length&&(f=new p(f,x,null,a,d),h.push({event:f,listeners:_}))}}if((e&7)===0){e:{if(p=t==="mouseover"||t==="pointerover",f=t==="mouseout"||t==="pointerout",p&&a!==kg&&(x=a.relatedTarget||a.fromElement)&&(Ur(x)||x[xl]))break e;(f||p)&&(x=d.window===d?d:(p=d.ownerDocument)?p.defaultView||p.parentWindow:window,f?(p=a.relatedTarget||a.toElement,f=u,p=p?Ur(p):null,p!==null&&(m=ac(p),_=p.tag,p!==m||_!==5&&_!==27&&_!==6)&&(p=null)):(f=null,p=u),f!==p&&(_=M_,y="onMouseLeave",c="onMouseEnter",g="mouse",(t==="pointerout"||t==="pointerover")&&(_=C_,y="onPointerLeave",c="onPointerEnter",g="pointer"),m=f==null?x:wu(f),v=p==null?x:wu(p),x=new _(y,g+"leave",f,a,d),x.target=m,x.relatedTarget=v,y=null,Ur(d)===u&&(_=new _(c,g+"enter",p,a,d),_.target=v,_.relatedTarget=m,y=_),m=y,_=f&&p?Ag(f,p,t2):null,f!==null&&Sb(h,x,f,_,!1),p!==null&&m!==null&&Sb(h,m,p,_,!0)))}e:{if(f=u?wu(u):window,p=f.nodeName&&f.nodeName.toLowerCase(),p==="select"||p==="input"&&f.type==="file")var C=E_;else if(A_(f))if(C1)C=oE;else{C=sE;var L=iE}else p=f.nodeName,!p||p.toLowerCase()!=="input"||f.type!=="checkbox"&&f.type!=="radio"?u&&G0(u.elementType)&&(C=E_):C=rE;if(C&&(C=C(t,u))){w1(h,C,a,d);break e}L&&L(t,f,u)}switch(L=u?wu(u):window,t){case"focusin":(A_(L)||L.contentEditable==="true")&&(Ho=L,Gg=u,Eu=null);break;case"focusout":Eu=Gg=Ho=null;break;case"mousedown":qg=!0;break;case"contextmenu":case"mouseup":case"dragend":qg=!1,P_(h,a,d);break;case"selectionchange":if(uE)break;case"keydown":case"keyup":P_(h,a,d)}var A;if(Y0)e:{switch(t){case"compositionstart":var P="onCompositionStart";break e;case"compositionend":P="onCompositionEnd";break e;case"compositionupdate":P="onCompositionUpdate";break e}P=void 0}else ko?S1(t,a)&&(P="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(P="onCompositionStart");P&&(b1&&a.locale!=="ko"&&(ko||P!=="onCompositionStart"?P==="onCompositionEnd"&&ko&&(A=_1()):(Is=d,X0="value"in Is?Is.value:Is.textContent,ko=!0)),L=Zf(u,P),0<L.length&&(P=new w_(P,t,null,a,d),h.push({event:P,listeners:L}),A?P.data=A:(A=M1(a),A!==null&&(P.data=A)))),(A=$A?eE(t,a):tE(t,a))&&(P=Zf(u,"onBeforeInput"),0<P.length&&(L=new w_("onBeforeInput","beforeinput",null,a,d),h.push({event:L,listeners:P}),L.data=A)),$E(h,t,u,a,d)}yM(h,e)})}function Ju(t,e,a){return{instance:t,listener:e,currentTarget:a}}function Zf(t,e){for(var a=e+"Capture",n=[];t!==null;){var i=t,s=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||s===null||(i=Hu(t,a),i!=null&&n.unshift(Ju(t,i,s)),i=Hu(t,e),i!=null&&n.push(Ju(t,i,s))),t.tag===3)return n;t=t.return}return[]}function t2(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Sb(t,e,a,n,i){for(var s=e._reactName,r=[];a!==null&&a!==n;){var o=a,l=o.alternate,u=o.stateNode;if(o=o.tag,l!==null&&l===n)break;o!==5&&o!==26&&o!==27||u===null||(l=u,i?(u=Hu(a,s),u!=null&&r.unshift(Ju(a,u,l))):i||(u=Hu(a,s),u!=null&&r.push(Ju(a,u,l)))),a=a.return}r.length!==0&&t.push({event:e,listeners:r})}var a2=/\r\n?/g,n2=/\u0000|\uFFFD/g;function Mb(t){return(typeof t=="string"?t:""+t).replace(a2,`
`).replace(n2,"")}function bM(t,e){return e=Mb(e),Mb(t)===e}function Et(t,e,a,n,i,s){switch(a){case"children":if(typeof n=="string")e==="body"||e==="textarea"&&n===""||rl(t,n);else if(typeof n=="number"||typeof n=="bigint")e!=="body"&&rl(t,""+n);else return;break;case"className":zd(t,"class",n);break;case"tabIndex":zd(t,"tabindex",n);break;case"dir":case"role":case"viewBox":case"width":case"height":zd(t,a,n);break;case"style":v1(t,n,s);return;case"data":if(e!=="object"){zd(t,"data",n);break}case"src":case"href":if(n===""&&(e!=="a"||a!=="href")){t.removeAttribute(a);break}if(n==null||typeof n=="function"||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=nf(n),t.setAttribute(a,n);break;case"action":case"formAction":if(typeof n=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof s=="function"&&(a==="formAction"?(e!=="input"&&Et(t,e,"name",i.name,i,null),Et(t,e,"formEncType",i.formEncType,i,null),Et(t,e,"formMethod",i.formMethod,i,null),Et(t,e,"formTarget",i.formTarget,i,null)):(Et(t,e,"encType",i.encType,i,null),Et(t,e,"method",i.method,i,null),Et(t,e,"target",i.target,i,null)));if(n==null||typeof n=="symbol"||typeof n=="boolean"){t.removeAttribute(a);break}n=nf(n),t.setAttribute(a,n);break;case"onClick":n!=null&&(t.onclick=vi);return;case"onScroll":n!=null&&ft("scroll",t);return;case"onScrollEnd":n!=null&&ft("scrollend",t);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(Me(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(Me(60));s?.__html!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=n&&typeof n!="function"&&typeof n!="symbol";break;case"muted":t.muted=n&&typeof n!="function"&&typeof n!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(n==null||typeof n=="function"||typeof n=="boolean"||typeof n=="symbol"){t.removeAttribute("xlink:href");break}a=nf(n),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,n):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":n&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":n===!0?t.setAttribute(a,""):n!==!1&&n!=null&&typeof n!="function"&&typeof n!="symbol"?t.setAttribute(a,n):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":n!=null&&typeof n!="function"&&typeof n!="symbol"&&!isNaN(n)&&1<=n?t.setAttribute(a,n):t.removeAttribute(a);break;case"rowSpan":case"start":n==null||typeof n=="function"||typeof n=="symbol"||isNaN(n)?t.removeAttribute(a):t.setAttribute(a,n);break;case"popover":ft("beforetoggle",t),ft("toggle",t),af(t,"popover",n);break;case"xlinkActuate":Gi(t,"http://www.w3.org/1999/xlink","xlink:actuate",n);break;case"xlinkArcrole":Gi(t,"http://www.w3.org/1999/xlink","xlink:arcrole",n);break;case"xlinkRole":Gi(t,"http://www.w3.org/1999/xlink","xlink:role",n);break;case"xlinkShow":Gi(t,"http://www.w3.org/1999/xlink","xlink:show",n);break;case"xlinkTitle":Gi(t,"http://www.w3.org/1999/xlink","xlink:title",n);break;case"xlinkType":Gi(t,"http://www.w3.org/1999/xlink","xlink:type",n);break;case"xmlBase":Gi(t,"http://www.w3.org/XML/1998/namespace","xml:base",n);break;case"xmlLang":Gi(t,"http://www.w3.org/XML/1998/namespace","xml:lang",n);break;case"xmlSpace":Gi(t,"http://www.w3.org/XML/1998/namespace","xml:space",n);break;case"is":af(t,"is",n);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=wA.get(a)||a,af(t,a,n);else return}bt=!0}function L0(t,e,a,n,i,s){switch(a){case"style":v1(t,n,s);return;case"dangerouslySetInnerHTML":if(n!=null){if(typeof n!="object"||!("__html"in n))throw Error(Me(61));if(a=n.__html,a!=null){if(i.children!=null)throw Error(Me(60));s?.__html!==a&&(t.innerHTML=a)}}break;case"children":if(typeof n=="string")rl(t,n);else if(typeof n=="number"||typeof n=="bigint")rl(t,""+n);else return;break;case"onScroll":n!=null&&ft("scroll",t);return;case"onScrollEnd":n!=null&&ft("scrollend",t);return;case"onClick":n!=null&&(t.onclick=vi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!f1.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(i=a.endsWith("Capture"),s=a.slice(2,i?a.length-7:void 0),e=t[on]||null,e=e!=null?e[a]:null,typeof e=="function"&&t.removeEventListener(s,e,i),typeof n=="function")){typeof e!="function"&&e!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(s,n,i);break e}bt=!0,a in t?t[a]=n:n===!0?t.setAttribute(a,""):af(t,a,n)}return}bt=!0}function Pa(t,e,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":ft("error",t),ft("load",t);var n=!1,i=!1,s;for(s in a)if(a.hasOwnProperty(s)){var r=a[s];if(r!=null)switch(s){case"src":n=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(Me(137,e));default:Et(t,e,s,r,a,null)}}i&&Et(t,e,"srcSet",a.srcSet,a,null),n&&Et(t,e,"src",a.src,a,null);return;case"input":ft("invalid",t);var o=s=r=i=null,l=null,u=null;for(n in a)if(a.hasOwnProperty(n)){var d=a[n];if(d!=null)switch(n){case"name":i=d;break;case"type":r=d;break;case"checked":l=d;break;case"defaultChecked":u=d;break;case"value":s=d;break;case"defaultValue":o=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(Me(137,e));break;default:Et(t,e,n,d,a,null)}}m1(t,s,o,l,u,r,i,!1);return;case"select":ft("invalid",t),n=r=s=null;for(i in a)if(a.hasOwnProperty(i)&&(o=a[i],o!=null))switch(i){case"value":s=o;break;case"defaultValue":r=o;break;case"multiple":n=o;default:Et(t,e,i,o,a,null)}e=s,a=r,t.multiple=!!n,e!=null?Ko(t,!!n,e,!1):a!=null&&Ko(t,!!n,a,!0);return;case"textarea":ft("invalid",t),s=i=n=null;for(r in a)if(a.hasOwnProperty(r)&&(o=a[r],o!=null))switch(r){case"value":n=o;break;case"defaultValue":i=o;break;case"children":s=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(Me(91));break;default:Et(t,e,r,o,a,null)}x1(t,n,i,s);return;case"option":for(l in a)a.hasOwnProperty(l)&&(n=a[l],n!=null)&&(l==="selected"?t.selected=n&&typeof n!="function"&&typeof n!="symbol":Et(t,e,l,n,a,null));return;case"dialog":ft("beforetoggle",t),ft("toggle",t),ft("cancel",t),ft("close",t);break;case"iframe":case"object":ft("load",t);break;case"video":case"audio":for(n=0;n<Ku.length;n++)ft(Ku[n],t);break;case"image":ft("error",t),ft("load",t);break;case"details":ft("toggle",t);break;case"embed":case"source":case"link":ft("error",t),ft("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in a)if(a.hasOwnProperty(u)&&(n=a[u],n!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(Me(137,e));default:Et(t,e,u,n,a,null)}return;default:if(G0(e)){for(d in a)a.hasOwnProperty(d)&&(n=a[d],n!==void 0&&L0(t,e,d,n,a,void 0));return}}for(o in a)a.hasOwnProperty(o)&&(n=a[o],n!=null&&Et(t,e,o,n,a,null))}var i2={};function s2(t,e,a,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,s=null,r=null,o=null,l=null,u=null,d=null;for(p in a){var h=a[p];if(a.hasOwnProperty(p)&&h!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":l=h;default:n.hasOwnProperty(p)||Et(t,e,p,null,n,h)}}for(var f in n){var p=n[f];if(h=a[f],n.hasOwnProperty(f)&&(p!=null||h!=null))switch(f){case"type":p!==h&&(bt=!0),s=p;break;case"name":p!==h&&(bt=!0),i=p;break;case"checked":p!==h&&(bt=!0),u=p;break;case"defaultChecked":p!==h&&(bt=!0),d=p;break;case"value":p!==h&&(bt=!0),r=p;break;case"defaultValue":p!==h&&(bt=!0),o=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(Me(137,e));break;default:p!==h&&Et(t,e,f,p,n,h)}}zg(t,r,o,l,u,d,s,i);return;case"select":p=r=o=f=null;for(s in a)if(l=a[s],a.hasOwnProperty(s)&&l!=null)switch(s){case"value":break;case"multiple":p=l;default:n.hasOwnProperty(s)||Et(t,e,s,null,n,l)}for(i in n)if(s=n[i],l=a[i],n.hasOwnProperty(i)&&(s!=null||l!=null))switch(i){case"value":s!==l&&(bt=!0),f=s;break;case"defaultValue":s!==l&&(bt=!0),o=s;break;case"multiple":s!==l&&(bt=!0),r=s;default:s!==l&&Et(t,e,i,s,n,l)}e=o,a=r,n=p,f!=null?Ko(t,!!a,f,!1):!!n!=!!a&&(e!=null?Ko(t,!!a,e,!0):Ko(t,!!a,a?[]:"",!1));return;case"textarea":p=f=null;for(o in a)if(i=a[o],a.hasOwnProperty(o)&&i!=null&&!n.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:Et(t,e,o,null,n,i)}for(r in n)if(i=n[r],s=a[r],n.hasOwnProperty(r)&&(i!=null||s!=null))switch(r){case"value":i!==s&&(bt=!0),f=i;break;case"defaultValue":i!==s&&(bt=!0),p=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(Me(91));break;default:i!==s&&Et(t,e,r,i,n,s)}g1(t,f,p);return;case"option":for(var x in a)f=a[x],a.hasOwnProperty(x)&&f!=null&&!n.hasOwnProperty(x)&&(x==="selected"?t.selected=!1:Et(t,e,x,null,n,f));for(l in n)f=n[l],p=a[l],n.hasOwnProperty(l)&&f!==p&&(f!=null||p!=null)&&(l==="selected"?(f!==p&&(bt=!0),t.selected=f&&typeof f!="function"&&typeof f!="symbol"):Et(t,e,l,f,n,p));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var _ in a)f=a[_],a.hasOwnProperty(_)&&f!=null&&!n.hasOwnProperty(_)&&Et(t,e,_,null,n,f);for(u in n)if(f=n[u],p=a[u],n.hasOwnProperty(u)&&f!==p&&(f!=null||p!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(Me(137,e));break;default:Et(t,e,u,f,n,p)}return;default:if(G0(e)){for(var m in a)f=a[m],a.hasOwnProperty(m)&&f!==void 0&&!n.hasOwnProperty(m)&&L0(t,e,m,void 0,n,f);for(d in n)f=n[d],p=a[d],!n.hasOwnProperty(d)||f===p||f===void 0&&p===void 0||L0(t,e,d,f,n,p);return}}for(var c in a)f=a[c],a.hasOwnProperty(c)&&f!=null&&!n.hasOwnProperty(c)&&Et(t,e,c,null,n,f);for(h in n)f=n[h],p=a[h],!n.hasOwnProperty(h)||f===p||f==null&&p==null||Et(t,e,h,f,n,p)}function wb(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function r2(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,a=performance.getEntriesByType("resource"),n=0;n<a.length;n++){var i=a[n],s=i.transferSize,r=i.initiatorType,o=i.duration;if(s&&o&&wb(r)){for(r=0,o=i.responseEnd,n+=1;n<a.length;n++){var l=a[n],u=l.startTime;if(u>o)break;var d=l.transferSize,h=l.initiatorType;d&&wb(h)&&(l=l.responseEnd,r+=d*(l<o?1:(o-u)/(l-u)))}if(--n,e+=8*(s+r)/(i.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var A0=null,E0=null;function Qu(t){return t.nodeType===9?t:t.ownerDocument}function Cb(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function SM(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function MM(t,e,a,n){return a=Qu(a).createElement(t),a[Ea]=n,a[on]=e,Pa(a,t,e),Ma(a),a}function I0(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var wg=null;function o2(){var t=window.event;return t&&t.type==="popstate"?t===wg?!1:(wg=t,!0):(wg=null,!1)}var Ex=typeof setTimeout=="function"?setTimeout:void 0,l2=typeof clearTimeout=="function"?clearTimeout:void 0,Tb=typeof Promise=="function"?Promise:void 0,Lb=typeof requestAnimationFrame=="function"?requestAnimationFrame:Ex,u2=typeof queueMicrotask=="function"?queueMicrotask:typeof Tb<"u"?function(t){return Tb.resolve(null).then(t).catch(c2)}:Ex;function c2(t){setTimeout(function(){throw t})}function Qs(t){return t==="head"}function Ab(t,e){var a=e,n=0;do{var i=a.nextSibling;if(t.removeChild(a),i&&i.nodeType===8)if(a=i.data,a==="/$"||a==="/&"){if(n===0){t.removeChild(i),gl(e);return}n--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")n++;else if(a==="html")Tg(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,Tg(a);for(var s=a.firstChild;s;){var r=s.nextSibling,o=s.nodeName;s[rc]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&s.rel.toLowerCase()==="stylesheet"||a.removeChild(s),s=r}}else a==="body"&&Tg(t.ownerDocument.body);a=i}while(a);gl(e)}function Eb(t,e){var a=t;t=0;do{var n=a.nextSibling;if(a.nodeType===1?e?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(e?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),n&&n.nodeType===8)if(a=n.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=n}while(a)}function wM(t,e,a){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(e=t.getClientRects(),e.length===1)var n=1;else for(var i=n=0;i<e.length;i++){var s=e[i];0<s.width&&0<s.height&&n++}n===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function CM(t,e){t=t.style,e=e.style;var a=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(a=e.display,t.display=a==null||typeof a=="boolean"?"":a,a=e.margin,a!=null?t.margin=a:(a=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function TM(t,e,a){return a=a.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function R0(t){var e=t.getBoundingClientRect(),a=getComputedStyle(t);return TM(e,a,t)}function d2(t){var e=t.getBoundingClientRect();e=new DOMRect(e.x+2e4,e.y+2e4,e.width,e.height);var a=getComputedStyle(t);return TM(e,a,t)}function f2(t){return t.documentElement.clientHeight}function h2(t){this.addEventListener("load",t),this.addEventListener("error",t)}function p2(t,e,a,n,i,s,r,o,l){var u=e.nodeType===9?e:e.ownerDocument;try{var d=u.startViewTransition({update:function(){var f=u.defaultView,p=f.navigation&&f.navigation.transition,x=u.fonts.status;n();var _=[];if(x==="loaded"&&(f2(u),u.fonts.status==="loading"&&_.push(u.fonts.ready)),x=_.length,t!==null)for(var m=t.suspenseyImages,c=0,g=0;g<m.length;g++){var v=m[g];if(!v.complete){var y=v.getBoundingClientRect();if(0<y.bottom&&0<y.right&&y.top<f.innerHeight&&y.left<f.innerWidth){if(c+=FM(v),c>yf){_.length=x;break}v=new Promise(h2.bind(v)),_.push(v)}}}if(0<_.length)return f=Promise.race([Promise.all(_),new Promise(function(C){return setTimeout(C,500)})]).then(i,i),(p?Promise.allSettled([p.finished,f]):f).then(s,s);if(i(),p)return p.finished.then(s,s);s()},types:a});u.__reactViewTransition=d;var h=[];return d.ready.then(function(){for(var f=u.documentElement.getAnimations({subtree:!0}),p=0;p<f.length;p++){var x=f[p],_=x.effect,m=_.pseudoElement;if(m!=null&&m.startsWith("::view-transition")){h.push(x),x=_.getKeyframes();for(var c=m=void 0,g=!0,v=0;v<x.length;v++){var y=x[v],C=y.width;if(m===void 0)m=C;else if(m!==C){g=!1;break}if(C=y.height,c===void 0)c=C;else if(c!==C){g=!1;break}delete y.width,delete y.height,y.transform==="none"&&delete y.transform}g&&m!==void 0&&c!==void 0&&(_.setKeyframes(x),g=getComputedStyle(_.target,_.pseudoElement),g.width!==m||g.height!==c)&&(g=x[0],g.width=m,g.height=c,g=x[x.length-1],g.width=m,g.height=c,_.setKeyframes(x))}}r()},function(f){u.__reactViewTransition===d&&(u.__reactViewTransition=null);try{typeof f=="object"&&f!==null&&f.name==="InvalidStateError"&&(f.message==="View transition was skipped because document visibility state is hidden."||f.message==="Skipping view transition because document visibility state has become hidden."||f.message==="Skipping view transition because viewport size changed."||f.message==="Transition was aborted because of invalid state")&&(f=null),f!==null&&l(f)}finally{n(),i(),r()}}),d.finished.finally(function(){for(var f=0;f<h.length;f++)h[f].cancel();u.__reactViewTransition===d&&(u.__reactViewTransition=null),o()}),d}catch{return n(),i(),r(),null}}function Nr(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}Nr.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:Ft({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)};Nr.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,a=t.getAnimations({subtree:!0}),n=[],i=0;i<a.length;i++){var s=a[i].effect;s!==null&&s.target===t&&s.pseudoElement===e&&n.push(a[i])}return n};Nr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function LM(t){return{name:t,group:new Nr("group",t),imagePair:new Nr("image-pair",t),old:new Nr("old",t),new:new Nr("new",t)}}function wn(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}wn.prototype.addEventListener=function(t,e,a){var n=null,i=null;if(!(a!=null&&typeof a!="boolean"&&(n=a.signal||null,n!==null&&n.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var s=this._eventListeners;if(AM(s,t,e,a)===-1){var r=this,o=e;a!=null&&typeof a!="boolean"&&a.once===!0&&(o=function(l){r.removeEventListener(t,e,a),typeof e=="function"?e.call(this,l):e.handleEvent(l)}),n!==null&&(i=r.removeEventListener.bind(r,t,e,a),n.addEventListener("abort",i,{once:!0}),i=n.removeEventListener.bind(n,"abort",i)),n=fl(a),s.push({type:t,listener:e,optionsOrUseCapture:a,attachedListener:o,cleanup:i}),rn(this._fragmentFiber.child,!1,m2,t,o,n)}this._eventListeners=s}};function m2(t,e,a,n){return ma(t).addEventListener(e,a,n),!1}wn.prototype.removeEventListener=function(t,e,a){var n=this._eventListeners;if(n!==null&&(e=AM(n,t,e,a),e!==-1)){var i=n[e];a=i.attachedListener;var s=i.cleanup;i=fl(i.optionsOrUseCapture),rn(this._fragmentFiber.child,!1,g2,t,a,i),n.splice(e,1),s!==null&&s()}};function g2(t,e,a,n){return ma(t).removeEventListener(e,a,n),!1}function fl(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Ib(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function AM(t,e,a,n){if(t.length===0)return-1;n=Ib(n);for(var i=0;i<t.length;i++){var s=t[i];if(s.type===e&&s.listener===a&&Ib(s.optionsOrUseCapture)===n)return i}return-1}wn.prototype.dispatchEvent=function(t){var e=Kr(this._fragmentFiber);if(e===null)return!0;e=ma(e);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var n=e.nodeType===9?e.createComment(""):document.createTextNode("");if(a)for(var i=0;i<a.length;i++){var s=a[i];n.addEventListener(s.type,s.attachedListener,fl(s.optionsOrUseCapture))}if(e.appendChild(n),t=n.dispatchEvent(t),a)for(i=0;i<a.length;i++)s=a[i],n.removeEventListener(s.type,s.attachedListener,fl(s.optionsOrUseCapture));return e.removeChild(n),t}return e.dispatchEvent(t)};wn.prototype.focus=function(t){rn(this._fragmentFiber.child,!0,EM,t,void 0,void 0)};function EM(t,e){return t.tag===6?!1:(t=ma(t),A2(t,e))}wn.prototype.focusLast=function(t){var e=[];rn(this._fragmentFiber.child,!0,Ix,e,void 0,void 0);for(var a=e.length-1;0<=a&&!EM(e[a],t);a--);};function Ix(t,e){return e.push(t),!1}wn.prototype.blur=function(){var t=Kr(this._fragmentFiber);t!==null&&(t=ma(t),t=Qu(t).activeElement,t!==null&&rn(this._fragmentFiber.child,!1,x2,t,void 0,void 0))};function x2(t,e){return t.tag===6?!1:(t=ma(t),t===e||t.contains(e)?(e.blur(),!0):!1)}wn.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),rn(this._fragmentFiber.child,!1,v2,t,void 0,void 0)};function v2(t,e){return t.tag===6||(t=ma(t),e.observe(t)),!1}wn.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),rn(this._fragmentFiber.child,!1,y2,t,void 0,void 0);for(var a=e=0;a<Yn.length;a++){var n=Yn[a];n.fragmentInstance===this&&n.observer===t?t.unobserve(n.instance):Yn[e++]=n}Yn.length=e}};function y2(t,e){return t.tag===6||(t=ma(t),e.unobserve(t)),!1}var Yn=[],Cg=!1;function _2(t,e,a){Yn.push({fragmentInstance:t,observer:e,instance:a}),Cg||(Cg=!0,E2(function(){Cg=!1;var n=Yn;Yn=[];for(var i=0;i<n.length;i++){var s=n[i];s.observer.unobserve(s.instance)}}))}wn.prototype.getClientRects=function(){var t=[];return rn(this._fragmentFiber.child,!1,b2,t,void 0,void 0),t};function b2(t,e){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),e.push.apply(e,a.getClientRects())}else t=ma(t),e.push.apply(e,t.getClientRects());return!1}wn.prototype.getRootNode=function(t){var e=Kr(this._fragmentFiber);return e===null?this:ma(e).getRootNode(t)};wn.prototype.compareDocumentPosition=function(t){var e=Kr(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];rn(this._fragmentFiber.child,!1,Ix,a,void 0,void 0);var n=ma(e);if(a.length===0){if(a=n,u_(this._fragmentFiber)){e:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break e}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(a=e)}e=this._fragmentFiber;var i=n=a.compareDocumentPosition(t);return a===t?i=Node.DOCUMENT_POSITION_CONTAINS:n&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=Qb(e)[1],a===null?i=Node.DOCUMENT_POSITION_PRECEDING:(t=ma(a).compareDocumentPosition(t),i=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=ma(a[0]),i=ma(a[a.length-1]);var s=u_(this._fragmentFiber)?e.parentElement:n;if(s==null)return Node.DOCUMENT_POSITION_DISCONNECTED;n=s.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,s=s.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=e.compareDocumentPosition(t),o=i.compareDocumentPosition(t),l=r&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=n&&s&&r&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,e=n&&e===t||s&&i===t||l||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!n&&e===t||!s&&i===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||S2(e,this._fragmentFiber,a[0],a[a.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function S2(t,e,a,n,i){var s=Ur(i);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!s)e:{for(;s!==null;){if(s.tag===7&&(s===e||s.alternate===e)){a=!0;break e}s=s.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(s===null)return s=i.ownerDocument,i===s||i===s.documentElement||i===s.body;e:{for(s=e,e=Kr(e);s!==null;){if(!(s.tag!==5&&s.tag!==3&&s.tag!==27||s!==e&&s.alternate!==e)){s=!0;break e}s=s.return}s=!1}return s}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!s)&&!(e=s===a)&&(e=Ag(a,s,c_),e===null?e=!1:(rn(e,!0,jL,s,a),s=Oo,Oo=null,e=s!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!s)&&!(e=s===n)&&(e=Ag(n,s,c_),e===null?e=!1:(rn(e,!0,$L,s,n),s=Oo,Lg=Oo=null,e=s!==null)),e):!1}function Rb(t,e){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}wn.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(Me(566));var e=[];rn(this._fragmentFiber.child,!1,Ix,e,void 0,void 0);var a=t!==!1;if(e.length===0){var n=Qb(this._fragmentFiber);if(n=a?n[1]||n[0]||Kr(this._fragmentFiber):n[0]||n[1],n===null)return;if(n.tag===6){t=ma(n),Rb(t,a);return}if(n=ma(n),n.nodeType!==9){if(n.nodeType===11){a="host"in n?n.host:null,a!==null&&a.scrollIntoView(t);return}n.scrollIntoView(t)}}for(n=a?e.length-1:0;n!==(a?-1:e.length);){var i=e[n];i.tag===6?(i=ma(i),Rb(i,a)):ma(i).scrollIntoView(t),n+=a?-1:1}};function M2(t,e){return t=ma(t),IM(t,e),!1}function IM(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function RM(t,e){var a=e._eventListeners;if(a!==null)for(var n=0;n<a.length;n++){var i=a[n];t.addEventListener(i.type,i.attachedListener,fl(i.optionsOrUseCapture))}t.nodeType!==3&&(a=e._observers,a!==null&&a.forEach(function(s){for(var r=0,o=0;o<Yn.length;o++){var l=Yn[o];(l.fragmentInstance!==e||l.observer!==s||l.instance!==t)&&(Yn[r++]=l)}Yn.length=r,s.observe(t)}),IM(t,e))}function w2(t,e){var a=e._eventListeners;if(a!==null)for(var n=0;n<a.length;n++){var i=a[n];t.removeEventListener(i.type,i.attachedListener,fl(i.optionsOrUseCapture))}t.nodeType!==3&&(a=e._observers,a!==null&&a.forEach(function(s){typeof s.rootMargin=="string"?_2(e,s,t):s.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function D0(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var a=e;switch(e=e.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":D0(a),jf(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function C2(t,e,a,n){for(;t.nodeType===1;){var i=a;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!n&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(n){if(!t[rc])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(s=t.getAttribute("rel"),s==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(s!==i.rel||t.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||t.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||t.getAttribute("title")!==(i.title==null?null:i.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(s=t.getAttribute("src"),(s!==(i.src==null?null:i.src)||t.getAttribute("type")!==(i.type==null?null:i.type)||t.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&s&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var s=i.name==null?null:""+i.name;if(i.type==="hidden"&&t.getAttribute("name")===s)return t}else return t;if(t=Fn(t.nextSibling),t===null)break}return null}function T2(t,e,a){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Fn(t.nextSibling),t===null))return null;return t}function DM(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=Fn(t.nextSibling),t===null))return null;return t}function P0(t){return t.data==="$?"||t.data==="$~"}function Rx(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function L2(t,e){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||a.readyState!=="loading")e();else{var n=function(){e(),a.removeEventListener("DOMContentLoaded",n)};a.addEventListener("DOMContentLoaded",n),t._reactRetry=n}}function Fn(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var U0=null;function Db(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(e===0)return Fn(t.nextSibling);e--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||e++}t=t.nextSibling}return null}function Pb(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(e===0)return t;e--}else a!=="/$"&&a!=="/&"||e++}t=t.previousSibling}return null}function A2(t,e){function a(){n=!0}if(t.ownerDocument.activeElement===t)return!0;var n=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return n}function E2(t){Lb(function(){Lb(function(e){return t(e)})})}function PM(t,e,a){switch(e=Qu(a),t){case"html":if(t=e.documentElement,!t)throw Error(Me(452));return t;case"head":if(t=e.head,!t)throw Error(Me(453));return t;case"body":if(t=e.body,!t)throw Error(Me(454));return t;default:throw Error(Me(451))}}function UM(t,e,a){for(var n in a){var i=a[n];a.hasOwnProperty(n)&&i!=null&&Et(t,e,n,null,i2,i)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===vi&&(t.onclick=null),jf(t)}function Tg(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);jf(t)}var zn=new Map,Ub=new Set;function ju(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var ns=Ct.d;Ct.d={f:I2,r:R2,D:D2,C:P2,L:U2,m:N2,X:B2,S:O2,M:F2};function I2(){var t=ns.f(),e=fh();return t||e}function R2(t){var e=vl(t);e!==null&&e.tag===5&&e.type==="form"?vS(e):ns.r(t)}var Sl=typeof document>"u"?null:document;function NM(t,e,a){var n=Sl;if(n&&typeof e=="string"&&e){var i=Nn(e);i='link[rel="'+t+'"][href="'+i+'"]',typeof a=="string"&&(i+='[crossorigin="'+a+'"]'),Ub.has(i)||(Ub.add(i),t={rel:t,crossOrigin:a,href:e},n.querySelector(i)===null&&(e=n.createElement("link"),Pa(e,"link",t),Ma(e),n.head.appendChild(e)))}}function D2(t){ns.D(t),NM("dns-prefetch",t,null)}function P2(t,e){ns.C(t,e),NM("preconnect",t,e)}function U2(t,e,a){ns.L(t,e,a);var n=Sl;if(n&&t&&e){var i='link[rel="preload"][as="'+Nn(e)+'"]';e==="image"&&a&&a.imageSrcSet?(i+='[imagesrcset="'+Nn(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(i+='[imagesizes="'+Nn(a.imageSizes)+'"]')):i+='[href="'+Nn(t)+'"]';var s=i;switch(e){case"style":s=hl(t);break;case"script":s=Ml(t)}if(!(zn.has(s)||(t=Ft({rel:"preload",href:e==="image"&&a&&a.imageSrcSet?void 0:t,as:e},a),zn.set(s,t),n.querySelector(i)!==null||e==="style"&&n.querySelector(fc(s))||e==="script"&&n.querySelector(hc(s))))){var r=n.createElement("link");Pa(r,"link",t),e==="style"&&(r[Tf]=!0,r.onload=r.onerror=function(){c1(r)}),Ma(r),n.head.appendChild(r)}}}function N2(t,e){ns.m(t,e);var a=Sl;if(a&&t){var n=e&&typeof e.as=="string"?e.as:"script",i='link[rel="modulepreload"][as="'+Nn(n)+'"][href="'+Nn(t)+'"]',s=i;switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":s=Ml(t)}if(!zn.has(s)&&(t=Ft({rel:"modulepreload",href:t},e),zn.set(s,t),a.querySelector(i)===null)){switch(n){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(hc(s)))return}n=a.createElement("link"),Pa(n,"link",t),Ma(n),a.head.appendChild(n)}}}function O2(t,e,a){ns.S(t,e,a);var n=Sl;if(n&&t){var i=Zo(n).hoistableStyles,s=hl(t);e=e||"default";var r=i.get(s);if(!r){var o={loading:0,preload:null};if(r=n.querySelector(fc(s)))o.loading=5;else{t=Ft({rel:"stylesheet",href:t,"data-precedence":e},a),(a=zn.get(s))&&Dx(t,a);var l=r=n.createElement("link");Ma(l),Pa(l,"link",t),l._p=new Promise(function(u,d){l.onload=u,l.onerror=d}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,xf(r,e,n)}r={type:"stylesheet",instance:r,count:1,state:o},i.set(s,r)}}}function B2(t,e){ns.X(t,e);var a=Sl;if(a&&t){var n=Zo(a).hoistableScripts,i=Ml(t),s=n.get(i);s||(s=a.querySelector(hc(i)),s||(t=Ft({src:t,async:!0},e),(e=zn.get(i))&&Px(t,e),s=a.createElement("script"),Ma(s),Pa(s,"link",t),a.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},n.set(i,s))}}function F2(t,e){ns.M(t,e);var a=Sl;if(a&&t){var n=Zo(a).hoistableScripts,i=Ml(t),s=n.get(i);s||(s=a.querySelector(hc(i)),s||(t=Ft({src:t,async:!0,type:"module"},e),(e=zn.get(i))&&Px(t,e),s=a.createElement("script"),Ma(s),Pa(s,"link",t),a.head.appendChild(s)),s={type:"script",instance:s,count:1,state:null},n.set(i,s))}}function Nb(t,e,a,n){var i=(i=Ns.current)?ju(i):null;if(!i)throw Error(Me(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=hl(a.href),e=Zo(i).hoistableStyles,n=e.get(a),n||(n={type:"style",instance:null,count:0,state:null},e.set(a,n)),n):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=hl(a.href);var s=Zo(i).hoistableStyles,r=s.get(t);if(r||(i=i.ownerDocument||i,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},s.set(t,r),(s=i.querySelector(fc(t)))?s._p||(r.instance=s,r.state.loading=5):(s=zn.get(t),s||(s={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},zn.set(t,s)),z2(i,t,s,r.state))),e&&n===null)throw Error(Me(528,""));return r}if(e&&n!==null)throw Error(Me(529,""));return null;case"script":return e=a.async,a=a.src,typeof a=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(a=Ml(a),e=Zo(i).hoistableScripts,n=e.get(a),n||(n={type:"script",instance:null,count:0,state:null},e.set(a,n)),n):{type:"void",instance:null,count:0,state:null};default:throw Error(Me(444,t))}}function hl(t){return'href="'+Nn(t)+'"'}function fc(t){return'link[rel="stylesheet"]['+t+"]"}function OM(t){return Ft({},t,{"data-precedence":t.precedence,precedence:null})}function z2(t,e,a,n){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[Tf]!==!0){n.loading=1;return}}else e=t.createElement("link"),e[Tf]=!0,e.onload=e.onerror=c1.bind(null,e),Pa(e,"link",a),Ma(e),t.head.appendChild(e);n.preload=e,e.addEventListener("load",function(){return n.loading|=1}),e.addEventListener("error",function(){return n.loading|=2})}function Ml(t){return'[src="'+Nn(t)+'"]'}function hc(t){return"script[async]"+t}function Ob(t,e,a){if(e.count++,e.instance===null)switch(e.type){case"style":var n=t.querySelector('style[data-href~="'+Nn(a.href)+'"]');if(n)return e.instance=n,Ma(n),n;var i=Ft({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return n=(t.ownerDocument||t).createElement("style"),Ma(n),Pa(n,"style",i),xf(n,a.precedence,t),e.instance=n;case"stylesheet":i=hl(a.href);var s=t.querySelector(fc(i));if(s)return e.state.loading|=4,e.instance=s,Ma(s),s;n=OM(a),(i=zn.get(i))&&Dx(n,i),s=(t.ownerDocument||t).createElement("link"),Ma(s);var r=s;return r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),Pa(s,"link",n),e.state.loading|=4,xf(s,a.precedence,t),e.instance=s;case"script":return s=Ml(a.src),(i=t.querySelector(hc(s)))?(e.instance=i,Ma(i),i):(n=a,(i=zn.get(s))&&(n=Ft({},a),Px(n,i)),t=t.ownerDocument||t,i=t.createElement("script"),Ma(i),Pa(i,"link",n),t.head.appendChild(i),e.instance=i);case"void":return null;default:throw Error(Me(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(n=e.instance,e.state.loading|=4,xf(n,a.precedence,t));return e.instance}function xf(t,e,a){for(var n=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=n.length?n[n.length-1]:null,s=i,r=0;r<n.length;r++){var o=n[r];if(o.dataset.precedence===e)s=o;else if(s!==i)break}s?s.parentNode.insertBefore(t,s.nextSibling):(e=a.nodeType===9?a.head:a,e.insertBefore(t,e.firstChild))}function Dx(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function Px(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var vf=null;function Bb(t,e,a){if(vf===null){var n=new Map,i=vf=new Map;i.set(a,n)}else i=vf,n=i.get(a),n||(n=new Map,i.set(a,n));if(n.has(t))return n;for(n.set(t,null),a=a.getElementsByTagName(t),i=0;i<a.length;i++){var s=a[i];if(!(s[rc]||s[Ea]||t==="link"&&s.getAttribute("rel")==="stylesheet")&&s.namespaceURI!=="http://www.w3.org/2000/svg"){var r=s.getAttribute(e)||"";r=t+r;var o=n.get(r);o?o.push(s):n.set(r,[s])}}return n}function N0(t,e,a){t=t.ownerDocument||t,t.head.insertBefore(a,e==="title"?t.querySelector("head > title"):null)}function k2(t,e,a){if(a===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;return e.rel==="stylesheet"?(t=e.disabled,typeof e.precedence=="string"&&t==null):!0;case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function Fb(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function BM(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function FM(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function zb(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=FM(e),t.suspenseyImages.push(e)),t=G2.bind(t),e.decode().then(t,t))}function H2(t,e,a,n){if(a.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var i=hl(n.href),s=e.querySelector(fc(i));if(s){e=s._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=$u.bind(t),e.then(t,t)),a.state.loading|=4,a.instance=s,Ma(s);return}s=e.ownerDocument||e,n=OM(n),(i=zn.get(i))&&Dx(n,i),s=s.createElement("link"),Ma(s);var r=s;r._p=new Promise(function(o,l){r.onload=o,r.onerror=l}),Pa(s,"link",n),a.instance=s}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,e),(e=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=$u.bind(t),e.addEventListener("load",a),e.addEventListener("error",a))}}var yf=0;function V2(t,e){return t.stylesheets&&t.count===0&&_f(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var n=setTimeout(function(){if(t.stylesheets&&_f(t,t.stylesheets),t.unsuspend){var s=t.unsuspend;t.unsuspend=null,s()}},6e4+e);0<t.imgBytes&&yf===0&&(yf=62500*r2());var i=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&_f(t,t.stylesheets),t.unsuspend)){var s=t.unsuspend;t.unsuspend=null,s()}},(t.imgBytes>yf?50:800)+e);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(n),clearTimeout(i)}}:null}function zM(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)_f(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function $u(){this.count--,zM(this)}function G2(){this.imgCount--,zM(this)}var Kf=null;function _f(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Kf=new Map,e.forEach(q2,t),Kf=null,$u.call(t))}function q2(t,e){if(!(e.state.loading&4)){var a=Kf.get(t);if(a)var n=a.get(null);else{a=new Map,Kf.set(t,a);for(var i=t.querySelectorAll("link[data-precedence],style[data-precedence]"),s=0;s<i.length;s++){var r=i[s];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(a.set(r.dataset.precedence,r),n=r)}n&&a.set(null,n)}i=e.instance,r=i.getAttribute("data-precedence"),s=a.get(r)||n,s===n&&a.set(null,i),a.set(r,i),this.count++,n=$u.bind(this),i.addEventListener("load",n),i.addEventListener("error",n),s?s.parentNode.insertBefore(i,s.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(i,t.firstChild)),e.state.loading|=4}}var pl={$$typeof:xi,Provider:null,Consumer:null,_currentValue:Or,_currentValue2:Or,_threadCount:0};function X2(t,e,a,n,i,s,r,o,l){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=eg(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=eg(0),this.hiddenUpdates=eg(null),this.identifierPrefix=n,this.onUncaughtError=i,this.onCaughtError=s,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.transitionTypes=null,this.incompleteTransitions=new Map}function kM(t,e,a,n,i,s,r,o,l,u,d,h){return t=new X2(t,e,a,r,l,u,d,h,o),e=1,s===!0&&(e|=24),s=nn(3,null,null,e),t.current=s,s.stateNode=t,e=$0(),e.refCount++,t.pooledCache=e,e.refCount++,s.memoizedState={element:n,isDehydrated:a,cache:e},ax(s),t}function HM(t){return t?(t=qo,t):qo}function VM(t,e,a,n,i,s){i=HM(i),n.context===null?n.context=i:n.pendingContext=i,n=Bs(e),n.payload={element:a},s=s===void 0?null:s,s!==null&&(n.callback=s),a=Fs(t,n,e),a!==null&&(sn(a,t,e),Ru(a,t,e))}function kb(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<e?a:e}}function Ux(t,e){kb(t,e),(t=t.alternate)&&kb(t,e)}function GM(t){if(t.tag===13||t.tag===31){var e=jr(t,67108864);e!==null&&sn(e,t,67108864),Ux(t,67108864)}}function Hb(t){if(t.tag===13||t.tag===31){var e=Sn();e=H0(e);var a=jr(t,e);a!==null&&sn(a,t,e),Ux(t,e)}}var ml=!0;function W2(t,e,a,n){var i=Qe.T;Qe.T=null;var s=Ct.p;try{Ct.p=2,Nx(t,e,a,n)}finally{Ct.p=s,Qe.T=i}}function Y2(t,e,a,n){var i=Qe.T;Qe.T=null;var s=Ct.p;try{Ct.p=8,Nx(t,e,a,n)}finally{Ct.p=s,Qe.T=i}}function Nx(t,e,a,n){if(ml){var i=O0(n);if(i===null)Mg(t,e,n,Jf,a),Vb(t,n);else if(K2(i,t,e,a,n))n.stopPropagation();else if(Vb(t,n),e&4&&-1<Z2.indexOf(t)){for(;i!==null;){var s=vl(i);if(s!==null)switch(s.tag){case 3:if(s=s.stateNode,s.current.memoizedState.isDehydrated){var r=Rr(s.pendingLanes);if(r!==0){var o=s;for(o.pendingLanes|=2,o.entangledLanes|=2;r;){var l=1<<31-bn(r);o.entanglements[1]|=l,r&=~l}Ci(s),(wt&6)===0&&(qf=yn()+500,dc(0,!1))}}break;case 31:case 13:o=jr(s,2),o!==null&&sn(o,s,2),fh(),Ux(s,2)}if(s=O0(n),s===null&&Mg(t,e,n,Jf,a),s===i)break;i=s}i!==null&&n.stopPropagation()}else Mg(t,e,n,null,a)}}function O0(t){return t=q0(t),Ox(t)}var Jf=null;function Ox(t){if(Jf=null,t=Ur(t),t!==null){var e=ac(t);if(e===null)t=null;else{var a=e.tag;if(a===13){if(t=Zb(e),t!==null)return t;t=null}else if(a===31){if(t=Kb(e),t!==null)return t;t=null}else if(a===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Jf=t,null}function qM(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(lA()){case t1:return 2;case a1:return 8;case Cf:case uA:return 32;case n1:return 268435456;default:return 32}default:return 32}}var B0=!1,Vs=null,Gs=null,qs=null,ec=new Map,tc=new Map,As=[],Z2="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Vb(t,e){switch(t){case"focusin":case"focusout":Vs=null;break;case"dragenter":case"dragleave":Gs=null;break;case"mouseover":case"mouseout":qs=null;break;case"pointerover":case"pointerout":ec.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":tc.delete(e.pointerId)}}function _u(t,e,a,n,i,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:a,eventSystemFlags:n,nativeEvent:s,targetContainers:[i]},e!==null&&(e=vl(e),e!==null&&GM(e)),t):(t.eventSystemFlags|=n,e=t.targetContainers,i!==null&&e.indexOf(i)===-1&&e.push(i),t)}function K2(t,e,a,n,i){switch(e){case"focusin":return Vs=_u(Vs,t,e,a,n,i),!0;case"dragenter":return Gs=_u(Gs,t,e,a,n,i),!0;case"mouseover":return qs=_u(qs,t,e,a,n,i),!0;case"pointerover":var s=i.pointerId;return ec.set(s,_u(ec.get(s)||null,t,e,a,n,i)),!0;case"gotpointercapture":return s=i.pointerId,tc.set(s,_u(tc.get(s)||null,t,e,a,n,i)),!0}return!1}function XM(t){var e=Ur(t.target);if(e!==null){var a=ac(e);if(a!==null){if(e=a.tag,e===13){if(e=Zb(a),e!==null){t.blockedOn=e,p_(t.priority,function(){Hb(a)});return}}else if(e===31){if(e=Kb(a),e!==null){t.blockedOn=e,p_(t.priority,function(){Hb(a)});return}}else if(e===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function bf(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var a=O0(t.nativeEvent);if(a===null){a=t.nativeEvent;var n=new a.constructor(a.type,a);kg=n,a.target.dispatchEvent(n),kg=null}else return e=vl(a),e!==null&&GM(e),t.blockedOn=a,!1;e.shift()}return!0}function Gb(t,e,a){bf(t)&&a.delete(e)}function J2(){B0=!1,Vs!==null&&bf(Vs)&&(Vs=null),Gs!==null&&bf(Gs)&&(Gs=null),qs!==null&&bf(qs)&&(qs=null),ec.forEach(Gb),tc.forEach(Gb)}function ef(t,e){t.blockedOn===e&&(t.blockedOn=null,B0||(B0=!0,ga.unstable_scheduleCallback(ga.unstable_NormalPriority,J2)))}var tf=null;function qb(t){tf!==t&&(tf=t,ga.unstable_scheduleCallback(ga.unstable_NormalPriority,function(){tf===t&&(tf=null);for(var e=0;e<t.length;e+=3){var a=t[e],n=t[e+1],i=t[e+2];if(typeof n!="function"){if(Ox(n||a)===null)continue;break}var s=vl(a);s!==null&&(t.splice(e,3),e-=3,a0(s,{pending:!0,data:i,method:a.method,action:n},n,i))}}))}function gl(t){function e(l){return ef(l,t)}Vs!==null&&ef(Vs,t),Gs!==null&&ef(Gs,t),qs!==null&&ef(qs,t),ec.forEach(e),tc.forEach(e);for(var a=0;a<As.length;a++){var n=As[a];n.blockedOn===t&&(n.blockedOn=null)}for(;0<As.length&&(a=As[0],a.blockedOn===null);)XM(a),a.blockedOn===null&&As.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(n=0;n<a.length;n+=3){var i=a[n],s=a[n+1],r=i[on]||null;if(typeof s=="function")r||qb(a);else if(r){var o=null;if(s&&s.hasAttribute("formAction")){if(i=s,r=s[on]||null)o=r.formAction;else if(Ox(i)!==null)continue}else o=r.action;typeof o=="function"?a[n+1]=o:(a.splice(n,3),n-=3),qb(a)}}}function WM(){function t(s){s.canIntercept&&s.info==="react-transition"&&s.intercept({handler:function(){return new Promise(function(r){return i=r})},focusReset:"manual",scroll:"manual"})}function e(){i!==null&&(i(),i=null),n||setTimeout(a,20)}function a(){if(!n&&!navigation.transition){var s=navigation.currentEntry;s&&s.url!=null&&navigation.navigate(s.url,{state:s.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var n=!1,i=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(a,100),function(){n=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),i!==null&&(i(),i=null)}}}function Bx(t){this._internalRoot=t}mh.prototype.render=Bx.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(Me(409));var a=e.current,n=Sn();VM(a,n,t,e,null,null)};mh.prototype.unmount=Bx.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;VM(t.current,2,null,t,null,null),fh(),e[xl]=null}};function mh(t){this._internalRoot=t}mh.prototype.unstable_scheduleHydration=function(t){if(t){var e=u1();t={blockedOn:null,target:t,priority:e};for(var a=0;a<As.length&&e!==0&&e<As[a].priority;a++);As.splice(a,0,t),a===0&&XM(t)}};var Xb=Wb.version;if(Xb!=="19.3.1")throw Error(Me(527,Xb,"19.3.1"));Ct.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(Me(188)):(t=Object.keys(t).join(","),Error(Me(268,t)));return t=QL(e),t=t!==null?Jb(t):null,t=t===null?null:t.stateNode,t};var Q2={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Qe,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(bu=__REACT_DEVTOOLS_GLOBAL_HOOK__,!bu.isDisabled&&bu.supportsFiber))try{nc=bu.inject(Q2),_n=bu}catch{}var bu;gh.createRoot=function(t,e){if(!Yb(t))throw Error(Me(299));var a=!1,n="",i=TS,s=LS,r=AS;return e!=null&&(e.unstable_strictMode===!0&&(a=!0),e.identifierPrefix!==void 0&&(n=e.identifierPrefix),e.onUncaughtError!==void 0&&(i=e.onUncaughtError),e.onCaughtError!==void 0&&(s=e.onCaughtError),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=kM(t,1,!1,null,null,a,n,null,i,s,r,WM),t[xl]=e.current,Ax(t),new Bx(e)};gh.hydrateRoot=function(t,e,a){if(!Yb(t))throw Error(Me(299));var n=!1,i="",s=TS,r=LS,o=AS,l=null;return a!=null&&(a.unstable_strictMode===!0&&(n=!0),a.identifierPrefix!==void 0&&(i=a.identifierPrefix),a.onUncaughtError!==void 0&&(s=a.onUncaughtError),a.onCaughtError!==void 0&&(r=a.onCaughtError),a.onRecoverableError!==void 0&&(o=a.onRecoverableError),a.formState!==void 0&&(l=a.formState)),e=kM(t,1,!0,e,a??null,n,i,l,s,r,o,WM),e.context=HM(null),a=e.current,n=Sn(),n=H0(n),i=Bs(n),i.callback=null,Fs(a,i,n),a=n,e.current.lanes=a,sc(e,a),Ci(e),t[xl]=e.current,Ax(t),new mh(e)};gh.version="19.3.1"});var JM=ci((gO,KM)=>{"use strict";function ZM(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ZM)}catch(t){console.error(t)}}ZM(),KM.exports=YM()});var hw=ci(Rh=>{"use strict";var DI=Symbol.for("react.transitional.element"),PI=Symbol.for("react.fragment");function fw(t,e,a){var n=null;if(a!==void 0&&(n=""+a),e.key!==void 0&&(n=""+e.key),"key"in e){a={};for(var i in e)i!=="key"&&(a[i]=e[i])}else a=e;return e=a.ref,{$$typeof:DI,type:t,key:n,ref:e!==void 0?e:null,props:a}}Rh.Fragment=PI;Rh.jsx=fw;Rh.jsxs=fw});var zt=ci((LF,pw)=>{"use strict";pw.exports=hw()});var aH=tt(ua(),1),fL=tt(JM(),1);var oi=tt(ua(),1);var uI=tt(ua(),1);var Ti=!0;var QM=globalThis.process?.env?.NODE_ENV,j2=QM&&!QM.toLowerCase().startsWith("prod");var $2=String.raw,zx=String.raw,jM=Ti&&(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0})(),$M=Ti&&typeof CSS<"u"&&CSS.supports&&CSS.supports("line-height","mod(1,1)"),_h=Ti&&typeof matchMedia<"u"?matchMedia("(prefers-reduced-motion: reduce)"):null,mc="--_number-flow-d-opacity",bh="--_number-flow-d-width",pc="--_number-flow-dx",Sh="--_number-flow-d",ew=(()=>{try{return CSS.registerProperty({name:mc,syntax:"<number>",inherits:!1,initialValue:"0"}),CSS.registerProperty({name:pc,syntax:"<length>",inherits:!0,initialValue:"0px"}),CSS.registerProperty({name:bh,syntax:"<number>",inherits:!1,initialValue:"0"}),CSS.registerProperty({name:Sh,syntax:"<number>",inherits:!0,initialValue:"0"}),!0}catch{return!1}})(),yh="round(nearest, calc(var(--number-flow-mask-height, 0.25em) / 2), 1px)",js=`calc(${yh} * 2)`,Fx="var(--number-flow-mask-width, 0.5em)",eo=`calc(${Fx} / var(--scale-x))`,xh="#000 0, transparent 71%",Mh=zx`:host{display:inline-block;direction:ltr;white-space:nowrap;isolation:isolate;line-height:1}.number,.number__inner{display:inline-block;transform-origin:left top}:host([data-will-change]) :is(.number,.number__inner,.section,.digit,.digit__num,.symbol){will-change:transform}.number{--scale-x:calc(1 + var(${bh}) / var(--width));transform:translateX(var(${pc})) scaleX(var(--scale-x));margin:0 calc(-1 * ${Fx});position:relative;-webkit-mask-image:linear-gradient(to right,transparent 0,#000 ${eo},#000 calc(100% - ${eo}),transparent ),linear-gradient(to bottom,transparent 0,#000 ${js},#000 calc(100% - ${js}),transparent 100% ),radial-gradient(at bottom right,${xh}),radial-gradient(at bottom left,${xh}),radial-gradient(at top left,${xh}),radial-gradient(at top right,${xh});-webkit-mask-size:100% calc(100% - ${js} * 2),calc(100% - ${eo} * 2) 100%,${eo} ${js},${eo} ${js},${eo} ${js},${eo} ${js};-webkit-mask-position:center,center,top left,top right,bottom right,bottom left;-webkit-mask-repeat:no-repeat}.number__inner{padding:${yh} ${Fx};transform:scaleX(calc(1 / var(--scale-x))) translateX(calc(-1 * var(${pc})))}:host > :not(.number){z-index:5}.section,.symbol{display:inline-block;position:relative;isolation:isolate}.section::after{content:'\200b';display:inline-block}.section--justify-left{transform-origin:center left}.section--justify-right{transform-origin:center right}.section > [inert],.symbol > [inert]{margin:0 !important;position:absolute !important;z-index:-1}.digit{display:inline-block;position:relative;--c:var(--current) + var(${Sh})}.digit__num,.number .section::after{padding:${yh} 0}.digit__num{display:inline-block;--offset-raw:mod(var(--length) + var(--n) - mod(var(--c),var(--length)),var(--length));--offset:calc( var(--offset-raw) - var(--length) * round(down,var(--offset-raw) / (var(--length) / 2),1) );--y:clamp(-100%,var(--offset) * 100%,100%);transform:translateY(var(--y))}.digit__num[inert]{position:absolute;top:0;left:50%;transform:translateX(-50%) translateY(var(--y))}.digit:not(.is-spinning) .digit__num[inert]{display:none}.symbol__value{display:inline-block;mix-blend-mode:plus-lighter;white-space:pre}.section--justify-left .symbol > [inert]{left:0}.section--justify-right .symbol > [inert]{right:0}.animate-presence{opacity:calc(1 + var(${mc}))}`,tw=Ti&&typeof HTMLElement<"u"?HTMLElement:class{},kx=zx`:host{display:inline-block;direction:ltr;white-space:nowrap;line-height:1}span{display:inline-block}:host([data-will-change]) span{will-change:transform}.number,.digit{padding:${yh} 0}.symbol{white-space:pre}`,eI=t=>`<span class="${t.type==="integer"||t.type==="fraction"?"digit":"symbol"}" part="${t.type==="integer"||t.type==="fraction"?`digit ${t.type}-digit`:`symbol ${t.type}`}">${t.value}</span>`,vh=(t,e)=>`<span part="${e}">${t.reduce((a,n)=>a+eI(n),"")}</span>`,Hx=(t="")=>zx`:where(number-flow${t}){line-height:1}number-flow${t} > span{font-kerning:none;display:inline-block;padding:${js} 0}`,Vx=(t,{nonce:e,elementSuffix:a}={})=>$2`<template shadowroot="open" shadowrootmode="open"
			><style${e?` nonce="${e}"`:""}>${kx}</style
			><span role="img" aria-label="${t.valueAsString}"
				>${vh(t.pre,"left")}<span part="number" class="number"
					>${vh(t.integer,"integer")}${vh(t.fraction,"fraction")}</span
				>${vh(t.post,"right")}</span
			></template
		><style${e?` nonce="${e}"`:""}>${Hx(a)}</style
		><span>${t.valueAsString}</span>`;var $s=(t,e,a)=>{let n=document.createElement(t),[i,s]=Array.isArray(e)?[void 0,e]:[e,a];return i&&Object.assign(n,i),s?.forEach(r=>n.appendChild(r)),n},tI=(t,e)=>{var a;return e==="left"?t.offsetLeft:(((a=t.offsetParent instanceof HTMLElement?t.offsetParent:null)==null?void 0:a.offsetWidth)??0)-t.offsetWidth-t.offsetLeft},aI=t=>t.offsetWidth>0&&t.offsetHeight>0,aw=(t,e)=>{Ti&&typeof HTMLElement<"u"&&typeof customElements<"u"&&!customElements.get(t)&&customElements.define(t,e)};function nI(t,e,{reverse:a=!1}={}){let n=t.length;for(let i=a?n-1:0;a?i>=0:i<n;a?i--:i++)e(t[i],i)}function nw(t,e,a,n){let i=e.formatToParts(t);a&&i.unshift({type:"prefix",value:a}),n&&i.push({type:"suffix",value:n});let s=[],r=[],o=[],l=[],u={},d=_=>`${_}:${u[_]=(u[_]??-1)+1}`,h="",f=!1,p=!1;for(let _ of i){h+=_.value;let m=_.type==="minusSign"||_.type==="plusSign"?"sign":_.type;m==="integer"?(f=!0,r.push(..._.value.split("").map(c=>({type:m,value:parseInt(c)})))):m==="group"?r.push({type:m,value:_.value}):m==="decimal"?(p=!0,o.push({type:m,value:_.value,key:d(m)})):m==="fraction"?o.push(..._.value.split("").map(c=>({type:m,value:parseInt(c),key:d(m),pos:-1-u[m]}))):(f||p?l:s).push({type:m,value:_.value,key:d(m)})}let x=[];for(let _=r.length-1;_>=0;_--){let m=r[_];x.unshift(m.type==="integer"?{...m,key:d(m.type),pos:u[m.type]}:{...m,key:d(m.type)})}return{pre:s,integer:x,fraction:o,post:l,valueAsString:h,value:typeof t=="string"?parseFloat(t):t}}var Gx=$M&&jM&&ew,gc=class extends tw{constructor(){super(),this.created=!1,this.batched=!1,this._preUpdated=!1;let{animated:e,...a}=this.constructor.defaultProps;this._animated=this.computedAnimated=e,Object.assign(this,a)}get animated(){return this._animated}set animated(e){var a;this.animated!==e&&(this._animated=e,(a=this.shadowRoot)==null||a.getAnimations().forEach(n=>n.finish()))}set data(e){var a,n;if(e==null||e===this._data)return;let{pre:i,integer:s,fraction:r,post:o,value:l}=e;if(this.created){let u=this._data;this._data=e,this.computedTrend=typeof this.trend=="function"?this.trend(u.value,l):this.trend,this.computedAnimated=Gx&&this._animated&&(!this.respectMotionPreference||!((a=_h)!=null&&a.matches))&&aI(this)&&this.ownerDocument.visibilityState==="visible",(n=this.plugins)==null||n.forEach(d=>{var h;return(h=d.onUpdate)==null?void 0:h.call(d,e,u,this)}),this.batched||this.willUpdate(),this._pre.update(i),this._num.update({integer:s,fraction:r}),this._post.update(o),this.batched||this.didUpdate()}else{this._data=e,this.attachShadow({mode:"open"});try{this._internals??(this._internals=this.attachInternals()),this._internals.role="img"}catch{}let u=document.createElement("style");this.nonce&&(u.nonce=this.nonce),u.textContent=Mh,this.shadowRoot.appendChild(u),this._pre=new Th(this,i,{justify:"right",part:"left"}),this.shadowRoot.appendChild(this._pre.el),this._num=new qx(this,s,r),this.shadowRoot.appendChild(this._num.el),this._post=new Th(this,o,{justify:"left",part:"right"}),this.shadowRoot.appendChild(this._post.el),this.created=!0}try{this._internals.ariaLabel=e.valueAsString}catch{}}willUpdate(){var e;this._preUpdated=Gx&&this._animated&&(!this.respectMotionPreference||!((e=_h)!=null&&e.matches))&&this.ownerDocument.visibilityState==="visible",this._preUpdated&&(this._pre.willUpdate(),this._num.willUpdate(),this._post.willUpdate())}didUpdate(){if(!this.computedAnimated||!this._preUpdated)return;this._abortAnimationsFinish?this._abortAnimationsFinish.abort():this.dispatchEvent(new Event("animationsstart")),this._pre.didUpdate(),this._num.didUpdate(),this._post.didUpdate();let e=new AbortController;Promise.all(this.shadowRoot.getAnimations().map(a=>a.finished)).then(()=>{e.signal.aborted||(this.dispatchEvent(new Event("animationsfinish")),this._abortAnimationsFinish=void 0)}),this._abortAnimationsFinish=e}};gc.defaultProps={transformTiming:{duration:900,easing:"linear(0,.005,.019,.039,.066,.096,.129,.165,.202,.24,.278,.316,.354,.39,.426,.461,.494,.526,.557,.586,.614,.64,.665,.689,.711,.731,.751,.769,.786,.802,.817,.831,.844,.856,.867,.877,.887,.896,.904,.912,.919,.925,.931,.937,.942,.947,.951,.955,.959,.962,.965,.968,.971,.973,.976,.978,.98,.981,.983,.984,.986,.987,.988,.989,.99,.991,.992,.992,.993,.994,.994,.995,.995,.996,.996,.9963,.9967,.9969,.9972,.9975,.9977,.9979,.9981,.9982,.9984,.9985,.9987,.9988,.9989,1)"},spinTiming:void 0,opacityTiming:{duration:450,easing:"ease-out"},animated:!0,trend:(t,e)=>Math.sign(e-t),respectMotionPreference:!0,plugins:void 0,digits:void 0};var qx=class{constructor(e,a,n,{className:i,...s}={}){this.flow=e,this._integer=new Ch(e,a,{justify:"right",part:"integer"}),this._fraction=new Ch(e,n,{justify:"left",part:"fraction"}),this._inner=$s("span",{className:"number__inner"},[this._integer.el,this._fraction.el]),this.el=$s("span",{...s,part:"number",className:`number ${i??""}`},[this._inner])}willUpdate(){this._prevWidth=this.el.offsetWidth,this._prevLeft=this.el.getBoundingClientRect().left,this._integer.willUpdate(),this._fraction.willUpdate()}update({integer:e,fraction:a}){this._integer.update(e),this._fraction.update(a)}didUpdate(){let e=this.el.getBoundingClientRect();this._integer.didUpdate(),this._fraction.didUpdate();let a=this._prevLeft-e.left,n=this.el.offsetWidth,i=this._prevWidth-n;this.el.style.setProperty("--width",String(n)),this.el.animate({[pc]:[`${a}px`,"0px"],[bh]:[i,0]},{...this.flow.transformTiming,composite:"accumulate"})}},wh=class{constructor(e,a,{justify:n,className:i,...s},r){this.flow=e,this.children=new Map,this.onCharRemove=l=>()=>{this.children.delete(l)},this.justify=n;let o=a.map(l=>this.addChar(l).el);this.el=$s("span",{...s,className:`section section--justify-${n} ${i??""}`},r?r(o):o)}addChar(e,{startDigitsAtZero:a=!1,...n}={}){let i=e.type==="integer"||e.type==="fraction"?new Ah(this,e.type,a?0:e.value,e.pos,{...n,onRemove:this.onCharRemove(e.key)}):new Xx(this,e.type,e.value,{...n,onRemove:this.onCharRemove(e.key)});return this.children.set(e.key,i),i}unpop(e){e.el.removeAttribute("inert"),e.el.style.top="",e.el.style[this.justify]=""}pop(e){e.forEach(a=>{a.el.style.top=`${a.el.offsetTop}px`,a.el.style[this.justify]=`${tI(a.el,this.justify)}px`}),e.forEach(a=>{a.el.setAttribute("inert",""),a.present=!1})}addNewAndUpdateExisting(e){let a=new Map,n=new Map,i=this.justify==="left",s=i?"prepend":"append";if(nI(e,r=>{let o;this.children.has(r.key)?(o=this.children.get(r.key),n.set(r,o),this.unpop(o),o.present=!0):(o=this.addChar(r,{startDigitsAtZero:!0,animateIn:!0}),a.set(r,o)),this.el[s](o.el)},{reverse:i}),this.flow.computedAnimated){let r=this.el.getBoundingClientRect();a.forEach(o=>{o.willUpdate(r)})}a.forEach((r,o)=>{r.update(o.value)}),n.forEach((r,o)=>{r.update(o.value)})}willUpdate(){let e=this.el.getBoundingClientRect();this._prevOffset=e[this.justify],this.children.forEach(a=>a.willUpdate(e))}didUpdate(){let e=this.el.getBoundingClientRect();this.children.forEach(i=>i.didUpdate(e));let a=e[this.justify],n=this._prevOffset-a;n&&this.children.size&&this.el.animate({transform:[`translateX(${n}px)`,"none"]},{...this.flow.transformTiming,composite:"accumulate"})}},Ch=class extends wh{update(e){let a=new Map;this.children.forEach((n,i)=>{e.find(s=>s.key===i)||a.set(i,n),this.unpop(n)}),this.addNewAndUpdateExisting(e),a.forEach(n=>{n instanceof Ah&&n.update(0)}),this.pop(a)}},Th=class extends wh{update(e){let a=new Map;this.children.forEach((n,i)=>{e.find(s=>s.key===i)||a.set(i,n)}),this.pop(a),this.addNewAndUpdateExisting(e)}},xc=class{constructor(e,a,{onRemove:n,animateIn:i=!1}={}){this.flow=e,this.el=a,this._present=!0,this._remove=()=>{var s;this.el.remove(),(s=this._onRemove)==null||s.call(this)},this.el.classList.add("animate-presence"),this.flow.computedAnimated&&i&&this.el.animate({[mc]:[-.9999,0]},{...this.flow.opacityTiming,composite:"accumulate"}),this._onRemove=n}get present(){return this._present}set present(e){if(this._present!==e){if(this._present=e,e?this.el.removeAttribute("inert"):this.el.setAttribute("inert",""),!this.flow.computedAnimated){e||this._remove();return}this.el.style.setProperty("--_number-flow-d-opacity",e?"0":"-.999"),this.el.animate({[mc]:e?[-.9999,0]:[.999,0]},{...this.flow.opacityTiming,composite:"accumulate"}),e?this.flow.removeEventListener("animationsfinish",this._remove):this.flow.addEventListener("animationsfinish",this._remove,{once:!0})}}},Lh=class extends xc{constructor(e,a,n,i){super(e.flow,n,i),this.section=e,this.value=a,this.el=n}},Ah=class extends Lh{constructor(e,a,n,i,s){var r,o;let l=(((o=(r=e.flow.digits)==null?void 0:r[i])==null?void 0:o.max)??9)+1,u=Array.from({length:l}).map((h,f)=>{let p=$s("span",{className:"digit__num"},[document.createTextNode(String(f))]);return f!==n&&p.setAttribute("inert",""),p.style.setProperty("--n",String(f)),p}),d=$s("span",{part:`digit ${a}-digit`,className:"digit"},u);d.style.setProperty("--current",String(n)),d.style.setProperty("--length",String(l)),super(e,n,d,s),this.pos=i,this._onAnimationsFinish=()=>{this.el.classList.remove("is-spinning")},this._numbers=u,this.length=l}willUpdate(e){let a=this.el.getBoundingClientRect();this._prevValue=this.value;let n=a[this.section.justify]-e[this.section.justify],i=a.width/2;this._prevCenter=this.section.justify==="left"?n+i:n-i}update(e){this.el.style.setProperty("--current",String(e)),this._numbers.forEach((a,n)=>n===e?a.removeAttribute("inert"):a.setAttribute("inert","")),this.value=e}didUpdate(e){let a=this.el.getBoundingClientRect(),n=a[this.section.justify]-e[this.section.justify],i=a.width/2,s=this.section.justify==="left"?n+i:n-i,r=this._prevCenter-s;r&&this.el.animate({transform:[`translateX(${r}px)`,"none"]},{...this.flow.transformTiming,composite:"accumulate"});let o=this.getDelta();o&&(this.el.classList.add("is-spinning"),this.el.animate({[Sh]:[-o,0]},{...this.flow.spinTiming??this.flow.transformTiming,composite:"accumulate"}),this.flow.addEventListener("animationsfinish",this._onAnimationsFinish,{once:!0}))}getDelta(){var e;if(this.flow.plugins)for(let i of this.flow.plugins){let s=(e=i.getDelta)==null?void 0:e.call(i,this.value,this._prevValue,this);if(s!=null)return s}let a=this.value-this._prevValue,n=this.flow.computedTrend||Math.sign(a);return n<0&&this.value>this._prevValue?this.value-this.length-this._prevValue:n>0&&this.value<this._prevValue?this.length-this._prevValue+this.value:a}},Xx=class extends Lh{constructor(e,a,n,i){let s=$s("span",{className:"symbol__value",textContent:n});super(e,n,$s("span",{part:`symbol ${a}`,className:"symbol"},[s]),i),this.type=a,this._children=new Map,this._onChildRemove=r=>()=>{this._children.delete(r)},this._children.set(n,new xc(this.flow,s,{onRemove:this._onChildRemove(n)}))}willUpdate(e){if(this.type==="decimal")return;let a=this.el.getBoundingClientRect();this._prevOffset=a[this.section.justify]-e[this.section.justify]}update(e){if(this.value!==e){let a=this._children.get(this.value);a&&(a.present=!1);let n=this._children.get(e);if(n)n.present=!0;else{let i=$s("span",{className:"symbol__value",textContent:e});this.el.appendChild(i),this._children.set(e,new xc(this.flow,i,{animateIn:!0,onRemove:this._onChildRemove(e)}))}}this.value=e}didUpdate(e){if(this.type==="decimal")return;let a=this.el.getBoundingClientRect()[this.section.justify]-e[this.section.justify],n=this._prevOffset-a;n&&this.el.animate({transform:[`translateX(${n}px)`,"none"]},{...this.flow.transformTiming,composite:"accumulate"})}};var iw=t=>[kx,Hx(t),Mh];var na=tt(ua(),1);var iI=parseInt(na.version.match(/^(\d+)\./)?.[1]),Yx=iI>=19,sI=["data","digits"],wl=class extends gc{attributeChangedCallback(e,a,n){this[e]=JSON.parse(n)}};wl.observedAttributes=Yx?[]:sI;aw("number-flow-react",wl);var rI={};function oI(t){return t}var sw=Yx?oI:JSON.stringify;function rw(t){let{transformTiming:e,spinTiming:a,opacityTiming:n,animated:i,respectMotionPreference:s,trend:r,plugins:o,...l}=t;return[{transformTiming:e,spinTiming:a,opacityTiming:n,animated:i,respectMotionPreference:s,trend:r,plugins:o},l]}var Wx=class extends na.Component{updateProperties(e){if(!this.el)return;this.el.batched=!this.props.isolate;let[a]=rw(this.props);Object.entries(a).forEach(([n,i])=>{this.el[n]=i??wl.defaultProps[n]}),e?.onAnimationsStart&&this.el.removeEventListener("animationsstart",e.onAnimationsStart),this.props.onAnimationsStart&&this.el.addEventListener("animationsstart",this.props.onAnimationsStart),e?.onAnimationsFinish&&this.el.removeEventListener("animationsfinish",e.onAnimationsFinish),this.props.onAnimationsFinish&&this.el.addEventListener("animationsfinish",this.props.onAnimationsFinish)}componentDidMount(){this.updateProperties(),Yx&&this.el&&(this.el.digits=this.props.digits,this.el.data=this.props.data)}getSnapshotBeforeUpdate(e){if(this.updateProperties(e),e.data!==this.props.data){if(this.props.group)return this.props.group.willUpdate(),()=>this.props.group?.didUpdate();if(!this.props.isolate)return this.el?.willUpdate(),()=>this.el?.didUpdate()}return null}componentDidUpdate(e,a,n){n?.()}handleRef(e){this.props.innerRef&&(this.props.innerRef.current=e),this.el=e}render(){let[e,{innerRef:a,className:n,data:i,nonce:s,willChange:r,isolate:o,group:l,digits:u,onAnimationsStart:d,onAnimationsFinish:h,...f}]=rw(this.props);return na.createElement("number-flow-react",{ref:this.handleRef,"data-will-change":r?"":void 0,class:n,nonce:s,...f,dangerouslySetInnerHTML:{__html:Ti?"":Vx(i,{nonce:s,elementSuffix:"-react"})},suppressHydrationWarning:!0,digits:sw(u),data:sw(i)})}constructor(e){super(e),this.handleRef=this.handleRef.bind(this)}},Zx=na.forwardRef(function({value:e,locales:a,format:n,prefix:i,suffix:s,...r},o){na.useImperativeHandle(o,()=>l.current,[]);let l=na.useRef(void 0),u=na.useContext(lI);u?.useRegister(l);let d=na.useMemo(()=>a?JSON.stringify(a):"",[a]),h=na.useMemo(()=>n?JSON.stringify(n):"",[n]),f=na.useMemo(()=>{let p=rI[`${d}:${h}`]??=new Intl.NumberFormat(a,n);return nw(e,p,i,s)},[e,d,h,i,s]);return na.createElement(Wx,{...r,group:u,data:f,innerRef:l})}),lI=na.createContext(void 0);var XO=iw("-react");var Ih=tt(ua());var Eh=(...t)=>t.filter((e,a,n)=>!!e&&e.trim()!==""&&n.indexOf(e)===a).join(" ").trim();var ow=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();var lw=t=>t.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,a,n)=>n?n.toUpperCase():a.toLowerCase());var Kx=t=>{let e=lw(t);return e.charAt(0).toUpperCase()+e.slice(1)};var vc=tt(ua());var uw={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};var cw=t=>{for(let e in t)if(e.startsWith("aria-")||e==="role"||e==="title")return!0;return!1};var dw=(0,vc.forwardRef)(({color:t="currentColor",size:e=24,strokeWidth:a=2,absoluteStrokeWidth:n,className:i="",children:s,iconNode:r,...o},l)=>(0,vc.createElement)("svg",{ref:l,...uw,width:e,height:e,stroke:t,strokeWidth:n?Number(a)*24/Number(e):a,className:Eh("lucide",i),...!s&&!cw(o)&&{"aria-hidden":"true"},...o},[...r.map(([u,d])=>(0,vc.createElement)(u,d)),...Array.isArray(s)?s:[s]]));var at=(t,e)=>{let a=(0,Ih.forwardRef)(({className:n,...i},s)=>(0,Ih.createElement)(dw,{ref:s,iconNode:e,className:Eh(`lucide-${ow(Kx(t))}`,`lucide-${t}`,n),...i}));return a.displayName=Kx(t),a};var cI=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],to=at("arrow-right",cI);var dI=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],yc=at("arrow-up-right",dI);var fI=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],is=at("check",fI);var hI=[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z",key:"p7xjir"}]],_c=at("cloud",hI);var pI=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}]],bc=at("compass",pI);var mI=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],Cl=at("copy",mI);var gI=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],ao=at("download",gI);var xI=[["path",{d:"M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5z",key:"1340ok"}],["path",{d:"M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2z",key:"1hz3m3"}],["path",{d:"M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0z",key:"1oz8n2"}],["path",{d:"M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0z",key:"1ff65i"}],["path",{d:"M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5z",key:"pdip6e"}]],Sc=at("figma",xI);var vI=[["path",{d:"M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4",key:"1nerag"}],["path",{d:"M14 13.12c0 2.38 0 6.38-1 8.88",key:"o46ks0"}],["path",{d:"M17.29 21.02c.12-.6.43-2.3.5-3.02",key:"ptglia"}],["path",{d:"M2 12a10 10 0 0 1 18-6",key:"ydlgp0"}],["path",{d:"M2 16h.01",key:"1gqxmh"}],["path",{d:"M21.8 16c.2-2 .131-5.354 0-6",key:"drycrb"}],["path",{d:"M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2",key:"1tidbn"}],["path",{d:"M8.65 22c.21-.66.45-1.32.57-2",key:"13wd9y"}],["path",{d:"M9 6.8a6 6 0 0 1 9 5.2v2",key:"1fr1j5"}]],er=at("fingerprint-pattern",vI);var yI=[["path",{d:"M15 6a9 9 0 0 0-9 9V3",key:"1cii5b"}],["circle",{cx:"18",cy:"6",r:"3",key:"1h7g24"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}]],Mc=at("git-branch",yI);var _I=[["path",{d:"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",key:"tonef"}],["path",{d:"M9 18c-4.51 2-5-2-7-2",key:"9comsn"}]],wc=at("github",_I);var bI=[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",key:"1s6t7t"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor",key:"w0ekpg"}]],Cc=at("key-round",bI);var SI=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],tr=at("layers",SI);var MI=[["path",{d:"M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",key:"1sd12s"}]],Tc=at("message-circle",MI);var wI=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",key:"18887p"}]],Lc=at("message-square",wI);var CI=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]],Ac=at("plus",CI);var TI=[["rect",{width:"5",height:"5",x:"3",y:"3",rx:"1",key:"1tu5fj"}],["rect",{width:"5",height:"5",x:"16",y:"3",rx:"1",key:"1v8r4q"}],["rect",{width:"5",height:"5",x:"3",y:"16",rx:"1",key:"1x03jg"}],["path",{d:"M21 16h-3a2 2 0 0 0-2 2v3",key:"177gqh"}],["path",{d:"M21 21v.01",key:"ents32"}],["path",{d:"M12 7v3a2 2 0 0 1-2 2H7",key:"8crl2c"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M12 3h.01",key:"n36tog"}],["path",{d:"M12 16v.01",key:"133mhm"}],["path",{d:"M16 12h1",key:"1slzba"}],["path",{d:"M21 12v.01",key:"1lwtk9"}],["path",{d:"M12 21v-1",key:"1880an"}]],Ec=at("qr-code",TI);var LI=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Ic=at("shield-check",LI);var AI=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],ar=at("sparkles",AI);var EI=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],Rc=at("sun",EI);var II=[["path",{d:"M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"knzxuh"}],["path",{d:"M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"2jd2cc"}],["path",{d:"M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"rd2r6e"}]],Dc=at("waves",II);var RI=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Tl=at("x",RI);var nr=tt(ua(),1);var Jx=tt(zt(),1),UI=`#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`,yw=`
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
`,NI=`#version 300 es
precision highp float;
${yw}
out vec4 outColor;

void main() {
  vec2 vUv = gl_FragCoord.xy / uView;
  float pattern = silk(bend(vUv));
  float n = clamp((pattern - 0.2) / 0.8, 0.0, 1.0);
  outColor = vec4(pow(n, 6.0), 0.0, 0.0, 1.0);
}`,OI=`#version 300 es
precision highp float;
${yw}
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
}`,BI=2.2,FI=1.6,mw=1.6,Ll=[-.55,.7],gw=Math.hypot(Ll[0],Ll[1]),Dh=(t,e,a)=>Math.min(a,Math.max(e,t)),zI=t=>t*t*t*(t*(t*6-15)+10),kI=t=>{let e=Number(t)||0;if(!e)return[0,0];let a=n=>{let i=Math.sin(e*12.9898+n*78.233)*43758.5453;return i-Math.floor(i)-.5};return[a(1)*6,a(2)*6]},xw=(t,e,a)=>{let n=t.createShader(e);return n?(t.shaderSource(n,a),t.compileShader(n),t.getShaderParameter(n,t.COMPILE_STATUS)?n:(t.deleteShader(n),null)):null},vw=(t,e)=>{let a=xw(t,t.VERTEX_SHADER,UI),n=xw(t,t.FRAGMENT_SHADER,e),i=t.createProgram();if(!a||!n||!i)return null;if(t.attachShader(i,a),t.attachShader(i,n),t.bindAttribLocation(i,0,"aPosition"),t.linkProgram(i),t.deleteShader(a),t.deleteShader(n),!t.getProgramParameter(i,t.LINK_STATUS))return t.deleteProgram(i),null;let s={},r=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let o=0;o<r;o++){let l=t.getActiveUniform(i,o);l&&(s[l.name.replace(/\[0\]$/,"")]=t.getUniformLocation(i,l.name))}return{program:i,uniforms:s}},HI=({speed:t=5,scale:e=1,color:a="#7B7481",sheenColor:n="#ffffff",noiseIntensity:i=1.5,rotation:s=0,sheen:r=.5,depth:o=.5,glow:l=.3,ripple:u=1,wave:d=1,variation:h=0,mouseInteraction:f=!0,interactionStrength:p=1,clickRipple:x=!0,intro:_=!0,fade:m=0,lightMode:c=!1,paused:g=!1,dpr:v,className:y="",style:C})=>{let L=(0,nr.useRef)(null),A=(0,nr.useRef)(null),P=(0,nr.useRef)(null),w=(0,nr.useRef)(null);return w.current={speed:t,scale:e,color:String(a),sheenColor:String(n),noiseIntensity:Math.max(0,i),rotation:s,sheen:Math.max(0,r),depth:Dh(o,0,1),glow:Math.max(0,l),ripple:Math.max(0,u),wave:Math.max(0,d),variation:h,mouseInteraction:f,interactionStrength:Math.max(0,p),clickRipple:x,intro:_,fade:Dh(m,0,1),lightMode:c,paused:g,dpr:v},(0,nr.useEffect)(()=>{let S=L.current,E=A.current,U=E?.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});if(!S||!E||!U)return;let te=vw(U,NI),le=vw(U,OI);if(!te||!le)return;let W=U.createBuffer(),ne=U.createVertexArray();U.bindVertexArray(ne),U.bindBuffer(U.ARRAY_BUFFER,W),U.bufferData(U.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),U.STATIC_DRAW),U.enableVertexAttribArray(0),U.vertexAttribPointer(0,2,U.FLOAT,!1,0,0);let ge=U.createTexture(),Y=U.createFramebuffer(),de={width:0,height:0},ie=(G,ce)=>{de.width===G&&de.height===ce||(de.width=G,de.height=ce,U.bindTexture(U.TEXTURE_2D,ge),U.texImage2D(U.TEXTURE_2D,0,U.RGBA8,G,ce,0,U.RGBA,U.UNSIGNED_BYTE,null),U.texParameteri(U.TEXTURE_2D,U.TEXTURE_MIN_FILTER,U.LINEAR_MIPMAP_LINEAR),U.texParameteri(U.TEXTURE_2D,U.TEXTURE_MAG_FILTER,U.LINEAR),U.texParameteri(U.TEXTURE_2D,U.TEXTURE_WRAP_S,U.CLAMP_TO_EDGE),U.texParameteri(U.TEXTURE_2D,U.TEXTURE_WRAP_T,U.CLAMP_TO_EDGE),U.bindFramebuffer(U.FRAMEBUFFER,Y),U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ge,0))},Le=document.createElement("canvas").getContext("2d",{willReadFrequently:!0}),xe=new Map,Re=G=>{if(xe.has(G))return xe.get(G);let ce=[1,1,1];if(Le){Le.clearRect(0,0,1,1),Le.fillStyle="#ffffff",Le.fillStyle=G,Le.fillRect(0,0,1,1);let[se,ue,X]=Le.getImageData(0,0,1,1).data;ce=[se/255,ue/255,X/255]}return xe.set(G,ce),ce},ve=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,me={width:1,height:1,ratio:1},$={x:0,y:0,inside:!1},M=[],_e=new Float32Array(16),k={flow:0,intro:w.current.intro&&!ve?0:1,touch:0,x:0,y:0,dragX:0,dragY:0,lightX:Ll[0],lightY:Ll[1]},be=0,Ae=0,Ke=!0,R=(G,ce,se,ue,X)=>{let[re,ae]=kI(ue.variation);U.uniform2f(G.uView,ce,se),U.uniform1f(G.uScale,ue.scale),U.uniform1f(G.uRotation,ue.rotation),U.uniform1f(G.uTime,k.flow-FI*(1-X)),U.uniform1f(G.uWave,ue.wave),U.uniform1f(G.uRipple,ue.ripple),U.uniform1f(G.uFold,.25+.75*X),U.uniform2f(G.uShift,re,ae),U.uniform4f(G.uPointer,k.x/me.width,1-k.y/me.height,k.touch*ue.interactionStrength,.32),U.uniform2f(G.uDrag,k.dragX,k.dragY),U.uniform4fv(G.uWaves,_e)},we=()=>{let G=w.current,ce=zI(k.intro),se=1-Math.pow(1-k.intro,3);U.bindVertexArray(ne),_e.fill(0),M.slice(-4).forEach((X,re)=>{_e.set([X.x,X.y,X.age*.6,Math.exp(-X.age/(mw*.45))],re*4)}),G.glow>0&&(ie(Math.max(1,Math.round(E.width/4)),Math.max(1,Math.round(E.height/4))),U.bindFramebuffer(U.FRAMEBUFFER,Y),U.viewport(0,0,de.width,de.height),U.useProgram(te.program),R(te.uniforms,de.width,de.height,G,ce),U.drawArrays(U.TRIANGLES,0,3),U.bindTexture(U.TEXTURE_2D,ge),U.generateMipmap(U.TEXTURE_2D));let ue=le.uniforms;U.bindFramebuffer(U.FRAMEBUFFER,null),U.viewport(0,0,E.width,E.height),U.useProgram(le.program),R(ue,E.width,E.height,G,ce),U.uniform3fv(ue.uColor,Re(G.color)),U.uniform3fv(ue.uSheenColor,Re(G.sheenColor)),U.uniform1f(ue.uNoiseIntensity,G.noiseIntensity),U.uniform1f(ue.uDepth,G.depth),U.uniform1f(ue.uSheen,G.sheen),U.uniform1f(ue.uGlow,G.glow),U.uniform1f(ue.uLightMode,G.lightMode?1:0),U.uniform3f(ue.uLight,k.lightX,k.lightY,k.touch*G.interactionStrength),U.uniform2f(ue.uStep,me.ratio/E.width,me.ratio/E.height),U.uniform1f(ue.uPresence,se),U.uniform1f(ue.uFade,G.fade),U.activeTexture(U.TEXTURE0),U.bindTexture(U.TEXTURE_2D,ge),U.uniform1i(ue.uBloom,0),U.drawArrays(U.TRIANGLES,0,3)},Ie=G=>{if(be=0,!Ke||document.hidden)return;let ce=w.current,se=Ae?Math.min(.05,(G-Ae)/1e3):1/60;Ae=G;let ue=!ce.paused&&!ve&&ce.speed!==0;ue&&(k.flow+=se*.1*ce.speed),!ce.intro||ve?k.intro=1:k.intro<1&&(k.intro=Math.min(1,k.intro+se/BI));let X=ce.mouseInteraction&&$.inside&&!ve;X&&k.touch<.01&&(k.x=$.x,k.y=$.y);let re=1-Math.exp(-se*10),ae=k.x,I=k.y;k.x+=($.x-k.x)*re,k.y+=($.y-k.y)*re;let fe=(k.x-ae)/Math.max(se,.001)/me.height,q=(k.y-I)/Math.max(se,.001)/me.height,Q=1-Math.exp(-se*4);k.dragX+=(Dh(fe*.03,-.06,.06)-k.dragX)*Q,k.dragY+=(Dh(-q*.03,-.06,.06)-k.dragY)*Q,k.touch+=((X?1:0)-k.touch)*(1-Math.exp(-se*(X?3.5:1.4)));let K=Ll[0],ye=Ll[1];if(X){let Z=($.x/me.width-.5)*(me.width/me.height),he=.5-$.y/me.height,oe=Math.hypot(Z,he);oe>.04?(K=Z/oe*gw,ye=he/oe*gw):(K=k.lightX,ye=k.lightY)}let F=1-Math.exp(-se*3);k.lightX+=(K-k.lightX)*F,k.lightY+=(ye-k.lightY)*F;for(let Z=M.length-1;Z>=0;Z--)M[Z].age+=se,M[Z].age>mw*2.5&&M.splice(Z,1);we();let N=k.intro<1||M.length>0||Math.abs((X?1:0)-k.touch)>.002||Math.abs(k.dragX)+Math.abs(k.dragY)>2e-4||Math.abs($.x-k.x)+Math.abs($.y-k.y)>.3||Math.abs(K-k.lightX)+Math.abs(ye-k.lightY)>.001;ue||N?be=requestAnimationFrame(Ie):Ae=0},De=()=>{!be&&Ke&&!document.hidden&&(be=requestAnimationFrame(Ie))},Te=()=>{let G=w.current,ce=Math.max(1,S.clientWidth),se=Math.max(1,S.clientHeight),ue=Math.min(G.dpr||window.devicePixelRatio||1,2);me.width=ce,me.height=se,me.ratio=ue,E.width=Math.max(1,Math.round(ce*ue)),E.height=Math.max(1,Math.round(se*ue)),we(),De()},Ge=G=>{let ce=S.getBoundingClientRect(),se=G.clientX-ce.left,ue=G.clientY-ce.top;return{x:se,y:ue,inside:se>=0&&ue>=0&&se<=ce.width&&ue<=ce.height}},Ce=G=>{let ce=Ge(G);$.x=ce.x,$.y=ce.y,$.inside=ce.inside,De()},Fe=G=>{if(!w.current.clickRipple||ve)return;let se=Ge(G);se.inside&&(M.push({x:se.x/me.width,y:1-se.y/me.height,age:0}),M.length>4&&M.shift(),De())},Ne=()=>{$.inside=!1,De()},ke=()=>{Ae=0,De()},D=new ResizeObserver(Te);D.observe(S);let b=new IntersectionObserver(G=>{Ke=G.some(ce=>ce.isIntersecting),Ke&&(Ae=0,De())});b.observe(S),window.addEventListener("pointermove",Ce,{passive:!0}),window.addEventListener("pointerdown",Fe,{passive:!0}),document.documentElement.addEventListener("pointerleave",Ne),document.addEventListener("visibilitychange",ke),Te();let B=w.current.dpr;return P.current=()=>{let G=w.current;if(G.dpr!==B){B=G.dpr,Te();return}be||we(),De()},()=>{cancelAnimationFrame(be),P.current=null,D.disconnect(),b.disconnect(),window.removeEventListener("pointermove",Ce),window.removeEventListener("pointerdown",Fe),document.documentElement.removeEventListener("pointerleave",Ne),document.removeEventListener("visibilitychange",ke),U.deleteTexture(ge),U.deleteFramebuffer(Y),U.deleteProgram(te.program),U.deleteProgram(le.program),U.deleteBuffer(W),U.deleteVertexArray(ne),E.isConnected||U.getExtension("WEBGL_lose_context")?.loseContext()}},[]),(0,nr.useEffect)(()=>{P.current?.()}),(0,Jx.jsx)("div",{ref:L,className:`silk-container${y?` ${y}`:""}`,style:C,children:(0,Jx.jsx)("canvas",{ref:A,className:"silk-canvas","aria-hidden":"true"})})},_w=HI;var Li=tt(ua(),1);var jx=tt(zt(),1),VI=24e5,Ph=4,bw={"top-left":{anchor:[0,-.2],dir:[0,1]},"top-center":{anchor:[.5,-.2],dir:[0,1]},"top-right":{anchor:[1,-.2],dir:[0,1]},left:{anchor:[-.2,.5],dir:[1,0]},right:{anchor:[1.2,.5],dir:[-1,0]},"bottom-left":{anchor:[0,1.2],dir:[0,-1]},"bottom-center":{anchor:[.5,1.2],dir:[0,-1]},"bottom-right":{anchor:[1,1.2],dir:[0,-1]}},GI=`#version 300 es
const vec2 corners[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
void main() {
  gl_Position = vec4(corners[gl_VertexID], 0.0, 1.0);
}`,qI=`#version 300 es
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
uniform vec4 uPulses[${Ph}];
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
  for (int i = 0; i < ${Ph}; i++) {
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
}`,Cn=(t,e,a)=>Math.min(a,Math.max(e,t)),XI=t=>{let e=String(t||"").trim(),a=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e);if(a){let i=a[1].length===3?a[1].replace(/./g,s=>s+s):a[1];return[0,2,4].map(s=>parseInt(i.slice(s,s+2),16)/255)}let n=/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)/i.exec(e);return n?[n[1],n[2],n[3]].map(i=>Cn(parseFloat(i)/255,0,1)):null},Sw=(t,e,a)=>{let n=t.createShader(e);return n?(t.shaderSource(n,a),t.compileShader(n),t.getShaderParameter(n,t.COMPILE_STATUS)?n:(console.error(t.getShaderInfoLog(n)),t.deleteShader(n),null)):null},WI=t=>{let e=Sw(t,t.VERTEX_SHADER,GI),a=Sw(t,t.FRAGMENT_SHADER,qI),n=e&&a?t.createProgram():null;if(!e||!a||!n)return e&&t.deleteShader(e),a&&t.deleteShader(a),null;if(t.attachShader(n,e),t.attachShader(n,a),t.linkProgram(n),t.deleteShader(e),t.deleteShader(a),!t.getProgramParameter(n,t.LINK_STATUS))return console.error(t.getProgramInfoLog(n)),t.deleteProgram(n),null;let i={},s=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<s;r++){let o=t.getActiveUniform(n,r);o&&(i[o.name.replace(/\[0\]$/,"")]=t.getUniformLocation(n,o.name))}return{program:n,uniforms:i}},Qx=t=>{let e=Cn(t,0,1);return e*e*e*(e*(e*6-15)+10)},YI=({raysOrigin:t="top-center",raysColor:e="#ffffff",raysSpeed:a=1,lightSpread:n=.5,rayLength:i=3,rayDensity:s=1,tilt:r=0,raySharpness:o=.35,glow:l=.6,haze:u=.25,atmosphere:d=1,intensity:h=1,pulsating:f=!1,fadeDistance:p=1,saturation:x=1,followMouse:_=!0,mouseInfluence:m=.1,cursorShadow:c=!0,clickPulse:g=!0,noiseAmount:v=0,distortion:y=0,intro:C=!0,lightMode:L=!1,opacity:A=1,maxDevicePixelRatio:P=2,className:w="",style:S})=>{let E=(0,Li.useRef)(null),U=(0,Li.useRef)(null),te=(0,Li.useRef)(null),[le,W]=(0,Li.useState)(0),ne={origin:bw[t]||bw["top-center"],color:XI(e)||[1,1,1],speed:Math.max(0,a),spread:Math.max(.001,n),length:Math.max(.01,i),density:Cn(s,.1,6),tilt:Cn(r,-90,90)*Math.PI/180,sharpness:Cn(o,0,1),glow:Math.max(0,l),haze:Cn(u,0,1),atmosphere:Cn(d,0,1),intensity:Math.max(0,h),pulsating:f,fade:Math.max(.01,p),saturation:Math.max(0,x),follow:_,influence:Cn(m,0,1),cursorShadow:c,clickPulse:g,noise:Cn(v,0,1),distortion:y,intro:C,light:L,opacity:Cn(A,0,1),maxRatio:Cn(P,.5,3)},ge=(0,Li.useRef)(ne);return ge.current=ne,(0,Li.useEffect)(()=>{te.current?.()}),(0,Li.useEffect)(()=>{let Y=E.current,de=U.current;if(!Y||!de)return;let ie=de.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"}),Le=ie?WI(ie):null;if(!ie||!Le)return;let xe=window.matchMedia("(prefers-reduced-motion: reduce)").matches,Re=ie.createVertexArray(),ve={width:1,height:1,ratio:1},me={x:.5,y:.5,inside:!1,seen:!1},$={x:.5,y:.5},M={x:.5,y:.5,presence:0},_e=[],k=new Float32Array(Ph*4),be=0,Ae=ge.current.intro&&!xe&&le===0?0:1,Ke=0,R=0,we=!0,Ie=document.visibilityState!=="hidden",De=!1,Te=!1,Ge=()=>{let ae=ge.current,I=Y.getBoundingClientRect(),fe=Math.max(1,I.width),q=Math.max(1,I.height),Q=ae.density*(.35+.65*ae.sharpness),K=Math.max(Cn(.35+.3*Q,.5,2),ae.noise>0?1:0),ye=Math.min(window.devicePixelRatio||1,ae.maxRatio,K,Math.sqrt(VI/(fe*q))),F=Math.max(1,Math.round(fe*ye)),N=Math.max(1,Math.round(q*ye));(de.width!==F||de.height!==N)&&(de.width=F,de.height=N),ve.width=fe,ve.height=q,ve.ratio=F/fe},Ce=()=>{Te=!0,Ne()},Fe=ae=>{if(Ke=0,Te&&(Te=!1,Ge()),De)return;let I=ge.current,fe=Cn((ae-R)/1e3||0,0,.05);R=Math.max(R,ae),be+=fe*I.speed*(xe?.35:1),Ae<1&&(Ae=Math.min(1,Ae+fe/1.8));let q=1-Math.exp(-fe/.2),Q=I.follow&&me.seen?me.x:.5,K=I.follow&&me.seen?me.y:.5;$.x+=(Q-$.x)*q,$.y+=(K-$.y)*q;let ye=1-Math.exp(-fe/.08);M.x+=(me.x-M.x)*ye,M.y+=(me.y-M.y)*ye;let F=me.inside&&I.cursorShadow&&!xe;M.presence+=((F?1:0)-M.presence)*(1-Math.exp(-fe/(F?.25:.5)));for(let gt=_e.length-1;gt>=0;gt--)_e[gt].age+=fe,_e[gt].age>=2&&_e.splice(gt,1);k.fill(0),_e.forEach((gt,_t)=>{let Ve=gt.age;k[_t*4]=.05+Ve*1.05,k[_t*4+1]=.14+Ve*.14,k[_t*4+2]=.9*Qx(Ve/.15)*(1-Qx(Ve/2))});let N=ve.width,Z=ve.height,he=I.origin.anchor[0]*N,oe=I.origin.anchor[1]*Z,J=Math.cos(I.tilt),Ee=Math.sin(I.tilt),Be=I.origin.dir[0]*J-I.origin.dir[1]*Ee,qe=I.origin.dir[0]*Ee+I.origin.dir[1]*J;if(I.follow&&I.influence>0){let gt=$.x*N-he,_t=$.y*Z-oe,Ve=Math.hypot(gt,_t)||1,Fa=Be+(gt/Ve-Be)*I.influence,$e=qe+(_t/Ve-qe)*I.influence,ya=Math.hypot(Fa,$e)||1;Be=Fa/ya,qe=$e/ya}let Xe=1-Math.pow(1-Ae,3);ie.viewport(0,0,de.width,de.height),ie.clearColor(0,0,0,0),ie.clear(ie.COLOR_BUFFER_BIT),ie.useProgram(Le.program),ie.bindVertexArray(Re);let Je=Le.uniforms;ie.uniform2f(Je.uResolution,de.width,de.height),ie.uniform1f(Je.uScale,ve.ratio),ie.uniform1f(Je.uTime,be),ie.uniform2f(Je.uSource,he,oe),ie.uniform2f(Je.uAim,Be,qe),ie.uniform1f(Je.uReach,Math.max(N,Z)),ie.uniform3f(Je.uColor,I.color[0],I.color[1],I.color[2]),ie.uniform1f(Je.uSpread,I.spread),ie.uniform1f(Je.uLength,I.length),ie.uniform1f(Je.uFade,I.fade),ie.uniform1f(Je.uSaturation,I.saturation),ie.uniform1f(Je.uPulsating,I.pulsating?1:0),ie.uniform1f(Je.uNoise,I.noise),ie.uniform1f(Je.uDistortion,I.distortion),ie.uniform1f(Je.uDensity,I.density),ie.uniform1f(Je.uSharpness,I.sharpness),ie.uniform1f(Je.uGlow,I.glow),ie.uniform1f(Je.uHaze,I.haze),ie.uniform1f(Je.uAtmosphere,I.atmosphere),ie.uniform1f(Je.uIntensity,I.intensity),ie.uniform4f(Je.uShadow,M.x*N,M.y*Z,M.presence,16),ie.uniform4fv(Je.uPulses,k),ie.uniform2f(Je.uIntro,Xe*2.6,Qx(Ae/.5)),ie.uniform1f(Je.uLight,I.light?1:0),ie.uniform1f(Je.uOpacity,I.opacity),ie.drawArrays(ie.TRIANGLES,0,3);let Pt=Math.abs($.x-Q)>1e-4||Math.abs($.y-K)>1e-4||M.presence>.001&&Math.abs(M.x-me.x)+Math.abs(M.y-me.y)>1e-4||Math.abs((F?1:0)-M.presence)>.001||_e.length>0;(I.speed>0||Ae<1||Pt)&&we&&Ie&&(Ke=requestAnimationFrame(Fe))},Ne=()=>{Ke||De||!we||!Ie||(R=performance.now(),Ke=requestAnimationFrame(Fe))};te.current=()=>{Ce(),Ne()};let ke=ae=>{let I=Y.getBoundingClientRect();return{x:(ae.clientX-I.left)/Math.max(1,I.width),y:(ae.clientY-I.top)/Math.max(1,I.height),inside:ae.clientX>=I.left&&ae.clientX<=I.right&&ae.clientY>=I.top&&ae.clientY<=I.bottom}},D=ae=>{let I=ke(ae);!me.inside&&I.inside&&(M.x=I.x,M.y=I.y),me.x=I.x,me.y=I.y,me.inside=I.inside,me.seen=!0,Ne()},b=ae=>{let I=ge.current;!ke(ae).inside||!I.clickPulse||xe||(_e.push({age:0}),_e.length>Ph&&_e.shift(),Ne())},B=()=>{me.inside=!1,Ne()},G=ae=>{ae.pointerType!=="mouse"&&B()};window.addEventListener("pointermove",D,{passive:!0}),window.addEventListener("pointerdown",b,{passive:!0}),window.addEventListener("pointerup",G,{passive:!0}),window.addEventListener("pointercancel",G,{passive:!0}),document.documentElement.addEventListener("pointerleave",B);let ce=ae=>{ae.preventDefault(),De=!0,cancelAnimationFrame(Ke),Ke=0},se=()=>W(ae=>ae+1);de.addEventListener("webglcontextlost",ce),de.addEventListener("webglcontextrestored",se);let ue=new ResizeObserver(()=>{Ce(),Ne()});ue.observe(Y);let X=new IntersectionObserver(ae=>{we=ae.some(I=>I.isIntersecting),Ne()});X.observe(Y);let re=()=>{Ie=document.visibilityState!=="hidden",Ne()};return document.addEventListener("visibilitychange",re),Ce(),Ne(),()=>{cancelAnimationFrame(Ke),te.current=null,ue.disconnect(),X.disconnect(),window.removeEventListener("pointermove",D),window.removeEventListener("pointerdown",b),window.removeEventListener("pointerup",G),window.removeEventListener("pointercancel",G),document.documentElement.removeEventListener("pointerleave",B),document.removeEventListener("visibilitychange",re),de.removeEventListener("webglcontextlost",ce),de.removeEventListener("webglcontextrestored",se),ie.isContextLost()||(ie.deleteVertexArray(Re),ie.deleteProgram(Le.program))}},[le]),(0,jx.jsx)("div",{ref:E,className:`light-rays${w?` ${w}`:""}`,style:S,children:(0,jx.jsx)("canvas",{ref:U,className:"light-rays__canvas","aria-hidden":"true"})})},$x=YI;var Jn=tt(ua(),1);var no=tt(zt(),1),ZI=5e6,ir=160,Uh=["lens","blob","cube","pill","torus","prism","diamond"],ev={lens:1.02,blob:1.08,cube:1.32,pill:1.02,torus:1,prism:1.18,diamond:1.05},Mw={lens:[0,0,0],blob:[.2,0,0],cube:[-.48,.62,0],pill:[0,0,0],torus:[-.5,.18,0],prism:[-.3,.45,0],diamond:[-.35,.5,0]},Al={lens:[0,0],blob:[1,0],cube:[1,0],pill:[0,0],torus:[0,1],prism:[1,0],diamond:[1,0]},KI=/\.(mp4|webm|ogv|ogg|mov|m4v)(\?|#|$)/i,JI=`#version 300 es
const vec2 corners[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
void main() {
  gl_Position = vec4(corners[gl_VertexID], 0.0, 1.0);
}`,QI=`#version 300 es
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
}`,ww={lens:`{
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
  }`},jI=`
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
  }`,$I=(t,e,a)=>`#version 300 es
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

float shapeA(vec3 p) ${ww[t]}
float shapeB(vec3 p) ${ww[e]}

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
  ${a?jI:""}
  fragColor = color;
}`,Wt=(t,e,a)=>Math.min(a,Math.max(e,t)),Cw=t=>{let e=String(t||"").trim(),a=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e);if(a){let i=a[1].length===3?a[1].replace(/./g,s=>s+s):a[1];return[0,2,4].map(s=>parseInt(i.slice(s,s+2),16)/255).concat(1)}let n=/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,/]+([\d.]+%?))?/i.exec(e);if(n){let i=n[4]===void 0?1:n[4].endsWith("%")?parseFloat(n[4])/100:parseFloat(n[4]);return[n[1],n[2],n[3]].map(s=>Wt(parseFloat(s)/255,0,1)).concat(Wt(i,0,1))}return null},Tw=(t,e,a)=>{let n=t.createShader(e);return n?(t.shaderSource(n,a),t.compileShader(n),n):null},eR=t=>{let e=Wt(t,0,1);return e*e*e*(e*(e*6-15)+10)},El=(t,e,a)=>{let n=Math.cos(t/2),i=Math.sin(t/2),s=Math.cos(e/2),r=Math.sin(e/2),o=Math.cos(a/2),l=Math.sin(a/2);return[i*s*o-n*r*l,n*r*o+i*s*l,n*s*l-i*r*o,n*s*o+i*r*l]},Nh=(t,e)=>[t[3]*e[0]+t[0]*e[3]+t[1]*e[2]-t[2]*e[1],t[3]*e[1]-t[0]*e[2]+t[1]*e[3]+t[2]*e[0],t[3]*e[2]+t[0]*e[1]-t[1]*e[0]+t[2]*e[3],t[3]*e[3]-t[0]*e[0]-t[1]*e[1]-t[2]*e[2]],tv=(t,e,a)=>{let n=t[0]*e[0]+t[1]*e[1]+t[2]*e[2]+t[3]*e[3],i=n<0?e.map(u=>-u):e;if(n=Math.abs(n),n>.9995){let u=t.map((h,f)=>h+(i[f]-h)*a),d=Math.hypot(...u);return u.map(h=>h/d)}let s=Math.acos(n),r=Math.sin(s),o=Math.sin((1-a)*s)/r,l=Math.sin(a*s)/r;return t.map((u,d)=>u*o+i[d]*l)},Lw=(t,e)=>[Math.sin(t*.37)*e*.35+Math.sin(t*.71+1.3)*e*.12,Math.sin(t*.29+.8)*e*.2+Math.cos(t*.53)*e*.08],tR=([t,e,a,n])=>[1-2*(e*e+a*a),2*(t*e+a*n),2*(t*a-e*n),2*(t*e-a*n),1-2*(t*t+a*a),2*(e*a+t*n),2*(t*a+e*n),2*(e*a-t*n),1-2*(t*t+e*e)],aR=({text:t="Look closer.",textColor:e,fontFamily:a,fontWeight:n=600,fontSize:i,src:s,fit:r="cover",background:o="transparent",shape:l="torus",shapes:u,size:d=260,refraction:h=1,dispersion:f=.35,reflection:p=1,frost:x=0,color:_="#ffffff",tint:m=0,shadow:c=.5,elevation:g=.4,interaction:v="follow",smoothness:y=.5,wobble:C=.5,spin:L=.3,idle:A=!0,morphOnClick:P=!0,onShapeChange:w,position:S=[.5,.5],intro:E=!0,maxDevicePixelRatio:U=2,className:te="",style:le,children:W})=>{let ne=(0,Jn.useRef)(null),ge=(0,Jn.useRef)(null),Y=(0,Jn.useRef)(null),de=(0,Jn.useRef)(null),[ie,Le]=(0,Jn.useState)(0),xe=Array.isArray(u)&&u.length?u.filter(me=>Uh.includes(me)):Uh,Re={text:String(t??""),textColor:e,fontFamily:a,fontWeight:n,fontSize:i,src:s,fit:r,background:Cw(o)||[0,0,0,0],shape:Uh.includes(l)?l:"torus",cycle:xe.length?xe:Uh,size:Math.max(16,d),ior:1+.5*Wt(h,0,2),dispersion:Wt(f,0,1),reflection:Wt(p,0,2),frost:Wt(x,0,1),color:Cw(_)||[1,1,1,1],tint:Wt(m,0,1),shadow:Wt(c,0,1),elevation:Wt(g,0,3),interaction:v,smoothness:Wt(y,0,1),wobble:Wt(C,0,1),spin:L,idle:A,morphOnClick:P,onShapeChange:w,position:[Wt(S?.[0]??.5,0,1),Wt(S?.[1]??.5,0,1)],intro:E,maxRatio:Wt(U,.5,3)},ve=(0,Jn.useRef)(Re);return ve.current=Re,(0,Jn.useEffect)(()=>{de.current?.()}),(0,Jn.useEffect)(()=>{let me=ne.current,$=ge.current;if(!me||!$)return;let M=$.getContext("webgl2",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});if(!M)return;let _e=M.getExtension("KHR_parallel_shader_compile"),k=Tw(M,M.VERTEX_SHADER,JI),be=new Map,Ae=H=>{let V=H==="content"?H:`${H}>${Ne.ratio<1.75?1:0}`;if(be.has(V))return be.get(V);let[z,pe,Se]=V.split(">"),Pe=Tw(M,M.FRAGMENT_SHADER,V==="content"?QI:$I(z,pe,Se==="1")),Oe=M.createProgram();M.attachShader(Oe,k),M.attachShader(Oe,Pe),M.linkProgram(Oe);let ze={program:Oe,fragment:Pe,uniforms:null,failed:!1};return be.set(V,ze),ze},Ke=H=>{if(H.failed)return!1;if(H.uniforms)return!0;if(_e&&!M.getProgramParameter(H.program,_e.COMPLETION_STATUS_KHR))return!1;if(!M.getProgramParameter(H.program,M.LINK_STATUS))return console.error(M.getShaderInfoLog(H.fragment)||M.getProgramInfoLog(H.program)),H.failed=!0,!1;let V={},z=M.getProgramParameter(H.program,M.ACTIVE_UNIFORMS);for(let pe=0;pe<z;pe++){let Se=M.getActiveUniform(H.program,pe);Se&&(V[Se.name]=M.getUniformLocation(H.program,Se.name))}return H.uniforms=V,!0},R=window.matchMedia("(prefers-reduced-motion: reduce)").matches,we=M.createVertexArray(),Ie=()=>{let H=M.createTexture();return M.bindTexture(M.TEXTURE_2D,H),M.texParameteri(M.TEXTURE_2D,M.TEXTURE_MIN_FILTER,M.LINEAR_MIPMAP_LINEAR),M.texParameteri(M.TEXTURE_2D,M.TEXTURE_MAG_FILTER,M.LINEAR),M.texParameteri(M.TEXTURE_2D,M.TEXTURE_WRAP_S,M.CLAMP_TO_EDGE),M.texParameteri(M.TEXTURE_2D,M.TEXTURE_WRAP_T,M.CLAMP_TO_EDGE),M.texImage2D(M.TEXTURE_2D,0,M.RGBA,1,1,0,M.RGBA,M.UNSIGNED_BYTE,new Uint8Array(4)),M.generateMipmap(M.TEXTURE_2D),H},De=Ie(),Te=Ie(),Ge=M.createTexture();M.bindTexture(M.TEXTURE_2D,Ge),M.texParameteri(M.TEXTURE_2D,M.TEXTURE_MIN_FILTER,M.LINEAR),M.texParameteri(M.TEXTURE_2D,M.TEXTURE_MAG_FILTER,M.LINEAR),M.texParameteri(M.TEXTURE_2D,M.TEXTURE_WRAP_S,M.CLAMP_TO_EDGE),M.texParameteri(M.TEXTURE_2D,M.TEXTURE_WRAP_T,M.CLAMP_TO_EDGE),M.texImage2D(M.TEXTURE_2D,0,M.RGBA,ir,ir,0,M.RGBA,M.UNSIGNED_BYTE,null);let Ce=M.createFramebuffer();M.bindFramebuffer(M.FRAMEBUFFER,Ce),M.framebufferTexture2D(M.FRAMEBUFFER,M.COLOR_ATTACHMENT0,M.TEXTURE_2D,Ge,0),M.bindFramebuffer(M.FRAMEBUFFER,null);let Fe=document.createElement("canvas"),Ne={width:1,height:1,ratio:1},ke={src:null,clip:null,image:null,ready:!1,width:1,height:1},D={key:"",ready:!1},b={x:0,y:0,inside:!1,down:!1,grabbed:!1,offsetX:0,offsetY:0,startX:0,startY:0},B={x:0,y:0,vx:0,vy:0,spin:0,ripple:0,dirX:1,dirY:0,anchorX:0,anchorY:0},G={stretch:1,vstretch:0,tiltX:0,vtiltX:0,tiltY:0,vtiltY:0,scale:0,vscale:0},ce=!1,se=!1,ue={from:ve.current.shape,to:ve.current.shape,t:1,pending:null},X=ve.current.shape,re=ve.current.intro&&!R&&ie===0?0:1;re===1&&(G.scale=1);let ae=0,I=Math.random()*20,fe=0,q=!1,Q=0,K=0,ye=1e3/60,F=0,N=!1,Z=!0,he=document.visibilityState!=="hidden",oe=!1,J=null,Ee=()=>{let H=ve.current,V=getComputedStyle(me),z=H.fontFamily||V.fontFamily||"sans-serif",pe=H.textColor||V.color||"#ffffff",Se=$.width,Pe=$.height,Oe=[H.text,z,pe,H.fontWeight,H.fontSize,Se,Pe].join("|");if(Oe===D.key)return;D.key=Oe,Fe.width=Se,Fe.height=Pe;let ze=Fe.getContext("2d");ze.clearRect(0,0,Se,Pe);let Ye=H.text.split(`
`);if(H.text.trim()){let We=Ne.ratio,je=qt=>`${H.fontWeight} ${qt}px ${z}`,ot=H.fontSize?H.fontSize*We:Pe*.36;if(!H.fontSize){ze.font=je(100);let qt=Math.max(...Ye.map(li=>ze.measureText(li).width),1);ot=Math.min(Se*.84*100/qt,Pe*.64/(Ye.length*1.02))}ze.font=je(ot),ze.fillStyle=pe,ze.textAlign="center",ze.textBaseline="alphabetic","letterSpacing"in ze&&(ze.letterSpacing=`${-.03*ot}px`);let xt=ze.measureText("Hg"),vt=xt.actualBoundingBoxAscent||ot*.72,St=xt.actualBoundingBoxDescent||ot*.2,Ze=ot*1.02,Ot=Ze*(Ye.length-1)+vt+St,ut=(Pe-Ot)/2+vt;Ye.forEach(qt=>{ze.fillText(qt,Se/2,ut),ut+=Ze})}M.bindTexture(M.TEXTURE_2D,Te),M.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),M.texImage2D(M.TEXTURE_2D,0,M.RGBA,M.RGBA,M.UNSIGNED_BYTE,Fe),M.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),M.generateMipmap(M.TEXTURE_2D),D.ready=!!H.text.trim()},Be=()=>{ke.clip&&(ke.clip.pause(),ke.clip.removeAttribute("src"),ke.clip.load(),ke.clip=null)},qe=()=>{let H=ve.current;if(H.src!==ke.src&&(Be(),ke.src=H.src,ke.ready=!1,ke.image=null,!!H.src))if(KI.test(H.src)){let V=document.createElement("video");V.crossOrigin="anonymous",V.muted=!0,V.loop=!0,V.playsInline=!0,V.autoplay=!0,V.preload="auto",V.src=H.src,V.addEventListener("loadeddata",()=>{ke.clip===V&&(ke.width=V.videoWidth||1,ke.height=V.videoHeight||1,ke.ready=!0,$e())}),V.play().catch(()=>{}),ke.clip=V}else{let V=new Image;V.crossOrigin="anonymous",V.decoding="async",V.onload=()=>{q||ke.image!==V||(ke.width=V.naturalWidth||1,ke.height=V.naturalHeight||1,M.bindTexture(M.TEXTURE_2D,De),M.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),M.texImage2D(M.TEXTURE_2D,0,M.RGBA,M.RGBA,M.UNSIGNED_BYTE,V),M.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),M.generateMipmap(M.TEXTURE_2D),ke.ready=!0,$e())},V.src=H.src,ke.image=V}},Xe=!1,Je=()=>{let H=ve.current,V=me.getBoundingClientRect(),z=Math.max(1,V.width),pe=Math.max(1,V.height),Se=Math.min(window.devicePixelRatio||1,H.maxRatio,Math.sqrt(ZI/(z*pe))),Pe=Math.max(1,Math.round(z*Se)),Oe=Math.max(1,Math.round(pe*Se));if(($.width!==Pe||$.height!==Oe)&&($.width=Pe,$.height=Oe),Ne.width=z,Ne.height=pe,Ne.ratio=Pe/z,!ce)B.x=H.position[0]*z,B.y=H.position[1]*pe,B.anchorX=B.x,B.anchorY=B.y,ce=!0;else if(H.interaction==="drag"){let ze=dt()*1.08;B.anchorX=Wt(B.anchorX,ze,Math.max(ze,z-ze)),B.anchorY=Wt(B.anchorY,ze,Math.max(ze,pe-ze))}Ee()},Pt=()=>{Xe=!0,$e()},dt=()=>{let H=ve.current;return Math.min(H.size/2,Math.min(Ne.width,Ne.height)*.36)},gt=(H,V)=>{M.activeTexture(M.TEXTURE0),M.bindTexture(M.TEXTURE_2D,De),M.uniform1i(H.uMedia,0),M.activeTexture(M.TEXTURE1),M.bindTexture(M.TEXTURE_2D,Te),M.uniform1i(H.uText,1),M.uniform2f(H.uView,Ne.width,Ne.height),M.uniform1f(H.uRatio,Ne.ratio);let z=[0,0,1,1];if(ke.ready){let Se=Ne.width/Ne.height,Pe=ke.width/ke.height;if(Pe>Se==(V.fit!=="contain")){let Oe=Pe/Se;z=[(1-Oe)/2,0,Oe,1]}else{let Oe=Se/Pe;z=[0,(1-Oe)/2,1,Oe]}}M.uniform4f(H.uMediaRect,z[0],z[1],z[2],z[3]),M.uniform1f(H.uMediaOn,ke.ready?1:0),M.uniform1f(H.uTextOn,D.ready?1:0);let pe=V.background;M.uniform4f(H.uBackground,pe[0]*pe[3],pe[1]*pe[3],pe[2]*pe[3],pe[3])},_t=()=>{let H=ve.current,V=dt(),z=H.idle&&!R?Lw(I,V):[0,0],pe=V*1.08;B.anchorX=Wt(B.x,pe,Math.max(pe,Ne.width-pe))-z[0],B.anchorY=Wt(B.y,pe,Math.max(pe,Ne.height-pe))-z[1]},Ve=(H,V,z,pe,Se)=>{let Pe=`v${H}`,Oe=Math.max(1,Math.ceil(Se/(1/240))),ze=Se/Oe;for(let We=0;We<Oe;We++)G[Pe]+=(z*z*(V-G[H])-2*pe*z*G[Pe])*ze,G[H]+=G[Pe]*ze;let Ye=Math.abs(V-G[H])<5e-4&&Math.abs(G[Pe])<.002;return Ye&&(G[H]=V,G[Pe]=0),!Ye},Fa=H=>{if(fe=0,Xe&&(Xe=!1,Je()),oe)return;let V=H-K;if(K=H,V>2&&V<100&&(ye+=(V-ye)*.1),N&&F<Math.round(12/ye)-1){F+=1,Z&&he&&(fe=requestAnimationFrame(Fa));return}F=0;let z=ve.current,pe=Wt((H-Q)/1e3||0,0,.05);Q=Math.max(Q,H),ae+=pe;let Se=!1;if(z.shape!==X&&(X=z.shape,ue.pending=z.shape),ue.pending&&ue.t>=1){let Mt=`${ue.to}>${ue.pending}`,Hi=Ae(Mt);Ke(Hi)&&(Ae(`${ue.pending}>${ue.pending}`),ue.from=ue.to,ue.to=ue.pending,ue.pending=null,ue.t=0,G.vstretch-=2.5*z.wobble,ue.to!==ue.from&&z.onShapeChange?.(ue.to)),Se=!0}if(ue.t<1&&(ue.t=Math.min(1,ue.t+pe/(R?.35:.85)),Se=!0),z.morphOnClick&&z.cycle.length>1&&!ue.pending){let Mt=z.cycle.indexOf(ue.to);Ae(`${ue.to}>${z.cycle[(Mt+1)%z.cycle.length]}`)}let Pe=dt();!b.grabbed&&z.interaction!=="drag"&&(B.anchorX=z.position[0]*Ne.width,B.anchorY=z.position[1]*Ne.height);let Oe=z.idle&&!R;Oe&&!b.grabbed&&(I+=pe,Se=!0);let ze=Oe?Lw(I,Pe):[0,0],Ye=B.anchorX+ze[0],We=B.anchorY+ze[1];z.interaction==="follow"&&b.inside&&(Ye=b.x,We=b.y);let je=(b.grabbed?34:24)*Math.pow(.18,z.smoothness)*(R?1.6:1),ot=Math.max(1,Math.ceil(pe/(1/240))),xt=pe/ot;if(b.grabbed&&(Ye=b.x-b.offsetX,We=b.y-b.offsetY,se=!1),se){let Mt=Pe*1.08;for(let Hi=0;Hi<ot;Hi++){B.x+=B.vx*xt,B.y+=B.vy*xt;let du=Math.exp(-xt*1.4);B.vx*=du,B.vy*=du,(B.x<Mt||B.x>Ne.width-Mt)&&(B.x=Wt(B.x,Mt,Math.max(Mt,Ne.width-Mt)),G.vstretch-=Math.min(4,Math.abs(B.vx)*.0016)*z.wobble,B.vx*=-.62),(B.y<Mt||B.y>Ne.height-Mt)&&(B.y=Wt(B.y,Mt,Math.max(Mt,Ne.height-Mt)),G.vstretch-=Math.min(4,Math.abs(B.vy)*.0016)*z.wobble,B.vy*=-.62)}Math.hypot(B.vx,B.vy)<30&&(se=!1,_t()),Se=!0}else{for(let Mt=0;Mt<ot;Mt++)B.vx+=(je*je*(Ye-B.x)-2*.86*je*B.vx)*xt,B.vy+=(je*je*(We-B.y)-2*.86*je*B.vy)*xt,B.x+=B.vx*xt,B.y+=B.vy*xt;(Math.abs(Ye-B.x)+Math.abs(We-B.y)>.05||Math.hypot(B.vx,B.vy)>.5)&&(Se=!0)}let vt=Math.hypot(B.vx,B.vy);vt>1&&(B.dirX=B.vx/vt,B.dirY=B.vy/vt);let St=1+Wt(vt/1800,0,.55)*z.wobble*(R?0:1);Se=Ve("stretch",St,13,.32,pe)||Se;let Ze=R?0:45e-5;Se=Ve("tiltX",Wt(B.vy*Ze,-.7,.7),9,.5,pe)||Se,Se=Ve("tiltY",Wt(B.vx*Ze,-.7,.7),9,.5,pe)||Se,!R&&(ue.to==="blob"||ue.from==="blob"&&ue.t<1)&&(Se=!0),!R&&z.spin&&(B.spin+=pe*z.spin,Se=!0);let Ot=ue.t<1?`${ue.from}>${ue.to}`:`${ue.to}>${ue.to}`,ut=Ae(Ot);if(Ke(ut)?J=ut:Se=!0,J&&(re<1&&(re=Math.min(1,re+pe/.5),Se=!0),Se=Ve("scale",1,11,.52,pe)||Se),B.ripple+=((ue.t<1?.05*z.wobble*Math.sin(Math.PI*ue.t):0)-B.ripple)*(1-Math.exp(-pe/.08)),ke.clip&&ke.ready&&!ke.clip.paused&&(M.bindTexture(M.TEXTURE_2D,De),M.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),M.texImage2D(M.TEXTURE_2D,0,M.RGBA,M.RGBA,M.UNSIGNED_BYTE,ke.clip),M.pixelStorei(M.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),M.generateMipmap(M.TEXTURE_2D),Se=!0),!J){let Mt=Ae("content");Ke(Mt)&&(M.viewport(0,0,$.width,$.height),M.clearColor(0,0,0,0),M.clear(M.COLOR_BUFFER_BIT),M.useProgram(Mt.program),M.bindVertexArray(we),gt(Mt.uniforms,z),M.drawArrays(M.TRIANGLES,0,3)),Z&&he&&(fe=requestAnimationFrame(Fa));return}let qt=eR(ue.t),li=ev[ue.from]+(ev[ue.to]-ev[ue.from])*qt,La=Pe/li,ui=Math.max(.001,G.scale),Xt=El(...Mw[ue.from]),$a=El(...Mw[ue.to]),la=tv(Xt,$a,qt),_a=Al[ue.from][0]+(Al[ue.to][0]-Al[ue.from][0])*qt,za=Al[ue.from][1]+(Al[ue.to][1]-Al[ue.from][1])*qt,Co=B.spin%(Math.PI*2),Fi=tv([0,0,0,1],El(0,Co,0),_a),pL=tv([0,0,0,1],El(0,0,Co),za);la=Nh(Nh(El(Math.sin(B.spin*.6)*.18*_a,0,0),Fi),la),la=Nh(pL,la),la=Nh(El(G.tiltX,G.tiltY,0),la);let zi=tR(la),Ar=Math.max(.2,G.stretch),ki=1/Math.sqrt(Ar),Cd=B.dirX,Td=-B.dirY,mL=[1/ki+(1/Ar-1/ki)*Cd*Cd,(1/Ar-1/ki)*Cd*Td,0,(1/Ar-1/ki)*Cd*Td,1/ki+(1/Ar-1/ki)*Td*Td,0,0,0,1/ki],gL=[zi[0],zi[3],zi[6],zi[1],zi[4],zi[7],zi[2],zi[5],zi[8]],Cy=new Float32Array(9);for(let Mt=0;Mt<3;Mt++)for(let Hi=0;Hi<3;Hi++){let du=0;for(let Ed=0;Ed<3;Ed++)du+=gL[Ed*3+Hi]*mL[Mt*3+Ed];Cy[Mt*3+Hi]=du/(La*ui)}let xL=Math.min(Ar,ki),vL=Math.max(Ar,ki),uu=Math.max(Ne.width,Ne.height)*1.6,cu=La*(.35+z.elevation),yL=Ne.height-B.y,Ty=Ne.width/2+(B.x-Ne.width/2)*((uu-cu)/uu),Ly=Ne.height/2+(yL-Ne.height/2)*((uu-cu)/uu),Ld=Y.current;if(Ld){let Mt=Pe*ui*2;Ld.style.width=`${Mt.toFixed(1)}px`,Ld.style.height=`${Mt.toFixed(1)}px`,Ld.style.transform=`translate3d(${(B.x-Mt/2).toFixed(1)}px, ${(B.y-Mt/2).toFixed(1)}px, 0)`}let ea=J.uniforms;M.useProgram(J.program),M.bindVertexArray(we),gt(ea,z),M.uniform1f(ea.uFocal,uu),M.uniform3f(ea.uCenter,Ty,Ly,cu),M.uniformMatrix3fv(ea.uInverse,!1,Cy),M.uniform1f(ea.uScale,La*ui*xL);let Ay=Pe*ui*vL*1.08+2;M.uniform1f(ea.uBound,Ay),M.uniform1f(ea.uMorph,qt),M.uniform1f(ea.uRipple,B.ripple),M.uniform1f(ea.uTime,R?0:ae),M.uniform1f(ea.uIor,z.ior),M.uniform1f(ea.uDispersion,z.dispersion),M.uniform1f(ea.uReflection,z.reflection),M.uniform1f(ea.uFrost,z.frost),M.uniform4f(ea.uTint,z.color[0],z.color[1],z.color[2],z.tint*1.6),M.uniform1f(ea.uShadow,z.shadow);let _s=[-.42,.55,1],Um=Math.hypot(..._s);M.uniform3f(ea.uLight,_s[0]/Um,_s[1]/Um,_s[2]/Um),M.uniform1f(ea.uPresence,re);let Ad=Ay*1.6*(ir/(ir-6))+1,_L=Ty+_s[0]/_s[2]*cu,bL=Ly+_s[1]/_s[2]*cu;M.uniform4f(ea.uShadowBox,_L-Ad,bL-Ad,Ad*2,Ad*2),M.uniform2f(ea.uShadowSize,ir,ir),M.uniform1i(ea.uShadowMap,2),M.activeTexture(M.TEXTURE2),M.bindTexture(M.TEXTURE_2D,null),z.shadow>0&&(M.bindFramebuffer(M.FRAMEBUFFER,Ce),M.viewport(0,0,ir,ir),M.uniform1f(ea.uPass,1),M.drawArrays(M.TRIANGLES,0,3),M.bindFramebuffer(M.FRAMEBUFFER,null),M.bindTexture(M.TEXTURE_2D,Ge)),M.viewport(0,0,$.width,$.height),M.clearColor(0,0,0,0),M.clear(M.COLOR_BUFFER_BIT),M.uniform1f(ea.uPass,0),M.drawArrays(M.TRIANGLES,0,3),N=!b.grabbed&&!se&&ue.t>=1&&!ue.pending&&re>=1&&Math.abs(z.spin)<=1&&Math.hypot(B.vx,B.vy)<120&&Math.abs(G.vstretch)+Math.abs(G.vtiltX)+Math.abs(G.vtiltY)+Math.abs(G.vscale)<.05,Se&&Z&&he&&(fe=requestAnimationFrame(Fa))},$e=()=>{fe||oe||!Z||!he||(Q=performance.now(),fe=requestAnimationFrame(Fa))};de.current=()=>{N=!1,qe(),Pt(),$e()};let ya=H=>{let V=me.getBoundingClientRect();return{x:H.clientX-V.left,y:H.clientY-V.top,inside:H.clientX>=V.left&&H.clientX<=V.right&&H.clientY>=V.top&&H.clientY<=V.bottom}},fn=H=>{let V=ya(H);b.x=V.x,b.y=V.y,b.inside=V.inside,(V.inside||b.grabbed)&&(N=!1),$e()},Wa=H=>{let V=ve.current,z=ya(H);if(!z.inside)return;b.x=z.x,b.y=z.y,b.inside=!0,b.down=!0;let pe=Math.hypot(z.x-B.x,z.y-B.y)<dt()*1.1;V.interaction==="drag"&&pe&&(b.grabbed=!0,me.setAttribute("data-grabbing",""),se=!1,b.offsetX=z.x-B.x,b.offsetY=z.y-B.y),b.startX=z.x,b.startY=z.y,N=!1,$e()},hn=H=>{let V=ve.current;if(!b.down)return;b.down=!1;let z=ya(H),pe=Math.hypot(z.x-b.startX,z.y-b.startY)>6,Se=Math.hypot(z.x-B.x,z.y-B.y)<dt()*1.1;if(b.grabbed&&(b.grabbed=!1,me.removeAttribute("data-grabbing"),se=Math.hypot(B.vx,B.vy)>60,se||_t()),!pe&&Se&&z.inside&&(G.vstretch-=3*V.wobble,V.morphOnClick&&V.cycle.length>1)){let Pe=V.cycle.indexOf(ue.pending||ue.to);ue.pending=V.cycle[(Pe+1)%V.cycle.length]}H.pointerType!=="mouse"&&(b.inside=!1),N=!1,$e()},Bi=()=>{N=!1,b.inside=!1,b.down=!1,b.grabbed&&(b.grabbed=!1,me.removeAttribute("data-grabbing"),_t()),$e()};window.addEventListener("pointermove",fn,{passive:!0}),window.addEventListener("pointerdown",Wa,{passive:!0}),window.addEventListener("pointerup",hn,{passive:!0}),window.addEventListener("pointercancel",Bi,{passive:!0}),document.documentElement.addEventListener("pointerleave",Bi);let Cr=H=>{H.preventDefault(),oe=!0,cancelAnimationFrame(fe),fe=0},Tr=()=>Le(H=>H+1);$.addEventListener("webglcontextlost",Cr),$.addEventListener("webglcontextrestored",Tr);let Lr=new ResizeObserver(()=>{Pt(),$e()});Lr.observe(me);let ys=()=>{ke.clip&&(Z&&he?ke.clip.play().catch(()=>{}):ke.clip.pause())},wo=new IntersectionObserver(H=>{Z=H.some(V=>V.isIntersecting),ys(),$e()});wo.observe(me);let T=()=>{he=document.visibilityState!=="hidden",ys(),$e()};document.addEventListener("visibilitychange",T);let j=new MutationObserver(()=>{Ee(),$e()});return j.observe(document.documentElement,{attributes:!0,attributeFilter:["class","style","data-theme"]}),document.fonts?.ready&&document.fonts.ready.then(()=>{q||(D.key="",Ee(),$e())}),Pt(),Ae("content"),Ae(`${ve.current.shape}>${ve.current.shape}`),qe(),$e(),()=>{q=!0,cancelAnimationFrame(fe),de.current=null,Lr.disconnect(),wo.disconnect(),j.disconnect(),window.removeEventListener("pointermove",fn),window.removeEventListener("pointerdown",Wa),window.removeEventListener("pointerup",hn),window.removeEventListener("pointercancel",Bi),document.documentElement.removeEventListener("pointerleave",Bi),document.removeEventListener("visibilitychange",T),$.removeEventListener("webglcontextlost",Cr),$.removeEventListener("webglcontextrestored",Tr),Be(),M.isContextLost()||(be.forEach(H=>{M.deleteProgram(H.program),M.deleteShader(H.fragment)}),M.deleteShader(k),M.deleteTexture(De),M.deleteTexture(Te),M.deleteTexture(Ge),M.deleteFramebuffer(Ce),M.deleteVertexArray(we))}},[ie]),(0,no.jsxs)("div",{ref:ne,className:`fluid-glass${te?` ${te}`:""}`,style:le,"data-interaction":v,"data-clickable":P?"":void 0,children:[(0,no.jsx)("canvas",{ref:ge,className:"fluid-glass__canvas","aria-hidden":"true"}),(0,no.jsx)("div",{ref:Y,className:"fluid-glass__handle","aria-hidden":"true"}),t?(0,no.jsx)("p",{className:"fluid-glass__label",children:t}):null,W?(0,no.jsx)("div",{className:"fluid-glass__content",children:W}):null]})},Aw=aR;var ia=tt(ua(),1);var FF=tt(ua());var Gw=tt(zt());function Tn({icon:t,size:e=18,strokeWidth:a=1.75,color:n="currentColor",className:i,style:s,...r}){return t?(0,Gw.jsx)(t,{size:e,strokeWidth:a,color:n,className:i,style:s,...r}):null}var Ew=Sc,Iw=er,Rw=Mc,Dw=wc,Pw=Cc,Uw=tr,Nw=Lc,Ow=ar,Bw=is,Fw=Dc,zw=bc,kw=_c,Hw=Rc,Vw=yc;var Ue=tt(zt(),1),nv=typeof window>"u"?ia.useEffect:ia.useLayoutEffect,nR={dark:{"--mb-surface":"linear-gradient(180deg, #1a1820 0%, #121116 100%)","--mb-edge":"rgba(255, 255, 255, 0.07)","--mb-highlight":"rgba(255, 255, 255, 0.06)","--mb-shadow":"0 24px 48px -28px rgba(0, 0, 0, 0.85), 0 8px 18px -12px rgba(0, 0, 0, 0.6)","--mb-tile":"linear-gradient(180deg, #3a3644 0%, #27242f 100%)","--mb-tile-edge":"rgba(255, 255, 255, 0.07)","--mb-tile-highlight":"rgba(255, 255, 255, 0.12)","--mb-tile-shadow":"0 4px 10px -4px rgba(0, 0, 0, 0.7)","--mb-well":"rgba(255, 255, 255, 0.03)","--mb-well-edge":"rgba(255, 255, 255, 0.06)","--mb-ink":"#f4f4f5","--mb-muted":"rgba(244, 244, 245, 0.6)","--mb-faint":"rgba(244, 244, 245, 0.3)","--mb-line":"rgba(244, 244, 245, 0.1)","--mb-secondary":"#a1a1aa","--mb-secondary-ink":"#121016","--mb-cursor-stroke":"rgba(18, 16, 22, 0.9)","--mb-ring":"rgba(18, 16, 22, 0.85)","--mb-focus":"rgba(244, 244, 245, 0.5)","--mb-glow-alpha":.85,"--mb-spot-alpha":.07},light:{"--mb-surface":"linear-gradient(180deg, #ffffff 0%, #f7f7f9 100%)","--mb-edge":"rgba(24, 24, 27, 0.08)","--mb-highlight":"rgba(255, 255, 255, 1)","--mb-shadow":"0 24px 48px -30px rgba(24, 24, 27, 0.28), 0 8px 18px -14px rgba(24, 24, 27, 0.16)","--mb-tile":"linear-gradient(180deg, #ffffff 0%, #f6f6f8 100%)","--mb-tile-edge":"rgba(24, 24, 27, 0.08)","--mb-tile-highlight":"rgba(255, 255, 255, 1)","--mb-tile-shadow":"0 4px 10px -5px rgba(24, 24, 27, 0.22)","--mb-well":"rgba(24, 24, 27, 0.025)","--mb-well-edge":"rgba(24, 24, 27, 0.06)","--mb-ink":"#18181b","--mb-muted":"rgba(24, 24, 27, 0.6)","--mb-faint":"rgba(24, 24, 27, 0.3)","--mb-line":"rgba(24, 24, 27, 0.08)","--mb-secondary":"#71717a","--mb-secondary-ink":"#ffffff","--mb-cursor-stroke":"#ffffff","--mb-ring":"#ffffff","--mb-focus":"rgba(24, 24, 27, 0.4)","--mb-glow-alpha":.5,"--mb-spot-alpha":.035}},qw={dark:[244,244,245],light:[24,24,27]},iR=150,sR=200,Xw=80,Ww=6,Yw=6,rR=[{title:"Analytics",description:"Track user behavior",visual:"analytics"},{title:"Dashboard",description:"Centralized data view",visual:"dashboard"},{title:"Collaboration",description:"Work together seamlessly",visual:"collaboration",colSpan:2,rowSpan:2},{title:"Automation",description:"Streamline workflows",visual:"automation",colSpan:2,rowSpan:2},{title:"Integration",description:"Connect favorite tools",visual:"integration"},{title:"Security",description:"Enterprise-grade protection",visual:"security"}],sr=(t,e,a)=>Math.min(a,Math.max(e,t)),Ca=t=>t,Zw=t=>{if(!t)return null;let e=String(t).trim(),a=/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e);if(a){let i=a[1].length===3?a[1].replace(/./g,s=>s+s):a[1];return[0,2,4].map(s=>parseInt(i.slice(s,s+2),16))}let n=e.match(/[\d.]+/g);return n&&n.length>=3&&/^(rgba?\(|[\d.\s,]+$)/i.test(e)?n.slice(0,3).map(i=>sr(Math.round(parseFloat(i)),0,255)):null},oR=t=>{let[e,a,n]=t.map(i=>i/255);return .2126*e+.7152*a+.0722*n>.55?"#121016":"#ffffff"},Ai=[3.1,3.8,3.5,4.9,4.4,5.8,5.3,6.9,6.5,8.2,9.4,12.4],lR=(t,e,a)=>{let s=Math.min(...t)*.7,r=Math.max(...t),o=t.map((x,_)=>[_/(t.length-1)*e,6+(1-(x-s)/(r-s))*(a-6-2)]),l=o.length,u=[];for(let x=0;x<l-1;x++)u.push((o[x+1][1]-o[x][1])/(o[x+1][0]-o[x][0]));let d=o.map((x,_)=>_===0?u[0]:_===l-1?u[l-2]:u[_-1]*u[_]>0?(u[_-1]+u[_])/2:0);for(let x=0;x<l-1;x++){if(u[x]===0){d[x]=0,d[x+1]=0;continue}let _=d[x]/u[x],m=d[x+1]/u[x],c=_*_+m*m;if(c>9){let g=3/Math.sqrt(c);d[x]=g*_*u[x],d[x+1]=g*m*u[x]}}let h=`M${o[0][0].toFixed(2)},${o[0][1].toFixed(2)}`,f=[];for(let x=0;x<l-1;x++){let[_,m]=o[x],[c,g]=o[x+1],v=(c-_)/3,y=[_+v,m+d[x]*v],C=[c-v,g-d[x+1]*v];h+=` C${y[0].toFixed(2)},${y[1].toFixed(2)} ${C[0].toFixed(2)},${C[1].toFixed(2)} ${c.toFixed(2)},${g.toFixed(2)}`;for(let L=0;L<12;L++){let A=L/12,P=1-A;f.push([P*P*P*_+3*P*P*A*y[0]+3*P*A*A*C[0]+A*A*A*c,P*P*P*m+3*P*P*A*y[1]+3*P*A*A*C[1]+A*A*A*g])}}f.push(o[l-1]);let p=`${h} L${e.toFixed(2)},${a.toFixed(2)} L0,${a.toFixed(2)} Z`;return{line:h,area:p,samples:f}},uR=(t,e)=>{let a=1;for(;a<t.length-1&&t[a][0]<e;)a++;let[n,i]=t[a-1],[s,r]=t[a],o=s===n?0:sr((e-n)/(s-n),0,1);return i+(r-i)*o},cR=()=>{let t=(0,ia.useRef)(null),e=(0,ia.useRef)(null),a=(0,ia.useRef)(null),n=(0,ia.useRef)(null),i=(0,ia.useRef)(null),s=(0,ia.useRef)(null),[r,o]=(0,ia.useState)(null);nv(()=>{let h=e.current;if(!h)return;let f=()=>{let x={width:h.clientWidth,height:h.clientHeight};o(_=>_&&_.width===x.width&&_.height===x.height?_:x)};f();let p=new ResizeObserver(f);return p.observe(h),()=>p.disconnect()},[]);let l=(0,ia.useMemo)(()=>r&&r.width>4&&r.height>4?lR(Ai,r.width,r.height):null,[r]),u=h=>{let f=e.current,p=t.current,x=a.current,_=n.current,m=i.current,c=s.current;if(!l||!f||!p||!x||!_||!m||!c)return;let g=f.getBoundingClientRect(),v=sr(h.clientX-g.left,0,g.width),y=uR(l.samples,v),C=v/Math.max(1,g.width)*(Ai.length-1),L=Math.floor(C),A=Math.min(Ai.length-1,L+1),P=Ai[L]+(Ai[A]-Ai[L])*(C-L);p.dataset.scrub="",x.style.transform=`translateX(${v.toFixed(1)}px)`,_.style.transform=`translateY(${y.toFixed(1)}px)`,m.textContent=`${P.toFixed(1)}k`,c.textContent=`Oct ${Math.round(C)+1}`};return(0,Ue.jsxs)("div",{ref:t,className:"magic-bento__chart",onPointerMove:u,onPointerDown:u,onPointerLeave:()=>{t.current&&delete t.current.dataset.scrub,i.current&&(i.current.textContent=`${Ai[Ai.length-1].toFixed(1)}k`),s.current&&(s.current.textContent="+18%")},children:[(0,Ue.jsxs)("div",{className:"magic-bento__figure",children:[(0,Ue.jsxs)("span",{ref:i,className:"magic-bento__figure-value",children:[Ai[Ai.length-1].toFixed(1),"k"]}),(0,Ue.jsx)("span",{ref:s,className:"magic-bento__figure-note",children:"+18%"})]}),(0,Ue.jsxs)("div",{ref:e,className:"magic-bento__plot",children:[l&&r&&(0,Ue.jsxs)("svg",{viewBox:`0 0 ${r.width} ${r.height}`,"aria-hidden":"true",children:[(0,Ue.jsx)("path",{className:"magic-bento__chart-area",d:l.area}),(0,Ue.jsx)("path",{className:"magic-bento__chart-line",d:l.line,pathLength:"1"})]}),(0,Ue.jsx)("span",{ref:a,className:"magic-bento__scrub",children:(0,Ue.jsx)("span",{ref:n,className:"magic-bento__scrub-dot"})})]})]})},Kw=[42,58,49,71,63,88,76],dR=()=>(0,Ue.jsxs)("div",{className:"magic-bento__bars",children:[(0,Ue.jsxs)("div",{className:"magic-bento__figure",children:[(0,Ue.jsx)("span",{className:"magic-bento__figure-value",children:"$48.2k"}),(0,Ue.jsx)("span",{className:"magic-bento__figure-note",children:"Weekly"})]}),(0,Ue.jsx)("div",{className:"magic-bento__bars-plot",children:Kw.map((t,e)=>(0,Ue.jsx)("span",{className:"magic-bento__bar","data-peak":t===Math.max(...Kw)?"":void 0,style:Ca({"--h":t/100,"--i":e})},e))})]}),Jw=(0,Ue.jsx)("svg",{width:"16",height:"18",viewBox:"0 0 16 18","aria-hidden":"true",children:(0,Ue.jsx)("path",{d:"M2.2 1.6 13.4 9.9c.5.4.3 1.2-.4 1.3l-4.6.6-2.2 4.2c-.3.6-1.2.5-1.4-.1L1.2 2.4c-.2-.6.5-1.1 1-.8Z",strokeWidth:"1.2",strokeLinejoin:"round"})}),fR=()=>(0,Ue.jsxs)("div",{className:"magic-bento__collab magic-bento__well",children:[(0,Ue.jsx)("span",{className:"magic-bento__doc-title",children:"Launch plan"}),(0,Ue.jsxs)("div",{className:"magic-bento__lines",children:[(0,Ue.jsx)("span",{className:"magic-bento__line",style:Ca({"--w":"92%"})}),(0,Ue.jsx)("span",{className:"magic-bento__line",style:Ca({"--w":"78%"})}),(0,Ue.jsx)("span",{className:"magic-bento__line",style:Ca({"--w":"86%"})}),(0,Ue.jsx)("span",{className:"magic-bento__line",style:Ca({"--w":"44%"})}),(0,Ue.jsx)("span",{className:"magic-bento__line magic-bento__line--gap",style:Ca({"--w":"88%"})}),(0,Ue.jsx)("span",{className:"magic-bento__line",style:Ca({"--w":"70%"}),children:(0,Ue.jsx)("span",{className:"magic-bento__selection",style:Ca({"--from":"18%","--span":"58%"}),children:(0,Ue.jsx)("span",{className:"magic-bento__caret"})})}),(0,Ue.jsx)("span",{className:"magic-bento__line",style:Ca({"--w":"82%"})})]}),(0,Ue.jsxs)("span",{className:"magic-bento__cursor magic-bento__cursor--primary",style:Ca({"--x":"58%","--y":"52%","--i":0,"--path":"magic-bento-path-a"}),children:[Jw,(0,Ue.jsx)("span",{className:"magic-bento__cursor-name",children:"Maya"})]}),(0,Ue.jsxs)("span",{className:"magic-bento__cursor magic-bento__cursor--secondary",style:Ca({"--x":"30%","--y":"24%","--i":1,"--path":"magic-bento-path-b"}),children:[Jw,(0,Ue.jsx)("span",{className:"magic-bento__cursor-name",children:"Leo"})]})]}),Qw=[{label:"Install",time:"8s"},{label:"Build",time:"12s"},{label:"Test",time:"48s"},{label:"Deploy",time:"9s"}],hR=()=>(0,Ue.jsxs)("div",{className:"magic-bento__flow",style:Ca({"--n":Qw.length}),children:[(0,Ue.jsxs)("div",{className:"magic-bento__flow-trigger magic-bento__tile",children:[(0,Ue.jsx)("span",{className:"magic-bento__flow-glyph",children:(0,Ue.jsx)(Tn,{icon:Rw,size:15,strokeWidth:1.8})}),(0,Ue.jsxs)("span",{className:"magic-bento__flow-copy",children:[(0,Ue.jsx)("span",{className:"magic-bento__flow-name",children:"Push to main"}),(0,Ue.jsx)("span",{className:"magic-bento__flow-meta magic-bento__flow-hash",children:"a1c9f3e"})]})]}),(0,Ue.jsxs)("ol",{className:"magic-bento__steps magic-bento__well",children:[(0,Ue.jsx)("span",{className:"magic-bento__rail","aria-hidden":"true",children:(0,Ue.jsx)("span",{className:"magic-bento__rail-fill"})}),Qw.map((t,e)=>(0,Ue.jsxs)("li",{className:"magic-bento__step",style:Ca({"--i":e}),children:[(0,Ue.jsxs)("span",{className:"magic-bento__status",children:[(0,Ue.jsx)("span",{className:"magic-bento__pending"}),(0,Ue.jsx)("span",{className:"magic-bento__spinner"}),(0,Ue.jsx)("span",{className:"magic-bento__done",children:(0,Ue.jsx)(Tn,{icon:Bw,size:11,strokeWidth:2.6})})]}),t.label,(0,Ue.jsx)("span",{className:"magic-bento__step-time",children:t.time})]},t.label))]})]}),av=[{icon:Nw,x:"17%",y:"24%"},{icon:Dw,x:"83%",y:"24%"},{icon:Ew,x:"17%",y:"78%"},{icon:Uw,x:"83%",y:"78%"}],pR=()=>(0,Ue.jsxs)("div",{className:"magic-bento__hub",children:[(0,Ue.jsx)("svg",{className:"magic-bento__hub-links",viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":"true",children:av.map(t=>(0,Ue.jsx)("line",{x1:parseFloat(t.x),y1:parseFloat(t.y),x2:"50",y2:"51",pathLength:"1"},t.x+t.y))}),av.map((t,e)=>(0,Ue.jsx)("span",{className:"magic-bento__packet",style:Ca({"--x":t.x,"--y":t.y,"--i":e})},`packet-${e}`)),av.map((t,e)=>(0,Ue.jsx)("span",{className:"magic-bento__hub-node magic-bento__tile",style:Ca({"--x":t.x,"--y":t.y,"--s":"26px","--i":e+1}),children:(0,Ue.jsx)(Tn,{icon:t.icon,size:14,strokeWidth:1.8})},t.x+t.y)),(0,Ue.jsx)("span",{className:"magic-bento__hub-node magic-bento__tile",style:Ca({"--x":"50%","--y":"51%","--s":"34px","--i":0}),children:(0,Ue.jsx)(Tn,{icon:Ow,size:17,strokeWidth:1.8})})]}),mR=[{icon:Pw,label:"SSO"},{icon:Iw,label:"2FA"}],gR=()=>(0,Ue.jsx)("div",{className:"magic-bento__shield",children:mR.map((t,e)=>(0,Ue.jsxs)("div",{className:"magic-bento__setting magic-bento__tile",children:[(0,Ue.jsx)(Tn,{icon:t.icon,size:14,strokeWidth:1.8}),(0,Ue.jsx)("span",{className:"magic-bento__setting-label",children:t.label}),(0,Ue.jsx)("span",{className:"magic-bento__switch",style:Ca({"--i":e})})]},t.label))}),xR={analytics:cR,dashboard:dR,collaboration:fR,automation:hR,integration:pR,security:gR},jw=new Set(["magic-bento-draw","magic-bento-fade","magic-bento-grow","magic-bento-pop","magic-bento-select","magic-bento-wait","magic-bento-run","magic-bento-check","magic-bento-rail","magic-bento-switch-track","magic-bento-switch-knob"]),vR=new Set(["magic-bento-wait","magic-bento-run","magic-bento-check","magic-bento-rail","magic-bento-fade"]),$w=t=>{let e=t.effect?.getTiming?.();return e?e.iterations!==1/0:!1},eC=t=>t.animationName||"",yR=({items:t=rR,columns:e=4,rowHeight:a=200,gap:n=12,radius:i=20,theme:s="dark",glowColor:r,textAutoHide:o=!0,enableBorderGlow:l=!0,enableSpotlight:u=!0,spotlightRadius:d=300,enableStars:h=!1,particleCount:f=24,enableTilt:p=!1,enableMagnetism:x=!1,clickEffect:_=!0,intro:m=!0,disableAnimations:c=!1,onItemClick:g,className:v="",style:y})=>{let C=(0,ia.useRef)(null),L=(0,ia.useRef)([]),A=(0,ia.useRef)([]),P=(0,ia.useRef)([]),w=(0,ia.useRef)(null),[S,E]=(0,ia.useState)(Math.max(1,Math.round(e))),U=s==="light"?"light":"dark",te=Zw(r)??qw[U],le={items:t,columns:Math.max(1,Math.round(e)),gap:Math.max(0,n),enableBorderGlow:l,enableSpotlight:u,spotlightRadius:Math.max(40,d),enableStars:h,particleCount:sr(Math.round(f),0,120),enableTilt:p,enableMagnetism:x,clickEffect:_,intro:m,disableAnimations:c,onItemClick:g,glow:te},W=(0,ia.useRef)(le);W.current=le,nv(()=>{let ie=C.current;if(!ie)return;let Le=window.matchMedia("(prefers-reduced-motion: reduce)").matches,xe=!W.current.disableAnimations&&!Le,Re=xe&&W.current.intro;xe?ie.dataset.motion="":delete ie.dataset.motion,Re?ie.dataset.intro="":delete ie.dataset.intro;let ve={x:-1e5,y:-1e5,inside:!1,down:-1},me={x:-1e5,y:-1e5,near:0,ready:!1},$=[],M={x:0,y:0,t:-1,duration:1.1,reach:800},_e=[],k=null,be=!0,Ae=0,Ke=0,R=!0,we=!Re,Ie=0,De=0,Te=[],Ge=N=>($[N]||($[N]={hot:0,rx:0,ry:0,tx:0,ty:0,vrx:0,vry:0,vtx:0,vty:0,press:1,vpress:0,stars:0,particles:null,active:!1,written:{}}),$[N]),Ce=(N,Z,he,oe)=>{Z.written[he]!==oe&&(Z.written[he]=oe,N.style.setProperty(he,oe))},Fe=()=>{be=!1,k=ie.getBoundingClientRect(),_e=L.current.map(Z=>Z?Z.getBoundingClientRect():null);let N=Math.min(window.devicePixelRatio||1,2);P.current.forEach((Z,he)=>{let oe=_e[he];if(!Z||!oe)return;let J=Math.max(1,Math.round(oe.width*N)),Ee=Math.max(1,Math.round(oe.height*N));(Z.width!==J||Z.height!==Ee)&&(Z.width=J,Z.height=Ee)})},Ne=(N,Z)=>{let he=W.current.particleCount,oe=Ge(N);return oe.particles&&oe.particles.length===he||(oe.particles=Array.from({length:he},()=>({x:Math.random()*Z.width,y:Math.random()*Z.height,vx:(Math.random()-.5)*6,vy:-4-Math.random()*10,size:.6+Math.random()*1.1,phase:Math.random()*Math.PI*2,rate:1.2+Math.random()*2.4}))),oe.particles},ke=(N,Z,he,oe,J,Ee,Be)=>{let qe=P.current[N];if(!qe)return;let Xe=qe.getContext("2d");if(!Xe)return;let Je=qe.width/Math.max(1,Z.width);if(Xe.setTransform(1,0,0,1,0,0),Xe.clearRect(0,0,qe.width,qe.height),he.stars<.004)return;let Pt=W.current,dt=Ne(N,Z),gt=Pt.spotlightRadius*.75,[_t,Ve,Fa]=Pt.glow;Xe.setTransform(Je,0,0,Je,0,0);for(let $e of dt){$e.x+=$e.vx*Ee,$e.y+=$e.vy*Ee,$e.y<-4&&($e.y=Z.height+4,$e.x=Math.random()*Z.width),$e.x<-4&&($e.x=Z.width+4),$e.x>Z.width+4&&($e.x=-4);let ya=Math.hypot($e.x-oe,$e.y-J)/gt;if(ya>=1)continue;let fn=1-ya*ya*(3-2*ya),Wa=.55+.45*Math.sin(Be*.001*$e.rate+$e.phase),hn=he.stars*fn*Wa;hn<.01||(Xe.fillStyle=`rgba(${_t}, ${Ve}, ${Fa}, ${hn.toFixed(3)})`,Xe.beginPath(),Xe.arc($e.x,$e.y,$e.size,0,Math.PI*2),Xe.fill())}},D=(N,Z)=>{if(!(!xe||!N.getAnimations))for(let he of N.getAnimations({subtree:!0})){if(!Z.has(eC(he))||!$w(he))continue;let oe=he.effect instanceof KeyframeEffect?he.effect.target:null;oe instanceof Element&&oe.classList.contains("magic-bento__cursor")||(he.currentTime=0,he.play())}},b=(N,Z,he)=>{!xe||!k||(M.x=N,M.y=Z,M.t=0,M.duration=he,M.reach=Math.max(Math.hypot(N-k.left,Z-k.top),Math.hypot(N-k.right,Z-k.top),Math.hypot(N-k.left,Z-k.bottom),Math.hypot(N-k.right,Z-k.bottom))+140)},B=N=>{Ae=0;let Z=Math.min(.05,(N-Ke)/1e3||0);Ke=N,be&&Fe();let he=W.current,oe=A.current,J=!1,Ee=he.spotlightRadius*.5,Be=ve.inside&&k&&ve.x>k.left-Ee&&ve.x<k.right+Ee&&ve.y>k.top-Ee&&ve.y<k.bottom+Ee?1:0;!me.ready&&Be&&(me.x=ve.x,me.y=ve.y,me.ready=!0);let qe=1-Math.exp(-Z/.05);me.x+=(ve.x-me.x)*qe,me.y+=(ve.y-me.y)*qe;let Xe=1-Math.exp(-Z/(Be>me.near?.12:.4));me.near+=(Be-me.near)*Xe,Math.abs(Be-me.near)<.002?me.near=Be:J=!0,Math.abs(ve.x-me.x)+Math.abs(ve.y-me.y)>.3&&(J=!0);let Je=0,Pt=0;if(M.t>=0){M.t+=Z;let dt=Math.min(1,M.t/M.duration);Je=M.reach*(1-Math.pow(1-dt,2.2)),Pt=Math.pow(1-dt,1.3),dt>=1?(M.t=-1,Pt=0):J=!0}oe.forEach((dt,gt)=>{let _t=_e[gt];if(!dt||!_t)return;let Ve=Ge(gt),Fa=me.x-_t.left,$e=me.y-_t.top,ya=ve.x-_t.left,fn=ve.y-_t.top,Wa=ve.inside&&we&&ya>=0&&fn>=0&&ya<=_t.width&&fn<=_t.height;Wa!==Ve.active&&(Ve.active=Wa,Wa?(dt.dataset.active="",N-(Te[gt]||-1e9)>3200&&dt.querySelector(".magic-bento__steps")&&(Te[gt]=N,D(dt,vR))):delete dt.dataset.active);let hn=Wa&&he.enableSpotlight?1:0;Ve.hot+=(hn-Ve.hot)*(1-Math.exp(-Z/(hn>Ve.hot?.14:.32))),Math.abs(hn-Ve.hot)<.002?Ve.hot=hn:J=!0;let Bi=sr(ya/Math.max(1,_t.width),0,1)-.5,Cr=sr(fn/Math.max(1,_t.height),0,1)-.5,Tr=Wa&&he.enableTilt&&xe,Lr=Wa&&he.enableMagnetism&&xe,ys=[Tr?-Cr*2*Ww:0,Tr?Bi*2*Ww:0,Lr?Bi*2*Yw:0,Lr?Cr*2*Yw:0],wo=[["rx","vrx"],["ry","vry"],["tx","vtx"],["ty","vty"]],T=Math.max(1,Math.ceil(Z/(1/240))),j=Z/T;wo.forEach(([V,z],pe)=>{for(let Se=0;Se<T;Se++)Ve[z]+=(170*(ys[pe]-Ve[V])-20*Ve[z])*j,Ve[V]+=Ve[z]*j;Math.abs(ys[pe]-Ve[V])<.002&&Math.abs(Ve[z])<.01?(Ve[V]=ys[pe],Ve[z]=0):J=!0});let H=ve.down===gt&&he.clickEffect&&xe?.985:1;for(let V=0;V<T;V++)Ve.vpress+=(420*(H-Ve.press)-28*Ve.vpress)*j,Ve.press+=Ve.vpress*j;if(Math.abs(H-Ve.press)<2e-4&&Math.abs(Ve.vpress)<.001?(Ve.press=H,Ve.vpress=0):J=!0,Ce(dt,Ve,"--mb-x",`${Fa.toFixed(1)}px`),Ce(dt,Ve,"--mb-y",`${$e.toFixed(1)}px`),Ce(dt,Ve,"--mb-near",(he.enableBorderGlow?me.near:0).toFixed(3)),Ce(dt,Ve,"--mb-hot",Ve.hot.toFixed(3)),Ce(dt,Ve,"--mb-rx",`${Ve.rx.toFixed(3)}deg`),Ce(dt,Ve,"--mb-ry",`${Ve.ry.toFixed(3)}deg`),Ce(dt,Ve,"--mb-tx",`${Ve.tx.toFixed(2)}px`),Ce(dt,Ve,"--mb-ty",`${Ve.ty.toFixed(2)}px`),Ce(dt,Ve,"--mb-press",Ve.press.toFixed(4)),Ce(dt,Ve,"--mb-wx",`${(M.x-_t.left).toFixed(1)}px`),Ce(dt,Ve,"--mb-wy",`${(M.y-_t.top).toFixed(1)}px`),Ce(dt,Ve,"--mb-wr",`${Je.toFixed(1)}px`),Ce(dt,Ve,"--mb-wa",Pt.toFixed(3)),he.enableStars&&P.current[gt]){let V=Wa&&xe?1:0;Ve.stars+=(V-Ve.stars)*(1-Math.exp(-Z/(V?.3:.5))),Ve.stars<.004&&!V&&(Ve.stars=0),Ve.stars>0||V?(ke(gt,_t,Ve,Fa,$e,Z,N),Ve.drawn=!0,J=!0):Ve.drawn&&(ke(gt,_t,Ve,Fa,$e,Z,N),Ve.drawn=!1)}}),J&&R&&(Ae=requestAnimationFrame(B))},G=()=>{Ae||!R||(Ke=performance.now(),Ae=requestAnimationFrame(B))},ce=N=>{if(!(N instanceof Element))return-1;let Z=N.closest(".magic-bento__card");return Z instanceof HTMLElement?A.current.indexOf(Z):-1},se=N=>{ve.x=N.clientX,ve.y=N.clientY,ve.inside=!0,G()},ue=N=>{N.relatedTarget||(ve.inside=!1,ve.down=-1,G())},X=N=>{ve.x=N.clientX,ve.y=N.clientY,ve.inside=!0,ve.down=ce(N.target),G()},re=()=>{ve.down<0||(ve.down=-1,G())},ae=(N,Z,he)=>{let oe=W.current,J=A.current[N];J&&(oe.clickEffect&&(be&&Fe(),b(Z,he,1.1),D(J,jw),Te[N]=performance.now()),G())},I=N=>{let Z=ce(N.target),he=A.current[Z];if(he)if(N.detail===0){let oe=he.getBoundingClientRect();ae(Z,oe.left+oe.width/2,oe.top+oe.height/2)}else ae(Z,N.clientX,N.clientY)},fe=N=>{if(N.key!=="Enter"&&N.key!==" ")return;let Z=A.current[ce(N.target)];!Z||N.target!==Z||Z.tagName==="A"||(N.preventDefault(),Z.click())},q=()=>{be=!0,G()},Q=new ResizeObserver(()=>{let N=W.current,Z=ie.clientWidth,he=J=>(Z-N.gap*(J-1))/J,oe=he(N.columns)>=iR?N.columns:N.columns>=2&&he(2)>=sR?2:1;E(oe),be=!0,G()});Q.observe(ie);let K=()=>{we=!0;let N=0;L.current.forEach(Z=>{Z&&(Z.style.setProperty("--mb-delay",`${N++*Xw}ms`),Z.dataset.state="in")}),be&&Fe(),De=window.setTimeout(()=>{k&&b(k.left,k.top,1.7),G()},260),Ie=window.setTimeout(()=>{L.current.forEach(Z=>Z?.style.setProperty("--mb-delay","0ms"))},N*Xw+2600),G()},ye=null;if(Re&&typeof IntersectionObserver<"u")ye=new IntersectionObserver((N,Z)=>{N.some(he=>he.isIntersecting)&&(Z.disconnect(),K())},{threshold:.15}),ye.observe(ie);else if(L.current.forEach(N=>{N&&(N.style.setProperty("--mb-delay","0ms"),N.dataset.state="in")}),xe)for(let N of ie.getAnimations?ie.getAnimations({subtree:!0}):[])jw.has(eC(N))&&$w(N)&&N.finish();let F=new IntersectionObserver(N=>{R=N.some(Z=>Z.isIntersecting),R&&(be=!0,G())});return F.observe(ie),window.addEventListener("pointermove",se,{passive:!0}),window.addEventListener("pointerdown",X,{passive:!0}),window.addEventListener("pointerup",re,{passive:!0}),window.addEventListener("pointercancel",re,{passive:!0}),window.addEventListener("scroll",q,{passive:!0,capture:!0}),window.addEventListener("resize",q,{passive:!0}),document.addEventListener("pointerout",ue),ie.addEventListener("click",I),ie.addEventListener("keydown",fe),w.current={sync:()=>{L.current.forEach(N=>{!N||!we&&Re||N.dataset.state!=="in"&&(N.style.setProperty("--mb-delay","0ms"),N.dataset.state="in")}),be=!0,G()}},()=>{cancelAnimationFrame(Ae),window.clearTimeout(Ie),window.clearTimeout(De),ye?.disconnect(),F.disconnect(),Q.disconnect(),window.removeEventListener("pointermove",se),window.removeEventListener("pointerdown",X),window.removeEventListener("pointerup",re),window.removeEventListener("pointercancel",re),window.removeEventListener("scroll",q,{capture:!0}),window.removeEventListener("resize",q),document.removeEventListener("pointerout",ue),ie.removeEventListener("click",I),ie.removeEventListener("keydown",fe),w.current=null}},[]),nv(()=>{w.current?.sync()},[t,S,a,n,i,h,u,l]);let ne=qw[U],ge=Zw(r)??ne,Y=Math.max(0,i),de=Math.max(1,S);return L.current.length=t.length,A.current.length=t.length,P.current.length=t.length,(0,Ue.jsx)("div",{ref:C,className:`magic-bento ${v}`.trim(),"data-autohide":o?"":void 0,"data-motion":c?void 0:"","data-intro":m&&!c?"":void 0,style:{...Ca({...nR[U],"--mb-glow-rgb":te.join(", "),"--mb-accent-rgb":ge.join(", "),"--mb-accent-ink":oR(ge),"--mb-radius":`${Y}px`,"--mb-inner-radius":`${Math.round(sr(Y*.5,6,12))}px`,"--mb-pad":`${Math.round(sr(Y*.85,14,20))}px`,"--mb-spot-size":`${Math.max(40,d)}px`,"--mb-border-size":`${Math.round(Math.max(40,d)*.75)}px`}),gridTemplateColumns:`repeat(${de}, minmax(0, 1fr))`,gridAutoRows:de===1?`minmax(${a}px, auto)`:`${a}px`,gap:`${Math.max(0,n)}px`,...y},children:t.map((ie,Le)=>{let xe=ie??{},Re=typeof xe.visual=="string"?xR[xe.visual]:null,ve=Re?(0,Ue.jsx)(Re,{}):typeof xe.visual=="string"?null:xe.visual,me=!!(xe.href||xe.onClick||g),$=k=>{xe.onClick?.(k),g?.(xe,Le)},M={ref:k=>{A.current[Le]=k},className:"magic-bento__card","data-clickable":me?"":void 0,"data-image":xe.image?"":void 0,onClick:me?$:void 0},_e=(0,Ue.jsxs)(Ue.Fragment,{children:[xe.image&&(0,Ue.jsx)("img",{className:"magic-bento__image",src:xe.image,alt:"",draggable:!1}),xe.image&&(0,Ue.jsx)("span",{className:"magic-bento__scrim"}),u&&(0,Ue.jsx)("span",{className:"magic-bento__light"}),h&&(0,Ue.jsx)("canvas",{ref:k=>{P.current[Le]=k},className:"magic-bento__stars","aria-hidden":"true"}),(0,Ue.jsx)("div",{className:"magic-bento__content",children:xe.content??(0,Ue.jsxs)(Ue.Fragment,{children:[(xe.icon||xe.label)&&(0,Ue.jsxs)("div",{className:"magic-bento__header",children:[xe.icon&&(0,Ue.jsx)("span",{className:"magic-bento__icon",children:xe.icon}),xe.label&&(0,Ue.jsx)("span",{className:"magic-bento__label",children:xe.label})]}),ve&&(0,Ue.jsx)("div",{className:"magic-bento__visual","aria-hidden":"true",children:ve}),(xe.title||xe.description)&&(0,Ue.jsxs)("div",{className:"magic-bento__text",children:[xe.title&&(0,Ue.jsx)("h3",{className:"magic-bento__title",children:xe.title}),xe.description&&(0,Ue.jsx)("p",{className:"magic-bento__description",children:xe.description})]})]})}),(0,Ue.jsx)("span",{className:"magic-bento__rim"}),(0,Ue.jsx)("span",{className:"magic-bento__border"})]});return(0,Ue.jsx)("div",{ref:k=>{L.current[Le]=k},className:"magic-bento__cell",style:{gridColumn:`span ${Math.min(de,Math.max(1,Math.round(xe.colSpan??1)))}`,gridRow:`span ${Math.max(1,Math.round(xe.rowSpan??1))}`},children:xe.href?(0,Ue.jsx)("a",{...M,href:xe.href,target:xe.target,rel:xe.rel,children:_e}):(0,Ue.jsx)("div",{...M,role:me?"button":void 0,tabIndex:me?0:void 0,"aria-label":me?xe.title:void 0,children:_e})},xe.id??Le)})})},tC=yR;var $t=tt(ua(),1);var sa=tt(zt(),1),aC=typeof window>"u"?$t.useEffect:$t.useLayoutEffect,nC={dark:{"--swap-tile":"linear-gradient(180deg, #3a3644 0%, #27242f 100%)","--swap-tile-edge":"rgba(255, 255, 255, 0.07)","--swap-tile-highlight":"rgba(255, 255, 255, 0.12)","--swap-shadow":"0 30px 60px -24px rgba(0, 0, 0, 0.8), 0 10px 24px -12px rgba(0, 0, 0, 0.55)","--swap-media-edge":"rgba(255, 255, 255, 0.06)","--swap-ink":"#f4f4f5","--swap-badge":"rgba(255, 255, 255, 0.08)","--swap-shade":"#100e15"},light:{"--swap-tile":"linear-gradient(180deg, #ffffff 0%, #f6f6f8 100%)","--swap-tile-edge":"rgba(24, 24, 27, 0.08)","--swap-tile-highlight":"rgba(255, 255, 255, 1)","--swap-shadow":"0 30px 60px -28px rgba(24, 24, 27, 0.35), 0 10px 24px -14px rgba(24, 24, 27, 0.2)","--swap-media-edge":"rgba(24, 24, 27, 0.06)","--swap-ink":"#27272a","--swap-badge":"rgba(24, 24, 27, 0.05)","--swap-shade":"#ffffff"}},_R=[{title:"Golden hour",image:"https://images.unsplash.com/photo-1514519334989-3d5c8b1a9f91?w=900&q=80&auto=format&fit=crop",icon:(0,sa.jsx)(Tn,{icon:Hw,size:14,strokeWidth:1.8})},{title:"Black beach",image:"https://images.unsplash.com/photo-1511300636408-a63a89df3482?w=900&q=80&auto=format&fit=crop",icon:(0,sa.jsx)(Tn,{icon:Fw,size:14,strokeWidth:1.8})},{title:"Steel arches",image:"https://images.unsplash.com/photo-1520930528075-4ea5ead759f5?w=900&q=80&auto=format&fit=crop",icon:(0,sa.jsx)(Tn,{icon:zw,size:14,strokeWidth:1.8})},{title:"Pink drift",image:"https://images.unsplash.com/photo-1778849097774-0ab2a873a858?w=900&q=80&auto=format&fit=crop",icon:(0,sa.jsx)(Tn,{icon:kw,size:14,strokeWidth:1.8})}],iC=900,Pc=Math.PI*2,sC=1/240,Oh=32,rC=["x","y","z","r","p"],iv={x:0,y:1},Qn=(t,e,a)=>Math.min(a,Math.max(e,t)),bR=({width:t,height:e,cardDistance:a,verticalDistance:n,depth:i,skewAmount:s,visible:r,hoverSpread:o})=>{let l=Math.tan(s*Math.PI/180),u=1+Math.max(0,o),d=1/0,h=-1/0,f=1/0,p=-1/0;for(let x=0;x<r;x++){let _=iC/(iC+x*i);for(let m of[-t/2,t/2])for(let c of[-e/2,e/2]){let g=(x*a*u+m)*_,v=(-x*n*u+c+m*l)*_;d=Math.min(d,g),h=Math.max(h,g),f=Math.min(f,v),p=Math.max(p,v)}}return{width:Math.ceil(h-d+Oh*2),height:Math.ceil(p-f+Oh*2),originX:Oh-d,originY:Oh-f}},Bh=(0,$t.forwardRef)(({customClass:t,className:e,children:a,...n},i)=>(0,sa.jsxs)("div",{ref:i,...n,className:["card-swap-card",t,e].filter(Boolean).join(" "),children:[a,(0,sa.jsx)("span",{className:"card-swap-card-rim","aria-hidden":"true"})]}));Bh.displayName="Card";var SR=({item:t})=>(0,sa.jsx)(Bh,{children:(0,sa.jsxs)("div",{className:"card-swap-item",children:[(t.icon||t.title)&&(0,sa.jsxs)("div",{className:"card-swap-head",children:[t.icon&&(0,sa.jsx)("span",{className:"card-swap-icon",children:t.icon}),t.title&&(0,sa.jsx)("span",{className:"card-swap-title",children:t.title})]}),t.image&&(0,sa.jsx)("div",{className:"card-swap-media",children:(0,sa.jsx)("img",{src:t.image,alt:t.alt??t.title??"",draggable:!1})})]})}),oC=(0,$t.forwardRef)(({items:t,width:e=460,height:a=340,cardDistance:n=60,verticalDistance:i=70,depth:s=90,skewAmount:r=6,visibleCards:o=4,delay:l=4e3,autoplay:u=!0,pauseOnHover:d=!0,draggable:h=!0,speed:f=1,bounce:p=.35,parallax:x=.5,hoverSpread:_=.12,dim:m=.5,cardRadius:c=18,intro:g=!0,theme:v="dark",onCardClick:y,onChange:C,className:L="",children:A},P)=>{let w=(0,$t.useRef)(null),S=(0,$t.useRef)(null),E=(0,$t.useRef)([]),U=(0,$t.useRef)([]),te=(0,$t.useRef)(null),le=(0,$t.useRef)(null),W=(0,$t.useMemo)(()=>{let Re=$t.Children.toArray(A).filter($t.isValidElement);return Re.length?Re:(t?.length?t:_R).map((ve,me)=>(0,sa.jsx)(SR,{item:ve},`${ve.title??"card"}-${me}`))},[A,t]),ne=W.length,ge=Math.max(40,Number(e)||460),Y=Math.max(40,Number(a)||340),de=Qn(Math.round(o),1,Math.max(1,ne)),ie=(0,$t.useMemo)(()=>bR({width:ge,height:Y,cardDistance:n,verticalDistance:i,depth:Math.max(0,s),skewAmount:r,visible:de,hoverSpread:_}),[ge,Y,n,i,s,r,de,_]);le.current={width:ge,height:Y,dx:n,dy:i,dz:Math.max(0,s),skew:r,visible:de,delay:l,autoplay:u,pauseOnHover:d,draggable:h,speed:Qn(f,.1,4),bounce:Qn(p,0,1),parallax:Qn(x,0,1),hoverSpread:Math.max(0,_),dim:Qn(m,0,1),bounds:ie,onCardClick:y,onChange:C},(0,$t.useImperativeHandle)(P,()=>({next:()=>te.current?.next(),prev:()=>te.current?.prev()}),[]),aC(()=>{let Re=w.current,ve=S.current;if(!Re||!ve||!ne)return;let me=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,$=performance.now(),M=le.current,_e=Array.from({length:ne},(q,Q)=>({el:E.current[Q],shade:U.current[Q],index:Q,pos:Q,from:Q,hold:0,nudge:0,phase:"rest",dir:{x:0,y:1},tilt:0,top:0,under:!1,x:0,y:0,z:0,r:0,p:0,v:{x:0,y:0,z:0,r:0,p:0}})),k={order:_e.map(q=>q.index),raf:0,last:0,timer:0,queue:[],layers:0,scale:1,hovered:!1,overCard:!1,inView:!0,drag:null,spread:0,spreadV:0,px:0,py:0,pvx:0,pvy:0,tx:0,ty:0,dragged:!1,autoplay:M.autoplay,delay:M.delay},be=(q,Q)=>{let K=Math.min(q,Q.visible),ye=1+k.spread;return{x:K*Q.dx*ye,y:-K*Q.dy*ye,z:-K*Q.dz,r:0,p:K}},Ae=(q,Q)=>Math.abs(Q.x)*q.width+Math.abs(Q.y)*q.height+12,Ke=(q,Q,K)=>{if(q.phase==="exit"){let F=be(0,Q),N=Ae(Q,q.dir)*1.3;return{x:F.x+q.dir.x*N,y:F.y+q.dir.y*N,z:F.z,r:q.tilt,p:0}}if(q.phase==="enter"){let F=be(0,Q);return{x:F.x,y:F.y+Ae(Q,iv)*1.3,z:F.z,r:0,p:q.p}}let ye=(K<q.hold?q.from:q.pos)+q.nudge;return be(Math.max(0,ye),Q)},R=q=>q.top?1e3+q.top:q.under?1:10+(ne-q.pos)*2,we=(q,Q)=>{let{el:K,shade:ye}=q;if(!K)return;K.style.transform=`translate3d(${q.x.toFixed(2)}px, ${q.y.toFixed(2)}px, ${q.z.toFixed(2)}px) rotate(${q.r.toFixed(3)}deg) skewY(${Q.skew}deg)`,K.style.zIndex=String(R(q));let F=Qn(Q.visible-q.p,0,1);if(K.style.opacity=F<1?F.toFixed(3):"",K.style.visibility=F<=.001?"hidden":"",ye){let N=Qn(q.p/Math.max(1,Q.visible-1),0,1);ye.style.opacity=(Q.dim*.62*N).toFixed(3)}K.style.cursor=q.phase==="drag"?"grabbing":q.pos>0?"pointer":Q.draggable?"grab":"",q.pos===0?K.setAttribute("data-front",""):K.removeAttribute("data-front")},Ie=q=>{let Q=q.bounds.originX+k.px,K=q.bounds.originY+k.py;ve.style.perspectiveOrigin=`${Q.toFixed(2)}px ${K.toFixed(2)}px`},De=(q,Q,K,ye,F)=>{let N=K*K,Z=2*ye*K,he=Math.max(1,Math.ceil(F/sC)),oe=F/he;for(let J=0;J<he;J++)for(let Ee of rC){let Be=q.v[Ee]+(N*(Q[Ee]-q[Ee])-Z*q.v[Ee])*oe;q.v[Ee]=Be,q[Ee]+=Be*oe}},Te=(q,Q,K,ye,F,N)=>{let Z=ye*ye,he=2*F*ye,oe=Math.max(1,Math.ceil(N/sC)),J=N/oe,Ee=q,Be=Q;for(let qe=0;qe<oe;qe++)Be+=(Z*(K-Ee)-he*Be)*J,Ee+=Be*J;return[Ee,Be]},Ge=q=>{k.raf=0;let Q=le.current,K=k.last?Math.min(.05,(q-k.last)/1e3):1/60;k.last=q;let ye=Q.speed,F=Pc*1.7*ye,N=me?1:1-.72*Q.bounce,Z=Pc*1.9*ye,he=!1,oe=k.hovered&&!me?Q.hoverSpread:0;[k.spread,k.spreadV]=Te(k.spread,k.spreadV,oe,Pc*1.4,.9,K),[k.px,k.pvx]=Te(k.px,k.pvx,me?0:k.tx,Pc*1.1,1,K),[k.py,k.pvy]=Te(k.py,k.pvy,me?0:k.ty,Pc*1.1,1,K),(Math.abs(k.spread-oe)>5e-4||Math.abs(k.spreadV)>5e-4||Math.abs(k.px-k.tx)>.05||Math.abs(k.py-k.ty)>.05||Math.abs(k.pvx)+Math.abs(k.pvy)>.05)&&(he=!0),Ie(Q);for(let J of _e){if(J.phase==="drag"){he=!0,we(J,Q);continue}let Ee=Ke(J,Q,q),Be=J.phase==="exit"||J.phase==="enter";if(De(J,Ee,Be?Z:F,Be?1:N,K),J.phase==="exit"){let qe=be(0,Q);(J.x-qe.x)*J.dir.x+(J.y-qe.y)*J.dir.y>=Ae(Q,J.dir)&&(J.phase="rest",J.top=0,J.hold=0)}else if(J.phase==="enter"){let qe=be(0,Q);J.y-qe.y>=Ae(Q,iv)&&(J.phase="rest",J.under=!1,J.hold=0)}(J.hold>q||J.phase!=="rest")&&(he=!0);for(let qe of rC){let Xe=qe==="p"?.001:.02;(Math.abs(Ee[qe]-J[qe])>Xe||Math.abs(J.v[qe])>Xe)&&(he=!0)}we(J,Q)}if(he)k.raf=requestAnimationFrame(Ge);else{k.last=0;for(let J of _e)J.top&&J.phase==="rest"&&(J.top=0)}},Ce=()=>{k.raf||(k.raf=requestAnimationFrame(Ge))},Fe=()=>{let q=le.current;return!q.autoplay||ne<2||q.pauseOnHover&&k.overCard||k.drag||!k.inView||document.visibilityState==="hidden"},Ne=()=>{clearTimeout(k.timer),k.timer=0,!Fe()&&(k.timer=window.setTimeout(()=>{k.timer=0,D(1)},Math.max(400,le.current.delay)))},ke=(q,Q)=>{k.order.forEach((K,ye)=>{let F=_e[K];F.pos!==ye&&(F.from=F.pos,F.pos=ye,F.hold=q+Math.max(0,ye)*Q)})},D=(q,Q={})=>{if(ne<2)return;let K=le.current,ye=performance.now(),F=.05/K.speed;if(q>0){let N=_e[k.order[0]];k.order=[...k.order.slice(1),N.index],ke(ye,F*1e3),N.phase="exit",N.dir=Q.dir??iv,N.tilt=Q.tilt??0,N.top=++k.layers,N.under=!1,N.nudge=0,N.hold=0,Q.velocity&&(N.v.x=Q.velocity.x,N.v.y=Q.velocity.y)}else{let N=_e[k.order[ne-1]];k.order=[N.index,...k.order.slice(0,ne-1)],ke(ye,F*1e3),N.phase="enter",N.top=0,N.under=!0,N.nudge=0,N.hold=0}_e.forEach(N=>{N.phase==="rest"&&(N.nudge=0)}),K.onChange?.(k.order[0]),Ce(),Ne()},b=q=>{k.queue.forEach(clearTimeout),k.queue=[];let Q=110/le.current.speed;for(let K=0;K<q;K++)k.queue.push(window.setTimeout(()=>D(1),K*Q))},B=()=>{let q=le.current,Q=Re.clientWidth,K=Re.clientHeight,ye=Math.min(1,Q/q.bounds.width,K>0?K/q.bounds.height:1);k.scale=ye>0?ye:1,ve.style.transform=`translate(-50%, -50%) scale(${k.scale.toFixed(4)})`},G=q=>{let Q=Re.getBoundingClientRect();return{x:q.clientX-Q.left,y:q.clientY-Q.top,w:Q.width,h:Q.height}},ce=q=>{let Q=le.current;if(q.pointerType!=="touch"){let Ee=G(q),Be=Qn(Ee.x/Math.max(1,Ee.w)*2-1,-1,1),qe=Qn(Ee.y/Math.max(1,Ee.h)*2-1,-1,1);k.tx=Be*Q.parallax*.35*Q.bounds.width,k.ty=qe*Q.parallax*.35*Q.bounds.height,k.hovered=!0;let Xe=!!q.target.closest?.("[data-swap-index]");Xe!==k.overCard&&(k.overCard=Xe,Ne()),Ce()}let K=k.drag;if(!K||K.id!==q.pointerId)return;let ye=(q.clientX-K.startX)/k.scale,F=(q.clientY-K.startY)/k.scale;if(!K.active){if(Math.hypot(ye,F)<5)return;K.active=!0,k.dragged=!0;let Ee=_e[K.index];Ee.phase="drag",Ee.v={x:0,y:0,z:0,r:0,p:0},Re.setPointerCapture?.(q.pointerId),Re.style.cursor="grabbing"}let N=_e[K.index],Z=be(0,Q);N.x=Z.x+ye,N.y=Z.y+F,N.z=Z.z,N.r=Qn(ye*.035,-9,9),N.p=0;let he=performance.now();for(K.samples.push({x:N.x,y:N.y,t:he});K.samples.length>2&&he-K.samples[0].t>90;)K.samples.shift();let oe=Qn(Math.hypot(ye,F)/(Math.min(Q.width,Q.height)*.3),0,1),J=_e[k.order[1]];J&&J.phase==="rest"&&(J.nudge=-.22*oe),Ce()},se=q=>{q.pointerType!=="touch"&&(k.drag?.active||(k.hovered=!1,k.overCard=!1,k.tx=0,k.ty=0,Ne(),Ce()))},ue=q=>{let Q=le.current;if(k.dragged=!1,!Q.draggable||q.button>0||ne<2)return;let K=q.target.closest?.("[data-swap-index]");if(!K||!Re.contains(K))return;let ye=Number(K.getAttribute("data-swap-index"));ye!==k.order[0]||_e[ye].phase!=="rest"||(k.drag={id:q.pointerId,index:ye,startX:q.clientX,startY:q.clientY,active:!1,samples:[]},Ne())},X=q=>{let Q=k.drag;if(!Q||Q.id!==q.pointerId)return;if(k.drag=null,Re.style.cursor="",!Q.active){Ne();return}Re.releasePointerCapture?.(q.pointerId);let K=le.current,ye=_e[Q.index],F=be(0,K),N=Q.samples[0],Z=Q.samples[Q.samples.length-1],he=N&&Z?Math.max(.016,(Z.t-N.t)/1e3):1,oe=N&&Z&&Z!==N?{x:(Z.x-N.x)/he,y:(Z.y-N.y)/he}:{x:0,y:0},J={x:ye.x-F.x,y:ye.y-F.y},Ee=Math.hypot(J.x,J.y),Be=Math.hypot(oe.x,oe.y),qe=_e[k.order[1]];if(qe&&(qe.nudge=0),q.type!=="pointercancel"&&(Ee>Math.min(K.width,K.height)*.3||Be>700)){let Xe={x:J.x+oe.x*.12,y:J.y+oe.y*.12},Je=Math.hypot(Xe.x,Xe.y)||1;ye.phase="rest",D(1,{dir:{x:Xe.x/Je,y:Xe.y/Je},tilt:ye.r,velocity:oe})}else ye.phase="rest",ye.v.x=oe.x,ye.v.y=oe.y,Ce(),Ne()},re=q=>{if(k.dragged){k.dragged=!1;return}let Q=q.target.closest?.("[data-swap-index]");if(!Q||!Re.contains(Q))return;let K=Number(Q.getAttribute("data-swap-index"));le.current.onCardClick?.(K);let ye=k.order.indexOf(K);ye>0&&b(ye)},ae=()=>Ne();te.current={next:()=>D(1),prev:()=>D(-1),refresh:()=>{let q=le.current;_e.forEach(Q=>{let K=E.current[Q.index],ye=U.current[Q.index];K===Q.el&&ye===Q.shade||(Q.el=K,Q.shade=ye,we(Q,q))}),(q.autoplay!==k.autoplay||q.delay!==k.delay)&&(k.autoplay=q.autoplay,k.delay=q.delay,Ne()),B(),Ce()}},g&&!me?(_e.forEach(q=>{q.from=0,q.hold=$+q.pos*70/M.speed}),ve.animate?.([{opacity:0},{opacity:1}],{duration:420,easing:"ease-out"})):_e.forEach(q=>{Object.assign(q,be(q.pos,M))}),B(),Ie(M),_e.forEach(q=>we(q,M)),Ce();let I=new ResizeObserver(B);I.observe(Re);let fe=new IntersectionObserver(q=>{k.inView=q[q.length-1]?.isIntersecting??!0,Ne()});return fe.observe(Re),Re.addEventListener("pointermove",ce),Re.addEventListener("pointerleave",se),Re.addEventListener("pointerdown",ue),Re.addEventListener("pointerup",X),Re.addEventListener("pointercancel",X),Re.addEventListener("click",re),document.addEventListener("visibilitychange",ae),Ne(),()=>{cancelAnimationFrame(k.raf),clearTimeout(k.timer),k.queue.forEach(clearTimeout),I.disconnect(),fe.disconnect(),Re.removeEventListener("pointermove",ce),Re.removeEventListener("pointerleave",se),Re.removeEventListener("pointerdown",ue),Re.removeEventListener("pointerup",X),Re.removeEventListener("pointercancel",X),Re.removeEventListener("click",re),document.removeEventListener("visibilitychange",ae),te.current=null}},[ne]),aC(()=>{te.current?.refresh()});let Le=Re=>{Re.key==="ArrowRight"||Re.key==="ArrowDown"?(Re.preventDefault(),te.current?.next()):(Re.key==="ArrowLeft"||Re.key==="ArrowUp")&&(Re.preventDefault(),te.current?.prev())},xe={...nC[v]??nC.dark,"--swap-w":`${ge}px`,"--swap-h":`${Y}px`,"--swap-ox":`${ie.originX}px`,"--swap-oy":`${ie.originY}px`,"--swap-stage-w":`${ie.width}px`,"--swap-stage-h":`${ie.height}px`,"--swap-ratio":`${ie.width} / ${ie.height}`,"--swap-radius":`${Math.max(0,c)}px`};return(0,sa.jsxs)("div",{ref:w,className:`card-swap${L?` ${L}`:""}`,style:xe,tabIndex:0,role:"region","aria-roledescription":"carousel","aria-label":"Card stack",onKeyDown:Le,children:[(0,sa.jsx)("div",{className:"card-swap-sizer","aria-hidden":"true",children:(0,sa.jsx)("span",{})}),(0,sa.jsx)("div",{ref:S,className:"card-swap-stage",children:W.map((Re,ve)=>(0,sa.jsxs)("div",{ref:me=>{E.current[ve]=me},className:"card-swap-slot","data-swap-index":ve,children:[Re,(0,sa.jsx)("span",{ref:me=>{U.current[ve]=me},className:"card-swap-shade","aria-hidden":"true"})]},ve))})]})});oC.displayName="CardSwap";var lC=oC;var Yt=tt(ua(),1);var Lt=tt(zt(),1),MR="flowing-menu",wR="flowing-menu__list",CR="flowing-menu__item",TR="flowing-menu__divider",uC="flowing-menu__link",LR="flowing-menu__index",AR="flowing-menu__label",ER="flowing-menu__label-text",IR="flowing-menu__dot",RR="flowing-menu__end",DR="flowing-menu__meta",PR="flowing-menu__arrow",UR="flowing-menu__band",cC="flowing-menu__track",dC="flowing-menu__part",fC="flowing-menu__part-text",hC="flowing-menu__image",NR="flowing-menu__float",OR="flowing-menu__float-layer",BR=["left","right","alternate"],FR=["pill","rounded","circle"],pC="cubic-bezier(0.2, 0.9, 0.2, 1)",sv=typeof window>"u"?Yt.useEffect:Yt.useLayoutEffect,Il=(t,e,a)=>Math.min(a,Math.max(e,t)),mC=()=>typeof window<"u"&&(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1);function zR({items:t=[],speed:e=60,direction:a="left",followCursor:n=.4,duration:i=.5,stretch:s=.6,magnet:r=.25,bandInset:o=0,bandRadius:l=0,carryContent:u=!1,textColor:d="#ffffff",bgColor:h="#120F17",marqueeBgColor:f="#ffffff",marqueeTextColor:p="#120F17",borderColor:x="rgba(255, 255, 255, 0.14)",dividers:_=!0,dimInactive:m=!1,align:c="center",showIndex:g=!1,showArrow:v=!1,imageShape:y="pill",intro:C=!0,activeIndex:L,onItemClick:A,ariaLabel:P="Menu",className:w="",style:S}){let E=(0,Yt.useRef)(null),U=(0,Yt.useRef)(null),te=(0,Yt.useRef)([]),le=(0,Yt.useRef)([]),W=(0,Yt.useRef)([]),ne=(0,Yt.useRef)({top:0,bottom:0,vTop:0,vBottom:0,toTop:0,toBottom:0,lead:1,shown:!1,index:-1,rest:0}),ge=(0,Yt.useRef)({x:0,y:null,t:0,vx:0}),Y=(0,Yt.useRef)({raf:0,last:0,timers:[],touched:!1}),[de,ie]=(0,Yt.useState)([]),Le=(0,Yt.useRef)(null),xe=(0,Yt.useRef)([]),Re=(0,Yt.useRef)([]),ve=(0,Yt.useRef)({current:0,p:1,dir:1,slots:[-1,-1],fromOpacity:0,fromOffset:0}),[me,$]=(0,Yt.useState)([-1,-1]),M={speed:Math.max(0,e),direction:BR.includes(a)?a:"left",followCursor:Il(n,0,1),duration:Math.max(.1,i),stretch:Il(s,0,1),magnet:Il(r,0,1),bandInset:Math.max(0,o),bandRadius:Math.max(0,l),carryContent:u,dimInactive:m,onItemClick:A},_e=(0,Yt.useRef)(M);_e.current=M;let k=X=>(le.current[X]||(le.current[X]={x:0,part:0,spin:0,covered:!1}),le.current[X]),be=X=>Math.min(_e.current.bandInset,Math.max(0,X/2-2)),Ae=()=>{let X=ne.current,re=_e.current.dimInactive&&X.index>=0;te.current.forEach((ae,I)=>{ae?.item&&(I===X.index?ae.item.setAttribute("data-current",""):ae.item.removeAttribute("data-current"),re&&I!==X.index?ae.item.setAttribute("data-dimmed",""):ae.item.removeAttribute("data-dimmed"))})},Ke=()=>W.current.find(Boolean)?.height??0,R=()=>{let X=ne.current,re=_e.current,ae=ve.current,I=Le.current,fe=U.current;if(!I||!fe)return;if(!X.shown||X.bottom-X.top<.25){I.style.visibility="hidden";return}let q=Ke(),Q=Math.min(re.bandInset,Math.max(0,q/2-2)),K=Math.min(re.bandRadius,(X.bottom-X.top)/2,Math.max(0,fe.clientWidth/2-Q));I.style.visibility="visible",I.style.clipPath=`inset(${X.top.toFixed(2)}px ${Q}px ${(fe.clientHeight-X.bottom).toFixed(2)}px ${Q}px round ${K.toFixed(2)}px)`;let ye=(X.top+X.bottom)/2,F=1-Math.pow(1-ae.p,3),N=q*.8*ae.dir;[0,1].forEach(Z=>{let he=xe.current[Z],oe=ae.slots[Z];if(!he)return;let J=Z===ae.current,Ee=oe>=0&&(J||ae.p<1);if(he.style.visibility=Ee?"visible":"hidden",!Ee)return;let Be=J?(1-F)*N:ae.fromOffset-F*N,qe=J?F:ae.fromOpacity*(1-F);he.style.height=`${q}px`,he.style.opacity=qe.toFixed(3),he.style.transform=`translate3d(0, ${(ye-q/2+Be).toFixed(2)}px, 0)`;let Xe=k(oe);Xe.covered=!0;let Je=Re.current[Z];Je&&(Je.style.transform=`translate3d(${Xe.x.toFixed(2)}px, 0, 0)`)})},we=()=>{let X=ne.current,re=_e.current,ae=Math.max(0,X.bottom-X.top);te.current.forEach((I,fe)=>{let q=W.current[fe];if(!I?.band||!q)return;let Q=k(fe);Q.covered=!1;let K=Math.max(X.top,q.top),ye=Math.min(X.bottom,q.top+q.height);if(re.carryContent||!X.shown||ye-K<.25)I.band.style.visibility="hidden";else{let F=Math.min(re.bandInset,Math.max(0,q.height/2-2)),N=Math.min(re.bandRadius,ae/2,Math.max(0,(I.item?.clientWidth??0)/2-F));I.band.style.visibility="visible",I.band.style.clipPath=`inset(${(X.top-q.top).toFixed(2)}px ${F}px ${(q.top+q.height-X.bottom).toFixed(2)}px ${F}px round ${N.toFixed(2)}px)`,Q.covered=(ye-K)/q.height>.04}I.track&&(I.track.style.transform=`translate3d(${Q.x.toFixed(2)}px, 0, 0)`)}),re.carryContent?R():Le.current&&(Le.current.style.visibility="hidden")},Ie=X=>{let re=Y.current;re.raf=0;let ae=_e.current,I=ne.current,fe=ge.current,q=mC(),Q=Il((X-re.last)/1e3,0,1/20);re.last=X;let K=!1;if(I.shown){let N=I.index>=0?W.current[I.index]:null;if(N){let oe=be(N.height),J=fe.y===null||q?0:Il((fe.y-(N.top+N.height/2))*ae.magnet,-N.height*.3,N.height*.3);I.toTop=N.top+oe+J,I.toBottom=N.top+N.height-oe+J}else I.index<0&&(I.toTop=I.toBottom=I.rest);let Z=(I.toTop+I.toBottom)/2-(I.top+I.bottom)/2;if(Math.abs(Z)>2&&(I.lead=Z>0?1:-1),q)I.top=I.toTop,I.bottom=I.toBottom,I.vTop=I.vBottom=0;else{let oe=Math.PI*2/ae.duration,J=oe*(1+1.1*ae.stretch),Ee=oe*(1-.4*ae.stretch),Be=1-.3*ae.stretch,qe=I.lead>0?Ee:J,Xe=I.lead>0?J:Ee,Je=Math.max(1,Math.ceil(Q/(1/240))),Pt=Q/Je;for(let dt=0;dt<Je;dt++)if(I.vTop+=(-qe*qe*(I.top-I.toTop)-2*Be*qe*I.vTop)*Pt,I.vBottom+=(-Xe*Xe*(I.bottom-I.toBottom)-2*Be*Xe*I.vBottom)*Pt,I.top+=I.vTop*Pt,I.bottom+=I.vBottom*Pt,I.bottom<I.top){let gt=(I.top+I.bottom)/2,_t=(I.vTop+I.vBottom)/2;I.top=I.bottom=gt,I.vTop=I.vBottom=_t}}Math.abs(I.top-I.toTop)<.1&&Math.abs(I.bottom-I.toBottom)<.1&&Math.abs(I.vTop)<2&&Math.abs(I.vBottom)<2?(I.top=I.toTop,I.bottom=I.toBottom,I.vTop=I.vBottom=0,I.index<0&&I.bottom-I.top<.5&&(I.shown=!1)):K=!0}let ye=ve.current;ye.p<1&&(ye.p=q?1:Math.min(1,ye.p+Q/(ae.duration*.8)),K=!0),fe.vx*=Math.exp(-Q/.3);let F=Il(fe.vx*ae.followCursor*.55,-1600,1600);le.current.forEach((N,Z)=>{if(!N)return;let he=N.covered?1:0;if(N.spin+=(he-N.spin)*(1-Math.exp(-Q/.35)),Math.abs(he-N.spin)<.002&&(N.spin=he),!N.covered&&N.spin===0||(K=!0,N.part<=0||q))return;let oe=ae.direction==="alternate"?Z%2?1:-1:ae.direction==="right"?1:-1;N.x+=(oe*ae.speed+F)*N.spin*Q,N.x=(N.x%N.part+N.part)%N.part-N.part}),we(),K&&(re.raf=requestAnimationFrame(Ie))},De=()=>{let X=Y.current;X.raf||typeof window>"u"||(X.last=performance.now(),X.raf=requestAnimationFrame(Ie))},Te=(X,re)=>{let ae=W.current[X];if(!ae)return;let I=ne.current,fe=be(ae.height),q=ae.top+fe,Q=ae.top+ae.height-fe,K=ve.current,ye=K.slots[K.current];if(_e.current.carryContent&&ye!==X){if(!I.shown||ye<0)K.slots[K.current]=X,K.p=1;else{let N=1-Math.pow(1-K.p,3);K.fromOpacity=N,K.fromOffset=(1-N)*ae.height*.8*K.dir,K.dir=X>ye?1:-1,K.current=1-K.current,K.slots[K.current]=X,K.p=0}$([...K.slots])}if(!I.shown){let N=re==="bottom"?Q:re==="center"?(q+Q)/2:q;I.top=I.bottom=N,I.vTop=I.vBottom=0,I.shown=!0}let F=(q+Q)/2-(I.top+I.bottom)/2;Math.abs(F)>.5?I.lead=F>0?1:-1:I.lead=re==="bottom"?-1:1,I.toTop=q,I.toBottom=Q,I.index=X,Ae(),De()},Ge=X=>{let re=ne.current;if(!re.shown)return;let ae=X==="top"?re.toTop:X==="bottom"?re.toBottom:(re.toTop+re.toBottom)/2;re.lead=X==="top"?-1:1,re.rest=ae,re.toTop=re.toBottom=ae,re.index=-1,ge.current.y=null,Ae(),De()},Ce=X=>{let re=U.current;if(!re)return-1;let ae=X-re.getBoundingClientRect().top;return W.current.findIndex(I=>I&&ae>=I.top&&ae<I.top+I.height)},Fe=(X,re)=>{let ae=U.current,I=W.current[re];return!ae||!I||X-ae.getBoundingClientRect().top-I.top<I.height/2?"top":"bottom"},Ne=()=>{let X=Y.current;X.touched=!0,X.timers.forEach(clearTimeout),X.timers=[]},ke=()=>{let X=U.current;if(W.current=te.current.map(I=>I?.item?{top:I.item.offsetTop,height:I.item.offsetHeight}:null),X&&W.current[0]){let I=W.current[0].height,fe=be(I);E.current?.style.setProperty("--flowing-menu-band",String(I?(I-fe*2)/I:1))}let re=te.current.map((I,fe)=>{let q=k(fe),K=I?.track?.firstElementChild?.getBoundingClientRect().width??0,ye=I?.item?.getBoundingClientRect().width??0;return K>0&&(q.part=K,q.x=(q.x%K+K)%K-K),K>0?Math.max(2,Math.ceil(ye/K)+1):3});ie(I=>I.length===re.length&&I.every((fe,q)=>fe===re[q])?I:re);let ae=ne.current;if(ae.shown&&ae.index>=0){let I=W.current[ae.index];if(I){let fe=be(I.height);ae.toTop=I.top+fe,ae.toBottom=I.top+I.height-fe}}we(),De()},D=(0,Yt.useRef)(ke);D.current=ke,sv(()=>{D.current();let X=E.current;if(!X||typeof ResizeObserver>"u")return;let re=new ResizeObserver(()=>D.current());return re.observe(X),te.current.forEach(ae=>{let I=ae?.track?.firstElementChild;I&&re.observe(I)}),()=>re.disconnect()},[t,o]),sv(()=>{te.current.length=t.length,le.current.length=t.length,we()});let b=(0,Yt.useRef)(Te);b.current=Te;let B=(0,Yt.useRef)(Ge);B.current=Ge,sv(()=>{if(!C||mC())return;let X=E.current;if(!X)return;X.querySelectorAll("[data-intro-line]").forEach((fe,q)=>{fe.animate([{transform:"translateY(110%)"},{transform:"none"}],{duration:900,delay:q*70,easing:pC,fill:"backwards"})}),X.querySelectorAll("[data-intro-fade]").forEach((fe,q)=>{fe.animate([{opacity:0},{opacity:1}],{duration:700,delay:200+q*40,easing:"ease",fill:"backwards"})}),X.querySelectorAll("[data-intro-rule]").forEach((fe,q)=>{fe.animate([{transform:"scaleX(0)"},{transform:"none"}],{duration:1100,delay:q*70,easing:pC,fill:"backwards"})});let re=Y.current,ae=te.current.filter(Boolean).length,I=650+ae*70;for(let fe=0;fe<ae;fe++)re.timers.push(setTimeout(()=>{re.touched||b.current(fe,"top")},I+fe*170));return re.timers.push(setTimeout(()=>{re.touched||B.current("bottom")},I+ae*170+120)),()=>{re.timers.forEach(clearTimeout),re.timers=[]}},[]),(0,Yt.useEffect)(()=>{let X=Y.current;return()=>cancelAnimationFrame(X.raf)},[]);let G=X=>{if(X.pointerType==="touch")return;Ne();let re=ge.current,ae=performance.now(),I=(ae-re.t)/1e3;if(I>0&&I<.1){let Q=(X.clientX-re.x)/I;re.vx+=(Q-re.vx)*(1-Math.exp(-I/.08))}re.x=X.clientX,re.t=ae;let fe=U.current;fe&&(re.y=X.clientY-fe.getBoundingClientRect().top);let q=Ce(X.clientY);q>=0&&q!==ne.current.index?Te(q,Fe(X.clientY,q)):De()},ce=X=>{if(X.pointerType==="touch")return;let re=U.current,ae=ne.current;if(!re||ae.index<0)return;let I=re.getBoundingClientRect();X.clientY<=I.top?Ge("top"):X.clientY>=I.bottom?Ge("bottom"):Ge(Fe(X.clientY,ae.index))},se=(X,re)=>({onPointerDown:ae=>{ae.pointerType==="touch"&&(Ne(),Te(re,Fe(ae.clientY,re)))},onFocus:ae=>{ae.currentTarget.matches(":focus-visible")&&(Ne(),Te(re,"top"))},onBlur:ae=>{let I=ae.relatedTarget;I&&U.current?.contains(I)||Ge("bottom")},onClick:ae=>_e.current.onItemClick?.(X,re,ae)}),ue=FR.includes(y)?y:"pill";return(0,Lt.jsxs)("nav",{ref:E,className:[MR,w].filter(Boolean).join(" "),style:{backgroundColor:h,color:d,"--flowing-menu-border":x,...S},"aria-label":P,"data-align":c==="left"?"left":"center","data-shape":ue,children:[(0,Lt.jsx)("ul",{ref:U,className:wR,onPointerMove:G,onPointerLeave:ce,children:t.map((X,re)=>{let ae=re===L,I=se(X,re),fe=(0,Lt.jsxs)(Lt.Fragment,{children:[(0,Lt.jsx)("span",{className:LR,"data-intro-fade":"","aria-hidden":"true",children:g?String(re+1).padStart(2,"0"):null}),(0,Lt.jsxs)("span",{className:AR,children:[(0,Lt.jsx)("span",{className:ER,"data-intro-line":"",children:X.text}),ae&&(0,Lt.jsx)("span",{className:IR,"aria-hidden":"true"})]}),(0,Lt.jsxs)("span",{className:RR,"data-intro-fade":"","aria-hidden":"true",children:[X.meta?(0,Lt.jsx)("span",{className:DR,children:X.meta}):null,v?(0,Lt.jsx)("span",{className:PR,children:(0,Lt.jsx)(Tn,{icon:Vw,size:22,strokeWidth:1.75})}):null]})]});return(0,Lt.jsxs)("li",{ref:q=>{te.current[re]={...te.current[re],item:q}},className:CR,children:[_&&re>0&&(0,Lt.jsx)("span",{className:TR,"data-intro-rule":"","aria-hidden":"true"}),X.link?(0,Lt.jsx)("a",{className:uC,href:X.link,"aria-current":ae?"page":void 0,...I,children:fe}):(0,Lt.jsx)("button",{type:"button",className:uC,"aria-current":ae?"page":void 0,...I,children:fe}),(0,Lt.jsx)("div",{className:UR,"aria-hidden":"true",style:{backgroundColor:f,color:p},ref:q=>{te.current[re]={...te.current[re],band:q}},children:(0,Lt.jsx)("div",{className:cC,ref:q=>{te.current[re]={...te.current[re],track:q}},children:Array.from({length:de[re]??3},(q,Q)=>(0,Lt.jsxs)("div",{className:dC,children:[(0,Lt.jsx)("span",{className:fC,children:X.marquee??X.text}),X.image&&(0,Lt.jsx)("span",{className:hC,style:{backgroundImage:`url(${X.image})`}})]},Q))})})]},`${X.text}-${re}`)})}),u&&(0,Lt.jsx)("div",{className:NR,"aria-hidden":"true",ref:Le,style:{backgroundColor:f,color:p},children:[0,1].map(X=>{let re=me[X]>=0?t[me[X]]:null;return(0,Lt.jsx)("div",{className:OR,ref:ae=>{xe.current[X]=ae},children:(0,Lt.jsx)("div",{className:cC,ref:ae=>{Re.current[X]=ae},children:re&&Array.from({length:de[me[X]]??3},(ae,I)=>(0,Lt.jsxs)("div",{className:dC,children:[(0,Lt.jsx)("span",{className:fC,children:re.marquee??re.text}),re.image&&(0,Lt.jsx)("span",{className:hC,style:{backgroundImage:`url(${re.image})`}})]},I))})},X)})})]})}var gC=zR;var Ei=tt(ua(),1);var io=tt(zt(),1),xC={dark:{surface:"#111111",border:"rgba(255, 255, 255, 0.08)",shadow:"0 24px 48px -24px rgba(0, 0, 0, 0.6)",light:"#ffffff",fill:1,edge:1},light:{surface:"#ffffff",border:"rgba(24, 24, 27, 0.1)",shadow:"0 1px 2px rgba(24, 24, 27, 0.04), 0 18px 40px -20px rgba(24, 24, 27, 0.16)",light:"#18181b",fill:.28,edge:.7}},kR=["circle","beam"],HR=`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,Uc=(t,e,a)=>Math.min(a,Math.max(e,t)),vC=(t,e)=>{let a=Uc(e,0,1),n=(1-a)**1.5*.85,i=(r,o)=>`color-mix(in srgb, ${t} ${(r*100).toFixed(2)}%, transparent) ${(o*100).toFixed(2)}%`,s=[i(1,0)];for(let r=0;r<=14;r++){let o=n+(1-n)*r/14,l=(o-n)/(1-n),u=1-l*l*(3-2*l),d=Math.exp(-4.6*l*l)*(1-l**6);s.push(i(u+(d-u)*a,o))}return s.join(", ")},VR=({children:t,className:e="",style:a,spotlightColor:n,intensity:i=.15,spotlightSize:s=240,softness:r=.7,shape:o="circle",borderGlow:l=.6,proximity:u=80,smoothing:d=.3,ambient:h=!1,flare:f=!0,grain:p=0,theme:x="dark",..._})=>{let m=(0,Ei.useRef)(null),c=(0,Ei.useRef)(null),g=(0,Ei.useRef)(null),v=(0,Ei.useRef)(null),y=(0,Ei.useRef)(null),C=xC[x]??xC.dark,L=n??C.light,P={shape:kR.includes(o)?o:"circle",fill:vC(L,r),edge:vC(L,1),size:Math.max(20,s),intensity:Uc(i,0,1)*C.fill,borderGlow:Uc(l,0,1)*C.edge,proximity:Math.max(0,u),smoothing:Uc(d,0,1),ambient:h,flare:f,grain:Uc(p,0,1)},w=(0,Ei.useRef)(P);return w.current=P,(0,Ei.useEffect)(()=>{y.current?.()}),(0,Ei.useEffect)(()=>{let S=m.current,E=c.current,U=g.current,te=v.current;if(!S||!E||!U||!te)return;let le=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,W={x:0,y:0,presence:0,flare:0,time:Math.random()*60,pressed:!1,visible:!0},ne={x:0,y:0,active:!1},ge={light:"",edge:"",noise:""},Y=null,de=0,ie=0,Le=!0,xe=(we,Ie,De,Te,Ge)=>{if(we.shape==="beam"){let Ce=Math.max(Ie*.6,Te+Ie*.55);return`radial-gradient(${(Ie*.55).toFixed(1)}px ${Ce.toFixed(1)}px at ${De.toFixed(1)}px 0px, ${Ge})`}return`radial-gradient(circle ${Ie.toFixed(1)}px at ${De.toFixed(1)}px ${Te.toFixed(1)}px, ${Ge})`},Re=we=>{let Ie=we.size*(1+.2*W.flare),De=1+.7*W.flare,Te=xe(we,Ie,W.x,W.y,we.fill),Ge=xe(we,Ie*.6,W.x,we.shape==="beam"?0:W.y,we.edge);Te!==ge.light&&(ge.light=Te,E.style.background=Te),Ge!==ge.edge&&(ge.edge=Ge,te.style.background=Ge),E.style.opacity=String(Math.min(1,W.presence*we.intensity*De)),te.style.opacity=String(Math.min(1,W.presence*we.borderGlow*De));let Ce=we.grain>0?xe(we,Ie,W.x,W.y,"#000 0%, transparent 100%"):"none";Ce!==ge.noise&&(ge.noise=Ce,U.style.webkitMaskImage=Ce,U.style.maskImage=Ce),U.style.opacity=String(W.presence*we.grain)},ve=we=>{if(de=0,!Le)return;let Ie=w.current,De=Math.min(.05,Math.max(.001,(we-ie)/1e3));ie=we;let Te=S.getBoundingClientRect(),Ge=W.x,Ce=W.y,Fe=0;if(Y&&S.contains(Y)){let G=Y.getBoundingClientRect();Ge=G.left+G.width/2-Te.left,Ce=G.top+G.height/2-Te.top,Fe=1}else if(ne.active){Ge=ne.x-Te.left,Ce=ne.y-Te.top;let G=Math.hypot(Math.max(0,-Ge,Ge-Te.width),Math.max(0,-Ce,Ce-Te.height));G===0?Fe=1:Ie.proximity>0&&(Fe=Math.max(0,1-G/Ie.proximity)**2)}if(Fe<.6&&Ie.ambient&&W.visible){le||(W.time+=De);let G=.6-Fe;Ge+=(Te.width*(.5+.34*Math.sin(W.time*.43))-Ge)*(G/.6),Ce+=(Te.height*(.5+.3*Math.sin(W.time*.61+1.3))-Ce)*(G/.6),Fe=.6}W.presence<.02&&Fe>0&&!Ie.ambient&&(W.x=Ge,W.y=Ce);let Ne=le||Ie.smoothing===0?1:1-Math.exp(-De/(.015+Ie.smoothing*.22));W.x+=(Ge-W.x)*Ne,W.y+=(Ce-W.y)*Ne;let ke=le?1:1-Math.exp(-De/(Fe>W.presence?.1:.32));W.presence+=(Fe-W.presence)*ke,Math.abs(Fe-W.presence)<.002&&(W.presence=Fe);let D=W.pressed&&Ie.flare&&!le?1:0;W.flare+=(D-W.flare)*(1-Math.exp(-De/(D?.05:.28))),Math.abs(D-W.flare)<.002&&(W.flare=D),Re(Ie),(!(!(Math.abs(Ge-W.x)>.1||Math.abs(Ce-W.y)>.1)&&W.presence===Fe&&W.flare===D)||Ie.ambient&&W.visible&&!le)&&(de=requestAnimationFrame(ve))},me=()=>{de||!Le||(ie=performance.now(),de=requestAnimationFrame(ve))};y.current=me;let $=we=>{ne.x=we.clientX,ne.y=we.clientY,ne.active=!0,(W.presence>0||w.current.proximity>0||S.contains(we.target))&&me()},M=we=>{we.relatedTarget||(ne.active=!1,me())},_e=we=>{ne.x=we.clientX,ne.y=we.clientY,ne.active=!0,W.pressed=!0,me()},k=we=>{we.pointerType!=="mouse"&&(ne.active=!1),!(!W.pressed&&we.pointerType==="mouse")&&(W.pressed=!1,me())},be=we=>{!(we.target instanceof Element)||!we.target.matches(":focus-visible")||(Y=we.target,me())},Ae=we=>{S.contains(we.relatedTarget)||(Y=null,me())},Ke=()=>{(ne.active||W.presence>0)&&me()},R=new IntersectionObserver(we=>{W.visible=we.some(Ie=>Ie.isIntersecting),W.visible&&me()});return R.observe(S),window.addEventListener("pointermove",$),window.addEventListener("pointerup",k),window.addEventListener("pointercancel",k),window.addEventListener("scroll",Ke,{capture:!0,passive:!0}),document.addEventListener("pointerout",M),S.addEventListener("pointerdown",_e),S.addEventListener("focusin",be),S.addEventListener("focusout",Ae),me(),()=>{Le=!1,cancelAnimationFrame(de),R.disconnect(),window.removeEventListener("pointermove",$),window.removeEventListener("pointerup",k),window.removeEventListener("pointercancel",k),window.removeEventListener("scroll",Ke,{capture:!0}),document.removeEventListener("pointerout",M),S.removeEventListener("pointerdown",_e),S.removeEventListener("focusin",be),S.removeEventListener("focusout",Ae),y.current=null}},[]),(0,io.jsxs)("div",{ref:m,className:`spotlight-card${e?` ${e}`:""}`,style:{"--spotlight-card-surface":C.surface,"--spotlight-card-border":C.border,"--spotlight-card-shadow":C.shadow,...a},..._,children:[(0,io.jsx)("span",{ref:c,className:"spotlight-card__light","aria-hidden":"true"}),(0,io.jsx)("span",{ref:g,className:"spotlight-card__grain",style:{backgroundImage:HR},"aria-hidden":"true"}),t,(0,io.jsx)("span",{className:"spotlight-card__border","aria-hidden":"true"}),(0,io.jsx)("span",{ref:v,className:"spotlight-card__edge","aria-hidden":"true"})]})},yC=VR;var rr=tt(ua(),1);var Fh=tt(zt(),1),_C={linear:t=>t,smooth:t=>.5-Math.cos(Math.PI*t)/2,snappy:t=>t<.5?16*Math.pow(t,5):1-Math.pow(-2*t+2,5)/2},GR=["loop","hover","view"],qR=[0,.2,.4,.6,.8,1],Nc=(t,e,a)=>Math.min(a,Math.max(e,t)),Rl=null,bC=t=>{if(typeof document>"u"||(Rl||(Rl=document.createElement("canvas").getContext("2d")),!Rl))return null;Rl.fillStyle="#000000",Rl.fillStyle=t;let e=String(Rl.fillStyle);if(e.startsWith("#"))return[1,3,5].map(n=>parseInt(e.slice(n,n+2),16)).concat(1);let a=e.match(/[\d.]+/g);return!a||a.length<3?null:[Number(a[0]),Number(a[1]),Number(a[2]),a.length>3?Number(a[3]):1]},rv=(t,e,a)=>{let n=(u,d)=>Math.round(Math.pow(Math.pow(u/255,2.2)*(1-a)+Math.pow(d/255,2.2)*a,.45454545454545453)*255),i=t[3]*(1-a)+e[3]*a;if(i<=0)return"rgba(0, 0, 0, 0)";let s=(u,d)=>(u*t[3]*(1-a)+d*e[3]*a)/i,r=t[3]===e[3]?n(t[0],e[0]):Math.round(s(t[0],e[0])),o=t[3]===e[3]?n(t[1],e[1]):Math.round(s(t[1],e[1])),l=t[3]===e[3]?n(t[2],e[2]):Math.round(s(t[2],e[2]));return`rgba(${r}, ${o}, ${l}, ${Math.round(i*1e3)/1e3})`},XR=({text:t,children:e,color:a="#b5b5b5",shineColor:n="#ffffff",speed:i=2,delay:s=0,angle:r=120,shineWidth:o=40,softness:l=.8,bands:u=1,glow:d=0,direction:h="left",easing:f="smooth",trigger:p="loop",yoyo:x=!1,followPointer:_=!1,pauseOnHover:m=!1,disabled:c=!1,className:g="",style:v})=>{let y=(0,rr.useRef)(null),C=(0,rr.useRef)(null),L=(0,rr.useRef)(null),A=(0,rr.useRef)(null),P=e??t;return L.current={color:a,shineColor:n,speed:Math.max(.1,i),delay:Math.max(0,s),angle:r,shineWidth:Nc(o,2,200),softness:Nc(l,0,1),bands:Nc(Math.round(u),1,3),glow:Nc(d,0,1),sign:h==="right"?1:-1,ease:_C[f]??_C.smooth,trigger:GR.includes(p)?p:"loop",yoyo:x,followPointer:_,pauseOnHover:m,disabled:c},(0,rr.useEffect)(()=>{A.current?.()}),(0,rr.useEffect)(()=>{let w=y.current;if(!w)return;let S=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,E={pos:null,vel:0,phase:"idle",from:0,to:0,start:0,duration:1,resume:0,flip:!1,inside:!1,target:0,visible:!0,seen:!1,colors:""},U=null,te=null,le=null,W=0,ne=0,ge=0,Y=!0,de=()=>{let R=L.current;return R.shineWidth/2+(R.bands-1)*R.shineWidth*1.3+2},ie=()=>L.current.sign>0?-de():100+de(),Le=()=>L.current.sign>0?100+de():-de(),xe=()=>E.target<50?-de():100+de(),Re=(R,we)=>{let Ie=L.current,De=Ie.shineWidth/2,Te=De*(1-Ie.softness),Ge=De-Te,Ce=[];for(let Ne=0;Ne<Ie.bands;Ne++){let ke=R-Ie.sign*Ne*Ie.shineWidth*1.3,D=1-Ne*.28;for(let b of[-1,1])for(let B of qR){let G=ke+b*(Te+Ge*(1-B)),ce=B*B*(3-2*B)*D;Ce.push([G,ce])}}Ce.sort((Ne,ke)=>Ne[0]-ke[0]);let Fe=Ce.map(([Ne,ke])=>`${rv(we,te,ke)} ${Ne.toFixed(2)}%`);return`linear-gradient(${Ie.angle}deg, ${rv(we,te,0)} 0%, ${Fe.join(", ")}, ${rv(we,te,0)} 100%)`},ve=()=>{let R=L.current,we=`${R.color}|${R.shineColor}`;if(we!==E.colors&&(E.colors=we,U=bC(R.color),te=bC(R.shineColor),le=te?[te[0],te[1],te[2],0]:null),!U||!te){w.style.backgroundImage=`linear-gradient(${R.color}, ${R.color})`;return}if(E.pos===null||R.disabled){w.style.backgroundImage=`linear-gradient(${R.color}, ${R.color})`,C.current&&(C.current.style.backgroundImage="none");return}w.style.backgroundImage=Re(E.pos,U),C.current&&(C.current.style.backgroundImage=Re(E.pos,le),C.current.style.opacity=String(R.glow))},me=(R,we,Ie)=>{let De=L.current,Te=Math.abs(Le()-ie())||1;E.phase="sweep",E.from=R,E.to=we,E.start=Ie,E.duration=De.speed*1e3*Math.max(.15,Math.abs(we-R)/Te)},$=()=>{W||!Y||(window.clearTimeout(ne),ne=0,ge=performance.now(),W=requestAnimationFrame(M))},M=R=>{if(W=0,!Y)return;let we=L.current,Ie=Math.min(.05,Math.max(0,(R-ge)/1e3));if(ge=R,we.disabled){E.pos=null,E.phase="idle",ve();return}if(we.followPointer&&E.inside){E.pos===null&&(E.pos=xe());let Te=220;E.vel+=((E.target-E.pos)*Te-E.vel*2*Math.sqrt(Te))*Ie,E.pos+=E.vel*Ie,E.phase="follow",ve(),W=requestAnimationFrame(M);return}if(E.phase==="follow"&&(E.vel=0,me(E.pos??xe(),xe(),R)),E.phase==="sweep"){if(we.pauseOnHover&&E.inside){E.start+=Ie*1e3,W=requestAnimationFrame(M);return}let Te=Nc((R-E.start)/E.duration,0,1);if(E.pos=E.from+(E.to-E.from)*we.ease(Te),ve(),Te<1){W=requestAnimationFrame(M);return}if(we.trigger!=="loop"||S){E.phase="idle",E.pos=null,ve();return}E.phase="wait",E.resume=R+we.delay*1e3}if(E.phase==="wait"){if(!E.visible)return;if(R<E.resume){window.clearTimeout(ne),ne=window.setTimeout($,E.resume-R);return}we.yoyo?(E.flip=!E.flip,me(E.flip?Le():ie(),E.flip?ie():Le(),R)):me(ie(),Le(),R),W=requestAnimationFrame(M);return}E.phase==="idle"&&we.trigger==="loop"&&!S&&E.visible&&(E.flip=!1,me(ie(),Le(),R),W=requestAnimationFrame(M))},_e=R=>{let we=L.current,Ie=w.getBoundingClientRect(),De=we.angle*Math.PI/180,Te=Math.sin(De),Ge=-Math.cos(De),Ce=Math.abs(Ie.width*Te)+Math.abs(Ie.height*Ge)||1;return 50+((R.clientX-Ie.left-Ie.width/2)*Te+(R.clientY-Ie.top-Ie.height/2)*Ge)/Ce*100},k=R=>{let we=L.current;E.inside=!0,E.target=_e(R),!we.disabled&&(we.followPointer?E.pos===null&&(E.pos=xe()):we.trigger==="hover"&&E.phase==="idle"&&!S&&me(ie(),Le(),performance.now()),$())},be=R=>{E.target=_e(R),L.current.followPointer&&$()},Ae=()=>{E.inside=!1,$()},Ke=new IntersectionObserver(R=>{let we=R.some(De=>De.isIntersecting);E.visible=we;let Ie=L.current;we&&(Ie.trigger==="view"&&!E.seen&&!S&&!Ie.disabled&&(E.seen=!0,me(ie(),Le(),performance.now())),$())});return Ke.observe(w),w.addEventListener("pointerenter",k),w.addEventListener("pointermove",be),w.addEventListener("pointerleave",Ae),A.current=()=>{let R=L.current;R.disabled?(E.pos=null,E.phase="idle"):R.trigger!=="loop"&&E.phase==="wait"&&(E.phase="idle",E.pos=null),ve(),$()},ve(),$(),()=>{Y=!1,cancelAnimationFrame(W),window.clearTimeout(ne),Ke.disconnect(),w.removeEventListener("pointerenter",k),w.removeEventListener("pointermove",be),w.removeEventListener("pointerleave",Ae),A.current=null}},[]),(0,Fh.jsxs)("span",{ref:y,className:`shiny-text${g?` ${g}`:""}`,style:{backgroundImage:`linear-gradient(${a}, ${a})`,...v},children:[P,d>0?(0,Fh.jsx)("span",{ref:C,className:"shiny-text__glow","aria-hidden":"true",children:P}):null]})},SC=XR;var or=tt(ua(),1),lv=tt(zt(),1),ov={stiffness:170,damping:16,mass:1},WR=(t,e,a)=>{let n=Math.min(1,Math.max(0,(a-t)/(e-t)));return n*n*(3-2*n)},zh=new Set,jn={pointer:null,owner:null},Oc=null,MC=(t,e)=>{let a=e.x-(t.left+t.width/2),n=e.y-(t.top+t.height/2),i=Math.hypot(Math.max(0,Math.abs(a)-t.width/2),Math.max(0,Math.abs(n)-t.height/2));return{dx:a,dy:n,outside:i}},Bc=()=>{let t=null,e=1/0,a=1/0;for(let i of zh){let s=i.settings.current,r=null;if(jn.pointer&&!s.disabled&&!i.reduce&&(r=MC(i.wrapper.getBoundingClientRect(),jn.pointer),r.outside>s.padding&&(r=null)),!s.exclusive){(r||i.active)&&i.wake();continue}if(!r)continue;let o=Math.hypot(r.dx,r.dy);(r.outside<e||r.outside===e&&o<a)&&(t=i,e=r.outside,a=o)}let n=jn.owner;jn.owner=t,n&&n!==t&&n.wake(),t&&t.wake()},YR=()=>{let t=a=>{a.pointerType!=="touch"&&(jn.pointer={x:a.clientX,y:a.clientY},Bc())},e=()=>{jn.pointer=null,Bc()};return window.addEventListener("pointermove",t,{passive:!0}),window.addEventListener("scroll",Bc,{passive:!0,capture:!0}),document.documentElement.addEventListener("pointerleave",e),window.addEventListener("blur",e),()=>{window.removeEventListener("pointermove",t),window.removeEventListener("scroll",Bc,{capture:!0}),document.documentElement.removeEventListener("pointerleave",e),window.removeEventListener("blur",e)}},ZR=({children:t,padding:e=100,disabled:a=!1,magnetStrength:n=2,maxOffset:i,exclusive:s=!0,axis:r="both",tilt:o=0,scale:l=1,spring:u,onActiveChange:d,wrapperClassName:h="",innerClassName:f="",style:p,...x})=>{let _=(0,or.useRef)(null),m=(0,or.useRef)(null),c=(0,or.useRef)(null),g={padding:Math.max(0,e),disabled:a,strength:Math.max(.1,n),maxOffset:i,exclusive:s,axis:r,tilt:o,scale:l,stiffness:Math.max(1,u?.stiffness??ov.stiffness),damping:Math.max(0,u?.damping??ov.damping),mass:Math.max(.01,u?.mass??ov.mass),onActiveChange:d},v=(0,or.useRef)(g);return v.current=g,(0,or.useEffect)(()=>{let y=_.current,C=m.current;if(!y||!C)return;let L=window.matchMedia?.("(prefers-reduced-motion: reduce)").matches??!1,A={x:0,y:0,tiltX:0,tiltY:0,scale:1},P={x:0,y:0,tiltX:0,tiltY:0,scale:0},w=!1,S=0,E=0,U=(Y,de)=>{let ie=v.current,Le=!0;return Object.keys(A).forEach(xe=>{let Re=ie.stiffness*(Y[xe]-A[xe])-ie.damping*P[xe];P[xe]+=Re/ie.mass*de,A[xe]+=P[xe]*de;let ve=xe==="scale"?.001:.05;(Math.abs(Y[xe]-A[xe])>ve||Math.abs(P[xe])>ve)&&(Le=!1)}),Le},te=()=>{let Y=v.current,de={x:0,y:0,tiltX:0,tiltY:0,scale:1};if(Y.disabled||L||!jn.pointer)return{target:de,engaged:!1};if(Y.exclusive&&jn.owner!==ge)return{target:de,engaged:!1};let ie=y.getBoundingClientRect(),{dx:Le,dy:xe,outside:Re}=MC(ie,jn.pointer);if(Re>Y.padding)return{target:de,engaged:!1};let ve=Y.padding>0?1-WR(Y.padding*.5,Y.padding,Re):1,me=Y.axis==="y"?0:Le/Y.strength*ve,$=Y.axis==="x"?0:xe/Y.strength*ve;if(Y.maxOffset!==void 0&&Y.maxOffset!==null){let k=Math.hypot(me,$);k>Y.maxOffset&&(me*=Y.maxOffset/k,$*=Y.maxOffset/k)}let M=Math.max(-1,Math.min(1,Le/Math.max(ie.width/2,1))),_e=Math.max(-1,Math.min(1,xe/Math.max(ie.height/2,1)));return de.x=me,de.y=$,de.tiltX=-_e*Y.tilt*ve,de.tiltY=M*Y.tilt*ve,de.scale=1+(Y.scale-1)*ve,{target:de,engaged:!0}},le=()=>{let{x:Y,y:de,tiltX:ie,tiltY:Le,scale:xe}=A,Re=Math.abs(ie)>.01||Math.abs(Le)>.01;C.style.transform=`translate3d(${Y.toFixed(2)}px, ${de.toFixed(2)}px, 0)${Re?` perspective(800px) rotateX(${ie.toFixed(2)}deg) rotateY(${Le.toFixed(2)}deg)`:""}${Math.abs(xe-1)>5e-4?` scale(${xe.toFixed(4)})`:""}`},W=Y=>{S=0;let de=E?Math.min((Y-E)/1e3,1/30):1/60;E=Y;let{target:ie,engaged:Le}=te();Le!==w&&(w=Le,ge.active=Le,Le?y.setAttribute("data-magnet-active",""):y.removeAttribute("data-magnet-active"),v.current.onActiveChange?.(Le));let xe=Math.ceil(de/(1/120)),Re=!0;for(let ve=0;ve<xe;ve++)Re=U(ie,de/xe);Re&&Object.keys(A).forEach(ve=>{A[ve]=ie[ve],P[ve]=0}),le(),Re?E=0:S=requestAnimationFrame(W)};function ne(){S||(S=requestAnimationFrame(W))}let ge={wrapper:y,settings:v,reduce:L,wake:ne,active:!1};return zh.add(ge),Oc||(Oc=YR()),c.current=()=>{Bc(),ne()},()=>{cancelAnimationFrame(S),c.current=null,zh.delete(ge),jn.owner===ge&&(jn.owner=null),!zh.size&&Oc&&(Oc(),Oc=null)}},[]),(0,or.useEffect)(()=>{c.current?.()}),(0,lv.jsx)("div",{ref:_,className:h,style:{position:"relative",display:"inline-block",...p},...x,children:(0,lv.jsx)("div",{ref:m,className:f,style:{willChange:"transform"},children:t})})},kh=ZR;var wr=tt(ua(),1);var WC=0,Vv=1,YC=2;var Gv=1,ZC=2,Ui=3,fs=0,Ba=1,Ni=2,gs=0,co=1,qv=2,Xv=3,Wv=4,KC=5,gr=100,JC=101,QC=102,jC=103,$C=104,eT=200,tT=201,aT=202,nT=203,op=204,lp=205,iT=206,sT=207,rT=208,oT=209,lT=210,uT=211,cT=212,dT=213,fT=214,Up=0,Np=1,Op=2,fo=3,Bp=4,Fp=5,zp=6,kp=7,Hp=0,hT=1,pT=2,xs=0,mT=1,gT=2,xT=3,Vp=4,vT=5,yT=6,_T=7;var Yv=300,go=301,xo=302,Gp=303,qp=304,xd=306,up=1e3,mr=1001,cp=1002,cn=1003,bT=1004;var vd=1005;var ni=1006,Xp=1007;var Sr=1008;var si=1009,Zv=1010,Kv=1011,jl=1012,Wp=1013,Mr=1014,ri=1015,$l=1016,Yp=1017,Zp=1018,eu=1020,Jv=35902,Qv=35899,jv=1021,$v=1022,Gn=1023,Wl=1026,tu=1027,Kp=1028,Jp=1029,ey=1030,Qp=1031;var jp=1033,yd=33776,_d=33777,bd=33778,Sd=33779,$p=35840,em=35841,tm=35842,am=35843,nm=36196,im=37492,sm=37496,rm=37808,om=37809,lm=37810,um=37811,cm=37812,dm=37813,fm=37814,hm=37815,pm=37816,mm=37817,gm=37818,xm=37819,vm=37820,ym=37821,_m=36492,bm=36494,Sm=36495,Mm=36283,wm=36284,Cm=36285,Tm=36286;var Wc=2300,dp=2301,rp=2302,Uv=2400,Nv=2401,Ov=2402;var ST=3200,MT=3201;var Lm=0,wT=1,vs="",ja="srgb",ho="srgb-linear",Yc="linear",Dt="srgb";var uo=7680;var Bv=519,CT=512,TT=513,LT=514,ty=515,AT=516,ET=517,IT=518,RT=519,Fv=35044;var ay="300 es",ai=2e3,Zc=2001;var hs=class{addEventListener(e,a){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(a)===-1&&n[e].push(a)}hasEventListener(e,a){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(a)!==-1}removeEventListener(e,a){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let s=i.indexOf(a);s!==-1&&i.splice(s,1)}}dispatchEvent(e){let a=this._listeners;if(a===void 0)return;let n=a[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let s=0,r=i.length;s<r;s++)i[s].call(this,e);e.target=null}}},Ga=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var uv=Math.PI/180,fp=180/Math.PI;function Md(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,a=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ga[t&255]+Ga[t>>8&255]+Ga[t>>16&255]+Ga[t>>24&255]+"-"+Ga[e&255]+Ga[e>>8&255]+"-"+Ga[e>>16&15|64]+Ga[e>>24&255]+"-"+Ga[a&63|128]+Ga[a>>8&255]+"-"+Ga[a>>16&255]+Ga[a>>24&255]+Ga[n&255]+Ga[n>>8&255]+Ga[n>>16&255]+Ga[n>>24&255]).toLowerCase()}function mt(t,e,a){return Math.max(e,Math.min(a,t))}function KR(t,e){return(t%e+e)%e}function cv(t,e,a){return(1-a)*t+a*e}function Fc(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function ln(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var ct=class t{constructor(e=0,a=0){t.prototype.isVector2=!0,this.x=e,this.y=a}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,a){return this.x=e,this.y=a,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let a=this.x,n=this.y,i=e.elements;return this.x=i[0]*a+i[3]*n+i[6],this.y=i[1]*a+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,a){return this.x=mt(this.x,e.x,a.x),this.y=mt(this.y,e.y,a.y),this}clampScalar(e,a){return this.x=mt(this.x,e,a),this.y=mt(this.y,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;let n=this.dot(e)/a;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let a=this.x-e.x,n=this.y-e.y;return a*a+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this}rotateAround(e,a){let n=Math.cos(a),i=Math.sin(a),s=this.x-e.x,r=this.y-e.y;return this.x=s*n-r*i+e.x,this.y=s*i+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ps=class{constructor(e=0,a=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=a,this._z=n,this._w=i}static slerpFlat(e,a,n,i,s,r,o){let l=n[i+0],u=n[i+1],d=n[i+2],h=n[i+3],f=s[r+0],p=s[r+1],x=s[r+2],_=s[r+3];if(o===0){e[a+0]=l,e[a+1]=u,e[a+2]=d,e[a+3]=h;return}if(o===1){e[a+0]=f,e[a+1]=p,e[a+2]=x,e[a+3]=_;return}if(h!==_||l!==f||u!==p||d!==x){let m=1-o,c=l*f+u*p+d*x+h*_,g=c>=0?1:-1,v=1-c*c;if(v>Number.EPSILON){let C=Math.sqrt(v),L=Math.atan2(C,c*g);m=Math.sin(m*L)/C,o=Math.sin(o*L)/C}let y=o*g;if(l=l*m+f*y,u=u*m+p*y,d=d*m+x*y,h=h*m+_*y,m===1-o){let C=1/Math.sqrt(l*l+u*u+d*d+h*h);l*=C,u*=C,d*=C,h*=C}}e[a]=l,e[a+1]=u,e[a+2]=d,e[a+3]=h}static multiplyQuaternionsFlat(e,a,n,i,s,r){let o=n[i],l=n[i+1],u=n[i+2],d=n[i+3],h=s[r],f=s[r+1],p=s[r+2],x=s[r+3];return e[a]=o*x+d*h+l*p-u*f,e[a+1]=l*x+d*f+u*h-o*p,e[a+2]=u*x+d*p+o*f-l*h,e[a+3]=d*x-o*h-l*f-u*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,a,n,i){return this._x=e,this._y=a,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,a=!0){let n=e._x,i=e._y,s=e._z,r=e._order,o=Math.cos,l=Math.sin,u=o(n/2),d=o(i/2),h=o(s/2),f=l(n/2),p=l(i/2),x=l(s/2);switch(r){case"XYZ":this._x=f*d*h+u*p*x,this._y=u*p*h-f*d*x,this._z=u*d*x+f*p*h,this._w=u*d*h-f*p*x;break;case"YXZ":this._x=f*d*h+u*p*x,this._y=u*p*h-f*d*x,this._z=u*d*x-f*p*h,this._w=u*d*h+f*p*x;break;case"ZXY":this._x=f*d*h-u*p*x,this._y=u*p*h+f*d*x,this._z=u*d*x+f*p*h,this._w=u*d*h-f*p*x;break;case"ZYX":this._x=f*d*h-u*p*x,this._y=u*p*h+f*d*x,this._z=u*d*x-f*p*h,this._w=u*d*h+f*p*x;break;case"YZX":this._x=f*d*h+u*p*x,this._y=u*p*h+f*d*x,this._z=u*d*x-f*p*h,this._w=u*d*h-f*p*x;break;case"XZY":this._x=f*d*h-u*p*x,this._y=u*p*h-f*d*x,this._z=u*d*x+f*p*h,this._w=u*d*h+f*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,a){let n=a/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let a=e.elements,n=a[0],i=a[4],s=a[8],r=a[1],o=a[5],l=a[9],u=a[2],d=a[6],h=a[10],f=n+o+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(d-l)*p,this._y=(s-u)*p,this._z=(r-i)*p}else if(n>o&&n>h){let p=2*Math.sqrt(1+n-o-h);this._w=(d-l)/p,this._x=.25*p,this._y=(i+r)/p,this._z=(s+u)/p}else if(o>h){let p=2*Math.sqrt(1+o-n-h);this._w=(s-u)/p,this._x=(i+r)/p,this._y=.25*p,this._z=(l+d)/p}else{let p=2*Math.sqrt(1+h-n-o);this._w=(r-i)/p,this._x=(s+u)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,a){let n=e.dot(a)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*a.z-e.z*a.y,this._y=e.z*a.x-e.x*a.z,this._z=e.x*a.y-e.y*a.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(mt(this.dot(e),-1,1)))}rotateTowards(e,a){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,a/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,a){let n=e._x,i=e._y,s=e._z,r=e._w,o=a._x,l=a._y,u=a._z,d=a._w;return this._x=n*d+r*o+i*u-s*l,this._y=i*d+r*l+s*o-n*u,this._z=s*d+r*u+n*l-i*o,this._w=r*d-n*o-i*l-s*u,this._onChangeCallback(),this}slerp(e,a){if(a===0)return this;if(a===1)return this.copy(e);let n=this._x,i=this._y,s=this._z,r=this._w,o=r*e._w+n*e._x+i*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=r,this._x=n,this._y=i,this._z=s,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-a;return this._w=p*r+a*this._w,this._x=p*n+a*this._x,this._y=p*i+a*this._y,this._z=p*s+a*this._z,this.normalize(),this}let u=Math.sqrt(l),d=Math.atan2(u,o),h=Math.sin((1-a)*d)/u,f=Math.sin(a*d)/u;return this._w=r*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,a,n){return this.copy(e).slerp(a,n)}random(){let e=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(a),s*Math.cos(a))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,a=0){return this._x=e[a],this._y=e[a+1],this._z=e[a+2],this._w=e[a+3],this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._w,e}fromBufferAttribute(e,a){return this._x=e.getX(a),this._y=e.getY(a),this._z=e.getZ(a),this._w=e.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ee=class t{constructor(e=0,a=0,n=0){t.prototype.isVector3=!0,this.x=e,this.y=a,this.z=n}set(e,a,n){return n===void 0&&(n=this.z),this.x=e,this.y=a,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,a){return this.x=e.x*a.x,this.y=e.y*a.y,this.z=e.z*a.z,this}applyEuler(e){return this.applyQuaternion(wC.setFromEuler(e))}applyAxisAngle(e,a){return this.applyQuaternion(wC.setFromAxisAngle(e,a))}applyMatrix3(e){let a=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*a+s[3]*n+s[6]*i,this.y=s[1]*a+s[4]*n+s[7]*i,this.z=s[2]*a+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let a=this.x,n=this.y,i=this.z,s=e.elements,r=1/(s[3]*a+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*a+s[4]*n+s[8]*i+s[12])*r,this.y=(s[1]*a+s[5]*n+s[9]*i+s[13])*r,this.z=(s[2]*a+s[6]*n+s[10]*i+s[14])*r,this}applyQuaternion(e){let a=this.x,n=this.y,i=this.z,s=e.x,r=e.y,o=e.z,l=e.w,u=2*(r*i-o*n),d=2*(o*a-s*i),h=2*(s*n-r*a);return this.x=a+l*u+r*h-o*d,this.y=n+l*d+o*u-s*h,this.z=i+l*h+s*d-r*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let a=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*a+s[4]*n+s[8]*i,this.y=s[1]*a+s[5]*n+s[9]*i,this.z=s[2]*a+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,a){return this.x=mt(this.x,e.x,a.x),this.y=mt(this.y,e.y,a.y),this.z=mt(this.z,e.z,a.z),this}clampScalar(e,a){return this.x=mt(this.x,e,a),this.y=mt(this.y,e,a),this.z=mt(this.z,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this.z=e.z+(a.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,a){let n=e.x,i=e.y,s=e.z,r=a.x,o=a.y,l=a.z;return this.x=i*l-s*o,this.y=s*r-n*l,this.z=n*o-i*r,this}projectOnVector(e){let a=e.lengthSq();if(a===0)return this.set(0,0,0);let n=e.dot(this)/a;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return dv.copy(this).projectOnVector(e),this.sub(dv)}reflect(e){return this.sub(dv.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;let n=this.dot(e)/a;return Math.acos(mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let a=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return a*a+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,a,n){let i=Math.sin(a)*e;return this.x=i*Math.sin(n),this.y=Math.cos(a)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,a,n){return this.x=e*Math.sin(a),this.y=n,this.z=e*Math.cos(a),this}setFromMatrixPosition(e){let a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(e){let a=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=a,this.y=n,this.z=i,this}setFromMatrixColumn(e,a){return this.fromArray(e.elements,a*4)}setFromMatrix3Column(e,a){return this.fromArray(e.elements,a*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,a=Math.random()*2-1,n=Math.sqrt(1-a*a);return this.x=n*Math.cos(e),this.y=a,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dv=new ee,wC=new ps,st=class t{constructor(e,a,n,i,s,r,o,l,u){t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,a,n,i,s,r,o,l,u)}set(e,a,n,i,s,r,o,l,u){let d=this.elements;return d[0]=e,d[1]=i,d[2]=o,d[3]=a,d[4]=s,d[5]=l,d[6]=n,d[7]=r,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let a=this.elements,n=e.elements;return a[0]=n[0],a[1]=n[1],a[2]=n[2],a[3]=n[3],a[4]=n[4],a[5]=n[5],a[6]=n[6],a[7]=n[7],a[8]=n[8],this}extractBasis(e,a,n){return e.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let a=e.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){let n=e.elements,i=a.elements,s=this.elements,r=n[0],o=n[3],l=n[6],u=n[1],d=n[4],h=n[7],f=n[2],p=n[5],x=n[8],_=i[0],m=i[3],c=i[6],g=i[1],v=i[4],y=i[7],C=i[2],L=i[5],A=i[8];return s[0]=r*_+o*g+l*C,s[3]=r*m+o*v+l*L,s[6]=r*c+o*y+l*A,s[1]=u*_+d*g+h*C,s[4]=u*m+d*v+h*L,s[7]=u*c+d*y+h*A,s[2]=f*_+p*g+x*C,s[5]=f*m+p*v+x*L,s[8]=f*c+p*y+x*A,this}multiplyScalar(e){let a=this.elements;return a[0]*=e,a[3]*=e,a[6]*=e,a[1]*=e,a[4]*=e,a[7]*=e,a[2]*=e,a[5]*=e,a[8]*=e,this}determinant(){let e=this.elements,a=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],d=e[8];return a*r*d-a*o*u-n*s*d+n*o*l+i*s*u-i*r*l}invert(){let e=this.elements,a=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],d=e[8],h=d*r-o*u,f=o*l-d*s,p=u*s-r*l,x=a*h+n*f+i*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return e[0]=h*_,e[1]=(i*u-d*n)*_,e[2]=(o*n-i*r)*_,e[3]=f*_,e[4]=(d*a-i*l)*_,e[5]=(i*s-o*a)*_,e[6]=p*_,e[7]=(n*l-u*a)*_,e[8]=(r*a-n*s)*_,this}transpose(){let e,a=this.elements;return e=a[1],a[1]=a[3],a[3]=e,e=a[2],a[2]=a[6],a[6]=e,e=a[5],a[5]=a[7],a[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let a=this.elements;return e[0]=a[0],e[1]=a[3],e[2]=a[6],e[3]=a[1],e[4]=a[4],e[5]=a[7],e[6]=a[2],e[7]=a[5],e[8]=a[8],this}setUvTransform(e,a,n,i,s,r,o){let l=Math.cos(s),u=Math.sin(s);return this.set(n*l,n*u,-n*(l*r+u*o)+r+e,-i*u,i*l,-i*(-u*r+l*o)+o+a,0,0,1),this}scale(e,a){return this.premultiply(fv.makeScale(e,a)),this}rotate(e){return this.premultiply(fv.makeRotation(-e)),this}translate(e,a){return this.premultiply(fv.makeTranslation(e,a)),this}makeTranslation(e,a){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,a,0,0,1),this}makeRotation(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,-n,0,n,a,0,0,0,1),this}makeScale(e,a){return this.set(e,0,0,0,a,0,0,0,1),this}equals(e){let a=this.elements,n=e.elements;for(let i=0;i<9;i++)if(a[i]!==n[i])return!1;return!0}fromArray(e,a=0){for(let n=0;n<9;n++)this.elements[n]=e[n+a];return this}toArray(e=[],a=0){let n=this.elements;return e[a]=n[0],e[a+1]=n[1],e[a+2]=n[2],e[a+3]=n[3],e[a+4]=n[4],e[a+5]=n[5],e[a+6]=n[6],e[a+7]=n[7],e[a+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fv=new st;function ny(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Kc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function DT(){let t=Kc("canvas");return t.style.display="block",t}var CC={};function Yl(t){t in CC||(CC[t]=!0,console.warn(t))}function PT(t,e,a){return new Promise(function(n,i){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:i();break;case t.TIMEOUT_EXPIRED:setTimeout(s,a);break;default:n()}}setTimeout(s,a)})}var TC=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),LC=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function JR(){let t={enabled:!0,workingColorSpace:ho,spaces:{},convert:function(i,s,r){return this.enabled===!1||s===r||!s||!r||(this.spaces[s].transfer===Dt&&(i.r=ds(i.r),i.g=ds(i.g),i.b=ds(i.b)),this.spaces[s].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Dt&&(i.r=Xl(i.r),i.g=Xl(i.g),i.b=Xl(i.b))),i},workingToColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},colorSpaceToWorking:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===vs?Yc:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,r){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(i,s){return Yl("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(i,s)},toWorkingColorSpace:function(i,s){return Yl("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(i,s)}},e=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],n=[.3127,.329];return t.define({[ho]:{primaries:e,whitePoint:n,transfer:Yc,toXYZ:TC,fromXYZ:LC,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:ja},outputColorSpaceConfig:{drawingBufferColorSpace:ja}},[ja]:{primaries:e,whitePoint:n,transfer:Dt,toXYZ:TC,fromXYZ:LC,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:ja}}}),t}var yt=JR();function ds(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Xl(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Dl,hp=class{static getDataURL(e,a="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Dl===void 0&&(Dl=Kc("canvas")),Dl.width=e.width,Dl.height=e.height;let i=Dl.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Dl}return n.toDataURL(a)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let a=Kc("canvas");a.width=e.width,a.height=e.height;let n=a.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let r=0;r<s.length;r++)s[r]=ds(s[r]/255)*255;return n.putImageData(i,0,0),a}else if(e.data){let a=e.data.slice(0);for(let n=0;n<a.length;n++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[n]=Math.floor(ds(a[n]/255)*255):a[n]=ds(a[n]);return{data:a,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},QR=0,Zl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:QR++}),this.uuid=Md(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let a=this.data;return typeof HTMLVideoElement<"u"&&a instanceof HTMLVideoElement?e.set(a.videoWidth,a.videoHeight,0):a instanceof VideoFrame?e.set(a.displayHeight,a.displayWidth,0):a!==null?e.set(a.width,a.height,a.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let a=e===void 0||typeof e=="string";if(!a&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let r=0,o=i.length;r<o;r++)i[r].isDataTexture?s.push(hv(i[r].image)):s.push(hv(i[r]))}else s=hv(i);n.url=s}return a||(e.images[this.uuid]=n),n}};function hv(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?hp.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var jR=0,pv=new ee,dn=class t extends hs{constructor(e=t.DEFAULT_IMAGE,a=t.DEFAULT_MAPPING,n=mr,i=mr,s=ni,r=Sr,o=Gn,l=si,u=t.DEFAULT_ANISOTROPY,d=vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jR++}),this.uuid=Md(),this.name="",this.source=new Zl(e),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=r,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(pv).x}get height(){return this.source.getSize(pv).y}get depth(){return this.source.getSize(pv).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let a in e){let n=e[a];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${a}' has value of undefined.`);continue}let i=this[a];if(i===void 0){console.warn(`THREE.Texture.setValues(): property '${a}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[a]=n}}toJSON(e){let a=e===void 0||typeof e=="string";if(!a&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),a||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Yv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case up:e.x=e.x-Math.floor(e.x);break;case mr:e.x=e.x<0?0:1;break;case cp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case up:e.y=e.y-Math.floor(e.y);break;case mr:e.y=e.y<0?0:1;break;case cp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};dn.DEFAULT_IMAGE=null;dn.DEFAULT_MAPPING=Yv;dn.DEFAULT_ANISOTROPY=1;var Rt=class t{constructor(e=0,a=0,n=0,i=1){t.prototype.isVector4=!0,this.x=e,this.y=a,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,a,n,i){return this.x=e,this.y=a,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this.w=e.w+a.w,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this.w+=e.w*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this.w=e.w-a.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let a=this.x,n=this.y,i=this.z,s=this.w,r=e.elements;return this.x=r[0]*a+r[4]*n+r[8]*i+r[12]*s,this.y=r[1]*a+r[5]*n+r[9]*i+r[13]*s,this.z=r[2]*a+r[6]*n+r[10]*i+r[14]*s,this.w=r[3]*a+r[7]*n+r[11]*i+r[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let a=Math.sqrt(1-e.w*e.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/a,this.y=e.y/a,this.z=e.z/a),this}setAxisAngleFromRotationMatrix(e){let a,n,i,s,l=e.elements,u=l[0],d=l[4],h=l[8],f=l[1],p=l[5],x=l[9],_=l[2],m=l[6],c=l[10];if(Math.abs(d-f)<.01&&Math.abs(h-_)<.01&&Math.abs(x-m)<.01){if(Math.abs(d+f)<.1&&Math.abs(h+_)<.1&&Math.abs(x+m)<.1&&Math.abs(u+p+c-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;let v=(u+1)/2,y=(p+1)/2,C=(c+1)/2,L=(d+f)/4,A=(h+_)/4,P=(x+m)/4;return v>y&&v>C?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=L/n,s=A/n):y>C?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=L/i,s=P/i):C<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(C),n=A/s,i=P/s),this.set(n,i,s,a),this}let g=Math.sqrt((m-x)*(m-x)+(h-_)*(h-_)+(f-d)*(f-d));return Math.abs(g)<.001&&(g=1),this.x=(m-x)/g,this.y=(h-_)/g,this.z=(f-d)/g,this.w=Math.acos((u+p+c-1)/2),this}setFromMatrixPosition(e){let a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,a){return this.x=mt(this.x,e.x,a.x),this.y=mt(this.y,e.y,a.y),this.z=mt(this.z,e.z,a.z),this.w=mt(this.w,e.w,a.w),this}clampScalar(e,a){return this.x=mt(this.x,e,a),this.y=mt(this.y,e,a),this.z=mt(this.z,e,a),this.w=mt(this.w,e,a),this}clampLength(e,a){let n=this.length();return this.divideScalar(n||1).multiplyScalar(mt(n,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this.w+=(e.w-this.w)*a,this}lerpVectors(e,a,n){return this.x=e.x+(a.x-e.x)*n,this.y=e.y+(a.y-e.y)*n,this.z=e.z+(a.z-e.z)*n,this.w=e.w+(a.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this.w=e[a+3],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e[a+3]=this.w,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this.w=e.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pp=class extends hs{constructor(e=1,a=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=a,this.depth=n.depth,this.scissor=new Rt(0,0,e,a),this.scissorTest=!1,this.viewport=new Rt(0,0,e,a);let i={width:e,height:a,depth:n.depth},s=new dn(i);this.textures=[];let r=n.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let a={minFilter:ni,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(a.mapping=e.mapping),e.wrapS!==void 0&&(a.wrapS=e.wrapS),e.wrapT!==void 0&&(a.wrapT=e.wrapT),e.wrapR!==void 0&&(a.wrapR=e.wrapR),e.magFilter!==void 0&&(a.magFilter=e.magFilter),e.minFilter!==void 0&&(a.minFilter=e.minFilter),e.format!==void 0&&(a.format=e.format),e.type!==void 0&&(a.type=e.type),e.anisotropy!==void 0&&(a.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(a.colorSpace=e.colorSpace),e.flipY!==void 0&&(a.flipY=e.flipY),e.generateMipmaps!==void 0&&(a.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(a.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(a)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,a,n=1){if(this.width!==e||this.height!==a||this.depth!==n){this.width=e,this.height=a,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=a,this.textures[i].image.depth=n,this.textures[i].isArrayTexture=this.textures[i].image.depth>1;this.dispose()}this.viewport.set(0,0,e,a),this.scissor.set(0,0,e,a)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let a=0,n=e.textures.length;a<n;a++){this.textures[a]=e.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;let i=Object.assign({},e.textures[a].image);this.textures[a].source=new Zl(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ri=class extends pp{constructor(e=1,a=1,n={}){super(e,a,n),this.isWebGLRenderTarget=!0}},Jc=class extends dn{constructor(e=null,a=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:a,height:n,depth:i},this.magFilter=cn,this.minFilter=cn,this.wrapR=mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var mp=class extends dn{constructor(e=null,a=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:a,height:n,depth:i},this.magFilter=cn,this.minFilter=cn,this.wrapR=mr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Di=class{constructor(e=new ee(1/0,1/0,1/0),a=new ee(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=a}set(e,a){return this.min.copy(e),this.max.copy(a),this}setFromArray(e){this.makeEmpty();for(let a=0,n=e.length;a<n;a+=3)this.expandByPoint($n.fromArray(e,a));return this}setFromBufferAttribute(e){this.makeEmpty();for(let a=0,n=e.count;a<n;a++)this.expandByPoint($n.fromBufferAttribute(e,a));return this}setFromPoints(e){this.makeEmpty();for(let a=0,n=e.length;a<n;a++)this.expandByPoint(e[a]);return this}setFromCenterAndSize(e,a){let n=$n.copy(a).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,a=!1){return this.makeEmpty(),this.expandByObject(e,a)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,a=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(a===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,$n):$n.fromBufferAttribute(s,r),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hh.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hh.copy(n.boundingBox)),Hh.applyMatrix4(e.matrixWorld),this.union(Hh)}let i=e.children;for(let s=0,r=i.length;s<r;s++)this.expandByObject(i[s],a);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,a){return a.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let a,n;return e.normal.x>0?(a=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(a=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(a+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(a+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(a+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(a+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),a<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(zc),Vh.subVectors(this.max,zc),Pl.subVectors(e.a,zc),Ul.subVectors(e.b,zc),Nl.subVectors(e.c,zc),lr.subVectors(Ul,Pl),ur.subVectors(Nl,Ul),so.subVectors(Pl,Nl);let a=[0,-lr.z,lr.y,0,-ur.z,ur.y,0,-so.z,so.y,lr.z,0,-lr.x,ur.z,0,-ur.x,so.z,0,-so.x,-lr.y,lr.x,0,-ur.y,ur.x,0,-so.y,so.x,0];return!mv(a,Pl,Ul,Nl,Vh)||(a=[1,0,0,0,1,0,0,0,1],!mv(a,Pl,Ul,Nl,Vh))?!1:(Gh.crossVectors(lr,ur),a=[Gh.x,Gh.y,Gh.z],mv(a,Pl,Ul,Nl,Vh))}clampPoint(e,a){return a.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ss),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ss=[new ee,new ee,new ee,new ee,new ee,new ee,new ee,new ee],$n=new ee,Hh=new Di,Pl=new ee,Ul=new ee,Nl=new ee,lr=new ee,ur=new ee,so=new ee,zc=new ee,Vh=new ee,Gh=new ee,ro=new ee;function mv(t,e,a,n,i){for(let s=0,r=t.length-3;s<=r;s+=3){ro.fromArray(t,s);let o=i.x*Math.abs(ro.x)+i.y*Math.abs(ro.y)+i.z*Math.abs(ro.z),l=e.dot(ro),u=a.dot(ro),d=n.dot(ro);if(Math.max(-Math.max(l,u,d),Math.min(l,u,d))>o)return!1}return!0}var $R=new Di,kc=new ee,gv=new ee,xr=class{constructor(e=new ee,a=-1){this.isSphere=!0,this.center=e,this.radius=a}set(e,a){return this.center.copy(e),this.radius=a,this}setFromPoints(e,a){let n=this.center;a!==void 0?n.copy(a):$R.setFromPoints(e).getCenter(n);let i=0;for(let s=0,r=e.length;s<r;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let a=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=a*a}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,a){let n=this.center.distanceToSquared(e);return a.copy(e),n>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;kc.subVectors(e,this.center);let a=kc.lengthSq();if(a>this.radius*this.radius){let n=Math.sqrt(a),i=(n-this.radius)*.5;this.center.addScaledVector(kc,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gv.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(kc.copy(e.center).add(gv)),this.expandByPoint(kc.copy(e.center).sub(gv))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},rs=new ee,xv=new ee,qh=new ee,cr=new ee,vv=new ee,Xh=new ee,yv=new ee,gp=class{constructor(e=new ee,a=new ee(0,0,-1)){this.origin=e,this.direction=a}set(e,a){return this.origin.copy(e),this.direction.copy(a),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,a){return a.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rs)),this}closestPointToPoint(e,a){a.subVectors(e,this.origin);let n=a.dot(this.direction);return n<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let a=rs.subVectors(e,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(e):(rs.copy(this.origin).addScaledVector(this.direction,a),rs.distanceToSquared(e))}distanceSqToSegment(e,a,n,i){xv.copy(e).add(a).multiplyScalar(.5),qh.copy(a).sub(e).normalize(),cr.copy(this.origin).sub(xv);let s=e.distanceTo(a)*.5,r=-this.direction.dot(qh),o=cr.dot(this.direction),l=-cr.dot(qh),u=cr.lengthSq(),d=Math.abs(1-r*r),h,f,p,x;if(d>0)if(h=r*l-o,f=r*o-l,x=s*d,h>=0)if(f>=-x)if(f<=x){let _=1/d;h*=_,f*=_,p=h*(h+r*f+2*o)+f*(r*h+f+2*l)+u}else f=s,h=Math.max(0,-(r*f+o)),p=-h*h+f*(f+2*l)+u;else f=-s,h=Math.max(0,-(r*f+o)),p=-h*h+f*(f+2*l)+u;else f<=-x?(h=Math.max(0,-(-r*s+o)),f=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+u):f<=x?(h=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+u):(h=Math.max(0,-(r*s+o)),f=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+u);else f=r>0?-s:s,h=Math.max(0,-(r*f+o)),p=-h*h+f*(f+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(xv).addScaledVector(qh,f),p}intersectSphere(e,a){rs.subVectors(e.center,this.origin);let n=rs.dot(this.direction),i=rs.dot(rs)-n*n,s=e.radius*e.radius;if(i>s)return null;let r=Math.sqrt(s-i),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,a):this.at(o,a)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let a=e.normal.dot(this.direction);if(a===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/a;return n>=0?n:null}intersectPlane(e,a){let n=this.distanceToPlane(e);return n===null?null:this.at(n,a)}intersectsPlane(e){let a=e.distanceToPoint(this.origin);return a===0||e.normal.dot(this.direction)*a<0}intersectBox(e,a){let n,i,s,r,o,l,u=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,f=this.origin;return u>=0?(n=(e.min.x-f.x)*u,i=(e.max.x-f.x)*u):(n=(e.max.x-f.x)*u,i=(e.min.x-f.x)*u),d>=0?(s=(e.min.y-f.y)*d,r=(e.max.y-f.y)*d):(s=(e.max.y-f.y)*d,r=(e.min.y-f.y)*d),n>r||s>i||((s>n||isNaN(n))&&(n=s),(r<i||isNaN(i))&&(i=r),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||o>i)||((o>n||n!==n)&&(n=o),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,a)}intersectsBox(e){return this.intersectBox(e,rs)!==null}intersectTriangle(e,a,n,i,s){vv.subVectors(a,e),Xh.subVectors(n,e),yv.crossVectors(vv,Xh);let r=this.direction.dot(yv),o;if(r>0){if(i)return null;o=1}else if(r<0)o=-1,r=-r;else return null;cr.subVectors(this.origin,e);let l=o*this.direction.dot(Xh.crossVectors(cr,Xh));if(l<0)return null;let u=o*this.direction.dot(vv.cross(cr));if(u<0||l+u>r)return null;let d=-o*cr.dot(yv);return d<0?null:this.at(d/r,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kt=class t{constructor(e,a,n,i,s,r,o,l,u,d,h,f,p,x,_,m){t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,a,n,i,s,r,o,l,u,d,h,f,p,x,_,m)}set(e,a,n,i,s,r,o,l,u,d,h,f,p,x,_,m){let c=this.elements;return c[0]=e,c[4]=a,c[8]=n,c[12]=i,c[1]=s,c[5]=r,c[9]=o,c[13]=l,c[2]=u,c[6]=d,c[10]=h,c[14]=f,c[3]=p,c[7]=x,c[11]=_,c[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t().fromArray(this.elements)}copy(e){let a=this.elements,n=e.elements;return a[0]=n[0],a[1]=n[1],a[2]=n[2],a[3]=n[3],a[4]=n[4],a[5]=n[5],a[6]=n[6],a[7]=n[7],a[8]=n[8],a[9]=n[9],a[10]=n[10],a[11]=n[11],a[12]=n[12],a[13]=n[13],a[14]=n[14],a[15]=n[15],this}copyPosition(e){let a=this.elements,n=e.elements;return a[12]=n[12],a[13]=n[13],a[14]=n[14],this}setFromMatrix3(e){let a=e.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(e,a,n){return e.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,a,n){return this.set(e.x,a.x,n.x,0,e.y,a.y,n.y,0,e.z,a.z,n.z,0,0,0,0,1),this}extractRotation(e){let a=this.elements,n=e.elements,i=1/Ol.setFromMatrixColumn(e,0).length(),s=1/Ol.setFromMatrixColumn(e,1).length(),r=1/Ol.setFromMatrixColumn(e,2).length();return a[0]=n[0]*i,a[1]=n[1]*i,a[2]=n[2]*i,a[3]=0,a[4]=n[4]*s,a[5]=n[5]*s,a[6]=n[6]*s,a[7]=0,a[8]=n[8]*r,a[9]=n[9]*r,a[10]=n[10]*r,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(e){let a=this.elements,n=e.x,i=e.y,s=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(i),u=Math.sin(i),d=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=r*d,p=r*h,x=o*d,_=o*h;a[0]=l*d,a[4]=-l*h,a[8]=u,a[1]=p+x*u,a[5]=f-_*u,a[9]=-o*l,a[2]=_-f*u,a[6]=x+p*u,a[10]=r*l}else if(e.order==="YXZ"){let f=l*d,p=l*h,x=u*d,_=u*h;a[0]=f+_*o,a[4]=x*o-p,a[8]=r*u,a[1]=r*h,a[5]=r*d,a[9]=-o,a[2]=p*o-x,a[6]=_+f*o,a[10]=r*l}else if(e.order==="ZXY"){let f=l*d,p=l*h,x=u*d,_=u*h;a[0]=f-_*o,a[4]=-r*h,a[8]=x+p*o,a[1]=p+x*o,a[5]=r*d,a[9]=_-f*o,a[2]=-r*u,a[6]=o,a[10]=r*l}else if(e.order==="ZYX"){let f=r*d,p=r*h,x=o*d,_=o*h;a[0]=l*d,a[4]=x*u-p,a[8]=f*u+_,a[1]=l*h,a[5]=_*u+f,a[9]=p*u-x,a[2]=-u,a[6]=o*l,a[10]=r*l}else if(e.order==="YZX"){let f=r*l,p=r*u,x=o*l,_=o*u;a[0]=l*d,a[4]=_-f*h,a[8]=x*h+p,a[1]=h,a[5]=r*d,a[9]=-o*d,a[2]=-u*d,a[6]=p*h+x,a[10]=f-_*h}else if(e.order==="XZY"){let f=r*l,p=r*u,x=o*l,_=o*u;a[0]=l*d,a[4]=-h,a[8]=u*d,a[1]=f*h+_,a[5]=r*d,a[9]=p*h-x,a[2]=x*h-p,a[6]=o*d,a[10]=_*h+f}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(e){return this.compose(e3,e,t3)}lookAt(e,a,n){let i=this.elements;return Ln.subVectors(e,a),Ln.lengthSq()===0&&(Ln.z=1),Ln.normalize(),dr.crossVectors(n,Ln),dr.lengthSq()===0&&(Math.abs(n.z)===1?Ln.x+=1e-4:Ln.z+=1e-4,Ln.normalize(),dr.crossVectors(n,Ln)),dr.normalize(),Wh.crossVectors(Ln,dr),i[0]=dr.x,i[4]=Wh.x,i[8]=Ln.x,i[1]=dr.y,i[5]=Wh.y,i[9]=Ln.y,i[2]=dr.z,i[6]=Wh.z,i[10]=Ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){let n=e.elements,i=a.elements,s=this.elements,r=n[0],o=n[4],l=n[8],u=n[12],d=n[1],h=n[5],f=n[9],p=n[13],x=n[2],_=n[6],m=n[10],c=n[14],g=n[3],v=n[7],y=n[11],C=n[15],L=i[0],A=i[4],P=i[8],w=i[12],S=i[1],E=i[5],U=i[9],te=i[13],le=i[2],W=i[6],ne=i[10],ge=i[14],Y=i[3],de=i[7],ie=i[11],Le=i[15];return s[0]=r*L+o*S+l*le+u*Y,s[4]=r*A+o*E+l*W+u*de,s[8]=r*P+o*U+l*ne+u*ie,s[12]=r*w+o*te+l*ge+u*Le,s[1]=d*L+h*S+f*le+p*Y,s[5]=d*A+h*E+f*W+p*de,s[9]=d*P+h*U+f*ne+p*ie,s[13]=d*w+h*te+f*ge+p*Le,s[2]=x*L+_*S+m*le+c*Y,s[6]=x*A+_*E+m*W+c*de,s[10]=x*P+_*U+m*ne+c*ie,s[14]=x*w+_*te+m*ge+c*Le,s[3]=g*L+v*S+y*le+C*Y,s[7]=g*A+v*E+y*W+C*de,s[11]=g*P+v*U+y*ne+C*ie,s[15]=g*w+v*te+y*ge+C*Le,this}multiplyScalar(e){let a=this.elements;return a[0]*=e,a[4]*=e,a[8]*=e,a[12]*=e,a[1]*=e,a[5]*=e,a[9]*=e,a[13]*=e,a[2]*=e,a[6]*=e,a[10]*=e,a[14]*=e,a[3]*=e,a[7]*=e,a[11]*=e,a[15]*=e,this}determinant(){let e=this.elements,a=e[0],n=e[4],i=e[8],s=e[12],r=e[1],o=e[5],l=e[9],u=e[13],d=e[2],h=e[6],f=e[10],p=e[14],x=e[3],_=e[7],m=e[11],c=e[15];return x*(+s*l*h-i*u*h-s*o*f+n*u*f+i*o*p-n*l*p)+_*(+a*l*p-a*u*f+s*r*f-i*r*p+i*u*d-s*l*d)+m*(+a*u*h-a*o*p-s*r*h+n*r*p+s*o*d-n*u*d)+c*(-i*o*d-a*l*h+a*o*f+i*r*h-n*r*f+n*l*d)}transpose(){let e=this.elements,a;return a=e[1],e[1]=e[4],e[4]=a,a=e[2],e[2]=e[8],e[8]=a,a=e[6],e[6]=e[9],e[9]=a,a=e[3],e[3]=e[12],e[12]=a,a=e[7],e[7]=e[13],e[13]=a,a=e[11],e[11]=e[14],e[14]=a,this}setPosition(e,a,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=a,i[14]=n),this}invert(){let e=this.elements,a=e[0],n=e[1],i=e[2],s=e[3],r=e[4],o=e[5],l=e[6],u=e[7],d=e[8],h=e[9],f=e[10],p=e[11],x=e[12],_=e[13],m=e[14],c=e[15],g=h*m*u-_*f*u+_*l*p-o*m*p-h*l*c+o*f*c,v=x*f*u-d*m*u-x*l*p+r*m*p+d*l*c-r*f*c,y=d*_*u-x*h*u+x*o*p-r*_*p-d*o*c+r*h*c,C=x*h*l-d*_*l-x*o*f+r*_*f+d*o*m-r*h*m,L=a*g+n*v+i*y+s*C;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/L;return e[0]=g*A,e[1]=(_*f*s-h*m*s-_*i*p+n*m*p+h*i*c-n*f*c)*A,e[2]=(o*m*s-_*l*s+_*i*u-n*m*u-o*i*c+n*l*c)*A,e[3]=(h*l*s-o*f*s-h*i*u+n*f*u+o*i*p-n*l*p)*A,e[4]=v*A,e[5]=(d*m*s-x*f*s+x*i*p-a*m*p-d*i*c+a*f*c)*A,e[6]=(x*l*s-r*m*s-x*i*u+a*m*u+r*i*c-a*l*c)*A,e[7]=(r*f*s-d*l*s+d*i*u-a*f*u-r*i*p+a*l*p)*A,e[8]=y*A,e[9]=(x*h*s-d*_*s-x*n*p+a*_*p+d*n*c-a*h*c)*A,e[10]=(r*_*s-x*o*s+x*n*u-a*_*u-r*n*c+a*o*c)*A,e[11]=(d*o*s-r*h*s-d*n*u+a*h*u+r*n*p-a*o*p)*A,e[12]=C*A,e[13]=(d*_*i-x*h*i+x*n*f-a*_*f-d*n*m+a*h*m)*A,e[14]=(x*o*i-r*_*i-x*n*l+a*_*l+r*n*m-a*o*m)*A,e[15]=(r*h*i-d*o*i+d*n*l-a*h*l-r*n*f+a*o*f)*A,this}scale(e){let a=this.elements,n=e.x,i=e.y,s=e.z;return a[0]*=n,a[4]*=i,a[8]*=s,a[1]*=n,a[5]*=i,a[9]*=s,a[2]*=n,a[6]*=i,a[10]*=s,a[3]*=n,a[7]*=i,a[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,a=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(a,n,i))}makeTranslation(e,a,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,a,0,0,1,n,0,0,0,1),this}makeRotationX(e){let a=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,a,-n,0,0,n,a,0,0,0,0,1),this}makeRotationY(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,0,n,0,0,1,0,0,-n,0,a,0,0,0,0,1),this}makeRotationZ(e){let a=Math.cos(e),n=Math.sin(e);return this.set(a,-n,0,0,n,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,a){let n=Math.cos(a),i=Math.sin(a),s=1-n,r=e.x,o=e.y,l=e.z,u=s*r,d=s*o;return this.set(u*r+n,u*o-i*l,u*l+i*o,0,u*o+i*l,d*o+n,d*l-i*r,0,u*l-i*o,d*l+i*r,s*l*l+n,0,0,0,0,1),this}makeScale(e,a,n){return this.set(e,0,0,0,0,a,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,a,n,i,s,r){return this.set(1,n,s,0,e,1,r,0,a,i,1,0,0,0,0,1),this}compose(e,a,n){let i=this.elements,s=a._x,r=a._y,o=a._z,l=a._w,u=s+s,d=r+r,h=o+o,f=s*u,p=s*d,x=s*h,_=r*d,m=r*h,c=o*h,g=l*u,v=l*d,y=l*h,C=n.x,L=n.y,A=n.z;return i[0]=(1-(_+c))*C,i[1]=(p+y)*C,i[2]=(x-v)*C,i[3]=0,i[4]=(p-y)*L,i[5]=(1-(f+c))*L,i[6]=(m+g)*L,i[7]=0,i[8]=(x+v)*A,i[9]=(m-g)*A,i[10]=(1-(f+_))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,a,n){let i=this.elements,s=Ol.set(i[0],i[1],i[2]).length(),r=Ol.set(i[4],i[5],i[6]).length(),o=Ol.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],ei.copy(this);let u=1/s,d=1/r,h=1/o;return ei.elements[0]*=u,ei.elements[1]*=u,ei.elements[2]*=u,ei.elements[4]*=d,ei.elements[5]*=d,ei.elements[6]*=d,ei.elements[8]*=h,ei.elements[9]*=h,ei.elements[10]*=h,a.setFromRotationMatrix(ei),n.x=s,n.y=r,n.z=o,this}makePerspective(e,a,n,i,s,r,o=ai,l=!1){let u=this.elements,d=2*s/(a-e),h=2*s/(n-i),f=(a+e)/(a-e),p=(n+i)/(n-i),x,_;if(l)x=s/(r-s),_=r*s/(r-s);else if(o===ai)x=-(r+s)/(r-s),_=-2*r*s/(r-s);else if(o===Zc)x=-r/(r-s),_=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=d,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=h,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=x,u[14]=_,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,a,n,i,s,r,o=ai,l=!1){let u=this.elements,d=2/(a-e),h=2/(n-i),f=-(a+e)/(a-e),p=-(n+i)/(n-i),x,_;if(l)x=1/(r-s),_=r/(r-s);else if(o===ai)x=-2/(r-s),_=-(r+s)/(r-s);else if(o===Zc)x=-1/(r-s),_=-s/(r-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=d,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=h,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=x,u[14]=_,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let a=this.elements,n=e.elements;for(let i=0;i<16;i++)if(a[i]!==n[i])return!1;return!0}fromArray(e,a=0){for(let n=0;n<16;n++)this.elements[n]=e[n+a];return this}toArray(e=[],a=0){let n=this.elements;return e[a]=n[0],e[a+1]=n[1],e[a+2]=n[2],e[a+3]=n[3],e[a+4]=n[4],e[a+5]=n[5],e[a+6]=n[6],e[a+7]=n[7],e[a+8]=n[8],e[a+9]=n[9],e[a+10]=n[10],e[a+11]=n[11],e[a+12]=n[12],e[a+13]=n[13],e[a+14]=n[14],e[a+15]=n[15],e}},Ol=new ee,ei=new Kt,e3=new ee(0,0,0),t3=new ee(1,1,1),dr=new ee,Wh=new ee,Ln=new ee,AC=new Kt,EC=new ps,Hn=class t{constructor(e=0,a=0,n=0,i=t.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=a,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,a,n,i=this._order){return this._x=e,this._y=a,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,a=this._order,n=!0){let i=e.elements,s=i[0],r=i[4],o=i[8],l=i[1],u=i[5],d=i[9],h=i[2],f=i[6],p=i[10];switch(a){case"XYZ":this._y=Math.asin(mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(mt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-mt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-mt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,a,n){return AC.makeRotationFromQuaternion(e),this.setFromRotationMatrix(AC,a,n)}setFromVector3(e,a=this._order){return this.set(e.x,e.y,e.z,a)}reorder(e){return EC.setFromEuler(this),this.setFromQuaternion(EC,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var Qc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},a3=0,IC=new ee,Bl=new ps,os=new Kt,Yh=new ee,Hc=new ee,n3=new ee,i3=new ps,RC=new ee(1,0,0),DC=new ee(0,1,0),PC=new ee(0,0,1),UC={type:"added"},s3={type:"removed"},Fl={type:"childadded",child:null},_v={type:"childremoved",child:null},Oa=class t extends hs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:a3++}),this.uuid=Md(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=t.DEFAULT_UP.clone();let e=new ee,a=new Hn,n=new ps,i=new ee(1,1,1);function s(){n.setFromEuler(a,!1)}function r(){a.setFromQuaternion(n,void 0,!1)}a._onChange(s),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Kt},normalMatrix:{value:new st}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,a){this.quaternion.setFromAxisAngle(e,a)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,a){return Bl.setFromAxisAngle(e,a),this.quaternion.multiply(Bl),this}rotateOnWorldAxis(e,a){return Bl.setFromAxisAngle(e,a),this.quaternion.premultiply(Bl),this}rotateX(e){return this.rotateOnAxis(RC,e)}rotateY(e){return this.rotateOnAxis(DC,e)}rotateZ(e){return this.rotateOnAxis(PC,e)}translateOnAxis(e,a){return IC.copy(e).applyQuaternion(this.quaternion),this.position.add(IC.multiplyScalar(a)),this}translateX(e){return this.translateOnAxis(RC,e)}translateY(e){return this.translateOnAxis(DC,e)}translateZ(e){return this.translateOnAxis(PC,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(e,a,n){e.isVector3?Yh.copy(e):Yh.set(e,a,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Hc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(Hc,Yh,this.up):os.lookAt(Yh,Hc,this.up),this.quaternion.setFromRotationMatrix(os),i&&(os.extractRotation(i.matrixWorld),Bl.setFromRotationMatrix(os),this.quaternion.premultiply(Bl.invert()))}add(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(UC),Fl.child=e,this.dispatchEvent(Fl),Fl.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let a=this.children.indexOf(e);return a!==-1&&(e.parent=null,this.children.splice(a,1),e.dispatchEvent(s3),_v.child=e,this.dispatchEvent(_v),_v.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),os.multiply(e.parent.matrixWorld)),e.applyMatrix4(os),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(UC),Fl.child=e,this.dispatchEvent(Fl),Fl.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,a){if(this[e]===a)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,a);if(r!==void 0)return r}}getObjectsByProperty(e,a,n=[]){this[e]===a&&n.push(this);let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].getObjectsByProperty(e,a,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hc,e,n3),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hc,i3,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let a=this.matrixWorld.elements;return e.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(e){e(this);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].traverseVisible(e)}traverseAncestors(e){let a=this.parent;a!==null&&(e(a),a.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let a=this.children;for(let n=0,i=a.length;n<i;n++)a[n].updateMatrixWorld(e)}updateWorldMatrix(e,a){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){let i=this.children;for(let s=0,r=i.length;s<r;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){let a=e===void 0||typeof e=="string",n={};a&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,d=l.length;u<d;u++){let h=l[u];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(s(e.materials,this.material[l]));i.material=o}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(s(e.animations,l))}}if(a){let o=r(e.geometries),l=r(e.materials),u=r(e.textures),d=r(e.images),h=r(e.shapes),f=r(e.skeletons),p=r(e.animations),x=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=i,n;function r(o){let l=[];for(let u in o){let d=o[u];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,a=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),a===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};Oa.DEFAULT_UP=new ee(0,1,0);Oa.DEFAULT_MATRIX_AUTO_UPDATE=!0;Oa.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=new ee,ls=new ee,bv=new ee,us=new ee,zl=new ee,kl=new ee,NC=new ee,Sv=new ee,Mv=new ee,wv=new ee,Cv=new Rt,Tv=new Rt,Lv=new Rt,pr=class t{constructor(e=new ee,a=new ee,n=new ee){this.a=e,this.b=a,this.c=n}static getNormal(e,a,n,i){i.subVectors(n,a),ti.subVectors(e,a),i.cross(ti);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,a,n,i,s){ti.subVectors(i,a),ls.subVectors(n,a),bv.subVectors(e,a);let r=ti.dot(ti),o=ti.dot(ls),l=ti.dot(bv),u=ls.dot(ls),d=ls.dot(bv),h=r*u-o*o;if(h===0)return s.set(0,0,0),null;let f=1/h,p=(u*l-o*d)*f,x=(r*d-o*l)*f;return s.set(1-p-x,x,p)}static containsPoint(e,a,n,i){return this.getBarycoord(e,a,n,i,us)===null?!1:us.x>=0&&us.y>=0&&us.x+us.y<=1}static getInterpolation(e,a,n,i,s,r,o,l){return this.getBarycoord(e,a,n,i,us)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,us.x),l.addScaledVector(r,us.y),l.addScaledVector(o,us.z),l)}static getInterpolatedAttribute(e,a,n,i,s,r){return Cv.setScalar(0),Tv.setScalar(0),Lv.setScalar(0),Cv.fromBufferAttribute(e,a),Tv.fromBufferAttribute(e,n),Lv.fromBufferAttribute(e,i),r.setScalar(0),r.addScaledVector(Cv,s.x),r.addScaledVector(Tv,s.y),r.addScaledVector(Lv,s.z),r}static isFrontFacing(e,a,n,i){return ti.subVectors(n,a),ls.subVectors(e,a),ti.cross(ls).dot(i)<0}set(e,a,n){return this.a.copy(e),this.b.copy(a),this.c.copy(n),this}setFromPointsAndIndices(e,a,n,i){return this.a.copy(e[a]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,a,n,i){return this.a.fromBufferAttribute(e,a),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ti.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),ti.cross(ls).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return t.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,a){return t.getBarycoord(e,this.a,this.b,this.c,a)}getInterpolation(e,a,n,i,s){return t.getInterpolation(e,this.a,this.b,this.c,a,n,i,s)}containsPoint(e){return t.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return t.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,a){let n=this.a,i=this.b,s=this.c,r,o;zl.subVectors(i,n),kl.subVectors(s,n),Sv.subVectors(e,n);let l=zl.dot(Sv),u=kl.dot(Sv);if(l<=0&&u<=0)return a.copy(n);Mv.subVectors(e,i);let d=zl.dot(Mv),h=kl.dot(Mv);if(d>=0&&h<=d)return a.copy(i);let f=l*h-d*u;if(f<=0&&l>=0&&d<=0)return r=l/(l-d),a.copy(n).addScaledVector(zl,r);wv.subVectors(e,s);let p=zl.dot(wv),x=kl.dot(wv);if(x>=0&&p<=x)return a.copy(s);let _=p*u-l*x;if(_<=0&&u>=0&&x<=0)return o=u/(u-x),a.copy(n).addScaledVector(kl,o);let m=d*x-p*h;if(m<=0&&h-d>=0&&p-x>=0)return NC.subVectors(s,i),o=(h-d)/(h-d+(p-x)),a.copy(i).addScaledVector(NC,o);let c=1/(m+_+f);return r=_*c,o=f*c,a.copy(n).addScaledVector(zl,r).addScaledVector(kl,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},UT={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fr={h:0,s:0,l:0},Zh={h:0,s:0,l:0};function Av(t,e,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?t+(e-t)*6*a:a<1/2?e:a<2/3?t+(e-t)*6*(2/3-a):t}var nt=class{constructor(e,a,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,a,n)}set(e,a,n){if(a===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,a,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,a=ja){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,a),this}setRGB(e,a,n,i=yt.workingColorSpace){return this.r=e,this.g=a,this.b=n,yt.colorSpaceToWorking(this,i),this}setHSL(e,a,n,i=yt.workingColorSpace){if(e=KR(e,1),a=mt(a,0,1),n=mt(n,0,1),a===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+a):n+a-n*a,r=2*n-s;this.r=Av(r,s,e+1/3),this.g=Av(r,s,e),this.b=Av(r,s,e-1/3)}return yt.colorSpaceToWorking(this,i),this}setStyle(e,a=ja){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,r=i[1],o=i[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,a);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,a);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,a);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=i[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,a);if(r===6)return this.setHex(parseInt(s,16),a);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,a);return this}setColorName(e,a=ja){let n=UT[e.toLowerCase()];return n!==void 0?this.setHex(n,a):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ds(e.r),this.g=ds(e.g),this.b=ds(e.b),this}copyLinearToSRGB(e){return this.r=Xl(e.r),this.g=Xl(e.g),this.b=Xl(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ja){return yt.workingToColorSpace(qa.copy(this),e),Math.round(mt(qa.r*255,0,255))*65536+Math.round(mt(qa.g*255,0,255))*256+Math.round(mt(qa.b*255,0,255))}getHexString(e=ja){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,a=yt.workingColorSpace){yt.workingToColorSpace(qa.copy(this),a);let n=qa.r,i=qa.g,s=qa.b,r=Math.max(n,i,s),o=Math.min(n,i,s),l,u,d=(o+r)/2;if(o===r)l=0,u=0;else{let h=r-o;switch(u=d<=.5?h/(r+o):h/(2-r-o),r){case n:l=(i-s)/h+(i<s?6:0);break;case i:l=(s-n)/h+2;break;case s:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=u,e.l=d,e}getRGB(e,a=yt.workingColorSpace){return yt.workingToColorSpace(qa.copy(this),a),e.r=qa.r,e.g=qa.g,e.b=qa.b,e}getStyle(e=ja){yt.workingToColorSpace(qa.copy(this),e);let a=qa.r,n=qa.g,i=qa.b;return e!==ja?`color(${e} ${a.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,a,n){return this.getHSL(fr),this.setHSL(fr.h+e,fr.s+a,fr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,a){return this.r=e.r+a.r,this.g=e.g+a.g,this.b=e.b+a.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,a){return this.r+=(e.r-this.r)*a,this.g+=(e.g-this.g)*a,this.b+=(e.b-this.b)*a,this}lerpColors(e,a,n){return this.r=e.r+(a.r-e.r)*n,this.g=e.g+(a.g-e.g)*n,this.b=e.b+(a.b-e.b)*n,this}lerpHSL(e,a){this.getHSL(fr),e.getHSL(Zh);let n=cv(fr.h,Zh.h,a),i=cv(fr.s,Zh.s,a),s=cv(fr.l,Zh.l,a);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let a=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*a+s[3]*n+s[6]*i,this.g=s[1]*a+s[4]*n+s[7]*i,this.b=s[2]*a+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,a=0){return this.r=e[a],this.g=e[a+1],this.b=e[a+2],this}toArray(e=[],a=0){return e[a]=this.r,e[a+1]=this.g,e[a+2]=this.b,e}fromBufferAttribute(e,a){return this.r=e.getX(a),this.g=e.getY(a),this.b=e.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qa=new nt;nt.NAMES=UT;var r3=0,ms=class extends hs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:r3++}),this.uuid=Md(),this.name="",this.type="Material",this.blending=co,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=op,this.blendDst=lp,this.blendEquation=gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bv,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uo,this.stencilZFail=uo,this.stencilZPass=uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let a in e){let n=e[a];if(n===void 0){console.warn(`THREE.Material: parameter '${a}' has value of undefined.`);continue}let i=this[a];if(i===void 0){console.warn(`THREE.Material: '${a}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[a]=n}}toJSON(e){let a=e===void 0||typeof e=="string";a&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==co&&(n.blending=this.blending),this.side!==fs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==op&&(n.blendSrc=this.blendSrc),this.blendDst!==lp&&(n.blendDst=this.blendDst),this.blendEquation!==gr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==fo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bv&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==uo&&(n.stencilFail=this.stencilFail),this.stencilZFail!==uo&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==uo&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let r=[];for(let o in s){let l=s[o];delete l.metadata,r.push(l)}return r}if(a){let s=i(e.textures),r=i(e.images);s.length>0&&(n.textures=s),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let a=e.clippingPlanes,n=null;if(a!==null){let i=a.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=a[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},jc=class extends ms{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Hp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ha=new ee,Kh=new ct,o3=0,un=class{constructor(e,a,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:o3++}),this.name="",this.array=e,this.itemSize=a,this.count=e!==void 0?e.length/a:0,this.normalized=n,this.usage=Fv,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,a,n){e*=this.itemSize,n*=a.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=a.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let a=0,n=this.count;a<n;a++)Kh.fromBufferAttribute(this,a),Kh.applyMatrix3(e),this.setXY(a,Kh.x,Kh.y);else if(this.itemSize===3)for(let a=0,n=this.count;a<n;a++)ha.fromBufferAttribute(this,a),ha.applyMatrix3(e),this.setXYZ(a,ha.x,ha.y,ha.z);return this}applyMatrix4(e){for(let a=0,n=this.count;a<n;a++)ha.fromBufferAttribute(this,a),ha.applyMatrix4(e),this.setXYZ(a,ha.x,ha.y,ha.z);return this}applyNormalMatrix(e){for(let a=0,n=this.count;a<n;a++)ha.fromBufferAttribute(this,a),ha.applyNormalMatrix(e),this.setXYZ(a,ha.x,ha.y,ha.z);return this}transformDirection(e){for(let a=0,n=this.count;a<n;a++)ha.fromBufferAttribute(this,a),ha.transformDirection(e),this.setXYZ(a,ha.x,ha.y,ha.z);return this}set(e,a=0){return this.array.set(e,a),this}getComponent(e,a){let n=this.array[e*this.itemSize+a];return this.normalized&&(n=Fc(n,this.array)),n}setComponent(e,a,n){return this.normalized&&(n=ln(n,this.array)),this.array[e*this.itemSize+a]=n,this}getX(e){let a=this.array[e*this.itemSize];return this.normalized&&(a=Fc(a,this.array)),a}setX(e,a){return this.normalized&&(a=ln(a,this.array)),this.array[e*this.itemSize]=a,this}getY(e){let a=this.array[e*this.itemSize+1];return this.normalized&&(a=Fc(a,this.array)),a}setY(e,a){return this.normalized&&(a=ln(a,this.array)),this.array[e*this.itemSize+1]=a,this}getZ(e){let a=this.array[e*this.itemSize+2];return this.normalized&&(a=Fc(a,this.array)),a}setZ(e,a){return this.normalized&&(a=ln(a,this.array)),this.array[e*this.itemSize+2]=a,this}getW(e){let a=this.array[e*this.itemSize+3];return this.normalized&&(a=Fc(a,this.array)),a}setW(e,a){return this.normalized&&(a=ln(a,this.array)),this.array[e*this.itemSize+3]=a,this}setXY(e,a,n){return e*=this.itemSize,this.normalized&&(a=ln(a,this.array),n=ln(n,this.array)),this.array[e+0]=a,this.array[e+1]=n,this}setXYZ(e,a,n,i){return e*=this.itemSize,this.normalized&&(a=ln(a,this.array),n=ln(n,this.array),i=ln(i,this.array)),this.array[e+0]=a,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,a,n,i,s){return e*=this.itemSize,this.normalized&&(a=ln(a,this.array),n=ln(n,this.array),i=ln(i,this.array),s=ln(s,this.array)),this.array[e+0]=a,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fv&&(e.usage=this.usage),e}};var $c=class extends un{constructor(e,a,n){super(new Uint16Array(e),a,n)}};var ed=class extends un{constructor(e,a,n){super(new Uint32Array(e),a,n)}};var ra=class extends un{constructor(e,a,n){super(new Float32Array(e),a,n)}},l3=0,kn=new Kt,Ev=new Oa,Hl=new ee,An=new Di,Vc=new Di,Ta=new ee,Vn=class t extends hs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:l3++}),this.uuid=Md(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ny(e)?ed:$c)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,a){return this.attributes[e]=a,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,a,n=0){this.groups.push({start:e,count:a,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,a){this.drawRange.start=e,this.drawRange.count=a}applyMatrix4(e){let a=this.attributes.position;a!==void 0&&(a.applyMatrix4(e),a.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new st().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,a,n){return kn.makeTranslation(e,a,n),this.applyMatrix4(kn),this}scale(e,a,n){return kn.makeScale(e,a,n),this.applyMatrix4(kn),this}lookAt(e){return Ev.lookAt(e),Ev.updateMatrix(),this.applyMatrix4(Ev.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hl).negate(),this.translate(Hl.x,Hl.y,Hl.z),this}setFromPoints(e){let a=this.getAttribute("position");if(a===void 0){let n=[];for(let i=0,s=e.length;i<s;i++){let r=e[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ra(n,3))}else{let n=Math.min(e.length,a.count);for(let i=0;i<n;i++){let s=e[i];a.setXYZ(i,s.x,s.y,s.z||0)}e.length>a.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);let e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ee(-1/0,-1/0,-1/0),new ee(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),a)for(let n=0,i=a.length;n<i;n++){let s=a[n];An.setFromBufferAttribute(s),this.morphTargetsRelative?(Ta.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(Ta),Ta.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Ta)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xr);let e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ee,1/0);return}if(e){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(e),a)for(let s=0,r=a.length;s<r;s++){let o=a[s];Vc.setFromBufferAttribute(o),this.morphTargetsRelative?(Ta.addVectors(An.min,Vc.min),An.expandByPoint(Ta),Ta.addVectors(An.max,Vc.max),An.expandByPoint(Ta)):(An.expandByPoint(Vc.min),An.expandByPoint(Vc.max))}An.getCenter(n);let i=0;for(let s=0,r=e.count;s<r;s++)Ta.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Ta));if(a)for(let s=0,r=a.length;s<r;s++){let o=a[s],l=this.morphTargetsRelative;for(let u=0,d=o.count;u<d;u++)Ta.fromBufferAttribute(o,u),l&&(Hl.fromBufferAttribute(e,u),Ta.add(Hl)),i=Math.max(i,n.distanceToSquared(Ta))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,a=this.attributes;if(e===null||a.position===void 0||a.normal===void 0||a.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=a.position,i=a.normal,s=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*n.count),4));let r=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new ee,l[P]=new ee;let u=new ee,d=new ee,h=new ee,f=new ct,p=new ct,x=new ct,_=new ee,m=new ee;function c(P,w,S){u.fromBufferAttribute(n,P),d.fromBufferAttribute(n,w),h.fromBufferAttribute(n,S),f.fromBufferAttribute(s,P),p.fromBufferAttribute(s,w),x.fromBufferAttribute(s,S),d.sub(u),h.sub(u),p.sub(f),x.sub(f);let E=1/(p.x*x.y-x.x*p.y);isFinite(E)&&(_.copy(d).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(E),m.copy(h).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(E),o[P].add(_),o[w].add(_),o[S].add(_),l[P].add(m),l[w].add(m),l[S].add(m))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let P=0,w=g.length;P<w;++P){let S=g[P],E=S.start,U=S.count;for(let te=E,le=E+U;te<le;te+=3)c(e.getX(te+0),e.getX(te+1),e.getX(te+2))}let v=new ee,y=new ee,C=new ee,L=new ee;function A(P){C.fromBufferAttribute(i,P),L.copy(C);let w=o[P];v.copy(w),v.sub(C.multiplyScalar(C.dot(w))).normalize(),y.crossVectors(L,w);let E=y.dot(l[P])<0?-1:1;r.setXYZW(P,v.x,v.y,v.z,E)}for(let P=0,w=g.length;P<w;++P){let S=g[P],E=S.start,U=S.count;for(let te=E,le=E+U;te<le;te+=3)A(e.getX(te+0)),A(e.getX(te+1)),A(e.getX(te+2))}}computeVertexNormals(){let e=this.index,a=this.getAttribute("position");if(a!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new un(new Float32Array(a.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let i=new ee,s=new ee,r=new ee,o=new ee,l=new ee,u=new ee,d=new ee,h=new ee;if(e)for(let f=0,p=e.count;f<p;f+=3){let x=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(a,x),s.fromBufferAttribute(a,_),r.fromBufferAttribute(a,m),d.subVectors(r,s),h.subVectors(i,s),d.cross(h),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),u.fromBufferAttribute(n,m),o.add(d),l.add(d),u.add(d),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,u.x,u.y,u.z)}else for(let f=0,p=a.count;f<p;f+=3)i.fromBufferAttribute(a,f+0),s.fromBufferAttribute(a,f+1),r.fromBufferAttribute(a,f+2),d.subVectors(r,s),h.subVectors(i,s),d.cross(h),n.setXYZ(f+0,d.x,d.y,d.z),n.setXYZ(f+1,d.x,d.y,d.z),n.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let a=0,n=e.count;a<n;a++)Ta.fromBufferAttribute(e,a),Ta.normalize(),e.setXYZ(a,Ta.x,Ta.y,Ta.z)}toNonIndexed(){function e(o,l){let u=o.array,d=o.itemSize,h=o.normalized,f=new u.constructor(l.length*d),p=0,x=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*d;for(let c=0;c<d;c++)f[x++]=u[p++]}return new un(f,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let a=new t,n=this.index.array,i=this.attributes;for(let o in i){let l=i[o],u=e(l,n);a.setAttribute(o,u)}let s=this.morphAttributes;for(let o in s){let l=[],u=s[o];for(let d=0,h=u.length;d<h;d++){let f=u[d],p=e(f,n);l.push(p)}a.morphAttributes[o]=l}a.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let u=r[o];a.addGroup(u.start,u.count,u.materialIndex)}return a}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let a=this.index;a!==null&&(e.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});let n=this.attributes;for(let l in n){let u=n[l];e.data.attributes[l]=u.toJSON(e.data)}let i={},s=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],d=[];for(let h=0,f=u.length;h<f;h++){let p=u[h];d.push(p.toJSON(e.data))}d.length>0&&(i[l]=d,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let a={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let u in i){let d=i[u];this.setAttribute(u,d.clone(a))}let s=e.morphAttributes;for(let u in s){let d=[],h=s[u];for(let f=0,p=h.length;f<p;f++)d.push(h[f].clone(a));this.morphAttributes[u]=d}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let u=0,d=r.length;u<d;u++){let h=r[u];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},OC=new Kt,oo=new gp,Jh=new xr,BC=new ee,Qh=new ee,jh=new ee,$h=new ee,Iv=new ee,ep=new ee,FC=new ee,tp=new ee,Nt=class extends Oa{constructor(e=new Vn,a=new jc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,a){return super.copy(e,a),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let a=this.geometry.morphAttributes,n=Object.keys(a);if(n.length>0){let i=a[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=i.length;s<r;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,a){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,r=n.morphTargetsRelative;a.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(s&&o){ep.set(0,0,0);for(let l=0,u=s.length;l<u;l++){let d=o[l],h=s[l];d!==0&&(Iv.fromBufferAttribute(h,e),r?ep.addScaledVector(Iv,d):ep.addScaledVector(Iv.sub(a),d))}a.add(ep)}return a}raycast(e,a){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Jh.copy(n.boundingSphere),Jh.applyMatrix4(s),oo.copy(e.ray).recast(e.near),!(Jh.containsPoint(oo.origin)===!1&&(oo.intersectSphere(Jh,BC)===null||oo.origin.distanceToSquared(BC)>(e.far-e.near)**2))&&(OC.copy(s).invert(),oo.copy(e.ray).applyMatrix4(OC),!(n.boundingBox!==null&&oo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,a,oo)))}_computeIntersections(e,a,n){let i,s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,u=s.attributes.uv,d=s.attributes.uv1,h=s.attributes.normal,f=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(r))for(let x=0,_=f.length;x<_;x++){let m=f[x],c=r[m.materialIndex],g=Math.max(m.start,p.start),v=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=g,C=v;y<C;y+=3){let L=o.getX(y),A=o.getX(y+1),P=o.getX(y+2);i=ap(this,c,e,n,u,d,h,L,A,P),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,a.push(i))}}else{let x=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=x,c=_;m<c;m+=3){let g=o.getX(m),v=o.getX(m+1),y=o.getX(m+2);i=ap(this,r,e,n,u,d,h,g,v,y),i&&(i.faceIndex=Math.floor(m/3),a.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let x=0,_=f.length;x<_;x++){let m=f[x],c=r[m.materialIndex],g=Math.max(m.start,p.start),v=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=g,C=v;y<C;y+=3){let L=y,A=y+1,P=y+2;i=ap(this,c,e,n,u,d,h,L,A,P),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,a.push(i))}}else{let x=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=x,c=_;m<c;m+=3){let g=m,v=m+1,y=m+2;i=ap(this,r,e,n,u,d,h,g,v,y),i&&(i.faceIndex=Math.floor(m/3),a.push(i))}}}};function u3(t,e,a,n,i,s,r,o){let l;if(e.side===Ba?l=n.intersectTriangle(r,s,i,!0,o):l=n.intersectTriangle(i,s,r,e.side===fs,o),l===null)return null;tp.copy(o),tp.applyMatrix4(t.matrixWorld);let u=a.ray.origin.distanceTo(tp);return u<a.near||u>a.far?null:{distance:u,point:tp.clone(),object:t}}function ap(t,e,a,n,i,s,r,o,l,u){t.getVertexPosition(o,Qh),t.getVertexPosition(l,jh),t.getVertexPosition(u,$h);let d=u3(t,e,a,n,Qh,jh,$h,FC);if(d){let h=new ee;pr.getBarycoord(FC,Qh,jh,$h,h),i&&(d.uv=pr.getInterpolatedAttribute(i,o,l,u,h,new ct)),s&&(d.uv1=pr.getInterpolatedAttribute(s,o,l,u,h,new ct)),r&&(d.normal=pr.getInterpolatedAttribute(r,o,l,u,h,new ee),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let f={a:o,b:l,c:u,normal:new ee,materialIndex:0};pr.getNormal(Qh,jh,$h,f.normal),d.face=f,d.barycoord=h}return d}var vr=class t extends Vn{constructor(e=1,a=1,n=1,i=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:a,depth:n,widthSegments:i,heightSegments:s,depthSegments:r};let o=this;i=Math.floor(i),s=Math.floor(s),r=Math.floor(r);let l=[],u=[],d=[],h=[],f=0,p=0;x("z","y","x",-1,-1,n,a,e,r,s,0),x("z","y","x",1,-1,n,a,-e,r,s,1),x("x","z","y",1,1,e,n,a,i,r,2),x("x","z","y",1,-1,e,n,-a,i,r,3),x("x","y","z",1,-1,e,a,n,i,s,4),x("x","y","z",-1,-1,e,a,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new ra(u,3)),this.setAttribute("normal",new ra(d,3)),this.setAttribute("uv",new ra(h,2));function x(_,m,c,g,v,y,C,L,A,P,w){let S=y/A,E=C/P,U=y/2,te=C/2,le=L/2,W=A+1,ne=P+1,ge=0,Y=0,de=new ee;for(let ie=0;ie<ne;ie++){let Le=ie*E-te;for(let xe=0;xe<W;xe++){let Re=xe*S-U;de[_]=Re*g,de[m]=Le*v,de[c]=le,u.push(de.x,de.y,de.z),de[_]=0,de[m]=0,de[c]=L>0?1:-1,d.push(de.x,de.y,de.z),h.push(xe/A),h.push(1-ie/P),ge+=1}}for(let ie=0;ie<P;ie++)for(let Le=0;Le<A;Le++){let xe=f+Le+W*ie,Re=f+Le+W*(ie+1),ve=f+(Le+1)+W*(ie+1),me=f+(Le+1)+W*ie;l.push(xe,Re,me),l.push(Re,ve,me),Y+=6}o.addGroup(p,Y,w),p+=Y,f+=ge}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function vo(t){let e={};for(let a in t){e[a]={};for(let n in t[a]){let i=t[a][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[a][n]=null):e[a][n]=i.clone():Array.isArray(i)?e[a][n]=i.slice():e[a][n]=i}}return e}function Xa(t){let e={};for(let a=0;a<t.length;a++){let n=vo(t[a]);for(let i in n)e[i]=n[i]}return e}function c3(t){let e=[];for(let a=0;a<t.length;a++)e.push(t[a].clone());return e}function iy(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}var NT={clone:vo,merge:Xa},d3=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f3=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ii=class extends ms{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d3,this.fragmentShader=f3,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vo(e.uniforms),this.uniformsGroups=c3(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let a=super.toJSON(e);a.glslVersion=this.glslVersion,a.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?a.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?a.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?a.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?a.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?a.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?a.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?a.uniforms[i]={type:"m4",value:r.toArray()}:a.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(a.extensions=n),a}},td=class extends Oa{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,a){return super.copy(e,a),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,a){super.updateWorldMatrix(e,a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hr=new ee,zC=new ct,kC=new ct,Na=class extends td{constructor(e=50,a=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let a=.5*this.getFilmHeight()/e;this.fov=fp*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(uv*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fp*2*Math.atan(Math.tan(uv*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,a,n){hr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(hr.x,hr.y).multiplyScalar(-e/hr.z),hr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hr.x,hr.y).multiplyScalar(-e/hr.z)}getViewSize(e,a){return this.getViewBounds(e,zC,kC),a.subVectors(kC,zC)}setViewOffset(e,a,n,i,s,r){this.aspect=e/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,a=e*Math.tan(uv*.5*this.fov)/this.zoom,n=2*a,i=this.aspect*n,s=-.5*i,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,u=r.fullHeight;s+=r.offsetX*i/l,a-=r.offsetY*n/u,i*=r.width/l,n*=r.height/u}let o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,a,a-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let a=super.toJSON(e);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}},Vl=-90,Gl=1,xp=class extends Oa{constructor(e,a,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Na(Vl,Gl,e,a);i.layers=this.layers,this.add(i);let s=new Na(Vl,Gl,e,a);s.layers=this.layers,this.add(s);let r=new Na(Vl,Gl,e,a);r.layers=this.layers,this.add(r);let o=new Na(Vl,Gl,e,a);o.layers=this.layers,this.add(o);let l=new Na(Vl,Gl,e,a);l.layers=this.layers,this.add(l);let u=new Na(Vl,Gl,e,a);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,a=this.children.concat(),[n,i,s,r,o,l]=a;for(let u of a)this.remove(u);if(e===ai)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Zc)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of a)this.add(u),u.updateMatrixWorld()}update(e,a){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,r,o,l,u,d]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(a,s),e.setRenderTarget(n,1,i),e.render(a,r),e.setRenderTarget(n,2,i),e.render(a,o),e.setRenderTarget(n,3,i),e.render(a,l),e.setRenderTarget(n,4,i),e.render(a,u),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,i),e.render(a,d),e.setRenderTarget(h,f,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},ad=class extends dn{constructor(e=[],a=go,n,i,s,r,o,l,u,d){super(e,a,n,i,s,r,o,l,u,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},vp=class extends Ri{constructor(e=1,a={}){super(e,e,a),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ad(i),this._setTextureOptions(a),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new vr(5,5,5),s=new ii({name:"CubemapFromEquirect",uniforms:vo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ba,blending:gs});s.uniforms.tEquirect.value=a;let r=new Nt(i,s),o=a.minFilter;return a.minFilter===Sr&&(a.minFilter=ni),new xp(1,10,this).update(e,r),a.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,a=!0,n=!0,i=!0){let s=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(a,n,i);e.setRenderTarget(s)}},cs=class extends Oa{constructor(){super(),this.isGroup=!0,this.type="Group"}},h3={type:"move"},Kl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new cs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new cs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ee,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ee),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new cs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ee,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ee),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let a=this._hand;if(a)for(let n of e.hand.values())this._getHandJoint(a,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,a,n){let i=null,s=null,r=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&a.session.visibilityState!=="visible-blurred"){if(u&&e.hand){r=!0;for(let _ of e.hand.values()){let m=a.getJointPose(_,n),c=this._getHandJoint(u,_);m!==null&&(c.matrix.fromArray(m.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,c.jointRadius=m.radius),c.visible=m!==null}let d=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],f=d.position.distanceTo(h.position),p=.02,x=.005;u.inputState.pinching&&f>p+x?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=p-x&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=a.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(i=a.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(h3)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(e,a){if(e.joints[a.jointName]===void 0){let n=new cs;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[a.jointName]=n,e.add(n)}return e.joints[a.jointName]}};var po=class extends Oa{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,a){return super.copy(e,a),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let a=super.toJSON(e);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(a.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(a.object.backgroundIntensity=this.backgroundIntensity),a.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(a.object.environmentIntensity=this.environmentIntensity),a.object.environmentRotation=this.environmentRotation.toArray(),a}};var yp=class extends dn{constructor(e=null,a=1,n=1,i,s,r,o,l,u=cn,d=cn,h,f){super(null,r,o,l,u,d,i,s,h,f),this.isDataTexture=!0,this.image={data:e,width:a,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nd=class extends un{constructor(e,a,n,i=1){super(e,a,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ql=new Kt,HC=new Kt,np=[],VC=new Di,p3=new Kt,Gc=new Nt,qc=new xr,id=class extends Nt{constructor(e,a,n){super(e,a),this.isInstancedMesh=!0,this.instanceMatrix=new nd(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,p3)}computeBoundingBox(){let e=this.geometry,a=this.count;this.boundingBox===null&&(this.boundingBox=new Di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<a;n++)this.getMatrixAt(n,ql),VC.copy(e.boundingBox).applyMatrix4(ql),this.boundingBox.union(VC)}computeBoundingSphere(){let e=this.geometry,a=this.count;this.boundingSphere===null&&(this.boundingSphere=new xr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<a;n++)this.getMatrixAt(n,ql),qc.copy(e.boundingSphere).applyMatrix4(ql),this.boundingSphere.union(qc)}copy(e,a){return super.copy(e,a),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,a){a.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,a){a.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,a){let n=a.morphTargetInfluences,i=this.morphTexture.source.data.data,s=n.length+1,r=e*s+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(e,a){let n=this.matrixWorld,i=this.count;if(Gc.geometry=this.geometry,Gc.material=this.material,Gc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qc.copy(this.boundingSphere),qc.applyMatrix4(n),e.ray.intersectsSphere(qc)!==!1))for(let s=0;s<i;s++){this.getMatrixAt(s,ql),HC.multiplyMatrices(n,ql),Gc.matrixWorld=HC,Gc.raycast(e,np);for(let r=0,o=np.length;r<o;r++){let l=np[r];l.instanceId=s,l.object=this,a.push(l)}np.length=0}}setColorAt(e,a){this.instanceColor===null&&(this.instanceColor=new nd(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),a.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,a){a.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,a){let n=a.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new yp(new Float32Array(i*this.count),i,this.count,Kp,ri));let s=this.morphTexture.source.data.data,r=0;for(let u=0;u<n.length;u++)r+=n[u];let o=this.geometry.morphTargetsRelative?1:1-r,l=i*e;s[l]=o,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Rv=new ee,m3=new ee,g3=new st,Ii=class{constructor(e=new ee(1,0,0),a=0){this.isPlane=!0,this.normal=e,this.constant=a}set(e,a){return this.normal.copy(e),this.constant=a,this}setComponents(e,a,n,i){return this.normal.set(e,a,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,a){return this.normal.copy(e),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(e,a,n){let i=Rv.subVectors(n,a).cross(m3.subVectors(e,a)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,a){return a.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,a){let n=e.delta(Rv),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?a.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:a.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let a=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return a<0&&n>0||n<0&&a>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,a){let n=a||g3.getNormalMatrix(e),i=this.coplanarPoint(Rv).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},lo=new xr,x3=new ct(.5,.5),ip=new ee,Jl=class{constructor(e=new Ii,a=new Ii,n=new Ii,i=new Ii,s=new Ii,r=new Ii){this.planes=[e,a,n,i,s,r]}set(e,a,n,i,s,r){let o=this.planes;return o[0].copy(e),o[1].copy(a),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(r),this}copy(e){let a=this.planes;for(let n=0;n<6;n++)a[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,a=ai,n=!1){let i=this.planes,s=e.elements,r=s[0],o=s[1],l=s[2],u=s[3],d=s[4],h=s[5],f=s[6],p=s[7],x=s[8],_=s[9],m=s[10],c=s[11],g=s[12],v=s[13],y=s[14],C=s[15];if(i[0].setComponents(u-r,p-d,c-x,C-g).normalize(),i[1].setComponents(u+r,p+d,c+x,C+g).normalize(),i[2].setComponents(u+o,p+h,c+_,C+v).normalize(),i[3].setComponents(u-o,p-h,c-_,C-v).normalize(),n)i[4].setComponents(l,f,m,y).normalize(),i[5].setComponents(u-l,p-f,c-m,C-y).normalize();else if(i[4].setComponents(u-l,p-f,c-m,C-y).normalize(),a===ai)i[5].setComponents(u+l,p+f,c+m,C+y).normalize();else if(a===Zc)i[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),lo.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let a=e.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),lo.copy(a.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(lo)}intersectsSprite(e){lo.center.set(0,0,0);let a=x3.distanceTo(e.center);return lo.radius=.7071067811865476+a,lo.applyMatrix4(e.matrixWorld),this.intersectsSphere(lo)}intersectsSphere(e){let a=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(a[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let a=this.planes;for(let n=0;n<6;n++){let i=a[n];if(ip.x=i.normal.x>0?e.max.x:e.min.x,ip.y=i.normal.y>0?e.max.y:e.min.y,ip.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(ip)<0)return!1}return!0}containsPoint(e){let a=this.planes;for(let n=0;n<6;n++)if(a[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var sd=class extends dn{constructor(e,a,n=Mr,i,s,r,o=cn,l=cn,u,d=Wl,h=1){if(d!==Wl&&d!==tu)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:a,depth:h};super(f,i,s,r,o,l,d,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let a=super.toJSON(e);return this.compareFunction!==null&&(a.compareFunction=this.compareFunction),a}},rd=class extends dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var _p=class t extends Vn{constructor(e=[],a=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:a,radius:n,detail:i};let s=[],r=[];o(i),u(n),d(),this.setAttribute("position",new ra(s,3)),this.setAttribute("normal",new ra(s.slice(),3)),this.setAttribute("uv",new ra(r,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(g){let v=new ee,y=new ee,C=new ee;for(let L=0;L<a.length;L+=3)p(a[L+0],v),p(a[L+1],y),p(a[L+2],C),l(v,y,C,g)}function l(g,v,y,C){let L=C+1,A=[];for(let P=0;P<=L;P++){A[P]=[];let w=g.clone().lerp(y,P/L),S=v.clone().lerp(y,P/L),E=L-P;for(let U=0;U<=E;U++)U===0&&P===L?A[P][U]=w:A[P][U]=w.clone().lerp(S,U/E)}for(let P=0;P<L;P++)for(let w=0;w<2*(L-P)-1;w++){let S=Math.floor(w/2);w%2===0?(f(A[P][S+1]),f(A[P+1][S]),f(A[P][S])):(f(A[P][S+1]),f(A[P+1][S+1]),f(A[P+1][S]))}}function u(g){let v=new ee;for(let y=0;y<s.length;y+=3)v.x=s[y+0],v.y=s[y+1],v.z=s[y+2],v.normalize().multiplyScalar(g),s[y+0]=v.x,s[y+1]=v.y,s[y+2]=v.z}function d(){let g=new ee;for(let v=0;v<s.length;v+=3){g.x=s[v+0],g.y=s[v+1],g.z=s[v+2];let y=m(g)/2/Math.PI+.5,C=c(g)/Math.PI+.5;r.push(y,1-C)}x(),h()}function h(){for(let g=0;g<r.length;g+=6){let v=r[g+0],y=r[g+2],C=r[g+4],L=Math.max(v,y,C),A=Math.min(v,y,C);L>.9&&A<.1&&(v<.2&&(r[g+0]+=1),y<.2&&(r[g+2]+=1),C<.2&&(r[g+4]+=1))}}function f(g){s.push(g.x,g.y,g.z)}function p(g,v){let y=g*3;v.x=e[y+0],v.y=e[y+1],v.z=e[y+2]}function x(){let g=new ee,v=new ee,y=new ee,C=new ee,L=new ct,A=new ct,P=new ct;for(let w=0,S=0;w<s.length;w+=9,S+=6){g.set(s[w+0],s[w+1],s[w+2]),v.set(s[w+3],s[w+4],s[w+5]),y.set(s[w+6],s[w+7],s[w+8]),L.set(r[S+0],r[S+1]),A.set(r[S+2],r[S+3]),P.set(r[S+4],r[S+5]),C.copy(g).add(v).add(y).divideScalar(3);let E=m(C);_(L,S+0,g,E),_(A,S+2,v,E),_(P,S+4,y,E)}}function _(g,v,y,C){C<0&&g.x===1&&(r[v]=g.x-1),y.x===0&&y.z===0&&(r[v]=C/2/Math.PI+.5)}function m(g){return Math.atan2(g.z,-g.x)}function c(g){return Math.atan2(-g.y,Math.sqrt(g.x*g.x+g.z*g.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.vertices,e.indices,e.radius,e.details)}};var od=class t extends _p{constructor(e=1,a=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,a),this.type="OctahedronGeometry",this.parameters={radius:e,detail:a}}static fromJSON(e){return new t(e.radius,e.detail)}},ld=class t extends Vn{constructor(e=1,a=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:a,widthSegments:n,heightSegments:i};let s=e/2,r=a/2,o=Math.floor(n),l=Math.floor(i),u=o+1,d=l+1,h=e/o,f=a/l,p=[],x=[],_=[],m=[];for(let c=0;c<d;c++){let g=c*f-r;for(let v=0;v<u;v++){let y=v*h-s;x.push(y,-g,0),_.push(0,0,1),m.push(v/o),m.push(1-c/l)}}for(let c=0;c<l;c++)for(let g=0;g<o;g++){let v=g+u*c,y=g+u*(c+1),C=g+1+u*(c+1),L=g+1+u*c;p.push(v,y,L),p.push(y,C,L)}this.setIndex(p),this.setAttribute("position",new ra(x,3)),this.setAttribute("normal",new ra(_,3)),this.setAttribute("uv",new ra(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.width,e.height,e.widthSegments,e.heightSegments)}};var ud=class t extends Vn{constructor(e=1,a=32,n=16,i=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:a,heightSegments:n,phiStart:i,phiLength:s,thetaStart:r,thetaLength:o},a=Math.max(3,Math.floor(a)),n=Math.max(2,Math.floor(n));let l=Math.min(r+o,Math.PI),u=0,d=[],h=new ee,f=new ee,p=[],x=[],_=[],m=[];for(let c=0;c<=n;c++){let g=[],v=c/n,y=0;c===0&&r===0?y=.5/a:c===n&&l===Math.PI&&(y=-.5/a);for(let C=0;C<=a;C++){let L=C/a;h.x=-e*Math.cos(i+L*s)*Math.sin(r+v*o),h.y=e*Math.cos(r+v*o),h.z=e*Math.sin(i+L*s)*Math.sin(r+v*o),x.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),m.push(L+y,1-v),g.push(u++)}d.push(g)}for(let c=0;c<n;c++)for(let g=0;g<a;g++){let v=d[c][g+1],y=d[c][g],C=d[c+1][g],L=d[c+1][g+1];(c!==0||r>0)&&p.push(v,y,L),(c!==n-1||l<Math.PI)&&p.push(y,C,L)}this.setIndex(p),this.setAttribute("position",new ra(x,3)),this.setAttribute("normal",new ra(_,3)),this.setAttribute("uv",new ra(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ql=class t extends Vn{constructor(e=1,a=.4,n=12,i=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:a,radialSegments:n,tubularSegments:i,arc:s},n=Math.floor(n),i=Math.floor(i);let r=[],o=[],l=[],u=[],d=new ee,h=new ee,f=new ee;for(let p=0;p<=n;p++)for(let x=0;x<=i;x++){let _=x/i*s,m=p/n*Math.PI*2;h.x=(e+a*Math.cos(m))*Math.cos(_),h.y=(e+a*Math.cos(m))*Math.sin(_),h.z=a*Math.sin(m),o.push(h.x,h.y,h.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),f.subVectors(h,d).normalize(),l.push(f.x,f.y,f.z),u.push(x/i),u.push(p/n)}for(let p=1;p<=n;p++)for(let x=1;x<=i;x++){let _=(i+1)*p+x-1,m=(i+1)*(p-1)+x-1,c=(i+1)*(p-1)+x,g=(i+1)*p+x;r.push(_,m,g),r.push(m,c,g)}this.setIndex(r),this.setAttribute("position",new ra(o,3)),this.setAttribute("normal",new ra(l,3)),this.setAttribute("uv",new ra(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},cd=class t extends Vn{constructor(e=1,a=.4,n=64,i=8,s=2,r=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:a,tubularSegments:n,radialSegments:i,p:s,q:r},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],u=[],d=[],h=new ee,f=new ee,p=new ee,x=new ee,_=new ee,m=new ee,c=new ee;for(let v=0;v<=n;++v){let y=v/n*s*Math.PI*2;g(y,s,r,e,p),g(y+.01,s,r,e,x),m.subVectors(x,p),c.addVectors(x,p),_.crossVectors(m,c),c.crossVectors(_,m),_.normalize(),c.normalize();for(let C=0;C<=i;++C){let L=C/i*Math.PI*2,A=-a*Math.cos(L),P=a*Math.sin(L);h.x=p.x+(A*c.x+P*_.x),h.y=p.y+(A*c.y+P*_.y),h.z=p.z+(A*c.z+P*_.z),l.push(h.x,h.y,h.z),f.subVectors(h,p).normalize(),u.push(f.x,f.y,f.z),d.push(v/n),d.push(C/i)}}for(let v=1;v<=n;v++)for(let y=1;y<=i;y++){let C=(i+1)*(v-1)+(y-1),L=(i+1)*v+(y-1),A=(i+1)*v+y,P=(i+1)*(v-1)+y;o.push(C,L,P),o.push(L,A,P)}this.setIndex(o),this.setAttribute("position",new ra(l,3)),this.setAttribute("normal",new ra(u,3)),this.setAttribute("uv",new ra(d,2));function g(v,y,C,L,A){let P=Math.cos(v),w=Math.sin(v),S=C/y*v,E=Math.cos(S);A.x=L*(2+E)*.5*P,A.y=L*(2+E)*w*.5,A.z=L*Math.sin(S)*.5}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new t(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}};var Pi=class extends ms{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lm,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dd=class extends Pi{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ct(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(a){this.ior=(1+.4*a)/(1-.4*a)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new nt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new nt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new nt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var fd=class extends ms{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lm,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Hp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bp=class extends ms{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ST,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Sp=class extends ms{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function sp(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function v3(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var mo=class{constructor(e,a,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new a.constructor(n),this.sampleValues=a,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let a=this.parameterPositions,n=this._cachedIndex,i=a[n],s=a[n-1];e:{t:{let r;a:{n:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<s)break n;return n=a.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=a[++n],e<i)break t}r=a.length;break a}if(!(e>=s)){let o=a[1];e<o&&(n=2,s=o);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=s,s=a[--n-1],e>=s)break t}r=n,n=0;break a}break e}for(;n<r;){let o=n+r>>>1;e<a[o]?r=o:n=o+1}if(i=a[n],s=a[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=a.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let a=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=e*i;for(let r=0;r!==i;++r)a[r]=n[s+r];return a}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Mp=class extends mo{constructor(e,a,n,i){super(e,a,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uv,endingEnd:Uv}}intervalChanged_(e,a,n){let i=this.parameterPositions,s=e-2,r=e+1,o=i[s],l=i[r];if(o===void 0)switch(this.getSettings_().endingStart){case Nv:s=e,o=2*a-n;break;case Ov:s=i.length-2,o=a+i[s]-i[s+1];break;default:s=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Nv:r=e,l=2*n-a;break;case Ov:r=1,l=n+i[1]-i[0];break;default:r=e-1,l=a}let u=(n-a)*.5,d=this.valueSize;this._weightPrev=u/(a-o),this._weightNext=u/(l-n),this._offsetPrev=s*d,this._offsetNext=r*d}interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,d=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,x=(n-a)/(i-a),_=x*x,m=_*x,c=-f*m+2*f*_-f*x,g=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*x+1,v=(-1-p)*m+(1.5+p)*_+.5*x,y=p*m-p*_;for(let C=0;C!==o;++C)s[C]=c*r[d+C]+g*r[u+C]+v*r[l+C]+y*r[h+C];return s}},wp=class extends mo{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,d=(n-a)/(i-a),h=1-d;for(let f=0;f!==o;++f)s[f]=r[u+f]*h+r[l+f]*d;return s}},Cp=class extends mo{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},En=class{constructor(e,a,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(a===void 0||a.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=sp(a,this.TimeBufferType),this.values=sp(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let a=e.constructor,n;if(a.toJSON!==this.toJSON)n=a.toJSON(e);else{n={name:e.name,times:sp(e.times,Array),values:sp(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Cp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mp(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let a;switch(e){case Wc:a=this.InterpolantFactoryMethodDiscrete;break;case dp:a=this.InterpolantFactoryMethodLinear;break;case rp:a=this.InterpolantFactoryMethodSmooth;break}if(a===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=a,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wc;case this.InterpolantFactoryMethodLinear:return dp;case this.InterpolantFactoryMethodSmooth:return rp}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let a=this.times;for(let n=0,i=a.length;n!==i;++n)a[n]+=e}return this}scale(e){if(e!==1){let a=this.times;for(let n=0,i=a.length;n!==i;++n)a[n]*=e}return this}trim(e,a){let n=this.times,i=n.length,s=0,r=i-1;for(;s!==i&&n[s]<e;)++s;for(;r!==-1&&n[r]>a;)--r;if(++r,s!==0||r!==i){s>=r&&(r=Math.max(r,1),s=r-1);let o=this.getValueSize();this.times=n.slice(s,r),this.values=this.values.slice(s*o,r*o)}return this}validate(){let e=!0,a=this.getValueSize();a-Math.floor(a)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==s;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(i!==void 0&&v3(i))for(let o=0,l=i.length;o!==l;++o){let u=i[o];if(isNaN(u)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),a=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===rp,s=e.length-1,r=1;for(let o=1;o<s;++o){let l=!1,u=e[o],d=e[o+1];if(u!==d&&(o!==1||u!==e[0]))if(i)l=!0;else{let h=o*n,f=h-n,p=h+n;for(let x=0;x!==n;++x){let _=a[h+x];if(_!==a[f+x]||_!==a[p+x]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let h=o*n,f=r*n;for(let p=0;p!==n;++p)a[f+p]=a[h+p]}++r}}if(s>0){e[r]=e[s];for(let o=s*n,l=r*n,u=0;u!==n;++u)a[l+u]=a[o+u];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=a.slice(0,r*n)):(this.times=e,this.values=a),this}clone(){let e=this.times.slice(),a=this.values.slice(),n=this.constructor,i=new n(this.name,e,a);return i.createInterpolant=this.createInterpolant,i}};En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=dp;var yr=class extends En{constructor(e,a,n){super(e,a,n)}};yr.prototype.ValueTypeName="bool";yr.prototype.ValueBufferType=Array;yr.prototype.DefaultInterpolation=Wc;yr.prototype.InterpolantFactoryMethodLinear=void 0;yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Tp=class extends En{constructor(e,a,n,i){super(e,a,n,i)}};Tp.prototype.ValueTypeName="color";var Lp=class extends En{constructor(e,a,n,i){super(e,a,n,i)}};Lp.prototype.ValueTypeName="number";var Ap=class extends mo{constructor(e,a,n,i){super(e,a,n,i)}interpolate_(e,a,n,i){let s=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-a)/(i-a),u=e*o;for(let d=u+o;u!==d;u+=4)ps.slerpFlat(s,0,r,u-o,r,u,l);return s}},hd=class extends En{constructor(e,a,n,i){super(e,a,n,i)}InterpolantFactoryMethodLinear(e){return new Ap(this.times,this.values,this.getValueSize(),e)}};hd.prototype.ValueTypeName="quaternion";hd.prototype.InterpolantFactoryMethodSmooth=void 0;var _r=class extends En{constructor(e,a,n){super(e,a,n)}};_r.prototype.ValueTypeName="string";_r.prototype.ValueBufferType=Array;_r.prototype.DefaultInterpolation=Wc;_r.prototype.InterpolantFactoryMethodLinear=void 0;_r.prototype.InterpolantFactoryMethodSmooth=void 0;var Ep=class extends En{constructor(e,a,n,i){super(e,a,n,i)}};Ep.prototype.ValueTypeName="vector";var Ip=class{constructor(e,a,n){let i=this,s=!1,r=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=a,this.onError=n,this.abortController=new AbortController,this.itemStart=function(d){o++,s===!1&&i.onStart!==void 0&&i.onStart(d,r,o),s=!0},this.itemEnd=function(d){r++,i.onProgress!==void 0&&i.onProgress(d,r,o),r===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(d){i.onError!==void 0&&i.onError(d)},this.resolveURL=function(d){return l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,h){return u.push(d,h),this},this.removeHandler=function(d){let h=u.indexOf(d);return h!==-1&&u.splice(h,2),this},this.getHandler=function(d){for(let h=0,f=u.length;h<f;h+=2){let p=u[h],x=u[h+1];if(p.global&&(p.lastIndex=0),p.test(d))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},OT=new Ip,Rp=class{constructor(e){this.manager=e!==void 0?e:OT,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,a){let n=this;return new Promise(function(i,s){n.load(e,i,a,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Rp.DEFAULT_MATERIAL_NAME="__DEFAULT";var pd=class extends Oa{constructor(e,a=1){super(),this.isLight=!0,this.type="Light",this.color=new nt(e),this.intensity=a}dispose(){}copy(e,a){return super.copy(e,a),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let a=super.toJSON(e);return a.object.color=this.color.getHex(),a.object.intensity=this.intensity,this.groundColor!==void 0&&(a.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(a.object.distance=this.distance),this.angle!==void 0&&(a.object.angle=this.angle),this.decay!==void 0&&(a.object.decay=this.decay),this.penumbra!==void 0&&(a.object.penumbra=this.penumbra),this.shadow!==void 0&&(a.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(a.object.target=this.target.uuid),a}};var Dv=new Kt,GC=new ee,qC=new ee,Dp=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jl,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let a=this.camera,n=this.matrix;GC.setFromMatrixPosition(e.matrixWorld),a.position.copy(GC),qC.setFromMatrixPosition(e.target.matrixWorld),a.lookAt(qC),a.updateMatrixWorld(),Dv.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dv,a.coordinateSystem,a.reversedDepth),a.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Dv)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var XC=new Kt,Xc=new ee,Pv=new ee,zv=class extends Dp{constructor(){super(new Na(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ct(4,2),this._viewportCount=6,this._viewports=[new Rt(2,1,1,1),new Rt(0,1,1,1),new Rt(3,1,1,1),new Rt(1,1,1,1),new Rt(3,0,1,1),new Rt(1,0,1,1)],this._cubeDirections=[new ee(1,0,0),new ee(-1,0,0),new ee(0,0,1),new ee(0,0,-1),new ee(0,1,0),new ee(0,-1,0)],this._cubeUps=[new ee(0,1,0),new ee(0,1,0),new ee(0,1,0),new ee(0,1,0),new ee(0,0,1),new ee(0,0,-1)]}updateMatrices(e,a=0){let n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Xc.setFromMatrixPosition(e.matrixWorld),n.position.copy(Xc),Pv.copy(n.position),Pv.add(this._cubeDirections[a]),n.up.copy(this._cubeUps[a]),n.lookAt(Pv),n.updateMatrixWorld(),i.makeTranslation(-Xc.x,-Xc.y,-Xc.z),XC.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(XC,n.coordinateSystem,n.reversedDepth)}},br=class extends pd{constructor(e,a,n=0,i=2){super(e,a),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new zv}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,a){return super.copy(e,a),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},md=class extends td{constructor(e=-1,a=1,n=1,i=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=a,this.top=n,this.bottom=i,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,a,n,i,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-e,r=n+e,o=i+a,l=i-a;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,r=s+u*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let a=super.toJSON(e);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}},kv=class extends Dp{constructor(){super(new md(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},gd=class extends pd{constructor(e,a){super(e,a),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Oa.DEFAULT_UP),this.updateMatrix(),this.target=new Oa,this.shadow=new kv}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Pp=class extends Na{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var sy="\\[\\]\\.:\\/",y3=new RegExp("["+sy+"]","g"),ry="[^"+sy+"]",_3="[^"+sy.replace("\\.","")+"]",b3=/((?:WC+[\/:])*)/.source.replace("WC",ry),S3=/(WCOD+)?/.source.replace("WCOD",_3),M3=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ry),w3=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ry),C3=new RegExp("^"+b3+S3+M3+w3+"$"),T3=["material","materials","bones","map"],Hv=class{constructor(e,a,n){let i=n||Zt.parseTrackName(a);this._targetGroup=e,this._bindings=e.subscribe_(a,i)}getValue(e,a){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,a)}setValue(e,a){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(e,a)}bind(){let e=this._bindings;for(let a=this._targetGroup.nCachedObjects_,n=e.length;a!==n;++a)e[a].bind()}unbind(){let e=this._bindings;for(let a=this._targetGroup.nCachedObjects_,n=e.length;a!==n;++a)e[a].unbind()}},Zt=class t{constructor(e,a,n){this.path=a,this.parsedPath=n||t.parseTrackName(a),this.node=t.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,a,n){return e&&e.isAnimationObjectGroup?new t.Composite(e,a,n):new t(e,a,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(y3,"")}static parseTrackName(e){let a=C3.exec(e);if(a===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:a[2],objectName:a[3],objectIndex:a[4],propertyName:a[5],propertyIndex:a[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);T3.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,a){if(a===void 0||a===""||a==="."||a===-1||a===e.name||a===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(a);if(n!==void 0)return n}if(e.children){let n=function(s){for(let r=0;r<s.length;r++){let o=s[r];if(o.name===a||o.uuid===a)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,a){e[a]=this.targetObject[this.propertyName]}_getValue_array(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)e[a++]=n[i]}_getValue_arrayElement(e,a){e[a]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,a){this.resolvedProperty.toArray(e,a)}_setValue_direct(e,a){this.targetObject[this.propertyName]=e[a]}_setValue_direct_setNeedsUpdate(e,a){this.targetObject[this.propertyName]=e[a],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,a){this.targetObject[this.propertyName]=e[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[a++]}_setValue_array_setNeedsUpdate(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[a++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,a){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=e[a++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,a){this.resolvedProperty[this.propertyIndex]=e[a]}_setValue_arrayElement_setNeedsUpdate(e,a){this.resolvedProperty[this.propertyIndex]=e[a],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,a){this.resolvedProperty[this.propertyIndex]=e[a],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,a){this.resolvedProperty.fromArray(e,a)}_setValue_fromArray_setNeedsUpdate(e,a){this.resolvedProperty.fromArray(e,a),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,a){this.resolvedProperty.fromArray(e,a),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,a){this.bind(),this.getValue(e,a)}_setValue_unbound(e,a){this.bind(),this.setValue(e,a)}bind(){let e=this.node,a=this.parsedPath,n=a.objectName,i=a.propertyName,s=a.propertyIndex;if(e||(e=t.findNode(this.rootNode,a.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=a.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===u){u=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(u!==void 0){if(e[u]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let r=e[i];if(r===void 0){let u=a.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+u+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=s}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Zt.Composite=Hv;Zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Zt.prototype.GetterByBindingType=[Zt.prototype._getValue_direct,Zt.prototype._getValue_array,Zt.prototype._getValue_arrayElement,Zt.prototype._getValue_toArray];Zt.prototype.SetterByBindingTypeAndVersioning=[[Zt.prototype._setValue_direct,Zt.prototype._setValue_direct_setNeedsUpdate,Zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_array,Zt.prototype._setValue_array_setNeedsUpdate,Zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_arrayElement,Zt.prototype._setValue_arrayElement_setNeedsUpdate,Zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_fromArray,Zt.prototype._setValue_fromArray_setNeedsUpdate,Zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var m5=new Float32Array(1);function oy(t,e,a,n){let i=L3(n);switch(a){case jv:return t*e;case Kp:return t*e/i.components*i.byteLength;case Jp:return t*e/i.components*i.byteLength;case ey:return t*e*2/i.components*i.byteLength;case Qp:return t*e*2/i.components*i.byteLength;case $v:return t*e*3/i.components*i.byteLength;case Gn:return t*e*4/i.components*i.byteLength;case jp:return t*e*4/i.components*i.byteLength;case yd:case _d:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case bd:case Sd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case em:case am:return Math.max(t,16)*Math.max(e,8)/4;case $p:case tm:return Math.max(t,8)*Math.max(e,8)/2;case nm:case im:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case sm:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case rm:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case om:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case lm:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case um:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case cm:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case dm:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case fm:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case hm:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case pm:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case mm:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case gm:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case xm:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case vm:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case ym:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case _m:case bm:case Sm:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Mm:case wm:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Cm:case Tm:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function L3(t){switch(t){case si:case Zv:return{byteLength:1,components:1};case jl:case Kv:case $l:return{byteLength:2,components:1};case Yp:case Zp:return{byteLength:2,components:4};case Mr:case Wp:case ri:return{byteLength:4,components:1};case Jv:case Qv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function rL(){let t=null,e=!1,a=null,n=null;function i(s,r){a(s,r),n=t.requestAnimationFrame(i)}return{start:function(){e!==!0&&a!==null&&(n=t.requestAnimationFrame(i),e=!0)},stop:function(){t.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){a=s},setContext:function(s){t=s}}}function E3(t){let e=new WeakMap;function a(o,l){let u=o.array,d=o.usage,h=u.byteLength,f=t.createBuffer();t.bindBuffer(l,f),t.bufferData(l,u,d),o.onUploadCallback();let p;if(u instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=t.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=t.SHORT;else if(u instanceof Uint32Array)p=t.UNSIGNED_INT;else if(u instanceof Int32Array)p=t.INT;else if(u instanceof Int8Array)p=t.BYTE;else if(u instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,u){let d=l.array,h=l.updateRanges;if(t.bindBuffer(u,o),h.length===0)t.bufferSubData(u,0,d);else{h.sort((p,x)=>p.start-x.start);let f=0;for(let p=1;p<h.length;p++){let x=h[f],_=h[p];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++f,h[f]=_)}h.length=f+1;for(let p=0,x=h.length;p<x;p++){let _=h[p];t.bufferSubData(u,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,a(o,l));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,l),u.version=o.version}}return{get:i,remove:s,update:r}}var I3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,R3=`#ifdef USE_ALPHAHASH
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
#endif`,D3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,P3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,U3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,N3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,O3=`#ifdef USE_AOMAP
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
#endif`,B3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,F3=`#ifdef USE_BATCHING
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
#endif`,z3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,k3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,H3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,V3=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,G3=`#ifdef USE_IRIDESCENCE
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
#endif`,q3=`#ifdef USE_BUMPMAP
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
#endif`,X3=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,W3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Y3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Z3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,K3=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,J3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Q3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,j3=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$3=`#define PI 3.141592653589793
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
} // validated`,eD=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tD=`vec3 transformedNormal = objectNormal;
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
#endif`,aD=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nD=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,iD=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sD=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rD="gl_FragColor = linearToOutputTexel( gl_FragColor );",oD=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lD=`#ifdef USE_ENVMAP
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
#endif`,uD=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cD=`#ifdef USE_ENVMAP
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
#endif`,dD=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,fD=`#ifdef USE_ENVMAP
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
#endif`,hD=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pD=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mD=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gD=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xD=`#ifdef USE_GRADIENTMAP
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
}`,vD=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yD=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_D=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bD=`uniform bool receiveShadow;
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
#endif`,SD=`#ifdef USE_ENVMAP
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
#endif`,MD=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wD=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,CD=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,TD=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,LD=`PhysicalMaterial material;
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
#endif`,AD=`struct PhysicalMaterial {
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
}`,ED=`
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
#endif`,ID=`#if defined( RE_IndirectDiffuse )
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
#endif`,RD=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,DD=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,PD=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,UD=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ND=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,OD=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,BD=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,FD=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zD=`#if defined( USE_POINTS_UV )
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
#endif`,kD=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,HD=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,VD=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,GD=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qD=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,XD=`#ifdef USE_MORPHTARGETS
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
#endif`,WD=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,YD=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ZD=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,KD=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,JD=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,QD=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jD=`#ifdef USE_NORMALMAP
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
#endif`,$D=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,eP=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tP=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,aP=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nP=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,iP=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sP=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rP=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,oP=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lP=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uP=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cP=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dP=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fP=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hP=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pP=`float getShadowMask() {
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
}`,mP=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gP=`#ifdef USE_SKINNING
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
#endif`,xP=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vP=`#ifdef USE_SKINNING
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
#endif`,yP=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_P=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bP=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,SP=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,MP=`#ifdef USE_TRANSMISSION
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
#endif`,wP=`#ifdef USE_TRANSMISSION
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
#endif`,CP=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TP=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,LP=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,AP=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,EP=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,IP=`uniform sampler2D t2D;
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
}`,RP=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,DP=`#ifdef ENVMAP_TYPE_CUBE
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
}`,PP=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,UP=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NP=`#include <common>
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
}`,OP=`#if DEPTH_PACKING == 3200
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
}`,BP=`#define DISTANCE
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
}`,FP=`#define DISTANCE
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
}`,zP=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kP=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HP=`uniform float scale;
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
}`,VP=`uniform vec3 diffuse;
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
}`,GP=`#include <common>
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
}`,qP=`uniform vec3 diffuse;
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
}`,XP=`#define LAMBERT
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
}`,WP=`#define LAMBERT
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
}`,YP=`#define MATCAP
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
}`,ZP=`#define MATCAP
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
}`,KP=`#define NORMAL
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
}`,JP=`#define NORMAL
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
}`,QP=`#define PHONG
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
}`,jP=`#define PHONG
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
}`,$P=`#define STANDARD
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
}`,eU=`#define STANDARD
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
}`,tU=`#define TOON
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
}`,aU=`#define TOON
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
}`,nU=`uniform float size;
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
}`,iU=`uniform vec3 diffuse;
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
}`,sU=`#include <common>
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
}`,rU=`uniform vec3 color;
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
}`,oU=`uniform float rotation;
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
}`,lU=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:I3,alphahash_pars_fragment:R3,alphamap_fragment:D3,alphamap_pars_fragment:P3,alphatest_fragment:U3,alphatest_pars_fragment:N3,aomap_fragment:O3,aomap_pars_fragment:B3,batching_pars_vertex:F3,batching_vertex:z3,begin_vertex:k3,beginnormal_vertex:H3,bsdfs:V3,iridescence_fragment:G3,bumpmap_pars_fragment:q3,clipping_planes_fragment:X3,clipping_planes_pars_fragment:W3,clipping_planes_pars_vertex:Y3,clipping_planes_vertex:Z3,color_fragment:K3,color_pars_fragment:J3,color_pars_vertex:Q3,color_vertex:j3,common:$3,cube_uv_reflection_fragment:eD,defaultnormal_vertex:tD,displacementmap_pars_vertex:aD,displacementmap_vertex:nD,emissivemap_fragment:iD,emissivemap_pars_fragment:sD,colorspace_fragment:rD,colorspace_pars_fragment:oD,envmap_fragment:lD,envmap_common_pars_fragment:uD,envmap_pars_fragment:cD,envmap_pars_vertex:dD,envmap_physical_pars_fragment:SD,envmap_vertex:fD,fog_vertex:hD,fog_pars_vertex:pD,fog_fragment:mD,fog_pars_fragment:gD,gradientmap_pars_fragment:xD,lightmap_pars_fragment:vD,lights_lambert_fragment:yD,lights_lambert_pars_fragment:_D,lights_pars_begin:bD,lights_toon_fragment:MD,lights_toon_pars_fragment:wD,lights_phong_fragment:CD,lights_phong_pars_fragment:TD,lights_physical_fragment:LD,lights_physical_pars_fragment:AD,lights_fragment_begin:ED,lights_fragment_maps:ID,lights_fragment_end:RD,logdepthbuf_fragment:DD,logdepthbuf_pars_fragment:PD,logdepthbuf_pars_vertex:UD,logdepthbuf_vertex:ND,map_fragment:OD,map_pars_fragment:BD,map_particle_fragment:FD,map_particle_pars_fragment:zD,metalnessmap_fragment:kD,metalnessmap_pars_fragment:HD,morphinstance_vertex:VD,morphcolor_vertex:GD,morphnormal_vertex:qD,morphtarget_pars_vertex:XD,morphtarget_vertex:WD,normal_fragment_begin:YD,normal_fragment_maps:ZD,normal_pars_fragment:KD,normal_pars_vertex:JD,normal_vertex:QD,normalmap_pars_fragment:jD,clearcoat_normal_fragment_begin:$D,clearcoat_normal_fragment_maps:eP,clearcoat_pars_fragment:tP,iridescence_pars_fragment:aP,opaque_fragment:nP,packing:iP,premultiplied_alpha_fragment:sP,project_vertex:rP,dithering_fragment:oP,dithering_pars_fragment:lP,roughnessmap_fragment:uP,roughnessmap_pars_fragment:cP,shadowmap_pars_fragment:dP,shadowmap_pars_vertex:fP,shadowmap_vertex:hP,shadowmask_pars_fragment:pP,skinbase_vertex:mP,skinning_pars_vertex:gP,skinning_vertex:xP,skinnormal_vertex:vP,specularmap_fragment:yP,specularmap_pars_fragment:_P,tonemapping_fragment:bP,tonemapping_pars_fragment:SP,transmission_fragment:MP,transmission_pars_fragment:wP,uv_pars_fragment:CP,uv_pars_vertex:TP,uv_vertex:LP,worldpos_vertex:AP,background_vert:EP,background_frag:IP,backgroundCube_vert:RP,backgroundCube_frag:DP,cube_vert:PP,cube_frag:UP,depth_vert:NP,depth_frag:OP,distanceRGBA_vert:BP,distanceRGBA_frag:FP,equirect_vert:zP,equirect_frag:kP,linedashed_vert:HP,linedashed_frag:VP,meshbasic_vert:GP,meshbasic_frag:qP,meshlambert_vert:XP,meshlambert_frag:WP,meshmatcap_vert:YP,meshmatcap_frag:ZP,meshnormal_vert:KP,meshnormal_frag:JP,meshphong_vert:QP,meshphong_frag:jP,meshphysical_vert:$P,meshphysical_frag:eU,meshtoon_vert:tU,meshtoon_frag:aU,points_vert:nU,points_frag:iU,shadow_vert:sU,shadow_frag:rU,sprite_vert:oU,sprite_frag:lU},He={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},Oi={basic:{uniforms:Xa([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:Xa([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new nt(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:Xa([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:Xa([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:Xa([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new nt(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:Xa([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:Xa([He.points,He.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:Xa([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:Xa([He.common,He.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:Xa([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:Xa([He.sprite,He.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:Xa([He.common,He.displacementmap,{referencePosition:{value:new ee},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:Xa([He.lights,He.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Oi.physical={uniforms:Xa([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var Am={r:0,b:0,g:0},yo=new Hn,uU=new Kt;function cU(t,e,a,n,i,s,r){let o=new nt(0),l=s===!0?0:1,u,d,h=null,f=0,p=null;function x(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?a:e).get(y)),y}function _(v){let y=!1,C=x(v);C===null?c(o,l):C&&C.isColor&&(c(C,1),y=!0);let L=t.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,r):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(t.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function m(v,y){let C=x(y);C&&(C.isCubeTexture||C.mapping===xd)?(d===void 0&&(d=new Nt(new vr(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:vo(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Ba,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(L,A,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(d)),yo.copy(y.backgroundRotation),yo.x*=-1,yo.y*=-1,yo.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(yo.y*=-1,yo.z*=-1),d.material.uniforms.envMap.value=C,d.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(uU.makeRotationFromEuler(yo)),d.material.toneMapped=yt.getTransfer(C.colorSpace)!==Dt,(h!==C||f!==C.version||p!==t.toneMapping)&&(d.material.needsUpdate=!0,h=C,f=C.version,p=t.toneMapping),d.layers.enableAll(),v.unshift(d,d.geometry,d.material,0,0,null)):C&&C.isTexture&&(u===void 0&&(u=new Nt(new ld(2,2),new ii({name:"BackgroundMaterial",uniforms:vo(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(u)),u.material.uniforms.t2D.value=C,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.toneMapped=yt.getTransfer(C.colorSpace)!==Dt,C.matrixAutoUpdate===!0&&C.updateMatrix(),u.material.uniforms.uvTransform.value.copy(C.matrix),(h!==C||f!==C.version||p!==t.toneMapping)&&(u.material.needsUpdate=!0,h=C,f=C.version,p=t.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null))}function c(v,y){v.getRGB(Am,iy(t)),n.buffers.color.setClear(Am.r,Am.g,Am.b,y,r)}function g(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),l=y,c(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,c(o,l)},render:_,addToRenderList:m,dispose:g}}function dU(t,e){let a=t.getParameter(t.MAX_VERTEX_ATTRIBS),n={},i=f(null),s=i,r=!1;function o(S,E,U,te,le){let W=!1,ne=h(te,U,E);s!==ne&&(s=ne,u(s.object)),W=p(S,te,U,le),W&&x(S,te,U,le),le!==null&&e.update(le,t.ELEMENT_ARRAY_BUFFER),(W||r)&&(r=!1,y(S,E,U,te),le!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(le).buffer))}function l(){return t.createVertexArray()}function u(S){return t.bindVertexArray(S)}function d(S){return t.deleteVertexArray(S)}function h(S,E,U){let te=U.wireframe===!0,le=n[S.id];le===void 0&&(le={},n[S.id]=le);let W=le[E.id];W===void 0&&(W={},le[E.id]=W);let ne=W[te];return ne===void 0&&(ne=f(l()),W[te]=ne),ne}function f(S){let E=[],U=[],te=[];for(let le=0;le<a;le++)E[le]=0,U[le]=0,te[le]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:U,attributeDivisors:te,object:S,attributes:{},index:null}}function p(S,E,U,te){let le=s.attributes,W=E.attributes,ne=0,ge=U.getAttributes();for(let Y in ge)if(ge[Y].location>=0){let ie=le[Y],Le=W[Y];if(Le===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(Le=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(Le=S.instanceColor)),ie===void 0||ie.attribute!==Le||Le&&ie.data!==Le.data)return!0;ne++}return s.attributesNum!==ne||s.index!==te}function x(S,E,U,te){let le={},W=E.attributes,ne=0,ge=U.getAttributes();for(let Y in ge)if(ge[Y].location>=0){let ie=W[Y];ie===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(ie=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(ie=S.instanceColor));let Le={};Le.attribute=ie,ie&&ie.data&&(Le.data=ie.data),le[Y]=Le,ne++}s.attributes=le,s.attributesNum=ne,s.index=te}function _(){let S=s.newAttributes;for(let E=0,U=S.length;E<U;E++)S[E]=0}function m(S){c(S,0)}function c(S,E){let U=s.newAttributes,te=s.enabledAttributes,le=s.attributeDivisors;U[S]=1,te[S]===0&&(t.enableVertexAttribArray(S),te[S]=1),le[S]!==E&&(t.vertexAttribDivisor(S,E),le[S]=E)}function g(){let S=s.newAttributes,E=s.enabledAttributes;for(let U=0,te=E.length;U<te;U++)E[U]!==S[U]&&(t.disableVertexAttribArray(U),E[U]=0)}function v(S,E,U,te,le,W,ne){ne===!0?t.vertexAttribIPointer(S,E,U,le,W):t.vertexAttribPointer(S,E,U,te,le,W)}function y(S,E,U,te){_();let le=te.attributes,W=U.getAttributes(),ne=E.defaultAttributeValues;for(let ge in W){let Y=W[ge];if(Y.location>=0){let de=le[ge];if(de===void 0&&(ge==="instanceMatrix"&&S.instanceMatrix&&(de=S.instanceMatrix),ge==="instanceColor"&&S.instanceColor&&(de=S.instanceColor)),de!==void 0){let ie=de.normalized,Le=de.itemSize,xe=e.get(de);if(xe===void 0)continue;let Re=xe.buffer,ve=xe.type,me=xe.bytesPerElement,$=ve===t.INT||ve===t.UNSIGNED_INT||de.gpuType===Wp;if(de.isInterleavedBufferAttribute){let M=de.data,_e=M.stride,k=de.offset;if(M.isInstancedInterleavedBuffer){for(let be=0;be<Y.locationSize;be++)c(Y.location+be,M.meshPerAttribute);S.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=M.meshPerAttribute*M.count)}else for(let be=0;be<Y.locationSize;be++)m(Y.location+be);t.bindBuffer(t.ARRAY_BUFFER,Re);for(let be=0;be<Y.locationSize;be++)v(Y.location+be,Le/Y.locationSize,ve,ie,_e*me,(k+Le/Y.locationSize*be)*me,$)}else{if(de.isInstancedBufferAttribute){for(let M=0;M<Y.locationSize;M++)c(Y.location+M,de.meshPerAttribute);S.isInstancedMesh!==!0&&te._maxInstanceCount===void 0&&(te._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let M=0;M<Y.locationSize;M++)m(Y.location+M);t.bindBuffer(t.ARRAY_BUFFER,Re);for(let M=0;M<Y.locationSize;M++)v(Y.location+M,Le/Y.locationSize,ve,ie,Le*me,Le/Y.locationSize*M*me,$)}}else if(ne!==void 0){let ie=ne[ge];if(ie!==void 0)switch(ie.length){case 2:t.vertexAttrib2fv(Y.location,ie);break;case 3:t.vertexAttrib3fv(Y.location,ie);break;case 4:t.vertexAttrib4fv(Y.location,ie);break;default:t.vertexAttrib1fv(Y.location,ie)}}}}g()}function C(){P();for(let S in n){let E=n[S];for(let U in E){let te=E[U];for(let le in te)d(te[le].object),delete te[le];delete E[U]}delete n[S]}}function L(S){if(n[S.id]===void 0)return;let E=n[S.id];for(let U in E){let te=E[U];for(let le in te)d(te[le].object),delete te[le];delete E[U]}delete n[S.id]}function A(S){for(let E in n){let U=n[E];if(U[S.id]===void 0)continue;let te=U[S.id];for(let le in te)d(te[le].object),delete te[le];delete U[S.id]}}function P(){w(),r=!0,s!==i&&(s=i,u(s.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:P,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:L,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:g}}function fU(t,e,a){let n;function i(u){n=u}function s(u,d){t.drawArrays(n,u,d),a.update(d,n,1)}function r(u,d,h){h!==0&&(t.drawArraysInstanced(n,u,d,h),a.update(d,n,h))}function o(u,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,d,0,h);let p=0;for(let x=0;x<h;x++)p+=d[x];a.update(p,n,1)}function l(u,d,h,f){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<u.length;x++)r(u[x],d[x],f[x]);else{p.multiDrawArraysInstancedWEBGL(n,u,0,d,0,f,0,h);let x=0;for(let _=0;_<h;_++)x+=d[_]*f[_];a.update(x,n,1)}}this.setMode=i,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function hU(t,e,a,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");i=t.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(A){return!(A!==Gn&&n.convert(A)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let P=A===$l&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==si&&n.convert(A)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ri&&!P)}function l(A){if(A==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=a.precision!==void 0?a.precision:"highp",d=l(u);d!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",d,"instead."),u=d);let h=a.logarithmicDepthBuffer===!0,f=a.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),c=t.getParameter(t.MAX_VERTEX_ATTRIBS),g=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),v=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),C=x>0,L=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:m,maxAttributes:c,maxVertexUniforms:g,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:C,maxSamples:L}}function pU(t){let e=this,a=null,n=0,i=!1,s=!1,r=new Ii,o=new st,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||i;return i=f,n=h.length,p},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){a=d(h,f,0)},this.setState=function(h,f,p){let x=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,c=t.get(h);if(!i||x===null||x.length===0||s&&!m)s?d(null):u();else{let g=s?0:n,v=g*4,y=c.clippingState||null;l.value=y,y=d(x,f,v,p);for(let C=0;C!==v;++C)y[C]=a[C];c.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=g}};function u(){l.value!==a&&(l.value=a,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(h,f,p,x){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=l.value,x!==!0||m===null){let c=p+_*4,g=f.matrixWorldInverse;o.getNormalMatrix(g),(m===null||m.length<c)&&(m=new Float32Array(c));for(let v=0,y=p;v!==_;++v,y+=4)r.copy(h[v]).applyMatrix4(g,o),r.normal.toArray(m,y),m[y+3]=r.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function mU(t){let e=new WeakMap;function a(r,o){return o===Gp?r.mapping=go:o===qp&&(r.mapping=xo),r}function n(r){if(r&&r.isTexture){let o=r.mapping;if(o===Gp||o===qp)if(e.has(r)){let l=e.get(r).texture;return a(l,r.mapping)}else{let l=r.image;if(l&&l.height>0){let u=new vp(l.height);return u.fromEquirectangularTexture(t,r),e.set(r,u),r.addEventListener("dispose",i),a(u.texture,r.mapping)}else return null}}return r}function i(r){let o=r.target;o.removeEventListener("dispose",i);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var nu=4,BT=[.125,.215,.35,.446,.526,.582],So=20,ly=new md,FT=new nt,uy=null,cy=0,dy=0,fy=!1,bo=(1+Math.sqrt(5))/2,au=1/bo,zT=[new ee(-bo,au,0),new ee(bo,au,0),new ee(-au,0,bo),new ee(au,0,bo),new ee(0,bo,-au),new ee(0,bo,au),new ee(-1,1,-1),new ee(1,1,-1),new ee(-1,1,1),new ee(1,1,1)],gU=new ee,su=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,a=0,n=.1,i=100,s={}){let{size:r=256,position:o=gU}=s;uy=this._renderer.getRenderTarget(),cy=this._renderer.getActiveCubeFace(),dy=this._renderer.getActiveMipmapLevel(),fy=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,o),a>0&&this._blur(l,0,0,a),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,a=null){return this._fromTexture(e,a)}fromCubemap(e,a=null){return this._fromTexture(e,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=VT(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=HT(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(uy,cy,dy),this._renderer.xr.enabled=fy,e.scissorTest=!1,Em(e,0,0,e.width,e.height)}_fromTexture(e,a){e.mapping===go||e.mapping===xo?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),uy=this._renderer.getRenderTarget(),cy=this._renderer.getActiveCubeFace(),dy=this._renderer.getActiveMipmapLevel(),fy=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=a||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),a=4*this._cubeSize,n={magFilter:ni,minFilter:ni,generateMipmaps:!1,type:$l,format:Gn,colorSpace:ho,depthBuffer:!1},i=kT(e,a,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==a){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kT(e,a,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xU(s)),this._blurMaterial=vU(s,e,a)}return i}_compileMaterial(e){let a=new Nt(this._lodPlanes[0],e);this._renderer.compile(a,ly)}_sceneToCubeUV(e,a,n,i,s){let l=new Na(90,1,a,n),u=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(FT),h.toneMapping=xs,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(i),h.clearDepth(),h.setRenderTarget(null));let _=new jc({name:"PMREM.Background",side:Ba,depthWrite:!1,depthTest:!1}),m=new Nt(new vr,_),c=!1,g=e.background;g?g.isColor&&(_.color.copy(g),e.background=null,c=!0):(_.color.copy(FT),c=!0);for(let v=0;v<6;v++){let y=v%3;y===0?(l.up.set(0,u[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+d[v],s.y,s.z)):y===1?(l.up.set(0,0,u[v]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+d[v],s.z)):(l.up.set(0,u[v],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+d[v]));let C=this._cubeSize;Em(i,y*C,v>2?C:0,C,C),h.setRenderTarget(i),c&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=f,e.background=g}_textureToCubeUV(e,a){let n=this._renderer,i=e.mapping===go||e.mapping===xo;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=VT()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=HT());let s=i?this._cubemapMaterial:this._equirectMaterial,r=new Nt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;let l=this._cubeSize;Em(a,0,0,3*l,2*l),n.setRenderTarget(a),n.render(r,ly)}_applyPMREM(e){let a=this._renderer,n=a.autoClear;a.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=zT[(i-s-1)%zT.length];this._blur(e,s-1,s,r,o)}a.autoClear=n}_blur(e,a,n,i,s){let r=this._pingPongRenderTarget;this._halfBlur(e,r,a,n,i,"latitudinal",s),this._halfBlur(r,e,n,n,i,"longitudinal",s)}_halfBlur(e,a,n,i,s,r,o){let l=this._renderer,u=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,h=new Nt(this._lodPlanes[i],u),f=u.uniforms,p=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*So-1),_=s/x,m=isFinite(s)?1+Math.floor(d*_):So;m>So&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${So}`);let c=[],g=0;for(let A=0;A<So;++A){let P=A/_,w=Math.exp(-P*P/2);c.push(w),A===0?g+=w:A<m&&(g+=2*w)}for(let A=0;A<c.length;A++)c[A]=c[A]/g;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=c,f.latitudinal.value=r==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:v}=this;f.dTheta.value=x,f.mipInt.value=v-n;let y=this._sizeLods[i],C=3*y*(i>v-nu?i-v+nu:0),L=4*(this._cubeSize-y);Em(a,C,L,3*y,2*y),l.setRenderTarget(a),l.render(h,ly)}};function xU(t){let e=[],a=[],n=[],i=t,s=t-nu+1+BT.length;for(let r=0;r<s;r++){let o=Math.pow(2,i);a.push(o);let l=1/o;r>t-nu?l=BT[r-t+nu-1]:r===0&&(l=0),n.push(l);let u=1/(o-2),d=-u,h=1+u,f=[d,d,h,d,h,h,d,d,h,h,d,h],p=6,x=6,_=3,m=2,c=1,g=new Float32Array(_*x*p),v=new Float32Array(m*x*p),y=new Float32Array(c*x*p);for(let L=0;L<p;L++){let A=L%3*2/3-1,P=L>2?0:-1,w=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];g.set(w,_*x*L),v.set(f,m*x*L);let S=[L,L,L,L,L,L];y.set(S,c*x*L)}let C=new Vn;C.setAttribute("position",new un(g,_)),C.setAttribute("uv",new un(v,m)),C.setAttribute("faceIndex",new un(y,c)),e.push(C),i>nu&&i--}return{lodPlanes:e,sizeLods:a,sigmas:n}}function kT(t,e,a){let n=new Ri(t,e,a);return n.texture.mapping=xd,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Em(t,e,a,n,i){t.viewport.set(e,a,n,i),t.scissor.set(e,a,n,i)}function vU(t,e,a){let n=new Float32Array(So),i=new ee(0,1,0);return new ii({name:"SphericalGaussianBlur",defines:{n:So,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Sy(),fragmentShader:`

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
		`,blending:gs,depthTest:!1,depthWrite:!1})}function HT(){return new ii({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sy(),fragmentShader:`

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
		`,blending:gs,depthTest:!1,depthWrite:!1})}function VT(){return new ii({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sy(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gs,depthTest:!1,depthWrite:!1})}function Sy(){return`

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
	`}function yU(t){let e=new WeakMap,a=null;function n(o){if(o&&o.isTexture){let l=o.mapping,u=l===Gp||l===qp,d=l===go||l===xo;if(u||d){let h=e.get(o),f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return a===null&&(a=new su(t)),h=u?a.fromEquirectangular(o,h):a.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let p=o.image;return u&&p&&p.height>0||d&&p&&i(p)?(a===null&&(a=new su(t)),h=u?a.fromEquirectangular(o):a.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function i(o){let l=0,u=6;for(let d=0;d<u;d++)o[d]!==void 0&&l++;return l===u}function s(o){let l=o.target;l.removeEventListener("dispose",s);let u=e.get(l);u!==void 0&&(e.delete(l),u.dispose())}function r(){e=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:n,dispose:r}}function _U(t){let e={};function a(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=t.getExtension(n)}return e[n]=i,i}return{has:function(n){return a(n)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(n){let i=a(n);return i===null&&Yl("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function bU(t,e,a,n){let i={},s=new WeakMap;function r(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let x in f.attributes)e.remove(f.attributes[x]);f.removeEventListener("dispose",r),delete i[f.id];let p=s.get(f);p&&(e.remove(p),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,a.memory.geometries--}function o(h,f){return i[f.id]===!0||(f.addEventListener("dispose",r),i[f.id]=!0,a.memory.geometries++),f}function l(h){let f=h.attributes;for(let p in f)e.update(f[p],t.ARRAY_BUFFER)}function u(h){let f=[],p=h.index,x=h.attributes.position,_=0;if(p!==null){let g=p.array;_=p.version;for(let v=0,y=g.length;v<y;v+=3){let C=g[v+0],L=g[v+1],A=g[v+2];f.push(C,L,L,A,A,C)}}else if(x!==void 0){let g=x.array;_=x.version;for(let v=0,y=g.length/3-1;v<y;v+=3){let C=v+0,L=v+1,A=v+2;f.push(C,L,L,A,A,C)}}else return;let m=new(ny(f)?ed:$c)(f,1);m.version=_;let c=s.get(h);c&&e.remove(c),s.set(h,m)}function d(h){let f=s.get(h);if(f){let p=h.index;p!==null&&f.version<p.version&&u(h)}else u(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:d}}function SU(t,e,a){let n;function i(f){n=f}let s,r;function o(f){s=f.type,r=f.bytesPerElement}function l(f,p){t.drawElements(n,p,s,f*r),a.update(p,n,1)}function u(f,p,x){x!==0&&(t.drawElementsInstanced(n,p,s,f*r,x),a.update(p,n,x))}function d(f,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,f,0,x);let m=0;for(let c=0;c<x;c++)m+=p[c];a.update(m,n,1)}function h(f,p,x,_){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let c=0;c<f.length;c++)u(f[c]/r,p[c],_[c]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,f,0,_,0,x);let c=0;for(let g=0;g<x;g++)c+=p[g]*_[g];a.update(c,n,1)}}this.setMode=i,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function MU(t){let e={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,r,o){switch(a.calls++,r){case t.TRIANGLES:a.triangles+=o*(s/3);break;case t.LINES:a.lines+=o*(s/2);break;case t.LINE_STRIP:a.lines+=o*(s-1);break;case t.LINE_LOOP:a.lines+=o*s;break;case t.POINTS:a.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:e,render:a,programs:null,autoReset:!0,reset:i,update:n}}function wU(t,e,a){let n=new WeakMap,i=new Rt;function s(r,o,l){let u=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0,f=n.get(o);if(f===void 0||f.count!==h){let w=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],g=o.morphAttributes.color||[],v=0;p===!0&&(v=1),x===!0&&(v=2),_===!0&&(v=3);let y=o.attributes.position.count*v,C=1;y>e.maxTextureSize&&(C=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let L=new Float32Array(y*C*4*h),A=new Jc(L,y,C,h);A.type=ri,A.needsUpdate=!0;let P=v*4;for(let S=0;S<h;S++){let E=m[S],U=c[S],te=g[S],le=y*C*4*S;for(let W=0;W<E.count;W++){let ne=W*P;p===!0&&(i.fromBufferAttribute(E,W),L[le+ne+0]=i.x,L[le+ne+1]=i.y,L[le+ne+2]=i.z,L[le+ne+3]=0),x===!0&&(i.fromBufferAttribute(U,W),L[le+ne+4]=i.x,L[le+ne+5]=i.y,L[le+ne+6]=i.z,L[le+ne+7]=0),_===!0&&(i.fromBufferAttribute(te,W),L[le+ne+8]=i.x,L[le+ne+9]=i.y,L[le+ne+10]=i.z,L[le+ne+11]=te.itemSize===4?i.w:1)}}f={count:h,texture:A,size:new ct(y,C)},n.set(o,f),o.addEventListener("dispose",w)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",r.morphTexture,a);else{let p=0;for(let _=0;_<u.length;_++)p+=u[_];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(t,"morphTargetBaseInfluence",x),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",f.texture,a),l.getUniforms().setValue(t,"morphTargetsTextureSize",f.size)}return{update:s}}function CU(t,e,a,n){let i=new WeakMap;function s(l){let u=n.render.frame,d=l.geometry,h=e.get(l,d);if(i.get(h)!==u&&(e.update(h),i.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),i.get(l)!==u&&(a.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&a.update(l.instanceColor,t.ARRAY_BUFFER),i.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;i.get(f)!==u&&(f.update(),i.set(f,u))}return h}function r(){i=new WeakMap}function o(l){let u=l.target;u.removeEventListener("dispose",o),a.remove(u.instanceMatrix),u.instanceColor!==null&&a.remove(u.instanceColor)}return{update:s,dispose:r}}var oL=new dn,GT=new sd(1,1),lL=new Jc,uL=new mp,cL=new ad,qT=[],XT=[],WT=new Float32Array(16),YT=new Float32Array(9),ZT=new Float32Array(4);function ru(t,e,a){let n=t[0];if(n<=0||n>0)return t;let i=e*a,s=qT[i];if(s===void 0&&(s=new Float32Array(i),qT[i]=s),e!==0){n.toArray(s,0);for(let r=1,o=0;r!==e;++r)o+=a,t[r].toArray(s,o)}return s}function xa(t,e){if(t.length!==e.length)return!1;for(let a=0,n=t.length;a<n;a++)if(t[a]!==e[a])return!1;return!0}function va(t,e){for(let a=0,n=e.length;a<n;a++)t[a]=e[a]}function Dm(t,e){let a=XT[e];a===void 0&&(a=new Int32Array(e),XT[e]=a);for(let n=0;n!==e;++n)a[n]=t.allocateTextureUnit();return a}function TU(t,e){let a=this.cache;a[0]!==e&&(t.uniform1f(this.addr,e),a[0]=e)}function LU(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(xa(a,e))return;t.uniform2fv(this.addr,e),va(a,e)}}function AU(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else if(e.r!==void 0)(a[0]!==e.r||a[1]!==e.g||a[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),a[0]=e.r,a[1]=e.g,a[2]=e.b);else{if(xa(a,e))return;t.uniform3fv(this.addr,e),va(a,e)}}function EU(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(xa(a,e))return;t.uniform4fv(this.addr,e),va(a,e)}}function IU(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(xa(a,e))return;t.uniformMatrix2fv(this.addr,!1,e),va(a,e)}else{if(xa(a,n))return;ZT.set(n),t.uniformMatrix2fv(this.addr,!1,ZT),va(a,n)}}function RU(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(xa(a,e))return;t.uniformMatrix3fv(this.addr,!1,e),va(a,e)}else{if(xa(a,n))return;YT.set(n),t.uniformMatrix3fv(this.addr,!1,YT),va(a,n)}}function DU(t,e){let a=this.cache,n=e.elements;if(n===void 0){if(xa(a,e))return;t.uniformMatrix4fv(this.addr,!1,e),va(a,e)}else{if(xa(a,n))return;WT.set(n),t.uniformMatrix4fv(this.addr,!1,WT),va(a,n)}}function PU(t,e){let a=this.cache;a[0]!==e&&(t.uniform1i(this.addr,e),a[0]=e)}function UU(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(xa(a,e))return;t.uniform2iv(this.addr,e),va(a,e)}}function NU(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(xa(a,e))return;t.uniform3iv(this.addr,e),va(a,e)}}function OU(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(xa(a,e))return;t.uniform4iv(this.addr,e),va(a,e)}}function BU(t,e){let a=this.cache;a[0]!==e&&(t.uniform1ui(this.addr,e),a[0]=e)}function FU(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(xa(a,e))return;t.uniform2uiv(this.addr,e),va(a,e)}}function zU(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(xa(a,e))return;t.uniform3uiv(this.addr,e),va(a,e)}}function kU(t,e){let a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(xa(a,e))return;t.uniform4uiv(this.addr,e),va(a,e)}}function HU(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i);let s;this.type===t.SAMPLER_2D_SHADOW?(GT.compareFunction=ty,s=GT):s=oL,a.setTexture2D(e||s,i)}function VU(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),a.setTexture3D(e||uL,i)}function GU(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),a.setTextureCube(e||cL,i)}function qU(t,e,a){let n=this.cache,i=a.allocateTextureUnit();n[0]!==i&&(t.uniform1i(this.addr,i),n[0]=i),a.setTexture2DArray(e||lL,i)}function XU(t){switch(t){case 5126:return TU;case 35664:return LU;case 35665:return AU;case 35666:return EU;case 35674:return IU;case 35675:return RU;case 35676:return DU;case 5124:case 35670:return PU;case 35667:case 35671:return UU;case 35668:case 35672:return NU;case 35669:case 35673:return OU;case 5125:return BU;case 36294:return FU;case 36295:return zU;case 36296:return kU;case 35678:case 36198:case 36298:case 36306:case 35682:return HU;case 35679:case 36299:case 36307:return VU;case 35680:case 36300:case 36308:case 36293:return GU;case 36289:case 36303:case 36311:case 36292:return qU}}function WU(t,e){t.uniform1fv(this.addr,e)}function YU(t,e){let a=ru(e,this.size,2);t.uniform2fv(this.addr,a)}function ZU(t,e){let a=ru(e,this.size,3);t.uniform3fv(this.addr,a)}function KU(t,e){let a=ru(e,this.size,4);t.uniform4fv(this.addr,a)}function JU(t,e){let a=ru(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,a)}function QU(t,e){let a=ru(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,a)}function jU(t,e){let a=ru(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,a)}function $U(t,e){t.uniform1iv(this.addr,e)}function eN(t,e){t.uniform2iv(this.addr,e)}function tN(t,e){t.uniform3iv(this.addr,e)}function aN(t,e){t.uniform4iv(this.addr,e)}function nN(t,e){t.uniform1uiv(this.addr,e)}function iN(t,e){t.uniform2uiv(this.addr,e)}function sN(t,e){t.uniform3uiv(this.addr,e)}function rN(t,e){t.uniform4uiv(this.addr,e)}function oN(t,e,a){let n=this.cache,i=e.length,s=Dm(a,i);xa(n,s)||(t.uniform1iv(this.addr,s),va(n,s));for(let r=0;r!==i;++r)a.setTexture2D(e[r]||oL,s[r])}function lN(t,e,a){let n=this.cache,i=e.length,s=Dm(a,i);xa(n,s)||(t.uniform1iv(this.addr,s),va(n,s));for(let r=0;r!==i;++r)a.setTexture3D(e[r]||uL,s[r])}function uN(t,e,a){let n=this.cache,i=e.length,s=Dm(a,i);xa(n,s)||(t.uniform1iv(this.addr,s),va(n,s));for(let r=0;r!==i;++r)a.setTextureCube(e[r]||cL,s[r])}function cN(t,e,a){let n=this.cache,i=e.length,s=Dm(a,i);xa(n,s)||(t.uniform1iv(this.addr,s),va(n,s));for(let r=0;r!==i;++r)a.setTexture2DArray(e[r]||lL,s[r])}function dN(t){switch(t){case 5126:return WU;case 35664:return YU;case 35665:return ZU;case 35666:return KU;case 35674:return JU;case 35675:return QU;case 35676:return jU;case 5124:case 35670:return $U;case 35667:case 35671:return eN;case 35668:case 35672:return tN;case 35669:case 35673:return aN;case 5125:return nN;case 36294:return iN;case 36295:return sN;case 36296:return rN;case 35678:case 36198:case 36298:case 36306:case 35682:return oN;case 35679:case 36299:case 36307:return lN;case 35680:case 36300:case 36308:case 36293:return uN;case 36289:case 36303:case 36311:case 36292:return cN}}var py=class{constructor(e,a,n){this.id=e,this.addr=n,this.cache=[],this.type=a.type,this.setValue=XU(a.type)}},my=class{constructor(e,a,n){this.id=e,this.addr=n,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=dN(a.type)}},gy=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,a,n){let i=this.seq;for(let s=0,r=i.length;s!==r;++s){let o=i[s];o.setValue(e,a[o.id],n)}}},hy=/(\w+)(\])?(\[|\.)?/g;function KT(t,e){t.seq.push(e),t.map[e.id]=e}function fN(t,e,a){let n=t.name,i=n.length;for(hy.lastIndex=0;;){let s=hy.exec(n),r=hy.lastIndex,o=s[1],l=s[2]==="]",u=s[3];if(l&&(o=o|0),u===void 0||u==="["&&r+2===i){KT(a,u===void 0?new py(o,t,e):new my(o,t,e));break}else{let h=a.map[o];h===void 0&&(h=new gy(o),KT(a,h)),a=h}}}var iu=class{constructor(e,a){this.seq=[],this.map={};let n=e.getProgramParameter(a,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=e.getActiveUniform(a,i),r=e.getUniformLocation(a,s.name);fN(s,r,this)}}setValue(e,a,n,i){let s=this.map[a];s!==void 0&&s.setValue(e,n,i)}setOptional(e,a,n){let i=a[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,a,n,i){for(let s=0,r=a.length;s!==r;++s){let o=a[s],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,a){let n=[];for(let i=0,s=e.length;i!==s;++i){let r=e[i];r.id in a&&n.push(r)}return n}};function JT(t,e,a){let n=t.createShader(e);return t.shaderSource(n,a),t.compileShader(n),n}var hN=37297,pN=0;function mN(t,e){let a=t.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,a.length);for(let r=i;r<s;r++){let o=r+1;n.push(`${o===e?">":" "} ${o}: ${a[r]}`)}return n.join(`
`)}var QT=new st;function gN(t){yt._getMatrix(QT,yt.workingColorSpace,t);let e=`mat3( ${QT.elements.map(a=>a.toFixed(4))} )`;switch(yt.getTransfer(t)){case Yc:return[e,"LinearTransferOETF"];case Dt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function jT(t,e,a){let n=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return a.toUpperCase()+`

`+s+`

`+mN(t.getShaderSource(e),o)}else return s}function xN(t,e){let a=gN(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}function vN(t,e){let a;switch(e){case mT:a="Linear";break;case gT:a="Reinhard";break;case xT:a="Cineon";break;case Vp:a="ACESFilmic";break;case yT:a="AgX";break;case _T:a="Neutral";break;case vT:a="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),a="Linear"}return"vec3 "+t+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}var Im=new ee;function yN(){yt.getLuminanceCoefficients(Im);let t=Im.x.toFixed(4),e=Im.y.toFixed(4),a=Im.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _N(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wd).join(`
`)}function bN(t){let e=[];for(let a in t){let n=t[a];n!==!1&&e.push("#define "+a+" "+n)}return e.join(`
`)}function SN(t,e){let a={},n=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=t.getActiveAttrib(e,i),r=s.name,o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),a[r]={type:s.type,location:t.getAttribLocation(e,r),locationSize:o}}return a}function wd(t){return t!==""}function $T(t,e){let a=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function eL(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var MN=/^[ \t]*#include +<([\w\d./]+)>/gm;function xy(t){return t.replace(MN,CN)}var wN=new Map;function CN(t,e){let a=rt[e];if(a===void 0){let n=wN.get(e);if(n!==void 0)a=rt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return xy(a)}var TN=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tL(t){return t.replace(TN,LN)}function LN(t,e,a,n){let i="";for(let s=parseInt(e);s<parseInt(a);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function aL(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}function AN(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Gv?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===ZC?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Ui&&(e="SHADOWMAP_TYPE_VSM"),e}function EN(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case go:case xo:e="ENVMAP_TYPE_CUBE";break;case xd:e="ENVMAP_TYPE_CUBE_UV";break}return e}function IN(t){let e="ENVMAP_MODE_REFLECTION";return t.envMap&&t.envMapMode===xo&&(e="ENVMAP_MODE_REFRACTION"),e}function RN(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case Hp:e="ENVMAP_BLENDING_MULTIPLY";break;case hT:e="ENVMAP_BLENDING_MIX";break;case pT:e="ENVMAP_BLENDING_ADD";break}return e}function DN(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let a=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:n,maxMip:a}}function PN(t,e,a,n){let i=t.getContext(),s=a.defines,r=a.vertexShader,o=a.fragmentShader,l=AN(a),u=EN(a),d=IN(a),h=RN(a),f=DN(a),p=_N(a),x=bN(s),_=i.createProgram(),m,c,g=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(m=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,x].filter(wd).join(`
`),m.length>0&&(m+=`
`),c=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,x].filter(wd).join(`
`),c.length>0&&(c+=`
`)):(m=[aL(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,x,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+d:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+l:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wd).join(`
`),c=[aL(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,x,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+u:"",a.envMap?"#define "+d:"",a.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+l:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==xs?"#define TONE_MAPPING":"",a.toneMapping!==xs?rt.tonemapping_pars_fragment:"",a.toneMapping!==xs?vN("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,xN("linearToOutputTexel",a.outputColorSpace),yN(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(wd).join(`
`)),r=xy(r),r=$T(r,a),r=eL(r,a),o=xy(o),o=$T(o,a),o=eL(o,a),r=tL(r),o=tL(o),a.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,c=["#define varying in",a.glslVersion===ay?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===ay?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+c);let v=g+m+r,y=g+c+o,C=JT(i,i.VERTEX_SHADER,v),L=JT(i,i.FRAGMENT_SHADER,y);i.attachShader(_,C),i.attachShader(_,L),a.index0AttributeName!==void 0?i.bindAttribLocation(_,0,a.index0AttributeName):a.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(E){if(t.debug.checkShaderErrors){let U=i.getProgramInfoLog(_)||"",te=i.getShaderInfoLog(C)||"",le=i.getShaderInfoLog(L)||"",W=U.trim(),ne=te.trim(),ge=le.trim(),Y=!0,de=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(Y=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(i,_,C,L);else{let ie=jT(i,C,"vertex"),Le=jT(i,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+W+`
`+ie+`
`+Le)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(ne===""||ge==="")&&(de=!1);de&&(E.diagnostics={runnable:Y,programLog:W,vertexShader:{log:ne,prefix:m},fragmentShader:{log:ge,prefix:c}})}i.deleteShader(C),i.deleteShader(L),P=new iu(i,_),w=SN(i,_)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let S=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(_,hN)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=pN++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=L,this}var UN=0,vy=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let a=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(a),s=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(e){let a=this.materialCache.get(e);for(let n of a)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let a=this.materialCache,n=a.get(e);return n===void 0&&(n=new Set,a.set(e,n)),n}_getShaderStage(e){let a=this.shaderCache,n=a.get(e);return n===void 0&&(n=new yy(e),a.set(e,n)),n}},yy=class{constructor(e){this.id=UN++,this.code=e,this.usedTimes=0}};function NN(t,e,a,n,i,s,r){let o=new Qc,l=new vy,u=new Set,d=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return u.add(w),w===0?"uv":`uv${w}`}function m(w,S,E,U,te){let le=U.fog,W=te.geometry,ne=w.isMeshStandardMaterial?U.environment:null,ge=(w.isMeshStandardMaterial?a:e).get(w.envMap||ne),Y=ge&&ge.mapping===xd?ge.image.height:null,de=x[w.type];w.precision!==null&&(p=i.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let ie=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Le=ie!==void 0?ie.length:0,xe=0;W.morphAttributes.position!==void 0&&(xe=1),W.morphAttributes.normal!==void 0&&(xe=2),W.morphAttributes.color!==void 0&&(xe=3);let Re,ve,me,$;if(de){let Xe=Oi[de];Re=Xe.vertexShader,ve=Xe.fragmentShader}else Re=w.vertexShader,ve=w.fragmentShader,l.update(w),me=l.getVertexShaderID(w),$=l.getFragmentShaderID(w);let M=t.getRenderTarget(),_e=t.state.buffers.depth.getReversed(),k=te.isInstancedMesh===!0,be=te.isBatchedMesh===!0,Ae=!!w.map,Ke=!!w.matcap,R=!!ge,we=!!w.aoMap,Ie=!!w.lightMap,De=!!w.bumpMap,Te=!!w.normalMap,Ge=!!w.displacementMap,Ce=!!w.emissiveMap,Fe=!!w.metalnessMap,Ne=!!w.roughnessMap,ke=w.anisotropy>0,D=w.clearcoat>0,b=w.dispersion>0,B=w.iridescence>0,G=w.sheen>0,ce=w.transmission>0,se=ke&&!!w.anisotropyMap,ue=D&&!!w.clearcoatMap,X=D&&!!w.clearcoatNormalMap,re=D&&!!w.clearcoatRoughnessMap,ae=B&&!!w.iridescenceMap,I=B&&!!w.iridescenceThicknessMap,fe=G&&!!w.sheenColorMap,q=G&&!!w.sheenRoughnessMap,Q=!!w.specularMap,K=!!w.specularColorMap,ye=!!w.specularIntensityMap,F=ce&&!!w.transmissionMap,N=ce&&!!w.thicknessMap,Z=!!w.gradientMap,he=!!w.alphaMap,oe=w.alphaTest>0,J=!!w.alphaHash,Ee=!!w.extensions,Be=xs;w.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(Be=t.toneMapping);let qe={shaderID:de,shaderType:w.type,shaderName:w.name,vertexShader:Re,fragmentShader:ve,defines:w.defines,customVertexShaderID:me,customFragmentShaderID:$,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:be,batchingColor:be&&te._colorsTexture!==null,instancing:k,instancingColor:k&&te.instanceColor!==null,instancingMorph:k&&te.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:M===null?t.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:ho,alphaToCoverage:!!w.alphaToCoverage,map:Ae,matcap:Ke,envMap:R,envMapMode:R&&ge.mapping,envMapCubeUVHeight:Y,aoMap:we,lightMap:Ie,bumpMap:De,normalMap:Te,displacementMap:f&&Ge,emissiveMap:Ce,normalMapObjectSpace:Te&&w.normalMapType===wT,normalMapTangentSpace:Te&&w.normalMapType===Lm,metalnessMap:Fe,roughnessMap:Ne,anisotropy:ke,anisotropyMap:se,clearcoat:D,clearcoatMap:ue,clearcoatNormalMap:X,clearcoatRoughnessMap:re,dispersion:b,iridescence:B,iridescenceMap:ae,iridescenceThicknessMap:I,sheen:G,sheenColorMap:fe,sheenRoughnessMap:q,specularMap:Q,specularColorMap:K,specularIntensityMap:ye,transmission:ce,transmissionMap:F,thicknessMap:N,gradientMap:Z,opaque:w.transparent===!1&&w.blending===co&&w.alphaToCoverage===!1,alphaMap:he,alphaTest:oe,alphaHash:J,combine:w.combine,mapUv:Ae&&_(w.map.channel),aoMapUv:we&&_(w.aoMap.channel),lightMapUv:Ie&&_(w.lightMap.channel),bumpMapUv:De&&_(w.bumpMap.channel),normalMapUv:Te&&_(w.normalMap.channel),displacementMapUv:Ge&&_(w.displacementMap.channel),emissiveMapUv:Ce&&_(w.emissiveMap.channel),metalnessMapUv:Fe&&_(w.metalnessMap.channel),roughnessMapUv:Ne&&_(w.roughnessMap.channel),anisotropyMapUv:se&&_(w.anisotropyMap.channel),clearcoatMapUv:ue&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:X&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ae&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:I&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:q&&_(w.sheenRoughnessMap.channel),specularMapUv:Q&&_(w.specularMap.channel),specularColorMapUv:K&&_(w.specularColorMap.channel),specularIntensityMapUv:ye&&_(w.specularIntensityMap.channel),transmissionMapUv:F&&_(w.transmissionMap.channel),thicknessMapUv:N&&_(w.thicknessMap.channel),alphaMapUv:he&&_(w.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Te||ke),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:te.isPoints===!0&&!!W.attributes.uv&&(Ae||he),fog:!!le,useFog:w.fog===!0,fogExp2:!!le&&le.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:_e,skinning:te.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Le,morphTextureStride:xe,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:t.shadowMap.enabled&&E.length>0,shadowMapType:t.shadowMap.type,toneMapping:Be,decodeVideoTexture:Ae&&w.map.isVideoTexture===!0&&yt.getTransfer(w.map.colorSpace)===Dt,decodeVideoTextureEmissive:Ce&&w.emissiveMap.isVideoTexture===!0&&yt.getTransfer(w.emissiveMap.colorSpace)===Dt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ni,flipSided:w.side===Ba,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ee&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&w.extensions.multiDraw===!0||be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return qe.vertexUv1s=u.has(1),qe.vertexUv2s=u.has(2),qe.vertexUv3s=u.has(3),u.clear(),qe}function c(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let E in w.defines)S.push(E),S.push(w.defines[E]);return w.isRawShaderMaterial===!1&&(g(S,w),v(S,w),S.push(t.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function g(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function v(w,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),w.push(o.mask)}function y(w){let S=x[w.type],E;if(S){let U=Oi[S];E=NT.clone(U.uniforms)}else E=w.uniforms;return E}function C(w,S){let E;for(let U=0,te=d.length;U<te;U++){let le=d[U];if(le.cacheKey===S){E=le,++E.usedTimes;break}}return E===void 0&&(E=new PN(t,S,w,s),d.push(E)),E}function L(w){if(--w.usedTimes===0){let S=d.indexOf(w);d[S]=d[d.length-1],d.pop(),w.destroy()}}function A(w){l.remove(w)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:c,getUniforms:y,acquireProgram:C,releaseProgram:L,releaseShaderCache:A,programs:d,dispose:P}}function ON(){let t=new WeakMap;function e(r){return t.has(r)}function a(r){let o=t.get(r);return o===void 0&&(o={},t.set(r,o)),o}function n(r){t.delete(r)}function i(r,o,l){t.get(r)[o]=l}function s(){t=new WeakMap}return{has:e,get:a,remove:n,update:i,dispose:s}}function BN(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function nL(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function iL(){let t=[],e=0,a=[],n=[],i=[];function s(){e=0,a.length=0,n.length=0,i.length=0}function r(h,f,p,x,_,m){let c=t[e];return c===void 0?(c={id:h.id,object:h,geometry:f,material:p,groupOrder:x,renderOrder:h.renderOrder,z:_,group:m},t[e]=c):(c.id=h.id,c.object=h,c.geometry=f,c.material=p,c.groupOrder=x,c.renderOrder=h.renderOrder,c.z=_,c.group=m),e++,c}function o(h,f,p,x,_,m){let c=r(h,f,p,x,_,m);p.transmission>0?n.push(c):p.transparent===!0?i.push(c):a.push(c)}function l(h,f,p,x,_,m){let c=r(h,f,p,x,_,m);p.transmission>0?n.unshift(c):p.transparent===!0?i.unshift(c):a.unshift(c)}function u(h,f){a.length>1&&a.sort(h||BN),n.length>1&&n.sort(f||nL),i.length>1&&i.sort(f||nL)}function d(){for(let h=e,f=t.length;h<f;h++){let p=t[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:a,transmissive:n,transparent:i,init:s,push:o,unshift:l,finish:d,sort:u}}function FN(){let t=new WeakMap;function e(n,i){let s=t.get(n),r;return s===void 0?(r=new iL,t.set(n,[r])):i>=s.length?(r=new iL,s.push(r)):r=s[i],r}function a(){t=new WeakMap}return{get:e,dispose:a}}function zN(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let a;switch(e.type){case"DirectionalLight":a={direction:new ee,color:new nt};break;case"SpotLight":a={position:new ee,direction:new ee,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new ee,color:new nt,distance:0,decay:0};break;case"HemisphereLight":a={direction:new ee,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":a={color:new nt,position:new ee,halfWidth:new ee,halfHeight:new ee};break}return t[e.id]=a,a}}}function kN(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let a;switch(e.type){case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=a,a}}}var HN=0;function VN(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function GN(t){let e=new zN,a=kN(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new ee);let i=new ee,s=new Kt,r=new Kt;function o(u){let d=0,h=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,x=0,_=0,m=0,c=0,g=0,v=0,y=0,C=0,L=0,A=0;u.sort(VN);for(let w=0,S=u.length;w<S;w++){let E=u[w],U=E.color,te=E.intensity,le=E.distance,W=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)d+=U.r*te,h+=U.g*te,f+=U.b*te;else if(E.isLightProbe){for(let ne=0;ne<9;ne++)n.probe[ne].addScaledVector(E.sh.coefficients[ne],te);A++}else if(E.isDirectionalLight){let ne=e.get(E);if(ne.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let ge=E.shadow,Y=a.get(E);Y.shadowIntensity=ge.intensity,Y.shadowBias=ge.bias,Y.shadowNormalBias=ge.normalBias,Y.shadowRadius=ge.radius,Y.shadowMapSize=ge.mapSize,n.directionalShadow[p]=Y,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=E.shadow.matrix,g++}n.directional[p]=ne,p++}else if(E.isSpotLight){let ne=e.get(E);ne.position.setFromMatrixPosition(E.matrixWorld),ne.color.copy(U).multiplyScalar(te),ne.distance=le,ne.coneCos=Math.cos(E.angle),ne.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),ne.decay=E.decay,n.spot[_]=ne;let ge=E.shadow;if(E.map&&(n.spotLightMap[C]=E.map,C++,ge.updateMatrices(E),E.castShadow&&L++),n.spotLightMatrix[_]=ge.matrix,E.castShadow){let Y=a.get(E);Y.shadowIntensity=ge.intensity,Y.shadowBias=ge.bias,Y.shadowNormalBias=ge.normalBias,Y.shadowRadius=ge.radius,Y.shadowMapSize=ge.mapSize,n.spotShadow[_]=Y,n.spotShadowMap[_]=W,y++}_++}else if(E.isRectAreaLight){let ne=e.get(E);ne.color.copy(U).multiplyScalar(te),ne.halfWidth.set(E.width*.5,0,0),ne.halfHeight.set(0,E.height*.5,0),n.rectArea[m]=ne,m++}else if(E.isPointLight){let ne=e.get(E);if(ne.color.copy(E.color).multiplyScalar(E.intensity),ne.distance=E.distance,ne.decay=E.decay,E.castShadow){let ge=E.shadow,Y=a.get(E);Y.shadowIntensity=ge.intensity,Y.shadowBias=ge.bias,Y.shadowNormalBias=ge.normalBias,Y.shadowRadius=ge.radius,Y.shadowMapSize=ge.mapSize,Y.shadowCameraNear=ge.camera.near,Y.shadowCameraFar=ge.camera.far,n.pointShadow[x]=Y,n.pointShadowMap[x]=W,n.pointShadowMatrix[x]=E.shadow.matrix,v++}n.point[x]=ne,x++}else if(E.isHemisphereLight){let ne=e.get(E);ne.skyColor.copy(E.color).multiplyScalar(te),ne.groundColor.copy(E.groundColor).multiplyScalar(te),n.hemi[c]=ne,c++}}m>0&&(t.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=He.LTC_FLOAT_1,n.rectAreaLTC2=He.LTC_FLOAT_2):(n.rectAreaLTC1=He.LTC_HALF_1,n.rectAreaLTC2=He.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=f;let P=n.hash;(P.directionalLength!==p||P.pointLength!==x||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==c||P.numDirectionalShadows!==g||P.numPointShadows!==v||P.numSpotShadows!==y||P.numSpotMaps!==C||P.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=x,n.hemi.length=c,n.directionalShadow.length=g,n.directionalShadowMap.length=g,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=g,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+C-L,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=A,P.directionalLength=p,P.pointLength=x,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=c,P.numDirectionalShadows=g,P.numPointShadows=v,P.numSpotShadows=y,P.numSpotMaps=C,P.numLightProbes=A,n.version=HN++)}function l(u,d){let h=0,f=0,p=0,x=0,_=0,m=d.matrixWorldInverse;for(let c=0,g=u.length;c<g;c++){let v=u[c];if(v.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),h++}else if(v.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let y=n.rectArea[x];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),r.identity(),s.copy(v.matrixWorld),s.premultiply(m),r.extractRotation(s),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),x++}else if(v.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function sL(t){let e=new GN(t),a=[],n=[];function i(d){u.camera=d,a.length=0,n.length=0}function s(d){a.push(d)}function r(d){n.push(d)}function o(){e.setup(a)}function l(d){e.setupView(a,d)}let u={lightsArray:a,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:u,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:r}}function qN(t){let e=new WeakMap;function a(i,s=0){let r=e.get(i),o;return r===void 0?(o=new sL(t),e.set(i,[o])):s>=r.length?(o=new sL(t),r.push(o)):o=r[s],o}function n(){e=new WeakMap}return{get:a,dispose:n}}var XN=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,WN=`uniform sampler2D shadow_pass;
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
}`;function YN(t,e,a){let n=new Jl,i=new ct,s=new ct,r=new Rt,o=new bp({depthPacking:MT}),l=new Sp,u={},d=a.maxTextureSize,h={[fs]:Ba,[Ba]:fs,[Ni]:Ni},f=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:XN,fragmentShader:WN}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let x=new Vn;x.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Nt(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gv;let c=this.type;this.render=function(L,A,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||L.length===0)return;let w=t.getRenderTarget(),S=t.getActiveCubeFace(),E=t.getActiveMipmapLevel(),U=t.state;U.setBlending(gs),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let te=c!==Ui&&this.type===Ui,le=c===Ui&&this.type!==Ui;for(let W=0,ne=L.length;W<ne;W++){let ge=L[W],Y=ge.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",ge,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;i.copy(Y.mapSize);let de=Y.getFrameExtents();if(i.multiply(de),s.copy(Y.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(s.x=Math.floor(d/de.x),i.x=s.x*de.x,Y.mapSize.x=s.x),i.y>d&&(s.y=Math.floor(d/de.y),i.y=s.y*de.y,Y.mapSize.y=s.y)),Y.map===null||te===!0||le===!0){let Le=this.type!==Ui?{minFilter:cn,magFilter:cn}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Ri(i.x,i.y,Le),Y.map.texture.name=ge.name+".shadowMap",Y.camera.updateProjectionMatrix()}t.setRenderTarget(Y.map),t.clear();let ie=Y.getViewportCount();for(let Le=0;Le<ie;Le++){let xe=Y.getViewport(Le);r.set(s.x*xe.x,s.y*xe.y,s.x*xe.z,s.y*xe.w),U.viewport(r),Y.updateMatrices(ge,Le),n=Y.getFrustum(),y(A,P,Y.camera,ge,this.type)}Y.isPointLightShadow!==!0&&this.type===Ui&&g(Y,P),Y.needsUpdate=!1}c=this.type,m.needsUpdate=!1,t.setRenderTarget(w,S,E)};function g(L,A){let P=e.update(_);f.defines.VSM_SAMPLES!==L.blurSamples&&(f.defines.VSM_SAMPLES=L.blurSamples,p.defines.VSM_SAMPLES=L.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new Ri(i.x,i.y)),f.uniforms.shadow_pass.value=L.map.texture,f.uniforms.resolution.value=L.mapSize,f.uniforms.radius.value=L.radius,t.setRenderTarget(L.mapPass),t.clear(),t.renderBufferDirect(A,null,P,f,_,null),p.uniforms.shadow_pass.value=L.mapPass.texture,p.uniforms.resolution.value=L.mapSize,p.uniforms.radius.value=L.radius,t.setRenderTarget(L.map),t.clear(),t.renderBufferDirect(A,null,P,p,_,null)}function v(L,A,P,w){let S=null,E=P.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(E!==void 0)S=E;else if(S=P.isPointLight===!0?l:o,t.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let U=S.uuid,te=A.uuid,le=u[U];le===void 0&&(le={},u[U]=le);let W=le[te];W===void 0&&(W=S.clone(),le[te]=W,A.addEventListener("dispose",C)),S=W}if(S.visible=A.visible,S.wireframe=A.wireframe,w===Ui?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:h[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,P.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let U=t.properties.get(S);U.light=P}return S}function y(L,A,P,w,S){if(L.visible===!1)return;if(L.layers.test(A.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&S===Ui)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,L.matrixWorld);let te=e.update(L),le=L.material;if(Array.isArray(le)){let W=te.groups;for(let ne=0,ge=W.length;ne<ge;ne++){let Y=W[ne],de=le[Y.materialIndex];if(de&&de.visible){let ie=v(L,de,w,S);L.onBeforeShadow(t,L,A,P,te,ie,Y),t.renderBufferDirect(P,null,te,ie,L,Y),L.onAfterShadow(t,L,A,P,te,ie,Y)}}}else if(le.visible){let W=v(L,le,w,S);L.onBeforeShadow(t,L,A,P,te,W,null),t.renderBufferDirect(P,null,te,W,L,null),L.onAfterShadow(t,L,A,P,te,W,null)}}let U=L.children;for(let te=0,le=U.length;te<le;te++)y(U[te],A,P,w,S)}function C(L){L.target.removeEventListener("dispose",C);for(let P in u){let w=u[P],S=L.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var ZN={[Up]:Np,[Op]:zp,[Bp]:kp,[fo]:Fp,[Np]:Up,[zp]:Op,[kp]:Bp,[Fp]:fo};function KN(t,e){function a(){let F=!1,N=new Rt,Z=null,he=new Rt(0,0,0,0);return{setMask:function(oe){Z!==oe&&!F&&(t.colorMask(oe,oe,oe,oe),Z=oe)},setLocked:function(oe){F=oe},setClear:function(oe,J,Ee,Be,qe){qe===!0&&(oe*=Be,J*=Be,Ee*=Be),N.set(oe,J,Ee,Be),he.equals(N)===!1&&(t.clearColor(oe,J,Ee,Be),he.copy(N))},reset:function(){F=!1,Z=null,he.set(-1,0,0,0)}}}function n(){let F=!1,N=!1,Z=null,he=null,oe=null;return{setReversed:function(J){if(N!==J){let Ee=e.get("EXT_clip_control");J?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT),N=J;let Be=oe;oe=null,this.setClear(Be)}},getReversed:function(){return N},setTest:function(J){J?M(t.DEPTH_TEST):_e(t.DEPTH_TEST)},setMask:function(J){Z!==J&&!F&&(t.depthMask(J),Z=J)},setFunc:function(J){if(N&&(J=ZN[J]),he!==J){switch(J){case Up:t.depthFunc(t.NEVER);break;case Np:t.depthFunc(t.ALWAYS);break;case Op:t.depthFunc(t.LESS);break;case fo:t.depthFunc(t.LEQUAL);break;case Bp:t.depthFunc(t.EQUAL);break;case Fp:t.depthFunc(t.GEQUAL);break;case zp:t.depthFunc(t.GREATER);break;case kp:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}he=J}},setLocked:function(J){F=J},setClear:function(J){oe!==J&&(N&&(J=1-J),t.clearDepth(J),oe=J)},reset:function(){F=!1,Z=null,he=null,oe=null,N=!1}}}function i(){let F=!1,N=null,Z=null,he=null,oe=null,J=null,Ee=null,Be=null,qe=null;return{setTest:function(Xe){F||(Xe?M(t.STENCIL_TEST):_e(t.STENCIL_TEST))},setMask:function(Xe){N!==Xe&&!F&&(t.stencilMask(Xe),N=Xe)},setFunc:function(Xe,Je,Pt){(Z!==Xe||he!==Je||oe!==Pt)&&(t.stencilFunc(Xe,Je,Pt),Z=Xe,he=Je,oe=Pt)},setOp:function(Xe,Je,Pt){(J!==Xe||Ee!==Je||Be!==Pt)&&(t.stencilOp(Xe,Je,Pt),J=Xe,Ee=Je,Be=Pt)},setLocked:function(Xe){F=Xe},setClear:function(Xe){qe!==Xe&&(t.clearStencil(Xe),qe=Xe)},reset:function(){F=!1,N=null,Z=null,he=null,oe=null,J=null,Ee=null,Be=null,qe=null}}}let s=new a,r=new n,o=new i,l=new WeakMap,u=new WeakMap,d={},h={},f=new WeakMap,p=[],x=null,_=!1,m=null,c=null,g=null,v=null,y=null,C=null,L=null,A=new nt(0,0,0),P=0,w=!1,S=null,E=null,U=null,te=null,le=null,W=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,ge=0,Y=t.getParameter(t.VERSION);Y.indexOf("WebGL")!==-1?(ge=parseFloat(/^WebGL (\d)/.exec(Y)[1]),ne=ge>=1):Y.indexOf("OpenGL ES")!==-1&&(ge=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),ne=ge>=2);let de=null,ie={},Le=t.getParameter(t.SCISSOR_BOX),xe=t.getParameter(t.VIEWPORT),Re=new Rt().fromArray(Le),ve=new Rt().fromArray(xe);function me(F,N,Z,he){let oe=new Uint8Array(4),J=t.createTexture();t.bindTexture(F,J),t.texParameteri(F,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(F,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ee=0;Ee<Z;Ee++)F===t.TEXTURE_3D||F===t.TEXTURE_2D_ARRAY?t.texImage3D(N,0,t.RGBA,1,1,he,0,t.RGBA,t.UNSIGNED_BYTE,oe):t.texImage2D(N+Ee,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,oe);return J}let $={};$[t.TEXTURE_2D]=me(t.TEXTURE_2D,t.TEXTURE_2D,1),$[t.TEXTURE_CUBE_MAP]=me(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[t.TEXTURE_2D_ARRAY]=me(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),$[t.TEXTURE_3D]=me(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),M(t.DEPTH_TEST),r.setFunc(fo),De(!1),Te(Vv),M(t.CULL_FACE),we(gs);function M(F){d[F]!==!0&&(t.enable(F),d[F]=!0)}function _e(F){d[F]!==!1&&(t.disable(F),d[F]=!1)}function k(F,N){return h[F]!==N?(t.bindFramebuffer(F,N),h[F]=N,F===t.DRAW_FRAMEBUFFER&&(h[t.FRAMEBUFFER]=N),F===t.FRAMEBUFFER&&(h[t.DRAW_FRAMEBUFFER]=N),!0):!1}function be(F,N){let Z=p,he=!1;if(F){Z=f.get(N),Z===void 0&&(Z=[],f.set(N,Z));let oe=F.textures;if(Z.length!==oe.length||Z[0]!==t.COLOR_ATTACHMENT0){for(let J=0,Ee=oe.length;J<Ee;J++)Z[J]=t.COLOR_ATTACHMENT0+J;Z.length=oe.length,he=!0}}else Z[0]!==t.BACK&&(Z[0]=t.BACK,he=!0);he&&t.drawBuffers(Z)}function Ae(F){return x!==F?(t.useProgram(F),x=F,!0):!1}let Ke={[gr]:t.FUNC_ADD,[JC]:t.FUNC_SUBTRACT,[QC]:t.FUNC_REVERSE_SUBTRACT};Ke[jC]=t.MIN,Ke[$C]=t.MAX;let R={[eT]:t.ZERO,[tT]:t.ONE,[aT]:t.SRC_COLOR,[op]:t.SRC_ALPHA,[lT]:t.SRC_ALPHA_SATURATE,[rT]:t.DST_COLOR,[iT]:t.DST_ALPHA,[nT]:t.ONE_MINUS_SRC_COLOR,[lp]:t.ONE_MINUS_SRC_ALPHA,[oT]:t.ONE_MINUS_DST_COLOR,[sT]:t.ONE_MINUS_DST_ALPHA,[uT]:t.CONSTANT_COLOR,[cT]:t.ONE_MINUS_CONSTANT_COLOR,[dT]:t.CONSTANT_ALPHA,[fT]:t.ONE_MINUS_CONSTANT_ALPHA};function we(F,N,Z,he,oe,J,Ee,Be,qe,Xe){if(F===gs){_===!0&&(_e(t.BLEND),_=!1);return}if(_===!1&&(M(t.BLEND),_=!0),F!==KC){if(F!==m||Xe!==w){if((c!==gr||y!==gr)&&(t.blendEquation(t.FUNC_ADD),c=gr,y=gr),Xe)switch(F){case co:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case qv:t.blendFunc(t.ONE,t.ONE);break;case Xv:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Wv:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case co:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case qv:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Xv:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wv:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}g=null,v=null,C=null,L=null,A.set(0,0,0),P=0,m=F,w=Xe}return}oe=oe||N,J=J||Z,Ee=Ee||he,(N!==c||oe!==y)&&(t.blendEquationSeparate(Ke[N],Ke[oe]),c=N,y=oe),(Z!==g||he!==v||J!==C||Ee!==L)&&(t.blendFuncSeparate(R[Z],R[he],R[J],R[Ee]),g=Z,v=he,C=J,L=Ee),(Be.equals(A)===!1||qe!==P)&&(t.blendColor(Be.r,Be.g,Be.b,qe),A.copy(Be),P=qe),m=F,w=!1}function Ie(F,N){F.side===Ni?_e(t.CULL_FACE):M(t.CULL_FACE);let Z=F.side===Ba;N&&(Z=!Z),De(Z),F.blending===co&&F.transparent===!1?we(gs):we(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),r.setFunc(F.depthFunc),r.setTest(F.depthTest),r.setMask(F.depthWrite),s.setMask(F.colorWrite);let he=F.stencilWrite;o.setTest(he),he&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ce(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?M(t.SAMPLE_ALPHA_TO_COVERAGE):_e(t.SAMPLE_ALPHA_TO_COVERAGE)}function De(F){S!==F&&(F?t.frontFace(t.CW):t.frontFace(t.CCW),S=F)}function Te(F){F!==WC?(M(t.CULL_FACE),F!==E&&(F===Vv?t.cullFace(t.BACK):F===YC?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):_e(t.CULL_FACE),E=F}function Ge(F){F!==U&&(ne&&t.lineWidth(F),U=F)}function Ce(F,N,Z){F?(M(t.POLYGON_OFFSET_FILL),(te!==N||le!==Z)&&(t.polygonOffset(N,Z),te=N,le=Z)):_e(t.POLYGON_OFFSET_FILL)}function Fe(F){F?M(t.SCISSOR_TEST):_e(t.SCISSOR_TEST)}function Ne(F){F===void 0&&(F=t.TEXTURE0+W-1),de!==F&&(t.activeTexture(F),de=F)}function ke(F,N,Z){Z===void 0&&(de===null?Z=t.TEXTURE0+W-1:Z=de);let he=ie[Z];he===void 0&&(he={type:void 0,texture:void 0},ie[Z]=he),(he.type!==F||he.texture!==N)&&(de!==Z&&(t.activeTexture(Z),de=Z),t.bindTexture(F,N||$[F]),he.type=F,he.texture=N)}function D(){let F=ie[de];F!==void 0&&F.type!==void 0&&(t.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function b(){try{t.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function B(){try{t.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function G(){try{t.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ce(){try{t.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function se(){try{t.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ue(){try{t.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function X(){try{t.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function re(){try{t.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ae(){try{t.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function I(){try{t.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function fe(F){Re.equals(F)===!1&&(t.scissor(F.x,F.y,F.z,F.w),Re.copy(F))}function q(F){ve.equals(F)===!1&&(t.viewport(F.x,F.y,F.z,F.w),ve.copy(F))}function Q(F,N){let Z=u.get(N);Z===void 0&&(Z=new WeakMap,u.set(N,Z));let he=Z.get(F);he===void 0&&(he=t.getUniformBlockIndex(N,F.name),Z.set(F,he))}function K(F,N){let he=u.get(N).get(F);l.get(N)!==he&&(t.uniformBlockBinding(N,he,F.__bindingPointIndex),l.set(N,he))}function ye(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),r.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),d={},de=null,ie={},h={},f=new WeakMap,p=[],x=null,_=!1,m=null,c=null,g=null,v=null,y=null,C=null,L=null,A=new nt(0,0,0),P=0,w=!1,S=null,E=null,U=null,te=null,le=null,Re.set(0,0,t.canvas.width,t.canvas.height),ve.set(0,0,t.canvas.width,t.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:M,disable:_e,bindFramebuffer:k,drawBuffers:be,useProgram:Ae,setBlending:we,setMaterial:Ie,setFlipSided:De,setCullFace:Te,setLineWidth:Ge,setPolygonOffset:Ce,setScissorTest:Fe,activeTexture:Ne,bindTexture:ke,unbindTexture:D,compressedTexImage2D:b,compressedTexImage3D:B,texImage2D:ae,texImage3D:I,updateUBOMapping:Q,uniformBlockBinding:K,texStorage2D:X,texStorage3D:re,texSubImage2D:G,texSubImage3D:ce,compressedTexSubImage2D:se,compressedTexSubImage3D:ue,scissor:fe,viewport:q,reset:ye}}function JN(t,e,a,n,i,s,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new ct,d=new WeakMap,h,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(D,b){return p?new OffscreenCanvas(D,b):Kc("canvas")}function _(D,b,B){let G=1,ce=ke(D);if((ce.width>B||ce.height>B)&&(G=B/Math.max(ce.width,ce.height)),G<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let se=Math.floor(G*ce.width),ue=Math.floor(G*ce.height);h===void 0&&(h=x(se,ue));let X=b?x(se,ue):h;return X.width=se,X.height=ue,X.getContext("2d").drawImage(D,0,0,se,ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+se+"x"+ue+")."),X}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),D;return D}function m(D){return D.generateMipmaps}function c(D){t.generateMipmap(D)}function g(D){return D.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?t.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function v(D,b,B,G,ce=!1){if(D!==null){if(t[D]!==void 0)return t[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let se=b;if(b===t.RED&&(B===t.FLOAT&&(se=t.R32F),B===t.HALF_FLOAT&&(se=t.R16F),B===t.UNSIGNED_BYTE&&(se=t.R8)),b===t.RED_INTEGER&&(B===t.UNSIGNED_BYTE&&(se=t.R8UI),B===t.UNSIGNED_SHORT&&(se=t.R16UI),B===t.UNSIGNED_INT&&(se=t.R32UI),B===t.BYTE&&(se=t.R8I),B===t.SHORT&&(se=t.R16I),B===t.INT&&(se=t.R32I)),b===t.RG&&(B===t.FLOAT&&(se=t.RG32F),B===t.HALF_FLOAT&&(se=t.RG16F),B===t.UNSIGNED_BYTE&&(se=t.RG8)),b===t.RG_INTEGER&&(B===t.UNSIGNED_BYTE&&(se=t.RG8UI),B===t.UNSIGNED_SHORT&&(se=t.RG16UI),B===t.UNSIGNED_INT&&(se=t.RG32UI),B===t.BYTE&&(se=t.RG8I),B===t.SHORT&&(se=t.RG16I),B===t.INT&&(se=t.RG32I)),b===t.RGB_INTEGER&&(B===t.UNSIGNED_BYTE&&(se=t.RGB8UI),B===t.UNSIGNED_SHORT&&(se=t.RGB16UI),B===t.UNSIGNED_INT&&(se=t.RGB32UI),B===t.BYTE&&(se=t.RGB8I),B===t.SHORT&&(se=t.RGB16I),B===t.INT&&(se=t.RGB32I)),b===t.RGBA_INTEGER&&(B===t.UNSIGNED_BYTE&&(se=t.RGBA8UI),B===t.UNSIGNED_SHORT&&(se=t.RGBA16UI),B===t.UNSIGNED_INT&&(se=t.RGBA32UI),B===t.BYTE&&(se=t.RGBA8I),B===t.SHORT&&(se=t.RGBA16I),B===t.INT&&(se=t.RGBA32I)),b===t.RGB&&(B===t.UNSIGNED_INT_5_9_9_9_REV&&(se=t.RGB9_E5),B===t.UNSIGNED_INT_10F_11F_11F_REV&&(se=t.R11F_G11F_B10F)),b===t.RGBA){let ue=ce?Yc:yt.getTransfer(G);B===t.FLOAT&&(se=t.RGBA32F),B===t.HALF_FLOAT&&(se=t.RGBA16F),B===t.UNSIGNED_BYTE&&(se=ue===Dt?t.SRGB8_ALPHA8:t.RGBA8),B===t.UNSIGNED_SHORT_4_4_4_4&&(se=t.RGBA4),B===t.UNSIGNED_SHORT_5_5_5_1&&(se=t.RGB5_A1)}return(se===t.R16F||se===t.R32F||se===t.RG16F||se===t.RG32F||se===t.RGBA16F||se===t.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function y(D,b){let B;return D?b===null||b===Mr||b===eu?B=t.DEPTH24_STENCIL8:b===ri?B=t.DEPTH32F_STENCIL8:b===jl&&(B=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Mr||b===eu?B=t.DEPTH_COMPONENT24:b===ri?B=t.DEPTH_COMPONENT32F:b===jl&&(B=t.DEPTH_COMPONENT16),B}function C(D,b){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==cn&&D.minFilter!==ni?Math.log2(Math.max(b.width,b.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?b.mipmaps.length:1}function L(D){let b=D.target;b.removeEventListener("dispose",L),P(b),b.isVideoTexture&&d.delete(b)}function A(D){let b=D.target;b.removeEventListener("dispose",A),S(b)}function P(D){let b=n.get(D);if(b.__webglInit===void 0)return;let B=D.source,G=f.get(B);if(G){let ce=G[b.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&w(D),Object.keys(G).length===0&&f.delete(B)}n.remove(D)}function w(D){let b=n.get(D);t.deleteTexture(b.__webglTexture);let B=D.source,G=f.get(B);delete G[b.__cacheKey],r.memory.textures--}function S(D){let b=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(b.__webglFramebuffer[G]))for(let ce=0;ce<b.__webglFramebuffer[G].length;ce++)t.deleteFramebuffer(b.__webglFramebuffer[G][ce]);else t.deleteFramebuffer(b.__webglFramebuffer[G]);b.__webglDepthbuffer&&t.deleteRenderbuffer(b.__webglDepthbuffer[G])}else{if(Array.isArray(b.__webglFramebuffer))for(let G=0;G<b.__webglFramebuffer.length;G++)t.deleteFramebuffer(b.__webglFramebuffer[G]);else t.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&t.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&t.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let G=0;G<b.__webglColorRenderbuffer.length;G++)b.__webglColorRenderbuffer[G]&&t.deleteRenderbuffer(b.__webglColorRenderbuffer[G]);b.__webglDepthRenderbuffer&&t.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let B=D.textures;for(let G=0,ce=B.length;G<ce;G++){let se=n.get(B[G]);se.__webglTexture&&(t.deleteTexture(se.__webglTexture),r.memory.textures--),n.remove(B[G])}n.remove(D)}let E=0;function U(){E=0}function te(){let D=E;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),E+=1,D}function le(D){let b=[];return b.push(D.wrapS),b.push(D.wrapT),b.push(D.wrapR||0),b.push(D.magFilter),b.push(D.minFilter),b.push(D.anisotropy),b.push(D.internalFormat),b.push(D.format),b.push(D.type),b.push(D.generateMipmaps),b.push(D.premultiplyAlpha),b.push(D.flipY),b.push(D.unpackAlignment),b.push(D.colorSpace),b.join()}function W(D,b){let B=n.get(D);if(D.isVideoTexture&&Fe(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&B.__version!==D.version){let G=D.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(B,D,b);return}}else D.isExternalTexture&&(B.__webglTexture=D.sourceTexture?D.sourceTexture:null);a.bindTexture(t.TEXTURE_2D,B.__webglTexture,t.TEXTURE0+b)}function ne(D,b){let B=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&B.__version!==D.version){$(B,D,b);return}a.bindTexture(t.TEXTURE_2D_ARRAY,B.__webglTexture,t.TEXTURE0+b)}function ge(D,b){let B=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&B.__version!==D.version){$(B,D,b);return}a.bindTexture(t.TEXTURE_3D,B.__webglTexture,t.TEXTURE0+b)}function Y(D,b){let B=n.get(D);if(D.version>0&&B.__version!==D.version){M(B,D,b);return}a.bindTexture(t.TEXTURE_CUBE_MAP,B.__webglTexture,t.TEXTURE0+b)}let de={[up]:t.REPEAT,[mr]:t.CLAMP_TO_EDGE,[cp]:t.MIRRORED_REPEAT},ie={[cn]:t.NEAREST,[bT]:t.NEAREST_MIPMAP_NEAREST,[vd]:t.NEAREST_MIPMAP_LINEAR,[ni]:t.LINEAR,[Xp]:t.LINEAR_MIPMAP_NEAREST,[Sr]:t.LINEAR_MIPMAP_LINEAR},Le={[CT]:t.NEVER,[RT]:t.ALWAYS,[TT]:t.LESS,[ty]:t.LEQUAL,[LT]:t.EQUAL,[IT]:t.GEQUAL,[AT]:t.GREATER,[ET]:t.NOTEQUAL};function xe(D,b){if(b.type===ri&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===ni||b.magFilter===Xp||b.magFilter===vd||b.magFilter===Sr||b.minFilter===ni||b.minFilter===Xp||b.minFilter===vd||b.minFilter===Sr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(D,t.TEXTURE_WRAP_S,de[b.wrapS]),t.texParameteri(D,t.TEXTURE_WRAP_T,de[b.wrapT]),(D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY)&&t.texParameteri(D,t.TEXTURE_WRAP_R,de[b.wrapR]),t.texParameteri(D,t.TEXTURE_MAG_FILTER,ie[b.magFilter]),t.texParameteri(D,t.TEXTURE_MIN_FILTER,ie[b.minFilter]),b.compareFunction&&(t.texParameteri(D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(D,t.TEXTURE_COMPARE_FUNC,Le[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===cn||b.minFilter!==vd&&b.minFilter!==Sr||b.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");t.texParameterf(D,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Re(D,b){let B=!1;D.__webglInit===void 0&&(D.__webglInit=!0,b.addEventListener("dispose",L));let G=b.source,ce=f.get(G);ce===void 0&&(ce={},f.set(G,ce));let se=le(b);if(se!==D.__cacheKey){ce[se]===void 0&&(ce[se]={texture:t.createTexture(),usedTimes:0},r.memory.textures++,B=!0),ce[se].usedTimes++;let ue=ce[D.__cacheKey];ue!==void 0&&(ce[D.__cacheKey].usedTimes--,ue.usedTimes===0&&w(b)),D.__cacheKey=se,D.__webglTexture=ce[se].texture}return B}function ve(D,b,B){return Math.floor(Math.floor(D/B)/b)}function me(D,b,B,G){let se=D.updateRanges;if(se.length===0)a.texSubImage2D(t.TEXTURE_2D,0,0,0,b.width,b.height,B,G,b.data);else{se.sort((I,fe)=>I.start-fe.start);let ue=0;for(let I=1;I<se.length;I++){let fe=se[ue],q=se[I],Q=fe.start+fe.count,K=ve(q.start,b.width,4),ye=ve(fe.start,b.width,4);q.start<=Q+1&&K===ye&&ve(q.start+q.count-1,b.width,4)===K?fe.count=Math.max(fe.count,q.start+q.count-fe.start):(++ue,se[ue]=q)}se.length=ue+1;let X=t.getParameter(t.UNPACK_ROW_LENGTH),re=t.getParameter(t.UNPACK_SKIP_PIXELS),ae=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,b.width);for(let I=0,fe=se.length;I<fe;I++){let q=se[I],Q=Math.floor(q.start/4),K=Math.ceil(q.count/4),ye=Q%b.width,F=Math.floor(Q/b.width),N=K,Z=1;t.pixelStorei(t.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(t.UNPACK_SKIP_ROWS,F),a.texSubImage2D(t.TEXTURE_2D,0,ye,F,N,Z,B,G,b.data)}D.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,X),t.pixelStorei(t.UNPACK_SKIP_PIXELS,re),t.pixelStorei(t.UNPACK_SKIP_ROWS,ae)}}function $(D,b,B){let G=t.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(G=t.TEXTURE_2D_ARRAY),b.isData3DTexture&&(G=t.TEXTURE_3D);let ce=Re(D,b),se=b.source;a.bindTexture(G,D.__webglTexture,t.TEXTURE0+B);let ue=n.get(se);if(se.version!==ue.__version||ce===!0){a.activeTexture(t.TEXTURE0+B);let X=yt.getPrimaries(yt.workingColorSpace),re=b.colorSpace===vs?null:yt.getPrimaries(b.colorSpace),ae=b.colorSpace===vs||X===re?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let I=_(b.image,!1,i.maxTextureSize);I=Ne(b,I);let fe=s.convert(b.format,b.colorSpace),q=s.convert(b.type),Q=v(b.internalFormat,fe,q,b.colorSpace,b.isVideoTexture);xe(G,b);let K,ye=b.mipmaps,F=b.isVideoTexture!==!0,N=ue.__version===void 0||ce===!0,Z=se.dataReady,he=C(b,I);if(b.isDepthTexture)Q=y(b.format===tu,b.type),N&&(F?a.texStorage2D(t.TEXTURE_2D,1,Q,I.width,I.height):a.texImage2D(t.TEXTURE_2D,0,Q,I.width,I.height,0,fe,q,null));else if(b.isDataTexture)if(ye.length>0){F&&N&&a.texStorage2D(t.TEXTURE_2D,he,Q,ye[0].width,ye[0].height);for(let oe=0,J=ye.length;oe<J;oe++)K=ye[oe],F?Z&&a.texSubImage2D(t.TEXTURE_2D,oe,0,0,K.width,K.height,fe,q,K.data):a.texImage2D(t.TEXTURE_2D,oe,Q,K.width,K.height,0,fe,q,K.data);b.generateMipmaps=!1}else F?(N&&a.texStorage2D(t.TEXTURE_2D,he,Q,I.width,I.height),Z&&me(b,I,fe,q)):a.texImage2D(t.TEXTURE_2D,0,Q,I.width,I.height,0,fe,q,I.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){F&&N&&a.texStorage3D(t.TEXTURE_2D_ARRAY,he,Q,ye[0].width,ye[0].height,I.depth);for(let oe=0,J=ye.length;oe<J;oe++)if(K=ye[oe],b.format!==Gn)if(fe!==null)if(F){if(Z)if(b.layerUpdates.size>0){let Ee=oy(K.width,K.height,b.format,b.type);for(let Be of b.layerUpdates){let qe=K.data.subarray(Be*Ee/K.data.BYTES_PER_ELEMENT,(Be+1)*Ee/K.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,oe,0,0,Be,K.width,K.height,1,fe,qe)}b.clearLayerUpdates()}else a.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,oe,0,0,0,K.width,K.height,I.depth,fe,K.data)}else a.compressedTexImage3D(t.TEXTURE_2D_ARRAY,oe,Q,K.width,K.height,I.depth,0,K.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else F?Z&&a.texSubImage3D(t.TEXTURE_2D_ARRAY,oe,0,0,0,K.width,K.height,I.depth,fe,q,K.data):a.texImage3D(t.TEXTURE_2D_ARRAY,oe,Q,K.width,K.height,I.depth,0,fe,q,K.data)}else{F&&N&&a.texStorage2D(t.TEXTURE_2D,he,Q,ye[0].width,ye[0].height);for(let oe=0,J=ye.length;oe<J;oe++)K=ye[oe],b.format!==Gn?fe!==null?F?Z&&a.compressedTexSubImage2D(t.TEXTURE_2D,oe,0,0,K.width,K.height,fe,K.data):a.compressedTexImage2D(t.TEXTURE_2D,oe,Q,K.width,K.height,0,K.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):F?Z&&a.texSubImage2D(t.TEXTURE_2D,oe,0,0,K.width,K.height,fe,q,K.data):a.texImage2D(t.TEXTURE_2D,oe,Q,K.width,K.height,0,fe,q,K.data)}else if(b.isDataArrayTexture)if(F){if(N&&a.texStorage3D(t.TEXTURE_2D_ARRAY,he,Q,I.width,I.height,I.depth),Z)if(b.layerUpdates.size>0){let oe=oy(I.width,I.height,b.format,b.type);for(let J of b.layerUpdates){let Ee=I.data.subarray(J*oe/I.data.BYTES_PER_ELEMENT,(J+1)*oe/I.data.BYTES_PER_ELEMENT);a.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,J,I.width,I.height,1,fe,q,Ee)}b.clearLayerUpdates()}else a.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,I.width,I.height,I.depth,fe,q,I.data)}else a.texImage3D(t.TEXTURE_2D_ARRAY,0,Q,I.width,I.height,I.depth,0,fe,q,I.data);else if(b.isData3DTexture)F?(N&&a.texStorage3D(t.TEXTURE_3D,he,Q,I.width,I.height,I.depth),Z&&a.texSubImage3D(t.TEXTURE_3D,0,0,0,0,I.width,I.height,I.depth,fe,q,I.data)):a.texImage3D(t.TEXTURE_3D,0,Q,I.width,I.height,I.depth,0,fe,q,I.data);else if(b.isFramebufferTexture){if(N)if(F)a.texStorage2D(t.TEXTURE_2D,he,Q,I.width,I.height);else{let oe=I.width,J=I.height;for(let Ee=0;Ee<he;Ee++)a.texImage2D(t.TEXTURE_2D,Ee,Q,oe,J,0,fe,q,null),oe>>=1,J>>=1}}else if(ye.length>0){if(F&&N){let oe=ke(ye[0]);a.texStorage2D(t.TEXTURE_2D,he,Q,oe.width,oe.height)}for(let oe=0,J=ye.length;oe<J;oe++)K=ye[oe],F?Z&&a.texSubImage2D(t.TEXTURE_2D,oe,0,0,fe,q,K):a.texImage2D(t.TEXTURE_2D,oe,Q,fe,q,K);b.generateMipmaps=!1}else if(F){if(N){let oe=ke(I);a.texStorage2D(t.TEXTURE_2D,he,Q,oe.width,oe.height)}Z&&a.texSubImage2D(t.TEXTURE_2D,0,0,0,fe,q,I)}else a.texImage2D(t.TEXTURE_2D,0,Q,fe,q,I);m(b)&&c(G),ue.__version=se.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function M(D,b,B){if(b.image.length!==6)return;let G=Re(D,b),ce=b.source;a.bindTexture(t.TEXTURE_CUBE_MAP,D.__webglTexture,t.TEXTURE0+B);let se=n.get(ce);if(ce.version!==se.__version||G===!0){a.activeTexture(t.TEXTURE0+B);let ue=yt.getPrimaries(yt.workingColorSpace),X=b.colorSpace===vs?null:yt.getPrimaries(b.colorSpace),re=b.colorSpace===vs||ue===X?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let ae=b.isCompressedTexture||b.image[0].isCompressedTexture,I=b.image[0]&&b.image[0].isDataTexture,fe=[];for(let J=0;J<6;J++)!ae&&!I?fe[J]=_(b.image[J],!0,i.maxCubemapSize):fe[J]=I?b.image[J].image:b.image[J],fe[J]=Ne(b,fe[J]);let q=fe[0],Q=s.convert(b.format,b.colorSpace),K=s.convert(b.type),ye=v(b.internalFormat,Q,K,b.colorSpace),F=b.isVideoTexture!==!0,N=se.__version===void 0||G===!0,Z=ce.dataReady,he=C(b,q);xe(t.TEXTURE_CUBE_MAP,b);let oe;if(ae){F&&N&&a.texStorage2D(t.TEXTURE_CUBE_MAP,he,ye,q.width,q.height);for(let J=0;J<6;J++){oe=fe[J].mipmaps;for(let Ee=0;Ee<oe.length;Ee++){let Be=oe[Ee];b.format!==Gn?Q!==null?F?Z&&a.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ee,0,0,Be.width,Be.height,Q,Be.data):a.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ee,ye,Be.width,Be.height,0,Be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):F?Z&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ee,0,0,Be.width,Be.height,Q,K,Be.data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ee,ye,Be.width,Be.height,0,Q,K,Be.data)}}}else{if(oe=b.mipmaps,F&&N){oe.length>0&&he++;let J=ke(fe[0]);a.texStorage2D(t.TEXTURE_CUBE_MAP,he,ye,J.width,J.height)}for(let J=0;J<6;J++)if(I){F?Z&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,fe[J].width,fe[J].height,Q,K,fe[J].data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ye,fe[J].width,fe[J].height,0,Q,K,fe[J].data);for(let Ee=0;Ee<oe.length;Ee++){let qe=oe[Ee].image[J].image;F?Z&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ee+1,0,0,qe.width,qe.height,Q,K,qe.data):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ee+1,ye,qe.width,qe.height,0,Q,K,qe.data)}}else{F?Z&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Q,K,fe[J]):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,ye,Q,K,fe[J]);for(let Ee=0;Ee<oe.length;Ee++){let Be=oe[Ee];F?Z&&a.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ee+1,0,0,Q,K,Be.image[J]):a.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+J,Ee+1,ye,Q,K,Be.image[J])}}}m(b)&&c(t.TEXTURE_CUBE_MAP),se.__version=ce.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function _e(D,b,B,G,ce,se){let ue=s.convert(B.format,B.colorSpace),X=s.convert(B.type),re=v(B.internalFormat,ue,X,B.colorSpace),ae=n.get(b),I=n.get(B);if(I.__renderTarget=b,!ae.__hasExternalTextures){let fe=Math.max(1,b.width>>se),q=Math.max(1,b.height>>se);ce===t.TEXTURE_3D||ce===t.TEXTURE_2D_ARRAY?a.texImage3D(ce,se,re,fe,q,b.depth,0,ue,X,null):a.texImage2D(ce,se,re,fe,q,0,ue,X,null)}a.bindFramebuffer(t.FRAMEBUFFER,D),Ce(b)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,G,ce,I.__webglTexture,0,Ge(b)):(ce===t.TEXTURE_2D||ce>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,G,ce,I.__webglTexture,se),a.bindFramebuffer(t.FRAMEBUFFER,null)}function k(D,b,B){if(t.bindRenderbuffer(t.RENDERBUFFER,D),b.depthBuffer){let G=b.depthTexture,ce=G&&G.isDepthTexture?G.type:null,se=y(b.stencilBuffer,ce),ue=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,X=Ge(b);Ce(b)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,X,se,b.width,b.height):B?t.renderbufferStorageMultisample(t.RENDERBUFFER,X,se,b.width,b.height):t.renderbufferStorage(t.RENDERBUFFER,se,b.width,b.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,ue,t.RENDERBUFFER,D)}else{let G=b.textures;for(let ce=0;ce<G.length;ce++){let se=G[ce],ue=s.convert(se.format,se.colorSpace),X=s.convert(se.type),re=v(se.internalFormat,ue,X,se.colorSpace),ae=Ge(b);B&&Ce(b)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,ae,re,b.width,b.height):Ce(b)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,ae,re,b.width,b.height):t.renderbufferStorage(t.RENDERBUFFER,re,b.width,b.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function be(D,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(t.FRAMEBUFFER,D),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let G=n.get(b.depthTexture);G.__renderTarget=b,(!G.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),W(b.depthTexture,0);let ce=G.__webglTexture,se=Ge(b);if(b.depthTexture.format===Wl)Ce(b)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ce,0,se):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,ce,0);else if(b.depthTexture.format===tu)Ce(b)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ce,0,se):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function Ae(D){let b=n.get(D),B=D.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==D.depthTexture){let G=D.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),G){let ce=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,G.removeEventListener("dispose",ce)};G.addEventListener("dispose",ce),b.__depthDisposeCallback=ce}b.__boundDepthTexture=G}if(D.depthTexture&&!b.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");let G=D.texture.mipmaps;G&&G.length>0?be(b.__webglFramebuffer[0],D):be(b.__webglFramebuffer,D)}else if(B){b.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(a.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[G]),b.__webglDepthbuffer[G]===void 0)b.__webglDepthbuffer[G]=t.createRenderbuffer(),k(b.__webglDepthbuffer[G],D,!1);else{let ce=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,se=b.__webglDepthbuffer[G];t.bindRenderbuffer(t.RENDERBUFFER,se),t.framebufferRenderbuffer(t.FRAMEBUFFER,ce,t.RENDERBUFFER,se)}}else{let G=D.texture.mipmaps;if(G&&G.length>0?a.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[0]):a.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=t.createRenderbuffer(),k(b.__webglDepthbuffer,D,!1);else{let ce=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,se=b.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,se),t.framebufferRenderbuffer(t.FRAMEBUFFER,ce,t.RENDERBUFFER,se)}}a.bindFramebuffer(t.FRAMEBUFFER,null)}function Ke(D,b,B){let G=n.get(D);b!==void 0&&_e(G.__webglFramebuffer,D,D.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),B!==void 0&&Ae(D)}function R(D){let b=D.texture,B=n.get(D),G=n.get(b);D.addEventListener("dispose",A);let ce=D.textures,se=D.isWebGLCubeRenderTarget===!0,ue=ce.length>1;if(ue||(G.__webglTexture===void 0&&(G.__webglTexture=t.createTexture()),G.__version=b.version,r.memory.textures++),se){B.__webglFramebuffer=[];for(let X=0;X<6;X++)if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer[X]=[];for(let re=0;re<b.mipmaps.length;re++)B.__webglFramebuffer[X][re]=t.createFramebuffer()}else B.__webglFramebuffer[X]=t.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){B.__webglFramebuffer=[];for(let X=0;X<b.mipmaps.length;X++)B.__webglFramebuffer[X]=t.createFramebuffer()}else B.__webglFramebuffer=t.createFramebuffer();if(ue)for(let X=0,re=ce.length;X<re;X++){let ae=n.get(ce[X]);ae.__webglTexture===void 0&&(ae.__webglTexture=t.createTexture(),r.memory.textures++)}if(D.samples>0&&Ce(D)===!1){B.__webglMultisampledFramebuffer=t.createFramebuffer(),B.__webglColorRenderbuffer=[],a.bindFramebuffer(t.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let X=0;X<ce.length;X++){let re=ce[X];B.__webglColorRenderbuffer[X]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,B.__webglColorRenderbuffer[X]);let ae=s.convert(re.format,re.colorSpace),I=s.convert(re.type),fe=v(re.internalFormat,ae,I,re.colorSpace,D.isXRRenderTarget===!0),q=Ge(D);t.renderbufferStorageMultisample(t.RENDERBUFFER,q,fe,D.width,D.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+X,t.RENDERBUFFER,B.__webglColorRenderbuffer[X])}t.bindRenderbuffer(t.RENDERBUFFER,null),D.depthBuffer&&(B.__webglDepthRenderbuffer=t.createRenderbuffer(),k(B.__webglDepthRenderbuffer,D,!0)),a.bindFramebuffer(t.FRAMEBUFFER,null)}}if(se){a.bindTexture(t.TEXTURE_CUBE_MAP,G.__webglTexture),xe(t.TEXTURE_CUBE_MAP,b);for(let X=0;X<6;X++)if(b.mipmaps&&b.mipmaps.length>0)for(let re=0;re<b.mipmaps.length;re++)_e(B.__webglFramebuffer[X][re],D,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+X,re);else _e(B.__webglFramebuffer[X],D,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);m(b)&&c(t.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(ue){for(let X=0,re=ce.length;X<re;X++){let ae=ce[X],I=n.get(ae),fe=t.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(fe=D.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),a.bindTexture(fe,I.__webglTexture),xe(fe,ae),_e(B.__webglFramebuffer,D,ae,t.COLOR_ATTACHMENT0+X,fe,0),m(ae)&&c(fe)}a.unbindTexture()}else{let X=t.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(X=D.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),a.bindTexture(X,G.__webglTexture),xe(X,b),b.mipmaps&&b.mipmaps.length>0)for(let re=0;re<b.mipmaps.length;re++)_e(B.__webglFramebuffer[re],D,b,t.COLOR_ATTACHMENT0,X,re);else _e(B.__webglFramebuffer,D,b,t.COLOR_ATTACHMENT0,X,0);m(b)&&c(X),a.unbindTexture()}D.depthBuffer&&Ae(D)}function we(D){let b=D.textures;for(let B=0,G=b.length;B<G;B++){let ce=b[B];if(m(ce)){let se=g(D),ue=n.get(ce).__webglTexture;a.bindTexture(se,ue),c(se),a.unbindTexture()}}}let Ie=[],De=[];function Te(D){if(D.samples>0){if(Ce(D)===!1){let b=D.textures,B=D.width,G=D.height,ce=t.COLOR_BUFFER_BIT,se=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ue=n.get(D),X=b.length>1;if(X)for(let ae=0;ae<b.length;ae++)a.bindFramebuffer(t.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ae,t.RENDERBUFFER,null),a.bindFramebuffer(t.FRAMEBUFFER,ue.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ae,t.TEXTURE_2D,null,0);a.bindFramebuffer(t.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer);let re=D.texture.mipmaps;re&&re.length>0?a.bindFramebuffer(t.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):a.bindFramebuffer(t.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let ae=0;ae<b.length;ae++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ce|=t.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ce|=t.STENCIL_BUFFER_BIT)),X){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ue.__webglColorRenderbuffer[ae]);let I=n.get(b[ae]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,I,0)}t.blitFramebuffer(0,0,B,G,0,0,B,G,ce,t.NEAREST),l===!0&&(Ie.length=0,De.length=0,Ie.push(t.COLOR_ATTACHMENT0+ae),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Ie.push(se),De.push(se),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,De)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Ie))}if(a.bindFramebuffer(t.READ_FRAMEBUFFER,null),a.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),X)for(let ae=0;ae<b.length;ae++){a.bindFramebuffer(t.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ae,t.RENDERBUFFER,ue.__webglColorRenderbuffer[ae]);let I=n.get(b[ae]).__webglTexture;a.bindFramebuffer(t.FRAMEBUFFER,ue.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ae,t.TEXTURE_2D,I,0)}a.bindFramebuffer(t.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){let b=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[b])}}}function Ge(D){return Math.min(i.maxSamples,D.samples)}function Ce(D){let b=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Fe(D){let b=r.render.frame;d.get(D)!==b&&(d.set(D,b),D.update())}function Ne(D,b){let B=D.colorSpace,G=D.format,ce=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||B!==ho&&B!==vs&&(yt.getTransfer(B)===Dt?(G!==Gn||ce!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),b}function ke(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(u.width=D.naturalWidth||D.width,u.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(u.width=D.displayWidth,u.height=D.displayHeight):(u.width=D.width,u.height=D.height),u}this.allocateTextureUnit=te,this.resetTextureUnits=U,this.setTexture2D=W,this.setTexture2DArray=ne,this.setTexture3D=ge,this.setTextureCube=Y,this.rebindTextures=Ke,this.setupRenderTarget=R,this.updateRenderTargetMipmap=we,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ce}function QN(t,e){function a(n,i=vs){let s,r=yt.getTransfer(i);if(n===si)return t.UNSIGNED_BYTE;if(n===Yp)return t.UNSIGNED_SHORT_4_4_4_4;if(n===Zp)return t.UNSIGNED_SHORT_5_5_5_1;if(n===Jv)return t.UNSIGNED_INT_5_9_9_9_REV;if(n===Qv)return t.UNSIGNED_INT_10F_11F_11F_REV;if(n===Zv)return t.BYTE;if(n===Kv)return t.SHORT;if(n===jl)return t.UNSIGNED_SHORT;if(n===Wp)return t.INT;if(n===Mr)return t.UNSIGNED_INT;if(n===ri)return t.FLOAT;if(n===$l)return t.HALF_FLOAT;if(n===jv)return t.ALPHA;if(n===$v)return t.RGB;if(n===Gn)return t.RGBA;if(n===Wl)return t.DEPTH_COMPONENT;if(n===tu)return t.DEPTH_STENCIL;if(n===Kp)return t.RED;if(n===Jp)return t.RED_INTEGER;if(n===ey)return t.RG;if(n===Qp)return t.RG_INTEGER;if(n===jp)return t.RGBA_INTEGER;if(n===yd||n===_d||n===bd||n===Sd)if(r===Dt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===yd)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_d)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===bd)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sd)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===yd)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_d)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===bd)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sd)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$p||n===em||n===tm||n===am)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===$p)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===em)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tm)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===am)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nm||n===im||n===sm)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===nm||n===im)return r===Dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===sm)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===rm||n===om||n===lm||n===um||n===cm||n===dm||n===fm||n===hm||n===pm||n===mm||n===gm||n===xm||n===vm||n===ym)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===rm)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===om)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lm)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===um)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cm)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dm)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fm)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hm)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pm)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mm)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gm)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xm)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vm)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ym)return r===Dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_m||n===bm||n===Sm)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===_m)return r===Dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bm)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Sm)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mm||n===wm||n===Cm||n===Tm)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Mm)return s.COMPRESSED_RED_RGTC1_EXT;if(n===wm)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cm)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Tm)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===eu?t.UNSIGNED_INT_24_8:t[n]!==void 0?t[n]:null}return{convert:a}}var jN=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$N=`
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

}`,_y=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,a){if(this.texture===null){let n=new rd(e.texture);(e.depthNear!==a.depthNear||e.depthFar!==a.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let a=e.cameras[0].viewport,n=new ii({vertexShader:jN,fragmentShader:$N,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new Nt(new ld(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},by=class extends hs{constructor(e,a){super();let n=this,i=null,s=1,r=null,o="local-floor",l=1,u=null,d=null,h=null,f=null,p=null,x=null,_=typeof XRWebGLBinding<"u",m=new _y,c={},g=a.getContextAttributes(),v=null,y=null,C=[],L=[],A=new ct,P=null,w=new Na;w.viewport=new Rt;let S=new Na;S.viewport=new Rt;let E=[w,S],U=new Pp,te=null,le=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let M=C[$];return M===void 0&&(M=new Kl,C[$]=M),M.getTargetRaySpace()},this.getControllerGrip=function($){let M=C[$];return M===void 0&&(M=new Kl,C[$]=M),M.getGripSpace()},this.getHand=function($){let M=C[$];return M===void 0&&(M=new Kl,C[$]=M),M.getHandSpace()};function W($){let M=L.indexOf($.inputSource);if(M===-1)return;let _e=C[M];_e!==void 0&&(_e.update($.inputSource,$.frame,u||r),_e.dispatchEvent({type:$.type,data:$.inputSource}))}function ne(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",ne),i.removeEventListener("inputsourceschange",ge);for(let $=0;$<C.length;$++){let M=L[$];M!==null&&(L[$]=null,C[$].disconnect(M))}te=null,le=null,m.reset();for(let $ in c)delete c[$];e.setRenderTarget(v),p=null,f=null,h=null,i=null,y=null,me.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function($){u=$},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(i,a)),h},this.getFrame=function(){return x},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(v=e.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",ne),i.addEventListener("inputsourceschange",ge),g.xrCompatible!==!0&&await a.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(A),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,k=null,be=null;g.depth&&(be=g.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,_e=g.stencil?tu:Wl,k=g.stencil?eu:Mr);let Ae={colorFormat:a.RGBA8,depthFormat:be,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(Ae),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Ri(f.textureWidth,f.textureHeight,{format:Gn,type:si,depthTexture:new sd(f.textureWidth,f.textureHeight,k,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let _e={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(i,a,_e),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Ri(p.framebufferWidth,p.framebufferHeight,{format:Gn,type:si,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,r=await i.requestReferenceSpace(o),me.setContext(i),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ge($){for(let M=0;M<$.removed.length;M++){let _e=$.removed[M],k=L.indexOf(_e);k>=0&&(L[k]=null,C[k].disconnect(_e))}for(let M=0;M<$.added.length;M++){let _e=$.added[M],k=L.indexOf(_e);if(k===-1){for(let Ae=0;Ae<C.length;Ae++)if(Ae>=L.length){L.push(_e),k=Ae;break}else if(L[Ae]===null){L[Ae]=_e,k=Ae;break}if(k===-1)break}let be=C[k];be&&be.connect(_e)}}let Y=new ee,de=new ee;function ie($,M,_e){Y.setFromMatrixPosition(M.matrixWorld),de.setFromMatrixPosition(_e.matrixWorld);let k=Y.distanceTo(de),be=M.projectionMatrix.elements,Ae=_e.projectionMatrix.elements,Ke=be[14]/(be[10]-1),R=be[14]/(be[10]+1),we=(be[9]+1)/be[5],Ie=(be[9]-1)/be[5],De=(be[8]-1)/be[0],Te=(Ae[8]+1)/Ae[0],Ge=Ke*De,Ce=Ke*Te,Fe=k/(-De+Te),Ne=Fe*-De;if(M.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ne),$.translateZ(Fe),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),be[10]===-1)$.projectionMatrix.copy(M.projectionMatrix),$.projectionMatrixInverse.copy(M.projectionMatrixInverse);else{let ke=Ke+Fe,D=R+Fe,b=Ge-Ne,B=Ce+(k-Ne),G=we*R/D*ke,ce=Ie*R/D*ke;$.projectionMatrix.makePerspective(b,B,G,ce,ke,D),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function Le($,M){M===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(M.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let M=$.near,_e=$.far;m.texture!==null&&(m.depthNear>0&&(M=m.depthNear),m.depthFar>0&&(_e=m.depthFar)),U.near=S.near=w.near=M,U.far=S.far=w.far=_e,(te!==U.near||le!==U.far)&&(i.updateRenderState({depthNear:U.near,depthFar:U.far}),te=U.near,le=U.far),U.layers.mask=$.layers.mask|6,w.layers.mask=U.layers.mask&3,S.layers.mask=U.layers.mask&5;let k=$.parent,be=U.cameras;Le(U,k);for(let Ae=0;Ae<be.length;Ae++)Le(be[Ae],k);be.length===2?ie(U,w,S):U.projectionMatrix.copy(w.projectionMatrix),xe($,U,k)};function xe($,M,_e){_e===null?$.matrix.copy(M.matrixWorld):($.matrix.copy(_e.matrixWorld),$.matrix.invert(),$.matrix.multiply(M.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(M.projectionMatrix),$.projectionMatrixInverse.copy(M.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=fp*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function($){return c[$]};let Re=null;function ve($,M){if(d=M.getViewerPose(u||r),x=M,d!==null){let _e=d.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let k=!1;_e.length!==U.cameras.length&&(U.cameras.length=0,k=!0);for(let R=0;R<_e.length;R++){let we=_e[R],Ie=null;if(p!==null)Ie=p.getViewport(we);else{let Te=h.getViewSubImage(f,we);Ie=Te.viewport,R===0&&(e.setRenderTargetTextures(y,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(y))}let De=E[R];De===void 0&&(De=new Na,De.layers.enable(R),De.viewport=new Rt,E[R]=De),De.matrix.fromArray(we.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(we.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),R===0&&(U.matrix.copy(De.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),k===!0&&U.cameras.push(De)}let be=i.enabledFeatures;if(be&&be.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let R=h.getDepthInformation(_e[0]);R&&R.isValid&&R.texture&&m.init(R,i.renderState)}if(be&&be.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let R=0;R<_e.length;R++){let we=_e[R].camera;if(we){let Ie=c[we];Ie||(Ie=new rd,c[we]=Ie);let De=h.getCameraImage(we);Ie.sourceTexture=De}}}}for(let _e=0;_e<C.length;_e++){let k=L[_e],be=C[_e];k!==null&&be!==void 0&&be.update(k,M,u||r)}Re&&Re($,M),M.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:M}),x=null}let me=new rL;me.setAnimationLoop(ve),this.setAnimationLoop=function($){Re=$},this.dispose=function(){}}},_o=new Hn,eO=new Kt;function tO(t,e){function a(m,c){m.matrixAutoUpdate===!0&&m.updateMatrix(),c.value.copy(m.matrix)}function n(m,c){c.color.getRGB(m.fogColor.value,iy(t)),c.isFog?(m.fogNear.value=c.near,m.fogFar.value=c.far):c.isFogExp2&&(m.fogDensity.value=c.density)}function i(m,c,g,v,y){c.isMeshBasicMaterial||c.isMeshLambertMaterial?s(m,c):c.isMeshToonMaterial?(s(m,c),h(m,c)):c.isMeshPhongMaterial?(s(m,c),d(m,c)):c.isMeshStandardMaterial?(s(m,c),f(m,c),c.isMeshPhysicalMaterial&&p(m,c,y)):c.isMeshMatcapMaterial?(s(m,c),x(m,c)):c.isMeshDepthMaterial?s(m,c):c.isMeshDistanceMaterial?(s(m,c),_(m,c)):c.isMeshNormalMaterial?s(m,c):c.isLineBasicMaterial?(r(m,c),c.isLineDashedMaterial&&o(m,c)):c.isPointsMaterial?l(m,c,g,v):c.isSpriteMaterial?u(m,c):c.isShadowMaterial?(m.color.value.copy(c.color),m.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function s(m,c){m.opacity.value=c.opacity,c.color&&m.diffuse.value.copy(c.color),c.emissive&&m.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(m.map.value=c.map,a(c.map,m.mapTransform)),c.alphaMap&&(m.alphaMap.value=c.alphaMap,a(c.alphaMap,m.alphaMapTransform)),c.bumpMap&&(m.bumpMap.value=c.bumpMap,a(c.bumpMap,m.bumpMapTransform),m.bumpScale.value=c.bumpScale,c.side===Ba&&(m.bumpScale.value*=-1)),c.normalMap&&(m.normalMap.value=c.normalMap,a(c.normalMap,m.normalMapTransform),m.normalScale.value.copy(c.normalScale),c.side===Ba&&m.normalScale.value.negate()),c.displacementMap&&(m.displacementMap.value=c.displacementMap,a(c.displacementMap,m.displacementMapTransform),m.displacementScale.value=c.displacementScale,m.displacementBias.value=c.displacementBias),c.emissiveMap&&(m.emissiveMap.value=c.emissiveMap,a(c.emissiveMap,m.emissiveMapTransform)),c.specularMap&&(m.specularMap.value=c.specularMap,a(c.specularMap,m.specularMapTransform)),c.alphaTest>0&&(m.alphaTest.value=c.alphaTest);let g=e.get(c),v=g.envMap,y=g.envMapRotation;v&&(m.envMap.value=v,_o.copy(y),_o.x*=-1,_o.y*=-1,_o.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(_o.y*=-1,_o.z*=-1),m.envMapRotation.value.setFromMatrix4(eO.makeRotationFromEuler(_o)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=c.reflectivity,m.ior.value=c.ior,m.refractionRatio.value=c.refractionRatio),c.lightMap&&(m.lightMap.value=c.lightMap,m.lightMapIntensity.value=c.lightMapIntensity,a(c.lightMap,m.lightMapTransform)),c.aoMap&&(m.aoMap.value=c.aoMap,m.aoMapIntensity.value=c.aoMapIntensity,a(c.aoMap,m.aoMapTransform))}function r(m,c){m.diffuse.value.copy(c.color),m.opacity.value=c.opacity,c.map&&(m.map.value=c.map,a(c.map,m.mapTransform))}function o(m,c){m.dashSize.value=c.dashSize,m.totalSize.value=c.dashSize+c.gapSize,m.scale.value=c.scale}function l(m,c,g,v){m.diffuse.value.copy(c.color),m.opacity.value=c.opacity,m.size.value=c.size*g,m.scale.value=v*.5,c.map&&(m.map.value=c.map,a(c.map,m.uvTransform)),c.alphaMap&&(m.alphaMap.value=c.alphaMap,a(c.alphaMap,m.alphaMapTransform)),c.alphaTest>0&&(m.alphaTest.value=c.alphaTest)}function u(m,c){m.diffuse.value.copy(c.color),m.opacity.value=c.opacity,m.rotation.value=c.rotation,c.map&&(m.map.value=c.map,a(c.map,m.mapTransform)),c.alphaMap&&(m.alphaMap.value=c.alphaMap,a(c.alphaMap,m.alphaMapTransform)),c.alphaTest>0&&(m.alphaTest.value=c.alphaTest)}function d(m,c){m.specular.value.copy(c.specular),m.shininess.value=Math.max(c.shininess,1e-4)}function h(m,c){c.gradientMap&&(m.gradientMap.value=c.gradientMap)}function f(m,c){m.metalness.value=c.metalness,c.metalnessMap&&(m.metalnessMap.value=c.metalnessMap,a(c.metalnessMap,m.metalnessMapTransform)),m.roughness.value=c.roughness,c.roughnessMap&&(m.roughnessMap.value=c.roughnessMap,a(c.roughnessMap,m.roughnessMapTransform)),c.envMap&&(m.envMapIntensity.value=c.envMapIntensity)}function p(m,c,g){m.ior.value=c.ior,c.sheen>0&&(m.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),m.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(m.sheenColorMap.value=c.sheenColorMap,a(c.sheenColorMap,m.sheenColorMapTransform)),c.sheenRoughnessMap&&(m.sheenRoughnessMap.value=c.sheenRoughnessMap,a(c.sheenRoughnessMap,m.sheenRoughnessMapTransform))),c.clearcoat>0&&(m.clearcoat.value=c.clearcoat,m.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(m.clearcoatMap.value=c.clearcoatMap,a(c.clearcoatMap,m.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,a(c.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(m.clearcoatNormalMap.value=c.clearcoatNormalMap,a(c.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===Ba&&m.clearcoatNormalScale.value.negate())),c.dispersion>0&&(m.dispersion.value=c.dispersion),c.iridescence>0&&(m.iridescence.value=c.iridescence,m.iridescenceIOR.value=c.iridescenceIOR,m.iridescenceThicknessMinimum.value=c.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=c.iridescenceThicknessRange[1],c.iridescenceMap&&(m.iridescenceMap.value=c.iridescenceMap,a(c.iridescenceMap,m.iridescenceMapTransform)),c.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=c.iridescenceThicknessMap,a(c.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),c.transmission>0&&(m.transmission.value=c.transmission,m.transmissionSamplerMap.value=g.texture,m.transmissionSamplerSize.value.set(g.width,g.height),c.transmissionMap&&(m.transmissionMap.value=c.transmissionMap,a(c.transmissionMap,m.transmissionMapTransform)),m.thickness.value=c.thickness,c.thicknessMap&&(m.thicknessMap.value=c.thicknessMap,a(c.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=c.attenuationDistance,m.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(m.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(m.anisotropyMap.value=c.anisotropyMap,a(c.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=c.specularIntensity,m.specularColor.value.copy(c.specularColor),c.specularColorMap&&(m.specularColorMap.value=c.specularColorMap,a(c.specularColorMap,m.specularColorMapTransform)),c.specularIntensityMap&&(m.specularIntensityMap.value=c.specularIntensityMap,a(c.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,c){c.matcap&&(m.matcap.value=c.matcap)}function _(m,c){let g=e.get(c).light;m.referencePosition.value.setFromMatrixPosition(g.matrixWorld),m.nearDistance.value=g.shadow.camera.near,m.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function aO(t,e,a,n){let i={},s={},r=[],o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(g,v){let y=v.program;n.uniformBlockBinding(g,y)}function u(g,v){let y=i[g.id];y===void 0&&(x(g),y=d(g),i[g.id]=y,g.addEventListener("dispose",m));let C=v.program;n.updateUBOMapping(g,C);let L=e.render.frame;s[g.id]!==L&&(f(g),s[g.id]=L)}function d(g){let v=h();g.__bindingPointIndex=v;let y=t.createBuffer(),C=g.__size,L=g.usage;return t.bindBuffer(t.UNIFORM_BUFFER,y),t.bufferData(t.UNIFORM_BUFFER,C,L),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,v,y),y}function h(){for(let g=0;g<o;g++)if(r.indexOf(g)===-1)return r.push(g),g;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(g){let v=i[g.id],y=g.uniforms,C=g.__cache;t.bindBuffer(t.UNIFORM_BUFFER,v);for(let L=0,A=y.length;L<A;L++){let P=Array.isArray(y[L])?y[L]:[y[L]];for(let w=0,S=P.length;w<S;w++){let E=P[w];if(p(E,L,w,C)===!0){let U=E.__offset,te=Array.isArray(E.value)?E.value:[E.value],le=0;for(let W=0;W<te.length;W++){let ne=te[W],ge=_(ne);typeof ne=="number"||typeof ne=="boolean"?(E.__data[0]=ne,t.bufferSubData(t.UNIFORM_BUFFER,U+le,E.__data)):ne.isMatrix3?(E.__data[0]=ne.elements[0],E.__data[1]=ne.elements[1],E.__data[2]=ne.elements[2],E.__data[3]=0,E.__data[4]=ne.elements[3],E.__data[5]=ne.elements[4],E.__data[6]=ne.elements[5],E.__data[7]=0,E.__data[8]=ne.elements[6],E.__data[9]=ne.elements[7],E.__data[10]=ne.elements[8],E.__data[11]=0):(ne.toArray(E.__data,le),le+=ge.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,U,E.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(g,v,y,C){let L=g.value,A=v+"_"+y;if(C[A]===void 0)return typeof L=="number"||typeof L=="boolean"?C[A]=L:C[A]=L.clone(),!0;{let P=C[A];if(typeof L=="number"||typeof L=="boolean"){if(P!==L)return C[A]=L,!0}else if(P.equals(L)===!1)return P.copy(L),!0}return!1}function x(g){let v=g.uniforms,y=0,C=16;for(let A=0,P=v.length;A<P;A++){let w=Array.isArray(v[A])?v[A]:[v[A]];for(let S=0,E=w.length;S<E;S++){let U=w[S],te=Array.isArray(U.value)?U.value:[U.value];for(let le=0,W=te.length;le<W;le++){let ne=te[le],ge=_(ne),Y=y%C,de=Y%ge.boundary,ie=Y+de;y+=de,ie!==0&&C-ie<ge.storage&&(y+=C-ie),U.__data=new Float32Array(ge.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=ge.storage}}}let L=y%C;return L>0&&(y+=C-L),g.__size=y,g.__cache={},this}function _(g){let v={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(v.boundary=4,v.storage=4):g.isVector2?(v.boundary=8,v.storage=8):g.isVector3||g.isColor?(v.boundary=16,v.storage=12):g.isVector4?(v.boundary=16,v.storage=16):g.isMatrix3?(v.boundary=48,v.storage=48):g.isMatrix4?(v.boundary=64,v.storage=64):g.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",g),v}function m(g){let v=g.target;v.removeEventListener("dispose",m);let y=r.indexOf(v.__bindingPointIndex);r.splice(y,1),t.deleteBuffer(i[v.id]),delete i[v.id],delete s[v.id]}function c(){for(let g in i)t.deleteBuffer(i[g]);r=[],i={},s={}}return{bind:l,update:u,dispose:c}}var Rm=class{constructor(e={}){let{canvas:a=DT(),context:n=null,depth:i=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;let x=new Uint32Array(4),_=new Int32Array(4),m=null,c=null,g=[],v=[];this.domElement=a,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,C=!1;this._outputColorSpace=ja;let L=0,A=0,P=null,w=-1,S=null,E=new Rt,U=new Rt,te=null,le=new nt(0),W=0,ne=a.width,ge=a.height,Y=1,de=null,ie=null,Le=new Rt(0,0,ne,ge),xe=new Rt(0,0,ne,ge),Re=!1,ve=new Jl,me=!1,$=!1,M=new Kt,_e=new ee,k=new Rt,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ae=!1;function Ke(){return P===null?Y:1}let R=n;function we(T,j){return a.getContext(T,j)}try{let T={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${"180"}`),a.addEventListener("webglcontextlost",Z,!1),a.addEventListener("webglcontextrestored",he,!1),a.addEventListener("webglcontextcreationerror",oe,!1),R===null){let j="webgl2";if(R=we(j,T),R===null)throw we(j)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Ie,De,Te,Ge,Ce,Fe,Ne,ke,D,b,B,G,ce,se,ue,X,re,ae,I,fe,q,Q,K,ye;function F(){Ie=new _U(R),Ie.init(),Q=new QN(R,Ie),De=new hU(R,Ie,e,Q),Te=new KN(R,Ie),De.reversedDepthBuffer&&f&&Te.buffers.depth.setReversed(!0),Ge=new MU(R),Ce=new ON,Fe=new JN(R,Ie,Te,Ce,De,Q,Ge),Ne=new mU(y),ke=new yU(y),D=new E3(R),K=new dU(R,D),b=new bU(R,D,Ge,K),B=new CU(R,b,D,Ge),I=new wU(R,De,Fe),X=new pU(Ce),G=new NN(y,Ne,ke,Ie,De,K,X),ce=new tO(y,Ce),se=new FN,ue=new qN(Ie),ae=new cU(y,Ne,ke,Te,B,p,l),re=new YN(y,B,De),ye=new aO(R,Ge,De,Te),fe=new fU(R,Ie,Ge),q=new SU(R,Ie,Ge),Ge.programs=G.programs,y.capabilities=De,y.extensions=Ie,y.properties=Ce,y.renderLists=se,y.shadowMap=re,y.state=Te,y.info=Ge}F();let N=new by(y,R);this.xr=N,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let T=Ie.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Ie.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(T){T!==void 0&&(Y=T,this.setSize(ne,ge,!1))},this.getSize=function(T){return T.set(ne,ge)},this.setSize=function(T,j,H=!0){if(N.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ne=T,ge=j,a.width=Math.floor(T*Y),a.height=Math.floor(j*Y),H===!0&&(a.style.width=T+"px",a.style.height=j+"px"),this.setViewport(0,0,T,j)},this.getDrawingBufferSize=function(T){return T.set(ne*Y,ge*Y).floor()},this.setDrawingBufferSize=function(T,j,H){ne=T,ge=j,Y=H,a.width=Math.floor(T*H),a.height=Math.floor(j*H),this.setViewport(0,0,T,j)},this.getCurrentViewport=function(T){return T.copy(E)},this.getViewport=function(T){return T.copy(Le)},this.setViewport=function(T,j,H,V){T.isVector4?Le.set(T.x,T.y,T.z,T.w):Le.set(T,j,H,V),Te.viewport(E.copy(Le).multiplyScalar(Y).round())},this.getScissor=function(T){return T.copy(xe)},this.setScissor=function(T,j,H,V){T.isVector4?xe.set(T.x,T.y,T.z,T.w):xe.set(T,j,H,V),Te.scissor(U.copy(xe).multiplyScalar(Y).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(T){Te.setScissorTest(Re=T)},this.setOpaqueSort=function(T){de=T},this.setTransparentSort=function(T){ie=T},this.getClearColor=function(T){return T.copy(ae.getClearColor())},this.setClearColor=function(){ae.setClearColor(...arguments)},this.getClearAlpha=function(){return ae.getClearAlpha()},this.setClearAlpha=function(){ae.setClearAlpha(...arguments)},this.clear=function(T=!0,j=!0,H=!0){let V=0;if(T){let z=!1;if(P!==null){let pe=P.texture.format;z=pe===jp||pe===Qp||pe===Jp}if(z){let pe=P.texture.type,Se=pe===si||pe===Mr||pe===jl||pe===eu||pe===Yp||pe===Zp,Pe=ae.getClearColor(),Oe=ae.getClearAlpha(),ze=Pe.r,Ye=Pe.g,We=Pe.b;Se?(x[0]=ze,x[1]=Ye,x[2]=We,x[3]=Oe,R.clearBufferuiv(R.COLOR,0,x)):(_[0]=ze,_[1]=Ye,_[2]=We,_[3]=Oe,R.clearBufferiv(R.COLOR,0,_))}else V|=R.COLOR_BUFFER_BIT}j&&(V|=R.DEPTH_BUFFER_BIT),H&&(V|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){a.removeEventListener("webglcontextlost",Z,!1),a.removeEventListener("webglcontextrestored",he,!1),a.removeEventListener("webglcontextcreationerror",oe,!1),ae.dispose(),se.dispose(),ue.dispose(),Ce.dispose(),Ne.dispose(),ke.dispose(),B.dispose(),K.dispose(),ye.dispose(),G.dispose(),N.dispose(),N.removeEventListener("sessionstart",Pt),N.removeEventListener("sessionend",dt),gt.stop()};function Z(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let T=Ge.autoReset,j=re.enabled,H=re.autoUpdate,V=re.needsUpdate,z=re.type;F(),Ge.autoReset=T,re.enabled=j,re.autoUpdate=H,re.needsUpdate=V,re.type=z}function oe(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function J(T){let j=T.target;j.removeEventListener("dispose",J),Ee(j)}function Ee(T){Be(T),Ce.remove(T)}function Be(T){let j=Ce.get(T).programs;j!==void 0&&(j.forEach(function(H){G.releaseProgram(H)}),T.isShaderMaterial&&G.releaseShaderCache(T))}this.renderBufferDirect=function(T,j,H,V,z,pe){j===null&&(j=be);let Se=z.isMesh&&z.matrixWorld.determinant()<0,Pe=Bi(T,j,H,V,z);Te.setMaterial(V,Se);let Oe=H.index,ze=1;if(V.wireframe===!0){if(Oe=b.getWireframeAttribute(H),Oe===void 0)return;ze=2}let Ye=H.drawRange,We=H.attributes.position,je=Ye.start*ze,ot=(Ye.start+Ye.count)*ze;pe!==null&&(je=Math.max(je,pe.start*ze),ot=Math.min(ot,(pe.start+pe.count)*ze)),Oe!==null?(je=Math.max(je,0),ot=Math.min(ot,Oe.count)):We!=null&&(je=Math.max(je,0),ot=Math.min(ot,We.count));let xt=ot-je;if(xt<0||xt===1/0)return;K.setup(z,V,Pe,H,Oe);let vt,St=fe;if(Oe!==null&&(vt=D.get(Oe),St=q,St.setIndex(vt)),z.isMesh)V.wireframe===!0?(Te.setLineWidth(V.wireframeLinewidth*Ke()),St.setMode(R.LINES)):St.setMode(R.TRIANGLES);else if(z.isLine){let Ze=V.linewidth;Ze===void 0&&(Ze=1),Te.setLineWidth(Ze*Ke()),z.isLineSegments?St.setMode(R.LINES):z.isLineLoop?St.setMode(R.LINE_LOOP):St.setMode(R.LINE_STRIP)}else z.isPoints?St.setMode(R.POINTS):z.isSprite&&St.setMode(R.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Yl("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Ie.get("WEBGL_multi_draw"))St.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ze=z._multiDrawStarts,Ot=z._multiDrawCounts,ut=z._multiDrawCount,qt=Oe?D.get(Oe).bytesPerElement:1,li=Ce.get(V).currentProgram.getUniforms();for(let La=0;La<ut;La++)li.setValue(R,"_gl_DrawID",La),St.render(Ze[La]/qt,Ot[La])}else if(z.isInstancedMesh)St.renderInstances(je,xt,z.count);else if(H.isInstancedBufferGeometry){let Ze=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Ot=Math.min(H.instanceCount,Ze);St.renderInstances(je,xt,Ot)}else St.render(je,xt)};function qe(T,j,H){T.transparent===!0&&T.side===Ni&&T.forceSinglePass===!1?(T.side=Ba,T.needsUpdate=!0,fn(T,j,H),T.side=fs,T.needsUpdate=!0,fn(T,j,H),T.side=Ni):fn(T,j,H)}this.compile=function(T,j,H=null){H===null&&(H=T),c=ue.get(H),c.init(j),v.push(c),H.traverseVisible(function(z){z.isLight&&z.layers.test(j.layers)&&(c.pushLight(z),z.castShadow&&c.pushShadow(z))}),T!==H&&T.traverseVisible(function(z){z.isLight&&z.layers.test(j.layers)&&(c.pushLight(z),z.castShadow&&c.pushShadow(z))}),c.setupLights();let V=new Set;return T.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let pe=z.material;if(pe)if(Array.isArray(pe))for(let Se=0;Se<pe.length;Se++){let Pe=pe[Se];qe(Pe,H,z),V.add(Pe)}else qe(pe,H,z),V.add(pe)}),c=v.pop(),V},this.compileAsync=function(T,j,H=null){let V=this.compile(T,j,H);return new Promise(z=>{function pe(){if(V.forEach(function(Se){Ce.get(Se).currentProgram.isReady()&&V.delete(Se)}),V.size===0){z(T);return}setTimeout(pe,10)}Ie.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let Xe=null;function Je(T){Xe&&Xe(T)}function Pt(){gt.stop()}function dt(){gt.start()}let gt=new rL;gt.setAnimationLoop(Je),typeof self<"u"&&gt.setContext(self),this.setAnimationLoop=function(T){Xe=T,N.setAnimationLoop(T),T===null?gt.stop():gt.start()},N.addEventListener("sessionstart",Pt),N.addEventListener("sessionend",dt),this.render=function(T,j){if(j!==void 0&&j.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),N.enabled===!0&&N.isPresenting===!0&&(N.cameraAutoUpdate===!0&&N.updateCamera(j),j=N.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,j,P),c=ue.get(T,v.length),c.init(j),v.push(c),M.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),ve.setFromProjectionMatrix(M,ai,j.reversedDepth),$=this.localClippingEnabled,me=X.init(this.clippingPlanes,$),m=se.get(T,g.length),m.init(),g.push(m),N.enabled===!0&&N.isPresenting===!0){let pe=y.xr.getDepthSensingMesh();pe!==null&&_t(pe,j,-1/0,y.sortObjects)}_t(T,j,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(de,ie),Ae=N.enabled===!1||N.isPresenting===!1||N.hasDepthSensing()===!1,Ae&&ae.addToRenderList(m,T),this.info.render.frame++,me===!0&&X.beginShadows();let H=c.state.shadowsArray;re.render(H,T,j),me===!0&&X.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=m.opaque,z=m.transmissive;if(c.setupLights(),j.isArrayCamera){let pe=j.cameras;if(z.length>0)for(let Se=0,Pe=pe.length;Se<Pe;Se++){let Oe=pe[Se];Fa(V,z,T,Oe)}Ae&&ae.render(T);for(let Se=0,Pe=pe.length;Se<Pe;Se++){let Oe=pe[Se];Ve(m,T,Oe,Oe.viewport)}}else z.length>0&&Fa(V,z,T,j),Ae&&ae.render(T),Ve(m,T,j);P!==null&&A===0&&(Fe.updateMultisampleRenderTarget(P),Fe.updateRenderTargetMipmap(P)),T.isScene===!0&&T.onAfterRender(y,T,j),K.resetDefaultState(),w=-1,S=null,v.pop(),v.length>0?(c=v[v.length-1],me===!0&&X.setGlobalState(y.clippingPlanes,c.state.camera)):c=null,g.pop(),g.length>0?m=g[g.length-1]:m=null};function _t(T,j,H,V){if(T.visible===!1)return;if(T.layers.test(j.layers)){if(T.isGroup)H=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(j);else if(T.isLight)c.pushLight(T),T.castShadow&&c.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||ve.intersectsSprite(T)){V&&k.setFromMatrixPosition(T.matrixWorld).applyMatrix4(M);let Se=B.update(T),Pe=T.material;Pe.visible&&m.push(T,Se,Pe,H,k.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||ve.intersectsObject(T))){let Se=B.update(T),Pe=T.material;if(V&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),k.copy(T.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),k.copy(Se.boundingSphere.center)),k.applyMatrix4(T.matrixWorld).applyMatrix4(M)),Array.isArray(Pe)){let Oe=Se.groups;for(let ze=0,Ye=Oe.length;ze<Ye;ze++){let We=Oe[ze],je=Pe[We.materialIndex];je&&je.visible&&m.push(T,Se,je,H,k.z,We)}}else Pe.visible&&m.push(T,Se,Pe,H,k.z,null)}}let pe=T.children;for(let Se=0,Pe=pe.length;Se<Pe;Se++)_t(pe[Se],j,H,V)}function Ve(T,j,H,V){let z=T.opaque,pe=T.transmissive,Se=T.transparent;c.setupLightsView(H),me===!0&&X.setGlobalState(y.clippingPlanes,H),V&&Te.viewport(E.copy(V)),z.length>0&&$e(z,j,H),pe.length>0&&$e(pe,j,H),Se.length>0&&$e(Se,j,H),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Fa(T,j,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;c.state.transmissionRenderTarget[V.id]===void 0&&(c.state.transmissionRenderTarget[V.id]=new Ri(1,1,{generateMipmaps:!0,type:Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float")?$l:si,minFilter:Sr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:yt.workingColorSpace}));let pe=c.state.transmissionRenderTarget[V.id],Se=V.viewport||E;pe.setSize(Se.z*y.transmissionResolutionScale,Se.w*y.transmissionResolutionScale);let Pe=y.getRenderTarget(),Oe=y.getActiveCubeFace(),ze=y.getActiveMipmapLevel();y.setRenderTarget(pe),y.getClearColor(le),W=y.getClearAlpha(),W<1&&y.setClearColor(16777215,.5),y.clear(),Ae&&ae.render(H);let Ye=y.toneMapping;y.toneMapping=xs;let We=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),c.setupLightsView(V),me===!0&&X.setGlobalState(y.clippingPlanes,V),$e(T,H,V),Fe.updateMultisampleRenderTarget(pe),Fe.updateRenderTargetMipmap(pe),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let ot=0,xt=j.length;ot<xt;ot++){let vt=j[ot],St=vt.object,Ze=vt.geometry,Ot=vt.material,ut=vt.group;if(Ot.side===Ni&&St.layers.test(V.layers)){let qt=Ot.side;Ot.side=Ba,Ot.needsUpdate=!0,ya(St,H,V,Ze,Ot,ut),Ot.side=qt,Ot.needsUpdate=!0,je=!0}}je===!0&&(Fe.updateMultisampleRenderTarget(pe),Fe.updateRenderTargetMipmap(pe))}y.setRenderTarget(Pe,Oe,ze),y.setClearColor(le,W),We!==void 0&&(V.viewport=We),y.toneMapping=Ye}function $e(T,j,H){let V=j.isScene===!0?j.overrideMaterial:null;for(let z=0,pe=T.length;z<pe;z++){let Se=T[z],Pe=Se.object,Oe=Se.geometry,ze=Se.group,Ye=Se.material;Ye.allowOverride===!0&&V!==null&&(Ye=V),Pe.layers.test(H.layers)&&ya(Pe,j,H,Oe,Ye,ze)}}function ya(T,j,H,V,z,pe){T.onBeforeRender(y,j,H,V,z,pe),T.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),z.onBeforeRender(y,j,H,V,T,pe),z.transparent===!0&&z.side===Ni&&z.forceSinglePass===!1?(z.side=Ba,z.needsUpdate=!0,y.renderBufferDirect(H,j,V,z,T,pe),z.side=fs,z.needsUpdate=!0,y.renderBufferDirect(H,j,V,z,T,pe),z.side=Ni):y.renderBufferDirect(H,j,V,z,T,pe),T.onAfterRender(y,j,H,V,z,pe)}function fn(T,j,H){j.isScene!==!0&&(j=be);let V=Ce.get(T),z=c.state.lights,pe=c.state.shadowsArray,Se=z.state.version,Pe=G.getParameters(T,z.state,pe,j,H),Oe=G.getProgramCacheKey(Pe),ze=V.programs;V.environment=T.isMeshStandardMaterial?j.environment:null,V.fog=j.fog,V.envMap=(T.isMeshStandardMaterial?ke:Ne).get(T.envMap||V.environment),V.envMapRotation=V.environment!==null&&T.envMap===null?j.environmentRotation:T.envMapRotation,ze===void 0&&(T.addEventListener("dispose",J),ze=new Map,V.programs=ze);let Ye=ze.get(Oe);if(Ye!==void 0){if(V.currentProgram===Ye&&V.lightsStateVersion===Se)return hn(T,Pe),Ye}else Pe.uniforms=G.getUniforms(T),T.onBeforeCompile(Pe,y),Ye=G.acquireProgram(Pe,Oe),ze.set(Oe,Ye),V.uniforms=Pe.uniforms;let We=V.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(We.clippingPlanes=X.uniform),hn(T,Pe),V.needsLights=Tr(T),V.lightsStateVersion=Se,V.needsLights&&(We.ambientLightColor.value=z.state.ambient,We.lightProbe.value=z.state.probe,We.directionalLights.value=z.state.directional,We.directionalLightShadows.value=z.state.directionalShadow,We.spotLights.value=z.state.spot,We.spotLightShadows.value=z.state.spotShadow,We.rectAreaLights.value=z.state.rectArea,We.ltc_1.value=z.state.rectAreaLTC1,We.ltc_2.value=z.state.rectAreaLTC2,We.pointLights.value=z.state.point,We.pointLightShadows.value=z.state.pointShadow,We.hemisphereLights.value=z.state.hemi,We.directionalShadowMap.value=z.state.directionalShadowMap,We.directionalShadowMatrix.value=z.state.directionalShadowMatrix,We.spotShadowMap.value=z.state.spotShadowMap,We.spotLightMatrix.value=z.state.spotLightMatrix,We.spotLightMap.value=z.state.spotLightMap,We.pointShadowMap.value=z.state.pointShadowMap,We.pointShadowMatrix.value=z.state.pointShadowMatrix),V.currentProgram=Ye,V.uniformsList=null,Ye}function Wa(T){if(T.uniformsList===null){let j=T.currentProgram.getUniforms();T.uniformsList=iu.seqWithValue(j.seq,T.uniforms)}return T.uniformsList}function hn(T,j){let H=Ce.get(T);H.outputColorSpace=j.outputColorSpace,H.batching=j.batching,H.batchingColor=j.batchingColor,H.instancing=j.instancing,H.instancingColor=j.instancingColor,H.instancingMorph=j.instancingMorph,H.skinning=j.skinning,H.morphTargets=j.morphTargets,H.morphNormals=j.morphNormals,H.morphColors=j.morphColors,H.morphTargetsCount=j.morphTargetsCount,H.numClippingPlanes=j.numClippingPlanes,H.numIntersection=j.numClipIntersection,H.vertexAlphas=j.vertexAlphas,H.vertexTangents=j.vertexTangents,H.toneMapping=j.toneMapping}function Bi(T,j,H,V,z){j.isScene!==!0&&(j=be),Fe.resetTextureUnits();let pe=j.fog,Se=V.isMeshStandardMaterial?j.environment:null,Pe=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ho,Oe=(V.isMeshStandardMaterial?ke:Ne).get(V.envMap||Se),ze=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ye=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),We=!!H.morphAttributes.position,je=!!H.morphAttributes.normal,ot=!!H.morphAttributes.color,xt=xs;V.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(xt=y.toneMapping);let vt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,St=vt!==void 0?vt.length:0,Ze=Ce.get(V),Ot=c.state.lights;if(me===!0&&($===!0||T!==S)){let _a=T===S&&V.id===w;X.setState(V,T,_a)}let ut=!1;V.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==Ot.state.version||Ze.outputColorSpace!==Pe||z.isBatchedMesh&&Ze.batching===!1||!z.isBatchedMesh&&Ze.batching===!0||z.isBatchedMesh&&Ze.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ze.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ze.instancing===!1||!z.isInstancedMesh&&Ze.instancing===!0||z.isSkinnedMesh&&Ze.skinning===!1||!z.isSkinnedMesh&&Ze.skinning===!0||z.isInstancedMesh&&Ze.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ze.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ze.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ze.instancingMorph===!1&&z.morphTexture!==null||Ze.envMap!==Oe||V.fog===!0&&Ze.fog!==pe||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==X.numPlanes||Ze.numIntersection!==X.numIntersection)||Ze.vertexAlphas!==ze||Ze.vertexTangents!==Ye||Ze.morphTargets!==We||Ze.morphNormals!==je||Ze.morphColors!==ot||Ze.toneMapping!==xt||Ze.morphTargetsCount!==St)&&(ut=!0):(ut=!0,Ze.__version=V.version);let qt=Ze.currentProgram;ut===!0&&(qt=fn(V,j,z));let li=!1,La=!1,ui=!1,Xt=qt.getUniforms(),$a=Ze.uniforms;if(Te.useProgram(qt.program)&&(li=!0,La=!0,ui=!0),V.id!==w&&(w=V.id,La=!0),li||S!==T){Te.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Xt.setValue(R,"projectionMatrix",T.projectionMatrix),Xt.setValue(R,"viewMatrix",T.matrixWorldInverse);let za=Xt.map.cameraPosition;za!==void 0&&za.setValue(R,_e.setFromMatrixPosition(T.matrixWorld)),De.logarithmicDepthBuffer&&Xt.setValue(R,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Xt.setValue(R,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,La=!0,ui=!0)}if(z.isSkinnedMesh){Xt.setOptional(R,z,"bindMatrix"),Xt.setOptional(R,z,"bindMatrixInverse");let _a=z.skeleton;_a&&(_a.boneTexture===null&&_a.computeBoneTexture(),Xt.setValue(R,"boneTexture",_a.boneTexture,Fe))}z.isBatchedMesh&&(Xt.setOptional(R,z,"batchingTexture"),Xt.setValue(R,"batchingTexture",z._matricesTexture,Fe),Xt.setOptional(R,z,"batchingIdTexture"),Xt.setValue(R,"batchingIdTexture",z._indirectTexture,Fe),Xt.setOptional(R,z,"batchingColorTexture"),z._colorsTexture!==null&&Xt.setValue(R,"batchingColorTexture",z._colorsTexture,Fe));let la=H.morphAttributes;if((la.position!==void 0||la.normal!==void 0||la.color!==void 0)&&I.update(z,H,qt),(La||Ze.receiveShadow!==z.receiveShadow)&&(Ze.receiveShadow=z.receiveShadow,Xt.setValue(R,"receiveShadow",z.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&($a.envMap.value=Oe,$a.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&j.environment!==null&&($a.envMapIntensity.value=j.environmentIntensity),La&&(Xt.setValue(R,"toneMappingExposure",y.toneMappingExposure),Ze.needsLights&&Cr($a,ui),pe&&V.fog===!0&&ce.refreshFogUniforms($a,pe),ce.refreshMaterialUniforms($a,V,Y,ge,c.state.transmissionRenderTarget[T.id]),iu.upload(R,Wa(Ze),$a,Fe)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(iu.upload(R,Wa(Ze),$a,Fe),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Xt.setValue(R,"center",z.center),Xt.setValue(R,"modelViewMatrix",z.modelViewMatrix),Xt.setValue(R,"normalMatrix",z.normalMatrix),Xt.setValue(R,"modelMatrix",z.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let _a=V.uniformsGroups;for(let za=0,Co=_a.length;za<Co;za++){let Fi=_a[za];ye.update(Fi,qt),ye.bind(Fi,qt)}}return qt}function Cr(T,j){T.ambientLightColor.needsUpdate=j,T.lightProbe.needsUpdate=j,T.directionalLights.needsUpdate=j,T.directionalLightShadows.needsUpdate=j,T.pointLights.needsUpdate=j,T.pointLightShadows.needsUpdate=j,T.spotLights.needsUpdate=j,T.spotLightShadows.needsUpdate=j,T.rectAreaLights.needsUpdate=j,T.hemisphereLights.needsUpdate=j}function Tr(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(T,j,H){let V=Ce.get(T);V.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Ce.get(T.texture).__webglTexture=j,Ce.get(T.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:H,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,j){let H=Ce.get(T);H.__webglFramebuffer=j,H.__useDefaultFramebuffer=j===void 0};let Lr=R.createFramebuffer();this.setRenderTarget=function(T,j=0,H=0){P=T,L=j,A=H;let V=!0,z=null,pe=!1,Se=!1;if(T){let Oe=Ce.get(T);if(Oe.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(R.FRAMEBUFFER,null),V=!1;else if(Oe.__webglFramebuffer===void 0)Fe.setupRenderTarget(T);else if(Oe.__hasExternalTextures)Fe.rebindTextures(T,Ce.get(T.texture).__webglTexture,Ce.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let We=T.depthTexture;if(Oe.__boundDepthTexture!==We){if(We!==null&&Ce.has(We)&&(T.width!==We.image.width||T.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(T)}}let ze=T.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Se=!0);let Ye=Ce.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ye[j])?z=Ye[j][H]:z=Ye[j],pe=!0):T.samples>0&&Fe.useMultisampledRTT(T)===!1?z=Ce.get(T).__webglMultisampledFramebuffer:Array.isArray(Ye)?z=Ye[H]:z=Ye,E.copy(T.viewport),U.copy(T.scissor),te=T.scissorTest}else E.copy(Le).multiplyScalar(Y).floor(),U.copy(xe).multiplyScalar(Y).floor(),te=Re;if(H!==0&&(z=Lr),Te.bindFramebuffer(R.FRAMEBUFFER,z)&&V&&Te.drawBuffers(T,z),Te.viewport(E),Te.scissor(U),Te.setScissorTest(te),pe){let Oe=Ce.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+j,Oe.__webglTexture,H)}else if(Se){let Oe=j;for(let ze=0;ze<T.textures.length;ze++){let Ye=Ce.get(T.textures[ze]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+ze,Ye.__webglTexture,H,Oe)}}else if(T!==null&&H!==0){let Oe=Ce.get(T.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Oe.__webglTexture,H)}w=-1},this.readRenderTargetPixels=function(T,j,H,V,z,pe,Se,Pe=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Ce.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Se!==void 0&&(Oe=Oe[Se]),Oe){Te.bindFramebuffer(R.FRAMEBUFFER,Oe);try{let ze=T.textures[Pe],Ye=ze.format,We=ze.type;if(!De.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=T.width-V&&H>=0&&H<=T.height-z&&(T.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Pe),R.readPixels(j,H,V,z,Q.convert(Ye),Q.convert(We),pe))}finally{let ze=P!==null?Ce.get(P).__webglFramebuffer:null;Te.bindFramebuffer(R.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(T,j,H,V,z,pe,Se,Pe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Ce.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Se!==void 0&&(Oe=Oe[Se]),Oe)if(j>=0&&j<=T.width-V&&H>=0&&H<=T.height-z){Te.bindFramebuffer(R.FRAMEBUFFER,Oe);let ze=T.textures[Pe],Ye=ze.format,We=ze.type;if(!De.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,je),R.bufferData(R.PIXEL_PACK_BUFFER,pe.byteLength,R.STREAM_READ),T.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Pe),R.readPixels(j,H,V,z,Q.convert(Ye),Q.convert(We),0);let ot=P!==null?Ce.get(P).__webglFramebuffer:null;Te.bindFramebuffer(R.FRAMEBUFFER,ot);let xt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await PT(R,xt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,je),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,pe),R.deleteBuffer(je),R.deleteSync(xt),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,j=null,H=0){let V=Math.pow(2,-H),z=Math.floor(T.image.width*V),pe=Math.floor(T.image.height*V),Se=j!==null?j.x:0,Pe=j!==null?j.y:0;Fe.setTexture2D(T,0),R.copyTexSubImage2D(R.TEXTURE_2D,H,0,0,Se,Pe,z,pe),Te.unbindTexture()};let ys=R.createFramebuffer(),wo=R.createFramebuffer();this.copyTextureToTexture=function(T,j,H=null,V=null,z=0,pe=null){pe===null&&(z!==0?(Yl("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),pe=z,z=0):pe=0);let Se,Pe,Oe,ze,Ye,We,je,ot,xt,vt=T.isCompressedTexture?T.mipmaps[pe]:T.image;if(H!==null)Se=H.max.x-H.min.x,Pe=H.max.y-H.min.y,Oe=H.isBox3?H.max.z-H.min.z:1,ze=H.min.x,Ye=H.min.y,We=H.isBox3?H.min.z:0;else{let la=Math.pow(2,-z);Se=Math.floor(vt.width*la),Pe=Math.floor(vt.height*la),T.isDataArrayTexture?Oe=vt.depth:T.isData3DTexture?Oe=Math.floor(vt.depth*la):Oe=1,ze=0,Ye=0,We=0}V!==null?(je=V.x,ot=V.y,xt=V.z):(je=0,ot=0,xt=0);let St=Q.convert(j.format),Ze=Q.convert(j.type),Ot;j.isData3DTexture?(Fe.setTexture3D(j,0),Ot=R.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(Fe.setTexture2DArray(j,0),Ot=R.TEXTURE_2D_ARRAY):(Fe.setTexture2D(j,0),Ot=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,j.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,j.unpackAlignment);let ut=R.getParameter(R.UNPACK_ROW_LENGTH),qt=R.getParameter(R.UNPACK_IMAGE_HEIGHT),li=R.getParameter(R.UNPACK_SKIP_PIXELS),La=R.getParameter(R.UNPACK_SKIP_ROWS),ui=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,vt.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,vt.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,ze),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ye),R.pixelStorei(R.UNPACK_SKIP_IMAGES,We);let Xt=T.isDataArrayTexture||T.isData3DTexture,$a=j.isDataArrayTexture||j.isData3DTexture;if(T.isDepthTexture){let la=Ce.get(T),_a=Ce.get(j),za=Ce.get(la.__renderTarget),Co=Ce.get(_a.__renderTarget);Te.bindFramebuffer(R.READ_FRAMEBUFFER,za.__webglFramebuffer),Te.bindFramebuffer(R.DRAW_FRAMEBUFFER,Co.__webglFramebuffer);for(let Fi=0;Fi<Oe;Fi++)Xt&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ce.get(T).__webglTexture,z,We+Fi),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,Ce.get(j).__webglTexture,pe,xt+Fi)),R.blitFramebuffer(ze,Ye,Se,Pe,je,ot,Se,Pe,R.DEPTH_BUFFER_BIT,R.NEAREST);Te.bindFramebuffer(R.READ_FRAMEBUFFER,null),Te.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(z!==0||T.isRenderTargetTexture||Ce.has(T)){let la=Ce.get(T),_a=Ce.get(j);Te.bindFramebuffer(R.READ_FRAMEBUFFER,ys),Te.bindFramebuffer(R.DRAW_FRAMEBUFFER,wo);for(let za=0;za<Oe;za++)Xt?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,la.__webglTexture,z,We+za):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,la.__webglTexture,z),$a?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,_a.__webglTexture,pe,xt+za):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,_a.__webglTexture,pe),z!==0?R.blitFramebuffer(ze,Ye,Se,Pe,je,ot,Se,Pe,R.COLOR_BUFFER_BIT,R.NEAREST):$a?R.copyTexSubImage3D(Ot,pe,je,ot,xt+za,ze,Ye,Se,Pe):R.copyTexSubImage2D(Ot,pe,je,ot,ze,Ye,Se,Pe);Te.bindFramebuffer(R.READ_FRAMEBUFFER,null),Te.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else $a?T.isDataTexture||T.isData3DTexture?R.texSubImage3D(Ot,pe,je,ot,xt,Se,Pe,Oe,St,Ze,vt.data):j.isCompressedArrayTexture?R.compressedTexSubImage3D(Ot,pe,je,ot,xt,Se,Pe,Oe,St,vt.data):R.texSubImage3D(Ot,pe,je,ot,xt,Se,Pe,Oe,St,Ze,vt):T.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,pe,je,ot,Se,Pe,St,Ze,vt.data):T.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,pe,je,ot,vt.width,vt.height,St,vt.data):R.texSubImage2D(R.TEXTURE_2D,pe,je,ot,Se,Pe,St,Ze,vt);R.pixelStorei(R.UNPACK_ROW_LENGTH,ut),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,qt),R.pixelStorei(R.UNPACK_SKIP_PIXELS,li),R.pixelStorei(R.UNPACK_SKIP_ROWS,La),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ui),pe===0&&j.generateMipmaps&&R.generateMipmap(Ot),Te.unbindTexture()},this.initRenderTarget=function(T){Ce.get(T).__webglFramebuffer===void 0&&Fe.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Fe.setTextureCube(T,0):T.isData3DTexture?Fe.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Fe.setTexture2DArray(T,0):Fe.setTexture2D(T,0),Te.unbindTexture()},this.resetState=function(){L=0,A=0,P=null,Te.reset(),K.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let a=this.getContext();a.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),a.unpackColorSpace=yt._getUnpackColorSpace()}};var Pm=class extends po{constructor(){super();let e=new vr;e.deleteAttribute("uv");let a=new Pi({side:Ba}),n=new Pi,i=new br(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);let s=new Nt(e,a);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let r=new id(e,n,6),o=new Oa;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),r.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),r.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),r.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),r.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),r.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),r.setMatrixAt(5,o.matrix),this.add(r);let l=new Nt(e,ou(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let u=new Nt(e,ou(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);let d=new Nt(e,ou(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);let h=new Nt(e,ou(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let f=new Nt(e,ou(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let p=new Nt(e,ou(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(a=>{a.isMesh&&(e.add(a.geometry),e.add(a.material))});for(let a of e)a.dispose()}};function ou(t){return new fd({color:0,emissive:16777215,emissiveIntensity:t})}var Mo=tt(zt(),1),lu=[{id:"glass",label:"\u6DB2\u6001\u5149\u5B66\u73BB\u7483",main:{color:14412542,metalness:.04,roughness:.05,transmission:.94,thickness:2.2,ior:1.52,iridescence:1,iridescenceIOR:1.38,clearcoat:1,clearcoatRoughness:.04,attenuationColor:new nt(6514417),attenuationDistance:2.4},ring:{color:14870768,metalness:.96,roughness:.14},core:{color:8490232,emissive:5195493,emissiveIntensity:1.2}},{id:"titanium",label:"\u62C9\u4E1D\u6697\u949B\u91D1\u5C5E",main:{color:3882836,metalness:.96,roughness:.18,transmission:0,thickness:0,ior:1.5,iridescence:.55,iridescenceIOR:1.6,clearcoat:.9,clearcoatRoughness:.12,attenuationColor:new nt(3718648),attenuationDistance:3},ring:{color:9684477,metalness:.92,roughness:.12},core:{color:3718648,emissive:165063,emissiveIntensity:1.6}},{id:"prism",label:"\u5168\u606F\u68F1\u955C\u6676\u4F53",main:{color:16109822,metalness:.12,roughness:.03,transmission:.92,thickness:2.8,ior:1.72,iridescence:1,iridescenceIOR:1.85,clearcoat:1,clearcoatRoughness:.02,attenuationColor:new nt(11032055),attenuationDistance:1.8},ring:{color:16317180,metalness:.98,roughness:.08},core:{color:12616956,emissive:8141549,emissiveIntensity:1.5}}];function My(){let t=(0,wr.useRef)(null),[e,a]=(0,wr.useState)("glass"),n=(0,wr.useRef)("glass");return(0,wr.useEffect)(()=>{n.current=e},[e]),(0,wr.useEffect)(()=>{let i=t.current;if(!i)return;let s;try{s=new Rm({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return}s.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),s.toneMapping=Vp,s.toneMappingExposure=1.18,s.outputColorSpace=ja,i.appendChild(s.domElement),s.domElement.style.width="100%",s.domElement.style.height="100%",s.domElement.style.display="block";let r=new po,o=new Na(36,1,.1,100);o.position.set(0,0,7.4);let l=new su(s),u=l.fromScene(new Pm,.04).texture;r.environment=u;let d=new gd(14739455,2.8);d.position.set(4.5,5.5,5),r.add(d);let h=new br(8490232,22,18);h.position.set(-4.2,2.2,-2.5),r.add(h);let f=new br(3718648,16,16);f.position.set(3.8,-3.2,2.8),r.add(f);let p=new cs;r.add(p);let x=new cd(1.16,.34,220,44,2,3),_=new dd(lu[0].main),m=new Nt(x,_);p.add(m);let c=new Ql(2.05,.018,24,160),g=new Pi(lu[0].ring),v=new Nt(c,g);v.rotation.set(1.15,.3,0),p.add(v);let y=new Ql(1.78,.012,20,140),C=new Nt(y,g);C.rotation.set(-.85,.65,.25),p.add(C);let L=new od(.46,0),A=new Pi({...lu[0].core,metalness:.4,roughness:.15}),P=new Nt(L,A);p.add(P);let w=new ud(.055,24,24),S=[];for(let be=0;be<3;be++){let Ae=new Nt(w,g);p.add(Ae),S.push({mesh:Ae,radius:2.05,offset:be/3*Math.PI*2})}let E=be=>{let Ae=lu.find(Ke=>Ke.id===be)||lu[0];_.color.setHex(Ae.main.color),_.metalness=Ae.main.metalness,_.roughness=Ae.main.roughness,_.transmission=Ae.main.transmission,_.thickness=Ae.main.thickness,_.ior=Ae.main.ior,_.iridescence=Ae.main.iridescence,_.iridescenceIOR=Ae.main.iridescenceIOR,_.clearcoat=Ae.main.clearcoat,_.clearcoatRoughness=Ae.main.clearcoatRoughness,_.attenuationColor.copy(Ae.main.attenuationColor),_.attenuationDistance=Ae.main.attenuationDistance,_.envMapIntensity=be==="titanium"?2.2:1.5,_.needsUpdate=!0,g.color.setHex(Ae.ring.color),g.metalness=Ae.ring.metalness,g.roughness=Ae.ring.roughness,A.color.setHex(Ae.core.color),A.emissive.setHex(Ae.core.emissive),A.emissiveIntensity=Ae.core.emissiveIntensity},U="glass",te=()=>{let be=i.clientWidth||440,Ae=i.clientHeight||440;o.aspect=be/Math.max(Ae,1),o.updateProjectionMatrix(),s.setSize(be,Ae,!1)};te();let le=new ResizeObserver(te);le.observe(i);let W=!1,ne=0,ge=0,Y=.4,de=.22,ie=.4,Le=.22,xe=0,Re=0,ve=be=>{W=!0,ne=be.clientX,ge=be.clientY},me=be=>{let Ae=i.getBoundingClientRect();xe=((be.clientX-Ae.left)/Math.max(Ae.width,1)-.5)*.5,Re=((be.clientY-Ae.top)/Math.max(Ae.height,1)-.5)*.4,W&&(Y+=(be.clientX-ne)*.01,de=Math.max(-1.1,Math.min(1.1,de+(be.clientY-ge)*.01)),ne=be.clientX,ge=be.clientY)},$=()=>{W=!1};i.addEventListener("pointerdown",ve),window.addEventListener("pointermove",me,{passive:!0}),window.addEventListener("pointerup",$);let M=0,_e=performance.now(),k=be=>{M=requestAnimationFrame(k);let Ae=(be-_e)*.001;n.current!==U&&(U=n.current,E(U)),W||(Y+=.0045),ie+=(Y+xe-ie)*.08,Le+=(de+Re-Le)*.08,p.rotation.y=ie,p.rotation.x=Le,p.position.y=Math.sin(Ae*1.15)*.12,P.rotation.y=-Ae*.9,P.rotation.x=Ae*.55,v.rotation.z=Ae*.22,C.rotation.z=-Ae*.18,S.forEach((Ke,R)=>{let we=Ae*.75+Ke.offset;Ke.mesh.position.set(Math.cos(we)*Ke.radius,Math.sin(we*1.3+R)*.62,Math.sin(we)*Ke.radius*.7)}),s.render(r,o)};return M=requestAnimationFrame(k),()=>{cancelAnimationFrame(M),le.disconnect(),i.removeEventListener("pointerdown",ve),window.removeEventListener("pointermove",me),window.removeEventListener("pointerup",$),x.dispose(),_.dispose(),c.dispose(),y.dispose(),g.dispose(),L.dispose(),A.dispose(),w.dispose(),u.dispose(),l.dispose(),s.dispose(),s.domElement.parentNode===i&&i.removeChild(s.domElement)}},[]),(0,Mo.jsxs)("div",{className:"spline-stage",children:[(0,Mo.jsx)("div",{className:"spline-canvas-host",ref:t,"aria-label":"\u4EA4\u4E92\u5F0F\u5B9E\u65F6 PBR \u6DB2\u6001\u5149\u5B66\u73BB\u7483 3D \u96D5\u5851"}),(0,Mo.jsx)("div",{className:"spline-controls",role:"group","aria-label":"\u5B9E\u65F6 PBR \u6750\u8D28\u5207\u6362",children:lu.map(i=>(0,Mo.jsx)("button",{type:"button",className:`spline-pill${e===i.id?" is-active":""}`,onClick:()=>a(i.id),children:i.label},i.id))}),(0,Mo.jsx)("div",{className:"spline-hint",children:"\u62D6\u52A8 360\xB0 \u65CB\u8F6C\u5B9E\u65F6 Three.js PBR \u96D5\u5851 \xB7 \u70B9\u51FB\u5207\u6362\u5149\u5B66\u6750\u8D28"})]})}var O=tt(zt(),1),iO=[{title:"3D \u5DE5\u4E1A\u6C34\u5BC6\u62C6\u4EF6 \xB7 .3MF",description:"\u539F\u751F\u89E3\u6790 .GLB / .STL\uFF0C949ms \u6C34\u5BC6\u5E03\u5C14\u62C6\u4EF6\uFF0C\u81EA\u52A8\u751F\u6210\u71D5\u5C3E\u69AB\u3001\u5F3A\u78C1\u6C89\u5B54\u4E0E\u62D3\u7AF9\u6446\u76D8\u3002",visual:"analytics"},{title:"8K 300DPI CMYK \u5370\u524D",description:"\u672C\u673A Vulkan GPU 8K \u8D85\u5206\uFF0C\u76F4\u51FA 3mm \u51FA\u8840\u88C1\u5207\u5370\u5237 PDF/TIFF\u3001\u771F\u5206\u5C42 .PSD \u4E0E\u5168\u5F69 SVG\u3002",visual:"dashboard"},{title:"\u591A\u6A21\u578B Agent \xB7 27 \u9879\u539F\u751F\u5DE5\u5177",description:"\u539F\u751F\u5BF9\u63A5 Gemini\u3001Claude\u3001GPT\u3001DeepSeek\u3001Ollama \u4E0E\u4E2A\u4EBA Google Flow\uFF1B\u96F6\u8D39\u6B65\u9AA4\u81EA\u52A8\u4E32\u884C\uFF0C\u4ED8\u8D39\u8282\u70B9\u663E\u5F0F\u786E\u8BA4\u3002",visual:"collaboration",colSpan:2,rowSpan:2},{title:"EditRoom 48kHz & \u526A\u6620\u4E13\u4E1A\u7248\u76F4\u5199",description:"AI \u7741\u773C\u770B\u5173\u952E\u5E27\u5BA1\u7247\uFF0C\u79BB\u7EBF\u65C1\u767D\u81EA\u52A8\u89E6\u53D1 -12dB BGM \u95EA\u907F\uFF0C60fps H.264 \u6210\u7247\u5E76\u4E00\u952E\u76F4\u5199\u526A\u6620\u5DE5\u7A0B\u8349\u7A3F\u7BB1\u3002",visual:"automation",colSpan:2,rowSpan:2},{title:"23 \u7AD9\u96F6 Key \u6B63\u7248\u7D20\u6750\u4E0E\u5DE5\u5177\u7BB1",description:"NB3 8 \u5927\u5168\u753B\u5E45\u4EA4\u4E92\u5DE5\u574A\u4E09\u5F15\u64CE\u81EA\u7531\u5207\u6362\uFF0C23 \u4E2A\u514D Key \u5F00\u653E\u7D20\u6750\u7AD9\u76F4\u5165\u753B\u5E03\u3002",visual:"integration"},{title:"0-Python DPAPI & Ed25519 \u79BB\u7EBF\u5B89\u5168",description:"\u672A\u53D1\u65B0\u54C1 100% \u7559\u5B58\u672C\u673A\u786C\u76D8\uFF0C\u539F\u751F DPAPI \u52A0\u5BC6\u5B58\u5BC6\u94A5\uFF0C\u652F\u6301\u79BB\u7EBF\u6388\u6743\u4E0E\u4E00\u952E .zip \u5F52\u6863\u3002",visual:"security"}],sO=[{idx:"01 / PARTING STUDIO",badge:".3MF + A4 \u62A5\u4EF7",title:"Manifold \u6BEB\u79D2\u6C34\u5BC6\u62C6\u4EF6",desc:"\u5F7B\u5E95\u544A\u522B AI \u767D\u6A21\u7834\u9762\u65E0\u6CD5\u6253\u5370\u7684\u6B7B\u5C40\u3002\u771F\u5B9E\u4F53\u79EF\u6D4B\u91CF\u3001\u5706\u67F1\u5B9A\u4F4D\u9500\u3001\u9632\u65CB\u71D5\u5C3E\u69AB\u4E0E\u5F3A\u78C1\u6C89\u5B54\u4E00\u952E\u751F\u6210\uFF0C\u9644\u5E26 5 \u5DE5\u827A\u514B\u91CD\u62A5\u4EF7\u7532\u65B9\u63D0\u6848 PDF\u3002",footL:"\u516C\u5DEE\u95F4\u9699 +0.15 mm",footR:"\u672C\u673A 0 \u79EF\u5206"},{idx:"02 / PRINTPRESS 8K",badge:"300DPI CMYK",title:"\u5370\u5382\u7EA7 8K \u51FA\u8840\u5206\u8272\u6BCD\u7248",desc:"\u4E0D\u518D\u88AB\u5370\u5382\u4EE5 1K RGB \u5E9F\u56FE\u6253\u56DE\u3002\u672C\u673A Vulkan GPU 8K \u65E0\u635F\u653E\u5927\uFF0C\u4E00\u952E\u53E0\u52A0 3mm \u51FA\u8840\u7EBF\u4E0E\u88C1\u5207\u6807\u8BB0\uFF0C\u76F4\u51FA\u5370\u5237\u7EA7 CMYK PDF \u4E0E TIFF\u3002",footL:"7750 \xD7 7750 px",footR:"\u771F CMYK \u5206\u8272"},{idx:"03 / LAYERED PSD & SVG",badge:"Z-ORDER .PSD",title:"\u900F\u660E\u62C6\u5C42\u4E0E\u5168\u5F69\u77E2\u91CF\u91CD\u6784",desc:"\u5C06\u590D\u6742\u6D77\u62A5\u81EA\u52A8\u62C6\u89E3\u4E3A\u72EC\u7ACB\u900F\u660E\u524D\u666F\u4E0E\u80CC\u666F\uFF0C\u81EA\u7531\u8C03\u6574 Z \u8F74\u5C42\u5E8F\u5BFC\u51FA\u771F\u5206\u5C42 .PSD \u8FDB Photoshop \u7CBE\u4FEE\uFF0C\u6216\u7528 Rust VTracer \u77E2\u91CF\u5316\u4E3A\u65E0\u9650\u653E\u5927 SVG\u3002",footL:"\u539F\u751F Photoshop \u53EF\u7F16",footR:"Rust VTracer"},{idx:"04 / EDITROOM PRO",badge:"\u526A\u6620\u5DE5\u7A0B\u76F4\u5199",title:"48kHz \u81EA\u52A8\u95EA\u907F\u4E0E\u8349\u7A3F\u8854\u63A5",desc:"\u628A\u4EA7\u54C1\u56FE\u4E0E\u5206\u955C\u76F4\u63A5\u63A8\u8FDB\u591A\u8F68\u65F6\u95F4\u8F74\uFF1A\u79BB\u7EBF\u914D\u97F3\u81EA\u52A8\u538B\u4F4E\u80CC\u666F\u97F3\u4E50 -12dB\uFF0CAI \u5BFC\u6F14\u62BD\u5E27\u7ED9\u8282\u594F\u5EFA\u8BAE\uFF0C\u6210\u7247\u6216\u526A\u6620\u8349\u7A3F\u4E00\u952E\u4EA4\u4ED8\u3002",footL:"48 kHz \xB7 60 fps",footR:"\u76F4\u5199\u526A\u6620\u4E13\u4E1A\u7248"}],rO=[{link:"#pricing",text:"8K CMYK \u5370\u524D",marquee:"8K 300DPI CMYK \xB7 3MM \u51FA\u8840 PDF \xB7 \u771F\u5206\u5C42 .PSD \xB7 \u672C\u673A\u96F6\u62BD\u6210",meta:"300DPI \u5370\u5237\u6BCD\u7248"},{link:"#pricing",text:"3D \u6C34\u5BC6\u62C6\u4EF6",marquee:"MANIFOLD .GLB/.STL \xB7 \u9632\u65CB\u71D5\u5C3E\u69AB \xB7 \u62D3\u7AF9 .3MF \xB7 \u7532\u65B9\u514B\u91CD\u62A5\u4EF7",meta:"949ms \u672C\u673A\u5B9E\u6D4B"},{link:"#pricing",text:"\u526A\u6620\u76F4\u5199\u8349\u7A3F",marquee:"EDITROOM PRO \xB7 48KHZ \u81EA\u52A8\u95EA\u907F -12DB \xB7 AI \u770B\u5E27\u5BFC\u6F14 \xB7 \u76F4\u5199\u526A\u6620",meta:"\u544A\u522B\u624B\u52A8\u642C\u7D20\u6750"},{link:"#pricing",text:"\u53CC\u6A21\u5F0F\u7B97\u529B\u81EA\u7531",marquee:"\u7701\u5FC3\u6258\u7BA1\u70B9\u6570\u7248 \xB7 \u4E13\u4E1A BYOK \u96F6\u62BD\u6210\u4E70\u65AD \xB7 \u5BA2\u6237\u4E2A\u4EBA GOOGLE FLOW",meta:"\u4E00\u5957\u684C\u9762\u5168\u8986\u76D6"},{link:"#pricing",text:"\u672C\u673A\u65B0\u54C1\u4FDD\u5BC6",marquee:"DPAPI \u539F\u751F\u52A0\u5BC6\u51ED\u636E \xB7 ED25519 \u79BB\u7EBF\u9A8C\u7B7E \xB7 \u4E00\u952E .ZIP \u5F52\u6863\u4EA4\u4ED8",meta:"\u672A\u53D1\u65B0\u54C1\u4E0D\u4E0A\u4E91"}],oO=[{q:"\u5B8C\u5168\u4E0D\u61C2\u4EE3\u7801\u548C API Key\uFF0C\u4E0B\u8F7D\u540E\u80FD\u76F4\u63A5\u8DD1\u901A\u5417\uFF1F",a:"\u53EF\u4EE5\u3002AXON v1.1 \u5DF2\u5F7B\u5E95\u79FB\u9664 Python \u4F9D\u8D56\uFF0C\u89E3\u538B\u53CC\u51FB Axon.exe \u5373\u53EF\u542F\u52A8\uFF1B\u65B0\u88C5\u81EA\u52A8\u8D60\u9001 50 \u6258\u7BA1\u4F53\u9A8C\u70B9\u6570\uFF0C\u9009\u62E9\u300C\u7701\u5FC3\u6258\u7BA1\u70B9\u6570\u7248\u300D\u65E0\u9700\u81EA\u5DF1\u6298\u817E\u6D77\u5916\u4FE1\u7528\u5361\u6216\u914D\u7F6E\u591A\u5957 API Key\uFF0C60 \u79D2\u5373\u53EF\u8DD1\u901A\u9996\u4EF6\u5546\u4E1A\u4EA4\u4ED8\u3002"},{q:"\u6211\u81EA\u5DF1\u5DF2\u7ECF\u6709 Gemini / Claude / GPT \u6216 Google Flow \u8D26\u53F7\u600E\u4E48\u529E\uFF1F",a:"\u76F4\u63A5\u9009\u62E9\u300C\u4E13\u4E1A\u672C\u5730\u7248\uFF08BYOK Pro\uFF09\u300D\u3002\u5728\u63A7\u5236\u4E2D\u67A2\u586B\u5165\u4F60\u81EA\u5DF1\u7684 API Key\uFF0C\u5E76\u5728\u72EC\u7ACB\u5F15\u5BFC\u4E2D\u7ED1\u5B9A\u81EA\u5DF1\u7684 Google Flow \u8D26\u53F7\u5373\u53EF\uFF0C\u5E73\u53F0\u96F6\u62BD\u6210\uFF1B\u6240\u6709\u5BC6\u94A5\u4EC5\u4F7F\u7528 Windows \u539F\u751F DPAPI \u52A0\u5BC6\u5B58\u5728\u4F60\u7684\u7535\u8111\u4E0A\u3002"},{q:"\u672A\u53D1\u5E03\u7684\u6F6E\u73A9\u6A21\u578B\u548C\u5305\u88C5\u65B0\u54C1\u4F1A\u4E0A\u4F20\u5230\u7B2C\u4E09\u65B9\u670D\u52A1\u5668\u5417\uFF1F",a:"\u4E0D\u4F1A\u30023D \u6C34\u5BC6\u62C6\u4EF6\u3001\u4F53\u79EF\u514B\u91CD\u6D4B\u7B97\u30018K \u5370\u524D\u5206\u8272\u3001\u771F\u5206\u5C42 PSD \u4E0E EditRoom \u526A\u8F91\u5BFC\u51FA\u5168\u90E8\u5728\u4F60\u7684\u672C\u673A\u8FD0\u884C\uFF1BBYOK Pro \u652F\u6301 Ed25519 \u79BB\u7EBF\u9A8C\u7B7E\u6FC0\u6D3B\uFF0C\u6BCF\u4E00\u6B21\u4E91\u7AEF\u8C03\u7528\u90FD\u9700\u8981\u4F60\u660E\u786E\u6279\u51C6\u3002"},{q:"\u4F7F\u7528\u8FC7\u7A0B\u4E2D\u9047\u5230 Bug \u6216\u6709\u65B0\u9700\u6C42\u600E\u4E48\u53CD\u9988\u7ED9\u4F60\u4EEC\uFF1F",a:"\u70B9\u51FB\u8F6F\u4EF6\u53F3\u4E0B\u89D2\u300C\u53CD\u9988\u300D\u6309\u94AE\uFF0C\u586B\u5199\u63CF\u8FF0\u5E76\u652F\u6301 Ctrl+V \u8D34\u56FE\uFF1B\u7CFB\u7EDF\u4F1A\u81EA\u52A8\u5BF9\u6240\u6709\u654F\u611F\u5BC6\u94A5\u4E0E\u753B\u5E03\u9690\u79C1\u6253\u7801\uFF0C\u8054\u7F51\u76F4\u8FBE\u5F00\u53D1\u8005\u540E\u53F0\u5DE5\u5355\u6C60\uFF0C\u79BB\u7EBF\u4E00\u952E\u751F\u6210 .json \u8BCA\u65AD\u5305\u53D1\u8FDB\u552E\u540E\u5FAE\u4FE1\u7FA4\u5373\u53EF\u79D2\u5B9A\u4F4D\u3002"}];function wy(){let t=typeof window<"u"&&window.AXON_SITE_CONFIG||{},[e,a]=(0,oi.useState)("monthly"),[n,i]=(0,oi.useState)(0),[s,r]=(0,oi.useState)(null),[o,l]=(0,oi.useState)(""),[u,d]=(0,oi.useState)(null),[h,f]=(0,oi.useState)("torus");(0,oi.useEffect)(()=>{if(!s&&!u)return;let m=c=>{c.key==="Escape"&&(u?d(null):r(null))};return window.addEventListener("keydown",m),()=>window.removeEventListener("keydown",m)},[s,u]);let p=(0,oi.useMemo)(()=>[{id:"freeTrial",tier:"FREE TRIAL",name:"\u514D\u8D39\u4F53\u9A8C\u7248",who:"\u9996\u6B21\u8BC4\u4F30\u672C\u673A\u5DE5\u4E1A\u5F15\u64CE\u4E0E\u5DE5\u4F5C\u6D41\u624B\u611F",price:0,unit:"/ \u514D\u8D39\u4E0B\u8F7D",note:"\u65B0\u88C5\u81EA\u52A8\u8D60\u9001 50 \u6258\u7BA1\u4F53\u9A8C\u70B9\u6570",cta:"\u514D\u8D39\u4E0B\u8F7D\u4F53\u9A8C",featured:!1,feats:["\u5185\u7F6E 3D \u62C6\u4EF6 + 8K \u5370\u524D + \u526A\u8F91\u5BA4\u57FA\u7840\u95ED\u73AF","\u65B0\u88C5\u8D60 50 \u4F53\u9A8C\u70B9\u6570\uFF0C0 Key \u8DD1\u901A\u9996\u4EF6","23 \u4E2A\u5168\u7403\u514D Key \u6B63\u7248\u5F00\u653E\u7D20\u6750\u7AD9\u76F4\u641C","\u968F\u65F6\u65E0\u7F1D\u5347\u7EA7\u6258\u7BA1\u7248\u6216 BYOK \u4E70\u65AD\u7248"]},{id:"cloud",tier:"CREATOR CLOUD",name:"\u7701\u5FC3\u6258\u7BA1\u70B9\u6570\u7248",who:"\u975E\u6280\u672F\u8BBE\u8BA1\u5E08\u3001\u7535\u5546\u7F8E\u5DE5\u4E0E\u72EC\u7ACB\u521B\u4F5C\u8005",price:e==="yearly"?799:99,unit:e==="yearly"?"/ \u5E74":"/ \u6708",note:e==="yearly"?"\u5DF2\u4EAB\u5E74\u4ED8\u7ACB\u7701 33% \xB7 \u6298\u5408 \xA566/\u6708":"\u5E74\u4ED8 \xA5799\uFF08\u6298\u5408 \xA566/\u6708\uFF09",cta:"\u9009\u62E9\u6258\u7BA1\u70B9\u6570\u7248",featured:!1,feats:["\u5F00\u7BB1\u5373\u7528\uFF0C\u65E0\u9700\u81EA\u5907\u6D77\u5916\u652F\u4ED8\u4E0E\u591A\u5957 API Key","\u6BCF\u6708\u542B 1,500 \u6258\u7BA1\u70B9\u6570\uFF0C\u652F\u6301\u5151\u6362\u7801\u968F\u65F6\u52A0\u8D2D","\u5168\u5957\u672C\u673A 8K \u5370\u524D\u30013D \u62C6\u4EF6\u4E0E\u526A\u6620\u76F4\u5199\u65E0\u9650\u5236","\u4E91\u7AEF\u5DE5\u5355\u76F4\u8FBE\u54CD\u5E94\u4E0E\u65B0\u7248\u672C\u81EA\u52A8\u63A8\u9001\u63D0\u793A"]},{id:"byok",tier:"RECOMMENDED \xB7 BYOK PRO",name:"\u4E13\u4E1A\u672C\u5730\u7248",who:"\u6781\u5BA2\u3001\u5F00\u53D1\u8005\u4E0E\u81EA\u6709 Key / Flow \u5DE5\u4F5C\u5BA4",price:e==="yearly"?399:599,unit:e==="yearly"?"/ \u5E74\u8D39":"\u6C38\u4E45\u4E70\u65AD",note:e==="yearly"?"\u5207\u56DE\u6708\u4ED8\u89C6\u56FE\u53EF\u9009 \xA5599 \u6C38\u4E45\u4E70\u65AD":"Ed25519 \u79BB\u7EBF\u6C38\u4E45\u6388\u6743 \xB7 \u53E6\u6709 \xA5399 \u5E74\u8D39",cta:"\u83B7\u53D6\u4E13\u4E1A\u672C\u5730\u7248",featured:!0,feats:["0 \u5E73\u53F0\u62BD\u6210\uFF0C\u76F4\u8FDE\u81EA\u6709 Gemini / Claude / GPT / DeepSeek / Ollama","\u72EC\u7ACB\u7ED1\u5B9A\u5BA2\u6237\u4E2A\u4EBA Google Flow \u8D26\u53F7\u89E3\u9501 NB3 \u5DE5\u574A","Ed25519 \u79BB\u7EBF\u9A8C\u7B7E\u6FC0\u6D3B\uFF0C\u7EAF\u672C\u673A\u96F6\u4E91\u7AEF\u5F3A\u4F9D\u8D56","\u5168\u5957 3D \u62C6\u4EF6\u30018K \u5370\u524D\u3001EditRoom \u4E0E .zip \u5F52\u6863\u65E0\u9650\u5236"]},{id:"studio",tier:"STUDIO TEAM",name:"\u5546\u4E1A\u5DE5\u4F5C\u5BA4\u53CC\u64CE\u7248",who:"3\u201310 \u4EBA\u6F6E\u73A9\u6253\u6837\u3001\u5305\u88C5\u4E0E\u54C1\u724C\u89C6\u89C9\u56E2\u961F",price:e==="yearly"?2499:299,unit:e==="yearly"?"/ \u5E2D / \u5E74":"/ \u5E2D / \u6708",note:e==="yearly"?"\u5E74\u4ED8\u7ACB\u7701 \xA51,089 / \u5E2D \xB7 \u542B 3,000 \u70B9":"\u81EA\u5E26 Key \u4F18\u5148 + \u6258\u7BA1\u70B9\u6570\u81EA\u52A8\u515C\u5E95",cta:"\u54A8\u8BE2\u5DE5\u4F5C\u5BA4\u53CC\u64CE\u7248",featured:!1,feats:["\u6DF7\u5408\u53CC\u64CE\u5BB9\u707E\uFF1A\u81EA\u5E26 Key \u4F18\u5148\uFF0C\u9650\u6D41\u81EA\u52A8\u5207\u6258\u7BA1\u515C\u5E95","\u89E3\u9501\u767D\u6807\u7532\u65B9\u62A5\u4EF7\u63D0\u6848 PDF\uFF08\u81EA\u5B9A\u4E49\u5DE5\u4F5C\u5BA4\u62AC\u5934\u4E0E\u8054\u7CFB\u65B9\u5F0F\uFF09","3\u201310 \u5E2D\u4F4D\u96C6\u4E2D\u7BA1\u7406\u3001\u56E2\u961F\u5171\u4EAB\u70B9\u6570\u6C60\u4E0E\u8DE8\u673A\u9879\u76EE\u5F52\u6863","1 \u5BF9 1 \u6280\u672F\u652F\u6301\u4E0E\u4F01\u4E1A\u7EAF\u79BB\u7EBF\u4FDD\u5BC6\u90E8\u7F72\u65B9\u6848"]}],[e]),x=m=>{if(l(""),m==="contact"){r({mode:"contact",kicker:"WECHAT SUPPORT \xB7 1V1",title:"\u6DFB\u52A0 AXON \u5B98\u65B9\u5FAE\u4FE1\u5BA2\u670D",price:"\u4EA7\u54C1\u54A8\u8BE2 \xB7 \u4E70\u65AD / \u56E2\u961F\u91C7\u8D2D \xB7 \u552E\u540E\u6280\u672F\u652F\u6301"});return}if(m==="download"||m==="freeTrial"){r({mode:"download",kicker:`AXON WORKBENCH \xB7 ${t.version||"v1.1.0"}`,title:"\u4E0B\u8F7D Windows \u5546\u4E1A\u53D1\u884C\u7248",price:"\u514D\u8D39\u4E0B\u8F7D \xB7 \u542B 50 \u6258\u7BA1\u4F53\u9A8C\u70B9\u6570 \xB7 \u89E3\u538B\u53CC\u51FB\u5373\u7528",href:t.winDownloadUrl||"#download-zip",pwd:t.winDownloadPwd||"9j87",zipName:t.winZipName||"Axon-Workbench-v1.1.0-win64-2.zip",cta:"\u524D\u5F80\u767E\u5EA6\u7F51\u76D8\u4E0B\u8F7D"});return}let c=p.find(L=>L.id===m);if(!c)return;let v={cloud:e==="yearly"?t.buyLinks?.cloudYearly:t.buyLinks?.cloudMonthly,byok:e==="yearly"?t.buyLinks?.byokYearly:t.buyLinks?.byokLifetime,studio:e==="yearly"?t.buyLinks?.studioYearly:t.buyLinks?.studioMonthly}[m]||"wechat-pay",y=typeof v=="string"&&/^https?:\/\//i.test(v),C=c.unit.replace("/","").trim();r({mode:"pay",kicker:c.tier,title:`${c.name}\uFF08${C}\uFF09`,amount:c.price,amountText:`\xA5${c.price.toLocaleString("zh-CN")}`,unit:c.unit,note:c.note,price:`\xA5${c.price.toLocaleString("zh-CN")} ${c.unit} \xB7 ${c.note}`,orderMemo:`AXON-${c.name}-${C}-\xA5${c.price}`,href:y?v:"",cta:"\u524D\u5F80\u53D1\u5361\u9875\u83B7\u53D6\u6FC0\u6D3B\u7801"})},_=async(m,c)=>{if(c)try{await navigator.clipboard.writeText(c),l(m),setTimeout(()=>l(g=>g===m?"":g),2e3)}catch{}};return(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)("div",{className:"ax-nav-wrap",children:(0,O.jsxs)("header",{className:"ax-nav-pill",children:[(0,O.jsxs)("a",{href:"#",className:"ax-brand",children:[(0,O.jsx)("svg",{width:"19",height:"19",viewBox:"0 0 64 64",fill:"none","aria-hidden":"true",children:(0,O.jsx)("path",{d:"M32 9L11 55h9.5l4-9.8h15l4 9.8H53L32 9zm-3.6 27.6L32 27.4l3.6 9.2h-7.2z",fill:"#ffffff"})}),(0,O.jsx)("span",{children:"AXON"})]}),(0,O.jsxs)("nav",{className:"ax-nav-links","aria-label":"\u4E3B\u5BFC\u822A",children:[(0,O.jsx)("a",{href:"#fluid",children:"\u5149\u5B66\u5F15\u64CE"}),(0,O.jsx)("a",{href:"#bento",children:"\u80FD\u529B\u77E9\u9635"}),(0,O.jsx)("a",{href:"#deliverables",children:"\u6838\u5FC3\u4EA4\u4ED8"}),(0,O.jsx)("a",{href:"#compare",children:"\u6838\u5FC3\u4F18\u52BF"}),(0,O.jsx)("a",{href:"#pricing",children:"\u5B9A\u4EF7"})]}),(0,O.jsx)(kh,{padding:48,magnetStrength:3.5,children:(0,O.jsxs)("button",{type:"button",className:"ax-btn-white",onClick:()=>x("download"),children:[(0,O.jsxs)("span",{children:["\u4E0B\u8F7D ",t.version||"v1.1.0"]}),(0,O.jsx)(to,{size:14})]})})]})}),(0,O.jsxs)("section",{className:"ax-hero",children:[(0,O.jsx)("div",{className:"ax-hero-bg",children:(0,O.jsx)(_w,{speed:3.2,scale:1.15,color:"#362466",sheenColor:"#c4b5fd",noiseIntensity:1.2,rotation:.18,sheen:.55,depth:.65,glow:.32,ripple:.85,wave:.9,mouseInteraction:!0,clickRipple:!0,intro:!0})}),(0,O.jsx)("div",{className:"ax-hero-rays",children:(0,O.jsx)($x,{raysOrigin:"top-center",raysColor:"#dbeafe",raysSpeed:.8,lightSpread:.65,rayLength:2.4,raySharpness:.35,glow:.5,haze:.2,mouseInfluence:.12,cursorShadow:!0,clickPulse:!0,opacity:.55})}),(0,O.jsx)("div",{className:"ax-hero-vignette","aria-hidden":"true"}),(0,O.jsxs)("div",{className:"ax-hero-grid",children:[(0,O.jsxs)("div",{className:"ax-hero-copy",children:[(0,O.jsxs)("div",{className:"ax-eyebrow",children:[(0,O.jsx)("span",{className:"ax-eyebrow-dot"}),(0,O.jsx)(SC,{text:"AXON WORKBENCH \xB7 WINDOWS DESKTOP v1.1",color:"#a1a1aa",shineColor:"#ffffff",speed:3})]}),(0,O.jsxs)("h1",{className:"ax-hero-h1",children:["\u751F\u6210\u53EA\u662F\u8D77\u70B9\u3002",(0,O.jsx)("br",{}),(0,O.jsx)("em",{children:"\u4EA4\u4ED8"}),"\u624D\u662F\u7EC8\u70B9\u3002"]}),(0,O.jsx)("p",{className:"ax-hero-sub",children:"\u4E3A\u6F6E\u73A9 3D \u6253\u6837\u3001\u7535\u5546 8K \u5370\u524D\u4E0E\u5546\u4E1A\u77ED\u7247\u56E2\u961F\u6253\u9020\u7684\u684C\u9762\u7EA7\u751F\u4EA7\u5DE5\u4F5C\u53F0\u3002\u628A\u591A\u6A21\u578B Agent\u3001\u672C\u673A\u6C34\u5BC6\u69AB\u536F\u62C6\u4EF6\u3001300DPI CMYK \u5206\u8272\u4E0E\u526A\u6620\u76F4\u5199\uFF0C\u7EDF\u4E00\u5728\u4E00\u5EA7\u79BB\u7EBF\u4F18\u5148\u7684\u5DE5\u4F5C\u53F0\u4E4B\u4E2D\u3002"}),(0,O.jsxs)("div",{className:"ax-hero-ctas",children:[(0,O.jsx)(kh,{padding:64,magnetStrength:3,children:(0,O.jsxs)("button",{type:"button",className:"ax-btn-white ax-btn-hero",onClick:()=>x("download"),children:[(0,O.jsx)(ao,{size:16}),(0,O.jsx)("span",{children:"\u514D\u8D39\u4E0B\u8F7D Windows \u7248"})]})}),(0,O.jsx)("a",{href:"#pricing",className:"ax-btn-ghost",children:(0,O.jsx)("span",{children:"\u63A2\u7D22\u6258\u7BA1\u4E0E BYOK \u65B9\u6848"})})]}),(0,O.jsxs)("div",{className:"ax-hero-specs",children:[(0,O.jsx)("span",{children:"\u96F6 Python \u73AF\u5883"}),(0,O.jsx)("span",{children:"\xB7"}),(0,O.jsx)("span",{children:"\u65B0\u88C5\u8D60 50 \u4F53\u9A8C\u70B9"}),(0,O.jsx)("span",{children:"\xB7"}),(0,O.jsx)("span",{children:"\u652F\u6301\u81EA\u6709 Key \u4E0E\u4E2A\u4EBA Google Flow"})]})]}),(0,O.jsx)(My,{})]})]}),(0,O.jsx)("section",{className:"ax-sec",id:"fluid",children:(0,O.jsxs)("div",{className:"ax-inner",children:[(0,O.jsx)("div",{className:"ax-kicker",children:"01 / OPTICAL PRECISION \xB7 WEBGL2 REFRACTION"}),(0,O.jsxs)("h2",{className:"ax-h2",children:["\u628A\u771F\u5B9E\u7269\u7406\u5149\u5B66\u8D28\u611F\uFF0C",(0,O.jsx)("br",{}),"\u5EF6\u4F38\u5230\u6BCF\u4E00\u6B21\u5DE5\u4E1A\u4EA4\u4ED8\u3002"]}),(0,O.jsx)("p",{className:"ax-lead",children:"\u79FB\u52A8\u9F20\u6807\u900F\u8FC7\u5B9E\u65F6 WebGL2 \u5149\u5B66\u900F\u955C\u5BA1\u89C6\u6587\u5B57\u8272\u6563\u6298\u5C04\uFF0C\u5355\u51FB\u753B\u5E03\u53EF\u5728 7 \u79CD 3D SDF \u68F1\u955C\u5F62\u6001\u95F4\u5B9E\u65F6\u53D8\u5F62\u3002"}),(0,O.jsxs)("div",{className:"ax-fluid-box",children:[(0,O.jsx)(Aw,{text:"AXON \xB7 8K \xB7 3D",textColor:"#f4f4f5",fontWeight:700,shape:h,size:250,refraction:1.05,dispersion:.42,reflection:1,shadow:.5,elevation:.45,interaction:"follow",smoothness:.55,wobble:.45,spin:.35,morphOnClick:!0,onShapeChange:m=>f(m)}),(0,O.jsxs)("div",{className:"ax-fluid-bar",children:[(0,O.jsx)("span",{children:"MOVE POINTER TO REFRACT \xB7 CLICK TO MORPH 3D SDF LENS"}),(0,O.jsxs)("span",{children:["CURRENT SHAPE \xB7 ",(0,O.jsx)("strong",{children:String(h).toUpperCase()})]})]})]})]})}),(0,O.jsx)("section",{className:"ax-sec",id:"bento",style:{paddingTop:20},children:(0,O.jsxs)("div",{className:"ax-inner",children:[(0,O.jsx)("div",{className:"ax-kicker",children:"02 / PRODUCTION ARCHITECTURE \xB7 MAGIC BENTO"}),(0,O.jsxs)("h2",{className:"ax-h2",children:["\u516D\u5927\u786C\u6838\u5E95\u5C42\u80FD\u529B\uFF0C",(0,O.jsx)("br",{}),"\u5168\u94FE\u8DEF\u96F6\u62BD\u6210\u672C\u673A\u8FD0\u884C\u3002"]}),(0,O.jsx)("p",{className:"ax-lead",children:"\u4E0D\u9760\u4E91\u7AEF\u9AD8\u6EA2\u4EF7\u6392\u961F\uFF0C\u6240\u6709\u91CD\u5EA6\u5DE5\u4E1A\u8BA1\u7B97\u5168\u90E8\u53D1\u751F\u5728\u4F60\u7684\u672C\u673A GPU \u4E0E CPU \u4E0A\u3002"}),(0,O.jsx)("div",{className:"ax-bento-wrap",children:(0,O.jsx)(tC,{items:iO,columns:4,rowHeight:205,gap:14,radius:20,theme:"dark",glowColor:"132, 0, 255",textAutoHide:!1,enableBorderGlow:!0,enableSpotlight:!0,spotlightRadius:320,enableStars:!0,particleCount:18,enableTilt:!0,enableMagnetism:!1,clickEffect:!0,intro:!0})})]})}),(0,O.jsx)("section",{className:"ax-sec",id:"deliverables",style:{paddingTop:28},children:(0,O.jsx)("div",{className:"ax-inner",children:(0,O.jsxs)("div",{className:"ax-swap-grid",children:[(0,O.jsxs)("div",{children:[(0,O.jsx)("div",{className:"ax-kicker",children:"03 / COMMERCIAL DELIVERABLES"}),(0,O.jsxs)("h2",{className:"ax-h2",children:["\u56DB\u7C7B\u771F\u5DE5\u7A0B\u4EA4\u4ED8\u7269\uFF0C",(0,O.jsx)("br",{}),"\u6309\u4E0B\u751F\u6210\u5373\u76F4\u8FBE\u7532\u65B9\u3002"]}),(0,O.jsx)("p",{className:"ax-lead",style:{marginBottom:32},children:"\u544A\u522B\u53CD\u590D\u5BFC\u683C\u5F0F\u3001\u624B\u52A8\u4FEE\u7F51\u683C\u4E0E\u8FD4\u5DE5\u5206\u8272\u3002AXON \u4ECE\u751F\u6210\u7B2C\u4E00\u6B65\u8D77\uFF0C\u76F4\u63A5\u4EA7\u51FA\u53EF\u8FDB\u62D3\u7AF9\u5207\u7247\u7684 .3MF\u3001\u53EF\u4E0A\u5370\u5382\u7684 8K CMYK\u3001\u53EF\u8FDB Photoshop \u7CBE\u4FEE\u7684\u771F\u5206\u5C42 .PSD\uFF0C\u4EE5\u53CA\u526A\u6620\u4E13\u4E1A\u7248\u539F\u751F\u8349\u7A3F\u3002"}),(0,O.jsxs)("div",{className:"ax-proof-stats",children:[(0,O.jsxs)("div",{className:"ax-stat",children:[(0,O.jsx)("strong",{children:"0.15 mm"}),(0,O.jsx)("span",{children:"\u6C34\u5BC6\u69AB\u536F\u516C\u5DEE"})]}),(0,O.jsxs)("div",{className:"ax-stat",children:[(0,O.jsx)("strong",{children:"8K 300DPI"}),(0,O.jsx)("span",{children:"\u771F CMYK \u51FA\u8840\u5370\u524D"})]}),(0,O.jsxs)("div",{className:"ax-stat",children:[(0,O.jsx)("strong",{children:"0%"}),(0,O.jsx)("span",{children:"BYOK \u5E73\u53F0\u62BD\u6210"})]})]})]}),(0,O.jsx)("div",{className:"ax-swap-stage",children:(0,O.jsx)(lC,{width:420,height:310,cardDistance:46,verticalDistance:54,depth:85,skewAmount:5,delay:3600,pauseOnHover:!0,draggable:!0,hoverSpread:.14,cardRadius:20,theme:"dark",children:sO.map(m=>(0,O.jsx)(Bh,{children:(0,O.jsxs)("div",{className:"ax-swap-card",children:[(0,O.jsxs)("div",{className:"ax-swap-top",children:[(0,O.jsx)("span",{children:m.idx}),(0,O.jsx)("span",{className:"ax-swap-tag",children:m.badge})]}),(0,O.jsxs)("div",{children:[(0,O.jsx)("h3",{className:"ax-swap-title",children:m.title}),(0,O.jsx)("p",{className:"ax-swap-desc",children:m.desc})]}),(0,O.jsxs)("div",{className:"ax-swap-foot",children:[(0,O.jsx)("span",{children:m.footL}),(0,O.jsx)("span",{children:m.footR})]})]})},m.idx))})})]})})}),(0,O.jsx)("section",{className:"ax-sec",id:"compare",style:{paddingTop:28},children:(0,O.jsxs)("div",{className:"ax-inner",children:[(0,O.jsx)("div",{className:"ax-kicker",children:"04 / PRODUCTION STANDARDS"}),(0,O.jsx)("h2",{className:"ax-h2",children:"\u4E3A\u4EC0\u4E48\u4E13\u4E1A\u56E2\u961F\u9009\u62E9 AXON\u3002"}),(0,O.jsx)("p",{className:"ax-lead",children:"\u9F20\u6807\u5212\u8FC7\u4EFB\u610F\u4E00\u884C\uFF0C\u9884\u89C8 AXON \u5728\u4E94\u5927\u5546\u4E1A\u751F\u4EA7\u7EF4\u5EA6\u4E0A\u7684\u5DE5\u4E1A\u7EA7\u6807\u51C6\u3002"}),(0,O.jsx)("div",{className:"ax-flowing-shell",children:(0,O.jsx)(gC,{items:rO,speed:75,bgColor:"#0c0b10",textColor:"#f4f4f5",marqueeBgColor:"#ffffff",marqueeTextColor:"#0c0b10",borderColor:"rgba(255, 255, 255, 0.1)",showIndex:!0,showArrow:!0,dimInactive:!0,align:"left",followCursor:.42,magnet:.22,ariaLabel:"AXON \u6838\u5FC3\u4F18\u52BF\u5BF9\u6BD4\u76EE\u5F55"})})]})}),(0,O.jsx)("section",{className:"ax-sec",id:"pricing",children:(0,O.jsxs)("div",{className:"ax-inner",children:[(0,O.jsxs)("div",{className:"ax-pricing-head",children:[(0,O.jsx)("div",{className:"ax-kicker",children:"05 / DUAL-MODE PRICING"}),(0,O.jsxs)("h2",{className:"ax-h2",children:["\u4E00\u5957\u684C\u9762\u7AEF\uFF0C",(0,O.jsx)("br",{}),"\u4E24\u79CD\u7B97\u529B\u6A21\u5F0F\u81EA\u7531\u5207\u6362\u3002"]}),(0,O.jsx)("p",{className:"ax-lead",children:"\u4E0D\u60F3\u6298\u817E API \u9009\u7701\u5FC3\u6258\u7BA1\u70B9\u6570\u7248\uFF0C\u5DF2\u6709 Key \u9009\u96F6\u62BD\u6210 BYOK \u6C38\u4E45\u4E70\u65AD\uFF0C\u5546\u4E1A\u56E2\u961F\u9009\u6DF7\u5408\u53CC\u64CE\u3002"}),(0,O.jsxs)("div",{className:"ax-billing-switch",role:"group","aria-label":"\u8BA1\u8D39\u5468\u671F\u5207\u6362",children:[(0,O.jsx)("button",{type:"button",className:`ax-billing-btn${e==="monthly"?" is-active":""}`,onClick:()=>a("monthly"),children:"\u6309\u6708\u8BA2\u9605 / \u4E70\u65AD"}),(0,O.jsx)("button",{type:"button",className:`ax-billing-btn${e==="yearly"?" is-active":""}`,onClick:()=>a("yearly"),children:"\u6309\u5E74\u7ACB\u7701 33%"})]})]}),(0,O.jsx)("div",{className:"ax-plans-grid",children:p.map(m=>(0,O.jsxs)(yC,{className:`ax-plan-spot${m.featured?" is-featured":""}`,spotlightColor:m.featured?"rgba(167, 139, 250, 0.28)":"rgba(255, 255, 255, 0.14)",borderGlow:m.featured?.9:.55,spotlightSize:260,proximity:90,grain:.14,theme:"dark",children:[(0,O.jsx)("div",{className:"ax-plan-tier",children:m.tier}),(0,O.jsx)("h3",{className:"ax-plan-name",children:m.name}),(0,O.jsx)("div",{className:"ax-plan-who",children:m.who}),(0,O.jsxs)("div",{className:"ax-plan-price",children:[(0,O.jsx)("span",{children:"\xA5"}),(0,O.jsx)(Zx,{value:m.price}),(0,O.jsx)("span",{className:"ax-plan-unit",children:m.unit})]}),(0,O.jsx)("div",{className:"ax-plan-note",children:m.note}),(0,O.jsx)("div",{className:"ax-plan-sep"}),(0,O.jsx)("ul",{className:"ax-plan-list",children:m.feats.map(c=>(0,O.jsxs)("li",{children:[(0,O.jsx)(is,{size:14,style:{flexShrink:0,marginTop:3,color:m.featured?"#c4b5fd":"#a1a1aa"}}),(0,O.jsx)("span",{children:c})]},c))}),(0,O.jsx)("button",{type:"button",className:"ax-plan-btn",onClick:()=>x(m.id),children:m.cta})]},m.id))})]})}),(0,O.jsx)("section",{className:"ax-sec",id:"faq",style:{paddingTop:20},children:(0,O.jsx)("div",{className:"ax-inner",children:(0,O.jsxs)("div",{className:"ax-faq-wrap",children:[(0,O.jsx)("div",{className:"ax-kicker",style:{textAlign:"center"},children:"06 / QUESTIONS"}),(0,O.jsx)("h2",{className:"ax-h2",style:{textAlign:"center",margin:"0 auto 38px"},children:"\u5E38\u89C1\u95EE\u9898"}),oO.map((m,c)=>{let g=n===c;return(0,O.jsxs)("div",{className:"ax-faq-item",children:[(0,O.jsxs)("button",{type:"button",className:"ax-faq-q",onClick:()=>i(g?-1:c),children:[(0,O.jsx)("span",{children:m.q}),(0,O.jsx)(Ac,{size:18,style:{flexShrink:0,color:g?"#ffffff":"rgba(244,244,245,0.45)",transform:g?"rotate(45deg)":"rotate(0deg)",transition:"transform 0.28s cubic-bezier(0.16, 1, 0.3, 1)"}})]}),g&&(0,O.jsx)("div",{className:"ax-faq-a",children:m.a})]},m.q)})]})})}),(0,O.jsxs)("section",{className:"ax-finale",id:"download",children:[(0,O.jsx)("div",{className:"ax-finale-rays",children:(0,O.jsx)($x,{raysOrigin:"bottom-center",raysColor:"#a78bfa",raysSpeed:.7,lightSpread:.75,rayLength:2.2,glow:.55,haze:.22,mouseInfluence:.1})}),(0,O.jsxs)("div",{className:"ax-finale-inner",children:[(0,O.jsxs)("h2",{children:["\u4ECE\u7075\u611F\u5230\u6210\u54C1\uFF0C",(0,O.jsx)("br",{}),"\u53EA\u5DEE\u4E00\u5EA7\u5DE5\u4F5C\u53F0\u3002"]}),(0,O.jsx)("p",{children:"Windows 64-bit \u72EC\u7ACB\u53D1\u884C\u5305\uFF0C\u5185\u7F6E\u5168\u5957\u672C\u673A 3D \u62C6\u4EF6\u30018K \u5370\u524D\u4E0E\u526A\u6620\u76F4\u5199\u5F15\u64CE\u3002"}),(0,O.jsxs)("div",{className:"ax-hero-ctas",style:{justifyContent:"center",marginBottom:0},children:[(0,O.jsx)(kh,{padding:64,magnetStrength:3,children:(0,O.jsxs)("button",{type:"button",className:"ax-btn-white ax-btn-hero",onClick:()=>x("download"),children:[(0,O.jsx)(ao,{size:16}),(0,O.jsxs)("span",{children:["\u514D\u8D39\u4E0B\u8F7D AXON ",t.version||"v1.1.0"]})]})}),(0,O.jsx)("button",{type:"button",className:"ax-btn-ghost",onClick:()=>x("byok"),children:"\u83B7\u53D6\u4E13\u4E1A\u7248\u6FC0\u6D3B\u7801"})]})]})]}),(0,O.jsx)("footer",{className:"ax-footer",children:(0,O.jsxs)("div",{className:"ax-footer-in",children:[(0,O.jsx)("div",{children:"\xA9 2026 AXON Workbench \xB7 Built with Three.js PBR & React Bits."}),(0,O.jsxs)("div",{className:"ax-footer-links",children:[(0,O.jsx)("a",{href:"#fluid",children:"\u5149\u5B66\u5F15\u64CE"}),(0,O.jsx)("a",{href:"#bento",children:"\u80FD\u529B\u77E9\u9635"}),(0,O.jsx)("a",{href:"#deliverables",children:"\u6838\u5FC3\u4EA4\u4ED8"}),(0,O.jsx)("a",{href:"#compare",children:"\u6838\u5FC3\u4F18\u52BF"}),(0,O.jsx)("a",{href:"#pricing",children:"\u5B9A\u4EF7"}),(0,O.jsx)("button",{type:"button",className:"ax-footer-wx-btn",onClick:()=>x("contact"),children:"\u5FAE\u4FE1\u5BA2\u670D"})]})]})}),s&&(0,O.jsx)("div",{className:"ax-modal-bg",role:"dialog","aria-modal":"true",onClick:()=>r(null),children:(0,O.jsxs)("div",{className:`ax-modal${s.mode==="pay"?" is-wide":""}`,onClick:m=>m.stopPropagation(),children:[(0,O.jsx)("button",{type:"button",className:"ax-modal-x","aria-label":"\u5173\u95ED",onClick:()=>r(null),children:(0,O.jsx)(Tl,{size:16})}),(0,O.jsx)("div",{className:"ax-kicker",style:{marginBottom:8},children:s.kicker}),(0,O.jsx)("h3",{className:"ax-modal-title",children:s.title}),(0,O.jsx)("div",{className:"ax-modal-sub",children:s.price}),s.mode==="download"&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)("div",{className:"ax-dl-grid",children:[(0,O.jsxs)("div",{className:"ax-dl-main",children:[(0,O.jsxs)("div",{className:"ax-dl-file",children:[(0,O.jsx)("span",{className:"ax-dl-badge",children:"WINDOWS 64-BIT \xB7 310.6 MB"}),(0,O.jsx)("code",{children:s.zipName})]}),(0,O.jsxs)("div",{className:"ax-pwd-row",children:[(0,O.jsxs)("span",{className:"ax-pwd-label",children:["\u63D0\u53D6\u7801 ",(0,O.jsx)("strong",{className:"ax-pwd-code",children:s.pwd})]}),(0,O.jsxs)("button",{type:"button",className:"ax-mini-copy",onClick:()=>_("pwd",s.pwd),children:[o==="pwd"?(0,O.jsx)(is,{size:13}):(0,O.jsx)(Cl,{size:13}),(0,O.jsx)("span",{children:o==="pwd"?"\u5DF2\u590D\u5236":"\u590D\u5236\u63D0\u53D6\u7801"})]})]}),(0,O.jsxs)("a",{href:s.href,target:"_blank",rel:"noopener noreferrer",className:"ax-btn-white ax-btn-hero",style:{width:"100%"},children:[(0,O.jsx)(ao,{size:15}),(0,O.jsx)("span",{children:s.cta}),(0,O.jsx)(to,{size:15})]}),(0,O.jsx)("button",{type:"button",className:"ax-link-copy",onClick:()=>_("panAll",`${s.zipName} \u94FE\u63A5: ${s.href} \u63D0\u53D6\u7801: ${s.pwd}`),children:o==="panAll"?"\u5DF2\u590D\u5236\u5B8C\u6574\u7F51\u76D8\u94FE\u63A5\u4E0E\u63D0\u53D6\u7801":"\u590D\u5236\u5B8C\u6574\u7F51\u76D8\u94FE\u63A5 + \u63D0\u53D6\u7801"})]}),t.winDownloadQr&&(0,O.jsxs)("button",{type:"button",className:"ax-qr-card ax-qr-card--sm",onClick:()=>d({src:t.winDownloadQr,label:`\u767E\u5EA6\u7F51\u76D8\u626B\u7801\u4E0B\u8F7D \xB7 \u63D0\u53D6\u7801 ${s.pwd}`}),children:[(0,O.jsx)("div",{className:"ax-qr-frame",children:(0,O.jsx)("img",{src:t.winDownloadQr,alt:"\u767E\u5EA6\u7F51\u76D8\u4E0B\u8F7D\u4E8C\u7EF4\u7801"})}),(0,O.jsxs)("span",{className:"ax-qr-cap",children:[(0,O.jsx)(Ec,{size:12})," \u624B\u673A\u626B\u7801\u8F6C\u5B58\u7F51\u76D8"]})]})]}),(0,O.jsxs)("div",{className:"ax-modal-steps",children:[(0,O.jsxs)("div",{children:["1. \u89E3\u538B ",(0,O.jsx)("code",{children:s.zipName}),"\uFF0C\u5185\u7F6E\u5168\u90E8\u672C\u673A\u5F15\u64CE\uFF0C\u65E0\u9700\u5B89\u88C5 Python\u3002"]}),(0,O.jsxs)("div",{children:["2. \u53CC\u51FB ",(0,O.jsx)("code",{children:"Axon.exe"})," \u542F\u52A8\uFF0C\u65B0\u88C5\u5373\u8D60 50 \u6258\u7BA1\u4F53\u9A8C\u70B9\u6570\u3002"]}),(0,O.jsxs)("div",{children:["3. \u8D2D\u4E70\u540E\u5728\u5DE6\u4E0B\u89D2 ",(0,O.jsx)("code",{children:"Switch \u2192 \u65B9\u6848\u4E0E\u7B97\u529B\u6A21\u5F0F"})," \u7C98\u8D34\u6FC0\u6D3B\u7801\u5373\u523B\u89E3\u9501\u3002"]})]}),(0,O.jsxs)("div",{className:"ax-modal-wx",children:[(0,O.jsx)("span",{children:"\u5DF2\u4E0B\u8F7D\u597D\uFF1F\u76F4\u63A5\u83B7\u53D6\u6B63\u5F0F\u6388\u6743\u6216\u54A8\u8BE2\u5BA2\u670D"}),(0,O.jsxs)("div",{className:"ax-modal-wx-acts",children:[(0,O.jsx)("button",{type:"button",className:"ax-text-accent",onClick:()=>x("byok"),children:"\u5FAE\u4FE1\u8D2D\u4E70\u6FC0\u6D3B\u7801 \u2192"}),(0,O.jsx)("button",{type:"button",className:"ax-text-muted",onClick:()=>x("contact"),children:"\u5FAE\u4FE1\u5BA2\u670D"})]})]})]}),s.mode==="pay"&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsxs)("div",{className:"ax-pay-banner",children:[(0,O.jsxs)("div",{children:[(0,O.jsx)("div",{className:"ax-pay-label",children:"\u5FAE\u4FE1\u76F4\u63A5\u8F6C\u8D26\u91D1\u989D"}),(0,O.jsxs)("div",{className:"ax-pay-amount",children:[s.amountText,(0,O.jsx)("span",{children:s.unit})]})]}),(0,O.jsxs)("button",{type:"button",className:"ax-mini-copy",onClick:()=>_("memo",s.orderMemo),children:[o==="memo"?(0,O.jsx)(is,{size:13}):(0,O.jsx)(Cl,{size:13}),(0,O.jsx)("span",{children:o==="memo"?"\u5DF2\u590D\u5236\u8BA2\u5355\u5907\u6CE8":"\u590D\u5236\u8F6C\u8D26\u5907\u6CE8"})]})]}),(0,O.jsxs)("div",{className:"ax-qr-dual",children:[(0,O.jsxs)("button",{type:"button",className:"ax-qr-card",onClick:()=>d({src:t.wechatPayQr,label:`\u5FAE\u4FE1\u626B\u7801\u652F\u4ED8 ${s.amountText} \xB7 AXON \u6B63\u7248\u6388\u6743`}),children:[(0,O.jsx)("div",{className:"ax-qr-step",children:"STEP 1 \xB7 \u5FAE\u4FE1\u626B\u7801\u4ED8\u6B3E"}),(0,O.jsx)("div",{className:"ax-qr-frame ax-qr-frame--pay",children:(0,O.jsx)("img",{src:t.wechatPayQr,alt:"\u5FAE\u4FE1\u652F\u4ED8\u6536\u6B3E\u4E8C\u7EF4\u7801"})}),(0,O.jsxs)("div",{className:"ax-qr-cap",children:["\u5FAE\u4FE1\u626B\u7801\u652F\u4ED8 ",(0,O.jsx)("strong",{children:s.amountText})]}),(0,O.jsx)("div",{className:"ax-qr-hint",children:"\u70B9\u51FB\u4E8C\u7EF4\u7801\u53EF\u653E\u5927\u626B\u63CF"})]}),(0,O.jsxs)("button",{type:"button",className:"ax-qr-card",onClick:()=>d({src:t.wechatContactQr,label:"\u626B\u7801\u6DFB\u52A0\u5B98\u65B9\u5FAE\u4FE1\uFF0C\u53D1\u9001\u4ED8\u6B3E\u622A\u56FE\u9886\u53D6\u6B63\u7248\u6FC0\u6D3B\u7801"}),children:[(0,O.jsx)("div",{className:"ax-qr-step is-purple",children:"STEP 2 \xB7 \u52A0\u5FAE\u4FE1\u53D1\u622A\u56FE\u9886\u7801"}),(0,O.jsx)("div",{className:"ax-qr-frame ax-qr-frame--wx",children:(0,O.jsx)("img",{src:t.wechatContactQr,alt:"\u5B98\u65B9\u5BA2\u670D\u5FAE\u4FE1\u4E8C\u7EF4\u7801"})}),(0,O.jsxs)("div",{className:"ax-qr-cap",children:["\u626B\u7801\u6DFB\u52A0\u597D\u53CB\u5E76\u53D1\u9001",(0,O.jsx)("strong",{children:"\u4ED8\u6B3E\u622A\u56FE"})]}),(0,O.jsx)("div",{className:"ax-qr-hint",children:"\u6838\u9A8C\u540E\u7ACB\u5373\u53D1\u9001\u4E13\u5C5E Ed25519 \u6FC0\u6D3B\u7801"})]})]}),(0,O.jsxs)("div",{className:"ax-modal-steps",style:{marginTop:16,marginBottom:14},children:[(0,O.jsxs)("div",{children:["1. \u5FAE\u4FE1\u626B\u63CF\u5DE6\u4FA7\u6536\u6B3E\u7801\u652F\u4ED8 ",(0,O.jsx)("code",{children:s.amountText}),"\uFF08\u53EF\u5907\u6CE8 ",(0,O.jsx)("code",{children:"AXON"}),"\uFF09\u3002"]}),(0,O.jsxs)("div",{children:["2. \u626B\u63CF\u53F3\u4FA7\u5FAE\u4FE1\u7801\u52A0\u597D\u53CB\u5E76\u53D1\u9001\u4ED8\u6B3E\u622A\u56FE\uFF0C\u5BA2\u670D\u5373\u65F6\u53D1\u653E\u4E13\u5C5E ",(0,O.jsx)("code",{children:"AXON-..."})," \u6FC0\u6D3B\u7801\u3002"]}),(0,O.jsxs)("div",{children:["3. \u6253\u5F00\u8F6F\u4EF6\u5DE6\u4E0B\u89D2 ",(0,O.jsx)("code",{children:"Switch \u2192 \u65B9\u6848\u4E0E\u7B97\u529B\u6A21\u5F0F"})," \u7C98\u8D34\u6FC0\u6D3B\u7801\u5373\u523B\u79BB\u7EBF\u9A8C\u7B7E\u751F\u6548\u3002"]})]}),s.href&&(0,O.jsxs)("a",{href:s.href,target:"_blank",rel:"noopener noreferrer",className:"ax-btn-white ax-btn-hero",style:{width:"100%",marginBottom:12},children:[(0,O.jsx)("span",{children:s.cta}),(0,O.jsx)(to,{size:15})]}),(0,O.jsxs)("div",{className:"ax-modal-wx",children:[(0,O.jsxs)("span",{style:{display:"inline-flex",alignItems:"center",gap:6},children:[(0,O.jsx)(Ic,{size:14,style:{color:"#4ade80"}}),"Ed25519 \u9632\u4F2A\u6570\u5B57\u7B7E\u540D\u6388\u6743 \xB7 1 \u5BF9 1 \u552E\u540E\u6307\u5BFC"]}),(0,O.jsx)("button",{type:"button",className:"ax-text-accent",onClick:()=>x("download"),children:"\u8FD8\u6CA1\u4E0B\u8F7D\u8F6F\u4EF6\uFF1F\u514D\u8D39\u4E0B\u8F7D \u2192"})]})]}),s.mode==="contact"&&(0,O.jsxs)(O.Fragment,{children:[(0,O.jsx)("div",{className:"ax-contact-center",children:(0,O.jsxs)("button",{type:"button",className:"ax-qr-card ax-qr-card--single",onClick:()=>d({src:t.wechatContactQr,label:"\u626B\u7801\u6DFB\u52A0 AXON \u5B98\u65B9\u5FAE\u4FE1\u5BA2\u670D"}),children:[(0,O.jsx)("div",{className:"ax-qr-step is-purple",children:"WECHAT \xB7 \u5B98\u65B9\u76F4\u8FDE\u5BA2\u670D"}),(0,O.jsx)("div",{className:"ax-qr-frame ax-qr-frame--wx",children:(0,O.jsx)("img",{src:t.wechatContactQr,alt:"\u5B98\u65B9\u5BA2\u670D\u5FAE\u4FE1\u4E8C\u7EF4\u7801"})}),(0,O.jsxs)("div",{className:"ax-qr-cap",children:[(0,O.jsx)(Tc,{size:13})," \u5FAE\u4FE1\u626B\u4E00\u626B\u6DFB\u52A0\u597D\u53CB"]}),(0,O.jsx)("div",{className:"ax-qr-hint",children:"\u8D2D\u4E70\u6FC0\u6D3B\u7801 / \u56E2\u961F\u5B9A\u5236 / \u6280\u672F\u552E\u540E\u5747\u53EF\u76F4\u63A5\u8054\u7CFB"})]})}),(0,O.jsxs)("div",{className:"ax-modal-wx",children:[(0,O.jsx)("span",{children:"\u5148\u4F53\u9A8C\u518D\u51B3\u5B9A\uFF1F\u65B0\u88C5\u81EA\u5E26 50 \u6258\u7BA1\u4F53\u9A8C\u70B9\u6570"}),(0,O.jsx)("button",{type:"button",className:"ax-text-accent",onClick:()=>x("download"),children:"\u514D\u8D39\u4E0B\u8F7D v1.1.0 \u2192"})]})]})]})}),u&&(0,O.jsx)("div",{className:"ax-zoom-bg",role:"dialog","aria-modal":"true",onClick:()=>d(null),children:(0,O.jsxs)("div",{className:"ax-zoom-box",onClick:m=>m.stopPropagation(),children:[(0,O.jsx)("button",{type:"button",className:"ax-modal-x","aria-label":"\u5173\u95ED\u5927\u56FE",onClick:()=>d(null),children:(0,O.jsx)(Tl,{size:16})}),(0,O.jsx)("div",{className:"ax-zoom-frame",children:(0,O.jsx)("img",{src:u.src,alt:u.label})}),(0,O.jsx)("div",{className:"ax-zoom-cap",children:u.label})]})})]})}var hL=tt(zt(),1),dL=document.getElementById("root");dL&&(0,fL.createRoot)(dL).render((0,hL.jsx)(wy,{}));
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
lucide-react/dist/esm/icons/check.js:
lucide-react/dist/esm/icons/cloud.js:
lucide-react/dist/esm/icons/compass.js:
lucide-react/dist/esm/icons/copy.js:
lucide-react/dist/esm/icons/download.js:
lucide-react/dist/esm/icons/figma.js:
lucide-react/dist/esm/icons/fingerprint-pattern.js:
lucide-react/dist/esm/icons/git-branch.js:
lucide-react/dist/esm/icons/github.js:
lucide-react/dist/esm/icons/key-round.js:
lucide-react/dist/esm/icons/layers.js:
lucide-react/dist/esm/icons/message-circle.js:
lucide-react/dist/esm/icons/message-square.js:
lucide-react/dist/esm/icons/plus.js:
lucide-react/dist/esm/icons/qr-code.js:
lucide-react/dist/esm/icons/shield-check.js:
lucide-react/dist/esm/icons/sparkles.js:
lucide-react/dist/esm/icons/sun.js:
lucide-react/dist/esm/icons/waves.js:
lucide-react/dist/esm/icons/x.js:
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
