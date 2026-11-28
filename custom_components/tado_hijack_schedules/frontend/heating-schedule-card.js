/* tado-hijack-schedule-card · built from frontend/src · do not edit */
const t=globalThis,e=t.ShadowRoot&&(void 0===t.ShadyCSS||t.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s=Symbol(),i=new WeakMap;let n=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==s)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const s=this.t;if(e&&void 0===t){const e=void 0!==s&&1===s.length;e&&(t=i.get(s)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&i.set(s,t))}return t}toString(){return this.cssText}};const o=e?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return(t=>new n("string"==typeof t?t:t+"",void 0,s))(e)})(t):t,{is:r,defineProperty:a,getOwnPropertyDescriptor:c,getOwnPropertyNames:l,getOwnPropertySymbols:h,getPrototypeOf:d}=Object,p=globalThis,u=p.trustedTypes,_=u?u.emptyScript:"",f=p.reactiveElementPolyfillSupport,$=(t,e)=>t,m={toAttribute(t,e){switch(e){case Boolean:t=t?_:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let s=t;switch(e){case Boolean:s=null!==t;break;case Number:s=null===t?null:Number(t);break;case Object:case Array:try{s=JSON.parse(t)}catch(t){s=null}}return s}},g=(t,e)=>!r(t,e),y={attribute:!0,type:String,converter:m,reflect:!1,useDefault:!1,hasChanged:g};Symbol.metadata??=Symbol("metadata"),p.litPropertyMetadata??=new WeakMap;let v=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=y){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const s=Symbol(),i=this.getPropertyDescriptor(t,s,e);void 0!==i&&a(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){const{get:i,set:n}=c(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:i,set(e){const o=i?.call(this);n?.call(this,e),this.requestUpdate(t,o,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??y}static _$Ei(){if(this.hasOwnProperty($("elementProperties")))return;const t=d(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty($("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty($("properties"))){const t=this.properties,e=[...l(t),...h(t)];for(const s of e)this.createProperty(s,t[s])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,s]of e)this.elementProperties.set(t,s)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const s=this._$Eu(t,e);void 0!==s&&this._$Eh.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const s=new Set(t.flat(1/0).reverse());for(const t of s)e.unshift(o(t))}else void 0!==t&&e.push(o(t));return e}static _$Eu(t,e){const s=e.attribute;return!1===s?void 0:"string"==typeof s?s:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const s=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((s,i)=>{if(e)s.adoptedStyleSheets=i.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const e of i){const i=document.createElement("style"),n=t.litNonce;void 0!==n&&i.setAttribute("nonce",n),i.textContent=e.cssText,s.appendChild(i)}})(s,this.constructor.elementStyles),s}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){const s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(void 0!==i&&!0===s.reflect){const n=(void 0!==s.converter?.toAttribute?s.converter:m).toAttribute(e,s.type);this._$Em=t,null==n?this.removeAttribute(i):this.setAttribute(i,n),this._$Em=null}}_$AK(t,e){const s=this.constructor,i=s._$Eh.get(t);if(void 0!==i&&this._$Em!==i){const t=s.getPropertyOptions(i),n="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:m;this._$Em=i;const o=n.fromAttribute(e,t.type);this[i]=o??this._$Ej?.get(i)??o,this._$Em=null}}requestUpdate(t,e,s,i=!1,n){if(void 0!==t){const o=this.constructor;if(!1===i&&(n=this[t]),s??=o.getPropertyOptions(t),!((s.hasChanged??g)(n,e)||s.useDefault&&s.reflect&&n===this._$Ej?.get(t)&&!this.hasAttribute(o._$Eu(t,s))))return;this.C(t,e,s)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:n},o){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,o??e??this[t]),!0!==n||void 0!==o)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),!0===i&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,s]of t){const{wrapped:t}=s,i=this[e];!0!==t||this._$AL.has(e)||void 0===i||this.C(e,void 0,s,i)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};v.elementStyles=[],v.shadowRootOptions={mode:"open"},v[$("elementProperties")]=new Map,v[$("finalized")]=new Map,f?.({ReactiveElement:v}),(p.reactiveElementVersions??=[]).push("2.1.2");const b=globalThis,x=t=>t,A=b.trustedTypes,w=A?A.createPolicy("lit-html",{createHTML:t=>t}):void 0,k="$lit$",S=`lit$${Math.random().toFixed(9).slice(2)}$`,E="?"+S,C=`<${E}>`,z=document,P=()=>z.createComment(""),M=t=>null===t||"object"!=typeof t&&"function"!=typeof t,T=Array.isArray,O="[ \t\n\f\r]",R=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,U=/-->/g,D=/>/g,H=RegExp(`>|${O}(?:([^\\s"'>=/]+)(${O}*=${O}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),N=/'/g,j=/"/g,I=/^(?:script|style|textarea|title)$/i,L=(t=>(e,...s)=>({_$litType$:t,strings:e,values:s}))(1),B=Symbol.for("lit-noChange"),W=Symbol.for("lit-nothing"),q=new WeakMap,F=z.createTreeWalker(z,129);function V(t,e){if(!T(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==w?w.createHTML(e):e}const Z=(t,e)=>{const s=t.length-1,i=[];let n,o=2===e?"<svg>":3===e?"<math>":"",r=R;for(let e=0;e<s;e++){const s=t[e];let a,c,l=-1,h=0;for(;h<s.length&&(r.lastIndex=h,c=r.exec(s),null!==c);)h=r.lastIndex,r===R?"!--"===c[1]?r=U:void 0!==c[1]?r=D:void 0!==c[2]?(I.test(c[2])&&(n=RegExp("</"+c[2],"g")),r=H):void 0!==c[3]&&(r=H):r===H?">"===c[0]?(r=n??R,l=-1):void 0===c[1]?l=-2:(l=r.lastIndex-c[2].length,a=c[1],r=void 0===c[3]?H:'"'===c[3]?j:N):r===j||r===N?r=H:r===U||r===D?r=R:(r=H,n=void 0);const d=r===H&&t[e+1].startsWith("/>")?" ":"";o+=r===R?s+C:l>=0?(i.push(a),s.slice(0,l)+k+s.slice(l)+S+d):s+S+(-2===l?e:d)}return[V(t,o+(t[s]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),i]};class J{constructor({strings:t,_$litType$:e},s){let i;this.parts=[];let n=0,o=0;const r=t.length-1,a=this.parts,[c,l]=Z(t,e);if(this.el=J.createElement(c,s),F.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(i=F.nextNode())&&a.length<r;){if(1===i.nodeType){if(i.hasAttributes())for(const t of i.getAttributeNames())if(t.endsWith(k)){const e=l[o++],s=i.getAttribute(t).split(S),r=/([.?@])?(.*)/.exec(e);a.push({type:1,index:n,name:r[2],strings:s,ctor:"."===r[1]?Y:"?"===r[1]?tt:"@"===r[1]?et:Q}),i.removeAttribute(t)}else t.startsWith(S)&&(a.push({type:6,index:n}),i.removeAttribute(t));if(I.test(i.tagName)){const t=i.textContent.split(S),e=t.length-1;if(e>0){i.textContent=A?A.emptyScript:"";for(let s=0;s<e;s++)i.append(t[s],P()),F.nextNode(),a.push({type:2,index:++n});i.append(t[e],P())}}}else if(8===i.nodeType)if(i.data===E)a.push({type:2,index:n});else{let t=-1;for(;-1!==(t=i.data.indexOf(S,t+1));)a.push({type:7,index:n}),t+=S.length-1}n++}}static createElement(t,e){const s=z.createElement("template");return s.innerHTML=t,s}}function K(t,e,s=t,i){if(e===B)return e;let n=void 0!==i?s._$Co?.[i]:s._$Cl;const o=M(e)?void 0:e._$litDirective$;return n?.constructor!==o&&(n?._$AO?.(!1),void 0===o?n=void 0:(n=new o(t),n._$AT(t,s,i)),void 0!==i?(s._$Co??=[])[i]=n:s._$Cl=n),void 0!==n&&(e=K(t,n._$AS(t,e.values),n,i)),e}class G{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??z).importNode(e,!0);F.currentNode=i;let n=F.nextNode(),o=0,r=0,a=s[0];for(;void 0!==a;){if(o===a.index){let e;2===a.type?e=new X(n,n.nextSibling,this,t):1===a.type?e=new a.ctor(n,a.name,a.strings,this,t):6===a.type&&(e=new st(n,this,t)),this._$AV.push(e),a=s[++r]}o!==a?.index&&(n=F.nextNode(),o++)}return F.currentNode=z,i}p(t){let e=0;for(const s of this._$AV)void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}}class X{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=W,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=K(this,t,e),M(t)?t===W||null==t||""===t?(this._$AH!==W&&this._$AR(),this._$AH=W):t!==this._$AH&&t!==B&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>T(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==W&&M(this._$AH)?this._$AA.nextSibling.data=t:this.T(z.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:s}=t,i="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=J.createElement(V(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{const t=new G(i,this),s=t.u(this.options);t.p(e),this.T(s),this._$AH=t}}_$AC(t){let e=q.get(t.strings);return void 0===e&&q.set(t.strings,e=new J(t)),e}k(t){T(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let s,i=0;for(const n of t)i===e.length?e.push(s=new X(this.O(P()),this.O(P()),this,this.options)):s=e[i],s._$AI(n),i++;i<e.length&&(this._$AR(s&&s._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=x(t).nextSibling;x(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class Q{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,n){this.type=1,this._$AH=W,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=n,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=W}_$AI(t,e=this,s,i){const n=this.strings;let o=!1;if(void 0===n)t=K(this,t,e,0),o=!M(t)||t!==this._$AH&&t!==B,o&&(this._$AH=t);else{const i=t;let r,a;for(t=n[0],r=0;r<n.length-1;r++)a=K(this,i[s+r],e,r),a===B&&(a=this._$AH[r]),o||=!M(a)||a!==this._$AH[r],a===W?t=W:t!==W&&(t+=(a??"")+n[r+1]),this._$AH[r]=a}o&&!i&&this.j(t)}j(t){t===W?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class Y extends Q{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===W?void 0:t}}class tt extends Q{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==W)}}class et extends Q{constructor(t,e,s,i,n){super(t,e,s,i,n),this.type=5}_$AI(t,e=this){if((t=K(this,t,e,0)??W)===B)return;const s=this._$AH,i=t===W&&s!==W||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,n=t!==W&&(s===W||i);i&&this.element.removeEventListener(this.name,this,s),n&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class st{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){K(this,t)}}const it=b.litHtmlPolyfillSupport;it?.(J,X),(b.litHtmlVersions??=[]).push("3.3.3");const nt=globalThis;class ot extends v{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,s)=>{const i=s?.renderBefore??e;let n=i._$litPart$;if(void 0===n){const t=s?.renderBefore??null;i._$litPart$=n=new X(e.insertBefore(P(),t),t,void 0,s??{})}return n._$AI(t),n})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return B}}ot._$litElement$=!0,ot.finalized=!0,nt.litElementHydrateSupport?.({LitElement:ot});const rt=nt.litElementPolyfillSupport;rt?.({LitElement:ot}),(nt.litElementVersions??=[]).push("4.2.2");const at=["monday","tuesday","wednesday","thursday","friday","saturday","sunday"],ct={monday:"Mon",tuesday:"Tue",wednesday:"Wed",thursday:"Thu",friday:"Fri",saturday:"Sat",sunday:"Sun"},lt=1440,ht=15;function dt(t){const e=t.filter(t=>t[1]>t[0]).map(t=>[t[0],t[1],null===t[2]?null:Math.round(10*t[2])/10]).sort((t,e)=>t[0]-e[0]),s=[];let i=0;for(const[t,n,o]of e){const e=Math.max(t,i);e>i&&s.push([i,e,null]),n>e&&s.push([e,n,o]),i=Math.max(i,n)}i<lt&&s.push([i,lt,null]);const n=[];for(const t of s){const e=n[n.length-1];e&&e[2]===t[2]?e[1]=t[1]:n.push([t[0],t[1],t[2]])}return n}function pt(t,e){return t&&e?at.filter(s=>!function(t,e){const s=dt(t),i=dt(e);return s.length===i.length&&s.every((t,e)=>t.every((t,s)=>t===i[e][s]))}(t[s],e[s])):[...at]}function ut(t){return Math.round(t/ht)*ht}function _t(t){if(t>=lt)return"24:00";const e=Math.floor(t/60),s=t%60;return`${String(e).padStart(2,"0")}:${String(s).padStart(2,"0")}`}const ft=["#9ecae1","#a6dbd4","#b8e0b0","#d9e8a0","#f3e08a","#f8c77e","#f5a36f","#ef8a6a","#e46c6c"];function $t(t){if(null===t)return"var(--ths-off, rgba(127,127,127,0.18))";const e=Math.min(ft.length-1,Math.max(0,Math.floor(t)-13));return ft[e]}const mt="tado_hijack_schedules",gt={in_sync:"In sync with Tado",pending:"Waiting to send",pushing:"Sending to Tado",conflict:"Conflict",error:"Error",waiting_for_tado:"Waiting for Tado plan"};function yt(t){const e=new Intl.DateTimeFormat("en-GB",{timeZone:t,weekday:"long",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date),s=t=>e.find(e=>e.type===t)?.value??"";return{day:s("weekday").toLowerCase(),minute:60*Number(s("hour"))+Number(s("minute"))}}class vt extends ot{constructor(){super(...arguments),this._zones=[],this._day="monday",this._room=null,this._selected=null,this._drafts={},this._copyOpen=!1,this._copyDays=[],this._copyRooms=[],this._saving=!1,this._error=null,this._now=0,this._drag=null,this._dayInit=!1}static getStubConfig(){return{type:"custom:tado-hijack-schedule-card",title:"Heating schedule"}}setConfig(t){this._config={min_temp:12,max_temp:22,quick_temps:[16,18,19,20,21],...t}}getCardSize(){return 2+Math.ceil(this._zones.length/2)}connectedCallback(){super.connectedCallback(),this._timer=window.setInterval(()=>this._now=Date.now(),6e4),this.hass&&this._subscribe()}disconnectedCallback(){super.disconnectedCallback(),window.clearInterval(this._timer),this._unsub?.then(t=>t()).catch(()=>{}),this._unsub=void 0}willUpdate(t){t.has("hass")&&this.hass&&(this._dayInit||(this._day=yt(this.hass.config.time_zone).day,this._dayInit=!0),this._subscribe())}_subscribe(){this.hass&&!this._unsub&&(this._unsub=this.hass.connection.subscribeMessage(t=>this._zones=t.zones,{type:`${mt}/subscribe`}),this._unsub.catch(t=>{this._error=`Can't load schedules: ${t?.message??t}`,this._unsub=void 0}))}get _visible(){const t=this._config.zones;return t?this._zones.filter(e=>t.includes(e.climate)):this._zones}_week(t){return this._drafts[t.climate]??t.week}_dirty(t){const e=this._drafts[t.climate];return e?pt(t.week,e):[]}_edit(t,e,s){const i=this._zones.find(e=>e.climate===t),n=this._drafts[t]??i?.week;if(!n)return;const o=function(t){const e={};for(const s of at)e[s]=t[s].map(t=>[t[0],t[1],t[2]]);return e}(n);o[e]=s,this._drafts={...this._drafts,[t]:o}}_currentTemp(t){const e=this._config.sensors?.[t.climate],s=e?this.hass?.states[e]:this.hass?.states[t.climate];if(!s)return null;const i=Number(e?s.state:s.attributes.current_temperature);return Number.isFinite(i)?i:null}get _isAdmin(){return this.hass?.user?.is_admin??!1}async _save(){if(!this.hass)return;const t=this._zones.filter(t=>this._dirty(t).length);this._saving=!0,this._error=null;try{for(const e of t){const t=this._drafts[e.climate],s={};for(const e of at)s[e]=dt(t[e]);await this.hass.callWS({type:`${mt}/save`,climate:e.climate,week:s});const{[e.climate]:i,...n}=this._drafts;this._drafts=n}}catch(t){this._error=t?.message??String(t)}finally{this._saving=!1}}_discard(){this._drafts={},this._selected=null,this._copyOpen=!1}_applyCopy(){if(!this._room)return;const t=this._zones.find(t=>t.climate===this._room),e=t&&this._week(t);if(!e)return;const s=e[this._day],i=new Set([this._room,...this._copyRooms]);for(const t of i){const e=t===this._room?this._copyDays:[this._day,...this._copyDays];for(const i of new Set(e))this._edit(t,i,s.map(t=>[...t]))}this._copyOpen=!1,this._copyDays=[],this._copyRooms=[]}_startDrag(t,e){t.preventDefault(),t.stopPropagation();const s=t.currentTarget.closest(".editor");this._drag={index:e,el:s},t.currentTarget.setPointerCapture(t.pointerId)}_onDrag(t){if(!this._drag||!this._room)return;const e=this._drag.el.getBoundingClientRect(),s=(t.clientX-e.left)/e.width*lt,i=this._zones.find(t=>t.climate===this._room),n=i&&this._week(i);n&&this._edit(this._room,this._day,function(t,e,s){if(e<0||e>=t.length-1)return t;const i=t[e][0]+ht,n=t[e+1][1]-ht,o=Math.min(n,Math.max(i,ut(s))),r=t.map(t=>[t[0],t[1],t[2]]);return r[e][1]=o,r[e+1][0]=o,r}(n[this._day],this._drag.index,s))}_endDrag(){this._drag=null}render(){if(!this._config)return L``;const t=this._room?this._zones.find(t=>t.climate===this._room):void 0;return L`
      <ha-card>
        ${t?this._renderRoom(t):this._renderHouse()}
        ${this._renderFooter()}
      </ha-card>
    `}_renderDays(){const t=this.hass?yt(this.hass.config.time_zone).day:null;return L`<div class="chips" role="tablist">
      ${at.map(e=>L`<button
          role="tab"
          aria-selected=${e===this._day}
          class="chip ${e===this._day?"on":""} ${e===t?"today":""}"
          @click=${()=>{this._day=e,this._selected=null}}
        >
          ${ct[e]}
        </button>`)}
    </div>`}_axis(){return L`<div class="axis"><span>00</span><span>06</span><span>12</span><span>18</span><span>24</span></div>`}_nowLine(){if(!this.hass)return W;this._now;const t=yt(this.hass.config.time_zone);return t.day!==this._day?W:L`<div class="now" style="left:${t.minute/lt*100}%"></div>`}_overall(){const t=this._visible,e=t.find(t=>"error"===t.status||"conflict"===t.status),s=t.find(t=>["pending","pushing","waiting_for_tado"].includes(t.status)),i=e??s,n=e?"err":s?"busy":"ok",o=i?`${i.name}: ${gt[i.status]??i.status}`:gt.in_sync;return L`<span class="status ${n}" title=${i?.message??""}>${o}</span>`}_renderHouse(){return L`
      <div class="head">
        <span class="title">${this._config.title??"Heating schedule"}</span>
        ${this._overall()}
      </div>
      ${this._renderDays()}
      <div class="grid">
        <span></span>${this._axis()}<span></span>
        ${this._visible.map(t=>{const e=this._week(t),s=this._currentTemp(t),i=this._dirty(t).includes(this._day);return L`
            <button class="name" @click=${()=>this._openRoom(t)}>
              ${t.name}${i?L`<span class="dot" title="Unsaved"></span>`:W}
            </button>
            <div class="bar" @click=${()=>this._openRoom(t)}>
              ${e?e[this._day].map(([t,e,s])=>L`<div
                      class="seg ${null===s?"off":""}"
                      style="left:${t/lt*100}%;width:${(e-t)/lt*100}%;background:${$t(s)}"
                      title="${_t(t)}–${_t(e)} ${null===s?"off":`${s} °C`}"
                    >
                      ${e-t>=150?null===s?"off":s:""}
                    </div>`):L`<div class="seg missing">${t.message??"No schedule"}</div>`}
              ${this._nowLine()}
            </div>
            <span class="cur ${"in_sync"===t.status?"":"warn"}" title=${t.message??""}>
              ${"in_sync"!==t.status?"!":null!==s?`${s.toFixed(1)}°`:""}
            </span>
          `})}
      </div>
      <div class="legend">
        ${[null,14,15,16,17,18,19,20,21].map(t=>L`<span><i style="background:${$t(t)}"></i>${null===t?"Off":t}</span>`)}
      </div>
    `}_openRoom(t){this._room=t.climate,this._selected=null,this._copyOpen=!1}_renderRoom(t){const e=this._week(t),s=this._currentTemp(t),i=this._config.min_temp??12,n=this._config.max_temp??22,o=t=>null===t?14:22+(Math.min(n,Math.max(i,t))-i)/(n-i)*78,r=e?.[this._day]??[],a=this._isAdmin&&!!e;return L`
      <div class="head">
        <button class="back" aria-label="Back to house" @click=${()=>this._room=null}>‹</button>
        <span class="title">${t.name}</span>
        <span class="status ${"in_sync"===t.status?"ok":"error"===t.status||"conflict"===t.status?"err":"busy"}"
          title=${t.message??""}>${gt[t.status]??t.status}</span>
      </div>
      ${this._renderDays()}
      ${t.message&&"in_sync"!==t.status?L`<div class="note ${"error"===t.status?"err":""}">${t.message}</div>`:W}
      ${a?L`<div class="hint">Drag a boundary to move it (15 min). Tap a block to change it.</div>`:L`<div class="hint">${this._isAdmin?"No schedule yet.":"Read only: an admin can edit."}</div>`}
      <div class="editor" @pointermove=${this._onDrag} @pointerup=${this._endDrag} @pointercancel=${this._endDrag}>
        ${r.map(([t,e,s],i)=>L`<div
            class="blk ${i===this._selected?"sel":""} ${null===s?"off":""}"
            style="left:${t/lt*100}%;width:${(e-t)/lt*100}%;height:${o(s)}%;background:${$t(s)}"
            @click=${()=>a&&(this._selected=i===this._selected?null:i)}
            title="${_t(t)}–${_t(e)}"
          >
            <span>${e-t>=60?null===s?"off":`${s}°`:""}</span>
          </div>`)}
        ${a?r.slice(0,-1).map(([,t],e)=>L`<div
                class="handle"
                style="left:${t/lt*100}%"
                role="slider"
                aria-label="Boundary ${_t(t)}"
                aria-valuenow=${t}
                @pointerdown=${t=>this._startDrag(t,e)}
              ></div>`):W}
        ${null!==s&&s>=i&&s<=n?L`<div class="curline" style="bottom:${o(s)}%" title="Now ${s}°"></div>`:W}
        ${this._nowLine()}
      </div>
      ${this._axis()}
      ${a&&null!==this._selected&&r[this._selected]?this._renderBlockPanel(t,r,this._selected):W}
      ${a?this._renderCopy(t):W}
    `}_renderBlockPanel(t,e,s){const[i,n,o]=e[s],r=t.step||.5,a=i=>this._edit(t.climate,this._day,function(t,e,s){const i=t.map(t=>[t[0],t[1],t[2]]);return i[e][2]=s,i}(e,s,i)),c=o??18;return L`<div class="panel">
      <div class="panel-head">${_t(i)}–${_t(n)} · ${null===o?"off":`${o} °C`}</div>
      <div class="chips">
        <button class="chip ${null===o?"on":""}" @click=${()=>a(null)}>Off</button>
        ${(this._config.quick_temps??[]).map(t=>L`<button class="chip ${o===t?"on":""}" @click=${()=>a(t)}>${t}</button>`)}
        <button class="chip" aria-label="Cooler" @click=${()=>a(Math.max(t.min_temp,c-r))}>−</button>
        <button class="chip" aria-label="Warmer" @click=${()=>a(Math.min(t.max_temp,c+r))}>+</button>
      </div>
      <div class="chips">
        <button class="chip" ?disabled=${n-i<30}
          @click=${()=>this._edit(t.climate,this._day,function(t,e){const[s,i,n]=t[e];if(i-s<30)return t;const o=Math.min(i-ht,Math.max(s+ht,ut((s+i)/2))),r=t.map(t=>[t[0],t[1],t[2]]);return r.splice(e,1,[s,o,n],[o,i,n]),r}(e,s))}>Split</button>
        <button class="chip" ?disabled=${s>=e.length-1}
          @click=${()=>this._edit(t.climate,this._day,function(t,e){if(e<0||e>=t.length-1)return t;const s=t.map(t=>[t[0],t[1],t[2]]);return s[e][1]=s[e+1][1],s.splice(e+1,1),s}(e,s))}>Merge with next</button>
      </div>
    </div>`}_renderCopy(t){if(!this._copyOpen)return L`<div class="row"><button class="btn" @click=${()=>this._copyOpen=!0}>
        Copy ${ct[this._day]} to…</button></div>`;const e=(t,e)=>t.includes(e)?t.filter(t=>t!==e):[...t,e];return L`<div class="panel">
      <div class="panel-head">Copy ${t.name} ${ct[this._day]} to</div>
      <div class="chips">
        ${at.filter(t=>t!==this._day).map(t=>L`<button class="chip ${this._copyDays.includes(t)?"on":""}"
            @click=${()=>this._copyDays=e(this._copyDays,t)}>${ct[t]}</button>`)}
      </div>
      <div class="panel-head">and the same day${this._copyDays.length?"s":""} in</div>
      <div class="chips">
        ${this._zones.filter(e=>e.climate!==t.climate&&e.week).map(t=>L`<button class="chip ${this._copyRooms.includes(t.climate)?"on":""}"
              @click=${()=>this._copyRooms=e(this._copyRooms,t.climate)}>${t.name}</button>`)}
      </div>
      <div class="row">
        <button class="btn" @click=${()=>this._copyOpen=!1}>Cancel</button>
        <button class="btn primary" ?disabled=${!this._copyDays.length&&!this._copyRooms.length}
          @click=${this._applyCopy}>Copy</button>
      </div>
    </div>`}_renderFooter(){const t=this._zones.map(t=>({z:t,days:this._dirty(t)})).filter(t=>t.days.length);return t.length||this._error?L`
      ${t.length?L`<div class="changes">
            <div class="panel-head">Unsaved changes</div>
            ${t.map(({z:t,days:e})=>L`<div>${t.name}: ${e.map(t=>ct[t]).join(", ")}</div>`)}
          </div>`:W}
      ${this._error?L`<div class="note err">${this._error}</div>`:W}
      ${t.length?L`<div class="row">
            <button class="btn" @click=${this._discard}>Discard</button>
            <button class="btn primary" ?disabled=${this._saving} @click=${this._save}>
              ${this._saving?"Saving…":"Save to Tado"}
            </button>
          </div>`:W}
    `:W}}vt.properties={hass:{attribute:!1},_config:{state:!0},_zones:{state:!0},_day:{state:!0},_room:{state:!0},_selected:{state:!0},_drafts:{state:!0},_copyOpen:{state:!0},_copyDays:{state:!0},_copyRooms:{state:!0},_saving:{state:!0},_error:{state:!0},_now:{state:!0}},vt.styles=((t,...e)=>{const i=1===t.length?t[0]:e.reduce((e,s,i)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[i+1],t[0]);return new n(i,t,s)})`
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
  `,customElements.get("tado-hijack-schedule-card")||(customElements.define("tado-hijack-schedule-card",vt),window.customCards??=[],window.customCards.push({type:"tado-hijack-schedule-card",name:"Tado Hijack schedule",description:"View and edit Tado heating schedules for every room.",preview:!1}),console.info("%c tado-hijack-schedule-card 0.1.0 ","background:#185FA5;color:#fff"));
