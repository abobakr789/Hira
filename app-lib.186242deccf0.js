!function(e,t){"object"==typeof exports&&"object"==typeof module?module.exports=t():"function"==typeof define&&define.amd?define([],t):"object"==typeof exports?exports.supabase=t():e.supabase=t()}(self,(()=>(()=>{"use strict";var e,t,s,r,i={235:(e,t,s)=>{s.r(t),s.d(t,{AuthAdminApi:()=>ie,AuthApiError:()=>T,AuthClient:()=>ne,AuthError:()=>w,AuthImplicitGrantRedirectError:()=>x,AuthInvalidCredentialsError:()=>$,AuthInvalidTokenResponseError:()=>A,AuthPKCEGrantCodeExchangeError:()=>C,AuthRetryableFetchError:()=>R,AuthSessionMissingError:()=>j,AuthUnknownError:()=>E,AuthWeakPasswordError:()=>L,CustomAuthError:()=>O,GoTrueAdminApi:()=>K,GoTrueClient:()=>re,NavigatorLockAcquireTimeoutError:()=>X,isAuthApiError:()=>S,isAuthError:()=>k,isAuthRetryableFetchError:()=>I,isAuthSessionMissingError:()=>P,isAuthWeakPasswordError:()=>U,lockInternals:()=>Y,navigatorLock:()=>Z});const r="2.65.0",i={"X-Client-Info":`gotrue-js/${r}`},n="X-Supabase-Api-Version",o={"2024-01-01":{timestamp:Date.parse("2024-01-01T00:00:00.0Z"),name:"2024-01-01"}},a=()=>"undefined"!=typeof document,c={tested:!1,writable:!1},l=()=>{if(!a())return!1;try{if("object"!=typeof globalThis.localStorage)return!1}catch(e){return!1}if(c.tested)return c.writable;const e=`lswt-${Math.random()}${Math.random()}`;try{globalThis.localStorage.setItem(e,e),globalThis.localStorage.removeItem(e),c.tested=!0,c.writable=!0}catch(e){c.tested=!0,c.writable=!1}return c.writable};function h(e){const t={},s=new URL(e);if(s.hash&&"#"===s.hash[0])try{new URLSearchParams(s.hash.substring(1)).forEach(((e,s)=>{t[s]=e}))}catch(e){}return s.searchParams.forEach(((e,s)=>{t[s]=e})),t}const u=e=>{let t;return t=e||("undefined"==typeof fetch?(...e)=>Promise.resolve().then(s.bind(s,907)).then((({default:t})=>t(...e))):fetch),(...e)=>t(...e)},d=e=>"object"==typeof e&&null!==e&&"status"in e&&"ok"in e&&"json"in e&&"function"==typeof e.json,f=async(e,t,s)=>{await e.setItem(t,JSON.stringify(s))},p=async(e,t)=>{const s=await e.getItem(t);if(!s)return null;try{return JSON.parse(s)}catch(e){return s}},g=async(e,t)=>{await e.removeItem(t)};class y{constructor(){this.promise=new y.promiseConstructor(((e,t)=>{this.resolve=e,this.reject=t}))}}function v(e){const t=e.split(".");if(3!==t.length)throw new Error("JWT is not valid: not a JWT structure");if(!/^([a-z0-9_-]{4})*($|[a-z0-9_-]{3}=?$|[a-z0-9_-]{2}(==)?$)$/i.test(t[1]))throw new Error("JWT is not valid: payload is not in base64url format");const s=t[1];return JSON.parse(function(e){const t="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";let s,r,i,n,o,a,c,l="",h=0;for(e=e.replace("-","+").replace("_","/");h<e.length;)n=t.indexOf(e.charAt(h++)),o=t.indexOf(e.charAt(h++)),a=t.indexOf(e.charAt(h++)),c=t.indexOf(e.charAt(h++)),s=n<<2|o>>4,r=(15&o)<<4|a>>2,i=(3&a)<<6|c,l+=String.fromCharCode(s),64!=a&&0!=r&&(l+=String.fromCharCode(r)),64!=c&&0!=i&&(l+=String.fromCharCode(i));return l}(s))}function m(e){return("0"+e.toString(16)).substr(-2)}async function _(e,t,s=!1){const r=function(){const e=new Uint32Array(56);if("undefined"==typeof crypto){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-._~",t=e.length;let s="";for(let r=0;r<56;r++)s+=e.charAt(Math.floor(Math.random()*t));return s}return crypto.getRandomValues(e),Array.from(e,m).join("")}();let i=r;s&&(i+="/PASSWORD_RECOVERY"),await f(e,`${t}-code-verifier`,i);const n=await async function(e){if("undefined"==typeof crypto||void 0===crypto.subtle||"undefined"==typeof TextEncoder)return console.warn("WebCrypto API is not supported. Code challenge method will default to use plain instead of sha256."),e;const t=await async function(e){const t=(new TextEncoder).encode(e),s=await crypto.subtle.digest("SHA-256",t),r=new Uint8Array(s);return Array.from(r).map((e=>String.fromCharCode(e))).join("")}(e);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}(r);return[n,r===n?"plain":"s256"]}y.promiseConstructor=Promise;const b=/^2[0-9]{3}-(0[1-9]|1[0-2])-(0[1-9]|1[0-9]|2[0-9]|3[0-1])$/i;class w extends Error{constructor(e,t,s){super(e),this.__isAuthError=!0,this.name="AuthError",this.status=t,this.code=s}}function k(e){return"object"==typeof e&&null!==e&&"__isAuthError"in e}class T extends w{constructor(e,t,s){super(e,t,s),this.name="AuthApiError",this.status=t,this.code=s}}function S(e){return k(e)&&"AuthApiError"===e.name}class E extends w{constructor(e,t){super(e),this.name="AuthUnknownError",this.originalError=t}}class O extends w{constructor(e,t,s,r){super(e,s,r),this.name=t,this.status=s}}class j extends O{constructor(){super("Auth session missing!","AuthSessionMissingError",400,void 0)}}function P(e){return k(e)&&"AuthSessionMissingError"===e.name}class A extends O{constructor(){super("Auth session or user missing","AuthInvalidTokenResponseError",500,void 0)}}class $ extends O{constructor(e){super(e,"AuthInvalidCredentialsError",400,void 0)}}class x extends O{constructor(e,t=null){super(e,"AuthImplicitGrantRedirectError",500,void 0),this.details=null,this.details=t}toJSON(){return{name:this.name,message:this.message,status:this.status,details:this.details}}}class C extends O{constructor(e,t=null){super(e,"AuthPKCEGrantCodeExchangeError",500,void 0),this.details=null,this.details=t}toJSON(){return{name:this.name,message:this.message,status:this.status,details:this.details}}}class R extends O{constructor(e,t){super(e,"AuthRetryableFetchError",t,void 0)}}function I(e){return k(e)&&"AuthRetryableFetchError"===e.name}class L extends O{constructor(e,t,s){super(e,"AuthWeakPasswordError",t,"weak_password"),this.reasons=s}}function U(e){return k(e)&&"AuthWeakPasswordError"===e.name}const D=e=>e.msg||e.message||e.error_description||e.error||JSON.stringify(e),N=[502,503,504];async function F(e){var t;if(!d(e))throw new R(D(e),0);if(N.includes(e.status))throw new R(D(e),e.status);let s,r;try{s=await e.json()}catch(e){throw new E(D(e),e)}const i=function(e){const t=e.headers.get(n);if(!t)return null;if(!t.match(b))return null;try{return new Date(`${t}T00:00:00.0Z`)}catch(e){return null}}(e);if(i&&i.getTime()>=o["2024-01-01"].timestamp&&"object"==typeof s&&s&&"string"==typeof s.code?r=s.code:"object"==typeof s&&s&&"string"==typeof s.error_code&&(r=s.error_code),r){if("weak_password"===r)throw new L(D(s),e.status,(null===(t=s.weak_password)||void 0===t?void 0:t.reasons)||[]);if("session_not_found"===r)throw new j}else if("object"==typeof s&&s&&"object"==typeof s.weak_password&&s.weak_password&&Array.isArray(s.weak_password.reasons)&&s.weak_password.reasons.length&&s.weak_password.reasons.reduce(((e,t)=>e&&"string"==typeof t),!0))throw new L(D(s),e.status,s.weak_password.reasons);throw new T(D(s),e.status||500,r)}async function M(e,t,s,r){var i;const a=Object.assign({},null==r?void 0:r.headers);a[n]||(a[n]=o["2024-01-01"].name),(null==r?void 0:r.jwt)&&(a.Authorization=`Bearer ${r.jwt}`);const c=null!==(i=null==r?void 0:r.query)&&void 0!==i?i:{};(null==r?void 0:r.redirectTo)&&(c.redirect_to=r.redirectTo);const l=Object.keys(c).length?"?"+new URLSearchParams(c).toString():"",h=await async function(e,t,s,r,i,n){const o=((e,t,s,r)=>{const i={method:e,headers:(null==t?void 0:t.headers)||{}};return"GET"===e?i:(i.headers=Object.assign({"Content-Type":"application/json;charset=UTF-8"},null==t?void 0:t.headers),i.body=JSON.stringify(r),Object.assign(Object.assign({},i),s))})(t,r,{},n);let a;try{a=await e(s,Object.assign({},o))}catch(e){throw console.error(e),new R(D(e),0)}if(a.ok||await F(a),null==r?void 0:r.noResolveJson)return a;try{return await a.json()}catch(e){await F(e)}}(e,t,s+l,{headers:a,noResolveJson:null==r?void 0:r.noResolveJson},0,null==r?void 0:r.body);return(null==r?void 0:r.xform)?null==r?void 0:r.xform(h):{data:Object.assign({},h),error:null}}function B(e){var t;let s=null;var r;return function(e){return e.access_token&&e.refresh_token&&e.expires_in}(e)&&(s=Object.assign({},e),e.expires_at||(s.expires_at=(r=e.expires_in,Math.round(Date.now()/1e3)+r))),{data:{session:s,user:null!==(t=e.user)&&void 0!==t?t:e},error:null}}function q(e){const t=B(e);return!t.error&&e.weak_password&&"object"==typeof e.weak_password&&Array.isArray(e.weak_password.reasons)&&e.weak_password.reasons.length&&e.weak_password.message&&"string"==typeof e.weak_password.message&&e.weak_password.reasons.reduce(((e,t)=>e&&"string"==typeof t),!0)&&(t.data.weak_password=e.weak_password),t}function z(e){var t;return{data:{user:null!==(t=e.user)&&void 0!==t?t:e},error:null}}function H(e){return{data:e,error:null}}function J(e){const{action_link:t,email_otp:s,hashed_token:r,redirect_to:i,verification_type:n}=e,o=function(e,t){var s={};for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&t.indexOf(r)<0&&(s[r]=e[r]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var i=0;for(r=Object.getOwnPropertySymbols(e);i<r.length;i++)t.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(e,r[i])&&(s[r[i]]=e[r[i]])}return s}(e,["action_link","email_otp","hashed_token","redirect_to","verification_type"]);return{data:{properties:{action_link:t,email_otp:s,hashed_token:r,redirect_to:i,verification_type:n},user:Object.assign({},o)},error:null}}function G(e){return e}class K{constructor({url:e="",headers:t={},fetch:s}){this.url=e,this.headers=t,this.fetch=u(s),this.mfa={listFactors:this._listFactors.bind(this),deleteFactor:this._deleteFactor.bind(this)}}async signOut(e,t="global"){try{return await M(this.fetch,"POST",`${this.url}/logout?scope=${t}`,{headers:this.headers,jwt:e,noResolveJson:!0}),{data:null,error:null}}catch(e){if(k(e))return{data:null,error:e};throw e}}async inviteUserByEmail(e,t={}){try{return await M(this.fetch,"POST",`${this.url}/invite`,{body:{email:e,data:t.data},headers:this.headers,redirectTo:t.redirectTo,xform:z})}catch(e){if(k(e))return{data:{user:null},error:e};throw e}}async generateLink(e){try{const{options:t}=e,s=function(e,t){var s={};for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&t.indexOf(r)<0&&(s[r]=e[r]);if(null!=e&&"function"==typeof Object.getOwnPropertySymbols){var i=0;for(r=Object.getOwnPropertySymbols(e);i<r.length;i++)t.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(e,r[i])&&(s[r[i]]=e[r[i]])}return s}(e,["options"]),r=Object.assign(Object.assign({},s),t);return"newEmail"in s&&(r.new_email=null==s?void 0:s.newEmail,delete r.newEmail),await M(this.fetch,"POST",`${this.url}/admin/generate_link`,{body:r,headers:this.headers,xform:J,redirectTo:null==t?void 0:t.redirectTo})}catch(e){if(k(e))return{data:{properties:null,user:null},error:e};throw e}}async createUser(e){try{return await M(this.fetch,"POST",`${this.url}/admin/users`,{body:e,headers:this.headers,xform:z})}catch(e){if(k(e))return{data:{user:null},error:e};throw e}}async listUsers(e){var t,s,r,i,n,o,a;try{const c={nextPage:null,lastPage:0,total:0},l=await M(this.fetch,"GET",`${this.url}/admin/users`,{headers:this.headers,noResolveJson:!0,query:{page:null!==(s=null===(t=null==e?void 0:e.page)||void 0===t?void 0:t.toString())&&void 0!==s?s:"",per_page:null!==(i=null===(r=null==e?void 0:e.perPage)||void 0===r?void 0:r.toString())&&void 0!==i?i:""},xform:G});if(l.error)throw l.error;const h=await l.json(),u=null!==(n=l.headers.get("x-total-count"))&&void 0!==n?n:0,d=null!==(a=null===(o=l.headers.get("link"))||void 0===o?void 0:o.split(","))&&void 0!==a?a:[];return d.length>0&&(d.forEach((e=>{const t=parseInt(e.split(";")[0].split("=")[1].substring(0,1)),s=JSON.parse(e.split(";")[1].split("=")[1]);c[`${s}Page`]=t})),c.total=parseInt(u)),{data:Object.assign(Object.assign({},h),c),error:null}}catch(e){if(k(e))return{data:{users:[]},error:e};throw e}}async getUserById(e){try{return await M(this.fetch,"GET",`${this.url}/admin/users/${e}`,{headers:this.headers,xform:z})}catch(e){if(k(e))return{data:{user:null},error:e};throw e}}async updateUserById(e,t){try{return await M(this.fetch,"PUT",`${this.url}/admin/users/${e}`,{body:t,headers:this.headers,xform:z})}catch(e){if(k(e))return{data:{user:null},error:e};throw e}}async deleteUser(e,t=!1){try{return await M(this.fetch,"DELETE",`${this.url}/admin/users/${e}`,{headers:this.headers,body:{should_soft_delete:t},xform:z})}catch(e){if(k(e))return{data:{user:null},error:e};throw e}}async _listFactors(e){try{const{data:t,error:s}=await M(this.fetch,"GET",`${this.url}/admin/users/${e.userId}/factors`,{headers:this.headers,xform:e=>({data:{factors:e},error:null})});return{data:t,error:s}}catch(e){if(k(e))return{data:null,error:e};throw e}}async _deleteFactor(e){try{return{data:await M(this.fetch,"DELETE",`${this.url}/admin/users/${e.userId}/factors/${e.id}`,{headers:this.headers}),error:null}}catch(e){if(k(e))return{data:null,error:e};throw e}}}const W={getItem:e=>l()?globalThis.localStorage.getItem(e):null,setItem:(e,t)=>{l()&&globalThis.localStorage.setItem(e,t)},removeItem:e=>{l()&&globalThis.localStorage.removeItem(e)}};function V(e={}){return{getItem:t=>e[t]||null,setItem:(t,s)=>{e[t]=s},removeItem:t=>{delete e[t]}}}const Y={debug:!!(globalThis&&l()&&globalThis.localStorage&&"true"===globalThis.localStorage.getItem("supabase.gotrue-js.locks.debug"))};class Q extends Error{constructor(e){super(e),this.isAcquireTimeout=!0}}class X extends Q{}async function Z(e,t,s){Y.debug&&console.log("@supabase/gotrue-js: navigatorLock: acquire lock",e,t);const r=new globalThis.AbortController;return t>0&&setTimeout((()=>{r.abort(),Y.debug&&console.log("@supabase/gotrue-js: navigatorLock acquire timed out",e)}),t),await globalThis.navigator.locks.request(e,0===t?{mode:"exclusive",ifAvailable:!0}:{mode:"exclusive",signal:r.signal},(async r=>{if(!r){if(0===t)throw Y.debug&&console.log("@supabase/gotrue-js: navigatorLock: not immediately available",e),new X(`Acquiring an exclusive Navigator LockManager lock "${e}" immediately failed`);if(Y.debug)try{const e=await globalThis.navigator.locks.query();console.log("@supabase/gotrue-js: Navigator LockManager state",JSON.stringify(e,null,"  "))}catch(e){console.warn("@supabase/gotrue-js: Error when querying Navigator LockManager state",e)}return console.warn("@supabase/gotrue-js: Navigator LockManager returned a null lock when using #request without ifAvailable set to true, it appears this browser is not following the LockManager spec https://developer.mozilla.org/en-US/docs/Web/API/LockManager/request"),await s()}Y.debug&&console.log("@supabase/gotrue-js: navigatorLock: acquired",e,r.name);try{return await s()}finally{Y.debug&&console.log("@supabase/gotrue-js: navigatorLock: released",e,r.name)}}))}!function(){if("object"!=typeof globalThis)try{Object.defineProperty(Object.prototype,"__magic__",{get:function(){return this},configurable:!0}),__magic__.globalThis=__magic__,delete Object.prototype.__magic__}catch(e){"undefined"!=typeof self&&(self.globalThis=self)}}();const ee={url:"http://localhost:9999",storageKey:"supabase.auth.token",autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,headers:i,flowType:"implicit",debug:!1,hasCustomAuthorizationHeader:!1},te=3e4;async function se(e,t,s){return await s()}class re{constructor(e){var t,s;this.memoryStorage=null,this.stateChangeEmitters=new Map,this.autoRefreshTicker=null,this.visibilityChangedCallback=null,this.refreshingDeferred=null,this.initializePromise=null,this.detectSessionInUrl=!0,this.hasCustomAuthorizationHeader=!1,this.suppressGetSessionWarning=!1,this.lockAcquired=!1,this.pendingInLock=[],this.broadcastChannel=null,this.logger=console.log,this.instanceID=re.nextInstanceID,re.nextInstanceID+=1,this.instanceID>0&&a()&&console.warn("Multiple GoTrueClient instances detected in the same browser context. It is not an error, but this should be avoided as it may produce undefined behavior when used concurrently under the same storage key.");const r=Object.assign(Object.assign({},ee),e);if(this.logDebugMessages=!!r.debug,"function"==typeof r.debug&&(this.logger=r.debug),this.persistSession=r.persistSession,this.storageKey=r.storageKey,this.autoRefreshToken=r.autoRefreshToken,this.admin=new K({url:r.url,headers:r.headers,fetch:r.fetch}),this.url=r.url,this.headers=r.headers,this.fetch=u(r.fetch),this.lock=r.lock||se,this.detectSessionInUrl=r.detectSessionInUrl,this.flowType=r.flowType,this.hasCustomAuthorizationHeader=r.hasCustomAuthorizationHeader,r.lock?this.lock=r.lock:a()&&(null===(t=null===globalThis||void 0===globalThis?void 0:globalThis.navigator)||void 0===t?void 0:t.locks)?this.lock=Z:this.lock=se,this.mfa={verify:this._verify.bind(this),enroll:this._enroll.bind(this),unenroll:this._unenroll.bind(this),challenge:this._challenge.bind(this),listFactors:this._listFactors.bind(this),challengeAndVerify:this._challengeAndVerify.bind(this),getAuthenticatorAssuranceLevel:this._getAuthenticatorAssuranceLevel.bind(this)},this.persistSession?r.storage?this.storage=r.storage:l()?this.storage=W:(this.memoryStorage={},this.storage=V(this.memoryStorage)):(this.memoryStorage={},this.storage=V(this.memoryStorage)),a()&&globalThis.BroadcastChannel&&this.persistSession&&this.storageKey){try{this.broadcastChannel=new globalThis.BroadcastChannel(this.storageKey)}catch(e){console.error("Failed to create a new BroadcastChannel, multi-tab state changes will not be available",e)}null===(s=this.broadcastChannel)||void 0===s||s.addEventListener("message",(async e=>{this._debug("received broadcast notification from other tab or client",e),await this._notifyAllSubscribers(e.data.event,e.data.session,!1)}))}this.initialize()}_debug(...e){return this.logDebugMessages&&this.logger(`GoTrueClient@${this.instanceID} (${r}) ${(new Date).toISOString()}`,...e),this}async initialize(){return this.initializePromise||(this.initializePromise=(async()=>await this._acquireLock(-1,(async()=>await this._initialize())))()),await this.initializePromise}async _initialize(){try{const e=!!a()&&await this._isPKCEFlow();if(this._debug("#_initialize()","begin","is PKCE flow",e),e||this.detectSessionInUrl&&this._isImplicitGrantFlow()){const{data:t,error:s}=await this._getSessionFromURL(e);if(s)return this._debug("#_initialize()","error detecting session from URL",s),"Identity is already linked"===(null==s?void 0:s.message)||"Identity is already linked to another user"===(null==s?void 0:s.message)||await this._removeSession(),{error:s};const{session:r,redirectType:i}=t;return this._debug("#_initialize()","detected session in URL",r,"redirect type",i),await this._saveSession(r),setTimeout((async()=>{"recovery"===i?await this._notifyAllSubscribers("PASSWORD_RECOVERY",r):await this._notifyAllSubscribers("SIGNED_IN",r)}),0),{error:null}}return await this._recoverAndRefresh(),{error:null}}catch(e){return k(e)?{error:e}:{error:new E("Unexpected error during initialization",e)}}finally{await this._handleVisibilityChange(),this._debug("#_initialize()","end")}}async signInAnonymously(e){var t,s,r;try{const i=await M(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{data:null!==(s=null===(t=null==e?void 0:e.options)||void 0===t?void 0:t.data)&&void 0!==s?s:{},gotrue_meta_security:{captcha_token:null===(r=null==e?void 0:e.options)||void 0===r?void 0:r.captchaToken}},xform:B}),{data:n,error:o}=i;if(o||!n)return{data:{user:null,session:null},error:o};const a=n.session,c=n.user;return n.session&&(await this._saveSession(n.session),await this._notifyAllSubscribers("SIGNED_IN",a)),{data:{user:c,session:a},error:null}}catch(e){if(k(e))return{data:{user:null,session:null},error:e};throw e}}async signUp(e){var t,s,r;try{let i;if("email"in e){const{email:s,password:r,options:n}=e;let o=null,a=null;"pkce"===this.flowType&&([o,a]=await _(this.storage,this.storageKey)),i=await M(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,redirectTo:null==n?void 0:n.emailRedirectTo,body:{email:s,password:r,data:null!==(t=null==n?void 0:n.data)&&void 0!==t?t:{},gotrue_meta_security:{captcha_token:null==n?void 0:n.captchaToken},code_challenge:o,code_challenge_method:a},xform:B})}else{if(!("phone"in e))throw new $("You must provide either an email or phone number and a password");{const{phone:t,password:n,options:o}=e;i=await M(this.fetch,"POST",`${this.url}/signup`,{headers:this.headers,body:{phone:t,password:n,data:null!==(s=null==o?void 0:o.data)&&void 0!==s?s:{},channel:null!==(r=null==o?void 0:o.channel)&&void 0!==r?r:"sms",gotrue_meta_security:{captcha_token:null==o?void 0:o.captchaToken}},xform:B})}}const{data:n,error:o}=i;if(o||!n)return{data:{user:null,session:null},error:o};const a=n.session,c=n.user;return n.session&&(await this._saveSession(n.session),await this._notifyAllSubscribers("SIGNED_IN",a)),{data:{user:c,session:a},error:null}}catch(e){if(k(e))return{data:{user:null,session:null},error:e};throw e}}async signInWithPassword(e){try{let t;if("email"in e){const{email:s,password:r,options:i}=e;t=await M(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{email:s,password:r,gotrue_meta_security:{captcha_token:null==i?void 0:i.captchaToken}},xform:q})}else{if(!("phone"in e))throw new $("You must provide either an email or phone number and a password");{const{phone:s,password:r,options:i}=e;t=await M(this.fetch,"POST",`${this.url}/token?grant_type=password`,{headers:this.headers,body:{phone:s,password:r,gotrue_meta_security:{captcha_token:null==i?void 0:i.captchaToken}},xform:q})}}const{data:s,error:r}=t;return r?{data:{user:null,session:null},error:r}:s&&s.session&&s.user?(s.session&&(await this._saveSession(s.session),await this._notifyAllSubscribers("SIGNED_IN",s.session)),{data:Object.assign({user:s.user,session:s.session},s.weak_password?{weakPassword:s.weak_password}:null),error:r}):{data:{user:null,session:null},error:new A}}catch(e){if(k(e))return{data:{user:null,session:null},error:e};throw e}}async signInWithOAuth(e){var t,s,r,i;return await this._handleProviderSignIn(e.provider,{redirectTo:null===(t=e.options)||void 0===t?void 0:t.redirectTo,scopes:null===(s=e.options)||void 0===s?void 0:s.scopes,queryParams:null===(r=e.options)||void 0===r?void 0:r.queryParams,skipBrowserRedirect:null===(i=e.options)||void 0===i?void 0:i.skipBrowserRedirect})}async exchangeCodeForSession(e){return await this.initializePromise,this._acquireLock(-1,(async()=>this._exchangeCodeForSession(e)))}async _exchangeCodeForSession(e){const t=await p(this.storage,`${this.storageKey}-code-verifier`),[s,r]=(null!=t?t:"").split("/");try{const{data:t,error:i}=await M(this.fetch,"POST",`${this.url}/token?grant_type=pkce`,{headers:this.headers,body:{auth_code:e,code_verifier:s},xform:B});if(await g(this.storage,`${this.storageKey}-code-verifier`),i)throw i;return t&&t.session&&t.user?(t.session&&(await this._saveSession(t.session),await this._notifyAllSubscribers("SIGNED_IN",t.session)),{data:Object.assign(Object.assign({},t),{redirectType:null!=r?r:null}),error:i}):{data:{user:null,session:null,redirectType:null},error:new A}}catch(e){if(k(e))return{data:{user:null,session:null,redirectType:null},error:e};throw e}}async signInWithIdToken(e){try{const{options:t,provider:s,token:r,access_token:i,nonce:n}=e,o=await M(this.fetch,"POST",`${this.url}/token?grant_type=id_token`,{headers:this.headers,body:{provider:s,id_token:r,access_token:i,nonce:n,gotrue_meta_security:{captcha_token:null==t?void 0:t.captchaToken}},xform:B}),{data:a,error:c}=o;return c?{data:{user:null,session:null},error:c}:a&&a.session&&a.user?(a.session&&(await this._saveSession(a.session),await this._notifyAllSubscribers("SIGNED_IN",a.session)),{data:a,error:c}):{data:{user:null,session:null},error:new A}}catch(e){if(k(e))return{data:{user:null,session:null},error:e};throw e}}async signInWithOtp(e){var t,s,r,i,n;try{if("email"in e){const{email:r,options:i}=e;let n=null,o=null;"pkce"===this.flowType&&([n,o]=await _(this.storage,this.storageKey));const{error:a}=await M(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{email:r,data:null!==(t=null==i?void 0:i.data)&&void 0!==t?t:{},create_user:null===(s=null==i?void 0:i.shouldCreateUser)||void 0===s||s,gotrue_meta_security:{captcha_token:null==i?void 0:i.captchaToken},code_challenge:n,code_challenge_method:o},redirectTo:null==i?void 0:i.emailRedirectTo});return{data:{user:null,session:null},error:a}}if("phone"in e){const{phone:t,options:s}=e,{data:o,error:a}=await M(this.fetch,"POST",`${this.url}/otp`,{headers:this.headers,body:{phone:t,data:null!==(r=null==s?void 0:s.data)&&void 0!==r?r:{},create_user:null===(i=null==s?void 0:s.shouldCreateUser)||void 0===i||i,gotrue_meta_security:{captcha_token:null==s?void 0:s.captchaToken},channel:null!==(n=null==s?void 0:s.channel)&&void 0!==n?n:"sms"}});return{data:{user:null,session:null,messageId:null==o?void 0:o.message_id},error:a}}throw new $("You must provide either an email or phone number.")}catch(e){if(k(e))return{data:{user:null,session:null},error:e};throw e}}async verifyOtp(e){var t,s;try{let r,i;"options"in e&&(r=null===(t=e.options)||void 0===t?void 0:t.redirectTo,i=null===(s=e.options)||void 0===s?void 0:s.captchaToken);const{data:n,error:o}=await M(this.fetch,"POST",`${this.url}/verify`,{headers:this.headers,body:Object.assign(Object.assign({},e),{gotrue_meta_security:{captcha_token:i}}),redirectTo:r,xform:B});if(o)throw o;if(!n)throw new Error("An error occurred on token verification.");const a=n.session,c=n.user;return(null==a?void 0:a.access_token)&&(await this._saveSession(a),await this._notifyAllSubscribers("recovery"==e.type?"PASSWORD_RECOVERY":"SIGNED_IN",a)),{data:{user:c,session:a},error:null}}catch(e){if(k(e))return{data:{user:null,session:null},error:e};throw e}}async signInWithSSO(e){var t,s,r;try{let i=null,n=null;return"pkce"===this.flowType&&([i,n]=await _(this.storage,this.storageKey)),await M(this.fetch,"POST",`${this.url}/sso`,{body:Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({},"providerId"in e?{provider_id:e.providerId}:null),"domain"in e?{domain:e.domain}:null),{redirect_to:null!==(s=null===(t=e.options)||void 0===t?void 0:t.redirectTo)&&void 0!==s?s:void 0}),(null===(r=null==e?void 0:e.options)||void 0===r?void 0:r.captchaToken)?{gotrue_meta_security:{captcha_token:e.options.captchaToken}}:null),{skip_http_redirect:!0,code_challenge:i,code_challenge_method:n}),headers:this.headers,xform:H})}catch(e){if(k(e))return{data:null,error:e};throw e}}async reauthenticate(){return await this.initializePromise,await this._acquireLock(-1,(async()=>await this._reauthenticate()))}async _reauthenticate(){try{return await this._useSession((async e=>{const{data:{session:t},error:s}=e;if(s)throw s;if(!t)throw new j;const{error:r}=await M(this.fetch,"GET",`${this.url}/reauthenticate`,{headers:this.headers,jwt:t.access_token});return{data:{user:null,session:null},error:r}}))}catch(e){if(k(e))return{data:{user:null,session:null},error:e};throw e}}async resend(e){try{const t=`${this.url}/resend`;if("email"in e){const{email:s,type:r,options:i}=e,{error:n}=await M(this.fetch,"POST",t,{headers:this.headers,body:{email:s,type:r,gotrue_meta_security:{captcha_token:null==i?void 0:i.captchaToken}},redirectTo:null==i?void 0:i.emailRedirectTo});return{data:{user:null,session:null},error:n}}if("phone"in e){const{phone:s,type:r,options:i}=e,{data:n,error:o}=await M(this.fetch,"POST",t,{headers:this.headers,body:{phone:s,type:r,gotrue_meta_security:{captcha_token:null==i?void 0:i.captchaToken}}});return{data:{user:null,session:null,messageId:null==n?void 0:n.message_id},error:o}}throw new $("You must provide either an email or phone number and a type")}catch(e){if(k(e))return{data:{user:null,session:null},error:e};throw e}}async getSession(){return await this.initializePromise,await this._acquireLock(-1,(async()=>this._useSession((async e=>e))))}async _acquireLock(e,t){this._debug("#_acquireLock","begin",e);try{if(this.lockAcquired){const e=this.pendingInLock.length?this.pendingInLock[this.pendingInLock.length-1]:Promise.resolve(),s=(async()=>(await e,await t()))();return this.pendingInLock.push((async()=>{try{await s}catch(e){}})()),s}return await this.lock(`lock:${this.storageKey}`,e,(async()=>{this._debug("#_acquireLock","lock acquired for storage key",this.storageKey);try{this.lockAcquired=!0;const e=t();for(this.pendingInLock.push((async()=>{try{await e}catch(e){}})()),await e;this.pendingInLock.length;){const e=[...this.pendingInLock];await Promise.all(e),this.pendingInLock.splice(0,e.length)}return await e}finally{this._debug("#_acquireLock","lock released for storage key",this.storageKey),this.lockAcquired=!1}}))}finally{this._debug("#_acquireLock","end")}}async _useSession(e){this._debug("#_useSession","begin");try{const t=await this.__loadSession();return await e(t)}finally{this._debug("#_useSession","end")}}async __loadSession(){this._debug("#__loadSession()","begin"),this.lockAcquired||this._debug("#__loadSession()","used outside of an acquired lock!",(new Error).stack);try{let e=null;const t=await p(this.storage,this.storageKey);if(this._debug("#getSession()","session from storage",t),null!==t&&(this._isValidSession(t)?e=t:(this._debug("#getSession()","session from storage is not valid"),await this._removeSession())),!e)return{data:{session:null},error:null};const s=!!e.expires_at&&e.expires_at<=Date.now()/1e3;if(this._debug("#__loadSession()",`session has${s?"":" not"} expired`,"expires_at",e.expires_at),!s){if(this.storage.isServer){let t=this.suppressGetSessionWarning;e=new Proxy(e,{get:(e,s,r)=>(t||"user"!==s||(console.warn("Using the user object as returned from supabase.auth.getSession() or from some supabase.auth.onAuthStateChange() events could be insecure! This value comes directly from the storage medium (usually cookies on the server) and many not be authentic. Use supabase.auth.getUser() instead which authenticates the data by contacting the Supabase Auth server."),t=!0,this.suppressGetSessionWarning=!0),Reflect.get(e,s,r))})}return{data:{session:e},error:null}}const{session:r,error:i}=await this._callRefreshToken(e.refresh_token);return i?{data:{session:null},error:i}:{data:{session:r},error:null}}finally{this._debug("#__loadSession()","end")}}async getUser(e){return e?await this._getUser(e):(await this.initializePromise,await this._acquireLock(-1,(async()=>await this._getUser())))}async _getUser(e){try{return e?await M(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:e,xform:z}):await this._useSession((async e=>{var t,s,r;const{data:i,error:n}=e;if(n)throw n;return(null===(t=i.session)||void 0===t?void 0:t.access_token)||this.hasCustomAuthorizationHeader?await M(this.fetch,"GET",`${this.url}/user`,{headers:this.headers,jwt:null!==(r=null===(s=i.session)||void 0===s?void 0:s.access_token)&&void 0!==r?r:void 0,xform:z}):{data:{user:null},error:new j}}))}catch(e){if(k(e))return P(e)&&(await this._removeSession(),await g(this.storage,`${this.storageKey}-code-verifier`),await this._notifyAllSubscribers("SIGNED_OUT",null)),{data:{user:null},error:e};throw e}}async updateUser(e,t={}){return await this.initializePromise,await this._acquireLock(-1,(async()=>await this._updateUser(e,t)))}async _updateUser(e,t={}){try{return await this._useSession((async s=>{const{data:r,error:i}=s;if(i)throw i;if(!r.session)throw new j;const n=r.session;let o=null,a=null;"pkce"===this.flowType&&null!=e.email&&([o,a]=await _(this.storage,this.storageKey));const{data:c,error:l}=await M(this.fetch,"PUT",`${this.url}/user`,{headers:this.headers,redirectTo:null==t?void 0:t.emailRedirectTo,body:Object.assign(Object.assign({},e),{code_challenge:o,code_challenge_method:a}),jwt:n.access_token,xform:z});if(l)throw l;return n.user=c.user,await this._saveSession(n),await this._notifyAllSubscribers("USER_UPDATED",n),{data:{user:n.user},error:null}}))}catch(e){if(k(e))return{data:{user:null},error:e};throw e}}_decodeJWT(e){return v(e)}async setSession(e){return await this.initializePromise,await this._acquireLock(-1,(async()=>await this._setSession(e)))}async _setSession(e){try{if(!e.access_token||!e.refresh_token)throw new j;const t=Date.now()/1e3;let s=t,r=!0,i=null;const n=v(e.access_token);if(n.exp&&(s=n.exp,r=s<=t),r){const{session:t,error:s}=await this._callRefreshToken(e.refresh_token);if(s)return{data:{user:null,session:null},error:s};if(!t)return{data:{user:null,session:null},error:null};i=t}else{const{data:r,error:n}=await this._getUser(e.access_token);if(n)throw n;i={access_token:e.access_token,refresh_token:e.refresh_token,user:r.user,token_type:"bearer",expires_in:s-t,expires_at:s},await this._saveSession(i),await this._notifyAllSubscribers("SIGNED_IN",i)}return{data:{user:i.user,session:i},error:null}}catch(e){if(k(e))return{data:{session:null,user:null},error:e};throw e}}async refreshSession(e){return await this.initializePromise,await this._acquireLock(-1,(async()=>await this._refreshSession(e)))}async _refreshSession(e){try{return await this._useSession((async t=>{var s;if(!e){const{data:r,error:i}=t;if(i)throw i;e=null!==(s=r.session)&&void 0!==s?s:void 0}if(!(null==e?void 0:e.refresh_token))throw new j;const{session:r,error:i}=await this._callRefreshToken(e.refresh_token);return i?{data:{user:null,session:null},error:i}:r?{data:{user:r.user,session:r},error:null}:{data:{user:null,session:null},error:null}}))}catch(e){if(k(e))return{data:{user:null,session:null},error:e};throw e}}async _getSessionFromURL(e){try{if(!a())throw new x("No browser detected.");if("implicit"===this.flowType&&!this._isImplicitGrantFlow())throw new x("Not a valid implicit grant flow url.");if("pkce"==this.flowType&&!e)throw new C("Not a valid PKCE flow url.");const t=h(window.location.href);if(e){if(!t.code)throw new C("No code detected.");const{data:e,error:s}=await this._exchangeCodeForSession(t.code);if(s)throw s;const r=new URL(window.location.href);return r.searchParams.delete("code"),window.history.replaceState(window.history.state,"",r.toString()),{data:{session:e.session,redirectType:null},error:null}}if(t.error||t.error_description||t.error_code)throw new x(t.error_description||"Error in URL with unspecified error_description",{error:t.error||"unspecified_error",code:t.error_code||"unspecified_code"});const{provider_token:s,provider_refresh_token:r,access_token:i,refresh_token:n,expires_in:o,expires_at:c,token_type:l}=t;if(!(i&&o&&n&&l))throw new x("No session defined in URL");const u=Math.round(Date.now()/1e3),d=parseInt(o);let f=u+d;c&&(f=parseInt(c));const p=f-u;1e3*p<=te&&console.warn(`@supabase/gotrue-js: Session as retrieved from URL expires in ${p}s, should have been closer to ${d}s`);const g=f-d;u-g>=120?console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued over 120s ago, URL could be stale",g,f,u):u-g<0&&console.warn("@supabase/gotrue-js: Session as retrieved from URL was issued in the future? Check the device clock for skew",g,f,u);const{data:y,error:v}=await this._getUser(i);if(v)throw v;const m={provider_token:s,provider_refresh_token:r,access_token:i,expires_in:d,expires_at:f,refresh_token:n,token_type:l,user:y.user};return window.location.hash="",this._debug("#_getSessionFromURL()","clearing window.location.hash"),{data:{session:m,redirectType:t.type},error:null}}catch(e){if(k(e))return{data:{session:null,redirectType:null},error:e};throw e}}_isImplicitGrantFlow(){const e=h(window.location.href);return!(!a()||!e.access_token&&!e.error_description)}async _isPKCEFlow(){const e=h(window.location.href),t=await p(this.storage,`${this.storageKey}-code-verifier`);return!(!e.code||!t)}async signOut(e={scope:"global"}){return await this.initializePromise,await this._acquireLock(-1,(async()=>await this._signOut(e)))}async _signOut({scope:e}={scope:"global"}){return await this._useSession((async t=>{var s;const{data:r,error:i}=t;if(i)return{error:i};const n=null===(s=r.session)||void 0===s?void 0:s.access_token;if(n){const{error:t}=await this.admin.signOut(n,e);if(t&&(!S(t)||404!==t.status&&401!==t.status&&403!==t.status))return{error:t}}return"others"!==e&&(await this._removeSession(),await g(this.storage,`${this.storageKey}-code-verifier`),await this._notifyAllSubscribers("SIGNED_OUT",null)),{error:null}}))}onAuthStateChange(e){const t="xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,(function(e){const t=16*Math.random()|0;return("x"==e?t:3&t|8).toString(16)})),s={id:t,callback:e,unsubscribe:()=>{this._debug("#unsubscribe()","state change callback with id removed",t),this.stateChangeEmitters.delete(t)}};return this._debug("#onAuthStateChange()","registered callback with id",t),this.stateChangeEmitters.set(t,s),(async()=>{await this.initializePromise,await this._acquireLock(-1,(async()=>{this._emitInitialSession(t)}))})(),{data:{subscription:s}}}async _emitInitialSession(e){return await this._useSession((async t=>{var s,r;try{const{data:{session:r},error:i}=t;if(i)throw i;await(null===(s=this.stateChangeEmitters.get(e))||void 0===s?void 0:s.callback("INITIAL_SESSION",r)),this._debug("INITIAL_SESSION","callback id",e,"session",r)}catch(t){await(null===(r=this.stateChangeEmitters.get(e))||void 0===r?void 0:r.callback("INITIAL_SESSION",null)),this._debug("INITIAL_SESSION","callback id",e,"error",t),console.error(t)}}))}async resetPasswordForEmail(e,t={}){let s=null,r=null;"pkce"===this.flowType&&([s,r]=await _(this.storage,this.storageKey,!0));try{return await M(this.fetch,"POST",`${this.url}/recover`,{body:{email:e,code_challenge:s,code_challenge_method:r,gotrue_meta_security:{captcha_token:t.captchaToken}},headers:this.headers,redirectTo:t.redirectTo})}catch(e){if(k(e))return{data:null,error:e};throw e}}async getUserIdentities(){var e;try{const{data:t,error:s}=await this.getUser();if(s)throw s;return{data:{identities:null!==(e=t.user.identities)&&void 0!==e?e:[]},error:null}}catch(e){if(k(e))return{data:null,error:e};throw e}}async linkIdentity(e){var t;try{const{data:s,error:r}=await this._useSession((async t=>{var s,r,i,n,o;const{data:a,error:c}=t;if(c)throw c;const l=await this._getUrlForProvider(`${this.url}/user/identities/authorize`,e.provider,{redirectTo:null===(s=e.options)||void 0===s?void 0:s.redirectTo,scopes:null===(r=e.options)||void 0===r?void 0:r.scopes,queryParams:null===(i=e.options)||void 0===i?void 0:i.queryParams,skipBrowserRedirect:!0});return await M(this.fetch,"GET",l,{headers:this.headers,jwt:null!==(o=null===(n=a.session)||void 0===n?void 0:n.access_token)&&void 0!==o?o:void 0})}));if(r)throw r;return a()&&!(null===(t=e.options)||void 0===t?void 0:t.skipBrowserRedirect)&&window.location.assign(null==s?void 0:s.url),{data:{provider:e.provider,url:null==s?void 0:s.url},error:null}}catch(t){if(k(t))return{data:{provider:e.provider,url:null},error:t};throw t}}async unlinkIdentity(e){try{return await this._useSession((async t=>{var s,r;const{data:i,error:n}=t;if(n)throw n;return await M(this.fetch,"DELETE",`${this.url}/user/identities/${e.identity_id}`,{headers:this.headers,jwt:null!==(r=null===(s=i.session)||void 0===s?void 0:s.access_token)&&void 0!==r?r:void 0})}))}catch(e){if(k(e))return{data:null,error:e};throw e}}async _refreshAccessToken(e){const t=`#_refreshAccessToken(${e.substring(0,5)}...)`;this._debug(t,"begin");try{const i=Date.now();return await(s=async s=>(s>0&&await async function(e){return await new Promise((t=>{setTimeout((()=>t(null)),e)}))}(200*Math.pow(2,s-1)),this._debug(t,"refreshing attempt",s),await M(this.fetch,"POST",`${this.url}/token?grant_type=refresh_token`,{body:{refresh_token:e},headers:this.headers,xform:B})),r=(e,t)=>{const s=200*Math.pow(2,e);return t&&I(t)&&Date.now()+s-i<te},new Promise(((e,t)=>{(async()=>{for(let i=0;i<1/0;i++)try{const t=await s(i);if(!r(i,null))return void e(t)}catch(e){if(!r(i,e))return void t(e)}})()})))}catch(e){if(this._debug(t,"error",e),k(e))return{data:{session:null,user:null},error:e};throw e}finally{this._debug(t,"end")}var s,r}_isValidSession(e){return"object"==typeof e&&null!==e&&"access_token"in e&&"refresh_token"in e&&"expires_at"in e}async _handleProviderSignIn(e,t){const s=await this._getUrlForProvider(`${this.url}/authorize`,e,{redirectTo:t.redirectTo,scopes:t.scopes,queryParams:t.queryParams});return this._debug("#_handleProviderSignIn()","provider",e,"options",t,"url",s),a()&&!t.skipBrowserRedirect&&window.location.assign(s),{data:{provider:e,url:s},error:null}}async _recoverAndRefresh(){var e;const t="#_recoverAndRefresh()";this._debug(t,"begin");try{const s=await p(this.storage,this.storageKey);if(this._debug(t,"session from storage",s),!this._isValidSession(s))return this._debug(t,"session is not valid"),void(null!==s&&await this._removeSession());const r=Math.round(Date.now()/1e3),i=(null!==(e=s.expires_at)&&void 0!==e?e:1/0)<r+10;if(this._debug(t,`session has${i?"":" not"} expired with margin of 10s`),i){if(this.autoRefreshToken&&s.refresh_token){const{error:e}=await this._callRefreshToken(s.refresh_token);e&&(console.error(e),I(e)||(this._debug(t,"refresh failed with a non-retryable error, removing the session",e),await this._removeSession()))}}else await this._notifyAllSubscribers("SIGNED_IN",s)}catch(e){return this._debug(t,"error",e),void console.error(e)}finally{this._debug(t,"end")}}async _callRefreshToken(e){var t,s;if(!e)throw new j;if(this.refreshingDeferred)return this.refreshingDeferred.promise;const r=`#_callRefreshToken(${e.substring(0,5)}...)`;this._debug(r,"begin");try{this.refreshingDeferred=new y;const{data:t,error:s}=await this._refreshAccessToken(e);if(s)throw s;if(!t.session)throw new j;await this._saveSession(t.session),await this._notifyAllSubscribers("TOKEN_REFRESHED",t.session);const r={session:t.session,error:null};return this.refreshingDeferred.resolve(r),r}catch(e){if(this._debug(r,"error",e),k(e)){const s={session:null,error:e};return I(e)||(await this._removeSession(),await this._notifyAllSubscribers("SIGNED_OUT",null)),null===(t=this.refreshingDeferred)||void 0===t||t.resolve(s),s}throw null===(s=this.refreshingDeferred)||void 0===s||s.reject(e),e}finally{this.refreshingDeferred=null,this._debug(r,"end")}}async _notifyAllSubscribers(e,t,s=!0){const r=`#_notifyAllSubscribers(${e})`;this._debug(r,"begin",t,`broadcast = ${s}`);try{this.broadcastChannel&&s&&this.broadcastChannel.postMessage({event:e,session:t});const r=[],i=Array.from(this.stateChangeEmitters.values()).map((async s=>{try{await s.callback(e,t)}catch(e){r.push(e)}}));if(await Promise.all(i),r.length>0){for(let e=0;e<r.length;e+=1)console.error(r[e]);throw r[0]}}finally{this._debug(r,"end")}}async _saveSession(e){this._debug("#_saveSession()",e),this.suppressGetSessionWarning=!0,await f(this.storage,this.storageKey,e)}async _removeSession(){this._debug("#_removeSession()"),await g(this.storage,this.storageKey)}_removeVisibilityChangedCallback(){this._debug("#_removeVisibilityChangedCallback()");const e=this.visibilityChangedCallback;this.visibilityChangedCallback=null;try{e&&a()&&(null===window||void 0===window?void 0:window.removeEventListener)&&window.removeEventListener("visibilitychange",e)}catch(e){console.error("removing visibilitychange callback failed",e)}}async _startAutoRefresh(){await this._stopAutoRefresh(),this._debug("#_startAutoRefresh()");const e=setInterval((()=>this._autoRefreshTokenTick()),te);this.autoRefreshTicker=e,e&&"object"==typeof e&&"function"==typeof e.unref?e.unref():"undefined"!=typeof Deno&&"function"==typeof Deno.unrefTimer&&Deno.unrefTimer(e),setTimeout((async()=>{await this.initializePromise,await this._autoRefreshTokenTick()}),0)}async _stopAutoRefresh(){this._debug("#_stopAutoRefresh()");const e=this.autoRefreshTicker;this.autoRefreshTicker=null,e&&clearInterval(e)}async startAutoRefresh(){this._removeVisibilityChangedCallback(),await this._startAutoRefresh()}async stopAutoRefresh(){this._removeVisibilityChangedCallback(),await this._stopAutoRefresh()}async _autoRefreshTokenTick(){this._debug("#_autoRefreshTokenTick()","begin");try{await this._acquireLock(0,(async()=>{try{const e=Date.now();try{return await this._useSession((async t=>{const{data:{session:s}}=t;if(!s||!s.refresh_token||!s.expires_at)return void this._debug("#_autoRefreshTokenTick()","no session");const r=Math.floor((1e3*s.expires_at-e)/te);this._debug("#_autoRefreshTokenTick()",`access token expires in ${r} ticks, a tick lasts 30000ms, refresh threshold is 3 ticks`),r<=3&&await this._callRefreshToken(s.refresh_token)}))}catch(e){console.error("Auto refresh tick failed with error. This is likely a transient error.",e)}}finally{this._debug("#_autoRefreshTokenTick()","end")}}))}catch(e){if(!(e.isAcquireTimeout||e instanceof Q))throw e;this._debug("auto refresh token tick lock not available")}}async _handleVisibilityChange(){if(this._debug("#_handleVisibilityChange()"),!a()||!(null===window||void 0===window?void 0:window.addEventListener))return this.autoRefreshToken&&this.startAutoRefresh(),!1;try{this.visibilityChangedCallback=async()=>await this._onVisibilityChanged(!1),null===window||void 0===window||window.addEventListener("visibilitychange",this.visibilityChangedCallback),await this._onVisibilityChanged(!0)}catch(e){console.error("_handleVisibilityChange",e)}}async _onVisibilityChanged(e){const t=`#_onVisibilityChanged(${e})`;this._debug(t,"visibilityState",document.visibilityState),"visible"===document.visibilityState?(this.autoRefreshToken&&this._startAutoRefresh(),e||(await this.initializePromise,await this._acquireLock(-1,(async()=>{"visible"===document.visibilityState?await this._recoverAndRefresh():this._debug(t,"acquired the lock to recover the session, but the browser visibilityState is no longer visible, aborting")})))):"hidden"===document.visibilityState&&this.autoRefreshToken&&this._stopAutoRefresh()}async _getUrlForProvider(e,t,s){const r=[`provider=${encodeURIComponent(t)}`];if((null==s?void 0:s.redirectTo)&&r.push(`redirect_to=${encodeURIComponent(s.redirectTo)}`),(null==s?void 0:s.scopes)&&r.push(`scopes=${encodeURIComponent(s.scopes)}`),"pkce"===this.flowType){const[e,t]=await _(this.storage,this.storageKey),s=new URLSearchParams({code_challenge:`${encodeURIComponent(e)}`,code_challenge_method:`${encodeURIComponent(t)}`});r.push(s.toString())}if(null==s?void 0:s.queryParams){const e=new URLSearchParams(s.queryParams);r.push(e.toString())}return(null==s?void 0:s.skipBrowserRedirect)&&r.push(`skip_http_redirect=${s.skipBrowserRedirect}`),`${e}?${r.join("&")}`}async _unenroll(e){try{return await this._useSession((async t=>{var s;const{data:r,error:i}=t;return i?{data:null,error:i}:await M(this.fetch,"DELETE",`${this.url}/factors/${e.factorId}`,{headers:this.headers,jwt:null===(s=null==r?void 0:r.session)||void 0===s?void 0:s.access_token})}))}catch(e){if(k(e))return{data:null,error:e};throw e}}async _enroll(e){try{return await this._useSession((async t=>{var s,r;const{data:i,error:n}=t;if(n)return{data:null,error:n};const o=Object.assign({friendly_name:e.friendlyName,factor_type:e.factorType},"phone"===e.factorType?{phone:e.phone}:{issuer:e.issuer}),{data:a,error:c}=await M(this.fetch,"POST",`${this.url}/factors`,{body:o,headers:this.headers,jwt:null===(s=null==i?void 0:i.session)||void 0===s?void 0:s.access_token});return c?{data:null,error:c}:("phone"===e.factorType&&delete a.totp,"totp"===e.factorType&&(null===(r=null==a?void 0:a.totp)||void 0===r?void 0:r.qr_code)&&(a.totp.qr_code=`data:image/svg+xml;utf-8,${a.totp.qr_code}`),{data:a,error:null})}))}catch(e){if(k(e))return{data:null,error:e};throw e}}async _verify(e){return this._acquireLock(-1,(async()=>{try{return await this._useSession((async t=>{var s;const{data:r,error:i}=t;if(i)return{data:null,error:i};const{data:n,error:o}=await M(this.fetch,"POST",`${this.url}/factors/${e.factorId}/verify`,{body:{code:e.code,challenge_id:e.challengeId},headers:this.headers,jwt:null===(s=null==r?void 0:r.session)||void 0===s?void 0:s.access_token});return o?{data:null,error:o}:(await this._saveSession(Object.assign({expires_at:Math.round(Date.now()/1e3)+n.expires_in},n)),await this._notifyAllSubscribers("MFA_CHALLENGE_VERIFIED",n),{data:n,error:o})}))}catch(e){if(k(e))return{data:null,error:e};throw e}}))}async _challenge(e){return this._acquireLock(-1,(async()=>{try{return await this._useSession((async t=>{var s;const{data:r,error:i}=t;return i?{data:null,error:i}:await M(this.fetch,"POST",`${this.url}/factors/${e.factorId}/challenge`,{body:{channel:e.channel},headers:this.headers,jwt:null===(s=null==r?void 0:r.session)||void 0===s?void 0:s.access_token})}))}catch(e){if(k(e))return{data:null,error:e};throw e}}))}async _challengeAndVerify(e){const{data:t,error:s}=await this._challenge({factorId:e.factorId});return s?{data:null,error:s}:await this._verify({factorId:e.factorId,challengeId:t.id,code:e.code})}async _listFactors(){const{data:{user:e},error:t}=await this.getUser();if(t)return{data:null,error:t};const s=(null==e?void 0:e.factors)||[],r=s.filter((e=>"totp"===e.factor_type&&"verified"===e.status)),i=s.filter((e=>"phone"===e.factor_type&&"verified"===e.status));return{data:{all:s,totp:r,phone:i},error:null}}async _getAuthenticatorAssuranceLevel(){return this._acquireLock(-1,(async()=>await this._useSession((async e=>{var t,s;const{data:{session:r},error:i}=e;if(i)return{data:null,error:i};if(!r)return{data:{currentLevel:null,nextLevel:null,currentAuthenticationMethods:[]},error:null};const n=this._decodeJWT(r.access_token);let o=null;n.aal&&(o=n.aal);let a=o;return(null!==(s=null===(t=r.user.factors)||void 0===t?void 0:t.filter((e=>"verified"===e.status)))&&void 0!==s?s:[]).length>0&&(a="aal2"),{data:{currentLevel:o,nextLevel:a,currentAuthenticationMethods:n.amr||[]},error:null}}))))}}re.nextInstanceID=0;const ie=K,ne=re},227:(e,t,s)=>{s.r(t),s.d(t,{FunctionRegion:()=>a,FunctionsClient:()=>c,FunctionsError:()=>r,FunctionsFetchError:()=>i,FunctionsHttpError:()=>o,FunctionsRelayError:()=>n});class r extends Error{constructor(e,t="FunctionsError",s){super(e),this.name=t,this.context=s}}class i extends r{constructor(e){super("Failed to send a request to the Edge Function","FunctionsFetchError",e)}}class n extends r{constructor(e){super("Relay Error invoking the Edge Function","FunctionsRelayError",e)}}class o extends r{constructor(e){super("Edge Function returned a non-2xx status code","FunctionsHttpError",e)}}var a;!function(e){e.Any="any",e.ApNortheast1="ap-northeast-1",e.ApNortheast2="ap-northeast-2",e.ApSouth1="ap-south-1",e.ApSoutheast1="ap-southeast-1",e.ApSoutheast2="ap-southeast-2",e.CaCentral1="ca-central-1",e.EuCentral1="eu-central-1",e.EuWest1="eu-west-1",e.EuWest2="eu-west-2",e.EuWest3="eu-west-3",e.SaEast1="sa-east-1",e.UsEast1="us-east-1",e.UsWest1="us-west-1",e.UsWest2="us-west-2"}(a||(a={}));class c{constructor(e,{headers:t={},customFetch:r,region:i=a.Any}={}){this.url=e,this.headers=t,this.region=i,this.fetch=(e=>{let t;return t=e||("undefined"==typeof fetch?(...e)=>Promise.resolve().then(s.bind(s,907)).then((({default:t})=>t(...e))):fetch),(...e)=>t(...e)})(r)}setAuth(e){this.headers.Authorization=`Bearer ${e}`}invoke(e,t={}){var s,r,a,c,l;return r=this,a=void 0,l=function*(){try{const{headers:r,method:a,body:c}=t;let l,h={},{region:u}=t;u||(u=this.region),u&&"any"!==u&&(h["x-region"]=u),c&&(r&&!Object.prototype.hasOwnProperty.call(r,"Content-Type")||!r)&&("undefined"!=typeof Blob&&c instanceof Blob||c instanceof ArrayBuffer?(h["Content-Type"]="application/octet-stream",l=c):"string"==typeof c?(h["Content-Type"]="text/plain",l=c):"undefined"!=typeof FormData&&c instanceof FormData?l=c:(h["Content-Type"]="application/json",l=JSON.stringify(c)));const d=yield this.fetch(`${this.url}/${e}`,{method:a||"POST",headers:Object.assign(Object.assign(Object.assign({},h),this.headers),r),body:l}).catch((e=>{throw new i(e)})),f=d.headers.get("x-relay-error");if(f&&"true"===f)throw new n(d);if(!d.ok)throw new o(d);let p,g=(null!==(s=d.headers.get("Content-Type"))&&void 0!==s?s:"text/plain").split(";")[0].trim();return p="application/json"===g?yield d.json():"application/octet-stream"===g?yield d.blob():"text/event-stream"===g?d:"multipart/form-data"===g?yield d.formData():yield d.text(),{data:p,error:null}}catch(e){return{data:null,error:e}}},new((c=void 0)||(c=Promise))((function(e,t){function s(e){try{n(l.next(e))}catch(e){t(e)}}function i(e){try{n(l.throw(e))}catch(e){t(e)}}function n(t){var r;t.done?e(t.value):(r=t.value,r instanceof c?r:new c((function(e){e(r)}))).then(s,i)}n((l=l.apply(r,a||[])).next())}))}}},907:(e,t,s)=>{s.r(t),s.d(t,{Headers:()=>o,Request:()=>a,Response:()=>c,default:()=>n,fetch:()=>i});var r=function(){if("undefined"!=typeof self)return self;if("undefined"!=typeof window)return window;if(void 0!==s.g)return s.g;throw new Error("unable to locate global object")}();const i=r.fetch,n=r.fetch.bind(r),o=r.Headers,a=r.Request,c=r.Response},660:function(e,t,s){var r=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0});const i=r(s(907)),n=r(s(818));t.default=class{constructor(e){this.shouldThrowOnError=!1,this.method=e.method,this.url=e.url,this.headers=e.headers,this.schema=e.schema,this.body=e.body,this.shouldThrowOnError=e.shouldThrowOnError,this.signal=e.signal,this.isMaybeSingle=e.isMaybeSingle,e.fetch?this.fetch=e.fetch:"undefined"==typeof fetch?this.fetch=i.default:this.fetch=fetch}throwOnError(){return this.shouldThrowOnError=!0,this}setHeader(e,t){return this.headers=Object.assign({},this.headers),this.headers[e]=t,this}then(e,t){void 0===this.schema||(["GET","HEAD"].includes(this.method)?this.headers["Accept-Profile"]=this.schema:this.headers["Content-Profile"]=this.schema),"GET"!==this.method&&"HEAD"!==this.method&&(this.headers["Content-Type"]="application/json");let s=(0,this.fetch)(this.url.toString(),{method:this.method,headers:this.headers,body:JSON.stringify(this.body),signal:this.signal}).then((async e=>{var t,s,r;let i=null,o=null,a=null,c=e.status,l=e.statusText;if(e.ok){if("HEAD"!==this.method){const t=await e.text();""===t||(o="text/csv"===this.headers.Accept||this.headers.Accept&&this.headers.Accept.includes("application/vnd.pgrst.plan+text")?t:JSON.parse(t))}const r=null===(t=this.headers.Prefer)||void 0===t?void 0:t.match(/count=(exact|planned|estimated)/),n=null===(s=e.headers.get("content-range"))||void 0===s?void 0:s.split("/");r&&n&&n.length>1&&(a=parseInt(n[1])),this.isMaybeSingle&&"GET"===this.method&&Array.isArray(o)&&(o.length>1?(i={code:"PGRST116",details:`Results contain ${o.length} rows, application/vnd.pgrst.object+json requires 1 row`,hint:null,message:"JSON object requested, multiple (or no) rows returned"},o=null,a=null,c=406,l="Not Acceptable"):o=1===o.length?o[0]:null)}else{const t=await e.text();try{i=JSON.parse(t),Array.isArray(i)&&404===e.status&&(o=[],i=null,c=200,l="OK")}catch(s){404===e.status&&""===t?(c=204,l="No Content"):i={message:t}}if(i&&this.isMaybeSingle&&(null===(r=null==i?void 0:i.details)||void 0===r?void 0:r.includes("0 rows"))&&(i=null,c=200,l="OK"),i&&this.shouldThrowOnError)throw new n.default(i)}return{error:i,data:o,count:a,status:c,statusText:l}}));return this.shouldThrowOnError||(s=s.catch((e=>{var t,s,r;return{error:{message:`${null!==(t=null==e?void 0:e.name)&&void 0!==t?t:"FetchError"}: ${null==e?void 0:e.message}`,details:`${null!==(s=null==e?void 0:e.stack)&&void 0!==s?s:""}`,hint:"",code:`${null!==(r=null==e?void 0:e.code)&&void 0!==r?r:""}`},data:null,count:null,status:0,statusText:""}}))),s.then(e,t)}}},961:function(e,t,s){var r=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0});const i=r(s(45)),n=r(s(825)),o=s(530);class a{constructor(e,{headers:t={},schema:s,fetch:r}={}){this.url=e,this.headers=Object.assign(Object.assign({},o.DEFAULT_HEADERS),t),this.schemaName=s,this.fetch=r}from(e){const t=new URL(`${this.url}/${e}`);return new i.default(t,{headers:Object.assign({},this.headers),schema:this.schemaName,fetch:this.fetch})}schema(e){return new a(this.url,{headers:this.headers,schema:e,fetch:this.fetch})}rpc(e,t={},{head:s=!1,get:r=!1,count:i}={}){let o;const a=new URL(`${this.url}/rpc/${e}`);let c;s||r?(o=s?"HEAD":"GET",Object.entries(t).filter((([e,t])=>void 0!==t)).map((([e,t])=>[e,Array.isArray(t)?`{${t.join(",")}}`:`${t}`])).forEach((([e,t])=>{a.searchParams.append(e,t)}))):(o="POST",c=t);const l=Object.assign({},this.headers);return i&&(l.Prefer=`count=${i}`),new n.default({method:o,url:a,headers:l,schema:this.schemaName,body:c,fetch:this.fetch,allowEmpty:!1})}}t.default=a},818:(e,t)=>{Object.defineProperty(t,"__esModule",{value:!0});class s extends Error{constructor(e){super(e.message),this.name="PostgrestError",this.details=e.details,this.hint=e.hint,this.code=e.code}}t.default=s},825:function(e,t,s){var r=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0});const i=r(s(261));class n extends i.default{eq(e,t){return this.url.searchParams.append(e,`eq.${t}`),this}neq(e,t){return this.url.searchParams.append(e,`neq.${t}`),this}gt(e,t){return this.url.searchParams.append(e,`gt.${t}`),this}gte(e,t){return this.url.searchParams.append(e,`gte.${t}`),this}lt(e,t){return this.url.searchParams.append(e,`lt.${t}`),this}lte(e,t){return this.url.searchParams.append(e,`lte.${t}`),this}like(e,t){return this.url.searchParams.append(e,`like.${t}`),this}likeAllOf(e,t){return this.url.searchParams.append(e,`like(all).{${t.join(",")}}`),this}likeAnyOf(e,t){return this.url.searchParams.append(e,`like(any).{${t.join(",")}}`),this}ilike(e,t){return this.url.searchParams.append(e,`ilike.${t}`),this}ilikeAllOf(e,t){return this.url.searchParams.append(e,`ilike(all).{${t.join(",")}}`),this}ilikeAnyOf(e,t){return this.url.searchParams.append(e,`ilike(any).{${t.join(",")}}`),this}is(e,t){return this.url.searchParams.append(e,`is.${t}`),this}in(e,t){const s=Array.from(new Set(t)).map((e=>"string"==typeof e&&new RegExp("[,()]").test(e)?`"${e}"`:`${e}`)).join(",");return this.url.searchParams.append(e,`in.(${s})`),this}contains(e,t){return"string"==typeof t?this.url.searchParams.append(e,`cs.${t}`):Array.isArray(t)?this.url.searchParams.append(e,`cs.{${t.join(",")}}`):this.url.searchParams.append(e,`cs.${JSON.stringify(t)}`),this}containedBy(e,t){return"string"==typeof t?this.url.searchParams.append(e,`cd.${t}`):Array.isArray(t)?this.url.searchParams.append(e,`cd.{${t.join(",")}}`):this.url.searchParams.append(e,`cd.${JSON.stringify(t)}`),this}rangeGt(e,t){return this.url.searchParams.append(e,`sr.${t}`),this}rangeGte(e,t){return this.url.searchParams.append(e,`nxl.${t}`),this}rangeLt(e,t){return this.url.searchParams.append(e,`sl.${t}`),this}rangeLte(e,t){return this.url.searchParams.append(e,`nxr.${t}`),this}rangeAdjacent(e,t){return this.url.searchParams.append(e,`adj.${t}`),this}overlaps(e,t){return"string"==typeof t?this.url.searchParams.append(e,`ov.${t}`):this.url.searchParams.append(e,`ov.{${t.join(",")}}`),this}textSearch(e,t,{config:s,type:r}={}){let i="";"plain"===r?i="pl":"phrase"===r?i="ph":"websearch"===r&&(i="w");const n=void 0===s?"":`(${s})`;return this.url.searchParams.append(e,`${i}fts${n}.${t}`),this}match(e){return Object.entries(e).forEach((([e,t])=>{this.url.searchParams.append(e,`eq.${t}`)})),this}not(e,t,s){return this.url.searchParams.append(e,`not.${t}.${s}`),this}or(e,{foreignTable:t,referencedTable:s=t}={}){const r=s?`${s}.or`:"or";return this.url.searchParams.append(r,`(${e})`),this}filter(e,t,s){return this.url.searchParams.append(e,`${t}.${s}`),this}}t.default=n},45:function(e,t,s){var r=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0});const i=r(s(825));t.default=class{constructor(e,{headers:t={},schema:s,fetch:r}){this.url=e,this.headers=t,this.schema=s,this.fetch=r}select(e,{head:t=!1,count:s}={}){const r=t?"HEAD":"GET";let n=!1;const o=(null!=e?e:"*").split("").map((e=>/\s/.test(e)&&!n?"":('"'===e&&(n=!n),e))).join("");return this.url.searchParams.set("select",o),s&&(this.headers.Prefer=`count=${s}`),new i.default({method:r,url:this.url,headers:this.headers,schema:this.schema,fetch:this.fetch,allowEmpty:!1})}insert(e,{count:t,defaultToNull:s=!0}={}){const r=[];if(this.headers.Prefer&&r.push(this.headers.Prefer),t&&r.push(`count=${t}`),s||r.push("missing=default"),this.headers.Prefer=r.join(","),Array.isArray(e)){const t=e.reduce(((e,t)=>e.concat(Object.keys(t))),[]);if(t.length>0){const e=[...new Set(t)].map((e=>`"${e}"`));this.url.searchParams.set("columns",e.join(","))}}return new i.default({method:"POST",url:this.url,headers:this.headers,schema:this.schema,body:e,fetch:this.fetch,allowEmpty:!1})}upsert(e,{onConflict:t,ignoreDuplicates:s=!1,count:r,defaultToNull:n=!0}={}){const o=[`resolution=${s?"ignore":"merge"}-duplicates`];if(void 0!==t&&this.url.searchParams.set("on_conflict",t),this.headers.Prefer&&o.push(this.headers.Prefer),r&&o.push(`count=${r}`),n||o.push("missing=default"),this.headers.Prefer=o.join(","),Array.isArray(e)){const t=e.reduce(((e,t)=>e.concat(Object.keys(t))),[]);if(t.length>0){const e=[...new Set(t)].map((e=>`"${e}"`));this.url.searchParams.set("columns",e.join(","))}}return new i.default({method:"POST",url:this.url,headers:this.headers,schema:this.schema,body:e,fetch:this.fetch,allowEmpty:!1})}update(e,{count:t}={}){const s=[];return this.headers.Prefer&&s.push(this.headers.Prefer),t&&s.push(`count=${t}`),this.headers.Prefer=s.join(","),new i.default({method:"PATCH",url:this.url,headers:this.headers,schema:this.schema,body:e,fetch:this.fetch,allowEmpty:!1})}delete({count:e}={}){const t=[];return e&&t.push(`count=${e}`),this.headers.Prefer&&t.unshift(this.headers.Prefer),this.headers.Prefer=t.join(","),new i.default({method:"DELETE",url:this.url,headers:this.headers,schema:this.schema,fetch:this.fetch,allowEmpty:!1})}}},261:function(e,t,s){var r=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0});const i=r(s(660));class n extends i.default{select(e){let t=!1;const s=(null!=e?e:"*").split("").map((e=>/\s/.test(e)&&!t?"":('"'===e&&(t=!t),e))).join("");return this.url.searchParams.set("select",s),this.headers.Prefer&&(this.headers.Prefer+=","),this.headers.Prefer+="return=representation",this}order(e,{ascending:t=!0,nullsFirst:s,foreignTable:r,referencedTable:i=r}={}){const n=i?`${i}.order`:"order",o=this.url.searchParams.get(n);return this.url.searchParams.set(n,`${o?`${o},`:""}${e}.${t?"asc":"desc"}${void 0===s?"":s?".nullsfirst":".nullslast"}`),this}limit(e,{foreignTable:t,referencedTable:s=t}={}){const r=void 0===s?"limit":`${s}.limit`;return this.url.searchParams.set(r,`${e}`),this}range(e,t,{foreignTable:s,referencedTable:r=s}={}){const i=void 0===r?"offset":`${r}.offset`,n=void 0===r?"limit":`${r}.limit`;return this.url.searchParams.set(i,`${e}`),this.url.searchParams.set(n,""+(t-e+1)),this}abortSignal(e){return this.signal=e,this}single(){return this.headers.Accept="application/vnd.pgrst.object+json",this}maybeSingle(){return"GET"===this.method?this.headers.Accept="application/json":this.headers.Accept="application/vnd.pgrst.object+json",this.isMaybeSingle=!0,this}csv(){return this.headers.Accept="text/csv",this}geojson(){return this.headers.Accept="application/geo+json",this}explain({analyze:e=!1,verbose:t=!1,settings:s=!1,buffers:r=!1,wal:i=!1,format:n="text"}={}){var o;const a=[e?"analyze":null,t?"verbose":null,s?"settings":null,r?"buffers":null,i?"wal":null].filter(Boolean).join("|"),c=null!==(o=this.headers.Accept)&&void 0!==o?o:"application/json";return this.headers.Accept=`application/vnd.pgrst.plan+${n}; for="${c}"; options=${a};`,this}rollback(){var e;return(null!==(e=this.headers.Prefer)&&void 0!==e?e:"").trim().length>0?this.headers.Prefer+=",tx=rollback":this.headers.Prefer="tx=rollback",this}returns(){return this}}t.default=n},530:(e,t,s)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.DEFAULT_HEADERS=void 0;const r=s(519);t.DEFAULT_HEADERS={"X-Client-Info":`postgrest-js/${r.version}`}},279:function(e,t,s){var r=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.PostgrestBuilder=t.PostgrestTransformBuilder=t.PostgrestFilterBuilder=t.PostgrestQueryBuilder=t.PostgrestClient=void 0;const i=r(s(961));t.PostgrestClient=i.default;const n=r(s(45));t.PostgrestQueryBuilder=n.default;const o=r(s(825));t.PostgrestFilterBuilder=o.default;const a=r(s(261));t.PostgrestTransformBuilder=a.default;const c=r(s(660));t.PostgrestBuilder=c.default,t.default={PostgrestClient:i.default,PostgrestQueryBuilder:n.default,PostgrestFilterBuilder:o.default,PostgrestTransformBuilder:a.default,PostgrestBuilder:c.default}},519:(e,t)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.version=void 0,t.version="2.45.4"},932:(e,t,s)=>{s.r(t),s.d(t,{REALTIME_CHANNEL_STATES:()=>P,REALTIME_LISTEN_TYPES:()=>E,REALTIME_POSTGRES_CHANGES_LISTEN_EVENT:()=>S,REALTIME_PRESENCE_LISTEN_EVENTS:()=>T,REALTIME_SUBSCRIBE_STATES:()=>O,RealtimeChannel:()=>A,RealtimeClient:()=>C,RealtimePresence:()=>j});const r={"X-Client-Info":"realtime-js/2.10.2"};var i,n,o,a,c,l;!function(e){e[e.connecting=0]="connecting",e[e.open=1]="open",e[e.closing=2]="closing",e[e.closed=3]="closed"}(i||(i={})),function(e){e.closed="closed",e.errored="errored",e.joined="joined",e.joining="joining",e.leaving="leaving"}(n||(n={})),function(e){e.close="phx_close",e.error="phx_error",e.join="phx_join",e.reply="phx_reply",e.leave="phx_leave",e.access_token="access_token"}(o||(o={})),function(e){e.websocket="websocket"}(a||(a={})),function(e){e.Connecting="connecting",e.Open="open",e.Closing="closing",e.Closed="closed"}(c||(c={}));class h{constructor(){this.HEADER_LENGTH=1}decode(e,t){return e.constructor===ArrayBuffer?t(this._binaryDecode(e)):t("string"==typeof e?JSON.parse(e):{})}_binaryDecode(e){const t=new DataView(e),s=new TextDecoder;return this._decodeBroadcast(e,t,s)}_decodeBroadcast(e,t,s){const r=t.getUint8(1),i=t.getUint8(2);let n=this.HEADER_LENGTH+2;const o=s.decode(e.slice(n,n+r));n+=r;const a=s.decode(e.slice(n,n+i));return n+=i,{ref:null,topic:o,event:a,payload:JSON.parse(s.decode(e.slice(n,e.byteLength)))}}}class u{constructor(e,t){this.callback=e,this.timerCalc=t,this.timer=void 0,this.tries=0,this.callback=e,this.timerCalc=t}reset(){this.tries=0,clearTimeout(this.timer)}scheduleTimeout(){clearTimeout(this.timer),this.timer=setTimeout((()=>{this.tries=this.tries+1,this.callback()}),this.timerCalc(this.tries+1))}}!function(e){e.abstime="abstime",e.bool="bool",e.date="date",e.daterange="daterange",e.float4="float4",e.float8="float8",e.int2="int2",e.int4="int4",e.int4range="int4range",e.int8="int8",e.int8range="int8range",e.json="json",e.jsonb="jsonb",e.money="money",e.numeric="numeric",e.oid="oid",e.reltime="reltime",e.text="text",e.time="time",e.timestamp="timestamp",e.timestamptz="timestamptz",e.timetz="timetz",e.tsrange="tsrange",e.tstzrange="tstzrange"}(l||(l={}));const d=(e,t,s={})=>{var r;const i=null!==(r=s.skipTypes)&&void 0!==r?r:[];return Object.keys(t).reduce(((s,r)=>(s[r]=f(r,e,t,i),s)),{})},f=(e,t,s,r)=>{const i=t.find((t=>t.name===e)),n=null==i?void 0:i.type,o=s[e];return n&&!r.includes(n)?p(n,o):g(o)},p=(e,t)=>{if("_"===e.charAt(0)){const s=e.slice(1,e.length);return _(t,s)}switch(e){case l.bool:return y(t);case l.float4:case l.float8:case l.int2:case l.int4:case l.int8:case l.numeric:case l.oid:return v(t);case l.json:case l.jsonb:return m(t);case l.timestamp:return b(t);case l.abstime:case l.date:case l.daterange:case l.int4range:case l.int8range:case l.money:case l.reltime:case l.text:case l.time:case l.timestamptz:case l.timetz:case l.tsrange:case l.tstzrange:default:return g(t)}},g=e=>e,y=e=>{switch(e){case"t":return!0;case"f":return!1;default:return e}},v=e=>{if("string"==typeof e){const t=parseFloat(e);if(!Number.isNaN(t))return t}return e},m=e=>{if("string"==typeof e)try{return JSON.parse(e)}catch(t){return console.log(`JSON parse error: ${t}`),e}return e},_=(e,t)=>{if("string"!=typeof e)return e;const s=e.length-1,r=e[s];if("{"===e[0]&&"}"===r){let r;const i=e.slice(1,s);try{r=JSON.parse("["+i+"]")}catch(e){r=i?i.split(","):[]}return r.map((e=>p(t,e)))}return e},b=e=>"string"==typeof e?e.replace(" ","T"):e,w=e=>{let t=e;return t=t.replace(/^ws/i,"http"),t=t.replace(/(\/socket\/websocket|\/socket|\/websocket)\/?$/i,""),t.replace(/\/+$/,"")};class k{constructor(e,t,s={},r=1e4){this.channel=e,this.event=t,this.payload=s,this.timeout=r,this.sent=!1,this.timeoutTimer=void 0,this.ref="",this.receivedResp=null,this.recHooks=[],this.refEvent=null}resend(e){this.timeout=e,this._cancelRefEvent(),this.ref="",this.refEvent=null,this.receivedResp=null,this.sent=!1,this.send()}send(){this._hasReceived("timeout")||(this.startTimeout(),this.sent=!0,this.channel.socket.push({topic:this.channel.topic,event:this.event,payload:this.payload,ref:this.ref,join_ref:this.channel._joinRef()}))}updatePayload(e){this.payload=Object.assign(Object.assign({},this.payload),e)}receive(e,t){var s;return this._hasReceived(e)&&t(null===(s=this.receivedResp)||void 0===s?void 0:s.response),this.recHooks.push({status:e,callback:t}),this}startTimeout(){this.timeoutTimer||(this.ref=this.channel.socket._makeRef(),this.refEvent=this.channel._replyEventName(this.ref),this.channel._on(this.refEvent,{},(e=>{this._cancelRefEvent(),this._cancelTimeout(),this.receivedResp=e,this._matchReceive(e)})),this.timeoutTimer=setTimeout((()=>{this.trigger("timeout",{})}),this.timeout))}trigger(e,t){this.refEvent&&this.channel._trigger(this.refEvent,{status:e,response:t})}destroy(){this._cancelRefEvent(),this._cancelTimeout()}_cancelRefEvent(){this.refEvent&&this.channel._off(this.refEvent,{})}_cancelTimeout(){clearTimeout(this.timeoutTimer),this.timeoutTimer=void 0}_matchReceive({status:e,response:t}){this.recHooks.filter((t=>t.status===e)).forEach((e=>e.callback(t)))}_hasReceived(e){return this.receivedResp&&this.receivedResp.status===e}}var T,S,E,O;!function(e){e.SYNC="sync",e.JOIN="join",e.LEAVE="leave"}(T||(T={}));class j{constructor(e,t){this.channel=e,this.state={},this.pendingDiffs=[],this.joinRef=null,this.caller={onJoin:()=>{},onLeave:()=>{},onSync:()=>{}};const s=(null==t?void 0:t.events)||{state:"presence_state",diff:"presence_diff"};this.channel._on(s.state,{},(e=>{const{onJoin:t,onLeave:s,onSync:r}=this.caller;this.joinRef=this.channel._joinRef(),this.state=j.syncState(this.state,e,t,s),this.pendingDiffs.forEach((e=>{this.state=j.syncDiff(this.state,e,t,s)})),this.pendingDiffs=[],r()})),this.channel._on(s.diff,{},(e=>{const{onJoin:t,onLeave:s,onSync:r}=this.caller;this.inPendingSyncState()?this.pendingDiffs.push(e):(this.state=j.syncDiff(this.state,e,t,s),r())})),this.onJoin(((e,t,s)=>{this.channel._trigger("presence",{event:"join",key:e,currentPresences:t,newPresences:s})})),this.onLeave(((e,t,s)=>{this.channel._trigger("presence",{event:"leave",key:e,currentPresences:t,leftPresences:s})})),this.onSync((()=>{this.channel._trigger("presence",{event:"sync"})}))}static syncState(e,t,s,r){const i=this.cloneDeep(e),n=this.transformState(t),o={},a={};return this.map(i,((e,t)=>{n[e]||(a[e]=t)})),this.map(n,((e,t)=>{const s=i[e];if(s){const r=t.map((e=>e.presence_ref)),i=s.map((e=>e.presence_ref)),n=t.filter((e=>i.indexOf(e.presence_ref)<0)),c=s.filter((e=>r.indexOf(e.presence_ref)<0));n.length>0&&(o[e]=n),c.length>0&&(a[e]=c)}else o[e]=t})),this.syncDiff(i,{joins:o,leaves:a},s,r)}static syncDiff(e,t,s,r){const{joins:i,leaves:n}={joins:this.transformState(t.joins),leaves:this.transformState(t.leaves)};return s||(s=()=>{}),r||(r=()=>{}),this.map(i,((t,r)=>{var i;const n=null!==(i=e[t])&&void 0!==i?i:[];if(e[t]=this.cloneDeep(r),n.length>0){const s=e[t].map((e=>e.presence_ref)),r=n.filter((e=>s.indexOf(e.presence_ref)<0));e[t].unshift(...r)}s(t,n,r)})),this.map(n,((t,s)=>{let i=e[t];if(!i)return;const n=s.map((e=>e.presence_ref));i=i.filter((e=>n.indexOf(e.presence_ref)<0)),e[t]=i,r(t,i,s),0===i.length&&delete e[t]})),e}static map(e,t){return Object.getOwnPropertyNames(e).map((s=>t(s,e[s])))}static transformState(e){return e=this.cloneDeep(e),Object.getOwnPropertyNames(e).reduce(((t,s)=>{const r=e[s];return t[s]="metas"in r?r.metas.map((e=>(e.presence_ref=e.phx_ref,delete e.phx_ref,delete e.phx_ref_prev,e))):r,t}),{})}static cloneDeep(e){return JSON.parse(JSON.stringify(e))}onJoin(e){this.caller.onJoin=e}onLeave(e){this.caller.onLeave=e}onSync(e){this.caller.onSync=e}inPendingSyncState(){return!this.joinRef||this.joinRef!==this.channel._joinRef()}}!function(e){e.ALL="*",e.INSERT="INSERT",e.UPDATE="UPDATE",e.DELETE="DELETE"}(S||(S={})),function(e){e.BROADCAST="broadcast",e.PRESENCE="presence",e.POSTGRES_CHANGES="postgres_changes"}(E||(E={})),function(e){e.SUBSCRIBED="SUBSCRIBED",e.TIMED_OUT="TIMED_OUT",e.CLOSED="CLOSED",e.CHANNEL_ERROR="CHANNEL_ERROR"}(O||(O={}));const P=n;class A{constructor(e,t={config:{}},s){this.topic=e,this.params=t,this.socket=s,this.bindings={},this.state=n.closed,this.joinedOnce=!1,this.pushBuffer=[],this.subTopic=e.replace(/^realtime:/i,""),this.params.config=Object.assign({broadcast:{ack:!1,self:!1},presence:{key:""},private:!1},t.config),this.timeout=this.socket.timeout,this.joinPush=new k(this,o.join,this.params,this.timeout),this.rejoinTimer=new u((()=>this._rejoinUntilConnected()),this.socket.reconnectAfterMs),this.joinPush.receive("ok",(()=>{this.state=n.joined,this.rejoinTimer.reset(),this.pushBuffer.forEach((e=>e.send())),this.pushBuffer=[]})),this._onClose((()=>{this.rejoinTimer.reset(),this.socket.log("channel",`close ${this.topic} ${this._joinRef()}`),this.state=n.closed,this.socket._remove(this)})),this._onError((e=>{this._isLeaving()||this._isClosed()||(this.socket.log("channel",`error ${this.topic}`,e),this.state=n.errored,this.rejoinTimer.scheduleTimeout())})),this.joinPush.receive("timeout",(()=>{this._isJoining()&&(this.socket.log("channel",`timeout ${this.topic}`,this.joinPush.timeout),this.state=n.errored,this.rejoinTimer.scheduleTimeout())})),this._on(o.reply,{},((e,t)=>{this._trigger(this._replyEventName(t),e)})),this.presence=new j(this),this.broadcastEndpointURL=w(this.socket.endPoint)+"/api/broadcast"}subscribe(e,t=this.timeout){var s,r;if(this.socket.isConnected()||this.socket.connect(),this.joinedOnce)throw"tried to subscribe multiple times. 'subscribe' can only be called a single time per channel instance";{const{config:{broadcast:i,presence:n,private:o}}=this.params;this._onError((t=>e&&e("CHANNEL_ERROR",t))),this._onClose((()=>e&&e("CLOSED")));const a={},c={broadcast:i,presence:n,postgres_changes:null!==(r=null===(s=this.bindings.postgres_changes)||void 0===s?void 0:s.map((e=>e.filter)))&&void 0!==r?r:[],private:o};this.socket.accessToken&&(a.access_token=this.socket.accessToken),this.updateJoinPayload(Object.assign({config:c},a)),this.joinedOnce=!0,this._rejoin(t),this.joinPush.receive("ok",(({postgres_changes:t})=>{var s;if(this.socket.accessToken&&this.socket.setAuth(this.socket.accessToken),void 0!==t){const r=this.bindings.postgres_changes,i=null!==(s=null==r?void 0:r.length)&&void 0!==s?s:0,n=[];for(let s=0;s<i;s++){const i=r[s],{filter:{event:o,schema:a,table:c,filter:l}}=i,h=t&&t[s];if(!h||h.event!==o||h.schema!==a||h.table!==c||h.filter!==l)return this.unsubscribe(),void(e&&e("CHANNEL_ERROR",new Error("mismatch between server and client bindings for postgres changes")));n.push(Object.assign(Object.assign({},i),{id:h.id}))}return this.bindings.postgres_changes=n,void(e&&e("SUBSCRIBED"))}e&&e("SUBSCRIBED")})).receive("error",(t=>{e&&e("CHANNEL_ERROR",new Error(JSON.stringify(Object.values(t).join(", ")||"error")))})).receive("timeout",(()=>{e&&e("TIMED_OUT")}))}return this}presenceState(){return this.presence.state}async track(e,t={}){return await this.send({type:"presence",event:"track",payload:e},t.timeout||this.timeout)}async untrack(e={}){return await this.send({type:"presence",event:"untrack"},e)}on(e,t,s){return this._on(e,t,s)}async send(e,t={}){var s,r;if(this._canPush()||"broadcast"!==e.type)return new Promise((s=>{var r,i,n;const o=this._push(e.type,e,t.timeout||this.timeout);"broadcast"!==e.type||(null===(n=null===(i=null===(r=this.params)||void 0===r?void 0:r.config)||void 0===i?void 0:i.broadcast)||void 0===n?void 0:n.ack)||s("ok"),o.receive("ok",(()=>s("ok"))),o.receive("error",(()=>s("error"))),o.receive("timeout",(()=>s("timed out")))}));{const{event:i,payload:n}=e,o={method:"POST",headers:{Authorization:this.socket.accessToken?`Bearer ${this.socket.accessToken}`:"",apikey:this.socket.apiKey?this.socket.apiKey:"","Content-Type":"application/json"},body:JSON.stringify({messages:[{topic:this.subTopic,event:i,payload:n}]})};try{const e=await this._fetchWithTimeout(this.broadcastEndpointURL,o,null!==(s=t.timeout)&&void 0!==s?s:this.timeout);return await(null===(r=e.body)||void 0===r?void 0:r.cancel()),e.ok?"ok":"error"}catch(e){return"AbortError"===e.name?"timed out":"error"}}}updateJoinPayload(e){this.joinPush.updatePayload(e)}unsubscribe(e=this.timeout){this.state=n.leaving;const t=()=>{this.socket.log("channel",`leave ${this.topic}`),this._trigger(o.close,"leave",this._joinRef())};return this.rejoinTimer.reset(),this.joinPush.destroy(),new Promise((s=>{const r=new k(this,o.leave,{},e);r.receive("ok",(()=>{t(),s("ok")})).receive("timeout",(()=>{t(),s("timed out")})).receive("error",(()=>{s("error")})),r.send(),this._canPush()||r.trigger("ok",{})}))}async _fetchWithTimeout(e,t,s){const r=new AbortController,i=setTimeout((()=>r.abort()),s),n=await this.socket.fetch(e,Object.assign(Object.assign({},t),{signal:r.signal}));return clearTimeout(i),n}_push(e,t,s=this.timeout){if(!this.joinedOnce)throw`tried to push '${e}' to '${this.topic}' before joining. Use channel.subscribe() before pushing events`;let r=new k(this,e,t,s);return this._canPush()?r.send():(r.startTimeout(),this.pushBuffer.push(r)),r}_onMessage(e,t,s){return t}_isMember(e){return this.topic===e}_joinRef(){return this.joinPush.ref}_trigger(e,t,s){var r,i;const n=e.toLocaleLowerCase(),{close:a,error:c,leave:l,join:h}=o;if(s&&[a,c,l,h].indexOf(n)>=0&&s!==this._joinRef())return;let u=this._onMessage(n,t,s);if(t&&!u)throw"channel onMessage callbacks must return the payload, modified or unmodified";["insert","update","delete"].includes(n)?null===(r=this.bindings.postgres_changes)||void 0===r||r.filter((e=>{var t,s,r;return"*"===(null===(t=e.filter)||void 0===t?void 0:t.event)||(null===(r=null===(s=e.filter)||void 0===s?void 0:s.event)||void 0===r?void 0:r.toLocaleLowerCase())===n})).map((e=>e.callback(u,s))):null===(i=this.bindings[n])||void 0===i||i.filter((e=>{var s,r,i,o,a,c;if(["broadcast","presence","postgres_changes"].includes(n)){if("id"in e){const n=e.id,o=null===(s=e.filter)||void 0===s?void 0:s.event;return n&&(null===(r=t.ids)||void 0===r?void 0:r.includes(n))&&("*"===o||(null==o?void 0:o.toLocaleLowerCase())===(null===(i=t.data)||void 0===i?void 0:i.type.toLocaleLowerCase()))}{const s=null===(a=null===(o=null==e?void 0:e.filter)||void 0===o?void 0:o.event)||void 0===a?void 0:a.toLocaleLowerCase();return"*"===s||s===(null===(c=null==t?void 0:t.event)||void 0===c?void 0:c.toLocaleLowerCase())}}return e.type.toLocaleLowerCase()===n})).map((e=>{if("object"==typeof u&&"ids"in u){const e=u.data,{schema:t,table:s,commit_timestamp:r,type:i,errors:n}=e,o={schema:t,table:s,commit_timestamp:r,eventType:i,new:{},old:{},errors:n};u=Object.assign(Object.assign({},o),this._getPayloadRecords(e))}e.callback(u,s)}))}_isClosed(){return this.state===n.closed}_isJoined(){return this.state===n.joined}_isJoining(){return this.state===n.joining}_isLeaving(){return this.state===n.leaving}_replyEventName(e){return`chan_reply_${e}`}_on(e,t,s){const r=e.toLocaleLowerCase(),i={type:r,filter:t,callback:s};return this.bindings[r]?this.bindings[r].push(i):this.bindings[r]=[i],this}_off(e,t){const s=e.toLocaleLowerCase();return this.bindings[s]=this.bindings[s].filter((e=>{var r;return!((null===(r=e.type)||void 0===r?void 0:r.toLocaleLowerCase())===s&&A.isEqual(e.filter,t))})),this}static isEqual(e,t){if(Object.keys(e).length!==Object.keys(t).length)return!1;for(const s in e)if(e[s]!==t[s])return!1;return!0}_rejoinUntilConnected(){this.rejoinTimer.scheduleTimeout(),this.socket.isConnected()&&this._rejoin()}_onClose(e){this._on(o.close,{},e)}_onError(e){this._on(o.error,{},(t=>e(t)))}_canPush(){return this.socket.isConnected()&&this._isJoined()}_rejoin(e=this.timeout){this._isLeaving()||(this.socket._leaveOpenTopic(this.topic),this.state=n.joining,this.joinPush.resend(e))}_getPayloadRecords(e){const t={new:{},old:{}};return"INSERT"!==e.type&&"UPDATE"!==e.type||(t.new=d(e.columns,e.record)),"UPDATE"!==e.type&&"DELETE"!==e.type||(t.old=d(e.columns,e.old_record)),t}}const $=()=>{},x="undefined"!=typeof WebSocket;class C{constructor(e,t){var i;this.accessToken=null,this.apiKey=null,this.channels=[],this.endPoint="",this.httpEndpoint="",this.headers=r,this.params={},this.timeout=1e4,this.heartbeatIntervalMs=3e4,this.heartbeatTimer=void 0,this.pendingHeartbeatRef=null,this.ref=0,this.logger=$,this.conn=null,this.sendBuffer=[],this.serializer=new h,this.stateChangeCallbacks={open:[],close:[],error:[],message:[]},this._resolveFetch=e=>{let t;return t=e||("undefined"==typeof fetch?(...e)=>Promise.resolve().then(s.bind(s,907)).then((({default:t})=>t(...e))):fetch),(...e)=>t(...e)},this.endPoint=`${e}/${a.websocket}`,this.httpEndpoint=w(e),(null==t?void 0:t.transport)?this.transport=t.transport:this.transport=null,(null==t?void 0:t.params)&&(this.params=t.params),(null==t?void 0:t.headers)&&(this.headers=Object.assign(Object.assign({},this.headers),t.headers)),(null==t?void 0:t.timeout)&&(this.timeout=t.timeout),(null==t?void 0:t.logger)&&(this.logger=t.logger),(null==t?void 0:t.heartbeatIntervalMs)&&(this.heartbeatIntervalMs=t.heartbeatIntervalMs);const n=null===(i=null==t?void 0:t.params)||void 0===i?void 0:i.apikey;n&&(this.accessToken=n,this.apiKey=n),this.reconnectAfterMs=(null==t?void 0:t.reconnectAfterMs)?t.reconnectAfterMs:e=>[1e3,2e3,5e3,1e4][e-1]||1e4,this.encode=(null==t?void 0:t.encode)?t.encode:(e,t)=>t(JSON.stringify(e)),this.decode=(null==t?void 0:t.decode)?t.decode:this.serializer.decode.bind(this.serializer),this.reconnectTimer=new u((async()=>{this.disconnect(),this.connect()}),this.reconnectAfterMs),this.fetch=this._resolveFetch(null==t?void 0:t.fetch)}connect(){if(!this.conn)if(this.transport)this.conn=new this.transport(this._endPointURL(),void 0,{headers:this.headers});else{if(x)return this.conn=new WebSocket(this._endPointURL()),void this.setupConnection();this.conn=new R(this._endPointURL(),void 0,{close:()=>{this.conn=null}}),s.e(591).then(s.t.bind(s,591,23)).then((({default:e})=>{this.conn=new e(this._endPointURL(),void 0,{headers:this.headers}),this.setupConnection()}))}}disconnect(e,t){this.conn&&(this.conn.onclose=function(){},e?this.conn.close(e,null!=t?t:""):this.conn.close(),this.conn=null,this.heartbeatTimer&&clearInterval(this.heartbeatTimer),this.reconnectTimer.reset())}getChannels(){return this.channels}async removeChannel(e){const t=await e.unsubscribe();return 0===this.channels.length&&this.disconnect(),t}async removeAllChannels(){const e=await Promise.all(this.channels.map((e=>e.unsubscribe())));return this.disconnect(),e}log(e,t,s){this.logger(e,t,s)}connectionState(){switch(this.conn&&this.conn.readyState){case i.connecting:return c.Connecting;case i.open:return c.Open;case i.closing:return c.Closing;default:return c.Closed}}isConnected(){return this.connectionState()===c.Open}channel(e,t={config:{}}){const s=new A(`realtime:${e}`,t,this);return this.channels.push(s),s}push(e){const{topic:t,event:s,payload:r,ref:i}=e,n=()=>{this.encode(e,(e=>{var t;null===(t=this.conn)||void 0===t||t.send(e)}))};this.log("push",`${t} ${s} (${i})`,r),this.isConnected()?n():this.sendBuffer.push(n)}setAuth(e){this.accessToken=e,this.channels.forEach((t=>{e&&t.updateJoinPayload({access_token:e}),t.joinedOnce&&t._isJoined()&&t._push(o.access_token,{access_token:e})}))}_makeRef(){let e=this.ref+1;return e===this.ref?this.ref=0:this.ref=e,this.ref.toString()}_leaveOpenTopic(e){let t=this.channels.find((t=>t.topic===e&&(t._isJoined()||t._isJoining())));t&&(this.log("transport",`leaving duplicate topic "${e}"`),t.unsubscribe())}_remove(e){this.channels=this.channels.filter((t=>t._joinRef()!==e._joinRef()))}setupConnection(){this.conn&&(this.conn.binaryType="arraybuffer",this.conn.onopen=()=>this._onConnOpen(),this.conn.onerror=e=>this._onConnError(e),this.conn.onmessage=e=>this._onConnMessage(e),this.conn.onclose=e=>this._onConnClose(e))}_endPointURL(){return this._appendParams(this.endPoint,Object.assign({},this.params,{vsn:"1.0.0"}))}_onConnMessage(e){this.decode(e.data,(e=>{let{topic:t,event:s,payload:r,ref:i}=e;(i&&i===this.pendingHeartbeatRef||s===(null==r?void 0:r.type))&&(this.pendingHeartbeatRef=null),this.log("receive",`${r.status||""} ${t} ${s} ${i&&"("+i+")"||""}`,r),this.channels.filter((e=>e._isMember(t))).forEach((e=>e._trigger(s,r,i))),this.stateChangeCallbacks.message.forEach((t=>t(e)))}))}_onConnOpen(){this.log("transport",`connected to ${this._endPointURL()}`),this._flushSendBuffer(),this.reconnectTimer.reset(),this.heartbeatTimer&&clearInterval(this.heartbeatTimer),this.heartbeatTimer=setInterval((()=>this._sendHeartbeat()),this.heartbeatIntervalMs),this.stateChangeCallbacks.open.forEach((e=>e()))}_onConnClose(e){this.log("transport","close",e),this._triggerChanError(),this.heartbeatTimer&&clearInterval(this.heartbeatTimer),this.reconnectTimer.scheduleTimeout(),this.stateChangeCallbacks.close.forEach((t=>t(e)))}_onConnError(e){this.log("transport",e.message),this._triggerChanError(),this.stateChangeCallbacks.error.forEach((t=>t(e)))}_triggerChanError(){this.channels.forEach((e=>e._trigger(o.error)))}_appendParams(e,t){if(0===Object.keys(t).length)return e;const s=e.match(/\?/)?"&":"?";return`${e}${s}${new URLSearchParams(t)}`}_flushSendBuffer(){this.isConnected()&&this.sendBuffer.length>0&&(this.sendBuffer.forEach((e=>e())),this.sendBuffer=[])}_sendHeartbeat(){var e;if(this.isConnected()){if(this.pendingHeartbeatRef)return this.pendingHeartbeatRef=null,this.log("transport","heartbeat timeout. Attempting to re-establish connection"),void(null===(e=this.conn)||void 0===e||e.close(1e3,"hearbeat timeout"));this.pendingHeartbeatRef=this._makeRef(),this.push({topic:"phoenix",event:"heartbeat",payload:{},ref:this.pendingHeartbeatRef}),this.setAuth(this.accessToken)}}}class R{constructor(e,t,s){this.binaryType="arraybuffer",this.onclose=()=>{},this.onerror=()=>{},this.onmessage=()=>{},this.onopen=()=>{},this.readyState=i.connecting,this.send=()=>{},this.url=null,this.url=e,this.close=s.close}}},623:(e,t,s)=>{s.r(t),s.d(t,{StorageApiError:()=>n,StorageClient:()=>S,StorageError:()=>r,StorageUnknownError:()=>o,isStorageError:()=>i});class r extends Error{constructor(e){super(e),this.__isStorageError=!0,this.name="StorageError"}}function i(e){return"object"==typeof e&&null!==e&&"__isStorageError"in e}class n extends r{constructor(e,t){super(e),this.name="StorageApiError",this.status=t}toJSON(){return{name:this.name,message:this.message,status:this.status}}}class o extends r{constructor(e,t){super(e),this.name="StorageUnknownError",this.originalError=t}}const a=e=>{let t;return t=e||("undefined"==typeof fetch?(...e)=>Promise.resolve().then(s.bind(s,907)).then((({default:t})=>t(...e))):fetch),(...e)=>t(...e)},c=e=>{if(Array.isArray(e))return e.map((e=>c(e)));if("function"==typeof e||e!==Object(e))return e;const t={};return Object.entries(e).forEach((([e,s])=>{const r=e.replace(/([-_][a-z])/gi,(e=>e.toUpperCase().replace(/[-_]/g,"")));t[r]=c(s)})),t};var l=function(e,t,s,r){return new(s||(s=Promise))((function(i,n){function o(e){try{c(r.next(e))}catch(e){n(e)}}function a(e){try{c(r.throw(e))}catch(e){n(e)}}function c(e){var t;e.done?i(e.value):(t=e.value,t instanceof s?t:new s((function(e){e(t)}))).then(o,a)}c((r=r.apply(e,t||[])).next())}))};const h=e=>e.msg||e.message||e.error_description||e.error||JSON.stringify(e),u=(e,t,r)=>l(void 0,void 0,void 0,(function*(){const i=yield(a=void 0,c=void 0,l=void 0,u=function*(){return"undefined"==typeof Response?(yield Promise.resolve().then(s.bind(s,907))).Response:Response},new(l||(l=Promise))((function(e,t){function s(e){try{i(u.next(e))}catch(e){t(e)}}function r(e){try{i(u.throw(e))}catch(e){t(e)}}function i(t){var i;t.done?e(t.value):(i=t.value,i instanceof l?i:new l((function(e){e(i)}))).then(s,r)}i((u=u.apply(a,c||[])).next())})));var a,c,l,u;e instanceof i&&!(null==r?void 0:r.noResolveJson)?e.json().then((s=>{t(new n(h(s),e.status||500))})).catch((e=>{t(new o(h(e),e))})):t(new o(h(e),e))})),d=(e,t,s,r)=>{const i={method:e,headers:(null==t?void 0:t.headers)||{}};return"GET"===e?i:(i.headers=Object.assign({"Content-Type":"application/json"},null==t?void 0:t.headers),r&&(i.body=JSON.stringify(r)),Object.assign(Object.assign({},i),s))};function f(e,t,s,r,i,n){return l(this,void 0,void 0,(function*(){return new Promise(((o,a)=>{e(s,d(t,r,i,n)).then((e=>{if(!e.ok)throw e;return(null==r?void 0:r.noResolveJson)?e:e.json()})).then((e=>o(e))).catch((e=>u(e,a,r)))}))}))}function p(e,t,s,r){return l(this,void 0,void 0,(function*(){return f(e,"GET",t,s,r)}))}function g(e,t,s,r,i){return l(this,void 0,void 0,(function*(){return f(e,"POST",t,r,i,s)}))}function y(e,t,s,r,i){return l(this,void 0,void 0,(function*(){return f(e,"DELETE",t,r,i,s)}))}var v=function(e,t,s,r){return new(s||(s=Promise))((function(i,n){function o(e){try{c(r.next(e))}catch(e){n(e)}}function a(e){try{c(r.throw(e))}catch(e){n(e)}}function c(e){var t;e.done?i(e.value):(t=e.value,t instanceof s?t:new s((function(e){e(t)}))).then(o,a)}c((r=r.apply(e,t||[])).next())}))};const m={limit:100,offset:0,sortBy:{column:"name",order:"asc"}},_={cacheControl:"3600",contentType:"text/plain;charset=UTF-8",upsert:!1};class b{constructor(e,t={},s,r){this.url=e,this.headers=t,this.bucketId=s,this.fetch=a(r)}uploadOrUpdate(e,t,s,r){return v(this,void 0,void 0,(function*(){try{let i;const n=Object.assign(Object.assign({},_),r);let o=Object.assign(Object.assign({},this.headers),"POST"===e&&{"x-upsert":String(n.upsert)});const a=n.metadata;"undefined"!=typeof Blob&&s instanceof Blob?(i=new FormData,i.append("cacheControl",n.cacheControl),i.append("",s),a&&i.append("metadata",this.encodeMetadata(a))):"undefined"!=typeof FormData&&s instanceof FormData?(i=s,i.append("cacheControl",n.cacheControl),a&&i.append("metadata",this.encodeMetadata(a))):(i=s,o["cache-control"]=`max-age=${n.cacheControl}`,o["content-type"]=n.contentType,a&&(o["x-metadata"]=this.toBase64(this.encodeMetadata(a)))),(null==r?void 0:r.headers)&&(o=Object.assign(Object.assign({},o),r.headers));const c=this._removeEmptyFolders(t),l=this._getFinalPath(c),h=yield this.fetch(`${this.url}/object/${l}`,Object.assign({method:e,body:i,headers:o},(null==n?void 0:n.duplex)?{duplex:n.duplex}:{})),u=yield h.json();return h.ok?{data:{path:c,id:u.Id,fullPath:u.Key},error:null}:{data:null,error:u}}catch(e){if(i(e))return{data:null,error:e};throw e}}))}upload(e,t,s){return v(this,void 0,void 0,(function*(){return this.uploadOrUpdate("POST",e,t,s)}))}uploadToSignedUrl(e,t,s,r){return v(this,void 0,void 0,(function*(){const n=this._removeEmptyFolders(e),o=this._getFinalPath(n),a=new URL(this.url+`/object/upload/sign/${o}`);a.searchParams.set("token",t);try{let e;const t=Object.assign({upsert:_.upsert},r),i=Object.assign(Object.assign({},this.headers),{"x-upsert":String(t.upsert)});"undefined"!=typeof Blob&&s instanceof Blob?(e=new FormData,e.append("cacheControl",t.cacheControl),e.append("",s)):"undefined"!=typeof FormData&&s instanceof FormData?(e=s,e.append("cacheControl",t.cacheControl)):(e=s,i["cache-control"]=`max-age=${t.cacheControl}`,i["content-type"]=t.contentType);const o=yield this.fetch(a.toString(),{method:"PUT",body:e,headers:i}),c=yield o.json();return o.ok?{data:{path:n,fullPath:c.Key},error:null}:{data:null,error:c}}catch(e){if(i(e))return{data:null,error:e};throw e}}))}createSignedUploadUrl(e,t){return v(this,void 0,void 0,(function*(){try{let s=this._getFinalPath(e);const i=Object.assign({},this.headers);(null==t?void 0:t.upsert)&&(i["x-upsert"]="true");const n=yield g(this.fetch,`${this.url}/object/upload/sign/${s}`,{},{headers:i}),o=new URL(this.url+n.url),a=o.searchParams.get("token");if(!a)throw new r("No token returned by API");return{data:{signedUrl:o.toString(),path:e,token:a},error:null}}catch(e){if(i(e))return{data:null,error:e};throw e}}))}update(e,t,s){return v(this,void 0,void 0,(function*(){return this.uploadOrUpdate("PUT",e,t,s)}))}move(e,t,s){return v(this,void 0,void 0,(function*(){try{return{data:yield g(this.fetch,`${this.url}/object/move`,{bucketId:this.bucketId,sourceKey:e,destinationKey:t,destinationBucket:null==s?void 0:s.destinationBucket},{headers:this.headers}),error:null}}catch(e){if(i(e))return{data:null,error:e};throw e}}))}copy(e,t,s){return v(this,void 0,void 0,(function*(){try{return{data:{path:(yield g(this.fetch,`${this.url}/object/copy`,{bucketId:this.bucketId,sourceKey:e,destinationKey:t,destinationBucket:null==s?void 0:s.destinationBucket},{headers:this.headers})).Key},error:null}}catch(e){if(i(e))return{data:null,error:e};throw e}}))}createSignedUrl(e,t,s){return v(this,void 0,void 0,(function*(){try{let r=this._getFinalPath(e),i=yield g(this.fetch,`${this.url}/object/sign/${r}`,Object.assign({expiresIn:t},(null==s?void 0:s.transform)?{transform:s.transform}:{}),{headers:this.headers});const n=(null==s?void 0:s.download)?`&download=${!0===s.download?"":s.download}`:"";return i={signedUrl:encodeURI(`${this.url}${i.signedURL}${n}`)},{data:i,error:null}}catch(e){if(i(e))return{data:null,error:e};throw e}}))}createSignedUrls(e,t,s){return v(this,void 0,void 0,(function*(){try{const r=yield g(this.fetch,`${this.url}/object/sign/${this.bucketId}`,{expiresIn:t,paths:e},{headers:this.headers}),i=(null==s?void 0:s.download)?`&download=${!0===s.download?"":s.download}`:"";return{data:r.map((e=>Object.assign(Object.assign({},e),{signedUrl:e.signedURL?encodeURI(`${this.url}${e.signedURL}${i}`):null}))),error:null}}catch(e){if(i(e))return{data:null,error:e};throw e}}))}download(e,t){return v(this,void 0,void 0,(function*(){const s=void 0!==(null==t?void 0:t.transform)?"render/image/authenticated":"object",r=this.transformOptsToQueryString((null==t?void 0:t.transform)||{}),n=r?`?${r}`:"";try{const t=this._getFinalPath(e),r=yield p(this.fetch,`${this.url}/${s}/${t}${n}`,{headers:this.headers,noResolveJson:!0});return{data:yield r.blob(),error:null}}catch(e){if(i(e))return{data:null,error:e};throw e}}))}info(e){return v(this,void 0,void 0,(function*(){const t=this._getFinalPath(e);try{const e=yield p(this.fetch,`${this.url}/object/info/${t}`,{headers:this.headers});return{data:c(e),error:null}}catch(e){if(i(e))return{data:null,error:e};throw e}}))}exists(e){return v(this,void 0,void 0,(function*(){const t=this._getFinalPath(e);try{return yield function(e,t,s){return l(this,void 0,void 0,(function*(){return f(e,"HEAD",t,Object.assign(Object.assign({},s),{noResolveJson:!0}),undefined)}))}(this.fetch,`${this.url}/object/${t}`,{headers:this.headers}),{data:!0,error:null}}catch(e){if(i(e)&&e instanceof o){const t=e.originalError;if([400,404].includes(null==t?void 0:t.status))return{data:!1,error:e}}throw e}}))}getPublicUrl(e,t){const s=this._getFinalPath(e),r=[],i=(null==t?void 0:t.download)?`download=${!0===t.download?"":t.download}`:"";""!==i&&r.push(i);const n=void 0!==(null==t?void 0:t.transform)?"render/image":"object",o=this.transformOptsToQueryString((null==t?void 0:t.transform)||{});""!==o&&r.push(o);let a=r.join("&");return""!==a&&(a=`?${a}`),{data:{publicUrl:encodeURI(`${this.url}/${n}/public/${s}${a}`)}}}remove(e){return v(this,void 0,void 0,(function*(){try{return{data:yield y(this.fetch,`${this.url}/object/${this.bucketId}`,{prefixes:e},{headers:this.headers}),error:null}}catch(e){if(i(e))return{data:null,error:e};throw e}}))}list(e,t,s){return v(this,void 0,void 0,(function*(){try{const r=Object.assign(Object.assign(Object.assign({},m),t),{prefix:e||""});return{data:yield g(this.fetch,`${this.url}/object/list/${this.bucketId}`,r,{headers:this.headers},s),error:null}}catch(e){if(i(e))return{data:null,error:e};throw e}}))}encodeMetadata(e){return JSON.stringify(e)}toBase64(e){return"undefined"!=typeof Buffer?Buffer.from(e).toString("base64"):btoa(e)}_getFinalPath(e){return`${this.bucketId}/${e}`}_removeEmptyFolders(e){return e.replace(/^\/|\/$/g,"").replace(/\/+/g,"/")}transformOptsToQueryString(e){const t=[];return e.width&&t.push(`width=${e.width}`),e.height&&t.push(`height=${e.height}`),e.resize&&t.push(`resize=${e.resize}`),e.format&&t.push(`format=${e.format}`),e.quality&&t.push(`quality=${e.quality}`),t.join("&")}}const w={"X-Client-Info":"storage-js/2.7.0"};var k=function(e,t,s,r){return new(s||(s=Promise))((function(i,n){function o(e){try{c(r.next(e))}catch(e){n(e)}}function a(e){try{c(r.throw(e))}catch(e){n(e)}}function c(e){var t;e.done?i(e.value):(t=e.value,t instanceof s?t:new s((function(e){e(t)}))).then(o,a)}c((r=r.apply(e,t||[])).next())}))};class T{constructor(e,t={},s){this.url=e,this.headers=Object.assign(Object.assign({},w),t),this.fetch=a(s)}listBuckets(){return k(this,void 0,void 0,(function*(){try{return{data:yield p(this.fetch,`${this.url}/bucket`,{headers:this.headers}),error:null}}catch(e){if(i(e))return{data:null,error:e};throw e}}))}getBucket(e){return k(this,void 0,void 0,(function*(){try{return{data:yield p(this.fetch,`${this.url}/bucket/${e}`,{headers:this.headers}),error:null}}catch(e){if(i(e))return{data:null,error:e};throw e}}))}createBucket(e,t={public:!1}){return k(this,void 0,void 0,(function*(){try{return{data:yield g(this.fetch,`${this.url}/bucket`,{id:e,name:e,public:t.public,file_size_limit:t.fileSizeLimit,allowed_mime_types:t.allowedMimeTypes},{headers:this.headers}),error:null}}catch(e){if(i(e))return{data:null,error:e};throw e}}))}updateBucket(e,t){return k(this,void 0,void 0,(function*(){try{const s=yield function(e,t,s,r){return l(this,void 0,void 0,(function*(){return f(e,"PUT",t,r,undefined,s)}))}(this.fetch,`${this.url}/bucket/${e}`,{id:e,name:e,public:t.public,file_size_limit:t.fileSizeLimit,allowed_mime_types:t.allowedMimeTypes},{headers:this.headers});return{data:s,error:null}}catch(e){if(i(e))return{data:null,error:e};throw e}}))}emptyBucket(e){return k(this,void 0,void 0,(function*(){try{return{data:yield g(this.fetch,`${this.url}/bucket/${e}/empty`,{},{headers:this.headers}),error:null}}catch(e){if(i(e))return{data:null,error:e};throw e}}))}deleteBucket(e){return k(this,void 0,void 0,(function*(){try{return{data:yield y(this.fetch,`${this.url}/bucket/${e}`,{},{headers:this.headers}),error:null}}catch(e){if(i(e))return{data:null,error:e};throw e}}))}}class S extends T{constructor(e,t={},s){super(e,t,s)}from(e){return new b(this.url,this.headers,e,this.fetch)}}},787:function(e,t,s){var r=this&&this.__awaiter||function(e,t,s,r){return new(s||(s=Promise))((function(i,n){function o(e){try{c(r.next(e))}catch(e){n(e)}}function a(e){try{c(r.throw(e))}catch(e){n(e)}}function c(e){var t;e.done?i(e.value):(t=e.value,t instanceof s?t:new s((function(e){e(t)}))).then(o,a)}c((r=r.apply(e,t||[])).next())}))};Object.defineProperty(t,"__esModule",{value:!0});const i=s(227),n=s(279),o=s(932),a=s(623),c=s(985),l=s(720),h=s(793),u=s(689);t.default=class{constructor(e,t,s){var r,i,o;if(this.supabaseUrl=e,this.supabaseKey=t,!e)throw new Error("supabaseUrl is required.");if(!t)throw new Error("supabaseKey is required.");const a=(0,h.stripTrailingSlash)(e);this.realtimeUrl=`${a}/realtime/v1`.replace(/^http/i,"ws"),this.authUrl=`${a}/auth/v1`,this.storageUrl=`${a}/storage/v1`,this.functionsUrl=`${a}/functions/v1`;const u=`sb-${new URL(this.authUrl).hostname.split(".")[0]}-auth-token`,d={db:c.DEFAULT_DB_OPTIONS,realtime:c.DEFAULT_REALTIME_OPTIONS,auth:Object.assign(Object.assign({},c.DEFAULT_AUTH_OPTIONS),{storageKey:u}),global:c.DEFAULT_GLOBAL_OPTIONS},f=(0,h.applySettingDefaults)(null!=s?s:{},d);this.storageKey=null!==(r=f.auth.storageKey)&&void 0!==r?r:"",this.headers=null!==(i=f.global.headers)&&void 0!==i?i:{},f.accessToken?(this.accessToken=f.accessToken,this.auth=new Proxy({},{get:(e,t)=>{throw new Error(`@supabase/supabase-js: Supabase Client is configured with the accessToken option, accessing supabase.auth.${String(t)} is not possible`)}})):this.auth=this._initSupabaseAuthClient(null!==(o=f.auth)&&void 0!==o?o:{},this.headers,f.global.fetch),this.fetch=(0,l.fetchWithAuth)(t,this._getAccessToken.bind(this),f.global.fetch),this.realtime=this._initRealtimeClient(Object.assign({headers:this.headers},f.realtime)),this.rest=new n.PostgrestClient(`${a}/rest/v1`,{headers:this.headers,schema:f.db.schema,fetch:this.fetch}),f.accessToken||this._listenForAuthEvents()}get functions(){return new i.FunctionsClient(this.functionsUrl,{headers:this.headers,customFetch:this.fetch})}get storage(){return new a.StorageClient(this.storageUrl,this.headers,this.fetch)}from(e){return this.rest.from(e)}schema(e){return this.rest.schema(e)}rpc(e,t={},s={}){return this.rest.rpc(e,t,s)}channel(e,t={config:{}}){return this.realtime.channel(e,t)}getChannels(){return this.realtime.getChannels()}removeChannel(e){return this.realtime.removeChannel(e)}removeAllChannels(){return this.realtime.removeAllChannels()}_getAccessToken(){var e,t;return r(this,void 0,void 0,(function*(){if(this.accessToken)return yield this.accessToken();const{data:s}=yield this.auth.getSession();return null!==(t=null===(e=s.session)||void 0===e?void 0:e.access_token)&&void 0!==t?t:null}))}_initSupabaseAuthClient({autoRefreshToken:e,persistSession:t,detectSessionInUrl:s,storage:r,storageKey:i,flowType:n,lock:o,debug:a},c,l){var h;const d={Authorization:`Bearer ${this.supabaseKey}`,apikey:`${this.supabaseKey}`};return new u.SupabaseAuthClient({url:this.authUrl,headers:Object.assign(Object.assign({},d),c),storageKey:i,autoRefreshToken:e,persistSession:t,detectSessionInUrl:s,storage:r,flowType:n,lock:o,debug:a,fetch:l,hasCustomAuthorizationHeader:null!==(h="Authorization"in this.headers)&&void 0!==h&&h})}_initRealtimeClient(e){return new o.RealtimeClient(this.realtimeUrl,Object.assign(Object.assign({},e),{params:Object.assign({apikey:this.supabaseKey},null==e?void 0:e.params)}))}_listenForAuthEvents(){return this.auth.onAuthStateChange(((e,t)=>{this._handleTokenChanged(e,"CLIENT",null==t?void 0:t.access_token)}))}_handleTokenChanged(e,t,s){"TOKEN_REFRESHED"!==e&&"SIGNED_IN"!==e||this.changedAccessToken===s?"SIGNED_OUT"===e&&(this.realtime.setAuth(this.supabaseKey),"STORAGE"==t&&this.auth.signOut(),this.changedAccessToken=void 0):(this.realtime.setAuth(null!=s?s:null),this.changedAccessToken=s)}}},440:function(e,t,s){var r=this&&this.__createBinding||(Object.create?function(e,t,s,r){void 0===r&&(r=s);var i=Object.getOwnPropertyDescriptor(t,s);i&&!("get"in i?!t.__esModule:i.writable||i.configurable)||(i={enumerable:!0,get:function(){return t[s]}}),Object.defineProperty(e,r,i)}:function(e,t,s,r){void 0===r&&(r=s),e[r]=t[s]}),i=this&&this.__exportStar||function(e,t){for(var s in e)"default"===s||Object.prototype.hasOwnProperty.call(t,s)||r(t,e,s)},n=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.createClient=t.SupabaseClient=t.FunctionRegion=t.FunctionsError=t.FunctionsRelayError=t.FunctionsFetchError=t.FunctionsHttpError=void 0;const o=n(s(787));i(s(235),t);var a=s(227);Object.defineProperty(t,"FunctionsHttpError",{enumerable:!0,get:function(){return a.FunctionsHttpError}}),Object.defineProperty(t,"FunctionsFetchError",{enumerable:!0,get:function(){return a.FunctionsFetchError}}),Object.defineProperty(t,"FunctionsRelayError",{enumerable:!0,get:function(){return a.FunctionsRelayError}}),Object.defineProperty(t,"FunctionsError",{enumerable:!0,get:function(){return a.FunctionsError}}),Object.defineProperty(t,"FunctionRegion",{enumerable:!0,get:function(){return a.FunctionRegion}}),i(s(932),t);var c=s(787);Object.defineProperty(t,"SupabaseClient",{enumerable:!0,get:function(){return n(c).default}}),t.createClient=(e,t,s)=>new o.default(e,t,s)},689:(e,t,s)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.SupabaseAuthClient=void 0;const r=s(235);class i extends r.AuthClient{constructor(e){super(e)}}t.SupabaseAuthClient=i},985:(e,t,s)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.DEFAULT_REALTIME_OPTIONS=t.DEFAULT_AUTH_OPTIONS=t.DEFAULT_DB_OPTIONS=t.DEFAULT_GLOBAL_OPTIONS=t.DEFAULT_HEADERS=void 0;const r=s(560);let i="";i="undefined"!=typeof Deno?"deno":"undefined"!=typeof document?"web":"undefined"!=typeof navigator&&"ReactNative"===navigator.product?"react-native":"node",t.DEFAULT_HEADERS={"X-Client-Info":`supabase-js-${i}/${r.version}`},t.DEFAULT_GLOBAL_OPTIONS={headers:t.DEFAULT_HEADERS},t.DEFAULT_DB_OPTIONS={schema:"public"},t.DEFAULT_AUTH_OPTIONS={autoRefreshToken:!0,persistSession:!0,detectSessionInUrl:!0,flowType:"implicit"},t.DEFAULT_REALTIME_OPTIONS={}},720:function(e,t,s){var r=this&&this.__createBinding||(Object.create?function(e,t,s,r){void 0===r&&(r=s);var i=Object.getOwnPropertyDescriptor(t,s);i&&!("get"in i?!t.__esModule:i.writable||i.configurable)||(i={enumerable:!0,get:function(){return t[s]}}),Object.defineProperty(e,r,i)}:function(e,t,s,r){void 0===r&&(r=s),e[r]=t[s]}),i=this&&this.__setModuleDefault||(Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t}),n=this&&this.__importStar||function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var s in e)"default"!==s&&Object.prototype.hasOwnProperty.call(e,s)&&r(t,e,s);return i(t,e),t},o=this&&this.__awaiter||function(e,t,s,r){return new(s||(s=Promise))((function(i,n){function o(e){try{c(r.next(e))}catch(e){n(e)}}function a(e){try{c(r.throw(e))}catch(e){n(e)}}function c(e){var t;e.done?i(e.value):(t=e.value,t instanceof s?t:new s((function(e){e(t)}))).then(o,a)}c((r=r.apply(e,t||[])).next())}))};Object.defineProperty(t,"__esModule",{value:!0}),t.fetchWithAuth=t.resolveHeadersConstructor=t.resolveFetch=void 0;const a=n(s(907));t.resolveFetch=e=>{let t;return t=e||("undefined"==typeof fetch?a.default:fetch),(...e)=>t(...e)},t.resolveHeadersConstructor=()=>"undefined"==typeof Headers?a.Headers:Headers,t.fetchWithAuth=(e,s,r)=>{const i=(0,t.resolveFetch)(r),n=(0,t.resolveHeadersConstructor)();return(t,r)=>o(void 0,void 0,void 0,(function*(){var o;const a=null!==(o=yield s())&&void 0!==o?o:e;let c=new n(null==r?void 0:r.headers);return c.has("apikey")||c.set("apikey",e),c.has("Authorization")||c.set("Authorization",`Bearer ${a}`),i(t,Object.assign(Object.assign({},r),{headers:c}))}))}},793:function(e,t){var s=this&&this.__awaiter||function(e,t,s,r){return new(s||(s=Promise))((function(i,n){function o(e){try{c(r.next(e))}catch(e){n(e)}}function a(e){try{c(r.throw(e))}catch(e){n(e)}}function c(e){var t;e.done?i(e.value):(t=e.value,t instanceof s?t:new s((function(e){e(t)}))).then(o,a)}c((r=r.apply(e,t||[])).next())}))};Object.defineProperty(t,"__esModule",{value:!0}),t.applySettingDefaults=t.isBrowser=t.stripTrailingSlash=t.uuid=void 0,t.uuid=function(){return"xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g,(function(e){var t=16*Math.random()|0;return("x"==e?t:3&t|8).toString(16)}))},t.stripTrailingSlash=function(e){return e.replace(/\/$/,"")},t.isBrowser=()=>"undefined"!=typeof window,t.applySettingDefaults=function(e,t){const{db:r,auth:i,realtime:n,global:o}=e,{db:a,auth:c,realtime:l,global:h}=t,u={db:Object.assign(Object.assign({},a),r),auth:Object.assign(Object.assign({},c),i),realtime:Object.assign(Object.assign({},l),n),global:Object.assign(Object.assign({},h),o),accessToken:()=>s(this,void 0,void 0,(function*(){return""}))};return e.accessToken?u.accessToken=e.accessToken:delete u.accessToken,u}},560:(e,t)=>{Object.defineProperty(t,"__esModule",{value:!0}),t.version=void 0,t.version="2.45.4"}},n={};function o(e){var t=n[e];if(void 0!==t)return t.exports;var s=n[e]={exports:{}};return i[e].call(s.exports,s,s.exports,o),s.exports}return o.m=i,t=Object.getPrototypeOf?e=>Object.getPrototypeOf(e):e=>e.__proto__,o.t=function(s,r){if(1&r&&(s=this(s)),8&r)return s;if("object"==typeof s&&s){if(4&r&&s.__esModule)return s;if(16&r&&"function"==typeof s.then)return s}var i=Object.create(null);o.r(i);var n={};e=e||[null,t({}),t([]),t(t)];for(var a=2&r&&s;"object"==typeof a&&!~e.indexOf(a);a=t(a))Object.getOwnPropertyNames(a).forEach((e=>n[e]=()=>s[e]));return n.default=()=>s,o.d(i,n),i},o.d=(e,t)=>{for(var s in t)o.o(t,s)&&!o.o(e,s)&&Object.defineProperty(e,s,{enumerable:!0,get:t[s]})},o.f={},o.e=e=>Promise.all(Object.keys(o.f).reduce(((t,s)=>(o.f[s](e,t),t)),[])),o.u=e=>e+".supabase.js",o.g=function(){if("object"==typeof globalThis)return globalThis;try{return this||new Function("return this")()}catch(e){if("object"==typeof window)return window}}(),o.o=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),s={},r="supabase:",o.l=(e,t,i,n)=>{if(s[e])s[e].push(t);else{var a,c;if(void 0!==i)for(var l=document.getElementsByTagName("script"),h=0;h<l.length;h++){var u=l[h];if(u.getAttribute("src")==e||u.getAttribute("data-webpack")==r+i){a=u;break}}a||(c=!0,(a=document.createElement("script")).charset="utf-8",a.timeout=120,o.nc&&a.setAttribute("nonce",o.nc),a.setAttribute("data-webpack",r+i),a.src=e),s[e]=[t];var d=(t,r)=>{a.onerror=a.onload=null,clearTimeout(f);var i=s[e];if(delete s[e],a.parentNode&&a.parentNode.removeChild(a),i&&i.forEach((e=>e(r))),t)return t(r)},f=setTimeout(d.bind(null,void 0,{type:"timeout",target:a}),12e4);a.onerror=d.bind(null,a.onerror),a.onload=d.bind(null,a.onload),c&&document.head.appendChild(a)}},o.r=e=>{"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},(()=>{var e;o.g.importScripts&&(e=o.g.location+"");var t=o.g.document;if(!e&&t&&(t.currentScript&&"SCRIPT"===t.currentScript.tagName.toUpperCase()&&(e=t.currentScript.src),!e)){var s=t.getElementsByTagName("script");if(s.length)for(var r=s.length-1;r>-1&&(!e||!/^http(s?):/.test(e));)e=s[r--].src}if(!e)e="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js";e=e.replace(/#.*$/,"").replace(/\?.*$/,"").replace(/\/[^\/]+$/,"/"),o.p=e})(),(()=>{var e={792:0};o.f.j=(t,s)=>{var r=o.o(e,t)?e[t]:void 0;if(0!==r)if(r)s.push(r[2]);else{var i=new Promise(((s,i)=>r=e[t]=[s,i]));s.push(r[2]=i);var n=o.p+o.u(t),a=new Error;o.l(n,(s=>{if(o.o(e,t)&&(0!==(r=e[t])&&(e[t]=void 0),r)){var i=s&&("load"===s.type?"missing":s.type),n=s&&s.target&&s.target.src;a.message="Loading chunk "+t+" failed.\n("+i+": "+n+")",a.name="ChunkLoadError",a.type=i,a.request=n,r[1](a)}}),"chunk-"+t,t)}};var t=(t,s)=>{var r,i,[n,a,c]=s,l=0;if(n.some((t=>0!==e[t]))){for(r in a)o.o(a,r)&&(o.m[r]=a[r]);c&&c(o)}for(t&&t(s);l<n.length;l++)i=n[l],o.o(e,i)&&e[i]&&e[i][0](),e[i]=0},s=self.webpackChunksupabase=self.webpackChunksupabase||[];s.forEach(t.bind(null,0)),s.push=t.bind(null,s.push.bind(s))})(),o(440)})()));
;window.HIRA_PICS_URL="gamepics.js?v=7096d6fd1a"
window.HiraDress=(()=>{const SETS={salem:[2,0,2,1],salama:[3,1,3,0,3,2]}
const GREET=["pose-welcome","pose-raise","full"],PRAISE=["great","cheer","wink"],YAY=["pose-cheer","pose-thumb"]
let praise=0
const path=()=>(location.hash||location.pathname).split("?")[0]
const day=()=>{const d=new Date
return Math.floor((d-d.getTimezoneOffset()*6e4)/864e5)}
const num=s=>{let n=7
for(const c of String(s))n=n*31+c.charCodeAt(0)>>>0
return n}
const seed=()=>num(path())%60+day()
const dir=(who,s=seed())=>{const a=SETS[who],v=a[s%a.length]
return v?`art/wear/${who}${v}`:`art/${who}`}
const file=(f,tag,s)=>f==="great"?PRAISE[praise++%3]:f==="pose-welcome"&&!/\swidth=/.test(tag)?GREET[s%3]:f
const html=t=>{t=String(t)
if(!/art\/sal(em|ama)\//.test(t))return t
const s=seed()
return t.replace(/<ima?ge?\b[^>]*>/g,tag=>/class="uav"/.test(tag)?tag:tag.replace(/art\/(salem|salama)\/([a-z-]+)\.webp/,(m,w,f)=>`${dir(w,s)}/${file(f,tag,s)}.webp`))}
addEventListener("error",e=>{const i=e.target
if(!i||i.tagName!=="IMG")return
const u=i.getAttribute("src")||"",b=u.replace(/art\/wear\/(salem|salama)\d\//,"art/$1/")
if(b!==u)i.src=b},true)
return{html,dir,yay:()=>YAY[day()%2],face:(who,k)=>dir(who,num(k))}})()
window.HiraSix=function(){"use strict"
const V="4",C={},HJ="ARE1 ARE2 ARE3 ARE9 ARN11 ARN12 ARN2 ARN3 ARN4 ARN6 ARN7 ARN8 ARN9 SNN10 SNN11 SNN12 SNN5 SNN6 SNN7 SNN8 SNN9 SSE1 SSE10 SSE11 SSE12 SSE2 SSE3 SSE4 SSE5 SSE6 SSE7 SSE8 SSE9 SSN1 SSN10 SSN11 SSN12 SSN2 SSN3 SSN4 SSN5 SSN6 SSN7 SSN8 SSN9".split(" ")
const get=n=>C[n]=C[n]||fetch(`art/six/${n}.json?v=${V}`).then(r=>{if(!r.ok)throw new Error(n)
return r.json()}).catch(()=>{delete C[n]
return null})
const num=c=>{const m=/T(\d)-[A-Z]*(\d+)/.exec(c)||[0,9,0]
return+m[1]*100+ +m[2]},term=c=>(/^.*T\d/.exec(c)||[""])[0]
const near=code=>(a,b)=>{const n=num(code),d=c=>{const k=n-num(c)
return k>=0?k:50-k}
return d(a)-d(b)}
function spoken(t){t=String(t||"").replace(/\[\[|\]\]/g,"").replace(/[\p{Extended_Pictographic}\ufe0f\u200d]/gu,"").replace(/\s+/g," ").trim()
const p=t.replace(/[\u064b-\u0652\u0670]/g,""),w=/^اكتب جملة واحدة عن «([^»]+)»/.exec(p)
if(w)return`تحدّث عن «${w[1]}»: ماذا تعرف عنه؟ وما رأيك فيه؟`
if(/خارج الكتاب|جدول الكتاب|^(ارسم|لون|صمم|اكتب|أكتب|ابحث|املأ|أكمل|ارسمي)|^(draw|write|make|colou?r|search|complete)\b/i.test(p))return""
const q=t.replace(/\s*(Talk (to|with) your (classmates?|partner|friends?)|Discuss (this )?(with|in) your (classmates?|partner|friends?|groups?|class))\.?\s*$/i,"").replace(/ with your classmates/i,"").trim()
return/^[“"][^”"]+[”"]$/.test(q)?q+" Do you agree? Why?":q}async function load(l,subject,c){const code=l.code||"",u=l.units||{},y=u.year_group||0,N=u.track==="native",out={code,y}
if(y<1||y>12||!/^(native|non_native)$/.test(u.track||""))return null
const pre={arabic:"AR",social:"SS",sanaa:"SN"}[subject]
const job=Promise.all([subject==="islamic"?get(`is/${N?"N":"E"}${y}`):null,pre&&HJ.includes(`${pre}${N?"N":"E"}${y}`)?get(`hj/${pre}${N?"N":"E"}${y}`):null,get("bn"),get("mf")]).then(([is,hj,bn,mf])=>{if(is&&is.l[code]){const K=Object.keys(is.l).filter(k=>k!==code&&term(k)===term(code)).sort(near(code)),own=is.l[code]
const ev=own.e.map(i=>({i,own:1})).concat(K.flatMap(k=>is.l[k].e.map(i=>({i})))).filter(e=>is.i[e.i][6].length>=2)
if(ev.some(e=>e.own)&&ev.length>=3)out.dalil={I:is.i,ev}
const mw=own.m.map(m=>({m,own:1})).concat(K.flatMap(k=>is.l[k].m.map(m=>({m})))).filter(e=>is.i[e.m[3]][6].length>=2)
if(mw.some(e=>e.own)&&mw.length>=3)out.mawqif={I:is.i,mw}}if(hj&&hj[code]){const K=Object.keys(hj).filter(k=>k!==code&&term(k)===term(code)).sort(near(code)),R=hj[code].map(r=>({r,own:1})).concat(K.flatMap(k=>hj[k].map(r=>({r}))))
if(R.length>=3)out.claims=R}if(bn&&bn.l[code])out.bunna=bn.l[code].map(i=>bn.i[i])
if(mf&&mf.l[code])out.cases=mf.l[code].map(i=>mf.i[i])
const W=(c&&c.words||[]).filter(w=>w&&w[0]).map(w=>[String(w[0]).replace(/\[\[|\]\]/g,"").trim(),w[1]||""]).filter(w=>w[0].length<=26)
const sq=spoken(c&&c.think)
if(sq&&W.length>=3)out.mic={q:sq,W:W.slice(0,8),ar:subject==="arabic"||N}
return["dalil","mawqif","claims","bunna","cases","mic"].some(k=>out[k])?out:null}).catch(()=>null)
return Promise.race([job,new Promise(ok=>setTimeout(()=>ok(null),5e3))])}function cards(d,T){const L=[],n=d.dalil?Math.min(4,d.dalil.ev.length):d.claims?Math.min(4,d.claims.length):0
if(n)L.push(["hujja",T("حُجّة ودليل","Claim and proof"),d.dalil?T("أمامك فكرة، وأربعة نصوص. اختر النصّ الذي يدلّ عليها، ثمّ بيّن السبب.","Here is an idea and four texts. Choose the one that proves it, then explain why."):T("سمعت قولًا، فهل يؤيّده نصّ الدرس؟ جد السطر الذي يحسم الأمر، ثمّ احكم.","You hear a claim. Does the lesson text support it? Find the line that settles it, then judge."),T("الاستدلال والتعليل","Evidence and reasoning"),T(`${n} حجج`,`${n} arguments`)])
if(d.mawqif)L.push(["ayamq",T("آية وموقف","Verse and life"),T("افهم معنى الآية أو الحديث، ثمّ طبّقه في موقف من حياتك.","Understand a verse or hadith, then live by it in a real situation."),T("المعنى والتطبيق في الحياة","Meaning and life"),T("3 مواقف","3 situations")])
if(d.cases)L.push(["muhaqqiq",T("ملف المحقّق","The investigator"),T(`قضية جديدة: ${d.cases[0].t}. افحص أربعة مصادر، واستبعد ما لا ينفع، ثمّ اكتب استنتاجك.`,`New case: ${d.cases[0].t}. Check four sources, rule out what does not help, and reach a conclusion.`),T("البحث وتقويم المصادر","Research skills"),T("4 مصادر","4 sources")])
if(d.bunna)L.push(["bunna",T("البنّاء","The builder"),T("ابنِ فقرة كاملة: فكرة، وتفاصيل، وروابط، وختام، ثمّ أضف جملتك.","Build a full paragraph: idea, details, connectors and ending, then add your own sentence."),T("الكتابة الموسّعة","Extended writing"),T("5 مراحل","5 stages")])
if(d.mic)L.push(["mudhee",T("المذيع","The presenter"),d.mic.ar?T("الكاميرا جاهزة! أجب بصوتك بالفصحى في 40 ثانية، ثمّ استمع إلى نفسك وقيّم أداءك.","The studio is ready! Answer in Standard Arabic for 40 seconds, then listen and rate yourself."):T("","The studio is ready! Answer aloud for 40 seconds using three lesson words, then listen and rate yourself."),T("التحدّث بالفصحى","Speaking"),T("40 ثانية","40 seconds")])
return L}const LAMP=on=>`<svg class="sx-lamp ${on?"on":""}" viewBox="0 0 48 84" aria-hidden="true"><path class="k" d="M24 2a6 6 0 1 1-.1 0M24 14v7"/><path class="r" d="M12 29q12-13 24 0z"/><path class="g" d="M11 31h26l4 14-4 21H11L7 45z"/><path class="f" d="M24 36c6 8 7 11 7 15a7 7 0 0 1-14 0c0-4 1-7 7-15z"/><path class="r" d="M10 66h28l3 8H7z"/></svg>`
const IC={x:'<path d="M10 6h20l8 8v28H10z"/><path d="M30 6v9h8M16 22h16M16 28h16M16 34h10"/>',t:'<path d="M6 24h36"/><circle cx="13" cy="24" r="4"/><circle cx="25" cy="24" r="4"/><circle cx="37" cy="24" r="4"/><path d="M13 14v-4M25 38v-4M37 14v-4"/>',b:'<rect x="7" y="9" width="34" height="30" rx="3"/><path d="M7 18h34M7 28h34M23 9v30"/>',m:'<path d="M7 12l11-4 12 4 11-4v28l-11 4-12-4-11 4z"/><path d="M18 8v28M30 12v28"/>',q:'<path d="M24 12c-5-4-11-4-17-3v28c6-1 12-1 17 3 5-4 11-4 17-3V9c-6-1-12-1-17 3z"/><path d="M24 12v28"/>'}
const icon=k=>`<svg class="sx-ic" viewBox="0 0 48 48" aria-hidden="true">${IC[k]}</svg>`
const wear=who=>window.HiraWear?window.HiraWear(who):`art/${who}`
const pose=(who,p)=>`<img class="sx-kid" src="${wear(who)}/pose-${p}.webp" alt="" draggable="false">`
function bridge(n){const w=600/n
return`<div class="sx-bridge" aria-hidden="true"><svg viewBox="0 0 900 150" preserveAspectRatio="xMidYMax slice"><path class="w1" d="M0 118q38-14 75 0t75 0 75 0 75 0 75 0 75 0 75 0 75 0 75 0 75 0 75 0 75 0V150H0z"/><path class="w2" d="M0 130q38-10 75 0t75 0 75 0 75 0 75 0 75 0 75 0 75 0 75 0 75 0 75 0 75 0V150H0z"/><path class="rope" d="M150 62Q450 104 750 62M150 98Q450 118 750 98"/>${Array.from({length:n},(_,i)=>{const x=150+i*w,m=(x+w/2-450)/300,y=92+10*(1-m*m)
return`<rect class="pl" data-k="${i}" x="${x+2}" y="${y}" width="${w-4}" height="13" rx="4"/>`}).join("")}<path class="bank" d="M0 150V96q80-16 150-4v58zM900 150V96q-80-16-150-4v58z"/><path class="gr" d="M0 100V92q80-16 150-4v8q-70-12-150 4zM900 100V92q-80-16-150-4v8q70-12 150 4z"/></svg><img class="a" src="${wear("salem")}/head.webp" alt=""><img class="b" src="${wear("salama")}/head.webp" alt=""></div>`}const HOUSE=`<svg class="sx-house" viewBox="0 0 260 300" aria-hidden="true"><ellipse class="sand" cx="130" cy="284" rx="126" ry="14"/><g data-p="0"><path class="s2" d="M20 262h220v20H20z"/><path class="ln" d="M20 272h220M60 262v10M110 262v10M160 262v10M210 262v10M40 272v10M88 272v10M136 272v10M186 272v10"/></g><g data-p="1"><path class="s1" d="M30 172h200v90H30z"/><path class="ln" d="M30 202h200M30 232h200"/></g><g data-p="2"><path class="dr" d="M112 262v-46q18-22 36 0v46z"/><path class="wn" d="M52 206h34v30H52zM174 206h34v30h-34z"/><path class="ln2" d="M69 206v30M52 221h34M191 206v30M174 221h34M130 206v56"/></g><g data-p="3"><path class="s2" d="M22 156h216v18H22z"/><path class="s1" d="M26 146h16v10H26zM54 146h16v10H54zM190 146h16v10h-16zM218 146h16v10h-16z"/></g><g data-p="4"><path class="s1" d="M92 60h76v96H92z"/><path class="sh" d="M102 74h16v66h-16zM122 74h16v66h-16zM142 74h16v66h-16z"/><path class="s2" d="M86 48h88v13H86z"/><path class="pole" d="M130 48V12"/><path class="fl1" d="M130 12h44v9h-44z"/><path class="fl2" d="M130 21h44v9h-44z"/><path class="fl3" d="M130 30h44v9h-44z"/><path class="fl0" d="M130 12h12v27h-12z"/></g></svg>`
function play(k,d,X){const{root,T,en,hud,bindHud,finish,SND,esc,shuffle}=X,calm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches
const ar=s=>/[\u0600-\u06ff]/.test(s),missed=[]
const mu=s=>String(s).replace(/\u08f1/g,"ٞ")
let pts=0,max=0,box
const shell=(title,scene,cls)=>{root.innerHTML=`${hud(title)}<div class="gg sx ${cls}">${scene}<div class="sx-in"></div></div>`
bindHud()
return box=root.querySelector(".sx-in")}
const top=()=>{const b=root.querySelector(".gg")
if(b&&b.getBoundingClientRect().top<0)b.scrollIntoView({block:"start",behavior:calm?"auto":"smooth"})}
const say=(el,ok,h)=>{el.className="gg-fb "+(ok?"ok":"no")
el.innerHTML=h}
const btn=(host,t,fn)=>{const b=document.createElement("button")
b.type="button"
b.className="gg-go"
b.textContent=t
b.onclick=()=>{if(root.contains(b))fn(b)}
host.append(b)
b.focus({preventScroll:true})
const r=b.getBoundingClientRect()
if(r.bottom>innerHeight)b.scrollIntoView({block:"end",behavior:calm?"auto":"smooth"})
return b}
const pill=own=>`<small class="sx-pill ${own?"":"x"}">${own?T("من درسك","From your lesson"):T("من درس قريب","From a nearby lesson")}</small>`
const quote=(e,big)=>`<span class="${e[1]==="q"?"sx-q":"sx-h"} ${big?"big":""}" dir="rtl" lang="ar">${e[1]==="q"?`﴿${esc(mu(e[3]))}﴾`:`«${esc(e[3])}»`}</span>`
function choose(host,O,tries,fb,done){let t=0
const o=shuffle(O.map((v,i)=>[v,i]))
host.innerHTML=o.map(([v],i)=>`<button type="button" class="gg-opt" data-o="${i}" dir="auto">${v[0]}</button>`).join("")
host.querySelectorAll("button").forEach(b=>b.onclick=()=>{const v=o[+b.dataset.o][0],ok=!!v[1]
t++
b.disabled=true
b.classList.add(ok?"ok":"no")
SND.p(ok?"ok":"no")
if(!ok&&t<tries)return say(fb,false,`<b>${T("ليس هذا.","Not this one.")}</b>${v[2]?` <span dir="auto">${esc(v[2])}</span>`:` ${T("أعد القراءة وحاول مرّة أخرى.","Read again and try once more.")}`}`)
host.querySelectorAll("button").forEach(x=>{x.disabled=true
if(o[+x.dataset.o][0][1])x.classList.add("ok")
else if(x!==b)x.classList.add("dim")})
done(ok&&t===1,ok,v)})}function hujja(){const isl=!!d.dalil,src=isl?d.dalil.ev:d.claims,own=shuffle(src.filter(e=>e.own)).slice(0,4),R=own.concat(src.filter(e=>!e.own).slice(0,8).filter((_,i,A)=>A.length<=4||i<6)).slice(0,4),n=R.length
let i=0
max=n*3
const plank=[]
shell(T("حُجّة ودليل","Claim and proof"),bridge(n*2),"sx-hujja")
const step=g=>{plank.push(g)
const e=root.querySelector(`.sx-bridge [data-k="${plank.length-1}"]`)
if(e)e.classList.add(g?"in":"gap")
root.querySelector(".sx-bridge .a").style.setProperty("--p",plank.length/(n*2))}
const draw=()=>{const e=R[i],it=isl?d.dalil.I[e.i]:null,claim=isl?it[0]:e.r[0]
box.innerHTML=`<div class="sx-claim">${pose(i%2?"salama":"salem","welcome")}<div class="sx-say">${pill(e.own)}<h3 dir="auto">${esc(claim)}</h3></div></div>\n          <p class="sx-do" data-do>${isl?T("أيّ نصّ يدلّ على هذه الفكرة؟","Which text proves this idea?"):T("هل هذا صحيح؟ لا تتعجّل: المس أوّلًا السطر الذي يحسم الأمر.","Is it true? Take your time: first tap the line that settles it.")}</p>\n          <div class="sx-ev ${isl?"two":"lines"}"></div><div class="gg-fb" aria-live="polite"></div><div class="gg-why" hidden><h4></h4><div></div></div><div class="gg-fb" aria-live="polite" data-f2></div>`
const ev=box.querySelector(".sx-ev"),fb=box.querySelector(".gg-fb"),f2=box.querySelector("[data-f2]"),why=box.querySelector(".gg-why")
const O=isl?[[it,1]].concat(shuffle(it[6].slice(0,6)).slice(0,3).map(j=>[d.dalil.I[j],0])).map(([x,ok])=>[`${quote(x)}${x[4]?`<small dir="ltr">${esc(x[4])}</small>`:""}<em>${esc(x[2])}</em>`,ok,ok?"":T("هذا النصّ يتحدّث عن أمر آخر.","This text is about something else.")]):e.r[2].map((s,j)=>[esc(s),e.r[3].includes(j),T("هذا السطر صحيح، لكنّه لا يحسم هذا القول.","This line is true, but it does not settle the claim.")])
const solve=(first,ok)=>{const g=first?2:ok?1:0
pts+=g
step(g)
say(fb,ok,`<b>${first?T("دليل قويّ من أوّل محاولة.","Strong proof, first time."):ok?T("أحسنت، هذا هو الدليل.","Well done, that is the proof."):T("الدليل ملوّن بالأخضر. اقرأه مرّة أخرى.","The proof is marked in green. Read it again.")}</b>`)
if(!ok)missed.push({prompt:claim,solution:isl?(it[1]==="q"?`﴿${mu(it[3])}﴾`:it[3])+" — "+it[2]:e.r[2][e.r[3][0]]})
box.querySelector("[data-do]").hidden=true
why.hidden=false
const h=why.querySelector("h4"),w=why.querySelector("div")
if(isl){h.textContent=T("كيف يدلّ هذا النصّ على الفكرة؟","How does this text prove the idea?")
choose(w,[[esc(it[5]),1]].concat(shuffle(it[6].slice(0,6)).slice(0,2).map(j=>[esc(d.dalil.I[j][5]),0,T("هذا تعليل لنصّ آخر.","That explains a different text.")])),1,f2,end)}else{h.textContent=T("بعد أن قرأت الدليل، ما حكمك على القول؟","Now that you have the proof, what is your verdict?")
w.className="sx-two"
choose(w,[[T("النصّ يؤيّده","The text supports it"),!!e.r[1]],[T("النصّ يردّه","The text goes against it"),!e.r[1]]],1,f2,end)}if(why.getBoundingClientRect().bottom>innerHeight)why.scrollIntoView({block:"nearest",behavior:calm?"auto":"smooth"})}
const end=(first,ok)=>{pts+=ok?1:0
step(ok?1:0)
if(!ok&&!isl)missed.push({prompt:claim,solution:(e.r[1]?T("النصّ يؤيّده: ","Supported: "):T("النصّ يردّه: ","Not supported: "))+e.r[2][e.r[3][0]]})
say(f2,ok,`<b>${ok?T("حُجّتك مكتملة:","Your argument is complete:"):T("انظر كيف تُبنى الحُجّة:","See how the argument is built:")}</b><p class="sx-arg" dir="auto">${isl?esc(it[0])+" "+T("والدليل:","Proof:")+" "+esc(it[2])+(en?". ":"؛ ")+esc(it[5]):(e.r[1]?T("هذا القول صحيح؛ لأنّ النصّ يذكر:","This claim is right, because the text says:"):T("هذا القول غير صحيح؛ لأنّ النصّ يذكر:","This claim is not right, because the text says:"))+` «${esc(e.r[2][e.r[3][0]])}»`}</p>`)
btn(f2,i===n-1?T("النتيجة","Result"):T("القول التالي","Next claim"),()=>{i++
if(i<n){draw()
top()}else finish("hujja",pts,max,{title:T("حُجّة ودليل","Claim and proof"),sub:T("نقطتان للدليل من أوّل محاولة، ونقطة للحكم أو التعليل.","Two points for the proof first time, one for the reasoning."),missed})})}
choose(ev,O,2,fb,solve)}
draw()}function ayamq(){const I=d.mawqif.I,own=shuffle(d.mawqif.mw.filter(e=>e.own)).slice(0,3),R=own.concat(d.mawqif.mw.filter(e=>!e.own).slice(0,3)).slice(0,3),n=R.length
let i=0
max=n*3
shell(T("آية وموقف","Verse and life"),`<div class="sx-lamps" aria-hidden="true">${LAMP().repeat(n*2)}</div>`,"sx-ayamq")
let li=0
const light=ok=>{const l=root.querySelectorAll(".sx-lamps .sx-lamp")[li++]
if(l&&ok)l.classList.add("on")}
const draw=()=>{const{m,own}=R[i],e=I[m[3]]
box.innerHTML=`<div class="sx-text">${pill(own)}${quote(e,1)}${e[4]?`<p dir="ltr">${esc(e[4])}</p>`:""}<em>${esc(e[2])}</em></div><p class="sx-do" data-do>${e[1]==="q"?T("ما المعنى الذي ترشدنا إليه الآية؟","What does this verse teach us?"):T("ما المعنى الذي يرشدنا إليه الحديث؟","What does this hadith teach us?")}</p><div class="sx-list"></div><div class="gg-fb" aria-live="polite"></div><div class="sx-life" hidden></div>`
const list=box.querySelector(".sx-list"),fb=box.querySelector(".gg-fb"),life=box.querySelector(".sx-life")
choose(list,[[esc(e[0]),1]].concat(shuffle(e[6].slice(0,6)).slice(0,2).map(j=>[esc(I[j][0]),0,T("هذا معنى نصّ آخر.","That is the meaning of another text.")])),2,fb,(first,ok)=>{const g=first?2:ok?1:0
pts+=g
light(ok)
if(!ok)missed.push({prompt:e[1]==="q"?`﴿${mu(e[3])}﴾`:e[3],solution:e[0]})
say(fb,ok,`<b>${ok?T("فهمت المعنى.","You understood it."):T("المعنى الصحيح ملوّن بالأخضر.","The right meaning is marked in green.")}</b><p dir="auto">${esc(e[5])}</p>${e[7]?`<p dir="auto"><b>${T("سياق الحديث:","Context:")}</b> ${esc(e[7])}</p>`:""}`)
btn(fb,T("إلى الموقف","To the situation"),b=>{b.remove()
box.querySelector("[data-do]").hidden=true
life.hidden=false
life.innerHTML=`<div class="sx-claim">${pose(i%2?"salem":"salama","raise")}<div class="sx-say"><small class="sx-pill">${T("موقف من الحياة","A real situation")}</small><h3 dir="auto">${esc(m[0])}</h3></div></div><div class="sx-list"></div><div class="gg-fb" aria-live="polite"></div>`
const f=life.querySelector(".gg-fb")
choose(life.querySelector(".sx-list"),m[1].map(o=>[esc(o[0]),o[2],o[1]]),1,f,(_,ok2,v)=>{pts+=ok2?1:0
light(ok2)
const r=m[1].find(o=>o[2])
if(!ok2)missed.push({prompt:m[0],solution:r[0]})
say(f,ok2,`<b dir="auto">${esc(v[2]||"")}</b>${ok2?"":`<p dir="auto">${T("التصرّف الأحسن: ","The better choice: ")}${esc(r[0])}</p>`}<p class="sx-arg" dir="auto">${T("أحمل معي:","I take with me:")} ${esc(m[2])}</p>`)
btn(f,i===n-1?T("النتيجة","Result"):T("الموقف التالي","Next situation"),()=>{i++
if(i<n){draw()
top()}else finish("ayamq",pts,max,{title:T("آية وموقف","Verse and life"),sub:T("نقطتان لفهم المعنى من أوّل محاولة، ونقطة للتصرّف الأحسن.","Two points for the meaning first time, one for the best choice."),missed})})})
life.scrollIntoView({block:"nearest",behavior:calm?"auto":"smooth"})})})}
draw()}function bunna(){const L=d.bunna,sk="hiraBn."+d.code
let at=0
try{at=+(sessionStorage.getItem(sk)||0)
sessionStorage.setItem(sk,(at+1)%L.length)}catch(e){}const P=L[at%L.length],ue=en||P.en,U=(a,b)=>ue?b:a
let s=0,good=[],conn=[null,null],topic="",close="",mine=""
max=9
const NAMES=[U("الأساس: الفكرة","Base: the idea"),U("الجدران: التفاصيل","Walls: details"),U("الباب والنوافذ: الروابط","Door and windows: connectors"),U("السقف: الختام","Roof: the ending"),U("البارجيل والعلم: جملتك","Wind tower and flag: your sentence")]
shell(T("البنّاء","The builder"),"","sx-bunna")
if(ue)box.dir="ltr"
box.innerHTML=`<div class="sx-yard"><div class="sx-site">${HOUSE}<ol>${NAMES.map(t=>`<li>${t}</li>`).join("")}</ol></div><div class="sx-work"><h3 dir="auto">${esc(ue&&P.te?P.te:P.t)}</h3><p class="sx-para" dir="rtl" lang="ar"></p><p class="sx-do"></p><div class="sx-list"></div><div class="gg-fb" aria-live="polite"></div></div></div>`
const para=box.querySelector(".sx-para"),ask=box.querySelector(".sx-do"),list=box.querySelector(".sx-list"),fb=box.querySelector(".gg-fb")
const text=()=>{const D=P.D,sl=j=>conn[j]?/^[وف][َ]?$/.test(conn[j])?`<mark>${esc(conn[j]+D[j+1].split(" ")[0])}</mark> ${esc(D[j+1].split(" ").slice(1).join(" "))}`:`<mark>${esc(conn[j])}</mark> ${esc(D[j+1])}`:s===2&&good.length===3?`<u>${conn.indexOf(null)===j?"؟":"…"}</u> ${esc(D[j+1])}`:esc(D[j+1])
let h=topic?`<span>${esc(topic)}</span> `:""
if(good.length===3)h+=`<span>${esc(D[0])}</span>، ${sl(0)}، ${sl(1)}${/[؟!]$/.test(D[2])?"":"."} `
else h+=P.D.filter((_,j)=>good.includes(j)).map(t=>`<span>${esc(t)}</span>.`).join(" ")
const my=mine?`<span class="me">${esc(mine)}</span> `:""
h+=(P.k?my:"")+(close?`<span>${esc(close)}</span> `:"")+(P.k||!mine?"":`<br>${my}`)
para.innerHTML=h||`<i><bdi>${U("هنا تُبنى فقرتك.","Your paragraph grows here.")}</bdi></i>`}
const mark=()=>{box.querySelectorAll(".sx-house [data-p]").forEach((g,j)=>g.classList.toggle("in",j<s))
box.querySelectorAll(".sx-site li").forEach((l,j)=>{l.className=j<s?"ok":j===s?"now":""})}
const next=label=>btn(fb,label||U("المرحلة التالية","Next stage"),()=>{s++
go()})
const go=()=>{mark()
text()
fb.className="gg-fb"
fb.innerHTML=""
list.className="sx-list"
STAGE[s]()
const r=box.querySelector(".sx-work").getBoundingClientRect()
if(r.top<0)box.scrollIntoView({block:"start",behavior:calm?"auto":"smooth"})}
const one=(q,O,set,praise)=>{ask.textContent=q
choose(list,O.map((o,j)=>[esc(o[0]),j===0,o[1]]),2,fb,(first,ok)=>{pts+=first?1:0
if(!ok)missed.push({prompt:q,solution:O[0][0]})
set(O[0][0])
s++
mark()
s--
text()
SND.p("coin")
say(fb,ok,`<b>${ok?praise:U("الأنسب ملوّن بالأخضر.","The best choice is marked in green.")}</b>`)
next()})}
const STAGE=[()=>one(U("أيّ جملة تصلح بداية تعلن فكرة الفقرة؟","Which sentence opens the paragraph with its main idea?"),P.T,t=>{topic=t},U("أساس متين: عرف القارئ عمّ تتحدّث.","A solid base: the reader knows your topic.")),()=>{ask.textContent=U("اختر ثلاثة تفاصيل تخدم الفكرة.","Pick the three details that support the idea.")
let bad=0
const O=shuffle(P.D.map((t,j)=>[t,j]).concat(P.X.map(x=>[x[0],-1,x[1]])))
list.innerHTML=O.map((o,j)=>`<button type="button" class="gg-opt sx-brick" data-o="${j}" dir="auto">${esc(o[0])}</button>`).join("")
list.querySelectorAll("button").forEach(b=>b.onclick=()=>{const o=O[+b.dataset.o]
b.disabled=true
if(o[1]<0){bad++
b.classList.add("no")
SND.p("no")
missed.push({prompt:U("هل يخدم هذا التفصيل الفقرة؟ ","Does this detail fit? ")+o[0],solution:o[2]})
return say(fb,false,`<b>${U("هذه الطوبة ليست من بيتنا.","This brick is not from our house.")}</b> <span dir="auto">${esc(o[2])}</span>`)}good.push(o[1])
b.classList.add("ok")
SND.p("coin")
text()
if(good.length<3)return say(fb,true,`<b>${U("طوبة في مكانها.","A brick in place.")}</b>`)
pts+=Math.max(0,3-bad)
list.querySelectorAll("button").forEach(x=>{x.disabled=true})
s++
mark()
s--
say(fb,true,`<b>${U("ارتفعت الجدران، ورتّبنا لك التفاصيل.","The walls are up, and the details are in order.")}</b>`)
next()})},()=>{const j=conn.indexOf(null)
ask.textContent=U("اختر الرابط الذي يناسب مكان علامة الاستفهام.","Choose the connector that fits the question mark.")
list.className="sx-list row"
const O=P.L[j]
choose(list,O.map((o,q)=>[esc(o),q===0]),2,fb,(first,ok)=>{pts+=first?1:0
if(!ok)missed.push({prompt:P.D[j]+" … "+P.D[j+1],solution:O[0]})
conn[j]=O[0]
if(j){s++
mark()
s--}text()
say(fb,ok,`<b>${ok?U("رابط يصل المعنى بالمعنى.","This connector links the ideas."):U("الرابط المناسب ملوّن بالأخضر.","The right connector is marked in green.")}</b>`)
j?next():btn(fb,U("الرابط الثاني","Second connector"),go)})},()=>one(U("كيف نختم الفقرة؟","How should the paragraph end?"),P.C,t=>{close=t},U("سقف محكم: خُتمت الفكرة.","The roof is on: the idea is complete.")),()=>{ask.textContent=P.O[0]
const need=P.b===1?4:P.b===2?6:8
list.innerHTML=`<label class="sx-write"><span dir="rtl" lang="ar">${U("بداية تساعدك:","A starter:")} ${esc(P.O[1])}</span><textarea rows="3" dir="rtl" lang="ar" maxlength="400" placeholder="${U("اكتب جملتك هنا","Write your Arabic sentence here")}"></textarea></label><ul class="sx-check"><li data-c="0">${U(`${need} كلمات أو أكثر`,`${need} words or more`)}</li><li data-c="1">${U("تبدأ بداية واضحة وتنتهي بعلامة ترقيم","Ends with a punctuation mark")}</li><li data-c="2">${U("فيها رابط: لأنّ، لكنّ، ثمّ، لذلك، حين…","Has a connector: لأنّ، لكنّ، ثمّ، لذلك، حين…")}</li></ul>`
const ta=list.querySelector("textarea"),plain=v=>v.replace(/[\u064b-\u0652\u0670]/g,""),test=v=>{const p=plain(v).trim(),w=p.match(/[\u0621-\u064a]{2,}/g)||[]
return[new Set(w).size>=Math.min(need,w.length)&&w.length>=need,w.length>=2&&/[.!؟?…:»"]$/.test(p),/(^|\s)(و?لان|و?لأن\S*|و?لكن\S*|ثم|لذلك|حين\S*|عندما|بينما|لو|كي|ولهذا|كما|فقد|مع أن\S*|غير أن\S*|حتى|وبذلك|إذا|من أجل|إلى أن|لئلا|أن|ل[أت]\S{2,})(\s|$)/.test(p)]}
let c=[0,0,0]
const b=btn(fb,U("ضع جملتي في الفقرة","Add my sentence"),()=>{mine=ta.value.trim()
pts+=c[0]?2:0
ta.disabled=true
b.remove()
s=5
mark()
text()
ask.textContent=U("فقرتك مكتملة. اقرأها بصوت واضح مرّة واحدة.","Your paragraph is complete. Read it aloud once.")
list.innerHTML=""
SND.p("coin")
say(fb,true,`<b>${U("ارتفع العلم فوق البيت!","The flag is flying over your house!")}</b> ${U("جملتك من عندك، فراجعها مع معلّمك أو أحد أسرتك.","The last sentence is yours; check it with your teacher or family.")}`)
const cp=document.createElement("button")
cp.type="button"
cp.className="gg-ghost"
cp.textContent=U("انسخ الفقرة","Copy the paragraph")
cp.onclick=()=>{const v=para.innerText;(navigator.clipboard?navigator.clipboard.writeText(v):Promise.reject()).then(()=>{cp.textContent=U("نُسخت","Copied")},()=>{const r=document.createRange()
r.selectNodeContents(para)
const g=getSelection()
g.removeAllRanges()
g.addRange(r)
cp.textContent=U("حُدّد النصّ، فانسخه","Selected: copy it")})}
fb.append(cp)
btn(fb,T("النتيجة","Result"),()=>finish("bunna",pts,max,{title:T("البنّاء","The builder"),sub:T("نقطة لكلّ اختيار من أوّل محاولة، ونقطتان لجملتك.","One point for each choice first time, and two for your own sentence."),missed}))})
b.disabled=true
ta.oninput=()=>{c=test(ta.value)
list.querySelectorAll("[data-c]").forEach((l,j)=>l.classList.toggle("ok",!!c[j]))
b.disabled=!c[0]}
if(matchMedia("(min-width:821px)").matches)ta.focus({preventScroll:true})}]
go()}const X0=lo=>lo*20,Y0=la=>-Math.log(Math.tan(Math.PI/4+la*Math.PI/360))/(Math.PI/180)*20
function mapSvg(G,m){const[w,s,e,n]=m.v,x=X0(w),y=Y0(n),W=X0(e)-x,H=Y0(s)-y,u=W/340,P=(o,c)=>Object.values(o).map(v=>`<path class="${c}" d="${Array.isArray(v)?v[2]:v}"/>`).join("")
return`<svg class="sx-map" viewBox="${x} ${y} ${W} ${H}" role="img" aria-label="${esc(m.p.map(p=>p[2]).join("، "))}"><rect x="${x}" y="${y}" width="${W}" height="${H}" fill="#BFE3F8"/>${P(G.nb,"c")}${P(G.u,"e")}${m.p.map(([lo,la,t],j)=>`<circle cx="${X0(lo)}" cy="${Y0(la)}" r="${5*u}" stroke-width="${2*u}"/><text x="${X0(lo)}" y="${Y0(la)+(j?-12:20)*u}" font-size="${17*u}" stroke-width="${4*u}" text-anchor="middle">${esc(t)}</text>`).join("")}</svg>`}function muhaqqiq(){const Q=d.cases[Math.floor(Math.random()*d.cases.length)],S=shuffle(Q.s.map((s,j)=>({s,j}))),ue=en||Q.en,U=(a,b)=>ue?b:a
max=4+Q.a.length+2
let seen=0,G=null
shell(T("ملف المحقّق","The investigator"),"","sx-case")
box.innerHTML=`<p class="arc-sub">${T("نفتح الملفّ…","Opening the file…")}</p>`
const body=s=>s[0]==="x"?`<p dir="auto">${esc(s[2])}</p>`:s[0]==="q"?`<p class="sx-q" dir="rtl" lang="ar">﴿${esc(mu(s[2][0]))}﴾</p><em>${esc(s[2][1])}</em>`:s[0]==="m"?mapSvg(G,s[2]):s[0]==="b"?`<table dir="${ue?"ltr":"rtl"}"><thead><tr>${s[2][0].map(c=>`<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${s[2].slice(1).map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table>`:`<ol class="sx-time">${s[2].map(([a,b])=>`<li><b dir="auto">${esc(a)}</b><span>${esc(b)}</span></li>`).join("")}</ol>`
const NM={x:U("نصّ","Text"),b:U("جدول","Table"),t:U("خطّ زمنيّ","Timeline"),m:U("خريطة","Map"),q:U("آية","Verse")};(Q.s.some(s=>s[0]==="m")?fetch("art/mapj/geo.json?v=1").then(r=>r.json()):Promise.resolve(null)).then(g=>{G=g
if(root.contains(box))start()}).catch(()=>{if(root.contains(box))box.innerHTML=`<p class="arc-sub">${T("تعذّر فتح الملفّ. تحقّق من الاتصال، ثمّ حاول مرّة أخرى.","The file could not open. Check your connection and try again.")}</p>`})
const start=()=>{box.innerHTML=`<header class="sx-brief">${pose("salem","point")}<div><small class="sx-pill">${U("قضية","Case")}</small><h3 dir="auto">${esc(Q.t)}</h3><p dir="auto">${esc(Q.i)}</p><p class="sx-mainq" dir="auto">${esc(Q.q)}</p></div></header>\n          <p class="sx-do" data-do>${U("افتح كلّ مصدر واقرأه، ثمّ احكم: هل ينفع في حلّ القضية؟","Open each source, read it, then decide: does it help solve the case?")}</p>\n          <div class="sx-desk">${[0,1].map(col=>`<div>${S.map(({s},k)=>k%2!==col?"":`<article class="sx-src" data-s="${k}"><button type="button" class="sx-open">${icon(s[0])}<span><small>${NM[s[0]]}</small><b dir="auto">${esc(s[1])}</b></span></button><div class="sx-body" hidden>${body(s)}<div class="sx-judge"><button type="button" class="gg-ghost" data-v="1">${U("ينفعنا","It helps")}</button><button type="button" class="gg-ghost" data-v="0">${U("لا ينفعنا","It does not help")}</button></div><p class="sx-note" aria-live="polite" hidden></p></div></article>`).join("")}</div>`).join("")}</div><div class="gg-why" hidden></div>`
box.querySelectorAll(".sx-src").forEach(a=>{const{s}=S[+a.dataset.s],o=a.querySelector(".sx-open"),bd=a.querySelector(".sx-body"),note=a.querySelector(".sx-note")
o.onclick=()=>{bd.hidden=false
a.classList.add("open")
SND.p("flip")
o.setAttribute("aria-expanded","true")}
a.querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>{const ok=+b.dataset.v===s[3]
pts+=ok?1:0
seen++
SND.p(ok?"ok":"no")
a.classList.add(s[3]?"sx-yes":"sx-no")
a.querySelector(".sx-judge").remove()
note.hidden=false
note.className="sx-note "+(ok?"ok":"no")
note.innerHTML=`<b>${ok?U("حكم صحيح.","Good judgement."):s[3]?U("بل ينفعنا.","It does help."):U("بل لا ينفعنا هنا.","It does not help here.")}</b> <span dir="auto">${esc(s[4])}</span>`
if(!ok)missed.push({prompt:`${Q.q} — ${s[1]}`,solution:s[4]})
if(seen===S.length){box.querySelector("[data-do]").hidden=true
steps(0)}})})}
const steps=n=>{const w=box.querySelector(".gg-why")
w.hidden=false
w.innerHTML=`<h4 dir="auto"></h4><div></div><div class="gg-fb" aria-live="polite"></div>`
const h=w.querySelector("h4"),o=w.querySelector("div"),f=w.querySelector(".gg-fb")
const hot=ix=>box.querySelectorAll(".sx-src").forEach(a=>a.classList.toggle("hot",ix.includes(S[+a.dataset.s].j)))
if(n<Q.a.length){const a=Q.a[n]
h.textContent=a[0]
choose(o,a[1].map((t,k)=>[esc(t),k===0]),1,f,(_,ok)=>{pts+=ok?1:0
hot(a[2])
if(!ok)missed.push({prompt:a[0],solution:a[1][0]})
say(f,ok,`<b>${ok?U("استنتاج دقيق.","Careful thinking."):U("عُد إلى المصدر المظلّل.","Look at the highlighted source.")}</b> <span dir="auto">${esc(a[3])}</span>`)
btn(f,n===Q.a.length-1?U("إلى الاستنتاج","To the conclusion"):U("السؤال التالي","Next question"),()=>{hot([])
steps(n+1)})})}else if(n===Q.a.length){h.textContent=U("اجمع أدلّتك: ما أقوى استنتاج يجيب عن سؤال القضية؟","Join your evidence: which conclusion best answers the case question?")
choose(o,Q.e.map(e=>[esc(e[0]),e[1],e[2]]),2,f,(first,ok,v)=>{pts+=first?2:ok?1:0
const r=Q.e.find(e=>e[1])
if(!ok)missed.push({prompt:Q.q,solution:r[0]})
say(f,ok,`<b>${ok?U("أُغلقت القضية بدليل.","Case closed, with evidence."):U("الاستنتاج الأقوى ملوّن بالأخضر.","The strongest conclusion is marked in green.")}</b> <span dir="auto">${esc(r[2])}</span>`)
btn(f,U("السؤال المفتوح","The open question"),()=>steps(n+1))})}else{h.textContent=Q.o
o.innerHTML=`<label class="sx-write"><span>${U("المحقّق الجيّد يعرف ما ينقصه. اكتب سؤالك، ثمّ ابحث عن جوابه في كتاب أو موقع موثوق.","A good investigator knows what is missing. Write your question, then look for the answer in a trusted book or site.")}</span><textarea rows="2" maxlength="300" dir="auto"></textarea></label>`
btn(f,T("النتيجة","Result"),()=>finish("muhaqqiq",pts,max,{title:T("ملف المحقّق","The investigator"),sub:T("نقطة لكلّ مصدر تحكم عليه ولكلّ سؤال، ونقطتان للاستنتاج.","One point for each source and question, two for the conclusion."),missed}))
f.className="gg-fb"}w.scrollIntoView({block:"nearest",behavior:calm?"auto":"smooth"})}}function mudhee(){const M=d.mic,SEC=40,ue=en,words=M.W
let pick=[],who="salem",stream=null,rec=null,ctx=null,url=null,blob=null,secs=0,heard=false,tm=0,take=0,sent=false
max=5
shell(T("المذيع","The presenter"),"","sx-mic")
box.innerHTML=`<div class="sx-studio"><div class="sx-screen"><small class="sx-air">${T("خارج الهواء","Off air")}</small><p dir="auto">${esc(M.q)}</p><div class="sx-wds" dir="auto"></div></div><div class="sx-host">${pose(who,"welcome")}</div><div class="sx-tablet" aria-hidden="true"><i class="sx-micr"><svg viewBox="0 0 40 80"><rect x="11" y="3" width="18" height="34" rx="9"/><path d="M5 26v5a15 15 0 0 0 30 0v-5M20 46v22M9 70h22"/></svg></i><div class="sx-vu">${"<i></i>".repeat(15)}</div></div></div><div class="sx-panel"></div>`
const pan=box.querySelector(".sx-panel"),air=box.querySelector(".sx-air"),st=box.querySelector(".sx-studio"),vu=[...box.querySelectorAll(".sx-vu i")]
const free=()=>{clearInterval(tm)
if(stream)stream.getTracks().forEach(t=>t.stop())
stream=null
if(ctx)ctx.close().catch(()=>{})
ctx=null
vu.forEach(v=>{v.style.transform=""})}
const gone=new MutationObserver(()=>{if(!root.contains(box)){gone.disconnect()
if(rec&&rec.state!=="inactive"){rec.onstop=null
rec.stop()}free()
if(url)URL.revokeObjectURL(url)}})
gone.observe(root,{childList:true})
const wds=()=>{box.querySelector(".sx-wds").innerHTML=pick.map(i=>`<b>${esc(words[i][0])}</b>`).join("")}
const can=!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder)
const prep=()=>{air.textContent=T("خارج الهواء","Off air")
st.classList.remove("live")
st.querySelector(".sx-host").innerHTML=pose(who,"welcome")
pan.innerHTML=`<p class="sx-do">${T("اختر المذيع، ثمّ ثلاث كلمات ستستعملها في جوابك.","Choose the presenter, then three words you will use in your answer.")}</p><div class="sx-who" role="group" aria-label="${T("المذيع","Presenter")}"><button type="button" class="gg-ghost" data-w="salem" aria-pressed="${who==="salem"}">${T("سالم","Salem")}</button><button type="button" class="gg-ghost" data-w="salama" aria-pressed="${who==="salama"}">${T("سلامة","Salama")}</button></div>\n          <div class="gg-tray">${words.map((w,i)=>`<button type="button" class="gg-chip" data-i="${i}" aria-pressed="false"><b dir="auto">${esc(w[0])}</b>${w[1]?`<small dir="auto">${esc(w[1])}</small>`:""}</button>`).join("")}</div>\n          <ol class="sx-plan"><li>${T("أحيّي المشاهدين وأذكر الموضوع.","Greet the viewers and say the topic.")}</li><li>${T("أجيب عن السؤال بجمل كاملة، وأذكر سببًا أو مثالًا.","Answer in full sentences with a reason or an example.")}</li><li>${T("أختم بجملة تلخّص رأيي.","End with one sentence that sums up.")}</li></ol><div class="gg-fb" aria-live="polite"></div>`
pan.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{who=b.dataset.w
pan.querySelectorAll("[data-w]").forEach(x=>x.setAttribute("aria-pressed",x===b))
st.querySelector(".sx-host").innerHTML=pose(who,"welcome")
SND.p("tick")})
const f=pan.querySelector(".gg-fb")
if(!can)return say(f,false,`<b>${T("جهازك لا يتيح التسجيل من المتصفّح.","This device cannot record in the browser.")}</b> ${T("أجب بصوتك أمام زميلك أو أسرتك، والكلمات أمامك على الشاشة.","Answer aloud to a classmate or your family; the words stay on the screen.")}`)
const b=btn(f,T("إلى الهواء","Go on air"),()=>mic(b,f))
b.disabled=pick.length<3
const sync=()=>{pan.querySelectorAll("[data-i]").forEach(c=>c.setAttribute("aria-pressed",pick.includes(+c.dataset.i)))
wds()
b.disabled=pick.length<3}
sync()
pan.querySelectorAll("[data-i]").forEach(c=>c.onclick=()=>{const i=+c.dataset.i
if(pick.includes(i))pick=pick.filter(x=>x!==i)
else{if(pick.length===3)pick.shift()
pick.push(i)}SND.p("tick")
sync()})}
const mic=async(b,f)=>{b.disabled=true
try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){b.disabled=false
const p=document.createElement("p")
p.className="sx-err"
p.setAttribute("role","alert")
p.textContent=T("لم نصل إلى الميكروفون. اسمح به من إعدادات المتصفّح، ثمّ اضغط الزرّ مرّة أخرى.","We could not reach the microphone. Allow it in the browser settings, then press the button again.")
f.querySelectorAll(".sx-err").forEach(x=>x.remove())
f.append(p)
return}if(!root.contains(box))return free()
let c=3
pan.innerHTML=`<div class="sx-count" aria-live="assertive">${c}</div>`
SND.p("tick")
st.scrollIntoView({block:"start",behavior:calm?"auto":"smooth"})
tm=setInterval(()=>{c--
if(c>0){pan.querySelector(".sx-count").textContent=c
SND.p("tick")}else{clearInterval(tm)
onair()}},900)}
const onair=()=>{const ch=[],type=["audio/webm;codecs=opus","audio/mp4","audio/ogg"].find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t))
rec=new MediaRecorder(stream,type?{mimeType:type}:undefined)
rec.ondataavailable=e=>{if(e.data&&e.data.size)ch.push(e.data)}
rec.onstop=()=>{blob=new Blob(ch,{type:rec.mimeType||"audio/webm"})
if(url)URL.revokeObjectURL(url)
url=URL.createObjectURL(blob)
free()
take++
heard=false
sent=false
if(root.contains(box))after()}
st.classList.add("live")
air.textContent=T("على الهواء","On air")
st.querySelector(".sx-host").innerHTML=pose(who,"point")
pan.innerHTML=`<div class="sx-rec"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/><circle class="p" cx="60" cy="60" r="52" pathLength="100"/></svg><b role="timer">${SEC}</b></div><div class="gg-fb"></div>`
const t0=performance.now(),p=pan.querySelector(".p"),n=pan.querySelector(".sx-rec b")
const stop=()=>{if(rec&&rec.state!=="inactive"){secs=Math.min(SEC,Math.round((performance.now()-t0)/1e3))
clearInterval(tm)
rec.stop()}}
const b=btn(pan.querySelector(".gg-fb"),T("أنهيت كلامي","I have finished"),stop)
b.disabled=true
let an=null,buf
try{ctx=new(window.AudioContext||window.webkitAudioContext)
an=ctx.createAnalyser()
an.fftSize=64
ctx.createMediaStreamSource(stream).connect(an)
buf=new Uint8Array(an.frequencyBinCount)}catch(e){an=null}rec.start()
tm=setInterval(()=>{if(!root.contains(box))return
const s=(performance.now()-t0)/1e3
p.style.strokeDashoffset=100*Math.min(1,s/SEC)
n.textContent=Math.max(0,Math.ceil(SEC-s))
if(s>5)b.disabled=false
if(an){an.getByteFrequencyData(buf)
vu.forEach((v,i)=>{v.style.transform=`scaleY(${.12+buf[1+i]/290})`})}if(s>=SEC)stop()},100)}
const RUB=[[T("صوتي واضح ومسموع","My voice is clear"),0],[M.ar?T("تحدّثت بجمل كاملة بالفصحى","I used full Standard Arabic sentences"):T("","I used full sentences"),0],[T("ذكرت سببًا أو مثالًا","I gave a reason or an example"),0]]
const after=()=>{st.classList.remove("live")
air.textContent=T("انتهى البثّ","Recorded")
st.querySelector(".sx-host").innerHTML=pose(who,"thumb")
RUB.forEach(r=>{r[1]=0})
const used=new Set
pan.innerHTML=`<p class="sx-do">${T("استمع إلى نفسك كأنّك مشاهد، ثمّ قيّم بصدق.","Listen as if you were a viewer, then rate honestly.")}</p><audio controls src="${url}"></audio><div class="sx-rate">${RUB.map((r,i)=>`<div role="group" aria-label="${r[0]}"><span>${r[0]}</span><div>${[1,2,3].map(v=>`<button type="button" data-r="${i}" data-v="${v}" aria-label="${v} ${T("من","of")} 3">${LAMP()}</button>`).join("")}</div></div>`).join("")}</div><p class="sx-usedq">${T("المس كلّ كلمة سمعتها في تسجيلك:","Tap each word you hear in your recording:")}</p><div class="gg-tray">${pick.map(i=>`<button type="button" class="gg-chip" data-u="${i}" aria-pressed="false"><b dir="auto">${esc(words[i][0])}</b></button>`).join("")}</div><div class="gg-fb" aria-live="polite"></div>`
const f=pan.querySelector(".gg-fb"),au=pan.querySelector("audio")
f.innerHTML=`<p class="sx-tip"></p><div class="sx-acts"></div>`
const tip=f.querySelector(".sx-tip"),act=f.querySelector(".sx-acts")
const again=document.createElement("button")
again.type="button"
again.className="gg-ghost"
again.textContent=T("أسجّل مرّة أخرى","Record again")
again.onclick=()=>{au.pause()
prep()}
act.append(again)
if(X.send){const s=document.createElement("button")
s.type="button"
s.className="gg-ghost"
s.textContent=T("أرسل إلى معلّمي","Send to my teacher")
s.onclick=async()=>{if(sent)return
if(secs<10){tip.textContent=T("التسجيل قصير. تحدّث عشر ثوانٍ على الأقلّ لترسله.","The recording is short. Speak for at least ten seconds to send it.")
return}s.disabled=true
s.textContent=T("جارٍ الإرسال…","Sending…")
const ok=await X.send(blob,secs,[...used].map(i=>words[i][0])).catch(()=>false)
if(!root.contains(s))return
sent=ok
s.textContent=ok?T("وصل إلى معلّمك","Sent to your teacher"):T("تعذّر الإرسال، حاول مرّة أخرى","Could not send, try again")
s.disabled=ok}
act.append(s)}const done=btn(act,T("النتيجة","Result"),()=>{au.pause()
pts=(secs>=20?2:secs>=10?1:0)+(heard?1:0)+1+(used.size===3?1:0)
finish("mudhee",pts,max,{title:T("المذيع","The presenter"),sub:T("نقطتان للتحدّث 20 ثانية أو أكثر، ونقطة لكلّ من: الاستماع، والتقييم، واستعمال الكلمات الثلاث.","Two points for speaking 20 seconds or more, and one each for listening back, rating yourself and using the three words."),missed:[]})})
done.disabled=true
au.onended=()=>{heard=true}
au.ontimeupdate=()=>{if(au.currentTime>=Math.min(secs,12))heard=true}
const upd=()=>{const all=RUB.every(r=>r[1])
done.disabled=!all
if(all){const low=RUB.slice().sort((a,b)=>a[1]-b[1])[0]
tip.textContent=used.size<3?T("خطوتك التالية: استعمل الكلمات الثلاث كلّها في جوابك.","Next step: use all three words in your answer."):low[1]<3?T("خطوتك التالية: «","Next step: “")+low[0]+T("»، ثمّ سجّل مرّة أخرى إن أردت.","”. Record again if you like."):T("أداء تفخر به. جرّب سؤالًا آخر في درس آخر.","A performance to be proud of. Try another lesson next.")}}
pan.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>{const i=+b.dataset.r,v=+b.dataset.v
RUB[i][1]=v
pan.querySelectorAll(`[data-r="${i}"]`).forEach(x=>{x.querySelector(".sx-lamp").classList.toggle("on",+x.dataset.v<=v)
x.setAttribute("aria-pressed",+x.dataset.v===v)})
SND.p("coin")
upd()})
pan.querySelectorAll("[data-u]").forEach(b=>b.onclick=()=>{const i=+b.dataset.u
used.has(i)?used.delete(i):used.add(i)
b.setAttribute("aria-pressed",used.has(i))
SND.p("tick")
upd()})}
prep()}({hujja,ayamq,bunna,muhaqqiq,mudhee})[k]()}return{load,cards,play,spoken}}()
window.HiraExam=function(){"use strict"
const V="2",C={},F={igcse:"ig",gcse:"gc",alevel:"al",launch:"la"}
const get=n=>C[n]=C[n]||fetch(`art/examgame/${n}.json?v=${V}`).then(r=>{if(!r.ok)throw new Error(n)
return r.json()}).catch(()=>{delete C[n]
return null})
const SK={rd:["القراءة والاستنتاج","Reading and inference"],wr:["الكتابة والتحليل","Writing and analysis"],tr:["الترجمة","Translation"],gr:["القواعد","Grammar"],ls:["الاستماع","Listening"],sp:["المحادثة","Speaking"],mk:["التصحيح بالمعيار","Using the mark scheme"],er:["دقّة اللغة","Language accuracy"]}
async function load(l){const f=F[(l.units||{}).track],code=l.code||""
if(!f)return null
const job=get(f).then(D=>{if(!D||!D[code])return null
const K=Object.keys(D),i=K.indexOf(code),near=[]
for(let k=i-1;k>=0&&near.length<9;k--)near.push(...D[K[k]])
for(let k=i+1;k<K.length&&near.length<9;k++)near.push(...D[K[k]])
return{own:D[code],near:near.slice(0,9),en:f!=="ig",little:f==="la"}})
return Promise.race([job,new Promise(ok=>setTimeout(()=>ok(null),5e3))])}const card=d=>{const T=(a,b)=>d.en?b:a
return["exam",d.little?"Little reader":T("كن المصحّح","Be the examiner"),d.little?"Read a short sentence, choose its meaning, and join the letters.":T("إجابات طلاب بين يديك: ضع الدرجة بالمعيار، واختر الأقوى، وأصلح الخطأ.","Mark real-style answers with the mark scheme, pick the strongest one, and fix the mistake."),d.little?"Reading · beginners":T("مهارات الورقة","Exam skills"),T("5 مهامّ","5 tasks")]}
function play(d,X){const{root,hud,bindHud,finish,SND,esc,shuffle}=X,T=(a,b)=>d.en?b:a,calm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches
const R=shuffle(d.own.slice()).map(x=>({x,own:1})).concat(shuffle(d.near.slice()).slice(0,2).map(x=>({x}))),n=R.length,name=card(d)[1],missed=[],S={}
let i=0,pts=0,max=0
const ar=s=>/[\u0600-\u06ff]/.test(s)&&!/[A-Za-z]{2}/.test(s),dr=s=>ar(s)?'dir="rtl" lang="ar"':'dir="ltr"',fmt=s=>ar(s)?esc(s):esc(s).replace(/([\u0600-\u06ff\u0750-\u077f\u08a0-\u08ff\uFB50-\uFDFF\uFE70-\uFEFF]+(?:\s+[\u0600-\u06ff\u0750-\u077f\u08a0-\u08ff\uFB50-\uFDFF\uFE70-\uFEFF]+)*)/g,'<bdi dir="rtl" lang="ar">$1</bdi>'),bd=(s,tag,cls)=>`<${tag}${cls?` class="${cls}"`:""} ${dr(s)}>${fmt(s)}</${tag}>`
root.innerHTML=`${hud(name)}<div class="gg sx ex no-tr ${d.little?"ex-little":""}" dir="${d.en?"ltr":"rtl"}" lang="${d.en?"en":"ar"}"><div class="gg-top"><div class="gg-steps" aria-hidden="true">${"<i></i>".repeat(n)}</div><p class="gg-count"><bdi dir="ltr"><b data-i>1</b> / ${n}</bdi><span>${T("النقاط","Points")} <b data-p>0</b></span></p></div><div class="sx-in"></div></div>`
bindHud()
const box=root.querySelector(".sx-in"),st=root.querySelectorAll(".gg-steps i")
const add=(sk,got,of)=>{pts+=got
max+=of
const s=S[sk]=S[sk]||[0,0]
s[0]+=got
s[1]+=of
st[i].className=got===of?"won":got?"part":""
root.querySelector("[data-p]").textContent=pts}
const say=(el,ok,h)=>{el.className="gg-fb "+(ok?"ok":"no")
el.innerHTML=h}
const btn=(host,t,fn)=>{const b=document.createElement("button")
b.type="button"
b.className="gg-go"
b.textContent=t
b.onclick=()=>{if(root.contains(b))fn(b)}
host.append(b)
b.focus({preventScroll:true})
if(b.getBoundingClientRect().bottom>innerHeight)b.scrollIntoView({block:"end",behavior:calm?"auto":"smooth"})
return b}
const next=host=>btn(host,i===n-1?T("النتيجة","Result"):T("المهمّة التالية","Next task"),()=>{i++
if(i<n){draw()
const g=root.querySelector(".gg")
if(g.getBoundingClientRect().top<0)g.scrollIntoView({block:"start",behavior:calm?"auto":"smooth"})}else end()})
const head=(own,sk,t)=>`<div class="ex-head"><small class="sx-pill">${T(...SK[sk])}</small><small class="sx-pill x">${own?T("من درسك","From your lesson"):T("مراجعة من درس آخر","Review from another lesson")}</small></div>${t}`
const kid=()=>`<img class="sx-kid" src="${window.HiraDress.dir(i%2?"salama":"salem")}/pose-${d.little?"book":"point"}.webp" alt="" draggable="false">`
function choice({x,own}){const[,sk,pas,q,O]=x,o=shuffle(O.slice()),tries=d.little?2:1
let t=0
box.innerHTML=head(own,sk,`<div class="sx-claim">${kid()}<div class="sx-say">${pas?bd(pas,"p","ex-pas"):""}${bd(q,"h3")}</div></div>`)+`<div class="sx-list ${d.little?"row":""}">${o.map((v,k)=>`<button type="button" class="gg-opt" data-o="${k}" ${dr(v[0])}>${esc(v[0])}</button>`).join("")}</div><div class="gg-fb" aria-live="polite"></div>`
const fb=box.querySelector(".gg-fb"),B=box.querySelectorAll(".gg-opt")
B.forEach(b=>b.onclick=()=>{const v=o[+b.dataset.o],ok=!!v[1]
t++
b.disabled=true
b.classList.add(ok?"ok":"no")
SND.p(ok?"ok":"no")
if(!ok&&t<tries)return say(fb,false,`<b>${T("ليس هذا.","Not this one.")}</b> <span ${dr(v[2])}>${fmt(v[2])}</span> ${T("حاول مرّة أخرى.","Try again.")}`)
B.forEach(z=>{z.disabled=true
if(o[+z.dataset.o][1])z.classList.add("ok")
else if(z!==b)z.classList.add("dim")})
const g=O.find(z=>z[1])
add(sk,ok?t===1?2:1:0,2)
if(!ok)missed.push({prompt:(pas?pas+" ":"")+q,solution:g[0]})
const goodH=d.little?T("أحسنت!","Well done!"):T("اختيار دقيق.","Well chosen."),missH=d.little?T("محاولة قريبة.","Not quite."):T("ليس الأقوى.","Not the best one."),rightL=d.little?T("الإجابة الصحيحة:","Correct answer:"):T("الصواب بالأخضر:","The green one is right:")
say(fb,ok,ok?`<b>${goodH}</b><p ${dr(v[2])}>${fmt(v[2])}</p>`:`<b>${missH}</b><p ${dr(v[2])}>${fmt(v[2])}</p><p class="sx-arg" dir="${d.en?"ltr":"rtl"}">${rightL} <span ${dr(g[2])}>${fmt(g[2])}</span></p>`)
next(fb)})}function mark({x,own}){const[,mx,q,crit,A]=x,a=shuffle(A.slice()),g=a.map(()=>null)
box.innerHTML=head(own,"mk",`<div class="ex-paper">${bd(q,"h3")}<p class="ex-crit"><b>${T("المعيار","Mark scheme")} [${mx}]</b> <span ${dr(crit)}>${esc(crit)}</span></p></div>`)+`<p class="sx-do">${T("كم درجة تستحقّ كلّ إجابة؟","How many marks does each answer earn?")}</p><div class="ex-ans">${a.map((v,k)=>`<div class="ex-a" role="group" aria-label="${T("إجابة","Answer")} ${k+1}"><small>${T("الطالب","Student")} ${k+1}</small>${bd(v[0],"p")}<div class="ex-m" dir="ltr">${Array.from({length:mx+1},(_,m)=>`<button type="button" data-k="${k}" data-m="${m}" aria-pressed="false">${m}</button>`).join("")}</div><div class="ex-r" hidden></div></div>`).join("")}</div><div class="gg-fb" aria-live="polite"></div>`
const fb=box.querySelector(".gg-fb"),go=document.createElement("button")
go.type="button"
go.className="gg-go"
go.disabled=true
go.textContent=T("سلّم الدرجات","Submit the marks")
fb.before(go)
box.querySelectorAll("[data-m]").forEach(b=>b.onclick=()=>{const k=+b.dataset.k
g[k]=+b.dataset.m
box.querySelectorAll(`[data-k="${k}"]`).forEach(z=>z.setAttribute("aria-pressed",z===b))
go.disabled=g.includes(null)
SND.p("tick")})
go.onclick=()=>{go.remove()
let ok=0
box.querySelectorAll(".ex-a").forEach((c,k)=>{const v=a[k],hit=g[k]===v[1]
ok+=hit
c.classList.add(hit?"ok":"no")
c.querySelectorAll("[data-m]").forEach(b=>{b.disabled=true
if(+b.dataset.m===v[1])b.classList.add("right")})
const r=c.querySelector(".ex-r")
r.hidden=false
r.innerHTML=`<b class="ex-st">${v[1]}<i>/${mx}</i></b><span ${dr(v[2])}>${fmt(v[2])}</span>`
if(!hit)missed.push({prompt:`${q} «${v[0]}»`,solution:`${v[1]} / ${mx}: ${v[2]}`})})
add("mk",ok,a.length)
SND.p(ok===a.length?"ok":"no")
say(fb,ok===a.length,`<b>${ok===a.length?T("درجاتك مثل درجات المعيار.","Your marks match the mark scheme."):T(`أصبت في ${ok} من ${a.length}. اقرأ سبب كلّ درجة.`,`${ok} of ${a.length} match. Read the reason for each mark.`)}</b>`)
next(fb)}}function fix({x,own}){const[,pre,w,post,al,why]=x,W=pre.split(" ").filter(Boolean).map(v=>[v,0]).concat([[w,1]],post.split(" ").filter(Boolean).map(v=>[v,0])).filter(v=>v[0])
let t=0
box.innerHTML=head(own,"er",`<div class="sx-claim">${kid()}<div class="sx-say"><h3>${T("في الجملة خطأ واحد. المس الكلمة التي فيها الخطأ.","There is one mistake. Tap the word that is wrong.")}</h3></div></div>`)+`<p class="ex-sent" dir="rtl" lang="ar">${W.map((v,k)=>`<button type="button" data-w="${k}">${esc(v[0])}</button>`).join(" ")}</p><div class="gg-fb" aria-live="polite"></div><div class="gg-why" hidden><h4></h4><div class="sx-list row" dir="rtl" lang="ar"></div></div><div class="gg-fb" aria-live="polite" data-f2></div>`
const fb=box.querySelector(".gg-fb"),f2=box.querySelector("[data-f2]"),wh=box.querySelector(".gg-why"),B=box.querySelectorAll("[data-w]")
B.forEach(b=>b.onclick=()=>{const hit=W[+b.dataset.w][1]
t++
b.classList.add(hit?"hit":"miss")
b.disabled=true
SND.p(hit?"ok":"no")
if(!hit&&t<2)return say(fb,false,`<b>${T("هذه الكلمة سليمة.","This word is correct.")}</b> ${T("بقيت لك محاولة.","One more try.")}`)
B.forEach(z=>{z.disabled=true
if(W[+z.dataset.w][1])z.classList.add("hit")})
const g1=hit?t===1?2:1:0
fb.className="gg-fb"
fb.innerHTML=""
wh.hidden=false
wh.querySelector("h4").textContent=hit?T("وجدت الخطأ. ما الصواب؟","You found it. What should it be?"):T("الخطأ في الكلمة الملوّنة. ما الصواب؟","The mistake is in the coloured word. What should it be?")
const L=wh.querySelector(".sx-list"),o=shuffle(al.map((v,k)=>[v,!k]))
L.innerHTML=o.map((v,k)=>`<button type="button" class="gg-opt" data-o="${k}">${esc(v[0])}</button>`).join("")
L.querySelectorAll("button").forEach(c=>c.onclick=()=>{const ok=o[+c.dataset.o][1]
c.classList.add(ok?"ok":"no")
SND.p(ok?"ok":"no")
L.querySelectorAll("button").forEach(z=>{z.disabled=true
if(o[+z.dataset.o][1])z.classList.add("ok")})
add("er",g1+(ok?1:0),3)
const full=[pre,al[0],post].filter(Boolean).join(" ").replace(/ ([.،؟!])/g,"$1"),bad=B[W.findIndex(v=>v[1])]
bad.textContent=al[0]
bad.className="fixed"
if(!ok||!hit)missed.push({prompt:[pre,w,post].filter(Boolean).join(" ").replace(/ ([.،؟!])/g,"$1"),solution:full})
say(f2,ok,`<b>${ok?T("صحّحت الجملة.","Sentence fixed."):T("الصواب بالأخضر.","The right form is in green.")}</b><p ${dr(why)}>${fmt(why)}</p>`)
next(f2)})
if(wh.getBoundingClientRect().bottom>innerHeight)wh.scrollIntoView({block:"nearest",behavior:calm?"auto":"smooth"})})}const draw=()=>{st.forEach((s,k)=>{if(k===i)s.className="now"})
root.querySelector("[data-i]").textContent=i+1;({C:choice,M:mark,E:fix})[R[i].x[0]](R[i])}
const end=()=>finish("exam",pts,max,{title:name,missed,sub:`<span class="ex-rep" dir="${d.en?"ltr":"rtl"}">${Object.keys(S).map(k=>`<span><b>${T(...SK[k])}</b><i><u style="width:${100*S[k][0]/S[k][1]}%"></u></i><bdi dir="ltr">${S[k][0]} / ${S[k][1]}</bdi></span>`).join("")}</span>`})
draw()}return{load,card,play}}()
window.HiraEvidence=function(){"use strict"
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))
const CODES={"AR-Y10-N-T1-L08":"500540","AR-Y10-N-T1-L09":"e03820","AR-Y10-N-T1-L10":"e9a84b","AR-Y10-N-T3-L08":"d9cf6e","AR-Y10-N-T3-L09":"342141","AR-Y10-NN-T1-L02":"d8bf9e","AR-Y10-NN-T1-L04":"ada07f","AR-Y10-NN-T1-L05":"129c99","AR-Y10-NN-T1-L06":"707a60","AR-Y10-NN-T1-L07":"292f72","AR-Y10-NN-T1-L08":"b4ea04","AR-Y10-NN-T1-L09":"16f954","AR-Y10-NN-T2-L01":"103bdb","AR-Y10-NN-T2-L02":"7ee14d","AR-Y10-NN-T2-L03":"d94a80","AR-Y10-NN-T2-L04":"ffb4c7","AR-Y10-NN-T2-L05":"6053e3","AR-Y10-NN-T2-L06":"1d7226","AR-Y10-NN-T3-L01":"398107","AR-Y10-NN-T3-L02":"631618","AR-Y10-NN-T3-L03":"82cec6","AR-Y10-NN-T3-L04":"d8ac76","AR-Y10-NN-T3-L05":"d0d497","AR-Y10-NN-T3-L06":"d0ec6f","AR-Y11-N-T1-L08":"1da38e","AR-Y11-N-T1-L09":"b531c2","AR-Y11-N-T2-L09":"31c33b","AR-Y11-N-T2-L10":"c4d62a","AR-Y11-N-T3-L03":"50fa08","AR-Y11-N-T3-L04":"800a42","AR-Y12-N-T1-L10":"1086a7","AR-Y4-N-T1-L04":"b857b3","AR-Y4-N-T1-L12":"2e540b","AR-Y4-N-T2-L04":"b8e5df","AR-Y4-N-T2-L12":"fd60f7","AR-Y4-N-T3-L04":"7d7114","AR-Y4-N-T3-L12":"4c3e40","AR-Y4-NN-T1-L02":"d21504","AR-Y4-NN-T1-L03":"651239","AR-Y4-NN-T1-L04":"2ee3ac","AR-Y4-NN-T1-L05":"7f7cbf","AR-Y4-NN-T1-L06":"422f26","AR-Y4-NN-T1-L08":"ff5f0b","AR-Y4-NN-T1-L10":"7c6e64","AR-Y4-NN-T2-L02":"945b47","AR-Y4-NN-T2-L04":"f93265","AR-Y4-NN-T2-L05":"07c3f6","AR-Y4-NN-T2-L06":"4f2d40","AR-Y4-NN-T3-L01":"dc48ee","AR-Y4-NN-T3-L02":"084ca5","AR-Y4-NN-T3-L03":"fd45d8","AR-Y4-NN-T3-L04":"212032","AR-Y4-NN-T3-L05":"a205e9","AR-Y4-NN-T3-L06":"a01b0e","AR-Y5-N-T1-L04":"ba4d55","AR-Y5-N-T1-L12":"7d4a79","AR-Y5-N-T1-L20":"a0be0a","AR-Y5-N-T2-L04":"a0c182","AR-Y5-N-T2-L13":"dfcfb0","AR-Y5-N-T3-L04":"f05c69","AR-Y5-N-T3-L13":"0c4c82","AR-Y5-NN-T1-L01":"522629","AR-Y5-NN-T1-L02":"5c0fb4","AR-Y5-NN-T1-L03":"aa5f23","AR-Y5-NN-T1-L04":"071701","AR-Y5-NN-T1-L05":"db503e","AR-Y5-NN-T1-L06":"3a92d3","AR-Y5-NN-T1-L07":"3758bc","AR-Y5-NN-T1-L08":"bcca47","AR-Y5-NN-T1-L09":"ab80f1","AR-Y5-NN-T1-L10":"f921d9","AR-Y5-NN-T2-L01":"6ae274","AR-Y5-NN-T2-L02":"c58f4d","AR-Y5-NN-T2-L03":"04d79a","AR-Y5-NN-T2-L04":"b61645","AR-Y5-NN-T2-L05":"17bae2","AR-Y5-NN-T2-L06":"0de2a9","AR-Y5-NN-T3-L03":"1397a1","AR-Y5-NN-T3-L05":"9a0c43","AR-Y6-N-T1-L05":"435279","AR-Y6-N-T1-L06":"242a12","AR-Y6-N-T1-L14":"fb1a3c","AR-Y6-N-T1-L15":"4a0724","AR-Y6-N-T1-L22":"7d0619","AR-Y6-N-T2-L14":"6b6679","AR-Y6-N-T2-L16":"990f94","AR-Y6-N-T2-L17":"0f77b5","AR-Y6-N-T2-L24":"136d6a","AR-Y6-N-T2-L25":"a4f6ac","AR-Y6-N-T3-L02":"55e49c","AR-Y6-N-T3-L03":"c39c45","AR-Y6-NN-T1-L01":"a35a49","AR-Y6-NN-T1-L02":"1dea89","AR-Y6-NN-T1-L03":"c12e9b","AR-Y6-NN-T1-L04":"1ee0dd","AR-Y6-NN-T1-L05":"541fce","AR-Y6-NN-T1-L06":"b755aa","AR-Y6-NN-T1-L07":"105751","AR-Y6-NN-T1-L08":"c50b24","AR-Y6-NN-T1-L09":"946292","AR-Y6-NN-T1-L10":"b9602b","AR-Y6-NN-T2-L01":"e58f4d","AR-Y6-NN-T2-L02":"933cdf","AR-Y6-NN-T2-L03":"166b6b","AR-Y6-NN-T2-L04":"932a68","AR-Y6-NN-T2-L05":"1ff4d3","AR-Y6-NN-T2-L06":"aa339b","AR-Y6-NN-T3-L01":"c094d2","AR-Y6-NN-T3-L02":"f7ef55","AR-Y6-NN-T3-L03":"06d2ab","AR-Y6-NN-T3-L04":"0e40ae","AR-Y6-NN-T3-L06":"a4fc83","AR-Y7-N-T1-L04":"62b33c","AR-Y7-N-T1-L05":"cc675e","AR-Y7-N-T1-L11":"1db774","AR-Y7-N-T1-L12":"458580","AR-Y7-N-T1-L20":"e2646f","AR-Y7-N-T1-L21":"e6d3c3","AR-Y7-N-T2-L06":"88c367","AR-Y7-N-T2-L13":"b29b26","AR-Y7-N-T2-L14":"94a5da","AR-Y7-N-T3-L02":"d07ad4","AR-Y7-N-T3-L03":"06bbf8","AR-Y7-NN-T1-L01":"4e9925","AR-Y7-NN-T1-L02":"6260e6","AR-Y7-NN-T1-L03":"89c72d","AR-Y7-NN-T1-L04":"7ae698","AR-Y7-NN-T1-L05":"cb83a5","AR-Y7-NN-T1-L06":"a9f489","AR-Y7-NN-T1-L07":"b2290d","AR-Y7-NN-T1-L08":"2dc51f","AR-Y7-NN-T1-L09":"b15ab8","AR-Y7-NN-T1-L10":"2afe53","AR-Y7-NN-T2-L01":"5dd41a","AR-Y7-NN-T2-L02":"cc6a3e","AR-Y7-NN-T2-L03":"f24ddc","AR-Y7-NN-T2-L04":"f164c9","AR-Y7-NN-T2-L05":"180d76","AR-Y7-NN-T2-L06":"f471bf","AR-Y7-NN-T3-L01":"7b212e","AR-Y7-NN-T3-L02":"a7c75a","AR-Y7-NN-T3-L03":"afa75e","AR-Y7-NN-T3-L04":"c6f627","AR-Y7-NN-T3-L05":"bc8f82","AR-Y7-NN-T3-L06":"8a82d2","AR-Y8-N-T1-L06":"865a5e","AR-Y8-N-T1-L07":"bc41bd","AR-Y8-N-T1-L16":"33fc0f","AR-Y8-N-T1-L17":"e5983d","AR-Y8-N-T1-L25":"f2964f","AR-Y8-N-T1-L26":"e5874f","AR-Y8-N-T2-L05":"a26460","AR-Y8-N-T2-L12":"a9503c","AR-Y8-N-T2-L20":"370c04","AR-Y8-N-T3-L06":"5c37dd","AR-Y8-NN-T1-L01":"3cbd31","AR-Y8-NN-T1-L03":"3ed4ff","AR-Y8-NN-T1-L04":"54f5ad","AR-Y8-NN-T1-L05":"492211","AR-Y8-NN-T1-L07":"ffa3ce","AR-Y8-NN-T2-L01":"6f476f","AR-Y8-NN-T2-L02":"92dcd1","AR-Y8-NN-T2-L03":"7474c8","AR-Y8-NN-T2-L04":"7fb424","AR-Y8-NN-T2-L05":"07b61f","AR-Y8-NN-T2-L06":"578264","AR-Y8-NN-T3-L01":"30b309","AR-Y8-NN-T3-L04":"da9bc7","AR-Y8-NN-T3-L05":"73a28c","AR-Y8-NN-T3-L06":"d5e4eb","AR-Y9-N-T1-L09":"e0e31b","AR-Y9-N-T2-L09":"2d8e36","AR-Y9-N-T3-L02":"162ef9","AR-Y9-NN-T1-L01":"2be081","AR-Y9-NN-T1-L02":"36c1fb","AR-Y9-NN-T1-L03":"988e0b","AR-Y9-NN-T1-L04":"9fc034","AR-Y9-NN-T1-L05":"2280ba","AR-Y9-NN-T1-L06":"67104e","AR-Y9-NN-T2-L01":"4d25bf","AR-Y9-NN-T2-L03":"8e91ac","AR-Y9-NN-T2-L04":"0ff037","AR-Y9-NN-T3-L03":"400bbc","AR-Y9-NN-T3-L04":"e19536","AR-Y9-NN-T3-L05":"dc6892","AR-Y9-NN-T3-L06":"ed4d9d","SS-Y10-NN-T1-L01":"c90f81","SS-Y10-NN-T1-L02":"ae0652","SS-Y10-NN-T1-L03":"a7aa55","SS-Y10-NN-T1-L04":"f788a8","SS-Y10-NN-T1-L05":"48a091","SS-Y10-NN-T1-L06":"9bb65e","SS-Y10-NN-T1-L07":"4f91ed","SS-Y10-NN-T1-L08":"9a8bd3","SS-Y10-NN-T1-L09":"64453f","SS-Y10-NN-T1-L10":"115777","SS-Y10-NN-T1-L11":"882fb6","SS-Y10-NN-T1-L12":"0109c3","SS-Y10-NN-T1-L13":"32d9d5","SS-Y10-NN-T1-L14":"ff6780","SS-Y10-NN-T1-L15":"b0d12e","SS-Y10-NN-T1-L16":"b9497e","SS-Y10-NN-T1-L17":"2dda9e","SS-Y10-NN-T2-L01":"a4a576","SS-Y10-NN-T2-L02":"ce625d","SS-Y10-NN-T2-L03":"80d305","SS-Y10-NN-T2-L04":"fe7aa5","SS-Y10-NN-T2-L05":"d86cee","SS-Y10-NN-T2-L06":"aa1b97","SS-Y10-NN-T2-L07":"f97d51","SS-Y10-NN-T2-L08":"638d29","SS-Y10-NN-T2-L09":"a138d3","SS-Y10-NN-T2-L10":"cbde55","SS-Y10-NN-T2-L11":"f20fc6","SS-Y10-NN-T2-L12":"c7d03f","SS-Y10-NN-T2-L14":"1ef46a","SS-Y10-NN-T2-L15":"cca256","SS-Y10-NN-T2-L16":"81d9e3","SS-Y10-NN-T2-L17":"1d1622","SS-Y10-NN-T2-L18":"cbabaf","SS-Y10-NN-T3-L01":"17039e","SS-Y10-NN-T3-L02":"a3745f","SS-Y10-NN-T3-L03":"d46229","SS-Y10-NN-T3-L04":"d94ce7","SS-Y10-NN-T3-L05":"8c9c8b","SS-Y10-NN-T3-L06":"c4a64f","SS-Y10-NN-T3-L07":"0e33e3","SS-Y10-NN-T3-L08":"3177ab","SS-Y10-NN-T3-L09":"4d651a","SS-Y10-NN-T3-L10":"53de16","SS-Y10-NN-T3-L11":"e5f69e","SS-Y10-NN-T3-L12":"9d6c09","SS-Y10-NN-T3-L13":"76cdb7","SS-Y10-NN-T3-L14":"2ad28f","SS-Y10-NN-T3-L15":"53c732","SS-Y10-T1-L1":"614e07","SS-Y10-T1-L10":"0cbab2","SS-Y10-T1-L11":"09ee20","SS-Y10-T1-L12":"22b3f5","SS-Y10-T1-L13":"41fb49","SS-Y10-T1-L14":"38581b","SS-Y10-T1-L15":"174c16","SS-Y10-T1-L16":"1edc3b","SS-Y10-T1-L17":"9aea46","SS-Y10-T1-L18":"a6d2b8","SS-Y10-T1-L19":"e003a4","SS-Y10-T1-L2":"a73cfd","SS-Y10-T1-L20":"4e7836","SS-Y10-T1-L21":"46dfe6","SS-Y10-T1-L22":"557a60","SS-Y10-T1-L3":"101541","SS-Y10-T1-L4":"d19ac4","SS-Y10-T1-L5":"49a38c","SS-Y10-T1-L6":"0ecb47","SS-Y10-T1-L7":"e0d612","SS-Y10-T1-L8":"dcfc36","SS-Y10-T1-L9":"217a22","SS-Y10-T2-L1":"b051b8","SS-Y10-T2-L10":"75b317","SS-Y10-T2-L11":"cb092a","SS-Y10-T2-L12":"9583bb","SS-Y10-T2-L13":"4ff2d7","SS-Y10-T2-L14":"822f85","SS-Y10-T2-L2":"b7a39e","SS-Y10-T2-L3":"378342","SS-Y10-T2-L4":"59c027","SS-Y10-T2-L5":"81a283","SS-Y10-T2-L6":"d6438e","SS-Y10-T2-L7":"c12070","SS-Y10-T2-L8":"fff6a4","SS-Y10-T2-L9":"f8c354","SS-Y10-T3-L1":"766ecf","SS-Y10-T3-L10":"de4222","SS-Y10-T3-L11":"2c2c64","SS-Y10-T3-L12":"41ff0a","SS-Y10-T3-L13":"4d5b9c","SS-Y10-T3-L14":"24c214","SS-Y10-T3-L15":"c542a6","SS-Y10-T3-L16":"5e96f1","SS-Y10-T3-L17":"1b6d48","SS-Y10-T3-L18":"1b1a7d","SS-Y10-T3-L19":"598178","SS-Y10-T3-L2":"d7e0f1","SS-Y10-T3-L20":"4228a2","SS-Y10-T3-L3":"7b490e","SS-Y10-T3-L4":"089936","SS-Y10-T3-L5":"1b4ae9","SS-Y10-T3-L6":"827881","SS-Y10-T3-L7":"4d6fab","SS-Y10-T3-L8":"0dfca8","SS-Y10-T3-L9":"c12240","SS-Y11-NN-T1-L01":"222fb9","SS-Y11-NN-T1-L02":"185390","SS-Y11-NN-T1-L05":"67d2f3","SS-Y11-NN-T1-L06":"1bb3b6","SS-Y11-NN-T1-L07":"cee2a4","SS-Y11-NN-T1-L08":"18df9b","SS-Y11-NN-T1-L09":"b8d0b2","SS-Y11-NN-T1-L10":"c75ec1","SS-Y11-NN-T1-L11":"9ba056","SS-Y11-NN-T1-L12":"e58671","SS-Y11-NN-T1-L13":"0adfe4","SS-Y11-NN-T1-L14":"7747f0","SS-Y11-NN-T1-L15":"8ba672","SS-Y11-NN-T1-L16":"ad819f","SS-Y11-NN-T1-L17":"002bb6","SS-Y11-NN-T2-L01":"a0b177","SS-Y11-NN-T2-L02":"e9b426","SS-Y11-NN-T2-L03":"b3f6c1","SS-Y11-NN-T2-L04":"b6b3db","SS-Y11-NN-T2-L05":"913eab","SS-Y11-NN-T2-L06":"899e6e","SS-Y11-NN-T2-L07":"695a28","SS-Y11-NN-T2-L08":"3456b2","SS-Y11-NN-T2-L09":"f0b66d","SS-Y11-NN-T2-L10":"eefef1","SS-Y11-NN-T2-L11":"5c1be2","SS-Y11-NN-T2-L12":"622e50","SS-Y11-NN-T2-L13":"71dcb7","SS-Y11-NN-T2-L14":"f0812f","SS-Y11-NN-T2-L15":"fce3d8","SS-Y11-NN-T2-L16":"b13de7","SS-Y11-NN-T2-L17":"72bb25","SS-Y11-NN-T2-L18":"e50577","SS-Y11-NN-T2-L19":"b84052","SS-Y11-NN-T2-L20":"234c66","SS-Y11-NN-T3-L01":"c72020","SS-Y11-NN-T3-L02":"eb03dc","SS-Y11-NN-T3-L03":"bf6586","SS-Y11-NN-T3-L04":"29abda","SS-Y11-NN-T3-L05":"fbafbe","SS-Y11-NN-T3-L06":"d22238","SS-Y11-NN-T3-L07":"924f32","SS-Y11-NN-T3-L08":"9b4eb6","SS-Y11-NN-T3-L09":"af5d6d","SS-Y11-NN-T3-L10":"9d90c1","SS-Y11-NN-T3-L11":"808989","SS-Y11-NN-T3-L12":"0a17a3","SS-Y11-NN-T3-L13":"bfaf5f","SS-Y11-NN-T3-L14":"f5801f","SS-Y11-NN-T3-L15":"cfd2b8","SS-Y11-T1-L1":"bae813","SS-Y11-T1-L2":"d791dc","SS-Y11-T1-L3":"bcc495","SS-Y11-T1-L4":"f0dd56","SS-Y11-T1-L5":"c19222","SS-Y11-T1-L6":"a8e3cb","SS-Y11-T1-L7":"6ce419","SS-Y11-T1-L8":"50fdc6","SS-Y11-T2-L1":"b2cf71","SS-Y11-T2-L10":"2962c9","SS-Y11-T2-L11":"cead23","SS-Y11-T2-L12":"7a083f","SS-Y11-T2-L13":"fdf617","SS-Y11-T2-L14":"83d19f","SS-Y11-T2-L15":"7cd544","SS-Y11-T2-L2":"f2f0e0","SS-Y11-T2-L3":"8ac1f3","SS-Y11-T2-L4":"b6a829","SS-Y11-T2-L5":"999505","SS-Y11-T2-L6":"1a3520","SS-Y11-T2-L7":"3faeaa","SS-Y11-T2-L8":"ec4cbc","SS-Y11-T2-L9":"d19d60","SS-Y11-T3-L1":"269160","SS-Y11-T3-L10":"de1da5","SS-Y11-T3-L11":"204b99","SS-Y11-T3-L12":"828eb3","SS-Y11-T3-L13":"0f2c19","SS-Y11-T3-L14":"bdddc4","SS-Y11-T3-L15":"b200bc","SS-Y11-T3-L16":"a522b4","SS-Y11-T3-L17":"4de72d","SS-Y11-T3-L18":"0dd29f","SS-Y11-T3-L19":"af66a1","SS-Y11-T3-L2":"168680","SS-Y11-T3-L20":"430acf","SS-Y11-T3-L21":"48d071","SS-Y11-T3-L22":"16b677","SS-Y11-T3-L23":"82b225","SS-Y11-T3-L24":"e1c6c1","SS-Y11-T3-L25":"200394","SS-Y11-T3-L26":"90525d","SS-Y11-T3-L27":"bf5ab7","SS-Y11-T3-L28":"3e4cbe","SS-Y11-T3-L29":"8bd825","SS-Y11-T3-L3":"110f13","SS-Y11-T3-L30":"fd8258","SS-Y11-T3-L31":"9ca275","SS-Y11-T3-L32":"493812","SS-Y11-T3-L33":"7f60a5","SS-Y11-T3-L34":"3046f9","SS-Y11-T3-L4":"d9481e","SS-Y11-T3-L5":"f9a15c","SS-Y11-T3-L6":"6fa7ea","SS-Y11-T3-L7":"5674dd","SS-Y11-T3-L8":"ae8457","SS-Y11-T3-L9":"4f913e","SS-Y12-NN-T1-L01":"bb2a4a","SS-Y12-NN-T1-L02":"1ca3d3","SS-Y12-NN-T1-L03":"f5cc92","SS-Y12-NN-T1-L04":"825097","SS-Y12-NN-T1-L05":"01fea5","SS-Y12-NN-T1-L06":"c8cae9","SS-Y12-NN-T1-L07":"a147e5","SS-Y12-NN-T1-L08":"b2c7e1","SS-Y12-NN-T1-L09":"6c732c","SS-Y12-NN-T1-L10":"e8c533","SS-Y12-NN-T1-L11":"b767b5","SS-Y12-NN-T1-L12":"f32257","SS-Y12-NN-T1-L13":"b73380","SS-Y12-NN-T1-L14":"9d6861","SS-Y12-NN-T1-L15":"4f2cb6","SS-Y12-NN-T1-L16":"6ef1e7","SS-Y12-NN-T1-L17":"461dae","SS-Y12-NN-T1-L18":"4ee6b8","SS-Y12-NN-T2-L04":"6e708f","SS-Y12-NN-T2-L06":"56bc3b","SS-Y12-NN-T2-L07":"6d7b37","SS-Y12-NN-T2-L08":"4eff44","SS-Y12-NN-T2-L09":"8afbbe","SS-Y12-NN-T3-L03":"af72ad","SS-Y12-NN-T3-L04":"dbffd2","SS-Y12-NN-T3-L06":"74735c","SS-Y12-NN-T3-L07":"5dad60","SS-Y12-NN-T3-L08":"1aa62d","SS-Y12-NN-T3-L10":"ec087f","SS-Y12-NN-T3-L11":"d77686","SS-Y12-NN-T3-L12":"8ba73f","SS-Y12-T1-L1":"e21615","SS-Y12-T1-L10":"a4082d","SS-Y12-T1-L11":"af1f9b","SS-Y12-T1-L12":"d09cef","SS-Y12-T1-L13":"0dcd32","SS-Y12-T1-L131":"edf949","SS-Y12-T1-L14":"5c13f5","SS-Y12-T1-L15":"4ef9f7","SS-Y12-T1-L16":"dd1d06","SS-Y12-T1-L17":"2a07a6","SS-Y12-T1-L18":"5f0dce","SS-Y12-T1-L19":"c25327","SS-Y12-T1-L2":"f7eadd","SS-Y12-T1-L3":"8226b2","SS-Y12-T1-L4":"7d2556","SS-Y12-T1-L5":"8b7329","SS-Y12-T1-L6":"448f9b","SS-Y12-T1-L7":"005c8f","SS-Y12-T1-L8":"64895b","SS-Y12-T1-L9":"384744","SS-Y12-T2-L1":"a08ccd","SS-Y12-T2-L2":"8c864e","SS-Y12-T2-L3":"104f8d","SS-Y12-T2-L4":"f440b9","SS-Y12-T2-L5":"6f95a2","SS-Y12-T2-L6":"3370d3","SS-Y12-T2-L7":"315125","SS-Y12-T3-L1":"1f428c","SS-Y12-T3-L10":"c5f1e5","SS-Y12-T3-L11":"4bc218","SS-Y12-T3-L2":"683ade","SS-Y12-T3-L3":"ac30ef","SS-Y12-T3-L4":"211699","SS-Y12-T3-L5":"f995a5","SS-Y12-T3-L6":"23d089","SS-Y12-T3-L7":"6836b9","SS-Y12-T3-L8":"a20b2b","SS-Y12-T3-L9":"be589a","SS-Y4-NN-T1-L01":"1ace71","SS-Y4-NN-T1-L02":"3a4240","SS-Y4-NN-T1-L03":"2fd69f","SS-Y4-NN-T1-L04":"0a7acf","SS-Y4-NN-T1-L05":"9569bc","SS-Y4-NN-T1-L06":"535464","SS-Y4-NN-T1-L07":"4bfcfe","SS-Y4-NN-T1-L08":"c6fc1f","SS-Y4-NN-T1-L09":"240470","SS-Y4-NN-T1-L10":"229cdc","SS-Y4-NN-T1-L11":"7803f1","SS-Y4-NN-T1-L12":"ee7ed5","SS-Y4-NN-T1-L13":"685ce7","SS-Y4-NN-T1-L14":"27d5b8","SS-Y4-NN-T1-L15":"850ef5","SS-Y4-NN-T1-L16":"e857da","SS-Y4-NN-T2-L01":"db41e9","SS-Y4-NN-T2-L02":"c31891","SS-Y4-NN-T2-L03":"35c7a4","SS-Y4-NN-T2-L04":"b0f333","SS-Y4-NN-T2-L05":"571d62","SS-Y4-NN-T2-L06":"e5d35a","SS-Y4-NN-T2-L07":"a76573","SS-Y4-NN-T2-L08":"d0b0c0","SS-Y4-NN-T2-L09":"a9e385","SS-Y4-NN-T2-L10":"b71756","SS-Y4-NN-T2-L11":"2c672a","SS-Y4-NN-T2-L12":"a59b87","SS-Y4-NN-T2-L13":"2fd89f","SS-Y4-NN-T2-L14":"fb43a5","SS-Y4-NN-T2-L15":"e0140b","SS-Y4-NN-T3-L01":"b618a7","SS-Y4-NN-T3-L02":"636547","SS-Y4-NN-T3-L03":"29cac5","SS-Y4-NN-T3-L04":"d83aa0","SS-Y4-NN-T3-L05":"dc8d62","SS-Y4-NN-T3-L06":"b3d4e5","SS-Y4-NN-T3-L07":"29994e","SS-Y4-NN-T3-L08":"66053b","SS-Y4-T1-L01":"aa9958","SS-Y4-T1-L02":"2787f3","SS-Y4-T1-L03":"54576d","SS-Y4-T1-L04":"56323b","SS-Y4-T1-L05":"77b57d","SS-Y4-T1-L06":"9670dd","SS-Y4-T1-L07":"be8635","SS-Y4-T1-L08":"a36029","SS-Y4-T1-L09":"c3dd23","SS-Y4-T1-L10":"256d9b","SS-Y4-T1-L11":"ac9fff","SS-Y4-T1-L12":"3be4a2","SS-Y4-T1-L13":"338740","SS-Y4-T1-L14":"f1bbd0","SS-Y4-T1-L15":"38171e","SS-Y4-T1-L16":"a0f440","SS-Y4-T1-L17":"1c7c65","SS-Y4-T1-L18":"26034b","SS-Y4-T1-L19":"9646d2","SS-Y4-T1-L20":"ecb250","SS-Y4-T1-L21":"101d58","SS-Y4-T1-L22":"e74640","SS-Y4-T1-L23":"4d5886","SS-Y4-T1-L24":"45b83c","SS-Y4-T1-L25":"457cf6","SS-Y4-T1-L26":"ed2a0f","SS-Y4-T1-L27":"3c9d06","SS-Y4-T2-L01":"a94767","SS-Y4-T2-L02":"e6c401","SS-Y4-T2-L03":"a677e6","SS-Y4-T2-L04":"398b7f","SS-Y4-T2-L05":"931eb3","SS-Y4-T2-L06":"b7e4bf","SS-Y4-T2-L07":"5d7d86","SS-Y4-T2-L08":"5af3ff","SS-Y4-T2-L09":"8c30fd","SS-Y4-T2-L10":"1d4422","SS-Y4-T2-L11":"3d956e","SS-Y4-T2-L12":"212ffe","SS-Y4-T2-L13":"8f5ff9","SS-Y4-T2-L14":"4424a3","SS-Y4-T2-L15":"f14c23","SS-Y4-T2-L16":"6a261e","SS-Y4-T2-L17":"022206","SS-Y4-T2-L18":"2ddcfd","SS-Y4-T2-L19":"e3a5eb","SS-Y4-T3-L01":"f6f20a","SS-Y4-T3-L02":"f9891d","SS-Y4-T3-L03":"d79690","SS-Y4-T3-L04":"7ce2b5","SS-Y4-T3-L05":"c28e97","SS-Y4-T3-L06":"1be517","SS-Y4-T3-L07":"b57751","SS-Y4-T3-L08":"9d72d5","SS-Y4-T3-L09":"14728c","SS-Y4-T3-L10":"40e219","SS-Y4-T3-L11":"38ad75","SS-Y4-T3-L12":"624b52","SS-Y4-T3-L13":"36accc","SS-Y4-T3-L14":"26ec8f","SS-Y4-T3-L15":"73189c","SS-Y4-T3-L16":"ffee10","SS-Y4-T3-L17":"36f8a9","SS-Y4-T3-L18":"56478d","SS-Y5-NN-T1-L01":"ab219d","SS-Y5-NN-T1-L02":"cc9644","SS-Y5-NN-T1-L03":"5f9745","SS-Y5-NN-T1-L04":"54e213","SS-Y5-NN-T1-L05":"e9cc82","SS-Y5-NN-T1-L06":"10050d","SS-Y5-NN-T1-L07":"c9d6b7","SS-Y5-NN-T1-L08":"034a0a","SS-Y5-NN-T1-L09":"faa329","SS-Y5-NN-T1-L10":"b982fc","SS-Y5-NN-T1-L11":"7efd20","SS-Y5-NN-T1-L12":"0c423a","SS-Y5-NN-T1-L13":"5b8ceb","SS-Y5-NN-T1-L14":"add73c","SS-Y5-NN-T1-L15":"18ff93","SS-Y5-NN-T2-L01":"03d86f","SS-Y5-NN-T2-L02":"e02227","SS-Y5-NN-T2-L03":"b7134e","SS-Y5-NN-T2-L04":"868b86","SS-Y5-NN-T2-L05":"cfa668","SS-Y5-NN-T2-L06":"1437b6","SS-Y5-NN-T2-L07":"f3ec50","SS-Y5-NN-T2-L08":"2ca81a","SS-Y5-NN-T2-L09":"b00c23","SS-Y5-NN-T2-L10":"c947f9","SS-Y5-NN-T2-L11":"638215","SS-Y5-NN-T2-L12":"31c767","SS-Y5-NN-T2-L13":"1fb363","SS-Y5-NN-T2-L14":"ca6a11","SS-Y5-NN-T2-L15":"258484","SS-Y5-NN-T2-L16":"614e1a","SS-Y5-NN-T2-L17":"ac7bf9","SS-Y5-NN-T3-L01":"0ab880","SS-Y5-NN-T3-L02":"d67879","SS-Y5-NN-T3-L03":"20bf76","SS-Y5-NN-T3-L04":"8594d7","SS-Y5-NN-T3-L05":"59edd3","SS-Y5-NN-T3-L06":"f794c4","SS-Y5-NN-T3-L07":"3ea2ca","SS-Y5-T1-L01":"6e04f1","SS-Y5-T1-L02":"1969bd","SS-Y5-T1-L03":"f653f8","SS-Y5-T1-L04":"0185ae","SS-Y5-T1-L05":"15aeed","SS-Y5-T1-L06":"ac45ef","SS-Y5-T1-L07":"a23534","SS-Y5-T1-L08":"0e8127","SS-Y5-T1-L09":"d966a4","SS-Y5-T1-L10":"40173c","SS-Y5-T1-L11":"168a0b","SS-Y5-T1-L12":"12faed","SS-Y5-T1-L13":"1cd207","SS-Y5-T1-L14":"22ddf0","SS-Y5-T1-L15":"67ee4d","SS-Y5-T1-L16":"c06dd5","SS-Y5-T1-L17":"fc4715","SS-Y5-T1-L18":"7c4691","SS-Y5-T1-L19":"133b6c","SS-Y5-T1-L20":"7d0228","SS-Y5-T1-L21":"aada1a","SS-Y5-T1-L22":"734fa9","SS-Y5-T2-L01":"488042","SS-Y5-T2-L02":"8d9acf","SS-Y5-T2-L03":"592653","SS-Y5-T2-L04":"09d7a6","SS-Y5-T2-L05":"089cf4","SS-Y5-T2-L06":"9937ff","SS-Y5-T2-L07":"8f82ed","SS-Y5-T2-L08":"fd3c90","SS-Y5-T2-L09":"d4a7eb","SS-Y5-T3-L01":"2fb6a0","SS-Y5-T3-L02":"0523f4","SS-Y5-T3-L03":"3bb3d8","SS-Y5-T3-L04":"b14d0b","SS-Y5-T3-L05":"3e0ea3","SS-Y5-T3-L06":"f1909b","SS-Y5-T3-L07":"42ff64","SS-Y6-NN-T1-L01":"3da724","SS-Y6-NN-T1-L02":"98a52d","SS-Y6-NN-T1-L03":"3d17a6","SS-Y6-NN-T1-L04":"29c6c2","SS-Y6-NN-T1-L05":"f2cafc","SS-Y6-NN-T1-L06":"6c745b","SS-Y6-NN-T1-L07":"d0013d","SS-Y6-NN-T1-L08":"dc2091","SS-Y6-NN-T1-L09":"b65cab","SS-Y6-NN-T1-L10":"e01897","SS-Y6-NN-T1-L11":"bdaac5","SS-Y6-NN-T1-L12":"3f42ca","SS-Y6-NN-T1-L13":"ad5046","SS-Y6-NN-T1-L14":"18d39c","SS-Y6-NN-T1-L15":"21cff6","SS-Y6-NN-T2-L01":"d180c8","SS-Y6-NN-T2-L02":"8151d5","SS-Y6-NN-T2-L03":"e72998","SS-Y6-NN-T2-L04":"2fad37","SS-Y6-NN-T2-L05":"a20a95","SS-Y6-NN-T2-L06":"a90cf6","SS-Y6-NN-T2-L07":"b3d50f","SS-Y6-NN-T2-L08":"e62330","SS-Y6-NN-T2-L09":"e822de","SS-Y6-NN-T2-L10":"fd605e","SS-Y6-NN-T2-L11":"cb61c5","SS-Y6-NN-T2-L12":"02f618","SS-Y6-NN-T2-L13":"062e2b","SS-Y6-NN-T2-L14":"dceb8b","SS-Y6-NN-T2-L15":"5843c1","SS-Y6-NN-T2-L16":"a1d12c","SS-Y6-NN-T2-L17":"4c00e9","SS-Y6-NN-T3-L01":"899ed1","SS-Y6-NN-T3-L02":"f568d3","SS-Y6-NN-T3-L03":"47199f","SS-Y6-NN-T3-L04":"72fabf","SS-Y6-NN-T3-L05":"76fe32","SS-Y6-T1-L01":"c8c3c2","SS-Y6-T1-L02":"ea233d","SS-Y6-T1-L03":"b23eb7","SS-Y6-T1-L04":"c35389","SS-Y6-T1-L05":"fb6bf7","SS-Y6-T1-L06":"49b502","SS-Y6-T1-L07":"4cc8f2","SS-Y6-T1-L08":"afcec6","SS-Y6-T1-L09":"0c0f8b","SS-Y6-T1-L10":"356c12","SS-Y6-T2-L01":"4d8bf9","SS-Y6-T2-L02":"71d61d","SS-Y6-T2-L03":"5b8d71","SS-Y6-T2-L04":"b4accf","SS-Y6-T2-L05":"b3884a","SS-Y6-T2-L06":"c3e218","SS-Y6-T2-L07":"cf7ced","SS-Y6-T3-L01":"7aac7d","SS-Y6-T3-L02":"cce396","SS-Y6-T3-L03":"2b5612","SS-Y6-T3-L04":"8de843","SS-Y6-T3-L05":"bbf2c5","SS-Y6-T3-L06":"67874a","SS-Y6-T3-L07":"d3fe8a","SS-Y7-NN-T1-L01":"c0cd73","SS-Y7-NN-T1-L02":"dff956","SS-Y7-NN-T1-L03":"9f9e42","SS-Y7-NN-T1-L04":"276bf1","SS-Y7-NN-T1-L05":"5f8852","SS-Y7-NN-T1-L06":"3ca52f","SS-Y7-NN-T1-L07":"133224","SS-Y7-NN-T1-L08":"6837a7","SS-Y7-NN-T1-L09":"096f1b","SS-Y7-NN-T1-L10":"d0e43b","SS-Y7-NN-T1-L11":"969673","SS-Y7-NN-T1-L12":"10f05e","SS-Y7-NN-T1-L13":"facc8d","SS-Y7-NN-T1-L14":"b5e7d2","SS-Y7-NN-T1-L15":"fe38ab","SS-Y7-NN-T1-L16":"d32f6b","SS-Y7-NN-T2-L01":"710e03","SS-Y7-NN-T2-L02":"34dae5","SS-Y7-NN-T2-L03":"15fe3b","SS-Y7-NN-T2-L04":"2d93f4","SS-Y7-NN-T2-L05":"18ad21","SS-Y7-NN-T2-L06":"92aaee","SS-Y7-NN-T2-L07":"0c19b0","SS-Y7-NN-T2-L08":"6e2583","SS-Y7-NN-T2-L09":"99840a","SS-Y7-NN-T2-L10":"483bfa","SS-Y7-NN-T2-L11":"408e8e","SS-Y7-NN-T2-L12":"0d4a9a","SS-Y7-NN-T2-L13":"70d392","SS-Y7-NN-T2-L14":"9c2987","SS-Y7-NN-T2-L15":"09768f","SS-Y7-NN-T2-L16":"15a37e","SS-Y7-NN-T2-L17":"b2d635","SS-Y7-NN-T3-L01":"48c7f5","SS-Y7-NN-T3-L02":"d3d332","SS-Y7-NN-T3-L03":"7a7fcc","SS-Y7-NN-T3-L04":"9c0266","SS-Y7-NN-T3-L05":"ab8ec1","SS-Y7-NN-T3-L07":"299ea7","SS-Y7-NN-T3-L08":"78fd6d","SS-Y7-NN-T3-L09":"632f84","SS-Y7-NN-T3-L10":"a45fe0","SS-Y7-NN-T3-L11":"1e0e95","SS-Y7-NN-T3-L12":"9890f6","SS-Y7-NN-T3-L13":"0ff72f","SS-Y7-T1-L01":"02d816","SS-Y7-T1-L02":"b92ecf","SS-Y7-T1-L03":"7c287a","SS-Y7-T1-L04":"5fc547","SS-Y7-T1-L05":"b0dbfa","SS-Y7-T1-L06":"5e499b","SS-Y7-T1-L07":"cf53d7","SS-Y7-T1-L08":"bade1d","SS-Y7-T1-L09":"db0381","SS-Y7-T1-L10":"e8aaf7","SS-Y7-T1-L11":"83ff1e","SS-Y7-T1-L12":"65fd45","SS-Y7-T1-L13":"01c0d4","SS-Y7-T2-L12":"f1845f","SS-Y7-T2-L13":"bf767d","SS-Y7-T2-L14":"6f255f","SS-Y7-T2-L15":"5abcb3","SS-Y7-T2-L16":"e7abb6","SS-Y7-T2-L17":"db8baa","SS-Y7-T2-L18":"ee4066","SS-Y7-T2-L19":"87f6be","SS-Y7-T2-L20":"8d4f4f","SS-Y7-T2-L21":"58e5dd","SS-Y7-T2-L22":"ce9113","SS-Y7-T3-L22":"9deef1","SS-Y7-T3-L23":"2a9d4f","SS-Y7-T3-L24":"03be19","SS-Y7-T3-L25":"1bdd3c","SS-Y7-T3-L26":"2b09be","SS-Y7-T3-L27":"de2f09","SS-Y7-T3-L28":"d24b77","SS-Y8-NN-T1-L01":"640840","SS-Y8-NN-T1-L02":"cd410f","SS-Y8-NN-T1-L03":"4e226e","SS-Y8-NN-T1-L04":"3520f0","SS-Y8-NN-T1-L05":"8db432","SS-Y8-NN-T1-L06":"71625b","SS-Y8-NN-T1-L07":"52f02c","SS-Y8-NN-T1-L08":"bae36c","SS-Y8-NN-T1-L09":"c55095","SS-Y8-NN-T1-L10":"9ee163","SS-Y8-NN-T1-L11":"cdfd67","SS-Y8-NN-T1-L12":"5f2bf4","SS-Y8-NN-T1-L13":"0241de","SS-Y8-NN-T1-L14":"159113","SS-Y8-NN-T2-L01":"caf5d6","SS-Y8-NN-T2-L02":"663946","SS-Y8-NN-T2-L03":"22e556","SS-Y8-NN-T2-L04":"0314a1","SS-Y8-NN-T2-L05":"a488e9","SS-Y8-NN-T2-L06":"f838b1","SS-Y8-NN-T2-L07":"ff0a03","SS-Y8-NN-T2-L08":"bdf95f","SS-Y8-NN-T2-L09":"1745ea","SS-Y8-NN-T2-L10":"3f2ff7","SS-Y8-NN-T2-L11":"da8562","SS-Y8-NN-T2-L12":"c42491","SS-Y8-NN-T2-L15":"980217","SS-Y8-NN-T2-L16":"db6914","SS-Y8-NN-T3-L01":"cddd0b","SS-Y8-NN-T3-L02":"bd4069","SS-Y8-NN-T3-L03":"53bad3","SS-Y8-NN-T3-L04":"80fa65","SS-Y8-NN-T3-L05":"751acf","SS-Y8-NN-T3-L07":"8c0da5","SS-Y8-NN-T3-L08":"3ce2b6","SS-Y8-NN-T3-L09":"b6f911","SS-Y8-NN-T3-L10":"234dc1","SS-Y8-NN-T3-L11":"1f061b","SS-Y8-T1-L1":"bdc2b3","SS-Y8-T1-L2":"4d9592","SS-Y8-T1-L3":"c68750","SS-Y8-T1-L5":"6fda7f","SS-Y8-T1-L6":"8df645","SS-Y8-T1-L7":"fe7f47","SS-Y8-T1-L8":"fa7f27","SS-Y8-T2-L1":"9330a2","SS-Y8-T2-L2":"8032fc","SS-Y8-T2-L3":"23d961","SS-Y8-T2-L4":"7a7603","SS-Y8-T2-L5":"2e0434","SS-Y8-T2-L6":"9680d0","SS-Y8-T2-L7":"0da99b","SS-Y8-T3-L1":"cfffdb","SS-Y8-T3-L2":"e7fea9","SS-Y8-T3-L3":"e8ac0d","SS-Y8-T3-L4":"2577ed","SS-Y8-T3-L5":"fe05a5","SS-Y8-T3-L6":"7814d9","SS-Y8-T3-L7":"7f91b9","SS-Y9-NN-T1-L01":"49501d","SS-Y9-NN-T1-L02":"bac23a","SS-Y9-NN-T1-L03":"783624","SS-Y9-NN-T1-L04":"c3c0b5","SS-Y9-NN-T1-L05":"515f24","SS-Y9-NN-T1-L06":"f510f1","SS-Y9-NN-T1-L07":"216198","SS-Y9-NN-T1-L08":"e9c958","SS-Y9-NN-T1-L09":"017cc5","SS-Y9-NN-T1-L10":"13eb23","SS-Y9-NN-T1-L11":"3e95a9","SS-Y9-NN-T1-L12":"1219e9","SS-Y9-NN-T1-L13":"75d0ae","SS-Y9-NN-T1-L14":"7bc150","SS-Y9-NN-T1-L15":"c1d940","SS-Y9-NN-T2-L01":"9c4f1a","SS-Y9-NN-T2-L02":"fe03a4","SS-Y9-NN-T2-L03":"853955","SS-Y9-NN-T2-L04":"86a09c","SS-Y9-NN-T2-L05":"22da87","SS-Y9-NN-T2-L06":"16394a","SS-Y9-NN-T2-L07":"da9005","SS-Y9-NN-T2-L08":"339e1b","SS-Y9-NN-T2-L09":"589c95","SS-Y9-NN-T2-L10":"d50041","SS-Y9-NN-T2-L11":"6b56f0","SS-Y9-NN-T2-L12":"344b1b","SS-Y9-NN-T2-L14":"2b2d3d","SS-Y9-NN-T2-L15":"efbf44","SS-Y9-NN-T2-L16":"98dfbe","SS-Y9-NN-T2-L17":"7b1de6","SS-Y9-NN-T3-L01":"e2969d","SS-Y9-NN-T3-L02":"fcdcdd","SS-Y9-NN-T3-L03":"afe57d","SS-Y9-NN-T3-L04":"4b59e7","SS-Y9-NN-T3-L05":"67fecc","SS-Y9-NN-T3-L06":"45e31a","SS-Y9-NN-T3-L07":"f8aa65","SS-Y9-NN-T3-L08":"c8b404","SS-Y9-NN-T3-L09":"6d3c8f","SS-Y9-NN-T3-L10":"c1558a","SS-Y9-NN-T3-L11":"553756","SS-Y9-NN-T3-L12":"563cf7","SS-Y9-T1-L1":"7dac26","SS-Y9-T1-L10":"924ba9","SS-Y9-T1-L11":"e8d08e","SS-Y9-T1-L12":"2a31a7","SS-Y9-T1-L2":"74508a","SS-Y9-T1-L3":"6872af","SS-Y9-T1-L4":"463a1c","SS-Y9-T1-L5":"60a1cc","SS-Y9-T1-L6":"6b1929","SS-Y9-T1-L7":"f041db","SS-Y9-T1-L8":"c0b59f","SS-Y9-T1-L9":"fe321b","SS-Y9-T2-L1":"666b35","SS-Y9-T2-L2":"e596be","SS-Y9-T2-L3":"215e16","SS-Y9-T2-L4":"a680e4","SS-Y9-T2-L5":"c4e43d","SS-Y9-T2-L6":"f2cd2d","SS-Y9-T2-L7":"1a2d9d","SS-Y9-T2-L8":"28d87c","SS-Y9-T2-L9":"7fc236","SS-Y9-T3-L1":"cd2991","SS-Y9-T3-L2":"c5897c","SS-Y9-T3-L3":"06910b","SS-Y9-T3-L4":"57ed8a","SS-Y9-T3-L5":"5b72c6","SS-Y9-T3-L6":"aba6f0","SS-Y9-T3-L7":"64587f"},C={}
const has=code=>!!CODES[code]
const load=code=>C[code]=C[code]||fetch(`art/evid/${code}.json?v=${CODES[code]}`).then(r=>{if(!r.ok)throw new Error(code)
return r.json()}).catch(e=>{delete C[code]
throw e})
function run(box,D,opt){const en=!!D.en,T=(a,e)=>en?e:a,save=opt&&opt.save||(()=>{}),L=D.items.concat([{...D.alone,alone:1}]),n=L.length
const R=L.map(()=>({ans:null,ev:null,lim:null}))
let i=0
box.classList.add("evd")
box.dir=en?"ltr":"rtl"
box.lang=en?"en":"ar"
const btn=(t,k,c)=>`<button type="button" class="evd-o ${c||""}" data-k="${k}"><span class="evd-n" aria-hidden="true">${k+1}</span><span>${esc(t)}</span></button>`
const words=it=>it.words?`<details class="evd-w"><summary>${T("كلمات","Word help")}</summary><dl>${it.words.map(([a,b])=>`<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl></details>`:""
function draw(){if(i>=n)return end()
const it=L[i],al=!!it.alone,steps=[T("أُجيبُ","Answer"),T("أُثْبِتُ","Prove it"),...it.lim?[T("ما لا نَعْرِفُهُ","What we don’t know")]:[]]
const st={ans:null,ev:null,lim:null}
let cur=0,lock=false
box.innerHTML=`<div class="evd-top"><b>${al?T("الآنَ وَحْدَكَ","Now on your own"):T(`السُّؤالُ ${i+1} مِنْ ${n}`,`Question ${i+1} of ${n}`)}</b><ol class="evd-steps">${steps.map((s,k)=>`<li data-s="${k}">${esc(s)}</li>`).join("")}</ol></div>\n        ${al?`<p class="evd-note">${T("مَصْدَرٌ جَديدٌ، بِلا تَلْميحٍ. أَكْمِلِ الْخُطُواتِ، ثُمَّ تَحَقَّقْ.","A new source, with no hints. Finish the steps, then check.")}</p>`:""}\n        <div class="evd-grid"><section class="evd-src" aria-label="${T("الْمَصْدَرُ","Source")}"><h3>${esc(it.src)}</h3>${it.made?`<small>${T("مِثالٌ مُتَخَيَّلٌ لِلتَّدْريبِ","An imaginary example for practice")}</small>`:""}<div class="evd-lines">${it.s.map((s,k)=>`<button type="button" class="evd-l" data-l="${k}" disabled>${esc(s)}</button>`).join("")}</div>${words(it)}</section>\n        <section class="evd-ask"><div data-a></div><p class="evd-msg" role="status" hidden></p><div data-b></div></section></div>`
const A=box.querySelector("[data-a]"),B=box.querySelector("[data-b]"),msg=box.querySelector(".evd-msg"),lines=[...box.querySelectorAll(".evd-l")]
const say=t=>{msg.textContent=t||""
msg.hidden=!t}
const mark=()=>box.querySelectorAll(".evd-steps li").forEach((x,k)=>{x.className=k<cur?"done":k===cur?"now":""
if(k===cur)x.setAttribute("aria-current","step")
else x.removeAttribute("aria-current")})
const first=(k,ok)=>{if(R[i][k]==null){R[i][k]=ok}}
const focus=()=>{const h=A.querySelector("h2")
if(h)h.focus({preventScroll:true})
if(window.innerWidth<760)box.querySelector(".evd-ask").scrollIntoView({block:"start",behavior:"smooth"})}
const okMsg=k=>{const b=A.querySelector(`[data-k="${k}"]`)
b.classList.add("ok")
A.querySelectorAll(".evd-o").forEach(x=>{x.disabled=true
if(x!==b)x.classList.add("off")})}
const go=(t,f)=>{B.innerHTML=`<button type="button" class="evd-go">${t}</button>`
B.firstChild.onclick=f
B.firstChild.focus({preventScroll:true})
B.firstChild.scrollIntoView({block:"nearest",behavior:"smooth"})}
function s1(){cur=0
mark()
say()
B.innerHTML=""
A.innerHTML=`<h2 tabindex="-1">${esc(it.q)}</h2><div class="evd-os">${it.o.map((o,k)=>btn(o,k,st.ans===k?"sel":"")).join("")}</div>`
A.querySelectorAll(".evd-o").forEach(b=>b.onclick=()=>{const k=+b.dataset.k
if(al){st.ans=k
A.querySelectorAll(".evd-o").forEach(x=>x.classList.toggle("sel",x===b))
go(T("التّالي: أُثْبِتُ","Next: prove it"),s2)
return}first("ans",k===it.ok)
if(k!==it.ok){b.classList.add("no")
b.disabled=true
say(it.fb[k])
return}say()
okMsg(k)
go(T("ما دَليلُكَ؟","What’s your evidence?"),s2)})}function s2(){cur=1
mark()
say()
B.innerHTML=""
box.querySelector(".evd-src").classList.add("live")
A.innerHTML=`<p class="evd-mine"><small>${T("إِجابَتُكَ","Your answer")}</small>${esc(it.o[al?st.ans:it.ok])}</p><h2 tabindex="-1">${T("اِضْغَطِ الْجُمْلَةَ الَّتي تُثْبِتُها في الْمَصْدَرِ.","Tap the sentence in the source that proves it.")}</h2>`
focus()
lines.forEach((b,k)=>{b.disabled=false
b.onclick=()=>{if(lock)return
if(al){st.ev=k
lines.forEach(x=>x.classList.toggle("sel",x===b))
go(it.lim?T("التّالي","Next"):T("تَحَقَّقْ","Check"),it.lim?s3:check)
return}first("ev",k===it.ev)
if(k!==it.ev){b.classList.add("no")
b.disabled=true
say(it.hint[k])
if(window.innerWidth<760)msg.scrollIntoView({block:"center",behavior:"smooth"})
return}say()
lines.forEach(x=>{x.disabled=true})
b.classList.add("ok")
it.lim?(B.innerHTML=why(it.why),go2(T("ماذا لا نَعْرِفُ؟","What don’t we know?"),s3)):write()}})}const why=t=>`<div class="evd-why"><small>${T("كَيْفَ يُثْبِتُها؟","How does it prove it?")}</small><p>${esc(t)}</p></div>`
const go2=(t,f)=>{const b=document.createElement("button")
b.type="button"
b.className="evd-go"
b.textContent=t
b.onclick=f
B.appendChild(b)
b.scrollIntoView({block:"nearest",behavior:"smooth"})}
function write(){A.innerHTML=`<h2 tabindex="-1">${T("كَيْفَ تُثْبِتُ هٰذِهِ الْجُمْلَةُ إِجابَتَكَ؟","How does this sentence prove your answer?")}</h2><textarea rows="3" maxlength="400" aria-label="${T("اكْتُبْ جُمْلَةً واحِدَةً","Write one sentence")}" placeholder="${T("تُثْبِتُها لِأَنَّ …","It proves it because …")}"></textarea>`
if(window.innerWidth<760)box.querySelector(".evd-ask").scrollIntoView({block:"start",behavior:"smooth"})
B.innerHTML=""
go2(T("قارِنْ بِإِجابَةٍ نَموذَجِيَّةٍ","Compare with a model answer"),()=>{const t=A.querySelector("textarea").value.trim()
if(t.length<8){say(T("اُكْتُبْ جُمْلَةً قَصيرَةً أَوَّلًا.","Write a short sentence first."))
return}say()
R[i].why=t
A.querySelector("textarea").readOnly=true
B.innerHTML=why(it.why)
nextBtn()})}const nextBtn=()=>{if(!R[i].sent){R[i].sent=1
save({item:i,alone:al,ans:!!R[i].ans,ev:!!R[i].ev,lim:it.lim?!!R[i].lim:null,why:R[i].why||null})}go2(L[i+1]&&L[i+1].alone?T("مَصْدَرٌ جَديدٌ وَحْدَكَ","A new source on your own"):i+1<n?T("السُّؤالُ التّالي","Next question"):T("النَّتيجَةُ","Results"),()=>{i++
draw()
box.scrollIntoView({block:"start",behavior:"smooth"})})}
function s3(){cur=2
mark()
say()
B.innerHTML=""
box.querySelector(".evd-src").classList.remove("live")
lines.forEach(x=>{x.disabled=true})
A.innerHTML=`<h2 tabindex="-1">${T("ماذا لا يُخْبِرُنا بِهِ هٰذا الْمَصْدَرُ؟","What does this source NOT tell us?")}</h2><div class="evd-os">${it.lim.o.map((o,k)=>btn(o,k)).join("")}</div>`
focus()
A.querySelectorAll(".evd-o").forEach(b=>b.onclick=()=>{const k=+b.dataset.k
if(al){st.lim=k
A.querySelectorAll(".evd-o").forEach(x=>x.classList.toggle("sel",x===b))
go(T("تَحَقَّقْ","Check"),check)
return}first("lim",k===it.lim.ok)
if(k!==it.lim.ok){b.classList.add("no")
b.disabled=true
say(it.lim.fb)
return}say()
okMsg(k)
B.innerHTML=`<div class="evd-why"><p>${esc(it.lim.why)}</p></div>`
nextBtn()})}function check(){lock=true
cur=9
mark()
const V=[["ans",st.ans===it.ok,it.o[st.ans],it.o[it.ok],T("الْإِجابَةُ","Answer")],["ev",st.ev===it.ev,it.s[st.ev],it.s[it.ev],T("الدَّليلُ","Evidence")]]
if(it.lim)V.push(["lim",st.lim===it.lim.ok,it.lim.o[st.lim],it.lim.o[it.lim.ok],T("ما لا نَعْرِفُهُ","What we don’t know")])
V.forEach(v=>first(v[0],v[1]))
box.querySelector(".evd-src").classList.remove("live")
lines.forEach((x,k)=>{x.disabled=true
x.classList.remove("sel")
if(k===it.ev)x.classList.add("ok")
else if(k===st.ev)x.classList.add("no")})
A.innerHTML=`<h2 tabindex="-1">${V.every(v=>v[1])?T("أَحْسَنْتَ! أَجَبْتَ وَأَثْبَتَّ وَحْدَكَ.","Well done! You answered and proved it on your own."):T("راجِعْ خُطْوَتَكَ هُنا.","Look again at this step.")}</h2><ul class="evd-chk">${V.map(v=>`<li class="${v[1]?"ok":"no"}"><small>${v[4]}: ${v[1]?T("صَحيحٌ","correct"):T("تَحْتاجُ مُراجَعَةً","needs another look")}</small>${v[1]?"":`<s>${esc(v[2])}</s>`}<span>${esc(v[3])}</span></li>`).join("")}</ul>`
focus()
B.innerHTML=why(it.why)+(it.lim?`<div class="evd-why"><small>${T("ما لا نَعْرِفُهُ","What we don’t know")}</small><p>${esc(it.lim.why)}</p></div>`:"")
nextBtn()}s1()}function end(){const G=R.slice(0,-1),al=R[n-1],c=k=>G.filter(r=>r[k]).length,m=G.length
const row=(t,v)=>`<li><span>${t}</span><b>${v}</b></li>`,of=a=>T(`${a} مِنْ ${m}`,`${a} of ${m}`),yn=v=>v?T("صَحيحٌ","correct"):T("راجِعْهُ","review")
box.innerHTML=`<div class="evd-end"><h2 tabindex="-1">${T("أَنْهَيْتَ «ما دَليلُكَ؟»","You finished “What’s your evidence?”")}</h2>\n        <div class="evd-res">${m?`<section><h3>${T("مَعَ التَّلْميحِ، مِنْ أَوَّلِ مُحاوَلَةٍ","With hints, first try")}</h3><ul>${row(T("الْإِجابَةُ","Answer"),of(c("ans")))}${row(T("الدَّليلُ","Evidence"),of(c("ev")))}${D.kind==="ss"?row(T("ما لا نَعْرِفُهُ","What we don’t know"),of(c("lim"))):""}</ul></section>`:""}\n        <section><h3>${T("وَحْدَكَ، في الْمَصْدَرِ الْجَديدِ","On your own, new source")}</h3><ul>${row(T("الْإِجابَةُ","Answer"),yn(al.ans))}${row(T("الدَّليلُ","Evidence"),yn(al.ev))}${D.kind==="ss"?row(T("ما لا نَعْرِفُهُ","What we don’t know"),yn(al.lim)):""}</ul></section></div>\n        <button type="button" class="evd-go">${T("أَعِدِ التَّدْريبَ","Practise again")}</button></div>`
box.querySelector("h2").focus({preventScroll:true})
box.querySelector(".evd-go").onclick=()=>{R.forEach(r=>{r.ans=r.ev=r.lim=null
r.why=""})
i=0
draw()}}draw()}return{run,has,load}}()
window.HiraChart=function(){"use strict"
const V="1",C={}
const get=n=>C[n]=C[n]||fetch(`art/chart/${n}.json?v=${V}`).then(r=>{if(!r.ok)throw new Error(n)
return r.json()}).catch(e=>{delete C[n]
throw e})
const head=c=>(String(c).match(/^SS-Y\d+(?:-NN)?-/)||[""])[0]
async function load(code,native){if(!/^SS-Y/.test(code||""))return null
const job=get(native?"n":"e").then(D=>{if(!D[code])return null
const ks=Object.keys(D).filter(k=>k!==code&&head(k)===head(code)),key=k=>k.replace(/\d+/g,d=>d.padStart(4,"0"))
const before=ks.filter(k=>key(k)<key(code)).sort((a,b)=>key(a)<key(b)?1:-1),after=ks.filter(k=>key(k)>key(code)).sort((a,b)=>key(a)<key(b)?-1:1)
return{own:D[code],more:[...before,...after].map(k=>D[k][0])}}).catch(()=>null)
return Promise.race([job,new Promise(ok=>setTimeout(()=>ok(null),4e3))])}const pick=d=>{const L=d.own.map(c=>({...c,mine:true}))
return L.concat(d.more.slice(0,Math.max(0,3-L.length)))}
function card(d,T){const n=pick(d).length
return["chart",T("أكمل الرسم","Finish the graph"),T("رسم من أرقام درسك ينقصه جزء. قدّر القيمة، واسحب لتكمله، ثم اكتشف الحقيقة.","A graph from your lesson has a missing part. Estimate the value, drag to finish it, then see the real one."),T("قراءة الرسوم البيانية · الدراسات الاجتماعية","Reading graphs · Social Studies"),n===1?T("رسم واحد","1 graph"):n===2?T("رسمان","2 graphs"):T(`${n} رسوم`,`${n} graphs`)]}const nice=x=>{const p=Math.pow(10,Math.floor(Math.log10(x))),m=x/p
return(m>=5?5:m>=2?2:1)*p}
function play(d,X){const{root,T,en,hud,bindHud,finish,SND,esc,shuffle}=X,L=pick(d),n=L.length,missed=[]
const alive=el=>root.contains(el),calm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches
const max=L.reduce((s,c)=>s+1+2*c.p.filter(p=>!p[2]).length,0)
let i=0,pts=0
root.innerHTML=`${hud(T("أكمل الرسم","Finish the graph"))}<div class="gg cg"><div class="gg-top"><div class="gg-steps" aria-hidden="true">${"<i></i>".repeat(n)}</div><p class="gg-count"><span>${T("الرسم","Graph")} <b data-i>1</b> ${T("من","of")} ${n}</span><span>${T("النقاط","Points")} <b data-p>0</b></span></p></div><div class="cg-main"></div></div>`
bindHud()
const main=root.querySelector(".cg-main")
const step=st=>{const s=root.querySelectorAll(".gg-steps i")
s.forEach((e,k)=>e.classList.toggle("now",k===i))
if(st)s[i].classList.add(st)
root.querySelector("[data-i]").textContent=i+1
root.querySelector("[data-p]").textContent=pts}
function draw(){const c=L[i],P=c.p.map(([name,v,given,show])=>({name,v,given:!!given,show})),line=c.k==="line",need=P.filter(p=>!p.given),full=1+2*need.length
const st=nice(c.m/100),dec=Math.max(0,-Math.floor(Math.log10(st)+1e-9))
const num=(v,free)=>(free?v:Math.round(v/st)*st).toLocaleString("en",{maximumFractionDigits:free?2:dec})
const unit=c.u==="%"?"%":"",tag=(v,free)=>c.u==="$"?"$"+num(v,free):num(v,free)+unit
const real=p=>p.show||tag(p.v,true),ask=p=>p.name.trim()
const yrs=P.map(p=>+(p.name.match(/\d{4}/)||[])[0]),N=P.length
P.forEach((p,k)=>p.x=line&&yrs.every(Boolean)?13+74*(yrs[k]-yrs[0])/(yrs[N-1]-yrs[0]):(k+.5)/N*100)
const tk=[2,2.5,5,10,1].map(m=>m*Math.pow(10,Math.floor(Math.log10(c.m/4)))).concat([25,20,50].map(m=>m*Math.pow(10,Math.floor(Math.log10(c.m/4))-1))).filter(t=>Math.abs(c.m/t-Math.round(c.m/t))<1e-6&&c.m/t>=3&&c.m/t<=6).sort((a,b)=>Math.abs(c.m/a-4)-Math.abs(c.m/b-4))[0]||c.m/4
const ticks=[]
for(let t=0;t<=c.m+1e-9;t+=tk)ticks.push(t)
let j=0,tries=0,got=0,val=null,live=true
step()
main.innerHTML=`<div class="cg-side"><div class="cg-ask"><small class="${c.mine?"":"x"}">${c.mine?T("رسم من درسك","A graph from your lesson"):T("رسم إضافي من درس آخر","Bonus graph from another lesson")}</small><h3>${esc(c.t)}</h3><p data-ask aria-live="polite"></p><button type="button" class="gg-go" data-ok disabled>${T("ثبّت تقديري","Lock my estimate")}</button></div><div class="gg-fb" aria-live="polite"></div><div class="gg-why" hidden><h4 dir="auto"></h4><div></div></div><div data-end></div></div>\n        <figure class="cg-fig" dir="ltr"><figcaption dir="${en?"ltr":"rtl"}">${c.u==="%"?T("النسبة المئوية %","Percentage %"):esc(en?c.u.charAt(0).toUpperCase()+c.u.slice(1):c.u)}</figcaption>\n        <div class="cg-plot ${line?"line":"bar"}${N>3?" many":""}"><div class="cg-y" aria-hidden="true">${ticks.map(t=>`<i style="bottom:${t/c.m*100}%"><span>${(+t.toFixed(4)).toLocaleString("en")}</span></i>`).join("")}</div>\n        <div class="cg-area">${line?`<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline class="r"/><polyline class="g"/></svg>`:""}${P.map((p,k)=>`<div class="cg-pt" data-k="${k}" style="left:${p.x}%;width:${line?22:Math.min(26,62/N)}%"><b class="cg-bar"></b><b class="cg-est" hidden></b><em></em></div>`).join("")}</div>\n        <div class="cg-x" dir="${en?"ltr":"rtl"}">${P.map(p=>`<span style="left:${p.x}%;width:${line?24:96/N}%">${esc(p.name)}</span>`).join("")}</div></div></figure>`
const area=main.querySelector(".cg-area"),side=main.querySelector(".cg-side"),okB=main.querySelector("[data-ok]"),askP=main.querySelector("[data-ask]"),fb=main.querySelector(".gg-fb")
const el=p=>area.querySelector(`[data-k="${P.indexOf(p)}"]`),pc=v=>Math.max(0,Math.min(100,v/c.m*100))
const put=(p,v,cls,label)=>{const e=el(p)
e.className="cg-pt "+cls
e.style.setProperty("--v",pc(v)+"%")
e.querySelector("em").textContent=label}
const lines=()=>{if(!line)return
const known=P.filter(p=>p.given||p.done),pt=(p,v)=>`${p.x},${100-pc(v)}`
area.querySelector(".r").setAttribute("points",known.map(p=>pt(p,p.v)).join(" "))
const cur=need[j],prev=known[known.length-1]
area.querySelector(".g").setAttribute("points",live&&cur&&prev?`${pt(prev,prev.v)} ${pt(cur,val==null?prev.v:val)}`:"")}
P.forEach(p=>p.given?put(p,p.v,"on",real(p)):put(p,0,"wait",en?"?":"؟"))
const say=(cls,h)=>{fb.className="gg-fb "+cls
fb.innerHTML=h}
const start=()=>{const p=need[j],e=el(p)
tries=0
val=null
live=true
okB.disabled=true
okB.hidden=false
askP.className=""
askP.innerHTML=need.length>1||N>2?T(`كم تتوقّع القيمة عند <b>${esc(ask(p))}</b>؟ اسحب إلى الارتفاع المناسب، ثم ثبّت تقديرك.`,`What do you expect for <b>${esc(ask(p))}</b>? Drag to the right height, then lock your estimate.`):T(`كم تتوقّع القيمة عند <b>${esc(ask(p))}</b>؟ قارنها بما تراه، واسحب، ثم ثبّت تقديرك.`,`What do you expect for <b>${esc(ask(p))}</b>? Compare it with what you can see, drag, then lock your estimate.`)
put(p,line?(P[P.indexOf(p)-1]||{}).v||0:0,"live",T("اسحب","Drag"))
e.tabIndex=0
e.setAttribute("role","slider")
e.setAttribute("aria-label",`${c.t} — ${ask(p)}`)
e.setAttribute("aria-orientation","vertical")
e.setAttribute("aria-valuemin",0)
e.setAttribute("aria-valuemax",c.m)
e.setAttribute("aria-valuenow",0)
lines()}
const set=v=>{const p=need[j],e=el(p)
val=Math.max(0,Math.min(c.m,Math.round(v/st)*st))
put(p,val,"live moved",tag(val))
e.setAttribute("aria-valuenow",+val.toFixed(4))
e.setAttribute("aria-valuetext",tag(val)+(unit||c.u==="$"?"":" "+c.u))
okB.disabled=false
lines()}
let drag=false
const from=ev=>{const r=area.getBoundingClientRect()
set((r.bottom-ev.clientY)/r.height*c.m)}
area.onpointerdown=ev=>{const e=live&&need[j]&&el(need[j])
if(!e)return
const r=e.getBoundingClientRect()
if(ev.clientX<r.left-14||ev.clientX>r.right+14)return
ev.preventDefault()
drag=true
try{area.setPointerCapture(ev.pointerId)}catch(x){}from(ev)}
area.onpointermove=ev=>{if(drag&&live)from(ev)}
area.onpointerup=area.onpointercancel=()=>{drag=false}
area.onkeydown=ev=>{if(!live)return
const k=Math.max(st,Math.round(c.m/50/st)*st),b=val==null?0:val,m={ArrowUp:k,ArrowRight:k,ArrowDown:-k,ArrowLeft:-k,PageUp:5*k,PageDown:-5*k}[ev.key]
if(m){ev.preventDefault()
set(b+m)}else if(ev.key==="Home"){ev.preventDefault()
set(0)}else if(ev.key==="End"){ev.preventDefault()
set(c.m)}else if(ev.key==="Enter"&&!okB.disabled){ev.preventDefault()
okB.click()}}
okB.onclick=()=>{if(!live||val==null)return
const p=need[j],off=Math.abs(val-p.v)/c.m
tries++
const hit=off<=(tries===1?.07:.1)+1e-9
if(!hit&&tries===1){SND.p("no")
el(p).classList.add("miss")
okB.disabled=true
askP.className="cg-hint"
askP.innerHTML=`<b>${val<p.v?T("القيمة أعلى من ذلك.","The value is higher than that."):T("القيمة أقلّ من ذلك.","The value is lower than that.")}</b> ${esc(c.h)} ${T("عدّل تقديرك.","Change your estimate.")}`
near(main.querySelector(".cg-ask"))
return}live=false
const g=hit?tries===1?2:1:0,e=el(p),est=e.querySelector(".cg-est")
got+=g
pts+=g
p.done=true
e.removeAttribute("tabindex")
e.setAttribute("role","img")
e.setAttribute("aria-label",`${ask(p)}: ${real(p)}`);["aria-valuenow","aria-valuetext","aria-valuemin","aria-valuemax","aria-orientation"].forEach(a=>e.removeAttribute(a))
est.hidden=off<.012
est.style.bottom=pc(val)+"%"
put(p,p.v,"on new"+(hit?" ok":" no"),real(p))
lines()
SND.p(hit?"coin":"no")
root.querySelector("[data-p]").textContent=pts
const uu=unit||c.u==="$"?"":" "+c.u
if(!hit)missed.push({prompt:`${c.t} — ${ask(p)}`,solution:real(p)+uu})
say(hit?"ok":"no",`<b>${hit?off<.02?T("تقدير دقيق.","Spot on."):T("تقدير قريب.","Good estimate."):T("هذه هي القيمة الصحيحة.","This is the real value.")}</b><p>${off<.012?"":`<i class="cg-key" aria-hidden="true"></i>`}${T("قدّرت","You said")} <bdi>${tag(val)}</bdi>، ${T("والقيمة في الدرس","and the lesson says")} <bdi>${esc(real(p)+uu)}</bdi>.</p>`.replace("،",en?",":"،"))
okB.hidden=true
j++
if(j<need.length){const b=go(T("القيمة التالية","Next value"),()=>{b.remove()
say("","")
start()
show()})}else question()}
const go=(t,f)=>{const b=document.createElement("button")
b.type="button"
b.className="gg-go"
b.textContent=t
main.querySelector("[data-end]").append(b)
b.onclick=()=>{if(alive(b))f()}
b.focus({preventScroll:true})
near(b)
return b}
const near=e=>{const r=e.getBoundingClientRect()
if(r.bottom>innerHeight-8||r.top<60)e.scrollIntoView({block:r.height>innerHeight*.6?"start":"nearest",behavior:calm?"auto":"smooth"})}
function question(){askP.hidden=true
fb.insertAdjacentHTML("beforeend",`<p class="cg-src"><b>${c.mine?T("من درسك","From your lesson"):T("من نصّ الدرس","From the lesson text")}</b> <span dir="auto">${esc(c.s)}</span></p>`)
const w=main.querySelector(".gg-why"),host=w.querySelector("div"),O=shuffle(c.o.map((t,k)=>({t,ok:k===0})))
w.hidden=false
w.querySelector("h4").textContent=c.q
host.innerHTML=O.map((o,k)=>`<button type="button" class="gg-opt" data-o="${k}" dir="auto">${esc(o.t)}</button>`).join("")
near(w)
host.querySelectorAll("button").forEach(b=>b.onclick=()=>{const ok=O[+b.dataset.o].ok
host.querySelectorAll("button").forEach((x,k)=>{x.disabled=true
if(O[k].ok)x.classList.add("ok")})
if(ok){got++
pts++}else{b.classList.add("no")
missed.push({type:"mcq",key:("c:"+c.q+c.t).slice(0,180),prompt:`${c.t}: ${c.q}`,options:O,solution:c.o[0]})}SND.p(ok?"ok":"no")
step(got===full?"won":"part")
go(i===n-1?T("النتيجة","Result"):T("الرسم التالي","Next graph"),()=>{i++
if(i<n){draw()
show()}else finish("chart",pts,max,{title:T("أكمل الرسم","Finish the graph"),sub:T("نقطتان لكلّ تقدير قريب من أوّل مرّة، ونقطة بعد التلميح، ونقطة لكلّ سؤال.","Two points for a close first estimate, one after the hint, and one for each question."),missed})})})}start()}const show=()=>{const a=main.querySelector(".cg-ask").getBoundingClientRect(),f=main.querySelector(".cg-fig").getBoundingClientRect()
if(a.top<60||f.bottom>innerHeight)root.querySelector(".cg").scrollIntoView({block:"start",behavior:calm?"auto":"smooth"})}
draw()
show()}return{load,card,play,pick}}()
window.HiraMapJ=function(){"use strict"
const V="1",C={}
const get=n=>C[n]=C[n]||fetch(`art/mapj/${n}.json?v=${V}`).then(r=>{if(!r.ok)throw new Error(n)
return r.json()}).catch(e=>{delete C[n]
throw e})
async function load(code,year,native){if(!/^SS-/.test(code||""))return null
const job=Promise.all([get((native?"N":"E")+year),get("places")]).then(([a,P])=>a[code]?{...a[code],P,year}:null).catch(()=>null)
return Promise.race([job,new Promise(ok=>setTimeout(()=>ok(null),4e3))])}const real=d=>d.p.length
function card(d,T){return["mapj",T("رحلة الخريطة","Map journey"),real(d)>=3?T("سافر مع سالم إلى أماكن درسك: المس كلّ مكان على الخريطة، ثم أجب عن سؤاله.","Travel with Salem to the places in your lesson: tap each one on the map, then answer its question."):T("سافر مع سالم على الخريطة: المس كلّ محطة، وأجب عن سؤال من درسك لتكمل الطريق.","Travel the map with Salem: tap each stop, then answer a question from your lesson."),T("مهارة الخريطة · الدراسات الاجتماعية","Map skills · Social Studies"),T("5 محطات","5 stops")]}const RAD=Math.PI/180,X=lo=>lo*20,Y=la=>-Math.log(Math.tan(Math.PI/4+la*RAD/2))/RAD*20
const LO=x=>x/20,LA=y=>(2*Math.atan(Math.exp(-y/20*RAD))-Math.PI/2)/RAD
const VIEW={u:[51.2,22.4,57.1,26.6],g:[33.5,11.5,61.5,32],l:[25,22.5,62,42],a:[-18,1,62,42],s:[48,-9,147,56],e:[-12,33,44,64],f:[-20,-36,53,38],n:[-128,8,-58,56],w:[-150,-48,172,74]}
const LEV=["IRQ","SYR","JOR","LBN","PAL","IRN","TUR","baghdad","basra","babel","mesop","sham","damascus","jerusalem","petra","suez","cairo","alex"]
const viewOf=(id,P)=>LEV.includes(id)?"l":P[id][6]
const SEA={gulf:[[47.4,23.8,56.3,30.6]],omsea:[[56.2,22.2,61.6,26]],redsea:[[32.3,12.8,43.4,30]],arabsea:[[51.5,5,73,22.2]],medsea:[[-5.5,30,36.4,40.8],[2,40,16,44.6]],indoc:[[36,-48,98,22],[98,-48,116,-9]],atloc:[[-76,-48,14,8],[-82,8,-8,66]],pacoc:[[-150,-48,-80,66],[122,-8,172,62],[150,-48,172,0]]}
const NILE=[[31.2,30.6],[31.2,30],[30.8,28.2],[32.7,26],[32.9,24.1],[31.4,21.9],[30.4,19.4],[33.9,18.6],[32.5,15.6]]
const CONT={asia:/Asia/,africa:/Africa/,europe:/Europe/,namer:/North America/,samer:/South America/}
const km=(a,b,c,d)=>{const p=(d-b)*RAD,q=(c-a)*RAD,h=Math.sin(p/2)**2+Math.cos(b*RAD)*Math.cos(d*RAD)*Math.sin(q/2)**2
return 12742*Math.asin(Math.sqrt(h))}
const LAB={auh:[53.7,23.35],dxb:[54.35,25.06,55.18,25.12],shj:[54.6,25.39,55.42,25.33],ajm:[54.8,25.72,55.47,25.42],uaq:[54.95,26.05,55.6,25.57],rak:[55.3,26.4,55.93,25.8],fuj:[56.75,25,56.3,25.12]}
const drawn=t=>{const a=t&&window.HiraGI&&(window.HiraGI.pic||window.HiraGI.art)(t)
return a?`<hg-i class="mj-ic" aria-hidden="true">${a}</hg-i>`:""}
const pics=()=>new Promise(ok=>{const t0=Date.now(),f=()=>window.HiraGP||!window.HIRA_PICS_URL||Date.now()-t0>4e3?ok():setTimeout(f,60)
f()})
const SIGN={ain:"🌴",liwa:"🌴",hatta:"⛰",jais:"⛰",hafeet:"⛰",faya:"⛰",hajar:"⛰",hejaz:"⛰",asir:"⛰",himal:"🏔",dalma:"🏝",sirby:"🏝",tunbg:"🏝",tunbs:"🏝",bumusa:"🏝",khorf:"⚓",kalba:"⚓",dibba:"⚓",jali:"⚓",aden:"⚓",dhaid:"🌾",mleiha:"🏺",umnar:"🏺",babel:"🏺",petra:"🏺",mesop:"🏺",barakah:"⚡",dhafra:"🏜",rubkhali:"🏜",arabia:"🐪",makkah:"🕋",madinah:"🕌",jerusalem:"🕌",hormuz:"🚢",mandeb:"🚢",suez:"🚢",marib:"🧱",nile:"⛵",sham:"🌿",andalus:"🏰",cordoba:"🏰",granada:"🏰",ARE:"🇦🇪"}
const sign=(id,P)=>drawn(SIGN[id]||(SEA[id]?"🌊":{E:"🇦🇪",K:"🌍",C:"🗺",P:"🏙"}[P[id][0]]||"📍"))
function play(d,X_){const{root,T,en,hud,bindHud,finish,SND,esc,shuffle,pool,pairQ,tfQ,mcqQ}=X_,P=d.P,year=d.year,young=year<=3
const alive=el=>root.contains(el),calm=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches
const nm=id=>en?P[id][2]:P[id][1]
root.innerHTML=`${hud(T("رحلة الخريطة","Map journey"))}<div class="gg mj"><p class="arc-sub">${T("نفتح الخريطة…","Opening the map…")}</p></div>`
bindHud()
Promise.all([get("geo"),pics()]).then(([G])=>{if(alive(root.querySelector(".mj")))start(G)}).catch(()=>{const e=root.querySelector(".mj")
if(e)e.innerHTML=`<p class="arc-sub">${T("تعذّر فتح الخريطة. تحقّق من الاتصال، ثم حاول مرّة أخرى.","The map could not open. Check your connection and try again.")}</p>`})
function questions(ids){const plain=s=>String(s||"").replace(/[\u064b-\u0652\u0670\u0640]/g,"").replace(/[إأآٱ]/g,"ا").toLowerCase()
const Q=[];(d.q||[]).forEach(([p,o,s])=>Q.push({type:"mcq",key:("m:"+p).slice(0,180),prompt:p,options:shuffle(o.map((t,k)=>({t,ok:k===0}))),solution:o[0],src:s}))
pool.mcq.forEach(m=>Q.push(mcqQ(m)))
pool.tf.forEach(t=>Q.push(tfQ(t,T)))
if(Q.length<5)shuffle(pool.pairs.filter(p=>p.b||young)).slice(0,6).forEach(p=>{const q=pairQ(pool,p,"ab",3,T)||pairQ(pool,p,"ba",3,T)
if(q&&!q.options.every(o=>o.t||drawn(o.icon)))return
if(q){const m=q.prompt.match(/^ما معنى (.+)؟$/)
if(m)q.prompt=`اختر ما يناسب ${m[1]}`
Q.push(q)}})
const left=shuffle(Q)
return ids.map(id=>{const key=plain(nm(id)).replace(/^(?:ال|the )/,""),has=s=>plain(s).includes(key)
const ok=q=>q.type==="tf"||!has(q.solution)
const rank=left.map((q,k)=>({k,v:ok(q)?(has(q.prompt)?3:0)+(q.type==="mcq"?1:0):-1})).sort((a,b)=>b.v-a.v)[0]
return rank&&rank.v>=0?left.splice(rank.k,1)[0]:null})}function start(G){const mine=shuffle(d.p).slice(0,5).map(([id,s])=>({id,s,mine:true}))
shuffle(d.f||[]).slice(0,5-mine.length).forEach(id=>mine.push({id}))
const ord=["u","g","l","a","e","f","s","n","w"],S=mine.sort((a,b)=>ord.indexOf(viewOf(a.id,P))-ord.indexOf(viewOf(b.id,P))),n=S.length
const qs=questions(S.map(s=>s.id)),max=S.reduce((m,s,k)=>m+2+(qs[k]?1:0),0),missed=[]
let i=0,pts=0
const land=(o,cls)=>Object.entries(o).map(([k,v])=>`<path data-id="${k}" class="${cls}" d="${Array.isArray(v)?v[2]:v}"/>`).join("")
root.querySelector(".mj").innerHTML=`<div class="gg-top"><div class="gg-steps" aria-hidden="true">${"<i></i>".repeat(n)}</div><p class="gg-count"><span>${T("المحطة","Stop")} <b data-i>1</b> ${T("من","of")} ${n}</span><span>${T("النقاط","Points")} <b data-p>0</b></span></p></div>\n        <div class="mj-main"><div class="mj-side"></div><div class="mj-map" tabindex="0" role="application" aria-label="${T("الخريطة. حرّك المؤشر بالأسهم، واضغط Enter لتختار.","Map. Move the pointer with the arrow keys and press Enter to choose.")}"><svg xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><g data-l="w">${land(G.w,"c")}</g><g data-l="g">${land(G.g,"c")}</g><g data-l="u">${land(G.nb,"c")}${land(G.u,"e")}</g><g data-l="line"></g><g data-l="lab"></g><g data-l="pin"></g></svg>\n        <span class="mj-n" aria-hidden="true"><b>${T("ش","N")}</b>${drawn("🧭")}</span></div></div>`
const map=root.querySelector(".mj-map"),svg=map.querySelector("svg"),side=root.querySelector(".mj-side"),lay=k=>svg.querySelector(`[data-l="${k}"]`)
let vb=null,vk="",anim=0
const trail=[]
const px=()=>vb[2]/Math.max(1,map.clientWidth)
const setVB=b=>{vb=b
svg.setAttribute("viewBox",b.map(v=>+v.toFixed(3)).join(" "))
paint()}
const fit=([w,s,e,nn])=>{let x=X(w),y=Y(nn),W=X(e)-x,H=Y(s)-y
const r=map.clientWidth/Math.max(1,map.clientHeight)
if(W/H<r){x-=(H*r-W)/2
W=H*r}else{y-=(W/r-H)/2
H=W/r}return[x,y,W,H]}
let cur=null
const go=(box,done)=>{cur=box
const to=fit(box)
cancelAnimationFrame(anim)
if(!vb||calm){setVB(to)
return done&&done()}const from=vb.slice(),t0=performance.now(),D=750
const f=t=>{if(!alive(map))return
const k=Math.min(1,(t-t0)/D),z=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2
setVB(from.map((v,j)=>v+(to[j]-v)*z))
if(k<1)anim=requestAnimationFrame(f)
else done&&done()}
anim=requestAnimationFrame(f)}
const layers=v=>{lay("w").style.display=v==="u"||v==="g"?"none":""
lay("g").style.display=v==="g"||v==="l"?"":"none"
lay("u").style.display=v==="u"?"":"none"}
let labels=[],pin=null,cursor=null
const text=(lo,la,t,cls,o)=>`<text data-lab="${o||""}" class="${cls}" x="${X(lo)}" y="${Y(la)}" font-size="${(map.clientWidth<520?14:17)*px()}" stroke-width="${4*px()}" text-anchor="middle" dominant-baseline="middle">${esc(t)}</text>`
function paint(){const u=px()
lay("line").innerHTML=trail.length?`<path class="mj-trail" d="M${trail.map(s=>X(P[s.id][3]).toFixed(2)+" "+Y(P[s.id][4]).toFixed(2)).join("L")}" stroke-width="${3*u}" stroke-dasharray="${2*u} ${7*u}"/>`+trail.map(s=>`<circle class="mj-dot" cx="${X(P[s.id][3])}" cy="${Y(P[s.id][4])}" r="${5.5*u}" stroke-width="${2.5*u}"/>`).join(""):""
lay("lab").innerHTML=labels.map(([lo,la,t,a,b,cls,o])=>(a!=null?`<path class="mj-lead" d="M${X(lo)} ${Y(la)}L${X(a)} ${Y(b)}" stroke-width="${1.4*u}"/><circle class="mj-ld" cx="${X(a)}" cy="${Y(b)}" r="${2.6*u}"/>`:"")+text(lo,la,t,cls||"mj-lab",o)).join("");(()=>{const R=map.getBoundingClientRect(),m=svg.getScreenCTM()
if(!m||!m.a)return
const vw=R.width/m.a,vx=(R.left-m.e)/m.a
lay("lab").querySelectorAll("text").forEach((e,i)=>{const h=e.getComputedTextLength()/2+6*u,x=+e.getAttribute("x"),nx=Math.max(vx+h,Math.min(vx+vw-h,x))
if(!h||Math.abs(nx-x)<.01||vw<2*h)return
e.setAttribute("x",nx)
const L=labels[i]
if(!L||L[3]==null)return
const ax=X(L[3]),ay=Y(L[4]),y=Y(L[1])
if(Math.abs(ax-nx)<h+2*u&&Math.abs(ay-y)<15*u)e.setAttribute("y",ay+17*u)})})()
lay("pin").innerHTML=(pin?pin.bad?`<path class="mj-x" d="M${X(pin.lo)-8*u} ${Y(pin.la)-8*u}l${16*u} ${16*u}m0 ${-16*u}l${-16*u} ${16*u}" stroke-width="${5*u}"/>`:`<circle class="mj-ring" cx="${X(pin.lo)}" cy="${Y(pin.la)}" r="${7*u}" stroke-width="${3*u}"/><path class="mj-tip" d="M${X(pin.lo)-9*u} ${Y(pin.la)-15*u}h${18*u}L${X(pin.lo)} ${Y(pin.la)-3*u}z"/><circle class="mj-head" cx="${X(pin.lo)}" cy="${Y(pin.la)-38*u}" r="${27*u}" stroke-width="${3.5*u}"/><image href="art/salem/head.webp" x="${X(pin.lo)-24*u}" y="${Y(pin.la)-62*u}" width="${48*u}" height="${48*u}"/>`:"")+(cursor?`<circle class="mj-cur" cx="${X(cursor[0])}" cy="${Y(cursor[1])}" r="${13*u}" stroke-width="${3*u}"/>`:"")}const ro=window.ResizeObserver&&new ResizeObserver(()=>{if(!alive(map))return ro.disconnect()
if(cur){cancelAnimationFrame(anim)
setVB(fit(cur))}})
if(ro)ro.observe(map)
const say=(ok,h,end)=>{const f=side.querySelector(".gg-fb")
f.className="gg-fb "+(ok?"ok":"no")+(end?" end":"")
f.innerHTML=h}
const step=st=>{const s=root.querySelectorAll(".gg-steps i")
s.forEach((e,k)=>e.classList.toggle("now",k===i))
if(st)s[i].classList.add(st)
root.querySelector("[data-i]").textContent=i+1
root.querySelector("[data-p]").textContent=pts}
const at=(cx,cy)=>{const e=document.elementFromPoint(cx,cy)
return e&&svg.contains(e)&&e.dataset?e.dataset.id||"":""}
const near=(cx,cy,r,f)=>{if(f(at(cx,cy)))return true
for(const q of[r/2,r])for(let a=0;a<8;a++)if(f(at(cx+q*Math.cos(a*Math.PI/4),cy+q*Math.sin(a*Math.PI/4))))return true
return false}
function hit(id,cx,cy,lo,la){const[k,,,a,b,r]=P[id],tol=Math.max(r,20*px()/20*111*Math.cos(la*RAD))
if(SEA[id])return!at(cx,cy)&&SEA[id].some(([w,s,e,n])=>lo>=w&&lo<=e&&la>=s&&la<=n)
if(k==="K")return CONT[id].test((G.w[at(cx,cy)]||[])[1]||"")
if(k==="L")return NILE.slice(1).some((q,j)=>{const p=NILE[j]
for(let z=0;z<=1;z+=.1)if(km(lo,la,p[0]+(q[0]-p[0])*z,p[1]+(q[1]-p[1])*z)<=Math.max(70,tol))return true
return false})
if(k==="E"||k==="C"){const same=id==="MAR"?["MAR","SAH"]:[id]
return near(cx,cy,k==="E"?9:11,x=>same.includes(x))||r>0&&km(lo,la,a,b)<=r}return km(lo,la,a,b)<=tol}const nameAt=(cx,cy)=>{const x=at(cx,cy)
return!x||x==="nz"?"":P[x]?nm(x):!en&&G.w[x]?G.w[x][0]:""}
const DIR=en?["east","north-east","north","north-west","west","south-west","south","south-east"]:["الشرق","الشمال الشرقي","الشمال","الشمال الغربي","الغرب","الجنوب الغربي","الجنوب","الجنوب الشرقي"]
const dir=(lo,la,id)=>DIR[Math.round(Math.atan2(-(Y(P[id][4])-Y(la)),X(P[id][3])-X(lo))/Math.PI*4+8)%8]
const light=id=>{svg.querySelectorAll(".on").forEach(e=>e.classList.remove("on"))
if(!id)return
const k=P[id][0]
if(k==="K")svg.querySelectorAll('[data-l="w"] path').forEach(e=>{if(CONT[id].test((G.w[e.dataset.id]||[])[1]||""))e.classList.add("on")})
else if(k==="E"||k==="C")svg.querySelectorAll(`[data-id="${id}"]`).forEach(e=>e.classList.add("on"))}
const draw=()=>{const s=S[i],id=s.id,v=viewOf(id,P),full=2+(qs[i]?1:0)
let got=0,tries=0
step()
pin=null
cursor=null
light(null)
if(v!==vk){trail.length=0
vk=v
layers(v)}if(young){const k=P[id][0]
if(v==="u"&&k==="E")labels=Object.entries(LAB).map(([e,[x,y,a,b]])=>[x,y,nm(e),a,b,"",e])
else labels=[id,...shuffle(Object.keys(P).filter(o=>o!==id&&P[o][0]===k&&viewOf(o,P)===v&&!(k==="P"&&v==="u"&&km(P[o][3],P[o][4],P[id][3],P[id][4])<60))).filter((o,j,A)=>A.slice(0,j).every(z=>km(P[o][3],P[o][4],P[z][3],P[z][4])>(v==="w"?2500:v==="u"?60:500))).filter(o=>km(P[o][3],P[o][4],P[id][3],P[id][4])>(v==="w"?2500:v==="u"?60:500)).slice(0,3)].map(o=>[P[o][3],P[o][4],nm(o),null,null,"",o])}else labels=[]
side.innerHTML=`<div class="mj-ask"><small class="${s.mine?"":"x"}">${s.mine?T("مكان من درسك","A place in your lesson"):T("محطة إضافية","Bonus stop")}</small><h3>${sign(id,P)}<span>${esc(nm(id))}</span></h3><p data-ask>${young?T("ابحث عن الاسم على الخريطة، ثم المسه.","Find the name on the map, then tap it."):T("أين يقع هذا المكان؟ المسه على الخريطة.","Where is this place? Tap it on the map.")}</p></div><div class="mj-src" hidden></div><div class="gg-why" hidden><h4></h4><div></div></div><div class="gg-fb" aria-live="polite"></div>`
go(VIEW[v])
map.classList.add("live")
const solved=ok=>{map.classList.remove("live")
cursor=null
light(id)
const[,,,a,b]=P[id]
pin={lo:a,la:b}
labels=labels.filter(l=>l[2]!==nm(id)&&young)
labels.push([a,b-0,nm(id),null,null,"mj-lab big"])
labels[labels.length-1][1]=LA(Y(b)+24*px())
trail.push(s)
const g=ok?tries===1?2:1:0
got+=g
pts+=g
if(!ok)missed.push({prompt:T(`أين يقع هذا المكان على الخريطة: ${nm(id)}؟`,`Where is this on the map: ${nm(id)}?`),solution:s.s||T("انظر إلى موقعه على الخريطة مرّة أخرى.","Look at its position on the map again.")})
root.querySelector("[data-p]").textContent=pts
SND.p(ok?"coin":"no")
if(cur!==VIEW[v])go(VIEW[v],()=>{labels[labels.length-1][1]=LA(Y(b)+24*px())
paint()})
else paint()
say(ok,`<b>${ok?tries===1?T("وصلت من أوّل محاولة.","Found it first time."):T("أحسنت، وصلت.","Well done, you found it."):T("هذا مكانه على الخريطة. تأمّله جيّدًا.","This is where it is. Take a good look.")}</b>`)
side.querySelector("[data-ask]").hidden=true
if(s.s){const e=side.querySelector(".mj-src")
e.hidden=false
e.innerHTML=`<b>${T("من درسك","From your lesson")}</b><p dir="auto">${esc(s.s)}</p>`}ask()}
const next=()=>{const b=document.createElement("button")
b.type="button"
b.className="gg-go"
b.textContent=i===n-1?T("النتيجة","Result"):T("المحطة التالية","Next stop")
step(got===full?"won":"part")
b.onclick=()=>{if(!alive(b))return
i++
if(i<n){draw()
show()}else finish("mapj",pts,max,{title:T("رحلة الخريطة","Map journey"),sub:T("نقطتان لكلّ مكان من أوّل محاولة، ونقطة لكلّ سؤال.","Two points for each place found first time, one for each question."),missed})}
side.querySelector(".gg-fb").append(b)
b.focus({preventScroll:true})
if(map.clientWidth>side.clientWidth*.9)b.scrollIntoView({block:"nearest"})}
const ask=()=>{const q=qs[i]
if(!q)return next()
const w=side.querySelector(".gg-why")
w.hidden=false
const h=w.querySelector("h4"),host=w.querySelector("div")
h.textContent=q.prompt
h.dir="auto"
const O=q.type==="tf"?[{t:T("صحيح","True"),ok:q.answer},{t:T("خطأ","False"),ok:!q.answer}]:q.options
host.className=q.type==="tf"?"two":""
if(q.type==="tf")h.insertAdjacentHTML("beforebegin",`<small class="mj-tf">${T("هل هذه العبارة صحيحة؟","Is this statement true?")}</small>`)
host.innerHTML=O.map((o,k)=>`<button type="button" class="gg-opt" data-o="${k}" dir="auto">${o.icon?drawn(o.icon):""}<span>${esc(o.t||"")}</span></button>`).join("")
if(map.clientWidth>side.clientWidth*.9)w.scrollIntoView({block:"nearest",behavior:calm?"auto":"smooth"})
host.querySelectorAll("button").forEach(b=>b.onclick=()=>{const ok=O[+b.dataset.o].ok
host.querySelectorAll("button").forEach((x,k)=>{x.disabled=true
if(O[k].ok)x.classList.add("ok")})
if(!ok){b.classList.add("no")
missed.push(q)}else{got++
pts++}SND.p(ok?"ok":"no")
root.querySelector("[data-p]").textContent=pts
say(ok,`<b>${ok?T("إجابة صحيحة.","Correct."):T("الجواب الصحيح ملوّن بالأخضر.","The right answer is marked in green.")}</b>${q.src&&!ok?`<p dir="auto">${esc(q.src)}</p>`:""}`,true)
next()})}
const tap=(cx,cy)=>{if(!map.classList.contains("live"))return
cancelAnimationFrame(anim)
if(cur)setVB(fit(cur))
const r=svg.getBoundingClientRect(),lo=LO(vb[0]+(cx-r.left)/r.width*vb[2]),la=LA(vb[1]+(cy-r.top)/r.height*vb[3])
tries++
const lab=[...svg.querySelectorAll("[data-lab]")].find(t=>{const q=t.getBoundingClientRect()
return t.dataset.lab&&cx>=q.left-3&&cx<=q.right+3&&cy>=q.top&&cy<=q.bottom}),on=lab&&lab.dataset.lab
if(on?on===id:hit(id,cx,cy,lo,la))return solved(true)
if(tries===2)return solved(false)
const was=on?nm(on):nameAt(cx,cy)
pin={lo,la,bad:true}
paint()
SND.p("no")
say(false,`<b>${was&&was!==nm(id)?T(`هذا المكان هو: ${esc(was)}.`,`That is ${esc(was)}.`):T("ليس هنا.","Not here.")}</b><p>${km(lo,la,P[id][3],P[id][4])>25&&!SEA[id]?T(`اتّجه من نقطتك نحو ${dir(lo,la,id)}. قرّبنا لك الخريطة، فحاول مرّة أخرى.`,`Go ${dir(lo,la,id)} from your point. The map is closer now. Try again.`):T("قرّبنا لك الخريطة، فحاول مرّة أخرى.","The map is closer now. Try again.")}</p>`)
const[w,s0,e,nn]=VIEW[v],k=v==="w"?.7:.62,W=(e-w)*k,H=(nn-s0)*k,z=(c,a,b,L)=>Math.max(a,Math.min(b-L,c-L*(.3+Math.random()*.4)))
const x0=z(P[id][3],w,e,W),y0=z(P[id][4],s0,nn,H)
setTimeout(()=>{if(alive(map)&&S[i]===s&&map.classList.contains("live")){pin=null
go([x0,y0,x0+W,y0+H])}},calm?0:900)}
map.onclick=e=>tap(e.clientX,e.clientY)
map.onkeydown=e=>{const m={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key]
if(!map.classList.contains("live"))return
const c=cursor?[X(cursor[0]),Y(cursor[1])]:[vb[0]+vb[2]/2,vb[1]+vb[3]/2]
if(m){e.preventDefault()
const q=vb[2]/40
cursor=[LO(Math.max(vb[0],Math.min(vb[0]+vb[2],c[0]+m[0]*q))),LA(Math.max(vb[1],Math.min(vb[1]+vb[3],c[1]+m[1]*q)))]
paint()}else if(e.key==="Enter"||e.key===" "){e.preventDefault()
const r=svg.getBoundingClientRect()
tap(r.left+(c[0]-vb[0])/vb[2]*r.width,r.top+(c[1]-vb[1])/vb[3]*r.height)}}}
const show=()=>{const a=side.querySelector(".mj-ask").getBoundingClientRect(),m=map.getBoundingClientRect()
if(a.top<60||m.bottom>innerHeight)root.querySelector(".mj").scrollIntoView({block:"start",behavior:calm?"auto":"smooth"})}
draw()
show()}}return{load,card,play}}()
window.HiraNums=(()=>{let D={g:{n:[[170,170,430,891,0,340],[172,143,611,3722,54,433],[171,142,547,3735,50,430],[176,144,553,3740,51,442],[181,148,762,4043,52,450],[147,120,614,3918,51,409],[161,129,724,3907,48,459],[171,140,754,4174,55,479],[166,138,627,4315,50,474],[176,120,751,4755,59,514],[208,152,867,5157,66,604],[218,160,906,5491,72,601],[211,142,831,5401,64,607]],x:[[170,170,430,892,0,340],[104,104,409,3120,40,275],[95,95,370,2904,40,248],[97,95,371,3019,40,250],[97,93,357,2932,40,264],[94,92,348,3204,40,260],[94,92,421,3436,40,242],[105,101,443,3548,42,260],[100,96,431,3833,42,249],[101,100,453,3826,42,257],[132,102,516,3902,45,339],[89,86,353,2601,32,212],[77,73,300,2881,30,183]]},all:[3851,3315,14523,91606,1218,10125],sub:{n:[[48,98,24,0],[32,57,54,29],[32,56,54,29],[34,56,57,29],[32,56,64,29],[30,58,38,21],[33,83,24,21],[33,77,40,21],[32,83,30,21],[32,61,28,55],[29,67,57,55],[29,67,67,55],[28,88,40,55]],x:[[48,98,24,0],[34,30,40,0],[33,22,40,0],[35,22,40,0],[32,22,43,0],[30,22,42,0],[33,22,39,0],[33,22,50,0],[32,24,44,0],[32,22,47,0],[56,22,54,0],[29,0,60,0],[28,0,49,0]]}}
const ok=d=>d&&Array.isArray(d.all)&&d.all.length===6&&d.all.every(x=>x>0)&&d.g&&["n","x"].every(t=>Array.isArray(d.g[t])&&d.g[t].length===13&&d.g[t].every(r=>r.length===6))
const floor2=n=>{const p=10**Math.max(0,String(n).length-2)
return Math.floor(n/p)*p}
const NF=new Intl.NumberFormat("en-US"),fmt=n=>NF.format(n)
const odo=s=>`<bdi class="hn-odo" dir="ltr" aria-hidden="true">${[...s].map(c=>/\d/.test(c)?`<span class="hn-d" style="--d:${c}"><i><span>0</span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span></i></span>`:`<span class="hn-c">${c}</span>`).join("")}</bdi><span class="hn-sr">${s}</span>`
const html=en=>{const T=(a,b)=>en?b:a
const M=[["lessons",T("الدروس","Lessons")],["books",T("الكتب المصوّرة","Illustrated books")],["games",T("الألعاب التعليمية","Learning games")],["questions",T("الأسئلة","Questions")],["tests",T("الاختبارات","Tests")],["sheets",T("أوراق العمل والأنشطة","Worksheets and activities")]]
return`<section class="hn no-tr" id="hnSec" dir="${en?"ltr":"rtl"}" aria-labelledby="hnH"><div class="wrap"><div class="hn-box">\n      <h2 id="hnH">${T("في حراء","Inside Hiraa")}</h2>\n      <dl class="hn-row">${M.map((m,i)=>`<div data-k="${m[0]}"><dt>${m[1]}</dt><dd class="hn-n">${odo("+"+fmt(floor2(D.all[i])))}</dd>${/books|games|sheets/.test(m[0])?`<dd class="hn-x"><button type="button" data-x="${m[0]}" aria-expanded="false" aria-controls="hnShow">${m[0]==="games"?T("جرّب لعبة","Try one"):T("شاهد مثالًا","See one")}</button></dd>`:""}</div>`).join("")}</dl>\n      <div class="hn-show" id="hnShow" hidden></div>\n      <div class="hn-pick"><p id="hnP">${T("تصفّح حسب الصف","Browse by grade")}</p>\n        <div class="hn-rail" role="group" aria-labelledby="hnP"><img class="hn-plane" src="art/home/sky/plane.webp" alt="" width="455" height="240" loading="lazy">\n          ${[["all",T("الكل","All"),T("كل الصفوف","All grades")],["0",T("الروضة","KG"),T("الروضة","KG")]].concat(Array.from({length:12},(_,i)=>[String(i+1),String(i+1),T("الصف ","Grade ")+(i+1)])).map(x=>`<button type="button" data-g="${x[0]}" aria-label="${x[2]}" aria-pressed="${x[0]==="all"}"><span>${x[1]}</span></button>`).join("")}</div>\n        <p class="hn-sub" hidden></p>\n        <div class="hn-foot" hidden><div class="hn-tr" role="group" aria-label="${T("المسار","Track")}"><button type="button" data-t="n" aria-pressed="${!en}">${T("الناطقون بالعربية","Arabic speakers")}</button><button type="button" data-t="x" aria-pressed="${!!en}">${T("غير الناطقين بها","Non-Arabic speakers")}</button></div><a class="btn btn-primary" href="#/try"></a></div>\n        <p class="hn-sr" aria-live="polite"></p></div>\n    </div></div></section>`}
let samP=null
const sam=()=>samP||(samP=Promise.all(["art/home/nums.json","art/home/shelf/shelf.json","art/home/best.json"].map(u=>fetch(u).then(r=>{if(!r.ok)throw 0
return r.json()}))).catch(e=>{samP=null
throw e}))
const E=t=>String(t).replace(/[&<>"']/g,m=>"&#"+m.charCodeAt(0)+";")
function mount(en,o){o=o||{}
const fresh=o.fresh,img=o.img||(f=>f)
const S=document.getElementById("hnSec")
if(!S)return
const T=(a,b)=>en?b:a,cells=[...S.querySelectorAll(".hn-row>div")],rail=S.querySelector(".hn-rail"),plane=S.querySelector(".hn-plane"),foot=S.querySelector(".hn-foot"),live=S.querySelector("[aria-live]"),cta=foot.querySelector("a")
const calm=matchMedia("(prefers-reduced-motion: reduce)").matches
let g="all",t=en?"x":"n"
const box=S.querySelector(".hn-show"),subL=S.querySelector(".hn-sub")
let open=null,seq=0
const name=x=>+x===0?T("الروضة","KG"):T("الصف ","Grade ")+x
async function sample(k){open=k
const n=++seq
S.querySelectorAll("[data-x]").forEach(b=>b.setAttribute("aria-expanded",String(b.dataset.x===k)))
if(!k){hush()
box.hidden=true
box.innerHTML=""
return}let J
try{J=await sam()}catch(e){if(n===seq){box.hidden=false
box.innerHTML=`<p>${T("تعذّر تحميل المثال. حاول مرة أخرى.","Could not load the example. Please try again.")}</p>`}return}if(n!==seq)return
const y=+g,i=y-1,ltr=t==="x",dir=ltr?"ltr":"rtl",lang=ltr?"en":"ar",close=`<button type="button" class="hn-close" aria-label="${T("إغلاق المثال","Close example")}"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`
const head=a=>`<h3 tabindex="-1">${a}</h3>`
box.hidden=false
hush()
box.classList.toggle("hn-best",g==="all")
if(g==="all")return best(k,J[2][k][t],close)
if(k==="books"){const sh=J[1],pick=["islamic","arabic","social"].map((q,s)=>{const b=(sh[q+"-"+(ltr?"NN":"N")]||[]).find(b=>(y===0?/KG2/:new RegExp("Y"+y+"(-|$)")).test(b[0]))
return b&&[...b,SUBJ[s]]})
const bs=pick.filter(Boolean),used=new Set,hue=bs.map(b=>{const m=/T(\d+)-[A-Z]+(\d+)/.exec(b[0])||[0,0,0]
let c=(+m[1]*2+ +m[2])%5
while(used.has(c))c=(c+1)%5
used.add(c)
return c})
const shelf=back=>{hush()
box.innerHTML=close+head(T("من كتب ","Books from ")+name(y))+`<p class="hn-say">${T("اضغط كتابًا لتفتحه.","Choose a book to open it.")}</p><ul class="hn-bk">${bs.map((b,q)=>{const l=isL(b[1])
return`<li style="--i:${q}"><button type="button" class="hn-b3${l?" hn-l":""}" data-b="${q}" style="--c1:${COL[hue[q]][0]};--c2:${COL[hue[q]][1]}"><span class="hn-cu" aria-hidden="true"><span class="hn-cb"></span><span class="hn-ce"></span><span class="hn-cs"></span>${face(b[1],img(b[2]))}</span><b dir="auto">${E(b[1])}</b><small>${b[3]}</small></button></li>`}).join("")}</ul>`
box.querySelectorAll(".hn-bk img").forEach(m=>{m.onerror=()=>m.remove()})
box.querySelector(".hn-close").onclick=shut
const B=[...box.querySelectorAll(".hn-b3")]
B.forEach(b=>{b.onclick=()=>turn(+b.dataset.b)
if(!calm){b.onpointermove=e=>{if(e.pointerType!=="mouse")return
const q=b.getBoundingClientRect()
b.style.setProperty("--ry",((e.clientX-q.left)/q.width-.5)*44+"deg")
b.style.setProperty("--rx",(.5-(e.clientY-q.top)/q.height)*14+"deg")}
b.onpointerleave=()=>{b.style.removeProperty("--ry")
b.style.removeProperty("--rx")}}})
if(back!=null){box.querySelector(".hn-bk").classList.add("hn-still")
B[back].focus({preventScroll:true})}}
const turn=async q=>{const b=bs[q]
let F={}
try{F=await(firstP||(firstP=fetch("art/home/shelf/first.json").then(r=>{if(!r.ok)throw 0
return r.json()})))}catch(e){firstP=null}if(n!==seq)return
const f=F[b[0]]||{n:0,p:[["",b[1],""]]}
box.innerHTML=close+head(`<bdi>${E(b[1])}</bdi>`)+`<p class="hn-of"><span>${b[3]}</span></p><div class="hn-in"></div><button type="button" class="hn-rt">${T("أعد الكتاب إلى الرف","Back to the shelf")}</button>`
reader(box.querySelector(".hn-in"),{t:b[1],n:f.n,p:f.p.map((x,z)=>z?x:[b[2],x[1],x[2]])},COL[hue[q]],`#/try?g=${g}&t=${t}`)
box.querySelector(".hn-rt").onclick=()=>shelf(q)
box.querySelector(".hn-close").onclick=shut
box.querySelector("h3").focus({preventScroll:true})}
const shut=()=>{const b=S.querySelector(`[data-x="${k}"]`)
sample(null)
b.focus()}
shelf()}else if(k==="sheets"){const ti=J[0].sheets[t][i],f=`art/home/sheets/${ltr?"NN":"N"}-${y}.webp`
box.innerHTML=close+head(T("ورقة عمل من ","A worksheet from ")+name(y))+`<figure class="hn-sh"><img src="${f}" alt="${T("أول ورقة من درس: ","First sheet of the lesson: ")}${E(ti)}" width="900" height="1312"><figcaption><bdi>${E(ti)}</bdi></figcaption></figure>`}else{const L=J[0].games[t][i],w=L.slice(1),m=[w[1],w[2],w[0]]
if(Math.random()<.5)m.reverse()
let sel=null,left=3
box.innerHTML=close+head(T("لعبة مطابقة من ","A matching game from ")+name(y))+`<p class="hn-say" role="status">${T("اختر كلمة، ثم اختر معناها.","Choose a word, then its meaning.")}</p><div class="hn-gm" dir="${dir}" lang="${lang}"><div>${w.map(a=>`<button type="button" data-w="${E(a[0])}" aria-pressed="false">${E(a[0])}</button>`).join("")}</div><div>${m.map(a=>`<button type="button" data-m="${E(a[0])}">${E(a[1])}</button>`).join("")}</div></div><p class="hn-from">${T("من درس: ","From the lesson: ")}<bdi>${E(L[0])}</bdi></p>`
const say=box.querySelector(".hn-say"),W=[...box.querySelectorAll("[data-w]")]
box.querySelector(".hn-gm").onclick=e=>{const b=e.target.closest("button")
if(!b||b.disabled)return
if(b.dataset.w){sel=b
W.forEach(x=>x.setAttribute("aria-pressed",String(x===b)))
return}if(!sel){say.textContent=T("اختر كلمة أولًا.","Choose a word first.")
return}if(b.dataset.m===sel.dataset.w){[b,sel].forEach(x=>{x.disabled=true
x.classList.add("hn-ok"+(4-left))
x.setAttribute("aria-pressed","false")})
sel=null
left--
say.textContent=left?T("صحيح! أكمل الباقي.","Correct! Keep going."):T("أحسنت! طابقت الكلمات كلها.","Well done! You matched them all.")}else{say.textContent=T("ليس هذا معناها. حاول مرة أخرى.","Not that one. Try again.")
b.classList.remove("hn-no")
void b.offsetWidth
b.classList.add("hn-no")}}}box.querySelector(".hn-close").onclick=()=>{const b=S.querySelector(`[data-x="${k}"]`)
sample(null)
b.focus()}}let subj=0,snd=null
const hush=()=>{if(snd){snd.pause()
snd=null}}
const SUBJ=[T("التربية الإسلامية","Islamic Education"),T("اللغة العربية","Arabic"),T("الدراسات الاجتماعية","Social Studies")]
const COL=[["#2467A6","#17466F"],["#7D6BB5","#574889"],["#CC4E58","#98323B"],["#2F8558","#1D5C3B"],["#1F7B88","#13545E"]]
let firstP=null
const isL=x=>!/[\u0621-\u064a]/.test(x),face=(ti,src)=>{const c=ti.replace(/[\u064B-\u0652\u0670]/g,"").length
return`<span class="hn-cf"><b class="${c>30?"xs":c>17?"sm":""}" dir="auto">${E(ti)}</b><img src="${E(src)}" alt=""></span>`}
const voice=(au,l,files)=>{const lab=on=>{au.setAttribute("aria-pressed",String(on))
au.textContent=on?l?"Stop":"أوقف":l?"Listen":"استمع"}
lab(false)
au.onclick=()=>{if(snd){hush()
return lab(false)}const q=files().slice(),next=()=>{const a=snd=new Audio((window.HIRAA_CONFIG||{}).supabaseUrl+"/storage/v1/object/public/reader-audio/"+encodeURIComponent(q.shift()))
a.onended=a.onerror=()=>{if(snd!==a)return
if(q.length)next()
else{snd=null
lab(false)}}
a.play().catch(()=>a.onerror())}
lab(true)
next()}
return lab}
function reader(h,b,c,href){const l=isL(b.t),S=[]
for(let z=0;z<b.p.length;z++){if(z&&!b.p[z][0]&&b.p[z+1]&&!b.p[z+1][0]){S.push([z,z+1])
z++}else S.push([z])}h.innerHTML=`<div class="hn-rd" dir="${l?"ltr":"rtl"}"></div><div class="hn-nv" dir="${l?"ltr":"rtl"}"><button type="button" data-n="-1">${l?"Back":"السابق"}</button><button type="button" class="hn-au"></button><button type="button" data-n="1">${l?"Next":"التالي"}</button></div>`
let i=0
const book=spread(h.querySelector(".hn-rd"),c),au=h.querySelector(".hn-au"),nv=h.querySelectorAll("[data-n]"),fl=()=>(S[i]||[]).map(z=>b.p[z][2]).filter(Boolean),lab=voice(au,l,fl),last=b.p.map(x=>x[0]).filter(Boolean).pop()
const pic=f=>`<img src="${E(img(f))}" alt="" width="900" height="600">`,txt=z=>`<p>${mark(b.p[z][1])}</p>${b.n?`<small>${l?`Page ${z+1} of ${b.n}`:`الصفحة ${z+1} من ${b.n}`}</small>`:""}`
const draw=d=>{hush()
lab(false)
const s=S[i]
nv[0].disabled=!i
nv[1].disabled=!s
au.hidden=!fl().length
if(!s)book.go(pic(last),`<p dir="auto">${T("ماذا سيحدث بعد ذلك؟","What happens next?")}</p><a class="btn btn-primary" href="${href}">${T("أكمل الكتاب في حراء","Finish the book at Hiraa")}</a>`,d)
else if(s.length>1)book.go(txt(s[0]),txt(s[1]),d)
else book.go(pic(b.p[s[0]][0]||last),txt(s[0]),d,d?"":face(b.t,img(b.p[0][0])))
const nx=S[i+1]
if(nx&&b.p[nx[0]][0])(new Image).src=img(b.p[nx[0]][0])}
nv.forEach(x=>{x.onclick=()=>{i+=+x.dataset.n
draw(+x.dataset.n)}})
draw(0)}function spread(at,c){at.innerHTML=`<div class="hn-op" style="--c1:${c[0]};--c2:${c[1]}"><i class="hn-bd"></i><i class="hn-bd hn-b2"></i><i class="hn-lv"></i><i class="hn-lv"></i><div class="hn-pg"></div></div>`
const op=at.firstChild,pg=op.querySelector(".hn-pg")
let end=null
const half=(k,h)=>`<div class="hn-hf hn-${k}${k==="im"&&!/<img/.test(h)?" hn-t2":""}">${h}</div>`,copy=(k,h)=>half(k,h).replace("<div",'<div aria-hidden="true" inert')
const go=(im,tx,d,cover)=>{if(end)end()
const old=[pg.dataset.i?pg.querySelector(".hn-im").innerHTML:"",pg.dataset.i?pg.querySelector(".hn-tx").innerHTML:""],one=matchMedia("(max-width: 760px)").matches
pg.innerHTML=half("im",im)+half("tx",tx)
pg.dataset.i=1
pg.querySelectorAll("img").forEach(m=>{m.onerror=()=>m.remove()})
pg.querySelector(".hn-tx").setAttribute("aria-live","polite")
if(calm||!cover&&!d)return
const lf=document.createElement("div"),st=document.createElement("div")
lf.className="hn-lf"
lf.setAttribute("aria-hidden","true")
st.className="hn-old"
if(cover){op.classList.add("hn-in1")
lf.innerHTML=cover+(one?"":copy("im",im))}else if(one){lf.innerHTML=`<div class="hn-one">${copy("im",old[0])}${copy("tx",old[1])}</div>`
lf.classList.toggle("hn-bw",d<0)}else if(d>0){lf.innerHTML=copy("tx",old[1])+copy("im",im)
st.innerHTML=copy("im",old[0])}else{lf.innerHTML=copy("tx",tx)+copy("im",old[0])
lf.classList.add("hn-bw")
st.classList.add("hn-e")
st.innerHTML=copy("tx",old[1])}if(st.innerHTML)op.append(st)
op.append(lf)
const T0=setTimeout(()=>end&&end(),1600)
end=()=>{end=null
clearTimeout(T0)
lf.remove()
st.remove()
op.classList.remove("hn-in1")}
lf.addEventListener("animationend",e=>{if(e.target===lf&&end)end()})}
return{go}}const mark=x=>E(x).replace(/\*\*(.*?)\*\*/g,'<b class="hn-t">$1</b>').replace(/\[\[(.*?)\]\]/g,"<b>$1</b>").replace(/\*([^*\n]+)\*/g,"<i>$1</i>").replace(/﴿[^﴾]*﴾/g,a=>`<span class="hn-ay" lang="ar" dir="rtl">${a}</span>`).replace(/\n/g,"<br>")
function best(k,L,close){const b=L[subj],en2=t==="x"&&subj!==1,more=w=>`<a class="btn btn-primary" href="#/try?g=${b.g}&t=${t}">${w}</a>`
box.innerHTML=close+`<h3 tabindex="-1">${{books:T("كتاب من كل مادة","A book from every subject"),games:T("لعبة من كل مادة","A game from every subject"),sheets:T("ورقة عمل من كل مادة","A worksheet from every subject")}[k]}</h3>\n        <div class="hn-sj" role="group" aria-label="${T("المادة","Subject")}">${SUBJ.map((s,i)=>`<button type="button" data-s="${i}" aria-pressed="${i===subj}">${s}</button>`).join("")}</div>\n        <p class="hn-of"><bdi>${E(b.t)}</bdi><span>${name(b.g)}</span></p><div class="hn-in"></div>`
const h=box.querySelector(".hn-in")
if(k==="books")reader(h,b,COL[[0,2,3][subj]],`#/try?g=${b.g}&t=${t}`)
else if(k==="sheets"){const lv=i=>+i===4?T("استدلال وموقف وقرار","Evidence and real life"):T("المستوى ","Level ")+(+i+1)
h.innerHTML=`<div class="hn-ws" tabindex="0" role="region" aria-label="${T("أوراق الدرس","The lesson sheets")}">${Array.from({length:b.n||4},(_,i)=>`<button type="button" data-p="${i+1}" aria-label="${T("كبّر ","Enlarge ")}${lv(i)}"><img src="art/home/best/${b.f}-${i+1}.webp" alt="" width="1000" height="${b.h}" loading="lazy"><span>${lv(i)}</span></button>`).join("")}</div><p class="hn-from">${T("ورقة لكل معيار نجاح، ثم ورقة تطبيق على طبيعة كل مادة. اضغط الورقة لتكبيرها.","One sheet for each success criterion, then one that applies them the way each subject works. Tap a sheet to enlarge it.")}</p>`
h.querySelectorAll("[data-p]").forEach(x=>{x.onclick=()=>{const d=document.createElement("dialog")
d.className="hn-zoom"
d.setAttribute("aria-label",b.t+"، "+lv(x.dataset.p-1))
d.innerHTML=`<button type="button" class="hn-close" aria-label="${T("إغلاق","Close")}">${close.match(/<svg.*<\/svg>/)[0]}</button><div><img src="art/home/best/${b.f}-${x.dataset.p}.webp" alt="" width="1000" height="${b.h}"></div>`
document.body.append(d)
d.onclose=()=>{d.remove()
x.focus({preventScroll:true})}
d.onclick=e=>{if(e.target===d||e.target.closest(".hn-close"))d.close()}
d.showModal()}})}else{const n=seq,code=b.c,sid=["islamic","arabic","social"][subj],nat=t==="n"
h.innerHTML=`<div class="hn-play"><p>${T("نفتح اللعبة…","Opening the game…")}</p></div>`
const w=b.words||[]
Promise.all([b.k==="ayamq"&&window.HiraSix.load({code,units:{year_group:b.g,track:nat?"native":"non_native"}},sid,{words:w}),b.k==="infer"&&window.HiraGap.load(code),b.k==="mapj"&&window.HiraMapJ.load(code,b.g,nat)]).then(([six,gap,mapj])=>{const P=h.querySelector(".hn-play")
if(n!==seq||!P||!P.isConnected)return
if(b.k!=="memory"&&!(six||gap||mapj))throw 0
if(mapj)mapj.p=mapj.p.filter(x=>x[1])
P.innerHTML=""
if(six&&six.mawqif){const M=six.mawqif,I=M.I,ok=i=>!/قتل|kill/i.test(I[i][0])
six.mawqif={I:I.map(x=>{const y=x.slice()
y[6]=y[6].filter(ok)
return y}),mw:M.mw.filter(e=>ok(e.m[3]))}}window.HiraArcade.mount(P,{only:b.k,six,gap,mapj,en:t==="x",year:b.g,focusId:"hn",lessons:[{id:"hn",code,title:b.t,items:b.items||[],words:w,quiz:b.quiz||[],rw:[]}],onFinish:()=>more(T("العب بقية الألعاب في حراء","Play the rest at Hiraa"))})}).catch(()=>{const P=h.querySelector(".hn-play")
if(n===seq&&P)P.innerHTML=`<p>${T("تعذّر فتح اللعبة. حاول مرة أخرى.","Could not open the game. Please try again.")}</p>`})}box.querySelectorAll("[data-s]").forEach(x=>{x.onclick=()=>{subj=+x.dataset.s
sample(k).then(()=>{const y=box.querySelector(`[data-s="${subj}"]`)
if(y)y.focus({preventScroll:true})})}})
box.querySelector(".hn-close").onclick=()=>{const x=S.querySelector(`[data-x="${k}"]`)
sample(null)
x.focus()}}S.querySelector(".hn-row").addEventListener("click",e=>{const b=e.target.closest("[data-x]")
if(!b)return
const k=open===b.dataset.x?null:b.dataset.x
sample(k).then(()=>{if(k&&open===k){const h=box.querySelector("h3")
if(h){h.focus({preventScroll:true})
box.scrollIntoView({block:"nearest",behavior:calm?"auto":"smooth"})}}})})
const set=(cell,s)=>{const n=cell.querySelector(".hn-n"),o=n.querySelector(".hn-odo"),now=[...o.children]
n.querySelector(".hn-sr").textContent=s
if(now.length===s.length&&now.every((e,i)=>e.className==="hn-d"?/\d/.test(s[i]):e.textContent===s[i])){now.forEach((e,i)=>{if(e.className==="hn-d")e.style.setProperty("--d",s[i])})
return}n.innerHTML=odo(s)
if(!calm)roll(n)}
const roll=n=>{const D=[...n.querySelectorAll(".hn-d")],v=D.map(e=>e.style.getPropertyValue("--d"))
D.forEach(e=>{e.classList.add("hn-0")
e.style.setProperty("--d",0)})
void n.offsetWidth
D.forEach((e,i)=>{e.classList.remove("hn-0")
e.style.setProperty("--d",v[i])})}
const fly=()=>{const b=rail.querySelector('[aria-pressed="true"]')
plane.style.transform=`translate(${b.offsetLeft+b.offsetWidth/2-plane.offsetWidth/2}px, ${b.offsetTop-plane.offsetHeight+6}px)${T(""," scaleX(-1)")}`}
const show=()=>{const all=g==="all",v=all?D.all.map(floor2):D.g[t][+g]
rail.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.g===g)))
foot.querySelectorAll("[data-t]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.t===t)))
cells.forEach((c,i)=>{c.hidden=!v[i]
if(v[i])set(c,(all?"+":"")+fmt(v[i]))})
foot.hidden=all
const nm=all?"":name(g)
if(!all){cta.textContent=T("جرّب أول درس في "+nm,"Try the first "+nm+" lesson")
cta.href=`#/try?g=${g}&t=${t}`}const sb=!all&&D.sub&&D.sub[t]&&D.sub[t][+g]
subL.hidden=!sb
if(sb)subL.innerHTML=`<b>${T("الدروس في كل مادة:","Lessons by subject:")}</b> `+[T("التربية الإسلامية","Islamic Education"),T("اللغة العربية","Arabic"),T("الدراسات الاجتماعية","Social Studies"),T("السنع","Sanaa")].map((a,i)=>sb[i]?`<span>${a} <bdi>${sb[i]}</bdi></span>`:"").join("")
S.querySelectorAll("[data-x]").forEach(b=>{b.closest(".hn-x").hidden=g==="0"&&b.dataset.x!=="books"})
if(open)sample(g==="0"&&open!=="books"?null:open)
live.textContent=(all?T("كل الصفوف","All grades"):nm)+": "+cells.filter(c=>!c.hidden).map(c=>c.querySelector("dt").textContent+" "+c.querySelector(".hn-n .hn-sr").textContent).join(T("، ",", "))
fly()}
rail.addEventListener("click",e=>{const b=e.target.closest("button")
if(b){g=b.dataset.g
show()}})
foot.addEventListener("click",e=>{const b=e.target.closest("[data-t]")
if(b){t=b.dataset.t
show()}})
if(fresh)fresh.then(d=>{if(ok(d)&&S.isConnected&&JSON.stringify(d)!==JSON.stringify(D)){D=d
show()}},()=>{})
fly()
plane.addEventListener("load",fly)
if(window.ResizeObserver){const ro=new ResizeObserver(()=>{if(S.isConnected)fly()
else ro.disconnect()})
ro.observe(rail)}requestAnimationFrame(()=>requestAnimationFrame(()=>S.classList.add("hn-go")))
if(!calm&&"IntersectionObserver"in window){const io=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){io.disconnect()
cells.forEach(c=>roll(c.querySelector(".hn-n")))}},{threshold:.4})
io.observe(S.querySelector(".hn-row"))}}return{html,mount}})()
window.HiraFlash=function(){"use strict"
const EMO=/[\p{Extended_Pictographic}\uFE0F\u200D\u20E3]/gu
const clean=t=>String(t==null?"":t).replace(/\[\[|\]\]/g,"").replace(EMO,"").replace(/\s+/g," ").trim()
const TASH=/[\u0610-\u061A\u064B-\u065F\u0670\u0640\u06D6-\u06ED]/g
const bare=t=>String(t).replace(TASH,"")
const nrm=t=>bare(String(t).normalize("NFC")).replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/[^\p{L}\p{N}]+/gu," ").trim().toLowerCase()
const picKey=s=>String(s||"").normalize("NFKD").replace(/[\u064B-\u065F\u0670\u0640]/g,"").replace(/[^\p{L}\p{N}]/gu,"").toLowerCase()
const isAr=t=>/[\u0600-\u06FF]/.test(t)
const shuffle=(a,r)=>{a=a.slice()
for(let i=a.length-1;i>0;i--){const j=Math.floor((r||Math.random)()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const uniq=(a,f)=>{const s=new Set
return a.filter(x=>{const k=f(x)
if(!k||s.has(k))return false
s.add(k)
return true})}
function sentences(c){const src=[]
const add=x=>{if(typeof x==="string")src.push(x)}
add((c.read||{}).b);(c.learn||[]).forEach(x=>add(Array.isArray(x)?x[1]:x));(c.key||[]).forEach(add);((c.study||{}).parts||[]).forEach(x=>add(Array.isArray(x)?x[1]:x))
add(c.idea)
const out=[]
src.forEach(t=>clean(t).split(/(?<=[.!؟?])\s+|\n+/).forEach(s=>{s=s.trim()
if(s)out.push(s)}))
return uniq(out,nrm)}const SACRED=/[﴿﴾ﷺۚۖۗ]|صل[ىي] الله عليه|قال تعال|قال الله|رسول الله|النبي|حديث|آية|سورة|دعاء|اللهم|يوم القيامة|رواه|خيركم|رضي الله|عليه السلام|سبحان|الجنة|النار|qur|surah|ayah|hadith|prophet|allah says|messenger|day of judgement|paradise|hellfire/i
const sacred=s=>SACRED.test(bare(s))
function forms(w){const out=[w]
const m=w.match(/^(.*?)\s*[(（]([^)）]+)[)）]\s*$/)
if(m)out.push(m[1],m[2])
if(/\s[/–—-]\s/.test(w))out.push(...w.split(/\s[/–—-]\s/))
return uniq(out.map(x=>x.trim()).filter(x=>nrm(x).length>1),nrm)}function cloze(w,sents,mean,strict){for(const f of forms(w)){if(/[«»'’]/.test(f))continue
const want=nrm(f).split(" ")
for(const s of sents){const tk=s.split(" ")
if(tk.length<4+want.length||tk.length>26||sacred(s)||/[؟?]$/.test(s)||strict&&/[«»“”"]/.test(s)||/…|دورك الان/.test(nrm(s)+s)||(s.match(/[·–|←]/g)||[]).length>1||/^قاموس/.test(bare(s)))continue
const n=tk.map(nrm)
for(let i=0;i+want.length<=tk.length;i++){let pre=""
const eq=(a,b)=>a===b
if(!eq(n[i],want[0])){if(isAr(f)&&/^[وف]/.test(n[i])&&n[i].slice(1)===want[0])pre=n[i][0]
else continue}if(!want.every((x,k)=>k===0||eq(n[i+k],x)))continue
const rest=n.slice(0,i).concat(n.slice(i+want.length)).join(" ")
if((" "+rest+" ").includes(" "+want.join(" ")+" "))break
const lead=(tk[i].match(/^[^\p{L}\p{N}]+/u)||[""])[0],tail=(tk[i+want.length-1].match(/[^\p{L}\p{N}\u0610-\u061A\u064B-\u065F\u0670]+$/u)||[""])[0]
const a=tk.slice(0,i).join(" "),b=tk.slice(i+want.length).join(" ")
if(/^[:：]/.test(tail)&&!nrm(a))break
const mb=bag(mean),sb=new Set(bag(a+" "+b))
if(mb.length>1&&mb.filter(x=>sb.has(x)).length/mb.length>.6)break
return{a:a+(a?" ":"")+lead+pre,b:tail+(b?" "+b:"")}}}}return null}const STOP=new Set("في من على عن الى ان انه التي الذي هو هي هذا هذه ذلك كل لا لم ما او ثم قد كان يكون مع بين بعد قبل عند فقط دائما ابدا جميع تعني غير بلا دون ليس ليست اي حتى the a an is are was were of to in on and or for it its that this with not no never only always all by be as at from has have had do does did".split(" "))
const stem=t=>{let x=t
if(/^[\u0600-\u06FF]/.test(x)){x=x.replace(/^(وال|فال|بال|كال|لل|ال)/,"")
if(x.length>4)x=x.replace(/(ات|ون|ين|ها|هم|ية|ه|ة)$/,"")}else if(x.length>4)x=x.replace(/(ing|ed|es|s)$/,"")
return x}
const bag=t=>uniq(nrm(t).split(" ").filter(x=>x.length>2&&!STOP.has(x)).map(stem).filter(x=>x.length>1),x=>x)
function fix(st,words,sents,o){const m=st.match(/^[«"“]([^»"”]+)[»"”]\s*(?:تَ?عْ?نِ?ي|means?|=)\s*:?/i)||/تعني|means/i.test(bare(st))&&st.match(/[«"“]([^»"”]+)[»"”]/)||st.match(/^([^:：]{2,40})\s*[:：]\s+\S/)
if(m){const w=words.find(x=>forms(x.w).some(f=>nrm(f)===nrm(m[1])))
if(w&&nrm(st).indexOf(nrm(w.m))<0)return{k:"mean",w:w.w,m:w.m}}if(o.subject==="arabic")return null
const B=bag(st)
if(B.length<2)return null
let best=null
sents.forEach(s=>{if(nrm(s)===nrm(st)||s.length>230||/[؟?]$/.test(s))return
const S=new Set(bag(s))
const hit=B.filter(x=>S.has(x)).length
const sc=hit/B.length+hit/Math.max(8,S.size)*.3
if(hit>=2&&hit/B.length>=.6&&(!best||sc>best.sc))best={k:"text",t:s,sc}})
if(best)return{k:"text",t:best.t}
const idea=clean(o.idea)
return idea&&idea.length<230&&!/[؟?]$/.test(idea)?{k:"idea",t:idea}:null}const hash=t=>{let h=2166136261,k=5381
for(const c of t){const x=c.codePointAt(0)
h=Math.imul(h^x,16777619)>>>0
k=Math.imul(k,33)+x>>>0}return h.toString(36)+(k&65535).toString(36)}
const fixKey=(code,st)=>hash(code+"|"+nrm(st)+"|"+String(st).replace(/[^؟?!.()=«»]/g,""))
function build(c,o){o=o||{}
const pics=o.pics||{},S=sentences(c||{})
const C=S.filter(x=>!(o.subject==="arabic"&&/^ا[^ل ]\p{L}{2,}/u.test(nrm(x)))&&!/^i (can|know|will)\b/i.test(x))
let words=(c&&c.words||[]).filter(x=>x&&x[0]&&x[1]).map(x=>({w:clean(x[0]),m:clean(x[1])}))
if(!words.length)words=(o.pairs||[]).filter(x=>x&&x[0]&&clean(x[1])).map(x=>({w:clean(x[0]),m:clean(x[1])}))
words=uniq(words.filter(x=>x.w&&x.m&&nrm(x.w)!==nrm(x.m)),x=>nrm(x.w)).slice(0,24)
words.forEach(x=>{x.id="w:"+x.w
x.img=pics[picKey(x.w)]||""
x.cz=o.noCloze?null:cloze(x.w,C,x.m,o.subject==="islamic")})
const quiz=uniq((c&&c.quiz||[]).filter(q=>q&&q[0]&&typeof q[1]==="boolean").map(q=>({id:"q:"+String(q[0]).slice(0,40),s:clean(q[0]),a:q[1]})),q=>nrm(q.s))
quiz.forEach(q=>{q.img=pics[picKey(q.s)]||""
if(!q.a){const own=o.fixes&&o.code&&o.fixes[fixKey(o.code,q.s)]
q.fix=own?{k:"own",t:own}:fix(q.s,words,S,{subject:o.subject,idea:c.idea})}})
const seen=new Set
quiz.forEach(q=>{if(q.img&&seen.has(q.img))q.img=""
seen.add(q.img)})
return{words,quiz}}const young=g=>g!=null&&g!==""&&+g<=3
const pictured=g=>young(g)||+g>=4&&+g<=8
const tall=g=>young(g)||+g>=4
function deepOf(words,w,g,r,last){const others=f=>shuffle(uniq(words.filter(x=>x!==w&&nrm(x.m)!==nrm(w.m)&&(!f||f(x))),f||(x=>nrm(x.w))).filter(x=>!f||f(x)!==f(w)),r).slice(0,2)
const op={},o2=others(),op2=others(x=>x.img)
if(w.img&&op2.length===2)op.pic={t:"pic",w,o:shuffle([w].concat(op2),r)}
if(w.img&&young(g)&&words.filter(x=>x.img===w.img).length===1)op.name={t:"name",w}
if(w.cz&&o2.length===2)op.cloze={t:"cloze",w,o:shuffle([w].concat(o2),r)}
if(o2.length===2)op.rev={t:"rev",w,o:shuffle([w].concat(o2),r)}
const pref=young(g)?["name","pic","cloze","rev"]:pictured(g)?["pic","cloze","rev"]:["cloze","rev","pic"],av=pref.filter(k=>op[k])
if(!av.length)return{t:"recall",w}
av.sort((a,b)=>(last[a]||0)-(last[b]||0)||pref.indexOf(a)-pref.indexOf(b))
last[av[0]]=(last[av[0]]||0)+1
return op[av[0]]}function daily(L,o){o=o||{}
const last={},per=L.map(x=>{const S=new Set(x.due),W=x.data.words.filter(w=>S.has(w.id)).map(w=>Object.assign(deepOf(x.data.words,w,o.grade,o.rng,last),{item:w})),Q=x.data.quiz.filter(q=>S.has(q.id)).map(q=>({t:"tf",q,item:q}))
return W.concat(Q)})
const steps=[]
for(let i=0;steps.length<(o.max||8)&&per.some(p=>p.length>i);i++)per.forEach(p=>{if(p[i]&&steps.length<(o.max||8))steps.push(p[i])})
return{items:steps.map(s=>s.item),steps}}function round(D,o){o=o||{}
const P=o.prog||{},g=o.grade,r=o.rng,now=o.now||Date.now()
const rank=x=>{const p=P[x.id]
if(!p)return 1
if(p.box<=1)return 0
return new Date(p.due).getTime()<=now?2:3}
const pick=(a,n)=>a.map((x,i)=>[rank(x),i,x]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).slice(0,n).map(x=>x[2])
const W=pick(D.words,4),Q=pick(D.quiz,2)
const last={},deep=W.map(w=>deepOf(D.words,w,g,r,last))
const steps=[]
W.forEach((w,i)=>{steps.push({t:"word",w})
if(i>0)steps.push(deep[i-1])
if(i<Q.length&&i>0)steps.push({t:"tf",q:Q[i-1]})})
const used=new Set(steps.filter(s=>s.t==="tf").map(s=>s.q))
Q.filter(q=>!used.has(q)).forEach(q=>steps.push({t:"tf",q}))
if(W.length)steps.push(deep[W.length-1])
steps.forEach(s=>{s.item=s.w||s.q})
return{items:W.concat(Q),steps}}const nextBox=(prev,ok)=>ok?Math.min(5,Math.max(1,prev||1)+1):1
const DAYS=[1,1,3,7,14,30]
const E=t=>String(t==null?"":t).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[m]))
const D=t=>`<bdi${/[\u0657-\u065E\u0671\u06D6-\u06ED]/.test(t)?' class="fk-mh"':""}>${E(t).replace(/ﷺ/g,'<span class="fk-mh">ﷺ</span>')}</bdi>`
const lamp=n=>`<svg class="fk-lamp s${n}" viewBox="0 0 48 72" aria-hidden="true">${n===2?'<ellipse class="h" cx="24" cy="39" rx="24" ry="25"/>':""}<circle class="r" cx="24" cy="5.500" r="3.500"/><path class="c" d="M13 20.500C13 14 17.500 11 24 8.500C30.500 11 35 14 35 20.500Z"/><rect class="c" x="9.500" y="19.500" width="29" height="4.500" rx="2.250"/><path class="g" d="M12.500 27H35.500L39 57Q24 63.500 9 57Z"/><path class="f" d="M24 32C30 39.500 31.500 43 31.500 46.500A7.500 7.500 0 0 1 16.500 46.500C16.500 43 18 39.500 24 32Z"/>${n===2?'<path class="i" d="M24 42C26.500 45.200 27.200 46.600 27.200 48.200A3.200 3.200 0 0 1 20.800 48.200C20.800 46.600 21.500 45.200 24 42Z"/>':""}<rect class="c" x="15.500" y="63.500" width="17" height="4" rx="2"/></svg>`
const EAR='<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500Z" fill="currentColor"/><path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/></svg>'
function texts(en,grade){const v=(a,b)=>en?b:grade&&grade>4?bare(a):a
return{ask:v("ما مَعْناها؟ قُلْهُ بِصَوْتِكَ أَوَّلًا.","What does it mean? Say it aloud first."),name:v("ما الْكَلِمَةُ؟ قُلْها، ثُمَّ اقْلِبْ.","Which word is it? Say it, then flip."),von:v("الصَّوْتُ يَعْمَلُ","Sound on"),voff:v("الصَّوْتُ مُغْلَقٌ","Sound off"),flip:v("أَقْلِبُ الْبِطاقَةَ","Flip the card"),know:v("عَرَفْتُها","I knew it"),later:v("أُعيدُها بَعْدَ قَليلٍ","Show it again soon"),pic:v("أَيُّ صورَةٍ تَدُلُّ عَلى الْكَلِمَةِ؟","Which picture shows this word?"),rev:v("أَيُّ كَلِمَةٍ هذا مَعْناها؟","Which word has this meaning?"),recall:v("ما الْكَلِمَةُ الَّتي هذا مَعْناها؟ قُلْها أَوَّلًا.","Which word means this? Say it first."),cloze:v("أَيُّ كَلِمَةٍ تُكْمِلُ الْجُمْلَةَ؟ مَعْناها:","Which word completes the sentence? It means:"),tf:v("صَحيحٌ أَمْ خَطَأٌ؟","True or false?"),t:v("صَحيحٌ","True"),f:v("خَطَأٌ","False"),next:v("التّالي","Next"),good:v("أَحْسَنْتَ!","Well done!"),no:v("تَعودُ إِلَيْكَ بَعْدَ قَليلٍ. الصَّوابُ:","It will come back soon. The answer:"),soon:v("تَعودُ إِلَيْكَ بَعْدَ قَليلٍ.","It will come back soon."),isT:v("الْعِبارَةُ صَحيحَةٌ","The statement is true"),isF:v("الْعِبارَةُ خَطَأٌ","The statement is false"),from:v("مِنَ الدَّرْسِ:","From the lesson:"),own:v("الصَّوابُ:","Correct:"),src:v("مِنْ دَرْسِ:","From the lesson:"),idea:v("فِكْرَةُ الدَّرْسِ:","The main idea:"),done:v("أَضَأْتَ كُلَّ الْقَناديلِ!","You lit every lantern!"),part:v("أَحْسَنْتَ الْمُحاوَلَةَ! ما بَقِيَ يُضيءُ غَدًا.","Good effort! The rest will light up tomorrow."),all:v("عَرَفْتَها كُلَّها مِنْ أَوَّلِ مَرَّةٍ.","You knew them all first time."),first:v("مِنْ أَوَّلِ مَرَّةٍ:","First time:"),of:v("مِنْ","of"),back:v("تَعودُ إِلَيْكَ غَدًا","Comes back tomorrow"),again:v("جَوْلَةٌ جَديدَةٌ","New round"),hear:v("اِسْتَمِعْ","Listen"),lit:v("الْقَناديلُ الْمُضيئَةُ","Lanterns lit"),blank:en?"blank":"فراغ"}}function speak(t,en){try{const u=new SpeechSynthesisUtterance(t)
u.lang=isAr(t)?"ar-SA":"en-GB"
u.rate=.85
speechSynthesis.cancel()
speechSynthesis.speak(u)}catch(e){}}const VK="hira-fk-voice",voiceOn=def=>{try{const v=localStorage.getItem(VK)
return v==null?def:v!=="0"}catch(e){return def}}
const hush=()=>{try{speechSynthesis.cancel()}catch(e){}}
function say(list){hush()
try{list.filter(t=>t&&!/[﴿﴾]/.test(t)).forEach(t=>{const u=new SpeechSynthesisUtterance(String(t).replace(/ﷺ/g," صلى الله عليه وسلم "))
u.lang=isAr(t)?"ar-SA":"en-GB"
u.rate=.85
speechSynthesis.speak(u)})}catch(e){}}if(typeof addEventListener==="function")addEventListener("hashchange",hush)
const spoken=w=>isAr(w)?forms(w).find(f=>isAr(f)&&!/[(（]/.test(f))||w:w
const kidSize=t=>{const z=sizeOf(t),n=Math.max(0,...(String(t).match(/[A-Za-z'’-]+/g)||[]).map(x=>x.length))
if(z==="xs"||z==="s")return z
return n>10?"s":n>8?"m":z}
const sizeOf=t=>t.length>60?"xs":t.length>28?"s":t.length>14?"m":"l"
function run(box,data,o){o=o||{}
const T=texts(o.en,o.grade)
let R,q,miss,cnt,off,prog=Object.assign({},o.prog||{}),flipped=false,ok=null,busy=false,woke=false
const kid=tall(o.grade),vOn=()=>voiceOn(young(o.grade))
const start=()=>{R=o.round?o.round():round(data,{prog,grade:o.grade})
q=R.steps.slice()
miss=new Set
cnt=new Map
off=new Set
flipped=false
ok=null
draw(true)}
const left=it=>q.filter(s=>s.item===it).length,total=it=>R.steps.filter(s=>s.item===it).length
const lampOf=(it,won)=>{const l=left(it)-(won===it?1:0)
return off.has(it)?0:l===0?2:l<total(it)?1:0}
const lamps=won=>{const S=R.items.map(it=>lampOf(it,won))
return`<div class="fk-lamps${S.length>6?" many":""}" role="img" aria-label="${T.lit}: ${S.filter(x=>x===2).length} ${T.of} ${S.length}">${S.map(lamp).join("")}</div>`}
const advance=good=>{const s=q.shift()
if(!good){if(!miss.has(s.item)){miss.add(s.item)
if(o.onMiss)o.onMiss(s.item)}cnt.set(s.item,(cnt.get(s.item)||0)+1)
if(s.o)s.o=shuffle(s.o)
if(cnt.get(s.item)>=3){off.add(s.item)
q=q.filter(x=>x.item!==s.item)}else{const w=R.steps.find(x=>x.t==="word"&&x.item===s.item)||(o.round&&s.w&&s.t!=="recall"?q.find(x=>x.t==="word"&&x.item===s.item)||{t:"word",w:s.w,item:s.item}:null)
if(w&&s!==w&&!q.includes(w))q.push(w)
q.push(s)}}if(left(s.item)===0){const okF=!miss.has(s.item),p=prog[s.item.id],b=nextBox(p&&p.box,okF)
prog[s.item.id]={box:b,due:Date.now()+DAYS[b]*864e5,n:(p&&p.n||0)+1}
if(o.onItem)o.onItem(s.item,okF,prog[s.item.id])}flipped=false
ok=null
draw(true)
if(q.length)tell(250)}
const inLamps=won=>kid?"":lamps(won),VO=on=>`<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500Z" fill="currentColor"/>${on?'<path d="M15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>':'<path d="M16 9.500l5 5M21 9.500l-5 5"/>'}</svg>`
const lines=(s,back)=>{const w=s.w,x=w&&spoken(w.w),g=ok===null?"":ok?T.good:""
if(s.t==="tf")return back?[g,s.q.a?T.isT:T.isF,!s.q.a&&s.q.fix?s.q.fix.k==="mean"?s.q.fix.w+": "+s.q.fix.m:s.q.fix.t:""]:[s.q.s,T.tf]
if(back)return[g,x,w.m]
return s.t==="word"?[x,T.ask]:s.t==="name"?[T.name]:s.t==="pic"?[T.pic,x]:s.t==="cloze"?[T.cloze,w.m]:[w.m,T[s.t]]}
const tell=wait=>{if(!kid||!woke||!vOn())return
const s=q[0],f=flipped
setTimeout(()=>{if(box.isConnected&&q[0]===s&&flipped===f)say(lines(s,f))},wait||0)}
const front=s=>{const w=s.w,X=`<div class="fk-txt">${inLamps()}`
if(s.t==="word")return`${w.img?`<img class="fk-img" src="${E(w.img)}" alt="">`:""}${X}<div class="fk-big ${kid?kidSize(w.w):sizeOf(w.w)}">${D(w.w)}</div><p class="fk-ask">${T.ask}</p></div>`
if(s.t==="name")return`<img class="fk-img" src="${E(w.img)}" alt="">${X}<p class="fk-ask fk-q">${T.name}</p></div>`
if(s.t==="pic")return`${X}<p class="fk-ask">${T.pic}</p><div class="fk-big s">${D(w.w)}</div><div class="fk-pics">${s.o.map((x,i)=>`<button type="button" data-o="${i}" aria-label="${i+1}"><img src="${E(x.img)}" alt=""></button>`).join("")}</div></div>`
if(s.t==="cloze")return`${X}<div class="fk-big xs"><bdi>${E(w.cz.a)}<span class="fk-nb"><span class="fk-gap" role="img" aria-label="${T.blank}"></span>${E(w.cz.b.match(/^\S*/)[0])}</span>${E(w.cz.b.replace(/^\S*/,""))}</bdi></div><p class="fk-ask">${T.cloze} ${D(w.m)}</p></div>`
if(s.t==="tf")return`${s.q.img?`<img class="fk-img" src="${E(s.q.img)}" alt="">`:""}${X}<div class="fk-big ${s.q.s.length>28?"xs":"s"}">${D(s.q.s)}</div><p class="fk-ask">${T.tf}</p></div>`
return`${X}<div class="fk-big ${w.m.length>28?"xs":"s"}">${D(w.m)}</div><p class="fk-ask">${s.t==="rev"?T.rev:T.recall}</p></div>`}
const backOf=s=>{const v=inLamps(ok?s.item:null)+(ok===null?"":`<p class="fk-ver">${ok?T.good:T.no}</p>`),src=s.item.src?`<p class="fk-ver fk-src">${T.src} ${D(s.item.src)}</p>`:""
if(s.t==="tf"){const f=s.q.fix,big=s.q.s.length>60?" s":""
return`<div class="fk-txt">${inLamps(ok?s.item:null)}<p class="fk-ver">${ok?T.good:T.soon}</p><div class="fk-w">${s.q.a?T.isT:T.isF}</div>${s.q.a?`<div class="fk-m${big}">${D(s.q.s)}</div>`:f&&f.k==="mean"?`<div class="fk-m">${D(f.w)}: ${D(f.m)}</div>`:f?`<p class="fk-ver">${f.k==="own"?T.own:f.k==="idea"?T.idea:T.from}</p><div class="fk-m${f.t.length>60?" s":""}">${D(f.t)}</div>`:""}${src}</div>`}return`${s.w.img?`<img class="fk-img" src="${E(s.w.img)}" alt="">`:""}<div class="fk-txt">${v}<div class="fk-w">${D(s.w.w)}</div><div class="fk-m${s.w.m.length>60?" s":""}">${D(s.w.m)}</div>${src}</div>`}
const acts=s=>{if(s.t==="word"||s.t==="recall"||s.t==="name")return flipped?`<button type="button" class="fk-b" data-a="know">${T.know}</button><button type="button" class="fk-b w" data-a="later">${T.later}</button>`:`<button type="button" class="fk-b" data-a="flip">${T.flip}</button>`
if(flipped)return`<button type="button" class="fk-b" data-a="next">${T.next}</button>`
if(s.t==="tf")return`<button type="button" class="fk-b w" data-a="t">${T.t}</button><button type="button" class="fk-b w" data-a="f">${T.f}</button>`
if(s.t==="pic")return""
return s.o.map((x,i)=>`<button type="button" class="fk-b w" data-o="${i}">${D(x.w)}</button>`).join("")}
const finish=()=>{if(kid)hush()
const n=R.items.length-miss.size
box.innerHTML=`<div class="fk" dir="${o.en?"ltr":"rtl"}"><div class="fk-end">${o.cheer?`<img class="fk-hero" src="${E(o.cheer)}" alt="">`:""}<div>${lamps()}<h3 tabindex="-1">${off.size?T.part:T.done}</h3><p>${miss.size?`${T.first} <b>${n}</b> ${T.of} <b>${R.items.length}</b>`:T.all}</p>\n        <ul>${R.items.map(it=>`<li><b>${D(it.w||it.s)}</b><span>${it.w?D(it.m):it.a?T.t:it.fix&&it.fix.k==="mean"?D(it.fix.w)+": "+D(it.fix.m):it.fix&&it.fix.k==="own"?T.own+" "+D(it.fix.t):T.f}</span>${miss.has(it)?`<small>${T.back}</small>`:""}</li>`).join("")}</ul><button type="button" class="fk-b" data-a="again">${o.againText||T.again}</button></div></div></div>`
box.querySelector('[data-a="again"]').onclick=o.onAgain||start
const h=box.querySelector("h3")
if(h)try{h.focus({preventScroll:true})}catch(e){}if(o.onDone)o.onDone({n,max:R.items.length})}
const flip=()=>{flipped=!flipped
const c=box.querySelector(".fk-card")
c.classList.toggle("on",flipped)
paint()
woke=true
tell(350)}
const answer=v=>{if(flipped||busy)return
ok=v
flipped=true
box.querySelector(".fk-bk").innerHTML=backOf(q[0])
box.querySelector(".fk-card").classList.add("on")
paint()
woke=true
tell(350)}
function paint(){const s=q[0],a=box.querySelector(".fk-act"),had=a.contains(document.activeElement)||box.querySelector(".fk-ft").contains(document.activeElement)
a.innerHTML=acts(s)
box.querySelector(".fk-ft").inert=flipped
box.querySelector(".fk-bk").inert=!flipped
box.querySelector(".fk-bk").setAttribute("aria-live","polite")
const top=box.querySelector(".fk-top")
if(top){const on=vOn()
top.innerHTML=`${lamps(flipped&&ok?s.item:null)}<button type="button" class="fk-vo" aria-pressed="${on}" aria-label="${on?T.von:T.voff}" title="${on?T.von:T.voff}">${VO(on)}<i></i></button>`
box.querySelector(".fk").classList.toggle("mute",!on)
top.querySelector("button").onclick=()=>{try{localStorage.setItem(VK,on?"0":"1")}catch(e){}hush()
woke=true
paint()
if(!on)tell()
const b=box.querySelector(".fk-vo")
if(b)b.focus({preventScroll:true})}}const tap=box.querySelector(".fk-tap")
if(tap)tap.hidden=!(s.t==="word"||s.t==="recall"||s.t==="name")
const ear=box.querySelector(".fk-ear")
if(ear)ear.hidden=flipped
a.querySelectorAll("[data-a]").forEach(b=>b.onclick=()=>({flip,know:()=>advance(true),later:()=>advance(false),next:()=>advance(ok),t:()=>answer(s.q.a===true),f:()=>answer(s.q.a===false)}[b.dataset.a]()))
box.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>answer(s.o[+b.dataset.o]===s.w))
if(had){const f=a.querySelector("button")
if(f)f.focus({preventScroll:true})}}function draw(){if(!q.length)return finish()
const s=q[0],had=box.contains(document.activeElement)
box.innerHTML=`<div class="fk${kid?" kid":""}" dir="${o.en?"ltr":"rtl"}">${kid?`<div class="fk-top"></div>`:""}<div class="fk-stage n${Math.min(3,q.length)}"><div class="fk-card"><div class="fk-face fk-ft t-${s.t}">${front(s)}</div><div class="fk-face fk-bk">${backOf(s)}</div></div>\n        <button type="button" class="fk-tap" tabindex="-1" aria-hidden="true"></button>${s.t==="word"||kid?`<button type="button" class="fk-ear" aria-label="${T.hear}">${EAR}</button>`:""}</div><div class="fk-act"></div></div>`
paint()
if(had){const f=box.querySelector(".fk-act button, .fk-pics button")
if(f)f.focus({preventScroll:true})}const ear=box.querySelector(".fk-ear")
if(ear&&kid)ear.onclick=()=>{woke=true
say(s.t==="word"?[spoken(s.w.w)]:lines(s,false))}
else if(ear)ear.onclick=()=>speak(forms(s.w.w).slice(-1)[0]&&isAr(s.w.w)?forms(s.w.w).find(isAr)||s.w.w:s.w.w,o.en)
const tap=box.querySelector(".fk-tap")
let x0=null,y0=0,sw=false
tap.onpointerdown=e=>{x0=e.clientX
y0=e.clientY
sw=false}
tap.onpointerup=e=>{if(x0==null)return
const dx=e.clientX-x0,dy=e.clientY-y0
x0=null
if(flipped&&Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.5){sw=true
advance(dx>0!==!!o.en?true:false)}}
tap.onclick=()=>{if(!sw)flip()}}if(!o.round&&!data.words.length&&!data.quiz.length){box.innerHTML=""
return}start()}function grid(box,data,o){o=o||{}
const en=o.en,W=data.words,T=texts(en,o.grade),L=(a,b)=>en?b:o.grade&&o.grade>4?bare(a):a,st=new Map,prog=Object.assign({},o.prog||{})
if(W.length<2)return run(box,data,o)
const test=()=>{const pr=Object.assign({},prog)
W.forEach(w=>{if(st.get(w)===0)pr[w.id]=Object.assign({},pr[w.id],{box:1,due:0})})
box.innerHTML=`<div class="fg-back" dir="${en?"ltr":"rtl"}"><button type="button" class="fk-b w">${L("أَرْجِعُ إِلى الْبِطاقاتِ","Back to the cards")}</button></div><div></div>`
box.querySelector(".fg-back button").onclick=draw
run(box.lastElementChild,data,Object.assign({},o,{prog:pr,onItem:(it,ok,p)=>{prog[it.id]=p
if(o.onItem)o.onItem(it,ok,p)}}))
const f=box.querySelector(".fk-act button")
if(f)f.focus({preventScroll:true})
box.scrollIntoView({block:"nearest"})}
const foot=()=>{const n=W.filter(w=>st.has(w)).length,k=W.filter(w=>st.get(w)===1).length,p=box.querySelector(".fg-go span")
if(p)p.textContent=n?L("عَرَفْتَ","You knew")+` ${k} `+L("مِنْ","of")+` ${W.length}`:L("اِقْلِبِ الْبِطاقاتِ أَوَّلًا، ثُمَّ اخْتَبِرْ نَفْسَكَ.","Flip the cards first, then test yourself.")}
function draw(){box.innerHTML=`<div class="fg" dir="${en?"ltr":"rtl"}"><div class="fg-g${W.some(w=>w.m.length>90)?" wide":""}">${W.map((w,i)=>`<div class="fg-c${st.get(w)===1?" ok":st.get(w)===0?" re":""}" data-i="${i}"><button type="button" class="fg-f" aria-expanded="false"><i aria-hidden="true">${st.get(w)===1?"✓":i+1}</i><span class="${w.w.length>22?"s":""}">${D(w.w)}</span><small>${T.flip}</small></button><div class="fg-b" inert><b>${D(w.w)}</b><p>${D(w.m)}</p><div><button type="button" data-k="1">${T.know}</button><button type="button" data-k="0">${L("أُعيدُها","Again")}</button></div></div></div>`).join("")}</div>\n        <p class="fg-go"><button type="button" class="fk-b">${L("أَخْتَبِرُ نَفْسي","Test myself")}</button><span role="status"></span></p></div>`
const turn=(c,on)=>{c.classList.toggle("on",on)
const f=c.querySelector(".fg-f"),b=c.querySelector(".fg-b")
f.setAttribute("aria-expanded",String(on))
f.inert=on
b.inert=!on;(on?b.querySelector("button"):f).focus({preventScroll:true})}
box.querySelectorAll(".fg-c").forEach(c=>{const w=W[+c.dataset.i]
c.querySelector(".fg-f").onclick=()=>turn(c,true)
c.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{const v=+b.dataset.k
st.set(w,v)
c.classList.toggle("ok",v===1)
c.classList.toggle("re",v===0)
c.querySelector("i").textContent=v?"✓":+c.dataset.i+1
turn(c,false)
foot()})})
box.querySelector(".fg-go .fk-b").onclick=test
foot()}draw()}function classMode(list,o){o=o||{}
if(!list.length)return
const en=o.en,L=(a,b)=>en?b:a,T=texts(en,o.grade)
let i=0,open=false,left=null,iv=null
const mark=new Set
let order=list.slice()
const host=document.fullscreenElement||document.body,prev=document.activeElement,ov=document.createElement("div")
ov.className="fk-cls"
ov.dir=en?"ltr":"rtl"
ov.setAttribute("role","dialog")
ov.setAttribute("aria-modal","true")
ov.setAttribute("aria-label",L("وضع الفصل","Class view"))
const stop=()=>{clearInterval(iv)
iv=null}
const close=()=>{stop()
document.removeEventListener("keydown",key,true)
ov.remove()
if(prev&&prev.focus)prev.focus()}
const go=d=>{const n=i+d
if(n<0||n>order.length)return
stop()
left=null
i=n
open=false
draw()}
const reveal=()=>{stop()
left=null
open=!open
draw()}
function key(e){if(!ov.isConnected)return close()
const k=e.key
if(k==="Escape")close()
else if(k==="ArrowLeft")go(en?-1:1)
else if(k==="ArrowRight")go(en?1:-1)
else if(k===" "&&!(e.target.closest&&e.target.closest("button"))){if(i<order.length)reveal()}else return
e.preventDefault()
e.stopPropagation()}const tick=()=>{stop()
left=10
open=false
draw()
iv=setInterval(()=>{left--
const b=ov.querySelector('[data-a="time"]')
if(b)b.textContent=left>0?L("بقي ","")+left+L("","s left"):L("انتهت المهلة","Time's up")
if(left<=0)stop()},1e3)}
function draw(){if(i>=order.length){const again=[...mark]
ov.innerHTML=`<div class="fk-cend"><h2>${again.length?L("بطاقات تُعاد الآن","Cards to go over again"):L("انتهت البطاقات","All cards done")}</h2>${again.length?`<ul>${again.map(x=>`<li>${D(x.w||x.s)}</li>`).join("")}</ul>`:""}<div class="fk-act">${again.length?`<button type="button" class="fk-b" data-a="re">${L("أعرضها","Show them")}</button>`:""}<button type="button" class="fk-b w" data-a="prev">${L("السابق","Back")}</button><button type="button" class="fk-b w" data-a="x">${L("إغلاق","Close")}</button></div></div>`}else{const x=order[i],w=!!x.w,nHard=o.hard&&o.hard[x.id]
const ans=w?`<div class="fk-m">${D(x.m)}</div>`:`<div class="fk-w">${x.a?T.t:T.f}</div>${!x.a&&x.fix?`<div class="fk-m s">${x.fix.k==="mean"?D(x.fix.w)+": "+D(x.fix.m):D(x.fix.t)}</div>`:""}`
ov.innerHTML=`<div class="fk-cbox${x.img?"":" nopic"}">${x.img?`<img src="${E(x.img)}" alt="">`:""}<div class="fk-cq"><div class="fk-big ${w?sizeOf(x.w):"s"}">${D(x.w||x.s)}</div><p class="fk-ask">${w?L("ما معناها؟ قلها لزميلك.","What does it mean? Tell your partner."):L("صحيح أم خطأ؟ قل السبب لزميلك.","True or false? Tell your partner why.")}</p></div><div class="fk-ca${open?" on":""}">${open?ans:`<button type="button" class="fk-b" data-a="open">${L("اكشف الجواب","Show the answer")}</button>`}</div></div>\n          <div class="fk-cbar"><button type="button" class="fk-b w" data-a="prev"${i?"":" disabled"}>${L("السابق","Back")}</button><button type="button" class="fk-b" data-a="next">${L("التالي","Next")}</button><span>${i+1} / ${order.length}${nHard?` · ${L("تعثّر فيها","missed by")} ${nHard} ${L("من","of")} ${typeof o.of==="object"?o.of[x.id]:o.of}`:""}</span><button type="button" class="fk-b w" data-a="time">${L("مهلة 10 ثوانٍ","10 seconds")}</button><button type="button" class="fk-b w" data-a="mark" aria-pressed="${mark.has(x)}">${mark.has(x)?L("ستُعاد آخر الحصة","Will come again"):L("أعِدها آخر الحصة","Show again at the end")}</button><button type="button" class="fk-b w" data-a="x">${L("إغلاق","Close")}</button></div>`
if(left!=null&&left>0)ov.querySelector('[data-a="time"]').textContent=L("بقي ","")+left+L("","s left")}const A={prev:()=>go(-1),next:()=>go(1),open:reveal,x:close,time:tick,mark:()=>{const x=order[i]
if(mark.has(x))mark.delete(x)
else mark.add(x)
draw()},re:()=>{order=[...mark]
mark.clear()
i=0
open=false
draw()}}
ov.querySelectorAll("[data-a]").forEach(b=>b.onclick=A[b.dataset.a])
const f=ov.querySelector('[data-a="open"], [data-a="next"], [data-a="re"], [data-a="x"]')
if(f)f.focus({preventScroll:true})}host.appendChild(ov)
document.addEventListener("keydown",key,true)
draw()}return{build,round,daily,fixKey,lamp,run,grid,classMode,nextBox,DAYS,picKey,clean,nrm}}()
window.HiraGap=function(){"use strict"
let IDX=null
const get=async u=>{const r=await fetch(u)
if(!r.ok)throw new Error(u)
return r.json()}
async function load(code){const job=(async()=>{IDX=IDX||await get("art/gap/index.json?v=2")
const out={}
await Promise.all([["tj","tajweed"],["infer","infer"],["chain","chain"]].map(async([dir,k])=>{if(IDX[dir].includes(code))out[k]=await get(`art/gap/${dir}/${code}.json`)}))
return Object.keys(out).length?out:null})().catch(()=>null)
return Promise.race([job,new Promise(ok=>setTimeout(()=>ok(null),4e3))])}const RULE={gh:["الغنّة في النون والميم المشدّدتين","Ghunnah","نون أو ميم عليها شدّة، نُظهر معها صوتًا من الأنف مقدار حركتين.","A nūn or mīm with a shaddah: hold the nasal sound for two counts."],ls:["اللام الشمسية","Lām shamsiyyah","لام «أل» لا تُنطق، ويأتي الحرف بعدها مشدّدًا، مثل: الشّمس.","The lām of «al» is silent and the next letter is doubled, as in ash-shams."],qq:["القلقلة","Qalqalah","أحد حروف «قطب جد» ساكنًا، أو في آخر الآية عند الوقف.","One of ق ط ب ج د with sukūn, or at the end of the āyah when you stop."],iz:["الإظهار الحلقي","Iẓhār","نون ساكنة أو تنوين، بعدهما: ء هـ ع ح غ خ. ننطق النون واضحة.","Nūn sākinah or tanwīn before ء هـ ع ح غ خ: say the nūn clearly."],ig:["الإدغام بغنّة","Idghām with ghunnah","نون ساكنة أو تنوين في آخر الكلمة، والكلمة التالية تبدأ بحرف من «ينمو».","Nūn sākinah or tanwīn, and the next word starts with ي ن م و."],iw:["الإدغام بغير غنّة","Idghām without ghunnah","نون ساكنة أو تنوين في آخر الكلمة، والكلمة التالية تبدأ بلام أو راء.","Nūn sākinah or tanwīn, and the next word starts with ل or ر."],iq:["الإقلاب","Iqlāb","نون ساكنة أو تنوين بعدهما باء. نقلب النون ميمًا مع الغنّة.","Nūn sākinah or tanwīn before ب: it becomes a hidden mīm with ghunnah."],ik:["الإخفاء الحقيقي","Ikhfāʾ","نون ساكنة أو تنوين بعدهما أحد حروف الإخفاء الخمسة عشر، مثل: ت ث ج د س ف ق ك.","Nūn sākinah or tanwīn before one of the 15 ikhfāʾ letters, such as ت ث ج د س ف ق ك."],is:["الإخفاء الشفوي","Ikhfāʾ shafawī","ميم ساكنة بعدها باء، مع الغنّة.","Mīm sākinah before ب, with ghunnah."],ds:["الإدغام الشفوي","Idghām shafawī","ميم ساكنة بعدها ميم، مع الغنّة.","Mīm sākinah before another م, with ghunnah."],mt:["المدّ المتّصل","Madd muttaṣil","حرف مدّ بعده همزة في الكلمة نفسها. نمدّه 4 حركات أو 5.","A madd letter with a hamzah after it in the same word: 4 or 5 counts."],mf:["المدّ المنفصل","Madd munfaṣil","حرف مدّ في آخر الكلمة، والكلمة التالية تبدأ بهمزة. نمدّه 4 حركات أو 5.","A madd letter ending a word, with a hamzah starting the next: 4 or 5 counts."],ml:["المدّ اللازم","Madd lāzim","حرف مدّ بعده سكون ثابت أو شدّة. نمدّه 6 حركات.","A madd letter before a permanent sukūn or shaddah: 6 counts."],mp:["المدّ العارض للسكون","Madd ʿāriḍ","حرف مدّ قبل الحرف الأخير الذي نقف عليه. نمدّه 2 أو 4 أو 6.","A madd letter just before the last letter you stop on: 2, 4 or 6 counts."]}
const SURAH={1:"الفاتحة",2:"البقرة",3:"آل عمران",7:"الأعراف",16:"النحل",18:"الكهف",24:"النور",32:"السجدة",33:"الأحزاب",36:"يس",37:"الصافات",49:"الحجرات",50:"ق",51:"الذاريات",55:"الرحمن",56:"الواقعة",67:"الملك",73:"المزمل",78:"النبأ",79:"النازعات",80:"عبس",81:"التكوير",82:"الانفطار",83:"المطففين",84:"الانشقاق",85:"البروج",86:"الطارق",87:"الأعلى",88:"الغاشية",89:"الفجر",90:"البلد",91:"الشمس",92:"الليل",93:"الضحى",94:"الشرح",95:"التين",96:"العلق",97:"القدر",98:"البينة",99:"الزلزلة",100:"العاديات",101:"القارعة",102:"التكاثر",103:"العصر",104:"الهمزة",105:"الفيل",106:"قريش",107:"الماعون",108:"الكوثر",109:"الكافرون",110:"النصر",111:"المسد",112:"الإخلاص",113:"الفلق",114:"الناس"}
function cards(d,T){const c=[]
if(d.tajweed)c.push(["tajweed",T("صائد الأحكام","Tajweed Hunter"),T("آيات من سور درسك، وفي كلّ آية حكم مختبئ. المس كلّ كلمة فيها الحكم.","Āyahs from your lesson, each hiding a tajweed rule. Tap every word that has it."),T("التلاوة والتجويد","Recitation · tajweed"),`${Math.min(5,d.tajweed.length)} ${T("آيات","āyahs")}`])
if(d.infer)c.push(["infer",T("ما بين السطور","Between the lines"),T("النص لا يقول كلّ شيء. المس السطر الذي يثبت الاستنتاج، ثم فسّر السبب.","The text does not say everything. Tap the line that proves the idea."),T("الاستنتاج من النص","Inference"),`${d.infer.items.length} ${T("استنتاجات","ideas")}`])
if(d.chain&&d.chain.m==="cause")c.push(["chain",T("السبب والنتيجة","Cause and effect"),T("حدث من درسك: ما الذي سبّبه؟ وماذا نتج عنه؟ ابنِ السلسلة، واستبعد بطاقتين لا مكان لهما.","An event from your lesson: what caused it, and what followed? Build the chain and leave out two cards."),T("التعليل والتفسير","Explaining causes"),`${d.chain.items.length} ${T("سلاسل","chains")}`])
else if(d.chain)c.push(["chain",T("من الأرض إلى الرزق","Land to livelihood"),T("ابدأ من مكان على خريطة الإمارات، واكتشف كيف يصنع عمل الناس واقتصاد البلاد.","Start from a place on the UAE map and find how it shapes work and the economy."),T("الجغرافيا والاقتصاد","Geography · economy"),`${Math.min(5,d.chain.items.length)} ${T("محطات","stops")}`])
return c}function play(kind,d,X){const{root,T,en,hud,bindHud,finish,SND,esc,shuffle,menu}=X,alive=el=>root.contains(el)
const frame=(title,total,unit)=>{root.innerHTML=`${hud(title)}<div class="gg gg-${kind}"><div class="gg-top"><div class="gg-steps" aria-hidden="true">${"<i></i>".repeat(total)}</div><p class="gg-count"><span>${unit} <b data-i>1</b> ${T("من","of")} ${total}</span><span>${T("النقاط","Points")} <b data-p>0</b></span></p></div><div class="gg-box"></div></div>`
bindHud()
return root.querySelector(".gg-box")}
const step=(i,pts,state)=>{const s=root.querySelectorAll(".gg-steps i")
s.forEach((e,k)=>e.classList.toggle("now",k===i))
if(state)s[i].classList.add(state)
root.querySelector("[data-i]").textContent=i+1
root.querySelector("[data-p]").textContent=pts}
const next=(box,last,fn)=>{const b=document.createElement("button")
b.type="button"
b.className="gg-go"
b.textContent=last?T("النتيجة","Result"):T("التالي","Next")
b.onclick=()=>{if(alive(b))fn()}
box.querySelector(".gg-fb").append(b)
b.focus({preventScroll:true})
b.scrollIntoView({block:"nearest"})}
const say=(box,ok,h)=>{const f=box.querySelector(".gg-fb")
f.className="gg-fb "+(ok?"ok":"no")
f.innerHTML=h}
const choose=(host,opts,done)=>{const list=shuffle(opts.map((t,k)=>({t,ok:k===0})))
host.innerHTML=list.map((o,k)=>`<button type="button" class="gg-opt" data-o="${k}" dir="auto">${esc(o.t)}</button>`).join("")
host.querySelectorAll("button").forEach(b=>b.onclick=()=>{host.querySelectorAll("button").forEach((x,k)=>{x.disabled=true
if(list[k].ok)x.classList.add("ok")})
const ok=list[+b.dataset.o].ok
if(!ok)b.classList.add("no")
SND.p(ok?"ok":"no")
done(ok)})}
const mcq=(p,opts,lid)=>({key:("g:"+p).slice(0,180),q:{t:"mcq",p,o:shuffle(opts.map((t,k)=>({t,i:"",ok:k===0}))),s:opts[0]}})
function tajweed(){const by={}
shuffle(d.tajweed).forEach(q=>(by[q.r]=by[q.r]||[]).push(q))
const R=[]
while(R.length<5&&Object.values(by).some(a=>a.length))for(const k of shuffle(Object.keys(by))){if(R.length<5&&by[k].length){const q=by[k].shift()
if(!R.some(x=>x.s===q.s&&x.a===q.a)||!by[k].length)R.push(q)}}const n=R.length,max=R.reduce((s,q)=>s+q.h.length,0),missed=[]
let i=0,pts=0
const box=frame(T("صائد الأحكام","Tajweed Hunter"),n,T("الآية","Āyah"))
const draw=()=>{const q=R[i],r=RULE[q.r],need=q.h.length,found=new Set
let wrong=0,over=false
step(i,pts)
box.innerHTML=`<div class="gg-rule"><small>${T("ابحث عن","Hunt for")}</small><h3>${en?`${r[1]} <bdi lang="ar">${r[0]}</bdi>`:r[0]}</h3><p>${en?r[3]:r[2]}</p></div>\n          <p class="gg-ayah" dir="rtl" lang="ar">${q.w.map((w,k)=>`<button type="button" data-w="${k}">${esc(w.replace(/\u08f1/g,"ٞ"))}</button>`).join(" ")} <span class="gg-ref">${T("سورة","Sūrah")} ${SURAH[q.s]||q.s} · ${q.a}</span></p>\n          <div class="gg-catch"><span role="status">${T("وجدت","Found")} <b data-f>0</b> ${T("من","of")} ${need}</span><button type="button" class="gg-ghost" data-show>${T("أظهر الباقي","Show the rest")}</button></div><div class="gg-fb" aria-live="polite"></div>`
const btn=k=>box.querySelector(`[data-w="${k}"]`)
const end=()=>{over=true
const gain=Math.max(0,found.size-wrong)
pts+=gain
box.querySelector("[data-show]").hidden=true
q.h.forEach((g,k)=>{if(!found.has(k))g.forEach(x=>btn(x).classList.add("late"))})
box.querySelectorAll("[data-w]").forEach(b=>{b.disabled=true})
const all=gain===need
step(i,pts,all?"won":"part")
SND.p(all?"coin":"tick")
if(!all)missed.push({prompt:`${T("مواضع","Places of")} ${en?r[1]:r[0]}: ${T("سورة","Sūrah")} ${SURAH[q.s]||q.s} ${q.a}`,solution:T("راجع الحكم ثم اقرأ الآية من المصحف","Review the rule, then read the āyah from the Mushaf"),rq:mcq(T(`كيف أعرف «${r[0]}»؟`,`How do I recognise ${r[1]}?`),[r[en?3:2],...shuffle(Object.keys(RULE).filter(k=>k!==q.r)).slice(0,2).map(k=>RULE[k][en?3:2])])})
say(box,all,`<b>${all?T("أحسنت، وجدت كلّ المواضع.","Well done, you found them all."):wrong&&found.size===need?T("وجدت المواضع كلّها، وأنقصت المحاولات الخاطئة من نقاطك.","You found them all, but wrong taps cost points."):T("المواضع الباقية ملوّنة الآن في الآية.","The remaining places are now marked.")}</b><p>${T("اقرأ الآية الآن بصوتك، وطبّق الحكم في كلّ موضع ملوّن.","Now read the āyah aloud and apply the rule at each marked place.")}</p>`)
next(box,i===n-1,()=>{i++
if(i<n)draw()
else finish("tajweed",pts,max,{title:T("صائد الأحكام","Tajweed Hunter"),sub:T("عدد مواضع الأحكام التي اصطدتها.","Tajweed places you caught."),missed})})}
box.querySelector("[data-show]").onclick=end
box.querySelectorAll("[data-w]").forEach(b=>b.onclick=()=>{if(over)return
const k=+b.dataset.w,g=q.h.findIndex(x=>x.includes(k))
if(g>=0){if(found.has(g))return
found.add(g)
q.h[g].forEach(x=>btn(x).classList.add("hit"))
SND.p("ok")
box.querySelector("[data-f]").textContent=found.size
if(found.size===need)end()
else say(box,true,`<b>${T("صحيح. ابحث عن موضع آخر.","Correct. Look for another.")}</b>`)
return}if(q.n.includes(k)){say(box,true,`<b>${T("اقتربت. هذه الكلمة تشبه الحكم أو يتغيّر حكمها بالوقف، فلم نحسبها عليك.","Close. This word looks similar or changes when you stop, so it costs nothing.")}</b>`)
SND.p("tick")
return}if(b.classList.contains("miss"))return
wrong++
b.classList.add("miss")
SND.p("no")
say(box,false,`<b>${T("ليس هنا. تذكّر العلامة:","Not here. Remember:")}</b> ${en?r[3]:r[2]}`)})}
draw()}function infer(){const Q=d.infer.items,n=Q.length,max=2*n,missed=[]
let i=0,pts=0
const box=frame("ما بين السطور",n,"الاستنتاج")
const draw=()=>{const q=Q[i]
step(i,pts)
let got=0
box.innerHTML=`<div class="gg-claim"><small>${esc(d.infer.title)}</small><h3>${esc(q.c)}</h3><p>هل في النص سطر يدلّ على هذا؟ المس السطر، أو اختر «لا دليل في النص».</p></div>\n          <div class="gg-text">${q.L.map((t,k)=>`<button type="button" data-l="${k}">${esc(t)}</button>`).join("")}</div><button type="button" class="gg-none" data-l="-1">لا دليل في النص</button>\n          <div class="gg-why" hidden><h4></h4><div></div></div><div class="gg-fb" aria-live="polite"></div>`
box.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>{const k=+b.dataset.l,none=!q.ev.length,ok=none?k<0:q.ev.includes(k)
if(ok){got++
pts++}box.querySelectorAll("[data-l]").forEach(x=>{x.disabled=true
const y=+x.dataset.l
if(none?y<0:q.ev.includes(y))x.classList.add("hit")})
if(!ok)b.classList.add("miss")
SND.p(ok?"ok":"no")
say(box,ok,`<b>${none?ok?"أحسنت. هذا الاستنتاج لا يسنده النص.":"ليس في النص ما يدلّ على هذا الاستنتاج.":ok?"أحسنت، هذا هو الدليل.":"الدليل هو السطر الملوّن."}</b>`)
const w=box.querySelector(".gg-why")
w.hidden=false
w.querySelector("h4").textContent=none?"لماذا لا يصحّ هذا الاستنتاج؟":"كيف يدلّ هذا السطر على الاستنتاج؟"
root.querySelector("[data-p]").textContent=pts
w.scrollIntoView({block:"nearest",behavior:"smooth"})
choose(w.querySelector("div"),q.why,yes=>{if(yes){got++
pts++}step(i,pts,got===2?"won":"part")
if(got<2)missed.push({prompt:q.c,solution:q.why[0],rq:mcq(`${q.c} — ${none?"لماذا لا يصحّ هذا الاستنتاج؟":"ما الذي يدلّ عليه في النص؟"}`,q.why)})
say(box,yes,`<b>${yes?"تفسير صحيح يربط الدليل بالاستنتاج.":"التفسير الصحيح ملوّن بالأخضر."}</b>`)
next(box,i===n-1,()=>{i++
if(i<n)draw()
else finish("infer",pts,max,{title:"ما بين السطور",sub:"نقطة لكلّ دليل، ونقطة لكلّ تفسير.",missed})})})})}
draw()}function chain(){const Q=shuffle(d.chain.items).slice(0,5),n=Q.length,max=Q.reduce((s,q)=>s+4+(q.z.length?1:0),0),missed=[]
let i=0,pts=0
const CZ=d.chain.m==="cause",NM=CZ?T("السبب والنتيجة","Cause and effect"):"من الأرض إلى الرزق",H=CZ?[T("السبب","Cause"),T("ماذا حدث؟","What happened?"),T("النتيجة","Result")]:["ماذا في هذا المكان؟","ماذا يعمل الناس؟","كيف استفادت بلادي؟"],box=frame(NM,n,CZ?T("السلسلة","Chain"):"المحطة")
const draw=()=>{const q=Q[i],full=4+(q.z.length?1:0)
let got=0
step(i,pts)
box.innerHTML=`<div class="gg-claim"><h3>${esc(q.n)}</h3><p data-ask></p></div><div class="${CZ?"gg-cause":"gg-split"}"><div class="gg-map${q.z.length?"":" all"}"${CZ?" hidden":""}>${CZ?"":`<img src="resources/ss/mapread/y8-uae-surface.webp" alt="خريطة مظاهر السطح في دولة الإمارات العربية المتحدة" width="1400" height="1040">`}<svg viewBox="0 0 1400 1040" aria-hidden="true"></svg></div>\n          <div class="gg-side"><ol class="gg-links">${H.map((h,k)=>`<li data-s="${k}"><small>${h}</small><button type="button" disabled></button></li>`).join("")}</ol><div class="gg-tray" hidden></div><button type="button" class="gg-go" data-check hidden disabled>${T("تحقّق من السلسلة","Check the chain")}</button><div class="gg-why" hidden><h4></h4><div></div></div><div class="gg-fb" aria-live="polite"></div></div></div>`
const ask=box.querySelector("[data-ask]"),map=box.querySelector(".gg-map"),svg=map.querySelector("svg"),tray=box.querySelector(".gg-tray"),chk=box.querySelector("[data-check]"),slots=[null,null,null]
const zone=()=>{svg.innerHTML=`<g>${q.z.map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>`}
const deck=shuffle([...q.l,...q.d])
const paint=()=>{box.querySelectorAll(".gg-links li").forEach((li,k)=>{const b=li.querySelector("button")
b.textContent=slots[k]||""
b.disabled=!slots[k]
li.classList.toggle("full",!!slots[k])})
tray.innerHTML=deck.map((t,k)=>`<button type="button" class="gg-chip" data-k="${k}" ${slots.includes(t)?"disabled":""}>${esc(t)}</button>`).join("")
chk.disabled=slots.includes(null)
tray.querySelectorAll("button").forEach(b=>b.onclick=()=>{const s=slots.indexOf(null)
if(s<0)return
slots[s]=deck[+b.dataset.k]
SND.p("tick")
paint()})}
const build=()=>{ask.textContent=CZ?T("ابنِ السلسلة بالترتيب. في البطاقات اثنتان لا علاقة لهما بهذا الحدث.","Build the chain in order. Two cards do not belong to this event."):"ابنِ السلسلة بالترتيب: المكان، ثم عمل الناس، ثم أثره في بلادي. في البطاقات اثنتان لا مكان لهما."
tray.hidden=chk.hidden=false
paint()
box.querySelectorAll(".gg-links button").forEach((b,k)=>b.onclick=()=>{if(chk.hidden)return
slots[k]=null
SND.p("flip")
paint()})}
const think=()=>{const w=box.querySelector(".gg-why")
w.hidden=false
w.querySelector("h4").textContent=q.q
w.scrollIntoView({block:"nearest",behavior:"smooth"})
choose(w.querySelector("div"),q.o,yes=>{if(yes){got++
pts++}step(i,pts,got===full?"won":"part")
if(got<full)missed.push({prompt:q.q,solution:q.o[0],rq:mcq(q.q,q.o)})
say(box,yes,`<b>${yes?T("تفكير صحيح.","Good thinking."):T("الجواب الأدقّ ملوّن بالأخضر.","The best answer is in green.")}</b>`)
next(box,i===n-1,()=>{i++
if(i<n)draw()
else finish("chain",pts,max,{title:NM,sub:CZ?T("نقطة لكلّ بطاقة في مكانها، ونقطة لسؤال التفكير.","One point for each card in place and one for the thinking question."):"نقاط قراءة الخريطة، وبناء السلسلة، والتفكير.",missed})})})}
chk.onclick=()=>{const ok=slots.map((t,k)=>t===q.l[k]),c=ok.filter(Boolean).length
got+=c
pts+=c
chk.hidden=tray.hidden=true
root.querySelector("[data-p]").textContent=pts
box.querySelectorAll(".gg-links li").forEach((li,k)=>{li.classList.add(ok[k]?"ok":"no")
const b=li.querySelector("button")
b.disabled=true
if(!ok[k])b.innerHTML=`<s>${esc(slots[k])}</s><b>${esc(q.l[k])}</b>`})
SND.p(c===3?"coin":"no")
ask.textContent=c===3?T("سلسلة كاملة. بقي سؤال التفكير.","A complete chain. One thinking question is left."):T("اقرأ السلسلة الصحيحة، ثم أجب عن سؤال التفكير.","Read the correct chain, then answer the thinking question.")
think()}
if(!q.z.length)return build()
ask.textContent="المس هذا المكان على الخريطة."
if(/الْأَمْطار/.test(q.n))ask.textContent="أين تقع جبال بلادي؟ المس مكانها على الخريطة."
let tries=0
map.classList.add("live")
map.tabIndex=0
const tap=(x,y)=>{if(!map.classList.contains("live"))return
const hit=q.z.some(([a,b,r])=>Math.hypot(a-x,b-y)<=r)
svg.innerHTML=`<path class="pin ${hit?"":"bad"}" d="M${x} ${y}c-14-34-34-44-34-70a34 34 0 0 1 68 0c0 26-20 36-34 70z"/>`
tries++
if(hit||tries===2){map.classList.remove("live")
if(hit&&tries===1){got++
pts++
root.querySelector("[data-p]").textContent=pts}const pin=svg.innerHTML
zone()
if(hit)svg.innerHTML+=pin
SND.p(hit?"ok":"no")
say(box,hit,`<b>${hit?"صحيح، هذا هو المكان.":"المكان مظلّل الآن على الخريطة."}</b>`)
build()}else{SND.p("no")
say(box,false,"<b>انظر إلى ألوان الخريطة ومفتاحها، ثم حاول مرّة أخرى.</b>")}}
map.onclick=e=>{const r=map.querySelector("img").getBoundingClientRect()
tap(Math.round((e.clientX-r.left)/r.width*1400),Math.round((e.clientY-r.top)/r.height*1040))}
let cx=700,cy=520
map.onkeydown=e=>{const m={ArrowLeft:[-40,0],ArrowRight:[40,0],ArrowUp:[0,-40],ArrowDown:[0,40]}[e.key]
if(!map.classList.contains("live"))return
if(m){e.preventDefault()
cx=Math.max(0,Math.min(1400,cx+m[0]))
cy=Math.max(0,Math.min(1040,cy+m[1]))
svg.innerHTML=`<circle class="cur" cx="${cx}" cy="${cy}" r="26"/>`}else if(e.key==="Enter"||e.key===" "){e.preventDefault()
tap(cx,cy)}}}
draw()}({tajweed,infer,chain}[kind]||menu)()}return{load,cards,play,RULE}}()
window.HiraaEmblems={islamic:'<svg viewBox="0 0 220 150" class="em-svg" fill="none" aria-hidden="true" focusable="false"><defs><linearGradient id="em-iBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#359477"/><stop offset="52%" stop-color="#1E6E56"/><stop offset="100%" stop-color="#144D3D"/></linearGradient><linearGradient id="em-iWoodL" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#C68E55"/><stop offset="100%" stop-color="#8A572C"/></linearGradient><linearGradient id="em-iWoodR" x1="1" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#D49E66"/><stop offset="100%" stop-color="#9A6537"/></linearGradient><linearGradient id="em-iPageL" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#FBF7EC"/><stop offset="78%" stop-color="#FFFDF7"/><stop offset="100%" stop-color="#E6DAC0"/></linearGradient><linearGradient id="em-iPageR" x1="1" y1="0" x2="0" y2="0"><stop offset="0%" stop-color="#F8F2E2"/><stop offset="78%" stop-color="#FFFDF7"/><stop offset="100%" stop-color="#E6DAC0"/></linearGradient></defs><g class="em-m1"><path d="M24 132V84C24 66 43 56 55.0 46C67 56 86 66 86 84V132Z" fill="#CCFBF1"/></g><g class="em-m2"><path d="M134 132V84C134 66 153 56 165.0 46C177 56 196 66 196 84V132Z" fill="#99F6E4"/></g><path d="M66 132V59C66 32 92 18 110.0 4C128 18 154 32 154 59V132Z" fill="#0F766E"/><circle cx="110" cy="66" r="31" fill="#FEF3C7" opacity=".32" class="em-breath"/><path d="M110 9V27" stroke="#F59E0B" stroke-width="1.6"/><image href="art/home/journey/lamp-done.webp" x="86" y="24" width="48" height="76"/><g transform="translate(20.4 16) scale(1.12)"><g><path d="M46 113 L82 86 L86 91 L52 116 Z" fill="url(#em-iWoodL)"/><path d="M114 113 L78 86 L74 91 L108 116 Z" fill="url(#em-iWoodR)"/><circle cx="80" cy="91.5" r="2.6" fill="#E6BE68" stroke="#6E441F" stroke-width="0.8" stroke-opacity="0.5"/></g><g><path d="M31 86 C50 78 68 80 80 88 C92 80 110 78 129 86 L124.5 101 C106 94 90 96 80 103 C70 96 54 94 35.5 101 Z" fill="url(#em-iBody)" stroke="#113C30" stroke-width="0.8" stroke-opacity="0.45"/><path d="M35 83 C52 75 68 78 80 86 C92 78 108 75 125 83 L122.5 96 C106 89 91 91 80 99 C69 91 54 89 37.5 96 Z" fill="#DFD1B4"/><path d="M36 81 C52 73 68 76 80 85 L80 97 C69 89 53 87 38 94 Z" fill="url(#em-iPageL)"/><path d="M124 81 C108 73 92 76 80 85 L80 97 C91 89 107 87 122 94 Z" fill="url(#em-iPageR)"/><path d="M44 82 C54 78.5 64 79.5 73 83.5" stroke="#14B8A6" stroke-width="1.2" stroke-linecap="round" opacity="0.85"/><path d="M45 86 C54 83 64 84 72.5 87.5" stroke="#B9C9D8" stroke-width="0.95" stroke-linecap="round" opacity="0.72"/><path d="M46 90 C54 87.5 62 88.5 70 91" stroke="#B9C9D8" stroke-width="0.9" stroke-linecap="round" opacity="0.58"/><path d="M116 82 C106 78.5 96 79.5 87 83.5" stroke="#14B8A6" stroke-width="1.2" stroke-linecap="round" opacity="0.85"/><path d="M115 86 C106 83 96 84 87.5 87.5" stroke="#B9C9D8" stroke-width="0.95" stroke-linecap="round" opacity="0.72"/><path d="M114 90 C106 87.5 98 88.5 90 91" stroke="#B9C9D8" stroke-width="0.9" stroke-linecap="round" opacity="0.58"/><path d="M80 97 L80 107" stroke="#D1A143" stroke-width="1.8" stroke-linecap="round"/><circle cx="80" cy="108.5" r="2" fill="#E9C36B"/></g></g></svg>',arabic:'<svg viewBox="0 0 220 150" class="em-svg" fill="none" aria-hidden="true" focusable="false"><g class="em-m2"><g transform="translate(19 -5)"><path d="M154 18H182A14 14 0 0 1 196 32V60A14 14 0 0 1 182 74H144A4 4 0 0 1 140 70V32A14 14 0 0 1 154 18Z" fill="#BFDBFE"/><path data-l="ع" d="M163.9 62.3Q161.2 61.4 159.1 59.1Q157 56.8 157 53.3Q157 50.9 157.6 49.2Q158.3 47.6 159.3 46.1Q157.4 44.4 156.7 42.1Q156 39.9 156.4 37.6Q156.9 35.3 158.2 33.3Q159.5 31.4 161.5 30.2Q163.6 29.1 166.2 29.1Q168.4 29.1 170 30.1Q171.5 31.2 172.4 32.6Q173.4 34 173.5 35.2Q171.9 34 170.4 33.5Q169 33 167.7 33.3Q166.7 33.4 165.8 34.4Q164.9 35.4 164.9 36.5Q164.9 37.6 165.6 38.5Q166.3 39.4 167.7 40Q169.1 40.6 171.2 40.6H177.8L174 49.5H169.9Q169.2 49.5 168.1 50Q167 50.5 166.2 51.5Q165.4 52.5 165.4 54.1Q165.4 56.2 166.5 57.4Q167.6 58.7 169.2 59.2Q170.9 59.8 172.9 59.8Q174.8 59.9 176.7 59.6Q178.5 59.4 179.7 58.9Q178.6 60.3 176.7 61.2Q174.8 62.1 172.5 62.5Q170.2 63 168 62.9Q165.8 62.9 163.9 62.3Z" fill="#1E3A8A"/></g></g><path d="M86 14H134A20 20 0 0 1 154 34V97A5 5 0 0 1 149 102H86A20 20 0 0 1 66 82V34A20 20 0 0 1 86 14Z" fill="#1D4ED8"/><path data-l="ض" d="M119.7 27.9Q118.3 27.9 117.4 26.9Q116.4 26 116.4 24.6Q116.4 23.3 117.4 22.3Q118.3 21.4 119.7 21.4Q121 21.4 122 22.3Q122.9 23.3 122.9 24.6Q122.9 26 122 26.9Q121 27.9 119.7 27.9ZM97.8 42V32.5L105.7 30.8V42ZM92.8 66.6Q89.4 66.6 87.3 65.4Q85.2 64.2 84 62.3Q82.9 60.5 82.5 58.6Q82.1 56.7 82.1 55.4Q82.1 53 83.2 50.7Q84.2 48.5 85.8 46.7Q87.5 45 89.2 43.8Q89.3 44.9 89.1 45.8Q88.9 46.8 88.1 47.9Q88.7 48.1 89.1 49Q89.5 49.8 89.7 50.7Q89.9 51.6 89.7 52.2Q88.8 51.4 87.9 51.4Q87 51.3 86.2 51.8Q85.4 52.4 84.9 53.2Q84.4 54 84.4 55.5Q84.4 57.7 85.4 59.5Q86.5 61.2 88.1 62.3Q89.8 63.4 91.8 63.4Q94 63.4 95.3 62.2Q96.6 60.9 97.2 58.6Q97.8 56.3 97.8 53.2V38.1L105.7 36.4V55.4Q105.7 58.6 104.2 61.1Q102.7 63.7 99.9 65.1Q97.1 66.6 92.8 66.6ZM102.6 55.4V47.6H137Q137.1 46.1 136.1 45.1Q135.1 44.2 132 44.2H102.6V36.4H132Q136.1 36.4 138.6 37.6Q141.2 38.7 142.5 40.7Q143.8 42.7 144.3 45Q144.8 47.4 144.8 49.7Q144.9 52.1 144.9 54.1Q144.9 54.8 144.3 55.1Q143.7 55.4 143.2 55.4Q142.6 55.4 142.6 55.4Z" fill="#FFFFFF"/><g class="em-m1"><path d="M42 70H72A14 14 0 0 1 86 84V112A14 14 0 0 1 72 126H32A4 4 0 0 1 28 122V84A14 14 0 0 1 42 70Z" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="2"/><path data-l="أ" d="M54.4 84.6V83.3Q54.4 82.6 54.4 82.2Q54.4 81.7 54.6 81.2Q54.9 80 55.6 79.3Q56.3 78.6 57.8 78.6Q58.3 78.6 59.1 78.9Q59.8 79.2 60.2 80.1Q60 80 59.2 79.8Q58.5 79.6 57.9 79.7Q57.3 79.9 57.1 80.3Q56.8 80.7 56.8 81Q56.7 81.4 56.7 81.6Q56.7 82.3 57.1 82.6Q57.5 82.9 58.1 83Q58.6 83 59.1 83H60.1L60.1 84.6ZM51.6 84.9 52.7 83H61.8L60.7 84.9ZM62.4 115Q62.2 115.9 61.2 116.5Q60.2 117.1 58.9 117.3Q57.6 117.6 56.4 117.3Q55.2 117 54.3 116.1Q53.5 115.1 53.5 113.4V88L58.8 86.8V113.4Q58.8 114.4 59.2 114.8Q59.6 115.3 60.2 115.4Q60.9 115.4 61.5 115.3Q62.1 115.2 62.4 115Z" fill="#1E3A8A"/></g><path d="M134 137C118 149 106 128 90 138S66 146 56 139" fill="none" stroke="#3B82F6" stroke-width="3" stroke-linecap="round"/><image href="art/home/sections/pen.webp" x="129" y="72" width="68" height="68" class="em-m3"/></svg>',social:'<svg viewBox="0 0 220 150" class="em-svg" fill="none" aria-hidden="true" focusable="false"><image href="art/home/sections/globe.webp" x="61" y="4" width="98" height="98" class="em-m3"/><path d="M4 146C36 106 184 106 216 146Z" fill="#FDE68A"/><path d="M34 146C66 118 154 118 186 146Z" fill="#D97706"/><image href="art/home/sections/fort.webp" x="29" y="65" width="82" height="74" class="em-m1"/><image href="art/home/sections/palm.webp" x="138" y="62" width="66" height="78" class="em-m2"/></svg>',international:'<svg viewBox="0 0 220 150" class="em-svg" fill="none" aria-hidden="true" focusable="false"><g class="em-m1"><path d="M40 66H74A14 14 0 0 1 88 80V112A14 14 0 0 1 74 126H30A4 4 0 0 1 26 122V80A14 14 0 0 1 40 66Z" fill="#C7D2FE"/><path d="M40 86H66M40 97H60M40 108H66" stroke="#6366F1" stroke-width="4" stroke-linecap="round"/></g><path d="M82 42H134A20 20 0 0 1 154 62V129A5 5 0 0 1 149 134H82A20 20 0 0 1 62 114V62A20 20 0 0 1 82 42Z" fill="#312E81"/><path d="M88.4 83.9H97.2L111.1 117H101.9L92.6 92.5L83 117H74.1ZM82.6 104.5H102V111H82.6ZM117.8 83H122L121.9 87.5L125.8 85.2L127.9 88.8L123.9 90.9L127.9 93.2L125.8 96.8L121.9 94.5L122 98.9H117.8L117.9 94.4L114.1 96.8L111.9 93.2L115.9 90.9L111.9 88.8L114.1 85.1L117.9 87.5Z" fill="#FFFFFF"/><g class="em-m2"><path d="M156 88H182A14 14 0 0 1 196 102V138A4 4 0 0 1 192 142H156A14 14 0 0 1 142 128V102A14 14 0 0 1 156 88Z" fill="#FFFFFF" stroke="#C7D2FE" stroke-width="2"/><path d="M161 122.1Q162.3 123 163.8 123.5Q165.3 124 166.9 124Q169.1 124 170.5 123Q172 122.1 172.7 120.4Q173.4 118.7 173.4 116.3Q172.4 117.8 170.7 118.6Q169.1 119.5 166.8 119.5Q164 119.5 162 118.3Q160 117.1 158.9 115.1Q157.8 113 157.8 110.2Q157.8 107.2 159.1 105Q160.4 102.8 162.7 101.7Q165.1 100.5 168.2 100.5Q171.9 100.5 174.6 102.2Q177.3 103.9 178.8 107Q180.2 110.1 180.2 114.5Q180.2 119.1 178.6 122.4Q177 125.8 174.1 127.6Q171.2 129.5 167.3 129.5Q165 129.5 162.6 128.9Q160.1 128.2 158.3 127.2ZM168.5 106.2Q167.2 106.2 166.3 106.7Q165.4 107.1 164.9 108Q164.4 108.9 164.4 110.3Q164.4 112.1 165.5 113.1Q166.5 114.2 168.3 114.2Q169.7 114.2 170.7 113.7Q171.6 113.1 172.1 112.2Q172.6 111.3 172.6 110.1Q172.6 109.4 172.3 108.7Q172.1 108 171.6 107.4Q171.1 106.8 170.3 106.5Q169.5 106.2 168.5 106.2Z" fill="#312E81"/></g><image href="art/home/sections/cap.webp" x="50" y="-8" width="112" height="94" class="em-m3"/></svg>',hiraa:'<svg viewBox="0 0 220 150" class="em-svg" fill="none" aria-hidden="true" focusable="false"><path d="M150 146V121A9 9 0 0 1 159 112H179A9 9 0 0 1 188 121V146Z" fill="#BAE6FD"/><path data-l="أ" d="M167.3 121V120.2Q167.3 119.8 167.4 119.5Q167.4 119.2 167.5 118.9Q167.7 118.2 168.1 117.7Q168.6 117.2 169.5 117.2Q169.9 117.2 170.3 117.4Q170.8 117.6 171 118.2Q170.9 118.1 170.4 118Q169.9 117.9 169.6 118Q169.2 118.1 169 118.3Q168.9 118.6 168.8 118.8Q168.8 119 168.8 119.1Q168.8 119.6 169.1 119.8Q169.3 120 169.7 120Q170 120 170.3 120H170.9L171 121ZM165.6 121.2 166.3 120H172.1L171.3 121.2ZM172.4 140.3Q172.3 140.8 171.7 141.2Q171.1 141.6 170.2 141.7Q169.4 141.9 168.6 141.7Q167.8 141.5 167.3 140.9Q166.8 140.3 166.8 139.2V123.2L170.1 122.4V139.2Q170.1 139.8 170.4 140.1Q170.7 140.4 171.1 140.5Q171.4 140.5 171.8 140.4Q172.2 140.4 172.4 140.3Z" fill="#0369A1"/><path d="M112 146V104A9 9 0 0 1 121 95H141A9 9 0 0 1 150 104V146Z" fill="#38BDF8"/><path data-l="ب" d="M130.5 124.8Q129.8 124.8 129.2 124.2Q128.7 123.7 128.7 122.9Q128.7 122.1 129.2 121.6Q129.8 121.1 130.5 121.1Q131.3 121.1 131.8 121.6Q132.4 122.1 132.4 122.9Q132.4 123.7 131.8 124.2Q131.3 124.8 130.5 124.8ZM118.2 118.1 120.9 113.6H139.3V118.1ZM136.8 118.1V113.6H139.3V108.2L143.8 107.2V117.4Q143.8 117.8 143.5 117.9Q143.2 118.1 142.8 118.1Q142.5 118.1 142.5 118.1Z" fill="#0C4A6E"/><path d="M74 146V87A9 9 0 0 1 83 78H103A9 9 0 0 1 112 87V146Z" fill="#0284C7"/><path data-l="ج" d="M92 107.1Q91.1 107.1 90.5 106.4Q89.9 105.8 89.9 104.9Q89.9 104 90.5 103.4Q91.1 102.8 92 102.8Q92.9 102.8 93.5 103.4Q94.1 104 94.1 104.9Q94.1 105.8 93.5 106.4Q92.9 107.1 92 107.1ZM88.6 109.4Q87 108.9 85.8 107.4Q84.6 105.9 84.6 103.3Q84.6 102.5 84.9 101.5Q85.2 100.6 85.8 99.6Q86.4 98.7 87.2 98.1Q86.6 97.5 86.1 96.8Q85.5 96.2 85 95.4Q84.5 94.7 84.2 94L86.6 89.3Q88 91.4 89.6 93.1Q91.3 94.8 92.9 95.8Q94.5 96.8 95.6 96.8H101.8L99.6 102H91.7Q91.3 102 90.6 102.2Q90 102.5 89.5 103.1Q89.1 103.7 89.1 104.6Q89.1 105.8 89.7 106.5Q90.3 107.3 91.3 107.6Q92.3 107.9 93.5 107.9Q94.6 108 95.6 107.8Q96.7 107.7 97.4 107.4Q96.6 108.4 95 109Q93.4 109.6 91.7 109.7Q90 109.8 88.6 109.4Z" fill="#FFFFFF"/><path d="M36 146V70A9 9 0 0 1 45 61H65A9 9 0 0 1 74 70V146Z" fill="#0369A1"/><path data-l="د" d="M41.9 87.4 44.6 82.9H63.6Q63.7 82 63.1 81.5Q62.6 81 60.8 81H45.4L50.4 72.6L50.7 72.9L49 76.5H60.8Q63.1 76.5 64.6 77.2Q66 77.8 66.8 78.9Q67.5 80.1 67.8 81.4Q68.1 82.8 68.1 84.1Q68.1 85.5 68.1 86.6Q68.1 87 67.8 87.2Q67.5 87.3 67.2 87.3Q66.8 87.4 66.8 87.4Z" fill="#FFFFFF"/><circle cx="55" cy="34" r="22" fill="#FEF3C7" opacity=".45" class="em-breath"/><image href="art/home/journey/lamp-done.webp" x="36" y="1" width="38" height="60" class="em-m3"/></svg>'}
Object.assign(window.HiraaEmblems,{islamic_nn:'<svg viewBox="0 0 220 150" class="em-svg" fill="none" aria-hidden="true" focusable="false"><defs><linearGradient id="em-jBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#359477"/><stop offset="52%" stop-color="#1E6E56"/><stop offset="100%" stop-color="#144D3D"/></linearGradient><linearGradient id="em-jWoodL" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#C68E55"/><stop offset="100%" stop-color="#8A572C"/></linearGradient><linearGradient id="em-jWoodR" x1="1" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#D49E66"/><stop offset="100%" stop-color="#9A6537"/></linearGradient><linearGradient id="em-jPageL" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#FBF7EC"/><stop offset="78%" stop-color="#FFFDF7"/><stop offset="100%" stop-color="#E6DAC0"/></linearGradient><linearGradient id="em-jPageR" x1="1" y1="0" x2="0" y2="0"><stop offset="0%" stop-color="#F8F2E2"/><stop offset="78%" stop-color="#FFFDF7"/><stop offset="100%" stop-color="#E6DAC0"/></linearGradient></defs><g class="em-m1"><path d="M26 132V93C26 78 44 74 51 62C58 74 76 78 76 93V132Z" fill="#CCFBF1"/></g><g class="em-m2"><path d="M144 132V93C144 78 162 74 169 62C176 74 194 78 194 93V132Z" fill="#99F6E4"/></g><path d="M62 132V82C62 53 97 45 110 22C123 45 158 53 158 82V132Z" fill="#0F766E"/><g stroke="#5EEAD4" stroke-width="1.5" opacity=".75"><path d="M110 22C91 42 76 58 76 88V104"/><path d="M110 22C101 42 93 58 93 88V104"/><path d="M110 22C110 42 110 58 110 88V104"/><path d="M110 22C119 42 127 58 127 88V104"/><path d="M110 22C129 42 144 58 144 88V104"/><path d="M70 64Q110 76 150 64M62 86Q110 100 158 86"/></g><path d="M110 24V14" stroke="#D97706" stroke-width="2.4" stroke-linecap="round"/><path transform="translate(110 8) scale(1.15)" d="M-6.5 -2.6A7 7 0 1 0 6.5 -2.6A6.7 6.7 0 0 1 -6.5 -2.6Z" fill="#D97706"/><g transform="translate(20.4 16) scale(1.12)"><g><path d="M46 113 L82 86 L86 91 L52 116 Z" fill="url(#em-jWoodL)"/><path d="M114 113 L78 86 L74 91 L108 116 Z" fill="url(#em-jWoodR)"/><circle cx="80" cy="91.5" r="2.6" fill="#E6BE68" stroke="#6E441F" stroke-width="0.8" stroke-opacity="0.5"/></g><g><path d="M31 86 C50 78 68 80 80 88 C92 80 110 78 129 86 L124.5 101 C106 94 90 96 80 103 C70 96 54 94 35.5 101 Z" fill="url(#em-jBody)" stroke="#113C30" stroke-width="0.8" stroke-opacity="0.45"/><path d="M35 83 C52 75 68 78 80 86 C92 78 108 75 125 83 L122.5 96 C106 89 91 91 80 99 C69 91 54 89 37.5 96 Z" fill="#DFD1B4"/><path d="M36 81 C52 73 68 76 80 85 L80 97 C69 89 53 87 38 94 Z" fill="url(#em-jPageL)"/><path d="M124 81 C108 73 92 76 80 85 L80 97 C91 89 107 87 122 94 Z" fill="url(#em-jPageR)"/><path d="M44 82 C54 78.5 64 79.5 73 83.5" stroke="#14B8A6" stroke-width="1.2" stroke-linecap="round" opacity="0.85"/><path d="M45 86 C54 83 64 84 72.5 87.5" stroke="#B9C9D8" stroke-width="0.95" stroke-linecap="round" opacity="0.72"/><path d="M46 90 C54 87.5 62 88.5 70 91" stroke="#B9C9D8" stroke-width="0.9" stroke-linecap="round" opacity="0.58"/><path d="M116 82 C106 78.5 96 79.5 87 83.5" stroke="#14B8A6" stroke-width="1.2" stroke-linecap="round" opacity="0.85"/><path d="M115 86 C106 83 96 84 87.5 87.5" stroke="#B9C9D8" stroke-width="0.95" stroke-linecap="round" opacity="0.72"/><path d="M114 90 C106 87.5 98 88.5 90 91" stroke="#B9C9D8" stroke-width="0.9" stroke-linecap="round" opacity="0.58"/><path d="M80 97 L80 107" stroke="#D1A143" stroke-width="1.8" stroke-linecap="round"/><circle cx="80" cy="108.5" r="2" fill="#E9C36B"/></g></g></svg>',arabic_nn:'<svg viewBox="0 0 220 150" class="em-svg" fill="none" aria-hidden="true" focusable="false"><path d="M40 146V137A9 9 0 0 1 49 128H66A9 9 0 0 1 75 137V146Z" fill="#DBEAFE"/><path d="M75 146V126A9 9 0 0 1 84 117H101A9 9 0 0 1 110 126V146Z" fill="#93C5FD"/><path d="M110 146V115A9 9 0 0 1 119 106H136A9 9 0 0 1 145 115V146Z" fill="#3B82F6"/><path d="M145 146V104A9 9 0 0 1 154 95H171A9 9 0 0 1 180 104V146Z" fill="#1D4ED8"/><g class="em-m1"><path d="M57 8H97A19 19 0 0 1 116 27V67A19 19 0 0 1 97 86H43A5 5 0 0 1 38 81V27A19 19 0 0 1 57 8Z" fill="#1D4ED8"/><path data-l="أ" d="M73.7 30.5V28.9Q73.7 28 73.8 27.5Q73.8 26.9 74 26.2Q74.4 24.8 75.3 23.9Q76.2 23 78 23Q78.7 23 79.6 23.4Q80.5 23.8 81 24.9Q80.7 24.7 79.7 24.5Q78.8 24.3 78.1 24.5Q77.4 24.6 77.1 25.1Q76.7 25.6 76.7 26.1Q76.6 26.5 76.6 26.7Q76.6 27.6 77.1 28Q77.6 28.4 78.3 28.5Q79 28.5 79.6 28.5H80.8L80.8 30.5ZM70.3 30.9 71.7 28.5H83L81.6 30.9ZM83.7 68Q83.4 69 82.2 69.8Q81 70.6 79.4 70.9Q77.8 71.2 76.2 70.8Q74.7 70.5 73.7 69.3Q72.7 68.2 72.7 66V34.7L79.2 33.2V66Q79.2 67.2 79.7 67.8Q80.3 68.3 81 68.4Q81.8 68.5 82.5 68.4Q83.3 68.2 83.7 68Z" fill="#FFFFFF"/></g><g class="em-m2"><path d="M137 26H169A15 15 0 0 1 184 41V84A4 4 0 0 1 180 88H137A15 15 0 0 1 122 73V41A15 15 0 0 1 137 26Z" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="2"/><path data-l="A" d="M149.3 42.5H157L169.2 71.5H161.1L152.9 50.1L144.6 71.5H136.8ZM144.3 60.6H161.2V66.3H144.3Z" fill="#1E3A8A"/></g><path d="M126 14C138 2 156 4 160 18M153 13L160 19.5L166 11.5" stroke="#3B82F6" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',sanaa:'<svg viewBox="0 0 220 150" class="em-svg" fill="none" aria-hidden="true" focusable="false"><defs><linearGradient id="em-sBr" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#F3D27F"/><stop offset="55%" stop-color="#D9A440"/><stop offset="100%" stop-color="#AE7922"/></linearGradient></defs><path d="M4 146V88C4 62 34 50 50 34C66 50 96 62 96 88V146Z" fill="#FEF3C7"/><g class="em-m1"><g transform="translate(-10 0)"><path d="M28 34H92M28 44H92" stroke="#8A5A2E" stroke-width="3.4" stroke-linecap="round"/><path d="M36 146V28H84V146Z" fill="#F1CE92"/><path d="M70 28H84V146H70Z" fill="#C99A56" opacity=".28"/><path d="M36 28V21A5 5 0 0 1 46 21V28Z" fill="#F1CE92"/><path d="M55 28V21A5 5 0 0 1 65 21V28Z" fill="#F1CE92"/><path d="M74 28V21A5 5 0 0 1 84 21V28Z" fill="#F1CE92"/><path d="M34 28H86M36 92H84" stroke="#C99A56" stroke-width="2.6" stroke-linecap="round"/><path d="M41 84V56A6 6 0 0 1 53 56V84Z" fill="#B45309"/><path d="M47 51V84" stroke="#FDE68A" stroke-width="1.5"/><path d="M54 84V56A6 6 0 0 1 66 56V84Z" fill="#B45309"/><path d="M60 51V84" stroke="#FDE68A" stroke-width="1.5"/><path d="M67 84V56A6 6 0 0 1 79 56V84Z" fill="#B45309"/><path d="M73 51V84" stroke="#FDE68A" stroke-width="1.5"/><path d="M53 146V124A7 7 0 0 1 67 124V146Z" fill="#8A5A2E"/></g></g><g class="em-m2"><path d="M165 60C190 52 199 76 189 96C185 105 180 111 174 113" stroke="url(#em-sBr)" stroke-width="7" stroke-linecap="round"/><path d="M129 68C113 67 105 56 98 43C94 37 88 38 83 45C85 29 101 25 108 37C113 47 119 51 127 51Z" fill="url(#em-sBr)"/><path d="M128 140C110 128 111 104 130 92C134 88 135 82 133 76C130 68 126 62 124 55H168C166 62 162 68 159 76C157 82 158 88 162 92C181 104 182 128 164 140Z" fill="url(#em-sBr)"/><path d="M124 55C126 43 140 38 143 26H149C152 38 166 43 168 55Z" fill="url(#em-sBr)"/><path d="M146 26V16" stroke="#A9741F" stroke-width="3" stroke-linecap="round"/><circle cx="146" cy="23" r="4.2" fill="#E9BE5E"/><path d="M124 55H168M133 77H159M130 92H162" stroke="#94631A" stroke-width="2.2" stroke-linecap="round" opacity=".75"/><path d="M125 126C119 116 122 106 131 99" stroke="#FFF1C9" stroke-width="3" stroke-linecap="round" opacity=".7"/><rect x="124" y="138" width="44" height="8" rx="4" fill="#A9741F"/></g><path d="M94 122H120L115.5 144A3 3 0 0 1 112.5 146H101.5A3 3 0 0 1 98.5 144Z" fill="#FFFFFF" stroke="#FDE68A" stroke-width="1.6"/><path d="M96.5 130H117.5" stroke="#D97706" stroke-width="2.4"/></svg>',msc:'<svg viewBox="0 0 220 150" class="em-svg" fill="none" aria-hidden="true" focusable="false"><defs><linearGradient id="em-mBr" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#F3D27F"/><stop offset="100%" stop-color="#B07B24"/></linearGradient></defs><path d="M112 82V136" stroke="#C48F33" stroke-width="6"/><path d="M86 146C90 132 134 132 138 146Z" fill="url(#em-mBr)"/><path d="M125 1A42 42 0 0 1 100 82" stroke="url(#em-mBr)" stroke-width="5" stroke-linecap="round"/><image href="art/home/sections/globe.webp" x="77" y="6" width="70" height="70"/><g class="em-m1"><path d="M39 50H79A19 19 0 0 1 98 69V123A5 5 0 0 1 93 128H39A19 19 0 0 1 20 109V69A19 19 0 0 1 39 50Z" fill="#B45309"/><circle cx="44" cy="80" r="5.6" fill="#FFFFFF"/><path d="M34.0 99.0V97.0A10.0 9.5 0 0 1 54.0 97.0V99.0Z" fill="#FFFFFF"/><circle cx="74" cy="80" r="5.6" fill="#FFFFFF"/><path d="M64.0 99.0V97.0A10.0 9.5 0 0 1 84.0 97.0V99.0Z" fill="#FFFFFF"/><circle cx="59" cy="75" r="9" fill="#B45309"/><circle cx="59" cy="75" r="7.0" fill="#FFFFFF"/><path d="M46.5 98.8V96.2A12.5 11.9 0 0 1 71.5 96.2V98.8Z" fill="#FFFFFF"/></g><g class="em-m2"><path d="M149 66H181A15 15 0 0 1 196 81V113A15 15 0 0 1 181 128H138A4 4 0 0 1 134 124V81A15 15 0 0 1 149 66Z" fill="#FFFFFF" stroke="#FDE68A" stroke-width="2"/><path d="M165 115C151 105 146.5 98 146.5 91.5A9.4 9.4 0 0 1 165 87A9.4 9.4 0 0 1 183.5 91.5C183.5 98 179 105 165 115Z" fill="#D97706"/></g><g class="em-m3"><path d="M167 22H189A11 11 0 0 1 200 33V45A11 11 0 0 1 189 56H159A3 3 0 0 1 156 53V33A11 11 0 0 1 167 22Z" fill="#FEF3C7"/><circle cx="168" cy="39" r="3.2" fill="#B45309"/><circle cx="178" cy="39" r="3.2" fill="#B45309"/><circle cx="188" cy="39" r="3.2" fill="#B45309"/></g></svg>',ig_islamic:'<svg viewBox="0 0 220 150" class="em-svg" fill="none" aria-hidden="true" focusable="false"><g class="em-m1"><path d="M24 132V54H42V132Z" fill="#E0E7FF"/><path d="M20 54H46V62H20Z" fill="#C7D2FE"/><path d="M27 54V40H39V54Z" fill="#E0E7FF"/><path d="M25 40C25 32 31 30 33 22C35 30 41 32 41 40Z" fill="#6366F1"/><path d="M30 84V78A3 3 0 0 1 36 78V84Z" fill="#6366F1"/></g><g class="em-m2"><path d="M178 132V54H196V132Z" fill="#E0E7FF"/><path d="M174 54H200V62H174Z" fill="#C7D2FE"/><path d="M181 54V40H193V54Z" fill="#E0E7FF"/><path d="M179 40C179 32 185 30 187 22C189 30 195 32 195 40Z" fill="#6366F1"/><path d="M184 84V78A3 3 0 0 1 190 78V84Z" fill="#6366F1"/></g><path d="M56 132V88H164V132Z" fill="#C7D2FE"/><path d="M62 90V84C62 55 97 47 110 24C123 47 158 55 158 84V90Z" fill="#0F766E"/><g stroke="#5EEAD4" stroke-width="1.6" opacity=".7"><path d="M110 26C96 46 88 56 87 88M110 26C124 46 132 56 133 88M110 26V88"/></g><path d="M56 88H164" stroke="#115E59" stroke-width="5" stroke-linecap="round"/><path d="M110 26V15" stroke="#D97706" stroke-width="2.6" stroke-linecap="round"/><path transform="translate(110 7) scale(1.3)" d="M-6.5 -2.6A7 7 0 1 0 6.5 -2.6A6.7 6.7 0 0 1 -6.5 -2.6Z" fill="#D97706"/><rect x="60" y="110" width="100" height="38" rx="13" fill="#312E81" stroke="#FFFFFF" stroke-width="3"/><path data-l="4IS1" d="M88 133.7V130.8L92.7 120.8H96.8L91.6 132.2L90.5 130.5H101.5V133.7ZM95.4 127H99.4V137.3H95.4ZM103.9 120.8H108.1V137.3H103.9ZM122.7 125.7Q121.8 125.2 120.8 124.8Q119.8 124.4 118.9 124.2Q118 124 117.4 124Q116.6 124 116.1 124.3Q115.7 124.6 115.7 125.2Q115.7 125.8 116.1 126.2Q116.6 126.5 117.3 126.8Q118.1 127.1 119.1 127.3Q120 127.6 120.9 127.9Q121.8 128.3 122.6 128.8Q123.4 129.4 123.8 130.3Q124.3 131.1 124.3 132.4Q124.3 134.1 123.4 135.2Q122.5 136.4 121 136.9Q119.5 137.5 117.7 137.5Q116.3 137.5 114.9 137.2Q113.6 136.9 112.3 136.3Q111.1 135.7 110.1 134.9L111.8 131.5Q112.6 132.3 113.7 132.9Q114.7 133.4 115.8 133.7Q116.9 134.1 117.7 134.1Q118.7 134.1 119.3 133.7Q119.8 133.3 119.8 132.6Q119.8 132 119.3 131.6Q118.9 131.2 118.1 131Q117.3 130.7 116.4 130.5Q115.5 130.2 114.5 129.9Q113.6 129.6 112.8 129Q112.1 128.5 111.6 127.7Q111.1 126.8 111.1 125.5Q111.1 124 112 122.9Q112.8 121.7 114.3 121.1Q115.7 120.5 117.7 120.5Q119.5 120.5 121.3 121Q123 121.5 124.3 122.4ZM124.5 120.8H132V137.3H127.7V122.4L129.6 124.3H124.5Z" fill="#FFFFFF"/></svg>',ig_arabic:'<svg viewBox="0 0 220 150" class="em-svg" fill="none" aria-hidden="true" focusable="false"><g class="em-m1"><g transform="rotate(-9 70 70)"><path d="M55 14H111A13 13 0 0 1 124 27V105A13 13 0 0 1 111 118H46A4 4 0 0 1 42 114V27A13 13 0 0 1 55 14Z" fill="#C7D2FE"/></g></g><path d="M72 6H136A14 14 0 0 1 150 20V120A4 4 0 0 1 146 124H72A14 14 0 0 1 58 110V20A14 14 0 0 1 72 6Z" fill="#FFFFFF" stroke="#C7D2FE" stroke-width="2"/><path data-l="ض" d="M109.7 26Q108.5 26 107.6 25.1Q106.7 24.3 106.7 23Q106.7 21.8 107.6 20.9Q108.5 20 109.7 20Q111 20 111.8 20.9Q112.7 21.8 112.7 23Q112.7 24.3 111.8 25.1Q111 26 109.7 26ZM89.4 39.1V30.3L96.7 28.7V39.1ZM84.8 62Q81.6 62 79.7 60.9Q77.7 59.7 76.7 58Q75.6 56.3 75.3 54.5Q74.9 52.8 74.9 51.6Q74.9 49.3 75.9 47.2Q76.8 45.2 78.3 43.5Q79.8 41.9 81.4 40.8Q81.5 41.8 81.3 42.7Q81.1 43.6 80.4 44.6Q81 44.8 81.4 45.6Q81.8 46.4 81.9 47.2Q82.1 48 81.9 48.6Q81.1 47.9 80.2 47.8Q79.4 47.8 78.7 48.3Q78 48.8 77.5 49.6Q77 50.3 77 51.7Q77 53.7 78 55.3Q78.9 57 80.5 58Q82 59 83.9 59Q85.9 59 87.1 57.9Q88.4 56.7 88.9 54.5Q89.4 52.4 89.4 49.5V35.5L96.7 33.9V51.6Q96.7 54.5 95.4 56.9Q94 59.2 91.4 60.6Q88.8 62 84.8 62ZM93.9 51.6V44.3H125.8Q125.9 42.9 125 42.1Q124.1 41.2 121.2 41.2H93.9V33.9H121.2Q125 33.9 127.3 35Q129.7 36.1 130.9 37.9Q132.1 39.8 132.6 41.9Q133.1 44.1 133.1 46.3Q133.1 48.5 133.1 50.4Q133.1 51 132.6 51.3Q132.1 51.6 131.5 51.6Q131 51.6 131 51.6Z" fill="#312E81"/><path d="M74 78H134M74 92H112" stroke="#C7D2FE" stroke-width="5" stroke-linecap="round"/><image href="art/home/sections/pen.webp" x="132" y="40" width="66" height="66" class="em-m2"/><rect x="60" y="110" width="100" height="38" rx="13" fill="#312E81" stroke="#FFFFFF" stroke-width="3"/><path data-l="4AA1" d="M80.2 133.8V130.9L85 120.5H89.3L83.9 132.2L82.8 130.5H94.2V133.8ZM87.9 126.9H92V137.5H87.9ZM102.1 120.5H106.7L113.8 137.5H109.1L104.3 124.9L99.4 137.5H94.8ZM99.2 131.1H109.1V134.4H99.2ZM120.9 120.5H125.4L132.6 137.5H127.8L123 124.9L118.1 137.5H113.6ZM117.9 131.1H127.9V134.4H117.9ZM132.1 120.5H139.8V137.5H135.4V122.1L137.3 124.1H132.1Z" fill="#FFFFFF"/></svg>',gcse_arabic:'<svg viewBox="0 0 220 150" class="em-svg" fill="none" aria-hidden="true" focusable="false"><path d="M48 78V68A62 62 0 0 1 172 68V78" stroke="#6366F1" stroke-width="10" stroke-linecap="round"/><g class="em-m1"><rect x="34" y="66" width="28" height="48" rx="13" fill="#312E81"/><rect x="58" y="72" width="9" height="36" rx="4.5" fill="#A5B4FC"/></g><g class="em-m2"><rect x="158" y="66" width="28" height="48" rx="13" fill="#312E81"/><rect x="153" y="72" width="9" height="36" rx="4.5" fill="#A5B4FC"/></g><path d="M90 26H110A14 14 0 0 1 124 40V62A14 14 0 0 1 110 76H80A4 4 0 0 1 76 72V40A14 14 0 0 1 90 26Z" fill="#312E81"/><path data-l="أ" d="M97.8 40V38.9Q97.8 38.3 97.9 38Q97.9 37.6 98 37.2Q98.3 36.2 98.9 35.6Q99.5 35 100.7 35Q101.1 35 101.7 35.3Q102.3 35.5 102.6 36.3Q102.5 36.2 101.8 36Q101.2 35.8 100.8 36Q100.3 36.1 100 36.4Q99.8 36.8 99.8 37Q99.8 37.3 99.8 37.5Q99.8 38.1 100.1 38.3Q100.4 38.6 100.9 38.6Q101.3 38.7 101.7 38.7H102.5L102.5 40ZM95.5 40.3 96.5 38.7H104L103 40.3ZM104.5 65Q104.3 65.7 103.5 66.2Q102.7 66.7 101.6 66.9Q100.5 67.1 99.5 66.9Q98.5 66.6 97.8 65.9Q97.1 65.1 97.1 63.7V42.8L101.5 41.8V63.7Q101.5 64.5 101.8 64.8Q102.2 65.2 102.7 65.3Q103.2 65.4 103.7 65.2Q104.2 65.1 104.5 65Z" fill="#FFFFFF"/><g class="em-m3"><path d="M119 58H135A11 11 0 0 1 146 69V93A3 3 0 0 1 143 96H119A11 11 0 0 1 108 85V69A11 11 0 0 1 119 58Z" fill="#FFFFFF" stroke="#C7D2FE" stroke-width="2"/><path data-l="A" d="M124.8 68.5H129.4L136.5 85.5H131.8L127 72.9L122.1 85.5H117.5ZM121.9 79.1H131.8V82.4H121.9Z" fill="#312E81"/></g><rect x="60" y="110" width="100" height="38" rx="13" fill="#4338CA" stroke="#FFFFFF" stroke-width="3"/><path data-l="1AA0" d="M78.7 120.6H86.3V137.4H81.9V122.3L83.8 124.2H78.7ZM95.7 120.6H100.2L107.2 137.4H102.6L97.8 125L93 137.4H88.5ZM92.8 131.1H102.6V134.4H92.8ZM114.1 120.6H118.6L125.6 137.4H121L116.3 125L111.5 137.4H107ZM111.3 131.1H121V134.4H111.3ZM133.9 120.5Q137.5 120.5 139.4 122.7Q141.3 124.9 141.3 129Q141.3 133.1 139.4 135.3Q137.5 137.5 133.9 137.5Q130.3 137.5 128.4 135.3Q126.5 133.1 126.5 129Q126.5 124.9 128.4 122.7Q130.3 120.5 133.9 120.5ZM133.9 123.7Q132.4 123.7 131.7 124.9Q131 126.2 131 129Q131 131.8 131.7 133.1Q132.4 134.3 133.9 134.3Q135.5 134.3 136.2 133.1Q136.9 131.8 136.9 129Q136.9 126.2 136.2 124.9Q135.5 123.7 133.9 123.7Z" fill="#FFFFFF"/></svg>',alevel_arabic:'<svg viewBox="0 0 220 150" class="em-svg" fill="none" aria-hidden="true" focusable="false"><rect x="24" y="94" width="104" height="17" rx="5" fill="#312E81"/><path d="M102 98H128V107H102Z" fill="#FFFFFF"/><path d="M36 98V107" stroke="#A5B4FC" stroke-width="3" stroke-linecap="round"/><rect x="32" y="77" width="92" height="17" rx="5" fill="#A5B4FC"/><path d="M98 81H124V90H98Z" fill="#FFFFFF"/><path d="M44 81V90" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/><rect x="26" y="60" width="98" height="17" rx="5" fill="#6366F1"/><path d="M98 64H124V73H98Z" fill="#FFFFFF"/><path d="M38 64V73" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/><g class="em-m2"><path d="M136 62H200V104A6 6 0 0 1 194 110H142A6 6 0 0 1 136 104Z" fill="#1E1B4B"/><path d="M160 76L182 87L160 98Z" fill="#FFFFFF"/><path d="M136 50H200V62H136Z" fill="#E0E7FF"/><path d="M142 50H154L148 62H136ZM166 50H178L172 62H160ZM190 50H200V54L196 62H184Z" fill="#1E1B4B"/><g transform="rotate(-16 136 48)"><path d="M136 36H200V48H136Z" fill="#E0E7FF"/><path d="M136 36H142L148 48H136ZM154 36H166L172 48H160ZM178 36H190L196 48H184Z" fill="#1E1B4B"/></g></g><image href="art/home/sections/cap.webp" x="24" y="-10" width="100" height="84" class="em-m3"/><rect x="60" y="110" width="100" height="38" rx="13" fill="#1E1B4B" stroke="#FFFFFF" stroke-width="3"/><path data-l="9AA0" d="M78.5 133.2Q79.2 133.7 80.1 134Q81 134.2 81.9 134.2Q83.2 134.2 84.1 133.7Q84.9 133.2 85.3 132.2Q85.8 131.2 85.7 129.8Q85.2 130.6 84.2 131.1Q83.2 131.6 81.9 131.6Q80.3 131.6 79.1 130.9Q77.9 130.3 77.2 129Q76.6 127.8 76.6 126.2Q76.6 124.4 77.4 123.2Q78.1 121.9 79.5 121.2Q80.9 120.5 82.7 120.5Q84.9 120.5 86.5 121.5Q88.1 122.5 88.9 124.3Q89.8 126.2 89.8 128.7Q89.8 131.4 88.8 133.3Q87.9 135.3 86.2 136.4Q84.5 137.5 82.2 137.5Q80.8 137.5 79.4 137.1Q78 136.7 76.9 136.1ZM82.9 123.8Q82.1 123.8 81.6 124.1Q81.1 124.4 80.8 124.9Q80.5 125.4 80.5 126.2Q80.5 127.3 81.1 127.9Q81.7 128.5 82.8 128.5Q83.6 128.5 84.2 128.2Q84.7 127.9 85 127.4Q85.3 126.8 85.3 126.2Q85.3 125.7 85.1 125.3Q85 124.9 84.7 124.5Q84.4 124.2 84 124Q83.5 123.8 82.9 123.8ZM98 120.7H102.4L109.4 137.3H104.8L100.1 125L95.3 137.3H90.8ZM95.1 131H104.8V134.3H95.1ZM116.3 120.7H120.8L127.8 137.3H123.2L118.5 125L113.7 137.3H109.2ZM113.5 131H123.2V134.3H113.5ZM136 120.5Q139.6 120.5 141.5 122.7Q143.4 124.9 143.4 129Q143.4 133.1 141.5 135.3Q139.6 137.5 136 137.5Q132.5 137.5 130.5 135.3Q128.6 133.1 128.6 129Q128.6 124.9 130.5 122.7Q132.5 120.5 136 120.5ZM136 123.7Q134.5 123.7 133.8 124.9Q133.1 126.2 133.1 129Q133.1 131.8 133.8 133Q134.5 134.3 136 134.3Q137.6 134.3 138.3 133Q139 131.8 139 129Q139 126.2 138.3 124.9Q137.6 123.7 136 123.7Z" fill="#FFFFFF"/></svg>',kg:'<svg viewBox="0 0 220 150" class="em-svg" fill="none" aria-hidden="true" focusable="false"><g class="em-m1"><path d="M42 82H78A14 14 0 0 1 92 96V132A14 14 0 0 1 78 146H42A14 14 0 0 1 28 132V96A14 14 0 0 1 42 82Z" fill="#1D4ED8"/><path data-l="أ" d="M57.4 100.9V99.7Q57.4 99 57.5 98.5Q57.5 98.1 57.6 97.6Q57.9 96.4 58.6 95.7Q59.4 95 60.8 95Q61.3 95 62 95.3Q62.8 95.6 63.1 96.5Q62.9 96.4 62.2 96.2Q61.4 96 60.9 96.2Q60.3 96.3 60.1 96.7Q59.8 97.1 59.8 97.4Q59.7 97.8 59.7 97.9Q59.7 98.7 60.1 99Q60.5 99.3 61 99.3Q61.6 99.4 62 99.4H63L63 100.9ZM54.7 101.2 55.8 99.4H64.7L63.6 101.2ZM65.3 130.6Q65.1 131.5 64.1 132.1Q63.2 132.7 61.9 132.9Q60.6 133.1 59.4 132.8Q58.2 132.6 57.4 131.7Q56.6 130.7 56.6 129.1V104.2L61.8 103.1V129.1Q61.8 130 62.2 130.4Q62.6 130.9 63.2 131Q63.8 131 64.4 130.9Q65 130.8 65.3 130.6Z" fill="#FFFFFF"/></g><path d="M110 82H146A14 14 0 0 1 160 96V132A14 14 0 0 1 146 146H110A14 14 0 0 1 96 132V96A14 14 0 0 1 110 82Z" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="2"/><path data-l="ب" d="M127.3 127Q126.1 127 125.3 126.2Q124.5 125.4 124.5 124.2Q124.5 123.1 125.3 122.3Q126.1 121.5 127.3 121.5Q128.4 121.5 129.2 122.3Q130 123.1 130 124.2Q130 125.4 129.2 126.2Q128.4 127 127.3 127ZM109 117.1 113 110.5H140.3V117.1ZM136.5 117.1V110.5H140.3V102.5L147 101V116Q147 116.6 146.5 116.8Q146 117.1 145.6 117.1Q145.1 117.1 145.1 117.1Z" fill="#1E3A8A"/><g class="em-m3"><g transform="rotate(-7 94 48)"><path d="M76 16H112A14 14 0 0 1 126 30V66A14 14 0 0 1 112 80H76A14 14 0 0 1 62 66V30A14 14 0 0 1 76 16Z" fill="#38BDF8"/><path data-l="ت" d="M98.3 41.5Q96.8 41.5 95.8 40.5Q94.8 39.4 94.8 38Q94.8 36.5 95.8 35.5Q96.8 34.5 98.3 34.5Q99.7 34.5 100.8 35.5Q101.8 36.5 101.8 38Q101.8 39.4 100.8 40.5Q99.7 41.5 98.3 41.5ZM87.9 41.5Q86.4 41.5 85.4 40.5Q84.4 39.4 84.4 38Q84.4 36.5 85.4 35.5Q86.4 34.5 87.9 34.5Q89.3 34.5 90.3 35.5Q91.3 36.5 91.3 38Q91.3 39.4 90.3 40.5Q89.3 41.5 87.9 41.5ZM69.9 61.5 75 53.1H109.7V61.5ZM104.8 61.5V53.1H109.7V42.9L118.1 41V60.1Q118.1 60.8 117.5 61.1Q116.9 61.4 116.3 61.5Q115.7 61.5 115.7 61.5Z" fill="#FFFFFF"/></g></g><g class="em-m2"><circle cx="184" cy="122" r="24" fill="#0F766E"/><path d="M162 112C174 122 194 122 206 112M162 132C174 122 194 122 206 132" stroke="#99F6E4" stroke-width="3.4" stroke-linecap="round"/><path d="M173 108A20 20 0 0 1 184 104" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity=".75"/></g></svg>'})
Object.assign(window.HiraaEmblems,{readers:'<svg viewBox="0 0 220 150" class="em-svg" fill="none" aria-hidden="true" focusable="false"><path d="M152 136V89A7 7 0 0 1 159 82H181A7 7 0 0 1 188 89V136Z" fill="#A9D8FB"/><path d="M159 95H181M159 101H181" stroke="#0A2647" stroke-width="2.4" stroke-linecap="round" opacity=".8"/><circle cx="170" cy="123" r="3.3" fill="#0A2647"/><g class="em-m2"><path d="M112 136V71A7 7 0 0 1 119 64H141A7 7 0 0 1 148 71V136Z" fill="#7CC2F6"/><path d="M119 77H141M119 83H141" stroke="#0A2647" stroke-width="2.4" stroke-linecap="round" opacity=".8"/><circle cx="130" cy="123" r="3.3" fill="#0A2647"/><circle cx="130" cy="112" r="3.3" fill="#0A2647"/></g><path d="M72 136V54A7 7 0 0 1 79 47H101A7 7 0 0 1 108 54V136Z" fill="#459FE6"/><path d="M79 60H101M79 66H101" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity=".8"/><circle cx="90" cy="123" r="3.3" fill="#FFFFFF"/><circle cx="90" cy="112" r="3.3" fill="#FFFFFF"/><circle cx="90" cy="101" r="3.3" fill="#FFFFFF"/><g class="em-m1"><path d="M32 136V37A7 7 0 0 1 39 30H61A7 7 0 0 1 68 37V136Z" fill="#1266BB"/><path d="M39 43H61M39 49H61" stroke="#FFFFFF" stroke-width="2.4" stroke-linecap="round" opacity=".8"/><circle cx="50" cy="123" r="3.3" fill="#FFFFFF"/><circle cx="50" cy="112" r="3.3" fill="#FFFFFF"/><circle cx="50" cy="101" r="3.3" fill="#FFFFFF"/><circle cx="50" cy="90" r="3.3" fill="#FFFFFF"/></g><rect x="18" y="137" width="184" height="9" rx="4.5" fill="#1266BB" opacity=".22"/><g class="em-m3"><path d="M50 -4L54.3 5.6L64.8 6.7L57 13.7L59.2 24L50 18.7L40.8 24L43 13.7L35.2 6.7L45.7 5.6Z" fill="#1FA39B" stroke="#1FA39B" stroke-width="3" stroke-linejoin="round"/></g></svg>',shelf:'<svg viewBox="0 0 220 150" class="em-svg" fill="none" aria-hidden="true" focusable="false"><rect x="30" y="4" width="160" height="142" rx="14" fill="#1266BB"/><rect x="39" y="13" width="142" height="56" rx="6" fill="#E8F4FF"/><rect x="39" y="78" width="142" height="56" rx="6" fill="#E8F4FF"/><g class="em-m1"><rect x="160" y="25" width="14" height="44" rx="2.5" fill="#459FE6"/><path d="M163 32H171" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity=".75"/><rect x="144" y="31" width="14" height="38" rx="2.5" fill="#A9D8FB"/><path d="M147 38H155" stroke="#0A2647" stroke-width="2" stroke-linecap="round" opacity=".75"/><rect x="128" y="22" width="14" height="47" rx="2.5" fill="#1266BB"/><path d="M131 29H139" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity=".75"/><rect x="112" y="29" width="14" height="40" rx="2.5" fill="#7CC2F6"/><path d="M115 36H123" stroke="#0A2647" stroke-width="2" stroke-linecap="round" opacity=".75"/><g transform="rotate(14 100 69)"><rect x="92" y="27" width="13" height="42" rx="2.5" fill="#1E6E56"/><path d="M95 34H102" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity=".75"/></g></g><image href="art/home/journey/lamp-done.webp" x="42" y="16" width="34" height="53" class="em-m3"/><g class="em-m2"><rect x="46" y="88" width="14" height="46" rx="2.5" fill="#1266BB"/><path d="M49 95H57" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity=".75"/><rect x="62" y="95" width="14" height="39" rx="2.5" fill="#7CC2F6"/><path d="M65 102H73" stroke="#0A2647" stroke-width="2" stroke-linecap="round" opacity=".75"/><rect x="78" y="90" width="14" height="44" rx="2.5" fill="#459FE6"/><path d="M81 97H89" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity=".75"/><rect x="94" y="98" width="14" height="36" rx="2.5" fill="#A9D8FB"/><path d="M97 105H105" stroke="#0A2647" stroke-width="2" stroke-linecap="round" opacity=".75"/><rect x="110" y="87" width="14" height="47" rx="2.5" fill="#1E6E56"/><path d="M113 94H121" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity=".75"/><rect x="132" y="124" width="44" height="10" rx="2.5" fill="#459FE6"/><rect x="136" y="113" width="38" height="10" rx="2.5" fill="#7CC2F6"/><rect x="133" y="102" width="40" height="10" rx="2.5" fill="#1266BB"/></g></svg>'})
const TermRules=(()=>{const GAIN_EXP=30,GAIN_ABOVE=55
const POST_ABOVE=65,POST_EXP=60
const CEIL_ABOVE=85,HOLD=75,DROP=10
const MASTER=.75,NEAR=.5
const pct=(score,max)=>max>0&&score!=null?Math.round(score/max*100):null
const mean=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:null
const isNum=x=>typeof x==="number"&&isFinite(x)
const BASE=[{k:"adv",min:75,ar:"انطلاق متقدم (إثراء)",en:"Advanced Starting Point (Enrichment)",range:"75% فأكثر",rangeEn:"75% and over"},{k:"good",min:50,ar:"انطلاق جيد",en:"Good Starting Point",range:"50–74%",rangeEn:"50–74%"},{k:"std",min:25,ar:"انطلاق معياري (طبيعي قبل التدريس)",en:"Standard Starting Point",range:"25–49%",rangeEn:"25–49%"},{k:"pre",min:0,ar:"يحتاج تهيئة قبلية",en:"Needs Pre-Requisite Support",range:"أقل من 25%",rangeEn:"under 25%"}]
const baseBand=p=>isNum(p)?BASE.find(b=>p>=b.min)||BASE[3]:null
const guessPct=n=>n>=2?Math.round(100/n):null
const optCount=qs=>{const c={};(qs||[]).forEach(q=>{if(q&&(!q.qtype||q.qtype==="mcq")&&Array.isArray(q.options)&&q.options.length>1)c[q.options.length]=(c[q.options.length]||0)+1})
const k=Object.keys(c).sort((a,b)=>c[b]-c[a])
return k.length?+k[0]:0}
const rangeTxt=(b,n,en)=>{const r=en?b.rangeEn:b.range,g=guessPct(n)
return b.k!=="pre"||!g?r:g<=25?r+(en?" (below the guessing level)":" (دون عتبة التخمين)"):r+(en?` (guessing level here: ${g}%)`:` (وعتبة التخمين هنا ${g}%)`)}
const OPT_W={3:["ثلاثة خيارات","three options"],4:["أربعة خيارات","four options"],5:["خمسة خيارات","five options"]}
const guessTxt=(L,en)=>{const X=[].concat(L).filter(n=>OPT_W[n]).map(n=>en?`about ${guessPct(n)}% on questions with ${OPT_W[n][1]}`:`نحو ${guessPct(n)}% في أسئلة من ${OPT_W[n][0]}`)
return X.length?en?`Guessing alone gives ${X.join(", and ")}.`:`يبلغ التخمين وحده ${X.join("، و")}.`:""}
const gainAtLeast=(pre,post,c)=>pre<100&&(post-pre)*100>=c*(100-pre)
const gain=(pre,post)=>!isNum(pre)||!isNum(post)||pre>=100||post<pre?null:Math.floor((post-pre)*100/(100-pre)+1e-9)/100
const progress=(pre,post)=>{if(!isNum(pre)||!isNum(post))return null
if(gainAtLeast(pre,post,GAIN_ABOVE)&&post>=POST_ABOVE||post>=CEIL_ABOVE&&post>=pre)return"Above"
if(gainAtLeast(pre,post,GAIN_EXP)&&post>=POST_EXP||post>=HOLD&&post>=pre-DROP)return"Expected"
return"Below"}
const PROG={Above:["أعلى من المتوقع","Better than expected"],Expected:["ضمن المتوقع","As expected"],Below:["دون المتوقع","Below expected"]}
const groupGain=pairs=>{const P=pairs.filter(([a,b])=>isNum(a)&&isNum(b))
if(!P.length)return null
const a=mean(P.map(x=>x[0])),b=mean(P.map(x=>x[1]))
return{n:P.length,pre:Math.round(a),post:Math.round(b),delta:Math.round(b-a),g:a>=100||b<a?null:Math.floor((b-a)*100/(100-a)+1e-9)/100}}
const gTxt=g=>g==null?"—":g.toFixed(2)
const rubricKeys=(kind,year)=>kind==="diagnostic"?year<=2?["s_artic"]:["s_tajweed","s_fluency"]:kind==="post"&&year<=2?["s_hifz","s_artic"]:["s_hifz","s_tajweed","s_fluency"]
const reciteMax=kind=>kind==="diagnostic"?10:20
const reciteMarks=(r,kind,year)=>{if(!r||!r.marked_at)return null
const v=k=>r[k]==null?null:Number(r[k]),K=rubricKeys(kind,year)
if(K.some(k=>v(k)==null))return null
const til=K.filter(k=>k!=="s_hifz").reduce((a,k)=>a+v(k),0),hifz=K.includes("s_hifz")?v("s_hifz"):null
return{til,hifz,total:til+(hifz||0)}}
const reciteProgress=(a,b)=>a&&b?{pre:a.til,post:b.til,delta:b.til-a.til}:null
const finalPost=(mcq,marks)=>!isNum(mcq)?null:marks?{pct:Math.round((mcq*8+marks.total*10)/10),mcq,rec:marks.total,provisional:false}:{pct:mcq,mcq,rec:null,provisional:true}
const ANCHOR_WARN=50
const anchorShare=forms=>{const F=(forms||[]).filter(f=>f&&f[1]>0)
if(!F.length)return null
const p=F.map(f=>Math.round(f[0]/f[1]*100))
return{min:Math.min(...p),max:Math.max(...p),n:F.length,warn:F.some(f=>f[0]*100>ANCHOR_WARN*f[1])}}
const outcomeLevel=r=>r>=MASTER?"mastered":r>=NEAR?"developing":"needs_support"
const MIN_N=10,SOLID_N=30
const variance=a=>{const m=mean(a)
return a.length>1?a.reduce((x,y)=>x+(y-m)**2,0)/(a.length-1):0}
const pearson=(x,y)=>{const n=x.length,mx=mean(x),my=mean(y)
let a=0,b=0,c=0
for(let i=0;i<n;i++){a+=(x[i]-mx)*(y[i]-my)
b+=(x[i]-mx)**2
c+=(y[i]-my)**2}return b>0&&c>0?a/Math.sqrt(b*c):null}
const full=M=>M.filter(r=>r.length&&r.every(v=>v===0||v===1))
const alpha=M0=>{const M=full(M0),k=M.length?M[0].length:0
if(M.length<2||k<2)return null
const vt=variance(M.map(r=>r.reduce((a,b)=>a+b,0)))
if(!(vt>0))return null
let s=0
for(let j=0;j<k;j++)s+=variance(M.map(r=>r[j]))
return k/(k-1)*(1-s/vt)}
const difficulty=col=>mean(col.filter(v=>v===0||v===1))
const pointBiserial=(M0,j)=>{const M=full(M0)
return M.length<3?null:pearson(M.map(r=>r[j]),M.map(r=>r.reduce((a,b,i)=>i===j?a:a+b,0)))}
const itemStats=(M0,ids)=>{const M=full(M0),n=M.length,k=n?M[0].length:0
if(n<MIN_N||k<5)return null
const items=ids.map((id,j)=>{const p=difficulty(M.map(r=>r[j])),r=pointBiserial(M,j)
return{id,p,r,flag:p>.95?"easy":p<.15?"hard":r==null||r<.1?"disc":null}})
return{n,k,alpha:alpha(M),items,weak:items.filter(x=>x.flag),solid:n>=SOLID_N}}
const nearLessons=(rows,ref)=>{const R=typeof ref==="function"?ref:()=>ref
const key=r=>{const L=r.lessons,u=L&&L.units,q=R(r.outcome_id)||{}
if(!u)return null
const y=+q.y||0,t=+q.t||0,g=+u.year_group||0,m=+u.term||0
return[y?Math.abs(g-y):0,g,t?m===t?0:m<t?t-m:2+m-t:m,String(L.code||"")]}
return(rows||[]).map(r=>[key(r),r]).sort(([a],[b])=>{if(!a||!b)return a?-1:b?1:0
for(let i=0;i<4;i++)if(a[i]!==b[i])return a[i]<b[i]?-1:1
return 0}).map(x=>x[1])}
return{nearLessons,BASE,guessPct,optCount,rangeTxt,guessTxt,PROG,MASTER,CUTS:{GAIN_EXP,GAIN_ABOVE,POST_ABOVE,POST_EXP,CEIL_ABOVE,HOLD,DROP},pct,baseBand,gain,gTxt,progress,groupGain,rubricKeys,reciteMax,reciteMarks,reciteProgress,finalPost,anchorShare,outcomeLevel,alpha,difficulty,pointBiserial,itemStats}})();(function(root){"use strict"
const TR=typeof TermRules!=="undefined"?TermRules:require("./termrules.js"),C=TR.CUTS
const EPS=1e-9,num=x=>x==null||x===""||!isFinite(+x)?null:+x,clamp=(v,a,b)=>Math.min(b,Math.max(a,v))
const CMP={below:["دون المتوقع","Below expected"],in_line:["ضمن المتوقع","In line with expected"],above:["أعلى من المتوقع","Above expected"]}
const TONE={adv:"up",good:"up",std:"mid",pre:"low"},BASE=TR.BASE.map(b=>({...b,tone:TONE[b.k]}))
const baseOf=p=>{const v=num(p),b=v==null?null:TR.baseBand(v)
return b?BASE.find(x=>x.k===b.k):null}
const ATT={inline:60,above:75}
const attOf=p=>{const v=num(p)
return v==null?null:v>=ATT.above?"above":v>=ATT.inline?"in_line":"below"}
const GB_BANDS=[[90,"Significantly Above","أعلى بكثير من المتوقع","#0B7A5B"],[75,"Above","أعلى من المتوقع","#3FA34D"],[60,"In-line","ضمن المتوقع","#C99A00"],[45,"Below","دون المتوقع","#E8833A"],[0,"Significantly Below","دون المتوقع بكثير","#D64545"]]
const BENCH_LV={cmp:["below","below","in_line","above"],std:[["مبتدئ","Beginning"],["متعلّم","Developing"],["متمكّن","Proficient"],["متقن","Mastery"]],darna:[["الدروازة","Al Darwaza (the main gate)"],["الحوي","Al Hawi (the courtyard, heart of the home)"],["الميلس","Al Meylis (the majlis)"],["البرجيل","Al Barjeel (the wind tower, the highest point of the house)"]]}
const ISD={min:3,above:75,inline:60}
const LO={mastered:TR.MASTER,near:.5}
const masteryOf=r=>r>=LO.mastered-EPS?"mastered":r>=LO.near-EPS?"developing":"needs_support"
const isMastered=(ok,n)=>n>0&&ok/n>=LO.mastered-EPS
function computeProgress(pre,post){const a=num(pre),b=num(post),j=TR.progress(a,b)
return j?{g:TR.gain(a,b),v:{Above:"above",Expected:"in_line",Below:"below"}[j]}:null}const GB_W={1:[.2,.1],2:[.25,.1],3:[.25,.1]}
const gbShare=t=>{const[c,f]=GB_W[t]
return[c,f].map(x=>Math.round(x/(c+f)*1e3)/10)}
const GB_LAB={w1:"اختبار تحريري 1",w2:"اختبار تحريري 2",rec:"تلاوة",mem:"حفظ وتسميع",act:"أنشطة كتابية",ard:"قراءة",awr:"كتابة وتحدّث",proj:"مشروع",part:"مشاركة وبحث",fin:"الاختبار النهائي"}
const gbComps=(subject,grade)=>{const two=+subject===1?["rec","mem"]:+subject===2?["ard","awr"]:["proj","part"],ks=["w1","w2",...two,"act"].map(k=>[k,GB_LAB[k],20])
return+subject===1?[...ks,["fw","نهاية الفصل: كتابي",+grade>=1&&+grade<=2?60:80],["fr",+grade>=1&&+grade<=2?"نهاية الفصل: القرآن":"نهاية الفصل: تلاوة",+grade>=1&&+grade<=2?40:20]]:[...ks,["fin",GB_LAB.fin,100]]}
const GB_OLD={ard:["rec"],proj:["rec"],awr:["mem"],part:["mem"],fin:["fw","fr"]}
const gbCell=(get,k)=>{const v=num(get(k))
if(v!=null)return{v,old:false}
const o=(GB_OLD[k]||[]).map(x=>num(get(x))).filter(x=>x!=null)
return o.length?{v:o.reduce((a,x)=>a+x,0),old:true}:{v:null,old:false}}
const gbPath=(a,b)=>{const x=num(a),y=num(b)
if(x==null||y==null)return null
const at=m=>GB_BANDS.findIndex(z=>m>=z[0]),i=at(x),j=at(y)
return{from:GB_BANDS[i],to:GB_BANDS[j],step:i-j,drop:j>i}}
const XW_NN=[{hiraa:0,ar:"الروضة",en:"KG / Pre-1",from:null,to:null,moe:["تمهيدي ما قبل المستوى 1","Pre-Level 1"]},{hiraa:1,ar:"الصفان 1–2",en:"Grades 1–2",from:1,to:2},{hiraa:2,ar:"الصفوف 3–5",en:"Grades 3–5",from:3,to:4},{hiraa:3,ar:"الصفوف 6–8",en:"Grades 6–8",from:5,to:6},{hiraa:4,ar:"الصفوف 9–12",en:"Grades 9–12",from:7,to:9}]
const moeToHiraa=lv=>{const v=num(lv)
if(v==null)return null
const r=XW_NN.find(x=>x.from!=null&&v>=x.from&&v<=x.to)
return r?r.hiraa:v<1?0:null}
const LIB={per:3,max:36,up:3,upPct:.8}
const libRange=g=>{const v=num(g)
return v==null||v<1||v>12?null:[LIB.per*v-2,LIB.per*v]}
const libGrade=lv=>{const v=num(lv)
return v==null||v<1||v>LIB.max?null:Math.ceil(v/LIB.per)}
const libCmp=(lv,g)=>{const r=libRange(g),v=num(lv)
return!r||v==null?null:v<r[0]?"below":v>r[1]?"above":"in_line"}
const MDR_SERIES={4:["Bn","Bi"],5:["Bn","Bi"],6:["Mn","Mi"],7:["Mn","Mi"],8:["An","Ai"],9:["An","Ai"]}
const AR_LV={min:1,max:9}
const AR_CEFR={1:"Pre-A1",2:"A1.1",3:"A1.2",4:"A2.1",5:"A2.2",6:"B1.1",7:"B1.2",8:"B2.1",9:"B2.2"}
const arYears=(yg,start,years)=>{const y=num(years)
if(y!=null&&y>0)return clamp(Math.floor(y),AR_LV.min,AR_LV.max)
const g=num(yg),s=num(start)
if(g==null||s==null||g<1)return null
return clamp(g-Math.max(1,s)+1,AR_LV.min,AR_LV.max)}
const arExpected=({yg,start,years,override}={})=>{const o=num(override)
if(o!=null&&o>=AR_LV.min&&o<=AR_LV.max)return{level:Math.floor(o),by:"override"}
const y=arYears(yg,start,years)
return y==null?null:{level:y,by:num(years)>0?"years":"estimate"}}
const arCompare=(v,e)=>!v||!e?"":v<e?"below":v>e?"above":"in_line"
const ORF={1:[[10,20],[18,30],[25,40]],2:[[25,40],[35,50],[45,60]],3:[[40,55],[50,65],[55,75]],4:[[50,65],[58,75],[65,85]],5:[[60,75],[68,85],[75,95]],6:[[68,85],[76,95],[85,105]],7:[[75,95],[83,105],[90,115]],8:[[82,102],[90,112],[98,125]],9:[[88,110],[96,120],[105,135]]}
const ROUND=["boy","moy","eoy"],ORF_N=150
const ORF_NOTE=[`معايير مرجعية أولية لمدارس الإمارات، تُعايَر محلياً فور وصول عدد الطلاب المقاسين في الصف إلى N ≥ ${ORF_N}.`,`Initial reference norms for UAE schools, to be calibrated locally once N ≥ ${ORF_N} students in the grade have been measured.`]
const ROUND_NAME={boy:["بداية العام","Start of year"],moy:["منتصف العام","Mid-year"],eoy:["نهاية العام","End of year"]}
const orfRange=(g,round)=>{const r=ORF[+g],i=ROUND.indexOf(round)
return r&&i>=0?r[i]:null}
const FORM_OF={boy:"form_a",moy:"form_b",eoy:"form_c"}
const LEN={1:[40,60],2:[70,95],3:[100,130],4:[130,160],5:[165,200],6:[210,245],7:[250,290],8:[300,340],9:[350,400]}
const ERR={1:{ar:"إبدال أو خطأ نطق",en:"Substitution or mispronunciation",c:true},7:{ar:"مدّ أو حركة قصيرة",en:"Long or short vowel",c:true},8:{ar:"حرف متقارب",en:"Similar-sounding letter",c:true},2:{ar:"حذف",en:"Omission",c:true},3:{ar:"تردّد طويل (+3 ثوانٍ)",en:"Long hesitation (3+ seconds)",c:true},4:{ar:"إضافة",en:"Insertion",c:false},5:{ar:"تكرار",en:"Repetition",c:false},6:{ar:"وقف في غير موضعه",en:"Misplaced pause",c:false}}
const ERR_ORDER=[1,7,8,2,3,4,5,6],ERR_FREE=ERR_ORDER.filter(k=>!ERR[k].c)
const ERR_SKIP=["لا تحسبه خطأ: التصحيح الذاتي الفوري، وخطأ حركة آخر الكلمة أو الوقف عليها بالسكون.","Do not count: immediate self-correction, or a wrong or silent final vowel."]
const ERR_SKIP_SHORT=[["التصحيح الذاتي الفوري","Immediate self-correction"],["حركة آخر الكلمة أو تسكينها","Wrong or silent final vowel"]]
const minWords=g=>+g>=1&&+g<=2?30:50
const ACC={indep:95,instr:90}
const FIT={indep:["مستقل: يقرؤه وحده","Independent: reads it alone","g"],instr:["تعليمي: يناسبه مع مساعدة","Instructional: suits them with support","y"],frus:["إحباطي: صعب عليه الآن","Frustration: too hard for now","r"]}
const fitOf=acc=>{const v=num(acc)
return v==null?null:v>=ACC.indep?"indep":v>=ACC.instr?"instr":"frus"}
const PROSODY={1:["قراءة كلمة كلمة، متقطعة بلا تجميع دلالي","Word by word, no phrasing"],2:["تجميع جزئي رتيب مع ضعف مراعاة الترقيم والوقف","Some phrasing, flat, little attention to punctuation"],3:["انسيابي سليم مع مراعاة معظم علامات الترقيم (ضمن المتوقع)","Smooth, follows most punctuation (in line)"],4:["معبّر متقن بتلوين صوتي ووقف دلالي مناسب للمعنى (أعلى من المتوقع)","Expressive, with pauses that fit the meaning (above)"]}
const PROSODY_SHORT={1:["كلمة كلمة","Word by word"],2:["تجميع جزئي","Some phrasing"],3:["انسيابي سليم","Smooth"],4:["معبّر متقن","Expressive"]},PROS_OK=3
const COMP={above:75,inline:60}
const FLAG=["قراءة سريعة مع ضعف الفهم/الدقة","Fast reading with weak comprehension/accuracy"]
function fluency(o){const words=Math.max(0,num(o.words)||0),errors=clamp(num(o.errors)||0,0,words),sec=num(o.seconds),min=minWords(o.grade),enough=words>=min
const acc=words?Math.round((words-errors)*100/words):null,wcpm=sec>0?Math.round((words-errors)*60/sec):null,p=num(o.prosody),pros=p>=1&&p<=4?p:null,comp=num(o.comp)
const range=o.native===false?null:orfRange(o.grade,o.round),R={words,errors,acc,wcpm,prosody:pros,comp,min,enough,range,fit:enough?fitOf(acc):null,verdict:null,flag:false,why:""}
if(!enough){R.why="words"
return R}if(!range||wcpm==null){R.why=range?"time":"norm"
return R}const[lo,hi]=range
R.flag=wcpm>=lo&&(acc<ACC.instr||comp!=null&&comp<COMP.inline)
if(acc<ACC.instr||wcpm<lo||pros!=null&&pros<=2||comp!=null&&comp<COMP.inline)R.verdict="below"
else if(pros==null)R.why="prosody"
else R.verdict=acc>=ACC.indep&&wcpm>hi&&(comp==null||comp>=COMP.above)?"above":"in_line"
return R}const SPEC={anchor:[25,35],diff:{1:[25,30],2:[45,50],3:[20,25]},termLen:{1:[15,20],5:[35,35],9:[40,40]},benchLen12:[18,20],angoff:24,rasch:150}
const inRange=(v,r)=>v!=null&&v>=r[0]&&v<=r[1]
const BENCH_SCALE={min:100,max:900,mean:500,sd:100}
const MAARIJ={days:[1,3,7,14,30],pass:4,of:5,mastered:2,secure:4}
const TXT={darnaBench:["«دارنا» هو اختبار الهوية الوطنية في معيار حراء، للصفوف 1–12. يديره فريق حراء مركزيًّا للمدارس المشاركة، في نافذتين كل عام: منتصفه ونهايته، بالنموذجين (أ) و(ب)، والنموذج (ج) احتياطي خارجهما. أسئلته اختيار من متعدد تُصحَّح آليًّا، ومعها استبانة قيم بلا درجة، ولا تصحيح بشري فيه.","Darna is the National Identity test in Hiraa Benchmark, for Grades 1–12. The Hiraa team runs it centrally for partner schools in two windows a year, mid-year and end of year, on forms A and B, with form C held in reserve outside them. Its questions are multiple choice and scored automatically, with an unmarked values survey. No human marking is involved."],kg:["الروضة الثانية (KG2) تشملها ثلاثة اختبارات: التربية الإسلامية، واللغة العربية، والدراسات الاجتماعية، بنموذج واحد لكل مسار في نافذة نهاية العام. ولا نموذج للروضة في «دارنا» الآن. ونماذج الروضة خارج معايرة راش ودرجات القطع.","KG2 is covered by three tests, Islamic Education, Arabic and Social Studies, with one form per track in the end-of-year window. Darna has no KG form at present. KG forms are outside Rasch calibration and the cut scores."],baseline:["نقطة الانطلاق في التشخيصي (وليست حكم تحصيل): "+BASE.map(b=>`${b.ar} ${b.range}`).join("، ")+". "+TR.guessTxt([4,3]),"Diagnostic starting point (not an attainment judgement): "+BASE.map(b=>`${b.en} ${b.rangeEn}`).join(", ")+". "+TR.guessTxt([4,3],1)],attainment:["التحصيل في البعدي: دون المتوقع أقل من 60%، وضمن المتوقع 60–74%، وأعلى من المتوقع 75% فأكثر.","Post-test attainment: below expected under 60%, in line 60–74%, above expected 75% and over."],mastery:["إتقان الناتج الواحد: أتقن 75% فأكثر من أسئلته، وقريب من الإتقان 50–74%، ويحتاج دعمًا أقل من 50%.","Single outcome: mastered at 75% or more of its questions, close at 50–74%, needs support below 50%."],progress:[`التقدّم بالكسب المعياري: g = (البعدي − التشخيصي) ÷ (100 − التشخيصي)، أي ما كسبه الطالب من المسافة التي كانت باقية أمامه. أعلى من المتوقع: g من ${C.GAIN_ABOVE/100} فأكثر والبعدي ${C.POST_ABOVE}% فأكثر، أو البعدي ${C.CEIL_ABOVE}% فأكثر دون تراجع. وضمن المتوقع: g من 0.${C.GAIN_EXP} فأكثر والبعدي ${C.POST_EXP}% فأكثر، أو البعدي ${C.HOLD}% فأكثر مع تراجع لا يزيد على ${C.DROP} نقاط. وما عدا ذلك دون المتوقع.`,`Progress uses the normalised gain: g = (post − diagnostic) ÷ (100 − diagnostic), the share of the remaining distance the student covered. Above expected: g of ${C.GAIN_ABOVE/100} or more with a post-test of ${C.POST_ABOVE}% or more, or a post-test of ${C.CEIL_ABOVE}% or more with no decline. In line: g of 0.${C.GAIN_EXP} or more with a post-test of ${C.POST_EXP}% or more, or a post-test of ${C.HOLD}% or more with a decline of no more than ${C.DROP} points. Anything else is below expected.`],quran:["القرآن الكريم في التربية الإسلامية: في التشخيصي تلاوة بالنظر من 10 (التجويد 6، والطلاقة والمخارج 4)، وللصفين 1–2 نطق سورة قصيرة سابقة ومخارجها، وهي خط أساس مستقل لا يدخل في حساب g. وفي البعدي تلاوة بالنظر من 10 تُقارن بتلاوة التشخيصي، وتسميع من الحفظ من 10 يُعدّ تحصيلًا ختاميًّا. الدرجة البعدية = 80% للأسئلة + 20% للتلاوة والحفظ.","Qur'an in Islamic Education: the diagnostic has a reading from the text out of 10 (tajweed 6, fluency and articulation 4), or for Grades 1–2 the pronunciation of a short earlier surah; it is a separate baseline and never enters g. The post-test has a reading out of 10, compared with the diagnostic reading, and recitation from memory out of 10, counted as final attainment. Post-test mark = 80% questions + 20% recitation and memorisation."],bench:["«معيار حراء» أربع منازل: المنزلتان الأولى والثانية دون المتوقع، والثالثة ضمن المتوقع للصف، والرابعة أعلى منه. تفصل بينها ثلاث درجات قطع تعتمدها لجنة محكّمين لكل نموذج، لا نسب ثابتة، ولا تظهر المنازل في التقارير قبل اعتمادها. والمقابلة بلغة التقييم المدرسي من تصميم حراء، ولم تعتمدها جهة رقابية.","Hiraa Benchmark has four levels: the first two are below expected, the third is in line with what is expected for the grade, and the fourth is above it. Three cut scores separate them. A judging panel sets these for each form; they are not fixed percentages, and levels appear in reports only after they are approved. The match to inspection language is Hiraa’s own and has not been endorsed by any regulator."],maarij:["حدّ الاجتياز 4 من 5 (80%)، وهو أقرب عدد صحيح فوق حدّ الإتقان المعتمد في حراء 75%.","The pass mark is 4 out of 5 (80%), the nearest whole number above Hiraa's 75% mastery line."],place:["نحو 10 دقائق، ومن 3 إلى 30 سؤالًا تقريبًا بحسب إجاباتك.","About 10 minutes, with roughly 3 to 30 questions depending on your answers."],placeRule:["قاعدة التوقف: ثلاثة أسئلة في كل مستوى. يجتازه من أصاب الثلاثة، ولا يجتازه من أخطأ فيها كلها، وغيرهما يأخذ ثلاثة أسئلة أخرى ويجتازه بأربع إجابات صحيحة من ست. يصعد الاختبار أو ينزل مستويين، ثم ينصّف المسافة، ويتوقف عند أعلى مستوى اجتازه الطالب ولم يجتز الذي فوقه.","Stopping rule: three questions per level. All three correct passes, all three wrong fails, anything else brings three more questions and four correct out of six passes. The test moves two levels up or down, then halves the distance, and stops at the highest level passed when the next one is not."]}
const S={VERSION:"2026-12-27",CMP,BASE,baseOf,ATT,attOf,GB_BANDS,BENCH_LV,ISD,LO,masteryOf,isMastered,computeProgress,GB_W,gbShare,gbComps,gbCell,gbPath,GB_OLD,XW_NN,moeToHiraa,LIB,libRange,libGrade,libCmp,MDR_SERIES,AR_LV,AR_CEFR,arYears,arExpected,arCompare,ORF,ORF_N,ORF_NOTE,ROUND,orfRange,FORM_OF,LEN,ERR,ERR_ORDER,ERR_FREE,ERR_SKIP,ERR_SKIP_SHORT,ROUND_NAME,minWords,ACC,FIT,fitOf,PROSODY,PROSODY_SHORT,PROS_OK,BENCH_SCALE,MAARIJ,COMP,FLAG,fluency,SPEC,inRange,TXT}
root.HiraaScales=S
if(typeof module!=="undefined"&&module.exports)module.exports=S})(typeof window!=="undefined"?window:globalThis);(function(root,make){const m=make()
if(typeof module==="object"&&module.exports)module.exports=m
root.HiraaLiveGuard=m})(typeof window==="undefined"?globalThis:window,function(){const STOP=new Set("ما من في عن على الى هو هي هذا هذه التي الذي اي ايه ماذا كيف هل ثم او مع كل قد ان لا سوره درس الدرس ايات لايات the of in a an is are what which to and for from this that surah verses verse lesson".split(" "))
const SYN={فكره:"موضوع",مضمون:"موضوع",محور:"موضوع",idea:"theme",topic:"theme",رئيسه:"رئيس",رئيسي:"رئيس",رئيسيه:"رئيس",اساسي:"رئيس",اساسيه:"رئيس"}
const norm=t=>String(t||"").normalize("NFKC").toLowerCase().replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/[^\p{L}\p{N}]+/gu," ").trim()
const stem=w=>{if(/^\d+$/.test(w)||/^[a-z]/.test(w))return SYN[w]||w
let x=w
if(x.length>4)x=x.replace(/^(وال|بال|كال|فال|لل|ال)/,"")
if(STOP.has(x))return""
return SYN[x]||x}
const words=t=>new Set(norm(t).split(" ").filter(w=>w&&!STOP.has(w)).map(stem).filter(Boolean))
const jac=(A,B)=>{if(!A.size||!B.size)return 0
let n=0
A.forEach(x=>{if(B.has(x))n++})
return n/(A.size+B.size-n)}
const opts=q=>new Set((q.options||[]).map(o=>norm(o&&(o.text||o.text_en))).filter(Boolean))
const NEAR=.75
function same(a,b){const x=norm(a.stem_ar),y=norm(b.stem_ar)
if(!x||!y)return false
if(x===y)return jac(opts(a),opts(b))>=.5||!opts(a).size
const A=words(a.stem_ar),B=words(b.stem_ar)
if(Math.min(A.size,B.size)<2)return false
const num=S=>[...S].filter(w=>/^\d+$/.test(w)).sort().join()
if(num(A)!==num(B))return false
return jac(A,B)>=NEAR}const pick=(L,n)=>{const out=[]
for(const q of L){if(out.length>=n)break
if(!out.some(k=>same(k,q)))out.push(q)}return out}
return{norm,words,same,pick,NEAR}});(function(root){"use strict"
const HS=()=>root.HiraaScales||(typeof require==="function"?require("./scales.js"):null)
const num=x=>x==null||x===""||typeof x==="boolean"||!isFinite(+x)?null:+x,clamp=(v,a,b)=>Math.min(b,Math.max(a,v))
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))
const f1=n=>+(+n).toFixed(1),rng=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i)
const iso=s=>"⁦"+s+"⁩"
const SYM={below:"▼",in_line:"●",above:"▲"}
const FULL=1080,WIDE=720,SLIM=300
let seq=0
function kit(W,en){const N=W===SLIM,B=W===FULL,fs=N?11.5:13,R=!en,T=(a,e)=>en?e:a,cw=(s,z)=>String(s).replace(/[\u2066-\u2069\u064B-\u0652]/g,"").length*(z||fs)*.52
const t=(x,y,s,o={})=>{const a=o.a||"middle",an=a==="middle"?"middle":a==="right"===R?"start":"end"
return`<text x="${f1(x)}" y="${f1(y)}" text-anchor="${an}" font-size="${o.z||fs}" class="${o.c||"hc-ink"}"${o.b?' font-weight="700"':""}${o.r?` transform="rotate(${f1(o.r)} ${f1(x)} ${f1(y)})"`:""}>${esc(s)}</text>`}
const box=(x,y,w,h,c,r=6,x2="")=>`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(Math.max(0,w))}" height="${f1(h)}" rx="${r}" class="${c}"${x2}/>`
const line=(x1,y1,x2,y2,c)=>`<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" class="${c}"/>`
const wrap=(s,w,z)=>{const L=[""]
String(s).split(" ").forEach(q=>{const c=L[L.length-1]
if(c&&cw(c+" "+q,z)>w)L.push(q)
else L[L.length-1]=c?c+" "+q:q})
return L}
const S=R?"right":"left",E=R?"left":"right",at=(d,w=W)=>R?w-d:d
const map=(min,max,x0,x1)=>v=>{const p=(clamp(v,min,max)-min)/(max-min)
return R?x1-p*(x1-x0):x0+p*(x1-x0)}
const span=(a,b)=>[Math.min(a,b),Math.abs(b-a)]
const fw=(s,z)=>cw(s,z)*(/^[\u2066-\u2069\d.%–-]+$/.test(s)?1.5:1),fit=(x,s,z)=>clamp(x,fw(s,z)/2+2,W-fw(s,z)/2-2)
const down=(x,y,c)=>`<path d="M${f1(x-6)} ${f1(y)}h12l-6 8z" class="${c}"/>`
return{W,N,B,en,R,T,fs,t,box,line,wrap,cw,S,E,at,map,span,fit,down}}const svg=(k,H,title,desc,body,cls)=>{const id="hc"+ ++seq
return`<svg class="hc-svg ${k.N?"hc-n":k.B?"hc-b":"hc-w"}${cls?" "+cls:""}" viewBox="0 0 ${k.W} ${Math.ceil(H)}" role="img" aria-labelledby="${id}t ${id}d" direction="${k.R?"rtl":"ltr"}" xmlns="http://www.w3.org/2000/svg"><title id="${id}t">${esc(title)}</title><desc id="${id}d">${esc(desc)}</desc>${body}</svg>`}
const cmpBdi=h=>h.replace(/\u2066?((?:[A-Za-z]+ ?)?[≥≤] ?\d+(?:\.\d+)?[%٪]?)\u2069?/g,'<bdi dir="ltr" class="hc-cmp">$1</bdi>')
const figure=(name,en,title,desc,draw,note,after="")=>`<figure class="hc no-brand no-tr" data-hc="${name}" dir="${en?"ltr":"rtl"}"><b class="hc-h">${esc(title)}</b>${[FULL,WIDE,SLIM].map(W=>{const k=kit(W,en),[H,b]=draw(k)
return svg(k,H,title,desc,b)}).join("")}${note?`<figcaption>${cmpBdi(esc(note))}</figcaption>`:""}${after}</figure>`
const EMPTY=["لا قياسات مسجّلة بعد. تُعرض المعايير المرجعية.","No measurements yet. The reference norms are shown."]
const cmpT=(H,c,en)=>H.CMP[c][en?1:0]
const warn=(k,y,H)=>{const z=k.N?12:14,L=k.wrap(`${k.T("تنبيه","Alert")}: ${H.FLAG[k.en?1:0]}`,k.W-24,z),h=16+L.length*18
return[h,k.box(4,y,k.W-8,h,"hc-warn",8)+L.map((x,i)=>k.t(k.W/2,y+22+i*18,x,{b:1,c:"hc-below",z})).join("")]}
const legend=(k,y,L)=>{let d=4,yy=y,o=""
L.forEach(([s,c,x])=>{const w=k.cw(x,k.fs)+26
if(d+w>k.W&&d>4){d=4
yy+=20}o+=k.t(k.at(d+7),yy,s,{c})+k.t(k.at(d+18),yy,x,{a:k.S})
d+=w})
return[yy,o]}
const topOf=(H,extra=[])=>Math.ceil(Math.max(...Object.values(H.ORF).flat(2),...extra)/50)*50
function yAxis(k,top,x0,x1,y0,y1,Y){return rng(0,top/25).map(i=>i*25).map(v=>k.line(x0,Y(v),x1,Y(v),v?"hc-grid":"hc-axis")+(v%50?"":k.t(k.R?x1+6:x0-6,Y(v)+4,v,{a:k.R?"left":"right",c:"hc-mut"}))).join("")}function band(k,P,Y,x0,x1,y0,y1){const hi=P.map(p=>`${f1(p[0])},${f1(Y(p[2]))}`),lo=P.map(p=>`${f1(p[0])},${f1(Y(p[1]))}`),a=P[0][0],z=P[P.length-1][0]
return`<polygon points="${f1(a)},${y0} ${hi.join(" ")} ${f1(z)},${y0}" class="hc-z-above"/><polygon points="${f1(a)},${y1} ${lo.join(" ")} ${f1(z)},${y1}" class="hc-z-below"/><polygon points="${hi.join(" ")} ${lo.slice().reverse().join(" ")}" class="hc-z-in"/><polyline points="${hi.join(" ")}" class="hc-hi"/><polyline points="${lo.join(" ")}" class="hc-lo"/>`}function alongBand(k,P,Y,s,z){const c=Math.floor(P.length/2),m=q=>Y((q[1]+q[2])/2),a=P[c-1],d=P[c+1],g=Math.atan2(m(d)-m(a),d[0]-a[0])*180/Math.PI,r=g>90?g-180:g<-90?g+180:g,y=(m(a)+m(d)+2*m(P[c]))/4
return`<text x="${f1(P[c][0])}" y="${f1(y)}" dy="0.33em" text-anchor="middle" font-size="${z}" font-weight="700" class="hc-in hc-halo hc-along" transform="rotate(${f1(r)} ${f1(P[c][0])} ${f1(y)})">${esc(s)}</text>`}function renderWCPMChart(o={}){const H=HS(),en=!!o.en,T=(a,e)=>en?e:a,rn=r=>H.ROUND_NAME[r][en?1:0],rl=r=>{const L=H.FORM_OF[r].slice(-1).toUpperCase()
return`${rn(r)} (${T({A:"أ",B:"ب",C:"ج"}[L],L)})`}
const g=num(o.grade),student=o.mode==="student"||o.mode!=="norms"&&g!=null
if(!student){const r=H.ROUND.includes(o.round)?o.round:H.ROUND[H.ROUND.length-1],G=Object.keys(H.ORF).map(Number).sort((a,b)=>a-b),top=topOf(H),title=T(`نطاق السرعة المتوقع: ${rn(r)}`,`Expected reading speed: ${rn(r)}`)
const desc=G.map(x=>T(`الصف ${x}: من ${H.orfRange(x,r)[0]} إلى ${H.orfRange(x,r)[1]}`,`Grade ${x}: ${H.orfRange(x,r)[0]} to ${H.orfRange(x,r)[1]}`)).join(T("، ",", "))+T(". كلمة صحيحة في الدقيقة.",". Correct words a minute.")
return figure("wcpm",en,title,desc,k=>{const m=34,p=k.N?18:34,x0=k.R?6:m,x1=k.W-(k.R?m:6),y0=22,y1=k.N?250:k.B?340:290,Y=v=>y1-v/top*(y1-y0),X=k.map(G[0],G[G.length-1],x0+p,x1-p)
const P=G.map(x=>[X(x),...H.orfRange(x,r)])
return[y1+42,k.t(k.at(2),12,T("كلمة صحيحة في الدقيقة","Correct words a minute"),{a:k.S,c:"hc-mut",z:k.N?11:12})+band(k,P,Y,x0,x1,y0,y1)+yAxis(k,top,x0,x1,y0,y1,Y)+k.t(k.R?P[0][0]-8:P[0][0]+8,Y(top*.72),`${SYM.above} ${cmpT(H,"above",en)}`,{a:k.S,c:"hc-above",b:1})+k.t(k.R?P[P.length-1][0]+8:P[P.length-1][0]-8,Y(top*.2),`${SYM.below} ${cmpT(H,"below",en)}`,{a:k.E,c:"hc-below",b:1})+alongBand(k,P,Y,`${SYM.in_line} ${cmpT(H,"in_line",en)}`,k.N?10.5:13)+P.map((q,i)=>k.t(q[0],Y(q[2])-7,q[2],{b:1,z:k.N?11:13,c:"hc-ink hc-halo"})+k.t(q[0],Y(q[1])+16,q[1],{b:1,z:k.N?11:13,c:"hc-ink hc-halo"})+k.t(q[0],y1+17,G[i])).join("")+k.t(k.W/2,y1+36,T("الصف","Grade"),{c:"hc-mut"})]},H.ORF_NOTE[en?1:0])}const V=H.ROUND.map(r=>{const q=(o.points||{})[r],v=num(q&&typeof q==="object"?q.v:q)
return v==null||v<0?null:{v,self:!!(q&&q.self)}}),has=V.filter(Boolean),B=o.native===false?[]:H.ROUND.map(r=>H.orfRange(g,r)),ok=B.length&&B.every(Boolean)
const who=o.name?`${o.name}: `:"",title=who+T(`نمو السرعة في الصف ${g==null?"—":g}`,`Reading speed growth, Grade ${g==null?"—":g}`),top=topOf(H,has.map(x=>x.v))
const desc=H.ROUND.map((r,i)=>`${rn(r)}: ${ok?T(`المتوقع من ${B[i][0]} إلى ${B[i][1]}`,`expected ${B[i][0]} to ${B[i][1]}`):T("لا نطاق معتمدًا","no approved range")}${V[i]?T(`، والقياس ${V[i].v}`,`, measured ${V[i].v}`):""}`).join(T("؛ ","; "))+"."
const note=!ok?T("لا نطاق سرعة معتمدًا لهذا المسار بعد.","No approved speed range for this track yet.")+(has.length?"":" "+T("ولا قياسات مسجّلة.","No measurements recorded.")):has.length?T("الشريط الأخضر: ضمن المتوقع. ","Green band: in line with expected. ")+(has.some(x=>x.self)?T("الدائرة المفرغة قياس الطالب الذاتي، والممتلئة قياس المعلم.","Hollow points are the student's own timing; solid points are the teacher's."):""):T(...EMPTY)
return figure("wcpm-student",en,title,desc,k=>{const m=34,p=k.N?52:k.B?130:90,x0=k.R?6:m,x1=k.W-(k.R?m:6),y0=22,y1=k.N?220:k.B?300:250,Y=v=>y1-v/top*(y1-y0),X=k.map(0,2,x0+p,x1-p),P=V.map((q,i)=>q&&[X(i),Y(q.v),q]).filter(Boolean),sd=k.R?1:-1
return[y1+26,k.t(k.at(2),12,T("كلمة صحيحة في الدقيقة","Correct words a minute"),{a:k.S,c:"hc-mut",z:k.N?11:12})+(ok?band(k,B.map((b,i)=>[X(i),...b]),Y,x0,x1,y0,y1):"")+yAxis(k,top,x0,x1,y0,y1,Y)+(ok?(P.length?"":alongBand(k,B.map((b,i)=>[X(i),...b]),Y,cmpT(H,"in_line",en),k.N?10.5:13))+B.map((b,i)=>k.t(X(i)+sd*8,Y(b[1])-5,b[1],{a:k.R?"left":"right",c:"hc-mut hc-halo"})+k.t(X(i)+sd*8,Y(b[0])+14,b[0],{a:k.R?"left":"right",c:"hc-mut hc-halo"})).join(""):"")+(P.length>1?`<polyline points="${P.map(q=>`${f1(q[0])},${f1(q[1])}`).join(" ")}" class="hc-path"/>`:"")+P.map(q=>`<circle cx="${f1(q[0])}" cy="${f1(q[1])}" r="6" class="${q[2].self?"hc-pt hc-o":"hc-pt"}"/>`+k.t(q[0]-sd*9,q[1]+18,q[2].v,{a:k.R?"right":"left",b:1,z:15,c:"hc-ink hc-halo"})).join("")+H.ROUND.map((r,i)=>k.t(X(i),y1+18,k.N?rn(r):rl(r))).join("")]},note)}function renderWCPMPanel(o={}){const H=HS(),en=!!o.en,r=H.ROUND.includes(o.round)?o.round:H.ROUND[H.ROUND.length-1]
return`<div class="hc-panel no-tr no-brand" data-hc-panel="${en?"en":"ar"}"><div class="seg hc-seg" role="group" aria-label="${en?"Time of year":"الفترة"}">${H.ROUND.map(x=>`<button type="button" data-hc-round="${x}" aria-pressed="${x===r}">${H.ROUND_NAME[x][en?1:0]}${en?"":` (${{a:"أ",b:"ب",c:"ج"}[H.FORM_OF[x].slice(-1)]})`}</button>`).join("")}</div><div class="hc-out">${renderWCPMChart({mode:"norms",round:r,en})}</div></div>`}function wire(el){if(!el)return
el.querySelectorAll("[data-hc-panel]").forEach(p=>p.querySelectorAll("[data-hc-round]").forEach(b=>{b.onclick=()=>{p.querySelectorAll("[data-hc-round]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)))
p.querySelector(".hc-out").innerHTML=renderWCPMChart({mode:"norms",round:b.dataset.hcRound,en:p.dataset.hcPanel==="en"})}}))}function renderFluencyTriad(R,o={}){const H=HS(),en=!!o.en,T=(a,e)=>en?e:a,r=R||{},g=num(o.grade),live=!!R&&num(r.words)>0,enough=live&&r.enough!==false,acc=enough?num(r.acc):null,sp=enough?num(r.wcpm):null,pr=[1,2,3,4].includes(num(r.prosody))?num(r.prosody):null
const range=Array.isArray(r.range)&&r.range.length===2&&r.range.every(x=>num(x)!=null)?r.range:!R&&g!=null&&o.native!==false?H.orfRange(g,H.ROUND.includes(o.round)?o.round:H.ROUND[H.ROUND.length-1]):null,fitN=k=>H.FIT[k][en?1:0].split(":")[0],A=H.ACC,top=topOf(H,sp==null?[]:[sp])
const br=rng(2,12).find(x=>H.minWords(x)!==H.minWords(1))||13
const min=num(r.min)||(g!=null?H.minWords(g):null),minT=min?T(`أقل المقروء للحكم: ${min} كلمة`,`At least ${min} words to judge`)+(live?T(`، قرأ ${r.words}`,`, ${r.words} read`):""):T(`أقل المقروء للحكم: ${H.minWords(1)} كلمة (الصفوف 1–${br-1})، و${H.minWords(br)} (الصفوف ${br}–12)`,`At least ${H.minWords(1)} words (Grades 1–${br-1}) or ${H.minWords(br)} (Grades ${br}–12)`)
const title=T("الطلاقة: الدقة والسرعة والتنغيم","Fluency: accuracy, speed and expression"),flagT=H.FLAG[en?1:0],none=T("لم تُقَس","not measured")
const desc=`${T("الدقة","Accuracy")}: ${acc==null?none:acc+"% "+fitN(H.fitOf(acc))}. ${T("السرعة","Speed")}: ${sp==null?none:sp}${range?T(`، والمتوقع من ${range[0]} إلى ${range[1]}`,`, expected ${range[0]} to ${range[1]}`):""}. ${T("التنغيم","Expression")}: ${pr==null?none:T(`${pr} من 4`,`${pr} of 4`)}.${r.flag?" "+T("تنبيه","Alert")+": "+flagT+".":""}`
const note=!live?T("وضع إرشادي: تظهر العلامات بعد تصحيح قراءة.","Reference view: markers appear once a reading is marked."):!enough?T("المقروء أقل من الحد، فلا تظهر الدقة والسرعة.","Too few words were read, so accuracy and speed are not shown."):""
return figure("triad",en,title,desc,k=>{const x0=k.N?15:8,x1=k.W-x0,w=x1-x0
let y=0,b=""
const mark=(x,s)=>k.down(x,y+34,"hc-mk")+k.t(k.fit(x,s,14),y+30,s,{b:1,z:14})
const head=(n,s)=>k.t(k.at(8),y+14,`${n}. ${s}`,{a:k.S,b:1})
const X=k.map(0,100,x0,x1),Z=[[0,A.instr,"hc-f-below"],[A.instr,A.indep,"hc-f-mid"],[A.indep,100,"hc-f-in"]]
b+=head(1,T("الدقة","Accuracy"))+Z.map(([a,z,c])=>{const[q,d]=k.span(X(a),X(z))
return k.box(q,y+44,d,16,c,0)}).join("")+[A.instr,A.indep].map(v=>k.line(X(v),y+40,X(v),y+66,"hc-cut")).join("")+k.t(X(A.instr)+(k.R?3:-3),y+78,iso(A.instr+"%"),{a:k.R?"left":"right",b:1})+k.t(X(A.indep)+(k.R?-2:2),y+78,iso(A.indep+"%"),{a:k.N?k.R?"right":"left":k.R?"right":"left",b:1})+(acc==null?"":mark(X(acc),iso(acc+"%")))
const zt=[[T(`أقل من ${A.instr}%`,`Under ${A.instr}%`),"frus","hc-below"],[iso(`${A.instr}–${A.indep-1}%`),"instr","hc-mid"],[T(`${A.indep}% فأكثر`,`${A.indep}% or more`),"indep","hc-in"]]
zt.forEach(([p,q,c],i)=>{const xx=k.at(8+w*(i+.5)/3)
b+=k.N?k.t(xx,y+96,p,{c,z:11})+k.t(xx,y+111,fitN(q),{c,b:1,z:11}):k.t(xx,y+98,`${p} ${fitN(q)}`,{c})})
if(k.N)y+=14
b+=k.t(k.W/2,y+118,minT,{c:"hc-mut",z:k.N?10.5:12})
y+=138
const V=k.map(0,top,x0,x1)
b+=head(2,T("السرعة: كلمة صحيحة في الدقيقة","Speed: correct words a minute"))+k.box(x0,y+44,w,16,"hc-track",0)
if(range){const[q,d]=k.span(V(range[0]),V(range[1])),s=`${cmpT(H,"in_line",en)} ${iso(range.join("–"))}`
b+=k.box(q,y+44,d,16,"hc-f-in",0)+k.line(V(range[0]),y+40,V(range[0]),y+66,"hc-cut")+k.line(V(range[1]),y+40,V(range[1]),y+66,"hc-cut")+k.t(k.fit(q+d/2,s),y+80,s,{c:"hc-in",b:1})}else b+=k.t(k.W/2,y+80,R?T("لا نطاق سرعة يُقارن به هنا","No speed range to compare with here"):T("يظهر نطاق الصف هنا عند التصحيح","The grade range appears here when marking"),{c:"hc-mut"})
if(sp!=null)b+=mark(V(sp),String(sp))
y+=98
b+=head(3,T("التنغيم","Expression"))
const cw=w/4;[1,2,3,4].forEach(n=>{const h=14+n*9,xx=k.R?x1-n*cw:x0+(n-1)*cw,on=pr===n
b+=k.box(xx+3,y+74-h,cw-6,h,on?"hc-f-on":n>=H.PROS_OK?"hc-step hc-s":"hc-step",5)+k.t(xx+cw/2,y+68,n,{b:1,c:on?"hc-on":"hc-ink"})+(k.N?k.wrap(H.PROSODY_SHORT[n][en?1:0],cw-10,11):[H.PROSODY_SHORT[n][en?1:0]]).map((x,i)=>k.t(xx+cw/2,y+92+i*14,x,{z:k.N?11:13,b:on})).join("")})
y+=104
if(k.N)y+=14
if(r.flag){const q=warn(k,y,H)
b+=q[1]
y+=q[0]+8}return[y,b]},note)}function renderOralGuideDiagram(o={}){const H=HS(),en=!!o.en,i=en?1:0,T=(a,e)=>en?e:a,nm=k=>H.ERR[k][en?"en":"ar"],yes=H.ERR_ORDER.filter(k=>H.ERR[k].c).map(nm),no=H.ERR_FREE.map(nm).concat(H.ERR_SKIP_SHORT.map(x=>x[i]))
const A=H.ACC,C=H.COMP,ge=n=>iso("≥ "+n+"%"),lt=n=>iso("< "+n+"%"),V=[["above",T("كلها معًا","all of these"),[T("الدقة ","Accuracy ")+ge(A.indep),T("السرعة فوق نطاق الصف","Speed over range"),T(`التنغيم ${H.PROS_OK} فأكثر`,`Expression ${H.PROS_OK} or more`),T("الفهم ","Comprehension ")+ge(C.above)]],["in_line",T("ما بينهما","between the two"),[T("الدقة ","Accuracy ")+ge(A.instr),T("السرعة في النطاق فأعلى","Speed in range or over"),T(`التنغيم ${H.PROS_OK} فأكثر`,`Expression ${H.PROS_OK} or more`),T("الفهم ","Comprehension ")+ge(C.inline)]],["below",T("أيّ واحد منها","any one of these"),[T("الدقة ","Accuracy ")+lt(A.instr),T("السرعة دون النطاق","Speed under range"),T(`التنغيم ${H.PROS_OK-1} فأقل`,`Expression ${H.PROS_OK-1} or less`),T("الفهم ","Comprehension ")+lt(C.inline)]]]
const title=T("ماذا أحتسب في القراءة الجهرية؟","What counts as an oral reading error?"),hY=T(`تُحتسب خطأً (${yes.length})`,`Counts as an error (${yes.length})`),hN=T("لا تُحتسب","Does not count")
const desc=`${hY}: ${yes.join(T("، ",", "))}. ${hN}: ${no.join(T("، ",", "))}. ${V.map(v=>`${cmpT(H,v[0],en)} (${v[1]}): ${v[2].join(T("، ",", "))}`).join(". ")}.`
return figure("oral-guide",en,title,desc,k=>{const col=(d,w,y,hd,L,c,s)=>{const x=k.R?k.W-d-w:d
let b=k.box(x,y,w,30,c+"-h",8)+k.t(x+w/2,y+20,hd,{b:1,c:"hc-on"})
L.forEach((q,n)=>{const yy=y+38+n*36,ix=k.at(d+18)
b+=k.box(x,yy,w,30,c,8)+k.t(ix,yy+20,s,{b:1,c:c==="hc-bad"?"hc-below":"hc-mut"})+k.t(k.at(d+32),yy+20,q,{a:k.S})})
return[y+38+L.length*36,b]}
let y,b
if(k.N){const a=col(2,k.W-4,2,hY,yes,"hc-bad","✕"),z=col(2,k.W-4,a[0]+8,hN,no,"hc-calm","–")
y=z[0]
b=a[1]+z[1]}else{const w=k.W/2-10,a=col(2,w,2,hY,yes,"hc-bad","✕"),z=col(k.W/2+8,w,2,hN,no,"hc-calm","–")
y=Math.max(a[0],z[0])
b=a[1]+z[1]}y+=16
b+=k.t(k.at(2),y+4,T("الحكم المركّب","Overall judgement"),{a:k.S,b:1,z:14})
y+=14
V.forEach((v,n)=>{const w=k.N?k.W-4:(k.W-24)/3,d=k.N?2:2+n*(w+10),x=k.R?k.W-d-w:d,h=k.N?72:122,yy=k.N?y+n*(h+8):y
b+=k.box(x,yy,w,h,"hc-v-"+v[0],10)+k.t(k.at(d+12),yy+20,`${SYM[v[0]]} ${cmpT(H,v[0],en)}`,{a:k.S,b:1,c:{above:"hc-above",in_line:"hc-in",below:"hc-below"}[v[0]]})+k.t(k.at(d+w-12),yy+20,v[1],{a:k.E,c:"hc-mut",z:11.5})
v[2].forEach((q,j)=>{b+=k.N?k.t(k.at(d+12+j%2*w/2),yy+42+Math.floor(j/2)*20,q,{a:k.S,z:11}):k.t(k.at(d+12),yy+44+j*20,q,{a:k.S})})})
y+=k.N?240:130
const q=warn(k,y+4,H)
return[y+q[0]+8,b+q[1]]},T("يدخل الفهم في الحكم إذا قيس مع القراءة.","Comprehension counts in the judgement when it is measured with the reading."))}const SK=[["l","الاستماع","Listening"],["s","التحدث","Speaking"],["r","القراءة","Reading"],["w","الكتابة","Writing"]],CL={below:"hc-below",in_line:"hc-in",above:"hc-above"},FL={below:"hc-f-below",in_line:"hc-f-in",above:"hc-f-above"}
function renderArLevelsStudentChart(o={}){const H=HS(),en=!!o.en,T=(a,e)=>en?e:a,M=H.AR_LV,ex=o.expected&&typeof o.expected==="object"?o.expected:{level:o.expected},e0=num(ex.level),e=e0!=null&&e0>=M.min?clamp(Math.floor(e0),M.min,M.max):null,L=o.levels||{}
const D=SK.map(([k,ar,eN])=>{const v0=num(L[k]),v=v0!=null&&v0>=M.min?clamp(Math.floor(v0),M.min,M.max):null,c=v&&e?H.arCompare(v,e):""
return{n:T(ar,eN),v,c,s:v==null?T("لم يُقَس بعد","Not measured yet"):T(`المستوى ${v}`,`Level ${v}`)+(c?` ${SYM[c]} ${cmpT(H,c,en)}`:"")}})
const title=(o.name?`${o.name}: `:"")+T("مستويات العربية","Arabic levels"),by={override:T("حدّده المعلم","set by the teacher"),years:T("من سنوات الدراسة","from years of study"),estimate:T("تقدير من صف البدء","estimated from the start grade")}[ex.by]||"",eT=e?T(`المتوقع: ${e}`,`Expected: ${e}`):T("لم يُحدَّد المتوقع بعد","Expected level not set yet")
return figure("ar-student",en,title,`${eT}${by?` (${by})`:""}. ${D.map(d=>`${d.n}: ${d.s}`).join(T("، ",", "))}.`,k=>{const x0=6,x1=k.W-6,n=M.max,w=(x1-x0)/n,cx=i=>k.R?x1-i*w:x0+(i-1)*w,lx=e?k.R?x1-e*w:x0+e*w:0,top=30
let b=""
const es=eT+(by&&!k.N?` (${by})`:"")
b+=k.t(e?k.fit(lx,es):k.W/2,14,es,{b:1,c:e?"hc-ink":"hc-mut"})+(e?k.down(clamp(lx,8,k.W-8),19,"hc-mk"):"")
D.forEach((d,j)=>{const y=top+j*54
b+=k.t(k.at(6),y+18,d.n,{a:k.S,b:1})+k.t(k.at(k.W-6),y+18,d.s,{a:k.E,c:d.v?CL[d.c]||"hc-ink":"hc-mut",b:!!d.c})+rng(1,n).map(i=>k.box(cx(i)+1.5,y+26,w-3,16,d.v&&i<=d.v?FL[d.c]||"hc-f-on":d.v?"hc-track":"hc-none",4)).join("")+(e?k.line(lx,y+21,lx,y+47,"hc-exp"):"")})
const yb=top+4*54+8
return[yb+8,b+rng(1,n).map(i=>k.t(cx(i)+w/2,yb,i,{c:i===e?"hc-ink":"hc-mut",b:i===e})).join("")]},D.some(d=>d.v)?"":T("لا قياسات مسجّلة لهذا الطالب بعد. يظهر السلّم والمستوى المتوقع.","No measurements for this student yet. The scale and the expected level are shown."))}function renderArLevelsClassChart(o={}){const H=HS(),en=!!o.en,T=(a,e)=>en?e:a,K=["below","in_line","above"],tot=Math.max(0,num(o.total)||0),D=SK.map(([k,ar,eN])=>{const c=(o.counts||{})[k]||{},v=K.map(x=>Math.max(0,num(c[x])||0)),n=v[0]+v[1]+v[2]
return{n:T(ar,eN),v,k:n,me:Math.max(n,num(c.measured)||0)}}),any=D.some(d=>d.k),pc=(v,n)=>Math.round(v/n*100)
const title=(o.name?`${o.name}: `:"")+T("توزيع الفصل في المهارات الأربع","Class profile across the four skills")
return figure("ar-class",en,title,any?D.map(d=>`${d.n}: ${d.k?K.map((x,i)=>`${cmpT(H,x,en)} ${d.v[i]} (${pc(d.v[i],d.k)}%)`).join(T("، ",", ")):T("لم تُقَس بعد","not measured yet")}`).join(T("؛ ","; "))+".":T("لا طلاب مقاسون في هذا الفصل بعد.","No students measured in this class yet."),k=>{let b=""
const w=k.W-12
D.forEach((d,j)=>{const y=j*56
b+=k.t(k.at(6),y+16,d.n,{a:k.S,b:1})+k.t(k.at(k.W-6),y+16,d.me?T(`قيس ${d.me}${tot?` من ${tot}`:""}`,`${d.me}${tot?` of ${tot}`:""} measured`):T("لم تُقَس بعد","Not measured yet"),{a:k.E,c:"hc-mut"})
let q=0
if(!d.k)b+=k.box(6,y+24,w,24,"hc-none",5)
else d.v.forEach((v,i)=>{if(!v)return
const p=v/d.k*w,x=k.R?k.W-6-q-p:6+q,s=`${v} (${pc(v,d.k)}%)`
b+=k.box(x+1,y+24,p-2,24,FL[K[i]],3)+(p>k.cw(s)+6?k.t(x+p/2,y+41,s,{c:"hc-on",b:1}):p>12?k.t(x+p/2,y+41,v,{c:"hc-on",b:1}):"")
q+=p})})
const[yy,lg]=legend(k,4*56+14,K.map(x=>[SYM[x],CL[x],cmpT(H,x,en)]))
return[yy+8,b+lg]},any?T("النسب من الطلاب الذين قيست مهارتهم وحُدِّد مستواهم المتوقع.","Percentages are of students who have been measured and have an expected level."):T("لا قياسات مسجّلة في هذا الفصل بعد. حدّد مستوى أي مهارة لطالب فيظهر توزيع الفصل هنا.","No measurements in this class yet. Set a skill level for any student and the class profile appears here."))}function renderArabicCrosswalkDiagram(o={}){const H=HS(),en=!!o.en,T=(a,e)=>en?e:a
if(o.track!=="native"){const L=H.XW_NN,title=T("غير الناطقين: مستوى معيار حراء وما يقابله في إطار الوزارة","Non-native: Hiraa Benchmark levels and the MoE framework"),nm=r=>T(r.ar,r.en),eq=r=>r.from==null?T("ما قبل 1","Pre-1"):`${r.from}–${r.to}`
return figure("xw-nn",en,title,L.map(r=>T(`المستوى ${r.hiraa} (${nm(r)}) يقابل ${r.from==null?r.moe[0]:`${r.from} إلى ${r.to}`}`,`Level ${r.hiraa} (${nm(r)}) matches ${r.from==null?r.moe[1]:`${r.from} to ${r.to}`}`)).join(T("؛ ","; "))+".",k=>{const U=L.map(r=>r.from==null?1.8:r.to-r.from+1),u=(k.W-8)/U.reduce((a,b)=>a+b,0),g=3,y1=26,h1=74,y2=y1+h1+26,h2=36
let d=4,b=k.t(k.at(4),14,T("معيار حراء (0–4)","Hiraa Benchmark (0–4)").replace("0–4",iso("0–4")),{a:k.S,b:1})+k.t(k.at(4),y2+h2+18,T("إطار الوزارة (1–9)","MoE framework (1–9)").replace("1–9",iso("1–9")),{a:k.S,b:1})
L.forEach((r,i)=>{const w=U[i]*u,x=k.R?k.W-d-w:d,c="hc-l"+i
b+=k.box(x+g/2,y1,w-g,h1,c,8)+`<rect x="${f1(x+g/2+4)}" y="${y1+h1}" width="${f1(w-g-8)}" height="26" class="${c} hc-rib"/>`+k.t(x+w/2,y1+26,r.hiraa,{b:1,z:20})
const z=k.N?10.5:12.5,P=nm(r).split(/ (?=[0-9])/),Q=P.length>1?P:k.wrap(P[0],w-8,z)
Q.slice(0,3).forEach((s,j)=>{b+=k.t(x+w/2,y1+46+j*16,/^\d/.test(s)?iso(s):s,{z})})
if(r.from==null){b+=k.box(x+g/2,y2,w-g,h2,c,8)+k.t(x+w/2,y2+23,eq(r),{z:k.N?10.5:13,b:1})}else rng(r.from,r.to).forEach((n,j)=>{const xx=k.R?k.W-d-(j+1)*u:d+j*u
b+=k.box(xx+g/2,y2,u-g,h2,c,8)+k.t(xx+u/2,y2+24,n,{b:1,z:16})})
d+=w})
return[y2+h2+26,b]},"")}const G=rng(1,H.LIB.max/H.LIB.per),lv=num(o.level),gr=num(o.grade),title=T(`الناطقون: مستويات مكتبة حراء من 1 إلى ${H.LIB.max} والصفوف`,`Native: Hiraa library levels 1 to ${H.LIB.max} and grades`)
return figure("xw-native",en,title,G.map(g=>T(`الصف ${g}: ${H.libRange(g)[0]} إلى ${H.libRange(g)[1]}`,`Grade ${g}: ${H.libRange(g)[0]} to ${H.libRange(g)[1]}`)).join(T("، ",", "))+".",k=>{const per=k.N?G.length/2:G.length,w=(k.W-8)/per,rowH=58
let b=""
rng(0,G.length/per-1).forEach(q=>{const y=q*rowH,a=q*per+1,z=a+per-1,X=g=>k.R?k.W-4-(g-a+1)*w:4+(g-a)*w
rng(a,z).forEach(g=>{const[m,n]=H.libRange(g),on=g===gr||lv!=null&&lv>=m&&lv<=n
b+=k.box(X(g)+1.5,y,w-3,48,on?"hc-l4 hc-cur":g%2?"hc-l1":"hc-l2",8)+k.t(X(g)+w/2,y+19,T(`الصف ${g}`,k.N?`Gr ${g}`:`Grade ${g}`),{z:k.N?11:12,c:"hc-ink"})+k.t(X(g)+w/2,y+38,iso(`${m}–${n}`),{b:1,z:k.N?13:14})})})
return[rowH*G.length/per-4,b]},"")}function renderRaschBellCurve(o={}){const H=HS(),en=!!o.en,i=en?1:0,T=(a,e)=>en?e:a,S=H.BENCH_SCALE,LV=H.BENCH_LV,N=LV.std.length
const cuts=Array.isArray(o.cuts)&&o.cuts.length===N-1&&o.cuts.every((c,j,A)=>num(c)!=null&&+c>S.min&&+c<S.max&&(!j||+c>+A[j-1]))?o.cuts.map(Number):null,C=cuts||rng(1,N-1).map(n=>S.mean+(n-N/2)*S.sd),E=[S.min,...C,S.max]
const Gp=[]
LV.cmp.forEach((c,j)=>{const l=Gp[Gp.length-1]
if(l&&l.c===c)l.to=E[j+1]
else Gp.push({c,from:E[j],to:E[j+1],a:j})
if(l&&l.c===c)l.z=j})
const title=T(`مقياس معيار حراء: متوسطه ${S.mean} وانحرافه ${S.sd}`,`Hiraa Benchmark scale: mean ${S.mean}, standard deviation ${S.sd}`),names=LV.std.map(x=>x[i])
return figure("bell",en,title,T(`منحنى طبيعي من ${S.min} إلى ${S.max}. المنازل من الأدنى: ${names.join("، ")}. ${Gp.map(g=>`${cmpT(H,g.c,en)}: ${names.slice(g.a,(g.z==null?g.a:g.z)+1).join("، ")}`).join("؛ ")}.`,`A normal curve from ${S.min} to ${S.max}. Levels from lowest: ${names.join(", ")}. ${Gp.map(g=>`${cmpT(H,g.c,en)}: ${names.slice(g.a,(g.z==null?g.a:g.z)+1).join(", ")}`).join("; ")}.`),k=>{const x0=10,x1=k.W-10,X=k.map(S.min,S.max,x0,x1),up=k.N?16:0,y0=48+up,y1=k.N?200:k.B?290:240,F=v=>Math.exp(-.5*((v-S.mean)/S.sd)**2),Y=v=>y1-F(v)*(y1-y0),d2=n=>+n.toFixed(2),pt=v=>`${d2(X(v))} ${d2(Y(v))}`,curve=(a,b)=>{const n=16,h=(b-a)/n,sl=v=>-((v-S.mean)/(S.sd*S.sd))*F(v)*(y0-y1),cp=(v,q)=>`${d2(X(v+q))} ${d2(Y(v)+sl(v)*q)}`
return rng(1,n).map(m=>{const u=a+(m-1)*h,v=a+m*h
return`C${cp(u,h/3)} ${cp(v,-h/3)} ${pt(v)}`}).join("")}
let b=""
rng(0,N-1).forEach(j=>{const m=(E[j]+E[j+1])/2
b+=`<path d="M${d2(X(E[j]))} ${y1}L${pt(E[j])}${curve(E[j],E[j+1])}L${d2(X(E[j+1]))} ${y1}z" class="hc-m${j}"/>`+k.t(k.fit(X(m)+(k.N&&j&&j<N-1?(k.R?-1:1)*Math.sign(m-S.mean)*9:0),names[j]),y1+38+(k.N&&j%2?20:0),names[j],{b:1,z:k.N?11:13})})
b+=`<path d="M${pt(S.min)}${curve(S.min,S.max)}" class="hc-curve"/>`+C.map(c=>k.line(X(c),y0-12,X(c),y1+24,"hc-exp")).join("")+k.line(x0,y1,x1,y1,"hc-axis")
rng(-2,2).map(n=>S.mean+n*S.sd).forEach(v=>{b+=k.line(X(v),y1,X(v),y1+5,"hc-axis")+k.t(X(v),y1+18,v,{c:v===S.mean?"hc-ink hc-halo":"hc-mut hc-halo",b:v===S.mean})});[S.min,S.max].forEach(v=>{b+=k.t(k.fit(X(v),v),y1+18,v,{c:"hc-mut"})})
Gp.forEach((g,j)=>{const p=X(g.from)+(k.R?-3:3),q=X(g.to)+(k.R?3:-3),s=`${SYM[g.c]} ${cmpT(H,g.c,en)}`
b+=`<path d="M${f1(p)} ${32+up}v-8H${f1(q)}v8" class="hc-brk ${CL[g.c]}"/>`+k.t(k.fit((p+q)/2,s),15+(j%2?0:up),s,{b:1,c:CL[g.c],z:k.N?11:13})})
return[y1+46+(k.N?20:0),b]},(cuts?"":T("مواضع الفواصل بين المنازل هنا للتوضيح فقط. تُحدَّد بدرجات القطع التي تعتمدها لجنة المحكّمين لكل نموذج، ولا تقابل نسبًا مئوية ثابتة. ","The dividing lines between levels are illustrative only. They will be set by the cut scores the judging panel approves for each form, and do not match fixed percentages. "))+T("في «دارنا» أسماء المنازل: ","In Darna the levels are named: ")+LV.darna.map(x=>x[i].split(" (")[0]).join(T("، ",", "))+".")}const TEST_EN={دارنا:"Darna","التربية الإسلامية":"Islamic Education","اللغة العربية":"Arabic","الدراسات الاجتماعية":"Social Studies"}
function renderMaeyarReadinessBars(rows,o={}){const H=HS(),en=!!o.en,T=(a,e)=>en?e:a,D=(Array.isArray(rows)?rows:[]).filter(Boolean).map(r=>{const p=x=>Math.max(0,num(x)||0)
return{n:en&&TEST_EN[String(r.name).split(" (")[0].trim()]||r.name||"—",cuts:p(r.cuts),cn:p(r.cutsNeed)||H.SPEC.angoff,st:p(r.stages),sn:p(r.stagesNeed),am:p(r.audioMissing),at:num(r.audioTotal)}}),title=T("الجاهزية قبل الإطلاق","Launch readiness"),mx=Math.max(1,...D.map(d=>d.am)),sum=D.reduce((a,d)=>a+d.am,0)
const Q=[[T("درجات القطع المعتمدة (أنغوف)","Approved cut scores (Angoff)"),d=>[d.cuts/d.cn,`${d.cuts} / ${d.cn}`,d.cuts>=d.cn]],[T(`معايرة راش: مراحل بلغت ${H.SPEC.rasch} مستجيبًا`,`Rasch calibration: stages with ${H.SPEC.rasch} respondents`),d=>[d.sn?d.st/d.sn:0,d.sn?`${d.st} / ${d.sn}`:"—",d.sn>0&&d.st>=d.sn]],[T(`التسجيلات الصوتية: الناقص ${sum}`,`Recordings: ${sum} missing`),d=>d.at>0?[Math.max(0,d.at-d.am)/d.at,`${Math.max(0,d.at-d.am)} / ${d.at}`,!d.am]:[d.am/mx,d.am,!d.am,1]]]
return figure("ready",en,title,D.length?D.map(d=>T(`${d.n}: درجات القطع ${d.cuts} من ${d.cn}، ومراحل راش ${d.st} من ${d.sn}، والتسجيلات الناقصة ${d.am}`,`${d.n}: cut scores ${d.cuts} of ${d.cn}, Rasch stages ${d.st} of ${d.sn}, ${d.am} recordings missing`)).join(T("؛ ","; "))+".":T("لا بيانات بعد.","No data yet."),k=>{if(!D.length)return[60,k.t(k.W/2,34,T("لا بيانات بعد","No data yet"),{c:"hc-mut"})]
const nw=k.N?104:190,vw=k.N?78:110,bw=k.W-nw-vw-8
let y=0,b=""
Q.forEach(([hd,f])=>{b+=k.t(k.at(4),y+16,hd,{a:k.S,b:1,z:k.N?11.5:13.5})
y+=24
D.forEach(d=>{const[p,v,ok,miss]=f(d),x=k.R?vw+4:nw+4,w=Math.max(0,Math.min(1,p))*bw
b+=k.t(k.at(4),y+15,d.n,{a:k.S,z:k.N?10.5:13})+k.box(x,y+4,bw,14,ok&&miss?"hc-f-in":"hc-track",7)+(w>0?k.box(k.R?x+bw-w:x,y+4,w,14,miss?"hc-miss":ok?"hc-f-in":"hc-f-on",Math.min(7,w/2)):"")+k.t(k.at(k.W-4),y+15,`${ok?"✓ ":""}${miss?ok?T("مكتملة","Complete"):T(`ناقص ${v}`,`${v} missing`):iso(v)}`,{a:k.E,b:1,c:ok?"hc-in":miss?"hc-below":"hc-ink",z:k.N?11:13})
y+=25})
y+=12})
return[y-6,b]},D.length&&sum&&!D.some(d=>d.at>0)?T("أشرطة التسجيلات مخططة لأنها تعرض الناقص لا المكتمل، وأطولها أكثر الاختبارات نقصًا.","The recording bars are striped because they show what is missing, not what is done. The longest bar has the most missing."):"")}function renderMaktabaProgressBar(o={}){const H=HS(),en=!!o.en,T=(a,e)=>en?e:a,M=clamp(num(o.max)||H.LIB.max,1,H.LIB.max),l0=num(o.level),lv=l0!=null&&l0>=1?clamp(Math.floor(l0),1,H.LIB.max):null,g=num(o.grade),R=g==null?null:H.libRange(g),need=H.LIB.up,ok=lv==null?0:clamp(Math.floor(num(o.good)||0),0,need),atTop=lv!=null&&lv>=M
const title=T("الارتقاء في مكتبة حراء","Moving up in the Hiraa library"),nx=lv==null?T("المستوى التالي","Next level"):atTop?T("أعلى مستوى","Top level"):T(`المستوى ${lv+1}`,`Level ${lv+1}`)
return figure("maktaba",en,title,`${lv==null?T("بلا طالب محدد","No student selected"):T(`المستوى الحالي ${lv}`,`Current level ${lv}`)}. ${R?T(`مستويات الصف ${g}: من ${R[0]} إلى ${R[1]}. `,`Grade ${g} levels: ${R[0]} to ${R[1]}. `):""}${T(`الارتقاء بإتقان ${need} كتب${lv==null?"":`، أُتقن منها ${ok}`}`,`Move up by mastering ${need} books${lv==null?"":`, ${ok} mastered`}`)}.`,k=>{const n=H.LIB.max,x0=6,w=(k.W-12)/n,X=v=>k.R?k.W-6-v*w:x0+(v-1)*w,mid=v=>X(v)+w/2
let b="",y=lv==null?6:34
if(lv!=null){const s=T(`المستوى الحالي ${lv}`,`Current level ${lv}`)
b+=k.t(k.fit(mid(lv),s,14),16,s,{b:1,z:14})+k.down(mid(lv),21,"hc-mk")}b+=rng(1,n).map(v=>k.box(X(v)+.7,y,w-1.4,22,v===lv?"hc-f-on":R&&v>=R[0]&&v<=R[1]?"hc-f-goal":"hc-track",3)).join("")
if(R){const a=Math.min(X(R[0]),X(R[1])),s=T(`مستويات الصف ${g}: `,`Grade ${g} levels: `)+iso(R.join("–"))
b+=`<rect x="${f1(a-1)}" y="${y-3}" width="${f1(H.LIB.per*w+2)}" height="28" rx="5" class="hc-goal"/>`+k.t(k.fit(a+H.LIB.per*w/2,s),y+60,s,{b:1,c:"hc-in"})}b+=[1,...rng(1,n/6).map(v=>v*6)].map(v=>k.t(mid(v),y+40,v,{c:"hc-mut",z:k.N?11:12})).join("")
y+=R?74:56
const sw=(k.W-12)/(need+1),cy=y+22,C=j=>k.at(6+sw*(j+.5))
b+=k.line(C(0),cy,C(need)+(k.R?1:-1)*(k.N?38:60),cy,"hc-link")
rng(0,need-1).forEach(j=>{const on=j<ok
b+=`<circle cx="${f1(C(j))}" cy="${cy}" r="16" class="${on?"hc-node hc-y":"hc-node"}"/>`+k.t(C(j),cy+5,on?"✓":j+1,{b:1,c:on?"hc-on":"hc-ink"})+k.t(C(j),cy+34,T(`كتاب ${iso(`${j+1}/${need}`)}`,`Book ${j+1}/${need}`))})
b+=k.box(C(need)-(k.N?38:60),cy-17,k.N?76:120,34,ok>=need&&!atTop?"hc-f-in":"hc-next",17)+k.t(C(need),cy+5,nx,{b:1,z:k.N?11:13,c:ok>=need&&!atTop?"hc-on":"hc-ink"})
return[cy+44,b]},T(`الكتاب المتقن: ${Math.round(H.LIB.upPct*100)}% فأكثر في أسئلته.`,`A mastered book: ${Math.round(H.LIB.upPct*100)}% or more on its questions.`)+(lv==null?" "+T("يظهر مستوى الطالب وكتبه حين يفتح مكتبته.","A student's level and books appear when they open their library."):""))}function renderMaarijTimeline(o={}){const H=HS(),en=!!o.en,T=(a,e)=>en?e:a,J=H.MAARIJ,d=J.days,dl=n=>T(n===1?"بعد يوم":n===2?"بعد يومين":n<=10?`بعد ${n} أيام`:`بعد ${n} يومًا`,n===1?"After 1 day":`After ${n} days`),pc=Math.round(J.pass/J.of*100),st=j=>j===J.mastered?T("متقنة","Mastered"):j===J.secure?T("ثابتة","Secure"):""
return figure("maarij",en,T("مواعيد المراجعة المتباعدة","Spaced review schedule"),T(`بعد اجتياز الدرجة تعود أسئلتها: ${d.map(dl).join("، ثم ")}. حد الاجتياز ${J.pass} من ${J.of}، أي ${pc}%.`,`After a step is passed its questions return: ${d.map(dl).join(", then ").toLowerCase()}. Pass mark ${J.pass} of ${J.of}, or ${pc}%.`),k=>{const n=d.length+1,w=k.W/n,C=j=>k.at(w*(j+.5)),cy=28,r=k.N?15:19
let b=k.line(C(0),cy,C(n-1),cy,"hc-link")
b+=`<circle cx="${f1(C(0))}" cy="${cy}" r="${r}" class="hc-node hc-y"/>`+k.t(C(0),cy+5,"✓",{b:1,c:"hc-on"})+k.t(C(0),cy+r+18,T("اجتزتها","Passed"),{b:1,z:k.N?12.5:13})
d.forEach((v,i)=>{const j=i+1,s=st(j),L=k.N?dl(v).split(/ (?=\d|days|يوم)/):[dl(v)]
b+=`<circle cx="${f1(C(j))}" cy="${cy}" r="${r}" class="hc-node${s?" hc-k":""}"/>`+k.t(C(j),cy+5,v,{b:1,z:k.N?13:16})+(k.N?k.t(C(j),cy+r+18,T(v===1?"يوم":v<=10?"أيام":"يومًا",v===1?"day":"days"),{z:12.5}):k.t(C(j),cy+r+18,L[0]))+(s?k.t(C(j),cy+r+36,s,{b:1,c:"hc-in",z:k.N?12.5:13}):"")})
const y=cy+r+56,dw=26,x=k.W/2
b+=k.box(4,y,k.W-8,k.N?74:46,"hc-l0",10)
const s=T(`حد الاجتياز: ${J.pass} من ${J.of} = `,`Pass mark: ${J.pass} of ${J.of} = `)+iso(pc+"%"),tw=J.of*dw,dx=k.N?x+(k.R?1:-1)*(tw/2-dw/2):k.at(30),sg=k.R?-1:1
rng(0,J.of-1).forEach(q=>{b+=`<circle cx="${f1(dx+sg*q*dw)}" cy="${y+23}" r="9" class="${q<J.pass?"hc-node hc-y":"hc-node"}"/>`+(q<J.pass?k.t(dx+sg*q*dw,y+27,"✓",{c:"hc-on",z:12,b:1}):"")})
b+=k.N?k.t(x,y+58,s,{b:1}):k.t(k.at(30+tw+6),y+28,s,{a:k.S,b:1,z:15})
return[y+(k.N?78:50),b]},H.TXT.maarij[en?1:0]+" "+T("تُعدّ الأيام من آخر مراجعة ناجحة. ومن نسي رجعت إليه غدًا.","Days count from the last successful review. If you forget, it returns the next day."))}const API={renderWCPMChart,renderWCPMPanel,renderFluencyTriad,renderOralGuideDiagram,renderArLevelsStudentChart,renderArLevelsClassChart,renderArabicCrosswalkDiagram,renderRaschBellCurve,renderMaeyarReadinessBars,renderMaktabaProgressBar,renderMaarijTimeline,wire}
root.HiraaCharts=API
if(typeof module!=="undefined"&&module.exports)module.exports=API})(typeof window!=="undefined"?window:globalThis);(function(g){"use strict"
const O="#2B2A26"
const c={paper:"#FFFEFA",cream:"#F6E0BC",sand:"#F7D093",gold:"#F5C16B",dgold:"#ECB11E",wood:"#B48254",clay:"#CDAA83",pale:"#CAE3F5",sky:"#92D8F9",green:"#519520",leaf:"#A1CA18",pen:"#1E7A46",pink:"#ED83A2",teal:"#0B6F78"}
const ln=w=>`stroke="${O}" stroke-width="${w||2.25}" stroke-linecap="round" stroke-linejoin="round"`
const hair=d=>`<path d="${d}" fill="none" stroke="${c.clay}" stroke-width="1.6" stroke-linecap="round"/>`
const tick=(d,w)=>`<path d="${d}" fill="none" stroke="${c.pen}" stroke-width="${w||3}" stroke-linecap="round" stroke-linejoin="round"/>`
const PIC={learn:{ar:"أتعلّم",en:"Learn",svg:`\n      <path d="M24 13.5c-5-3.6-11-4.2-17-3.2v25c6-1 12-.4 17 3.2z" fill="${c.cream}" ${ln()}/>\n      <path d="M24 13.5c5-3.6 11-4.2 17-3.2v25c-6-1-12-.4-17 3.2z" fill="${c.paper}" ${ln()}/>\n      ${hair("M11 19c3.2-.5 6.2-.2 9 .8M11 24.5c3.2-.5 6.2-.2 9 .8M11 30c3.2-.5 6.2-.2 9 .8")}\n      <path d="M31 11.2V22.5l2.6-2.2 2.6 2.2V10.7" fill="${c.green}" ${ln()}/>`,sm:`<path d="M24 13.5c-5-3.6-11-4.2-17-3.2v25c6-1 12-.4 17 3.2z" fill="${c.cream}" ${ln(2.6)}/>\n      <path d="M24 13.5c5-3.6 11-4.2 17-3.2v25c-6-1-12-.4-17 3.2z" fill="${c.paper}" ${ln(2.6)}/>\n      <path d="M31 11.2V22.5l2.6-2.2 2.6 2.2V10.7" fill="${c.green}" ${ln(2.6)}/>`},practice:{ar:"أتدرّب",en:"Practise",svg:`\n      <rect x="7" y="9" width="25" height="31" rx="3" fill="${c.paper}" ${ln()}/>\n      ${hair("M12 17h15M12 23h15M12 29h9")}\n      <path d="M37.5 12.5l4 4-14 14-5.6 1.6 1.6-5.6z" fill="${c.gold}" ${ln()}/>\n      <path d="M33.8 16.2l4 4" fill="none" ${ln()}/>\n      <path d="M37.5 12.5l2-2a2.8 2.8 0 0 1 4 4l-2 2z" fill="${c.pink}" ${ln()}/>`,sm:`<rect x="7" y="9" width="25" height="31" rx="3" fill="${c.paper}" ${ln(2.6)}/>\n      <path d="M37.5 12.5l4 4-14 14-5.6 1.6 1.6-5.6z" fill="${c.gold}" ${ln(2.6)}/>\n      <path d="M37.5 12.5l2-2a2.8 2.8 0 0 1 4 4l-2 2z" fill="${c.pink}" ${ln(2.6)}/>`},verify:{ar:"أتحقّق",en:"Check",svg:`\n      <path d="M10 6h20l8 8v28H10z" fill="${c.paper}" ${ln()}/>\n      <path d="M30 6v8h8" fill="${c.cream}" ${ln()}/>\n      ${tick("M15.5 26l5 5 10-11",3.4)}\n      ${hair("M16 37h12")}`,sm:`<path d="M10 6h20l8 8v28H10z" fill="${c.paper}" ${ln(2.6)}/>\n      ${tick("M15.5 25l5.5 5.5 10.5-11.5",4)}`},idea:{ar:"فكرة الدرس",en:"The big idea",svg:`\n      <circle cx="24" cy="6.5" r="2.3" fill="none" ${ln()}/>\n      <path d="M18 14.5h12l-2.6-5.6h-6.8z" fill="${c.gold}" ${ln()}/>\n      <path d="M16 14.5h16l-2 19H18z" fill="${c.sand}" ${ln()}/>\n      <path d="M20.6 14.8l-.7 18.6M27.4 14.8l.7 18.6" fill="none" stroke="${c.dgold}" stroke-width="1.6" stroke-linecap="round"/>\n      <path d="M24 19.5c3 2.8 3.2 6 0 8.4-3.2-2.4-3-5.6 0-8.4z" fill="${c.pink}" ${ln()}/>\n      <rect x="14.5" y="33.5" width="19" height="4.5" rx="1.6" fill="${c.gold}" ${ln()}/>\n      <path d="M20 38l4 4.2 4-4.2" fill="${c.gold}" ${ln()}/>`,sm:`<path d="M18 14.5h12l-2.6-5.6h-6.8z" fill="${c.gold}" ${ln(2.6)}/>\n      <path d="M16 14.5h16l-2 19H18z" fill="${c.sand}" ${ln(2.6)}/>\n      <path d="M24 19.5c3 2.8 3.2 6 0 8.4-3.2-2.4-3-5.6 0-8.4z" fill="${c.pink}" ${ln(2.2)}/>\n      <rect x="14.5" y="33.5" width="19" height="4.5" rx="1.6" fill="${c.gold}" ${ln(2.6)}/>`},words:{ar:"كلمات جديدة",en:"New words",svg:`\n      <rect x="6" y="15" width="32" height="24" rx="4" fill="${c.pale}" ${ln()}/>\n      <path d="M12 24.5h14" fill="none" ${ln(3.2)}/>\n      ${hair("M12 31.5h18")}\n      <path d="M38 9.5l2 4.1 4.5.6-3.3 3.1.8 4.5-4-2.1-4 2.1.8-4.5-3.3-3.1 4.5-.6z" fill="${c.gold}" ${ln(1.9)}/>`,sm:`<rect x="6" y="15" width="32" height="24" rx="4" fill="${c.pale}" ${ln(2.6)}/>\n      <path d="M12 27h14" fill="none" ${ln(3.6)}/>\n      <path d="M38 9.5l2 4.1 4.5.6-3.3 3.1.8 4.5-4-2.1-4 2.1.8-4.5-3.3-3.1 4.5-.6z" fill="${c.gold}" ${ln(2.2)}/>`},learned:{ar:"تعلّمتُ",en:"I learned",t:"translate(24 24) scale(1.12) translate(-24 -26)",svg:`\n      <path d="M24 30V17" fill="none" ${ln()}/>\n      <path d="M24 21c-1-6-6-8.5-11-7.5 1 5.5 5.5 8 11 7.5z" fill="${c.leaf}" ${ln()}/>\n      <path d="M24 18c1-5.5 5.5-8 10.5-7-.8 5.2-5.2 7.6-10.5 7z" fill="${c.green}" ${ln()}/>\n      <path d="M13 30h22l-3 11H16z" fill="${c.wood}" ${ln()}/>\n      <path d="M11.5 30h25" fill="none" ${ln()}/>`},apply:{ar:"أطبّق",en:"I apply",svg:`\n      <path d="M6 12h16.5v8.4a3.6 3.6 0 1 1 0 7.2V36H6z" fill="${c.cream}" ${ln()}/>\n      <path d="M25.5 12H42v24H25.5v-8.4a3.6 3.6 0 1 0 0-7.2z" fill="${c.pink}" ${ln()}/>\n      ${hair("M10 18.5h7M10 30h5")}`,sm:`<path d="M6 12h16.5v8.4a3.6 3.6 0 1 1 0 7.2V36H6z" fill="${c.cream}" ${ln(2.6)}/>\n      <path d="M25.5 12H42v24H25.5v-8.4a3.6 3.6 0 1 0 0-7.2z" fill="${c.pink}" ${ln(2.6)}/>`},summary:{ar:"ملخّص الطالب",en:"Student summary",svg:`\n      <rect x="10" y="6" width="28" height="36" rx="3" fill="${c.sky}" ${ln()}/>\n      <rect x="15" y="11" width="19" height="25" rx="1.6" fill="${c.paper}" ${ln(1.8)}/>\n      ${hair("M19 17h11M19 22h11M19 27h7")}\n      <path d="M10 13H7.5M10 20H7.5M10 27H7.5M10 34H7.5" fill="none" ${ln()}/>`,sm:`<rect x="10" y="6" width="28" height="36" rx="3" fill="${c.sky}" ${ln(2.6)}/>\n      <rect x="15" y="11" width="19" height="25" rx="1.6" fill="${c.paper}" ${ln(2.2)}/>`},guide:{ar:"دليل المعلّم",en:"Teacher guide",svg:`\n      <rect x="9" y="8" width="30" height="34" rx="3" fill="${c.wood}" ${ln()}/>\n      <rect x="13" y="13" width="22" height="25" rx="1.6" fill="${c.paper}" ${ln(1.8)}/>\n      <rect x="18" y="5.5" width="12" height="6" rx="2" fill="${c.gold}" ${ln()}/>\n      ${tick("M17 20.5l2 2 3.6-4M17 28.5l2 2 3.6-4",2.4)}\n      ${hair("M26 21h5M26 29h5")}`,sm:`<rect x="9" y="8" width="30" height="34" rx="3" fill="${c.wood}" ${ln(2.6)}/>\n      <rect x="13" y="13" width="22" height="25" rx="1.6" fill="${c.paper}" ${ln(2.2)}/>\n      <rect x="18" y="5.5" width="12" height="6" rx="2" fill="${c.gold}" ${ln(2.6)}/>\n      ${tick("M18 25l3.5 3.5 7-7.5",3.2)}`},nation:{ar:"الهوية الوطنية",en:"National identity",svg:`\n      <path d="M11 6v37M7 43h8" fill="none" ${ln()}/>\n      <rect x="11" y="9" width="28" height="18" fill="#FFFFFF"/>\n      <rect x="11" y="9" width="28" height="6" fill="#009739"/><rect x="11" y="21" width="28" height="6" fill="#1C1C1C"/>\n      <rect x="11" y="9" width="8" height="18" fill="#EF3340"/>\n      <rect x="11" y="9" width="28" height="18" fill="none" ${ln(2)}/>`},values:{ar:"قيمنا",en:"Our values",svg:`\n      <path d="M24 28C16 22 12.5 18 12.5 13.2 12.5 9.4 15.3 7 18.4 7c2.4 0 4.4 1.300 5.600 3.500C25.200 8.300 27.200 7 29.600 7c3.100 0 5.900 2.400 5.900 6.200C35.500 18 32 22 24 28z" fill="${c.pink}" ${ln()}/>\n      <path d="M18 12.200c-1.300.2-2 1.100-2 2.500" fill="none" stroke="#FFFFFF" stroke-width="1.8" stroke-linecap="round"/>\n      <path d="M6 31h6.500c3.500 0 5.500 2 8.500 2h6c2.600 0 2.600 3.800 0 3.800h-5.500 7.500l8.800-4.600c2.700-1.300 4.700 1.700 2.400 3.500L30.500 42c-1.200.7-2.300 1-3.700 1H6z" fill="${c.sand}" ${ln()}/>`,sm:`<path d="M24 39C12 30 8 24.500 8 18c0-5.300 3.800-9 8.200-9 3.300 0 6.100 1.800 7.800 4.800C25.700 10.800 28.500 9 31.800 9 36.200 9 40 12.700 40 18c0 6.500-4 12-16 21z" fill="${c.pink}" ${ln(2.6)}/>`},progress:{ar:"قياس التقدّم",en:"Progress check",dir:1,svg:`\n      <rect x="7" y="30" width="10" height="11" rx="1.6" fill="${c.cream}" ${ln()}/>\n      <rect x="19" y="22" width="10" height="19" rx="1.6" fill="${c.sand}" ${ln()}/>\n      <rect x="31" y="14" width="10" height="27" rx="1.6" fill="${c.gold}" ${ln()}/>\n      <path d="M36 14V5" fill="none" ${ln()}/><path d="M36 5.5h7l-2 2.4 2 2.4h-7" fill="${c.green}" ${ln()}/>`},exit:{ar:"بطاقة الخروج",en:"Exit ticket",svg:`\n      <path d="M7 13h34v7a4 4 0 0 0 0 8v7H7v-7a4 4 0 0 0 0-8z" fill="${c.sand}" ${ln()}/>\n      <path d="M31 14.5v19" fill="none" stroke="${O}" stroke-width="1.8" stroke-dasharray="2.4 2.6" stroke-linecap="round"/>\n      ${tick("M14 24l3.5 3.5 7-7.5")}`},explore:{ar:"المهام الاستكشافية",en:"Explore tasks",svg:`\n      <circle cx="24" cy="24" r="17" fill="${c.cream}" ${ln()}/>\n      <circle cx="24" cy="24" r="12.5" fill="${c.paper}" ${ln(1.6)}/>\n      <path d="M24 12.5l3.6 11.5h-7.2z" fill="${c.pink}" ${ln(1.8)}/>\n      <path d="M24 35.5l-3.6-11.5h7.2z" fill="${c.pale}" ${ln(1.8)}/>\n      <circle cx="24" cy="24" r="1.8" fill="${O}"/>`,sm:`<circle cx="24" cy="24" r="17" fill="${c.cream}" ${ln(2.6)}/>\n      <path d="M24 11l4.4 13h-8.8z" fill="${c.pink}" ${ln(2.2)}/>\n      <path d="M24 37l-4.4-13h8.8z" fill="${c.pale}" ${ln(2.2)}/>`},worksheets:{ar:"أوراق العمل",en:"Worksheets",svg:`\n      <rect x="14" y="5" width="26" height="32" rx="3" fill="${c.pale}" ${ln()}/>\n      <rect x="8" y="10" width="26" height="33" rx="3" fill="${c.paper}" ${ln()}/>\n      <rect x="12.5" y="16" width="5" height="5" rx="1" fill="${c.leaf}" ${ln(1.8)}/>\n      <rect x="12.5" y="25" width="5" height="5" rx="1" fill="none" ${ln(1.8)}/>\n      <rect x="12.5" y="34" width="5" height="5" rx="1" fill="none" ${ln(1.8)}/>\n      ${hair("M21 18.5h8.5M21 27.5h8.5M21 36.5h6")}`,sm:`<rect x="14" y="5" width="26" height="32" rx="3" fill="${c.pale}" ${ln(2.6)}/>\n      <rect x="8" y="10" width="26" height="33" rx="3" fill="${c.paper}" ${ln(2.6)}/>\n      <rect x="13" y="18" width="6" height="6" rx="1" fill="${c.leaf}" ${ln(2.2)}/>\n      <rect x="13" y="29" width="6" height="6" rx="1" fill="none" ${ln(2.2)}/>`},kitab:{ar:"كتاب حراء",en:"Hiraa book",t:"translate(24 24) scale(.86) translate(-23 -25.5)",svg:`\n      <path d="M12 6h26v31H12a4 4 0 0 0-4 4V10a4 4 0 0 1 4-4z" fill="${c.teal}" ${ln()}/>\n      <path d="M12 37h26v8H12a4 4 0 0 1 0-8z" fill="${c.cream}" ${ln()}/>\n      <path d="M14 30l7-10 3.2 3.6L29 16l7 14z" fill="${c.sand}" ${ln(1.9)}/>\n      <path d="M22.5 30c0-2.6 1.2-4.4 2.6-4.4s2.6 1.8 2.6 4.4z" fill="${O}"/>`,sm:`<path d="M12 6h26v31H12a4 4 0 0 0-4 4V10a4 4 0 0 1 4-4z" fill="${c.teal}" ${ln(2.6)}/>\n      <path d="M12 37h26v8H12a4 4 0 0 1 0-8z" fill="${c.cream}" ${ln(2.6)}/>\n      <path d="M14 30l8-11 6 6 8 5z" fill="${c.sand}" ${ln(2.2)}/>`}}
const FN={search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',bell:'<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',lock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',edit:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',print:'<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 14h12v7H6z"/>',sound:'<path d="M11 5 6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',external:'<path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',back:'<path d="M9 6l6 6-6 6"/>',check:'<path d="M20 6 9 17l-5-5"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',mushaf:'<path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2z"/><path d="M22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/>',admin:'<path d="M12 3l8 3v6c0 4.4-3.4 8.2-8 9-4.6-.8-8-4.6-8-9V6z"/><path d="M9 12l2 2 4-4"/>',play:'<path d="M7 4.5v15l12-7.5z"/>',pause:'<rect x="6.5" y="5" width="4" height="14" rx="1"/><rect x="13.5" y="5" width="4" height="14" rx="1"/>',stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>',skipprev:'<path d="M19 5v14L8 12z"/><path d="M5 5v14"/>',skipnext:'<path d="M5 5v14l11-7z"/><path d="M19 5v14"/>',repeat:'<path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 0 1 3-3h15"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 0 1-3 3H3"/>',more:'<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',echo:'<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3"/>',range:'<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',quote:'<path d="M9 8c-2 0-3 1-3 3v5h5v-5H8c0-1 .5-1.5 1-1.5M19 8c-2 0-3 1-3 3v5h5v-5h-3c0-1 .5-1.5 1-1.5"/>',mosque:'<path d="M5 21v-9a7 7 0 0 1 14 0v9"/><path d="M2 21h20"/><path d="M12 5V2"/><path d="M9.5 21v-4.5a2.5 2.5 0 0 1 5 0V21"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',layers:'<path d="M12 3 2 8l10 5 10-5z"/><path d="M2 13l10 5 10-5"/>',speed:'<path d="M12 14l4-4"/><path d="M3.3 18a10 10 0 1 1 17.4 0"/>',wordmode:'<path d="M5 6V4h14v2M12 4v16M9 20h6"/>',eyeoff:'<path d="M3 3l18 18"/><path d="M10.6 5.1A10 10 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3.2 4M6.6 6.6A17 17 0 0 0 2 12s4 7 10 7a9.7 9.7 0 0 0 4-.9"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',download:'<path d="M12 4v11M7 11l5 5 5-5M4 20h16"/>',logout:'<path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 16l-4-4 4-4M6 12h10"/>'}
const FN_DIR={back:1,logout:1}
const esc=s=>String(s).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]))
const a11y=o=>o&&o.label?` role="img" aria-label="${esc(o.label)}"`:' aria-hidden="true" focusable="false"'
const fn=(k,o)=>{if(!FN[k])return""
const z=o&&o.size||20
return`<svg class="hi hi-fn" viewBox="0 0 24 24" width="${z}" height="${z}" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"${FN_DIR[k]?' data-dir="1"':""}${a11y(o)}>${FN[k]}</svg>`}
const Pp=(d,f,w)=>`<path d="${d}" fill="${f}" ${ln(w)}/>`,Cc=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${ln()}/>`,Rr=(x,y,w,h,r,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${ln()}/>`,Ls=(d,w)=>`<path d="${d}" fill="none" ${ln(w)}/>`
const X={mosque:Pp("M12 41V29h24v12z",c.paper)+Pp("M14 29a10 10 0 0 1 20 0z",c.teal)+Ls("M24 19V12")+Pp("M21 41v-5a3 3 0 0 1 6 0v5z",c.sand)+Rr(5,20,5,21,1.5,c.cream)+Rr(38,20,5,21,1.5,c.cream)+Pp("M5 20l2.5-5 2.5 5z",c.gold)+Pp("M38 20l2.5-5 2.5 5z",c.gold),scroll:Pp("M13 12h22v26H13z",c.paper)+hair("M18 20h12M18 26h12M18 32h8")+Pp("M10 12a3 3 0 0 1 3-3h22a3 3 0 0 1 0 6H13a3 3 0 0 1-3-3z",c.cream)+Pp("M10 38a3 3 0 0 1 3-3h22a3 3 0 0 1 0 6H13a3 3 0 0 1-3-3z",c.cream),mic:Rr(18,6,12,22,6,c.gold)+hair("M20 12h8M20 17h8")+Ls("M12 23a12 12 0 0 0 24 0M24 35v6M17 41h14"),handshake:Rr(3,17,9,16,2,c.pale)+Rr(36,17,9,16,2,c.pink)+Pp("M12 20l8-3 6 3h5l5 4v7l-5 4-6 1-5-3-8-3z",c.sand)+Ls("M21 25l6 5M24 22l6 5"),rocket:Pp("M24 5c6 5 8 13 7 22H17c-1-9 1-17 7-22z",c.paper)+Cc(24,17,3.6,c.sky)+Pp("M17 24l-6 8 6-1z",c.pink)+Pp("M31 24l6 8-6-1z",c.pink)+Pp("M21 31h6l-3 10z",c.gold),scales:Ls("M24 8v31M15 40h18M8 14h32")+Cc(24,8,2.6,c.gold)+Pp("M8 14l-5 13h10z",c.paper)+Pp("M40 14l-5 13h10z",c.paper)+Pp("M3 27a5 5 0 0 0 10 0z",c.gold)+Pp("M35 27a5 5 0 0 0 10 0z",c.gold),drop:Pp("M24 5c8 9 12 15 12 22a12 12 0 0 1-24 0c0-7 4-13 12-22z",c.sky)+hair("M17 29a7 7 0 0 0 5 6"),house:Pp("M9 23h30v18H9z",c.cream)+Pp("M5 25L24 8l19 17z",c.pink)+Rr(20,30,8,11,1.5,c.gold)+Rr(12,28,5,5,1,c.pale)+Rr(31,28,5,5,1,c.pale),books:Rr(8,33,32,8,1.5,c.green)+Rr(11,25,27,8,1.5,c.gold)+Rr(9,17,29,8,1.5,c.pink)+hair("M14 37h6M16 29h6M13 21h6"),desert:Cc(33,17,7,c.gold)+Pp("M3 41c6-10 14-10 20-2 6-8 14-8 22 2z",c.sand)+Pp("M3 41h42v0z",c.sand)+Ls("M3 41h42"),temple:Pp("M5 17L24 7l19 10z",c.paper)+Rr(9,20,5,15,1,c.cream)+Rr(18,20,5,15,1,c.cream)+Rr(26,20,5,15,1,c.cream)+Rr(34,20,5,15,1,c.cream)+Rr(5,35,38,6,1.5,c.sand),sprig:Ls("M24 42C24 30 24 20 24 8")+Pp("M24 18c-8 0-11-5-11-9 8-1 11 3 11 9z",c.leaf)+Pp("M24 18c8 0 11-5 11-9-8-1-11 3-11 9z",c.green)+Pp("M24 31c-8 0-12-5-12-9 8-1 12 3 12 9z",c.green)+Pp("M24 31c8 0 12-5 12-9-8-1-12 3-12 9z",c.leaf),magnifier:Cc(21,21,12,c.pale)+Ls("M15 17a8 8 0 0 1 6-4")+Pp("M30 30l11 11",c.wood,5.5).replace(/fill="[^"]*"/,'fill="none"'),bulb:Pp("M24 5a13 13 0 0 1 7 24v4H17v-4A13 13 0 0 1 24 5z",c.gold)+Rr(18,34,12,4,1.5,c.paper)+Rr(20,38,8,4,1.5,c.clay)+hair("M20 14a6 6 0 0 1 5-3"),mask:Pp("M9 9h30v14c0 10-7 17-15 17S9 33 9 23z",c.gold)+Ls("M15 19a3 3 0 0 1 6 0M27 19a3 3 0 0 1 6 0M16 28a8 7 0 0 0 16 0"),map:Pp("M5 12l13-4 12 4 13-4v28l-13 4-12-4-13 4z",c.paper)+Ls("M18 8v28M30 12v28")+Cc(24,22,3.5,c.pink),medal:Pp("M15 5l9 14 9-14z",c.pink)+Cc(24,31,11,c.gold)+Ls("M24 25l1.8 3.7 4 .6-2.9 2.8.7 4L24 34l-3.6 1.9.7-4-2.9-2.8 4-.6z",1.8),wave:Pp("M3 22c5-7 10-7 14 0s9 7 14 0 9-7 14 0v19H3z",c.sky)+Ls("M3 31c5-6 10-6 14 0s9 6 14 0 9-6 14 0",1.8),city:Rr(5,22,11,19,1,c.cream)+Rr(18,10,12,31,1,c.pale)+Rr(32,18,11,23,1,c.sand)+hair("M9 28h3M9 34h3M22 17h4M22 24h4M22 31h4M36 24h3M36 31h3")+Ls("M3 41h42"),megaphone:Pp("M7 20l23-11v30L7 28z",c.pink)+Rr(3,19,6,10,2,c.paper)+Pp("M13 29l3 11h6l-3-10z",c.gold)+Ls("M35 17a9 9 0 0 1 0 14M39 13a15 15 0 0 1 0 22"),newspaper:Rr(6,9,36,30,3,c.paper)+Rr(11,14,14,9,1,c.clay)+hair("M29 15h8M29 20h8M11 29h26M11 34h26"),clapper:Rr(7,21,34,19,2,c.paper)+Pp("M7 13l33-5 2 8-33 5z",c.gold)+Ls("M15 19l-3-7M24 17l-3-7M33 15l-3-7")+Ls("M13 30h22M13 35h14"),envelope:Rr(5,11,38,27,3,c.paper)+Ls("M5 14l19 15 19-15")+Cc(24,29,.1,c.pink),globe:Cc(24,24,17,c.sky)+Pp("M14 16c4-3 8-2 9 2s-5 5-4 9-6 1-7-3-1-6 2-8z",c.leaf)+Pp("M29 24c4-1 7 2 6 6s-4 6-6 3-1-8 0-9z",c.leaf)+Ls("M24 7c-6 5-6 29 0 34M24 7c6 5 6 29 0 34M7 24h34",1.8),tree:Rr(21,28,6,13,1.5,c.wood)+Cc(24,17,12,c.green)+Cc(16,24,7,c.leaf)+Cc(32,24,7,c.leaf),vase:Pp("M19 7h10l-1 7c8 4 9 14 5 22-1 4-4 6-9 6s-8-2-9-6c-4-8-3-18 5-22z",c.clay)+hair("M14 26h20M15 32h18")+Rr(17,5,14,4,1.5,c.sand),telescope:Pp("M7 27l25-15 5 8-25 15z",c.gold)+Pp("M32 12l5-3 5 8-5 3z",c.paper)+Ls("M18 31l-5 11M24 35l5 7"),sun:Cc(24,24,9,c.gold)+Ls("M24 5v6M24 37v6M5 24h6M37 24h6M10 10l4 4M34 34l4 4M38 10l-4 4M14 34l-4 4"),cloudsun:Cc(18,17,7,c.gold)+Pp("M14 38a8 8 0 0 1 1-16 11 11 0 0 1 21 3 7 7 0 0 1 0 13z",c.paper),bowl:Pp("M7 24h34a17 16 0 0 1-34 0z",c.sand)+Ls("M14 38h20")+hair("M17 18c-2-3 2-4 0-7M24 18c-2-3 2-4 0-7M31 18c-2-3 2-4 0-7"),mirror:Cc(24,19,13,c.pale)+Pp("M21 32h6v9a3 3 0 0 1-6 0z",c.wood)+hair("M17 14a8 8 0 0 1 5-4"),hourglass:Pp("M13 6h22v6c0 7-8 8-8 12s8 5 8 12v6H13v-6c0-7 8-8 8-12s-8-5-8-12z",c.paper)+Pp("M16 12h16c-1 4-6 5-8 8-2-3-7-4-8-8z",c.sand)+Pp("M16 38c1-4 5-5 8-9 3 4 7 5 8 9z",c.sand),clock:Cc(24,25,16,c.paper)+Ls("M24 15v10l7 4")+Ls("M10 11l5-4M38 11l-5-4"),hand:Rr(13,22,22,18,6,c.sand)+Rr(13,8,5,18,2.5,c.sand)+Rr(20,5,5,20,2.5,c.sand)+Rr(27,7,5,18,2.5,c.sand)+Pp("M35 26c4 0 6 3 4 7",c.sand),train:Rr(10,8,28,28,5,c.pink)+Rr(14,13,20,10,2,c.pale)+Cc(17,30,2,c.paper)+Cc(31,30,2,c.paper)+Ls("M14 42l4-6M34 42l-4-6M10 42h28"),camera:Rr(5,14,38,26,4,c.paper)+Pp("M16 14l3-5h10l3 5z",c.cream)+Cc(24,27,8,c.sky)+Cc(24,27,3,c.paper),balloon:Pp("M24 5c9 0 13 7 12 14s-8 13-12 13-11-6-12-13S15 5 24 5z",c.pink)+Pp("M22 32h4l-1 4h-2z",c.gold)+Ls("M24 36c-4 3 3 5-1 9")+hair("M17 12a8 8 0 0 1 4-3"),notebook:Rr(10,6,28,36,3,c.teal)+Rr(14,9,22,30,2,c.paper)+hair("M18 17h14M18 23h14M18 29h10")+Ls("M10 14h-3M10 22h-3M10 30h-3"),plane:Pp("M42 8L8 22l10 5 3 10 5-6 8 5z",c.paper)+Ls("M18 27l18-16"),cart:Ls("M4 8h6l5 22h22l4-15H13")+Pp("M13 15h28l-4 15H17z",c.gold)+Cc(19,38,3,c.paper)+Cc(34,38,3,c.paper),briefcase:Rr(5,15,38,25,4,c.wood)+Ls("M18 15v-4a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v4M5 26h38")+Rr(21,23,6,6,1.5,c.gold),mountain:Pp("M2 40L17 12l11 18 6-8 12 18z",c.cream)+Pp("M17 12l-5 9 5-2 4 3z",c.paper)+Ls("M2 40h44"),rose:Cc(24,17,10,c.pink)+Ls("M24 11c-5 1-6 7-1 8s6-3 3-5")+Ls("M24 27v15")+Pp("M24 36c-7 0-10-4-10-7 7 0 10 3 10 7z",c.green),pen:Pp("M33 5l10 10-22 22-12 4 4-12z",c.gold)+Pp("M33 5l5-2 7 7-2 5z",c.pink)+Ls("M9 29l10 10"),laptop:Rr(9,10,30,21,3,c.paper)+Rr(12,13,24,15,1,c.pale)+Pp("M4 34h40l-3 6H7z",c.cream),football:Cc(24,24,17,c.paper)+Pp("M24 16l7 5-3 8h-8l-3-8z",c.cream)+Ls("M24 7v9M10 17l7 4M38 17l-7 4M15 37l5-8M33 37l-5-8"),anchor:Cc(24,9,4,c.paper)+Ls("M24 13v28M16 20h16M9 30c1 8 8 11 15 11s14-3 15-11")+Ls("M5 32l4-3 3 4M43 32l-4-3-3 4"),boat:Pp("M5 31h38l-6 9H11z",c.wood)+Pp("M24 6v23H11z",c.paper)+Pp("M27 10l10 19H27z",c.pale)+Ls("M24 6v25"),passport:Rr(10,5,28,38,3,c.teal)+Cc(24,21,8,c.paper)+Ls("M16 21h16M24 13c-4 4-4 12 0 16M24 13c4 4 4 12 0 16",1.6)+hair("M17 37h14"),hands:Pp("M4 20c4 10 10 17 20 17s16-7 20-17c-6 2-12 4-20 4S10 22 4 20z",c.sand)+Cc(24,14,5,c.gold)+hair("M10 26c4 5 9 7 14 7"),dice:Rr(8,8,32,32,6,c.paper)+Cc(17,17,2.4,c.pink)+Cc(31,17,2.4,c.pink)+Cc(24,24,2.4,c.pink)+Cc(17,31,2.4,c.pink)+Cc(31,31,2.4,c.pink),shield:Pp("M24 5l16 6v13c0 10-7 16-16 19-9-3-16-9-16-19V11z",c.teal)+Pp("M24 15l2.6 5.4 5.9.8-4.3 4.1 1 5.9L24 28.4l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8z",c.gold,1.8),cap:Pp("M3 19l21-10 21 10-21 10z",c.teal)+Pp("M12 24v9c0 4 24 4 24 0v-9l-12 6z",c.cream)+Ls("M42 20v13")+Cc(42,35,2.2,c.gold),star:Pp("M15 15h18l-3 22H18z",c.cream)+Pp("M24 21c4 4 4.500 6 4.500 8a4.500 4.500 0 0 1-9 0c0-2 .5-4 4.500-8z",c.gold)+Ls("M24 4v4M17 15c.5-5 3-7 7-7s6.500 2 7 7M16 43h16M19 37v6M29 37v6"),moon:Pp("M31 7a17 17 0 1 0 10 28 14 14 0 0 1-10-28z",c.gold),feather:Pp("M40 6C20 8 10 20 8 40c14-2 28-10 32-34z",c.sky)+Ls("M8 40L28 20"),flag:Ls("M12 6v36")+Pp("M12 8h30v22H12z",c.paper)+Rr(12,8,8,22,0,c.pink).replace('rx="0"','rx="0"')+Pp("M20 8h22v7H20z",c.leaf)+Pp("M20 23h22v7H20z",c.charcoal||"#2B2A26"),satellite:Rr(20,18,10,12,2,c.gold)+Rr(3,20,14,8,1,c.sky)+Rr(33,20,14,8,1,c.sky)+Ls("M24 18v-6M21 10a4 4 0 0 1 6 0"),dove:Pp("M8 28c4-10 12-14 22-12l8-6-2 9c2 10-4 18-14 18-6 0-10-3-14-9z",c.paper)+Pp("M18 25c4-8 10-10 14-9-2 6-6 10-14 9z",c.cream)+Cc(34,16,.1,c.paper),camel:Pp("M7 28c0-6 4-8 7-6 2-5 8-5 10 0 3-2 8 0 8 6l4-10 5 2-5 14v12h-4V31H13v11H9V33z",c.sand)+Pp("M38 12l5-2 1 5-5 3z",c.sand),horse:Pp("M10 40c0-12 4-18 12-20l6-10 5 5-3 6c6 2 8 8 8 19h-5c0-7-2-10-5-10H17v10z",c.wood),check:tick("M12 24l8 8 16-16",4)}
Object.keys(X).forEach(k=>{PIC["e-"+k]={ar:k,en:k,svg:X[k]}})
const E2P={"🕌":"mosque","📜":"scroll","🎙":"mic","🎤":"mic","🤝":"handshake","🚀":"rocket","⚖":"scales","💧":"drop","🏠":"house","📚":"books","🏜":"desert","🏛":"temple","🌿":"sprig","🌱":"sprig","🔎":"magnifier","🔍":"magnifier","💡":"bulb","🎭":"mask","🗺":"map","🏅":"medal","👑":"medal","🌊":"wave","🏙":"city","🌉":"city","📣":"megaphone","📰":"newspaper","🎬":"clapper","✉":"envelope","💌":"envelope","🌍":"globe","🌐":"globe","🌳":"tree","🌴":"tree","🏺":"vase","🔭":"telescope","☀":"sun","✨":"sun","⛅":"cloudsun","🌦":"cloudsun","🍲":"bowl","🍳":"bowl","🪞":"mirror","⏳":"hourglass","⏰":"clock","👋":"hand","🚂":"train","🚆":"train","📸":"camera","🎈":"balloon","📒":"notebook","📊":"notebook","✈":"plane","🛒":"cart","💳":"cart","🧳":"briefcase","💼":"briefcase","👔":"briefcase","⛰":"mountain","🌋":"mountain","🌹":"rose","🖋":"pen","✍":"pen","📝":"pen","💻":"laptop","🤖":"laptop","⚽":"football","⚓":"anchor","⛵":"boat","🛂":"passport","🤲":"hands","🎲":"dice","🛡":"shield","🦸":"shield","🎓":"cap","🌟":"star","🌙":"moon","🪶":"feather","🇦🇪":"flag","🛰":"satellite","📡":"satellite","🕊":"feather","🐪":"desert","🏇":"medal","🕋":"temple","🧭":"map","👵":"hands","📈":"notebook","⚡":"star","📖":"mosque"}
delete E2P["📖"]
E2P["🏆"]="medal"
E2P["⭐"]="star"
E2P["🥇"]="medal"
const enr=(e,o)=>{if(e==="📖")return pic("learn",o)
const k=E2P[String(e).replace(/\uFE0F/g,"")]
return k?pic("e-"+k,o):""}
const pic=(k,o)=>{const p=PIC[k]
if(!p)return""
const z=o&&o.size||32,body=z<=28&&p.sm?p.sm:p.svg
return`<svg class="hi hi-pic hi-${k}" viewBox="0 0 48 48" width="${z}" height="${z}"${p.dir?' data-dir="1"':""}${a11y(o)}>${p.t?`<g transform="${p.t}">${body}</g>`:body}</svg>`}
g.HI={fn,pic,enr,E2P,PIC,FN,colours:c,version:"1.0"}})(typeof window!=="undefined"?window:globalThis);(function(){"use strict"
const NAMES=["الفاتحة","البقرة","آل عمران","النساء","المائدة","الأنعام","الأعراف","الأنفال","التوبة","يونس","هود","يوسف","الرعد","إبراهيم","الحجر","النحل","الإسراء","الكهف","مريم","طه","الأنبياء","الحج","المؤمنون","النور","الفرقان","الشعراء","النمل","القصص","العنكبوت","الروم","لقمان","السجدة","الأحزاب","سبأ","فاطر","يس","الصافات","ص","الزمر","غافر","فصلت","الشورى","الزخرف","الدخان","الجاثية","الأحقاف","محمد","الفتح","الحجرات","ق","الذاريات","الطور","النجم","القمر","الرحمن","الواقعة","الحديد","المجادلة","الحشر","الممتحنة","الصف","الجمعة","المنافقون","التغابن","الطلاق","التحريم","الملك","القلم","الحاقة","المعارج","نوح","الجن","المزمل","المدثر","القيامة","الإنسان","المرسلات","النبأ","النازعات","عبس","التكوير","الانفطار","المطففين","الانشقاق","البروج","الطارق","الأعلى","الغاشية","الفجر","البلد","الشمس","الليل","الضحى","الشرح","التين","العلق","القدر","البينة","الزلزلة","العاديات","القارعة","التكاثر","العصر","الهمزة","الفيل","قريش","الماعون","الكوثر","الكافرون","النصر","المسد","الإخلاص","الفلق","الناس"]
const AY=[7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,25,22,17,19,26,30,20,15,21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,5,4,5,6]
const JUZ_AMMA=78
const SEG=10
const RINT=[1,3,7,14,30,60]
const DAYS=["الأحد","الاثنين","الثلاثاء","الأربعاء","الخميس","الجمعة","السبت"]
const DAYS_S=["أحد","اثنين","ثلاثاء","أربعاء","خميس","جمعة","سبت"]
const DAYS_EN=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"]
const PR=[["الفجر","Fajr"],["الظهر","Dhuhr"],["العصر","Asr"],["المغرب","Maghrib"],["العشاء","Isha"]]
const AD=[["أذكار الصباح","Morning adhkar"],["أذكار المساء","Evening adhkar"],["أذكار بعد الصلاة","After-prayer adhkar"],["النوم والاستيقاظ","Sleep & waking"]]
const PST=[["—","—"],["في جماعة","In congregation"],["وحدي","Alone"],["قضاء","Made up"],["عذر","Excused"]]
const PSYM=["","✓","○","↺","–"]
const ST=[{k:"rec",ic:"📖",n:["تلاوة","Recite"],d:["أقرأ السورة قراءة صحيحة، وأستمع لتلاوة الشيخ خليفة الطنيجي.","Read the surah correctly and listen to Sheikh Khalifa Al-Tunaiji."]},{k:"hif",ic:"🧠",n:["حفظ","Memorise"],d:["أحفظ السورة مقطعًا مقطعًا، وأختبر نفسي بإخفاء الآيات.","Memorise it part by part, testing myself with the text hidden."]},{k:"fix",ic:"🔁",n:["تثبيت","Retain"],d:["أراجع ما حفظت في أيام متباعدة حتى يثبت.","Review at spaced intervals until it sticks."]},{k:"und",ic:"💡",n:["فهم","Understand"],d:["أفهم معاني الآيات وأكتب بكلماتي ما فهمته.","Understand the meanings and write what I understood in my own words."]},{k:"tad",ic:"🌱",n:["تدبّر","Reflect"],d:["أتدبّر رسالة السورة وأنوي عملًا واحدًا.","Reflect on the message and commit to one action."]}]
const MODES={independent:["مستقل","Independent",["أنا أضع أهدافي وأتابع نفسي، وأعدّ المرحلة منجزة بنفسي.","I set my own goals and confirm my own progress."]],guided:["موجَّه","Guided",["المعلم يحدّد السور والمدة، وأنا أنفّذ وأؤكد إنجازي. وللمعلم أن يعتمد.","The teacher sets the surahs and dates; I do the work and confirm it. The teacher may approve."]],followed:["متابَع","Followed",["لا تُحسب المرحلة منجزة حتى يعتمدها المعلم بعد سماعي.","A stage counts only once the teacher approves it after hearing me."]]}
const T={adhkarTab:["أذكاري","My adhkar"],adhkarNote:["اقرأ ما تستطيع بتدرّج؛ والأهم المداومة.","Read what you can, step by step: consistency matters most."],adhkarDone:["سجّلتُ هذه الأذكار اليوم","I did these adhkar today"],adTest:["اختبر حفظك","Test yourself"],adShowTxt:["أظهر النص","Show text"],adPeek:["المس النص لتتحقّق","Tap the text to check"],adMemQ:["حفظتُه؟","Memorised?"],adMemd:["حفظتُه","Memorised"],adMemToast:["بارك الله فيك! أُضيف إلى محفوظك","Well done! Added to what you know by heart"],adMemCount:["حفظتَ {n} من {t} ذكرًا مناسبًا لصفّك","You know {n} of {t} adhkar for your year by heart"],adMemNote:["يرى معلمك ما حفظتَ ليشجّعك ويساعدك، أما ما تقوله كل يوم فبينك وبين الله.","Your teacher can see what you have memorised, to encourage and help you. What you say each day stays between you and Allah."],adMemT:["الأذكار المحفوظة","Adhkar memorised"],adOf:["{n} من {t}","{n} of {t}"],adRead:["قرأته","Done"],adReadQ:["قرأته؟","Did you say it?"],adMore:["أكمل بقية الأذكار ({n})","Show the rest ({n})"],adCoreOnly:["اكتفِ بالأذكار الأساسية","Show the essentials only"],adRingHint:["أتمّها لتُسجَّل في جدولك","Finish them to log today"],adAllDone:["أتممتَها، بارك الله فيك","All done. well done!"],adAutoDone:["سُجّلت أذكار اليوم في جدولك","Today’s adhkar logged in your week"],fadl:["فضله:","Why say it:"],cntTap:["اضغط للعدّ","Tap to count"],cntDone:["أتممتَ العدد","Done"],cntReset:["من جديد","Reset"],adtrShow:["إظهار النطق","Show pronunciation"],adtrHide:["إخفاء النطق","Hide pronunciation"],adhkarLater:["لاحقًا حين تكبر","For later, when you are older"],rdBtn:["اقرأ معي","Read with me"],rdNext:["التالي","Next"],rdPrev:["السابق","Back"],rdFin:["أتممتُ","I finished"],rdClose:["إغلاق","Close"],rdTap:["اضغط عند كل مرة","Tap each time"],rdSay:["قُل:","Say:"],title:["وسابقوا","Wa Sābiqū"],sub:["رحلتك مع القرآن والصلاة والأذكار: تسابق نفسك، لا غيرك.","Your journey with the Qur’an, prayer and adhkar — you race yourself, not others."],loading:["جارٍ التحميل…","Loading…"],today:["اليوم","Today"],week:["أسبوعي","My week"],surahs:["قرآني","My Quran"],me:["الإعدادات","Settings"],login:["سجّل الدخول لتُحفظ بياناتك وتتابعها من أي جهاز. الآن تُحفظ على هذا الجهاز فقط.","Sign in to save your progress across devices. For now it is saved on this device only."],modeIs:["وضع الفصل","Class mode"],dueRev:["مراجعات مستحقة","Reviews due"],review:["راجع","Review"],noRev:["لا مراجعات مستحقة اليوم.","No reviews due today."],next:["خطواتك التالية","Your next steps"],nothing:["أضف سورة من «قرآني» لتبدأ رحلتك.","Add a surah from “My Quran” to begin."],prayersToday:["صلواتي اليوم","Today’s prayers"],adhkarToday:["أذكاري اليوم","Today’s adhkar"],privateNote:["هذا السجل لمساعدتك أنت. لا يراه أحد إلا إذا اخترت مشاركته مع معلمك.","This log is for you. No one sees it unless you choose to share it with your teacher."],streak:["أيام متتالية","days in a row"],welcomeBack:["أهلًا بعودتك. المهم أن تبدأ من جديد اليوم، وكل رجوع إلى الخير يُحسب لك.","Welcome back. What matters is starting again today."],pickState:["اختر الحالة","Choose a state"],legend:["✓ في جماعة · ○ وحدي · ↺ قضاء · – عذر","✓ congregation · ○ alone · ↺ made up · – excused"],week7:["آخر 7 أيام","Last 7 days"],counts:["صلاة سجّلتها هذا الأسبوع","prayers logged this week"],countsJ:["منها في جماعة:","In congregation:"],add:["أضف سورة","Add a surah"],search:["ابحث عن سورة…","Search a surah…"],juz:["جزء عمّ","Juz’ ʿAmma"],all:["كل السور","All surahs"],mine:["المضافة","Added"],ayat:["آية","verses"],progress:["التقدّم","Progress"],open:["افتح","Open"],remove:["أزل","Remove"],noSurahs:["لم تُضف سورًا بعد.","No surahs yet."],assigned:["مكلَّف بها","Assigned"],due:["الموعد","Due"],start:["أبدأ","Start"],done:["أتممتها","I finished"],undo:["تراجع","Undo"],s0:["لم تبدأ","Not started"],s1:["جارية","In progress"],s2:["بانتظار اعتماد المعلم","Awaiting teacher"],s3:["منجزة","Done"],s4:["معتمدة","Approved"],s5:["يطلب المعلم إعادتها","Teacher asks to redo"],selfTest:["اختبر نفسك: إخفاء الآيات","Test yourself: hide verses"],showAll:["إظهار الآيات","Show verses"],tapReveal:["المس الآية لتظهر أو تختفي.","Tap a verse to reveal or hide it."],tr:["الترجمة","Translation"],part:["المقطع","Part"],revNext:["المراجعة القادمة","Next review"],revToday:["اليوم","today"],revIn:["بعد","in"],revDays:["أيام","days"],revDone:["راجعتها","I reviewed"],revHard:["تعثّرت","I struggled"],revInfo:["تبدأ مراجعات التثبيت بعد أن تُتمّ الحفظ، في أيام متباعدة: 1 ثم 3 ثم 7 ثم 14 ثم 30 ثم 60 (محطة اليوم 60 مخصّصة لتثبيت حفظ القرآن الكريم طويل المدى، مقابل 1–30 لتثبيت المهارات القصيرة).","Reviews start once you finish memorising, at 1, 3, 7, 14, 30 and 60 days (the 60-day anchor supports long-term Qur’an memorisation, compared with 1–30 for short-term skills)."],tajTab:["أتقن تلاوتك (التجويد)","Master recitation (Tajwīd)"],tajSub:["17 درجة تفاعلية في أحكام التجويد برواية حفص عن عاصم، مع تلاوة الشيخ خليفة الطنيجي.","17 interactive steps in Ḥafṣ ‘an ‘Āṣim Tajwīd, with recitation by Sheikh Khalifa Al-Tunaiji."],gPray:["الصلاة","Prayer"],gTimes:["المواقيت والقبلة","Times & Qibla"],gTable:["الجدول","Table"],gAd:["الأذكار","Adhkar"],qToday:["القرآن اليوم","Qur’an today"],qHifz:["جلسة الحفظ","Memorisation session"],qDone:["أتممت حفظ اليوم","Today’s memorising is done"],qPlan:["ضع خطة حفظ تناسبك","Set a memorisation plan"],qPlanS:["جزء عمّ متاح لك كاملًا.","Juz’ Amma is open to you in full."],khT:["ختمة القرآن","Reading the whole Qur’an"],khH:["اختر كم تقرأ كل يوم، وترى متى تختم بإذن الله. وإن فاتك يوم فلا يتراكم عليك شيء.","Choose how much to read each day and see when you will finish. Miss a day and nothing piles up."],khFrom:["ابدأ من صفحة","Start from page"],khGo:["ابدأ الختمة","Start"],khRead:["اقرأ","Read"],khOk:["أتممت الورد","I read it"],khMore:["زد وردًا","Read more"],khUndo:["تراجع","Undo"],khStop:["إنهاء الختمة","End this reading"],khStopQ:["إنهاء هذه الختمة؟ لا يُحذف ما حفظته.","End this reading? Your memorisation is not affected."],khEnd:["ختمت القرآن الكريم. تقبّل الله منك.","You finished the Qur’an. May Allah accept it."],khAgain:["ابدأ ختمة جديدة","Start again"],khDone:["أتممت ورد اليوم","Today’s reading is done"],adEnd:["أذكار اليوم والتسبيح","Adhkar and tasbih today"],tsbNone:["لم تبدأ اليوم","Not started today"],hzGo:["ابدأ جلسة حفظ","Start a session"],hzMore:["أكمل الحفظ","Carry on memorising"],hzKnow:["أحفظها كاملة","I already know it"],hzCnt:["حفظت","Memorised"],hzOf:["من","of"],hzRev:["راجع الآن","Review now"],hzAsk:["راجعتها، أعدها للاعتماد","Revised, send for approval"],hzKept:["هذه السورة في سجل حفظك، فتبقى في القائمة.","This surah is in your memorisation record, so it stays on the list."],hzPath:["مسار حفظي","My memorisation path"],hzOne:["ما تحفظه هنا وفي «مسار حفظي» سجل واحد.","What you memorise here and in your path is one record."],undWrite:["اكتب بكلماتك: ماذا فهمت من هذه السورة؟","In your own words: what did you understand?"],tadWrite:["ما الرسالة التي أخذتها؟ وما العمل الواحد الذي سأفعله هذا الأسبوع؟","What message did you take? What one action will you do this week?"],saveNote:["حفظ","Save"],saved:["حُفظ","Saved"],teacherNote:["ملاحظة المعلم","Teacher’s note"],shareT:["شارك سجل صلاتي وأذكاري مع معلمي","Share my prayer and adhkar log with my teacher"],shareH:["مغلقة افتراضيًا. إذا فتحتها يرى معلمك سجلك، وتستطيع إغلاقها في أي وقت. لا يراه غيره.","Off by default. If on, your teacher can see your log; you can turn it off any time. No one else sees it."],gradeL:["صفّي","My grade"],gradeAuto:["تلقائيًّا","automatic"],report:["تقريري الأسبوعي","My weekly report"],reportH:["اكتب أسطرًا عن أسبوعك مع القرآن والصلاة: ما الذي نجح؟ وما الذي سأحسّنه؟","A few lines on your week with the Qur’an and prayer: what worked, what will you improve?"],back:["العودة","Back"],reciteH:["استمع لتلاوة الشيخ خليفة الطنيجي","Listen to Sheikh Khalifa Al-Tunaiji"],loadErr:["تعذّر تحميل الآيات. تحقّق من الاتصال.","Could not load the verses. Check your connection."],tTitle:["متابعة الفصل","Class follow-up"],cls:["الفصل","Class"],noCls:["لا فصول مرتبطة بحسابك.","No classes linked to your account."],mode:["وضع المتابعة","Follow-up mode"],modeSaved:["حُفظ وضع الفصل","Class mode saved"],assignT:["تكليف سور","Assign surahs"],assignBtn:["كلّف الفصل","Assign to class"],assignNote:["ملاحظة (اختيارية)","Note (optional)"],assignPick:["اختر سورة واحدة على الأقل.","Pick at least one surah."],assignList:["التكليفات الحالية","Current assignments"],noAssign:["لا تكليفات.","No assignments."],delQ:["حذف هذا التكليف؟","Delete this assignment?"],pending:["بانتظار اعتمادك","Waiting for your approval"],noPending:["لا شيء ينتظر الاعتماد.","Nothing awaiting approval."],approve:["اعتماد","Approve"],redo:["إعادة","Redo"],redoNote:["سبب الإعادة (اختياري):","Reason (optional):"],table:["جدول المتابعة","Follow-up table"],student:["الطالب","Student"],status:["الحالة","Status"],stalled:["متوقف","Stalled"],notStarted:["لم يبدأ","Not started"],active:["منتظم","On track"],noStudents:["لا طلاب في هذا الفصل.","No students in this class."],noAssigned:["كلّف الفصل بسورة ليظهر الجدول.","Assign a surah to show the table."],habitsT:["العبادة في الفصل (مجاميع فقط)","Worship in the class (totals only)"],habitsH:["لا تُعرض أسماء ولا تفاصيل. يظهر الملخص عندما يسجّل خمسة طلاب أو أكثر في الأسبوع.","No names or details. The summary shows once five or more students have logged this week."],habitsNone:["لم يسجّل عدد كافٍ من الطلاب هذا الأسبوع ليظهر الملخص.","Not enough students have logged this week to show a summary."],reporting:["سجّلوا هذا الأسبوع","logged this week"],jamaShare:["صلوات في جماعة","prayers in congregation"],aloneShare:["صلوات منفردة","prayers alone"],qadaShare:["قضاء","made up"],adhShare:["أذكار مُنجزة","adhkar done"],sharedT:["طلاب شاركوك سجلهم","Students who shared their log"],sharedNone:["لم يشارك أحد سجله معك.","No one has shared their log with you."],preview:["معاينة بدور الطالب","Preview as student"],backT:["العودة إلى لوحة المعلم","Back to teacher view"],err:["حدث خطأ. حاول مرة أخرى.","Something went wrong. Try again."]}
let C=null,S=null,UID="anon",MODE="independent",ASSIGN=[],APPR={},CLS=[],AUTOGRADE=0,REMOTE_FOR=null,ROOT=null,TAB="today",PREVIEW=false,SYNC=null,SELCLS="",HIDE=false,TRN=false,SEGI=0,TSEL=new Set
let HZ=null
const hz=sn=>!!(HZ&&HZ.can(sn))
const L=()=>C&&C.lang&&C.lang()==="en"?1:0
const BK=()=>L()?'<i class="wsq-mir" aria-hidden="true">→</i>':"→"
const t=k=>{const v=T[k]
return v?v[L()]||v[0]:k}
const nm=sn=>NAMES[sn-1]
const cn=(n,one,two,few,many)=>n===1?one:n===2?two:n%100>=3&&n%100<=10?n+" "+few:n+" "+many
const ayN=n=>L()?"‎"+n+" verses":cn(n,"آية واحدة","آيتان","آيات","آية")
const pgN=n=>L()?n+(n===1?" page":" pages"):cn(n,"صفحة واحدة","صفحتان","صفحات","صفحة")
const esc=s=>C&&C.esc?C.esc(s):String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))
const pad=n=>String(n).padStart(2,"0")
const keyOf=d=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate())
const dayKey=off=>{const d=new Date
d.setDate(d.getDate()+(off||0))
return keyOf(d)}
const dayNum=()=>Math.floor((Date.now()-(new Date).getTimezoneOffset()*6e4)/864e5)
const staff=()=>!!(C&&C.isStaff&&C.isStaff())
const sess=()=>C&&C.state&&C.state.session
const KEY=()=>"hiraa-wsq-"+UID
const blank=()=>({surahs:{},days:{},share:false,goal:{act:[],grade:0,rep:{}}})
const toast=m=>{let x=document.getElementById("wsqToast")
if(!x){x=document.createElement("div")
x.id="wsqToast"
x.className="wsq-toast"
x.setAttribute("role","status")
document.body.appendChild(x)}x.textContent=m
x.classList.add("on")
clearTimeout(x._t)
x._t=setTimeout(()=>x.classList.remove("on"),2200)}
function loadLocal(){S=blank()
try{const r=localStorage.getItem(KEY())
if(r){const o=JSON.parse(r)
S=Object.assign(S,o)
S.goal=Object.assign({act:[],grade:0,rep:{}},o.goal||{})
S.surahs=S.surahs||{}
S.days=S.days||{}}}catch(e){}}function trimDays(){const keys=Object.keys(S.days).sort()
while(keys.length>150)delete S.days[keys.shift()]}function save(){try{localStorage.setItem(KEY(),JSON.stringify(S))}catch(e){}if(UID==="anon")return
clearTimeout(SYNC)
SYNC=setTimeout(()=>{pushRemote()},700)}async function pushRemote(){if(UID==="anon"||!sess())return true
trimDays()
const now=(new Date).toISOString()
let ok=true
try{const a=await C.sb.from("wsq_progress").upsert({user_id:UID,surahs:S.surahs,goal:S.goal,updated_at:now})
if(a&&a.error)ok=false
const b=await C.sb.from("wsq_habits").upsert({user_id:UID,days:S.days,share_teacher:!!S.share,updated_at:now})
if(b&&b.error)ok=false}catch(e){ok=false}return ok}async function loadRemote(){if(UID==="anon"||REMOTE_FOR===UID)return
REMOTE_FOR=UID
try{const r1=await C.sb.from("wsq_progress").select("surahs,goal").eq("user_id",UID).maybeSingle()
if(r1&&r1.data){const rs=r1.data.surahs||{}
for(const k in rs){const a=S.surahs[k],b=rs[k]
if(b&&(!a||(b.t||0)>(a.t||0)))S.surahs[k]=b}const g=r1.data.goal||{}
S.goal.act=[...new Set([...S.goal.act||[],...g.act||[]])].sort().slice(-120)
if(g.kh&&(!S.goal.kh||(g.kh.t||0)>(S.goal.kh.t||0)))S.goal.kh=g.kh
if(!S.goal.grade&&g.grade)S.goal.grade=g.grade
S.goal.rep=Object.assign({},g.rep||{},S.goal.rep||{})
const ra=g.adm||{},la=S.goal.adm||{}
for(const k in ra){if(!la[k]||(ra[k].t||0)>(la[k].t||0))la[k]=ra[k]}S.goal.adm=la}const r2=await C.sb.from("wsq_habits").select("days,share_teacher").eq("user_id",UID).maybeSingle()
if(r2&&r2.data){const rd=r2.data.days||{}
for(const k in rd){const a=S.days[k],b=rd[k]
if(b&&(!a||(b.t||0)>(a.t||0)))S.days[k]=b}S.share=!!r2.data.share_teacher}try{localStorage.setItem(KEY(),JSON.stringify(S))}catch(e){}}catch(e){}}async function loadContext(){MODE="independent"
ASSIGN=[]
APPR={}
CLS=[]
AUTOGRADE=0
if(UID==="anon")return
try{const cs=await C.sb.from("class_students").select("class_id, classes(id,name,year_group,school_id)").eq("student_id",UID)
CLS=(cs&&cs.data||[]).map(x=>x.classes).filter(Boolean)
if(CLS.length){AUTOGRADE=Math.min(...CLS.map(c=>c.year_group||99))
if(AUTOGRADE===99)AUTOGRADE=0
const ids=CLS.map(c=>c.id)
const m=await C.sb.from("wsq_class").select("class_id,mode").in("class_id",ids)
const rank={independent:0,guided:1,followed:2};(m&&m.data||[]).forEach(r=>{if(rank[r.mode]>rank[MODE])MODE=r.mode})
const a=await C.sb.from("wsq_assign").select("id,class_id,surahs,due_at,note").in("class_id",ids).order("due_at",{ascending:true,nullsFirst:false})
ASSIGN=a&&a.data||[]}if(!AUTOGRADE){const pf=C.state&&C.state.profile
AUTOGRADE=pf&&pf.role==="student"&&+pf.year_group||0}const ap=await C.sb.from("wsq_approvals").select("surah,stage,ok,note,at").eq("user_id",UID);(ap&&ap.data||[]).forEach(r=>{APPR[r.surah+":"+r.stage]=r})}catch(e){}}const grade=()=>S.goal.grade||AUTOGRADE||0
const tier=()=>{const g=grade()
return g&&g<=4?"young":g>=10?"senior":"mid"}
function ent(sn,create){let e=S.surahs[sn]
if(!e&&create){const n=Date.now()
e=S.surahs[sn]={s:[0,0,0,0,0],ct:[0,0,0,0,0],n:{},rev:null,t:n,a:n}}return e}function touch(){const k=dayKey(0)
const a=S.goal.act=S.goal.act||[]
if(a[a.length-1]!==k&&!a.includes(k)){a.push(k)
a.sort()
if(a.length>120)a.shift()}}function appr(sn,i){const a=APPR[sn+":"+(i+1)]
if(!a)return null
const e=S.surahs[sn]
const ct=e&&e.ct&&e.ct[i]||0
return Date.parse(a.at)>=ct?a:null}function eff(sn,i){const a=appr(sn,i)
if(a)return a.ok?4:5
const e=S.surahs[sn]
const c=e&&e.s[i]||0
if(c===2)return MODE==="followed"?2:3
if(i===0&&c===0&&MODE!=="followed"&&hz(sn)&&HZ.S[sn]&&HZ.S[sn].full)return 3
return c}const isDone=v=>v===3||v===4
function pct(sn){let n=0
for(let i=0;i<5;i++)if(isDone(eff(sn,i)))n++
return n}function setStage(sn,i,v){const e=ent(sn,true)
const was=e.s[i]
e.s[i]=v
e.ct[i]=Date.now()
e.t=Date.now()
if(i===1){if(v===2&&!e.rev&&was!==2)e.rev=[0,dayNum()+RINT[0]]
if(v<2)e.rev=null}touch()
save()}function reviewDone(sn,hard){const e=ent(sn,false)
if(!e||!e.rev)return
const box=e.rev[0]
if(hard){e.rev=[Math.max(0,box-1),dayNum()+1]}else{const nb=box+1
if(nb>=RINT.length){e.rev=null
e.s[2]=2
e.ct[2]=Date.now()}else e.rev=[nb,dayNum()+RINT[nb]]}e.t=Date.now()
touch()
save()}function dueList(){const d=dayNum()
const own=Object.keys(S.surahs).filter(k=>{const r=S.surahs[k].rev
return!hz(+k)&&r&&r[1]<=d}).map(Number)
return[...new Set(own.concat(HZ?Object.keys(HZ.S).filter(k=>HZ.S[k].now).map(Number):[]))].sort((a,b)=>a-b)}async function loadHz(){if(!C.hifz||UID==="anon"||staff())return
let r=null
try{r=await C.hifz(UID)}catch(e){}if(!r)return
HZ=r
const old=Object.keys(S.surahs).map(Number).filter(n=>hz(n)&&!S.surahs[n].hz&&S.surahs[n].s[1]===2&&!(HZ.S[n]&&HZ.S[n].full))
if(old.length&&await HZ.known(old)){try{HZ=await C.hifz(UID)||HZ}catch(e){}}let ch=false
const all=new Set(Object.keys(S.surahs).map(Number).concat(Object.keys(HZ.S).map(Number)))
all.forEach(n=>{if(!hz(n))return
const x=HZ.S[n]
if(!x&&!(S.surahs[n]&&S.surahs[n].hz))return
const e=ent(n,true),v=x?x.full?2:1:0
let c=!e.hz
if(e.s[1]!==v&&!(v===0&&!e.hz)){e.s[1]=v
e.ct[1]=x?x.ts:Date.now()
c=true}const f=x&&x.fixed?2:0
if(e.s[2]!==f){e.s[2]=f
e.ct[2]=Date.now()
c=true}if(e.rev){e.rev=null
c=true}if(c){e.hz=1
e.t=Date.now()
ch=true}})
if(ch)save()}function mySurahs(){const set=new Set(Object.keys(S.surahs).map(Number))
ASSIGN.forEach(a=>(a.surahs||[]).forEach(n=>set.add(n)))
return[...set].sort((a,b)=>a-b)}function firstOpenStage(sn){for(let i=0;i<5;i++)if(!isDone(eff(sn,i))&&!(i===2&&hz(sn)&&HZ.S[sn]&&HZ.S[sn].full))return i
return-1}function dayObj(key,create){let d=S.days[key]
if(!d&&create)d=S.days[key]={p:[0,0,0,0,0],a:[0,0,0,0],t:Date.now()}
return d}function setPrayer(key,i,v){const d=dayObj(key,true)
d.p[i]=v
d.t=Date.now()
touch()
save()}function setAdhkar(key,i,v){const d=dayObj(key,true)
d.a[i]=v
d.t=Date.now()
touch()
save()}function streak(){const act=new Set(S.goal.act||[])
Object.keys(S.days).forEach(k=>{const d=S.days[k]
if(d&&((d.p||[]).some(x=>x)||(d.a||[]).some(x=>x)))act.add(k)})
const today=dayKey(0)
let n=0,off=act.has(today)?0:act.has(dayKey(-1))?-1:null
if(off!==null){while(act.has(dayKey(off))){n++
off--}}const prev=[...act].sort().filter(k=>k<today).pop()
const gapDays=prev?Math.round((new Date(today+"T12:00:00")-new Date(prev+"T12:00:00"))/864e5):0
let gap=0
if(act.has(today)){if(n<=1&&gapDays>=3)gap=gapDays}else if(gapDays>=3)gap=gapDays
return{n,gap}}const bar=(a,b)=>`<div class="wsq-bar"><i style="width:${b?Math.round(a/b*100):0}%"></i></div>`
const stLabel=v=>t("s"+v)
function pips(sn){return`<span class="wsq-pips" aria-hidden="true">${[0,1,2,3,4].map(i=>`<i class="p${eff(sn,i)}"></i>`).join("")}</span>`}function head(){return`<section class="page-head wsq-ph" dir="${L()?"ltr":"rtl"}"><div class="wrap"><h1>${t("title")}</h1><p class="muted">${t("sub")}</p><div class="wsq-hring" id="wsqRing" aria-hidden="true"></div></div></section>`}async function heroAyah(){try{const r=await C.sb.from("quran_ayahs").select("text_ar").eq("surah",57).eq("ayah",21).maybeSingle()
const el=document.getElementById("wsqAyah")
if(!el||!r||!r.data)return
const w=String(r.data.text_ar).trim().split(/\s+/).slice(0,5).join(" ")
el.innerHTML=`<span class="wsq-q">${esc(w)}</span><small>الحديد · 21</small>`}catch(e){}}const ADK=[{id:"qul3",bk:"h",core:1,f:["قال ﷺ: «تَكْفِيكَ مِنْ كُلِّ شَيْءٍ».","The Prophet ﷺ said they will be enough to protect you from everything."],c:3,kinds:[0,1],min:1,q:[[112,1,4],[113,1,5],[114,1,6]],n:["ثلاث مرات","3 times"],src:"76",by:"أبو داود والترمذي",g:"قال الترمذي: حديث حسن صحيح"},{id:"asbahna",bk:"h",core:1,f:["كان النبي ﷺ يقوله إذا أصبح.","The Prophet ﷺ used to say it every morning."],kinds:[0],min:3,ar:"اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ",n:["مرة","once"],src:"78",by:"أبو داود والترمذي وابن ماجه",g:"قال الترمذي: حديث حسن"},{id:"amsayna",bk:"h",core:1,f:["كان النبي ﷺ يقوله إذا أمسى.","The Prophet ﷺ used to say it every evening."],kinds:[1],min:3,ar:"اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ",n:["مرة","once"],src:"78",by:"أبو داود والترمذي وابن ماجه",g:"قال الترمذي: حديث حسن"},{id:"bismillah3",bk:"h",core:1,f:["قال ﷺ: مَن قاله ثلاثًا صباحًا ومساءً «لَمْ يَضُرَّهُ شَيْءٌ».","Whoever says it three times in the morning and evening, nothing will harm him."],c:3,kinds:[0,1],min:1,ar:"بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ، وَهُوَ السَّمِيعُ الْعَلِيمُ",n:["ثلاث مرات","3 times"],src:"86",by:"أبو داود والترمذي",g:"قال الترمذي: حديث حسن صحيح"},{id:"kalimat",bk:"h",core:1,f:["قال ﷺ لرجل لدغته عقرب: «أَمَا لَوْ قُلْتَ حِينَ أَمْسَيْتَ… لَمْ تَضُرَّكَ».","The Prophet ﷺ told a man stung by a scorpion that had he said it in the evening, it would not have harmed him."],c:3,kinds:[1],min:2,ar:"أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",n:["ثلاث مرات في المساء","3 times in the evening"],src:"97",by:"أحمد والنسائي وابن السني، وأصله في مسلم"},{id:"subhan100",bk:"h",core:1,f:["قال ﷺ: «لَمْ يَأْتِ أَحَدٌ يَوْمَ الْقِيَامَةِ بِأَفْضَلَ مِمَّا جَاءَ بِهِ، إِلَّا أَحَدٌ قَالَ مِثْلَ مَا قَالَ أَوْ زَادَ عَلَيْهِ».","On the Day of Judgement no one will bring anything better, except someone who said it as often or more."],c:100,kinds:[0,1],min:3,ar:"سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",n:["مئة مرة (ابدأ بما تستطيع)","100 times (start with what you can)"],src:"91",by:"مسلم"},{id:"sayyid",bk:"h",core:1,f:["قال ﷺ: «إِذَا قَالَ ذَلِكَ حِينَ يُمْسِي فَمَاتَ مِنْ لَيْلَتِهِ دَخَلَ الْجَنَّةَ»، وكذلك إذا قاله حين يصبح.","Whoever says it in the evening and dies that night will enter Paradise, and the same is true for the morning."],kinds:[0,1],min:5,ar:"اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي، فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",n:["مرة","once"],cap:["سيد الاستغفار","The master istighfar"],src:"79",by:"البخاري"},{id:"fatir",bk:"h",f:["علّمه النبي ﷺ أبا بكر الصديق وقال: «قُلْهَا إِذَا أَصْبَحْتَ، وَإِذَا أَمْسَيْتَ، وَإِذَا أَخَذْتَ مَضْجَعَكَ».","The Prophet ﷺ taught it to Abu Bakr and told him to say it in the morning, in the evening and when going to bed."],kinds:[0,1,3],min:7,ar:"اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ، فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَى نَفْسِي سُوءًا، أَوْ أَجُرَّهُ إِلَى مُسْلِمٍ",n:["مرة","once"],src:"85",by:"أبو داود والترمذي",g:"قال الترمذي: حديث حسن صحيح"},{id:"tasbih333",f:["قال ﷺ: «مُعَقِّبَاتٌ لَا يَخِيبُ قَائِلُهُنَّ».","The Prophet ﷺ said that whoever says these after prayer will never be disappointed."],c:[33,33,34],kinds:[2],min:1,ar:"سُبْحَانَ اللَّهِ (33)، الْحَمْدُ لِلَّهِ (33)، اللَّهُ أَكْبَرُ (34)",n:["بعد كل صلاة مكتوبة","after every obligatory prayer"],src:"187",by:"مسلم"},{id:"qulafter",kinds:[2],min:1,q:[[112,1,4],[113,1,5],[114,1,6]],n:["بعد كل صلاة","after every prayer"],src:"191",by:"أبو داود والترمذي والنسائي",note:["أمر النبي ﷺ عقبة بن عامر بقراءة المعوّذات دبر كل صلاة، وبيّن النووي أنها: قل هو الله أحد وقل أعوذ برب الفلق وقل أعوذ برب الناس.",""]},{id:"ainni",f:["أوصى به النبي ﷺ معاذًا بعد أن قال له: «يَا مُعَاذُ، وَاللَّهِ إِنِّي لَأُحِبُّكَ».","The Prophet ﷺ taught it to Mu‘adh right after telling him: “By Allah, I love you.”"],kinds:[2],min:3,ar:"اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ",n:["بعد كل صلاة","after every prayer"],src:"192",by:"أبو داود والنسائي",g:"قال النووي: بإسناد صحيح"},{id:"wake",kinds:[3],min:1,ar:"الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا، وَإِلَيْهِ النُّشُورُ",n:["عند الاستيقاظ","on waking"],src:"37",by:"البخاري"},{id:"ahya",kinds:[3],min:1,ar:"بِاسْمِكَ اللَّهُمَّ أَحْيَا وَأَمُوتُ",n:["عند النوم","at bedtime"],src:"251",by:"البخاري ومسلم"},{id:"kursi",f:["«لَنْ يَزَالَ مَعَكَ مِنَ اللَّهِ تَعَالَى حَافِظٌ، وَلَا يَقْرَبُكَ شَيْطَانٌ حَتَّى تُصْبِحَ».","Allah keeps a guardian with you, and no devil comes near you until the morning."],kinds:[3],min:3,q:[[2,255,255]],cap:["آية الكرسي","Ayat al-Kursi"],n:["عند النوم","at bedtime"],src:"258",by:"البخاري"},{id:"baqara2",f:["قال ﷺ: «مَنْ قَرَأَ بِهِمَا فِي لَيْلَةٍ كَفَتَاهُ».","Whoever recites them at night, they will be enough for him."],kinds:[3],min:3,q:[[2,285,286]],cap:["آخر سورة البقرة","The last two ayahs of al-Baqarah"],n:["عند النوم","at bedtime"],src:"256",by:"البخاري ومسلم"},{id:"qulnafth",c:3,kinds:[3],min:4,q:[[112,1,4],[113,1,5],[114,1,6]],n:["ثلاث مرات، يجمع كفّيه وينفث فيهما ويمسح جسده","3 times, cupping the hands and wiping over the body"],src:"255",by:"البخاري ومسلم"},{id:"wadaatu",kinds:[3],min:4,ar:"بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي، وَبِكَ أَرْفَعُهُ، إِنْ أَمْسَكْتَ نَفْسِي فَارْحَمْهَا، وَإِنْ أَرْسَلْتَهَا فَاحْفَظْهَا بِمَا تَحْفَظُ بِهِ عِبَادَكَ الصَّالِحِينَ",n:["عند النوم","at bedtime"],src:"253",by:"البخاري ومسلم"},{id:"qini",c:3,kinds:[3],min:3,ar:"اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ",n:["ثلاث مرات","3 times"],src:"259",by:"أبو داود والترمذي",g:"قال الترمذي: حديث حسن صحيح"},{id:"atamana",kinds:[3],min:5,ar:"الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا، وَكَفَانَا وَآوَانَا، فَكَمْ مِمَّنْ لَا كَافِيَ لَهُ وَلَا مُؤْوِيَ",n:["عند النوم","at bedtime"],src:"262",by:"مسلم وأبو داود والترمذي",g:"قال الترمذي: حديث حسن صحيح"},{id:"khuruj",f:["قال ﷺ: «يُقَالُ لَهُ: هُدِيتَ وَكُفِيتَ وَوُقِيتَ، وَتَنَحَّى عَنْهُ الشَّيْطَانُ».","It is said to him: you are guided, looked after and protected — and Satan moves away from him."],kinds:[9],min:1,ar:"بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",w:["عند الخروج من البيت","Leaving home"],n:["مرة","once"],src:"55",by:"أبو داود والترمذي والنسائي",g:"قال الترمذي: حديث حسن"},{id:"dukhul",kinds:[9],min:3,ar:"اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ الْمَوْلِجِ وَخَيْرَ الْمَخْرَجِ، بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا",w:["عند دخول البيت (ثم يسلّم على أهله)","Entering home (then greet your family)"],n:["مرة","once"],src:"58",by:"أبو داود"},{id:"masjidin",kinds:[9],min:1,ar:"اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",w:["عند دخول المسجد","Entering the mosque"],n:["مرة","once"],src:"81",by:"مسلم وأبو داود والنسائي وابن ماجه"},{id:"masjidout",kinds:[9],min:1,ar:"اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ",w:["عند الخروج من المسجد","Leaving the mosque"],n:["مرة","once"],src:"81",by:"مسلم وأبو داود والنسائي وابن ماجه"},{id:"akl",bk:"h",kinds:[9],min:1,ar:"الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا، وَرَزَقَنِيهِ، مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ",w:["بعد الطعام","After eating"],n:["مرة","once"],src:"180",by:"أبو داود والترمذي وابن ماجه"},{id:"kursi_me",core:1,bk:"h",kinds:[0,1],min:3,q:[[2,255,255]],cap:["آية الكرسي","Ayat al-Kursi"],n:["مرة","once"],src:"75",by:"الحاكم والنسائي والطبراني",g:"صححه الألباني",f:["ورد أن من قالها حين يصبح أُجير من الجن حتى يمسي، ومن قالها حين يمسي أُجير منهم حتى يصبح.","Whoever says it in the morning is protected from the jinn until the evening, and whoever says it in the evening is protected until the morning."]},{id:"mulk_m",bk:"h",kinds:[0],min:6,ar:"أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ",n:["مرة","once"],src:"77",by:"مسلم"},{id:"mulk_e",bk:"h",kinds:[1],min:6,ar:"أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا، رَبِّ أَعُوذُ بِكَ مِنَ الْكَسَلِ وَسُوءِ الْكِبَرِ، رَبِّ أَعُوذُ بِكَ مِنْ عَذَابٍ فِي النَّارِ وَعَذَابٍ فِي الْقَبْرِ",n:["مرة","once"],src:"77",by:"مسلم"},{id:"ushhid_m",bk:"h",kinds:[0],min:6,ar:"اللَّهُمَّ إِنِّي أَصْبَحْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ",n:["أربع مرات","4 times"],src:"80",by:"أبو داود والنسائي وغيرهما",g:"حسّن ابن باز إسناده",c:4,f:["ورد أن من قالها حين يصبح أو يمسي أربع مرات أعتقه الله من النار.","Whoever says it four times in the morning or evening, Allah will set him free from the Fire."]},{id:"ushhid_e",bk:"h",kinds:[1],min:6,ar:"اللَّهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ",n:["أربع مرات","4 times"],src:"80",by:"أبو داود والنسائي وغيرهما",g:"حسّن ابن باز إسناده",c:4,f:["ورد أن من قالها حين يصبح أو يمسي أربع مرات أعتقه الله من النار.","Whoever says it four times in the morning or evening, Allah will set him free from the Fire."]},{id:"ma_m",bk:"h",kinds:[0],min:5,ar:"اللَّهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ",n:["مرة","once"],src:"81",by:"أبو داود والنسائي وابن حبان",g:"حسّن ابن باز إسناده",f:["ورد أن من قالها حين يصبح فقد أدّى شكر يومه، ومن قالها حين يمسي فقد أدّى شكر ليلته.","Saying it in the morning gives thanks for the whole day, and saying it in the evening gives thanks for the whole night."]},{id:"ma_e",bk:"h",kinds:[1],min:5,ar:"اللَّهُمَّ مَا أَمْسَى بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ",n:["مرة","once"],src:"81",by:"أبو داود والنسائي وابن حبان",g:"حسّن ابن باز إسناده",f:["ورد أن من قالها حين يصبح فقد أدّى شكر يومه، ومن قالها حين يمسي فقد أدّى شكر ليلته.","Saying it in the morning gives thanks for the whole day, and saying it in the evening gives thanks for the whole night."]},{id:"afini",bk:"h",kinds:[0,1],min:5,ar:"اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ. اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَهَ إِلَّا أَنْتَ",n:["ثلاث مرات","3 times"],src:"82",by:"أبو داود وأحمد والنسائي",g:"حسّن ابن باز إسناده",c:3},{id:"hasbi",bk:"h",kinds:[0,1],min:4,ar:"حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ، عَلَيْهِ تَوَكَّلْتُ، وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ",n:["سبع مرات","7 times"],src:"83",by:"ابن السني مرفوعًا، وأبو داود موقوفًا",g:"صحّح إسناده شعيب وعبد القادر الأرناؤوط",c:7,f:["ورد أن من قالها حين يصبح وحين يمسي سبع مرات كفاه الله ما أهمّه من أمر الدنيا والآخرة.","Whoever says it seven times in the morning and evening, Allah will take care of whatever worries him in this life and the next."]},{id:"afw",bk:"h",kinds:[0,1],min:7,ar:"اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي، وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ، وَمِنْ خَلْفِي، وَعَنْ يَمِينِي، وَعَنْ شِمَالِي، وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي",n:["مرة","once"],src:"84",by:"أبو داود وابن ماجه",g:"صححه الألباني"},{id:"raditu",core:1,bk:"h",kinds:[0,1],min:2,ar:"رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا",n:["ثلاث مرات","3 times"],src:"87",by:"أحمد وأبو داود والترمذي والنسائي",g:"حسّنه ابن باز",c:3,f:["ورد أن من قالها ثلاثًا حين يصبح وثلاثًا حين يمسي كان حقًّا على الله أن يرضيه يوم القيامة.","Whoever says it three times in the morning and evening, Allah has promised to make him pleased on the Day of Judgement."]},{id:"hayy",bk:"h",kinds:[0,1],min:4,ar:"يَا حَيُّ يَا قَيُّومُ، بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ",n:["مرة","once"],src:"88",by:"الحاكم",g:"صححه الحاكم ووافقه الذهبي"},{id:"fath_m",bk:"h",kinds:[0],min:8,ar:"أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ رَبِّ الْعَالَمِينَ، اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ هَذَا الْيَوْمِ: فَتْحَهُ، وَنَصْرَهُ، وَنُورَهُ، وَبَرَكَتَهُ، وَهُدَاهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِيهِ وَشَرِّ مَا بَعْدَهُ",n:["مرة","once"],src:"89",by:"أبو داود",g:"حسّن إسناده شعيب وعبد القادر الأرناؤوط"},{id:"fath_e",bk:"h",kinds:[1],min:8,ar:"أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ رَبِّ الْعَالَمِينَ، اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَ هَذِهِ اللَّيْلَةِ: فَتْحَهَا، وَنَصْرَهَا، وَنُورَهَا، وَبَرَكَتَهَا، وَهُدَاهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِيهَا وَشَرِّ مَا بَعْدَهَا",n:["مرة","once"],src:"89",by:"أبو داود",g:"حسّن إسناده شعيب وعبد القادر الأرناؤوط"},{id:"fitra_m",bk:"h",kinds:[0],min:4,ar:"أَصْبَحْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ ﷺ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ، حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ",n:["مرة","once"],src:"90",by:"أحمد وابن السني",g:"صححه الألباني"},{id:"fitra_e",bk:"h",kinds:[1],min:4,ar:"أَمْسَيْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ ﷺ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ، حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ",n:["مرة","once"],src:"90",by:"أحمد وابن السني",g:"صححه الألباني"},{id:"tahlil10",bk:"h",kinds:[0,1],min:3,ar:"لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",n:["عشر مرات، أو مرة واحدة عند الكسل","10 times, or once if you feel tired"],src:"92",by:"النسائي",g:"صححه الألباني",c:10},{id:"tahlil100",bk:"h",kinds:[0],min:6,ar:"لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",n:["مئة مرة في اليوم (ابدأ بما تستطيع)","100 times a day (start with what you can)"],src:"93",by:"البخاري ومسلم",c:100,f:["«كَانَتْ لَهُ عَدْلَ عَشْرِ رِقَابٍ، وَكُتِبَتْ لَهُ مِائَةُ حَسَنَةٍ، وَمُحِيَتْ عَنْهُ مِائَةُ سَيِّئَةٍ، وَكَانَتْ لَهُ حِرْزًا مِنَ الشَّيْطَانِ يَوْمَهُ ذَلِكَ حَتَّى يُمْسِيَ».","It is like freeing ten slaves; a hundred good deeds are written for him, a hundred bad deeds are wiped away, and he is protected from Satan that day until the evening."]},{id:"adad",bk:"h",kinds:[0],min:5,ar:"سُبْحَانَ اللَّهِ وَبِحَمْدِهِ: عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ",n:["ثلاث مرات في الصباح","3 times in the morning"],src:"94",by:"مسلم",c:3},{id:"ilman",bk:"h",kinds:[0],min:4,ar:"اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا",n:["في الصباح","in the morning"],src:"95",by:"ابن ماجه وابن السني",g:"حسّن إسناده شعيب وعبد القادر الأرناؤوط"},{id:"istighfar",bk:"h",kinds:[0,9],min:3,ar:"أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ",w:["في اليوم","During the day"],n:["مئة مرة في اليوم (ابدأ بما تستطيع)","100 times a day (start with what you can)"],src:"96",by:"البخاري ومسلم",c:100},{id:"salawat",bk:"h",kinds:[0,1],min:1,ar:"اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ",n:["عشر مرات","10 times"],src:"98",c:10}]
const ADEN={asbahna:"O Allah, it is by Your grace that we reach the morning and the evening, by You that we live and die, and to You we will all be raised again.",amsayna:"O Allah, it is by Your grace that we reach the evening and the morning, by You that we live and die, and to You is our final return.",bismillah3:"In the name of Allah, whose name protects from all harm, so that nothing on earth or in the sky can hurt; He hears everything and knows everything.",kalimat:"I take shelter in Allah’s perfect words from the harm of everything He has created.",subhan100:"Glory and praise be to Allah.",sayyid:"O Allah, You are my Lord; there is no god but You. You created me and I am Your servant. I hold to my promise to You as well as I can. I seek Your protection from the wrong I have done. I admit all the blessings You have given me, and I admit my sins, so forgive me, for no one forgives sins except You.",fatir:"O Allah, who knows what is hidden and what is seen, Creator of the heavens and the earth, Lord and Owner of all things: I declare that there is no god but You. Protect me from the evil within myself, from Satan’s evil and his call to worship others besides You, and from doing wrong to myself or bringing it upon a Muslim.",tasbih333:"Glory be to Allah (33 times), all praise is for Allah (33 times), Allah is the Greatest (34 times).",ainni:"O Allah, help me to remember You, to thank You, and to worship You in the best way.",wake:"All praise is for Allah, who gave us life again after taking our souls in sleep; and to Him we will all return on the Day of Resurrection.",ahya:"With Your name, O Allah, I live and I die.",wadaatu:"With Your name, my Lord, I lie down, and with Your help I will rise. If You take my soul while I sleep, have mercy on it; and if You return it to me, protect it as You protect Your righteous servants.",qini:"O Allah, save me from Your punishment on the Day You bring Your servants back to life.",atamana:"All praise is for Allah, who fed us, gave us drink, gave us all we need and gave us a home; for how many people have no one to look after them and nowhere to live!",khuruj:"In the name of Allah. I rely on Allah, and nothing can be done, and no one has strength, except with Allah’s help.",dukhul:"O Allah, I ask You for good when I come in and good when I go out. In the name of Allah we come in, in the name of Allah we go out, and on Allah, our Lord, we rely.",masjidin:"O Allah, open the doors of Your mercy for me.",masjidout:"O Allah, I ask You to give me from Your generosity.",akl:"All praise is for Allah, who fed me this and provided it for me, with no power or strength of my own.",mulk_m:"We have entered the morning, and this morning all the kingdom belongs to Allah. All praise is for Allah. There is no god but Allah alone, with no partner; His is the kingdom and His is the praise, and He has power over everything. My Lord, I ask You for the good of this day and of what comes after it, and I seek Your protection from the evil of this day and of what comes after it. My Lord, I seek Your protection from laziness and from the hardships of old age. My Lord, I seek Your protection from punishment in the Fire and punishment in the grave.",mulk_e:"We have entered the evening, and this evening all the kingdom belongs to Allah. All praise is for Allah. There is no god but Allah alone, with no partner; His is the kingdom and His is the praise, and He has power over everything. My Lord, I ask You for the good of this night and of what comes after it, and I seek Your protection from the evil of this night and of what comes after it. My Lord, I seek Your protection from laziness and from the hardships of old age. My Lord, I seek Your protection from punishment in the Fire and punishment in the grave.",ushhid_m:"O Allah, this morning I call on You, the angels who carry Your Throne, all Your angels and all of Your creation to witness that You are Allah: there is no god but You alone, with no partner, and that Muhammad is Your servant and Messenger.",ushhid_e:"O Allah, this evening I call on You, the angels who carry Your Throne, all Your angels and all of Your creation to witness that You are Allah: there is no god but You alone, with no partner, and that Muhammad is Your servant and Messenger.",ma_m:"O Allah, every blessing that I or any of Your creation have this morning comes from You alone, with no partner; so all praise and all thanks are Yours.",ma_e:"O Allah, every blessing that I or any of Your creation have this evening comes from You alone, with no partner; so all praise and all thanks are Yours.",afini:"O Allah, keep my body healthy. O Allah, keep my hearing healthy. O Allah, keep my sight healthy. There is no god but You. O Allah, I seek Your protection from disbelief and from poverty, and I seek Your protection from the punishment of the grave. There is no god but You.",hasbi:"Allah is enough for me; there is no god but Him. I put my trust in Him, and He is the Lord of the Mighty Throne.",afw:"O Allah, I ask You for forgiveness and well-being in this world and the next. O Allah, I ask You for forgiveness and well-being in my religion, my daily life, my family and my wealth. O Allah, cover my faults and calm my fears. O Allah, guard me from in front of me and behind me, from my right and my left, and from above me; and I seek protection in Your greatness from being harmed unexpectedly from beneath me.",raditu:"I am pleased with Allah as my Lord, with Islam as my religion, and with Muhammad ﷺ as my Prophet.",hayy:"O Ever-Living, O Sustainer of all, through Your mercy I ask for help: set all my affairs right, and do not leave me to myself even for the blink of an eye.",fath_m:"We have entered the morning, and all the kingdom belongs to Allah, Lord of the worlds. O Allah, I ask You for the good of this day: its opportunities, its success, its light, its blessing and its guidance; and I seek Your protection from the evil in it and the evil after it.",fath_e:"We have entered the evening, and all the kingdom belongs to Allah, Lord of the worlds. O Allah, I ask You for the good of this night: its opportunities, its success, its light, its blessing and its guidance; and I seek Your protection from the evil in it and the evil after it.",fitra_m:"This morning we are upon the natural way of Islam, the word of sincere faith, the religion of our Prophet Muhammad ﷺ, and the way of our father Ibrahim, who turned to Allah alone as a Muslim and never worshipped others besides Him.",fitra_e:"This evening we are upon the natural way of Islam, the word of sincere faith, the religion of our Prophet Muhammad ﷺ, and the way of our father Ibrahim, who turned to Allah alone as a Muslim and never worshipped others besides Him.",tahlil10:"There is no god but Allah alone, with no partner. His is the kingdom and His is the praise, and He has power over everything.",tahlil100:"There is no god but Allah alone, with no partner. His is the kingdom and His is the praise, and He has power over everything.",adad:"Glory and praise be to Allah, as many times as the number of His creation, as much as pleases Him, as heavy as the weight of His Throne, and as endless as the ink of His words.",ilman:"O Allah, I ask You for knowledge that benefits, provision that is good, and deeds that are accepted.",istighfar:"I ask Allah to forgive me, and I turn back to Him in repentance.",salawat:"O Allah, send Your blessings and peace upon our Prophet Muhammad."}
const ADTR={asbahna:"Allahumma bika asbahna, wa bika amsayna, wa bika nahya, wa bika namutu, wa ilaykan-nushur.",amsayna:"Allahumma bika amsayna, wa bika asbahna, wa bika nahya, wa bika namutu, wa ilaykal-masir.",bismillah3:"Bismillahil-ladhi la yadurru ma'as-mihi shay'un fil-ardi wa la fis-sama'i, wa huwas-Sami'ul-'Alim.",kalimat:"A'udhu bi-kalimatillahit-tammati min sharri ma khalaq.",subhan100:"Subhanallahi wa bihamdih.",sayyid:"Allahumma anta Rabbi, la ilaha illa ant, khalaqtani wa ana 'abduk, wa ana 'ala 'ahdika wa wa'dika mastata't, a'udhu bika min sharri ma sana't, abu'u laka bi-ni'matika 'alayy, wa abu'u bi-dhanbi, faghfir li, fa-innahu la yaghfirudh-dhunuba illa ant.",fatir:"Allahumma 'alimal-ghaybi wash-shahadah, fatiras-samawati wal-ard, Rabba kulli shay'in wa malikah, ash-hadu an la ilaha illa ant, a'udhu bika min sharri nafsi, wa min sharrish-shaytani wa shirkih, wa an aqtarifa 'ala nafsi su'an aw ajurrahu ila muslim.",tasbih333:"Subhanallah (33), Alhamdulillah (33), Allahu akbar (34).",ainni:"Allahumma a'inni 'ala dhikrika wa shukrika wa husni 'ibadatik.",wake:"Alhamdu lillahil-ladhi ahyana ba'da ma amatana wa ilayhin-nushur.",ahya:"Bismika Allahumma ahya wa amut.",wadaatu:"Bismika Rabbi wada'tu janbi, wa bika arfa'uh, in amsakta nafsi farhamha, wa in arsaltaha fahfazha bima tahfazu bihi 'ibadakas-salihin.",qini:"Allahumma qini 'adhabaka yawma tab'athu 'ibadak.",atamana:"Alhamdu lillahil-ladhi at'amana wa saqana wa kafana wa awana, fa-kam mimman la kafiya lahu wa la mu'wi.",khuruj:"Bismillah, tawakkaltu 'alallah, wa la hawla wa la quwwata illa billah.",dukhul:"Allahumma inni as'aluka khayral-mawlaji wa khayral-makhraj, bismillahi walajna, wa bismillahi kharajna, wa 'alallahi Rabbina tawakkalna.",masjidin:"Allahummaf-tah li abwaba rahmatik.",masjidout:"Allahumma inni as'aluka min fadlik.",akl:"Alhamdu lillahil-ladhi at'amani hadha wa razaqanihi min ghayri hawlin minni wa la quwwah.",mulk_m:"Asbahna wa asbahal-mulku lillah, walhamdu lillah, la ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu wa huwa 'ala kulli shay'in qadir. Rabbi as'aluka khayra ma fi hadhal-yawmi wa khayra ma ba'dah, wa a'udhu bika min sharri ma fi hadhal-yawmi wa sharri ma ba'dah. Rabbi a'udhu bika minal-kasali wa su'il-kibar. Rabbi a'udhu bika min 'adhabin fin-nari wa 'adhabin fil-qabr.",mulk_e:"Amsayna wa amsal-mulku lillah, walhamdu lillah, la ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu wa huwa 'ala kulli shay'in qadir. Rabbi as'aluka khayra ma fi hadhihil-laylati wa khayra ma ba'daha, wa a'udhu bika min sharri ma fi hadhihil-laylati wa sharri ma ba'daha. Rabbi a'udhu bika minal-kasali wa su'il-kibar. Rabbi a'udhu bika min 'adhabin fin-nari wa 'adhabin fil-qabr.",ushhid_m:"Allahumma inni asbahtu ush-hiduka, wa ush-hidu hamalata 'arshik, wa mala'ikatak, wa jami'a khalqik, annaka antallahu la ilaha illa anta wahdaka la sharika lak, wa anna Muhammadan 'abduka wa rasuluk.",ushhid_e:"Allahumma inni amsaytu ush-hiduka, wa ush-hidu hamalata 'arshik, wa mala'ikatak, wa jami'a khalqik, annaka antallahu la ilaha illa anta wahdaka la sharika lak, wa anna Muhammadan 'abduka wa rasuluk.",ma_m:"Allahumma ma asbaha bi min ni'matin aw bi-ahadin min khalqik, faminka wahdaka la sharika lak, falakal-hamdu wa lakash-shukr.",ma_e:"Allahumma ma amsa bi min ni'matin aw bi-ahadin min khalqik, faminka wahdaka la sharika lak, falakal-hamdu wa lakash-shukr.",afini:"Allahumma 'afini fi badani, Allahumma 'afini fi sam'i, Allahumma 'afini fi basari, la ilaha illa ant. Allahumma inni a'udhu bika minal-kufri wal-faqr, wa a'udhu bika min 'adhabil-qabr, la ilaha illa ant.",hasbi:"Hasbiyallahu la ilaha illa huwa, 'alayhi tawakkaltu, wa huwa Rabbul-'arshil-'azim.",afw:"Allahumma inni as'alukal-'afwa wal-'afiyata fid-dunya wal-akhirah. Allahumma inni as'alukal-'afwa wal-'afiyata fi dini wa dunyaya wa ahli wa mali. Allahummastur 'awrati, wa amin raw'ati. Allahummah-fazni min bayni yadayya, wa min khalfi, wa 'an yamini, wa 'an shimali, wa min fawqi, wa a'udhu bi-'azamatika an ughtala min tahti.",raditu:"Raditu billahi Rabba, wa bil-Islami dina, wa bi-Muhammadin sallallahu 'alayhi wa sallama nabiyya.",hayy:"Ya Hayyu ya Qayyum, bi-rahmatika astaghith, aslih li sha'ni kullah, wa la takilni ila nafsi tarfata 'ayn.",fath_m:"Asbahna wa asbahal-mulku lillahi Rabbil-'alamin. Allahumma inni as'aluka khayra hadhal-yawm: fat-hahu, wa nasrahu, wa nurahu, wa barakatahu, wa hudahu, wa a'udhu bika min sharri ma fihi wa sharri ma ba'dah.",fath_e:"Amsayna wa amsal-mulku lillahi Rabbil-'alamin. Allahumma inni as'aluka khayra hadhihil-laylah: fat-haha, wa nasraha, wa nuraha, wa barakataha, wa hudaha, wa a'udhu bika min sharri ma fiha wa sharri ma ba'daha.",fitra_m:"Asbahna 'ala fitratil-Islam, wa 'ala kalimatil-ikhlas, wa 'ala dini nabiyyina Muhammadin sallallahu 'alayhi wa sallam, wa 'ala millati abina Ibrahima hanifan musliman wa ma kana minal-mushrikin.",fitra_e:"Amsayna 'ala fitratil-Islam, wa 'ala kalimatil-ikhlas, wa 'ala dini nabiyyina Muhammadin sallallahu 'alayhi wa sallam, wa 'ala millati abina Ibrahima hanifan musliman wa ma kana minal-mushrikin.",tahlil10:"La ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu, wa huwa 'ala kulli shay'in qadir.",tahlil100:"La ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu, wa huwa 'ala kulli shay'in qadir.",adad:"Subhanallahi wa bihamdihi, 'adada khalqihi, wa rida nafsihi, wa zinata 'arshihi, wa midada kalimatih.",ilman:"Allahumma inni as'aluka 'ilman nafi'a, wa rizqan tayyiba, wa 'amalan mutaqabbala.",istighfar:"Astaghfirullaha wa atubu ilayh.",salawat:"Allahumma salli wa sallim 'ala nabiyyina Muhammad."}
const ADK_SEC=[[0,"صباحًا","Morning"],[1,"مساءً","Evening"],[2,"بعد الصلاة","After prayer"],[3,"عند النوم والاستيقاظ","Sleep & waking"],[9,"خلال اليوم","Through the day"],[10,"★ المفضلة","★ Favourites"]]
Object.assign(T,{tsbTab:["المسبحة","Tasbih"],srchAd:["ابحث في الأذكار","Search adhkar"],noRes:["لا نتائج. جرّب كلمة أخرى.","No results. Try another word."],favEmpty:["اضغط ★ على أي ذكر ليظهر هنا.","Tap ★ on any dhikr to keep it here."],wirdNow:["وردك الآن","Your wird now"],wirdM:["أذكار الصباح","Morning adhkar"],wirdE:["أذكار المساء","Evening adhkar"],wirdGo:["ابدأ","Start"],wirdDone:["أتممتَه اليوم","Done today"],srcL:["الأذكار للنووي","Al-Adhkar, al-Nawawi"],srcH:["حصن المسلم","Hisn al-Muslim"],srcNo:["رقم","no."],dhikrOf:["الذكر {n} من {t}","Dhikr {n} of {t}"],once:["مرة واحدة","Once"],times:["{n} مرات","{n} times"],tapRead:["اضغط بعد أن تقرأ","Tap after reading"],tsbToday:["اليوم","Today"],tsbRounds:["الدورات","Rounds"],tsbOf:["من {n}","of {n}"],tsbOpen:["مفتوح","Open"],tsbUndo:["تراجع","Undo"],tsbReset:["تصفير","Reset"],tsbWake:["إبقاء الشاشة مضاءة","Keep screen on"],tsbRound:["أتممتَ دورة، بارك الله فيك","Round complete, barakAllahu feek"],tsbTap:["اضغط لتسبّح","Tap to count"],tsbNote:["يُحفظ العدّ على هذا الجهاز.","Counts are kept on this device."]})
const FAV=(()=>{try{return new Set(JSON.parse(localStorage.getItem("hiraa-wsq-fav")||"[]"))}catch(e){return new Set}})()
const favSave=()=>{try{localStorage.setItem("hiraa-wsq-fav",JSON.stringify([...FAV]))}catch(e){}}
let ADQS=""
const lat=x=>String(x==null?"":x).replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d))
const nrm=x=>String(x||"").replace(/[\u064B-\u065F\u0670\u0640]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").toLowerCase()
const TSBP=[["سُبْحَانَ اللَّهِ","SubhanAllah"],["الْحَمْدُ لِلَّهِ","Alhamdulillah"],["اللَّهُ أَكْبَرُ","Allahu akbar"],["لَا إِلَهَ إِلَّا اللَّهُ","La ilaha illa Allah"],["أَسْتَغْفِرُ اللَّهَ","Astaghfirullah"],["سُبْحَانَ اللَّهِ وَبِحَمْدِهِ","SubhanAllahi wa bihamdih"],["لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ","La hawla wa la quwwata illa billah"],["اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ","Salawat upon the Prophet ﷺ"]]
const TSBG=[33,99,100,1e3,0]
let TS=null,TSWAKE=null
const tsbKey=()=>"hiraa-wsq-tsb-"+UID
function tsbLoad(){if(TS&&TS.u===UID)return TS
let o={}
try{o=JSON.parse(localStorage.getItem(tsbKey())||"{}")}catch(e){}TS={u:UID,p:+o.p||0,goal:o.goal==null?33:+o.goal,cnt:o.cnt||{},days:o.days||{},rnd:o.rnd||{},vib:o.vib!==0}
return TS}function tsbSave(){try{const k=dayKey(0),keep=Object.keys(TS.days).sort().slice(-30)
const d={}
keep.forEach(x=>d[x]=TS.days[x])
TS.days=d
localStorage.setItem(tsbKey(),JSON.stringify({p:TS.p,goal:TS.goal,cnt:TS.cnt,days:TS.days,rnd:TS.rnd,vib:TS.vib?1:0}))}catch(e){}}const SVGC=(n,goal)=>{const r=96,C2=2*Math.PI*r,f=goal?Math.min(1,n/goal):0
return`<svg class="tsb-svg" viewBox="0 0 220 220" aria-hidden="true"><circle cx="110" cy="110" r="${r}" class="bg"/><circle cx="110" cy="110" r="${r}" class="fg" stroke-dasharray="${C2.toFixed(1)}" stroke-dashoffset="${(C2*(1-f)).toFixed(1)}"/></svg>`}
function viewTsb(){const ts=tsbLoad(),ln=L(),k=dayKey(0),n=ts.cnt[ts.p]||0
const dig=v=>String(v)
return`<section class="wsq-card tsb"><div class="tsb-chips" role="tablist">${TSBP.map((x,i)=>`<button class="tsb-chip${ts.p===i?" on":""}" data-act="tsbPick" data-v="${i}" aria-pressed="${ts.p===i}">${x[ln]}</button>`).join("")}</div>\n   <div class="tsb-stage" data-act="tsbTap"><p class="tsb-txt" id="tsbTxt" lang="ar" dir="rtl">${TSBP[ts.p][0]}</p>\n   <button class="tsb-btn" id="tsbBtn" data-act="tsbTap" aria-label="${t("tsbTap")}">${SVGC(n,ts.goal)}<b id="tsbN">${dig(n)}</b><small id="tsbG">${ts.goal?t("tsbOf").replace("{n}",dig(ts.goal)):t("tsbOpen")}</small></button>\n   <p class="tsb-st"><span>${t("tsbToday")}: <b id="tsbD">${dig(ts.days[k]||0)}</b></span><span>${t("tsbRounds")}: <b id="tsbR">${dig(ts.rnd[k]||0)}</b></span></p></div>\n   <div class="tsb-goals">${TSBG.map(g=>`<button class="tsb-chip sm${ts.goal===g?" on":""}" data-act="tsbGoal" data-v="${g}" aria-pressed="${ts.goal===g}">${g?dig(g):t("tsbOpen")}</button>`).join("")}</div>\n   <div class="tsb-ctl"><button class="tsb-c" data-act="tsbUndo">↩ ${t("tsbUndo")}</button><button class="tsb-c" data-act="tsbReset">⟲ ${t("tsbReset")}</button><button class="tsb-c${ts.vib?" on":""}" data-act="tsbVib" aria-pressed="${ts.vib}">${ts.vib?"📳":"🔇"} ${L()?"Vibration":"الاهتزاز"}</button>${navigator.wakeLock?`<button class="tsb-c${TSWAKE?" on":""}" data-act="tsbWake" aria-pressed="${!!TSWAKE}">☀ ${t("tsbWake")}</button>`:""}</div>\n   <div class="tsb-week" aria-label="${ln?"Last 7 days":"آخر 7 أيام"}">${tsbWeek(ts)}</div>\n   <p class="wsq-hint">${t("tsbNote")}</p></section>`}function tsbWeek(ts){const days=[]
for(let o=-6;o<=0;o++)days.push(dayKey(o))
const v=days.map(k=>ts.days[k]||0),mx=Math.max(1,...v)
const nmD=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],ar=["أحد","اثنين","ثلاثاء","أربعاء","خميس","جمعة","سبت"]
return days.map((k,i)=>{const d=new Date(k+"T12:00:00")
return`<div class="tsb-bar${i===6?" now":""}"><b>${v[i]||""}</b><i style="height:${Math.max(4,Math.round(v[i]/mx*54))}px"></i><small>${(L()?nmD:ar)[d.getDay()]}</small></div>`}).join("")}function tsbPaint(){const ts=tsbLoad(),ln=L(),k=dayKey(0),n=ts.cnt[ts.p]||0
const dig=v=>String(v)
const q=id=>document.getElementById(id)
if(!q("tsbN"))return
q("tsbN").textContent=dig(n)
q("tsbD").textContent=dig(ts.days[k]||0)
q("tsbR").textContent=dig(ts.rnd[k]||0)
const sv=document.querySelector("#tsbBtn .tsb-svg")
if(sv)sv.outerHTML=SVGC(n,ts.goal)}function tsbAct(a,b){const ts=tsbLoad(),k=dayKey(0)
if(a==="tsbPick"){ts.p=+b.dataset.v
tsbSave()
rerender()
return true}if(a==="tsbGoal"){ts.goal=+b.dataset.v
ts.cnt[ts.p]=0
tsbSave()
rerender()
return true}if(a==="tsbTap"){let n=(ts.cnt[ts.p]||0)+1
ts.days[k]=(ts.days[k]||0)+1
let rd=false
if(ts.goal&&n>=ts.goal){ts.rnd[k]=(ts.rnd[k]||0)+1
n=0
rd=true}ts.cnt[ts.p]=n
tsbSave()
try{if(ts.vib&&navigator.vibrate)navigator.vibrate(rd?[60,50,120]:14)}catch(e){}tsbPaint()
if(rd)toast(t("tsbRound"))
return true}if(a==="tsbUndo"){const n=ts.cnt[ts.p]||0
if(n>0){ts.cnt[ts.p]=n-1
ts.days[k]=Math.max(0,(ts.days[k]||0)-1)
tsbSave()
tsbPaint()}return true}if(a==="tsbReset"){const n=ts.cnt[ts.p]||0
ts.days[k]=Math.max(0,(ts.days[k]||0)-n)
ts.cnt[ts.p]=0
tsbSave()
tsbPaint()
return true}if(a==="tsbVib"){ts.vib=!ts.vib
tsbSave()
rerender()
return true}if(a==="tsbWake"){if(TSWAKE){try{TSWAKE.release()}catch(e){}TSWAKE=null
rerender()
return true}try{navigator.wakeLock.request("screen").then(w=>{TSWAKE=w
w.addEventListener("release",()=>{TSWAKE=null})
if(TAB==="tsb")rerender()}).catch(()=>{})}catch(e){}return true}return false}function wirdKind(hh){let k=hh>=15||hh<4?1:0,night=hh>=20||hh<4,late=hh<4
try{const td=ptDay(0),n=Date.now()
if(isFinite(td[0])&&isFinite(td[3])&&isFinite(td[5])){k=n>=td[3]||n<td[0]?1:0
night=n>=td[5]||n<td[0]
late=n<td[0]}}catch(e){}if(k&&night){const d=S.days[dayKey(0)]
if(late||d&&d.a&&d.a[1])return 3}return k}function wirdCard(){const g=grade(),ln=L(),hh=(new Date).getHours(),kd=wirdKind(hh)
const list=ADK.filter(x=>x.kinds.includes(kd)&&(!g||x.min<=g))
const core=kd<2&&!ADFULL[kd]?list.filter(x=>x.core):[],vis=core.length>=3?core:list
if(!vis.length)return""
const dn=vis.filter(x=>(ADCNT[x.id+"@"+kd]||0)>=adTot(x)).length,d=S.days[dayKey(0)],fin=d&&d.a&&d.a[kd]
if(fin)return`<section class="wsq-card wsq-okl">✓ ${AD[kd][ln]}: ${t("wirdDone")}</section>`
return`<section class="wsq-card wsq-wird"><div><small>${t("wirdNow")}</small><h2>${AD[kd][ln]}</h2><div class="wsq-bar"><i style="width:${Math.round(dn/vis.length*100)}%"></i></div><small>${fin?"✓ "+t("wirdDone"):t("adOf").replace("{n}",dn).replace("{t}",vis.length)}</small></div><button class="wsq-btn gold" data-act="wirdGo" data-v="${kd}">${t("wirdGo")} ${ln?"→":"←"}</button></section>`}const ADQ={},ADQE={},ADQT={}
const ADCNT=(()=>{try{const o=JSON.parse(localStorage.getItem("hiraa-wsq-cnt")||"{}")
return o.d===dayKey(0)?o.c:{}}catch(e){return{}}})()
const ADHIDE=new Set
const adMem=id=>!!(S.goal.adm&&S.goal.adm[id]&&S.goal.adm[id].v)
function cntSave(){try{localStorage.setItem("hiraa-wsq-cnt",JSON.stringify({d:dayKey(0),c:ADCNT}))}catch(e){}}const TSB=[["سُبْحَانَ اللَّهِ","SubhanAllah"],["الْحَمْدُ لِلَّهِ","Alhamdulillah"],["اللَّهُ أَكْبَرُ","Allahu akbar"]]
const ck=x=>x.id+"@"+ADKIND
const adTot=x=>x.c?(Array.isArray(x.c)?x.c:[x.c]).reduce((a,b)=>a+b,0):1
const adDone=x=>(ADCNT[ck(x)]||0)>=adTot(x)
function cntHtml(x){const ln=L()
if(!x.c){const dn=adDone(x)
return`<div class="wsq-cntw"><button class="wsq-cnt1${dn?" done":""}" data-act="cnt" data-v="${x.id}" aria-pressed="${dn}">${dn?"✓ "+t("adRead"):"○ "+t("adReadQ")}</button></div>`}const n=ADCNT[ck(x)]||0,segs=Array.isArray(x.c)?x.c:[x.c],tot=segs.reduce((a,b)=>a+b,0),done=n>=tot
let lab="",cur=n,goal=tot
if(segs.length>1&&!done){let acc=0
for(let i=0;i<segs.length;i++){if(n<acc+segs[i]){lab=TSB[i][ln]
cur=n-acc
goal=segs[i]
break}acc+=segs[i]}}return`<div class="wsq-cntw"><button class="wsq-cnt${done?" done":""}" data-act="cnt" data-v="${x.id}" aria-label="${t("cntTap")}">${done?"✓ "+t("cntDone"):`${lab?`<span class="wsq-cntl">${lab}</span>`:""}<b>${cur}</b><small>/ ${goal}</small>`}</button>${n?`<button class="wsq-cntr" data-act="cntR" data-v="${x.id}">${t("cntReset")}</button>`:`<small class="wsq-cnth">${t("cntTap")}</small>`}</div>`}let ADTRON=(()=>{try{return localStorage.getItem("hiraa-wsq-tr")==="1"}catch(e){return false}})()
let ADKIND=0
async function loadAdQ(){const need=[]
ADK.forEach(x=>(x.q||[]).forEach(r=>{const k=r.join(":")
if(!ADQ[k])need.push(r)}))
for(const[sn,a1,a2]of need){try{const r=await C.sb.from("quran_ayahs").select("ayah,text_ar,text_en,text_tr").eq("surah",sn).gte("ayah",a1).lte("ayah",a2).order("ayah")
if(!r.error&&r.data&&r.data.length)ADQ[sn+":"+a1+":"+a2]=r.data.map(x=>x.text_ar).join(" ")
ADQE[sn+":"+a1+":"+a2]=r.data.map(x=>x.text_en||"").join(" ").trim()
ADQT[sn+":"+a1+":"+a2]=r.data.map(x=>x.text_tr||"").join(" ").trim()}catch(e){}}}function adSearchHtml(){const g=grade(),q=nrm(ADQS.trim())
if(!q)return""
const res=ADK.filter(x=>(!g||x.min<=g)&&nrm([x.ar,x.n&&x.n[0],x.n&&x.n[1],x.w&&x.w[0],x.cap&&x.cap[0],ADEN[x.id],x.q?rdTxt(x):""].join(" ")).includes(q))
return`<section class="wsq-card">${res.length?res.map(adCard).join(""):`<p class="wsq-hint">${t("noRes")}</p>`}</section>`}function adCard(x){const ln=L()
const hid=ADHIDE.has(x.id),mem=adMem(x.id)
const body=x.q?x.q.map(r=>{const k=r.join(":")
const tx=ADQ[k]
const te=ln?ADQE[k]:"",tt=ln&&ADTRON?ADQT[k]:""
return`<div class="wsq-adq"><span class="wsq-q">${tx?esc(tx):"…"}</span>${tt?`<p class="wsq-adtr" lang="ar-Latn" dir="ltr">${esc(tt)}</p>`:""}${te?`<p class="wsq-aden" lang="en" dir="ltr">${esc(te)}</p>`:""}<small>${nm(r[0])}${r[1]===r[2]?" · "+r[1]:" · "+r[1]+"–"+r[2]}</small></div>`}).join(""):`<p class="wsq-adt">${esc(x.ar)}</p>${ln&&ADTRON&&ADTR[x.id]?`<p class="wsq-adtr" lang="ar-Latn" dir="ltr">${esc(ADTR[x.id])}</p>`:""}${ln&&ADEN[x.id]?`<p class="wsq-aden" lang="en" dir="ltr">${esc(ADEN[x.id])}</p>`:""}`
const ttl=x.w&&x.w[ln]||x.cap&&x.cap[ln]||""
const meta=`${esc(x.n[ln])}${x.note&&x.note[ln]?" — "+esc(x.note[ln]):""}`
const fz=x.f?`<p class="wsq-adf"><b>${t("fadl")}</b> ${esc(lat(x.f[ln]||x.f[0]))}</p>`:""
const cn=x.kinds.some(k=>k<4)||x.c?cntHtml(x):""
const rec=x.q&&x.q.length===1?`<div class="wsq-rec"><button class="wsq-recbtn" data-rec="${x.q[0].join(":")}">▶ ${t("reciteH")}</button></div>`:""
const mb=`<div class="wsq-admem"><button class="wsq-chip${hid?" on":""}" data-act="adHide" data-v="${x.id}" aria-pressed="${hid}">${hid?t("adShowTxt"):t("adTest")}</button><button class="wsq-chip${mem?" on":""}" data-act="adMem" data-v="${x.id}" aria-pressed="${mem}">${mem?"✓ "+t("adMemd"):t("adMemQ")}</button></div>`
const fv=FAV.has(x.id)
return`<article class="wsq-adc${mem?" mem":""}"><button class="wsq-fav${fv?" on":""}" data-act="adFav" data-v="${x.id}" aria-pressed="${fv}" aria-label="${ln?"Favourite":"المفضلة"}">${fv?"★":"☆"}</button>${ttl?`<h4>${esc(ttl)}</h4>`:""}<div class="wsq-adbody${hid?" hid":""}"${hid?` data-act="adPeek" data-v="${x.id}" title="${t("adPeek")}"`:""}>${body}</div>${hid?`<p class="wsq-hint">${t("adPeek")}</p>`:""}<p class="wsq-adm">${meta}</p>${fz}${cn}${rec}${mb}</article>`}const ADFULL={}
const ADORD=["kursi_me","qul3","mulk_m","mulk_e","asbahna","amsayna","sayyid","ushhid_m","ushhid_e","ma_m","ma_e","afini","hasbi","afw","fatir","bismillah3","raditu","hayy","fath_m","fath_e","fitra_m","fitra_e","subhan100","tahlil10","tahlil100","adad","ilman","istighfar","kalimat","salawat"]
function adOrdered(){const l=adNow()
if(ADKIND<2)l.sort((p,q)=>{const i=ADORD.indexOf(p.id),j=ADORD.indexOf(q.id)
return(i<0?99:i)-(j<0?99:j)})
return l}function adNow(){const g=grade()
return ADK.filter(x=>(ADKIND===10?FAV.has(x.id):x.kinds.includes(ADKIND))&&(!g||x.min<=g))}function adVisible(now){if(ADKIND>1||ADFULL[ADKIND])return now
const c=now.filter(x=>x.core)
return c.length>=3?c:now}function adRingHtml(vis){const n=vis.filter(adDone).length,tot=vis.length,r=22,C2=2*Math.PI*r,off=C2*(1-n/tot),full=n>=tot
return`<div class="wsq-ring${full?" full":""}" id="wsqRing" role="status"><svg viewBox="0 0 56 56" width="56" height="56" aria-hidden="true"><circle cx="28" cy="28" r="${r}" class="bg"/><circle cx="28" cy="28" r="${r}" class="fg" stroke-dasharray="${C2.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/></svg><div><b>${t("adOf").replace("{n}",n).replace("{t}",tot)}</b><small>${full?t("adAllDone"):t("adRingHint")}</small></div></div>`}function adRing(){const el=document.getElementById("wsqRing")
if(!el||TAB!=="adhkar")return
const ord=adVisible(adNow())
el.outerHTML=adRingHtml(ord)
if(ADKIND<4&&ord.length&&ord.every(adDone)){const k=dayKey(0),d=S.days[k]
if(!(d&&d.a&&d.a[ADKIND])){setAdhkar(k,ADKIND,1)
toast(t("adAutoDone"))
const bt=document.querySelector('[data-act=ad][data-i="'+ADKIND+'"]')
if(bt){bt.setAttribute("aria-pressed","true")
bt.textContent="✓ "+t("adhkarDone")}}}}let RD=null
const rdCan=()=>true
function rdTxt(x){if(x.q)return x.q.map(r=>ADQ[r.join(":")]||"…").join(" ")
return x.ar}function arBody(x){const len=rdTxt(x).length,sz=len<90?"l1":len<230?"l2":"l3"
if(x.q&&x.q.length>1)return`<div class="rd-multi ${sz}">${x.q.map(r=>`<div class="rd-q1"><small>${nm(r[0])}</small><p class="rd-ar" lang="ar" dir="rtl">${esc(ADQ[r.join(":")]||"…")}</p></div>`).join("")}</div>`
return`<p class="rd-ar ${sz}" lang="ar" dir="rtl">${esc(rdTxt(x))}</p>`}const RDP=(()=>{let z=1,n=null
try{z=+localStorage.getItem("hiraa-wsq-rdz")||1
const v=localStorage.getItem("hiraa-wsq-rdn")
n=v==null?null:v==="1"}catch(e){}return{z,n}})()
const rdSavePrefs=()=>{try{localStorage.setItem("hiraa-wsq-rdz",String(RDP.z))
if(RDP.n!=null)localStorage.setItem("hiraa-wsq-rdn",RDP.n?"1":"0")}catch(e){}}
const rdNight=()=>RDP.n!=null?RDP.n:ADKIND===3&&((new Date).getHours()>=19||(new Date).getHours()<5)
function rdGo(d){if(!RD)return
const x=ADK.find(z=>z.id===RD.l[RD.i])
if(d>0){if(x&&!x.c){ADCNT[ck(x)]=1
cntSave()}if(RD.i<RD.l.length-1){RD.i++
rdRender()}else rdClose(true)}else if(RD.i>0){RD.i--
rdRender()}}function rdKey(e){if(!RD||e.ctrlKey||e.metaKey||e.altKey)return
const rtl=!L()
if(e.key==="Escape"){rdClose(false)
return}if(e.key==="ArrowLeft"){e.preventDefault()
rdGo(rtl?1:-1)
return}if(e.key==="ArrowRight"){e.preventDefault()
rdGo(rtl?-1:1)
return}if(e.key===" "||e.key==="Enter"){const b=document.querySelector(".wsq-read .rd-cnt")
if(b&&!(document.activeElement&&document.activeElement.tagName==="BUTTON"&&document.activeElement!==b)){e.preventDefault()
b.click()}}}document.addEventListener("keydown",rdKey)
function rdSwipe(el){let x0=null,y0=0
el.addEventListener("touchstart",e=>{const t0=e.touches[0]
x0=t0.clientX
y0=t0.clientY},{passive:true})
el.addEventListener("touchend",e=>{if(x0==null)return
const t0=e.changedTouches[0],dx=t0.clientX-x0,dy=t0.clientY-y0
x0=null
if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.6)rdGo((L()?dx<0:dx>0)?1:-1)},{passive:true})}function rdFit(el){const card=el.querySelector(".rd-card")
if(!card)return
const ar=[...card.querySelectorAll(".rd-ar")]
if(!ar.length)return
card.scrollTop=0
ar.forEach(a=>{a.style.fontSize=""})
let fs=(parseFloat(getComputedStyle(ar[0]).fontSize)||28)*RDP.z,g=0
ar.forEach(a=>{a.style.fontSize=fs+"px"})
while(card.scrollHeight>card.clientHeight+1&&fs>17&&g++<60){fs-=1
ar.forEach(a=>{a.style.fontSize=fs+"px"})}card.scrollTop=0}function rdRender(){if(!RD)return
let el=document.getElementById("wsqSheet")
if(!el||!el.classList.contains("wsq-read")){closeSheet()
el=document.createElement("div")
el.id="wsqSheet"
el.className="wsq-sheet wsq-read"
el.setAttribute("role","dialog")
el.setAttribute("aria-label",t("rdBtn"))
document.body.appendChild(el)
rdSwipe(el)}const ln=L(),n=RD.l.length,i=RD.i,x=ADK.find(z=>z.id===RD.l[i])
if(!x){rdClose(false)
return}const SECN={0:["أذكار الصباح","Morning adhkar"],1:["أذكار المساء","Evening adhkar"],2:["أذكار بعد الصلاة","After-prayer adhkar"],3:["النوم والاستيقاظ","Sleep & waking"],9:["أذكار خلال اليوم","Adhkar through the day"],10:["المفضلة","Favourites"]}
const ttl=x.w&&x.w[ln]||x.cap&&x.cap[ln]||(SECN[ADKIND]||SECN[9])[ln]
const tot=adTot(x),c=ADCNT[ck(x)]||0,rep=tot>1
const f=x.f?`<p class="rd-f"><b>${t("fadl")}</b> ${esc(lat(x.f[ln]||x.f[0]))}</p>`:""
const last=i===n-1
const segs=Array.isArray(x.c)?x.c:[x.c||1]
let sg={lab:"",cur:c,goal:tot}
if(segs.length>1&&c<tot){let acc=0
for(let k=0;k<segs.length;k++){if(c<acc+segs[k]){sg={lab:TSB[k][ln],cur:c-acc,goal:segs[k]}
break}acc+=segs[k]}}el.setAttribute("dir",ln?"ltr":"rtl")
el.classList.toggle("night",rdNight())
const dg=v=>String(v)
const rng=r=>`<bdi dir="rtl">${nm(r[0])} <span dir="ltr">${r[1]===r[2]?r[1]:r[1]+"–"+r[2]}</span></bdi>`
const src=x.q?x.q.length>1?"":x.q.map(rng).join(" · "):x.src?`${t(x.bk?"srcH":"srcL")} · ${t("srcNo")} <span dir="ltr">${lat(x.src)}</span>${x.by?" — "+esc(lat(x.by)):""}`:""
const fv=FAV.has(x.id)
const prog=segs.length>1||rep?Math.min(1,c/tot):c>=1?1:0
const R=46,CC=2*Math.PI*R
const circ=rep?`<button class="rd-cnt${c>=tot?" done":""}" data-act="rdC" aria-label="${t("rdTap")}"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="${R}" class="bg"/><circle cx="50" cy="50" r="${R}" class="fg" stroke-dasharray="${CC.toFixed(1)}" stroke-dashoffset="${(CC*(1-prog)).toFixed(1)}"/></svg>${c>=tot?"<b>✓</b>":`${sg.lab?`<span class="rd-sl">${sg.lab}</span>`:""}<b>${dg(sg.cur)}</b><small>${t("tsbOf").replace("{n}",dg(sg.goal))}</small>`}</button>`:`<button class="rd-cnt${c>=1?" done":""}" data-act="rdD" aria-label="${t("tapRead")}"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="${R}" class="bg"/><circle cx="50" cy="50" r="${R}" class="fg" stroke-dasharray="${CC.toFixed(1)}" stroke-dashoffset="${(CC*(1-(c>=1?1:0))).toFixed(1)}"/></svg><b>✓</b></button>`
el.innerHTML=`<div class="rd-box"><div class="rd-top"><button class="rd-x" data-act="rdX" aria-label="${t("rdClose")}">✕</button><h3 class="rd-t">${esc(ttl)}</h3><button class="rd-fv${fv?" on":""}" data-act="adFav" data-v="${x.id}" aria-pressed="${fv}" aria-label="${ln?"Favourite":"المفضلة"}">${fv?"★":"☆"}</button></div>\n   <div class="rd-segs" aria-hidden="true">${RD.l.map((_,k)=>`<i class="${k<i?"d":k===i?"c":""}"></i>`).join("")}</div>\n   <div class="rd-card">${arBody(x)}${ln&&ADEN[x.id]&&!x.q?`<p class="rd-en" lang="en" dir="ltr">${esc(ADEN[x.id])}</p>`:""}${src?`<div class="rd-src"><b>${ln?"Source":"المصدر"}</b> ${src}</div>`:""}${f}</div>\n   <div class="rd-ctl"><button class="rd-nv" data-act="rdP" aria-label="${t("rdPrev")}"${i?"":" disabled"}>${BK()}</button>${circ}<button class="rd-nv go" data-act="rdN" aria-label="${last?t("rdFin"):t("rdNext")}">${last?"✓":ln?"→":"←"}</button></div>\n   <p class="rd-meta"><span>${t("dhikrOf").replace("{n}",dg(i+1)).replace("{t}",dg(n))}</span><span class="rd-tools"><button data-act="rdZ" data-v="-1" aria-label="${ln?"Smaller text":"تصغير الخط"}"${RDP.z<=.8?" disabled":""}>A−</button><button data-act="rdZ" data-v="1" aria-label="${ln?"Larger text":"تكبير الخط"}"${RDP.z>=1.5?" disabled":""}>A+</button><button data-act="rdNt" aria-pressed="${rdNight()}" aria-label="${ln?"Night mode":"الوضع الليلي"}"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M20 14.5A8.5 8.5 0 0 1 9.5 4a.5.5 0 0 0-.7-.6A9.5 9.5 0 1 0 20.6 15.2a.5.5 0 0 0-.6-.7z"/></svg></button></span><span>${rep?t("times").replace("{n}",dg(tot)):t("once")}</span></p></div>`
const g=el.querySelector(".rd-cnt")
if(g&&!el.dataset.f){el.dataset.f="1"
try{g.focus({preventScroll:true})}catch(e){g.focus()}}rdFit(el)
try{if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{if(RD)rdFit(el)})}catch(e){}}function rdClose(done){closeSheet()
RD=null
if(done){rerender()
adRing()}else rerender()}function viewAdhkar(){const g=grade()
const ln=L()
let h=`<section class="wsq-card"><h2>${t("adhkarTab")}</h2><p class="wsq-hint">${t("adhkarNote")}</p>\n   <div class="wsq-chips">${ADK_SEC.map(([k,a,e])=>`<button class="wsq-chip${ADKIND===k?" on":""}" data-act="adk" data-v="${k}">${ln?e:a}</button>`).join("")}</div>${ln?`<button class="wsq-btn wsq-btn-ghost wsq-trbtn" data-act="adtr" aria-pressed="${ADTRON}">${ADTRON?t("adtrHide"):t("adtrShow")}</button>`:""}<input class="wsq-srch" id="wsqAdQ" type="search" autocomplete="off" placeholder="${t("srchAd")}" value="${esc(ADQS)}" aria-label="${t("srchAd")}"></section><div id="wsqAdRes">${ADQS?adSearchHtml():""}</div><div id="wsqAdMain"${ADQS?" hidden":""}>`
const elig=ADK.filter(x=>!g||x.min<=g),nm2=elig.filter(x=>adMem(x.id)).length
h=h.replace("</section>",`<p class="wsq-adprog">${t("adMemCount").replace("{n}",nm2).replace("{t}",elig.length)}</p><p class="wsq-hint">${t("adMemNote")}</p></section>`)
const ORD=ADORD
const all=ADK.filter(x=>ADKIND===10?FAV.has(x.id):x.kinds.includes(ADKIND))
if(ADKIND<2)all.sort((p,q)=>{const i=ORD.indexOf(p.id),j=ORD.indexOf(q.id)
return(i<0?99:i)-(j<0?99:j)})
const now=all.filter(x=>!g||x.min<=g),later=all.filter(x=>g&&x.min>g)
const vis=adVisible(now),rest=now.length-vis.length
h+=`<section class="wsq-card">${ADKIND===10&&!vis.length?`<p class="wsq-hint">${t("favEmpty")}</p>`:""}${ADKIND<4&&vis.length?adRingHtml(vis):""}${rdCan()&&vis.length?`<button class="wsq-btn gold wsq-rdbtn" data-act="rdOpen">📖 ${t("rdBtn")}</button>`:""}${vis.map(adCard).join("")||`<p class="wsq-hint">${t("nothing")}</p>`}`
if(ADKIND<2&&(rest>0||ADFULL[ADKIND])&&now.some(x=>x.core))h+=`<button class="wsq-btn wsq-btn-ghost wsq-fullbtn" data-act="adFull">${ADFULL[ADKIND]?t("adCoreOnly"):t("adMore").replace("{n}",rest)}</button>`
if(ADKIND<4){const d=S.days[dayKey(0)]||{a:[0,0,0,0]}
const on=d.a[ADKIND]
h+=`<button class="wsq-btn gold" data-act="ad" data-d="${dayKey(0)}" data-i="${ADKIND}" aria-pressed="${on?"true":"false"}">${on?"✓ ":""}${t("adhkarDone")}</button>`}h+=`</section>`
if(later.length)h+=`<details class="wsq-card"><summary>${t("adhkarLater")} (${later.length})</summary>${later.map(adCard).join("")}</details>`
return h+"</div>"}Object.assign(T,{prayTab:["المواقيت","Prayer times"],calTab:["التقويم","Calendar"],prN:[["الفجر","Fajr"],["الشروق","Sunrise"],["الظهر","Dhuhr"],["العصر","Asr"],["المغرب","Maghrib"],["العشاء","Isha"]],ctQ:["في أي مدينة أنت؟","Which city are you in?"],ctH:["لتظهر لك مواقيت الصلاة الصحيحة. يمكنك تغييرها في أي وقت.","So your prayer times are right. You can change it any time."],ctOther:["مدينة أخرى في أي دولة","Another city, any country"],ctPh:["اكتب اسم المدينة أو الدولة","Type a city or country"],ctLoad:["نحمّل قائمة المدن…","Loading cities…"],ctFail:["تعذّر تحميل قائمة المدن. تحقّق من الاتصال، أو اضغط «استخدم موقعي».","Could not load the city list. Check your connection, or tap “Use my location”."],ctNone:["لم نجدها. اكتب أقرب مدينة كبيرة إليك، أو اضغط «استخدم موقعي».","Not found. Type the nearest larger city, or tap “Use my location”."],ctEst:["بعض المواقيت في مدينتك هذه الأيام تقديرية، لأن الشفق أو الشمس لا يغيبان. اتبع توقيت أقرب مسجد إليك.","Some prayer times in your city are estimates these days, because twilight or the sun does not fully set. Follow your nearest mosque’s timetable."],ctPriv:["يُحفظ اختيارك على هذا الجهاز وحده. أسماء المدن من GeoNames (CC BY 4.0).","Your choice is saved on this device only. City names: GeoNames (CC BY 4.0)."],ctOk:["المواقيت الآن حسب: {c}","Prayer times now for: {c}"],ctCh:["تغيير","Change"],prNext:["الصلاة القادمة","Next prayer"],prSunNext:["الشروق القادم","Next: sunrise"],prIn:["بعد","in"],prMy:["استخدم موقعي","Use my location"],prCity:["المدينة","City"],prMeth:["طريقة الحساب","Method"],prNote:["المواقيت محسوبة فلكيًّا على جهازك وقد تختلف دقيقة أو دقيقتين عن تقويم بلدك الرسمي؛ للصلاة اعتمد تقويم بلدك.","Times are calculated on your device and may differ by a minute or two from your country’s official timetable; follow it for prayer."],prLocBad:["تعذّر تحديد موقعك. اختر مدينتك من القائمة.","Could not get your location. Pick a city from the list."],prMine:["موقعي","My location"],qbT:["اتجاه القبلة","Qibla direction"],qbDeg:["درجة من الشمال","° from north"],qbDist:["تبعد الكعبة","Distance to the Kaaba"],qbOn:["شغّل البوصلة","Start compass"],qbHint:["أدِر هاتفك حتى يستقر السهم في أعلى الدائرة.","Turn your phone until the arrow settles at the top."],qbDen:["لم يُسمح بالوصول إلى حساس الاتجاه؛ فعّله من إعدادات المتصفح، أو استخدم الدرجات من الشمال.","Compass access was denied; enable it in browser settings, or use the bearing from north."],qbNo:["البوصلة غير متاحة على هذا الجهاز؛ استخدم الاتجاه بالدرجات من الشمال.","No compass on this device; use the bearing from north."],qbOk:["أنت متجه نحو القبلة","You are facing the Qibla"],km:["كم","km"],calToday:["اليوم","Today"],calNext:["المناسبة القادمة","Next occasion"],calIn:["بعد","in"],calDays:["يوم","days"],calMon:["مناسبات هذا الشهر","This month"],calNone:["لا مناسبات ثابتة هذا الشهر.","No fixed occasions this month."],calWhite:["الأيام البيض","White days"],calNote:["التقويم هجري أمّ القرى؛ قد يختلف يومًا عن رؤية الهلال في بلدك.","Umm al-Qura calendar; it may differ by a day from moon-sighting in your country."],calTom:["غدًا","Tomorrow"],calTd:["اليوم","Today"]})
const PCITY=[["أبوظبي","Abu Dhabi",24.4539,54.3773,"Asia/Dubai"],["دبي","Dubai",25.2048,55.2708,"Asia/Dubai"],["الشارقة","Sharjah",25.3463,55.4209,"Asia/Dubai"],["العين","Al Ain",24.2075,55.7447,"Asia/Dubai"],["مكة المكرمة","Makkah",21.4225,39.8262,"Asia/Riyadh"],["المدينة المنورة","Madinah",24.4672,39.6024,"Asia/Riyadh"],["الرياض","Riyadh",24.7136,46.6753,"Asia/Riyadh"],["الدوحة","Doha",25.2854,51.531,"Asia/Qatar"],["الكويت","Kuwait",29.3759,47.9774,"Asia/Kuwait"],["المنامة","Manama",26.2285,50.586,"Asia/Bahrain"],["مسقط","Muscat",23.588,58.3829,"Asia/Muscat"],["القاهرة","Cairo",30.0444,31.2357,"Africa/Cairo"],["عمّان","Amman",31.9454,35.9284,"Asia/Amman"],["بغداد","Baghdad",33.3152,44.3661,"Asia/Baghdad"],["الرباط","Rabat",34.0209,-6.8416,"Africa/Casablanca"],["لندن","London",51.5072,-.1276,"Europe/London"],["عجمان","Ajman",25.4052,55.5136,"Asia/Dubai"],["أم القيوين","Umm Al Quwain",25.5647,55.5552,"Asia/Dubai"],["رأس الخيمة","Ras Al Khaimah",25.7895,55.9432,"Asia/Dubai"],["الفجيرة","Fujairah",25.1288,56.3265,"Asia/Dubai"]]
const PCORD=PCITY.map((c,i)=>i).sort((a,b)=>(PCITY[a][4]==="Asia/Dubai"?0:1)-(PCITY[b][4]==="Asia/Dubai"?0:1)||a-b)
const PMOF={"Asia/Dubai":0,"Asia/Riyadh":2,"Africa/Cairo":3,"Asia/Kuwait":6,"Asia/Qatar":7,"Africa/Casablanca":9,"Asia/Amman":10},PMCC={AE:0,SA:2,YE:2,EG:3,PK:4,IN:4,BD:4,AF:4,US:5,CA:5,KW:6,QA:7,SG:8,MY:8,ID:8,MA:9,JO:10},pmFor=tz=>PMOF[tz]===undefined?1:PMOF[tz]
const devTz=()=>{try{return Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch(e){return""}}
let CASK=false
const plSet=()=>{try{return!!localStorage.getItem("hiraa-wsq-loc")}catch(e){return true}}
const plName=()=>PL.c>=0&&PCITY[PL.c]?PCITY[PL.c][L()]:PL.n?(PL.c===-1?t("prMine")+" · ":"")+PL.n[L()]:t("prMine")
let GEO=null,GEOP=null
const gNorm=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f\u064b-\u0655\u0640]/g,"").toLowerCase().replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/ؤ/g,"و").replace(/ئ/g,"ي").replace(/[ıł]/g,c=>c==="ı"?"i":"l").replace(/ø/g,"o").replace(/[‘’ʼʻ'`]/g,"").replace(/[-،,/.]+/g," ").replace(/\s+/g," ").trim()
const gLand=(cc,ln)=>{if(!cc)return""
try{gLand.d=gLand.d||[0,1].map(i=>new Intl.DisplayNames([i?"en":"ar"],{type:"region"}))
return gLand.d[ln].of(cc)}catch(e){return cc}}
function geoLoad(){if(GEOP)return GEOP
GEOP=fetch("art/geo/cities.json").then(r=>{if(!r.ok)throw 0
return r.json()}).then(j=>{const land={},LX={AE:"الامارات uae emirates",SA:"السعوديه ksa",PS:"فلسطين palestine",US:"امريكا usa america",GB:"بريطانيا انجلترا uk england britain",SY:"سوريا",KR:"كوريا korea",CZ:"التشيك",TR:"turkey تركيا"}
GEO=j.rows.split("\n").map(r=>{const f=r.split("\t"),cc=f[3]
if(land[cc]===undefined)land[cc]=cc?gNorm(gLand(cc,0)+" "+gLand(cc,1)+" "+(LX[cc]||"")):""
const n=[gNorm(f[0]),gNorm(f[1])].concat(f[2]?f[2].split("|").map(gNorm):[]).filter(Boolean)
return{en:f[0],ar:f[1],cc,lat:+f[4],lng:+f[5],tz:j.tz[+f[6]],st:f[7]||"",n,w:(" "+n.join(" ")+" "+land[cc]).replace(/ ال(?=\S)/g," ال ")}})
return GEO}).catch(e=>{GEOP=null
throw e})
return GEOP}function geoFind(q){const s=gNorm(q),k=s.replace(/(^| )ال(?=\S)/g,"$1").split(" ").filter(Boolean)
if(s.length<2)return[]
const A=[[],[],[]]
for(let i=0;i<GEO.length;i++){const g=GEO[i]
if(!k.every(x=>g.w.includes(" "+x)))continue
const r=g.n.includes(s)?0:g.n.some(x=>x.startsWith(s))?1:2
if(A[r].length<12)A[r].push(i)}return A[0].concat(A[1],A[2]).slice(0,12)}const geoSearch=()=>`<div class="wsq-geo"><label class="wsq-field">${t("ctOther")}<input class="wsq-in" id="ctQi" type="search" autocomplete="off" enterkeyhint="search" placeholder="${t("ctPh")}" aria-controls="ctRes"></label><div id="ctRes" class="wsq-gres" role="status"></div></div>`
async function geoShow(q){const el=document.getElementById("ctRes")
if(!el)return
if(gNorm(q).length<2){el.innerHTML=""
return}if(!GEO){el.innerHTML=`<p class="wsq-hint">${t("ctLoad")}</p>`
try{await geoLoad()}catch(e){const x=document.getElementById("ctRes")
if(x)x.innerHTML=`<p class="wsq-hint">${t("ctFail")}</p>`
return}}const i=document.getElementById("ctQi"),x=document.getElementById("ctRes")
if(!i||!x)return
const ln=L(),R=geoFind(i.value)
x.innerHTML=R.length?R.map(k=>{const g=GEO[k],c=(g.st?g.st+" · ":"")+gLand(g.cc,ln)
return`<button type="button" data-act="ctW" data-v="${k}"><b>${esc(ln?g.en:g.ar||g.en)}</b>${c?`<small>${esc(c)}</small>`:""}</button>`}).join(""):gNorm(i.value).length<2?"":`<p class="wsq-hint">${t("ctNone")}</p>`}function plWorld(k){const g=GEO&&GEO[k]
if(!g)return
PL={c:-2,n:[g.ar||g.en,g.en],lat:g.lat,lng:g.lng,tz:g.tz,m:PMCC[g.cc]===undefined?1:PMCC[g.cc]}
plSave()
CASK=false
toast(t("ctOk").replace("{c}",plName()))
rerender()}function geoNear(lat,lng){let b=null,m=1e9
const c=cosD(lat)
GEO.forEach(g=>{const y=g.lat-lat,x=((g.lng-lng+540)%360-180)*c,d=x*x+y*y
if(d<m){m=d
b=g}})
return b&&{g:b,km:Math.sqrt(m)*111}}function plPick(i){if(!PCITY[i])return
PL={c:i,lat:PCITY[i][2],lng:PCITY[i][3],tz:PCITY[i][4],m:pmFor(PCITY[i][4])}
plSave()
CASK=false
toast(t("ctOk").replace("{c}",plName()))
rerender()}function cityCard(){if(!CASK&&(plSet()||PL.tz===devTz()))return""
const ln=L(),tz=devTz()
let q=PCORD.filter(i=>PCITY[i][4]===tz)
if(!q.length)q=PCORD.filter(i=>PCITY[i][4]==="Asia/Dubai")
const has=plSet()
return`<section class="wsq-card wsq-ct"><h2>${t("ctQ")}</h2><p class="wsq-hint">${t("ctH")}</p><div class="wsq-sub" role="group" aria-label="${t("prCity")}">${q.map(i=>`<button type="button" class="${has&&PL.c===i?"on":""}" aria-pressed="${has&&PL.c===i}" data-act="ctPick" data-v="${i}">${PCITY[i][ln]}</button>`).join("")}</div>\n   ${geoSearch()}<div class="pr-row"><button class="wsq-btn ghost" data-act="prLoc">${t("prMy")}</button></div><p class="wsq-hint" id="prMsg" role="status">${t("ctPriv")}</p></section>`}const PMETH=[["الإمارات (18.2°)","UAE (18.2°)",18.2,18.2,0],["رابطة العالم الإسلامي","Muslim World League",18,17,0],["أمّ القرى","Umm al-Qura",18.5,0,90],["الهيئة المصرية","Egyptian",19.5,17.5,0],["كراتشي","Karachi",18,18,0],["أمريكا الشمالية (ISNA)","North America (ISNA)",15,15,0],["الكويت","Kuwait",18,17.5,0],["قطر","Qatar",18,0,90],["سنغافورة وماليزيا وإندونيسيا","Singapore, Malaysia, Indonesia",20,18,0],["المغرب","Morocco",19,17,0],["الأردن","Jordan",18,18,0]]
let PL=(()=>{try{const v=JSON.parse(localStorage.getItem("hiraa-wsq-loc")||"null")
if(v&&isFinite(v.lat)&&isFinite(v.lng)&&v.tz)return v}catch(e){}return{c:0,lat:PCITY[0][2],lng:PCITY[0][3],tz:PCITY[0][4],m:0}})()
const plSave=()=>{try{localStorage.setItem("hiraa-wsq-loc",JSON.stringify(PL))}catch(e){}}
const D2R=Math.PI/180,sinD=x=>Math.sin(x*D2R),cosD=x=>Math.cos(x*D2R),tanD=x=>Math.tan(x*D2R),acosD=x=>Math.acos(x)/D2R,atanD=x=>Math.atan(x)/D2R,atan2D=(y,x)=>Math.atan2(y,x)/D2R,asinD=x=>Math.asin(x)/D2R
const fixA=a=>{a=a-360*Math.floor(a/360)
return a},fixH=h=>{h=h-24*Math.floor(h/24)
return h}
const jul=(y,m,d)=>{if(m<=2){y-=1
m+=12}const A=Math.floor(y/100),B=2-A+Math.floor(A/4)
return Math.floor(365.25*(y+4716))+Math.floor(30.6001*(m+1))+d+B-1524.5}
function sunPos(jd){const D=jd-2451545,g=fixA(357.529+.98560028*D),q=fixA(280.459+.98564736*D),Ls=fixA(q+1.915*sinD(g)+.02*sinD(2*g)),e=23.439-36e-8*D,RA=fixH(atan2D(cosD(e)*sinD(Ls),cosD(Ls))/15)
return{decl:asinD(sinD(e)*sinD(Ls)),eqt:q/15-RA}}function ptCalc(y,mo,d,lat,lng,m){const J=jul(y,mo,d)-lng/(15*24)
const me=PMETH[m]||PMETH[0]
const mid=t=>fixH(12-sunPos(J+t/24).eqt)
const ang=(a,t,ccw)=>{const dec=sunPos(J+t/24).decl,x=(-sinD(a)-sinD(dec)*sinD(lat))/(cosD(dec)*cosD(lat))
if(!(x>=-1&&x<=1))return NaN
const v=acosD(x)/15
return mid(t)+(ccw?-v:v)}
let T6=[5,6,12,13,18,18]
for(let i=0;i<2;i++){const t=T6.slice()
T6=[ang(me[2],t[0]/1,true),ang(.833,t[1],true),mid(t[2]),(()=>{const dec=sunPos(J+t[3]/24).decl
const a=atanD(1/(1+tanD(Math.abs(lat-dec))))
return ang(-a,t[3],false)})(),ang(.833,t[4],false),me[4]?NaN:ang(me[3],t[5],false)]
if(isNaN(T6[5])&&me[4])T6[5]=T6[4]+me[4]/60}return T6.map(h=>isFinite(h)?Date.UTC(y,mo-1,d)+(h-lng/15)*36e5:NaN)}function ymdIn(ms,tz){try{const p=new Intl.DateTimeFormat("en-US",{timeZone:tz,year:"numeric",month:"numeric",day:"numeric"}).formatToParts(new Date(ms)),g=k=>+p.find(x=>x.type===k).value
return[g("year"),g("month"),g("day")]}catch(e){const d=new Date(ms)
return[d.getFullYear(),d.getMonth()+1,d.getDate()]}}function hmIn(ms,tz){try{const p=new Intl.DateTimeFormat("en-US",{timeZone:tz,hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date(ms))
return[+p.find(x=>x.type==="hour").value%24,+p.find(x=>x.type==="minute").value]}catch(e){const d=new Date(ms)
return[d.getHours(),d.getMinutes()]}}function fmtT(ms){if(!isFinite(ms))return"—"
const[h,mi]=hmIn(ms,PL.tz),ln=L(),ap=ln?h>=12?"PM":"AM":h>=12?"م":"ص",h12=h%12||12
return h12+":"+String(mi).padStart(2,"0")+" "+ap}function ptDay(off){const now=Date.now(),[y,mo,d]=ymdIn(now+(off||0)*864e5,PL.tz),q=ymdIn(now,PL.tz),h=hmIn(now,PL.tz)
const lng=PL.lng+360*Math.round(((Date.UTC(q[0],q[1]-1,q[2],h[0],h[1])-now)/36e5-PL.lng/15)/24)
const T=ptCalc(y,mo,d,PL.lat,lng,PL.m)
ptDay.est=false
if(T.every(isFinite))return T
ptDay.est=true
const R=ptCalc(y,mo,d,PL.lat<0?-45:45,lng,PL.m)
if(!isFinite(T[1])||!isFinite(T[4])||!isFinite(T[3]))return R
const nR=864e5-(R[4]-R[1]),nT=864e5-(T[4]-T[1])
if(!isFinite(T[5]))T[5]=T[4]+(R[5]-R[4])/nR*nT
if(!isFinite(T[0]))T[0]=T[1]-(R[1]-R[0])/nR*nT
return T}const estNote=()=>{ptDay(0)
return ptDay.est?`<p class="wsq-hint wsq-est">${t("ctEst")}</p>`:""}
function ptNext(){const now=Date.now(),td=ptDay(0)
let idx=td.findIndex((x,i)=>i!==1&&x>now)
if(idx>=0)return{i:idx,at:td[idx],all:td}
const tm=ptDay(1)
return{i:0,at:tm[0],all:td}}function fmtLeft(ms){let m=Math.max(0,Math.round(ms/6e4))
const h=Math.floor(m/60)
m=m%60
return L()?(h?h+"h ":"")+m+"m":(h?h+" س ":"")+m+" د"}const lat0=v=>String(v)
function prCur(){const td=ptDay(0),now=Date.now()
let k=-1;[0,2,3,4,5].forEach(i=>{if(isFinite(td[i])&&td[i]<=now)k=i})
let key=dayKey(0)
if(k<0){k=5
key=dayKey(-1)}const pi=k===0?0:k-1,d=S.days[key],ok=!!(d&&d.p&&d.p[pi]>0)
return{pi,key,ok,name:T.prN[k][L()]}}function prLog(){const c=prCur(),ln=L()
return c.ok?`<div class="pr-log ok"><span>✓ ${c.name}</span><button class="wsq-btn" data-act="wirdGo" data-v="2">${ln?"Adhkar after prayer":"أذكار بعد الصلاة"}</button></div>`:`<div class="pr-log"><span>${c.name}</span><button class="wsq-btn gold" data-act="prLog" data-d="${c.key}" data-i="${c.pi}">${ln?"I prayed":"سجّلتُ صلاتي"}</button></div>`}const KAABA=[21.4225,39.8262]
function qbCalc(){const f1=PL.lat,l1=PL.lng,f2=KAABA[0],l2=KAABA[1],dl=l2-l1
const br=fixA(atan2D(sinD(dl)*cosD(f2),cosD(f1)*sinD(f2)-sinD(f1)*cosD(f2)*cosD(dl)))
const a=Math.sin((f2-f1)*D2R/2)**2+Math.cos(f1*D2R)*Math.cos(f2*D2R)*Math.sin(dl*D2R/2)**2
return{br,km:Math.round(2*6371*Math.asin(Math.sqrt(a)))}}let QH=null,QON=false
function qbSvg(br){let tk=""
for(let i=0;i<72;i++){const a=i*5,big=a%45===0
tk+=`<line x1="150" y1="${big?14:20}" x2="150" y2="${big?30:26}" transform="rotate(${a} 150 150)" stroke="${big?"#102A4C":"#95C6F3"}" stroke-width="${big?3:1.5}"/>`}return`<svg class="qb-svg" viewBox="0 0 300 300" aria-hidden="true"><g id="qbDial"><circle cx="150" cy="150" r="140" fill="#fff" stroke="#BBDAF7" stroke-width="2"/>${tk}<path d="M150 10 l8 16 h-16z" fill="#B83A2B"/><text x="150" y="54" text-anchor="middle" font-size="16" font-weight="700" fill="#B83A2B">${L()?"N":"ش"}</text><g transform="rotate(${br} 150 150)"><line x1="150" y1="150" x2="150" y2="62" stroke="#2F8FDB" stroke-width="4" stroke-linecap="round"/><rect x="138" y="30" width="24" height="26" rx="3" fill="#102A4C"/><line x1="138" y1="40" x2="162" y2="40" stroke="#2F8FDB" stroke-width="3"/></g></g><circle cx="150" cy="150" r="8" fill="#102A4C"/><circle cx="150" cy="150" r="3" fill="#fff"/><path d="M150 4 v10" stroke="#0FA4AF" stroke-width="4" stroke-linecap="round" id="qbTop"/></svg>`}function qbPaint(){const el=document.getElementById("qbDial")
if(!el||QH==null)return
el.setAttribute("transform",`rotate(${-QH} 150 150)`)
const q=qbCalc(),d=Math.abs((q.br-QH+540)%360-180),ok=d>=177||d<=3
const tp=document.getElementById("qbTop"),msg=document.getElementById("qbMsg")
if(tp)tp.setAttribute("stroke",ok?"#1E8A4C":"#0FA4AF")
if(msg){msg.textContent=ok?t("qbOk"):t("qbHint")
msg.classList.toggle("ok",ok)}}function qbOri(e){let h=null
if(typeof e.webkitCompassHeading==="number")h=e.webkitCompassHeading
else if(e.absolute&&e.alpha!=null)h=360-e.alpha
else if(e.alpha!=null&&!qbOri.abs)h=360-e.alpha
if(h==null||!isFinite(h))return
QH=fixA(h)
qbPaint()}function qbStart(){const go=()=>{QON=true
window.addEventListener("deviceorientationabsolute",e=>{qbOri.abs=1
qbOri(e)},true)
window.addEventListener("deviceorientation",qbOri,true)
const m=document.getElementById("qbMsg")
if(m)m.textContent=t("qbHint")
setTimeout(()=>{if(QH==null){const m2=document.getElementById("qbMsg")
if(m2)m2.textContent=t("qbNo")}},2500)}
try{if(typeof DeviceOrientationEvent!=="undefined"&&typeof DeviceOrientationEvent.requestPermission==="function"){DeviceOrientationEvent.requestPermission().then(r=>{if(r==="granted")go()
else{const m=document.getElementById("qbMsg")
if(m)m.textContent=t("qbDen")}}).catch(()=>{const m=document.getElementById("qbMsg")
if(m)m.textContent=t("qbDen")})}else go()}catch(e){go()}}function viewPray(){const ln=L(),n=ptNext(),q=qbCalc(),me=PMETH[PL.m]||PMETH[0]
const rows=n.all.map((x,i)=>`<li class="pr-r${i===n.i?" now":""}${i===1?" sun":""}"><span>${T.prN[i][ln]}</span><b>${fmtT(x)}</b></li>`).join("")
const sel=`<select id="prCity" class="pr-sel" aria-label="${t("prCity")}">${PL.c<0?`<option value="-1" selected>${esc(plName())}</option>`:""}${PCORD.map(i=>`<option value="${i}"${PL.c===i?" selected":""}>${PCITY[i][ln]}</option>`).join("")}</select>`
return`<section class="wsq-card pr-hero"><small>${t("prNext")}</small><h2>${T.prN[n.i][ln]}</h2><div class="pr-big">${fmtT(n.at)}</div><div class="pr-cd" id="prCd">${t("prIn")} ${fmtLeft(n.at-Date.now())}</div>${prLog()}</section>\n  <section class="wsq-card"><ul class="pr-list">${rows}</ul></section>\n  <section class="wsq-card pr-set"><div class="pr-row">${sel}<button class="wsq-btn" data-act="prLoc">${t("prMy")}</button></div>${geoSearch()}<div class="pr-lbl">${t("prMeth")}</div><div class="tsb-chips">${PMETH.map((x,i)=>`<button class="tsb-chip${PL.m===i?" on":""}" data-act="prMeth" data-v="${i}" aria-pressed="${PL.m===i}">${x[ln]}</button>`).join("")}</div>${estNote()}<p class="wsq-hint" id="prMsg">${t("prNote")}</p></section>\n  <section class="wsq-card qb"><h3>${t("qbT")}</h3><div class="qb-n"><b>${Math.round(q.br)}</b>° <small>${ln?"from north":"من الشمال"}</small></div><small class="qb-d">${t("qbDist")} ${q.km.toLocaleString("en-US")} ${t("km")}</small>${qbSvg(q.br)}<p class="qb-msg" id="qbMsg">${QON&&QH==null?t("qbNo"):t("qbHint")}</p><button class="wsq-btn gold" data-act="qbOn">${t("qbOn")}</button></section>`}function prTick(){const cd=document.getElementById("prCd"),cm=document.getElementById("prCdM")
if(!cd&&!cm){if(!document.getElementById("wsq")){clearInterval(prTick.h)
prTick.h=null}return}const n=ptNext(),txt=t("prIn")+" "+fmtLeft(n.at-Date.now())
if(cd)cd.textContent=txt
if(cm)cm.textContent=txt
if(prTick.i!==n.i){prTick.i=n.i
if(TAB==="pray"||TAB==="today")rerender()}}function prStart(){prTick.i=ptNext().i
if(!prTick.h)prTick.h=setInterval(prTick,2e4)}function prAct(a,b){if(a==="prLoc"){const msg=document.getElementById("prMsg")
if(!navigator.geolocation){if(msg)msg.textContent=t("prLocBad")
return true}navigator.geolocation.getCurrentPosition(async p=>{let tz="Asia/Dubai"
try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||tz}catch(e){}PL={c:-1,lat:p.coords.latitude,lng:p.coords.longitude,tz,m:pmFor(tz)}
try{await Promise.race([geoLoad(),new Promise((_,j)=>setTimeout(j,8e3))])
const r=geoNear(PL.lat,PL.lng)
if(r&&r.km<300){PL.m=PMCC[r.g.cc]===undefined?1:PMCC[r.g.cc]
if(r.km<60)PL.n=[r.g.ar||r.g.en,r.g.en]}}catch(e){}plSave()
CASK=false
toast(t("ctOk").replace("{c}",plName()))
rerender()},()=>{const m=document.getElementById("prMsg")
if(m)m.textContent=t("prLocBad")},{timeout:1e4,maximumAge:36e5})
return true}if(a==="ctPick"){plPick(+b.dataset.v)
return true}if(a==="ctW"){plWorld(+b.dataset.v)
return true}if(a==="ctAsk"){CASK=!CASK
rerender()
return true}if(a==="prMeth"){PL.m=+b.dataset.v
plSave()
rerender()
return true}if(a==="qbOn"){qbStart()
return true}if(a==="prLog"){openSheet(b.dataset.d,+b.dataset.i)
return true}if(a==="calNav"){CAL.first=calShift(CAL.first,+b.dataset.v)
rerender()
return true}if(a==="calToday"){CAL.first=null
rerender()
return true}return false}document.addEventListener("change",e=>{if(e.target&&e.target.id==="prCity"&&document.getElementById("wsq")){const i=+e.target.value
if(i>=0)plPick(i)}})
const HMON=[["محرّم","Muharram"],["صفر","Safar"],["ربيع الأول","Rabi‘ I"],["ربيع الآخر","Rabi‘ II"],["جمادى الأولى","Jumada I"],["جمادى الآخرة","Jumada II"],["رجب","Rajab"],["شعبان","Sha‘ban"],["رمضان","Ramadan"],["شوال","Shawwal"],["ذو القعدة","Dhul-Qa‘dah"],["ذو الحجة","Dhul-Hijjah"]]
const HOCC=[[1,1,["رأس السنة الهجرية","Islamic New Year"]],[1,10,["يوم عاشوراء","Day of Ashura"]],[9,1,["بداية شهر رمضان","Start of Ramadan"]],[9,21,["بداية العشر الأواخر من رمضان","Last ten nights of Ramadan"]],[10,1,["عيد الفطر","Eid al-Fitr"]],[12,1,["بداية عشر ذي الحجة","First ten days of Dhul-Hijjah"]],[12,9,["يوم عرفة","Day of Arafah"]],[12,10,["عيد الأضحى","Eid al-Adha"]],[12,11,["أيام التشريق","Days of Tashreeq"]]]
const WD=[["سبت","Sat"],["أحد","Sun"],["اثنين","Mon"],["ثلاثاء","Tue"],["أربعاء","Wed"],["خميس","Thu"],["جمعة","Fri"]]
let HF=null
const CAL={first:null}
function g2h(ms){try{if(!HF)HF=new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn",{day:"numeric",month:"numeric",year:"numeric",timeZone:PL.tz||"Asia/Dubai"})
const p=HF.formatToParts(new Date(ms)),g=k=>+p.find(x=>x.type===k).value
return{y:g("year"),m:g("month"),d:g("day")}}catch(e){return null}}function localNoon(off){const[y,m,d]=ymdIn(Date.now()+(off||0)*864e5,PL.tz)
return Date.UTC(y,m-1,d,12)}const calDay1=ms=>{const h=g2h(ms)
return ms-(h.d-1)*864e5}
const calShift=(first,dir)=>dir>0?calDay1(first+31*864e5):calDay1(first-864e5)
function occOn(h){return HOCC.filter(o=>o[0]===h.m&&o[1]===h.d)}function occNext(){const base=localNoon(0)
for(let i=0;i<400;i++){const ms=base+i*864e5,h=g2h(ms)
if(!h)return null
const o=occOn(h)[0]
if(o&&(i>0||true))return{o,days:i,h}}return null}function viewCal(){const ln=L(),today=localNoon(0),th=g2h(today)
if(!th)return`<section class="wsq-card"><p class="wsq-hint">${ln?"Calendar is not supported in this browser.":"هذا المتصفح لا يدعم التقويم الهجري."}</p></section>`
if(!CAL.first)CAL.first=calDay1(today)
const first=CAL.first,fh=g2h(first)
let len=29
{const nx=g2h(first+30*864e5)
len=nx.d===1?30:29}const wd=(new Date(first).getUTCDay()+1)%7
const cells=[]
for(let i=0;i<wd;i++)cells.push('<i class="cl-e"></i>')
const gm=[]
for(let d=1;d<=len;d++){const ms=first+(d-1)*864e5,gd=new Date(ms).getUTCDate(),isT=ms===today,oc=occOn({m:fh.m,d}),wh=d>=13&&d<=15
gm.push(oc.length?[d,oc[0][2][ln]]:null)
cells.push(`<div class="cl-c${isT?" td":""}${oc.length?" oc":""}${wh?" wh":""}"><b>${d}</b><small>${gd}</small></div>`)}const g1=new Date(first),g2=new Date(first+(len-1)*864e5),GM=[["يناير","Jan"],["فبراير","Feb"],["مارس","Mar"],["أبريل","Apr"],["مايو","May"],["يونيو","Jun"],["يوليو","Jul"],["أغسطس","Aug"],["سبتمبر","Sep"],["أكتوبر","Oct"],["نوفمبر","Nov"],["ديسمبر","Dec"]]
const gl=g1.getUTCMonth()===g2.getUTCMonth()?GM[g1.getUTCMonth()][ln]+" "+g1.getUTCFullYear():GM[g1.getUTCMonth()][ln]+" – "+GM[g2.getUTCMonth()][ln]+" "+g2.getUTCFullYear()
const nx=occNext()
let nxt=""
if(nx){const dd=nx.days
const when=dd===0?t("calTd"):dd===1?t("calTom"):t("calIn")+" "+dd+" "+t("calDays")
nxt=`<section class="wsq-card cl-next"><div><small>${t("calNext")}</small><b>${nx.o[2][ln]}</b></div><span class="cl-chip">${when}</span></section>`}const lst=gm.filter(Boolean).map(([d,n])=>`<li><b>${d} ${HMON[fh.m-1][ln]}</b> ${n}</li>`).join("")
const nav=(v,ic)=>`<button class="cl-nav" data-act="calNav" data-v="${v}" aria-label="${v>0?ln?"Next month":"الشهر التالي":ln?"Previous month":"الشهر السابق"}">${ic}</button>`
return`${nxt}<section class="wsq-card cl"><div class="cl-h">${nav(-1,BK())}<div><h3>${HMON[fh.m-1][ln]} ${fh.y}${ln?" AH":" هـ"}</h3><small>${gl}</small></div>${nav(1,ln?"→":"←")}</div>\n  <div class="cl-w">${WD.map(w=>`<span>${w[ln]}</span>`).join("")}</div><div class="cl-g">${cells.join("")}</div>\n  ${fh.y===th.y&&fh.m===th.m?"":`<button class="wsq-btn" data-act="calToday" style="margin-top:10px">${t("calToday")}</button>`}\n  <h4 class="cl-lh">${t("calMon")}</h4>${lst?`<ul class="cl-l">${lst}</ul>`:`<p class="wsq-hint">${t("calNone")}</p>`}<p class="wsq-hint"><span class="cl-wd"></span> ${t("calWhite")}: 13 – 15</p><p class="wsq-hint">${t("calNote")}</p></section>`}const GRP={today:["today"],surahs:["surahs","tajweed"],adhkar:["adhkar","tsb"],pray:["pray","cal"],week:["week","me"]}
const SUB={surahs:"surahs",tajweed:"tajTab",adhkar:"gAd",tsb:"tsbTab",pray:"gTimes",cal:"calTab",week:"gTable",me:"me"}
function tabsBar(){const T2=[["today","today"],["surahs","surahs"],["adhkar","adhkarTab"],["pray","gPray"],["week","week"]],cur=Object.keys(GRP).find(k=>GRP[k].includes(TAB))||"today"
return`<nav class="wsq-tabs" role="tablist">${T2.map(([k,l])=>`<button role="tab" aria-selected="${cur===k}" class="wsq-tab${cur===k?" on":""}" data-act="tab" data-v="${k}">${t(l)}</button>`).join("")}</nav>${GRP[cur].length>1?`<div class="wsq-sub" role="group">${GRP[cur].map(k=>`<button type="button" class="${TAB===k?"on":""}" aria-pressed="${TAB===k}" data-act="tab" data-v="${k}">${t(SUB[k])}</button>`).join("")}</div>`:""}`}const GMN=[["يناير","Jan"],["فبراير","Feb"],["مارس","Mar"],["أبريل","Apr"],["مايو","May"],["يونيو","Jun"],["يوليو","Jul"],["أغسطس","Aug"],["سبتمبر","Sep"],["أكتوبر","Oct"],["نوفمبر","Nov"],["ديسمبر","Dec"]],DWN=[["الأحد","Sunday"],["الاثنين","Monday"],["الثلاثاء","Tuesday"],["الأربعاء","Wednesday"],["الخميس","Thursday"],["الجمعة","Friday"],["السبت","Saturday"]]
function hijriLine(){try{const ms=localNoon(0),h=g2h(ms)
if(!h)return""
const g=new Date(ms),ln=L()
return`<p class="wsq-dt"><b>${DWN[g.getUTCDay()][ln]}</b> · <bdi>${h.d} ${HMON[h.m-1][ln]} ${h.y}${ln?" AH":" هـ"}</bdi> · <bdi>${g.getUTCDate()} ${GMN[g.getUTCMonth()][ln]} ${g.getUTCFullYear()}</bdi></p>`}catch(e){return""}}function prayToday(d,tk){const n=ptNext(),ln=L(),c=prCur(),td=n.all,now=Date.now()
return`<section class="wsq-card wsq-pt"><div class="wsq-pth"><div><small>${t("prNext")}</small><b>${T.prN[n.i][ln]} <span class="pm-t">${fmtT(n.at)}</span></b></div><small id="prCdM">${t("prIn")} ${fmtLeft(n.at-now)}</small></div>\n   <button class="wsq-cty" data-act="ctAsk" aria-expanded="${CASK}">${esc(plName())} <u>${t("ctCh")}</u></button>\n   <div class="wsq-prs">${PR.map((p,i)=>{const v=d.p[i]||0,at=td[i?i+1:0],soon=prGate(tk,i)>0,cur=c.key===tk&&c.pi===i&&!v
return`<button class="wsq-pr st${v}${cur?" cur":""}${soon?" soon":""}" ${prGate(tk,i)===2?'aria-disabled="true" ':""}data-act="pc" data-d="${tk}" data-i="${i}" aria-label="${p[ln]}: ${PST[v][ln]==="—"?ln?"not logged":"لم تُسجَّل":PST[v][ln]}"><span>${p[ln]}</span><b>${PSYM[v]||"·"}</b><small>${v?PST[v][ln]:cur?ln?"Log it":"سجّلها":fmtT(at)}</small></button>`}).join("")}</div>\n   ${c.key!==tk||c.ok?prLog():""}${estNote()}</section>`}function quranToday(){const ln=L(),ar=`<i aria-hidden="true">${ln?"→":"←"}</i>`
let h=""
const row=(href,ic,b,s,go)=>`<li><a class="wsq-step" href="${href}"><span class="ic">${ic}</span><span><b>${b}</b><small>${s}</small></span><span class="wsq-go">${go} ${ar}</span></a></li>`
if(HZ&&HZ.today){const x=HZ.today,P=[]
if(x.fresh)P.push(ln?x.fresh+" new verses":cn(x.fresh,"آية جديدة","آيتان جديدتان","آيات جديدة","آية جديدة"))
if(x.due)P.push(ln?x.due+" to review":cn(x.due,"مراجعة واحدة","مراجعتان","مراجعات","مراجعة"))
if(P.length)h+=row("#/hifz-path?session=1","🔁",t("qHifz"),P.join(ln?" and ":" و"),ln?"Start":"ابدأ")
else if(x.plan)h+=`<li class="wsq-okl">✓ ${t("qDone")}</li>`
else h+=row("#/hifz-path?edit=1","🌱",t("qPlan"),t("qPlanS"),ln?"Start":"ابدأ")}const K=khNow()
if(K){if(K.end||K.today)h+=`<li class="wsq-okl">✓ ${K.end?t("khEnd"):t("khDone")}</li>`
else h+=row(K.href,"📖",t("khT"),K.lab,t("khRead"))}else h+=`<li><button class="wsq-line" data-act="tab" data-v="surahs"><b>${t("khT")}</b><small>${ln?"Set a daily reading":"رتّب وِرد تلاوة يوميًّا"}</small>${ar}</button></li>`
h+=row("#/wasabiqu/tajweed","🎙️",t("tajTab"),t("tajSub"),ln?"Start":"ابدأ")
return`<section class="wsq-card"><h2>${t("qToday")}</h2><ul class="wsq-steps">${h}</ul></section>`}const MP=604
let KHF={d:2,f:1}
function khNow(){const k=S.goal&&S.goal.kh
if(!k||k.off||!(k.d>0))return null
const end=k.done>=MP,a=k.done+1,b=Math.min(MP,k.done+k.d),ln=L()
return{k,end,a,b,today:k.last===dayKey(0),href:`#/mushaf?p=${a}&kh=${a}-${b}`,lab:a===b?ln?"Page "+a:"صفحة "+a:ln?`Pages ${a} to ${b}`:`من صفحة ${a} إلى ${b}`}}function khFinish(left,d,skip){const n=Math.ceil(left/d)-1+(skip?1:0),x=new Date
x.setHours(12,0,0,0)
x.setDate(x.getDate()+Math.max(0,n))
return x.toLocaleDateString(L()?"en-GB":"ar-AE-u-nu-latn",{day:"numeric",month:"long",year:"numeric"})}function khSet(o){S.goal.kh=Object.assign({},S.goal.kh||{},o,{t:Date.now()})
touch()
save()}function khMark(to){const K=khNow()
if(!K||K.end)return false
khSet({done:Math.max(K.k.done,Math.min(MP,to||K.b)),prev:[K.k.done,K.k.last||""],last:dayKey(0)})
return true}function khCard(){const K=khNow(),ln=L(),opt=[1,2,4,10,20]
if(!K){const left=MP-KHF.f+1
return`<section class="wsq-card wsq-kh"><h2>${t("khT")}</h2><p class="wsq-hint">${t("khH")}</p><div class="wsq-sub" role="group">${opt.map(n=>`<button type="button" class="${KHF.d===n?"on":""}" aria-pressed="${KHF.d===n}" data-act="khD" data-v="${n}">${pgN(n)}</button>`).join("")}</div>\n    <label class="wsq-field">${t("khFrom")}<input class="wsq-in" id="wsqKhF" type="number" inputmode="numeric" min="1" max="${MP}" value="${KHF.f}"></label><p id="wsqKhE">${ln?"You would finish on":"تختم بإذن الله يوم"} <b>${khFinish(left,KHF.d)}</b></p><button class="wsq-btn gold" data-act="khGo">${t("khGo")}</button></section>`}const f=K.k.f||1,tot=MP-f+1,dn=K.k.done-f+1
return`<section class="wsq-card wsq-kh"><h2>${t("khT")}</h2>${bar(dn,tot)}<p class="wsq-hint">${ln?`${dn} of ${tot} pages`:`${dn} من ${tot} صفحة`}${K.end?"":` · ${ln?"finishing on":"تختم بإذن الله يوم"} ${khFinish(MP-K.k.done,K.k.d,K.today)}`}</p>\n   ${K.end?`<p><b>${t("khEnd")}</b></p><div class="wsq-acts"><button class="wsq-btn gold" data-act="khNew">${t("khAgain")}</button></div>`:`<p>${K.today?`✓ ${t("khDone")}. ${ln?"Next:":"القادم:"} `:""}<b>${K.lab}</b></p><div class="wsq-acts"><a class="wsq-btn gold" href="${K.href}">${K.today?t("khMore"):t("khRead")}</a>${K.today?"":`<button class="wsq-btn ghost" data-act="khOk">${t("khOk")}</button>`}${K.today&&K.k.prev?`<button class="wsq-btn ghost" data-act="khUndo">${t("khUndo")}</button>`:""}<button class="wsq-btn ghost" data-act="khStop">${t("khStop")}</button></div>`}</section>`}function viewToday(){const sk=streak(),due=dueList(),tk=dayKey(0),d=S.days[tk]||{p:[0,0,0,0,0],a:[0,0,0,0]}
let h=hijriLine()
if(!sess())h+=`<p class="wsq-note">${t("login")}</p>`
if(sk.gap)h+=`<div class="wsq-back">🌿 ${t("welcomeBack")}</div>`
else if(sk.n>=2)h+=`<div class="wsq-streak">🔥 <b>${sk.n}</b> ${t("streak")}</div>`
h+=cityCard()+prayToday(d,tk)+wirdCard()+quranToday()
if(CLS.length)h+=`<div class="wsq-mode"><b>${t("modeIs")}:</b> ${MODES[MODE][L()]}. ${MODES[MODE][2][L()]}</div>`
const steps=[]
due.filter(sn=>!hz(sn)).forEach(sn=>steps.push({sn,kind:"rev"}))
ASSIGN.slice().sort((a,b)=>String(a.due_at||"9").localeCompare(String(b.due_at||"9"))).forEach(a=>(a.surahs||[]).forEach(sn=>{const i=firstOpenStage(sn)
if(i>=0&&!steps.some(x=>x.sn===sn&&x.kind==="go"))steps.push({sn,kind:"go",i,due:a.due_at})}))
Object.keys(S.surahs).map(Number).filter(sn=>{const e=S.surahs[sn]
return!e.hz||e.s[0]||e.s[3]||e.s[4]}).forEach(sn=>{const i=firstOpenStage(sn)
if(i>=0&&!steps.some(x=>x.sn===sn))steps.push({sn,kind:"go",i})})
if(steps.length)h+=`<section class="wsq-card"><h2>${t("next")}</h2><ul class="wsq-steps">${steps.slice(0,3).map(s=>s.kind==="rev"?`<li><a class="wsq-step rev" href="#/wasabiqu/surah/${s.sn}"><span class="ic">🔁</span><span><b>${t("review")} ${L()?nm(s.sn):"سورة "+nm(s.sn)}</b><small>${t("dueRev")}</small></span><span class="wsq-go">${L()?"Review":"راجِع"} <i aria-hidden="true">${L()?"→":"←"}</i></span></a></li>`:`<li><a class="wsq-step" href="${s.i===1&&hz(s.sn)?`#/hifz-path?session=1&s=${s.sn}`:`#/wasabiqu/surah/${s.sn}`}"><span class="ic">${ST[s.i].ic}</span><span><b>${ST[s.i].n[L()]}: ${L()?nm(s.sn):"سورة "+nm(s.sn)}</b><small>${s.due?t("due")+": "+esc(s.due):stLabel(eff(s.sn,s.i))}</small></span><span class="wsq-go">${pct(s.sn)>0?L()?"Continue":"تابِع":L()?"Start":"ابدأ"} <i aria-hidden="true">${L()?"→":"←"}</i></span></a></li>`).join("")}</ul></section>`
const tn=(()=>{try{return tsbLoad().days[tk]||0}catch(e){return 0}})()
h+=`<section class="wsq-card"><h2>${t("adEnd")}</h2><div class="wsq-ads">${AD.map((a,i)=>`<button class="wsq-ad${d.a[i]?" on":""}" data-act="ad" data-d="${tk}" data-i="${i}" aria-pressed="${d.a[i]?"true":"false"}">${d.a[i]?"✓ ":""}${a[L()]}</button>`).join("")}</div>\n    <button class="wsq-line" data-act="tab" data-v="tsb"><b>${t("tsbTab")}</b><small>${tn?L()?tn+" today":cn(tn,"تسبيحة واحدة","تسبيحتان","تسبيحات","تسبيحة")+" اليوم":t("tsbNone")}</small><i aria-hidden="true">${L()?"→":"←"}</i></button>\n    <p class="wsq-hint">${t("privateNote")}</p></section>`
return h}function viewWeek(){const keys=[]
for(let o=0;o>=-6;o--)keys.push(dayKey(o))
const head1=keys.map(k=>{const d=new Date(k+"T12:00:00")
return`<th scope="col" class="${k===dayKey(0)?"today":""}"><span>${(L()?DAYS_EN:DAYS_S)[d.getDay()]}</span><b>${d.getDate()}</b></th>`}).join("")
const row=(label,kind,i)=>`<tr><th scope="row">${label}</th>${keys.map(k=>{const d=S.days[k]
const v=d?kind==="p"?d.p[i]:d.a[i]:0
return`<td><button class="wsq-c ${kind}${v?" st"+v:""}${kind==="p"&&prGate(k,i)===2?" soon":""}" ${kind==="p"&&prGate(k,i)===2?'aria-disabled="true" ':""}data-act="${kind==="p"?"pc":"ad"}" data-d="${k}" data-i="${i}" aria-label="${label} — ${k}">${kind==="p"?PSYM[v]||"":v?"✓":""}</button></td>`}).join("")}</tr>`
let jama=0,marks=0,pd=0
const girl=(()=>{const x=C.state&&C.state.profile
return!!(x&&/^f/i.test(x.gender||""))})()
keys.forEach(k=>{const d=S.days[k]
if(d)d.p.forEach(v=>{if(v===1)jama++
if(v>=1&&v<=3)pd++
if(v)marks++})})
return`<section class="wsq-card"><h2>${t("week7")}</h2><div class="wsq-scroll"><table class="wsq-grid" dir="${L()?"ltr":"rtl"}"><thead><tr><th></th>${head1}</tr></thead><tbody>\n    ${PR.map((p,i)=>row(p[L()],"p",i)).join("")}<tr class="sep"><td colspan="8"></td></tr>${AD.map((a,i)=>row(a[L()],"a",i)).join("")}</tbody></table></div>\n    <p class="wsq-legend">${t("legend")}</p><div class="wsq-sum"><b>${pd}</b> ${t("counts")}${bar(pd,35)}${!girl&&jama?`<small>${t("countsJ")} <b>${jama}</b></small>`:""}</div><p class="wsq-hint">${t("privateNote")}</p></section>`}let PICK="juz",PQ=""
function viewSurahs(){const mine=mySurahs()
let h=`<section class="wsq-card"><div class="wsq-row"><h2>${t("mine")}</h2><span class="sp"></span>${mine.length?`<button class="wsq-btn ghost" data-act="printQuran">${L()?"Print Qur’an report":"طباعة تقريري القرآني"}</button>`:""}<button class="wsq-btn gold" data-act="picker">＋ ${t("add")}</button></div>`
if(HZ)h+=`<p class="wsq-hint">${t("hzOne")} <a href="#/hifz-path">${t("hzPath")}</a></p>`
if(!mine.length)h+=`<p class="wsq-hint">${t("noSurahs")}</p>`
else h+=`<div class="wsq-scroll"><table class="wsq-tbl"><thead><tr><th>${t("surahs")}</th>${ST.map(s=>`<th><span class="ic">${s.ic}</span><small>${s.n[L()]}</small></th>`).join("")}</tr></thead><tbody>${mine.map(sn=>{const asg=ASSIGN.some(a=>(a.surahs||[]).includes(sn))
return`<tr><th scope="row"><a href="#/wasabiqu/surah/${sn}">${L()?"":"سورة "}${nm(sn)}</a>${asg?`<em>${t("assigned")}</em>`:""}<small>${ayN(AY[sn-1])}</small></th>${[0,1,2,3,4].map(i=>{const v=eff(sn,i)
return`<td><a class="wsq-s s${v}" href="#/wasabiqu/surah/${sn}" title="${stLabel(v)}" aria-label="${ST[i].n[L()]}: ${stLabel(v)}">${v===0?"":v===1?"…":v===2?"⏳":v===3?"✓":v===4?"★":"↺"}</a></td>`}).join("")}</tr>`}).join("")}</tbody></table></div>\n    <p class="wsq-legend">… ${t("s1")} · ⏳ ${t("s2")} · ✓ ${t("s3")} · ★ ${t("s4")} · ↺ ${t("s5")}</p>`
h+=`</section><div id="wsqPicker"></div>`
return khCard()+h}function pickerHtml(){const list=[]
for(let n=1;n<=114;n++){if(PICK==="juz"&&n<JUZ_AMMA)continue
if(PQ&&!nm(n).includes(PQ))continue
list.push(n)}return`<section class="wsq-card wsq-pick"><div class="wsq-row"><h3>${t("add")}</h3><span class="sp"></span><button class="wsq-btn ghost" data-act="pickerClose">✕</button></div>\n   <div class="wsq-seg"><button class="${PICK==="juz"?"on":""}" data-act="pickTab" data-v="juz">${t("juz")}</button><button class="${PICK==="all"?"on":""}" data-act="pickTab" data-v="all">${t("all")}</button></div>\n   <input class="wsq-in" id="wsqQ" type="search" placeholder="${t("search")}" value="${esc(PQ)}" aria-label="${t("search")}">\n   <div class="wsq-chips">${list.map(n=>{const has=!!S.surahs[n]
return`<button class="wsq-chip${has?" on":""}" data-act="togSurah" data-n="${n}" aria-pressed="${has}">${nm(n)}<small>${AY[n-1]}</small></button>`}).join("")||`<p class="wsq-hint">—</p>`}</div></section>`}function viewMe(){const wk=(()=>{const d=new Date
const j=new Date(d.getFullYear(),0,1)
const w=Math.ceil(((d-j)/864e5+j.getDay()+1)/7)
return d.getFullYear()+"-W"+pad(w)})()
const rep=S.goal.rep&&S.goal.rep[wk]||""
let h=`<section class="wsq-card"><h2>${t("me")}</h2>\n   <label class="wsq-switch"><input type="checkbox" id="wsqShare" ${S.share?"checked":""} ${sess()?"":"disabled"}><span><b>${t("shareT")}</b><small>${t("shareH")}</small></span></label>\n   ${sess()?"":`<p class="wsq-note">${t("login")}</p>`}\n   <label class="wsq-field">${t("gradeL")}${AUTOGRADE&&!S.goal.grade?` <small>(${t("gradeAuto")}: ${AUTOGRADE})</small>`:""}<select id="wsqGrade"><option value="0">—</option>${Array.from({length:13},(_,i)=>i+1).map(g=>`<option value="${g}" ${grade()===g?"selected":""}>${g}</option>`).join("")}</select></label></section>`
if(tier()==="senior")h+=`<section class="wsq-card"><h2>${t("report")}</h2><p class="wsq-hint">${t("reportH")}</p><textarea class="wsq-ta" id="wsqRep" maxlength="800" data-wk="${wk}">${esc(rep)}</textarea><button class="wsq-btn" data-act="saveRep">${t("saveNote")}</button></section>`
return h}let AYC={}
async function ayahs(sn,a1,a2){const k=sn+":"+a1+"-"+a2
if(AYC[k])return AYC[k]
const r=await C.sb.from("quran_ayahs").select("ayah,text_ar,text_en,text_tr").eq("surah",sn).gte("ayah",a1).lte("ayah",a2).order("ayah")
if(r.error||!r.data||!r.data.length)throw new Error("ayahs")
return AYC[k]=r.data}function segs(sn){const n=AY[sn-1]
if(n<=15)return[[1,n]]
const o=[]
for(let a=1;a<=n;a+=SEG)o.push([a,Math.min(n,a+SEG-1)])
return o}function stagePanel(sn,i){const v=eff(sn,i),e=ent(sn,false),a=appr(sn,i),s=ST[i]
let body="",act=""
if((i===1||i===2)&&hz(sn)){const x=HZ.S[sn]||{n:0,N:AY[sn-1]}
const go=`#/hifz-path?session=1&s=${sn}`
if(i===1){body=`<p><b>${t("hzCnt")} ${x.n} ${t("hzOf")} ${x.N}</b></p>${bar(x.n,x.N)}`
if(!x.full)act=`<a class="wsq-btn gold" href="${go}">${x.n?t("hzMore"):t("hzGo")}</a>${x.n?"":`<button class="wsq-btn ghost" data-act="hzKnow" data-n="${sn}">${t("hzKnow")}</button>`}`
else if(v===5)act=`<button class="wsq-btn gold" data-act="st" data-n="${sn}" data-i="1" data-v="2">${t("hzAsk")}</button>`
else act=`<a class="wsq-btn ghost" href="#/hifz-path">${t("hzPath")}</a>`}else if(x.n){body=`<p>${t("revNext")}: <b>${x.now?t("revToday"):esc(x.due||"")}</b></p>`
if(x.now)act=`<a class="wsq-btn gold" href="${go}&review=1">${t("hzRev")}</a>`}else body=`<p class="wsq-hint">${t("revInfo")}</p>`}else if(i===2){const r=e&&e.rev
if(r){const d=r[1]-dayNum()
body=`<div class="wsq-rev"><div>${RINT.map((_,k)=>`<i class="${k<r[0]?"on":""}"></i>`).join("")}</div><p>${t("revNext")}: <b>${d<=0?t("revToday"):t("revIn")+" "+d+" "+t("revDays")}</b></p></div>`
if(d<=0)act=`<button class="wsq-btn gold" data-act="rev" data-n="${sn}">${t("revDone")}</button><button class="wsq-btn ghost" data-act="revHard" data-n="${sn}">${t("revHard")}</button>`}else body=`<p class="wsq-hint">${t("revInfo")}</p>`}else if(i===3||i===4){const key=i===3?"und":"tad"
const val=e&&e.n&&e.n[key]||""
body=`<label class="wsq-hint" for="wsqN${i}">${i===3?t("undWrite"):t("tadWrite")}</label><textarea id="wsqN${i}" class="wsq-ta" maxlength="600" data-n="${sn}" data-k="${key}">${esc(val)}</textarea><button class="wsq-btn ghost" data-act="note" data-n="${sn}" data-k="${key}" data-i="${i}">${t("saveNote")}</button>`}if(i!==2&&!(i===1&&hz(sn))){const c=e&&e.s[i]||0
if(c===0)act+=`<button class="wsq-btn" data-act="st" data-n="${sn}" data-i="${i}" data-v="1">${t("start")}</button>`
else if(c===1)act+=`<button class="wsq-btn gold" data-act="st" data-n="${sn}" data-i="${i}" data-v="2">${t("done")}</button>`
else act+=`<button class="wsq-btn ghost" data-act="st" data-n="${sn}" data-i="${i}" data-v="1">${t("undo")}</button>`}const note=a&&a.note?`<p class="wsq-tnote"><b>${t("teacherNote")}:</b> ${esc(a.note)}</p>`:""
return`<section class="wsq-stage s${v}" id="wsqS${i}"><div class="wsq-stagehead"><span class="ic">${s.ic}</span><div><h3>${s.n[L()]}</h3><small>${s.d[L()]}</small></div><span class="wsq-badge s${v}">${stLabel(v)}</span></div>${body}${note}<div class="wsq-acts">${act}</div></section>`}async function renderSurah(sn){if(!(sn>=1&&sn<=114)){location.hash="#/wasabiqu"
return}const sg=segs(sn)
if(SEGI>=sg.length)SEGI=0
const[a1,a2]=sg[SEGI]
const app=document.getElementById("wsqApp")
app.innerHTML=`<div class="wsq-crumb"><a href="#/wasabiqu">${L()?BK():"←"} ${t("back")}</a></div>\n   <section class="wsq-card"><div class="wsq-row"><h2>${L()?"":"سورة "}${nm(sn)}</h2><span class="sp"></span>${pips(sn)}</div><p class="wsq-hint">${ayN(AY[sn-1])} · ${pct(sn)}/5</p>\n   ${sg.length>1?`<div class="wsq-seg">${sg.map((x,k)=>`<button class="${k===SEGI?"on":""}" data-act="seg" data-v="${k}">${t("part")} ${k+1}<small>${x[0]}–${x[1]}</small></button>`).join("")}</div>`:""}\n   <div class="wsq-tools"><button class="wsq-btn ghost${HIDE?" on":""}" data-act="hide">${HIDE?t("showAll"):t("selfTest")}</button><button class="wsq-btn ghost${TRN?" on":""}" data-act="tr">${t("tr")}</button></div>\n   <div class="wsq-rec"><button class="wsq-recbtn" data-rec="${sn}:${a1}:${a2}">▶ ${t("reciteH")}</button></div>\n   <div id="wsqText" class="wsq-text" aria-live="polite">${t("loading")}</div>${HIDE?`<p class="wsq-hint">${t("tapReveal")}</p>`:""}</section>\n   <div id="wsqStages">${ST.map((_,i)=>stagePanel(sn,i)).join("")}</div>`
try{const rows=await ayahs(sn,a1,a2)
const tx=document.getElementById("wsqText")
if(!tx)return
tx.innerHTML=rows.map(r=>`<span class="wsq-ay${HIDE?" hid":""}" data-act="rv"><span class="wsq-q">${esc(r.text_ar)}</span><span class="wsq-n">${r.ayah}</span>${TRN&&r.text_en?`<span class="wsq-en" dir="ltr" lang="en">${esc(r.text_en)}</span>`:""}</span>`).join(" ")}catch(e){const tx=document.getElementById("wsqText")
if(tx)tx.textContent=t("loadErr")}}function prGate(key,i){if(key!==dayKey(0))return 0
const d=S.days[key]
if(d&&d.p&&d.p[i])return 0
const td=ptDay(0),now=Date.now()+6e5,at=td[i?i+1:0]
if(!isFinite(at)||at<=now)return 0
return(i===2||i===4)&&td[i]<=now?1:2}function askJoin(key,i){closeSheet()
const ln=L(),q=ln?`${PR[i][1]} starts at ${fmtT(ptDay(0)[i+1])}. Did you combine it with ${PR[i-1][1]}?`:`يدخل وقت ${PR[i][0]} ${fmtT(ptDay(0)[i+1])}. هل جمعتها مع ${PR[i-1][0]}؟`,el=document.createElement("div")
el.id="wsqSheet"
el.className="wsq-sheet"
el.setAttribute("role","dialog")
el.setAttribute("aria-label",q)
el.innerHTML=`<div class="box"><b>${q}</b><div class="opts"><button data-act="pcJoin" data-d="${key}" data-i="${i}">${ln?"Yes, I combined them":"نعم، جمعتهما"}</button><button data-act="pcNo">${ln?"No, not yet":"لا، لم أصلّها بعد"}</button></div></div>`
el.addEventListener("click",ev=>{if(ev.target===el)closeSheet()})
document.body.appendChild(el)
el.querySelector("button").focus()}function openSheet(key,i){closeSheet()
const cur=S.days[key]&&S.days[key].p[i]||0
const el=document.createElement("div")
el.id="wsqSheet"
el.className="wsq-sheet"
el.setAttribute("role","dialog")
el.setAttribute("aria-label",t("pickState"))
el.innerHTML=`<div class="box"><b>${PR[i][L()]} — ${key}</b><div class="opts">${PST.map((s,v)=>`<button class="${cur===v?"on":""}" data-act="pset" data-d="${key}" data-i="${i}" data-v="${v}"><span>${PSYM[v]||"·"}</span>${v===0?L()?"Clear":"مسح":s[L()]}</button>`).join("")}</div></div>`
el.addEventListener("click",ev=>{if(ev.target===el)closeSheet()})
document.body.appendChild(el)
const b=el.querySelector("button.on")||el.querySelector("button")
if(b)b.focus()}const closeSheet=()=>{const e=document.getElementById("wsqSheet")
if(e)e.remove()}
let TC={cls:[],stu:[],prog:{},appr:[],asg:[],mode:"independent",names:{},summary:null,shared:[]},TL=false
async function teacherClasses(){const uid=UID
let cls=[]
try{const ct=await C.sb.from("class_teachers").select("class_id").eq("teacher_id",uid)
const ids=(ct&&ct.data||[]).map(x=>x.class_id)
if(ids.length){const r=await C.sb.from("classes").select("id,name,year_group,school_id").in("id",ids).order("year_group")
cls=r&&r.data||[]}if(!cls.length){const pr=await C.sb.from("profiles").select("school_id").eq("id",uid).maybeSingle()
const sid=pr&&pr.data&&pr.data.school_id
if(sid){const r=await C.sb.from("classes").select("id,name,year_group,school_id").eq("school_id",sid).order("year_group")
cls=r&&r.data||[]}}}catch(e){}return cls}async function loadClass(id){TL=true
const o={cls:TC.cls,stu:[],prog:{},appr:[],asg:[],mode:"independent",names:{},summary:null,shared:[]}
try{const s=await C.sb.from("class_students").select("student_id").eq("class_id",id)
o.stu=(s&&s.data||[]).map(x=>x.student_id)
const m=await C.sb.from("wsq_class").select("mode").eq("class_id",id).maybeSingle()
if(m&&m.data)o.mode=m.data.mode
const a=await C.sb.from("wsq_assign").select("id,surahs,due_at,note,created_at").eq("class_id",id).order("created_at",{ascending:false})
o.asg=a&&a.data||[]
if(o.stu.length){const p=await C.sb.from("profiles").select("id,full_name_ar,full_name_en").in("id",o.stu);(p&&p.data||[]).forEach(x=>{o.names[x.id]=(L()?x.full_name_en||x.full_name_ar:x.full_name_ar||x.full_name_en)||"—"})
const g=await C.sb.from("wsq_progress").select("user_id,surahs,goal,updated_at").in("user_id",o.stu);(g&&g.data||[]).forEach(x=>{o.prog[x.user_id]=x})
const ap=await C.sb.from("wsq_approvals").select("user_id,surah,stage,ok,note,at").in("user_id",o.stu)
o.appr=ap&&ap.data||[]
const sh=await C.sb.from("wsq_habits").select("user_id,days").in("user_id",o.stu)
o.shared=sh&&sh.data||[]}const sm=await C.sb.rpc("wsq_class_summary",{p_class:id,p_from:dayKey(-6)})
o.summary=sm&&sm.data||null}catch(e){}TC=o
TL=false}function tApp(uid,sn,i){return TC.appr.find(a=>a.user_id===uid&&a.surah===sn&&a.stage===i+1)||null}function tEff(uid,sn,i){const p=TC.prog[uid],e=p&&p.surahs&&p.surahs[sn]
const c=e&&e.s&&e.s[i]||0
const a=tApp(uid,sn,i)
if(a&&Date.parse(a.at)>=(e&&e.ct&&e.ct[i]||0))return a.ok?4:5
if(c===2)return TC.mode==="followed"?2:3
return c}function assignedSurahs(){const s=new Set
TC.asg.forEach(a=>(a.surahs||[]).forEach(n=>s.add(n)))
return[...s].sort((a,b)=>a-b)}function stuState(uid){const as=assignedSurahs()
const p=TC.prog[uid]
if(!as.length)return"active"
if(!p)return"new"
const open=as.some(sn=>[0,1,2,3,4].some(i=>!isDone(tEff(uid,sn,i))))
if(!open)return"active"
const days=(Date.now()-Date.parse(p.updated_at))/864e5
return days>7?"stalled":"active"}async function renderTeacher(){const app=document.getElementById("wsqApp")
if(!TC.cls.length&&!TL){TC.cls=await teacherClasses()}if(!TC.cls.length){app.innerHTML=`<section class="wsq-card"><p class="wsq-hint">${t("noCls")}</p><div class="wsq-acts"><button class="wsq-btn" data-act="preview">${t("preview")}</button><a class="wsq-btn ghost" href="#/wasabiqu/tajweed">${t("tajTab")}</a></div></section>`
return}if(!SELCLS||!TC.cls.some(c=>c.id===SELCLS))SELCLS=TC.cls[0].id
app.innerHTML=`<section class="wsq-card"><div class="wsq-row"><h2>${t("tTitle")}</h2><span class="sp"></span><a class="wsq-btn ghost" href="#/wasabiqu/tajweed">${t("tajTab")}</a><button class="wsq-btn ghost" data-act="preview">${t("preview")}</button></div><p class="wsq-hint">${t("loading")}</p></section>`
await loadClass(SELCLS)
drawTeacher()}function drawTeacher(){const app=document.getElementById("wsqApp")
if(!app)return
const as=assignedSurahs()
const pend=[]
TC.stu.forEach(uid=>{const p=TC.prog[uid]
if(!p||!p.surahs)return
Object.keys(p.surahs).forEach(k=>{const e=p.surahs[k];(e.s||[]).forEach((c,i)=>{if(c===2){const a=tApp(uid,+k,i)
if(!a||Date.parse(a.at)<(e.ct&&e.ct[i]||0))pend.push({uid,sn:+k,i})}})})})
const order={stalled:0,new:1,active:2}
const stu=TC.stu.slice().sort((a,b)=>order[stuState(a)]-order[stuState(b)]||String(TC.names[a]).localeCompare(String(TC.names[b]),"ar"))
let h=`<section class="wsq-card"><div class="wsq-row"><h2>${t("tTitle")}</h2><span class="sp"></span><a class="wsq-btn ghost" href="#/wasabiqu/tajweed">${t("tajTab")}</a><button class="wsq-btn ghost" data-act="preview">${t("preview")}</button></div>\n   <label class="wsq-field">${t("cls")}<select id="wsqCls">${TC.cls.map(c=>`<option value="${c.id}" ${c.id===SELCLS?"selected":""}>${esc(c.name)}</option>`).join("")}</select></label>\n   <h3>${t("mode")}</h3><div class="wsq-modes">${Object.keys(MODES).map(m=>`<button class="wsq-modebtn${TC.mode===m?" on":""}" data-act="setMode" data-v="${m}" aria-pressed="${TC.mode===m}"><b>${MODES[m][L()]}</b><small>${MODES[m][2][L()]}</small></button>`).join("")}</div></section>`
h+=`<section class="wsq-card"><h2>${t("pending")} <span class="wsq-count">${pend.length}</span></h2>`+(pend.length?`<ul class="wsq-pend">${pend.map(x=>`<li><div><b>${esc(TC.names[x.uid]||"—")}</b><small>${L()?"":"سورة "}${nm(x.sn)} · ${ST[x.i].n[L()]}</small></div><span><button class="wsq-btn gold" data-act="ap" data-u="${x.uid}" data-n="${x.sn}" data-i="${x.i}" data-v="1">${t("approve")}</button><button class="wsq-btn ghost" data-act="ap" data-u="${x.uid}" data-n="${x.sn}" data-i="${x.i}" data-v="0">${t("redo")}</button></span></li>`).join("")}</ul>`:`<p class="wsq-hint">${t("noPending")}</p>`)+`</section>`
h+=`<section class="wsq-card"><h2>${t("table")}</h2>`+(!TC.stu.length?`<p class="wsq-hint">${t("noStudents")}</p>`:!as.length?`<p class="wsq-hint">${t("noAssigned")}</p>`:`<div class="wsq-scroll"><table class="wsq-tbl"><thead><tr><th>${t("student")}</th><th>${t("status")}</th>${as.map(sn=>`<th>${nm(sn)}</th>`).join("")}</tr></thead><tbody>${stu.map(uid=>{const s=stuState(uid)
return`<tr class="${s}"><th scope="row">${esc(TC.names[uid]||"—")}</th><td><span class="wsq-flag ${s}">${s==="stalled"?t("stalled"):s==="new"?t("notStarted"):t("active")}</span></td>${as.map(sn=>`<td><span class="wsq-pips">${[0,1,2,3,4].map(i=>`<i class="p${tEff(uid,sn,i)}"></i>`).join("")}</span></td>`).join("")}</tr>`}).join("")}</tbody></table></div><p class="wsq-legend"><i class="p0"></i> ${t("s0")} <i class="p1"></i> ${t("s1")} <i class="p2"></i> ${t("s2")} <i class="p3"></i> ${t("s3")} <i class="p4"></i> ${t("s4")} <i class="p5"></i> ${t("s5")}</p>`)+`</section>`
const WSQ_PRESETS=[[1,[1,114,113,112,111,110,109,108]],[2,[107,106,105,104,103,102,101,100,99]],[3,[98,97,96,95,94,93,92,91]],[4,[90,89,88,87,86]],[5,[85,84,83,82,81]],[6,[80,79,78]],[7,[77,76,75,74]],[8,[73,72,71,70]],[9,[69,68,67]],[10,[66,65,64,63,62]],[11,[61,60,59,58]],[12,[57,56,55,54]]]
h+=`<section class="wsq-card"><h2>${t("assignT")}</h2><div class="wsq-assign"><label class="wsq-field">${L()?"Suggested surahs by grade":"سور مقترحة حسب الصف"}<select id="wsqPreset"><option value="">— ${L()?"Choose a grade":"اختر الصف"} —</option>${WSQ_PRESETS.map(([g,list])=>`<option value="${list.join(",")}">${L()?`Grade ${g}`:`الصف ${g}`} (${list.map(nm).join("، ")})</option>`).join("")}</select></label><input class="wsq-in" id="wsqAq" style="margin-top:10px" type="search" placeholder="${t("search")}"><div class="wsq-chips tall" id="wsqAch">${chipsT("")}</div>\n    <div class="wsq-row"><label class="wsq-field">${t("due")}<input type="date" id="wsqDue" class="wsq-in"></label><label class="wsq-field grow">${t("assignNote")}<input id="wsqNote" class="wsq-in" maxlength="200"></label></div><button class="wsq-btn gold" data-act="assign">${t("assignBtn")}</button></div>\n    <h3>${t("assignList")}</h3>`+(TC.asg.length?`<ul class="wsq-asgl">${TC.asg.map(a=>`<li><span><b>${(a.surahs||[]).map(nm).join("، ")}</b>${a.due_at?` · ${t("due")} ${esc(a.due_at)}`:""}${a.note?` · ${esc(a.note)}`:""}</span><button class="wsq-btn ghost" data-act="delAsg" data-id="${a.id}">${t("remove")}</button></li>`).join("")}</ul>`:`<p class="wsq-hint">${t("noAssign")}</p>`)+`</section>`
const sm=TC.summary
h+=`<section class="wsq-card"><h2>${t("habitsT")}</h2><p class="wsq-hint">${t("habitsH")}</p>`
if(sm&&sm.jama!==null&&sm.jama!==undefined){const poss=Math.max(1,sm.reporting*35-(sm.excused||0))
const pc=x=>Math.round((x||0)/poss*100)
h+=`<p><b>${sm.reporting}</b> / ${sm.students} ${t("reporting")}</p><div class="wsq-sums">`+[["jamaShare",sm.jama],["aloneShare",sm.alone],["qadaShare",sm.qada]].map(([k,v])=>`<div><span>${t(k)}</span><b>${pc(v)}%</b>${bar(pc(v),100)}</div>`).join("")+`<div><span>${t("adhShare")}</span><b>${Math.round((sm.adhkar||0)/Math.max(1,sm.reporting*28)*100)}%</b>${bar(sm.adhkar||0,Math.max(1,sm.reporting*28))}</div></div>`}else h+=`<p class="wsq-hint">${t("habitsNone")}${sm?` (${sm.reporting||0}/${sm.students||0})`:""}</p>`
{const rows=TC.stu.map(u=>{const gm=TC.prog[u]&&TC.prog[u].goal&&TC.prog[u].goal.adm||{}
return[u,Object.keys(gm).filter(k=>gm[k]&&gm[k].v).length]}).filter(r=>r[1]>0).sort((a,b)=>b[1]-a[1])
h+=`<h3>${t("adMemT")}</h3>`+(rows.length?`<ul class="wsq-adml">${rows.map(([u,n])=>`<li><span><b>${esc(TC.names[u]||"—")}</b> · ${n}</span></li>`).join("")}</ul>`:`<p class="wsq-hint">${t("nothing")}</p>`)}h+=`<h3>${t("sharedT")} (${TC.shared.length})</h3>`+(TC.shared.length?`<ul class="wsq-asgl">${TC.shared.map(r=>{let j=0,m=0
const keys=[]
for(let o=-6;o<=0;o++)keys.push(dayKey(o))
keys.forEach(k=>{const d=r.days&&r.days[k]
if(d&&d.p)d.p.forEach(v=>{if(v===1)j++
if(v)m++})})
return`<li><span><b>${esc(TC.names[r.user_id]||"—")}</b> · ${t("counts")}: ${j}/35</span></li>`}).join("")}</ul>`:`<p class="wsq-hint">${t("sharedNone")}</p>`)+`</section>`
app.innerHTML=h}function chipsT(q){const o=[]
for(let n=1;n<=114;n++){if(q&&!nm(n).includes(q))continue
o.push(`<button class="wsq-chip${TSEL.has(n)?" on":""}" data-act="tSel" data-n="${n}" aria-pressed="${TSEL.has(n)}">${nm(n)}</button>`)}return o.join("")}async function onClick(e){const b=e.target.closest("[data-act]")
if(!b||!ROOT||!ROOT.contains(b)&&!b.closest("#wsqSheet"))return
const a=b.dataset.act
if(a==="tab"){if(b.dataset.v==="tajweed"){location.hash="#/wasabiqu/tajweed"
return}TAB=b.dataset.v
if(TAB==="adhkar"){rerender()
loadAdQ().then(()=>{if(TAB==="adhkar")rerender()})
return}rerender()
return}if(a==="adk"){ADKIND=+b.dataset.v
rerender()
return}if(tsbAct(a,b))return
if(prAct(a,b))return
if(a==="adFav"){const id=b.dataset.v
FAV.has(id)?FAV.delete(id):FAV.add(id)
favSave()
if(RD)rdRender()
rerender(true)
return}if(a==="wirdGo"){const kd=+b.dataset.v
ADKIND=kd
TAB="adhkar"
rerender()
loadAdQ().then(()=>{const l=adVisible(adOrdered()).map(x=>x.id)
if(!l.length){rerender()
return}RD={i:0,l}
rdRender()})
return}if(a==="rdOpen"){const l=adVisible(adOrdered()).map(x=>x.id)
if(!l.length)return
RD={i:0,l}
rdRender()
return}if(a==="rdX"){rdClose(false)
return}if(a==="rdC"&&RD){const x=ADK.find(z=>z.id===RD.l[RD.i])
if(!x)return
const tot=adTot(x),n=ADCNT[ck(x)]||0
if(n>=tot)return
ADCNT[ck(x)]=n+1
cntSave()
try{if(navigator.vibrate)navigator.vibrate(n+1>=tot?[60,60,120]:30)}catch(e){}rdRender()
return}if(a==="rdZ"&&RD){RDP.z=Math.max(.8,Math.min(1.5,Math.round((RDP.z+ +b.dataset.v*.1)*10)/10))
rdSavePrefs()
rdRender()
return}if(a==="rdNt"&&RD){RDP.n=!rdNight()
rdSavePrefs()
rdRender()
return}if(a==="rdD"&&RD){const x=ADK.find(z=>z.id===RD.l[RD.i])
if(x){ADCNT[ck(x)]=1
cntSave()}rdRender()
return}if(a==="rdP"&&RD){if(RD.i>0){RD.i--
rdRender()}return}if(a==="rdN"&&RD){const x=ADK.find(z=>z.id===RD.l[RD.i])
if(x&&!x.c){ADCNT[ck(x)]=1
cntSave()}if(RD.i<RD.l.length-1){RD.i++
rdRender()}else rdClose(true)
return}if(a==="adFull"){ADFULL[ADKIND]=!ADFULL[ADKIND]
rerender()
return}if(a==="adHide"){const id=b.dataset.v
ADHIDE.has(id)?ADHIDE.delete(id):ADHIDE.add(id)
rerender()
return}if(a==="adPeek"){const el=b
el.classList.toggle("peek")
return}if(a==="adMem"){const id=b.dataset.v
S.goal.adm=S.goal.adm||{}
const v=adMem(id)?0:1
S.goal.adm[id]={v,t:Date.now()}
if(v)ADHIDE.delete(id)
save()
if(v)toast(t("adMemToast"))
rerender()
return}if(a==="cnt"){const x=ADK.find(z=>z.id===b.dataset.v)
if(!x)return
const tot=adTot(x)
const n=ADCNT[ck(x)]||0
if(!x.c){ADCNT[ck(x)]=n?0:1
cntSave()
const w=b.closest(".wsq-cntw")
if(w)w.outerHTML=cntHtml(x)
adRing()
return}if(n>=tot)return
ADCNT[ck(x)]=n+1
cntSave()
const segs=Array.isArray(x.c)?x.c:[x.c]
let acc=0,edge=false
for(const g of segs){acc+=g
if(acc===n+1)edge=true}try{if(edge&&navigator.vibrate)navigator.vibrate(n+1>=tot?[60,60,120]:60)}catch(e){}const w=b.closest(".wsq-cntw")
if(w)w.outerHTML=cntHtml(x)
adRing()
return}if(a==="cntR"){const x=ADK.find(z=>z.id===b.dataset.v)
if(!x)return
delete ADCNT[ck(x)]
cntSave()
const w=b.closest(".wsq-cntw")
if(w)w.outerHTML=cntHtml(x)
adRing()
return}if(a==="adtr"){ADTRON=!ADTRON
try{localStorage.setItem("hiraa-wsq-tr",ADTRON?"1":"0")}catch(e){}rerender()
return}if(a==="pc"){const k=b.dataset.d,i=+b.dataset.i,g=prGate(k,i)
if(g===2){const at=fmtT(ptDay(0)[i?i+1:0])
toast(L()?`${PR[i][1]} starts at ${at}`:`${PR[i][0]}: يدخل وقتها ${at}`)
return}if(g===1){askJoin(k,i)
return}openSheet(k,i)
return}if(a==="pcJoin"){openSheet(b.dataset.d,+b.dataset.i)
return}if(a==="pcNo"){closeSheet()
return}if(a==="pset"){setPrayer(b.dataset.d,+b.dataset.i,+b.dataset.v)
closeSheet()
rerender()
return}if(a==="ad"){const d=S.days[b.dataset.d]
const cur=d?d.a[+b.dataset.i]:0
setAdhkar(b.dataset.d,+b.dataset.i,cur?0:1)
rerender()
return}if(a==="picker"){const el=document.getElementById("wsqPicker")
if(el){el.innerHTML=pickerHtml()
const q=document.getElementById("wsqQ")
if(q)q.focus()}return}if(a==="printQuran"){printQuranReport()
return}if(a==="pickerClose"){const el=document.getElementById("wsqPicker")
if(el)el.innerHTML=""
return}if(a==="pickTab"){PICK=b.dataset.v
document.getElementById("wsqPicker").innerHTML=pickerHtml()
return}if(a==="togSurah"){const n=+b.dataset.n
if(S.surahs[n]){const e2=S.surahs[n]
const started=e2.s.some(x=>x)||e2.n&&(e2.n.und||e2.n.tad)
if(hz(n)&&HZ.S[n]){toast(t("hzKept"))
return}if(started&&!confirm(L()?"Remove this surah and its progress?":"إزالة هذه السورة مع تقدّمها؟"))return
delete S.surahs[n]}else ent(n,true)
touch()
save()
rerender(true)
return}if(a==="st"){setStage(+b.dataset.n,+b.dataset.i,+b.dataset.v)
renderSurah(+b.dataset.n)
return}if(a==="khD"){KHF.d=+b.dataset.v
rerender(true)
return}if(a==="khGo"){const f=Math.max(1,Math.min(MP,Math.round(+(document.getElementById("wsqKhF")||{}).value||1)))
khSet({d:KHF.d,f,done:f-1,last:"",prev:null,off:0})
rerender(true)
return}if(a==="khOk"){khMark()
toast(t("khDone"))
rerender(true)
return}if(a==="khUndo"){const k=S.goal.kh
if(k&&k.prev)khSet({done:k.prev[0],last:k.prev[1],prev:null})
rerender(true)
return}if(a==="khStop"){if(!confirm(t("khStopQ")))return
khSet({off:1})
rerender(true)
return}if(a==="khNew"){KHF.f=1
khSet({off:1})
rerender(true)
return}if(a==="hzKnow"){const n=+b.dataset.n
b.disabled=true
if(!HZ||!await HZ.known([n])){b.disabled=false
toast(t("err"))
return}touch()
await loadHz()
toast(t("saved"))
renderSurah(n)
return}if(a==="rev"||a==="revHard"){reviewDone(+b.dataset.n,a==="revHard")
renderSurah(+b.dataset.n)
return}if(a==="note"){const n=+b.dataset.n,k=b.dataset.k,i=+b.dataset.i
const ta=document.getElementById("wsqN"+i)
const e2=ent(n,true)
e2.n=e2.n||{}
e2.n[k]=(ta.value||"").slice(0,600)
e2.t=Date.now()
touch()
save()
toast(t("saved"))
return}if(a==="seg"){SEGI=+b.dataset.v
renderSurah(curSurah())
return}if(a==="hide"){HIDE=!HIDE
renderSurah(curSurah())
return}if(a==="tr"){TRN=!TRN
renderSurah(curSurah())
return}if(a==="rv"){const el=b.closest(".wsq-ay")
if(el&&HIDE)el.classList.toggle("hid")
return}if(a==="saveRep"){const ta=document.getElementById("wsqRep")
S.goal.rep=S.goal.rep||{}
S.goal.rep[ta.dataset.wk]=(ta.value||"").slice(0,800)
const ks=Object.keys(S.goal.rep).sort()
while(ks.length>12)delete S.goal.rep[ks.shift()]
save()
toast(t("saved"))
return}if(a==="preview"){PREVIEW=!PREVIEW
rerender()
return}if(a==="setMode"){const m=b.dataset.v
const c=TC.cls.find(x=>x.id===SELCLS)
if(!c)return
const r=await C.sb.from("wsq_class").upsert({class_id:SELCLS,school_id:c.school_id,mode:m,updated_by:UID,updated_at:(new Date).toISOString()})
if(r&&r.error){toast(t("err"))
return}TC.mode=m
toast(t("modeSaved"))
drawTeacher()
return}if(a==="tSel"){const n=+b.dataset.n
TSEL.has(n)?TSEL.delete(n):TSEL.add(n)
b.classList.toggle("on")
b.setAttribute("aria-pressed",TSEL.has(n))
return}if(a==="assign"){if(!TSEL.size){toast(t("assignPick"))
return}const c=TC.cls.find(x=>x.id===SELCLS)
const r=await C.sb.from("wsq_assign").insert({school_id:c.school_id,class_id:SELCLS,surahs:[...TSEL].sort((x,y)=>x-y),due_at:document.getElementById("wsqDue").value||null,note:(document.getElementById("wsqNote").value||"").trim()||null,created_by:UID})
if(r&&r.error){toast(t("err"))
return}TSEL=new Set
await loadClass(SELCLS)
drawTeacher()
return}if(a==="delAsg"){if(!confirm(t("delQ")))return
await C.sb.from("wsq_assign").delete().eq("id",b.dataset.id)
await loadClass(SELCLS)
drawTeacher()
return}if(a==="ap"){const ok=b.dataset.v==="1"
let note=null
if(!ok){const x=prompt(t("redoNote"))
if(x===null)return
note=(x||"").trim().slice(0,300)||null}const r=await C.sb.from("wsq_approvals").upsert({user_id:b.dataset.u,surah:+b.dataset.n,stage:+b.dataset.i+1,ok,note,by:UID,at:(new Date).toISOString()})
if(r&&r.error){toast(t("err"))
return}await loadClass(SELCLS)
drawTeacher()
return}}function onInput(e){const el=e.target
if(el.id==="ctQi"){clearTimeout(geoShow.h)
geoShow.h=setTimeout(()=>geoShow(el.value),180)
return}if(el.id==="wsqKhF"){KHF.f=Math.max(1,Math.min(MP,Math.round(+el.value)||1))
const x=document.querySelector("#wsqKhE b")
if(x)x.textContent=khFinish(MP-KHF.f+1,KHF.d)
return}if(el.id==="wsqQ"){PQ=el.value.trim()
const p=document.getElementById("wsqPicker")
if(p){const pos=el.selectionStart
p.innerHTML=pickerHtml()
const q=document.getElementById("wsqQ")
q.focus()
try{q.setSelectionRange(pos,pos)}catch(x){}}}if(el.id==="wsqAdQ"){ADQS=el.value
const r=document.getElementById("wsqAdRes"),m=document.getElementById("wsqAdMain")
if(r)r.innerHTML=ADQS.trim()?adSearchHtml():""
if(m)m.hidden=!!ADQS.trim()
return}if(el.id==="wsqAq"){const c=document.getElementById("wsqAch")
if(c)c.innerHTML=chipsT(el.value.trim())}}async function onChange(e){const el=e.target
if(el.id==="wsqShare"){const prev=S.share
S.share=el.checked
try{localStorage.setItem(KEY(),JSON.stringify(S))}catch(x){}const ok=await pushRemote()
if(!ok){S.share=prev
el.checked=prev
toast(t("err"))}else toast(t("saved"))}if(el.id==="wsqGrade"){S.goal.grade=+el.value||0
save()
rerender()}if(el.id==="wsqCls"){SELCLS=el.value
renderTeacher()}if(el.id==="wsqPreset"){const v=el.value
if(!v)return
TSEL=new Set(v.split(",").map(Number).filter(n=>n>=1&&n<=114))
const c=document.getElementById("wsqAch"),q=document.getElementById("wsqAq")
if(q)q.value=""
if(c){c.innerHTML=chipsT("")
const f=c.querySelector(".on")
if(f)c.scrollTop=f.offsetTop-c.offsetTop-6}toast(L()?"Preset surahs selected":"حُدّدت السور المقترحة")}}function printQuranReport(){const mine=mySurahs(),w=window.open("","_blank"),HP=window.HiraaPrint
if(!w){toast(L()?"Allow pop-ups to open the report.":"اسمح بالنوافذ المنبثقة لفتح التقرير.")
return}const rows=mine.map(sn=>{const e=ent(sn,false)||{},nd=e.n&&e.n.und||"",td=e.n&&e.n.tad||""
return`<tr><td><b>${L()?"":"سورة "}${esc(nm(sn))}</b></td>${[0,1,2,3,4].map(i=>`<td>${esc(stLabel(eff(sn,i)))}</td>`).join("")}<td>${esc(nd||"—")}</td><td>${esc(td||"—")}</td></tr>`}).join("")
const dir=L()?"ltr":"rtl",lang=L()?"en":"ar"
const title=L()?"My Qur’an Report":"تقريري القرآني"
const note=L()?"This report includes Qur’an progress and reflections only. Personal prayer and adhkar logs are kept private and excluded.":"يشمل هذا التقرير تقدّم القرآن الكريم وتأملات الفهم والتدبّر فقط، ولا يتضمّن سجل الصلاة والأذكار الشخصي."
w.document.write(`<!doctype html><html lang="${lang}" dir="${dir}"><head><meta charset="utf-8"><title>${title}</title><style>${HP?HP.fonts():""}body{font-family:Alexandria,system-ui,-apple-system,sans-serif;padding:24px;color:#142033;line-height:1.6}h1{margin:0 0 6px;font-size:22px}.nt{margin:0 0 16px;padding:10px 14px;border-radius:8px;background:#f1f5f9;font-size:13px}table{width:100%;border-collapse:collapse;font-size:13px}th,td{border:1px solid #cbd5e1;padding:8px;text-align:start;vertical-align:top}th{background:#e2e8f0}</style></head><body><h1>${title}</h1><p class="nt">${note}</p><table><thead><tr><th>${t("surahs")}</th>${ST.map(s=>`<th>${esc(s.n[L()])}</th>`).join("")}<th>${L()?"Understanding":"الفهم"}</th><th>${L()?"Reflection / action":"التدبّر والعمل"}</th></tr></thead><tbody>${rows||`<tr><td colspan="8">${t("noSurahs")}</td></tr>`}</tbody></table></body></html>`)
w.document.close()
w.focus()
HP?HP.go(w):setTimeout(()=>w.print(),250)}let CURSN=0
const curSurah=()=>CURSN
function ringUpdate(){const el=document.getElementById("wsqRing")
if(!el)return
const d=S&&S.days&&S.days[dayKey(0)]||{p:[0,0,0,0,0]}
const n=(d.p||[]).filter(x=>x>=1&&x<=3).length
el.style.setProperty("--r",Math.round(n/5*100)+"%")
el.innerHTML=`<b>${n}<small>/5</small></b><span>${L()?"prayers today":"صلوات اليوم"}</span>`}function rerender(keepPicker){const app=document.getElementById("wsqApp")
if(!app)return
ringUpdate()
if(staff()&&!PREVIEW){renderTeacher()
return}if(curSurah()){renderSurah(curSurah())
return}const pk=document.getElementById("wsqPicker")
const open=keepPicker&&pk&&pk.innerHTML
app.innerHTML=tabsBar()+(TAB==="today"?viewToday():TAB==="week"?viewWeek():TAB==="surahs"?viewSurahs():TAB==="adhkar"?viewAdhkar():TAB==="tsb"?viewTsb():TAB==="pray"?viewPray():TAB==="cal"?viewCal():viewMe())
try{prStart()}catch(e){}try{const on=app.querySelector(".wsq-tab.on")
if(on&&on.scrollIntoView)on.scrollIntoView({inline:"center",block:"nearest"})}catch(e){}if(open){const el=document.getElementById("wsqPicker")
if(el){el.innerHTML=pickerHtml()}}}window.HiraaWasabiqu=async function(ctx){C=ctx
const parts=ctx.parts||[]
const uid=sess()?sess().user.id:"anon"
CURSN=parts[1]==="surah"&&+parts[2]||0
if(uid!==UID||!S){UID=uid
loadLocal()
REMOTE_FOR=null}HZ=null
ctx.h(`${head()}<div class="wsq ${tier()}" id="wsq" dir="${L()?"ltr":"rtl"}" lang="${L()?"en":"ar"}"><div class="wsq-wrap"><div id="wsqApp"><p class="wsq-hint">${t("loading")}</p></div></div></div>`)
ROOT=document.getElementById("wsq")
ROOT.addEventListener("click",onClick)
ROOT.addEventListener("input",onInput)
ROOT.addEventListener("change",onChange)
document.removeEventListener("click",docClick)
document.addEventListener("click",docClick)
const lim=p=>Promise.race([p,new Promise(r=>setTimeout(r,4e3))])
try{await lim(loadRemote())}catch(e){console.warn("wsq remote",e)}try{await lim(loadContext())}catch(e){console.warn("wsq context",e)}try{await lim(loadHz())}catch(e){console.warn("wsq hifz",e)}if(!document.getElementById("wsq"))return
if(ROOT)ROOT.className="wsq "+tier()
try{const kh=+(ctx.params&&ctx.params.get("kh")||0)
if(kh&&!staff()){const K=khNow()
TAB="today"
if(K&&kh===K.b){khMark(kh)
toast(t("khDone"))}try{history.replaceState(history.state,"","#/wasabiqu")}catch(e){}}if(parts[1]==="surah"&&parts[2]){SEGI=0
await renderSurah(+parts[2])
return}rerender()}catch(e){console.error("wsq render",e)
const ap=document.getElementById("wsqApp")
if(ap)ap.innerHTML='<p class="wsq-hint">'+(L()?"Something went wrong while opening this page.":"تعذّر فتح هذه الصفحة.")+'</p><p><button type="button" class="wsq-btn" id="wsqReload">'+(L()?"Try again":"أعد المحاولة")+"</button></p>"
const b=document.getElementById("wsqReload")
if(b)b.onclick=()=>{location.reload()}}}
function docClick(e){const s=document.getElementById("wsqSheet")
if(s&&e.target.closest("#wsqSheet [data-act]"))onClick(e)}window.HiraaWasabiquMini=function(uid){try{const o=JSON.parse(localStorage.getItem("hiraa-wsq-"+(uid||"anon"))||"{}")
const d=(o.days||{})[dayKey(0)]
const pr=d&&d.p?d.p.filter(x=>x).length:0
const dn=dayNum()
const due=Object.keys(o.surahs||{}).filter(k=>{const r=o.surahs[k].rev
return r&&r[1]<=dn}).length
return{pr,due}}catch(e){return{pr:0,due:0}}}
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeSheet()})})();(function(){"use strict"
const T={isl:["التربية الإسلامية","Islamic Education"],ar:["اللغة العربية","Arabic"],soc:["الدراسات الاجتماعية","Social Studies"],tajweed:["التجويد","Tajwīd"],placeBtn:["اختبار تحديد المستوى","Placement test"],cont:["تابع من الدرجة","Continue at step"],refs:["المراجع: تحفة الأطفال والغلمان في تجويد القرآن (الجمزوري)، والمقدمة الجزرية (ابن الجزري)، وهداية القاري إلى تجويد كلام الباري (المرصفي).","Sources: Tuḥfat al-Aṭfāl (al-Jamzūrī), al-Muqaddimah al-Jazariyyah (Ibn al-Jazarī), Hidāyat al-Qārī (al-Marṣafī)."],progress:["تقدّمي","My progress"],got:["نلته","Earned"],gotF:["نلتها","Earned"],after:["بعد الدرجة","after step"],reset:["ابدأ الدورة من جديد","Start the course again"],resetQ:["سيُمحى تقدّمك في هذه الدورة. هل تريد المتابعة؟","This clears your progress in this course. Continue?"],finalGo:["ابدأ الاختبار النهائي","Take the final test"],revCourse:["راجع الدورة","Review the course"],notYet:["لم تبدأ بعد","Not started yet"],nextUp:["درجتك التالية","Your next step"],toCourse:["العودة إلى أتقن تلاوتك","Back to Tajwīd"],ofW:["من","of"],teacher:["وضع المعلم: فتح كل الدرجات","Teacher mode: unlock all steps"],teacherOn:["وضع المعلم مفعّل","Teacher mode on"],start:["ابدأ هنا","Start here"],locked:["مقفلة","Locked"],open:["مفتوحة","Open"],rest:["استراحة","Checkpoint"],restSub:["اختبار قصير على هذا المستوى يمنحك","A short test on this level that earns you the"],summit:["قمة الدورة","The Summit"],summitSub:["الاختبار النهائي وشهادة إتمام الدورة","Final test and course certificate"],takeTest:["ابدأ الاختبار","Start test"],stepOf:["الدرجة","Step"],goal:["هدف الدرجة","Learning goal"],crit:["معايير النجاح","Success criteria"],parts:[["تعلّم","أمثلة","تدرّب","اختبر نفسك"],["Learn","Examples","Practise","Check"]],prev:["السابق","Back"],next:["التالي","Next"],toEx:["إلى الأمثلة","To examples"],backLearn:["العودة إلى الشرح","Back to learning"],toPr:["إلى التدريب","To practice"],backEx:["العودة إلى الأمثلة","Back to examples"],toQuiz:["إلى الاختبار","To the quiz"],reveal:["اكشف الجواب","Show the answer"],exTitle:["الأمثلة من القرآن الكريم","Examples from the Qur’an"],exHint:["الكلمة المظلّلة موضع الحكم. استمع، ثم ردّد بعد الشيخ.","The highlighted word shows the rule. Listen, then repeat after the Sheikh."],rep:["التكرار:","Repeat:"],once:["مرة","Once"],times:["مرات","times"],slow:["أبطأ","Slower"],listen:["استمع","Listen"],stop:["إيقاف","Stop"],surah:["سورة","Sūrat"],ayah:["الآية","āyah"],prTitle:["تدرّب","Practise"],prHint:["أكمل الأنشطة، ثم انتقل إلى الاختبار.","Complete the activities, then go to the quiz."],sortHint:["اضغط على البطاقة، ثم اضغط على السلة المناسبة.","Tap a card, then tap the right basket."],pickFirst:["اختر بطاقة أولًا.","Choose a card first."],right:["صحيح!","Correct!"],wrongTry:["ليست هنا. حاول مرة أخرى.","Not this one. Try again."],allSorted:["أحسنت! صنّفتها كلها صحيحة.","Well done! All sorted correctly."],tapHint:["اضغط على الموضع الصحيح في الآية.","Tap the right place in the āyah."],tapOk:["أحسنت!","Well done!"],tapNo:["ليس هنا الحكم المطلوب. حاول مرة أخرى.","That is not the rule we want. Try again."],tapAll:["وجدتها كلها!","You found them all!"],ordOk:["صحيح، تابع.","Correct, keep going."],ordDone:["ممتاز! الترتيب صحيح.","Excellent! The order is right."],ordNo:["ليس هذا التالي. حاول مرة أخرى.","Not the next one. Try again."],redo:["أعد النشاط","Redo"],qTitle:["اختبر نفسك","Check yourself"],qOf:["السؤال","Question"],from:["من","of"],need:["تحتاج {p} إجابات صحيحة من {n} لتصعد.","You need {p} out of {n} to climb."],viewTx:["عرض النص","View the text"],nextQ:["السؤال التالي","Next question"],result:["النتيجة","Result"],okAns:["إجابة صحيحة. ","Correct. "],rightIs:["الإجابة الصحيحة: ","The right answer: "],climbed:["أحسنت! صعدتَ الدرجة","Well done! You climbed step"],almost:["قاربت! راجع ثم حاول مرة أخرى","Nearly! Review and try again"],opened:["درجتك التالية بانتظارك.","Your next step is waiting."],needRest:["أكملت درجات المستوى، وبقي اختبار الاستراحة لتنال وسامه.","You finished the level. Take the checkpoint test to earn its medal."],allDone:["أكملت الدرجات كلها! بقي الاختبار النهائي.","All steps done! The final test is waiting."],seeLadder:["انظر إلى الدرجات","See all steps"],nextStep:["الدرجة التالية","Next step"],review:["راجع الشرح","Review"],retry:["أعد الاختبار","Retry"],placeTitle:["اختبار تحديد المستوى","Placement test"],placeHint:["أجب بما تعرف، ولا بأس إن اخترت «لا أعرف بعد».","Answer what you know: “I don’t know yet” is fine."],texts:["نصوص","texts"],myGrade:["ابدأ بنصوص صفّك:","Start with your grade:"],grConfirm:["سيُفتح لك أول نص في صفّك وما قبله. هل تريد المتابعة؟","This opens the first text of your grade and everything before it. Continue?"],suggested:["مكانك المقترح:","Suggested start:"],startAt:["ابدأ من الدرجة","Start at step"],testT:["اختبار","Test"],testNeed:["تحتاج 80% لتنجح.","You need 80% to pass."],passedTest:["نجحت في الاختبار!","You passed!"],medalGot:["حصلت على","You earned the"],certT:["شهادة إتمام","Certificate of Completion"],certName:["اكتب اسمك كما تريده في الشهادة","Type your name for the certificate"],showCert:["اعرض الشهادة","Show certificate"],date:["التاريخ","Date"],enOn:["اشرح لي بالإنجليزية","Explain in English"],enOff:["إخفاء الإنجليزية","Hide English"],glos:["مسرد المصطلحات","Glossary"],glosH:["المصطلحات الأساسية في هذه الدورة بالعربية والإنجليزية، مع رقم الدرجة التي تشرحها.","Key terms of this course in Arabic and English, with the step that teaches each."],glosQ:["ابحث عن مصطلح…","Search a term…"],glosNone:["لا مسرد لهذه الدورة بعد.","No glossary for this course yet."],lvCert:["شهادة المستوى","Level certificate"],lvCertH:["شهادة اجتياز مستوى","Level Certificate"],lvCertP:["اجتاز بنجاح اختبار","has passed the test of"],lvSteps:["درجات","steps"],lvCertP2:["ونال وسامه.","and earned its medal."],print:["اطبع","Print"],prevStep:["الدرجة السابقة","Previous step"],boardB:["السبورة","Board"],asgT:["تكليف فصل بهذه الدورة","Assign this course to a class"],cls:["الفصل","Class"],allSt:["كل طلابي","All my students"],asgWhat:["المطلوب","What"],asgAll:["الدورة كاملة","Whole course"],asgDue:["حتى","Due"],asgNote:["ملاحظة للطلاب","Note to students"],asgAdd:["كلِّف الفصل","Assign"],asgDel:["حذف","Delete"],asgDelQ:["حذف هذا التكليف؟","Delete this assignment?"],asgNone:["لا تكليفات لهذه الدورة بعد.","No assignments for this course yet."],pickCls:["اختر الفصل أولًا.","Choose a class first."],asgFrom:["مهمة من معلمك","Task from your teacher"],asgDone:["منجزة","done"],asgGo:["أكمل المهمة","Continue"],repProg:["تقدم الطلاب","Student progress"],missT:["أكثر الأسئلة خطأً","Most-missed questions"],missH:["عدد الطلاب الذين أخطؤوا في كل سؤال (في اختبار الدرجة أو المراجعة). أعد شرح ما يتكرر فيه الخطأ.","How many students missed each question (step quiz or review). Re-teach what recurs."],qCol:["السؤال","Question"],rightAns:["الجواب الصحيح","Correct answer"],missN:["عدد من أخطأ فيه","Students who missed it"],stud:["",""],noMiss:["لم تُسجَّل أخطاء بعد.","No mistakes recorded yet."],revT:["مراجعة اليوم","Today’s review"],revToday:["مراجعة اليوم جاهزة","Today’s review is ready"],revNone:["لا مراجعة اليوم، أحسنت","No review due today, well done"],revSteps:["حان وقت مراجعتها؛ أسئلة قليلة تثبّت ما تعلمته.","due: a few questions to make it stick."],revNext:["المراجعة القادمة","Next review"],revStart:["ابدأ المراجعة","Start review"],revHint:["تنجح مراجعة الدرجة بـ80% من أسئلتها","A step’s review passes at 80% of its questions"],revAll:["ممتاز! ثبتت المعلومات، وستعود إليك بعد مدة أطول.","Excellent! These will come back after a longer gap."],revSome:["أحسنت، وما أخطأت فيه سيعود إليك غدًا.","Good: what you missed comes back tomorrow."],revGoBack:["ارجع إلى هذه الدرجات:","Revisit these steps:"],rcHint:["اقرأ الصدر، واختر العجز الصحيح من حفظك.","Read the first half and pick the right second half."],hifzGot:["حفظتَ أبيات هذه الدرجة","You have memorised these verses"],hifzRetry:["أعد التسميع لتنال قنديل الحفظ (خطأ واحد على الأكثر).","Recite again to earn the memorisation lantern (at most one mistake)."],pMas:["متقنة","Mastered"],pFix:["ثابتة","Secure"],pas3:["اجتزتها","Passed"],mHow:["كيف أصل إلى الإتقان؟","How do I reach mastery?"],mHowP:["تجتاز الدرجة حين تجيب عن 80% من أسئلتها (4 من 5) من أول محاولة لكل سؤال. ثم تعود إليك أسئلتها على فترات تتباعد: بعد يوم، ثم 3 أيام، ثم أسبوع، ثم أسبوعين، ثم شهر. إذا نجحت في مراجعتين متباعدتين صارت الدرجة متقنة، وإذا نجحت في أربع صارت ثابتة. وإذا نسيت رجعت مرحلتين وعادت إليك غدًا.","You pass a step with 80% of its questions (4 out of 5) right on the first try. Its questions then return at growing gaps: 1 day, 3 days, a week, two weeks, a month. Two successful spaced reviews make a step mastered, four make it secure. If you forget, it drops back two stages and returns tomorrow."],redoQ:["نعيد سؤالًا أخطأت فيه","Another go at a question you missed"],mixQ:["سؤال للتذكير من الدرجة","A reminder question from step"],mixN:["لا يُحسب في نتيجتك","It does not count towards your score"],whyT:["اقرأ الشرح مرة أخرى","Read the explanation again"],firstTry:["من أول محاولة","on the first try"],backTom:["ستعود إليك أسئلة هذه الدرجة غدًا، ثم على فترات أطول حتى تثبت.","Questions from this step return tomorrow, then at longer gaps until they stick."],tryEx:["ابدأ من الأمثلة","Start with the examples"],stuckH:["لم تكتمل بعد، ولا بأس. اقرأ الأمثلة بهدوء ثم أعد الاختبار؛ ستجد فيه أسئلة جديدة.","Not there yet, and that is fine. Go through the examples calmly, then try again with some new questions."],newQs:["ستجد في المحاولة القادمة أسئلة جديدة مع ما أخطأت فيه.","The next try mixes new questions with the ones you missed."],placeGap:["راجع أيضًا ما أخطأت فيه قبلها:","Also revisit what you missed before it:"],mapT:["صورة الدورة درجة درجة","The course, step by step"],mapH:["كم طالبًا اجتاز كل درجة وأتقنها، ومن حاول مرتين أو أكثر ولم يجتزها بعد.","How many students passed and mastered each step, and who has tried twice or more without passing."],helpN:["يحتاجون دعمًا","Need support"],helpS:["يحتاج دعمًا في","Needs support at"],psN:["اجتازها","Passed"],msN:["أتقنها","Mastered"],tools:["أدوات الدرجة","Step tools"],toolC:["الدورة","Course"],toolE:["English","English"],toolG:["المسرد","Glossary"],exitQ:["إنهاء","Exit"],certWhen:["الشهادة لمن اجتاز درجات الدورة كلها ونجح في الاختبار النهائي.","The certificate is for passing every step and the final test."],certLeft:["نجحت في الاختبار النهائي. لتنال الشهادة بقي أن تجتاز","You passed the final test. To earn the certificate, pass"],certGo:["أكمل درجاتك","Finish your steps"],finOk:["نجحت في الاختبار","Test passed"],actAll:["أكملت الأنشطة كلها. أنت جاهز للاختبار.","All activities done. You are ready for the quiz."],actDone:["أكملته","Done"],foot:["وسابقوا · أتقن تلاوتك · نصوص الآيات من مصحف المنصة، والتلاوة للشيخ خليفة الطنيجي.","Wa Sābiqū · Master Recitation · Qur’an text from the platform’s Muṣḥaf; recitation by Sheikh Khalifa Al-Tunaiji."],rparts:[["اقرأ","أجب"],["Read","Answer"]],toQs:["إلى الأسئلة","To the questions"],showText:["اعرض النص","Show the text"],bookP:["ص","p."],model:["اكشف الإجابة النموذجية","Show the model answer"],myAns:["اكتب إجابتك هنا…","Write your answer here…"],finish:["أنهيت الأسئلة","I have finished"],rNeed:["أجب عن أسئلة الاختيار كلها؛ تصعد إذا أخطأت في سؤال واحد على الأكثر.","Answer all the multiple-choice questions; you climb with at most one mistake."],rLeft:["بقي أسئلة اختيار لم تُجب عنها.","Some multiple-choice questions are still unanswered."],tNote:["ملاحظة للمعلم","Teacher note"],ordHint:["اضغط على البطاقات بالترتيب الصحيح.","Tap the cards in the right order."],loLinksT:["نواتج التعلّم المرتبطة","Linked learning outcomes"]}
const LBL={عبارة:"Phrase",مثل:"Proverb",آية:"Āyah",مثال:"Example",بيت:"Verse",شطر:"Half-verse",سؤال:"Question",موقف:"Case",قمرية:"Moon",شمسية:"Sun",فعل:"Verb",مثلان:"Mithlayn",متجانسان:"Mutajānisayn",متقاربان:"Mutaqāribayn",لين:"Līn",متصل:"Muttaṣil",منفصل:"Munfaṣil",عارض:"‘Āriḍ",بدل:"Badal",كلمي:"Word",حرفي:"Letter",طبيعي:"Natural",مخارج:"Makhārij",قلقلة:"Qalqalah",صفير:"Ṣafīr"}
const SUBJ=[{id:"isl",c:"var(--sjc)",s:"var(--sjs)",courses:[{t:["التجويد","Tajwīd"],d:["أحكام النون والميم والمدود والمخارج، مع تلاوة الشيخ الطنيجي","Nūn, mīm, madd and articulation, with Sheikh Al-Tunaiji’s recitation"],live:1,id:"tajweed",g:"4–12",tk:"school",n:17,icon:"wave"}]}]
const LAMP='<svg class="lamp" width="18" height="18" viewBox="0 0 36 36" aria-hidden="true"><g transform="scale(1.5)" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1.800v2.200M8.300 7.600C8.600 5.300 10 4 12 4s3.400 1.300 3.700 3.600"/><path d="M6.800 7.600h10.400l-1.700 10.800h-7zM8 21.500h8M9.200 18.400v3.100M14.800 18.400v3.100"/><path d="M12 10.600c1.500 1.600 1.900 2.400 1.900 3.300a1.900 1.900 0 0 1-3.800 0c0-.9.4-1.700 1.900-3.300z"/></g></svg>'
const ICONS={star:'<g transform="scale(1.5)" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1.800v2.200M8.300 7.600C8.600 5.300 10 4 12 4s3.400 1.300 3.700 3.600"/><path d="M6.800 7.600h10.400l-1.700 10.800h-7zM8 21.500h8M9.200 18.400v3.100M14.800 18.400v3.100"/><path d="M12 10.600c1.500 1.600 1.900 2.400 1.900 3.300a1.900 1.900 0 0 1-3.800 0c0-.9.4-1.700 1.900-3.300z"/></g>'}
T.report=["تقرير الطلاب","Student report"]
T.repT=["تقرير الدورة","Course report"]
T.student=["الطالب","Student"]
T.steps=["الدرجات","Steps"]
T.curStep=["الدرجة الحالية","Current step"]
T.medals=["الأوسمة","Medals"]
T.updated=["آخر نشاط","Last active"]
T.noData=["لا يوجد تقدم مسجل لطلابك بعد.","No progress recorded for your students yet."]
T.loading=["جارٍ التحميل…","Loading…"]
T.signHint=["سجّل الدخول ليُحفظ تقدّمك ويراه معلمك.","Sign in to save your progress and share it with your teacher."]
T.tgB=["كلّفهم بهذه الدرجة","Assign this step to them"]
T.tgB1=["كلّفه بهذه الدرجة","Assign this step"]
T.tgPick=["اختر فصلًا من أعلى الصفحة لتكلّف من يحتاجون دعمًا بالدرجة التي تعثّروا فيها.","Pick a class at the top of the page to assign a step to the students who need help with it."]
T.tgWho=["من يُكلَّف؟","Who gets it?"]
T.tgOpen=["مكلَّف حتى","Assigned until"]
T.tgPriv=["يصل إشعار إلى من تختارهم وحدهم، ولا يظهر التكليف لبقية الفصل.","Only the students you pick are notified. The rest of the class does not see it."]
T.tgDue=["آخر موعد","Due date"]
T.tgSend=["أرسل التكليف","Send"]
T.tgCancel=["إلغاء","Cancel"]
T.tgOk=["أُرسل التكليف","Sent"]
T.tgClose=["تم","Done"]
T.tgNone=["اختر طالبًا واحدًا على الأقل.","Pick at least one student."]
T.tgAll=["كل من هنا مكلَّف بهذه الدرجة الآن.","Everyone here already has this step assigned."]
T.tgDone=["اجتازها","Passed by"]
T.tgErr=["تعذّر الإرسال. حاول مرة أخرى.","Could not send. Please try again."]
T.tgErrC=["هذا الفصل ليس من فصولك، فلا يمكنك تكليف طلابه.","This is not one of your classes."]
T.tgErrD=["اختر موعدًا من اليوم إلى 60 يومًا.","Pick a date from today up to 60 days ahead."]
T.tgErrO=["اجتازوا هذه الدرجة أو عندهم تكليف مفتوح بها. حدّث الصفحة.","They have passed this step or already have it assigned. Refresh the page."]
let SURAH,LEVELS,STEPS,PLACE,D=null,C=null,syncT=null,CID="tajweed",N=17
const COURSES={tajweed:"art/maarij/tajweed.json"}
const CACHE={},LOADED={}
const uid=()=>{const x=C&&C.state.session
return x&&x.user?x.user.id:""}
const LK=c=>"hiraa-maarij-"+(uid()?"u-"+uid().slice(0,13)+"-":"")+c
const lsGet=c=>{try{return JSON.parse(localStorage.getItem(LK(c))||"null")}catch(e){return null}}
const KEY=()=>LK(CID)
let SUID=null
let S={passed:[],tests:{},open:false,name:"",start:0}
let MINE=null
function loadS(){S={passed:[],tests:{},open:false,name:"",start:0,rev:{},hifz:{}}
try{const r=localStorage.getItem(KEY())
if(r)S=Object.assign(S,JSON.parse(r))}catch(e){}S.rev=S.rev||{}
S.hifz=S.hifz||{}
S.miss=S.miss||{}
S.att=S.att||{}
S.pt=S.pt||{}
S.passed.forEach(i=>{if(!S.rev[i])S.rev[i]=[0,today()]})}const RINT=window.HiraaScales.MAARIJ.days
const today=()=>Math.floor((Date.now()-(new Date).getTimezoneOffset()*6e4)/864e5)
function dueSteps(){const d=today()
return Object.keys(S.rev||{}).map(Number).filter(i=>i>=1&&i<=N&&S.rev[i][1]<=d).sort((a,b)=>S.rev[a][1]-S.rev[b][1])}function nextRevIn(){const d=today(),v=Object.values(S.rev||{}).map(x=>x[1]-d).filter(x=>x>0)
return v.length?Math.min(...v):0}const mastOf=(x,i)=>{if(!(x.passed||[]).includes(i))return 0
const b=((x.rev||(x.scores||{}).rev||{})[i]||[0])[0]
return b>=4?3:b>=2?2:1}
const mastN=(x,m)=>(x.passed||[]).filter(i=>mastOf(x,i)>=m).length
const mastDots=m=>`<span class="mst" aria-hidden="true">${[1,2,3].map(k=>`<i class="${k<=m?"on":""}"></i>`).join("")}</span>`
function revMark(i,ok){const d=today(),r=S.rev[i]||[0,d]
r[0]=ok?Math.min(r[0]+1,RINT.length-1):Math.max(0,r[0]-2)
r[1]=d+(ok?RINT[r[0]]:1)
S.rev[i]=r}const certOf=(x,n)=>!!((x||{}).tests||{}).final&&((x||{}).passed||[]).length>=n
const certOk=()=>certOf(S,N)
function certMark(){if(certOk()&&!S.tests.certOn){const d=new Date
S.tests.certOn=new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)
save()}}const ct=k=>tx(D.meta[k])
const L=()=>C&&C.lang()==="en"?1:0
const t=k=>T[k][L()]
const tx=a=>Array.isArray(a)?a[L()]:a
const exOf=e=>Array.isArray(e)&&Array.isArray(e[0])?e[0]:e||""
let EN=(()=>{try{return localStorage.getItem("mj-en")==="1"}catch(e){return false}})()
const bi=a=>Array.isArray(a)&&EN&&!L()&&a[1]?`${a[0]}<div class="enx" dir="ltr" lang="en">${a[1]}</div>`:tx(a)
let GLOS=null
async function loadGlos(){if(!GLOS){try{GLOS=await(await fetch("art/maarij/glossary.json",{cache:"no-cache"})).json()}catch(e){GLOS={}}}return GLOS}const $=id=>document.getElementById(id)
const isStaffC=()=>!!(C&&C.isStaff())
const staffOpen=()=>S.open&&isStaffC()
const nSteps=n=>L()?`${n} step${n===1?"":"s"}`:n===1?"درجة واحدة":n===2?"درجتان":n<=10?`${n} درجات`:`${n} درجة`
const ofSteps=(a,n)=>L()?`${a} of ${n} steps`:n===2?`${a} من درجتين`:`${a} من ${n} ${n<=10?"درجات":"درجة"}`
const passOf=n=>{const m=window.HiraaScales.MAARIJ
return Math.ceil(n*m.pass/m.of-1e-9)}
const needT=n=>t("need").replace("{p}",passOf(n)).replace("{n}",n)
const REVMIN=5
function revRes(idOf){const m={}
QZ.sl.forEach((x,k)=>{if(x.tag==="c"){const r=m[idOf(x)]=m[idOf(x)]||[0,0]
r[0]++
if(QZ.ans[k])r[1]++}})
const out={}
for(const k in m)out[k]=m[k][1]>=passOf(m[k][0])
return out}function revFill(sl,pools){const id=x=>(x.cid||"")+":"+(x.key||x.id),seen=new Set(sl.map(id))
pools=pools.map(p=>p.filter(x=>!seen.has(id(x))))
while(sl.length<REVMIN&&pools.some(p=>p.length))for(const p of pools){if(sl.length>=REVMIN)break
if(p.length)sl.push(p.shift())}return sl}const nDays=n=>L()?n===1?"tomorrow":`in ${n} days`:n===1?"غدًا":n===2?"بعد يومين":n<=10?`بعد ${n} أيام`:`بعد ${n} يومًا`
const blank=x=>!((x.passed||[]).length||Object.keys(x.tests||{}).length||x.start||Object.keys(x.miss||{}).length||Object.keys(x.att||{}).length||Object.keys(x.hifz||{}).length||x.name)
const PEND={}
function save(){try{localStorage.setItem(KEY(),JSON.stringify(uid()?S:Object.assign({},S,{guest:1})))}catch(e){}if(blank(S))return
const u=uid()
if(!u)return
PEND[CID]={user_id:u,course:CID,passed:[...S.passed],tests:Object.assign({},S.tests),scores:JSON.parse(JSON.stringify({start:S.start||0,rev:S.rev||{},hifz:S.hifz||{},miss:S.miss||{},att:S.att||{},pt:S.pt||{},pd:S.pd||{}})),cert_name:S.name||null,updated_at:(new Date).toISOString()}
clearTimeout(syncT)
syncT=setTimeout(flush,600)}function flush(){clearTimeout(syncT)
for(const c in PEND){const row=PEND[c]
delete PEND[c]
C.sb.from("maarij_progress").upsert(row).then(r=>{if(r&&r.error&&!PEND[c])PEND[c]=row},()=>{if(!PEND[c])PEND[c]=row})}}window.addEventListener("online",()=>{if(C&&uid())flush()})
document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="hidden"&&C&&uid())flush()})
function merge(a,b){a=a||{}
b=b||{}
const sb=b.scores||b,o={passed:[...new Set([...a.passed||[],...b.passed||[]])].sort((x,y)=>x-y),tests:Object.assign({},b.tests||{},a.tests||{}),start:Math.max(a.start||0,sb.start||0),name:a.name||b.cert_name||b.name||"",open:!!a.open,rev:Object.assign({},a.rev||{}),hifz:Object.assign({},sb.hifz||{},a.hifz||{}),miss:Object.assign({},a.miss||{}),att:Object.assign({},a.att||{})}
const r=sb.rev||{}
for(const k in r)if(!o.rev[k]||r[k][1]>o.rev[k][1])o.rev[k]=r[k]
const m=sb.miss||{}
for(const k in m)o.miss[k]=Math.max(o.miss[k]||0,m[k])
const n=sb.att||{}
for(const k in n)if(!o.att[k]||n[k][0]>o.att[k][0])o.att[k]=n[k]
o.pt=Object.assign({},a.pt||{})
const q=sb.pt||{}
for(const k in q){const x=o.pt[k]||{},y=q[k]
o.pt[k]={l:Math.max(x.l||0,y.l||0),e:x.e||y.e||0,p:[...new Set([...x.p||[],...y.p||[]])]}}o.pd=Object.assign({},a.pd||{})
const w=sb.pd||{}
for(const k in w)o.pd[k]=o.pd[k]?Math.min(o.pd[k],w[k]):w[k]
return o}function takeGuest(cid){try{const g=JSON.parse(localStorage.getItem("hiraa-maarij-"+cid)||"null")
if(!g||!g.guest)return null
localStorage.removeItem("hiraa-maarij-"+cid)
return g}catch(e){return null}}async function loadRemote(){const u=uid()
if(!u||LOADED[u+CID])return
const cid=CID
const g=takeGuest(cid)
if(g){S=merge(S,g)
S.rev=S.rev||{}}try{const{data,error}=await C.sb.from("maarij_progress").select("*").eq("user_id",u).eq("course",cid).maybeSingle()
if(error||cid!==CID)return
LOADED[u+cid]=true
if(data&&data.course)S=merge(S,data)
S.passed.forEach(i=>{if(!S.rev[i])S.rev[i]=[0,today()]})
save()}catch(e){}}let ALLP=""
async function loadAll(){const u=uid()
if(!u||ALLP===u)return false
try{const{data,error}=await C.sb.from("maarij_progress").select("course,passed,tests,scores,cert_name,updated_at").eq("user_id",u)
if(error||!Array.isArray(data))return false
ALLP=u
data.forEach(r=>{if(!COURSES[r.course])return
const m=merge(lsGet(r.course),r)
try{localStorage.setItem(LK(r.course),JSON.stringify(m))}catch(e){}})
return data.length>0}catch(e){return false}}const subjOf=cid=>SUBJ.find(x=>x.courses.some(c=>c.id===cid))
function isPassed(i){return S.passed.includes(i)}function levelOf(i){return LEVELS.findIndex(l=>l.steps.includes(i))}function unlocked(i){return true
if(staffOpen()||i===1||i<=(S.start||0))return true
if(!isPassed(i-1))return false
if(i===LEVELS[1].steps[0]&&!S.tests.l1&&!staffOpen())return false
if(i===LEVELS[2].steps[0]&&!S.tests.l2&&!staffOpen())return false
return true}function nextStep(){for(let i=Math.max(1,S.start||1);i<=N;i++)if(!isPassed(i))return i
for(let i=1;i<=N;i++)if(!isPassed(i))return i
return N}function levelDone(k){return LEVELS[k].steps.every(isPassed)}const BASE="#/wasabiqu/tajweed"
function hashFor(v){return v==="courses"?"#/wasabiqu":v==="course"?BASE:BASE+"/"+v}function go(v){const h=hashFor(v)
if(location.hash===h)route()
else location.hash=h}let SUB="course"
function route(){stopAudio()
focusQ(false)
let h=SUB,m
const app=$("mjApp")
if(!app)return
const crumbs=[["courses",L()?"Wa Sābiqū":"وسابقوا"],["course",L()?"Master recitation (Tajwīd)":"أتقن تلاوتك (التجويد)"]]
if(h==="placement"){crumbs.push(["",t("placeTitle")])
renderPlace(app)}else if(h==="murajaa"){crumbs.push(["",t("revT")])
renderMur(app)}else if((m=h.match(/^step-(\d+)$/))&&+m[1]>=1&&+m[1]<=N){const i=+m[1]
crumbs.push(["",t("stepOf")+" "+i])
if(!unlocked(i)){go("course")
return}renderStep(app,i)}else if(m=h.match(/^test-(l1|l2|final)$/)){crumbs.push(["",testName(m[1])])
renderTest(app,m[1])}else if(h==="certificate"){crumbs.push(["",t("certT")])
renderCert(app)}else if(m=h.match(/^certificate-(l1|l2)$/)){crumbs.push(["",t("lvCert")])
renderLvCert(app,m[1])}else if(h==="glossary"){crumbs.push(["",t("glos")])
renderGlos(app)}else if(h==="report"){crumbs.push(["",t("report")])
renderReport(app)}else renderLadder(app)
const cr=$("mjCrumb")
if(cr)cr.innerHTML=crumbs.map((c,i)=>i<crumbs.length-1?`<a href="${hashFor(c[0])}">${c[1]}</a>`:`<span>${c[1]}</span>`).join("<span>›</span>")
window.scrollTo({top:0})
const pt=`${/^step-/.test(h)?tx(STEPS[CUR-1].t)+" · ":""}${L()?"Master recitation (Tajwīd) · Wa Sābiqū":"أتقن تلاوتك (التجويد) · وسابقوا"}`
document.title=pt.replace(/<[^>]+>/g,"")}function renderLadder(app){setTimeout(asgBox,0)
const n=S.passed.length,ns=nextStep()
const medals=[["l1",LEVELS[0].medal,LEVELS[0].steps.at(-1)],["l2",LEVELS[1].medal,LEVELS[1].steps.at(-1)],["final",LEVELS[2].medal,N]]
let lad=""
LEVELS.forEach((Lv,li)=>{const shut=!Lv.steps.includes(ns)
let h=`<div class="lvl ${shut?"shut":""}" id="lvl${li}"><div class="lvlname" role="button" tabindex="0" aria-expanded="${!shut}" onclick="MJ.lvl(${li})"><span class="lvn">${li+1}</span><span><b>${tx(Lv.n)}</b><small>${tx(Lv.sub)}</small></span><span class="lvc">${Lv.steps.filter(isPassed).length} ${t("ofW")} ${Lv.steps.length}</span><span class="chev">▾</span></div><div class="path">`
Lv.steps.forEach(i=>{const st=STEPS[i-1]
const G=(D.meta.grades||[]).find(g=>g.first===i)
if(G)h+=`<div class="grname" id="gr${G.g}">${tx(G.n)} · ${G.count} ${t("texts")}</div>`
const state=isPassed(i)?"done":unlocked(i)?i===ns?"cur":"open":"lock"
const ms=mastOf(S,i)
const lab=state==="done"?mastDots(ms)+t(["","pas3","pMas","pFix"][ms]):state==="cur"?t(n?"nextUp":"start"):state==="open"?"":t("locked")
h+=`<div class="stp ${state}" style="--i:${(1+(i-1)*Math.min(1,15/Math.max(1,N-1))).toFixed(2)}"><span class="rise"></span><a class="tread" href="${hashFor("step-"+i)}"><span class="num">${i}</span><span><div class="t">${tx(st.t)}${S.hifz&&S.hifz[i]?` <span class="hzb" title="${t("hifzGot")}">${LAMP}</span>`:""}</div><div class="s">${tx(st.sub)}</div></span>${lab?`<span class="st">${lab}</span>`:""}</a></div>`})
const key=li<2?"l"+(li+1):"final"
const ready=true
const tk=S.tests[key],ok=li<2?tk:certOk()
const title=li<2?`${t("rest")} · ${tx(Lv.n)}`:t("summit")
const sub=li<2?`${t("restSub")} ${tx(Lv.medal)}`:tk&&!ok?`${t("certLeft")} ${nSteps(N-n)}.`:ok?t("summitSub"):t("certWhen")
h+=`</div><div class="landing ${ok?"ok":""} ${!ok&&levelDone(li)?"go":""}"><svg width="34" height="34" viewBox="0 0 36 36" style="color:var(--gold);flex:none">${ICONS.star}</svg><div><div class="ldt">${title}</div><small>${sub}</small></div>\n      <span class="act-b">${ok?`<span class="pill">${t(li<2?"got":"gotF")}</span>${li<2?`<button class="btn ghost sm" onclick="MJ.go('certificate-l${li+1}')">${t("lvCert")}</button>`:`<button class="btn ghost sm" onclick="MJ.go('certificate')">${t("certT")}</button>`}`:tk?`<span class="pill">${t("finOk")}</span><button class="btn sm" onclick="MJ.go('step-${ns}')">${t("certGo")}</button>`:ready?`<button class="btn sm ${levelDone(li)?"":"ghost"}" onclick="MJ.go('test-${key}')">${t("takeTest")}</button>`:`<span class="st pill" style="background:var(--d-soft,#EEF3F9);color:var(--muted)">${t("locked")}</span>`}</span></div>`
h+="</div>"
lad+=h})
app.innerHTML=`<div class="chead"><div class="box">${(()=>{const sj=SUBJ.find(x=>x.courses.some(c=>c.id===CID))||SUBJ[0]
return`<span class="pill" style="background:${sj.s};color:${sj.c}">${t(sj.id)}</span>`})()}\n     <h1 style="margin-top:8px">${ct("t")}</h1><p class="sub">${ct("sub")}</p>\n     <div class="row">${(()=>{const pl=PLACE&&PLACE.length?`<button class="btn ${n?"ghost":"gold"}" onclick="MJ.go('placement')">${t("placeBtn")}</button>`:""
const main=n<N?`<button class="btn" onclick="MJ.go('step-${ns}')">${n||S.start?t("cont")+" "+ns:t("startAt")+" 1"}</button>`:certOk()?`<button class="btn" onclick="MJ.go('step-1')">${t("revCourse")}</button>`:`<button class="btn" onclick="MJ.go('test-final')">${t("finalGo")}</button>`
return main+(n<N?pl:"")})()}${certOk()?`<button class="btn ghost" onclick="MJ.go('certificate')">${t("certT")}</button>`:""}<button class="btn ghost" onclick="MJ.go('glossary')">📖 ${t("glos")}</button></div>\n     ${D.meta.grades?`<div class="grpick"><span>${t("myGrade")}</span>${D.meta.grades.map(g=>`<button class="gchip" onclick="MJ.grade(${g.first},${g.g})">${tx(g.n)}</button>`).join("")}</div>`:""}\n     ${showSrc()?`<div class="refs">${ct("refs")}</div>`:""}</div>\n   <div class="box"><h3 style="font-size:20px">${t("progress")}</h3>\n     <div class="pline"><div class="pbar"><i style="width:${Math.round(n/N*100)}%"></i><i class="m2" style="width:${Math.round(mastN(S,2)/N*100)}%"></i></div><b>${n?ofSteps(n,N):`${nSteps(N)} · ${t("notYet")}`}</b></div>\n     <div class="mleg">${[["pas3",1],["pMas",2],["pFix",3]].map(x=>`<span>${mastDots(x[1])}${t(x[0])} <b>${S.passed.filter(i=>mastOf(S,i)===x[1]).length}</b></span>`).join("")}</div><details class="mhow"><summary>${t("mHow")}</summary><p>${t("mHowP")}</p>${window.HiraaCharts.renderMaarijTimeline({en:!!L()})}</details>\n     <div class="medals">${medals.map(m=>`<div class="medal ${(m[0]==="final"?certOk():S.tests[m[0]])?"got":""}">${tx(m[1])}<br>${(m[0]==="final"?certOk():S.tests[m[0]])?t(m[0]==="final"?"gotF":"got"):t("after")+" "+m[2]}</div>`).join("")}</div>\n     <div class="row" style="margin-top:12px">${isStaffC()?`<button class="tlink" onclick="MJ.teacher()">${S.open?"✓ "+t("teacherOn"):t("teacher")}</button><button class="tlink" onclick="MJ.go('report')">${t("report")}</button>`:""}${!C.state.session&&n?`<button class="tlink" onclick="MJ.reset()">${t("reset")}</button>`:""}</div></div></div>\n   ${revBox()}<div id="mjAsg"></div>\n   <div class="ladder" style="--c:${(SUBJ.find(x=>x.courses.some(c=>c.id===CID))||SUBJ[0]).c};--cs:${(SUBJ.find(x=>x.courses.some(c=>c.id===CID))||SUBJ[0]).s}">${lad}</div>`}let P={i:0,score:0,ans:[]}
function renderPlace(app){P={i:0,score:0,ans:[]}
app.innerHTML=`<div class="shead"><div><div class="k">${ct("t")}</div><h1>${t("placeTitle")}</h1></div></div><div class="panel" id="pp" data-no-tilawa></div>`
placeQ()}function placeQ(){const el=$("pp")
if(P.i>=PLACE.length){focusQ(false)
const map=D.meta.placeMap||[1,4,7,10,13,16]
let cut=0,best=-1
for(let c=0;c<=PLACE.length;c++){const v=P.ans.reduce((z,ok,k)=>z+(ok===k<c?1:0),0)
if(v>best){best=v
cut=c}}const start=cut>=PLACE.length?D.meta.placeAll||N:map[cut]
const gaps=[...new Set(P.ans.map((ok,k)=>!ok&&k<cut?map[k]:0).filter(x=>x&&x<start))]
const lv=levelOf(start)
const PG=(D.meta.grades||[]).find(g=>start>=g.first&&start<=g.last)
el.innerHTML=`<div class="result"><div class="big">${P.score} ${t("ofW")} ${PLACE.length}</div><h2>${t("suggested")} ${PG?tx(PG.n):tx(LEVELS[lv].n)}</h2>\n     <p class="hint">${t("startAt")} ${start}: «${tx(STEPS[start-1].t)}»</p>${gaps.length?`<p class="hint">${t("placeGap")}</p><div class="row" style="justify-content:center">${gaps.map(i=>`<button class="btn ghost sm" onclick="MJ.go('step-${i}')">${i}: ${tx(STEPS[i-1].t)}</button>`).join("")}</div>`:""}\n     <div class="row" style="justify-content:center;margin-top:14px"><button class="btn" onclick="MJ.startAt(${start})">${t("startAt")} ${start}</button><button class="btn ghost" onclick="MJ.go('course')">${t("seeLadder")}</button></div></div>`
return}const q=PLACE[P.i]
if(!P.i){focusQ(true)
window.scrollTo({top:0})}el.innerHTML=`<div class="qhead"><h2>${t("placeTitle")}</h2><button class="qx" onclick="MJ.exitQ()">${PIC.x}<span>${t("exitQ")}</span></button></div><div class="qbar">${PLACE.map((_,k)=>`<i class="${k<P.i?"ok":k===P.i?"cur":""}"></i>`).join("")}</div><p class="hint">${t("qOf")} ${P.i+1} ${t("from")} ${PLACE.length} · ${t("placeHint")}</p>\n   <div class="qq on"><div class="qt">${tx(q.q)}</div><div class="opts">${optsHtml(q,"pans")}</div></div>`}let CUR=1,part=0,lc=0
function renderStep(app,i){CUR=i
part=0
lc=0
const st=STEPS[i-1],lv=levelOf(i)
if(st.kind==="read")return renderRead(app,i)
addRc(st)
app.innerHTML=`<div class="shead stepsh"><div><div class="k">${tx(LEVELS[lv].n)} · ${t("stepOf")} ${i} ${L()?"of":"من"} ${N}</div><h1>${tx(st.t)}</h1></div>\n   <div class="mtools" role="toolbar" aria-label="${t("tools")}"><button onclick="MJ.go('course')" title="${t("toCourse")}">${PIC.list}<span>${t("toolC")}</span></button>${!L()?`<button class="enb ${EN?"on":""}" aria-pressed="${EN}" onclick="MJ.en()" lang="en" title="${EN?t("enOff"):t("enOn")}">${PIC.en}<span>${t("toolE")}</span></button>`:""}<button onclick="MJ.go('glossary')" title="${t("glos")}">${PIC.book}<span>${t("toolG")}</span></button>${isStaffC()?`<button onclick="MJ.board()">${PIC.board}<span>${t("boardB")}</span></button>`:""}</div></div>\n   <div class="stepg"><div id="mjGoal"></div><nav class="stepper" id="stepper"></nav><div class="panel" id="sp"></div>${lstrip(i,lv)}</div>`
showPart(0)}function goalBox(k){const g=$("mjGoal"),st=STEPS[CUR-1]
if(!g)return
const loH=Array.isArray(st.lo_links)&&st.lo_links.length?`<div class="mj-lo"><small>${t("loLinksT")}:</small>${st.lo_links.map(x=>`<span class="mj-lob">${String(x).replace(/[<>&]/g,"")}</span>`).join("")}</div>`:""
const cr=`<ul>${tx(st.crit).map((c,j)=>`<li>${c}${EN&&!L()&&st.crit[1]?`<div class="enx" dir="ltr" lang="en">${st.crit[1][j]||""}</div>`:""}</li>`).join("")}</ul>`
g.innerHTML=k===0?`<div class="goal"><div><h3>${t("goal")}</h3><p>${bi(st.goal)}</p>${loH}</div><div><h3>${t("crit")}</h3>${cr}</div></div>`:`<details class="goalc"><summary><b>${t("goal")}</b><span>${tx(st.goal)}</span></summary><div><h3>${t("crit")}</h3>${cr}${loH}</div></details>`}const pic=d=>`<svg class="pic" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`
const PIC={p:[pic('<path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.500 0 8.500 1.500 2-1.500 5-2 8.500-1.500V5C17 4.500 14 5 12 6.500zM12 6.500v13"/>'),pic('<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 10.900c.6.5 1 1.200 1 2.100h5c0-.9.4-1.600 1-2.100A6 6 0 0 0 12 3z"/>'),pic('<path d="M4 20l1-4L16 5l3 3L8 19l-4 1zM14 7l3 3"/>'),pic('<circle cx="12" cy="12" r="9"/><path d="M8 12.500l2.800 2.800L16.200 9.500"/>')],list:pic('<path d="M4 20h4v-4h4v-4h4V8h4V4"/>'),en:pic('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>'),book:pic('<path d="M6 4h11a1 1 0 0 1 1 1v15H7a2 2 0 0 1-2-2V5a1 1 0 0 1 1-1zM5 18a2 2 0 0 1 2-2h11M9 8h5"/>'),board:pic('<rect x="3" y="4" width="18" height="12" rx="1.500"/><path d="M12 16v4M8 20h8"/>'),x:pic('<path d="M6 6l12 12M18 6L6 18"/>')}
function lstrip(i,lv){const ss=LEVELS[lv].steps
const nav=(j,k)=>{const ok=j>=1&&j<=N
return`<button class="lsa ${k}" ${ok?`onclick="MJ.go('step-${j}')"`:"disabled"} aria-label="${t(k==="pv"?"prevStep":"nextStep")}"><small>${t(k==="pv"?"prevStep":"nextStep")}</small>${ok?`<b>${tx(STEPS[j-1].t)}</b>`:""}</button>`}
return`<nav class="lstrip" aria-label="${tx(LEVELS[lv].n)}">${nav(i-1,"pv")}<div class="lsm"><small>${tx(LEVELS[lv].n)} · ${ofSteps(ss.filter(isPassed).length,ss.length)}</small><div class="lsd">${ss.map(j=>`<button class="${isPassed(j)?"ok":""} ${j===i?"on":""}" ${j===i?'aria-current="step"':""} onclick="MJ.go('step-${j}')" title="${tx(STEPS[j-1].t).replace(/"/g,"")}" aria-label="${t("stepOf")} ${j}">${j}</button>`).join("")}</div></div>${nav(i+1,"nx")}</nav>`}const PT=()=>S.pt[CUR]=S.pt[CUR]||{l:0,e:0,p:[]}
function partSt(k){const st=STEPS[CUR-1],x=S.pt[CUR]||{l:0,e:0,p:[]},pd=isPassed(CUR)
if(k===0){const n=st.learn.length
return{ok:x.l>=n,c:x.l&&x.l<n?`${x.l}/${n}`:""}}if(k===1)return{ok:!!x.e,c:""}
if(k===2){const n=st.practice.length,d=(x.p||[]).filter(j=>j<n).length
return{ok:d>=n,c:d<n?`${d}/${n}`:""}}return{ok:pd,c:""}}const TICK=pic('<path d="M5 12.500l4.500 4.500L19 7.500"/>')
function renderStepper(){if(STEPS[CUR-1]&&STEPS[CUR-1].kind==="read")return
$("stepper").innerHTML=T.parts[L()].map((p,k)=>{const q=partSt(k)
return`<button class="sp ${k===part?"on":""} ${q.ok?"ok":""}" ${k===part?'aria-current="true"':""} onclick="MJ.showPart(${k})"><span class="n">${q.ok&&k!==part?TICK:PIC.p[k]}</span><b>${p}</b>${q.ok?`<span class="vh">${t("actDone")}</span>`:q.c?`<bdi class="spc">${q.c}</bdi>`:""}</button>`}).join("")}function showPart(k){stopAudio()
if(STEPS[CUR-1]&&STEPS[CUR-1].kind==="read")return readPart(Math.min(k,1))
part=k
focusQ(false)
goalBox(k)
renderStepper()
$("sp").toggleAttribute("data-no-tilawa",k!==0)
$("sp").toggleAttribute("data-til-keep",CID==="tajweed");[learn,examples,practice,quiz][k]($("sp"))}const showSrc=()=>CID!=="seerah"||isStaffC()
const lcFix=h=>Array.isArray(h)?h.map(lcFix):String(h).replace(/(<span class="q qb">)([^﴿<][^<]*)(<\/span>)/g,'<span class="mjay qb">﴿$2﴾$3').replace(/<p class="srcl">([^<]*)<\/p>/g,(m,x)=>showSrc()||/^(سورة|Sūrat|القرآن|Qur)/.test(x)?m:"")
function learn(el){const C=STEPS[CUR-1].learn
lc=Math.min(lc,C.length-1)
if(lc+1>PT().l){PT().l=lc+1
save()
renderStepper()}el.innerHTML=C.map((h,k)=>`<div class="lc ${k===lc?"on":""}">${bi(lcFix(h))}</div>`).join("")+`<div class="navrow"><button class="btn ghost" ${lc===0?"disabled":""} onclick="MJ.lstep(-1)">${t("prev")}</button><div class="dots">${C.map((_,k)=>`<i class="${k===lc?"on":""}"></i>`).join("")}</div><button class="btn" onclick="MJ.lstep(1)">${lc===C.length-1?t("toEx"):t("next")}</button></div>`}function lstep(d){const C=STEPS[CUR-1].learn
lc+=d
if(lc>=C.length){lc=C.length-1
showPart(1)
return}lc=Math.max(0,lc)
learn($("sp"))}let AU=null,cur=null,rep=1,left=0,slow=false
let AUD=null
async function loadAud(){if(AUD)return
try{AUD=new Set(await(await fetch("art/maarij/audio/list.json",{cache:"no-cache"})).json())}catch(e){AUD=false}}let TMG=null
async function loadTm(){if(TMG)return
try{TMG=await(await fetch("art/tilawa/timings.json")).json()}catch(e){}}const ownAu=e=>AUD===false||!!(AUD&&AUD.has(e.s+"-"+e.a))
const spanOf=e=>{const x=TMG&&TMG.st&&TMG.st[e.s-1]
if(!x||!(x[e.a-1]>=0))return null
return{u:TMG.ov&&TMG.ov[e.s]||TMG.url+e.s+".mp3",a:x[e.a-1]/100,b:(e.a<x.length?x[e.a]:TMG.end[e.s-1])/100}}
const hasAu=e=>!!e.s&&(AUD&&AUD.has(e.s+"-"+e.a)||!!spanOf(e)||AUD===false)
function stopAudio(){if(AU){AU.pause()
AU=null}document.querySelectorAll(".ex.playing").forEach(e=>e.classList.remove("playing"))
document.querySelectorAll(".play").forEach(b=>b.textContent=t("listen"))
cur=null}function play(i){if(cur===i&&AU){stopAudio()
return}stopAudio()
const e=STEPS[CUR-1].ex[i]
cur=i
left=rep
const sp=ownAu(e)&&!(AUD===false&&spanOf(e))?null:spanOf(e),au=AU=new Audio(sp?sp.u+"#t="+sp.a:`art/maarij/audio/${e.s}-${e.a}.mp3`)
AU.playbackRate=slow?.75:1
if(sp){const seek=()=>{if(Math.abs(au.currentTime-sp.a)>.25)au.currentTime=sp.a}
if(au.readyState>0)seek()
else au.addEventListener("loadedmetadata",seek,{once:true})
au.addEventListener("timeupdate",()=>{if(AU!==au||au.currentTime<sp.b-.05)return
left--
if(left>0&&cur===i){au.currentTime=sp.a
if(au.paused)au.play().catch(()=>{})}else stopAudio()})}const card=$("ex"+i)
card.classList.add("playing")
card.querySelector(".play").textContent=t("stop")
AU.onended=()=>{left--
if(left>0&&cur===i){AU.currentTime=sp?sp.a:0
AU.play().catch(()=>{})}else stopAudio()}
au.play().catch(()=>{if(AU===au)stopAudio()})}function setRep(n){rep=n
document.querySelectorAll("[data-rep]").forEach(b=>b.classList.toggle("on",+b.dataset.rep===n))}function setSlow(){slow=!slow
if(AU)AU.playbackRate=slow?.75:1
document.querySelectorAll(".slow").forEach(b=>b.classList.toggle("on",slow))}function examples(el){const E=STEPS[CUR-1].ex
el.innerHTML=`<h2>${D.meta.exTitle?ct("exTitle"):t("exTitle")}</h2><p class="hint">${D.meta.exHint?ct("exHint"):t("exHint")}</p>\n   ${E.some(hasAu)?`<div class="row" style="margin-top:6px"><span class="hint">${t("rep")}</span>${[1,3,5].map(n=>`<button class="btn ghost" style="padding:4px 14px" data-rep="${n}" onclick="MJ.setRep(${n})">${n===1?t("once"):n+" "+t("times")}</button>`).join("")}<button class="btn ghost slow" style="padding:4px 14px" onclick="MJ.setSlow()">${t("slow")}</button></div>`:""}\n   <div class="exgrid">${E.map((e,i)=>e.v?`<div class="ex case verse" id="ex${i}"><span class="lt">${L()&&LBL[e.l]?LBL[e.l]:e.l}</span><div class="bv" dir="rtl" lang="ar"><span>${e.v[0]}</span>${e.v[1]?`<span>${e.v[1]}</span>`:""}</div><p class="ref">${tx(e.who)} · ${e.src}</p><button class="btn ghost" style="padding:4px 14px" onclick="this.nextElementSibling.hidden=false;this.hidden=true">${L()?"Show the explanation":"اكشف الشرح"}</button><p class="ca" hidden>${bi(e.a)}</p></div>`:e.s?`<div class="ex" id="ex${i}"><span class="lt">${L()&&LBL[e.l]?LBL[e.l]:e.l}</span>\n     <div class="q">${e.h} <span class="an"><span class="br">﴿</span>${e.a}<span class="br">﴾</span></span></div><div class="why">${bi(e.w)}</div>\n     <div class="pl">${hasAu(e)?`<button class="play" onclick="MJ.play(${i})">${t("listen")}</button>`:""}<span class="ref">${t("surah")} ${tx(SURAH[e.s])} · ${t("ayah")} ${e.a}</span></div></div>`:`<div class="ex case" id="ex${i}"><span class="lt">${L()&&LBL[e.l]?LBL[e.l]:e.l}</span><p class="cq">${bi(e.c)}</p><button class="btn ghost" style="padding:4px 14px" onclick="this.nextElementSibling.hidden=false;this.hidden=true">${t("reveal")}</button><p class="ca" hidden>${bi(e.a)}</p></div>`).join("")}</div>\n   <div class="navrow"><button class="btn ghost" onclick="MJ.backLearn()">${t("backLearn")}</button><button class="btn" onclick="MJ.exDone()">${t("toPr")}</button></div>`
setRep(rep)
document.querySelectorAll(".slow").forEach(b=>b.classList.toggle("on",slow))}let PS={}
function addRc(stp){if(!stp._rc&&stp.ex&&stp.ex.length>=3&&stp.ex.every(e=>e.v&&e.v[1])){stp._rc=1
stp.practice=[{type:"recite",t:["سمّع الأبيات: اختر عجز كل بيت","Recite: choose the second half of each verse"]}].concat(stp.practice)}return stp}function practice(el){const stp=addRc(STEPS[CUR-1])
const A=stp.practice
PS={}
el.innerHTML=`<h2>${t("prTitle")}</h2><p class="hint">${t("prHint")}</p>`+A.map((a,k)=>`<div class="act" id="act${k}"></div>`).join("")+`<p class="prend" id="prEnd" role="status"></p><div class="navrow"><button class="btn ghost" onclick="MJ.showPart(1)">${t("backEx")}</button><button class="btn gold" onclick="MJ.showPart(3)">${t("toQuiz")}</button></div>`
if(stp.kind==="read"){A.forEach((a,k)=>drawAct(k))
return}const dn=PT().p,first=A.findIndex((a,k)=>!dn.includes(k))
A.forEach((a,k)=>{drawAct(k)
$("act"+k).classList.toggle("shut",k!==(first<0?-1:first))
actHead(k)})
pracEnd()}function actHead(k){const b=$("act"+k),h=b&&b.querySelector("h3")
if(!h)return
const ok=PT().p.includes(k),sh=b.classList.contains("shut")
b.classList.toggle("dn",ok)
h.setAttribute("role","button")
h.tabIndex=0
h.setAttribute("aria-expanded",!sh)
h.onclick=()=>actT(k)
h.onkeydown=e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault()
actT(k)}}
const n=h.querySelector(".num")
if(n)n.innerHTML=ok?TICK:k+1}function actT(k){const b=$("act"+k),op=b.classList.contains("shut")
if(op){drawAct(k)
STEPS[CUR-1].practice.forEach((_,j)=>{if(j!==k){$("act"+j).classList.add("shut")
actHead(j)}})}b.classList.toggle("shut",!op)
actHead(k)}function pracEnd(){const all=STEPS[CUR-1].practice.every((_,k)=>PT().p.includes(k)),e=$("prEnd")
if(e)e.textContent=all?t("actAll"):""}function actOk(k){const st=STEPS[CUR-1],i=CUR
if(st.kind==="read"||!$("sp")||part!==2)return
const again=PT().p.includes(k)
if(!again){PT().p.push(k)
save()}actHead(k)
renderStepper()
pracEnd()
setTimeout(()=>{if(CUR!==i||part!==2||!$("act"+k)||document.body.classList.contains("mjfocus"))return
const nx=st.practice.findIndex((_,j)=>!PT().p.includes(j))
$("act"+k).classList.add("shut")
actHead(k)
if(nx>=0){$("act"+nx).classList.remove("shut")
actHead(nx)}const g=nx>=0?$("act"+nx):$("prEnd")
if(g){const y=g.getBoundingClientRect().top
if(y<130||y>innerHeight*.6)window.scrollTo({top:scrollY+y-150,behavior:"smooth"})}},1300)}function head(k,a,hint){return`<h3><span class="num">${a.num||k+1}</span>${tx(a.t)}</h3><p class="hint">${hint}</p>`}function drawAct(k){const a=STEPS[CUR-1].practice[k],box=$("act"+k)
if(a.type==="sort"){PS[k]={sel:null,left:a.items.length}
const order=a.items.map((_,i)=>i).sort(()=>Math.random()-.5)
box.innerHTML=head(k,a,t("sortHint"))+`<div class="letters">${order.map(i=>`<button class="lb ${a.q?"w":a.items[i][0].length>2?"wt":""}" id="it${k}-${i}" onclick="MJ.pick(${k},${i})">${L()&&a.en?a.en[i]:a.items[i][0]}</button>`).join("")}</div>\n     <div class="baskets" style="grid-template-columns:repeat(${Math.min(a.bins.length,4)},1fr)">${a.bins.map((b,bi)=>`<div class="basket ${bi===0?"a":""}" role="button" tabindex="0" onclick="MJ.drop(${k},${bi})"><div class="bt">${tx(b)}</div><div class="in" id="bin${k}-${bi}"></div></div>`).join("")}</div><div class="fb" id="fb${k}"></div>`}if(a.type==="tap"){PS[k]={need:a.lines.reduce((s,l)=>s+l.toks.filter(x=>x[1]===1).length,0),got:0}
box.innerHTML=head(k,a,t("tapHint"))+a.lines.map((ln,li)=>`<div class="tokens">${ln.toks.map((tk,ti)=>`<button class="tok" onclick="MJ.tap(${k},${li},${ti},this)">${tk[0]}</button>`).join("")}</div><div class="ref hint">${t("surah")} ${tx(SURAH[ln.s])} · ${t("ayah")} ${ln.a}</div>`).join("")+`<div class="fb" id="fb${k}"></div>`}if(a.type==="recite"){const V=STEPS[CUR-1].ex.map(e=>e.v)
PS[k]={i:0,err:0,V}
box.innerHTML=head(k,a,t("rcHint"))+`<div id="rc${k}"></div><div class="fb" id="fb${k}"></div>`
rcQ(k)}if(a.type==="order"){PS[k]={n:0}
const disp=i=>L()&&a.en?a.en[i]:a.seq[i]
const order=a.seq.map((_,i)=>i).sort(()=>Math.random()-.5)
const wide=a.seq.some(x=>x.length>2)
box.innerHTML=head(k,a,tx(a.hint))+`<div class="order" id="slots${k}" dir="${wide&&L()?"ltr":"rtl"}">${a.seq.map(()=>`<span class="slot" style="${wide?"width:auto;min-width:96px;padding:0 10px;font-size:18px":""}"></span>`).join("")}</div>\n     <div class="letters" dir="rtl">${order.map(i=>`<button class="lb" style="${wide?"width:auto;padding:0 14px;font-size:18px":""}" onclick="MJ.ord(${k},${i},this)">${disp(i)}</button>`).join("")}</div>\n     <button class="btn ghost" style="padding:6px 14px" onclick="MJ.redoAct(${k})">${t("redo")}</button><div class="fb" id="fb${k}"></div>`}}function rcQ(k){const p=PS[k],V=p.V,box=$("rc"+k)
if(p.i>=V.length){const ok=p.err<=1
const f=$("fb"+k)
if(f){f.className="fb"
f.textContent=""}if(ok){S.hifz=S.hifz||{}
S.hifz[CUR]=1
save()
actOk(k)}box.innerHTML=`<div class="rcdone ${ok?"ok":""}">${ok?LAMP+" "+t("hifzGot"):t("hifzRetry")}</div><button class="btn ghost" style="padding:6px 14px" onclick="MJ.redoAct(${k})">${t("redo")}</button>`
return}const v=V[p.i],others=V.filter((_,j)=>j!==p.i).map(x=>x[1]).sort(()=>Math.random()-.5).slice(0,2),opts=[v[1],...others].sort(()=>Math.random()-.5)
p.opts=opts
box.innerHTML=`<div class="rcq" dir="rtl"><div class="rcn">${p.i+1} / ${V.length}</div><div class="rcs">${v[0]}</div><div class="rco">${opts.map((o,j)=>`<button class="opt" onclick="MJ.rc(${k},${j},this)">${o}</button>`).join("")}</div></div>`}function rc(k,j,b){const p=PS[k],v=p.V[p.i]
if(p.opts[j]===v[1]){b.classList.add("ok")
fb("fb"+k,true,t("right"))
p.i++
setTimeout(()=>rcQ(k),650)}else{p.err++
b.classList.add("no")
b.disabled=true
fb("fb"+k,false,t("wrongTry"))}}function revBox(){const d=dueSteps().length,nx=nextRevIn()
if(!S.passed.length&&!d)return""
return`<div class="revbox ${d?"due":""}"><div class="ri">🔁</div><div><b>${d?t("revToday"):t("revNone")}</b><small>${d?`${nSteps(d)} ${t("revSteps")}`:nx?`${t("revNext")} ${nDays(nx)}`:""}</small></div>${d?`<button class="btn gold" onclick="MJ.go('murajaa')">${t("revStart")}</button>`:""}</div>`}function renderMur(app){const due=dueSteps().slice(0,4)
app.innerHTML=`<div class="shead"><div><div class="k">${ct("t")}</div><h1>${t("revT")}</h1></div><span class="spacer"></span><button class="btn ghost" onclick="MJ.go('course')">${t("toCourse")}</button></div><div class="panel" id="mp" data-no-tilawa></div>`
if(!due.length){$("mp").innerHTML=`<div class="result"><h2>${t("revNone")}</h2></div>`
return}const picks=due.map(i=>{const A=bank(i)
return perm(A.length).map(k=>A[k]).sort((a,b)=>(S.miss[b.key]||0)-(S.miss[a.key]||0)).slice(0,1).concat(pickN(genQ(i),1))}).map((p,k)=>p.length<2?p.concat(bank(due[k]).filter(x=>!p.some(y=>y.key===x.key)).slice(0,1)):p)
const L1=revFill([...picks.map(p=>p[0]),...picks.map(p=>p[1])].filter(Boolean),due.map(i=>pickN(bank(i),99).concat(pickN(genQ(i),99))))
startQZ(L1,{el:$("mp"),pass:0,title:t("revT"),needTxt:t("revHint"),onEnd:()=>{const res=revRes(x=>x.st)
const ids=Object.keys(res).map(Number)
ids.forEach(i=>revMark(i,res[i]))
save()
const base=QZ.sl.filter(x=>x.tag==="c").length,sc=QZ.sl.filter((x,k)=>x.tag==="c"&&QZ.ans[k]).length,wrong=ids.filter(i=>!res[i])
QZ.el.innerHTML=`<div class="result"><div class="big">${sc} ${t("ofW")} ${base}</div><h2>${!wrong.length?t("revAll"):t("revSome")}</h2><div class="revl">${ids.map(i=>`<div class="${res[i]?"ok":"no"}"><span>${t("stepOf")} ${i}: ${tx(STEPS[i-1].t)}</span><small>${mastDots(mastOf(S,i))}${t(["","pas3","pMas","pFix"][mastOf(S,i)]||"pas3")} · ${t("revNext")} ${nDays(S.rev[i][1]-today())}</small></div>`).join("")}</div>${wrong.length?`<p class="hint">${t("revGoBack")}</p><div class="row" style="justify-content:center">${wrong.map(i=>`<button class="btn ghost" onclick="MJ.go('step-${i}')">${t("stepOf")} ${i}: ${tx(STEPS[i-1].t)}</button>`).join("")}</div>`:""}<div class="row" style="justify-content:center;margin-top:14px">${dueSteps().length?`<button class="btn gold" onclick="MJ.go('murajaa')">${t("revStart")}</button>`:""}<button class="btn" onclick="MJ.go('course')">${t("toCourse")}</button></div></div>`}})}function dueAll(){const d=today(),out=[]
SUBJ.filter(x=>!MINE||!MINE.length||MINE.includes(x.id)).forEach(x=>x.courses.forEach(c=>{if(!c.live)return
const r=lsGet(c.id)
if(!r)return;(r.passed||[]).forEach(i=>{const v=(r.rev||{})[i]||[0,d]
if(v[1]<=d&&i<=c.n)out.push({cid:c.id,t:c.t,i,late:d-v[1]})})}))
return out.sort((a,b)=>b.late-a.late)}async function loadCourse(cid){return JSON.parse((await(await fetch(COURSES[cid],{cache:"no-cache"})).text()).replace(/\u08F1/g,"ٞ"))}function fb(id,ok,msg){const f=$(id)
if(!f)return
f.className="fb "+(ok?"ok":"no")
f.textContent=msg}function pick(k,i){const b=$(`it${k}-${i}`)
$("act"+k).querySelectorAll(".lb").forEach(x=>x.classList.remove("sel"))
PS[k].sel=i
b.classList.add("sel")}function drop(k,bi){const a=STEPS[CUR-1].practice[k],p=PS[k]
if(p.sel===null){fb("fb"+k,false,t("pickFirst"))
return}const it=a.items[p.sel]
if(it[1]===bi){$(`bin${k}-${bi}`).insertAdjacentHTML("beforeend",`<span class="${a.q?"w":it[0].length>2?"wt":""}">${L()&&a.en?a.en[p.sel]:it[0]}</span>`)
$(`it${k}-${p.sel}`).classList.add("gone")
p.left--
fb("fb"+k,true,p.left===0?t("allSorted"):t("right"))
if(p.left===0)actOk(k)}else fb("fb"+k,false,t("wrongTry"))
$(`it${k}-${p.sel}`).classList.remove("sel")
p.sel=null}function tap(k,li,ti,b){const a=STEPS[CUR-1].practice[k],tk=a.lines[li].toks[ti],p=PS[k]
if(tk[1]===1){if(!b.classList.contains("ok")){b.classList.add("ok")
p.got++
if(p.got===p.need)actOk(k)}fb("fb"+k,true,p.got>=p.need?t("tapAll"):t("tapOk"))}else{b.classList.add("no")
fb("fb"+k,false,tk[2]?tx(tk[2]):t("tapNo"))
setTimeout(()=>b.classList.remove("no"),1400)}}function ord(k,i,b){const a=STEPS[CUR-1].practice[k],p=PS[k]
if(p.n>=a.seq.length)return
if(a.seq[i]===a.seq[p.n]){const s=$("slots"+k).children[p.n]
s.textContent=b.textContent
s.classList.add("f")
b.classList.add("gone")
p.n++
fb("fb"+k,true,p.n===a.seq.length?t("ordDone"):t("ordOk"))
if(p.n===a.seq.length)actOk(k)}else fb("fb"+k,false,t("ordNo"))}let QZ={}
function perm(n){const a=[...Array(n).keys()]
for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}function pickN(arr,n){return perm(arr.length).slice(0,n).map(j=>arr[j])}function optsHtml(q,fn){const o=tx(q.o),idk=k=>/لا أعرف|know yet/.test(o[k])
const pr=perm(o.length)
return[...pr.filter(k=>!idk(k)),...pr.filter(idk)].map(k=>`<button class="opt" data-k="${k}" onclick="MJ.${fn}(${k})">${o[k]}</button>`).join("")}const bank=i=>(STEPS[i-1].quiz||[]).map((q,j)=>({q,st:i,key:i+":"+j,tag:"c"}))
function genQ(i){const out=[];(STEPS[i-1].practice||[]).forEach((a,k)=>{if(a.type==="sort"&&a.bins.length>=2){const txt=x=>a.items.filter(y=>y[0]===x).length
a.items.forEach((it,n)=>{if(txt(it[0])>1)return
const w=a.q?`<span class="q">${it[0]}</span>`:`«${it[0]}»`
out.push({q:{q:[`${a.t[0]}<br>${w}`,`${a.t[1]||a.t[0]}<br>${a.en?`“${a.en[n]}”`:w}`],o:[a.bins.map(b=>b[0]),a.bins.map(b=>b[1]||b[0])],c:it[1],e:["",""]},st:i,key:"",id:i+"g"+k+"."+n,tag:"c"})})}if(a.type==="order"&&a.seq.length>=4&&!a.ng&&!/جمل/.test(a.t[0])&&new Set(a.seq).size===a.seq.length){const E=a.en||a.seq
for(let n=0;n<a.seq.length-1;n++){const oth=pickN(a.seq.map((_,j)=>j).filter(j=>j!==n&&j!==n+1),3),o=[n+1,...oth]
out.push({q:{q:[`${a.t[0]}<br>ما الذي يأتي بعد «${a.seq[n]}» مباشرة؟`,`${a.t[1]||a.t[0]}<br>What comes right after “${E[n]}”?`],o:[o.map(j=>a.seq[j]),o.map(j=>E[j])],c:0,e:["",""]},st:i,key:"",id:i+"o"+k+"."+n,tag:"c"})}}})
return out}function startQZ(sl,opt){QZ=Object.assign({sl,i:0,ans:[],pass:4,again:true},opt)
QZ.items=sl.map(x=>x.q)
quizQ()}function quiz(el){const i=CUR,A=bank(i),at=S.att[i],done=isPassed(i)
let sl
const ap=A.filter(x=>x.q.ap)
if(!at&&!done)sl=ap.length?(z=>perm(z.length).map(k=>z[k]))([...pickN(A.filter(x=>!x.q.ap),3),...pickN(ap,2)]):perm(A.length).map(k=>A[k])
else{const w=at&&at[2]||[],bad=A.filter(x=>w.includes(x.key)),rest=A.filter(x=>!w.includes(x.key)),G=pickN(genQ(i),2)
sl=[...bad.slice(0,3),...G]
sl=sl.concat(pickN(rest,Math.max(0,5-sl.length)))
if(sl.length<5)sl=sl.concat(bad.slice(3,3+5-sl.length))
sl=perm(sl.length).map(k=>sl[k])}const own=sl.length
const old=S.passed.filter(j=>j!==i&&(STEPS[j-1].quiz||[]).length).sort((a,b)=>(S.rev[a]||[0])[0]-(S.rev[b]||[0])[0]||Math.random()-.5)[0]
if(old){const B=bank(old)
sl.splice(3,0,Object.assign({},B[Math.floor(Math.random()*B.length)],{tag:"v"}))}startQZ(sl,{el,own,pass:passOf(own),needTxt:needT(own),txt:1,onEnd:stepEnd})}function focusQ(on){document.body.classList.toggle("mjfocus",on)}function exitQ(){focusQ(false)
if(/\/step-\d+$/.test(location.hash))showPart(2)
else go("course")}window.addEventListener("hashchange",()=>focusQ(false))
function quizQ(){const el=QZ.el,Qs=QZ.items
if(QZ.i>=Qs.length){focusQ(false)
return QZ.onEnd()}if(!document.body.classList.contains("mjfocus")){focusQ(true)
window.scrollTo({top:0})}const x=QZ.sl&&QZ.sl[QZ.i]
const q=Qs[QZ.i],note=x&&x.tag==="r"?t("redoQ"):x&&x.tag==="v"?`${t("mixQ")} ${x.st} · ${t("mixN")}`:`${t("qOf")} ${QZ.sl?QZ.sl.slice(0,QZ.i+1).filter(y=>y.tag==="c").length:QZ.i+1} ${t("from")} ${QZ.sl?QZ.sl.filter(y=>y.tag==="c").length:Qs.length} · ${QZ.needTxt}`,TB=QZ.txt&&x?stepText(x.st):""
el.innerHTML=`<div class="qhead"><h2>${QZ.title||t("qTitle")}</h2><button class="qx" onclick="MJ.exitQ()">${PIC.x}<span>${t("exitQ")}</span></button></div><div class="qbar">${Qs.map((_,k)=>`<i class="${k<QZ.i?QZ.ans[k]?"ok":"no":k===QZ.i?"cur":""}"></i>`).join("")}</div>\n   <p class="hint ${x&&x.tag!=="c"?"qtag":""}">${note}</p>${TB?`<details class="rdt qtx"><summary>${t("viewTx")}</summary><div class="lc on">${TB}</div></details>`:""}\n   <div class="qq on"><div class="qt">${bi(q.q)}</div><div class="opts" id="opts">${optsHtml(q,"answer")}</div>\n   <div class="fb" id="qfb" role="status"></div><div id="qwhy"></div><div class="navrow" style="justify-content:flex-end"><button class="btn" id="qn" style="display:none" onclick="MJ.nextQ()"></button></div></div>`}function stepText(i){const st=STEPS[i-1]
if(!st||!st.learn)return""
const d=document.createElement("div")
d.innerHTML=st.learn.map(h=>Array.isArray(h)?h[0]:h).join("")
const B=[...d.querySelectorAll(".poem,.hadith")]
B.forEach(b=>{b.classList.remove("h2")
b.querySelectorAll("button,.mean,.src").forEach(x=>x.remove())})
return B.map(b=>b.outerHTML).join("")}const plain=h=>String(h).replace(/<[^>]+>/g," ").replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g,"").replace(/[أإآٱ]/g,"ا")
function whyCard(x){const st=STEPS[x.st-1],l=L(),C=st.learn||[]
if(!C.length)return""
const ws=[...new Set(plain(x.q.q[l]+" "+x.q.o[l][x.q.c]).split(/[^\p{L}\d]+/u).filter(w=>w.length>2))]
let bi0=0,best=-1
C.forEach((h,k)=>{const p=plain(tx(h)),v=ws.filter(w=>p.includes(w)).length
if(v>best){best=v
bi0=k}})
return`<details class="qwhy"><summary>${t("whyT")}</summary><div class="lc on">${tx(lcFix(C[bi0]))}</div></details>`}function answer(k){const q=QZ.items[QZ.i],x=QZ.sl&&QZ.sl[QZ.i]
if(QZ.ans.length>QZ.i)return
const ok=k===q.c
QZ.ans.push(ok)
if(!ok&&x){if(x.key&&x.tag!=="r"){S.miss[x.key]=(S.miss[x.key]||0)+1
save()}if(x.tag==="v"&&S.rev[x.st]){const d=today()
S.rev[x.st]=[Math.max(0,S.rev[x.st][0]-1),Math.min(S.rev[x.st][1],d+1)]
save()}if(QZ.again&&(x.n||0)<2){QZ.sl.push(Object.assign({},x,{tag:"r",n:(x.n||0)+1}))
QZ.items.push(q)}}const ob=j=>document.querySelector('#opts .opt[data-k="'+j+'"]')
ob(q.c).classList.add("ok")
if(!ok)ob(k).classList.add("no")
document.querySelectorAll("#opts .opt").forEach(b=>b.disabled=true)
const f=$("qfb")
f.className="fb "+(ok?"ok":"no")
f.innerHTML=(ok?t("okAns"):t("rightIs")+tx(q.o)[q.c]+". ")+(tx(exOf(q.e))||"")
if(!ok&&x)$("qwhy").innerHTML=whyCard(x)
const nb=$("qn")
nb.textContent=QZ.i>=QZ.items.length-1?t("result"):t("nextQ")
nb.style.display=""
nb.focus({preventScroll:true})}function stairs(lit){return`<div class="stairs-anim">${Array.from({length:6},(_,k)=>`<i style="height:${30+k*15}px;animation-delay:${k*.12}s" class="${k<lit?"lit":""}"></i>`).join("")}</div>`}function stepEnd(){const own=QZ.sl.map((x,k)=>x.tag==="c"?k:-1).filter(k=>k>=0),sc=own.filter(k=>QZ.ans[k]).length,pass=sc>=QZ.pass,i=CUR,tot=own.length
const at=S.att[i]||[0,0,[]]
if(!isPassed(i))S.att[i]=[at[0]+1,sc,own.filter(k=>!QZ.ans[k]&&QZ.sl[k].key).map(k=>QZ.sl[k].key)]
save()
const first=!isPassed(i)
if(pass&&!isPassed(i)){S.passed.push(i);(S.pd=S.pd||{})[i]=today()
S.rev=S.rev||{}
if(!S.rev[i])S.rev[i]=[0,today()+1]
save()
certMark()}const lv=levelOf(i),pos=LEVELS[lv].steps.indexOf(i)+1
let msg=t("opened"),btn=i<N&&unlocked(i+1)?`<button class="btn gold" onclick="MJ.go('step-${i+1}')">${t("nextStep")}</button>`:""
if(pass&&LEVELS[lv].steps[LEVELS[lv].steps.length-1]===i){msg=lv<2?t("needRest"):certOk()?"":t("allDone")
btn=lv===2&&certOk()?`<button class="btn gold" onclick="MJ.go('certificate')">${t("certT")}</button>`:`<button class="btn gold" onclick="MJ.go('test-${lv<2?"l"+(lv+1):"final"}')">${t("takeTest")}</button>`}QZ.el.innerHTML=`<div class="result">${stairs(pass?pos:pos-1)}<div class="big">${sc} ${t("ofW")} ${tot}</div><p class="hint">${t("firstTry")}</p>\n   <h2>${pass?t("climbed")+" "+i:t("almost")}</h2><p class="hint">${pass?(first?t("backTom")+"<br>":"")+msg:QZ.needTxt+"<br>"+((S.att[i]||[0])[0]>=2?t("stuckH"):t("newQs"))}</p>\n   <div class="row" style="justify-content:center;margin-top:16px">${pass?btn+`<button class="btn ghost" onclick="MJ.go('course')">${t("seeLadder")}</button>`:`${(S.att[i]||[0])[0]>=2?`<button class="btn" onclick="MJ.showPart(1)">${t("tryEx")}</button>`:`<button class="btn" onclick="MJ.review()">${t("review")}</button>`}<button class="btn gold" onclick="MJ.showPart(3)">${t("retry")}</button>`}</div></div>`
renderStepper()}let RS={}
function textBlock(st,small){return`<div class="rd ${small?"sm":""}">${st.img?`<img class="rimg" src="${st.img}" alt="" loading="lazy">`:""}${st.text.map(p=>`<p>${p}</p>`).join("")}${st.img2?`<img class="rimg2" src="${st.img2}" alt="" loading="lazy">`:""}<div class="ref hint">${t("bookP")} ${st.p}</div></div>`}function renderRead(app,i){const st=STEPS[i-1],lv=levelOf(i)
if(!st.practice){st.practice=[]
st.qs.forEach((q,j)=>{if(q.k==="r"){q.pi=st.practice.length
st.practice.push({num:j+1,type:"order",t:q.q,hint:t("ordHint"),seq:q.seq})}if(q.k==="s"){q.pi=st.practice.length
st.practice.push({num:j+1,type:"sort",t:q.q,bins:q.bins,items:q.items})}})}app.innerHTML=`<div class="shead"><div><div class="k">${tx(LEVELS[lv].n)} · ${t("stepOf")} ${i} ${L()?"of":"من"} ${N} · ${st.sub}</div><h1>«${st.t}»</h1></div><span class="spacer"></span><button class="btn ghost" onclick="MJ.go('course')">${t("toCourse")}</button></div>\n   <div class="stepper" id="stepper"></div><div class="panel" id="sp"></div>`
readPart(0)}function readPart(k){part=k
const st=STEPS[CUR-1]
$("stepper").innerHTML=T.rparts[L()].map((p,j)=>`<button class="sp ${j===k?"on":""} ${j<k?"ok":""}" onclick="MJ.readPart(${j})"><span class="n">${j+1}</span><b>${p}</b></button>`).join("")
const el=$("sp")
if(k===0){el.innerHTML=textBlock(st)+(st.note&&isStaffC()?`<div class="defn"><b>${t("tNote")}:</b> ${st.note}</div>`:"")+`<div class="navrow" style="justify-content:flex-end"><button class="btn gold" onclick="MJ.readPart(1)">${t("toQs")}</button></div>`
return}RS={ans:{}}
el.innerHTML=`<details class="rdt"><summary>${t("showText")}</summary>${textBlock(st,1)}</details><p class="hint">${t("rNeed")}</p>`+st.qs.map((q,j)=>{const h=`<h3><span class="num">${j+1}</span>${q.q}</h3>`
if(q.k==="m")return`<div class="act rq">${h}<div class="opts" id="ro${j}">${q.o.map((o,m)=>`<button class="opt" onclick="MJ.rans(${j},${m})">${o}</button>`).join("")}</div><div class="fb" id="rf${j}"></div></div>`
if(q.k==="o")return`<div class="act rq">${h}<textarea class="inp rta" rows="2" placeholder="${t("myAns")}"></textarea><button class="btn ghost" style="padding:4px 14px" onclick="this.nextElementSibling.hidden=false;this.hidden=true">${t("model")}</button><p class="ca" hidden>${q.a}</p></div>`
return`<div class="act" id="act${q.pi}"></div>`}).join("")+`<div class="fb" id="rfin"></div><div class="navrow"><button class="btn ghost" onclick="MJ.readPart(0)">${t("rparts")[0]}</button><button class="btn gold" onclick="MJ.rfin()">${t("finish")}</button></div>`
st.practice.forEach((a,j)=>drawAct(j))}function rans(j,m){const q=STEPS[CUR-1].qs[j]
if(j in RS.ans)return
const ok=m===q.c
RS.ans[j]=ok
const bs=document.querySelectorAll("#ro"+j+" .opt")
bs[q.c].classList.add("ok")
if(!ok)bs[m].classList.add("no")
bs.forEach(b=>b.disabled=true)
const f=$("rf"+j)
f.className="fb "+(ok?"ok":"no")
f.innerHTML=(ok?t("okAns"):t("rightIs")+q.o[q.c]+" ")+(q.why||"")}function rfin(){const st=STEPS[CUR-1],mi=st.qs.map((q,j)=>q.k==="m"?j:-1).filter(j=>j>=0)
if(mi.some(j=>!(j in RS.ans))){fb("rfin",false,t("rLeft"))
return}const sc=mi.filter(j=>RS.ans[j]).length
QZ={items:mi.length?mi:[0],ans:mi.length?mi.map(j=>RS.ans[j]):[true],el:$("sp"),pass:Math.max(0,(mi.length||1)-1),needTxt:t("rNeed")}
stepEnd()
$("stepper").innerHTML=T.rparts[L()].map((p,j)=>`<button class="sp ok" onclick="MJ.readPart(${j})"><span class="n">${j+1}</span><b>${p}</b></button>`).join("")}function testName(key){return key==="final"?L()?"Final test":"الاختبار النهائي":`${t("testT")} ${tx(LEVELS[key==="l1"?0:1].n)}`}function renderTest(app,key){let items=[]
if(D.meta.kind==="read"){const pool=[],sts=key==="final"?STEPS:LEVELS[key==="l1"?0:1].steps.map(i=>STEPS[i-1])
sts.forEach(s=>{if(s.quiz&&s.quiz.length){const qq=s.quiz[Math.floor(Math.random()*s.quiz.length)]
pool.push({q:"«"+s.t+"» — "+qq.q,o:[qq.o,qq.o],c:qq.c,e:qq.e||""})}})
pool.sort(()=>Math.random()-.5)
items=pool.slice(0,key==="final"?20:15)}else{if(key==="final")STEPS.forEach(s=>items.push(...pickN(s.quiz,N<=12?2:1)))
else{const ss=LEVELS[key==="l1"?0:1].steps,per=Math.max(2,Math.ceil(10/ss.length))
ss.forEach(i=>items.push(...pickN(STEPS[i-1].quiz,per)))}items=pickN(items,key==="final"||items.length<=12?items.length:10)}const need=Math.ceil(items.length*.8)
app.innerHTML=`<div class="shead"><div><div class="k">${ct("t")}</div><h1>${testName(key)}</h1></div><span class="spacer"></span><button class="btn ghost" onclick="MJ.go('course')">${t("toCourse")}</button></div><div class="panel" id="tp" data-no-tilawa></div>`
QZ={items,i:0,ans:[],el:$("tp"),pass:need,title:testName(key),needTxt:t("testNeed"),onEnd:()=>{const sc=QZ.ans.filter(Boolean).length,pass=sc>=need
if(pass){S.tests[key]=true
save()
certMark()}const cf=key!=="final"||certOk()
const medal=key==="final"?LEVELS[2].medal:LEVELS[key==="l1"?0:1].medal
QZ.el.innerHTML=`<div class="result">${stairs(pass?6:3)}<div class="big">${sc} ${t("ofW")} ${items.length}</div><h2>${pass?t("passedTest"):t("almost")}</h2>\n     <p class="hint">${pass?cf?`${t("medalGot")} «${tx(medal)}»`:`${t("certLeft")} ${nSteps(N-S.passed.length)}.`:t("testNeed")}</p>\n     <div class="row" style="justify-content:center;margin-top:16px">${pass?key==="final"?cf?`<button class="btn gold" onclick="MJ.go('certificate')">${t("certT")}</button>`:`<button class="btn gold" onclick="MJ.go('step-${nextStep()}')">${t("certGo")}</button>`:`<button class="btn gold" onclick="MJ.go('step-${key==="l1"?LEVELS[1].steps[0]:LEVELS[2].steps[0]}')">${t("nextStep")}</button><button class="btn ghost" onclick="MJ.go('certificate-${key}')">${t("lvCert")}</button>`:`<button class="btn gold" onclick="MJ.go('test-${key}')">${t("retry")}</button>`}<button class="btn ghost" onclick="MJ.go('course')">${t("seeLadder")}</button></div></div>`}}
quizQ()}function renderCert(app){if(!certOk()&&!staffOpen()){go("course")
return}certMark()
const d=S.tests.certOn?new Date(S.tests.certOn+"T12:00:00"):new Date,ds=`${d.getDate()}/${d.getMonth()+1}/${d.getFullYear()}`
app.innerHTML=`<div class="shead"><div><div class="k">${ct("t")}</div><h1>${t("certT")}</h1></div><span class="spacer"></span><button class="btn ghost" onclick="window.print()">🖨 ${t("print")}</button><button class="btn ghost" onclick="MJ.go('course')">${t("toCourse")}</button></div>\n   <div class="row" style="justify-content:center"><input class="inp" id="nm" value="${(S.name||"").replace(/"/g,"&quot;")}" placeholder="${t("certName")}"><button class="btn" onclick="MJ.setName()">${t("showCert")}</button></div>\n   <div class="cert"><img src="art/brand/hiraa-lockup-light.svg" alt="حراء"><h1>${t("certT")}</h1><p class="meta">${L()?"Wa Sābiqū · Master Recitation":"وسابقوا · أتقن تلاوتك"} · ${ct("t")}</p>\n    <div class="nm">${S.name?S.name.replace(/</g,"&lt;"):"—"}</div><p>${ct("cert")}</p>\n    <div class="medals" style="max-width:520px;margin:14px auto">${LEVELS.map(l=>`<div class="medal got">${tx(l.medal)}</div>`).join("")}</div>\n    <p class="meta">${t("date")}: ${ds}</p></div>`}async function renderGlos(app){app.innerHTML=`<div class="shead"><div><div class="k">${ct("t")}</div><h1>${t("glos")}</h1></div><span class="spacer"></span><button class="btn ghost" onclick="MJ.go('course')">${t("toCourse")}</button></div><p class="hint">${t("glosH")}</p><input class="inp" id="gq" placeholder="${t("glosQ")}" oninput="MJ.gf(this.value)" style="max-width:420px"><div class="glos" id="gl"></div>`
const G=(await loadGlos())[CID]||[]
$("gl").innerHTML=G.length?G.map(g=>`<div class="gi" data-k="${(plain(g[0])+" "+g[0]+" "+g[1]+" "+g[2]+" "+plain(g[4]||"")).toLowerCase().replace(/"/g,"")}"><div class="ga" dir="rtl" lang="ar">${g[0]}</div><div class="gd">${g[4]?`<p dir="rtl" lang="ar">${g[4]}</p>`:""}<div class="ge" dir="ltr" lang="en"><b>${g[1]}</b><span>${g[2]}</span></div></div><button class="gs" onclick="MJ.go('step-${g[3]}')">${t("stepOf")} ${g[3]}</button></div>`).join(""):`<p class="hint">${t("glosNone")}</p>`}function gf(v){v=plain((v||"").trim().toLowerCase())
document.querySelectorAll("#gl .gi").forEach(e=>e.hidden=!!v&&!e.dataset.k.includes(v))}function renderLvCert(app,key){if(!S.tests[key]&&!staffOpen()){go("course")
return}const Lv=LEVELS[key==="l1"?0:1],d=new Date,ds=`${d.getDate()}/${d.getMonth()+1}/${d.getFullYear()}`
app.innerHTML=`<div class="shead"><div><div class="k">${ct("t")}</div><h1>${t("lvCert")}</h1></div><span class="spacer"></span><button class="btn ghost" onclick="window.print()">🖨 ${t("print")}</button><button class="btn ghost" onclick="MJ.go('course')">${t("toCourse")}</button></div>\n   <div class="row" style="justify-content:center"><input class="inp" id="nm" value="${(S.name||"").replace(/"/g,"&quot;")}" placeholder="${t("certName")}"><button class="btn" onclick="MJ.setName()">${t("showCert")}</button></div>\n   <div class="cert lv"><img src="art/brand/hiraa-lockup-light.svg" alt="حراء"><h1>${t("lvCertH")}</h1><p class="meta">${L()?"Wa Sābiqū · Master Recitation":"وسابقوا · أتقن تلاوتك"} · ${ct("t")}</p>\n    <div class="nm">${S.name?S.name.replace(/</g,"&lt;"):"—"}</div>\n    <p>${t("lvCertP")} «${tx(Lv.n)}» (${Lv.steps.length} ${t("lvSteps")}) ${t("lvCertP2")}</p>\n    <div class="medals" style="max-width:320px;margin:14px auto"><div class="medal got">${tx(Lv.medal)}</div></div>\n    <p class="meta">${t("date")}: ${ds}</p></div>`}let MYCL=null
async function myClasses(){if(MYCL)return MYCL
const uid=C.state.session&&C.state.session.user.id
if(!uid)return MYCL=[]
const{data:pr}=await C.sb.from("profiles").select("school_id").eq("id",uid).maybeSingle()
const sid=pr&&pr.school_id
let q=C.sb.from("classes").select("id,name,year_group,school_id").order("year_group")
if(sid)q=q.eq("school_id",sid)
const{data}=await q
return MYCL=data||[]}function stepsLabel(st){if(!st||!st.length)return t("asgAll")
const lv=LEVELS.findIndex(l=>l.steps.length===st.length&&l.steps.every(x=>st.includes(x)))
if(lv>=0)return tx(LEVELS[lv].n)
return st.length===1?`${t("stepOf")} ${st[0]}: ${tx(STEPS[st[0]-1].t)}`:`${t("stepOf")} ${st.join("، ")}`}async function asgBox(){const el=$("mjAsg")
if(!el||!C.state.session||isStaffC())return
try{const{data}=await C.sb.from("maarij_assignments").select("id,steps,due_at,note").eq("course",CID).order("created_at",{ascending:false}).limit(5)
if(!data||!data.length||!$("mjAsg"))return
$("mjAsg").innerHTML=data.map(a=>{const st=a.steps&&a.steps.length?a.steps:STEPS.map((_,i)=>i+1)
const d=st.filter(isPassed).length
return`<div class="asgbox"><div class="ri">📌</div><div><b>${t("asgFrom")}: ${stepsLabel(a.steps)}</b><small>${d} / ${st.length} ${t("asgDone")}${a.due_at?` · ${t("asgDue")} ${a.due_at}`:""}${a.note?` · ${C.esc(a.note)}`:""}</small><div class="bar"><i style="width:${Math.round(d/st.length*100)}%"></i></div></div>${d<st.length?`<button class="btn" onclick="MJ.go('step-${st.find(i=>!isPassed(i))}')">${t("asgGo")}</button>`:`<span class="pill">${t("got")}</span>`}</div>`}).join("")
document.querySelectorAll(".path .stp").forEach(x=>{const n=+(x.querySelector(".num")||{}).textContent
if(data.some(a=>!a.steps.length||a.steps.includes(n)))x.classList.add("asg")})}catch(e){}}async function renderReport(app){if(!isStaffC()){go("course")
return}app.innerHTML=`<div class="shead"><div><div class="k">${ct("t")}</div><h1>${t("repT")}</h1></div><span class="spacer"></span><button class="btn ghost" onclick="MJ.go('course')">${t("toCourse")}</button></div>\n   <div class="panel" id="rpA">${t("loading")}</div><div class="panel" id="rp" style="margin-top:14px"></div><div class="panel" id="rpM" style="margin-top:14px"></div>`
const cls=await myClasses()
const sel=RCL||""
const lvOpts=LEVELS.map((l,k)=>`<option value="L${k}">${tx(l.n)}</option>`).join("")+STEPS.map((x,k)=>`<option value="S${k+1}">${t("stepOf")} ${k+1}: ${tx(x.t)}</option>`).join("")
$("rpA").innerHTML=`<h2>${t("asgT")}</h2><div class="asgf"><label>${t("cls")}<select id="aCl" onchange="MJ.rcl(this.value)"><option value="">${t("allSt")}</option>${cls.map(c=>`<option value="${c.id}" ${c.id===sel?"selected":""}>${C.esc(c.name)}</option>`).join("")}</select></label>\n    <label>${t("asgWhat")}<select id="aSt"><option value="A">${t("asgAll")}</option>${lvOpts}</select></label><label>${t("asgDue")}<input type="date" id="aDue"></label><label style="flex:2">${t("asgNote")}<input id="aNote" maxlength="140"></label>\n    <button class="btn gold" onclick="MJ.asgAdd()">${t("asgAdd")}</button></div><div id="aList" class="hint"></div>`
asgList()
try{let ids=null
if(sel){const{data:cs}=await C.sb.from("class_students").select("student_id").eq("class_id",sel)
ids=(cs||[]).map(x=>x.student_id)}let q=C.sb.from("maarij_progress").select("user_id,passed,tests,scores,updated_at").eq("course",CID).order("updated_at",{ascending:false}).limit(500)
if(ids){if(!ids.length){$("rp").innerHTML=`<p class="hint">${t("noData")}</p>`
return}q=q.in("user_id",ids)}const{data}=await q
const rows=(data||[]).filter(r=>r.user_id!==(C.state.session&&C.state.session.user.id))
if(!rows.length){$("rp").innerHTML=`<p class="hint">${t("noData")}</p>`
$("rpM").innerHTML=""
return}const{data:ps}=await C.sb.from("profiles").select("id,full_name_ar,full_name_en").in("id",rows.map(r=>r.user_id))
const nm={};(ps||[]).forEach(p=>nm[p.id]=(L()?p.full_name_en||p.full_name_ar:p.full_name_ar||p.full_name_en)||"—")
const stuck=r=>{const a=(r.scores||{}).att||{}
return Object.keys(a).map(Number).filter(i=>i>=1&&i<=N&&a[i][0]>=2&&!(r.passed||[]).includes(i)).sort((x,y)=>x-y)}
$("rp").innerHTML=`<h2>${t("repProg")} (${rows.length})</h2><table class="mjr"><tr><th>${t("student")}</th><th>${t("steps")}</th><th>${t("pMas")}</th><th>${t("pFix")}</th><th>${t("helpS")}</th><th>${t("curStep")}</th><th>${t("medals")}</th><th>${LAMP}</th><th>${t("updated")}</th></tr>${rows.map(r=>{const p=r.passed||[]
let cur=N
for(let i=1;i<=N;i++)if(!p.includes(i)){cur=i
break}const ts=r.tests||{}
const d=new Date(r.updated_at)
const hz=Object.keys((r.scores||{}).hifz||{}).length
return`<tr><td>${C.esc(nm[r.user_id]||"—")}</td><td>${p.length} / ${N}</td><td>${mastN(r,2)-mastN(r,3)||"—"}</td><td>${mastN(r,3)||"—"}</td><td>${stuck(r).map(i=>`<a href="${hashFor("step-"+i)}">${i}</a>`).join("، ")||"—"}</td><td>${cur} · ${tx(STEPS[cur-1].t)}</td><td>${["l1","l2","final"].filter(k=>ts[k]).map(k=>k==="final"&&p.length<N?t("finOk"):tx(LEVELS[k==="l1"?0:k==="l2"?1:2].medal)).join("، ")||"—"}</td><td>${hz||"—"}</td><td>${d.getDate()}/${d.getMonth()+1}/${d.getFullYear()}</td></tr>`}).join("")}</table>`
if(!$("rpS"))$("rp").insertAdjacentHTML("afterend",'<div class="panel" id="rpS" style="margin-top:14px"></div>')
RP={rows,nm,stuck}
await asgList()
$("rpS").innerHTML=`<h2>${t("mapT")}</h2><p class="hint">${t("mapH")}</p>${!sel&&rows.some(r=>stuck(r).length)?`<p class="hint tgp">${t("tgPick")}</p>`:""}<table class="mjr"><tr><th>${t("stepOf")}</th><th>${t("helpN")}</th><th>${t("psN")}</th><th>${t("msN")}</th></tr>${STEPS.map((x,k)=>{const i=k+1,ps=rows.filter(r=>(r.passed||[]).includes(i)).length,ms=rows.filter(r=>mastOf(r,i)>=2).length,hp=rows.filter(r=>stuck(r).includes(i))
return`<tr><td><a href="${hashFor("step-"+i)}">${i} · ${tx(x.t)}</a></td><td>${hp.map(r=>C.esc(nm[r.user_id]||"—")).join("، ")||"—"}${hp.length&&sel?` <button class="btn ghost tgb" onclick="MJ.tg(${i})">${t(hp.length===1?"tgB1":"tgB")}</button>`:""}</td><td>${ps} / ${rows.length}</td><td>${ms||"—"}</td></tr>`}).join("")}</table>`
const agg={}
rows.forEach(r=>{const m=(r.scores||{}).miss||{}
for(const k in m){agg[k]=agg[k]||{n:0,c:0}
agg[k].n++
agg[k].c+=m[k]}})
const top=Object.entries(agg).sort((a,b)=>b[1].n-a[1].n||b[1].c-a[1].c).slice(0,10)
$("rpM").innerHTML=`<h2>${t("missT")}</h2><p class="hint">${t("missH")}</p>`+(top.length?`<table class="mjr"><tr><th>${t("stepOf")}</th><th>${t("qCol")}</th><th>${t("rightAns")}</th><th>${t("missN")}</th></tr>${top.map(([k,v])=>{const[st,j]=k.split(":").map(Number)
const q=STEPS[st-1]&&STEPS[st-1].quiz[j]
if(!q)return""
return`<tr><td><a href="${hashFor("step-"+st)}">${st}</a></td><td>${tx(q.q)}</td><td>${tx(q.o)[q.c]}</td><td><b>${v.n}</b> ${t("stud")}</td></tr>`}).join("")}</table>`:`<p class="hint">${t("noMiss")}</p>`)}catch(e){$("rp").textContent=String(e.message||e)}}let RCL="",RP=null,ASG=[]
const dStr=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`
const stuN=n=>L()?`${n} student${n===1?"":"s"}`:n===1?"طالب واحد":n===2?"طالبان":n<=10?`${n} طلاب`:`${n} طالبًا`
const dSay=s=>{const p=String(s).split("-")
return`${+p[2]}/${+p[1]}`}
function tg(i){const cls=RCL,hp=RP?RP.rows.filter(r=>RP.stuck(r).includes(i)):[]
if(!cls||!hp.length)return
const now=dStr(new Date),max=new Date,def=new Date
max.setDate(max.getDate()+60)
def.setDate(def.getDate()+7)
const open=id=>ASG.find(a=>a.targeted&&(a.steps||[]).includes(i)&&a.due_at>=now&&(a.maarij_targets||[]).some(x=>x.student_id===id))
const free=hp.filter(r=>!open(r.user_id)).length
let d=$("tgD")
if(d)d.remove()
d=document.createElement("dialog")
d.id="tgD"
d.className="tgd"
d.setAttribute("aria-labelledby","tgH")
d.innerHTML=`<form method="dialog"><h2 id="tgH">${t("stepOf")} ${i}: ${tx(STEPS[i-1].t)}</h2><fieldset><legend>${t("tgWho")}</legend>${hp.map((r,k)=>{const o=open(r.user_id)
return`<label class="tgs"><input type="checkbox" id="tgs${k}" value="${r.user_id}" ${o?"disabled":"checked"}><span>${C.esc(RP.nm[r.user_id]||"—")}</span>${o?`<small>${t("tgOpen")} ${dSay(o.due_at)}</small>`:""}</label>`}).join("")}</fieldset>\n   ${free?`<div class="asgf"><label>${t("tgDue")}<input type="date" id="tgDue" value="${dStr(def)}" min="${now}" max="${dStr(max)}"></label><label style="flex:2">${t("asgNote")}<input id="tgNote" maxlength="140"></label></div><p class="hint">${t("tgPriv")}</p>`:`<p class="hint">${t("tgAll")}</p>`}\n   <p class="tge" id="tgE" role="alert"></p><div class="row">${free?`<button type="button" class="btn" id="tgGo">${t("tgSend")}</button>`:""}<button class="btn ghost">${t(free?"tgCancel":"tgClose")}</button></div></form>`
$("mjApp").appendChild(d)
d.addEventListener("close",()=>d.remove())
d.showModal()
if(free)$("tgGo").onclick=async()=>{const b=$("tgGo"),ids=[...d.querySelectorAll(".tgs input:checked:not(:disabled)")].map(x=>x.value),due=$("tgDue").value
if(!ids.length){$("tgE").textContent=t("tgNone")
return}if(!due||due<now||due>dStr(max)){$("tgE").textContent=t("tgErrD")
return}b.disabled=true
$("tgE").textContent=""
let r
try{r=await C.sb.rpc("maarij_assign",{p_class:cls,p_course:CID,p_step:i,p_students:ids,p_due:due,p_note:$("tgNote").value.trim()||null})}catch(e){r={error:e}}if(!$("tgD"))return
if(r.error||!r.data){b.disabled=false
const m=String(r.error&&r.error.message||"")
$("tgE").textContent=t(/not_allowed/.test(m)?"tgErrC":/bad_due/.test(m)?"tgErrD":/already_open/.test(m)?"tgErrO":"tgErr")
return}const n=r.data.sent
d.innerHTML=`<form method="dialog"><h2 id="tgH" role="status">${t("tgOk")}</h2><p>${L()?`${stuN(n)} · ${t("asgDue")} ${dSay(due)}`:`${n===1?"إلى طالب واحد":n===2?"إلى طالبين":n<=10?`إلى ${n} طلاب`:`إلى ${n} طالبًا`} · ${t("asgDue")} ${dSay(due)}`}</p><div class="row"><button class="btn">${t("tgClose")}</button></div></form>`
asgList()}}async function asgList(){const el=$("aList")
if(!el)return
const cls=await myClasses()
const nm={}
cls.forEach(c=>nm[c.id]=c.name)
const{data}=await C.sb.from("maarij_assignments").select("id,class_id,steps,due_at,note,targeted,maarij_targets(student_id)").eq("course",CID).order("created_at",{ascending:false})
ASG=data||[]
const who=a=>{const T0=(a.maarij_targets||[]).map(x=>x.student_id),ns=T0.map(x=>RP&&RP.nm[x]).filter(Boolean),ok=RP?RP.rows.filter(r=>T0.includes(r.user_id)&&(a.steps||[]).every(s=>(r.passed||[]).includes(s))).length:0
return` · ${ns.length===T0.length&&T0.length?ns.map(C.esc).join("، "):stuN(T0.length)}${RP&&T0.length?` · ${t("tgDone")} ${ok} / ${T0.length}`:""}`}
el.innerHTML=data&&data.length?`<ul class="asgl">${data.map(a=>`<li><b>${C.esc(nm[a.class_id]||"—")}</b> · ${stepsLabel(a.steps)}${a.targeted?who(a):""}${a.due_at?" · "+t("asgDue")+" "+a.due_at:""}${a.note?" · "+C.esc(a.note):""} <button class="tlink" onclick="MJ.asgDel('${a.id}')">${t("asgDel")}</button></li>`).join("")}</ul>`:t("asgNone")}async function asgAdd(){const cl=$("aCl").value
if(!cl){alert(t("pickCls"))
return}const c=(await myClasses()).find(x=>x.id===cl)
const v=$("aSt").value
const steps=v==="A"?[]:v[0]==="L"?LEVELS[+v.slice(1)].steps:[+v.slice(1)]
const{error}=await C.sb.from("maarij_assignments").insert({school_id:c.school_id,class_id:cl,course:CID,steps,due_at:$("aDue").value||null,note:$("aNote").value.trim()||null})
if(error){alert(error.message)
return}$("aNote").value=""
asgList()}async function asgDel(id){if(!confirm(t("asgDelQ")))return
await C.sb.from("maarij_assignments").delete().eq("id",id)
asgList()}function board(){const on=document.body.classList.toggle("mjboard")
try{if(on&&document.documentElement.requestFullscreen)document.documentElement.requestFullscreen()
else if(!on&&document.fullscreenElement)document.exitFullscreen()}catch(e){}}document.addEventListener("fullscreenchange",()=>{if(!document.fullscreenElement)document.body.classList.remove("mjboard")})
window.addEventListener("hashchange",()=>{if(!/^#\/wasabiqu\/tajweed\/step-/.test(location.hash))document.body.classList.remove("mjboard")})
document.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target.matches&&e.target.matches(".mj .lvlname,.mj .basket")){e.preventDefault()
e.target.click()}})
window.MJ={go,gf,en:()=>{EN=!EN
try{localStorage.setItem("mj-en",EN?"1":"0")}catch(e){}const p=part
renderStep($("mjApp"),CUR)
if(p)showPart(p)},lvl:li=>{const e=$("lvl"+li)
if(e){const x=e.classList.toggle("shut")
e.querySelector(".lvlname").setAttribute("aria-expanded",!x)}},showPart,rc,board,tg,asgAdd,asgDel,rcl:v=>{RCL=v
route()},readPart,rans,rfin,lstep,play,setRep,setSlow,drawAct,pick,drop,tap,ord,answer,teacher:()=>{if(!isStaffC())return
S.open=!S.open
save()
route()},reset:()=>{if(!confirm(t("resetQ")))return
S={passed:[],tests:{},open:false,name:S.name,start:0,rev:{},hifz:{},miss:{},att:{},pt:{},pd:{}}
save()
route()},pans:k=>{const q=PLACE[P.i]
P.ans.push(k===q.c)
P.score+=k===q.c?1:0
P.i++
placeQ()},startAt:n=>{S.start=Math.max(S.start||0,n)
save()
go("step-"+n)},grade:(n,g)=>{if(n>1&&!isPassed(n)&&!unlocked(n)&&!confirm(t("grConfirm")))return
if(n>1){S.start=Math.max(S.start||0,n)
save()}go("step-"+n)},backLearn:()=>{lc=99
showPart(0)},review:()=>{lc=0
showPart(0)},nextQ:()=>{QZ.i++
quizQ()},exitQ,redoAct:k=>{drawAct(k)
if(STEPS[CUR-1].kind!=="read")actHead(k)},exDone:()=>{PT().e=1
save()
showPart(2)},actT,setName:()=>{S.name=$("nm").value.trim()
save()
route()}}
const TJ="tajweed"
const mjDue=async function(ctx){const keep=C,km=MINE
C=ctx
try{MINE=ctx.subjs?ctx.subjs.map(k=>({islamic:"isl",arabic:"ar",social:"soc"}[k])).filter(Boolean):null
const u=uid()
await loadAll()
if(!u||uid()!==u||ALLP!==u)throw new Error("maarij progress")
const{data,error}=await C.sb.from("maarij_assignments").select("id,course,steps,due_at,note").eq("course",TJ).order("created_at",{ascending:false}).limit(20)
if(error)throw error
const old=new Date
old.setDate(old.getDate()-14)
const asg=[];(Array.isArray(data)?data:[]).filter(x=>x.course===TJ).forEach(x=>{const sj=subjOf(x.course),c=sj&&sj.courses.find(y=>y.id===x.course)
if(!c||MINE&&MINE.length&&!MINE.includes(sj.id)||x.due_at&&x.due_at<dStr(old))return
const st=x.steps&&x.steps.length?x.steps:Array.from({length:c.n},(_,k)=>k+1),ps=(lsGet(c.id)||{}).passed||[],i=st.find(k=>!ps.includes(k))
if(i&&!asg.some(y=>y.cid===c.id&&y.i===i))asg.push({id:x.id,cid:c.id,t:c.t,i,left:st.filter(k=>!ps.includes(k)).length,due:x.due_at,note:x.note})})
const a=dueAll().filter(x=>x.cid===TJ),k=[...new Set(a.map(x=>x.cid))]
return{asg,n:a.length,courses:k.length,one:k.length===1?a[0].t:null}}finally{if(C===ctx){C=keep
MINE=km}}}
window.HiraaMaarij=async function(ctx){C=ctx
const parts=ctx.parts||[]
MINE=ctx.subjs?ctx.subjs.map(k=>({islamic:"isl",arabic:"ar",social:"soc"}[k])).filter(Boolean):null
if(MINE&&MINE.length&&!MINE.includes("isl")){if(ctx.notMine)ctx.notMine("subject")
location.hash="#/wasabiqu"
return}if(ctx.paint)ctx.paint("islamic")
SUB=parts[2]||"course"
ctx.h(`<div class="mj" dir="${L()?"ltr":"rtl"}" lang="${L()?"en":"ar"}"><div class="wrap"><nav class="mj-crumb" id="mjCrumb"></nav><div id="mjApp">${t("loading")}</div><p class="note">${t("foot")}${ctx.state.session?"":" · "+t("signHint")}</p></div></div>`)
if(!CACHE[TJ]){try{CACHE[TJ]=await loadCourse(TJ)}catch(e){if($("mjApp"))$("mjApp").textContent="تعذّر تحميل الدورة."
return}}if(!D||SUID!==uid()){SUID=uid()
D=CACHE[TJ];({SURAH,LEVELS,STEPS,PLACE}=D)
N=STEPS.length
loadS()}await Promise.all([loadRemote(),loadAud(),loadTm()])
if(location.hash.indexOf(BASE)!==0&&!/^#\/wasabiqu\?/.test(location.hash))return
route()}
window.HiraaMaarij.due=mjDue
window.HiraaMaarij.kids=async function(sb,ids){const{data,error}=await sb.from("maarij_progress").select("user_id,course,passed,scores").eq("course",TJ).in("user_id",ids)
if(error)throw error
const out={},d=today();(Array.isArray(data)?data:[]).filter(r=>r.course===TJ).forEach(r=>{const sj=subjOf(r.course),c=sj&&sj.courses.find(x=>x.id===r.course)
if(!c)return
const o=out[r.user_id]=out[r.user_id]||{week:0,passed:0,mastered:0,stuck:[]},p=(r.passed||[]).filter(i=>i>=1&&i<=c.n),s=r.scores||{},pd=s.pd||{},a=s.att||{}
o.passed+=p.length
o.mastered+=p.filter(i=>mastOf(r,i)>=2).length
o.week+=p.filter(i=>pd[i]&&d-pd[i]<7).length
Object.keys(a).map(Number).filter(i=>i>=1&&i<=c.n&&a[i][0]>=2&&!p.includes(i)).forEach(i=>o.stuck.push({cid:r.course,t:c.t,i,n:a[i][0]}))})
for(const k in out){const o=out[k]
o.stuck=o.stuck.sort((x,y)=>y.n-x.n).slice(0,2)
await Promise.all(o.stuck.map(async x=>{try{CACHE[x.cid]=CACHE[x.cid]||await loadCourse(x.cid)
x.s=CACHE[x.cid].STEPS[x.i-1].t}catch(e){}}))}return out}})()
window.HiraGI=function(){"use strict"
const O="#2B2A26",gold="#F5C16B",cream="#F6E0BC",wood="#B48254",sky="#92D8F9",pale="#CAE3F5",green="#519520",pink="#ED83A2",paper="#FFFEFA",teal="#0B6F78"
const s=(body,w)=>`<svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="${O}" stroke-width="${w||2.6}" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`
const g=(body,w)=>`<svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="${w||5}" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`
const p=(d,f)=>`<path d="${d}" fill="${f||"none"}"/>`
const GLYPH={"✓":g(p("M8 26c4 2.5 7.5 6.5 10.5 11C24 26 31 16.5 41 10")),"✗":g(p("M12 11c8 8 16 17 25 27M37 12c-9 7.5-17 16-25 25.5")),"★":`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1.800v2.200M8 21.500h8M9.200 18.400v3.100M14.800 18.400v3.100"/><path fill="currentColor" fill-rule="evenodd" d="M8.300 7.600C8.600 5.300 10 4 12 4s3.400 1.300 3.700 3.600h1.500l-1.700 10.800h-7L6.800 7.600zM12 9.600c1.900 2 2.300 3 2.300 4.100a2.300 2.300 0 0 1-4.600 0c0-1.100.4-2.100 2.300-4.100z"/></svg>`,"←":g(p("M41 25c-11-1.5-22-.5-33-.5M19 13C15.500 18 12 21.500 7.500 24.500c4.500 3 8.500 6.500 11 11"),4.5),"→":g(p("M7 25c11-1.500 22-.5 33-.5M29 13c3.500 5 7 8.500 11.500 11.500-4.500 3-8.500 6.500-11 11"),4.5),"↑":g(p("M25 41c-1.500-11-.5-22-.5-33M13 19c5-3.500 8.500-7 11.500-11.500 3 4.500 6.500 8.500 11 11"),4.5),"↓":g(p("M25 7c-1.500 11-.5 22-.5 33M13 29c5 3.500 8.500 7 11.500 11.500 3-4.500 6.500-8.500 11-11"),4.5),"↺":g(p("M11.500 18C15 10.500 24 7.500 31.500 10.500c8 3.500 11.500 12.500 8 20.500-3.500 7.500-12.500 11-20 8-4-1.700-6.800-4.500-8.500-8M9.500 8.500l1.500 10.500 10.500-.8"),4.5),"▶":g(p("M15 9.500c9 4.500 17.500 9 24.500 14.500-7.500 5.500-15.500 10-24.500 14.500.8-9.500-.3-19.500 0-29z","currentColor"),3.5)}
Object.assign(GLYPH,{"✔":GLYPH["✓"],"✖":GLYPH["✗"],"×":GLYPH["✗"],"⬆":GLYPH["↑"],"⬇":GLYPH["↓"]})
const speaker=p("M8 19.500h8L27 10.500c.8 9 .8 18 0 27L16 29H8c-1-3-1-6.500 0-9.500z",cream)
const DRAWN={"🏆":s(p("M14 8h20c.5 11-3 19-10 19.500C17 27 13.500 19 14 8z",gold)+p("M14 12c-5-.8-7.500 1-6.500 5 1 3.500 4 5 8 5M34 12c5-.8 7.500 1 6.500 5-1 3.500-4 5-8 5M24 28v7")+p("M16 40.500c.3-4 2.500-5.500 8-5.500s7.800 1.500 8 5.500z",wood)+p("M19.500 13c0 4 1 7 2.800 9")),"🏰":s(p("M9 41V16l4 .3V12h4v4.500l4-.2V12h6v4.300l4 .2V12h4v4.300l4-.3v25z",cream)+p("M20 41v-8.500c0-5 8-5 8 0V41",wood)+p("M14 23v4M34 23v4M5.500 41.500c12-.8 25-.8 37 0")),"🪜":s(p("M15 6c-1.500 12-3 24-5 36M33 6c1.500 12 3 24 5 36M14.500 13h19M13.500 21.500h21M12.500 30h23M11.500 37.500h25")),"🧺":s(p("M9.500 21h29c-1 9-2.500 15-5.500 20H15c-3-5-4.500-11-5.500-20z",wood)+p("M16 21c0-8 3.500-12 8-12s8 4 8 12M7 21.500c11-1 23-1 34 0M17 27l1.500 9M24 27v9.500M31 27l-1.500 9")),"🔢":s(p("M8 9.500c11-1 21-1 32 0 1 10 1 19 0 29-11 1-21 1-32 0-1-10-1-19 0-29z",paper)+p("M14.500 19l3.500-3v15M25 19c1-4 8-4 8 .3 0 3.500-5 6.500-8 11.700h9")),"🔬":s(p("M18 8.500l8-3 6.500 17-8 3z",sky)+p("M31 19c7 4 7.500 14 .5 19M14 41.500h24M18 34.500h13M22 25l1.500 4")),"🗓":s(p("M8 12c11-1 21-1 32 0l.5 29c-11 1-22 1-33 0z",paper)+p("M8.200 12.200c11-1 21-1 31.700-.2l.2 8.500H8z",pink)+p("M16 7v9M32 7v9M15 27h3M23 27h3M31 27h3M15 34h3M23 34h3")),"🧠":s(p("M23.500 11c-4-5-12-3-12 3-6 1-8 9-3 12-2 6 4 11 9 9 2 4 5.500 4 6.500 1zM24.500 11c4-5 12-3 12 3 6 1 8 9 3 12 2 6-4 11-9 9-2 4-5.500 4-6.500 1z",pink)+p("M24 11v25M16 19c3 0 5 2 5 5M32 19c-3 0-5 2-5 5")),"📦":s(p("M8 17l16-8 16 7.500v17L24 41 8 33z",wood)+p("M8 17.500l16 7 16-8M24 24.500V41M16 13l16 7.500v7")),"💭":s(p("M14 32c-7 0-10-8-4.500-12C8 12 17 8 22 12c4-6 15-4 15 3.500 7 1.500 7 13-1 14.500-2 5-10 6-13.500 2-2.500 2-6.500 2-8.500 0z",paper)+p("M14 38.500a1.800 1.800 0 1 0 .1 0M9 43a.8.800 0 1 0 .1 0")),"🔥":s(p("M25 5.500c1 9 13 13 12 24-.8 8-7 12.500-13.500 12.500S10.500 37 11 29c.3-5 3-8.500 6-11 0 4 1.500 6.500 4 7.500C20 18 21 11 25 5.500z",gold)+p("M24 42c-4.500 0-7-3-6.500-7 .5-3.500 3.500-5.500 5.500-9 1 5 8 7 7.500 12-.4 2.500-3 4-6.500 4z",pink)),"🏁":s(p("M11 6.500c.8 12 .8 24 .5 36")+p("M11 8.500c8-4 14 4 27 0 1 7 1 12 0 18-12 4-19-4-27 0z",paper)+p("M20 9v8.500h9.500V26","none")+p("M11.500 17c3-1.500 6-1 8.500.5V9.200c-3-1.700-6-2-9-.7zM29.500 18c3 .8 6 .5 8.800-.5v9c-3 1-6 1.300-8.800.5z",O)),"🛟":s(`<circle cx="24" cy="24" r="17" fill="${pink}"/><circle cx="24" cy="24" r="7.500" fill="${paper}"/>`+p("M12 12l7 6.500M36 12l-7 6.500M12 36l7-6.500M36 36l-7-6.500")),"✂":s(`<circle cx="13" cy="35" r="6" fill="${sky}"/><circle cx="35" cy="35" r="6" fill="${sky}"/>`+p("M17 30.500L33.500 7M31 30.500L14.500 7")),"🔄":s(p("M10 20c2-8 10-13 18-11 4 1 7 3.500 9 6.500M38 7l-.5 9.500-9.500-.3M38 28c-2 8-10 13-18 11-4-1-7-3.500-9-6.500M10 41l.5-9.500 9.500.3"),3.4),"🔁":s(p("M11 25c-1-7 3-11 10-11h17M32 7.500l7 6.500-7 6.500M37 23c1 7-3 11-10 11H10M16 27.500L9 34l7 6.500"),3.4),"🎮":s(p("M13 15c7-2 15-2 22 0 6 2 9 16 8 21-1.500 5-7 2-11-4-5-.7-11-.7-16 0-4 6-9.500 9-11 4-1-5 2-19 8-21z",pale)+p("M15 21v8M11 25h8M31 22.500h.2M35.500 27h.2"),2.8),"🔊":s(speaker+p("M33 18c3.500 3.500 3.500 9 0 12.500M38 13c6.500 6 6.500 16 0 22")),"🔇":s(speaker+p("M33 19l10 10M43 19L33 29"))}
const PICS={"🏅":"e-medal","🔍":"e-magnifier","⚖":"e-scales","🌿":"e-sprig","🌟":"e-star","📚":"e-books","🧭":"explore","🚂":"e-train","💡":"idea","🤝":"e-handshake","🏛":"e-temple","🌳":"e-tree","🌍":"e-globe","🌐":"e-globe","📜":"e-scroll","📖":"learn","🏠":"e-house","🌊":"e-wave","💧":"e-drop","☀":"e-sun","🕌":"e-mosque","⛰":"e-mountain","🛡":"e-shield","🕊":"e-dove","🎬":"e-clapper","🗺":"e-map","✈":"e-plane","🏙":"e-city","🐪":"e-camel","🐎":"e-horse","✅":"e-check","🎤":"e-mic","🏺":"e-vase","⭐":"e-star","🌙":"e-moon","⛵":"e-boat","⚽":"e-football","🔭":"e-telescope","💻":"e-laptop","🧳":"e-briefcase","🛒":"e-cart","🎭":"e-mask","🚀":"e-rocket","🪶":"e-feather","✋":"e-hand","📝":"practice","🏜":"e-desert","🌹":"e-rose","📢":"e-megaphone","📣":"e-megaphone","🎓":"e-cap","💌":"e-envelope","✉":"e-envelope","✍":"practice","💼":"e-briefcase","🛂":"e-passport","🔎":"e-magnifier","🪞":"e-mirror","📰":"e-newspaper","🎈":"e-balloon","📷":"e-camera","📸":"e-camera","🎙":"e-mic","🎲":"e-dice"}
const RE=/(?:[\u{1F1E6}-\u{1F1FF}]{2}|(?:[\u{1F300}-\u{1FAFF}\u2190-\u21FF\u2300-\u23FF\u2600-\u27BF\u2B00-\u2BFF]|×(?!\s*\d))[\uFE0E\uFE0F]?[\u{1F3FB}-\u{1F3FF}]?(?:\u200D[\u{1F300}-\u{1FAFF}\u2600-\u27BF]\uFE0F?[\u{1F3FB}-\u{1F3FF}]?)*)/gu
function art(tok){const k=tok.replace(/[\uFE0E\uFE0F]/g,"")
if(GLYPH[k])return GLYPH[k]
if(DRAWN[k])return DRAWN[k]
if(window.HiraGP&&window.HiraGP[k])return window.HiraGP[k]
if(PICS[k]&&window.HI)return window.HI.pic(PICS[k],{size:48})
return""}const plain=tok=>tok.replace(/[\uFE0E\uFE0F]|[\u{1F3FB}-\u{1F3FF}]/gu,"").replace(/\u200D[\u2640\u2642]/g,"")
function pic(tok){const v=window.HiraGPI&&window.HiraGPI[plain(tok)]
return v?`<img src="${new URL("art/"+(/^qpic/.test(v)?v:"icons-"+v+".webp"),location.href.split("#")[0]).href}" alt="" draggable="false">`:art(tok)}const SKIP="hg-i, script, style, svg, textarea, input, select, option, [contenteditable], .mf, .quran-ref"
function swap(node){const par=node.parentElement
if(!par||par.closest(SKIP))return
const t=node.nodeValue
RE.lastIndex=0
if(!RE.test(t))return
RE.lastIndex=0
const frag=document.createDocumentFragment()
let last=0,m,hit=false
while(m=RE.exec(t)){if(m[0]==="×"&&t.trim()!=="×")continue
const a=pic(m[0])
if(!a)continue
const el=document.createElement("hg-i")
if(GLYPH[m[0].replace(/[\uFE0E\uFE0F]/g,"")])el.className="ink"
el.innerHTML=a+"<b></b>"
el.lastChild.textContent=m[0]
frag.append(t.slice(last,m.index),el)
last=m.index+m[0].length
hit=true}if(!hit)return
frag.append(t.slice(last))
node.replaceWith(frag)}function scan(root){if(root.nodeType===3)return swap(root)
if(root.nodeType!==1||root.closest(SKIP))return
const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),list=[]
let n
while(n=w.nextNode())list.push(n)
list.forEach(swap)}function redo(el){const b=el.lastElementChild,k=b&&b.tagName==="B"?b.textContent:""
if(!k||!(window.HiraGPI&&window.HiraGPI[plain(k)])||el.querySelector("img"))return
el.innerHTML=pic(k)+"<b></b>"
el.lastChild.textContent=k}const seen=new WeakSet
function watch(root){if(!root||seen.has(root))return
seen.add(root)
new MutationObserver(muts=>muts.forEach(m=>{if(m.type==="characterData")swap(m.target)
else m.addedNodes.forEach(scan)})).observe(root,{childList:true,subtree:true,characterData:true})
scan(root)
pictures(()=>{root.querySelectorAll("hg-i:not(.hg-pic):not(.ink)").forEach(redo)
scan(root)})}let loading=null
function pictures(done){if(window.HiraGP||!window.HIRA_PICS_URL)return
if(!loading)loading=new Promise((ok,no)=>{const el=document.createElement("script")
el.src=window.HIRA_PICS_URL
el.onload=ok
el.onerror=()=>{el.remove()
loading=null
no()}
document.head.append(el)})
loading.then(done,()=>{})}return{watch,art,pic}}()
window.HiraArcade=function(){"use strict"
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))
let drawRandom=Math.random
const shuffle=a=>{a=a.slice()
for(let i=a.length-1;i>0;i--){const j=Math.floor(drawRandom()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const norm=s=>String(s||"").replace(/[ً-ٰٟۖ-ۭـ]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/^ال/,"").replace(/[^\p{L}\p{N}\s]/gu,"").replace(/\s+/g," ").trim().toLowerCase()
const ICON=/(?:\p{Extended_Pictographic}|\d️?⃣)(?:[️‍\u{1F3FB}-\u{1F3FF}]|\p{Extended_Pictographic})*/u
const HOLY=/الله|\bAllah\b|النبي|الرسول|Prophet|Messenger|موسى|عيسى|إبراهيم|Musa|Ibrahim/i,BODY=/[\u{1F440}-\u{1F443}\u{1F466}-\u{1F469}\u{1F474}-\u{1F476}\u{1F9D1}-\u{1F9D3}\u{1F9D5}]/u
const fixCat=(c,title)=>{const own=splitIcon(c.name),o=own.icon&&own.text?{...c,name:own.text,icon:own.icon}:c
if(/\u{1F4EF}/u.test(o.icon||""))return{...o,icon:""}
return o.icon&&BODY.test(o.icon)&&HOLY.test(`${o.name} ${title||""}`.replace(/[\u064B-\u0652\u0670]/g,""))?{...o,icon:""}:o}
const splitIcon=t=>{t=String(t||"").trim()
const m=t.match(ICON)
if(!m)return{text:t,icon:""}
return{text:t.replace(m[0],"").replace(/\s+/g," ").trim(),icon:m[0]}}
const ayah=t=>esc(t).replace(/﴿[^﴾]*﴾/g,a=>`<span class="sx-q" dir="rtl" lang="ar">${a}</span>`)
const QURANIC=t=>/[﴿﴾]/.test(String(t||""))
const reduced=()=>window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches
const SND=(()=>{let ctx=null,on=true
try{on=localStorage.getItem("hiraArcSnd")!=="0"}catch(e){}const ac=()=>{if(!ctx){const C=window.AudioContext||window.webkitAudioContext
if(!C)return null
ctx=new C}if(ctx.state==="suspended")ctx.resume()
return ctx}
const tone=(f,t0,dur,type,vol,f2)=>{const c=ac()
if(!c)return
const o=c.createOscillator(),g=c.createGain(),t=c.currentTime+t0
o.type=type||"sine"
o.frequency.setValueAtTime(f,t)
if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur)
g.gain.setValueAtTime(1e-4,t)
g.gain.exponentialRampToValueAtTime(vol||.08,t+.012)
g.gain.exponentialRampToValueAtTime(1e-4,t+dur)
o.connect(g).connect(c.destination)
o.start(t)
o.stop(t+dur+.02)}
const clap=t0=>{const c=ac()
if(!c)return
const n=Math.floor(c.sampleRate*.03),b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0)
for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.5)
const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain()
s.buffer=b
f.type="bandpass"
f.frequency.value=1100+Math.random()*900
f.Q.value=.9
g.gain.value=.18
s.connect(f).connect(g).connect(c.destination)
s.start(c.currentTime+t0)}
const play={thrust:()=>{const c=ac()
if(!c)return
const b=c.createBuffer(1,c.sampleRate,c.sampleRate),data=b.getChannelData(0)
for(let j=0;j<data.length;j++)data[j]=Math.random()*2-1
const src=c.createBufferSource(),filter=c.createBiquadFilter(),gain=c.createGain(),t=c.currentTime
src.buffer=b
filter.type="lowpass"
filter.frequency.setValueAtTime(850,t)
filter.frequency.exponentialRampToValueAtTime(140,t+1)
gain.gain.setValueAtTime(0,t)
gain.gain.linearRampToValueAtTime(.42,t+.1)
gain.gain.linearRampToValueAtTime(0,t+1)
src.connect(filter).connect(gain).connect(c.destination)
src.start()},gravel:()=>{clap(0)
clap(.024)
tone(105,0,.08,"sine",.045,42)},paper:()=>[0,.035,.07].forEach(clap),stamp:()=>{clap(0)
tone(135,0,.11,"sine",.12,38)},ascent:()=>clap(0),summit:()=>play.cheer(),prPearl:()=>play.coin(),prWin:()=>play.cheer(),railGo:()=>[0,.28,.52,.72,.9].forEach(t=>tone(123,t,.085,"triangle",.066,65)),railBeat:()=>{tone(104,0,.09,"triangle",.053,53)
tone(142,.062,.05,"triangle",.035,73)},railBell:()=>tone(980,0,.28,"sine",.045),tick:()=>tone(1250,0,.04,"triangle",.035),flip:()=>tone(700,0,.07,"sine",.05,950),ok:()=>tone(660,0,.07,"sine",.05,600),coin:()=>tone(660,0,.07,"sine",.05,600),combo:()=>{},no:()=>tone(240,0,.09,"sine",.05,200),drop:()=>tone(150,0,.16,"sine",.14,85),win:()=>{},cheer:()=>{for(let k=0;k<14;k++)clap(Math.random()*.7)}}
return{get on(){return on},toggle(){on=!on
try{localStorage.setItem("hiraArcSnd",on?"1":"0")}catch(e){}return on},p(k){if(on&&play[k])try{play[k]()}catch(e){}}}})()
function buildPool(lessons,opt){const kg=!!(opt&&opt.kg)
const pairs=[],tf=[],mcq=[],sents=[],sorts=[],seqs=[],stmts=[],irabs=[],wazns=[],tls=[],scns=[],groups=[],seenM=new Set,seenP=new Set,seenT=new Set,seenQ=new Set,seenS=new Set
const addStmt=(text,lid)=>{const t=String(text||"").trim(),w=t.split(/\s+/)
if(w.length<4||w.length>20||QURANIC(t))return
const k=norm(t)
if(seenM.has(k))return
seenM.add(k)
stmts.push({text:t,words:w,lid})}
const addSent=(text,prompt,lid,kind)=>{addStmt(text,lid)
const w=String(text||"").trim().split(/\s+/).filter(Boolean)
if(w.length<3||w.length>12||QURANIC(text))return
const k=norm(text)
if(seenS.has(k))return
seenS.add(k)
sents.push({k,words:w,prompt:prompt||"",lid,kind:kind||"sent"})}
const addPair=(a,b,lid)=>{if(!a||!b||QURANIC(a)||QURANIC(b))return
const A=splitIcon(a),B=splitIcon(b)
const term=A.text||a
if(!term)return
const k=norm(term)
if(!k||seenP.has(k))return
seenP.add(k)
pairs.push({k,a:term,b:B.text,icon:B.icon||A.icon,lid})}
const addTF=(text,answer,lid)=>{if(!text||QURANIC(text)||typeof answer!=="boolean")return
const k=norm(text)
if(seenT.has(k))return
seenT.add(k)
tf.push({k,text,answer,lid})};(lessons||[]).forEach(L=>{(L.items||[]).forEach(it=>{const p=it.payload||{}
if(it.source==="quran"||it.source==="hadith")return
if(it.game==="irab"){if((it.source==="lesson"||it.source==="draft"&&opt&&opt.drafts)&&p.s&&Array.isArray(p.t)&&p.t.length&&!QURANIC(p.s))irabs.push({s:p.s,w:p.s.split(" "),t:p.t,title:p.title||"",src:p.src||"",draft:it.source==="draft",lid:L.id})
return}if(it.source==="draft")return
if(it.game==="wazn"){if(p.a&&(p.w||p.p)&&["w","s","n"].includes(p.k)&&!QURANIC(p.w||p.p))wazns.push({k:p.k,w:p.w||"",p:p.p||"",c:p.c||"",a:p.a,d:Array.isArray(p.d)?p.d:[],x:p.x||"",src:p.src||"",lid:L.id})
return}if(it.game==="tl"){if(p.e&&p.d&&Number.isFinite(p.k)&&(p.cal==="g"||p.cal==="h")&&!QURANIC(p.e))tls.push({e:p.e,d:p.d,k:p.k,cal:p.cal,lid:L.id})
return}if(it.game==="scn"){const o=Array.isArray(p.o)?p.o.filter(x=>x&&x.t):[]
if(p.s&&o.length>=2&&o.filter(x=>x.ok).length===1&&!QURANIC(p.s)&&!o.some(x=>QURANIC(x.t)))scns.push({s:p.s,o,ev:p.ev&&p.ev.t&&!QURANIC(p.ev.t)?p.ev:null,lid:L.id})
return}if(it.game==="match")(p.pairs||[]).forEach(x=>addPair(x[0],x[1],L.id))
else if(it.game==="tf"){addTF(p.text,p.answer,L.id)
if(p.answer===true&&!kg)addSent(p.text,"",L.id)}else if(it.game==="order"&&it.source==="lesson")addSent(p.text,/^رتّب$|^رَتِّبِ الْكَلِمَاتِ$/.test(p.ref||"")?"":p.ref,L.id,"order")
else if(it.game==="sort"&&Array.isArray(p.cats)){const cats=p.cats.filter(c=>c&&c.name&&Array.isArray(c.items)&&c.items.length).map(c=>fixCat(c,p.title))
if(cats.length)groups.push({cats,lid:L.id})
if(p.cats.length>=2)sorts.push({title:p.title||"",cats,lid:L.id})}else if(it.game==="seq"&&Array.isArray(p.steps)&&p.steps.length>=3)seqs.push({title:p.title||"",steps:p.steps.filter(Boolean),lid:L.id})
else if(it.game==="mcq"){const m=String(p.q||"").match(/^ما معنى «(.+)»؟$/)
if(m)addPair(m[1],p.answer,L.id)
else if(p.q&&p.answer&&Array.isArray(p.options)&&p.options.includes(p.answer)&&!QURANIC(p.q)&&!p.options.some(QURANIC)){const k=norm(p.q)
if(!seenQ.has(k)){seenQ.add(k)
mcq.push({k,q:p.q,answer:p.answer,options:[...new Set(p.options)],lid:L.id})}}}});(L.words||[]).forEach(w=>Array.isArray(w)&&addPair(w[0],w[1],L.id));(L.rw||[]).forEach(w=>Array.isArray(w)&&addPair(w[0],w[1],L.id));(L.quiz||[]).forEach(q=>{if(Array.isArray(q)){addTF(q[0],q[1],L.id)
if(q[1]===true&&!kg)addSent(q[0],"",L.id)}})})
const cnt={}
pairs.forEach(p=>{if(p.b)cnt[norm(p.b)]=(cnt[norm(p.b)]||0)+1})
const seenB=new Set
const clean=pairs.filter(p=>{if(!p.b||cnt[norm(p.b)]<2)return true
if(p.icon){p.b=""
return true}if(seenB.has(norm(p.b)))return false
seenB.add(norm(p.b))
return true})
const seenE=new Set,tlsU=tls.filter(x=>{const k=x.cal+norm(x.e)+x.k
if(seenE.has(k))return false
seenE.add(k)
return true})
return{pairs:clean,tf,mcq,sents,sorts,seqs,stmts,irabs,wazns,tls:tlsU,scns,groups}}const labelOf=p=>p.b||p.icon
const labelKey=p=>p.b?norm(p.b):p.icon
const kindOf=p=>(p.b?"t":"i")+(/\s[+=]\s|\+/.test(p.a+" "+p.b)?"s":"")
function pairQ(pool,p,dir,n,T){const kd=kindOf(p)
const others=shuffle(pool.pairs.filter(x=>x!==p&&kindOf(x)===kd)).sort((x,y)=>(y.lid===p.lid)-(x.lid===p.lid))
if(dir==="ab"){if(!labelOf(p))return null
const used=new Set([labelKey(p)]),opts=[{t:p.b,icon:p.icon,ok:true}]
for(const o of others){if(opts.length>=n)break
const K=labelKey(o)
if(!K||used.has(K)||!p.b&&!o.icon||p.b&&!o.b)continue
used.add(K)
opts.push({t:o.b,icon:o.icon,ok:false})}if(opts.length<Math.min(n,3))return null
return{type:"mcq",key:"p:"+p.k,lid:p.lid,diff:n>=4?3:2,prompt:p.b?T(`ما معنى «${p.a}»؟`,`What does “${p.a}” mean?`):T(`اختر الصورة المناسبة: «${p.a}»`,`Choose the picture: “${p.a}”`),options:shuffle(opts),solution:p.b?`${p.a}: ${p.b}`:`${p.a} ${p.icon}`}}const used=new Set([p.k]),opts=[{t:p.a,ok:true}]
const arTerm=x=>/[\u0621-\u064A]/.test(x.a)
for(const o of others.filter(x=>arTerm(x)===arTerm(p))){if(opts.length>=n)break
if(used.has(o.k)||labelKey(o)===labelKey(p))continue
used.add(o.k)
opts.push({t:o.a,ok:false})}if(opts.length<Math.min(n,3))return null
return{type:"mcq",key:"p:"+p.k,lid:p.lid,diff:3,big:p.b?"":p.icon,prompt:p.b?T(`أيّ كلمة تعني: ${p.icon?p.icon+" ":""}«${p.b}»؟`,`Which word means: “${p.b}”?`):T("ما اسم هذه الصورة؟","What is this picture called?"),options:shuffle(opts),solution:`${p.a}: ${p.b||p.icon}`}}const tfQ=(t,T)=>({type:"tf",key:"t:"+t.k,lid:t.lid,diff:1,prompt:t.text,answer:t.answer,solution:T(t.answer?"العبارة صحيحة.":"العبارة خطأ.",t.answer?"The statement is true.":"The statement is false.")+" "+t.text})
const mcqQ=m=>({type:"mcq",key:"m:"+m.k,lid:m.lid,diff:3,prompt:m.q,options:shuffle(m.options.map(o=>({t:o,ok:o===m.answer}))),solution:m.answer})
const BOXDAYS=[0,1,3,7,14,30,60]
const rkey=(t,a,b)=>(t+":"+norm(a).slice(0,110)+"|"+norm(b).slice(0,70)).slice(0,200)
function snapQ(q){if(!q||QURANIC(q.prompt))return null
if(q.type==="tf")return{key:q.key||rkey("t",q.prompt,""),lid:q.lid,q:{t:"tf",p:q.prompt,a:!!q.answer,s:q.solution||""}}
if(q.type==="mcq"&&Array.isArray(q.options)&&q.options.some(o=>o.ok))return{key:q.key||rkey("m",q.prompt,q.solution),lid:q.lid,q:{t:"mcq",p:q.prompt,big:q.big||"",o:q.options.map(o=>({t:o.t||"",i:o.icon||"",ok:!!o.ok})),s:q.solution||""}}
return null}const wordKeys=w=>{const n=norm(w),out=[n]
let x=String(w||"").replace(/[ً-ٰٟۖ-ۭـ]/g,"").replace(/[«»"(),.:؛،؟!]/g,"")
if(/^[وف]/.test(x)){x=x.slice(1)
out.push(norm(x))}if(/^(بال|كال|فال|وال)/.test(x))out.push(norm(x.slice(1)))
if(/^لل/.test(x))out.push(norm("ال"+x.slice(2)))
return[...new Set(out.filter(Boolean))]}
function spotBank(P){const byK=new Map
P.pairs.forEach(p=>{if(p.a&&!/\s/.test(p.a.trim())&&p.k.length>=2)byK.set(p.k,p)})
const out=[],used=new Set
shuffle(P.stmts).forEach(s=>{const hits=[]
s.words.forEach((w,i)=>{const p=wordKeys(w).map(k=>byK.get(k)).find(Boolean)
if(p)hits.push({i,p})})
if(!hits.length)return
const h=shuffle(hits)[0],kd=kindOf(h.p)
const others=shuffle([...byK.values()].filter(o=>o!==h.p&&kindOf(o)===kd&&!s.words.some(w=>wordKeys(w).includes(o.k))))
if(others.length<3)return
const rep=others[0],key=s.text+"|"+h.i
if(used.has(key))return
used.add(key)
const orig=s.words[h.i],m=orig.match(/^([وف]َ?)(?=\S)/),pre=m&&!/^[وف]/.test(h.p.a)?m[1]:"",tail=(orig.match(/[«»"(),.:؛،؟!]+$/)||[""])[0]
const words=s.words.slice()
words[h.i]=pre+rep.a+tail
out.push({kind:"word",lid:s.lid,words,at:h.i,orig,rep:words[h.i],opts:shuffle([orig,pre+others[1].a+tail,pre+others[2].a+tail]),text:s.text})})
P.sorts.forEach(st=>{const cats=st.cats.filter(c=>c.items.length)
cats.forEach((c,ci)=>{if(c.items.length<2||cats.length<2||[c.name].concat(c.items).some(QURANIC))return
const oc=shuffle(cats.map((x,k)=>({x,k})).filter(y=>y.k!==ci))[0],intr=shuffle(oc.x.items)[0]
if(!intr||QURANIC(intr)||c.items.includes(intr))return
const cards=shuffle(shuffle(c.items).slice(0,3).concat([intr]))
out.push({kind:"odd",lid:st.lid,title:st.title,cat:c.name,cards,intr,cats:cats.map(x=>x.name),home:oc.k})})})
P.seqs.forEach(q=>{const st=q.steps.slice(0,8)
if(st.length<4||st.some(QURANIC))return
const k=1+Math.floor(drawRandom()*(st.length-2)),shown=st.slice();[shown[k],shown[k+1]]=[shown[k+1],shown[k]]
out.push({kind:"order",lid:q.lid,title:q.title,steps:st,shown,at:[k,k+1]})})
return out}function freshCards(lessons,en,n){const T=(a,b)=>en?b:a,P=buildPool(lessons||[])
const out=bank(P,T,null).map(snapQ).filter(Boolean)
P.seqs.forEach(s=>{const st=s.steps.slice(0,6)
if(st.length>=3&&!st.some(QURANIC))out.push({key:rkey("q",s.title,st.join(" ")),lid:s.lid,q:{t:"seq",p:s.title,steps:st}})})
return shuffle(out).slice(0,n||10)}function flashQ(c,all,en,lid){const T=(a,b)=>en?b:a,isW=x=>/^(w|m):/.test(String(x.id||""))
if(!c||!c.f||!c.b||QURANIC(c.f)||QURANIC(c.b))return null
if(/[✔✖]/.test(c.b))return{key:rkey("t",c.f,""),lid,q:{t:"tf",p:c.f,a:/✔/.test(c.b),s:""}}
if(!isW(c))return null
const others=shuffle((all||[]).filter(x=>x.id!==c.id&&isW(x)&&x.b&&x.b!==c.b&&!QURANIC(x.b))).slice(0,3)
if(others.length<3)return null
return{key:rkey("m",c.f,c.b),lid,q:{t:"mcq",p:T(`ما معنى «${c.f}»؟`,`What does “${c.f}” mean?`),o:shuffle([{t:c.b,i:"",ok:true}].concat(others.map(x=>({t:x.b,i:"",ok:false})))),s:c.b}}}function bank(pool,T,focusId){const out=[]
pool.tf.forEach(t=>out.push(tfQ(t,T)))
pool.mcq.forEach(m=>out.push(mcqQ(m)))
pool.pairs.forEach(p=>{const dirs=shuffle(["ab","ba"])
let q=null
for(const d of dirs){q=pairQ(pool,p,d,d==="ab"?3:4,T)
if(q)break}if(q)out.push(q)})
return shuffle(out).sort((a,b)=>(b.lid===focusId)-(a.lid===focusId))}function interleave(qs){const tf=qs.filter(q=>q.type==="tf"),mc=qs.filter(q=>q.type!=="tf"),out=[]
while(tf.length||mc.length){if(mc.length)out.push(mc.shift())
if(mc.length&&drawRandom()<.5)out.push(mc.shift())
if(tf.length)out.push(tf.shift())}return out}function mount(root,cfg){if(window.HiraGI)window.HiraGI.watch(root)
const en=!!cfg.en,T=(a,b)=>en?b:a
const senior=!cfg.review&&!cfg.worldsOnly&&cfg.year>=6&&cfg.year<=12
const advanced=senior&&cfg.year>=9
const supplied=cfg.lessons||[]
const all=supplied
{const n=Math.random()*6|0
window.HiraWear=who=>{const v=who==="salem"?n%2:n%3
return v?`art/wear/${who}${v}`:`art/${who}`}}const focus=all.find(x=>x.id===cfg.focusId)||all[0]||{id:null}
root.classList.toggle("arc-senior",senior)
if(en)root.classList.add("no-tr")
const kgO={drafts:!!cfg.drafts,kg:typeof cfg.year==="number"&&cfg.year<=0&&!cfg.review},poolL=buildPool([focus],kgO),poolU=all.length===1?poolL:buildPool(all,kgO)
const sizeOf=p=>p.tf.length+p.mcq.length+p.pairs.length+p.sents.length+3*(p.sorts.length+p.seqs.length+p.irabs.length)+p.wazns.length+p.tls.length+2*p.scns.length
const raceOk=P=>focus.id!=null&&(cfg.focusId==null||cfg.focusId===focus.id)&&P.tf.length+P.pairs.length>=6
const gap=window.HiraGap&&!cfg.review&&!cfg.worldsOnly&&cfg.gap||null
const gapPlay=k=>()=>window.HiraGap.play(k,gap,{root,T,en,hud,bindHud,finish,SND,esc,shuffle,menu})
const mapj=window.HiraMapJ&&!cfg.review&&!cfg.worldsOnly&&cfg.mapj||null
const chart=window.HiraChart&&!cfg.review&&!cfg.worldsOnly&&cfg.chart||null
const six=window.HiraSix&&!cfg.review&&!cfg.worldsOnly&&cfg.six||null
const sixPlay=Object.fromEntries(["hujja","ayamq","muhaqqiq","bunna","mudhee"].map(k=>[k,()=>window.HiraSix.play(k,six,{root,T,en,hud,bindHud,finish,SND,esc,shuffle,send:cfg.sixSend})]))
const exam=window.HiraExam&&!cfg.review&&!cfg.worldsOnly&&cfg.exam||null
const GAMES=()=>({...exam?{exam:()=>window.HiraExam.play(exam,{root,hud:(t,x)=>hud(t,x,!!exam.en),bindHud,finish,SND,esc,shuffle})}:{},...six?sixPlay:{},...mapj?{mapj:()=>window.HiraMapJ.play(mapj,{root,T,en,hud,bindHud,finish,SND,esc,shuffle,pool:poolL,pairQ,tfQ,mcqQ})}:{},...chart?{chart:()=>window.HiraChart.play(chart,{root,T,en,hud,bindHud,finish,SND,esc,shuffle})}:{},...gap?{tajweed:gapPlay("tajweed"),infer:gapPlay("infer"),chain:gapPlay("chain")}:{},memory,tower,ladder,blitz,sentence,sorter,seq,spot,irab,wazn,timeline,scenario,links})
const worlds={sort:[T("سوق التراث","Heritage Souk"),T("صنّف البضائع","Sort the goods"),"#1C6EC0",T("سلّة","Baskets")],seq:[T("رحلة إلى الفضاء","Space Mission"),T("رتّب الخطوات","Sequence the steps"),"#0F559B",T("إطلاق ناجح","Launches")],spot:[T("المحقّق الصغير","Junior Detective"),T("اكتشف الدخيل","Find the intruder"),"#1161B3",T("دليل","Clues")],irab:[T("مختبر العلماء","Science Lab"),T("أعرب الكلمات","Analyse each word"),"#105BA8",T("تجربة","Experiments")],wazn:[T("ميزان الكلمات","Word Balance"),T("زِن الكلمات","Find the word pattern"),"#0F58A1",T("كفّة","Balances")],timeline:[T("آلة الزمن","Time Machine"),T("رتّب الأحداث","Place historical events"),"#285596",T("بوابة","Portals")],scenario:[T("بطل المواقف","Everyday Hero"),T("اختر تصرّفك","Decide what to do"),"#1467BC",T("وسام","Medals")]}
let concepts=[],recallReady=false,claims=[],caseFallback=false
function seniorData(P){if(!senior)return
concepts=P.pairs.filter(p=>p.b&&kindOf(p)==="t"&&labelKey(p))
recallReady=new Set(concepts.map(labelKey)).size>=3
claims=P.tf.map(t=>tfQ(t,T)).concat(P.mcq.filter(m=>m.options.length>=2).map(mcqQ))
caseFallback=spotBank(P).length<3&&claims.length>=3}const conceptTitle=T("شفرة المفاهيم","Concept code")
const linksTitle=T("الروابط الخفية","Hidden links")
const pathTitle=T("مسارات المعرفة","Knowledge paths")
if(senior){Object.assign(worlds.spot,{0:T("ملف القضية","Case file"),1:T("دقّق في الأدلة","Examine evidence")})
worlds.scenario[0]=T("غرفة القرار","Decision room")
worlds.timeline[0]=T("رحلة عبر التاريخ","Journey through history")
worlds.irab[0]=T("مختبر الإعراب","Grammar lab")
worlds.wazn[0]=T("ميزان الصرف","Morphology lab")
worlds.seq[0]=T("مهمة المدار","Orbital mission")
worlds.sort[0]=T("خريطة المفاهيم","Concept map")}function lessonHub(grid){const tiles=[...grid.children]
const panel=document.createElement("section")
panel.className="lesson-hub"
grid.before(panel)
const render=records=>{if(!root.contains(grid))return
const scores=new Map
for(const row of records||[]){const score=Number(row.score),max=Number(row.max_score)
if(row.score==null||!Number.isFinite(score)||!Number.isFinite(max)||max<=0||score<0||score>max)continue
const old=scores.get(row.mode)
if(!old||score*old.max>old.score*max)scores.set(row.mode,{score,max})}const groups={fresh:[],practice:[],perfect:[]}
for(const tile of tiles){const result=scores.get(tile.dataset.g)
const group=!result?"fresh":result.score===result.max?"perfect":"practice"
groups[group].push(tile)
if(!records)continue
const tag=tile.querySelector("em"),action=tag.querySelector("strong")
tile.dataset.result=group
tag.textContent=result?T("أفضل نتيجة ","Best score ")+String.fromCharCode(8294)+result.score+" / "+result.max+String.fromCharCode(8297):T("لم تجرّبها بعد","Not played yet")
action.textContent=result?T("أعد اللعب","Replay"):T("ابدأ","Play")
tag.append(action)}const played=tiles.length-groups.fresh.length
const pick=groups.practice.slice().sort((a,b)=>{const x=scores.get(a.dataset.g),y=scores.get(b.dataset.g)
return x.score/x.max-y.score/y.max})[0]||groups.fresh[0]||tiles[0]
const label=!records?T("تحدٍّ مقترح","Suggested challenge"):groups.practice.length?T("حسّن نتيجتك","Improve your score"):groups.fresh.length?T("جرّب تحدّيًا جديدًا","Try a new challenge"):T("حقّقت الدرجة الكاملة في كل الألعاب","All scores perfect")
panel.innerHTML=`<div class="lesson-feature">\n          <div><small>${label}</small><h3></h3><p></p><button type="button" data-play>${T("ابدأ التحدّي","Play challenge")}</button></div>\n          <div class="lesson-picture" aria-hidden="true"></div></div>`
panel.querySelector("h3").textContent=pick.querySelector(".arc-ct b").textContent
panel.querySelector("p").textContent=pick.querySelector(".arc-ct span").textContent
panel.querySelector(".lesson-picture").append(pick.querySelector(".arc-art").cloneNode(true))
panel.querySelector("[data-play]").onclick=()=>pick.click()
if(grid.firstElementChild===pick&&tiles.length>1)grid.append(pick)
if(!records)return
const filters=document.createElement("div")
filters.className="lesson-filters"
filters.setAttribute("role","group")
filters.setAttribute("aria-label",T("ألعاب الدرس","Lesson games"))
panel.append(filters)
const options=[["all",T("الكل","All"),tiles.length],["fresh",T("لم أجرّب","Unplayed"),groups.fresh.length],["practice",T("للتدريب","Practice"),groups.practice.length],["perfect",T("درجة كاملة","Perfect"),groups.perfect.length]]
for(const[key,name,count]of options){if(!count)continue
const btn=document.createElement("button")
btn.type="button"
btn.dataset.filter=key
btn.textContent=name+" · "+count
btn.setAttribute("aria-pressed",String(key==="all"))
btn.onclick=()=>{for(const b of filters.children)b.setAttribute("aria-pressed",String(b===btn))
for(const tile of tiles)tile.hidden=key!=="all"&&tile.dataset.result!==key}
filters.append(btn)}const meter=document.createElement("progress")
meter.max=tiles.length
meter.value=played
meter.setAttribute("aria-label",T("ألعاب جرّبتها","Games played"))
const stats=document.createElement("div")
stats.className="lesson-stats"
stats.append(T("جرّبت ","Played ")+played+T(" من "," of ")+tiles.length,meter)
filters.before(stats)}
render(null)
if(cfg.lessonResults)cfg.lessonResults().then(rows=>{if(!root.contains(grid))return
if(rows)render(rows)
else panel.insertAdjacentHTML("beforeend",`<p role="status">${T("تعذّر تحميل نتائجك. يمكنك اللعب الآن.","Results unavailable. You can still play.")}</p>`)})}function seniorMenu(){const grid=root.querySelector(".arc-grid")
if(!full&&document.fullscreenEnabled&&root.requestFullscreen){const toggle=document.createElement("button")
toggle.type="button"
toggle.className="arc-btn"
const sync=()=>{toggle.textContent=document.fullscreenElement===root?T("الخروج من ملء الشاشة","Exit full screen"):T("ملء الشاشة","Full screen")}
toggle.onclick=async()=>{try{if(document.fullscreenElement===root)await document.exitFullscreen()
else await root.requestFullscreen()}catch{toggle.hidden=true}}
root.onfullscreenchange=()=>{if(root.contains(toggle))sync()
if(document.fullscreenElement!==root)root.querySelector("[data-leave-full]")?.remove()}
root.querySelector(".arc-head").append(toggle)
sync()}const head=root.querySelector(".arc-head>div")
head.querySelector("h2").textContent=T("ساحة التحديات","Challenge arena")
head.querySelector("p").textContent=scope==="unit"?T("أسئلة من دروس الوحدة كلّها","Questions from the whole unit"):focus.title||T("هذا الدرس فقط","This lesson only")
const copy={ladder:[T("تحدّي القمّة","Summit challenge"),T("اصعد درب جبل جيس بإجاباتك. استخدم وسائل المساعدة الثلاث بحكمة.","Climb Jebel Jais. Make the most of your three lifelines.")],memory:[conceptTitle,T("وزّع المصطلحات على تعاريفها وافتح الأقفال، ولن نخبرك أيّها الخطأ.","Match terms to definitions and crack each lock. You only learn how many are right.")],sentence:[pathTitle,T("أعد بناء العبارة واستبعد الكلمة الدخيلة إن وُجدت.","Rebuild the sentence and avoid decoys.")],spot:[worlds.spot[0],caseFallback?T("راجع أسئلة الدرس وحدّد مدى ثقتك قبل اعتماد الإجابة.","Review the evidence and assess your confidence."):T("اكتشف الخلل وصحّحه من معطيات الدرس.","Find the inconsistency and correct it.")],scenario:[worlds.scenario[0],T("وازن بين الخيارات ثم اعتمد قرارك وراجع أثره.","Compare options, commit, and review the outcome.")],seq:[worlds.seq[0],T("رتّب مراحل المهمة وفق تسلسل الدرس.","Reconstruct the steps in order.")],sort:[worlds.sort[0],T("اربط كل عنصر بالفئة التي ينتمي إليها.","Match each item with its category.")],links:[linksTitle,T("ستّ عشرة بطاقة وأربع مجموعات خفيّة. اكتشف ما يجمعها.","Sixteen cards, four hidden groups. Find what links them.")]}
for(const tile of[...grid.children]){const k=tile.dataset.g
if(tile.disabled){tile.remove()
continue}if(copy[k]){tile.querySelector(".arc-ct b").textContent=copy[k][0]
tile.querySelector(".arc-ct span").textContent=copy[k][1]}const tag=tile.querySelector("em")
tag.textContent=scope==="unit"||tile.dataset.unit?T("الوحدة كلّها","Whole unit"):T("هذا الدرس فقط","This lesson only")
const launch=document.createElement("strong")
launch.textContent=T("ابدأ ←","Start →")
tag.append(launch)
if(k==="memory"||k==="spot")tile.querySelector(".arc-n")?.remove()}for(const key of["scenario","spot","links"]){const tile=grid.querySelector(`[data-g="${key}"]`)
if(tile)grid.prepend(tile)}if(grid.children.length)lessonHub(grid)
if(!full&&grid.children.length>7){const more=document.createElement("button"),rest=grid.children.length-6
more.type="button"
more.className="arc-btn arc-more"
more.textContent=T(`أعرض بقية التحديات (${rest})`,`Show the other ${rest} challenges`)
grid.classList.add("arc-few")
grid.after(more)
const open=()=>{grid.classList.remove("arc-few")
more.remove()}
more.onclick=open
grid.parentElement.addEventListener("click",e=>{if(e.target.closest(".lesson-hub [aria-pressed]"))open()})}if(!grid.children.length)head.querySelector("p").textContent=T("لا تتوفر تحديات كافية لهذا الدرس بعد.","This lesson has no available challenges yet.")}function conceptLocks(){const seenK=new Set,seenL=new Set
const list=shuffle(concepts).filter(p=>!seenK.has(p.k)&&!seenL.has(labelKey(p))&&seenK.add(p.k)&&seenL.add(labelKey(p)))
const count=Math.min(advanced?3:2,Math.floor(list.length/3))
if(!count)return menu()
const size=Math.min(4,Math.floor(list.length/count))
const locks=Array.from({length:count},(_,i)=>{const own=list.slice(i*size,(i+1)*size),extra=list[count*size+i]
return{own,terms:shuffle(extra?own.concat(extra):own.slice())}})
const total=count*size,missed=[],opened=[]
const history=draft?.data.locks||[]
let at=0,score=0,tries=[],picks=Array(size).fill(null),active=null,opening=false
const right=(lock,t)=>lock.own.filter((p,i)=>lock.terms[t[i]]===p).length
function submit(t){const lock=locks[at],n=right(lock,t)
if(!tries.length){score+=n
lock.own.forEach((p,i)=>{if(lock.terms[t[i]]===p)return
const q=pairQ({pairs:concepts},p,"ba",4,T)
missed.push(q||{prompt:p.b,solution:p.a})})}tries.push({t:t.slice(),n})
const done=n===size||tries.length===3
if(done)opened[at]=n===size
return done}for(const t of history){if(at>=count)break
if(submit(t)){at++
tries=[]}}if(tries.length)picks=tries[tries.length-1].t.slice()
const padlock=open=>`<svg class="code-lock${open?" open":""}" viewBox="0 0 48 56" aria-hidden="true"><path class="shackle" d="M13 27V17a11 11 0 0 1 22 0v10"/><rect x="6" y="25" width="36" height="27" rx="7"/><circle cx="24" cy="36" r="4"/><path class="key" d="M24 38v7"/></svg>`
const pips=(n,label)=>`<span class="code-pips" role="img" aria-label="${label}">${Array.from({length:size},(_,i)=>`<i class="${i<n?"on":""}"></i>`).join("")}</span>`
root.innerHTML=hud(conceptTitle)+`<div class="arc-qbox senior-round code-round"></div>`
bindHud()
const box=root.querySelector(".code-round")
const clue=p=>p.b.split(p.a).join("……")
function draw(){const lock=locks[at]
if(!lock){finish("memory",score,total,{title:conceptTitle,missed,sub:T("أقفال فتحتها","Locks opened")+" · "+opened.filter(Boolean).length+" / "+count})
return}const last=tries[tries.length-1]
const done=!!last&&(last.n===size||tries.length===3)
const shown=done?lock.own.map(p=>lock.terms.indexOf(p)):picks
const next=active!==null&&shown[active]===null?active:shown.indexOf(null)
const full=shown.indexOf(null)<0
const same=!!last&&shown.every((v,i)=>v===last.t[i])
const solved=!!last&&last.n===size
const status=!last?T("المس خانة ثم اختر مصطلحها.","Pick a slot, then choose its term."):solved?T("انفتح القفل! الشفرة صحيحة.","Unlocked! The code is correct."):done?T("انتهت المحاولات — هذه هي الشفرة الصحيحة.","Out of attempts — here is the right code."):T("في موضعه الصحيح","In the right place")+": "+last.n+" "+T("من","of")+" "+size+" — "+T("استنتج أيّها الخطأ.","Work out which are wrong.")
box.innerHTML=`<header class="code-head${done&&solved?" solved":""}${opening&&solved?" opening":""}">\n            ${padlock(done&&solved)}\n            <div class="code-title"><b>${T("القفل","Lock")} ${at+1} ${T("من","of")} ${count}</b>\n              <span class="code-steps" aria-hidden="true">${locks.map((_,i)=>`<i class="${i===at?"now ":""}${i<opened.length?opened[i]?"won":"lost":""}"></i>`).join("")}</span></div>\n            <div class="code-tries"><small>${T("المحاولات الباقية","Attempts left")} · ${3-tries.length}</small>\n              <span aria-hidden="true">${[0,1,2].map(i=>`<i class="${i<3-tries.length?"on":""}"></i>`).join("")}</span></div>\n          </header>\n          <ol class="code-rows">${lock.own.map((p,i)=>`<li class="${done?last.t[i]===shown[i]?"ok":"no":i===next?"active":""}"><i class="code-num" aria-hidden="true">${i+1}</i><p class="code-clue" dir="auto">${esc(clue(p)).replace(/ﷺ/g,"<bdi>ﷺ</bdi>")}</p>\n            <button type="button" data-slot="${i}" dir="auto" class="${shown[i]===null?"blank":""}" ${done?"disabled":""} aria-label="${T("الخانة","Slot")} ${i+1}: ${shown[i]===null?T("فارغة","empty"):esc(lock.terms[shown[i]].a)}">${shown[i]===null?T("ضع المصطلح","Place term"):esc(lock.terms[shown[i]].a)}</button></li>`).join("")}</ol>\n          ${done?"":`<div class="code-bank" role="group" aria-label="${T("المصطلحات","Terms")}"><small>${T("المصطلحات","Terms")}${lock.terms.length>size?" · "+T("بينها دخيل","one does not belong"):""}</small>${lock.terms.map((p,j)=>`<button type="button" data-term="${j}" dir="auto" ${shown.includes(j)?"disabled":""}>${esc(p.a)}</button>`).join("")}</div>\n          <button type="button" class="code-try" data-check ${full&&!same?"":"disabled"}>${T("جرّب الشفرة","Try the code")}</button>`}\n          <div class="arc-fb" aria-live="polite">${status}</div>\n          ${tries.length?`<ul class="code-log" aria-label="${T("سجلّ المحاولات","Attempt log")}">${tries.map((x,i)=>`<li><span>${T("المحاولة","Attempt")} ${i+1}</span>${pips(x.n,x.n+" "+T("من","of")+" "+size)}<b>${x.n} ${T("من","of")} ${size}</b></li>`).join("")}</ul>`:""}`
opening=false
const focus=sel=>box.querySelector(sel)?.focus({preventScroll:true})
box.querySelectorAll("[data-term]").forEach(b=>b.onclick=()=>{const i=next
if(i<0)return
picks[i]=+b.dataset.term
active=null
SND.p("tick")
draw()
focus(picks.includes(null)?"[data-term]:not([disabled])":"[data-check]:not([disabled])")})
box.querySelectorAll("[data-slot]").forEach(b=>b.onclick=()=>{const i=+b.dataset.slot
active=i
picks[i]=null
SND.p("tick")
draw()
focus(`[data-slot="${i}"]`)})
const check=box.querySelector("[data-check]")
if(check)check.onclick=()=>{if(picks.includes(null))return
const ok=submit(picks)&&tries[tries.length-1].n===size
history.push(picks.slice())
checkpoint({locks:history})
active=null
opening=true
SND.p(ok?"combo":"no")
draw()}
if(done)nextBtn(box,at+1<count?T("القفل التالي","Next lock"):T("النتيجة","Results"),()=>{at++
tries=[]
picks=Array(size).fill(null)
active=null
draw()})}draw()}function linkGroups(P){const items=new Set,names=new Set,perLesson=new Map,out=[]
const bySet=new Map
for(const set of shuffle(P.groups)){if(!bySet.has(set.lid))bySet.set(set.lid,[])
bySet.get(set.lid).push(...set.cats)}for(const lid of shuffle([...bySet.keys()]))for(const c of shuffle(bySet.get(lid))){if(out.length===4||(perLesson.get(lid)||0)===2||names.has(norm(c.name)))continue
const own=shuffle([...new Set(c.items)]).filter(x=>!items.has(norm(x)))
if(own.length<4)continue
const four=own.slice(0,4)
four.forEach(x=>items.add(norm(x)))
names.add(norm(c.name))
perLesson.set(lid,(perLesson.get(lid)||0)+1)
out.push({name:c.name,items:four,lid})}return out.length===4?out:null}function linksReady(P){const items=new Set,names=new Set,per=new Map
let n=0
for(const set of P.groups)for(const c of set.cats){const own=[...new Set(c.items)].filter(x=>!items.has(norm(x)))
if((per.get(set.lid)||0)===2||names.has(norm(c.name))||own.length<4)continue
own.slice(0,4).forEach(x=>items.add(norm(x)))
names.add(norm(c.name))
per.set(set.lid,(per.get(set.lid)||0)+1)
n++}return n>=4}function links(){const groups=linkGroups(pool())
if(!groups)return menu()
const title=linksTitle,LIVES=4
let tiles=shuffle(groups.flatMap((g,i)=>g.items.map(t=>({t,g:i}))))
const history=draft?.data.links||[],found=[],picked=new Set
let lives=LIVES,note="",shake=false
const cards=tiles.slice()
function play(ids){const got=ids.map(i=>cards[i]),count=groups.map((_,g)=>got.filter(c=>c.g===g).length),best=Math.max(...count)
if(best===4){found.push(count.indexOf(4))
tiles=tiles.filter(c=>!got.includes(c))
return true}lives--
note=best===3?T("قريب جدًّا: ثلاث منها مترابطة.","So close: three of them belong together."):T("هذه الأربع لا تجمعها رابطة واحدة.","These four do not share one link.")
return false}for(const ids of history){if(lives&&found.length<4)play(ids)}root.innerHTML=hud(title)+`<div class="arc-qbox senior-round links-round"></div>`
bindHud()
const box=root.querySelector(".links-round")
const dirOf=t=>/[A-Za-z]/.test(t)?"ltr":"auto"
const group=(g,missed)=>`<li class="links-g g${g}${missed?" missed":""}"><b dir="auto">${esc(groups[g].name)}</b><span>${groups[g].items.map(t=>`<bdi dir="${dirOf(t)}">${esc(t)}</bdi>`).join(" · ")}</span></li>`
function end(){const missed=groups.map((g,i)=>found.includes(i)?null:{prompt:g.name,solution:g.items.join(" · "),lid:g.lid}).filter(Boolean)
finish("links",found.length,4,{title,missed,sub:T("الأخطاء","Mistakes")+" · "+(LIVES-lives)+" / "+LIVES})}function draw(){const over=!lives||found.length===4
const rest=groups.map((_,i)=>i).filter(i=>!found.includes(i))
box.innerHTML=`<p class="links-help">${T("اختر أربع بطاقات تجمعها رابطة واحدة.","Pick four cards that share one link.")}</p>\n          <ul class="links-done">${found.map(g=>group(g)).join("")}${over?rest.map(g=>group(g,true)).join(""):""}</ul>\n          ${over?"":`<div class="links-grid${shake?" shake":""}">${tiles.map(c=>{const i=cards.indexOf(c)
return`<button type="button" data-card="${i}" dir="${dirOf(c.t)}"${/[A-Za-z]{10}/.test(c.t)?' class="long"':""} aria-pressed="${picked.has(i)}">${esc(c.t).replace(/([A-Za-z]{9,})(ship|tion|ment|ness)\b/g,"$1&shy;$2")}</button>`}).join("")}</div>`}\n          <div class="links-lives">${T("الأخطاء المتاحة","Mistakes left")} · ${lives}<span aria-hidden="true">${Array.from({length:LIVES},(_,i)=>`<i class="${i<lives?"on":""}"></i>`).join("")}</span></div>\n          <div class="arc-fb" aria-live="polite">${over?found.length===4?T("كشفت الروابط كلّها!","You found every link!"):T("انتهت المحاولات — هذه هي الروابط.","Out of tries — here are the links."):note}</div>\n          ${over?"":`<div class="links-acts"><button type="button" data-mix>${T("اخلط","Shuffle")}</button><button type="button" data-clear ${picked.size?"":"disabled"}>${T("امسح","Clear")}</button><button type="button" class="links-go" data-check ${picked.size===4?"":"disabled"}>${T("تحقّق","Check")}</button></div>`}`
shake=false
if(over){nextBtn(box,T("النتيجة","Results"),end)
return}box.querySelectorAll("[data-card]").forEach(b=>b.onclick=()=>{const i=+b.dataset.card
if(picked.has(i))picked.delete(i)
else if(picked.size<4)picked.add(i)
else return
note=""
SND.p("tick")
draw()
box.querySelector(`[data-card="${i}"]`).focus({preventScroll:true})})
box.querySelector("[data-mix]").onclick=()=>{tiles=tiles.map(c=>[Math.random(),c]).sort((a,b)=>a[0]-b[0]).map(x=>x[1])
SND.p("paper")
draw()}
box.querySelector("[data-clear]").onclick=()=>{picked.clear()
draw()}
box.querySelector("[data-check]").onclick=()=>{if(picked.size!==4)return
const ids=[...picked].sort((a,b)=>a-b)
if(history.some(h=>h.join()===ids.join())){note=T("جرّبت هذه المجموعة من قبل.","You already tried this set.")
draw()
return}note=""
const ok=play(ids)
if(ok)picked.clear()
else shake=true
history.push(ids)
checkpoint({links:history})
SND.p(ok?"combo":"no")
draw()}}draw()}function challenge(){const mode="spot",title=worlds.spot[0]
const questions=interleave(shuffle(claims))
const round=questions.slice(0,advanced?8:5),n=round.length
if(!n)return menu()
fileCount=n
const missed=[],retry=[]
let turn=0,score=0,streak=0,longest=0,corrected=0
const history=draft?.data.answers||[]
function tally(ok,unsure){if(turn>=n)corrected+=Number(ok)
else{if(ok){score++
streak++
longest=Math.max(longest,streak)}else{streak=0
missed.push(round[turn])}if(advanced&&(!ok||unsure))retry.push(round[turn])}}for(const[ok,unsure]of history){if(turn<n)evidence.push({ok,text:round[turn].prompt+" — "+round[turn].solution})
tally(ok,unsure)
turn++}root.innerHTML=hud(title)+`<div class="arc-qbox senior-round"></div>`
bindHud()
const box=root.querySelector(".senior-round")
function draw(){const practice=turn>=n,q=practice?retry[turn-n]:round[turn]
if(!q){finish(mode,score,n,{title,missed,sub:T("أطول سلسلة صحيحة","Longest streak")+" · "+longest+(retry.length?"　"+T("صحّحت في المراجعة","Corrected in review")+" "+corrected+" / "+retry.length:"")})
return}const opts=q.type==="tf"?[{t:T("صح","True"),ok:q.answer},{t:T("خطأ","False"),ok:!q.answer}]:shuffle(q.options)
const step=practice?turn-n:turn,total=practice?retry.length:n
box.innerHTML=`<div class="senior-line"><b>${practice?T("مراجعة بلا نقاط","Unscored review"):title} · ${step+1} ${T("من","of")} ${total}</b><span>${T("السلسلة","Streak")} · ${streak}</span></div>\n          <progress value="${step}" max="${total}"></progress>\n          <p class="arc-prompt" dir="auto">${esc(q.prompt)}</p>\n          <div class="arc-opts">${opts.map((o,i)=>`<button type="button" class="arc-opt" aria-pressed="false" dir="auto">${esc(o.t)}</button>`).join("")}</div>\n          <div class="senior-line" data-confirm hidden><button type="button" class="arc-btn">${T("واثق","Confident")}</button><button type="button" class="arc-btn">${T("متردّد","Unsure")}</button></div>\n          <div class="arc-fb" aria-live="polite"></div>`
const answers=box.querySelector(".arc-opts"),controls=box.querySelector("[data-confirm]"),fb=box.querySelector(".arc-fb")
let selected=-1,locked=false
const buttons=[...answers.children]
function resolve(unsure){if(locked||selected<0)return
locked=true
controls.hidden=true
const ok=opts[selected].ok
buttons.forEach((b,i)=>{b.disabled=true
if(opts[i].ok)b.classList.add("ok")
else if(i===selected)b.classList.add("no")})
tally(ok,unsure)
history.push([!!ok,!!unsure])
checkpoint({answers:history})
SND.p(ok?streak===3?"combo":"coin":"no")
if(!practice)stage(ok,turn+1,n,q.prompt+" — "+q.solution)
box.querySelector("progress").value=step+1
box.querySelector(".senior-line span").textContent=T("السلسلة","Streak")+" · "+streak
fb.textContent=(ok?T("صحيح","Correct"):T("الصواب","Answer"))+" · "+q.solution
const more=turn+1<n+retry.length
nextBtn(box,!more?T("النتيجة","Results"):turn+1===n?T("ابدأ المراجعة","Review"):T("التالي","Next"),()=>{turn++
draw()})}buttons.forEach((b,i)=>b.onclick=()=>{selected=i
if(!practice){buttons.forEach(x=>x.setAttribute("aria-pressed",String(x===b)))
controls.hidden=false
fb.textContent=T("ما مدى ثقتك؟ اختر لاعتماد الإجابة.","How confident are you? Choose to confirm.")}else resolve(false)})
controls.firstElementChild.onclick=()=>resolve(false)
controls.lastElementChild.onclick=()=>resolve(true)}draw()}const ids=Object.keys(worlds)
const cover=k=>`<span aria-hidden="true" class="hw-art hw-${ids.indexOf(k)}"></span>`
const record=k=>{try{return JSON.parse(localStorage.getItem("hiraa.world."+focus.id+"."+k)||"null")}catch{return null}}
let zoomed=false,stage=()=>{}
function worldMenu(){if(!cfg.worldsOnly)return
const tiles=ids.map(k=>{const r=record(k),[name,tag,color]=worlds[k]
return`<button type="button" data-g="${k}" class="hw-tile" style="--accent:${color}">${cover(k)}<span class="hw-copy"><b>${name}</b><small>${tag}</small></span><span class="hw-play">▶︎</span>${r?`<span class="hw-score">★ ${r.score} / ${r.max}</span>`:""}</button>`}).join("")
root.innerHTML=`<div class="hw-home"><header><img src="/art/brand/hiraa-lockup-light.svg" alt="حراء"><span>${T("ألعاب حراء","Hiraa Games")}</span><b>★ ${ids.filter(k=>record(k)).length} / 7</b></header><div class="hw-grid"><div class="hw-intro"><span class="hw-art hw-7"></span><div><h1>${T("اختر مغامرتك","Choose your adventure")}</h1><p>${T("أكمل العوالم السبعة واجمع قناديلك","Complete all seven worlds")}</p></div></div>${tiles}</div></div>`}let evidence=[],fileCount=0
function caseDesk(host,side,main,result){host.classList.add("case-desk")
const sheet=document.createElement("div")
sheet.className="case-heading"
sheet.innerHTML=`<span>${esc(focus.title||T("هذا الدرس","This lesson"))}</span><strong></strong>`
main.prepend(sheet)
side.innerHTML=`<div class="case-photo" aria-hidden="true"><i></i></div>\n        <div class="case-file"><div class="case-meta"><strong>${T("سجلّ الأدلة","Evidence log")}</strong><span role="status"></span></div>\n        <div class="case-tabs"></div><div class="case-note" aria-live="polite"></div></div>`
const photo=side.querySelector(".case-photo"),lens=photo.querySelector("i")
function inspect(e){const r=photo.getBoundingClientRect()
const x=Math.min(.82,Math.max(.18,(e.clientX-r.left)/r.width))
const y=Math.min(.74,Math.max(.26,(e.clientY-r.top)/r.height))
lens.style.left=100*x+"%"
lens.style.top=100*y+"%"
lens.style.backgroundPosition=(200*x-17)/1.66+"% "+(200*y-25.5)/1.49+"%"}photo.onpointerdown=inspect
photo.onpointermove=e=>{if(!reduced())inspect(e)}
const tabs=side.querySelector(".case-tabs"),note=side.querySelector(".case-note")
const status=side.querySelector("[role=status]")
function render(active){status.textContent=T("صحيح","Correct")+" · "+evidence.filter(item=>item.ok).length
sheet.querySelector("strong").textContent=result?T("أُغلق الملف","Closed"):T("الأدلة المفحوصة","Examined")+" "+evidence.length+T(" من "," of ")+fileCount
tabs.replaceChildren()
for(let j=0;j<fileCount;j++){const item=evidence[j],b=document.createElement("button")
b.type="button"
b.disabled=!item
b.textContent=j+1+(item?item.ok?" ✓":" ↺":"")
b.setAttribute("aria-label",T("الدليل ","Clue ")+(j+1)+(item?item.ok?T(" صحيح"," correct"):T(" للمراجعة"," review"):""))
if(item){b.className=item.ok?"verified":"revisit"
b.setAttribute("aria-pressed",String(j===active))
b.onclick=()=>{SND.p("paper")
render(j)
tabs.children[j].focus({preventScroll:true})}}tabs.append(b)}const current=evidence[active]
note.textContent=current?current.text:T("افحص المستند المقابل لتفتح أول دليل. يمكنك الرجوع لأي دليل بعد فحصه.","Examine the document to reveal your first clue. Select any revealed clue to revisit it.")}render(evidence.length-1)
if(result){const badge=main.querySelector(".arc-medal")
badge.className="case-seal"
badge.textContent=T("تمّ التحقيق","Reviewed")}return(ok,step,total,text)=>{if(!host.isConnected||step!==evidence.length+1)return
evidence.push({ok,text})
render(step-1)
const seal=document.createElement("span")
seal.className="case-stamp"+(ok?"":" revisit")
seal.textContent=ok?T("موثّق","Verified"):T("للمراجعة","Review")
note.prepend(seal)
SND.p("stamp")}}function goldScale(side){side.classList.add("gold-lab")
const pan=x=>`<g transform="translate(${x} 0)"><g class="gold-pan">\n        <path d="M-58 112L0 0L58 112" fill="none" stroke="#6F8CA8" stroke-width="2"/>\n        <path d="M-62 110H62Q48 146 0 146T-62 110Z" fill="url(#silver-alloy)" stroke="#4E6F8E" stroke-width="1.500"/>\n      </g></g>`
side.innerHTML=`<svg viewBox="0 0 420 270" aria-hidden="true">\n<defs><linearGradient id="silver-alloy"><stop stop-color="#6F8CA8"/><stop offset=".3" stop-color="#F7FBFF"/><stop offset=".55" stop-color="#A9C2D8"/><stop offset=".85" stop-color="#E6F1FA"/><stop offset="1" stop-color="#5E7D9B"/></linearGradient></defs><ellipse cx="210" cy="248" rx="112" ry="9" fill="#0B2F52" opacity=".22"/>\n        <g stroke="#0B2F52" stroke-width="4" stroke-linejoin="round"><path fill="url(#silver-alloy)" stroke="#4E6F8E" stroke-width="2" d="M200 56H220L226 224H194Z"/><path fill="url(#silver-alloy)" stroke="#4E6F8E" stroke-width="2" d="M140 224H280L292 244H128Z"/></g>\n        <g transform="translate(210 56)"><g class="gold-beam">\n          <path d="M-130 0Q-68 -11 0 0Q68 -11 130 0" stroke="#4E6F8E" stroke-width="12" stroke-linecap="round" fill="none"/>\n          <path d="M-130 0Q-68 -11 0 0Q68 -11 130 0" stroke="#F1F8FE" stroke-width="7" stroke-linecap="round" fill="none"/>\n          ${pan(-130)}${pan(130)}\n        </g><circle r="13" fill="#1266BB" stroke="#E6F1FA" stroke-width="6"/></g>\n      </svg><div class="orb-readout" role="status"><strong>${T("اختر الإجابة ليتّزن الميزان","Choose an answer to balance the scale")}</strong><b dir="ltr"></b></div><div class="hw-meter"><i></i></div>`
let hits=0
return(ok,step,total)=>{if(ok)hits++
side.style.setProperty("--tilt",ok?"0deg":"11deg")
side.querySelector("strong").textContent=ok?T("اتّزن الميزان!","Balanced!"):T("راجع الإجابة الصحيحة","Review the correct answer")
side.querySelector("b").textContent=hits+" / "+total
side.querySelector("i").style.width=100*step/total+"%"}}function touchSort(piece,main){main.querySelectorAll(".arc-basket").forEach(basket=>{let press
basket.onpointerdown=e=>{if(e.isPrimary&&e.pointerType==="touch")press={id:e.pointerId,x:e.clientX,y:e.clientY}}
basket.onpointercancel=()=>{press=null}
basket.onpointerup=e=>{if(press?.id!==e.pointerId)return
const moved=Math.hypot(e.clientX-press.x,e.clientY-press.y)
press=null
if(moved<10&&basket.contains(document.elementFromPoint(e.clientX,e.clientY)))basket.click()}})
let drag,target
const point=e=>{const basket=document.elementFromPoint(e.clientX,e.clientY)?.closest("[data-c]")
target?.classList.remove("hw-target")
target=basket&&main.contains(basket)?basket:null
target?.classList.add("hw-target")}
piece.onpointerdown=e=>{if(e.pointerType==="mouse"||!e.isPrimary||drag||piece.classList.contains("fly"))return
piece.setPointerCapture(e.pointerId)
drag={id:e.pointerId,x:e.clientX,y:e.clientY}}
piece.onpointermove=e=>{if(drag?.id!==e.pointerId)return
piece.classList.add("is-dragging")
piece.style.translate=e.clientX-drag.x+"px "+(e.clientY-drag.y)+"px"
point(e)}
piece.onpointerup=piece.onpointercancel=piece.onlostpointercapture=e=>{if(drag?.id!==e.pointerId)return
if(e.type==="pointerup")point(e)
const drop=target
target?.classList.remove("hw-target")
target=drag=null
piece.style.translate=""
piece.classList.remove("is-dragging")
if(e.type==="pointerup")drop?.click()}}function orbitalFlight(side,progress){side.classList.add("orb-flight")
side.innerHTML=`<svg viewBox="0 0 420 310" aria-hidden="true">\n<defs><linearGradient id="orb-metal"><stop stop-color="#8FA9C2"/><stop offset=".36" stop-color="#fff"/><stop offset="1" stop-color="#7C98B4"/></linearGradient><linearGradient id="orb-blue"><stop stop-color="#0B4688"/><stop offset=".4" stop-color="#4C9BE6"/><stop offset="1" stop-color="#0D4C8C"/></linearGradient><linearGradient id="orb-flame" x2="0" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#8CD0FF" stop-opacity="0"/></linearGradient></defs>\n        <path class="orb-track" d="M76 206Q102 56 350 54" fill="none" stroke="#fff" stroke-dasharray="4 9" stroke-linecap="round" stroke-width="4"/>\n        <g fill="none" stroke="#fff" stroke-width="4"><circle cx="350" cy="54" r="26"/><circle cx="350" cy="54" r="13" stroke="#0D4C8C"/></g>\n        <g class="orb-ship">\n          <path class="orb-fire" d="M-8 30Q-8 50 0 74Q8 50 8 30" fill="url(#orb-flame)"/>\n          <path d="M-9 0L-25 28L0 21L25 28L9 0" fill="url(#orb-blue)"/>\n          <path d="M0 -42Q-19 -22 -11 26H11Q19 -22 0 -42" fill="url(#orb-metal)"/>\n          <path d="M0 -42Q-11 -30 -13 -17H13Q11 -30 0 -42" fill="url(#orb-blue)"/>\n          <circle cy="-4" r="6.500" fill="#8CC4F2"/><path d="M-11 13H11" stroke="#3C86CF" stroke-width="5"/>\n        </g></svg>\n        <div class="orb-readout" role="status"><strong></strong><b dir="ltr"></b></div><div class="hw-meter"><i></i></div>`
const path=side.querySelector(".orb-track"),ship=side.querySelector(".orb-ship")
const update=(fraction,launch)=>{const pos=path.getPointAtLength(path.getTotalLength()*fraction)
ship.style.transform=`translate(${pos.x}px,${pos.y}px) rotate(${9+fraction*81}deg)`
side.querySelector("strong").textContent=fraction===1?T("استقرّت المركبة في المدار","Orbit reached"):fraction>=.6?T("الاقتراب من المدار","Orbital approach"):fraction>0?T("مرحلة الصعود","Ascent"):T("منصّة الإطلاق","Launch pad")
const pct=Math.round(fraction*100)+"%"
side.querySelector("b").textContent=pct
side.querySelector("i").style.width=pct
if(launch){ship.classList.remove("burn")
void side.offsetWidth
ship.classList.add("burn")
SND.p("thrust")}}
update(progress||0,false)
return(ok,step,total,fraction,advance)=>update(fraction,advance)}function decorate(k,result=false,progress=0){const[name,tag,color,unit]=worlds[k],bar=root.querySelector(".arc-hud")
const host=document.createElement("section")
host.className="hw-game hw-"+k
host.style.setProperty("--accent",color)
const main=document.createElement("div")
main.className="hw-main"
for(const node of[...root.childNodes])if(node!==bar)main.append(node)
root.append(host)
host.append(bar)
bar.querySelector(".arc-title").textContent=name
bar.insertAdjacentHTML("afterbegin",'<img src="/art/brand/hiraa-lockup-light.svg" alt="حراء">')
const z=document.createElement("button")
z.type="button"
z.title=T("تكبير الخط","Large text")
const sync=()=>{host.classList.toggle("hw-big",zoomed)
z.textContent=T("أ","A")+(zoomed?"−":"+")
z.setAttribute("aria-pressed",String(zoomed))}
z.onclick=()=>{zoomed=!zoomed
sync()}
bar.append(z)
sync()
const graph=['<g stroke="#0B2F52" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><g class="hw-coin"><rect x="76" y="14" width="26" height="30" rx="4" fill="#fff" transform="rotate(-10 89 29)"/><rect x="98" y="12" width="26" height="30" rx="4" fill="#8CC4F2" transform="rotate(9 111 27)"/></g><path fill="#1266BB" d="M58 40H142L132 76Q100 84 68 76Z"/><path fill="none" stroke="#fff" d="M66 54H134M86 44L89 76M114 44L111 76"/></g>','<g class="hw-rocket" stroke="#0B2F52" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><path fill="#fff" d="M93 60Q92 72 100 82Q108 72 107 60Z"/><path fill="#1266BB" d="M88 39L74 66L100 57L126 66L112 39Z"/><path fill="#fff" d="M100 3Q79 25 90 59H110Q121 25 100 3"/><circle fill="#8CC4F2" cx="100" cy="31" r="7"/></g>','<path stroke="#3C86CF" stroke-width="3" stroke-dasharray="4 6" fill="none" d="M15 67Q77 3 99 36T180 21"/><g class="hw-lens"><path stroke="#0B2F52" stroke-width="11" stroke-linejoin="round" stroke-linecap="round" d="M108 49l27 26"/><circle cx="90" cy="32" r="24" fill="#ffffffcc" stroke="#0B2F52" stroke-width="10"/><circle cx="90" cy="32" r="24" fill="none" stroke="#1266BB" stroke-width="5"/></g>','<path fill="#8CC4F2" d="M81 47q10-6 19 0t19 0l15 24q0 4-4 4H70q-4 0-4-4Z"/><path stroke="#0B2F52" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" fill="none" d="M89 8V28L64 66q-4 10 7 10H129q11 0 7-10L111 28V8M83 8H117"/><g fill="#1266BB" class="hw-bubbles"><circle cx="94" cy="48" r="4"/><circle cx="104" cy="34" r="3"/><circle cx="110" cy="58" r="5"/></g>','<path stroke="#0B2F52" stroke-width="6" stroke-linejoin="round" stroke-linecap="round" d="M100 18V74M74 76h52"/><g class="hw-beam" stroke="#0B2F52" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="M37 20H163M24 54L43 20 62 54M138 54L157 20 176 54"/><path fill="#1266BB" d="M21 54h44q-22 25-44 0M135 54h44q-22 25-44 0"/></g>','<g fill="none" stroke="#0B2F52" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><circle cx="100" cy="42" r="37" fill="#1266BB"/><circle cx="100" cy="42" r="29" fill="#fff"/><path class="hw-clock" stroke-width="5" d="M100 22V42L113 50"/></g>','<g class="hw-heart" stroke-linejoin="round" stroke-linecap="round"><path fill="#1266BB" stroke="#0B2F52" stroke-width="3" d="M100 77C-2 11 87-16 100 22C113-16 202 11 100 77Z"/><path stroke="#fff" fill="none" stroke-width="6" d="M84 38l12 12 19-22"/></g>'][ids.indexOf(k)]
const side=document.createElement("aside")
side.className="hw-scene"
side.innerHTML=cover(k)+`<div class="hw-reward"><svg aria-hidden="true" viewBox="0 0 200 84">${graph}</svg><div><strong>${tag}</strong><p role="status">${result?T("اكتملت الجولة","Round complete"):unit+" · 0"}</p></div></div><div class="hw-meter"><i></i></div>`
host.append(side,main)
if(result)side.querySelector(".hw-meter i").style.width="100%"
const normalize=()=>{const w=document.createTreeWalker(host,NodeFilter.SHOW_TEXT)
while(w.nextNode()){const t=w.currentNode,v=t.data.replace(/[٠-٩۰-۹]/g,c=>String(c.charCodeAt(0)&15))
if(v!==t.data)t.data=v}}
normalize()
new MutationObserver(normalize).observe(host,{childList:true,subtree:true,characterData:true})
let hits=0
stage=(ok,step,total)=>{if(!host.isConnected)return
if(ok)hits++
side.querySelector("p").textContent=(ok?T("أحسنت! ","Great! "):T("راجع الإجابة · ","Review · "))+unit+" · "+hits
side.querySelector(".hw-meter i").style.width=100*step/total+"%"
side.classList.remove("hw-pass","hw-fail")
void side.offsetWidth
side.classList.add(ok?"hw-pass":"hw-fail")
if(ok)SND.p("stamp")}
if(senior&&k==="wazn"&&!result)stage=goldScale(side)
if(senior&&k==="seq")stage=orbitalFlight(side,progress)
if(senior&&k==="spot")stage=caseDesk(host,side,main,result)
if(k==="sort"&&!result){const piece=main.querySelector(".arc-sortcard")
piece.draggable=true
touchSort(piece,main)
piece.ondragstart=e=>e.dataTransfer.setData("text/plain","sort")
main.querySelectorAll("[data-c]").forEach(b=>{b.ondragover=e=>{e.preventDefault()
b.classList.add("hw-target")}
b.ondragleave=()=>b.classList.remove("hw-target")
b.ondrop=e=>{e.preventDefault()
b.classList.remove("hw-target")
if(e.dataTransfer.getData("text/plain")==="sort")b.click()}})}if(k==="seq"||k==="spot"){main.addEventListener("keydown",e=>{if(e.target.matches("li[data-slot],li[data-k]")&&["Enter"," "].includes(e.key)){e.preventDefault()
e.target.click()}})
const keyboard=()=>main.querySelectorAll("li[data-slot],li[data-k]").forEach(b=>{b.tabIndex=0
b.setAttribute("role","button")})
keyboard()
new MutationObserver(keyboard).observe(main,{childList:true,subtree:true})}}let draft=null
function checkpoint(data){if(!draft)return
draft.data=data
draft.time=Date.now()
try{localStorage.setItem(draft.key,JSON.stringify(draft))}catch{}}function discard(){if(!draft)return
try{localStorage.removeItem(draft.key)}catch{}draft=null}const run=g=>{const k=g==="sorter"?"sort":g
draft=null
const launch=saved=>{draft=saved
const previous=drawRandom
if(saved){let seed=saved.seed
drawRandom=()=>(seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296}try{GAMES()[g]()}finally{drawRandom=previous}if(worlds[k]&&!root.querySelector(".arc-end")&&root.querySelector(".arc-hud"))decorate(k)}
if(!cfg.playerId||cfg.review||cfg.drafts||!["memory","tower","sentence","blitz","scenario","seq","wazn","ladder","sorter","timeline","spot","irab","links"].includes(g))return launch(null)
const key=["hiraa.round.v1",cfg.playerId,focus.id,scope,cfg.year,en,g].join(":")
const content=JSON.stringify(pool())
let version=0
for(let j=0;j<content.length;j++)version=Math.imul(version,31)+content.charCodeAt(j)>>>0
let saved
try{saved=JSON.parse(localStorage.getItem(key))}catch{}const fresh=()=>{try{localStorage.removeItem(key)}catch{}launch({key,version,seed:Math.floor(Math.random()*4294967296),data:{}})}
if(saved?.key!==key||saved.version!==version||!Number.isInteger(saved.seed)||!(Date.now()-saved.time<864e5)||!saved.data)return fresh()
root.innerHTML=hud(T("جولة محفوظة","Saved round"))+`<div class="arc-end">\n        <h3>${T("نكمل من حيث توقّفت؟","Continue where you left off?")}</h3>\n        <p class="arc-sub">${T("متاحة على هذا الجهاز لمدة 24 ساعة","Available on this device for 24 hours")}</p>\n        <div class="arc-acts"><button type="button" class="arc-btn gold" data-resume>${T("متابعة الجولة","Resume")}</button>\n        <button type="button" class="arc-btn" data-restart>${T("ابدأ من جديد","Start over")}</button></div></div>`
bindHud()
root.querySelector("[data-resume]").onclick=()=>{try{if(localStorage.getItem(key)!==JSON.stringify(saved))return menu()}catch{return menu()}launch(saved)}
root.querySelector("[data-restart]").onclick=fresh}
function tlCal(P){const g=P.tls.filter(x=>x.cal==="g"),h=P.tls.filter(x=>x.cal==="h")
const L=g.length>=h.length?g:h
return new Set(L.map(x=>x.k)).size>=2?L:[]}let scope="lesson"
const pool=()=>scope==="lesson"?poolL:poolU
const unitExtra=all.length>1&&sizeOf(poolU)>sizeOf(poolL)
root.classList.add("arc")
root.setAttribute("dir",en?"ltr":"rtl")
const full=!!cfg.full&&!cfg.review&&!cfg.worldsOnly
let playing=false,touched=false,fromCard=null,barEn=en
const bar=()=>document.getElementById("arcBar")
const midRound=()=>playing&&touched&&!root.querySelector(".arc-end,.arc-stars,#gameStage .g-end")
const mark=()=>{try{history.pushState({hiraaArc:1},"")}catch(e){}}
const onTouch=e=>{if(!e.target.closest(".arc-hud,.arc-snd,.arc-back,[data-zoom],#gameStart,[data-resume],[data-restart]"))touched=true}
const onPop=()=>{if(!root.isConnected)return exitFull(false)
if(midRound()){mark()
askExit(()=>{exitFull(true)
menu()})}else{exitFull(false)
menu()}}
const onKey=e=>{if(e.key!=="Escape"||!root.isConnected)return
const s=document.querySelector("#arcAsk [data-stay]")
if(s)s.click()
else leaveGame()}
const onHash=()=>exitFull(false)
function askExit(go){if(document.getElementById("arcAsk"))return
const Tb=(a,b)=>barEn?b:a
const q=document.createElement("div")
q.id="arcAsk"
q.className="play-ask"
q.dir=barEn?"ltr":"rtl"
q.setAttribute("role","alertdialog")
q.setAttribute("aria-label",Tb("هل تريد الخروج؟","Do you want to exit?"))
q.innerHTML=`<div><b>${Tb("هل تريد الخروج؟","Do you want to exit?")}</b><p>${Tb("لم تُكمل هذه الجولة بعد.","You have not finished this round.")}</p><button type="button" class="btn btn-primary" data-stay>${Tb("أُكمل اللعب","Keep playing")}</button><button type="button" class="btn btn-ghost" data-go>${Tb("خروج","Exit")}</button></div>`
document.body.append(q)
q.querySelector("[data-stay]").onclick=()=>q.remove()
q.querySelector("[data-go]").onclick=()=>{q.remove()
go()}
q.querySelector("[data-stay]").focus()}const leaveGame=()=>{if(midRound())askExit(()=>{exitFull(true)
menu()})
else{exitFull(true)
menu()}}
function enterFull(name,forceEn){if(!full)return
touched=false
if(typeof forceEn==="boolean")barEn=forceEn
const Tb=(a,b)=>barEn?b:a
if(!playing){playing=true
root.classList.add("arc-full")
mark()
bar()?.remove()
const b=document.createElement("div")
b.id="arcBar"
b.className="play-bar"
b.dir=barEn?"ltr":"rtl"
b.innerHTML=`<button type="button" class="btn btn-small play-x"><span aria-hidden="true">✕</span> ${Tb("خروج","Exit")}</button><b></b><img src="/art/brand/hiraa-lockup-light.svg" alt="${Tb("حراء","Hiraa")}">`
b.querySelector("button").onclick=leaveGame
document.body.append(b)
window.addEventListener("popstate",onPop)
window.addEventListener("hashchange",onHash)
document.addEventListener("keydown",onKey)
root.addEventListener("click",onTouch,true)}if(name)bar().querySelector("b").textContent=name
root.scrollTop=0
requestAnimationFrame(()=>{if(playing)root.scrollTop=0})}function exitFull(back){if(!playing)return
playing=false
barEn=en
root.classList.remove("arc-full")
bar()?.remove()
document.getElementById("arcAsk")?.remove()
window.removeEventListener("popstate",onPop)
window.removeEventListener("hashchange",onHash)
document.removeEventListener("keydown",onKey)
root.removeEventListener("click",onTouch,true)
if(back&&history.state&&history.state.hiraaArc)history.back()
setTimeout(()=>window.dispatchEvent(new Event("hiraa:playend")),400)}const backToCard=()=>{const k=fromCard
fromCard=null
const c=k&&root.querySelector(`.arc-card[data-g="${k}"]`)
if(c)requestAnimationFrame(()=>{c.scrollIntoView({block:"center"})
c.focus({preventScroll:true})})}
const hud=(title,extra,useEn)=>{const hEn=typeof useEn==="boolean"?useEn:en,Th=(a,b)=>hEn?b:a
return`<div class="arc-hud" dir="${hEn?"ltr":"rtl"}">${senior&&document.fullscreenElement===root?`<button class="arc-btn" type="button" data-leave-full>${Th("تصغير","Exit full screen")}</button>`:""}<button class="arc-back" type="button">${Th("→ الألعاب","← Games")}</button><b class="arc-title">${title}</b>${extra||""}<button class="arc-snd" type="button" aria-label="${Th("الصوت","Sound")}">${SND.on?"🔊":"🔇"}</button></div>`}
const bindHud=()=>{const exit=root.querySelector("[data-leave-full]")
if(exit)exit.onclick=()=>{if(document.fullscreenElement===root)document.exitFullscreen()}
const b=root.querySelector(".arc-back")
if(b)b.onclick=()=>{SND.p("tick")
if(cfg.review){if(cfg.review.home)cfg.review.home()}else menu()}
const s=root.querySelector(".arc-snd")
if(s)s.onclick=()=>{s.textContent=SND.toggle()?"🔊":"🔇"
SND.p("tick")}}
function menu(){draft=null
stopTimer()
const wasFull=playing||fromCard
exitFull(true)
if(cfg.only)return run(cfg.only)
const P=pool()
seniorData(P)
const qn=bank(P,T,focus.id).length,pn=new Set(P.pairs.map(labelKey).filter(Boolean)).size
const card=(k,title,desc,tag,ok,n)=>!ok?"":`<button class="arc-card arc-c-${k}" type="button" data-g="${k}">\n          ${worlds[k]?`<span class="arc-art">${cover(k)}</span>`:`<span class="arc-art arc-photo"><img src="/art/games/${k}.webp" alt="" width="960" height="480" loading="lazy" decoding="async"></span>`}<span class="arc-ct"><b>${worlds[k]?worlds[k][0]:title}</b><span>${desc}</span><em>${tag}</em></span>${n?`<i class="arc-n">${n}</i>`:""}</button>`
root.innerHTML=`<div class="arc-menu">\n        <div class="arc-head"><div><h2>${T("ساحة الألعاب","Game arena")}</h2><p>${T("اختر لعبتك. كلّ إجابة صحيحة ترفع رصيدك، والجولة الكاملة تضاعف الفرحة.","Pick a game. Every right answer adds to your points.")}</p></div>\n          ${unitExtra?`<div class="arc-scope" role="group" aria-label="${T("مصدر الأسئلة","Question source")}"><button type="button" data-s="lesson" aria-pressed="${scope==="lesson"}">${T("هذا الدرس","This lesson")}</button><button type="button" data-s="unit" aria-pressed="${scope==="unit"}">${T("الوحدة كلّها","Whole unit")}</button></div>`:""}</div>\n        ${unitExtra&&scope==="lesson"&&sizeOf(poolL)<8?`<p class="arc-sub">${T("الألعاب هنا من هذا الدرس فقط. لألعاب إضافية، اختر الوحدة كلّها.","These games use only this lesson. Choose the whole unit for more games.")}</p>`:""}\n        <div class="arc-grid">\n          ${gap&&scope==="lesson"?window.HiraGap.cards(gap,T).map(([k,t,d,g,c])=>card(k,t,d,g,true,c)).join(""):""}\n          ${mapj&&scope==="lesson"?(([k,t,d,g,c])=>card(k,t,d,g,true,c))(window.HiraMapJ.card(mapj,T)):""}\n          ${chart&&scope==="lesson"?(([k,t,d,g,c])=>card(k,t,d,g,true,c))(window.HiraChart.card(chart,T)):""}\n          ${exam&&scope==="lesson"?(([k,t,d,g,c])=>card(k,t,d,g,true,c))(window.HiraExam.card(exam)):""}\n          ${six&&scope==="lesson"?window.HiraSix.cards(six,T).map(([k,t,d,g,c])=>card(k,t,d,g,true,c)).join(""):""}\n          ${card("memory",T("كنوز تراثية","Heritage Treasures"),T("اقلب بطاقتين، وطابق الكلمة بمعناها بأقلّ عدد من المحاولات.","Flip two cards and match each word with its meaning."),T("المفردات · كلّ الأعمار","Vocabulary · all ages"),senior?recallReady:pn>=3,Math.min(6,pn)?`${Math.min(6,pn)} ${T("أزواج","pairs")}`:"")}\n          ${card("tower",T("برج المعرفة","Knowledge tower"),T("كلّ إجابة صحيحة تبني طابقًا في الحصن، وثلاث متتالية تضاعف قناديلك. هل تكمل البرج ويرتفع العلم؟","Each right answer builds a floor of the fort; three in a row doubles your stars. Can you finish the tower and raise the flag?"),T("الاسترجاع · كلّ الأعمار","Recall · all ages"),qn>=4,`${Math.min(10,qn)} ${T("أسئلة","questions")}`)}\n          ${card("ladder",T("قمّة المعرفة","Knowledge Summit"),T("اصعد جبال الحجر محطة بعد محطة، والأسئلة تزداد صعوبة، ومعك ثلاث وسائل مساعدة. هل تبلغ القمّة؟","Climb the Hajar Mountains stop by stop as the questions get harder, with three lifelines. Can you reach the summit?"),T("التحدّي · الصفّ الثالث فما فوق","Challenge · Grade 3+"),qn>=5,`${Math.min(10,qn)} ${T("محطات","stops")}`)}\n          ${card("blitz",T("سباق الهجن","Camel Race"),T("عبارات سريعة: صح أم خطأ؟ كلّ صواب نقطة، وكلّ خطأ يُنقص نقطة. حطّم رقمك.","Quick statements: true or false? Each right answer +1, each wrong −1. Beat your record."),scope==="unit"?T("الوحدة كلّها · كلّ الأعمار","Whole unit · all ages"):T("هذا الدرس فقط · كلّ الأعمار","This lesson only · all ages"),raceOk(P),best("blitz")?`${T("رقمك","Best")} ${best("blitz")}`:"")}\n          ${card("sentence",T("قطار المعرفة","Knowledge Express"),T("كلمات مبعثرة من الدرس، أعدها إلى مكانها لتكوّن جملة صحيحة.","Scrambled words from the lesson: put them back in order."),T("الفهم والتراكيب · كلّ الأعمار","Meaning and structure · all ages"),P.sents.length>=2,`${Math.min(5,P.sents.length)} ${T("جمل","sentences")}`)}\n          ${P.irabs.length?card("irab",T("مختبر الإعراب","Grammar lab"),T("جمل من الدرس: حدّد موقع كلّ كلمة ملوّنة في الجملة، وعلامة إعرابها.","Sentences from the lesson: name the role of each highlighted word."),T("النحو · العربية","Grammar · Arabic")+(P.irabs.some(x=>x.draft)?T(" · مسودّة للمراجعة"," · draft"):""),P.irabs.length>=1,P.irabs.length?`${P.irabs.length} ${T("جمل","sentences")}`:""):""}\n          ${P.wazns.length?card("wazn",T("ميزان الكلمة","Word scale"),T("زِنِ الكلمة على «فَعَلَ»، أو صُغْ من الفعل ما يطلبه الدرس، أو اعرف نوع المشتقّ.","Find the pattern of a word, or derive the form the lesson asks for."),T("الصرف · العربية","Morphology · Arabic"),P.wazns.length>=3,P.wazns.length?`${Math.min(8,P.wazns.length)} ${T("أسئلة","questions")}`:""):""}\n          ${P.tls.length?card("timeline",T("الخطّ الزمني","Timeline"),T("ضع كلّ حدث في مكانه على خطّ الزمن، قبل ما سبقه أو بعده، ثم يظهر تاريخه.","Place each event in its spot on the timeline, then see its date."),T("التاريخ والتسلسل","History · sequence"),tlCal(P).length>=3,tlCal(P).length>=3?`${Math.min(7,tlCal(P).length)} ${T("أحداث","events")}`:""):""}\n          ${P.scns.length?card("scenario",T("ماذا تفعل؟","What would you do?"),T("مواقف من الحياة، ولكلّ موقف ثلاثة تصرّفات. اختر الأحسن، ثم اقرأ ما يقوله الدرس.","Real-life situations with three choices. Pick the best, then see what the lesson says."),T("القيم والسلوك","Values · behaviour"),P.scns.length>=2,P.scns.length>=2?`${Math.min(5,P.scns.length)} ${T("مواقف","situations")}`:""):""}\n          ${(()=>{const sb=spotBank(P).length
return card("spot",T("اكتشف الخطأ","Spot the mistake"),T("كلمة دخيلة في عبارة، أو بطاقة في غير سلّتها، أو خطوتان في غير مكانهما. اكتشف الخطأ وصحّحه.","A wrong word, a card in the wrong basket, or two steps out of place. Find the mistake and fix it."),T("الفهم الدقيق · الصفّ الثاني فما فوق","Close reading · Grade 2+"),caseFallback||sb>=3,sb>=3?`${Math.min(5,sb)} ${T("عبارات","statements")}`:"")})()}\n          ${card("sort",T("السلال","Baskets"),T("ضع كلّ بطاقة في سلّتها الصحيحة، واكتشف ما يجمع بينها.","Drop each card into the right basket."),T("التصنيف والتمييز","Classifying"),P.sorts.length>=1,P.sorts.length?`${P.sorts.reduce((n,s)=>n+s.cats.reduce((m,c)=>m+c.items.length,0),0)} ${T("بطاقة","cards")}`:"")}\n          ${card("seq",T("رتّب الخطوات","Order the steps"),T("خطوات أو أحداث مبعثرة، رتّبها من الأوّل إلى الأخير.","Scrambled steps or events: put them in order."),T("التسلسل والبناء","Sequencing"),P.seqs.length>=1,P.seqs.length?`${P.seqs.length} ${T("سلسلة","sets")}`:"")}\n          ${senior&&linksReady(P)?card("links",linksTitle,T("أربع مجموعات خفيّة.","Four hidden groups."),T("التصنيف والاستنتاج","Reasoning"),linksReady(P)):""}\n          ${cfg.classic?card("classic",T("الجولة الكلاسيكية","Classic round"),T("صح أو خطأ، واختر، وصِل، ورتّب الآية أو الحديث أو الجملة.","True/false, choose, match and order."),T("لعبة الدرس الأصلية","The original lesson game"),true,""):""}\n        </div></div>`
if(senior)seniorMenu()
worldMenu()
{const g=root.querySelector(".arc-grid")
if(g)g.prepend(...g.querySelectorAll('[data-g="exam"],[data-g="tajweed"],[data-g="infer"],[data-g="chain"],[data-g="mapj"],[data-g="chart"],[data-g="hujja"],[data-g="ayamq"],[data-g="muhaqqiq"],[data-g="bunna"],[data-g="mudhee"]'))}if(kgO.kg&&/^(AR-|SS-)?KG[12]-/.test(focus.code||""))kgGames()
if(/^(SN-Y[12]-T2-L0[235]|SS-Y2-T3-L1[0-2]|SS-Y1-T2-L0[1-46]|SS-Y1-NN-T(2-L14|3-L0[16])|AR-Y2-N-T\d-L(02|10|18)|AR-Y1-NN?-T\d-L\d+|Y[12]-NN?-T\d-L\d+)$/.test(focus.code||""))guestGame()
root.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{scope=b.dataset.s
SND.p("tick")
menu()})
root.querySelectorAll("[data-g]").forEach(b=>b.onclick=()=>{SND.p("tick")
const g=b.dataset.g
fromCard=full?g:null
enterFull(b.querySelector(".arc-ct b")?.textContent||"",g==="exam"&&exam?!!exam.en:en)
if(g==="classic"){root.innerHTML=""
cfg.classic()}else run(g==="sort"?"sorter":g)})
{const g=root.querySelector(".arc-grid"),p=root.querySelector(".arc-head p")
if(g&&p&&!g.children.length&&!kgO.kg)p.textContent=T("لا تتوفر ألعاب كافية لهذا الدرس بعد.","This lesson has no available games yet.")}if(wasFull)backToCard()}function guestGame(){const g=root.querySelector(".arc-menu .arc-grid")
if(!g)return
const host=document.createElement("div")
g.before(host)
const go=()=>{if(window.HiraKG&&host.isConnected)window.HiraKG.tile(host,{root,code:focus.code,en,pid:cfg.playerId,back:menu})}
if(window.HiraKG)return go()
let t=document.getElementById("kgpJs")
if(!t){t=document.createElement("script")
t.id="kgpJs"
t.src="art/kgp/kgplay.js?v=28"
t.onerror=()=>t.remove()
document.head.appendChild(t)}t.addEventListener("load",go)}function kgGames(){const m=root.querySelector(".arc-menu")
if(!m)return
m.querySelectorAll('[data-g="tower"],[data-g="ladder"]').forEach(b=>b.remove())
const host=document.createElement("div")
m.querySelector(".arc-grid").before(host)
const fold=()=>{const g=m.querySelector(".arc-grid"),d=document.createElement("details")
d.className="kgp-old"
d.innerHTML=`<summary>${T("ألعاب يقرؤها الكبير مع الطفل","Games a grown-up reads with the child")}</summary>`
g.before(d)
d.append(g)
const p=m.querySelector(".arc-head p")
if(p)p.textContent=T("يضغط الطفل زر اللعب، فتأتي الألعاب واحدة بعد أخرى.","The child taps play and the games come one after another.")}
const go=async()=>{if(window.HiraKG&&host.isConnected&&await window.HiraKG.strip(host,{root,code:focus.code,en,pid:cfg.playerId,back:menu,onFinish:cfg.onFinish}))fold()}
if(window.HiraKG)return go()
let t=document.getElementById("kgpJs")
if(!t){t=document.createElement("script")
t.id="kgpJs"
t.src="art/kgp/kgplay.js?v=28"
t.onerror=()=>t.remove()
document.head.appendChild(t)}t.addEventListener("load",go)}function finish(mode,score,max,opts){if(playing)root.scrollTop=0
discard()
const r=max?score/max:0,stars=opts.stars!=null?opts.stars:r===1?3:r>=.6?2:r>0?1:0
const msg=stars===3?T("ممتاز! جولة كاملة","Perfect round!"):stars===2?T("أحسنت! أنت قريب من القمّة","Well done! Almost perfect"):T("بداية طيّبة، جرّب مرّة أخرى","Good start, try again")
root.innerHTML=`${hud(opts.title)}<div class="arc-end">\n          <div class="arc-medal">${opts.medal||`<img src="/${stars>1?window.HiraWear("salem")+"/pose-cheer":window.HiraWear("salama")+"/pose-thumb"}.webp" alt="" width="120" height="146">`}</div>\n          <div class="arc-stars" aria-label="${stars} / 3">${[0,1,2].map(i=>`<i class="${i<stars?"on":""}" style="--d:${i*.18}s">★</i>`).join("")}</div>\n          <h3>${msg}</h3><p class="arc-big">${opts.big||`${score} / ${max}`}</p>${opts.sub?`<p class="arc-sub">${opts.sub}</p>`:""}\n          <p class="arc-pts" aria-live="polite">${T("جارٍ حفظ نقاطك…","Saving your points…")}</p>\n          <div class="arc-acts"><button class="arc-btn gold" type="button" data-again>${opts.againLabel||T("🔁 العب مرّة أخرى","🔁 Play again")}</button><button class="arc-btn" type="button" data-menu>${opts.menuLabel||T("🎮 لعبة أخرى","🎮 Another game")}</button></div>\n          ${opts.missed&&opts.missed.length?`<details class="arc-review" open><summary>${T("راجع ما فاتك","Review what you missed")} (${opts.missed.length})</summary><ul>${opts.missed.map(q=>`<li><span dir="auto">${ayah(q.prompt)}</span><b dir="auto">${ayah(q.solution)}</b></li>`).join("")}</ul></details>`:""}</div>`
bindHud()
root.querySelector("[data-again]").onclick=()=>{SND.p("tick")
enterFull(opts.title||"",mode==="exam"&&exam?!!exam.en:en)
if(opts.again)opts.again()
else run(mode==="sort"?"sorter":mode)}
root.querySelector("[data-menu]").onclick=()=>{SND.p("tick")
if(opts.toMenu)opts.toMenu()
else menu()}
if(mode!=="review"){const seenK=new Set,rq=(opts.rq||[]).concat((opts.missed||[]).map(m=>m.rq||snapQ(m))).filter(x=>x&&!seenK.has(x.key)&&seenK.add(x.key))
if(cfg.onMissed&&rq.length)try{cfg.onMissed(rq.map(x=>({...x,lid:x.lid||focus.id})))}catch(e){}if(mode!=="tower"){const cards=rq.filter(({q})=>q&&(q.t==="tf"||q.t==="mcq"&&q.o?.length>1&&q.o.some(o=>o.ok)||q.t==="seq"&&q.steps?.length>1&&q.steps.length<=8||q.t==="sent"&&q.w?.length>1))
if(cards.length)offerRecovery(cards)}}if(stars===3){SND.p("win")
burst(senior&&mode==="ladder")}else if(stars>=1)SND.p("cheer")
if(worlds[mode]){const old=record(mode)
if(cfg.worldsOnly&&(!old||score*old.max>old.score*max))try{localStorage.setItem("hiraa.world."+focus.id+"."+mode,JSON.stringify({score,max}))}catch{}decorate(mode,true,opts.flight)}const el=root.querySelector(".arc-pts")
const report=opts.report||(opts.missed||[]).map(q=>q.prompt)
Promise.resolve(cfg.onFinish?cfg.onFinish(mode,score,max,report):"").then(h=>{el.innerHTML=h||""}).catch(()=>{el.textContent=""})}function burst(local=false){if(reduced())return
const box=document.createElement("div")
box.className="arc-confetti"
box.innerHTML=Array.from({length:46},(_,k)=>`<i style="left:${Math.random()*100}%;animation-delay:${Math.random()*.7}s;background:${["#102A4C","#7AB6EA","#4F94D7","#60A2DF","#3A85CE"][k%5]}"></i>`).join("");(local||playing?root:document.body).appendChild(box)
setTimeout(()=>box.remove(),2800)}function qHtml(q){const opts=q.type==="tf"?`<div class="arc-opts tf"><button class="arc-opt" type="button" data-v="1"><i>✓</i> ${T("صح","True")}</button><button class="arc-opt" type="button" data-v="0"><i>✗</i> ${T("خطأ","False")}</button></div>`:`<div class="arc-opts${q.options.every(o=>!o.t&&o.icon)?" pics":""}">${q.options.map((o,i)=>`<button class="arc-opt" type="button" data-i="${i}" dir="auto">${o.icon?`<span class="arc-ic">${o.icon}</span>`:""}${o.t?`<span>${esc(o.t)}</span>`:""}</button>`).join("")}</div>`
return`<div class="arc-q"><p class="arc-kind">${q.type==="tf"?T("صح أم خطأ؟","True or false?"):T("اختر الإجابة","Choose the answer")}</p>\n        ${q.big?`<div class="arc-bigic">${q.big}</div>`:""}<p class="arc-prompt" dir="auto">${esc(q.prompt)}</p>${opts}<div class="arc-fb" aria-live="polite"></div></div>`}function bindQ(box,q,done,opts){let locked=false
const pick=(btn,ok)=>{if(locked)return
if(!ok&&opts&&opts.second&&opts.second()){btn.classList.add("no")
btn.disabled=true
SND.p("no")
box.querySelector(".arc-fb").innerHTML=`<b class="warn">${T("🛟 فرصة ثانية، حاول مرّة أخرى","🛟 Second chance, try again")}</b>`
return}locked=true
box.querySelectorAll(".arc-opt").forEach(b=>{b.disabled=true})
btn.classList.add(ok?"ok":"no")
if(!ok){const right=q.type==="tf"?box.querySelector(`[data-v="${q.answer?1:0}"]`):box.querySelector(`[data-i="${q.options.findIndex(o=>o.ok)}"]`)
if(right)right.classList.add("ok")}const fb=box.querySelector(".arc-fb")
fb.innerHTML=ok?`<b class="good">${en?"Excellent!":["أحسنت!","ممتاز!","رائع!","بارك الله فيك!"][Math.floor(Math.random()*4)]}</b>`:`<b class="bad">${T("الصواب:","Correct answer:")}</b> <span dir="auto">${esc(q.solution)}</span>`
done(ok)}
if(q.type==="tf")box.querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>pick(b,b.dataset.v==="1"===q.answer))
else box.querySelectorAll("[data-i]").forEach(b=>b.onclick=()=>pick(b,!!q.options[Number(b.dataset.i)].ok))}const nextBtn=(box,label,fn,auto)=>{const fb=box.querySelector(".arc-fb"),b=document.createElement("button")
b.type="button"
b.className="arc-btn arc-next"
b.textContent=label
b.onclick=()=>{clearTimeout(t)
if(root.contains(b))fn()}
fb.appendChild(b)
const t=auto?setTimeout(()=>{if(root.contains(b))fn()},auto):0
if(!auto)b.focus({preventScroll:true})}
function memory(){if(senior)return conceptLocks()
const P=pool()
const order=shuffle(P.pairs).sort((a,b)=>(b.lid===focus.id)-(a.lid===focus.id))
const kc={}
order.forEach(p=>{kc[kindOf(p)]=(kc[kindOf(p)]||0)+1})
const kind=Object.keys(kc).sort((a,b)=>kc[b]-kc[a])[0]
const sq=x=>norm(x).replace(/\s/g,"")
const pick=strict=>{const seenL=new Set,seenT=new Set,out=[]
for(const p of order){if(out.length>=6)break
if(strict&&kindOf(p)!==kind)continue
const K=labelKey(p),ta=sq(p.a),tb=p.b?sq(p.b):""
if(!K||seenL.has(K)||seenT.has(ta)||tb&&seenT.has(tb))continue
seenL.add(K)
seenT.add(ta)
if(tb)seenT.add(tb)
out.push(p)}return out}
let chosen=pick(true)
if(chosen.length<3)chosen=pick(false)
const N=chosen.length
if(!N)return menu()
const title=T("كنوز تراثية","Heritage Treasures")
const digits=s=>String(s).replace(/[٠-٩۰-۹]/g,c=>String(c.charCodeAt(0)&15))
const labels=[T("كلمة","Word"),kind==="i"?T("صورة","Picture"):kind.includes("s")?T("تركيب","Match"):T("معنى","Meaning")]
const cards=[0,1].flatMap(side=>shuffle(chosen.map((p,id)=>({id,side,text:side?p.b:p.a,icon:side?p.icon:""}))))
const mark=s=>`<svg viewBox="0 0 80 80" aria-hidden="true" stroke="currentColor" fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${s?'<path d="M34 66L9 39Q4 30 14 27Q12 17 23 18Q26 9 34 13Q40 6 46 13Q55 9 57 18Q68 17 66 27Q76 30 71 39L46 66Z"/><path d="M14 27L34 57M23 18L36 52M34 13L39 48M46 13L41 48M57 18L44 52M66 27L46 57M31 64L26 70H54L49 64"/><circle cx="40" cy="56" r="8" fill="#E2F2FF"/>':'<g transform="rotate(38 40 40)"><path d="M36 39V73H51V67H44V61H53V55H44V39M32 42H48M34 47H46"/><path d="M40 5Q48 5 49 13Q67 20 52 32Q47 36 40 39Q33 36 28 32Q13 20 31 13Q32 5 40 5Z"/><path d="M40 15L48 23L40 31L32 23Z"/></g>'}</svg>`
const header=()=>`<header class="pr-h"><img src="/art/brand/hiraa-lockup-light.svg" alt="حراء"><span>${T("كنوز تراثية","Heritage Treasures")}</span><button type="button" data-zoom aria-pressed="false" aria-label="${T("تكبير الخط","Large text")}">${T("ع+","A+")}</button><button type="button" class="arc-snd" aria-label="${T("الصوت","Sound")}">${SND.on?"🔊":"🔇"}</button><button type="button" class="arc-back">${T("الألعاب","Games")}</button></header>`
const banner=`<div class="pr-hero"><div><small>${T("رحلة البحث عن اللؤلؤ","The pearl hunt")}</small><h2>${title}</h2></div>${Array.from({length:12},(_,k)=>`<i style="left:${5+k*2}%;top:${20+k*17%65}%;animation-delay:-${k*.47}s"></i>`).join("")}</div>`
let big=false,moves=0,found=0,first=null,locked=false
const seen=new Set,confused=new Set
const setup=()=>{bindHud()
const z=root.querySelector("[data-zoom]")
const sync=()=>{root.querySelector(".pr").classList.toggle("pr-large",big)
z.textContent=T("ع","A")+(big?"−":"+")
z.setAttribute("aria-pressed",String(big))}
z.onclick=()=>{big=!big
sync()}
sync()}
root.innerHTML=`<section class="pr">${header()}${banner}\n      <div class="pr-stats"><span>${T("اللآلئ","Pearls")} <b dir="ltr"><span data-found>0</span> / ${N}</b></span><div class="pr-string">${"<i></i>".repeat(N)}</div><span>${T("المحاولات","Moves")} <b data-moves>0</b></span></div>\n      <div class="pr-msg" role="status"></div>\n      <div class="pr-board" style="--cols:${Math.ceil(N/2)}">${[0,1].map(side=>`<div class="pr-set s${side}">${cards.map((c,k)=>c.side!==side?"":`<button type="button" class="pr-card" data-k="${k}" aria-label="${labels[side]} ${k+1}"><span class="pr-back"><b>${k+1}</b>${mark(side)}</span><span class="pr-face${/[\p{L}\p{N}]/u.test(c.text)?"":" pic"}"><span dir="auto">${c.icon||""} ${esc(digits(c.text))}</span></span></button>`).join("")}</div>`).join("")}</div></section>`
setup()
const board=root.querySelector(".pr-board"),buttons=[...board.querySelectorAll("button")],msg=root.querySelector(".pr-msg")
const intro=T("افتح مفتاحًا، ثم ابحث عن الصدفة المطابقة.","Choose a key, then find its matching shell.")
msg.textContent=intro
const flip=(k,show)=>{const b=buttons[k],c=cards[k]
b.classList.toggle("shown",show)
b.setAttribute("aria-label",labels[c.side]+" "+(k+1)+(show?" "+digits(c.text||b.innerText):""))}
const end=()=>{if(!root.contains(board))return
const extra=moves-N,stars=extra<=1?3:extra<=N?2:1,score=Math.max(1,N-Math.floor(extra/2))
finish("memory",score,N,{title,stars,big:`<bdi dir="${en?"ltr":"rtl"}">${T(`${N} لآلئ في ${moves} ${moves>10?"محاولة":"محاولات"}`,`${N} pearls in ${moves} moves`)}</bdi>`,sub:T("اكتمل عقد اللؤلؤ!","Your pearl necklace is complete!"),report:[...confused],rq:chosen.filter(p=>confused.has(p.a)).map(p=>snapQ(pairQ(P,p,"ab",3,T))).filter(Boolean)})
const result=root.querySelector(".arc-end")
root.innerHTML=`<section class="pr">${header()}${banner}</section>`
root.querySelector(".pr").append(result)
result.querySelector(".arc-medal").remove()
result.querySelector(".arc-acts").insertAdjacentHTML("beforebegin",`<div class="pr-list">${chosen.map(p=>`<div><b>${esc(digits(p.a))}</b> ${p.icon||""} ${esc(digits(p.b))}</div>`).join("")}</div>`)
const pts=result.querySelector(".arc-pts")
new MutationObserver(()=>{const w=document.createTreeWalker(pts,NodeFilter.SHOW_TEXT)
while(w.nextNode()){const t=w.currentNode
if(digits(t.data)!==t.data)t.data=digits(t.data)}}).observe(pts,{childList:true,subtree:true,characterData:true})
setup()}
const saved=draft?.data
if(saved?.paired){moves=saved.moves
for(const k of saved.seen)seen.add(k)
for(const id of saved.confused)confused.add(chosen[id].a)
for(const k of saved.paired){flip(k,true)
buttons[k].disabled=true
buttons[k].classList.add("paired")}found=saved.paired.length/2
root.querySelector("[data-found]").textContent=found
root.querySelector("[data-moves]").textContent=moves;[...root.querySelectorAll(".pr-string i")].slice(0,found).forEach(el=>el.classList.add("won"))
if(found===N)return end()}buttons.forEach((b,k)=>b.onclick=()=>{if(locked||b.disabled||k===first)return
const c=cards[k]
if(first!==null&&cards[first].side===c.side){msg.textContent=c.side?T("اختر مفتاحًا من الجهة الأخرى","Pick a key"):T("اختر صدفة من الجهة الأخرى","Pick a shell")
return}flip(k,true)
SND.p("flip")
if(first===null){first=k
msg.textContent=(c.side?T("ابحث عن الكلمة","Find the word"):T("ابحث عن البطاقة المطابقة","Find its match"))+"  ·  "+digits(c.text||"")
return}const x=first,y=k
first=null
locked=true
root.querySelector("[data-moves]").textContent=++moves
const prev=seen.has(x)&&seen.has(y)
seen.add(x)
seen.add(y)
const hit=cards[x].id===c.id
if(!hit&&prev)confused.add(chosen[c.side?cards[x].id:c.id].a)
if(hit){const bead=root.querySelectorAll(".pr-string i")[found]
root.querySelector("[data-found]").textContent=++found
msg.textContent=found===N?T("اكتمل عقد اللؤلؤ!","Necklace complete!"):T("أحسنت! أضفت لؤلؤة إلى العقد.","Matched! A pearl for your necklace.")
for(const j of[x,y]){buttons[j].disabled=true
buttons[j].classList.add("paired")}const a=b.getBoundingClientRect(),d=bead.getBoundingClientRect()
bead.classList.add("won")
if(!reduced()&&bead.animate)bead.animate([{transform:`translate(${a.left+a.width/2-d.left}px,${a.top-d.top}px) scale(1.7)`},{transform:"translate(0,0) scale(1)"}],{duration:630,easing:"ease-out"})
SND.p(found===N?"prWin":"prPearl")
locked=false
if(found===N)setTimeout(end,1500)}else{msg.textContent=T("تذكّر مكان البطاقتين وجرّب مجددًا.","Remember these cards and try again.")
SND.p("no")
setTimeout(()=>{if(!root.contains(board))return
flip(x,false)
flip(y,false)
locked=false
msg.textContent=intro},1450)}checkpoint({moves,seen:[...seen],confused:chosen.flatMap((p,id)=>confused.has(p.a)?[id]:[]),paired:[...buttons].flatMap((button,k)=>button.disabled?[k]:[])})})}function tower(){const qs=interleave(bank(pool(),T,senior&&scope==="unit"?null:focus.id).slice(0,10)),n=qs.length
const missed=[],step=Math.min(48,210/n)
let built=0,i=0,right=0,streak=0,pts=0,reviewing=false
const course=(sourceY,sourceHeight,width,height,offset=0)=>`<svg x="${-width/2}" y="${offset}" width="${width}" height="${height}" viewBox="0 ${sourceY} 1024 ${sourceHeight}" overflow="hidden" preserveAspectRatio="none"><image width="1024" height="1536" href="/art/games/fort.webp" preserveAspectRatio="none"/></svg>`
const scene=`<svg viewBox="0 0 600 480" aria-hidden="true" class="kt-art">\n        <image href="/art/games/dunes.webp" width="600" height="480" preserveAspectRatio="none"/>\n        <g fill="#0B3155">\n          ${Array.from({length:10},(_,k)=>`<ellipse cx="${316+k*4}" cy="413" rx="${93+k*6}" ry="${4+k}" opacity="${.16-k*.015}"/>`).join("")}\n        </g>\n        <g transform="translate(300 331)">${course(1115,421,267,85)}</g>\n        <g data-levels></g>\n        <g data-roof transform="translate(300 331)">\n          <g class="kt-flag">\n            <path stroke="#0D4884" stroke-width="3" d="M0 -24V-102"/><circle cy="-102" r="3" fill="#B1D9F6"/>\n            <g class="kt-cloth">\n              <path fill="#00834b" d="M1 -99c23 -10 48 10 74 0v13c-26 10 -51 -10 -74 0Z"/>\n              <path fill="#fff" d="M1 -87c23 -10 48 10 74 0v13c-26 10 -51 -10 -74 0Z"/>\n              <path fill="#111820" d="M1 -75c23 -10 48 10 74 0v13c-26 10 -51 -10 -74 0Z"/>\n              <path fill="#df2032" d="M1 -99q8 -3 19 -2v37q-11 -1 -19 2Z"/>\n            </g>\n          </g>\n          ${course(0,170,286,45,-43)}\n        </g></svg>`
root.innerHTML=hud(T("برج المعرفة","Knowledge tower"),`<span class="arc-pill">★ <b data-pts>0</b></span>`)+`<div class="kt-game"><div class="kt-view">${scene}\n          <strong class="kt-count">${T("الطوابق","Floors")} <bdi data-h>0 / ${n}</bdi></strong>\n          <div class="kt-note" aria-live="polite"></div></div><div class="kt-panel"></div></div>`
let large=false
function brandTower(){const bar=root.querySelector(".arc-hud")
bar.classList.add("kt-bar")
const logo=document.createElement("img")
logo.src="/art/brand/hiraa-lockup-light.svg"
logo.className="kt-logo"
logo.alt=T("حراء","Hiraa")
logo.width=106
logo.height=42
bar.prepend(logo)
const zoom=document.createElement("button")
zoom.type="button"
zoom.className="kt-zoom"
const sync=()=>{zoom.setAttribute("aria-pressed",String(large))
zoom.setAttribute("aria-label",T("تكبير الخط","Large text"))
zoom.title=large?T("الحجم العادي","Normal size"):T("تكبير الخط","Large text")
zoom.textContent=large?T("أ −","A−"):T("أ +","A+")
bar.setAttribute("data-large",String(large))}
zoom.onclick=()=>{large=!large
sync()}
sync()
bar.appendChild(zoom)}bindHud()
brandTower()
const view=root.querySelector(".kt-view"),panel=root.querySelector(".kt-panel")
const lights=()=>[0,1,2].map(k=>k<streak?'<i class="lit"></i>':"<i></i>").join("")
const note=view.querySelector(".kt-note"),roof=view.querySelector("[data-roof]")
const update=()=>{view.querySelector("[data-h]").textContent=built+" / "+n
if(!reviewing){root.querySelector("[data-pts]").textContent=pts
const meter=panel.querySelector(".kt-lights")
if(meter)meter.innerHTML=lights()}note.textContent=reviewing?built===n?T("أكملت البرج بالتدريب!","Completed through practice!"):T("أكمل الطوابق الناقصة بلا نقاط","Restore missing floors • no points"):right===n?T("اكتمل البرج!","Tower complete!"):!built?T("أجب لتبني أول طابق","Answer to build the first floor"):streak>=3?T("المضاعفة مستمرة ×2","Double lanterns active"):streak===2?T("إجابة صحيحة أخرى تضاعف القناديل","One more for double lanterns"):T("3 إجابات صحيحة متتالية تضاعف القناديل","3 in a row unlock double lanterns")}
function build(gold,restoring=false){const y=331-built*step
const floor=document.createElementNS("http://www.w3.org/2000/svg","g")
const row=(built-1)%6
floor.setAttribute("transform",`translate(300 ${y})`)
floor.innerHTML=course(969-row*160,161,272+row*2,step+1)+(gold?`<svg x="-12" y="0" width="24" height="${step}" viewBox="-45 0 90 160" preserveAspectRatio="none">\n            <path fill="#C9E5FA" d="M-24 129V69Q0 31 24 69V129Z"/>\n            <path stroke="#1B6DBF" stroke-width="4" d="M0 54V129M-24 87H24"/></svg>`:"")
view.querySelector("[data-levels]").appendChild(floor)
roof.setAttribute("transform",`translate(300 ${y})`)
if(built===n)view.classList.add("kt-complete")
if(restoring||reduced()||!floor.animate)return
const at=h=>`translate(300px,${h}px)`
roof.animate([{transform:at(y+step)},{transform:at(y-9),offset:.47},{transform:at(y),offset:.76},{transform:at(y-2),offset:.86},{transform:at(y)}],{duration:720,easing:"ease-in-out"})
floor.animate([{opacity:0,transform:at(y+step)+" scaleY(0)"},{opacity:1,transform:at(y-3)+" scaleY(1.05)"},{opacity:1,transform:at(y)}],{duration:500,easing:"ease-out"})
const count=built===n?34:gold?16:8
for(let k=0;k<count;k++){const spark=document.createElementNS("http://www.w3.org/2000/svg","circle")
spark.setAttribute("cx",300+(k%2?80:-80))
spark.setAttribute("cy",y+step*.5)
spark.setAttribute("r",1+k%4)
spark.setAttribute("fill",built===n?["#00834b","#fff","#df2032","#102a4c"][k%4]:gold?"#8CC4F2":"#fff")
spark.setAttribute("opacity","0")
view.querySelector(".kt-art").appendChild(spark)
const dx=(k%2?1:-1)*(18+Math.random()*95),dy=10+Math.random()*(gold?90:30)
const flight=spark.animate([{opacity:0,transform:"translate(0,0)"},{opacity:1,offset:.16},{opacity:.95,transform:`translate(${dx*.6}px,${-dy}px)`,offset:.43},{opacity:0,transform:`translate(${dx}px,${dy*.8}px)`}],{delay:400+k*8,duration:620+Math.random()*400,easing:"ease-out"})
flight.onfinish=()=>spark.remove()}}function end(){finish("tower",right,n,{title:T("برج المعرفة","Knowledge tower"),medal:right===n?"🏰":"★",sub:T(`ارتفاع برجك ${right} من ${n} · ${pts} قنديل`,`Tower height: ${right} of ${n} · ${pts} lanterns`),missed})
brandTower()
if(!missed.length){const medal=root.querySelector(".arc-medal")
medal.innerHTML=scene
medal.classList.add("kt-complete","kt-souvenir")
medal.querySelector("[data-levels]").innerHTML=view.querySelector("[data-levels]").innerHTML
medal.querySelector("[data-roof]").setAttribute("transform",`translate(300 ${331-built*step})`)
return}const retry=document.createElement("button")
retry.type="button"
retry.className="arc-btn"
retry.textContent=T("تدرّب على أخطائك بلا نقاط","Practise missed questions • no points")
retry.onclick=()=>{reviewing=true
i=0
root.innerHTML=hud(T("مراجعة البرج","Tower practice"))
root.appendChild(view.parentElement)
bindHud()
brandTower()
update()
draw()}
root.querySelector(".arc-acts").prepend(retry)}function draw(){const list=reviewing?missed:qs,q=list[i],last=i===list.length-1
panel.innerHTML=`<div class="kt-label"><span>${reviewing?T("تدريب","Practice"):scope==="lesson"?T("هذا الدرس","This lesson"):T("الوحدة كلّها","Whole unit")}</span>${reviewing?"":`<span class="kt-lights" aria-hidden="true">${lights()}</span>`}<span>${T("سؤال","Question")} <bdi>${i+1} / ${list.length}</bdi></span></div><progress max="${list.length}" value="${i+1}" aria-label="${T("السؤال","Question")}"></progress>`+qHtml(q)
const heading=panel.querySelector(".arc-prompt")
heading.tabIndex=-1
if(i||reviewing)heading.focus()
bindQ(panel,q,ok=>{if(!reviewing){if(ok){right++
streak++
const gold=streak>=3,add=gold?200:100
pts+=add
built++
build(gold)
SND.p("drop")
setTimeout(()=>{if(panel.isConnected)SND.p("coin")},480)
const bonus=document.createElement("b")
bonus.dir="ltr"
bonus.textContent="+"+add+" ★"
panel.querySelector(".arc-fb").prepend(bonus)}else{streak=0
missed.push(q)
SND.p("no")}results.push(!!ok)
checkpoint({results})
update()}else{if(ok){built++
build(false)
update()}SND.p(ok?"coin":"no")}const label=last?reviewing?T("إنهاء التدريب","Finish practice"):T("النتيجة","Results"):T("التالي","Next")
nextBtn(panel,label,()=>{if(!panel.isConnected||!root.contains(panel))return
if(!last){i++
draw()}else if(reviewing){panel.innerHTML=`<div class="kt-summary"><h3>${built===n?T("اكتمل برجك!","Your tower is complete!"):T("انتهى التدريب","Practice complete")}</h3>\n                <p>${T("الطوابق التي أضفتها بالتدريب","Floors restored in practice")} <bdi>${built-right} / ${missed.length}</bdi></p>\n                <p>${T("نتيجتك الأولى محفوظة دون تغيير.","Your original result is unchanged.")}</p>\n                <button class="arc-btn" type="button" data-new>${T("جولة جديدة","New round")}</button></div>`
panel.querySelector("[data-new]").onclick=()=>run("tower")
panel.querySelector("[data-new]").focus()}else end()},0)})}const results=draft?.data.results||[]
for(const ok of results){if(ok){right++
built++
streak++
pts+=streak>=3?200:100
build(streak>=3,true)}else{missed.push(qs[i])
streak=0}i++}update()
if(i===n)end()
else draw()}function ladder(){const B=bank(pool(),T,senior&&scope==="unit"?null:focus.id),P=pool()
const hard=shuffle(P.pairs).map(p=>pairQ(P,p,drawRandom()<.6?"ba":"ab",4,T)).filter(Boolean)
const byD={1:shuffle(B.filter(q=>q.diff===1)),2:shuffle(B.filter(q=>q.diff===2)),3:shuffle(B.filter(q=>q.diff===3).concat(hard))}
const used=new Set,take=d=>{for(const k of[d,d===1?2:d-1,d===3?2:3,1,2,3]){const L=byD[k]
while(L&&L.length){const q=L.shift()
if(!used.has(q.key)){used.add(q.key)
return q}}}return null}
const plan=[1,1,2,2,2,3,3,3,3,3],rungs=[]
for(const d of plan){const q=take(d)
if(!q)break
rungs.push(q)}const n=rungs.length
let i=0
const life={cut:true,swap:true,second:true}
let secondArmed=false
const missed=[]
const aids=draft?.data.aids||{}
function saveClimb(index,failed=false){checkpoint({index,aids,failed})}i=draft?.data.index||0
if(aids.swap!=null){const replacement=take(rungs[aids.swap].diff)
if(replacement)rungs[aids.swap]=replacement
life.swap=false}life.cut=aids.cut==null
life.second=aids.second==null
const title=senior?T("تحدّي القمّة","Summit challenge"):T("قمّة المعرفة","Knowledge Summit")
const digits=s=>s.replace(/[٠-٩۰-۹]/g,c=>String(c.charCodeAt(0)&15))
const brand=()=>{const bar=root.querySelector(".arc-hud")
bar.classList.add("pk-head")
bar.insertAdjacentHTML("afterbegin",'<img width="104" height="44" alt="حراء" src="/art/brand/hiraa-lockup-light.svg">')
const zoom=document.createElement("button")
zoom.type="button"
zoom.title=T("تكبير الخط","Large text")
const sync=()=>{bar.classList.toggle("pk-large",large)
zoom.textContent=T("أ","A")+(large?"−":"+")
zoom.setAttribute("aria-pressed",String(large))}
zoom.onclick=()=>{large=!large
sync()}
sync()
bar.append(zoom)}
let large=false
const trail=[[112,446],[169,401],[228,379],[187,334],[241,300],[309,276],[363,237],[295,216],[245,180],[306,154],[335,117]]
const points=Array.from({length:n+1},(_,k)=>trail[Math.round(k*10/n)])
const line=trail.map(p=>p.join(",")).join(" ")
root.innerHTML=hud(title)+`\n      <section class="pk-stage">\n       <div class="pk-mountain ${senior?"pk-jais":""}">\n        ${senior?'<b class="pk-percent" dir="ltr"></b>':""}\n        <svg viewBox="0 0 600 600" aria-hidden="true" class="pk-map">\n         <g class="pk-birds" fill="#173246"><path d="M0 0q9 -2 15 5q6 -8 17 -6q-10 1 -17 10Q10 2 0 0M36 16q7 -1 10 3q6 -5 12 -4q-7 2 -12 8q-5 -6 -10 -7"/></g>\n         <polyline points="${line}" stroke="#192d37" opacity=".6" stroke-width="7" fill="none"/>\n         <polyline points="${line}" stroke="white" stroke-width="3" stroke-linecap="round" stroke-dasharray="3 9" fill="none"/>\n         <polyline class="pk-rope" stroke="#B3D9F6" stroke-width="5" stroke-linejoin="round" fill="none"/>\n         ${points.map(([x,y],k)=>`<circle cx="${x}" cy="${y}" r="${k===Math.ceil(n/2)?10:7}" stroke="white" stroke-width="3" fill="#14374a"/>`).join("")}\n         <path stroke="#fff" stroke-width="3" d="M351 117V44"/>\n         <g class="pk-flag"><path d="M352 46h57v36h-57z" fill="#fff"/><path fill="#00834b" d="M352 46h57v12h-57z"/><path d="M352 70h57v12h-57z"/><path fill="#eb2336" d="M352 46h14v36h-14z"/></g>\n         <g class="pk-hiker">\n          <ellipse rx="19" ry="6" fill="#152835" opacity=".65"/>\n          <g stroke-linecap="round" stroke-linejoin="round">\n           ${[0,1].map(side=>`<g class="pk-leg">\n            <path fill="none" stroke="#171a23" stroke-width="13"/>\n            <path fill="none" stroke="${side?"#433f41":"#292931"}" stroke-width="10"/>\n            <g><path d="M-6 -5L-5 -12H4L6 -7L12 -5V-1H-6Z" fill="#49382e" stroke="#161519" stroke-width="2"/>\n            <path d="M-6 -1H11" stroke="#cc974c" stroke-width="2"/><path d="M0 -9L4 -10M2 -6L6 -7" stroke="#b39572"/></g>\n           </g>`).join("")}\n          </g>\n          <g class="pk-body"><svg class="pk-atlas" x="-26" y="-48" width="60" height="45" viewBox="65 0 150 112.5" overflow="hidden"><image width="768" height="768" href="/art/games/climber.webp"/></svg></g>\n         </g>\n        </svg>\n        <div class="pk-meta"><span>${senior?T("جبل جيس","Jebel Jais"):T("جبال الحجر","Hajar Mountains")}</span><b aria-live="polite"></b></div>\n       </div>\n       <div class="arc-qbox"></div>\n      </section>`
bindHud()
brand()
const qbox=root.querySelector(".arc-qbox"),map=root.querySelector(".pk-map"),hero=map.querySelector(".pk-hiker")
const route=trail
const body=hero.querySelector(".pk-body"),legs=hero.querySelectorAll(".pk-leg")
const rope=map.querySelector(".pk-rope")
const ease=t=>t*t*(3-2*t)
function stride(segment,t){const[ax,ay]=route[segment],[bx,by]=route[segment+1]
const dir=Math.sign(bx-ax),phase=t*4,travel=ease(t)
const x=ax+(bx-ax)*travel,y=ay+(by-ay)*travel
const rest=ease(Math.max(0,1-Math.min(t,1-t)*5))
const hip=-41-2*Math.sin(Math.PI*phase)**2-9*rest
hero.style.transform=`translate(${x}px,${y}px)`
body.setAttribute("transform",`translate(0 ${hip}) scale(${dir} 1)`)
legs.forEach((leg,side)=>{const k=phase>=side+2?side+2:side
const u=ease(Math.max(0,Math.min(1,phase-k)))
const lift=Math.sin(Math.PI*u)
const start=Math.max(0,(k-1)/3),end=Math.min(1,(k+1)/3)
const f=start+(end-start)*u
const fx=ax+(bx-ax)*f-x+(side?5:-5)
const fy=ay+(by-ay)*f-y-10*lift
const dy=fy-8-hip,length=Math.hypot(fx,dy)
const bend=dir*Math.sqrt(Math.max(0,24*24-length*length/4))/Math.max(1,length)
const kneeX=fx/2+dy*bend,kneeY=hip+dy/2-fx*bend
const line=`M0 ${hip} L${kneeX} ${kneeY} L${fx} ${fy-8}`
leg.children[0].setAttribute("d",line)
leg.children[1].setAttribute("d",line)
leg.children[2].setAttribute("transform",`translate(${fx} ${fy}) scale(${dir} 1) rotate(${-14*lift})`)})
rope.setAttribute("points",route.slice(0,segment+1).concat([[x,y]]).map(p=>p.join(",")).join(" "))}function arrive(){map.querySelectorAll(":scope > circle").forEach((c,k)=>{c.setAttribute("fill",k<=i?"#9ECEF4":"#14374a")
c.classList.toggle("pk-target",senior&&k===i+1)})
map.classList.toggle("pk-won",i===n)
root.querySelector(".pk-meta b").textContent=(i===n?T("بلغت القمّة","Summit reached"):i===Math.ceil(n/2)?T("منتصف الطريق","Halfway"):T("محطات مكتملة","Completed"))+"  "+String.fromCharCode(8294)+i+" / "+n+String.fromCharCode(8297)
if(senior){const progress=root.querySelector(".pk-percent")
progress.textContent=Math.round(i/n*100)+"%"
progress.style.setProperty("--portion",i/n*360+"deg")}}function paintLad(){const stop=trail.indexOf(points[i])
stride(stop?stop-1:0,stop?1:0)
arrive()}function climb(done){const from=trail.indexOf(points[i-1]),to=trail.indexOf(points[i])
if(reduced()){paintLad()
done()
return}const start=performance.now(),duration=(to-from)*1200
let lastStep=0
function animate(now){if(!root.contains(qbox)||!qbox.isConnected)return
const u=Math.min(1,Math.max(0,(now-start)/duration))
if(u===1){SND.p("gravel")
paintLad()
done()
return}const at=from+(to-from)*u,segment=Math.floor(at)
stride(segment,at-segment)
const step=Math.floor((at-from)*4)
if(step!==lastStep){SND.p("gravel")
lastStep=step}requestAnimationFrame(animate)}requestAnimationFrame(animate)}const zone=k=>senior?k===n-1?T("القمة","Summit"):k<n/2?T("السفح","Foothills"):T("الحافة","Ridge"):k<3?T("تمهيد","Warm-up"):k<7?T("تحدٍّ","Challenge"):T("القمّة","Summit")
const draw=()=>{paintLad()
const q=rungs[i]
secondArmed=false
qbox.innerHTML=`<div class="arc-life">\n            <button type="button" data-l="cut" ${life.cut&&q.type==="mcq"&&q.options.length>2?"":"disabled"} title="${T("يحذف خاطئين","Removes wrong options")}">✂️ <span>${T("حذف","50 : 50")}</span></button>\n            <button type="button" data-l="swap" ${life.swap&&Object.values(byD).some(list=>list.some(candidate=>!used.has(candidate.key)))?"":"disabled"} title="${T("سؤال آخر بالصعوبة نفسها","Another question")}">🔄 <span>${T("سؤال بديل","Swap")}</span></button>\n            <button type="button" data-l="second" ${life.second?"":"disabled"} title="${T("إن أخطأت تحاول مرّة أخرى","Retry if wrong")}">🛟 <span>${T("فرصة ثانية","Second chance")}</span></button></div>\n          <p class="arc-zone">${T("المحطة","Stop")} <b>${i+1}</b> ${T("من","of")} ${n} · ${zone(i)}</p>`+digits(qHtml(q))
qbox.querySelector('[data-l="cut"]').onclick=e=>{life.cut=false
aids.cut=i
e.currentTarget.disabled=true
SND.p("tick")
const wrong=shuffle([...qbox.querySelectorAll("[data-i]")].filter(b=>!q.options[Number(b.dataset.i)].ok))
wrong.slice(0,q.options.length>3?2:1).forEach(b=>{b.disabled=true
b.classList.add("gone")})
aids.hidden=[...qbox.querySelectorAll(".gone")].map(x=>x.dataset.i)
saveClimb(i)}
qbox.querySelector('[data-l="swap"]').onclick=()=>{const d=q.diff,nq=take(d)
if(!nq)return
life.swap=false
aids.swap=i
aids.hidden=[]
aids.armed=false
saveClimb(i)
rungs[i]=nq
SND.p("flip")
draw()}
qbox.querySelector('[data-l="second"]').onclick=e=>{life.second=false
secondArmed=true
aids.second=i
aids.armed=true
saveClimb(i)
e.currentTarget.disabled=true
e.currentTarget.classList.add("armed")
SND.p("tick")}
if(aids.cut===i)for(const button of qbox.querySelectorAll("[data-i]")){if(aids.hidden?.includes(button.dataset.i)){button.disabled=true
button.classList.add("gone")}}if(aids.second===i&&aids.armed){secondArmed=true
qbox.querySelector('[data-l="second"]').classList.add("armed")}bindQ(qbox,q,ok=>{saveClimb(ok?i+1:i,!ok)
qbox.querySelectorAll("[data-l]").forEach(b=>{b.disabled=true})
const solution=qbox.querySelector(".arc-fb span")
if(solution)solution.textContent=digits(solution.textContent)
if(ok){i++
climb(()=>{SND.p(senior?i===n?"stamp":"tick":i===n?"summit":"ascent")
nextBtn(qbox,senior?i===n?T("نتيجة الرحلة","Expedition result"):T("المحطة التالية ←","Next stop →"):i<n?T("اصعد ←","Climb →"):T("القمّة! ←","Summit! →"),()=>i<n?draw():end(true),i===n?2200:1400)})}else{missed.push(q)
SND.p("no")
nextBtn(qbox,T("النتيجة ←","Result →"),()=>end(false),0)}},{second:()=>{if(!secondArmed)return false
secondArmed=false
aids.armed=false
saveClimb(i)
return true}})}
const end=top=>{const scene=root.querySelector(".pk-mountain")
finish("ladder",i,n,{title,stars:top?3:i>=n*.6?2:i>0?1:0,medal:top?"🏆":"🪜",big:`${i} / ${n}`,sub:top?T("بلغت القمّة! ما شاء الله","You reached the summit!"):T(`أنجزت ${i} من ${n}. حاول أن تبلغ القمّة في الجولة القادمة.`,`You climbed ${i} rungs. Aim for the top next time.`),missed})
brand()
root.querySelector(".arc-medal").replaceChildren(scene)
root.querySelector(".arc-big").dir="ltr"
const normalize=el=>{const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT)
while(w.nextNode()){const t=w.currentNode
if(t.data!==digits(t.data))t.data=digits(t.data)}}
const endBox=root.querySelector(".arc-end")
normalize(endBox)
new MutationObserver(()=>normalize(endBox)).observe(endBox.querySelector(".arc-pts"),{childList:true,subtree:true,characterData:true})
if(senior&&!top){const resume=document.createElement("button"),stop=i
resume.type="button"
resume.className="arc-btn"
resume.dataset.practice=""
resume.textContent=T("أكمل الصعود للتدريب","Continue in practice")
endBox.querySelector(".arc-acts").prepend(resume)
endBox.querySelector(".arc-review").open=false
resume.onclick=()=>{const stage=qbox.parentElement
stage.prepend(scene)
endBox.replaceWith(stage)
const restore=()=>{i=stop
paintLad()
endBox.querySelector(".arc-medal").replaceChildren(scene)
stage.replaceWith(endBox)
resume.focus()}
const practice=()=>{const q=rungs[i]
qbox.innerHTML='<p class="arc-zone" tabindex="-1">'+T("تدريب بلا نقاط","Unscored practice")+" · "+(i+1)+" / "+n+"</p>"+digits(qHtml(q))
const back=document.createElement("button")
back.type="button"
back.className="arc-btn"
back.dataset.result=""
back.textContent=T("العودة للنتيجة","Back to result")
back.onclick=restore
qbox.append(back)
qbox.querySelector(".arc-zone").focus()
bindQ(qbox,q,ok=>{normalize(qbox)
if(!ok){SND.p("no")
nextBtn(qbox,T("حاول مجددًا","Try again"),practice,0)
return}back.disabled=true
i++
climb(()=>{SND.p(i===n?"stamp":"tick")
if(i===n){qbox.querySelector(".arc-fb").textContent=T("بلغت القمّة بالتدريب! نتيجتك الأصلية محفوظة.","Practice complete! Your original score is unchanged.")
back.disabled=false
back.focus()}else{back.disabled=false
nextBtn(qbox,T("المحطة التالية","Next stop"),practice,0)}})})}
practice()}}}
if(draft?.data.failed||i===n){if(i<n)missed.push(rungs[i])
paintLad()
end(i===n)}else draw()}let timer=null
const stopTimer=()=>{if(timer){clearInterval(timer)
timer=null}}
const bestKey=m=>`hiraArcBest:${cfg.playerId||"guest"}:${focus.id}:${m}`
function best(m){try{return Number(localStorage.getItem(bestKey(m)))||0}catch(e){return 0}}function setBest(m,v){try{localStorage.setItem(bestKey(m),String(v))}catch(e){}}const isAr=t=>/[؀-ۿ]/.test(t)
const byFocus=list=>senior&&scope==="unit"?shuffle(list):shuffle(list).sort((a,b)=>(b.lid===focus.id)-(a.lid===focus.id))
function blitzBank(){const P=pool(),out=P.tf.map(t=>({text:t.text,answer:t.answer,lid:t.lid}))
P.pairs.forEach(p=>{const truth=drawRandom()<.5,kd=kindOf(p)
const other=shuffle(P.pairs.filter(o=>o!==p&&kindOf(o)===kd&&labelKey(o)!==labelKey(p)))[0]
const show=x=>x.b?`«${p.a}» ${T("معناها","means")}: ${x.b}`:`«${p.a}» ${x.icon}`
if(truth||!other)out.push({text:show(p),answer:true,lid:p.lid})
else out.push({text:show(other),answer:false,fix:show(p),lid:p.lid})})
return shuffle(out)}function blitz(){stopTimer()
const title=T("سباق الهجن","Camel Race")
const digits=s=>String(s).replace(/[٠-٩۰-۹]/g,c=>String(c.charCodeAt(0)&15))
let large=false
if(!raceOk(pool()))return menu()
const camel=player=>`<div aria-hidden="true" class="rc-runner ${player?"rc-me":"rc-other"}"><span class="rc-stride"></span><b>${player?1:2}</b></div>`
const track=`<div class="rc-track"><div class="rc-finish"></div>${camel(false)}${camel(true)}<div class="rc-tags"><b>${T("أنت","You")} · 1</b><b>${T("المنافس","Rival")} · 2</b></div></div>`
function setup(){const bar=root.querySelector(".arc-hud")
bar.classList.add("rc-header")
bar.insertAdjacentHTML("afterbegin",'<img alt="حراء" src="/art/brand/hiraa-lockup-light.svg">')
const zoom=document.createElement("button")
zoom.type="button"
zoom.title=T("تكبير الخط","Large text")
const sync=()=>{bar.classList.toggle("rc-large",large)
zoom.setAttribute("aria-pressed",String(large))
zoom.textContent=T("أ","A")+(large?"−":"+")}
zoom.onclick=()=>{large=!large
sync()}
bar.append(zoom)
sync()
bar.querySelector(".arc-back").addEventListener("click",stopTimer)}root.innerHTML=hud(title)+track+`<div class="rc-panel">\n      <h3>${scope==="unit"?T("هل تسبق منافسك؟ · الوحدة كلّها","Can you beat your rival? · Whole unit"):T("هل تسبق منافسك؟ · هذا الدرس فقط","Can you beat your rival? · This lesson only")}</h3>\n      <p>${T("اجمع أكثر من 10 نقاط للفوز. كل إجابة صحيحة تضيف نقطة، والخطأ يخصم نقطة.","Beat 10 points to win. Each right answer adds a point, each mistake costs one.")}</p>\n      ${best("blitz")?`<strong>${T("أفضل نتيجة","Personal best")} · ${best("blitz")}</strong>`:""}\n      <div class="rc-actions"><button type="button" data-go="60">${T("انطلق  ·  60 ثانية","Race  ·  60 seconds")}</button><button type="button" data-go="0">${T("بلا مؤقّت  ·  20 عبارة","Untimed  ·  20 statements")}</button></div></div>`
bindHud()
setup()
root.querySelectorAll("[data-go]").forEach(b=>b.onclick=()=>{SND.p("tick")
play(Number(b.dataset.go))})
if([0,60].includes(draft?.data.secs))play(draft.data.secs)
function play(secs){const t0=draft?.data.t0??Date.now(),attempts=draft?.data.attempts||[]
let seed=draft?.seed
function deck(){if(seed==null)return blitzBank()
const previous=drawRandom
drawRandom=()=>(seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296
try{return blitzBank()}finally{drawRandom=previous}}let bankQ=deck(),k=0,right=0,wrong=0,streak=0,left=secs,done=false
const missed=[]
root.innerHTML=hud(title)+track+`<div class="rc-status"><span>${T("النقاط","Points")} <b data-net>0</b></span><span>✓ <b data-r>0</b></span><span>✗ <b data-w>0</b></span><span class="arc-flame" hidden>🔥 <b data-st>0</b></span><span data-feedback aria-live="polite"></span></div>\n          <div class="arc-clock" ${secs?"":"hidden"}><i style="--p:100%"></i><b data-t>${secs}</b></div>\n          <div class="arc-q arc-bq"><p class="arc-kind" data-n></p><p class="arc-prompt" dir="auto" data-s></p>\n          <div class="arc-opts tf"><button class="arc-opt" type="button" data-v="1"><i>✓</i> ${T("صح","True")}</button><button class="arc-opt" type="button" data-v="0"><i>✗</i> ${T("خطأ","False")}</button></div></div>`
bindHud()
const scene=root.querySelector(".rc-track")
setup()
const playerLane=scene.querySelector(".rc-me"),rivalLane=scene.querySelector(".rc-other")
const netLabel=root.querySelector("[data-net]")
let lastNet=-1,lastRivalStep=-1
const strideTimers=new WeakMap
const clearStrides=()=>{[playerLane,rivalLane].forEach(el=>{clearTimeout(strideTimers.get(el))
el.classList.remove("moving","stumble")})}
const strideFor=(el,ms=760)=>{if(reduced())return
clearTimeout(strideTimers.get(el))
el.classList.remove("stumble")
el.classList.add("moving")
strideTimers.set(el,setTimeout(()=>{if(el.isConnected)el.classList.remove("moving")},ms))}
const stumble=el=>{if(reduced())return
clearTimeout(strideTimers.get(el))
el.classList.remove("moving","stumble")
void el.offsetWidth
el.classList.add("stumble")
strideTimers.set(el,setTimeout(()=>{if(el.isConnected)el.classList.remove("stumble")},360))}
const RIVAL_STEPS=16
const update=(animate=false)=>{const net=Math.max(0,right-wrong)
const rawProgress=secs?1-left/secs:(right+wrong)/20
const rivalStep=secs?Math.min(RIVAL_STEPS,Math.floor(rawProgress*RIVAL_STEPS)):right+wrong
const progress=secs?left<=0?1:rivalStep/RIVAL_STEPS:rawProgress
if(net!==lastNet){const grew=lastNet>=0&&net>lastNet,dropped=lastNet>=0&&net<lastNet
const player=net<=10?.84*net/10:.96+.04*Math.min(1,(net-11)/9)
playerLane.style.left=33+64*player+"%"
netLabel.textContent=net
if(animate&&grew)strideFor(playerLane,760)
else if(animate&&dropped)stumble(playerLane)
lastNet=net}if(rivalStep!==lastRivalStep||secs&&left<=0){const stepped=lastRivalStep>=0&&rivalStep>lastRivalStep
rivalLane.style.left=33+64*(.19+.65*progress)+"%"
if(animate&&stepped)strideFor(rivalLane,760)
lastRivalStep=rivalStep}}
update(false)
const card=root.querySelector(".arc-bq"),sEl=root.querySelector("[data-s]"),nEl=root.querySelector("[data-n]")
const show=()=>{if(k>=bankQ.length){bankQ=deck()
k=0}sEl.textContent=digits(bankQ[k].text)
nEl.textContent=secs?`${T("العبارة","Statement")} ${right+wrong+1}`:`${right+wrong+1} / 20`}
const end=()=>{if(done)return
done=true
stopTimer()
clearStrides()
const net=Math.max(0,right-wrong),n=right+wrong,rec=net>best("blitz")
if(rec)setBest("blitz",net)
const max=Math.min(30,Math.max(1,n))
finish("blitz",Math.min(max,net),max,{title,medal:net>10?"🏆":"🏁",stars:n?wrong===0&&right>=10?3:right/n>=.75?2:right>0?1:0:0,big:`${net} ${T("نقطة","pts")}`,sub:(rec&&net?T("رقم قياسيّ جديد! ","New record! "):"")+T(`أجبت عن ${n} عبارة: ${right} صوابًا و${wrong} خطأ.`,`You answered ${n}: ${right} right, ${wrong} wrong.`),missed})
setup()
root.querySelector(".arc-end h3").textContent=net>10?T("فزت بالسباق!","You won!"):net===10?T("تعادل الهجينان!","A tie!"):T("انتهى السباق، حاول من جديد","Race over. Try again!")
const box=root.querySelector(".arc-end")
const fix=()=>{const w=document.createTreeWalker(box,NodeFilter.SHOW_TEXT)
while(w.nextNode()){const t=w.currentNode
if(t.data!==digits(t.data))t.data=digits(t.data)}}
fix()
new MutationObserver(fix).observe(box.querySelector(".arc-pts"),{childList:true,subtree:true,characterData:true})}
function tally(q,ok,sound=false){if(ok){right++
streak++
if(sound)SND.p(streak>=5&&streak%5===0?"combo":"coin")}else{wrong++
streak=0
if(sound)SND.p("no")
const sol=q.answer?T("صحيحة","True"):T("خطأ","False")+(q.fix?` · ${T("الصواب","Correct")}: ${q.fix}`:"")
missed.push({prompt:q.text,solution:sol,rq:QURANIC(q.text)?null:{key:rkey("t",q.text,""),lid:q.lid,q:{t:"tf",p:q.text,a:!!q.answer,s:sol}}})}}for(const ok of attempts){if(k>=bankQ.length){bankQ=deck()
k=0}tally(bankQ[k++],ok)}if(secs){left=Math.max(0,Math.min(secs,secs-(Date.now()-t0)/1e3))
root.querySelector("[data-t]").textContent=Math.ceil(left)
root.querySelector(".arc-clock i").style.setProperty("--p",100*left/secs+"%")}if(secs?left<=0:attempts.length>=20)return end()
checkpoint({secs,t0,attempts})
root.querySelector("[data-r]").textContent=right
root.querySelector("[data-w]").textContent=wrong
root.querySelector(".arc-flame").hidden=streak<3
root.querySelector("[data-st]").textContent=streak
update(false)
root.querySelectorAll(".arc-bq [data-v]").forEach(b=>b.onclick=()=>{if(done)return
if(secs&&Date.now()-t0>=secs*1e3)return end()
const q=bankQ[k],ok=b.dataset.v==="1"===q.answer,prevNet=lastNet
tally(q,ok,true)
attempts.push(ok)
checkpoint({secs,t0,attempts})
card.classList.remove("flash-ok","flash-no")
void card.offsetWidth
card.classList.add(ok?"flash-ok":"flash-no")
root.querySelector("[data-r]").textContent=right
root.querySelector("[data-w]").textContent=wrong
const fl=root.querySelector(".arc-flame")
fl.hidden=streak<3
root.querySelector("[data-st]").textContent=streak
update(true)
if(!ok&&prevNet===0)stumble(playerLane)
root.querySelector("[data-feedback]").textContent=ok?"+1":"−1"
k++
if(!secs&&right+wrong>=20)end()
else show()})
show()
if(secs){const bar=root.querySelector(".arc-clock i"),tEl=root.querySelector("[data-t]")
timer=setInterval(()=>{if(!document.body.contains(bar)){clearStrides()
return stopTimer()}if(document.hidden&&Date.now()-t0<secs*1e3)return
left=Math.max(0,secs-(Date.now()-t0)/1e3)
bar.style.setProperty("--p",100*left/secs+"%")
const seconds=String(Math.ceil(left))
if(tEl.textContent!==seconds)tEl.textContent=seconds
update(true)
if(left<=10)bar.parentElement.classList.add("low")
if(left<=0)end()},200)}}}function sentence(){const P=pool(),rounds=byFocus(P.sents).slice(0,5),n=rounds.length,trap=(cfg.year||0)>=3
let i=0,right=0
const missed=[]
const title=senior?pathTitle:T("قطار المعرفة","Knowledge Express")
const digits=s=>String(s).replace(/[٠-٩۰-۹]/g,c=>String(c.charCodeAt(0)&15))
let large=false
function brand(){const h=root.querySelector(".arc-hud")
h.classList.add("rail-head")
h.insertAdjacentHTML("afterbegin",'<img src="/art/brand/hiraa-lockup-light.svg" alt="حراء">')
const z=document.createElement("button")
z.type="button"
z.title=T("تكبير الخط","Large text")
const sync=()=>{h.classList.toggle("rail-big",large)
z.textContent=T("أ","A")+(large?"−":"+")
z.setAttribute("aria-pressed",String(large))}
z.onclick=()=>{large=!large
sync()}
h.append(z)
sync()}root.innerHTML=hud(title)+'<div class="rail-wrap"></div>'
bindHud()
brand()
const box=root.querySelector(".rail-wrap")
const art=(f,x,y,w,h=w)=>`<image href="/art/games/${f}.webp" x="${x}" y="${y}" width="${w}" height="${h}"/>`
const wheel=(x,y,r,f)=>`<g class="rail-wheel" data-r="${r}">${art(f,x-r,y-r,2*r)}</g>`
const engine=`<svg class="rail-engine" viewBox="0 0 160 92" aria-hidden="true">${wheel(130,81,6.4,"car-wheel")}${wheel(20,81,6.4,"car-wheel")}${art("loco",0,0,160,92)}${[42,69,96].map(x=>wheel(x,75.5,12,"loco-wheel")).join("")}<g class="rail-rod">${art("loco-rod",39,76.5,60,8)}</g></svg>`
const stops=T(["الواحة","النخيل","الوادي","القلعة","الساحل","ميناء الفجيرة"],["Oasis","Palms","Valley","Fort","Coast","Fujairah Port"]).slice(0,n).concat(T("ميناء الفجيرة","Fujairah Port"))
function ride(dir,fb,arrive){const scene=box.querySelector(".rail-scenery"),train=scene.querySelector(".rail-train")
const sign=scene.querySelector(".rail-sign"),progress=scene.querySelector(".rail-progress")
const reverse=dir==="ltr",d=reverse?-1:1
const last=i===n-1
const duration=reduced()?350:senior?last?2300:1350:last?6600:4700
const distance=last?2400:1600
const height=scene.offsetHeight
scene.style.height=height+"px"
scene.style.boxSizing="border-box"
scene.classList.add("rolling")
scene.insertAdjacentHTML("afterbegin",`<div class="jr-world" aria-hidden="true"><div class="jr-sky"></div><div class="jr-sky"></div><div class="jr-sky"></div></div>\n        <div class="jr-lines"></div><div class="jr-rail"></div>\n        <div class="jr-stop"><strong>${stops[i+1]}</strong><div class="jr-roof"></div><div class="jr-house"><i></i><i></i><i></i></div></div>\n        <div class="jr-pole"><i></i></div><div class="jr-pole"><i></i></div>`)
const world=scene.querySelector(".jr-world"),sleeper=scene.querySelector(".jr-rail"),station=scene.querySelector(".jr-stop"),poles=scene.querySelectorAll(".jr-pole"),wheels=train.querySelectorAll(".rail-wheel"),rod=train.querySelector(".rail-rod")
const cars=[...train.querySelectorAll(".rail-car")]
const natural=train.scrollWidth
const width=scene.clientWidth
const scale=Math.min(1,width*.76/natural)
train.style.transformOrigin="bottom left"
const delta=width-natural*scale
const route=box.querySelector(".jr-route b")
fb.innerHTML=`<b class="good">${T("الوجهة","Destination")} · ${stops[i+1]}</b><span dir="auto"></span>`
const output=fb.querySelector("span")
const t0=performance.now()
let beat=0,lastDistance=-1
SND.p("railGo")
function frame(t){if(!root.contains(scene)||!scene.isConnected)return
const u=Math.min(1,Math.max(0,(t-t0)/duration)),p=reduced()?1:u*u*(3-2*u)
const travel=distance*p,ph=travel/100
const start=reverse?delta*.94:delta*.06
train.style.transform=`translateX(${start+d*delta*.88*p}px) scale(${scale})`
world.style.transform=`translateX(${-width*(reverse?1-p:p)}px)`
sleeper.style.backgroundPositionX=-d*travel+"px"
wheels.forEach(w=>w.style.transform="rotate("+travel/w.dataset.r+"rad)")
const turn=travel/12
rod.style.transform=`translate(${-5*Math.sin(turn)}px,${5*(Math.cos(turn)-1)}px)`
cars.forEach(c=>c.style.setProperty("--spin",d*travel/10+"rad"))
station.style.transform=`translateX(${width*(reverse?.21:.79)+d*(1-p)*width*2.6}px) translateX(-50%)`
poles.forEach((el,k)=>el.style.transform=`translateX(${width*(.5+d*(1.15+k*1.13-3.6*p))}px)`)
route.style.width=100*(i+p)/n+"%"
const remaining=Math.ceil((distance-travel)/10)*10
if(remaining!==lastDistance){sign.textContent=remaining?T("المتبقّي "+remaining+" م",remaining+" m left"):stops[i+1]
if(lastDistance<0||!remaining)output.textContent=remaining?T("القطار في الطريق","En route"):""
lastDistance=remaining}if(!reduced()&&Math.floor(ph)>beat){beat=Math.floor(ph)
SND.p("railBeat")}if(p<1){requestAnimationFrame(frame)
return}scene.classList.add("docked")
SND.p("railBell")
progress.querySelectorAll("i")[i].className="past"
fb.innerHTML=`<b class="good">${last?T("وصلنا إلى ميناء الفجيرة!","We reached Fujairah Port!"):T("وصلنا إلى محطة ","Welcome to ")+stops[i+1]}</b>`
nextBtn(box,last?T("عرض النتيجة","Results"):T("الجملة التالية","Next sentence"),arrive,last?0:2400)}requestAnimationFrame(frame)}const results=draft?.data.results||[]
function rememberMiss(s){missed.push({prompt:s.prompt||T("رتّب الجملة","Build the sentence"),solution:s.words.join(" "),rq:{key:rkey("w",s.words.join(" "),""),lid:s.lid,q:{t:"sent",p:s.prompt||"",w:s.words}}})}function endTrain(){finish("sentence",right,n,{title,medal:`<svg class="rail-medal" viewBox="0 0 160 92" width="190" height="109" aria-hidden="true">${engine.slice(engine.indexOf(">")+1)}`,sub:T(`رتّبت ${right} من ${n} جمل.`,`You built ${right} of ${n} sentences.`),missed})
brand()
const result=root.querySelector(".arc-end")
const normalize=()=>{const w=document.createTreeWalker(result,NodeFilter.SHOW_TEXT)
while(w.nextNode()){const t=w.currentNode
if(t.data!==digits(t.data))t.data=digits(t.data)}}
normalize()
new MutationObserver(normalize).observe(result.querySelector(".arc-pts"),{childList:true,subtree:true,characterData:true})}for(const ok of results){if(ok)right++
else rememberMiss(rounds[i])
i++}if(i===n)return endTrain()
function draw(){const s=rounds[i],dir=isAr(s.words.join(" "))?"rtl":"ltr",len=s.words.length
const others=trap?P.sents.filter(o=>o!==s).flatMap(o=>o.words).filter(w=>!s.words.some(a=>digits(a)===digits(w))&&w.length>1):[]
const extraIndex=draft?.data.extraIndex??Math.floor(drawRandom()*others.length)
const extra=others[extraIndex],items=extra?[...s.words,extra]:s.words
const ids=draft?.data.ids||shuffle(items.map((_,j)=>j))
if(ids.every((k,j)=>k===j))ids.reverse()
let order=draft?.data.order||[],hint=!!draft?.data.hint,checked=false
box.innerHTML=`<div class="rail-scenery"><div class="rail-sign">${T("المحطة","Station")} <bdi>${i+1} / ${n}</bdi></div>\n          <div class="rail-progress" aria-hidden="true">${rounds.map((_,j)=>`<i class="${j===i?"here":j<i?"past":""}">${j+1}</i>`).join("")}</div>\n          <div class="rail-train" dir="${dir}">${engine}${s.words.map((_,j)=>`<button class="rail-car" type="button" disabled>${j+1}</button>`).join("")}</div></div>\n          <div class="jr-route"><span>${stops[0]}</span><div><b style="width:${100*i/n}%"></b></div><span>${stops[n]}</span></div><div class="rail-desk"><div class="rail-guide">${esc(digits(s.prompt||T("اختر الكلمات بالترتيب لتملأ العربات","Choose the words in order to fill the carriages")))} ${extra?`<span>${T("كلمة واحدة زائدة","One extra word")}</span>`:""}</div>\n          <div class="rail-bank" dir="${dir}">${ids.map(k=>`<button type="button" data-word="${k}">${esc(digits(items[k]))}</button>`).join("")}</div>\n          <div class="rail-actions"><button type="button" data-check disabled>${T("تحقّق وانطلق","Check and go")}</button><button type="button" data-hint>${T("أوّل كلمة","First word")}</button><button type="button" data-reset>${T("إعادة الترتيب","Reset")}</button></div>\n          <div class="arc-fb" role="status"></div></div>`
const cars=[...box.querySelectorAll(".rail-car")],tokens=[...box.querySelectorAll("[data-word]")],check=box.querySelector("[data-check]"),help=box.querySelector("[data-hint]"),reset=box.querySelector("[data-reset]"),fb=box.querySelector(".arc-fb")
const paint=()=>{if(!checked)checkpoint({results,order,hint,extraIndex,ids})
cars.forEach((b,j)=>{const filled=j<order.length
b.textContent=filled?digits(items[order[j]]):String(j+1)
b.classList.toggle("loaded",filled)
b.disabled=checked||!filled||hint&&j===0
b.setAttribute("aria-label",T("عربة","Car")+" "+(j+1)+(filled?" "+b.textContent:""))})
tokens.forEach(b=>{b.disabled=checked||order.length===len||order.includes(+b.dataset.word)
b.classList.toggle("used",order.includes(+b.dataset.word))})
check.disabled=checked||order.length!==len
help.disabled=checked||hint
reset.disabled=checked||order.length<=Number(hint)}
tokens.forEach(b=>b.onclick=()=>{order.push(+b.dataset.word)
SND.p("flip")
paint()})
cars.forEach((b,j)=>b.onclick=()=>{order.splice(j,1)
SND.p("tick")
paint()})
help.onclick=()=>{order=[0]
hint=true
SND.p("coin")
paint()}
reset.onclick=()=>{order=hint?[0]:[]
SND.p("tick")
paint()}
check.onclick=()=>{if(checked||order.length!==len)return
checked=true
paint()
const ok=order.every((k,j)=>digits(items[k])===digits(s.words[j]))
results.push(ok)
checkpoint({results})
const arrive=()=>{if(!root.contains(check))return
if(++i<n)return draw()
endTrain()}
const go=()=>{if(!root.contains(check))return
box.querySelector(".rail-actions").hidden=true
box.querySelector(".rail-bank").hidden=true
box.querySelector(".rail-guide").textContent=digits(s.words.join(" "))
ride(dir,fb,arrive)}
if(ok){right++
go()}else{SND.p("no")
rememberMiss(s)
fb.innerHTML=`<b class="bad">${T("الترتيب الصحيح","Correct order")}</b> <span dir="${dir}">${esc(digits(s.words.join(" ")))}</span>`
nextBtn(box,T("انطلق بالترتيب الصحيح","Depart in correct order"),()=>{order=s.words.map((_,j)=>j)
paint()
go()},0)}}
paint()}draw()}function sorter(){const P=pool(),set=byFocus(P.sorts)[0]
if(!set)return menu()
const cats=set.cats.slice(0,4),items=shuffle(cats.flatMap((c,ci)=>c.items.map(t=>({t,ci})))).slice(0,12)
let i=0,right=0
const missed=[]
root.innerHTML=`${hud(T("السلال","Baskets"),`<span class="arc-pill">${T("البطاقة","Card")} <b data-i>1</b> / ${items.length}</span>`)}\n        ${set.title?`<p class="arc-tip">${esc(set.title)}</p>`:""}\n        <div class="arc-sortcard" aria-live="polite"></div>\n        <div class="arc-baskets n${cats.length}">${cats.map((c,ci)=>`<button type="button" class="arc-basket b${ci}" data-c="${ci}"><span class="arc-bh">${c.icon?`<span class="arc-ic">${c.icon}</span>`:""}<b dir="auto">${esc(c.name)}</b><i data-cn="${ci}">0</i></span><span class="arc-bin" data-bin="${ci}"></span></button>`).join("")}</div>`
bindHud()
const cardEl=root.querySelector(".arc-sortcard")
const chosen=draft?.data.chosen||[]
function classify(it,ok){if(ok)right++
else{missed.push({prompt:it.t,solution:`${it.t} ${en?"→":"←"} ${cats[it.ci].name}`,rq:{key:rkey("b",it.t,cats[it.ci].name),lid:set.lid,q:{t:"mcq",p:T(`إلى أيّ سلّة تنتمي «${it.t}»؟`,`Which basket does “${it.t}” belong to?`)+(set.title?` (${set.title})`:""),o:cats.map((c,k)=>({t:c.name,i:c.icon||"",ok:k===it.ci})),s:`${it.t} ${en?"→":"←"} ${cats[it.ci].name}`}}})}const chip=document.createElement("span")
chip.className="arc-binchip"+(ok?"":" late")
chip.textContent=it.t
chip.dir="auto"
root.querySelector(`[data-bin="${it.ci}"]`).appendChild(chip)
const cn=root.querySelector(`[data-cn="${it.ci}"]`)
cn.textContent=Number(cn.textContent)+1}let lock=false
const show=()=>{cardEl.innerHTML=`<span dir="auto">${esc(items[i].t)}</span>`
cardEl.classList.remove("fly")
root.querySelector("[data-i]").textContent=i+1
lock=false}
root.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{if(lock)return
lock=true
const it=items[i],ci=Number(b.dataset.c),ok=ci===it.ci
const target=root.querySelector(`[data-c="${it.ci}"]`)
chosen.push(ci)
checkpoint({chosen})
classify(it,ok)
SND.p(ok?"coin":"no")
b.classList.add(ok?"hit":"miss")
if(!ok)target.classList.add("hint")
stage(ok,i+1,items.length)
if(!reduced()&&cardEl.animate){const a=cardEl.getBoundingClientRect(),d=target.getBoundingClientRect()
cardEl.animate([{transform:"none"},{transform:"translate("+(d.left+d.width/2-a.left-a.width/2)+"px,"+(d.top-a.top)+"px) scale(.35)",opacity:0}],{duration:480})}setTimeout(()=>{if(!root.contains(cardEl))return
b.classList.remove("hit","miss")
target.classList.remove("hint")
i++
if(i<items.length)show()
else end()},ok?650:1400)})
const end=()=>finish("sort",right,items.length,{title:T("السلال","Baskets"),medal:"🧺",sub:T(`صنّفت ${right} من ${items.length} بطاقة في سلّتها الصحيحة.`,`${right} of ${items.length} cards in the right basket.`),missed})
for(const ci of chosen){const it=items[i++]
classify(it,ci===it.ci)}if(i===items.length)end()
else show()}function seq(){const P=pool(),sets=byFocus(P.seqs).slice(0,3),n=sets.length
if(!n)return menu()
const marks=draft?.data.marks||[]
function noteMiss(s,steps){missed.push({prompt:s.title||T("رتّب الخطوات","Order the steps"),solution:steps.map((t,k)=>`${k+1}. ${t}`).join("  "),rq:{key:rkey("q",s.title,steps.join(" ")),lid:s.lid,q:{t:"seq",p:s.title||"",steps}}})}const planned=sets.reduce((sum,s)=>sum+Math.min(8,s.steps.length),0)
let i=0,got=0,total=0
const missed=[]
root.innerHTML=`${hud(T("رتّب الخطوات","Order the steps"),`<span class="arc-pill">${T("السلسلة","Set")} <b data-i>1</b> / ${n}</span>`)}<div class="arc-qbox"></div>`
bindHud()
const box=root.querySelector(".arc-qbox")
const draw=()=>{const s=sets[i],steps=s.steps.slice(0,8),m=steps.length
root.querySelector("[data-i]").textContent=i+1
box.innerHTML=`<div class="arc-q"><p class="arc-kind">${T("اضغط الخطوات بترتيبها من الأولى إلى الأخيرة","Tap the steps in order, first to last")}</p>${s.title?`<p class="arc-prompt" dir="auto">${esc(s.title)}</p>`:""}\n          <ol class="arc-slots">${steps.map((_,k)=>`<li data-slot="${k}"><span class="arc-sn">${k+1}</span><span class="arc-st"></span></li>`).join("")}</ol>\n          <div class="arc-steps">${shuffle(steps.map((t,k)=>({t,k}))).map(x=>`<button type="button" class="arc-step" data-k="${x.k}" dir="auto">${esc(x.t)}</button>`).join("")}</div>\n          <div class="arc-acts start"><button class="arc-btn gold" type="button" data-check disabled>${T("تحقّق","Check")}</button></div><div class="arc-fb" aria-live="polite"></div></div>`
const placed=draft?.data.placed||new Array(m).fill(null),chk=box.querySelector("[data-check]")
const paint=()=>{checkpoint({marks,placed})
box.querySelectorAll("[data-slot]").forEach((li,k)=>{li.querySelector(".arc-st").textContent=placed[k]==null?"":steps[placed[k]]
li.classList.toggle("full",placed[k]!=null)})
box.querySelectorAll(".arc-step").forEach(b=>{b.hidden=placed.includes(Number(b.dataset.k))})
chk.disabled=placed.includes(null)}
box.querySelectorAll(".arc-step").forEach(b=>b.onclick=()=>{const slot=placed.indexOf(null)
if(slot<0)return
placed[slot]=Number(b.dataset.k)
SND.p("tick")
paint()})
box.querySelectorAll("[data-slot]").forEach(li=>li.onclick=()=>{if(chk.dataset.done)return
const k=Number(li.dataset.slot)
if(placed[k]==null)return
placed[k]=null
SND.p("flip")
paint()})
chk.onclick=()=>{chk.dataset.done="1"
chk.disabled=true
let ok=0
box.querySelectorAll("[data-slot]").forEach((li,k)=>{const good=placed[k]===k
if(good)ok++
li.classList.add(good?"ok":"no")})
marks.push(ok)
checkpoint({marks})
got+=ok
total+=m
const all=ok===m
stage(all,i+1,n,got/planned,ok>0)
const fb=box.querySelector(".arc-fb")
if(all){if(!senior)SND.p("ok")
fb.innerHTML=`<b class="good">${T("ترتيب صحيح كامل!","Perfect order!")}</b>`}else{if(!senior||!ok)SND.p("no")
noteMiss(s,steps)
fb.innerHTML=`<b class="bad">${T(`${ok} من ${m} في مكانها.`,`${ok} of ${m} in place.`)}</b><ol class="arc-right">${steps.map(t=>`<li dir="auto">${esc(t)}</li>`).join("")}</ol>`}if(senior&&!all){const first=placed.findIndex((v,j)=>v!==j)
const hint=document.createElement("p")
hint.textContent=T("ابدأ التصحيح من الخطوة ","Start correcting at step ")+(first+1)+" — "+steps[first]
fb.querySelector("ol").before(hint)}nextBtn(box,i<n-1?T("التالي ←","Next →"):T("النتيجة ←","Result →"),()=>{i++
if(i<n)draw()
else end()},senior?0:all?1400:0)}
paint()}
const end=()=>{const max=Math.min(30,total),sc=Math.round(got*max/Math.max(total,1))
finish("seq",sc,max,{flight:got/planned,title:T("رتّب الخطوات","Order the steps"),medal:"🔢",big:`${got} / ${total}`,sub:T("عدد الخطوات التي وضعتها في مكانها الصحيح.","Steps placed in the right position."),missed})}
for(const mark of marks){const s=sets[i++],steps=s.steps.slice(0,8)
total+=steps.length
got+=mark
if(mark<steps.length)noteMiss(s,steps)}if(i===n)end()
else draw()}function spot(){if(senior)evidence=[]
if(caseFallback)return challenge()
const B=byFocus(spotBank(pool())),byKind={word:[],odd:[],order:[]}
B.forEach(r=>byKind[r.kind].push(r))
const rounds=[]
while(rounds.length<5&&(byKind.word.length||byKind.odd.length||byKind.order.length))["word","odd","order"].forEach(k=>{if(rounds.length<5&&byKind[k].length)rounds.push(byKind[k].shift())})
const n=rounds.length
if(!n)return menu()
if(senior)fileCount=n
let i=0,right=0
const missed=[]
root.innerHTML=`${hud(T("اكتشف الخطأ","Spot the mistake"),`<span class="arc-pill">${T("السؤال","Question")} <b data-i>1</b> ${senior?T("من","of"):"/"} ${n}</span><span class="arc-pill">✓ <b data-r>0</b></span>`)}<div class="arc-qbox"></div>`
bindHud()
const box=root.querySelector(".arc-qbox")
const attempts=draft?.data.attempts||[]
const proofOf=r=>r.kind==="word"?r.text:r.kind==="odd"?r.intr+(en?" → ":" ← ")+r.cats[r.home]:r.steps.join(" • ")
const next=ok=>{const r=rounds[i]
attempts.push(!!ok)
checkpoint({attempts})
const proof=proofOf(r)
stage(ok,i+1,n,proof)
if(ok){right++
SND.p("ok")}else SND.p("no")
root.querySelector("[data-r]").textContent=right
nextBtn(box,i<n-1?T("التالي ←","Next →"):T("النتيجة ←","Result →"),()=>{if(senior)SND.p("paper")
i++
if(i<n)draw()
else end()},ok&&!senior?1500:0)}
const fb=h=>{box.querySelector(".arc-fb").innerHTML=h}
const draw=()=>{const r=rounds[i]
root.querySelector("[data-i]").textContent=i+1
delete box.dataset.s1
delete box.dataset.done
if(r.kind==="word"){const dir=isAr(r.text)?"rtl":"ltr"
box.innerHTML=`<div class="arc-q"><p class="arc-kind">${T("في هذه العبارة كلمة واحدة دخيلة تُفسد معناها. المسها.","One word in this statement is wrong. Tap it.")}</p>\n            <p class="arc-spot" dir="${dir}">${r.words.map((w,k)=>`<button type="button" class="arc-sw" data-w="${k}">${esc(w)}</button>`).join(" ")}</p>\n            <div class="arc-step2" hidden><p class="arc-kind">${T("اختر الكلمة الصحيحة مكانها:","Choose the right word for its place:")}</p><div class="arc-opts">${r.opts.map((o,k)=>`<button class="arc-opt" type="button" data-o="${k}" dir="auto"><span>${esc(o)}</span></button>`).join("")}</div></div>\n            <div class="arc-fb" aria-live="polite"></div></div>`
let found=false
const bad=box.querySelector(`[data-w="${r.at}"]`)
box.querySelectorAll(".arc-sw").forEach(b=>b.onclick=()=>{if(box.dataset.s1)return
box.dataset.s1="1"
found=Number(b.dataset.w)===r.at
box.querySelectorAll(".arc-sw").forEach(x=>{x.disabled=true})
if(found){b.classList.add("hit")
SND.p("coin")}else{b.classList.add("miss")
bad.classList.add("hit","late")
SND.p("no")}fb(found?`<b class="good">${T("أحسنت! هذه هي الكلمة الدخيلة.","Well spotted!")}</b>`:`<b class="bad">${T("الكلمة الدخيلة هي:","The wrong word is:")}</b> <span dir="auto">${esc(r.rep)}</span>`)
box.querySelector(".arc-step2").hidden=false})
box.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{box.querySelectorAll("[data-o]").forEach(x=>{x.disabled=true})
const ok2=r.opts[Number(b.dataset.o)]===r.orig,ok=found&&ok2
b.classList.add(ok2?"ok":"no")
if(!ok2){const rb=box.querySelector(`[data-o="${r.opts.indexOf(r.orig)}"]`)
if(rb)rb.classList.add("ok")}bad.textContent=r.orig
bad.classList.remove("late")
bad.classList.add("fixed")
if(!ok)recordMiss(r)
fb((ok?`<b class="good">${T("ممتاز! صحّحت العبارة.","Excellent! You fixed it.")}</b>`:`<b class="bad">${T("العبارة الصحيحة:","The correct statement:")}</b>`)+` <span dir="${dir}">${esc(r.text)}</span>`)
next(ok)})}else if(r.kind==="odd"){box.innerHTML=`<div class="arc-q"><p class="arc-kind">${T("بطاقة واحدة ليست من هذه السلّة. المسها.","One card does not belong in this basket. Tap it.")}</p>\n            <p class="arc-prompt" dir="auto">🧺 ${esc(r.cat)}${r.title?` <small class="arc-tip">(${esc(r.title)})</small>`:""}</p>\n            <div class="arc-opts">${r.cards.map((c,k)=>`<button class="arc-opt" type="button" data-c="${k}" dir="auto"><span>${esc(c)}</span></button>`).join("")}</div>\n            <div class="arc-step2" hidden><p class="arc-kind">${T("إلى أيّ سلّة تنتمي إذن؟","Which basket does it belong to?")}</p><div class="arc-opts">${r.cats.map((c,k)=>`<button class="arc-opt" type="button" data-h="${k}" dir="auto" ${c===r.cat?"disabled":""}><span>${esc(c)}</span></button>`).join("")}</div></div>\n            <div class="arc-fb" aria-live="polite"></div></div>`
let found=false
const ib=box.querySelector(`[data-c="${r.cards.indexOf(r.intr)}"]`)
box.querySelectorAll("[data-c]").forEach(b=>b.onclick=()=>{box.querySelectorAll("[data-c]").forEach(x=>{x.disabled=true})
found=r.cards[Number(b.dataset.c)]===r.intr
if(found){b.classList.add("ok")
SND.p("coin")}else{b.classList.add("no")
ib.classList.add("ok")
SND.p("no")}fb(found?`<b class="good">${T("أحسنت! هذه ليست من السلّة.","Well spotted!")}</b>`:`<b class="bad">${T("البطاقة الدخيلة:","The odd card:")}</b> <span dir="auto">${esc(r.intr)}</span>`)
const s2=box.querySelector(".arc-step2")
if(r.cats.length>2)s2.hidden=false
else{const ok=found
if(!ok)missed.push(oddMiss(r))
next(ok)}})
box.querySelectorAll("[data-h]").forEach(b=>b.onclick=()=>{box.querySelectorAll("[data-h]").forEach(x=>{x.disabled=true})
const ok2=Number(b.dataset.h)===r.home,ok=found&&ok2
b.classList.add(ok2?"ok":"no")
if(!ok2)box.querySelector(`[data-h="${r.home}"]`).classList.add("ok")
fb(`${ok?`<b class="good">${T("ممتاز!","Excellent!")}</b>`:""} <span dir="auto">${esc(r.intr)} ${en?"→":"←"} ${esc(r.cats[r.home])}</span>`)
if(!ok)missed.push(oddMiss(r))
next(ok)})}else{box.innerHTML=`<div class="arc-q"><p class="arc-kind">${T("في هذا الترتيب خطوتان متجاورتان تبادلتا مكانيهما. المس إحداهما.","Two neighbouring steps swapped places. Tap one of them.")}</p>${r.title?`<p class="arc-prompt" dir="auto">${esc(r.title)}</p>`:""}\n            <ol class="arc-slots">${r.shown.map((t,k)=>`<li data-k="${k}" class="arc-pick"><span class="arc-sn">${k+1}</span><span class="arc-st" dir="auto">${esc(t)}</span></li>`).join("")}</ol>\n            <div class="arc-fb" aria-live="polite"></div></div>`
box.querySelectorAll("[data-k]").forEach(li=>li.onclick=()=>{if(box.dataset.done)return
box.dataset.done="1"
const ok=r.at.includes(Number(li.dataset.k))
r.at.forEach(k=>box.querySelector(`[data-k="${k}"]`).classList.add("ok"))
if(!ok)li.classList.add("no")
fb((ok?`<b class="good">${T("أحسنت! الترتيب الصحيح:","Well spotted! The right order:")}</b>`:`<b class="bad">${T("الخطوتان المتبادلتان مظلّلتان. الترتيب الصحيح:","The swapped steps are highlighted. The right order:")}</b>`)+`<ol class="arc-right">${r.steps.map(t=>`<li dir="auto">${esc(t)}</li>`).join("")}</ol>`)
if(!ok)recordMiss(r)
next(ok)})}}
const oddMiss=r=>({prompt:`🧺 ${r.cat}: ${r.cards.join(" · ")}`,solution:`${r.intr} ${en?"→":"←"} ${r.cats[r.home]}`,rq:{key:rkey("b",r.intr,r.cats[r.home]),lid:r.lid,q:{t:"mcq",p:T(`إلى أيّ سلّة تنتمي «${r.intr}»؟`,`Which basket does “${r.intr}” belong to?`)+(r.title?` (${r.title})`:""),o:r.cats.map((c,k)=>({t:c,i:"",ok:k===r.home})),s:`${r.intr} ← ${r.cats[r.home]}`}}})
const end=()=>finish("spot",right,n,{title:T("اكتشف الخطأ","Spot the mistake"),medal:"🔍",sub:T(`اكتشفت ${right} من ${n} أخطاء.`,`You spotted ${right} of ${n} mistakes.`),missed})
function recordMiss(r){if(r.kind==="word")missed.push({prompt:r.words.join(" "),solution:r.text,rq:{key:rkey("e",r.text,r.rep),lid:r.lid,q:{t:"mcq",p:T(`ما الكلمة الصحيحة مكان «${r.rep}» في: `,`Which word should replace “${r.rep}” in: `)+r.words.join(" "),o:r.opts.map(o=>({t:o,i:"",ok:o===r.orig})),s:r.text}}})
else if(r.kind==="order")missed.push({prompt:r.title||T("رتّب الخطوات","Order the steps"),solution:r.steps.map((t,k)=>`${k+1}. ${t}`).join("  "),rq:{key:rkey("q",r.title,r.steps.join(" ")),lid:r.lid,q:{t:"seq",p:r.title||"",steps:r.steps}}})
else missed.push(oddMiss(r))}for(const ok of attempts){const r=rounds[i++]
if(ok)right++
else recordMiss(r)
if(senior)evidence.push({ok,text:proofOf(r)})}root.querySelector("[data-r]").textContent=right
if(i===n)end()
else draw()}const SIGNS=["الضَّمَّةُ","الْفَتْحَةُ","الْكَسْرَةُ","الْأَلِفُ","الْواوُ","الْياءُ"]
function irab(){const P=pool(),sents=byFocus(P.irabs).slice(0,4),n=sents.length
if(!n)return menu()
const wd=x=>String(x).replace(/[.،؛:!؟?]+$/,"")
const roles=[...new Set(P.irabs.flatMap(x=>x.t.map(t=>t[1])))]
const signs=[...new Set(SIGNS.concat(P.irabs.flatMap(x=>x.t.map(t=>t[2]).filter(Boolean))))]
const total=sents.reduce((m,x)=>m+x.t.length,0)
let si=0,ti=0,right=0,done=0
const missed=[]
root.innerHTML=`${hud(T("مختبر الإعراب","Grammar lab"),`<span class="arc-pill">${T("الجملة","Sentence")} <b data-i>1</b> / ${n}</span><span class="arc-pill">✓ <b data-r>0</b> / ${total}</span>${sents.some(x=>x.draft)?`<span class="arc-pill warn">${T("مسودّة","Draft")}</span>`:""}`)}<div class="arc-qbox"></div>`
bindHud()
const box=root.querySelector(".arc-qbox")
const opts=(right0,pool0,k)=>shuffle([right0].concat(shuffle(pool0.filter(x=>x!==right0)).slice(0,k)))
const bare=x=>String(x||"").replace(/[ً-ٰٟۖ-ۭـ]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").trim()
const GEN=["اسم","فعل","حرف"],cls=r=>{const n=bare(r)
return/^فعل/.test(n)?"فعل":/^(حرف|لا الناهيه)/.test(n)?"حرف":"اسم"}
const alts=x=>bare(x).split(/،?\s+او\s+|،\s*وهو\s+|\s+في محل (?:رفع|نصب|جر)\s+/)
const okD=(c,d)=>alts(c).every(a=>alts(d).every(b=>okD1(a,b)))
const okD1=(c,d)=>{const C=bare(c),D=bare(d)
if(C===D)return false
if(GEN.includes(D)&&cls(c)===D)return false
if(GEN.includes(C)&&cls(d)===C)return false
if(D===C+" عليه"||C===D+" عليه"||D===C+" منه"||C===D+" منه")return true
return!(C.startsWith(D+" ")||D.startsWith(C+" "))}
const roleOpts=role=>{let d=shuffle(roles.filter(x=>okD(role,x))).slice(0,3)
if(d.length<2)d=d.concat(shuffle(GEN.map(g=>({g,t:{اسم:"اسْمٌ",فعل:"فِعْلٌ",حرف:"حَرْفٌ"}[g]})).filter(o=>okD(role,o.t)&&!d.includes(o.t)).map(o=>o.t))).slice(0,3)
return shuffle([role].concat(d))}
const paintMap=(S,phase)=>{if(!senior)return
const map=box.querySelector(".arc-spot")
map.classList.add("syntax-map")
map.innerHTML=S.w.map((word,k)=>{const pos=S.t.findIndex(t=>t[0]===k)
if(pos<0)return`<span>${esc(word)}</span>`
const[,r,m]=S.t[pos],level=pos<ti?2:pos===ti?phase:0
return`<span class="syntax-node ${pos===ti?"active":""}"><b>${esc(word)}</b>\n            <small>${level?esc(r):"؟"}</small>${m&&level===2?`<small>${esc(m)}</small>`:""}</span>`}).join("")}
function reverseRound(){const end=root.querySelector(".arc-end")
const cards=sents.flatMap(S=>S.t.map(([index,r,m])=>{const other=S.t.filter(([k,d])=>bare(S.w[k])!==bare(S.w[index])&&okD(r,d))
return other.length?{S,index,r,m,other}:null})).filter(Boolean)
if(!cards.length)return
const launch=document.createElement("button")
launch.type="button"
launch.className="arc-btn"
launch.dataset.reverse=""
launch.textContent=T("اعثر على الكلمة · تدريب بلا نقاط","Find the word · Unscored")
end.querySelector(".arc-acts").prepend(launch)
launch.onclick=()=>{const deck=shuffle(cards).slice(0,5)
let k=0,hits=0
const panel=document.createElement("div")
panel.className="arc-qbox syntax-practice"
end.replaceWith(panel)
const show=()=>{const{S,index,r,m,other}=deck[k]
const choices=new Set([index,...other.map(t=>t[0])])
panel.innerHTML=`<p class="arc-kind" tabindex="-1">${T("تدريب بلا نقاط","Unscored practice")} · ${k+1} / ${deck.length}</p>\n              <p class="arc-prompt">${T("أيّ كلمة ينطبق عليها هذا الإعراب؟","Which word fits this analysis?")}</p>\n              <div class="syntax-clue" dir="rtl">${esc(r)}${m?" · "+esc(m):""}</div>\n              <div dir="rtl" class="syntax-bank">${S.w.map((w,j)=>choices.has(j)?`<button class="arc-opt" type="button" data-index="${j}">${esc(w)}</button>`:`<span>${esc(w)}</span>`).join(" ")}</div>\n              <div class="arc-fb" aria-live="polite"></div>\n              <button type="button" data-return class="arc-btn">${T("العودة للنتيجة","Back to results")}</button>`
panel.querySelector(".arc-kind").focus()
panel.querySelector("[data-return]").onclick=()=>{panel.replaceWith(end)
launch.focus()}
const buttons=panel.querySelectorAll("[data-index]")
buttons.forEach(btn=>btn.onclick=()=>{const correct=Number(btn.dataset.index)===index
buttons.forEach(b=>{b.disabled=true
if(Number(b.dataset.index)===index)b.classList.add("ok")})
if(correct)hits++
else btn.classList.add("no")
SND.p(correct?"tick":"no")
const fb=panel.querySelector(".arc-fb")
fb.textContent=(correct?T("أحسنت! ","Correct! "):T("الصواب ","Answer "))+wd(S.w[index])+" · "+r
if(++k<deck.length)nextBtn(panel,T("التحدّي التالي","Next challenge"),show,0)
else fb.textContent+=T(" — نتيجة التدريب "," — Practice score ")+hits+" / "+deck.length})}
show()}}const decisions=draft?.data.decisions||[]
function tally(S,wi,role,sign,ok,solution,markerOnly){done++
if(ok)right++
else{missed.push({prompt:`${wd(S.w[wi])} ← ${S.s}`,solution,rq:{key:rkey("i",S.s,String(wi)),lid:S.lid,q:{t:"mcq",p:markerOnly?T(`ما علامة إعراب «${wd(S.w[wi])}» في ${S.s}؟`,`Case marker of “${wd(S.w[wi])}” in ${S.s}?`):T(`ما مَوْقِعُ «${wd(S.w[wi])}» في: `,`Role of “${wd(S.w[wi])}” in: `)+S.s,o:(markerOnly||roleOpts(role)).map(o=>({t:o,i:"",ok:o===(markerOnly?sign:role)})),s:solution}}})}}const draw=()=>{const S=sents[si],[wi,role,sign]=S.t[ti]
root.querySelector("[data-i]").textContent=si+1
const ro=roleOpts(role)
box.innerHTML=`<div class="arc-q">${S.title?`<p class="arc-kind">${esc(S.title)}</p>`:""}\n          <p class="arc-spot" dir="rtl">${S.w.map((w,k)=>`<span class="arc-iw${k===wi?" cur":""}${S.t.slice(0,ti).some(t=>t[0]===k)?" done":""}">${esc(w)}</span>`).join(" ")}</p>\n          ${S.src?`<p class="arc-tip arc-src">📚 ${esc(S.src)}</p>`:""}\n          <p class="arc-prompt" dir="rtl">${T(`ما مَوْقِعُ «${esc(wd(S.w[wi]))}» في الْجُمْلَةِ؟`,`What is the role of “${esc(wd(S.w[wi]))}”?`)}</p>\n          <div class="arc-opts" data-q="r">${ro.map((o,k)=>`<button class="arc-opt" type="button" data-o="${k}" dir="rtl"><span>${esc(o)}</span></button>`).join("")}</div>\n          <div class="arc-step2" hidden><p class="arc-kind">${T("وما عَلامَةُ إِعْرابِها؟","And its case marker?")}</p><div class="arc-opts" data-q="s"></div></div>\n          <div class="arc-fb" aria-live="polite"></div></div>`
paintMap(S,0)
if(senior&&done){const prompt=box.querySelector(".arc-prompt")
prompt.tabIndex=-1
prompt.focus()}let okR=false
const after=(ok,solution,markerOptions)=>{paintMap(S,2)
const markerOnly=senior&&okR&&!ok&&markerOptions
decisions.push(ok?1:markerOnly?2:0)
checkpoint({decisions})
tally(S,wi,role,sign,ok,solution,markerOnly)
stage(ok,done,total)
SND.p(ok?"coin":"no")
root.querySelector("[data-r]").textContent=right
const last=ti===S.t.length-1
if(last&&!senior)box.querySelector(".arc-fb").insertAdjacentHTML("beforeend",`<table class="arc-irt">${S.t.map(t=>`<tr><td>${esc(S.w[t[0]])}</td><td>${esc(t[1])}${t[2]?` · ${T("عَلامَتُهُ","marker")}: ${esc(t[2])}`:""}</td></tr>`).join("")}</table>`)
nextBtn(box,last?si<n-1?T("الجملة التالية ←","Next sentence →"):T("النتيجة ←","Result →"):T("الكلمة التالية ←","Next word →"),()=>{if(!last){ti++
draw()}else{si++
ti=0
if(si<n)draw()
else end()}},!senior&&ok&&!last?1100:0)}
box.querySelectorAll('[data-q="r"] [data-o]').forEach(b=>b.onclick=()=>{box.querySelectorAll('[data-q="r"] [data-o]').forEach(x=>{x.disabled=true})
okR=ro[Number(b.dataset.o)]===role
b.classList.add(okR?"ok":"no")
if(!okR)box.querySelector(`[data-q="r"] [data-o="${ro.indexOf(role)}"]`).classList.add("ok")
const sol=`${wd(S.w[wi])}: ${role}${sign?` · ${sign}`:""}`
if(!sign){box.querySelector(".arc-fb").innerHTML=okR?`<b class="good">${T("أحسنت!","Well done!")}</b>`:`<b class="bad">${T("الصواب:","Correct:")}</b> ${esc(role)}`
return after(okR,sol)}SND.p(okR?"tick":"no")
const so=opts(sign,signs.filter(x=>{const A=bare(sign),B=bare(x)
return A!==B&&!A.startsWith(B+" ")&&!B.startsWith(A+" ")}),3),s2=box.querySelector(".arc-step2"),q2=s2.querySelector('[data-q="s"]')
s2.hidden=false
q2.innerHTML=so.map((o,k)=>`<button class="arc-opt" type="button" data-o="${k}" dir="rtl"><span>${esc(o)}</span></button>`).join("")
if(senior){paintMap(S,1)
const prompt=s2.querySelector(".arc-kind")
prompt.textContent=(okR?T("الموقع صحيح","Correct role"):T("الموقع الصحيح","Correct role"))+" · "+role+" — "+T("ما علامة الإعراب؟","Which marker?")
prompt.tabIndex=-1
prompt.focus()
s2.scrollIntoView({block:"nearest",behavior:reduced()?"instant":"smooth"})}q2.querySelectorAll("[data-o]").forEach(c=>c.onclick=()=>{q2.querySelectorAll("[data-o]").forEach(x=>{x.disabled=true})
const okS=so[Number(c.dataset.o)]===sign
c.classList.add(okS?"ok":"no")
if(!okS)q2.querySelector(`[data-o="${so.indexOf(sign)}"]`).classList.add("ok")
box.querySelector(".arc-fb").innerHTML=okR&&okS?`<b class="good">${T("ممتاز! موقعها وعلامتها صحيحان.","Excellent!")}</b>`:`<b class="bad">${T("الصواب:","Correct:")}</b> ${esc(role)} · ${esc(sign)}`
if(senior&&okR!==okS)box.querySelector(".arc-fb b").textContent=okR?T("راجع العلامة","Check the marker"):T("راجع الموقع","Check the role")
after(okR&&okS,sol,so)})})}
const end=()=>{finish("irab",Math.min(30,right),Math.min(30,total),{title:T("مختبر الإعراب","Grammar lab"),medal:"🔬",sub:T(`أعربت ${right} من ${total} ${total<=10?"كلمات":"كلمةً"} إعرابًا صحيحًا.`,`${right} of ${total} words analysed correctly.`),missed})
if(senior)reverseRound()}
for(const decision of decisions){const S=sents[si],[wi,role,sign]=S.t[ti]
const solution=`${wd(S.w[wi])}: ${role}${sign?" · "+sign:""}`
tally(S,wi,role,sign,decision===1,solution,decision===2?opts(sign,signs,3):null)
if(++ti===S.t.length){ti=0
si++}}root.querySelector("[data-r]").textContent=right
if(si===n)end()
else draw()}const WZ=["فَعَلَ","فَعِلَ","فَعُلَ","فاعِل","مَفْعول","فَعّال","مِفْعال","فَعول","فَعيل","فَعِل","أَفْعَل","مَفْعَل","مَفْعِل","فَعَّلَ","فاعَلَ","أَفْعَلَ","تَفَعَّلَ","تَفاعَلَ","انْفَعَلَ","افْتَعَلَ","اسْتَفْعَلَ"]
const KINDS=["اسْمُ فاعِلٍ","اسْمُ مَفْعولٍ","صيغَةُ مُبالَغَةٍ","صِفَةٌ مُشَبَّهَةٌ","اسْمُ زَمانٍ","اسْمُ مَكانٍ","اسْمُ آلَةٍ","اسْمُ تَفْضيلٍ"]
function wazn(){const P=pool(),qs=byFocus(P.wazns).slice(0,8),n=qs.length
if(!n)return menu()
let i=0,right=0
const missed=[]
const outcomes=draft?.data.outcomes||[]
const fill=(a,src,extra)=>{const seen=new Set([a]),out=[]
shuffle(src).concat(shuffle(extra||[])).forEach(x=>{if(x&&!seen.has(x)&&out.length<3){seen.add(x)
out.push(x)}})
return out}
root.innerHTML=`${hud(T("ميزان الكلمة","Word scale"),`<span class="arc-pill">${T("السؤال","Question")} <b data-i>1</b> / ${n}</span><span class="arc-pill">✓ <b data-r>0</b></span>`)}<div class="arc-qbox"></div>`
bindHud()
const box=root.querySelector(".arc-qbox")
const draw=()=>{const scale=root.querySelector(".gold-lab")
if(scale){scale.style.removeProperty("--tilt")
scale.querySelector("strong").textContent=T("اختر الإجابة ليتّزن الميزان","Choose an answer to balance the scale")}const Q=qs[i]
root.querySelector("[data-i]").textContent=i+1
let prompt,big,opts
if(Q.k==="w"){prompt=T(`ما وَزْنُ «${Q.w}»؟`,`Pattern of “${Q.w}”?`)
big=Q.w
opts=shuffle([Q.a].concat(fill(Q.a,P.wazns.filter(x=>x.k==="w").map(x=>x.a),WZ)))}else if(Q.k==="n"){prompt=T(`ما نَوْعُ «${Q.w}»${Q.c?" في هذا التركيب":""}؟`,`What kind of word is “${Q.w}”?`)
big=Q.c||Q.w
opts=shuffle([Q.a].concat(fill(Q.a,P.wazns.filter(x=>x.k==="n").map(x=>x.a),KINDS)))}else{prompt=Q.p
big=""
opts=shuffle([Q.a].concat(Q.d.filter(x=>x!==Q.a).slice(0,3)))}function tally(ok){const sol=`${Q.w||Q.p}: ${Q.a}`
if(ok)right++
else{missed.push({prompt:Q.w?`${prompt}${Q.c?` (${Q.c})`:""}`:prompt,solution:sol,rq:{key:rkey("z",Q.w||Q.p,Q.a),lid:Q.lid,q:{t:"mcq",p:Q.c?`${prompt} — ${Q.c}`:prompt,o:opts.map(o=>({t:o,i:"",ok:o===Q.a})),s:sol}}})}}if(i<outcomes.length){tally(outcomes[i++])
root.querySelector("[data-r]").textContent=right
return i===n?end():draw()}const bigHtml=big?`<p class="arc-wz" dir="rtl">${Q.c?esc(Q.c).replace(esc(Q.w),`<mark>${esc(Q.w)}</mark>`):esc(big)}</p>`:""
box.innerHTML=`<div class="arc-q">${bigHtml}\n          <p class="arc-prompt" dir="rtl">${esc(prompt)}</p>\n          <div class="arc-opts" data-q="z">${opts.map((o,k)=>`<button class="arc-opt" type="button" data-o="${k}" dir="rtl"><span>${esc(o)}</span></button>`).join("")}</div>\n          <div class="arc-fb" aria-live="polite"></div></div>`
box.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{box.querySelectorAll("[data-o]").forEach(x=>{x.disabled=true})
const ok=opts[Number(b.dataset.o)]===Q.a
b.classList.add(ok?"ok":"no")
if(!ok)box.querySelector(`[data-o="${opts.indexOf(Q.a)}"]`).classList.add("ok")
outcomes.push(ok)
checkpoint({outcomes})
tally(ok)
SND.p(ok?"coin":"no")
stage(ok,i+1,n)
root.querySelector("[data-r]").textContent=right
box.querySelector(".arc-fb").innerHTML=(ok?`<b class="good">${T("أحسنت!","Well done!")}</b>`:`<b class="bad">${T("الصواب:","Correct:")}</b> ${esc(Q.a)}`)+(Q.x?`<p class="arc-tip">${esc(Q.x)}</p>`:"")+(Q.src?`<p class="arc-tip arc-src">📚 ${esc(Q.src)}</p>`:"")
nextBtn(box,i<n-1?T("التالي ←","Next →"):T("النتيجة ←","Result →"),()=>{i++
if(i<n)draw()
else end()},ok&&!Q.x?1100:0)})}
const end=()=>finish("wazn",right,n,{title:T("ميزان الكلمة","Word scale"),medal:"⚖️",sub:T(`أصبت في ${right} من ${n}.`,`${right} of ${n} correct.`),missed})
draw()}function timeline(){const P=pool(),all=tlCal(P)
if(all.length<3)return menu()
let ev=byFocus(all).slice(0,7)
if(new Set(ev.map(x=>x.k)).size<2)ev=shuffle(all).slice(0,7)
const placed=[ev[0]],queue=ev.slice(1),n=queue.length,missed=[]
let right=0,i=0
root.innerHTML=`${hud(T("الخطّ الزمني","Timeline"),`<span class="arc-pill">${T("الحدث","Event")} <b data-i>1</b> / ${n}</span><span class="arc-pill">✓ <b data-r>0</b></span>`)}<div class="arc-qbox arc-tl"></div>`
bindHud()
const box=root.querySelector(".arc-qbox")
const fits=(c,j)=>(j===0||placed[j-1].k<=c.k)&&(j===placed.length||c.k<=placed[j].k)
const history=[]
let streak=0,bestRun=0
const ribbon=()=>senior?`<div class="tl-log" aria-label="${T("سجل المحاولات","Attempts")}">${queue.map((_,k)=>`<span class="${history[k]===true?"hit":history[k]===false?"miss":k===i?"current":""}">${history[k]===true?"✓":history[k]===false?"×":k+1}</span>`).join("")}</div>`:""
const position=j=>j===0?T("قبل ","Before ")+placed[0].d:j===placed.length?T("بعد ","After ")+placed[j-1].d:T("بين ","Between ")+placed[j-1].d+T(" و"," and ")+placed[j].d
const slot=j=>`<button class="arc-tl-slot" type="button" data-j="${j}">${senior?esc(position(j)):T("هنا","Here")}</button>`
const row=(x,cls)=>`<li class="arc-tl-ev ${cls||""}"><b dir="auto">${esc(x.d)}</b><span dir="auto">${esc(x.e)}</span></li>`
const slots=draft?.data.slots||[]
function insertEvent(C,j,ok){let at=j
if(!ok){at=placed.findIndex(x=>x.k>C.k)
if(at<0)at=placed.length}if(senior){at=j
while(at>0&&placed[at-1].k>C.k)at--
while(at<placed.length&&placed[at].k<C.k)at++
history.push(ok)
streak=ok?streak+1:0
bestRun=Math.max(bestRun,streak)}placed.splice(at,0,C)
if(ok)right++
else{const others=shuffle(placed.filter(x=>x!==C&&x.d!==C.d)).slice(0,2).map(x=>x.d)
const opts=shuffle([C.d].concat(others))
missed.push({prompt:T(`متى كان: ${C.e}؟`,`When: ${C.e}?`),solution:C.d,rq:{key:rkey("t",C.e,C.d),lid:C.lid,q:{t:"mcq",p:T(`متى كان: ${C.e}؟`,`When: ${C.e}?`),o:opts.map(o=>({t:o,i:"",ok:o===C.d})),s:C.d}}})}return at}const draw=()=>{const C=queue[i]
root.querySelector("[data-i]").textContent=i+1
box.innerHTML=`${ribbon()}<div class="arc-tl-card" tabindex="-1"><small>${T("أين تضع هذا الحدث؟","Where does this event go?")}</small><p dir="auto">${esc(C.e)}</p></div>\n          <p class="arc-tl-dir"><span>⬆ ${T("الأقدم","Earlier")}</span></p>\n          <ol class="arc-tl-line">${placed.map((x,j)=>slot(j)+row(x)).join("")}${slot(placed.length)}</ol>\n          <p class="arc-tl-dir"><span>⬇ ${T("الأحدث","Later")}</span></p><div class="arc-fb" aria-live="polite"></div>`
if(senior&&i)box.querySelector(".arc-tl-card").focus()
box.querySelectorAll("[data-j]").forEach(b=>b.onclick=()=>{if(!box.contains(b))return
const j=Number(b.dataset.j),ok=fits(C,j)
slots.push(j)
checkpoint({slots})
const at=insertEvent(C,j,ok)
SND.p(ok?"coin":"no")
stage(ok,i+1,n)
root.querySelector("[data-r]").textContent=right
box.querySelector(".arc-tl-line").innerHTML=placed.map(x=>row(x,x===C?ok?"new ok":"new no":"")).join("")
box.querySelector(".arc-tl-card").classList.add(ok?"ok":"no")
box.querySelector(".arc-fb").innerHTML=ok?`<b class="good">${T("في مكانه!","Right place!")}</b> ${esc(C.d)}`:`<b class="bad">${T("مكانه الصحيح:","Its place:")}</b> ${esc(C.d)}`
if(senior){box.querySelector(".tl-log").outerHTML=ribbon()
const scene=root.querySelector(".hw-scene")
scene.querySelector("strong").textContent=C.d
scene.querySelector("p").textContent=T("إجابات متتالية · ","Streak · ")+streak
scene.style.setProperty("--angle",360*(i+1)/n+"deg")
const feedback=box.querySelector(".arc-fb")
if(!ok){const gap=document.createElement("p")
gap.className="tl-distance"
gap.textContent=(j<at?T("اخترت موضعًا أبكر","Too early"):T("اخترت موضعًا متأخرًا","Too late"))+T(" · عدد المواضع الفاصلة "," · Slots off ")+Math.abs(at-j)
feedback.prepend(gap)}box.querySelector(".arc-tl-card").after(feedback)
feedback.scrollIntoView({block:"nearest",behavior:reduced()?"instant":"smooth"})}nextBtn(box,i<n-1?T("الحدث التالي ←","Next →"):T("النتيجة ←","Result →"),()=>{i++
if(i<n)draw()
else end()},!senior&&ok?1300:0)})}
const end=()=>finish("timeline",right,n,{title:T("الخطّ الزمني","Timeline"),medal:"🗓️",sub:T(`وضعت ${right} من ${n} أحداث في مكانها.`,`${right} of ${n} events placed correctly.`)+(senior?T(" · أطول سلسلة صحيحة "," · Best streak ")+bestRun:""),missed})
for(const j of slots){const C=queue[i++]
insertEvent(C,j,fits(C,j))}root.querySelector("[data-r]").textContent=right
if(i===n)end()
else draw()}function scenario(){const P=pool(),qs=byFocus(P.scns).slice(0,5),n=qs.length
if(n<2)return menu()
let i=0,right=0
const missed=[]
root.innerHTML=`${hud(T("ماذا تفعل؟","What would you do?"),`<span class="arc-pill">${T("الموقف","Situation")} <b data-i>1</b> / ${n}</span><span class="arc-pill">✓ <b data-r>0</b></span>`)}<div class="arc-qbox arc-scn"></div>`
bindHud()
const box=root.querySelector(".arc-qbox")
const choices=draft?.data.choices||[],log=[]
function noteMiss(Q,opts,good){missed.push({prompt:Q.s,solution:good.t,rq:{key:rkey("c",Q.s,good.t),lid:Q.lid,q:{t:"mcq",p:/[؟?][»"”')\]]*\s*$/.test(String(Q.s))?Q.s:`${Q.s} — ${T("ماذا تفعل؟","What would you do?")}`,o:opts.map(o=>({t:o.t,i:"",ok:!!o.ok})),s:good.t}}})}const trail=()=>`<div class="decision-trail" aria-label="${T("مسار القرارات","Decision path")}">${qs.map((_,k)=>{const entry=log[k]
return`<span class="${entry?entry.pick.ok?"hit":"miss":k===i?"active":""}">${entry?entry.pick.ok?"✓":"×":k+1}</span>`}).join("")}</div>`
function outcome(o,title){const feedback=typeof o.f==="string"?o.f.trim():""
return`<div class="decision-effect ${o.ok?"best":"review"}">\n          <small>${title}</small><b dir="auto">${esc(o.t)}</b>\n          ${feedback?`<p dir="auto">${esc(feedback)}</p>`:""}</div>`}function explain({Q,opts,pick,good}){const alternatives=opts.filter(o=>o!==pick&&o!==good)
return outcome(pick,pick.ok?T("قرارك صائب","Good decision"):T("قرارك يحتاج إلى مراجعة","Reconsider your decision"))+(pick!==good?outcome(good,T("التصرّف الأنسب","Best response")):"")+(Q.ev?`<blockquote class="arc-ev" dir="auto">${esc(Q.ev.t)}${Q.ev.src?`<cite>${esc(Q.ev.src)}</cite>`:""}</blockquote>`:"")+(alternatives.length?`<details class="decision-alt"><summary>${T("ماذا لو اخترت تصرّفًا آخر؟","What if you chose differently?")}</summary>\n            ${alternatives.map(o=>outcome(o,T("تصرّف غير مناسب","Not recommended"))).join("")}</details>`:"")}const draw=()=>{const Q=qs[i],opts=shuffle(Q.o)
root.querySelector("[data-i]").textContent=i+1
box.innerHTML=`${senior?trail():""}<div class="arc-scn-card" tabindex="-1"><img class="arc-scn-kid" src="/${window.HiraWear(i%2?"salama":"salem")}/pose-${i%3?"point":"raise"}.webp" alt="" draggable="false"><p dir="auto">${esc(Q.s)}</p></div>\n          ${/[؟?][»"”')\]]*\s*$/.test(String(Q.s))?"":`<p class="arc-prompt">${T("ماذا تفعل؟","What would you do?")}</p>`}\n          <div class="arc-opts" data-q="c">${opts.map((o,k)=>`<button class="arc-opt" type="button" data-o="${k}" dir="auto"><span>${esc(o.t)}</span></button>`).join("")}</div>\n          <div class="arc-fb" aria-live="polite"></div>`
if(senior&&i)box.querySelector(".arc-scn-card").focus()
box.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{if(senior&&!b.dataset.confirmed){box.querySelectorAll("[data-o]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)))
const fb=box.querySelector(".arc-fb")
fb.textContent=T("يمكنك تغيير اختيارك قبل اعتماد القرار.","You can change your choice before confirming.")
nextBtn(box,T("اعتمد القرار","Confirm decision"),()=>{b.dataset.confirmed="1"
b.click()})
return}box.querySelectorAll("[data-o]").forEach(x=>{x.disabled=true})
const pick=opts[Number(b.dataset.o)],good=opts.find(o=>o.ok),ok=!!pick.ok
b.classList.add(ok?"ok":"no")
if(!ok)box.querySelector(`[data-o="${opts.indexOf(good)}"]`).classList.add("ok")
if(ok){right++
SND.p("coin")}else{SND.p("no")
noteMiss(Q,opts,good)}choices.push(Q.o.indexOf(pick))
checkpoint({choices})
stage(ok,i+1,n)
root.querySelector("[data-r]").textContent=right
if(senior){const entry={Q,opts,pick,good}
log.push(entry)
box.querySelector(".decision-trail").outerHTML=trail()
box.querySelector(".arc-opts").hidden=true
if(box.querySelector(".arc-prompt"))box.querySelector(".arc-prompt").hidden=true
const fb=box.querySelector(".arc-fb")
fb.innerHTML=explain(entry)
fb.tabIndex=-1
fb.focus({preventScroll:true})
box.querySelector(".arc-scn-card").scrollIntoView({block:"nearest",behavior:reduced()?"instant":"smooth"})}else box.querySelector(".arc-fb").innerHTML=(ok?`<b class="good">${T("أحسنت الاختيار!","Good choice!")}</b>`:`<b class="bad">${T("الأحسن:","Better:")}</b> <span dir="auto">${esc(good.t)}</span>`)+(pick.f?`<p class="arc-tip" dir="auto">${esc(ok?pick.f.replace(/^(أحسنت|صحيح|Well done|Right)!\s*/,""):pick.f)}</p>`:"")+(!ok&&good.f?`<p class="arc-tip" dir="auto">${esc(good.f.replace(/^(أحسنت|صحيح|Well done|Right)!\s*/,""))}</p>`:"")+(Q.ev?`<blockquote class="arc-ev" dir="auto">${esc(Q.ev.t)}${Q.ev.src?`<cite>${esc(Q.ev.src)}</cite>`:""}</blockquote>`:"")
nextBtn(box,i<n-1?T("الموقف التالي ←","Next →"):T("النتيجة ←","Result →"),()=>{i++
if(i<n)draw()
else end()},0)})}
const end=()=>{finish("scenario",right,n,{title:T("ماذا تفعل؟","What would you do?"),medal:"🧭",sub:T(`أحسنت التصرّف في ${right} من ${n} مواقف.`,`${right} of ${n} best choices.`),missed})
if(!senior)return
const summary=document.createElement("section")
summary.className="decision-summary"
summary.innerHTML=`<h3>${T("دفتر قراراتك","Your decisions")}</h3>${log.map((entry,k)=>`<details><summary>${entry.pick.ok?"✓":"↺"} ${k+1} · ${esc(entry.Q.s)}</summary>${explain(entry)}</details>`).join("")}`
const endBox=root.querySelector(".arc-end")
endBox.querySelector(".arc-review")?.remove()
endBox.querySelector(".arc-acts").before(summary)}
for(const index of choices){const Q=qs[i++],opts=Q.o,pick=opts[index],good=opts.find(o=>o.ok)
if(pick.ok)right++
else noteMiss(Q,opts,good)
if(senior)log.push({Q,opts,pick,good})}root.querySelector("[data-r]").textContent=right
if(i===n)end()
else draw()}function offerRecovery(cards){const panel=document.createElement("div")
panel.className="arc-recovery"
const actions=root.querySelector(".arc-acts")
actions.before(panel)
const total=cards.length
let queue=cards.slice()
function show(){panel.innerHTML=`<b role="status">${T("صحّحت","Corrected")} <bdi>${total-queue.length} / ${total}</bdi></b>\n          ${queue.length?`<button type="button" class="arc-btn gold">${T("فرصة التعويض","Second chance")} · ${Math.min(queue.length,5)}</button>`:T("★ أتقنت كل أسئلة التدريب","★ All practice questions correct")}\n          <small>${T("تدريب اختياري لا يغيّر نتيجتك الأصلية","Optional practice keeps your original score")}</small>`
const start=panel.querySelector("button")
if(!start)return
start.onclick=()=>{const saved=[...root.childNodes],remaining=[]
const restore=right=>{root.replaceChildren(...saved)
if(right!==undefined){queue=queue.slice(5).concat(remaining)
show()
SND.p(queue.length?"tick":"cheer")}panel.scrollIntoView({block:"center"})
panel.querySelector("button")?.focus({preventScroll:true})}
reviewRound({cards:queue.slice(0,5),remaining,restore})
root.scrollIntoView({block:"start"})}}show()}function reviewRound(practice){const R=practice||cfg.review,cards=(R.cards||[]).slice(0,15),n=cards.length
let i=0,right=0
const missed=[]
const title=practice?T("فرصة التعويض","Second chance"):R.mission?T("مهمة اليوم","Daily mission"):T("وِرد المراجعة","Daily review")
const back=()=>R.home?R.home():null
if(!n){root.innerHTML=`${hud(title)}<div class="arc-end"><div class="arc-medal">🌿</div><h3>${T("لا بطاقات للمراجعة الآن","Nothing to review right now")}</h3><p class="arc-sub">${T("افتح درسًا والعب ألعابه، وما تخطئ فيه يعود إليك هنا في الوقت المناسب.","Open a lesson and play its games; what you miss comes back here at the right time.")}</p></div>`
bindHud()
return}root.innerHTML=`${hud(title,`<span class="arc-pill">${T("البطاقة","Card")} <b data-i>1</b> / ${n}</span><span class="arc-pill">✓ <b data-r>0</b></span>`)}<div class="arc-qbox"></div>`
bindHud()
if(practice){const backButton=root.querySelector(".arc-back")
if(backButton){backButton.textContent=T("النتيجة الأصلية","Original result")
backButton.classList.add("keep")
backButton.onclick=()=>practice.restore()}}const box=root.querySelector(".arc-qbox")
const when=d=>d<=1?T("تعود إليك غدًا","Comes back tomorrow"):d===3?T("تعود إليك بعد 3 أيام","Comes back in 3 days"):d===7?T("تعود إليك بعد أسبوع","Comes back in a week"):d===14?T("تعود إليك بعد أسبوعين","Comes back in two weeks"):d===30?T("تعود إليك بعد شهر","Comes back in a month"):T("أتقنتها! تعود بعد شهرين للتثبيت","Mastered! One more check in two months")
const answered=(c,ok)=>{const nb=ok?Math.min(6,(c.box||0)+1):1,days=BOXDAYS[nb]
if(ok)right++
else missed.push({prompt:c.q.p||(c.q.t==="sent"?T("رتّب الجملة","Build the sentence"):T("رتّب الخطوات","Order the steps")),solution:c.q.s||(c.q.steps||c.q.w||[]).join(c.q.t==="seq"?" ← ":" ")})
root.querySelector("[data-r]").textContent=right
if(practice){if(!ok)practice.remaining.push(c)
box.querySelector(".arc-fb").insertAdjacentHTML("beforeend",`<p class="arc-tip">${T("تدريب بلا نقاط","Unscored practice")}</p>`)
nextBtn(box,i<n-1?T("التالي","Next"):T("نتيجة التدريب","Practice result"),()=>{if(++i<n)draw()
else practice.restore(right)},0)
return}try{R.onAnswer&&R.onAnswer(c,ok,nb,days)}catch(e){}const fb=box.querySelector(".arc-fb"),tag=document.createElement("p")
tag.className="arc-tip"
tag.textContent=(c.fresh&&ok?T("سؤال جديد من دروسك · ","New question from your lessons · "):"")+"📦 "+when(days)
fb.appendChild(tag)
nextBtn(box,i<n-1?T("التالي ←","Next →"):T("النتيجة ←","Result →"),()=>{i++
if(i<n)draw()
else end()},0)}
const draw=()=>{const c=cards[i],q=c.q
root.querySelector("[data-i]").textContent=i+1
if(q.t==="tf"||q.t==="mcq"){const Q=q.t==="tf"?{type:"tf",prompt:q.p,answer:!!q.a,solution:q.s}:{type:"mcq",prompt:q.p,big:q.big||"",options:shuffle((q.o||[]).map(o=>({t:o.t,icon:o.i,ok:!!o.ok}))),solution:q.s}
box.innerHTML=qHtml(Q)
bindQ(box,Q,ok=>{SND.p(ok?"ok":"no")
answered(c,ok)})}else if(q.t==="seq"){const steps=(q.steps||[]).slice(0,8),m=steps.length,placed=new Array(m).fill(null)
box.innerHTML=`<div class="arc-q"><p class="arc-kind">${T("اضغط الخطوات بترتيبها من الأولى إلى الأخيرة","Tap the steps in order, first to last")}</p>${q.p?`<p class="arc-prompt" dir="auto">${esc(q.p)}</p>`:""}\n            <ol class="arc-slots">${steps.map((_,k)=>`<li data-slot="${k}"><span class="arc-sn">${k+1}</span><span class="arc-st"></span></li>`).join("")}</ol>\n            <div class="arc-steps">${shuffle(steps.map((t,k)=>({t,k}))).map(x=>`<button type="button" class="arc-step" data-k="${x.k}" dir="auto">${esc(x.t)}</button>`).join("")}</div>\n            <div class="arc-acts start"><button class="arc-btn gold" type="button" data-check disabled>${T("تحقّق","Check")}</button></div><div class="arc-fb" aria-live="polite"></div></div>`
const chk=box.querySelector("[data-check]")
const paint=()=>{box.querySelectorAll("[data-slot]").forEach((li,k)=>{li.querySelector(".arc-st").textContent=placed[k]==null?"":steps[placed[k]]
li.classList.toggle("full",placed[k]!=null)})
box.querySelectorAll(".arc-step").forEach(b=>{b.hidden=placed.includes(Number(b.dataset.k))})
chk.disabled=placed.includes(null)}
box.querySelectorAll(".arc-step").forEach(b=>b.onclick=()=>{const s=placed.indexOf(null)
if(s<0)return
placed[s]=Number(b.dataset.k)
SND.p("tick")
paint()})
box.querySelectorAll("[data-slot]").forEach(li=>li.onclick=()=>{if(chk.dataset.done)return
const k=Number(li.dataset.slot)
if(placed[k]==null)return
placed[k]=null
SND.p("flip")
paint()})
chk.onclick=()=>{chk.dataset.done="1"
chk.disabled=true
let good=0
box.querySelectorAll("[data-slot]").forEach((li,k)=>{const g=placed[k]===k
if(g)good++
li.classList.add(g?"ok":"no")})
const ok=good===m,fb=box.querySelector(".arc-fb")
SND.p(ok?"ok":"no")
fb.innerHTML=ok?`<b class="good">${T("ترتيب صحيح كامل!","Perfect order!")}</b>`:`<b class="bad">${T(`${good} من ${m} في مكانها.`,`${good} of ${m} in place.`)}</b><ol class="arc-right">${steps.map(t=>`<li dir="auto">${esc(t)}</li>`).join("")}</ol>`
answered(c,ok)}
paint()}else if(q.t==="sent"){const words=q.w||[],dir=isAr(words.join(" "))?"rtl":"ltr"
box.innerHTML=`<div class="arc-q"><p class="arc-kind">${q.p?esc(q.p):T("رتّب الكلمات لتكوّن جملة صحيحة من الدرس","Put the words in order to make a sentence from the lesson")}</p>\n            <div class="arc-line" dir="${dir}"></div><div class="arc-bank" dir="${dir}">${shuffle(words.map((w,k)=>({w,k}))).map(x=>`<button type="button" class="arc-chip" data-k="${x.k}">${esc(x.w)}</button>`).join("")}</div>\n            <div class="arc-acts start"><button class="arc-btn gold" type="button" data-check disabled>${T("تحقّق","Check")}</button></div><div class="arc-fb" aria-live="polite"></div></div>`
const line=box.querySelector(".arc-line"),bk=box.querySelector(".arc-bank"),chk=box.querySelector("[data-check]")
box.querySelectorAll(".arc-chip").forEach(ch=>ch.onclick=()=>{if(ch.disabled)return;(ch.parentElement===bk?line:bk).appendChild(ch)
SND.p("tick")
chk.disabled=line.children.length!==words.length})
chk.onclick=()=>{const ok=[...line.children].map(x=>x.textContent).join(" ")===words.join(" ")
box.querySelectorAll(".arc-chip").forEach(x=>{x.disabled=true})
chk.disabled=true
line.classList.add(ok?"ok":"no")
SND.p(ok?"ok":"no")
box.querySelector(".arc-fb").innerHTML=ok?`<b class="good">${T("أحسنت! جملة صحيحة","Well done!")}</b>`:`<b class="bad">${T("الصواب:","Correct:")}</b> <span dir="${dir}">${esc(words.join(" "))}</span>`
answered(c,ok)}}else{i++
if(i<n)draw()
else end()}}
const end=()=>finish("review",right,n,{title,medal:right===n?"🌟":"🧠",sub:T(`راجعت ${n===1?"بطاقة واحدة":n===2?"بطاقتين":n<=10?n+" بطاقات":n+" بطاقةً"}، وأصبت في ${right}.${missed.length?" ما أخطأت فيه يعود إليك غدًا.":" ما شاء الله!"}`,`You reviewed ${n} ${n===1?"card":"cards"} and got ${right} right.${missed.length?" What you missed comes back tomorrow.":""}`),missed,againLabel:R.mission?T("المراجعة الكاملة","Full review"):T("🔁 جولة أخرى","🔁 Another round"),menuLabel:T("🏠 صفحتي","🏠 My page"),again:R.again,toMenu:back})
draw()}if(cfg.review)reviewRound()
else if(cfg.only){seniorData(pool())
run(cfg.only)}else menu()
return{menu,pool:()=>({lesson:poolL,unit:poolU})}}return{mount,buildPool,sound:SND,freshCards,flashQ,BOXDAYS}}();
