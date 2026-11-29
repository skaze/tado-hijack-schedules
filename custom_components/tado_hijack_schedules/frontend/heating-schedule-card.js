/* tado-hijack-schedule-card · built from frontend/src · do not edit */
const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s=Symbol(),i=new WeakMap;let o=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==s)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const s=this.t;if(e&&void 0===t){const e=void 0!==s&&1===s.length;e&&(t=i.get(s)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&i.set(s,t))}return t}toString(){return this.cssText}};const r=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return(t=>new o("string"==typeof t?t:t+"",void 0,s))(e)})(t):t,{is:a,defineProperty:n,getOwnPropertyDescriptor:l,getOwnPropertyNames:c,getOwnPropertySymbols:h,getPrototypeOf:d}=Object,p=globalThis,u=p.trustedTypes,_=u?u.emptyScript:"",y=p.reactiveElementPolyfillSupport,f=(t,e)=>t,m={toAttribute(t,e){switch(e){case Boolean:t=t?_:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let s=t;switch(e){case Boolean:s=null!==t;break;case Number:s=null===t?null:Number(t);break;case Object:case Array:try{s=JSON.parse(t)}catch(t){s=null}}return s}},$=(t,e)=>!a(t,e),g={attribute:!0,type:String,converter:m,reflect:!1,useDefault:!1,hasChanged:$};Symbol.metadata??=Symbol("metadata"),p.litPropertyMetadata??=new WeakMap;let b=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=g){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const s=Symbol(),i=this.getPropertyDescriptor(t,s,e);void 0!==i&&n(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){const{get:i,set:o}=l(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:i,set(e){const r=i?.call(this);o?.call(this,e),this.requestUpdate(t,r,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??g}static _$Ei(){if(this.hasOwnProperty(f("elementProperties")))return;const t=d(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(f("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(f("properties"))){const t=this.properties,e=[...c(t),...h(t)];for(const s of e)this.createProperty(s,t[s])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,s]of e)this.elementProperties.set(t,s)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const s=this._$Eu(t,e);void 0!==s&&this._$Eh.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const s=new Set(t.flat(1/0).reverse());for(const t of s)e.unshift(r(t))}else void 0!==t&&e.push(r(t));return e}static _$Eu(t,e){const s=e.attribute;return!1===s?void 0:"string"==typeof s?s:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const s=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((s,i)=>{if(e)s.adoptedStyleSheets=i.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of i){const i=document.createElement("style"),o=t.litNonce;void 0!==o&&i.setAttribute("nonce",o),i.textContent=e.cssText,s.appendChild(i)}})(s,this.constructor.elementStyles),s}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){const s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(void 0!==i&&!0===s.reflect){const o=(void 0!==s.converter?.toAttribute?s.converter:m).toAttribute(e,s.type);this._$Em=t,null==o?this.removeAttribute(i):this.setAttribute(i,o),this._$Em=null}}_$AK(t,e){const s=this.constructor,i=s._$Eh.get(t);if(void 0!==i&&this._$Em!==i){const t=s.getPropertyOptions(i),o="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:m;this._$Em=i;const r=o.fromAttribute(e,t.type);this[i]=r??this._$Ej?.get(i)??r,this._$Em=null}}requestUpdate(t,e,s,i=!1,o){if(void 0!==t){const r=this.constructor;if(!1===i&&(o=this[t]),s??=r.getPropertyOptions(t),!((s.hasChanged??$)(o,e)||s.useDefault&&s.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,s))))return;this.C(t,e,s)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:o},r){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),!0!==o||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),!0===i&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,s]of t){const{wrapped:t}=s,i=this[e];!0!==t||this._$AL.has(e)||void 0===i||this.C(e,void 0,s,i)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};b.elementStyles=[],b.shadowRootOptions={mode:"open"},b[f("elementProperties")]=new Map,b[f("finalized")]=new Map,y?.({ReactiveElement:b}),(p.reactiveElementVersions??=[]).push("2.1.2");const v=globalThis,x=t=>t,w=v.trustedTypes,k=w?w.createPolicy("lit-html",{createHTML:t=>t}):void 0,A="$lit$",S=`lit$${Math.random().toFixed(9).slice(2)}$`,C="?"+S,E=`<${C}>`,z=document,M=()=>z.createComment(""),T=t=>null===t||"object"!=typeof t&&"function"!=typeof t,R=Array.isArray,P="[ \t\n\f\r]",O=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,U=/-->/g,D=/>/g,N=RegExp(`>|${P}(?:([^\\s"'>=/]+)(${P}*=${P}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),H=/'/g,j=/"/g,L=/^(?:script|style|textarea|title)$/i,W=(t=>(e,...s)=>({_$litType$:t,strings:e,values:s}))(1),I=Symbol.for("lit-noChange"),B=Symbol.for("lit-nothing"),F=new WeakMap,q=z.createTreeWalker(z,129);function V(t,e){if(!R(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==k?k.createHTML(e):e}const G=(t,e)=>{const s=t.length-1,i=[];let o,r=2===e?"<svg>":3===e?"<math>":"",a=O;for(let e=0;e<s;e++){const s=t[e];let n,l,c=-1,h=0;for(;h<s.length&&(a.lastIndex=h,l=a.exec(s),null!==l);)h=a.lastIndex,a===O?"!--"===l[1]?a=U:void 0!==l[1]?a=D:void 0!==l[2]?(L.test(l[2])&&(o=RegExp("</"+l[2],"g")),a=N):void 0!==l[3]&&(a=N):a===N?">"===l[0]?(a=o??O,c=-1):void 0===l[1]?c=-2:(c=a.lastIndex-l[2].length,n=l[1],a=void 0===l[3]?N:'"'===l[3]?j:H):a===j||a===H?a=N:a===U||a===D?a=O:(a=N,o=void 0);const d=a===N&&t[e+1].startsWith("/>")?" ":"";r+=a===O?s+E:c>=0?(i.push(n),s.slice(0,c)+A+s.slice(c)+S+d):s+S+(-2===c?e:d)}return[V(t,r+(t[s]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),i]};class X{constructor({strings:t,_$litType$:e},s){let i;this.parts=[];let o=0,r=0;const a=t.length-1,n=this.parts,[l,c]=G(t,e);if(this.el=X.createElement(l,s),q.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(i=q.nextNode())&&n.length<a;){if(1===i.nodeType){if(i.hasAttributes())for(const t of i.getAttributeNames())if(t.endsWith(A)){const e=c[r++],s=i.getAttribute(t).split(S),a=/([.?@])?(.*)/.exec(e);n.push({type:1,index:o,name:a[2],strings:s,ctor:"."===a[1]?Y:"?"===a[1]?tt:"@"===a[1]?et:Q}),i.removeAttribute(t)}else t.startsWith(S)&&(n.push({type:6,index:o}),i.removeAttribute(t));if(L.test(i.tagName)){const t=i.textContent.split(S),e=t.length-1;if(e>0){i.textContent=w?w.emptyScript:"";for(let s=0;s<e;s++)i.append(t[s],M()),q.nextNode(),n.push({type:2,index:++o});i.append(t[e],M())}}}else if(8===i.nodeType)if(i.data===C)n.push({type:2,index:o});else{let t=-1;for(;-1!==(t=i.data.indexOf(S,t+1));)n.push({type:7,index:o}),t+=S.length-1}o++}}static createElement(t,e){const s=z.createElement("template");return s.innerHTML=t,s}}function K(t,e,s=t,i){if(e===I)return e;let o=void 0!==i?s._$Co?.[i]:s._$Cl;const r=T(e)?void 0:e._$litDirective$;return o?.constructor!==r&&(o?._$AO?.(!1),void 0===r?o=void 0:(o=new r(t),o._$AT(t,s,i)),void 0!==i?(s._$Co??=[])[i]=o:s._$Cl=o),void 0!==o&&(e=K(t,o._$AS(t,e.values),o,i)),e}class Z{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??z).importNode(e,!0);q.currentNode=i;let o=q.nextNode(),r=0,a=0,n=s[0];for(;void 0!==n;){if(r===n.index){let e;2===n.type?e=new J(o,o.nextSibling,this,t):1===n.type?e=new n.ctor(o,n.name,n.strings,this,t):6===n.type&&(e=new st(o,this,t)),this._$AV.push(e),n=s[++a]}r!==n?.index&&(o=q.nextNode(),r++)}return q.currentNode=z,i}p(t){let e=0;for(const s of this._$AV)void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}}class J{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=B,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=K(this,t,e),T(t)?t===B||null==t||""===t?(this._$AH!==B&&this._$AR(),this._$AH=B):t!==this._$AH&&t!==I&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>R(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==B&&T(this._$AH)?this._$AA.nextSibling.data=t:this.T(z.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:s}=t,i="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=X.createElement(V(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{const t=new Z(i,this),s=t.u(this.options);t.p(e),this.T(s),this._$AH=t}}_$AC(t){let e=F.get(t.strings);return void 0===e&&F.set(t.strings,e=new X(t)),e}k(t){R(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let s,i=0;for(const o of t)i===e.length?e.push(s=new J(this.O(M()),this.O(M()),this,this.options)):s=e[i],s._$AI(o),i++;i<e.length&&(this._$AR(s&&s._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=x(t).nextSibling;x(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class Q{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,o){this.type=1,this._$AH=B,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=o,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=B}_$AI(t,e=this,s,i){const o=this.strings;let r=!1;if(void 0===o)t=K(this,t,e,0),r=!T(t)||t!==this._$AH&&t!==I,r&&(this._$AH=t);else{const i=t;let a,n;for(t=o[0],a=0;a<o.length-1;a++)n=K(this,i[s+a],e,a),n===I&&(n=this._$AH[a]),r||=!T(n)||n!==this._$AH[a],n===B?t=B:t!==B&&(t+=(n??"")+o[a+1]),this._$AH[a]=n}r&&!i&&this.j(t)}j(t){t===B?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class Y extends Q{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===B?void 0:t}}class tt extends Q{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==B)}}class et extends Q{constructor(t,e,s,i,o){super(t,e,s,i,o),this.type=5}_$AI(t,e=this){if((t=K(this,t,e,0)??B)===I)return;const s=this._$AH,i=t===B&&s!==B||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,o=t!==B&&(s===B||i);i&&this.element.removeEventListener(this.name,this,s),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class st{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){K(this,t)}}const it=v.litHtmlPolyfillSupport;it?.(X,J),(v.litHtmlVersions??=[]).push("3.3.3");const ot=globalThis;class rt extends b{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,s)=>{const i=s?.renderBefore??e;let o=i._$litPart$;if(void 0===o){const t=s?.renderBefore??null;i._$litPart$=o=new J(e.insertBefore(M(),t),t,void 0,s??{})}return o._$AI(t),o})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return I}}rt._$litElement$=!0,rt.finalized=!0,ot.litElementHydrateSupport?.({LitElement:rt});const at=ot.litElementPolyfillSupport;at?.({LitElement:rt}),(ot.litElementVersions??=[]).push("4.2.2");const nt=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"],lt={monday:"Mon",tuesday:"Tue",wednesday:"Wed",thursday:"Thu",friday:"Fri",saturday:"Sat",sunday:"Sun"},ct=1440,ht=15;function dt(t){const e={};for(const s of nt)e[s]=t[s].map(t=>[t[0],t[1],t[2]]);return e}function pt(t){const e=t.filter(t=>t[1]>t[0]).map(t=>[t[0],t[1],null===t[2]?null:Math.round(10*t[2])/10]).sort((t,e)=>t[0]-e[0]),s=[];let i=0;for(const[t,o,r]of e){const e=Math.max(t,i);e>i&&s.push([i,e,null]),o>e&&s.push([e,o,r]),i=Math.max(i,o)}i<ct&&s.push([i,ct,null]);const o=[];for(const t of s){const e=o[o.length-1];e&&e[2]===t[2]?e[1]=t[1]:o.push([t[0],t[1],t[2]])}return o}function ut(t,e){const s=pt(t),i=pt(e);return s.length===i.length&&s.every((t,e)=>t.every((t,s)=>t===i[e][s]))}function _t(t,e){return t&&e?nt.filter(s=>!ut(t[s],e[s])):[...nt]}const yt=["one_day","three_day","seven_day"],ft={one_day:"Mon–Sun",three_day:"Mon–Fri · Sat · Sun",seven_day:"Each day"},mt=["monday","tuesday","wednesday","thursday","friday"];function $t(t){return"one_day"===t?[[...nt]]:"three_day"===t?[[...mt],["saturday"],["sunday"]]:nt.map(t=>[t])}function gt(t,e){return $t(t).find(t=>t.includes(e))??[e]}function bt(t){return 1===t.length?lt[t[0]]:`${lt[t[0]]}–${lt[t[t.length-1]]}`}function vt(t,e){return $t(e).every(e=>e.every(s=>ut(t[s],t[e[0]])))}function xt(t){return yt.find(e=>vt(t,e))??"seven_day"}function wt(t,e,s){const i=dt(t);for(const t of e)i[t]=s.map(t=>[t[0],t[1],t[2]]);return i}function kt(t){return Math.round(t/ht)*ht}function At(t,e,s){if(e<0||e>=t.length-1)return t;const i=t[e][0]+ht,o=t[e+1][1]-ht,r=Math.min(o,Math.max(i,kt(s))),a=t.map(t=>[t[0],t[1],t[2]]);return a[e][1]=r,a[e+1][0]=r,a}function St(t){if(t>=ct)return"24:00";const e=Math.floor(t/60),s=t%60;return`${String(e).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function Ct(t){const e=Math.floor(t/60),s=t%60;return e?s?`${e} h ${String(s).padStart(2,"0")}`:`${e} h`:`${s} min`}const Et=["#9ecae1","#a6dbd4","#b8e0b0","#d9e8a0","#f3e08a","#f8c77e","#f5a36f","#ef8a6a","#e46c6c"];function zt(t){if(null===t)return"var(--ths-off, rgba(127,127,127,0.18))";const e=Math.min(Et.length-1,Math.max(0,Math.floor(t)-13));return Et[e]}const Mt="tado_hijack_schedules",Tt={in_sync:"In sync with Tado",pending:"Waiting to send",pushing:"Sending to Tado",conflict:"Conflict",error:"Error",waiting_for_tado:"Waiting for Tado plan"};function Rt(t){const e=new Intl.DateTimeFormat("en-GB",{timeZone:t,weekday:"long",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date),s=t=>e.find(e=>e.type===t)?.value??"";return{day:s("weekday").toLowerCase(),minute:60*Number(s("hour"))+Number(s("minute"))}}class Pt extends rt{constructor(){super(...arguments),this._zones=[],this._day="monday",this._room=null,this._selected=null,this._drafts={},this._copyOpen=!1,this._copyDays=[],this._copyRooms=[],this._copyScope="group",this._saving=!1,this._error=null,this._now=0,this._drag=null,this._active=null,this._editorWidth=0,this._dayInit=!1}static getStubConfig(){return{type:"custom:tado-hijack-schedule-card",title:"Heating schedule"}}setConfig(t){this._config={min_temp:12,max_temp:22,quick_temps:[16,18,19,20,21],...t}}getCardSize(){return 2+Math.ceil(this._zones.length/2)}connectedCallback(){super.connectedCallback(),this._timer=window.setInterval(()=>this._now=Date.now(),6e4),this.hass&&this._subscribe()}updated(){const t=this.renderRoot.querySelector(".editor");t&&(this._resize??=new ResizeObserver(([t])=>{const e=Math.round(t.contentRect.width);e&&e!==this._editorWidth&&(this._editorWidth=e)}),this._resize.observe(t))}disconnectedCallback(){super.disconnectedCallback(),this._resize?.disconnect(),this._resize=void 0,window.clearInterval(this._timer),this._unsub?.then(t=>t()).catch(()=>{}),this._unsub=void 0}willUpdate(t){t.has("hass")&&this.hass&&(this._dayInit||(this._day=Rt(this.hass.config.time_zone).day,this._dayInit=!0),this._subscribe())}_subscribe(){this.hass&&!this._unsub&&(this._unsub=this.hass.connection.subscribeMessage(t=>this._zones=t.zones,{type:`${Mt}/subscribe`}),this._unsub.catch(t=>{this._error=`Can't load schedules: ${t?.message??t}`,this._unsub=void 0}))}get _visible(){const t=this._config.zones;return t?this._zones.filter(e=>t.includes(e.climate)):this._zones}_zone(t){return this._zones.find(e=>e.climate===t)}_week(t){return this._drafts[t.climate]?.week??t.week}_layout(t){return this._drafts[t.climate]?.layout??t.layout??"seven_day"}_awaySaved(t){if(!t.away_entity)return null;const e=this.hass?.states[t.away_entity];if(!e)return t.away_temperature;const s=Number(e.state);return""!==e.state&&Number.isFinite(s)?s:null}_earlySaved(t){const e=t.early_start;if(!e)return null;const s=this.hass?.states[e.entity];return s?"on"===s.state||"off"!==s.state&&null:e.on}_earlyOn(t){return this._drafts[t.climate]?.early??this._earlySaved(t)??!1}_warmUps(t,e,s){const i=t.early_start;if(!i||!this._earlyOn(t))return[];const o=this._currentTemp(t),r=function(t,e,s){const i=[];for(let o=1;o<t.length;o++){const[r,,a]=t[o],n=t[o-1][2];if(null===a||null!==n&&a<=n)continue;const l=a-(n??Math.min(s,a));if(l<=0||e<=0)continue;const c=l/e*60;if(c<5)continue;const h=Math.min(180,5*Math.round(c/5));i.push({block:r,target:a,from:Math.max(0,r-h),seen:!1})}return i}(s,i.rate,o??Math.max(...s.map(t=>t[2]??0))-3),a=[...i.observed].sort((t,e)=>e.date.localeCompare(t.date));return r.map(t=>{const s=a.find(s=>(t=>{const[e,s,i]=t.split("-").map(Number);return nt[(new Date(e,s-1,i).getDay()+6)%7]})(s.date)===e&&s.block===t.block&&s.target===t.target);return s?{...t,from:s.start,seen:!0}:t})}_away(t){return this._drafts[t.climate]?.away??this._awaySaved(t)}_changes(t){const e=this._drafts[t.climate];return{days:e?.week?_t(t.week,e.week):[],layout:void 0!==e?.layout&&e.layout!==t.layout,away:void 0!==e?.away&&e.away!==this._awaySaved(t),early:void 0!==e?.early&&e.early!==this._earlySaved(t)}}_dirty(t){const e=this._changes(t);return e.days.length>0||e.layout||e.away||e.early}_patch(t,e){this._drafts={...this._drafts,[t]:{...this._drafts[t],...e}}}_group(t){return gt(this._layout(t),this._day)}_editGroup(t,e){const s=this._week(t);s&&this._patch(t.climate,{week:wt(s,this._group(t),e)})}_setLayout(t,e){const s=this._week(t);if(!s)return;const i={layout:e};vt(s,e)||(i.week=function(t,e,s){const i=dt(t);for(const o of $t(e)){const e=o.includes(s)?s:o[0];for(const s of o)i[s]=t[e].map(t=>[t[0],t[1],t[2]])}return i}(s,e,this._day)),this._patch(t.climate,i),this._selected=null}_setAway(t,e){this._patch(t.climate,{away:Math.round(10*e)/10})}_currentTemp(t){const e=this._config.sensors?.[t.climate],s=e?this.hass?.states[e]:this.hass?.states[t.climate];if(!s)return null;const i=Number(e?s.state:s.attributes.current_temperature);return Number.isFinite(i)?i:null}get _isAdmin(){return this.hass?.user?.is_admin??!1}async _save(){if(!this.hass)return;const t=this._zones.filter(t=>this._dirty(t));this._saving=!0,this._error=null;try{for(const e of t){const t=this._drafts[e.climate],s=this._changes(e),i={type:`${Mt}/save`,climate:e.climate};if(s.layout&&(i.layout=t.layout),s.away&&(i.away_temperature=t.away),s.early&&(i.early_start=t.early),s.days.length&&t.week){const e={};for(const s of nt)e[s]=pt(t.week[s]);i.week=e}await this.hass.callWS(i);const{[e.climate]:o,...r}=this._drafts;this._drafts=r}}catch(t){this._error=t?.message??String(t)}finally{this._saving=!1}}_discard(){this._drafts={},this._selected=null,this._closeCopy()}_closeCopy(){this._copyOpen=!1,this._copyDays=[],this._copyRooms=[],this._copyScope="group"}_applyCopy(){const t=this._room?this._zone(this._room):void 0,e=t&&this._week(t);if(!t||!e)return;const s=this._layout(t);if("week"===this._copyScope){for(const t of this._copyRooms)this._patch(t,{week:dt(e),layout:s});return void this._closeCopy()}const i=e[this._day],o=[...new Set(this._copyDays.flatMap(t=>gt(s,t)))];o.length&&this._patch(t.climate,{week:wt(e,o,i)});const r=[...new Set([...this._group(t),...o])];for(const t of this._copyRooms){const e=this._zone(t),s=e&&this._week(e);if(!e||!s)continue;const o=wt(s,r,i),a={week:o};vt(o,this._layout(e))||(a.layout=xt(o)),this._patch(t,a)}this._closeCopy()}_startDrag(t,e){t.preventDefault(),t.stopPropagation();const s=t.currentTarget.closest(".editor");this._drag={index:e,el:s},this._active=e,t.currentTarget.setPointerCapture(t.pointerId)}_onDrag(t){if(!this._drag||!this._room)return;const e=this._drag.el.getBoundingClientRect(),s=(t.clientX-e.left)/e.width*ct,i=this._zone(this._room),o=i&&this._week(i);i&&o&&this._editGroup(i,At(o[this._day],this._drag.index,s))}_endDrag(){this._drag&&(this._active=null),this._drag=null}_keyBoundary(t,e,s,i){const o={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1}[t.key];o&&(t.preventDefault(),this._editGroup(e,At(s,i,s[i][1]+o*(t.shiftKey?60:15))))}_renderReadout(t){const e=this._active;if(null===e||!t[e]||!t[e+1])return B;const s=t[e][1],i=s/ct*100;return W`<div class="readout ${i<14?"start":i>86?"end":"mid"}" style="left:${i}%" aria-hidden="true">
      <span class="readout-time">${St(s)}</span>
      <span class="readout-lens">
        <span><i style="background:${zt(t[e][2])}"></i>${Ct(s-t[e][0])}</span>
        <span>${Ct(t[e+1][1]-s)}<i style="background:${zt(t[e+1][2])}"></i></span>
      </span>
    </div>`}_renderDims(t,e){const s=this._editorWidth||400,i=[0,...t.map(t=>t[1])],o=[],r=i.map((t,e)=>{const r=t/ct*s,a=0===e?r:e===i.length-1?r-36:r-18;let n=o.findIndex(t=>t<=a);return-1===n&&(n=o.length,o.push(0)),o[n]=a+36,{m:t,k:e,lane:n}}),a=this._active,n=14*o.length;return W`<div class="dims" style="height:${n+20}px" aria-hidden="true">
      ${t.map(([t,i,o],r)=>{const a=(i-t)/ct*s;return W`<div
          class="dim ${r===this._selected?"sel":""} ${a<14?"tiny":""}"
          style="left:${t/ct*100}%;width:${(i-t)/ct*100}%;top:${n+4}px"
          @click=${()=>e&&(this._selected=r===this._selected?null:r)}
        >
          <i class="ah l"></i><i class="ah r"></i>
          ${a>=(l=i-t,6*Ct(l).length+18)?W`<span>${Ct(i-t)}</span>`:B}
        </div>`;var l})}
      ${r.map(({m:t,k:e,lane:s})=>{const o=null!==a&&e===a+1,r=0===e?"first":e===i.length-1?"last":"";return W`<span class="tick ${r} ${o?"lit":""}"
          style="left:${t/ct*100}%;top:${14*s}px;--drop:${n-14*s+4}px">
          ${St(t)}
        </span>`})}
    </div>`}render(){if(!this._config)return W``;const t=this._room?this._zones.find(t=>t.climate===this._room):void 0;return W`
      <ha-card>
        ${t?this._renderRoom(t):this._renderHouse()}
        ${this._renderFooter()}
      </ha-card>
    `}_renderDays(t=nt.map(t=>[t])){const e=this.hass?Rt(this.hass.config.time_zone).day:null;return W`<div class="chips" role="tablist">
      ${t.map(t=>{const s=t.includes(this._day);return W`<button
          role="tab"
          aria-selected=${s}
          class="chip ${s?"on":""} ${e&&t.includes(e)?"today":""}"
          @click=${()=>{s||(this._day=t[0]),this._selected=null}}
        >
          ${bt(t)}
        </button>`})}
    </div>`}_axis(){return W`<div class="axis"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>`}_nowLine(t=[this._day]){if(!this.hass)return B;this._now;const e=Rt(this.hass.config.time_zone);return t.includes(e.day)?W`<div class="now" style="left:${e.minute/ct*100}%"></div>`:B}_overall(){const t=this._visible,e=t.find(t=>"error"===t.status||"conflict"===t.status),s=t.find(t=>["pending","pushing","waiting_for_tado"].includes(t.status)),i=e??s,o=e?"err":s?"busy":"ok",r=i?`${i.name}: ${Tt[i.status]??i.status}`:Tt.in_sync;return W`<span class="status ${o}" title=${i?.message??""}>${r}</span>`}_renderHouse(){return W`
      <div class="head">
        <span class="title">${this._config.title??"Heating schedule"}</span>
        ${this._overall()}
      </div>
      ${this._renderDays()}
      <div class="grid">
        <span></span>${this._axis()}<span></span>
        ${this._visible.map(t=>{const e=this._week(t),s=this._currentTemp(t),i=this._changes(t).days.includes(this._day);return W`
            <button class="name" @click=${()=>this._openRoom(t)}>
              ${t.name}${i?W`<span class="dot" title="Unsaved"></span>`:B}
            </button>
            <div class="bar" @click=${()=>this._openRoom(t)}>
              ${e?e[this._day].map(([t,e,s])=>W`<div
                      class="seg ${null===s?"off":""}"
                      style="left:${t/ct*100}%;width:${(e-t)/ct*100}%;background:${zt(s)}"
                      title="${St(t)}–${St(e)} ${null===s?"off":`${s} °C`}"
                    >
                      ${e-t>=150?null===s?"off":s:""}
                    </div>`):W`<div class="seg missing">${t.message??"No schedule"}</div>`}
              ${e?this._warmUps(t,this._day,e[this._day]).map(t=>W`<div class="warm ${t.seen?"seen":"est"}"
                      style="left:${t.from/ct*100}%;width:${(t.block-t.from)/ct*100}%;--warm:${zt(t.target)}"
                      title="${t.seen?"Heating came on":"Heating expected from"} ${St(t.from)} for ${t.target}° at ${St(t.block)}"></div>`):B}
              ${this._nowLine()}
            </div>
            <span class="cur ${"in_sync"===t.status?"":"warn"}" title=${t.message??""}>
              ${"in_sync"!==t.status?"!":null!==s?`${s.toFixed(1)}°`:""}
            </span>
          `})}
      </div>
      <div class="legend">
        ${[null,14,15,16,17,18,19,20,21].map(t=>W`<span><i style="background:${zt(t)}"></i>${null===t?"Off":t}</span>`)}
      </div>
    `}_openRoom(t){this._room=t.climate,this._selected=null,this._closeCopy()}_renderRoom(t){const e=this._week(t),s=this._currentTemp(t),i=this._config.min_temp??12,o=this._config.max_temp??22,r=t=>null===t?14:22+(Math.min(o,Math.max(i,t))-i)/(o-i)*78,a=e?.[this._day]??[],n=this._isAdmin&&!!e,l=this._layout(t),c=this._group(t),h=!!e&&c.some(t=>!ut(e[t],e[this._day]));return W`
      <div class="head">
        <button class="back" aria-label="Back to house" @click=${()=>this._room=null}>‹</button>
        <span class="title">${t.name}</span>
        <span class="status ${"in_sync"===t.status?"ok":"error"===t.status||"conflict"===t.status?"err":"busy"}"
          title=${t.message??""}>${Tt[t.status]??t.status}</span>
      </div>
      ${this._renderLayout(t,l,n)}
      ${this._renderDays($t(l))}
      ${h?W`<div class="note">${bt(c)} aren't all the same in Tado. Showing
            ${lt[this._day]}; an edit here applies to all of ${bt(c)}.</div>`:B}
      ${t.message&&"in_sync"!==t.status?W`<div class="note ${"error"===t.status?"err":""}">${t.message}</div>`:B}
      ${n?W`<div class="hint">Drag a boundary to move it in 15-minute steps. Tap a block to change it.</div>`:W`<div class="hint">${this._isAdmin?"No schedule yet.":"Read only: an admin can edit."}</div>`}
      <div class="editor" @pointermove=${this._onDrag} @pointerup=${this._endDrag} @pointercancel=${this._endDrag}>
        ${a.map(([t,e,s],i)=>W`<div
            class="blk ${i===this._selected?"sel":""} ${null===s?"off":""}"
            style="left:${t/ct*100}%;width:${(e-t)/ct*100}%;height:${r(s)}%;background:${zt(s)}"
            @click=${()=>n&&(this._selected=i===this._selected?null:i)}
            title="${St(t)}–${St(e)}"
          >
            <span>${e-t>=60?null===s?"off":`${s}°`:""}</span>
          </div>`)}
        ${n?a.slice(0,-1).map(([,e],s)=>W`<div
                class="handle"
                style="left:${e/ct*100}%"
                role="slider"
                tabindex="0"
                aria-label="Change from ${null===a[s][2]?"off":`${a[s][2]}°`} to ${null===a[s+1][2]?"off":`${a[s+1][2]}°`}"
                aria-valuemin="0"
                aria-valuemax=${ct}
                aria-valuenow=${e}
                aria-valuetext=${St(e)}
                @pointerdown=${t=>this._startDrag(t,s)}
                @focus=${()=>this._active=s}
                @blur=${()=>!this._drag&&(this._active=null)}
                @keydown=${e=>this._keyBoundary(e,t,a,s)}
              ></div>`):B}
        ${this._warmUps(t,this._day,a).map(t=>W`<div class="warm ${t.seen?"seen":"est"}"
            style="left:${t.from/ct*100}%;width:${(t.block-t.from)/ct*100}%;height:${r(t.target)}%;--warm:${zt(t.target)}">
            <span class="warm-at">${t.seen?"":"~"}${St(t.from)}</span>
          </div>`)}
        ${null!==s&&s>=i&&s<=o?W`<div class="curline" style="bottom:${r(s)}%" title="Now ${s}°"></div>`:B}
        ${this._nowLine(c)}
        ${n?this._renderReadout(a):B}
      </div>
      ${a.length?this._renderDims(a,n):this._axis()}
      ${n&&null!==this._selected&&a[this._selected]?this._renderBlockPanel(t,a,this._selected):B}
      ${n?this._renderCopy(t):B}
      ${this._renderEarly(t)}
      ${this._renderAway(t)}
    `}_renderLayout(t,e,s){return W`<div class="chips layout" role="radiogroup" aria-label="Day layout">
      <span class="lbl">Days</span>
      ${yt.map(i=>W`<button
          role="radio"
          aria-checked=${i===e}
          class="chip ${i===e?"on":""}"
          ?disabled=${!s}
          title=${"seven_day"===i?"Edit each day separately":`Edit ${ft[i]} together`}
          @click=${()=>i!==e&&this._setLayout(t,i)}
        >
          ${ft[i]}
        </button>`)}
    </div>`}_renderEarly(t){const e=t.early_start;if(!e)return B;const s=this._earlySaved(t),i=this._earlyOn(t),o=e.samples>0?`learned from ${e.samples} warm-up${1===e.samples?"":"s"}: about ${e.rate} °C an hour`:`about ${e.rate} °C an hour until Tado has been seen warming this room`;return W`<div class="panel early">
      <div class="away-row">
        <span>
          <span class="panel-head">Early start</span><br />
          <span class="away-val">${null===s?"Not reported by Tado yet":i?"On":"Off"}</span>
          ${this._changes(t).early?W`<span class="dot" title="Unsaved"></span>`:B}
        </span>
        ${this._isAdmin&&null!==s?W`<span class="chips" role="radiogroup" aria-label="Early start">
              <button role="radio" aria-checked=${!i} class="chip ${i?"":"on"}" @click=${()=>this._patch(t.climate,{early:!1})}>Off</button>
              <button role="radio" aria-checked=${i} class="chip ${i?"on":""}" @click=${()=>this._patch(t.climate,{early:!0})}>On</button>
            </span>`:B}
      </div>
      <div class="hint">
        Tado starts heating early so the room is warm when a block begins.
        ${i?W`<span class="key"><i class="sw est"></i>~ time: estimated start, ${o}</span>
              <span class="key"><i class="sw seen"></i>Time in bold: when Tado was seen starting</span>`:B}
      </div>
    </div>`}_renderAway(t){if(!t.away_entity)return B;const e=this._awaySaved(t),s=this._away(t),i=null!==e,o=i?0===s?"Frost protection":`${s} °C`:"Not reported by Tado yet",r=t.step||.5;return W`<div class="panel away">
      <div class="away-row">
        <span>
          <span class="panel-head">Away temperature</span><br />
          <span class="away-val">${o}</span>
          ${this._changes(t).away?W`<span class="dot" title="Unsaved"></span>`:B}
        </span>
        ${this._isAdmin&&i&&null!==s?W`<span class="chips">
              <button class="chip ${0===s?"on":""}" @click=${()=>this._setAway(t,0)}>Frost protection</button>
              <button class="chip" aria-label="Cooler away temperature" ?disabled=${0===s} @click=${()=>this._setAway(t,!s||s-r<5?0:s-r)}>−</button>
              <button class="chip" aria-label="Warmer away temperature" ?disabled=${s>=25} @click=${()=>this._setAway(t,!s||s<5?5:Math.min(25,s+r))}>+</button>
            </span>`:B}
      </div>
      <div class="hint">What Tado heats to when everyone is out, as set in Tado. Frost protection only heats to stop pipes freezing.</div>
    </div>`}_renderBlockPanel(t,e,s){const[i,o,r]=e[s],a=t.step||.5,n=i=>this._editGroup(t,function(t,e,s){const i=t.map(t=>[t[0],t[1],t[2]]);return i[e][2]=s,i}(e,s,i)),l=r??18;return W`<div class="panel">
      <div class="panel-head">${St(i)}–${St(o)} · ${null===r?"off":`${r} °C`}</div>
      <div class="chips">
        <button class="chip ${null===r?"on":""}" @click=${()=>n(null)}>Off</button>
        ${(this._config.quick_temps??[]).map(t=>W`<button class="chip ${r===t?"on":""}" @click=${()=>n(t)}>${t}</button>`)}
        <button class="chip" aria-label="Cooler" @click=${()=>n(Math.max(t.min_temp,l-a))}>−</button>
        <button class="chip" aria-label="Warmer" @click=${()=>n(Math.min(t.max_temp,l+a))}>+</button>
      </div>
      <div class="chips">
        <button class="chip" ?disabled=${o-i<30}
          @click=${()=>this._editGroup(t,function(t,e){const[s,i,o]=t[e];if(i-s<30)return t;const r=Math.min(i-ht,Math.max(s+ht,kt((s+i)/2))),a=t.map(t=>[t[0],t[1],t[2]]);return a.splice(e,1,[s,r,o],[r,i,o]),a}(e,s))}>Split</button>
        <button class="chip" ?disabled=${s>=e.length-1}
          @click=${()=>this._editGroup(t,function(t,e){if(e<0||e>=t.length-1)return t;const s=t.map(t=>[t[0],t[1],t[2]]);return s[e][1]=s[e+1][1],s.splice(e+1,1),s}(e,s))}>Merge with next</button>
      </div>
    </div>`}_renderCopy(t){const e=this._group(t);if(!this._copyOpen)return W`<div class="row"><button class="btn" @click=${()=>this._copyOpen=!0}>
        Copy…</button></div>`;const s=(t,e)=>t.includes(e)?t.filter(t=>t!==e):[...t,e],i="week"===this._copyScope,o=$t(this._layout(t)).filter(t=>!t.includes(this._day)),r=this._zones.filter(e=>e.climate!==t.climate&&e.week),a=i?this._copyRooms.length>0:this._copyDays.length>0||this._copyRooms.length>0;return W`<div class="panel">
      <div class="panel-head">Copy from ${t.name}</div>
      <div class="chips" role="radiogroup" aria-label="What to copy">
        <button role="radio" aria-checked=${!i} class="chip ${i?"":"on"}"
          @click=${()=>this._copyScope="group"}>${bt(e)}</button>
        <button role="radio" aria-checked=${i} class="chip ${i?"on":""}"
          @click=${()=>{this._copyScope="week",this._copyDays=[]}}>Whole week</button>
      </div>
      ${!i&&o.length?W`<div class="panel-head">to</div>
            <div class="chips">
              ${o.map(t=>W`<button class="chip ${this._copyDays.includes(t[0])?"on":""}"
                  @click=${()=>this._copyDays=s(this._copyDays,t[0])}>${bt(t)}</button>`)}
            </div>`:B}
      <div class="panel-head">
        ${i?"to rooms (their whole week and day layout are replaced)":o.length?"and the same days in":"to the same days in"}
      </div>
      <div class="chips">
        ${r.map(t=>W`<button class="chip ${this._copyRooms.includes(t.climate)?"on":""}"
            @click=${()=>this._copyRooms=s(this._copyRooms,t.climate)}>${t.name}</button>`)}
        ${r.length>1?W`<button class="chip" @click=${()=>this._copyRooms=this._copyRooms.length===r.length?[]:r.map(t=>t.climate)}>
              ${this._copyRooms.length===r.length?"None":"All rooms"}</button>`:B}
      </div>
      <div class="row">
        <button class="btn" @click=${this._closeCopy}>Cancel</button>
        <button class="btn primary" ?disabled=${!a} @click=${this._applyCopy}>Copy</button>
      </div>
    </div>`}_describe(t,e){const s=[];if(e.layout&&s.push(`layout ${ft[this._layout(t)]}`),e.days.length){const i=$t(this._layout(t)).flatMap(t=>t.every(t=>e.days.includes(t))?[bt(t)]:t.filter(t=>e.days.includes(t)).map(t=>lt[t]));s.push(`schedule ${i.join(", ")}`)}if(e.away){const e=this._away(t);s.push("away "+(0===e?"frost protection":`${e} °C`))}return e.early&&s.push("early start "+(this._earlyOn(t)?"on":"off")),s.join("; ")}_renderFooter(){const t=this._zones.map(t=>({z:t,c:this._changes(t)})).filter(({c:t})=>t.days.length||t.layout||t.away||t.early);return t.length||this._error?W`
      ${t.length?W`<div class="changes">
            <div class="panel-head">Unsaved changes</div>
            ${t.map(({z:t,c:e})=>W`<div>${t.name}: ${this._describe(t,e)}</div>`)}
          </div>`:B}
      ${this._error?W`<div class="note err">${this._error}</div>`:B}
      ${t.length?W`<div class="row">
            <button class="btn" @click=${this._discard}>Discard</button>
            <button class="btn primary" ?disabled=${this._saving} @click=${this._save}>
              ${this._saving?"Saving…":"Save to Tado"}
            </button>
          </div>`:B}
    `:B}}Pt.properties={hass:{attribute:!1},_config:{state:!0},_zones:{state:!0},_day:{state:!0},_room:{state:!0},_selected:{state:!0},_drafts:{state:!0},_copyOpen:{state:!0},_copyDays:{state:!0},_copyRooms:{state:!0},_copyScope:{state:!0},_saving:{state:!0},_error:{state:!0},_now:{state:!0},_active:{state:!0},_editorWidth:{state:!0}},Pt.styles=((t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,s,i)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[i+1],t[0]);return new o(i,t,s)})`
    ha-card { padding: 12px 14px 14px; }
    button { font: inherit; color: inherit; }
    .head { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
    .title { font-size: 16px; font-weight: 500; flex: 1; }
    .back { border: none; background: none; font-size: 22px; line-height: 1; padding: 0 4px; cursor: pointer; }
    .status { font-size: 12px; }
    .status.ok { color: var(--success-color, #43a047); }
    .status.busy { color: var(--warning-color, #ffa000); }
    .status.err { color: var(--error-color, #db4437); }
    .chips { display: flex; flex-wrap: wrap; gap: 6px; margin: 6px 0; }
    .chip {
      font-size: 12px; padding: 4px 10px; border-radius: 14px; cursor: pointer;
      border: 1px solid var(--divider-color, rgba(127,127,127,.4)); background: none;
      color: var(--secondary-text-color);
    }
    .chip.on { background: var(--primary-color); border-color: var(--primary-color); color: var(--text-primary-color, #fff); }
    .chip.today:not(.on) { border-color: var(--primary-color); }
    .chip:disabled { opacity: .4; cursor: default; }
    .grid { display: grid; grid-template-columns: minmax(64px, 26%) minmax(0, 1fr) 34px; gap: 5px 6px; align-items: center; margin-top: 6px; }
    .axis { display: flex; justify-content: space-between; font-size: 11px; color: var(--secondary-text-color); }
    .name { border: none; background: none; text-align: left; font-size: 13px; color: var(--secondary-text-color); padding: 0; cursor: pointer; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .dot { display: inline-block; width: 6px; height: 6px; border-radius: 50%; background: var(--warning-color, #ffa000); margin-left: 4px; vertical-align: middle; }
    .bar { position: relative; height: 22px; border-radius: 4px; overflow: hidden; background: var(--ths-off, rgba(127,127,127,.18)); cursor: pointer; }
    .seg { position: absolute; top: 0; bottom: 0; border-right: 1px solid var(--card-background-color, #fff); font-size: 11px; display: flex; align-items: center; justify-content: center; color: #222; overflow: hidden; }
    .seg.off, .blk.off { color: var(--secondary-text-color); }
    .seg.missing { position: static; color: var(--secondary-text-color); padding-left: 6px; justify-content: flex-start; }
    .now { position: absolute; top: 0; bottom: 0; width: 2px; background: var(--error-color, #db4437); pointer-events: none; }
    .cur { font-size: 12px; color: var(--secondary-text-color); text-align: right; }
    .cur.warn { color: var(--warning-color, #ffa000); font-weight: 600; }
    .legend { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 10px; font-size: 11px; color: var(--secondary-text-color); }
    .legend i { display: inline-block; width: 10px; height: 10px; border-radius: 2px; margin-right: 4px; vertical-align: -1px; }
    .hint { font-size: 12px; color: var(--secondary-text-color); margin: 4px 0 8px; }
    .editor { position: relative; height: 120px; touch-action: none; user-select: none; margin-bottom: 4px; }
    .blk { position: absolute; bottom: 0; border-radius: 4px 4px 0 0; border-right: 1px solid var(--card-background-color, #fff); display: flex; justify-content: center; font-size: 11px; color: #222; cursor: pointer; box-sizing: border-box; }
    .blk span { padding-top: 3px; }
    .blk.sel { outline: 2px solid var(--primary-color); outline-offset: 1px; z-index: 1; }
    .handle { position: absolute; top: 0; bottom: 0; width: 18px; margin-left: -9px; cursor: ew-resize; z-index: 2; }
    .handle::after { content: ""; position: absolute; left: 7px; top: 0; bottom: 0; width: 4px; border-radius: 2px; background: var(--primary-color); opacity: .55; }
    .handle:hover::after { opacity: 1; }
    .curline { position: absolute; left: 0; right: 0; border-top: 1px dashed var(--secondary-text-color); pointer-events: none; }
    .panel, .changes { border: 1px solid var(--divider-color, rgba(127,127,127,.4)); border-radius: 8px; padding: 8px 10px; margin-top: 10px; font-size: 13px; }
    .panel-head { font-size: 12px; color: var(--secondary-text-color); margin-bottom: 2px; }
    .note { font-size: 12px; padding: 6px 8px; border-radius: 6px; margin: 6px 0; background: rgba(255,160,0,.14); }
    .note.err { background: rgba(219,68,55,.14); color: var(--error-color, #db4437); }
    .row { display: flex; gap: 8px; justify-content: flex-end; margin-top: 10px; }
    .btn { padding: 6px 12px; border-radius: 6px; border: 1px solid var(--divider-color, rgba(127,127,127,.4)); background: none; cursor: pointer; font-size: 13px; }
    .btn.primary { border-color: var(--primary-color); color: var(--primary-color); }
    .btn:disabled { opacity: .5; cursor: default; }
    .handle:focus-visible { outline: none; }
    .handle:focus-visible::after { opacity: 1; box-shadow: 0 0 0 3px color-mix(in srgb, var(--primary-color) 35%, transparent); }
    .readout {
      position: absolute; bottom: calc(100% + 6px); transform: translateX(-50%); z-index: 3;
      pointer-events: none; display: flex; flex-direction: column; align-items: center; gap: 3px;
      padding: 6px 10px 5px; border-radius: 10px; white-space: nowrap;
      background: var(--primary-text-color, #212121); color: var(--card-background-color, #fff);
      box-shadow: 0 6px 18px rgba(0,0,0,.22);
      animation: readout-in .12s ease-out;
    }
    .readout::after {
      content: ""; position: absolute; top: 100%; left: 50%; margin-left: -6px;
      border: 6px solid transparent; border-top-color: var(--primary-text-color, #212121);
    }
    .readout.start { transform: translateX(-14px); }
    .readout.start::after { left: 14px; }
    .readout.end { transform: translateX(calc(-100% + 14px)); }
    .readout.end::after { left: auto; right: 8px; }
    .readout-time { font-size: 22px; font-weight: 600; line-height: 1; letter-spacing: .5px; font-variant-numeric: tabular-nums; }
    .readout-lens { display: flex; gap: 12px; font-size: 11px; opacity: .8; font-variant-numeric: tabular-nums; }
    .readout-lens span { display: inline-flex; align-items: center; gap: 4px; }
    .readout-lens i, .swatch { flex: none; }
    .readout-lens i { width: 8px; height: 8px; border-radius: 2px; }
    @keyframes readout-in { from { opacity: 0; } }
    @media (prefers-reduced-motion: reduce) { .readout { animation: none; } .tick { transition: none; } }
    .dims { position: relative; margin: 2px 0 4px; font-size: 10.5px; font-variant-numeric: tabular-nums; color: var(--secondary-text-color); }
    .tick { position: absolute; transform: translateX(-50%); white-space: nowrap; line-height: 14px; transition: color .12s; }
    .tick.first { transform: none; }
    .tick.last { transform: translateX(-100%); }
    /* a dotted leader from each time down to its boundary on the dimension line */
    .tick::after {
      content: ""; position: absolute; left: 50%; top: 13px; height: calc(var(--drop) - 7px);
      border-left: 1px dotted currentColor; opacity: .5;
    }
    .tick.first::after { left: 0; }
    .tick.last::after { left: auto; right: 0; }
    .tick.lit { color: var(--primary-color); font-weight: 600; }
    .tick.lit::after { opacity: 1; border-left-style: solid; }
    .dim {
      position: absolute; height: 14px; display: flex; align-items: center; justify-content: center;
      box-sizing: border-box; padding: 0 3px; cursor: pointer;
    }
    .dim::before {
      /* dotted shaft between two arrowheads */
      content: ""; position: absolute; left: 4px; right: 4px; top: 50%;
      border-top: 1px dotted currentColor; opacity: .7;
    }
    .ah { position: absolute; top: 50%; width: 0; height: 0; margin-top: -3px; border: 3px solid transparent; opacity: .8; }
    .ah.l { left: 1px; border-left: 0; border-right: 4px solid currentColor; }
    .ah.r { right: 1px; border-right: 0; border-left: 4px solid currentColor; }
    .dim.tiny::before, .dim.tiny .ah { opacity: .35; }
    .dim span { position: relative; z-index: 1; padding: 0 4px; background: var(--card-background-color, #fff); color: var(--primary-text-color); font-size: 11px; }
    .dim.sel { color: var(--primary-color); }
    .dim.sel span { color: var(--primary-color); font-weight: 600; }
    /* Early Start warm-up wedges: stripes in the coming block's colour */
    .warm {
      position: absolute; bottom: 0; z-index: 1; pointer-events: none; box-sizing: border-box;
      background: repeating-linear-gradient(135deg, var(--warm) 0 3px, transparent 3px 7px);
    }
    .bar .warm { top: 0; }
    .warm.est { opacity: .6; border-left: 1.5px dashed var(--warm); }
    .warm.seen { opacity: 1; border-left: 2px solid var(--primary-text-color); }
    .warm-at {
      position: absolute; bottom: 100%; left: 0; transform: translateX(-50%); margin-bottom: 2px;
      font-size: 10.5px; font-variant-numeric: tabular-nums; white-space: nowrap; color: var(--primary-text-color);
    }
    .warm.est .warm-at { font-style: italic; color: var(--secondary-text-color); }
    .warm.seen .warm-at { font-weight: 600; }
    .key { display: inline-flex; align-items: center; gap: 6px; margin: 4px 12px 0 0; }
    .sw { width: 18px; height: 10px; border-radius: 2px; --warm: #ef8a6a; background: repeating-linear-gradient(135deg, var(--warm) 0 3px, transparent 3px 7px); }
    .sw.est { opacity: .6; border-left: 1.5px dashed var(--warm); }
    .sw.seen { border-left: 2px solid var(--primary-text-color); }
    .layout { align-items: center; }
    .lbl { font-size: 12px; color: var(--secondary-text-color); margin-right: 2px; }
    .away-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
    .away-val { font-size: 15px; }
    .away .hint { margin: 2px 0 0; }
  `,customElements.get("tado-hijack-schedule-card")||(customElements.define("tado-hijack-schedule-card",Pt),window.customCards??=[],window.customCards.push({type:"tado-hijack-schedule-card",name:"Tado Hijack schedule",description:"View and edit Tado heating schedules for every room.",preview:!1}),console.info("%c tado-hijack-schedule-card 0.2.0 ","background:#185FA5;color:#fff"));
