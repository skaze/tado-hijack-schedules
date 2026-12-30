/* tado-hijack-schedule-card · built from frontend/src · do not edit */
const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s=Symbol(),i=new WeakMap;let a=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==s)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const s=this.t;if(e&&void 0===t){const e=void 0!==s&&1===s.length;e&&(t=i.get(s)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&i.set(s,t))}return t}toString(){return this.cssText}};const n=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return(t=>new a("string"==typeof t?t:t+"",void 0,s))(e)})(t):t,{is:o,defineProperty:r,getOwnPropertyDescriptor:l,getOwnPropertyNames:c,getOwnPropertySymbols:h,getPrototypeOf:d}=Object,p=globalThis,u=p.trustedTypes,m=u?u.emptyScript:"",_=p.reactiveElementPolyfillSupport,y=(t,e)=>t,f={toAttribute(t,e){switch(e){case Boolean:t=t?m:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let s=t;switch(e){case Boolean:s=null!==t;break;case Number:s=null===t?null:Number(t);break;case Object:case Array:try{s=JSON.parse(t)}catch(t){s=null}}return s}},g=(t,e)=>!o(t,e),$={attribute:!0,type:String,converter:f,reflect:!1,useDefault:!1,hasChanged:g};Symbol.metadata??=Symbol("metadata"),p.litPropertyMetadata??=new WeakMap;let b=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=$){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const s=Symbol(),i=this.getPropertyDescriptor(t,s,e);void 0!==i&&r(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){const{get:i,set:a}=l(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:i,set(e){const n=i?.call(this);a?.call(this,e),this.requestUpdate(t,n,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??$}static _$Ei(){if(this.hasOwnProperty(y("elementProperties")))return;const t=d(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(y("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(y("properties"))){const t=this.properties,e=[...c(t),...h(t)];for(const s of e)this.createProperty(s,t[s])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,s]of e)this.elementProperties.set(t,s)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const s=this._$Eu(t,e);void 0!==s&&this._$Eh.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const s=new Set(t.flat(1/0).reverse());for(const t of s)e.unshift(n(t))}else void 0!==t&&e.push(n(t));return e}static _$Eu(t,e){const s=e.attribute;return!1===s?void 0:"string"==typeof s?s:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const s=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((s,i)=>{if(e)s.adoptedStyleSheets=i.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of i){const i=document.createElement("style"),a=t.litNonce;void 0!==a&&i.setAttribute("nonce",a),i.textContent=e.cssText,s.appendChild(i)}})(s,this.constructor.elementStyles),s}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){const s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(void 0!==i&&!0===s.reflect){const a=(void 0!==s.converter?.toAttribute?s.converter:f).toAttribute(e,s.type);this._$Em=t,null==a?this.removeAttribute(i):this.setAttribute(i,a),this._$Em=null}}_$AK(t,e){const s=this.constructor,i=s._$Eh.get(t);if(void 0!==i&&this._$Em!==i){const t=s.getPropertyOptions(i),a="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:f;this._$Em=i;const n=a.fromAttribute(e,t.type);this[i]=n??this._$Ej?.get(i)??n,this._$Em=null}}requestUpdate(t,e,s,i=!1,a){if(void 0!==t){const n=this.constructor;if(!1===i&&(a=this[t]),s??=n.getPropertyOptions(t),!((s.hasChanged??g)(a,e)||s.useDefault&&s.reflect&&a===this._$Ej?.get(t)&&!this.hasAttribute(n._$Eu(t,s))))return;this.C(t,e,s)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:a},n){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,n??e??this[t]),!0!==a||void 0!==n)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),!0===i&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,s]of t){const{wrapped:t}=s,i=this[e];!0!==t||this._$AL.has(e)||void 0===i||this.C(e,void 0,s,i)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};b.elementStyles=[],b.shadowRootOptions={mode:"open"},b[y("elementProperties")]=new Map,b[y("finalized")]=new Map,_?.({ReactiveElement:b}),(p.reactiveElementVersions??=[]).push("2.1.2");const v=globalThis,w=t=>t,x=v.trustedTypes,k=x?x.createPolicy("lit-html",{createHTML:t=>t}):void 0,A="$lit$",S=`lit$${Math.random().toFixed(9).slice(2)}$`,C="?"+S,D=`<${C}>`,z=document,T=()=>z.createComment(""),E=t=>null===t||"object"!=typeof t&&"function"!=typeof t,M=Array.isArray,O="[ \t\n\f\r]",R=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,N=/-->/g,U=/>/g,P=RegExp(`>|${O}(?:([^\\s"'>=/]+)(${O}*=${O}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),I=/'/g,H=/"/g,j=/^(?:script|style|textarea|title)$/i,L=t=>(e,...s)=>({_$litType$:t,strings:e,values:s}),W=L(1),B=L(2),F=Symbol.for("lit-noChange"),V=Symbol.for("lit-nothing"),K=new WeakMap,q=z.createTreeWalker(z,129);function G(t,e){if(!M(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==k?k.createHTML(e):e}const X=(t,e)=>{const s=t.length-1,i=[];let a,n=2===e?"<svg>":3===e?"<math>":"",o=R;for(let e=0;e<s;e++){const s=t[e];let r,l,c=-1,h=0;for(;h<s.length&&(o.lastIndex=h,l=o.exec(s),null!==l);)h=o.lastIndex,o===R?"!--"===l[1]?o=N:void 0!==l[1]?o=U:void 0!==l[2]?(j.test(l[2])&&(a=RegExp("</"+l[2],"g")),o=P):void 0!==l[3]&&(o=P):o===P?">"===l[0]?(o=a??R,c=-1):void 0===l[1]?c=-2:(c=o.lastIndex-l[2].length,r=l[1],o=void 0===l[3]?P:'"'===l[3]?H:I):o===H||o===I?o=P:o===N||o===U?o=R:(o=P,a=void 0);const d=o===P&&t[e+1].startsWith("/>")?" ":"";n+=o===R?s+D:c>=0?(i.push(r),s.slice(0,c)+A+s.slice(c)+S+d):s+S+(-2===c?e:d)}return[G(t,n+(t[s]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),i]};class Z{constructor({strings:t,_$litType$:e},s){let i;this.parts=[];let a=0,n=0;const o=t.length-1,r=this.parts,[l,c]=X(t,e);if(this.el=Z.createElement(l,s),q.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(i=q.nextNode())&&r.length<o;){if(1===i.nodeType){if(i.hasAttributes())for(const t of i.getAttributeNames())if(t.endsWith(A)){const e=c[n++],s=i.getAttribute(t).split(S),o=/([.?@])?(.*)/.exec(e);r.push({type:1,index:a,name:o[2],strings:s,ctor:"."===o[1]?et:"?"===o[1]?st:"@"===o[1]?it:tt}),i.removeAttribute(t)}else t.startsWith(S)&&(r.push({type:6,index:a}),i.removeAttribute(t));if(j.test(i.tagName)){const t=i.textContent.split(S),e=t.length-1;if(e>0){i.textContent=x?x.emptyScript:"";for(let s=0;s<e;s++)i.append(t[s],T()),q.nextNode(),r.push({type:2,index:++a});i.append(t[e],T())}}}else if(8===i.nodeType)if(i.data===C)r.push({type:2,index:a});else{let t=-1;for(;-1!==(t=i.data.indexOf(S,t+1));)r.push({type:7,index:a}),t+=S.length-1}a++}}static createElement(t,e){const s=z.createElement("template");return s.innerHTML=t,s}}function Y(t,e,s=t,i){if(e===F)return e;let a=void 0!==i?s._$Co?.[i]:s._$Cl;const n=E(e)?void 0:e._$litDirective$;return a?.constructor!==n&&(a?._$AO?.(!1),void 0===n?a=void 0:(a=new n(t),a._$AT(t,s,i)),void 0!==i?(s._$Co??=[])[i]=a:s._$Cl=a),void 0!==a&&(e=Y(t,a._$AS(t,e.values),a,i)),e}class J{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??z).importNode(e,!0);q.currentNode=i;let a=q.nextNode(),n=0,o=0,r=s[0];for(;void 0!==r;){if(n===r.index){let e;2===r.type?e=new Q(a,a.nextSibling,this,t):1===r.type?e=new r.ctor(a,r.name,r.strings,this,t):6===r.type&&(e=new at(a,this,t)),this._$AV.push(e),r=s[++o]}n!==r?.index&&(a=q.nextNode(),n++)}return q.currentNode=z,i}p(t){let e=0;for(const s of this._$AV)void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}}class Q{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=V,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Y(this,t,e),E(t)?t===V||null==t||""===t?(this._$AH!==V&&this._$AR(),this._$AH=V):t!==this._$AH&&t!==F&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>M(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==V&&E(this._$AH)?this._$AA.nextSibling.data=t:this.T(z.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:s}=t,i="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=Z.createElement(G(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{const t=new J(i,this),s=t.u(this.options);t.p(e),this.T(s),this._$AH=t}}_$AC(t){let e=K.get(t.strings);return void 0===e&&K.set(t.strings,e=new Z(t)),e}k(t){M(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let s,i=0;for(const a of t)i===e.length?e.push(s=new Q(this.O(T()),this.O(T()),this,this.options)):s=e[i],s._$AI(a),i++;i<e.length&&(this._$AR(s&&s._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=w(t).nextSibling;w(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class tt{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,a){this.type=1,this._$AH=V,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=a,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=V}_$AI(t,e=this,s,i){const a=this.strings;let n=!1;if(void 0===a)t=Y(this,t,e,0),n=!E(t)||t!==this._$AH&&t!==F,n&&(this._$AH=t);else{const i=t;let o,r;for(t=a[0],o=0;o<a.length-1;o++)r=Y(this,i[s+o],e,o),r===F&&(r=this._$AH[o]),n||=!E(r)||r!==this._$AH[o],r===V?t=V:t!==V&&(t+=(r??"")+a[o+1]),this._$AH[o]=r}n&&!i&&this.j(t)}j(t){t===V?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class et extends tt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===V?void 0:t}}class st extends tt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==V)}}class it extends tt{constructor(t,e,s,i,a){super(t,e,s,i,a),this.type=5}_$AI(t,e=this){if((t=Y(this,t,e,0)??V)===F)return;const s=this._$AH,i=t===V&&s!==V||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,a=t!==V&&(s===V||i);i&&this.element.removeEventListener(this.name,this,s),a&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class at{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){Y(this,t)}}const nt=v.litHtmlPolyfillSupport;nt?.(Z,Q),(v.litHtmlVersions??=[]).push("3.3.3");const ot=globalThis;class rt extends b{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,s)=>{const i=s?.renderBefore??e;let a=i._$litPart$;if(void 0===a){const t=s?.renderBefore??null;i._$litPart$=a=new Q(e.insertBefore(T(),t),t,void 0,s??{})}return a._$AI(t),a})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return F}}rt._$litElement$=!0,rt.finalized=!0,ot.litElementHydrateSupport?.({LitElement:rt});const lt=ot.litElementPolyfillSupport;lt?.({LitElement:rt}),(ot.litElementVersions??=[]).push("4.2.2");const ct=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"],ht={monday:"Mon",tuesday:"Tue",wednesday:"Wed",thursday:"Thu",friday:"Fri",saturday:"Sat",sunday:"Sun"},dt=1440,pt=15;function ut(t){const e={};for(const s of ct)e[s]=t[s].map(t=>[t[0],t[1],t[2]]);return e}function mt(t){const e=t.filter(t=>t[1]>t[0]).map(t=>[t[0],t[1],null===t[2]?null:Math.round(10*t[2])/10]).sort((t,e)=>t[0]-e[0]),s=[];let i=0;for(const[t,a,n]of e){const e=Math.max(t,i);e>i&&s.push([i,e,null]),a>e&&s.push([e,a,n]),i=Math.max(i,a)}i<dt&&s.push([i,dt,null]);const a=[];for(const t of s){const e=a[a.length-1];e&&e[2]===t[2]?e[1]=t[1]:a.push([t[0],t[1],t[2]])}return a}function _t(t,e){const s=mt(t),i=mt(e);return s.length===i.length&&s.every((t,e)=>t.every((t,s)=>t===i[e][s]))}function yt(t,e){return t&&e?ct.filter(s=>!_t(t[s],e[s])):[...ct]}const ft=["one_day","three_day","seven_day"],gt={one_day:"Mon–Sun",three_day:"Mon–Fri · Sat · Sun",seven_day:"Each day"},$t=["monday","tuesday","wednesday","thursday","friday"];function bt(t){return"one_day"===t?[[...ct]]:"three_day"===t?[[...$t],["saturday"],["sunday"]]:ct.map(t=>[t])}function vt(t,e){return bt(t).find(t=>t.includes(e))??[e]}function wt(t){return 1===t.length?ht[t[0]]:`${ht[t[0]]}–${ht[t[t.length-1]]}`}function xt(t,e){const s=new Set(e.flatMap(e=>vt(t,e)));return ct.filter(t=>s.has(t))}function kt(t,e){return bt(e).every(e=>e.every(s=>_t(t[s],t[e[0]])))}function At(t){return ft.find(e=>kt(t,e))??"seven_day"}function St(t,e,s){const i=ut(t);for(const t of e)i[t]=s.map(t=>[t[0],t[1],t[2]]);return i}function Ct(t){return Math.round(t/pt)*pt}function Dt(t,e,s){if(e<0||e>=t.length-1)return t;const i=t[e][0]+pt,a=t[e+1][1]-pt,n=Math.min(a,Math.max(i,Ct(s))),o=t.map(t=>[t[0],t[1],t[2]]);return o[e][1]=n,o[e+1][0]=n,o}function zt(t,e,s){const i=t.map(t=>[t[0],t[1],t[2]]);return i[e][2]=null===s?null:Math.round(10*s)/10,i}function Tt(t,e){return Math.round(2*(t+.5*e))/2}function Et(t){if(t>=dt)return"24:00";const e=Math.floor(t/60),s=t%60;return`${String(e).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function Mt(t){const e=Math.floor(t/60),s=t%60;return e?s?`${e} h ${String(s).padStart(2,"0")}`:`${e} h`:`${s} min`}const Ot=["#9ecae1","#9ecae1","#a6dbd4","#a6dbd4","#b8e0b0","#d9e8a0","#f3e08a","#f8c77e","#f5a36f","#ef8a6a","#e46c6c","#a3182c"];function Rt(t){return null!==t&&Math.floor(t)>=24?"#fff":"#222"}function Nt(t){if(null===t)return"var(--ths-off, rgba(127,127,127,0.18))";const e=Math.min(Ot.length-1,Math.max(0,Math.floor(t)-13));return Ot[e]}function Ut(t,e){const s=new Intl.DateTimeFormat("en-GB",{timeZone:e,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"}).formatToParts(new Date(t)),i={};for(const t of s)"literal"!==t.type&&(i[t.type]=Number(t.value));return i}function Pt(t,e){const s=Date.UTC(t.y,t.m-1,t.d);let i=s;for(let t=0;t<2;t++){const t=Ut(i,e);i=s-(Date.UTC(t.year,t.month-1,t.day,t.hour,t.minute,t.second)-i)}return i/1e3}function It(t,e,s=Date.now()){const i=Ut(s,e),a=new Date(Date.UTC(i.year,i.month-1,i.day)),n=((a.getUTCDay()+6)%7-ct.indexOf(t)+7)%7;return a.setUTCDate(a.getUTCDate()-n),{y:a.getUTCFullYear(),m:a.getUTCMonth()+1,d:a.getUTCDate()}}function Ht(t,e,s,i){const a=[];for(const n of t){const t=n.lu??n.lc,o=i(n);if(void 0===t||null===o||!Number.isFinite(o))continue;const r=Math.max(0,(t-e)/60);if(r>s)break;a.push([r,o])}return a.length&&a.push([s,a[a.length-1][1]]),a}function jt(t){const e=[];for(let s=0;s<t.length-1;s++){const[i,a]=t[s],n=t[s+1][0];a>0&&n>i&&e.push([i,n,a])}return e}function Lt(t){const e=Number(t.s);return""!==t.s&&Number.isFinite(e)?e:null}function Wt(t){const e=t.a?.current_temperature;return"number"==typeof e?e:null}function Bt(t){if("off"===t.s)return null;const e=t.a?.temperature;return"number"==typeof e?e:null===e?null:void 0}function Ft(t,e,s){const i=[];for(const a of t){const t=a.lu??a.lc,n=Bt(a);if(void 0===t||void 0===n)continue;const o=Math.max(0,(t-e)/60);if(o>s)break;i.push([o,n])}return i.length&&i.push([s,i[i.length-1][1]]),i}function Vt(t,e){let s;for(const[i,a]of t){if(i>e)break;s=a}return s}function Kt(t,e){return t.findIndex(([t,s])=>t<=e&&e<s)}function qt(t,e,s,i,a,n){const o=[];for(let r=0;r<dt;r+=15){const l=r+7.5,c=i[Kt(i,l)]?.[2]??null;let h=l<=e&&0!==Vt(s,l)?Vt(t,l):void 0;if(void 0===h)h=c;else if(null!==h){h=h<=5?null:Math.round(2*h)/2;const t=n&&a?Kt(a,l):-1,e=t>=0?a[t+1]:void 0,s=t>=0?a[t][2]:null;e&&e[2]===h&&(null===s||s<e[2])&&e[0]-l<=180&&(h=s)}const d=o[o.length-1];d&&d[2]===h?d[1]=r+15:o.push([r,r+15,h])}return o}const Gt="tado_hijack_schedules",Xt="normal",Zt="away",Yt="tado-hijack-schedule-card.actual",Jt="tado-hijack-schedule-card.overview-days",Qt="tado-hijack-schedule-card.whole-week",te=[{name:"Off",temperature:null},{name:"Setback",temperature:13},{name:"Eco",temperature:16},{name:"Comfort",temperature:19},{name:"Warm",temperature:21}],ee={in_sync:"In sync with Tado",pending:"Waiting to send",pushing:"Sending to Tado",conflict:"Conflict",error:"Error",waiting_for_tado:"Waiting for Tado plan"};function se(t){const e=new Intl.DateTimeFormat("en-GB",{timeZone:t,weekday:"long",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date),s=t=>e.find(e=>e.type===t)?.value??"";return{day:s("weekday").toLowerCase(),minute:60*Number(s("hour"))+Number(s("minute"))}}class ie extends rt{constructor(){super(...arguments),this._zones=[],this._day="monday",this._room=null,this._selected=null,this._draftsBy={},this._raw=[],this._house=null,this._presence=null,this._view=null,this._panel=null,this._busy=!1,this._notice=null,this._copyTo=null,this._copyOpen=!1,this._copyDays=[],this._copyRooms=[],this._copyScope="group",this._saving=!1,this._error=null,this._now=0,this._drag=null,this._tempDrag=null,this._presets=te,this._layoutNow={},this._active=null,this._editorWidth=0,this._overlay=(()=>{try{return"1"===localStorage.getItem(Yt)}catch{return!1}})(),this._actual=null,this._weekView=(()=>{try{return"1"===localStorage.getItem(Qt)}catch{return!1}})(),this._weekOpen=!0,this._houseLayout=(()=>{try{const t=localStorage.getItem(Jt);return ft.includes(t)?t:null}catch{return null}})(),this._actualLoading=null,this._scrollToRoom=!1,this._dayInit=!1}static getStubConfig(){return{type:"custom:tado-hijack-schedule-card",title:"Heating schedule"}}setConfig(t){this._config={min_temp:12,max_temp:22,quick_temps:[16,18,19,20,21],...t}}getCardSize(){return 2+Math.ceil(this._zones.length/2)}connectedCallback(){super.connectedCallback(),this._timer=window.setInterval(()=>this._now=Date.now(),6e4),this.hass&&this._subscribe()}_toggleOverlay(){this._overlay=!this._overlay;try{localStorage.setItem(Yt,this._overlay?"1":"0")}catch{}}_actualKey(t){const e=It(this._day,this.hass?.config.time_zone??"UTC");return`${t.climate}|${e.y}-${e.m}-${e.d}`}async _loadActual(t){if(!this.hass)return;const e=this.hass.config.time_zone,s=It(this._day,e),i=this._actualKey(t),a=se(e).day===this._day;if(this._actual?.key===i&&(!a||Date.now()-this._actual.fetched<3e5)||this._actualLoading===i)return;this._actualLoading=i;const n=Pt(s,e),o=a?se(e).minute:dt,r=this._config.sensors?.[t.climate]??t.climate,l=[r,t.climate,t.heating_power].filter((t,e,s)=>!!t&&s.indexOf(t)===e);try{const e=await this.hass.callWS({type:"history/history_during_period",start_time:new Date(1e3*n).toISOString(),end_time:new Date(1e3*(n+60*o)).toISOString(),entity_ids:l,minimal_response:!1,no_attributes:!1,significant_changes_only:!1}),a=Ht(e[r]??[],n,o,r===t.climate?Wt:Lt),c=t.heating_power?Ht(e[t.heating_power]??[],n,o,Lt):Ht(e[t.climate]??[],n,o,t=>void 0===t.a?.hvac_action?null:"heating"===t.a.hvac_action?100:0),h=Ft(e[t.climate]??[],n,o);this._actual={key:i,date:s,temps:a,spans:jt(c),setpoints:h,fetched:Date.now()}}catch(t){this._actual={key:i,date:s,temps:[],spans:[],setpoints:[],fetched:Date.now(),error:`Couldn't load history: ${t?.message??t}`}}finally{this._actualLoading=null}}updated(){if(this._scrollToRoom&&(this._scrollToRoom=!1,this.renderRoot.querySelector(".inline")?.scrollIntoView({block:"nearest",behavior:"smooth"})),this._overlay&&this._room){const t=this._zone(this._room);t&&this._loadActual(t)}const t=this.renderRoot.querySelector(".editor");t&&(this._resize??=new ResizeObserver(([t])=>{const e=Math.round(t.contentRect.width);e&&e!==this._editorWidth&&(this._editorWidth=e)}),this._resize.observe(t))}disconnectedCallback(){super.disconnectedCallback(),this._resize?.disconnect(),this._resize=void 0,window.clearInterval(this._timer),this._unsub?.then(t=>t()).catch(()=>{}),this._unsub=void 0}willUpdate(t){const e=this._single;e&&this._room!==e&&(this._room=e),t.has("hass")&&this.hass&&(this._dayInit||(this._day=se(this.hass.config.time_zone).day,this._dayInit=!0),this._subscribe())}_subscribe(){this.hass&&!this._unsub&&(this._unsub=this.hass.connection.subscribeMessage(t=>{this._raw=t.zones,this._house=t.schedules??null,this._presence=t.presence??null,this._view&&this._view!==Zt&&!this._house?.list.some(t=>t.id===this._view)&&(this._view=null,this._panel=null),this._zones=this._zonesFor(this._viewId),t.presets?.length&&(this._presets=t.presets)},{type:`${Gt}/subscribe`}),this._unsub.catch(t=>{this._error=`Can't load schedules: ${t?.message??t}`,this._unsub=void 0}))}get _viewId(){if(this._view)return this._view;const t=this._single&&this._raw.find(t=>t.climate===this._single);return t&&t.schedule||this._house?.active||Xt}get _drafts(){return this._draftsBy[this._viewId]??{}}set _drafts(t){this._draftsBy={...this._draftsBy,[this._viewId]:t}}_zonesFor(t){return this._raw.map(e=>{if(!e.schedules||t===Zt)return{...e,live:!0,asNormal:!1};const s=e.schedule===t,i=e.schedules[t]??null,a=t!==Xt&&!i;if(s)return{...e,live:s,asNormal:a};const n=i??e.schedules[Xt]??null,o=n&&!kt(n,e.layout)?At(n):e.layout;return{...e,week:n,layout:o,live:s,asNormal:a,status:"in_sync",message:null}})}_setView(t){this._view=t,this._zones=this._zonesFor(this._viewId),this._layoutNow={},this._selected=null,this._active=null,this._panel=null,this._notice=null,this._closeCopy(),t!==Zt||this._single||(this._room=null)}_nameOf(t){return t===Zt?"Away":this._house?.list.find(e=>e.id===t)?.name??"Normal"}_normalWeek(t){return t.schedules?.[Xt]??null}_sends(t){const e=this._changes(t);if(e.away||e.early||t.live)return!0;const s=void 0!==t.schedule&&null===t.schedules?.[t.schedule];return this._viewId===Xt&&s&&e.days.length>0}_isoDay(t=0){const e=this.hass?.config.time_zone??"UTC",{y:s,m:i,d:a}=It(se(e).day,e);return new Date(Date.UTC(s,i-1,a+t)).toISOString().slice(0,10)}_dayText(t,e){return new Intl.DateTimeFormat(void 0,{weekday:"short",day:"numeric",month:"short",timeZone:e}).format(t)}_lastDay(t){return this._dayText(new Date(Date.parse(t)-1e3),this.hass?.config.time_zone??"UTC")}_openPanel(t){if(this._panel===t)return void(this._panel=null);const e=this._visible.map(t=>t.climate),{day:s}=se(this.hass?.config.time_zone??"UTC");this._form={name:"edit"===t?this._nameOf(this._viewId):"",source:this._viewId===Zt?Xt:this._viewId,shift:0,rooms:e,everyDay:!1,scope:this._single??"",when:"open",first:this._isoDay(1),last:this._isoDay("use"===t?1:0),date:this._isoDay(),days:vt("three_day",s),sure:!1},this._notice=null,this._panel=t}_set(t){this._form={...this._form,...t}}async _command(t,e={}){if(!this.hass)return null;this._busy=!0,this._error=null;try{return await this.hass.callWS({type:`${Gt}/schedule/${t}`,...e})}catch(t){return this._error=t?.message??String(t),null}finally{this._busy=!1}}async _create(){const t=this._form,e=await this._command("create",{name:t.name,source:t.source,...t.shift?{shift:t.shift,shift_rooms:t.rooms}:{},...t.everyDay?{every_day:"saturday"}:{}});e&&this._setView(e.id)}async _use(t,e,s){const i="dates"===s?.when&&!e;await this._command("use",{schedule:t,...e?{climate:e}:{},...s&&"open"!==s.when?{until:s.last}:{},...i?{start:s.first}:{}})&&(i||e&&!this._single?this._panel=null:this._setView(null))}_wouldChange(t,e){return this._raw.filter(s=>{if(e&&s.climate!==e)return!1;const i=s.schedules?.[t]??this._normalWeek(s);return!!i&&!!s.week&&yt(s.week,i).length>0})}async _record(){if(!this.hass)return;const t=this._form,e=this.hass.config.time_zone,[s,i,a]=t.date.split("-").map(Number),n=Pt({y:s,m:i,d:a},e),o=t.date===this._isoDay()?se(e).minute:dt,r=ct[(new Date(Date.UTC(s,i-1,a)).getUTCDay()+6)%7];this._busy=!0,this._error=null,this._notice=null;try{const e=await this.hass.callWS({type:"history/history_during_period",start_time:new Date(1e3*n).toISOString(),end_time:new Date(1e3*(n+60*o)).toISOString(),entity_ids:[...t.rooms,...this._presence?[this._presence]:[]],minimal_response:!1,no_attributes:!1,significant_changes_only:!1}),s=this._presence?Ht(e[this._presence]??[],n,o,t=>"off"===t.s?0:"on"===t.s?1:null):[],i=[],a=[];for(const l of t.rooms){const c=this._zone(l),h=c&&this._week(c);if(!c||!h)continue;const d=Ft(e[l]??[],n,o);if(!d.length){a.push(c.name);continue}const p=this._raw.find(t=>t.climate===l)?.week?.[r]??null,u=qt(d,o,s,h[t.days[0]],p,this._earlySaved(c)??!1),m=St(h,t.days,u);yt(h,m).length&&(this._patch(l,{week:m,normal:!1}),i.push(c.name))}const l=this._nameOf(this._viewId);this._notice=[i.length?`Recorded into ${l}: ${i.join(", ")}. Look it over, then save.`:`Nothing that day differed from ${l}.`,a.length?`No history for ${a.join(", ")}.`:""].join(" ").trim(),i.length&&(this._day=t.days[0],this._panel=null)}catch(t){this._error=`Couldn't load history: ${t?.message??t}`}finally{this._busy=!1}}get _single(){const t=this._config?.zones;return 1===t?.length?t[0]:null}get _visible(){const t=this._config.zones;return t?this._zones.filter(e=>t.includes(e.climate)):this._zones}_zone(t){return this._zones.find(e=>e.climate===t)}_week(t){const e=this._drafts[t.climate];return e?.normal?this._normalWeek(t):e?.week??t.week}_layout(t){return this._drafts[t.climate]?.layout??this._layoutNow[t.climate]??t.layout??"seven_day"}_awaySaved(t){if(!t.away_entity)return null;const e=this.hass?.states[t.away_entity];if(!e)return t.away_temperature;const s=Number(e.state);return""!==e.state&&Number.isFinite(s)?s:null}_earlySaved(t){const e=t.early_start;if(!e)return null;const s=this.hass?.states[e.entity];return s?"on"===s.state||"off"!==s.state&&null:e.on}_earlyOn(t){return this._drafts[t.climate]?.early??this._earlySaved(t)??!1}_warmUps(t,e,s){const i=t.early_start;if(!i||!this._earlyOn(t))return[];const a=this._currentTemp(t),n=function(t,e,s){const i=[];for(let a=1;a<t.length;a++){const[n,,o]=t[a],r=t[a-1][2];if(null===o||null!==r&&o<=r)continue;const l=o-(r??Math.min(s,o));if(l<=0||e<=0)continue;const c=l/e*60;if(c<5)continue;const h=Math.min(180,5*Math.round(c/5));i.push({block:n,target:o,from:Math.max(0,n-h),seen:!1})}return i}(s,i.rate,a??Math.max(...s.map(t=>t[2]??0))-3),o=[...i.observed].sort((t,e)=>e.date.localeCompare(t.date));return n.map(t=>{const s=o.find(s=>(t=>{const[e,s,i]=t.split("-").map(Number);return ct[(new Date(e,s-1,i).getDay()+6)%7]})(s.date)===e&&s.block===t.block&&s.target===t.target);return s?{...t,from:s.start,seen:!0}:t})}_away(t){return this._drafts[t.climate]?.away??this._awaySaved(t)}_changes(t){const e=this._drafts[t.climate];return{days:e?.week&&!e.normal?yt(t.week,e.week):[],layout:void 0!==e?.layout&&e.layout!==t.layout,away:void 0!==e?.away&&e.away!==this._awaySaved(t),early:void 0!==e?.early&&e.early!==this._earlySaved(t),mode:void 0===e?.normal||e.normal===!!t.asNormal?null:e.normal?"normal":"own"}}_dirty(t){const e=this._changes(t);return e.days.length>0||e.layout||e.away||e.early||null!==e.mode&&this._viewId!==Xt}_patch(t,e){this._drafts={...this._drafts,[t]:{...this._drafts[t],...e}}}_group(t){return vt(this._layout(t),this._day)}_editGroup(t,e){const s=this._week(t);s&&this._patch(t.climate,{week:St(s,this._group(t),e),normal:!1})}_setLayout(t,e){if(!this._week(t))return;this._layoutNow={...this._layoutNow,[t.climate]:e},this._weekOpen=!0;const s=this._drafts[t.climate];if(void 0!==s?.layout){const{layout:e,...i}=s;this._drafts={...this._drafts,[t.climate]:i}}this._selected=null,this._isAdmin&&this.hass&&this.hass.callWS({type:`${Gt}/save`,climate:t.climate,layout:e}).catch(t=>this._error=`Couldn't remember the day grouping: ${t?.message??t}`)}_setAway(t,e){this._patch(t.climate,{away:Math.round(10*e)/10})}_currentTemp(t){const e=this._config.sensors?.[t.climate],s=e?this.hass?.states[e]:this.hass?.states[t.climate];if(!s)return null;const i=Number(e?s.state:s.attributes.current_temperature);return Number.isFinite(i)?i:null}get _isAdmin(){return this.hass?.user?.is_admin??!1}async _save(t){if(!this.hass)return;const e=this._viewId,s=(t?[t]:this._zones).filter(t=>this._dirty(t));this._saving=!0,this._error=null;try{for(const t of s){const s=this._drafts[t.climate],i=this._changes(t),a={type:`${Gt}/save`,climate:t.climate};i.layout&&(a.layout=s.layout),i.away&&(a.away_temperature=s.away),i.early&&(a.early_start=s.early);const n=this._week(t);if("normal"===i.mode)a.week=null;else if(n&&(i.days.length||i.mode)){const t={};for(const e of ct)t[e]=mt(n[e]);a.week=t}"week"in a&&this._house&&(a.schedule=e),await this.hass.callWS(a);const{[t.climate]:o,...r}=this._draftsBy[e]??{};this._draftsBy={...this._draftsBy,[e]:r}}}catch(t){this._error=t?.message??String(t)}finally{this._saving=!1}}_discard(){this._drafts={},this._selected=null,this._closeCopy()}_discardRoom(t){const{[t.climate]:e,...s}=this._drafts;this._drafts=s,this._selected=null,this._closeCopy()}_closeCopy(){this._copyOpen=!1,this._copyDays=[],this._copyRooms=[],this._copyScope="group",this._copyTo=null}_applyCopy(){const t=this._room?this._zone(this._room):void 0,e=t&&this._week(t);if(!t||!e)return;const s=this._layout(t),i=e[this._day],a=xt(s,this._copyDays),n=[...new Set([...this._group(t),...a])],o=this._copyRooms,r="week"===this._copyScope,l=this._copyTo;if(l&&this._setView(l),r){for(const t of o)this._patch(t,{week:ut(e),normal:!1,...l?{}:{layout:s}});this._closeCopy()}else{a.length&&!l&&this._patch(t.climate,{week:St(e,a,i),normal:!1});for(const{climate:t,days:e}of this._copyPlan(o,n)){const s=this._zone(t),a=s&&this._week(s);if(!s||!a)continue;const n=St(a,e,i),o={week:n,normal:!1};l||kt(n,this._layout(s))||(o.layout=At(n)),this._patch(t,o)}this._closeCopy()}}_copyPlan(t,e){return t.flatMap(t=>{const s=this._zone(t);return s&&this._week(s)?[{climate:t,name:s.name,days:xt(this._layout(s),e)}]:[]})}_daysLabel(t,e){return bt(this._layout(t)).flatMap(t=>t.every(t=>e.includes(t))?[wt(t)]:t.filter(t=>e.includes(t)).map(t=>ht[t])).join(", ")}_startDrag(t,e){t.preventDefault(),t.stopPropagation();const s=t.currentTarget.closest(".editor");this._drag={index:e,el:s},this._active=e,t.currentTarget.setPointerCapture(t.pointerId)}get _scale(){return[this._config.min_temp??12,this._config.max_temp??22]}_startTempDrag(t,e){t.preventDefault(),t.stopPropagation();const s=t.currentTarget.closest(".editor");this._tempDrag={index:e,el:s},this._closeCopy(),this._selected=e,t.currentTarget.setPointerCapture(t.pointerId)}_onDrag(t){if(this._tempDrag&&this._room){const e=this._tempDrag.el.getBoundingClientRect(),s=(e.bottom-t.clientY)/e.height*100,i=this._zone(this._room),a=i&&this._week(i);if(!i||!a)return;const[n,o]=this._scale,r=a[this._day],l=function(t,e,s){if(t<18)return null;const i=e+(t-22)/78*(s-e);return Math.min(s,Math.max(e,Math.round(2*i)/2))}(s,n,o);return void(r[this._tempDrag.index]?.[2]!==l&&this._editGroup(i,zt(r,this._tempDrag.index,l)))}if(!this._drag||!this._room)return;const e=this._drag.el.getBoundingClientRect(),s=(t.clientX-e.left)/e.width*dt,i=this._zone(this._room),a=i&&this._week(i);i&&a&&this._editGroup(i,Dt(a[this._day],this._drag.index,s))}_endDrag(){this._drag&&(this._active=null),this._drag=null,this._tempDrag=null}_keyBoundary(t,e,s,i){const a={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1}[t.key];a&&(t.preventDefault(),this._editGroup(e,Dt(s,i,s[i][1]+a*(t.shiftKey?60:15))))}_renderReadout(t){const e=this._active;if(null===e||!t[e]||!t[e+1])return V;const s=t[e][1],i=s/dt*100;return W`<div class="readout ${i<14?"start":i>86?"end":"mid"}" style="left:${i}%" aria-hidden="true">
      <span class="readout-time">${Et(s)}</span>
      <span class="readout-lens">
        <span><i style="background:${Nt(t[e][2])}"></i>${Mt(s-t[e][0])}</span>
        <span>${Mt(t[e+1][1]-s)}<i style="background:${Nt(t[e+1][2])}"></i></span>
      </span>
    </div>`}_renderDims(t,e){const s=this._editorWidth||400,i=[0,...t.map(t=>t[1])],a=[],n=i.map((t,e)=>{const n=t/dt*s,o=0===e?n:e===i.length-1?n-36:n-18;let r=a.findIndex(t=>t<=o);return-1===r&&(r=a.length,a.push(0)),a[r]=o+36,{m:t,k:e,lane:r}}),o=this._active,r=14*a.length;return W`<div class="dims" style="height:${r+20}px" aria-hidden="true">
      ${t.map(([t,i,a],n)=>{const o=(i-t)/dt*s;return W`<div
          class="dim ${n===this._selected?"sel":""} ${o<14?"tiny":""}"
          style="left:${t/dt*100}%;width:${(i-t)/dt*100}%;top:${r+4}px"
          @click=${()=>e&&(this._selected=n===this._selected?null:n)}
        >
          <i class="ah l"></i><i class="ah r"></i>
          ${o>=(l=i-t,6*Mt(l).length+18)?W`<span>${Mt(i-t)}</span>`:V}
        </div>`;var l})}
      ${n.map(({m:t,k:e,lane:s})=>{const a=null!==o&&e===o+1,n=0===e?"first":e===i.length-1?"last":"";return W`<span class="tick ${n} ${a?"lit":""}"
          style="left:${t/dt*100}%;top:${14*s}px;--drop:${r-14*s+4}px">
          ${Et(t)}
        </span>`})}
    </div>`}render(){if(!this._config)return W``;const t=this._single;if(t){const e=this._zone(t);return W`<ha-card>
        ${this._renderSchedules()}
        ${this._viewId===Zt?this._renderAwayTab():e?this._renderRoom(e):W`<div class="head"><span class="title">${this._config.title??"Heating schedule"}</span></div>
              <div class="hint">${this._zones.length?`${t} isn't a managed room.`:"Loading…"}</div>`}
        ${this._renderFooter()}
      </ha-card>`}return W`
      <ha-card @click=${this._cardClick} @keydown=${this._cardKey}>
        ${this._renderHouse()}
        <div data-keep>${this._renderFooter()}</div>
      </ha-card>
    `}_renderDays(t=ct.map(t=>[t])){const e=this.hass?se(this.hass.config.time_zone).day:null;return W`<div class="chips days-row" role="tablist" aria-label="Days">
      <span class="lbl">Days</span>
      ${t.map(t=>{const s=t.includes(this._day);return W`<button
          role="tab"
          aria-selected=${s}
          class="chip ${s?"on":""} ${e&&t.includes(e)?"today":""}"
          @click=${()=>{s||(this._day=t[0]),this._openTempForDay()}}
        >
          ${wt(t)}
        </button>`})}
    </div>`}_axis(){return W`<div class="axis"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>`}_nowLine(t=[this._day]){if(!this.hass)return V;this._now;const e=se(this.hass.config.time_zone);return t.includes(e.day)?W`<div class="now" style="left:${e.minute/dt*100}%"></div>`:V}_overall(){const t=this._config.zones,e=this._raw.filter(e=>!t||t.includes(e.climate)),s=e.find(t=>"error"===t.status||"conflict"===t.status),i=e.find(t=>["pending","pushing","waiting_for_tado"].includes(t.status)),a=s??i,n=s?"err":i?"busy":"ok",o=a?`${a.name}: ${ee[a.status]??a.status}`:ee.in_sync;return W`<span class="status ${n}" title=${a?.message??""}>${o}</span>`}_renderHouse(){return W`
      <div class="head">
        <span class="title">${this._config.title??"Heating schedule"}</span>
        ${this._overall()}
      </div>
      <div data-keep>${this._renderSchedules()}</div>
      ${this._viewId===Zt?this._renderAwayTab():this._renderRooms()}
    `}_renderRooms(){return W`
      <div data-keep>
        ${this._renderHouseLayout(this._overviewLayout)}
        ${this._weekView?V:this._renderDays(bt(this._overviewLayout))}
        ${this._weekView?V:this._renderHouseMismatch()}
      </div>
      <div class="grid ${this._weekView?"week":""}">
        <span></span>${this._axis()}<span></span>
        ${this._visible.map(t=>{const e=this._week(t),s=this._currentTemp(t),i=this._dirty(t),a=this._room===t.climate,n=this._viewId!==Xt,o=this._normalWeek(t),r=n&&!!e&&!!o&&!_t(e[this._day],o[this._day]),l=n&&!!e&&!!o&&0===yt(e,o).length,c=this._house&&void 0!==t.schedule&&this._house.exceptions[t.climate],h=c?`On ${this._nameOf(c.schedule)}`:l?"As Normal":"",d=W`
            <button class="name ${a?"open":""}" aria-expanded=${a}
              @click=${e=>this._openRoom(t,e)}>
              ${t.name}${i?W`<span class="dot" title="Unsaved"></span>`:V}
              ${h?W`<small class=${c?"other":""}>${h}</small>`:V}
            </button>
            ${this._weekView?W`<div class="lanes">
                  ${bt(this._layout(t)).map(s=>W`<div class="lane ${a&&s.includes(this._day)?"on":""}"
                      title="${t.name}, ${wt(s)}"
                      @click=${e=>this._openRoomOn(t,s,e)}>
                      <span class="lane-day">${wt(s)}</span>
                      <div class="bar mini">${this._barContents(t,e,s)}</div>
                    </div>`)}
                </div>`:W`<div class=${l?"follows":""} @click=${e=>this._openRoom(t,e)}>
                  <div class="bar">${this._barContents(t,e,[this._day])}</div>
                  ${r?W`<div class="was" title="Normal">${o[this._day].map(([t,e,s])=>W`<i style="width:${(e-t)/dt*100}%;background:${Nt(s)}"></i>`)}</div>`:V}
                </div>`}
            ${i&&!a?W`<button class="cur save-room" ?disabled=${this._saving}
                  title="Not saved: ${this._describe(t,this._changes(t))}"
                  @click=${e=>{e.stopPropagation(),this._save(t)}}>Save</button>`:W`<span class="cur ${"in_sync"===t.status?"":"warn"}" title=${t.message??""}>
                  ${"in_sync"!==t.status?"!":null!==s?`${s.toFixed(1)}°`:""}
                </span>`}
          `;return a?W`<div class="inline" data-keep role="region" aria-label="${t.name} schedule">
                <div class="inline-row ${this._weekView?"week":""}">${d}</div>
                ${this._renderRoom(t)}
              </div>`:d})}
      </div>
      <div class="legend">
        ${[null,14,15,16,17,18,19,20,21].map(t=>W`<span><i style="background:${Nt(t)}"></i>${null===t?"Off":t}</span>`)}
      </div>
    `}_renderSchedules(){const t=this._house;if(!t)return V;const e=this._viewId,s=this._single&&this._raw.find(t=>t.climate===this._single),i=s&&s.schedule||t.active,a=[...t.list,{id:Zt,name:"Away"}];return W`
      <div class="chips tabs" role="tablist" aria-label="Schedules">
        ${a.map(({id:t,name:s})=>{const a=t===e,n=!a&&Object.keys(this._draftsBy[t]??{}).length>0;return W`<button role="tab" aria-selected=${a} class="tab ${a?"on":""}" @click=${()=>this._setView(t)}>
            ${t===i?W`<i class="live" title="On now"></i>`:V}${s}${n?W`<span class="dot" title="Unsaved changes"></span>`:V}
          </button>`})}
        ${this._isAdmin?W`<button class="tab add ${"new"===this._panel?"on":""}" @click=${()=>this._openPanel("new")}>+ New</button>`:V}
      </div>
      ${this._renderHouseState(t,e,i)}
      ${this._panel?this._renderHousePanel(t,e):V}
      ${this._notice?W`<div class="note" role="status">${this._notice}</div>`:V}
    `}_renderHouseState(t,e,s){const i=this._isAdmin,a=[],n=(e,s)=>i?W`<button class="btn small" ?disabled=${this._busy||!!t.switching} @click=${s}>${e}</button>`:V;t.switching?a.push(W`<div class="state"><span>Switching to ${t.switching}…</span></div>`):t.active!==Xt&&a.push(W`<div class="state on">
        <span><b>${this._nameOf(t.active)}</b> is on ${t.until?`until the end of ${this._lastDay(t.until)}`:"until you switch back"}.</span>
        ${n("Back to Normal",()=>{this._use(Xt)})}
      </div>`);for(const[e,s]of Object.entries(t.exceptions)){const i=this._raw.find(t=>t.climate===e);!i||this._single&&e!==this._single||a.push(W`<div class="state on">
        <span>${i.name} is on <b>${this._nameOf(s.schedule)}</b>${s.until?` until the end of ${this._lastDay(s.until)}`:""}.</span>
        ${n(`Back to ${this._nameOf(t.active)}`,()=>{this._use(t.active,e)})}
      </div>`)}if(t.planned){const e=t.planned,s=this.hass?.config.time_zone??"UTC";a.push(W`<div class="state">
        <span><b>${this._nameOf(e.schedule)}</b> starts ${this._dayText(new Date(e.start),s)}${e.until?`, until the end of ${this._lastDay(e.until)}`:""}.</span>
        ${n("Cancel",()=>{this._command("cancel_plan")})}
      </div>`)}if(i&&e!==Zt){const i=(e,s,i=!1)=>W`<button class="btn small ${i?"primary":""} ${this._panel===e?"open":""}" aria-expanded=${this._panel===e}
          ?disabled=${"use"===e&&!!t.switching} @click=${()=>this._openPanel(e)}>${s}</button>`,n=e!==s;a.push(W`<div class="state">
        <span class="quiet">${n?"Not on. Edits here are kept for when it is.":""}</span>
        <span class="acts">
          ${(n||t.active===e)&&(e!==Xt||n)?i("use",n?`Use ${this._nameOf(e)}`:"Change end",n):V}
          ${i("record","Record")}
          ${e===Xt?V:i("edit","Rename or delete")}
        </span>
      </div>`)}return W`${a}`}_renderHousePanel(t,e){switch(this._panel){case"new":return this._renderNew(t);case"use":return this._renderUse(e);case"record":return this._renderRecord(e);default:return this._renderEdit(e)}}_roomChips(){const t=this._visible,e=this._form,s=e.rooms.length===t.length;return W`<div class="chips">
      <span class="lbl">Rooms</span>
      ${t.map(t=>{const s=e.rooms.includes(t.climate);return W`<button class="chip ${s?"on":""}" aria-pressed=${s}
          @click=${()=>this._set({rooms:s?e.rooms.filter(e=>e!==t.climate):[...e.rooms,t.climate]})}>${t.name}</button>`})}
      ${t.length>1?W`<button class="chip" @click=${()=>this._set({rooms:s?[]:t.map(t=>t.climate)})}>${s?"None":"All rooms"}</button>`:V}
    </div>`}_panelButtons(t,e,s){return W`<div class="row">
      <button class="btn" @click=${()=>this._panel=null}>Cancel</button>
      <button class="btn primary" ?disabled=${!e||this._busy} @click=${s}>${this._busy?"Working…":t}</button>
    </div>`}_renderNew(t){const e=this._form,s=t=>this._set({shift:Math.max(-5,Math.min(5,e.shift+.5*t))});return W`<div class="panel form">
      <label class="field"><span>Name</span>
        <input type="text" maxlength="40" placeholder="Home all day" .value=${e.name}
          @input=${t=>this._set({name:t.target.value})}></label>
      <label class="field"><span>Copy from</span>
        <select @change=${t=>this._set({source:t.target.value})}>
          ${t.list.map(t=>W`<option value=${t.id} ?selected=${t.id===e.source}>${t.name}</option>`)}
        </select></label>
      <div class="field"><span>Warmer or cooler by</span>
        <span class="stepper">
          <button aria-label="Cooler" ?disabled=${e.shift<=-5} @click=${()=>s(-1)}>−</button>
          <span class="setting-value">${e.shift>0?"+":""}${e.shift}°</span>
          <button aria-label="Warmer" ?disabled=${e.shift>=5} @click=${()=>s(1)}>+</button>
        </span></div>
      ${e.shift?this._roomChips():V}
      <label class="field check"><input type="checkbox" .checked=${e.everyDay}
          @change=${t=>this._set({everyDay:t.target.checked})}>
        <span>Use each room's Saturday every day, for holidays at home</span></label>
      <div class="hint">Rooms that stay the same as Normal follow it, including later edits.</div>
      ${this._panelButtons("Create",!!e.name.trim(),()=>{this._create()})}
    </div>`}_renderUse(t){const e=this._form,s=this._single?[]:this._visible,i=[["open","Until I switch back"],["until","Until the end of"],...e.scope?[]:[["dates","Between dates"]]],a=this._isoDay(),n="dates"===e.when&&e.first>a,o=this._wouldChange(t,e.scope),r="open"===e.when||!!e.last&&e.last>=a&&("dates"!==e.when||!!e.first&&e.first<=e.last),l=(t,s)=>W`<label class="field"><span>${s}</span>
      <input type="date" min=${a} .value=${e[t]}
        @change=${e=>this._set({[t]:e.target.value})}></label>`;return W`<div class="panel form">
      <label class="field"><span>Where</span>
        <select @change=${t=>{const s=t.target.value;this._set({scope:s,when:s&&"dates"===e.when?"open":e.when})}}>
          <option value="" ?selected=${!e.scope}>Whole house</option>
          ${(s.length?s:this._visible).map(t=>W`<option value=${t.climate} ?selected=${t.climate===e.scope}>${t.name} only</option>`)}
        </select></label>
      ${t===Xt?V:W`<div class="chips" role="radiogroup" aria-label="How long">
            ${i.map(([t,s])=>W`<button role="radio" aria-checked=${e.when===t} class="chip ${e.when===t?"on":""}"
              @click=${()=>this._set({when:t})}>${s}</button>`)}
          </div>
          ${"dates"===e.when?l("first","First day"):V}
          ${"open"===e.when?V:l("last","Last day")}`}
      <div class="hint">
        ${n?"":o.length?`Changes ${o.map(t=>t.name).join(", ")}.`:"No room's heating changes from what is on now."}
        ${"open"===e.when?"":"Normal comes back by itself."}
      </div>
      ${this._panelButtons(n?"Plan it":"Switch now",r,()=>{this._use(t,e.scope||void 0,t===Xt?void 0:e)})}
    </div>`}_renderRecord(t){const e=this._form,[s,i,a]=(e.date||this._isoDay()).split("-").map(Number),n=ct[(new Date(Date.UTC(s,i-1,a)).getUTCDay()+6)%7],o=[...bt("three_day"),[...ct]];["saturday","sunday"].includes(n)||o.unshift([n]);const r=(t,e)=>t.join()===e.join();return W`<div class="panel form">
      <div class="hint">Run the heating by hand for a day, then turn what you did into ${this._nameOf(t)}.
        Time when everyone was out, and the rest of today, stay as they are.</div>
      <label class="field"><span>What happened on</span>
        <input type="date" min=${this._isoDay(-9)} max=${this._isoDay()} .value=${e.date}
          @change=${t=>{const e=t.target.value;if(!e)return;const[s,i,a]=e.split("-").map(Number),n=ct[(new Date(Date.UTC(s,i-1,a)).getUTCDay()+6)%7];this._set({date:e,days:vt("three_day",n)})}}></label>
      <div class="chips" role="radiogroup" aria-label="Use it for">
        <span class="lbl">Use it for</span>
        ${o.map(t=>W`<button role="radio" aria-checked=${r(t,e.days)} class="chip ${r(t,e.days)?"on":""}"
          @click=${()=>this._set({days:t})}>${wt(t)}</button>`)}
      </div>
      ${this._single?V:this._roomChips()}
      ${this._panelButtons("Show me",!!e.date&&e.rooms.length>0,()=>{this._record()})}
    </div>`}_renderEdit(t){const e=this._form,s=this._nameOf(t);return W`<div class="panel form">
      <label class="field"><span>Name</span>
        <input type="text" maxlength="40" .value=${e.name}
          @input=${t=>this._set({name:t.target.value})}></label>
      <div class="row">
        <button class="btn danger" ?disabled=${this._busy} @click=${async()=>{if(e.sure){if(await this._command("delete",{schedule:t})){const{[t]:e,...s}=this._draftsBy;this._draftsBy=s,this._setView(null)}}else this._set({sure:!0})}}>${e.sure?`Really delete ${s}?`:"Delete"}</button>
        <span class="gap"></span>
        <button class="btn" @click=${()=>this._panel=null}>Cancel</button>
        <button class="btn primary" ?disabled=${this._busy||!e.name.trim()||e.name===s} @click=${async()=>{await this._command("rename",{schedule:t,name:e.name})&&(this._panel=null)}}>Rename</button>
      </div>
    </div>`}_renderAwayTab(){const t=!!this._presence&&"off"===this.hass?.states[this._presence]?.state;return W`<div data-keep>
      <div class="hint">${t?W`<b>Everyone is out, so Away is on now.</b> `:V}Tado turns Away on by itself when
        everyone is out, whichever schedule is on, and goes back to that schedule when someone comes home.</div>
      <div class="settings away-tab">
        ${this._visible.map(t=>t.away_entity?this._renderAway(t,t.name):W`<div class="setting"><span class="setting-name">${t.name}</span><span class="setting-note">No away temperature</span></div>`)}
      </div>
    </div>`}_renderMode(t){if(!this._house||this._viewId===Xt||!this._normalWeek(t))return V;const e=this._drafts[t.climate]?.normal??!!t.asNormal,s=this._week(t);return W`<div class="chips layout">
      <span class="lbl">Times</span>
      <span class="toggle" role="radiogroup" aria-label="Times">
        <button role="radio" aria-checked=${e} class=${e?"on":""} ?disabled=${!this._isAdmin}
          title="Follows Normal, including later edits"
          @click=${()=>{this._selected=null,this._patch(t.climate,{normal:!0})}}>As Normal</button>
        <button role="radio" aria-checked=${!e} class=${e?"":"on"} ?disabled=${!this._isAdmin}
          title="Separate from Normal"
          @click=${()=>e&&s&&this._patch(t.climate,{normal:!1,week:ut(s)})}>Own times</button>
      </span>
    </div>`}get _overviewLayout(){if(this._houseLayout)return this._houseLayout;const t=this._visible.map(t=>ft.indexOf(this._layout(t)));return ft[t.length?Math.max(...t):ft.length-1]}_setHouseLayout(t){this._houseLayout=t;try{localStorage.setItem(Jt,t)}catch{}}_renderHouseLayout(t){const e=this._weekView;return W`<div class="chips layout" role="radiogroup" aria-label="Overview days">
      <span class="lbl">Select</span>
      ${ft.map(s=>W`<button role="radio" aria-checked=${!e&&s===t} class="chip ${e||s!==t?"":"on"}"
          title=${"seven_day"===s?"Show each day":`Show ${gt[s]} as groups`}
          @click=${()=>{this._setWeekView(!1),this._setHouseLayout(s)}}>${gt[s]}</button>`)}
      <button role="radio" aria-checked=${e} class="chip ${e?"on":""}"
        title="Every room with each of its own day groups at once"
        @click=${()=>this._setWeekView(!e)}>Week</button>
    </div>`}_setWeekView(t){this._weekView=t;try{localStorage.setItem(Qt,t?"1":"0")}catch{}}_barContents(t,e,s,i=this._weekView){const a=s.includes(this._day)?this._day:s[0];return e?W`
      ${e[a].map(([t,e,s])=>W`<div
          class="seg ${null===s?"off":""}"
          style="left:${t/dt*100}%;width:${(e-t)/dt*100}%;background:${Nt(s)};color:${Rt(s)}"
          title="${Et(t)}–${Et(e)} ${null===s?"off":`${s} °C`}"
        >
          ${!i&&e-t>=150?null===s?"off":s:""}
        </div>`)}
      ${this._warmUps(t,a,e[a]).map(t=>W`<div class="warm ${t.seen?"seen":"est"}"
          style="left:${t.from/dt*100}%;width:${(t.block-t.from)/dt*100}%;--warm:${Nt(t.target)}"
          title="${t.seen?"Heating came on":"Heating expected from"} ${Et(t.from)} for ${t.target}° at ${Et(t.block)}"></div>`)}
      ${this._nowLine(s)}
    `:W`<div class="seg missing">${t.message??"No schedule"}</div>`}_openRoomOn(t,e,s){s.stopPropagation();const i=!e.includes(this._day);i&&(this._day=e[0]),this._room===t.climate&&i?this._selected=null:this._openRoom(t)}_renderHouseMismatch(){const t=vt(this._overviewLayout,this._day);if(t.length<2)return V;const e=this._visible.filter(e=>{const s=this._week(e);return!!s&&t.some(t=>!_t(s[t],s[this._day]))});if(!e.length)return V;const s=e.map(t=>t.name),i=1===s.length?s[0]:s.length<=3?`${s.slice(0,-1).join(", ")} and ${s[s.length-1]}`:`${s.slice(0,2).join(", ")} and ${s.length-2} more rooms`;return W`<div class="note" title=${s.join(", ")}>
      ${wt(t)} aren't all the same in ${i}. Showing ${ht[this._day]} for every room.
    </div>`}_openRoom(t,e){e?.stopPropagation(),this._room!==t.climate?(this._room=t.climate,this._selected=null,this._active=null,this._closeCopy(),this._scrollToRoom=!0):this._closeRoom()}_closeRoom(){this._room=null,this._selected=null,this._active=null,this._closeCopy()}_cardClick(t){if(!this._room)return;t.composedPath().some(t=>t instanceof HTMLElement&&t.dataset&&"keep"in t.dataset)||this._closeRoom()}_cardKey(t){"Escape"===t.key&&this._room&&!this._drag&&this._closeRoom()}_renderRoom(t){const e=this._week(t),s=this._currentTemp(t),[i,a]=this._scale,n=t=>function(t,e,s){return null===t?14:22+(Math.min(s,Math.max(e,t))-e)/(s-e)*78}(t,i,a),o=e?.[this._day]??[],r=this._isAdmin&&!!e,l=this._layout(t),c=this._group(t),h=!!e&&c.some(t=>!_t(e[t],e[this._day])),d=W`
      ${r?V:W`<div class="hint-row"><div class="hint">${this._isAdmin?"No schedule yet.":"Read only: an admin can edit."}</div></div>`}
      <div class="editor" @pointermove=${this._onDrag} @pointerup=${this._endDrag} @pointercancel=${this._endDrag}>
        ${o.map(([t,e,s],i)=>W`<div
            class="blk ${i===this._selected?"sel":""} ${null===s?"off":""} ${this._tempDrag?.index===i?"lifting":""}"
            style="left:${t/dt*100}%;width:${(e-t)/dt*100}%;height:${n(s)}%;background:${Nt(s)};color:${Rt(s)}"
            @click=${()=>{r&&(this._closeCopy(),this._selected=i===this._selected?null:i)}}
            title="${Et(t)}–${Et(e)}"
          >
            ${r?W`<div class="grab" title="Drag up or down to change the temperature"
                  @click=${t=>t.stopPropagation()}
                  @pointerdown=${t=>this._startTempDrag(t,i)}></div>`:V}
            <span>${e-t>=60?null===s?"off":`${s}°`:""}</span>
          </div>`)}
        ${r?o.slice(0,-1).map(([,e],s)=>W`<div
                class="handle"
                style="left:${e/dt*100}%"
                role="slider"
                tabindex="0"
                title="Drag to move this time in 15-minute steps (or use the arrow keys)"
                aria-label="Change from ${null===o[s][2]?"off":`${o[s][2]}°`} to ${null===o[s+1][2]?"off":`${o[s+1][2]}°`}"
                aria-valuemin="0"
                aria-valuemax=${dt}
                aria-valuenow=${e}
                aria-valuetext=${Et(e)}
                @pointerdown=${t=>this._startDrag(t,s)}
                @focus=${()=>this._active=s}
                @blur=${()=>!this._drag&&(this._active=null)}
                @keydown=${e=>this._keyBoundary(e,t,o,s)}
              ></div>`):V}
        ${this._warmUps(t,this._day,o).map(t=>W`<div class="warm ${t.seen?"seen":"est"}"
            style="left:${t.from/dt*100}%;width:${(t.block-t.from)/dt*100}%;height:${n(t.target)}%;--warm:${Nt(t.target)}">
            <span class="warm-at">${t.seen?"":"~"}${Et(t.from)}</span>
          </div>`)}
        ${null!==s&&s>=i&&s<=a?W`<div class="curline" style="bottom:${n(s)}%" title="Now ${s}°"></div>`:V}
        ${this._overlay?this._renderActual(t,n):V}
        ${this._nowLine(c)}
        ${r?this._renderReadout(o):V}
      </div>
      ${o.length?this._renderDims(o,r):this._axis()}
      <div class="keys">
        ${this._overlay?this._renderActualKey(t):V}
        ${this._renderWarmKey(t,o)}
      </div>
    `,p=r&&this._copyOpen?this._renderCopy(t):r&&null!==this._selected&&o[this._selected]?this._renderBlockPanel(t,o,this._selected):V;return W`
      <div class="panel schedule">
      <div class="inline-head">
        ${this._single?W`<span class="title">${this._config.title??"Heating schedule"}</span>`:V}
        ${"in_sync"===t.status?W`<span class="status"></span>`:W`<span class="status ${"error"===t.status||"conflict"===t.status?"err":"busy"}"
              title=${t.message??""}>${ee[t.status]??t.status}</span>`}
        <span class="head-actions">
          <button class="chip ${this._overlay?"on":""}" aria-pressed=${this._overlay}
            title="Show the room temperature and when the radiator was calling"
            @click=${this._toggleOverlay}>Actual</button>
          ${r?this._renderPanelToggle(o):V}
          ${this._dirty(t)?W`<span class="room-save">
                <button class="btn" @click=${e=>{e.stopPropagation(),this._discardRoom(t)}}>Discard</button>
                <button class="btn primary" ?disabled=${this._saving} title="Save: ${this._describe(t,this._changes(t))}"
                  @click=${e=>{e.stopPropagation(),this._save(t)}}>
                  ${this._saving?"Saving…":"Save"}</button>
              </span>`:V}
          ${this._single?V:W`<button class="btn show-all" @click=${t=>{t.stopPropagation(),this._closeRoom()}}>Close</button>`}
        </span>
      </div>
      <div class="top">
        <div class="top-main">
          ${this._renderMode(t)}
          ${this._renderLayout(t,l,r)}
        </div>
        ${this._renderSettings(t)}
      </div>
      ${h?W`<div class="note">${wt(c)} aren't all the same. Showing
            ${ht[this._day]}; an edit here applies to all of ${wt(c)}.</div>`:V}
      ${t.message&&"in_sync"!==t.status?W`<div class="note ${"error"===t.status?"err":""}">${t.message}</div>`:V}
      ${e?this._renderPeriods(t,e,d):d}
      </div>
      ${p}
    `}_renderLayout(t,e,s){return W`<div class="chips layout" role="radiogroup" aria-label="Day layout">
      <span class="lbl">Select</span>
      ${ft.map(i=>W`<button
          role="radio"
          aria-checked=${i===e}
          class="chip ${i===e?"on":""}"
          ?disabled=${!s}
          title=${"seven_day"===i?"Edit each day separately":`Edit ${gt[i]} together`}
          @click=${()=>i!==e&&this._setLayout(t,i)}
        >
          ${gt[i]}
        </button>`)}
    </div>`}_renderActual(t,e){const s=this._actual;if(!s||s.key!==this._actualKey(t))return V;const i=s.temps.map(([t,s])=>`${t.toFixed(1)},${(t=>100-e(t))(s).toFixed(2)}`).join(" ");return W`<svg class="actual" viewBox="0 0 ${dt} 100" preserveAspectRatio="none" aria-hidden="true">
      ${s.spans.map(([t,e,s])=>{const i=Math.max(1.5,Math.min(100,Math.max(0,s)));return B`<rect class="calling" x=${t} width=${Math.max(e-t,2)} y=${100-i} height=${i}></rect>`})}
      ${s.temps.length?B`<polyline class="trace-halo" points=${i}></polyline><polyline class="trace" points=${i}></polyline>`:V}
    </svg>`}_renderActualKey(t){const e=this._actual,s=e&&e.key===this._actualKey(t),i=s?new Intl.DateTimeFormat(void 0,{weekday:"short",day:"numeric",month:"short",timeZone:"UTC"}).format(new Date(Date.UTC(e.date.y,e.date.m-1,e.date.d))):"",a=s?e.spans.reduce((t,[e,s])=>t+(s-e),0):0,n=this._week(t),o=s&&n?function(t,e){const s=(t,e)=>null===e?null===t||t<=5:null!==t&&Math.abs(t-e)<.25;let i=0;for(let a=0;a<t.length-1;a++){const[n,o]=t[a],r=t[a+1][0];e.forEach(([t,a,l],c)=>{const h=Math.max(n,t),d=Math.min(r,a);if(d<=h||s(o,l))return;const p=e[c+1];p&&s(o,p[2])||(i+=d-h)})}return i}(e.setpoints,n[this._day]):0;return W`<div class="actual-key">
      ${s?e.error?W`<span class="err">${e.error}</span>`:W`<span class="key"><i class="k-line"></i>Room</span>
              <span class="key" title="Radiator calling; bar height = valve demand, 100% = full height"><i class="k-bar"></i>Calling${a?W` ${Mt(Math.round(a))}`:V}</span>
              ${o>30?W`<span class="stale" title="Tado's setpoint differed from this schedule for ${Mt(Math.round(o))} that day">
                    Note: values reflect ${!1===t.live?"a different":"a previous"} schedule (${i})</span>`:W`<span class="when">${i}</span>`}`:W`<span>Loading history…</span>`}
    </div>`}_renderSettings(t){const e=this._renderEarly(t),s=this._renderAway(t);return e===V&&s===V?V:W`<div class="settings">${e}${s}</div>`}_renderEarly(t){if(!t.early_start)return V;const e=this._earlySaved(t),s=this._earlyOn(t),i=e=>this._patch(t.climate,{early:e});return W`<div class="setting">
      <span class="setting-name" title="Tado starts heating early so the room is warm when a block begins">
        Early start${this._changes(t).early?W`<span class="dot" title="Unsaved"></span>`:V}
      </span>
      ${null===e?W`<span class="setting-note">Not reported by Tado yet</span>`:W`<span class="toggle" role="radiogroup" aria-label="Early start">
            <button role="radio" aria-checked=${!s} class=${s?"":"on"} ?disabled=${!this._isAdmin} @click=${()=>i(!1)}>Off</button>
            <button role="radio" aria-checked=${s} class=${s?"on":""} ?disabled=${!this._isAdmin} @click=${()=>i(!0)}>On</button>
          </span>`}
    </div>`}_renderAway(t,e="Away"){if(!t.away_entity)return V;const s=null!==this._awaySaved(t),i=this._away(t),a=0===i?"Frost":`${i} °C`;return W`<div class="setting">
      <span class="setting-name"
        title="What Tado heats to when everyone is out. Frost protection only heats to stop pipes freezing.">
        ${e}${this._changes(t).away?W`<span class="dot" title="Unsaved"></span>`:V}
      </span>
      ${s&&null!==i?this._isAdmin?W`<span class="stepper">
              <button aria-label="Cooler away temperature" ?disabled=${0===i} @click=${()=>this._setAway(t,!i||Tt(i,-1)<5?0:Tt(i,-1))}>−</button>
              <span class="setting-value" title=${0===i?"Frost protection":""}>${a}</span>
              <button aria-label="Warmer away temperature" ?disabled=${i>=25} @click=${()=>this._setAway(t,!i||i<5?5:Math.min(25,Tt(i,1)))}>+</button>
            </span>`:W`<span class="setting-value">${a}</span>`:W`<span class="setting-note">Not reported by Tado yet</span>`}
    </div>`}_renderWarmKey(t,e){const s=this._warmUps(t,this._day,e),i=t.early_start;if(!s.length||!i)return V;const a=i.samples?`${i.rate} °C/h, from ${i.samples} warm-up${1===i.samples?"":"s"}`:`${i.rate} °C/h until one is seen`;return W`<div class="actual-key">
      <span class="key" title="Early Start, estimated from the room's heat-up rate: ${a}"><i class="sw est"></i>~ Est. start</span>
      ${s.some(t=>t.seen)?W`<span class="key" title="Early Start seen in the room's history"><i class="sw seen"></i>Seen start</span>`:V}
    </div>`}_renderBlockPanel(t,e,s){const[i,a,n]=e[s],o=i=>this._editGroup(t,zt(e,s,i)),r=n??18,l=t.min_temp,c=t.max_temp;return W`<div class="panel">
      <div class="panel-head">${Et(i)}–${Et(a)} · ${null===n?"off":`${n} °C`}</div>
      <div class="presets" role="group" aria-label="Temperature">
        <span class="temp-entry">
          <button aria-label="Half a degree cooler" ?disabled=${null!==n&&n<=l}
            @click=${()=>o(Math.max(l,Tt(r,-1)))}>−</button>
          <span class="temp-value" aria-live="polite">${null===n?"Off":`${n} °C`}</span>
          <button aria-label="Half a degree warmer" ?disabled=${null!==n&&n>=c}
            @click=${()=>o(Math.min(c,Tt(r,1)))}>+</button>
        </span>
        ${this._presets.map(t=>W`<button class="preset ${n===t.temperature?"on":""}" @click=${()=>o(t.temperature)}
            style="--c:${Nt(t.temperature)}" aria-pressed=${n===t.temperature}>
            <i></i><span class="preset-name">${t.name}</span>
            ${null!==t.temperature?W`<span class="preset-temp">${t.temperature}°</span>`:V}
          </button>`)}
      </div>
      <div class="chips">
        <button class="chip" ?disabled=${a-i<30}
          @click=${()=>this._editGroup(t,function(t,e){const[s,i,a]=t[e];if(i-s<30)return t;const n=Math.min(i-pt,Math.max(s+pt,Ct((s+i)/2))),o=t.map(t=>[t[0],t[1],t[2]]);return o.splice(e,1,[s,n,a],[n,i,a]),o}(e,s))}>Split</button>
        <button class="chip" ?disabled=${s>=e.length-1}
          @click=${()=>this._editGroup(t,function(t,e){if(e<0||e>=t.length-1)return t;const s=t.map(t=>[t[0],t[1],t[2]]);return s[e][1]=s[e+1][1],s.splice(e+1,1),s}(e,s))}>Merge with next</button>
      </div>
    </div>`}_renderPeriods(t,e,s){const i=bt(this._layout(t));if(1===i.length)return W`<div class="period-single"><span class="lane-day on">${wt(i[0])}</span></div>${s}`;const a=this.hass?se(this.hass.config.time_zone).day:null;return W`<div class="room-week" role="group" aria-label="${t.name} periods">
      ${i.map(i=>{const n=this._weekOpen&&i.includes(this._day);return W`<div class="lane ${n?"open on":""}" title=${wt(i)} aria-expanded=${n}
            @click=${()=>{n?(this._weekOpen=!1,this._selected=null):(this._day=a&&i.includes(a)?a:i[0],this._weekOpen=!0,this._openTempForDay())}}>
            <span class="lane-day">${wt(i)}</span>
            <div class="bar mini">${this._barContents(t,e,i,!0)}</div>
          </div>
          ${n?W`<div class="week-detail">${s}</div>`:V}`})}
    </div>`}_defaultBlock(t){const e=this.hass?se(this.hass.config.time_zone):null;if(e&&e.day===this._day){const s=t.findIndex(([t,s])=>t<=e.minute&&e.minute<s);if(s>=0)return s}return Math.max(0,t.findIndex(([,,t])=>null!==t))}_openTempForDay(){const t=this._room?this._zone(this._room):void 0,e=t&&this._week(t)?.[this._day];this._closeCopy(),this._selected=t&&e&&this._isAdmin?this._defaultBlock(e):null}_renderPanelToggle(t){const e=!this._copyOpen&&null!==this._selected,s=this._copyOpen;return W`<span class="toggle panel-toggle" role="group" aria-label="Panel">
      <button class=${e?"on":""} aria-pressed=${e} @click=${()=>{e?this._selected=null:(this._closeCopy(),this._selected=this._defaultBlock(t))}}>Temp</button>
      <button class=${s?"on":""} aria-pressed=${s} @click=${()=>{s?this._closeCopy():(this._selected=null,this._copyOpen=!0)}}>Copy</button>
    </span>`}_renderCopy(t){const e=this._group(t);if(!this._copyOpen)return W``;const s=(t,e)=>t.includes(e)?t.filter(t=>t!==e):[...t,e],i="week"===this._copyScope,a=bt(this._layout(t)).filter(t=>!t.includes(this._day)),n=this._zones.filter(e=>(this._copyTo||e.climate!==t.climate)&&e.week),o=this._viewId===Zt?[]:this._house?.list??[],r=this._copyTo??this._viewId,l=i||this._copyTo?this._copyRooms.length>0:this._copyDays.length>0||this._copyRooms.length>0;return W`<div class="panel">
      <div class="panel-top">
        <span class="panel-head">Copy from ${t.name}${o.length>1?` in ${this._nameOf(this._viewId)}`:""}</span>
        <span class="panel-actions">
          <button class="btn" @click=${this._closeCopy}>Cancel</button>
          <button class="btn primary" ?disabled=${!l} @click=${this._applyCopy}>Copy</button>
        </span>
      </div>
      <div class="chips copy-row">
        <span class="copy-scope" role="radiogroup" aria-label="What to copy">
          <button role="radio" aria-checked=${!i} class="chip ${i?"":"on"}"
            @click=${()=>this._copyScope="group"}>${wt(e)}</button>
          <button role="radio" aria-checked=${i} class="chip ${i?"on":""}"
            @click=${()=>{this._copyScope="week",this._copyDays=[]}}>Week</button>
        </span>
        ${!i&&a.length?W`<span class="lbl copy-to">to</span>
              ${a.map(t=>W`<button class="chip ${this._copyDays.includes(t[0])?"on":""}"
                  @click=${()=>this._copyDays=s(this._copyDays,t[0])}>${wt(t)}</button>`)}`:V}
      </div>
      ${o.length>1?W`<div class="chips copy-row" role="radiogroup" aria-label="Schedule to copy into">
            <span class="lbl">into</span>
            ${o.map(e=>W`<button role="radio" aria-checked=${e.id===r} class="chip ${e.id===r?"on":""}"
              @click=${()=>{this._copyTo=e.id===this._viewId?null:e.id,this._copyRooms=this._copyTo?[t.climate]:[]}}>${e.name}</button>`)}
          </div>`:V}
      <div class="chips copy-row" title=${i?"Their whole week and day layout are replaced":""}>
        <span class="lbl">${this._copyTo?"rooms":i?"to":a.length?"and also in":"to"}</span>
        ${n.map(t=>W`<button class="chip ${this._copyRooms.includes(t.climate)?"on":""}"
            @click=${()=>this._copyRooms=s(this._copyRooms,t.climate)}>${t.name}</button>`)}
        ${n.length>1?W`<button class="chip" @click=${()=>this._copyRooms=this._copyRooms.length===n.length?[]:n.map(t=>t.climate)}>
              ${this._copyRooms.length===n.length?"None":"All rooms"}</button>`:V}
      </div>
      ${this._copyTo?W`<div class="hint copy-plan">Opens ${this._nameOf(this._copyTo)} with the copy ready to save.</div>`:!i&&this._copyRooms.length?W`<div class="hint copy-plan">
            Writes ${this._copyPlan(this._copyRooms,[...new Set([...e,...xt(this._layout(t),this._copyDays)])]).map(t=>`${t.name}: ${this._daysLabel(this._zone(t.climate),t.days)}`).join(" · ")}.
            Each room then needs saving.
          </div>`:V}
    </div>`}_describe(t,e){const s=[];if(e.layout&&s.push(`layout ${gt[this._layout(t)]}`),e.days.length&&s.push(`schedule ${this._daysLabel(t,e.days)}`),e.away){const e=this._away(t);s.push("away "+(0===e?"frost protection":`${e} °C`))}return"normal"===e.mode&&s.push("as Normal"),"own"!==e.mode||e.days.length||s.push("own times"),e.early&&s.push("early start "+(this._earlyOn(t)?"on":"off")),s.join("; ")}_renderFooter(){const t=this._zones.map(t=>({z:t,c:this._changes(t)})).filter(({z:t})=>this._dirty(t));if(!t.length&&!this._error)return V;const e=t.some(({z:t})=>this._sends(t))?" to Tado":"",s=this._house&&this._viewId!==Zt?` in ${this._nameOf(this._viewId)}`:"";return W`
      ${t.length?W`<div class="changes">
            <div class="panel-head">Unsaved changes${s}</div>
            ${t.map(({z:e,c:s})=>W`<div class="change-row">
              <span>${e.name}: ${this._describe(e,s)}</span>
              ${t.length>1?W`<span class="change-actions">
                    <button class="btn" @click=${()=>this._discardRoom(e)}>Discard</button>
                    <button class="btn primary" ?disabled=${this._saving} @click=${()=>this._save(e)}>Save</button>
                  </span>`:V}
            </div>`)}
          </div>`:V}
      ${this._error?W`<div class="note err">${this._error}</div>`:V}
      ${t.length?W`<div class="row">
            <button class="btn" @click=${this._discard}>${t.length>1?"Discard all":"Discard"}</button>
            <button class="btn primary" ?disabled=${this._saving} @click=${()=>this._save()}>
              ${this._saving?"Saving…":`Save${t.length>1?" all":""}${e}`}
            </button>
          </div>`:V}
    `}}ie.properties={hass:{attribute:!1},_config:{state:!0},_zones:{state:!0},_day:{state:!0},_room:{state:!0},_selected:{state:!0},_draftsBy:{state:!0},_house:{state:!0},_view:{state:!0},_panel:{state:!0},_form:{state:!0},_busy:{state:!0},_notice:{state:!0},_copyTo:{state:!0},_copyOpen:{state:!0},_copyDays:{state:!0},_copyRooms:{state:!0},_copyScope:{state:!0},_saving:{state:!0},_error:{state:!0},_now:{state:!0},_active:{state:!0},_editorWidth:{state:!0},_presets:{state:!0},_layoutNow:{state:!0},_overlay:{state:!0},_houseLayout:{state:!0},_weekView:{state:!0},_weekOpen:{state:!0},_actual:{state:!0}},ie.styles=((t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,s,i)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[i+1],t[0]);return new a(i,t,s)})`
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
    button.cur.save-room { border: none; border-radius: 4px; padding: 2px 0; cursor: pointer; font-weight: 600; text-align: center;
      background: var(--warning-color, #ffa000); color: #fff; }
    button.cur.save-room:disabled { opacity: .5; cursor: default; }
    .change-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: 3px 0; }
    .change-actions { display: flex; gap: 6px; flex: 0 0 auto; }
    .copy-plan { margin: 6px 0 0; }
    .legend { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 10px; font-size: 11px; color: var(--secondary-text-color); }
    .legend i { display: inline-block; width: 10px; height: 10px; border-radius: 2px; margin-right: 4px; vertical-align: -1px; }
    .tabs { margin: 2px 0 8px; }
    .tab {
      display: inline-flex; align-items: center; gap: 6px; min-height: 32px; padding: 4px 12px; border-radius: 8px; cursor: pointer;
      font-size: 14px; border: 1px solid var(--divider-color, rgba(127,127,127,.4)); background: none; color: var(--primary-text-color);
    }
    .tab.on { background: var(--primary-color); border-color: var(--primary-color); color: var(--text-primary-color, #fff); }
    .tab.add { border-style: dashed; color: var(--secondary-text-color); }
    .tab.add.on { color: var(--text-primary-color, #fff); }
    .tab:focus-visible, .btn:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
    .live { width: 8px; height: 8px; border-radius: 50%; background: var(--success-color, #43a047); flex: none; }
    .tab.on .live { background: currentColor; }
    .state { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 4px 10px; font-size: 13px; margin: 6px 0; }
    .state.on { padding: 6px 8px; border-radius: 8px; background: color-mix(in srgb, var(--primary-color, #03a9f4) 11%, var(--card-background-color, #fff)); }
    .state .quiet { color: var(--secondary-text-color); font-size: 12px; }
    .acts { display: inline-flex; flex-wrap: wrap; gap: 6px; margin-left: auto; }
    .btn.small { padding: 5px 12px; }
    .state > .btn { margin-left: auto; }
    .btn.open { background: color-mix(in srgb, var(--primary-color, #03a9f4) 14%, transparent); }
    .btn.danger { color: var(--error-color, #db4437); border-color: currentColor; }
    .form { display: grid; gap: 8px; margin: 6px 0 10px; }
    .form .hint, .form .chips, .form .row { margin: 0; }
    .form .chips { align-items: center; }
    .field { display: flex; align-items: center; justify-content: space-between; gap: 12px; min-height: 32px; }
    .field.check { justify-content: flex-start; }
    .field input[type="text"], .field input[type="date"], .field select {
      font: inherit; font-size: 14px; padding: 6px 8px; min-width: 0; width: 58%; box-sizing: border-box; border-radius: 6px;
      border: 1px solid var(--divider-color, rgba(127,127,127,.4)); background: var(--card-background-color, #fff);
      color: var(--primary-text-color); color-scheme: light dark;
    }
    .gap { flex: 1; }
    .name small { display: block; font-size: 10.5px; line-height: 1.2; color: var(--secondary-text-color); }
    .name small.other { color: var(--primary-color); }
    .follows { opacity: .7; }
    .was { display: flex; height: 4px; margin-top: 2px; border-radius: 2px; overflow: hidden; opacity: .85; }
    .settings.away-tab { grid-template-columns: 1fr auto; max-width: 460px; }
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
    /* inside the tinted panel, label patches match the wash near the bottom */
    /* panels inside the tinted room box are solid card colour, so they read as layers */
    .inline .panel { background: var(--card-background-color, #fff); }
    .inline .dim span { background: var(--card-background-color, #fff); }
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
    .inline {
      grid-column: 1 / -1; margin: -4px -10px 8px; padding: 4px 10px 10px; border-radius: 10px;
      /* a soft wash of the theme's accent, so the open room reads as part of its
         blue-outlined row; mixed from theme colours so it works light and dark */
      --wash: color-mix(in srgb, var(--primary-color, #03a9f4) 11%, var(--card-background-color, #fff));
      border: 1px solid color-mix(in srgb, var(--primary-color, #03a9f4) 32%, transparent);
      background: var(--wash);
      animation: inline-in .16s ease-out; min-width: 0;
    }
    /* the open room's summary row, inside its box, on the same columns as the rest */
    .inline-row {
      display: grid; grid-template-columns: minmax(64px, 26%) minmax(0, 1fr) 34px; gap: 5px 6px;
      align-items: center; margin-bottom: 6px;
    }
    .inline-row .name { color: var(--primary-text-color); font-weight: 500; }
    @keyframes inline-in { from { opacity: 0; transform: translateY(-4px); } }
    @media (prefers-reduced-motion: reduce) { .inline { animation: none; } }
    .panel.schedule { margin-top: 6px; padding: 6px 10px 8px; font-size: inherit; }
    .panel.schedule > .top .chips.layout { margin-top: 2px; }
    .panel.schedule > .inline-head { padding-bottom: 6px; margin-bottom: 4px; border-bottom: 1px solid var(--divider-color, rgba(127,127,127,.2)); }
    .inline-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 4px; }
    .btn.show-all { padding: 4px 12px; }
    .grid.week .axis { padding-left: 52px; }
    .grid.week { row-gap: 9px; }
    .lanes { display: grid; gap: 2px; min-width: 0; border-radius: 5px; }
    .lanes.open { box-shadow: 0 0 0 2px var(--primary-color); }
    .lane { display: grid; grid-template-columns: 46px 1fr; align-items: center; gap: 6px; cursor: pointer; }
    .lane-day { font-size: 10.5px; color: var(--secondary-text-color); text-align: right; white-space: nowrap; font-variant-numeric: tabular-nums; }
    .lane.on .lane-day { color: var(--primary-color); font-weight: 600; }
    .bar.mini { height: 9px; border-radius: 3px; }
    .bar.mini .seg { border-right-width: 1px; }
    .lane:hover .bar.mini { filter: brightness(.96); }
    .name.open { color: var(--primary-text-color); font-weight: 500; }
    .bar.open { box-shadow: 0 0 0 2px var(--primary-color); }
    .hint-row { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: 4px 0 8px; }
    .hint-row .hint { margin: 0; }
    .hint-row .chip { flex: none; margin: 0; }
    .actual { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 1; pointer-events: none; overflow: visible; }
    .calling { fill: var(--state-climate-heat-color, #ff8100); opacity: .55; }
    .trace, .trace-halo { fill: none; vector-effect: non-scaling-stroke; stroke-linejoin: round; stroke-linecap: round; }
    .trace { stroke: var(--primary-text-color, #212121); stroke-width: 1.4; opacity: .8; }
    .trace-halo { stroke: var(--card-background-color, #fff); stroke-width: 4; opacity: .85; }
    .keys { display: flex; flex-wrap: wrap; align-items: center; gap: 2px 12px; margin: 2px 0 6px; }
    .keys:empty { display: none; }
    .actual-key { display: contents; font-size: 11px; color: var(--secondary-text-color); }
    .keys { font-size: 11px; color: var(--secondary-text-color); line-height: 1.4; }
    .actual-key .key { margin: 0; }
    .actual-key .when { margin-left: auto; order: 9; font-variant-numeric: tabular-nums; }
    .actual-key .err { color: var(--error-color, #db4437); }
    .k-line { width: 16px; height: 0; border-top: 2px solid var(--primary-text-color); }
    .actual-key .stale { color: var(--warning-color, #b26a00); }
    .k-bar { width: 6px; height: 11px; border-radius: 1px; background: var(--state-climate-heat-color, #ff8100); }
    .grab { position: absolute; left: 0; right: 0; top: -5px; height: 12px; cursor: ns-resize; z-index: 1; touch-action: none; }
    .grab::after {
      content: ""; position: absolute; left: 50%; top: 4px; width: 22px; margin-left: -11px; height: 3px; border-radius: 2px;
      background: var(--primary-text-color, #212121); opacity: 0; transition: opacity .12s;
    }
    .blk:hover .grab::after, .blk.sel .grab::after, .blk.lifting .grab::after { opacity: .45; }
    .blk.lifting { transition: none; outline: 2px solid var(--primary-color); outline-offset: 1px; z-index: 1; }
    .presets { display: flex; flex-wrap: wrap; gap: 6px; margin: 6px 0; }
    .preset {
      display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px 4px 6px; border-radius: 14px; cursor: pointer;
      font-size: 12px; border: 1px solid var(--divider-color, rgba(127,127,127,.4)); background: var(--card-background-color, #fff);
      color: var(--primary-text-color);
    }
    .preset i { width: 14px; height: 14px; border-radius: 4px; background: var(--c); flex: none; box-shadow: inset 0 0 0 1px rgba(0,0,0,.08); }
    .preset-temp { color: var(--secondary-text-color); font-variant-numeric: tabular-nums; }
    .preset.on { border-color: var(--primary-color); box-shadow: 0 0 0 1px var(--primary-color); }
    .preset.on .preset-name { font-weight: 600; }
    .preset:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 1px; }
    .temp-entry {
      display: inline-flex; align-items: center; border: 1px solid var(--divider-color, rgba(127,127,127,.4));
      border-radius: 14px; overflow: hidden; background: var(--card-background-color, #fff); height: 28px;
    }
    .temp-entry button { border: none; background: none; cursor: pointer; padding: 0 10px; height: 100%; font-size: 15px; color: var(--secondary-text-color); }
    .temp-entry button:disabled { opacity: .35; cursor: default; }
    .temp-value { min-width: 50px; text-align: center; font-size: 13px; font-variant-numeric: tabular-nums; color: var(--primary-text-color); }
    .temp-entry button:focus-visible { outline: 2px solid var(--primary-color); outline-offset: -2px; }
    .under > .panel-toggle { margin-left: auto; }
    .hint-buttons { display: inline-flex; gap: 6px; flex: none; }
    .head-actions { display: inline-flex; flex-wrap: wrap; justify-content: flex-end; align-items: center; gap: 8px; margin-left: auto; }
    .room-save { display: inline-flex; align-items: center; gap: 6px; margin-left: 4px; }
    .room-save .btn { padding: 4px 12px; }
    .room-unsaved { font-size: 12px; color: var(--warning-color, #b26a00); cursor: help; }
    .inline-head .status { margin-right: auto; }
    .panel-top { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; margin-bottom: 2px; }
    .panel-actions { display: inline-flex; gap: 8px; }
    .copy-row { align-items: center; }
    .copy-row .lbl { min-width: 68px; }
    .copy-scope { display: inline-flex; gap: 6px; margin-right: 12px; }
    .copy-row .lbl.copy-to { min-width: 0; margin: 0 2px 0 4px; }
    .panel-actions .btn { padding: 4px 12px; }
    .room-week { display: grid; gap: 3px; margin: 6px 0 2px; }
    .room-week .lane { grid-template-columns: 56px 1fr; }
    .period-single { margin: 6px 0 2px; }
    .period-single .lane-day { text-align: left; }
    .room-week .lane.open .lane-day { color: var(--primary-color); font-weight: 600; }
    .room-week .lane.open .bar.mini { box-shadow: 0 0 0 2px var(--primary-color); }
    .week-detail { margin: 6px 0 10px 62px; min-width: 0; }
    .layout { align-items: center; }
    .lbl { font-size: 12px; color: var(--secondary-text-color); margin-right: 2px; }
    /* "Select" and "Days" share a width so their chips line up */
    .layout .lbl, .days-row .lbl { min-width: 40px; }
    .days-row { align-items: center; }
    .under { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; }
    .under > .actual-key { margin: 0; }
    .under > .row { margin: 0 0 0 auto; }
    /* side by side when there's room, stacked on a phone */
    /* Day controls on the left, room settings in the top right; wraps under on a phone */
    .top { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: 4px 24px; }
    .top-main { flex: 1 1 300px; min-width: 0; }
    .settings { flex: 0 0 auto; display: grid; grid-template-columns: auto auto; align-items: center; gap: 6px 12px; margin: 6px 0; }
    .setting { display: contents; }
    .settings .toggle, .settings .stepper, .settings .setting-note, .settings .setting-value { justify-self: end; }
    @media (max-width: 520px) { .settings { flex-basis: 100%; grid-template-columns: 1fr auto; } }
    .setting-name { font-size: 14px; cursor: help; }
    .setting-note { font-size: 12px; color: var(--secondary-text-color); }
    .setting-value { min-width: 52px; text-align: center; font-size: 14px; font-variant-numeric: tabular-nums; }
    .toggle, .stepper { display: inline-flex; align-items: center; border: 1px solid var(--divider-color, rgba(127,127,127,.4)); border-radius: 16px; overflow: hidden; }
    .toggle button, .stepper button {
      border: none; background: none; cursor: pointer; font-size: 13px; padding: 4px 12px; color: var(--secondary-text-color);
    }
    .toggle button.on { background: var(--primary-color); color: var(--text-primary-color, #fff); }
    .stepper button { font-size: 16px; line-height: 1; padding: 4px 11px; }
    .toggle button:disabled, .stepper button:disabled { opacity: .4; cursor: default; }
    .toggle button:focus-visible, .stepper button:focus-visible { outline: 2px solid var(--primary-color); outline-offset: -2px; }
  `,customElements.get("tado-hijack-schedule-card")||(customElements.define("tado-hijack-schedule-card",ie),window.customCards??=[],window.customCards.push({type:"tado-hijack-schedule-card",name:"Tado Hijack schedule",description:"View and edit Tado heating schedules for every room.",preview:!1}),console.info("%c tado-hijack-schedule-card 0.6.0 ","background:#185FA5;color:#fff"));
