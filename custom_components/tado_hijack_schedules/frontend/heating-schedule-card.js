/* tado-hijack-schedule-card · built from frontend/src · do not edit */
const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s=Symbol(),i=new WeakMap;let n=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==s)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const s=this.t;if(e&&void 0===t){const e=void 0!==s&&1===s.length;e&&(t=i.get(s)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&i.set(s,t))}return t}toString(){return this.cssText}};const a=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return(t=>new n("string"==typeof t?t:t+"",void 0,s))(e)})(t):t,{is:o,defineProperty:r,getOwnPropertyDescriptor:l,getOwnPropertyNames:c,getOwnPropertySymbols:d,getPrototypeOf:h}=Object,p=globalThis,u=p.trustedTypes,m=u?u.emptyScript:"",_=p.reactiveElementPolyfillSupport,g=(t,e)=>t,f={toAttribute(t,e){switch(e){case Boolean:t=t?m:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let s=t;switch(e){case Boolean:s=null!==t;break;case Number:s=null===t?null:Number(t);break;case Object:case Array:try{s=JSON.parse(t)}catch(t){s=null}}return s}},y=(t,e)=>!o(t,e),v={attribute:!0,type:String,converter:f,reflect:!1,useDefault:!1,hasChanged:y};Symbol.metadata??=Symbol("metadata"),p.litPropertyMetadata??=new WeakMap;let b=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=v){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const s=Symbol(),i=this.getPropertyDescriptor(t,s,e);void 0!==i&&r(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){const{get:i,set:n}=l(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:i,set(e){const a=i?.call(this);n?.call(this,e),this.requestUpdate(t,a,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??v}static _$Ei(){if(this.hasOwnProperty(g("elementProperties")))return;const t=h(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(g("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(g("properties"))){const t=this.properties,e=[...c(t),...d(t)];for(const s of e)this.createProperty(s,t[s])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,s]of e)this.elementProperties.set(t,s)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const s=this._$Eu(t,e);void 0!==s&&this._$Eh.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const s=new Set(t.flat(1/0).reverse());for(const t of s)e.unshift(a(t))}else void 0!==t&&e.push(a(t));return e}static _$Eu(t,e){const s=e.attribute;return!1===s?void 0:"string"==typeof s?s:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const s=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((s,i)=>{if(e)s.adoptedStyleSheets=i.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of i){const i=document.createElement("style"),n=t.litNonce;void 0!==n&&i.setAttribute("nonce",n),i.textContent=e.cssText,s.appendChild(i)}})(s,this.constructor.elementStyles),s}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){const s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(void 0!==i&&!0===s.reflect){const n=(void 0!==s.converter?.toAttribute?s.converter:f).toAttribute(e,s.type);this._$Em=t,null==n?this.removeAttribute(i):this.setAttribute(i,n),this._$Em=null}}_$AK(t,e){const s=this.constructor,i=s._$Eh.get(t);if(void 0!==i&&this._$Em!==i){const t=s.getPropertyOptions(i),n="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:f;this._$Em=i;const a=n.fromAttribute(e,t.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(t,e,s,i=!1,n){if(void 0!==t){const a=this.constructor;if(!1===i&&(n=this[t]),s??=a.getPropertyOptions(t),!((s.hasChanged??y)(n,e)||s.useDefault&&s.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(a._$Eu(t,s))))return;this.C(t,e,s)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:n},a){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,a??e??this[t]),!0!==n||void 0!==a)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),!0===i&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,s]of t){const{wrapped:t}=s,i=this[e];!0!==t||this._$AL.has(e)||void 0===i||this.C(e,void 0,s,i)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};b.elementStyles=[],b.shadowRootOptions={mode:"open"},b[g("elementProperties")]=new Map,b[g("finalized")]=new Map,_?.({ReactiveElement:b}),(p.reactiveElementVersions??=[]).push("2.1.2");const $=globalThis,x=t=>t,w=$.trustedTypes,k=w?w.createPolicy("lit-html",{createHTML:t=>t}):void 0,A="$lit$",S=`lit$${Math.random().toFixed(9).slice(2)}$`,C="?"+S,E=`<${C}>`,T=document,z=()=>T.createComment(""),M=t=>null===t||"object"!=typeof t&&"function"!=typeof t,D=Array.isArray,O="[ \t\n\f\r]",R=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,P=/-->/g,L=/>/g,N=RegExp(`>|${O}(?:([^\\s"'>=/]+)(${O}*=${O}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),U=/'/g,H=/"/g,j=/^(?:script|style|textarea|title)$/i,I=t=>(e,...s)=>({_$litType$:t,strings:e,values:s}),W=I(1),F=I(2),B=Symbol.for("lit-noChange"),V=Symbol.for("lit-nothing"),K=new WeakMap,q=T.createTreeWalker(T,129);function G(t,e){if(!D(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==k?k.createHTML(e):e}const X=(t,e)=>{const s=t.length-1,i=[];let n,a=2===e?"<svg>":3===e?"<math>":"",o=R;for(let e=0;e<s;e++){const s=t[e];let r,l,c=-1,d=0;for(;d<s.length&&(o.lastIndex=d,l=o.exec(s),null!==l);)d=o.lastIndex,o===R?"!--"===l[1]?o=P:void 0!==l[1]?o=L:void 0!==l[2]?(j.test(l[2])&&(n=RegExp("</"+l[2],"g")),o=N):void 0!==l[3]&&(o=N):o===N?">"===l[0]?(o=n??R,c=-1):void 0===l[1]?c=-2:(c=o.lastIndex-l[2].length,r=l[1],o=void 0===l[3]?N:'"'===l[3]?H:U):o===H||o===U?o=N:o===P||o===L?o=R:(o=N,n=void 0);const h=o===N&&t[e+1].startsWith("/>")?" ":"";a+=o===R?s+E:c>=0?(i.push(r),s.slice(0,c)+A+s.slice(c)+S+h):s+S+(-2===c?e:h)}return[G(t,a+(t[s]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),i]};class Z{constructor({strings:t,_$litType$:e},s){let i;this.parts=[];let n=0,a=0;const o=t.length-1,r=this.parts,[l,c]=X(t,e);if(this.el=Z.createElement(l,s),q.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(i=q.nextNode())&&r.length<o;){if(1===i.nodeType){if(i.hasAttributes())for(const t of i.getAttributeNames())if(t.endsWith(A)){const e=c[a++],s=i.getAttribute(t).split(S),o=/([.?@])?(.*)/.exec(e);r.push({type:1,index:n,name:o[2],strings:s,ctor:"."===o[1]?et:"?"===o[1]?st:"@"===o[1]?it:tt}),i.removeAttribute(t)}else t.startsWith(S)&&(r.push({type:6,index:n}),i.removeAttribute(t));if(j.test(i.tagName)){const t=i.textContent.split(S),e=t.length-1;if(e>0){i.textContent=w?w.emptyScript:"";for(let s=0;s<e;s++)i.append(t[s],z()),q.nextNode(),r.push({type:2,index:++n});i.append(t[e],z())}}}else if(8===i.nodeType)if(i.data===C)r.push({type:2,index:n});else{let t=-1;for(;-1!==(t=i.data.indexOf(S,t+1));)r.push({type:7,index:n}),t+=S.length-1}n++}}static createElement(t,e){const s=T.createElement("template");return s.innerHTML=t,s}}function Y(t,e,s=t,i){if(e===B)return e;let n=void 0!==i?s._$Co?.[i]:s._$Cl;const a=M(e)?void 0:e._$litDirective$;return n?.constructor!==a&&(n?._$AO?.(!1),void 0===a?n=void 0:(n=new a(t),n._$AT(t,s,i)),void 0!==i?(s._$Co??=[])[i]=n:s._$Cl=n),void 0!==n&&(e=Y(t,n._$AS(t,e.values),n,i)),e}class J{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??T).importNode(e,!0);q.currentNode=i;let n=q.nextNode(),a=0,o=0,r=s[0];for(;void 0!==r;){if(a===r.index){let e;2===r.type?e=new Q(n,n.nextSibling,this,t):1===r.type?e=new r.ctor(n,r.name,r.strings,this,t):6===r.type&&(e=new nt(n,this,t)),this._$AV.push(e),r=s[++o]}a!==r?.index&&(n=q.nextNode(),a++)}return q.currentNode=T,i}p(t){let e=0;for(const s of this._$AV)void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}}class Q{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=V,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Y(this,t,e),M(t)?t===V||null==t||""===t?(this._$AH!==V&&this._$AR(),this._$AH=V):t!==this._$AH&&t!==B&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>D(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==V&&M(this._$AH)?this._$AA.nextSibling.data=t:this.T(T.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:s}=t,i="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=Z.createElement(G(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{const t=new J(i,this),s=t.u(this.options);t.p(e),this.T(s),this._$AH=t}}_$AC(t){let e=K.get(t.strings);return void 0===e&&K.set(t.strings,e=new Z(t)),e}k(t){D(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let s,i=0;for(const n of t)i===e.length?e.push(s=new Q(this.O(z()),this.O(z()),this,this.options)):s=e[i],s._$AI(n),i++;i<e.length&&(this._$AR(s&&s._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=x(t).nextSibling;x(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class tt{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,n){this.type=1,this._$AH=V,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=n,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=V}_$AI(t,e=this,s,i){const n=this.strings;let a=!1;if(void 0===n)t=Y(this,t,e,0),a=!M(t)||t!==this._$AH&&t!==B,a&&(this._$AH=t);else{const i=t;let o,r;for(t=n[0],o=0;o<n.length-1;o++)r=Y(this,i[s+o],e,o),r===B&&(r=this._$AH[o]),a||=!M(r)||r!==this._$AH[o],r===V?t=V:t!==V&&(t+=(r??"")+n[o+1]),this._$AH[o]=r}a&&!i&&this.j(t)}j(t){t===V?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class et extends tt{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===V?void 0:t}}class st extends tt{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==V)}}class it extends tt{constructor(t,e,s,i,n){super(t,e,s,i,n),this.type=5}_$AI(t,e=this){if((t=Y(this,t,e,0)??V)===B)return;const s=this._$AH,i=t===V&&s!==V||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,n=t!==V&&(s===V||i);i&&this.element.removeEventListener(this.name,this,s),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class nt{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){Y(this,t)}}const at=$.litHtmlPolyfillSupport;at?.(Z,Q),($.litHtmlVersions??=[]).push("3.3.3");const ot=globalThis;class rt extends b{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,s)=>{const i=s?.renderBefore??e;let n=i._$litPart$;if(void 0===n){const t=s?.renderBefore??null;i._$litPart$=n=new Q(e.insertBefore(z(),t),t,void 0,s??{})}return n._$AI(t),n})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return B}}rt._$litElement$=!0,rt.finalized=!0,ot.litElementHydrateSupport?.({LitElement:rt});const lt=ot.litElementPolyfillSupport;lt?.({LitElement:rt}),(ot.litElementVersions??=[]).push("4.2.2");const ct=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"],dt={monday:"Mon",tuesday:"Tue",wednesday:"Wed",thursday:"Thu",friday:"Fri",saturday:"Sat",sunday:"Sun"},ht=1440,pt=15;function ut(t){const e={};for(const s of ct)e[s]=t[s].map(t=>[t[0],t[1],t[2]]);return e}function mt(t){const e=t.filter(t=>t[1]>t[0]).map(t=>[t[0],t[1],null===t[2]?null:Math.round(10*t[2])/10]).sort((t,e)=>t[0]-e[0]),s=[];let i=0;for(const[t,n,a]of e){const e=Math.max(t,i);e>i&&s.push([i,e,null]),n>e&&s.push([e,n,a]),i=Math.max(i,n)}i<ht&&s.push([i,ht,null]);const n=[];for(const t of s){const e=n[n.length-1];e&&e[2]===t[2]?e[1]=t[1]:n.push([t[0],t[1],t[2]])}return n}function _t(t,e){const s=mt(t),i=mt(e);return s.length===i.length&&s.every((t,e)=>t.every((t,s)=>t===i[e][s]))}function gt(t,e){return t&&e?ct.filter(s=>!_t(t[s],e[s])):[...ct]}const ft=["one_day","three_day","seven_day"],yt={one_day:"Mon–Sun",three_day:"Mon–Fri · Sat · Sun",seven_day:"Each day"},vt=["monday","tuesday","wednesday","thursday","friday"];function bt(t){return"one_day"===t?[[...ct]]:"three_day"===t?[[...vt],["saturday"],["sunday"]]:ct.map(t=>[t])}function $t(t,e){return bt(t).find(t=>t.includes(e))??[e]}function xt(t){return 1===t.length?dt[t[0]]:`${dt[t[0]]}–${dt[t[t.length-1]]}`}function wt(t,e){const s=new Set(e.flatMap(e=>$t(t,e)));return ct.filter(t=>s.has(t))}function kt(t,e){return bt(e).every(e=>e.every(s=>_t(t[s],t[e[0]])))}function At(t){return ft.find(e=>kt(t,e))??"seven_day"}function St(t,e,s){const i=ut(t);for(const t of e)i[t]=s.map(t=>[t[0],t[1],t[2]]);return i}function Ct(t){return Math.round(t/pt)*pt}function Et(t,e,s){if(e<0||e>=t.length-1)return t;const i=t[e][0]+pt,n=t[e+1][1]-pt,a=Math.min(n,Math.max(i,Ct(s))),o=t.map(t=>[t[0],t[1],t[2]]);return o[e][1]=a,o[e+1][0]=a,o}function Tt(t,e,s){const i=t.map(t=>[t[0],t[1],t[2]]);return i[e][2]=null===s?null:Math.round(10*s)/10,i}function zt(t,e){return Math.round(2*(t+.5*e))/2}function Mt(t){if(t>=ht)return"24:00";const e=Math.floor(t/60),s=t%60;return`${String(e).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function Dt(t){const e=Math.floor(t/60),s=t%60;return e?s?`${e} h ${String(s).padStart(2,"0")}`:`${e} h`:`${s} min`}const Ot=["#9ecae1","#9ecae1","#a6dbd4","#a6dbd4","#b8e0b0","#d9e8a0","#f3e08a","#f8c77e","#f5a36f","#ef8a6a","#e46c6c","#a3182c"],Rt=["#3182ce","#3182ce","#1a9c9c","#1a9c9c","#2fa877","#7cb342","#c9a400","#e89a2c","#e67a1e","#e0603a","#d32f2f","#a3182c"];function Pt(t){return null!==t&&Number.isFinite(t)?Rt[Math.min(Rt.length-1,Math.max(0,Math.floor(t)-13))]:null}function Lt(t){return null!==t&&Math.floor(t)>=24?"#fff":"#222"}function Nt(t){if(null===t)return"var(--ths-off, rgba(127,127,127,0.18))";const e=Math.min(Ot.length-1,Math.max(0,Math.floor(t)-13));return Ot[e]}function Ut(t,e){const s=new Intl.DateTimeFormat("en-GB",{timeZone:e,year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",second:"2-digit",hourCycle:"h23"}).formatToParts(new Date(t)),i={};for(const t of s)"literal"!==t.type&&(i[t.type]=Number(t.value));return i}function Ht(t,e,s=Date.now()){const i=Ut(s,e),n=new Date(Date.UTC(i.year,i.month-1,i.day)),a=((n.getUTCDay()+6)%7-ct.indexOf(t)+7)%7;return n.setUTCDate(n.getUTCDate()-a),{y:n.getUTCFullYear(),m:n.getUTCMonth()+1,d:n.getUTCDate()}}function jt(t,e,s,i){const n=[];for(const a of t){const t=a.lu??a.lc,o=i(a);if(void 0===t||null===o||!Number.isFinite(o))continue;const r=Math.max(0,(t-e)/60);if(r>s)break;n.push([r,o])}return n.length&&n.push([s,n[n.length-1][1]]),n}function It(t){const e=[];for(let s=0;s<t.length-1;s++){const[i,n]=t[s],a=t[s+1][0];n>0&&a>i&&e.push([i,a,n])}return e}function Wt(t){const e=Number(t.s);return""!==t.s&&Number.isFinite(e)?e:null}function Ft(t){const e=t.a?.current_temperature;return"number"==typeof e?e:null}function Bt(t){if("off"===t.s)return null;const e=t.a?.temperature;return"number"==typeof e?e:null===e?null:void 0}function Vt(t,e,s,i){const n=t?.entities,a=n?.[e]?.device_id;if(n&&a){const t=Object.keys(n).find(t=>t.startsWith(`${s}.`)&&t.endsWith(i)&&n[t]?.device_id===a);if(t)return t}const o=`${s}.${e.split(".")[1]}${i}`;return t?.states?.[o]?o:void 0}function Kt(t){const e=String(t??"").match(/(\d{2}):(\d{2})/);return e?`${e[1]}:${e[2]}`:null}function qt(t){if(!t)return!1;const e=String(t.state).toUpperCase();return"AWAY"===e||"NOT_HOME"===e||t.entity_id.startsWith("binary_sensor.")&&"OFF"===e}const Gt=t=>null==t?"–":`${(Math.round(10*t)/10).toFixed(1)}°`,Xt=t=>{const e=parseFloat(String(t));return Number.isFinite(e)?e:null};class Zt extends HTMLElement{constructor(){super(...arguments),this._el={},this._pending=null,this._timer=null,this._sentAt=0,this._open=!1,this._child=null,this._childLoading=!1}static getStubConfig(t){return{entity:Object.keys(t?.states??{}).find(t=>t.startsWith("climate."))??"climate.living_room"}}setConfig(t){if(!t?.entity)throw new Error("tado-hijack-heating-card: entity is required");this._c={overlay:"manual",manual_label:"manual",step:.5,schedule:!0,...t};try{this._open="1"===localStorage.getItem(`tado-hijack-heating-card:${t.entity}`)}catch{this._open=!1}this._child=null,this._el.sched&&(this._el.sched.innerHTML=""),this._root&&this._render()}set hass(t){this._hass=t,this._root||this._build(),this._render(),this._child&&(this._child.hass=t)}getCardSize(){return this._open?8:2}getGridOptions(){return{columns:12,rows:"auto",min_columns:6}}_build(){this._root=this.attachShadow({mode:"open"}),this._root.innerHTML='\n<style>\n  ha-card { padding: 8px 12px; }\n  [hidden] { display: none !important; }\n  .l1 { display: flex; align-items: center; gap: 8px; }\n  .ico { --mdc-icon-size: 22px; color: var(--state-icon-color, var(--secondary-text-color)); flex: none; }\n  .name { flex: 0 1 auto; min-width: 0; cursor: pointer; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }\n  .name b { font-weight: 500; }\n  .cur { color: var(--secondary-text-color); margin-left: 6px; }\n  .nm[hidden] + .cur { color: var(--primary-text-color); font-weight: 500; margin-left: 0; }\n  .sp { flex: 1; }\n  .ctl { display: flex; align-items: center; gap: 2px; flex: none; }\n  .ctl button { width: 30px; height: 30px; border-radius: 50%; border: 1px solid var(--divider-color);\n    background: none; color: var(--primary-text-color); font-size: 18px; line-height: 1; cursor: pointer; padding: 0; }\n  .ctl button:active { background: var(--secondary-background-color); }\n  .tgt { min-width: 48px; text-align: center; font-weight: 500; }\n  .tgt.pending { color: var(--primary-color); }\n  .tgt.ovr { color: var(--orange-color, #ff9800); }\n  .l2 { display: flex; align-items: center; flex-wrap: wrap; gap: 4px 10px; margin-top: 4px;\n    font-size: var(--ha-font-size-m, 14px); color: var(--secondary-text-color); }\n  .chip { display: inline-flex; align-items: center; white-space: nowrap; }\n  .chip ha-icon { --mdc-icon-size: 16px; margin-right: 3px; }\n  .chip.ovr { color: var(--orange-color, #ff9800); }\n  .chip.sch { cursor: pointer; }\n  .chip .rst { --mdc-icon-size: 18px; margin: 0 0 0 6px; cursor: pointer; color: var(--primary-color); }\n  .l1 .dem { flex: none; color: var(--secondary-text-color); font-size: var(--ha-font-size-m, 14px); }\n  .tog { --mdc-icon-size: 20px; cursor: pointer; color: var(--primary-color); flex: none; }\n  .sched { margin-top: 8px; }\n  .err { color: var(--error-color); }\n</style>\n<ha-card>\n  <div class="l1">\n    <ha-icon class="ico" icon="mdi:radiator"></ha-icon>\n    <div class="name"><b class="nm"></b><span class="cur"></span></div>\n    <span class="chip dem" title="Radiator valve demand"><ha-icon icon="mdi:valve"></ha-icon><span class="t"></span></span>\n    <span class="sp"></span>\n    <div class="ctl">\n      <button class="dn" title="Lower" aria-label="Lower">−</button>\n      <span class="tgt"></span>\n      <button class="up" title="Raise" aria-label="Raise">+</button>\n    </div>\n  </div>\n  <div class="l2">\n    <span class="chip sch" title="Schedule now (tap to open the schedule)"><ha-icon icon="mdi:calendar-clock"></ha-icon><span class="t"></span></span>\n    <span class="chip ovr" title="Override"><ha-icon icon="mdi:hand-back-right-outline"></ha-icon><span class="t"></span><ha-icon class="rst" icon="mdi:restore" title="Back to schedule"></ha-icon></span>\n    <ha-icon class="tog" title="Schedule"></ha-icon>\n  </div>\n  <div class="sched" hidden></div>\n</ha-card>';const t=t=>this._root.querySelector(t);this._el={ico:t(".ico"),nm:t(".nm"),cur:t(".cur"),tgt:t(".tgt"),dem:t(".dem"),demT:t(".dem .t"),sch:t(".sch"),schT:t(".sch .t"),ovr:t(".ovr"),ovrT:t(".ovr .t"),rst:t(".rst"),tog:t(".tog"),sched:t(".sched")},t(".name").addEventListener("click",()=>this._moreInfo()),t(".dn").addEventListener("click",()=>this._nudge(-1)),t(".up").addEventListener("click",()=>this._nudge(1)),this._el.rst.addEventListener("click",()=>this._reset()),this._el.tog.addEventListener("click",()=>this._toggle()),this._el.sch.addEventListener("click",()=>{this._el.tog.hidden||this._toggle()})}_st(t){return t&&this._hass?this._hass.states[t]:void 0}_ids(){const t=this._c,e=this._hass;return{plan:t.plan??Vt(e,t.entity,"calendar","_zone_plan"),zoneMode:t.zone_mode??Vt(e,t.entity,"sensor","_zone_mode"),demand:t.demand??Vt(e,t.entity,"sensor","_heating"),resume:t.resume??Vt(e,t.entity,"button","_resume_schedule")}}_model(){const t=this._ids(),e=this._st(this._c.entity),s=this._st(t.zoneMode),i=this._st(t.plan),n=this._st(t.demand),a=e?.attributes??{},o=this._st(this._c.sensor),r={ok:!!e&&"unavailable"!==e.state,off:"off"===e?.state,cur:Xt(o?o.state:a.current_temperature),target:Xt(a.temperature),min:Xt(a.min_temp)??5,max:Xt(a.max_temp)??25,override:!1,term:String(s?.attributes?.override_termination??"").toUpperCase(),expiry:null,demand:n?Xt(n.state):null,schedT:null,schedOff:!1,schedEnd:null,away:qt(this._st(this._c.presence))};"on"===i?.state?(r.schedT=function(t){const e=parseFloat(String(t??"").replace(/[^\d.\-]/g,""));return Number.isFinite(e)?e:null}(i.attributes.message),r.schedEnd=Kt(i.attributes.end_time)):"off"===i?.state&&(r.schedOff=!0,r.schedEnd=Kt(i.attributes.start_time));for(const t of["override_expiry","expiry","expires_at","end_time","overlay_end","remaining"]){const e=s?.attributes?.[t];if(null!=e){r.expiry=e;break}}const l=s?.state;return r.override=!!l&&!["schedule","auto","unknown","unavailable"].includes(l),r}_render(){if(!this._root||!this._c||!this._hass)return;const t=this._el,e=this._model(),s=Pt(e.cur),i=this._c.name??(e.override?"Override":e.away?"Away":e.off?"Off":"Auto");t.nm.textContent=i,t.nm.hidden=!i,t.cur.textContent=null!==e.cur?` ${Gt(e.cur)}`:"";for(const e of[t.nm,t.cur,t.ico])e.style.color=s??"";null!==e.demand?(t.demT.textContent=`${Math.round(Math.max(0,Math.min(100,e.demand)))}%`,t.dem.hidden=!1):t.dem.hidden=!0,null!==this._pending&&!this._timer&&null!==e.target&&Math.abs(e.target-this._pending)<.05&&(this._pending=null),null!==this._pending&&this._sentAt&&Date.now()-this._sentAt>3e4&&(this._pending=null);const n=this._pending??(e.off?null:e.target);t.tgt.textContent=e.ok?null===n?"Off":Gt(n):"n/a",t.tgt.className="tgt"+(null!==this._pending?" pending":e.override?" ovr":"");const a=this._ids().plan;if(t.sch.hidden=!a,null!==e.schedT?t.schT.textContent=`${Gt(e.schedT)}${e.schedEnd?` → ${e.schedEnd}`:""}`:e.schedOff?t.schT.textContent="Off"+(e.schedEnd?` → ${e.schedEnd}`:""):t.schT.textContent="–",t.sch.style.color=Pt(e.schedT)??"",e.override){let s="";"MANUAL"===e.term?s=this._c.manual_label??"":"NEXT_TIME_BLOCK"===e.term?s=e.schedEnd?`→ ${e.schedEnd}`:"→ next block":"TIMER"===e.term?s=e.expiry?`→ ${Kt(e.expiry)??e.expiry}`:"timer":"PRESENCE"===e.term?s="till presence changes":e.term&&(s=e.term.toLowerCase()),t.ovrT.textContent=`${e.off?"Off":Gt(e.target)}${s?` ${s}`:""}`,t.ovr.hidden=!1,t.rst.hidden=!this._st(this._ids().resume)}else t.ovr.hidden=!0;const o=!(!1===this._c.schedule||!this._c.schedule_card&&!customElements.get("tado-hijack-schedule-card"));t.tog.hidden=!o,t.sched.hidden=!(o&&this._open),o&&(t.tog.setAttribute("icon",this._open?"mdi:chevron-up":"mdi:calendar-edit"),this._open&&this._ensureChild())}_nudge(t){const e=this._model();if(!e.ok)return;const s=this._pending??(e.off||null===e.target?e.schedT??18:e.target),i=Xt(this._c.step)||.5;let n=Math.round((s+t*i)/i)*i;n=Math.max(e.min,Math.min(e.max,n)),this._pending=Math.round(10*n)/10,this._sentAt=0,this._render(),this._timer&&clearTimeout(this._timer),this._timer=window.setTimeout(()=>this._send(),1500)}_send(){this._timer=null,null!==this._pending&&this._hass&&(this._sentAt=Date.now(),this._hass.callService("tado_hijack","set_mode",{entity_id:this._c.entity,hvac_mode:"heat",temperature:this._pending,overlay:this._c.overlay,refresh_after:!1}).catch(t=>{this._pending=null,this._render(),this._toast(`Heating change failed: ${t?.message??t}`)}))}_reset(){const t=this._ids().resume;this._hass&&t&&(this._pending=null,this._timer&&clearTimeout(this._timer),this._timer=null,this._hass.callService("button","press",{entity_id:t}).catch(t=>this._toast(`Reset failed: ${t?.message??t}`)))}_toggle(){this._open=!this._open;try{localStorage.setItem(`tado-hijack-heating-card:${this._c.entity}`,this._open?"1":"0")}catch{}this._render()}async _ensureChild(){if(this._child||this._childLoading)return;this._childLoading=!0;const t=this._c.schedule_card??{type:"custom:tado-hijack-schedule-card",zones:[this._c.entity],...this._c.sensor?{sensors:{[this._c.entity]:this._c.sensor}}:{}};try{const e=(await window.loadCardHelpers()).createCardElement(t);e.hass=this._hass,this._el.sched.innerHTML="",this._el.sched.appendChild(e),this._child=e}catch(t){const e=document.createElement("div");e.className="err",e.textContent=`Schedule card failed to load: ${t?.message??t}`,this._el.sched.replaceChildren(e)}finally{this._childLoading=!1}}_moreInfo(){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:this._c.entity},bubbles:!0,composed:!0}))}_toast(t){this.dispatchEvent(new CustomEvent("hass-notification",{detail:{message:t},bubbles:!0,composed:!0}))}}if(!customElements.get("tado-hijack-heating-card")){customElements.define("tado-hijack-heating-card",Zt);const t=window;t.customCards=t.customCards||[],t.customCards.push({type:"tado-hijack-heating-card",name:"Tado Hijack heating",description:"Two-line heating control for one zone: mode, temperature, valve, −/+, schedule and override, reset, schedule editor."})}const Yt="tado_hijack_schedules",Jt="tado-hijack-schedule-card.actual",Qt="tado-hijack-schedule-card.overview-days",te="tado-hijack-schedule-card.whole-week",ee=[{name:"Off",temperature:null},{name:"Setback",temperature:13},{name:"Eco",temperature:16},{name:"Comfort",temperature:19},{name:"Warm",temperature:21}],se={in_sync:"In sync with Tado",pending:"Waiting to send",pushing:"Sending to Tado",conflict:"Conflict",error:"Error",waiting_for_tado:"Waiting for Tado plan"};function ie(t){const e=new Intl.DateTimeFormat("en-GB",{timeZone:t,weekday:"long",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date),s=t=>e.find(e=>e.type===t)?.value??"";return{day:s("weekday").toLowerCase(),minute:60*Number(s("hour"))+Number(s("minute"))}}class ne extends rt{constructor(){super(...arguments),this._zones=[],this._day="monday",this._room=null,this._selected=null,this._drafts={},this._copyOpen=!1,this._copyDays=[],this._copyRooms=[],this._copyScope="group",this._saving=!1,this._error=null,this._now=0,this._drag=null,this._tempDrag=null,this._presets=ee,this._layoutNow={},this._active=null,this._editorWidth=0,this._overlay=(()=>{try{return"1"===localStorage.getItem(Jt)}catch{return!1}})(),this._actual=null,this._weekView=(()=>{try{return"1"===localStorage.getItem(te)}catch{return!1}})(),this._weekOpen=!0,this._houseLayout=(()=>{try{const t=localStorage.getItem(Qt);return ft.includes(t)?t:null}catch{return null}})(),this._actualLoading=null,this._scrollToRoom=!1,this._dayInit=!1}static getStubConfig(){return{type:"custom:tado-hijack-schedule-card",title:"Heating schedule"}}setConfig(t){this._config={min_temp:12,max_temp:22,quick_temps:[16,18,19,20,21],...t}}getCardSize(){return 2+Math.ceil(this._zones.length/2)}connectedCallback(){super.connectedCallback(),this._timer=window.setInterval(()=>this._now=Date.now(),6e4),this.hass&&this._subscribe()}_toggleOverlay(){this._overlay=!this._overlay;try{localStorage.setItem(Jt,this._overlay?"1":"0")}catch{}}_actualKey(t){const e=Ht(this._day,this.hass?.config.time_zone??"UTC");return`${t.climate}|${e.y}-${e.m}-${e.d}`}async _loadActual(t){if(!this.hass)return;const e=this.hass.config.time_zone,s=Ht(this._day,e),i=this._actualKey(t),n=ie(e).day===this._day;if(this._actual?.key===i&&(!n||Date.now()-this._actual.fetched<3e5)||this._actualLoading===i)return;this._actualLoading=i;const a=function(t,e){const s=Date.UTC(t.y,t.m-1,t.d);let i=s;for(let t=0;t<2;t++){const t=Ut(i,e);i=s-(Date.UTC(t.year,t.month-1,t.day,t.hour,t.minute,t.second)-i)}return i/1e3}(s,e),o=n?ie(e).minute:ht,r=this._config.sensors?.[t.climate]??t.climate,l=[r,t.climate,t.heating_power].filter((t,e,s)=>!!t&&s.indexOf(t)===e);try{const e=await this.hass.callWS({type:"history/history_during_period",start_time:new Date(1e3*a).toISOString(),end_time:new Date(1e3*(a+60*o)).toISOString(),entity_ids:l,minimal_response:!1,no_attributes:!1,significant_changes_only:!1}),n=jt(e[r]??[],a,o,r===t.climate?Ft:Wt),c=t.heating_power?jt(e[t.heating_power]??[],a,o,Wt):jt(e[t.climate]??[],a,o,t=>void 0===t.a?.hvac_action?null:"heating"===t.a.hvac_action?100:0),d=function(t,e,s){const i=[];for(const n of t){const t=n.lu??n.lc,a=Bt(n);if(void 0===t||void 0===a)continue;const o=Math.max(0,(t-e)/60);if(o>s)break;i.push([o,a])}return i.length&&i.push([s,i[i.length-1][1]]),i}(e[t.climate]??[],a,o);this._actual={key:i,date:s,temps:n,spans:It(c),setpoints:d,fetched:Date.now()}}catch(t){this._actual={key:i,date:s,temps:[],spans:[],setpoints:[],fetched:Date.now(),error:`Couldn't load history: ${t?.message??t}`}}finally{this._actualLoading=null}}updated(){if(this._scrollToRoom&&(this._scrollToRoom=!1,this.renderRoot.querySelector(".inline")?.scrollIntoView({block:"nearest",behavior:"smooth"})),this._overlay&&this._room){const t=this._zone(this._room);t&&this._loadActual(t)}const t=this.renderRoot.querySelector(".editor");t&&(this._resize??=new ResizeObserver(([t])=>{const e=Math.round(t.contentRect.width);e&&e!==this._editorWidth&&(this._editorWidth=e)}),this._resize.observe(t))}disconnectedCallback(){super.disconnectedCallback(),this._resize?.disconnect(),this._resize=void 0,window.clearInterval(this._timer),this._unsub?.then(t=>t()).catch(()=>{}),this._unsub=void 0}willUpdate(t){const e=this._single;e&&this._room!==e&&(this._room=e),t.has("hass")&&this.hass&&(this._dayInit||(this._day=ie(this.hass.config.time_zone).day,this._dayInit=!0),this._subscribe())}_subscribe(){this.hass&&!this._unsub&&(this._unsub=this.hass.connection.subscribeMessage(t=>{this._zones=t.zones,t.presets?.length&&(this._presets=t.presets)},{type:`${Yt}/subscribe`}),this._unsub.catch(t=>{this._error=`Can't load schedules: ${t?.message??t}`,this._unsub=void 0}))}get _single(){const t=this._config?.zones;return 1===t?.length?t[0]:null}get _visible(){const t=this._config.zones;return t?this._zones.filter(e=>t.includes(e.climate)):this._zones}_zone(t){return this._zones.find(e=>e.climate===t)}_week(t){return this._drafts[t.climate]?.week??t.week}_layout(t){return this._drafts[t.climate]?.layout??this._layoutNow[t.climate]??t.layout??"seven_day"}_awaySaved(t){if(!t.away_entity)return null;const e=this.hass?.states[t.away_entity];if(!e)return t.away_temperature;const s=Number(e.state);return""!==e.state&&Number.isFinite(s)?s:null}_earlySaved(t){const e=t.early_start;if(!e)return null;const s=this.hass?.states[e.entity];return s?"on"===s.state||"off"!==s.state&&null:e.on}_earlyOn(t){return this._drafts[t.climate]?.early??this._earlySaved(t)??!1}_warmUps(t,e,s){const i=t.early_start;if(!i||!this._earlyOn(t))return[];const n=this._currentTemp(t),a=function(t,e,s){const i=[];for(let n=1;n<t.length;n++){const[a,,o]=t[n],r=t[n-1][2];if(null===o||null!==r&&o<=r)continue;const l=o-(r??Math.min(s,o));if(l<=0||e<=0)continue;const c=l/e*60;if(c<5)continue;const d=Math.min(180,5*Math.round(c/5));i.push({block:a,target:o,from:Math.max(0,a-d),seen:!1})}return i}(s,i.rate,n??Math.max(...s.map(t=>t[2]??0))-3),o=[...i.observed].sort((t,e)=>e.date.localeCompare(t.date));return a.map(t=>{const s=o.find(s=>(t=>{const[e,s,i]=t.split("-").map(Number);return ct[(new Date(e,s-1,i).getDay()+6)%7]})(s.date)===e&&s.block===t.block&&s.target===t.target);return s?{...t,from:s.start,seen:!0}:t})}_away(t){return this._drafts[t.climate]?.away??this._awaySaved(t)}_changes(t){const e=this._drafts[t.climate];return{days:e?.week?gt(t.week,e.week):[],layout:void 0!==e?.layout&&e.layout!==t.layout,away:void 0!==e?.away&&e.away!==this._awaySaved(t),early:void 0!==e?.early&&e.early!==this._earlySaved(t)}}_dirty(t){const e=this._changes(t);return e.days.length>0||e.layout||e.away||e.early}_patch(t,e){this._drafts={...this._drafts,[t]:{...this._drafts[t],...e}}}_group(t){return $t(this._layout(t),this._day)}_editGroup(t,e){const s=this._week(t);s&&this._patch(t.climate,{week:St(s,this._group(t),e)})}_setLayout(t,e){if(!this._week(t))return;this._layoutNow={...this._layoutNow,[t.climate]:e},this._weekOpen=!0;const s=this._drafts[t.climate];if(void 0!==s?.layout){const{layout:e,...i}=s;this._drafts={...this._drafts,[t.climate]:i}}this._selected=null,this._isAdmin&&this.hass&&this.hass.callWS({type:`${Yt}/save`,climate:t.climate,layout:e}).catch(t=>this._error=`Couldn't remember the day grouping: ${t?.message??t}`)}_setAway(t,e){this._patch(t.climate,{away:Math.round(10*e)/10})}_currentTemp(t){const e=this._config.sensors?.[t.climate],s=e?this.hass?.states[e]:this.hass?.states[t.climate];if(!s)return null;const i=Number(e?s.state:s.attributes.current_temperature);return Number.isFinite(i)?i:null}get _isAdmin(){return this.hass?.user?.is_admin??!1}async _save(t){if(!this.hass)return;const e=(t?[t]:this._zones).filter(t=>this._dirty(t));this._saving=!0,this._error=null;try{for(const t of e){const e=this._drafts[t.climate],s=this._changes(t),i={type:`${Yt}/save`,climate:t.climate};if(s.layout&&(i.layout=e.layout),s.away&&(i.away_temperature=e.away),s.early&&(i.early_start=e.early),s.days.length&&e.week){const t={};for(const s of ct)t[s]=mt(e.week[s]);i.week=t}await this.hass.callWS(i);const{[t.climate]:n,...a}=this._drafts;this._drafts=a}}catch(t){this._error=t?.message??String(t)}finally{this._saving=!1}}_discard(){this._drafts={},this._selected=null,this._closeCopy()}_discardRoom(t){const{[t.climate]:e,...s}=this._drafts;this._drafts=s,this._selected=null,this._closeCopy()}_closeCopy(){this._copyOpen=!1,this._copyDays=[],this._copyRooms=[],this._copyScope="group"}_applyCopy(){const t=this._room?this._zone(this._room):void 0,e=t&&this._week(t);if(!t||!e)return;const s=this._layout(t);if("week"===this._copyScope){for(const t of this._copyRooms)this._patch(t,{week:ut(e),layout:s});return void this._closeCopy()}const i=e[this._day],n=wt(s,this._copyDays);n.length&&this._patch(t.climate,{week:St(e,n,i)});for(const{climate:e,days:s}of this._copyPlan(t)){const t=this._zone(e),n=t&&this._week(t);if(!t||!n)continue;const a=St(n,s,i),o={week:a};kt(a,this._layout(t))||(o.layout=At(a)),this._patch(e,o)}this._closeCopy()}_copyPlan(t){const e=this._layout(t),s=[...new Set([...this._group(t),...wt(e,this._copyDays)])];return this._copyRooms.flatMap(t=>{const e=this._zone(t);return e&&this._week(e)?[{climate:t,name:e.name,days:wt(this._layout(e),s)}]:[]})}_daysLabel(t,e){return bt(this._layout(t)).flatMap(t=>t.every(t=>e.includes(t))?[xt(t)]:t.filter(t=>e.includes(t)).map(t=>dt[t])).join(", ")}_startDrag(t,e){t.preventDefault(),t.stopPropagation();const s=t.currentTarget.closest(".editor");this._drag={index:e,el:s},this._active=e,t.currentTarget.setPointerCapture(t.pointerId)}get _scale(){return[this._config.min_temp??12,this._config.max_temp??22]}_startTempDrag(t,e){t.preventDefault(),t.stopPropagation();const s=t.currentTarget.closest(".editor");this._tempDrag={index:e,el:s},this._closeCopy(),this._selected=e,t.currentTarget.setPointerCapture(t.pointerId)}_onDrag(t){if(this._tempDrag&&this._room){const e=this._tempDrag.el.getBoundingClientRect(),s=(e.bottom-t.clientY)/e.height*100,i=this._zone(this._room),n=i&&this._week(i);if(!i||!n)return;const[a,o]=this._scale,r=n[this._day],l=function(t,e,s){if(t<18)return null;const i=e+(t-22)/78*(s-e);return Math.min(s,Math.max(e,Math.round(2*i)/2))}(s,a,o);return void(r[this._tempDrag.index]?.[2]!==l&&this._editGroup(i,Tt(r,this._tempDrag.index,l)))}if(!this._drag||!this._room)return;const e=this._drag.el.getBoundingClientRect(),s=(t.clientX-e.left)/e.width*ht,i=this._zone(this._room),n=i&&this._week(i);i&&n&&this._editGroup(i,Et(n[this._day],this._drag.index,s))}_endDrag(){this._drag&&(this._active=null),this._drag=null,this._tempDrag=null}_keyBoundary(t,e,s,i){const n={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1}[t.key];n&&(t.preventDefault(),this._editGroup(e,Et(s,i,s[i][1]+n*(t.shiftKey?60:15))))}_renderReadout(t){const e=this._active;if(null===e||!t[e]||!t[e+1])return V;const s=t[e][1],i=s/ht*100;return W`<div class="readout ${i<14?"start":i>86?"end":"mid"}" style="left:${i}%" aria-hidden="true">
      <span class="readout-time">${Mt(s)}</span>
      <span class="readout-lens">
        <span><i style="background:${Nt(t[e][2])}"></i>${Dt(s-t[e][0])}</span>
        <span>${Dt(t[e+1][1]-s)}<i style="background:${Nt(t[e+1][2])}"></i></span>
      </span>
    </div>`}_renderDims(t,e){const s=this._editorWidth||400,i=[0,...t.map(t=>t[1])],n=[],a=i.map((t,e)=>{const a=t/ht*s,o=0===e?a:e===i.length-1?a-36:a-18;let r=n.findIndex(t=>t<=o);return-1===r&&(r=n.length,n.push(0)),n[r]=o+36,{m:t,k:e,lane:r}}),o=this._active,r=14*n.length;return W`<div class="dims" style="height:${r+20}px" aria-hidden="true">
      ${t.map(([t,i,n],a)=>{const o=(i-t)/ht*s;return W`<div
          class="dim ${a===this._selected?"sel":""} ${o<14?"tiny":""}"
          style="left:${t/ht*100}%;width:${(i-t)/ht*100}%;top:${r+4}px"
          @click=${()=>e&&(this._selected=a===this._selected?null:a)}
        >
          <i class="ah l"></i><i class="ah r"></i>
          ${o>=(l=i-t,6*Dt(l).length+18)?W`<span>${Dt(i-t)}</span>`:V}
        </div>`;var l})}
      ${a.map(({m:t,k:e,lane:s})=>{const n=null!==o&&e===o+1,a=0===e?"first":e===i.length-1?"last":"";return W`<span class="tick ${a} ${n?"lit":""}"
          style="left:${t/ht*100}%;top:${14*s}px;--drop:${r-14*s+4}px">
          ${Mt(t)}
        </span>`})}
    </div>`}render(){if(!this._config)return W``;const t=this._single;if(t){const e=this._zone(t);return W`<ha-card>
        ${e?this._renderRoom(e):W`<div class="head"><span class="title">${this._config.title??"Heating schedule"}</span></div>
              <div class="hint">${this._zones.length?`${t} isn't a managed room.`:"Loading…"}</div>`}
        ${this._renderFooter()}
      </ha-card>`}return W`
      <ha-card @click=${this._cardClick} @keydown=${this._cardKey}>
        ${this._renderHouse()}
        <div data-keep>${this._renderFooter()}</div>
      </ha-card>
    `}_renderDays(t=ct.map(t=>[t])){const e=this.hass?ie(this.hass.config.time_zone).day:null;return W`<div class="chips days-row" role="tablist" aria-label="Days">
      <span class="lbl">Days</span>
      ${t.map(t=>{const s=t.includes(this._day);return W`<button
          role="tab"
          aria-selected=${s}
          class="chip ${s?"on":""} ${e&&t.includes(e)?"today":""}"
          @click=${()=>{s||(this._day=t[0]),this._openTempForDay()}}
        >
          ${xt(t)}
        </button>`})}
    </div>`}_axis(){return W`<div class="axis"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>`}_nowLine(t=[this._day]){if(!this.hass)return V;this._now;const e=ie(this.hass.config.time_zone);return t.includes(e.day)?W`<div class="now" style="left:${e.minute/ht*100}%"></div>`:V}_overall(){const t=this._visible,e=t.find(t=>"error"===t.status||"conflict"===t.status),s=t.find(t=>["pending","pushing","waiting_for_tado"].includes(t.status)),i=e??s,n=e?"err":s?"busy":"ok",a=i?`${i.name}: ${se[i.status]??i.status}`:se.in_sync;return W`<span class="status ${n}" title=${i?.message??""}>${a}</span>`}_renderHouse(){return W`
      <div class="head">
        <span class="title">${this._config.title??"Heating schedule"}</span>
        ${this._overall()}
      </div>
      <div data-keep>
        ${this._renderHouseLayout(this._overviewLayout)}
        ${this._weekView?V:this._renderDays(bt(this._overviewLayout))}
        ${this._weekView?V:this._renderHouseMismatch()}
      </div>
      <div class="grid ${this._weekView?"week":""}">
        <span></span>${this._axis()}<span></span>
        ${this._visible.map(t=>{const e=this._week(t),s=this._currentTemp(t),i=this._dirty(t),n=this._room===t.climate,a=W`
            <button class="name ${n?"open":""}" aria-expanded=${n}
              @click=${e=>this._openRoom(t,e)}>
              ${t.name}${i?W`<span class="dot" title="Not saved to Tado"></span>`:V}
            </button>
            ${this._weekView?W`<div class="lanes">
                  ${bt(this._layout(t)).map(s=>W`<div class="lane ${n&&s.includes(this._day)?"on":""}"
                      title="${t.name}, ${xt(s)}"
                      @click=${e=>this._openRoomOn(t,s,e)}>
                      <span class="lane-day">${xt(s)}</span>
                      <div class="bar mini">${this._barContents(t,e,s)}</div>
                    </div>`)}
                </div>`:W`<div class="bar" @click=${e=>this._openRoom(t,e)}>
                  ${this._barContents(t,e,[this._day])}
                </div>`}
            ${i&&!n?W`<button class="cur save-room" ?disabled=${this._saving}
                  title="Not sent to Tado: ${this._describe(t,this._changes(t))}. Save to Tado."
                  @click=${e=>{e.stopPropagation(),this._save(t)}}>Save</button>`:W`<span class="cur ${"in_sync"===t.status?"":"warn"}" title=${t.message??""}>
                  ${"in_sync"!==t.status?"!":null!==s?`${s.toFixed(1)}°`:""}
                </span>`}
          `;return n?W`<div class="inline" data-keep role="region" aria-label="${t.name} schedule">
                <div class="inline-row ${this._weekView?"week":""}">${a}</div>
                ${this._renderRoom(t)}
              </div>`:a})}
      </div>
      <div class="legend">
        ${[null,14,15,16,17,18,19,20,21].map(t=>W`<span><i style="background:${Nt(t)}"></i>${null===t?"Off":t}</span>`)}
      </div>
    `}get _overviewLayout(){if(this._houseLayout)return this._houseLayout;const t=this._visible.map(t=>ft.indexOf(this._layout(t)));return ft[t.length?Math.max(...t):ft.length-1]}_setHouseLayout(t){this._houseLayout=t;try{localStorage.setItem(Qt,t)}catch{}}_renderHouseLayout(t){const e=this._weekView;return W`<div class="chips layout" role="radiogroup" aria-label="Overview days">
      <span class="lbl">Select</span>
      ${ft.map(s=>W`<button role="radio" aria-checked=${!e&&s===t} class="chip ${e||s!==t?"":"on"}"
          title=${"seven_day"===s?"Show each day":`Show ${yt[s]} as groups`}
          @click=${()=>{this._setWeekView(!1),this._setHouseLayout(s)}}>${yt[s]}</button>`)}
      <button role="radio" aria-checked=${e} class="chip ${e?"on":""}"
        title="Every room with each of its own day groups at once"
        @click=${()=>this._setWeekView(!e)}>Week</button>
    </div>`}_setWeekView(t){this._weekView=t;try{localStorage.setItem(te,t?"1":"0")}catch{}}_barContents(t,e,s,i=this._weekView){const n=s.includes(this._day)?this._day:s[0];return e?W`
      ${e[n].map(([t,e,s])=>W`<div
          class="seg ${null===s?"off":""}"
          style="left:${t/ht*100}%;width:${(e-t)/ht*100}%;background:${Nt(s)};color:${Lt(s)}"
          title="${Mt(t)}–${Mt(e)} ${null===s?"off":`${s} °C`}"
        >
          ${!i&&e-t>=150?null===s?"off":s:""}
        </div>`)}
      ${this._warmUps(t,n,e[n]).map(t=>W`<div class="warm ${t.seen?"seen":"est"}"
          style="left:${t.from/ht*100}%;width:${(t.block-t.from)/ht*100}%;--warm:${Nt(t.target)}"
          title="${t.seen?"Heating came on":"Heating expected from"} ${Mt(t.from)} for ${t.target}° at ${Mt(t.block)}"></div>`)}
      ${this._nowLine(s)}
    `:W`<div class="seg missing">${t.message??"No schedule"}</div>`}_openRoomOn(t,e,s){s.stopPropagation();const i=!e.includes(this._day);i&&(this._day=e[0]),this._room===t.climate&&i?this._selected=null:this._openRoom(t)}_renderHouseMismatch(){const t=$t(this._overviewLayout,this._day);if(t.length<2)return V;const e=this._visible.filter(e=>{const s=this._week(e);return!!s&&t.some(t=>!_t(s[t],s[this._day]))});if(!e.length)return V;const s=e.map(t=>t.name),i=1===s.length?s[0]:s.length<=3?`${s.slice(0,-1).join(", ")} and ${s[s.length-1]}`:`${s.slice(0,2).join(", ")} and ${s.length-2} more rooms`;return W`<div class="note" title=${s.join(", ")}>
      ${xt(t)} aren't all the same in ${i}. Showing ${dt[this._day]} for every room.
    </div>`}_openRoom(t,e){e?.stopPropagation(),this._room!==t.climate?(this._room=t.climate,this._selected=null,this._active=null,this._closeCopy(),this._scrollToRoom=!0):this._closeRoom()}_closeRoom(){this._room=null,this._selected=null,this._active=null,this._closeCopy()}_cardClick(t){if(!this._room)return;t.composedPath().some(t=>t instanceof HTMLElement&&t.dataset&&"keep"in t.dataset)||this._closeRoom()}_cardKey(t){"Escape"===t.key&&this._room&&!this._drag&&this._closeRoom()}_renderRoom(t){const e=this._week(t),s=this._currentTemp(t),[i,n]=this._scale,a=t=>function(t,e,s){return null===t?14:22+(Math.min(s,Math.max(e,t))-e)/(s-e)*78}(t,i,n),o=e?.[this._day]??[],r=this._isAdmin&&!!e,l=this._layout(t),c=this._group(t),d=!!e&&c.some(t=>!_t(e[t],e[this._day])),h=W`
      ${r?V:W`<div class="hint-row"><div class="hint">${this._isAdmin?"No schedule yet.":"Read only: an admin can edit."}</div></div>`}
      <div class="editor" @pointermove=${this._onDrag} @pointerup=${this._endDrag} @pointercancel=${this._endDrag}>
        ${o.map(([t,e,s],i)=>W`<div
            class="blk ${i===this._selected?"sel":""} ${null===s?"off":""} ${this._tempDrag?.index===i?"lifting":""}"
            style="left:${t/ht*100}%;width:${(e-t)/ht*100}%;height:${a(s)}%;background:${Nt(s)};color:${Lt(s)}"
            @click=${()=>{r&&(this._closeCopy(),this._selected=i===this._selected?null:i)}}
            title="${Mt(t)}–${Mt(e)}"
          >
            ${r?W`<div class="grab" title="Drag up or down to change the temperature"
                  @click=${t=>t.stopPropagation()}
                  @pointerdown=${t=>this._startTempDrag(t,i)}></div>`:V}
            <span>${e-t>=60?null===s?"off":`${s}°`:""}</span>
          </div>`)}
        ${r?o.slice(0,-1).map(([,e],s)=>W`<div
                class="handle"
                style="left:${e/ht*100}%"
                role="slider"
                tabindex="0"
                title="Drag to move this time in 15-minute steps (or use the arrow keys)"
                aria-label="Change from ${null===o[s][2]?"off":`${o[s][2]}°`} to ${null===o[s+1][2]?"off":`${o[s+1][2]}°`}"
                aria-valuemin="0"
                aria-valuemax=${ht}
                aria-valuenow=${e}
                aria-valuetext=${Mt(e)}
                @pointerdown=${t=>this._startDrag(t,s)}
                @focus=${()=>this._active=s}
                @blur=${()=>!this._drag&&(this._active=null)}
                @keydown=${e=>this._keyBoundary(e,t,o,s)}
              ></div>`):V}
        ${this._warmUps(t,this._day,o).map(t=>W`<div class="warm ${t.seen?"seen":"est"}"
            style="left:${t.from/ht*100}%;width:${(t.block-t.from)/ht*100}%;height:${a(t.target)}%;--warm:${Nt(t.target)}">
            <span class="warm-at">${t.seen?"":"~"}${Mt(t.from)}</span>
          </div>`)}
        ${null!==s&&s>=i&&s<=n?W`<div class="curline" style="bottom:${a(s)}%" title="Now ${s}°"></div>`:V}
        ${this._overlay?this._renderActual(t,a):V}
        ${this._nowLine(c)}
        ${r?this._renderReadout(o):V}
      </div>
      ${o.length?this._renderDims(o,r):this._axis()}
      ${this._overlay?this._renderActualKey(t):V}
      <div class="under">
        ${this._renderWarmKey(t,o)}
      </div>
    `,p=r&&this._copyOpen?this._renderCopy(t):r&&null!==this._selected&&o[this._selected]?this._renderBlockPanel(t,o,this._selected):V;return W`
      <div class="panel schedule">
      <div class="inline-head">
        ${this._single?W`<span class="title">${this._config.title??"Heating schedule"}</span>`:V}
        ${"in_sync"===t.status?W`<span class="status"></span>`:W`<span class="status ${"error"===t.status||"conflict"===t.status?"err":"busy"}"
              title=${t.message??""}>${se[t.status]??t.status}</span>`}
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
          ${this._renderLayout(t,l,r)}
        </div>
        ${this._renderSettings(t)}
      </div>
      ${d?W`<div class="note">${xt(c)} aren't all the same in Tado. Showing
            ${dt[this._day]}; an edit here applies to all of ${xt(c)}.</div>`:V}
      ${t.message&&"in_sync"!==t.status?W`<div class="note ${"error"===t.status?"err":""}">${t.message}</div>`:V}
      ${e?this._renderPeriods(t,e,h):h}
      </div>
      ${p}
    `}_renderLayout(t,e,s){return W`<div class="chips layout" role="radiogroup" aria-label="Day layout">
      <span class="lbl">Select</span>
      ${ft.map(i=>W`<button
          role="radio"
          aria-checked=${i===e}
          class="chip ${i===e?"on":""}"
          ?disabled=${!s}
          title=${"seven_day"===i?"Edit each day separately":`Edit ${yt[i]} together`}
          @click=${()=>i!==e&&this._setLayout(t,i)}
        >
          ${yt[i]}
        </button>`)}
    </div>`}_renderActual(t,e){const s=this._actual;if(!s||s.key!==this._actualKey(t))return V;const i=this._week(t)?.[this._day]??[],n=s.temps.map(([t,s])=>`${t.toFixed(1)},${(t=>100-e(t))(s).toFixed(2)}`).join(" ");return W`<svg class="actual" viewBox="0 0 ${ht} 100" preserveAspectRatio="none" aria-hidden="true">
      ${s.spans.flatMap(([t,s,n])=>i.filter(([e,i])=>i>t&&e<s).map(([i,a,o])=>{const r=Math.max(t,i),l=Math.min(s,a),c=Math.max(1.5,Math.min(100,n)/100*e(o));return F`<rect class="calling" x=${r} width=${Math.max(l-r,2)} y=${100-c} height=${c}></rect>`}))}
      ${s.temps.length?F`<polyline class="trace-halo" points=${n}></polyline><polyline class="trace" points=${n}></polyline>`:V}
    </svg>`}_renderActualKey(t){const e=this._actual,s=e&&e.key===this._actualKey(t),i=s?new Intl.DateTimeFormat(void 0,{weekday:"short",day:"numeric",month:"short",timeZone:"UTC"}).format(new Date(Date.UTC(e.date.y,e.date.m-1,e.date.d))):"",n=s?e.spans.reduce((t,[e,s])=>t+(s-e),0):0,a=this._week(t),o=s&&a?function(t,e){const s=(t,e)=>null===e?null===t||t<=5:null!==t&&Math.abs(t-e)<.25;let i=0;for(let n=0;n<t.length-1;n++){const[a,o]=t[n],r=t[n+1][0];e.forEach(([t,n,l],c)=>{const d=Math.max(a,t),h=Math.min(r,n);if(h<=d||s(o,l))return;const p=e[c+1];p&&s(o,p[2])||(i+=h-d)})}return i}(e.setpoints,a[this._day]):0;return W`<div class="actual-key">
      ${s?e.error?W`<span class="err">${e.error}</span>`:W`<span class="key"><i class="k-line"></i>Room temperature</span>
              <span class="key"><i class="k-bar"></i>Radiator calling${n?W`, ${Dt(Math.round(n))} in all`:V}</span>
              ${o>30?W`<span class="stale" title="Tado's setpoint differed from this schedule for ${Dt(Math.round(o))} that day">
                    Note: values reflect a previous schedule (${i})</span>`:W`<span class="when">${i}</span>`}`:W`<span>Loading history…</span>`}
    </div>`}_renderSettings(t){const e=this._renderEarly(t),s=this._renderAway(t);return e===V&&s===V?V:W`<div class="settings">${e}${s}</div>`}_renderEarly(t){if(!t.early_start)return V;const e=this._earlySaved(t),s=this._earlyOn(t),i=e=>this._patch(t.climate,{early:e});return W`<div class="setting">
      <span class="setting-name" title="Tado starts heating early so the room is warm when a block begins">
        Early start${this._changes(t).early?W`<span class="dot" title="Unsaved"></span>`:V}
      </span>
      ${null===e?W`<span class="setting-note">Not reported by Tado yet</span>`:W`<span class="toggle" role="radiogroup" aria-label="Early start">
            <button role="radio" aria-checked=${!s} class=${s?"":"on"} ?disabled=${!this._isAdmin} @click=${()=>i(!1)}>Off</button>
            <button role="radio" aria-checked=${s} class=${s?"on":""} ?disabled=${!this._isAdmin} @click=${()=>i(!0)}>On</button>
          </span>`}
    </div>`}_renderAway(t){if(!t.away_entity)return V;const e=null!==this._awaySaved(t),s=this._away(t),i=0===s?"Frost":`${s} °C`;return W`<div class="setting">
      <span class="setting-name"
        title="What Tado heats to when everyone is out. Frost protection only heats to stop pipes freezing.">
        Away${this._changes(t).away?W`<span class="dot" title="Unsaved"></span>`:V}
      </span>
      ${e&&null!==s?this._isAdmin?W`<span class="stepper">
              <button aria-label="Cooler away temperature" ?disabled=${0===s} @click=${()=>this._setAway(t,!s||zt(s,-1)<5?0:zt(s,-1))}>−</button>
              <span class="setting-value" title=${0===s?"Frost protection":""}>${i}</span>
              <button aria-label="Warmer away temperature" ?disabled=${s>=25} @click=${()=>this._setAway(t,!s||s<5?5:Math.min(25,zt(s,1)))}>+</button>
            </span>`:W`<span class="setting-value">${i}</span>`:W`<span class="setting-note">Not reported by Tado yet</span>`}
    </div>`}_renderWarmKey(t,e){const s=this._warmUps(t,this._day,e),i=t.early_start;if(!s.length||!i)return V;const n=i.samples?`${i.rate} °C/h, from ${i.samples} warm-up${1===i.samples?"":"s"}`:`${i.rate} °C/h until one is seen`;return W`<div class="actual-key">
      <span class="key" title="Estimated from the room's heat-up rate: ${n}"><i class="sw est"></i>~ estimated start (${n})</span>
      ${s.some(t=>t.seen)?W`<span class="key"><i class="sw seen"></i>seen starting</span>`:V}
    </div>`}_renderBlockPanel(t,e,s){const[i,n,a]=e[s],o=i=>this._editGroup(t,Tt(e,s,i)),r=a??18,l=t.min_temp,c=t.max_temp;return W`<div class="panel">
      <div class="panel-head">${Mt(i)}–${Mt(n)} · ${null===a?"off":`${a} °C`}</div>
      <div class="presets" role="group" aria-label="Temperature">
        <span class="temp-entry">
          <button aria-label="Half a degree cooler" ?disabled=${null!==a&&a<=l}
            @click=${()=>o(Math.max(l,zt(r,-1)))}>−</button>
          <span class="temp-value" aria-live="polite">${null===a?"Off":`${a} °C`}</span>
          <button aria-label="Half a degree warmer" ?disabled=${null!==a&&a>=c}
            @click=${()=>o(Math.min(c,zt(r,1)))}>+</button>
        </span>
        ${this._presets.map(t=>W`<button class="preset ${a===t.temperature?"on":""}" @click=${()=>o(t.temperature)}
            style="--c:${Nt(t.temperature)}" aria-pressed=${a===t.temperature}>
            <i></i><span class="preset-name">${t.name}</span>
            ${null!==t.temperature?W`<span class="preset-temp">${t.temperature}°</span>`:V}
          </button>`)}
      </div>
      <div class="chips">
        <button class="chip" ?disabled=${n-i<30}
          @click=${()=>this._editGroup(t,function(t,e){const[s,i,n]=t[e];if(i-s<30)return t;const a=Math.min(i-pt,Math.max(s+pt,Ct((s+i)/2))),o=t.map(t=>[t[0],t[1],t[2]]);return o.splice(e,1,[s,a,n],[a,i,n]),o}(e,s))}>Split</button>
        <button class="chip" ?disabled=${s>=e.length-1}
          @click=${()=>this._editGroup(t,function(t,e){if(e<0||e>=t.length-1)return t;const s=t.map(t=>[t[0],t[1],t[2]]);return s[e][1]=s[e+1][1],s.splice(e+1,1),s}(e,s))}>Merge with next</button>
      </div>
    </div>`}_renderPeriods(t,e,s){const i=bt(this._layout(t));if(1===i.length)return W`<div class="period-single"><span class="lane-day on">${xt(i[0])}</span></div>${s}`;const n=this.hass?ie(this.hass.config.time_zone).day:null;return W`<div class="room-week" role="group" aria-label="${t.name} periods">
      ${i.map(i=>{const a=this._weekOpen&&i.includes(this._day);return W`<div class="lane ${a?"open on":""}" title=${xt(i)} aria-expanded=${a}
            @click=${()=>{a?(this._weekOpen=!1,this._selected=null):(this._day=n&&i.includes(n)?n:i[0],this._weekOpen=!0,this._openTempForDay())}}>
            <span class="lane-day">${xt(i)}</span>
            <div class="bar mini">${this._barContents(t,e,i,!0)}</div>
          </div>
          ${a?W`<div class="week-detail">${s}</div>`:V}`})}
    </div>`}_defaultBlock(t){const e=this.hass?ie(this.hass.config.time_zone):null;if(e&&e.day===this._day){const s=t.findIndex(([t,s])=>t<=e.minute&&e.minute<s);if(s>=0)return s}return Math.max(0,t.findIndex(([,,t])=>null!==t))}_openTempForDay(){const t=this._room?this._zone(this._room):void 0,e=t&&this._week(t)?.[this._day];this._closeCopy(),this._selected=t&&e&&this._isAdmin?this._defaultBlock(e):null}_renderPanelToggle(t){const e=!this._copyOpen&&null!==this._selected,s=this._copyOpen;return W`<span class="toggle panel-toggle" role="group" aria-label="Panel">
      <button class=${e?"on":""} aria-pressed=${e} @click=${()=>{e?this._selected=null:(this._closeCopy(),this._selected=this._defaultBlock(t))}}>Temp</button>
      <button class=${s?"on":""} aria-pressed=${s} @click=${()=>{s?this._closeCopy():(this._selected=null,this._copyOpen=!0)}}>Copy</button>
    </span>`}_renderCopy(t){const e=this._group(t);if(!this._copyOpen)return W``;const s=(t,e)=>t.includes(e)?t.filter(t=>t!==e):[...t,e],i="week"===this._copyScope,n=bt(this._layout(t)).filter(t=>!t.includes(this._day)),a=this._zones.filter(e=>e.climate!==t.climate&&e.week),o=i?this._copyRooms.length>0:this._copyDays.length>0||this._copyRooms.length>0;return W`<div class="panel">
      <div class="panel-top">
        <span class="panel-head">Copy from ${t.name}</span>
        <span class="panel-actions">
          <button class="btn" @click=${this._closeCopy}>Cancel</button>
          <button class="btn primary" ?disabled=${!o} @click=${this._applyCopy}>Copy</button>
        </span>
      </div>
      <div class="chips copy-row">
        <span class="copy-scope" role="radiogroup" aria-label="What to copy">
          <button role="radio" aria-checked=${!i} class="chip ${i?"":"on"}"
            @click=${()=>this._copyScope="group"}>${xt(e)}</button>
          <button role="radio" aria-checked=${i} class="chip ${i?"on":""}"
            @click=${()=>{this._copyScope="week",this._copyDays=[]}}>Week</button>
        </span>
        ${!i&&n.length?W`<span class="lbl copy-to">to</span>
              ${n.map(t=>W`<button class="chip ${this._copyDays.includes(t[0])?"on":""}"
                  @click=${()=>this._copyDays=s(this._copyDays,t[0])}>${xt(t)}</button>`)}`:V}
      </div>
      <div class="chips copy-row" title=${i?"Their whole week and day layout are replaced":""}>
        <span class="lbl">${i?"to":n.length?"and also in":"to"}</span>
        ${a.map(t=>W`<button class="chip ${this._copyRooms.includes(t.climate)?"on":""}"
            @click=${()=>this._copyRooms=s(this._copyRooms,t.climate)}>${t.name}</button>`)}
        ${a.length>1?W`<button class="chip" @click=${()=>this._copyRooms=this._copyRooms.length===a.length?[]:a.map(t=>t.climate)}>
              ${this._copyRooms.length===a.length?"None":"All rooms"}</button>`:V}
      </div>
      ${!i&&this._copyRooms.length?W`<div class="hint copy-plan">
            Writes ${this._copyPlan(t).map(t=>`${t.name}: ${this._daysLabel(this._zone(t.climate),t.days)}`).join(" · ")}.
            Each room then needs saving to Tado.
          </div>`:V}
    </div>`}_describe(t,e){const s=[];if(e.layout&&s.push(`layout ${yt[this._layout(t)]}`),e.days.length&&s.push(`schedule ${this._daysLabel(t,e.days)}`),e.away){const e=this._away(t);s.push("away "+(0===e?"frost protection":`${e} °C`))}return e.early&&s.push("early start "+(this._earlyOn(t)?"on":"off")),s.join("; ")}_renderFooter(){const t=this._zones.map(t=>({z:t,c:this._changes(t)})).filter(({c:t})=>t.days.length||t.layout||t.away||t.early);return t.length||this._error?W`
      ${t.length?W`<div class="changes">
            <div class="panel-head">Unsaved changes</div>
            ${t.map(({z:t,c:e})=>W`<div class="change-row">
              <span>${t.name}: ${this._describe(t,e)}</span>
              <span class="change-actions">
                <button class="btn" @click=${()=>this._discardRoom(t)}>Discard</button>
                <button class="btn primary" ?disabled=${this._saving} @click=${()=>this._save(t)}>Save</button>
              </span>
            </div>`)}
          </div>`:V}
      ${this._error?W`<div class="note err">${this._error}</div>`:V}
      ${t.length?W`<div class="row">
            <button class="btn" @click=${this._discard}>Discard</button>
            <button class="btn primary" ?disabled=${this._saving} @click=${()=>this._save()}>
              ${this._saving?"Saving…":"Save to Tado"}
            </button>
          </div>`:V}
    `:V}}ne.properties={hass:{attribute:!1},_config:{state:!0},_zones:{state:!0},_day:{state:!0},_room:{state:!0},_selected:{state:!0},_drafts:{state:!0},_copyOpen:{state:!0},_copyDays:{state:!0},_copyRooms:{state:!0},_copyScope:{state:!0},_saving:{state:!0},_error:{state:!0},_now:{state:!0},_active:{state:!0},_editorWidth:{state:!0},_presets:{state:!0},_layoutNow:{state:!0},_overlay:{state:!0},_houseLayout:{state:!0},_weekView:{state:!0},_weekOpen:{state:!0},_actual:{state:!0}},ne.styles=((t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,s,i)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[i+1],t[0]);return new n(i,t,s)})`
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
    .actual-key { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 14px; font-size: 12px; color: var(--secondary-text-color); margin: 2px 0 6px; }
    .actual-key .key { margin: 0; }
    .actual-key .when { margin-left: auto; font-variant-numeric: tabular-nums; }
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
    .head-actions { display: inline-flex; align-items: center; gap: 8px; margin-left: auto; }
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
  `,customElements.get("tado-hijack-schedule-card")||(customElements.define("tado-hijack-schedule-card",ne),window.customCards??=[],window.customCards.push({type:"tado-hijack-schedule-card",name:"Tado Hijack schedule",description:"View and edit Tado heating schedules for every room.",preview:!1}),console.info("%c tado-hijack-schedule-card 0.5.1 ","background:#185FA5;color:#fff"));
